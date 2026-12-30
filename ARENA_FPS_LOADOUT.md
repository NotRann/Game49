# ARENA FPS: loadout during a match (v3.34)

Files: `arsenal/arena_loadout.js` (screen), `arsenal/arena_kit.js` (the three copies and their rules), `arsenal/src/arena/bench.js` (pictures), `arsenal/src/arena/play.js` (`refill`, `blade`).

## How a change is applied
1. The screen edits a draft. Closing keeps the draft for this match, "ยกเลิก" throws it away.
2. "ใช้ชุดนี้ ตอนเกิดใหม่" makes it the confirmed loadout. The foot of the screen says that it is waiting; it can be taken back until then.
3. At the next start the match asks for it (`K.loadout`) and `refill` builds the weapons. Until then gun, rounds, magazines, equipment and weapons taken from the ground stay as they are.

The match never pauses for this screen. Gun Game and parkour keep their own weapons, so the screen does not open there.

## What can be chosen
- Main guns by class, secondary guns (pistols, machine pistols, revolvers, launchers), close combat, lethal, tactical, colour of smoke. Rules of the match (forbidden classes, no equipment) and weapon level are respected.
- Every slot the Gunsmith allows for that gun, at most five parts, and any saved Gunsmith build. Parts that do not fit are not listed.
- The effect of a part is worked out by fitting it and comparing the numbers of this mode. Parts do not change damage here, and the screen says so.
- Perks have their own box under lethal and tactical (docs/ARENA_FPS_SPECIALIST.md). There are no field upgrades in this mode, so none are shown.

## Own loadouts
Up to ten, in `pcmArena` → `opt.kits`. Parts are stored by name. Whatever is locked, forbidden or gone is left out and named when a loadout is opened. Gunsmith builds and the Operations loadout are never written.

## Close combat
The weapon comes from the loadout; the first time from the melee slot of the Operations loadout. Hold V (phone: hold the change button) to take it out, press again or change guns to put it away. The gun that has to make room keeps its rounds.

| Kind | Damage | Reach | Swing |
|---|---|---|---|
| Knives, swords | 110 | 2.6 m | 0.42 to 0.62 s |
| Pairs | 100 | 2.4 m | 0.4 to 0.55 s |
| Heavy | 200 | 2.9 m | 1.55 times slower |
| Shields | 100 | 2.2 m | 1.25 times slower |
| Special | 135 | 2.5 m | 1.2 times slower |

Head hits do 1.6 times the damage, as before. Computer players do not carry a separate close combat weapon yet.

## Pictures
Drawn by the renderer of the match into a corner of its canvas before the match is drawn over it, then copied. No second WebGL context. The large picture is drawn only when something changes; small ones are made one at a time for what is on the screen.

Test: `python3 frontend/tests/arena_loadout_test.py`.

## Suggested builds and the light (v2.0)
Universe: PCM_REALISM_ARENA. Suggestions are sorted in two groups. By range: close quarters, balanced, long range. By playstyle: mobile, quick aim, recoil control, support, stealth. Each picks the sight that belongs to it (close quarters: the ELO open sight, or a small open one while that is locked) and close quarters takes a light. Own builds are never changed by a suggestion until it is pressed.

The light on a gun dazzles whoever looks into it (`arsenal/src/arena/torch.js`), the player and the computer players alike.
| Gives | Costs |
|---|---|
| Up to 16 m, in its cone, if the other looks at you and nothing is between: aim and sight go within 0.28 s, back after 0.75 s | You are noticed from the side and chosen first within 34 m; more noise, slower to raise and to walk |
| | Eyes get used to it after 1.6 s: from then on less than half |
Checked by `arsenal/tools/arena_torch_check.mjs` (18). The numbers were not tried by people.
