import type { RestaurantConfig } from "@/lib/types";

/**
 * PLACEHOLDER BUSINESS DATA
 * isPlaceholder=true gates the Location section and Restaurant JSON-LD —
 * flip it to false once the real address/phone/hours below are filled in.
 */
export const restaurant: RestaurantConfig = {
  isPlaceholder: false,
  name: "Lazy Chix & Fries",
  legalName: "Lazy Chix & Fries Gıda Tic. Ltd. Şti.",
  tagline: "Tembel değiliz, sadece kızartmaya odaklanmış hâldeyiz.",
  badge: "ÇITIR. SULU. LEZZET DOLU.",
  description:
    "Lazy Chix & Fries, çıtır kaplamalı, sulu içli tavuk ve bol porsiyon patates üzerine kurulu, hızlı ve keyifli bir tavuk restoranı zinciridir.",
  shortDescription:
    "Çıtır tavuk, bol porsiyon, hızlı teslimat. Aradığın tavuk burada.",
  foundedYear: 2024,
  priceRange: "₺200–400",
  logo: "/images/logo.png",
  heroImage: "/images/hero-chicken.jpg",
  ogImage: "/images/hero-chicken.jpg",
  siteUrl: "https://www.lazychixandfries.com",
  phone: "+90 542 342 33 34",
  email: "merhaba@lazychixandfries.com",
  orderingLinks: {
    website: "#order",
    delivery: [
      { name: "Yemeksepeti", url: "https://www.yemeksepeti.com" },
      { name: "Getir Yemek", url: "https://getir.com" },
      { name: "Trendyol Yemek", url: "https://tgoyemek.com/restoranlar/441235#bu-restoranin-en-sevilenleri" },
    ],
    pickup: "#location",
    phone: "tel:+905423423334",
    whatsapp: "https://wa.me/905423423334",
  },
  socialLinks: [
    { platform: "Instagram", url: "https://instagram.com/lazychixandfries", handle: "@lazychixandfries" },
    { platform: "TikTok", url: "https://tiktok.com/@lazychixandfries", handle: "@lazychixandfries" },
    { platform: "X", url: "https://x.com/lazychixfries", handle: "@lazychixfries" },
  ],
};
