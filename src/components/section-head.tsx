import { Reveal } from "./reveal";

export function SectionHead({
  ust, baslik, aciklama, ters = false, ortala = false, as: H = "h2",
}: { ust?: string; baslik: string; aciklama?: string; ters?: boolean; ortala?: boolean; as?: "h1" | "h2" }) {
  return (
    <Reveal className={`flex max-w-2xl flex-col gap-3 ${ortala ? "mx-auto items-center text-center" : ""}`}>
      {ust ? (
        <p className={`flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.14em] ${ters ? "text-turuncu" : "text-turuncu-koyu"}`}>
          <span aria-hidden="true" className="h-[3px] w-6 rounded-full bg-turuncu" />
          {ust}
        </p>
      ) : null}
      <H className={`text-[30px] font-extrabold leading-[1.12] sm:text-[38px] ${ters ? "text-white" : "text-lacivert"}`}>{baslik}</H>
      {aciklama ? <p className={`text-[17px] leading-relaxed ${ters ? "text-white/70" : "text-soluk"}`}>{aciklama}</p> : null}
    </Reveal>
  );
}

export function Kapsayici({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-sayfa px-5 sm:px-8 ${className}`}>{children}</div>;
}
