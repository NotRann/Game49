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
/* a part driven by its own spring: shoved back by the hand (stiff start, hard stop), then let go and thrown forward with a small rebound. a pull, b fully back, c let go, d = time to slam home */
export const drive = (u, a, b, c, d = .016) => { if (u <= a) return 0; if (u < b) { const x = (u - a) / (b - a); return x * x * (2.2 - 1.2 * x); } if (u < c) return 1; const x = (u - c) / d; if (x < 1) return 1 - x * x; if (x < 1.7) return .07 * Math.sin((x - 1) / .7 * Math.PI); return 0; };
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
/* weight class: how quickly the weapon answers the hands (1 = light pistol) and how far it dips */
export const MASS = { hg: 1, smg: .84, ar: .72, br: .64, mk: .62, sg: .66, lmg: .44, sn: .5, ln: .45, me: 1 };
const ROCK = /AK|AEK|RPK|Dragunov|Vityaz|Bizon|Saiga|Vepr|Galil|M14|MK14|Kastov|KRS|Groza|AN-94|Val|Vikhr|FN FAL|STG|TKB|Sokol|PU-21|CETME|HK91|HK93|G3|FG 42|M1 |Valmet|SVD|ShAK|RK-9/, SLAP = /HK91|HK93|MP5|G3\b|Lachmann|RAPP|CETME|MP-5/, CATCH = /M4|M16|AR-|MCX|HK433|HK416|ACR|SCAR|Colt|Honey|CMMG|MPX|LWRC|Peacekeeper|MK35|716|SR-25|M13|FTAC Recon|XMR|HCAR|Osprey|BREN|ARX|TR-76|EGRT|Axion|BAL|Hyeon|VX|Squall|MXR|M8A1|SWAT|SG 55|AUG|AK-12K/;
export function profile(w) {
  if (w.RP) return w.RP; const id = w.id, s = w.s, h = hash(id), r = (k) => ((h >>> (k * 5)) & 31) / 31 - .5, mb = w.D.mb || {}, big = ['drum', 'twin'].includes(mb.k), m = MASS[w.cls] || .7;
  const rock = !s.pistol && !w.top && !w.side && !big && ROCK.test(id), slap = !s.pistol && SLAP.test(id) && !!w.P.charge, hold = !!w.hold0, nohandle = !s.pistol && !s.mc && !w.P.charge && (!w.P.bolt || (s.am || [-8])[0] < -20), bolt = s.man === 'bolt' ? 'man' : nohandle ? 'catch' : s.pistol ? (r(1) > .12 || !hold ? 'rack' : 'thumb') : slap ? 'slap' : hold && CATCH.test(id) ? 'catch' : hold && r(2) > .1 ? 'catch' : 'charge';
  /* a heavy or large magazine is always carried out by hand; a light empty one is let fall */
  const drop = !big && !rock && !w.top && !w.side && (mb.n || 14) < 26, long = Math.min(1, (w.len || 70) / 110);
  return (w.RP = { rock, slap, bolt, drop, big, m, roll: 1 + r(0) * .28, pitch: 1 + r(3) * .4, yaw: r(4) * .1, t: r(5) * .03, tap: !big && r(1) < -.12, long, key: h.toString(36).slice(0, 5) });
}
const put = (A, c) => { A.px += c[0]; A.py += c[1]; A.pz += c[2]; A.rx += c[3]; A.ry += c[4]; A.rz += c[5]; };
const memo = new WeakMap(), get = (w, k, f) => { let o = memo.get(w); if (!o) memo.set(w, o = {}); return o[k] || (o[k] = f()); };
/* ---------- detachable magazines, long guns ---------- */
function rifle(w, E, fr) { /* fr: 'keep' = the old magazine is carried away by hand, 'drop' = it is let go */
  return get(w, 'rf' + E + (fr || ''), () => {
    const p = profile(w), R = p.roll, Q = p.pitch, Y = p.yaw, dn = .02 + .03 * (1 - p.m), end = E ? (p.bolt === 'charge' ? .82 : .85) : 1, T = (x) => x * end, free = fr === 'keep' ? false : fr === 'drop' ? p.drop : E && p.drop, toss = fr === 'drop' && !free;
    /* times of the magazine work, as shares of the clip */
    const t = free ? { g: .02, rel: T(.13), out: T(.2), sw: T(.27), al: T(.55), seat: T(.68), off: T(.74), back: T(.92) } : { g: T(.03), rel: T(.17), out: T(.27), sw: T(.42), al: T(.62), seat: T(.725), off: T(.78), back: T(.94) };
    if (p.slap && E) Object.assign(t, free ? { rel: .205, out: .25, sw: .315, al: .5, seat: .605, off: .64 } : { rel: .215, out: .28, sw: .4, al: .54, seat: .625, off: .655 });
    const bp = w.D.mb ? cl((w.tr[0] - w.D.mb.x - 1) * .012, 0, .16) : 0, L = [-.032 - bp * .25, .083 + bp * .55, -.055 - bp, (.2 + bp * .8) * Q, .13 + Y, -.5 * R], k = (x, a) => [x, L.map((q, i) => q + (a[i] || 0))], z = [0, 0, 0, 0, 0, 0];
    const work = [[0, z], [T(.035), [0, -.006, .004, -.025, 0, .03]], k(t.rel - T(.02), [0, -.004, 0, .03, 0, 0]), k(t.rel + T(.03), free ? [.012, .02, 0, .1, -.08, -.3 * R] : [0, -.014, 0, -.03, .03, -.03]), k((t.rel + t.sw) / 2, free ? [.004, .006, .005, .05, -.03, -.12] : [.002, -.006, 0, -.01, .035, -.05]), k(t.sw, [-.004, .004, .008, .06, -.01, .03]), k(t.al, [0, 0, 0, 0, .02, -.03]), k(t.seat - T(.02), [0, -.006, 0, -.03, .02, -.03]), k(t.seat + T(.012), [0, .016, .002, .055, 0, .03]), k(t.seat + T(.06), [0, .002, 0, .01, 0, .01])];
    let ex = []; if (!E) ex = [[T(.9), [-.006, .008, -.012, .035, .025, -.09 * R]], [T(.955), [0, -.005, .002, -.014, 0, .016]], [1, z]];
    else if (p.bolt === 'catch') ex = [[.71, [-.022, .07, -.032, .16, .2, -.38 * R]], [.755, [-.016, .056, -.02, .1, .17, -.26]], [.79, [-.016, .058, -.03, .13, .16, -.27]], [.91, [0, .004, -.004, .01, .01, -.02]], [.97, [0, -.004, 0, -.012, 0, .01]], [1, z]];
    else if (p.bolt === 'slap') ex = [[.7, [-.03, .05, -.075, .12, .12, -.1]], [.728, [-.03, .056, -.078, .15, .12, -.13]], [.752, [-.024, .024, -.07, .0, .1, .06]], [.785, [-.016, .034, -.05, .06, .07, -.02]], [.9, [0, .004, -.004, .01, .01, .01]], [.97, [0, -.004, 0, -.01, 0, 0]], [1, z]];
    else if (p.bolt === 'man') ex = [[.7, [-.03, .04, -.05, .06, -.06, .2]], [.735, [-.032, .044, -.046, .08, -.07, .3]], [.775, [-.032, .044, -.024, .13, -.07, .32]], [.83, [-.03, .042, -.058, .04, -.06, .28]], [.86, [-.028, .038, -.05, .05, -.05, .14]], [.945, [0, .004, -.004, .01, 0, 0]], [.975, [0, -.004, 0, -.01, 0, .01]], [1, z]];
    else { const lf = !!w.P.charge, b = [lf ? -.03 : -.05, .055, lf ? -.045 : -.07, lf ? .17 : .12, lf ? .13 : .06, lf ? -.2 : .32], q2 = (x, a) => [x, b.map((v, i2) => v + (a[i2] || 0))]; ex = [q2(.7, []), q2(.735, [0, -.003, .008, .015, 0, .01]), q2(.765, [0, -.006, .026, .05, .01, .04]), q2(.785, [0, -.004, .022, .04, .01, .03]), q2(.808, [0, .004, -.022, -.055, -.01, -.04]), q2(.835, [0, 0, .003, .008, 0, 0]), [.935, [0, .004, -.004, .01, 0, 0]], [.975, [0, -.004, 0, -.012, 0, .01]], [1, z]]; }
    { const cx = w.CH ? w.CH.x : -8, fw = p.bolt === 'man' ? cl((-cx - 12) * .0055, 0, .11) : p.bolt === 'charge' ? cl((-cx - 13) * .013, 0, .13) : 0; if (fw) ex = ex.map(([x, a]) => (x < .88 ? [x, [a[0], a[1], a[2] - fw, a[3], a[4], a[5]]] : [x, a])); }
    const pose = curve(work.concat(ex));
    /* magazine: down the well, forward, to the left, then pitch/yaw/roll. rock = turned about its front lug */
    const n = p.big ? 13 : (w.D.mb && w.D.mb.n) || 16, hx = !!w.s.helix, far = hx ? [33, -13, -14] : [n * .5 + 27, -13, -13], up = 1.5 + Math.min(7, n * .3);
    const mag = curve((free ? [[0, [0, 0, 0, 0, 0, 0]], [t.sw - .001, [0, 0, 0, 0, 0, 0]], [t.sw, [...far, .5, -.5, -.5]]] : hx ? [[0, z], [t.rel, z], [t.rel + T(.03), [.1, 0, 0, 0, 0, .15]], [t.rel + T(.055), [.6, -.8, 0, 0, 0, .28]], [t.out, [5.5, -4.6, -1.6, 0, .06, .3]], [(t.out + t.sw) / 2, [18, -9, -9, .1, .3, .12]], [t.sw, [...far, .25, .4, -.1]]] : p.rock ? [[0, z], [t.rel, z], [t.rel + T(.03), [.4, 0, 0, 0, 0, .34]], [t.out, [6, 3.4, -1, 0, 0, .5]], [(t.out + t.sw) / 2, [19, -4, -7, .25, -.2, 0]], [t.sw, [...far, .5, -.4, -.4]]] : [[0, z], [t.rel, z], [t.rel + T(.025), [.7, 0, 0, 0, 0, .02]], [t.out, [up + 4, -.6, -.6, .04, 0, -.05]], [(t.out + t.sw) / 2, [18, -5, -6, .3, -.25, -.3]], [t.sw, [...far, .5, -.5, -.5]]])
      .concat(hx ? [[t.sw + T(.1), [19, -8, -9, .1, .3, .16]], [t.al, [4.6, -3.4, -.6, 0, .03, .3]], [t.al + T(.045), [.5, -.2, 0, 0, 0, .24]], [t.seat - T(.022), [.15, 0, 0, 0, 0, .13]], [t.seat, z], [1, z]] : p.rock ? [[t.sw + T(.09), [20, -3, -8, .32, -.3, .2]], [t.al, [5.6, 3.2, -1.2, .05, -.05, .56]], [t.al + T(.045), [1.1, .5, 0, 0, 0, .5]], [t.seat - T(.025), [.45, .1, 0, 0, 0, .3]], [t.seat, z], [1, z]] : [[t.sw + T(.1), [19, -4.5, -8, .34, -.35, -.2]], [t.al, [up + 2.4, -.7, -1, .07, -.06, .05]], [t.al + T(.04), [up - .4, 0, 0, 0, 0, 0]], [t.seat - T(.022), [1.5, 0, 0, 0, 0, 0]], [t.seat, z], [1, z]]));
    const G = free ? [[t.g, 0], [T(.16), 1], [t.off, 1], [t.back, 0]] : [[t.g, 0], [T(.135), 1], [t.off, 1], [t.back, 0]], hand = curve([[-.1, 0], ...G, [1.1, 0]]);
    const f = (u, A) => {
      put(A, pose(u)); A.mv = mag(u); A.rock2 = p.rock; A.mhide = free && u > t.rel && u < t.sw || toss && u > t.out + .02 && u < t.sw; const h = cl(hand(u), 0, 1); if (h > .001) A.lh = free && u < t.sw ? ['bag2', h] : ['magg', h, u > t.seat - T(.03) && p.tap ? seg(u, t.seat - T(.03), t.seat) : 0]; A.arc = Math.sin(Math.PI * h);
      if (free) A.rth = pul(u, t.rel - .05, t.rel - .01, t.rel + .03, t.rel + .1);
      if (E) {
        if (p.slap) { /* hand to the handle, back, up into the notch · … · palm comes down, the handle is knocked out of the notch and flies forward alone */
          A.cup = seg(u, .118, .135) * (1 - seg(u, .729, .737)); A.charge = u < .5 ? seg(u, .075, .115) : u < .735 ? 1 : drive(u, 0, .001, .735, .018); A.bolt = A.charge;
          if (u < .14) { const v = seg(u, .004, .068); A.lh = ['charge', v]; A.lp = 'rake'; A.lq = 'rakeL'; A.arc = .3 * Math.sin(Math.PI * v); } else if (u < .24) { A.lh = free ? ['bag2', seg(u, .14, .24)] : ['magg', seg(u, .14, .2)]; A.lfrom = 'charge'; A.arc = 0; } else if (free && u < t.sw) { A.lh = ['bag2', 1]; A.arc = 0; }
        }
        if (u > t.off && p.bolt === 'catch') { const q = pul(u, t.off + .002, .715, .765, .88); A.lh = ['catch', q]; if (u < .73) A.lfrom = 'magg'; A.lp = 'press'; A.lq = 'side'; A.bc = pul(u, .728, .738, .752, .775); A.lo = [0, 0, -2 * (1 - A.bc)]; A.arc = .35 * Math.sin(Math.PI * q); }
        if (u > t.off && p.bolt === 'slap') { const q = pul(u, t.off + .002, .7, .756, .85), x = Math.min(1, Math.max(0, (u - .71) / .024)); A.lh = ['charge', q]; if (u < .705) A.lfrom = 'magg'; A.lp = 'slap'; A.lq = 'slap'; A.hold = 1; A.arc = .25 * Math.sin(Math.PI * q); A.lup = 3.7 * seg(u, t.off, .7) * (1 - x * x) - 5 * pul(u, .734, .752, .758, .8); A.lo = [1.2 * (1 - x), 0, -2.2 * (1 - x) - 1.6 * pul(u, .734, .752, .758, .8)]; }
        if (u > t.off && p.bolt === 'charge') { const c = drive(u, .708, .768, .787), q = pul(u, t.off, .698, .815, .935), ov = !w.P.charge && !!w.P.bolt, lf = !!w.P.charge || ov; if (w.P.charge || w.P.bolt) { A[lf ? 'lh' : 'rh'] = ['charge', q]; if (!lf) A.lh = ['magg', pul(u, 0, .01, .84, .95)]; else if (u < .7) A.lfrom = 'magg'; if (lf) { A.lp = ov ? 'hook' : 'rake'; A.lq = ov ? 'over' : w.rk; } A.charge = c; A.bolt = c; if (u >= .787) { A.hold = 1.06 + .1 * seg(u, .787, .82); A.relax = 1; } A[lf ? 'arc' : 'arcr'] = .4 * Math.sin(Math.PI * q); if (!lf) A.arc = 0; } }
        if (u > t.off && p.bolt === 'man') { /* handle up, back, forward, down: the hand stays on it the whole way */ const q = pul(u, t.off, .69, .865, .95); A.rh = ['bolt', q]; A.lh = ['magg', pul(u, 0, .01, .86, .96)]; A.arc = 0; A.brot = pul(u, .7, .73, .835, .86); A.bolt = pul(u, .735, .772, .785, .83); }
        if (p.bolt === 'catch' && u > .738) { A.shutB = 1; A.bolt = drive(u, 0, .001, .738, .016); }
      }
    };
    f.far = Array.from(mag(t.sw)); f.t = t; f.p = p; f.free = free; f.toss = toss; return f;
  });
}
/* ---------- pistols ---------- */
function pistol(w, E, fr) {
  return get(w, 'ps' + E + (fr || ''), () => {
    const p = profile(w), end = E ? (p.bolt === 'thumb' ? .92 : .87) : 1, T = (x) => x * end, free = fr === 'keep' ? false : fr === 'drop' ? true : !!E, z = [0, 0, 0, 0, 0, 0], t = free ? { g: 0, rel: T(.1), sw: T(.3), al: T(.56), seat: T(.7), off: T(.76), back: T(.94) } : { g: T(.02), rel: T(.15), out: T(.24), sw: T(.42), al: T(.62), seat: T(.74), off: T(.8), back: T(.95) };
    const L = [-.045, .1, -.012, .4 * p.pitch, .22 + p.yaw, -.34 * p.roll], k = (x, a) => [x, L.map((q, i) => q + (a[i] || 0))];
    const pose = curve([[0, z], [T(.03), [0, -.004, 0, -.03, 0, .02]], k(t.rel, [0, 0, 0, .04, 0, 0]), k(t.rel + T(.05), free ? [.004, .014, 0, .16, -.1, -.16] : [0, -.008, 0, -.04, .02, 0]), k(t.sw, [-.004, .002, 0, .06, 0, .02]), k(t.al, [0, -.002, 0, .02, .03, -.02]), k(t.seat - T(.02), [0, -.008, 0, -.03, .02, 0]), k(t.seat + T(.015), [0, .016, 0, .07, 0, .02]), k(t.seat + T(.07), [0, 0, 0, 0, 0, 0])].concat(!E ? [[T(.93), [0, .003, 0, .02, .01, -.02]], [T(.97), [0, -.003, 0, -.015, 0, .008]], [1, z]] : p.bolt === 'thumb' ? [[.765, [-.03, .066, .01, .18, .16, -.18]], [.795, [-.026, .036, -.006, .08, .13, -.13]], [.92, [0, .002, 0, .01, .01, 0]], [1, z]] : [[.72, [-.04, .062, -.03, .1, .3, -.34]], [.785, [-.036, .06, .006, .16, .32, -.38]], [.815, [-.038, .062, -.04, .05, .28, -.3]], [.94, [0, .003, 0, .01, .01, 0]], [1, z]]));
    const far = [24, -9, -12], up = (w.D.mb && w.D.mb.up) || 9, mag = curve((free ? [[0, z], [t.sw - .001, z], [t.sw, [...far, .5, -.4, -.5]]] : [[0, z], [t.rel, z], [t.rel + T(.05), [2.6, 0, 0, 0, 0, 0]], [t.rel + T(.11), [up + 1.4, 0, 0, 0, 0, 0]], [t.rel + T(.17), [17, -4, -5, .25, -.2, -.3]], [t.sw, [...far, .5, -.4, -.5]]]).concat([[t.sw + T(.1), [18, -5, -7, .35, -.3, -.3]], [t.al, [up + 2.6, -.8, -.6, .06, 0, -.06]], [t.al + T(.04), [up - .5, 0, 0, 0, 0, 0]], [t.seat - T(.03), [2.2, 0, 0, 0, 0, 0]], [t.seat, z], [1, z]])), hand = curve([[-.1, 0], [t.g, 0], [free ? T(.17) : T(.12), 1], [t.off, 1], [t.back, 0], [1.1, 0]]);
    const f = (u, A) => {
      put(A, pose(u)); A.mv = mag(u); A.mhide = free && u > t.rel && u < t.sw; const h = cl(hand(u), 0, 1), sq = u > t.al ? seg(u, t.al + T(.02), t.seat - T(.03)) : u < t.rel + T(.06) && !free ? 1 : 0; if (h > .001) A.lh = free && u < t.sw ? ['bag2', h] : ['magp', h, sq]; A.arc = .5 * Math.sin(Math.PI * h); A.rth = pul(u, t.rel - .06, t.rel - .01, t.rel + .02, t.rel + .1);
      if (E && p.bolt === 'thumb') { A.rth = Math.max(A.rth, pul(u, .72, .765, .79, .88)); if (u > .775) { A.shutB = 1; A.bolt = drive(u, 0, .001, .775, .014); } } else if (E && u > t.off) { const q = pul(u, t.off, .72, .83, .96); A.lh = ['slide', q]; if (u < .74) A.lfrom = 'magp'; A.lp = 'over'; { const c = drive(u, .738, .784, .797, .014); if (u < .797) { A.slideX = 1 + .16 * c; A.hold = A.slideX; } else { A.shutB = 1; A.bolt = c; A.hold = 1.16 + .25 * seg(u, .797, .83); A.relax = u < .84; } } A.arc = .5 * Math.sin(Math.PI * q); }
    };
    f.far = Array.from(mag(t.sw)); f.t = t; f.p = p; f.free = free; return f;
  });
}
/* ---------- shells into a tube, one at a time ---------- */
function shells(w, c, empty) {
  const rear = w.GT.x < -18, RZ = [-.05, .16, -.44, .74, .5, -1.5]; /* loading port behind the grip: the gun goes forward and rolls until the port faces the shooter */
  const p = profile(w), a = empty ? .17 : .075, b = empty ? .93 : .9, step = (b - a) / c, R = p.roll, off = curve([[0, [-10, -20, -9]], [.3, [-9, -9, -4.5]], [.5, [-6.6, -1.7, -.8]], [.6, [-5, -.2, 0]], [.8, [2.6, .9, 0]], [.86, [2.2, -.3, -.2]], [1, [-10, -20, -9]]]);
  const f = (u, A) => {
    const t = pul(u, 0, a * .9, b, .985), L = rear ? RZ.slice() : [-.04, .1, -.12, .24 * p.pitch, .03 + p.yaw, -.72 * R]; for (let i = 0; i < 6; i++) L[i] *= t; const q = (u - a) / step, i = Math.floor(q), x = q - i, on = u >= a && u < b; if (on) { const hit = pul(x, .58, .78, .8, .98); L[2] -= .007 * hit; L[3] += .035 * hit; L[5] -= .03 * hit; L[1] += .004 * Math.sin(x * 6.28); }
    if (empty) { /* the first shell goes straight in through the open port, then the action closes on it */ const g = pul(u, .0, .06, .13, .17), v = seg(u, .02, .085), h = pul(u, .0, .045, .1, .13); L[0] = -.05 * g + L[0] * (1 - g); L[1] = .05 * g + L[1] * (1 - g); L[3] = .16 * g + L[3] * (1 - g); L[4] = -.1 * g + L[4] * (1 - g); L[5] = .5 * g + L[5] * (1 - g); if (u < .15) { A.lh = ['ejp', h]; A.lo = [-3 * (1 - v), 10 * (1 - v), -9 * (1 - v)]; A.lp = 'pinch'; A.lq = 'over'; A.shell = u > .03 && u < .1; A.shellAt = 'ejp'; A.arc = 0; } A.pump = seg(u, .004, .03) - seg(u, .125, .155); A.bolt = A.pump; if (u > .15) A.shutB = 1; }
    put(A, L); const go = empty ? .15 : .003, last = b - step * .16; if (u >= go && u < b + .06) { const o = off(on ? x : 1); A.lh = ['gatep', Math.min(seg(u, go, go + .075), 1 - seg(u, last, b + .05))]; if (u > last) { o[0] = 2 - 6 * seg(u, last, b); o[1] = -4 * seg(u, last, b); o[2] = -2 * seg(u, last, b); } A.lo = [o[0], o[1], o[2]]; A.lp = 'push'; A.lq = 'load'; A.shell = on ? x < .8 : u > a * .6 && u < a; A.sin = on ? Math.max(0, (x - .6) / .2) : 0; }
    if (f.rack) { const q = pul(u, .925, .95, .957, .985); A.pump = Math.max(A.pump, q); A.lever = Math.max(A.lever, w.s.man === 'lever' ? q : 0); A.bolt = Math.max(A.bolt, q); }
  };
  f.a = a; f.step = step; f.p = p; return f;
}
/* ---------- two tubes loaded from behind, under a lid: lid up · one shell left, one right, pushed forward past the stop · lid down · (empty: two hulls out and two shells in with one stroke) ---------- */
function twinTop(w, c, empty) {
  const p = profile(w), a = Math.min(.24, .75 / (1.9 + c * .4)), b = 1 - (empty ? .24 : .15), step = (b - a) / c, off = curve([[0, [-19, -16, -4]], [.3, [-14, -1, -1]], [.48, [-9, 2.4, 0]], [.62, [-4.4, .8, 0]], [.8, [1.6, 0, 0]], [.88, [.6, .9, 0]], [1, [-19, -16, -4]]]);
  const f = (u, A) => {
    const t = pul(u, 0, a * .7, b + (1 - b) * .35, .99), L = [-.05, .015, -.2, -.2 + .06 * p.pitch, .2 + p.yaw, .12]; for (let i = 0; i < 6; i++) L[i] *= t; const q = (u - a) / step, i = Math.floor(q), x = q - i, on = u >= a && u < b; if (on) { const h = pul(x, .6, .78, .8, .98); L[2] -= .008 * h; L[3] -= .02 * h; L[0] += (i % 2 ? .006 : -.006) * Math.sin(x * 3.14); }
    const c0 = b + (1 - b) * (empty ? .28 : .5), hit = pul(u, c0, c0 + .012, c0 + .016, c0 + .05); L[1] -= .012 * hit; L[3] -= .05 * hit; put(A, L);
    A.hatch = .62 * (seg(u, a * .42, a * .85) - seg(u, c0 - .05, c0)); w.pside = i % 2 ? -1 : 1;
    if (u < a) { A.lh = ['hatch', pul(u, a * .08, a * .4, a * .8, a)]; A.lp = 'hook'; }
    else if (on) { const o = off(x); A.lh = ['ptop', i === 0 && x < .2 ? seg(x, 0, .2) : i === c - 1 && x > .86 ? 1 - .6 * seg(x, .86, 1) : 1]; A.lo = o; A.lp = 'pinch'; A.lq = 'over'; A.shell = x < .8; A.sin = 0; }
    else { A.lh = ['hatch', pul(u, b, c0 - .055, c0 + .02, c0 + (1 - c0) * .4)]; A.lfrom = u < c0 - .055 ? 'ptop' : null; A.lp = 'palm'; if (empty) { const k = pul(u, 1 - (1 - c0) * .5, 1 - (1 - c0) * .34, 1 - (1 - c0) * .28, 1 - (1 - c0) * .08); A.pump = k; A.bolt = k; } }
  };
  f.a = a; f.step = step; f.p = p; f.c0 = c0of(b, empty); f.k0 = 1 - (1 - f.c0) * .42; f.k1 = 1 - (1 - f.c0) * .12; f.lid0 = a * .5; return f;
}
const c0of = (b, e) => b + (1 - b) * (e ? .28 : .5);
/* ---------- belts, in the order of the manual: (empty: handle back and forward) · cover up · old box off · new box on · first round drawn over and laid in the tray · cover slapped shut ----------
   the gun is brought up once, canted so that the tray faces the eye, and stays there: only the hits move it */
