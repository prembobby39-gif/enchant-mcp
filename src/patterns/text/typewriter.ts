import type { EnchantPattern } from '../types.js';

export const typewriterPattern: EnchantPattern = {
  id: 'text/typewriter',
  name: 'Typewriter',
  category: 'text',
  tags: ['text', 'typewriter', 'typing', 'cursor', 'terminal'],
  description: 'Text types out character-by-character with a blinking cursor. Classic effect that never gets old.',
  impactLevel: 3,
  dependencies: [
    {
      name: 'framer-motion',
      version: '^12.0.0',
      importStatement: 'import { motion, useMotionValue, useTransform, animate } from "framer-motion"',
    },
  ],
  contextRules: ['hero', 'heading'],
  framework: 'react',
  code: {
    component: `"use client";

import { useEffect, useState } from "react";

interface TypewriterProps {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
  cursor?: boolean;
  cursorChar?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

export function Typewriter({
  text,
  className,
  speed = 50,
  delay = 0,
  cursor = true,
  cursorChar = "|",
  as: Tag = "span",
}: TypewriterProps) {
  const [displayText, setDisplayText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayText(text.slice(0, i + 1));
          i++;
        } else {
          clearInterval(interval);
          setIsComplete(true);
        }
      }, speed);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, speed, delay]);

  useEffect(() => {
    if (!cursor) return;
    const interval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(interval);
  }, [cursor]);

  return (
    <Tag className={className}>
      {displayText}
      {cursor && (
        <span style={{ opacity: showCursor ? 1 : 0, transition: "opacity 0.1s" }}>
          {cursorChar}
        </span>
      )}
    </Tag>
  );
}`,
  },
  usage: {
    wrapperMode: 'replace',
    instructions: 'Replace static text with <Typewriter text="..." />. Best for hero headlines or taglines. Use delay to coordinate with other animations.',
    example: `// Before:
<h2>Welcome to the future of development</h2>

// After:
<Typewriter
  text="Welcome to the future of development"
  as="h2"
  speed={40}
  delay={500}
/>`,
  },
};
