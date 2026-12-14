import { ABOUT_HIGHLIGHTS, PERSONAL_INFO } from '../data/resumeData';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <div className="max-w-3xl">
        <p className="text-[13px] font-normal text-[#71717A] dark:text-[#A1A1AA]">
          About
        </p>
        <h2 className="mt-2 text-3xl sm:text-[2.6rem] font-normal tracking-[-0.03em] leading-[1.12] text-[#111111] dark:text-white">
          Clean code, real-world impact.
        </h2>
        <p className="mt-5 text-[15.5px] leading-[1.7] text-[#52525B] dark:text-[#A1A1AA]">
          {PERSONAL_INFO.careerObjective}
        </p>
      </div>

      {/* 4-column soft neutral highlight strip matching screenshot layout */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {ABOUT_HIGHLIGHTS.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl bg-[#F5F5F6] dark:bg-[#141417] border border-black/[0.03] dark:border-white/[0.06] p-6 flex flex-col justify-between min-h-[132px]"
          >
            <span className="text-[12.5px] font-normal text-[#71717A] dark:text-[#A1A1AA]">
              {item.label}
            </span>
            <span className="mt-5 text-[2.25rem] sm:text-[2.5rem] font-light tracking-[-0.03em] leading-none text-[#111111] dark:text-white tabular-nums-clean">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
