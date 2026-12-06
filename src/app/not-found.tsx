import Link from "next/link";

export const metadata = { title: "Sayfa bulunamadı" };

export default function BulunamadiSayfasi() {
  return (
    <section className="bg-zemin py-28">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-5 px-5 text-center">
        <p className="rakam font-baslik text-[64px] font-extrabold text-turuncu">404</p>
        <h1 className="text-[32px] font-extrabold text-lacivert">Bu durak güzergahımızda yok</h1>
        <p className="text-[17px] text-soluk">Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir.</p>
        <Link href="/" className="rounded-lg bg-lacivert px-6 py-3.5 font-bold text-white hover:bg-lacivert-orta">Ana sayfaya dön</Link>
      </div>
    </section>
  );
}
