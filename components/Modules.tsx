const modules = [
  {
    n: "1",
    name: "The Candidate Mindset",
    desc: "Understand what interviews really test. Break the fear. Start with the right mental foundation before anything else.",
    count: "2 Lessons",
    tag: "Mindset",
  },
  {
    n: "2",
    name: "Before The Room: Preparation Systems",
    desc: "Resume, portfolio, packaging your application, how to get interviews, company research. Everything before you walk in.",
    count: "9 Lessons",
    tag: "Preparation",
  },
  {
    n: "3",
    name: "In The Room: Show Up Strong",
    desc: "Communication, body language, timing, strategic questions, online interview etiquette, and salary negotiation.",
    count: "6 Lessons",
    tag: "Execution",
  },
  {
    n: "4",
    name: "The Answer Playbook",
    desc: "Master 40+ interview questions. STAR method. Behavioural questions. Your personal answer guide built from your real experiences.",
    count: "11 Lessons",
    tag: "Answers",
  },
  {
    n: "5",
    name: "After The Interview: The Final Steps",
    desc: "Follow-up strategy that gets responses, handling rejection professionally, and staying in the game after every interview.",
    count: "2 Lessons",
    tag: "Follow-Up",
  },
  {
    n: "★",
    name: "Bonus: The Extra Mile",
    desc: "Special situations — gaps, career changes, overqualification. Industry-specific guidance across 7 industries.",
    count: "2 Lessons",
    tag: "Bonus",
  },
];

const includes = [
  { icon: "📄", name: "ATS Resume Template", desc: "Ready-to-use, ATS-optimised, works for freshers and experienced" },
  { icon: "📋", name: "30-Question Answer Playbook", desc: "Frameworks + full example answers for both fresher and experienced" },
  { icon: "⭐", name: "STAR Method Reference Card", desc: "Your go-to framework for every behavioural question" },
  { icon: "🎯", name: "Strategic Question Bank", desc: "30+ questions to ask your interviewer, categorised by topic" },
  { icon: "✅", name: "Post-Interview Checklist", desc: "Use after every interview to track, review, and improve" },
  { icon: "🏢", name: "Industry Insider Guide", desc: "Sector-specific guidance across 7 industries" },
];

export default function Modules() {
  return (
    <section id="modules" className="bg-dark-DEFAULT py-24 md:py-28 px-6 md:px-16">
      <div className="max-w-[1200px] mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-6 h-0.5 bg-orange-DEFAULT flex-shrink-0" />
          <span className="font-barlow-condensed font-bold text-[11px] tracking-[0.25em] text-orange-DEFAULT uppercase">
            The Program
          </span>
        </div>

        <h2 className="font-barlow-condensed font-black uppercase leading-[0.95] text-[clamp(36px,5vw,58px)] mb-4">
          What&apos;s Inside
        </h2>
        <p className="text-base text-white/50 font-light max-w-[580px] leading-[1.75] mb-16">
          6 modules. Every stage of your interview journey — covered completely.
        </p>

        {/* Module list */}
        <div className="flex flex-col gap-[3px] mb-16">
          {modules.map(({ n, name, desc, count, tag }) => (
            <div
              key={n}
              className="group grid grid-cols-[60px_1fr_auto] bg-dark-2 border border-white-dim hover:border-orange-DEFAULT overflow-hidden transition-colors duration-200"
            >
              <div className="bg-orange-DEFAULT/[0.06] border-r border-white-dim flex items-center justify-center font-barlow-condensed font-black text-[22px] text-orange-DEFAULT/40 group-hover:text-orange-DEFAULT transition-colors duration-200 px-6 py-6">
                {n}
              </div>
              <div className="px-7 py-6">
                <p className="font-bold text-[16px] text-white mb-1.5">{name}</p>
                <p className="text-[13px] text-white/40 leading-[1.6]">{desc}</p>
              </div>
              <div className="px-7 py-6 flex flex-col items-end justify-center gap-1.5 min-w-[120px]">
                <span className="font-barlow-condensed font-bold text-[11px] tracking-[0.12em] text-orange-DEFAULT uppercase">
                  {count}
                </span>
                <span className="font-barlow-condensed font-bold text-[10px] tracking-[0.1em] uppercase bg-orange-DEFAULT/10 text-orange-DEFAULT px-2.5 py-0.5">
                  {tag}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* What's included */}
        <div className="flex items-center gap-3 mb-8">
          <span className="w-6 h-0.5 bg-orange-DEFAULT flex-shrink-0" />
          <span className="font-barlow-condensed font-bold text-[11px] tracking-[0.25em] text-orange-DEFAULT uppercase">
            Everything Included
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[3px]">
          {includes.map(({ icon, name, desc }) => (
            <div
              key={name}
              className="group flex gap-4 bg-dark-2 border border-white-dim hover:border-orange-DEFAULT px-6 py-7 transition-colors duration-200"
            >
              <span className="text-[22px] flex-shrink-0 mt-0.5">{icon}</span>
              <div>
                <p className="font-bold text-[14px] text-white mb-1">{name}</p>
                <p className="text-[12px] text-gray-DEFAULT leading-[1.5]">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
