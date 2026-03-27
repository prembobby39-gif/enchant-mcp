import type { EnchantPattern } from '../types.js';

export const tilt3dPattern: EnchantPattern = {
  id: 'hover/tilt-3d',
  name: '3D Card Tilt',
  category: 'hover',
  tags: ['hover', '3d', 'tilt', 'perspective', 'card', 'interactive', 'depth'],
  description: 'Card tilts toward the cursor in 3D space on hover. Creates depth and makes elements feel tangible and interactive.',
  impactLevel: 4,
  dependencies: [],
  contextRules: ['card', 'features', 'pricing', 'image', 'testimonials'],
  framework: 'react',
  code: {
    component: `"use client";

import { useState, useRef, type ReactNode, type MouseEvent } from "react";

interface Tilt3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  perspective?: number;
  scale?: number;
  glare?: boolean;
  glareOpacity?: number;
}

export function Tilt3D({
  children,
  className,
  maxTilt = 10,
  perspective = 1000,
  scale = 1.02,
  glare = true,
  glareOpacity = 0.15,
}: Tilt3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("rotateX(0deg) rotateY(0deg)");
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateX = (0.5 - y) * maxTilt * 2;
    const rotateY = (x - 0.5) * maxTilt * 2;

    setTransform(\`rotateX(\${rotateX}deg) rotateY(\${rotateY}deg) scale3d(\${scale}, \${scale}, \${scale})\`);
    setGlarePos({ x: x * 100, y: y * 100 });
  }

  function handleMouseLeave() {
    setTransform("rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
    setIsHovered(false);
  }

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: \`\${perspective}px\`,
        transformStyle: "preserve-3d",
      }}
    >
      <div
        style={{
          transform,
          transition: isHovered ? "transform 0.1s ease-out" : "transform 0.5s ease-out",
          transformStyle: "preserve-3d",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {children}
        {glare && isHovered && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              background: \`radial-gradient(circle at \${glarePos.x}% \${glarePos.y}%, rgba(255,255,255,\${glareOpacity}), transparent 60%)\`,
            }}
          />
        )}
      </div>
    </div>
  );
}`,
  },
  usage: {
    wrapperMode: 'wrap',
    instructions: 'Wrap card elements with <Tilt3D>. The card will tilt toward the cursor on hover with an optional glare effect. Adjust maxTilt for subtlety (5-15 recommended).',
    example: `// Before:
<div className="pricing-card">
  <h3>Pro Plan</h3>
  <p>$29/mo</p>
</div>

// After:
<Tilt3D maxTilt={8} glare>
  <div className="pricing-card">
    <h3>Pro Plan</h3>
    <p>$29/mo</p>
  </div>
</Tilt3D>`,
  },
};
