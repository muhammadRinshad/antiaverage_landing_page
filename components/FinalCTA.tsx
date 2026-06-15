import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="bg-orange-DEFAULT py-24 md:py-28 px-6 md:px-16 text-center relative overflow-hidden">
      {/* Watermark */}
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-barlow-condensed font-black text-[clamp(80px,18vw,200px)] text-black/[0.06] whitespace-nowrap pointer-events-none select-none">
        GET HIRED
      </span>

      <div className="relative z-10">
        <h2 className="font-barlow-condensed font-black uppercase leading-[0.92] text-black-DEFAULT text-[clamp(36px,7vw,80px)] mb-5">
          If You&apos;re Still Reading,<br />
          You Already Know<br />
          You Need This.
        </h2>
        <p className="text-[16px] text-black/60 mb-11 font-normal max-w-[600px] mx-auto leading-[1.7]">
          Kerala&apos;s first end-to-end interview program. Built by the people who do the hiring.<br />
          The only question is — how much longer will you wait?
        </p>

        <Link
          href="https://learn.harisandcoacademy.com/learn/fast-checkout/259507?priceId=250237"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-black-DEFAULT hover:bg-dark-2 text-white-DEFAULT font-barlow-condensed font-black text-[16px] tracking-[0.1em] uppercase px-[52px] py-[18px] transition-all duration-200 hover:-translate-y-0.5"
        >
          Enroll Now
        </Link>
      </div>
    </section>
  );
}
