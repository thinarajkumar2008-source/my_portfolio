import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Code2, Sparkles, Terminal, ChevronRight, Layers } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import { DeveloperWorkspace3D } from './DeveloperWorkspace3D';
import { FallbackHero3D } from './FallbackHero3D';
import { ErrorBoundary } from '../common/ErrorBoundary';

export const HeroSection = () => {
  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const topOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden cyber-grid"
    >
      {/* Background ambient radial glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#42E8D8]/10 blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] rounded-full bg-[#B7A4FF]/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[calc(100vh-140px)]">
          
          {/* Left Column: Text & Content Reveal */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left space-y-6">
            
            {/* Live Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111C30]/80 border border-[#42E8D8]/30 backdrop-blur-md w-fit shadow-[0_0_15px_rgba(66,232,216,0.15)]"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#42E8D8] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#42E8D8]"></span>
              </span>
              <span className="text-xs font-mono font-medium text-[#42E8D8] tracking-wider uppercase">
                Kongu Engineering College • IT 2025–2029
              </span>
            </motion.div>

            {/* Main Name Heading with Apple/Awwwards Bold Typography */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-2"
            >
              <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.3em] text-[#8AF7EF]">
                Hello World, I Am
              </p>
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-display font-extrabold tracking-tight text-white leading-none">
                <span className="block gradient-text-cyan drop-shadow-sm">
                  {personalInfo.name}
                </span>
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-base sm:text-lg lg:text-xl font-mono text-[#B7A4FF] tracking-wide"
            >
              {personalInfo.tagline}
            </motion.p>

            {/* Introduction Statement */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-content-secondary text-sm sm:text-base leading-relaxed max-w-xl font-sans"
            >
              {personalInfo.heroSubtitle}
            </motion.p>

            {/* Key Quick Metas */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2"
            >
              <div className="p-3 rounded-xl bg-[#0D1424]/80 border border-white/5">
                <span className="block text-[10px] font-mono text-[#8AF7EF] uppercase">Target Role</span>
                <span className="font-semibold text-xs text-white">Software Engineer</span>
              </div>
              <div className="p-3 rounded-xl bg-[#0D1424]/80 border border-white/5">
                <span className="block text-[10px] font-mono text-[#B7A4FF] uppercase">Projects</span>
                <span className="font-semibold text-xs text-white">6 Featured Apps</span>
              </div>
              <div className="p-3 rounded-xl bg-[#0D1424]/80 border border-white/5 col-span-2 sm:col-span-1">
                <span className="block text-[10px] font-mono text-[#42E8D8] uppercase">Focus</span>
                <span className="font-semibold text-xs text-white">3D & Full Stack</span>
              </div>
            </motion.div>

            {/* Two Main CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 pt-4"
            >
              <button
                onClick={() => handleScrollTo('projects')}
                className="group relative px-6 py-3.5 rounded-xl font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-[#070B14] bg-[#42E8D8] shadow-neon-cyan hover:shadow-[0_0_30px_rgba(66,232,216,0.8)] transition-all duration-300 flex items-center gap-2 transform hover:-translate-y-0.5"
              >
                <span>EXPLORE MY WORK</span>
                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => handleScrollTo('contact')}
                className="group px-6 py-3.5 rounded-xl font-mono text-xs sm:text-sm font-medium uppercase tracking-wider text-white bg-[#111C30]/80 border border-[#42E8D8]/30 hover:border-[#42E8D8] hover:bg-[#16233d] transition-all duration-300 flex items-center gap-2 transform hover:-translate-y-0.5 shadow-glass-card"
              >
                <span>CONTACT ME</span>
                <Sparkles size={16} className="text-[#8AF7EF] group-hover:rotate-12 transition-transform" />
              </button>
            </motion.div>
          </div>

          {/* Right Column: 3D Developer Workspace */}
          <div className="lg:col-span-6 relative w-full flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="w-full relative"
            >
              {/* Outer Glowing Decorative Orbit Ring */}
              <div className="absolute inset-0 m-auto w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] rounded-full border border-[#42E8D8]/10 pointer-events-none animate-spin-slow" />
              <div className="absolute inset-0 m-auto w-[240px] h-[240px] sm:w-[360px] sm:h-[360px] rounded-full border border-[#B7A4FF]/10 pointer-events-none" />

              <ErrorBoundary fallback={<FallbackHero3D />}>
                <DeveloperWorkspace3D />
              </ErrorBoundary>

              {/* Interactive 3D Badge Tooltip */}
              <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 px-3 py-1.5 rounded-lg bg-[#0D1424]/80 backdrop-blur-md border border-[#42E8D8]/20 flex items-center gap-2 pointer-events-none">
                <span className="w-1.5 h-1.5 rounded-full bg-[#42E8D8] animate-ping" />
                <span className="text-[10px] font-mono text-slate-300 tracking-wider">
                  Interactive 3D Workspace • Move Cursor
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => handleScrollTo('about')}
            className="group flex flex-col items-center gap-2 text-content-secondary hover:text-[#42E8D8] transition-colors cursor-pointer"
            aria-label="Scroll down to About section"
          >
            <span className="text-[10px] font-mono tracking-[0.25em] uppercase">
              Scroll Down
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-8 h-12 rounded-full border border-white/20 group-hover:border-[#42E8D8]/60 flex items-start justify-center p-2 transition-colors"
            >
              <div className="w-1 h-2 rounded-full bg-[#42E8D8]" />
            </motion.div>
          </button>
        </div>
      </div>
    </section>
  );
};
