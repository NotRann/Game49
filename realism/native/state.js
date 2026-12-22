/* Realism native simulation: the one shared, mutable match state. Every system reads and writes this object; nothing else holds match state.
   G = running match, CFG = its configuration. The rest is grouped by the system that owns it; starting values are set in data.js. */

export const MS = {
  DF: undefined, touch: undefined, VW: undefined, VH: undefined, cover: undefined, CV: undefined, CG: undefined, CGn: undefined, 
  CGv: undefined, MAPD: undefined, PTS: undefined, SITES: undefined, SPAWN: undefined, FLOOR: undefined, DECOR: undefined, SEED: undefined, 
  NAV: undefined, NAVv: undefined, NAVn: undefined, NAVt: undefined, buyTab: undefined, buyCls: undefined, _ob: undefined, G: undefined, 
  CFG: undefined, PICKS: undefined, AC: undefined, MB: undefined, NB: undefined, SND_N: undefined, CASF: undefined, NVGR: undefined, 
  _h: undefined, _g: undefined, _m: undefined, _p: undefined, _k: undefined, XG: undefined, KB: undefined, REV: undefined, 
  kbWait: undefined, HOLD: undefined, fa: undefined, fn: undefined,
};
