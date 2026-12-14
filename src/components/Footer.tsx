import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO, RESUME_PDF_PATH } from '../data/resumeData';

interface FooterProps {
  onNavigate: (id: string) => void;
}

const FOOTER_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="px-5 sm:px-8 max-w-6xl mx-auto pb-12 pt-4">
      <div className="border-t border-black/[0.08] dark:border-white/[0.08] pt-10 pb-10 flex flex-col md:flex-row md:items-start justify-between gap-8">
        <div>
          <p className="text-[19px] font-normal tracking-[-0.02em] text-[#111111] dark:text-white">
            {PERSONAL_INFO.fullName}
          </p>
          <p className="mt-2.5 text-[13px] leading-[1.6] text-[#71717A] dark:text-[#A1A1AA] max-w-[34ch]">
            Full-stack MERN development, RESTful APIs, and applied AI research.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[13px] text-[#6B7280] dark:text-[#A1A1AA]"
        >
          {FOOTER_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
              className="hover:text-[#111111] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <a
            href={RESUME_PDF_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111111] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Resume
          </a>
        </nav>
      </div>

      <div className="border-t border-black/[0.08] dark:border-white/[0.08] pt-7 flex items-center justify-between gap-4">
        <p className="text-[13px] text-[#71717A] dark:text-[#A1A1AA]">
          © 2026 <span aria-hidden="true">·</span> {PERSONAL_INFO.fullName}
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-[#141417] border border-black/[0.08] dark:border-white/[0.1] text-[13px] font-medium text-[#111111] dark:text-zinc-200 hover:bg-[#F5F5F6] dark:hover:bg-[#1E1E24] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-white"
        >
          <span>Top</span>
          <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.8} />
        </button>
      </div>
    </footer>
  );
}
