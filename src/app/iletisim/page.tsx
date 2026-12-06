import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Kapsayici } from "@/components/section-head";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { WhatsAppIkon, whatsappLink } from "@/components/whatsapp-button";
import { site } from "@/lib/site";
import { sayfaMeta } from "@/lib/seo";

export const metadata = sayfaMeta({
  baslik: "İletişim ve Teklif",
  aciklama: `Servis teklifi almak için formu doldurun ya da bize telefonla, WhatsApp'tan veya e-postayla ulaşın. ${site.adres}`,
  yol: "/iletisim",
});

export default function Iletisim() {
  const kanallar = [
    { ikon: <Phone className="h-5 w-5" />, ad: "Telefon", deger: site.telefon, href: `tel:${site.telefonHref}` },
    { ikon: <WhatsAppIkon className="h-5 w-5" />, ad: "WhatsApp", deger: "Hemen yazın", href: whatsappLink(), dis: true },
    { ikon: <Mail className="h-5 w-5" />, ad: "E-posta", deger: site.eposta, href: `mailto:${site.eposta}` },
  ];
  return (
    <>
      <PageHero
        yol="İletişim"
        ust="İletişim"
        baslik="Teklif alın ya da bize ulaşın"
        aciklama="Formu doldurun, aynı iş günü içinde sizi arayalım. Acil durumlar için telefon ve WhatsApp hattımız her zaman açık."
      />

      <section className="bg-zemin py-16 sm:py-20">
        <Kapsayici className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[1fr_1.5fr]">
          <div className="flex flex-col gap-4">
            {kanallar.map((k) => (
              <Reveal key={k.ad}>
                <a
                  href={k.href}
                  {...(k.dis ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-cizgi transition hover:ring-lacivert/30"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-lacivert text-white" aria-hidden="true">{k.ikon}</span>
                  <span className="flex min-w-0 flex-col">
                    <span className="text-[13.5px] font-semibold text-soluk">{k.ad}</span>
                    <span className="rakam truncate text-[17px] font-bold text-lacivert">{k.deger}</span>
                  </span>
                </a>
              </Reveal>
            ))}
            <Reveal className="flex flex-col gap-4 rounded-2xl bg-white p-6 ring-1 ring-cizgi">
              <p className="flex gap-3 text-[15.5px] text-metin">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-turuncu-koyu" aria-hidden="true" />
                {site.adres}
              </p>
              <div className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-turuncu-koyu" aria-hidden="true" />
                <dl className="grid flex-1 grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[15px]">
                  {site.calismaSaatleri.map((c) => (
                    <div key={c.gun} className="contents">
                      <dt className="text-soluk">{c.gun}</dt>
                      <dd className="rakam text-right font-semibold text-metin">{c.saat}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
            <Reveal className="overflow-hidden rounded-2xl ring-1 ring-cizgi">
              <iframe
                title={`${site.ad} konumu, Google Haritalar`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(site.haritaSorgusu)}&output=embed`}
                className="block h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Reveal>
          </div>

          <Reveal gecikme={0.08}>
            <div id="teklif" className="scroll-mt-28 rounded-2xl bg-white p-6 ring-1 ring-cizgi sm:p-9">
              <h2 className="text-[26px] font-extrabold text-lacivert sm:text-[30px]">Teklif / servis talep formu</h2>
              <p className="mb-7 mt-2 text-[16px] text-soluk">Yıldızlı alanlar zorunlu. Ne kadar ayrıntı verirseniz teklif o kadar net olur.</p>
              <ContactForm />
            </div>
          </Reveal>
        </Kapsayici>
      </section>
    </>
  );
}
