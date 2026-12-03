import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, FileCheck2, LifeBuoy, PhoneCall } from "lucide-react";
import { UstBolum, AltBilgi } from "@/components/ust-bolum";
import { KalkisTablosu } from "@/components/kalkis-tablosu";
import { AracSilueti, FILO } from "@/components/arac-silueti";
import { Yer } from "@/components/yer";
import { site } from "@/lib/site";

const HIZMETLER = [
  { ad: "Personel servisi", metin: "Tek, iki ya da üç vardiya; güzergahlar personelin adresine ve vardiya saatine göre planlanır." },
  { ad: "Öğrenci servisi", metin: "Okullar için rehber personelli, veliyle iletişimi kolay, düzenli servis." },
  { ad: "Kurumsal transfer", metin: "Fuar, toplantı, havalimanı ve etkinlik transferleri; tek seferlik ya da dönemlik." },
  { ad: "Tur ve gezi", metin: "Personel gezileri, şirket pikniği, okul gezisi ve hafta sonu turları." },
];

const NEDEN = [
  {
    ikon: CalendarCheck,
    ad: "Onaylı puantaj",
    metin: "Her sefer sisteme işlenir. Ay sonunda insan kaynakları ekibiniz seferleri kendi portalından görür, onaylar ya da itiraz eder.",
  },
  {
    ikon: FileCheck2,
    ad: "Belgesi takipli araçlar",
    metin: "Muayene, sigorta, koltuk sigortası ve çalışma ruhsatı süreleri takip edilir; süresi geçen araç güzergaha çıkmaz.",
  },
  { ikon: LifeBuoy, ad: "Yedek araç planı", metin: "Arıza ya da izin durumunda yedek araç ve şoför hazır; vardiya aksamaz." },
  { ikon: PhoneCall, ad: "Tek muhatap", metin: "Güzergah değişikliği, ek sefer ya da mesai talebi için tek telefon yeter." },
];

const SUREC = [
  { ad: "Güzergah analizi", metin: "Personel adreslerini ve vardiya saatlerini alır, durakları ve güzergahları çıkarırız." },
  { ad: "Teklif", metin: "Güzergah ve araç bazında net fiyat. Sözleşmede yazmayan kalem çıkmaz." },
  { ad: "Deneme haftası", metin: "İlk hafta varış saatlerini birlikte izler, gerekirse durakları düzeltiriz." },
  { ad: "Düzenli hizmet", metin: "Her ay sefer listesi portalınızda; faturanız onayladığınız puantaja göre." },
];

