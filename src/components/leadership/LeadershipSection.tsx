import React from 'react';
import { motion } from 'framer-motion';
import { leadershipData } from '../../data/leadershipData';
import { 
  Users, 
  Palette, 
  Layers, 
  Award, 
  CheckCircle2, 
  Clock, 
  Sparkles,
  Kanban
} from 'lucide-react';
import { fadeUp, sectionHeaderVariant } from '../../utils/animations';

export const LeadershipSection: React.FC = () => {
  const getIcon = (id: string) => {
    switch (id) {
      case 'hackastra':
        return <Award className="w-5 h-5 text-emerald-400" />;
      case 'canva-facilitator':
        return <Palette className="w-5 h-5 text-purple-400" />;
      case 'project-xpo':
        return <Kanban className="w-5 h-5 text-cyan-400" />;
      default:
        return <Users className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="leadership" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          variants={sectionHeaderVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col items-center text-center space-y-4 mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 font-mono text-xs">
            <span>// LEADERSHIP & ACTIVITIES</span>
            <span>•</span>
            <span>ORGANIZATIONAL IMPACT</span>
          </div>

          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight">
            Leadership & Community Initiatives
          </h2>

          <p className="text-gray-400 text-sm max-w-xl font-sans">
            Demonstrated capability in driving high-intensity 21-hour hackathons, mentoring student cohorts in design, and executing technical exhibitions.
          </p>
        </motion.div>

        {/* Leadership Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leadershipData.map((item, idx) => (
            <motion.div
              key={item.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="glass-card rounded-2xl p-6 border border-white/10 hover:border-purple-500/40 flex flex-col justify-between group transition-all hover:scale-[1.02]"
            >
              <div>
                {/* Card Header with Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {getIcon(item.id)}
                  </div>
                  {item.duration && (
                    <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-purple-300 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-purple-400" />
                      <span>{item.duration}</span>
                    </span>
                  )}
                </div>

                {/* Role & Title */}
                <div className="text-[11px] font-mono text-cyan-400 font-semibold mb-1 uppercase tracking-wide">
                  {item.role}
                </div>
                <h3 className="font-heading font-bold text-xl text-white mb-2 group-hover:text-purple-300 transition-colors">
                  {item.title}
                </h3>
                <div className="text-xs font-mono text-gray-500 mb-4">
                  {item.organization}
                </div>

                {/* Description */}
                <p className="text-gray-400 text-xs font-sans leading-relaxed mb-5">
                  {item.description}
                </p>

                {/* Impact Metrics */}
                <div className="space-y-2 pt-4 border-t border-white/5">
                  <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-1">
                    KEY EXECUTION METRICS:
                  </div>
                  {item.impactMetrics.map((metric, mIdx) => (
                    <div key={mIdx} className="flex items-start gap-2 text-xs text-gray-300 font-sans">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{metric}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills Tags Footer */}
              <div className="mt-6 pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
                {item.technologiesOrSkills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] font-mono text-gray-400"
                  >
                    #{skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
