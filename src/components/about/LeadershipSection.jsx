const leaders = [
  {
    name: "Babatunde Adeyemi",
    role: "Executive Chairman",
    company: "Tunken Global Resources Nigeria Limited",
    image: "/media/images/founder1.jpeg",
    bio: "Babatunde oversees all strategic activities of the company, bringing extensive experience in sales, marketing, supply, and installation of air-conditioning and commercial electronic products.",
  },
  {
    name: "Kehinde Adeyemi",
    role: "Managing Director / CEO",
    company: "Tunken Elevators",
    image: "/media/images/founder2.jpeg",
    bio: "Kehinde leads Tunken Elevators as Managing Director and CEO, spearheading strategic planning and ensuring efficient, high-standard operations across all business units.",
  },
];

export default function LeadershipSection() {
  return (
    <section className="py-24 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-14 space-y-3">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-amber-600">
            Leadership
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Meet the owners behind Tunken Global Resources.
          </h2>
          <p className="text-slate-600 text-base">
            Driven by hands-on industry leadership and a commitment to long-term client trust.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {leaders.map((leader) => (
            <div
              key={leader.name}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row"
            >
              <div className="sm:w-2/5 aspect-[4/5] sm:aspect-auto overflow-hidden bg-slate-200">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="sm:w-3/5 p-8 flex flex-col justify-center space-y-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
                    {leader.role}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 mt-1">
                    {leader.name}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    {leader.company}
                  </p>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {leader.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}