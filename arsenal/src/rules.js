/* rules.js — which attachments physically fit which weapon, derived from the weapon's own specification (not from its class alone).
   why(spec, weaponRow, slot, index) → 0 when it fits, else a reason code of WHY. Used at build time (tools/build_gunsmith_data.mjs) and by the tests. */
/* what those years had, by place and number: none of the shared parts so far */ const LEG = { opt: [15] };
export const WHY = {
  sup: 'มีท่อเก็บเสียงติดตายตัวจากโรงงาน', two: 'ลำกล้องคู่ ใส่อุปกรณ์ปากลำกล้องเดี่ยวไม่ได้', noz: 'ไม่มีเกลียวปากลำกล้อง', gap: 'ปืนลูกโม่มีช่องว่างที่ลูกโม่ จึงเก็บเสียงไม่ได้',
  shrt: 'ลำกล้องสั้นกว่าประกับหรือหลอดกระสุนของปืนนี้', und: 'ไม่มีรางใต้ลำกล้อง หรือมีด้ามจับหน้าในตัวแล้ว', gl: 'ประกับสั้นหรือปืนเบาเกินไปสำหรับเครื่องยิงลูกระเบิด', las: 'ไม่มีรางสำหรับติดเลเซอร์',
  tubm: 'บรรจุทีละนัดหรือใช้แม็กในตัว ถอดเปลี่ยนไม่ได้', uniq: 'แม็กกาซีนแบบเฉพาะของรุ่นนี้ ไม่มีแบบอื่น', belt: 'ปืนสายพานใช้แม็กแบบนี้ไม่ได้', cal: 'ชุดแปลงขนาดกระสุนไม่ตรงกับปืนนี้', nomg: 'ไม่มีแม็กขนาดนี้สำหรับปืนรุ่นนี้', drum: 'ปืนนี้ใช้กับแม็กดรัมไม่ได้', pair: 'แม็กทรงนี้ประกบคู่กันไม่ได้',
  old: 'กล้องเล็งยุคสงครามโลก ใส่ได้เฉพาะปืนยุคนั้น',
  leg: 'ปืนยุคสงครามโลก ใส่ชิ้นส่วนสมัยใหม่ไม่ได้',
  fic: 'ชิ้นส่วนนี้ทำมาสำหรับปืนจริง ระบบของปืนสมมติกระบอกนี้ไม่รองรับ',
  grip: 'ด้ามจับเป็นชิ้นเดียวกับตัวปืน', stk: 'พานท้ายเป็นชิ้นเดียวกับตัวปืน', shot: 'ใช้กับลูกซองเท่านั้น', slug: 'ลูกซองใช้กระสุนชนิดนี้ไม่ได้', s556: 'ใช้กับปืน 5.56 เท่านั้น', man: 'ปืนขึ้นลำด้วยมือ ใส่ชุดเร่งกลไกหรือสปริงไม่ได้', cyl: 'ปืนลูกโม่และปืนหักลำไม่มีแม็กกาซีน', bow: 'หน้าไม้ใส่ชิ้นส่วนนี้ไม่ได้', none: 'อาวุธนี้ปรับแต่งไม่ได้'
};
export const BRL = [1.14, 1.2, 1.32, .84, .55, .76, 1.18, .72, .94, 1.1, 1.06, 1.04, 1.25, 1.12, .78, 1.02]; // same lengths as BRA in forge.js
const c556 = (w) => /AK-19/.test(w[0]) ? 1 : /Type 88|\|C25|VSS|AK|Galil ACE|CETME|SIG SG|AN-94|STG|FG 42|SCAR-H|FAL|OTs|ShAK|TKB|^AS Val|Han 86|Sokol|RPK|PU-21|Kastov|Honey/.test(w[0]) ? 0 : 1;
/* the sizes that are really made for this magazine well: table in ammo_data.js */
const nomg = (w, slot, i) => { const A = globalThis.window && window.AMMO; return !!A && !!A.made && !A.made(w[2] + '|' + w[0], i); };
export function why(s, w, slot, i) {
  const c = w[2], S = slot[0] === 'p' && slot !== 'p' ? slot.slice(1) : slot; if (['me', 'ln'].includes(c)) return 'none';
  /* PCM's own weapons say themselves what fits: 1 all that the shape allows, a list, or nothing. spr: only the recoil springs */
  /* rifles of 1939 to 1945: nothing of a later time fits them */ if (s.leg) { const q = LEG[S]; if (!q || !q.includes(+i) || S === 'opt' && !s.glass) return 'leg'; return 0; } if (S === 'opt' && +i === 15) return 'old';
  if (s.fic) { const q = S === 'ammo' || S === 'amm' ? (s.fic.ammo ? s.fic.ammo : s.fic.spr && S === 'ammo' ? [7] : 0) : s.fic[S]; if (!q || Array.isArray(q) && !q.includes(+i)) return 'fic'; if (S === 'ammo' || S === 'amm') return 0; }
  if (s.pistol) {
    if (slot[0] !== 'p') return 'none'; if (S === 'muz') return s.dbl && (i === 1 || i === 2) ? 'two' : s.rev && i === 1 ? 'gap' : 0; if (S === 'las') return s.norail ? 'las' : 0;
    if (S === 'mag') return s.dbl || s.brk ? 'cyl' : s.rev ? (i === 2 ? 0 : 'cyl') : nomg(w, 'pmag', i) ? 'nomg' : 0; return 0;
  }
  if (['pmuz', 'pbar', 'plas', 'popt', 'pmag', 'pamm'].includes(slot)) return 'none'; const man = s.tube || s.brk || s.bolt || (s.bl && s.bl.m === 'blu' && s.fixedMag && !s.shot);
  if (s.xbow) return ['opt', 'ub', 'las', 'grip', 'stk'].includes(slot) ? (slot === 'ub' && i >= 11 ? 'gl' : 0) : 'bow';
  switch (slot) {
    case 'muz': return s.mz === 'sup' || s.mz === 'valcap' ? 'sup' : s.brk || s.dbl ? 'two' : 0;
    case 'bar': return s.bl.n * BRL[i] < Math.max(s.minBl || 0, s.hg && !s.minBl ? (s.hg.min || 4) + (s.hg.gap == null ? 1.6 : s.hg.gap) : 0) ? 'shrt' : 0;
    case 'ub': if (!s.un) return 'und'; return i >= 11 && (!['ar', 'br'].includes(c) || s.bl.n < 30 || (s.hg && Math.min(s.hg.n || 0, s.bl.n) < 14)) ? 'gl' : 0;
    case 'las': return s.la ? 0 : 'las';
    case 'mag': {
      if (s.fixedMag || !s.mg) return 'tubm'; if (nomg(w, 'mag', i)) return 'nomg'; if (i >= 11) return 0; if (s.spm) return s.spm.includes(i) ? 0 : 'uniq'; const bf = s.mg.f; // belt boxes and other special feeds have their own shape
      if (bf) return i === 9 && s.belt ? 0 : [4, 6, 7, 8, 9, 10].includes(i) ? 'belt' : 0; if ((i === 4 || i === 10) && (s.mg.k === 'drum' || s.mg.k === 'twin')) return 'pair'; if (i === 9 && (c === 'sn' || s.mg.d > 9)) return 'drum';
      if (i === 6) return c === 'ar' && c556(w) ? 0 : 'cal'; if (i === 7) return c === 'ar' && !c556(w) && !/SCAR-H|FAL|ShAK/.test(w[0]) || /RPK|Kastov|PU-21|Sokol/.test(w[0]) ? 0 : 'cal'; if (i === 8) return c === 'smg' ? 0 : 'cal'; return 0; }
    case 'grip': return s.gripFixed || !s.gp ? 'grip' : 0;
    case 'stk': return s.fixedStock || !s.sk ? 'stk' : 0;
    case 'ammo': if (i === 5) return s.shot ? 0 : 'shot'; if (i === 1) return ['ar', 'lmg', 'mk'].includes(c) && c556(w) && w[3] !== 'hv' && w[3] !== 'bf' ? 0 : 's556'; if (s.shot && (i === 3 || i === 9)) return 'slug'; if ((i === 6 || i === 7) && man) return 'man'; return 0;
    case 'opt': return s.op ? 0 : 'none'; default: return 0;
  }
}
