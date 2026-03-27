export { tilt3dPattern } from './tilt-3d.js';
export { magneticCursorPattern } from './magnetic-cursor.js';
export { spotlightGlowPattern } from './spotlight-glow.js';

import type { EnchantPattern } from '../types.js';
import { tilt3dPattern } from './tilt-3d.js';
import { magneticCursorPattern } from './magnetic-cursor.js';
import { spotlightGlowPattern } from './spotlight-glow.js';

export const hoverPatterns: readonly EnchantPattern[] = [
  tilt3dPattern,
  magneticCursorPattern,
  spotlightGlowPattern,
];
