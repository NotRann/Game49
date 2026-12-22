# Realism Night Operations — implementation report

Map: **ด่านเรดาร์ยามค่ำ (Night Radar Outpost)**, id `night`. Reaches production (legacy `realism.html`) and the Phaser runtime. Production launcher cache-bust bumped `realism.html?v=26 → 27`; engine selection unchanged.

## Files changed
`realism.html` (MAPS.night, FLOORS, MAT `l`, night sim, legacy NVG/moonlight post, small hooks in `fovOf/seen/ai/useTac/dmgCover/equip/newGame/loadMap`), `brx.js` (map button, variant chips, preview, `nv` in cfg, launcher v27), `index.html` (brx cache bust v41), `realism/tools/build_runtime.mjs` (exports + hook), generated `realism/sim/legacy_sim.js` and `realism/play.html`, `realism/match/MatchScene.js` (night darkness, light spill, launches Night scene), `realism/match/NightScene.js` (new), `realism/match/boot.js`, new `img/menu/map_night.png`, `docs/realism/night_*.png`.
No other maps' data, weapons, damage, perks or saves were changed. New localStorage key: `rlmNightVar` (selected variant). Existing keys untouched.

## Layout (2000×1240, single floor; left-right mirror symmetric, N/S deliberately different)
- Spawns: standard W/E rects (60,420 / 1810,420, 130×400).
- **Command building** (centre, 320×440): concrete shell, two doors on each of the four sides, internal wood partitions and a pillar, **real glass windows** (new material `g`, 12 hp): block movement, shatter on one hit and the round continues, see-through and light passes.
- **Barracks** ×2 (NW/NE): concrete rooms with 3 doors, internal partition, boarded window.
- **Motor pool** ×2 (SW/SE): open-fronted walled yard with vehicle blocks (metal cover) — flank route.
- Fence lines (thin wood/metal) forming alleys, crates, barrels (explosive), **guard towers** N and S (searchlight bases), **generator shed** S-centre (door N).
- 20 fragile **lamps** (12×12, 30 hp) = light sources, using new material `l` through the existing cover system.
- Objectives: capture/hardpoint points (560,620) (1000,620) (1440,620); S&D sites (1000,215) north tower yard and (1000,1030) south generator yard. Points and sites verified outside cover.
- Not implemented: multiple elevations (engine is single-plane; see limitations).

## Visibility mechanics (sim level, shared by player and AI)
- Night = `fovOf` dark rules always on: without NVG range ×0.42 (≈344 px) and FOV ×0.72; with NVG ×0.70 (≈574 px) and ×0.92.
- A target standing in light (`lightAt > 0.35`) is judged with normal day range/FOV, by players’ team vision and AI alike. Light = lamps (190 px), emergency/exit/fire lights, searchlight beams, live explosions/flashes/fire. Muzzle flashes still reveal shooters (existing).
- Lights are blocked by walls (ray test), can be shot out, and main-powered lights die when the **generator** (metal cover, 190 hp) is destroyed (alert shown).
- Smoke and walls still block vision for everyone, NVG included.

## Variants (one definition, `G.night.v`, chosen via `cfg.nv` / `?nv=`)
| Variant | Real changes |
|---|---|
| std | all lamps lit |
| blackout | all main lamps off; only 4 green exit lights (r60) |
| emerg | main lamps off; 6 red pulsing emergency lights (r150) |
| search | 4 spawn-side lamps; 2 sweeping searchlights (period 9 s, ±0.95 rad, beam 760 px, half-angle 0.17) that light targets in the beam; beam head is a breakable lamp; generator kills beams |
| damaged | every other lamp destroyed, rest flicker (deterministic), 6 extra cover blocks, 2 permanent smoke clouds, 3 fires (light/visibility only, no damage) |
Geometry, spawns and objectives are identical in all variants.

## UI
Quick Match → map row has “🌙 ด่านเรดาร์ยามค่ำ”; selecting it shows the five variant chips, a layout preview, description, NVG note and supported-mode note. Selection persists in `rlmNightVar`. Mobile (390 px) has no horizontal overflow.

## Numbers I chose (tune in `NT` / `NVARS` in `realism.html`)
NVG battery on night map 40 s (18 s elsewhere); lamp radius 190; emergency 150; exit 60; lit threshold 0.35; washout recovery 0.5/s; searchlight length/period/arc as above; darkness alpha 0.90.

## Known limitations
Single floor: a real second floor needs engine support (a floor id per actor/bullet/cover, stairs, per-floor vision, navigation and minimap) — a separate engine task, not a map change. Fire does no damage. Legacy (production) NVG view lacks bloom sprites and fade-in; the Phaser NVG look is in the opt-in runtime.

## Added after review (follow-up commit)
- Glass windows (barracks north wall, command-building side walls): 4 per map.
- AI avoids stepping into a searchlight beam: if not engaged it holds up to 2.5 s before crossing (never freezes). Measured over 85–120 s dom/hp: max hold 2.43 s, no stalls.
- Sounds `glass`, `lamp` (breaking), `pwr` (generator destroyed), `alarm` (emergency variant, every 2.4 s, positional at the command building), in the legacy synth and in Audio v2. Nobody has listened to them; offline renders are non-silent and unclipped.
- **Bug found and fixed while testing:** the searchlight origin sat inside the tower's cover rectangle, so the beam's line-of-sight test always failed and beams lit nobody — the first version of the Searchlight variant was visual only. Origins moved outside the towers: a target in the beam now gets light 1.0 and NVG washout 0.9, and shooting the beam head turns it off.
