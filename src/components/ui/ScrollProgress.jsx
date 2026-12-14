import React from 'react';
import { motion, useScroll } from 'framer-motion';

export function ScrollProgress({ className }) {
  const { scrollYProgress: scaleX } = useScroll();
  return (
    <motion.div
      aria-hidden
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className={'fixed left-0 right-0 top-0 z-[60] h-0.5 bg-gradient-accent ' + (className || '')}
    />
  );
}

export default ScrollProgress;
