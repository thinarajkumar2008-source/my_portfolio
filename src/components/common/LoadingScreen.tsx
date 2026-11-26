import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePrefersReducedMotion } from '../../utils/webgl';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = reducedMotion ? 250 : 1050;
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, duration);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, duration + (reducedMotion ? 50 : 420));

    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0F2238] px-6"
          aria-label="Loading THINA.DEV"
        >
          <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#17324A]/70 blur-[120px]" />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center text-center"
          >
            <h1 className="font-display text-3xl font-extrabold tracking-[0.22em] text-white sm:text-5xl">
              THINA<span className="text-[#C9A24D]">.DEV</span>
            </h1>

            <div className="mt-4 flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#C9A24D]" />
              <span className="font-mono-code text-[11px] uppercase tracking-[0.3em] text-white/80">
                INITIALIZING DIGITAL EXPERIENCE...
              </span>
            </div>

            <div className="mt-6 h-[2px] w-56 overflow-hidden rounded-full bg-[#17324A] sm:w-64">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: reducedMotion ? 0.2 : 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full bg-[#C9A24D]"
              />
            </div>

            <p className="mt-4 font-mono-code text-[10px] uppercase tracking-[0.34em] text-[#C9A24D]">
              WELCOME TO MY WORLD.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
