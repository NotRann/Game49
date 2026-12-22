// MISSION 07 — THE HOST (Perspective B, the Previous Operator). Vesper Club, 00:48 AM, light rain. Social infiltration -> investigation (Nadia) -> hidden archive -> Recovery Team assault.
// Two decision layers: A (during the assault: protect the Host / secure the archive / escape with the Operator file) and B (final conversation: give / keep / ask about Nadia).
// Nothing identifies the Operator, the caller, who made the archive, or what "04-17-21" is. Nadia's fate stays unresolved.
import { hub, room, evidence, decision, phoneOpen, wave, off, allDown } from '../engine/beats.js';
import { OFFICE } from '../engine/kit.js';
const F = (n) => `q6_ch07_${n}`;
const H = hub({ top: ['-', ':', '-', ';'], bottom: ['.', ';', ',', ';'], locks: { 4: { key: 'kstaff', msg: 'Staff only' }, 6: { key: 'kbase', msg: 'Basement access — staff only' }, 7: { key: 'karc', msg: 'No handle. No sign.' } }, props: [[10, 5, 'o'], [11, 5, 'o'], [22, 4, 'u']] });
const motel = room(20, 11, '.', { P: [5, 5], X: [14, 5] }).map(OFFICE);
const street = room(24, 11, '.', { H: [9, 5], X: [18, 5] }).map(OFFICE);
export default {
  id: 'm07', n: 7, title: 'THE HOST', persp: 'operator', start: 'motel', music: 'amb_rain', rain: true,
  botOrder: { motel: ['phone', 'go'], club: ['host', 'staff', 'coat', 'note', 'sched', 'sec', 'receipt', 'cass', 'cross', 'reco', 'table', 'a', 'b', 'c', 'hnote', 'confront', 'prot', 'sec2', 'file', 'exit'], out: ['final', 'ledger', 'hrec'] },
  mech: { combat: 'full', pistol: 6, dark: .35, flashR: 120, stealth: false },
  stages: {
    motel: { map: motel, rain: true, setup(c) {
      c.objective('Answer the telephone', 'A motel room · 00:31 AM'); c.light('P', 60);
      phoneOpen(c, 'P', [{ who: 'UNIDENTIFIED VOICE', text: 'มีพนักงานของ Vesper ชื่อ Nadia หายไป ไปดูกะสุดท้ายของเธอ' }, { who: 'UNIDENTIFIED VOICE', text: 'ไปที่คลับ แล้วดูว่ามีอะไรบันทึกไว้บ้าง' }]);
      c.obj({ id: 'go', at: 'X', label: 'LEAVE', when: () => !!c.run.vars.o_phone, run: async (c) => { await c.card('VESPER CLUB', '00:48 AM · light rain', 1700); c.go('club'); } });
    } },
    club: { map: H.g.map(OFFICE, { doors: H.DOORS }), dim: .3, rain: true, drops: { kstaff: { type: 'key', key: 'kstaff', k: 'key', label: 'STAFF KEY', msg: 'The doorman dropped a key' } }, setup(c) {
      const V = c.run.vars; c.objective('Find the Host', 'Vesper Club · the bar'); if (!c.retry) c.checkpoint('Entrance'); for (const m of ['A', 'B', 'C', 'D', 'E', 'F']) c.light(m, 70);
      c.item({ id: 'kb', type: 'weapon', wpn: 'knife', k: 'pipe', at: off(c, 'A', 2, 1), label: 'KNIFE' }); c.item({ id: 'bt', type: 'weapon', wpn: 'bat', k: 'pipe', at: off(c, 'D', -2, 1), label: 'BAT' }); c.item({ id: 'md', type: 'heal', k: 'medkit', at: off(c, 'G', 2, 1), n: 40, label: 'MEDKIT' });
      c.enemy({ id: 'door', kind: 'guard', wpn: 'pipe', hp: 45, route: ['A', 'B'], wait: .9, drop: 'kstaff' });
      c.npc({ id: 'host', at: 'C', kind: 'civ2', tint: 0xb89a6a, label: 'SPEAK TO THE HOST', talk: async (c) => {
        if (V.hostTalked) { await c.say([{ who: 'HOST', text: 'ถามคนอื่นก่อนก็ได้ ผมไม่หนีไปไหน' }]); return; } V.hostTalked = 1;
        await c.say([{ who: 'HOST', text: 'You’re looking for Nadia.' }, { who: 'OPERATOR', text: 'You already know why I’m here?' }, { who: 'HOST', text: 'I know who’s missing. That’s different from knowing where they went.' }]); c.objective('Reconstruct Nadia’s last shift', 'Staff areas are open to you now'); c.flag(F('met_host'), true); } });
      c.npc({ id: 'bartender', at: off(c, 'C', -2, 1), kind: 'civ', tint: 0x7a8fb0, label: 'QUESTION THE BARTENDER', talk: async (c) => {
        if (V.bart) return; V.bart = 1; const r = await c.panel('interview', { who: 'BARTENDER', trust: 2, open: [{ text: 'เราปิดแล้วนะ' }], topics: [
          { id: 'shift', q: 'When did Nadia leave?', trust: 0, lines: [{ text: 'เธอเลิกงานตอนเที่ยงคืน ฉันเห็นเอง' }] }, { id: 'coat', q: 'Her coat is still here.', trust: 1, lines: [{ text: 'งั้นเธอคงไม่ได้ออกไปตามปกติ… ฉันไม่รู้' }] }],
          present: { sec: { trust: 1, contradiction: true, lines: [{ text: 'กล้องบันทึกว่าเธอยังอยู่ตอนตีหนึ่ง? ฉันไม่รู้เรื่องนั้นเลย' }] } } }); c.flag(F('questioned_staff'), true); c.award('interview', r.trust * 25); } });
      evidence(c, F, [
        ['coat', 'K', 'NADIA’S COAT', 'NADIA’S COAT', 'A coat on the private-seating rail. A staff badge in the pocket: N. The collar is dry — it was not worn outside tonight.', 'found_coat'],
        ['note', 'B', 'APPOINTMENT NOTE', 'APPOINTMENT NOTE', 'A slip of paper: “Thursday — ask for the person who isn’t on the list.” No name, no place.', 'found_note'],
        ['sched', (c) => off(c, 'E', -2, 1), 'STAFF SCHEDULE', 'STAFF SCHEDULE', 'NADIA — shift ends 00:00. Signed out by the supervisor.', 'found_schedule'],
        ['sec', (c) => off(c, 'F', 0, 0), 'SECURITY RECORD', 'SECURITY LOG', 'NADIA — last badge scan: staff corridor, 01:12.\n(The staff schedule and the security log describe incompatible last shifts.)', 'found_security_record'],
        ['receipt', (c) => off(c, 'F', 2, 1), 'DELIVERY RECEIPT', 'DELIVERY RECEIPT', 'Signed for by: N.\nReference: 04-17-21', 'found_receipt'],
        ['cross', (c) => off(c, 'E', 2, 1), 'CROSS-LOCATION RECORDS', 'CROSS-LOCATION RECORDS', 'Two supplier slips share a courier stamp: MERIDIAN MOTEL and WAVELENGTH BROADCASTING. Both list a “room that is never reserved”.', 'found_cross_records', { optional: true }]]);
      c.obj({ id: 'cass', at: 'J', label: 'NADIA’S CASSETTE', optional: true, once: true, async run(c) { await c.doc('cass', 'NADIA’S CASSETTE', 'A short personal recording. “If I’m late, it isn’t because I forgot. I’m checking something I don’t want to put on the schedule.”', F('found_nadia_cassette'), { kind: 'audio' }); c.award('evidence', 40); } });
      c.obj({ id: 'reco', at: off(c, 'E', 0, 0), label: 'BUILD A PROVISIONAL TIMELINE', when: () => c.run.docs.length >= 4, once: true, async run(c) {
        const r = await c.panel('reconstruct', { mode: 'inspector', title: 'NADIA — LAST SHIFT', intro: 'Mark only what the records support. Inference is not evidence.', slots: [
          { id: 'left', q: 'Did Nadia leave at midnight?', opts: [{ id: 'a', t: 'The schedule says she signed out at 00:00.', kind: 'fact', needs: ['sched'] }, { id: 'b', t: 'She was still inside after 01:00.', kind: 'fact', needs: ['sec'] }] },
          { id: 'why', q: 'Why was her coat left behind?', opts: [{ id: 'a', t: 'She did not leave under ordinary circumstances.', kind: 'inference', needs: ['coat', 'sec'] }, { id: 'b', t: 'She intended to come back.', kind: 'inference', needs: ['coat', 'note'] }] }] });
        c.flag(F('built_timeline'), true); c.flag(F('identified_discrepancy'), r.supported >= 1); V.recoOk = true; c.award('reconstruction', r.supported * 90); c.objective('Find the way down', 'The staff areas · the basement'); c.item({ id: 'kbase', type: 'key', key: 'kbase', k: 'key', at: off(c, 'E', 0, 1), label: 'BASEMENT KEY' }); } });
      c.obj({ id: 'table', at: off(c, 'D', 2, 1), label: 'EMPTY TABLE', optional: true, once: true, async run(c) { await c.doc('table', 'THE EMPTY TABLE', 'A table laid for one, set with a glass that has never been used. Under the cloth: a single pressed cassette label — blank.', F('found_empty_table_secret')); } });
      c.obj({ id: 'hatch', at: off(c, 'G', 0, -1), label: 'BASEMENT HATCH', when: () => c.run.keys.includes('kbase'), once: true, async run(c) { await c.say([{ who: '', text: 'ใต้พรมมีรอยต่อของประตูกลที่ไม่มีมือจับ' }]); c.run.keys.push('karc'); c.refreshDoors(); c.flag(F('discovered_private_archive'), true); c.objective('Enter the archive', 'The room with no handle'); } });
      // archive files
      c.obj({ id: 'a', at: off(c, 'H', -2, 0), label: 'FILE A — NADIA', once: true, run: (c) => c.doc('fa', 'FILE A — NADIA', 'Records on Nadia. Several match what you found upstairs. Others contradict it: a shift she could not have worked, a signature that is not hers. Fate: not recorded.', F('found_file_a')) });
      c.obj({ id: 'b', at: off(c, 'H', 2, 0), label: 'FILE B — THE OPERATOR', once: true, run: (c) => c.doc('fb', 'FILE B — YOU', 'A folder with your name on the tab. You do not open it all. The first page lists dates you have not lived yet.', F('found_operator_file')) });
      c.obj({ id: 'c', at: 'H', label: 'FILE C — THE FUTURE CALL', once: true, run: (c) => c.doc('fc', 'FILE C — THE CALL', 'A log of a telephone call that is dated before the line it came through was installed. Misdated? Altered? Fabricated? The log does not say.', F('found_file_c')) });
      c.obj({ id: 'hnote', at: off(c, 'H', 0, -2), label: 'HANDWRITTEN NOTE', once: true, optional: true, run: (c) => c.doc('hnote', 'HANDWRITTEN NOTE', 'I DON’T KNOW WHO SENT YOU. I KNOW WHO RECEIVED YOU.', F('found_host_note')) });
      c.npc({ id: 'host2', at: off(c, 'H', -1, 2), kind: 'civ2', tint: 0xb89a6a, label: 'CONFRONT THE HOST', when: () => c.run.docs.some((d) => d.id === 'fb'), talk: async (c) => {
        if (V.confr) return; V.confr = 1; await c.say([{ who: 'OPERATOR', text: 'ทำไมคุณถึงเก็บแฟ้มพวกนี้ไว้?' }, { who: 'HOST', text: 'Because people disappear. Someone should remember they were here.' }, { who: 'OPERATOR', text: 'ใครเป็นคนตัดสินว่าใครควรอยู่ในนั้น?' }, { who: 'HOST', text: '…ผมยังตอบเรื่องนั้นไม่ได้' }]);
        c.flag(F('confronted_host'), true); c.checkpoint('Archive'); c.startAlarm(true); c.objective('Recovery Team inside', 'Decide what you protect'); V.assault = 1;
        wave(c, [{ kind: 'supervisor', wpn: 'pistol', hp: 60, at: 'G' }, { kind: 'guard', wpn: 'pipe', hp: 50, at: 'O' }, { kind: 'guard', wpn: 'pipe', hp: 50, at: 'P' }], 'rt');
        const i = await decision(c, F('layer_a'), 'ทีมกู้คืนบุกลงมาแล้ว คุณมีเวลาพอจะทำได้อย่างเดียว', [{ t: 'ปกป้อง Host', v: 'protect_host' }, { t: 'ปกป้องคลังเอกสาร', v: 'secure_archive' }, { t: 'ออกไปพร้อมแฟ้มของคุณ', v: 'escape_file' }]); V.layerA = i; } });
      c.obj({ id: 'prot', at: 'H', label: 'HOLD THE DOOR FOR THE HOST', when: () => V.layerA === 0 && allDown(c), once: true, run: (c) => { c.flag(F('protected_host'), true); c.award('choice', 120); c.toast('The Host is unharmed'); } });
      c.obj({ id: 'sec2', at: off(c, 'H', 0, 1), label: 'SEAL THE ARCHIVE CABINETS', when: () => V.layerA === 1, once: true, run: (c) => { c.flag(F('preserved_archive'), true); c.award('choice', 120); c.toast('Archive sealed'); } });
      c.obj({ id: 'file', at: off(c, 'H', 2, 0), label: 'TAKE THE OPERATOR FILE', when: () => V.layerA === 2, once: true, run: (c) => { c.flag(F('recovered_operator_file'), true); c.award('choice', 120); c.toast('File secured'); } });
      c.obj({ id: 'exit', at: 'X', label: 'ESCAPE TO THE STREET', when: () => V.layerA !== undefined && !!V.assault, run: async (c) => { c.stopAlarm(); await c.card('OUTSIDE', 'THE RAIN HAS NOT STOPPED', 1400); c.go('out'); } });
    } },
    out: { map: street, rain: true, setup(c) {
      c.objective('Talk to the Host', 'Outside Vesper'); c.light('H', 70); c.npc({ id: 'host3', at: 'H', kind: 'civ2', tint: 0xb89a6a });
      c.obj({ id: 'final', at: 'H', label: 'SPEAK TO THE HOST', once: true, async run(c) {
        const hasFile = c.has(F('recovered_operator_file'));
        const i = await decision(c, F('host_file_choice'), 'Host มองคุณ แล้วมองไปที่ถนนเปียก', [{ t: 'ให้แฟ้มกับ Host', v: 'give' }, { t: 'เก็บแฟ้มไว้เอง', v: 'keep' }, { t: 'ถามเรื่อง Nadia', v: 'ask' }], 'HOST');
        if (i === 2) { c.flag(F('asked_about_nadia'), true); await c.say(c.run.docs.length >= 7 ? [{ who: 'HOST', text: 'Thursday. She asked for the person who isn’t on the list. That is all I can give you.' }] : [{ who: 'HOST', text: '…' }]); }
        else if (i === 0) await c.say([{ who: 'HOST', text: hasFile ? 'ขอบคุณ ผมจะเก็บมันไว้ให้ดี' : 'คุณไม่มีแฟ้มนี่ แต่ผมเข้าใจเจตนา' }]); else await c.say([{ who: 'HOST', text: 'เก็บไว้ก็ได้ แต่ระวังคนที่อยากให้คุณเก็บมัน' }]);
        c.objective('One more entry', 'The guestbook'); } });
      c.obj({ id: 'ledger', at: off(c, 'H', 3, 0), label: 'GUESTBOOK LEDGER', when: () => !!c.run.vars.o_final, once: true, run: (c) => c.doc('led', 'LEDGER — ENTRY 0041', '0041 — crossed out.\nIn the margin, in a different hand: NO RESERVATION.', F('found_guestbook_0041')) });
      c.obj({ id: 'hrec', at: 'X', label: 'HOST’S PERSONAL RECORDING', when: () => !!c.run.vars.o_ledger, once: true, async run(c) { await c.doc('hrec', 'HOST — PERSONAL RECORDING', '“I started writing names down because nobody else was. Then I started to be afraid of the names that wrote themselves.”', F('found_host_recording'), { kind: 'audio' }); await c.card('THE HOST', 'NADIA: UNRESOLVED · FILE B: UNREAD', 2400); c.flag(F('completed'), true); c.finish({ rows: [`LAYER A ${c.run.vars.layerA === 0 ? 'PROTECT HOST' : c.run.vars.layerA === 1 ? 'SECURE ARCHIVE' : 'OPERATOR FILE'}`] }); } });
    } }
  }
};
