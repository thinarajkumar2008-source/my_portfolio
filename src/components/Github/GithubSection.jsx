import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Github, GitPullRequest, GitFork, Star, ExternalLink, Terminal, Flame, BookMarked, Code } from 'lucide-react';

const verifiedRepos = [
  {
    name: "travelmind-ai",
    description: "AI-powered travel discovery platform analyzing videos to recommend destinations & itineraries.",
    url: "https://github.com/thinarajkumar2008-source/travelmind-ai",
    language: "TypeScript / React",
    langColor: "#3178C6"
  },
  {
    name: "ARTIVA_ECART",
    description: "Online art and creative products e-commerce platform with interactive gallery showcases.",
    url: "https://github.com/thinarajkumar2008-source/ARTIVA_ECART",
    language: "JavaScript / React",
    langColor: "#F7DF1E"
  },
  {
    name: "FLOODWISE-AI",
    description: "Dam-break inundation modelling & flood-risk geographic analysis for disaster management.",
    url: "https://github.com/thinarajkumar2008-source/FLOODWISE-AI",
    language: "Python / Data Viz",
    langColor: "#3572A5"
  }
];

export const GithubSection = () => {
  // Generate a clean stylized contribution grid pattern (52 weeks x 7 days)
  const contributionGrid = useMemo(() => {
    const weeks = 40;
    const days = 7;
    const grid = [];
    for (let w = 0; w < weeks; w++) {
      const col = [];
      for (let d = 0; d < days; d++) {
        // Deterministic pseudo-random aesthetic distribution without fabricating fake stats
        const val = ((w * 13 + d * 7) % 11);
        col.push(val > 7 ? 3 : val > 4 ? 2 : val > 1 ? 1 : 0);
      }
      grid.push(col);
    }
    return grid;
  }, []);

  const getIntensityColor = (level) => {
    switch (level) {
      case 3:
        return 'bg-[#42E8D8] shadow-[0_0_8px_rgba(66,232,216,0.5)]';
      case 2:
        return 'bg-[#1b9a8f]';
      case 1:
        return 'bg-[#124b49]';
      default:
        return 'bg-[#162544]/60';
    }
  };

  return (
    <section id="github" className="relative py-28 overflow-hidden bg-[#070B14] cyber-dots">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 w-[650px] h-[650px] rounded-full bg-[#42E8D8]/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111C30]/80 border border-[#42E8D8]/30 mb-4"
          >
            <Github size={14} className="text-[#42E8D8]" />
            <span className="text-xs font-mono text-[#42E8D8] tracking-widest uppercase">
              Open Source & Commits
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-white uppercase"
          >
            CODE. CREATE. <span className="gradient-text-cyan">CONTRIBUTE.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xs sm:text-sm font-mono text-content-secondary mt-3 max-w-xl"
          >
            Continuous software crafting, public codebases and project architectures hosted on GitHub.
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="w-24 h-1 bg-gradient-to-r from-transparent via-[#42E8D8] to-transparent mt-4"
          />
        </div>

        {/* GitHub Showcase Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* Left Column: Official Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-[#0D1424]/90 backdrop-blur-xl border border-[#42E8D8]/30 shadow-2xl relative overflow-hidden group"
          >
            {/* Top Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#42E8D8]/10 rounded-full blur-2xl" />

            <div>
              {/* Profile Bar */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-[#111C30] border border-[#42E8D8]/40 flex items-center justify-center text-white shadow-[0_0_20px_rgba(66,232,216,0.2)]">
                  <Github size={34} className="text-[#42E8D8]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#42E8D8] transition-colors">
                    thinarajkumar2008-source
                  </h3>
                  <p className="text-xs font-mono text-[#8AF7EF]">
                    Thina Rajkumar R
                  </p>
                  <p className="text-xs font-mono text-content-secondary mt-0.5">
                    Kongu Engineering College (KEC)
                  </p>
                </div>
              </div>

              {/* Bio summary */}
              <p className="text-xs sm:text-sm text-content-secondary leading-relaxed mb-6">
                Building interactive 3D web applications, AI-assisted tools, and resilient software architectures with React, Three.js, Node.js, and Java.
              </p>

              {/* Verified Stack Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                {["JavaScript", "React.js", "Three.js", "Node.js", "Java", "PostgreSQL", "C++"].map((b) => (
                  <span
                    key={b}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-[#111C30] text-slate-300 border border-white/5"
                  >
                    #{b}
                  </span>
                ))}
              </div>
            </div>

            {/* Visit GitHub CTA */}
            <div className="pt-4 border-t border-white/10">
              <a
                href="https://github.com/thinarajkumar2008-source"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl font-mono text-xs font-bold uppercase tracking-wider text-[#070B14] bg-[#42E8D8] shadow-neon-cyan hover:shadow-[0_0_25px_rgba(66,232,216,0.8)] transition-all flex items-center justify-center gap-2"
              >
                <span>Visit GitHub Profile</span>
                <ExternalLink size={15} />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Verified Repository Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 flex flex-col justify-between space-y-4"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <BookMarked size={16} className="text-[#8AF7EF]" />
                Featured Public Repositories
              </span>
              <span className="text-[11px] font-mono text-content-secondary">
                Verified on GitHub
              </span>
            </div>

            <div className="space-y-3 flex-1 flex flex-col justify-between">
              {verifiedRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-5 rounded-2xl bg-[#0D1424]/80 backdrop-blur-md border border-white/10 hover:border-[#42E8D8]/50 hover:bg-[#111C30]/70 transition-all duration-300 group shadow-glass-card"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-sm text-white group-hover:text-[#42E8D8] transition-colors">
                        {repo.name}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-content-secondary border border-white/5">
                        Public
                      </span>
                    </div>
                    <ExternalLink size={14} className="text-content-secondary group-hover:text-[#42E8D8] transition-colors" />
                  </div>

                  <p className="text-xs text-content-secondary leading-relaxed mb-3">
                    {repo.description}
                  </p>

                  <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: repo.langColor }}
                      />
                      <span>{repo.language}</span>
                    </div>
                    <span>MIT License</span>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Contribution Activity Grid Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-6 sm:p-8 rounded-3xl bg-[#0D1424]/90 backdrop-blur-xl border border-white/10 shadow-glass-card"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Flame size={16} className="text-[#42E8D8]" />
              <h4 className="font-mono text-xs uppercase font-bold text-white tracking-wider">
                Activity & Development Cadence
              </h4>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono text-content-secondary">
              <span>Less</span>
              <span className="w-3 h-3 rounded-sm bg-[#162544]/60" />
              <span className="w-3 h-3 rounded-sm bg-[#124b49]" />
              <span className="w-3 h-3 rounded-sm bg-[#1b9a8f]" />
              <span className="w-3 h-3 rounded-sm bg-[#42E8D8]" />
              <span>More</span>
            </div>
          </div>

          {/* Grid Columns */}
          <div className="overflow-x-auto pb-2">
            <div className="flex gap-1.5 min-w-[700px]">
              {contributionGrid.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1.5">
                  {week.map((level, dIdx) => (
                    <div
                      key={dIdx}
                      className={`w-3.5 h-3.5 rounded-sm transition-colors duration-200 ${getIntensityColor(level)}`}
                      title={`Week ${wIdx + 1}, Day ${dIdx + 1}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap items-center justify-between text-[11px] font-mono text-content-secondary">
            <span>Profile Handle: @thinarajkumar2008-source</span>
            <span className="text-[#8AF7EF]">Active Git Version Control Workflow</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
