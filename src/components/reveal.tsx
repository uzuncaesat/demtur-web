"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Kaydırınca hafifçe beliren sarmalayıcı. Hareket azaltma tercihinde animasyonsuz gösterir. */
export function Reveal({
  children, gecikme = 0, className, as = "div",
}: { children: React.ReactNode; gecikme?: number; className?: string; as?: "div" | "li" | "section" }) {
  const azalt = useReducedMotion();
  const M = motion[as];
  if (azalt) return <M className={className}>{children}</M>;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: gecikme }}
    >
      {children}
    </M>
  );
}
