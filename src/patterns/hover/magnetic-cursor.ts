import type { EnchantPattern } from '../types.js';

export const magneticCursorPattern: EnchantPattern = {
  id: 'hover/magnetic-cursor',
  name: 'Magnetic Cursor',
  category: 'hover',
  tags: ['hover', 'magnetic', 'cursor', 'pull', 'attract', 'button', 'interactive'],
  description: 'Element subtly pulls toward the cursor when nearby. Creates a magnetic, playful feel that encourages clicks.',
  impactLevel: 4,
  dependencies: [
    {
      name: 'framer-motion',
      version: '^12.0.0',
      importStatement: 'import { motion, useMotionValue, useSpring } from "framer-motion"',
    },
  ],
  contextRules: ['cta', 'nav'],
  framework: 'react',
  code: {
    component: `"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  radius?: number;
}

export function Magnetic({
  children,
  className,
  strength = 0.3,
  radius = 150,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distX = e.clientX - centerX;
    const distY = e.clientY - centerY;
    const distance = Math.sqrt(distX * distX + distY * distY);

    if (distance < radius) {
      x.set(distX * strength);
      y.set(distY * strength);
    }
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  );
}`,
  },
  usage: {
    wrapperMode: 'wrap',
    instructions: 'Wrap CTA buttons or nav links with <Magnetic>. The element will subtly pull toward the cursor when it comes within the radius. Keep strength between 0.1-0.4 for a subtle effect.',
    example: `// Before:
<button className="cta-button">Get Started</button>

// After:
<Magnetic strength={0.3}>
  <button className="cta-button">Get Started</button>
</Magnetic>`,
  },
};
