import {
  Home,
  FolderGit2,
  FlaskConical,
  Cpu,
  GraduationCap,
  FileText,
  Mail,
  Moon,
  Sun,
  Briefcase,
} from 'lucide-react';
import { RESUME_PDF_PATH } from '../data/resumeData';

interface FloatingNavProps {
  activeSection: string;
  isScrolled: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenContact: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'research', label: 'Research', icon: FlaskConical },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'education', label: 'Education', icon: GraduationCap },
];

export default function FloatingNav({
  activeSection,
  isScrolled,
  isDark,
  onToggleTheme,
  onOpenContact,
  onNavigate,
}: FloatingNavProps) {
  return (
    <header className="fixed top-4 inset-x-0 z-40 pointer-events-none px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Left spacer to keep floating pill optically centered on desktop */}
        <div className="hidden lg:block w-10 shrink-0" aria-hidden="true" />

        {/* Centered floating pill bar + Contact me CTA */}
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto mx-auto flex items-center gap-2 sm:gap-2.5 max-w-full"
        >
          <div className="flex items-center gap-0.5 sm:gap-1 px-1.5 py-1.5 rounded-full bg-white/90 dark:bg-[#141417]/90 backdrop-blur-md border border-black/[0.06] dark:border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.4)] overflow-x-auto no-scrollbar">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                activeSection === item.id ||
                (item.id === 'home' && activeSection === 'about');

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-label={item.label}
                  aria-current={isActive ? 'page' : undefined}
                  title={item.label}
                  className={`flex items-center gap-1.5 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-white ${
                    isScrolled ? 'px-2.5 sm:px-3 py-2' : 'px-2.5 sm:px-3 py-2'
                  } ${
                    isActive
                      ? 'bg-[#F3F3F5] dark:bg-white/12 text-[#111111] dark:text-white'
                      : 'text-[#6B7280] dark:text-[#A1A1AA] hover:text-[#111111] dark:hover:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.05]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                  <span
                    className={`transition-all duration-200 ${
                      isScrolled ? 'hidden md:inline' : 'hidden'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}

            <a
              href={RESUME_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Resume PDF"
              title="Resume PDF"
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 text-[#6B7280] dark:text-[#A1A1AA] hover:text-[#111111] dark:hover:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.05] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-white"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
              <span className={isScrolled ? 'hidden md:inline' : 'hidden'}>
                Resume
              </span>
            </a>
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            className="flex items-center gap-2 pl-1.5 pr-3.5 sm:pr-4 py-1.5 rounded-full bg-[#111111] dark:bg-white text-white dark:text-[#111111] text-[13px] font-medium whitespace-nowrap shrink-0 shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:bg-[#27272A] dark:hover:bg-zinc-200 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-white"
          >
            <span className="w-7 h-7 rounded-full bg-white dark:bg-[#111111] text-[#111111] dark:text-white flex items-center justify-center shrink-0">
              <Mail className="w-3.5 h-3.5" strokeWidth={1.9} />
            </span>
            <span>Contact me</span>
          </button>
        </nav>

        {/* Top-right theme toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="pointer-events-auto w-10 h-10 rounded-full bg-[#F5F5F6] dark:bg-[#18181B] border border-black/[0.06] dark:border-white/[0.08] text-[#111111] dark:text-white flex items-center justify-center shrink-0 shadow-xs hover:bg-[#EAEAEF] dark:hover:bg-[#27272A] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-white"
        >
          {isDark ? (
            <Sun className="w-4 h-4" strokeWidth={1.8} />
          ) : (
            <Moon className="w-4 h-4" strokeWidth={1.8} />
          )}
        </button>
      </div>
    </header>
  );
}
