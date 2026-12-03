import Link from "next/link";
import { Phone } from "lucide-react";
import { Logo } from "./logo";
import { Yer } from "./yer";
import { site } from "@/lib/site";

const MENU = [
  { href: "/#hizmetler", ad: "Hizmetler" },
  { href: "/#neden", ad: "Neden Demtur" },
  { href: "/#filo", ad: "Filo" },
  { href: "/#surec", ad: "Nasıl çalışıyoruz" },
  { href: "/kariyer", ad: "Kariyer" },
];

export function UstBolum() {
  return (
    <header className="sticky top-0 z-30">
      <div className="bg-safak text-[13px] text-white/75">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-2">
          <span>
            TÜRSAB belge no <Yer className="text-white">{site.belgeNo}</Yer>
          </span>
          <span className="flex items-center gap-4">
            <a href={site.portalGiris} className="font-semibold text-white hover:text-kehribar">
              Fabrika girişi
            </a>
            <a href={site.portalGiris} className="font-semibold text-white hover:text-kehribar">
              Tedarikçi girişi
            </a>
          </span>
        </div>
      </div>
      <div className="border-b border-cizgi bg-beton/90 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center gap-8 px-5">
          <Link href="/" aria-label="Demtur ana sayfa">
            <Logo />
          </Link>
          <nav aria-label="Ana menü" className="ml-auto hidden items-center gap-7 text-[15px] font-semibold text-ikincil lg:flex">
            {MENU.map((m) => (
              <Link key={m.href} href={m.href} className="hover:text-safak">
                {m.ad}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-3 lg:ml-0">
            <span className="hidden items-center gap-2 text-[15px] font-semibold text-safak sm:flex">
              <Phone className="h-4 w-4 text-kehribar-koyu" aria-hidden="true" />
              <Yer className="rakam">{site.telefon}</Yer>
            </span>
            <Link
              href="/teklif"
              className="rounded-lg bg-kehribar px-4 py-2.5 text-[15px] font-extrabold text-safak transition-colors hover:bg-[#f7b955]"
            >
              Teklif iste
            </Link>
          </div>
        </div>
        <nav aria-label="Ana menü (mobil)" className="flex gap-5 overflow-x-auto border-t border-cizgi px-5 py-2.5 text-[14px] font-semibold text-ikincil lg:hidden">
          {MENU.map((m) => (
            <Link key={m.href} href={m.href} className="shrink-0 hover:text-safak">
              {m.ad}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function AltBilgi() {
  return (
    <footer className="bg-gece text-[14px] text-white/65">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <Logo acik />
          <p>
            Vardiyalı personel taşımacılığı. <Yer>{site.hizmetBolgesi}</Yer>
          </p>
          <p>
            TÜRSAB belge no <Yer>{site.belgeNo}</Yer>
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-semibold text-white">Hizmetler</p>
          <Link href="/#hizmetler" className="hover:text-white">Personel servisi</Link>
          <Link href="/#hizmetler" className="hover:text-white">Öğrenci servisi</Link>
          <Link href="/#hizmetler" className="hover:text-white">Kurumsal transfer</Link>
          <Link href="/#hizmetler" className="hover:text-white">Tur ve gezi</Link>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-semibold text-white">Kurumsal</p>
          <Link href="/kariyer" className="hover:text-white">Şoför başvurusu</Link>
          <Link href="/kvkk" className="hover:text-white">KVKK aydınlatma metni</Link>
          <span>Kalite ve İSG politikası</span>
          <a href={site.portalGiris} className="hover:text-white">Fabrika ve tedarikçi girişi</a>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-semibold text-white">İletişim</p>
          <Yer>{site.adres}</Yer>
          <Yer className="rakam">{site.telefon}</Yer>
          <Yer>{site.eposta}</Yer>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-[13px] text-white/45">
          © {new Date().getFullYear()} <Yer>{site.unvan}</Yer>
        </p>
      </div>
    </footer>
  );
}
