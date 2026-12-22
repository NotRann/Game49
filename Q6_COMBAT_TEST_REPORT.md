# Q6 — Combat Test Report

Environment: headless Chromium (SwiftShader, no GPU) against the built game served over HTTP; the scene's game loop was paused and stepped manually (`level.update`, 16.7 ms steps) for deterministic tests, plus real-time runs where noted. Not real phones, not Safari/Firefox, no human players.
Scripts (kept in the working session, not shipped): `cb.py`, `cb2.py`, `cb3.py`, `cb4.py`, `cb5.py`, `cb6.py`.

## Passed
| Test | Result |
|---|---|
| One-hit kills | back/unaware: pistol, knife, pipe, bat 1 hit; axe 1 hit front; shotgun point-blank 1 |
| Two-hit kills | front, aware: pistol, knife, pipe, bat 2 hits |
| Different weapon damage | fists 4, SMG 4 (front) — table in DAMAGE_REFERENCE |
| Protective equipment | enemy armour: +1 hit (pistol 3). Player vest, measured with the final .6 / .75 values: pistol 2 → 3 hits, SMG 5 → 5, shotgun pellets 5 → 6, fists 3 → 4, pipe 2 → 3 |
| Delayed fatality, 24 trials | every aware kill entered `dying` (never instantly `down`); collapse at 1.57–1.63 s; `kills` rose by exactly 1 each time; gun enemies fired exactly 1 shot, melee enemies swung exactly 1 time; **0 attacks in the 2 s after collapse** |
| Additional hit while dying (6 trials) | collapse after .23 s every time, final action cancelled, still exactly one kill credited |
| Unaware kill / takedown | instant death, no delay |
| Player death | 2 pistol hits = down; death card text correct; `R` restarts; hp reset; retry count increments |
| Enemy detection / sound | gunshot 90 px in sight → ALERT; gunshot 150 px → rushed INVESTIGATE (target error 10 px); footstep-level noise → no reaction at 150 px, normal investigate at 100 px |
| Reaction / strafing | alert → first shot after ~1 s (react .34 + aim .34 + cooldown); enemy position moved ±38 px while shooting (not standing still) |
| Cover | in 43 random open placements with clear sight, 13 had a valid cover point and all 13 were hidden from the player |
| Flanking | alternate enemies target a point 52 px to the side |
| Reloading | pistol auto-reload after the last round; operator reload .57 s (.85 x .65 x ~1.0); manual `R` key starts reload; cannot fire while reloading; weapon switch cancels reload and applies the draw delay; magazine kept per weapon |
| Weapon switching | verified with the pistol/SMG swap above |
| Melee | lunge, hit-stop, kill credit through `attack()`; the exposed multiplier is covered by the table |
| Multiple enemies | 10 aware enemies (pistol/SMG/shotgun/pipe/fists) shooting for 30 s of simulated time: .57 ms per update on average, max 13 live bullets, no stuck `dying`; real-time fight vs 6 enemies (pistol, SMG, shotgun, pipe, pistol, fists): all 6 killed, no errors, display list stable (1360 objects) |
| Mission restart | restart mid-`dying` → fresh enemies only, no dying survivors, 0 bullets |
| Checkpoint restart | existing retry path (with `R` and the button) |
| Mission regression | bots completed Missions 02–08 with 0 page errors (the bot uses god mode, so this proves flow/scripts, not combat balance) |
| Mission 01 | loads and runs 12 s idle with 0 errors; combat in M01 not exercised |
| Mobile layout | RLD/WPN/ACT/SNEAK and both sticks: no overlap and nothing off-screen at 844x390, 667x375, 768x1024, 390x844, 360x640 |
| Spoiler/strings guard | passes (19 files) |

## Bugs found and fixed during testing
- `const dt` was being reassigned (hit-stop) → crashed `update`; changed to `let`.
- Vest first made the player a bullet sponge (pistol 2 → 4 hits); retuned from 40% to 60% (bullets) and 60% to 75% (melee).
- RLD button overlapped SNEAK on 360 px-wide portrait; moved.

## Not tested
- Real touch input on a phone (aim stick firing while moving), haptics, Safari, Firefox.
- Audio by ear (pan/volume/pitch).
- Delayed-fatality timing repeated by a human; difficulty of individual missions.
- Enemy SMG/shotgun/knife/bat/axe in real missions (none are placed).
- Mission transitions between stages in real play (`go()` was untouched; cleanup is via the existing shutdown path plus the new array/listener cleanup).
