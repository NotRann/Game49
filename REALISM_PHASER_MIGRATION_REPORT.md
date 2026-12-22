# Realism Mode — Phaser Migration Report

## Honest summary
| Part | Status |
|---|---|
| Phase 0 audit | **Completed** — `REALISM_PHASER_MIGRATION_AUDIT.md` |
| Phase 1 engine selection, architecture | **Completed** — Phaser 4.3.0 pinned/vendored, Arcade physics decision documented |
| Phase 2–3 gameplay, maps, rendering | **Partially** — transitional runtime `realism/play.html`: verbatim sim + Phaser loop/camera/world renderer (cover, actors, bullets, fx, zones, lasers, turrets, marks, fog+lighting masks, decals). Only a TDM demo match was run. |
| Phase 4 UI reconstruction | **Partially** — perk configuration screen in Phaser; operator/armory/gunsmith/prep screens not rebuilt |
| Phase 5 HUD | **Not implemented** (legacy HUD unchanged) |
| Phase 6 input/mobile controls | **Not implemented** (pointer config only) |
| Phase 7 networking | **N/A** — no networking exists |
| Phase 8 save | **Partially** — SaveAdapter for perks/hud/kb; tested with existing + corrupt data |
| Phase 9 parent integration | **Partially** — ParentBridge written; not round-trip tested |
| Phase 10 audio | **Not implemented** |
| Phase 11 performance | **Not measured** |
| Phase 12 parity tests | **Matrix updated; seeded sim comparison harness (`realism/tools/parity_test.py`): 4 actors' positions/HP/kills/score identical for 2400 frames (40 s, including eliminations) in the seeded TDM scenario. The earlier 'divergence after first kill' was a bug in the test harness (a mis-escaped regex), now fixed. 30-step list not run.** |
| Phase 13 retire old engine | **Deliberately not done** — Phaser runtime is not at parity; production keeps the legacy runtime |
| Perk Insignia overhaul | **Completed** (see its report) |

**Why the match is not migrated:** it is ~1000 dense lines of interleaved simulation, Canvas2D rendering and DOM updates. A faithful port needs (1) extracting the simulation to pure modules, (2) a seeded comparison harness against the legacy sim, (3) a Phaser renderer/HUD/touch layer, then device testing. That is multiple sessions of work and could not be completed and verified here; shipping a partial match as the production entry would break the "preserve gameplay" rule.

## Files added/changed
Added: `perk_insignia.js`, `realism_perks_data.js`, `realism/` (`index.html, main.js, config.js, vendor/phaser-4.3.0.min.js, integration/{ParentBridge,SaveAdapter}.js, ui/PerkInsignia.js, scenes/{BootScene,PerkScene}.js`), `docs/realism/*.png`, reports. Changed: `realism.html` (insignias, shared perk table), `brx.js` (insignias, launcher version), `index.html` (script tag). Q1–Q5 untouched; legacy gameplay code untouched.
Phaser version: 4.3.0. Entry for the Phaser build (not production): `/realism/index.html`.

## Recommended next steps
1. Extract sim from `realism.html` to `realism/systems/*` (pure JS) with a seeded replay test against the legacy file.
2. MatchScene (render) + MatchHUD + MobileControls, then ResultsScene via `ParentBridge.end`.
3. Run the 30-step test list, then switch the `rlmLaunch` URL.

## Transitional runtime (new)
- `realism/tools/build_runtime.mjs` reads `realism.html` and generates `realism/sim/legacy_sim.js` (gameplay verbatim; Canvas2D world draw functions and the RAF loop removed; decal canvases get dirty flags) and `realism/play.html`.
- `realism/match/MatchScene.js`: Phaser Scene — steps the sim with real elapsed time, camera zoom/scroll/shake, Graphics for world+actors, pooled Text, field-of-view fog and lighting as half-resolution CanvasTexture masks, baked blood/casing decals as CanvasTextures refreshed only when drawn into.
- Still legacy in this build: HUD, minimap, touch/keyboard/mouse input, audio, menus (DOM + WebAudio). Canvas2D is used only to compute the two soft masks and the baked decals; no Canvas game loop runs.
- Profiling (software-GL headless, not representative): masks 9 -> 2 ms after half-res; decal refresh 32 ms -> only when changed.
- Not yet: Phaser-native HUD/mobile controls, audio, actor portraits (head marker used), killstreak air-asset visuals beyond sweeps.

## Milestone 2 (this session)
Implemented:
- `match/HudScene.js`: Phaser-native HUD (opt-in `?hud=phaser`, desktop). **Implemented, partially tested** (desktop 1100×620 and 760×440 screenshots; all 8 modes render with it; no touch layout, no keyboard-scaling test, `rlm_hud` scale/opacity read but not interactively tested).
- Sim bridge additions in the generated runtime: exports (`PERKS, UNL, MEDS, LE, TA, MODEN, HUDP, FEED`) and a side-effect-only kill-feed hook in `feed()`. Rebuilt with `node realism/tools/build_runtime.mjs`; parity re-verified after the change.
- All 8 modes started and ran in the Phaser runtime: dom (zones A/B/C), hp (hill), kc (tags), sd (buy menu, rounds), gg, ls, ffa — 0 page errors (sheet: `docs/realism/phaser_modes_sheet.png`).
- Seeded parity matrix across modes/maps (see parity matrix).
- Parent-integration test of the real `brx.js` protocol against the Phaser page (see audit).
Still legacy: input, audio, menus, crosshair, objective indicators, alerts, pause/end/loadout screens, touch UI, medical wheel, killstreak tray, actor portraits.
**Production launcher unchanged: `brx.js` still launches `realism.html?v=26`.**
