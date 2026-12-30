import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BootSequenceProps {
  onComplete: () => void;
}

export const BootSequence: React.FC<BootSequenceProps> = ({ onComplete }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [isSkipped, setIsSkipped] = useState(false);

  const bootSteps = [
    { text: "portfolio.sh --live", delay: 100 },
    { text: "INITIALIZING R. SIVASUBRAHMANIAN OS v2.5.0...", delay: 350 },
    { text: "Loading Core Modules & Kernel...", delay: 600 },
    { text: "Mounting WebGL Three.js Particle Mesh...", delay: 900 },
    { text: "Loading FireGuard AI Telemetry Engine...", delay: 1250 },
    { text: "Extracting Verified Technical Competencies...", delay: 1550 },
    { text: "Connecting GitHub API & Sensor Gateways...", delay: 1850 },
    { text: "SYSTEM STATUS: OPERATIONAL. WELCOME, VISITOR.", delay: 2150 },
  ];

  const handleSkip = () => {
    setIsSkipped(true);
    sessionStorage.setItem('has_booted', 'true');
    onComplete();
  };

  useEffect(() => {
    // Check if already booted in this session
    const hasBooted = sessionStorage.getItem('has_booted');
    if (hasBooted) {
      onComplete();
      return;
    }

    const keyListener = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', keyListener);

    // Progress bar ticker
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 45);

    // Log step timers
    const timeouts: ReturnType<typeof setTimeout>[] = [];
    bootSteps.forEach((step) => {
      const t = setTimeout(() => {
        setLogs((prev) => [...prev, step.text]);
      }, step.delay);
      timeouts.push(t);
    });

    const completionTimer = setTimeout(() => {
      sessionStorage.setItem('has_booted', 'true');
      onComplete();
    }, 2600);

    return () => {
      window.removeEventListener('keydown', keyListener);
      clearInterval(progressInterval);
      timeouts.forEach(clearTimeout);
      clearTimeout(completionTimer);
    };
  }, []);

  if (isSkipped) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
        className="fixed inset-0 z-50 bg-[#050505] flex flex-col justify-between p-6 md:p-12 font-mono text-xs md:text-sm select-none"
        onClick={handleSkip}
      >
        {/* Top Header */}
        <div className="flex justify-between items-center text-gray-500 border-b border-white/10 pb-4">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-gray-300 font-bold tracking-wider">BOOT_LOADER // R_SIVASUBRAHMANIAN</span>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); handleSkip(); }}
            className="px-3 py-1 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white rounded border border-white/10 transition-colors"
          >
            SKIP [ESC]
          </button>
        </div>

        {/* Center Terminal Log Output */}
        <div className="my-auto max-w-3xl w-full mx-auto space-y-2 text-left">
          <div className="text-emerald-400 font-bold text-base md:text-lg mb-4 flex items-center gap-2">
            <span>$</span>
            <span>portfolio.sh --live</span>
          </div>

          <div className="space-y-1 text-gray-300 h-48 overflow-hidden font-mono">
            {logs.map((log, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2"
              >
                <span className="text-emerald-500/70">[{String(index + 1).padStart(2, '0')}]</span>
                <span className={index === logs.length - 1 ? "text-cyan-400 font-semibold" : "text-gray-300"}>
                  {log}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="pt-6 space-y-2">
            <div className="flex justify-between text-gray-400 text-xs">
              <span>INITIALIZING SYSTEM BUS</span>
              <span className="text-emerald-400 font-bold">{progress}%</span>
            </div>
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-purple-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="text-gray-600 text-[11px] pt-1">
              {"█".repeat(Math.floor(progress / 4))}
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="flex justify-between text-gray-600 text-[11px] border-t border-white/5 pt-4">
          <span>TARGET: DEV.ENV.LOCAL</span>
          <span>CLICK ANYWHERE OR PRESS ESC TO PROCEED</span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
