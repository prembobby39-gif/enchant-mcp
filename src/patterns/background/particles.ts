import type { EnchantPattern } from '../types.js';

export const particlesPattern: EnchantPattern = {
  id: 'background/particles',
  name: 'Floating Particles',
  category: 'background',
  tags: ['background', 'particles', 'floating', 'dots', 'ambient', 'cosmic'],
  description: 'Gently floating particles that drift across the background. Creates an ambient, cosmic atmosphere without being distracting.',
  impactLevel: 4,
  dependencies: [],
  contextRules: ['hero', 'section'],
  framework: 'react',
  code: {
    component: `"use client";

import { useEffect, useRef } from "react";

interface ParticleFieldProps {
  className?: string;
  count?: number;
  color?: string;
  maxSize?: number;
  speed?: number;
}

export function ParticleField({
  className,
  count = 50,
  color = "rgba(255, 255, 255, 0.3)",
  maxSize = 3,
  speed = 0.3,
}: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Array<{
      x: number; y: number; size: number;
      speedX: number; speedY: number; opacity: number;
    }> = [];

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx!.scale(window.devicePixelRatio, window.devicePixelRatio);
    }

    function initParticles() {
      if (!canvas) return;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.offsetWidth,
        y: Math.random() * canvas.offsetHeight,
        size: Math.random() * maxSize + 0.5,
        speedX: (Math.random() - 0.5) * speed,
        speedY: (Math.random() - 0.5) * speed,
        opacity: Math.random() * 0.5 + 0.2,
      }));
    }

    function animate() {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      for (const p of particles) {
        p.x += p.speedX;
        p.y += p.speedY;

        // Wrap around edges
        if (p.x < 0) p.x = canvas.offsetWidth;
        if (p.x > canvas.offsetWidth) p.x = 0;
        if (p.y < 0) p.y = canvas.offsetHeight;
        if (p.y > canvas.offsetHeight) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = color.replace(/[\\d.]+\\)$/, \`\${p.opacity})\`);
        ctx.fill();
      }

      animationId = requestAnimationFrame(animate);
    }

    resize();
    initParticles();
    animate();

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, [count, color, maxSize, speed]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}`,
  },
  usage: {
    wrapperMode: 'inject',
    instructions: 'Add <ParticleField /> as a child inside a section with position: relative. The particles render as an absolute-positioned canvas that overlays the section.',
    example: `// Before:
<section className="hero relative">
  <h1>Welcome</h1>
</section>

// After:
<section className="hero relative">
  <ParticleField count={40} color="rgba(245, 158, 11, 0.3)" />
  <h1>Welcome</h1>
</section>`,
  },
};
