import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Reveal } from "./reveal";
import { WhatsAppIkon, whatsappLink } from "./whatsapp-button";
import { site } from "@/lib/site";

export function CtaBand({
  baslik = "Güzergahınızı anlatın, aynı gün teklif gönderelim.",
  aciklama = "Kişi sayısı, saatler ve adres yeterli. İsterseniz telefonla ya da WhatsApp'tan da ulaşabilirsiniz.",
}: { baslik?: string; aciklama?: string }) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-sayfa px-5 sm:px-8">
        <Reveal className="relative overflow-hidden rounded-3xl bg-lacivert px-7 py-12 text-white sm:px-12 sm:py-14">
          <div aria-hidden="true" className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[28px] border-turuncu/20" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex max-w-2xl flex-col gap-3">
              <h2 className="text-[28px] font-extrabold leading-tight sm:text-[36px]">{baslik}</h2>
              <p className="text-[17px] text-white/70">{aciklama}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <Link href="/iletisim#teklif" className="inline-flex items-center justify-center gap-2 rounded-lg bg-turuncu px-6 py-4 text-[16px] font-extrabold text-lacivert-koyu hover:bg-[#f59b45]">
                Teklif Al <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white/25 px-5 py-3.5 text-[16px] font-bold hover:border-white/60">
                <WhatsAppIkon className="h-5 w-5" /> WhatsApp
              </a>
              <a href={`tel:${site.telefonHref}`} className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white/25 px-5 py-3.5 text-[16px] font-bold hover:border-white/60">
                <Phone className="h-5 w-5" aria-hidden="true" /> Arayın
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
