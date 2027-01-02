// Which weapon of the catalogue is what: real firearms with maker, country, action and calibre, fictional names with the real design they were drawn after, and what has no counterpart. Every entry is in exactly one table.
// sh arsenal/tools/weapon_identity.sh [--doc]   checks the coverage; --doc writes WEAPON_IDENTITY.md
import fs from 'fs'; import { CAT } from '../src/catalog.js'; import { identity, count } from '../src/identity.js';
globalThis.window = globalThis.window || {}; const R = process.argv[2]; for (const f of ['opx_data.js', 'ammo_data.js', 'fiction_data.js', 'legacy_data.js', 'arsenal_100.js', 'arsenal_merge.js']) (0, eval)(fs.readFileSync(R + '/' + f, 'utf8')); const D = window.OPX_DATA, FI = D.FI || {}, CN = { ar: 'Assault rifles', br: 'Battle rifles', smg: 'Submachine guns', lmg: 'Machine guns', mk: 'Marksman rifles', sn: 'Sniper rifles', sg: 'Shotguns', hg: 'Pistols and revolvers', ln: 'Launchers', me: 'Close combat' }, CF = { h: 'high', m: 'medium', l: 'low' };
const G = { real: [], based: [], own: [], thing: [], open: [] }; for (const w of D.WP) { const id = w[2] + '|' + w[0], c = CAT[id] || {}, r = identity(w), row = { id, w, c, r }; if (FI[id] || ['mk|Crossbow', 'sn|Mjolnir ASR', 'smg|Coilgun', 'sg|Akita Akimbo'].includes(id)) G.own.push(row); else if (r) G.real.push(row); else if (c.st === 'insp') G.based.push(row); else if (w[2] === 'me') (c.st === 'orig' ? G.own : G.thing).push(row); else if (c.st === 'orig') G.own.push(row); else G.open.push(row); }
const n = Object.fromEntries(Object.entries(G).map(([k, L]) => [k, L.length])), sum = Object.values(n).reduce((a, b) => a + b, 0); console.log(JSON.stringify(n), sum, 'of', D.WP.length, '· types described:', count); if (G.open.length) console.log('not settled:', G.open.map((q) => q.id).join('; '));
const both = G.real.filter((q) => q.c.st === 'insp').map((q) => q.id); if (both.length) console.log('real here, fictional in the model list:', both.join('; '));
if (process.argv.includes('--doc')) { const e = (s) => String(s == null ? '' : s).replace(/\|/g, '\\|'), game = (w) => D.GAME && D.GAME[w[11]] || w[11] || '', t = (L, h, f) => Object.entries(CN).map(([k, N]) => { const q = L.filter((z) => z.w[2] === k); return q.length ? `\n### ${N} (${q.length})\n\n| ${h.join(' | ')} |\n|${h.map(() => '---').join('|')}|\n${q.map((z) => '| ' + f(z).map(e).join(' | ') + ' |').join('\n')}\n` : ''; }).join(''), al = (w) => (w[10] && w[10] !== w[0] ? w[10] : '');
  fs.writeFileSync(R + '/WEAPON_IDENTITY.md', `# What every weapon in the catalogue is

Made by \`sh arsenal/tools/weapon_identity.sh --doc\` from the catalogue, \`arsenal/src/identity.js\` and the model list. All ${D.WP.length} entries were checked; each is in exactly one table.

| Group | Entries |
|---|---|
| Real firearms | ${n.real} |
| Fictional names, drawn after a real design | ${n.based} |
| Fictional, nothing real claimed (${Object.keys(FI).length} of them are PCM's own) | ${n.own} |
| Everyday objects and hand tools | ${n.thing} |
| Not settled: the name could not be matched to one firearm | ${n.open} |

**Rules.** The name shown is also the internal id, so it was not changed. The alias is the name in the source game and works in search. A dash means not stated. "Sure" says how certain it is that the entry is this firearm, not how exact the game's numbers are. Maker, country, action and calibre are general knowledge about the type and were not looked up one by one; damage and other numbers of the game do not come from them.

**A wrong name that stays:** \`Rheinmetall MG5\` is a Heckler & Koch weapon. Changing it would change the id that saved loadouts use.

## Real firearms
${t(G.real, ['Weapon', 'Alias', 'Maker', 'Country', 'Works by', 'Calibre', 'Known for', 'Sure'], ({ w, r }) => [w[0], al(w), r.maker, r.country, r.action, r.cal, r.known, r.sure])}
## Fictional names, drawn after a real design
${t(G.based, ['Weapon', 'Alias', 'Drawn after', 'Sure'], ({ w, c }) => [w[0], al(w), c.real, CF[c.conf] || c.conf])}
## Fictional
${t(G.own, ['Weapon', 'Alias', 'Origin'], ({ id, w }) => [w[0], al(w), FI[id] ? "PCM's own" : 'source game'])}
## Everyday objects and hand tools

${G.thing.map((q) => q.w[0]).join(', ')}

## Not settled

${G.open.length ? G.open.map((q) => q.w[0]).join(', ') : 'None.'}
`); console.log('written'); }
process.exit(sum === D.WP.length ? 0 : 1);
