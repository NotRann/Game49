/* tiers.js — what the graphics settings of ARENA FPS really switch. One preset is a full set of the single settings; a single setting can be changed on top of it. No page access.
   scale: share of the screen's own pixels, up to px device pixels per css pixel · tex: side of a surface picture · nrm: relief and roughness of surfaces · sun: side of the world's sun shadow, 0 none · soft: taps across its edge · probe: light that reaches a place from the sky and from sunlit walls · gun: self-shadowing of the weapon in hand (tier of light.js)
   gi: light thrown on by what is lit nearby, out of the picture itself · cs: small shadows where things touch · sdist: half the width in metres of the fine shadow map round the player, 0 only the one of the whole arena · cloud: 0 none, 1 flat, 2 and 3 with depth · plan: a mirror of the real scene on wet, polished and water surfaces, share of the picture's size · pom: joints and stones with depth · ani: sharpness of floors far away · out: the land round the arena (outworld.js), 0 the old plain blocks · water: 0 flat, 1 waves, 2 waves, depth and foam at the shore · leaf: leaves in the wind · lod: how far away things keep their detail · grain, ca: film grain, colour fringes · grade: colours of the arena · mdl: how many times rounded shapes are subdivided · dres: fewer pixels by itself when pictures come late
   eye: the picture gets lighter in the dark and darker in the open, slowly · vol: sunlight on dust in the air · ssr: puddles and smooth floors show their neighbours
   aa: none, fxaa, m2, m4 (multisampling) · ao: contact darkening of the whole picture · bloom · fog: height fog and glow round the sun · refl: reflections of the arena's own sky · det: trims, pipes, frames on buildings · parts: share of particles · wx: weather, share of drops · sharp · vig · mblur: smear of a turning view · mvb: streaks at the edges while running or under thrust (arena/rush.js) · dof: blur of what is close while aiming */
