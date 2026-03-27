/**
 * Component detector — classifies raw DOM elements into UI component types.
 * Uses semantic HTML, class name heuristics, and positional analysis.
 */

import type {
  RawElement,
  DetectedComponent,
  ComponentContext,
} from '../patterns/types.js';

// ─── Detection Rules ─────────────────────────────────────────────────────────

interface DetectionRule {
  readonly type: ComponentContext;
  readonly confidence: number;
  readonly test: (el: RawElement, allElements: readonly RawElement[]) => boolean;
}

const DETECTION_RULES: readonly DetectionRule[] = [
  // Semantic HTML — highest confidence
  {
    type: 'nav',
    confidence: 0.95,
    test: (el) => el.tagName === 'nav',
  },
  {
    type: 'footer',
    confidence: 0.95,
    test: (el) => el.tagName === 'footer',
  },
  {
    type: 'form',
    confidence: 0.9,
    test: (el) => el.tagName === 'form',
  },

  // Class/ID name heuristics — medium-high confidence
  {
    type: 'hero',
    confidence: 0.85,
    test: (el) => matchesClassOrId(el, ['hero', 'banner', 'showcase', 'jumbotron']),
  },
  {
    type: 'card',
    confidence: 0.85,
    test: (el) => matchesClassOrId(el, ['card', 'tile']),
  },
  {
    type: 'cta',
    confidence: 0.85,
    test: (el) => matchesClassOrId(el, ['cta', 'call-to-action', 'action']),
  },
  {
    type: 'pricing',
    confidence: 0.8,
    test: (el) => matchesClassOrId(el, ['pricing', 'price', 'plan']),
  },
  {
    type: 'features',
    confidence: 0.8,
    test: (el) => matchesClassOrId(el, ['feature', 'benefit', 'capability']),
  },
  {
    type: 'testimonials',
    confidence: 0.8,
    test: (el) => matchesClassOrId(el, ['testimonial', 'review', 'quote', 'feedback']),
  },
  {
    type: 'stats',
    confidence: 0.75,
    test: (el) => matchesClassOrId(el, ['stat', 'metric', 'counter', 'number', 'kpi']),
  },

  // Semantic header with h1 → hero
  {
    type: 'hero',
    confidence: 0.7,
    test: (el) =>
      el.tagName === 'header' &&
      el.boundingBox.height > 300 &&
      el.textSnippet.length > 20,
  },

  // First large section with prominent text → hero
  {
    type: 'hero',
    confidence: 0.65,
    test: (el, all) => {
      if (el.tagName !== 'section' && el.tagName !== 'div') return false;
      if (el.boundingBox.y > 600) return false;
      if (el.boundingBox.height < 300) return false;

      const hasLargeText = el.textSnippet.length > 20;
      const isFirstSection = !all.some(
        (other) =>
          other !== el &&
          other.tagName === el.tagName &&
          other.boundingBox.y < el.boundingBox.y &&
          other.boundingBox.height > 200,
      );
      return hasLargeText && isFirstSection;
    },
  },

  // Headings
  {
    type: 'heading',
    confidence: 0.7,
    test: (el) => ['h1', 'h2', 'h3'].includes(el.tagName),
  },

  // CTA buttons
  {
    type: 'cta',
    confidence: 0.65,
    test: (el) => {
      if (el.tagName !== 'button' && el.tagName !== 'a') return false;
      const actionWords = ['buy', 'start', 'try', 'get', 'sign', 'join', 'begin', 'launch', 'subscribe'];
      const text = el.textSnippet.toLowerCase();
      return actionWords.some((word) => text.includes(word));
    },
  },

  // Images
  {
    type: 'image',
    confidence: 0.7,
    test: (el) =>
      el.tagName === 'img' ||
      matchesClassOrId(el, ['image', 'photo', 'media', 'visual']),
  },

  // Grid of similar items → list
  {
    type: 'list',
    confidence: 0.6,
    test: (el) =>
      el.childCount >= 3 &&
      matchesClassOrId(el, ['grid', 'list', 'items', 'collection']),
  },

  // Generic section fallback
  {
    type: 'section',
    confidence: 0.4,
    test: (el) =>
      (el.tagName === 'section' || el.tagName === 'article') &&
      el.boundingBox.height > 150,
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function matchesClassOrId(el: RawElement, keywords: readonly string[]): boolean {
  const combined = `${el.className} ${el.id}`.toLowerCase();
  return keywords.some((kw) => combined.includes(kw));
}

// ─── Main Detection ──────────────────────────────────────────────────────────

/**
 * Detect and classify UI components from raw DOM elements.
 * Returns deduplicated components with the highest-confidence classification.
 */
export function detectComponents(elements: readonly RawElement[]): readonly DetectedComponent[] {
  const componentMap = new Map<string, DetectedComponent>();

  for (const el of elements) {
    let bestMatch: { type: ComponentContext; confidence: number } | null = null;

    for (const rule of DETECTION_RULES) {
      if (rule.test(el, elements) && (!bestMatch || rule.confidence > bestMatch.confidence)) {
        bestMatch = { type: rule.type, confidence: rule.confidence };
      }
    }

    if (!bestMatch) continue;

    const existing = componentMap.get(el.selector);
    if (existing && existing.confidence >= bestMatch.confidence) continue;

    componentMap.set(el.selector, {
      type: bestMatch.type,
      selector: el.selector,
      tag: el.tagName,
      classes: el.className ? el.className.split(/\s+/).filter(Boolean) : [],
      textContent: el.textSnippet,
      boundingBox: el.boundingBox,
      childCount: el.childCount,
      confidence: bestMatch.confidence,
    });
  }

  // Sort by vertical position (top to bottom)
  return Array.from(componentMap.values()).sort(
    (a, b) => a.boundingBox.y - b.boundingBox.y,
  );
}
