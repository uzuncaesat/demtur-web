"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./logo";
import { menu, site } from "@/lib/site";

export function Navbar() {
  const yol = usePathname();
  const [acik, setAcik] = useState(false);
  const [kaydi, setKaydi] = useState(false);

  useEffect(() => setAcik(false), [yol]);
  useEffect(() => {
    const f = () => setKaydi(window.scrollY > 8);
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

  return (
    <header className={`sticky top-0 z-40 bg-white/95 backdrop-blur transition-shadow ${kaydi ? "shadow-[0_1px_0_#e1e6ed,0_8px_24px_-16px_rgba(13,40,71,0.25)]" : "shadow-[0_1px_0_#e1e6ed]"}`}>
      <div className="mx-auto flex h-[76px] max-w-sayfa items-center gap-6 px-5 sm:px-8">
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
                  {aktif(m.href) ? <span className="absolute inset-x-3 -bottom-[17px] h-[3px] rounded-full bg-turuncu" /> : null}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 xl:ml-2">
          <a href={`tel:${site.telefonHref}`} className="hidden items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-[15px] font-bold text-lacivert hover:bg-zemin md:flex xl:hidden 2xl:flex">
            <Phone className="h-4 w-4 text-turuncu-koyu" aria-hidden="true" />
            <span className="rakam">{site.telefon}</span>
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
              <li className="flex flex-col gap-2 pt-4 pb-2 sm:flex-row">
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
    </header>
  );
}
