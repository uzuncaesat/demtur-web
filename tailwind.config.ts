import type { Config } from "tailwindcss";

// Tema renkleri ve yazı tipleri. Demtur'un logosu ve kurumsal renkleri gelince yalnızca burayı değiştirin.
// (Tailwind 4 bu dosyayı src/app/globals.css içindeki @config satırıyla okur.)
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        lacivert: {
          DEFAULT: "#0d2847",
          koyu: "#081a30",
          orta: "#163a63",
          acik: "#e8eef6",
        },
        turuncu: {
          DEFAULT: "#f28c28", // yalnızca dolgu ve süs; beyaz zeminde yazı için "koyu"yu kullanın
          koyu: "#b45309",
          acik: "#fff3e6",
        },
        zemin: "#f5f7fa",
        cizgi: "#e1e6ed",
        metin: "#14202e",
        soluk: "#566476",
        basari: "#1f8a5b",
      },
      fontFamily: {
        sans: ["var(--nf-govde)", "system-ui", "sans-serif"],
        baslik: ["var(--nf-baslik)", "var(--nf-govde)", "sans-serif"],
        dar: ["var(--nf-dar)", "var(--nf-baslik)", "sans-serif"],
      },
      maxWidth: {
        sayfa: "76rem",
      },
    },
  },
};

export default config;
