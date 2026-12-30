/* perks.js — Specialist Equipment: 24 passive perks, eight for the legs (mob), eight for the fight (com), eight for what is seen and heard (rec). One of each kind, never two.
   The only place with their numbers, their words and their rules. Everybody else asks b.pk, a flat list of factors that is made once, when somebody takes his equipment (compile): 1, 0 or '' = as without. Nothing is worked out in the middle of a match.
   Rules that need more than a factor (finding, taking over, footprints, supplies) are in perk_rules.js. No pictures and no page here: arena_perks.js draws them.
   What none of them may do: more damage, less recoil, ammunition out of nothing, full protection from anything, a look through walls. */
export const CATS = { mob: { n: 'MOBILITY', th: 'การเคลื่อนที่' }, com: { n: 'COMBAT', th: 'การต่อสู้' }, rec: { n: 'RECON', th: 'การลาดตระเวน' } }, ORDER = ['mob', 'com', 'rec'];
/* modes with weapons or bodies of their own: nobody brings equipment there. The firing range has it, to try it out */
export const NOT_IN = ['gg', 'run', 'asc', 'train'];
/* for whoever has none of the 24 */
export const NONE = Object.freeze({ on: 0, ids: Object.freeze({ mob: '', com: '', rec: '' }),
  tacT: 1, tacR: 1, tacW: 1, spent: .7, /* length of the sprint, how fast it comes back, the pause before; the share it needs after running dry */
  slCd: 1, slRec: 1, dvHold: 1, dvCd: 1, supRec: 1, turn: 1, land: 1, /* pauses after a slide and a dive, turning round, taking hold after a landing */
  climb: 1, fall: 1, o2: 1, air: 1, low: 1, stance: 1, out: 1, /* climbing, landing shock, breath, spread in the air and in a slide, getting down and up, weapon up after a run */
  step: 1, trace: 0, start: 1, noTac: 0, run: 0, side: 0, latK: 1,
  rl: 1, sw: 1, toss: 1, pool: 0, gung: 0, focus: 0, view: 1, qr: 0, scav: 0, tired: 1, slip: 1, jam: 1, two: 0,
  blast: 1, fire: 1, eod: 0, daze: 1, ghost: 0, eng: 0, cold: 0, track: 0, hard: 0, si: 0 });
