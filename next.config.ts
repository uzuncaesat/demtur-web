import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Üst klasörlerdeki başka package-lock.json dosyaları proje kökü sanılmasın
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
