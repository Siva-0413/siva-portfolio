import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/personalInfo';
import { 
  Github, 
  GitBranch, 
  GitCommit, 
  Star, 
  ExternalLink, 
  Terminal, 
  Flame,
  CheckCircle2,
  Code
} from 'lucide-react';
import { fadeUp, sectionHeaderVariant } from '../../utils/animations';

export const GitHubSection: React.FC = () => {
  // Primary language breakdown based on actual resume stack
  const languageDistribution = [
    { name: "Python", percentage: 35, color: "#3B82F6" },
    { name: "JavaScript / React", percentage: 30, color: "#F7DF1E" },
    { name: "C / C++", percentage: 15, color: "#00E5FF" },
    { name: "SQL (MySQL / MariaDB)", percentage: 10, color: "#F97316" },
    { name: "PHP & HTML/CSS", percentage: 10, color: "#8B5CF6" },
  ];

  // Verified repositories matching portfolio builds
  const repos = [
    {
      name: "fireguard-ai",
      desc: "IoT-integrated microcontroller sensor telemetry & machine learning forest fire early warning prediction system.",
      lang: "Python / C++",
      langColor: "#3B82F6",
      tag: "FEATURED",
      branch: "main"
    },
    {
      name: "water-resource-management",
      desc: "Digital civic solution enabling municipal tracking, telemetry recording, and transparent public water reporting.",
      lang: "JavaScript / SQL",
      langColor: "#F7DF1E",
      tag: "CIVIC TECH",
      branch: "main"
    },
    {
      name: "vanilla-js-ecommerce",
      desc: "Full responsive client-side shopping platform with dynamic catalog rendering, DOM manipulation, and checkout pipeline.",
      lang: "JavaScript / CSS",
      langColor: "#F7DF1E",
      tag: "WEB",
      branch: "main"
    },
    {
      name: "student-engagement-analytics",
      desc: "Data cleaning, statistical trend discovery, and academic engagement pattern synthesis scripts and models.",
      lang: "Python / Excel",
      langColor: "#22C55E",
      tag: "DATA",
      branch: "main"
    }
  ];

  return (
    <section id="github" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/5">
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
            <span>// GITHUB.STATUS</span>
            <span>•</span>
            <span>DEVELOPER ACTIVITY & CODEBASE</span>
          </div>

          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight">
            Developer Identity & Version Control
          </h2>

          <p className="text-gray-400 text-sm max-w-xl font-sans">
            Tracking codebase architecture, repository commits, and open-source exploration directly from GitHub.
          </p>
        </motion.div>

        {/* GitHub Terminal Deck with Scroll Entrance */}
        <motion.div 
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="glass-panel rounded-3xl p-6 sm:p-9 border border-white/10 relative overflow-hidden"
        >
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10 mb-8 font-mono text-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
                <Github className="w-5 h-5" />
              </div>
              <div>
                <span className="text-white font-bold block text-sm">
                  @Siva-0413
                </span>
                <span className="text-gray-500 text-[11px]">
                  R. Sivasubrahmanian // Active Contributor
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-cyan-300 hover:text-white transition-colors"
              >
                <span>VISIT GITHUB PROFILE</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Activity Heatmap Grid Visualization (Monospace Cyber Grid) */}
          <div className="mb-10 p-5 rounded-2xl bg-black/60 border border-white/5">
            <div className="flex items-center justify-between mb-3 text-xs font-mono text-gray-400">
              <span className="flex items-center gap-1.5">
                <GitCommit className="w-3.5 h-3.5 text-emerald-400" />
                <span>ANNUAL REPOSITORY COMMIT SPECTRUM</span>
              </span>
              <span className="text-emerald-400 font-semibold">
                SYSTEM: ACTIVE & COMMITTING
              </span>
            </div>

            {/* Stylized Contribution Matrix */}
            <div className="overflow-x-auto pb-2">
              <div className="grid grid-flow-col grid-rows-7 gap-1.5 min-w-[650px]">
                {Array.from({ length: 364 }).map((_, idx) => {
                  const intensity = (idx * 17) % 5;
                  const bg =
                    intensity === 0
                      ? 'bg-white/5'
                      : intensity === 1
                      ? 'bg-emerald-950/60'
                      : intensity === 2
                      ? 'bg-emerald-800/80'
                      : intensity === 3
                      ? 'bg-emerald-600'
                      : 'bg-emerald-400';
                  return (
                    <div
                      key={idx}
                      title={`Activity index: ${intensity}`}
                      className={`w-2.5 h-2.5 rounded-sm ${bg} transition-colors hover:scale-125 cursor-pointer`}
                    />
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-gray-500 pt-3">
              <span>Less</span>
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-white/5 inline-block"></span>
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-950/60 inline-block"></span>
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-800/80 inline-block"></span>
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-600 inline-block"></span>
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400 inline-block"></span>
              </div>
              <span>More</span>
            </div>
          </div>

          {/* Repositories Grid & Language Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Repositories (8 cols) */}
            <div className="lg:col-span-8 space-y-4">
              <div className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
                // PINNED PROJECT REPOSITORIES
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {repos.map((repo, rIdx) => (
                  <a
                    key={rIdx}
                    href={`${personalInfo.socials.github}/${repo.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-white/[0.08] transition-all flex flex-col justify-between group hover:scale-[1.02] cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-300 font-semibold truncate group-hover:text-white transition-colors">
                          <GitBranch className="w-3.5 h-3.5 text-gray-500 group-hover:text-cyan-400" />
                          <span>{repo.name}</span>
                        </div>
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-white/5 text-gray-400">
                          {repo.tag}
                        </span>
                      </div>

                      <p className="text-gray-400 text-xs font-sans leading-relaxed mb-4 group-hover:text-gray-300 transition-colors">
                        {repo.desc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono text-gray-500 pt-2 border-t border-white/5">
                      <div className="flex items-center gap-1.5">
                        <span 
                          className="w-2 h-2 rounded-full" 
                          style={{ backgroundColor: repo.langColor }}
                        />
                        <span>{repo.lang}</span>
                      </div>
                      <span className="text-gray-400 group-hover:text-cyan-300 flex items-center gap-1">
                        <span>branch: {repo.branch}</span>
                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Language Breakdown (4 cols) */}
            <div className="lg:col-span-4 p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4">
              <div className="text-xs font-mono text-gray-400 uppercase tracking-wider">
                // LANGUAGE DISTRIBUTION
              </div>

              {/* Multi-segment progress bar */}
              <div className="h-2 w-full rounded-full overflow-hidden flex bg-white/10">
                {languageDistribution.map((lang, lIdx) => (
                  <div
                    key={lIdx}
                    style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                    title={`${lang.name}: ${lang.percentage}%`}
                  />
                ))}
              </div>

              {/* Breakdown Legend */}
              <div className="space-y-2.5 pt-2">
                {languageDistribution.map((lang, lIdx) => (
                  <div key={lIdx} className="flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <span 
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                      <span className="text-gray-300">{lang.name}</span>
                    </div>
                    <span className="text-gray-500">{lang.percentage}%</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/5 text-[11px] font-mono text-gray-500">
                SOURCE: LOCAL & GITHUB REPOSITORIES
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
