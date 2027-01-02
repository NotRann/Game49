/* writes ARENA_FPS_SHORTCUTS.md from the list the game itself uses. node arsenal/tools/arena_low_doc.mjs */
import fs from 'fs'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url'; const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'); globalThis.window = {}; for (const f of ['opx_data.js', 'ammo_data.js', 'fiction_data.js', 'legacy_data.js', 'arsenal_100.js', 'arsenal_merge.js']) (0, eval)(fs.readFileSync(R + '/' + f, 'utf8'));
const { MAPS, mapOf } = await import(pathToFileURL(R + '/arsenal/src/arena/maps.js').href), K = { slide: 'slide (crouch-walk also fits)', prone: 'prone only', supine: 'supine slide only' }, O = { rubble: 'broken wall, rebar and chunks', shutter: 'roller door stuck halfway', duct: 'duct frame, grille pulled off', skid: 'stands on timber, marked edge', rock: 'fallen rock', wood: 'split boards', '': 'open underside' }, { TUNE: T } = await import(pathToFileURL(R + '/arsenal/src/arena/sim.js').href), C = { slide: 0, prone: 0, supine: 0 };
let t = '', n = 0; for (const m of MAPS) { const L = mapOf(m.k).low, seen = new Map(); for (const l of L) { C[l.k]++; n++; if (!seen.has(l.t)) seen.set(l.t, []); seen.get(l.t).push(l); } t += `\n### ${m.en} (\`${m.k}\`)\n\n| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |\n|---|---|---|---|---|\n`; let i = 0; for (const [p, q] of seen) t += `| ${m.k}-${++i} | ${K[q[0].k]} | ${q.map((l) => `(${l.a.map((v) => +v.toFixed(1)).join(', ')}) → (${l.b.map((v) => +v.toFixed(1)).join(', ')})`).join('<br>')} | ${O[q[0].s]} | ${p}${q[0].one ? ' **One way only.**' : ''} |\n`; }
fs.writeFileSync(R + '/ARENA_FPS_SHORTCUTS.md', `# Movement shortcuts (Arena FPS)
Universe: \`PCM_REALISM_ARENA\`. Written by \`arsenal/tools/arena_low_doc.mjs\` from the list in \`arsenal/src/arena/low.js\` and \`maps3.js\`; do not edit by hand.

**${MAPS.length} maps, ${n} ways: ${C.slide} slide, ${C.prone} prone${C.supine ? `, ${C.supine} supine` : ''}. All of them are built and walked by the tests; none is only planned.** ${C.supine ? `Every slide and prone way works in both directions; ${MAPS.reduce((n, m) => n + mapOf(m.k).low.filter((l) => l.one).length, 0)} of the supine ways are one way only, because there is no room to run up on the other side.` : 'Every way can be used in both directions.'} The same way stands on both sides of a map (turned by 180°, mirrored on Killhouse), so neither side has an advantage.

## Rules for every map, new ones too
- At least one way for each posture. A map without them fails \`arena_low_check.mjs\`.
- Openings: slide ${1.3} m, prone ${0.85} m${C.supine ? ', supine 0.56 m' : ''}. Bodies: standing 1.8, crouched and sliding 1.15, lying 0.62${C.supine ? ', on the back 0.5' : ''}. The collision boxes decide, nothing is switched by a script.
- There is always a way round. No end lies within 2.2 m of a start.
- Risk: who crawls moves at 1.6 m/s and sees little; both ends can be watched. Counterplay: the ground in front of both ends is scuffed, the edges are broken or framed in a way that shows, and shots and grenades go through the opening just like bodies do.
${C.supine ? `- Supine slide: sprint, slide, then crouch again. Feet first on the back, at most ${T.supT} s, never quicker than the slide it came from, ${T.supRec} s to get up. Risk: no jumping, no sprint, wider hip fire and a run-up that can be heard. Who loses speed under an edge pushes himself out with the heels, so nobody is trapped. Counterplay: both ends can be watched or mined, the runner cannot turn round, and he comes out low, slow and on his back.
` : ''}- Computer players know them (\`lowPaths\`). They choose by time, so a crawl is taken only where it pays.

## Checked by program (\`node arsenal/tools/arena_low_check.mjs\`)
Blocked upright and, for a crawl, crouched · passable low both ways · nobody stuck when too slow for a slide · upright afterwards · eye never in the ceiling · a way round exists and is longer · not beside a start · a computer player gets through. For supine ways also: not passable crouched, prone or by an ordinary slide · never quicker than a slide · somebody stopped halfway gets out.

**Not checked:** play between people, real phones. There is no online play in this mode, so nothing could be tested for synchronisation; movement runs through the one rule set in \`sim.js\`.
${t}`); console.log(n, C);
