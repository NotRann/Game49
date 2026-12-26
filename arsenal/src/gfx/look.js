/* look.js — what belongs to one place besides its colours: where the sun stands, what lies on the ground, haze, weather, and how the finished picture is tuned.
   dir: toward the sun · fk: kind of ground · haze, hazeH: thickness and height of low haze · wet, pud, snow: 0…1 · wx: weather [kind, strength] · grade: lift, gain, sat, con · cloud: how much of the sky is covered */
const L = {
  port: { dir: [-.52, .62, .42], haze: .004, cloud: .45, grade: { lift: [.004, .008, .014], gain: [1.02, 1, .97], sat: 1.06, con: .16 } },
  dusk: { ex: 1.5, dir: [-.78, .34, .38], haze: .0035, hazeH: 5, cloud: .55, grade: { lift: [.018, .008, .022], gain: [1.05, .98, .95], sat: 1.1, con: .16 } },
  bunker: { ex: 1.75, haze: .006, hazeH: 2.2, grade: { lift: [.004, .01, .008], gain: [1, 1.01, .95], sat: .94, con: .18 } },
  sand: { dir: [-.46, .7, .36], haze: .006, hazeH: 3, cloud: .15, wx: ['dust', .5], grade: { lift: [.014, .008, .002], gain: [1.03, 1, .93], sat: 1.05, con: .14 } },
  lab: { ex: 1.25, haze: .002, grade: { lift: [.002, .006, .012], gain: [.98, 1, 1.03], sat: 1, con: .12 } },
  snow: { ex: .84, dir: [-.6, .5, .44], fk: 'snow', haze: .012, hazeH: 4, cloud: .75, snow: .85, wx: ['snow', .7], grade: { lift: [.008, .014, .024], gain: [.98, 1, 1.03], sat: .95, con: .12 } },
  neon: { dir: [-.3, .8, .4], fk: 'asphalt', haze: .008, hazeH: 4, ex: 1.95, wet: .95, pud: 1, wx: ['rain', .7], cloud: .3, grade: { lift: [.012, .006, .026], gain: [1.02, .98, 1.04], sat: 1.14, con: .16 } },
  canyon: { dir: [-.55, .6, .4], haze: .006, hazeH: 4, cloud: .2, wx: ['dust', .35], grade: { lift: [.012, .01, .01], gain: [1.01, 1, .97], sat: .9, con: .16 } },
  ward: { ex: 1.15, haze: .002, grade: { lift: [.002, .01, .008], gain: [.99, 1.01, .99], sat: .92, con: .12 } },
  range: { dir: [-.42, .82, .4], haze: .003, cloud: .35, grade: { sat: 1.03, con: .1 } },
  tide: { dir: [-.5, .52, .5], haze: .012, hazeH: 4, wet: .8, pud: .9, wx: ['rain', .55], cloud: .95, grade: { lift: [.004, .012, .016], gain: [.98, 1, 1.01], sat: .96, con: .16 } },
  city: { dir: [-.56, .56, .4], fk: 'asphalt', haze: .008, hazeH: 5, cloud: .7, grade: { lift: [.008, .01, .014], gain: [1.01, 1, .97], sat: .98, con: .15 } },
  dust: { dir: [-.4, .74, .4], haze: .012, hazeH: 5, cloud: .1, wx: ['dust', 1], grade: { lift: [.02, .012, .004], gain: [1.03, 1, .92], sat: 1.02, con: .13 } },
  ruin: { dir: [-.66, .42, .4], fk: 'asphalt', haze: .014, hazeH: 6, cloud: .8, wx: ['ash', .6], wet: .25, pud: .8, grade: { lift: [.014, .012, .012], gain: [1.03, 1, .94], sat: .9, con: .17 } },
  site: { dir: [-.5, .55, .44], haze: .008, hazeH: 3, cloud: .4, grade: { lift: [.012, .01, .004], gain: [1.02, 1, .95], sat: 1.02, con: .14 } },
  drill: { dir: [-.48, .64, .42], haze: .004, cloud: .4, grade: { sat: 1.03, con: .14 } },
  cargo: { dir: [-.8, .3, .4], haze: .012, hazeH: 5, cloud: .6, wet: .35, pud: .9, grade: { lift: [.014, .008, .022], gain: [1.05, .98, .94], sat: 1.1, con: .17 } },
  orbit: { dir: [-.6, .62, .36], haze: 0, grade: { lift: [.002, .004, .012], gain: [1, 1, 1.02], sat: 1.05, con: .16 } },
  yule: { dir: [-.55, .42, .5], haze: .006, hazeH: 6, cloud: .5, fk: 'snow', wx: ['snow', .55], grade: { lift: [.008, .008, .02], gain: [1.03, 1, 1], sat: 1.12, con: .14 } },
  midnight: { dir: [.5, .7, -.4], haze: .003, hazeH: 8, cloud: .12, wet: .3, pud: .7, grade: { lift: [.006, .004, .018], gain: [1.04, .99, 1.02], sat: 1.14, con: .16 } },
  crew: {}
};
/* the ground of a cold base is snow, the ice shelf too: looked up by name of the arena first */
export function lookOf(m, T) { const l = { ...(L[m.theme] || {}), ...(m.k && L[m.k] || {}) }, o = { ...T, ...l }; if (l.fk) o.f = [T.f[0], l.fk, l.fk === 'snow' ? 7 : T.f[2]]; const d = l.dir || [-.42, .82, .4], n = Math.hypot(...d); o.dir = d.map((v) => v / n); o.look = l; o.ex = (l.ex || 1.18) * (T.night ? 1.15 : 1); if (!m.roof) { o.sun = T.sun * (T.night ? 1.5 : 1.3); o.hemi = T.hemi * 1.22; } if (T.night) { o.haze = (l.haze || .004) * 1.2; o.grade = { ...(l.grade || {}), sat: .9, con: .1, gain: [.95, .98, 1.06] }; } return o; }
