import { Resend } from "resend";

/*
  Form e-postaları Resend ile gönderilir. Vercel > Project > Settings > Environment Variables:
    RESEND_API_KEY  — resend.com hesabından alınan anahtar
    FORM_ALICI      — taleplerin düşeceği adres (ör. teklif@alanadiniz.com.tr)
    FORM_GONDEREN   — alan adı Resend'de doğrulandıktan sonra, ör. "HollyDem Tur Web <web@alanadiniz.com.tr>"
  TODO: Bu değerler tanımlanana kadar form hiçbir şey göndermez ve kullanıcıya
        "önizleme" mesajıyla birlikte WhatsApp / telefon alternatifini gösterir.
*/

export type GonderimSonucu = "gonderildi" | "ayarsiz" | "hata";

const kacir = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function formuGonder(konu: string, alanlar: [string, string][], yanitAdresi?: string): Promise<GonderimSonucu> {
  const anahtar = process.env.RESEND_API_KEY;
  const alici = process.env.FORM_ALICI;
  if (!anahtar || !alici) return "ayarsiz";

  const html = `<h2 style="font-family:sans-serif;color:#0b3d45">${kacir(konu)}</h2>
<table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${alanlar
    .map(([a, d]) => `<tr><td style="padding:6px 16px 6px 0;color:#566476;vertical-align:top">${kacir(a)}</td><td style="padding:6px 0;white-space:pre-wrap">${kacir(d || "—")}</td></tr>`)
    .join("")}</table>`;

  try {
    const { error } = await new Resend(anahtar).emails.send({
      from: process.env.FORM_GONDEREN || "HollyDem Tur Web <onboarding@resend.dev>",
      to: alici,
      subject: konu,
      html,
      replyTo: yanitAdresi || undefined,
    });
    if (error) {
      console.error("Form e-postası gönderilemedi:", error);
      return "hata";
    }
    return "gonderildi";
  } catch (e) {
    console.error("Form e-postası gönderilemedi:", e);
    return "hata";
  }
}
