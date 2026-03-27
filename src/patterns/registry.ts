/**
 * Pattern registry — central aggregation point for all animation patterns.
 * Provides search, filter, and lookup capabilities.
 */

import type { EnchantPattern, PatternCategory, ComponentContext } from './types.js';

// Import all pattern collections
import { scrollPatterns } from './scroll/index.js';
import { textPatterns } from './text/index.js';
import { hoverPatterns } from './hover/index.js';
import { backgroundPatterns } from './background/index.js';
import { microPatterns } from './micro/index.js';

class PatternRegistry {
  private readonly patterns: ReadonlyMap<string, EnchantPattern>;
  private readonly allPatterns: readonly EnchantPattern[];

  constructor(patterns: readonly EnchantPattern[]) {
    this.allPatterns = patterns.map((p) => Object.freeze(p));
    this.patterns = new Map(this.allPatterns.map((p) => [p.id, p]));
  }

  getById(id: string): EnchantPattern | undefined {
    return this.patterns.get(id);
  }

  getAll(): readonly EnchantPattern[] {
    return this.allPatterns;
  }

  filterByCategory(category: PatternCategory): readonly EnchantPattern[] {
    return this.allPatterns.filter((p) => p.category === category);
  }

  filterByContext(context: ComponentContext): readonly EnchantPattern[] {
    return this.allPatterns.filter((p) => p.contextRules.includes(context));
  }

  filterByImpact(min: number, max: number): readonly EnchantPattern[] {
    return this.allPatterns.filter((p) => p.impactLevel >= min && p.impactLevel <= max);
  }

  search(query: string): readonly EnchantPattern[] {
    const terms = query.toLowerCase().split(/\s+/);

    return this.allPatterns
      .map((pattern) => ({
        pattern,
        score: this.getSearchScore(pattern, terms),
      }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((r) => r.pattern);
  }

  private getSearchScore(pattern: EnchantPattern, terms: readonly string[]): number {
    let score = 0;
    const name = pattern.name.toLowerCase();
    const desc = pattern.description.toLowerCase();
    const tags = pattern.tags.map((t) => t.toLowerCase());

    for (const term of terms) {
      // Exact name match
      if (name === term) score += 100;
      // Name contains term
      else if (name.includes(term)) score += 50;
      // Tag exact match
      if (tags.includes(term)) score += 40;
      // Tag partial match
      else if (tags.some((t) => t.includes(term))) score += 20;
      // Description contains term
      if (desc.includes(term)) score += 10;
      // Category match
      if (pattern.category === term) score += 30;
    }

    return score;
  }
}

// Build the registry from all pattern modules
export const patternRegistry = new PatternRegistry([
  ...scrollPatterns,
  ...textPatterns,
  ...hoverPatterns,
  ...backgroundPatterns,
  ...microPatterns,
]);
