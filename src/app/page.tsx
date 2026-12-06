import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/hero";
import { Kapsayici, SectionHead } from "@/components/section-head";
import { ServiceCard } from "@/components/service-card";
import { StatCounter } from "@/components/stat-counter";
import { StepsHowItWorks } from "@/components/steps-how-it-works";
import { LogoCloud, Testimonials } from "@/components/logo-cloud";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { Ikon } from "@/components/ikon";
import { hizmetler, nedenBiz, rakamlar, sss } from "@/lib/site";

export default function AnaSayfa() {
  return (
    <>
      <Hero />

      {/* Rakamlar */}
      <section aria-label="Rakamlarla Demtur" className="border-b border-cizgi bg-white">
        <Kapsayici className="grid grid-cols-2 gap-y-10 py-12 lg:grid-cols-4">
          {rakamlar.map((r, i) => (
            <div key={r.etiket} className={`px-2 sm:px-6 ${i % 2 ? "border-l border-cizgi" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
              <StatCounter {...r} />
            </div>
          ))}
        </Kapsayici>
      </section>

      {/* Hizmetler */}
      <section className="bg-white py-20 sm:py-24">
        <Kapsayici className="flex flex-col gap-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead ust="Hizmetlerimiz" baslik="Kurumunuzun taşıma ihtiyacına tek muhatap" aciklama="Vardiyalı personelden okul öğrencisine, yabancı misafirden proje sahasına kadar." />
            <Link href="/hizmetler" className="inline-flex shrink-0 items-center gap-2 text-[16px] font-bold text-lacivert hover:text-turuncu-koyu">
              Tüm hizmetler <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {hizmetler.map((h, i) => (
              <Reveal as="li" key={h.slug} gecikme={i * 0.07}>
                <ServiceCard sira={i + 1} ad={h.ad} kisa={h.kisa} ikon={h.ikon} href={`/hizmetler#${h.slug}`} />
              </Reveal>
            ))}
          </ul>
        </Kapsayici>
      </section>

      {/* Neden biz */}
      <section className="bg-lacivert py-20 text-white sm:py-24">
        <Kapsayici className="grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col gap-8">
            <SectionHead ters ust="Neden Demtur" baslik="Güvenliği sözle değil, sistemle sağlıyoruz" aciklama="Her araç izlenir, her belge takip edilir, her şoför kontrolden geçer. Kurumunuz da bu kayıtları görebilir." />
            <Reveal>
              <Link href="/guvenlik" className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3.5 text-[16px] font-bold text-lacivert hover:bg-turuncu-acik">
                Güvenlik ve takip <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2">
            {nedenBiz.map((n, i) => (
              <Reveal as="li" key={n.baslik} gecikme={(i % 2) * 0.08} className="flex flex-col gap-3 bg-lacivert p-7">
                <Ikon ad={n.ikon} className="h-8 w-8 text-turuncu" />
                <h3 className="text-[19px] font-bold">{n.baslik}</h3>
                <p className="text-[15.5px] leading-relaxed text-white/70">{n.metin}</p>
              </Reveal>
            ))}
          </ul>
        </Kapsayici>
      </section>

      {/* Nasıl çalışır */}
      <section className="bg-zemin py-20 sm:py-24">
        <Kapsayici className="flex flex-col gap-14">
          <SectionHead ust="Nasıl çalışır" baslik="Dört adımda servisiniz yolda" aciklama="İlk görüşmeden ilk sefere kadar süreç genellikle bir ila iki hafta sürer." />
          <StepsHowItWorks />
        </Kapsayici>
      </section>

      {/* Referanslar */}
      <section className="bg-white py-20 sm:py-24">
        <Kapsayici className="flex flex-col gap-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead ust="Referanslar" baslik="Bize her sabah güvenen kurumlar" />
            <Link href="/referanslar" className="inline-flex shrink-0 items-center gap-2 text-[16px] font-bold text-lacivert hover:text-turuncu-koyu">
              Tüm referanslar <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
          <Reveal><LogoCloud adet={6} /></Reveal>
          <Testimonials />
        </Kapsayici>
      </section>

      {/* SSS kısa */}
      <section className="bg-zemin py-20 sm:py-24">
        <Kapsayici className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col gap-6">
            <SectionHead ust="Sık sorulanlar" baslik="Aklınıza takılanlar" aciklama="Burada olmayan bir sorunuz varsa bizi arayın ya da WhatsApp'tan yazın." />
            <Reveal>
              <Link href="/sss" className="inline-flex items-center gap-2 text-[16px] font-bold text-lacivert hover:text-turuncu-koyu">
                Tüm sorular <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <Reveal><FaqAccordion sorular={sss.slice(0, 5)} /></Reveal>
        </Kapsayici>
      </section>

      <CtaBand />
    </>
  );
}
