import { MAPS } from './maps.js';
/* era.js — which time a place belongs to, and what may be carried there. One answer for menus, loadout screen, computer players and the match itself; nothing here is only a picture. An arena says its era (m.era): 'ww2' 1939 to 1945 · none: today · 'nexus' the programme of the 2060s.
   Weapons: OPX_DATA.WW2 (legacy_data.js) for 1939 to 1945, OPX_DATA.FI[id].era for the programme. A weapon of those years is not to be had elsewhere, except the ten that the old catalogue always had; a weapon of today is never to be had there. */
export const ERAS = { ww2: { n: 'WWII', th: 'สงครามโลกครั้งที่สอง', y: '1939–1945' }, '': { n: 'MODERN', th: 'ปัจจุบัน', y: '' }, nexus: { n: 'NEXUS', th: 'โครงการ NEXUS', y: '206X' } };
export const NATIONS = { us: ['UNITED STATES', 'สหรัฐอเมริกา', 'US'], uk: ['UNITED KINGDOM', 'สหราชอาณาจักร', 'UK'], su: ['SOVIET UNION', 'สหภาพโซเวียต', 'USSR'], de: ['GERMANY', 'เยอรมนี', 'GER'], jp: ['JAPAN', 'ญี่ปุ่น', 'JPN'] };
export const WW = {
  /* calls for help that were possible with a field telephone, a radio and an aircraft */ sk: ['ammo', 'cover', 'care', 'mortar', 'gunr', 'airstrike', 'airdrop', 'carpet'],
  gear: ['frag', 'semtex', 'molotov', 'c4', 'knife', 'thermite', 'bound', 'smoke', 'stim', 'mbox', 'plate'],
  me: ['Knife', 'Combat Knife', 'FS Fighting Knife', 'Shovel', 'Pickaxe', 'Axe', 'Machete', 'Katana', 'Sledgehammer'],
  /* what one begins with, by nation: rifle, pistol */ kit: { us: ['br|M1 Garand', 'hg|Colt M1911A1'], uk: ['mk|Lee-Enfield No.4', 'hg|Webley Mk VI'], su: ['br|SVT-40', 'hg|Tokarev TT-33'], de: ['mk|Mauser Kar98k', 'hg|Walther P38'], jp: ['mk|Type 99 Arisaka', 'hg|Type 14 Nambu'] } };
const D = () => (globalThis.window && window.OPX_DATA) || {};
export const eraOf = (m) => (m && m.era) || '';
export function gunOk(id, era) { if (!id) return true; const q = D(), f = q.FI && q.FI[id]; if (f && f.era) return f.era === era; const [c, n] = id.split('|'); if (era === 'ww2') return c === 'me' ? WW.me.includes(n) : !!(q.WW2 && q.WW2[id]); return !(q.WW && q.WW[id]); }
export const skOk = (k, era) => era !== 'ww2' || WW.sk.includes(k), gearOk = (k, era) => !k || era !== 'ww2' || WW.gear.includes(k);
/* who fought with it: 1 his own side, 0 the other */ export const ofNation = (id, n) => { const q = D().WW2, m = q && q[id]; return m ? (m.by.includes(n) ? 1 : 0) : 1; };
/* was it there yet? The computer players of a map carry nothing that was made only later (yr: the year of the map). The player may, he has the whole war to choose from */ export const known = (id, k) => { const m = MAPS.find((q) => q.k === k), q = D().WW2, w = q && q[id]; return !m || !m.yr || !w || w.y <= m.yr; };
/* captured or out of date: seldom seen with that army */ export const rare = (id, n) => { const w = (D().WW2 || {})[id]; return !!w && (n === 'de' && w.c !== 'de' || id === 'mk|M1917 Enfield'); };
/* the match looks again at what it is given: whoever comes with something of another time gets what belongs here */
export function guard(o, m) { const e = eraOf(m), s = (m.sides || [])[0], K = e === 'ww2' ? WW.kit[s] || WW.kit.us : null; const g = o.guns || {}, bad = []; const use = (k, d) => { if (g[k] && !gunOk(g[k], e)) { bad.push(g[k]); g[k] = d; g[k + 'c'] = ''; } }; if (o.guns) { o.guns = { ...g }; const h = o.guns, fix = (k, d) => { if (h[k] && !gunOk(h[k], e)) { bad.push(h[k]); h[k] = d; if (k !== 'me') h[k + 'c'] = ''; } }; fix('p', K ? K[0] : 'ar|Colt M4A1'); fix('s', K ? K[1] : 'hg|Glock 17'); fix('me', ''); void use; }
  if (o.botGuns) { const L = o.botGuns.filter((id) => gunOk(id, e)); o.botGuns = L.length ? L : K ? Object.values(WW.kit).map((q) => q[0]) : ['ar|Colt M4A1', 'ar|AK-47']; } if (o.botSide && !gunOk(o.botSide, e)) o.botSide = K ? 'hg|Walther P38' : 'hg|Glock 17'; if (o.knife && !gunOk(o.knife, e)) o.knife = 'me|Knife';
  if (o.gear && e === 'ww2') o.gear = { ...o.gear, l: gearOk(o.gear.l, e) ? o.gear.l : 'frag', t: gearOk(o.gear.t, e) ? o.gear.t : 'smoke' }; return bad; }
