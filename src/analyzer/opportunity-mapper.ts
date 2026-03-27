/**
 * Opportunity mapper — matches detected components to their best-fit patterns.
 * Uses a scoring matrix to determine which animations enhance which sections.
 */

import type {
  DetectedComponent,
  ComponentContext,
  EnhancementProposal,
  PatternMatch,
  EnchantPattern,
} from '../patterns/types.js';
import { patternRegistry } from '../patterns/registry.js';

// ─── Context-to-Category Scoring Matrix ──────────────────────────────────────

/**
 * Bonus scores for specific pattern categories applied to specific component types.
 * Higher scores mean the pattern is more appropriate for that context.
 */
const CONTEXT_SCORES: Record<ComponentContext, Record<string, number>> = {
  hero: {
    'text/character-reveal': 35,
    'text/blur-fade': 30,
    'text/gradient-text': 25,
    'text/morphing-text': 30,
    'background/aurora': 35,
    'background/particles': 25,
    'background/animated-gradient': 20,
    'scroll/viewport-reveal': 15,
  },
  nav: {
    'transition/page-fade': 20,
    'micro/button-press': 15,
    'scroll/scroll-progress': 20,
  },
  card: {
    'scroll/viewport-reveal': 30,
    'hover/tilt-3d': 30,
    'hover/spotlight-glow': 25,
    'hover/direction-aware': 25,
    'micro/staggered-list': 20,
    'background/meteors': 15,
  },
  cta: {
    'hover/magnetic-cursor': 35,
    'micro/shimmer-button': 30,
    'micro/button-press': 20,
    'hover/spotlight-glow': 25,
    'text/gradient-text': 15,
  },
  footer: {
    'scroll/viewport-reveal': 20,
    'text/blur-fade': 15,
  },
  heading: {
    'text/character-reveal': 35,
    'text/blur-fade': 30,
    'text/gradient-text': 25,
    'text/typewriter': 20,
    'text/morphing-text': 25,
    'scroll/viewport-reveal': 15,
  },
  list: {
    'micro/staggered-list': 30,
    'scroll/viewport-reveal': 25,
    'micro/number-ticker': 15,
  },
  image: {
    'hover/tilt-3d': 25,
    'scroll/parallax-layers': 30,
    'scroll/viewport-reveal': 15,
  },
  section: {
    'scroll/viewport-reveal': 25,
    'text/blur-fade': 15,
    'background/animated-gradient': 15,
  },
  pricing: {
    'scroll/viewport-reveal': 25,
    'hover/spotlight-glow': 30,
    'hover/tilt-3d': 20,
    'micro/number-ticker': 25,
    'micro/staggered-list': 15,
  },
  features: {
    'scroll/viewport-reveal': 30,
    'hover/tilt-3d': 25,
    'micro/staggered-list': 25,
    'hover/spotlight-glow': 15,
  },
  testimonials: {
    'scroll/viewport-reveal': 25,
    'micro/staggered-list': 20,
    'hover/spotlight-glow': 15,
  },
  form: {
    'micro/button-press': 15,
    'scroll/viewport-reveal': 10,
  },
  stats: {
    'micro/number-ticker': 35,
    'text/character-reveal': 20,
    'scroll/viewport-reveal': 20,
    'micro/staggered-list': 15,
  },
};

// ─── Reasons ─────────────────────────────────────────────────────────────────

const PATTERN_REASONS: Record<string, Record<string, string>> = {
  'scroll/viewport-reveal': {
    default: 'Adds elegant fade-in-from-below as this section scrolls into view',
    card: 'Cards appear with staggered reveal as the user scrolls to this section',
    footer: 'Footer gracefully fades in as the user reaches the bottom',
  },
  'text/character-reveal': {
    default: 'Text animates in character-by-character for dramatic impact',
    hero: 'Hero headline gets a cinematic character-by-character reveal',
    heading: 'Heading gets attention with animated text reveal',
  },
  'text/blur-fade': {
    default: 'Text fades in from a subtle blur for a refined entrance',
    hero: 'Hero text materializes from blur for an ethereal effect',
  },
  'text/gradient-text': {
    default: 'Animated gradient adds visual richness to the text',
    hero: 'Hero headline shimmers with an animated gradient',
  },
  'hover/tilt-3d': {
    default: 'Subtle 3D tilt on hover creates depth and interactivity',
    card: '3D perspective tilt makes cards feel tangible and interactive',
  },
  'hover/magnetic-cursor': {
    default: 'Button subtly pulls toward the cursor for a magnetic feel',
    cta: 'CTA button attracts the cursor, encouraging interaction',
  },
  'hover/spotlight-glow': {
    default: 'Radial glow follows the cursor on hover for a premium feel',
    pricing: 'Spotlight glow draws attention to pricing tiers on hover',
  },
  'background/aurora': {
    default: 'Flowing aurora gradients create a mesmerizing backdrop',
    hero: 'Northern lights aurora makes the hero section unforgettable',
  },
  'micro/staggered-list': {
    default: 'Items animate in one by one with staggered timing',
    features: 'Feature items cascade in with staggered animation',
  },
  'micro/number-ticker': {
    default: 'Numbers count up dynamically for visual impact',
    stats: 'Statistics count up from zero for dramatic reveal',
  },
};

// ─── Mapper ──────────────────────────────────────────────────────────────────

function getReasonForPattern(patternId: string, context: ComponentContext): string {
  const reasons = PATTERN_REASONS[patternId];
  if (!reasons) return 'Enhances this section with premium animation';
  return reasons[context] ?? reasons['default'] ?? 'Enhances this section with premium animation';
}

function scorePattern(pattern: EnchantPattern, component: DetectedComponent): number {
  const contextScores = CONTEXT_SCORES[component.type] ?? {};
  const contextBonus = contextScores[pattern.id] ?? 0;

  // No context bonus means this pattern wasn't mapped for this component type
  if (contextBonus === 0) {
    // Check if the pattern's contextRules include this component type
    if (!pattern.contextRules.includes(component.type)) return 0;
    // Give a small base score if it's in contextRules but not in the matrix
    return pattern.impactLevel * 3;
  }

  return contextBonus + pattern.impactLevel * 5;
}

/**
 * Map detected components to their best-fit animation patterns.
 * Returns top 3 patterns per component, sorted by relevance score.
 */
export function mapEnhancements(
  components: readonly DetectedComponent[],
): readonly EnhancementProposal[] {
  const allPatterns = patternRegistry.getAll();

  return components
    .map((component) => {
      const matches: PatternMatch[] = allPatterns
        .map((pattern) => ({
          pattern,
          score: scorePattern(pattern, component),
          reason: getReasonForPattern(pattern.id, component.type),
        }))
        .filter((m) => m.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3);

      return { component, patterns: matches };
    })
    .filter((proposal) => proposal.patterns.length > 0);
}
