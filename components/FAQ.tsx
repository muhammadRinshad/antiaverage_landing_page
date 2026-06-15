"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Is this for freshers or experienced professionals?",
    a: "Both. The program serves fresh graduates entering the job market for the first time as well as experienced professionals targeting better roles. Where guidance differs — resume length, answer frameworks, and strategy — both versions are included clearly inside the program.",
  },
  {
    q: "How is this different from free YouTube videos on interview prep?",
    a: "YouTube gives you fragments. This gives you a complete system built in one sequence by people with direct placement experience. Every lesson connects to the next. You also get 20+ PDF resources and templates you actually use — not just watch. This is Kerala's first program of this scope built specifically for this market.",
  },
  {
    q: "Will I get a certificate after completing the course?",
    a: "Yes. You will receive a certificate of completion from HACA Life School upon finishing the program. This can be added to your LinkedIn profile and resume.",
  },
  {
    q: "What if I enroll and cannot finish it immediately?",
    a: "No problem. You have lifetime access. Go at your own pace. Come back to specific modules before any interview. The program is designed to be used repeatedly — not consumed once and forgotten.",
  },
  {
    q: "When do I get access after payment?",
    a: "Immediately. As soon as your payment is confirmed you receive access to the full program on Learnyst. You can start within minutes of enrolling.",
  },
  {
    q: "I have a gap in my employment history. Is this still relevant for me?",
    a: "Yes — there is a dedicated section in the Bonus module specifically for people with gaps, career changers, people returning after a break, and those switching industries. You are not an edge case. You are covered.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="bg-dark-DEFAULT py-24 md:py-28 px-6 md:px-16">
      <div className="max-w-[1200px] mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-6 h-0.5 bg-orange-DEFAULT flex-shrink-0" />
          <span className="font-barlow-condensed font-bold text-[11px] tracking-[0.25em] text-orange-DEFAULT uppercase">
            Questions
          </span>
        </div>

        <h2 className="font-barlow-condensed font-black uppercase leading-[0.95] text-[clamp(36px,5vw,58px)] mb-16">
          Frequently asked.
        </h2>

        <div className="max-w-[780px] mx-auto flex flex-col gap-[3px]">
          {faqs.map(({ q, a }, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={q}
                className={`bg-dark-2 overflow-hidden transition-colors duration-200 ${
                  isOpen ? "border border-orange-DEFAULT" : "border border-white-dim"
                }`}
              >
                {/* Question */}
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex justify-between items-center gap-5 px-7 py-[22px] text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-[15px] text-white leading-[1.4]">
                    {q}
                  </span>
                  <span
                    className={`text-orange-DEFAULT text-[22px] flex-shrink-0 transition-transform duration-200 leading-none ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-[300px]" : "max-h-0"
                  }`}
                >
                  <div className="px-7 pt-[18px] pb-[22px] border-t border-white/[0.06]">
                    <p className="text-[14px] text-white/55 leading-[1.8]">{a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
