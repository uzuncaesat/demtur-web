import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "./reveal";
import { StatCounter } from "./stat-counter";
import { VehicleSilhouette } from "./vehicle";
import { rakamlar, site } from "@/lib/site";

const GUVENCELER = ["Tam sigortalı araçlar", "GPS ile canlı takip", "SRC belgeli şoförler"];

/** Açılış: tam genişlik filo fotoğrafı, solda koyulaşan lacivert geçiş üzerinde yazı, altta rakamlar */
export function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-76px)] flex-col overflow-hidden bg-lacivert-koyu text-white lg:min-h-[720px]">
      {site.heroFoto ? (
        <Image
          src={site.heroFoto}
          alt={site.heroFotoAlt}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[70%_center]"
        />
      ) : (
        // Fotoğraf gelene kadar geçici zemin: yol çizgisi ve araç siluetleri
        <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_75%_40%,#1d4a7c_0%,#0d2847_45%,#081a30_100%)]">
          <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:26px_26px]" />
          <div className="absolute bottom-[26%] right-[-4%] flex w-[62%] max-w-[900px] items-end gap-[3%] opacity-40">
            <VehicleSilhouette boy={8.5} className="h-auto shrink-0 [&_rect:first-of-type]:fill-[#2a5a8f]" />
            <VehicleSilhouette boy={12} className="h-auto shrink-0 [&_rect:first-of-type]:fill-[#2a5a8f]" />
          </div>
          <div className="absolute bottom-[24%] left-0 right-0 h-[3px] bg-[repeating-linear-gradient(90deg,rgba(242,140,40,0.6)_0_28px,transparent_28px_52px)]" />
        </div>
      )}

      {/* Okunabilirlik katmanı: masaüstünde soldan sağa, telefonda alttan yukarı koyulaşır */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-lacivert-koyu/55 lg:bg-transparent lg:bg-[linear-gradient(90deg,#081a30_0%,rgba(8,26,48,0.92)_32%,rgba(8,26,48,0.55)_58%,rgba(8,26,48,0.15)_100%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-lacivert-koyu via-lacivert-koyu/70 to-transparent" />

      <div className="mx-auto flex w-full max-w-sayfa flex-1 items-center px-5 pb-14 pt-16 sm:px-8 lg:pt-20">
        <Reveal className="flex max-w-[40rem] flex-col gap-7">
          <p className="flex w-fit items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[13.5px] font-bold backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-turuncu" />
            {site.sehir} · Personel ve öğrenci servisi
          </p>
          <h1 className="text-[42px] font-extrabold leading-[1.03] sm:text-[60px] lg:text-[68px]">
            Her sabah aynı saatte, <span className="text-turuncu">aynı güvenle</span> kapınızda.
          </h1>
          <p className="max-w-[34rem] text-[18px] leading-relaxed text-white/80 sm:text-[19px]">
            Fabrikalarınızın personelini ve okulunuzun öğrencilerini sigortalı, GPS ile izlenen araçlarla ve deneyimli
            şoförlerle taşıyoruz.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/iletisim#teklif"
              className="inline-flex items-center gap-2 rounded-lg bg-turuncu px-7 py-4 text-[16.5px] font-extrabold text-lacivert-koyu shadow-[0_12px_30px_-10px_rgba(242,140,40,0.7)] transition-colors hover:bg-[#f59b45]"
            >
              Teklif Al <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              href="/filomuz"
              className="inline-flex items-center rounded-lg border-2 border-white/30 px-6 py-3.5 text-[16.5px] font-bold backdrop-blur transition-colors hover:border-white/70 hover:bg-white/10"
            >
              Filomuzu görün
            </Link>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2.5 text-[14.5px] font-semibold text-white/90">
            {GUVENCELER.map((g) => (
              <li key={g} className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-turuncu text-lacivert-koyu">
                  <Check className="h-3.5 w-3.5" strokeWidth={3.2} aria-hidden="true" />
                </span>
                {g}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="border-t border-white/15 bg-lacivert-koyu/40 backdrop-blur-md">
        <ul aria-label="Rakamlarla Demtur" className="mx-auto grid max-w-sayfa grid-cols-2 gap-y-6 px-5 py-7 sm:px-8 lg:grid-cols-4">
          {rakamlar.map((r, i) => (
            <li key={r.etiket} className={`px-1 sm:px-6 ${i % 2 ? "border-l border-white/15" : ""} ${i === 2 ? "lg:border-l" : ""} ${i === 0 ? "lg:pl-0" : ""}`}>
              <StatCounter {...r} ters />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
