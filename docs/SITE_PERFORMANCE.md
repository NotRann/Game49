# Speed of the site and the Gunsmith (v2.46)

**How it was measured.** Chromium without a screen on a 2-core machine, software renderer (no graphics card), phone = 844×390 touch, PC = 1440×810. "First visit" has 9 Mbit/s, 80 ms, CPU slowed four times. Only comparisons between two versions on this machine mean anything. Nothing here was measured on a real iPhone or a real graphics card.
Tools: `tools/perf/serve.mjs` (gzip server), `tools/perf/site_perf.py <url> <out.json> load idle nav match`, `arsenal/tools/gunsmith_perf.py`.

## Gunsmith
Cause of the freeze: the picture of the armory asked for two frames for each one drawn, so the work doubled every frame (one task of 168 s, 237,148 draw calls). Fixed in v2.45.1.

| | before | after |
|---|---|---|
| works running, PC / phone | frozen | 9.8 / 28 fps (software renderer) |
| draw calls a frame, cut open | – | 140 → 110 |
| at rest | 1 frame a screen refresh | 0 frames |
| choosing a group, longest task | 2,100–2,743 ms | 160–200 ms |
| script for a click: part / sight / inside / other weapon back | 35 / 64 / 84 / 23 ms | 14 / 22 / 16 / 12 ms |
| memory after 30 weapons, 6 closings | 35.3 MB | 37.7 MB (kept models), flat; nodes and listeners constant |

Inside: numbers of a build and the lists are remembered by weapon+parts+era+mode (`bench_rules.js`), inner parts that stand still are one mesh per material (`inner_view.js`), the last 6 models (3 on touch) stay (`armory_view.js`), a change inside does not build the weapon again. Three levels of picture quality, in the Gunsmith only. No part was taken out or made simpler.

## Site
| first visit | before | after |
|---|---|---|
| menu on the screen | 4.03–4.23 s | 3.53–3.74 s |
| downloaded in all | 3,243–3,287 KB | 2,713–2,745 KB |
| script of the menu's own start | 102 files before the menu | 62 before, 40 after it |

| at rest, main thread ms a second (phone / PC) | before | after |
|---|---|---|
| PLAY | 628 / 874 | 180 / 53 |
| listeners after 4 rounds of 14 places | 1,061 / 1,084 | 654 / 662 |
| nodes after 4 rounds (phone) | 15.8k | 12.4k |
| season pass, animations running | 138 | 33–37 |

Not better: total blocking time of a first visit (1.0–1.5 s before, 1.4–2.0 s after: the forty files now run while the menu is there, in short pieces, longest 185–202 ms against 212–217), rules of a match (1.24 ms a step, unchanged), opening the 3D arsenal and the quick-match lobby (1.2–3 s in the software renderer, mostly shaders), heap after four rounds (34.4 MB, +0.4 a round at the end, from 34.9).

### The change of architecture, and how to go back
`index.html` loaded 102 scripts in one line before anything could be used. The forty files of the modes (Realism data, gunsmith, Brawl rules and hubs) are now fetched in the same order right after the menu stands: `PCM.late` (`ready`, `done`). The launcher, PLAY, and the career page wait for it with the curtain up. A file in that list must not use `addEventListener('load')`: use `G49LATE(f)`. To go back, put the files of the list in `index.html` back as script tags.
The old home screen behind the headquarters is no longer painted first (`home.js`); it still comes after 6 s if the headquarters does not, and with `?home=classic`.
