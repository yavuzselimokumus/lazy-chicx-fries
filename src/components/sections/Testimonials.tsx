import { Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials, aggregateRating } from "@/data/testimonials";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`5 üzerinden ${rating} yıldız`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < rating ? "fill-accent text-accent" : "text-border-strong"}`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="bg-bg-elevated py-20 sm:py-24" aria-labelledby="testimonials-heading">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="testimonials-heading"
            eyebrow="Müşterilerimiz Ne Diyor"
            title="Bize Güvenmene Gerek Yok."
          />
          <div className="flex items-center gap-3">
            <Stars rating={Math.round(aggregateRating.value)} />
            <p className="text-sm text-muted">
              <span className="font-extrabold text-text">{aggregateRating.value}</span> / 5 · {aggregateRating.count} değerlendirme
              {aggregateRating.isPlaceholder ? (
                <span className="ml-1 text-xs italic text-muted/70">(örnek veri)</span>
              ) : null}
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 60}>
              <figure className="flex h-full flex-col gap-4 rounded-lg border border-border bg-surface p-6">
                <Stars rating={t.rating} />
                <blockquote className="flex-1 text-sm text-text/90">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="text-xs font-bold uppercase tracking-wide text-muted">
                  {t.name}
                  {t.isPlaceholder ? <span className="ml-1 font-normal italic text-muted/70">· örnek</span> : null}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
