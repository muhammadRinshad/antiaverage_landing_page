const problems = [
  {
    num: "01",
    title: "You can't present yourself clearly",
    text: 'You have skills but when asked "tell me about yourself" — you go blank or say too much with no structure.',
  },
  {
    num: "02",
    title: "You freeze under pressure",
    text: "Nervousness takes over exactly when you need confidence most. Fear of saying the wrong thing says everything.",
  },
  {
    num: "03",
    title: "You don't know what they're looking for",
    text: "Most courses teach answers. This program teaches you to think like the person doing the hiring.",
  },
];

export default function Problem() {
  return (
    <section className="bg-dark-DEFAULT py-24 md:py-28 px-6 md:px-16">
      <div className="max-w-[1200px] mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-6 h-0.5 bg-orange-DEFAULT flex-shrink-0" />
          <span className="font-barlow-condensed font-bold text-[11px] tracking-[0.25em] text-orange-DEFAULT uppercase">
            The Real Problem
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-start mt-15 md:mt-[60px]">
          {/* Left: intro */}
          <div>
            <p className="font-barlow-condensed font-bold text-[clamp(22px,3vw,32px)] leading-[1.2] text-white mb-6">
              Most candidates fail interviews not because of lack of skills — but because of{" "}
              <span className="text-orange-DEFAULT">how they show up.</span>
            </p>
            <p className="text-[15px] text-white/50 leading-[1.85] font-light">
              You studied for years. You have the knowledge. You have the potential. But when you sit across the table from an interviewer — something goes wrong.
              <br /><br />
              You freeze. You ramble. You undersell yourself. And you walk out knowing you could have done better.
              <br /><br />
              That gap between who you are and how you come across — that is exactly what this program closes.
            </p>
          </div>

          {/* Right: cards */}
          <div className="flex flex-col gap-[3px]">
            {problems.map(({ num, title, text }) => (
              <div
                key={num}
                className="group flex overflow-hidden bg-dark-2 border border-white-dim hover:border-orange-DEFAULT transition-colors duration-200"
              >
                <div className="bg-orange-DEFAULT text-black-DEFAULT font-barlow-condensed font-black text-[18px] flex items-center justify-center min-w-[54px] flex-shrink-0 px-[18px] py-5">
                  {num}
                </div>
                <div className="p-5 md:p-6">
                  <p className="font-bold text-[15px] text-white mb-1">{title}</p>
                  <p className="text-[13px] text-white/45 leading-[1.55]">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