export const PRE = {
  vlow: { n: 'ต่ำมาก', en: 'Very Low', px: 1, scale: .75, tex: 128, nrm: 0, edge: 0, sun: 0, soft: 0, probe: 0, gun: 'low', eye: 0, vol: 0, ssr: 0, aa: 'none', ao: 0, bloom: 0, fog: 0, refl: 0, det: 0, parts: .35, wx: .15, sharp: 0, vig: 0, mblur: 0, mvb: 0, dof: 0, gi: 0, cs: 0, sdist: 0, cloud: 1, plan: 0, pom: 0, ani: 1, water: 0, leaf: 0, lod: .6, grain: 0, ca: 0, grade: 1, dres: 1, mdl: 0, body: 0, acam: 0, rgba: 1, emis: 1, crea: 0, cres: 256, out: 0 },
  low: { n: 'ต่ำ', en: 'Low', px: 1, scale: 1, tex: 256, nrm: 0, edge: 0, sun: 1024, soft: 1, probe: 0, gun: 'low', eye: 0, vol: 0, ssr: 0, aa: 'none', ao: 0, bloom: 0, fog: 0, refl: 0, det: 0, parts: .5, wx: .3, sharp: 0, vig: 0, mblur: 0, mvb: 0, dof: 0, gi: 0, cs: 0, sdist: 0, cloud: 1, plan: 0, pom: 0, ani: 2, water: 0, leaf: 0, lod: .8, grain: 0, ca: 0, grade: 1, dres: 1, mdl: 1, body: 1, acam: 1, rgba: 1, emis: 2, crea: 1, cres: 256, out: 1 },
  mid: { n: 'กลาง · มือถือ', en: 'Medium · Mobile', px: 1.35, scale: 1, tex: 256, nrm: 1, edge: 0, sun: 2048, soft: 1, probe: 1, gun: 'low', eye: 1, vol: 0, ssr: 0, aa: 'fxaa', ao: 0, bloom: 0, fog: 1, refl: 1, det: 1, parts: .75, wx: .55, sharp: 0, vig: 0, mblur: 0, mvb: .5, dof: 0, gi: 0, cs: 0, sdist: 0, cloud: 1, plan: 0, pom: 0, ani: 4, water: 1, leaf: 1, lod: 1, grain: 0, ca: 0, grade: 1, dres: 1, mdl: 1, body: 1, acam: 2, rgba: 1, emis: 2, crea: 1, cres: 256, out: 1 },
  high: { n: 'สูง · สมดุล', en: 'High · Balanced', px: 1.5, scale: 1, tex: 512, nrm: 1, edge: 2, sun: 2048, soft: 2, probe: 1, gun: 'mid', eye: 1, vol: 1, ssr: 1, aa: 'fxaa', ao: 1, bloom: 1, fog: 1, refl: 1, det: 1, parts: 1, wx: .8, sharp: .25, vig: 0, mblur: 0, mvb: 1, dof: 0, gi: 0, cs: 1, sdist: 16, cloud: 1, plan: 0, pom: 0, ani: 8, water: 1, leaf: 1, lod: 1, grain: 0, ca: 0, grade: 1, dres: 1, mdl: 2, body: 1, acam: 2, rgba: 1, emis: 2, crea: 1, cres: 256, out: 2 },
  ultra: { n: 'สูงมาก · เครื่องแรง', en: 'Ultra · High-End', px: 2, scale: 1, tex: 1024, nrm: 1, edge: 2, sun: 4096, soft: 2, probe: 1, gun: 'mid', eye: 1, vol: 1, ssr: 1, aa: 'm4', ao: 1, bloom: 1, fog: 1, refl: 1, det: 2, parts: 1.2, wx: 1, sharp: .3, vig: .15, mblur: 0, mvb: 1, dof: 0, gi: 1, cs: 1, sdist: 22, cloud: 2, plan: .5, pom: 1, ani: 16, water: 2, leaf: 1, lod: 1.6, grain: 0, ca: 0, grade: 1, dres: 1, mdl: 2, body: 1, acam: 3, rgba: 1, emis: 2, crea: 1, cres: 512, out: 3 },
  extreme: { n: 'สูงสุด', en: 'Extreme', px: 2.5, scale: 1, tex: 1024, nrm: 1, edge: 2, sun: 4096, soft: 3, probe: 1, gun: 'high', eye: 1, vol: 2, ssr: 1, aa: 'm4', ao: 2, bloom: 1, fog: 1, refl: 1, det: 2, parts: 1.5, wx: 1.4, sharp: .35, vig: .2, mblur: 0, mvb: 1, dof: .5, gi: 2, cs: 2, sdist: 28, cloud: 3, plan: .75, pom: 2, ani: 16, water: 2, leaf: 1, lod: 2.4, grain: 0, ca: 0, grade: 1, dres: 1, mdl: 3, body: 1, acam: 3, rgba: 1, emis: 2, crea: 1, cres: 1024, out: 3 }
};
export const ORDER = Object.keys(PRE), BASIC = 'low';
/* single settings of the menu: key, Thai name, English name, choices [value, Thai, English] */
/* fifth entry: what it does, sixth: true when it only shows on some arenas */
const OFF = [0, 'ปิด', 'Off'], ON = [1, 'เปิด', 'On'];
export const GROUPS = [['pix', 'ความคมของภาพ', 'Display'], ['light', 'แสง', 'Lighting'], ['shade', 'เงา', 'Shadows'], ['sky', 'ท้องฟ้าและอากาศ', 'Sky and atmosphere'], ['mir', 'เงาสะท้อน', 'Reflections'], ['mat', 'วัสดุและพื้นผิว', 'Materials'], ['env', 'สิ่งแวดล้อม', 'Environment'], ['post', 'เอฟเฟกต์ภาพ', 'Post-processing']];
export const SET = [
  ['scale', 'ความละเอียดภาพ', 'Render scale', [[.5, '50%', '50%'], [.65, '65%', '65%'], [.75, '75%', '75%'], [.85, '85%', '85%'], [1, '100%', '100%'], [1.25, '125%', '125%']], 'pix', 'ลดแล้วเร็วขึ้นมากที่สุด'],
  ['dres', 'ลดความละเอียดเองเมื่อเครื่องช้า', 'Dynamic resolution', [OFF, [1, 'รักษา 60 FPS', 'Keep 60 FPS'], [90, 'รักษา 90 FPS', 'Keep 90 FPS'], [120, 'รักษา 120 FPS', 'Keep 120 FPS'], [144, 'รักษา 144 FPS', 'Keep 144 FPS']], 'pix', 'ลดได้ถึง 60% แล้วคืนให้เมื่อไหว ไม่เกินที่จอแสดงได้ บนมือถือรักษาความลื่นแบบเดิม ดูค่าปัจจุบันได้ในหน้าจอเฟรม'],
  ['aa', 'ลบรอยหยัก', 'Anti-aliasing', [['none', 'ปิด', 'Off'], ['fxaa', 'FXAA', 'FXAA'], ['taa', 'TAA', 'TAA'], ['m2', 'MSAA 2x', 'MSAA 2x'], ['m4', 'MSAA 4x', 'MSAA 4x']], 'pix', 'TAA เนียนสุดกับเส้นบาง แต่ภาพนุ่มลงเวลาหัน'],
  ['mdl', 'ความโค้งมนของรูปทรง', 'Model detail', [[0, 'เรียบง่าย', 'Plain'], [1, 'ปกติ', 'Normal'], [2, 'ละเอียด', 'Fine'], [3, 'ละเอียดมาก', 'Very fine']], 'pix', 'คน รถ ถัง และกระสอบ ปั้นให้มนขึ้นทีละขั้น'],
  ['acam', 'ลายปืนเคลื่อนไหว', 'Animated camo quality', [[0, 'ปิด', 'Off'], [1, 'ต่ำ', 'Low'], [2, 'สูง', 'High'], [3, 'สูงมาก', 'Ultra']], 'mat', 'ปิดแล้วลายยังอยู่ครบแต่หยุดนิ่ง ระดับต่ำวาดลายแบบเรียบ ระดับสูงมากเพิ่มประกายตามมุมมอง'],
  ['rgba', 'สีอาร์จีบีวิ่ง', 'RGB animation', [[0, 'ปิด', 'Off'], [1, 'เปิด', 'On']], 'mat', ''],
  ['emis', 'แสงเรืองของลายปืน', 'Emissive effects', [[0, 'ปิด', 'Off'], [1, 'เบา', 'Low'], [2, 'เต็ม', 'High']], 'mat', ''],
  ['crea', 'ลายตอบสนองการยิง', 'Reactive camo effects', [[0, 'ปิด', 'Off'], [1, 'เปิด', 'On']], 'mat', ''],
  ['cres', 'ความละเอียดลายปืน', 'Camo material resolution', [[256, 'ต่ำ', 'Low'], [512, 'กลาง', 'Medium'], [1024, 'สูง', 'High']], 'mat', 'มีผลแมตช์ถัดไป'],
  ['body', 'เห็นร่างกายตัวเอง', 'Own body', [[0, 'ปิด', 'Off'], [1, 'เปิด', 'On']], 'pix', 'ก้มแล้วเห็นเสื้อเกราะ ซองแม็ก ขา และรองเท้า ปิดแล้วเห็นขาเฉพาะตอนสไลด์'],
  ['lod', 'ระยะที่ยังเห็นรายละเอียด', 'Detail distance', [[.6, 'ใกล้', 'Near'], [.8, 'ค่อนข้างใกล้', 'Fairly near'], [1, 'ปกติ', 'Normal'], [1.6, 'ไกล', 'Far'], [2.4, 'ไกลมาก', 'Very far']], 'pix', 'ปืนของคนอื่นใช้รูปอย่างง่ายเมื่อไกลกว่านี้'],
  ['probe', 'แสงสะท้อนรอบสนาม', 'Global illumination', [OFF, ON], 'light', 'แสงฟ้าและแสงจากกำแพงที่โดนแดด คิดไว้ล่วงหน้าทั้งสนาม'],
  ['gi', 'แสงสะท้อนใกล้ตัว', 'Screen-space bounce light', [OFF, [1, 'ปกติ', 'Normal'], [2, 'ละเอียด', 'Fine']], 'light', 'สีของพื้นและผนังติดไปบนของข้าง ๆ คิดจากภาพที่เห็น'],
  ['ao', 'เงาตามซอก', 'Ambient occlusion', [OFF, [1, 'ปกติ', 'Normal'], [2, 'ละเอียด', 'Fine']], 'light', ''],
  ['eye', 'การปรับตาตามแสง', 'Eye adaptation', [OFF, ON], 'light', ''],
  ['sun', 'เงาจากดวงอาทิตย์', 'Shadow resolution', [OFF, [1024, 'หยาบ', 'Coarse'], [2048, 'คม', 'Sharp'], [4096, 'คมมาก', 'Very sharp']], 'shade', ''],
  ['soft', 'ขอบเงา', 'Shadow edge', [[1, 'แข็ง', 'Hard'], [2, 'นุ่ม', 'Soft'], [3, 'นุ่มมาก', 'Very soft']], 'shade', ''],
  ['sdist', 'ระยะเงาละเอียดรอบตัว', 'Near shadow distance', [OFF, [10, '10 ม.', '10 m'], [16, '16 ม.', '16 m'], [22, '22 ม.', '22 m'], [28, '28 ม.', '28 m']], 'shade', 'ชั้นเงาที่สองรอบผู้เล่น มีเงาของคนด้วย เฉพาะคอมและเงาระดับคมขึ้นไป'],
  ['cs', 'เงาสัมผัส', 'Contact shadows', [OFF, [1, 'ปกติ', 'Normal'], [2, 'ละเอียด', 'Fine']], 'shade', 'เงาเล็กตรงที่ของแตะพื้น'],
  ['cloud', 'เมฆ', 'Clouds', [OFF, [1, 'แบน', 'Flat'], [2, 'มีความลึก', 'Volumetric'], [3, 'มีความลึก ละเอียด', 'Volumetric, fine']], 'sky', ''],
  ['fog', 'หมอกตามความสูงและแสงฟุ้ง', 'Height fog and scattering', [OFF, ON], 'sky', ''],
  ['vol', 'ลำแสงในอากาศ', 'Light shafts', [OFF, ON, [2, 'ละเอียด', 'Fine']], 'sky', ''],
  ['wx', 'ฝน หิมะ ฝุ่น', 'Weather', [OFF, [.3, 'น้อย', 'Light'], [.8, 'ปกติ', 'Normal'], [1.4, 'มาก', 'Dense']], 'sky', ''],
  ['refl', 'ท้องฟ้า HDR สะท้อนบนผิว', 'HDR sky reflections', [OFF, ON], 'mir', 'ท้องฟ้าความสว่างสูงของสนามนั้นให้ทั้งแสงและเงาสะท้อน'],
  ['ssr', 'เงาสะท้อนจากภาพ', 'Screen-space reflections', [OFF, ON], 'mir', 'พื้นเปียกและพื้นมันเห็นสิ่งที่อยู่ในภาพ'],
  ['plan', 'กระจกเงาจริงบนพื้นเปียก พื้นมัน และน้ำ', 'Planar reflections', [OFF, [.35, 'หยาบ', 'Coarse'], [.5, 'ปกติ', 'Normal'], [.75, 'ละเอียด', 'Fine']], 'mir', 'วาดฉากจริงอีกครั้งจากใต้พื้น แพงที่สุดในหน้านี้ ทำเฉพาะสนามที่มีผิวแบบนั้น'],
  ['tex', 'ผิววัสดุ', 'Texture quality', [[128, 'หยาบ', 'Coarse'], [256, 'กลาง', 'Medium'], [512, 'ละเอียด', 'Fine'], [1024, 'ละเอียดมาก', 'Very fine']], 'mat', ''],
  ['ani', 'ความคมของพื้นไกล', 'Anisotropic filtering', [[1, 'ปิด', 'Off'], [2, '2x', '2x'], [4, '4x', '4x'], [8, '8x', '8x'], [16, '16x', '16x']], 'mat', ''],
  ['nrm', 'ความนูนและความมันของผิว', 'Surface relief', [OFF, ON], 'mat', ''],
  ['edge', 'ขอบสึกและคราบ', 'Wear and grime', [OFF, [1, 'สีและคราบ', 'Colour'], [2, 'เต็ม ขอบรับแสง', 'Full, rounded edges']], 'mat', 'ขอบกำแพงและตู้กร่อน คราบน้ำไหลจากด้านบน ฝุ่นตามซอก ต้องเปิดความนูนของผิว'],
  ['pom', 'ร่องและหินมีความลึก', 'Parallax mapping', [OFF, [1, 'ปกติ', 'Normal'], [2, 'ละเอียด', 'Fine']], 'mat', 'ต้องเปิดความนูนของผิวด้วย'],
  ['det', 'รายละเอียดอาคาร', 'Model detail', [[0, 'น้อย', 'Few'], [1, 'ปกติ', 'Normal'], [2, 'มาก', 'Many']], 'env', ''],
  ['out', 'โลกรอบสนาม', 'Surroundings', [[0, 'เรียบง่าย', 'Plain'], [1, 'น้อย', 'Few'], [2, 'ปกติ', 'Normal'], [3, 'มาก', 'Many']], 'env', 'เมือง ป่า ภูเขา ถนน ควัน และรถที่อยู่นอกเขต มีผลแมตช์ถัดไป'],
  ['water', 'น้ำ', 'Water', [[0, 'เรียบ', 'Flat'], [1, 'มีคลื่น', 'Waves'], [2, 'คลื่น ความลึก และฟองที่ฝั่ง', 'Waves, depth and shore']], 'env', 'เฉพาะสนามที่มีน้ำ'],
  ['leaf', 'ใบไม้ไหวตามลม', 'Wind in leaves', [OFF, ON], 'env', ''],
  ['parts', 'ควันและเศษ', 'Particles', [[.35, 'น้อย', 'Few'], [.75, 'กลาง', 'Medium'], [1, 'ปกติ', 'Normal'], [1.5, 'มาก', 'Many']], 'env', ''],
  ['bloom', 'แสงเรือง', 'Bloom', [OFF, [.6, 'เบา', 'Light'], [1, 'ปกติ', 'Normal']], 'post', ''],
  ['grade', 'โทนสีของสนาม', 'Colour grading', [[0, 'กลาง ๆ', 'Neutral'], [1, 'ตามสนาม', 'Per arena']], 'post', ''],
  ['sharp', 'ความคม', 'Sharpening', [OFF, [.25, 'เบา', 'Light'], [.5, 'มาก', 'Strong']], 'post', ''],
  ['mblur', 'เบลอตามการหัน', 'Motion blur', [OFF, [.5, 'เบา', 'Light'], [1, 'มาก', 'Strong']], 'post', ''],
  ['mvb', 'เบลอตามความเร็ว', 'Movement blur', [OFF, [.5, 'ต่ำ', 'Low'], [1, 'กลาง', 'Medium'], [1.5, 'สูง', 'High']], 'post', 'ขอบภาพพร่าเป็นเส้นตอนวิ่ง ไต่ผนัง และใช้แรงขับ กลางภาพยังชัด ปิดเองเมื่อเครื่องตั้งลดการเคลื่อนไหว'],
  ['dof', 'ชัดตื้นตอนเล็ง', 'Depth of field', [OFF, [.5, 'เบา', 'Light'], [1, 'มาก', 'Strong']], 'post', ''],
  ['grain', 'เกรนฟิล์ม', 'Film grain', [OFF, [.5, 'เบา', 'Light'], [1, 'มาก', 'Strong']], 'post', ''],
  ['ca', 'ขอบสีเหลื่อม', 'Chromatic aberration', [OFF, [.5, 'เบา', 'Light'], [1, 'มาก', 'Strong']], 'post', ''],
  ['vig', 'ขอบภาพเข้ม', 'Vignette', [OFF, [.2, 'เบา', 'Light'], [.4, 'มาก', 'Strong']], 'post', '']
];
/* o: { q: preset or 'auto', g: { single changes } }; touch: a phone */
export const autoOf = (touch, hw = {}) => (touch ? (hw.mem && hw.mem <= 3 ? 'low' : 'mid') : hw.soft ? 'low' : PRE[hw.k] ? hw.k : 'high');
export function resolve(q, g, touch, hw) { const k = PRE[q] ? q : autoOf(touch, hw), o = { ...PRE[k], k }; for (const [s, , , L] of SET) if (g && g[s] != null && L.some((c) => c[0] === g[s])) o[s] = g[s]; if (touch) { o.tex = Math.min(o.tex, 512); o.sun = Math.min(o.sun, 2048); o.px = Math.min(o.px, 1.75); o.plan = Math.min(o.plan, .35); } return o; }
/* does the picture need to go through a buffer first */
export const viaBuffer = (s) => s.aa !== 'none' || s.ao > 0 || s.bloom > 0 || s.sharp > 0 || s.vig > 0 || s.mblur > 0 || s.mvb > 0 || s.dof > 0 || s.vol > 0 || s.ssr > 0 || s.gi > 0 || s.cs > 0 || s.plan > 0 || s.grain > 0 || s.ca > 0;
