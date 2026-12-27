/* look.js — what belongs to one place besides its colours: where the sun stands, what lies on the ground, haze, weather, and how the finished picture is tuned.
   dir: toward the sun · fk: kind of ground · haze, hazeH: thickness and height of low haze · wet, pud, snow: 0…1 · wx: weather [kind, strength] · grade: lift, gain, sat, con · cloud: how much of the sky is covered */
const L = {
  port: { wear: 0.7, dir: [-.52, .62, .42], haze: .004, cloud: .45, grade: { lift: [.004, .008, .014], gain: [1.02, 1, .97], sat: 1.06, con: .16 } },
  dusk: { wear: 0.6, hemC: ['b4b3c6', '75675c'], ex: 1.5, dir: [-.78, .34, .38], haze: .0035, hazeH: 5, cloud: .55, grade: { lift: [.018, .008, .022], gain: [1.03, 1, .96], sat: .86, con: .15 } },
  bunker: { wear: 0.75, dirt: '2f2f26', ex: 1.75, haze: .006, hazeH: 2.2, grade: { lift: [.004, .01, .008], gain: [1, 1.01, .95], sat: .94, con: .18 } },
  sand: { wear: 0.45, dirt: '8f7a52', dir: [-.46, .7, .36], haze: .006, hazeH: 3, cloud: .15, wx: ['dust', .5], grade: { lift: [.014, .008, .002], gain: [1.01, 1, .97], sat: .94, con: .14 } },
  lab: { wear: 0.18, ex: 1.25, haze: .002, grade: { lift: [.002, .006, .012], gain: [.98, 1, 1.03], sat: 1, con: .12 } },
  snow: { wear: 0.4, dirt: '6b7278', ex: .84, dir: [-.6, .5, .44], fk: 'snow', haze: .012, hazeH: 4, cloud: .75, snow: .85, wx: ['snow', .7], grade: { lift: [.008, .014, .024], gain: [.98, 1, 1.03], sat: .95, con: .12 } },
  neon: { wear: 0.7, dirt: '1f1f22', dark: 1, hemC: ['8c93b8', '4a3f46'], dir: [-.3, .8, .4], fk: 'asphalt', haze: .008, hazeH: 4, ex: 1.95, wet: .95, pud: 1, wx: ['rain', .7], cloud: .3, grade: { lift: [.012, .006, .026], gain: [1.02, 1, 1], sat: .96, con: .14 } },
  canyon: { wear: 0.5, dirt: '8a5c3e', dir: [-.55, .6, .4], haze: .006, hazeH: 4, cloud: .2, wx: ['dust', .35], grade: { lift: [.012, .01, .01], gain: [1.01, 1, .97], sat: .9, con: .16 } },
  ward: { wear: 0.3, dirt: '6e6a5c', ex: 1.15, haze: .002, grade: { lift: [.002, .01, .008], gain: [.99, 1.01, .99], sat: .92, con: .12 } },
  range: { wear: 0.4, dir: [-.42, .82, .4], haze: .003, cloud: .35, grade: { sat: 1.03, con: .1 } },
  tide: { wear: 0.8, dirt: '34362f', dir: [-.5, .52, .5], haze: .012, hazeH: 4, wet: .8, pud: .9, wx: ['rain', .55], cloud: .95, grade: { lift: [.004, .012, .016], gain: [.98, 1, 1.01], sat: .96, con: .16 } },
  core: { wear: .3, ex: 1.35, haze: .003, grade: { lift: [.002, .006, .012], gain: [.98, 1, 1.02], sat: .94, con: .14 } },
  mill: { wear: .9, dirt: '3a3228', dir: [-.6, .52, .42], haze: .009, hazeH: 5, cloud: .55, wet: .15, pud: .5, grade: { lift: [.01, .009, .007], gain: [1.02, 1, .97], sat: .92, con: .16 } },
  gale: { wear: .7, dirt: '34362f', dir: [-.55, .5, .5], fk: 'asphalt', haze: .008, hazeH: 5, wet: .45, pud: .85, cloud: .92, ex: 1.1, grade: { lift: [.004, .01, .016], gain: [.99, 1, 1.01], sat: .93, con: .15 } },
  city: { wear: 0.7, dir: [-.56, .56, .4], fk: 'asphalt', haze: .008, hazeH: 5, cloud: .7, grade: { lift: [.008, .01, .014], gain: [1.01, 1, .97], sat: .98, con: .15 } },
  dust: { wear: 0.5, dirt: '9a8258', dir: [-.4, .74, .4], haze: .012, hazeH: 5, cloud: .1, wx: ['dust', 1], grade: { lift: [.02, .012, .004], gain: [1.01, 1, .96], sat: .96, con: .13 } },
  ruin: { wear: 1, dirt: '4a4338', dir: [-.66, .42, .4], fk: 'asphalt', haze: .014, hazeH: 6, cloud: .8, wx: ['ash', .6], wet: .25, pud: .8, grade: { lift: [.014, .012, .012], gain: [1.03, 1, .94], sat: .9, con: .17 } },
  site: { wear: 0.7, dirt: '5a4a32', exK: .98, dir: [-.5, .55, .44], haze: .008, hazeH: 3, cloud: .4, grade: { lift: [.012, .01, .004], gain: [1.02, 1, .95], sat: 1.02, con: .14 } },
  drill: { wear: 0.55, dirt: '6d604a', dir: [-.48, .64, .42], haze: .004, cloud: .4, grade: { sat: 1.03, con: .14 } },
  cargo: { wear: 0.9, hemC: ['b0b2c2', '6c6158'], dir: [-.8, .3, .4], haze: .012, hazeH: 5, cloud: .6, wet: .35, pud: .9, grade: { lift: [.014, .008, .022], gain: [1.02, 1, .97], sat: .86, con: .16 } },
  orbit: { wear: 0.15, dark: 1, dir: [-.6, .62, .36], haze: 0, grade: { lift: [.002, .004, .012], gain: [1, 1, 1.02], sat: 1.05, con: .16 } },
  yule: { wear: 0.4, dirt: '5c4a3a', dark: 1, hemC: ['a3aed0', '6e665e'], dir: [-.55, .42, .5], haze: .006, hazeH: 6, cloud: .5, fk: 'snow', wx: ['snow', .55], grade: { lift: [.008, .008, .02], gain: [1.03, 1, 1], sat: .9, con: .14 } },
  midnight: { wear: 0.4, dark: 1, hemC: ['9a96b8', '5a4c4c'], dir: [.5, .7, -.4], haze: .003, hazeH: 8, cloud: .12, wet: .3, pud: .7, grade: { lift: [.006, .004, .018], gain: [1.03, 1, .99], sat: .95, con: .16 } },
  gallery: { grass: 1, wear: .25, dirt: '6d6454', dir: [-.5, .62, .48], haze: .004, hazeH: 5, cloud: .3, stone: 'bfb8a8', grade: { lift: [.008, .008, .006], gain: [1.02, 1, .97], sat: 1.04, con: .13 } },
  frame: { wear: .7, dirt: '6a5c48', dir: [-.52, .6, .44], haze: .007, hazeH: 6, cloud: .45, grade: { lift: [.008, .01, .01], gain: [1.02, 1, .97], sat: 1.02, con: .15 } },
  suburb: { grass: 1, wear: .35, dirt: '5a5440', dir: [-.46, .66, .46], haze: .003, cloud: .3, grade: { lift: [.006, .008, .006], gain: [1.02, 1, .97], sat: 1.06, con: .13 } },
  scrap: { grass: 1, wear: 1, dirt: '6a4a2e', dir: [-.62, .5, .42], haze: .01, hazeH: 4, cloud: .2, wx: ['dust', .4], grade: { lift: [.014, .01, .004], gain: [1.02, 1, .95], sat: .98, con: .15 } },
  depot: { wear: .8, dirt: '35332c', dir: [-.6, .48, .46], haze: .008, hazeH: 5, cloud: .6, wet: .25, pud: .7, grade: { lift: [.008, .01, .012], gain: [1.02, 1, .96], sat: .96, con: .15 } },
  kiln: { wear: .95, dirt: '4a3428', dir: [-.6, .46, .5], haze: .012, hazeH: 5, cloud: .55, grade: { lift: [.012, .009, .006], gain: [1.03, 1, .94], sat: .98, con: .16 } },
  station: { wear: .55, dirt: '4a4236', dir: [-.5, .56, .5], haze: .009, hazeH: 7, cloud: .5, wet: .1, pud: .5, grade: { lift: [.01, .009, .008], gain: [1.02, 1, .95], sat: .97, con: .14 } },
  shade: { wear: .8, dirt: '2f2f2c', dir: [-.5, .5, .5], haze: .012, hazeH: 6, cloud: .95, wet: .9, pud: 1, wx: ['rain', .75], ex: 1.25, grade: { lift: [.004, .01, .016], gain: [1, 1, 1], sat: .98, con: .16 } },
  liner: { wear: .2, dirt: '6a5a48', dir: [-.45, .66, .5], haze: .003, cloud: .25, grade: { lift: [.004, .008, .012], gain: [1.02, 1, .98], sat: 1.06, con: .13 } },
  lantern: { wear: .7, dirt: '241f1c', dark: 1, hemC: ['a094b8', '6a4a3c'], dir: [-.3, .7, .5], haze: .01, hazeH: 5, ex: 1.95, wet: .7, pud: 1, cloud: .4, grade: { lift: [.014, .006, .02], gain: [1.05, 1, .95], sat: 1, con: .14 } },
  plant: { wear: .6, dirt: '4a4038', dir: [-.55, .56, .48], haze: .007, hazeH: 5, cloud: .65, wet: .25, pud: .6, grade: { lift: [.004, .01, .012], gain: [1, 1.01, .99], sat: .93, con: .15 } },
  bore: { wear: .8, dirt: '7a5a34', dir: [-.6, .46, .5], haze: .018, hazeH: 7, cloud: .3, wx: ['dust', 1], grade: { lift: [.02, .012, .002], gain: [1.03, 1, .93], sat: .98, con: .15 } },
  ember: { wear: .8, dirt: '241a14', dark: 1, hemC: ['a39a9a', '6a4c3a'], dir: [-.6, .4, .5], haze: .014, hazeH: 7, ex: 1.85, wet: .25, pud: .7, cloud: .7, wx: ['ash', .8], grade: { lift: [.012, .008, .008], gain: [1.04, 1, .94], sat: .92, con: .16 } },
  ivy: { grass: 1, wear: .9, dirt: '3a402a', dir: [-.5, .6, .5], haze: .013, hazeH: 6, cloud: .5, grade: { lift: [.008, .014, .006], gain: [1, 1.02, .95], sat: 1.02, con: .14 } },
  jungle: { grass: 1, wear: .7, dirt: '4a3c24', dir: [-.44, .7, .5], haze: .018, hazeH: 7, cloud: .45, wet: .3, pud: .7, grade: { lift: [.008, .014, .004], gain: [1.01, 1.02, .94], sat: 1.06, con: .15 } },
  pines: { grass: 1, wear: .6, dirt: '3f3622', dir: [-.7, .36, .5], haze: .03, hazeH: 5, cloud: .7, grade: { lift: [.01, .013, .014], gain: [1.02, 1, .96], sat: .94, con: .15 } },
  terrace: { grass: 1, wear: .5, dirt: '5a4c34', dir: [-.6, .56, .46], haze: .006, hazeH: 8, cloud: .4, grade: { lift: [.008, .01, .008], gain: [1.02, 1, .96], sat: 1.04, con: .14 } },
  adobe: { wear: .6, dirt: '7a5f3c', dir: [-.5, .66, .5], haze: .008, hazeH: 6, cloud: .15, wx: ['dust', .5], grade: { lift: [.014, .01, .004], gain: [1.02, 1, .95], sat: 1, con: .15 } },
  freight: { wear: .5, dirt: '26282a', dark: 1, hemC: ['8a9cb8', '4a4a4c'], dir: [-.4, .72, .5], haze: .008, hazeH: 5, ex: 1.95, wet: .6, pud: .9, cloud: .3, grade: { lift: [.004, .01, .022], gain: [1.01, 1, 1], sat: .94, con: .15 } },
  redrock: { wear: .6, dirt: '6a3420', dir: [-.62, .5, .46], haze: .01, hazeH: 8, cloud: .25, wx: ['dust', .6], grade: { lift: [.014, .008, .008], gain: [1.03, 1, .96], sat: 1, con: .16 } },
  border: { wear: .9, dirt: '332a22', dir: [-.66, .42, .5], haze: .012, hazeH: 7, cloud: .75, wet: .2, pud: .6, wx: ['ash', .7], grade: { lift: [.012, .01, .01], gain: [1.03, 1, .95], sat: .94, con: .16 } },
  crew: {}
};
/* the ground of a cold base is snow, the ice shelf too: looked up by name of the arena first */
export function lookOf(m, T) { const l = { ...(L[m.theme] || {}), ...(m.k && L[m.k] || {}) }, o = { ...T, ...l }; if (l.fk) o.f = [T.f[0], l.fk, l.fk === 'snow' ? 7 : T.f[2]]; const d = l.dir || [-.42, .82, .4], n = Math.hypot(...d); o.dir = d.map((v) => v / n); o.look = l; o.ex = (l.ex || 1.18) * (T.night ? 1.15 : 1); const dk = l.dark && !T.night; if (!m.roof && (T.night || dk)) { o.sun = T.sun * 1.5; o.hemi = T.hemi * 1.22; }
  /* by day the sun is many times stronger than the sky, less so behind cloud. What lies in the shade is lit by the sky alone and takes its colour. env: share of the reflected sky, skyK: how bright the sky itself is, so that it keeps its drawing */
  /* under a roof the ceiling lives on what the lit floor sends up */ if (m.roof && !T.night) { const f = [0, 2, 4].map((i) => parseInt(T.f[0].substr(i, 2), 16)); o.hemC = ['f4f3ee', f.map((v) => Math.min(255, Math.round(v * .7 + 70)).toString(16).padStart(2, '0')).join('')]; }
  if (dk) { o.env = .55; o.hemC = l.hemC; } if (!m.roof && !T.night && !dk) { const c = l.cloud == null ? .4 : l.cloud, low = 1 - Math.min(1, o.dir[1] / .5); o.sun = T.sun * (2.5 - 1.55 * c) * (1 - .15 * low); o.hemi = T.hemi * (.5 + .42 * c); o.env = .42 + .34 * c; o.skyK = l.skyK || .58 + .1 * c; const S = (h) => [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16) / 255), z = S(T.sky[0]), g = S(T.f[0]), hx = (v) => v.map((q) => Math.round(Math.max(0, Math.min(1, q)) * 255).toString(16).padStart(2, '0')).join(''), t = 1 - c; o.zen = hx([z[0] * (1 - .38 * t), z[1] * (1 - .22 * t), Math.min(1, z[2] * (1 - .06 * t))]); o.hemC = l.hemC || [hx(z.map((q) => q * .42 + .53)), hx(g.map((q) => q * .75 + .06))]; o.ex *= l.exK || 1.12; }
  /* dust in the air that the sun shows: density, how far it is followed, height in metres. A clear winter day has little, a sand storm much */ { const h = l.haze == null ? .004 : l.haze; o.air = { v: [.008 + h * 1.6, 45, Math.max(4, (l.hazeH || 3.5) * 1.6)], k: l.shaft == null ? 1.5 * (1 - (l.cloud || 0) * .6) : l.shaft }; } if (T.night) { o.haze = (l.haze || .004) * 1.2; o.grade = { ...(l.grade || {}), sat: .9, con: .1, gain: [.95, .98, 1.06] }; } return o; }
