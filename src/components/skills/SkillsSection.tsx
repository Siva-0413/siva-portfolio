import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillCategories, professionalSkills } from '../../data/skillsData';
import { 
  Code, 
  Globe, 
  Database, 
  Cpu, 
  BarChart3, 
  Workflow, 
  Terminal,
  Layers,
  Sparkles,
  Users,
  Kanban,
  Brain,
  Clock,
  MessageSquare
} from 'lucide-react';
import { fadeUp, sectionHeaderVariant } from '../../utils/animations';

export const SkillsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const iconMap: Record<string, any> = {
    Code,
    Globe,
    Database,
    Cpu,
    BarChart3,
    Workflow,
    Terminal,
    Users,
    Kanban,
    Brain,
    Clock,
    Sparkles,
    MessageSquare
  };

  const filteredCategories = activeTab === 'all' 
    ? skillCategories 
    : skillCategories.filter(cat => cat.id === activeTab);

  return (
    <section id="skills" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          variants={sectionHeaderVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col items-center text-center space-y-4 mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs">
            <span>// SYSTEM.SKILLS</span>
            <span>•</span>
            <span>VERIFIED_STACK</span>
          </div>

          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight">
            Technical & Engineering Competencies
          </h2>

          <p className="text-gray-400 text-sm max-w-xl font-sans">
            Categorized technical capabilities and engineering tools derived directly from hands-on academic research, project builds, and coursework.
          </p>
        </motion.div>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl font-mono text-xs transition-all ${
              activeTab === 'all'
                ? 'bg-cyan-500 text-black font-bold shadow-[0_0_15px_rgba(0,229,255,0.3)]'
                : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10'
            }`}
          >
            ALL CATEGORIES
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-4 py-2 rounded-xl font-mono text-xs transition-all ${
                activeTab === cat.id
                  ? 'bg-cyan-500 text-black font-bold shadow-[0_0_15px_rgba(0,229,255,0.3)]'
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              {cat.title.split(' ')[0].toUpperCase()}
            </button>
          ))}
        </div>

        {/* Technical Skills Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
        >
          <AnimatePresence>
            {filteredCategories.map((category) => {
              const IconComponent = iconMap[category.icon] || Code;
              return (
                <motion.div
                  layout
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="glass-card rounded-2xl p-6 border border-white/10 flex flex-col justify-between group hover:border-cyan-400/40 hover:scale-[1.02] transition-all"
                >
                  <div>
                    {/* Category Title & Icon */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:text-emerald-400 transition-colors">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-heading font-bold text-base text-white">
                            {category.title}
                          </h3>
                          <span className="text-[10px] font-mono text-gray-500">
                            {category.skills.length} VERIFIED MODULES
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-400 text-xs mb-5 font-sans">
                      {category.description}
                    </p>

                    {/* Skill Tags */}
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, sIdx) => (
                        <div
                          key={sIdx}
                          className="px-2.5 py-1.5 rounded-lg bg-black/40 border border-white/10 group-hover:border-cyan-500/20 text-xs font-mono text-gray-200 flex items-center justify-between gap-2"
                        >
                          <span className="font-medium text-white">{skill.name}</span>
                          {skill.tag && (
                            <span className="text-[10px] text-cyan-400/80">
                              {skill.tag}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-500">
                    <span>SYS.MOD // {category.id.toUpperCase()}</span>
                    <span className="text-emerald-400">STATUS: ACTIVE</span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Professional & Leadership Attributes */}
        <div className="pt-10 border-t border-white/10">
          <div className="text-center mb-10">
            <span className="text-xs font-mono text-purple-400 uppercase tracking-wider block mb-2">
              // INTERACTIVE ATTRIBUTES
            </span>
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
              Professional & Collaborative Competencies
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm mt-2 max-w-lg mx-auto font-sans">
              Non-numeric qualitative evaluation of teamwork, event leadership, and analytical execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {professionalSkills.map((ps, pIdx) => {
              const IconComp = iconMap[ps.icon] || Brain;
              return (
                <motion.div
                  key={pIdx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: pIdx * 0.08 }}
                  className="glass-card rounded-2xl p-5 border border-white/10 hover:border-purple-500/40 transition-all flex flex-col justify-between hover:scale-[1.02]"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-300">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-white/5 text-gray-400 text-[10px] font-mono">
                        {ps.tag}
                      </span>
                    </div>

                    <h4 className="font-heading font-bold text-sm text-white">
                      {ps.name}
                    </h4>

                    <p className="text-gray-400 text-xs font-sans leading-relaxed">
                      {ps.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span>VERIFIED VIA LEADERSHIP & PROJECTS</span>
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
