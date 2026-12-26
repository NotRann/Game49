/* tiers.js — what the graphics settings of ARENA FPS really switch. One preset is a full set of the single settings; a single setting can be changed on top of it. No page access.
   scale: share of the screen's own pixels, up to px device pixels per css pixel · tex: side of a surface picture · nrm: relief and roughness of surfaces · sun: side of the world's sun shadow, 0 none · soft: taps across its edge · probe: light that reaches a place from the sky and from sunlit walls · gun: self-shadowing of the weapon in hand (tier of light.js)
   eye: the picture gets lighter in the dark and darker in the open, slowly · vol: sunlight on dust in the air · ssr: puddles and smooth floors show their neighbours
   aa: none, fxaa, m2, m4 (multisampling) · ao: contact darkening of the whole picture · bloom · fog: height fog and glow round the sun · refl: reflections of the arena's own sky · det: trims, pipes, frames on buildings · parts: share of particles · wx: weather, share of drops · sharp · vig · mblur · dof: blur of what is close while aiming */
export const PRE = {
  vlow: { n: 'ต่ำมาก', en: 'Very Low', px: 1, scale: .75, tex: 128, nrm: 0, sun: 0, soft: 0, probe: 0, gun: 'low', eye: 0, vol: 0, ssr: 0, aa: 'none', ao: 0, bloom: 0, fog: 0, refl: 0, det: 0, parts: .35, wx: .15, sharp: 0, vig: 0, mblur: 0, dof: 0 },
  low: { n: 'ต่ำ', en: 'Low', px: 1, scale: 1, tex: 256, nrm: 0, sun: 1024, soft: 1, probe: 0, gun: 'low', eye: 0, vol: 0, ssr: 0, aa: 'none', ao: 0, bloom: 0, fog: 0, refl: 0, det: 0, parts: .5, wx: .3, sharp: 0, vig: 0, mblur: 0, dof: 0 },
  mid: { n: 'กลาง · มือถือ', en: 'Medium · Mobile', px: 1.35, scale: 1, tex: 256, nrm: 1, sun: 2048, soft: 1, probe: 1, gun: 'low', eye: 1, vol: 0, ssr: 0, aa: 'fxaa', ao: 0, bloom: 0, fog: 1, refl: 1, det: 1, parts: .75, wx: .55, sharp: 0, vig: 0, mblur: 0, dof: 0 },
  high: { n: 'สูง · สมดุล', en: 'High · Balanced', px: 1.5, scale: 1, tex: 512, nrm: 1, sun: 2048, soft: 2, probe: 1, gun: 'mid', eye: 1, vol: 1, ssr: 1, aa: 'fxaa', ao: 1, bloom: 1, fog: 1, refl: 1, det: 1, parts: 1, wx: .8, sharp: .25, vig: 0, mblur: 0, dof: 0 },
  ultra: { n: 'สูงมาก · เครื่องแรง', en: 'Ultra · High-End', px: 2, scale: 1, tex: 1024, nrm: 1, sun: 4096, soft: 2, probe: 1, gun: 'mid', eye: 1, vol: 1, ssr: 1, aa: 'm4', ao: 1, bloom: 1, fog: 1, refl: 1, det: 2, parts: 1.2, wx: 1, sharp: .3, vig: .15, mblur: 0, dof: 0 },
  extreme: { n: 'สูงสุด', en: 'Extreme', px: 2.5, scale: 1, tex: 1024, nrm: 1, sun: 4096, soft: 3, probe: 1, gun: 'high', eye: 1, vol: 2, ssr: 1, aa: 'm4', ao: 2, bloom: 1, fog: 1, refl: 1, det: 2, parts: 1.5, wx: 1.4, sharp: .35, vig: .2, mblur: 0, dof: .5 }
};
export const ORDER = Object.keys(PRE), BASIC = 'low';
/* single settings of the menu: key, Thai name, English name, choices [value, Thai, English] */
export const SET = [
  ['scale', 'ความละเอียดภาพ', 'Render scale', [[.5, '50%', '50%'], [.65, '65%', '65%'], [.75, '75%', '75%'], [.85, '85%', '85%'], [1, '100%', '100%'], [1.25, '125%', '125%']]],
  ['tex', 'ผิววัสดุ', 'Texture quality', [[128, 'หยาบ', 'Coarse'], [256, 'กลาง', 'Medium'], [512, 'ละเอียด', 'Fine'], [1024, 'ละเอียดมาก', 'Very fine']]],
  ['nrm', 'ความนูนและความมันของผิว', 'Surface relief', [[0, 'ปิด', 'Off'], [1, 'เปิด', 'On']]],
  ['det', 'รายละเอียดอาคาร', 'Model detail', [[0, 'น้อย', 'Few'], [1, 'ปกติ', 'Normal'], [2, 'มาก', 'Many']]],
  ['sun', 'เงาจากดวงอาทิตย์', 'Sun shadows', [[0, 'ปิด', 'Off'], [1024, 'หยาบ', 'Coarse'], [2048, 'คม', 'Sharp'], [4096, 'คมมาก', 'Very sharp']]],
  ['soft', 'ขอบเงา', 'Shadow edge', [[1, 'แข็ง', 'Hard'], [2, 'นุ่ม', 'Soft'], [3, 'นุ่มมาก', 'Very soft']]],
  ['probe', 'แสงสะท้อนในที่ร่ม', 'Indirect light', [[0, 'ปิด', 'Off'], [1, 'เปิด', 'On']]],
  ['refl', 'เงาสะท้อนของสนาม', 'Reflections', [[0, 'ปิด', 'Off'], [1, 'เปิด', 'On']]],
  ['aa', 'ลบรอยหยัก', 'Anti-aliasing', [['none', 'ปิด', 'Off'], ['fxaa', 'FXAA', 'FXAA'], ['m2', 'MSAA 2x', 'MSAA 2x'], ['m4', 'MSAA 4x', 'MSAA 4x']]],
  ['ao', 'เงาตามซอก', 'Ambient occlusion', [[0, 'ปิด', 'Off'], [1, 'ปกติ', 'Normal'], [2, 'ละเอียด', 'Fine']]],
  ['fog', 'หมอกตามความสูงและแสงฟุ้ง', 'Volumetric haze', [[0, 'ปิด', 'Off'], [1, 'เปิด', 'On']]],
  ['vol', 'ลำแสงในอากาศ', 'Light shafts', [[0, 'ปิด', 'Off'], [1, 'เปิด', 'On'], [2, 'ละเอียด', 'Fine']]],
  ['ssr', 'เงาสะท้อนบนพื้นเปียกและพื้นมัน', 'Floor reflections', [[0, 'ปิด', 'Off'], [1, 'เปิด', 'On']]],
  ['eye', 'การปรับตาตามแสง', 'Eye adaptation', [[0, 'ปิด', 'Off'], [1, 'เปิด', 'On']]],
  ['parts', 'ควันและเศษ', 'Particles', [[.35, 'น้อย', 'Few'], [.75, 'กลาง', 'Medium'], [1, 'ปกติ', 'Normal'], [1.5, 'มาก', 'Many']]],
  ['wx', 'ฝน หิมะ ฝุ่น', 'Weather', [[0, 'ปิด', 'Off'], [.3, 'น้อย', 'Light'], [.8, 'ปกติ', 'Normal'], [1.4, 'มาก', 'Dense']]],
  ['bloom', 'แสงเรือง', 'Bloom', [[0, 'ปิด', 'Off'], [.6, 'เบา', 'Light'], [1, 'ปกติ', 'Normal']]],
  ['sharp', 'ความคม', 'Sharpening', [[0, 'ปิด', 'Off'], [.25, 'เบา', 'Light'], [.5, 'มาก', 'Strong']]],
  ['mblur', 'เบลอตามการหัน', 'Motion blur', [[0, 'ปิด', 'Off'], [.5, 'เบา', 'Light'], [1, 'มาก', 'Strong']]],
  ['dof', 'ชัดตื้นตอนเล็ง', 'Depth of field', [[0, 'ปิด', 'Off'], [.5, 'เบา', 'Light'], [1, 'มาก', 'Strong']]],
  ['vig', 'ขอบภาพเข้ม', 'Vignette', [[0, 'ปิด', 'Off'], [.2, 'เบา', 'Light'], [.4, 'มาก', 'Strong']]]
];
/* o: { q: preset or 'auto', g: { single changes } }; touch: a phone */
export const autoOf = (touch, hw = {}) => (touch ? (hw.mem && hw.mem <= 3 ? 'low' : 'mid') : hw.soft ? 'low' : 'high');
export function resolve(q, g, touch, hw) { const k = PRE[q] ? q : autoOf(touch, hw), o = { ...PRE[k], k }; for (const [s, , , L] of SET) if (g && g[s] != null && L.some((c) => c[0] === g[s])) o[s] = g[s]; if (touch) { o.tex = Math.min(o.tex, 512); o.sun = Math.min(o.sun, 2048); o.px = Math.min(o.px, 1.75); } return o; }
/* does the picture need to go through a buffer first */
export const viaBuffer = (s) => s.aa !== 'none' || s.ao > 0 || s.bloom > 0 || s.sharp > 0 || s.vig > 0 || s.mblur > 0 || s.dof > 0 || s.vol > 0 || s.ssr > 0;
