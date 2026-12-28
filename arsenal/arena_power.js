/* arena_power.js — the electricity of an arena on the page: what is heard and said when a circuit goes. Rules: src/arena/grid.js. */
/* x: { touch, hush, tone, say, cam(), opt(), save() } */
export function createPower(x) {
  let t0 = null; const near = (p) => { const c = x.cam(); return 1 / (1 + Math.hypot(p[0] - c.x, p[1] - c.y, p[2] - c.z) * .11); };
  return { /* told three times at most, some seconds into the match */ begin(M) { clearTimeout(t0); const o = x.opt(); if (!M.grid || (o.gridSeen || 0) >= 3) return; t0 = setTimeout(() => { if (M.over) return; o.gridSeen = (o.gridSeen || 0) + 1; x.save(); x.say('ไฟดับได้ทั้งโซน', 'ยิงตู้ไฟฝาเหลืองที่มีไฟเขียว หรือยิงโคมทีละดวง', 4); }, 15000); },
    hear(e) { if (e.k === 'spark') { const v = near(e.p); x.hush(.12, 5200, .26 * v, 'bandpass', 2400, 2); x.tone(120, .08, .1 * v, 'sawtooth', 90); } else if (e.k === 'fuse') { const v = near(e.p); x.hush(.5, 4200, .5 * v, 'bandpass', 600, 1.1); x.tone(100, .5, .22 * v, 'sawtooth', 32); setTimeout(() => x.hush(.25, 6000, .2 * v, 'bandpass', 2600, 4), 260); } else if (e.k === 'grid') { if (e.st === 'off') { x.tone(96, .9, .07, 'sine', 40); if (e.brk) x.say('ไฟดับหนึ่งโซน', 'ไฟฉุกเฉินสีแดงติดแทน', 1.8); } else if (!e.c) x.tone(60, .5, .06, 'sine', 100); } } };
}
