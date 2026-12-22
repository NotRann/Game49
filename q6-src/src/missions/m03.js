// MISSION 03 — NO VACANCY (Perspective B, the Previous Operator). Fast, aggressive: MOMENTUM, dash (SHIFT / SNEAK button), door ambushes, environmental stuns.
// The Host met here is the YOUNGER version of the Host seen in Ch07 (canon). Nothing identifies the Operator or the caller.
import { G } from '../engine/ascii.js';
import { OFFICE, STREET } from '../engine/kit.js';
const F = (n) => `q6_ch03_${n}`;
const MOTEL = { legend: { ...OFFICE.legend, '"': STREET.legend['.'], "'": STREET.legend[','] }, props: OFFICE.props };
const g = G(48, 31).r(2, 3, 8, 6, '-').r(12, 3, 8, 6, '-').r(22, 3, 8, 6, '-').r(32, 3, 8, 6, '-').r(2, 10, 44, 3, ',').r(14, 14, 12, 7, '.').r(28, 14, 11, 7, ':').r(2, 14, 10, 7, ';').r(41, 14, 5, 7, ';').r(2, 23, 44, 7, '"')
  .m({ S: [25, 6], P: [28, 4], Y: [23, 7], B: [6, 5], D: [38, 5], T: [34, 7], L: [16, 15], N: [18, 17], H: [33, 17], M: [5, 16], R: [8, 15], V: [43, 17], K: [30, 15], C: [24, 27], X: [6, 27], A: [9, 11], Q: [20, 11], E: [36, 11], U: [44, 11], W: [19, 22], Z: [32, 22], O: [43, 19], F: [26, 18], J: [14, 24], I: [36, 24] })
  .s(6, 9, '1').s(16, 9, '2').s(26, 9, '3').s(36, 9, '4').s(19, 13, '5').s(33, 13, '6').s(7, 13, '7').s(43, 13, '8').s(19, 21, '9').s(33, 21, 'a' === 'x' ? '9' : '9')
  .s(15, 19, 'o').s(16, 19, 'o').s(29, 16, 't').s(35, 16, 't').s(29, 18, 't').s(24, 4, 'e').s(3, 4, 'e').s(13, 4, 'e').s(34, 4, 'e').s(3, 15, 'r').s(10, 18, 'm').s(41, 15, 'x').s(44, 15, 'q').s(8, 24, 'a').s(30, 25, 'a').s(40, 26, 'w').s(26, 15, 'p');
