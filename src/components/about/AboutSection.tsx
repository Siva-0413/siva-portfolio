import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/personalInfo';
import { 
  Code2, 
  Cpu, 
  BarChart3, 
  Workflow, 
  BrainCircuit, 
  Sparkles,
  ArrowRight,
  GraduationCap
} from 'lucide-react';
import { 
  fadeUp, 
  slideInLeft, 
  slideInRight, 
  cardRise, 
  sectionHeaderVariant 
} from '../../utils/animations';

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      icon: Code2,
      color: "text-cyan-400",
      border: "border-cyan-500/20",
      bg: "bg-cyan-500/5",
      title: "Full Stack Web Engineering",
      desc: "Building clean, scalable web applications with React, Node.js, Express, and SQL/NoSQL databases with modern responsive design."
    },
    {
      icon: BrainCircuit,
      color: "text-purple-400",
      border: "border-purple-500/20",
      bg: "bg-purple-500/5",
      title: "Artificial Intelligence & ML",
      desc: "Applying machine learning predictive models to physical-world challenges, such as forest fire classification and threat detection."
    },
    {
      icon: Cpu,
      color: "text-emerald-400",
      border: "border-emerald-500/20",
      bg: "bg-emerald-500/5",
      title: "IoT & Microcontroller Systems",
      desc: "Interfacing Arduino and ESP32 microcontrollers with real-time temperature, humidity, and gas sensors for hardware telemetry."
    },
    {
      icon: Workflow,
      color: "text-amber-400",
      border: "border-amber-500/20",
      bg: "bg-amber-500/5",
      title: "Workflow Automation & Data",
      desc: "Orchestrating automated service pipelines with n8n, combined with advanced Excel data cleaning and statistical synthesis."
    }
  ];

  return (
    <section id="about" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/5 overflow-hidden">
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
            <span>// WHOAMI</span>
            <span>•</span>
            <span>SYSTEM.IDENTITY</span>
          </div>

          <h2 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight max-w-3xl">
            Designing solutions where <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-purple-400 bg-clip-text text-transparent">code, sensors & intelligence</span> converge.
          </h2>

          <p className="text-gray-400 text-sm sm:text-base max-w-2xl font-sans leading-relaxed">
            I am an MCA student with a rigorous Computer Science foundation and hands-on experience building real-world software, data pipelines, IoT hardware networks, and AI-driven systems.
          </p>
        </motion.div>

        {/* Narrative Split: Story + Milestones with Scroll Entrance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-20">
          {/* Main Story Box (7 cols) - Slides from Left */}
          <motion.div 
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-9 border border-white/10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed font-sans">
              <p>
                My journey began with a <span className="text-white font-semibold">Bachelor of Science in Computer Science (2022–2025)</span>, where I established deep fundamentals in algorithms, data structures, relational database architecture, and object-oriented programming.
              </p>
              <p>
                Currently pursuing my <span className="text-white font-semibold">Master of Computer Applications (MCA, 2025–2027)</span> at Adi Shankara Institute of Engineering and Technology, I have shifted from theoretical computing to hands-on physical-digital systems engineering.
              </p>
              <p>
                Rather than staying isolated in software, I bridge microcontroller hardware (<span className="text-emerald-400 font-mono">Arduino/ESP32</span>), environmental telemetry, and machine learning models in projects like <span className="text-orange-400 font-mono font-semibold">FireGuard AI</span>, as well as civic water resource monitoring platforms.
              </p>
            </div>

            {/* Core Interest Badges */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="text-xs font-mono text-gray-400 mb-3 uppercase tracking-wider">
                CORE EXPLORATION DOMAINS:
              </div>
              <div className="flex flex-wrap gap-2">
                {personalInfo.interests.map((interest, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-cyan-300 transition-colors"
                  >
                    #{interest.replace(/\s+/g, '')}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Quick Real Milestones Grid (5 cols) - Slides from Right */}
          <motion.div 
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="glass-card rounded-2xl p-5 border border-white/10 hover:border-emerald-500/40 transition-all hover:scale-[1.03]">
              <div className="text-2xl font-heading font-black text-emerald-400 mb-1">
                21-Hour
              </div>
              <div className="text-xs font-mono text-gray-300 font-semibold mb-1">
                HackAstra Coordinator
              </div>
              <div className="text-[11px] text-gray-400 leading-snug">
                Coordinated logistics and team communication for an intensive 21-hr collegiate hackathon.
              </div>
            </div>

            <div className="glass-card rounded-2xl p-5 border border-white/10 hover:border-cyan-500/40 transition-all hover:scale-[1.03]">
              <div className="text-2xl font-heading font-black text-cyan-400 mb-1">
                20+
              </div>
              <div className="text-xs font-mono text-gray-300 font-semibold mb-1">
                Workshop Students
              </div>
              <div className="text-[11px] text-gray-400 leading-snug">
                Facilitated hands-on visual design, typography, and layout sessions.
              </div>
            </div>

            <div className="glass-card rounded-2xl p-5 border border-white/10 hover:border-purple-500/40 transition-all hover:scale-[1.03]">
              <div className="text-2xl font-heading font-black text-purple-400 mb-1">
                6 Verified
              </div>
              <div className="text-xs font-mono text-gray-300 font-semibold mb-1">
                Certifications
              </div>
              <div className="text-[11px] text-gray-400 leading-snug">
                Skill India, GP3 MERN, n8n, G-TEC Python, Coursera, IBM/Cognitive Class.
              </div>
            </div>

            <div className="glass-card rounded-2xl p-5 border border-white/10 hover:border-orange-500/40 transition-all hover:scale-[1.03]">
              <div className="text-2xl font-heading font-black text-orange-400 mb-1">
                4 Projects
              </div>
              <div className="text-xs font-mono text-gray-300 font-semibold mb-1">
                Engineered Builds
              </div>
              <div className="text-[11px] text-gray-400 leading-snug">
                FireGuard AI, Water Resource Monitoring, E-Commerce, and Student Analytics.
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4 Pillars of Competence with Staggered Scroll Rise */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={i}
                variants={cardRise}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1 }}
                className={`glass-card rounded-2xl p-6 border ${pillar.border} hover:scale-[1.03] transition-all`}
              >
                <div className={`w-10 h-10 rounded-xl ${pillar.bg} border ${pillar.border} flex items-center justify-center mb-4`}>
                  <Icon className={`w-5 h-5 ${pillar.color}`} />
                </div>
                <h3 className="font-heading font-bold text-base text-white mb-2">
                  {pillar.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed font-sans">
                  {pillar.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
