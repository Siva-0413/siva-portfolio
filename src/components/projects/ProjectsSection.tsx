import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../../data/projectsData';
import { Project } from '../../types/portfolio';
import { FireGuardFeatured } from './FireGuardFeatured';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { FolderGit2 } from 'lucide-react';
import { fadeUp, sectionHeaderVariant } from '../../utils/animations';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const secondaryProjects = projectsData.filter(p => !p.featured);

  return (
    <section id="projects" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          variants={sectionHeaderVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col items-center text-center space-y-4 mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-300 font-mono text-xs">
            <span>// SYSTEM.PROJECTS</span>
            <span>•</span>
            <span>HARDWARE • AI • WEB • DATA</span>
          </div>

          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight">
            Engineered Systems & Real-World Builds
          </h2>

          <p className="text-gray-400 text-sm max-w-2xl font-sans">
            Practical technology solutions bridging physical sensors, intelligent classification models, civic utilities, and modern web architectures.
          </p>
        </motion.div>

        {/* Hero Featured Project: FireGuard AI with Scroll Entrance */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <FireGuardFeatured onSelectProject={setSelectedProject} />
        </motion.div>

        {/* Secondary Projects Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-xs text-gray-400">
            <FolderGit2 className="w-4 h-4 text-cyan-400" />
            <span>ADDITIONAL REAL-WORLD PROJECTS</span>
          </div>
          <span className="text-[11px] font-mono text-gray-500">
            {secondaryProjects.length} REPOSITORIES & SYSTEMS
          </span>
        </div>

        {/* Secondary Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {secondaryProjects.map((proj) => (
            <ProjectCard
              key={proj.id}
              project={proj}
              onOpenModal={setSelectedProject}
            />
          ))}
        </div>

        {/* Detailed Modal Drawer */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
};