const DOORS = { 1: { id: 'r10', dir: 'h' }, 2: { id: 'r11', dir: 'h' }, 3: { id: 'r12', dir: 'h' }, 4: { id: 'r21', dir: 'h', key: 'k21', msg: 'Room 21 — locked' }, 5: { id: 'rec', dir: 'h' }, 6: { id: 'din', dir: 'h' }, 7: { id: 'mnt', dir: 'h', key: 'kmaint', msg: 'Maintenance — key needed' }, 8: { id: 'lnd', dir: 'h' }, 9: { id: 'lot', dir: 'h', under: '"' } };
const lot = G(30, 14).r(2, 2, 26, 9, '.').m({ S: [14, 8], C: [13, 7], W: [24, 5] }).s(8, 4, 'a').s(19, 3, 'a');
export default {
  id: 'm03', n: 3, title: 'NO VACANCY', persp: 'operator', start: 'motel', music: 'amb_rain', rain: true,
  botOrder: { motel: ['phone', 'ledger', 'host', 'bed', 'relay', 'car'], car: ['tape', 'look'] },
  mech: { combat: 'full', dark: .45, flashR: 120, stealth: false },
  stages: {
    motel: { map: g.map(MOTEL, { doors: DOORS }), drops: { kmaint: { type: 'key', key: 'kmaint', k: 'key', label: 'MAINTENANCE KEY', msg: 'The manager dropped a key' } }, setup(c) {
      const V = c.run.vars; c.objective('Answer the telephone', 'Room 12 · 01:36 AM · heavy rain'); c.light('P', 60); c.light('L', 70); c.light('H', 70);
      if (!c.retry) c.card('MERIDIAN MOTEL', '01:36 AM', 1700);
      c.obj({ id: 'phone', at: 'P', label: 'ANSWER', sprite: 'phone_ring', once: true, async run(c) { await c.say([{ who: 'UNIDENTIFIED VOICE', text: 'ห้องสิบสองว่างมาสิบเอ็ดเดือน แต่ไฟห้องนั้นเปิดทุกคืน ไปดูสมุดทะเบียนที่แผนกต้อนรับ' }, { who: 'OPERATOR', text: 'และถ้าสมุดเล่มนั้นเขียนว่าไม่มีใครอยู่?' }, { who: 'UNIDENTIFIED VOICE', text: 'ก็แปลว่าเขียนถูกแล้ว' }]); c.objective('Find the guest register', 'Reception · downstairs'); c.checkpoint('Room 12'); } });
      // --- enemies: three distinct behaviours
      c.enemy({ id: 'ms1', kind: 'guard', wpn: 'pipe', hp: 45, route: ['A', 'Q'], wait: .8 });             // Motel Security: patrols the walkway, melee
      c.enemy({ id: 'ms2', kind: 'guard', wpn: 'pipe', hp: 45, route: ['E', 'U'], wait: .8 });
      c.enemy({ id: 'nm', kind: 'supervisor', wpn: 'pistol', hp: 80, at: 'N', face: 3.14, scan: true, drop: 'kmaint' });   // Night Manager: holds reception, shoots
      c.item({ id: 'pipe', type: 'weapon', wpn: 'pipe', k: 'pipe', at: 'Q', label: 'STEEL PIPE' }); c.item({ id: 'amm', type: 'ammo', k: 'ammo', at: 'K', n: 6, label: 'AMMO' }); c.item({ id: 'med', type: 'heal', k: 'medkit', at: 'R', n: 40, label: 'MEDKIT' });
      c.item({ id: 'knf', type: 'weapon', wpn: 'knife', k: 'pipe', at: 'Y', label: 'KNIFE' }); c.item({ id: 'bat', type: 'weapon', wpn: 'bat', k: 'pipe', at: 'H', label: 'BASEBALL BAT' }); c.item({ id: 'axe', type: 'weapon', wpn: 'axe', k: 'pipe', at: 'J', label: 'FIRE AXE' }); c.item({ id: 'sg', type: 'weapon', wpn: 'shotgun', k: 'pistol', at: 'I', n: 4, label: 'SHOTGUN' }); c.item({ id: 'smg', type: 'weapon', wpn: 'smg', k: 'pistol', at: 'Z', n: 24, label: 'SMG' }); c.item({ id: 'sga', type: 'ammo', wpn: 'shotgun', k: 'ammo', at: 'W', n: 6, label: 'SHELLS' });
      c.item({ id: 'k21', type: 'key', key: 'k21', k: 'key', at: 'V', label: 'ROOM 21 KEY' });
      // --- evidence
      c.obj({ id: 'ledger', at: 'L', label: 'GUEST REGISTER', once: true, when: () => !!c.run.vars.o_phone, async run(c) { await c.doc('guestreg', 'GUEST REGISTER', 'ROOM 12 — VACANT.\nRoom 12 — VACANT.\nRoom 12 — VACANT.\n(Eleven months of identical lines. The key is signed out every evening under a blank name.)', F('found_guest_receipt')); c.award('evidence', 30); c.objective('Find out who answers for Room 12', 'Dining area · the man at the corner table'); } });
      c.npc({ id: 'host', at: 'H', kind: 'civ', tint: 0xcfd8ff, label: 'TALK TO THE MAN AT THE TABLE', talk: async (c) => {
        if (c.run.vars.o_hostdone) { await c.say([{ who: 'HOST', text: 'ผมมีอะไรให้คุณอีกไม่มาก' }]); return; }
        await c.say([{ who: 'HOST', text: 'คุณมาเร็วกว่าที่ผมคิด' }, { who: 'OPERATOR', text: 'ห้องสิบสอง' }, { who: 'HOST', text: 'ห้องนั้นไม่เคยมีแขก แต่ไม่เคยว่างเหมือนกัน' }, { who: 'OPERATOR', text: 'คุณเป็นใคร' }, { who: 'HOST', text: 'คนที่นั่งอยู่ตรงนี้ทุกคืน' }]);
        const i = await c.ask(['ถามว่ามีคนมาที่ห้องนั้นไหม', 'ถามว่ารู้จักเจ้าของสายไหม', 'ไม่ถามอะไรอีก']);
        if (i === 0) await c.say([{ who: 'HOST', text: 'มี ผู้ชายสองคนใส่สูท เขาบอกว่าจะมาเอาสมุดกลับไป' }]); else if (i === 1) await c.say([{ who: 'HOST', text: 'ผมรู้จักเสียงนั้น แต่ผมยังไม่รู้จักชื่อ' }]);
        c.flag(F('host_met'), true); c.setv('o_hostdone', 1); await c.doc('hostnote', 'HANDWRITTEN NOTE', 'ROOM 12 IS NOT EMPTY.\nIT IS NOT OCCUPIED EITHER.', F('found_host_note')); c.objective('Return to Room 12', 'Look behind what is supposed to be empty'); } });
      c.obj({ id: 'bed', at: 'Y', label: 'PUSH THE BED ASIDE', once: true, when: () => !!c.run.vars.o_hostdone, async run(c) { c.snd.play('door', { volume: .6 }); c.noise(c.player.x, c.player.y, 80); await c.doc('hledger', 'HIDDEN LEDGER', 'A second register, kept in pencil. Room 12 is not vacant in it. Beside each entry: a number, a time, and one word — RECEIVED.', F('found_hidden_ledger')); c.award('evidence', 40); c.objective('Reach the maintenance room', 'The relay that feeds Room 12'); c.checkpoint('Hidden ledger'); } });
      c.obj({ id: 'photo10', at: 'B', label: 'ROOM 10 — DRAWER', optional: true, once: true, run: (c) => c.doc('officephoto', 'OFFICE PHOTOGRAPH', 'A photograph of a communications office: rows of desks, one empty chair turned to face the camera.', F('found_old_photo')) });
      c.obj({ id: 'room21', at: 'D', label: 'ROOM 21 — TAPE RECORDER', optional: true, once: true, when: () => c.run.keys.includes('k21'), run: (c) => c.doc('room21', 'RECORDING — ROOM 21', 'A telephone rings in an empty room. Nobody answers. A voice says: "Not yet."', F('found_room_21'), { kind: 'audio' }) });
      c.obj({ id: 'cart', at: 'F', label: 'TIP OVER THE SERVICE CART', optional: true, once: true, run: (c) => { c.stun(c.player.x, c.player.y, 70, 3); c.gain(14, 'ENVIRONMENT'); c.toast('Crash — enemies stunned', 1500); } });
      c.obj({ id: 'steam', at: 'O', label: 'OPEN THE STEAM VALVE', optional: true, once: true, run: (c) => { c.stun(c.player.x, c.player.y, 80, 3); c.gain(14, 'ENVIRONMENT'); c.toast('Steam — enemies stunned', 1500); } });
      // maintenance relay panel
      c.obj({ id: 'relay', at: 'M', label: 'RELAY PANEL', when: () => !!c.run.vars.o_bed && !c.run.vars.lock, async run(c) {
        await c.doc('relaymsg', 'RELAY PANEL — TRAFFIC LOG', 'LINE 12 — INBOUND ONLY.\nLast message held for pick-up:\n"Do not leave the book."', F('found_relay_message'));
        const i = await c.ask(['ตัดวงจรรีเลย์', 'ปล่อยไว้แล้วออกไป']); if (i === 0) { c.flag(F('disabled_relay'), true); c.toast('Relay disabled', 1500); }
        c.setv('lock', true); c.snd.play('alarm', { volume: .3 }); c.startAlarm(true); c.objective('Lockdown — reach the car', 'Parking lot, south side'); c.checkpoint('Lockdown'); for (const id of ['r10', 'r11', 'r12', 'rec', 'din', 'mnt']) c.closeDoor(id);
        for (const [id, m] of [['cl1', 'W'], ['cl2', 'Z'], ['cl3', 'J']]) c.enemy({ id, kind: 'recovery', wpn: id === 'cl3' ? 'pipe' : 'pistol', hp: 55, route: [m, 'K'], alerted: true }); } });
      c.zone('toCar', { at: 'C', r: 28, when: () => !!c.run.vars.lock, run: (c) => { c.stopAlarm(); c.go('car'); } });
      c.obj({ id: 'car', at: 'C', label: 'GET IN THE CAR', when: () => !!c.run.vars.lock, run: (c) => { c.stopAlarm(); c.go('car'); } });
    } },
    car: { map: lot.map(STREET), setup(c) {
      c.objective('Play the cassette', 'Cassette marked PREVIOUS SESSION'); c.light('C', 60);
      c.obj({ id: 'tape', at: 'C', label: 'PLAY THE CASSETTE', once: true, async run(c) { await c.doc('prevsession', 'CASSETTE — PREVIOUS SESSION', 'Unmarked case. The label reads: PREVIOUS SESSION.\nOn the tape, a telephone rings eleven times. Someone picks up. Nobody speaks.', F('found_unmarked_cassette'), { kind: 'audio' }); c.objective('Look back at the motel', ''); } });
      c.obj({ id: 'look', at: 'W', label: 'LOOK AT ROOM 12', when: () => !!c.run.vars.o_tape, once: true, async run(c) {
        const s = c.add.sprite(c.at('W').x, c.at('W').y - 14, 'chars', 'civ2_none_idle').setTint(0x000000).setDepth(9).setAlpha(0); c.tweens.add({ targets: s, alpha: .85, duration: 900, yoyo: true, hold: 900, onComplete: () => s.destroy() });
        await c.say([{ who: '', text: 'ในหน้าต่างห้องสิบสอง มีเงาคนยืนอยู่ ไฟดับไปแล้วแต่เงานั้นยังไม่หายไป จนกระทั่งคุณกะพริบตา' }]); c.finish({ rows: [c.run.vars.lock ? 'ESCAPED THE LOCKDOWN' : ''] }); } });
    } }
  }
};
