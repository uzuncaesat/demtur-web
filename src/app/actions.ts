"use server";

import { z } from "zod";
import { formuGonder } from "@/lib/eposta";

export type FormDurumu = {
  sonuc: "bos" | "gonderildi" | "ayarsiz" | "hata" | "gecersiz";
  hatalar?: Record<string, string>;
  /** React form gönderimden sonra alanları sıfırlar; hata durumunda girilenleri geri doldurmak için */
  degerler?: Record<string, string>;
};

const degerleri = (f: FormData) =>
  Object.fromEntries(Array.from(f.entries()).filter(([k, v]) => typeof v === "string" && k !== "web" && !k.startsWith("$")).map(([k, v]) => [k, String(v)]));

const telefon = z
  .string()
  .trim()
  .transform((s) => s.replace(/[^\d+]/g, ""))
  .refine((s) => s.replace(/\D/g, "").length >= 10, "Telefon numarasını alan koduyla yazın.");
const kvkk = z.literal("on", { error: "Devam etmek için aydınlatma metnini onaylayın." });

const teklifSemasi = z.object({
  firma: z.string().trim().min(2, "Firma adını yazın."),
  yetkili: z.string().trim().min(3, "Adınızı ve soyadınızı yazın."),
  telefon,
  eposta: z.union([z.literal(""), z.string().trim().email("Geçerli bir e-posta adresi yazın.")]),
  kisi: z.string().trim().max(10).optional(),
  vardiya: z.string().max(40).optional(),
  bolge: z.string().trim().max(1500).optional(),
  kvkk,
});

const basvuruSemasi = z.object({
  ad: z.string().trim().min(3, "Adınızı ve soyadınızı yazın."),
  telefon,
  ehliyet: z.string().max(10),
  src: z.string().max(20),
  deneyim: z.string().trim().max(3).optional(),
  ilce: z.string().trim().max(60).optional(),
  kvkk,
});

function hatalariTopla(e: z.ZodError): Record<string, string> {
  const h: Record<string, string> = {};
  for (const i of e.issues) {
    const alan = String(i.path[0] ?? "genel");
    h[alan] ??= i.message;
  }
  return h;
}

/** Botlar gizli "web" alanını doldurur; doldurulmuşsa hiçbir şey göndermeden başarılı gibi dön */
const botMu = (f: FormData) => String(f.get("web") ?? "").length > 0;

export async function teklifGonder(_: FormDurumu, f: FormData): Promise<FormDurumu> {
  if (botMu(f)) return { sonuc: "gonderildi" };
  const v = teklifSemasi.safeParse(Object.fromEntries(f));
  if (!v.success) return { sonuc: "gecersiz", hatalar: hatalariTopla(v.error), degerler: degerleri(f) };
  const d = v.data;
  const s = await formuGonder(
    `Güzergah teklifi talebi: ${d.firma}`,
    [
      ["Firma", d.firma],
      ["Yetkili", d.yetkili],
      ["Telefon", d.telefon],
      ["E-posta", d.eposta],
      ["Personel sayısı", d.kisi ?? ""],
      ["Vardiya düzeni", d.vardiya ?? ""],
      ["Fabrika ve güzergah bölgeleri", d.bolge ?? ""],
    ],
    d.eposta || undefined
  );
  return { sonuc: s.durum, degerler: s.durum === "gonderildi" ? undefined : degerleri(f) };
}

export async function basvuruGonder(_: FormDurumu, f: FormData): Promise<FormDurumu> {
  if (botMu(f)) return { sonuc: "gonderildi" };
  const v = basvuruSemasi.safeParse(Object.fromEntries(f));
  if (!v.success) return { sonuc: "gecersiz", hatalar: hatalariTopla(v.error), degerler: degerleri(f) };
  const d = v.data;
  const s = await formuGonder(`Şoför başvurusu: ${d.ad}`, [
    ["Ad soyad", d.ad],
    ["Telefon", d.telefon],
    ["Ehliyet sınıfı", d.ehliyet],
    ["SRC belgesi", d.src],
    ["Deneyim (yıl)", d.deneyim ?? ""],
    ["Oturduğu ilçe", d.ilce ?? ""],
  ]);
  return { sonuc: s.durum, degerler: s.durum === "gonderildi" ? undefined : degerleri(f) };
}
