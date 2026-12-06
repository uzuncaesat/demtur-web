"use server";

import { z } from "zod";
import { formuGonder } from "@/lib/eposta";

export type FormDurumu = {
  sonuc: "bos" | "gonderildi" | "ayarsiz" | "hata" | "gecersiz";
  hatalar?: Record<string, string>;
  /** React 19 form gönderiminden sonra alanları sıfırlar; başarısızlıkta girilenleri geri doldurmak için */
  degerler?: Record<string, string>;
};

const teklifSemasi = z.object({
  ad: z.string().trim().min(3, "Adınızı ve soyadınızı yazın.").max(80),
  kurum: z.string().trim().min(2, "Kurum adını yazın.").max(120),
  telefon: z
    .string()
    .trim()
    .refine((s) => s.replace(/\D/g, "").length >= 10, "Telefon numarasını alan koduyla yazın."),
  eposta: z.union([z.literal(""), z.string().trim().email("Geçerli bir e-posta adresi yazın.")]),
  hizmet: z.string().max(60),
  kisi: z.string().trim().max(10),
  guzergah: z.string().trim().max(500),
  mesaj: z.string().trim().max(2000),
  kvkk: z.literal("on", { error: "Devam etmek için aydınlatma metnini onaylayın." }),
});

const degerleri = (f: FormData) =>
  Object.fromEntries(
    Array.from(f.entries())
      .filter(([k, v]) => typeof v === "string" && k !== "web" && k !== "kvkk" && !k.startsWith("$"))
      .map(([k, v]) => [k, String(v)])
  );

export async function teklifGonder(_: FormDurumu, f: FormData): Promise<FormDurumu> {
  // Gizli "web" alanı yalnızca botlar tarafından doldurulur: sessizce başarılı dön
  if (String(f.get("web") ?? "")) return { sonuc: "gonderildi" };

  const ham = Object.fromEntries(f);
  const v = teklifSemasi.safeParse({ hizmet: "", kisi: "", guzergah: "", mesaj: "", eposta: "", ...ham });
  if (!v.success) {
    const hatalar: Record<string, string> = {};
    for (const i of v.error.issues) hatalar[String(i.path[0])] ??= i.message;
    return { sonuc: "gecersiz", hatalar, degerler: degerleri(f) };
  }

  const d = v.data;
  const sonuc = await formuGonder(
    `Servis teklif talebi: ${d.kurum}`,
    [
      ["Ad soyad", d.ad],
      ["Kurum", d.kurum],
      ["Telefon", d.telefon],
      ["E-posta", d.eposta],
      ["Hizmet", d.hizmet],
      ["Kişi sayısı", d.kisi],
      ["Güzergah", d.guzergah],
      ["Mesaj", d.mesaj],
    ],
    d.eposta || undefined
  );
  return { sonuc, degerler: sonuc === "gonderildi" ? undefined : degerleri(f) };
}
