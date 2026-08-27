import { restaurant } from "@/data/restaurant";
import { branches } from "@/data/locations";
import { aggregateRating } from "@/data/testimonials";

const ALL_DAYS = [
  "https://schema.org/Monday",
  "https://schema.org/Tuesday",
  "https://schema.org/Wednesday",
  "https://schema.org/Thursday",
  "https://schema.org/Friday",
  "https://schema.org/Saturday",
  "https://schema.org/Sunday",
];

// Only "Her gün" (every day) is used today, but this keeps the mapping
// honest if a branch ever needs day-specific hours instead.
const TR_DAY_TO_SCHEMA: Record<string, string> = {
  "Pazartesi": "https://schema.org/Monday",
  "Salı": "https://schema.org/Tuesday",
  "Çarşamba": "https://schema.org/Wednesday",
  "Perşembe": "https://schema.org/Thursday",
  "Cuma": "https://schema.org/Friday",
  "Cumartesi": "https://schema.org/Saturday",
  "Pazar": "https://schema.org/Sunday",
};

function toSchemaDays(days: string): string[] {
  if (days === "Her gün") return ALL_DAYS;
  return days
    .split("–")
    .map((d) => TR_DAY_TO_SCHEMA[d.trim()])
    .filter((d): d is string => Boolean(d));
}

export function RestaurantJsonLd() {
  const base: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "FastFoodRestaurant",
    name: restaurant.name,
    description: restaurant.shortDescription,
    url: restaurant.siteUrl,
    image: `${restaurant.siteUrl}${restaurant.ogImage}`,
    logo: `${restaurant.siteUrl}${restaurant.logo}`,
    servesCuisine: ["Fried Chicken", "Fast Food", "American"],
    priceRange: restaurant.priceRange,
    sameAs: restaurant.socialLinks.map((s) => s.url),
    menu: `${restaurant.siteUrl}/#menu`,
  };

  // Real address/geo/phone/hours are only published once the business
  // data stops being a placeholder — fabricated local-business facts
  // would actively hurt local SEO trust.
  if (!restaurant.isPlaceholder) {
    const branch = branches[0];
    base.telephone = restaurant.phone;
    base.address = {
      "@type": "PostalAddress",
      streetAddress: branch?.addressLine,
      addressLocality: branch?.city,
      addressCountry: "TR",
    };
    if (branch?.geo) {
      base.geo = {
        "@type": "GeoCoordinates",
        latitude: branch.geo.lat,
        longitude: branch.geo.lng,
      };
    }
    base.openingHoursSpecification = branch?.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: toSchemaDays(h.days),
      opens: h.hours.split("–")[0]?.trim(),
      closes: h.hours.split("–")[1]?.trim(),
    }));
  }

  if (!aggregateRating.isPlaceholder) {
    base.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: aggregateRating.value,
      reviewCount: aggregateRating.count,
    };
  }

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(base) }}
    />
  );
}
