/* inspect2.js — three further inspections, built from what the weapon is (mech.js) and what is in it now.
   mechSteps  the working parts: action, magazine well, gas system or locking, fire selector, feed. The order and the parts differ with the operating system, the feed, the handle and the weapon itself
   magSteps   the magazine or whatever holds the ammunition, decided by its state: full, part used, empty with a round chambered, empty, taken out
   cartPlan   one cartridge from the pouch, turned in front of the eye and put back
   None of them changes a count. While rounds could still be picked up or thrown out the action is only drawn part of the way; it goes all the way back only on an empty weapon, and an action that is locked open is left open. */
import { K, gunStep, anchors, seg, pul } from './inspect.js';
import { INS } from './profiles.js';
import { mech, state } from './mech.js';
const seed = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); h ^= h >>> 13; h = Math.imul(h, 1274126177); return (h ^ (h >>> 16)) >>> 0; };
export const P2 = { sv: [.03, .125, .04, .1, .98, .02], portR: [-.13, .045, -.13, .2, -.6, .62], port: [-.1, .07, -.02, .22, -.66, .5], portL: [-.05, .06, -.05, .34, .06, .3], portT: [-.06, .03, -.05, .42, -.4, .34], slide: [-.055, .085, .05, .34, -.7, .36], well: [.035, .07, -.15, .16, .66, -.92], wellP: [.01, .095, -.02, .3, .5, -.95], sel: [.01, .075, -.01, .2, .74, .04], gas: [-.02, .05, -.19, .14, -.5, .3], gasL: [.0, .06, -.2, .12, .56, -.2], gate: [.015, .035, -.24, .2, .5, -.5], face: [-.085, .085, -.17, .3, -.4, .36], feed: [-.03, -.03, -.2, .24, .42, -.16], brk: [-.05, .02, -.1, .86, -.2, .1], lug: [-.09, .05, -.1, .2, -.66, .4], cyl: [-.03, .07, .02, .42, .5, .26], gap: [-.085, .075, -.02, .1, -.72, .24], rear: [-.05, .02, -.24, .08, -.95, .16], coil: [-.05, .05, -.2, .3, -.5, .36], show: [.02, .055, -.1, .22, -.12, -.3], low: [.05, -.035, -.05, -.1, .3, .22] };
export const NAME2 = { sv: 'ดูกลไก Super V ข้างใน', ac: 'ดึงกลไกดูรังเพลิง', wl: 'ดูช่องแม็ก', wi: 'ใส่แม็กคืน', sl: 'เช็คคันบังคับยิง', gs: 'ดูระบบก๊าซ', rl: 'ดูท่อคันรั้ง', br: 'ดูลำกล้องกับตัวขัดกลอน', bf: 'ดูหน้าลูกเลื่อน', pu: 'รูดปั๊มดูตัวป้อน', lv: 'โยกคานดูกลไก', gt: 'ดูช่องบรรจุ', bk: 'หักลำดูท่อลำ', lg: 'ดูตัวขัดกลอน', cy: 'หมุนโม่ทีละช่อง', gp: 'ดูช่องว่างโม่กับลำกล้อง', ft: 'เปิดฝาดูรางป้อน', bb: 'ดูลำกล้องกับขาทราย', tb: 'ดูท้ายท่อ', co: 'ดูขดลวด', st: 'ดูสายและร่อง', mg: 'ถอดแม็กออกดู', op: 'ดูกลไกที่ค้างเปิด', ex: 'ดึงดูรังเพลิงว่าง', ck: 'แง้มดูนัดในรังเพลิง', nw: 'ดูช่องแม็กที่ว่าง', b1: 'หยิบกระสุนหนึ่งนัด', b2: 'ดูหัวกระสุนและปลอก', b3: 'ดูจานท้าย', b4: 'เก็บกระสุน' };
/* a: the letter whose sounds fit (audio/engine.js) */
export const S = (x, a, k, d, f, ev) => ({ x, a, k, d, f, ev: ev || [], n: NAME2[x] });
/* working the action by whatever this weapon has for it. q = how far, hold = share of the step spent looking */
export function action(w, x, q, slow = 1) {
  const P = w.P, man = w.s.man, c = (v) => pul(v, .24, .38, .74, .84), ev = [[.27, 'back'], [.8, 'fwd']], tilt = (v, A) => { A.rz += .1 * Math.sin((v - .4) * 9) * pul(v, .4, .46, .66, .74); A.rx += .05 * pul(v, .42, .5, .64, .74); };
  if (!q) return S(x, 'c', w.s.pistol ? P2.slide : w.chK === 'left' || w.chK === 'top' ? P2.portT : P2.port, 1.5 * slow, (v, A) => { A.look = 1; A.rz += .1 * Math.sin(v * 6.3); A.rx += .05 * Math.sin(v * 3.1); });
  if (man === 'bolt') return S(x, 'b', P2.face, 2.5 * slow, (v, A) => { A.rh = ['bolt', pul(v, .06, .17, .9, 1)]; A.rp = 'pinch'; A.brot = pul(v, .18, .27, .82, .9); A.bolt = Math.max(A.bolt, q * pul(v, .27, .42, .68, .8)); A.look = A.bolt > .2 ? 1 : 0; tilt(v, A); }, [[.21, 'mode'], [.3, 'back'], [.79, 'fwd'], [.87, 'mode']]);
  if (man === 'pump' && P.pump) return S(x, 'u', P2.port, 2.1 * slow, (v, A) => { const e = c(v) * q; A.pump = e; A.bolt = Math.max(A.bolt, e); A.look = e > .1 ? 1 : 0; tilt(v, A); }, ev);
  if (man === 'lever' && P.lever) return S(x, 'v', P2.portT, 2.2 * slow, (v, A) => { const e = c(v) * q; A.lever = e; A.bolt = Math.max(A.bolt, e); A.look = e > .1 ? 1 : 0; tilt(v, A); }, ev);
  if (w.s.pistol && P.slide) return S(x, 'p', P2.slide, 1.9 * slow, (v, A) => { A.lh = ['slide', pul(v, .08, .2, .88, .98)]; A.lp = 'pinch'; A.lq = 'over'; A.slideX = c(v) * q * .86; A.look = A.slideX > .1 ? 1 : 0; A.rz += .06 * pul(v, .42, .5, .64, .74); }, ev);
  if (P.charge) { const k = w.chK, side = k === 'left' ? P2.portL : k === 'top' ? P2.portT : k === 'rear' ? P2.portR : P2.port; return S(x, 'c', side, 2.2 * slow, (v, A) => { A.lh = ['charge', pul(v, .08, .2, .88, .98)]; A.lp = k === 'right' ? 'pinch' : 'rake'; A.lq = k === 'right' ? 'over' : w.rk; const e = c(v) * q; A.charge = Math.max(A.charge, e); A.bolt = Math.max(A.bolt, e); A.look = e > .1 ? 1 : 0; A.rz -= .16 * pul(v, .4, .5, .66, .76); A.rx += .05 * pul(v, .42, .5, .64, .74); }, ev); }
  if (P.bolt) return S(x, 'b', P2.port, 2.2 * slow, (v, A) => { A.lh = ['bolt', pul(v, .08, .2, .88, .98)]; A.lp = 'pinch'; A.lq = 'over'; const e = c(v) * q; A.bolt = Math.max(A.bolt, e); A.look = e > .1 ? 1 : 0; A.rz += .06 * pul(v, .42, .5, .64, .74); }, ev);
  return S(x, 'c', P2.port, 1.4 * slow, (v, A) => { A.look = 1; A.rz += .1 * Math.sin(v * 6.3); });
}
/* how far the action may go without disturbing a round */
const reach = (w) => (w.open ? 0 : w.ammo > 0 ? .42 : 1);
/* the magazine goes out and down, the underside turns to the eye, the magazine goes back */
const rocks = (w) => (INS[w.id] ? INS[w.id].seq.includes('k') : false), behind = (w) => w.D.mb && w.D.mb.x < w.tr[0] - 3, big = (w) => w.D.mb && ['drum', 'twin'].includes(w.D.mb.k);
const round = (w, v, A, a, b) => { if (!behind(w)) return; const g = Math.max(pul(v, a - .02, a + .06, a + .065, a + .14), pul(v, b - .02, b + .05, b + .055, b + .12)); A.lo = [0, -8 * g, -6 * g]; };
export function well(w, x) {
  if (w.noMag) return S(x, 'f', w.s.pistol ? P2.wellP : P2.well, 1.5, (v, A) => { A.rz -= .1 * Math.sin(v * 3.1); A.rx += .06 * Math.sin(v * 5); });
  /* two steps that belong together: out and look, then the gun is level again before the hand comes back with the magazine */
  const rk = rocks(w), hold = (A) => { A.lp = big(w) ? 'rest' : 'wrap'; }, a = S(x, 'm', w.s.pistol ? P2.wellP : P2.well, 1.9 + (big(w) ? .3 : 0), (v, A) => { A.lh = ['mag', seg(v, .04, .16)]; hold(A); A.rock = rk ? seg(v, .16, .28) : 0; A.mag = seg(v, rk ? .27 : .21, .46); A.rz -= .12 * pul(v, .5, .66, .8, .97); A.rx += .07 * Math.sin((v - .46) * 7) * pul(v, .5, .56, .86, .97); round(w, v, A, .04, 2); }, [[.22, 'out'], [.5, 'cloth']]);
  a.next = S('wi', 'm', P2.show, 1.25 + (big(w) ? .25 : 0), (v, A) => { A.lh = ['mag', 1 - seg(v, .9, 1)]; hold(A); A.rock = rk ? 1 - seg(v, .76, .86) : 0; A.mag = 1 - seg(v, .3, rk ? .72 : .78); A.py -= .012 * pul(v, .74, .79, .8, .9); round(w, v, A, 2, .84); }, [[.78, 'in']]); return a;
}
const selector = (w, h) => { const n = Math.max(1, Math.min(3, w.modes ? w.modes.length : 1)), T = Array.from({ length: n + 1 }, (_, i) => .3 + i * (.42 / n)); return S('sl', 'f', P2.sel, .95 + .22 * n, (v, A) => { A.rp = 'sel'; let q = 0; for (const t of T) q = Math.max(q, pul(v, t - .06, t, t + .01, t + .08)); A.wig2 = .12 * q; A.rz += (h & 1 ? .08 : -.06) * Math.sin(v * 3.1); }, T.map((t) => [t, 'mode'])); };
/* the supporting hand runs forward along the fore-end to the gas block, the trunnion or the front sight, and back */
const along = (w, N, x, k, d) => { const far = Math.max(2, Math.min(17, (N.bip ? N.bip.x : N.fore.x + 8) - N.fore.x)); return S(x, 'g', k, d, (v, A) => { A.lh = ['fore', pul(v, .02, .12, .9, 1), far * pul(v, .16, .44, .62, .86)]; A.lp = N.foreK; A.lq = N.foreK === 'cup' ? 'under' : 'side'; A.pz += .05 * pul(v, .2, .46, .6, .86); A.ry += .1 * Math.sin(v * 3.1); }, [[.18, 'cloth'], [.46, 'in']]); };
const look = (x, a, k, d, r = .1) => S(x, a, k, d, (v, A) => { A.rz += r * Math.sin(v * 4.4); A.rx += .4 * r * Math.sin(v * 3.1); A.look = 1; });
/* cover up and held up, the gun rolled to look along the feed tray, cover down with the heel of the hand */
export const cover = (w) => S('ft', 'e', P2.feed, 4, (v, A) => { A.hatch = Math.max(A.hatch, .84 * (seg(v, .13, .25) - seg(v, .76, .83))); const on = v < .3 ? pul(v, .02, .1, .26, .3) : v > .66 ? pul(v, .66, .73, .84, .97) : 0; if (on > 0) { A.rh = ['hatch', on]; A.rp = v < .4 ? 'hook' : 'palm'; A.rq = 'over'; } A.rz += .22 * pul(v, .3, .42, .52, .66); A.rx += .12 * pul(v, .32, .44, .56, .68); A.pz += .03 * pul(v, .3, .44, .56, .68); A.look = 1; const hit = pul(v, .825, .83, .833, .86); A.py -= .012 * hit; A.rx -= .035 * hit; }, [[.11, 'mode'], [.36, 'cloth'], [.83, 'fwd']]);
const cylinder = (w) => { const n = Math.max(3, Math.min(8, w.s.cyl ? 6 : w.mag)), T = Array.from({ length: n }, (_, i) => .34 + i * (.4 / n)); return S('cy', 'y', w.s.cyl ? K.og : P2.cyl, w.s.cyl ? 2.3 : 3, (v, A) => { if (w.s.cyl) { A.lh = ['cyl', pul(v, .08, .22, .84, 1), 0]; A.lp = 'open'; } else { A.swing = pul(v, .1, .22, .84, .93); A.lh = ['cyl', pul(v, .05, .16, .9, 1), 0]; A.lp = 'rest'; A.rx += .16 * pul(v, .22, .32, .76, .84); } let s = 0; for (const t of T) s += seg(v, t - .02, t + .015); A.spin = s; A.look = 1; }, T.map((t) => [t, 'mode']).concat(w.s.cyl ? [] : [[.1, 'mode'], [.92, 'fwd']]).sort((a, b) => a[0] - b[0])); };
export const barrels = (w) => S('bk', 'o', P2.brk, 2.9, (v, A) => { A.brk = pul(v, .12, .27, .78, .9); A.rx += .2 * A.brk; A.rz += .16 * Math.sin((v - .3) * 9) * pul(v, .32, .4, .64, .74); A.pz += .03 * pul(v, .32, .44, .6, .74); A.look = A.brk; }, [[.13, 'mode'], [.26, 'cloth'], [.88, 'fwd']]);
/* the loading port, turned only as far as needed: the arm stays below the picture */
const gate = (w) => (w.s.tubes || w.feed === 'cyl' ? S('gt', 'f', w.s.tubes ? P2.portT : P2.port, 1.3, (v, A) => { A.look = 1; A.rz += .12 * Math.sin(v * 4.4); }) : S('gt', 'n', P2.gate, 1.7, (v, A) => { A.lh = ['gate', pul(v, .1, .3, .56, .8)]; A.lp = 'pinch'; A.gate = 1; A.wig = pul(v, .32, .37, .48, .54) * .12; A.rz -= .1 * pul(v, .3, .42, .56, .76); }, [[.38, 'shell']]));
/* one order per kind of mechanism and a turn of it per weapon */
export function mechSteps(w) {
  const m = mech(w), N = anchors(w), h = seed(w.id), q = reach(w), det = (w.kind === 'mag' || w.kind === 'clip') && !!w.D.mb && !w.D.mb.belt && !(w.s.hatch && w.kind === 'belt'), hasSel = !w.s.launcher && !w.s.rev, slow = .92 + (h % 17) / 100, wl = det ? well(w, 'wl') : null, ac = action(w, 'ac', q, slow), sl = selector(w, h), gs = (x = 'gs', k = h & 4 ? P2.gas : P2.gasL, d = 1.5 + (h % 5) * .08) => along(w, N, x, k, d); let L;
  switch (m.op) {
    case 'rev': case 'turn': L = [cylinder(w), look('gp', 'f', P2.gap, 1.4)]; break;
    case 'brk': L = w.s.gl || w.s.launcher ? [barrels(w), look('lg', 'f', P2.lug, 1.3)] : [look('lg', 'f', P2.lug, 1.2), barrels(w)]; break;
    case 'rocket': case 'tube': L = [look('tb', 's', P2.rear, 1.7), selector(w, h)]; break;
    case 'str': L = [look('st', 'a', P2.portT, 1.8, .14), sl]; break;
    case 'em': L = [look('co', 'M', P2.coil, 1.8, .13), ac, sl]; break;
    case 'bolt': case 'air': ac.n = NAME2.bf; ac.x = 'bf'; L = [ac, wl || (w.kind === 'clip' ? null : null), h & 1 ? sl : gs('br', P2.gas, 1.4)]; break;
    case 'lever': ac.n = NAME2.lv; ac.x = 'lv'; L = [ac, w.kind === 'shells' ? gate(w) : wl, look('br', 'M', K.M, 1.1)]; break;
    case 'pump': ac.n = NAME2.pu; ac.x = 'pu'; L = [w.kind === 'shells' && w.feed !== 'cyl' ? gate(w) : wl, ac, sl]; break;
    case 'superv': L = [S('sv', 'c', P2.sv, 5.2, (v, A) => { A.cut = pul(v, .08, .17, .88, .97); const u = seg(v, .2, .84) * 3; A.bolt = Math.max(A.bolt, u > 0 && u < 3 ? Math.pow(Math.sin(Math.PI * (u % 1)), 2) : 0); A.look = 1; A.rz += .03 * Math.sin(v * 5); }, [[.24, 'back'], [.36, 'fwd'], [.45, 'back'], [.57, 'fwd'], [.66, 'back'], [.79, 'fwd']]), ac, wl, sl]; break;
    case 'roller': L = [gs('rl', P2.gasL, 1.3), ac, wl, sl]; break;
    case 'mgr': L = [w.s.hatch ? cover(w) : null, ac, gs('br', P2.gas)]; break;
    case 'recoil': L = w.s.pistol ? [wl, ac, sl] : [gs('br', P2.gas), ac, wl, sl]; break;
    case 'blow': L = m.bolt === 'open' ? [wl, ac, sl] : [ac, wl, sl]; break;
    case 'di': L = [ac, sl, wl, gs()]; break;
    case 'tilt': L = [gs(), wl, ac, sl]; break;
    default: L = [wl, ac, gs(), sl];
  }
  if (w.kind === 'belt' && m.op !== 'mgr') L = [w.s.hatch ? cover(w) : wl, ac, gs(h & 1 ? 'bb' : 'gs'), sl]; if (w.kind === 'shells' && !['pump', 'lever', 'rev'].includes(m.op)) L = [w.feed !== 'cyl' ? gate(w) : look('gt', 'f', P2.port, 1.2), ac, gs(), sl];
  L = L.filter(Boolean); if (!hasSel) L = L.filter((s) => s.x !== 'sl' || m.op === 'tube' || m.op === 'rocket');
  /* the same family, another weapon: another starting point, and the shortest look is left out on small guns */
  if (L.length > 3) { const r = (h >>> 5) % L.length; L = L.slice(r).concat(L.slice(0, r)); if ((h >>> 9) % 3 === 0 && L.length > 3) L = L.filter((s) => s.x !== 'gs' && s.x !== 'bb'); } else if (L.length === 3 && (h >>> 7) & 1 && !['rev', 'turn'].includes(m.op)) L = [L[1], L[0], L[2]];
  L = L.flatMap((s) => (s.next ? [s, s.next] : [s])); L.forEach((s, i) => { s.k = s.k.slice(); s.k[4] += (((h >>> (i * 3)) & 7) - 3.5) * .018; s.k[5] += (((h >>> (i * 3 + 2)) & 7) - 3.5) * .016; }); return L;
}
/* what the magazine looks like now decides what the hands do */
export function magState(w) { const s = state(w); if (w.kind === 'mag' || w.kind === 'belt' || w.kind === 'clip') { const n = s.mag ? s.mag.n : Math.max(0, w.ammo); if (s.mag && !s.mag.in) return 'removed'; if (n >= w.mag || w.ammo >= w.mag) return 'full'; if (n > 0) return 'part'; return s.chamber === 'live' ? 'last' : 'empty'; } return w.ammo >= w.mag ? 'full' : w.ammo > 0 ? 'part' : 'empty'; }
export function magSteps(w) {
  const z = magState(w), N = anchors(w), k = w.kind, chk = () => action(w, w.ammo > 0 ? 'ck' : w.open ? 'op' : 'ex', reach(w)); let L;
  if (k === 'belt' && w.s.hatch && z !== 'removed') { const e = gunStep('e', w, N); e.a = 'e'; e.n = z === 'empty' ? 'ฝาเปิด รางว่าง' : null; L = [e]; if (z === 'empty') { const f0 = e.f; e.f = (v, A) => { f0(v, A); if (A.rh && A.rh[0] === 'belt') A.rh = null; A.wig2 = 0; }; e.ev = e.ev.filter((q) => q[1] !== 'case'); L.push(chk()); } }
  else if (z === 'removed') L = [well(w, 'nw'), chk()];
  else if (['mag', 'belt'].includes(k) && w.D.mb) {
    const rk = rocks(w), dr = big(w), box = w.D.mb.belt, low = z === 'empty' || z === 'last', d = { full: 2.4, part: 3, last: 3, empty: 3.1 }[z] + (dr ? .5 : 0);
    const mg = S('mg', 'm', P2.show, d, (v, A) => { A.lh = ['mag', pul(v, .03, .11, .94, 1)]; A.lp = dr || box ? 'rest' : 'wrap'; A.rock = rk ? pul(v, .12, .18, .91, .95) : 0; A.mag = pul(v, rk ? .17 : .13, .28, .8, .92); A.show = pul(v, .2, .35, .7, .83); A.turn = low ? .55 * pul(v, .36, .46, .62, .7) : seg(v, .44, .62); if (box) A.drape = 2 * Math.min(1, A.mag * 2.5);
      if (z === 'part') { /* weighed in the hand */ const b = Math.sin((v - .5) * 38) * pul(v, .5, .53, .64, .68); A.tug = .9 * b * A.show; } if (low) { A.tipm = .5 * A.show; A.py -= .012 * A.show; } else A.py += .01 * A.show; round(w, v, A, .03, .9); }, [[.14, 'out'], [.31, 'cloth'], [.92, 'in']].concat(z === 'part' ? [[.56, 'cloth']] : []).sort((a, b) => a[0] - b[0]));
    L = z === 'empty' ? (w.open ? [chk(), mg] : [mg, chk()]) : z === 'last' ? [mg, chk()] : [mg];
  } else if (k === 'cyl' || k === 'mgl') L = [cylinder(w)]; else if (k === 'brk') L = [barrels(w)]; else if (k === 'rocket') L = w.ammo > 0 ? [{ ...gunStep('r', w, N), a: 'r' }] : [look('tb', 's', P2.rear, 1.6)]; else if (k === 'tube' || k === 'string') L = [look(k === 'tube' ? 'tb' : 'st', 's', k === 'tube' ? P2.rear : P2.portT, 1.7)];
  else if (k === 'shells') { const g = gate(w); L = z === 'empty' ? [g, chk()] : [g, action(w, 'ck', reach(w), .8)]; } else L = [action(w, w.ammo > 0 ? 'ck' : 'ex', reach(w))];
  return { L, z };
}
/* one cartridge: hand to the pouch, up in front of the eye, turned, its base shown, back. A.cart = [held 0…1, roll, wrist] */
export function cartPlan(w, len) {
  const h = seed(w.id), D = 5.4 + Math.min(1.2, len / 12), T = [.13, .3, .56, .74, .86], big2 = len > 11 ? 1 : 0, f = (u, A) => { const dip = pul(u, .02, .16, .84, .99), up = seg(u, T[0], T[1]) - seg(u, T[3], T[4]), k = P2.low, s = w.s.pistol ? .75 : 1; A.px += k[0] * s * dip; A.py += (k[1] - .02 * big2) * dip; A.pz += k[2] * dip; A.rx += k[3] * dip; A.ry += k[4] * dip; A.rz += k[5] * dip;
    A.lh = ['cart', Math.min(seg(u, 0, .11), 1 - seg(u, .88, 1)), up]; A.lp = 'pinch'; const b = seg(u, T[2] - .06, T[2] + .04) - seg(u, T[3] - .07, T[3] + .01); A.cart = [u > .1 && u < .885 ? 1 : 0, 6.283 * (.55 * seg(u, .28, .5) + .35 * b) + (h % 7) * .2, b, .12 * Math.sin((u - .3) * 14) * pul(u, .3, .36, .5, .56)]; A.look = 0; };
  return { D, f, ev: [[0, 'cloth'], [.1, 'shell'], [.2, 'cloth'], [.42, 'case'], [T[2], 'case'], [.87, 'cloth']], steps: [['b1', 0], ['b2', T[1] - .03], ['b3', T[2] - .05], ['b4', T[3]]].map(([x, u]) => ({ x, a: 'c', n: NAME2[x], u })), seq: 'b1 b2 b3 b4' };
}

