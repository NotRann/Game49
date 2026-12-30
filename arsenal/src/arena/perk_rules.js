/* perk_rules.js — what the equipment does that is more than a factor: who is hidden from which machine, false reports, hazards near by, taking over enemy equipment, footprints, ammunition from the fallen. Numbers: perks.js. No page, no pictures.
   Everything goes through the lists that exist already (M.pr, M.zones, M.ents, M.drops, the reports of the radar); nothing is kept twice.
   The match decides: what a page or another player asks for is looked at here again (setPerks, hack), so a remote player could be let in without trusting him. There is no such player yet. */
import { NONE, TUNE_P as Z, HACK, allowed, compile, clean } from './perks.js';
const hyp = Math.hypot;
/* cartridges that go together: what is taken from a fallen enemy fits any gun of the same group */
export const AMMO_GROUP = { hg: 'p', smg: 'p', ar: 'r', br: 'r', mk: 'r', sn: 'r', lmg: 'r', sg: 's' };
export const groupOf = (id) => AMMO_GROUP[String(id || '').split('|')[0]] || '';
export function perksFor(M) {
  const ok = M.perksOk = allowed(M.mode); let some = false;
  /* now: 1 at once (he has just started, or the match has not begun); else from his next start on. Returns what he really has or will have */
  M.setPerks = (b, sel, now) => { const s = ok ? clean(sel) : clean(null); if (now || b.dead > 0 && !b.k && !b.d) { b.pk = compile(s); some = M.P.some((q) => q.pk.on); if (M.prints) for (const p of M.P) p.ftx = null; } else b.pkN = s; return s; };
  const list = () => M.P || [];
  /* ---------- hidden ---------- */
  /* Ghost: on the move, from what sweeps and what lies on the ground. Not from the high watch, the scan of a whole base, a snapshot, eyes or cameras */
  M.unseen = (b) => b.pk.ghost === 1 && b.ghT >= Z.ghost.after;
  /* Cold-Blooded: from everything that aims by itself, except close by or just after his own shot */
  M.coldTo = (b, d) => b.pk.cold === 1 && d > Z.cold.near && M.t - (b.shotAt == null ? -9 : b.shotAt) > Z.cold.shot;
  /* Signal Interference: he, or a friend of his near him */
  M.fogged = (b) => { if (!some) return false; if (b.pk.si) return true; for (const q of M.P) if (q.pk.si && q !== b && !(q.dead > 0) && !M.foe(b, q) && hyp(q.x - b.x, q.z - b.z) < Z.si.r) return true; return false; };
  /* ---------- after an elimination ---------- */
  M.pkKill = (a, b) => { if (!some) return; if (a.pk.qr) { a.en = 1; a.enX = 0; a.enW = 0; a.qr = 1; M.say('perk', { i: a.i, w: 'quick' }); }
    /* the pouch lies where he fell, once for each fall, and only while somebody can use it. It holds what his own guns took */
    if (!M.endless && M.P.some((q) => q.pk.scav && M.foe(q, b))) { const g = new Set(); for (const id of [b.gun, b.bot ? M.o.botSide : M.o.guns.s]) { const k = groupOf(id); if (k) g.add(k); } if (g.size) { const d = M.put({ k: 'pouch', id: 'pouch', n: 1, g: [...g] }, b, { force: 1, dead: 1, v: .4 }); if (d) d.T = Z.scav.life; } } };
  const pouches = () => { for (const d of M.drops) { if (d.k !== 'pouch' || d.gone || d.t < .35) continue; for (const b of M.P) { if (!b.pk.scav || b.dead > 0 || b.dummy || d.from === b.i || !M.P[d.from] || !M.foe(b, M.P[d.from]) || hyp(d.x - b.x, d.z - b.z) > Z.scav.r || Math.abs(d.y - b.y) > 1.5) continue; const n = b.me ? (M.o.resupply ? M.o.resupply((id) => d.g.includes(groupOf(id))) : 0) : supply(b, d.g); if (n) { d.gone = 1; M.say('got', { i: b.i, w: 'ammo', id: 'pouch', n }); break; } } } },
    supply = (b, g) => { let n = 0; if (b.inv) for (const c of ['p', 's']) { const q = b.inv[c]; if (!q || !g.includes(groupOf(q.id))) continue; if (q.hand) { const m = Math.min(q.slots - q.res, Math.ceil(q.slots / 3)); if (m > 0) { q.res += m; n += m; } } else if (q.mags.length < q.slots) { q.mags.push(q.cap); n += q.cap; } } return n; };
  /* ---------- EOD ---------- explosives of the other side near by, the nearest first: [metres, direction]. The thing itself, never who threw it. Fills out, makes nothing new */
  M.hazards = (b, out) => { let n = 0; const R = Z.eod.r, add = (x, y, z, k) => { const d = hyp(x - b.x, z - b.z, y - b.y); if (d > R) return; let i = Math.min(n, Z.eod.n - 1); if (n >= Z.eod.n && out[i].d <= d) return; if (n < Z.eod.n) n++; const q = out[i] || (out[i] = {}); q.d = d; q.a = Math.atan2(z - b.z, x - b.x); q.k = k; while (i > 0 && out[i - 1].d > out[i].d) { const t = out[i]; out[i] = out[i - 1]; out[--i] = t; } }; if (b.pk.eod && !(b.dead > 0)) { for (const p of M.pr) if (!p.gone && (p.S.dmg > 0 || p.S.dps > 0) && !p.S.blade && !p.S.gun && p.a !== b.i && M.harms(M.P[p.a], b)) add(p.x, p.y, p.z, p.k); for (const z of M.zones) if ((z.k === 'fire' || z.k === 'burn') && z.t < z.T && M.harms(M.P[z.a], b)) add(z.x, z.y, z.z, z.k); } return n; };
  /* ---------- Engineer ---------- */
  const mine = (b, q) => (q.side ? q.side === M.sideOf(b) : !M.foe(b, M.P[q.a])), stands = (q) => (q.side ? !q.dead && q.hp > 0 : q.T != null ? q.t < q.T : !!q.lie && !q.gone && q.boom == null && q.pop == null);
  M.hackTime = (q) => HACK[q.k] || 0; const each = (f) => { for (const p of M.pr) if (p.S.keep && HACK[p.k]) f(p); for (const z of M.zones) if (HACK[z.k]) f(z); if (M.ents) for (const e of M.ents) if (HACK[e.k]) f(e); };
  /* enemy equipment he can tell, up to n of it, nearest first */
  M.enemyGear = (b, out) => { out.length = 0; if (!b.pk.eng || b.dead > 0) return out; each((q) => { if (stands(q) && !mine(b, q) && hyp(q.x - b.x, q.y - b.y, q.z - b.z) < Z.eng.see) out.push(q); }); return out; };
  const seesIt = (b, q) => { const e = M.eyeOf(b), n = q.n && typeof q.n === 'object' ? q.n : null; return M.w.sees(e, [q.x + (n ? n[0] * .15 : 0), q.y + (n ? n[1] * .15 : 0) + .25, q.z + (n ? n[2] * .15 : 0)]); };
  /* the one he could begin with: in reach, in sight, in front of him, nobody else at it */
  M.hackOf = (b, far = Z.eng.reach) => { if (!b.pk.eng || b.dead > 0 || b.ctl || b.tr || M.over || M.cd > 0) return null; let r = null, bd = 1e9; each((q) => { if (!stands(q) || mine(b, q) || q.hk && q.hk !== b.i + 1) return; const x = q.x - b.x, z = q.z - b.z, d = hyp(x, q.y - b.y - .6, z); if (d > far || (x * Math.cos(b.yaw) + z * Math.sin(b.yaw)) / (hyp(x, z) || 1) < .35 && hyp(x, z) > .8 || d >= bd || !seesIt(b, q)) return; bd = d; r = q; }); return r; };
  const stop = (b, why) => { const q = b.hkQ; b.hkQ = null; b.hkT = 0; if (q && q.hk === b.i + 1) q.hk = 0; if (why) M.say('hackno', { i: b.i, why }); };
  /* from now on it belongs to him: whom it knows as a friend, who is asked for the points, whom it warns. Nothing on it is refilled */
  const take = (b, q) => { const was = M.P[q.a]; q.a = b.i; q.team = b.team; if (q.side) { q.side = M.sideOf(b); q.tg = -1; q.see = 0; q.bu = 0; } if (q.arm != null) q.arm = 0; q.tk = null; q.tg = -1; q.hk = 0; const first = !q.hkd; q.hkd = 1; if (first) { b.score += Z.eng.pts; b.hacks = (b.hacks || 0) + 1; } M.say('hacked', { i: b.i, was: was ? was.i : -1, g: q.k, p: [q.x, q.y, q.z], pts: first ? Z.eng.pts : 0 }); };
  const hack = (b, dt) => { const q = b.hkQ; if (!q) { if (!b.use || b.hkW) { if (!b.use) b.hkW = 0; return; } const n = M.canUse && M.sd && M.canUse(b) || M.crateOf && M.sk && M.crateOf(b) ? null : M.hackOf(b); if (!n) return; b.hkQ = n; b.hkT = 0; n.hk = b.i + 1; M.say('hack', { i: b.i, g: n.k, s: HACK[n.k], p: [n.x, n.y, n.z] }); return; } if (!b.use) return stop(b); if (b.stun > .4 || b.emp > 0 || !stands(q) || mine(b, q)) { b.hkW = 1; return stop(b, 'gone'); } if (hyp(q.x - b.x, q.y - b.y - .6, q.z - b.z) > Z.eng.lose || !seesIt(b, q)) { b.hkW = 1; return stop(b, 'far'); } b.hkT += dt; if (b.hkT >= HACK[q.k]) { b.hkQ = null; b.hkT = 0; b.hkW = 1; take(b, q); } };
  M.hackK = (b) => (b.hkQ ? Math.min(1, b.hkT / HACK[b.hkQ.k]) : 0);
  /* ---------- Tracker ---------- one ring of places for the whole match: x, y, z, direction, when, whose. Written only while somebody can read it */
  M.prints = null; const step = () => { const N = Z.track.max; if (!M.prints) M.prints = { n: 0, d: new Float32Array(N * 6) }; const R = M.prints; for (const p of M.P) { if (p.dead > 0 || !p.on || p.sw || p.tr || p.slide > 0) { if (p.dead > 0) p.ftx = null; continue; } if (p.ftx == null) { p.ftx = p.x; p.ftz = p.z; continue; } const l = hyp(p.x - p.ftx, p.z - p.ftz); if (l < Z.track.step) continue; if (l > 4) { p.ftx = p.x; p.ftz = p.z; continue; } const i = (R.n++ % N) * 6, a = Math.atan2(p.z - p.ftz, p.x - p.ftx), s = (p.fts = -(p.fts || 1)) * .11; R.d[i] = p.x - Math.sin(a) * s; R.d[i + 1] = p.y; R.d[i + 2] = p.z + Math.cos(a) * s; R.d[i + 3] = a; R.d[i + 4] = M.t; R.d[i + 5] = p.i; p.ftx = p.x; p.ftz = p.z; } };
  /* how clearly b sees print i, 0 to 1 */ M.printK = (b, i) => { const R = M.prints; if (!R || !b.pk.track || b.dead > 0) return 0; const o = i * 6, q = M.P[R.d[o + 5]]; if (i >= R.n || !q || !M.foe(b, q)) return 0; const u = (M.t - R.d[o + 4]) / Z.track.life, l = hyp(R.d[o] - b.x, R.d[o + 2] - b.z); if (u >= 1 || u < 0 || l > Z.track.r) return 0; return (1 - u) * Math.min(1, (Z.track.r - l) / 6); };
  /* seen through night vision: whoever stands in plain sight, never through a wall or smoke. The suit of Cold-Blooded keeps him as dark as the wall */
  M.nvLit = (b, q) => b.pk.track === 1 && !(q.dead > 0) && M.foe(b, q) && !q.pk.cold && !(q.camo > 0) && hyp(q.x - b.x, q.z - b.z) < 60 && M.vis(M.eyeOf(b), [q.x, q.y + (q.cr > .5 ? .7 : 1.3), q.z]);
  /* ---------- every step ---------- */
  M.stepPerks = (dt) => { if (!some) return; let tr = false, sc = false; for (const b of list()) { const k = b.pk; if (!k.on) continue; if (k.track) tr = true; if (k.scav) sc = true; if (k.ghost) b.ghT = !(b.dead > 0) && hyp(b.vx, b.vz) > Z.ghost.v ? Math.min(Z.ghost.after * 2, (b.ghT || 0) + dt) : /* turning round is not standing still */ b.dead > 0 ? 0 : Math.max(0, (b.ghT || 0) - dt * 1.5); if (b.qr && b.hp >= M.HP) b.qr = 0; if (k.eng) { if (b.dead > 0) { if (b.hkQ) stop(b, 'dead'); } else hack(b, dt); } } if (tr) step(); if (sc && M.drops.length) pouches(); };
  /* blindness, dizziness, a dead radar and being marked go over sooner. They begin as strongly as for anybody */
  M.pkFade = (b, dt) => { const k = b.pk; if (k.daze < 1) { const f = dt * (1 / k.daze - 1); if (b.blind > 0) b.blind -= f; if (b.stun > 0) b.stun -= f; } if (M.fogged(b)) { if (b.emp > 0) b.emp -= dt * (1 / Z.si.emp - 1); if (b.mark > 0) b.mark -= dt * (1 / Z.si.mark - 1); } };
  M.perkState = (b) => b.pk.ids; void NONE;
}
