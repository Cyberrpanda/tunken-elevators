import { Link } from "react-router-dom";
import {
  Users,
  Package,
  Car,
  Home,
  ArrowUpDown,
  Hospital,
  ArrowRight,
} from "lucide-react";
import Reveal from "../layout/Reveal";

const elevatorTypes = [
  {
    id: "passenger-elevators",
    icon: Users,
    title: "Passenger Elevators",
    description:
      "Quiet, energy-efficient lifts designed for offices, hotels, malls, and high-rise apartments.",
  },
  {
    id: "freight-elevators",
    icon: Package,
    title: "Freight Elevators",
    description:
      "Reinforced heavy-load systems engineered for warehouses, factories, and logistics hubs.",
  },
  {
    id: "car-elevators",
    icon: Car,
    title: "Car Elevators",
    description:
      "Space-saving vertical vehicle transport solutions for showrooms and multi-level parking.",
  },
  {
    id: "residential-elevators",
    icon: Home,
    title: "Residential Elevators",
    description:
      "Compact, stylish home lifts tailored for private villas, duplexes, and accessibility.",
  },
  {
    id: "vertical-platform-lifts",
    icon: ArrowUpDown,
    title: "Vertical Platform Lifts",
    description:
      "Reliable wheelchair and accessibility lifts designed for low-rise commercial and public buildings.",
  },
  {
    id: "hospital-elevators",
    icon: Hospital,
    title: "Hospital Elevators",
    description:
      "Smooth, stretcher-ready medical lifts engineered for precision leveling and hygienic interiors.",
  },
];

export default function ElevatorCatalog() {
  return (
    <section className="py-20 sm:py-24 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="max-w-2xl mb-12 sm:mb-14 space-y-3">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-amber-600">
            Equipment Range
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Full spectrum of vertical transportation systems.
          </h2>
          <p className="text-slate-600 text-base">
            We sell, install, and maintain equipment customized to your
            building’s exact specifications.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {elevatorTypes.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id} delay={index * 70} className="h-full">
                <div
                  id={item.id}
                  className="scroll-mt-28 h-full p-7 rounded-2xl bg-white border border-slate-200/80 shadow-md shadow-slate-900/5 hover:border-amber-500/60 hover:shadow-xl hover:shadow-slate-900/10 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <Link
                    to="/contact"
                    state={{ subject: `Quote request: ${item.title}` }}
                    className="group inline-flex items-center gap-1.5 mt-6 text-sm font-semibold text-amber-600 hover:text-amber-500 transition-colors"
                  >
                    Request Quote
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}