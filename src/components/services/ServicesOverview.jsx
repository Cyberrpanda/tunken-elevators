export default function ServicesOverview() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-slate-200/80">
            <img
              src="/media/images/job.jpeg"
              alt="Tunken Elevators Technicians at Work"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-6">
            <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-amber-600">
              Complete Lifecycle Support
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
              Your trusted partner for elevator sales, service & modernization.
            </h2>
            <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
              We specialize in delivering top-of-the-line elevator systems paired
              with superior customer support for both residential and commercial
              clients. From new installations to preventive maintenance, urgent
              repairs, and complete technology modernizations, our experienced
              technicians keep your building moving smoothly and safely.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}