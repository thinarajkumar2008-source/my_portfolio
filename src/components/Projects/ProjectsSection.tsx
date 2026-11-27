import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Layers } from 'lucide-react';
import { PORTFOLIO_PROFILE, PROJECTS_DATA, ProjectItem } from '../../data/portfolio';
import { usePrefersReducedMotion } from '../../utils/webgl';
import { ProjectVisual } from './ProjectVisual';
import { ProjectDetailModal } from './ProjectDetailModal';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  reducedMotion: boolean;
  onSelect: (project: ProjectItem) => void;
}

const ProjectShowcaseCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  reducedMotion,
  onSelect,
}) => {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -py * 5,
      rotateY: px * 5,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={reducedMotion ? undefined : { rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
      style={{ transformStyle: 'preserve-3d', perspective: 1100 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#C9A24D]/35 bg-[#17324A] p-6 shadow-[0_20px_50px_rgba(4,3,7,0.4)] transition-all duration-300 hover:border-[#C9A24D] sm:p-7"
    >
      <div className="relative z-10">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="font-mono-code text-xs font-bold text-[#C9A24D]">
              PROJECT {project.number}
            </span>
            <span className="text-[#C9A24D]/45">/</span>
            <span className="font-mono-code text-[11px] uppercase tracking-wider text-white/80">
              {project.category}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Open case study for ${project.title}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A24D]/45 bg-[#0F2238] text-[#C9A24D] transition-all duration-300 group-hover:border-[#C9A24D] group-hover:bg-[#C9A24D] group-hover:text-[#040307]"
          >
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div
          onClick={() => onSelect(project)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelect(project);
            }
          }}
          className="cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24D]"
        >
          <ProjectVisual project={project} />
        </div>

        <div className="mt-6">
          <h3 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-white/85 sm:text-base">
            {project.description}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.showcaseLabels.map((label) => (
            <span
              key={label}
              className="rounded-md border border-white/15 bg-[#0F2238] px-2.5 py-0.5 font-mono-code text-[10px] text-white/85"
            >
              {label}
            </span>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#C9A24D]/30 bg-[#0F2238] px-3 py-1 font-mono-code text-[11px] text-[#C9A24D]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#C9A24D]/25 pt-5">
        <div className="flex flex-wrap items-center gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#C9A24D]/40 bg-[#0F2238] px-4 py-2 text-xs font-semibold text-white transition-all hover:border-[#C9A24D] hover:text-[#C9A24D]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          ) : (
            <span className="inline-flex items-center rounded-full border border-white/15 bg-[#0F2238] px-3.5 py-1.5 font-mono-code text-[10px] text-white/70">
              Repo link editable
            </span>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24D]/45 bg-[#0F2238] px-4 py-2 text-xs font-semibold text-[#C9A24D] transition-all hover:bg-[#C9A24D] hover:text-[#040307]"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#C9A24D] px-4 py-2 font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#040307] transition-colors hover:bg-white hover:text-[#0F2238]"
        >
          <Layers className="h-3.5 w-3.5" />
          <span>View Project</span>
        </button>
      </div>
    </motion.article>
  );
};

export const ProjectsSection: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#0F2238] py-24 sm:py-32"
    >
      <div className="hairline-divider mx-auto mb-20 max-w-6xl opacity-85" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono-code text-xs uppercase tracking-[0.3em] text-[#C9A24D]">
              03 // Featured Projects
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              MY CREATIVE <span className="text-[#C9A24D]">WORK.</span>
            </h2>
            <p className="mt-2 text-lg text-white/80 sm:text-xl">
              Turning ideas into real-world digital experiences.
            </p>
          </div>

          <a
            href={PORTFOLIO_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#C9A24D]/45 bg-[#17324A] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:border-[#C9A24D] hover:text-[#C9A24D]"
          >
            <Github className="h-4 w-4 text-[#C9A24D]" />
            <span>All GitHub Repositories</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROJECTS_DATA.map((project, index) => (
            <ProjectShowcaseCard
              key={project.id}
              project={project}
              index={index}
              reducedMotion={reducedMotion}
              onSelect={setActiveProject}
            />
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onSelectProject={setActiveProject}
      />
    </section>
  );
};
