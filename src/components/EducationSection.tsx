import { EDUCATION, REFERENCES } from '../data/resumeData';

export default function EducationSection() {
  return (
    <section
      id="education"
      className="py-16 sm:py-20 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <p className="text-[13px] font-normal text-[#71717A] dark:text-[#A1A1AA]">
        Education
      </p>
      <h2 className="mt-2 text-3xl sm:text-[2.6rem] font-normal tracking-[-0.03em] leading-[1.12] text-[#111111] dark:text-white">
        Education and credentials.
      </h2>

      {/* Degree Block */}
      <div className="mt-10 rounded-2xl bg-[#F5F5F6] dark:bg-[#141417] border border-black/[0.03] dark:border-white/[0.06] p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <div>
            <h3 className="text-xl sm:text-[1.4rem] font-normal tracking-[-0.02em] text-[#111111] dark:text-white">
              {EDUCATION.degree}
            </h3>
            <p className="mt-1 text-[14.5px] text-[#52525B] dark:text-zinc-300">
              {EDUCATION.institution}
            </p>
          </div>
          <span className="font-mono-tabular text-[13px] text-[#71717A] dark:text-[#A1A1AA] whitespace-nowrap">
            {EDUCATION.period}
          </span>
        </div>

        <div className="mt-6 pt-5 border-t border-black/[0.06] dark:border-white/[0.07]">
          <p className="text-[12.5px] text-[#71717A] dark:text-[#A1A1AA]">
            Relevant coursework
          </p>
          <p className="mt-2 text-[14.5px] leading-[1.7] text-[#111111] dark:text-zinc-200">
            {EDUCATION.coursework.join(' · ')}
          </p>
        </div>
      </div>

      {/* References */}
      <div className="mt-12">
        <p className="text-[13px] font-normal text-[#71717A] dark:text-[#A1A1AA]">
          References
        </p>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          {REFERENCES.map((ref) => (
            <div
              key={ref.id}
              className="rounded-2xl bg-[#F5F5F6] dark:bg-[#141417] border border-black/[0.03] dark:border-white/[0.06] p-6"
            >
              <h3 className="text-[16px] font-medium text-[#111111] dark:text-white">
                {ref.name}
              </h3>
              <p className="mt-1 text-[13.5px] text-[#52525B] dark:text-zinc-400">
                {ref.role}
              </p>
              <div className="mt-4 pt-3 border-t border-black/[0.06] dark:border-white/[0.07] flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#71717A] dark:text-[#A1A1AA]">
                <a
                  href={`mailto:${ref.email}`}
                  className="hover:text-[#111111] dark:hover:text-white transition-colors"
                >
                  {ref.email}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={`tel:${ref.phone}`}
                  className="font-mono-tabular hover:text-[#111111] dark:hover:text-white transition-colors"
                >
                  {ref.phone}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
