// Q6 save system. Own key, own schema, never touches other modes' keys.
// Reads (never writes) 'g49_q5' only to know whether Q5 was finished — used for tiny, optional easter eggs later.
const KEY = 'g49_q6';
const VERSION = 1;
const blank = () => ({
  v: VERSION, created: Date.now(), updated: Date.now(),
  progress: { missions: {}, act: 1, unlocked: ['m01'] },   // missions[id] = {done,score,rank,best,collect:[]}
  tapes: [],            // collected cassette ids
  secrets: [],          // discovered secret ids
  flags: {},            // narrative flags / decisions
  endings: [],          // endings reached (history)
  ending: null,         // the Q6 ending the player CHOSE to finish with (kept independent of menu state)
  part2: { done: false },   // Part II completion, independent of Part I
  archive: {},          // evidence documents found across missions: id -> {t, m}
  decisions: {},        // first-write-wins record of narrative decisions (replays never overwrite)
  menuSeen: 0,          // highest menu state whose transition has been shown (0 original, 1 part II unlocked, 2 final)
  settings: { music: 0.7, sfx: 0.9, shake: true, scanlines: true, aimAssist: true, stickSide: 'left', lang: 'th' },
  apartment: { stage: 0 }
});
let data = null;
const merge = (base, src) => {
  if (!src || typeof src !== 'object') return base;
  if (!Array.isArray(base) && Object.keys(base).length === 0) return { ...src };   // free-form maps (flags, progress.missions): keep every saved key
  for (const k of Object.keys(base)) {
    if (!(k in src)) continue;
    const b = base[k], s = src[k];
    base[k] = (b && typeof b === 'object' && !Array.isArray(b)) ? merge(b, s) : (Array.isArray(b) ? (Array.isArray(s) ? s : b) : s);
  }
  return base;
};
const migrate = (raw) => { raw.v = VERSION; return raw; };   // future: step v1→v2 here, never delete fields
export const Save = {
  key: KEY,
  load() {
    try {
      const s = localStorage.getItem(KEY);
      data = s ? merge(blank(), migrate(JSON.parse(s))) : blank();
    } catch (e) { console.warn('[Q6] save unreadable, using a fresh one in memory', e); data = blank(); this.broken = true; }
    return data;
  },
  get d() { return data || this.load(); },
  commit() {
    try { data.updated = Date.now(); localStorage.setItem(KEY, JSON.stringify(data)); return true; }
    catch (e) { console.warn('[Q6] save failed', e); return false; }
  },
  hasProgress() { const d = this.d; return Object.keys(d.progress.missions).length > 0 || d.tapes.length > 0; },
  reset() { data = blank(); return this.commit(); },
  q5Finished() { try { const q = JSON.parse(localStorage.getItem('g49_q5') || '{}'); return !!q.end; } catch (e) { return false; } }
};
