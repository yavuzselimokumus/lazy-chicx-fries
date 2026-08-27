"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { restaurant } from "@/data/restaurant";
import { track } from "@/lib/analytics";

const navItems = [
  { label: "Menü", href: "#menu" },
  { label: "Kampanyalar", href: "#promotions" },
  { label: "Hakkımızda", href: "#hakkimizda" },
  { label: "Şubeler", href: "#location" },
  { label: "İletişim", href: "#order" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[padding,background-color,backdrop-filter] duration-300 ${
        scrolled
          ? "bg-bg/85 backdrop-blur-md border-b border-border py-2 shadow-lg shadow-black/20"
          : "bg-transparent py-4 border-b border-transparent"
      }`}
    >
      <Container className="flex items-center justify-between gap-4">
        <Link href="#top" className="focus-ring flex items-center gap-2.5 rounded-md">
          <Image
            src={restaurant.logo}
            alt={`${restaurant.name} logosu`}
            width={44}
            height={44}
            priority
            className="h-10 w-10 rounded-full sm:h-11 sm:w-11"
          />
          <span className="text-display hidden text-xl uppercase tracking-tight text-text sm:block sm:text-2xl">
            Lazy Chix <span className="text-primary">&</span> Fries
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Ana menü">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring rounded-md text-sm font-bold uppercase tracking-wide text-text/85 transition-colors hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button
            href={restaurant.orderingLinks.website}
            variant="primary"
            onClick={() => track("order_now_click", { source: "navbar" })}
          >
            Sipariş Ver
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={restaurant.orderingLinks.phone}
            aria-label="Bizi ara"
            onClick={() => track("phone_click", { source: "navbar-mobile" })}
            className="focus-ring flex h-11 w-11 items-center justify-center rounded-full border border-border-strong text-text"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            onClick={() => setOpen((v) => !v)}
            className="focus-ring flex h-11 w-11 items-center justify-center rounded-full bg-surface text-text"
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {open ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            aria-label="Menüyü kapat"
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Ana menü"
            className="relative mt-[64px] flex flex-col gap-1 bg-bg-elevated p-6 shadow-lift"
          >
            {navItems.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                ref={i === 0 ? firstLinkRef : undefined}
                onClick={() => setOpen(false)}
                className="focus-ring rounded-md px-2 py-4 text-xl font-bold uppercase tracking-wide text-text border-b border-border last:border-none"
              >
                {item.label}
              </Link>
            ))}
            <Button
              href={restaurant.orderingLinks.website}
              variant="primary"
              className="mt-4 w-full"
              onClick={() => {
                track("order_now_click", { source: "navbar-mobile-menu" });
                setOpen(false);
              }}
            >
              Sipariş Ver
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
