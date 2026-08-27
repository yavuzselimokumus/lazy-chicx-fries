import type { ComboOffer } from "@/lib/types";

export const comboOffers: ComboOffer[] = [
  {
    id: "combo-signature",
    name: "Signature Combo",
    description: "İmza Crispy Chicken Burger, çıtır patates ve soğuk bir içecek.",
    image: "/images/combo-signature.jpg",
    includes: ["Crispy Chicken Burger", "Orta Boy Patates", "Orta Boy İçecek"],
    singlePrice: 195 + 90 + 55,
    comboPrice: 260,
    cta: "COMBO'YU AL",
  },
  {
    id: "combo-tenders",
    name: "Tenders Combo",
    description: "4 parça tenders, loaded fries ve seçtiğin içecek.",
    image: "/images/combo-tenders.jpg",
    includes: ["4 Adet Tenders", "Loaded Fries", "Orta Boy İçecek"],
    singlePrice: 185 + 160 + 55,
    comboPrice: 340,
    cta: "COMBO'YU AL",
  },
];
