import type { EnchantPattern } from '../types.js';

export const gradientTextPattern: EnchantPattern = {
  id: 'text/gradient-text',
  name: 'Animated Gradient Text',
  category: 'text',
  tags: ['text', 'gradient', 'animated', 'shimmer', 'color', 'shine'],
  description: 'Text with a slowly shifting animated gradient. Pure CSS — no JavaScript runtime cost.',
  impactLevel: 3,
  dependencies: [],
  contextRules: ['hero', 'heading', 'cta'],
  framework: 'css',
  code: {
    component: `interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  colors?: string[];
  animationSpeed?: number;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
}

export function GradientText({
  children,
  className,
  colors = ["#f59e0b", "#ec4899", "#8b5cf6", "#06b6d4", "#f59e0b"],
  animationSpeed = 8,
  as: Tag = "span",
}: GradientTextProps) {
  const gradientStr = colors.join(", ");

  return (
    <Tag
      className={className}
      style={{
        backgroundImage: \`linear-gradient(90deg, \${gradientStr})\`,
        backgroundSize: "300% 100%",
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        animation: \`gradient-shift \${animationSpeed}s ease infinite\`,
      }}
    >
      {children}
    </Tag>
  );
}`,
    styles: `@keyframes gradient-shift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}`,
  },
  usage: {
    wrapperMode: 'wrap',
    instructions: 'Wrap text content with <GradientText>. Add the @keyframes to your global CSS or a <style> tag. Customize colors via the colors prop.',
    example: `// Before:
<h1>Premium Quality</h1>

// After:
<h1><GradientText colors={["#f59e0b", "#ec4899", "#8b5cf6"]}>Premium Quality</GradientText></h1>

// Also add to globals.css:
@keyframes gradient-shift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}`,
  },
};
