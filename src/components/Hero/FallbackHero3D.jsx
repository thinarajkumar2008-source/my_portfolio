import React from 'react';
import { motion } from 'framer-motion';

export const FallbackHero3D = () => {
  return (
    <div className="relative w-full h-[450px] sm:h-[550px] flex items-center justify-center">
      {/* Ambient Radial Glows */}
      <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#42E8D8]/15 blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute w-60 h-60 sm:w-80 sm:h-80 rounded-full bg-[#B7A4FF]/15 blur-3xl pointer-events-none" />

      {/* Futuristic Stylized CSS 3D Terminal Workspace */}
      <motion.div
        animate={{ y: [0, -12, 0], rotateX: [10, 15, 10], rotateY: [-8, 8, -8] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-72 sm:w-96 p-6 rounded-2xl bg-[#0D1424]/90 backdrop-blur-2xl border border-[#42E8D8]/30 shadow-neon-cyan transform-gpu"
        style={{ perspective: 1000 }}
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <span className="font-mono text-[11px] text-[#42E8D8] tracking-widest uppercase">
            workspace.sys // 3D
          </span>
        </div>

        {/* Code Matrix Preview */}
        <div className="font-mono text-xs space-y-2 text-slate-300">
          <p className="text-[#8AF7EF]">const developer = &#123;</p>
          <p className="pl-4 text-white">name: <span className="text-[#B7A4FF]">"Thina Rajkumar R"</span>,</p>
          <p className="pl-4 text-white">dept: <span className="text-[#42E8D8]">"Information Tech @ KEC"</span>,</p>
          <p className="pl-4 text-white">engine: <span className="text-[#8AF7EF]">"React • Three.js • Java"</span>,</p>
          <p className="pl-4 text-white">status: <span className="text-emerald-400">"Building Future Web"</span></p>
          <p className="text-[#8AF7EF]">&#125;;</p>
        </div>

        {/* Floating Accent Ring */}
        <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full border border-[#B7A4FF]/40 border-dashed animate-spin-slow pointer-events-none" />
      </motion.div>
    </div>
  );
};
