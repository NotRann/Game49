// ASCII level authoring. rows[] of equal-ish length; every char is looked up in the stage's legend:
//  ' '  void (walls are generated around floors)     '.' ',' ':' ';' '-'  floor tiles from legend {char:[tileset,tile]}
//  '1'..'9' doors   (map.doors[ch] = {id, dir:'h'|'v', key?:'id', power?:true})
//  'A'..'Z' named marks (floor = legend['.'] underneath)   'a'..'z' props (map.props[ch] = {k, s:1|0, under?:char})
import { buildMap } from '../data/m01.js';
export function parseMap(m) {
  const rows = m.rows, h = rows.length, w = Math.max(...rows.map(r => r.length)), floors = [], doors = [], props = [], marks = {}, L = m.legend;
  const base = L['.'];
  const put = (x, y, ch) => { const t = L[ch] || base; floors.push({ x, y, w: 1, h: 1, set: t[0], t: t[1] }); };
  rows.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch === ' ') return;
    if (L[ch]) { put(x, y, ch); return; }
    if (ch >= '1' && ch <= '9') { const d = m.doors[ch], uc = d.under || m.under || '.'; put(x, y, uc); const ut = L[uc] || base; doors.push({ ...d, x, y, set: ut[0], t: ut[1] }); return; }
    if (ch >= 'A' && ch <= 'Z') { put(x, y, m.under || '.'); marks[ch] = { x, y }; return; }
    if (ch >= 'a' && ch <= 'z') { const p = m.props[ch]; if (!p) throw new Error('no prop for ' + ch); put(x, y, p.under || m.under || '.'); props.push({ k: p.k, x, y, s: p.s ? 1 : 0, depth: p.depth }); }
  }));
  const def = { w, h, floors, doors, props, windows: m.windows || [] };
  const map = buildMap(def);
  return { def, map, marks, w, h };
}
// Grid builder: G(w,h).r(x,y,w,h,ch) fills a rectangle, .s(x,y,'A') sets one cell, .m({A:[x,y],...}) sets many; .map(extra) -> map def.
export function G(w, h) {
  const g = Array.from({ length: h }, () => Array(w).fill(' '));
  const api = {
    r(x, y, ww, hh, ch) { for (let j = y; j < y + hh; j++) for (let i = x; i < x + ww; i++) if (g[j] && i >= 0 && i < w) g[j][i] = ch; return api; },
    s(x, y, ch) { if (g[y]) g[y][x] = ch; return api; },
    m(o) { for (const [ch, [x, y]] of Object.entries(o)) api.s(x, y, ch); return api; },
    rows() { return g.map(r => r.join('')); },
    map(kit, extra = {}) { const cnt = {}; for (const r of g) for (const ch of r) if (kit.legend[ch]) cnt[ch] = (cnt[ch] || 0) + 1; const top = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0]; const legend = { ...kit.legend, '.': kit.legend[extra.under || top] || kit.legend['.'] }; if (!extra.under && top && top !== '.') { /* marks and props sit on the dominant floor */ } return { rows: api.rows(), legend: { ...kit.legend }, props: kit.props, doors: extra.doors || {}, under: extra.under || top, windows: extra.windows }; }
  };
  return api;
}
