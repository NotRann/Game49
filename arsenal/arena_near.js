/* arena_near.js — being shot at, on the page: the snap of a bullet that just missed, from the side it passed on, the edges of the picture closing in, the world growing dull. How near counts as near, and how it adds up, stands in src/arena/suppress.js.
   Light on purpose: the middle of the picture stays clear and the sights stay where they are. */
export const NRCSS = `
.nr-v{position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(78% 78% at 50% 50%,#0000 52%,#0b0a08a6 86%,#080706d9 100%)}.nr-s{position:absolute;inset:0;pointer-events:none;opacity:0;background:linear-gradient(90deg,#d8cdb63d 0,#0000 24%)}.nr-s.r{transform:scaleX(-1)}`;
/* x: { host(), opt(), calm, hush, snap(pan, d, c), dull(k) } */
export function createNear(x) {
  let v = null, L = null, R = null, l = 0, r = 0, was = -1, last = -9, dk = 0; const on = () => x.opt().near !== 0, el = (c) => { const e = document.createElement('div'); e.className = c; const h = x.host().querySelector('.af-hud'); h.insertBefore(e, h.firstChild); return e; };
  const st = { n: 0, sus: 0, pan: 0 };
  return { st, begin() { v = L = R = null; l = r = 0; was = -1; last = -9; st.n = st.sus = 0; if (dk) x.dull(0); dk = 0; }, off() { v = L = R = null; if (dk) x.dull(0); dk = 0; },
    hear(e, M) { if (e.k !== 'near') return false; if (e.i) return true; const me = M.P[0]; st.n++; if (e.sus) st.sus++; if (!on()) return true; const a = Math.atan2(e.p[2] - me.z, e.p[0] - me.x) - me.yaw, w = Math.min(1, e.d / .35), pan = Math.sin(a) * w; st.pan = pan; if (M.t - last > .035) { last = M.t; x.snap(pan, e.d, e.c); if (e.end) x.hush(.16, 1500, .2 / (1 + e.d), 'bandpass', 420, .8); } const q = e.sus ? .8 : .5; if (pan < -.15) l = Math.max(l, q); else if (pan > .15) r = Math.max(r, q); return true; },
    tick(A, M, me, dt) { const k = on() && !(me.dead > 0) ? me.prs || 0 : 0; if (!v && k <= 0 && !(l > 0 || r > 0)) return; if (!v || !v.isConnected) { v = el('nr-v'); L = el('nr-s'); R = el('nr-s r'); was = -1; } l = Math.max(0, l - dt * 5); r = Math.max(0, r - dt * 5); const f = x.calm ? .4 : 1; L.style.opacity = (l * f).toFixed(2); R.style.opacity = (r * f).toFixed(2); const o = Math.round(Math.pow(k, 1.3) * 46) / 50; if (o !== was) { was = o; v.style.opacity = o; } const d = k > .3 ? Math.round((k - .3) / .7 * 5) / 5 : 0; if (d !== dk) { dk = d; x.dull(d); } } };
}