function belt(w, E) {
  return get(w, 'bl' + E, () => {
    const p = profile(w), H = w.s.hatch, sd = H && H.side, z = [0, 0, 0, 0, 0, 0], y = p.yaw * .5, a0 = E ? .17 : 0, m = (v) => a0 + (1 - a0) * v, bk = sd ? 0 : Math.max(0, -2.6 - H.x) * .021, right = w.chK === 'right';
    const W = sd ? [-.05, .08, -.05, .2, .15 + y, -.56] : [-.085, .03, -.075 - bk, .27, .26 + y, -.5], k = (v, d, s = 1) => [m(v), W.map((q, i) => q * s + ((d || [])[i] || 0))];
    const pose = curve([[0, z]].concat(E ? [[.045, [-.03, .012, -.05, .07, .06, right ? .1 : -.16]], [.085, [-.045, .008, -.085, .05, .07, right ? .12 : -.18]], [.112, [-.03, .014, -.04, .09, .06, right ? .1 : -.16]], [a0, [-.045, .012, -.07, .1, .12, -.14]]] : [[.03, [0, -.006, .002, -.02, 0, .02]]], [
      k(.1, [0, -.004, 0, -.02, 0, .02]), k(.15, [0, .004, .006, .035, 0, .01]), k(.2), k(.27, [0, .002, 0, 0, 0, -.02]), k(.305, [.004, -.01, 0, -.035, .015, .03]), k(.38, [0, .004, 0, .01, 0, 0]), k(.5, [0, 0, 0, 0, 0, -.015]), k(.545, [0, .014, 0, .045, -.01, -.02]), k(.59), k(.68, [0, -.002, 0, .01, .01, .015]), k(.735, [0, -.007, 0, -.02, 0, .01]), k(.79), k(.845, [0, .004, 0, .02, 0, 0]), k(.872, [0, -.02, .004, -.075, 0, .02]), k(.91, [0, .003, 0, .01, 0, 0], .92), [1, z]]));
    const mag = curve([[0, z], [m(.285), z], [m(.305), [1.2, -.6, -.4, -.03, 0, .03]], [m(.345), [6, -9, -7, .14, 0, -.12]], [m(.4), [16, -34, -20, .5, -.2, -.3]], [m(.425), [16, -34, -20, .4, -.2, -.3]], [m(.49), [5, -8, -6.4, .14, -.04, -.1]], [m(.525), [.8, -1.9, -.9, .03, 0, -.02]], [m(.545), z], [1, z]]);
    const lid = curve([[0, 0], [m(.105), 0], [m(.125), .22], [m(.165), .99], [m(.18), 1.035], [m(.205), .985], [m(.23), 1], [m(.815), 1], [m(.838), .86], [m(.868), 0], [1, 0]]);
    const f = (u, A) => {
      const v = (u - a0) / (1 - a0); put(A, pose(u)); A.hatch = Math.max(0, lid(u)); A.mv = mag(u);
      /* 0 in the tray, 1 in the hand, 2 over the side of the box: the old belt is pulled out with its box, the new one is laid by hand */
      A.drape = v < .42 ? 2 * seg(v, .265, .33) : v < .6 ? 2 : v < .675 ? 2 - seg(v, .6, .675) : 1 - seg(v, .675, .735);
      if (E && v < 0) { const c = drive(u, .062, .088, .1, .02), q = pul(u, .012, .058, .13, a0 + .01), h = right ? 'rh' : 'lh'; A[h] = ['charge', q]; if (right) { A.rp = 'rake'; A.rq = 'rakeR'; } else if (w.P.charge) { A.lp = 'rake'; A.lq = w.rk; } A.charge = c; A.bolt = Math.max(A.bolt, c); return; }
      if (v < .165) { A.lh = ['hatch', seg(v, .01, .1)]; A.lp = 'hook'; } else if (v < .57) { A.lh = ['magg', seg(v, .165, .262)]; if (v < .262) A.lfrom = 'hatch'; } else if (v < .79) { A.lh = ['belt', seg(v, .57, .615)]; if (v < .615) A.lfrom = 'magg'; A.lp = v > .738 ? 'palm' : 'pinch'; A.lup = v > .738 ? 1.1 - .7 * pul(v, .75, .764, .768, .785) : 0; } else { A.lh = ['hatch', pul(v, .79, .83, .885, .985)]; if (v < .83) A.lfrom = 'belt'; A.lp = 'palm'; }
      A.arc = A.lh ? .3 * Math.sin(Math.PI * A.lh[1]) : 0;
    };
    f.m = m; f.a0 = a0; f.p = p; return f;
  });
}
/* ---------- Kalashnikov family, magazine empty ---------- */
const AK = [[/RPK|Kastov LSW|Sokol 545|PU-21/, 'rpk'], [/Saiga|Vepr/, 'sg'], [/AKS-74U|Vityaz/, 'krink'], [/AK-12|AN-94 \(MWIII\)|KRS|RK-9|AK-105/, 'mod'], [/AK-74|AEK|AN-94/, '74'], [/AK-47|AK-103/, 'akm']];
export function akFam(w) { if (w.s.pistol || w.top || w.side || !w.s.mc) return null; const b = w.D.mb; if (!b || ['drum', 'twin'].includes(b.k)) return null; const f = AK.find((q) => q[0].test(w.id)); return f ? f[1] : null; }
/* toss = the empty is unlatched with the thumb, rocked out and thrown away · knock = the fresh magazine's front edge hits the catch and sweeps the empty out · keep = lowered and kept
   hand on the handle: over = left hand over the top cover · under = left hand under the receiver · right = the firing hand, for the heavy guns that lie on the left arm */
