# Firing range (v3.28)

The range has two rooms that share one weapon engine (`arsenal/src/range.js`).

| Room | Opens from | For |
|---|---|---|
| Gunsmith range (unchanged) | Arsenal, "ลองยิง" | handling, inspections, studio, sound, key binding |
| Proving ground (new) | "ศูนย์ทดสอบ" in the Arsenal or in the range's top bar | targets, distances, statistics, training, equipment |

## Files

- `arsenal/src/arena/facility.js`: the place, targets, hit records, groups, training, equipment measuring. No pictures.
- `arsenal/src/arena/facility_view.js`: targets, bullet holes, armour, signs.
- `arsenal/proving.js`: page, panel, HUD, keys, touch.
- `arsenal/gear_sound.js`: equipment sounds, moved out of `arena.js` so both use the same.
- Hooks: `sim.js` (mode `range`), `play.js`, `maps.js`, `view.js`, `gear.js`, `range.js` (malfunctions on), `arsenal.js`, `range_ui.js`.

## Where numbers come from

- Shots, spread, damage, falloff, blasts and equipment are the functions ARENA FPS uses. There is no second simulation. ARENA FPS itself has no new rules.
- **Measured**: accuracy, hit places, damage, distance, groups, time between shots, time to kill, reload times, flight, delay, damage per dummy, duration, how much smoke hides.
- **Configured** (labelled ค่าที่ตั้งไว้): spread, aim time, magazine, damage, range, fuse, radius.
- Smoke cover is measured with 15 sight lines through the cloud, twice a second.
- Reload time is taken from the hands as drawn: first movement until the gun can fire.
- Limbs are told apart for the record. They take the same damage as the body, as in ARENA FPS.
- Parts do not change damage or range here, as in ARENA FPS.
- The numbers here are ARENA FPS numbers. REALISM uses its own.

## Place

Main lanes 5 to 120 m, long range, close quarters, recoil board at 10 m, blast range, closed room, smoke corridor, electronics room.

## Targets

Steel, paper, dummy, pop-up, falling plate, recoil board. Size, height, side and distance can be set. Movement: sideways, up and down, near and far, random. Dummies wear 0 to 3 plates: a plate holds 50 and takes 70 % of each hit until it is used up; the share can be changed.

## Training

Free, accuracy, reaction, tracking, recoil, reload, long range, rapid. Each ends with a results screen. Bests are kept in `localStorage.pcmRange`.

## Equipment

All 20 items, 12 launchers and 3 underbarrel rounds. "Standard test" throws from the same point at the same mark with the same dummies, so items can be compared. Nothing is used up.

## Saved data

Only `pcmRange` is written (shots per gun, bests). Trial parts live in memory. The malfunction level and goggle type are the settings the old range already saved (`pcmGsJam`, `pcmNv`).

## Tests

`frontend/tests/range_facility_test.py`: 24 checks in emulated Chromium with a software renderer.

## Not done or not checked

- No real phone, Safari, Firefox or real graphics card.
- No weather.
- Sound was not listened to.
- Weapon coverage in the test is one gun of every class plus two conversions, not all 443.
- Keys of the proving ground are fixed; key binding exists only in the Gunsmith range.
