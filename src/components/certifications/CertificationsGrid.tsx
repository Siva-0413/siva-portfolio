import React from 'react';
import { motion } from 'framer-motion';
import { certificationsData } from '../../data/certificationsData';
import { Award, ShieldCheck, CheckCircle2, ExternalLink } from 'lucide-react';
import { fadeUp, sectionHeaderVariant } from '../../utils/animations';

export const CertificationsGrid: React.FC = () => {
  return (
    <section id="certifications" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          variants={sectionHeaderVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col items-center text-center space-y-4 mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs">
            <span>// VERIFIED CREDENTIALS</span>
            <span>•</span>
            <span>INDUSTRY & ACADEMIC CERTIFICATIONS</span>
          </div>

          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight">
            Accreditations & Certifications
          </h2>

          <p className="text-gray-400 text-sm max-w-xl font-sans">
            Verified course certifications across full stack MERN, data analytics, workflow automation, and relational database systems.
          </p>
        </motion.div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsData.map((cert) => (
            <motion.div
              key={cert.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="glass-card rounded-2xl p-6 border border-white/10 hover:border-emerald-500/40 flex flex-col justify-between group transition-all hover:scale-[1.02]"
            >
              <div>
                {/* Header Tag with Verification Shield */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400 group-hover:text-cyan-400 transition-colors">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono text-emerald-400 flex items-center gap-1 font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{cert.verificationBadge || 'VERIFIED'}</span>
                  </span>
                </div>

                {/* Title & Issuer */}
                <h3 className="font-heading font-bold text-lg text-white mb-1 group-hover:text-emerald-300 transition-colors">
                  {cert.title}
                </h3>
                <div className="text-xs font-mono text-cyan-400 mb-4">
                  Issued by: {cert.issuer}
                </div>

                {/* Covered Skills */}
                <div className="space-y-1.5 pt-2">
                  <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-2">
                    VERIFIED DOMAINS COVERED:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skillsCovered.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 rounded-md bg-white/5 border border-white/5 text-[11px] font-mono text-gray-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-500">
                <span>STATUS: VERIFIED</span>
                <span className="text-emerald-400 font-semibold">AUTHENTIC</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
