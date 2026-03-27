import type { EnchantPattern } from '../types.js';

export const blurFadePattern: EnchantPattern = {
  id: 'text/blur-fade',
  name: 'Blur Fade',
  category: 'text',
  tags: ['text', 'blur', 'fade', 'entrance', 'elegant', 'smooth'],
  description: 'Text materializes from a soft blur into sharp focus. Elegant and refined — works on any text element.',
  impactLevel: 3,
  dependencies: [
    {
      name: 'framer-motion',
      version: '^12.0.0',
      importStatement: 'import { motion } from "framer-motion"',
    },
  ],
  contextRules: ['hero', 'heading', 'section', 'footer', 'features', 'card'],
  framework: 'react',
  code: {
    component: `"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  blur?: number;
  yOffset?: number;
  inView?: boolean;
}

export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.6,
  blur = 10,
  yOffset = 6,
  inView = true,
}: BlurFadeProps) {
  const animationProps = inView
    ? {
        initial: { opacity: 0, filter: \`blur(\${blur}px)\`, y: yOffset },
        whileInView: { opacity: 1, filter: "blur(0px)", y: 0 },
        viewport: { once: true },
      }
    : {
        initial: { opacity: 0, filter: \`blur(\${blur}px)\`, y: yOffset },
        animate: { opacity: 1, filter: "blur(0px)", y: 0 },
      };

  return (
    <motion.div
      className={className}
      {...animationProps}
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
    instructions: 'Wrap any text element or block with <BlurFade>. Great for subtitles, descriptions, and supporting text. Use increasing delay values for staggered groups.',
    example: `// Before:
<p className="subtitle">Build something amazing</p>

// After:
<BlurFade delay={0.2}>
  <p className="subtitle">Build something amazing</p>
</BlurFade>`,
  },
};
