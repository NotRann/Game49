// MISSION 05 — MISSING FRAMES (Perspective D, the Aftermath). No phone, no briefing, no combat. Defining mechanic: RECONSTRUCTION
// (facts vs interpretations vs unknowns). Also: security-monitor analysis, a non-hostile witness, darkness survival (hide / listen / route).
// The Aftermath's identity is deliberately unresolved: nothing here names or explains them.
import { G } from '../engine/ascii.js';
import { OFFICE, STREET } from '../engine/kit.js';
const F = (n) => `q6_ch05_${n}`;
const K = { legend: { ...OFFICE.legend, '"': STREET.legend['.'] }, props: OFFICE.props };
const g = G(46, 31).r(23, 22, 21, 6, '"').r(12, 10, 22, 11, '-').r(2, 9, 9, 12, '.').r(12, 6, 22, 4, '=').r(12, 2, 22, 3, '.').r(35, 2, 9, 8, '.').r(2, 2, 9, 6, ',').r(35, 12, 9, 9, ';').r(2, 22, 19, 7, ';')
  .m({ S: [30, 27], N: [27, 24], A: [20, 15], B: [4, 12], C: [38, 4], D: [41, 8], E: [16, 3], F: [8, 24], G: [4, 4], H: [14, 25], I: [4, 27], J: [18, 25], K: [42, 3], P: [27, 23], X: [39, 24], R: [10, 23], T: [19, 27], U: [5, 22], V: [16, 28], L: [38, 15], M: [22, 7], Q: [28, 17], W: [24, 3] })
  .s(28, 21, '1').s(39, 21, '2').s(11, 15, '3').s(22, 5, '4').s(34, 6, '5').s(6, 8, '6').s(6, 21, '7').s(34, 16, '8').s(14, 19, 'x').s(26, 18, 't').s(24, 13, 'h').s(30, 12, 'h').s(5, 15, 'o').s(5, 19, 'o').s(37, 3, 'd').s(37, 10, 'k').s(12, 27, 'x').s(4, 6, 'm').s(30, 24, 'a');
const DOORS = { 1: { id: 'dfront', dir: 'h', under: '.' }, 2: { id: 'dload', dir: 'h' }, 3: { id: 'dbar', dir: 'v' }, 4: { id: 'dbk', dir: 'h' }, 5: { id: 'doff', dir: 'v' }, 6: { id: 'dsec', dir: 'h' }, 7: { id: 'dbase', dir: 'h' }, 8: { id: 'dbay', dir: 'v' } };
const EV = [   // id, mark, label, title, body, flag (all optional unless in `core`)
  ['glass', 'A', 'BROKEN GLASS AND FOOTPRINTS', 'BROKEN GLASS — DANCE FLOOR', 'Glass swept toward the east wall. Footprints in the dust: many at first, then only one set, walking out.', F('found_dance_floor')],
  ['chair', 'Q', 'EMPTY CHAIR', 'AN EMPTY CHAIR', 'A single chair stands in the middle of the dance floor, facing the stage. The seat is still warm. (It is not.)', F('found_empty_chair')],
  ['casecase', 'B', 'EMPTY CASSETTE CASE', 'EMPTY CASSETTE CASE', 'A cassette case behind the bar. Handwritten note on the lid: “Put it back where you found it.”', F('found_cassette_case')],
  ['calendar', 'C', 'CROSSED-OUT CALENDAR', 'CROSSED-OUT CALENDAR', 'Every day is crossed out in the same pen. The last day is circled twice and has no number.', F('found_calendar')],
  ['meridian', 'D', 'PHOTO WALL', 'MERIDIAN MOTEL PHOTOGRAPH', 'The wall of photographs was emptied. One pin still holds a photograph of a motel corridor.', F('found_meridian_photo')],
  ['mic', 'E', 'BROKEN MICROPHONE', 'BROKEN MICROPHONE', 'The stand is bent, the cable cut clean. Someone wanted the microphone silent, not destroyed.', F('found_backstage')],
  ['equip', 'I', 'REMOVED EQUIPMENT', 'REMOVED EQUIPMENT', 'Clean rectangles in the dust where racks stood. One surviving cassette deck, still warm to the touch.', F('found_removed_equipment')]];
