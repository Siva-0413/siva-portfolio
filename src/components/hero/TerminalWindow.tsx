import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/personalInfo';
import { 
  Terminal as TerminalIcon, 
  Download, 
  ArrowRight, 
  Sparkles, 
  Flame, 
  CheckCircle2, 
  Code,
  Compass
} from 'lucide-react';

interface TerminalWindowProps {
  onOpenQuickTerminal: () => void;
}

export const TerminalWindow: React.FC<TerminalWindowProps> = ({ onOpenQuickTerminal }) => {
  const [typedCommand, setTypedCommand] = useState('');
  const fullCommand = 'sys.query --profile "R. Sivasubrahmanian"';

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullCommand.length) {
        setTypedCommand(fullCommand.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 45);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.offsetTop - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full rounded-3xl bg-[#0D1117]/85 border border-white/15 backdrop-blur-2xl shadow-2xl overflow-hidden text-left flex flex-col font-mono text-xs md:text-sm">
      {/* Terminal Title Bar */}
      <div className="bg-[#111827]/90 px-4 py-3 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500/80"></span>
          </div>
          <span className="text-gray-400 text-xs ml-2 font-mono flex items-center gap-1.5">
            <TerminalIcon className="w-3.5 h-3.5 text-emerald-400" />
            <span>portfolio.sh --live</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-semibold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
            <span>AVAILABLE FOR INTERNSHIP</span>
          </span>
        </div>
      </div>

      {/* Terminal Body Content */}
      <div className="p-5 md:p-7 space-y-4 text-gray-300">
        {/* Command Line with Typewriter effect */}
        <div className="flex items-center gap-2 text-emerald-400 font-bold">
          <span>visitor@terminal:~$</span>
          <span className="text-white">{typedCommand}</span>
          <span className="w-2 h-4 bg-emerald-400 animate-pulse inline-block"></span>
        </div>

        {/* System Information Display Grid */}
        <div className="space-y-3 pt-2">
          {/* Developer Identity */}
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
            <span className="text-gray-500 font-semibold w-28 text-xs shrink-0">DEVELOPER:</span>
            <span className="font-heading font-extrabold text-xl sm:text-2xl text-white tracking-wide">
              {personalInfo.name}
            </span>
          </div>

          {/* Role & Positioning */}
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
            <span className="text-gray-500 font-semibold w-28 text-xs shrink-0">ROLE:</span>
            <div className="text-cyan-300 font-medium">
              MCA Student • Full Stack Developer • AI & IoT Enthusiast
            </div>
          </div>

          {/* Education */}
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
            <span className="text-gray-500 font-semibold w-28 text-xs shrink-0">EDUCATION:</span>
            <div className="text-gray-200">
              <span className="text-white font-medium">MCA (2025–2027)</span>
              <span className="text-gray-400"> @ Adi Shankara Institute of Engineering & Technology, Kalady</span>
            </div>
          </div>

          {/* Location */}
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
            <span className="text-gray-500 font-semibold w-28 text-xs shrink-0">LOCATION:</span>
            <div className="text-gray-300 flex items-center gap-1.5">
              <span>Kerala, India</span>
              <span className="text-gray-500">(IST // UTC+5:30)</span>
            </div>
          </div>

          {/* Current Focus Highlight */}
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 p-3 rounded-xl bg-gradient-to-r from-orange-500/10 via-amber-500/5 to-transparent border border-orange-500/20">
            <span className="text-orange-400 font-semibold w-28 text-xs shrink-0 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
              FOCUS:
            </span>
            <div className="text-orange-200 font-medium text-xs sm:text-sm">
              {personalInfo.currentFocus}
            </div>
          </div>
        </div>

        {/* Action Button Row */}
        <div className="pt-4 flex flex-wrap items-center gap-3">
          {/* Download Resume */}
          <a
            href={personalInfo.resumeUrl}
            download="R_Sivasubrahmanian_Resume.pdf"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 text-black font-semibold text-xs tracking-wide hover:bg-emerald-400 transition-all shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:scale-[1.02] active:scale-[0.98]"
          >
            <Download className="w-4 h-4" />
            <span>Download Verified Resume</span>
          </a>

          {/* Explore Projects */}
          <button
            onClick={() => scrollTo('projects')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-medium text-xs tracking-wide transition-all hover:border-cyan-400/40 hover:scale-[1.02]"
          >
            <span>Explore Projects</span>
            <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
          </button>

          {/* Shell command modal */}
          <button
            onClick={onOpenQuickTerminal}
            className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#111827] border border-white/10 text-gray-300 hover:text-emerald-400 hover:border-emerald-500/30 text-xs transition-colors"
          >
            <TerminalIcon className="w-3.5 h-3.5 text-emerald-400" />
            <span>Open Shell</span>
          </button>
        </div>
      </div>

      {/* Terminal Footer Strip */}
      <div className="bg-[#080B12] px-5 py-2.5 border-t border-white/5 text-[11px] text-gray-500 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="text-gray-400">STACK: MERN + Python + IoT + n8n</span>
        </div>
        <div className="flex items-center gap-2">
          <span>PORT: 3000 [ESTABLISHED]</span>
        </div>
      </div>
    </div>
  );
};
