export default function PageHero({ eyebrow, title, subtitle, image }) {
  return (
    <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-24 bg-slate-950 overflow-hidden">
      {image && (
        <>
          <img
            src={image}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/75 to-slate-950" />
        </>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="max-w-3xl space-y-4">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-amber-400">
            {eyebrow}
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}