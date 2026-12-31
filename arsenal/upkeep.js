/* upkeep.js — how worn the weapons of this player are. Kept on this device in the options of ARENA FPS (wr9), counted from rounds really fired in matches.
   Only matches against computer players feel it, and only a few percent: online everybody's weapons count as being in order, because a phone could claim anything about its own.
   No chore: by itself every weapon is looked after between matches so far that nothing is ever lost (auto). Whoever does it by hand gets it freshly set up for a while. Nothing here unlocks, costs or takes away anything.
   c: { opt, save, W, I: () => inner.js, inner(id): how the weapon works } */
export function createUpkeep(c) {
  const S = () => { const o = c.opt(); return o.wr9 && typeof o.wr9 === 'object' && !Array.isArray(o.wr9) ? o.wr9 : (o.wr9 = {}); }, num = (v, a, b) => (Number.isFinite(+v) ? Math.max(a, Math.min(b, +v)) : a), I = () => c.I(), MI = new Map(), info = (id) => { let q = MI.get(id); if (q === undefined) MI.set(id, q = c.inner(id)); return q; };
  const auto = () => c.opt().wrA !== 0, row = (id) => { const s = S()[id], q = info(id); if (!q) return null; const g = {}; for (const k of q.G) g[k] = num(s && s.g && s.g[k], 0, 1); return { g, n: num(s && s.n, 0, 1e9), f: num(s && s.f, 0, 1e4), info: q }; };
  const put = (id, r) => { const g = {}; for (const k in r.g) if (r.g[k] > .0005) g[k] = Math.round(r.g[k] * 1e4) / 1e4; S()[id] = { g, n: Math.round(r.n), f: Math.round(r.f) }; };
  const need = (id) => { const r = row(id); return r ? Object.keys(r.g).filter((k) => r.g[k] >= I().RAG) : []; };
  return { row, need, auto, setAuto(v) { c.opt().wrA = v ? 1 : 0; c.save(); },
    /* rounds: { id: how many }, f(id): how fast this build wears, percent. After a match */ fired(rounds, f = () => 0) { const out = []; for (const id in rounds) { const n = num(rounds[id], 0, 5000), r = n && row(id); if (!r) continue; for (const k in r.g) r.g[k] = Math.min(1, r.g[k] + I().wearBy(c.W(id), k, n, f(id))); r.n += n; r.f = Math.max(0, r.f - n); if (auto()) { for (const k in r.g) if (r.g[k] >= I().RAG - .05) r.g[k] = .3; } put(id, r); if (Object.values(r.g).some((v) => v >= I().RAG)) out.push(id); } return out; },
    /* g: one group, or nothing for all of it. All by hand: freshly set up for a while */ serve(id, g) { const r = row(id); if (!r) return false; for (const k in r.g) if (!g || k === g) r.g[k] = 0; if (Object.values(r.g).every((v) => v < .001)) r.f = I().FRESH; put(id, r); c.save(); return true; },
    /* what a match against computer players is told: names of worn groups, 'new' when freshly set up, '' */ line(id) { const r = row(id); if (!r) return ''; const L = Object.keys(r.g).filter((k) => r.g[k] >= I().RAG); if (r.f > 0 && !L.length) L.push('new'); return L.join(','); } };
}
