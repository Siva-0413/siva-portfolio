import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { educationData } from '../../data/educationData';
import { GraduationCap, Calendar, MapPin, CheckCircle2, BookOpen } from 'lucide-react';
import { slideInLeft, slideInRight, sectionHeaderVariant } from '../../utils/animations';

export const EducationTimeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress along the timeline container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 70%"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 28,
    restDelta: 0.001
  });

  return (
    <section id="journey" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          variants={sectionHeaderVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col items-center text-center space-y-4 mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs">
            <span>// SYSTEM.JOURNEY</span>
            <span>•</span>
            <span>ACADEMIC FOUNDATION</span>
          </div>

          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight">
            Education & Academic Milestones
          </h2>

          <p className="text-gray-400 text-sm max-w-xl font-sans">
            A chronological timeline of Computer Science theory, advanced software engineering, and applied systems research.
          </p>
        </motion.div>

        {/* Glowing Circuit Timeline Container */}
        <div ref={containerRef} className="relative max-w-4xl mx-auto">
          {/* Static Background Rail Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-1 -translate-x-1/2 bg-white/10 rounded-full" />

          {/* Dynamic Scroll Laser Circuit Beam */}
          <motion.div 
            className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-1 -translate-x-1/2 bg-gradient-to-b from-cyan-400 via-emerald-400 to-purple-500 rounded-full origin-top shadow-[0_0_20px_rgba(0,229,255,0.7)]"
            style={{ scaleY }}
          />

          <div className="space-y-12">
            {educationData.map((item, index) => {
              const isEven = index % 2 === 0;
              const isCurrent = item.status === 'current';

              return (
                <motion.div
                  key={index}
                  variants={isEven ? slideInRight : slideInLeft}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Center Node with Glowing Ring */}
                  <motion.div 
                    whileHover={{ scale: 1.2 }}
                    className={`absolute left-4 sm:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#0D1117] border-2 ${
                      isCurrent ? 'border-emerald-400 shadow-[0_0_25px_rgba(34,197,94,0.7)]' : 'border-cyan-400 shadow-[0_0_20px_rgba(0,229,255,0.6)]'
                    } flex items-center justify-center z-10 transition-transform`}
                  >
                    <GraduationCap className={`w-4 h-4 ${isCurrent ? 'text-emerald-300' : 'text-cyan-300'}`} />
                  </motion.div>

                  {/* Spacer for Alternate Column on Desktop */}
                  <div className="hidden sm:block w-1/2" />

                  {/* Timeline Content Card */}
                  <div className={`w-full sm:w-1/2 pl-12 sm:pl-0 ${isEven ? 'sm:pr-10' : 'sm:pl-10'}`}>
                    <div className="glass-card rounded-2xl p-6 border border-white/10 hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(0,229,255,0.15)] transition-all text-left group">
                      {/* Period Badge & Status */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-cyan-300 flex items-center gap-1.5 group-hover:border-cyan-500/30 transition-colors">
                          <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                          <span>{item.period}</span>
                        </span>
                        {isCurrent ? (
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                            <span>CURRENTLY PURSUING</span>
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-full bg-white/5 text-gray-400 text-[10px] font-mono">
                            COMPLETED
                          </span>
                        )}
                      </div>

                      {/* Degree & Field */}
                      <h3 className="font-heading font-black text-xl text-white mb-1 group-hover:text-cyan-300 transition-colors">
                        {item.degree}
                      </h3>
                      <div className="text-xs font-mono text-cyan-400 mb-2">
                        {item.field}
                      </div>

                      {/* Institution & Location */}
                      <div className="text-gray-300 text-xs font-medium mb-1">
                        {item.institution}
                        {item.university && (
                          <span className="text-gray-400"> ({item.university})</span>
                        )}
                      </div>
                      <div className="text-gray-500 text-[11px] font-mono flex items-center gap-1 mb-4">
                        <MapPin className="w-3 h-3" />
                        <span>{item.location}</span>
                      </div>

                      {/* Highlights */}
                      <div className="space-y-2 pt-3 border-t border-white/5">
                        {item.highlights.map((h, hIdx) => (
                          <div key={hIdx} className="flex items-start gap-2 text-xs text-gray-400 group-hover:text-gray-300 transition-colors">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
