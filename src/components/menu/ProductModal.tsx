"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { FoodImage } from "@/components/ui/FoodImage";
import { TagBadge } from "@/components/ui/Badge";
import { Price } from "@/components/ui/Price";
import { Button } from "@/components/ui/Button";
import { restaurant } from "@/data/restaurant";
import { track } from "@/lib/analytics";
import type { MenuItem } from "@/lib/types";

export function ProductModal({
  item,
  onClose,
}: {
  item: MenuItem | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (item) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [item]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="product-modal-title"
      className="m-auto max-h-[90vh] w-[min(560px,92vw)] overflow-y-auto rounded-lg bg-surface p-0 text-text backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      {item ? (
        <div>
          <div className="relative aspect-[4/3] w-full">
            <FoodImage src={item.image} alt={item.name} fill sizes="560px" className="object-cover" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="focus-ring absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="flex flex-col gap-4 p-6">
            <div className="flex flex-wrap gap-2">
              {item.tags?.map((tag) => <TagBadge key={tag} tag={tag} />)}
            </div>
            <h3 id="product-modal-title" className="text-display text-3xl uppercase text-text">
              {item.name}
            </h3>
            <p className="text-muted">{item.description}</p>
            {item.allergens?.length ? (
              <p className="text-xs text-muted">
                <span className="font-bold text-text/80">Alerjenler: </span>
                {item.allergens.join(", ")}
              </p>
            ) : null}
            <div className="flex items-center justify-between gap-4 border-t border-border pt-4">
              <Price amount={item.price} size="lg" />
              <Button
                href={restaurant.orderingLinks.website}
                variant="primary"
                onClick={() => {
                  track("add_to_order", { id: item.id, source: "modal" });
                  onClose();
                }}
              >
                Sepete Ekle
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
