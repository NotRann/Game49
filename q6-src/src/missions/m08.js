// MISSION 08 — FALSE ADDRESS (Perspective C, the Inspector). Case 17-C, 10:26 PM, heavy rain. Mechanics: document inspection, ADDRESS RECONSTRUCTION (facts / inference / unknown),
// tenant interview, street surveillance with the camera, the basement registry, a dark escape from one or two intruders, and a case board.
// Never confirms that all records are the same person; never explains the photograph dated tomorrow.
import { hub, room, evidence, decision, phoneOpen, wave, off, allDown } from '../engine/beats.js';
import { OFFICE, STREET } from '../engine/kit.js';
const F = (n) => `q6_ch08_${n}`;
const AN = hub({ top: ['.', ':', ';', '.'], bottom: ['.', '.', ';', ';'], locks: { 6: { key: 'kutil', msg: 'Utility room — maintenance only' } }, props: [[24, 5, 'k'], [25, 5, 'k']] });
const BS = hub({ top: [';', ';', ';', ';'], bottom: [';', ';', ';', ';'], corridor: ';', props: [[14, 4, 'r'], [24, 4, 'r']] });
const desk = room(20, 11, '-', { P: [5, 5], D: [10, 4], X: [14, 8], E: [15, 4] }).map(OFFICE);
const street = room(40, 13, ',', { S: [3, 6], A: [10, 6], B: [20, 3], C: [30, 6], D: [36, 9], T: [22, 9], X: [5, 9] }).map(STREET);
export default {
  id: 'm08', n: 8, title: 'FALSE ADDRESS', persp: 'inspector', start: 'desk', music: 'amb_rain', rain: true,
  botOrder: { desk: ['file', 'phone', 'door'], annex: ['map', 'tenform', 'dupl', 'micro', 'reco', 'ukey'], street: ['dir', 'tenant', 's1', 's2', 's3', 'booth'], base: ['reg', 'xref', 'phone', 'print', 'lift', 'exit'], desk2: ['board', 'report', 'env'] },
  mech: { combat: 'limited', pistol: 0, dark: .8, flashR: 120, stealth: true, observe: true },
  stages: {
    desk: { map: desk, rain: false, mech: { dark: false }, setup(c) {
      c.objective('Open the case file', 'Case 17-C — Address verification'); c.light('D', 70);
      c.obj({ id: 'file', at: 'D', label: 'CASE FILE 17-C', once: true, run: (c) => c.doc('f17c', 'CASE 17-C — ADDRESS VERIFICATION', 'Vesper delivery receipt · Meridian Motel maintenance report · Wavelength equipment invoice · Residential tenancy record.\nNo two records agree on a street.', null) });
      phoneOpen(c, 'P', [{ who: 'DISPATCH', text: 'Inspector, we’ve got another address discrepancy.' }, { who: 'INSPECTOR', text: 'Where?' }, { who: 'DISPATCH', text: '17 Calder Street.' }, { who: 'INSPECTOR', text: 'That’s the communications office.' }, { who: 'DISPATCH', text: 'Not according to this report.' }, { who: 'INSPECTOR', text: 'There is no apartment 4B.' }], (c) => c.objective('VERIFY THE ADDRESS', 'The Municipal Records Annex'));
      c.obj({ id: 'door', at: 'X', label: 'LEAVE FOR THE ANNEX', when: () => !!c.run.vars.o_phone && !!c.run.vars.o_file, run: async (c) => { await c.card('MUNICIPAL RECORDS ANNEX', '10:26 PM · heavy rain', 1700); c.go('annex'); } });
    } },
    annex: { map: AN.g.map(OFFICE, { doors: AN.DOORS }), dim: .25, setup(c) {
      const V = c.run.vars; c.objective('Inspect the records', 'Property · tenancy · microfilm'); if (!c.retry) c.checkpoint('Annex'); for (const m of ['A', 'B', 'C', 'D', 'E', 'F']) c.light(m, 70);
      evidence(c, F, [
        ['map', 'C', 'PROPERTY MAP', 'PROPERTY MAP — ALTERED', 'Block 17. The lot labelled 17 CALDER ST has been overwritten in a second ink. Under UV the original label reads: 04-17-21.', 'found_property_map'],
        ['tenform', (c) => off(c, 'D', 0, 0), 'TENANCY FORM', 'BLANK TENANCY FORM', 'A tenancy form for Apartment 4B. Every field is blank except the telephone number, handwritten.', 'found_blank_tenancy'],
        ['dupl', (c) => off(c, 'D', 2, 1), 'DELIVERY RECEIPT', 'DUPLICATE DELIVERY RECEIPT', 'A second copy of the Vesper receipt. Reference 04-17-21 — in a different handwriting.', 'found_duplicate_receipt'],
        ['micro', 'B', 'MICROFILM READER', 'MICROFILM DISCREPANCY', 'Reel 17: the film shows 17 Calder Street as a vacant lot in a year when the building register lists it occupied.', 'found_microfilm_discrepancy']]);
      c.obj({ id: 'reco', at: off(c, 'C', 2, 1), label: 'ADDRESS RECONSTRUCTION', when: () => c.run.docs.length >= 5, once: true, async run(c) {
        const r = await c.panel('reconstruct', { mode: 'inspector', title: 'ADDRESS RECONSTRUCTION', intro: 'Physical addresses and internal identifiers are different things. Do not confirm what the records cannot.', slots: [
          { id: 'n1', q: '17 Calder Street — communications office / Apartment 4B', opts: [{ id: 'a', t: 'Same physical location', kind: 'inference', needs: ['map'] }, { id: 'b', t: 'Reused address identifier', kind: 'inference', needs: ['map', 'dupl'] }] },
          { id: 'n2', q: '04-17-21', opts: [{ id: 'a', t: 'An internal reference, not a street address', kind: 'fact', needs: ['map', 'dupl'] }, { id: 'b', t: 'A street address nobody has found', kind: 'inference', needs: ['micro'] }] },
          { id: 'n3', q: 'The people behind the records', opts: [{ id: 'a', t: 'The same individual', kind: 'inference', needs: ['tenform', 'dupl', 'micro'] }] }] });
        c.flag(F('reconstruction_conclusion'), r.answers.n2 || 'unresolved'); V.recoDone = 1; c.award('reconstruction', r.supported * 90); c.item({ id: 'kutil', type: 'key', key: 'kutil', k: 'key', at: off(c, 'C', 0, 1), label: 'UTILITY KEY' }); c.objective('The address is the next stop', 'Apartment building · 17 Calder Street'); } });
      c.obj({ id: 'ukey', at: 'X', label: 'LEAVE FOR THE APARTMENT BLOCK', when: () => !!V.recoDone, run: async (c) => { await c.card('17 CALDER STREET', 'APARTMENT BUILDING', 1500); c.go('street'); } });
    } },
    street: { map: street, rain: true, mech: { dark: .5 }, setup(c) {
      const V = c.run.vars; c.objective('Verify Apartment 4B', 'Check the directory · speak to the tenant'); c.light('A', 80); c.light('B', 70); c.light('C', 80); c.light('T', 60);
      c.obj({ id: 'dir', at: 'A', label: 'BUILDING DIRECTORY', optional: true, once: true, run: (c) => c.doc('dir', 'BUILDING DIRECTORY', 'Units 1–3 listed. 4B is not on the plate — the engraved line is fresh.', null) });
      c.npc({ id: 'tenant', at: 'B', kind: 'civ', tint: 0x9a8fb4, label: 'SPEAK TO THE TENANT', talk: async (c) => {
        if (V.tent) return; V.tent = 1; const r = await c.panel('interview', { who: 'TENANT — APARTMENT 4B', trust: 2, open: [{ text: 'ฉัน… ฉันไม่ได้ทำอะไรผิดนะ' }], topics: [
          { id: 'names', q: 'Three documents, three names.', trust: 0, lines: [{ text: 'พวกนั้นไม่ใช่ชื่อฉันทั้งหมด… ฉันแค่รับจดหมายแทน' }] },
          { id: 'phone', q: 'The same phone number is on all three.', trust: 1, lines: [{ text: 'เบอร์นั้นไม่ใช่ของฉัน แต่มันดังทุกคืน' }] },
          { id: 'visitors', q: 'Who has visited recently?', trust: 1, lines: [{ text: 'คนถือแฟ้ม เขาไม่เคยเข้ามา เขายืนดูตึก' }] }],
          present: { dupl: { trust: 1, contradiction: true, lines: [{ text: 'ใบนี้… ลายมือแบบนี้ ฉันเคยเห็นบนซองจดหมายที่ไม่มีที่อยู่' }] } } }); c.flag(F('interviewed_tenant'), true); c.flag(F('tenant_trust'), r.trustLevel || 'low'); c.flag(F('found_tenant_identity_03'), r.asked?.includes?.('names')); c.award('interview', r.trust * 30); } });
      const obsDef = [['s1', 'C', 'PHOTOGRAPH THE DELIVERY VAN', 'Delivery van, plate partially visible. Carries a document marked: APT 4B.', 'found_surveillance_photo'], ['s2', 'T', 'PHOTOGRAPH THE DIRECTORY CHANGE', 'The directory was changed between two exposures ten minutes apart.', null], ['s3', 'D', 'PHOTOGRAPH THE FOLDER CARRIER', 'A person leaves the building carrying a folder. The tab shows your case number: 17-C.', null]];
      for (const [id, at, label, body, flag] of obsDef) c.obj({ id, at, label, optional: false, once: true, async run(c) { c.cameras.main.flash(90, 255, 255, 255); await c.doc(id, 'SURVEILLANCE PHOTOGRAPH', body, flag ? F(flag) : null); c.award('surveillance', 70); if (['s1', 's2', 's3'].every((k) => c.run.vars['o_' + k] || k === id)) { c.flag(F('surveillance_complete'), true); c.objective('Follow the folder carrier', 'The telephone booth'); } } });
      c.obj({ id: 'booth', at: 'X', label: 'TELEPHONE BOOTH', when: () => !!V.o_s3, once: true, async run(c) { const ok = c.run.alerts === 0; await c.doc('booth', 'PHONE BOOTH NOTE', ok ? 'YOU HAVE THE RIGHT CASE.' : 'YOU HAVE THE WRONG ADDRESS.', F('found_phone_booth_note')); await c.card('BASEMENT', 'ADDRESS REGISTRY', 1400); c.go('base'); } });
    } },
    base: { map: BS.g.map(OFFICE, { doors: BS.DOORS }), dim: .6, mech: { dark: .85 }, setup(c) {
      const V = c.run.vars; c.objective('Reach the registry', 'Basement archive'); if (!c.retry) c.checkpoint('Basement'); for (const m of ['A', 'B', 'E', 'F']) c.light(m, 50);
      c.item({ id: 'bt', type: 'weapon', wpn: 'pipe', k: 'pipe', at: off(c, 'S', 0, 0), label: 'STEEL PIPE' });
      c.obj({ id: 'reg', at: 'E', label: 'ADDRESS REGISTRY', once: true, async run(c) { c.flag(F('archive_accessed'), true); await c.doc('reg', 'ADDRESS REGISTRY', '04-17-21 — Meridian Motel guest record\n04-17-21 — Vesper Club delivery record\n04-17-21 — Wavelength Station equipment record\n04-17-21 — 17 Calder Street property record\n\nIt is an internal reference number, not a street address.', null); } });
      c.obj({ id: 'xref', at: 'F', label: 'RESTRICTED CROSS-REFERENCE TERMINAL', when: () => !!V.o_reg, once: true, async run(c) { c.cameras.main.flash(90, 255, 255, 255); await c.doc('xref1', 'PERSONNEL CROSS-REFERENCE', 'STATUS: ACTIVE\nADDRESS: UNRESOLVED\nNAME: [BLANK]', F('found_personnel_crossref')); await c.doc('xref2', 'PERSONNEL CROSS-REFERENCE (REPRINT)', 'STATUS: NOT FOUND\n(The terminal printed this after you photographed the first. You cannot tell which is original.)', null); c.setPower(false); c.startAlarm(true); V.dark = 1;
        wave(c, [{ kind: 'guard', wpn: 'pipe', hp: 50, at: 'S' }, { kind: 'guard', wpn: 'pipe', hp: 50, at: 'T' }], 'in'); c.objective('Power lost', 'Answer the phone — or find a way out'); c.checkpoint('Registry'); } });
      c.obj({ id: 'phone', at: 'M', label: 'RINGING TELEPHONE', when: () => !!V.dark, once: true, sprite: 'phone_ring', optional: true, async run(c) { const i = await c.ask(['รับสาย', 'ปล่อยให้เงียบ']); c.flag(F('answered_basement_phone'), i === 0); if (i === 0) await c.say([{ who: 'UNKNOWN', text: 'You shouldn’t be looking at addresses.' }, { who: 'INSPECTOR', text: 'Who is this?' }, { who: 'UNKNOWN', text: 'You’re looking for people.' }, { who: 'INSPECTOR', text: 'Then give me a name.' }, { who: 'UNKNOWN', text: 'Names are the problem.' }, { who: 'INSPECTOR', text: 'What do you want?' }, { who: 'UNKNOWN', text: 'Stop writing them down.' }]); } });
      c.obj({ id: 'print', at: 'N', label: 'PRINTER', when: () => !!V.dark, once: true, optional: true, run: (c) => c.doc('hist', 'INSPECTOR — ADDRESS HISTORY', 'Current office.\nThe apartment building.\n[BLANK]', F('found_inspector_history')) });
      for (const [id, at] of [['h1', 'I'], ['h2', 'K']]) c.obj({ id, at, label: 'HIDE', optional: true, r: 18, when: () => !!V.dark, run: (c) => c.hide(id) });
      c.obj({ id: 'lift', at: 'O', label: 'SERVICE ELEVATOR (B1 · G · 1 · 2 · 3)', optional: true, once: true, async run(c) { if (!(c.haveDoc('map') && c.haveDoc('micro') && c.haveDoc('xref1'))) { await c.say([{ who: '', text: 'ปุ่มมีแค่ B1, G, 1, 2, 3 — บันทึกบำรุงรักษาจอดชั้นที่ไม่มีปุ่มซ้ำ ๆ แต่คุณยังไม่มีหลักฐานพอ' }]); c.zones; return; }
        await c.say([{ who: '', text: 'บันทึกระบุว่าลิฟต์หยุดที่ชั้น 4 หลายครั้ง คุณกดค้าง… ประตูเปิดสู่ทางเดินมืด' }]); await c.doc('lvl4', 'THE UNLISTED FLOOR', 'A directory with four names, each scratched out. You photograph it. (Later, the photograph is blank.)', F('found_unlisted_floor')); c.flag(F('unlocked_level_four'), true); } });
      c.obj({ id: 'exit', at: 'X', label: 'ESCAPE THROUGH THE STAIRWELL', when: () => !!V.o_xref, run: async (c) => { c.stopAlarm(); c.setPower(true); c.flag(F('preserved_evidence'), c.run.deaths === 0); await c.card('INSPECTOR’S OFFICE', 'LATER', 1400); c.go('desk2'); } });
    } },
    desk2: { map: desk, rain: false, mech: { dark: false }, setup(c) {
      c.objective('Close the case', 'The case board'); c.light('D', 70);
      c.obj({ id: 'board', at: 'D', label: 'CASE BOARD', once: true, async run(c) { const i = await decision(c, F('board_conclusion'), 'บนกระดาน คุณวางข้อสรุปได้ แต่ไม่จำเป็นต้องเลือก', [{ t: 'A — REUSED IDENTIFIERS', v: 'reused_identifiers' }, { t: 'B — RELOCATED IDENTITIES', v: 'relocated_identities' }, { t: 'C — UNRELATED RECORDS', v: 'unrelated' }, { t: 'ยังไม่สรุป', v: 'unresolved' }]); c.award('deduction', c.run.docs.length * 15); } });
      c.obj({ id: 'report', at: 'E', label: 'WRITE THE REPORT', when: () => !!c.run.vars.o_board, once: true, async run(c) { await c.doc('rep', 'INSPECTOR’S REPORT', 'Multiple records contain a shared internal reference number. The physical addresses are inconsistent. The identities associated with these records remain unverified.', F('report_complete')); await c.say([{ who: 'COLLEAGUE', text: 'What do you have?' }, { who: 'INSPECTOR', text: 'A number.' }, { who: 'COLLEAGUE', text: 'That’s not much.' }, { who: 'INSPECTOR', text: 'It’s more than I had yesterday.' }]); } });
      c.obj({ id: 'env', at: 'X', label: 'ENVELOPE UNDER THE DOOR', when: () => !!c.run.vars.o_report, once: true, async run(c) { await c.doc('tmr', 'PHOTOGRAPH — OUTSIDE THE ANNEX', 'A photograph of you outside the municipal annex. The date stamp is tomorrow’s.\nOn the back: 17 CALDER STREET — ROOM 204 / YOU HAVE ALREADY BEEN THERE.', F('found_tomorrow_photo')); await c.card('FALSE ADDRESS', 'ONE NUMBER · MANY ADDRESSES', 2400); c.flag(F('completed'), true); c.finish({ rows: [`RECORDS ${c.run.docs.length}`, `PHOTOGRAPHS ${['s1', 's2', 's3'].filter((k) => c.run.vars['o_' + k]).length}/3`] }); } });
    } }
  }
};
