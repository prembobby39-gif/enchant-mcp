import type { EnchantPattern } from '../types.js';

export const staggeredListPattern: EnchantPattern = {
  id: 'micro/staggered-list',
  name: 'Staggered List',
  category: 'micro',
  tags: ['micro', 'stagger', 'list', 'cascade', 'sequence', 'children', 'entrance'],
  description: 'Children animate in one-by-one with staggered timing. Creates a cascading reveal effect for grids, lists, and feature sections.',
  impactLevel: 3,
  dependencies: [
    {
      name: 'framer-motion',
      version: '^12.0.0',
      importStatement: 'import { motion } from "framer-motion"',
    },
  ],
  contextRules: ['list', 'card', 'features', 'pricing', 'stats', 'testimonials'],
  framework: 'react',
  code: {
    component: `"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface StaggeredListProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right";
}

const containerVariants = (stagger: number) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
    },
  },
});

const itemVariants = (direction: string, duration: number) => {
  const offset: Record<string, object> = {
    up: { y: 30 },
    down: { y: -30 },
    left: { x: 30 },
    right: { x: -30 },
  };

  return {
    hidden: { opacity: 0, ...offset[direction] },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration,
        ease: [0.21, 0.47, 0.32, 0.98],
      },
    },
  };
};

export function StaggeredList({
  children,
  className,
  stagger = 0.1,
  duration = 0.5,
  direction = "up",
}: StaggeredListProps) {
  return (
    <motion.div
      className={className}
      variants={containerVariants(stagger)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      {children}
    </motion.div>
  );
}

interface StaggeredItemProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  direction?: "up" | "down" | "left" | "right";
}

export function StaggeredItem({
  children,
  className,
  duration = 0.5,
  direction = "up",
}: StaggeredItemProps) {
  return (
    <motion.div
      className={className}
      variants={itemVariants(direction, duration)}
    >
      {children}
    </motion.div>
  );
}`,
  },
  usage: {
    wrapperMode: 'wrap',
    instructions: 'Wrap the container with <StaggeredList> and each child with <StaggeredItem>. The children will cascade in when the container enters the viewport.',
    example: `// Before:
<div className="grid grid-cols-3 gap-4">
  <div className="card">Card 1</div>
  <div className="card">Card 2</div>
  <div className="card">Card 3</div>
</div>

// After:
<StaggeredList className="grid grid-cols-3 gap-4" stagger={0.15}>
  <StaggeredItem><div className="card">Card 1</div></StaggeredItem>
  <StaggeredItem><div className="card">Card 2</div></StaggeredItem>
  <StaggeredItem><div className="card">Card 3</div></StaggeredItem>
</StaggeredList>`,
  },
};
