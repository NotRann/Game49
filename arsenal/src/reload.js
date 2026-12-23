/* reload.js — how each weapon is reloaded. Nothing here draws: a clip only fills the frame description A that range.js applies to the real parts.
   A weapon's own profile comes from its layout (magazine, release, bolt, weight, handle) plus small fixed differences of its own, so two rifles do not move alike. */
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), sm = (x) => (x = cl(x, 0, 1), x * x * (3 - 2 * x));
export const seg = (u, a, b) => sm((u - a) / (b - a)), pul = (u, a, b, c, d) => (u < c ? seg(u, a, b) : 1 - seg(u, c, d));
/* smooth curve through keys [[time, value | values], …]: no stop at every key, no overshoot between them */
export function curve(keys) {
  const n = keys.length, t = keys.map((k) => k[0]), one = typeof keys[0][1] === 'number', v = keys.map((k) => (one ? [k[1]] : k[1])), m = v[0].length, d = v.map(() => new Float32Array(m));
  for (let c = 0; c < m; c++) for (let i = 1; i < n - 1; i++) { const a = (v[i][c] - v[i - 1][c]) / (t[i] - t[i - 1]), b = (v[i + 1][c] - v[i][c]) / (t[i + 1] - t[i]); d[i][c] = a * b <= 0 ? 0 : 3 * (t[i + 1] - t[i - 1]) / ((2 * t[i + 1] - t[i] - t[i - 1]) / a + (t[i + 1] + t[i] - 2 * t[i - 1]) / b); }
  const out = new Float32Array(m); return (u) => { let i = 0; while (i < n - 2 && u > t[i + 1]) i++; const h = t[i + 1] - t[i], s = cl((u - t[i]) / h, 0, 1), s2 = s * s, s3 = s2 * s, a = 2 * s3 - 3 * s2 + 1, b = s3 - 2 * s2 + s, e = -2 * s3 + 3 * s2, f = s3 - s2; for (let c = 0; c < m; c++) out[c] = a * v[i][c] + b * h * d[i][c] + e * v[i + 1][c] + f * h * d[i + 1][c]; return one ? out[0] : out; };
}
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
/* weight class: how quickly the weapon answers the hands (1 = light pistol) and how far it dips */
export const MASS = { hg: 1, smg: .84, ar: .72, br: .64, mk: .62, sg: .66, lmg: .44, sn: .5, ln: .45, me: 1 };
const ROCK = /AK|AEK|RPK|Dragunov|Vityaz|Bizon|Saiga|Vepr|Galil|M14|MK14|Kastov|KRS|Groza|AN-94|Val|Vikhr|FN FAL|STG|TKB|Sokol|PU-21|CETME|HK91|HK93|G3|FG 42|M1 |Valmet|SVD|ShAK|RK-9/, SLAP = /HK91|HK93|MP5|G3\b|Lachmann|RAPP|CETME|MP-5/, CATCH = /M4|M16|AR-|MCX|HK433|HK416|ACR|SCAR|Colt|Honey|CMMG|MPX|LWRC|Peacekeeper|MK35|716|SR-25|M13|FTAC Recon|XMR|HCAR|Osprey|BREN|ARX|TR-76|EGRT|Axion|BAL|Hyeon|VX|Squall|MXR|M8A1|SWAT|SG 55|AUG|AK-12K/;
export function profile(w) {
  if (w.RP) return w.RP; const id = w.id, s = w.s, h = hash(id), r = (k) => ((h >>> (k * 5)) & 31) / 31 - .5, mb = w.D.mb || {}, big = ['drum', 'twin'].includes(mb.k), m = MASS[w.cls] || .7;
  const rock = !s.pistol && !w.top && !w.side && !big && ROCK.test(id), slap = !s.pistol && SLAP.test(id) && !!w.P.charge, hold = !!w.hold0, bolt = s.pistol ? (r(1) > .12 || !hold ? 'rack' : 'thumb') : slap ? 'slap' : hold && CATCH.test(id) ? 'catch' : hold && r(2) > .1 ? 'catch' : 'charge';
  /* a heavy or large magazine is always carried out by hand; a light empty one is let fall */
  const drop = !big && !rock && !w.top && !w.side && (mb.n || 14) < 26, long = Math.min(1, (w.len || 70) / 110);
  return (w.RP = { rock, slap, bolt, drop, big, m, roll: 1 + r(0) * .28, pitch: 1 + r(3) * .4, yaw: r(4) * .1, t: r(5) * .03, tap: !big && r(1) < -.12, long, key: h.toString(36).slice(0, 5) });
}
const put = (A, c) => { A.px += c[0]; A.py += c[1]; A.pz += c[2]; A.rx += c[3]; A.ry += c[4]; A.rz += c[5]; };
const memo = new WeakMap(), get = (w, k, f) => { let o = memo.get(w); if (!o) memo.set(w, o = {}); return o[k] || (o[k] = f()); };
/* ---------- detachable magazines, long guns ---------- */
function rifle(w, E) {
  return get(w, 'rf' + E, () => {
    const p = profile(w), R = p.roll, Q = p.pitch, Y = p.yaw, dn = .02 + .03 * (1 - p.m), end = E ? (p.bolt === 'charge' ? .82 : .85) : 1, T = (x) => x * end, free = E && p.drop;
    /* times of the magazine work, as shares of the clip */
    const t = free ? { g: .02, rel: T(.13), out: T(.2), sw: T(.27), al: T(.55), seat: T(.68), off: T(.74), back: T(.92) } : { g: T(.03), rel: T(.17), out: T(.27), sw: T(.42), al: T(.62), seat: T(.725), off: T(.78), back: T(.94) };
    const bp = w.D.mb ? cl((w.tr[0] - w.D.mb.x - 1) * .012, 0, .16) : 0, L = [-.032 - bp * .25, .083 + bp * .55, -.055 - bp, (.2 + bp * .8) * Q, .13 + Y, -.5 * R], k = (x, a) => [x, L.map((q, i) => q + (a[i] || 0))], z = [0, 0, 0, 0, 0, 0];
    const work = [[0, z], [T(.035), [0, -.006, .004, -.025, 0, .03]], k(t.rel - T(.02), [0, -.004, 0, .03, 0, 0]), k(t.rel + T(.03), free ? [.012, .02, 0, .1, -.08, -.3 * R] : [0, -.014, 0, -.03, .03, -.03]), k((t.rel + t.sw) / 2, free ? [.004, .006, .005, .05, -.03, -.12] : [.002, -.006, 0, -.01, .035, -.05]), k(t.sw, [-.004, .004, .008, .06, -.01, .03]), k(t.al, [0, 0, 0, 0, .02, -.03]), k(t.seat - T(.02), [0, -.006, 0, -.03, .02, -.03]), k(t.seat + T(.012), [0, .016, .002, .055, 0, .03]), k(t.seat + T(.06), [0, .002, 0, .01, 0, .01])];
    let ex = []; if (!E) ex = [[T(.9), [-.006, .008, -.012, .035, .025, -.09 * R]], [T(.955), [0, -.005, .002, -.014, 0, .016]], [1, z]];
    else if (p.bolt === 'catch') ex = [[.71, [-.022, .07, -.032, .16, .2, -.38 * R]], [.755, [-.016, .056, -.02, .1, .17, -.26]], [.79, [-.016, .058, -.03, .13, .16, -.27]], [.91, [0, .004, -.004, .01, .01, -.02]], [.97, [0, -.004, 0, -.012, 0, .01]], [1, z]];
    else if (p.bolt === 'slap') ex = [[.715, [-.015, .062, -.05, .13, .12, .06]], [.75, [-.012, .04, -.042, .02, .1, .11]], [.79, [-.012, .05, -.045, .07, .09, .06]], [.92, [0, .004, -.004, .01, .01, .01]], [.97, [0, -.004, 0, -.01, 0, 0]], [1, z]];
    else ex = [[.7, [-.028, .05, -.035, .16, w.P.charge ? .12 : -.02, w.P.charge ? -.2 : .3]], [.765, [-.03, .048, -.01, .19, w.P.charge ? .12 : -.02, w.P.charge ? -.16 : .36]], [.8, [-.028, .05, -.046, .13, w.P.charge ? .1 : -.02, w.P.charge ? -.2 : .3]], [.94, [0, .004, -.004, .01, 0, 0]], [.975, [0, -.004, 0, -.012, 0, .01]], [1, z]];
    const pose = curve(work.concat(ex));
    /* magazine: down the well, forward, to the left, then pitch/yaw/roll. rock = turned about its front lug */
    const n = p.big ? 13 : (w.D.mb && w.D.mb.n) || 16, far = [n * .5 + 27, -13, -13], up = 1.5 + Math.min(7, n * .3);
    const mag = curve((free ? [[0, [0, 0, 0, 0, 0, 0]], [t.sw - .001, [0, 0, 0, 0, 0, 0]], [t.sw, [...far, .5, -.5, -.5]]] : p.rock ? [[0, z], [t.rel, z], [t.rel + T(.03), [.4, 0, 0, 0, 0, .34]], [t.out, [6, 3.4, -1, 0, 0, .5]], [(t.out + t.sw) / 2, [19, -4, -7, .25, -.2, 0]], [t.sw, [...far, .5, -.4, -.4]]] : [[0, z], [t.rel, z], [t.rel + T(.025), [.7, 0, 0, 0, 0, .02]], [t.out, [up + 4, -.6, -.6, .04, 0, -.05]], [(t.out + t.sw) / 2, [18, -5, -6, .3, -.25, -.3]], [t.sw, [...far, .5, -.5, -.5]]])
      .concat(p.rock ? [[t.sw + T(.09), [20, -3, -8, .32, -.3, .2]], [t.al, [5.6, 3.2, -1.2, .05, -.05, .56]], [t.al + T(.045), [1.1, .5, 0, 0, 0, .5]], [t.seat - T(.025), [.45, .1, 0, 0, 0, .3]], [t.seat, z], [1, z]] : [[t.sw + T(.1), [19, -4.5, -8, .34, -.35, -.2]], [t.al, [up + 2.4, -.7, -1, .07, -.06, .05]], [t.al + T(.04), [up - .4, 0, 0, 0, 0, 0]], [t.seat - T(.022), [1.5, 0, 0, 0, 0, 0]], [t.seat, z], [1, z]]));
    const G = free ? [[t.g, 0], [T(.16), 1], [t.off, 1], [t.back, 0]] : [[t.g, 0], [T(.135), 1], [t.off, 1], [t.back, 0]], hand = curve([[-.1, 0], ...G, [1.1, 0]]);
    const f = (u, A) => {
      put(A, pose(u)); A.mv = mag(u); A.rock2 = p.rock; A.mhide = free && u > t.rel && u < t.sw; const h = cl(hand(u), 0, 1); if (h > .001) A.lh = free && u < t.sw ? ['bag2', h] : ['magg', h, u > t.seat - T(.03) && p.tap ? seg(u, t.seat - T(.03), t.seat) : 0]; A.arc = Math.sin(Math.PI * h);
      if (free) A.rth = pul(u, t.rel - .05, t.rel - .01, t.rel + .03, t.rel + .1);
      if (E) {
        if (p.slap) A.charge = pul(u, .0, .05, .733, .752);
        if (u > t.off && p.bolt === 'catch') { const q = pul(u, t.off + .002, .715, .765, .88); A.lh = ['catch', q]; if (u < .73) A.lfrom = 'magg'; A.lp = 'press'; A.lq = 'side'; A.lo = [0, 0, -1.6 * (1 - pul(u, .715, .738, .752, .775))]; A.arc = .35 * Math.sin(Math.PI * q); }
        if (u > t.off && p.bolt === 'slap') { const q = pul(u, t.off + .002, .715, .775, .9); A.lh = ['charge', q]; if (u < .73) A.lfrom = 'magg'; A.lp = 'palm'; A.lq = 'over'; A.arc = .4 * Math.sin(Math.PI * q); A.lup = 7 * (1 - seg(u, .722, .745)) - 2 * pul(u, .722, .745, .765, .82); }
        if (u > t.off && p.bolt === 'charge') { const c = pul(u, .71, .77, .778, .797), q = pul(u, t.off, .7, .81, .93), k = w.P.charge ? 'lh' : 'rh'; if (w.P.charge || w.P.bolt) { A[k] = ['charge', q]; if (k === 'rh') A.lh = ['magg', pul(u, 0, .01, .84, .95)]; else if (u < .71) A.lfrom = 'magg'; A.charge = c; A.bolt = c; A[k === 'rh' ? 'arcr' : 'arc'] = .4 * Math.sin(Math.PI * q); if (k === 'rh') A.arc = 0; } }
        if (p.bolt === 'catch' && u > .742) A.shutB = 1;
      }
    };
    f.far = Array.from(mag(t.sw)); f.t = t; f.p = p; f.free = free; return f;
  });
}
/* ---------- pistols ---------- */
function pistol(w, E) {
  return get(w, 'ps' + E, () => {
    const p = profile(w), end = E ? (p.bolt === 'thumb' ? .92 : .87) : 1, T = (x) => x * end, free = E || p.tap, z = [0, 0, 0, 0, 0, 0], t = free ? { g: 0, rel: T(.1), sw: T(.3), al: T(.56), seat: T(.7), off: T(.76), back: T(.94) } : { g: T(.02), rel: T(.15), sw: T(.42), al: T(.62), seat: T(.74), off: T(.8), back: T(.95) };
    const L = [-.045, .1, -.012, .4 * p.pitch, .22 + p.yaw, -.34 * p.roll], k = (x, a) => [x, L.map((q, i) => q + (a[i] || 0))];
    const pose = curve([[0, z], [T(.03), [0, -.004, 0, -.03, 0, .02]], k(t.rel, [0, 0, 0, .04, 0, 0]), k(t.rel + T(.05), free ? [.004, .014, 0, .16, -.1, -.16] : [0, -.008, 0, -.04, .02, 0]), k(t.sw, [-.004, .002, 0, .06, 0, .02]), k(t.al, [0, -.002, 0, .02, .03, -.02]), k(t.seat - T(.02), [0, -.008, 0, -.03, .02, 0]), k(t.seat + T(.015), [0, .016, 0, .07, 0, .02]), k(t.seat + T(.07), [0, 0, 0, 0, 0, 0])].concat(!E ? [[T(.93), [0, .003, 0, .02, .01, -.02]], [T(.97), [0, -.003, 0, -.015, 0, .008]], [1, z]] : p.bolt === 'thumb' ? [[.765, [-.03, .066, .01, .18, .16, -.18]], [.795, [-.026, .036, -.006, .08, .13, -.13]], [.92, [0, .002, 0, .01, .01, 0]], [1, z]] : [[.72, [-.04, .062, -.03, .1, .3, -.34]], [.785, [-.036, .06, .006, .16, .32, -.38]], [.815, [-.038, .062, -.04, .05, .28, -.3]], [.94, [0, .003, 0, .01, .01, 0]], [1, z]]));
    const far = [24, -9, -12], up = (w.D.mb && w.D.mb.up) || 9, mag = curve((free ? [[0, z], [t.sw - .001, z], [t.sw, [...far, .5, -.4, -.5]]] : [[0, z], [t.rel, z], [t.rel + T(.05), [2.6, 0, 0, 0, 0, 0]], [t.rel + T(.11), [up + 1.4, 0, 0, 0, 0, 0]], [t.rel + T(.17), [17, -4, -5, .25, -.2, -.3]], [t.sw, [...far, .5, -.4, -.5]]]).concat([[t.sw + T(.1), [18, -5, -7, .35, -.3, -.3]], [t.al, [up + 2.6, -.8, -.6, .06, 0, -.06]], [t.al + T(.04), [up - .5, 0, 0, 0, 0, 0]], [t.seat - T(.03), [2.2, 0, 0, 0, 0, 0]], [t.seat, z], [1, z]])), hand = curve([[-.1, 0], [t.g, 0], [free ? T(.17) : T(.12), 1], [t.off, 1], [t.back, 0], [1.1, 0]]);
    const f = (u, A) => {
      put(A, pose(u)); A.mv = mag(u); A.mhide = free && u > t.rel && u < t.sw; const h = cl(hand(u), 0, 1), sq = u > t.al ? seg(u, t.al + T(.02), t.seat - T(.03)) : u < t.rel + T(.06) && !free ? 1 : 0; if (h > .001) A.lh = free && u < t.sw ? ['bag2', h] : ['magp', h, sq]; A.arc = .5 * Math.sin(Math.PI * h); A.rth = pul(u, t.rel - .06, t.rel - .01, t.rel + .02, t.rel + .1);
      if (E && p.bolt === 'thumb') { A.rth = Math.max(A.rth, pul(u, .72, .765, .79, .88)); if (u > .775) A.shutB = 1; } else if (E && u > t.off) { const q = pul(u, t.off, .72, .83, .96); A.lh = ['slide', q]; if (u < .74) A.lfrom = 'magp'; A.lp = 'over'; A.slideX = pul(u, .735, .788, .793, .81) * .25; if (u > .798) A.shutB = 1; A.arc = .5 * Math.sin(Math.PI * q); }
    };
    f.far = Array.from(mag(t.sw)); f.t = t; f.p = p; f.free = free; return f;
  });
}
/* ---------- shells into a tube, one at a time ---------- */
function shells(w, c, empty) {
  const p = profile(w), a = empty ? .17 : .075, b = empty ? .93 : .9, step = (b - a) / c, R = p.roll, off = curve([[0, [-10, -20, -9]], [.3, [-9, -9, -4.5]], [.5, [-6.6, -1.7, -.8]], [.6, [-5, -.2, 0]], [.8, [2.6, .9, 0]], [.86, [2.2, -.3, -.2]], [1, [-10, -20, -9]]]);
  const f = (u, A) => {
    const t = pul(u, 0, a * .9, b, .985), L = [-.04, .1, -.12, .24 * p.pitch, .03 + p.yaw, -.72 * R]; for (let i = 0; i < 6; i++) L[i] *= t; const q = (u - a) / step, i = Math.floor(q), x = q - i, on = u >= a && u < b; if (on) { const hit = pul(x, .58, .78, .8, .98); L[2] -= .007 * hit; L[3] += .035 * hit; L[5] -= .03 * hit; L[1] += .004 * Math.sin(x * 6.28); }
    if (empty) { /* the first shell goes straight in through the open port, then the action closes on it */ const g = pul(u, .0, .06, .13, .17), v = seg(u, .02, .085), h = pul(u, .0, .045, .1, .13); L[0] = -.05 * g + L[0] * (1 - g); L[1] = .05 * g + L[1] * (1 - g); L[3] = .16 * g + L[3] * (1 - g); L[4] = -.1 * g + L[4] * (1 - g); L[5] = .5 * g + L[5] * (1 - g); if (u < .15) { A.lh = ['ejp', h]; A.lo = [-3 * (1 - v), 10 * (1 - v), -9 * (1 - v)]; A.lp = 'pinch'; A.lq = 'over'; A.shell = u > .03 && u < .1; A.shellAt = 'ejp'; A.arc = 0; } A.pump = 1 - seg(u, .125, .155); A.bolt = A.pump; if (u > .15) A.shutB = 1; }
    put(A, L); const go = empty ? .15 : .003, last = b - step * .16; if (u >= go && u < b + .06) { const o = off(on ? x : 1); A.lh = ['gatep', Math.min(seg(u, go, go + .075), 1 - seg(u, last, b + .05))]; if (u > last) { o[0] = 2 - 6 * seg(u, last, b); o[1] = -4 * seg(u, last, b); o[2] = -2 * seg(u, last, b); } A.lo = [o[0], o[1], o[2]]; A.lp = 'push'; A.lq = 'load'; A.shell = on ? x < .8 : u > a * .6 && u < a; A.sin = on ? Math.max(0, (x - .6) / .2) : 0; }
  };
  f.a = a; f.step = step; f.p = p; return f;
}
/* ---------- belts: cover up · old box off · new box on · belt across the tray · cover down · handle ---------- */
function belt(w, E) {
  return get(w, 'bl' + E, () => {
    const p = profile(w), a = E ? .84 : .96, T = (x) => x * a, H = w.s.hatch, sd = H && H.side, z = [0, 0, 0, 0, 0, 0], bk = sd ? 0 : Math.max(0, -2.6 - H.x) * .012, y = p.yaw * .6;
    const top = sd ? [-.04, .07, -.03, .16, .16 + y, -.5] : [-.05, -.035, -.19 - bk, -.2, .15 + y, -.14], box = sd ? [-.05, .09, -.06, .24, .14 + y, -.62] : [-.07, .055, -.2 - bk * .5, .16 * p.pitch, .1 + y, -.62 * p.roll], k = (x, b, d) => [x, b.map((q, i) => q + ((d || [])[i] || 0))];
    const pose = curve([[0, z], [T(.03), [0, -.007, .004, -.02, 0, .02]], k(T(.105), top), k(T(.135), top, [0, -.008, 0, .03, 0, -.02]), k(T(.2), top, [0, .006, 0, -.03, 0, .01]), k(T(.29), box), k(T(.33), box, [0, -.012, 0, -.05, .02, -.02]), k(T(.42), box, [.004, .008, .004, .04, -.01, .04]), k(T(.55), box, [0, -.002, 0, 0, .02, 0]), k(T(.585), box, [0, .016, 0, .05, 0, .02]), k(T(.65), box, [0, 0, 0, 0, 0, .06]), k(T(.71), top), k(T(.78), top, [0, -.004, 0, .02, .02, .02]), k(T(.86), top, [0, .003, 0, -.02, 0, 0]), k(T(.905), top, [0, -.014, 0, .07, 0, 0]), k(T(.93), top, [0, .002, 0, 0, 0, 0])].concat(E ? [[.875, [-.03, .02, -.09, .06, .1, w.P.charge ? -.1 : .2]], [.915, [-.032, .018, -.06, .1, .1, w.P.charge ? -.08 : .24]], [.94, [-.028, .02, -.095, .04, .08, w.P.charge ? -.1 : .2]], [1, z]] : [[1, z]]));
    const mag = curve([[0, z], [T(.315), z], [T(.335), [.8, 0, 0, 0, 0, 0]], [T(.38), [9, -2, -4, .12, 0, -.1]], [T(.445), [36, -8, -14, .5, -.3, -.3]], [T(.51), [20, -3, -9, .3, -.2, -.12]], [T(.555), [6, -.6, -1.4, .05, 0, -.03]], [T(.58), z], [1, z]]);
    const f = (u, A) => {
      const v = u / a; put(A, pose(u)); A.hatch = pul(v, .115, .195, .85, .905); A.mv = mag(u); A.drape = v > .46 ? 1 - seg(v, .69, .8) : 0;
A.lh = v < .21 ? ['hatch', seg(v, .015, .1)] : v < .61 ? ['magg', seg(v, .21, .3)] : v < .8 ? ['belt', seg(v, .61, .69)] : v < 1 ? ['hatch', pul(v, .8, .86, .925, 1)] : null; if (v >= .21 && v < .3) A.lfrom = 'hatch'; if (v >= .61 && v < .69) A.lfrom = 'magg'; if (v >= .8 && v < .86) A.lfrom = 'belt'; A.lp = v < .21 || v >= .8 ? (v > .84 ? 'palm' : 'hook') : v >= .61 ? 'pinch' : null; A.arc = A.lh ? .4 * Math.sin(Math.PI * A.lh[1]) : 0;
      if (E && u > a) { const c = pul(u, .89, .925, .93, .95), q = pul(u, .845, .885, .955, .995), k = w.P.charge ? 'lh' : 'rh'; A[k] = ['charge', q]; if (k === 'lh') A.lp = null; A.charge = c; A.bolt = Math.max(A.bolt, c); A.arc = 0; if (u > .945) A.shutB = 1; }
    };
    f.a = a; f.p = p; return f;
  });
}
/* ---------- Kalashnikov family, magazine empty ---------- */
const AK = [[/RPK|Kastov LSW|Sokol 545|PU-21/, 'rpk'], [/Saiga|Vepr/, 'sg'], [/AKS-74U|Vityaz/, 'krink'], [/AK-12|AN-94 \(MWIII\)|KRS|RK-9|AK-105/, 'mod'], [/AK-74|AEK|AN-94/, '74'], [/AK-47|AK-103/, 'akm']];
export function akFam(w) { if (w.s.pistol || w.top || w.side) return null; const b = w.D.mb; if (!b || ['drum', 'twin'].includes(b.k)) return null; const f = AK.find((q) => q[0].test(w.id)); return f ? f[1] : null; }
/* toss = the empty is unlatched with the thumb, rocked out and thrown away · knock = the fresh magazine's front edge hits the catch and sweeps the empty out · keep = lowered and kept
   hand on the handle: over = left hand over the top cover · under = left hand under the receiver · right = the firing hand, for the heavy guns that lie on the left arm */