/* fx: what is different from NONE. d: what it does, cost: what it does not do. ww and nx: the same thing as equipment of 1944 and of 2061 [name, one line] */
export const PERKS = {
  boots: { c: 'mob', n: 'Reinforced Boots', d: 'วิ่งเต็มฝีเท้าได้นานขึ้น 35% ฟื้นแรงเร็วขึ้น และวิ่งต่อได้เร็วขึ้นหลังหมดแรง', cost: 'ความเร็ววิ่งเท่าเดิม', fx: { tacT: 1.35, tacR: 1.4, tacW: .6, spent: .45 }, ww: ['Hobnail Marching Boots', 'พื้นหนังตอกหมุดเหล็ก เดินทัพทั้งวัน'], nx: ['Kinetic Sole Units', 'พื้นรองเท้าเก็บแรงกระแทกคืนเป็นกำลังวิ่ง'] },
  agile: { c: 'mob', n: 'Agile', d: 'ต่อท่าวิ่ง สไลด์ พุ่ง และกระโดดได้เร็วขึ้น ลุกหลังสไลด์และพุ่งไวขึ้น เปลี่ยนทิศแล้วเสียจังหวะน้อยลง', cost: 'ไม่เพิ่มความเร็วหรือระยะวิ่ง', fx: { slCd: .6, slRec: 1.7, dvHold: .6, dvCd: .6, supRec: 1.35, turn: 1.45, land: 1.35 }, ww: ['Light Assault Webbing', 'สายโยงเบา ไม่ถ่วงเวลาลุก'], nx: ['Reflex Joint Servos', 'มอเตอร์ข้อต่อพาตัวกลับมายืนทันที'] },
  mount: { c: 'mob', n: 'Mountaineer', d: 'ปีน ปีนขอบ และข้ามสิ่งกีดขวางเร็วขึ้น 25% กลั้นหายใจใต้น้ำนานขึ้น 60% ลงพื้นแล้วกล้องกระแทกน้อยลง', cost: 'ใช้ไม่ได้บนพื้นราบ', fx: { climb: .75, fall: .45, o2: .625 }, ww: ['Mountain Troop Rope', 'เชือกป่านและตะขอของทหารภูเขา'], nx: ['Grip-Field Gauntlets', 'ถุงมือยึดผิว พร้อมถังอากาศสำรอง'] },
  dext: { c: 'mob', n: 'Dexterity', d: 'คุมปืนได้ดีขึ้นขณะกระโดด สไลด์ และพุ่ง ย่อและหมอบเร็วขึ้น ยกปืนหลังวิ่งและพุ่งเร็วขึ้น', cost: 'ยืนยิงเหมือนเดิม และไม่ลดแรงถีบ', fx: { air: .55, low: .7, stance: 1.45, out: .7 }, ww: ['Paratrooper Sling', 'สายสะพายพลร่ม ปืนอยู่ชิดมือเสมอ'], nx: ['Stabilised Weapon Rig', 'แขนยึดปืนรักษาแนวขณะเคลื่อนที่'] },
  covert: { c: 'mob', n: 'Covert Movement', d: 'เสียงเท้า กระโดด และลงพื้นเบาลงมากบนทุกพื้นผิว ศัตรูตามหาคุณจากการเคลื่อนไหวได้ยากขึ้น', cost: 'ไม่กันโดรน เรดาร์ หรือเซนเซอร์', fx: { step: .35, trace: .6 }, ww: ['Rubber-Soled Raid Shoes', 'รองเท้าพื้นยางของหน่วยจู่โจม'], nx: ['Acoustic Damping Weave', 'ใยผ้าดูดเสียงรอบข้อเท้าและพื้นรองเท้า'] },
  slip: { c: 'mob', n: 'Slipstream', d: 'ออกตัวเร็วขึ้นมาก ทั้งจากยืนนิ่งและจากเดินเป็นวิ่ง', cost: 'ความเร็วสูงสุดเท่าเดิม', fx: { start: 1.6 }, ww: ['Stripped Field Kit', 'ทิ้งเป้หลัง เหลือเท่าที่ต้องใช้'], nx: ['Launch Actuators', 'ตัวช่วยขาปล่อยกำลังในก้าวแรก'] },
  mara: { c: 'mob', n: 'Marathon Runner', d: 'วิ่งธรรมดาเร็วขึ้นตลอดเวลาโดยไม่หมดแรง', cost: 'ใช้ Tactical Sprint ไม่ได้ และเดินเร็วเท่าเดิม', fx: { noTac: 1, run: .5 }, ww: ['Messenger Runner Kit', 'ชุดพลนำสาร วิ่งทั้งแนวรบไม่หยุด'], nx: ['Endurance Exo-Frame', 'โครงขาตั้งรอบคงที่สำหรับระยะไกล'] },
  strafe: { c: 'mob', n: 'Combat Strafe', d: 'เดินข้างและถอยหลังเร็วขึ้น สลับซ้ายขวาไวขึ้น ทั้งตอนยืนและตอนเล็ง', cost: 'วิ่งไปข้างหน้าเร็วเท่าเดิม', fx: { side: .12, latK: 1.5 }, ww: ['Close-Quarters Ankle Wraps', 'ผ้าพันแข้งแน่น ก้าวข้างมั่นคง'], nx: ['Lateral Thrust Braces', 'ค้ำข้อเท้าส่งแรงไปด้านข้าง'] },
  fast: { c: 'com', n: 'Fast Hands', d: 'ยกปืน สลับปืน และขว้างอุปกรณ์เร็วขึ้น บรรจุเร็วขึ้น 12% และเก็บแม็กที่ยังมีกระสุนไว้', cost: 'การทิ้งแม็กแบบรีบ (กดสองครั้ง) ไม่เร็วขึ้นอีก', fx: { rl: .88, sw: .68, toss: .75, out: .8 }, ww: ['Rigger-Cut Pouches', 'กระเป๋ากระสุนตัดฝาออก หยิบได้ทันที'], nx: ['Haptic Loader Gloves', 'ถุงมือนำมือเข้าหาแม็กกาซีนเอง'] },
  tacmag: { c: 'com', n: 'Tactical Mag', d: 'กระสุนสำรองรวมเป็นกองเดียว เช่น 30/150 บรรจุก่อนหมดแล้วนัดที่เหลือกลับเข้ากองสำรอง', cost: 'กระสุนรวมเท่าเดิม และไม่ได้บรรจุเร็วขึ้น', fx: { pool: 1 }, ww: ['Pooled Ammunition Bandolier', 'สายสะพายกระสุน เติมแม็กให้เต็มเสมอ'], nx: ['Auto-Sorting Mag Cell', 'กล่องจัดกระสุนเข้าแม็กให้ระหว่างรบ'] },
  gung: { c: 'com', n: 'Gung-Ho', d: 'วิ่งเต็มฝีเท้าต่อได้ขณะบรรจุกระสุนและขณะใช้อุปกรณ์', cost: 'ไม่ได้บรรจุหรือขว้างเร็วขึ้น', fx: { gung: 1 }, ww: ['Assault Vest', 'เสื้อจู่โจม ของทุกอย่างอยู่หน้าอก'], nx: ['Momentum Harness', 'สายรัดถ่วงสมดุลให้มือว่างขณะวิ่ง'] },
  focus: { c: 'com', n: 'Focus', d: 'แผนที่เห็นกว้างขึ้น 30% และศัตรูที่ถูกตรวจพบแล้วมีลูกศรบอกทิศที่หัน', cost: 'ไม่ได้หาศัตรูเพิ่มให้', fx: { focus: 1, view: 1.3 }, ww: ["Scout's Map Case", 'แผนที่ลายมือพลลาดตระเวน กับเข็มทิศ'], nx: ['Tactical Overlay Node', 'โหนดรวมข้อมูลทิศทางของเป้าหมาย'] },
  quick: { c: 'com', n: 'Quick Recovery', d: 'กำจัดศัตรูแล้วแรงวิ่งกลับมาเต็ม และเลือดเริ่มฟื้นทันทีโดยไม่ต้องรอ', cost: 'เลือดฟื้นด้วยความเร็วปกติ และหยุดเมื่อโดนยิง', fx: { qr: 1 }, ww: ['Combat Ration Tin', 'กล่องเสบียงกับยาชูแรงของแนวหน้า'], nx: ['Adrenal Regulator', 'ตัวปรับฮอร์โมน ตอบสนองต่อการปะทะ'] },
  scav: { c: 'com', n: 'Scavenger', d: 'ศัตรูที่ถูกกำจัดทิ้งซองกระสุนไว้ เดินผ่านแล้วได้แม็กสำหรับปืนที่ใช้กระสุนกลุ่มเดียวกัน', cost: 'ไม่เติมเครื่องยิงและอุปกรณ์', fx: { scav: 1 }, ww: ['Salvage Haversack', 'ย่ามเก็บกระสุนจากสนามรบ'], nx: ['Matter Reclaimer', 'เครื่องแปรกระสุนที่เก็บได้ให้เข้ากับปืน'] },
  loaded: { c: 'com', n: 'Loaded & Prepared', d: 'แขนไม่สั่นจากความล้า ปืนขัดข้องน้อยลง 75% และบรรจุพลาดน้อยลง 80%', cost: 'เวลาบรรจุปกติเท่าเดิม และยังขัดข้องได้', fx: { tired: 0, slip: .2, jam: .25 }, ww: ['Armourer’s Cleaning Kit', 'น้ำมัน แปรง และก้านแยงของช่างอาวุธ'], nx: ['Diagnostic Weapon Link', 'ตรวจปืนทุกนัดและเตือนก่อนขัดข้อง'] },
  over: { c: 'com', n: 'Overkill', d: 'พกปืนหลักได้สองกระบอก', cost: 'ไม่มีปืนรอง กระสุนและน้ำหนักเท่าเดิม', fx: { two: 1 }, ww: ['Twin Rifle Sling', 'สายสะพายปืนยาวสองกระบอก'], nx: ['Dual Mag-Lock Mount', 'แท่นแม่เหล็กหลังรับปืนหลักสองกระบอก'] },
  eod: { c: 'rec', n: 'EOD', d: 'ระเบิดและไฟทำร้ายน้อยลง 40% มีเครื่องหมายเตือนทิศของระเบิดที่อยู่ใกล้', cost: 'โดนจรวดหรือระเบิดเต็มตัวยังตายได้', fx: { blast: .6, fire: .6, eod: 1 }, ww: ['Sapper’s Probe Kit', 'เหล็กแทงหาทุ่นและเสื้อบุของทหารช่าง'], nx: ['Blast Sensor Plating', 'เกราะซับแรงระเบิดพร้อมตัวตรวจสารระเบิด'] },
  tacres: { c: 'rec', n: 'Tactical Resistance', d: 'ตาพร่าและมึนสั้นลงครึ่งหนึ่ง ภาพและเสียงกลับมาเร็วขึ้น', cost: 'ยังโดนผลอยู่ และไม่กัน EMP', fx: { daze: .5 }, ww: ['Smoked Goggles and Ear Wax', 'แว่นกันแสงกับขี้ผึ้งอุดหู'], nx: ['Sensory Filter Visor', 'กรองแสงและเสียงในเสี้ยววินาที'] },
  ghost: { c: 'rec', n: 'Ghost', d: 'ขณะเคลื่อนที่ โดรน UAV เรดาร์พกพา เครื่องจับการเคลื่อนไหว และเครื่องจับชีพจรมองไม่เห็นคุณ', cost: 'ยืนนิ่งแล้วยังถูกจับได้ เครื่องสอดแนมขั้นสูงและตาเปล่ายังเห็น', fx: { ghost: 1 }, ww: ['Signals Deception Orders', 'คำสั่งลวงสัญญาณ ตำแหน่งคุณไม่ตรงกับที่ดักฟังได้'], nx: ['Phase-Shift Cloak Liner', 'ซับในกลบสัญญาณเมื่อร่างกายเคลื่อนที่'] },
  eng: { c: 'rec', n: 'Engineer', d: 'เห็นอุปกรณ์และกับดักของศัตรูใน 14 เมตร กดค้างใกล้ ๆ เพื่อแฮ็กให้เป็นของทีมคุณ', cost: 'แฮ็กใช้เวลา 1.6 ถึง 5 วินาที แฮ็กเครื่องที่มีคนบังคับไม่ได้', fx: { eng: 1 }, ww: ['Field Engineer’s Toolset', 'คีม สายไฟ และคู่มืออาวุธข้าศึก'], nx: ['Intrusion Spike', 'เข็มเจาะระบบ เปลี่ยนเจ้าของเครื่องได้'] },
  cold: { c: 'rec', n: 'Cold-Blooded', d: 'ป้อมปืน โดรน และเครื่องที่เล็งเองมองไม่เห็นคุณ ศูนย์จับความร้อนและจรวดตามความร้อนจับคุณไม่ได้', cost: 'เข้าใกล้กว่า 5 เมตรหรือยิงปืนแล้วเครื่องจะเห็น คนยังเห็นปกติ', fx: { cold: 1 }, ww: ['Wet Wool Camouflage', 'ผ้าคลุมเปียกโคลน กลืนกับพื้น'], nx: ['Thermal Null Suit', 'ชุดคงอุณหภูมิผิวให้เท่ากับฉากหลัง'] },
  track: { c: 'rec', n: 'Tracker', d: 'เห็นรอยเท้าใหม่ของศัตรูใน 30 เมตร และศัตรูที่อยู่ในสายตาสว่างขึ้นเมื่อใช้กล้องกลางคืน', cost: 'รอยจางหายใน 7 วินาที ไม่เห็นคนหลังกำแพง', fx: { track: 1 }, ww: ['Pathfinder’s Lantern', 'ตะเกียงบังแสง ส่องรอยบนพื้น'], nx: ['Spectral Trail Scanner', 'อ่านร่องรอยความร้อนที่ฝ่าเท้าทิ้งไว้'] },
  hard: { c: 'rec', n: 'Hardline', d: 'รางวัลต่อเนื่องทุกชิ้นใช้ K.O. น้อยลงหนึ่ง', cost: 'ไม่ต่ำกว่า 2 K.O. และไม่มีผลเมื่อเลือกนับด้วยแต้ม', fx: { hard: 1 }, ww: ['Field Telephone Priority', 'สายตรงถึงกองบัญชาการ'], nx: ['Command Uplink Token', 'รหัสลัดคิวสนับสนุนจากวงโคจร'] },
  sigint: { c: 'rec', n: 'Signal Interference', d: 'เมื่ออุปกรณ์สอดแนมของศัตรูพบคุณหรือเพื่อนใน 12 เมตร ตำแหน่งจะคลาดเคลื่อนและหายไปเร็วครึ่งหนึ่ง EMP และการถูกทำเครื่องหมายสั้นลง', cost: 'ไม่ได้ซ่อนจากการตรวจพบ', fx: { si: 1 }, ww: ['Jamming Radio Pack', 'วิทยุส่งคลื่นรบกวนบนหลัง'], nx: ['Electronic Warfare Halo', 'สนามรบกวนสัญญาณรอบตัวทั้งทีม'] }
};
/* what is not a factor. metres and seconds */
export const TUNE_P = {
  ghost: { v: 2.2, after: .35 },                                   /* counts as moving above this speed, after this long */
  si: { r: 12, t: .5, off: 4, emp: .6, mark: .5 },                  /* around him; how long a report lasts, how far it is off, EMP and mark */
  cold: { near: 5, shot: 1.6 },                                    /* machines see him from here on, and for so long after a shot */
  hard: { less: 1, min: 2 },
  qr: { wait: 4.5 },
  eod: { r: 10, n: 3 },
  eng: { see: 14, reach: 3.2, lose: 3.9, pts: 50, gap: .25 },       /* finds from, begins at, breaks off at; score, once for each thing */
  track: { step: 1.5, life: 7, r: 30, max: 160 },
  scav: { r: 1.7, life: 20 }, run: { fire: .45 } };
