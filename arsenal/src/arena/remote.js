/* remote.js — from the hands to the picture of a machine and back. A machine that is steered (Match: b.ctl) gets a device of its own: it comes up, its screen starts, the connection is made, the player leans in, and only then does he see through the camera and steer. When it is over the device is still there and goes back into the pocket.
   Rules only: which device, which moment. The hands are range.js, the devices ops_models.js, their screens ops_view.js, what lies over the picture arena_remote.js. His body stays where it is and can be hit all the time. */
export const CTRL = { scout: 'ctrl', boomc: 'rctx', mule: 'case', bombk: 'pad', gunship: 'grip', doorg: 'spade', cruise: 'guide' };
/* seconds. up: out of the pocket · boot: the screen starts and looks for the machine · lean: toward the glass · out: away again */
export const LINK = { up: .3, boot: .26, lean: .19, out: .36 };
/* x: { M, me, hands: { kind(), up(k, y, sec) → bool, near(on, sec), down(sec), drop(soft) }, tell(what, extra) } */
/* NEXUS: a hand to the headset, then the picture is in the visor. Nothing is taken out */ export const ctrlOf = (k, nx) => (nx ? 'head' : CTRL[k] || 'ctrl');
export function createRemote(x) {
  const { me } = x; let r = null; const go = (ph) => { r.ph = ph; r.t = 0; };
  return {
    get on() { return !!r; }, get r() { return r; }, /* the picture of the machine is shown */ get feed() { return !!r && r.ph === 'on'; }, /* on the way back to the gun */ get out() { return !!r && r.ph === 'down'; },
    /* fire or aim on the way back: at once */ cut() { if (r && r.ph === 'down') { x.hands.drop(true); r = null; } },
    /* what the match said about the end: shot down, disturbed, he has let go */ hear(e) { if (r && e.k === 'skctl' && e.i === 0 && e.off) r.why = e.died ? 'lost' : 'closed'; },
    step(dt) { const e = me.ctl;
      if (!r) { if (!e) { me.feed = null; return; } r = { e, k: e.k, y: ctrlOf(e.k, x.nx), ph: 'up', t: 0, why: '', dev: 1 }; me.feed = false; x.tell('link', { s: e.k }); if (x.hands.kind() === r.y) { x.hands.near(1, LINK.lean); go('in'); } else if (!x.hands.up(r.k, r.y, LINK.up)) { r.dev = 0; go('in'); } }
      r.t += dt; if (e && e !== r.e) { r.e = e; r.k = e.k; }
      if (!e) { if (r.ph !== 'down') { const seen = r.ph === 'on'; me.feed = null; if (me.dead > 0 || x.M.over || !r.dev) { x.hands.drop(false); x.tell('end', { why: me.dead > 0 ? 'dead' : r.why, s: r.k, seen }); r = null; return; } go('down'); x.hands.down(LINK.out); x.tell('end', { why: r.why || 'closed', s: r.k, seen }); } else if (r.t >= LINK.out || me.dead > 0) { x.hands.drop(me.dead <= 0); r = null; } return; }
      if (r.ph === 'up' && r.t >= LINK.up + LINK.boot) { x.hands.near(1, LINK.lean); go('in'); }
      if (r.ph === 'in' && r.t >= (r.dev ? LINK.lean : 0)) { go('on'); me.feed = true; x.tell('on', { s: r.k }); } }
  };
}
/* how good the connection is, 0…1. Radio of small machines on the ground and drones: distance, walls and a jammer of the enemy count; the big ones hang on a satellite and are not touched by it. Shown, never taken off the steering: what cuts it is an EMP, as before */
export const RADIO = { scout: 1, boomc: 1, mule: 1, bombk: 1, spect: 1, brk: 1 };
export function signal(M, me, e) { if (e.off > 0) return 0; if (!RADIO[e.k]) return 1; const d = Math.hypot(e.x - me.x, e.y - me.y, e.z - me.z); let s = 1 - Math.min(.45, d / 170); if (!M.w.sees(M.eyeOf(me), [e.x, e.y + .5, e.z])) s -= .14; if (M.jammed && M.jammed(me)) s -= .42; return Math.max(.08, s); }
