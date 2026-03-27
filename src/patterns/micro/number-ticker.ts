import type { EnchantPattern } from '../types.js';

export const numberTickerPattern: EnchantPattern = {
  id: 'micro/number-ticker',
  name: 'Number Ticker',
  category: 'micro',
  tags: ['micro', 'number', 'ticker', 'counter', 'count-up', 'stats', 'animate'],
  description: 'Numbers count up from zero to their target value with spring physics. Perfect for statistics and metrics.',
  impactLevel: 3,
  dependencies: [
    {
      name: 'framer-motion',
      version: '^12.0.0',
      importStatement: 'import { useMotionValue, useTransform, animate, useInView } from "framer-motion"',
    },
  ],
  contextRules: ['stats', 'pricing'],
  framework: 'react',
  code: {
    component: `"use client";

import { useEffect, useRef } from "react";
import { useMotionValue, useTransform, animate, useInView } from "framer-motion";
import { motion } from "framer-motion";

interface NumberTickerProps {
  value: number;
  className?: string;
  duration?: number;
  delay?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export function NumberTicker({
  value,
  className,
  duration = 2,
  delay = 0,
  prefix = "",
  suffix = "",
  decimals = 0,
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const isInView = useInView(ref, { once: true });

  const rounded = useTransform(motionValue, (latest) =>
    Intl.NumberFormat("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(latest),
  );

  useEffect(() => {
    if (!isInView) return;

    const timeout = setTimeout(() => {
      animate(motionValue, value, {
        duration,
        ease: [0.25, 0.46, 0.45, 0.94],
      });
    }, delay * 1000);

    return () => clearTimeout(timeout);
  }, [isInView, value, duration, delay, motionValue]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}`,
  },
  usage: {
    wrapperMode: 'replace',
    instructions: 'Replace static numbers with <NumberTicker value={...} />. Use prefix/suffix for currency symbols or units. The counter starts when it scrolls into view.',
    example: `// Before:
<span className="stat-number">10,000</span>
<span className="stat-label">Users</span>

// After:
<NumberTicker value={10000} className="stat-number" suffix="+" />
<span className="stat-label">Users</span>`,
  },
};
