export { characterRevealPattern } from './character-reveal.js';
export { blurFadePattern } from './blur-fade.js';
export { gradientTextPattern } from './gradient-text.js';
export { typewriterPattern } from './typewriter.js';
export { morphingTextPattern } from './morphing-text.js';

import type { EnchantPattern } from '../types.js';
import { characterRevealPattern } from './character-reveal.js';
import { blurFadePattern } from './blur-fade.js';
import { gradientTextPattern } from './gradient-text.js';
import { typewriterPattern } from './typewriter.js';
import { morphingTextPattern } from './morphing-text.js';

export const textPatterns: readonly EnchantPattern[] = [
  characterRevealPattern,
  blurFadePattern,
  gradientTextPattern,
  typewriterPattern,
  morphingTextPattern,
];