/* what can be taken over, seconds. Not in here = cannot: what flies on its own, what somebody steers, what is no machine (a sheet of cover, a door wedge of steel stays with its door) */
export const HACK = { fphone: 1.6, anchor: 2, tripg: 2, mine: 2, bound: 2, incmine: 2, trip: 2.4, shock: 2, c4: 1.6, aps: 2.4, mbox: 1.6, motion: 1.6, radar: 2.4, sensor: 1.6, jam: 2, decoy: 1.6, noise: 1.6, /* rewards that stand on the ground */ sentry: 5, trophy: 3, ammo: 2, post: 3, plates: 2, skyg: 4, humt: 4, bulw: 5 };
/* ---------- choosing ---------- */
export const inCat = (c) => Object.keys(PERKS).filter((k) => PERKS[k].c === c);
/* whatever comes from a save, a page or another player: one of the right kind for each place, or nothing. Never throws */
export function clean(s) { const o = { mob: '', com: '', rec: '' }; if (s && typeof s === 'object') for (const c of ORDER) { const k = s[c]; if (typeof k === 'string' && Object.prototype.hasOwnProperty.call(PERKS, k) && PERKS[k].c === c) o[c] = k; } return o; }
/* one word for a message or a save: 'boots.fast.eod' */
export const pack = (s) => { const q = clean(s); return ORDER.map((c) => q[c]).join('.'); }, unpack = (t) => { const a = String(t || '').split('.'); return clean({ mob: a[0], com: a[1], rec: a[2] }); };
const made = new Map();
/* the factors of a choice. Two that touch the same thing are multiplied, each counts once: there is no way to have one twice */
export function compile(sel) { const s = clean(sel), id = pack(s); if (id === '..') return NONE; let k = made.get(id); if (k) return k; k = { ...NONE, on: 1, ids: Object.freeze(s) }; for (const c of ORDER) if (s[c]) { const f = PERKS[s[c]].fx; for (const q in f) k[q] = NONE[q] === 1 ? k[q] * f[q] : f[q]; } made.set(id, Object.freeze(k)); return k; }
export const allowed = (mode) => !NOT_IN.includes(mode);
/* may this be the second weapon? Without Overkill: only what is one (a sidearm, a launcher) */
export const secondOk = (sel, id, isSecond) => !id || isSecond(id) || compile(sel).two === 1;
