"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Ikon } from "./ikon";
import { VehicleSilhouette } from "./vehicle";
import { hizmetler, site } from "@/lib/site";

const SURE = 6500; // her fotoğrafın ekranda kalma süresi (ms)

function GeciciZemin() {
  // Fotoğraf gelene kadar: araçlar yan yana dizili bir filo silueti
  return (
    <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,#5d86b5_0%,#9fb8d2_55%,#6b7f95_56%,#4d5d70_100%)]">
      <div className="absolute bottom-[34%] left-[46%] right-[-10%] flex items-end gap-[1.2%] max-lg:left-[10%] max-lg:opacity-60">
        {[12, 12, 8.5, 8.5, 7, 7].map((b, i) => (
          <div key={i} style={{ width: `${b * 1.9}%` }} className="shrink-0">
            <VehicleSilhouette boy={12} className="h-auto !w-full [&_rect:first-of-type]:fill-[#eef3f8] [&_rect:nth-of-type(n+2)]:fill-[#38556f]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  const fotolar = site.heroFotolar;
  const azalt = useReducedMotion();
  const [sira, setSira] = useState(0);

  useEffect(() => {
    if (fotolar.length < 2 || azalt) return;
    const id = setInterval(() => setSira((s) => (s + 1) % fotolar.length), SURE);
    return () => clearInterval(id);
  }, [fotolar.length, azalt]);

  return (
    <section className="relative">
      <div className="relative isolate flex h-[100svh] min-h-[620px] max-h-[980px] flex-col justify-end overflow-hidden bg-lacivert text-white">
        {/* Fotoğraflar: yumuşak geçiş + çok yavaş yakınlaşma */}
        <div className="absolute inset-0 -z-20">
          {fotolar.length ? (
            <AnimatePresence initial={false}>
              <motion.div
                key={sira}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              >
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1.08 }}
                  animate={{ scale: azalt ? 1.08 : 1 }}
                  transition={{ duration: SURE / 1000 + 1.5, ease: "linear" }}
                >
                  <Image src={fotolar[sira]} alt={site.heroFotoAlt} fill priority={sira === 0} sizes="100vw" className="object-cover" />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          ) : (
            <GeciciZemin />
          )}
        </div>

        {/* Kurumsal mavi ton + başlığın okunması için sol alttan koyulaşma */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-lacivert/55 mix-blend-multiply" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(20deg,rgba(8,26,48,0.85)_0%,rgba(8,26,48,0.45)_38%,rgba(8,26,48,0)_65%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-lacivert-koyu/60 to-transparent" />

        <div className="mx-auto w-full max-w-sayfa px-5 pb-40 sm:px-8 sm:pb-44 lg:pb-36">
          <motion.div
            initial={azalt ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="flex max-w-4xl flex-col gap-6"
          >
            <h1 className="font-dar text-[46px] font-bold uppercase leading-[0.95] tracking-[0.005em] drop-shadow-[0_2px_18px_rgba(8,26,48,0.45)] sm:text-[68px] lg:text-[84px]">
              <span className="block lg:whitespace-nowrap">Vardiyanız başlamadan</span>
              <span className="block text-turuncu">servisiniz kapıda</span>
            </h1>
            <p className="max-w-xl text-[17px] font-medium leading-relaxed text-white/90 sm:text-[19px]">
              {site.sehir}&apos;de fabrikalar ve okullar için sigortalı, GPS ile izlenen, belgeli şoförlerle personel ve öğrenci servisi.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/iletisim#teklif"
                className="inline-flex items-center gap-2 rounded-lg bg-turuncu px-6 py-3.5 text-[16px] font-extrabold text-lacivert-koyu transition-colors hover:bg-[#f59b45]"
              >
                Teklif Al <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link href="/filomuz" className="inline-flex items-center rounded-lg border-2 border-white/50 px-5 py-3 text-[16px] font-bold transition-colors hover:bg-white hover:text-lacivert">
                Filomuz
              </Link>
            </div>
          </motion.div>
        </div>

        {fotolar.length > 1 ? (
          <div className="absolute bottom-36 right-5 flex gap-2 sm:right-8 lg:bottom-32">
            {fotolar.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSira(i)}
                aria-label={`${i + 1}. fotoğraf`}
                aria-current={i === sira}
                className={`h-1.5 rounded-full transition-all ${i === sira ? "w-8 bg-turuncu" : "w-4 bg-white/60 hover:bg-white"}`}
              />
            ))}
          </div>
        ) : null}
      </div>

      {/* Fotoğrafın alt kenarına binen hizmet kartı */}
      <div className="relative z-10 mx-auto -mt-28 max-w-sayfa px-5 sm:px-8">
        <ul className="grid grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-25px_rgba(8,26,48,0.45)] ring-1 ring-cizgi lg:grid-cols-4">
          {hizmetler.map((h, i) => (
            <li key={h.slug} className={`${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""} border-cizgi`}>
              <Link href={`/hizmetler#${h.slug}`} className="group flex h-full flex-col items-center gap-3 px-3 py-7 text-center transition-colors hover:bg-zemin sm:py-9">
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-lacivert-acik text-lacivert transition-colors group-hover:bg-lacivert group-hover:text-turuncu">
                  <Ikon ad={h.ikon} className="h-8 w-8" strokeWidth={1.6} />
                </span>
                <span className="font-dar text-[19px] font-bold uppercase tracking-[0.02em] text-lacivert sm:text-[21px]">{h.ad}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
