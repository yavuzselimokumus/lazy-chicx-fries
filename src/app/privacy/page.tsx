import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Gizlilik Politikası">
      <p>
        Bu web sitesini kullandığınızda hangi verilerin toplandığı, nasıl saklandığı ve kimlerle
        paylaşıldığı burada açıklanacaktır.
      </p>
      <h2>Toplanan Veriler</h2>
      <p>Site şu anda üçüncü taraf analiz veya reklam betiği kullanmamaktadır.</p>
      <h2>İletişim</h2>
      <p>Gizlilikle ilgili sorularınız için restoranın resmi iletişim kanallarını kullanabilirsiniz.</p>
    </LegalPage>
  );
}
