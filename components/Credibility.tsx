const credStats = [
  { num: "1,200+", label: "Students placed by HACA Life School in 3 years" },
  { num: "3+", label: "Years of direct placement experience behind this program" },
  { num: "5", label: "Expert instructors — hirers, business heads, placement specialists" },
  { num: "8+", label: "Hours of real-world interview preparation content" },
];

export default function Credibility() {
  return (
    <section className="bg-black-DEFAULT py-24 md:py-28 px-6 md:px-16">
      <div className="max-w-[1200px] mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-6 h-0.5 bg-orange-DEFAULT flex-shrink-0" />
          <span className="font-barlow-condensed font-bold text-[11px] tracking-[0.25em] text-orange-DEFAULT uppercase">
            Why This Is Different
          </span>
        </div>

        {/* Banner */}
        <div className="relative overflow-hidden bg-dark-2 border border-orange-dim border-l-4 border-l-orange-DEFAULT px-10 md:px-14 py-12 md:py-[52px] mb-[3px]">
          {/* Watermark */}
          <span className="absolute right-[-10px] top-1/2 -translate-y-1/2 font-barlow-condensed font-black text-[120px] text-orange-DEFAULT/[0.04] pointer-events-none whitespace-nowrap select-none">
            HIRERS
          </span>

          {/* Nested eyebrow */}
          <div className="flex items-center gap-3 mb-3.5 relative z-10">
            <span className="w-6 h-0.5 bg-orange-DEFAULT flex-shrink-0" />
            <span className="font-barlow-condensed font-bold text-[11px] tracking-[0.25em] text-orange-DEFAULT uppercase">
              Built by hirers. Not coaches.
            </span>
          </div>

          <h2 className="font-barlow-condensed font-black uppercase leading-[1.05] text-[clamp(26px,4vw,44px)] mb-4 relative z-10">
            This program was built by the<br />
            <span className="text-orange-DEFAULT">people who sit on the other side</span><br />
            of the table.
          </h2>
          <p className="text-[15px] text-white/50 max-w-[660px] leading-[1.75] font-light relative z-10 mt-4">
            Every module, every framework, every example in this course comes from real hiring experience. The people who built this have placed 1,200+ students and know exactly what separates candidates who get hired from those who don&apos;t.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-[3px]">
          {credStats.map(({ num, label }) => (
            <div
              key={label}
              className="group bg-dark-2 border border-white-dim hover:border-orange-DEFAULT transition-colors duration-200 px-7 py-9"
            >
              <span className="font-barlow-condensed font-black text-[48px] text-orange-DEFAULT leading-none block">
                {num}
              </span>
              <span className="text-[12px] text-gray-DEFAULT leading-[1.5] mt-2 block">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
