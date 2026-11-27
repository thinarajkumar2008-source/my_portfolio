import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES, SKILLS_DATA, SkillItem } from '../../data/portfolio';
import { usePrefersReducedMotion } from '../../utils/webgl';
import { TechIcon } from './TechIcons';

interface TiltSkillCardProps {
  skill: SkillItem;
  reducedMotion: boolean;
}

const TiltSkillCard: React.FC<TiltSkillCardProps> = ({ skill, reducedMotion }) => {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -py * 10,
      rotateY: px * 10,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
        y: hovered && !reducedMotion ? -5 : 0,
      }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      style={{ transformStyle: 'preserve-3d', perspective: 850 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C9A24D]/25 bg-[#17324A] p-5 shadow-[0_14px_34px_rgba(4,3,7,0.3)] transition-all duration-300 hover:border-[#C9A24D]/75"
    >
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C9A24D]/40 bg-[#0F2238] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#C9A24D]">
            <TechIcon id={skill.id} className="h-7 w-7" />
          </div>

          <span className="rounded-full border border-[#C9A24D]/30 bg-[#0F2238] px-2.5 py-1 font-mono-code text-[10px] text-[#C9A24D]">
            {skill.status}
          </span>
        </div>

        <h4 className="mt-4 font-heading text-lg font-bold text-white">
          {skill.name}
        </h4>
        <p className="mt-1.5 text-xs leading-relaxed text-white/80">
          {skill.description}
        </p>
      </div>

      <div className="relative z-10 mt-4 h-[2px] w-10 rounded-full bg-[#C9A24D] transition-all duration-300 group-hover:w-full" />
    </motion.div>
  );
};

export const SkillsSection: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<'all' | SkillItem['category']>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#0A1A2A] py-24 sm:py-32"
    >
      <div className="hairline-divider mx-auto mb-20 max-w-6xl opacity-85" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono-code text-xs uppercase tracking-[0.3em] text-[#C9A24D]">
              02 // Technical Expertise
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              MY TECHNOLOGY <span className="text-[#C9A24D]">STACK.</span>
            </h2>
            <p className="mt-2 max-w-2xl text-base text-white/80 sm:text-lg">
              Languages, frameworks, databases, and developer tools organized by discipline.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-[#C9A24D] text-[#040307]'
                  : 'border border-[#C9A24D]/30 bg-[#17324A] text-white hover:border-[#C9A24D]'
              }`}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#C9A24D] text-[#040307]'
                    : 'border border-[#C9A24D]/30 bg-[#17324A] text-white hover:border-[#C9A24D]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-12">
          {visibleCategories.map((category, idx) => {
            const items = SKILLS_DATA.filter((item) => item.category === category.id);
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.05 }}
                className="space-y-5"
              >
                <div className="flex flex-col gap-1 border-b border-[#C9A24D]/25 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-mono-code text-xs font-semibold text-[#C9A24D]">
                      0{SKILL_CATEGORIES.findIndex((c) => c.id === category.id) + 1}
                    </span>
                    <h3 className="font-heading text-xl font-bold text-white sm:text-2xl">
                      {category.title}
                    </h3>
                  </div>
                  <p className="text-xs text-white/75 sm:text-sm">{category.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {items.map((skill) => (
                    <TiltSkillCard
                      key={skill.id}
                      skill={skill}
                      reducedMotion={reducedMotion}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
