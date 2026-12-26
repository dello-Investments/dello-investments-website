import { Star } from "lucide-react";
import type { SiteDict } from "@/lib/content/types";
import { SOCIAL } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";

// Real seller reviews in one slim row: the 5.0 rating, then the quotes word
// for word, first name and last initial only. The id stays "story" because
// the Spanish menu links to #story; the about line lives here now.

function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="flex text-steel" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} fill-current`} aria-hidden />
      ))}
    </span>
  );
}

function Byline({ name, source }: { name: string; source: string }) {
  return (
    <p className="mt-4 text-sm font-semibold text-ink">
      {name} <span className="font-normal text-muted">· {source}</span>
    </p>
  );
}

export default function Reviews({ t }: { t: SiteDict }) {
  const r = t.reviews;
  const allLink = (
    <a
      href={SOCIAL.google}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-steel underline decoration-mist underline-offset-4 transition-colors hover:text-navy"
    >
      {r.allLink}
    </a>
  );

  return (
    <section id="story" className="scroll-mt-24 pb-4 pt-16">
      <div className="container-custom">
        <h2 className="sr-only">{r.title}</h2>
        <Reveal variant="fade-up">
          <div className="grid gap-8 border-y border-mist-light py-10 lg:grid-cols-4 lg:gap-10">
            <div>
              <p className="font-heading text-4xl text-navy">5.0</p>
              <div className="mt-2">
                <Stars />
              </div>
              <p className="mt-2 text-sm text-muted">
                {r.ratingLine.replace(/^5\.0\s*/, "")}
              </p>
              <p className="mt-3 text-sm">{allLink}</p>
            </div>
            {r.items.map((item) => (
              <figure key={item.name}>
                <blockquote className="text-[15px] leading-relaxed text-ink">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption>
                  <Byline name={item.name} source={item.source} />
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-muted">{r.aboutLine}</p>
        </Reveal>
      </div>
    </section>
  );
}
