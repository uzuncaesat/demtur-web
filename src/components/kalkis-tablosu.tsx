"use client";

import { useEffect, useState } from "react";
import { ornekSeferler, type SeferDurumu } from "@/lib/site";

const DURUM: Record<SeferDurumu, { ad: string; nokta: string }> = {
  kapida: { ad: "Kapıda", nokta: "bg-zamaninda" },
  yolda: { ad: "Yolda", nokta: "bg-kehribar animate-pulse" },
  planli: { ad: "Planlandı", nokta: "bg-white/30" },
};

const HARFLER = "ABCÇDEFGĞHIİKLMNOÖPRSŞTUÜVYZ0123456789";

/** Peron tablosu gibi harflerin dönerek yerine oturması: yazı yalnızca sayfa açılışında bir kez döner */
function useDonenYazi(hedef: string, gecikme: number) {
  const [yazi, setYazi] = useState(hedef);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sure = 650;
    let bas: number | null = null;
    let kare = 0;
    const adim = (t: number) => {
      bas ??= t;
      const gecen = t - bas - gecikme;
      if (gecen < 0) {
        kare = requestAnimationFrame(adim);
        return;
      }
      const oturan = Math.floor((gecen / sure) * hedef.length);
      setYazi(
        hedef
          .split("")
          .map((c, i) => (i < oturan || c === " " || c === ":" || c === "→" ? c : HARFLER[Math.floor(Math.random() * HARFLER.length)]))
          .join("")
      );
      if (gecen < sure) kare = requestAnimationFrame(adim);
      else setYazi(hedef);
    };
    kare = requestAnimationFrame(adim);
    return () => cancelAnimationFrame(kare);
  }, [hedef, gecikme]);
  return yazi;
}

function Hucre({ metin, gecikme, className = "" }: { metin: string; gecikme: number; className?: string }) {
  const yazi = useDonenYazi(metin, gecikme);
  return (
    <span className={className} aria-label={metin}>
      <span aria-hidden="true">{yazi}</span>
    </span>
  );
}

function Saat() {
  const [simdi, setSimdi] = useState<string | null>(null);
  useEffect(() => {
    const yaz = () => setSimdi(new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }));
    yaz();
    const id = setInterval(yaz, 15000);
    return () => clearInterval(id);
  }, []);
  return <span className="rakam text-kehribar">{simdi ?? "--:--"}</span>;
}

export function KalkisTablosu() {
  return (
    <figure className="m-0">
      <div className="overflow-hidden rounded-2xl bg-gece text-white shadow-[0_30px_60px_-20px_rgba(12,26,43,0.55)] ring-1 ring-white/10">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-sm">
          <span className="font-semibold text-white/80">Bugünün kalkışları</span>
          <Saat />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="text-[12px] text-white/45">
                <th className="px-5 py-2.5 font-semibold">Saat</th>
                <th className="px-2 py-2.5 font-semibold">Güzergah</th>
                <th className="hidden px-2 py-2.5 font-semibold sm:table-cell">Araç</th>
                <th className="px-5 py-2.5 text-right font-semibold">Durum</th>
              </tr>
            </thead>
            <tbody>
              {ornekSeferler.map((s, i) => {
                const d = DURUM[s.durum];
                return (
                  <tr key={s.saat + s.nereden} className="border-t border-white/[0.07]">
                    <td className="px-5 py-3">
                      <Hucre metin={s.saat} gecikme={i * 110} className="rakam text-[22px] font-extrabold tracking-wide text-kehribar" />
                    </td>
                    <td className="px-2 py-3">
                      <Hucre
                        metin={`${s.nereden.toLocaleUpperCase("tr-TR")} → ${s.nereye.toLocaleUpperCase("tr-TR")}`}
                        gecikme={120 + i * 110}
                        className="rakam whitespace-nowrap text-[15px] font-semibold tracking-wide"
                      />
                    </td>
                    <td className="hidden px-2 py-3 sm:table-cell">
                      <span className="rakam whitespace-nowrap rounded bg-white/[0.08] px-2 py-1 text-[13px] text-white/75">{s.plaka}</span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <span className="inline-flex items-center gap-2 text-[13px] text-white/80">
                        <span className={`h-2 w-2 rounded-full ${d.nokta}`} />
                        {d.ad}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <figcaption className="mt-3 text-[13px] text-ikincil">
        Örnek tablo. Demtur&apos;da her sefer kayıt altında ve fabrikanız ayın sonunda bu kayıtları onaylıyor.
      </figcaption>
    </figure>
  );
}
