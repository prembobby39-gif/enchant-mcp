import type { EnchantPattern } from '../types.js';

export const viewportRevealPattern: EnchantPattern = {
  id: 'scroll/viewport-reveal',
  name: 'Viewport Reveal',
  category: 'scroll',
  tags: ['scroll', 'reveal', 'fade', 'slide', 'intersection', 'animate-in', 'entrance'],
  description: 'Elements fade and slide up as they enter the viewport during scroll. The most versatile animation — works on almost any section.',
  impactLevel: 3,
  dependencies: [
    {
      name: 'framer-motion',
      version: '^12.0.0',
      importStatement: 'import { motion } from "framer-motion"',
    },
  ],
  contextRules: ['hero', 'card', 'section', 'features', 'footer', 'stats', 'pricing', 'testimonials', 'heading', 'list'],
  framework: 'react',
  code: {
    component: `"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface ViewportRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
}

const directionOffsets = {
  up: (d: number) => ({ y: d }),
  down: (d: number) => ({ y: -d }),
  left: (d: number) => ({ x: d }),
  right: (d: number) => ({ x: -d }),
} as const;

export function ViewportReveal({
  children,
  className,
  delay = 0,
  duration = 0.6,
  direction = "up",
  distance = 40,
}: ViewportRevealProps) {
  const offset = directionOffsets[direction](distance);

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
    >
      {children}
    </motion.div>
  );
}`,
  },
  usage: {
    wrapperMode: 'wrap',
    instructions: 'Wrap the target element with <ViewportReveal>. For staggered groups, use increasing delay values (0, 0.1, 0.2, etc.) on each child.',
    example: `// Before:
<div className="feature-card">
  <h3>Feature Title</h3>
  <p>Description</p>
</div>

// After:
<ViewportReveal delay={0.1}>
  <div className="feature-card">
    <h3>Feature Title</h3>
    <p>Description</p>
  </div>
</ViewportReveal>`,
  },
};
