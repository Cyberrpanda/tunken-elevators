import { CheckCircle2 } from "lucide-react";

const pillars = [
  "Sales & supply of all major elevator brands",
  "Certified installation & commissioning",
  "Preventive maintenance & 24/7 emergency repair",
  "Electronics & air-conditioning solutions",
];

export default function CompanyOverview() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-amber-600">
              Our Identity
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
              Dedicated vertical transportation & electronics expertise.
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Tunken Global Resources Nigeria Limited is a dedicated vertical
              transportation solution company dealing with all elevator brands
              and complementary electronics products. Our core business spans
              sales, servicing, installation, and maintenance of elevators and
              commercial electronic appliances across Nigeria.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {pillars.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-slate-200/80">
              <img
                src="/media/images/elevator1.jpeg"
                alt="Modern Elevator Installation"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-6 -left-6 bg-slate-950 text-white p-6 rounded-2xl shadow-lg border border-slate-800 max-w-[220px]">
              <p className="text-amber-400 font-bold text-2xl">Since 2011</p>
              <p className="text-slate-300 text-xs mt-1 leading-relaxed">
                Serving residential & commercial buildings nationwide.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}