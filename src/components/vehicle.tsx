import Image from "next/image";
import { Camera } from "lucide-react";
import { Reveal } from "./reveal";
import { galeri } from "@/lib/site";

/** Araç yan görünümü. Genişlik en uzun araca (12 m) oranlı; kartlarda boy farkı gerçekçi görünür. */
export function VehicleSilhouette({ boy, className = "" }: { boy: number; className?: string }) {
  const W = boy * 40;
  const H = boy >= 10 ? 132 : boy >= 8 ? 118 : 104;
  const pencere = Math.max(3, Math.round((W - 90) / 52));
  const camG = (W - 70 - 22) / pencere;
  return (
    <svg viewBox={`0 0 ${W + 4} ${H + 40}`} style={{ width: `${(boy / 12) * 100}%` }} className={className} role="img" aria-label={`Yaklaşık ${String(boy).replace(".", ",")} metre uzunluğunda araç`}>
      <ellipse cx={W / 2} cy={H + 30} rx={W / 2} ry="5" fill="#0d2847" opacity="0.08" />
      <rect x="2" y="8" width={W} height={H} rx="16" fill="#0d2847" />
      <path d={`M2 30 Q2 8 26 8 L54 8 L54 ${8 + H * 0.56} L2 ${8 + H * 0.56}z`} fill="#24507f" />
      {Array.from({ length: pencere }, (_, i) => (
        <rect key={i} x={70 + i * camG} y="22" width={camG - 7} height={H * 0.4} rx="5" fill="#24507f" />
      ))}
      <rect x="2" y={8 + H * 0.68} width={W} height="7" fill="#f28c28" />
      {[0.2, 0.8].map((k) => (
        <g key={k}>
          <circle cx={W * k} cy={H + 12} r="17" fill="#081a30" />
          <circle cx={W * k} cy={H + 12} r="7" fill="#94a3b8" />
        </g>
      ))}
    </svg>
  );
}

/** Fotoğraf galerisi: site.ts içindeki `galeri` doldurulunca fotoğraflar, boşken çekim planı gösterilir */
export function Gallery() {
  if (galeri.length) {
    return (
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {galeri.map((g, i) => (
          <Reveal as="li" key={g.src} gecikme={(i % 3) * 0.06} className={`relative overflow-hidden rounded-2xl bg-zemin ${i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-[4/3]"}`}>
            <Image src={g.src} alt={g.alt} fill sizes="(min-width:768px) 33vw, 50vw" className="object-cover transition-transform duration-500 hover:scale-105" />
          </Reveal>
        ))}
      </ul>
    );
  }
  const yerler = ["Filo toplu görünüm", "Araç yan görünüm", "Araç içi koltuklar", "Şoför ve araç", "Bakım atölyesi", "Sabah servisi"];
  return (
    <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {yerler.map((y, i) => (
        <li
          key={y}
          className={`flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-cizgi bg-zemin p-6 text-center text-[14px] font-semibold text-soluk ${i === 0 ? "col-span-2 row-span-2 aspect-[4/3] md:aspect-auto" : "aspect-[4/3]"}`}
        >
          <Camera className="h-7 w-7 text-soluk/60" aria-hidden="true" />
          {y}
          <span className="text-[12.5px] font-medium text-soluk/70">Fotoğraf eklenecek</span>
        </li>
      ))}
    </ul>
  );
}
