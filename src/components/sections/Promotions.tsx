"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FoodImage } from "@/components/ui/FoodImage";
import { Reveal } from "@/components/ui/Reveal";
import { restaurant } from "@/data/restaurant";
import { promotions } from "@/data/promotions";
import { track } from "@/lib/analytics";

export function Promotions() {
  return (
    <section id="promotions" className="bg-bg py-20 sm:py-24" aria-labelledby="promotions-heading">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          id="promotions-heading"
          eyebrow="Kampanyalar"
          title="Fırsat Kaçırma."
          subtitle="Her gün, her bütçeye uygun bir kampanya seni bekliyor."
        />

        <div className="scrollbar-none -mx-5 flex gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {promotions.map((promo, i) => (
            <Reveal key={promo.id} delay={i * 60} className="w-[78vw] shrink-0 sm:w-auto">
              <a
                href={restaurant.orderingLinks.website}
                onClick={() => track("promotion_click", { id: promo.id })}
                className="focus-ring group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-lg shadow-card"
              >
                <FoodImage
                  src={promo.image}
                  alt={promo.title}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 380px, 78vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <span className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1.5 text-sm font-extrabold text-on-primary">
                  {promo.badge}
                </span>
                <div className="relative flex flex-col gap-1.5 p-5">
                  <h3 className="text-display text-2xl uppercase text-text">{promo.title}</h3>
                  <p className="text-sm text-text/80">{promo.description}</p>
                  {promo.validity ? (
                    <p className="text-xs font-bold uppercase tracking-wide text-accent">{promo.validity}</p>
                  ) : null}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
