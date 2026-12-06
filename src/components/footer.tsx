import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./logo";
import { hizmetler, menu, site } from "@/lib/site";

const SOSYAL_AD: Record<string, string> = { instagram: "Instagram", linkedin: "LinkedIn", facebook: "Facebook" };

export function Footer() {
  const sosyal = Object.entries(site.sosyal).filter(([, url]) => url);
  return (
    <footer className="bg-petrol-koyu text-[15px] text-white/70">
      <div className="mx-auto grid max-w-sayfa gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        <div className="flex flex-col gap-4">
          <Logo ters className="h-14 w-auto" />
          <p className="max-w-xs leading-relaxed">{site.aciklama}</p>
          {sosyal.length ? (
            <ul className="flex gap-4">
              {sosyal.map(([ad, url]) => (
                <li key={ad}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold text-white hover:text-gunes">
                    {SOSYAL_AD[ad] ?? ad}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <nav aria-label="Hızlı bağlantılar" className="flex flex-col gap-3">
          <p className="font-baslik text-[16px] font-bold text-white">Kurumsal</p>
          {menu.map((m) => (
            <Link key={m.href} href={m.href} className="hover:text-white">{m.ad}</Link>
          ))}
        </nav>

        <nav aria-label="Hizmetler" className="flex flex-col gap-3">
          <p className="font-baslik text-[16px] font-bold text-white">Hizmetler</p>
          {hizmetler.map((h) => (
            <Link key={h.slug} href={`/hizmetler#${h.slug}`} className="hover:text-white">{h.ad}</Link>
          ))}
          <Link href="/kvkk" className="mt-3 hover:text-white">KVKK Aydınlatma Metni</Link>
        </nav>

        <div className="flex flex-col gap-4">
          <p className="font-baslik text-[16px] font-bold text-white">İletişim</p>
          <a href={`tel:${site.telefonHref}`} className="flex gap-3 hover:text-white">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gunes" aria-hidden="true" />
            <span className="rakam">{site.telefon}</span>
          </a>
          <a href={`mailto:${site.eposta}`} className="flex gap-3 hover:text-white">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gunes" aria-hidden="true" />
            {site.eposta}
          </a>
          <p className="flex gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gunes" aria-hidden="true" />
            {site.adres}
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-sayfa flex-col gap-2 px-5 py-6 text-[13.5px] text-white/45 sm:flex-row sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} {site.unvan}. Tüm hakları saklıdır.</p>
          <p>{site.sehir} · Personel ve öğrenci taşımacılığı</p>
        </div>
      </div>
    </footer>
  );
}
