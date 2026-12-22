# Q6 — Combat Overhaul Report

Scope: the mission engine (`q6-src/src/engine/Level.js`) used by Missions 02–08, and the shared `Enemy` actor. Built into `q6/`.
**Mission 01 is not converted.** It runs in its own scene (`M01.js`) with its own player/combat code; the new behaviour is gated by `scene.v2`, which only the mission engine sets, so Mission 01 behaves exactly as before. Missions 09–15 do not exist yet; they will inherit this engine.

## What changed
**New file** `src/engine/combat.js` — every lethality number in one place (enemy HP cap, exposed/armour multipliers, enemy weapon table, vest, delayed-fatality constants, per-perspective handling, reload times).
**`src/game/actors.js`** (Enemy) — lethal hit model; delayed_fatality (`dying` state, final actions, exact-once credit); gunshot-vs-footstep hearing with rushed investigation and positional error; reaction time and aim time; strafing; cover; flanking; wounded behaviour; melee wind-up; shouts; sprite mapping for gun types. HP above 56 becomes armour.
**`src/engine/Level.js`** — enemy gun types (pistol/SMG/shotgun) and melee table; `hurtPlayer` with vest and a hit log; readable death card ("Shot by a guard (pistol). 2 hits taken." + a tip) appearing after .45 s with **R = instant retry**; magazines, manual + auto reload, draw delay on weapon switch; recoil and aim error (weapon x perspective + recoil + moving); acceleration/deceleration; melee lunge; hit-stop (45–70 ms, done as a slow-down so nothing flickers); small camera kick and aim look-ahead; blood spots (recycled pool of 48); cleanup of enemies/bullets/listeners on shutdown. Fixed pickup so a picked-up gun arrives with a full magazine.
**`src/core/audio.js`** — `Sound.at(name, x, y)`: positional one-shot, volume falls with distance, stereo pan from the horizontal offset.
**`src/core/input.js`** — `R` reload key; a touch `RLD` button (placed so nothing overlaps at 844x390, 667x375, 768x1024, 390x844, 360x640).
No narrative, chronology, mission scripts, Q1–Q5, or investigation mechanics were edited. One weapon-database value changed: **knife 24 → 28** (so it kills in 2 hits). Spoiler guard (`tools/check_strings.mjs`) passes.

## Core lethality
- Enemies: 56 HP cap; unarmoured = 2 hits (pistol/bat/pipe/knife), 1 hit when exposed (from behind or unaware); axe 1; shotgun at close range 1. Armour adds about one hit.
- Player (100 HP): pistol 50 = 2 hits, pipe 50 = 2, fists 34 = 3, SMG burst of 3 = 72, shotgun point-blank = several pellets. Inspector vest +1 hit, once.
- No upgrades add HP. Enemy shots have travel time (230 px/s), spread and a reaction/aim delay, so skilled movement beats them.

## Perspectives (same engine, different feel)
| | Recorder | Previous Operator | Inspector | Aftermath |
|---|---|---|---|---|
| Acceleration | slow (10/s), staggers .32 s when hit | **snappiest** (17/s) | 11/s | 10/s |
| Reload | x1.25 (slow) | **x.65 (fast)** | x1 | x1 |
| Weapon draw | .22 s | **.08 s** | .16 s | .2 s |
| Aim error | x1.15 | x1 | **x.7 (steadiest)** | x1 |
| Armour | none | none | **vest (2 hits)** | none |
| Extra | stealth-first, vulnerable | MOMENTUM damage, dash i-frames, melee .8x cooldown | evidence-first, limited ammo | no combat in Mission 05 |
The Previous Operator is the fastest and most aggressive; the others are deliberately slower or more careful. Mission-level difficulty (enemy placement, ammo, `combat: 'none' / 'limited' / 'full'`) was **not** changed.

## Fluidity
Run/walk/aim/shoot/reload/switch/melee transitions: reload cancels on switch, you can switch instantly (short draw delay), melee has a short lunge, no animation locks beyond the weapon's own cooldown. Dash/dodge exists only for the Previous Operator (existing mechanic; the other perspectives intentionally have none).

## Feedback / audio
Existing sound samples only (no new audio assets were created): shots use rate and volume to differ — pistol 1.0, SMG 1.3 (quieter), shotgun .62 (loud); enemy shots/hits/swings are positional (distance + pan). Muzzle flashes for enemies, red/pale tints for wounded/dying/armoured, small shake (.0012–.003) instead of heavy shake. **Not done:** new hit/impact/reload sound files and new animation frames (the sprite atlas only has idle/walk/fire/attack frames; "wounded/dying/collapse" use tint, jitter, blood drips and the existing dead frame).

## Remaining / incomplete (honest list)
- Mission 01 not converted (separate scene).
- SMG/shotgun/knife/bat/axe **enemies** are implemented but no mission places one; only tested by direct spawning.
- No real-device tests: touch aiming/firing during movement is unverified on a phone; only layout/overlap and the control wiring were checked in emulated viewports.
- Sound propagation was verified by state outcomes (who investigates/alerts), not by listening. Positional audio (pan/volume) was not listened to.
- No human playtest: the numbers are consistent and documented, but whether the difficulty *feels* right per mission is unknown. Some tuning (aim time, cover chance, vest strength) is a first pass.
- Delayed-fatality timing includes hit-stop, so it is 1.5 s + about .1 s, not exactly 1.5 s.
- Cover/flanking only help where the map geometry allows (cover found in ~30% of random open positions in Mission 03's map).
- No Safari/Firefox test; only headless Chromium.
