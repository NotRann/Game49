/* arsenal_merge.js — one real firearm, one entry. The old list came from eight other games, and a firearm that was in three of them stood here three times: same model, same mechanism, other numbers.
   Loaded after legacy_data.js and before opx.js. REALISM does not load this file: there the list is as it was, and every weapon that stays here exists there as well.
   D.GONE = { entry that went: the one that stays }. What a player had with the old entry goes over when the page loads (below): what is equipped, parts, finishes, kills, named builds. The save as it was stays once in localStorage under `a49gunsBefore`. Report: ARSENAL_AUDIT.md */
(function () {
  const D = window.OPX_DATA; if (!D || !D.WP || D.GONE) return;
  const G = D.GONE = {
    'ar|AN-94 (MWIII)': 'ar|AN-94 (MW19)', 'ar|SIG MCX (MWII)': 'ar|SIG MCX (BO7)', 'ar|SIG MCX (MW19)': 'ar|SIG MCX (BO7)', 'ar|FN SCAR-H': 'br|FN SCAR-H', 'mk|M14': 'br|M14',
    'smg|Bizon (BOCW)': 'smg|Bizon (MWII)', 'smg|Bizon (MW19)': 'smg|Bizon (MWII)', 'smg|Vector (MW19)': 'smg|Vector (MWII)', 'smg|IMI Uzi (MWIII)': 'smg|IMI Uzi (MW19)', 'smg|HK MP5 (MWII)': 'smg|HK MP5A3', 'smg|AKS-74U': 'ar|AKS-74U',
    'smg|CZ EVO 3 (MW19)': 'smg|CZ EVO 3 (MWIII)', 'smg|CZ EVO 3': 'smg|CZ EVO 3 (MWIII)', 'smg|HK MP7 (MW19)': 'smg|HK MP7 (MWII)', 'smg|FN P90 (MW19)': 'smg|FN P90 (MWII)', 'lmg|HK MG36 (MW19)': 'lmg|HK MG36 (MWIII)', 'mk|KAC SR-25 (MWII)': 'mk|KAC SR-25 (BO6)',
    'sn|AI AX50 (MWII)': 'sn|AI AX50 (MWIII)', 'sn|AI AX50 (MW19)': 'sn|AI AX50 (MWIII)', 'sn|Dragunov (BO6)': 'sn|Dragunov (MW19)', 'sg|Citori 725 (MW19)': 'sg|Citori 725 (MWII)', 'sg|SPAS-12 (MWIII)': 'sg|SPAS-12 (BOCW)',
    'hg|Beretta 93R (MW19)': 'hg|Beretta 93R (BOCW)', 'hg|Makarov PM (BO6)': 'hg|Makarov PM (MW19)', 'hg|Python (BOCW)': 'hg|Python (MW19)', 'hg|Deagle (MWII)': 'hg|Deagle (MW19)', 'hg|Glock 21 (MW19)': 'hg|Glock 21 (MWIII)' };
  const key = (w) => w[2] + '|' + w[0], by = new Map(D.WP.map((w) => [key(w), w]));
  for (const a in G) { const o = by.get(a), n = by.get(G[a]); if (!o || !n) { delete G[a]; continue; } /* whoever had the one has the other */ n[9] = Math.min(n[9], o[9]); /* found under its old name too */ (D.ALSO = D.ALSO || {})[G[a]] = [...(D.ALSO[G[a]] || []), o[10]].filter(Boolean); }
  for (let i = D.WP.length - 1; i >= 0; i--) if (G[key(D.WP[i])]) D.WP.splice(i, 1);
  D.WREN = D.WREN || {}; for (const k in D.WREN) if (G[D.WREN[k]]) D.WREN[k] = G[D.WREN[k]]; Object.assign(D.WREN, G);
  const to = (id) => G[id] || id, one = (L) => [...new Set(L.map(to))];
  for (const k in D.CV || {}) { if (G[k]) delete D.CV[k]; else if (D.CV[k].base) D.CV[k].base = to(D.CV[k].base); } for (const P of D.PLAT || []) { P[1] = to(P[1]); for (const q of ['A', 'B', 'C']) if (P[2] && Array.isArray(P[2][q])) P[2][q] = one(P[2][q]).filter((k) => q !== 'A' || k !== P[1]); }
  /* listed with the wrong mechanism: what it does is decided by balance.js and bolt.js, this is the line the player reads */ const SUB = { 'mk|Dragunov': 'se', 'sg|Mossberg 590M': 'pu', 'sg|DP-12': 'pu', 'sg|Saiga-12': 'au', 'sg|Vepr-12': 'au' }; for (const w of D.WP) if (SUB[key(w)]) w[3] = SUB[key(w)];
  /* what a weapon is called. The entry itself is the name in every save and stays; the other game in brackets is nothing anybody needs to read once there is only one */
  const NM = D.NAMES = { 'hg|Mauser C96': 'Mauser M712', 'mk|Dragunov': 'Dragunov SVDS', 'sn|Dragunov (MW19)': 'Dragunov SVD', 'smg|Steyr AUG A3': 'Steyr AUG Para', 'hg|IWI Uzi Pro': 'IWI Uzi Pro Pistol', 'smg|HK MP5 (BO6)': 'HK MP5A2' }; D.nmOf = (id) => NM[id] || String(id || '').replace(/^[^|]*\|/, '').replace(/ \((MW19|MWII|MWIII|BO6|BO7|BOCW)\)$/, '');

  /* ---------- saves ---------- */
  let LS; try { LS = window.localStorage; if (!LS) return; } catch (e) { return; }
  const obj = (v) => !!v && typeof v === 'object', re = new RegExp('(' + Object.keys(G).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).sort((a, b) => b.length - a.length).join('|') + ')(?=$|@)'), low = (id) => id.replace(re, (k) => G[k]);
  /* two entries become one. Counters add up; of two settings the one of the weapon that stays is kept, and the other goes into the named builds */
  const add = (a, b) => { const o = { ...a }; for (const k in b) o[k] = typeof b[k] === 'number' && typeof o[k] === 'number' ? o[k] + b[k] : obj(b[k]) && obj(o[k]) ? add(o[k], b[k]) : k === 'g' && o[k] && b[k] ? [...new Set((o[k] + ',' + b[k]).split(','))].join(',') : k in o ? o[k] : b[k]; return o; };
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b), none = (v) => v == null || v === '' || obj(v) && !Object.keys(v).length;
  function walk(v, path, lost) {
    if (typeof v === 'string') return low(v); if (!obj(v)) return v; if (Array.isArray(v)) { const L = v.map((q, i) => walk(q, path.concat(i), lost)); /* lists of names (favourites, last used) hold each once */ return L.every((q) => typeof q === 'string') && !same(L, v) ? [...new Set(L)] : L; }
    const o = {}, K = Object.keys(v), later = []; for (const k of K) { const n = low(k); if (n !== k) { later.push([k, n]); continue; } o[k] = walk(v[k], path.concat(k), lost); }
    for (const [k, n] of later) { const q = walk(v[k], path.concat(n), lost), w = path[path.length - 1]; if (none(o[n])) { o[n] = q; continue; } if (none(q) || same(o[n], q)) continue; if (w === 'ws') o[n] = add(o[n], q); else if (path[0] === 'g49gs') o[n] = Array.isArray(o[n]) && Array.isArray(q) ? o[n].concat(q.map((b) => (obj(b) ? { ...b, w: n } : b))) : o[n]; else if (w === 'best' && typeof q === 'number' && typeof o[n] === 'number') o[n] = Math.max(o[n], q); else lost.push({ path: path.join('.'), from: k, id: n, v: q }); } return o; }
  function run() {
    const KEYS = []; for (let i = 0; i < LS.length; i++) { const k = LS.key(i); if (/^(pcm(Arena|Gs|Range|Camo|ArsLast)|g49gs|g49ops)/.test(k) && k !== 'a49gunsBefore') KEYS.push(k); }
    const out = {}, was = {}, lost = []; for (const k of KEYS) { const s = LS.getItem(k); if (!s || !Object.keys(G).some((g) => s.includes(g))) continue; let v; try { v = JSON.parse(s); } catch (e) { v = s; } const n = walk(v, [k], lost), t = typeof n === 'string' && v === s ? n : JSON.stringify(n); if (t !== s) { out[k] = t; was[k] = s; } } if (!Object.keys(out).length) return null;
    /* parts that had no place: a named build of the weapon that stays */
    const L = lost.filter((q) => /(^|\.)wa$/.test(q.path) && obj(q.v)); if (L.length) { let b; try { b = JSON.parse(out.g49gs || LS.getItem('g49gs') || 'null'); } catch (e) { b = null; } if (!b || !obj(b.w)) b = { v: 1, w: {} }; let n = 0; for (const q of L) { const att = {}; for (const s in q.v) { const a = D.A && D.A[s] && D.A[s][q.v[s]]; if (a) att[s] = a[0]; } const M = b.w[q.id] = Array.isArray(b.w[q.id]) ? b.w[q.id] : []; if (!Object.keys(att).length || M.some((e) => same(e.att, att))) continue; const t = Date.now(); M.push({ id: 'b' + t.toString(36) + 'm' + n++, w: q.id, name: ('จาก ' + q.from.split('|')[1]).slice(0, 28), att, tune: {}, at: t, mt: t }); } if (n) { if (!('g49gs' in was)) was.g49gs = LS.getItem('g49gs'); out.g49gs = JSON.stringify(b); } }
    /* all of it or nothing */ const done = []; try { if (!LS.getItem('a49gunsBefore')) LS.setItem('a49gunsBefore', JSON.stringify({ at: Date.now(), was })); } catch (e) { /* no room for the copy: the cloud and the steps below still hold */ } try { for (const k in out) { done.push(k); LS.setItem(k, out[k]); } } catch (e) { for (const k of done) { try { was[k] == null ? LS.removeItem(k) : LS.setItem(k, was[k]); } catch (x) { /* as it was */ } } return null; } return { keys: Object.keys(out), lost };
  }
  try { D.MERGED = run(); } catch (e) { D.MERGED = null; console.warn('arsenal merge', e); } D.mergeSaves = run;
})();
