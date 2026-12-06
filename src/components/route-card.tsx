// Açılıştaki "canlı güzergah" kartı: GPS takibini ve dakikliği tek bakışta anlatan örnek görünüm.
const DURAKLAR = [
  { saat: "06:42", ad: "Darıca Merkez", durum: "gecti" },
  { saat: "06:51", ad: "Bayramoğlu", durum: "gecti" },
  { saat: "07:03", ad: "Çayırova İstasyon", durum: "simdi" },
  { saat: "07:20", ad: "OSB 2. Kapı", durum: "bekliyor" },
] as const;

const YOL = "M38 262 C 90 250, 96 196, 150 184 S 238 160, 262 116 S 330 62, 382 52";

export function RouteCard() {
  return (
    <figure className="relative m-0">
      <div aria-hidden="true" className="absolute -right-4 -top-4 hidden h-full w-full rounded-[22px] border-2 border-dashed border-turuncu/50 sm:block" />
      <div className="relative overflow-hidden rounded-[22px] bg-white shadow-[0_30px_70px_-30px_rgba(13,40,71,0.45)] ring-1 ring-cizgi">
        <div className="flex items-center justify-between gap-4 border-b border-cizgi px-5 py-4">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-soluk">Sabah vardiyası · Hat 3</p>
            <p className="font-baslik text-[17px] font-bold text-lacivert">Darıca → OSB 2. Kapı</p>
          </div>
          <span className="flex items-center gap-2 rounded-full bg-basari/10 px-3 py-1.5 text-[12.5px] font-bold text-basari">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-basari opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-basari" />
            </span>
            Canlı takip
          </span>
        </div>

        <div className="grid sm:grid-cols-[1.25fr_1fr]">
          <div className="relative border-b border-cizgi bg-lacivert-acik/60 sm:border-b-0 sm:border-r">
            <svg viewBox="0 0 420 300" className="h-full w-full" role="img" aria-label="Harita üzerinde güzergah ve ilerleyen servis aracı">
              <g stroke="#d3dce8" strokeWidth="10" fill="none" strokeLinecap="round">
                <path d="M0 210 H420" />
                <path d="M0 98 C120 110 220 70 420 92" />
                <path d="M120 0 V300" />
                <path d="M300 0 C290 120 320 200 300 300" />
              </g>
              <g stroke="#e2e8f0" strokeWidth="4" fill="none">
                <path d="M0 40 H420 M0 150 H420 M0 260 H420 M60 0 V300 M200 0 V300 M360 0 V300" />
              </g>
              <path d={YOL} fill="none" stroke="#0d2847" strokeWidth="6" strokeLinecap="round" />
              <path d={YOL} fill="none" stroke="#f28c28" strokeWidth="2.4" strokeDasharray="2 10" strokeLinecap="round" />
              {[[38, 262], [150, 184], [262, 116], [382, 52]].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="8" fill="#fff" stroke="#0d2847" strokeWidth="4" />
              ))}
              <g className="yolda" style={{ offsetPath: `path("${YOL}")` }}>
                <circle r="15" fill="#f28c28" opacity="0.25" />
                <rect x="-11" y="-8" width="22" height="16" rx="4" fill="#f28c28" stroke="#fff" strokeWidth="2.5" />
              </g>
            </svg>
          </div>

          <ol className="flex flex-col gap-0 px-5 py-4">
            {DURAKLAR.map((d) => (
              <li key={d.ad} className="flex items-center gap-3 py-2">
                <span
                  className={`h-3 w-3 shrink-0 rounded-full border-[3px] ${
                    d.durum === "gecti" ? "border-lacivert bg-lacivert" : d.durum === "simdi" ? "border-turuncu bg-white" : "border-cizgi bg-white"
                  }`}
                />
                <span className={`flex-1 text-[14.5px] ${d.durum === "bekliyor" ? "text-soluk" : "font-semibold text-metin"}`}>{d.ad}</span>
                <span className="rakam text-[14px] font-bold text-lacivert">{d.saat}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-cizgi bg-zemin px-5 py-3.5 text-[13.5px]">
          <span className="text-soluk">
            Tahmini varış <strong className="rakam text-lacivert">07:18</strong>
          </span>
          <span className="font-bold text-basari">2 dk erken</span>
        </div>
      </div>
      <figcaption className="mt-3 text-[13px] text-soluk sm:mt-6">Örnek görünüm: araçlarımız GPS ile anlık izlenir.</figcaption>
    </figure>
  );
}
