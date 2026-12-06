"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/** Görünür olunca 0'dan hedefe sayan rakam. Ekran okuyucular yalnızca son değeri duyar. */
export function StatCounter({ deger, sonek = "", etiket, ters = false }: { deger: number; sonek?: string; etiket: string; ters?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const gorundu = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const azalt = useReducedMotion();
  const [n, setN] = useState(deger);

  useEffect(() => {
    if (azalt || !gorundu) return;
    const k = animate(0, deger, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => k.stop();
  }, [gorundu, azalt, deger]);

  const metin = `${deger.toLocaleString("tr-TR")}${sonek}`;
  return (
    <div className="flex flex-col gap-1">
      <span ref={ref} className={`rakam font-baslik text-[40px] font-extrabold leading-none sm:text-[48px] ${ters ? "text-white" : "text-lacivert"}`}>
        <span className="sr-only">{metin}</span>
        <span aria-hidden="true">
          {n.toLocaleString("tr-TR")}
          <span className="text-turuncu">{sonek}</span>
        </span>
      </span>
      <span className={`text-[15px] font-semibold ${ters ? "text-white/65" : "text-soluk"}`}>{etiket}</span>
    </div>
  );
}
