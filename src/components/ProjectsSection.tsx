import { useEffect, useState } from 'react';
import { ArrowUpRight, Image as ImageIcon, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/resumeData';

type FilterCategory = 'All' | 'Full-Stack' | 'Frontend' | 'Backend';

const FILTERS: FilterCategory[] = ['All', 'Full-Stack', 'Frontend', 'Backend'];

export default function ProjectsSection() {
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const visibleProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-[13px] font-normal text-[#71717A] dark:text-[#A1A1AA]">
            Selected projects
          </p>
          <h2 className="mt-2 text-3xl sm:text-[2.6rem] font-normal tracking-[-0.03em] leading-[1.12] text-[#111111] dark:text-white">
            Four applications built end to end.
          </h2>
        </div>

        {/* Interactive filter segmented control */}
        <div
          role="tablist"
          aria-label="Filter projects by stack"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F5F5F6] dark:bg-[#141417] border border-black/[0.04] dark:border-white/[0.07] self-start md:self-auto"
        >
          {FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-white ${
                  active
                    ? 'bg-white dark:bg-[#27272A] text-[#111111] dark:text-white shadow-xs'
                    : 'text-[#6B7280] dark:text-[#A1A1AA] hover:text-[#111111] dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2-Column Minimalist Project Grid */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="group rounded-2xl bg-[#F5F5F6] dark:bg-[#141417] border border-black/[0.04] dark:border-white/[0.07] p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200 hover:bg-[#EFEFF2] dark:hover:bg-[#1A1A1F]"
          >
            <div>
              {/* Clearly marked visual placeholder area for project screenshot */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`Inspect ${project.title} details`}
                className="w-full aspect-[16/9] rounded-xl bg-white dark:bg-[#0D0D10] border border-black/[0.06] dark:border-white/[0.07] mb-5 flex flex-col items-center justify-center gap-2 px-4 text-center cursor-pointer transition-colors duration-200 group-hover:border-black/[0.12] dark:group-hover:border-white/[0.14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-white"
              >
                <ImageIcon
                  className="w-5 h-5 text-[#9CA3AF] dark:text-zinc-500"
                  strokeWidth={1.6}
                />
                <span className="text-[11.5px] font-mono-tabular text-[#71717A] dark:text-zinc-400">
                  {project.screenshotPlaceholderLabel}
                </span>
              </button>

              <div className="flex items-center justify-between gap-4">
                <span className="font-mono-tabular text-xs text-[#71717A] dark:text-[#A1A1AA]">
                  {project.index} <span aria-hidden="true">·</span> {project.category}
                </span>
              </div>

              <h3 className="mt-2.5 text-xl sm:text-[1.35rem] font-normal tracking-[-0.02em] text-[#111111] dark:text-white">
                {project.title}
              </h3>

              {/* Unboxed metadata with middot separators */}
              <p className="mt-1.5 text-[12.5px] text-[#71717A] dark:text-[#A1A1AA]">
                {project.stack.join(' · ')}
              </p>

              <p className="mt-4 text-[14.5px] leading-[1.65] text-[#52525B] dark:text-zinc-300">
                {project.summary}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-black/[0.06] dark:border-white/[0.07] flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="text-[13px] font-medium text-[#111111] dark:text-white hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-white"
              >
                View details
              </button>

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#111111] dark:text-white hover:text-[#52525B] dark:hover:text-zinc-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-white"
              >
                <span>GitHub repo</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.9} />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Accessible Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#111114] border border-black/[0.08] dark:border-white/[0.1] p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-tabular text-xs text-[#71717A] dark:text-[#A1A1AA]">
                  {selectedProject.index} · {selectedProject.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-2xl font-normal tracking-[-0.025em] text-[#111111] dark:text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="w-9 h-9 rounded-full bg-[#F5F5F6] dark:bg-[#1E1E24] text-[#111111] dark:text-white flex items-center justify-center hover:bg-[#E7E7EA] dark:hover:bg-[#2A2A32] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 w-full aspect-[16/9] rounded-2xl bg-[#F5F5F6] dark:bg-[#18181D] border border-black/[0.06] dark:border-white/[0.08] flex flex-col items-center justify-center gap-2 p-6 text-center">
              <ImageIcon className="w-6 h-6 text-[#9CA3AF] dark:text-zinc-500" />
              <p className="text-xs font-mono-tabular text-[#71717A] dark:text-zinc-400">
                {selectedProject.screenshotPlaceholderLabel}
              </p>
              <p className="text-[11px] text-[#9CA3AF] dark:text-zinc-500">
                Replace this placeholder with a live screenshot or architecture diagram.
              </p>
            </div>

            <div className="mt-6">
              <p className="text-[12.5px] font-medium text-[#71717A] dark:text-[#A1A1AA]">
                Technology stack
              </p>
              <p className="mt-1 text-[14px] text-[#111111] dark:text-zinc-200">
                {selectedProject.stack.join(' · ')}
              </p>
            </div>

            <div className="mt-5 space-y-2.5">
              <p className="text-[12.5px] font-medium text-[#71717A] dark:text-[#A1A1AA]">
                Implementation highlights
              </p>
              <ul className="space-y-2 text-[14.5px] leading-[1.65] text-[#52525B] dark:text-zinc-300 list-disc pl-5">
                {selectedProject.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-5 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] dark:bg-white text-white dark:text-[#111111] text-[13px] font-medium hover:bg-[#27272A] dark:hover:bg-zinc-200 transition-colors"
              >
                <span>Open repository on GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-full text-[13px] font-medium text-[#6B7280] dark:text-zinc-400 hover:text-[#111111] dark:hover:text-white cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
