import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const SmoothScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 25,
    restDelta: 0.001
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-indigo-500 to-pink-500 origin-left z-50 shadow-lg shadow-cyan-500/50"
    />
  );
};
