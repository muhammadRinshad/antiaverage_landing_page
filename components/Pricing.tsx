import Link from "next/link";

const included = [
  "8+ hours of video content across 6 structured modules",
  "32 lessons — self-paced, go at your own speed",
  "20+ PDF resources, templates, and assignments",
  "ATS Resume Template",
  "30-Question Answer Playbook with example answers",
  "STAR Method Reference Card",
  "Industry Insider Guide — 7 sectors covered",
  "Post-Interview Checklist",
  "Lifetime access — revisit before every interview",
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-black-DEFAULT py-24 md:py-28 px-6 md:px-16">
      <div className="max-w-[1200px] mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-6 h-0.5 bg-orange-DEFAULT flex-shrink-0" />
          <span className="font-barlow-condensed font-bold text-[11px] tracking-[0.25em] text-orange-DEFAULT uppercase">
            Enroll Today
          </span>
        </div>

        <h2 className="font-barlow-condensed font-black uppercase leading-[0.95] text-[clamp(36px,5vw,58px)] mb-16 text-center">
          One investment.<br />
          Lifetime of confidence.
        </h2>

        {/* Card */}
        <div className="max-w-[640px] mx-auto bg-dark-2 border border-orange-dim border-t-4 border-t-orange-DEFAULT relative">
          {/* Badge */}
          <span className="absolute top-[-1px] right-8 bg-orange-DEFAULT text-black-DEFAULT font-barlow-condensed font-extrabold text-[11px] tracking-[0.15em] uppercase px-[18px] py-1.5">
            Early Access
          </span>

          <div className="px-12 md:px-[48px] pt-[52px] pb-[44px]">
            {/* Name */}
            <p className="font-barlow-condensed font-black text-[30px] uppercase tracking-[0.03em] mb-1.5">
              The Confident Candidate
            </p>
            <p className="text-[11px] text-gray-DEFAULT tracking-[0.18em] uppercase mb-9">
              Anti-Average · HACA Life School
            </p>

            {/* Price */}
            <div className="flex items-baseline gap-4 mb-1.5">
              <span className="font-barlow-condensed text-[24px] text-gray-DEFAULT line-through font-semibold">
                ₹X,XXX
              </span>
              <span className="font-barlow-condensed font-black text-[64px] text-orange-DEFAULT leading-none">
                ₹X,XXX
              </span>
            </div>
            <p className="text-[12px] text-gray-DEFAULT tracking-[0.05em] mb-8">
              [ Update with final price after cohort ]
            </p>

            <div className="h-px bg-white/[0.07] mb-7" />

            {/* Includes */}
            <p className="font-barlow-condensed font-bold text-[11px] tracking-[0.2em] text-gray-DEFAULT uppercase mb-4">
              Everything Included
            </p>
            <ul className="flex flex-col gap-2.5 mb-9">
              {included.map((item) => (
                <li key={item} className="text-[14px] text-white/72 flex items-center gap-3">
                  <span className="text-orange-DEFAULT font-bold flex-shrink-0">→</span>
                  {item}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <Link
              href="https://learn.harisandcoacademy.com/learn/fast-checkout/259507?priceId=250237"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-orange-DEFAULT hover:bg-orange-light text-black-DEFAULT text-center font-barlow-condensed font-black text-[17px] tracking-[0.1em] uppercase py-[18px] transition-all duration-200 hover:shadow-[0_8px_32px_rgba(255,122,0,0.3)]"
            >
              Enroll Now — [ Add Price ]
            </Link>

            {/* Meta */}
            <div className="flex justify-center flex-wrap gap-7 mt-5">
              {["Secure Payment", "Instant Access", "Lifetime Access", "Self-Paced"].map((m) => (
                <span
                  key={m}
                  className="font-barlow-condensed font-bold text-[11px] tracking-[0.1em] text-gray-DEFAULT uppercase"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
