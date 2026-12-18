import { MapPin, Phone, Mail } from "lucide-react";

const socialLinks = [
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "#",
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
      </svg>
    ),
  },
];

export default function ContactInfo() {
  return (
    <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between space-y-10">
      <div className="space-y-4">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
          Contact Details
        </span>
        <h2 className="text-3xl font-bold tracking-tight">
          Let’s discuss your project.
        </h2>
        <p className="text-slate-400 text-sm leading-relaxed">
          Reach out for new elevator quotes, scheduled maintenance plans, spare
          parts inquiries, or urgent 24/7 technical support.
        </p>
      </div>

      <div className="space-y-6 text-sm">
        <div className="flex items-start gap-4">
          <div className="p-2.5 rounded-xl bg-white/10 text-amber-400 shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <p className="font-semibold text-white">Head Office</p>
            <p className="text-slate-400 leading-relaxed mt-0.5">
              28 Oladipupo Oduwole Estate, Behind Bovas Filling Station After
              Federal Road Safety Corps, Ojodu Berger, Ikeja, Lagos, Nigeria
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-2.5 rounded-xl bg-white/10 text-amber-400 shrink-0">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <p className="font-semibold text-white">Phone Numbers</p>
            <div className="flex flex-col gap-1 mt-0.5 text-slate-400">
              <a href="tel:+2348033964537" className="hover:text-amber-400 transition-colors">
                +234 803 396 4537
              </a>
              <a href="tel:+2348020597531" className="hover:text-amber-400 transition-colors">
                +234 802 059 7531
              </a>
              <a href="tel:+2348038271153" className="hover:text-amber-400 transition-colors">
                +234 803 827 1153
              </a>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="p-2.5 rounded-xl bg-white/10 text-amber-400 shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <p className="font-semibold text-white">Email</p>
            <a
              href="mailto:info@tunkenglobalresources.com"
              className="text-slate-400 hover:text-amber-400 transition-colors break-all mt-0.5 block"
            >
              info@tunkenglobalresources.com
            </a>
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-white/10 flex items-center gap-3">
        {socialLinks.map(({ label, href, icon }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            className="w-10 h-10 rounded-xl bg-white/5 hover:bg-amber-500 text-slate-300 hover:text-slate-950 flex items-center justify-center transition-all"
          >
            {icon}
          </a>
        ))}
      </div>
    </div>
  );
}