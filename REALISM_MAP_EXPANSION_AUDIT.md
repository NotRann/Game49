# Realism map expansion — audit (before the work)
- **Production runtime:** `realism.html` (canvas), opened in an iframe by `brx.js rlmLaunch`. **Experimental:** `realism/play.html` (Phaser 4.3, opt-in via Settings `rlmRuntime`). The Phaser build runs the same simulation, extracted by `realism/tools/build_runtime.mjs`, and draws it with its own Phaser renderer.
- **Maps found:** 5 (`yard ware roof vill night`), 2000×1240, one flat level. Each is a list of rectangles (`cover[]`) with a material and HP. The engine has **no floors, stairs or height**.
- **Reused as is:** `cover[]` + `coverAt` (collision, bullets, sight), `dmgCover` (destruction), `navBuild/navField` (grid flood fill, rebuilt when cover changes), `nightInit` (lights, NVG), `G.fire` / `G.smoke` (hazards), minimap, `varyMap` (seeded mirroring + clutter on the four day maps).
- **Defect found and fixed:** in Search & Destroy, `sdNext` reloaded the map each round but not the night lights, smoke or searchlights. They are now re-created every round.
- The menu's Realism card said "6 maps" (it counted "recommended" as one). Corrected.
