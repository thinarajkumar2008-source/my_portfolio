import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Sparkles, Layers, ArrowUpRight } from 'lucide-react';
import { ProjectCanvasPreview } from './ProjectCanvasPreview';
import { ErrorBoundary } from '../common/ErrorBoundary';

export const ProjectCard3D = ({ project, index, onOpenModal }) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -8;
    const rY = ((x - centerX) / centerX) * 8;

    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      style={{ perspective: 1200 }}
      className="h-full flex"
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: isHovered ? 'transform 0.08s ease-out' : 'transform 0.5s ease-out',
        }}
        className={`relative w-full rounded-3xl bg-[#0D1424]/90 backdrop-blur-2xl border transition-all duration-300 p-6 flex flex-col justify-between overflow-hidden group ${
          isHovered
            ? 'border-[#42E8D8]/50 shadow-[0_15px_40px_-10px_rgba(66,232,216,0.25)] bg-[#111C30]'
            : 'border-white/10'
        }`}
      >
        {/* Subtle Ambient Radial Highlight */}
        <div
          className="absolute -top-20 -right-20 w-44 h-44 rounded-full blur-3xl pointer-events-none transition-opacity duration-300"
          style={{
            backgroundColor: project.accentColor || '#42E8D8',
            opacity: isHovered ? 0.2 : 0.05,
          }}
        />

        {/* Top Part: 3D Scene Preview */}
        <div>
          <div className="relative mb-5 rounded-2xl overflow-hidden border border-white/10 group-hover:border-[#42E8D8]/30 transition-colors">
            {/* Top Badge */}
            <div className="absolute top-3 left-3 z-10">
              <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#070B14]/80 backdrop-blur-md text-[#42E8D8] border border-[#42E8D8]/30">
                {project.badge}
              </span>
            </div>

            {/* Interactive 3D Canvas Preview */}
            <ErrorBoundary fallback={<div className="h-44 flex items-center justify-center font-mono text-xs text-[#42E8D8]">3D Preview Active</div>}>
              <ProjectCanvasPreview
                type={project.previewType}
                accentColor={project.accentColor}
              />
            </ErrorBoundary>
          </div>

          {/* Project Title and Subtitle */}
          <div className="space-y-1 mb-3">
            <h3 className="text-xl font-display font-bold text-white group-hover:text-[#42E8D8] transition-colors flex items-center justify-between">
              <span>{project.title}</span>
              <ArrowUpRight
                size={18}
                className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#42E8D8]"
              />
            </h3>
            <p className="text-xs font-mono text-[#8AF7EF]">
              {project.subtitle}
            </p>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-content-secondary leading-relaxed mb-4 line-clamp-3">
            {project.description}
          </p>

          {/* Technology Stack Pills */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-[#070B14] text-slate-300 border border-white/5 group-hover:border-[#42E8D8]/20 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Action Buttons */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl font-mono text-xs text-content-secondary hover:text-white bg-[#070B14] border border-white/10 hover:border-white/30 transition-all"
            aria-label={`View ${project.title} on GitHub`}
          >
            <Github size={14} />
            <span>GitHub</span>
          </a>

          <button
            onClick={() => onOpenModal(project)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-mono text-xs font-semibold uppercase tracking-wider text-[#070B14] bg-[#42E8D8] shadow-neon-cyan hover:shadow-[0_0_20px_rgba(66,232,216,0.8)] transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <span>View Project</span>
            <ExternalLink size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
