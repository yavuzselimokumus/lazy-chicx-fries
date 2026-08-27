"use client";

import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FoodImage } from "@/components/ui/FoodImage";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { formatPrice } from "@/lib/format";
import { comboOffers } from "@/data/combos";
import { restaurant } from "@/data/restaurant";
import { track } from "@/lib/analytics";

export function Combos() {
  return (
    <section className="bg-bg-elevated py-20 sm:py-24" aria-labelledby="combo-heading">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          id="combo-heading"
          eyebrow="Daha Fazlası İçin"
          title="Combo Yap, Kazan."
          subtitle="Tek tek almak yerine, hepsini bir arada daha uygun fiyata al."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {comboOffers.map((combo, i) => {
            const savings = combo.singlePrice - combo.comboPrice;
            const savingsPct = Math.round((savings / combo.singlePrice) * 100);
            return (
              <Reveal key={combo.id} delay={i * 100}>
                <div className="grid gap-0 overflow-hidden rounded-lg bg-surface shadow-card sm:grid-cols-[1fr_1.1fr]">
                  <div className="relative aspect-[4/3] sm:aspect-auto">
                    <FoodImage
                      src={combo.image}
                      alt={`${combo.name} servis çekimi`}
                      fill
                      loading="lazy"
                      sizes="(min-width: 1024px) 400px, 90vw"
                      className="object-cover"
                    />
                    <div className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1.5 text-sm font-extrabold text-on-accent">
                      %{savingsPct} avantajlı
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 p-6">
                    <h3 className="text-display text-2xl uppercase text-text sm:text-3xl">{combo.name}</h3>
                    <p className="text-sm text-muted">{combo.description}</p>
                    <ul className="flex flex-col gap-1.5">
                      {combo.includes.map((inc) => (
                        <li key={inc} className="flex items-center gap-2 text-sm text-text/85">
                          <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                          {inc}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-2 flex items-end justify-between gap-4 rounded-lg bg-bg-elevated p-4">
                      <div>
                        <p className="text-xs text-muted line-through">{formatPrice(combo.singlePrice)}</p>
                        <p className="font-display text-3xl text-accent">{formatPrice(combo.comboPrice)}</p>
                      </div>
                      <p className="text-right text-xs font-bold text-accent">
                        {formatPrice(savings)}
                        <br />
                        tasarruf
                      </p>
                    </div>

                    <Button
                      href={restaurant.orderingLinks.website}
                      variant="accent"
                      className="w-full"
                      onClick={() => track("combo_click", { id: combo.id })}
                    >
                      {combo.cta}
                    </Button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
