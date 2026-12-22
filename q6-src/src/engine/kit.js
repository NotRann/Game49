// Shared art legends so mission files stay small. Props: lowercase letters. Floors: punctuation.
const props = { d: { k: 'desk', s: 1 }, c: { k: 'cabinet', s: 1 }, k: { k: 'cabinet2', s: 1 }, r: { k: 'rack', s: 1 }, t: { k: 'table', s: 1 }, h: { k: 'chair', s: 0 }, u: { k: 'couch', s: 1 }, o: { k: 'counter', s: 1 }, b: { k: 'bench', s: 1 }, m: { k: 'monitors', s: 1 }, p: { k: 'plant', s: 0 }, x: { k: 'crate', s: 1 }, v: { k: 'vending', s: 1 }, z: { k: 'trash', s: 1 }, s: { k: 'shelf', s: 1 }, e: { k: 'bed', s: 1 }, f: { k: 'fridge', s: 1 }, a: { k: 'car_a', s: 1 }, w: { k: 'dumpster', s: 1 }, n: { k: 'lamp', s: 0 }, y: { k: 'tv_on', s: 1 }, q: { k: 'cooler', s: 1 }, l: { k: 'desk_lamp', s: 1 }, i: { k: 'stairs', s: 0 }, j: { k: 'poster', s: 0 }, g: { k: 'neon_sign', s: 0 } };
export const OFFICE = { legend: { '.': ['tiles_office', 'carpet'], ',': ['tiles_office', 'hall'], ':': ['tiles_office', 'marble'], ';': ['tiles_office', 'concrete'], '-': ['tiles_office', 'wood'], '=': ['tiles_office', 'raised'], '~': ['tiles_office', 'hazard'] }, props };
export const STREET = { legend: { '.': ['tiles_street', 'asphalt'], ',': ['tiles_street', 'sidewalk'], ':': ['tiles_street', 'wet_walk'], '-': ['tiles_street', 'puddle'], ';': ['tiles_street', 'cross'], '=': ['tiles_street', 'line'] }, props };
export const APTK = { legend: { '.': ['tiles_apt', 'floor'], ',': ['tiles_apt', 'floor2'], ':': ['tiles_apt', 'rug'], ';': ['tiles_apt', 'tile'] }, props };
export const doors = (o) => o;

import { G } from './ascii.js';
// The Recorder's one persistent apartment (Bible s.29): same layout everywhere; contents change only for stated reasons. Marks: S start, P phone, D deck, T tv, X door, R radio-shelf.
export const aptMap = () => G(18, 11).r(2, 2, 14, 7, ',').r(7, 5, 5, 3, ':').m({ S: [9, 8], P: [3, 6], D: [6, 3], T: [14, 3], X: [9, 9], R: [11, 3] }).s(3, 3, 'f').s(15, 7, 'e').s(13, 7, 'u');
