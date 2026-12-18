import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const stats = [
  { value: "12+", label: "Years of Experience" },
  { value: "24/7", label: "Emergency Support" },
  { value: "100%", label: "Safety Compliant" },
];

export default function IntroSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-amber-600">
              Get to Know Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
              One of Nigeria’s fastest-growing vertical mobility companies.
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
              Through decades of combined industry development, Tunken Elevators
              has built a reputation for precision engineering, genuine spare
              parts, and responsive service. Whether outfitting a new commercial
              tower or modernizing an aging lift, we deliver motion you can trust.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-slate-900 font-semibold border-b-2 border-amber-500 pb-1 hover:text-amber-600 transition-colors"
              >
                Learn more about our story
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between"
                >
                  <span className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-sm font-medium text-slate-500 text-right max-w-[140px]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}