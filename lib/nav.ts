import { localePrefix, type Locale } from "@/lib/content";
import type { SiteDict } from "@/lib/content/types";

export interface NavLink {
  href: string;
  label: string;
}

// One definition of the menu, shared by the header, the mobile drawer and the
// footer, so they can never drift apart.
//
// The 77 pages ported off Carrot are English only. English visitors get the
// real pages; Spanish and Polish visitors keep the on-page anchors, because
// sending them to English pages from a Spanish menu is a worse experience than
// scrolling to the equivalent section.
export function mainNav(t: SiteDict, locale: Locale): NavLink[] {
  if (locale !== "en") {
    const prefix = localePrefix(locale);
    return [
      { href: `${prefix}/#story`, label: t.nav.about },
      { href: `${prefix}/#process`, label: t.nav.howItWorks },
      { href: `${prefix}/#situations`, label: t.nav.situations },
      { href: `${prefix}/#faq`, label: t.nav.faq },
    ];
  }
  return [
    { href: "/about-us", label: t.nav.about },
    { href: "/how-it-works", label: t.nav.howItWorks },
    { href: "/situations", label: t.nav.situations },
    { href: "/chicago-neighborhoods", label: "Neighborhoods" },
    { href: "/blog", label: "Blog" },
    { href: "/faqs", label: t.nav.faq },
  ];
}

// The header menu: a few top items, some with dropdowns (the Squarespace
// layout). English gets real pages grouped by what the seller needs. Spanish
// keeps on-page anchors as flat links, for the same reason as mainNav above.
// Commercial stays out on purpose: footer only, so the menus stay residential.
export interface NavItem {
  label: string;
  href?: string;
  children?: NavLink[];
}

export function headerNav(t: SiteDict, locale: Locale): NavItem[] {
  if (locale !== "en") return mainNav(t, locale);
  return [
    {
      label: "Sell Your House",
      children: [
        { href: "/sell-my-house-fast-chicago", label: "Sell My House Fast Chicago" },
        { href: "/cash-home-buyers-chicago", label: "Cash Home Buyers" },
        { href: "/as-is-home-buying-chicago", label: "Sell As-Is, No Repairs" },
        { href: "/sell-house-without-realtor-chicago", label: "Sell Without a Realtor" },
        { href: "/multi-unit-building-purchase-chicago", label: "2-4 Flats & Multi-Units" },
        { href: "/free-home-valuation-chicago", label: "Free Home Valuation" },
      ],
    },
    {
      label: "Situations",
      children: [
        { href: "/foreclosure-service-chicago", label: "Foreclosure" },
        { href: "/pre-foreclosure-house-buying-chicago", label: "Pre-Foreclosure" },
        { href: "/behind-on-mortgage-help-chicago", label: "Behind on Mortgage" },
        { href: "/property-tax-delinquency-help-chicago", label: "Behind on Property Taxes" },
        { href: "/inherited-property-sales-chicago", label: "Inherited House" },
        { href: "/probate-property-purchase-chicago", label: "Probate" },
        { href: "/tired-landlord-solutions-chicago", label: "Tired Landlord" },
        { href: "/divorce-property-sale-chicago", label: "Divorce" },
        { href: "/vacant-house-purchase-chicago", label: "Vacant House" },
        { href: "/damaged-house-purchase-chicago", label: "Damaged House" },
        { href: "/situations", label: "See All Situations" },
      ],
    },
    { label: "Neighborhoods", href: "/chicago-neighborhoods" },
    {
      label: "Learn",
      children: [
        { href: "/about-us", label: t.nav.about },
        { href: "/how-it-works", label: t.nav.howItWorks },
        { href: "/faqs", label: t.nav.faq },
        { href: "/blog", label: "Blog" },
      ],
    },
  ];
}

// The footer carries a couple of extras the header has no room for.
export function footerNav(t: SiteDict, locale: Locale): NavLink[] {
  const links = mainNav(t, locale);
  if (locale !== "en")
    return [
      ...links,
      { href: `${localePrefix(locale)}/contact`, label: t.nav.contact },
    ];
  return [...links, { href: "/contact", label: t.nav.contact }];
}

// The header's main button. On the commercial page it points at that page's
// own form instead of the residential cash-offer form (that page never says
// "cash": financing is sometimes involved).
export function offerButton(
  t: SiteDict,
  pathname: string,
  prefix: string,
): NavLink {
  if (pathname.startsWith("/sell-commercial-property"))
    return { href: "#property-form", label: "Send My Property Details" };
  return { href: `${prefix}/contact`, label: t.nav.getOffer };
}
