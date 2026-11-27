import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../../data/portfolio';
import { isWebGLAvailable, scrollToSection, usePrefersReducedMotion } from '../../utils/webgl';
import { ErrorBoundary } from '../common/ErrorBoundary';
import { MagneticButton } from '../common/MagneticButton';
import { HeroScene3D } from './HeroScene3D';
import { FallbackHeroBackdrop } from './FallbackHeroBackdrop';

export const HeroSection: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [webglReady, setWebglReady] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [portraitSrc, setPortraitSrc] = useState(PORTFOLIO_PROFILE.portraitCutoutSrc);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 120, damping: 24 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 24 });

  const portraitX = useTransform(springX, [-1, 1], [-12, 12]);
  const portraitY = useTransform(springY, [-1, 1], [-9, 9]);
  const auraX = useTransform(springX, [-1, 1], [16, -16]);
  const auraY = useTransform(springY, [-1, 1], [12, -12]);

  useEffect(() => {
    setWebglReady(isWebGLAvailable());
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(nx);
    rawY.set(ny);
    setMouseOffset({ x: nx, y: ny });
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    setMouseOffset({ x: 0, y: 0 });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#0F2238] pt-24 pb-8 sm:pt-28 lg:pt-24"
    >
      {/* Midnight Navy Center (#0F2238 / #17324A) + Deep Navy & Subtle Luxury Black Corners (#0A1A2A / #040307) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            'radial-gradient(ellipse 56% 52% at 0% 0%, rgba(4, 3, 7, 0.72) 0%, rgba(10, 26, 42, 0.82) 48%, transparent 100%)',
            'radial-gradient(ellipse 56% 52% at 100% 0%, rgba(4, 3, 7, 0.76) 0%, rgba(10, 26, 42, 0.82) 48%, transparent 100%)',
            'radial-gradient(ellipse 58% 50% at 0% 100%, rgba(4, 3, 7, 0.7) 0%, rgba(10, 26, 42, 0.8) 50%, transparent 100%)',
            'radial-gradient(ellipse 58% 50% at 100% 100%, rgba(4, 3, 7, 0.78) 0%, rgba(10, 26, 42, 0.82) 48%, transparent 100%)',
            'radial-gradient(circle at 52% 48%, rgba(23, 50, 74, 0.88) 0%, rgba(15, 34, 56, 0.96) 55%, rgba(10, 26, 42, 1) 100%)',
          ].join(', '),
        }}
      />

      {/* 3D Three.js Environment strictly behind portrait */}
      {webglReady ? (
        <ErrorBoundary fallback={<FallbackHeroBackdrop />}>
          <HeroScene3D mouseOffset={mouseOffset} reducedMotion={reducedMotion} />
        </ErrorBoundary>
      ) : (
        <FallbackHeroBackdrop />
      )}

      {/* Main Split Composition */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* LEFT SIDE — Main Visual Focus Typography */}
          <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col items-start text-left">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="font-mono-code text-xs font-semibold uppercase tracking-[0.3em] text-[#C9A24D]"
            >
              {PORTFOLIO_PROFILE.greeting}
            </motion.p>

            {/* THINA in Pure White + RAJKUMAR R in Metallic Gold */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 font-display text-4xl font-extrabold uppercase leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[56px] xl:text-[64px]"
            >
              <span className="block text-white">{PORTFOLIO_PROFILE.firstName}</span>
              <span className="relative mt-1 inline-block text-[#C9A24D]">
                {PORTFOLIO_PROFILE.lastName}
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.85, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'left center' }}
                  className="mt-2.5 block h-[3px] w-full rounded-full bg-[#C9A24D]"
                />
              </span>
            </motion.h1>

            {/* Titles */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 space-y-1.5"
            >
              <p className="font-heading text-sm font-bold uppercase tracking-[0.24em] text-white sm:text-base">
                {PORTFOLIO_PROFILE.title}
              </p>
              <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#C9A24D]">
                {PORTFOLIO_PROFILE.goalTitle}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="mt-5 max-w-xl text-base leading-[1.7] text-white/90 sm:text-[17px]"
            >
              {PORTFOLIO_PROFILE.heroDescription}
            </motion.p>

            {/* Buttons: Gold highlight + Navy transparent */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton>
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#C9A24D] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#040307] shadow-[0_10px_30px_rgba(4,3,7,0.35)] transition-all duration-300 hover:bg-white hover:text-[#0F2238]"
                >
                  <span>EXPLORE MY WORK</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </MagneticButton>

              <MagneticButton>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[#C9A24D]/60 bg-[#0F2238]/75 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md transition-all duration-300 hover:border-[#C9A24D] hover:bg-[#17324A]"
                >
                  <span>LET&apos;S CONNECT</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C9A24D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </MagneticButton>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="mt-8 flex items-center gap-4"
            >
              <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-white/75">
                Profiles
              </span>
              <span className="h-px w-8 bg-[#C9A24D]/45" />
              <a
                href={PORTFOLIO_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A24D]/45 bg-[#17324A]/80 text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A24D] hover:bg-[#C9A24D] hover:text-[#040307]"
              >
                <Github className="h-4 w-4" />
              </a>

              <a
                href={PORTFOLIO_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A24D]/45 bg-[#17324A]/80 text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A24D] hover:bg-[#C9A24D] hover:text-[#040307]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* RIGHT SIDE — Sharp, Clear Real Portrait with Metallic-Gold Rim Light */}
          <div className="order-1 lg:order-2 lg:col-span-6 relative flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex w-full max-w-[440px] sm:max-w-[500px] lg:max-w-[540px] items-end justify-center pt-4"
            >
              {/* Soft Midnight-Blue & Subtle Gold Ambient Aura strictly behind Portrait */}
              <motion.div
                style={reducedMotion ? undefined : { x: auraX, y: auraY }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <div className="h-[320px] w-[320px] sm:h-[400px] sm:w-[400px] rounded-full bg-gradient-to-tr from-[#17324A]/85 via-[#0F2238]/60 to-[#C9A24D]/20 blur-[68px]" />
              </motion.div>

              {/* Circular Gold Rings behind Portrait */}
              <div className="pointer-events-none absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2">
                <div className="h-[290px] w-[290px] sm:h-[380px] sm:w-[380px] rounded-full border border-[#C9A24D]/40 animate-spin-slow" />
                <div className="absolute inset-4 rounded-full border border-dashed border-[#C9A24D]/25 animate-spin-reverse" />
                <div className="absolute -inset-6 rounded-full border border-[#17324A]" />
              </div>

              {/* Real Personal Photograph — Sharp, Unblurred, Subtle Gold Rim Light */}
              <motion.div
                style={reducedMotion ? undefined : { x: portraitX, y: portraitY }}
                className="relative z-10 flex w-full justify-center"
              >
                <img
                  src={portraitSrc}
                  onError={() => {
                    if (portraitSrc !== PORTFOLIO_PROFILE.portraitOriginalSrc) {
                      setPortraitSrc(PORTFOLIO_PROFILE.portraitOriginalSrc);
                    }
                  }}
                  alt="Portrait of Thina Rajkumar R, Full Stack Developer"
                  className="portrait-bottom-fade relative z-10 h-[380px] w-auto select-none object-contain object-bottom sm:h-[480px] lg:h-[550px] xl:h-[590px]"
                  style={{
                    filter:
                      'drop-shadow(-6px 0px 14px rgba(201, 162, 77, 0.25)) drop-shadow(0px 18px 28px rgba(4, 3, 7, 0.65))',
                  }}
                  loading="eager"
                  decoding="async"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75, duration: 0.6 }}
        className="relative z-10 mt-4 flex justify-center"
      >
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="group flex flex-col items-center gap-2 text-white/75 transition-colors hover:text-[#C9A24D]"
          aria-label="Scroll down to About section"
        >
          <span className="font-mono-code text-[10px] uppercase tracking-[0.3em]">
            Scroll
          </span>
          <div className="flex h-9 w-5 items-start justify-center rounded-full border border-[#C9A24D]/45 p-1.5 transition-colors group-hover:border-[#C9A24D]">
            <motion.span
              animate={reducedMotion ? undefined : { y: [0, 12, 0] }}
              transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1.5 w-1 rounded-full bg-[#C9A24D]"
            />
          </div>
        </button>
      </motion.div>
    </section>
  );
};
