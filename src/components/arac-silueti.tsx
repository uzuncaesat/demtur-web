// Araç yan siluetleri, gerçek boylarıyla orantılı (metre başına 40 birim). Fotoğraflar gelince yanlarına eklenir.
type Tip = "minibus" | "midibus" | "otobus";

const OLCU: Record<Tip, { boy: number; yukseklik: number; pencere: number }> = {
  minibus: { boy: 7, yukseklik: 2.7, pencere: 4 },
  midibus: { boy: 8.5, yukseklik: 3.0, pencere: 6 },
  otobus: { boy: 12, yukseklik: 3.4, pencere: 9 },
};

export function AracSilueti({ tip, className = "" }: { tip: Tip; className?: string }) {
  const o = OLCU[tip];
  const W = o.boy * 40;
  const H = o.yukseklik * 40;
  const zemin = H + 14;
  const camBas = 46;
  const camBit = W - 22;
  const camGenislik = (camBit - camBas) / o.pencere;
  return (
    // Genişlik en uzun araca (12 m) oranla verilir; böylece üç araç alt alta gerçek boylarıyla karşılaştırılır
    <svg
      viewBox={`0 0 ${W + 4} ${zemin + 16}`}
      className={className}
      style={{ width: `${(o.boy / OLCU.otobus.boy) * 100}%` }}
      role="img"
      aria-label={`${tip} yan görünüş, yaklaşık ${String(o.boy).replace(".", ",")} metre`}
    >
      <rect x="2" y="8" width={W} height={H} rx="14" fill="#142a44" />
      {/* ön cam */}
      <path d={`M2 ${8 + 18} Q2 8 22 8 L40 8 L40 ${8 + H * 0.55} L2 ${8 + H * 0.55}z`} fill="#2a4566" />
      {Array.from({ length: o.pencere }, (_, i) => (
        <rect key={i} x={camBas + i * camGenislik + 3} y="20" width={camGenislik - 6} height={H * 0.38} rx="4" fill="#2a4566" />
      ))}
      {/* kehribar şerit */}
      <rect x="2" y={8 + H * 0.66} width={W} height="6" fill="#f2a93b" />
      <circle cx={W * 0.2} cy={zemin} r="13" fill="#0c1a2b" />
      <circle cx={W * 0.2} cy={zemin} r="5" fill="#55636f" />
      <circle cx={W * 0.8} cy={zemin} r="13" fill="#0c1a2b" />
      <circle cx={W * 0.8} cy={zemin} r="5" fill="#55636f" />
    </svg>
  );
}

export const FILO: { tip: Tip; ad: string; kapasite: string; boy: string; aciklama: string }[] = [
  { tip: "minibus", ad: "Minibüs", kapasite: "16+1", boy: "≈ 7 m", aciklama: "Kısa güzergahlar ve küçük vardiya grupları." },
  { tip: "midibus", ad: "Midibüs", kapasite: "27+1", boy: "≈ 8,5 m", aciklama: "Vardiya servislerinin ana aracı; dar sokaklara girer." },
  { tip: "otobus", ad: "Otobüs", kapasite: "46+1", boy: "≈ 12 m", aciklama: "Kalabalık vardiyalar, kurum ve tur gezileri." },
];
