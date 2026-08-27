import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Çerez Politikası",
  robots: { index: false, follow: true },
};

export default function CookiesPage() {
  return (
    <LegalPage title="Çerez Politikası">
      <p>
        Site şu anda yalnızca temel işlevsellik için gerekli olabilecek teknik çerezler
        kullanmaktadır; analiz veya pazarlama amaçlı üçüncü taraf çerezi bulunmamaktadır.
      </p>
      <h2>Değişiklikler</h2>
      <p>
        Analiz veya reklam araçları eklendiğinde bu sayfa güncellenecek ve gerekli onay
        mekanizmaları uygulanacaktır.
      </p>
    </LegalPage>
  );
}
