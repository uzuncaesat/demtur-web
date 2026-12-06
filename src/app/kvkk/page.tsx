import { PageHero } from "@/components/page-hero";
import { Kapsayici } from "@/components/section-head";
import { site } from "@/lib/site";
import { sayfaMeta } from "@/lib/seo";

export const metadata = sayfaMeta({
  baslik: "KVKK Aydınlatma Metni",
  aciklama: "İnternet sitemizdeki formlar aracılığıyla toplanan kişisel verilere ilişkin aydınlatma metni.",
  yol: "/kvkk",
});

// TASLAK: Yayından önce Demtur'un hukuk danışmanı tarafından kontrol edilmelidir.
export default function Kvkk() {
  return (
    <>
      <PageHero yol="KVKK" ust="Yasal" baslik="KVKK Aydınlatma Metni" aciklama="6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında bilgilendirme." />
      <section className="bg-white py-16">
        <Kapsayici className="max-w-3xl">
          <div className="flex flex-col gap-5 text-[16.5px] leading-relaxed text-metin [&_h2]:mt-5 [&_h2]:text-[22px] [&_h2]:font-extrabold [&_h2]:text-lacivert">
            <p className="rounded-lg bg-turuncu-acik px-4 py-3 text-[14.5px] font-semibold text-turuncu-koyu">
              Taslak metin. Yayından önce hukuk danışmanınızın kontrolünden geçmelidir.
            </p>
            <p>
              Bu metin, veri sorumlusu sıfatıyla {site.unvan} (&quot;{site.ad}&quot;) tarafından, internet sitemizdeki formlar
              aracılığıyla toplanan kişisel verilerinize ilişkin olarak hazırlanmıştır.
            </p>
            <h2>İşlenen kişisel veriler</h2>
            <p>Teklif formunda: ad soyad, kurum adı, telefon, e-posta, talep edilen hizmet, kişi sayısı, güzergah bilgisi ve mesaj içeriği.</p>
            <h2>İşleme amaçları ve hukuki sebep</h2>
            <p>Talebinize dönüş yapmak ve hizmet teklifi hazırlamak amacıyla; KVKK m.5/2-c (sözleşmenin kurulması) ve m.5/2-f (meşru menfaat) hukuki sebeplerine dayanarak işlenir.</p>
            <h2>Aktarım</h2>
            <p>Form içerikleri, e-posta altyapısı hizmet sağlayıcımız aracılığıyla şirketimizin e-posta adresine iletilir. Bu sağlayıcının sunucuları yurt dışında bulunabilir. Verileriniz pazarlama amacıyla üçüncü kişilerle paylaşılmaz.</p>
            <h2>Saklama süresi</h2>
            <p>Teklif talepleri, sözleşme kurulmaması hâlinde 1 yıl saklanır ve ardından silinir.</p>
            <h2>Haklarınız</h2>
            <p>KVKK m.11 kapsamındaki haklarınızı kullanmak için {site.eposta} adresine e-posta göndererek ya da {site.adres} adresine yazılı olarak başvurabilirsiniz.</p>
          </div>
        </Kapsayici>
      </section>
    </>
  );
}
