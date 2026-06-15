"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";

const includes = [
  "ATS Resume Template",
  "30-Question Answer Playbook",
  "STAR Method Reference Card",
  "Industry Insider Guide — 7 sectors",
  "Post-Interview Checklist",
];

export default function Hero() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    const els = contentRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="min-h-screen bg-dark-DEFAULT relative overflow-hidden flex items-center pt-[68px]">
      {/* Team photo – right half */}
      <div className="absolute top-0 right-0 w-full md:w-[52%] h-[50%] md:h-full">
        <Image
          src="/images/team-hero.jpg"
          alt="Anti-Average team"
          fill
          priority
          className="object-cover object-top hero-photo-mask-mobile md:hero-photo-mask"
          sizes="(max-width: 768px) 100vw, 52vw"
        />
        <div className="absolute inset-0 md:hidden bg-gradient-to-t from-dark-DEFAULT via-dark-DEFAULT/60 to-transparent" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-dark-DEFAULT via-dark-DEFAULT/0 to-transparent w-[30%]" />
      </div>

      {/* Orange ambient glow */}
      <div className="absolute top-[10%] right-[5%] w-[400px] h-[400px] bg-orange-glow pointer-events-none z-0 animate-pulse-glow" />

      {/* Left content */}
      <div ref={contentRef} className="relative z-10 px-6 md:px-16 pt-16 pb-[320px] md:py-[60px] md:max-w-[52%] w-full">
        {/* Eyebrow */}
        <div className="reveal flex items-center gap-2.5 mb-7">
          <span className="bg-orange-DEFAULT text-black-DEFAULT font-barlow-condensed font-extrabold text-[10px] tracking-[0.18em] uppercase px-3.5 py-1.5">
            Anti-Average
          </span>
          <span className="text-[11px] tracking-[0.18em] text-gray-DEFAULT uppercase">
            by HACA Life School
          </span>
        </div>

        {/* H1 */}
        <h1 className="reveal font-barlow-condensed font-black uppercase leading-[0.92] tracking-[-0.01em] mb-6 text-[clamp(48px,5.5vw,82px)]">
          You&apos;re<br />
          <span className="text-outline-white">Not Losing</span><br />
          Jobs Because<br />
          You&apos;re <span className="text-orange-DEFAULT">Unqualified.</span>
        </h1>

        {/* Kerala tag */}
        <div className="reveal flex items-center gap-2.5 mb-6">
          <span className="w-7 h-0.5 bg-orange-DEFAULT" />
          <span className="text-[11px] tracking-[0.12em] text-white/50 uppercase font-barlow-condensed font-bold">
            Kerala&apos;s First End-to-End Interview Program
          </span>
        </div>

        {/* Sub */}
        <p className="reveal text-base text-white/55 leading-[1.7] font-light mb-9 max-w-[440px]">
          You&apos;re losing them because you{" "}
          <strong className="text-white font-bold">don&apos;t know how to show up.</strong>
          <br /><br />
          The Confident Candidate is built by the people who do the hiring — to show you exactly what gets you selected.
        </p>

        {/* CTAs */}
        <div className="reveal flex flex-wrap gap-4 items-center mb-12">
          <Link
            href="https://learn.harisandcoacademy.com/learn/fast-checkout/259507?priceId=250237"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-orange-DEFAULT hover:bg-orange-light text-black-DEFAULT font-barlow-condensed font-black text-[15px] tracking-[0.1em] uppercase px-9 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(255,122,0,0.35)]"
          >
            Enroll Now
          </Link>
          <a
            href="#modules"
            className="inline-block bg-transparent text-white-DEFAULT border border-white/[0.18] hover:border-orange-DEFAULT hover:text-orange-DEFAULT font-barlow-condensed font-bold text-[15px] tracking-[0.1em] uppercase px-8 py-[14px] transition-all duration-200"
          >
            See What&apos;s Inside
          </a>
        </div>

        {/* Includes list */}
        <div className="reveal flex flex-col gap-2">
          {includes.map((item) => (
            <div key={item} className="flex items-center gap-2.5 text-[13px] text-white/60">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-DEFAULT flex-shrink-0" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
