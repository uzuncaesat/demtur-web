import { Reveal } from "./reveal";
import { adimlar } from "@/lib/site";

export function StepsHowItWorks() {
  return (
    <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      <span
        aria-hidden="true"
        className="absolute left-7 right-7 top-7 hidden h-0.5 bg-[repeating-linear-gradient(90deg,#f28c28_0_10px,transparent_10px_20px)] lg:block"
      />
      {adimlar.map((a, i) => (
        <Reveal as="li" key={a.baslik} gecikme={i * 0.08} className="relative flex flex-col gap-4">
          <span className="rakam relative grid h-14 w-14 place-items-center rounded-full border-4 border-white bg-lacivert font-baslik text-[20px] font-extrabold text-white shadow-[0_0_0_1px_#e1e6ed]">
            {i + 1}
          </span>
          <h3 className="text-[19px] font-bold text-lacivert">{a.baslik}</h3>
          <p className="text-[15.5px] leading-relaxed text-soluk">{a.metin}</p>
        </Reveal>
      ))}
    </ol>
  );
}
