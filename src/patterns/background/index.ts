export { auroraPattern } from './aurora.js';
export { particlesPattern } from './particles.js';
export { animatedGradientPattern } from './animated-gradient.js';
export { meteorsPattern } from './meteors.js';

import type { EnchantPattern } from '../types.js';
import { auroraPattern } from './aurora.js';
import { particlesPattern } from './particles.js';
import { animatedGradientPattern } from './animated-gradient.js';
import { meteorsPattern } from './meteors.js';

export const backgroundPatterns: readonly EnchantPattern[] = [
  auroraPattern,
  particlesPattern,
  animatedGradientPattern,
  meteorsPattern,
];
