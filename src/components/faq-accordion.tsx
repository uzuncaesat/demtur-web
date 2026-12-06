"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

export function FaqAccordion({ sorular }: { sorular: { soru: string; cevap: string }[] }) {
  const [acik, setAcik] = useState<number | null>(0);
  const id = useId();
  return (
    <div className="divide-y divide-cizgi rounded-2xl border border-cizgi bg-white">
      {sorular.map((s, i) => {
        const acikMi = acik === i;
        return (
          <div key={s.soru}>
            <h3>
              <button
                type="button"
                id={`${id}-b${i}`}
                aria-expanded={acikMi}
                aria-controls={`${id}-p${i}`}
                onClick={() => setAcik(acikMi ? null : i)}
                className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left font-sans text-[17px] font-bold text-lacivert transition-colors hover:bg-zemin"
              >
                {s.soru}
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all ${acikMi ? "rotate-45 bg-turuncu text-lacivert-koyu" : "bg-zemin text-lacivert"}`}>
                  <Plus className="h-4 w-4" strokeWidth={2.6} aria-hidden="true" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {acikMi ? (
                <motion.div
                  id={`${id}-p${i}`}
                  role="region"
                  aria-labelledby={`${id}-b${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl px-6 pb-6 text-[16px] leading-relaxed text-soluk">{s.cevap}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
