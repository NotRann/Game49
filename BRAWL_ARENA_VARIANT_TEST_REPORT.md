# Brawl Arena Variant — Test Report

Environment: headless Chromium (Playwright), served locally, software rendering; viewports 390×780 touch emulation and 1280×800. **No real devices, no Safari/Firefox, no human playtest, no two-client online test, no audio check.** Scripts were ad-hoc (not committed).

| Check | Result |
|---|---|
| All 6 variants load (`brFight` with `variant`) | Pass, 0 page errors |
| Playable: 40 s of sim with the real seeded step per variant | Pass (no errors; fights continue/finish normally) |
| Spawn validity: 30 seeds × 6 variants, fighter circle vs obstacles/pits | 0 overlaps (after fixing a clearance bug found by this test) |
| Navigation integrity: flood fill (fighter r=30, 12 px grid) | Standard/Ruined/Collapse/Industrial/Night/Disaster all 100% connected, both spawn lanes in one region. Earlier layouts of Ruined and Structural Failure failed (59% / sealed spawn) and were redesigned. |
| Collision matches rendering | Obstacles drawn from the same `B.obs` rects used for collision; pits drawn from the same rects used for push-out. Verified by construction + screenshots, not pixel-diff. |
| Pit blocks movement but not shots | Pass |
| Pillar break expands collapse (pits 1→2) | Pass |
| Bed damage (320→270 at 50) and destruction removes it | Pass |
| Industrial arc: exactly 18 damage to a fighter in range, 0 outside; destroying panel removes it | Pass |
| Disaster fire: 36 damage in 3 s (=12/s) isolated; debris leaves rubble cover | Pass |
| Night lamp destroyed by a projectile | Pass |
| Hazard determinism: same seed, 30 s, hazard state signature identical, all 6 | Pass. (Whole-fight equality is not provable here: existing classic fights also differ between runs, a pre-existing property of the core, not caused by variants.) |
| Reset restores selected variant | Pass (fresh `brFight` → full object count, 0 destroyed) |
| Switching variants leaves no state (fires/warnings/fx) | Pass |
| Legacy ward unchanged when no variant selected; other maps never get variant state | Pass |
| Survival / explicit `variant:null` ignore selected variant; team fights use it | Pass |
| 32-map regression (31 old + ruins), 1800 steps each | Pass, 0 errors |
| UI: 6 cards, selection state, current marker, confirm persists `brVar:ward` | Pass |
| UI mobile 390 px: no horizontal overflow, touch targets ≥ 44 px, scroll-snap cards | Pass (measured) |
| UI desktop 1280 px: two-column layout, large preview | Pass (screenshot); preview height later capped to fit |
| Picker integration: button appears only for ward | Pass |
| Online wiring | Code added; **not tested** |
| Performance (headless software canvas, 2× DPR, ms per `brDraw`) | legacy 0.23, standard 0.16, ruined 0.24, collapse 0.14, industrial 0.15, **night 2.03**, disaster 0.17. Night's overlay costs ~10×; real-device cost unknown. Per-step sim cost ≤ 0.02 ms. |

Screenshots: `docs/brawl_arena_variants_ingame.png` (all six in a fight), `docs/brawl_variant_ui_mobile.png`, `docs/brawl_variant_ui_desktop.png`.

Not verified: multi-client sync, visual quality on real screens, balance of hazard numbers, Tactical Brawl / other wrapped modes with a variant beyond a smoke call, audio.
