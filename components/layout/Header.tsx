"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Phone, Menu } from "lucide-react";
import {
  detectLocaleFromPath,
  getDict,
  localePrefix,
  pathInLocale,
  DICTS,
  LOCALES,
} from "@/lib/content";
import { CONTACT } from "@/lib/constants";
import MobileMenu from "./MobileMenu";
import { headerNav, offerButton } from "@/lib/nav";
import type { Locale } from "@/lib/content";
import type { ImageMeta } from "@/lib/admin/types";

// Solid white bar, dark logo, dropdown menus (the old Squarespace layout),
// with the phone number and offer button always on screen. On phones the bar
// keeps a Call button next to the menu, so a seller can call in one tap.
//
// The logo's description is resolved for all three languages upstream, because
// this component only learns its locale from the URL on the client.
export default function Header({ logo }: { logo: Record<Locale, ImageMeta> }) {
  const pathname = usePathname() || "/";
  const locale = detectLocaleFromPath(pathname);
  const t = getDict(locale);
  const prefix = localePrefix(locale);
  const offer = offerButton(t, pathname, prefix);

  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close any open dropdown when the page changes.
  useEffect(() => setOpenMenu(null), [pathname]);

  const navItems = headerNav(t, locale);
  // The one other language, shown as a plain link ("Español" / "English").
  const otherLocale = LOCALES.find((code) => code !== locale) ?? "en";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-lift" : "border-b border-mist-light"
        }`}
      >
        <div className="container-custom flex items-center justify-between gap-4 py-3 lg:max-w-[84rem]">
          <Link
            href={prefix || "/"}
            aria-label="Dello Investments home"
            className="shrink-0"
          >
            <Image
              src="/images/logo.png"
              alt={logo[locale].alt}
              title={logo[locale].title}
              width={168}
              height={59}
              loading="eager"
              className="h-10 w-auto sm:h-12 xl:h-14"
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {navItems.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node))
                      setOpenMenu(null);
                  }}
                  onKeyDown={(e) => e.key === "Escape" && setOpenMenu(null)}
                >
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={openMenu === item.label}
                    onClick={() =>
                      setOpenMenu(openMenu === item.label ? null : item.label)
                    }
                    className="flex items-center gap-1 whitespace-nowrap px-2 py-2 text-[15px] font-medium text-ink xl:px-3 transition-colors hover:text-mist-ink"
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openMenu === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openMenu === item.label && (
                    <div className="absolute left-0 top-full z-50 pt-2">
                      <div
                        className={`rounded-md border border-mist-light bg-white py-2 shadow-lift ${
                          item.children.length > 7
                            ? "grid w-[480px] grid-cols-2"
                            : "w-[250px]"
                        }`}
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setOpenMenu(null)}
                            className={`block px-5 py-2 text-sm transition-colors hover:bg-mist-faint hover:text-navy ${
                              pathname === child.href
                                ? "font-semibold text-mist-ink"
                                : "text-ink"
                            }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href!}
                  className="whitespace-nowrap px-2 py-2 text-[15px] font-medium text-ink transition-colors hover:text-mist-ink xl:px-3"
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 xl:gap-4">
            <Link
              href={pathInLocale(pathname, otherLocale)}
              hrefLang={otherLocale}
              className="hidden text-sm font-medium text-muted transition-colors hover:text-mist-ink lg:block"
            >
              {DICTS[otherLocale].langName}
            </Link>

            <a
              href={CONTACT.phoneHref}
              aria-label={`Call ${CONTACT.phone}`}
              className="hidden items-center gap-2 whitespace-nowrap text-[15px] font-semibold text-navy transition-colors hover:text-mist-ink lg:flex"
            >
              <Phone className="h-4 w-4 text-mist-ink" />
              {/* Small laptops show just the phone icon; wide screens add the number. */}
              <span className="hidden xl:inline">{CONTACT.phone}</span>
            </a>

            <Link
              href={offer.href}
              className="hidden whitespace-nowrap rounded-sm bg-mist px-5 py-3 text-sm font-semibold text-navy transition-all duration-300 ease-smooth hover:bg-mist-strong sm:block"
            >
              {offer.label}
            </Link>

            {/* Phones and tablets: one-tap Call button, always visible. */}
            <a
              href={CONTACT.phoneHref}
              aria-label={`Call ${CONTACT.phone}`}
              className="flex items-center gap-1.5 rounded-sm bg-navy px-3.5 py-2.5 text-sm font-semibold text-white lg:hidden"
            >
              <Phone className="h-4 w-4" />
              {locale === "es" ? "Llamar" : "Call"}
            </a>

            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-navy lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
