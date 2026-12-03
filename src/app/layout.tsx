import type { Metadata } from "next";
import { Overpass } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const overpass = Overpass({
  variable: "--font-overpass",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.ad} Personel Servis · Vardiyalı personel taşımacılığı`,
  description:
    "Fabrikalar için vardiya saatine göre planlanan personel servisi. Belgeleri takipli araçlar, deneyimli şoförler ve her ay fabrika portalından onaylanan puantaj.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body className={`${overpass.variable} antialiased`}>{children}</body>
    </html>
  );
}
