const beforeItems = [
  "Nervous and unprepared walking into every interview",
  "Rambling answers with no structure or clear point",
  "Resume ignored by ATS before any human sees it",
  "No idea what the interviewer is actually evaluating",
  "Freezing on questions you knew the answer to",
  "No follow-up strategy after leaving the room",
  "Giving up or spiralling after every rejection",
];

const afterItems = [
  "Confident, prepared, and in complete control",
  "Clear, structured, compelling answers every time",
  "ATS-optimised resume that gets through to humans",
  "You understand how hiring decisions are actually made",
  "A personal answer playbook built from your real experiences",
  "Professional follow-up that keeps you top of mind",
  "Using every rejection as a tool to improve faster",
];

export default function Transformation() {
  return (
    <section className="bg-dark-DEFAULT py-24 md:py-28 px-6 md:px-16">
      <div className="max-w-[1200px] mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-6 h-0.5 bg-orange-DEFAULT flex-shrink-0" />
          <span className="font-barlow-condensed font-bold text-[11px] tracking-[0.25em] text-orange-DEFAULT uppercase">
            The Transformation
          </span>
        </div>

        <h2 className="font-barlow-condensed font-black uppercase leading-[0.95] text-[clamp(36px,5vw,58px)] mb-16">
          Before and after<br />
          this program.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_52px_1fr] items-stretch">
          {/* Before */}
          <div className="bg-dark-2 border border-white-dim px-9 py-10">
            <p className="font-barlow-condensed font-extrabold text-[11px] tracking-[0.22em] uppercase text-gray-DEFAULT mb-6">
              Before
            </p>
            <ul className="flex flex-col gap-3">
              {beforeItems.map((item) => (
                <li key={item} className="text-[14px] text-white/35 flex items-start gap-2.5 leading-[1.5]">
                  <span className="text-[#333] flex-shrink-0">—</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Arrow */}
          <div className="bg-orange-DEFAULT flex items-center justify-center h-12 md:h-auto">
            <span className="font-barlow-condensed font-black text-[26px] text-black-DEFAULT rotate-90 md:rotate-0">
              →
            </span>
          </div>

          {/* After */}
          <div className="bg-dark-2 border border-orange-dim border-t-4 border-t-orange-DEFAULT px-9 py-10">
            <p className="font-barlow-condensed font-extrabold text-[11px] tracking-[0.22em] uppercase text-orange-DEFAULT mb-6">
              After
            </p>
            <ul className="flex flex-col gap-3">
              {afterItems.map((item) => (
                <li key={item} className="text-[14px] text-white/85 flex items-start gap-2.5 leading-[1.5]">
                  <span className="text-orange-DEFAULT font-bold flex-shrink-0">→</span>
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
