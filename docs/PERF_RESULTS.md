# Performance project: results (v2.55 and v2.56, 2 Jan 2027)

Audit before it: [PERF_AUDIT.md](PERF_AUDIT.md). How to measure: [PERFORMANCE_LAB.md](PERFORMANCE_LAB.md). Engines: [ENGINE_DECISION.md](ENGINE_DECISION.md).

All figures come from a machine without a graphics card. They are good for downloads, work of the processor and amounts. **No frame rate on real hardware has been measured, and none is claimed.**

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

**Amount of work for the graphics card: not changed** (draw calls, triangles, passes). That waits for reports from a real card.

## Tests

Run in emulated Chromium: start and menu, dossier, career, language, universe, Brawl (hub, maps, signatures, team), Story and small games, charselect, online accounts (43), guests, matches (55) and friends; in the arena 22 groups, among them objectives, NEXUS, jet, inspection, weight of bodies, WWII, weapons; server rules (53).

Still failing, and compared with v2.53, where they fail in the same way: 13 special weapons and some sight pairs in `gunsmith_fp`; one check each in `arena_memory`, `arena_omni`, `arena_perf` (lamp on a gun), `arsenal`, `hub_backgrounds`; six in `variant12`; `gunsmith` and `rlm_ops` stop half way.

Failing and not compared to the end, because the old version ran out of time here: two in `brawl_hub`, two in `arena_load`, one each in `arena_gfx` and `arena_gfxset`. None of them touches something that was changed, as far as their texts say.

Not tested: a real iPhone, a real graphics card, Safari, Firefox.

## Limits and what is next

1. Reports from the Lab on the player's PC decide the next step: processor or graphics card.
2. If it is the card: fewer passes at high quality, lamps in clusters, parts of soldiers and weapons fused further.
3. If it is the processor: the drawing side, now about 2 of 3.4 ms.
4. Start: `js/core.js` is 315 KB packed and a quarter of it runs. To split it, Brawl would have to leave it. Large, and risky for balance.
5. Opening the arena and the 3D Arsenal still blocks for 1 – 2 s on a slow phone while models and shaders are made.
