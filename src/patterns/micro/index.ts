export { buttonPressPattern } from './button-press.js';
export { staggeredListPattern } from './staggered-list.js';
export { numberTickerPattern } from './number-ticker.js';

import type { EnchantPattern } from '../types.js';
import { buttonPressPattern } from './button-press.js';
import { staggeredListPattern } from './staggered-list.js';
import { numberTickerPattern } from './number-ticker.js';

export const microPatterns: readonly EnchantPattern[] = [
  buttonPressPattern,
  staggeredListPattern,
  numberTickerPattern,
];
