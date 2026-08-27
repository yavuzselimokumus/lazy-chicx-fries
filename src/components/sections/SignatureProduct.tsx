"use client";

import { FoodImage } from "@/components/ui/FoodImage";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Price } from "@/components/ui/Price";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { menuItems } from "@/data/menu";
import { restaurant } from "@/data/restaurant";
import { track } from "@/lib/analytics";

export function SignatureProduct() {
  const item = menuItems.find((i) => i.id === "lazy-stack")!;

  return (
    <section id="hakkimizda" className="relative overflow-hidden bg-bg-elevated py-20 sm:py-28" aria-labelledby="signature-heading">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]"
      />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md -rotate-2 overflow-hidden rounded-lg shadow-lift lg:max-w-lg">
            <FoodImage
              src={item.image}
              alt="Lazy Stack imza burgerin dramatik yakın çekimi, eriyen peynir ve çıtır bacon detayları"
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 500px, 90vw"
              className="object-cover"
            />
          </div>
          <span
            aria-hidden="true"
            className="text-display absolute -bottom-6 -right-2 hidden text-[7rem] leading-none text-primary/20 sm:block lg:-right-8"
          >
            01
          </span>
        </Reveal>

        <Reveal delay={100} className="order-1 flex flex-col items-start gap-5 lg:order-2">
          <Badge variant="primary">İmza Ürün</Badge>
          <h2 id="signature-heading" className="text-display text-5xl uppercase leading-[0.9] text-text sm:text-6xl lg:text-7xl">
            Yeni Takıntın <span className="text-primary">Burada.</span>
          </h2>
          <p className="max-w-md text-muted">{item.description}</p>
          <ul className="flex flex-col gap-1.5 text-sm text-text/80">
            {item.ingredients?.map((ing) => (
              <li key={ing} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                {ing}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-6 pt-2">
            <Price amount={item.price} size="lg" />
            <Button
              href={restaurant.orderingLinks.website}
              variant="primary"
              size="lg"
              onClick={() => track("add_to_order", { id: item.id, source: "signature" })}
            >
              Şimdi Dene
            </Button>
          </div>
          <p className="max-w-md border-t border-border pt-5 text-sm text-muted">{restaurant.description}</p>
        </Reveal>
      </Container>
    </section>
  );
}
