"use client";

import { useState } from "react";
import Link from "next/link";
import { X, Globe, Phone, ChevronDown } from "lucide-react";
import {
  detectLocaleFromPath,
  getDict,
  localePrefix,
  pathInLocale,
  DICTS,
  LOCALES,
} from "@/lib/content";
import { CONTACT } from "@/lib/constants";
import { headerNav, offerButton } from "@/lib/nav";

export default function MobileMenu({
  open,
  onClose,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
}) {
  const locale = detectLocaleFromPath(pathname);
  const t = getDict(locale);
  const prefix = localePrefix(locale);

  // Same menu as the desktop header. Groups fold open one at a time so the
  // drawer stays short on a phone.
  const navItems = headerNav(t, locale);
  const offer = offerButton(t, pathname, prefix);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  return (
    <div
      className={`fixed inset-0 z-[60] transition-opacity duration-300 lg:hidden ${
        open ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div
        className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`absolute right-0 top-0 flex h-full w-[300px] flex-col overflow-y-auto bg-white shadow-lift transition-transform duration-500 ease-drama ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-mist-light px-6 py-5">
          <p className="font-heading text-lg text-navy">Dello Investments</p>
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full text-navy"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-6 pt-5">
          <Link href={offer.href} onClick={onClose} className="btn-mist w-full">
            {offer.label}
          </Link>
        </div>

        <nav
          className="flex shrink-0 flex-col px-6 py-2"
          aria-label="Mobile"
        >
          {navItems.map((item) =>
            item.children ? (
              <div key={item.label} className="border-b border-mist-light">
                <button
                  type="button"
                  aria-expanded={openGroup === item.label}
                  onClick={() =>
                    setOpenGroup(openGroup === item.label ? null : item.label)
                  }
                  className="flex w-full items-center justify-between py-4 text-left font-medium text-ink"
                >
                  {item.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      openGroup === item.label ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openGroup === item.label && (
                  <div className="flex flex-col pb-3 pl-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={onClose}
                        className="py-2 text-[15px] text-muted transition-colors hover:text-mist-ink"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href!}
                onClick={onClose}
                className="border-b border-mist-light py-4 font-medium text-ink transition-colors hover:text-mist-ink"
              >
                {item.label}
              </Link>
            ),
          )}
          <Link
            href={`${prefix}/contact`}
            onClick={onClose}
            className="border-b border-mist-light py-4 font-medium text-ink transition-colors hover:text-mist-ink"
          >
            {t.nav.contact}
          </Link>
        </nav>

        <div className="mt-2 px-6">
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
            <Globe className="h-3.5 w-3.5" />
            {t.nav.languageLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {LOCALES.map((code) => (
              <Link
                key={code}
                href={pathInLocale(pathname, code)}
                onClick={onClose}
                className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                  code === locale
                    ? "border-mist bg-mist/10 font-semibold text-mist-ink"
                    : "border-mist text-ink hover:border-mist"
                }`}
              >
                {DICTS[code].langName}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-3 p-6">
          <a href={CONTACT.phoneHref} className="btn-navy w-full">
            <Phone className="h-4 w-4" />
            {CONTACT.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
