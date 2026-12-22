// Mission 01 — FIRST RING: level data, entities and text. Maps are authored as rectangles; walls are generated automatically
// around floor cells (any empty cell touching a floor becomes a wall). Tile coordinates unless noted.
const IDX = {
  tiles_apt: { floor: 0, floor2: 1, rug: 2, tile: 3, wall_top: 4, wall_face: 5, window: 6, black: 7 },
  tiles_office: { carpet: 0, carpet2: 1, hall: 2, hall2: 3, marble: 4, concrete: 5, raised: 6, stair: 7, hazard: 8, wall_top: 9, wall_face: 10, wall_dark: 11, wood: 12, black: 13 },
  tiles_street: { asphalt: 0, line: 1, sidewalk: 2, curb: 3, brick_top: 4, brick_face: 5, win_cyan: 6, win_amber: 7, shop_door: 8, manhole: 9, puddle: 10, cross: 11, steel_top: 12, steel_face: 13, wet_walk: 14, black: 15 }
};
export const tileIndex = (set, name) => IDX[set][name];

export function buildMap(def) {
  const { w, h } = def, cells = Array.from({ length: w * h }, () => null), solid = new Uint8Array(w * h);
  const at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h) ? null : cells[y * w + x];
  for (const f of def.floors) for (let y = f.y; y < f.y + f.h; y++) for (let x = f.x; x < f.x + f.w; x++) cells[y * w + x] = { set: f.set, idx: IDX[f.set][f.t], floor: true };
  for (const d of def.doors || []) { const f = at(d.x, d.y); if (!f) cells[d.y * w + d.x] = { set: d.set || 'tiles_office', idx: IDX[d.set || 'tiles_office'][d.t || 'hall'], floor: true }; }
  const src = cells.slice();
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (src[y * w + x]) continue; let near = null;
    for (let dy = -1; dy <= 1 && !near; dy++) for (let dx = -1; dx <= 1; dx++) { const c = (x + dx < 0 || y + dy < 0 || x + dx >= w || y + dy >= h) ? null : src[(y + dy) * w + x + dx]; if (c && (!near || c.set !== 'tiles_street')) near = c; }
    if (!near) continue;
    const below = at(x, y + 1) && src[(y + 1) * w + x]; const faceDown = !!below;
    let set = near.set, name;
    if (set === 'tiles_street') name = faceDown ? 'brick_face' : 'brick_top';
    else if (below && below.set === 'tiles_street') { set = 'tiles_street'; name = 'brick_face'; }
    else name = faceDown ? 'wall_face' : 'wall_top';
    if (def.windows && faceDown && def.windows.includes(x) && set === 'tiles_apt') name = 'window';
    cells[y * w + x] = { set, idx: IDX[set][name], wall: true }; solid[y * w + x] = 1;
  }
  return { w, h, cells, solid };
}

// ---------------------------------------------------------------- APARTMENT (opening and return)
export const APT = {
  w: 20, h: 15, windows: [6, 7, 12, 13],
  floors: [{ x: 3, y: 3, w: 14, h: 9, set: 'tiles_apt', t: 'floor' }, { x: 3, y: 3, w: 5, h: 3, set: 'tiles_apt', t: 'tile' }, { x: 8, y: 7, w: 5, h: 3, set: 'tiles_apt', t: 'rug' }],
  doors: [{ x: 9, y: 12, set: 'tiles_apt', t: 'floor' }],
  // props: k = atlas frame, [tx,ty] tile top-left, s = blocks movement
  props: [
    { k: 'fridge', x: 3, y: 3, s: 1 }, { k: 'counter', x: 4, y: 3, s: 1 }, { k: 'table', x: 5, y: 6, s: 1 },
    { k: 'bed', x: 14, y: 3, s: 1 }, { k: 'couch', x: 8, y: 10, s: 1 }, { k: 'plant', x: 16, y: 10, s: 0 }, { k: 'shelf', x: 10, y: 3, s: 1 }
  ],
  start: { x: 9.5, y: 8 }, startReturn: { x: 9.5, y: 11.5 }, exit: { x: 9, y: 12 }
};
// interactables in apartment (id used by scene logic)
export const APT_OBJ = [
  { id: 'phone', k: 'phone', x: 5.4, y: 6.15, label: 'TELEPHONE' },
  { id: 'tv', k: 'tv_static', x: 7, y: 3.3, label: 'TELEVISION' },
  { id: 'deck', k: 'player_deck', x: 10.6, y: 3.2, label: 'CASSETTE PLAYER' },
  { id: 'door', k: null, x: 9.5, y: 12, label: 'FRONT DOOR' }
];

