/* store.js — a save of its own for the window that is measured. The real one is neither read nor written while a test runs, so every test begins alike and no progress is touched */
export function shadow(win, seed = {}) {
  for (const name of ['localStorage', 'sessionStorage']) {
    const M = new Map(name === 'localStorage' ? Object.entries(seed).map(([k, v]) => [k, String(v)]) : []), api = { getItem: (k) => (M.has(String(k)) ? M.get(String(k)) : null), setItem(k, v) { M.set(String(k), String(v)); }, removeItem(k) { M.delete(String(k)); }, clear() { M.clear(); }, key: (i) => [...M.keys()][i] ?? null };
    const P = new Proxy(api, { get: (t, k) => (k === 'length' ? M.size : typeof k === 'symbol' ? undefined : k in t ? t[k] : M.get(k)), set(t, k, v) { M.set(String(k), String(v)); return true; }, has: (t, k) => k in t || M.has(k), deleteProperty(t, k) { M.delete(k); return true; }, ownKeys: () => [...M.keys()], getOwnPropertyDescriptor: (t, k) => (M.has(k) ? { value: M.get(k), writable: true, enumerable: true, configurable: true } : undefined) });
    Object.defineProperty(win, name, { configurable: true, get: () => P });
  }
}
/* the same chance every time: the same bots, weapons and ways as far as the speed of the machine allows */
export const dice = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
