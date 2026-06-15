const yesItems = [
  "You are a fresh graduate who does not know how to stand out",
  "You keep getting shortlisted but never selected",
  "You have been job hunting for months with no results",
  "You freeze or ramble when asked about yourself",
  "You have skills but cannot articulate your value clearly",
  "You are an experienced professional targeting a better role",
  "You want to walk into every interview with real confidence",
];

const noItems = [
  "You want a magic shortcut that requires zero effort",
  "You want memorised scripts instead of real understanding",
  "You are not willing to practise and apply what you learn",
  "You believe confidence cannot be built — only had",
];

export default function ForWho() {
  return (
    <section className="bg-black-DEFAULT py-24 md:py-28 px-6 md:px-16">
      <div className="max-w-[1200px] mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-6 h-0.5 bg-orange-DEFAULT flex-shrink-0" />
          <span className="font-barlow-condensed font-bold text-[11px] tracking-[0.25em] text-orange-DEFAULT uppercase">
            Is This For You?
          </span>
        </div>

        <h2 className="font-barlow-condensed font-black uppercase leading-[0.95] text-[clamp(36px,5vw,58px)] mb-16">
          Built for two kinds<br />
          of candidates.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[3px]">
          {/* Yes column */}
          <div className="bg-dark-2 border border-orange-dim border-t-4 border-t-orange-DEFAULT px-10 py-12">
            <p className="font-barlow-condensed font-extrabold text-[11px] tracking-[0.22em] uppercase text-orange-DEFAULT mb-7">
              This is for you if —
            </p>
            <ul className="flex flex-col gap-3.5">
              {yesItems.map((item) => (
                <li key={item} className="text-[15px] text-white/75 flex items-start gap-3 leading-[1.5]">
                  <span className="text-orange-DEFAULT font-bold flex-shrink-0">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* No column */}
          <div className="bg-dark-2 border border-white-dim border-t-4 border-t-white-dim px-10 py-12">
            <p className="font-barlow-condensed font-extrabold text-[11px] tracking-[0.22em] uppercase text-gray-DEFAULT mb-7">
              This is NOT for you if —
            </p>
            <ul className="flex flex-col gap-3.5">
              {noItems.map((item) => (
                <li key={item} className="text-[15px] text-white/75 flex items-start gap-3 leading-[1.5]">
                  <span className="text-gray-DEFAULT font-bold flex-shrink-0">✕</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
