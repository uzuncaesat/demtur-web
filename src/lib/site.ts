/*
  Sitedeki TÜM metin, iletişim ve hizmet verisi bu dosyada.
  Firmadan bilgiler geldikçe yalnızca burayı düzenleyin.

  ÖNEMLİ: Aşağıdaki iletişim bilgileri, rakamlar, referanslar ve müşteri görüşleri ÖRNEKTİR.
  Gerçek bilgiler girilince `ornekIcerik` değerini false yapın; o zamana kadar arama motorları
  siteyi dizine eklemez (robots + noindex). Örnek müşteri görüşleri gerçekleriyle değiştirilmelidir.
*/

export const site = {
  ornekIcerik: true,

  ad: "HollyDem Tur",
  tamAd: "HollyDem Tur Personel ve Öğrenci Taşımacılığı",
  unvan: "Demtur Turizm Taşımacılık Ltd. Şti.", // ÖRNEK: faturadaki gerçek unvanla değiştirin
  url: "https://www.demtur.com.tr", // ÖRNEK: alan adı kesinleşince değiştirin
  aciklama:
    "Kocaeli'de fabrikalar ve okullar için personel ve öğrenci servisi. Sigortalı araçlar, GPS ile canlı takip ve SRC belgeli deneyimli şoförler.",

  sehir: "Kocaeli",
  ilce: "Gebze",
  adres: "Örnek Mah. Servis Cad. No: 1, 41400 Gebze / Kocaeli",
  haritaSorgusu: "Gebze, Kocaeli",
  telefon: "0 (262) 000 00 00",
  telefonHref: "+902620000000",
  whatsapp: "905000000000", // ülke koduyla, boşluksuz
  eposta: "info@demtur.com.tr",
  calismaSaatleri: [
    { gun: "Hafta içi", saat: "08:00 – 18:00" },
    { gun: "Cumartesi", saat: "09:00 – 14:00" },
    { gun: "Operasyon hattı", saat: "7/24" },
  ],
  kurulusYili: 2010,
  belgeNo: "TÜRSAB Belge No: 0000",
  // Rotapia fabrika ve tedarikçi portalı (üst şeritteki giriş butonları)
  portalGiris: "https://rotapia-demtur.vercel.app/login",
  /**
   * Açılışta sırayla değişen fotoğraflar. Dosyaları public/hero/ altına koyup yollarını yazın,
   * ör. ["/hero/filo-1.jpg", "/hero/filo-2.jpg"]. Boşken geçici zemin gösterilir.
   * İdeal fotoğraf: yatay, en az 2400 px genişlik, araçlar yan yana dizili, sol alt köşe sade (başlık oraya biner).
   */
  heroFotolar: ["/hero/otobus-orta.jpg"] as string[], // dikey (556x1280, otobüs ortada): Instagram reels karesi, ön camdaki yolcular bulanıklaştırıldı
  heroFotoAlt: "HollyDem Tur otobüsü sisli bir sabah otoyolda",
  sosyal: {
    instagram: "",
    linkedin: "",
    facebook: "",
  },
} as const;

export const menu = [
  { href: "/hakkimizda", ad: "Hakkımızda" },
  { href: "/hizmetler", ad: "Hizmetler" },
  { href: "/filomuz", ad: "Filomuz" },
  { href: "/guvenlik", ad: "Güvenlik & Takip" },
  { href: "/referanslar", ad: "Referanslar" },
  { href: "/sss", ad: "SSS" },
  { href: "/iletisim", ad: "İletişim" },
] as const;

/** Rakamlar sayaçla gösterilir; yalnızca sayıyı değiştirin */
export const rakamlar = [
  { deger: new Date().getFullYear() - site.kurulusYili, sonek: " yıl", etiket: "sektör deneyimi" },
  { deger: 60, sonek: "+", etiket: "araçlık filo" },
  { deger: 25, sonek: "", etiket: "kurumsal müşteri" },
  { deger: 4800, sonek: "+", etiket: "günlük yolcu" },
];

export type IkonAdi =
  | "users" | "school" | "car" | "building" | "satellite" | "shield" | "badge" | "clock"
  | "camera" | "wrench" | "phone" | "bell" | "route" | "file" | "snow" | "wifi" | "belt" | "usb";

