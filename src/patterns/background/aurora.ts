import type { EnchantPattern } from '../types.js';

export const auroraPattern: EnchantPattern = {
  id: 'background/aurora',
  name: 'Aurora Background',
  category: 'background',
  tags: ['background', 'aurora', 'gradient', 'flowing', 'northern-lights', 'cosmic', 'premium'],
  description: 'Flowing aurora borealis gradient with multiple animated layers. Creates a mesmerizing, premium backdrop for hero sections.',
  impactLevel: 5,
  dependencies: [],
  contextRules: ['hero'],
  framework: 'css',
  code: {
    component: `interface AuroraBackgroundProps {
  children: React.ReactNode;
  className?: string;
  colors?: string[];
  speed?: "slow" | "normal" | "fast";
}

export function AuroraBackground({
  children,
  className,
  colors = ["#0ea5e9", "#8b5cf6", "#ec4899", "#06b6d4"],
  speed = "normal",
}: AuroraBackgroundProps) {
  const speedMap = { slow: "20s", normal: "12s", fast: "6s" };
  const duration = speedMap[speed];

  return (
    <div
      className={className}
      style={{ position: "relative", overflow: "hidden" }}
    >
      {/* Aurora layers */}
      <div
        style={{
          position: "absolute",
          inset: "-50%",
          opacity: 0.3,
          filter: "blur(80px)",
          animation: \`aurora-1 \${duration} ease-in-out infinite\`,
          background: \`radial-gradient(ellipse 80% 50% at 50% 50%, \${colors[0]}, transparent)\`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: "-50%",
          opacity: 0.25,
          filter: "blur(80px)",
          animation: \`aurora-2 \${duration} ease-in-out infinite\`,
          animationDelay: "-3s",
          background: \`radial-gradient(ellipse 60% 40% at 60% 40%, \${colors[1]}, transparent)\`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: "-50%",
          opacity: 0.2,
          filter: "blur(80px)",
          animation: \`aurora-3 \${duration} ease-in-out infinite\`,
          animationDelay: "-6s",
          background: \`radial-gradient(ellipse 70% 60% at 40% 60%, \${colors[2]}, transparent)\`,
        }}
      />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1 }}>
        {children}
      </div>
    </div>
  );
}`,
    styles: `@keyframes aurora-1 {
  0%, 100% { transform: translate(0%, 0%) rotate(0deg) scale(1); }
  25% { transform: translate(10%, -15%) rotate(3deg) scale(1.1); }
  50% { transform: translate(-5%, 10%) rotate(-2deg) scale(0.95); }
  75% { transform: translate(-10%, -5%) rotate(4deg) scale(1.05); }
}

@keyframes aurora-2 {
  0%, 100% { transform: translate(0%, 0%) rotate(0deg); }
  33% { transform: translate(-15%, 10%) rotate(-4deg); }
  66% { transform: translate(10%, -10%) rotate(3deg); }
}

@keyframes aurora-3 {
  0%, 100% { transform: translate(0%, 0%) scale(1); }
  50% { transform: translate(15%, 15%) scale(1.15); }
}`,
  },
  usage: {
    wrapperMode: 'wrap',
    instructions: 'Wrap the hero section content with <AuroraBackground>. Add the @keyframes to your global CSS. The background works best on dark-themed pages. Adjust colors to match your brand.',
    example: `// Before:
<section className="hero bg-gray-950">
  <h1>Welcome</h1>
  <p>Build something amazing</p>
</section>

// After:
<AuroraBackground className="hero bg-gray-950" colors={["#0ea5e9", "#8b5cf6", "#ec4899"]}>
  <h1>Welcome</h1>
  <p>Build something amazing</p>
</AuroraBackground>

// Also add keyframes to globals.css`,
  },
};
