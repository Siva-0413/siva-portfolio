import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../../data/projectsData';
import { 
  Flame, 
  Cpu, 
  Radio, 
  Brain, 
  AlertTriangle, 
  BellRing, 
  Play, 
  RotateCcw,
  ShieldAlert,
  Thermometer,
  Droplets,
  CloudFog,
  ArrowRight
} from 'lucide-react';

interface FireGuardFeaturedProps {
  onSelectProject: (project: any) => void;
}

export const FireGuardFeatured: React.FC<FireGuardFeaturedProps> = ({ onSelectProject }) => {
  const project = projectsData.find(p => p.id === 'fireguard-ai') || projectsData[0];
  const [simulatedHazard, setSimulatedHazard] = useState(false);

  return (
    <div className="relative rounded-3xl bg-gradient-to-b from-[#111827]/90 via-[#0D1117] to-[#060816] border border-orange-500/30 shadow-[0_0_50px_rgba(255,69,0,0.12)] p-6 sm:p-10 overflow-hidden mb-16">
      {/* Background Ambient Glow */}
      <div className={`absolute top-0 right-0 w-96 h-96 rounded-full blur-[140px] pointer-events-none transition-all duration-700 ${
        simulatedHazard ? 'bg-red-500/25' : 'bg-orange-500/10'
      }`} />
      
      {/* Top Banner Tag */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-white/10 mb-8 font-mono text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse"></span>
          <span className="text-orange-400 font-bold tracking-wider">FEATURED HERO PROJECT // IOT + AI</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-0.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-300 text-[11px]">
            {project.status.toUpperCase()}
          </span>
          <span className="text-gray-500 text-[11px]">HARDWARE & ML INTEGRATION</span>
        </div>
      </div>

      {/* Main Title & Description Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2">
            <Flame className="w-6 h-6 text-orange-400" />
            <h3 className="font-heading font-black text-2xl sm:text-4xl text-white">
              {project.title}
            </h3>
          </div>

          <p className="font-sans text-sm sm:text-base text-gray-300 font-medium leading-relaxed">
            {project.subtitle}
          </p>

          <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">
            {project.description}
          </p>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-orange-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Live Telemetry Simulator Box (Right) */}
        <div className="lg:col-span-5 rounded-2xl bg-black/60 border border-white/10 p-5 font-mono text-xs space-y-4 backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-gray-300 font-bold flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              EDGE TELEMETRY STREAM
            </span>
            <span className={simulatedHazard ? "text-red-400 font-bold animate-pulse" : "text-emerald-400 font-semibold"}>
              {simulatedHazard ? "THREAT DETECTED" : "NOMINAL"}
            </span>
          </div>

          {/* Sensor Virtual Gauges */}
          <div className="space-y-3">
            <div className="flex items-center justify-between bg-white/5 p-2.5 rounded-xl border border-white/5">
              <span className="flex items-center gap-2 text-gray-400">
                <Thermometer className="w-4 h-4 text-orange-400" />
                Temperature Sensor:
              </span>
              <span className={`font-bold ${simulatedHazard ? 'text-red-400 font-black' : 'text-emerald-400'}`}>
                {simulatedHazard ? '52.4 °C [CRITICAL]' : '27.8 °C [STABLE]'}
              </span>
            </div>

            <div className="flex items-center justify-between bg-white/5 p-2.5 rounded-xl border border-white/5">
              <span className="flex items-center gap-2 text-gray-400">
                <Droplets className="w-4 h-4 text-cyan-400" />
                Humidity Sensor:
              </span>
              <span className={`font-bold ${simulatedHazard ? 'text-yellow-400' : 'text-cyan-400'}`}>
                {simulatedHazard ? '14% [DESICCATED]' : '68% [OPTIMAL]'}
              </span>
            </div>

            <div className="flex items-center justify-between bg-white/5 p-2.5 rounded-xl border border-white/5">
              <span className="flex items-center gap-2 text-gray-400">
                <CloudFog className="w-4 h-4 text-gray-300" />
                Smoke & Combustion:
              </span>
              <span className={`font-bold ${simulatedHazard ? 'text-red-400' : 'text-gray-400'}`}>
                {simulatedHazard ? '890 PPM [SPIKE]' : '42 PPM [CLEAR]'}
              </span>
            </div>
          </div>

          {/* Simulator Control Action */}
          <div className="pt-2">
            <button
              onClick={() => setSimulatedHazard(!simulatedHazard)}
              className={`w-full py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 font-mono text-xs font-bold transition-all shadow-md ${
                simulatedHazard 
                  ? 'bg-red-500/20 text-red-300 border border-red-500/40 hover:bg-red-500/30' 
                  : 'bg-orange-500/20 text-orange-300 border border-orange-500/40 hover:bg-orange-500/30'
              }`}
            >
              {simulatedHazard ? (
                <>
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>RESET TO NOMINAL AMBIENT</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>SIMULATE FOREST HEAT & SMOKE SPIKE</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Sensor to Alert Pipeline Visualizer */}
      <div className="pt-6 border-t border-white/10">
        <div className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
          <span>// END-TO-END TELEMETRY & ML ARCHITECTURE PIPELINE</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {project.pipeline?.map((step, idx) => {
            const isAlertStep = idx >= 3 && simulatedHazard;
            return (
              <div
                key={idx}
                className={`p-4 rounded-xl border transition-all ${
                  isAlertStep 
                    ? 'bg-red-500/10 border-red-500/40 shadow-[0_0_15px_rgba(239,68,68,0.2)]' 
                    : 'bg-white/5 border-white/10'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono text-gray-500 font-bold">
                    STEP 0{idx + 1}
                  </span>
                  {idx === 0 && <Cpu className="w-3.5 h-3.5 text-orange-400" />}
                  {idx === 1 && <Radio className="w-3.5 h-3.5 text-cyan-400" />}
                  {idx === 2 && <Brain className="w-3.5 h-3.5 text-purple-400" />}
                  {idx === 3 && <AlertTriangle className="w-3.5 h-3.5 text-yellow-400" />}
                  {idx === 4 && <BellRing className="w-3.5 h-3.5 text-emerald-400" />}
                </div>

                <div className="font-heading font-bold text-xs text-white mb-1">
                  {step.title}
                </div>

                <div className="text-[11px] text-gray-400 font-sans leading-tight">
                  {step.description}
                </div>
              </div>
            );
          })}
        </div>

        {/* View Details Drawer Trigger */}
        <div className="mt-8 flex justify-end">
          <button
            onClick={() => onSelectProject(project)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-mono text-xs transition-all hover:border-orange-400/50"
          >
            <span>VIEW DEEP ARCHITECTURE SPECS</span>
            <ArrowRight className="w-4 h-4 text-orange-400" />
          </button>
        </div>
      </div>
    </div>
  );
};
