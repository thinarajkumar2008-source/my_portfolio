import React from 'react';
import { ArrowUp, Github, Globe, Linkedin } from 'lucide-react';
import { NAV_LINKS, PORTFOLIO_PROFILE } from '../../data/portfolio';
import { scrollToSection } from '../../utils/webgl';

export const Footer: React.FC = () => {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#C9A24D]/25 bg-[#0A1A2A] py-14">
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#C9A24D]" />
              <span className="font-display text-lg font-extrabold tracking-[0.16em] text-white">
                THINA<span className="text-[#C9A24D]">.DEV</span>
              </span>
            </div>

            <p className="mt-2 font-mono-code text-xs uppercase tracking-[0.2em] text-[#C9A24D]">
              {PORTFOLIO_PROFILE.tagline}
            </p>
            <p className="mt-2 font-mono-code text-xs text-white/65">
              &copy; 2026 {PORTFOLIO_PROFILE.fullName}. All Rights Reserved.
            </p>
          </div>

          {/* Navigation links */}
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-white/75 transition-colors hover:text-[#C9A24D]"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Socials & Back to top */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A24D]/40 bg-[#17324A] text-white transition-all hover:-translate-y-0.5 hover:border-[#C9A24D] hover:bg-[#C9A24D] hover:text-[#040307]"
            >
              <Github className="h-4 w-4" />
            </a>

            <a
              href={PORTFOLIO_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A24D]/40 bg-[#17324A] text-white transition-all hover:-translate-y-0.5 hover:border-[#C9A24D] hover:bg-[#C9A24D] hover:text-[#040307]"
            >
              <Linkedin className="h-4 w-4" />
            </a>

            <a
              href={PORTFOLIO_PROFILE.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Portfolio Website"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A24D]/40 bg-[#17324A] text-white transition-all hover:-translate-y-0.5 hover:border-[#C9A24D] hover:bg-[#C9A24D] hover:text-[#040307]"
            >
              <Globe className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-2 rounded-full border border-[#C9A24D]/45 bg-[#17324A] px-5 py-2.5 font-mono-code text-xs uppercase tracking-wider text-white transition-all hover:-translate-y-0.5 hover:border-[#C9A24D] hover:text-[#C9A24D]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 text-[#C9A24D]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
