export default function Footer() {
  return (
    <footer className="bg-dark-DEFAULT border-t border-white/[0.06] px-6 md:px-16 py-11">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center flex-wrap gap-5">
        {/* Brand */}
        <div>
          <p className="font-barlow-condensed font-black text-[22px] text-orange-DEFAULT uppercase tracking-[0.06em] leading-none">
            Anti-Average
          </p>
          <p className="text-[10px] tracking-[0.2em] text-gray-DEFAULT uppercase mt-0.5">
            A HACA Life School Vertical · The Confident Candidate
          </p>
        </div>

        {/* Copyright */}
        <p className="text-[11px] text-gray-DEFAULT tracking-[0.05em]">
          © 2025 HACA Life School. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
