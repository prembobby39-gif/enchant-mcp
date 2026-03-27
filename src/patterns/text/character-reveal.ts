import type { EnchantPattern } from '../types.js';

export const characterRevealPattern: EnchantPattern = {
  id: 'text/character-reveal',
  name: 'Character Reveal',
  category: 'text',
  tags: ['text', 'character', 'reveal', 'stagger', 'split', 'cinematic', 'letter'],
  description: 'Text animates in character-by-character with staggered timing. Creates a cinematic, premium feel for headlines.',
  impactLevel: 4,
  dependencies: [
    {
      name: 'framer-motion',
      version: '^12.0.0',
      importStatement: 'import { motion } from "framer-motion"',
    },
  ],
  contextRules: ['hero', 'heading', 'cta', 'section'],
  framework: 'react',
  code: {
    component: `"use client";

import { motion } from "framer-motion";

interface CharacterRevealProps {
  text: string;
  className?: string;
  delay?: number;
  staggerDelay?: number;
  duration?: number;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
}

export function CharacterReveal({
  text,
  className,
  delay = 0,
  staggerDelay = 0.03,
  duration = 0.5,
  as: Tag = "h1",
}: CharacterRevealProps) {
  const characters = text.split("");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: delay,
      },
    },
  };

  const charVariants = {
    hidden: {
      opacity: 0,
      y: 20,
      filter: "blur(10px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <Tag className={className}>
      <motion.span
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        aria-label={text}
        style={{ display: "inline-flex", flexWrap: "wrap" }}
      >
        {characters.map((char, i) => (
          <motion.span
            key={\`\${char}-\${i}\`}
            variants={charVariants}
            style={{ display: "inline-block", whiteSpace: "pre" }}
            aria-hidden="true"
          >
            {char}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
}`,
  },
  usage: {
    wrapperMode: 'replace',
    instructions: 'Replace static text elements (h1, h2, p) with <CharacterReveal text="..." />. The text prop takes the original text content. Use the `as` prop to match the original HTML tag.',
    example: `// Before:
<h1 className="hero-title">Welcome to the Future</h1>

// After:
<CharacterReveal
  text="Welcome to the Future"
  className="hero-title"
  as="h1"
  staggerDelay={0.03}
/>`,
  },
};
