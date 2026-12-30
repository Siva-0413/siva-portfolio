import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/personalInfo';
import { Camera, Sparkles, Grid, Layers, ShieldCheck } from 'lucide-react';

type TreatmentMode = 'studio' | 'cyber' | 'pixel' | 'glass';

export const HeroPortrait: React.FC = () => {
  const [mode, setMode] = useState<TreatmentMode>('cyber');
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
    setMouseOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* 3D Interactive Card Frame */}
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateY: mouseOffset.x,
          rotateX: mouseOffset.y,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 25 }}
        style={{ perspective: 1000 }}
        className="relative group w-[280px] sm:w-[320px] md:w-[350px] aspect-[4/5] rounded-3xl p-3.5 bg-gradient-to-b from-[#111827]/90 via-[#0D1117]/95 to-[#060816] border border-white/15 shadow-2xl backdrop-blur-2xl overflow-hidden transition-all duration-300 hover:border-cyan-400/40"
      >
        {/* Top OS Window Header */}
        <div className="flex items-center justify-between pb-3 px-1 border-b border-white/10 mb-3 text-[11px] font-mono text-gray-400">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
          </div>
          <span className="text-gray-300 font-semibold tracking-wider flex items-center gap-1 text-[10px]">
            <ShieldCheck className="w-3 h-3 text-cyan-400" />
            ID.VERIFIED // RS
          </span>
          <span className="text-[10px] text-emerald-400 font-mono">LIVE ●</span>
        </div>

        {/* Photo Container */}
        <div className="relative w-full h-[calc(100%-65px)] rounded-2xl overflow-hidden bg-black/60 border border-white/10 flex items-center justify-center">
          {/* Authentic Portrait */}
          <img
            src={personalInfo.portraitUrl}
            alt={personalInfo.name}
            className={`w-full h-full object-cover object-top transition-all duration-500 ${
              mode === 'studio' 
                ? 'contrast-105 brightness-100'
                : mode === 'cyber'
                ? 'contrast-115 brightness-95 saturate-110 drop-shadow-[0_0_20px_rgba(0,229,255,0.25)]'
                : mode === 'pixel'
                ? 'contrast-125 saturate-125'
                : 'contrast-100 brightness-105'
            }`}
          />

          {/* Visual Treatment Overlays */}
          {mode === 'cyber' && (
            <>
              {/* Cyan / Purple Cyber Rim Lighting */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#060816] via-transparent to-transparent opacity-80" />
              <div className="absolute inset-0 pointer-events-none border-2 border-cyan-400/20 rounded-2xl" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/30 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-cyan-500/25 rounded-full blur-2xl pointer-events-none" />
            </>
          )}

          {mode === 'pixel' && (
            <>
              {/* Retro Scanline / Matrix Grid */}
              <div className="absolute inset-0 pointer-events-none terminal-scanlines opacity-40" />
              <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(#22c55e_1px,transparent_1px)] [background-size:12px_12px] opacity-25" />
            </>
          )}

          {mode === 'glass' && (
            <>
              {/* Specular Frosted Glass Highlight */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/10 via-transparent to-white/5" />
              <div className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-white/15 to-transparent pointer-events-none" />
            </>
          )}

          {/* Floating Tag inside Frame */}
          <div className="absolute bottom-3 left-3 right-3 py-1.5 px-3 rounded-xl bg-[#0D1117]/85 backdrop-blur-md border border-white/15 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white font-medium truncate">{personalInfo.shortName}</span>
            <span className="text-emerald-400 font-semibold text-[10px]">MCA 25-27</span>
          </div>
        </div>

        {/* Bottom Status / Mode Switcher */}
        <div className="pt-2 flex items-center justify-between text-[10px] font-mono text-gray-400">
          <span>TREATMENT:</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setMode('studio')}
              title="Original Studio"
              className={`px-1.5 py-0.5 rounded transition-colors ${
                mode === 'studio' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'hover:bg-white/5'
              }`}
            >
              Studio
            </button>
            <button
              onClick={() => setMode('cyber')}
              title="Cyber Rim"
              className={`px-1.5 py-0.5 rounded transition-colors ${
                mode === 'cyber' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'hover:bg-white/5'
              }`}
            >
              Cyber
            </button>
            <button
              onClick={() => setMode('pixel')}
              title="Pixel Matrix"
              className={`px-1.5 py-0.5 rounded transition-colors ${
                mode === 'pixel' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'hover:bg-white/5'
              }`}
            >
              Matrix
            </button>
            <button
              onClick={() => setMode('glass')}
              title="Glass Bezel"
              className={`px-1.5 py-0.5 rounded transition-colors ${
                mode === 'glass' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'hover:bg-white/5'
              }`}
            >
              Glass
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
