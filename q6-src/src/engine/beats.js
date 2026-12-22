// Reusable level scaffolding for missions 06–15. Every room opens onto a spine corridor through a door, so every mark is reachable by construction.
//   hub({ top:[floor,...], bottom:[floor,...], locks:{roomIndex:{key,msg}}, w })  -> { map, DOORS }
//   Room marks: A–D top centres, E–H bottom centres, I–L top second spots, M–P bottom second spots. Corridor: S (left), T (middle), X (right).
//   Room index: 0–3 top, 4–7 bottom. Door ids: d0..d7.
import { G } from './ascii.js';
export function hub({ top = ['.', '.', '.', '.'], bottom = ['.', '.', '.', '.'], locks = {}, corridor = ',', props = [], open = [] } = {}) {
  const n = Math.max(top.length, bottom.length), W = 4 + 10 * n, H = 23, g = G(W, H), M = { S: [3, 11], T: [Math.floor(W / 2), 11], X: [W - 4, 11] };
  g.r(2, 10, W - 4, 3, corridor); const DOORS = {};
  const room = (i, fl, x0, y0, rh, doorY, cy, mk, mk2) => {
    g.r(x0, y0, 8, rh, fl); const cx = x0 + 4; M[mk] = [cx, cy]; M[mk2] = [x0 + 6, cy + (i < 4 ? 1 : -1)];
    g.s(x0, y0, 'c').s(x0 + 1, y0, 'd'); if (i >= 4) { g.s(x0, y0, 'k'); }   // props in the far corner only, never on a mark
    const dg = String(i + 1); g.s(cx, doorY, dg); DOORS[dg] = { id: 'd' + i, dir: 'h', ...(locks[i] || {}) };
  };
  top.forEach((f, i) => room(i, f, 2 + 10 * i, 3, 6, 9, 6, 'ABCD'[i], 'IJKL'[i])); bottom.forEach((f, i) => room(i + 4, f, 2 + 10 * i, 14, 7, 13, 17, 'EFGH'[i], 'MNOP'[i]));
  for (const [x, y, ch] of props) g.s(x, y, ch);
  g.m(M); return { g, DOORS, W, H, marks: M };
}
// Small single room (apartment-like or exterior).  marks: S start, A..: others via `m`.
export const room = (w, h, fl = '.', m = {}) => G(w, h).r(2, 2, w - 4, h - 4, fl).m({ S: [Math.floor(w / 2), h - 4], ...m });
// Evidence objects: [id, mark, label, title, body, flag, opts?]
export function evidence(c, F, list, after) {
  for (const [id, at, label, title, body, flag, o = {}] of list) c.obj({ id, at: typeof at === 'function' ? at(c) : at, label, optional: o.optional !== false, once: true, when: o.when, async run(c) { await c.doc(id, title, body, flag ? (flag.startsWith('q6_') ? flag : F(flag)) : null, { kind: o.kind }); c.award('evidence', o.pts || 35); after?.(id, c); } });
}
// A branching decision: opts [{t, flag?, say?:[lines], v}]; stores first choice in `key` (first-write-wins), returns the chosen index.
export async function decision(c, key, prompt, opts, who = '') {
  if (prompt) await c.say([{ who, text: prompt }]); const i = await c.ask(opts.map((o) => o.t)); const o = opts[i];
  c.decide(key, o.v ?? String(i)); if (o.flag) c.flag(o.flag, true); if (o.say) await c.say(o.say); return i;
}
// Phone call opening on a ringing phone at `at`.
export function phoneOpen(c, at, lines, then) { c.obj({ id: 'phone', at, label: 'ANSWER', sprite: 'phone_ring', once: true, async run(c) { await c.say(lines); then?.(c); } }); }
// Enemy wave spawner: specs [{kind,wpn,hp,at}] around marks; returns the enemies.
export const wave = (c, specs, tag = 'w') => specs.map((s, i) => c.enemy({ id: `${tag}${i}`, alerted: true, ...s }));
export const allDown = (c, ids) => c.enemies.filter((e) => !ids || ids.includes(e.def.id)).every((e) => e.down);
// Position offset from a mark, in tiles (rooms are 8 wide: stay within ±3 horizontally, ±2 vertically).
export const off = (c, m, dx = 0, dy = 0) => { const p = c.at(m); return { x: p.x + dx * 16, y: p.y + dy * 16 }; };
