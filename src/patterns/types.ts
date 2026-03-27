/**
 * Core type definitions for the Enchant MCP pattern system.
 * Every module in the project depends on these types.
 */

// ─── Pattern Categories ─────────────────────────────────────────────────────

export type PatternCategory =
  | 'scroll'
  | 'text'
  | 'hover'
  | 'background'
  | 'threed'
  | 'transition'
  | 'micro';

// ─── UI Component Contexts ──────────────────────────────────────────────────

export type ComponentContext =
  | 'hero'
  | 'nav'
  | 'card'
  | 'cta'
  | 'footer'
  | 'heading'
  | 'list'
  | 'image'
  | 'section'
  | 'pricing'
  | 'features'
  | 'testimonials'
  | 'form'
  | 'stats';

// ─── Pattern Definition ─────────────────────────────────────────────────────

export interface PackageDependency {
  readonly name: string;
  readonly version: string;
  readonly importStatement: string;
}

export interface PatternCode {
  readonly component: string;
  readonly styles?: string;
  readonly helpers?: string;
}

export interface PatternUsage {
  readonly wrapperMode: 'wrap' | 'replace' | 'inject' | 'sibling';
  readonly instructions: string;
  readonly example: string;
}

export interface EnchantPattern {
  readonly id: string;
  readonly name: string;
  readonly category: PatternCategory;
  readonly tags: readonly string[];
  readonly description: string;
  readonly impactLevel: 1 | 2 | 3 | 4 | 5;
  readonly dependencies: readonly PackageDependency[];
  readonly contextRules: readonly ComponentContext[];
  readonly framework: 'react' | 'css' | 'both';
  readonly code: PatternCode;
  readonly usage: PatternUsage;
}

// ─── Page Analysis Types ─────────────────────────────────────────────────────

export interface BoundingBox {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export interface RawElement {
  readonly tagName: string;
  readonly id: string;
  readonly className: string;
  readonly selector: string;
  readonly boundingBox: BoundingBox;
  readonly childCount: number;
  readonly textSnippet: string;
  readonly attributes: Record<string, string>;
}

export interface DetectedComponent {
  readonly type: ComponentContext;
  readonly selector: string;
  readonly tag: string;
  readonly classes: readonly string[];
  readonly textContent: string;
  readonly boundingBox: BoundingBox;
  readonly childCount: number;
  readonly confidence: number;
}

export interface PageScanResult {
  readonly screenshot: string;
  readonly elements: readonly RawElement[];
  readonly url: string;
}

// ─── Enhancement Proposal Types ──────────────────────────────────────────────

export interface PatternMatch {
  readonly pattern: EnchantPattern;
  readonly score: number;
  readonly reason: string;
}

export interface EnhancementProposal {
  readonly component: DetectedComponent;
  readonly patterns: readonly PatternMatch[];
}

// ─── Code Change Types ───────────────────────────────────────────────────────

export interface CodeChange {
  readonly filePath: string;
  readonly changeType: 'edit' | 'create' | 'append';
  readonly description: string;
  readonly content: string;
  readonly imports?: readonly string[];
  readonly dependencies?: readonly PackageDependency[];
}

export interface EnchantResult {
  readonly changes: readonly CodeChange[];
  readonly installCommand: string;
  readonly summary: string;
}
