import type { MenuCategory } from "@/lib/types";

export function CategoryTabs({
  categories,
  active,
  onChange,
}: {
  categories: MenuCategory[];
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="Menü kategorileri"
      className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
    >
      {[{ id: "hepsi", label: "Hepsi" }, ...categories].map((c) => {
        const isActive = active === c.id;
        return (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(c.id)}
            className={`focus-ring shrink-0 rounded-full border px-4 py-2.5 text-sm font-bold uppercase tracking-wide transition-colors ${
              isActive
                ? "border-primary bg-primary text-on-primary"
                : "border-border-strong bg-transparent text-text/80 hover:border-text"
            }`}
          >
            {c.label}
          </button>
        );
      })}
    </div>
  );
}
