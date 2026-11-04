import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, Sparkles, ExternalLink, Github } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'GitHub', href: '#github' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navLinks.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const topOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-[#070B14]/80 backdrop-blur-xl border-b border-[#42E8D8]/15 shadow-2xl'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo / Monogram */}
            <a
              href="#home"
              onClick={(e) => handleScrollTo(e, '#home')}
              className="group flex items-center gap-3 cursor-pointer"
            >
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-[#0D1424] border border-[#42E8D8]/30 group-hover:border-[#42E8D8] transition-colors duration-300 shadow-[0_0_15px_rgba(66,232,216,0.2)]">
                <span className="font-mono font-bold text-sm text-[#42E8D8] tracking-wider">TR</span>
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#42E8D8] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#42E8D8]"></span>
                </span>
              </div>
              <div className="hidden sm:block">
                <span className="font-display font-bold text-sm tracking-widest text-white group-hover:text-[#42E8D8] transition-colors uppercase">
                  Thina Rajkumar
                </span>
                <span className="block text-[10px] font-mono text-content-secondary tracking-wider">
                  KEC • IT '29
                </span>
              </div>
            </a>

            {/* Desktop Navigation Glass Pill */}
            <nav className="hidden md:flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#111C30]/70 backdrop-blur-md border border-[#42E8D8]/15 shadow-glass-card">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className={`relative px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-full transition-all duration-300 ${
                      isActive
                        ? 'text-[#070B14] font-semibold'
                        : 'text-content-secondary hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute inset-0 bg-[#42E8D8] rounded-full shadow-[0_0_15px_rgba(66,232,216,0.6)]"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </a>
                );
              })}
            </nav>

            {/* CTA & GitHub Quick Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 text-xs font-mono text-content-secondary hover:text-[#42E8D8] rounded-lg border border-transparent hover:border-[#42E8D8]/30 hover:bg-[#111C30]/60 transition-all duration-300"
                aria-label="GitHub Profile"
              >
                <Github size={16} />
                <span className="hidden xl:inline">GitHub</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, '#contact')}
                className="relative group px-4 py-2 rounded-lg text-xs font-mono font-semibold text-[#070B14] bg-gradient-to-r from-[#42E8D8] to-[#8AF7EF] shadow-[0_0_15px_rgba(66,232,216,0.4)] hover:shadow-[0_0_25px_rgba(66,232,216,0.7)] transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Let's Talk
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-[#111C30]/80 border border-[#42E8D8]/30 text-white hover:text-[#42E8D8] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[70px] z-30 p-4 md:hidden"
          >
            <div className="rounded-2xl bg-[#0D1424]/95 backdrop-blur-2xl border border-[#42E8D8]/20 p-6 shadow-2xl space-y-4">
              <div className="flex flex-col space-y-2">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href.substring(1);
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleScrollTo(e, link.href)}
                      className={`px-4 py-3 rounded-xl font-mono text-sm tracking-wider uppercase flex items-center justify-between transition-all ${
                        isActive
                          ? 'bg-[#42E8D8]/10 text-[#42E8D8] border border-[#42E8D8]/30'
                          : 'text-content-secondary hover:text-white hover:bg-[#111C30]/50'
                      }`}
                    >
                      <span>{link.name}</span>
                      {isActive && <Sparkles size={16} className="text-[#42E8D8]" />}
                    </a>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-[#42E8D8]/10 flex flex-col gap-3">
                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl font-mono text-xs uppercase bg-[#111C30] border border-white/10 text-white"
                >
                  <Github size={16} />
                  <span>GitHub Profile</span>
                  <ExternalLink size={14} className="opacity-60" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
