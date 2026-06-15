"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-[68px] px-6 md:px-16 flex justify-between items-center transition-all duration-300 border-b border-orange-dim ${
        scrolled
          ? "bg-black/98 backdrop-blur-[20px]"
          : "bg-black/96 backdrop-blur-[20px]"
      }`}
    >
      {/* Brand */}
      <div className="flex flex-col gap-0.5">
        <span className="font-barlow-condensed font-black text-xl tracking-[0.06em] text-orange-DEFAULT uppercase leading-none">
          Anti-Average
        </span>
        <span className="text-[10px] tracking-[0.2em] text-gray-DEFAULT uppercase">
          by HACA Life School
        </span>
      </div>

      {/* CTA */}
      <Link
        href="https://learn.harisandcoacademy.com/learn/fast-checkout/259507?priceId=250237"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-orange-DEFAULT hover:bg-orange-light text-black-DEFAULT font-barlow-condensed font-black text-[13px] tracking-[0.12em] uppercase px-7 py-3 transition-all duration-200 hover:-translate-y-px"
      >
        Enroll Now
      </Link>
    </nav>
  );
}
