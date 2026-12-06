import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { RouteCard } from "./route-card";
import { Reveal } from "./reveal";
import { site } from "@/lib/site";

const GUVENCELER = ["Tam sigortalı araçlar", "GPS ile canlı takip", "SRC belgeli şoförler"];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-zemin">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.5] [background-image:radial-gradient(#d3dce8_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div className="relative mx-auto grid max-w-sayfa grid-cols-[minmax(0,1fr)] items-center gap-14 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-20">
        <Reveal className="flex flex-col gap-7">
          <p className="w-fit rounded-full border border-cizgi bg-white px-3.5 py-1.5 text-[13px] font-bold text-lacivert">
            {site.sehir} · {new Date().getFullYear() - site.kurulusYili} yıldır personel ve öğrenci servisi
          </p>
          <h1 className="text-[40px] font-extrabold leading-[1.04] text-lacivert sm:text-[56px]">
            Her sabah aynı saatte, <span className="text-turuncu-koyu">aynı güvenle</span> kapınızda.
          </h1>
          <p className="max-w-[34rem] text-[18px] leading-relaxed text-soluk">
            Fabrikalarınızın personelini ve okulunuzun öğrencilerini sigortalı, GPS ile izlenen araçlarla ve deneyimli
            şoförlerle taşıyoruz. Güzergahı biz planlarız, siz yalnızca saatleri söylersiniz.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/iletisim#teklif"
              className="inline-flex items-center gap-2 rounded-lg bg-turuncu px-6 py-4 text-[16px] font-extrabold text-lacivert-koyu shadow-[0_10px_24px_-10px_rgba(242,140,40,0.8)] transition-colors hover:bg-[#f59b45]"
            >
              Teklif Al <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              href="/hizmetler"
              className="inline-flex items-center rounded-lg border-2 border-lacivert/15 bg-white px-6 py-3.5 text-[16px] font-bold text-lacivert transition-colors hover:border-lacivert/40"
            >
              Hizmetlerimiz
            </Link>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-[14.5px] font-semibold text-metin">
            {GUVENCELER.map((g) => (
              <li key={g} className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-lacivert text-white">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                {g}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal gecikme={0.15}>
          <RouteCard />
        </Reveal>
      </div>
    </section>
  );
}
