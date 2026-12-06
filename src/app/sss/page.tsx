import { PageHero } from "@/components/page-hero";
import { Kapsayici } from "@/components/section-head";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { sss } from "@/lib/site";
import { sayfaMeta } from "@/lib/seo";

export const metadata = sayfaMeta({
  baslik: "Sık Sorulan Sorular",
  aciklama: "Servis hizmeti, fiyatlandırma, güvenlik, sigorta, araç takibi ve okul servisi hakkında sık sorulan sorular.",
  yol: "/sss",
});

export default function Sss() {
  const kategoriler = [...new Set(sss.map((s) => s.kategori))];
  return (
    <>
      <PageHero
        yol="SSS"
        ust="Sık sorulan sorular"
        baslik="Merak ettikleriniz"
        aciklama="Sorunuzun cevabını burada bulamazsanız bizi arayın ya da WhatsApp'tan yazın; aynı gün dönüş yapıyoruz."
      />
      <section className="bg-zemin py-20 sm:py-24">
        <Kapsayici className="flex max-w-4xl flex-col gap-12">
          {kategoriler.map((k) => (
            <Reveal key={k} className="flex flex-col gap-5">
              <h2 className="text-[24px] font-extrabold text-lacivert">{k}</h2>
              <FaqAccordion sorular={sss.filter((s) => s.kategori === k)} />
            </Reveal>
          ))}
        </Kapsayici>
      </section>
      <CtaBand />
      <JsonLd
        veri={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: sss.map((s) => ({ "@type": "Question", name: s.soru, acceptedAnswer: { "@type": "Answer", text: s.cevap } })),
        }}
      />
    </>
  );
}
