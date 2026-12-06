import { PageHero } from "@/components/page-hero";
import { Kapsayici, SectionHead } from "@/components/section-head";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { Ikon } from "@/components/ikon";
import { Gallery, VehicleSilhouette } from "@/components/vehicle";
import { donanim, filo } from "@/lib/site";
import { sayfaMeta } from "@/lib/seo";

export const metadata = sayfaMeta({
  baslik: "Filomuz",
  aciklama: "Minibüs, midibüs, otobüs ve VIP araçlardan oluşan filomuz; kapasiteler, konfor ve güvenlik donanımı.",
  yol: "/filomuz",
});

export default function Filomuz() {
  const toplam = filo.reduce((t, a) => t + a.adet, 0);
  return (
    <>
      <PageHero
        yol="Filomuz"
        ust="Filomuz"
        baslik="Her güzergaha doluluğuna uygun araç"
        aciklama={`${toplam} araçlık filomuzda 8 kişilik VIP araçtan 46 kişilik otobüse kadar her ihtiyaca uygun seçenek var. Boş koltuk için ödeme yapmazsınız.`}
      />

      <section className="bg-white py-20 sm:py-24">
        <Kapsayici className="flex flex-col gap-12">
          <SectionHead ust="Araç tipleri" baslik="Kapasiteler" aciklama="Görseller araçların gerçek boylarıyla orantılıdır." />
          <ul className="grid gap-5 md:grid-cols-2">
            {filo.map((a, i) => (
              <Reveal as="li" key={a.tip} gecikme={(i % 2) * 0.08} className="flex flex-col gap-6 rounded-2xl border border-cizgi bg-white p-7 transition-shadow hover:shadow-[0_24px_48px_-32px_rgba(13,40,71,0.5)]">
                <div className="flex h-32 items-end rounded-xl bg-zemin px-5 pb-4">
                  <VehicleSilhouette boy={a.boy} className="h-auto" />
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-[22px] font-bold text-lacivert">{a.ad}</h3>
                  <span className="rakam rounded-full bg-turuncu-acik px-3 py-1 text-[14px] font-bold text-turuncu-koyu">{a.kapasite} kişi</span>
                </div>
                <p className="-mt-3 text-[15.5px] leading-relaxed text-soluk">{a.aciklama}</p>
                <p className="border-t border-cizgi pt-4 text-[14.5px] text-soluk">
                  Filomuzda <strong className="rakam text-lacivert">{a.adet}</strong> adet
                </p>
              </Reveal>
            ))}
          </ul>
        </Kapsayici>
      </section>

      <section className="bg-zemin py-20 sm:py-24">
        <Kapsayici className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead ust="Donanım" baslik="Konfor ve güvenlik her araçta" aciklama="Araçlarımızın tamamı aşağıdaki güvenlik donanımına sahiptir; konfor donanımı araç tipine göre değişir." />
          <div className="grid gap-5 sm:grid-cols-2">
            {([["Güvenlik", donanim.guvenlik], ["Konfor", donanim.konfor]] as const).map(([baslik, liste], i) => (
              <Reveal key={baslik} gecikme={i * 0.08} className="rounded-2xl bg-white p-7 ring-1 ring-cizgi">
                <h3 className="text-[19px] font-bold text-lacivert">{baslik}</h3>
                <ul className="mt-4 flex flex-col gap-3.5">
                  {liste.map((d) => (
                    <li key={d.ad} className="flex items-center gap-3 text-[15.5px] text-metin">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-lacivert-acik text-lacivert">
                        <Ikon ad={d.ikon} className="h-5 w-5" />
                      </span>
                      {d.ad}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Kapsayici>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Kapsayici className="flex flex-col gap-12">
          <SectionHead ust="Galeri" baslik="Araçlarımızdan kareler" />
          <Gallery />
        </Kapsayici>
      </section>

      <CtaBand baslik="Güzergahınıza hangi araç uygun, birlikte bakalım." />
    </>
  );
}
