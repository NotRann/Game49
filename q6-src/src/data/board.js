// Investigation board data. EVERYTHING here is either (a) layout, or (b) a fact already established by an approved chapter spec / Bible section.
// A connection is only DRAWN when both of its missions are completed in the save. No connection is authored unless an approved source supports it.
// kinds: confirmed (supported by approved specs) · suspected (a hypothesis the player may hold; NOT canon) · unresolved (a shared element whose meaning is not established).
// No suspected connection is authored right now: no approved source supports one, and the board never invents relationships.
import { T } from './m01.js';
export const BOARD = { w: 1760, h: 1000, cols: [60, 480, 900, 1320], y0: 110, step: 225, card: { w: 210, h: 150 } };
// physical form of each mission's evidence item (visual only)
export const FORM = { m01: 'record', m02: 'report', m03: 'photo', m04: 'photo', m05: 'photo', m06: 'cassette', m07: 'personnel', m08: 'report', m09: 'registry', m10: 'sheet', m11: 'report', m12: 'ledger', m13: 'sheet', m14: 'folder', m15: 'damaged' };
export const FORM_LABEL = { record: 'TELEPHONE RECORD', report: 'INVESTIGATION REPORT', photo: 'INCIDENT PHOTOGRAPH', cassette: 'CASSETTE RECORDING', personnel: 'PERSONNEL RECORD', registry: 'REGISTRY DOCUMENT', sheet: 'TRANSMISSION SHEET', ledger: 'LEDGER PAGE', folder: 'EVIDENCE FOLDER', damaged: 'DAMAGED RECORDING' };
// Briefs are shown only for missions that are unlocked. Only Mission 01 has a written briefing; others say so honestly.
export const BRIEF = { m01: 'A telephone rings. Recover cassette 0041 from Room 204, 17 Calder Street, and leave by the service door.' };
export const NOBRIEF = 'No briefing on file.';
// Evidence that appears on the board after it is found in play. Source of truth = save flags.
export const EVIDENCE = [
  { id: 'newspaper', mission: 'm01', flag: 'q6_m01_found_newspaper', form: 'clipping', title: 'NEWSPAPER CLIPPING', body: T.docs.newspaper.body },
  { id: 'photo', mission: 'm01', flag: 'q6_m01_found_photo', form: 'photo', title: 'GROUP PHOTOGRAPH', body: T.docs.photo.body },
  { id: 'note', mission: 'm01', flag: 'q6_m01_found_phone_note', form: 'note', title: 'NOTE — ROOM 204', body: T.docs.note.body },
  { id: 'hidden', mission: 'm01', flag: 'q6_m01_found_hidden_recording', form: 'tape', title: 'HIDDEN RECORDING', body: T.docs.hidden.body },
  { id: 'tape0041', mission: 'm01', flag: 'q6_m01_collected_tape_0041', form: 'tape', title: 'CASSETTE 0041', body: 'White cassette, number written by hand.<br>Recovered from Room 204.' }
];
// Connections between missions. basis = what the approved sources actually establish. Wording avoids chronology and future reveals.
export const CONNECTIONS = [
  { id: 'c01-02', a: 'm01', b: 'm02', kind: 'confirmed', tag: 'LOCATION', basis: 'Both missions take place in the building at 17 Calder Street.' },
  { id: 'c02-08', a: 'm02', b: 'm08', kind: 'confirmed', tag: 'EVIDENCE', basis: 'A case file opened in the first is the file checked in the second.' },
  { id: 'c03-04', a: 'm03', b: 'm04', kind: 'confirmed', tag: 'CHARACTER', basis: 'The same man: the Host.' },
  { id: 'c03-07', a: 'm03', b: 'm07', kind: 'confirmed', tag: 'CHARACTER', basis: 'The same man, seen at different times: the Host.' },
  { id: 'c04-05', a: 'm04', b: 'm05', kind: 'confirmed', tag: 'LOCATION', basis: 'Both missions take place at the Vesper Club.' },
  { id: 'c04-07', a: 'm04', b: 'm07', kind: 'confirmed', tag: 'LOCATION', basis: 'Both missions take place at the Vesper Club.' },
  { id: 'c01-06', a: 'm01', b: 'm06', kind: 'confirmed', tag: 'RECORDING', basis: 'Copies of cassette 0041 appear in both.' },
  { id: 'c04-06', a: 'm04', b: 'm06', kind: 'confirmed', tag: 'RECORDING', basis: 'Copies of cassette 0041 appear in both.' },
  { id: 'c06-10', a: 'm06', b: 'm10', kind: 'confirmed', tag: 'LOCATION', basis: 'Both missions take place at the Wavelength broadcasting station.' },
  { id: 'c07-09', a: 'm07', b: 'm09', kind: 'confirmed', tag: 'CHARACTER', basis: 'The Host appears in records examined in the second.' },
  { id: 'c13-14', a: 'm13', b: 'm14', kind: 'confirmed', tag: 'EVENT', basis: 'Same building, same night.' },
  { id: 'u04-08', a: 'm04', b: 'm08', kind: 'unresolved', tag: 'REFERENCE', basis: 'A reference number appears on records in both. What it refers to has not been established.' }
];
export const KIND_LABEL = { confirmed: 'CONFIRMED', suspected: 'SUSPECTED — NOT ESTABLISHED', unresolved: 'UNRESOLVED' };
