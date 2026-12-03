// Henüz Demtur'dan gelmemiş bilgi: köşeli parantezli değerleri kesikli çerçeveyle gösterir,
// böylece önizlemede hangi alanların doldurulacağı görünür. Gerçek değer girilince normal metin olur.
export function Yer({ children, className = "" }: { children: string; className?: string }) {
  if (!children.startsWith("[")) return <span className={className}>{children}</span>;
  return (
    <span
      className={`rounded-[3px] border border-dashed border-kehribar-koyu/60 bg-kehribar/15 px-1 ${className}`}
      title="Demtur'dan gelecek bilgi"
    >
      {children.slice(1, -1)}
    </span>
  );
}
