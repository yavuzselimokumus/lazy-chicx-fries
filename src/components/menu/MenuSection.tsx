"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CategoryTabs } from "@/components/menu/CategoryTabs";
import { ProductGrid } from "@/components/menu/ProductGrid";
import { menuCategories, menuItems } from "@/data/menu";

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("hepsi");
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const byCategory =
      activeCategory === "hepsi" ? menuItems : menuItems.filter((i) => i.category === activeCategory);
    if (!query.trim()) return byCategory;
    const q = query.trim().toLocaleLowerCase("tr-TR");
    return byCategory.filter(
      (i) => i.name.toLocaleLowerCase("tr-TR").includes(q) || i.description.toLocaleLowerCase("tr-TR").includes(q),
    );
  }, [activeCategory, query]);

  return (
    <section id="menu" className="bg-bg py-20 sm:py-24" aria-labelledby="menu-heading">
      <Container className="flex flex-col gap-8">
        <SectionHeading
          id="menu-heading"
          eyebrow="Tam Menü"
          title="Ne İstersen Var"
          subtitle="Kategoriye göre gözat, aklına göre seç."
        />

        <div className="sticky top-[64px] z-30 -mx-5 flex flex-col gap-4 border-b border-border bg-bg/95 px-5 py-4 backdrop-blur-md sm:mx-0 sm:rounded-lg sm:border sm:px-5">
          <label className="relative">
            <span className="sr-only">Menüde ara</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Menüde ara..."
              className="focus-ring w-full rounded-full border border-border-strong bg-bg-elevated py-2.5 pl-10 pr-4 text-sm text-text placeholder:text-muted"
            />
          </label>
          <CategoryTabs categories={menuCategories} active={activeCategory} onChange={setActiveCategory} />
        </div>

        <ProductGrid items={items} />
      </Container>
    </section>
  );
}
