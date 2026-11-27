import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Code2, Target, Compass } from 'lucide-react';
import { ABOUT_CONTENT, PORTFOLIO_PROFILE } from '../../data/portfolio';
import { isWebGLAvailable, usePrefersReducedMotion } from '../../utils/webgl';
import { ErrorBoundary } from '../common/ErrorBoundary';
import { AboutCanvas3D } from './AboutCanvas3D';

gsap.registerPlugin(ScrollTrigger);

const CARD_ICONS = [GraduationCap, Code2, Target, Compass];

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    setWebglReady(isWebGLAvailable());
  }, []);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0F2238] py-24 sm:py-32"
    >
      <div className="hairline-divider mx-auto mb-20 max-w-6xl opacity-85" />
      <div className="pointer-events-none absolute -right-24 top-1/4 h-[380px] w-[380px] rounded-full bg-[#17324A]/60 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Editorial Header */}
        <div className="about-reveal mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono-code text-xs uppercase tracking-[0.3em] text-[#C9A24D]">
              01 // {ABOUT_CONTENT.subheading}
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              BEHIND THE <span className="text-[#C9A24D]">CODE.</span>
            </h2>
            <div className="mt-2.5 h-[2px] w-24 rounded-full bg-[#C9A24D]" />
          </div>

          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C9A24D]/40 bg-[#17324A] px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#C9A24D]" />
            <span className="font-mono-code text-[11px] font-medium tracking-[0.16em] text-white">
              {PORTFOLIO_PROFILE.location}
            </span>
          </div>
        </div>

        {/* Main Editorial Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Visual Column */}
          <div className="about-reveal lg:col-span-5 flex flex-col gap-6">
            <div className="glass-panel group relative overflow-hidden rounded-3xl p-4 sm:p-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#0A1A2A]">
                <img
                  src={PORTFOLIO_PROFILE.portraitOriginalSrc}
                  alt="Thina Rajkumar R — B.Tech IT Student at Kongu Engineering College"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(15,34,56,0.06) 0%, rgba(15,34,56,0.22) 55%, rgba(10,26,42,0.9) 100%)',
                  }}
                />
                <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-[#C9A24D]/30" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div>
                    <p className="font-display text-sm font-bold tracking-wider text-white">
                      {PORTFOLIO_PROFILE.fullName}
                    </p>
                    <p className="font-mono-code text-[11px] text-[#C9A24D]">
                      Kongu Engineering College
                    </p>
                  </div>
                  <span className="rounded-full border border-[#C9A24D]/45 bg-[#0F2238]/90 px-3 py-1 font-mono-code text-[10px] uppercase tracking-widest text-[#C9A24D]">
                    2025–2029
                  </span>
                </div>
              </div>
            </div>

            <div className="glass-panel relative overflow-hidden rounded-3xl p-4">
              <div className="flex items-center justify-between px-2 pt-1">
                <span className="font-mono-code text-[11px] uppercase tracking-[0.22em] text-white/80">
                  {PORTFOLIO_PROFILE.brandName} // Spatial Core
                </span>
                <span className="font-mono-code text-[10px] text-[#C9A24D]">3D WebGL</span>
              </div>
              {webglReady ? (
                <ErrorBoundary
                  fallback={
                    <div className="flex h-[180px] items-center justify-center font-mono-code text-xs text-white/75">
                      Spatial Core Active
                    </div>
                  }
                >
                  <AboutCanvas3D reducedMotion={reducedMotion} />
                </ErrorBoundary>
              ) : (
                <div className="flex h-[180px] items-center justify-center">
                  <div className="h-24 w-24 rounded-full border border-[#C9A24D]/45 bg-[#17324A]" />
                </div>
              )}
            </div>
          </div>

          {/* Right Narrative + 4 Information Cards */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="about-reveal glass-panel rounded-3xl p-7 sm:p-10">
              <p className="font-heading text-xl font-semibold leading-relaxed text-white sm:text-2xl">
                {ABOUT_CONTENT.paragraphs[0]}
              </p>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-white/85 sm:text-lg">
                {ABOUT_CONTENT.paragraphs.slice(1).map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Four Premium Information Cards in Steel Navy (#17324A) */}
            <div className="about-reveal grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ABOUT_CONTENT.cards.map((card, idx) => {
                const Icon = CARD_ICONS[idx % CARD_ICONS.length];
                return (
                  <motion.div
                    key={card.index}
                    whileHover={reducedMotion ? undefined : { y: -5 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                    className="group relative overflow-hidden rounded-2xl border border-[#C9A24D]/25 bg-[#17324A] p-6 shadow-[0_14px_32px_rgba(4,3,7,0.3)] transition-colors hover:border-[#C9A24D]/65"
                  >
                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C9A24D]/40 bg-[#0F2238] text-[#C9A24D]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono-code text-xs font-semibold text-[#C9A24D]">
                        {card.label}
                      </span>
                    </div>

                    <h3 className="mt-4 font-heading text-base font-bold text-white sm:text-lg">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs text-white/75 sm:text-sm">{card.detail}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
