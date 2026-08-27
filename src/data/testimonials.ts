import type { Testimonial } from "@/lib/types";

/**
 * PLACEHOLDER TESTIMONIALS — clearly marked, not real reviews.
 * Replace with genuine customer feedback before launch.
 */
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Örnek Müşteri — Ayşe K.",
    rating: 5,
    quote: "Şehirde yediğim en çıtır tavuk. Kutudan çıkar çıkmaz kokusu bile inanılmaz.",
    isPlaceholder: true,
  },
  {
    id: "t2",
    name: "Örnek Müşteri — Mert T.",
    rating: 5,
    quote: "Aile kovası gerçekten doyurdu, fiyatına da değdi. Yine sipariş vereceğiz.",
    isPlaceholder: true,
  },
  {
    id: "t3",
    name: "Örnek Müşteri — Elif D.",
    rating: 4,
    quote: "Wrap'ı çok sevdim, sos seçenekleri harika. Teslimat da hızlıydı.",
    isPlaceholder: true,
  },
  {
    id: "t4",
    name: "Örnek Müşteri — Can Y.",
    rating: 5,
    quote: "Inferno burger tam kelimenin hakkını veriyor, gerçekten acı ve gerçekten lezzetli.",
    isPlaceholder: true,
  },
];

export const aggregateRating = {
  value: 4.8,
  count: 312,
  isPlaceholder: true,
};
