import type { EnchantPattern } from '../types.js';

export const buttonPressPattern: EnchantPattern = {
  id: 'micro/button-press',
  name: 'Button Press',
  category: 'micro',
  tags: ['micro', 'button', 'press', 'tap', 'scale', 'feedback', 'spring'],
  description: 'Button scales down on press and springs back on release. Instant tactile feedback that makes interactions feel responsive.',
  impactLevel: 2,
  dependencies: [
    {
      name: 'framer-motion',
      version: '^12.0.0',
      importStatement: 'import { motion } from "framer-motion"',
    },
  ],
  contextRules: ['cta', 'nav', 'form'],
  framework: 'react',
  code: {
    component: `"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface ButtonPressProps {
  children: ReactNode;
  className?: string;
  scale?: number;
  onClick?: () => void;
}

export function ButtonPress({
  children,
  className,
  scale = 0.95,
  onClick,
}: ButtonPressProps) {
  return (
    <motion.div
      className={className}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      onClick={onClick}
      style={{ display: "inline-block", cursor: "pointer" }}
    >
      {children}
    </motion.div>
  );
}`,
  },
  usage: {
    wrapperMode: 'wrap',
    instructions: 'Wrap buttons or clickable elements with <ButtonPress>. The element will subtly scale up on hover and press down on click with spring physics.',
    example: `// Before:
<button className="btn-primary">Submit</button>

// After:
<ButtonPress>
  <button className="btn-primary">Submit</button>
</ButtonPress>`,
  },
};
