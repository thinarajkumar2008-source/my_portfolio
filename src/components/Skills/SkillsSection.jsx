import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Filter, Sparkles, Terminal } from 'lucide-react';
import { skillsData, skillCategories } from '../../data/portfolioData';
import { SkillCard } from './SkillCard';

export const SkillsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'all') return skillsData;
    return skillsData.filter((skill) => skill.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="skills" className="relative py-28 overflow-hidden bg-[#070B14] cyber-dots">
      {/* Background ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-[#B7A4FF]/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111C30]/80 border border-[#42E8D8]/30 mb-4"
          >
            <Cpu size={14} className="text-[#42E8D8]" />
            <span className="text-xs font-mono text-[#42E8D8] tracking-widest uppercase">
              Technical Stack & Competencies
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-white uppercase"
          >
            MY TECHNICAL <span className="gradient-text-purple">ARSENAL</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xs sm:text-sm font-mono text-content-secondary mt-3 max-w-xl"
          >
            Modern developer toolset, systems programming foundations & scalable architectural concepts.
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="w-24 h-1 bg-gradient-to-r from-transparent via-[#B7A4FF] to-transparent mt-4"
          />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {skillCategories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const count = cat.id === 'all' 
              ? skillsData.length 
              : skillsData.filter(s => s.category === cat.id).length;

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
                  isSelected
                    ? 'text-[#070B14] font-bold bg-[#42E8D8] shadow-neon-cyan'
                    : 'text-content-secondary hover:text-white bg-[#0D1424]/80 border border-white/10 hover:border-[#42E8D8]/30'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isSelected
                      ? 'bg-[#070B14]/20 text-[#070B14]'
                      : 'bg-white/10 text-slate-300'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3D Skills Interactive Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Quality Guarantee Callout */}
        <div className="mt-16 text-center">
          <p className="text-[11px] font-mono text-content-secondary/80">
            * All competencies represent hands-on collegiate & project-verified curriculum implementation.
          </p>
        </div>

      </div>
    </section>
  );
};
