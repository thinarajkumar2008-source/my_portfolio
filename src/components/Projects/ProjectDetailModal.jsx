import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, Layers, Sparkles, Terminal } from 'lucide-react';
import { ProjectCanvasPreview } from './ProjectCanvasPreview';
import { ErrorBoundary } from '../common/ErrorBoundary';

export const ProjectDetailModal = ({ project, isOpen, onClose }) => {
  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#070B14]/80 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-3xl rounded-3xl bg-[#0D1424] border border-[#42E8D8]/30 shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10 bg-[#111C30]/50">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#42E8D8]/10 text-[#42E8D8] border border-[#42E8D8]/30">
                {project.badge}
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-wide">
                {project.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#42E8D8]/50 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
            
            {/* 3D Scene View */}
            <div className="rounded-2xl border border-white/10 overflow-hidden bg-[#070B14]">
              <ErrorBoundary fallback={<div className="h-44 flex items-center justify-center font-mono text-xs text-[#42E8D8]">3D Model Loaded</div>}>
                <ProjectCanvasPreview type={project.previewType} accentColor={project.accentColor} />
              </ErrorBoundary>
            </div>

            {/* Subtitle & Deep Description */}
            <div className="space-y-2">
              <h4 className="text-sm font-mono text-[#8AF7EF] uppercase tracking-wider">
                {project.subtitle}
              </h4>
              <p className="text-sm sm:text-base text-content-secondary leading-relaxed">
                {project.longDescription || project.description}
              </p>
            </div>

            {/* Core Features List */}
            <div className="space-y-3">
              <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <Sparkles size={14} className="text-[#B7A4FF]" />
                Key Engineered Capabilities
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.features.map((feature, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#111C30]/60 border border-white/5 text-xs text-slate-200"
                  >
                    <CheckCircle2 size={16} className="text-[#42E8D8] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Pills */}
            <div className="space-y-3">
              <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <Layers size={14} className="text-[#42E8D8]" />
                Architecture & Technologies
              </h5>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-mono bg-[#070B14] text-[#8AF7EF] border border-[#42E8D8]/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Action Bar */}
          <div className="p-6 border-t border-white/10 bg-[#111C30]/50 flex flex-wrap items-center justify-between gap-4">
            <span className="text-[11px] font-mono text-content-secondary">
              Verified Profile: github.com/thinarajkumar2008-source
            </span>

            <div className="flex items-center gap-3">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl font-mono text-xs uppercase bg-[#0D1424] text-white border border-white/20 hover:border-[#42E8D8] hover:text-[#42E8D8] flex items-center gap-2 transition-colors"
              >
                <Github size={15} />
                <span>Source Code</span>
              </a>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 rounded-xl font-mono text-xs uppercase font-bold text-[#070B14] bg-[#42E8D8] shadow-neon-cyan hover:shadow-[0_0_20px_rgba(66,232,216,0.8)] flex items-center gap-2 transition-all"
              >
                <span>Live Repository / Demo</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
