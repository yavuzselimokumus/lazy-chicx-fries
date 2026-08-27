"use client";

import { ShoppingBag } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { track } from "@/lib/analytics";

export function MobileOrderBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border-strong bg-bg/95 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={restaurant.orderingLinks.website}
        onClick={() => track("order_now_click", { source: "mobile-sticky-bar" })}
        className="focus-ring flex min-h-[56px] items-center justify-center gap-2 px-4 py-3 text-base font-bold uppercase tracking-wide text-on-primary bg-primary active:bg-primary-hover"
      >
        <ShoppingBag className="h-5 w-5" aria-hidden="true" />
        Sipariş Ver
      </a>
    </div>
  );
}