export const hizmetler = [
  {
    slug: "personel-tasimaciligi",
    ad: "Personel Taşımacılığı",
    ikon: "users",
    kisa: "Vardiya saatlerinize göre planlanan güzergahlar; tek, iki veya üç vardiya.",
    giris:
      "Fabrika, OSB ve plazalar için personel servisini vardiya düzeninize göre kuruyoruz. Personel adreslerinden durakları çıkarıyor, en kısa güzergahı planlıyor, her vardiyada aynı saatte kapıda oluyoruz.",
    maddeler: [
      "Personel adreslerine göre durak ve güzergah planlaması",
      "Vardiya değişimlerine uygun sefer saatleri",
      "Doluluğa göre minibüs, midibüs veya otobüs",
      "Arıza ve izin durumunda yedek araç ve şoför",
      "Aylık sefer raporu ve şeffaf faturalama",
    ],
    kimler: ["Fabrikalar ve OSB firmaları", "Lojistik ve depo merkezleri", "Hastaneler", "Plaza ve ofisler"],
  },
  {
    slug: "ogrenci-servisi",
    ad: "Öğrenci / Okul Servisi",
    ikon: "school",
    kisa: "Rehber personelli, yönetmeliğe uygun okul servisi; veliyle sürekli iletişim.",
    giris:
      "Okul Servis Araçları Hizmet Yönetmeliği'ne uygun araçlarla, her araçta rehber personelle öğrenci taşıyoruz. Veliler servisin nerede olduğunu bilir, öğrenci okula ve eve güvenle ulaşır.",
    maddeler: [
      "Her araçta rehber personel",
      "Okul servisi şartlarını taşıyan araçlar ve şoförler",
      "Kapıdan kapıya alma ve bırakma",
      "Velilere gecikme ve varış bilgilendirmesi",
      "Okul idaresiyle düzenli koordinasyon",
    ],
    kimler: ["Özel okullar ve kolejler", "Anaokulları", "Kurs ve etüt merkezleri", "Üniversite kampüsleri"],
  },
  {
    slug: "vip-transfer",
    ad: "VIP Transfer",
    ikon: "car",
    kisa: "Misafir, yönetici ve heyet transferleri; havalimanı, otel ve toplantı noktaları.",
    giris:
      "Yabancı misafirleriniz, yöneticileriniz ve heyetleriniz için konforlu araçlarla, takım elbiseli ve yönlendirme konusunda deneyimli şoförlerle transfer hizmeti veriyoruz.",
    maddeler: [
      "İstanbul ve Sabiha Gökçen havalimanı karşılamaları",
      "Uçuş takibi; rötarda bekleme ücreti yok",
      "VIP minibüs ve binek araç seçenekleri",
      "İsimli karşılama ve bagaj yardımı",
      "Fuar, toplantı ve etkinlik transferleri",
    ],
    kimler: ["Yabancı ortaklar ve misafirler", "Üst düzey yöneticiler", "Fuar ve kongre katılımcıları"],
  },
  {
    slug: "kurumsal-kiralama",
    ad: "Kurumsal Kiralama",
    ikon: "building",
    kisa: "Şoförlü araç kiralama; günlük, aylık veya proje bazlı.",
    giris:
      "Belirli bir süre ya da proje için araç ve şoför ihtiyacınızı karşılıyoruz. Bakım, sigorta, yakıt ve şoför yönetimi bizde; siz yalnızca hizmeti kullanırsınız.",
    maddeler: [
      "Günlük, haftalık, aylık ve yıllık kiralama",
      "Şantiye ve proje sahalarına personel taşıma",
      "Bakım, sigorta ve yedek araç dahil",
      "Tek fatura, tek muhatap",
    ],
    kimler: ["İnşaat ve enerji projeleri", "Geçici iş gücü ihtiyacı olan firmalar", "Etkinlik organizatörleri"],
  },
] as const satisfies readonly {
  slug: string; ad: string; ikon: IkonAdi; kisa: string; giris: string; maddeler: readonly string[]; kimler: readonly string[];
}[];

