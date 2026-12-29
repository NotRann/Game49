/* cartridge.js — what the kinds of ammunition do in ARENA FPS and the firing range. The handling side of each (climb, reach, noise) stands in parts.js as with every other part, here is what the bullet does.
   near, far   damage at the first and at the last step, as a share; between them the middle
   pen         thickest wall it goes through, metres, for a full rifle round; smaller calibres less (BODY). What comes out the other side keeps 40–100 %
   mach        damage against turrets, drones and helicopters
   burn        [damage a second, seconds]. Set alight again: the time starts again, it does not add up
   slow, stun  seconds · blast [radius, damage] · pel bullets a shot, apart: how far they spread, radians
   tr          trace: 0 none, 1 usual, 2 bright · colour
   Health is 150: none of these changes how many hits an ordinary rifle needs by more than one */
import { calOf } from '../audio/profiles.js';
export const AM = {
  std: { near: 1, far: 1, pen: .16, mach: 1 },
  fmj: { near: 1, far: 1, pen: .34, mach: 1.1 }, apS: { near: 1, far: 1, pen: .46, mach: 1.2 },
  hp: { near: 1.12, far: .97, pen: 0, mach: .55 }, sp: { near: 1.05, far: 1.05, pen: .06, mach: .8 }, match: { near: 1, far: 1, pen: .2, mach: 1, even: .6 }, ap: { near: .93, far: .96, pen: .62, mach: 1.45 },
  frang: { near: 1.15, far: .86, pen: 0, mach: .3 }, sub: { near: 1, far: .92, pen: .1, mach: .9, tr: 0 }, trace: { near: 1, far: 1, pen: .16, mach: 1, tr: 2, col: 0xff5a3a },
  inc: { near: .88, far: .88, pen: .08, mach: 1, burn: [9, 2], tr: 2, col: 0xff9a3a }, dup: { near: .57, far: .54, pen: .05, mach: 1, pel: 2, apart: .0085 }, he: { near: .84, far: .84, pen: 0, mach: 1.7, blast: [1.7, 40] },
  /* shells */ slug: { near: 1, far: 1, pen: .4, mach: 1.2 }, flech: { near: 1, far: 1, pen: .2, mach: 1 }, bird: { near: 1, far: 1, pen: 0, mach: .5 }, drag: { near: .84, far: .8, pen: 0, mach: .9, burn: [12, 2], tr: 2, col: 0xff7a28 }, frag: { near: 1, far: 1, pen: 0, mach: 2, blast: [2.2, 48] },
  /* PCM's own weapons */ shock: { near: .9, far: .9, pen: 0, mach: 1.6, stun: .35, tr: 2, col: 0x9ad8ff }, cryo: { near: .9, far: .9, pen: 0, mach: .9, slow: 1.1, tr: 2, col: 0xbff0ff }, plasma: { near: .86, far: .86, pen: 0, mach: 1, burn: [11, 2], tr: 2, col: 0xff6ad0 },
  sabot: { near: .94, far: .97, pen: .95, mach: 1.3 }, flux: { near: .92, far: .92, pen: .1, mach: 1.9, stun: .3 }, quiet: { near: .96, far: .94, pen: .1, mach: 1, tr: 0 }
};
/* how well a class drives a bullet through a wall */
export const BODY = { hg: .55, smg: .6, ar: 1, lmg: 1.1, br: 1.3, mk: 1.35, sn: 1.7, sg: .7 };
/* ---------- who may load what ---------- by the calibre of the single weapon, not by its class. Calibres as in audio/profiles.js */
const R = { rifle: ['5.56x45', '5.8x42', '5.45x39', '7.62x39', '7.62x51', '7.92x57', '7.62x54R', '6.8x51', '.338 NM', '6.5 CM', '.300 WM', '.338 LM', '7.92x33', '.30-06', '.303', '7.7x58', '6.5x50', '8x50R', '7.5x54', '7.35x51'], quietR: ['9x39', '.300 BLK', '8.6 BLK', '12.7x55', '.450 BM'], old: ['7.62x25', '.30-30', '7.5x55', '.30 Carbine', '.32 ACP', '8x22', '.455', '7.62x38R'], pistol: ['9x19', '9x18', '.45 ACP', '.40/10mm', '9mm hot', '.45 WM', '.45 ACP x2'], small: ['4.6x30', '5.7x28'], mag: ['.50 AE', '.357 Mag', '.500 S&W', '.44 Mag'], big: ['.50 BMG', '.408 CT', '12.7x108'], cannon: ['20mm', '25x59'], rim: ['.22 LR'] };
const M = {
  hp: ['pistol', 'mag', 'small', 'rim', 'quietR', 'old', 'rifle'], match: ['rifle', 'quietR', 'big', 'pistol', 'rim', 'old', 'mag'], ap: ['rifle', 'small', 'big', 'pistol'], trace: ['rifle', 'pistol', 'big', 'small', 'old'], sub: ['quietR', 'pistol', 'rim', 'rifle'],
  sp: ['rifle', 'mag', 'old', 'quietR'], inc: ['rifle', 'big', 'cannon'], dup: ['7.62x51', '5.56x45', '.30-06', '.45 ACP', '.357 Mag'], frang: ['pistol', '5.56x45', 'small'], he: ['big', 'cannon']
}, EM = { cell: ['shock', 'cryo', 'plasma'], mag: ['sabot', 'flux'], smart: ['quiet', 'shock'] };
/* single weapons that differ from what their calibre says. +: also, −: not */
const ONE = { 'sn|Barrett XM109': { minus: ['inc'] }, 'ar|AS Val': { minus: ['hp', 'match'], plus: ['ap'] }, 'mk|VSS Vintorez': { minus: ['hp'], plus: ['ap'] }, 'ar|OTs-14 Groza': { minus: ['hp'], plus: ['ap'] }, 'hg|FN Five-seveN': { minus: ['frang'] }, 'mk|Mosin–Nagant': { minus: ['sub'] }, 'mk|Obrez': { minus: ['match', 'sub'] }, 'mk|Marlin Model 336': { minus: ['ap', 'trace'] }, 'smg|PPSh-41': { plus: ['ap'], minus: ['match'] }, 'lmg|MG 42': { minus: ['sub', 'match'] }, 'lmg|MG 34': { minus: ['sub', 'match'] }, 'lmg|MG3 KWS': { minus: ['sub', 'match'] }, 'lmg|M1918A2 BAR': { minus: ['sub'] }, 'hg|AF2011-A1': { minus: ['dup', 'match'] }, 'mk|SKS': { minus: ['match'] }, 'sn|BFG 50': { plus: ['he'] } };
export function takes(w, k, spec) {
  if (w[2] === 'sg' && ['slug', 'flech', 'mag', 'bird', 'drag', 'frag'].includes(k)) { const c = calOf('sg|' + w[0]); /* small bores have no room for a charge; the four gauge has its own */ if (k === 'frag') return c === '12 ga' || c === '23mm'; if (k === 'drag') return c === '12 ga'; if (k === 'mag') return c !== '23mm'; return true; }
  const em = spec && spec.em; if (em && em !== 'cl') return (EM[em] || []).includes(k); if (EM.cell.includes(k) || EM.mag.includes(k) || k === 'quiet') return false; if (w[2] === 'sg' || w[2] === 'ln' || w[2] === 'me') return false; if (spec && (spec.xbow || spec.rocket)) return false; if (em === 'cl' || /caseless/.test(calOf(w[2] + '|' + w[0]) || '')) return ['match', 'trace', 'ap'].includes(k);
  const id = w[2] + '|' + w[0], c = calOf(id) || (spec && spec.ficId && w[2] === 'ar' ? '5.56x45' : null), O = ONE[id] || {}; if (!c || !M[k]) return false; if ((O.minus || []).includes(k)) return false; if ((O.plus || []).includes(k)) return true; if (k === 'sub' && ['lmg', 'sn'].includes(w[2]) && R.rifle.includes(c)) return false; if (k === 'hp' && w[2] === 'lmg' || ['hp', 'sp'].includes(k) && w[2] === 'sn') return false; /* belt guns are not fed with soft noses; a sniper round needs one hit already */ if (k === 'match' && w[2] === 'lmg') return false; return M[k].some((g) => g === c || (R[g] || []).includes(c)); }
/* the ammunition of the slots that all modes share. Only cartridges count: springs and rate parts stand in the same slot */
const SA = { 3: 'fmj', 9: 'fmj', 4: 'apS', 5: 'drag' }, PA = { 0: 'hp', 1: 'fmj', 3: 'sub', 5: 'match' }, CART = [0, 1, 2, 3, 4, 5, 8, 9];
export const SHARED = { is: (s, i) => s === 'ammo' && CART.includes(+i) || s === 'pamm', clash: (att) => Object.keys(att).some((s) => SHARED.is(s, att[s])), kind: (s, i) => (s === 'ammo' ? SA[i] || '' : s === 'pamm' ? PA[i] || '' : s === 'xrd' || s === 'xmod' ? i : s === 'xsh' && AM[i] ? i : '') };
