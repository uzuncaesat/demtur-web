import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "./reveal";

/** Alt sayfaların lacivert başlık bandı (yol göstergesi + başlık + açıklama) */
export function PageHero({ ust, baslik, aciklama, yol }: { ust: string; baslik: string; aciklama: string; yol: string }) {
  return (
    <section className="relative overflow-hidden bg-lacivert text-white">
      <svg aria-hidden="true" viewBox="0 0 600 300" className="absolute -right-20 bottom-0 h-full w-[620px] max-w-none opacity-[0.16]">
        <path d="M0 280 C 120 260, 150 170, 260 160 S 420 120, 460 60 S 560 10, 600 0" fill="none" stroke="#f28c28" strokeWidth="5" strokeDasharray="4 14" strokeLinecap="round" />
        <path d="M40 300 C 160 280, 190 210, 300 200 S 470 150, 600 70" fill="none" stroke="#fff" strokeWidth="3" />
      </svg>
      <div className="relative mx-auto max-w-sayfa px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-14">
        <nav aria-label="Konum" className="mb-8 text-[14px] text-white/60">
          <ol className="flex items-center gap-1.5">
            <li><Link href="/" className="hover:text-white">Ana sayfa</Link></li>
            <li aria-hidden="true"><ChevronRight className="h-4 w-4" /></li>
            <li><span aria-current="page" className="font-semibold text-white">{yol}</span></li>
          </ol>
        </nav>
        <Reveal className="flex max-w-3xl flex-col gap-4">
          <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.14em] text-turuncu">
            <span aria-hidden="true" className="h-[3px] w-6 rounded-full bg-turuncu" />
            {ust}
          </p>
          <h1 className="text-[36px] font-extrabold leading-[1.08] sm:text-[50px]">{baslik}</h1>
          <p className="max-w-2xl text-[18px] leading-relaxed text-white/75">{aciklama}</p>
        </Reveal>
      </div>
    </section>
  );
}
