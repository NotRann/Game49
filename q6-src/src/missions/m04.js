// MISSION 04 — AFTER HOURS (Perspective A, the Recorder). Observation (glints only near you and in front of you), crowds that react to noise,
// stealth routes, three escapes (loading bay / staff corridor / basement hatch). The Recorder never speaks (silent protagonist).
import { G } from '../engine/ascii.js';
import { OFFICE, APTK, aptMap } from '../engine/kit.js';
const F = (n) => `q6_ch04_${n}`;
const g = G(52, 34).r(20, 25, 12, 6, ':').r(12, 13, 28, 11, '-').r(2, 13, 9, 10, '.').r(14, 8, 24, 5, '=').r(14, 3, 24, 4, '.').r(41, 13, 9, 11, ':').r(2, 3, 10, 9, ',').r(41, 3, 9, 9, '.').r(2, 24, 16, 9, ';').r(33, 25, 17, 6, ';')
  .m({ S: [25, 28], E: [25, 30], Q: [22, 26], N: [7, 17], H: [45, 17], A: [44, 5], B: [47, 5], C: [42, 9], D: [20, 4], K: [4, 28], I: [14, 26], T: [15, 29], M: [25, 9], Y: [44, 27], X: [48, 29], U: [7, 4], L: [6, 8], P: [30, 5], Z: [16, 31], F: [10, 19], G: [29, 20], J: [20, 17], V: [35, 17], O: [8, 14], R: [36, 5], W: [6, 2] })
  .s(25, 24, '1').s(11, 17, '2').s(40, 17, '3').s(6, 23, '4').s(45, 12, '5').s(17, 7, '6').s(34, 7, '6').s(36, 24, '7').s(12, 5, '8').s(6, 12, '9')
  .s(4, 15, 'o').s(4, 19, 'o').s(13, 15, 'v').s(22, 4, 's').s(42, 4, 'c').s(5, 27, 'x').s(4, 30, 'k').s(12, 30, 'k').s(16, 25, 's').s(35, 28, 'x').s(24, 6, 'p');
