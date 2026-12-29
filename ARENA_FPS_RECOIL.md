# ARENA FPS: recoil of single weapons (v3.41)

Applies to ARENA FPS and the firing range. REALISM, Brawl, the campaign and the workshop range are unchanged. Source: `arsenal/src/arena/recoil.js`.

## What was there, what changed
| Before | Now |
|---|---|
| A camera knock by weapon class, the same for a whole class, always straight up and back again | One profile per firearm: a path up and to the side that can be learnt |
| Aimed fire widened the spread by chance (`gunplay.js`) | Half of that widening is left for the player. The other half is now the path, which he can pull against. Computer players keep the full spread and have no path, so they are as strong as before |
| The gun in the hands jumped sideways at random | It leans the way the view is really pushed |

Damage, rate, range, capacity, reload and movement speed are the same numbers as before.

## Where a profile comes from
1. The kind of gun: automatic guns by climb per second, others by shot. Machine pistols and revolvers are kinds of their own.
2. Its own numbers in the catalogue: damage, rate, magazine.
3. Its signature. For about 110 guns that are known for something it is set by hand (last column of the tables). For the rest it is drawn from the weapon's name, always the same. These are chosen to feel different, **not measured from real firearms**.

No two of the 400 weapons have the same ten-shot path.

## In play
- The view is pushed, and the bullet follows the view. It moves within a few hundredths of a second, never in one jump, and comes back only after firing stops.
- Pulling the mouse or thumb against it uses it up, so the view does not sink afterwards.
- Climb grows over the first shots, then flattens in long fire, while the sideways movement goes on.
- Crouching: 84 %. At full speed: 116 %. In the air: 125 %. Prone: 66 %, on the back 112 %. Thumbs: 85 %. Hip fire goes by kind, and landing and sprinting count, since v4.48 (below).

## Parts
Compensator: less climb, a little more sideways. Brake: softer push, comes back a little slower. Suppressor: evens out. Upright grip: climb. Precision grip: sideways. Hand stop: comes back faster, holds less. Heavy stock: first shot and coming back. Long or heavy barrel: less climb, slower back. Short barrel: the reverse. All parts together take at most about 30 % of the climb.

## Firing range
Recoil page: every string of shots on the board with its rise after 3 and 10 rounds, side, posture, build name and the measured time until the view is back. All of it is measured from real hits. The configured values stand below, marked as such.

## Tests
- `node arsenal/tools/arena_recoil_check.mjs $PWD`: 11 checks over all 400 weapons.
- `frontend/tests/arena_recoil_test.py`: 10 checks in the real page, including one shot from each of the 388 guns.
- Emulated Chromium only. Nobody has played it yet, so whether it feels right is open.

## The gun itself (v4.20)
Two systems that work together but never mix. **View** (`recoil.js`, above): small, learnable, the bullet follows it. **Gun** (`arsenal/src/kick.js`): what is seen in the hands; it cannot change a hit.

Before, the gun moved about 6 mm from the hip and 2 mm at the eye, one size for a whole class. Now, mean of one shot, measured by the check below:

| Kind | Back, hip cm | Muzzle up, hip ° | Back, aiming cm | Up, aiming ° |
|---|---|---|---|---|
| SMG | 1.6 | 1.2 | 0.9 | 0.26 |
| Assault rifle | 2.6 | 2.0 | 1.3 | 0.37 |
| Battle rifle | 3.5 | 3.0 | 2.1 | 0.67 |
| Machine gun | 2.4 | 1.3 | 1.5 | 0.32 |
| Marksman rifle | 3.5 | 3.0 | 2.1 | 0.75 |
| Sniper rifle | 5.9 | 4.6 | 3.3 | 1.34 |
| Shotgun | 5.7 | 5.9 | 3.5 | 1.97 |
| Pistol / automatic pistol / revolver | 2.2 / 2.2 / 2.9 | 6.9 / 4.5 / 9.7 | 1.5 / 1.4 / 1.9 | 1.8 / 1.0 / 2.8 |

- Strength of the single gun comes from its profile above (round, rate, parts fitted, what it is known for); speed of settling from its recovery and weight.
- Each shot is a push of its own on a damped movement solved exactly for the time passed: within 2 % at 30, 60 and 144 pictures a second. Swings past rest by less than 4 %. No chance in it: shot n of a gun is always the same.
- Long fire also builds up a push into the shoulder; it lets go in 0.2–0.6 s after the trigger is released.
- At the eye the muzzle is back on the line before the next round leaves (worst automatic gun 0.04°), so the sight does not point past the place that is hit. The gun is held softly off the eye and never comes closer than 60 % of its normal distance.
- Crouching and lying less, in the air and without gravity more. "Less motion" cuts it to 35 %.
- Moving parts: bolts, slides, cylinders, pumps, bolt handles were there already. New: barrel and brake of the Barrett M82, XM109 and GM6 come back into the frame. Handles that stand still on the real gun stand still.
- Tests: `node arsenal/tools/arena_kick_check.mjs` (16, all 401 guns), `frontend/tests/arena_kick_test.py` (16, twelve guns in a match). Emulated browser, not judged by a player on a phone.
- There is no online play in the game, so nothing was tested for latency. Hits never read this file, so a remote gun's movement could not affect them.

## Aim, gun, camera, return (v4.48)
A shot now has four parts, each its own code. Only the first can change where a bullet goes.

| Part | File | What it does |
|---|---|---|
| Aim | `src/arena/recoil.js` | turns the view, the bullet follows it |
| Gun | `src/kick.js` | moves the gun in the hands |
| Camera | `src/shotcam.js`, new | leans the picture about its own middle and gives a few millimetres back along the line of sight. The middle of the picture stays the aim and the field of view is not touched, both measured in a match |
| Return | `recoil.js` | starts gently after the last shot; full pace after 0.14 s on automatic guns, 0.03 to 0.05 s on guns fired shot by shot |

