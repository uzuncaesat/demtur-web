import Image from "next/image";
import { Quote } from "lucide-react";
import { Reveal } from "./reveal";
import { referanslar } from "@/lib/site";

/**
 * Referans kurumlar. Logo dosyaları gelince /public/referanslar/<ad>.svg olarak koyup
 * `logolar` dizisine ekleyin; o zamana kadar kurum adları yazı olarak gösterilir.
 * Yalnızca logosunu kullanmaya izin veren kurumları ekleyin.
 */
const logolar: { ad: string; src: string }[] = [];

export function LogoCloud({ adet }: { adet?: number }) {
  const liste = referanslar.kurumlar.slice(0, adet);
  return (
    <ul className="grid grid-cols-2 overflow-hidden rounded-2xl border border-cizgi bg-white sm:grid-cols-3 lg:grid-cols-6">
      {logolar.length
        ? logolar.map((l) => (
            <li key={l.ad} className="-mb-px -mr-px flex h-28 items-center justify-center border-b border-r border-cizgi p-6">
              <Image src={l.src} alt={l.ad} width={140} height={56} className="h-auto max-h-12 w-auto opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" />
            </li>
          ))
        : liste.map((ad) => (
            <li key={ad} className="-mb-px -mr-px flex h-28 items-center justify-center border-b border-r border-cizgi p-4 text-center font-baslik text-[16px] font-bold tracking-wide text-soluk/70">
              {ad.toLocaleUpperCase("tr-TR")}
            </li>
          ))}
    </ul>
  );
}

export function Testimonials({ adet }: { adet?: number }) {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {referanslar.gorusler.slice(0, adet).map((g, i) => (
        <Reveal as="li" key={g.kisi} gecikme={i * 0.08} className="flex h-full flex-col gap-5 rounded-2xl border border-cizgi bg-white p-7">
          <Quote className="h-8 w-8 text-turuncu" aria-hidden="true" />
          <blockquote className="flex-1 text-[16.5px] leading-relaxed text-metin">“{g.metin}”</blockquote>
          <p className="border-t border-cizgi pt-4 text-[14.5px]">
            <span className="block font-bold text-lacivert">{g.kisi}</span>
            <span className="text-soluk">{g.kurum}</span>
          </p>
        </Reveal>
      ))}
    </ul>
  );
}
