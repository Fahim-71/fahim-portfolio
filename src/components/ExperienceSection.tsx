import { EXPERIENCES, LEADERSHIP } from '../data/resumeData';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-16 sm:py-20 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <p className="text-[13px] font-normal text-[#71717A] dark:text-[#A1A1AA]">
        Experience
      </p>
      <h2 className="mt-2 text-3xl sm:text-[2.6rem] font-normal tracking-[-0.03em] leading-[1.12] text-[#111111] dark:text-white">
        Where I&apos;ve contributed.
      </h2>

      {/* Professional Experience */}
      <div className="mt-10 border-t border-black/[0.08] dark:border-white/[0.08]">
        {EXPERIENCES.map((exp, idx) => (
          <div
            key={exp.id}
            className="py-7 border-b border-black/[0.08] dark:border-white/[0.08] grid grid-cols-1 md:grid-cols-[72px_1fr_auto] gap-3 md:gap-8 items-start"
          >
            <span className="font-mono-tabular text-xs text-[#71717A] dark:text-[#A1A1AA] pt-1">
              {String(idx + 1).padStart(2, '0')}
            </span>

            <div>
              <h3 className="text-xl sm:text-[1.35rem] font-normal tracking-[-0.02em] text-[#111111] dark:text-white">
                {exp.role}
              </h3>
              <p className="mt-1 text-[13px] text-[#71717A] dark:text-[#A1A1AA]">
                {exp.organization} <span aria-hidden="true">·</span> {exp.type}
              </p>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#52525B] dark:text-zinc-300 max-w-2xl">
                {exp.description}
              </p>
            </div>

            <span className="text-[13px] text-[#71717A] dark:text-[#A1A1AA] md:pt-1 whitespace-nowrap">
              {exp.type}
            </span>
          </div>
        ))}
      </div>

      {/* Leadership & Activities */}
      <div className="mt-12">
        <p className="text-[13px] font-normal text-[#71717A] dark:text-[#A1A1AA]">
          Leadership &amp; Activities
        </p>
        <div className="mt-4 border-t border-black/[0.08] dark:border-white/[0.08]">
          {LEADERSHIP.map((item) => (
            <div
              key={item.id}
              className="py-4 border-b border-black/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
            >
              <span className="text-[15.5px] font-normal text-[#111111] dark:text-white">
                {item.role}
              </span>
              <span className="text-[13px] text-[#71717A] dark:text-[#A1A1AA] whitespace-nowrap">
                {item.date}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
