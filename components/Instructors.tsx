import Image from "next/image";

const instructors = [
  {
    name: "Rizwan Ramzan",
    role: "Co-Founder & CEO · HACA",
    photo: "/images/instructor-1.jpg",
  },
  {
    name: "Nishal",
    role: "Business Head · HACA Life School",
    photo: "/images/instructor-2.jpg",
  },
  {
    name: "Adhil S Aboobacker",
    role: "Business Head · HACA Marketing School",
    photo: "/images/instructor-3.jpg",
  },
  {
    name: "Athulya",
    role: "Placement Expert · HACA",
    photo: "/images/instructor-4.jpg",
  },
  {
    name: "Monisha",
    role: "Quality Lead · Student Experience",
    photo: "/images/instructor-5.jpg",
  },
];

export default function Instructors() {
  return (
    <section className="bg-black-DEFAULT py-24 md:py-28 px-6 md:px-16">
      <div className="max-w-[1200px] mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-6 h-0.5 bg-orange-DEFAULT flex-shrink-0" />
          <span className="font-barlow-condensed font-bold text-[11px] tracking-[0.25em] text-orange-DEFAULT uppercase">
            The Team
          </span>
        </div>

        <h2 className="font-barlow-condensed font-black uppercase leading-[0.95] text-[clamp(36px,5vw,58px)] mb-4">
          Built by people<br />
          who&apos;ve been there.
        </h2>
        <p className="text-base text-white/50 font-light max-w-[580px] leading-[1.75] mb-16">
          Not content creators. Not motivational speakers. Hiring professionals, business leaders, and placement experts with real results behind them.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-[3px]">
          {instructors.map(({ name, role, photo }) => (
            <div
              key={name}
              className="group bg-dark-2 border border-white-dim hover:border-orange-DEFAULT overflow-hidden flex flex-col transition-colors duration-200"
            >
              {/* Photo */}
              <div className="relative w-full aspect-[3/4] bg-dark-3 overflow-hidden">
                <Image
                  src={photo}
                  alt={name}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  sizes="(max-width: 768px) 50vw, 20vw"
                />
              </div>
              {/* Info */}
              <div className="px-[18px] pt-4 pb-6 border-t-2 border-t-orange-DEFAULT">
                <p className="font-bold text-[14px] text-white mb-1 leading-[1.3]">{name}</p>
                <p className="font-barlow-condensed font-bold text-[10px] tracking-[0.1em] text-orange-DEFAULT uppercase leading-[1.4]">
                  {role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
