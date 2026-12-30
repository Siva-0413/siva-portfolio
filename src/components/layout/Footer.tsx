import React, { useState, useEffect } from 'react';
import { personalInfo } from '../../data/personalInfo';
import { 
  Github, 
  Linkedin, 
  Instagram, 
  Mail, 
  Phone, 
  Download, 
  ArrowUp, 
  Terminal,
  ShieldCheck
} from 'lucide-react';

export const Footer: React.FC = () => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour12: false }) + ' IST');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#060816] text-gray-400 font-mono text-xs py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-white/5">
          {/* Brand & Identity */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="font-heading font-black text-lg text-white tracking-wider">
                R. SIVASUBRAHMANIAN
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                <span>SYSTEM: NOMINAL</span>
              </span>
            </div>
            <p className="text-gray-400 text-xs font-sans max-w-md">
              MCA Student & Full Stack Developer • Adi Shankara Institute of Engineering & Technology, Kalady
            </p>
            <div className="text-gray-500 text-[11px] flex items-center gap-2">
              <span className="text-cyan-400">AI</span> • 
              <span className="text-emerald-400">FULL STACK</span> • 
              <span className="text-purple-400">DATA ANALYTICS</span> • 
              <span className="text-amber-400">IoT</span> • 
              <span className="text-blue-400">AUTOMATION</span>
            </div>
          </div>

          {/* Social and Action Links */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400 text-gray-300 hover:text-white transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400 text-gray-300 hover:text-white transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400 text-gray-300 hover:text-white transition-all"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.socials.email}
              aria-label="Email Me"
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-400 text-gray-300 hover:text-white transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.resumeUrl}
              download="R_Sivasubrahmanian_Resume.pdf"
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 hover:text-emerald-300 transition-all font-sans text-xs font-medium"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume PDF</span>
            </a>
          </div>
        </div>

        {/* Bottom Technical Status Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-gray-500">
          <div className="flex items-center gap-4 flex-wrap">
            <span>© {new Date().getFullYear()} R. Sivasubrahmanian</span>
            <span>•</span>
            <span className="text-gray-400">KERALA, INDIA</span>
            <span>•</span>
            <span className="text-emerald-400 font-mono">SYS_CLOCK: {time || 'CALCULATING...'}</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-gray-400">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              VERIFIED PORTFOLIO
            </span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 px-3 py-1 rounded-md bg-white/5 hover:bg-white/10 text-gray-300 transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>TOP</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
