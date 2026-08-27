import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileOrderBar } from "@/components/layout/MobileOrderBar";
import { Hero } from "@/components/hero/Hero";
import { BestSellers } from "@/components/sections/BestSellers";
import { SignatureProduct } from "@/components/sections/SignatureProduct";
import { MenuSection } from "@/components/menu/MenuSection";
import { Combos } from "@/components/sections/Combos";
import { Promotions } from "@/components/sections/Promotions";
import { Testimonials } from "@/components/sections/Testimonials";
import { SocialFeed } from "@/components/sections/SocialFeed";
import { Location } from "@/components/sections/Location";
import { OrderCta } from "@/components/sections/OrderCta";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <BestSellers />
        <SignatureProduct />
        <MenuSection />
        <Combos />
        <Promotions />
        <Testimonials />
        <SocialFeed />
        <Location />
        <OrderCta />
      </main>
      <Footer />
      <MobileOrderBar />
    </>
  );
}
