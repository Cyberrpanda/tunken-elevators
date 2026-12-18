const clients = [
  { src: "/media/images/logo1rbg.png", alt: "Partner 1" },
  { src: "/media/images/logo2rbg.png", alt: "Partner 2" },
  { src: "/media/images/logo1.jpeg", alt: "Partner 3" },
  { src: "/media/images/logo3rbg.png", alt: "Partner 4" },
];

export default function TrustBar() {
  return (
    <section className="py-16 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs font-bold tracking-[0.2em] uppercase text-slate-500 mb-10">
          Trusted by Leading Organizations Across Nigeria
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
          {clients.map((client, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center p-4 w-full max-w-[180px] h-20 rounded-xl hover:bg-white transition-all duration-300"
            >
              <img
                src={client.src}
                alt={client.alt}
                className="max-h-12 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}