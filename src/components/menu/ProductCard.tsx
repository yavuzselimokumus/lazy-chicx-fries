"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { FoodImage } from "@/components/ui/FoodImage";
import { TagBadge } from "@/components/ui/Badge";
import { Price } from "@/components/ui/Price";
import { ProductModal } from "@/components/menu/ProductModal";
import { restaurant } from "@/data/restaurant";
import { track } from "@/lib/analytics";
import type { MenuItem } from "@/lib/types";

export function ProductCard({ item }: { item: MenuItem }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const unavailable = item.isAvailable === false;

  return (
    <div className="group flex flex-col overflow-hidden rounded-lg bg-surface shadow-card transition-transform duration-300 hover:-translate-y-1 hover:shadow-lift">
      <button
        type="button"
        onClick={() => {
          if (unavailable) return;
          track("product_click", { id: item.id });
          setModalOpen(true);
        }}
        disabled={unavailable}
        aria-label={`${item.name} detaylarını gör`}
        className="focus-ring relative aspect-[4/3] w-full overflow-hidden bg-bg-elevated text-left disabled:cursor-not-allowed"
      >
        <FoodImage
          src={item.image}
          alt={item.name}
          fill
          loading="lazy"
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
          className={`object-cover transition-transform duration-500 ${
            unavailable ? "grayscale opacity-50" : "group-hover:scale-105"
          }`}
        />
        {item.tags?.length ? (
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <TagBadge key={tag} tag={tag} />
            ))}
          </div>
        ) : null}
        {unavailable ? (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <span className="rounded-full bg-bg px-3 py-1 text-xs font-bold uppercase text-text">
              Şu An Yok
            </span>
          </div>
        ) : null}
      </button>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-lg font-extrabold leading-tight text-text">{item.name}</h3>
        <p className="line-clamp-2 flex-1 text-sm text-muted">{item.description}</p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <Price amount={item.price} size="sm" />
          <button
            type="button"
            disabled={unavailable}
            onClick={() => {
              track("add_to_order", { id: item.id, source: "card" });
              setAdded(true);
              window.setTimeout(() => setAdded(false), 1600);
            }}
            aria-label={`${item.name} sepete ekle`}
            className="focus-ring flex min-h-[40px] items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold uppercase tracking-wide text-on-primary transition-colors hover:bg-primary-hover disabled:bg-white/10 disabled:text-muted"
          >
            {added ? (
              "Eklendi ✓"
            ) : (
              <>
                <Plus className="h-4 w-4" aria-hidden="true" />
                Ekle
              </>
            )}
          </button>
        </div>
      </div>

      <ProductModal item={modalOpen ? item : null} onClose={() => setModalOpen(false)} />
    </div>
  );
}
