import type { EnchantPattern } from '../types.js';

export const animatedGradientPattern: EnchantPattern = {
  id: 'background/animated-gradient',
  name: 'Animated Gradient',
  category: 'background',
  tags: ['background', 'gradient', 'animated', 'shifting', 'color', 'ambient'],
  description: 'Slowly shifting background gradient that adds subtle movement. Pure CSS — zero JavaScript overhead.',
  impactLevel: 2,
  dependencies: [],
  contextRules: ['hero', 'section', 'cta'],
  framework: 'css',
  code: {
    component: `interface AnimatedGradientProps {
  children: React.ReactNode;
  className?: string;
  colors?: string[];
  speed?: number;
  direction?: string;
}

export function AnimatedGradient({
  children,
  className,
  colors = ["#1e1b4b", "#312e81", "#1e1b4b", "#0f172a"],
  speed = 15,
  direction = "135deg",
}: AnimatedGradientProps) {
  const gradientStr = colors.join(", ");

  return (
    <div
      className={className}
      style={{
        backgroundImage: \`linear-gradient(\${direction}, \${gradientStr})\`,
        backgroundSize: "400% 400%",
        animation: \`gradient-shift \${speed}s ease infinite\`,
      }}
    >
      {children}
    </div>
  );
}`,
    styles: `@keyframes gradient-shift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}`,
  },
  usage: {
    wrapperMode: 'replace',
    instructions: 'Replace the background container div with <AnimatedGradient>. The gradient shifts smoothly between the provided colors. Add the @keyframes to global CSS.',
    example: `// Before:
<section className="bg-indigo-950 py-20">
  <h2>Features</h2>
</section>

// After:
<AnimatedGradient
  className="py-20"
  colors={["#1e1b4b", "#312e81", "#1e1b4b"]}
  speed={20}
>
  <h2>Features</h2>
</AnimatedGradient>`,
  },
};
