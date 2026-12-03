// Geçici işaret: Demtur'un logosu gelince bu bileşen değiştirilecek.
export function Logo({ acik = false }: { acik?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect width="40" height="40" rx="9" fill={acik ? "#f2a93b" : "#142a44"} />
        <path d="M11 10h8.5a10 10 0 0 1 0 20H11z" fill="none" stroke={acik ? "#142a44" : "#f2a93b"} strokeWidth="3.6" />
        <circle cx="15.5" cy="20" r="2.4" fill={acik ? "#142a44" : "#f2a93b"} />
      </svg>
      <span className={`text-[21px] font-extrabold tracking-[0.06em] ${acik ? "text-white" : "text-safak"}`}>DEMTUR</span>
    </span>
  );
}
