"use client";

import { useState } from "react";

const testimonials = [
  {
    stars: "★★★★★",
    quote:
      "I had been job hunting for 4 months with zero results. After going through this program I completely rebuilt how I present myself. Within 3 weeks of finishing I had 2 offers. The Answer Playbook alone was worth the entire price.",
    initial: "A",
    name: "[ Add Student Name ]",
    role: "[ Role — Company ]",
    featured: true,
  },
  {
    stars: "★★★★★",
    quote:
      "The resume template and ATS guide saved me weeks of confusion. I finally understand why my applications were being ignored.",
    initial: "B",
    name: "[ Add Student Name ]",
    role: "[ Role — Company ]",
    featured: false,
  },
  {
    stars: "★★★★★",
    quote:
      "The STAR method section changed everything. I used to ramble. Now every answer has structure. First interview after the course — I got the offer.",
    initial: "C",
    name: "[ Add Student Name ]",
    role: "[ Role — Company ]",
    featured: false,
  },
  {
    stars: "★★★★★",
    quote:
      "As an experienced professional I was sceptical. The salary negotiation and industry-specific sections were things I had never thought about properly.",
    initial: "D",
    name: "[ Add Student Name ]",
    role: "[ Role — Company ]",
    featured: false,
  },
  {
    stars: "★★★★★",
    quote:
      "I went from dreading interviews to genuinely feeling ready for them. That shift in confidence alone has been worth everything.",
    initial: "E",
    name: "[ Add Student Name ]",
    role: "[ Role — Company ]",
    featured: false,
  },
];

export default function Testimonials() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="bg-dark-DEFAULT py-24 md:py-28 px-6 md:px-16">
      <div className="max-w-[1200px] mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-6 h-0.5 bg-orange-DEFAULT flex-shrink-0" />
          <span className="font-barlow-condensed font-bold text-[11px] tracking-[0.25em] text-orange-DEFAULT uppercase">
            Real Results
          </span>
        </div>

        {/* Big number watermark */}
        <p className="font-barlow-condensed font-black text-[clamp(80px,14vw,160px)] text-orange-DEFAULT/[0.05] leading-none uppercase mb-[-20px] select-none">
          20+
        </p>

        <h2 className="font-barlow-condensed font-black uppercase leading-[0.95] text-[clamp(36px,5vw,58px)] mb-12">
          Don&apos;t take<br />
          our word for it.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[3px]">
          {testimonials.map(({ stars, quote, initial, name, role, featured }, i) => (
            <div
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`flex flex-col gap-[18px] bg-dark-2 px-7 py-8 transition-colors duration-200 ${
                featured
                  ? "md:col-span-2 border border-orange-dim border-t-[3px] border-t-orange-DEFAULT"
                  : `border border-white-dim ${hovered === i ? "border-orange-DEFAULT" : ""}`
              }`}
            >
              <span className="text-orange-DEFAULT text-[13px] tracking-[3px]">{stars}</span>
              <p
                className={`leading-[1.75] text-white/78 italic flex-grow ${
                  featured ? "text-[17px]" : "text-[15px]"
                }`}
              >
                &ldquo;{quote}&rdquo;
              </p>
              <div className="flex items-center gap-3.5 mt-auto">
                <div className="w-[42px] h-[42px] bg-orange-DEFAULT/10 border border-orange-dim flex items-center justify-center font-barlow-condensed font-black text-[16px] text-orange-DEFAULT flex-shrink-0">
                  {initial}
                </div>
                <div>
                  <p className="font-bold text-[14px] text-white">{name}</p>
                  <p className="text-[11px] text-gray-DEFAULT mt-0.5">{role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center mt-8 font-barlow-condensed font-bold text-[11px] tracking-[0.15em] text-gray-DEFAULT uppercase">
          [ Replace placeholder cards with real testimonials from your cohort ]
        </p>
      </div>
    </section>
  );
}
