import React from 'react';
import { motion } from 'framer-motion';
import { Project } from '../../types/portfolio';
import { 
  ExternalLink, 
  Layers, 
  ArrowUpRight, 
  Droplet, 
  ShoppingBag, 
  LineChart,
  CheckCircle2
} from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onOpenModal: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenModal }) => {
  const getIcon = () => {
    switch (project.category) {
      case 'Public Tech':
        return <Droplet className="w-5 h-5 text-cyan-400" />;
      case 'Web Development':
        return <ShoppingBag className="w-5 h-5 text-emerald-400" />;
      case 'Data Analytics':
        return <LineChart className="w-5 h-5 text-purple-400" />;
      default:
        return <Layers className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55 }}
      whileHover={{ y: -5 }}
      onClick={() => onOpenModal(project)}
      className="glass-card rounded-2xl p-6 border border-white/10 hover:border-cyan-400/50 cursor-pointer flex flex-col justify-between group transition-colors shadow-lg hover:shadow-[0_10px_30px_rgba(0,229,255,0.15)]"
    >
      <div>
        {/* Top Card Bar */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
              {getIcon()}
            </div>
            <div>
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider block">
                {project.category}
              </span>
              <span className="text-[10px] font-mono text-gray-500">
                {project.status.toUpperCase()}
              </span>
            </div>
          </div>
          <div className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-cyan-500/20 group-hover:text-cyan-300 text-gray-400 flex items-center justify-center transition-colors">
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>

        {/* Project Title & Subtitle */}
        <h3 className="font-heading font-bold text-lg text-white group-hover:text-cyan-300 transition-colors mb-1">
          {project.title}
        </h3>
        <p className="font-mono text-xs text-gray-400 mb-3">
          {project.subtitle}
        </p>

        {/* Description */}
        <p className="text-gray-400 text-xs font-sans leading-relaxed line-clamp-3 mb-4">
          {project.description}
        </p>

        {/* Technologies List */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technologies.slice(0, 4).map((tech, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] font-mono text-gray-300 border border-white/5"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-1.5 py-0.5 rounded-md text-[10px] font-mono text-gray-500">
              +{project.technologies.length - 4} more
            </span>
          )}
        </div>
      </div>

      {/* Card Footer */}
      <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-500">
        <span>CLICK FOR SYSTEM DEEP-DIVE</span>
        <span className="text-cyan-400 group-hover:underline">EXPAND &gt;</span>
      </div>
    </motion.div>
  );
};
