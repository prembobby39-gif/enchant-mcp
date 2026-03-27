/**
 * browse_patterns tool — Search and browse the animation pattern library.
 */

import { patternRegistry } from '../patterns/registry.js';
import { createTextResponse, type ToolResult } from '../utils/responses.js';
import type { PatternCategory, ComponentContext, EnchantPattern } from '../patterns/types.js';

interface BrowseInput {
  query?: string;
  category?: PatternCategory;
  context?: ComponentContext;
  impactLevel?: number;
  limit?: number;
}

function formatPattern(pattern: EnchantPattern, index: number): string {
  const stars = '★'.repeat(pattern.impactLevel) + '☆'.repeat(5 - pattern.impactLevel);
  const deps = pattern.dependencies.length > 0
    ? pattern.dependencies.map((d) => d.name).join(', ')
    : 'none (CSS only)';

  return [
    `### ${index + 1}. ${pattern.name}`,
    `   ID: \`${pattern.id}\``,
    `   Category: ${pattern.category} | Impact: ${stars}`,
    `   ${pattern.description}`,
    `   Dependencies: ${deps}`,
    `   Best for: ${pattern.contextRules.join(', ')}`,
    `   Mode: ${pattern.usage.wrapperMode}`,
    '',
  ].join('\n');
}

export async function handleBrowse(input: BrowseInput): Promise<ToolResult> {
  const limit = input.limit ?? 20;
  let patterns: readonly EnchantPattern[];

  if (input.query) {
    patterns = patternRegistry.search(input.query);
  } else {
    patterns = patternRegistry.getAll();
  }

  // Apply filters
  if (input.category) {
    patterns = patterns.filter((p) => p.category === input.category);
  }
  if (input.context) {
    patterns = patterns.filter((p) => p.contextRules.includes(input.context!));
  }
  if (input.impactLevel) {
    patterns = patterns.filter((p) => p.impactLevel >= input.impactLevel!);
  }

  // Limit results
  const limited = patterns.slice(0, limit);

  // Format output
  const header = [
    `# Enchant Pattern Library`,
    ``,
    `Showing ${limited.length} of ${patterns.length} patterns`,
    `Total patterns available: ${patternRegistry.getAll().length}`,
    ``,
  ].join('\n');

  const formatted = limited.map((p, i) => formatPattern(p, i)).join('\n');

  return createTextResponse(header + formatted);
}
