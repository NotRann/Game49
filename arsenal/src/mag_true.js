/* mag_true.js — a magazine as deep and as wide as what is in it (v2.1). Only what is drawn: how many rounds, which cartridge, times and rules stand in ammo_data.js and are not read back from here.
   The models of the magazines were drawn by eye. Here each one is held against its own cartridge (cart.js, millimetres): front to back it is as deep as the round is long plus the walls and the ribs, across it is as wide as its rows of rounds. What is right already stays exactly as it was drawn.
   Drums, belts, the flat pans, the magazines that lie along the gun (P90, MP7 in the grip) and tubes keep their own shape. */
import { calOf } from './audio/profiles.js';
import { SPEC } from './cart.js';
/* walls, ribs and the play of the round, cm: pressed steel, moulded, the big ones */
const WALL = (oal) => (oal < 4.5 ? .6 : oal < 6.5 ? .55 : oal < 9 ? .8 : oal < 12 ? .8 : 1.1), LOW = (oal) => (oal < 4.5 ? .3 : .28), HIGH = (oal) => (oal < 4.5 ? 1.15 : oal < 6.5 ? 1.05 : 1.45);
/* what the picture of the real one says and the cartridge does not. c: how strongly it is bent, w: width, n: length, d: depth, keep: right as it is, and why */
export const OWN = {
  'sg|MX Guardian': { keep: 'a drum that lies across the gun' }, 'sg|Akita Akimbo': { keep: 'the pair of a pistol' }, 'mk|Warden 308': { keep: 'a round magazine' }, 'mk|Ruger 10-22': { keep: 'the ten round rotary magazine' }, 'sn|Zastava M93': { keep: 'the real rifle fires 12.7 mm' }, 'sn|Barrett XM109': { keep: 'the round is a guess, the magazine is the real one' },
  'sg|Riveter': { w: 2.9 }, 'mk|DM56': { c: .8, l: .3 }, 'ar|MK35 ISR': { c: .5, l: .2 }, 'mk|Swordfish A1': { c: .8, l: .3 }, 'ar|Sable-4 Wraith': { c: 3.4, l: 1 }, 'ar|Han 86': { c: 3.2, l: .8 }, 'mk|KRS-7.62': { c: 3, l: .8 }, 'ar|Peacekeeper Mk1': { w: 2.4, c: 1.4, l: .6, n: 16.5 },
  'br|VG 1-5': { d: 5.4, c: 5.4, l: 1.2, n: 19 }, 'ar|STG44': { d: 5.4 }, /* 20 x 82: 14.6 cm long */ 'sn|ZRG 20mm': { d: 15.4 } };
/* drawn by a hand of their own that takes the depth it is given */ const OWNF = ['ar|FG 42', 'sg|Akita', 'sg|Riveter', 'sn|Vantage-88 Longsight', 'mk|Astral-7 Nightfall', 'ar|Sable-4 Wraith', 'smg|Horizon-40 Vector', 'smg|VXR-12 Manticore', 'ln|Swarm M6'];
/* pistols: the magazine in the grip */ export const pistolMag = (id) => { const S = SPEC[calOf(id)]; return S && S[6] && S[0] ? +Math.max(2.9, Math.min(4.75, S[6] / 10 + .55)).toFixed(2) : 4; };
/* the round that lies between the lips: how long and how thick, cm */ export const lipRound = (id) => { const S = SPEC[calOf(id)]; return S && S[6] && S[0] ? [S[6] / 10, S[0] / 10] : null; };
/* rows of rounds side by side: how wide the box is */
const wide = (dia, cap, oal) => dia * (cap <= 5 && oal > 8 ? 1.06 : 1.72) + (oal > 8 ? .55 : .42);
export function magFit(id, mg, cap) { const o = OWN[id] || {}; if (!mg || o.keep || mg.f && !o.d && !OWNF.includes(id) || ['drum', 'twin'].includes(mg.k) || mg.belt || mg.rot || mg.lie || (mg.n || 17) < 6 && (mg.w || 0) > 3) return null; const S = SPEC[calOf(id)]; if (!S || !S[6]) return null; const oal = S[6] / 10, dia = Math.max(S[0], S[7] || 0) / 10, d0 = mg.d || 6, w0 = mg.w || 2.4, M = {}; if (/^(gauss|coil|bolt|\.177|13mm|\.44 BP|4\.73)/.test(calOf(id)) && !o.d) return null;
  if (o.d) M.d = o.d; else if (d0 < oal + LOW(oal) || d0 > oal + HIGH(oal)) M.d = +(oal + WALL(oal)).toFixed(2); if (o.w) M.w = o.w; else if (dia && w0 < dia + .32) M.w = +wide(dia, cap || 30, oal).toFixed(2); for (const k of ['c', 'l', 'n']) if (o[k] != null) M[k] = o[k]; return Object.keys(M).length ? M : null; }
