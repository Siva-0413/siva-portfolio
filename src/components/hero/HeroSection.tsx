import React from 'react';
import { motion } from 'framer-motion';
import { TerminalWindow } from './TerminalWindow';
import { HeroPortrait } from './HeroPortrait';
import { personalInfo } from '../../data/personalInfo';
import { Github, Linkedin, Instagram, Mail, ChevronDown } from 'lucide-react';
import { fadeUp, fadeIn } from '../../utils/animations';

interface HeroSectionProps {
  onOpenQuickTerminal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenQuickTerminal }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.offsetTop - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full">
        {/* Main Grid: Terminal on Left, 3D Portrait on Right (Desktop) */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
          {/* Left Column: Developer OS Terminal Window */}
          <motion.div 
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="w-full lg:w-7/12 order-2 lg:order-1"
          >
            <TerminalWindow onOpenQuickTerminal={onOpenQuickTerminal} />
          </motion.div>

          {/* Right Column: 3D Glass Portrait Frame */}
          <motion.div 
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="w-full lg:w-5/12 flex justify-center order-1 lg:order-2"
          >
            <HeroPortrait />
          </motion.div>
        </div>

        {/* Social Link Quick Row */}
        <motion.div 
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-12 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/5 text-xs font-mono text-gray-400"
        >
          <div className="flex items-center gap-3">
            <span className="text-gray-500">CONNECT_CHANNELS:</span>
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-cyan-300 border border-white/10 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-cyan-300 border border-white/10 transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={personalInfo.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-purple-300 border border-white/10 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>Instagram</span>
            </a>
          </div>

          {/* Scroll Down Hint */}
          <button 
            onClick={() => scrollTo('about')}
            className="flex items-center gap-1.5 text-gray-500 hover:text-emerald-400 transition-colors cursor-pointer group"
          >
            <span>SCROLL_TO_DISCOVER</span>
            <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
