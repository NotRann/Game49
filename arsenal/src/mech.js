/* mech.js — the inside of each gun as data, and one reading of its present state.
   There is no second ammunition counter here: state() is worked out from what range.js and mags.js already keep (rounds, magazine, open bolt, spent case, barrels), so picture, sound and rules cannot drift apart.
   op     how the action is worked        bolt  the position it fires from ('closed' | 'open' | '' when there is no bolt)
   hold   stays open after the last shot   sure  1 = the design is known, 0 = fictional or unclear: classified by its layout, and listed as such in GUNSMITH_MECHANISM.md */
import { chambered, detach } from './mags.js';
export const OPN = { di: 'ก๊าซเป่าลูกเลื่อนตรง ลูกเลื่อนหมุนขัดกลอน', gas: 'ก๊าซดันลูกสูบ ลูกเลื่อนหมุนขัดกลอน', tilt: 'ก๊าซดันลูกสูบ ลูกเลื่อนเอียงขัดกลอน', roller: 'รีคอยล์ถ่วงด้วยลูกกลิ้ง', delay: 'โบลว์แบ็กแบบหน่วงเวลา', superv: 'โบลว์แบ็กหน่วงเวลาแบบ Super V ลูกเลื่อนถอยแล้วดำดิ่งลง', blow: 'โบลว์แบ็ก ลูกเลื่อนถอยด้วยแรงปลอก', recoil: 'ลำกล้องถอยตามลูกเลื่อน', mgr: 'ลำกล้องถอย ขัดกลอนด้วยลูกกลิ้งหรือกลอนหมุน', bolt: 'ลูกเลื่อนมือดึง', lever: 'คานเหวี่ยง', pump: 'ปั๊ม', brk: 'หักลำ', rev: 'ลูกโม่', turn: 'โม่หมุนด้วยลาน', tube: 'ท่อยิงใช้ครั้งเดียว', rocket: 'จรวดบรรจุทางปากลำกล้อง', em: 'ขดลวดแม่เหล็กไฟฟ้า', air: 'อัดลม', str: 'สายหน้าไม้' };
const T = [
  ['roller', /MP5|HK91|HK93|HK33|CETME|Lachmann|RAPP|MG80/], ['mgr', /MG 34|MG 42|MG3 /], ['superv', /^Vector/], ['delay', /FAMAS/],
  ['em', /XR-3|MORS|Coilgun|Stormcell|Longwave|Ionfall|Sunder|Arcspread|Lantern|Lodestone|Fathom|Tidewall/], ['air', /FT300/], ['recoil', /Barrett M82|XM109|GM6|Glock|P220|P320|M1911|GS45|93R|Five-seveN|GSh-18|LAR Grizzly|AF2011|MP9/], ['gas', /Deagle|Automag|AA-12|USAS|SPAS|Saiga|Vepr|Origin/],
  ['tilt', /FN FAL|SA58|FALO|SKS|STG44|BAR$|RPD/], ['di', /M4A1|M16|Colt|MK18|MK12|C7A2|C8A3|C25|SR-25|M110A1|M231|LSV|Honey Badger/],
  ['blow', /UMP|Uzi|MAC-10|TEC-9|PPSh|EVO|Vityaz|Bizon|korpion|M3A1|P90|P50|AR-57|APC|PMX|OTs-9|LAPA|MGV|PDC-45|SMG-45|Makarov|LC10|MX9|10-22|ZiP|RAMA/],
  ['gas', /AK|AN-94|RPK|AEK|Galil|G36|PL8|MG36|SCAR|HAMR|SSR|ACR|MCX|HK416|HK433|M27|M38|GDMR|AUG|EF88|L85|L22|L86|F2000|CTAR|VHS|BREN|ARX|Daewoo|QBZ|QBU|MPX|MP7|Four Six|716|M14|M21|Mk 14|Carbine|Dragunov|SVU|AR-18|AS Val|Vintorez|Groza|FG 42|PKM|PKP|M60|M249|Negev|MG4|MG5|ChainSAW|Type 88|Type 63|Type 73|SIG SG|Stoner|MCR|WA2000|APC556|KORD|TKB|ShAK/] ];
