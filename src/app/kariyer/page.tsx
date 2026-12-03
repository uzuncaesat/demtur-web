import type { Metadata } from "next";
import { SayfaKabugu } from "@/components/sayfa-kabugu";
import { BasvuruFormu } from "@/components/formlar";

export const metadata: Metadata = {
  title: "Şoför başvurusu · Demtur Personel Servis",
  description: "Demtur'da servis şoförü olarak çalışmak için başvurun: D1, D veya E sınıfı ehliyet ve SRC belgesi.",
};

export default function KariyerSayfasi() {
  return (
    <SayfaKabugu
      baslik="Servis şoförü olarak başvurun"
      aciklama="Vardiya servislerimiz için D1, D ya da E sınıfı ehliyeti ve SRC belgesi olan şoförler arıyoruz. Formu doldurun, sizi arayalım."
      yan={
        <ul className="mt-2 flex flex-col gap-3 border-t border-cizgi pt-5 text-[15.5px] text-ikincil">
          <li>Sabit güzergah ve vardiya düzeni</li>
          <li>Düzenli bakımlı, belgeleri takipli araçlar</li>
          <li>Sigortalı çalışma</li>
        </ul>
      }
    >
      <BasvuruFormu />
    </SayfaKabugu>
  );
}
