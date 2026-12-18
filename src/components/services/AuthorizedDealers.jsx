import { Award } from "lucide-react";
import Reveal from "../layout/Reveal";

const brands = [
  {
    name: "Movilift",
    origin: "Italy",
    description:
      "Italian-engineered elevator systems renowned for refined cab design, smooth traction performance, and European safety compliance.",
  },
  {
    name: "BSB Asansor",
    origin: "Turkey",
    description:
      "Heavy-duty, high-efficiency vertical transportation equipment built for commercial durability and flexible architectural specs.",
  },
];

export default function AuthorizedDealers() {
  return (
    <section
      id="authorized-dealers"
      className="scroll-mt-28 py-16 bg-slate-950 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="flex items-center gap-3 mb-10">
          <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-400">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              Authorized Dealerships
            </span>
            <h3 className="text-2xl font-bold tracking-tight">
              Global Brands We Represent
            </h3>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {brands.map((brand, index) => (
            <Reveal key={brand.name} delay={index * 100}>
              <div className="p-7 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-lg hover:border-amber-500/40 hover:shadow-amber-500/5 hover:-translate-y-1 transition-all duration-300 space-y-3 h-full">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="text-2xl font-bold text-white">{brand.name}</h4>
                  <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">
                    {brand.origin}
                  </span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {brand.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}