# Performance project: results (v2.55 to v2.57, 2 Jan 2027)

Audit before it: [PERF_AUDIT.md](PERF_AUDIT.md). How to measure: [PERFORMANCE_LAB.md](PERFORMANCE_LAB.md). Engines: [ENGINE_DECISION.md](ENGINE_DECISION.md).

Unless it says otherwise, figures come from a machine without a graphics card. They are good for downloads, work of the processor and amounts. Real hardware: the next section.

## On the player's PC, v2.56

RTX 3070 Ti, 12 threads, Chrome 159, quality Extreme, 1905 x 957, screen 75 Hz (no result can be higher):

| test | average | 1 % low | processor ms, median | card ms, median / slowest 1 % | longest wait |
|---|---|---|---|---|---|
| empty arena | 75.0 | 73.9 | 3.0 | 7.3 / 11.0 | 14 ms |
| normal match | 72.9 | 21.1 | 7.1 | 12.4 / 19.5 | **520 ms** |
| heavy fight | 73.8 | 35.6 | 7.4 | 12.4 / 19.3 | 53 ms |
| large map | 73.3 | 23.1 | 7.0 | 10.9 / 17.4 | **534 ms** |
| extra large map | 68.2 | 6.7 | 6.5 | 11.4 / 16.3 | **2,828 ms** |
| many players | 71.9 | 36.7 | 7.4 | 11.9 / 22.0 | 40 ms |
| weapon inspection | 72.8 | 18.0 | 3.7 | 6.8 / 11.2 | **707 ms** |
| weather | 74.0 | 36.2 | 7.2 | 12.4 / 17.5 | 40 ms |
| Gunsmith | 73.6 | 24.9 | 0.5 | 3.6 / 6.9 | 173 ms |

Menu, Brawl and Story: 75. Reading: at Extreme the card is the limit, not the processor. A card may slow its clock when it waits for the screen, so 12 ms is not the least it can do. 144 frames a second have not been shown, and the screen could not show them.

## v2.57

**Long waits in a match.** 7 to 10 shaders of a map were built only when something first came into view: glass of sights, wood, clear plastic on other soldiers' weapons, the cut-open weapon. They are now built behind the loading screen (`arena/parade.js`). Counted after the start, with an inspection: ÉTOILE 0, FALLEN SKY 0, BOXYARD 1 small one. The building itself is not gone, it happens while loading, which may take a little longer.

**Work of the card.** Every point of the picture was worked out about twice, the far wall first and the near one over it. Walls and ground now give their depth first (`gfx/first.js`, not on phones):

| times each point is worked out | before | after |
|---|---|---|
| BOXYARD | 2.08 | 1.28 |
| ÉTOILE | 1.89 | 1.27 |
| FALLEN SKY | 1.85 | 1.21 |
| TEMPEST | 1.93 | 1.16 |

This counts solid surfaces. The picture is the same: at most 7 values in 230,400 points differ, by 1 of 255. In the software renderer a whole picture takes 10 – 13 % less at High and 1 – 2 % less at Extreme. **What a real card gains is not known yet.** The Lab has a new test for it, "Graphics card, step by step", which also shows what every step of a picture costs.

**Not fixed:** 173 ms when another weapon is chosen in the Gunsmith. That is the model being built.

## Start

First visit, emulated slow phone (9 Mbit/s, 80 ms, processor slowed four times), three runs each:

| | before | after |
|---|---|---|
| requests | 146 – 147 | 76 – 77 |
| transferred | 2,730 – 2,772 KB | 1,511 – 1,565 KB |
| scripts | 1,523 KB | 825 KB |
| menu on the screen | 3.38 – 3.48 s | 2.66 – 2.71 s |
| blocked time | 1,021 – 1,211 ms | 739 – 836 ms |
| longest block | 182 – 214 ms | 209 – 220 ms, not better |
| memory in the menu | 7.5 MB | 5.0 MB |
| second visit, menu | 2.37 – 2.87 s | 2.01 – 2.10 s |

Not in this table, because the test network cannot reach them: PeerJS and three Firebase files no longer load with the menu. The menu is quicker in practice by whatever those took.

One thing got slower: DOSSIER pressed in the first half second of a first visit takes about 0.5 s instead of 0.25 s, because its texts are fetched then. Later it is the same.

