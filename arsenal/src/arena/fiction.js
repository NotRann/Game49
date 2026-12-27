/* fiction.js — the mechanisms of PCM's own weapons in ARENA FPS: heat, charge, guided rounds, two systems in one gun. Data of the weapons: fiction_data.js, looks: fiction_models.js.
   heat  [what one shot adds, cooling a second, seconds locked after overheating, seconds after a shot before it cools: .22]. Heat rises only while firing; the cell is still limited and has to be changed.
   chg   seconds the trigger has to be held before a magnetic gun fires. Let go earlier: no shot, no round lost.
   smart cone: radians round the middle of the sight in which a target is taken · lock: seconds of steady aim · far: metres · bend: the most a round turns, radians. Always toward the trunk, never the head.
         Works only through the raised sight. Lost at once when the target is out of sight (walls, smoke) or leaves the cone twice as wide.
   hyb   the second mode of the gun: use rounds, chg, dmg as share of a full kill at reach
         pel, pat: small shot instead of one bullet and how wide it lies (radians) · rpm: another rate · all of them only in that mode, chg may be missing
   zap   [hits, within seconds, for seconds]: so many hits on one man switch off what he carries
   blade [damage, reach, seconds]: the blow of this gun instead of that of its class
   col   colour of the trace, tf: time to kill against an ordinary gun of the class (above 1: slower), because the mechanism helps or hinders */
