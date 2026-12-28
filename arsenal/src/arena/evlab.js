/* evlab.js — a bare yard for whoever works on events: every kind of event is allowed here, so that each can be tried and tested. It is no map of the game: it stands in no list, has no picture, and only mapOf('evlab') finds it. */
export const EVLAB = { k: 'evlab', n: 'ลานทดสอบเหตุการณ์', en: 'EVENT YARD', d: '', size: [60, 48], theme: 'port', wall: 6, kind: '', dev: 1, f: (k) => {
  k.half((a, r) => { a(-18, -10, 12, 8, 3, 0, 'a'); r(-18, -3.5, 3, 5, 3, 3, 0, 'b'); a(-6, 14, 8, 3, 1.2, 0, 'c'); a(-24, 12, 3, 6, 2.6, 0, 'r'); a(-9, -18, 3, 3, 1.3, 0, 'c'); });
  k.add(-12, 0, .3, 9, 3, 0, 'w'); k.piece({ k: 'door', x: 10, z: 0, w: 1.4, d: .12, h: 2.2, hinge: 1 }); k.add(8.55, 0, 1.5, .3, 2.6, 0, 'w'); k.add(11.45, 0, 1.5, .3, 2.6, 0, 'w');
  for (const z of [-16, -8, 0, 8, 16]) k.spawn(-27.5, z, 0); k.point(0, 0, 5); k.point(-18, 10, 4); k.point(18, -10, 4); },
  front: 0, events: { weather: 1, temporal: 1, architecture: 1, head: 'EVENT YARD', grace: 12, every: [14, 22], max: 2, wind: .4, any: 0,
    pool: [{ id: 'rain' }, { id: 'fog' }, { id: 'storm' }, { id: 'power' }, { id: 'surge' }, { id: 'slow' }, { id: 'hold' }, { id: 'shift' }],
    /* x, z, radius, floor, height */ zones: [[10, 1, 5, 0, 4], [-8, 6, 4.5, 0, 4]], /* x0, x1, z0, z1, floor, how deep at its highest */ flood: [[-30, 30, 17, 24, 0, .55]],
    sets: { bridge: { voice: 'bridge', parts: [{ x: 0, z: -10, w: 10, d: 3, h: .4, y: 2.6, m: 'g', turn: 1 }] }, lift: { voice: 'lift', parts: [{ x: 4, z: 6, w: 3.4, d: 3.4, h: .3, y: 0, m: 'b', to: [0, 2.7, 0] }] }, gate: { voice: 'wall', parts: [{ x: -9, z: -6.4, w: .4, d: 3.4, h: 2.8, y: -2.84, m: 'g', carry: 0, to: [0, 2.84, 0] }, { x: 9, z: 6.4, w: .4, d: 3.4, h: 2.8, y: 0, m: 'g', carry: 0, to: [0, -2.84, 0] }] } } } };
