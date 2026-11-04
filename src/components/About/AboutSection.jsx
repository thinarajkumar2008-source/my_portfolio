import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Award, Target, BookOpen, Compass, Sparkles, Terminal } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import { ProfileHologram3D } from './ProfileHologram3D';
import { Timeline } from './Timeline';
import { ErrorBoundary } from '../common/ErrorBoundary';

export const AboutSection = () => {
  return (
    <section id="about" className="relative py-28 overflow-hidden bg-[#070B14]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-[#42E8D8]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 rounded-full bg-[#B7A4FF]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111C30]/80 border border-[#42E8D8]/30 mb-4"
          >
            <Compass size={14} className="text-[#42E8D8]" />
            <span className="text-xs font-mono text-[#42E8D8] tracking-widest uppercase">
              Identity & Academic Journey
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-white uppercase"
          >
            BEYOND THE <span className="gradient-text-cyan">CODE</span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="w-24 h-1 bg-gradient-to-r from-transparent via-[#42E8D8] to-transparent mt-4"
          />
        </div>

        {/* Main Grid: Interactive 3D Profile Card & Personal Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
          
          {/* Left Column: Interactive 3D Profile Card with Floating Badges */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative"
          >
            {/* Floating Satellite Badges */}
            <motion.div
              animate={{ y: [-5, 6, -5] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-5 -right-3 sm:-right-5 z-20 px-3 py-1.5 rounded-xl bg-[#0D1424]/90 backdrop-blur-md border border-[#42E8D8]/40 shadow-neon-cyan flex items-center gap-2"
            >
              <Sparkles size={14} className="text-[#42E8D8]" />
              <span className="text-[11px] font-mono text-white font-medium">B.Tech IT</span>
            </motion.div>

            <motion.div
              animate={{ y: [6, -5, 6] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 -left-3 sm:-left-5 z-20 px-3 py-1.5 rounded-xl bg-[#0D1424]/90 backdrop-blur-md border border-[#B7A4FF]/40 shadow-neon-purple flex items-center gap-2"
            >
              <Target size={14} className="text-[#B7A4FF]" />
              <span className="text-[11px] font-mono text-white font-medium">Goal: Software Engineer</span>
            </motion.div>

            {/* Profile Holographic Card */}
            <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#111C30]/90 to-[#0D1424]/95 border border-[#42E8D8]/20 shadow-2xl overflow-hidden group">
              {/* Internal Accent Glow */}
              <div className="absolute top-0 right-0 w-36 h-36 bg-[#42E8D8]/10 rounded-full blur-2xl group-hover:bg-[#42E8D8]/20 transition-all duration-500" />

              {/* 3D Holographic Orbit Avatar */}
              <div className="relative mb-6 flex justify-center">
                <ErrorBoundary fallback={<div className="h-44 flex items-center justify-center font-mono text-xs text-[#42E8D8]">3D Hologram Initialized</div>}>
                  <ProfileHologram3D />
                </ErrorBoundary>
              </div>

              {/* Verified Identity Header */}
              <div className="text-center space-y-1 mb-6">
                <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-wide">
                  {personalInfo.name}
                </h3>
                <p className="text-xs font-mono text-[#42E8D8]">
                  {personalInfo.role}
                </p>
                <p className="text-xs font-mono text-content-secondary">
                  {personalInfo.institution}
                </p>
              </div>

              {/* Structured Spec Attributes */}
              <div className="space-y-3 pt-4 border-t border-white/10 text-xs font-mono">
                <div className="flex justify-between items-center py-1">
                  <span className="text-content-secondary">Department:</span>
                  <span className="text-white font-medium">{personalInfo.department}</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-content-secondary">Academic Period:</span>
                  <span className="text-[#8AF7EF] font-medium">{personalInfo.academicPeriod}</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-content-secondary">Institution:</span>
                  <span className="text-white font-medium">Kongu Engineering College</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-content-secondary">Career Goal:</span>
                  <span className="text-[#B7A4FF] font-medium">{personalInfo.careerGoal}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Introduction Narrative & Professional Interests */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-8 flex flex-col justify-center"
          >
            {/* Terminal Quote Block */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1424]/90 border border-white/10 backdrop-blur-xl relative shadow-glass-card">
              <div className="flex items-center gap-2 mb-4 text-[#42E8D8]">
                <Terminal size={18} />
                <span className="font-mono text-xs uppercase tracking-widest">
                  personal.manifesto // quote
                </span>
              </div>
              <blockquote className="text-base sm:text-lg text-slate-200 leading-relaxed italic font-sans font-light">
                "{personalInfo.introduction}"
              </blockquote>
            </div>

            {/* Professional Interests Cloud */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-[#B7A4FF]" />
                <h4 className="font-mono text-xs font-bold text-white uppercase tracking-widest">
                  Professional Focus & Passions
                </h4>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {personalInfo.professionalInterests.map((interest, idx) => (
                  <motion.span
                    key={interest}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    className="px-3.5 py-2 rounded-xl text-xs font-mono font-medium bg-[#111C30] text-slate-200 border border-[#42E8D8]/20 hover:border-[#42E8D8] hover:text-[#42E8D8] transition-all duration-300 shadow-sm"
                  >
                    #{interest}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Academic Journey Timeline Subsection (2025 – 2029) */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="text-center mb-10">
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white uppercase tracking-wider">
              Academic Roadmap <span className="text-[#42E8D8]">(2025 – 2029)</span>
            </h3>
            <p className="text-xs font-mono text-content-secondary mt-1">
              Structured engineering curriculum & milestones at Kongu Engineering College
            </p>
          </div>

          <Timeline />
        </div>

      </div>
    </section>
  );
};
