// Build-time spoiler guard: player-facing text for Ch01-12 must not contain "switchboard" or "exchange" (Cleanup Pass 2).
// Scans the mission text/data files. Internal identifiers (flags, comments) are allowed to say it only if listed in ALLOW.
import fs from 'node:fs';
const files = ['src/data/m01.js', 'src/scenes/M01.js', 'src/scenes/Missions.js', 'src/ui/hud.js', 'src/core/dialogue.js', 'src/ui/board.js', 'src/data/board.js'];
const bad = []; 
for (const f of files) fs.readFileSync(f, 'utf8').split('\n').forEach((l, i) => { if (/switchboard|exchange/i.test(l.replace(/\/\/.*$/, ''))) bad.push(`${f}:${i + 1}: ${l.trim().slice(0, 100)}`); });
// campaign.js holds the Ch13 title as data; it must only be shown through publicTitle().
const c = fs.readFileSync('src/data/campaign.js', 'utf8'); if (!/publicTitle/.test(c)) bad.push('campaign.js: publicTitle() missing');
if (bad.length) { console.error('SPOILER GUARD FAILED\n' + bad.join('\n')); process.exit(1); }
console.log('spoiler guard ok (' + files.length + ' files)');
