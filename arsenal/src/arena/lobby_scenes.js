/* lobby_scenes.js — who stands where behind the menus, how he holds his weapon, and from where he is seen. Only numbers; lobby.js builds and draws it.
   Room of a man: x forward, y up, z to his right; his place: metres on the floor. The camera looks along −x by default, so further right in the picture is −z. */
/* ---------- how a weapon is held ---------- in the space of the chest. p: where the grip is, d: where the muzzle points, u: which way its top looks.
   legs: [thigh forward, thigh out, shin back] right, left. hip: height above the floor of the figure (.92 standing). lean, turn, tilt: chest; look: head [turn, nod] */
export const POSE = {
  /* weapon low across the body, as between two fights */ low: { p: [.225, .28, .125], d: [.28, -.66, -.7], u: [.66, .62, 0], legs: [[-.03, -.09, -.05], [.12, .15, -.2]], lean: -.03, turn: .06, look: [.12, -.02], sway: .05, sh: [[0, .484, .222], [.035, .466, -.214]], el: [[-.5, -.66, .56], [-.05, -.96, -.3]] },
  /* the stock at the shoulder, ready to raise */ ready: { p: [.215, .27, .135], d: [.4, -.4, -.82], u: [.34, .92, 0], legs: [[-.05, -.1, -.08], [.2, .14, -.26]], lean: -.06, turn: .14, look: [-.2, -.03], sway: .045, sh: [[-.01, .485, .222], [.045, .465, -.212]], el: [[-.55, -.62, .56], [-.05, -.95, -.32]] },
  /* at the eye */ aim: { p: [.32, .45, .07], d: [1, -.03, -.1], u: [0, 1, 0], legs: [[-.24, -.08, -.2], [.34, .05, -.24]], lean: -.13, turn: .3, look: [-.28, -.08] },
  /* muzzle up beside the face, walking */ high: { p: [.29, .3, .1], d: [.24, .95, -.18], u: [-.9, .25, .1], legs: [[.3, -.05, -.26], [-.2, .05, -.3]], lean: -.06, turn: .1, look: [.25, 0] },
  /* seated, the weapon across the thighs */ lap: { p: [.31, .16, .17], d: [.36, -.12, -.92], u: [.28, .95, 0], legs: [[1.38, -.2, -1.36], [1.42, .16, -1.28]], hip: .92, lean: -.12, look: [-.18, -.06], sit: 1 },
  /* seated at a door, looking out along the weapon */ door: { p: [.3, .24, .13], d: [.66, -.34, -.66], u: [.42, .9, 0], legs: [[1.4, -.22, -1.5], [1.2, .18, -.95]], hip: .92, lean: -.1, turn: .12, look: [-.3, -.04], sit: 1 },
  /* on an edge, one boot up, the weapon upright against the shoulder */ edge: { p: [.29, .22, .06], d: [.2, -.86, -.46], u: [.95, .12, 0], legs: [[1.42, -.28, -1.62], [1.02, .14, -.72]], hip: .92, lean: -.14, look: [.42, -.02], sit: 1 },
  /* a sidearm: both hands, close to the chest, muzzle low and forward */ pist: { p: [.4, .29, .02], d: [.86, -.42, -.28], u: [.42, .9, 0], legs: [[-.1, -.09, -.1], [.18, .08, -.14]], lean: -.06, turn: .12, look: [-.12, -.03], two: 1 },
  /* a blade: the point forward and up in the right hand, the left hand open in front of the chest */ blade: { p: [.37, .3, .2], d: [.3, .72, -.62], u: [.5, .3, .8], legs: [[-.22, -.12, -.24], [.34, .1, -.3]], lean: -.16, turn: .3, look: [-.26, -.04], off: [.33, .3, -.17] }
};
/* what the others carry, by era; the sixth is for a member of the other side */
export const CAST = { modern: ['ar|AK-47', 'smg|HK MP5A3', 'ar|Colt M4A1'], nexus: ['ar|ARX-9 Splinter', 'smg|Volt-22 Arc', 'ar|KX-40 Breacher'], us: ['br|M1 Garand', 'smg|Thompson M1A1', 'br|M1 Garand'], uk: ['mk|Lee-Enfield No.4', 'smg|Sten Mk II', 'mk|Lee-Enfield No.4'], de: ['mk|Mauser Kar98k', 'smg|MP 40', 'ar|STG44'], su: ['mk|Mosin–Nagant', 'smg|PPSh-41', 'br|SVT-40'], jp: ['mk|Type 99 Arisaka', 'smg|Type 100', 'mk|Type 99 Arisaka'] };
/* ---------- scenes ---------- car: [machine, x, z, turn, height]; the machine of an era is found by lobby.js. men: the first is the player. seat: number of a seat of the machine. cam: [from, to, angle]; tall: the same for a phone held upright */
export const SCENES = {
  stand: { car: ['way', -14, 1.1, .85, 0], men: [{ at: [0, 0], yaw: -.16, pose: 'low' }], cam: [[3.7, 1.42, .1], [0, 1.13, 0], 26], tall: [[5.6, 1.42, .1], [0, 1.34, 0], 26] },
  /* three on the way to the place */ squad: { car: ['way', -13, -1.4, .6, 0], men: [{ at: [0, 0], yaw: -.08, pose: 'ready' }, { at: [-1.1, .8], yaw: .02, pose: 'high' }, { at: [-1.35, -.84], yaw: -.12, pose: 'aim' }], cam: [[4.6, 1.02, -.1], [0, 1.06, -.04], 27], tall: [[6.6, 1.2, -.1], [0, 1.3, -.04], 26] },
  /* on the deck of a tank, seen from below */ deck: { car: ['tank', -2.1, -1.75, -.42, 0], men: [{ on: [2.3, .86], y: 1.34, yaw: .32, pose: 'edge' }], cam: [[4.2, 1.3, .8], [-.3, 1.62, -.3], 27], tall: [[6.2, 1.4, 1], [-.3, 1.8, -.2], 28] },
  /* in the machine that takes them there, one seat away */ cabin: { car: ['way', 0, 0, 0, 0], in: 1, men: [{ seat: 0, pose: 'door' }, { seat: 1, pose: 'lap' }, { seat: 2, pose: 'lap' }] },
  /* in line before the start */ line: { car: ['way', -7.5, 0, 1.57, 0], men: [{ at: [0, 0], yaw: -.1, pose: 'low' }, { at: [-1.5, 1.25], yaw: -.2, pose: 'low' }, { at: [-1.6, -1.2], yaw: .15, pose: 'ready' }], cam: [[4.3, 1.5, .25], [0, 1.12, 0], 27], tall: [[6.4, 1.5, .25], [0, 1.32, 0], 26] },
  /* the two sides of a private match */ pair: { car: ['way', -12, 2.4, 1.1, 0], men: [{ at: [0, .42], yaw: -.18, pose: 'low' }, { at: [-.25, -.5], yaw: .1, pose: 'ready', foe: 1 }], cam: [[4.1, 1.18, 0], [0, 1.14, -.04], 26], tall: [[6.3, 1.3, 0], [0, 1.34, -.04], 26] },
  /* ---- the pages beside them ---- */
  /* the weapon in his hands */ gun: { car: ['way', -14, 1.1, .85, 0], men: [{ at: [0, 0], yaw: -.12, pose: 'ready' }], cam: [[1.95, 1.42, -.55], [.2, 1.16, -.06], 27], tall: [[2.6, 1.6, -1.3], [.2, 1.5, -.1], 30] },
  /* from the side */ side: { car: ['way', -3, 9, 0, 0], men: [{ at: [0, 0], yaw: 0, pose: 'aim' }], cam: [[.35, 1.36, -3.6], [.3, 1.2, 0], 25], tall: [[.3, 1.4, -5.4], [.1, 1.4, 0], 26] },
  /* over his shoulder, at what waits for him */ back: { car: ['way', 9, .6, 2.5, 0], men: [{ at: [0, 0], yaw: .12, pose: 'low' }], cam: [[-3.1, 1.75, .95], [.6, 1.25, -.1], 28], tall: [[-4.8, 1.8, .9], [.6, 1.4, 0], 28] },
  /* ---- the loadout: one for each weapon he carries ---- */
  prim: { car: ['way', -14, 1.1, .85, 0], men: [{ at: [0, 0], yaw: -.3, pose: 'ready' }], cam: [[3.3, 1.4, -.5], [.05, 1.16, 0], 26], tall: [[4.9, 1.42, -.5], [0, 1.3, 0], 26] },
  sec: { car: ['way', -14, 1.1, .85, 0], men: [{ at: [0, 0], yaw: -.8, pose: 'pist' }], cam: [[2.5, 1.46, .1], [.05, 1.24, -.05], 26], tall: [[4.6, 1.42, .1], [0, 1.32, 0], 26] },
  melee: { car: ['way', -14, 1.1, .85, 0], men: [{ at: [0, 0], yaw: -.1, pose: 'blade' }], cam: [[2.8, 1.3, .55], [.05, 1.2, 0], 27], tall: [[4.6, 1.36, .7], [0, 1.32, 0], 26] }
};
/* what a screen may show: [scene, place]. The next visit shows the next one. No place: that of the next map */
export const ROLL = { home: [['squad', 'mist'], ['deck', 'snow'], ['stand', 'city'], ['squad', 'dusk'], ['deck', 'dune'], ['line', 'street']], room: [['cabin'], ['line'], ['squad']], pvt: [['pair']], ar: [['gun', 'street'], ['gun', 'city'], ['gun', 'dusk']], re: [['side', 'snow'], ['side', 'dusk']], se: [['back', 'dune'], ['back', 'city']], load: ['city', 'street', 'mist', 'snow', 'dune', 'dusk'] };
