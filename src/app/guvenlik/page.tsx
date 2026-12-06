import { Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Kapsayici, SectionHead } from "@/components/section-head";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { Ikon } from "@/components/ikon";
import { guvenlikKonulari } from "@/lib/site";
import { sayfaMeta } from "@/lib/seo";

export const metadata = sayfaMeta({
  baslik: "Güvenlik & Takip",
  aciklama: "GPS ile canlı araç takibi, araç içi kamera, tam sigorta, şoför seçim politikası ve veli bilgilendirme.",
  yol: "/guvenlik",
});

const SOFOR_SECIMI = ["Belge kontrolü (SRC, psikoteknik, ehliyet)", "Adli sicil ve geçmiş iş kontrolü", "Yüz yüze görüşme ve sürüş testi", "Güvenli sürüş ve ilk yardım eğitimi", "Deneme süresinde gözetimli sefer"];

export default function Guvenlik() {
  return (
    <>
      <PageHero
        yol="Güvenlik & Takip"
        ust="Güvenlik & Takip"
        baslik="Yolcularımız yoldayken gözümüz üzerlerinde"
        aciklama="Araç takibinden sigortaya, şoför seçiminden veli bilgilendirmesine kadar güvenliği bir dizi somut uygulamayla sağlıyoruz."
      />

      <section className="bg-white py-20 sm:py-24">
        <Kapsayici>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {guvenlikKonulari.map((g, i) => (
              <Reveal as="li" key={g.baslik} gecikme={(i % 3) * 0.07} className="flex flex-col gap-4 rounded-2xl border border-cizgi bg-white p-7">
                <span className="grid h-14 w-14 place-items-center rounded-xl bg-lacivert text-turuncu">
                  <Ikon ad={g.ikon} className="h-7 w-7" />
                </span>
                <h2 className="font-baslik text-[21px] font-bold text-lacivert">{g.baslik}</h2>
                <p className="text-[15.5px] leading-relaxed text-soluk">{g.metin}</p>
                <ul className="mt-auto flex flex-col gap-2 border-t border-cizgi pt-4">
                  {g.maddeler.map((m) => (
                    <li key={m} className="flex gap-2.5 text-[15px] text-metin">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-basari" strokeWidth={3} aria-hidden="true" />
                      {m}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </Kapsayici>
      </section>

      <section className="bg-lacivert py-20 text-white sm:py-24">
        <Kapsayici className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-2">
          <SectionHead ters ust="Şoför politikası" baslik="Direksiyona geçmeden önce beş aşama" aciklama="Şoförlerimizin her biri aşağıdaki süreçten geçer. Okul servislerinde ek olarak rehber personel bulunur." />
          <ol className="flex flex-col gap-3">
            {SOFOR_SECIMI.map((s, i) => (
              <Reveal as="li" key={s} gecikme={i * 0.06} className="flex items-center gap-4 rounded-xl bg-white/[0.06] p-4 ring-1 ring-white/10">
                <span className="rakam grid h-10 w-10 shrink-0 place-items-center rounded-full bg-turuncu font-baslik text-[17px] font-extrabold text-lacivert-koyu">{i + 1}</span>
                <span className="text-[16.5px] font-semibold">{s}</span>
              </Reveal>
            ))}
          </ol>
        </Kapsayici>
      </section>

      <CtaBand baslik="Güvenlik uygulamalarımızı yerinde görün." aciklama="Operasyon merkezimizi ve araçlarımızı ziyaret etmek için randevu alabilirsiniz." />
    </>
  );
}
