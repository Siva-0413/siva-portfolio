import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo } from '../../data/personalInfo';
import { 
  Terminal, 
  Download, 
  Menu, 
  X, 
  ExternalLink,
  Code2,
  Sparkles
} from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onOpenQuickTerminal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onOpenQuickTerminal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'journey', label: 'Journey' },
    { id: 'leadership', label: 'Leadership' },
    { id: 'certifications', label: 'Certs' },
    { id: 'github', label: 'GitHub' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const top = element.offsetTop - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 py-3.5 px-4 md:px-8 ${
          scrolled 
            ? 'bg-[#080B12]/80 backdrop-blur-xl border-b border-white/10 shadow-2xl' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo / Monogram */}
          <button 
            onClick={() => scrollTo('hero')} 
            className="flex items-center gap-2.5 group text-left focus:outline-none"
            aria-label="Home"
          >
            <div className="relative w-9 h-9 rounded-xl bg-[#0D1117] border border-white/15 flex items-center justify-center group-hover:border-cyan-400/50 transition-colors shadow-lg">
              <span className="font-heading font-black text-sm tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                R<span className="text-emerald-400">.</span>S
              </span>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse border-2 border-[#080B12]"></span>
            </div>
            <div className="hidden sm:block">
              <div className="text-xs font-heading font-bold text-white tracking-wider flex items-center gap-1.5">
                <span>R. SIVASUBRAHMANIAN</span>
              </div>
              <div className="text-[10px] font-mono text-gray-400">
                MCA // FULL STACK
              </div>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#0D1117]/60 p-1.5 rounded-full border border-white/10 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`relative px-3 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all ${
                    isActive 
                      ? 'text-white' 
                      : 'text-gray-400 hover:text-gray-200'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activePill"
                      className="absolute inset-0 bg-white/10 border border-cyan-400/30 rounded-full shadow-[0_0_12px_rgba(0,229,255,0.2)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            {/* Quick Terminal Trigger */}
            <button
              onClick={onOpenQuickTerminal}
              title="Launch Quick Terminal [~]"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D1117] border border-white/10 text-gray-300 hover:text-emerald-400 hover:border-emerald-500/40 text-xs font-mono transition-all group"
            >
              <Terminal className="w-3.5 h-3.5 text-emerald-400 group-hover:rotate-12 transition-transform" />
              <span>SHELL</span>
              <kbd className="px-1.5 py-0.5 text-[9px] bg-white/5 border border-white/10 rounded text-gray-400">~</kbd>
            </button>

            {/* Download Resume Button */}
            <a
              href={personalInfo.resumeUrl}
              download="R_Sivasubrahmanian_Resume.pdf"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-purple-500/10 border border-cyan-500/30 hover:border-cyan-400 text-cyan-300 hover:text-white text-xs font-medium transition-all shadow-sm hover:shadow-[0_0_15px_rgba(0,229,255,0.25)]"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Resume</span>
            </a>

            {/* Mobile Menu Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-[#0D1117] border border-white/10 text-gray-300 hover:text-white focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[65px] z-30 bg-[#080B12]/95 backdrop-blur-2xl border-b border-white/10 p-6 lg:hidden shadow-2xl"
          >
            <div className="grid grid-cols-2 gap-2 mb-6">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`text-left px-4 py-2.5 rounded-xl font-mono text-xs transition-colors border ${
                    activeSection === link.id
                      ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 font-semibold'
                      : 'bg-white/5 border-white/5 text-gray-300 hover:bg-white/10'
                  }`}
                >
                  <span className="text-gray-500 mr-1.5">&gt;</span>
                  {link.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-2 pt-4 border-t border-white/10">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenQuickTerminal(); }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs"
              >
                <Terminal className="w-4 h-4" />
                Launch Developer Terminal
              </button>
              <a
                href={personalInfo.resumeUrl}
                download="R_Sivasubrahmanian_Resume.pdf"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs"
              >
                <Download className="w-4 h-4" />
                Download Verified Resume (PDF)
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
