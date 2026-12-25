import Image from "next/image";
import { Check, ExternalLink } from "lucide-react";
import type { SiteDict } from "@/lib/content/types";
import Reveal from "@/components/ui/Reveal";
import type { ImageMeta } from "@/lib/admin/types";

// The trust section. It opens with the seller's real worry (lowball offers,
// price cuts right before closing) and answers it with open math, licenses
// that can be checked with the state, and a short inspection window. The
// id stays "story" because the Spanish menu links to #story.
export default function Story({ t, image }: { t: SiteDict; image: ImageMeta }) {
  const s = t.story;
  return (
    <section id="story" className="section-padding scroll-mt-24">
      <div className="container-custom grid items-center gap-14 lg:grid-cols-2">
        <Reveal variant="fade-right" className="mx-auto max-w-lg">
          <div className="relative">
            {/* Offset mist frame behind the photo */}
            <div
              className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border border-mist"
              aria-hidden
            />
            <Image
              src="/images/pages/dello-investments-team-chicago-real-estate.webp"
              alt={image.alt}
              title={image.title}
              width={640}
              height={427}
              className="relative rounded-2xl object-cover shadow-lift"
            />
          </div>
          <p className="mt-9 text-sm leading-relaxed text-muted">
            {s.aboutLine}
          </p>
        </Reveal>
        <div>
          <Reveal variant="fade-up">
            <p className="section-label">{s.label}</p>
            <h2 className="text-3xl sm:text-4xl">{s.title}</h2>
            <p className="mt-5 text-muted">{s.intro}</p>
          </Reveal>
          <Reveal variant="fade-up" delay={100}>
            <ul className="mt-7 space-y-5">
              {s.points.map((point) => (
                <li key={point.title} className="flex items-start gap-3">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mist/15">
                    <Check className="h-3.5 w-3.5 text-mist-ink" />
                  </span>
                  <p className="leading-relaxed text-muted">
                    <strong className="font-semibold text-ink">
                      {point.title}
                    </strong>{" "}
                    {point.body}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal variant="fade-up" delay={200}>
            <a
              href={s.licenseLookup.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 font-medium text-steel underline decoration-mist underline-offset-4 transition-colors hover:text-navy"
            >
              {s.licenseLookup.label}
              <ExternalLink className="h-4 w-4" aria-hidden />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
