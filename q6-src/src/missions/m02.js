// MISSION 02 — THE INSPECTOR (Perspective C). Investigation first: flashlight, evidence photography, notebook, witness interview, deduction, limited pistol.
import { G } from '../engine/ascii.js';
import { OFFICE, STREET } from '../engine/kit.js';
const F = (n) => `q6_ch02_${n}`;
const photo = async (c, id, title, body, flag) => { c.cameras.main.flash(120, 255, 255, 255); c.snd.play('click', { volume: .6 }); await c.doc(id, title, body, flag); c.award('evidence', 20); };
const desk = G(16, 9).r(2, 1, 12, 7, '-').m({ S: [4, 6], P: [11, 2], X: [8, 7], D: [11, 4] }).s(8, 2, 'd').s(9, 2, 'l').s(3, 2, 'c').s(12, 6, 'k');
const street = G(44, 17).r(1, 8, 42, 6, ':').r(1, 14, 42, 2, '.').r(8, 3, 28, 5, ',').r(37, 3, 6, 5, ',').r(1, 3, 6, 5, ';').m({ S: [20, 12], F: [22, 7], B: [40, 6], A: [4, 5], W: [28, 5] }).s(22, 7, 'F').s(6, 8, 'w').s(10, 6, 'z').s(34, 6, 'p');
const BUILD = OFFICE;
const hall = G(44, 25).r(2, 2, 9, 7, '.').r(13, 2, 10, 7, '.').r(25, 2, 10, 7, '.').r(2, 10, 41, 3, ',').r(2, 14, 10, 8, ';').r(13, 14, 15, 8, ':').r(30, 14, 12, 8, '-')
  .m({ S: [20, 20], F: [20, 21], G: [5, 5], T: [8, 4], U: [17, 5], R: [29, 5], Q: [32, 5], K: [33, 17], N: [38, 17], V: [15, 11], W: [26, 11], X: [5, 19], Y: [6, 20], Z: [9, 17], E: [40, 11], C: [4, 15], L: [7, 3] })
  .s(5, 9, '1').s(17, 9, '2').s(29, 9, '3').s(36, 13, '4').s(12, 19, '5').s(5, 13, '6').s(20, 13, '7').s(4, 3, 'c').s(14, 3, 'd').s(15, 3, 'l').s(27, 3, 'k').s(28, 3, 'k').s(40, 15, 'e').s(31, 15, 'x');