New numbers of a profile: `hipU`, `hipS` (hip fire by kind: a machine gun wanders sideways 1.35 ×, an SMG climbs 0.82 ×), `ph9` (the round, from the energy and speed in `src/audio/profiles.js`, −6 % to +7 %, a support beside the game's own numbers), `ease`. After the point where the climb flattens, long fire wanders up to a third more sideways. Just landed: up to +30 %. Just out of a sprint: up to +16 % for about 0.2 s. The time to raise the sight and the first shot's accuracy are unchanged, so quick scoping is as before.

Eight weapons, one per kind, were tuned first. All 500 use the same code and were checked by numbers. **They were not looked at one by one.** The camera leans under 1.5° and gives under 2 cm on any of them, and does nothing with "less motion".

| Weapon | First shot ° | Whole magazine, highest ° | Back after s | Gun, aiming ° | Camera, back mm |
|---|---|---|---|---|---|
| Glock 17 | 0.45 | 0.7 | 0.32 | 1.34 | 0.9 |
| HK MP5A3 | 0.13 | 4.4 | 0.41 | 0.23 | 0.7 |
| Colt M4A1 | 0.20 | 5.1 | 0.45 | 0.33 | 1.2 |
| FN SCAR-H | 0.51 | 9.3 | 0.60 | 0.84 | 2.5 |
| M60 | 0.25 | 8.7 | 0.73 | 0.39 | 2.2 |
| Remington 870 | 2.28 | 2.5 | 0.67 | 2.06 | 5.3 |
| SKS | 0.73 | 2.7 | 0.48 | 0.61 | 2.4 |
| AI AWM | 2.47 | 2.5 | 0.65 | 1.47 | 5.2 |

Against v4.47 the aimed climb of every kind is the same in the middle (0.98 to 1.02 ×, automatic pistols a little more); single guns differ by up to about a tenth. From the hip marksman and sniper rifles, shotguns, machine guns and launchers push about 15 to 28 % more than before.

Cost of the camera part: about 0.04 µs a picture (Node, this machine). No real phone or graphics card was measured. **Weights** are the game's classes, not the measured weight of each gun. **Online:** the game has none, so nothing about it was tested.

**Recoil lab** (developers): with the developer console on, ARENA FPS, SETTINGS, RECOIL LAB. Two weapons or builds side by side, eight postures, hip or aimed, one shot to 100; aim, gun and camera drawn apart. It runs the code of the match (`src/arena/reclab.js`). Players without the console do not see it.

Tests: `node arsenal/tools/arena_shotcam_check.mjs $PWD` (10, all weapons), `frontend/tests/arena_shotcam_test.py` (17, in a match and in the lab).

## All weapons

### Assault rifles

| Weapon | Up per shot ° | Side ° | Leans | After 10 shots, up / right ° | First shot | Strongest after / flat after | Chance | Waits, back per s | Known for |
|---|---|---|---|---|---|---|---|---|---|
| FN F2000 Tactical | 0.26 | 0.11 | left 23 | 3.1 / -0.2 | 80% | 3 / 11 | 29% | 0.14 s, 7.4 | bullpup|
| FAMAS Valorisé | 0.31 | 0.15 | left 54 | 3.4 / -0.7 | 52% | 4 / 7 | 32% | 0.15 s, 7.7 | very fast, weight at the shoulder|
| TR-76 Geist | 0.33 | 0.10 | left 60 | 3.7 / -0.5 | 80% | 4 / 7 | 27% | 0.14 s, 7.0 | |
| SIG SG 550 | 0.23 | 0.08 | even | 2.6 / 0.0 | 80% | 4 / 11 | 21% | 0.14 s, 7.7 | heavy, precise|
| OTs-14 Groza | 0.33 | 0.09 | left 48 | 3.8 / -0.5 | 80% | 4 / 10 | 28% | 0.14 s, 7.3 | |
| QBZ-95 | 0.32 | 0.12 | right 58 | 3.6 / 0.5 | 80% | 4 / 8 | 27% | 0.14 s, 6.9 | |
| FAMAS F1 | 0.27 | 0.16 | left 51 | 3.0 / -0.7 | 52% | 4 / 9 | 28% | 0.14 s, 7.3 | very fast, weight at the shoulder|
| ShAK-12 | 0.31 | 0.16 | left 49 | 3.5 / -0.6 | 80% | 4 / 7 | 27% | 0.14 s, 7.0 | |
| IWI Tavor CTAR-21 | 0.27 | 0.14 | right 57 | 3.1 / 0.6 | 80% | 4 / 11 | 25% | 0.14 s, 6.7 | |
| Hyeon Burst | 0.33 | 0.14 | right 46 | 3.5 / 0.6 | 80% | 4 / 10 | 28% | 0.14 s, 7.1 | |
| DS20 Mirage | 0.31 | 0.12 | left 39 | 3.4 / -0.5 | 80% | 4 / 10 | 29% | 0.15 s, 7.3 | |
| ArmaLite AR-18 | 0.31 | 0.11 | right 39 | 3.3 / 0.2 | 80% | 4 / 7 | 31% | 0.14 s, 7.7 | |
| M16A3 | 0.29 | 0.11 | right 23 | 3.2 / 0.2 | 80% | 4 / 9 | 30% | 0.15 s, 7.8 | long barrel, straight stock|
| FAMAS G2 FELIN | 0.26 | 0.15 | left 46 | 2.8 / -0.5 | 52% | 4 / 10 | 29% | 0.14 s, 7.5 | very fast, weight at the shoulder|
| AN-94 (MW19) | 0.26 | 0.12 | right 59 | 2.7 / 0.6 | 28% | 6 / 10 | 22% | 0.14 s, 7.2 | the first two leave before it moves|
| Axion | 0.35 | 0.12 | left 15 | 4.0 / -0.1 | 80% | 5 / 10 | 31% | 0.14 s, 7.5 | |
| Cronen Osprey | 0.25 | 0.10 | left 47 | 2.9 / -0.3 | 80% | 4 / 10 | 32% | 0.14 s, 7.8 | |
| SIG MCX (BO7) | 0.26 | 0.13 | right 50 | 3.0 / 0.6 | 80% | 5 / 11 | 24% | 0.14 s, 6.7 | |
| MXR-17 | 0.32 | 0.10 | even | 3.6 / -0.0 | 80% | 5 / 10 | 36% | 0.14 s, 8.2 | |
| Peacekeeper Mk1 | 0.29 | 0.10 | right 62 | 3.3 / 0.4 | 80% | 4 / 10 | 35% | 0.15 s, 8.1 | |
| EGRT-17 | 0.26 | 0.14 | left 20 | 3.0 / -0.2 | 80% | 3 / 10 | 33% | 0.14 s, 8.0 | |
| Maddox RFB | 0.32 | 0.12 | left 18 | 3.7 / -0.2 | 80% | 4 / 8 | 33% | 0.15 s, 7.8 | |
| X9 Maverick | 0.29 | 0.14 | left 39 | 3.3 / -0.4 | 80% | 3 / 9 | 28% | 0.14 s, 7.2 | |
| MK35 ISR | 0.29 | 0.16 | left 34 | 3.3 / -0.4 | 80% | 4 / 9 | 27% | 0.14 s, 7.0 | |
| TKB-022PM | 0.26 | 0.18 | right 56 | 2.9 / 0.7 | 80% | 4 / 7 | 30% | 0.14 s, 7.4 | very short, everything at the back|
| AN-94 (MWIII) | 0.28 | 0.13 | right 56 | 3.1 / 0.5 | 28% | 5 / 10 | 25% | 0.14 s, 7.9 | the first two leave before it moves|
| HK G36 | 0.24 | 0.10 | right 18 | 2.8 / 0.3 | 80% | 4 / 9 | 32% | 0.14 s, 7.8 | soft gas system|
| QBZ-97 | 0.28 | 0.14 | left 27 | 3.2 / -0.3 | 80% | 4 / 9 | 28% | 0.14 s, 7.3 | |
| Remington ACR | 0.27 | 0.12 | even | 3.0 / 0.1 | 80% | 5 / 10 | 35% | 0.14 s, 8.5 | |
| BAL-27 | 0.28 | 0.13 | right 18 | 3.2 / 0.2 | 80% | 4 / 8 | 34% | 0.14 s, 8.2 | |
| M4A1 Block III | 0.23 | 0.11 | left 28 | 2.6 / -0.2 | 80% | 4 / 7 | 28% | 0.14 s, 8.1 | light, straight stock|
| FN SCAR-L | 0.30 | 0.13 | right 39 | 3.3 / 0.3 | 80% | 5 / 8 | 30% | 0.15 s, 7.5 | slow, heavy carrier|
| HK HK93A2 / HK33 | 0.25 | 0.13 | even | 2.9 / 0.1 | 80% | 3 / 8 | 27% | 0.14 s, 7.1 | |
| Steyr AUG A3 | 0.24 | 0.09 | right 25 | 2.7 / 0.2 | 80% | 5 / 8 | 23% | 0.14 s, 7.3 | weight at the shoulder, grip in front|
| AAC Honey Badger | 0.34 | 0.15 | right 45 | 3.9 / 0.6 | 80% | 3 / 7 | 31% | 0.14 s, 7.7 | |
| B&T APC556 | 0.29 | 0.12 | even | 3.2 / 0.1 | 80% | 5 / 7 | 31% | 0.14 s, 7.5 | |
| SIG MCX (MWII) | 0.34 | 0.12 | left 29 | 3.8 / -0.3 | 80% | 4 / 7 | 27% | 0.15 s, 6.9 | |
| Colt Model 723 | 0.25 | 0.13 | right 64 | 2.8 / 0.5 | 80% | 3 / 7 | 33% | 0.14 s, 8.0 | |
| HK HK433 | 0.27 | 0.14 | right 13 | 3.1 / 0.1 | 80% | 5 / 9 | 30% | 0.14 s, 7.6 | |
| Colt M4A1 | 0.26 | 0.11 | left 28 | 2.8 / -0.2 | 80% | 5 / 7 | 30% | 0.14 s, 8.3 | light, straight stock|
| SIG MCX (MW19) | 0.24 | 0.10 | left 24 | 2.8 / -0.3 | 80% | 3 / 9 | 31% | 0.14 s, 7.8 | |
| IWI Galil ACE | 0.34 | 0.13 | right 39 | 3.9 / 0.5 | 80% | 4 / 9 | 27% | 0.15 s, 6.9 | |
| SIG SG 551 | 0.23 | 0.08 | right 14 | 2.7 / 0.1 | 80% | 4 / 11 | 22% | 0.14 s, 7.9 | heavy, precise|
| VX Compact | 0.27 | 0.14 | left 53 | 3.0 / -0.5 | 80% | 5 / 7 | 26% | 0.14 s, 6.8 | |
| AK-105 | 0.30 | 0.09 | right 22 | 3.4 / 0.2 | 80% | 5 / 8 | 35% | 0.14 s, 9.2 | modern stock in line with the bore|
| AKS-74U | 0.24 | 0.14 | left 32 | 2.8 / -0.4 | 80% | 5 / 10 | 32% | 0.14 s, 7.7 | large brake: little climb, more sideways|
| HS Produkt VHS-K2 | 0.31 | 0.11 | right 39 | 3.5 / 0.3 | 80% | 5 / 8 | 24% | 0.14 s, 6.5 | |
| M13C | 0.31 | 0.12 | right 18 | 3.6 / 0.2 | 80% | 5 / 11 | 34% | 0.14 s, 7.9 | |
| CETME Model L | 0.33 | 0.10 | right 36 | 3.8 / 0.3 | 80% | 4 / 11 | 28% | 0.14 s, 7.1 | long, high stock|
| AS Val | 0.29 | 0.08 | right 21 | 3.3 / 0.1 | 64% | 3 / 11 | 30% | 0.13 s, 7.4 | heavy slow bullet, short|
| Han 86 | 0.28 | 0.10 | right 21 | 3.2 / 0.1 | 80% | 4 / 7 | 24% | 0.14 s, 6.5 | |
| AK-12K | 0.31 | 0.12 | right 23 | 3.5 / 0.1 | 80% | 4 / 8 | 28% | 0.14 s, 8.0 | modern stock in line with the bore|
| AK-74N | 0.28 | 0.17 | left 26 | 3.1 / -0.6 | 80% | 5 / 9 | 29% | 0.15 s, 7.2 | large brake: little climb, more sideways|
| FG 42 | 0.30 | 0.14 | right 20 | 3.4 / 0.1 | 80% | 4 / 8 | 34% | 0.14 s, 8.2 | |
| CZ 805 BREN A2 | 0.30 | 0.12 | even | 3.4 / 0.0 | 80% | 4 / 7 | 35% | 0.14 s, 8.3 | |
| STG44 | 0.31 | 0.09 | right 18 | 3.6 / 0.1 | 80% | 3 / 11 | 31% | 0.14 s, 7.6 | slow and heavy|
| AK-103 | 0.44 | 0.13 | right 45 | 4.9 / 0.4 | 80% | 4 / 7 | 29% | 0.15 s, 7.1 | 7.62 behind a brake|
| Galil ACE | 0.29 | 0.09 | right 58 | 3.2 / 0.4 | 80% | 4 / 7 | 30% | 0.14 s, 7.4 | |
| FN FAL | 0.39 | 0.12 | right 23 | 4.5 / 0.3 | 80% | 4 / 10 | 31% | 0.14 s, 7.6 | long, high stock|
| FN SCAR-H | 0.30 | 0.09 | right 23 | 3.4 / 0.2 | 80% | 4 / 9 | 32% | 0.14 s, 7.9 | full power, heavy carrier|
| AK-47 | 0.53 | 0.18 | right 51 | 6.0 / 0.9 | 84% | 4 / 8 | 31% | 0.15 s, 7.3 | long stroke, 7.62: up and to the right|
| MK18 CQBR | 0.24 | 0.11 | left 23 | 2.8 / -0.2 | 80% | 4 / 9 | 32% | 0.14 s, 8.7 | light, straight stock|
| M16A4 | 0.29 | 0.10 | right 18 | 3.2 / 0.2 | 80% | 3 / 10 | 30% | 0.15 s, 7.8 | long barrel, straight stock|
| C7A2 | 0.30 | 0.12 | even | 3.3 / -0.0 | 80% | 4 / 7 | 32% | 0.14 s, 7.8 | |
| SIG MCX Rattler | 0.30 | 0.13 | right 69 | 3.5 / 0.7 | 80% | 4 / 9 | 25% | 0.14 s, 6.7 | |
| HK G36K | 0.26 | 0.12 | right 27 | 2.9 / 0.3 | 80% | 4 / 10 | 29% | 0.14 s, 7.3 | soft gas system|
| HK G36C | 0.25 | 0.11 | right 31 | 2.8 / 0.3 | 80% | 5 / 8 | 31% | 0.14 s, 7.7 | soft gas system|
| AK-104 | 0.37 | 0.16 | right 26 | 4.3 / 0.3 | 80% | 3 / 10 | 25% | 0.15 s, 7.2 | modern stock in line with the bore|
| HK HK416 | 0.27 | 0.10 | right 21 | 3.1 / 0.2 | 80% | 3 / 10 | 29% | 0.14 s, 7.4 | heavy piston group|
| Daewoo K2 | 0.32 | 0.14 | right 17 | 3.7 / 0.4 | 80% | 4 / 9 | 36% | 0.14 s, 8.3 | |
| Daewoo K1A | 0.29 | 0.09 | right 25 | 3.2 / 0.1 | 80% | 5 / 11 | 36% | 0.14 s, 8.5 | |
| Type 88 | 0.29 | 0.11 | right 39 | 3.3 / 0.4 | 80% | 3 / 8 | 32% | 0.15 s, 7.8 | |
| C8A3 | 0.26 | 0.11 | left 37 | 3.0 / -0.3 | 80% | 5 / 9 | 30% | 0.14 s, 8.3 | light, straight stock|
| C25 | 0.30 | 0.14 | left 41 | 3.4 / -0.6 | 80% | 5 / 10 | 26% | 0.14 s, 6.9 | |
| M231 | 0.21 | 0.10 | left 58 | 2.4 / -0.6 | 80% | 5 / 13 | 25% | 0.13 s, 7.0 | |
| HK M38A7 | 0.25 | 0.09 | right 15 | 2.9 / 0.0 | 80% | 3 / 8 | 31% | 0.14 s, 7.6 | heavy piston group|
| L85A2 | 0.26 | 0.14 | right 67 | 2.9 / 0.7 | 80% | 5 / 7 | 27% | 0.14 s, 7.1 | |
| L22A2 | 0.27 | 0.12 | right 42 | 3.1 / 0.5 | 80% | 4 / 9 | 31% | 0.14 s, 7.8 | |
| EF88 | 0.23 | 0.08 | right 19 | 2.7 / 0.1 | 80% | 3 / 10 | 23% | 0.14 s, 7.4 | weight at the shoulder, grip in front|
| AK-15 | 0.39 | 0.12 | right 38 | 4.5 / 0.4 | 80% | 3 / 8 | 30% | 0.14 s, 7.3 | 7.62 behind a brake|
| AK-19 | 0.27 | 0.10 | right 26 | 3.0 / 0.2 | 80% | 5 / 10 | 26% | 0.14 s, 7.6 | modern stock in line with the bore|
| VHS-D2 | 0.30 | 0.15 | left 50 | 3.5 / -0.7 | 80% | 3 / 9 | 34% | 0.14 s, 8.1 | |
| Stoner 63A | 0.32 | 0.16 | left 59 | 3.6 / -0.7 | 80% | 4 / 9 | 27% | 0.14 s, 7.0 | |
| Hornbill KR6 | 0.23 | 0.10 | left 12 | 2.6 / 0.0 | 80% | 4 / 8 | 28% | 0.14 s, 7.4 | caseless, weight over the shoulder|
| Monsoon A3 | 0.28 | 0.11 | right 22 | 3.2 / 0.3 | 80% | 4 / 8 | 31% | 0.14 s, 7.8 | straight line from butt to bore|
| Ionfall C11 | 0.24 | 0.17 | right 42 | 2.7 / 0.4 | 80% | 4 / 7 | 20% | 0.15 s, 6.5 | no powder, but a pulsing field|
| Whisperline S4 | 0.20 | 0.09 | left 42 | 2.3 / -0.3 | 80% | 3 / 7 | 31% | 0.14 s, 8.8 | long sleeve full of gas|
| Sleeper 47 | 0.47 | 0.15 | right 45 | 5.3 / 0.4 | 88% | 4 / 7 | 30% | 0.15 s, 7.4 | heavy action, high stock|
| Twinrail H2 | 0.26 | 0.10 | right 36 | 2.9 / 0.3 | 80% | 5 / 7 | 32% | 0.14 s, 7.3 | weight of the rail in front|
| Shuttle K2 | 0.26 | 0.10 | left 30 | 2.9 / -0.2 | 80% | 5 / 102 | 28% | 0.13 s, 7.5 | light bolt in high gear|
| Taphan B7 | 0.33 | 0.18 | right 26 | 3.8 / 0.4 | 80% | 4 / 8 | 30% | 0.15 s, 7.4 | steel hanging under the barrel|
| ARX-9 Splinter | 0.27 | 0.10 | left 58 | 3.2 / -0.5 | 80% | 3 / 10 | 26% | 0.14 s, 7.1 | |
| KX-40 Breacher | 0.27 | 0.14 | left 21 | 3.1 / -0.2 | 80% | 4 / 10 | 26% | 0.14 s, 6.9 | |
| Raven Shift | 0.24 | 0.12 | left 41 | 2.7 / -0.3 | 80% | 4 / 10 | 24% | 0.14 s, 6.9 | |
| Cryox-3 Frostline | 0.30 | 0.18 | left 69 | 3.5 / -1.0 | 80% | 4 / 9 | 26% | 0.15 s, 6.8 | |
| Phantom-6 Echo | 0.29 | 0.10 | left 65 | 3.4 / -0.6 | 80% | 4 / 10 | 35% | 0.14 s, 8.5 | |
| Sable-4 Wraith | 0.25 | 0.12 | even | 2.7 / -0.1 | 80% | 4 / 12 | 27% | 0.13 s, 7.0 | |
| M1 Carbine | 0.51 | 0.20 | right 69 | 5.6 / 0.9 | 80% | 3 / 6 | 31% | 0.17 s, 7.5 | |

### Submachine guns

| Weapon | Up per shot ° | Side ° | Leans | After 10 shots, up / right ° | First shot | Strongest after / flat after | Chance | Waits, back per s | Known for |
|---|---|---|---|---|---|---|---|---|---|
| PPSh-41 | 0.16 | 0.14 | right 13 | 1.8 / 0.2 | 70% | 5 / 16 | 38% | 0.11 s, 9.2 | heavy gun, very fast|
| Wz. 55 Striga | 0.27 | 0.13 | left 15 | 3.0 / -0.1 | 70% | 4 / 10 | 32% | 0.12 s, 8.2 | |
| CMMG Four Six | 0.22 | 0.09 | left 49 | 2.4 / -0.3 | 70% | 6 / 13 | 31% | 0.12 s, 8.2 | |
| Bizon (MWII) | 0.18 | 0.11 | right 19 | 2.0 / 0.2 | 70% | 5 / 16 | 35% | 0.12 s, 8.5 | full magazine under the barrel|
| Bizon (BOCW) | 0.17 | 0.09 | right 18 | 1.9 / 0.2 | 70% | 6 / 11 | 33% | 0.12 s, 8.4 | full magazine under the barrel|
| Bizon (MW19) | 0.16 | 0.09 | right 14 | 1.8 / 0.0 | 70% | 4 / 17 | 38% | 0.11 s, 8.9 | full magazine under the barrel|
| Dravec 45 | 0.24 | 0.12 | left 67 | 2.8 / -0.7 | 70% | 4 / 13 | 31% | 0.11 s, 8.1 | |
| Ryden 45K | 0.25 | 0.10 | left 21 | 2.8 / -0.2 | 70% | 5 / 12 | 41% | 0.11 s, 9.3 | |
| REV-46 | 0.26 | 0.12 | right 23 | 2.9 / 0.3 | 70% | 5 / 12 | 40% | 0.12 s, 9.4 | |
| Sturmwolf 45 | 0.25 | 0.10 | left 48 | 2.8 / -0.4 | 70% | 4 / 10 | 32% | 0.12 s, 8.2 | |
| HK UMP45 | 0.26 | 0.09 | right 21 | 2.9 / 0.2 | 70% | 5 / 11 | 34% | 0.12 s, 8.5 | slow, .45|
| Beretta PMX | 0.19 | 0.13 | left 65 | 2.2 / -0.7 | 70% | 4 / 14 | 37% | 0.11 s, 8.9 | |
| B&T APC45 | 0.29 | 0.13 | even | 3.3 / 0.2 | 70% | 5 / 12 | 36% | 0.12 s, 8.9 | |
| Lachmann Shroud | 0.26 | 0.10 | even | 2.9 / -0.0 | 70% | 4 / 11 | 35% | 0.12 s, 8.8 | |
| Milano 821 | 0.25 | 0.11 | right 31 | 2.8 / 0.2 | 70% | 5 / 10 | 33% | 0.11 s, 8.4 | |
| KSP 45 | 0.21 | 0.10 | left 38 | 2.4 / -0.4 | 70% | 4 / 13 | 32% | 0.11 s, 8.2 | |
| LWRC SMG-45 | 0.25 | 0.09 | right 62 | 2.8 / 0.5 | 70% | 5 / 11 | 38% | 0.12 s, 9.2 | |
| Gremlin | 0.27 | 0.10 | left 22 | 3.0 / -0.2 | 70% | 6 / 10 | 32% | 0.11 s, 8.1 | |
| Kogot-7 | 0.28 | 0.11 | right 41 | 3.1 / 0.3 | 70% | 4 / 9 | 42% | 0.12 s, 9.8 | |
| Kel-Tec P50 | 0.21 | 0.08 | left 33 | 2.4 / -0.3 | 70% | 6 / 13 | 40% | 0.12 s, 9.6 | |
| Vector (MWII) | 0.12 | 0.11 | even | 1.3 / -0.1 | 70% | 5 / 10 | 36% | 0.11 s, 10.1 | the bolt runs downwards|
| Ingram MAC-10 | 0.31 | 0.15 | right 31 | 3.5 / 0.4 | 70% | 4 / 11 | 46% | 0.11 s, 8.8 | tiny and very fast|
| OTs-9 | 0.24 | 0.10 | left 61 | 2.7 / -0.4 | 70% | 5 / 11 | 37% | 0.11 s, 8.8 | |
| LAPA SM Modelo 3 | 0.25 | 0.09 | left 27 | 2.8 / -0.3 | 70% | 5 / 10 | 36% | 0.11 s, 9.0 | |
| Intratec TEC-9 | 0.25 | 0.11 | left 36 | 2.8 / -0.3 | 70% | 4 / 10 | 38% | 0.11 s, 9.0 | |
| IMI Uzi (MW19) | 0.21 | 0.13 | left 42 | 2.3 / -0.5 | 70% | 6 / 10 | 38% | 0.12 s, 9.2 | heavy open bolt|
| Vector (MW19) | 0.12 | 0.10 | even | 1.3 / -0.2 | 70% | 5 / 15 | 36% | 0.11 s, 10.2 | the bolt runs downwards|
| ISO Nightshade | 0.23 | 0.10 | left 23 | 2.5 / -0.2 | 70% | 6 / 10 | 39% | 0.12 s, 9.2 | |
| MPC-25 | 0.24 | 0.14 | right 56 | 2.7 / 0.6 | 70% | 4 / 13 | 39% | 0.11 s, 9.4 | |
| Razor 9mm | 0.24 | 0.12 | right 32 | 2.8 / 0.3 | 70% | 4 / 9 | 30% | 0.12 s, 7.7 | |
| RK-9 | 0.26 | 0.09 | even | 2.9 / 0.1 | 70% | 4 / 12 | 38% | 0.12 s, 9.0 | |
| HK MP5 (BO6) | 0.19 | 0.09 | right 16 | 2.1 / 0.1 | 70% | 6 / 11 | 26% | 0.12 s, 9.2 | closed roller bolt|
| IWI Uzi Pro | 0.28 | 0.13 | left 27 | 3.2 / -0.2 | 70% | 4 / 12 | 38% | 0.12 s, 9.1 | light and fast|
| CMMG MkG | 0.25 | 0.15 | right 26 | 2.8 / 0.2 | 70% | 5 / 13 | 33% | 0.12 s, 8.4 | |
| IMI Uzi (MWIII) | 0.21 | 0.13 | left 42 | 2.3 / -0.5 | 70% | 5 / 10 | 38% | 0.12 s, 9.2 | heavy open bolt|
| CZ EVO 3 (MWIII) | 0.23 | 0.13 | left 26 | 2.6 / -0.2 | 70% | 6 / 9 | 34% | 0.11 s, 8.5 | light, very fast|
| HK UMP9 | 0.24 | 0.08 | right 22 | 2.8 / 0.2 | 70% | 4 / 11 | 38% | 0.11 s, 9.1 | slow, .45|
| Tavor 9mm | 0.20 | 0.12 | right 14 | 2.2 / 0.1 | 70% | 6 / 11 | 38% | 0.11 s, 9.0 | |
| MX9 | 0.24 | 0.11 | left 15 | 2.6 / -0.2 | 70% | 5 / 10 | 34% | 0.12 s, 8.4 | |
| HK MP7 (MWII) | 0.15 | 0.09 | right 23 | 1.8 / 0.1 | 70% | 4 / 14 | 37% | 0.11 s, 9.1 | light round|
| HK MP5 (MWII) | 0.17 | 0.08 | even | 1.9 / 0.0 | 70% | 4 / 13 | 25% | 0.11 s, 9.2 | closed roller bolt|
| AR-57 | 0.22 | 0.12 | right 13 | 2.5 / 0.2 | 70% | 5 / 13 | 36% | 0.12 s, 8.6 | |
| SIG Sauer MPX | 0.20 | 0.09 | right 15 | 2.3 / 0.1 | 70% | 4 / 9 | 38% | 0.11 s, 9.1 | gas operated|
| ISO 9mm | 0.22 | 0.12 | right 25 | 2.4 / 0.1 | 70% | 5 / 12 | 36% | 0.12 s, 8.9 | |
| AKS-74U | 0.20 | 0.13 | left 30 | 2.3 / -0.3 | 70% | 6 / 10 | 38% | 0.12 s, 9.1 | large brake: little climb, more sideways|
| LC10 | 0.21 | 0.08 | even | 2.3 / -0.1 | 70% | 5 / 9 | 35% | 0.11 s, 8.5 | |
| HK MP5A3 | 0.19 | 0.09 | right 13 | 2.1 / 0.2 | 70% | 5 / 11 | 28% | 0.12 s, 9.4 | closed roller bolt|
| CZ EVO 3 (MW19) | 0.23 | 0.12 | left 18 | 2.5 / -0.1 | 70% | 6 / 13 | 38% | 0.11 s, 9.0 | light, very fast|
| B&T APC9 | 0.25 | 0.13 | even | 2.8 / -0.1 | 70% | 5 / 14 | 31% | 0.12 s, 8.1 | |
| X-58 Nyx | 0.26 | 0.09 | right 30 | 2.9 / 0.2 | 70% | 6 / 10 | 36% | 0.12 s, 8.7 | |
| Carbon 57 | 0.21 | 0.15 | even | 2.4 / -0.2 | 70% | 4 / 13 | 30% | 0.12 s, 8.0 | |
| CZ EVO 3 | 0.26 | 0.14 | left 26 | 2.9 / -0.4 | 70% | 4 / 10 | 37% | 0.12 s, 8.8 | light, very fast|
| B&T MP9-N | 0.28 | 0.15 | right 35 | 3.1 / 0.4 | 70% | 6 / 11 | 38% | 0.12 s, 9.1 | |
| PP-19 Vityaz | 0.23 | 0.15 | left 68 | 2.6 / -0.9 | 70% | 6 / 12 | 43% | 0.12 s, 9.9 | |
| FN P90 (MWII) | 0.17 | 0.10 | right 37 | 1.9 / 0.3 | 70% | 4 / 11 | 36% | 0.11 s, 8.8 | light round, weight over the hand|
| Steyr AUG A3 | 0.25 | 0.13 | left 29 | 2.8 / -0.4 | 70% | 4 / 10 | 37% | 0.11 s, 8.8 | |
| FN P90 (MW19) | 0.19 | 0.12 | right 34 | 2.1 / 0.3 | 70% | 6 / 15 | 38% | 0.12 s, 9.0 | light round, weight over the hand|
| HK MP7 (MW19) | 0.16 | 0.10 | right 25 | 1.8 / 0.2 | 70% | 6 / 14 | 37% | 0.11 s, 9.0 | light round|
| HK MP5K | 0.17 | 0.09 | even | 2.0 / 0.0 | 70% | 4 / 13 | 28% | 0.11 s, 9.6 | closed roller bolt|
| Mini Uzi | 0.26 | 0.11 | left 38 | 2.9 / -0.4 | 70% | 6 / 13 | 36% | 0.11 s, 8.9 | light and fast|
| M3A1 | 0.32 | 0.16 | left 21 | 3.4 / -0.1 | 70% | 6 / 6 | 37% | 0.15 s, 8.7 | very slow, very heavy bolt|
| MGV-176 | 0.15 | 0.10 | left 42 | 1.7 / -0.3 | 70% | 6 / 11 | 31% | 0.11 s, 8.8 | |
| OTs-126 | 0.29 | 0.15 | right 36 | 3.2 / 0.5 | 70% | 6 / 10 | 29% | 0.12 s, 7.7 | |
| SMX-9 | 0.21 | 0.09 | even | 2.4 / 0.0 | 70% | 4 / 12 | 39% | 0.11 s, 9.2 | |
| RAMA 1130 | 0.19 | 0.07 | right 57 | 2.2 / 0.4 | 70% | 5 / 13 | 41% | 0.11 s, 9.8 | |
| FIVE-0 | 0.22 | 0.08 | left 43 | 2.5 / -0.3 | 70% | 4 / 13 | 34% | 0.11 s, 8.5 | |
| Arm Pistol | 0.28 | 0.18 | right 21 | 3.1 / 0.3 | 70% | 6 / 11 | 43% | 0.12 s, 9.5 | |
| Coilgun | 0.19 | 0.08 | left 13 | 2.1 / 0.0 | 70% | 5 / 11 | 34% | 0.11 s, 9.2 | |
| Colt 633 | 0.21 | 0.12 | left 59 | 2.3 / -0.5 | 70% | 5 / 11 | 31% | 0.11 s, 8.0 | |
| PDC-45 | 0.53 | 0.21 | right 29 | 5.8 / 0.3 | 70% | 5 / 7 | 34% | 0.15 s, 8.2 | |
| Stormcell V | 0.10 | 0.11 | even | 1.1 / -0.1 | 70% | 5 / 11 | 27% | 0.11 s, 10.9 | energy pulses, no bolt|
| Tuktuk 9R | 0.24 | 0.15 | left 38 | 2.6 / -0.5 | 70% | 5 / 11 | 46% | 0.11 s, 9.9 | light bolt, loose tube|
| Gecko PD5 | 0.14 | 0.10 | right 13 | 1.5 / 0.1 | 70% | 6 / 13 | 36% | 0.11 s, 10.6 | small caseless round|
| Mantis S2 | 0.18 | 0.09 | right 42 | 2.0 / 0.3 | 70% | 5 / 13 | 34% | 0.12 s, 9.0 | hand high in front|
| Static M3 | 0.19 | 0.13 | right 20 | 2.1 / 0.1 | 70% | 4 / 9 | 38% | 0.12 s, 10.3 | three pulses, no powder|
| VXR-12 Manticore | 0.22 | 0.14 | left 60 | 2.4 / -0.6 | 70% | 6 / 8 | 36% | 0.12 s, 9.1 | |
| Volt-22 Arc | 0.24 | 0.08 | left 56 | 2.7 / -0.3 | 70% | 6 / 10 | 38% | 0.11 s, 9.6 | |
| Horizon-40 Vector | 0.23 | 0.09 | even | 2.6 / 0.1 | 70% | 4 / 12 | 34% | 0.12 s, 8.7 | |
| Thompson M1A1 | 0.32 | 0.13 | left 49 | 3.5 / -0.7 | 70% | 6 / 11 | 42% | 0.12 s, 9.2 | |
| MP 40 | 0.37 | 0.23 | left 19 | 4.0 / -0.4 | 70% | 6 / 8 | 32% | 0.14 s, 8.0 | |
| Sten Mk II | 0.35 | 0.17 | left 23 | 3.8 / -0.1 | 70% | 6 / 8 | 42% | 0.14 s, 9.5 | |
| Type 100 | 0.31 | 0.10 | left 32 | 3.4 / -0.2 | 70% | 4 / 8 | 29% | 0.12 s, 7.7 | |
| Beretta MAB 38A | 0.32 | 0.13 | left 29 | 3.6 / -0.4 | 70% | 5 / 9 | 30% | 0.13 s, 7.6 | |
| PPS-43 | 0.28 | 0.18 | right 24 | 3.2 / 0.6 | 70% | 5 / 9 | 35% | 0.13 s, 8.6 | |
| Suomi KP-31 | 0.27 | 0.11 | even | 3.0 / 0.1 | 70% | 6 / 10 | 38% | 0.12 s, 8.9 | |
| Owen Gun | 0.32 | 0.14 | right 49 | 3.6 / 0.5 | 70% | 4 / 9 | 32% | 0.12 s, 7.9 | |
| MP 28 | 0.36 | 0.13 | right 42 | 4.0 / 0.4 | 70% | 5 / 8 | 31% | 0.13 s, 7.8 | |
| Lanchester Mk I | 0.28 | 0.14 | right 21 | 3.0 / 0.3 | 70% | 6 / 7 | 41% | 0.13 s, 9.2 | |
| PPD-40 | 0.27 | 0.14 | left 44 | 3.0 / -0.4 | 70% | 5 / 11 | 36% | 0.12 s, 8.7 | |

### Battle rifles

| Weapon | Up per shot ° | Side ° | Leans | After 10 shots, up / right ° | First shot | Strongest after / flat after | Chance | Waits, back per s | Known for |
|---|---|---|---|---|---|---|---|---|---|
| SIG MCX-SPEAR | 0.63 | 0.15 | right 24 | 7.3 / 0.2 | 95% | 3 / 8 | 26% | 0.18 s, 6.0 | high pressure round|
| Patriot XMR | 0.50 | 0.13 | right 30 | 5.5 / 0.1 | 95% | 3 / 6 | 29% | 0.18 s, 6.6 | |
| ACR .450 | 0.49 | 0.23 | right 68 | 5.4 / 1.3 | 95% | 3 / 6 | 29% | 0.18 s, 6.4 | |
| CZ BREN 2 BR | 0.46 | 0.12 | even | 5.3 / -0.0 | 95% | 3 / 7 | 25% | 0.18 s, 5.7 | |
| Beretta ARX200 | 0.46 | 0.20 | right 50 | 5.4 / 0.9 | 95% | 2 / 8 | 31% | 0.19 s, 6.8 | |
| HCAR | 0.49 | 0.23 | right 36 | 5.6 / 0.4 | 95% | 3 / 8 | 22% | 0.18 s, 5.4 | |
| HK HK91A2 | 0.59 | 0.14 | left 16 | 6.7 / -0.0 | 95% | 3 / 7 | 25% | 0.18 s, 5.9 | hard roller bolt|
| M14 | 0.64 | 0.14 | right 39 | 7.3 / 0.4 | 95% | 3 / 7 | 27% | 0.18 s, 5.4 | full power, high stock|
| FN SCAR-H | 0.54 | 0.14 | right 18 | 6.2 / 0.3 | 95% | 3 / 8 | 25% | 0.18 s, 5.9 | full power, heavy carrier|
| FTAC Recon | 0.64 | 0.15 | left 32 | 7.4 / -0.3 | 95% | 2 / 7 | 31% | 0.19 s, 6.6 | |
| Cronen Squall | 0.57 | 0.17 | right 29 | 6.6 / 0.2 | 95% | 3 / 8 | 25% | 0.19 s, 5.8 | |
| SA58 SPR | 0.60 | 0.20 | left 62 | 6.6 / -0.9 | 95% | 3 / 6 | 28% | 0.19 s, 6.0 | |
| Banyan BR8 | 0.66 | 0.17 | right 25 | 7.3 / 0.2 | 95% | 3 / 6 | 26% | 0.19 s, 5.9 | full power, heavy barrel|
| Lodestone G7 | 0.68 | 0.16 | left 21 | 7.5 / -0.2 | 95% | 3 / 6 | 26% | 0.22 s, 4.7 | one hard push from the magnets|
| Estuary R4 | 0.65 | 0.16 | right 16 | 7.2 / 0.4 | 100% | 3 / 6 | 27% | 0.20 s, 6.0 | heavy sleeve at the muzzle|
| Helix Paradox | 0.43 | 0.18 | right 50 | 5.0 / 0.7 | 95% | 3 / 8 | 22% | 0.18 s, 5.6 | |
| M1 Garand | 0.93 | 0.24 | left 27 | 9.9 / -0.6 | 95% | 3 / 5 | 30% | 0.23 s, 6.4 | |
| Gewehr 43 | 0.86 | 0.28 | even | 9.5 / 0.3 | 95% | 3 / 6 | 21% | 0.23 s, 5.3 | |
| SVT-40 | 0.77 | 0.35 | right 45 | 8.5 / 1.2 | 95% | 3 / 6 | 24% | 0.22 s, 5.6 | |
| VG 1-5 | 0.67 | 0.30 | left 14 | 7.5 / -0.4 | 95% | 3 / 6 | 24% | 0.21 s, 5.8 | |
| AVS-36 | 0.80 | 0.27 | left 53 | 8.4 / -0.9 | 95% | 4 / 5 | 27% | 0.22 s, 6.0 | |

### Machine guns

| Weapon | Up per shot ° | Side ° | Leans | After 10 shots, up / right ° | First shot | Strongest after / flat after | Chance | Waits, back per s | Known for |
|---|---|---|---|---|---|---|---|---|---|
| APOC-338 | 0.27 | 0.16 | even | 3.0 / -0.4 | 110% | 9 / 18 | 32% | 0.22 s, 4.7 | |
| MK.78 | 0.23 | 0.10 | left 67 | 2.7 / -0.6 | 110% | 5 / 12 | 30% | 0.21 s, 4.6 | |
| Type 73 | 0.25 | 0.10 | left 67 | 2.8 / -0.3 | 110% | 8 / 14 | 36% | 0.22 s, 5.1 | |
| XM325 | 0.26 | 0.13 | right 33 | 3.0 / 0.1 | 110% | 8 / 20 | 35% | 0.21 s, 5.0 | |
| Mammoth | 0.27 | 0.12 | left 20 | 3.0 / -0.5 | 110% | 8 / 19 | 29% | 0.21 s, 4.6 | |
| PU-21 | 0.21 | 0.10 | even | 2.4 / 0.2 | 110% | 5 / 17 | 35% | 0.21 s, 5.1 | |
| GPMG-7 | 0.26 | 0.10 | left 46 | 3.0 / -0.4 | 110% | 7 / 18 | 38% | 0.22 s, 5.2 | |
| Feng 82 | 0.24 | 0.10 | left 38 | 2.7 / -0.0 | 110% | 8 / 14 | 36% | 0.22 s, 5.1 | |
| PKP Pecheneg | 0.28 | 0.11 | left 27 | 3.2 / -0.1 | 110% | 8 / 15 | 32% | 0.22 s, 4.6 | light for its power|
| TAQ Eradicator | 0.24 | 0.12 | left 55 | 2.7 / -0.5 | 110% | 6 / 18 | 34% | 0.21 s, 4.9 | |
| TAQ Evolvere | 0.24 | 0.11 | left 18 | 2.7 / -0.5 | 110% | 8 / 17 | 30% | 0.22 s, 4.5 | |
| IWI Negev NG7 | 0.29 | 0.11 | right 22 | 3.4 / 0.1 | 110% | 5 / 13 | 30% | 0.22 s, 4.7 | full power|
| RPD | 0.32 | 0.16 | right 46 | 3.6 / 1.0 | 110% | 8 / 14 | 38% | 0.22 s, 5.2 | |
| M60 | 0.22 | 0.12 | right 20 | 2.5 / 0.3 | 110% | 8 / 16 | 32% | 0.21 s, 4.6 | slow and heavy|
| CETME Ameli | 0.23 | 0.10 | even | 2.7 / 0.0 | 110% | 6 / 18 | 28% | 0.21 s, 4.4 | |
| PKM | 0.24 | 0.09 | left 29 | 2.7 / -0.2 | 110% | 6 / 19 | 33% | 0.21 s, 4.8 | light for its power|
| Rheinmetall MG5 | 0.22 | 0.12 | right 20 | 2.5 / 0.5 | 110% | 8 / 15 | 30% | 0.21 s, 4.6 | |
| MG 34 | 0.26 | 0.12 | left 63 | 3.0 / -0.7 | 110% | 6 / 17 | 32% | 0.21 s, 4.8 | |
| FN Minimi / M249 | 0.18 | 0.09 | left 15 | 2.0 / -0.1 | 110% | 6 / 17 | 33% | 0.21 s, 4.9 | light round, heavy gun|
| FiNN LMG | 0.21 | 0.09 | right 57 | 2.4 / 0.3 | 110% | 9 / 17 | 33% | 0.21 s, 4.9 | |
| RAAL MG | 0.29 | 0.15 | left 20 | 3.3 / -0.2 | 110% | 6 / 13 | 35% | 0.21 s, 5.0 | |
| Sokol 545 | 0.27 | 0.10 | left 19 | 3.1 / -0.2 | 110% | 6 / 16 | 29% | 0.21 s, 4.4 | |
| XMG | 0.23 | 0.11 | even | 2.6 / 0.2 | 110% | 7 / 15 | 37% | 0.21 s, 5.2 | |
| QBZ-97 LSW | 0.23 | 0.09 | left 22 | 2.6 / 0.1 | 110% | 8 / 14 | 32% | 0.22 s, 4.7 | |
| HK MG36 (MWIII) | 0.21 | 0.11 | right 44 | 2.4 / 0.4 | 110% | 6 / 14 | 37% | 0.21 s, 5.2 | |
| Kastov LSW | 0.24 | 0.14 | left 40 | 2.7 / -0.7 | 110% | 8 / 17 | 32% | 0.21 s, 4.7 | |
| Steyr AUG HBAR | 0.31 | 0.16 | right 32 | 3.5 / 0.4 | 110% | 6 / 14 | 27% | 0.22 s, 4.2 | |
| FightLite MCR | 0.27 | 0.11 | left 13 | 3.1 / 0.1 | 110% | 8 / 15 | 26% | 0.22 s, 4.2 | |
| RPK | 0.27 | 0.13 | right 49 | 3.2 / 0.4 | 110% | 6 / 17 | 30% | 0.22 s, 5.6 | a long Kalashnikov|
| RAPP H | 0.26 | 0.15 | left 52 | 3.0 / -0.4 | 110% | 8 / 15 | 35% | 0.22 s, 5.0 | |
| Stoner 63 | 0.25 | 0.11 | right 15 | 2.8 / 0.1 | 110% | 7 / 17 | 33% | 0.21 s, 4.7 | |
| L86A2 | 0.29 | 0.13 | right 28 | 3.3 / 0.5 | 110% | 8 / 16 | 32% | 0.21 s, 4.7 | |
| HK MG36 (MW19) | 0.26 | 0.09 | even | 3.0 / -0.0 | 110% | 6 / 19 | 38% | 0.21 s, 5.3 | |
| MG3 KWS | 0.29 | 0.11 | right 35 | 3.3 / 0.3 | 110% | 5 / 15 | 37% | 0.20 s, 4.9 | fastest belt gun|
| M1918A2 BAR | 0.41 | 0.11 | right 22 | 4.8 / 0.2 | 110% | 6 / 16 | 30% | 0.23 s, 4.4 | full power, nine kilograms|
| RPK-16 | 0.25 | 0.10 | even | 2.9 / -0.1 | 110% | 7 / 16 | 26% | 0.21 s, 4.2 | |
| RPK-12 | 0.22 | 0.11 | left 48 | 2.5 / -0.3 | 110% | 7 / 15 | 35% | 0.21 s, 5.0 | |
| KORD-R | 0.65 | 0.22 | left 31 | 7.5 / -0.5 | 110% | 6 / 13 | 27% | 0.25 s, 3.7 | |
| HK MG4 | 0.21 | 0.10 | left 45 | 2.4 / -0.6 | 110% | 8 / 21 | 32% | 0.21 s, 4.7 | |
| KAC ChainSAW | 0.29 | 0.10 | right 51 | 3.3 / 0.6 | 110% | 7 / 13 | 30% | 0.22 s, 4.6 | |
| MG80 | 0.22 | 0.11 | even | 2.5 / 0.0 | 110% | 7 / 17 | 33% | 0.21 s, 4.7 | |
| LSV M-04 | 0.25 | 0.12 | right 49 | 2.8 / 0.8 | 110% | 8 / 14 | 36% | 0.22 s, 5.0 | |
| M27 IAR | 0.22 | 0.08 | left 19 | 2.6 / -0.1 | 110% | 6 / 18 | 27% | 0.21 s, 4.3 | |
| M60E6 | 0.25 | 0.12 | right 26 | 2.9 / 0.3 | 110% | 6 / 13 | 32% | 0.22 s, 4.7 | slow and heavy|
| FN HAMR | 0.30 | 0.10 | even | 3.5 / -0.1 | 110% | 7 / 16 | 30% | 0.22 s, 4.5 | |
| RPK-74 | 0.25 | 0.13 | right 41 | 2.9 / 0.5 | 110% | 6 / 18 | 32% | 0.22 s, 6.0 | a long Kalashnikov|
| FALO 50.41 | 0.27 | 0.15 | right 66 | 3.1 / 0.8 | 110% | 6 / 14 | 29% | 0.22 s, 4.3 | |
| MG 42 | 0.24 | 0.09 | right 37 | 2.7 / 0.3 | 110% | 6 / 21 | 34% | 0.20 s, 4.7 | fastest belt gun|
| M249 STANAG | 0.20 | 0.09 | left 14 | 2.2 / 0.1 | 110% | 9 / 17 | 34% | 0.21 s, 4.9 | light round, heavy gun|
| MCR STANAG | 0.24 | 0.10 | left 66 | 2.7 / -0.8 | 110% | 9 / 12 | 38% | 0.22 s, 5.3 | |
| Buffalo 80 | 0.24 | 0.13 | right 32 | 2.7 / 0.7 | 110% | 9 / 13 | 31% | 0.22 s, 4.6 | fifteen kilograms and horns|
| Sunder L20 | 0.13 | 0.13 | left 27 | 1.5 / -0.2 | 110% | 5 / 16 | 27% | 0.21 s, 4.9 | steady field that wanders|
| Mekong H9 | 0.23 | 0.09 | left 27 | 2.6 / -0.3 | 110% | 7 / 19 | 31% | 0.21 s, 5.5 | weight on top, caseless|
| Orbit-5 Swarm | 0.31 | 0.14 | left 63 | 3.5 / -0.8 | 110% | 6 / 12 | 36% | 0.23 s, 5.2 | |
| Titan-90 Anvil | 0.29 | 0.14 | right 56 | 3.3 / 0.9 | 110% | 7 / 14 | 36% | 0.22 s, 5.0 | |
| Bren Mk II | 0.30 | 0.11 | right 13 | 3.5 / 0.1 | 110% | 6 / 11 | 36% | 0.23 s, 5.0 | |
| DP-27 | 0.32 | 0.16 | left 30 | 3.7 / -0.5 | 110% | 6 / 14 | 29% | 0.22 s, 4.4 | |
| Type 96 | 0.27 | 0.12 | even | 3.1 / -0.4 | 110% | 9 / 16 | 31% | 0.22 s, 4.6 | |
| Lewis Mk I | 0.34 | 0.13 | left 20 | 3.9 / -0.4 | 110% | 7 / 17 | 38% | 0.23 s, 5.2 | |
| M1941 Johnson | 0.34 | 0.11 | left 25 | 4.0 / -0.2 | 110% | 6 / 13 | 31% | 0.22 s, 4.5 | |
| Type 99 LMG | 0.26 | 0.09 | left 43 | 2.9 / -0.2 | 110% | 7 / 14 | 27% | 0.21 s, 4.2 | |
| M1919A6 | 0.34 | 0.14 | right 37 | 3.8 / 0.6 | 110% | 7 / 13 | 35% | 0.23 s, 4.9 | |

### Marksman rifles

| Weapon | Up per shot ° | Side ° | Leans | After 10 shots, up / right ° | First shot | Strongest after / flat after | Chance | Waits, back per s | Known for |
|---|---|---|---|---|---|---|---|---|---|
| Mosin–Nagant | 0.99 | 0.25 | left 38 | 11.5 / -1.0 | 100% | 3 / 8 | 21% | 0.12 s, 5.5 | |
| Oris 8.6 | 0.92 | 0.31 | right 52 | 10.6 / 1.3 | 100% | 4 / 8 | 27% | 0.12 s, 6.6 | |
| Dragunov | 1.13 | 0.22 | right 31 | 12.9 / 0.6 | 100% | 3 / 7 | 23% | 0.12 s, 5.7 | full power, light|
| Marlin Model 336 | 0.94 | 0.32 | right 44 | 10.8 / 1.3 | 100% | 3 / 7 | 29% | 0.12 s, 6.8 | |
| Mauser Kar98k | 1.56 | 0.35 | right 23 | 13.7 / 0.2 | 100% | 2 / 2 | 25% | 0.12 s, 5.3 | |
| Remington 700 | 0.88 | 0.32 | right 57 | 9.9 / 1.0 | 100% | 4 / 7 | 23% | 0.12 s, 5.9 | |
| MAR-9 | 0.91 | 0.27 | even | 10.2 / -0.1 | 100% | 2 / 6 | 20% | 0.12 s, 5.3 | |
| Warden 308 | 1.19 | 0.33 | left 42 | 13.7 / -0.9 | 100% | 2 / 7 | 28% | 0.12 s, 6.4 | |
| KRS-7.62 | 0.78 | 0.18 | left 21 | 8.7 / -0.3 | 100% | 3 / 6 | 23% | 0.12 s, 5.8 | |
| Swordfish A1 | 0.77 | 0.21 | right 40 | 8.8 / 0.9 | 100% | 3 / 7 | 21% | 0.12 s, 5.7 | |
| SWAT 5.56 | 0.95 | 0.28 | even | 10.8 / 0.3 | 100% | 3 / 7 | 23% | 0.12 s, 5.8 | |
| KAC SR-25 (BO6) | 0.78 | 0.28 | left 33 | 8.3 / -0.2 | 100% | 4 / 5 | 26% | 0.12 s, 6.4 | |
| ACR DMR | 0.87 | 0.24 | even | 10.0 / -0.2 | 100% | 4 / 8 | 23% | 0.12 s, 6.0 | |
| DM56 | 0.87 | 0.21 | left 23 | 10.0 / -0.1 | 100% | 3 / 7 | 26% | 0.12 s, 6.3 | |
| CZ BREN 2 DMR | 1.01 | 0.30 | even | 11.7 / 0.0 | 100% | 3 / 8 | 28% | 0.12 s, 6.7 | |
| Torque 35 | 1.07 | 0.32 | left 49 | 12.2 / -1.0 | 100% | 3 / 7 | 24% | 0.12 s, 6.1 | |
| SIG Sauer 716 | 0.98 | 0.21 | right 62 | 10.9 / 0.8 | 100% | 3 / 6 | 26% | 0.12 s, 6.4 | |
| SA-B 50 | 1.14 | 0.29 | right 69 | 12.6 / 1.0 | 100% | 3 / 6 | 28% | 0.12 s, 6.6 | |
| TAQ-M | 0.95 | 0.24 | left 54 | 11.1 / -1.0 | 100% | 3 / 8 | 28% | 0.12 s, 6.5 | |
| KAC SR-25 (MWII) | 0.84 | 0.18 | left 61 | 9.7 / -0.9 | 100% | 2 / 7 | 25% | 0.12 s, 6.2 | |
| Mk 14 EBR | 1.00 | 0.19 | left 55 | 11.0 / -0.5 | 100% | 4 / 6 | 23% | 0.12 s, 5.8 | |
| MK2 Carbine | 0.90 | 0.23 | right 69 | 10.5 / 1.1 | 100% | 3 / 8 | 26% | 0.12 s, 6.2 | |
| SKS | 0.74 | 0.25 | right 33 | 8.2 / 0.5 | 100% | 3 / 6 | 25% | 0.12 s, 6.3 | middle round|
| M34 Novaline | 0.84 | 0.27 | right 57 | 9.0 / 1.4 | 100% | 3 / 7 | 24% | 0.12 s, 5.9 | |
| M8A1 | 0.85 | 0.24 | right 51 | 8.9 / 0.6 | 100% | 3 / 6 | 20% | 0.12 s, 5.3 | |
| AEK-971 | 0.81 | 0.22 | right 44 | 8.6 / 0.6 | 100% | 4 / 7 | 29% | 0.12 s, 6.8 | |
| Type 63 | 0.75 | 0.20 | right 56 | 8.4 / 0.9 | 100% | 2 / 9 | 29% | 0.12 s, 7.3 | |
| M16A1 | 0.66 | 0.18 | right 22 | 7.1 / 0.2 | 100% | 2 / 7 | 25% | 0.12 s, 6.8 | long barrel, straight stock|
| Steyr AUG A1 | 0.74 | 0.19 | right 14 | 8.2 / 0.3 | 100% | 3 / 10 | 21% | 0.12 s, 5.9 | |
| M14 | 1.02 | 0.17 | right 41 | 11.3 / 0.4 | 100% | 3 / 11 | 24% | 0.12 s, 5.9 | full power, high stock|
| HK G11 | 0.75 | 0.25 | right 52 | 8.1 / 1.0 | 100% | 3 / 7 | 21% | 0.12 s, 5.9 | |
| Crossbow | 1.15 | 0.19 | left 30 | 12.3 / -0.6 | 100% | 3 / 5 | 26% | 0.12 s, 6.2 | |
| MK12 SPR | 0.93 | 0.25 | left 64 | 10.3 / -1.0 | 100% | 3 / 6 | 23% | 0.12 s, 6.0 | |
| FN Mk 20 SSR | 1.03 | 0.20 | left 41 | 11.8 / -0.7 | 100% | 3 / 7 | 24% | 0.12 s, 5.9 | |
| Q Mini Fix | 0.98 | 0.30 | right 36 | 11.5 / 0.9 | 100% | 2 / 8 | 19% | 0.12 s, 5.3 | |
| QBU-88 | 0.84 | 0.20 | even | 9.3 / -0.0 | 100% | 3 / 6 | 23% | 0.12 s, 5.8 | |
| SVU | 1.12 | 0.24 | right 36 | 12.3 / 0.8 | 100% | 4 / 6 | 20% | 0.12 s, 5.4 | |
| Ruger 10-22 | 0.74 | 0.25 | right 62 | 8.7 / 1.5 | 100% | 3 / 9 | 27% | 0.12 s, 7.4 | |
| M110A1 CSASS | 1.00 | 0.20 | even | 10.6 / 0.1 | 100% | 4 / 5 | 27% | 0.12 s, 6.4 | |
| Walther WA2000 | 1.19 | 0.23 | left 54 | 13.5 / -1.1 | 100% | 4 / 7 | 20% | 0.12 s, 5.1 | |
| FT300 | 0.68 | 0.26 | right 38 | 8.0 / 0.7 | 100% | 2 / 8 | 26% | 0.12 s, 7.2 | |
| M28 GDMR | 0.89 | 0.19 | even | 10.5 / -0.2 | 100% | 2 / 8 | 25% | 0.12 s, 6.2 | |
| PL8 | 0.81 | 0.18 | left 46 | 9.1 / -0.6 | 100% | 2 / 6 | 19% | 0.12 s, 5.5 | |
| VSS Vintorez | 0.58 | 0.19 | even | 6.8 / 0.2 | 100% | 2 / 8 | 25% | 0.12 s, 6.5 | heavy slow bullet, silenced|
| M21 | 1.15 | 0.21 | right 36 | 13.3 / 0.5 | 100% | 3 / 8 | 24% | 0.12 s, 5.4 | full power, high stock|
| Obrez | 1.10 | 0.24 | right 55 | 12.2 / 0.7 | 100% | 3 / 6 | 21% | 0.12 s, 5.6 | |
| Mosin AA9130 | 1.06 | 0.20 | left 15 | 12.5 / -0.1 | 100% | 2 / 8 | 25% | 0.12 s, 6.0 | |
| SKS-M | 0.89 | 0.27 | left 62 | 10.4 / -1.2 | 100% | 3 / 8 | 26% | 0.12 s, 6.5 | |
| Needlework S7 | 0.75 | 0.21 | left 24 | 8.3 / -0.2 | 100% | 3 / 6 | 25% | 0.12 s, 6.4 | thin barrel, weight behind|
| Heron DM4 | 0.86 | 0.17 | right 22 | 9.8 / 0.1 | 100% | 3 / 7 | 26% | 0.12 s, 6.6 | long barrel, one-piece stock|
| Fathom G3 | 0.74 | 0.12 | even | 8.2 / -0.0 | 100% | 4 / 6 | 23% | 0.12 s, 4.5 | sealed coils, slow push|
| Astral-7 Nightfall | 1.03 | 0.18 | right 28 | 11.5 / 0.3 | 100% | 3 / 6 | 21% | 0.12 s, 5.6 | |
| Lee-Enfield Mk III | 1.08 | 0.20 | left 36 | 10.2 / -0.6 | 100% | 3 / 3 | 27% | 0.12 s, 6.4 | |
| Lee-Enfield No.4 | 0.99 | 0.19 | left 43 | 9.4 / -0.3 | 100% | 3 / 3 | 24% | 0.12 s, 5.9 | |
| Springfield M1903 | 1.22 | 0.26 | right 15 | 11.6 / -0.0 | 100% | 3 / 3 | 21% | 0.12 s, 5.4 | |
| Type 99 Arisaka | 1.07 | 0.32 | right 35 | 9.2 / 0.7 | 100% | 4 / 2 | 22% | 0.12 s, 5.5 | |
| Type 38 Arisaka | 0.91 | 0.31 | right 43 | 7.9 / 0.4 | 100% | 3 / 2 | 25% | 0.12 s, 6.2 | |
| MAS-36 | 0.93 | 0.27 | right 36 | 8.7 / 0.2 | 100% | 4 / 3 | 22% | 0.12 s, 5.6 | |
| Carcano M1938 | 1.17 | 0.21 | right 44 | 10.9 / 0.4 | 100% | 4 / 3 | 23% | 0.12 s, 5.7 | |
| Mannlicher M1895 | 1.06 | 0.31 | left 65 | 10.1 / -0.8 | 100% | 2 / 3 | 23% | 0.12 s, 5.7 | |
| M1917 Enfield | 0.96 | 0.20 | left 48 | 8.9 / -0.6 | 100% | 4 / 3 | 27% | 0.12 s, 6.3 | |
| Lebel M1886 | 1.09 | 0.29 | even | 9.3 / 0.3 | 100% | 4 / 2 | 27% | 0.12 s, 6.4 | |
| De Lisle Carbine | 0.95 | 0.24 | left 36 | 9.0 / -0.4 | 100% | 3 / 3 | 27% | 0.12 s, 6.5 | |

### Sniper rifles

| Weapon | Up per shot ° | Side ° | Leans | After 10 shots, up / right ° | First shot | Strongest after / flat after | Chance | Waits, back per s | Known for |
|---|---|---|---|---|---|---|---|---|---|
| Signal .50 | 2.77 | 0.60 | left 46 | 26.8 / -1.8 | 100% | 1 / 3 | 23% | 0.20 s, 4.0 | |
| XR-3 Ion | 2.65 | 0.49 | right 52 | 25.6 / 1.2 | 100% | 1 / 3 | 21% | 0.20 s, 3.7 | |
| CheyTac M200 | 2.93 | 0.68 | even | 28.4 / -0.3 | 100% | 1 / 3 | 23% | 0.20 s, 4.0 | |
| GM6 Lynx | 3.06 | 0.69 | left 53 | 29.6 / -2.1 | 100% | 1 / 3 | 19% | 0.20 s, 3.5 | |
| Barrett M82 | 2.97 | 0.55 | right 26 | 28.7 / 0.5 | 100% | 1 / 3 | 19% | 0.20 s, 3.6 | moving barrel, brake|
| ZRG 20mm | 2.79 | 0.46 | left 36 | 28.8 / -0.6 | 100% | 1 / 4 | 23% | 0.20 s, 4.0 | |
| HDR | 3.22 | 0.55 | right 20 | 31.1 / -0.2 | 100% | 1 / 3 | 21% | 0.20 s, 3.6 | |
| Barrett XM109 | 3.09 | 0.46 | right 35 | 29.9 / 1.1 | 100% | 1 / 3 | 17% | 0.20 s, 3.3 | |
| KG-7 Vulcan | 2.46 | 0.48 | right 18 | 25.4 / 0.8 | 100% | 1 / 4 | 23% | 0.20 s, 5.6 | |
| VS Recon | 1.79 | 0.49 | left 61 | 17.3 / -2.0 | 100% | 1 / 3 | 19% | 0.20 s, 5.3 | |
| Hawker HX | 2.36 | 0.43 | right 32 | 22.9 / 1.2 | 100% | 1 / 3 | 18% | 0.20 s, 4.8 | |
| Strider 300 | 2.45 | 0.46 | right 68 | 21.8 / 0.8 | 100% | 1 / 2 | 19% | 0.20 s, 5.0 | |
| LW3A1 Frostline | 2.05 | 0.68 | left 30 | 19.9 / -1.0 | 100% | 1 / 3 | 18% | 0.20 s, 4.9 | |
| Longbow | 2.66 | 0.54 | right 17 | 25.8 / 0.7 | 100% | 1 / 3 | 20% | 0.20 s, 3.7 | |
| AI AX50 (MWIII) | 2.84 | 0.46 | right 15 | 27.5 / -0.1 | 100% | 1 / 3 | 19% | 0.20 s, 4.4 | |
| MORS | 2.72 | 0.41 | right 19 | 26.3 / 0.5 | 100% | 1 / 3 | 20% | 0.20 s, 4.5 | |
| Barrett MRAD | 2.99 | 0.44 | left 68 | 28.9 / -1.9 | 100% | 1 / 3 | 16% | 0.20 s, 3.9 | |
| AI AX50 (MWII) | 2.61 | 0.62 | right 15 | 25.3 / 0.4 | 100% | 1 / 3 | 19% | 0.20 s, 4.4 | |
| FJX Imperium | 2.40 | 0.57 | even | 21.3 / 0.1 | 100% | 1 / 2 | 17% | 0.20 s, 4.1 | |
| Carrack .300 | 2.61 | 0.71 | left 17 | 26.9 / -0.8 | 100% | 1 / 4 | 18% | 0.20 s, 3.4 | |
| Remington 700 | 1.91 | 0.70 | right 25 | 18.5 / 0.7 | 100% | 1 / 3 | 18% | 0.20 s, 5.1 | |
| LW3 - Tundra | 2.30 | 0.72 | right 16 | 22.2 / 0.1 | 100% | 1 / 3 | 21% | 0.20 s, 5.3 | |
| Karabiner 31 | 2.23 | 0.67 | right 30 | 23.1 / 1.5 | 100% | 1 / 4 | 22% | 0.20 s, 5.7 | |
| AI AX50 (MW19) | 2.80 | 0.67 | left 35 | 27.1 / -0.9 | 100% | 1 / 3 | 24% | 0.20 s, 4.9 | |
| Shadow SK | 2.32 | 0.70 | right 14 | 22.5 / 1.2 | 100% | 1 / 3 | 24% | 0.20 s, 4.0 | |
| LR 7.62 | 1.93 | 0.43 | right 24 | 20.0 / 0.3 | 100% | 1 / 4 | 22% | 0.20 s, 5.8 | |
| Dragunov (BO6) | 3.06 | 0.65 | left 46 | 29.6 / -2.2 | 100% | 1 / 3 | 22% | 0.20 s, 3.8 | |
| Zastava M93 | 2.35 | 0.44 | right 32 | 22.8 / 0.3 | 100% | 1 / 3 | 17% | 0.20 s, 4.2 | |
| LA-B 330 | 2.32 | 0.66 | even | 23.9 / -0.3 | 100% | 1 / 4 | 19% | 0.20 s, 5.3 | |
| Victus XMR | 2.92 | 0.64 | right 53 | 28.3 / 1.6 | 100% | 1 / 3 | 21% | 0.20 s, 4.6 | |
| Dragunov (MW19) | 2.75 | 0.59 | left 58 | 26.6 / -1.1 | 100% | 1 / 3 | 21% | 0.20 s, 3.8 | |
| Mjolnir ASR | 2.85 | 0.54 | left 23 | 29.5 / -0.6 | 100% | 1 / 4 | 20% | 0.20 s, 3.7 | |
| JG-90 | 1.97 | 0.68 | right 23 | 19.0 / 0.5 | 100% | 1 / 3 | 18% | 0.20 s, 5.2 | |
| AI AWM | 2.47 | 0.36 | even | 23.9 / -0.0 | 100% | 1 / 3 | 19% | 0.20 s, 5.0 | heavy chassis|
| Serbu BFG-50 | 3.84 | 0.55 | left 47 | 34.2 / -1.3 | 100% | 1 / 2 | 18% | 0.20 s, 3.3 | |
| Sako TRG-42 | 2.70 | 0.63 | right 16 | 27.9 / -0.2 | 100% | 1 / 4 | 24% | 0.20 s, 5.7 | |
| PGM Hecate II | 2.81 | 0.47 | left 59 | 27.2 / -0.7 | 100% | 1 / 3 | 18% | 0.20 s, 3.3 | |
| FN Ballista | 2.62 | 0.45 | right 45 | 25.3 / 1.5 | 100% | 1 / 3 | 21% | 0.20 s, 5.3 | |
| DSR-50 | 3.66 | 0.46 | right 62 | 35.4 / 1.1 | 100% | 1 / 3 | 22% | 0.20 s, 3.8 | |
| VKS Vykhlop | 2.36 | 0.49 | right 47 | 22.8 / 1.5 | 100% | 1 / 3 | 22% | 0.20 s, 5.8 | |
| AI AWS | 1.73 | 0.57 | right 49 | 16.7 / 1.5 | 100% | 1 / 3 | 21% | 0.20 s, 5.7 | |
| SFG 50 | 3.61 | 0.75 | right 69 | 32.1 / 2.8 | 100% | 1 / 2 | 21% | 0.20 s, 3.6 | |
| R700 Chassis | 1.96 | 0.47 | right 57 | 17.4 / 1.2 | 100% | 1 / 2 | 19% | 0.20 s, 4.9 | |
| Longwave X9 | 1.61 | 0.25 | left 17 | 15.6 / -0.3 | 100% | 1 / 3 | 19% | 0.20 s, 2.9 | rails push straight back|
| Kestrel LR1 | 1.93 | 0.42 | right 27 | 20.0 / 0.8 | 100% | 1 / 4 | 20% | 0.20 s, 5.5 | light for its round|
| Signalman 12 | 3.88 | 0.43 | right 41 | 37.5 / 0.8 | 100% | 1 / 3 | 19% | 0.20 s, 2.6 | springs outside the gun|
| Relay L5 | 2.20 | 0.46 | left 20 | 24.9 / -0.1 | 100% | 1 / 6 | 19% | 0.20 s, 3.8 | long, heavy, runs on when switched over|
| Vantage-88 Longsight | 2.51 | 0.68 | left 32 | 24.2 / -1.4 | 100% | 1 / 3 | 18% | 0.20 s, 4.9 | |
| Omega-9 Singularity | 2.39 | 0.67 | right 67 | 23.2 / 2.9 | 100% | 1 / 3 | 19% | 0.20 s, 5.1 | |

### Shotguns

| Weapon | Up per shot ° | Side ° | Leans | After 10 shots, up / right ° | First shot | Strongest after / flat after | Chance | Waits, back per s | Known for |
|---|---|---|---|---|---|---|---|---|---|
| Warlord | 1.85 | 0.43 | left 23 | 18.9 / -0.4 | 100% | 2 / 4 | 28% | 0.15 s, 4.9 | |
| Akita | 2.31 | 0.40 | left 41 | 24.9 / -1.1 | 100% | 2 / 5 | 27% | 0.15 s, 4.7 | |
| Rezi 12 | 2.15 | 0.54 | right 54 | 22.0 / 1.5 | 100% | 2 / 4 | 33% | 0.15 s, 5.4 | |
| M10 Breacher | 2.42 | 0.45 | left 63 | 24.8 / -1.8 | 100% | 2 / 4 | 25% | 0.15 s, 4.6 | |
| USAS-12 | 1.89 | 0.61 | right 37 | 21.1 / 1.2 | 100% | 2 / 6 | 32% | 0.15 s, 5.3 | |
| Riveter | 1.93 | 0.38 | left 19 | 20.7 / -0.6 | 100% | 2 / 5 | 29% | 0.15 s, 5.0 | |
| Expedite 12 | 2.35 | 0.53 | left 16 | 26.3 / -0.5 | 100% | 2 / 6 | 32% | 0.15 s, 5.1 | |
| Mossberg 590M | 1.96 | 0.63 | left 26 | 20.1 / -0.5 | 100% | 2 / 4 | 28% | 0.15 s, 4.8 | |
| MX Guardian | 2.58 | 0.64 | left 44 | 27.8 / -1.9 | 100% | 2 / 5 | 33% | 0.15 s, 5.2 | |
| SPAS-12 (BOCW) | 2.14 | 0.61 | left 34 | 23.9 / -1.4 | 100% | 2 / 6 | 27% | 0.15 s, 4.8 | |
| Striker-12 | 1.90 | 0.42 | right 29 | 20.4 / 0.8 | 100% | 2 / 5 | 27% | 0.15 s, 4.8 | |
| DP-12 | 2.16 | 0.57 | left 44 | 24.2 / -1.3 | 100% | 2 / 6 | 34% | 0.15 s, 5.3 | |
| Fostech Origin-12 | 1.93 | 0.45 | right 63 | 19.8 / 1.6 | 100% | 2 / 4 | 32% | 0.15 s, 5.2 | |
| AA-12 | 0.94 | 0.46 | right 18 | 10.9 / 0.0 | 100% | 2 / 7 | 30% | 0.15 s, 6.5 | long recoil system|
| Echo 12 | 2.50 | 0.44 | right 17 | 25.5 / 0.5 | 100% | 2 / 4 | 32% | 0.15 s, 5.2 | |
| Citori 725 (MWII) | 2.68 | 0.44 | right 32 | 28.9 / 0.8 | 100% | 2 / 5 | 31% | 0.15 s, 4.8 | |
| .410 Ironhide | 2.16 | 0.50 | right 28 | 22.1 / 0.5 | 100% | 2 / 4 | 27% | 0.15 s, 4.7 | |
| Citori 725 (MW19) | 2.41 | 0.70 | even | 24.7 / -0.4 | 100% | 2 / 4 | 27% | 0.15 s, 4.4 | |
| SG-12 | 2.49 | 0.57 | even | 25.5 / -0.4 | 100% | 2 / 4 | 25% | 0.15 s, 4.5 | |
| Mossberg 500 | 2.34 | 0.51 | right 46 | 23.9 / 1.8 | 100% | 2 / 4 | 31% | 0.15 s, 5.3 | |
| Remington 870 | 2.29 | 0.69 | right 55 | 21.9 / 2.2 | 100% | 2 / 3 | 25% | 0.15 s, 4.3 | |
| Saiga-12 | 2.00 | 0.59 | right 42 | 21.5 / 0.8 | 100% | 2 / 5 | 30% | 0.15 s, 5.0 | gas operated Kalashnikov|
| SPAS-12 (MWIII) | 2.02 | 0.48 | right 13 | 21.8 / -0.1 | 100% | 2 / 5 | 28% | 0.15 s, 4.8 | |
| Mossberg 590 | 2.05 | 0.45 | right 29 | 20.9 / 1.0 | 100% | 2 / 4 | 32% | 0.15 s, 5.2 | |
| Vepr-12 | 2.02 | 0.63 | right 45 | 20.7 / 1.3 | 100% | 2 / 4 | 27% | 0.15 s, 4.6 | gas operated Kalashnikov|
| Ithaca 37 | 2.45 | 0.61 | right 41 | 25.1 / 1.7 | 100% | 2 / 4 | 33% | 0.15 s, 5.3 | |
| Remington 870 MCS | 2.74 | 0.56 | right 30 | 26.2 / 0.7 | 100% | 2 / 3 | 24% | 0.15 s, 4.3 | |
| VLK Rogue | 2.08 | 0.60 | right 57 | 21.3 / 2.0 | 100% | 2 / 4 | 29% | 0.15 s, 5.0 | |
| SSG-410 | 2.20 | 0.38 | left 54 | 21.0 / -0.7 | 100% | 2 / 3 | 25% | 0.15 s, 4.6 | |
| Kel-Tec KSG | 2.09 | 0.50 | left 34 | 21.4 / -0.6 | 100% | 2 / 4 | 34% | 0.15 s, 5.4 | |
| KS-23M | 4.49 | 0.36 | right 24 | 39.5 / 0.6 | 100% | 2 / 2 | 27% | 0.15 s, 3.1 | four gauge|
| Stevens DB | 3.02 | 0.56 | left 25 | 32.5 / -0.9 | 100% | 2 / 5 | 27% | 0.15 s, 4.5 | |
| Beretta DT11 | 2.87 | 0.69 | even | 29.4 / -0.1 | 100% | 2 / 4 | 30% | 0.15 s, 4.7 | |
| SCX-12 | 1.98 | 0.43 | left 35 | 20.2 / -1.0 | 100% | 2 / 4 | 31% | 0.15 s, 5.2 | |
| Serbu Super-Shorty | 3.06 | 0.62 | left 23 | 31.3 / -1.0 | 100% | 2 / 4 | 39% | 0.15 s, 5.2 | no stock|
| Ithaca Stakeout | 2.28 | 0.54 | even | 23.3 / 0.2 | 100% | 2 / 4 | 23% | 0.15 s, 4.3 | |
| Remington 870 DM | 2.70 | 0.66 | even | 25.8 / 0.1 | 100% | 2 / 3 | 32% | 0.15 s, 5.1 | |
| Akita Akimbo | 1.88 | 0.57 | right 20 | 20.2 / 0.5 | 100% | 2 / 5 | 23% | 0.15 s, 4.7 | |
| Coupler 12 | 2.68 | 0.36 | left 32 | 27.4 / -0.8 | 100% | 2 / 4 | 29% | 0.15 s, 4.0 | no give in the frame|
| Arcspread E6 | 1.09 | 0.48 | right 36 | 12.2 / 1.4 | 100% | 2 / 6 | 29% | 0.15 s, 5.3 | discharge spreads sideways|
| Flock S3 | 1.45 | 0.36 | left 33 | 16.3 / -0.6 | 100% | 2 / 6 | 30% | 0.15 s, 5.4 | light flechettes|
| Nova-12 Afterburn | 1.97 | 0.52 | even | 20.2 / 0.4 | 100% | 2 / 4 | 27% | 0.15 s, 5.2 | |
| Winchester M1897 | 2.38 | 0.54 | even | 24.3 / 0.1 | 100% | 2 / 4 | 29% | 0.15 s, 5.1 | |
| Winchester M12 | 1.88 | 0.62 | right 22 | 19.3 / 0.8 | 100% | 2 / 4 | 30% | 0.15 s, 5.2 | |
| Browning Auto-5 | 1.74 | 0.47 | left 38 | 18.8 / -0.9 | 100% | 2 / 5 | 28% | 0.15 s, 5.3 | |

### Pistols, machine pistols, revolvers

| Weapon | Up per shot ° | Side ° | Leans | After 10 shots, up / right ° | First shot | Strongest after / flat after | Chance | Waits, back per s | Known for |
|---|---|---|---|---|---|---|---|---|---|
| Sang 9mm | 0.64 | 0.27 | left 44 | 6.5 / -0.6 | 80% | 2 / 4 | 40% | 0.17 s, 7.6 | |
| Velox 5.7 | 0.64 | 0.29 | right 38 | 6.3 / 0.5 | 80% | 3 / 4 | 42% | 0.16 s, 7.9 | |
| IWI Uzi Pro | 0.77 | 0.43 | even | 8.0 / -0.3 | 80% | 3 / 5 | 42% | 0.16 s, 7.9 | |
| Glock 18 | 0.84 | 0.44 | right 40 | 8.4 / 0.8 | 80% | 2 / 4 | 48% | 0.16 s, 7.6 | automatic without a stock|
| Beretta 93R (BOCW) | 0.61 | 0.31 | right 38 | 6.3 / 0.8 | 80% | 4 / 5 | 46% | 0.16 s, 8.2 | |
| Škorpion vz. 61 | 0.68 | 0.38 | left 48 | 7.1 / -1.3 | 80% | 3 / 5 | 49% | 0.16 s, 8.5 | |
| Beretta 93R (MW19) | 0.47 | 0.34 | left 58 | 5.0 / -1.3 | 80% | 2 / 5 | 38% | 0.14 s, 7.5 | |
| Makarov PM (MW19) | 0.69 | 0.39 | left 33 | 6.9 / -0.4 | 80% | 3 / 4 | 40% | 0.16 s, 7.6 | small, blowback|
| Astaroth .57 | 0.88 | 0.22 | left 22 | 9.4 / -0.4 | 90% | 2 / 5 | 27% | 0.08 s, 8.6 | |
| Mojave .357 | 0.69 | 0.25 | right 38 | 7.8 / 0.4 | 90% | 3 / 7 | 37% | 0.08 s, 10.5 | |
| Jäger 45 | 0.74 | 0.29 | even | 8.4 / -0.2 | 90% | 3 / 7 | 34% | 0.08 s, 9.9 | |
| S&W Model 500 | 1.78 | 0.23 | even | 20.0 / 0.4 | 100% | 2 / 6 | 22% | 0.14 s, 4.4 | the strongest revolver|
| Deagle (MWII) | 1.51 | 0.20 | right 29 | 17.2 / 0.4 | 90% | 4 / 8 | 30% | 0.08 s, 5.9 | the largest pistol round|
| Python (BOCW) | 1.19 | 0.42 | right 29 | 13.7 / 1.1 | 100% | 2 / 7 | 21% | 0.14 s, 6.2 | |
| Python (MW19) | 1.06 | 0.34 | left 26 | 11.4 / -0.7 | 100% | 2 / 5 | 26% | 0.14 s, 7.0 | |
| Deagle (MW19) | 2.26 | 0.23 | right 36 | 22.6 / 0.5 | 90% | 3 / 4 | 30% | 0.08 s, 5.0 | the largest pistol round|
| Krait P68 | 0.79 | 0.19 | left 48 | 8.6 / -0.7 | 90% | 3 / 6 | 31% | 0.08 s, 9.5 | |
| PM-40 Anvil | 0.61 | 0.23 | even | 6.9 / -0.0 | 90% | 3 / 7 | 26% | 0.08 s, 8.5 | |
| CODA 9 | 0.57 | 0.22 | right 40 | 6.6 / 0.6 | 90% | 3 / 8 | 35% | 0.08 s, 10.3 | |
| Makarov PM (BO6) | 0.62 | 0.24 | left 18 | 7.1 / -0.4 | 90% | 3 / 8 | 30% | 0.08 s, 9.4 | small, blowback|
| GS45 | 0.81 | 0.18 | right 12 | 8.9 / 0.1 | 90% | 3 / 6 | 26% | 0.08 s, 8.5 | |
| Glock 21 (MWIII) | 0.79 | 0.23 | left 51 | 8.7 / -0.9 | 90% | 3 / 6 | 30% | 0.08 s, 9.1 | |
| RSh-12 | 1.34 | 0.28 | left 59 | 15.4 / -1.1 | 100% | 2 / 7 | 24% | 0.14 s, 6.7 | |
| SIG Sauer P220 | 0.77 | 0.18 | right 13 | 8.1 / -0.0 | 90% | 3 / 5 | 29% | 0.08 s, 9.2 | |
| Glock 17 | 0.53 | 0.19 | left 16 | 5.8 / -0.2 | 90% | 3 / 6 | 34% | 0.08 s, 11.1 | low bore|
| FTAC Siege | 0.68 | 0.20 | even | 7.6 / -0.3 | 90% | 4 / 7 | 32% | 0.08 s, 9.6 | |
| TP-82 | 1.37 | 0.42 | right 19 | 14.7 / 0.7 | 100% | 2 / 5 | 24% | 0.14 s, 6.6 | |
| Glock 21 (MW19) | 0.79 | 0.19 | right 18 | 8.7 / 0.2 | 90% | 3 / 6 | 27% | 0.08 s, 8.6 | |
| Colt M1911A1 | 0.92 | 0.19 | right 17 | 10.5 / 0.2 | 90% | 3 / 7 | 30% | 0.08 s, 8.8 | .45|
| SIG Sauer P320 | 0.70 | 0.18 | left 32 | 7.9 / -0.5 | 90% | 3 / 7 | 31% | 0.08 s, 9.3 | |
| FN Five-seveN | 0.42 | 0.20 | even | 4.9 / 0.2 | 90% | 2 / 7 | 32% | 0.08 s, 10.8 | light round|
| USFA ZiP 22 | 0.51 | 0.16 | left 36 | 5.8 / -0.4 | 90% | 3 / 7 | 35% | 0.08 s, 11.6 | |
| AMT Automag III | 0.87 | 0.31 | left 44 | 9.7 / -1.3 | 90% | 4 / 7 | 35% | 0.08 s, 9.6 | |
| LAR Grizzly | 0.83 | 0.26 | even | 8.8 / -0.2 | 90% | 3 / 5 | 37% | 0.08 s, 9.7 | |
| GSh-18 | 0.62 | 0.22 | right 22 | 6.8 / 0.5 | 90% | 4 / 6 | 35% | 0.08 s, 10.2 | |
| MBA Gyrojet | 1.26 | 0.33 | left 24 | 12.8 / 0.0 | 100% | 2 / 4 | 23% | 0.14 s, 6.4 | |
| AF2011-A1 | 1.14 | 0.26 | left 20 | 12.6 / -0.3 | 90% | 3 / 6 | 28% | 0.08 s, 7.9 | |
| MP-412 REX | 0.79 | 0.28 | left 52 | 8.7 / -0.9 | 90% | 3 / 6 | 38% | 0.08 s, 10.4 | |
| Mateba 6 Unica | 0.85 | 0.23 | right 14 | 9.5 / 0.1 | 100% | 2 / 6 | 21% | 0.14 s, 5.9 | fires from the lowest chamber|
| 1858 New Army | 1.24 | 0.33 | left 67 | 13.3 / -1.1 | 100% | 2 / 5 | 26% | 0.14 s, 6.8 | |
| Redhawk 44 | 1.72 | 0.37 | right 54 | 17.6 / 1.3 | 100% | 2 / 4 | 26% | 0.14 s, 6.4 | |
| Taurus Judge | 1.66 | 0.32 | right 22 | 17.0 / 0.5 | 100% | 2 / 4 | 18% | 0.14 s, 5.1 | |
| Thunder 50 | 2.29 | 0.49 | even | 20.2 / 0.1 | 100% | 2 / 2 | 20% | 0.14 s, 4.7 | |
| SASS 308 | 1.08 | 0.26 | left 66 | 10.1 / -1.0 | 90% | 3 / 3 | 35% | 0.08 s, 8.7 | |
| MTs-569 | 1.20 | 0.26 | right 53 | 12.7 / 1.0 | 90% | 3 / 5 | 28% | 0.08 s, 7.6 | |
| Sparrow P9 | 0.44 | 0.21 | right 21 | 4.8 / 0.3 | 90% | 4 / 6 | 31% | 0.08 s, 10.9 | caseless, low slide|
| Lantern E2 | 0.63 | 0.32 | left 37 | 6.7 / -0.9 | 90% | 3 / 5 | 30% | 0.08 s, 7.4 | a hard single pulse|
| Stubb 50 | 3.18 | 0.38 | right 28 | 34.2 / 0.6 | 100% | 2 / 5 | 21% | 0.14 s, 3.7 | short barrel, very large round|
| Luger P08 | 0.71 | 0.29 | right 32 | 7.8 / 0.9 | 90% | 3 / 6 | 32% | 0.08 s, 9.4 | |
| Walther P38 | 0.76 | 0.23 | even | 8.7 / -0.0 | 90% | 4 / 8 | 31% | 0.08 s, 9.1 | |
| Tokarev TT-33 | 0.84 | 0.19 | right 18 | 9.7 / 0.3 | 90% | 3 / 8 | 36% | 0.08 s, 10.0 | |
| Browning Hi-Power | 0.75 | 0.26 | even | 8.2 / -0.2 | 90% | 3 / 6 | 26% | 0.08 s, 8.5 | |
| Type 14 Nambu | 0.68 | 0.24 | left 46 | 7.7 / -1.1 | 90% | 3 / 7 | 31% | 0.08 s, 9.3 | |
| Webley Mk VI | 0.84 | 0.30 | even | 8.5 / -0.1 | 90% | 2 / 4 | 30% | 0.08 s, 8.3 | |
| Nagant M1895 | 0.94 | 0.26 | even | 10.1 / 0.1 | 90% | 2 / 5 | 33% | 0.08 s, 8.9 | |
| Mauser C96 | 0.72 | 0.19 | left 13 | 8.2 / -0.2 | 90% | 3 / 7 | 32% | 0.08 s, 9.4 | |
| Enfield No.2 | 0.89 | 0.27 | left 56 | 9.4 / -0.9 | 90% | 2 / 5 | 27% | 0.08 s, 8.1 | |

### Launchers

| Weapon | Up per shot ° | Side ° | Leans | After 10 shots, up / right ° | First shot | Strongest after / flat after | Chance | Waits, back per s | Known for |
|---|---|---|---|---|---|---|---|---|---|
| RPG-7 family | 2.85 | 0.49 | right 15 | 25.4 / 0.2 | 100% | 1 / 2 | 20% | 0.20 s, 4.1 | |
| CIGMA 2B | 2.24 | 0.40 | right 67 | 20.0 / 1.4 | 100% | 1 / 2 | 23% | 0.20 s, 4.4 | |
| Cigma 2 | 2.75 | 0.55 | even | 24.5 / -0.5 | 100% | 1 / 2 | 22% | 0.20 s, 4.3 | |
| RPG-7 | 2.52 | 0.52 | left 19 | 22.4 / -0.3 | 100% | 1 / 2 | 23% | 0.20 s, 4.2 | |
| A.R.C. M1 | 2.08 | 0.60 | right 28 | 18.6 / -0.0 | 100% | 1 / 2 | 20% | 0.20 s, 4.0 | |
| Milkor MGL | 2.68 | 0.51 | left 53 | 23.8 / -1.8 | 100% | 1 / 2 | 16% | 0.20 s, 3.6 | |
| AAROW 109 | 2.31 | 0.42 | left 14 | 20.5 / -0.0 | 100% | 1 / 2 | 19% | 0.20 s, 3.9 | |
| Stormender | 2.31 | 0.56 | right 19 | 20.6 / -0.0 | 100% | 1 / 2 | 21% | 0.20 s, 4.1 | |
| PILA | 2.48 | 0.51 | right 41 | 22.1 / 1.1 | 100% | 1 / 2 | 19% | 0.20 s, 3.7 | |
| Strela-P | 2.59 | 0.41 | right 70 | 23.1 / 1.0 | 100% | 1 / 2 | 20% | 0.20 s, 4.1 | |
| FGM-148 Javelin | 3.62 | 0.64 | left 25 | 32.2 / -1.0 | 100% | 1 / 2 | 24% | 0.20 s, 4.1 | |
| M79 | 2.17 | 0.43 | even | 19.3 / 0.4 | 100% | 1 / 2 | 20% | 0.20 s, 4.1 | |
| Tidewall W1 | 1.76 | 0.41 | even | 17.0 / 0.4 | 100% | 1 / 3 | 23% | 0.20 s, 5.0 | |
| Switchyard G3 | 2.31 | 0.46 | left 32 | 22.4 / -0.7 | 100% | 1 / 3 | 23% | 0.20 s, 4.6 | |
| Swarm M6 | 1.66 | 0.33 | right 49 | 18.8 / 1.1 | 100% | 1 / 6 | 18% | 0.20 s, 4.3 | |
| Undertow G1 | 1.76 | 0.38 | left 36 | 17.0 / -0.9 | 100% | 1 / 3 | 18% | 0.20 s, 4.3 | |
