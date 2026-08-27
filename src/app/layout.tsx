import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import { restaurant } from "@/data/restaurant";
import { RestaurantJsonLd } from "@/components/seo/RestaurantJsonLd";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0c0a09",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(restaurant.siteUrl),
  title: {
    default: `${restaurant.name} | İstanbul'un Çıtır Tavuk Adresi`,
    template: `%s | ${restaurant.name}`,
  },
  description: restaurant.shortDescription,
  keywords: [
    "çıtır tavuk",
    "tavuk burger",
    "fried chicken İstanbul",
    "tavuk restoranı",
    "paket tavuk siparişi",
    "tavuk kanat",
    "chicken tenders",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: restaurant.siteUrl,
    siteName: restaurant.name,
    title: `${restaurant.name} | Aradığın Tavuk Burada`,
    description: restaurant.shortDescription,
    images: [{ url: restaurant.ogImage, width: 1200, height: 630, alt: restaurant.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${restaurant.name} | Aradığın Tavuk Burada`,
    description: restaurant.shortDescription,
    images: [restaurant.ogImage],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${anton.variable} ${inter.variable} h-full antialiased`}>
      <head>
        <RestaurantJsonLd />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-text body-mobile-cta-spacing">
        {children}
      </body>
    </html>
  );
}
