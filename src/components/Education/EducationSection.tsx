import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Calendar, BookOpen, MapPin, Award } from 'lucide-react';
import { EDUCATION_DATA } from '../../data/portfolio';
import { usePrefersReducedMotion } from '../../utils/webgl';

gsap.registerPlugin(ScrollTrigger);

export const EducationSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0A1A2A] py-24 sm:py-32"
    >
      <div className="hairline-divider mx-auto mb-20 max-w-6xl opacity-85" />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <div className="mb-16 text-left sm:text-center">
          <span className="font-mono-code text-xs uppercase tracking-[0.3em] text-[#C9A24D]">
            04 // Academic Foundation
          </span>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            MY LEARNING <span className="text-[#C9A24D]">JOURNEY.</span>
          </h2>
        </div>

        <div className="relative pl-8 sm:pl-14">
          <div className="absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-[#17324A] sm:left-6" />

          <div
            ref={lineRef}
            style={{ transformOrigin: 'top center' }}
            className="absolute bottom-2 left-3 top-2 w-[2px] rounded-full bg-[#C9A24D] sm:left-6"
          />

          <div className="space-y-10">
            {EDUCATION_DATA.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <span className="absolute -left-[27px] top-8 flex h-5 w-5 items-center justify-center rounded-full border border-[#C9A24D] bg-[#0F2238] sm:-left-[39px]">
                  <span className="h-2 w-2 rounded-full bg-[#C9A24D]" />
                </span>

                <div className="rounded-3xl border border-[#C9A24D]/35 bg-[#17324A] p-7 shadow-[0_20px_48px_rgba(4,3,7,0.35)] transition-all duration-300 hover:border-[#C9A24D] sm:p-9">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C9A24D]/45 bg-[#0F2238] px-4 py-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#C9A24D]" />
                      <span className="font-mono-code text-xs font-semibold tracking-wider text-[#C9A24D]">
                        {edu.duration}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono-code text-white/80">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#C9A24D]" />
                        {edu.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 uppercase tracking-widest text-[#C9A24D]">
                        <GraduationCap className="h-4 w-4" />
                        Undergraduate
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {edu.institution}
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm sm:text-base">
                    <p className="text-white">
                      <span className="font-mono-code text-xs uppercase tracking-wider text-white/70">
                        Degree:{' '}
                      </span>
                      <span className="font-semibold text-white">{edu.degree}</span>
                    </p>
                    <p className="text-white">
                      <span className="font-mono-code text-xs uppercase tracking-wider text-white/70">
                        Department:{' '}
                      </span>
                      <span className="font-semibold text-[#C9A24D]">{edu.department}</span>
                    </p>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-white/85 sm:text-base">
                    {edu.summary}
                  </p>

                  <div className="mt-6 border-t border-[#C9A24D]/25 pt-5">
                    <div className="mb-3 flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#C9A24D]">
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Core Areas of Study</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {edu.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-full border border-white/15 bg-[#0F2238] px-3.5 py-1.5 text-xs text-white"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>

                  {edu.achievements.length > 0 && (
                    <div className="mt-6 border-t border-[#C9A24D]/25 pt-5">
                      <div className="mb-3 flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#C9A24D]">
                        <Award className="h-3.5 w-3.5" />
                        <span>Verified Accomplishments</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-white sm:text-sm">
                        {edu.achievements.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
