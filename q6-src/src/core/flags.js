// Persistent campaign flags (stored in Save.d.flags). Names: q6_mNN_* for Mission 01 style missions, q6_chNN_* for later chapters.
// Host fate, archive choice and collectibles are SEPARATE keys and never derive from each other.
import { Save } from './save.js';
const OK = /^q6_(m|ch)\d\d_[a-z0-9_]+$|^q6_(host_fate|archive_choice)$/;
export const Flags = {
  valid: (n) => OK.test(n),
  set(n, v = true) { if (!OK.test(n)) { console.warn('[Q6] rejected flag name', n); return false; } Save.d.flags[n] = v; Save.commit(); return true; },
  get: (n, d = false) => (n in Save.d.flags ? Save.d.flags[n] : d),
  has: (n) => !!Save.d.flags[n]
};
