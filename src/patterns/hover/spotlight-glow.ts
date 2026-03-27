import type { EnchantPattern } from '../types.js';

export const spotlightGlowPattern: EnchantPattern = {
  id: 'hover/spotlight-glow',
  name: 'Spotlight Glow',
  category: 'hover',
  tags: ['hover', 'spotlight', 'glow', 'radial', 'gradient', 'cursor-follow', 'premium'],
  description: 'A soft radial glow follows the cursor across the element on hover. Adds a premium, luminous quality to cards and containers.',
  impactLevel: 3,
  dependencies: [],
  contextRules: ['card', 'cta', 'pricing', 'features'],
  framework: 'react',
  code: {
    component: `"use client";

import { useState, useRef, type ReactNode, type MouseEvent } from "react";

interface SpotlightGlowProps {
  children: ReactNode;
  className?: string;
  color?: string;
  size?: number;
  opacity?: number;
}

export function SpotlightGlow({
  children,
  className,
  color = "rgba(255, 255, 255, 0.08)",
  size = 300,
  opacity = 1,
}: SpotlightGlowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ position: "relative", overflow: "hidden" }}
    >
      {children}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: isHovered ? opacity : 0,
          transition: "opacity 0.3s ease",
          background: \`radial-gradient(circle \${size}px at \${position.x}px \${position.y}px, \${color}, transparent)\`,
        }}
      />
    </div>
  );
}`,
  },
  usage: {
    wrapperMode: 'wrap',
    instructions: 'Wrap cards or containers with <SpotlightGlow>. The element must have a defined size. Adjust color for the glow tint and size for the glow radius.',
    example: `// Before:
<div className="card bg-gray-900 rounded-xl p-6">
  <h3>Feature</h3>
  <p>Description</p>
</div>

// After:
<SpotlightGlow color="rgba(139, 92, 246, 0.1)" size={400}>
  <div className="card bg-gray-900 rounded-xl p-6">
    <h3>Feature</h3>
    <p>Description</p>
  </div>
</SpotlightGlow>`,
  },
};
