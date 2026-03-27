import type { EnchantPattern } from '../types.js';

export const scrollProgressPattern: EnchantPattern = {
  id: 'scroll/scroll-progress',
  name: 'Scroll Progress Bar',
  category: 'scroll',
  tags: ['scroll', 'progress', 'bar', 'indicator', 'reading'],
  description: 'A thin progress bar at the top of the page that fills as the user scrolls down. Subtle but polished.',
  impactLevel: 2,
  dependencies: [
    {
      name: 'framer-motion',
      version: '^12.0.0',
      importStatement: 'import { motion, useScroll, useSpring } from "framer-motion"',
    },
  ],
  contextRules: ['nav'],
  framework: 'react',
  code: {
    component: `"use client";

import { motion, useScroll, useSpring } from "framer-motion";

interface ScrollProgressProps {
  color?: string;
  height?: number;
  className?: string;
}

export function ScrollProgress({
  color = "#f59e0b",
  height = 3,
  className,
}: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className={className}
      style={{
        scaleX,
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height,
        background: color,
        transformOrigin: "0%",
        zIndex: 9999,
      }}
    />
  );
}`,
  },
  usage: {
    wrapperMode: 'inject',
    instructions: 'Add <ScrollProgress /> as a top-level component in your layout or page. It renders a fixed progress bar at the top of the viewport.',
    example: `// Before:
<main>
  <nav>...</nav>
  <content>...</content>
</main>

// After:
<main>
  <ScrollProgress color="#f59e0b" />
  <nav>...</nav>
  <content>...</content>
</main>`,
  },
};