const DOORS = { 1: { id: 'dlob', dir: 'h' }, 2: { id: 'dbar', dir: 'v' }, 3: { id: 'dvip', dir: 'v' }, 4: { id: 'dbase', dir: 'h', key: 'kbase', msg: 'Basement — staff only' }, 5: { id: 'doff', dir: 'h', key: 'kstaff', msg: 'Office — staff only' }, 6: { id: 'dstage', dir: 'h' }, 7: { id: 'dbay', dir: 'h' }, 8: { id: 'dcor', dir: 'v' }, 9: { id: 'dstaff', dir: 'h' } };
const TRACK_0041 = { id: 'c0041', label: 'CASSETTE 0041 (COPY)', dur: 12, note: 'A copy. The original is missing.', segs: [{ ch: 'tel', t0: 0, t1: 3 }, { ch: 'voice', t0: 3.2, t1: 6, text: '“Hello? Is anyone there?”', id: 'v1' }, { ch: 'bg', t0: 5, t1: 8, text: '(a second voice, far from the microphone)', hide: true, id: 'v2', pitch: 90 }, { ch: 'mech', t0: 0, t1: 12 }, { ch: 'voice', t0: 8.5, t1: 11, text: '“It says you have already answered.”', id: 'v3' }] };
export default {
  id: 'm04', n: 4, title: 'AFTER HOURS', persp: 'recorder', start: 'apt', music: 'amb_room', rain: false,
  botOrder: { apt: ['phone', 'door'], club: ['poster', 'bar', 'host', 'guest', 'cass', 'esc'], apt2: ['deck', 'phone2'] },
  mech: { combat: 'full', dark: false, stealth: true, observe: true },
  stages: {
    apt: { map: aptMap().map(APTK), mech: { dark: false }, setup(c) {
      c.objective('Answer the telephone', 'Your apartment · after midnight'); c.light('P', 60); c.obj({ id: 'tv', at: 'T', label: 'TELEVISION', optional: true, run: (c) => c.say([{ who: '', text: 'หน้าจอเป็นภาพรบกวน ไม่มีสถานีไหนออกอากาศ' }]) });
      c.obj({ id: 'phone', at: 'P', label: 'ANSWER', sprite: 'phone_ring', once: true, async run(c) { await c.say([{ who: 'UNIDENTIFIED VOICE', text: 'คืนนี้ไปที่ Vesper Club ถามหาคนที่ยืนหลังบาร์แต่ไม่เคยรินเหล้า' }, { who: 'UNIDENTIFIED VOICE', text: 'เทปที่คุณได้มาเป็นแค่สำเนา ต้นฉบับยังอยู่ในตึกนั้น' }]); c.objective('Go to the Vesper Club', 'Leave through the door'); } });
      c.obj({ id: 'door', at: 'X', label: 'LEAVE', when: () => !!c.run.vars.o_phone, run: async (c) => { await c.card('CALDER DISTRICT', 'THE VESPER CLUB', 1700); c.go('club'); } });
    } },
    club: { map: g.map(OFFICE, { doors: DOORS }), dim: .3, setup(c) {
      const V = c.run.vars; c.objective('Find the man who does not pour', 'Bar · dance floor · VIP balcony'); for (const m of ['S', 'N', 'H', 'A', 'M']) c.light(m, 70);
      // crowd: reacts to noise (flees). Disturbing it draws security.
      for (let i = 0; i < 9; i++) c.npc({ id: 'cr' + i, at: { x: (14 + (i * 7) % 24) * 16, y: (14 + (i * 5) % 8) * 16 }, kind: i % 2 ? 'civ' : 'civ2', flee: true, wander: true, face: i });
      c.enemy({ id: 'cs1', kind: 'guard', wpn: 'none', hp: 40, route: ['J', 'G'], wait: 1.5 }); c.enemy({ id: 'cs2', kind: 'guard', wpn: 'pipe', hp: 45, route: ['V', 'F'], wait: 1.5 }); c.enemy({ id: 'rc', kind: 'radio', wpn: 'pistol', hp: 45, at: 'L', face: 1.57, scan: true });
      c.item({ id: 'pst', type: 'weapon', wpn: 'pistol', k: 'pistol', at: 'O', n: 6, label: 'PISTOL' }); c.item({ id: 'med', type: 'heal', k: 'medkit', at: 'P', n: 40, label: 'MEDKIT' });
      c.obj({ id: 'poster', at: 'Q', label: 'EVENT POSTER', obs: true, optional: true, once: true, run: (c) => c.doc('poster', 'VESPER EVENT POSTER', 'VESPER — LIVE NIGHTLY. The date has been taped over with a strip reading: SOON.', F('found_event_poster')) });
      c.npc({ id: 'bar', at: 'N', kind: 'civ', label: 'TALK TO THE BARTENDER', talk: async (c) => { await c.say([{ who: 'BARTENDER', text: 'ถามหาคนที่ไม่เคยรินเหล้าเหรอ… เขาอยู่ชั้นลอย ข้างบน เขาไม่ชอบให้ใครรอ แต่ก็ไม่เคยรีบ' }]); c.setv('bar', 1); c.objective('Meet the Host', 'VIP balcony, east side'); } });
      c.npc({ id: 'host', at: 'H', kind: 'civ2', tint: 0xcfd8ff, label: 'SPEAK TO THE HOST', talk: async (c) => {
        if (V.hosted) { await c.say([{ who: 'HOST', text: 'ทุกอย่างที่ผมให้ได้อยู่ในกุญแจสองดอกนั้นแล้ว' }]); return; }
        await c.say([{ who: 'HOST', text: 'คุณมาถึงแล้ว' }, { who: 'HOST', text: 'คุณเคลื่อนไหวต่างออกไป' }, { who: 'HOST', text: 'คนอื่นก็ทำแบบนั้น… คนก่อนหน้านี้' }, { who: 'HOST', text: 'That\'s what the other one did.' }, { who: 'HOST', text: 'You move differently.' }]);
        await c.say([{ who: 'HOST', text: 'สำนักงานผมอยู่ข้างหลัง กุญแจทั้งสองดอก เอาไปได้ แต่อย่าถามผมว่าทำไมคุณถึงมาที่นี่' }]); V.hosted = true; c.flag(F('met_host'), true); c.run.keys.push('kstaff', 'kbase'); c.refreshDoors(); c.objective('Search the Host’s office', 'Then the basement'); c.checkpoint('Host met'); } });
      const look = (id, at, label, title, body, flag, extra = {}) => c.obj({ id, at, label, obs: true, optional: true, once: true, when: extra.when, run: (c) => c.doc(id, title, body, flag) });
      c.obj({ id: 'guest', at: 'A', label: 'GUEST BOOK', obs: true, once: true, when: () => !!V.hosted, run: (c) => c.doc('guest', 'GUEST BOOK — ENTRY 0041', 'Page 41. One entry in a hand that is not the Host’s: “0041 — expected.” Beside it, in red pen: NO RESERVATION.', F('found_guestbook_0041')) });
      look('meridian', 'B', 'PHOTOGRAPH ON THE WALL', 'MERIDIAN MOTEL PHOTOGRAPH', 'A photograph of a motel corridor at night. Door number 12 has been circled in pencil, and rubbed out.', F('examined_meridian_photo'), { when: () => !!V.hosted });
      look('e0217', 'C', 'ANSWERING MACHINE', 'AUDIO ENTRY — 02:17', 'A one-line recording: a telephone, rung once, picked up at 02:17. No voice.', F('found_0217_entry'), { when: () => !!V.hosted });
      look('stagephoto', 'D', 'FRAMED PHOTOGRAPH', 'OLD STAGE PHOTOGRAPH', 'Four people on this stage. One has been scratched out of the print.', F('found_event_poster'.replace('poster', 'poster')));
      c.obj({ id: 'cass', at: 'K', label: 'CASSETTE 0041', once: true, when: () => !!V.hosted, async run(c) {
        await c.doc('cass0041', 'CASSETTE 0041 — COPY', 'A white cassette, number written by hand. This is a copy: the master is not in the room.', F('collected_cassette_0041'), { kind: 'audio' }); if (!c.run.keys.includes('x')) { /* tape list */ } c.startAlarm(false); c.setv('lock', true); c.objective('Lockdown — get out', 'Loading bay · staff corridor · basement hatch'); c.checkpoint('Lockdown');
        for (const id of ['dbase', 'dstaff', 'dcor']) c.closeDoor(id);
        c.enemy({ id: 'rt1', kind: 'recovery', wpn: 'pistol', hp: 55, route: ['Y', 'G'], alerted: true }); c.enemy({ id: 'rt2', kind: 'recovery', wpn: 'pistol', hp: 55, route: ['U', 'J'], alerted: true }); c.enemy({ id: 'pur', kind: 'supervisor', wpn: 'pistol', hp: 75, route: ['E', 'S'], alerted: true }); } });
      c.obj({ id: 'index', at: 'I', label: 'RECORDING INDEX', obs: true, optional: true, once: true, run: (c) => c.doc('index', 'ORIGINAL RECORDING INDEX', 'A ledger of tape numbers. 0041 appears twice: once as received, once as returned. The “returned” line is dated later.', F('found_original_index')) });
      c.obj({ id: 'test01', at: 'T', label: 'CASSETTE — RECORDER TEST 01', obs: true, optional: true, once: true, run: (c) => c.doc('test01', 'CASSETTE — RECORDER · TEST 01', 'A short tape, labelled in a hand you do not recognise. On it, a recorder is switched on and a voice says: “Test one. Can you hear this?”', F('found_test_01'), { kind: 'audio' }) });
      c.obj({ id: 'empty', at: 'M', label: 'EMPTY STAGE — MICROPHONE', optional: true, once: true, when: () => c.haveDoc('test01'), run: async (c) => { await c.doc('emptyperf', 'RECORDING — EMPTY PERFORMANCE', 'You leave the recorder running on the empty stage. When you play it back, there is applause — and no one in the room.', F('found_empty_performance'), { kind: 'audio' }); } });
      c.obj({ id: 'pa', at: 'R', label: 'PA CONTROL PANEL', optional: true, once: true, run: (c) => { c.flag(F('disabled_pa'), true); c.stopAlarm(); c.enemies.forEach(e => { if (!e.down) { e.state = 'search'; e.lastKnown = { x: c.player.x, y: c.player.y }; } }); c.toast('PA disabled — the alarm stops', 1800); } });
      c.obj({ id: 'pay', at: 'Y', label: 'PAYPHONE', optional: true, once: true, when: () => !!V.lock, async run(c) { const i = await c.ask(['รับสาย', 'ปล่อยไว้']); c.flag(F('answered_payphone'), i === 0); if (i === 0) await c.doc('paynote', 'PAYPHONE NOTE', 'A voice says only: “Keep the copy. Do not look for the original.”', F('found_payphone_note')); } });
      const out = (route) => (c) => { c.setv('route', route); c.flag(F('escape_route'), route); c.stopAlarm(); c.go('apt2'); };
      c.obj({ id: 'esc', at: 'X', label: 'LOADING EXIT', when: () => !!V.lock, run: out('loading_bay') });
      c.obj({ id: 'esc2', at: 'W', label: 'STAFF CORRIDOR EXIT', optional: true, when: () => !!V.lock, run: out('staff_corridor') });
      c.obj({ id: 'esc3', at: 'Z', label: 'BASEMENT HATCH', optional: true, when: () => !!V.lock, run: out('basement_hatch') });
    } },
    apt2: { map: aptMap().map(APTK), mech: { dark: false }, setup(c) {
      c.objective('Play the cassette', 'Back in the apartment'); c.light('P', 60); c.obj({ id: 'tv', at: 'T', label: 'TELEVISION', optional: true, run: (c) => c.say([{ who: '', text: 'ภาพรบกวนเหมือนเดิม' }]) });
      c.obj({ id: 'deck', at: 'D', label: 'PLAY CASSETTE 0041', once: true, async run(c) { const tracks = [TRACK_0041]; if (c.haveDoc('test01')) tracks.push({ id: 'test01', label: 'RECORDER — TEST 01', dur: 6, note: 'Intentionally ambiguous.', segs: [{ ch: 'voice', t0: 1, t1: 4, text: '“Test one. Can you hear this?”', id: 't1' }, { ch: 'rf', t0: 0, t1: 6 }] }); const r = await c.panel('lab', { title: 'CASSETTE PLAYBACK', tracks }); c.award('analysis', r.identified.length * 40); c.objective('The telephone is ringing', 'Answer it — or don’t'); } });
      c.obj({ id: 'phone2', at: 'P', label: 'THE TELEPHONE', when: () => !!c.run.vars.o_deck, once: true, async run(c) { const i = await c.ask(['รับสาย', 'ปล่อยให้ดังจนหยุด']); c.flag(F('answered_final_call'), i === 0); await c.say(i === 0 ? [{ who: '', text: 'เสียงเทปหมุนอยู่อีกฝั่งหนึ่ง แล้วสายก็ตัด' }] : [{ who: '', text: 'เสียงเรียกเข้าหยุดเอง คุณจดเวลาไว้' }]); c.finish({ rows: [`ESCAPE: ${String(c.run.vars.route || '—').toUpperCase().replace(/_/g, ' ')}`] }); } });
    } }
  }
};
