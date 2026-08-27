import type { SocialPost } from "@/lib/types";

// Reuses shots from the main product photography set — a real restaurant's
// feed reposts its own food photography, so no separate generation needed.
export const socialPosts: SocialPost[] = [
  { id: "s1", image: "/images/hero-chicken.jpg", alt: "Çıtır tavuk burger yakın çekim", href: "https://instagram.com/lazychixandfries" },
  { id: "s2", image: "/images/menu/family-bucket.jpg", alt: "Aile kovası servisi", href: "https://instagram.com/lazychixandfries" },
  { id: "s3", image: "/images/menu/wings-spicy.jpg", alt: "Acılı kanat tabağı", href: "https://instagram.com/lazychixandfries" },
  { id: "s4", image: "/images/menu/loaded-fries.jpg", alt: "Loaded fries detay çekim", href: "https://instagram.com/lazychixandfries" },
  { id: "s5", image: "/images/menu/tenders-4.jpg", alt: "Chicken tenders sos ile", href: "https://instagram.com/lazychixandfries" },
  { id: "s6", image: "/images/signature-lazystack.jpg", alt: "İmza Lazy Stack burger detay çekimi", href: "https://instagram.com/lazychixandfries" },
];
