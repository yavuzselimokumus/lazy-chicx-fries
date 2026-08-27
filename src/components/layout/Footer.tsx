import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Container } from "@/components/ui/Container";
import { restaurant } from "@/data/restaurant";
import { branches } from "@/data/locations";
import { menuCategories } from "@/data/menu";

export function Footer() {
  const branch = branches[0];

  return (
    <footer className="border-t border-border bg-bg-elevated pt-16">
      <Container className="grid gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <Image
              src={restaurant.logo}
              alt={`${restaurant.name} logosu`}
              width={48}
              height={48}
              className="h-12 w-12 rounded-full"
            />
            <span className="text-display text-2xl uppercase text-text">
              Lazy Chix <span className="text-primary">&</span> Fries
            </span>
          </div>
          <p className="max-w-xs text-sm text-muted">{restaurant.shortDescription}</p>
          <div className="flex gap-3 pt-2">
            {restaurant.socialLinks.map((s) => (
              <a
                key={s.platform}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.platform}
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-text transition-colors hover:border-accent hover:text-accent"
              >
                <SocialIcon platform={s.platform} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Menü kategorileri" className="flex flex-col gap-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wide text-accent">Menü</h3>
          {menuCategories.slice(0, 6).map((c) => (
            <Link
              key={c.id}
              href={`#menu`}
              className="focus-ring w-fit text-sm text-muted transition-colors hover:text-text"
            >
              {c.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wide text-accent">Konum & Saatler</h3>
          <p className="flex items-start gap-2 text-sm text-muted">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {branch.addressLine}, {branch.city}
          </p>
          {branch.hours.map((h) => (
            <p key={h.days} className="text-sm text-muted">
              {h.days}: <span className="text-text">{h.hours}</span>
            </p>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wide text-accent">İletişim</h3>
          <a href={restaurant.orderingLinks.phone} className="focus-ring flex w-fit items-center gap-2 text-sm text-muted hover:text-text">
            <Phone className="h-4 w-4" aria-hidden="true" /> {restaurant.phone}
          </a>
          <a
            href={restaurant.orderingLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring flex w-fit items-center gap-2 text-sm text-muted hover:text-text"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp&apos;tan Yaz
          </a>
          <a href={`mailto:${restaurant.email}`} className="focus-ring w-fit text-sm text-muted hover:text-text">
            {restaurant.email}
          </a>
        </div>
      </Container>

      <div className="border-t border-border py-6">
        <Container className="flex flex-col items-center justify-between gap-3 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {restaurant.legalName}. Tüm hakları saklıdır.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="focus-ring hover:text-text">Gizlilik Politikası</Link>
            <Link href="/terms" className="focus-ring hover:text-text">Kullanım Koşulları</Link>
            <Link href="/cookies" className="focus-ring hover:text-text">Çerez Politikası</Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
