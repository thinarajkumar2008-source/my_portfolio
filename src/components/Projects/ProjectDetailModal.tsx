import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Github,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Layers,
} from 'lucide-react';
import { ProjectItem, PROJECTS_DATA } from '../../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onSelectProject,
}) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const currentIndex = project
    ? PROJECTS_DATA.findIndex((p) => p.id === project.id)
    : -1;
  const prevProject =
    currentIndex >= 0
      ? PROJECTS_DATA[(currentIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length]
      : null;
  const nextProject =
    currentIndex >= 0
      ? PROJECTS_DATA[(currentIndex + 1) % PROJECTS_DATA.length]
      : null;

  const modalContent = (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#040307]/80 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border-[#C9A24D]/45 p-6 sm:p-9"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project case study"
              className="sticky float-right right-0 top-0 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A24D]/45 bg-[#0F2238] text-[#C9A24D] transition-colors hover:bg-[#C9A24D] hover:text-[#040307]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-3 flex flex-wrap items-center gap-3">
              <span className="font-mono-code text-xs font-bold text-[#C9A24D]">
                CASE STUDY // PROJECT {project.number}
              </span>
              <span className="h-px w-8 bg-[#C9A24D]/35" />
              <span className="font-mono-code text-xs text-white/80">{project.category}</span>
            </div>

            <h3
              id="project-modal-title"
              className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              {project.title}
            </h3>

            {/* 06. Visual Showcase */}
            <div className="mt-6">
              <h4 className="mb-2.5 font-mono-code text-xs uppercase tracking-[0.22em] text-[#C9A24D]">
                06. Visual Showcase
              </h4>
              <ProjectVisual project={project} />
              <div className="mt-3 flex flex-wrap gap-2">
                {project.showcaseLabels.map((label) => (
                  <span
                    key={label}
                    className="rounded-md border border-white/15 bg-[#0F2238] px-2.5 py-1 font-mono-code text-[10px] text-white/85"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 space-y-6">
              <div>
                <h4 className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#C9A24D]">
                  01. Project Introduction
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-white/85 sm:text-base">
                  {project.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-[#C9A24D]/25 bg-[#0F2238] p-5">
                  <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-[#C9A24D]">
                    <AlertTriangle className="h-4 w-4" />
                    <span>02. Problem Statement</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#C9A24D]/25 bg-[#0F2238] p-5">
                  <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-[#C9A24D]">
                    <Lightbulb className="h-4 w-4" />
                    <span>03. Solution</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                    {project.proposedSolution}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#C9A24D]">
                  04. Features
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-[#C9A24D]/25 bg-[#0F2238] p-3.5 text-xs leading-relaxed text-white sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#C9A24D]">
                  05. Technologies Used
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#C9A24D]/35 bg-[#0F2238] px-3.5 py-1.5 font-mono-code text-xs text-[#C9A24D]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#C9A24D]">
                  07. Development Details
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.developmentChallenges.map((challenge) => (
                    <li
                      key={challenge}
                      className="flex items-start gap-2.5 rounded-xl border border-[#C9A24D]/20 bg-[#0F2238] px-4 py-3 text-xs leading-relaxed text-white/85 sm:text-sm"
                    >
                      <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24D]" />
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#C9A24D]/25 pt-6">
              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C9A24D] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#040307] transition-colors hover:bg-white hover:text-[#0F2238]"
                  >
                    <Github className="h-4 w-4" />
                    <span>08. GitHub Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center rounded-full border border-[#C9A24D]/30 bg-[#0F2238] px-4 py-2 font-mono-code text-[11px] text-white/80">
                    08. GitHub Repository: Editable in portfolio.ts
                  </span>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24D]/45 bg-[#17324A] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#C9A24D] transition-colors hover:bg-[#C9A24D] hover:text-[#040307]"
                  >
                    <span>09. Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center rounded-full border border-white/15 bg-[#0F2238] px-4 py-2 font-mono-code text-[11px] text-white/75">
                    09. Live Demo: Available upon deployment
                  </span>
                )}
              </div>

              {prevProject && nextProject && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(prevProject)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24D]/35 bg-[#0F2238] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-[#C9A24D] hover:text-[#C9A24D]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>{prevProject.title}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24D]/35 bg-[#0F2238] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-[#C9A24D] hover:text-[#C9A24D]"
                  >
                    <span>{nextProject.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(modalContent, document.body);
};
