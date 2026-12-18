import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, Phone, Mail, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", to: "/" },
  { name: "About Us", to: "/about" },
  { name: "Services", to: "/services" },
  { name: "Contact Us", to: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 transition-all duration-300">
      <div
        className={`hidden md:block bg-slate-950 text-slate-300 text-xs transition-all duration-300 overflow-hidden ${
          scrolled ? "max-h-0 opacity-0" : "max-h-10 py-2 opacity-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a
              href="mailto:info@tunkenglobalresources.com"
              className="flex items-center gap-2 hover:text-amber-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-amber-500" />
              info@tunkenglobalresources.com
            </a>
            <a
              href="tel:+2348033964537"
              className="flex items-center gap-2 hover:text-amber-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              +234 803 396 4537 / +234 803 827 1153
            </a>
          </div>
          <span className="text-slate-400 tracking-wider uppercase text-[10px] font-semibold">
            24/7 Emergency Support Across Nigeria
          </span>
        </div>
      </div>

      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md shadow-slate-950/5 border-b border-slate-200/80 py-3"
            : "bg-slate-950/80 backdrop-blur-md border-b border-white/10 py-3.5 sm:py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group focus:outline-none">
            <img
              src="/media/images/logo.jpeg"
              alt="Tunken Elevators"
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-lg object-cover ring-1 ring-white/20 group-hover:ring-amber-400/70 transition-all duration-300"
            />
            <div className="flex flex-col leading-none">
              <span
                className={`font-bold text-base sm:text-lg tracking-tight transition-colors ${
                  scrolled ? "text-slate-900" : "text-white"
                }`}
              >
                TUNKEN
              </span>
              <span className="text-[10px] font-semibold tracking-[0.2em] text-amber-500 uppercase mt-0.5">
                Elevators
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-7">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    className={({ isActive }) =>
                      `relative py-1 text-sm font-medium transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:bg-amber-500 after:transition-all after:duration-300 ${
                        isActive
                          ? "text-amber-500 font-semibold after:w-full"
                          : scrolled
                          ? "text-slate-700 hover:text-amber-600 after:w-0 hover:after:w-full"
                          : "text-slate-200 hover:text-amber-400 after:w-0 hover:after:w-full"
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-slate-950 text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md hover:shadow-amber-500/25"
            >
              Get a Quote
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
            className={`md:hidden p-2.5 rounded-xl transition-all active:scale-95 ${
              scrolled
                ? "text-slate-900 hover:bg-slate-100"
                : "text-white hover:bg-white/10"
            }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      <div
        className={`md:hidden fixed inset-x-0 top-[68px] bottom-0 bg-slate-950/98 backdrop-blur-xl z-40 transition-all duration-300 overflow-y-auto ${
          isOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-3"
        }`}
      >
        <div className="flex flex-col justify-between min-h-full p-5 sm:p-6">
          <ul className="flex flex-col gap-1 mt-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-4 text-xl font-semibold border-b border-white/10 transition-colors ${
                      isActive
                        ? "text-amber-400"
                        : "text-white hover:text-amber-400"
                    }`
                  }
                >
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-5 h-5 opacity-60" />
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="space-y-4 py-6 border-t border-white/10 mt-6">
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="group w-full inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-slate-950 font-semibold py-3.5 rounded-xl shadow-lg shadow-amber-500/20 transition-all"
            >
              Request a Free Quote
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href="mailto:info@tunkenglobalresources.com"
              className="flex items-center gap-3 text-slate-200 hover:text-amber-400 text-sm"
            >
              <Mail className="w-4 h-4 text-amber-500 shrink-0" />
              info@tunkenglobalresources.com
            </a>
            <div className="flex flex-col sm:flex-row sm:gap-6 gap-2">
              <a
                href="tel:+2348033964537"
                className="flex items-center gap-2 text-slate-200 hover:text-amber-400 text-sm"
              >
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                +234 803 396 4537
              </a>
              <a
                href="tel:+2348038271153"
                className="flex items-center gap-2 text-slate-200 hover:text-amber-400 text-sm"
              >
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                +234 803 827 1153
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}