import type { SiteDict } from "@/lib/content/types";
import type { Locale } from "@/lib/content";
import { CONTACT } from "@/lib/constants";
import ContactForm from "@/components/ui/ContactForm";
import Reveal from "@/components/ui/Reveal";

// Closing section on the homepage, every content page, blog post and the blog
// index (the old Squarespace layout): three ways to get started on the left,
// the lead form on the right. Same form, Step 2 and /api/contact as the hero
// and /contact; the lead's submitPage says which page it came from.
// The commercial page keeps its own form (CommercialCTA).
export default function BottomForm({
  t,
  locale,
}: {
  t: SiteDict;
  locale: Locale;
}) {
  const b = t.bottomForm;
  const link =
    "font-semibold text-white underline decoration-mist underline-offset-4 hover:text-mist";
  return (
    <section id="get-offer" className="scroll-mt-24 bg-steel">
      <div className="container-custom section-padding grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal variant="fade-up">
          <h2 className="text-3xl !text-white sm:text-4xl lg:text-5xl">
            {b.title}
          </h2>
          <p className="mt-8 font-semibold text-white">{b.intro}</p>
          <dl className="mt-6 space-y-6 text-white/80">
            <div>
              <dt className="font-semibold text-white">
                {b.call.label}{" "}
                <a
                  href={CONTACT.phoneHref}
                  className={`${link} whitespace-nowrap`}
                >
                  {CONTACT.phone}
                </a>
              </dt>
              <dd className="mt-1">{b.call.body}</dd>
            </div>
            <div>
              <dt className="font-semibold text-white">{b.offer.label}</dt>
              <dd className="mt-1">{b.offer.body}</dd>
            </div>
            <div>
              <dt className="font-semibold text-white">
                {b.email.label}{" "}
                <a
                  href={`mailto:${CONTACT.email}`}
                  className={`${link} break-all`}
                >
                  {CONTACT.email}
                </a>
              </dt>
              <dd className="mt-1">{b.email.body}</dd>
            </div>
          </dl>
        </Reveal>
        <Reveal variant="fade-up" delay={120}>
          <div className="rounded-2xl bg-white p-6 shadow-lift sm:p-8">
            <ContactForm
              t={t.contactPage}
              s={t.step2}
              lang={locale}
              heading={null}
              compact
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
