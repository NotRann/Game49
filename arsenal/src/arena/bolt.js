/* bolt.js — sniper rifles whose bolt is worked by hand, and what each is for. One list for handling (gunplay.js), damage (balance.js), recoil (recoil.js) and the hands (play.js → range.js).
   Not in here, and so untouched: self-loading sniper rifles, anti-materiel rifles, marksman rifles and everything else. boltOf() gives null for them.
   t: share of the class time to bring the scope up · reach: one-shot distance · up: climb · back: how fast the view comes back · mv: what walking costs while aimed */
const S = (s) => new Set(s.split('|'));
/* self-loading, as their models are */
export const SEMISN = S('Relay L5|Longwave X9|Signal .50|GM6 Lynx|Barrett M82|Barrett XM109|Longbow|Carrack .300|Shadow SK|Dragunov (BO6)|Dragunov (MW19)|Mjolnir ASR|OSV-96');
export const ROLE = {
  light: { n: 'Lightweight', t: .66, reach: .92, up: .76, back: 1.5, mv: .8, q: S('Remington 700|Karabiner 31|LR 7.62|VKS Vykhlop|AI AWS|JG-90|VS Recon|Kestrel LR1|LA-B 330|Steyr SSG 69|Blaser R93 Tactical') },
  std: { n: 'Standard', t: .72, reach: 1, up: .84, back: 1.42, mv: 1, q: S('') },
  heavy: { n: 'Heavy', t: .85, reach: 1.15, up: .97, back: 1.25, mv: 1.25, q: S('AI AX50 (MWIII)|AI AX50 (MWII)|AI AX50 (MW19)|MORS|Barrett MRAD|Zastava M93|FJX Imperium|Victus XMR') } };
/* how far the sight must be up, as drawn, for the shot to go where it points. The scope stands in line with the eye from here on */
export const READY = .94;
/* share of the damage in the legs, and where they end (share of the height of the eyes) */
export const LIMB = .8, LEG = .44;
/* w: row of the catalogue. → 'light', 'std', 'heavy' or '' */
export const roleOf = (w) => (w[2] !== 'sn' || w[3] === 'am' || SEMISN.has(w[0]) ? '' : ROLE.light.q.has(w[0]) ? 'light' : ROLE.heavy.q.has(w[0]) ? 'heavy' : 'std');
export const boltOf = (w) => ROLE[roleOf(w)] || null;

/* marksman rifles whose bolt or lever is worked by hand */ export const HANDMK = S('Mosin–Nagant|Oris 8.6|Mauser Kar98k|Remington 700|SA-B 50|Q Mini Fix|FT300|Obrez|Mosin AA9130|Marlin Model 336|MK2 Carbine|Lee-Enfield Mk III|Lee-Enfield No.4|Springfield M1903|Type 99 Arisaka|Type 38 Arisaka|MAS-36|Carcano M1938|Mannlicher M1895|M1917 Enfield|Lebel M1886|De Lisle Carbine|Krag–Jørgensen M1894|Berthier M1916|Ross Mk III');
/* a pistol whose bolt is turned and pulled by hand */ export const HANDHG = S('Welrod Mk II');
/* one careful shot at a time: every sniper rifle, and every marksman rifle worked by hand (bolt or lever). For the player only, not for the computer players:
   the help with aiming on a touch screen is stronger, reaches further, and stays on when it is switched off for everything else (own: at least this much of the usual, k: times what is set); the shot catches a body this much wider and a head this much larger, metres on each side */
export const fineOf = (w) => !!w && (w[2] === 'sn' || w[2] === 'mk' && HANDMK.has(w[0]));
export const FINE = { own: 1, k: 1.45, dist: 85, angle: .2, near: .05, body: .1, head: .06 };