const LAY = { ar: 'gas', br: 'gas', mk: 'gas', lmg: 'gas', sg: 'gas', smg: 'blow', hg: 'recoil', sn: 'gas' };
export function mech(w) {
  if (w.MX) return w.MX; const s = w.s, k = w.kind, nm = w.id.split('|')[1], hand = k === 'cyl' ? 'rev' : k === 'mgl' ? 'turn' : k === 'brk' ? 'brk' : k === 'rocket' ? 'rocket' : k === 'tube' ? 'tube' : k === 'string' ? 'str' : s.man === 'bolt' ? 'bolt' : s.man === 'lever' ? 'lever' : s.man === 'pump' && w.act !== 'hybrid' ? 'pump' : '';
  const hit = T.find((t) => t[1].test(nm)); let op = hand || (w.id === 'smg|Steyr AUG A3' ? 'blow' : hit ? hit[0] : LAY[w.cls] || 'gas'); if (hand === 'bolt' && hit && (hit[0] === 'em' || hit[0] === 'air')) op = hit[0];
  const none = ['rev', 'turn', 'brk', 'rocket', 'tube', 'str', 'em'].includes(op), open = k === 'belt' || detach(w) && w.chamber === 0;
  return (w.MX = { op, n: OPN[op], bolt: none ? '' : open ? 'open' : 'closed', hold: !!w.hold0, sure: hand || hit ? 1 : 0, feed: k, sel: w.modes ? w.modes.length : 1, reach: w.P.slide ? 'slide' : w.P.charge ? 'charge' : w.P.bolt ? 'bolt' : '' });
}
/* what is in the gun now */
export function state(w, st) {
  const m = mech(w), det = detach(w), c = m.bolt ? chambered(w) : 0, o = { op: m.op, sure: m.sure, fault: w.fault || '', mag: det ? { in: !w.noMag, n: w.noMag ? 0 : Math.max(0, w.ammo - c), cap: w.mag } : null };
  if (w.ch) { o.chamber = w.ch.map((x) => x || 'empty'); o.action = w.opened ? 'open' : 'closed'; } else if (w.kind === 'cyl' || w.kind === 'mgl') { o.chamber = { live: w.ammo, of: w.mag }; o.action = w.opened ? 'open' : 'closed'; } else if (m.bolt === 'open') { o.chamber = 'empty'; o.action = w.ammo > 0 && !w.unch ? 'cocked' : 'closed'; } else if (m.bolt) { o.chamber = c ? 'live' : w.cased === false && !w.unch ? 'spent' : 'empty'; o.action = w.open ? 'locked back' : 'closed'; if (!det) o.tube = Math.max(0, w.ammo - c); } else { o.chamber = w.ammo > 0 ? 'live' : 'empty'; o.action = w.opened ? 'open' : 'closed'; }
  o.ready = can(w).ok && (!st || st === 'idle'); return o;
}
/* may it fire now, and if not, why not */
export function can(w) { if (w.fault) return { ok: false, why: 'jam' }; if (w.opened) return { ok: false, why: 'open' }; if (w.ammo <= 0) return { ok: false, why: 'empty' }; if (w.unch) return { ok: false, why: 'chamber' }; return { ok: true, why: '' }; }
/* things that can never be true; empty list = sound */
export function check(w, st) {
  const e = [], m = mech(w); if (w.ammo < 0) e.push('fewer than no rounds'); if (w.ammo > w.mag + (w.chamber || 0)) e.push('more rounds than fit'); if (w.noMag && w.ammo > Math.max(0, w.chamber || 0)) e.push('rounds without a magazine');
  if (m.bolt === 'open' && chambered(w)) e.push('open bolt with a round in the chamber'); /* during a reload the fresh magazine is in before the bolt is let go */ if (st !== 'reload' && w.open && w.ammo > 0 && !w.noMag && !w.unch) e.push('locked back on a loaded gun'); if (w.ch && w.ch.filter((x) => x === 'live').length !== w.ammo) e.push('barrels and count differ'); if (w.mags && w.mags.some((q) => q.n < 0 || q.n > w.mag)) e.push('impossible magazine'); return e;
}