export const MECH = {
  /* guns with two faces: the second fire mode is another way to use the same barrel */
  'br|Estuary R4': { hyb: { mode: 'choke', use: 2, pel: 9, pat: .052, steps: [[7, 15, 1], [13, 10.5, 1], [22, 5, 1], [1e9, 1.5, 1]] }, tf: 1.05 },
  'ar|Shuttle K2': { hyb: { mode: 'slow', use: 1, rpm: 480, steps: [[34, 42, 1], [58, 34, 1], [1e9, 25, 1]] }, tf: 1.04 },
  'sn|Relay L5': { hyb: { mode: 'auto', use: 1, rpm: 430, steps: [[26, 31, 1], [48, 25, 1], [1e9, 19, 1]] }, tf: 1.06 },
  'smg|Static M3': { zap: [3, .6, 2.4], heat: [.05, .55, 1.5], col: 0x9fd0ff, tf: 1.06 },
  'ar|Taphan B7': { blade: [125, 2.6, .7], tf: 1.04 },
  'smg|Stormcell V': { heat: [.041, .62, 1.5], col: 0xffc45a, tf: .97 },
  'mk|Needlework S7': { smart: { cone: .055, lock: .38, far: 62, bend: .045 }, col: 0xff8a8a, tf: 1.14 },
  'sn|Longwave X9': { chg: .5, col: 0xffa060, tf: 1 },
  'ar|Ionfall C11': { heat: [.058, .5, 1.7], col: 0xffc45a, tf: .97 }, 'lmg|Sunder L20': { heat: [.026, .4, 2.2], col: 0xffc45a, tf: .97 }, 'sg|Arcspread E6': { heat: [.172, .32, 1.8], col: 0xffd68a }, 'hg|Lantern E2': { heat: [.205, .36, 1.5], col: 0xffd68a, tf: .96 },
  'ar|Whisperline S4': { smart: { cone: .062, lock: .42, far: 34, bend: .042 }, col: 0xff8a8a, tf: 1.12 }, 'smg|Mantis S2': { smart: { cone: .058, lock: .26, far: 24, bend: .05 }, col: 0xff8a8a, tf: 1.12 }, 'sg|Flock S3': { smart: { cone: .08, lock: .34, far: 18, bend: .06 }, col: 0xff8a8a },
  'br|Lodestone G7': { chg: .16, col: 0xffa060, tf: .9 }, 'mk|Fathom G3': { chg: .24, col: 0xffa060, tf: .92 },
  /* not one of PCM's own: two belts that never run out. No reload at all, it runs hot instead */ 'sg|Akita Akimbo': { heat: [.0626, .36, 2.6, .6], endless: 1, tf: 1 },
  /* the rail under the barrel: second fire mode, five rounds of the magazine for one slug */ 'ar|Twinrail H2': { hyb: { mode: 'semi', use: 5, chg: .34, steps: [[30, 78, 1], [60, 62, 1], [1e9, 44, 1]] }, col: 0xffa060, tf: 1.04 }
};
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), hyp = Math.hypot;
/* the mechanism of the gun in the hands. T: parts.js tune, k('heat'), k('chg'), k('cone'), k('lock') */
export class Fic {
  constructor() { this.h = {}; /* mechanisms given by an aftermarket kit, by gun */ this.ov = {}; this.off(); }
  mq(id) { return this.ov[id] || MECH[id]; }
  off() { this.c = 0; this.held = 0; this.s = { i: 0, t: 0 }; }
  /* another gun in the hands: heat stays with the gun, everything else starts again */
  of(id) { if (this.id !== id) { this.id = id; this.off(); } return this.mq(id); }
  heat(id) { return this.h[id] || (this.h[id] = { v: 0, vent: 0, t: -9 }); }
  /* the trigger. Returns 'go' fire as usual, 'wait' it is charging, 'no' it may not */
  pull(id, x) { const Q = this.of(id); if (!Q) return 'go'; if (Q.hyb && this.mode === Q.hyb.mode && !Q.hyb.chg) { if (x && this.rounds > 0 && this.rounds < Q.hyb.use) return 'no'; } else if (Q.hyb && this.mode === Q.hyb.mode) { this.held = x ? 1 : 0; if (!x) this.c = 0; if (x && this.rounds < Q.hyb.use) { this.held = 0; return 'no'; } return x ? 'wait' : 'go'; } if (Q.heat && this.heat(id).vent > 0) return x ? 'no' : 'go'; if (Q.chg) { this.held = x ? 1 : 0; if (!x) this.c = 0; return x ? 'wait' : 'go'; } return 'go'; }
  shot(id, now, T) { const Q = this.mq(id); if (!Q || !Q.heat) return 0; const q = this.heat(id); q.v = Math.min(1, q.v + Q.heat[0] * T.k('heat')); q.t = now; if (q.v >= 1) { q.vent = Q.heat[2]; return 1; } return 0; }
  /* dt: time; busy: the hands do something else. Returns 1 when a charge is complete */
  step(dt, now, busy, T, id) {
    for (const g in this.h) { const q = this.h[g], Q = this.mq(g); if (!Q || !Q.heat) { delete this.h[g]; continue; } if (q.vent > 0) { q.vent = Math.max(0, q.vent - dt); q.v = q.vent > 0 ? Math.max(.0, q.vent / Q.heat[2]) : 0; } else if (now - q.t > (Q.heat[3] || .22)) q.v = Math.max(0, q.v - Q.heat[1] * dt); }
    const Q = this.of(id); const ch = Q && (Q.chg || Q.hyb && this.mode === Q.hyb.mode && Q.hyb.chg); if (!ch) return 0; if (busy) { this.c = 0; return 0; } if (!this.held) return 0; this.c = Math.min(1, this.c + dt / (ch * T.k('chg'))); if (this.c >= 1) { this.c = 0; this.held = 0; return 1; } return 0;
  }
  /* guided rounds: who is in the cone. eye, dir: the view; up: how far the sight is raised */
  aim(dt, M, me, eye, dir, up, T) {
    const Q = this.of(me.gun), S = Q && Q.smart, s = this.s; if (!S || up < .8 || me.dead > 0) { s.i = 0; s.t = 0; return 0; }
    const off = (b) => { const x = b.x - eye[0], y = b.y + (b.cr > .5 ? .7 : 1.05) - eye[1], z = b.z - eye[2], l = hyp(x, y, z); if (l > S.far || l < 2) return 9; const a = Math.acos(cl((x * dir[0] + y * dir[1] + z * dir[2]) / l, -1, 1)); return a; }, sees = (b) => M.vis(eye, [b.x, b.y + 1.05, b.z]), C = S.cone * T.k('cone');
    const c = s.i ? M.P[s.i] : null; if (!c || c.dead > 0 || off(c) > C * 2 || !sees(c)) { s.i = 0; s.t = 0; } let best = 0, bs = C; for (const b of M.P) { if (!b.i || b.dead > 0 || !(b.dummy || M.foe(me, b))) continue; const a = off(b); if (a < bs && sees(b)) { bs = a; best = b.i; } }
    if (best && best !== s.i && (!s.i || bs < off(M.P[s.i]) * .6)) { s.i = best; s.t = 0; } if (s.i) s.t = Math.min(1, s.t + dt / (S.lock * T.k('lock'))); return s.t >= 1 ? s.i : 0;
  }
  /* turns a direction toward the trunk of the target, at most by bend */
  guide(M, me, eye, d) { const Q = this.mq(me.gun), s = this.s; if (!Q || !Q.smart || s.t < 1 || !s.i) return d; const b = M.P[s.i]; if (!b || b.dead > 0) return d; const x = b.x - eye[0], y = b.y + (b.cr > .5 ? .7 : 1.05) - eye[1], z = b.z - eye[2], l = hyp(x, y, z) || 1, g = [x / l, y / l, z / l], a = Math.acos(cl(d[0] * g[0] + d[1] * g[1] + d[2] * g[2], -1, 1)), k = a < 1e-5 ? 1 : Math.min(1, Q.smart.bend / a), o = d.map((v, i) => v + (g[i] - v) * k), n = hyp(...o); return o.map((v) => v / n); }
}
