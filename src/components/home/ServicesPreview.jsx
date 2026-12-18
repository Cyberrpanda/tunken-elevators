import { Link } from "react-router-dom";
import { Building2, Wrench, RefreshCw, ArrowRight } from "lucide-react";
import Reveal from "../layout/Reveal";

const services = [
  {
    icon: Building2,
    title: "Sales & Installation",
    description:
      "We supply and install all major brands of passenger elevators, freight lifts, and escalators with strict adherence to safety codes.",
    to: "/services#passenger-elevators",
  },
  {
    icon: Wrench,
    title: "Service & Spare Parts",
    description:
      "Our rapid-response engineering team provides 24-hour maintenance support alongside a comprehensive inventory of genuine spare parts.",
    to: "/services#authorized-dealers",
  },
  {
    icon: RefreshCw,
    title: "Renovation & Modernization",
    description:
      "Upgrade aging elevator cabs, drive systems, and control panels for improved energy efficiency, smoother rides, and modern aesthetics.",
    to: "/services#vertical-platform-lifts",
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-xl space-y-3">
            <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-amber-600">
              What We Do
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              End-to-end elevator engineering services.
            </h2>
          </div>
          <Link
            to="/services"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-amber-600 transition-colors"
          >
            View all services
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 90} className="h-full">
                <Link
                  to={service.to}
                  className="group h-full p-7 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-md shadow-slate-950/5 hover:bg-slate-950 hover:border-slate-900 hover:shadow-2xl hover:shadow-slate-950/15 hover:-translate-y-1.5 active:scale-[0.99] transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-5">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 group-hover:bg-amber-500 group-hover:text-slate-950 flex items-center justify-center transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-white transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 group-hover:text-slate-300 text-sm leading-relaxed transition-colors">
                      {service.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 mt-8 text-sm font-semibold text-amber-600 group-hover:text-amber-400 transition-colors">
                    Read More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}