export const nedenBiz: { ikon: IkonAdi; baslik: string; metin: string }[] = [
  { ikon: "satellite", baslik: "GPS ile canlı takip", metin: "Tüm araçlarımız uydu takip sistemine bağlı. Konum, hız ve güzergah anlık izlenir." },
  { ikon: "shield", baslik: "Tam sigortalı araçlar", metin: "Zorunlu trafik sigortası, kasko ve koltuk ferdi kaza sigortası her araçta eksiksiz." },
  { ikon: "badge", baslik: "Belgeli, deneyimli şoförler", metin: "SRC ve psikoteknik belgeli, adli sicili temiz, düzenli eğitim alan şoför kadrosu." },
  { ikon: "clock", baslik: "Dakiklik", metin: "Sefer saatleri takip edilir; gecikmeler raporlanır ve nedeni çözülür." },
  { ikon: "wrench", baslik: "Planlı bakım", metin: "Araçlar periyodik bakımdan geçer; muayenesi ve evrakı eksik araç yola çıkmaz." },
  { ikon: "phone", baslik: "7/24 operasyon hattı", metin: "Güzergah değişikliği, ek sefer ya da acil durum için her saat ulaşabileceğiniz bir muhatap." },
];

export const adimlar = [
  { baslik: "İhtiyacı dinliyoruz", metin: "Kişi sayısı, vardiya ya da ders saatleri ve adres bilgilerini alıyoruz." },
  { baslik: "Güzergahı planlıyoruz", metin: "Durakları ve en uygun güzergahı çıkarıp araç tipini belirliyoruz." },
  { baslik: "Teklifi sunuyoruz", metin: "Güzergah ve araç bazında net fiyat; sözleşmede olmayan kalem çıkmaz." },
  { baslik: "Servis başlıyor", metin: "İlk haftayı birlikte izliyor, gerekirse durak ve saatleri düzeltiyoruz." },
];

export const filo = [
  { tip: "minibus", ad: "Minibüs", kapasite: "16+1", adet: 18, aciklama: "Kısa güzergahlar, küçük ekipler ve okul servisleri için.", boy: 7 },
  { tip: "midibus", ad: "Midibüs", kapasite: "27+1", adet: 30, aciklama: "Vardiya servislerinin ana aracı; dar sokaklara rahat girer.", boy: 8.5 },
  { tip: "otobus", ad: "Otobüs", kapasite: "46+1", adet: 10, aciklama: "Kalabalık vardiyalar, kampüsler ve geziler için.", boy: 12 },
  { tip: "vip", ad: "VIP Minibüs", kapasite: "8+1 / 13+1", adet: 4, aciklama: "Misafir ve yönetici transferleri için deri koltuklu araçlar.", boy: 6 },
] as const;

export const donanim = {
  guvenlik: [
    { ikon: "satellite", ad: "GPS araç takip cihazı" },
    { ikon: "camera", ad: "Araç içi ve yol kamerası" },
    { ikon: "belt", ad: "Tüm koltuklarda emniyet kemeri" },
    { ikon: "shield", ad: "Koltuk ferdi kaza sigortası" },
    { ikon: "file", ad: "İlk yardım çantası ve yangın tüpü" },
  ],
  konfor: [
    { ikon: "snow", ad: "Klima" },
    { ikon: "usb", ad: "USB şarj noktaları (VIP ve yeni araçlar)" },
    { ikon: "wifi", ad: "Wi-Fi (VIP araçlar)" },
    { ikon: "users", ad: "Geniş diz mesafeli koltuklar" },
  ],
} as const satisfies Record<string, readonly { ikon: IkonAdi; ad: string }[]>;

/** Fotoğraflar /public/galeri altına konup buraya eklenince galeri dolar */
export const galeri: { src: string; alt: string }[] = [];