export default {
  id: 'm05', n: 5, title: 'MISSING FRAMES', persp: 'aftermath', start: 'club', music: 'amb_room', rain: false,
  botOrder: { club: ['news', 'glass', 'chair', 'casecase', 'calendar', 'meridian', 'mic', 'equip', 'cleaner', 'cctv', 'reco1', 'master', 'phone', 'reco2', 'leave'], end: ['photo'] },
  mech: { combat: 'none', dark: .78, flashR: 130, stealth: true, quiet: false },
  stages: {
    club: { map: g.map(K, { doors: DOORS }), dim: .2, setup(c) {
      const V = c.run.vars; c.objective('Look around', 'The Vesper Club · 04:26 · the rain has just stopped'); for (const m of ['N', 'P', 'C', 'A']) c.light(m, 60);
      if (!c.retry) c.card('VESPER CLUB', '04:26', 1600);
      c.obj({ id: 'news', at: 'N', label: 'NEWSPAPER', optional: true, once: true, run: (c) => c.doc('news', 'NEWSPAPER', 'LOCAL NIGHTCLUB CLOSED FOLLOWING UNCONFIRMED INCIDENT', F('found_newspaper')) });
      for (const [id, at, label, title, body, flag] of EV) c.obj({ id, at, label, optional: true, once: true, async run(c) { await c.doc(id, title, body, flag); c.award('observation', 30); } });
      // the Cleaner: not hostile, never an exposition machine; statements contradict each other
      c.npc({ id: 'cleaner', at: 'H', kind: 'civ', tint: 0x9aa7b4, label: 'SPEAK TO THE CLEANER', talk: async (c) => {
        if (V.cleaned) { await c.say([{ who: 'CLEANER', text: 'ฉันพูดหมดแล้ว' }]); return; } V.cleaned = 1; c.flag(F('met_cleaner'), true);
        const r = await c.panel('interview', { who: 'THE CLEANER', trust: 2, open: [{ text: 'คุณไม่ควรอยู่ตรงนี้' }], topics: [
          { id: 'who', q: 'Who was here?', trust: 0, lines: [{ text: 'ไม่มีใครอยู่ที่นี่' }, { text: 'คนเยอะเกินไป' }] },
          { id: 'saw', q: 'What did you see?', trust: 0, lines: [{ text: 'ฉันไม่เห็นอะไรเลย' }, { text: 'ฉันเห็นทั้งหมด' }] },
          { id: 'took', q: 'Who came through?', trust: 1, lines: [{ text: 'พวกเขาผ่านมาแล้ว' }, { text: 'เอาทุกอย่างที่ต้องการไป' }, { text: 'ที่เหลือทิ้งไว้ให้คนอย่างฉัน' }] }],
          present: { casecase: { trust: 1, contradiction: true, lines: [{ text: 'ปลอกนี้… ใครสักคนเอาเทปออก แล้วใส่กลับ ไม่ใช่ม้วนเดิม' }] } } });
        c.award('interview', r.trust * 25); } });
      // security room: six cameras, analysed for real
      c.obj({ id: 'cctv', at: 'G', label: 'SECURITY MONITORS', async run(c) {
        c.flag(F('found_security_room'), true);
        const cams = [
          { id: 'cam01', label: 'CAM01 FRONT', dur: 60, frames: [{ t: 0, people: [] }, { t: 10, people: [[40, 60]] }, { t: 25, people: [[60, 60], [66, 62]] }, { t: 45, people: [] }] },
          { id: 'cam02', label: 'CAM02 DANCE FLOOR', dur: 60, frames: [{ t: 0, people: [[20, 30], [50, 40], [80, 60], [30, 70], [70, 20], [60, 80], [90, 50], [40, 50]] }, { t: 21, people: [[20, 30], [50, 40], [80, 60], [30, 70], [70, 20], [60, 80], [90, 50], [40, 50]] }, { t: 22, people: [[60, 50]] }, { t: 40, people: [[60, 50]] }] },
          { id: 'cam03', label: 'CAM03 BAR', dur: 60, frames: [{ t: 0, people: [[20, 40], [40, 40], [70, 40]] }, { t: 30, people: [[20, 40], [40, 40]] }] },
          { id: 'cam04', label: 'CAM04 BACKSTAGE', dur: 60, frames: [{ t: 0, people: [] }, { t: 8, people: [[95, 40]] }, { t: 12, people: [] }, { t: 30, people: [[5, 40]] }, { t: 38, people: [[50, 40]] }] },
          { id: 'cam05', label: 'CAM05 BASEMENT', dur: 60, frames: [{ t: 0, people: [] }] },
          { id: 'cam06', label: 'CAM06 — SIGNAL LOST', dur: 60, audioOnly: true, frames: [{ t: 0, people: [] }] }];
        const an = [{ id: 'a2', cam: 'cam02', t0: 21, t1: 29, text: 'The dance floor is almost empty after a few seconds.' }, { id: 'a4', cam: 'cam04', t0: 8, t1: 14, text: 'A person leaves before they enter.' }, { id: 'a6', cam: 'cam06', t0: 5, t1: 20, text: '“We have the wrong recording.” — “No. We have the right recording. The wrong copy.”' }];
        const r = await c.panel('cctv', { title: 'SECURITY ROOM — CRT MONITORS', cams, anomalies: an });
        for (const id of r.marked) { if (id === 'a2') { c.flag(F('found_missing_cctv'), true); await c.doc('cctv02', 'CCTV — DANCE FLOOR GAP', 'CAM02: the room goes from crowded to nearly empty with no frames between.', null); } if (id === 'a4') await c.doc('cctv04', 'CCTV — BACKSTAGE', 'CAM04: the person exits frame at 00:08 and enters at 00:30.', null); if (id === 'a6') { c.flag(F('recovered_cam06_audio'), true); await c.doc('cctv06', 'CAM06 AUDIO', 'V1: “We have the wrong recording.”\nV2: “No. We have the right recording. The wrong copy.”', null, { kind: 'audio' }); } }
        V.cctvDone = r.marked.length; c.award('cctv', r.marked.length * 70); } });
      // reconstruction 1 needs enough evidence; reconstruction 2 needs the CCTV
      c.obj({ id: 'reco1', at: 'M', label: 'RECONSTRUCT THE NIGHT', when: () => c.run.docs.length >= 3, async run(c) {
        const r = await c.panel('reconstruct', { mode: 'aftermath', title: 'RECONSTRUCTION 01 — THE LAST NIGHT', intro: 'Place only what you can support. Leave the rest unresolved. Nothing here is objectively correct.', slots: [
          { id: 'leave', q: 'How did people leave the dance floor?', opts: [{ id: 'a', t: 'Footprints lead out of the building.', kind: 'fact', needs: ['glass'] }, { id: 'b', t: 'They left in a hurry.', kind: 'inference', needs: ['glass', 'chair'] }] },
          { id: 'who', q: 'Who took the recordings?', opts: [{ id: 'a', t: 'Someone removed equipment from the basement.', kind: 'fact', needs: ['equip'] }, { id: 'b', t: 'The Host removed them.', kind: 'inference', needs: ['equip', 'calendar', 'meridian'] }] },
          { id: 'clean', q: 'Was the club cleaned on purpose?', opts: [{ id: 'a', t: 'Someone swept the glass and returned a case.', kind: 'inference', needs: ['glass', 'casecase'] }] }] });
        c.flag(F('completed_reconstruction_01'), true); V.reco1 = r.confidence; V.reco1done = true; c.award('reconstruction', r.supported * 90); c.objective('Keep searching', 'Basement archive · the master copy'); } });
      c.item({ id: 'kcab', type: 'key', key: 'kcab', k: 'key', at: 'K', label: 'CABINET KEY' }); c.obj({ id: 'key', at: 'K', label: 'PICK UP THE KEY', optional: true, when: () => false, run() { } });
      c.obj({ id: 'master', at: 'J', label: 'ARCHIVE CABINET', once: true, when: () => c.run.keys.includes('kcab') || c.haveDoc('equip') && c.haveDoc('calendar'), async run(c) {
        c.run.keys.push('kcab'); await c.doc('master', 'MASTER CASSETTE', 'Label: MISSING FRAMES — MASTER COPY.\nOn the tape, a conversation without names:\n“You said there were four.” — “There were.”\n“I can only see three.” — “Then don’t count them yet.”\n“What about the one who came back?” — “That wasn’t a return.”', F('found_master_cassette'), { kind: 'audio' });
        c.setv('survival', true); c.setDark(.97); c.mech.flashR = 100; c.objective('The lights are off', 'Reach the loading entrance without being found'); c.checkpoint('Archive');
        c.enemy({ id: 'fig', kind: 'custodian', wpn: 'none', hp: 999, route: ['R', 'T', 'V', 'U'], stalker: true, tint: 0x222233, wait: 2 }); c.setv('survExit', 1); } });
      c.obj({ id: 'phone', at: 'T', label: 'DISCONNECTED PHONE', optional: true, once: true, when: () => !!V.survival, async run(c) { await c.say([{ who: '', text: 'โทรศัพท์ที่ถูกถอดสายดังขึ้นหนึ่งครั้ง จากนั้นมีเสียงกระซิบ' }, { who: 'VOICE', text: 'You weren’t supposed to find the missing part.' }]); c.award('observation', 40); } });
      for (const [id, at] of [['hide1', 'U'], ['hide2', 'V']]) c.obj({ id, at, label: 'HIDE', optional: true, r: 18, when: () => !!V.survival, run: (c) => c.hide(id) });
      c.obj({ id: 'reco2', at: 'M', label: 'RECONSTRUCT THE FOOTAGE', when: () => !!V.cctvDone && !!V.reco1done, optional: true, once: true, async run(c) {
        const r = await c.panel('reconstruct', { mode: 'aftermath', title: 'RECONSTRUCTION 02 — THE MISSING INTERVAL', intro: 'There is no objectively correct answer. You may leave it open.', slots: [{ id: 'what', q: 'What does the footage show?', opts: [{ id: 'a', t: 'The guests were evacuated.', kind: 'inference', needs: ['cctv02', 'glass'] }, { id: 'b', t: 'Someone was removed from the room.', kind: 'inference', needs: ['cctv02', 'cctv04'] }, { id: 'c', t: 'The club was never fully occupied.', kind: 'inference', needs: ['cctv02', 'chair'] }] }] });
        c.flag(F('completed_reconstruction_02'), true); c.flag(F('reconstruction_conclusion'), r.answers.what || 'unresolved'); c.award('reconstruction', r.supported * 90); } });
      c.obj({ id: 'leave', at: 'X', label: 'LEAVE THROUGH THE LOADING ENTRANCE', r: 22, when: () => !!V.survival, run: async (c) => { c.flag(F('survived_without_detection'), !c.run.vars.everCaught); c.go('end'); } });
    } },
    end: { map: G(26, 14).r(2, 2, 22, 9, '.').m({ S: [12, 8], P: [12, 5] }).map(STREET), mech: { dark: false }, rain: false, setup(c) {
      c.objective('Outside', ''); c.setDark(0); c.obj({ id: 'photo', at: 'P', label: 'EXAMINE THE PHOTOGRAPH', once: true, async run(c) {
        await c.doc('fourphoto', 'PHOTOGRAPH — FOUR PEOPLE', 'Four people outside the club. Faces obscured. One has been scratched out.\nOn the back: “The first version had four.” — a year only — and: “You are looking at the wrong side.”', F('found_four_person_photo'));
        c.cameras.main.flash(80, 255, 255, 255); await c.say([{ who: '', text: 'ชั่วเฟรมเดียว คนที่ถูกขีดฆ่าอยู่ตรงกลางภาพ แล้วก็กลับไปอยู่ที่เดิม' }]);
        await c.card('MISSING FRAMES', 'RECORDING STATUS: INCOMPLETE · PERSONNEL COUNT: DISPUTED', 3000); await c.card('“The missing frames were not necessarily removed.”', '', 2600);
        c.finish({ rows: [`EVIDENCE ITEMS ${c.run.docs.length}`, c.run.vars.everCaught ? 'FOUND BY THE FIGURE' : 'NOT DETECTED'] }); } });
    } }
  }
};
