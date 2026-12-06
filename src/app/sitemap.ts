import type { MetadataRoute } from "next";
import { menu, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const yollar = ["/", ...menu.map((m) => m.href), "/kvkk"];
  return yollar.map((y) => ({
    url: `${site.url}${y === "/" ? "" : y}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: y === "/" ? 1 : y === "/kvkk" ? 0.3 : 0.8,
  }));
}
