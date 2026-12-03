import type { Metadata } from "next";
import { UstBolum, AltBilgi } from "@/components/ust-bolum";
import { Yer } from "@/components/yer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "KVKK aydınlatma metni · Demtur Personel Servis",
};

// Taslak metin: yayından önce Demtur'un hukuk danışmanı tarafından kontrol edilmelidir.
export default function KvkkSayfasi() {
  return (
    <>
      <UstBolum />
      <main className="mx-auto max-w-3xl px-5 py-14 text-[16px] leading-relaxed text-murekkep">
        <h1 className="text-[34px] font-extrabold leading-tight tracking-[-0.02em] text-safak">KVKK aydınlatma metni</h1>
        <p className="mt-3 rounded-lg border border-kehribar-koyu/40 bg-kehribar/15 px-4 py-3 text-[14.5px]">
          Taslak metin. Yayından önce hukuk danışmanınızın kontrolünden geçmelidir.
        </p>
        <div className="mt-8 flex flex-col gap-5 [&_h2]:mt-4 [&_h2]:text-[20px] [&_h2]:font-extrabold [&_h2]:text-safak">
          <p>
            Bu metin, <Yer>{site.unvan}</Yer> (&quot;Demtur&quot;) tarafından, 6698 sayılı Kişisel Verilerin Korunması Kanunu
            uyarınca internet sitemizdeki formlar aracılığıyla toplanan kişisel verilere ilişkin olarak hazırlanmıştır.
          </p>
          <h2>Hangi verileri topluyoruz?</h2>
          <p>Teklif formunda: firma adı, ad soyad, telefon, e-posta, personel sayısı, vardiya ve güzergah bilgileri. Şoför başvuru formunda: ad soyad, telefon, oturulan ilçe, ehliyet sınıfı, SRC belgesi ve deneyim süresi.</p>
          <h2>Hangi amaçla işliyoruz?</h2>
          <p>Teklif talebinize dönüş yapmak, hizmet teklifi hazırlamak ve şoför başvurularını değerlendirmek amacıyla; KVKK m.5/2-c (sözleşmenin kurulması) ve m.5/2-f (meşru menfaat) hukuki sebeplerine dayanarak işliyoruz.</p>
          <h2>Kimlerle paylaşıyoruz?</h2>
          <p>Form içerikleri e-posta altyapısı sağlayıcımız aracılığıyla Demtur&apos;un e-posta adresine iletilir. Bu sağlayıcının sunucuları yurt dışında bulunabilir; aktarım bu kapsamda yapılır. Verileriniz pazarlama amacıyla üçüncü kişilerle paylaşılmaz.</p>
          <h2>Ne kadar süre saklıyoruz?</h2>
          <p>Teklif talepleri sözleşme kurulmazsa 1 yıl, şoför başvuruları değerlendirme sonrası 1 yıl saklanır ve ardından silinir.</p>
          <h2>Haklarınız</h2>
          <p>
            KVKK m.11 kapsamındaki haklarınızı kullanmak için <Yer>{site.eposta}</Yer> adresine ya da <Yer>{site.adres}</Yer> adresine yazılı olarak başvurabilirsiniz.
          </p>
        </div>
      </main>
      <AltBilgi />
    </>
  );
}
