import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, PORTFOLIO_PROFILE } from '../../data/portfolio';
import { scrollToSection } from '../../utils/webgl';

export const FloatingNavbar: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-32% 0px -50% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <motion.header
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-5 pointer-events-none"
      >
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto glass-pill flex items-center justify-between rounded-full transition-all duration-500 ${
            scrolled
              ? 'w-full max-w-3xl px-3.5 py-2 shadow-[0_14px_45px_rgba(4,3,7,0.5)]'
              : 'w-full max-w-5xl px-4 sm:px-6 py-2.5'
          }`}
        >
          {/* Brand */}
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="group flex items-center gap-2.5 rounded-full py-1 pl-1 pr-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24D]"
            aria-label="THINA.DEV — Scroll to top"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#17324A] border border-[#C9A24D]/55 font-display text-[11px] font-extrabold tracking-tight text-[#C9A24D] transition-transform duration-300 group-hover:scale-105">
              TD
            </span>
            <span
              className={`font-display text-xs font-bold tracking-[0.16em] text-white transition-all duration-300 ${
                scrolled ? 'hidden lg:inline-block' : 'inline-block'
              }`}
            >
              THINA<span className="text-[#C9A24D]">.DEV</span>
            </span>
          </button>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleNavigate(link.id)}
                    className={`relative rounded-full px-3.5 py-1.5 font-mono-code text-[11px] font-medium tracking-[0.12em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24D] ${
                      isActive ? 'text-[#C9A24D]' : 'text-white/85 hover:text-[#C9A24D]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#17324A] border border-[#C9A24D]/60"
                      />
                    )}
                    {link.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right GitHub button & mobile trigger */}
          <div className="flex items-center gap-2">
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#C9A24D]/45 bg-[#17324A]/80 px-3.5 py-1.5 text-xs font-medium text-white transition-all duration-300 hover:border-[#C9A24D] hover:bg-[#C9A24D] hover:text-[#040307]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-[#C9A24D]/45 bg-[#17324A]/80 text-white transition-colors hover:border-[#C9A24D]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile animated drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-20 z-50 md:hidden glass-panel rounded-3xl p-5"
          >
            <ul className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeId === link.id;
                return (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                  >
                    <button
                      type="button"
                      onClick={() => handleNavigate(link.id)}
                      className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 font-mono-code text-xs tracking-widest transition-all ${
                        isActive
                          ? 'bg-[#17324A] text-[#C9A24D] border border-[#C9A24D]/55'
                          : 'text-white/85 hover:bg-[#17324A]/60 hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-[10px] text-[#C9A24D]">0{idx + 1}</span>
                    </button>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
