// MISSION 06 — PLAYBACK (Perspective A, the Recorder). Wavelength Broadcasting Station, 02:17 AM, storm. Mechanic: REAL audio analysis (lab panel),
// three genuinely different versions of cassette 0041, station systems (power / alarm / soundproof hiding), rooftop transmitter choice.
// The voice on the phone and the figure behind the booth glass are never identified. Speech is synthesised syllable bursts + subtitles (no recorded voices exist).
import { hub, room, evidence, decision, phoneOpen, wave, off } from '../engine/beats.js';
import { aptMap, APTK, OFFICE } from '../engine/kit.js';
const F = (n) => `q6_ch06_${n}`;
const H = hub({ top: ['-', ';', ',', ':'], bottom: ['.', ';', '=', '.'], locks: { 5: { key: 'karch', msg: 'Archive — locked' } }, props: [[24, 5, 'm'], [16, 5, 'm']] });
const roof = room(26, 12, ';', { A: [8, 5], B: [18, 5], X: [13, 3] }).map(OFFICE);
const seg = (ch, t0, t1, text, o = {}) => ({ ch, t0, t1, text, ...o });
const COPY_A = { id: 'copyA', label: 'COPY A — COMMUNICATIONS OFFICE', dur: 14, note: 'Section missing between 00:06 and 00:09.', segs: [seg('tel', 0, 3), seg('voice', 3.2, 6, '“Hello? Is anyone there?”', { id: 'a1' }), seg('mech', 0, 14), seg('voice', 9.2, 12, '“It says you have already answered.”', { id: 'a3' })] };
const COPY_B = { id: 'copyB', label: 'COPY B — VESPER CLUB', dur: 14, note: 'Extra background noise. A second voice is present.', segs: [seg('tel', 0, 3), seg('voice', 3.2, 6, '“Hello? Is anyone there?”', { id: 'a1' }), seg('bg', 4.8, 8, '(a second voice, far from the microphone)', { id: 'b2', hide: true, pitch: 90 }), seg('mech', 0, 14), seg('rf', 6, 9), seg('voice', 9.2, 12, '“It says you have already answered.”', { id: 'a3' })] };
const MASTER = { id: 'master', label: 'MASTER — WAVELENGTH', dur: 24, note: 'Longer than both copies.', segs: [seg('tel', 0, 3), seg('voice', 3.2, 6, '“Hello? Is anyone there?”', { id: 'a1' }), seg('voice', 6.4, 9, '“If you’re hearing this, the first copy has already been collected.”', { id: 'm1' }), seg('voice', 9.4, 11.5, '“Don’t tell them about the second one.”', { id: 'm2' }), seg('bg', 11.8, 14.5, '“There are things you cannot recover by listening again.”', { id: 'm3', hide: true }), seg('voice', 15, 17, '— “Did you make the call?”', { id: 'm4' }), seg('bg', 17.2, 19, '— “Not yet.”', { id: 'm5', pitch: 130 }), seg('voice', 19.4, 21.5, '— “Then why is it recorded?”', { id: 'm6' }), seg('mech', 0, 24), seg('voice', 21.8, 23.5, '“It says you have already answered.”', { id: 'a3' })] };
const AMBIENCE = { id: 'amb', label: 'STUDIO A — ROOM AMBIENCE', dur: 10, note: 'Recorded just now.', segs: [seg('mech', 0, 10), seg('bg', 3, 6, '“You’re standing in the wrong studio.”', { id: 'hv', hide: true, pitch: 85 })] };
export default {
  id: 'm06', n: 6, title: 'PLAYBACK', persp: 'recorder', start: 'apt', music: 'amb_rain', rain: true,
  botOrder: { apt: ['phone', 'door'], station: ['script', 'mic', 'mic2', 'sched', 'ch04', 'phone2', 'photo', 'kprop', 'booth', 'deck', 'master', 'alarmoff', 'cutpower', 'exit'], roof: ['log', 'tx'], apt2: ['cmp', 'copyd', 'ring'] },
  mech: { combat: 'full', pistol: 0, dark: .5, flashR: 120, stealth: true, observe: true },
  stages: {
    apt: { map: aptMap().map(APTK), mech: { dark: false }, setup(c) {
      c.objective('Check the monitor', 'Your apartment · 01:50 AM'); c.light('P', 60);
      c.obj({ id: 'crt', at: 'T', label: 'CRT MONITOR', optional: true, once: true, run: (c) => c.say([{ who: 'CRT', text: 'PLAYBACK REQUEST — 0041 / ORIGINAL SOURCE' }]) });
      phoneOpen(c, 'P', [{ who: 'UNIDENTIFIED VOICE', text: 'Did you listen to the second recording?' }, { who: 'UNIDENTIFIED VOICE', text: 'Not the copy. The original.' }, { who: 'UNIDENTIFIED VOICE', text: 'There’s a station on the east side. Wavelength Broadcasting. Basement level. Archive room.' }, { who: 'UNIDENTIFIED VOICE', text: 'Find the master recording. And whatever you hear… don’t record over it.' }], (c) => c.objective('Go to Wavelength', 'Leave the apartment'));
      c.obj({ id: 'door', at: 'X', label: 'LEAVE', when: () => !!c.run.vars.o_phone, run: async (c) => { await c.card('CALDER DISTRICT', 'WAVELENGTH BROADCASTING · 02:17 AM', 1800); c.go('station'); } });
    } },
    station: { map: H.g.map(OFFICE, { doors: H.DOORS }), dim: .35, rain: true, setup(c) {
      const V = c.run.vars; c.objective('Find the original', 'Archive room · basement level'); if (!c.retry) c.checkpoint('Entrance');
      for (const m of ['A', 'B', 'C', 'D', 'E', 'F']) c.light(m, 70);
      c.enemy({ id: 'g1', kind: 'guard', wpn: 'pipe', hp: 45, route: ['S', 'T'], wait: .8 }); c.enemy({ id: 'g2', kind: 'guard', wpn: 'pipe', hp: 45, route: ['T', 'X'], wait: 1.1 });
      c.item({ id: 'bat', type: 'weapon', wpn: 'bat', k: 'pipe', at: 'L', label: 'BASEBALL BAT' }); c.item({ id: 'med', type: 'heal', k: 'medkit', at: 'N', n: 40, label: 'MEDKIT' });
      c.item({ id: 'karch', type: 'key', key: 'karch', k: 'key', at: off(c, 'E', -2, 0), label: 'ARCHIVE KEY' });
      evidence(c, F, [
        ['script', 'I', 'UNBROADCAST NEWS SCRIPT', 'UNBROADCAST SCRIPT', 'CALDER NEWS — NOT FOR AIR\n“A fire at the Vesper Club early this morning displaced forty patrons. No injuries were reported.”\n(Contradicts the printed newspaper found at the club.)', 'found_unbroadcast_script'],
        ['sched', (c) => off(c, 'C', -2, 1), 'CHANNEL SCHEDULER', 'CHANNEL SCHEDULER', 'Local News 23:00 — COMPLETED\nOvernight Music — COMPLETED\nCalder Emergency Bulletin — CANCELLED\nChannel 04 — ACTIVE\nUnscheduled Transmission — NO SOURCE', null],
        ['ch04', (c) => off(c, 'H', 0, 0), 'CHANNEL 04 RECORDING', 'CHANNEL 04 — RECORDING', '“Four lines.”\n“Four perspectives.”\n“One incomplete record.”', 'found_channel_04', { kind: 'audio' }],
        ['photo', (c) => off(c, 'E', 2, 0), 'OLD STATION PHOTOGRAPH', 'FRAMED PHOTOGRAPH', 'The station staff, posed in front of the building. One figure has been cut out with a blade, leaving a clean rectangle.', 'found_station_photo', { when: () => c.run.keys.includes('karch') || true }]]);
      // Studio A — microphone (real recording of the room via the lab) + soundproof hiding
      c.obj({ id: 'mic', at: 'B', label: 'STUDIO MICROPHONE — RECORD', optional: true, once: true, async run(c) { c.flag(F('recorded_studio_voice'), true); c.toast('Recording room ambience…'); const r = await c.panel('lab', { title: 'STUDIO A — PLAYBACK', tracks: [AMBIENCE] }); if (r.identified.includes('hv')) { c.flag(F('found_hidden_voice'), true); c.award('analysis', 80); } c.award('analysis', 40); } });
      c.obj({ id: 'mic2', at: 'J', label: 'SOUNDPROOF BOOTH — HIDE', optional: true, r: 18, run: (c) => c.hide('studio') });
      // Control room
      c.obj({ id: 'deck', at: 'C', label: 'PLAYBACK DECK', optional: true, async run(c) { const tr = [COPY_A, COPY_B].filter((t) => c.haveDoc(t.id)); if (c.haveDoc('master')) tr.push(MASTER); if (!tr.length) { c.say([{ who: '', text: 'ยังไม่มีเทปให้เล่น' }]); return; } const r = await c.panel('lab', { title: 'CONTROL ROOM DECK', tracks: tr }); c.award('analysis', r.identified.length * 40); if (r.compared) c.flag(F('compared_all_copies'), tr.length >= 3); } });
      c.obj({ id: 'phone2', at: off(c, 'C', 2, 1), label: 'RINGING TELEPHONE', when: () => !!c.run.vars.o_ch04, once: true, sprite: 'phone_ring', async run(c) { c.flag(F('met_relay_voice'), true); await c.say([{ who: 'UNIDENTIFIED VOICE', text: 'You found the station.' }, { who: 'UNIDENTIFIED VOICE', text: 'That wasn’t supposed to happen.' }, { who: 'UNIDENTIFIED VOICE', text: 'You’re listening to the wrong version. There are three copies. You have one.' }]); } });
      c.obj({ id: 'booth', at: 'D', label: 'UPPER BOOTH GLASS', optional: true, once: true, async run(c) { const s = c.npc({ id: 'fig', at: { x: c.player.x + 30, y: c.player.y - 18 }, kind: 'civ2', tint: 0x222233 }); await c.say([{ who: '', text: 'มีเงาคนยืนอยู่หลังกระจกชั้นบน แล้วไฟกะพริบ — พอมองอีกที ไม่มีใครอยู่แล้ว' }]); s.sprite.destroy(); } });
      // Archive: three versions of 0041 + index
      c.obj({ id: 'index', at: off(c, 'F', 0, -2), label: 'ARCHIVE INDEX', optional: true, once: true, run: (c) => c.doc('index', 'ARCHIVE INDEX', '0041 — Communications Office\n0041 — Vesper Club\nPREVIOUS SESSION — Unmarked\nRECORDER — TEST 01\n17-C — Inspector\nCHANNEL 04 — Active', null) });
      c.obj({ id: 'copyA', at: off(c, 'F', -2, 0), label: 'CASSETTE 0041 — COMMUNICATIONS OFFICE', once: true, run: (c) => c.doc('copyA', 'COPY A', 'Communications Office copy. A section is missing.', F('found_copy_a'), { kind: 'audio' }) });
      c.obj({ id: 'copyB2', at: off(c, 'F', 2, 0), label: 'CASSETTE 0041 — VESPER CLUB', once: true, run: (c) => c.doc('copyB', 'COPY B', 'Vesper Club copy. Extra background noise.', F('found_copy_b'), { kind: 'audio' }) });
      c.obj({ id: 'master', at: 'F', label: 'MASTER — WAVELENGTH (0041)', once: true, when: () => c.haveDoc('copyA'), async run(c) {
        await c.doc('master', 'MASTER 0041', 'The original is longer than either copy.', F('found_master_0041'), { kind: 'audio' }); c.checkpoint('Archive');
        c.startAlarm(); c.setv('escape', 1); c.objective('Get out with the master', 'Service exit · east end of the corridor');
        c.enemy({ id: 'tech', kind: 'radio', wpn: 'none', hp: 40, at: 'T', alerted: true }); wave(c, [{ kind: 'supervisor', wpn: 'pistol', hp: 55, at: 'S' }, { kind: 'guard', wpn: 'pipe', hp: 45, at: 'X' }], 'rt'); } });
      c.obj({ id: 'alarmoff', at: off(c, 'K', 0, 0), label: 'DISABLE ALARM', optional: true, when: () => !!V.escape && c.alarm, run: (c) => { c.stopAlarm(); c.toast('Alarm silenced'); c.award('systems', 60); } });
      c.obj({ id: 'cutpower', at: 'G', label: 'CUT POWER TO THE CORRIDOR', optional: true, when: () => !!V.escape && c.power !== false, run: (c) => { c.setPower(false); c.stun(c.player.x, c.player.y, 400, 5); c.award('systems', 80); } });
      c.obj({ id: 'exit', at: 'X', label: 'SERVICE EXIT TO THE ROOF STAIR', when: () => !!V.escape, run: async (c) => { c.stopAlarm(); c.flag(F('preserved_master'), c.haveDoc('master')); await c.card('ROOFTOP', 'THE TRANSMITTER', 1500); c.go('roof'); } });
    } },
    roof: { map: roof, rain: true, dark: false, mech: { dark: .3 }, setup(c) {
      c.objective('Check the transmitter', 'The roof · storm'); c.light('A', 60); c.light('B', 80);
      c.obj({ id: 'log', at: 'A', label: 'TRANSMITTER LOG', optional: true, once: true, run: (c) => c.doc('log', 'TRANSMITTER LOG', 'Channel 04 — nightly output 00:00–00:00.\nThe log has no entry for input. Only output.', F('found_transmitter_log')) });
      c.obj({ id: 'tx', at: 'B', label: 'TRANSMITTER CONSOLE', once: true, async run(c) {
        await decision(c, F('transmitter_choice'), 'ไฟสัญญาณสีแดงยังกะพริบ เครื่องส่งยังทำงานอยู่', [{ t: 'A — ปิดเครื่องส่ง', v: 'shutdown', say: [{ who: '', text: 'เสียงคลื่นดับลงทีละชั้น จนเหลือแต่เสียงฝน' }] }, { t: 'B — ขัดจังหวะสัญญาณ', v: 'interrupt', say: [{ who: '', text: 'คุณตัดสัญญาณออกอากาศหนึ่งวินาที แล้วปล่อยกลับ' }] }, { t: 'C — ปล่อยให้ทำงานต่อ', v: 'running', say: [{ who: '', text: 'คุณถอยห่าง เสาอากาศยังส่งต่อไป' }] }]);
        c.go('apt2'); } });
    } },
    apt2: { map: aptMap().map(APTK), mech: { dark: false }, rain: false, setup(c) {
      c.objective('Compare the recordings', 'Back in the apartment'); c.light('P', 60);
      c.obj({ id: 'cmp', at: 'D', label: 'CASSETTE DECK — COMPARE', once: true, async run(c) {
        const tr = [COPY_A, COPY_B, MASTER, ...(c.haveDoc('copyA') ? [] : [])]; const r = await c.panel('lab', { title: 'COMPARE COPY A / COPY B / MASTER', tracks: tr }); c.award('analysis', r.identified.length * 40 + (r.compared ? 100 : 0));
        if (r.compared && c.haveDoc('copyA') && c.haveDoc('copyB') && c.haveDoc('master')) c.flag(F('compared_all_copies'), true);
        await c.say([{ who: 'RECORDING', text: 'I know what happens next.' }, { who: 'RECORDING', text: 'I don’t remember saying this.' }, { who: 'RECORDING', text: 'If you’re hearing this… don’t make the call.' }]); c.objective('The telephone is ringing', 'Listen until it stops'); } });
      c.obj({ id: 'copyd', at: 'R', label: 'ARCHIVE TERMINAL — 0041 COPY D', optional: true, once: true, when: () => c.haveDoc('log') && c.haveDoc('photo') && c.haveDoc('copyA') && c.haveDoc('copyB') && c.haveDoc('master'), async run(c) {
        await c.doc('copyd', '0041 — COPY D', 'SOURCE: UNKNOWN\nCREATED: UNKNOWN\nDURATION: 00:00\nSTATUS: COMPLETE', F('found_copy_d')); await c.say([{ who: '', text: 'กดเล่น… ไม่มีอะไรเกิดขึ้น ผ่านไปหลายวินาที' }, { who: 'TERMINAL', text: 'NO AUDIO REQUIRED.' }]); c.flag(F('unlocked_silent_transmission'), true); } });
      c.obj({ id: 'ring', at: 'P', label: 'LET IT RING', when: () => !!c.run.vars.o_cmp, sprite: 'phone_ring', once: true, async run(c) { await c.say([{ who: '', text: 'คุณปล่อยให้เสียงดังจนหยุดเอง' }]); await c.card('PLAYBACK COMPLETE', 'RECORDING SOURCE: UNRESOLVED', 2600); c.finish({ rows: [`VERSIONS OF 0041 ${['copyA', 'copyB', 'master'].filter((x) => c.haveDoc(x)).length}/3`] }); } });
    } }
  }
};