// ---------------------------------------------------------------- COMMUNICATIONS BUILDING (17 Calder Street)
const O = 'tiles_office', S = 'tiles_street';
export const OFFICE = {
  w: 58, h: 41,
  floors: [
    // street, alleys
    { x: 0, y: 35, w: 58, h: 1, set: S, t: 'sidewalk' }, { x: 0, y: 36, w: 58, h: 4, set: S, t: 'asphalt' },
    { x: 2, y: 22, w: 4, h: 13, set: S, t: 'wet_walk' }, { x: 52, y: 22, w: 4, h: 13, set: S, t: 'wet_walk' },
    // floor 1
    { x: 22, y: 28, w: 12, h: 6, set: O, t: 'marble' },
    { x: 7, y: 24, w: 44, h: 3, set: O, t: 'hall' },
    { x: 8, y: 28, w: 10, h: 6, set: O, t: 'concrete' },     // records room
    { x: 40, y: 28, w: 7, h: 6, set: O, t: 'concrete' },     // stairwell
    { x: 8, y: 17, w: 9, h: 6, set: O, t: 'carpet' }, { x: 19, y: 17, w: 9, h: 6, set: O, t: 'carpet2' }, { x: 30, y: 17, w: 9, h: 6, set: O, t: 'carpet' },
    { x: 42, y: 17, w: 8, h: 6, set: O, t: 'raised' },        // server room
    // floor 2
    { x: 7, y: 9, w: 44, h: 3, set: O, t: 'hall2' },
    { x: 8, y: 3, w: 9, h: 5, set: O, t: 'carpet2' }, { x: 19, y: 3, w: 9, h: 5, set: O, t: 'carpet' }, { x: 30, y: 3, w: 9, h: 5, set: O, t: 'wood' }, // 201 202 204
    { x: 8, y: 13, w: 10, h: 3, set: O, t: 'carpet' },      // 205 supervisor office
    { x: 40, y: 13, w: 7, h: 3, set: O, t: 'concrete' }     // landing
  ],
  doors: [
    { x: 27, y: 34, id: 'front', dir: 'h' }, { x: 28, y: 34, id: 'front2', dir: 'h' },
    { x: 6, y: 25, id: 'svcW', dir: 'v' }, { x: 51, y: 25, id: 'svcE', dir: 'v' },
    { x: 27, y: 27, id: 'lobby', dir: 'h' }, { x: 12, y: 27, id: 'records', dir: 'h' }, { x: 43, y: 27, id: 'stairs1', dir: 'h' },
    { x: 12, y: 23, id: 'offA', dir: 'h' }, { x: 23, y: 23, id: 'offB', dir: 'h' }, { x: 34, y: 23, id: 'offC', dir: 'h' }, { x: 45, y: 23, id: 'server', dir: 'h', locked: 'keycard' },
    { x: 12, y: 8, id: 'r201', dir: 'h' }, { x: 23, y: 8, id: 'r202', dir: 'h' }, { x: 34, y: 8, id: 'r204', dir: 'h', locked: 'keycard' },
    { x: 12, y: 12, id: 'r205', dir: 'h' }, { x: 43, y: 12, id: 'stairs2', dir: 'h' }
  ],
  // door cells need floor tiles beneath them
  doorFloor: 'hall',
  props: [
    // street
    { k: 'car_a', x: 10, y: 37, s: 1 }, { k: 'car_b', x: 42, y: 37, s: 1 }, { k: 'dumpster', x: 53, y: 30, s: 1 }, { k: 'trash', x: 3, y: 28, s: 0 }, { k: 'lamp', x: 7, y: 35, s: 0 },
    // lobby
    { k: 'counter', x: 25, y: 29, s: 1 }, { k: 'counter', x: 27, y: 29, s: 1 }, { k: 'plant', x: 22, y: 33, s: 0 }, { k: 'bench', x: 30, y: 33, s: 1 }, { k: 'vending', x: 33, y: 28, s: 1 },
    // records room
    { k: 'cabinet2', x: 8, y: 28, s: 1 }, { k: 'cabinet2', x: 10, y: 28, s: 1 }, { k: 'cabinet2', x: 14, y: 28, s: 1 }, { k: 'cabinet2', x: 16, y: 28, s: 1 }, { k: 'rack', x: 8, y: 31, s: 1 }, { k: 'rack', x: 16, y: 31, s: 1 }, { k: 'crate', x: 13, y: 32, s: 1 },
    // offices
    { k: 'desk', x: 9, y: 18, s: 1 }, { k: 'chair', x: 9.6, y: 19.1, s: 0 }, { k: 'cabinet', x: 15, y: 17, s: 1 }, { k: 'cabinet', x: 15, y: 21, s: 1 },
    { k: 'desk_lamp', x: 21, y: 19, s: 1 }, { k: 'desk', x: 24, y: 20, s: 1 }, { k: 'cabinet', x: 19, y: 17, s: 1 },
    { k: 'desk', x: 32, y: 18, s: 1 }, { k: 'desk', x: 35, y: 21, s: 1 }, { k: 'shelf', x: 36, y: 17, s: 1 },
    { k: 'rack', x: 42, y: 18, s: 1 }, { k: 'rack', x: 44, y: 18, s: 1 }, { k: 'rack', x: 47, y: 18, s: 1 }, { k: 'monitors', x: 45, y: 21, s: 1 },
    // floor 2
    { k: 'desk_lamp', x: 9, y: 14, s: 1 }, { k: 'cabinet', x: 15, y: 13, s: 1 }, { k: 'plant', x: 48, y: 9, s: 0 },
    { k: 'desk', x: 34, y: 4, s: 1 }, { k: 'shelf', x: 30, y: 3, s: 1 }, { k: 'chair', x: 34.5, y: 5.4, s: 0 }, { k: 'cabinet', x: 37, y: 3, s: 1 },
    { k: 'desk', x: 10, y: 4, s: 1 }, { k: 'desk', x: 21, y: 5, s: 1 },
    { k: 'stairs', x: 42, y: 14, s: 0 }, { k: 'stairs', x: 42, y: 30, s: 0 }
  ],
  windowsTop: [], streetStart: { x: 27.5, y: 37.5 },
  rooms: { room204: { x: 30, y: 3, w: 9, h: 5 }, westAlley: { x: 2, y: 24, w: 4, h: 3 }, building: { x: 7, y: 3, w: 44, h: 31 } },
  landing: { f1: { x: 43.5, y: 31 }, f2: { x: 43.5, y: 14.5 } },
  // enemies: kind (sprite look), wpn (none|pipe|pistol), hp, route = patrol points (tile coords), face = initial angle (rad)
  enemies: [
    { id: 'e_lobby1', kind: 'guard', wpn: 'pistol', hp: 45, route: [[24.5, 31], [31, 31], [31, 33], [24.5, 33]] },
    { id: 'e_lobby2', kind: 'guard', wpn: 'none', hp: 40, route: [[26, 30.5], [29, 30.5]], wait: 2.5 },
    { id: 'e_hall1', kind: 'guard', wpn: 'pistol', hp: 45, route: [[9, 25.5], [26, 25.5], [48, 25.5], [26, 25.5]] },
    { id: 'e_records', kind: 'custodian', wpn: 'pipe', hp: 35, route: [[10, 31], [15, 31.5], [15, 33], [10, 33]] },
    { id: 'e_hall2', kind: 'guard', wpn: 'pistol', hp: 45, route: [[9, 10.5], [28, 10.5], [48, 10.5], [28, 10.5]] },
    { id: 'e_super', kind: 'supervisor', wpn: 'pistol', hp: 50, route: [[12, 14.5]], face: 0, scan: true, drop: 'keycard' }
  ],
  reinforce: [{ id: 'r1', kind: 'guard', wpn: 'pistol', hp: 45, at: [43.5, 14.5], tgt: 'f2' }, { id: 'r2', kind: 'guard', wpn: 'pistol', hp: 45, at: [27.5, 31], tgt: 'f1' }],
  // pickups / evidence: kind pick(item) or evid(evidence id)
  items: [
    { id: 'pipe', k: 'pipe', x: 9.5, y: 33, type: 'weapon', label: 'STEEL PIPE' },
    { id: 'pistol', k: 'pistol', x: 36.5, y: 20, type: 'weapon', label: 'PISTOL' },
    { id: 'ammo1', k: 'ammo', x: 9, y: 30, type: 'ammo', n: 6, label: 'AMMO' },
    { id: 'ammo2', k: 'ammo', x: 48.5, y: 25.5, type: 'ammo', n: 6, label: 'AMMO' },
    { id: 'ammo3', k: 'ammo', x: 44, y: 19.5, type: 'ammo', n: 6, label: 'AMMO' },
    { id: 'med1', k: 'medkit', x: 10.5, y: 21.5, type: 'heal', n: 40, label: 'MEDKIT' },
    { id: 'med2', k: 'medkit', x: 46, y: 5, type: 'heal', n: 40, label: 'MEDKIT' },
    { id: 'keycard', k: 'keycard', x: 22.5, y: 20.5, type: 'key', label: 'KEYCARD' },
    { id: 'newspaper', k: 'newspaper', x: 36.5, y: 18.5, type: 'evid', flag: 'q6_m01_found_newspaper', label: 'NEWSPAPER CLIPPING' },
    { id: 'photo', k: 'photo', x: 10.4, y: 18.8, type: 'evid', flag: 'q6_m01_found_photo', label: 'GROUP PHOTOGRAPH' },
    { id: 'note', k: 'note', x: 31.5, y: 4.2, type: 'evid', flag: 'q6_m01_found_phone_note', label: 'NOTE' },
    { id: 'hidden', k: 'cassette', x: 16.2, y: 30.5, type: 'evid', flag: 'q6_m01_found_hidden_recording', label: 'HIDDEN RECORDING', hidden: true },
    { id: 'tape', k: 'cassette_glow', x: 34.6, y: 4.4, type: 'tape', label: 'CASSETTE 0041' }
  ]
};

