import { Resend } from "resend";

export type GonderimSonucu = { durum: "gonderildi" | "ayarsiz" | "hata" };

/**
 * Form içeriğini Demtur'un e-posta adresine gönderir.
 * RESEND_API_KEY ve FORM_ALICI tanımlı değilse hiçbir şey göndermez ve "ayarsiz" döner (önizleme).
 */
export async function formuGonder(konu: string, alanlar: [string, string][], yanitAdresi?: string): Promise<GonderimSonucu> {
  const anahtar = process.env.RESEND_API_KEY;
  const alici = process.env.FORM_ALICI;
  if (!anahtar || !alici) return { durum: "ayarsiz" };
  const kacir = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  const html = `<h2 style="font-family:sans-serif">${kacir(konu)}</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${alanlar
    .map(([a, d]) => `<tr><td style="padding:4px 12px 4px 0;color:#55636f">${kacir(a)}</td><td style="padding:4px 0">${kacir(d || "—")}</td></tr>`)
    .join("")}</table>`;
  try {
    const { error } = await new Resend(anahtar).emails.send({
      from: process.env.FORM_GONDEREN || "Demtur Web <onboarding@resend.dev>",
      to: alici,
      subject: konu,
      html,
      replyTo: yanitAdresi || undefined,
    });
    if (error) {
      console.error("Form e-postası gönderilemedi:", error);
      return { durum: "hata" };
    }
    return { durum: "gonderildi" };
  } catch (e) {
    console.error("Form e-postası gönderilemedi:", e);
    return { durum: "hata" };
  }
}
