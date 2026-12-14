import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { RESEARCH_PROJECTS } from '../data/resumeData';

export default function ResearchSection() {
  const [expandedId, setExpandedId] = useState<string | null>(
    RESEARCH_PROJECTS[0].id
  );

  return (
    <section
      id="research"
      className="py-16 sm:py-20 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <p className="text-[13px] font-normal text-[#71717A] dark:text-[#A1A1AA]">
        Research projects
      </p>
      <h2 className="mt-2 text-3xl sm:text-[2.6rem] font-normal tracking-[-0.03em] leading-[1.12] text-[#111111] dark:text-white">
        Two applied AI systems.
      </h2>

      {/* Numbered hairline list matching Screenshot 2's editorial structure */}
      <div className="mt-10 border-t border-black/[0.08] dark:border-white/[0.08]">
        {RESEARCH_PROJECTS.map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <div
              key={item.id}
              className="border-b border-black/[0.08] dark:border-white/[0.08]"
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                className="w-full py-7 grid grid-cols-[44px_1fr_auto] sm:grid-cols-[72px_1fr_auto] gap-3 sm:gap-6 items-start text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-white"
              >
                <span className="font-mono-tabular text-xs text-[#71717A] dark:text-[#A1A1AA] pt-1.5">
                  {item.index}
                </span>

                <div>
                  <h3 className="text-xl sm:text-[1.45rem] font-normal tracking-[-0.02em] leading-[1.25] text-[#111111] dark:text-white group-hover:opacity-75 transition-opacity">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] text-[#71717A] dark:text-[#A1A1AA]">
                    {item.meta}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className={`mt-1.5 w-8 h-8 rounded-full bg-[#F5F5F6] dark:bg-[#18181B] text-[#111111] dark:text-zinc-200 flex items-center justify-center transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                >
                  <ChevronDown className="w-4 h-4" strokeWidth={1.75} />
                </span>
              </button>

              {isOpen && (
                <div className="pb-7 pl-[56px] sm:pl-[96px] pr-4 sm:pr-12 space-y-5">
                  <ul className="space-y-2.5 text-[15px] leading-[1.65] text-[#52525B] dark:text-zinc-300 list-disc pl-5 max-w-3xl">
                    {item.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 max-w-3xl">
                    {item.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl bg-[#F5F5F6] dark:bg-[#141417] border border-black/[0.03] dark:border-white/[0.06] px-4 py-3"
                      >
                        <p className="text-[11.5px] text-[#71717A] dark:text-[#A1A1AA]">
                          {metric.label}
                        </p>
                        <p className="mt-1 text-lg font-normal tracking-tight text-[#111111] dark:text-white tabular-nums-clean">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