### Architecture

Before: 60 scripts for the menu, then all 40 files of the modes, chat and online at once, every time. After:

- **Menu**: what it needs, nothing else.
- **Level 1** (`PCM.late.want(1)`): Realism, Arena FPS, Gunsmith. **Level 2**: Brawl, Story, small games. Always in this order, because the files build on each other. The launcher waits for the level that an entry needs.
- **Texts** (`PCM.late.texts()`): long texts of the DOSSIER, third part of he.exe.
- At rest: regular players get the level of their last mode ready; for everybody else the files only travel. Nothing on a line that saves data.
- `online/rest.js`: connected after 9 s at rest, or at once when chat or online is touched, or with an account.
- `notes_old.js`: 193 older patch notes, fetched with the list. PeerJS: fetched when a room with a code is opened.
- The page under the menu is not worked out (`content-visibility`), the title picture takes the small photos where they are large enough.

No new build tool, no framework, no save key changed.

## Arena FPS

Processor time of one picture, ms, 16 players, high quality, 900 pictures, `tools/perf/arena_js.py`:

| map | median before | after | slowest 1 % before | after |
|---|---|---|---|---|
| BOXYARD | 4.0 – 4.1 | 3.3 – 3.5 | 9.8 – 11.8 | 10.0 – 10.3 |
| ÉTOILE | 6.4 – 6.8 | 4.0 | 14.3 – 14.5 | 10.8 – 13.0 |
| FALLEN SKY | 6.6 – 7.3 | 3.3 – 3.5 | 13.8 – 15.4 | 10.1 – 10.4 |
| BURIED LINE | 6.4 – 6.5 | 3.3 – 3.4 | 13.7 – 14.8 | 9.8 – 11.4 |

- **Line of sight** (bots, shots, light grid): walks the grid cell by cell. 428,000 rays on all maps: the same hit every time, in 30 % of the time. In 268 of them two boxes touch at the same distance and the other one is named.
- **Shaders worked out again**: depth and shadow pictures made three.js think that the lamps had changed. 140 materials a picture, now 11 – 17.
- **Light grid**: lamps that cannot matter are left out before anything is looked up.
- **Weapons and magazines on the ground**: made one at a time and only where they can be seen; those of the match in advance.
- **Dynamic resolution** has a goal: 60, 90, 120 or 144, never more than the screen shows. No limit on frames is set.

The picture is the same: 0.04 and 0.62 of 255 mean difference where both versions had the same view.

Amount of work for the graphics card: not changed in v2.56, see v2.57 above.

## Tests

Run in emulated Chromium: start and menu, dossier, career, language, universe, Brawl (hub, maps, signatures, team), Story and small games, charselect, online accounts (43), guests, matches (55) and friends; in the arena 22 groups, among them objectives, NEXUS, jet, inspection, weight of bodies, WWII, weapons; server rules (53).

Still failing, and compared with v2.53, where they fail in the same way: 13 special weapons and some sight pairs in `gunsmith_fp`; one check each in `arena_memory`, `arena_omni`, `arena_perf` (lamp on a gun), `arsenal`, `hub_backgrounds`; six in `variant12`; `gunsmith` and `rlm_ops` stop half way.

Failing and not compared to the end, because the old version ran out of time here: two in `brawl_hub`, two in `arena_load`, one each in `arena_gfx` and `arena_gfxset`. None of them touches something that was changed, as far as their texts say.

v2.57: inspection, loading, rounds of maps, walls, ruins, Gun Game, NEXUS, tower, phone controls, language and all 13 tests of the Lab pass. `arena_gfx` (2), `arena_water` and `arena_fps` (1 each) fail in v2.56 in the same way.

Not tested: a real iPhone, v2.57 on a real graphics card, Safari, Firefox.

## Limits and what is next

1. A second report from the same PC: are the long waits gone, and which step of a picture costs most.
2. Then that step: fewer passes at high quality, lamps in clusters, parts of soldiers and weapons fused further.
3. If it is the processor: the drawing side, now about 2 of 3.4 ms.
4. Start: `js/core.js` is 315 KB packed and a quarter of it runs. To split it, Brawl would have to leave it. Large, and risky for balance.
5. Opening the arena and the 3D Arsenal still blocks for 1 – 2 s on a slow phone while models and shaders are made.
