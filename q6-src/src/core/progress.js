// Menu progression. The state is DERIVED from real completion data every time (never stored as a flag that a mission screen could set).
//   q6_active      : Part I not complete
//   part2_unlocked : all 15 Part I missions done AND an ending has been chosen
//   complete       : part2_unlocked AND Part II recorded complete
// Replaying never lowers the state because completion data is only ever added to.
import { Save } from './save.js';
import { MISSIONS, ENDINGS } from '../data/campaign.js';
export const STATES = ['q6_active', 'part2_unlocked', 'complete'];
export const part1Complete = (d = Save.d) => MISSIONS.every(m => d.progress.missions[m.id]?.done) && ENDINGS.some(e => e.id === d.ending);
export const part2Complete = (d = Save.d) => part1Complete(d) && !!d.part2?.done;
export const menuRank = (d = Save.d) => part2Complete(d) ? 2 : part1Complete(d) ? 1 : 0;
export const menuState = (d = Save.d) => STATES[menuRank(d)];
// Called by the (future) ending sequence. Stores the choice; never touches mission data or Part II.
export function recordEnding(id) { if (!ENDINGS.some(e => e.id === id)) return false; const d = Save.d; d.ending = id; if (!d.endings.includes(id)) d.endings.push(id); return Save.commit(); }
// Called by the (future) Part II finale. Refuses unless Part I is genuinely complete.
export function recordPart2Complete() { const d = Save.d; if (!part1Complete(d)) return false; d.part2.done = true; return Save.commit(); }