// ---------------------------------------------------------------- TEXT (character dialogue Thai; UI/documents English)
export const T = {
  call: [
    { who: 'THE CALLER', text: 'ได้ยินไหม' },
    { who: 'THE CALLER', text: 'ฟังให้ดี ผมจะพูดครั้งเดียว' },
    { who: 'THE CALLER', text: 'ตึกสื่อสาร เลขที่ 17 ถนนแคลเดอร์ ชั้นสอง ห้อง 204' },
    { who: 'THE CALLER', text: 'บนโต๊ะมีเทปสีขาว ติดเลข 0041 เอามาเฉพาะเทป ไม่ต้องเอาอย่างอื่น' },
    { who: 'THE CALLER', text: 'ออกทางประตูบริการฝั่งตะวันตก แล้วกลับมาที่นี่' }
  ],
  ask: [{ t: 'ใครพูดอยู่', r: 'ตอนนี้ยังไม่ต้องรู้' }, { t: 'ทำไมต้องเป็นผม', r: 'เพราะคุณยังรับสาย' }, { t: 'ได้', r: null }],
  callEnd: { who: 'THE CALLER', text: 'ไปได้แล้ว' },
  tv: 'จอโทรทัศน์มีแต่คลื่นสัญญาณ เสียงซ่ากลบเสียงฝนข้างนอก',
  deckLocked: 'เครื่องเล่นเทปว่างเปล่า ยังไม่มีอะไรให้เล่น',
  doorLocked: 'ยังไม่ควรออกไปตอนนี้ — โทรศัพท์ยังไม่ดัง',
  tapeLines: [
    { who: 'RECORDING', text: '…ฮัลโหล… ได้ยินผมไหม…' },
    { who: 'RECORDING', text: '…สายมันเงียบไปหมดแล้ว… ผมคิดว่าผมเป็นคนสุดท้ายที่โทรเข้ามา…' },
    { who: 'RECORDING', text: '[เสียงตัดเทป]' },
    { who: 'A WOMAN', text: 'ถ้าคุณได้ยินเทปนี้ อย่ารับสายถัดไป' }
  ],
  ringAgain: 'โทรศัพท์ดังขึ้นอีกครั้ง — สองยาว หนึ่งสั้น',
  answered: [{ who: '', text: '(ปลายสายเงียบ… ได้ยินเพียงเสียงคลื่นสัญญาณ แล้วสายก็ตัดไป)' }],
  ignored: [{ who: '', text: '(เสียงกริ่งดังต่อไปจนหยุดไปเอง)' }],
  docs: {
    newspaper: { title: 'NEWSPAPER CLIPPING', body: 'MOTEL FIRE IN CALDER DISTRICT<br>One employee still unaccounted for.' },
    photo: { title: 'GROUP PHOTOGRAPH', body: 'Staff, Calder office.<br>Thirteen faces. Twelve names written underneath.' },
    note: { title: 'NOTE — ROOM 204', body: '4B / 17 Calder St.<br>call back after midnight' },
    hidden: { title: 'HIDDEN RECORDING', body: 'Intake memo, the third of March.<br>"Entries are final once signed. Do not re-open an entry."' }
  },
  bark: { suspect: ['ใครอยู่ตรงนั้น?', 'ได้ยินอะไรไหม…', 'อะไรน่ะ'], alert: ['เห็นแล้ว!', 'หยุดนะ!', 'มีคนบุก!'], search: ['ไปไหนแล้ว…', 'ต้องอยู่แถวนี้'], hurt: ['อั๊ก!'] }
};
