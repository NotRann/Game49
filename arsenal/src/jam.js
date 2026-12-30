/* jam.js — what can go wrong with each kind of mechanism, how likely it is, how it looks, and how it is put right.
   A fault is one word on the weapon (w.fault); mech.js refuses to fire while it is there. Rounds are only ever lost where one is thrown on the ground: see `lost`.
   stove  the empty case is caught in the port      feed  a live round stands nose-up in the way      dud   the round does not go off
   seat   the magazine is not fully home, the bolt closed on nothing      batt  the bolt stops short of closed
   belt   the belt lies crooked in the feed tray     lift  a shell hangs on the lifter                 trig  launcher: the trigger group did not strike */
import { mech } from './mech.js';
import { detach } from './mags.js';
import { action, well, cover, barrels, S, P2 } from './inspect2.js';
import { seg, pul } from './inspect.js';
export const LEVELS = ['off', 'low', 'high'], RATE = { off: 0, low: 1 / 1800, high: 1 / 200 }, REST = { shots: 40, s: 12 };
const AUTO = ['di', 'gas', 'tilt', 'roller', 'delay', 'superv', 'blow', 'recoil', 'mgr'];
export const NAME = { stove: 'ปลอกกระสุนคาช่องคัด', feed: 'กระสุนขัดลำ', dud: 'กระสุนด้าน', seat: 'แม็กเข้าไม่สุด', batt: 'ลูกเลื่อนปิดไม่สนิท', belt: 'สายกระสุนขัด', lift: 'ลูกค้างบนแผ่นป้อน', trig: 'ชุดลั่นไกไม่ทำงาน' };
export const HOW = { stove: 'ดึงคันรั้งให้ปลอกหลุด', feed: 'ถอดแม็ก ดึงคันรั้งเอานัดที่ขัดออก แล้วใส่แม็กคืน', dud: 'คัดนัดที่ด้านทิ้ง', seat: 'ดันแม็กให้สุดแล้วดึงคันรั้ง', batt: 'ดันลูกเลื่อนให้ปิดสนิท', belt: 'เปิดฝา จัดสายใหม่ แล้วปิดฝา', lift: 'ถอยปั๊มแล้วดันลูกเข้าที่', trig: 'ขึ้นไกใหม่' };
/* how far the action stands open while the fault is there */
export const OPEN = { stove: .4, feed: .52, batt: .14, lift: .34 };
/* which faults this weapon can have, with their share. Nothing is given to a mechanism that could not have it */
export function kinds(w) {
  if (w.JK) return w.JK; const m = mech(w), auto = AUTO.includes(m.op), mag = w.kind === 'mag' && w.D.mb && !w.top && !w.side, o = {}, caseless = /G11|X9 Mav|Gyrojet|1858/.test(w.id);
  if (w.kind === 'melee' || ['em', 'air', 'str'].includes(m.op)) return (w.JK = o); if (['rocket', 'tube'].includes(m.op)) return (w.JK = { trig: 1 }); if (m.op === 'rev' || m.op === 'brk' || m.op === 'turn') return (w.JK = caseless ? o : { dud: 1 });
  if (w.kind === 'belt') { o.belt = w.s.hatch ? 3 : 0; if (w.P.charge || w.P.bolt) o.dud = 1; if (!o.belt) delete o.belt; return (w.JK = o); }
  o.dud = 1; if (auto && (w.P.charge || w.P.bolt || w.P.slide)) { if (!caseless && !w.s.noport) o.stove = 2; if (mag) { o.feed = m.bolt === 'open' ? 2.4 : 1.6; if (m.bolt === 'closed') o.seat = .8; } if (m.bolt === 'closed') o.batt = m.op === 'di' || m.op === 'blow' ? 1.2 : .7; }
  if ((m.op === 'pump' || m.op === 'lever') && w.kind === 'shells' && w.feed !== 'cyl' && w.feed !== 'twin') o.lift = 1.6; if (m.op === 'bolt' || m.op === 'pump' || m.op === 'lever') { delete o.stove; }
  return (w.JK = o);
}
/* some designs are known to shrug things off, others are touchy; magazines, heat and special rounds add to it. 1 = ordinary */
export function odds(w, heat) {
  const m = mech(w), b = w.D.mb || {}, a = w.att || {}; let k = { rev: .2, brk: .2, turn: .25, bolt: .3, lever: .35, pump: .4, tilt: .8, roller: .75, recoil: .9, rocket: .4, tube: .35 }[m.op] || 1; if (/AK|RPK|Saiga|Vepr|M1911|Makarov|PKM|PKP/.test(w.id)) k *= .6; if (/Chauchat|ZiP 22|TEC-9|Gyrojet/.test(w.id)) k *= 2.2;
  if (['drum', 'twin'].includes(b.k)) k *= 1.7; else if (detach(w) && w.mag > 45) k *= 1.25; if (a.ammo != null && [3, 5, 8].includes(a.ammo)) k *= 1.3; const h = Math.max(0, heat || 0) / 45; return k * (1 + Math.min(2.2, h * h));
}
/* asked once for every shot. It never becomes certain: the chance has a ceiling, and after a fault there is a quiet spell. rnd is a function so that tests and a shared match can bring their own */
export function roll(w, level, heat, since, rnd) {
  const r = RATE[level] || 0; if (!r || since.shots < REST.shots || since.s < REST.s) return ''; const o = kinds(w), K = Object.keys(o); if (!K.length || rnd() >= Math.min(.05, r * odds(w, heat))) return ''; return pick(o, rnd());
}
export function pick(o, x) { const K = Object.keys(o); let t = K.reduce((a, k) => a + o[k], 0) * x; for (const k of K) if ((t -= o[k]) < 0) return k; return K[K.length - 1] || ''; }
/* before the shot (the round itself or the trigger) or after it (what the action did with the case and the next round) */
export const BEFORE = (k) => k === 'dud' || k === 'trig';
/* rounds that end up on the floor when it is put right */
export const lost = (k) => (k === 'dud' || k === 'feed' ? 1 : 0);
/* ---- putting it right: every kind has its own hand work. do = the moment things change: [step index, share of the step] ---- */
const under = (w, x, d, hit, f) => S(x, 'w', P2.show, d, (v, A) => { A.lh = ['under', pul(v, .02, .2, .8, 1)]; A.lp = 'open'; A.lq = 'under'; A.lup = -5 * (1 - seg(v, hit - .1, hit)) * seg(v, .1, .2); const b = v > hit ? Math.exp(-(v - hit) * 16) : 0; A.py += .014 * b; A.rx += .05 * b; f && f(v, A); }, [[hit, 'in']]);
export function fix(w, k) {
  const pist = w.s.pistol, op = mech(w).op; let L, at, drop = null;
  if (k === 'stove') { const a = action(w, 'jr', 1, .62), f = a.f; a.f = (v, A) => { f(v, A); A.rz -= .35 * pul(v, .3, .44, .6, .78); }; L = [a]; at = [0, .8]; drop = [0, .44]; }
  else if (k === 'dud' && op === 'brk') { L = [barrels(w)]; at = [0, .5]; drop = [0, .46]; }
  else if (k === 'dud') { const a = action(w, 'jr', 1, .62); L = detach(w) && w.kind === 'mag' && !w.top && !w.side && !['bolt'].includes(op) ? [under(w, 'jt', .75, .5), a] : [a]; at = [L.length - 1, .8]; drop = [L.length - 1, .44]; }
  else if (k === 'seat') { const a = action(w, 'jr', 1, .62); L = [under(w, 'jp', .95, .55, (v, A) => { A.seat = seg(v, .45, .55); }), a]; at = [1, .8]; }
  else if (k === 'batt') { L = [S('jf', 'h', pist ? P2.slide : w.chK === 'left' ? P2.portL : P2.portT, .95, (v, A) => { const hit = v > .5 ? Math.exp(-(v - .5) * 14) : 0; A.lh = [pist ? 'slide' : w.P.charge ? 'charge' : 'bolt', pul(v, .06, .3, .72, .98)]; A.lp = 'open'; A.lq = pist || w.chK === 'rear' ? 'back' : 'side'; A.lo = [-3.4 * (1 - seg(v, .38, .5)), 0, 0]; A.shut = seg(v, .4, .5); A.pz -= .02 * hit; A.rx -= .04 * hit; }, [[.5, 'fwd']])]; at = [0, .5]; }
  else if (k === 'belt') { const c = cover(w), f = c.f; c.d *= .8; c.f = (v, A) => { f(v, A); if (v > .3 && v < .66) { A.rh = ['belt', pul(v, .31, .4, .55, .65)]; A.rp = 'pinch'; A.rq = 'over'; A.wig2 = .06 * Math.sin(v * 60) * pul(v, .4, .43, .52, .55); } A.lay = 1 - seg(v, .42, .54); }; c.ev = c.ev.concat([[.44, 'belt'], [.52, 'belttray']]).sort((a, b) => a[0] - b[0]); L = [action(w, 'jr', 1, .6), c]; at = [1, .84]; }
  else if (k === 'lift') { const a = action(w, 'jr', .8, .75), f = a.f; a.f = (v, A) => { f(v, A); if (op === 'lever') { A.lh = ['gate', pul(v, .3, .44, .56, .7)]; A.lp = 'push'; } }; a.ev = a.ev.concat([[.56, 'shell']]).sort((x, y) => x[0] - y[0]); L = [a]; at = [0, .8]; }
  else if (k === 'feed') { const m = well(w, 'jm'), a = action(w, 'jr', 1, .55), f = a.f; m.d *= .5; const back = m.next; delete m.next; back.d *= .72; /* the magazine stays in the hand's reach, out of the gun, while the action is worked */ a.f = (v, A) => { f(v, A); A.mag = 1; A.show = 0; }; const b = action(w, 'jr', 1, .5); L = [m, a, back, b]; at = [3, .8]; drop = [1, .44]; }
  else L = [S('jk', 'f', P2.sel, 1.15, (v, A) => { A.rp = 'sel'; A.wig2 = .14 * (pul(v, .2, .3, .32, .42) + pul(v, .5, .6, .62, .72)); }, [[.3, 'mode'], [.6, 'mode']])], at = [0, .66];
  L.forEach((s) => { s.n = NM[s.x] || s.n; s.k = s.k.slice(); }); return { L, at, drop, name: 'clear-' + k };
}
const NM = { jr: 'ดึงกลไก', jt: 'ตบแม็ก', jp: 'ดันแม็กให้สุด', jf: 'ดันลูกเลื่อน', jm: 'ถอดแม็ก', jk: 'ขึ้นไกใหม่' };
