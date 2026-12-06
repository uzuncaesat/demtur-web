import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Kapsayici } from "@/components/section-head";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { Ikon } from "@/components/ikon";
import { hizmetler } from "@/lib/site";
import { sayfaMeta } from "@/lib/seo";

export const metadata = sayfaMeta({
  baslik: "Hizmetler",
  aciklama: "Personel taşımacılığı, öğrenci ve okul servisi, VIP transfer ve şoförlü kurumsal araç kiralama hizmetlerimiz.",
  yol: "/hizmetler",
});

export default function Hizmetler() {
  return (
    <>
      <PageHero
        yol="Hizmetler"
        ust="Hizmetlerimiz"
        baslik="Her taşıma ihtiyacı için planlı bir çözüm"
        aciklama="Hizmetin türü ne olursa olsun aynı standart: sigortalı araç, belgeli şoför, GPS takip ve tek muhatap."
      />

      {/* Hızlı geçiş */}
      <nav aria-label="Hizmetler" className="sticky top-[72px] z-30 border-b border-cizgi bg-white/95 backdrop-blur">
        <Kapsayici>
          <ul className="flex gap-2 overflow-x-auto py-3">
            {hizmetler.map((h) => (
              <li key={h.slug} className="shrink-0">
                <a href={`#${h.slug}`} className="inline-flex items-center gap-2 rounded-full border border-cizgi px-4 py-2 text-[14.5px] font-bold text-lacivert hover:border-lacivert/40 hover:bg-zemin">
                  <Ikon ad={h.ikon} className="h-4 w-4 text-turuncu-koyu" />
                  {h.ad}
                </a>
              </li>
            ))}
          </ul>
        </Kapsayici>
      </nav>

      {hizmetler.map((h, i) => (
        <section key={h.slug} id={h.slug} className={`scroll-mt-40 py-20 sm:py-24 ${i % 2 ? "bg-zemin" : "bg-white"}`}>
          <Kapsayici className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[1.3fr_1fr]">
            <Reveal className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-xl bg-lacivert text-white">
                  <Ikon ad={h.ikon} className="h-7 w-7" />
                </span>
                <span className="rakam font-baslik text-[15px] font-bold text-turuncu-koyu">0{i + 1} / 0{hizmetler.length}</span>
              </div>
              <h2 className="text-[32px] font-extrabold leading-tight text-lacivert sm:text-[40px]">{h.ad}</h2>
              <p className="text-[18px] leading-relaxed text-soluk">{h.giris}</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {h.maddeler.map((m) => (
                  <li key={m} className="flex gap-3 text-[16px] text-metin">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-basari" strokeWidth={2.6} aria-hidden="true" />
                    {m}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal gecikme={0.1} className="self-start rounded-2xl border border-cizgi bg-white p-7 shadow-[0_24px_48px_-36px_rgba(13,40,71,0.5)]">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.12em] text-soluk">Kimler için</h3>
              <ul className="mt-4 flex flex-col divide-y divide-cizgi">
                {h.kimler.map((k) => (
                  <li key={k} className="py-3 text-[16px] font-semibold text-lacivert">{k}</li>
                ))}
              </ul>
              <Link
                href="/iletisim#teklif"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-turuncu px-5 py-3.5 text-[16px] font-extrabold text-lacivert-koyu hover:bg-[#f59b45]"
              >
                {h.ad} için teklif al <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Reveal>
          </Kapsayici>
        </section>
      ))}

      <CtaBand />
    </>
  );
}
