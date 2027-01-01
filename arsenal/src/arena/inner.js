/* inner.js — what is inside a weapon: how it works, which groups of parts that takes, what can be chosen for them, how they wear.
   This is a game's picture of real machines: right in kind, not in measure. Nothing here says how to make, change or repair a real one.
   To add a group: a line in GROUPS, its name in the systems that have it (SYS), a shape in inner_view.js. To add a choice: a line in INNER.
   sure: 1 the way this weapon works is known · 0 taken from its class, and the page says so */
/* key: [name, what it is for] */
export const GROUPS = {
  brl: ['ลำกล้องและรังเพลิง', 'รังเพลิงรับนัดที่ป้อนเข้ามาและกันแรงดันไว้ ลำกล้องพากระสุนไปตรงทาง'],
  bolt: ['ชุดลูกเลื่อน', 'ดันนัดเข้ารังเพลิง ปิดท้ายไว้ตอนยิง แล้วถอยออกมาเพื่อเริ่มรอบใหม่'],
  ext: ['ชุดคัดปลอกและเข็มแทงชนวน', 'เข็มจุดนัด ขอรั้งดึงปลอกเปล่าออกจากรังเพลิง'],
  spr: ['ชุดสปริงส่ง', 'รับแรงลูกเลื่อนที่ถอย แล้วส่งกลับไปข้างหน้าเพื่อป้อนนัดใหม่'],
  gas: ['ระบบแก๊ส', 'แบ่งแก๊สจากลำกล้องส่วนน้อยมาทำงานแทนมือ'],
  lock: ['ชุดขัดกลอน', 'ยึดลำกล้องกับลูกเลื่อนไว้ด้วยกันจนแรงดันลดลงแล้วจึงปล่อย'],
  roll: ['ลูกกลิ้งหน่วง', 'ลูกกลิ้งถ่วงให้ลูกเลื่อนเปิดช้าลงโดยไม่ต้องใช้แก๊ส'],
  trg: ['ชุดลั่นไก', 'ไก กระเดื่อง และนกสับ ปล่อยทีละนัดหรือต่อเนื่องตามที่ปืนออกแบบ'],
  feed: ['ระบบป้อนกระสุน', 'สปริงกับแท่นดันนัดถัดไปขึ้นมารอหน้าลูกเลื่อน'],
  belt: ['ชุดป้อนสายกระสุน', 'กลไกบนฝาลากสายเข้าทีละข้อตามจังหวะลูกเลื่อน'],
  pump: ['ก้านชัก', 'ต่อประกับหน้าเข้ากับลูกเลื่อน มือชักหนึ่งครั้งเท่ากับหนึ่งรอบ'],
  cyl: ['โม่และแกนหมุน', 'แต่ละช่องเป็นรังเพลิงของตัวเอง หมุนไปทีละช่องเมื่อขึ้นนก'],
  house: ['โครงใน', 'รางที่ชิ้นอื่นวิ่งและยึดอยู่ ผิวลื่นและแข็งทำให้ทั้งชุดสึกช้า'],
  cell: ['เซลล์พลังงาน', 'เก็บพลังงานของแต่ละนัด'], cool: ['ชุดระบายความร้อน', 'พาความร้อนออกจากหัวปล่อยระหว่างยิง'], emit: ['หัวปล่อย', 'แปลงพลังงานเป็นลำหรือก้อนที่ออกจากปากลำกล้อง'], elec: ['แผงควบคุม', 'คุมจังหวะชาร์จ ยิง และระบายความร้อน'], rail: ['รางเร่ง', 'สนามแม่เหล็กเร่งกระสุนไปตามราง']
};
/* key: [name, how one round goes through it, the groups front to back] */
export const SYS = {
  di: ['แก๊สดันตรง', 'แก๊สไหลย้อนตามท่อเข้าไปในชุดลูกเลื่อน ดันให้ถอยแล้วหมุนปลดกลอน', ['brl', 'gas', 'bolt', 'ext', 'feed', 'trg', 'spr', 'house']],
  sp: ['ลูกสูบแก๊สช่วงสั้น', 'แก๊สดันลูกสูบสั้น ๆ ลูกสูบเคาะก้าน ก้านส่งลูกเลื่อนให้วิ่งถอยเอง', ['brl', 'gas', 'bolt', 'ext', 'feed', 'trg', 'spr', 'house']],
  lp: ['ลูกสูบแก๊สช่วงยาว', 'ลูกสูบติดกับชุดลูกเลื่อน ถอยไปด้วยกันทั้งระยะ', ['brl', 'gas', 'bolt', 'ext', 'feed', 'trg', 'spr', 'house']],
  roll: ['ลูกกลิ้งหน่วง', 'แรงถอยต้องบีบลูกกลิ้งเข้าก่อน ลูกเลื่อนจึงเปิดช้าลงเอง ไม่มีท่อแก๊ส', ['brl', 'roll', 'bolt', 'ext', 'feed', 'trg', 'spr', 'house']],
  blow: ['โบลว์แบ็ก', 'ไม่มีกลอน น้ำหนักลูกเลื่อนกับแรงสปริงถ่วงไว้จนแรงดันลดลง', ['brl', 'bolt', 'ext', 'feed', 'trg', 'spr', 'house']],
  dly: ['โบลว์แบ็กหน่วงเวลา', 'คล้ายโบลว์แบ็ก แต่มีคานหรือร่องถ่วงให้เปิดช้าลง', ['brl', 'lock', 'bolt', 'ext', 'feed', 'trg', 'spr', 'house']],
  rec: ['แรงถอยลำกล้อง', 'ลำกล้องกับลูกเลื่อนถอยไปด้วยกันช่วงแรก แล้วจึงแยกจากกัน', ['brl', 'lock', 'bolt', 'ext', 'feed', 'trg', 'spr', 'house']],
  man: ['ลูกเลื่อนชักมือ', 'มือยกคันรั้งปลดกลอน ดึงถอยคัดปลอก แล้วดันส่งนัดใหม่', ['brl', 'bolt', 'ext', 'feed', 'trg', 'house']],
  pump: ['ชักประกับ', 'มือชักประกับ ก้านชักพาลูกเลื่อนถอยและกลับ', ['brl', 'pump', 'bolt', 'ext', 'feed', 'trg', 'house']],
  lev: ['คานเหวี่ยง', 'เหวี่ยงคานลง ลูกเลื่อนถอยและนัดใหม่ยกขึ้นมา', ['brl', 'bolt', 'ext', 'feed', 'trg', 'house']],
  rev: ['ลูกโม่', 'ขึ้นนกแล้วโม่หมุนไปช่องถัดไป ไม่มีลูกเลื่อนและไม่ทิ้งปลอก', ['brl', 'cyl', 'trg', 'house']],
  brk: ['หักลำ', 'ปลดสลักแล้วหักลำกล้องลงเพื่อเปลี่ยนนัดด้วยมือ', ['brl', 'ext', 'trg', 'house']],
  em: ['อาวุธพลังงาน', 'ชาร์จ ปล่อย และระบายความร้อน ไม่มีปลอกกระสุน', ['emit', 'cool', 'elec', 'cell', 'trg']],
  mag: ['เร่งด้วยแม่เหล็ก', 'รางแม่เหล็กเร่งกระสุนแทนดินขับ', ['rail', 'cool', 'elec', 'cell', 'feed', 'trg']]
};
const OF = [
  ['hg', /Python|Model 500|RSh|1858|Redhawk|Judge|MP-412|Mateba|Webley|Nagant M1895|Enfield No\.2|SASS|MTs-569|Mojave|Astaroth|Stubb/, 'rev'], ['hg', /Thunder 50|TP-82/, 'brk'],
  ['hg', /Deagle/, 'sp'], ['hg', /Makarov|Škorpion|ZiP 22|Uzi Pro/, 'blow'], ['hg', /Glock|Beretta|Colt|SIG|Five|GSh|Luger|P38|Tokarev|Hi-Power|Nambu|C96|Grizzly/, 'rec'], ['hg', /./, 'rec', 0],
  ['*', /Citori|Stevens DB|DT11/, 'brk'],
  ['*', /HK416|M38A7|M27 IAR|APC556|HK433|ACR|SCAR|SIG MCX|G36|MG36|AUG A1|AUG HBAR|EF88|AR-18|L85|L86|L22|QBZ|QBU|BREN|ARX200|PL8|SSR|SVT|AVS|SKS|Dragunov|SVU|716|FAL\b|FALO|SA58|M1 Carbine|Gewehr 43|M14|EBR|M21$|MP7|MPX|LWRC|MCR|Type 63/, 'sp'],
  ['ar', /AUG/, 'sp'],
  ['smg', /AKS-74U/, 'lp'], ['smg', /Vector|P50|CMMG/, 'dly'], ['smg', /B&T MP9/, 'rec'], ['*', /MP5|HK33|HK91|CETME|Ameli|Shroud/, 'roll'], ['smg', /PPSh|PP-19|Bizon|UMP|MAC-10|TEC-9|Uzi|EVO|P90|M3A1|Colt 633|Thompson|MP 40|Sten|Type 100|MAB|PPS-43|Suomi|Owen|MP 28|Lanchester|PPD|APC|AR-57|AUG|MGV|Vityaz/, 'blow'], ['smg', /./, 'blow', 0],
  ['*', /FAMAS/, 'dly'], ['*', /MG 34|MG 42|MG3 |M1919|Johnson|M82|XM109|Lynx|Browning Auto-5/, 'rec'],
  ['*', /AK-|AKS|AK\b|RPK|Galil|SIG SG|Saiga|Vepr|AS Val|VSS|PKM|PKP|Type 73|M249|Minimi|RPD|Negev|BAR\b|Bren Mk|DP-27|Type 96|Type 99 LMG|Lewis|STG44|FG 42|M1 Garand|Tavor|F2000|Stoner 6|K2$|Type 88|OTs-14|ShAK|AN-94|AEK/, 'lp'],
  ['*', /M4A1|M16A|Colt|MK18|C7A2|C8A3|M231|Honey Badger|SR-25|M110A1|MK12|K1A|Peacekeeper|SWAT 5/, 'di'],
  ['sg', /Origin|USAS|SPAS|M10 Breacher/, 'sp']
];
/* → { k, n, how, G, sure } or null for blades and launchers. spec: the model of it */
export function innerOf(w, spec) {
  if (!w || w[2] === 'me' || w[2] === 'ln') return null; const s = spec || {}, name = w[0], c = w[2]; let k = '', sure = 1; if (s.xbow) return null;
  if (s.em && s.em !== 'smart') k = s.em === 'mag' ? 'mag' : 'em'; else if (/Coilgun|XR-3 Ion|MORS|Sunder|Crossbow|Torque 35/.test(name)) return null;
  else if (s.rev && c !== 'sg') k = 'rev'; else if (s.brk) k = 'brk'; else if (s.man === 'bolt') k = 'man'; else if (s.man === 'pump') k = 'pump'; else if (s.man === 'lever') k = 'lev'; else if (s.rev || /Striker/.test(name)) k = 'rev';
  if (!k) { for (const [q, re, f, u = 1] of OF) if ((q === '*' || q === c) && re.test(name)) { k = f; sure = u; break; } } if (!k) { k = c === 'sg' ? 'sp' : c === 'lmg' ? 'lp' : c === 'ar' ? 'di' : 'sp'; sure = 0; } if (s.fic) sure = 0;
  let G = SYS[k][2]; if (s.belt) G = G.map((g) => (g === 'feed' ? 'belt' : g)); return { k, n: SYS[k][0], how: SYS[k][1], G, sure };
}
/* ---------- what can be chosen inside. Every one costs something; [id, name, note, line, level] as in parts.js. wear: how fast the whole weapon wears ---------- */
const AUTO = ['di', 'sp', 'lp', 'roll', 'blow', 'dly', 'rec'];
export const INNER = {
  xispr: { n: 'ชุดสปริงส่ง', en: 'Return Spring', g: 'spr', k: AUTO, p: [['lite', 'Light Return Spring', 'รอบยิงไวขึ้น แต่สะบัดและสึกเร็ว', 'rpm+3 up+5 wear+14', 4], ['hvy', 'Heavy Return Spring', 'ลูกเลื่อนไม่กระแทกท้าย ปลายปืนนิ่ง ยิงช้าลงเล็กน้อย', 'up-5 imp-6 rpm-2 rl+4 wear-10', 10], ['wire9', 'Flat-Wire Spring', 'แรงส่งเท่ากันทุกนัดและทนกว่า ปืนหนักขึ้น', 'inc-5 wear-18 stf+4', 16]] },
  xigas: { n: 'ระบบแก๊ส', en: 'Gas System', g: 'gas', k: ['di', 'sp', 'lp'], p: [['low', 'Restricted Gas', 'นุ่มและสึกช้า ยิงช้าลง', 'up-5 side-3 rpm-3 wear-12', 7], ['open', 'Open Gas', 'รอบยิงไวขึ้น เด้งและสึกเร็ว', 'rpm+3 up+5 wear+18', 12], ['reg', 'Gas Regulator', 'จังหวะเท่ากันทุกนัด ปลายปืนหนักขึ้น', 'inc-4 rec+3 ads+3 wear-6', 19]] },
  xiroll: { n: 'ลูกกลิ้งหน่วง', en: 'Roller Set', g: 'roll', k: ['roll'], p: [['slow', 'Slow-Opening Roller Set', 'เปิดช้า นิ่งและทน', 'up-6 rpm-3 wear-10', 8], ['fast', 'Quick-Opening Roller Set', 'เปิดไว รอบสูงขึ้น คืนศูนย์ช้าลง', 'rpm+3 rec-5 wear+14', 15]] },
  xilock: { n: 'ชุดขัดกลอน', en: 'Lock-Up', g: 'lock', k: ['rec', 'dly'], p: [['fit', 'Close-Fitted Lock-Up', 'ขัดแน่น แม่นขึ้น สึกเร็วกว่า', 'first-6 hip-3 rl+4 wear+10', 9], ['duty', 'Duty Lock-Up', 'หลวมกว่านิดหนึ่ง ทนและพร้อมไว', 'wear-20 stf-3 first+5', 14]] },
  xiext: { n: 'ชุดคัดปลอก', en: 'Extractor Set', g: 'ext', k: [...AUTO, 'man', 'pump', 'lev'], p: [['wide', 'Wide-Claw Extractor', 'คัดแน่นอน กลับมายิงไวหลังเปลี่ยนแม็ก', 'rl-4 wear-8 ads+3', 6], ['lite', 'Lightweight Striker', 'นัดแรกคม สึกเร็วขึ้น', 'first-5 wear+10 stf+2', 13]] },
  xifeed: { n: 'สปริงและแท่นป้อน', en: 'Follower Set', g: 'feed', k: [...AUTO, 'man', 'pump', 'lev', 'mag'], p: [['firm', 'Firm Follower Spring', 'นัดขึ้นมาไว อัดแม็กฝืดกว่า', 'rl-4 wear-5 stf+3', 5], ['slick', 'Low-Friction Follower', 'บรรจุลื่นมือ ยิงยาวไม่นิ่งเท่าเดิม', 'rl-6 inc+4 wear+6', 11]] },
  xisur: { n: 'ผิวราง', en: 'Rail Finish', g: 'house', k: [...AUTO, 'man', 'pump', 'lev', 'rev', 'brk'], p: [['hard', 'Hardened Rails', 'สึกช้าลงมาก หนักขึ้นนิดหนึ่ง', 'wear-25 ads+3', 3], ['slip', 'Polished Rails', 'ทุกอย่างลื่น พร้อมยิงไว สึกเร็วขึ้นเล็กน้อย', 'stf-4 rec+3 wear+8 noise+3', 17], ['dry', 'Dry-Film Coat', 'เงียบลงและไม่ต้องดูแลบ่อย รอบช้าลงนิดหนึ่ง', 'noise-4 wear-12 rpm-1', 22]] }
};
export const isIn = (s) => s in INNER; /* the parts one can see from outside: a spring is no reason to build the model again */ export const outer = (att) => { let n = 0; for (const s in att) if (isIn(s)) n = 1; if (!n) return att || {}; const o = {}; for (const s in att) if (!isIn(s)) o[s] = att[s]; return o; };
/* '' or why this one is not for this weapon */
export function whyIn(w, spec, s) { const o = innerOf(w, spec); if (!o) return 'อาวุธนี้ไม่มีกลไกภายในให้ปรับ'; if (spec && spec.fic && !AUTO.includes(o.k)) return 'ระบบของปืนสมมติกระบอกนี้ไม่รองรับ'; if (!INNER[s].k.includes(o.k)) return `ปืนนี้ทำงานแบบ${o.n} ไม่มีชิ้นนี้`; if (s === 'xifeed' && o.G.includes('belt')) return 'ปืนนี้ป้อนด้วยสายกระสุน'; return ''; }
/* where else a group is changed: the places of the Gunsmith that belong to it */
export const PLACES = { bolt: ['xbolt'], trg: ['trg', 'xfc'], brl: ['bar', 'pbar'], feed: ['xifeed', 'mag', 'pmag', 'xmw'], pump: ['xbolt'], cyl: ['xrv'], spr: ['xispr'], gas: ['xigas'], roll: ['xiroll'], lock: ['xilock', 'xsl'], ext: ['xiext'], house: ['xisur'], cell: ['xcell'], cool: ['xcool'], emit: ['xemit', 'xfoc'], elec: ['xele'], rail: ['xacc', 'xsta'], belt: ['mag'] };
/* ---------- wear. 0 new … 1 worn out. After RAG a group is worth a look: it costs the few percent below, in matches against bots only. It never adds a jam or breaks anything ---------- */
export const RAG = .6, FRESH = 300, RATE = { spr: .16, gas: .14, ext: .12, roll: .1, lock: .1, bolt: .08, feed: .08, belt: .1, brl: .07, pump: .09, cyl: .07, trg: .05, house: .03, emit: .12, cool: .1, elec: .04, cell: .06, rail: .12 };
/* a weapon made to fire a lot lasts longer; one that fires seldom is looked at round by round */ const CL = { lmg: .5, ar: 1, smg: .9, br: 1.3, mk: 2.6, sn: 6, sg: 3.2, hg: 1.7 };
export const WORN = { spr: 'rpm-2 inc+4', gas: 'rpm-2 up+4', ext: 'rl+4', roll: 'rpm-2 rec-4', lock: 'hip+4 first+3', bolt: 'rec-5', feed: 'rl+5', belt: 'rl+5', brl: 'hip+4 first+4 rng-2', pump: 'stf+5', cyl: 'rl+4', trg: 'stf+4 first+3', house: 'stab+4', emit: 'rng-4', cool: 'heat+5', elec: 'ads+4', cell: 'rl+4', rail: 'rng-3', new: 'first-2 stab-3' };
/* how much n rounds take off. f: the wear of the build, percent (tune().raw.wear) */
export const wearBy = (w, g, n, f = 0) => n / 1000 * (RATE[g] || .05) * (CL[w[2]] || 1) * (1 + f / 100);
/* how it is written into the parts of a weapon for one match: att.iw */ export const lineIn = (v) => String(v || '').split(',').map((g) => WORN[g] || '').filter(Boolean).join(' ');
