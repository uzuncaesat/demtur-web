"use client";

import { useActionState } from "react";
import { basvuruGonder, teklifGonder, type FormDurumu } from "@/app/actions";
import { Alan, BotTuzagi, Girdi, KvkkOnayi, MetinAlani, Secim, SonucMesaji } from "./form-parcalari";

const BOS: FormDurumu = { sonuc: "bos" };

function GonderDugmesi({ bekliyor, metin }: { bekliyor: boolean; metin: string }) {
  return (
    <button
      type="submit"
      disabled={bekliyor}
      className="justify-self-start rounded-lg bg-safak px-6 py-3.5 text-[16px] font-extrabold text-white hover:bg-gece disabled:opacity-60 sm:col-span-2"
    >
      {bekliyor ? "Gönderiliyor…" : metin}
    </button>
  );
}

export function TeklifFormu() {
  const [durum, eylem, bekliyor] = useActionState(teklifGonder, BOS);
  const h = durum.hatalar ?? {};
  const d = durum.degerler ?? {};
  return (
    <form action={eylem} key={JSON.stringify(d)} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <BotTuzagi />
      <Alan ad="firma" etiket="Firma" hata={h.firma}><Girdi name="firma" autoComplete="organization" defaultValue={d.firma} hata={h.firma} /></Alan>
      <Alan ad="yetkili" etiket="Adınız soyadınız" hata={h.yetkili}><Girdi name="yetkili" autoComplete="name" defaultValue={d.yetkili} hata={h.yetkili} /></Alan>
      <Alan ad="telefon" etiket="Telefon" hata={h.telefon}><Girdi name="telefon" type="tel" inputMode="tel" autoComplete="tel" placeholder="05xx xxx xx xx" defaultValue={d.telefon} hata={h.telefon} /></Alan>
      <Alan ad="eposta" etiket="E-posta (isteğe bağlı)" hata={h.eposta}><Girdi name="eposta" type="email" autoComplete="email" defaultValue={d.eposta} hata={h.eposta} /></Alan>
      <Alan ad="kisi" etiket="Taşınacak personel sayısı"><Girdi name="kisi" inputMode="numeric" placeholder="Örn. 180" defaultValue={d.kisi} /></Alan>
      <Alan ad="vardiya" etiket="Vardiya düzeni">
        <Secim name="vardiya" defaultValue={d.vardiya ?? "Tek vardiya"}>
          <option>Tek vardiya</option>
          <option>İki vardiya</option>
          <option>Üç vardiya</option>
          <option>Esnek / karışık</option>
        </Secim>
      </Alan>
      <Alan ad="bolge" etiket="Fabrika adresi ve personelin geldiği bölgeler" genis>
        <MetinAlani name="bolge" placeholder="Örn. Gebze OSB; personel Darıca, Çayırova ve İzmit'ten geliyor, vardiyalar 08:00 ve 16:00" defaultValue={d.bolge} />
      </Alan>
      <KvkkOnayi hata={h.kvkk} />
      <SonucMesaji durum={durum} />
      <GonderDugmesi bekliyor={bekliyor} metin="Teklif iste" />
    </form>
  );
}

export function BasvuruFormu() {
  const [durum, eylem, bekliyor] = useActionState(basvuruGonder, BOS);
  const h = durum.hatalar ?? {};
  const d = durum.degerler ?? {};
  return (
    <form action={eylem} key={JSON.stringify(d)} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <BotTuzagi />
      <Alan ad="ad" etiket="Adınız soyadınız" hata={h.ad} genis><Girdi name="ad" autoComplete="name" defaultValue={d.ad} hata={h.ad} /></Alan>
      <Alan ad="telefon" etiket="Telefon" hata={h.telefon}><Girdi name="telefon" type="tel" inputMode="tel" autoComplete="tel" placeholder="05xx xxx xx xx" defaultValue={d.telefon} hata={h.telefon} /></Alan>
      <Alan ad="ilce" etiket="Oturduğunuz ilçe"><Girdi name="ilce" defaultValue={d.ilce} /></Alan>
      <Alan ad="ehliyet" etiket="Ehliyet sınıfı">
        <Secim name="ehliyet" defaultValue={d.ehliyet ?? "D"}><option>D1</option><option>D</option><option>E</option></Secim>
      </Alan>
      <Alan ad="src" etiket="SRC belgesi">
        <Secim name="src" defaultValue={d.src ?? "SRC 2 var"}><option>SRC 2 var</option><option>SRC 1 var</option><option>Yok</option></Secim>
      </Alan>
      <Alan ad="deneyim" etiket="Servis şoförlüğü deneyimi (yıl)"><Girdi name="deneyim" inputMode="numeric" defaultValue={d.deneyim} /></Alan>
      <KvkkOnayi hata={h.kvkk} />
      <SonucMesaji durum={durum} />
      <GonderDugmesi bekliyor={bekliyor} metin="Başvur" />
    </form>
  );
}
