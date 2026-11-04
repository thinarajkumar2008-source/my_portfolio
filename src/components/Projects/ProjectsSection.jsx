import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, Sparkles, Layers } from 'lucide-react';
import { projectsData } from '../../data/portfolioData';
import { ProjectCard3D } from './ProjectCard3D';
import { ProjectDetailModal } from './ProjectDetailModal';

export const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <section id="projects" className="relative py-28 overflow-hidden bg-[#070B14] cyber-grid">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-[#42E8D8]/5 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[600px] h-[600px] rounded-full bg-[#B7A4FF]/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111C30]/80 border border-[#42E8D8]/30 mb-4"
          >
            <FolderGit2 size={14} className="text-[#42E8D8]" />
            <span className="text-xs font-mono text-[#42E8D8] tracking-widest uppercase">
              Engineered Works & Innovations
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-white uppercase"
          >
            PROJECTS THAT DEFINE <span className="gradient-text-cyan">MY JOURNEY</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xs sm:text-sm font-mono text-content-secondary mt-3 max-w-2xl"
          >
            Each application represents a dedicated engineering milestone—spanning full stack e-commerce, AI discovery engines, disaster GIS modeling, and academic ledgers.
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="w-24 h-1 bg-gradient-to-r from-transparent via-[#42E8D8] to-transparent mt-4"
          />
        </div>

        {/* 6 Interactive 3D Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {projectsData.map((project, index) => (
            <ProjectCard3D
              key={project.id}
              project={project}
              index={index}
              onOpenModal={handleOpenModal}
            />
          ))}
        </div>

        {/* Deep Dive Project Modal */}
        <ProjectDetailModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />

        {/* Project Callout */}
        <div className="mt-16 text-center">
          <p className="text-xs font-mono text-content-secondary">
            Looking for source files & commit histories?{' '}
            <a
              href="https://github.com/thinarajkumar2008-source"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#42E8D8] hover:underline"
            >
              Explore my verified GitHub repositories →
            </a>
          </p>
        </div>

      </div>
    </section>
  );
};
