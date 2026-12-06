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
    <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,#5aa3a8_0%,#a9d0d2_55%,#5f7b7d_56%,#46605f_100%)]">
      <div className="absolute bottom-[34%] left-[46%] right-[-10%] flex items-end gap-[1.2%] max-lg:left-[10%] max-lg:opacity-60">
        {[12, 12, 8.5, 8.5, 7, 7].map((b, i) => (
          <div key={i} style={{ width: `${b * 1.9}%` }} className="shrink-0">
            <VehicleSilhouette boy={12} className="h-auto !w-full [&_rect:first-of-type]:fill-[#f1f7f7] [&_rect:nth-of-type(n+2)]:fill-[#2f5d61]" />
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
      <div className="relative isolate flex h-[100svh] min-h-[620px] max-h-[980px] flex-col justify-end overflow-hidden bg-petrol text-white">
        {/*
          Fotoğraflar dikey (telefon videosundan kare). Telefonda tüm ekranı kaplar;
          masaüstünde arkada bulanık hâli, sağda net hâli dikey bir kartta durur.
        */}
        <div className={`absolute -z-20 ${fotolar.length ? "inset-x-0 top-0 h-[62%] lg:inset-0 lg:h-auto" : "inset-0"}`}>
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
                <Image src={fotolar[sira]} alt="" fill priority={sira === 0} sizes="100vw" className="object-cover object-[center_82%] lg:scale-110 lg:blur-2xl lg:object-center" />
              </motion.div>
            </AnimatePresence>
          ) : (
            <GeciciZemin />
          )}
        </div>

        {/* Okunabilirlik: telefonda alttan, masaüstünde soldan koyulaşan petrol tonu */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-petrol/30 mix-blend-multiply lg:bg-petrol/70" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#0b3d45_0%,#0b3d45_37%,rgba(11,61,69,0)_56%)] lg:bg-[linear-gradient(90deg,rgba(7,42,48,0.9)_0%,rgba(7,42,48,0.55)_45%,rgba(7,42,48,0.15)_100%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-petrol-koyu/60 to-transparent" />

        <div className="mx-auto flex w-full max-w-sayfa items-end justify-between gap-10 px-5 pb-40 sm:px-8 sm:pb-44 lg:pb-36">
          <motion.div
            initial={azalt ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="flex max-w-4xl flex-col gap-6 lg:pb-6"
          >
            <h1 className="font-dar text-[40px] min-[400px]:text-[46px] font-bold uppercase leading-[0.95] tracking-[0.005em] drop-shadow-[0_2px_18px_rgba(7,42,48,0.45)] sm:text-[68px] lg:text-[80px]">
              <span className="block lg:whitespace-nowrap">Vardiyanız başlamadan</span>
              <span className="block text-gunes">servisiniz kapıda</span>
            </h1>
            <p className="max-w-xl text-[17px] font-medium leading-relaxed text-white/90 sm:text-[19px]">
              {site.sehir}&apos;de fabrikalar ve okullar için sigortalı, GPS ile izlenen, belgeli şoförlerle personel ve öğrenci servisi.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/iletisim#teklif"
                className="inline-flex items-center gap-2 rounded-lg bg-gunes px-6 py-3.5 text-[16px] font-extrabold text-petrol-koyu transition-colors hover:bg-[#f5c457]"
              >
                Teklif Al <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link href="/filomuz" className="inline-flex items-center rounded-lg border-2 border-white/50 px-5 py-3 text-[16px] font-bold transition-colors hover:bg-white hover:text-petrol">
                Filomuz
              </Link>
            </div>
          </motion.div>

          {fotolar.length ? (
            <motion.figure
              initial={azalt ? false : { opacity: 0, y: 30, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
              className="relative m-0 hidden aspect-[9/16] h-[min(60vh,560px)] shrink-0 overflow-hidden rounded-[28px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ring-[6px] ring-white/15 lg:block"
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={sira}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ opacity: { duration: 1.2 }, scale: { duration: SURE / 1000 + 1.5, ease: "linear" } }}
                >
                  <Image src={fotolar[sira]} alt={site.heroFotoAlt} fill priority={sira === 0} sizes="320px" className="object-cover" />
                </motion.div>
              </AnimatePresence>
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-5 pb-4 pt-10 text-[13px] font-semibold text-white/90">
                Filomuzdan
              </figcaption>
            </motion.figure>
          ) : null}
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
                className={`h-1.5 rounded-full transition-all ${i === sira ? "w-8 bg-gunes" : "w-4 bg-white/60 hover:bg-white"}`}
              />
            ))}
          </div>
        ) : null}
      </div>

      {/* Fotoğrafın alt kenarına binen hizmet kartı */}
      <div className="relative z-10 mx-auto -mt-28 max-w-sayfa px-5 sm:px-8">
        <ul className="grid grid-cols-2 overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-25px_rgba(7,42,48,0.45)] ring-1 ring-cizgi lg:grid-cols-4">
          {hizmetler.map((h, i) => (
            <li key={h.slug} className={`${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""} border-cizgi`}>
              <Link href={`/hizmetler#${h.slug}`} className="group flex h-full flex-col items-center gap-3 px-3 py-7 text-center transition-colors hover:bg-zemin sm:py-9">
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-petrol-acik text-petrol transition-colors group-hover:bg-petrol group-hover:text-gunes">
                  <Ikon ad={h.ikon} className="h-8 w-8" strokeWidth={1.6} />
                </span>
                <span className="font-dar text-[19px] font-bold uppercase tracking-[0.02em] text-petrol sm:text-[21px]">{h.ad}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
