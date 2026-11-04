import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart, Sparkles } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="relative bg-[#070B14] border-t border-[#42E8D8]/15 pt-16 pb-12 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-12 bg-[#42E8D8]/15 blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#0D1424] border border-[#42E8D8]/40 text-[#42E8D8] font-mono font-bold text-sm shadow-neon-cyan">
                TR
              </div>
              <div>
                <span className="font-display font-bold text-base text-white tracking-widest uppercase">
                  {personalInfo.name}
                </span>
                <span className="block text-xs font-mono text-[#8AF7EF]">
                  {personalInfo.tagline}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-content-secondary max-w-md leading-relaxed font-sans">
              Undergraduate Information Technology engineer at Kongu Engineering College (2025–2029). Building immersive 3D digital experiences, AI tools, and robust full stack systems.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs font-mono text-content-secondary">
              <li>
                <a href="#about" className="hover:text-[#42E8D8] transition-colors">About & Journey</a>
              </li>
              <li>
                <a href="#skills" className="hover:text-[#42E8D8] transition-colors">Technical Arsenal</a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#42E8D8] transition-colors">Featured Projects</a>
              </li>
              <li>
                <a href="#education" className="hover:text-[#42E8D8] transition-colors">Academic History</a>
              </li>
              <li>
                <a href="#github" className="hover:text-[#42E8D8] transition-colors">GitHub Showcase</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#42E8D8] transition-colors">Contact & Transmit</a>
              </li>
            </ul>
          </div>

          {/* Social Links & Back to Top */}
          <div className="md:col-span-3 space-y-4 flex flex-col justify-between">
            <div>
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-white mb-3">
                Connect
              </h4>
              <div className="flex items-center gap-3">
                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-[#0D1424] border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#42E8D8] hover:border-[#42E8D8]/50 transition-all"
                  aria-label="GitHub"
                >
                  <Github size={18} />
                </a>
                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-[#0D1424] border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#B7A4FF] hover:border-[#B7A4FF]/50 transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={`mailto:${personalInfo.socials.email}`}
                  className="w-10 h-10 rounded-xl bg-[#0D1424] border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#42E8D8] hover:border-[#42E8D8]/50 transition-all"
                  aria-label="Email"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>

            <button
              onClick={scrollToTop}
              className="w-fit flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111C30] border border-white/10 text-xs font-mono text-slate-300 hover:text-white hover:border-[#42E8D8]/40 transition-all cursor-pointer group"
            >
              <span>Back to Top</span>
              <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform text-[#42E8D8]" />
            </button>
          </div>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-content-secondary">
          <p>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span>Crafted with</span>
            <span className="text-[#42E8D8]">React • Three.js • Vite</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
