import { Compass, Target } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Kapsayici, SectionHead } from "@/components/section-head";
import { StatCounter } from "@/components/stat-counter";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { ekip, rakamlar, site, tarihce } from "@/lib/site";
import { sayfaMeta } from "@/lib/seo";

export const metadata = sayfaMeta({
  baslik: "Hakkımızda",
  aciklama: `${site.kurulusYili}'dan bu yana ${site.sehir}'de personel ve öğrenci taşımacılığı. Demtur'un hikayesi, misyonu, vizyonu ve ekibi.`,
  yol: "/hakkimizda",
});

const DEGERLER = [
  { ad: "Dakiklik", metin: "Bir vardiyanın ya da dersin başlangıcı bizim için sözleşmenin kendisidir." },
  { ad: "Şeffaflık", metin: "Sefer, fiyat ve olay kayıtlarını kurumumuzla açıkça paylaşırız." },
  { ad: "Sorumluluk", metin: "Taşıdığımız her yolcuyu kendi ailemizden biri gibi görürüz." },
];

export default function Hakkimizda() {
  return (
    <>
      <PageHero
        yol="Hakkımızda"
        ust="Hakkımızda"
        baslik={`${new Date().getFullYear() - site.kurulusYili} yıldır her sabah yoldayız`}
        aciklama={`${site.kurulusYili}'da ${site.ilce}'de birkaç araçla başlayan yolculuğumuz bugün ${site.sehir}'nin pek çok fabrikasına ve okuluna uzanıyor.`}
      />

      {/* Hikaye */}
      <section className="bg-white py-20 sm:py-24">
        <Kapsayici className="grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <SectionHead ust="Hikayemiz" baslik="Küçük bir filodan kurumsal bir servis firmasına" />
            <Reveal className="flex flex-col gap-4 text-[17px] leading-relaxed text-soluk">
              <p>
                Demtur, {site.ilce}&apos;deki fabrikaların personel servisi ihtiyacını karşılamak için kuruldu. İlk günden beri
                tek bir ilkemiz var: servis, vardiya başlamadan kapıda olmalı.
              </p>
              <p>
                Yıllar içinde filomuzu büyüttük, okul servisi, VIP transfer ve kurumsal kiralama hizmetlerini ekledik. Tüm
                araçlarımızı GPS takip sistemine bağladık; belge ve bakım takibini dijitale taşıdık.
              </p>
              <p>
                Bugün kendi araçlarımız ve çözüm ortaklarımızla her gün binlerce kişiyi işine ve okuluna taşıyoruz. Büyürken
                ilk günkü ilkemizden vazgeçmedik.
              </p>
            </Reveal>
          </div>
          <Reveal gecikme={0.1}>
            <ol className="relative flex flex-col gap-7 border-l-2 border-dashed border-turuncu/60 pl-8">
              {tarihce.map((t) => (
                <li key={t.yil} className="relative">
                  <span aria-hidden="true" className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-4 border-white bg-lacivert shadow-[0_0_0_2px_#f28c28]" />
                  <p className="rakam font-baslik text-[22px] font-extrabold text-lacivert">{t.yil}</p>
                  <p className="mt-1 text-[16px] text-soluk">{t.metin}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </Kapsayici>
      </section>

      {/* Misyon / vizyon */}
      <section className="bg-zemin py-20 sm:py-24">
        <Kapsayici className="grid gap-6 md:grid-cols-2">
          {[
            { ikon: Target, ad: "Misyonumuz", metin: "Kurumların personelini ve öğrencilerini güvenli, dakik ve konforlu biçimde taşımak; bunu ölçülebilir ve şeffaf bir hizmetle yapmak." },
            { ikon: Compass, ad: "Vizyonumuz", metin: `${site.sehir} ve çevresinde güvenlik ve dakiklikte ilk akla gelen servis firması olmak; teknolojiyi sahadaki her araca taşımak.` },
          ].map(({ ikon: I, ad, metin }, i) => (
            <Reveal key={ad} gecikme={i * 0.08} className="flex flex-col gap-4 rounded-2xl bg-white p-8 ring-1 ring-cizgi">
              <I className="h-9 w-9 text-turuncu-koyu" strokeWidth={1.8} aria-hidden="true" />
              <h2 className="text-[26px] font-extrabold text-lacivert">{ad}</h2>
              <p className="text-[17px] leading-relaxed text-soluk">{metin}</p>
            </Reveal>
          ))}
          <Reveal className="grid gap-6 rounded-2xl bg-lacivert p-8 text-white md:col-span-2 md:grid-cols-3">
            {DEGERLER.map((d) => (
              <div key={d.ad} className="flex flex-col gap-2">
                <h3 className="text-[20px] font-bold text-turuncu">{d.ad}</h3>
                <p className="text-[15.5px] leading-relaxed text-white/75">{d.metin}</p>
              </div>
            ))}
          </Reveal>
        </Kapsayici>
      </section>

      {/* Kapasite ve ekip */}
      <section className="bg-white py-20 sm:py-24">
        <Kapsayici className="flex flex-col gap-14">
          <SectionHead ust="Kapasite ve ekip" baslik="Arkasında güçlü bir ekip olan bir filo" />
          <div className="grid grid-cols-2 gap-y-10 border-y border-cizgi py-10 lg:grid-cols-4">
            {rakamlar.map((r, i) => (
              <div key={r.etiket} className={`px-2 sm:px-6 ${i % 2 ? "border-l border-cizgi" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
                <StatCounter {...r} />
              </div>
            ))}
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ekip.map((e, i) => (
              <Reveal as="li" key={e.rol} gecikme={i * 0.06} className="flex flex-col gap-2 rounded-2xl border border-cizgi p-6">
                <span className="rakam font-baslik text-[32px] font-extrabold text-turuncu-koyu">{e.sayi}</span>
                <h3 className="text-[18px] font-bold text-lacivert">{e.rol}</h3>
                <p className="text-[15px] text-soluk">{e.metin}</p>
              </Reveal>
            ))}
          </ul>
        </Kapsayici>
      </section>

      <CtaBand />
    </>
  );
}
