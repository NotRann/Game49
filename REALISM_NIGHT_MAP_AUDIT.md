# Realism Night Operations map — repository audit (done before changes)

All findings verified in source, not taken from earlier reports.

## Map system
- Maps are entries of `const MAPS` in `realism.html` (yard, ware, roof, vill). Each has `sp` (two spawn rects), `pts` (3 capture/hardpoint points), `sites` (2 S&D sites) and `build(L)` that pushes rectangular `cover` objects `{x,y,w,h,mat,hp}` using helpers `R/seg/ring`. World is 2000×1240, single floor.
- `loadMap()` calls `varyMap()` which randomly mirrors, deletes wood/barrels and adds random cover — so existing maps are not fixed layouts. A fixed-layout map needs a bypass (none existed).
- Materials `MAT`: w wood, c concrete, m metal, b barrel (explodes), x solid, t solid. Destruction = `dmgCover()` removes cover at 0 hp, draws rubble, explodes barrels. This is the only destruction architecture in the legacy sim (Brawl has its own, separate).
- The map picker lives in the **parent** `brx.js` (`MAPS` array, `MN` names, Quick Match view). The parent passes `cfg` to the child via `postMessage start{cfg}`; unknown cfg fields are ignored, so an optional field is contract-safe.
- Production launcher: `brx.js` → `realism.html?v=…` (legacy Canvas2D). The Phaser runtime (`realism/play.html`, generated `legacy_sim.js` from `realism.html`) is non-production. Therefore any sim-level change made in `realism.html` reaches both; presentation had to be done twice.

## Lighting / visibility (as found)
- Darkness only existed as the random **“dark” event** (`G.ev.k==='dark'`, enabled by the “random events” option). `fovOf()` shrinks FOV (×0.72) and range (×0.42) for everyone in that event; `seen()` and AI target acquisition both use `fovOf`, so darkness already affects gameplay and AI, not only drawing. Render: a dark canvas with radial holes around actors, muzzle flashes, bullets, fire; plus the per-player FOV fog.
- Muzzle flash: `a.lit` + `G.flashes` reveal a shooter inside `litR`. Flashbang: `a.flash` timer and white overlay.
- No static light sources, no per-map ambient light, no light-based visibility.

## NVG (as found)
- Item id `nvg` exists in the tactical table `TA` (`{t:'nvg',n:1}`) and in the loadout data used by the Operation X mode (`opx.js` has its own separate NVG).
- Realism effect of using it: `a.nvg=18` (seconds). Only gameplay effects: in the dark event, FOV ×0.92 / range ×0.7 instead of ×0.72 / ×0.42, and a bigger personal light hole (×1.6). **No visual NVG look, no toggle, no battery display, no light-exposure interaction.** It is therefore “partially implemented”, as the brief anticipated.
- `a.nvg` resets in `equip()`; the id and `TA` entry were kept unchanged.

## Other relevant facts
- Smoke blocks `ray(...,vis=true)`; walls block vision through `inCone → ray`. NVG therefore cannot see through walls/smoke as long as it only changes `fovOf` — kept that way.
- Seeded determinism: the legacy sim uses `Math.random` in several places; parity tests rely on seeded runs, so new code uses a deterministic hash only.
- Phaser migration: `MatchScene` re-implements the dark/fog canvases (`drawLight`) at half resolution; HUD/touch/menu/audio are optional scenes. Production is still legacy.
- Mobile: legacy has the DOM touch layer; Phaser touch is opt-in.
- Documented-vs-real check: earlier reports describe “night event” and “NVG” — the event is real, the NVG is only the small range/size bonus above.

## Consequences for the design
1. Add the map as a normal `MAPS.night` entry (+ `fixed` flag to skip random variation) so it reaches production and Phaser.
2. Put night state in the sim (`G.night`) and reuse `fovOf`/`seen`/AI, so darkness and light are gameplay, not decoration.
3. Reuse `dmgCover` for breakable lights and the generator (small hook only).
4. Keep id `nvg`, `TA.nvg.n:1`, loadout and save keys; extend behaviour only while `G.night` exists.
5. Draw the full NVG look in Phaser (`NightScene`) and a lighter version in the legacy canvas so production players see it too.
