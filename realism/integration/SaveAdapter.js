/* SaveAdapter — reads/writes the SAME localStorage keys the legacy runtime uses. No key is renamed, nothing is deleted or reset.
 *   rlmPerks : JSON array of 3 perk keys     rlm_hud : {s,o}    rlm_kb : key bindings    (opx.js / brx.js keep their own progression keys)
 * Writes are validated first; unreadable data is left untouched and defaults are used in memory only. */
const KEYS = { perks: 'rlmPerks', hud: 'rlm_hud', kb: 'rlm_kb' };
const get = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (_) { return null; } };
export const SaveAdapter = {
  KEYS,
  perks(table) {
    const v = get(KEYS.perks);
    if (Array.isArray(v) && v.length === 3 && v.every((k, i) => table[i].some((p) => p[0] === k))) return v.slice();
    return null;                       // caller picks in-memory defaults; stored value (if any) is NOT overwritten
  },
  savePerks(picks, table) {
    if (!Array.isArray(picks) || picks.length !== 3 || !picks.every((k, i) => table[i].some((p) => p[0] === k))) return false;
    try { localStorage.setItem(KEYS.perks, JSON.stringify(picks)); return true; } catch (_) { return false; }
  },
  hud() { return Object.assign({ s: 1, o: 1 }, get(KEYS.hud) || {}); },
  keybinds() { return get(KEYS.kb); },
};