export const guvenlikKonulari: { ikon: IkonAdi; baslik: string; metin: string; maddeler: string[] }[] = [
  {
    ikon: "satellite",
    baslik: "GPS ile canlı araç takibi",
    metin: "Her aracımız uydu takip sistemine bağlıdır. Operasyon merkezimiz araçların konumunu, hızını ve güzergahtan sapmalarını anlık izler.",
    maddeler: ["Anlık konum ve hız takibi", "Hız sınırı aşımında otomatik uyarı", "Güzergah ve durak geçmişi kaydı", "Kurumunuz için aylık sefer raporu"],
  },
  {
    ikon: "camera",
    baslik: "Araç içi kamera",
    metin: "Araçlarımızda araç içi ve yol kameraları bulunur. Kayıtlar yalnızca olay incelemesi için, yetkili personel tarafından görüntülenir.",
    maddeler: ["Araç içi ve yol kaydı", "KVKK'ya uygun saklama süresi", "Olay anında kayıt incelemesi"],
  },
  {
    ikon: "shield",
    baslik: "Sigorta",
    metin: "Tüm araçlarımızda zorunlu trafik sigortasına ek olarak kasko ve koltuk ferdi kaza sigortası bulunur. Poliçeler süresi dolmadan yenilenir.",
    maddeler: ["Zorunlu trafik sigortası", "Kasko", "Koltuk ferdi kaza sigortası", "Poliçe bitiş tarihlerinin takibi"],
  },
  {
    ikon: "badge",
    baslik: "Şoför politikası",
    metin: "Şoförlerimizi belge, deneyim ve sicil kontrolünden geçirerek seçer, düzenli eğitimlerle destekleriz. Çalışma ve dinlenme sürelerine uyarız.",
    maddeler: ["SRC ve psikoteknik belgesi", "Adli sicil kaydı kontrolü", "En az 3 yıl ticari araç deneyimi", "Güvenli sürüş ve ilk yardım eğitimi", "Mesai ve dinlenme süresi takibi"],
  },
  {
    ikon: "bell",
    baslik: "Veli bilgilendirme",
    metin: "Okul servislerinde veliler servisin yaklaştığını ve öğrencinin okula ulaştığını bilir. Gecikmelerde rehber personel veliyi arar.",
    maddeler: ["Servis yaklaşma bildirimi", "Okula ve eve varış bilgisi", "Rehber personelle doğrudan iletişim"],
  },
  {
    ikon: "wrench",
    baslik: "Bakım ve evrak takibi",
    metin: "Araçlarımız üretici takvimine göre bakımdan geçer. Muayene, sigorta ve ruhsat süreleri takip edilir; evrakı eksik araç sefere çıkmaz.",
    maddeler: ["Periyodik bakım", "Günlük araç kontrol listesi", "Muayene ve ruhsat takibi", "Yedek araç havuzu"],
  },
];

export const referanslar = {
  kurumlar: [
    "Örnek Otomotiv", "Örnek Kimya", "Örnek Lojistik", "Örnek Koleji", "Örnek Gıda", "Örnek Makina",
    "Örnek Plastik", "Örnek Hastanesi", "Örnek Ambalaj", "Örnek Elektronik", "Örnek Tekstil", "Örnek Enerji",
  ],
  gorusler: [
    {
      metin: "Üç vardiyalı düzenimizde servis kaynaklı gecikme neredeyse sıfıra indi. Güzergah değişikliği istediğimizde aynı gün planlıyorlar.",
      kisi: "İnsan Kaynakları Müdürü",
      kurum: "Otomotiv yan sanayi",
    },
    {
      metin: "Veliler servisin nerede olduğunu bildiği için okula gelen telefonlar azaldı. Rehber personel ve şoförler çok özenli.",
      kisi: "Okul Müdürü",
      kurum: "Özel okul",
    },
    {
      metin: "Fuar haftasında yabancı misafirlerimizin tüm transferlerini sorunsuz yönettiler. Uçuş rötarlarını bizden önce fark ettiler.",
      kisi: "İdari İşler Sorumlusu",
      kurum: "Kimya sanayi",
    },
  ],
  sektorler: ["Otomotiv", "Kimya", "Gıda", "Lojistik", "Eğitim", "Sağlık", "Makine", "Enerji"],
};

