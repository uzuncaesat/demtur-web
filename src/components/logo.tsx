// Geçici logo: Demtur'un logosu gelince bu bileşeni değiştirin (ya da next/image ile dosyayı gösterin).
export function Logo({ ters = false }: { ters?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect width="40" height="40" rx="10" fill={ters ? "#ffffff" : "#0d2847"} />
        <path d="M10 27.5c6-1 10.5-5 13-13.5" fill="none" stroke="#f28c28" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="10" cy="27.5" r="3" fill={ters ? "#0d2847" : "#ffffff"} />
        <circle cx="27" cy="12.5" r="4.2" fill="#f28c28" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-baslik text-[21px] font-extrabold tracking-[0.02em] ${ters ? "text-white" : "text-lacivert"}`}>
          DEMTUR
        </span>
        <span className={`mt-1 text-[10.5px] font-semibold tracking-[0.12em] ${ters ? "text-white/60" : "text-soluk"}`}>
          PERSONEL · ÖĞRENCİ SERVİSİ
        </span>
      </span>
    </span>
  );
}
