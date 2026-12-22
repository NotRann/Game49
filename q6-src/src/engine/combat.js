// Q6 combat tuning — ONE place for every lethality number. Documented in Q6_COMBAT_DAMAGE_REFERENCE.md.
// Philosophy: nobody is a bullet sponge. Unarmoured people (player included) die from one or two good hits; position decides who lands them.
export const LETHAL_HP = 56;            // enemy hit points are capped here (existing mission hp > 56 becomes ARMOR instead of a bigger pool)
export const EXPOSED_MULT = 2;          // hit in the back / while unaware = double damage (one hit with pistol, bat, pipe, knife)
export const ARMOR_FIRST_HIT = .4;      // an armoured enemy takes 40% from the FIRST hit, then the plate is gone (costs roughly one extra hit)
export const PLAYER_HP = 100;
export const VEST = { hits: 2, gun: .6, melee: .75 };   // Inspector vest: the next 2 hits do 60% (gun) / 75% (melee), then it is gone (about +1 hit to survive).
// Enemy firearms (damage is per bullet/pellet that reaches the player). Player HP 100.
export const ENEMY_GUN = {
  pistol: { dmg: 50, cd: [1.05, 1.5], pellets: 1, spread: .05, burst: 1, gap: 0, range: 175, life: 1.4, noise: 200, spd: 230, aim: .34, snd: { rate: 1, vol: .55 } },
  smg: { dmg: 24, cd: [1.3, 1.8], pellets: 1, spread: .17, burst: 3, gap: .09, range: 150, life: 1.1, noise: 230, spd: 250, aim: .4, snd: { rate: 1.3, vol: .45 } },
  shotgun: { dmg: 20, cd: [1.6, 2.1], pellets: 5, spread: .42, burst: 1, gap: 0, range: 95, life: .32, noise: 260, spd: 230, aim: .45, snd: { rate: .62, vol: .9 } } };
// Enemy melee: dmg to player, reach, wind-up (telegraph, seconds), cooldown.
export const ENEMY_MELEE = { none: { dmg: 34, reach: 26, wind: .26, cd: 1 }, pipe: { dmg: 50, reach: 28, wind: .34, cd: 1.15 }, knife: { dmg: 50, reach: 24, wind: .22, cd: .9 }, bat: { dmg: 50, reach: 30, wind: .36, cd: 1.2 }, axe: { dmg: 100, reach: 30, wind: .5, cd: 1.5 } };
// delayed_fatality: a fatal hit on an AWARE enemy starts this window; takedowns/unaware kills are instant.
export const DYING = { dur: 1.5, speed: .35, fireAt: .5, stopT: .22 };
// Who is aware enough to get a final action
export const isAware = (e) => e.state === 'alert' || e.state === 'search';
export const gunOf = (w) => ENEMY_GUN[w] || null;
export const meleeOf = (w) => ENEMY_MELEE[w] || ENEMY_MELEE.none;
// sprite sets that exist in the atlas: none / pipe / pistol
export const sprOf = (w) => (ENEMY_GUN[w] ? 'pistol' : (w === 'none' ? 'none' : 'pipe'));
// Per-perspective player handling (identity stays distinct): accel = how fast velocity follows input (1/s), rl = reload time multiplier,
// spread = aim error multiplier, draw = weapon switch delay (s).
export const PROFILE = {
  recorder: { accel: 10, rl: 1.25, spread: 1.15, draw: .22, vest: 0 },
  operator: { accel: 17, rl: .65, spread: 1, draw: .08, vest: 0 },
  inspector: { accel: 11, rl: 1, spread: .7, draw: .16, vest: VEST.hits },
  aftermath: { accel: 10, rl: 1, spread: 1, draw: .2, vest: 0 } };
// Reload seconds per gun; magazine sizes live in WPN.mag.
export const RELOAD = { pistol: .85, smg: 1.25, shotgun: 1.5 };
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
