# Realism — New Feature Test Report
No new gameplay feature (suppression, doors, pings, killcam, spectator, voting, practice range, custom matches, replay, presets, inspection, malfunctions, after-action extensions) has been implemented, so none was tested. See `REALISM_EXPANDED_FEATURE_CATALOG.md`.
Tested in this iteration (engine work only, headless Chromium, software GL):
- Phaser transitional match (`realism/play.html`) renders the same map/cover/crates/decals/aim line as legacy for a seeded map (side-by-side screenshots in `docs/realism/`).
- Seeded simulation comparison `realism/tools/parity_test.py`: legacy vs generated sim, 4 actors, positions/HP/kills **identical for 2400 frames (40 s)** incl. eliminations and score changes (one seeded TDM scenario, 4 actors). An earlier apparent divergence was a harness bug. Parity is verified only for this scenario/seed, not all modes.
- Not tested: non-TDM modes in the Phaser renderer, mobile, real GPU performance, audio.
