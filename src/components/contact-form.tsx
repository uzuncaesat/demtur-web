"use client";

import Link from "next/link";
import { useActionState } from "react";
import { CheckCircle2, Info, TriangleAlert } from "lucide-react";
import { teklifGonder, type FormDurumu } from "@/app/actions";
import { WhatsAppIkon, whatsappLink } from "./whatsapp-button";
import { hizmetler } from "@/lib/site";

const BOS: FormDurumu = { sonuc: "bos" };

const girdi =
  "w-full rounded-lg border border-cizgi bg-white px-4 py-3 text-[16px] text-metin outline-none transition placeholder:text-soluk/60 focus:border-lacivert focus:ring-4 focus:ring-lacivert/10 aria-[invalid=true]:border-red-600";

function Alan({ ad, etiket, hata, genis, zorunlu, children }: { ad: string; etiket: string; hata?: string; genis?: boolean; zorunlu?: boolean; children: React.ReactNode }) {
  return (
    <div className={`flex min-w-0 flex-col gap-1.5 ${genis ? "sm:col-span-2" : ""}`}>
      <label htmlFor={ad} className="text-[14.5px] font-bold text-metin">
        {etiket} {zorunlu ? <span className="text-turuncu-koyu" aria-hidden="true">*</span> : <span className="font-medium text-soluk">(isteğe bağlı)</span>}
      </label>
      {children}
      {hata ? <p id={`${ad}-hata`} className="text-[14px] font-semibold text-red-700">{hata}</p> : null}
    </div>
  );
}

const hataOz = (ad: string, h?: string) => ({ "aria-invalid": !!h, "aria-describedby": h ? `${ad}-hata` : undefined });

export function ContactForm() {
  const [durum, eylem, bekliyor] = useActionState(teklifGonder, BOS);
  const h = durum.hatalar ?? {};
  const d = durum.degerler ?? {};

  if (durum.sonuc === "gonderildi") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-2xl border border-basari/30 bg-basari/5 p-8">
        <CheckCircle2 className="h-10 w-10 text-basari" aria-hidden="true" />
        <h3 className="text-[22px] font-bold text-lacivert">Talebiniz bize ulaştı</h3>
        <p className="text-[16px] text-soluk">Aynı iş günü içinde sizi arayacağız. Acil durumlar için WhatsApp ya da telefonla da ulaşabilirsiniz.</p>
      </div>
    );
  }

  return (
    <form action={eylem} key={JSON.stringify(d)} noValidate className="relative grid gap-5 sm:grid-cols-2">
      {/* Bot tuzağı: gerçek kullanıcılar görmez */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="web">Web siteniz</label>
        <input id="web" name="web" tabIndex={-1} autoComplete="off" />
      </div>

      <Alan ad="ad" etiket="Ad soyad" hata={h.ad} zorunlu>
        <input id="ad" name="ad" autoComplete="name" defaultValue={d.ad} className={girdi} {...hataOz("ad", h.ad)} />
      </Alan>
      <Alan ad="kurum" etiket="Kurum / firma" hata={h.kurum} zorunlu>
        <input id="kurum" name="kurum" autoComplete="organization" defaultValue={d.kurum} className={girdi} {...hataOz("kurum", h.kurum)} />
      </Alan>
      <Alan ad="telefon" etiket="Telefon" hata={h.telefon} zorunlu>
        <input id="telefon" name="telefon" type="tel" inputMode="tel" autoComplete="tel" placeholder="05xx xxx xx xx" defaultValue={d.telefon} className={girdi} {...hataOz("telefon", h.telefon)} />
      </Alan>
      <Alan ad="eposta" etiket="E-posta" hata={h.eposta}>
        <input id="eposta" name="eposta" type="email" autoComplete="email" defaultValue={d.eposta} className={girdi} {...hataOz("eposta", h.eposta)} />
      </Alan>
      <Alan ad="hizmet" etiket="Hizmet" zorunlu>
        <select id="hizmet" name="hizmet" defaultValue={d.hizmet ?? hizmetler[0].ad} className={girdi}>
          {hizmetler.map((s) => <option key={s.slug}>{s.ad}</option>)}
          <option>Diğer</option>
        </select>
      </Alan>
      <Alan ad="kisi" etiket="Kişi sayısı">
        <input id="kisi" name="kisi" inputMode="numeric" placeholder="Örn. 120" defaultValue={d.kisi} className={girdi} />
      </Alan>
      <Alan ad="guzergah" etiket="Güzergah" genis>
        <input id="guzergah" name="guzergah" placeholder="Örn. Darıca, Çayırova → Gebze OSB" defaultValue={d.guzergah} className={girdi} />
      </Alan>
      <Alan ad="mesaj" etiket="Mesajınız" genis>
        <textarea id="mesaj" name="mesaj" rows={4} placeholder="Vardiya / ders saatleri, başlangıç tarihi ve eklemek istedikleriniz" defaultValue={d.mesaj} className={`${girdi} resize-y`} />
      </Alan>

      <div className="flex flex-col gap-1 sm:col-span-2">
        <label className="flex items-start gap-3 text-[14.5px] text-soluk">
          <input type="checkbox" name="kvkk" className="mt-0.5 h-5 w-5 shrink-0 accent-lacivert" aria-invalid={!!h.kvkk} />
          <span>
            Bilgilerimin bu talep için işlenmesine ilişkin{" "}
            <Link href="/kvkk" className="font-bold text-lacivert underline underline-offset-2">aydınlatma metnini</Link> okudum.
          </span>
        </label>
        {h.kvkk ? <p className="text-[14px] font-semibold text-red-700">{h.kvkk}</p> : null}
      </div>

      {durum.sonuc === "gecersiz" ? (
        <p role="alert" className="flex gap-3 rounded-lg border border-red-700/30 bg-red-50 px-4 py-3 text-[15px] text-red-800 sm:col-span-2">
          <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" /> Bazı alanlar eksik ya da hatalı; işaretli alanları düzeltin.
        </p>
      ) : null}
      {durum.sonuc === "ayarsiz" || durum.sonuc === "hata" ? (
        <p role="status" className="flex gap-3 rounded-lg border border-turuncu-koyu/30 bg-turuncu-acik px-4 py-3 text-[15px] text-metin sm:col-span-2">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-turuncu-koyu" aria-hidden="true" />
          {durum.sonuc === "ayarsiz"
            ? "Önizleme: form doğru dolduruldu ama e-posta gönderimi henüz ayarlanmadı, talebiniz iletilmedi. Lütfen WhatsApp'tan yazın."
            : "Talebiniz şu an gönderilemedi. Lütfen WhatsApp'tan yazın ya da bizi arayın."}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
        <button
          type="submit"
          disabled={bekliyor}
          className="rounded-lg bg-lacivert px-7 py-4 text-[16px] font-extrabold text-white transition-colors hover:bg-lacivert-orta disabled:opacity-60"
        >
          {bekliyor ? "Gönderiliyor…" : "Teklif talebini gönder"}
        </button>
        <a
          href={whatsappLink("Merhaba, servis hizmeti için teklif almak istiyorum.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[#1fa855]/40 px-6 py-3.5 text-[16px] font-bold text-[#167a3e] hover:border-[#1fa855]"
        >
          <WhatsAppIkon className="h-5 w-5" /> WhatsApp ile yazın
        </a>
      </div>
    </form>
  );
}
