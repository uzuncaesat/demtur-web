import type { Metadata, Viewport } from "next";
import { Archivo, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { JsonLd } from "@/components/json-ld";
import { isletmeJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const govde = Manrope({ variable: "--nf-govde", subsets: ["latin", "latin-ext"], display: "swap" });
const baslik = Archivo({ variable: "--nf-baslik", subsets: ["latin", "latin-ext"], weight: ["700", "800"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.ad} | Personel ve Öğrenci Servisi · ${site.sehir}`, template: `%s | ${site.ad}` },
  description: site.aciklama,
  applicationName: site.ad,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: site.tamAd,
    title: `${site.ad} | Personel ve Öğrenci Servisi`,
    description: site.aciklama,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  // Önizleme sürümünde arama motorları siteyi dizine eklemesin
  robots: site.ornekIcerik ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0d2847" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={`${govde.variable} ${baslik.variable}`}>
      <body className="antialiased">
        <a href="#icerik" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-bold">
          İçeriğe geç
        </a>
        {site.ornekIcerik ? (
          <p className="bg-turuncu-acik px-5 py-2 text-center text-[13px] font-semibold text-turuncu-koyu">
            Önizleme sürümü: iletişim bilgileri, rakamlar, referanslar ve müşteri görüşleri örnektir.
          </p>
        ) : null}
        <Navbar />
        <main id="icerik">{children}</main>
        <Footer />
        <WhatsAppButton />
        <JsonLd veri={isletmeJsonLd()} />
      </body>
    </html>
  );
}
