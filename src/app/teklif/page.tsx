import type { Metadata } from "next";
import { SayfaKabugu } from "@/components/sayfa-kabugu";
import { TeklifFormu } from "@/components/formlar";
import { Yer } from "@/components/yer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Güzergah teklifi · Demtur Personel Servis",
  description: "Personel sayınızı, vardiya saatlerinizi ve fabrika adresinizi yazın; güzergah ve araç bazında teklifimizi aynı iş günü iletelim.",
};

export default function TeklifSayfasi() {
  return (
    <SayfaKabugu
      baslik="Güzergah teklifi alın"
      aciklama="Personel sayısı, vardiya saatleri ve fabrika adresi yeterli. Güzergahları çıkarıp araç bazında net fiyatı aynı iş günü içinde iletiyoruz."
      yan={
        <ul className="mt-2 flex flex-col gap-3 border-t border-cizgi pt-5 text-[15.5px] text-ikincil">
          <li>Telefonla: <Yer className="rakam font-semibold text-safak">{site.telefon}</Yer></li>
          <li>E-postayla: <Yer className="font-semibold text-safak">{site.eposta}</Yer></li>
          <li>Personel adres listesini paylaşırsanız durakları da biz çıkarırız.</li>
        </ul>
      }
    >
      <TeklifFormu />
    </SayfaKabugu>
  );
}
