const stats = [
  { num: "1,200+", label: "Students Placed" },
  { num: "3+", label: "Years Placement Experience" },
  { num: "8+", label: "Hours of Content" },
  { num: "20+", label: "PDF Resources" },
  { num: "5", label: "Expert Instructors" },
];

export default function StatsBar() {
  return (
    <div className="bg-orange-DEFAULT px-6 md:px-16 flex justify-around items-stretch flex-wrap">
      {stats.map(({ num, label }, i) => (
        <div
          key={label}
          className={`py-7 px-5 flex flex-col items-center gap-1 flex-1 min-w-[140px] ${
            i < stats.length - 1 ? "border-r border-black/15" : ""
          }`}
        >
          <span className="font-barlow-condensed font-black text-[36px] text-black-DEFAULT leading-none">
            {num}
          </span>
          <span className="text-[11px] text-black/60 tracking-[0.05em] text-center">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
