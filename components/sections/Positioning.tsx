import type { SiteDict } from "@/lib/content/types";
import Reveal from "@/components/ui/Reveal";

// The three positioning bands from Karen's August 2026 copy handoff: the
// licensed-GC promise, distressed/damaged properties, and foreclosure.
// body2Html carries one inline anchor of our own static copy, so
// dangerouslySetInnerHTML is safe; it never renders user or admin input.
export default function Positioning({ t }: { t: SiteDict }) {
  const p = t.positioning;
  return (
    <>
      <section className="section-padding bg-navy">
        <div className="container-custom">
          <Reveal variant="fade-up">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl !text-white sm:text-4xl">{p.gc.title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-white/80">
                {p.gc.body}
              </p>
              <p className="mt-6 inline-block rounded-full border border-mist/40 px-5 py-2 text-sm font-semibold tracking-wide text-mist">
                {p.gc.license}
              </p>
            </div>
          </Reveal>
        </div>
      </section>
      {/* Short bottom padding: Why Dello follows on the same cream, and two full
          paddings stacked left a big empty gap. */}
      <section className="pb-4 pt-20 md:pb-6 md:pt-28">
        <div className="container-custom grid items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
          <Reveal variant="fade-up" className="h-full">
            <div className="h-full rounded-2xl border-l-4 border-steel bg-white p-8 shadow-card sm:p-10">
              <h2 className="text-2xl sm:text-3xl">{p.distressed.title}</h2>
              <p className="mt-4 leading-relaxed text-ink/80">
                {p.distressed.body1}
              </p>
              <p className="mt-4 leading-relaxed text-ink/80">
                {p.distressed.body2}
              </p>
            </div>
          </Reveal>
          <Reveal variant="fade-up" delay={120} className="h-full">
            <div className="h-full rounded-2xl bg-steel p-8 shadow-card sm:p-10">
              <h2 className="text-2xl !text-white sm:text-3xl">
                {p.foreclosure.title}
              </h2>
              <p className="mt-4 leading-relaxed text-white/85">
                {p.foreclosure.body1}
              </p>
              <p
                className="rich-invert mt-4 leading-relaxed text-white/85"
                dangerouslySetInnerHTML={{ __html: p.foreclosure.body2Html }}
              />
              <p className="mt-5 font-semibold text-mist">
                {p.foreclosure.body3}
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
