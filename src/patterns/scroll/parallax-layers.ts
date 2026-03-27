import type { EnchantPattern } from '../types.js';

export const parallaxLayersPattern: EnchantPattern = {
  id: 'scroll/parallax-layers',
  name: 'Parallax Layers',
  category: 'scroll',
  tags: ['scroll', 'parallax', 'depth', 'layers', 'movement', '3d'],
  description: 'Multi-speed scrolling creates depth perception. Background moves slower than foreground, giving a cinematic parallax effect.',
  impactLevel: 4,
  dependencies: [
    {
      name: 'framer-motion',
      version: '^12.0.0',
      importStatement: 'import { motion, useScroll, useTransform } from "framer-motion"',
    },
  ],
  contextRules: ['hero', 'image', 'section'],
  framework: 'react',
  code: {
    component: `"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

interface ParallaxLayerProps {
  children: ReactNode;
  className?: string;
  speed?: number; // 0 = no movement, 1 = full scroll speed, negative = reverse
  offset?: [string, string]; // scroll range, e.g., ["start end", "end start"]
}

export function ParallaxLayer({
  children,
  className,
  speed = 0.5,
  offset = ["start end", "end start"],
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: offset as any,
  });

  const y = useTransform(scrollYProgress, [0, 1], [speed * 100, speed * -100]);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

interface ParallaxContainerProps {
  children: ReactNode;
  className?: string;
}

export function ParallaxContainer({ children, className }: ParallaxContainerProps) {
  return (
    <div className={\`relative overflow-hidden \${className ?? ""}\`}>
      {children}
    </div>
  );
}`,
  },
  usage: {
    wrapperMode: 'wrap',
    instructions: 'Wrap content in <ParallaxContainer>. Use <ParallaxLayer speed={0.3}> for slow-moving backgrounds and <ParallaxLayer speed={0.8}> for faster foreground elements. Negative speed values create reverse parallax.',
    example: `// Before:
<section className="hero">
  <img src="/bg.jpg" className="hero-bg" />
  <h1>Welcome</h1>
</section>

// After:
<ParallaxContainer className="hero">
  <ParallaxLayer speed={0.3} className="hero-bg">
    <img src="/bg.jpg" />
  </ParallaxLayer>
  <ParallaxLayer speed={0.7}>
    <h1>Welcome</h1>
  </ParallaxLayer>
</ParallaxContainer>`,
  },
};
