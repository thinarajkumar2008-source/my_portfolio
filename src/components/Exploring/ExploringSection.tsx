import React from 'react';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { EXPLORING_TOPICS } from '../../data/portfolio';
import { usePrefersReducedMotion } from '../../utils/webgl';

export const ExploringSection: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#0F2238] py-20 sm:py-24">
      <div className="hairline-divider mx-auto mb-16 max-w-6xl opacity-85" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono-code text-xs uppercase tracking-[0.3em] text-[#C9A24D]">
              05 // Continuous Growth
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              ALWAYS LEARNING. <span className="text-[#C9A24D]">ALWAYS BUILDING.</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A24D]/40 bg-[#17324A] px-4 py-2 font-mono-code text-[11px] uppercase tracking-widest text-[#C9A24D]">
            <Compass className="h-3.5 w-3.5" />
            <span>Currently Exploring</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EXPLORING_TOPICS.map((topic, idx) => (
            <motion.div
              key={topic.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              whileHover={reducedMotion ? undefined : { y: -4 }}
              className="group rounded-2xl border border-[#C9A24D]/25 bg-[#17324A] p-5 transition-colors hover:border-[#C9A24D]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-[10px] font-semibold text-[#C9A24D]">
                  0{idx + 1}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#C9A24D]" />
              </div>
              <h3 className="mt-3 font-heading text-base font-bold text-white">
                {topic.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                {topic.note}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
