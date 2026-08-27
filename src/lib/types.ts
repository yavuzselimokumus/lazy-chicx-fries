export type MenuCategoryId =
  | "burgerler"
  | "tavuk"
  | "kanat"
  | "tenders"
  | "wraplar"
  | "menuler"
  | "yan-urunler"
  | "soslar"
  | "icecekler"
  | "tatlilar";

export type MenuTag = "BESTSELLER" | "YENİ" | "ACILI" | "POPÜLER" | "AVANTAJLI";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategoryId;
  image: string;
  tags?: MenuTag[];
  allergens?: string[];
  ingredients?: string[];
  isPopular?: boolean;
  isAvailable?: boolean;
  spiceLevel?: 0 | 1 | 2 | 3;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
}

export interface ComboOffer {
  id: string;
  name: string;
  description: string;
  image: string;
  includes: string[];
  singlePrice: number;
  comboPrice: number;
  cta: string;
}

export interface Promotion {
  id: string;
  title: string;
  description: string;
  badge: string;
  image: string;
  validity?: string;
  cta: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
  photo?: string;
  isPlaceholder?: boolean;
}

export interface SocialPost {
  id: string;
  image: string;
  alt: string;
  href: string;
}

export interface OpeningHoursRange {
  days: string;
  hours: string;
}

export interface Branch {
  id: string;
  name: string;
  addressLine: string;
  city: string;
  mapsQuery: string;
  mapsEmbedSrc?: string;
  phone: string;
  hours: OpeningHoursRange[];
  geo?: { lat: number; lng: number };
}

export interface OrderingLinks {
  website: string;
  delivery: { name: string; url: string }[];
  pickup: string;
  phone: string;
  whatsapp: string;
}

export interface RestaurantConfig {
  isPlaceholder: boolean;
  name: string;
  legalName: string;
  tagline: string;
  badge: string;
  description: string;
  shortDescription: string;
  foundedYear?: number;
  priceRange: string;
  logo: string;
  heroImage: string;
  ogImage: string;
  siteUrl: string;
  phone: string;
  email: string;
  orderingLinks: OrderingLinks;
  socialLinks: { platform: string; url: string; handle: string }[];
}