export default {
  id: 'm02', n: 2, title: 'THE INSPECTOR', persp: 'inspector', start: 'desk', music: 'amb_rain', rain: false,
  botOrder: { desk: ['phone', 'file', 'out'], street: ['booth', 'front'], building: ['guardw', 'monitor', 'register', 'maint', 'photo', 'tape', 'reconstruct', 'witness', 'exit'], office2: ['phone2', 'revel'] },
  mech: { combat: 'limited', pistol: 6, dark: .74, flashR: 150, stealth: true },
  stages: {
    desk: { map: desk.map(OFFICE), mech: { dark: false }, rain: false, setup(c) {
      c.objective('Answer the telephone', 'Dispatch is holding'); c.light('P', 70);
      c.obj({ id: 'phone', at: 'P', label: 'ANSWER', sprite: 'phone_ring', once: true, async run(c) { await c.say([{ who: 'DISPATCH', text: 'Inspector, เรามีรายงานผิดปกติจากอาคารเลขที่ 17 ถนนแคลเดอร์ ตอนนี้เป็นสำนักงานสื่อสาร ไม่มีใครเปิดอาคารมาสามวันแล้ว' }, { who: 'INSPECTOR', text: 'แล้วทำไมถึงมีสายเรียกออกจากที่นั่นตอนตีสองสิบเจ็ด' }, { who: 'DISPATCH', text: 'นั่นแหละที่เราอยากให้คุณไปดู ขอให้ระวัง' }]); c.objective('Take the case file', 'On the desk'); } });
      c.obj({ id: 'file', at: 'D', label: 'READ CASE FILE', when: () => !!c.run.vars.o_phone, once: true, async run(c) { await c.doc('case17c', 'CASE 17-C — OPENING NOTE', 'Report: repeated line activity at 17 Calder Street while the building is recorded as closed.\nAssigned: Inspector, night shift.\nStatus: OPEN.', F('found_case_file')); c.objective('Go to 17 Calder Street', 'Leave through the door'); } });
      c.obj({ id: 'out', at: 'X', label: 'LEAVE', when: () => c.run.vars.o_file, run: (c) => c.go('street') });
    } },
    street: { map: street.map(STREET), rain: true, setup(c) {
      c.objective('Investigate 17 Calder Street', 'Time 11:42 PM · rain and light fog'); c.light('F', 50);
      if (!c.retry) c.card('CALDER STREET', '11:42 PM', 1800);
      c.obj({ id: 'booth', at: 'B', label: 'EXAMINE PAYPHONE', once: true, run: (c) => photo(c, 'tel_log', 'TELEPHONE MAINTENANCE RECORD', 'Line 17-C, payphone and building relay.\nOUTGOING CALL LOGGED 02:17 — duration 00:41.\nLine reported "disconnected" three days earlier.', F('found_telephone_log')) });
      c.obj({ id: 'alleyw', at: 'W', label: 'ALLEY WINDOW', optional: true, once: true, run: async (c) => { await c.say([{ who: '', text: 'ผ้าม่านถูกรูดปิดจากข้างใน แต่มีรอยมือเปียกบนกระจก ใครบางคนเพิ่งมองออกมา' }]); c.award('observation', 20); } });
      c.obj({ id: 'front', at: 'F', label: 'ENTER BUILDING', run: (c) => c.go('building', { at: 'S' }) });
      c.obj({ id: 'alley', at: 'A', label: 'SERVICE ALLEY', run: (c) => c.go('building', { at: 'X' }) });
    } },
    building: { map: hall.map(OFFICE, { doors: { 1: { id: 'dsec', dir: 'h' }, 2: { id: 'duo', dir: 'h' }, 3: { id: 'drec', dir: 'h' }, 4: { id: 'd204', dir: 'h', key: 'key204', msg: 'Room 204 is locked' }, 5: { id: 'dsvc', dir: 'v' }, 6: { id: 'dstor', dir: 'h' }, 7: { id: 'dlob', dir: 'h' } } }), setup(c, retry) {
      const V = c.run.vars; c.objective('Find what is on this floor', 'Security office, upper office, records room, Room 204'); c.light('S', 50);
      // guards: stealth + detection. They never shoot unless alerted.
      c.enemy({ id: 'g1', kind: 'guard', wpn: 'none', hp: 40, route: ['V', 'W'], wait: 1.2 }); c.enemy({ id: 'g2', kind: 'guard', wpn: 'pipe', hp: 45, route: ['E', 'U'], wait: 1 });
      c.item({ id: 'ammo1', type: 'ammo', k: 'ammo', at: 'L', n: 6, label: 'AMMO' }); c.item({ id: 'key204', type: 'key', key: 'key204', k: 'keycard', at: 'R', label: 'ROOM 204 KEY' }); c.item({ id: 'storekey', type: 'key', key: 'storekey', k: 'key', at: 'T', label: 'STORAGE KEY' });
      // SCENE 4: the security guard is a witness. Cooperation depends on trust; evidence presented changes what he says.
      c.npc({ id: 'guardw', at: 'G', kind: 'civ', label: 'TALK TO THE GUARD', talk: async (c) => {
        if (V.interviewed) { await c.say([{ who: 'GUARD', text: 'ผมบอกหมดแล้วครับ' }]); return; }
        const r = await c.panel('interview', { who: 'NIGHT GUARD', trust: 2, open: [{ text: 'ผม… ผมไม่ได้ตั้งใจจะเปิดประตูให้ใครนะครับ' }], topics: [
          { id: 'who', q: 'Who has been in the building?', trust: 1, lines: [{ text: 'ไม่มีใครผ่านด้านหน้าครับ แต่กล้องหลังตึกจับภาพคนเดินเข้ามาตอนตีสอง' }] },
          { id: 'call', q: 'Did you hear a telephone?', needs: 'tel_log', trust: 1, lines: [{ text: 'โทรศัพท์ในห้อง 204 ดังอยู่ครู่หนึ่ง ผมไม่กล้าขึ้นไป' }], flag: F('witness_heard_phone') },
          { id: 'room', q: 'What is in Room 204?', trust: 0, lines: [{ text: 'ผมไม่เคยเห็นใครเช่าห้องนั้น แต่กุญแจมันหายไปจากตู้ทุกคืนครับ' }] }], present: {
            tel_log: { trust: 1, lines: [{ text: 'ตีสองสิบเจ็ด… ใช่ ใช่ครับ ตอนนั้นผมกำลังดูมอนิเตอร์' }] },
            footage: { trust: 0, contradiction: true, lines: [{ text: 'ผมบอกว่าไม่มีใครผ่านด้านหน้า… แต่ภาพนี้มีคนเดินเข้ามา ผมไม่รู้จริงๆ ว่ามาจากไหน' }] } } });
        V.interviewed = true; c.award('interview', r.trust * 30 + r.contradictions * 60); c.flag(F('witness_cooperated'), r.trust >= 3); c.objective('Search the building', 'Footage · register · Room 204'); } });
      c.obj({ id: 'monitor', at: 'U', label: 'SECURITY MONITOR', once: true, run: (c) => photo(c, 'footage', 'SECURITY FOOTAGE — 02:09', 'Rear camera. A figure in a long coat enters through the service door at 02:09. Face turned away. No exit is recorded.', F('found_security_footage')) });
      c.obj({ id: 'register', at: 'Q', label: 'PERSONNEL REGISTER', once: true, run: (c) => photo(c, 'register', 'PERSONNEL REGISTER (CROSSED OUT)', 'Every name on the Room 204 line has been struck through in the same pen. The last entry is dated, then cancelled.', F('found_register')) });
      c.obj({ id: 'maint', at: 'R', label: 'MAINTENANCE REPORT', once: true, run: (c) => photo(c, 'maint', 'MAINTENANCE REPORT', 'Telephone relay in Room 204 serviced "on request" four times in one month. Requested by: not recorded.', F('found_maintenance_report')) });
      // SCENE 5: dark corridor encounter
      c.enemy({ id: 'stalk', kind: 'recovery', wpn: 'pistol', hp: 55, route: ['N', 'E'], wait: 2 }); c.checkpoint('Building entrance');
      c.zone('room204', { at: 'N', r: 30, run: async (c) => { c.checkpoint('Room 204'); c.objective('Examine Room 204', 'The cassette and the photograph'); } });
      c.obj({ id: 'tape', at: 'K', label: 'TAKE CASSETTE 17-C', once: true, when: () => !!c.run.vars.o_monitor, run: async (c) => {
        await photo(c, 'tape17c', 'CASSETTE 17-C', 'A plain tape, labelled by hand: 17-C. The label is dated in the future.', F('found_tape_17c'));
        await c.say([{ who: '', text: 'คุณกดเล่นเทปในเครื่องเล่นบนโต๊ะ เสียงโทรศัพท์ดังสามครั้ง แล้วมีเสียงผู้ชายบอกว่า "ถ้าคุณฟังเทปนี้อยู่ แสดงว่าคุณมาถึงแล้ว"' }]); c.award('evidence', 40);
        c.snd.play('alarm', { volume: .3 }); c.startAlarm(false); c.objective('Security lockdown — get out', 'Optional: free the witness in the storage closet'); c.run.vars.lockdown = true; c.checkpoint('Lockdown');
        for (const id of ['dsec', 'duo', 'drec', 'dlob']) c.closeDoor(id);
        c.enemy({ id: 'lk1', kind: 'guard', wpn: 'pistol', hp: 45, route: ['W'], alerted: true }); c.enemy({ id: 'lk2', kind: 'guard', wpn: 'none', hp: 45, route: ['V'], alerted: true }); } });
      c.obj({ id: 'photo', at: 'N', label: 'CABINET', once: true, run: (c) => photo(c, 'operatorphoto', 'PHOTOGRAPH', 'A man in a dark coat stands in this doorway. The photograph is stamped with a date that has not happened yet.', F('found_operator_photo')) });
      c.obj({ id: 'reconstruct', at: 'C', label: 'RECONSTRUCT THE CASE', optional: false, async run(c) {
        const r = await c.panel('reconstruct', { title: 'CASE RECONSTRUCTION — 17 CALDER STREET', intro: 'Separate what you observed from what you suppose. You may leave a question open.', slots: [
          { id: 'call', q: 'Where did the 02:17 call come from?', opts: [{ id: 'a', t: 'A line in this building was used at 02:17.', kind: 'fact', needs: ['tel_log'] }, { id: 'b', t: 'The caller is the person on the security footage.', kind: 'inference', needs: ['tel_log', 'footage'] }, { id: 'c', t: 'The call was made from the payphone outside.', kind: 'inference', needs: ['tel_log', 'register', 'maint'] }] },
          { id: 'visitor', q: 'Who is the visitor?', opts: [{ id: 'a', t: 'Someone entered through the service door at 02:09 and was not recorded leaving.', kind: 'fact', needs: ['footage'] }, { id: 'b', t: 'The visitor is the man in the photograph.', kind: 'inference', needs: ['footage', 'operatorphoto', 'tape17c'] }] },
          { id: 'room', q: 'What is Room 204 used for?', opts: [{ id: 'a', t: 'Someone has been maintaining a telephone relay there.', kind: 'inference', needs: ['maint', 'register'] }, { id: 'b', t: 'Nothing: it is an empty room.', kind: 'inference', needs: ['tape17c', 'register', 'maint', 'footage'] }] }] });
        c.setv('deduced', true); c.award('deduction', r.supported * 80); c.flag(F('deduction_complete'), true); c.toast(r.unresolved ? 'Left unresolved' : `Confidence ${Math.round(r.confidence * 100)}%`, 2200); c.objective('Take the case file back', 'Leave the building'); } });
      c.obj({ id: 'witness', at: 'Z', label: 'FREE THE WITNESS', optional: true, once: true, when: () => c.run.keys.includes('storekey'), run: async (c) => { await c.say([{ who: 'WITNESS', text: 'ขอบคุณ… อย่าบอกเขาว่าผมอยู่ตรงนี้นะ' }]); c.flag(F('rescued_witness'), true); c.award('rescue', 120); } });
      c.obj({ id: 'exit', at: 'X', label: 'SERVICE DOOR — LEAVE', when: () => c.run.vars.deduced, run: (c) => { c.stopAlarm(); c.go('office2'); } });
      c.obj({ id: 'exitf', at: 'F', label: 'FRONT DOOR — LEAVE', when: () => c.run.vars.deduced, run: (c) => { c.stopAlarm(); c.go('office2'); } });
    } },
    office2: { map: desk.map(OFFICE), mech: { dark: false }, rain: false, setup(c) {
      c.objective('Return to the office', 'Midnight is long past'); c.light('P', 70);
      c.obj({ id: 'phone2', at: 'P', label: 'ANSWER', sprite: 'phone_ring', once: true, async run(c) {
        const i = await c.ask(['รับสาย', 'ปล่อยให้ดังจนหยุด']); c.flag(F('answered_final_call'), i === 0);
        await c.say(i === 0 ? [{ who: '', text: 'ไม่มีเสียงพูด มีแต่เสียงเทปหมุน แล้วสายก็ตัดไป' }] : [{ who: '', text: 'เสียงเรียกเข้าหยุดเอง คุณเขียนเวลาลงในสมุด: 02:17' }]); c.setv('called', true); c.objective('Look at the photograph', 'On the desk'); } });
      c.obj({ id: 'revel', at: 'D', label: 'LOOK AT THE PHOTOGRAPH', when: () => c.run.vars.o_phone2, once: true, async run(c) {
        await c.say([{ who: '', text: 'ภาพถ่ายใบเดียวกับที่คุณพบ แต่ในภาพ ประตูห้อง 204 เปิดอยู่ และมีกระเป๋าเดินทางของคุณวางอยู่หน้าประตู' }]); c.award('evidence', 30); c.finish({ rows: [c.haveDoc('operatorphoto') ? 'PHOTOGRAPH ON FILE' : 'PHOTOGRAPH NOT RECOVERED'] }); } });
    } }
  }
};
