export { viewportRevealPattern } from './viewport-reveal.js';
export { parallaxLayersPattern } from './parallax-layers.js';
export { scrollProgressPattern } from './scroll-progress.js';

import type { EnchantPattern } from '../types.js';
import { viewportRevealPattern } from './viewport-reveal.js';
import { parallaxLayersPattern } from './parallax-layers.js';
import { scrollProgressPattern } from './scroll-progress.js';

export const scrollPatterns: readonly EnchantPattern[] = [
  viewportRevealPattern,
  parallaxLayersPattern,
  scrollProgressPattern,
];
