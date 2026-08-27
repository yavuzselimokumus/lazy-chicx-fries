import type { Promotion } from "@/lib/types";

export const promotions: Promotion[] = [
  {
    id: "promo-lunch",
    title: "ÖĞLE FIRSATI",
    description: "Hafta içi 11:00–14:00 arası tüm burger menülerinde.",
    badge: "-%15",
    image: "/images/promo-lunch.jpg",
    validity: "Hafta içi 11:00–14:00",
    cta: "FIRSATI GÖR",
  },
  {
    id: "promo-family",
    title: "AİLE ZİYAFETİ",
    description: "Aile Kovası yanında 2 loaded fries hediye.",
    badge: "HEDİYE",
    image: "/images/promo-family.jpg",
    cta: "FIRSATI GÖR",
  },
  {
    id: "promo-student",
    title: "ÖĞRENCİ FIRSATI",
    description: "Öğrenci belgesi ile tüm menülerde %10 indirim.",
    badge: "%10",
    image: "/images/promo-student.jpg",
    cta: "FIRSATI GÖR",
  },
  {
    id: "promo-weekend",
    title: "HAFTA SONU COMBO",
    description: "Cuma–Pazar arası Signature Combo'da ekstra tenders hediye.",
    badge: "HEDİYE",
    image: "/images/promo-weekend.jpg",
    validity: "Cuma–Pazar",
    cta: "FIRSATI GÖR",
  },
  {
    id: "promo-2for1",
    title: "2 AL 1 ÖDE",
    description: "Seçili wraplarda geçerli, her gün 22:00 sonrası.",
    badge: "2=1",
    image: "/images/menu/spicy-wrap.jpg",
    validity: "Her gün 22:00 sonrası",
    cta: "FIRSATI GÖR",
  },
];
