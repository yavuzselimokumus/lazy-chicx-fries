"use client";

import { Flame, Package, Timer } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FoodImage } from "@/components/ui/FoodImage";
import { restaurant } from "@/data/restaurant";
import { track } from "@/lib/analytics";

const trustItems = [
  { icon: Flame, label: "Taze Kızartma" },
  { icon: Package, label: "Bol Porsiyon" },
  { icon: Timer, label: "Hızlı Teslimat" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-bg">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full bg-primary/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-15%] h-[420px] w-[420px] rounded-full bg-accent/15 blur-[100px]"
      />

      <Container className="relative grid gap-10 pt-8 pb-16 sm:pt-12 lg:grid-cols-2 lg:items-center lg:gap-8 lg:pt-16 lg:pb-24">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-accent backdrop-blur">
            {restaurant.badge}
          </span>

          <h1 className="text-display text-5xl uppercase leading-[0.92] text-text sm:text-6xl lg:text-[4.5rem]">
            Özlediğin <span className="text-primary">Tavuk</span> Burada.
          </h1>

          <p className="max-w-md text-lg text-muted">
            Çıtır kaplama, sulu iç, bol porsiyon. Sipariş ver, sıcak sıcak kapında.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button
              href={restaurant.orderingLinks.website}
              variant="primary"
              size="lg"
              onClick={() => track("order_now_click", { source: "hero" })}
            >
              Sipariş Ver
            </Button>
            <Button
              href="#menu"
              variant="secondary"
              size="lg"
              onClick={() => track("menu_view", { source: "hero" })}
            >
              Menüye Bak
            </Button>
          </div>

          <div className="mt-2 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-6">
            {trustItems.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm font-semibold text-text/85">
                <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                {label}
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute inset-6 rounded-full bg-gradient-to-br from-primary/40 via-accent/20 to-transparent blur-2xl"
          />
          <FoodImage
            src={restaurant.heroImage}
            alt="Çıtır kaplamalı, sıcak servis edilen imza tavuk burger yakın çekimi"
            fill
            priority
            sizes="(min-width: 1024px) 560px, 90vw"
            className="relative z-10 rounded-[2.5rem] object-cover shadow-lift"
          />
        </div>
      </Container>
    </section>
  );
}
