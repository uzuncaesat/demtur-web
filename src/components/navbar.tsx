"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LogIn, Menu, Phone, X } from "lucide-react";
import { Logo } from "./logo";
import { menu, site } from "@/lib/site";

const SOSYAL_AD: Record<string, string> = { instagram: "Instagram", linkedin: "LinkedIn", facebook: "Facebook" };

/** En üstteki ince şerit: belge no, portal girişleri, sosyal medya */
function UstSerit({ seffaf }: { seffaf: boolean }) {
  const sosyal = Object.entries(site.sosyal).filter(([, u]) => u);
  const hap = `inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12.5px] font-semibold transition-colors ${
    seffaf ? "border-white/60 text-white hover:bg-white hover:text-lacivert" : "border-white/25 text-white/90 hover:border-white hover:text-white"
  }`;
  return (
    <div className={seffaf ? "" : "bg-lacivert-koyu"}>
      {site.ornekIcerik ? (
        <p className="bg-turuncu-acik px-5 py-1.5 text-center text-[12.5px] font-semibold text-turuncu-koyu">
          Önizleme sürümü: iletişim bilgileri, rakamlar, referanslar ve müşteri görüşleri örnektir.
        </p>
      ) : null}
      <div className="mx-auto flex h-11 max-w-sayfa items-center justify-between gap-4 px-5 text-white sm:px-8">
        <p className="hidden text-[13px] font-semibold text-white/85 sm:block">{site.belgeNo}</p>
        <div className="ml-auto flex items-center gap-2">
          <a href={site.portalGiris} className={hap}>
            <LogIn className="h-3.5 w-3.5" aria-hidden="true" /> Fabrika Girişi
          </a>
          <a href={site.portalGiris} className={hap}>
            <LogIn className="h-3.5 w-3.5" aria-hidden="true" /> Tedarikçi Girişi
          </a>
          {sosyal.map(([ad, url]) => (
            <a key={ad} href={url} target="_blank" rel="noopener noreferrer" className="ml-2 hidden text-[13px] font-semibold text-white/85 hover:text-white md:inline">
              {SOSYAL_AD[ad] ?? ad}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Navbar() {
  const yol = usePathname();
  const [acik, setAcik] = useState(false);
  const [kaydi, setKaydi] = useState(false);
  const ana = yol === "/";

  useEffect(() => setAcik(false), [yol]);
  useEffect(() => {
    const f = () => setKaydi(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    if (!acik) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setAcik(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [acik]);

  const aktif = (href: string) => yol === href || yol.startsWith(href + "/");
  // Ana sayfada, sayfa en üstteyken menü fotoğrafın üstünde yüzen beyaz bir kart olur
  const yuzen = ana && !kaydi && !acik;

  return (
    <>
      {!ana ? <UstSerit seffaf={false} /> : null}
      <header className={`${ana ? "fixed" : "sticky"} inset-x-0 top-0 z-40`}>
        {ana ? (
          <div className={`overflow-hidden transition-all duration-300 ${kaydi ? "max-h-0 opacity-0" : "max-h-28 opacity-100"}`}>
            <UstSerit seffaf />
          </div>
        ) : null}

        <div className={`transition-[background-color,box-shadow] duration-300 ${yuzen ? "bg-transparent" : "bg-white shadow-[0_1px_0_#e1e6ed,0_8px_24px_-16px_rgba(13,40,71,0.25)]"}`}>
          <div className={`mx-auto max-w-sayfa transition-[padding] duration-300 ${yuzen ? "px-3 pt-1 sm:px-5" : "px-0"}`}>
            <div
              className={`flex items-center gap-6 px-5 transition-all duration-300 sm:px-6 ${
                yuzen ? "h-[84px] rounded-2xl bg-white shadow-[0_20px_50px_-20px_rgba(8,26,48,0.55)]" : "h-[72px] rounded-none"
              }`}
            >
              <Link href="/" aria-label={`${site.ad} ana sayfa`} className="shrink-0">
                <Logo />
              </Link>

              <nav aria-label="Ana menü" className="ml-auto hidden xl:block">
                <ul className="flex items-center gap-1">
                  {menu.map((m) => (
                    <li key={m.href}>
                      <Link
                        href={m.href}
                        aria-current={aktif(m.href) ? "page" : undefined}
                        className="relative whitespace-nowrap rounded-md px-2.5 py-2 text-[15px] font-semibold text-soluk transition-colors hover:text-lacivert aria-[current=page]:text-lacivert"
                      >
                        {m.ad}
                        {aktif(m.href) ? <span className="absolute inset-x-2.5 -bottom-1 h-[3px] rounded-full bg-turuncu" /> : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="ml-auto flex items-center gap-2 xl:ml-2">
                <a href={`tel:${site.telefonHref}`} className="hidden items-center gap-2.5 whitespace-nowrap rounded-lg px-2 py-1 text-lacivert md:flex xl:hidden 2xl:flex">
                  <Phone className="h-7 w-7 text-turuncu-koyu" strokeWidth={1.6} aria-hidden="true" />
                  <span className="flex flex-col leading-tight">
                    <span className="text-[11.5px] font-semibold text-soluk">Operasyon hattı</span>
                    <span className="rakam text-[16px] font-extrabold">{site.telefon}</span>
                  </span>
                </a>
                <Link
                  href="/iletisim#teklif"
                  className="hidden whitespace-nowrap rounded-lg bg-turuncu px-4 py-2.5 text-[15px] font-extrabold text-lacivert-koyu transition-colors hover:bg-[#f59b45] sm:inline-flex"
                >
                  Teklif Al
                </Link>
                <button
                  type="button"
                  onClick={() => setAcik((a) => !a)}
                  aria-expanded={acik}
                  aria-controls="mobil-menu"
                  aria-label={acik ? "Menüyü kapat" : "Menüyü aç"}
                  className="grid h-11 w-11 place-items-center rounded-lg text-lacivert hover:bg-zemin xl:hidden"
                >
                  {acik ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </div>
            </div>
          </div>

          <AnimatePresence>
            {acik ? (
              <motion.nav
                id="mobil-menu"
                aria-label="Mobil menü"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="overflow-hidden border-t border-cizgi bg-white xl:hidden"
              >
                <ul className="mx-auto flex max-w-sayfa flex-col px-5 py-3 sm:px-8">
                  {menu.map((m) => (
                    <li key={m.href}>
                      <Link
                        href={m.href}
                        aria-current={aktif(m.href) ? "page" : undefined}
                        className="flex items-center justify-between border-b border-cizgi py-3.5 text-[17px] font-semibold text-metin aria-[current=page]:text-turuncu-koyu"
                      >
                        {m.ad}
                      </Link>
                    </li>
                  ))}
                  <li className="flex flex-col gap-2 pb-2 pt-4 sm:flex-row">
                    <Link href="/iletisim#teklif" className="rounded-lg bg-turuncu px-4 py-3 text-center text-[16px] font-extrabold text-lacivert-koyu">
                      Teklif Al
                    </Link>
                    <a href={`tel:${site.telefonHref}`} className="rounded-lg border border-cizgi px-4 py-3 text-center text-[16px] font-bold text-lacivert">
                      <span className="rakam">{site.telefon}</span>
                    </a>
                  </li>
                </ul>
              </motion.nav>
            ) : null}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
