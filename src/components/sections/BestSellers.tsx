import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/components/menu/ProductCard";
import { menuItems } from "@/data/menu";

export function BestSellers() {
  const bestsellers = menuItems.filter((item) => item.isPopular).slice(0, 8);

  return (
    <section className="bg-bg py-20 sm:py-24" aria-labelledby="bestsellers-heading">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          id="bestsellers-heading"
          eyebrow="En Çok Sevilenler"
          title="Herkesin Konuştuğu Lezzetler"
          subtitle="Ne sipariş edeceğini bilmiyorsan buradan başla."
        />
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {bestsellers.map((item, i) => (
            <Reveal key={item.id} delay={i * 60}>
              <ProductCard item={item} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
