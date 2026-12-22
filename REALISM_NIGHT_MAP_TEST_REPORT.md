# Realism Night Operations — test report

**Environment:** Playwright headless Chromium (software GL), Linux. Nothing here ran on a real phone/tablet, in Safari/Firefox, with real audio, or with a human playing. “Automated” = scripted checks against the sim; “browser” = rendered in headless Chromium and inspected as screenshots.

## Automated (sim)
| Test | Result |
|---|---|
| Map loads for all 8 modes × 5 variants (40 combos): no spawn inside cover, player spawn reaches 100 % of walkable 40 px cells, every actor reachable, no page errors | pass; 3 “spawn-in-cover” hits only in FFA/Gun Game random spawns — the same quirk occurs on yard/ware/roof (pre-existing, not map-specific) |
| Objective points and S&D sites not inside cover (clearance 18) | pass (all tested modes) |
| 60 s AI simulation per mode on night (tdm, dom, sd, hp, kc, ls, gg, ffa; 5 variants for tdm/dom/sd) | no errors; kills/scores progress; Last Stand ended normally (44 s); sim cost 0.12–0.28 ms/step vs yard 0.24 |
| Team balance: 8 seeds × 48 s TDM kills (player idle, so A is a man down) | night std A30:B41, search A37:B33; yard baseline A30:B46 — no night-specific skew seen; small sample |
| Vision rules: unlit target visible ≤300 px / not 380 (no NVG); ≤560 / not 640 (NVG); lit target visible at 450–700 | pass |
| NVG cannot see through a wall | pass |
| NVG toggle on/off/on: charges used 1, battery preserved (40 → 0 stored → 40) | pass |
| Flashbang near NVG user: washout 0.8, range 574 → 390, recovered to 499 after 2.5 s | pass |
| Lamp light value 0.84 at 30 px; 0.27 at distance; 0 after lamp destroyed | pass |
| Generator destroyed via `dmgCover`: power 0, lamp light 0.84 → 0 | pass |
| Seeded legacy-vs-Phaser parity after changes: tdm/yard 8 s, sd/ware 8 s | PASS 8/8, 8/8 (existing maps unaffected) |
| Parent→child `start{cfg:{map:'night',nv:'blackout'}}` into `realism.html?v=27` | variant applied |
## Browser / UI
- Screenshots (docs/realism/night_*.png): std, NVG (Phaser), NVG (legacy), NVG washout, searchlight, blackout, emergency, damaged, mobile selection screen.
- Quick Match UI at 390 px and 1280 px: map button, 5 variant chips, preview image load; no horizontal overflow; variant persisted in `rlmNightVar`; `__OPM` carried `map:'night', nv:'emerg'` at launch (that object is cleared by existing parent code afterwards for every map — pre-existing; end-to-end click-through from the menu into a running night match was **not** tested).
## Performance (headless software GL, 844×390 @2×; relative only)
avg frame: yard 61 ms; night 78 ms; night+NVG 95 ms; search+NVG 80 ms; damaged+NVG 80 ms. NVG layers are screen-size quads; on real GPUs cost should be far lower, but that is **unmeasured**. Mitigations: pooled sprites, 96 px grain tile (grain disabled on touch unless fx quality = high), half-res darkness masks, LOS for halos 8×/s, zero Math.random.
## Not tested
Real devices (iOS/Android), mobile touch play on the night map, Safari/Firefox, long soak/memory, 8-mode full match completion on every variant, real players’ perception of fairness, audio (no new night sounds), searchlight AI avoidance (none), flashbang + NVG in a live firefight with humans, extended-match performance, save/loadout round trip beyond the unchanged keys.
