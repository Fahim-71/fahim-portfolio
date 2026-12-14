import { ArrowUpRight, Github, Linkedin, Mail, Phone, User } from 'lucide-react';
import { PERSONAL_INFO, RESUME_PDF_PATH } from '../data/resumeData';

interface HeroSectionProps {
  onNavigate: (id: string) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="pt-28 sm:pt-36 pb-20 sm:pb-24 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_auto_1fr] items-center gap-10 lg:gap-12">
        {/* Left Column: Oversized Typographic Display + Dual CTAs */}
        <div className="flex flex-col items-start">
          <h1 className="text-[2.6rem] sm:text-[3.25rem] lg:text-[3.5rem] font-normal tracking-[-0.035em] leading-[1.06] text-[#111111] dark:text-white max-w-[14ch]">
            {PERSONAL_INFO.heroHeadline}
          </h1>

          <div className="mt-8 flex flex-col items-start gap-3">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="flex items-center gap-2.5 pl-1.5 pr-5 py-1.5 rounded-full bg-[#111111] dark:bg-white text-white dark:text-[#111111] text-[13.5px] font-medium whitespace-nowrap shrink-0 hover:bg-[#27272A] dark:hover:bg-zinc-200 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-white"
            >
              <span className="w-7 h-7 rounded-full bg-white dark:bg-[#111111] text-[#111111] dark:text-white flex items-center justify-center shrink-0">
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
              </span>
              <span>Selected projects</span>
            </button>

            <a
              href={RESUME_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-white dark:bg-[#141417] text-[#111111] dark:text-zinc-100 text-[13.5px] font-medium whitespace-nowrap shrink-0 border border-black/[0.08] dark:border-white/[0.1] shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:bg-[#F5F5F6] dark:hover:bg-[#1E1E24] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-white"
            >
              View resume PDF
            </a>
          </div>
        </div>

        {/* Center Column: Studio Portrait Frame (Clearly Marked Placeholder) */}
        <div className="flex justify-center">
          <div
            role="img"
            aria-label="Portrait photo placeholder for Mohammed Fahim"
            className="relative w-[260px] sm:w-[290px] lg:w-[300px] aspect-[4/5] rounded-[24px] bg-[#0B0B0D] dark:bg-[#141417] border border-black/[0.08] dark:border-white/[0.08] overflow-hidden flex flex-col items-center justify-between p-6 select-none shadow-[0_12px_36px_rgba(0,0,0,0.08)]"
          >
            <div className="w-full flex items-center justify-between text-[11px] font-mono-tabular text-zinc-500">
              <span>PORTRAIT</span>
              <span>PLACEHOLDER</span>
            </div>

            <div className="flex flex-col items-center text-center gap-4 my-auto">
              <div className="w-24 h-24 rounded-full bg-white/[0.06] border border-white/[0.12] flex items-center justify-center text-zinc-200">
                <User className="w-10 h-10 stroke-[1.4]" />
              </div>
              <div className="space-y-1">
                <p className="text-lg font-medium tracking-tight text-white">
                  {PERSONAL_INFO.fullName}
                </p>
                <p className="text-xs text-zinc-400">
                  Add headshot asset here
                </p>
              </div>
            </div>

            <div className="w-full pt-3 border-t border-white/[0.08] text-center">
              <span className="text-[11px] font-mono-tabular text-zinc-400">
                /assets/portrait.jpg
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Greeting, Role, Bio, Circular Contact Links */}
        <div className="flex flex-col items-start lg:pl-4">
          <p className="text-[13px] font-normal text-[#71717A] dark:text-[#A1A1AA]">
            Hi, I&apos;m {PERSONAL_INFO.firstName}
          </p>

          <h2 className="mt-2.5 text-[15.5px] sm:text-[16.5px] font-medium tracking-[-0.01em] leading-[1.45] text-[#111111] dark:text-white">
            {PERSONAL_INFO.title}
          </h2>
          <p className="mt-0.5 text-[13.5px] text-[#52525B] dark:text-zinc-400">
            {PERSONAL_INFO.degreeLine}
          </p>

          <p className="mt-4 text-[14px] leading-[1.65] text-[#6B7280] dark:text-[#A1A1AA] max-w-[38ch]">
            {PERSONAL_INFO.heroBio}
          </p>

          <div className="mt-6 flex items-center gap-2.5">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title={PERSONAL_INFO.githubHandle}
              className="w-10 h-10 rounded-full bg-[#F5F5F6] dark:bg-[#18181B] border border-black/[0.05] dark:border-white/[0.08] text-[#111111] dark:text-zinc-200 flex items-center justify-center hover:bg-[#E7E7EA] dark:hover:bg-[#27272A] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-white"
            >
              <Github className="w-4 h-4" strokeWidth={1.75} />
            </a>

            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title={PERSONAL_INFO.linkedinHandle}
              className="w-10 h-10 rounded-full bg-[#F5F5F6] dark:bg-[#18181B] border border-black/[0.05] dark:border-white/[0.08] text-[#111111] dark:text-zinc-200 flex items-center justify-center hover:bg-[#E7E7EA] dark:hover:bg-[#27272A] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-white"
            >
              <Linkedin className="w-4 h-4" strokeWidth={1.75} />
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Send email"
              title={PERSONAL_INFO.email}
              className="w-10 h-10 rounded-full bg-[#F5F5F6] dark:bg-[#18181B] border border-black/[0.05] dark:border-white/[0.08] text-[#111111] dark:text-zinc-200 flex items-center justify-center hover:bg-[#E7E7EA] dark:hover:bg-[#27272A] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-white"
            >
              <Mail className="w-4 h-4" strokeWidth={1.75} />
            </a>

            <a
              href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
              aria-label="Call phone number"
              title={PERSONAL_INFO.phone}
              className="w-10 h-10 rounded-full bg-[#F5F5F6] dark:bg-[#18181B] border border-black/[0.05] dark:border-white/[0.08] text-[#111111] dark:text-zinc-200 flex items-center justify-center hover:bg-[#E7E7EA] dark:hover:bg-[#27272A] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-white"
            >
              <Phone className="w-4 h-4" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
