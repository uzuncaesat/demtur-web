import { PageHero } from "@/components/page-hero";
import { Kapsayici, SectionHead } from "@/components/section-head";
import { LogoCloud, Testimonials } from "@/components/logo-cloud";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { referanslar } from "@/lib/site";
import { sayfaMeta } from "@/lib/seo";

export const metadata = sayfaMeta({
  baslik: "Referanslar",
  aciklama: "Personel ve öğrenci servisi hizmeti verdiğimiz kurumlar ve müşterilerimizin görüşleri.",
  yol: "/referanslar",
});

export default function Referanslar() {
  return (
    <>
      <PageHero
        yol="Referanslar"
        ust="Referanslar"
        baslik="Her sabah bize güvenen kurumlar"
        aciklama="Otomotivden eğitime, farklı sektörlerden kurumlara uzun soluklu servis hizmeti veriyoruz."
      />

      <section className="bg-white py-20 sm:py-24">
        <Kapsayici className="flex flex-col gap-10">
          <SectionHead ust="Kurumlar" baslik="Hizmet verdiğimiz kurumlardan bazıları" />
          <Reveal><LogoCloud /></Reveal>
          <Reveal>
            <ul className="flex flex-wrap gap-2.5" aria-label="Sektörler">
              {referanslar.sektorler.map((s) => (
                <li key={s} className="rounded-full bg-lacivert-acik px-4 py-2 text-[14.5px] font-bold text-lacivert">{s}</li>
              ))}
            </ul>
          </Reveal>
        </Kapsayici>
      </section>

      <section className="bg-zemin py-20 sm:py-24">
        <Kapsayici className="flex flex-col gap-12">
          <SectionHead ust="Görüşler" baslik="Müşterilerimiz ne diyor" />
          <Testimonials />
        </Kapsayici>
      </section>

      <CtaBand baslik="Referans listemize katılın." />
    </>
  );
}