/* an empty gun, looked at as an empty gun: first it is weighed, it has become light; then what holds the ammunition and the place where a round would lie, each kind in its own way; and a last gesture that differs from gun to gun. The action is only worked where there is nothing left to throw out, and everything is put back as it was: no round comes or goes */
Object.assign(NAME2, { hf: 'ชั่งน้ำหนัก เบากว่าเดิม', pk: 'เอียงดูรังเพลิงว่าง', tp: 'ตบก้นแม็ก', tt: 'พลิกดูอีกด้าน', sh: 'เขย่าฟังเสียง', dn: 'ลดปืนลงแล้วส่ายหน้า' });
export function emptySteps(w) {
  const h = seed(w.id + '|e'), k = w.kind, N = anchors(w), base = magSteps(w).L, det = ['mag', 'belt'].includes(k) && w.D.mb && !w.noMag, pist = !!w.s.pistol, heavy = ['lmg', 'sn', 'ln'].includes(w.cls), T = heavy ? 1.15 : pist ? .85 : 1;
  const heft = S('hf', 'f', h & 1 ? [.0, .05, -.06, .2, .34, .1] : [-.03, .03, -.05, .14, -.3, -.14], 1.15 * T, (v, A) => { const b = Math.sin((v - .2) * (heavy ? 13 : 17)) * pul(v, .2, .3, .62, .8); A.py += (heavy ? .012 : .02) * b; A.rx += .05 * b; A.rz += (h & 1 ? -.05 : .05) * b; }, [[.3, 'cloth'], [.58, 'cloth']]);
  const peek = S('pk', 'c', pist ? P2.slide : w.chK === 'left' ? P2.portL : P2.portR, 1.25 * T, (v, A) => { A.rz += .2 * pul(v, .2, .42, .6, .85); A.ry -= .14 * Math.sin(v * 3.1); A.look = 1; });
  const last = [S('tp', 'd', P2.show, 1.05 * T, (v, A) => { A.lh = ['under', pul(v, .06, .26, .84, 1)]; A.lp = 'open'; A.lq = 'under'; const q = Math.max(pul(v, .36, .42, .43, .52), pul(v, .58, .64, .65, .74)); A.py += .012 * q; A.rx += .02 * q; }, [[.41, 'in'], [.63, 'in']]), S('tt', 'f', P2.sel, 1 * T, (v, A) => { A.rz += .3 * Math.sin(v * 3.1); A.ry += .1 * Math.sin(v * 6.2); }, [[.2, 'cloth']]), S('sh', 'f', K.T, 1 * T, (v, A) => { const b = Math.sin(v * 46) * pul(v, .25, .34, .56, .7); A.px += .006 * b; A.rz += .05 * b; }, [[.3, 'cloth'], [.46, 'cloth']]), S('dn', 'f', [.02, -.07, -.06, -.26, .3, .1], 1.05 * T, (v, A) => { const b = Math.sin(v * 15) * pul(v, .25, .4, .6, .8); A.ry += .09 * b; }, [[.15, 'cloth']])];
  const end = det ? last[h % 4] : last[1 + (h % 3)], L = []; void N;
  /* slide or bolt caught open: one sees it at once, so that comes first */ if (w.open && !w.s.man) L.push(...base, heft, end); else if (['cyl', 'mgl', 'brk', 'shells'].includes(k)) L.push(heft, ...base, end); else if (k === 'rocket' || k === 'tube' || k === 'string') L.push(heft, ...base, last[1]); else L.push(heft, ...base, ...(h & 2 ? [peek] : []), end);
  return L;
}
