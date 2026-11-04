import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, CircleDot, GraduationCap, Sparkles } from 'lucide-react';
import { academicTimeline } from '../../data/portfolioData';

export const Timeline = () => {
  return (
    <div className="relative border-l-2 border-[#42E8D8]/20 ml-4 sm:ml-8 pl-6 sm:pl-8 space-y-8 my-8">
      {academicTimeline.map((item, index) => {
        const isCurrent = item.status.includes('Current');
        const isFuture = item.status.includes('Upcoming') || item.status.includes('Goal');

        return (
          <motion.div
            key={item.year}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative group"
          >
            {/* Glowing Milestone Indicator Node */}
            <div
              className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 ${
                isCurrent
                  ? 'bg-[#070B14] border-2 border-[#42E8D8] shadow-[0_0_15px_#42E8D8]'
                  : isFuture
                  ? 'bg-[#0D1424] border border-[#B7A4FF]/60 shadow-[0_0_10px_rgba(183,164,255,0.4)]'
                  : 'bg-[#42E8D8] border-2 border-[#070B14]'
              }`}
            >
              {isCurrent ? (
                <div className="w-2 h-2 rounded-full bg-[#42E8D8] animate-ping" />
              ) : isFuture ? (
                <div className="w-1.5 h-1.5 rounded-full bg-[#B7A4FF]" />
              ) : (
                <CheckCircle2 size={12} className="text-[#070B14]" />
              )}
            </div>

            {/* Timeline Card */}
            <div className="p-5 rounded-2xl bg-[#0D1424]/80 backdrop-blur-md border border-white/5 hover:border-[#42E8D8]/30 transition-all duration-300 shadow-glass-card">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#42E8D8]/10 text-[#42E8D8] border border-[#42E8D8]/30">
                    {item.year}
                  </span>
                  <span className="text-xs font-mono text-content-secondary uppercase">
                    {item.stage}
                  </span>
                </div>
                <span
                  className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full ${
                    isCurrent
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                      : 'bg-white/5 text-slate-400'
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-[#42E8D8] transition-colors">
                {item.title}
              </h4>
              <p className="text-xs font-mono text-[#B7A4FF] mt-0.5 mb-3">
                {item.institution}
              </p>

              <p className="text-xs sm:text-sm text-content-secondary leading-relaxed mb-4">
                {item.description}
              </p>

              {/* Highlights Pill Tags */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
                {item.highlights.map((h, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-[#111C30] text-slate-300 border border-white/5"
                  >
                    • {h}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
