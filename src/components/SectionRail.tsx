interface SectionRailProps {
  sections: { id: string; label: string }[];
  activeSection: string;
  onNavigate: (id: string) => void;
}

export default function SectionRail({
  sections,
  activeSection,
  onNavigate,
}: SectionRailProps) {
  return (
    <aside
      aria-label="Section progress"
      className="hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 flex-col gap-3.5"
    >
      {sections.map((section) => {
        const isActive = activeSection === section.id;
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => onNavigate(section.id)}
            aria-label={`Jump to ${section.label}`}
            title={section.label}
            className="group py-1 pr-3 flex items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] dark:focus-visible:outline-white"
          >
            <span
              className={`block transition-all duration-200 rounded-full ${
                isActive
                  ? 'w-7 h-[2px] bg-[#111111] dark:bg-white'
                  : 'w-3.5 h-[1.5px] bg-black/20 dark:bg-white/25 group-hover:w-5 group-hover:bg-black/50 dark:group-hover:bg-white/60'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