const AKP = {
  akm: { out: 'toss', ch: 'over', roll: 1, slow: 1, hook: .62, kick: 1.15 }, 74: { out: 'knock', ch: 'over', roll: .92, slow: .97, hook: .55, kick: 1 }, mod: { out: 'knock', ch: 'under', roll: .84, slow: .94, hook: .5, kick: .9 },
  krink: { out: 'knock', ch: 'under', roll: 1.16, slow: .9, hook: .66, kick: .8 }, rpk: { out: 'keep', ch: 'right', roll: .72, slow: 1.08, hook: .46, kick: 1.3 }, sg: { out: 'toss', ch: 'over', roll: .8, slow: 1, hook: .5, kick: 1.2 } };
function ak(w) {
  return get(w, 'ak', () => {
    const fam = akFam(w), k = AKP[fam], p = profile(w), R = k.roll * p.roll, Y = p.yaw, z = [0, 0, 0, 0, 0, 0], knock = k.out === 'knock', H = k.hook, n = (w.D.mb && w.D.mb.n) || 18, far = [n * .5 + 24, -13, -13];
    /* moments: the hand on the magazine · catch pressed · empty clear of the gun · fresh one at the front lug · locked · hand on the handle · handle back · let go */
    const t = knock ? { g: .015, sw: .1, hit: .255, al: .42, hook: .475, seat: .56, off: .595, on: .69, back: .755, go: .775, home: .9 } : { g: .02, on1: .11, rel: .15, out: .225, sw: .335, al: .475, hook: .525, seat: .61, off: .64, on: .715, back: .775, go: .795, home: .915 };
    const L = [-.034, .082, -.06, .2 * p.pitch, .15 + Y, -.54 * R], q = (x, a) => [x, L.map((v, i) => v + (a[i] || 0))], top = k.ch === 'over' ? [-.05, .055, -.07, .12, .06, .34] : k.ch === 'under' ? [-.04, .085, -.06, .3, .16, .1] : [-.03, .05, -.05, .14, -.02, .32], c = (x, a) => [x, top.map((v, i) => v + ((a || [])[i] || 0))], hd = k.kick;
    const pose = curve([[0, z], [.025, [0, -.01, .006, -.05, 0, .05]]].concat(knock ? [q(.12, [0, 0, 0, .03, 0, 0]), q(t.hit - .03, [0, .004, 0, .05, -.03, .04]), q(t.hit + .018, [.014, .012, -.012, .1 * hd, -.09, -.1 * hd]), q(t.hit + .075, [0, -.004, 0, -.02, .02, .03])] : [q(t.rel - .015, [0, -.002, 0, .02, 0, 0]), q(t.rel + .03, [-.002, -.014 * hd, 0, -.05 * hd, .03, -.05]), q(t.out + .02, [.004, .008, 0, .06, -.03, .05]), q(t.sw, [0, -.003, .006, .03, 0, .03])]).concat([q(t.al, [0, .002, 0, .04, .01, -.02]), q(t.hook, [0, -.006, 0, -.02, .02, -.05]), q(t.seat - .014, [0, -.004, 0, -.02, .03, -.06]), q(t.seat + .012, [.002, .016 * hd, .002, .055 * hd, 0, .05 * hd]), q(t.seat + .04, [0, .004, 0, .01, 0, .02]), c(t.on - .012), c((t.on + t.back) / 2, [0, -.004, .012 * hd, .03, 0, .02]), c(t.back, [0, -.002, .026 * hd, .055, 0, .04]), c(t.go + .012, [0, .002, -.022 * hd, -.05 * hd, 0, -.03]), c(t.go + .045, [0, 0, .003, 0, 0, 0]), [t.home, [-.003, .008, -.006, .02, .01, .03]], [t.home + .045, [0, -.006, .002, -.018, 0, -.012]], [1, z]]));
    /* the magazine: [down, forward, side, pitch, yaw, rock]. In: front lug first, then the back swings up into the catch */
    const inn = [[t.al - .06, [15, 1, -5, .3, -.25, .3]], [t.al, [5.4, 3.6, -1.4, .06, -.06, H + .1]], [t.hook, [.9, .5, 0, 0, 0, H]], [t.seat - .03, [.35, .1, 0, 0, 0, H * .55]], [t.seat - .008, [.05, 0, 0, 0, 0, .06]], [t.seat, z], [1, z]];
    const mag = curve(knock ? [[0, z], [t.sw - .001, z], [t.sw, [...far, .5, -.5, -.6]], [t.hit - .06, [13, -8, -7, .3, -.2, -.35]], [t.hit, [6.2, -6.6, -1, .05, 0, -.1]], [t.hit + .035, [6.6, .5, -1.4, .02, -.05, .12]], [t.hit + .075, [14, 2, -6, .25, -.25, .1]], ...inn] : [[0, z], [t.rel, z], [t.rel + .028, [.4, 0, 0, 0, 0, H * .7]], [t.rel + .05, [2.6, 1.4, 0, 0, 0, H]], [t.out, [9, 4, -2.4, .1, -.06, H * .8]], ...(k.out === 'toss' ? [[t.out + .03, [15, -1, -8, .3, -.2, .1]]] : [[(t.out + t.sw) / 2, [20, -4, -8, .25, -.2, 0]]]), [t.sw - .001, [...far, .5, -.4, -.4]], [t.sw, [...far, .5, -.5, -.5]], [t.sw + .055, [21, -4, -9, .34, -.32, .05]], ...inn]);
    const hand = curve([[-.1, 0], [t.g, 0], [knock ? t.sw - .015 : t.on1, 1], [t.off, 1], [t.off + .001, 1], [1.1, 1]]), hq = { over: 'over', under: 'runder2', right: 'side' }[k.ch];
    const f = (u, A) => {
      put(A, pose(u)); A.mv = mag(u); A.rock2 = 1; A.mhide = knock ? u < t.sw : k.out === 'toss' && u > t.out + .012 && u < t.sw; if (knock) { A.mhide = u < t.sw; A.knock = seg(u, t.hit - .004, t.hit + .014); }
      A.catch = knock ? pul(u, t.hit - .01, t.hit, t.hit + .03, t.hit + .05) : pul(u, t.rel - .03, t.rel - .005, t.rel + .035, t.rel + .06); A.catch = Math.max(A.catch, .8 * pul(u, t.seat - .02, t.seat - .009, t.seat - .004, t.seat + .003)); if (!knock) A.lth = pul(u, t.on1, t.rel - .01, t.rel + .02, t.out);
      if (u < t.off) { const h = cl(hand(u), 0, 1); A.lh = knock && u < t.sw ? ['bag2', h] : ['magg', h, k.kick > 1.1 && u > t.seat - .012 && u < t.seat + .03 ? .001 : 0]; A.arc = Math.sin(Math.PI * h); }
      else { const v = pul(u, t.off + .002, t.on, t.go + .012, t.home), ch = pul(u, t.on + .004, t.back, t.go - .004, t.go + .012); if (k.ch === 'right') { A.rh = ['charge', v]; A.lh = ['magg', pul(u, 0, .01, t.go + .03, t.home + .03)]; } else { A.lh = ['charge', v]; if (u < t.on) A.lfrom = 'magg'; A.lp = 'hook'; A.lq = k.ch === 'under' ? 'uhook' : 'over'; } A.bolt = ch; A.charge = ch; A[k.ch === 'right' ? 'arcr' : 'arc'] = (k.ch === 'under' ? .9 : .3) * Math.sin(Math.PI * v); }
    };
    f.far = Array.from(mag(t.sw)); f.t = t; f.p = p; f.fam = fam; f.k = k;
    f.ev = (x) => (knock ? [[.004, () => x.stay()], [t.sw - .03, () => x.snd.play('cloth')], [t.sw, () => x.nm()], [t.hit, () => { x.snd.play('mode'); x.snd.play('out'); x.kick(.06, .14); }], [t.hit + .016, () => x.letgo({ v: [-.35, -.35, -.85], w: [-7, 1.2, -1.5] })]] : [[t.rel - .012, () => x.snd.play('mode')], [t.rel + .02, () => x.snd.play('out')], ...(k.out === 'toss' ? [[t.out + .012, () => { x.letgo({ v: [-1.15, -.1, -.25], w: [2.2, 3, 5] }); x.snd.play('cloth'); }]] : [[t.out + .05, () => x.snd.play('cloth')]]), [t.sw, () => x.nm()]]).concat([[t.hook, () => x.snd.play('shell')], [t.seat, () => { x.snd.play('in'); x.kick(.12, .2); x.fill(); }], [t.on + .02, () => x.snd.play('back')], [t.go + .012, () => { x.snd.play('fwd'); x.shut(); x.kick(-.26, -.25); }], [t.home - .02, () => x.snd.play('cloth')]]);
    return f;
  });
}
export const CLIPS = { rifle, pistol, shells, belt, ak };
