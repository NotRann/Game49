// Campaign data. 15 missions, four perspectives, four acts, four endings. Everything here is data; scenes read it.
// Act ranges follow Narrative Bible Cleanup Pass 2: I 01-04, II 05-08 (THE PATTERN), III 09-12, IV 13-15.
// Menu order = the order missions are given to the player. Chronology (true dates) is NOT shown to the player.
export const ACTS = [
  { n: 1, title: 'THE CALLS', from: 1, to: 4 },
  { n: 2, title: 'THE PATTERN', from: 5, to: 8 },
  { n: 3, title: 'THE UNCOUNTED', from: 9, to: 12 },
  { n: 4, title: 'THE LAST TRANSMISSION', from: 13, to: 15 }
];
export const PERSPECTIVES = { recorder: 'THE RECORDER', operator: 'THE PREVIOUS OPERATOR', inspector: 'THE INSPECTOR', aftermath: 'THE AFTERMATH', all: 'ALL FOUR' };
const BUILT = 8;   // missions 01–08 are playable; 09–15 are listed but have no gameplay yet (scene: null)
const M = (n, title, persp, scene = 'Level') => ({ n, id: 'm' + String(n).padStart(2, '0'), title, persp, scene: n <= BUILT ? scene : null });
export const MISSIONS = [
  M(1, 'FIRST RING', 'recorder', 'M01'), M(2, 'THE INSPECTOR', 'inspector'), M(3, 'NO VACANCY', 'operator'), M(4, 'AFTER HOURS', 'recorder'),
  M(5, 'MISSING FRAMES', 'aftermath'), M(6, 'PLAYBACK', 'recorder'), M(7, 'THE HOST', 'operator'), M(8, 'FALSE ADDRESS', 'inspector'),
  M(9, 'THE REGISTRY', 'operator'), M(10, 'DEAD AIR', 'recorder'), M(11, 'NO WITNESS', 'inspector'), M(12, 'THE FIRST LEDGER', 'operator'),
  M(13, 'THE SWITCHBOARD', 'recorder'), M(14, 'DEAD FREQUENCY', 'aftermath'), M(15, 'THE LAST RECORDING', 'all')
];
// Implemented gameplay: only entries with scene !== null. Others are listed but cannot start.
export const implemented = (m) => !!m.scene;
export const actOf = (n) => ACTS.find(a => n >= a.from && n <= a.to);
export const missionById = (id) => MISSIONS.find(m => m.id === id);
// Unlocking: the previous mission in menu order must be completed (m01 is always open).
export const isUnlocked = (m, save) => m.n === 1 || !!save.progress.missions[MISSIONS[m.n - 2].id]?.done;
// Chapter 13's real title is hidden as "???" until Chapter 13 is unlocked (spoiler rule, Cleanup Pass 2). No other chapter is hidden.
export const publicTitle = (m, save) => (m.n === 13 && !isUnlocked(m, save)) ? '???' : m.title;
export const ENDINGS = [
  { id: 'preserved_record', name: 'PRESERVED RECORD', hidden: false },
  { id: 'final_edit', name: 'FINAL EDIT', hidden: false },
  { id: 'dead_frequency', name: 'DEAD FREQUENCY', hidden: false },
  { id: 'next_line', name: 'THE NEXT LINE', hidden: true }
];
// Independent systems (never derived from one another): archive choice, Host fate, optional collectibles (tapes).
export const ARCHIVE_CHOICES = ['preserve', 'destroy', 'control'];
export const HOST_FATES = ['survived', 'died', 'missing'];
export function completeMission(save, id, result) {
  const p = save.progress.missions; const old = p[id] || {};
  p[id] = { done: true, score: result.score, rank: result.rank, best: Math.max(old.best || 0, result.score), time: result.time, collect: result.collect || old.collect || [] };
  save.updated = Date.now();
}

// ---- Merged campaign (Part I = Q6 THE DEAD FREQUENCY, Part II = THE MORNING AFTER). Part II has NO playable content yet.
export const PART2_AVAILABLE = false;
