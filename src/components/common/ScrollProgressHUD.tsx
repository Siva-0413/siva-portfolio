import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp, Terminal } from 'lucide-react';

export const ScrollProgressHUD: React.FC = () => {
  const { scrollYProgress, scrollY } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 30,
    restDelta: 0.001
  });

  const [scrollPercent, setScrollPercent] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const unsubscribeProgress = scrollYProgress.on('change', (latest) => {
      setScrollPercent(Math.round(latest * 100));
    });

    const unsubscribeY = scrollY.on('change', (latest) => {
      setShowBackToTop(latest > 350);
    });

    return () => {
      unsubscribeProgress();
      unsubscribeY();
    };
  }, [scrollYProgress, scrollY]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // SVG Circular progress calculation
  const circleRadius = 18;
  const circumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circumference - (scrollPercent / 100) * circumference;

  return (
    <>
      {/* Laser Gradient Top Scroll Line */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-gradient-to-r from-cyan-400 via-emerald-400 to-purple-500 origin-left shadow-[0_0_14px_rgba(0,229,255,0.8)] pointer-events-none"
        style={{ scaleX }}
      />

      {/* Floating Scroll HUD & Back to Top Orb */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{
          opacity: showBackToTop ? 1 : 0,
          scale: showBackToTop ? 1 : 0.8,
          y: showBackToTop ? 0 : 20
        }}
        transition={{ duration: 0.25 }}
        className={`fixed bottom-6 right-6 z-40 flex items-center gap-2 pointer-events-auto ${
          !showBackToTop ? 'pointer-events-none' : ''
        }`}
      >
        {/* Monospace Telemetry Pill */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0D1117]/90 border border-white/10 backdrop-blur-md text-[11px] font-mono text-gray-300 shadow-xl">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-gray-400">DEPTH:</span>
          <span className="text-cyan-400 font-bold min-w-[28px]">{scrollPercent}%</span>
        </div>

        {/* Circular Progress & Back to Top Button */}
        <button
          onClick={scrollToTop}
          title="Scroll back to top"
          aria-label="Scroll back to top"
          className="relative w-12 h-12 rounded-full bg-[#0D1117]/90 border border-white/10 backdrop-blur-md flex items-center justify-center text-gray-300 hover:text-cyan-300 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,0,0,0.5)] group"
        >
          {/* Circular SVG Progress Ring */}
          <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none p-1">
            <circle
              cx="20"
              cy="20"
              r={circleRadius}
              className="text-white/10 stroke-current"
              strokeWidth="2"
              fill="transparent"
            />
            <circle
              cx="20"
              cy="20"
              r={circleRadius}
              className="text-cyan-400 stroke-current transition-all duration-150"
              strokeWidth="2.5"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>

          {/* Up Arrow Icon */}
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform relative z-10" />
        </button>
      </motion.div>
    </>
  );
};
