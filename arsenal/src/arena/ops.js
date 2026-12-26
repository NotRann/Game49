/* ops.js — how a reward of a streak is called: which device, how long it is in the hands, what has to be true at the moment it counts. The hands are range.js, the devices ops_models.js, the picture on their screens ops_view.js, what a reward does streaks.js and streaks2.js.
   A reward is spent at one moment only: when the device has done its work and the rules say yes (M.skUse). Before it nothing is lost, after it nothing can be taken back. A device that shows green has really called something. */
/* tablet: a place on the map · desig: a place in sight, held with a laser · radio: asked for by voice · remote: started or steered from a controller · launch: let go from the hand · switch: armed and pressed · place: carried there and set down */
export const OPS = {
  mortar: 'tablet', scat: 'tablet', carpet: 'tablet', silent: 'tablet', cruise: 'tablet', airstrike: 'desig', gunr: 'desig', care: 'desig', airdrop: 'desig', lifter: 'desig',
  uav: 'radio', cuav: 'radio', adv: 'radio', watch: 'radio', heli: 'radio', owl: 'radio', gunship: 'remote', doorg: 'remote', hounds: 'remote', hammer: 'remote',
  kite: 'launch', shep: 'launch', sting: 'launch', bombk: 'launch', starl: 'launch', suit: 'switch', black: 'switch', last: 'switch',
  ammo: 'place', cover: 'place', trophy: 'place', sentry: 'place', post: 'place', plates: 'place', skyg: 'place', humt: 'place', bulw: 'place', scout: 'place', boomc: 'place', mule: 'place'
};
/* seconds. up: the gun goes down, the device comes up · act: it is worked · hit: when in it the reward is called · down: back to the gun. Pressing fire or aim during the last part goes straight back */
export const TIME = { tablet: { up: .42, act: .36, hit: .24, down: .32 }, desig: { up: .36, act: .52, hit: .48, down: .3 }, radio: { up: .36, act: .92, hit: .76, down: .32 }, remote: { up: .4, act: .34, hit: .26, down: .3 }, launch: { up: .38, act: .46, hit: .28, down: .28 }, switch: { up: .36, act: .4, hit: .28, down: .28 }, place: { up: .36, act: .44, hit: .34, down: .28 } };
export const AIMED = { tablet: 1, desig: 1, place: 1 }, LINED = { carpet: 1, silent: 1, cruise: 1 }, WAIT = 3.5;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), cl = (v, a, b) => Math.max(a, Math.min(b, v));
/* x: { M, me, S: STREAKS, hands: { up(k, y) → bool, act(y, sec), down(sec), drop(soft), led(c), busy(), cur(u, v) }, tell(what, extra), look(): [eye, direction] } */
export function createOps(x) {
  const { M, me, S } = x; let q = null; const [W, D] = M.w.m.size;
  const spot = () => { const z = M.skSpot(me, q.k, q.cur[0], q.cur[1]); q.p = z.p; q.ok = z.ok; q.why = z.why; }, sight = () => { const [e, d] = x.look(), z = M.skMark(me, q.k, e, d); q.p = z.p; q.ok = z.ok; q.why = z.why; q.yaw = me.yaw; q.far = z.p ? Math.hypot(z.p[0] - e[0], z.p[1] - e[1], z.p[2] - e[2]) : 0; };
  const aim = () => (q.y === 'tablet' ? spot() : sight()), go = (ph) => { q.ph = ph; q.t = 0; }, end = (soft) => { q = null; x.hands.drop(soft); };
  /* is the place still good at the moment it counts? */ const still = () => { if (q.y === 'tablet') { spot(); return q.ok ? '' : q.why || 'far'; } if (q.y === 'desig') { /* the laser has to stay on it */ const [e] = x.look(), l = Math.hypot(q.at[0] - e[0], q.at[2] - e[2]); return M.w.sees(e, [q.at[0], q.at[1] + .3, q.at[2]]) && l < S[q.k].put + 3 ? '' : 'lost'; } const l = Math.hypot(q.at[0] - me.x, q.at[2] - me.z); if (l > S[q.k].put + 1.1) return 'moved'; return M.w.free(q.at[0], q.at[2], q.at[1] + .06, .26, .9) ? '' : 'wall'; };
  function call() { const w = q.at && AIMED[q.y] ? still() : '', r = w || M.skUse(me, q.slot, q.at ? q.at.slice() : null, q.yaw); if (r) { x.hands.led('no'); x.tell('no', { why: r }); q.bad = r; return false; } q.done = 1; x.hands.led('ok'); x.tell('ok', { p: q.at }); return true; }
  return {
    get on() { return !!q; }, get q() { return q; }, get kind() { return q ? q.y : ''; }, /* the place that is being chosen, for the picture and the screen */ get mark() { return q && AIMED[q.y] && q.ph !== 'down' && q.ph !== 'wait' ? { slot: q.slot, k: q.k, y: q.y, p: q.at || q.p, ok: q.ok, why: q.why, yaw: q.yaw, set: !!q.at, far: q.far } : null; },
    /* → '' or why not. The same key again puts it away */ start(slot, k, why) { if (q) { if (q.slot === slot || q.done) { this.cancel(); return ''; } if (q.ph === 'act') return 'busy'; this.cancel(1); } if (why) return why; q = { slot, k, y: OPS[k] || 'radio', ph: 'wait', t: 0, p: null, ok: false, why: '', yaw: me.yaw, cur: null, at: null, done: 0, far: 0 }; if (q.y === 'tablet') { /* the first place: some way ahead, on the map */ const f = Math.min(16, Math.min(W, D) * .3); q.cur = [cl(me.x + Math.cos(me.yaw) * f, -W / 2 + 1, W / 2 - 1), cl(me.z + Math.sin(me.yaw) * f, -D / 2 + 1, D / 2 - 1)]; } this.step(0); return ''; },
    /* put away before it counts: nothing is lost. After it: straight back to the gun */ cancel(quiet) { if (!q) return false; const had = !q.done && q.ph !== 'down'; if (had && !quiet) x.tell('off'); end(true); return had; },
    /* fire */ confirm() { if (!q) return false; if (q.ph === 'down') { end(true); return false; } if (!AIMED[q.y] || q.ph === 'act' || q.ph === 'wait') return true; aim(); if (!q.ok) { x.tell('no', { why: q.why }); return true; } q.want = 1; return true; },
    /* the map under a finger or the mouse */ move(dx, dz) { if (!q || q.y !== 'tablet' || q.at) return false; q.cur[0] = cl(q.cur[0] + dx, -W / 2 + .6, W / 2 - .6); q.cur[1] = cl(q.cur[1] + dz, -D / 2 + .6, D / 2 - .6); return true; }, put(a, b) { if (!q || q.y !== 'tablet' || q.at) return false; q.cur = [cl(a, -W / 2 + .6, W / 2 - .6), cl(b, -D / 2 + .6, D / 2 - .6)]; x.tell('tap'); return true; }, turn(n = 1) { if (!q || q.y !== 'tablet' || !LINED[q.k] || q.at) return false; q.yaw = wrap(q.yaw + n * Math.PI / 6); x.tell('tap'); return true; },
    step(dt) {
      if (!q) return; const T = TIME[q.y]; q.t += dt; if (me.dead > 0 || M.over || me.ctl && !q.done) { end(false); return; } if (!q.done && M.skAt(me, q.slot) !== q.k) { end(true); return; }
      if (q.ph === 'wait') { if (!x.hands.busy() && !me.tr && !(me.dive > 0)) { if (x.hands.up(q.k, q.y)) { go('up'); x.tell('up'); } } if (q && q.ph === 'wait') { if (q.t > WAIT) { q = null; x.tell('no', { why: 'busy' }); } return; } }
      if (AIMED[q.y] && !q.at) aim();
      if (q.ph === 'up' && q.t >= T.up) go(AIMED[q.y] ? 'aim' : 'act0');
      if (q.ph === 'aim' && q.want) { q.want = 0; if (q.ok) { q.at = q.p.slice(); go('act0'); } }
      if (q.ph === 'act0') { go('act'); x.hands.act(q.y, T.act); x.tell({ tablet: 'tap', desig: 'lock', radio: 'talk', remote: 'key', launch: 'key', switch: 'key', place: 'set' }[q.y]); }
      if (q.ph === 'act') { if (!q.done && !q.bad && q.t >= T.hit) { const ok = call(); if (!q) return; if (me.ctl) { /* now he looks through its camera */ end(false); return; } if (!ok && AIMED[q.y]) { q.at = null; } } if (q.t >= T.act) { if (q.bad && AIMED[q.y]) { q.bad = ''; x.hands.led(''); go('aim'); x.hands.act('', 0); } else { go('down'); x.hands.down(T.down); x.tell('down'); } } return; }
      if (q.ph === 'down' && q.t >= T.down) end(true);
    }
  };
}
