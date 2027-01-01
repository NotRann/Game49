# Audit before the performance project (v2.54, 2 Jan 2027)

Measured, not assumed. Test machine: 2 cores, no graphics card (software renderer). Frame rates from it say nothing about a real card. "Slow phone" = 844 x 390, 9 Mbit/s, 80 ms, processor slowed four times.

## Architecture now

GitHub Pages serves the repository as it is. There is no site build; only the 3D part is bundled (`arsenal/src` → `arsenal/viewer.min.js`, esbuild) and the match server (`online/match`).

| layer | where | how it starts |
|---|---|---|
| core: characters, old pages, Brawl fight engine | `js/core.js` (802 KB), 60 more classic scripts, inline scripts in `index.html` | in order, before the menu |
| menu and hand-over between experiences | `frontend/pcm_hq.js`, `pcm_launcher.js`, `pcm_services.js` | before the menu |
| Brawl, Realism data, Gunsmith data, Story, more games | 48 files in the list `PCM.late` | always, right after the menu |
| Arena FPS, Gunsmith 3D, lobby | `arsenal/arena.js`, `arsenal/viewer.min.js` (three.js inside) | only when opened |
| Campaign Q6, older Realism | pages of their own (`q6/`, `realism.html`) | only when opened |
| online | `online/*.js`, Firebase from Google, match server on Cloudflare | at every start |
| cache | `sw.js`: versioned files from the cache, the rest from the network first | – |

Good already: the 3D engine, maps, models and arena sounds are not loaded by the menu. One 3D engine is shared by arena, Gunsmith and lobby. The launcher is a clean border: one experience at a time, with a way back.

## Baseline

| first visit, slow phone, three runs | |
|---|---|
| menu on the screen | 3.38 – 3.48 s |
| requests / transferred from our own server | 146 / 2,730 – 2,772 KB (scripts 1,523 KB, pictures 1,163 KB) |
| blocked time in all / longest block | 1,021 – 1,211 ms / 182 – 214 ms |
| script run until 5 s after loading | 2.5 – 2.7 s |
| memory | 7.5 MB |

Script text until the menu: 3,723 KB unpacked, 46 % of it ever runs.

| opening, phone, first time (longest block) | | at rest: main thread, ms a second | |
|---|---|---|---|
| PLAY, dossier, pass, settings | 0 | menu (phone / PC) | 514 / 1,000, a picture that never stops |
| 3D arsenal | 1,184 ms | 3D arsenal | 1,005 (software renderer) |
| Quick match lobby | 1,960 ms | PLAY | 48 |
| everything in Brawl, Story, More | under 90 ms | Brawl | 51 – 89 |

Memory after four rounds through 14 places: 36.2 MB (phone), 39.6 MB (PC), growing 0.5 MB a round at the end.

Arena FPS, 16 players fighting, Yard, high quality: rules 4.9 ms and drawing calls 5.3 ms a picture on this slow processor; slowest hundredth 12 ms each. Half of the rules' time is the light grid, which is worked out in small pieces during the first minute. 139 draw calls, 194,000 triangles; the heaviest map, Fallen Sky in orbit, about twice that.

## Bottlenecks at the start, in order

1. **Two outside libraries for everybody.** PeerJS from a third server stops the page while it loads; Firebase (three files) is loaded for the world chat and presence even if nobody opens either. Not in the numbers above: the test network cannot reach them.
2. **48 files of the modes on every visit**, 539 KB packed, also for somebody who never plays them.
3. **About 20 pictures of a closed page.** The dossier draws its front page behind the menu.
4. **The title picture**: photos worked on pixel by pixel in single blocks; 14 photos of 30 – 90 KB for places the size of a stamp.
5. **The patch notes of 205 versions**, 44 KB packed, read at every start.
6. Five requests for music files that do not exist (the search for new tracks).

Looked at and not worth it: shrinking the scripts (938 → 937 KB packed), another build tool, an image format change for the thumbnails (already 5 – 9 KB).

## Risks

- `core.js` and the Brawl files replace each other's functions (`brFight`, `brStep`, `brDmg`) in a fixed order. They can be loaded later, but only together and in order.
- The menu shows numbers from Realism data (`OPS`, `GSM`, `RLMARC`). It must work while they are missing.
- Saves are read by name from many places; no key may change.
- No real graphics card here. What is done for the card can only be confirmed on the player's own machine.

## Order of work

1. Performance Lab, so that every later step can be measured on a real machine.
2. Start: points 1, 3, 4, 5, 6, then the files of the modes by experience.
3. Menu at rest.
4. Arena: what the Lab and the profile show.
5. The engines compared with the same scene. A recommendation, no change without a yes.
