# Brawl Engine Audit (Phase 1)

Method: code reading of `index.html`, `js/core.js` (5127 lines), `js/online.js` and the 20 other `js/*.js` files, plus one headless smoke test (Chromium, `index.html`): for each of the 31 entries in `BR_MAPS`, `brFight([0,1],{map,seed:5})` then 1800 × `brStep(1/60)`; **0 page errors, 31/31 maps ran**. No human playtest, no real device, no Safari/Firefox. "Verified" below means only that smoke run.

## Architecture (facts)
- The arena engine is **not** in `brx.js`. `brx.js`/`brx_modes.js` = operator select, perks, launcher. The arena sim/render is **Canvas2D inside `js/core.js`** (`brFight` L2073, `brStep` L1937, `brDraw` L1990, `brMapStep` L1031, `brDmg` L1800) and is wrapped (monkey-patched) by `tacbrawl.js`, `brtac.js`, `brqte.js`, `signature.js`, `krathong.js`, etc.
- World is a **square, single-floor arena** `BR_W` (360 default; 480/540/720 per map `sz`, survival 720). Fighters are circles (`x,y,r,hp`). Obstacles are `B.obs` rectangles `{x,y,w,h}` (centre-based) used by 3–4 maps (library, ward, laser, clock) and by event "doors". They have **no hp** — nothing in the Brawl arena is destructible today (grep for obstacle hp / break: none).
- Map hazards/events are code, not data: `BR_MAPS` entries carry only `{n,ic,bg,sz,d,deco}`; behaviour lives in per-map `if(k===…)` branches (`brMapStep`, `brEvStart/brEvStep`, `trapStep`, `brTileStep`, `brLaserStep`).
- **Determinism:** fights are seeded (`brRng`, `brWith(rng,…)` swaps `Math.random`). Replays/tournament use this.
- **Online:** `js/online.js` is a lockstep layer over Claude's `room` presence capability (`claude.use('room')`): fixed step `NET_ST=1/60`, input delay `NET_D=20`, games card/br/fb. It exists only for signed-in users in one org; otherwise the UI offers local 2-player. It is **not** a general WebSocket/WebRTC layer. Not exercised by me (needs two real room clients).

## Feature classification
Legend: **W** working (smoke-verified only) · **R** needs refinement · **P** partial · **B** broken · **M** missing · **X** blocked by infrastructure.

| Area | Feature | Status | Notes |
|---|---|---|---|
| Maps | 31 selectable maps incl. 10 random-event maps | W | all start and run 1800 steps, no errors |
| Maps | Per-map hazards (laser, volcano, rail, storm…) | W (unverified visually) | behaviour hard-coded per map; no authoring format |
| Maps | Destructible obstacles / walls / crates | **M** | `B.obs` has no hp |
| Maps | Multi-level / floors / collapse | **M** | single plane; needs new architecture, see evolution plan |
| Maps | Data-driven map definition | **P** | only metadata is data |
| Combat | Circle fighters, abilities, ults, bench/QTE swap, overdrive | W | seeded, 267 roster entries |
| Combat | Sudden death, overtime scaling | W | in `brStep` |
| Modes | Classic, survival (cam), rush, tour, daily, tactical (`tacbrawl`), smash, breach | W (not individually tested) | separate files |
| Multiplayer | Lockstep 2-device play | **X / unverified** | needs `room` capability + 2 clients |
| Multiplayer | Local 2-player fallback | W (not tested) | `brPick` |
| Determinism | Seeded replay | W by design | not re-verified for equality |
| Rendering | Canvas2D, DPR-scaled, camera in survival | R | no Phaser; per-map emoji deco |
| Effects | `brPop` text pops, rings, beams, shake | W | no material/surface effects |
| Perf | No profiling of Brawl yet | **M** | |
| Save | Progress keys in localStorage (several) | not audited in depth | must not be renamed |

## Risks for any overhaul
1. Core is monkey-patched by many files → changing `brStep`/`brMapStep` signatures breaks `tacbrawl`, `brtac`, `brqte`, `signature`, `krathong`.
2. Lockstep online depends on determinism; any new random call or float-order change desyncs. Destruction must be a deterministic function of seed + events.
3. Balance: destructible cover changes fight outcomes; must be opt-in per map and not alter existing maps' behaviour.
4. Phaser migration of the arena is large (Canvas draw in 3k+ lines of wrapped code); not started.

## What was NOT done
No Brawl code was changed. No destruction, multi-level, QoL, Phaser or multiplayer work started. Next documents: `BRAWL_ENGINE_EVOLUTION_PLAN.md`, then shared-infrastructure decision with Realism.
