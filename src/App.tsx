import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { BootSequence } from './components/boot/BootSequence';
import { NeuralBackground } from './components/3d/NeuralBackground';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { QuickTerminal } from './components/layout/QuickTerminal';
import { HeroSection } from './components/hero/HeroSection';
import { AboutSection } from './components/about/AboutSection';
import { SkillsSection } from './components/skills/SkillsSection';
import { ProjectsSection } from './components/projects/ProjectsSection';
import { EducationTimeline } from './components/education/EducationTimeline';
import { LeadershipSection } from './components/leadership/LeadershipSection';
import { CertificationsGrid } from './components/certifications/CertificationsGrid';
import { GitHubSection } from './components/github/GitHubSection';
import { ContactSection } from './components/contact/ContactSection';
import { ScrollProgressHUD } from './components/common/ScrollProgressHUD';
import { useScrollSpy } from './hooks/useScrollSpy';

export function App() {
  const [booted, setBooted] = useState(false);
  const [quickTerminalOpen, setQuickTerminalOpen] = useState(false);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Global hotkey for quick terminal [` or ~]
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '`' || e.key === '~') {
        e.preventDefault();
        setQuickTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      lenis.destroy();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const sectionIds = [
    'hero',
    'about',
    'skills',
    'projects',
    'journey',
    'leadership',
    'certifications',
    'github',
    'contact'
  ];

  const activeSection = useScrollSpy(sectionIds, 250);

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#E5E7EB] selection:bg-cyan-500/20 selection:text-cyan-300 font-sans antialiased overflow-x-hidden">
      {/* Cinematic Developer Terminal Boot Sequence */}
      {!booted && (
        <BootSequence onComplete={() => setBooted(true)} />
      )}

      {/* 3D Neural WebGL Background Mesh */}
      <NeuralBackground />

      {/* Laser Top Scroll Progress & Floating HUD */}
      <ScrollProgressHUD />

      {/* Floating Glass Navigation Header */}
      <Navbar 
        activeSection={activeSection} 
        onOpenQuickTerminal={() => setQuickTerminalOpen(true)} 
      />

      {/* Main Narrative Structure */}
      <main className="relative z-10">
        <HeroSection onOpenQuickTerminal={() => setQuickTerminalOpen(true)} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationTimeline />
        <LeadershipSection />
        <CertificationsGrid />
        <GitHubSection />
        <ContactSection />
      </main>

      {/* Technical Status Footer */}
      <Footer />

      {/* Floating Quick Terminal Modal [HotKey ~] */}
      <QuickTerminal 
        isOpen={quickTerminalOpen} 
        onClose={() => setQuickTerminalOpen(false)} 
      />
    </div>
  );
}

export default App;
