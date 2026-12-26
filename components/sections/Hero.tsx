import Image from "next/image";
import { Star } from "lucide-react";
import type { SiteDict } from "@/lib/content/types";
import type { Locale } from "@/lib/content";
import type { ImageMeta } from "@/lib/admin/types";
import { CONTACT } from "@/lib/constants";
import ContactForm from "@/components/ui/ContactForm";

export default function Hero({
  t,
  locale,
  image,
}: {
  t: SiteDict;
  locale: Locale;
  image: ImageMeta;
}) {
  return (
    <section className="relative flex min-h-[92vh] items-start overflow-hidden bg-navy md:items-center">
      {/* Phones: the photo shows clearly in a band at the top and fades into
          navy, with the headline below it. Wider screens: the photo sits
          behind the text with a left-to-right fade. */}
      <div className="absolute inset-x-0 top-0 h-[330px] md:inset-0 md:h-auto">
        <Image
          src="/images/pages/cash-for-my-house-chicago-avoid-traditional-sale-months-stress.webp"
          alt={image.alt}
          title={image.title}
          fill
          priority
          className="object-cover object-center md:object-[60%_center] md:opacity-50"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-navy/0 via-navy/25 to-navy md:hidden"
          aria-hidden
        />
      </div>
      <div
        className="absolute inset-0 hidden bg-gradient-to-r from-navy via-navy/85 to-navy/30 md:block"
        aria-hidden
      />
      <div className="container-custom relative grid w-full grid-cols-1 items-center gap-10 pb-32 pt-[290px] md:pt-36 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div className="hero-stagger max-w-2xl">
          <h1 className="text-4xl leading-[1.12] !text-white sm:text-5xl lg:text-6xl">
            {t.hero.titleLead}{" "}
            <em className="italic text-mist">{t.hero.titleAccent}</em>{" "}
            {t.hero.titleTail}
          </h1>
          {/* The phone number in the subtitle becomes a tap-to-call link. */}
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            {t.hero.subtitle.split(CONTACT.phone).map((part, j) => (
              <span key={j}>
                {j > 0 && (
                  <a
                    href={CONTACT.phoneHref}
                    className="whitespace-nowrap font-semibold text-white underline decoration-mist underline-offset-4 hover:text-mist"
                  >
                    {CONTACT.phone}
                  </a>
                )}
                {part}
              </span>
            ))}
          </p>
          <ul className="mt-6 space-y-2.5">
            {t.hero.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-2.5 text-[15px] leading-snug text-white/85"
              >
                <span className="mt-0.5 text-mist" aria-hidden>
                  ✓
                </span>
                {bullet}
              </li>
            ))}
          </ul>
          <p className="mt-8 flex items-center gap-2 text-sm text-white/60">
            <span className="flex text-mist" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </span>
            {t.hero.trustLine}
          </p>
        </div>
        {/* The lead form sits in the hero, the one call to action on the
            page besides the phone number. Same form and Step 2 as /contact. */}
        <div
          id="offer-form"
          className="scroll-mt-28 rounded-2xl bg-white p-6 shadow-lift sm:p-8"
        >
          <ContactForm
            t={t.contactPage}
            s={t.step2}
            lang={locale}
            heading={{ title: t.hero.formTitle, subtitle: t.hero.formSubtitle }}
            compact
          />
        </div>
      </div>
    </section>
  );
}
