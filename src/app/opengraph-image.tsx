import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.tamAd}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Paylaşım önizlemesi (WhatsApp, LinkedIn vb.). Logo gelince buraya eklenebilir.
export default function OgGorsel() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b3d45", padding: 72, color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: "#f2b632" }} />
          <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: 2 }}>{site.ad.toLocaleUpperCase("tr-TR")}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.1 }}>Personel ve Öğrenci Servisi</div>
          <div style={{ fontSize: 32, color: "rgba(255,255,255,0.75)" }}>Sigortalı araçlar · GPS ile canlı takip · Belgeli şoförler</div>
        </div>
        <div style={{ display: "flex", height: 10, width: 220, background: "#f2b632", borderRadius: 5 }} />
      </div>
    ),
    size
  );
}
