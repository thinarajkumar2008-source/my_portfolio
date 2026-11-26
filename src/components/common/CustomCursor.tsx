import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { usePrefersReducedMotion } from '../../utils/webgl';

export const CustomCursor: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer || reducedMotion) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, [data-cursor="interactive"]')
      );
      setIsHoveringInteractive(interactive);
    };

    const onLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [cursorX, cursorY, isVisible, reducedMotion]);

  if (!enabled || !isVisible) return null;

  return (
    <>
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: isHoveringInteractive ? 42 : 28,
          height: isHoveringInteractive ? 42 : 28,
          borderColor: isHoveringInteractive
            ? 'rgba(201, 162, 77, 0.85)'
            : 'rgba(201, 162, 77, 0.45)',
          backgroundColor: isHoveringInteractive
            ? 'rgba(201, 162, 77, 0.08)'
            : 'transparent',
        }}
        transition={{ duration: 0.18 }}
        className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 rounded-full border backdrop-blur-[1px]"
      />
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{
          scale: isHoveringInteractive ? 0.65 : 1,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[91] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A24D]"
      />
    </>
  );
};
