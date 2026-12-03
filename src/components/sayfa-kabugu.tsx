import { UstBolum, AltBilgi } from "./ust-bolum";

/** Alt sayfalar için ortak düzen: başlık ve açıklama solda, içerik altında */
export function SayfaKabugu({ baslik, aciklama, yan, children }: {
  baslik: string;
  aciklama: string;
  yan?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <UstBolum />
      <main className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-12 px-5 py-14 lg:grid-cols-[1fr_1.4fr] lg:py-20">
        <div className="flex flex-col gap-5">
          <h1 className="text-[36px] font-extrabold leading-[1.06] tracking-[-0.02em] text-safak sm:text-[44px]">{baslik}</h1>
          <p className="max-w-[32em] text-[17px] leading-relaxed text-ikincil">{aciklama}</p>
          {yan}
        </div>
        <div className="min-w-0 rounded-2xl border border-cizgi bg-kagit p-6 sm:p-8">{children}</div>
      </main>
      <AltBilgi />
    </>
  );
}
