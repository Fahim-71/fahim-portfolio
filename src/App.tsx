import { useCallback, useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import ContactModal from './components/ContactModal';
import ContactSection from './components/ContactSection';
import EducationSection from './components/EducationSection';
import ExperienceSection from './components/ExperienceSection';
import FloatingNav from './components/FloatingNav';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import ResearchSection from './components/ResearchSection';
import SectionRail from './components/SectionRail';
import SkillsSection from './components/SkillsSection';
import { NAV_SECTIONS } from './data/resumeData';

const RAIL_SECTIONS = [
  ...NAV_SECTIONS,
  { id: 'contact', label: 'Contact' },
];

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('portfolio_theme') === 'dark';
  });
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [contactOpen, setContactOpen] = useState(false);

  // Sync dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('portfolio_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('portfolio_theme', 'light');
    }
  }, [isDark]);

  // Expand top floating nav labels once scrolled past initial hero area
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 120);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section with IntersectionObserver
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const sectionIds = RAIL_SECTIONS.map((s) => s.id);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0,
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    observers.push(observer);
    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-[#09090B] text-[#111111] dark:text-[#F4F4F5]">
      <FloatingNav
        activeSection={activeSection}
        isScrolled={isScrolled}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenContact={() => setContactOpen(true)}
        onNavigate={handleNavigate}
      />

      <SectionRail
        sections={RAIL_SECTIONS}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main>
        <HeroSection onNavigate={handleNavigate} />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <ResearchSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection onOpenContact={() => setContactOpen(true)} />
      </main>

      <Footer onNavigate={handleNavigate} />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