const AKP = {
  akm: { out: 'toss', ch: 'over', roll: 1, slow: 1, hook: .62, kick: 1.15 }, 74: { out: 'knock', ch: 'over', roll: .92, slow: .97, hook: .55, kick: 1 }, mod: { out: 'knock', ch: 'under', roll: .84, slow: .94, hook: .5, kick: .9 },
  krink: { out: 'knock', ch: 'under', roll: 1.16, slow: .9, hook: .66, kick: .8 }, rpk: { out: 'keep', ch: 'over', roll: .72, slow: 1.08, hook: .46, kick: 1.3 }, sg: { out: 'toss', ch: 'over', roll: .8, slow: 1, hook: .5, kick: 1.2 } };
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
      else { const v = pul(u, t.off + .002, t.on, t.go + .03, t.home), ch = drive(u, t.on + .006, t.back, t.go, .017); if (k.ch === 'right') { A.rh = ['charge', v]; A.lh = ['magg', pul(u, 0, .01, t.go + .03, t.home + .03)]; } else { A.lh = ['charge', v]; if (u < t.on) A.lfrom = 'magg'; A.lp = 'hook'; A.lq = k.ch === 'under' ? 'uhook' : 'over'; } A.bolt = ch; A.charge = ch; if (u >= t.go) { A.hold = 1.05 + .12 * seg(u, t.go, t.go + .03); A.relax = 1; } A[k.ch === 'right' ? 'arcr' : 'arc'] = (k.ch === 'under' ? .9 : .3) * Math.sin(Math.PI * v); }
    };
    f.far = Array.from(mag(t.sw)); f.t = t; f.p = p; f.fam = fam; f.k = k;
    f.ev = (x) => (knock ? [[.004, () => x.stay()], [t.sw - .03, () => x.snd.play('cloth')], [t.sw, () => x.nm()], [t.hit, () => { x.snd.play('mode'); x.snd.play('out'); x.kick(.06, .14); }], [t.hit + .016, () => x.letgo({ v: [-.35, -.35, -.85], w: [-7, 1.2, -1.5] })]] : [[t.rel - .012, () => x.snd.play('mode')], [t.rel + .02, () => x.snd.play('out')], ...(k.out === 'toss' ? [[t.out + .012, () => { x.letgo({ v: [-1.15, -.1, -.25], w: [2.2, 3, 5] }); x.snd.play('cloth'); }]] : [[t.out + .05, () => x.snd.play('cloth')]]), [t.sw, () => x.nm()]]).concat([[t.hook, () => x.snd.play('shell')], [t.seat, () => { x.snd.play('in'); x.kick(.12, .2); x.fill(); }], [t.on + .02, () => x.snd.play('back')], [t.go + .015, () => { x.snd.play('fwd'); x.shut(); x.kick(-.26, -.25); }], [t.home - .02, () => x.snd.play('cloth')]]);
    return f;
  });
}
export const CLIPS = { rifle, pistol, shells, twinTop, belt, ak };