export const sss: { kategori: string; soru: string; cevap: string }[] = [
  { kategori: "Genel", soru: "Hangi bölgelerde hizmet veriyorsunuz?", cevap: "Merkezimiz Gebze'de. Kocaeli genelinde, İstanbul Anadolu yakası ve Sakarya'ya uzanan güzergahlarda hizmet veriyoruz. Farklı bir bölge için de teklif isteyebilirsiniz." },
  { kategori: "Genel", soru: "Teklif almak için hangi bilgiler gerekiyor?", cevap: "Taşınacak kişi sayısı, vardiya ya da ders saatleri, kurum adresi ve personelin ya da öğrencilerin geldiği bölgeler yeterli. Adres listesini paylaşırsanız durakları biz çıkarırız." },
  { kategori: "Genel", soru: "Fiyatlandırma nasıl yapılıyor?", cevap: "Fiyat; güzergah uzunluğu, araç tipi, sefer sayısı ve hizmet süresine göre güzergah bazında belirlenir. Teklifte tüm kalemler açıkça yazılır." },
  { kategori: "Güvenlik", soru: "Araçlarınız sigortalı mı?", cevap: "Evet. Tüm araçlarımızda zorunlu trafik sigortası, kasko ve koltuk ferdi kaza sigortası bulunur." },
  { kategori: "Güvenlik", soru: "Araçları anlık takip edebiliyor musunuz?", cevap: "Tüm araçlarımız GPS takip sistemine bağlıdır. Konum, hız ve güzergah bilgisi operasyon merkezimizde anlık izlenir; kurumunuza aylık sefer raporu sunarız." },
  { kategori: "Güvenlik", soru: "Şoförlerinizi nasıl seçiyorsunuz?", cevap: "SRC ve psikoteknik belgesi, en az 3 yıl ticari araç deneyimi ve temiz adli sicil kaydı arıyoruz. İşe başlayan şoförlerimiz güvenli sürüş ve ilk yardım eğitimi alır." },
  { kategori: "Operasyon", soru: "Araç arızalanırsa ne oluyor?", cevap: "Yedek araç havuzumuzdan en yakın araç yönlendirilir ve kurumunuz bilgilendirilir. Amacımız vardiya ya da ders saatinin aksamamasıdır." },
  { kategori: "Operasyon", soru: "Güzergah veya saat değişikliği yapılabiliyor mu?", cevap: "Evet. Vardiya düzeni veya personel adresleri değiştiğinde güzergahı yeniden planlarız. Küçük değişiklikleri çoğunlukla aynı gün uygularız." },
  { kategori: "Operasyon", soru: "Ek sefer ya da mesai servisi alabilir miyiz?", cevap: "Evet. Fazla mesai, hafta sonu çalışması veya özel günler için ek sefer talebinizi operasyon hattımıza iletmeniz yeterli." },
  { kategori: "Okul servisi", soru: "Okul servislerinde rehber personel var mı?", cevap: "Evet. Okul servisi araçlarımızın tamamında rehber personel bulunur. Öğrencilerin araca binişi ve inişi rehber personel gözetiminde yapılır." },
  { kategori: "Okul servisi", soru: "Veliler servisi nasıl takip ediyor?", cevap: "Servis yaklaşırken ve öğrenci okula ulaştığında veliye bildirim gider. Gecikme olursa rehber personel veliyi arar." },
];

export const tarihce = [
  { yil: "2010", metin: "Gebze'de 3 araçla personel servisi hizmetine başladık." },
  { yil: "2014", metin: "Okul servisi hizmetini ekledik; ilk kolej sözleşmemizi imzaladık." },
  { yil: "2018", metin: "Tüm filoya GPS takip sistemi kurduk." },
  { yil: "2022", metin: "VIP transfer ve kurumsal kiralama hizmetlerini başlattık." },
  { yil: "2026", metin: "60'ı aşkın araçla 25 kurumsal müşteriye hizmet veriyoruz." },
];

export const ekip = [
  { rol: "Operasyon merkezi", sayi: "7/24", metin: "Seferleri ve araçları anlık izleyen ekip" },
  { rol: "Şoför kadrosu", sayi: "70+", metin: "SRC ve psikoteknik belgeli şoförler" },
  { rol: "Rehber personel", sayi: "20+", metin: "Okul servislerinde öğrencilerin yanında" },
  { rol: "Bakım ekibi", sayi: "4", metin: "Kendi atölyemizde periyodik bakım" },
];
