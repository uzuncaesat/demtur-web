"use client";

import Link from "next/link";
import type { FormDurumu } from "@/app/actions";

const girdiSinifi =
  "w-full rounded-lg border border-cizgi bg-kagit px-3.5 py-3 text-[16px] text-murekkep outline-none transition-colors focus:border-safak focus:ring-2 focus:ring-kehribar/40 aria-[invalid=true]:border-red-600";

export function Alan({
  ad, etiket, hata, genis = false, children,
}: { ad: string; etiket: string; hata?: string; genis?: boolean; children: React.ReactNode }) {
  return (
    <div className={`flex min-w-0 flex-col gap-1.5 ${genis ? "sm:col-span-2" : ""}`}>
      <label htmlFor={ad} className="text-[14px] font-semibold text-ikincil">{etiket}</label>
      {children}
      {hata ? <p id={`${ad}-hata`} className="text-[13.5px] font-semibold text-red-700">{hata}</p> : null}
    </div>
  );
}

export function Girdi(props: React.InputHTMLAttributes<HTMLInputElement> & { hata?: string }) {
  const { hata, ...p } = props;
  return <input {...p} id={p.name} className={girdiSinifi} aria-invalid={!!hata} aria-describedby={hata ? `${p.name}-hata` : undefined} />;
}

export function Secim(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} id={props.name} className={girdiSinifi} />;
}

export function MetinAlani(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} id={props.name} className={`${girdiSinifi} min-h-28 resize-y`} />;
}

/** Botları yakalamak için gizli alan; gerçek kullanıcı görmez ve doldurmaz */
export function BotTuzagi() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label htmlFor="web">Web siteniz</label>
      <input id="web" name="web" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function KvkkOnayi({ hata }: { hata?: string }) {
  return (
    <div className="flex flex-col gap-1 sm:col-span-2">
      <label className="flex items-start gap-3 text-[14.5px] text-ikincil">
        <input type="checkbox" name="kvkk" className="mt-1 h-[18px] w-[18px] shrink-0 accent-safak" aria-invalid={!!hata} />
        <span>
          Bilgilerimin bu talep için işlenmesine ilişkin{" "}
          <Link href="/kvkk" className="font-semibold text-safak underline underline-offset-2">aydınlatma metnini</Link> okudum.
        </span>
      </label>
      {hata ? <p className="text-[13.5px] font-semibold text-red-700">{hata}</p> : null}
    </div>
  );
}

const MESAJ: Partial<Record<FormDurumu["sonuc"], { metin: string; sinif: string }>> = {
  gonderildi: { metin: "Talebiniz bize ulaştı. Aynı iş günü içinde sizi arayacağız.", sinif: "border-zamaninda/40 bg-zamaninda/10" },
  ayarsiz: {
    metin: "Bu bir önizleme: form doğru dolduruldu ama e-posta gönderimi henüz ayarlanmadı, talep kimseye iletilmedi.",
    sinif: "border-kehribar-koyu/40 bg-kehribar/15",
  },
  hata: { metin: "Talep gönderilemedi. Lütfen bir dakika sonra tekrar deneyin ya da bizi telefonla arayın.", sinif: "border-red-700/40 bg-red-50" },
  gecersiz: { metin: "Bazı alanlar eksik ya da hatalı; işaretli alanları düzeltin.", sinif: "border-red-700/40 bg-red-50" },
};

export function SonucMesaji({ durum }: { durum: FormDurumu }) {
  const m = MESAJ[durum.sonuc];
  if (!m) return null;
  return (
    <p role="status" className={`rounded-lg border px-4 py-3 text-[15px] text-murekkep sm:col-span-2 ${m.sinif}`}>
      {m.metin}
    </p>
  );
}
