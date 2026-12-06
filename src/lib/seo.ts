import type { Metadata } from "next";
import { site } from "./site";

/** Her sayfaya özel title, description, canonical ve OpenGraph */
export function sayfaMeta({ baslik, aciklama, yol }: { baslik: string; aciklama: string; yol: string }): Metadata {
  return {
    title: baslik,
    description: aciklama,
    alternates: { canonical: yol },
    openGraph: {
      title: `${baslik} | ${site.ad}`,
      description: aciklama,
      url: yol,
      siteName: site.tamAd,
      locale: "tr_TR",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: `${baslik} | ${site.ad}`, description: aciklama },
  };
}

/** schema.org LocalBusiness. ("MovingCompany" ev/eşya nakliyesi anlamına geldiği için kullanılmadı.) */
export function isletmeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#isletme`,
    name: site.tamAd,
    legalName: site.unvan,
    description: site.aciklama,
    url: site.url,
    telephone: site.telefonHref,
    email: site.eposta,
    foundingDate: String(site.kurulusYili),
    image: `${site.url}/opengraph-image`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.adres,
      addressLocality: site.ilce,
      addressRegion: site.sehir,
      addressCountry: "TR",
    },
    areaServed: { "@type": "AdministrativeArea", name: site.sehir },
    sameAs: Object.values(site.sosyal).filter(Boolean),
  };
}
