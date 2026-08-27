"use client";

import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { restaurant } from "@/data/restaurant";
import { branches } from "@/data/locations";
import { track } from "@/lib/analytics";

export function Location() {
  const branch = branches[0];
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.mapsQuery)}`;

  return (
    <section id="location" className="bg-bg-elevated py-20 sm:py-24" aria-labelledby="location-heading">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <SectionHeading id="location-heading" eyebrow="Bizi Bul" title="Gel, Çıtırı Yaşa." />

          {restaurant.isPlaceholder ? (
            <p className="rounded-lg border border-dashed border-border-strong bg-bg px-4 py-3 text-sm text-muted">
              Şube adres bilgisi yakında eklenecek. Aşağıdaki bilgiler örnek amaçlıdır.
            </p>
          ) : null}

          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <p className="text-text/90">
                {branch.addressLine}, {branch.city}
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <div className="flex flex-col gap-1 text-text/90">
                {branch.hours.map((h) => (
                  <p key={h.days}>
                    <span className="text-muted">{h.days}:</span> {h.hours}
                  </p>
                ))}
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <a
                href={restaurant.orderingLinks.phone}
                onClick={() => track("phone_click", { source: "location" })}
                className="focus-ring text-text/90 hover:text-accent"
              >
                {branch.phone}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              href={directionsUrl}
              external
              variant="accent"
              onClick={() => track("directions_click", { branch: branch.id })}
              icon={<Navigation className="h-4 w-4" aria-hidden="true" />}
            >
              Yol Tarifi Al
            </Button>
            <Button
              href={restaurant.orderingLinks.website}
              variant="secondary"
              onClick={() => track("order_now_click", { source: "location" })}
            >
              Sipariş Ver
            </Button>
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-surface">
          {restaurant.isPlaceholder ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_center,rgba(255,61,31,0.12),transparent_65%)] text-center">
              <MapPin className="h-10 w-10 text-primary" aria-hidden="true" />
              <p className="max-w-[220px] text-sm text-muted">
                Harita, gerçek şube adresi eklendiğinde burada görüntülenecek.
              </p>
            </div>
          ) : (
            <iframe
              title={`${branch.name} konum haritası`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(branch.mapsQuery)}&output=embed`}
              className="absolute inset-0 h-full w-full grayscale-[30%] contrast-[1.1]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          )}
        </div>
      </Container>
    </section>
  );
}
