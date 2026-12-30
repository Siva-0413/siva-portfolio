import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X, ArrowRight, CornerDownLeft } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';

interface QuickTerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuickTerminal: React.FC<QuickTerminalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<Array<{ cmd: string; output: string | React.ReactNode }>>([
    {
      cmd: 'init',
      output: 'Developer Terminal active. Type "help" to see available navigation commands.'
    }
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.offsetTop - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    let output: string | React.ReactNode = '';

    switch (cmd) {
      case 'help':
        output = (
          <div className="space-y-1 text-gray-300">
            <div>Available navigation commands:</div>
            <div className="text-cyan-300">
              • <span className="font-bold text-white">about</span> - Scroll to Whoami & Narrative Story
            </div>
            <div className="text-cyan-300">
              • <span className="font-bold text-white">skills</span> - Jump to System Skills Matrix
            </div>
            <div className="text-cyan-300">
              • <span className="font-bold text-white">projects</span> - View FireGuard AI and all projects
            </div>
            <div className="text-cyan-300">
              • <span className="font-bold text-white">journey</span> - Navigate to Education Timeline (MCA/B.Sc)
            </div>
            <div className="text-cyan-300">
              • <span className="font-bold text-white">leadership</span> - Inspect HackAstra, Canva & Project Xpo
            </div>
            <div className="text-cyan-300">
              • <span className="font-bold text-white">certs</span> - View 6 verified certifications
            </div>
            <div className="text-cyan-300">
              • <span className="font-bold text-white">github</span> - Inspect repository commits & activity
            </div>
            <div className="text-cyan-300">
              • <span className="font-bold text-white">contact</span> - Open contact terminal
            </div>
            <div className="text-cyan-300">
              • <span className="font-bold text-white">resume</span> - Trigger download for verified resume PDF
            </div>
            <div className="text-cyan-300">
              • <span className="font-bold text-white">clear</span> - Clear terminal session
            </div>
          </div>
        );
        break;

      case 'about':
        scrollTo('about');
        output = 'Navigating to WHOAMI / About story...';
        onClose();
        break;

      case 'skills':
        scrollTo('skills');
        output = 'Navigating to SYSTEM.SKILLS matrix...';
        onClose();
        break;

      case 'projects':
        scrollTo('projects');
        output = 'Navigating to FireGuard AI & Projects showcase...';
        onClose();
        break;

      case 'journey':
      case 'education':
        scrollTo('journey');
        output = 'Navigating to Education Timeline...';
        onClose();
        break;

      case 'leadership':
        scrollTo('leadership');
        output = 'Navigating to Leadership & Activities...';
        onClose();
        break;

      case 'certs':
      case 'certifications':
        scrollTo('certifications');
        output = 'Navigating to Verified Certifications...';
        onClose();
        break;

      case 'github':
        scrollTo('github');
        output = 'Navigating to GitHub Status explorer...';
        onClose();
        break;

      case 'contact':
        scrollTo('contact');
        output = 'Navigating to Contact terminal...';
        onClose();
        break;

      case 'resume':
        const link = document.createElement('a');
        link.href = personalInfo.resumeUrl;
        link.download = 'R_Sivasubrahmanian_Resume.pdf';
        link.click();
        output = 'Dispatched download for R_Sivasubrahmanian_Resume.pdf';
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      default:
        output = `Command not recognized: "${cmd}". Type "help" for a list of available system commands.`;
    }

    setHistory((prev) => [...prev, { cmd, output }]);
    setInput('');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-2xl rounded-2xl bg-[#0D1117] border border-emerald-500/30 shadow-[0_0_50px_rgba(34,197,94,0.15)] overflow-hidden z-10 font-mono text-xs md:text-sm text-left flex flex-col h-[480px]"
        >
          {/* Header */}
          <div className="bg-[#111827] px-4 py-3 border-b border-white/10 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span className="text-gray-300 font-bold">DEVELOPER TERMINAL // SHELL</span>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Terminal Screen Output */}
          <div className="flex-1 p-5 overflow-y-auto space-y-3">
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <span>visitor@r-sivasubrahmanian:~$</span>
                  <span className="text-white">{item.cmd}</span>
                </div>
                <div className="text-gray-400 pl-4">{item.output}</div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Terminal Input Bar */}
          <form
            onSubmit={handleCommand}
            className="p-3 bg-black/70 border-t border-white/10 flex items-center gap-2 shrink-0"
          >
            <span className="text-emerald-400 font-bold pl-2">visitor@r-sivasubrahmanian:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="type help, projects, skills, resume..."
              className="flex-1 bg-transparent border-none focus:outline-none text-white font-mono text-xs md:text-sm placeholder:text-gray-600"
            />
            <button
              type="submit"
              className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
            >
              <CornerDownLeft className="w-4 h-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