export default function AnaSayfa() {
  return (
    <>
      <UstBolum />
      <main>
        {/* Açılış: kalkış tablosu */}
        <section className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-5 pb-16 pt-14 lg:grid-cols-[1fr_1.1fr] lg:pt-20">
          <div className="flex flex-col gap-6">
            <h1 className="text-[40px] font-extrabold leading-[1.04] tracking-[-0.02em] text-safak sm:text-[54px]">
              Vardiya başlamadan servis kapıda.
            </h1>
            <p className="max-w-[34em] text-[18px] leading-relaxed text-ikincil">
              Fabrikanızın personelini her vardiyada aynı saatte, belgeleri takipli araçlar ve deneyimli şoförlerle taşıyoruz.
              Seferler kayıt altında; ay sonunda puantajı siz onaylarsınız.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/teklif" className="rounded-lg bg-safak px-5 py-3.5 text-[16px] font-extrabold text-white hover:bg-gece">
                Güzergah teklifi alın
              </Link>
              <Link href="/kariyer" className="rounded-lg border-2 border-safak/20 px-5 py-3 text-[16px] font-semibold text-safak hover:border-safak/50">
                Şoför olarak başvurun
              </Link>
            </div>
            <dl className="mt-2 grid max-w-md grid-cols-3 gap-4 border-t border-cizgi pt-5 text-[14px] text-ikincil">
              <div><dt>Sektörde</dt><dd className="text-[22px] font-extrabold text-safak"><Yer>{site.sayilar.yil}</Yer> yıl</dd></div>
              <div><dt>Filomuz</dt><dd className="text-[22px] font-extrabold text-safak"><Yer>{site.sayilar.arac}</Yer> araç</dd></div>
              <div><dt>Her gün</dt><dd className="text-[22px] font-extrabold text-safak"><Yer>{site.sayilar.fabrika}</Yer> fabrika</dd></div>
            </dl>
          </div>
          <KalkisTablosu />
        </section>

        {/* Hizmetler: güzergah hattı üzerindeki duraklar */}
        <section id="hizmetler" className="scroll-mt-32 border-y border-cizgi bg-kagit">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <h2 className="max-w-xl text-[30px] font-extrabold leading-tight tracking-[-0.015em] text-safak sm:text-[36px]">
              Taşıma ihtiyacınızın tamamı tek firmada
            </h2>
            <ol className="relative mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              <span aria-hidden="true" className="absolute left-[11px] top-3 hidden h-[3px] w-[calc(100%-22px)] bg-[repeating-linear-gradient(90deg,#f2a93b_0_10px,transparent_10px_18px)] lg:block" />
              <span aria-hidden="true" className="absolute bottom-3 left-[11px] top-3 w-[3px] bg-[repeating-linear-gradient(180deg,#f2a93b_0_10px,transparent_10px_18px)] sm:hidden" />
              {HIZMETLER.map((h) => (
                <li key={h.ad} className="relative flex gap-4 lg:flex-col">
                  <span className="relative z-10 mt-0.5 h-[25px] w-[25px] shrink-0 rounded-full border-[5px] border-safak bg-kehribar" />
                  <div className="flex flex-col gap-2">
                    <h3 className="text-[19px] font-extrabold text-safak">{h.ad}</h3>
                    <p className="text-[15.5px] leading-relaxed text-ikincil">{h.metin}</p>
                    {h.ad === "Tur ve gezi" ? (
                      <span className="text-[14px] font-semibold text-kehribar-koyu">Tur sitemiz yakında</span>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Neden Demtur: fabrika portalı */}
        <section id="neden" className="scroll-mt-32 bg-safak text-white">
          <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-5 py-20 lg:grid-cols-[1fr_1.15fr]">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <h2 className="text-[30px] font-extrabold leading-tight tracking-[-0.015em] sm:text-[36px]">
                  Ay sonunda tartışma değil, onaylı sefer listesi
                </h2>
                <p className="max-w-[36em] text-[17px] leading-relaxed text-white/70">
                  Servis hizmetini dijital puantaj sistemiyle yönetiyoruz. Faturadaki her sefer, sizin de gördüğünüz bir kayda dayanır.
                </p>
              </div>
              <ul className="grid gap-6 sm:grid-cols-2">
                {NEDEN.map(({ ikon: Ikon, ad, metin }) => (
                  <li key={ad} className="flex flex-col gap-2">
                    <Ikon className="h-6 w-6 text-kehribar" aria-hidden="true" />
                    <h3 className="text-[17px] font-extrabold">{ad}</h3>
                    <p className="text-[15px] leading-relaxed text-white/65">{metin}</p>
                  </li>
                ))}
              </ul>
            </div>
            <figure className="m-0">
              <div className="overflow-hidden rounded-xl bg-gece ring-1 ring-white/15 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
                <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="ml-3 text-[12px] text-white/45">Fabrika portalı</span>
                </div>
                <Image
                  src="/ekran/fabrika-portali.jpg"
                  alt="Fabrika portalında aylık puantaj: güzergah, sefer sayısı ve tutar, onay ve itiraz düğmeleri"
                  width={2000}
                  height={1125}
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-[13px] text-white/50">
                Fabrika portalı örnek ekranı; rakamlar örnektir. Giriş bilgileri sözleşmeyle birlikte verilir.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Filo */}
        <section id="filo" className="scroll-mt-32">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <div className="flex flex-col gap-3">
              <h2 className="text-[30px] font-extrabold leading-tight tracking-[-0.015em] text-safak sm:text-[36px]">
                Personel sayınıza göre araç
              </h2>
              <p className="max-w-[38em] text-[17px] text-ikincil">
                Her güzergaha doluluğuna uygun araç verilir; boş koltuk için para ödemezsiniz.
              </p>
            </div>
            <div className="mt-12 flex flex-col gap-10">
              {FILO.map((a) => (
                <div key={a.tip} className="grid items-end gap-4 border-b border-cizgi pb-8 md:grid-cols-[minmax(0,480px)_1fr] md:gap-10">
                  <AracSilueti tip={a.tip} className="h-auto" />
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-baseline gap-3">
                      <h3 className="text-[22px] font-extrabold text-safak">{a.ad}</h3>
                      <span className="rakam text-[17px] font-semibold text-kehribar-koyu">{a.kapasite} kişi</span>
                      <span className="rakam text-[14px] text-ikincil">{a.boy}</span>
                    </div>
                    <p className="text-[15.5px] text-ikincil">{a.aciklama}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Süreç: gerçek bir sıra olduğu için numaralı */}
        <section id="surec" className="scroll-mt-32 border-y border-cizgi bg-kagit">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <h2 className="text-[30px] font-extrabold leading-tight tracking-[-0.015em] text-safak sm:text-[36px]">
              Dört adımda servisiniz yolda
            </h2>
            <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {SUREC.map((s, i) => (
                <li key={s.ad} className="flex flex-col gap-3 border-t-[3px] border-safak pt-5">
                  <span className="rakam text-[15px] font-extrabold text-kehribar-koyu">{i + 1}. adım</span>
                  <h3 className="text-[19px] font-extrabold text-safak">{s.ad}</h3>
                  <p className="text-[15.5px] leading-relaxed text-ikincil">{s.metin}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Referanslar */}
        <section className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-[22px] font-extrabold text-safak">Hizmet verdiğimiz kurumlar</h2>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="flex h-20 items-center justify-center rounded-lg border border-dashed border-cizgi text-[13px] text-ikincil">
                <Yer>[Referans logosu]</Yer>
              </div>
            ))}
          </div>
        </section>

        {/* Teklif çağrısı */}
        <section className="bg-kehribar">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 md:flex-row md:items-center">
            <div className="flex flex-col gap-2">
              <h2 className="text-[28px] font-extrabold leading-tight text-safak sm:text-[34px]">Güzergahınızı yazın, aynı gün dönelim.</h2>
              <p className="text-[16px] text-safak/80">Personel sayısı, vardiya saatleri ve fabrika adresi yeterli.</p>
            </div>
            <Link href="/teklif" className="shrink-0 rounded-lg bg-safak px-6 py-4 text-[16px] font-extrabold text-white hover:bg-gece">
              Teklif formunu doldurun
            </Link>
          </div>
        </section>
      </main>
      <AltBilgi />
    </>
  );
}
