import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Kullanım Koşulları",
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPage title="Kullanım Koşulları">
      <p>
        Bu web sitesini kullanarak aşağıdaki koşulları kabul etmiş sayılırsınız. Menü, fiyat ve
        kampanya bilgileri önceden haber verilmeksizin değiştirilebilir.
      </p>
      <h2>Siparişler</h2>
      <p>
        Sipariş, teslimat ve iade süreçleri kullanılan sipariş platformunun kendi koşullarına
        tabidir.
      </p>
    </LegalPage>
  );
}
