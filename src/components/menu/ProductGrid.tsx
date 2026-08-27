import { ProductCard } from "@/components/menu/ProductCard";
import type { MenuItem } from "@/lib/types";

export function ProductGrid({ items }: { items: MenuItem[] }) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-border-strong py-16 text-center">
        <p className="text-lg font-bold text-text">Bu kategoride ürün bulunamadı.</p>
        <p className="text-sm text-muted">Farklı bir kategori dene ya da aramanı temizle.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
      {items.map((item) => (
        <ProductCard key={item.id} item={item} />
      ))}
    </div>
  );
}
