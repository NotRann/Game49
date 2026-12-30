/* rush.js — how strongly the edges of the picture streak while the player moves fast, and which way. Only read from the movement, never written back: no speed, fuel or stamina is touched here. The drawing is one block in the last step of gfx/post.js. No graphics, no page. Universe: PCM_REALISM_ARENA.
   Two parts. A steady one that belongs to what he is doing (running, sprinting, on a wall, under thrust), and a push that is strongest when thrust sets in and dies away by itself. The stronger of the two counts, they are never added, so nothing piles up however often the pack is lit. */
export const RUSH = {
  /* speed in m/s from which a run shows, where it is a full run, where a sprint is at its fastest; how much each gives */ from: 5.4, run: 7.2, fast: 9.6, kRun: .2, kFast: .19,
  /* steady share of each kind of thrust, and its push */ jet: [.46, 1], slide: [.52, 1], wall: [.4, .84], burst: [.38, .92], drift: [.14, .5],
  /* seconds the push takes to fall to a third; how quickly the picture follows, up and down, a second */ fade: .26, up: 17, down: 6.5, cut: 20, turn: 11,
  /* pause before a small correction in free fall pushes again */ again: .45, off: .003 };
const hyp = Math.hypot, ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/* what he is doing. b: his body, inp: keys, zg: a map without gravity */
export function doing(b, inp, zg) { if (b.dead > 0 || b.ctl || b.tr) return ''; if (zg) { if (b.tac) return 'burst'; return Math.abs(inp.mx || 0) + Math.abs(inp.mz || 0) > .3 || inp.jump || inp.crouch ? 'drift' : 'coast'; } if (b.jet > 0) return 'jet'; if (b.sj > 0) return 'slide'; if (b.wr || b.wu) return 'wall'; return 'run'; }
export class Rush {
  constructor() { this.reset(); }
  reset() { this.k = 0; this.push = 0; this.was = ''; this.wait = 0; this.calmer = 1; this.x = this.y = this.z = 0; return this; }
  /* q: '' or a kind from doing(). aim: 0…1, busy: he is shooting, down: how far he looks at his own feet 0…1 */
  step(dt, b, q, aim = 0, busy = false, down = 0) { const T = RUSH, v = hyp(b.vx, q === 'run' || q === '' ? 0 : b.vy, b.vz), h = hyp(b.vx, b.vz); this.wait = Math.max(0, this.wait - dt); this.push *= Math.exp(-dt / T.fade); if (this.push < .01) this.push = 0;
    let to = 0; const P = T[q === 'coast' || q === 'run' ? '' : q]; if (P) { if (q !== this.was && (q !== 'drift' || this.wait <= 0 && this.was !== 'burst')) { this.push = Math.max(this.push, P[1]); } if (q === 'drift' || q === 'burst') this.wait = T.again; /* pressing against a wall gives no streaks */ to = P[0] * ss(1.5, 6, v); } else if (q === 'run') to = T.kRun * ss(T.from, T.run, h) + T.kFast * ss(T.run, T.fast, h); this.was = q;
    /* the push only shows as far as he really moves */ if (q && q !== 'coast') to = Math.max(to, this.push * ss(.6, 3.5, v)); else if (!q) this.push = 0;
    this.calmer += ((busy ? .55 : 1) * (1 - .8 * aim) * (1 - .65 * down) - this.calmer) * (1 - Math.exp(-dt * 10)); this.k += (to - this.k) * (1 - Math.exp(-dt * (!q ? T.cut : to > this.k ? T.up : T.down))); if (to < T.off && this.k < T.off) this.k = 0;
    /* the way he goes, evened out: turning on the spot lets the streaks shrink and grow again instead of flipping over */ if (v > .4) { const e = 1 - Math.exp(-dt * T.turn), y = q === 'run' || !q ? 0 : b.vy; this.x += (b.vx / v - this.x) * e; this.y += (y / v - this.y) * e; this.z += (b.vz / v - this.z) * e; } return this.k * this.calmer; }
}
