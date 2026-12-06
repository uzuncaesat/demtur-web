import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Ikon } from "./ikon";
import type { IkonAdi } from "@/lib/site";

export function ServiceCard({ sira, ad, kisa, ikon, href }: { sira: number; ad: string; kisa: string; ikon: IkonAdi; href: string }) {
  return (
    <Link
      href={href}
      className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-2xl border border-cizgi bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-lacivert/25 hover:shadow-[0_24px_48px_-28px_rgba(13,40,71,0.45)]"
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-turuncu transition-transform duration-300 group-hover:scale-x-100" />
      <div className="flex items-start justify-between">
        <span className="grid h-14 w-14 place-items-center rounded-xl bg-lacivert text-white transition-colors group-hover:bg-turuncu group-hover:text-lacivert-koyu">
          <Ikon ad={ikon} className="h-7 w-7" />
        </span>
        <span className="rakam font-baslik text-[15px] font-bold text-cizgi transition-colors group-hover:text-turuncu-koyu">
          0{sira}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2.5">
        <h3 className="text-[21px] font-bold text-lacivert">{ad}</h3>
        <p className="text-[15.5px] leading-relaxed text-soluk">{kisa}</p>
      </div>
      <span className="inline-flex items-center gap-1.5 text-[15px] font-bold text-lacivert">
        Ayrıntılar
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}
