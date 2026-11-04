import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Binary, Cpu, Coffee, FileCode, Layout, Palette, Atom, 
  Smartphone, Server, Layers, Database, HardDrive, Boxes, 
  GitBranch, Github, Terminal, Sparkles 
} from 'lucide-react';

const iconMap = {
  Binary,
  Cpu,
  Coffee,
  FileCode,
  Layout,
  Palette,
  Atom,
  Smartphone,
  Server,
  Layers,
  Database,
  HardDrive,
  Boxes,
  GitBranch,
  Github,
  Terminal,
};

export const SkillCard = ({ skill, index }) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const IconComponent = iconMap[skill.iconName] || Terminal;

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -12;
    const rY = ((x - centerX) / centerX) * 12;

    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: isHovered ? 'transform 0.08s ease-out' : 'transform 0.5s ease-out',
        }}
        className={`relative h-full p-6 rounded-2xl bg-[#0D1424]/90 backdrop-blur-xl border transition-all duration-300 flex flex-col justify-between ${
          isHovered
            ? 'border-[#42E8D8] shadow-[0_0_25px_rgba(66,232,216,0.25)] bg-[#111C30]'
            : 'border-white/10 hover:border-white/20'
        }`}
      >
        {/* Ambient Top Glow */}
        <div
          className="absolute -top-10 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full blur-2xl pointer-events-none transition-opacity duration-300"
          style={{
            backgroundColor: skill.color || '#42E8D8',
            opacity: isHovered ? 0.25 : 0.05,
          }}
        />

        {/* Top Header: Icon + Category Badge */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300"
              style={{
                backgroundColor: isHovered ? 'rgba(66, 232, 216, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                borderColor: isHovered ? '#42E8D8' : 'rgba(255, 255, 255, 0.1)',
                color: isHovered ? '#42E8D8' : '#FFFFFF',
              }}
            >
              <IconComponent size={24} className={isHovered ? 'animate-pulse' : ''} />
            </div>

            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-content-secondary border border-white/5 uppercase">
              {skill.level}
            </span>
          </div>

          {/* Skill Title */}
          <h3 className="text-base font-bold text-white mb-2 tracking-wide group-hover:text-[#42E8D8] transition-colors">
            {skill.name}
          </h3>

          {/* Interactive Description */}
          <p className="text-xs text-content-secondary leading-relaxed font-sans min-h-[48px]">
            {skill.description}
          </p>
        </div>

        {/* Bottom Accent Line */}
        <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between">
          <span className="text-[10px] font-mono text-[#8AF7EF] uppercase tracking-wider">
            Verified Stack
          </span>
          <div
            className="w-2 h-2 rounded-full transition-all duration-300"
            style={{
              backgroundColor: isHovered ? '#42E8D8' : 'rgba(255, 255, 255, 0.2)',
              boxShadow: isHovered ? '0 0 8px #42E8D8' : 'none',
            }}
          />
        </div>
      </div>
    </motion.div>
  );
};
