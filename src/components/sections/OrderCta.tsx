"use client";

import { Phone, MessageCircle, Truck, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { restaurant } from "@/data/restaurant";
import { track } from "@/lib/analytics";

export function OrderCta() {
  return (
    <section id="order" className="relative overflow-hidden bg-primary py-20 sm:py-24" aria-labelledby="order-heading">
      <div aria-hidden="true" className="grain-overlay absolute inset-0" />
      <Container className="relative flex flex-col items-center gap-10 text-center">
        <SectionHeading
          id="order-heading"
          title="Açsan? Hallettik."
          subtitle="Nereden sipariş vermek istersen, tavuk seni bekliyor."
          align="center"
          tone="dark"
        />

        <div className="flex flex-wrap justify-center gap-3">
          <Button
            href="#menu"
            variant="inverse"
            onClick={() => track("menu_view", { source: "order-cta" })}
            icon={<UtensilsCrossed className="h-4 w-4" aria-hidden="true" />}
          >
            Menüden Seç
          </Button>
          <Button
            href={restaurant.orderingLinks.delivery[0]?.url ?? "#"}
            external
            variant="inverse"
            onClick={() => track("delivery_click", { source: "order-cta" })}
            icon={<Truck className="h-4 w-4" aria-hidden="true" />}
          >
            Teslimat
          </Button>
          <Button
            href={restaurant.orderingLinks.pickup}
            variant="inverse"
            onClick={() => track("pickup_click", { source: "order-cta" })}
            icon={<ShoppingBag className="h-4 w-4" aria-hidden="true" />}
          >
            Gel Al
          </Button>
        </div>

        <div className="grid w-full max-w-3xl gap-3 sm:grid-cols-3">
          {restaurant.orderingLinks.delivery.map((platform) => (
            <a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("delivery_click", { platform: platform.name })}
              className="focus-ring rounded-lg border border-on-primary/30 bg-on-primary/10 px-4 py-4 text-sm font-bold uppercase tracking-wide text-on-primary transition-colors hover:bg-on-primary/20"
            >
              {platform.name}
            </a>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-4 border-t border-on-primary/25 pt-8">
          <a
            href={restaurant.orderingLinks.phone}
            onClick={() => track("phone_click", { source: "order-cta" })}
            className="focus-ring flex items-center gap-2 text-on-primary/90 hover:text-on-primary"
          >
            <Phone className="h-4 w-4" aria-hidden="true" /> {restaurant.phone}
          </a>
          <a
            href={restaurant.orderingLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("whatsapp_click", { source: "order-cta" })}
            className="focus-ring flex items-center gap-2 text-on-primary/90 hover:text-on-primary"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp&apos;tan Sipariş Ver
          </a>
        </div>
      </Container>
    </section>
  );
}
