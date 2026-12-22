# Brawl arenas: test report

Automated tests in Chromium, on a computer without a graphics card. Screen checks used a 1280×800 window and an emulated 390×844 phone.

**Not tested: a real phone, Safari, Firefox, sound by ear, people playing, two devices online.**

## New arenas — `frontend/tests/brawl_arenas_test.py`: 54 checks, 0 failed
- 280 bot fights: all finish, none crash, nobody ends up in a wall.
- Mirror fights (same character on both sides, 280 per arena): left side wins 46 to 50 %.
- Hazards cause 0 to 4 % of all damage. They shape movement more than they decide fights.
- In the quarry's *Dust storm* and *Active extraction* variants objects rarely break (1 to 3 in 14 fights), because rocks and machines are tough and far apart.
- Structures, switches, falling, wind shelter, trains and the reset between fights each have their own check.
- Close-range fighters find their way around containers, a chasm and a shutter.

## Older maps — `frontend/tests/brawl_oldmaps_test.py`: 23 checks, 0 failed
960 fights on the reworked maps and the same 960 on the maps as they were.

| Map | Length before → after (s) | Hazard share before → after | Objects broken per fight |
|---|---|---|---|
| classic | 25 → 28 | 0 → 1 % | 1.6 of 7 |
| dorm | 28 → 31 | 1 → 1 % | 1.3 of 7 |
| parade | 28 → 30 | 0 → 1 % | 1.2 of 8 |
| library | 35 → 31 | 1 → 1 % | 2.2 of 8 |
| canteen | 28 → 31 | 0 → 1 % | 1.6 of 8 |
| ward | 27 → 29 | 0 → 1 % | 0.2 of 5 |
| cross | 28 → 29 | 0 → 0 % | 0.3 of 8 |
| rail | 29 → 28 | 7 → 7 % | 0.7 of 10 |
| laser | 25 → 27 | 13 → 8 % | 1.0 of 9 |
| tiles | 29 → 29 | 8 → 6 % | 0.6 of 4 |
| volcano | 24 → 26 | 11 → 8 % | 0.6 of 7 |
| pool | 27 → 28 | 1 → 0 % | 0.8 of 8 |
| ice | 28 → 31 | 1 → 1 % | 1.1 of 6 |
| portal | 29 → 32 | 1 → 1 % | 1.2 of 5 |
| court | 23 → 29 | 15 → 7 % | 4.6 of 10 |
| desert | 27 → 28 | 0 → 0 % | 1.3 of 9 |
| or | 29 → 30 | 1 → 1 % | 0.8 of 5 |
| dark | 26 → 29 | 0 → 0 % | 1.3 of 7 |
| range | 27 → 28 | 6 → 4 % | 1.7 of 8 |
| storm | 26 → 27 | 6 → 5 % | 1.2 of 9 |
| exam | 27 → 28 | 0 → 1 % | 2.0 of 9 |
| poll | 28 → 28 | 1 → 0 % | 1.3 of 7 |
| gym | 27 → 29 | 1 → 0 % | 0.6 of 7 |
| amb | 28 → 28 | 2 → 1 % | 0.7 of 5 |
| fair | 26 → 31 | 1 → 1 % | 1.4 of 6 |
| farm | 27 → 28 | 1 → 1 % | 2.2 of 7 |
| roof | 26 → 30 | 1 → 2 % | 0.2 of 7 |
| kara | 28 → 29 | 1 → 1 % | 2.0 of 7 |
| lab | 28 → 28 | 0 → 2 % | 1.6 of 9 |
| haunt | 28 → 31 | 1 → 1 % | 2.2 of 9 |
| clock | 32 → 28 | 11 → 8 % | 0.4 of 8 |
| ruins | 37 → 27 | 1 → 0 % | 2.2 of 15 |

- Close-range weapons beat long-range ones in 52 % of mixed fights before and 47 % after (160 fights each; the difference is within chance).
- Mirror fights over all maps: left side wins 48 %.
- Every map's own rule still happens. Cover against laser, vehicles, balls, bullets and lightning is checked one by one.
- Objective modes were run on eight map and mode pairs; no cover stands on a zone.

Other suites after the change: character select 51/51, new variant characters 21/21, signatures 11/11.
