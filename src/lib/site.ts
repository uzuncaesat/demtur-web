// Sitedeki firma bilgilerinin tek kaynağı. Köşeli parantezli değerler Demtur'dan gelecek bilgilerle değişecek;
// sayfada <Yer> bileşeniyle kesikli çerçeveli gösterilirler (aramak için: "[").

export const site = {
  ad: "Demtur",
  unvan: "[Ticari unvan]",
  slogan: "Vardiya başlamadan servis kapıda.",
  telefon: "[0xxx xxx xx xx]",
  telefonLink: "",
  whatsapp: "",
  eposta: "[info@demtur.com.tr]",
  adres: "[Adres]",
  hizmetBolgesi: "[Hizmet bölgesi, ör. Kocaeli ve çevresi]",
  belgeNo: "[xxxx]",
  // Rotapia'nın Demtur kurulumu: fabrika ve tedarikçi portalı aynı giriş ekranından açılır
  portalGiris: "https://rotapia-demtur.vercel.app/login",
  sayilar: { yil: "[XX]", arac: "[XX]", fabrika: "[XX]", gunlukSefer: "[XXX]" },
  sosyal: { instagram: "", linkedin: "" },
} as const;

/** Açılıştaki kalkış tablosu için örnek seferler (gerçek güzergahlarla değiştirilecek) */
export const ornekSeferler = [
  { saat: "06:15", nereden: "Gebze Merkez", nereye: "OSB 2. Kapı", plaka: "41 DMT 115", durum: "kapida" },
  { saat: "06:20", nereden: "Darıca", nereye: "OSB 2. Kapı", plaka: "41 DMS 108", durum: "kapida" },
  { saat: "06:35", nereden: "Çayırova", nereye: "Kimya Fab.", plaka: "41 DMV 122", durum: "yolda" },
  { saat: "07:40", nereden: "İzmit Merkez", nereye: "Kartepe", plaka: "41 DMR 136", durum: "yolda" },
  { saat: "15:45", nereden: "OSB 2. Kapı", nereye: "Gebze Merkez", plaka: "41 DMT 115", durum: "planli" },
] as const;

export type SeferDurumu = (typeof ornekSeferler)[number]["durum"];
