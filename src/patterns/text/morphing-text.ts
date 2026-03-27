import type { EnchantPattern } from '../types.js';

export const morphingTextPattern: EnchantPattern = {
  id: 'text/morphing-text',
  name: 'Morphing Text',
  category: 'text',
  tags: ['text', 'morph', 'rotate', 'cycle', 'swap', 'dynamic'],
  description: 'Text cycles through multiple words/phrases with smooth morphing transitions. Great for showcasing multiple value props.',
  impactLevel: 4,
  dependencies: [
    {
      name: 'framer-motion',
      version: '^12.0.0',
      importStatement: 'import { motion, AnimatePresence } from "framer-motion"',
    },
  ],
  contextRules: ['hero', 'heading'],
  framework: 'react',
  code: {
    component: `"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface MorphingTextProps {
  words: string[];
  className?: string;
  interval?: number;
  as?: "h1" | "h2" | "h3" | "span";
}

export function MorphingText({
  words,
  className,
  interval = 3000,
  as: Tag = "span",
}: MorphingTextProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words.length, interval]);

  return (
    <Tag className={className} style={{ position: "relative", display: "inline-block" }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ display: "inline-block" }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </Tag>
  );
}`,
  },
  usage: {
    wrapperMode: 'replace',
    instructions: 'Replace a static word or phrase with <MorphingText words={[...]} />. Works best as part of a sentence where one word cycles. The component maintains inline flow.',
    example: `// Before:
<h1>We build amazing products</h1>

// After:
<h1>
  We build{" "}
  <MorphingText
    words={["amazing", "beautiful", "powerful", "innovative"]}
    interval={2500}
  />{" "}
  products
</h1>`,
  },
};
