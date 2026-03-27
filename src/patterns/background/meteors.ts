import type { EnchantPattern } from '../types.js';

export const meteorsPattern: EnchantPattern = {
  id: 'background/meteors',
  name: 'Meteors',
  category: 'background',
  tags: ['background', 'meteors', 'shooting-stars', 'streaks', 'cosmic', 'space'],
  description: 'Diagonal light streaks shoot across the background like meteors. Adds energy and cosmic drama to dark sections.',
  impactLevel: 3,
  dependencies: [],
  contextRules: ['hero', 'card'],
  framework: 'css',
  code: {
    component: `interface MeteorsProps {
  count?: number;
  className?: string;
  color?: string;
}

export function Meteors({
  count = 20,
  className,
  color = "rgba(255, 255, 255, 0.6)",
}: MeteorsProps) {
  const meteors = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: \`\${Math.random() * 100}%\`,
    top: \`\${Math.random() * 100}%\`,
    delay: \`\${Math.random() * 5}s\`,
    duration: \`\${Math.random() * 2 + 1}s\`,
  }));

  return (
    <div
      className={className}
      style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}
    >
      {meteors.map((m) => (
        <span
          key={m.id}
          style={{
            position: "absolute",
            left: m.left,
            top: m.top,
            width: "2px",
            height: "2px",
            borderRadius: "50%",
            background: color,
            boxShadow: \`0 0 0 1px rgba(255,255,255,0.05), 0 0 2px \${color}, -40px -40px 0 0 transparent\`,
            animation: \`meteor-fall \${m.duration} \${m.delay} ease-in infinite\`,
            transform: "rotate(215deg)",
          }}
        >
          <span
            style={{
              position: "absolute",
              top: "50%",
              transform: "translateY(-50%)",
              width: "60px",
              height: "1px",
              background: \`linear-gradient(90deg, \${color}, transparent)\`,
            }}
          />
        </span>
      ))}
    </div>
  );
}`,
    styles: `@keyframes meteor-fall {
  0% { transform: rotate(215deg) translateX(0); opacity: 1; }
  70% { opacity: 1; }
  100% { transform: rotate(215deg) translateX(-400px); opacity: 0; }
}`,
  },
  usage: {
    wrapperMode: 'inject',
    instructions: 'Add <Meteors /> inside a section with position: relative. Works best on dark backgrounds. Add the @keyframes to global CSS.',
    example: `// Before:
<section className="relative bg-gray-950">
  <h2>Our Features</h2>
</section>

// After:
<section className="relative bg-gray-950">
  <Meteors count={15} />
  <h2>Our Features</h2>
</section>`,
  },
};
