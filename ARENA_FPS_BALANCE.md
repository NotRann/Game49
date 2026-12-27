# ARENA FPS — balance of the weapons (v3.77)

For 150 health (200 until v3.48), in ARENA FPS and the firing range. REALISM and Brawl keep their own numbers. Rules: `arsenal/src/arena/balance.js`. Check: `node arsenal/tools/arena_damage_check.mjs $PWD` (every gun through the real match code); `--doc` writes the tables below.

* Every kind of weapon has a time to kill at four distances. A gun's own rhythm (rate, bursts and their pause, bolt, pump, trigger) says how many hits fit in, the damage follows. Easy guns (big magazine, little spread and climb, quick sight, long reach, quick reload) are up to 12 % slower, guns with more punch in the catalogue up to 10 % quicker.
* The distances of the steps come from the reach of each gun.
* Semi-automatic snipers (0.68 s, anti-materiel 1 s), self-loading shotguns (0.26–0.34 s) and magnums (0.19–0.33 s) can no longer be tapped faster than that. Before, any trigger could be pulled every 0.18 s.
* Median time to kill with body hits, nothing missed, at 5, 15, 30 and 50 m: SMG 0.31, 0.44, 0.80, 0.84 s · assault rifle 0.40, 0.40, 0.44, 0.54 s · battle rifle 0.35, 0.35, 0.37, 0.41 s · machine gun 0.37, 0.37, 0.38, 0.43 s · marksman (chest) 0.35, 0.35, 0.36, 0.36 s · pistol 0.51, 0.54, 1.08, 1.08 s · shotgun 0.00, 0.47, 1.56, 1.79 s.
* Parts from the Gunsmith do not change damage or distances. Melee, grenades, explosions, kill streaks and the machines they send were all scaled by three quarters, so they need the same number of hits as before. Launchers: see ARENA_FPS_WEAPON_INTEGRATION.md.
* Older measurement, from v3.31 with 200 health, not repeated for v3.49: computer players only (30 matches of 4 minutes, everybody against everybody, one random gun of each class): kills per death from 0.89 (battle rifles) to 1.18 (snipers); before this change 0.78 to 1.20. Computer players aim less steadily with sniper rifles than before.
* The kill times are calculated. How the guns feel against each other in a match has not been judged by a player.

* Shotguns (v3.53) keep their pellet damage while everybody has a quarter less health. Worked by hand they kill with one full load to about 8–10 m, self-loading ones with two quick shots, automatic ones with two to three. All reach further before they fall off.
* Slugs fit every shotgun. One bullet instead of eight pellets: worked by hand 112 damage (one hit above the waist inside its reach, then two), self-loading 88 (two hits), automatic 56 (three). The price: much wider from the hip, slower on the sight, more climb.
* Akita Akimbo has no reload. Sixteen shots without a pause overheat it, 2.6 s locked.
* v3.53: every gun a little stronger. Automatic guns and pistols kill 5–10 % sooner on average; shotguns, marksman and sniper rifles, which already needed one or two hits, hold their damage about a tenth further out. No gun is slower than in v3.49 at any of the four distances.

* v3.77: kills come sooner again. Goal times are .84 of v3.49 (they were .92), and guns that already need one or two hits hold their damage about a tenth further. Median close up now: SMG 0.28 s, assault rifle 0.35, battle rifle 0.33, machine gun 0.35 s. Melee, explosives and streaks were not changed. The medians listed above are those of v3.53.

## Assault rifles (91)

| Gun | Rounds/min | Magazine | Damage, hits to kill | Head |
|---|---|---|---|---|
| FN F2000 Tactical | 725 | 30 | to 21 m: 31.3, 5 · to 38.5 m: 25.9, 6 · to 55.5 m: 22.1, 7 · beyond: 19.2, 8 | ×1.6 |
| FAMAS Valorisé | 660 | 25 | to 36 m: 31.9, 5 · to 53.5 m: 26.4, 6 · beyond: 19.5, 8 | ×1.6 |
| TR-76 Geist | 670 | 30 | to 21.5 m: 31.5, 5 · to 32.5 m: 26, 6 · to 56.5 m: 22.2, 7 · beyond: 19.3, 8 | ×1.6 |
| SIG SG 550 | 720 | 30 | to 22.5 m: 31, 5 · to 41 m: 25.7, 6 · to 59 m: 21.9, 7 · beyond: 17, 9 | ×1.6 |
| OTs-14 Groza | 740 | 20 | to 19.5 m: 31.3, 5 · to 35.5 m: 25.9, 6 · to 51 m: 22.1, 7 · beyond: 19.2, 8 | ×1.6 |
| QBZ-95 | 695 | 30 | to 22 m: 32.5, 5 · to 33.5 m: 26.7, 6 · to 57.5 m: 22.7, 7 · beyond: 19.7, 8 | ×1.6 |
| FAMAS F1 | 695 | 25 | to 21 m: 31.5, 5 · to 38 m: 26, 6 · to 55 m: 22.2, 7 · beyond: 19.3, 8 | ×1.6 |
| ShAK-12 | 670 | 20 | to 37.5 m: 31.7, 5 · to 65 m: 26.2, 6 · beyond: 19.4, 8 | ×1.6 |
| IWI Tavor CTAR-21 | 770 | 30 | to 20 m: 32.3, 5 · to 36.5 m: 26.5, 6 · to 52.5 m: 22.5, 7 · beyond: 17.3, 9 | ×1.6 |
| Hyeon Burst | 750 | 30 | to 35.5 m: 41.2, 4 · to 51 m: 32.3, 5 · beyond: 26.5, 6 | ×1.6 |
| DS20 Mirage | 655 | 30 | to 41.5 m: 40.3, 4 · to 60.5 m: 31.8, 5 · beyond: 26.2, 6 | ×1.6 |
| ArmaLite AR-18 | 730 | 30 | to 36 m: 39.9, 4 · to 52.5 m: 31.5, 5 · beyond: 26, 6 | ×1.6 |
| M16A3 | 650 | 30 | to 42 m: 41.2, 4 · to 61.5 m: 32.3, 5 · beyond: 26.5, 6 | ×1.6 |
| FAMAS G2 FELIN | 760 | 30 | to 36.5 m: 39.5, 4 · to 52.5 m: 31.3, 5 · beyond: 25.9, 6 | ×1.6 |
| AN-94 (MW19) | 750 | 30 | to 27 m: 40.4, 4 · to 53.5 m: 31.7, 5 · beyond: 26.2, 6 | ×1.6 |
| Axion | 695 | 30 | to 22 m: 32.3, 5 · to 33 m: 26.5, 6 · to 57.5 m: 22.5, 7 · beyond: 19.6, 8 | ×1.6 |
| Cronen Osprey | 740 | 30 | to 19 m: 31.5, 5 · to 35 m: 26, 6 · to 50 m: 22.2, 7 · beyond: 17.1, 9 | ×1.6 |
| SIG MCX (BO7) | 750 | 30 | to 21.5 m: 31.5, 5 · to 38.5 m: 26, 6 · to 55.5 m: 22.2, 7 · beyond: 17.1, 9 | ×1.6 |
| MXR-17 | 745 | 25 | to 19 m: 32.3, 5 · to 34.5 m: 26.5, 6 · to 49.5 m: 22.5, 7 · beyond: 19.6, 8 | ×1.6 |
| Peacekeeper Mk1 | 655 | 30 | to 33.5 m: 31.9, 5 · to 49.5 m: 26.4, 6 · beyond: 19.5, 8 | ×1.6 |
| EGRT-17 | 780 | 34 | to 31.5 m: 25.8, 6 · to 52.5 m: 22.1, 7 · beyond: 17.1, 9 | ×1.6 |
| Maddox RFB | 665 | 40 | to 23.5 m: 32.3, 5 · to 36 m: 26.5, 6 · to 62 m: 22.5, 7 · beyond: 19.6, 8 | ×1.6 |
| X9 Maverick | 730 | 30 | to 21 m: 32, 5 · to 38 m: 26.4, 6 · to 54.5 m: 22.4, 7 · beyond: 19.5, 8 | ×1.6 |
| MK35 ISR | 675 | 30 | to 36 m: 32.2, 5 · to 62.5 m: 22.5, 7 · beyond: 19.6, 8 | ×1.6 |
| TKB-022PM | 680 | 30 | to 22.5 m: 32, 5 · to 33.5 m: 26.4, 6 · to 58.5 m: 22.4, 7 · beyond: 19.5, 8 | ×1.6 |
| AN-94 (MWIII) | 681 | 30 | to 22 m: 30.8, 5 · to 39.5 m: 25.5, 6 · to 57 m: 21.8, 7 · beyond: 19.1, 8 | ×1.6 |
| HK G36 | 735 | 30 | to 20.5 m: 31.8, 5 · to 37.5 m: 26.2, 6 · to 54 m: 22.3, 7 · beyond: 19.4, 8 | ×1.6 |
| QBZ-97 | 685 | 30 | to 24 m: 31.5, 5 · to 43 m: 26, 6 · to 62.5 m: 22.2, 7 · beyond: 19.3, 8 | ×1.6 |
| Remington ACR | 714 | 30 | to 22 m: 30.8, 5 · to 40 m: 25.5, 6 · to 57.5 m: 21.8, 7 · beyond: 19.1, 8 | ×1.6 |
| BAL-27 | 785 | 30 | to 36.5 m: 25.9, 6 · to 60 m: 22.2, 7 · beyond: 17.1, 9 | ×1.6 |
| M4A1 Block III | 811 | 30 | to 30 m: 25.8, 6 · to 49 m: 19.2, 8 · beyond: 17.1, 9 | ×1.6 |
| FN SCAR-L | 625 | 30 | to 38 m: 31.7, 5 · to 56.5 m: 26.2, 6 · beyond: 22.3, 7 | ×1.6 |
| HK HK93A2 / HK33 | 725 | 30 | to 21.5 m: 32, 5 · to 39.5 m: 26.4, 6 · to 57 m: 22.4, 7 · beyond: 19.5, 8 | ×1.6 |
| Steyr AUG A3 | 700 | 30 | to 22.5 m: 31.8, 5 · to 41 m: 26.2, 6 · to 59.5 m: 22.3, 7 · beyond: 19.4, 8 | ×1.6 |
| AAC Honey Badger | 695 | 30 | to 22 m: 31.5, 5 · to 40 m: 26, 6 · to 58 m: 22.2, 7 · beyond: 19.3, 8 | ×1.6 |
| B&T APC556 | 740 | 30 | to 22 m: 32.3, 5 · to 40 m: 26.5, 6 · to 58 m: 22.5, 7 · beyond: 19.6, 8 | ×1.6 |
| SIG MCX (MWII) | 650 | 30 | to 38.5 m: 32.2, 5 · to 56.5 m: 26.5, 6 · beyond: 19.6, 8 | ×1.6 |
| Colt Model 723 | 722 | 30 | to 21.5 m: 31.8, 5 · to 39 m: 26.2, 6 · to 56.5 m: 22.3, 7 · beyond: 19.4, 8 | ×1.6 |
| HK HK433 | 750 | 30 | to 19.5 m: 31.3, 5 · to 35.5 m: 25.9, 6 · to 51 m: 22.1, 7 · beyond: 17.1, 9 | ×1.6 |
| Colt M4A1 | 800 | 30 | to 30 m: 25.8, 6 · to 49 m: 19.2, 8 · beyond: 17.1, 9 | ×1.6 |
| SIG MCX (MW19) | 765 | 30 | to 37 m: 25.8, 6 · to 60.5 m: 22.1, 7 · beyond: 17.1, 9 | ×1.6 |
| IWI Galil ACE | 665 | 30 | to 33.5 m: 32.4, 5 · to 50 m: 26.7, 6 · beyond: 19.7, 8 | ×1.6 |
| SIG SG 551 | 730 | 30 | to 22 m: 31.3, 5 · to 39.5 m: 25.9, 6 · to 57 m: 22.1, 7 · beyond: 17.1, 9 | ×1.6 |
| VX Compact | 740 | 30 | to 21.5 m: 32.5, 5 · to 38.5 m: 26.7, 6 · to 55.5 m: 22.7, 7 · beyond: 19.7, 8 | ×1.6 |
| AK-105 | 765 | 30 | to 35.5 m: 25.8, 6 · to 58 m: 22.1, 7 · beyond: 17.1, 9 | ×1.6 |
| AKS-74U | 698 | 30 | to 15.5 m: 32.3, 5 · to 24 m: 26.5, 6 · to 41 m: 22.5, 7 · beyond: 19.6, 8 | ×1.6 |
| HS Produkt VHS-K2 | 675 | 30 | to 30.5 m: 32.2, 5 · to 53 m: 22.5, 7 · beyond: 19.6, 8 | ×1.6 |
| M13C | 780 | 30 | to 38 m: 26.6, 6 · to 55 m: 22.7, 7 · beyond: 17.4, 9 | ×1.6 |
| CETME Model L | 780 | 30 | to 37 m: 26.6, 6 · to 60.5 m: 22.7, 7 · beyond: 17.4, 9 | ×1.6 |
| AS Val | 885 | 20 | to 16 m: 26.7, 6 · to 28.5 m: 22.7, 7 · to 40.5 m: 19.7, 8 · beyond: 15.6, 10 | ×1.6 |
| Han 86 | 710 | 30 | to 21.5 m: 32.3, 5 · to 33 m: 26.5, 6 · to 56.5 m: 22.5, 7 · beyond: 19.6, 8 | ×1.6 |
| AK-12K | 720 | 30 | to 22 m: 31, 5 · to 40 m: 25.7, 6 · to 58 m: 21.9, 7 · beyond: 19.1, 8 | ×1.6 |
| AK-74N | 638 | 30 | to 37 m: 32.4, 5 · to 54.5 m: 26.7, 6 · beyond: 22.7, 7 | ×1.6 |
| FG 42 | 775 | 20 | to 20.5 m: 31.3, 5 · to 37.5 m: 25.9, 6 · to 53.5 m: 22.1, 7 · beyond: 17.1, 9 | ×1.6 |
| CZ 805 BREN A2 | 715 | 30 | to 22.5 m: 31.8, 5 · to 34 m: 26.2, 6 · to 59 m: 22.3, 7 · beyond: 19.4, 8 | ×1.6 |
| STG44 | 765 | 30 | to 21 m: 32, 5 · to 37.5 m: 26.4, 6 · to 54.5 m: 22.4, 7 · beyond: 19.5, 8 | ×1.6 |
| AK-103 | 600 | 30 | to 43.5 m: 32.9, 5 · to 64.5 m: 27, 6 · beyond: 22.9, 7 | ×1.6 |
| Galil ACE | 700 | 30 | to 37 m: 31.9, 5 · to 64 m: 22.4, 7 · beyond: 19.5, 8 | ×1.6 |
| FN FAL | 685 | 20 | to 37 m: 31.9, 5 · to 54.5 m: 26.4, 6 · beyond: 19.5, 8 | ×1.6 |
| FN SCAR-H | 745 | 20 | to 20.5 m: 31.3, 5 · to 37.5 m: 25.9, 6 · to 54 m: 22.1, 7 · beyond: 19.2, 8 | ×1.6 |
| AK-47 | 560 | 30 | to 24 m: 42.9, 4 · to 56.5 m: 33.2, 5 · beyond: 27.2, 6 | ×1.6 |
| MK18 CQBR | 800 | 30 | to 24.5 m: 25.6, 6 · to 40.5 m: 19.1, 8 · beyond: 17, 9 | ×1.6 |
| M16A4 | 650 | 30 | to 43.5 m: 41.2, 4 · to 64 m: 32.3, 5 · beyond: 26.5, 6 | ×1.6 |
| C7A2 | 700 | 30 | to 23 m: 31.8, 5 · to 41.5 m: 26.2, 6 · to 60 m: 22.3, 7 · beyond: 19.4, 8 | ×1.6 |
| SIG MCX Rattler | 750 | 30 | to 12 m: 32, 5 · to 22 m: 26.4, 6 · to 32 m: 22.4, 7 · beyond: 19.5, 8 | ×1.6 |
| HK G36K | 735 | 30 | to 18 m: 31.8, 5 · to 33 m: 26.2, 6 · to 47.5 m: 22.3, 7 · beyond: 19.4, 8 | ×1.6 |
| HK G36C | 735 | 30 | to 15.5 m: 31.5, 5 · to 28 m: 26, 6 · to 40.5 m: 22.2, 7 · beyond: 19.3, 8 | ×1.6 |
| AK-104 | 600 | 30 | to 35 m: 32.7, 5 · to 51.5 m: 26.9, 6 · beyond: 22.8, 7 | ×1.6 |
| HK HK416 | 780 | 30 | to 36.5 m: 26.1, 6 · to 60 m: 22.3, 7 · beyond: 17.2, 9 | ×1.6 |
| Daewoo K2 | 730 | 30 | to 22 m: 31.8, 5 · to 40 m: 26.2, 6 · to 57.5 m: 22.3, 7 · beyond: 19.4, 8 | ×1.6 |
| Daewoo K1A | 820 | 30 | to 29.5 m: 25.8, 6 · to 41.5 m: 19.2, 8 · beyond: 17.1, 9 | ×1.6 |
| Type 88 | 620 | 75 | to 35 m: 31.4, 5 · to 51.5 m: 26, 6 · beyond: 19.3, 8 | ×1.6 |
| C8A3 | 780 | 30 | to 33 m: 25.9, 6 · to 54.5 m: 22.2, 7 · beyond: 17.1, 9 | ×1.6 |
| C25 | 760 | 30 | to 35 m: 25.9, 6 · to 50.5 m: 22.2, 7 · beyond: 17.1, 9 | ×1.6 |
| M231 | 1100 | 30 | to 9 m: 21.8, 7 · to 15.5 m: 19.1, 8 · to 23.5 m: 15.2, 10 · beyond: 12.7, 12 | ×1.6 |
| HK M38A7 | 790 | 30 | to 36.5 m: 26.1, 6 · to 59.5 m: 22.3, 7 · beyond: 17.2, 9 | ×1.6 |
| L85A2 | 690 | 30 | to 24.5 m: 31.8, 5 · to 44.5 m: 26.2, 6 · to 64 m: 22.3, 7 · beyond: 19.4, 8 | ×1.6 |
| L22A2 | 700 | 30 | to 14.5 m: 31.3, 5 · to 26.5 m: 25.9, 6 · to 38.5 m: 22.1, 7 · beyond: 19.2, 8 | ×1.6 |
| EF88 | 760 | 30 | to 38.5 m: 26.1, 6 · to 55.5 m: 22.3, 7 · beyond: 17.2, 9 | ×1.6 |
| AK-15 | 700 | 30 | to 36.5 m: 32.7, 5 · to 63.5 m: 26.9, 6 · beyond: 19.8, 8 | ×1.6 |
| AK-19 | 700 | 30 | to 22 m: 31.8, 5 · to 40.5 m: 26.2, 6 · to 58 m: 22.3, 7 · beyond: 19.4, 8 | ×1.6 |
| VHS-D2 | 760 | 30 | to 41 m: 26.1, 6 · to 59 m: 22.3, 7 · beyond: 17.2, 9 | ×1.6 |
| Stoner 63A | 700 | 30 | to 26 m: 32.3, 5 · to 47 m: 26.5, 6 · to 67.5 m: 22.5, 7 · beyond: 19.6, 8 | ×1.6 |
| Hornbill KR6 | 780 | 36 | to 33.5 m: 25.6, 6 · to 55.5 m: 19.1, 8 · beyond: 17, 9 | ×1.6 |
| Monsoon A3 | 700 | 30 | to 22 m: 31.5, 5 · to 40 m: 26, 6 · to 57.5 m: 22.2, 7 · beyond: 19.3, 8 | ×1.6 |
| Ionfall C11 | 600 | 28 | to 40 m: 31.9, 5 · to 59.5 m: 26.4, 6 · beyond: 22.4, 7 | ×1.6 |
| Whisperline S4 | 740 | 30 | to 18 m: 25.2, 6 · to 31.5 m: 21.6, 7 · to 44.5 m: 18.9, 8 · beyond: 15.1, 10 | ×1.6 |
| Sleeper 47 | 590 | 30 | to 20 m: 42.1, 4 · to 30.5 m: 32.8, 5 · to 56 m: 26.9, 6 · beyond: 22.8, 7 | ×1.6 |
| Twinrail H2 | 680 | 30 | to 21 m: 31.3, 5 · to 38 m: 25.9, 6 · to 55 m: 22.1, 7 · beyond: 19.2, 8 | ×1.6 |
| Shuttle K2 | 860 | 32 | to 18.5 m: 25.5, 6 · to 32.5 m: 21.8, 7 · to 51.5 m: 19.1, 8 · beyond: 15.2, 10 | ×1.6 |
| Taphan B7 | 620 | 26 | to 33.5 m: 32.2, 5 · to 49.5 m: 26.5, 6 · beyond: 19.6, 8 | ×1.6 |

## Submachine guns (75)

| Gun | Rounds/min | Magazine | Damage, hits to kill | Head |
|---|---|---|---|---|
| PPSh-41 | 909 | 71 | to 9.5 m: 31.2, 5 · to 16.5 m: 22, 7 · to 26.5 m: 15.3, 10 · beyond: 11.7, 13 | ×1.6 |
| Wz. 55 Striga | 800 | 32 | to 11.5 m: 31.5, 5 · to 20.5 m: 26, 6 · to 32 m: 17.1, 9 · beyond: 13.9, 11 | ×1.6 |
| CMMG Four Six | 855 | 40 | to 11 m: 31.2, 5 · to 19 m: 22, 7 · to 28 m: 17, 9 · beyond: 12.7, 12 | ×1.6 |
| Bizon (MWII) | 765 | 64 | to 10.5 m: 32.4, 5 · to 19 m: 26.6, 6 · to 29 m: 17.4, 9 · beyond: 14.1, 11 | ×1.6 |
| Bizon (BOCW) | 810 | 64 | to 12.5 m: 32.1, 5 · to 18 m: 26.4, 6 · to 31 m: 17.3, 9 · beyond: 12.9, 12 | ×1.6 |
| Bizon (MW19) | 880 | 64 | to 12 m: 32.4, 5 · to 20.5 m: 22.6, 7 · to 30.5 m: 15.6, 10 · beyond: 12.9, 12 | ×1.6 |
| Dravec 45 | 925 | 36 | to 12.5 m: 31.8, 5 · to 21 m: 22.3, 7 · to 31.5 m: 15.4, 10 · beyond: 11.8, 13 | ×1.6 |
| Ryden 45K | 880 | 30 | to 12 m: 32.4, 5 · to 20.5 m: 22.6, 7 · to 30 m: 17.4, 9 · beyond: 12.9, 12 | ×1.6 |
| REV-46 | 845 | 35 | to 12 m: 31.8, 5 · to 20.5 m: 26.2, 6 · to 30.5 m: 17.2, 9 · beyond: 12.8, 12 | ×1.6 |
| Sturmwolf 45 | 800 | 32 | to 12 m: 31.5, 5 · to 22 m: 26, 6 · to 33.5 m: 17.1, 9 · beyond: 13.9, 11 | ×1.6 |
| HK UMP45 | 765 | 25 | to 10.5 m: 32.1, 5 · to 19 m: 26.4, 6 · to 29 m: 19.5, 8 · beyond: 14.1, 11 | ×1.6 |
| Beretta PMX | 915 | 30 | to 11 m: 31.8, 5 · to 18.5 m: 22.3, 7 · to 27 m: 15.4, 10 · beyond: 12.8, 12 | ×1.6 |
| B&T APC45 | 825 | 25 | to 13.5 m: 31.5, 5 · to 19.5 m: 26, 6 · to 30 m: 17.1, 9 · beyond: 13.9, 11 | ×1.6 |
| Lachmann Shroud | 780 | 30 | to 11 m: 31.2, 5 · to 20 m: 25.8, 6 · to 31 m: 17, 9 · beyond: 13.9, 11 | ×1.6 |
| Milano 821 | 915 | 32 | to 12.5 m: 31.2, 5 · to 21.5 m: 22, 7 · to 31.5 m: 15.3, 10 · beyond: 11.7, 13 | ×1.6 |
| KSP 45 | 865 | 30 | to 12 m: 31.5, 5 · to 20.5 m: 22.2, 7 · to 30 m: 17.1, 9 · beyond: 12.8, 12 | ×1.6 |
| LWRC SMG-45 | 855 | 25 | to 14 m: 31.5, 5 · to 24 m: 22.2, 7 · to 35.5 m: 17.1, 9 · beyond: 12.8, 12 | ×1.6 |
| Gremlin | 915 | 30 | to 11.5 m: 32.4, 5 · to 20 m: 22.6, 7 · to 29 m: 17.4, 9 · beyond: 12.9, 12 | ×1.6 |
| Kogot-7 | 780 | 30 | to 11 m: 31.5, 5 · to 20.5 m: 26, 6 · to 31.5 m: 19.3, 8 · beyond: 13.9, 11 | ×1.6 |
| Kel-Tec P50 | 845 | 50 | to 12 m: 31.2, 5 · to 20 m: 22, 7 · to 29.5 m: 17, 9 · beyond: 12.7, 12 | ×1.6 |
| Vector (MWII) | 1090 | 25 | to 9 m: 26, 6 · to 14.5 m: 19.3, 8 · to 22.5 m: 13.9, 11 · beyond: 10.9, 14 | ×1.6 |
| Ingram MAC-10 | 920 | 30 | to 11 m: 31.5, 5 · to 18.5 m: 22.2, 7 · to 27.5 m: 17.1, 9 · beyond: 12.8, 12 | ×1.6 |
| OTs-9 | 910 | 30 | to 13 m: 32.4, 5 · to 22 m: 22.6, 7 · to 32.5 m: 17.4, 9 · beyond: 12.9, 12 | ×1.6 |
| LAPA SM Modelo 3 | 905 | 32 | to 12.5 m: 30.9, 5 · to 21.5 m: 21.9, 7 · to 31.5 m: 15.2, 10 · beyond: 11.7, 13 | ×1.6 |
| Intratec TEC-9 | 865 | 32 | to 12 m: 32.1, 5 · to 20.5 m: 26.4, 6 · to 30.5 m: 17.3, 9 · beyond: 12.9, 12 | ×1.6 |
| IMI Uzi (MW19) | 765 | 32 | to 11.5 m: 31.5, 5 · to 20.5 m: 26, 6 · to 32 m: 19.3, 8 · beyond: 13.9, 11 | ×1.6 |
| Vector (MW19) | 1090 | 25 | to 8.5 m: 26, 6 · to 13.5 m: 19.3, 8 · to 21 m: 13.9, 11 · beyond: 10.9, 14 | ×1.6 |
| ISO Nightshade | 795 | 30 | to 11 m: 31.8, 5 · to 19.5 m: 26.2, 6 · to 30.5 m: 17.2, 9 · beyond: 14, 11 | ×1.6 |
| MPC-25 | 860 | 30 | to 12.5 m: 31.2, 5 · to 21 m: 22, 7 · to 31.5 m: 17, 9 · beyond: 12.7, 12 | ×1.6 |
| Razor 9mm | 845 | 30 | to 13.5 m: 32.6, 5 · to 20 m: 26.8, 6 · to 34.5 m: 17.4, 9 · beyond: 12.9, 12 | ×1.6 |
| RK-9 | 855 | 30 | to 13 m: 32.1, 5 · to 21.5 m: 22.4, 7 · to 32 m: 17.3, 9 · beyond: 12.9, 12 | ×1.6 |
| HK MP5 (BO6) | 789 | 30 | to 10.5 m: 32.4, 5 · to 19 m: 26.6, 6 · to 29.5 m: 17.4, 9 · beyond: 14.1, 11 | ×1.6 |
| IWI Uzi Pro | 820 | 32 | to 13 m: 32.1, 5 · to 19 m: 26.4, 6 · to 29.5 m: 17.3, 9 · beyond: 14.1, 11 | ×1.6 |
| CMMG MkG | 810 | 33 | to 12.5 m: 31.8, 5 · to 18 m: 26.2, 6 · to 28 m: 17.2, 9 · beyond: 14, 11 | ×1.6 |
| IMI Uzi (MWIII) | 800 | 32 | to 13.5 m: 31.2, 5 · to 19.5 m: 25.8, 6 · to 30 m: 17, 9 · beyond: 13.9, 11 | ×1.6 |
| CZ EVO 3 (MWIII) | 885 | 30 | to 12.5 m: 31.8, 5 · to 21 m: 22.3, 7 · to 31 m: 17.2, 9 · beyond: 12.8, 12 | ×1.6 |
| HK UMP9 | 865 | 30 | to 12 m: 31.8, 5 · to 20 m: 22.3, 7 · to 29.5 m: 17.2, 9 · beyond: 12.8, 12 | ×1.6 |
| Tavor 9mm | 915 | 32 | to 10.5 m: 32.4, 5 · to 18 m: 22.6, 7 · to 27 m: 15.6, 10 · beyond: 12.9, 12 | ×1.6 |
| MX9 | 800 | 25 | to 11 m: 32.4, 5 · to 20 m: 26.6, 6 · to 31 m: 17.4, 9 · beyond: 14.1, 11 | ×1.6 |
| HK MP7 (MWII) | 915 | 40 | to 11.5 m: 31.2, 5 · to 20 m: 22, 7 · to 32 m: 15.3, 10 · beyond: 11.7, 13 | ×1.6 |
| HK MP5 (MWII) | 895 | 30 | to 11.5 m: 32.1, 5 · to 19.5 m: 22.4, 7 · to 29 m: 17.3, 9 · beyond: 12.9, 12 | ×1.6 |
| AR-57 | 855 | 50 | to 12.5 m: 32.4, 5 · to 21.5 m: 22.6, 7 · to 31.5 m: 17.4, 9 · beyond: 12.9, 12 | ×1.6 |
| SIG Sauer MPX | 915 | 30 | to 12.5 m: 31.8, 5 · to 21.5 m: 22.3, 7 · to 31.5 m: 15.4, 10 · beyond: 11.8, 13 | ×1.6 |
| ISO 9mm | 795 | 33 | to 14 m: 31.5, 5 · to 20.5 m: 26, 6 · to 31.5 m: 17.1, 9 · beyond: 13.9, 11 | ×1.6 |
| AKS-74U | 805 | 30 | to 13.5 m: 31.5, 5 · to 19.5 m: 26, 6 · to 30 m: 17.1, 9 · beyond: 13.9, 11 | ×1.6 |
| LC10 | 920 | 30 | to 12.5 m: 32.1, 5 · to 21.5 m: 22.4, 7 · to 31.5 m: 15.5, 10 · beyond: 11.8, 13 | ×1.6 |
| HK MP5A3 | 800 | 30 | to 9.5 m: 33.2, 5 · to 17.5 m: 27.2, 6 · to 27.5 m: 17.6, 9 · beyond: 14.3, 11 | ×1.6 |
| CZ EVO 3 (MW19) | 930 | 30 | to 11.5 m: 32.4, 5 · to 19 m: 22.6, 7 · to 28.5 m: 15.6, 10 · beyond: 11.9, 13 | ×1.6 |
| B&T APC9 | 855 | 30 | to 11.5 m: 31.2, 5 · to 20 m: 22, 7 · to 29.5 m: 17, 9 · beyond: 12.7, 12 | ×1.6 |
| X-58 Nyx | 850 | 30 | to 12 m: 32.1, 5 · to 21 m: 26.4, 6 · to 30.5 m: 17.3, 9 · beyond: 12.9, 12 | ×1.6 |
| Carbon 57 | 795 | 50 | to 14 m: 31.5, 5 · to 20 m: 26, 6 · to 31 m: 17.1, 9 · beyond: 12.8, 12 | ×1.6 |
| CZ EVO 3 | 779 | 30 | to 10 m: 32.6, 5 · to 18.5 m: 26.8, 6 · to 28.5 m: 19.7, 8 · beyond: 14.2, 11 | ×1.6 |
| B&T MP9-N | 780 | 30 | to 11 m: 31.5, 5 · to 20 m: 26, 6 · to 31 m: 17.1, 9 · beyond: 13.9, 11 | ×1.6 |
| PP-19 Vityaz | 775 | 30 | to 12 m: 31.2, 5 · to 22 m: 25.8, 6 · to 34 m: 17, 9 · beyond: 13.9, 11 | ×1.6 |
| FN P90 (MWII) | 900 | 50 | to 11 m: 32.1, 5 · to 19 m: 22.4, 7 · to 30.5 m: 15.5, 10 · beyond: 11.8, 13 | ×1.6 |
| Steyr AUG A3 | 925 | 32 | to 11.5 m: 32.1, 5 · to 19 m: 22.4, 7 · to 28 m: 15.5, 10 · beyond: 11.8, 13 | ×1.6 |
| FN P90 (MW19) | 800 | 50 | to 12.5 m: 32.4, 5 · to 18 m: 26.6, 6 · to 28 m: 17.4, 9 · beyond: 12.9, 12 | ×1.6 |
| HK MP7 (MW19) | 950 | 40 | to 9.5 m: 31.5, 5 · to 16 m: 22.2, 7 · to 26 m: 15.4, 10 · beyond: 11.8, 13 | ×1.6 |
| HK MP5K | 900 | 30 | to 8.5 m: 32.9, 5 · to 14 m: 22.8, 7 · to 21 m: 17.5, 9 · beyond: 13, 12 | ×1.6 |
| Mini Uzi | 950 | 32 | to 9.5 m: 31.2, 5 · to 16.5 m: 22, 7 · to 26.5 m: 15.3, 10 · beyond: 11.7, 13 | ×1.6 |
| M3A1 | 450 | 30 | to 12.5 m: 59.6, 3 · to 20.5 m: 42.3, 4 · to 26 m: 32.9, 5 · beyond: 22.8, 7 | ×1.6 |
| MGV-176 | 1100 | 161 | to 10.5 m: 25.2, 6 · to 16.5 m: 16.8, 9 · to 24.5 m: 12.6, 12 · beyond: 10.8, 14 | ×1.6 |
| OTs-126 | 700 | 30 | to 13.5 m: 40.4, 4 · to 24.5 m: 26.2, 6 · to 33.5 m: 19.4, 8 · beyond: 15.4, 10 | ×1.6 |
| SMX-9 | 900 | 30 | to 11.5 m: 31.8, 5 · to 19.5 m: 22.3, 7 · to 28.5 m: 15.4, 10 · beyond: 12.8, 12 | ×1.6 |
| RAMA 1130 | 1130 | 60 | to 8.5 m: 25.6, 6 · to 15.5 m: 19.1, 8 · to 23 m: 12.7, 12 · beyond: 10.9, 14 | ×1.6 |
| FIVE-0 | 950 | 35 | to 11.5 m: 31.5, 5 · to 19.5 m: 22.2, 7 · to 31.5 m: 15.4, 10 · beyond: 11.8, 13 | ×1.6 |
| Arm Pistol | 700 | 20 | to 17 m: 42.3, 4 · to 25.5 m: 32.9, 5 · to 42 m: 19.8, 8 · beyond: 15.7, 10 | ×1.6 |
| Coilgun | 900 | 25 | to 6.5 m: 30.3, 5 · to 11 m: 21.6, 7 · to 16.5 m: 15.1, 10 · beyond: 11.6, 13 | ×1.6 |
| Colt 633 | 900 | 32 | to 9.5 m: 32.1, 5 · to 16 m: 22.4, 7 · to 24 m: 15.5, 10 · beyond: 12.9, 12 | ×1.6 |
| PDC-45 | 420 | 10 | to 14 m: 60.6, 3 · to 25.5 m: 42.8, 4 · to 43.5 m: 33.2, 5 · beyond: 27.2, 6 | ×1.6 |
| Stormcell V | 900 | 36 | to 9 m: 30.3, 5 · to 15.5 m: 21.6, 7 · to 23 m: 15.1, 10 · beyond: 11.6, 13 | ×1.6 |
| Tuktuk 9R | 950 | 32 | to 8.5 m: 30.6, 5 · to 14 m: 21.8, 7 · to 23 m: 15.2, 10 · beyond: 11.7, 13 | ×1.6 |
| Gecko PD5 | 880 | 42 | to 10 m: 30.3, 5 · to 16.5 m: 21.6, 7 · to 27 m: 15.1, 10 · beyond: 11.6, 13 | ×1.6 |
| Mantis S2 | 800 | 28 | to 9 m: 30.3, 5 · to 15.5 m: 21.6, 7 · to 25 m: 15.1, 10 · beyond: 11.6, 13 | ×1.6 |
| Static M3 | 780 | 33 | to 19 m: 38.4, 4 · to 28 m: 25.4, 6 · beyond: 19, 8 | ×1.6 |

## Battle rifles (15)

| Gun | Rounds/min | Magazine | Damage, hits to kill | Head |
|---|---|---|---|---|
| SIG MCX-SPEAR | 600 | 20 | to 39.5 m: 39.4, 4 · to 65.5 m: 31.2, 5 · beyond: 25.8, 6 | ×1.6 |
| Patriot XMR | 650 | 20 | to 23.5 m: 38.5, 4 · to 61.5 m: 30.5, 5 · beyond: 25.4, 6 | ×1.6 |
| ACR .450 | 555 | 20 | to 48.5 m: 40.3, 4 · beyond: 31.7, 5 | ×1.6 |
| CZ BREN 2 BR | 620 | 20 | to 27.5 m: 40.7, 4 · to 71.5 m: 31.9, 5 · beyond: 26.3, 6 | ×1.6 |
| Beretta ARX200 | 540 | 20 | to 42.5 m: 38.8, 4 · beyond: 30.7, 5 | ×1.6 |
| HCAR | 550 | 20 | to 44.5 m: 40.3, 4 · beyond: 31.7, 5 | ×1.6 |
| HK HK91A2 | 610 | 20 | to 26 m: 39.2, 4 · to 67.5 m: 30.9, 5 · beyond: 25.7, 6 | ×1.6 |
| M14 | 620 | 20 | to 26 m: 40.4, 4 · to 67.5 m: 31.7, 5 · beyond: 26.2, 6 | ×1.6 |
| FN SCAR-H | 565 | 20 | to 43 m: 40, 4 · beyond: 31.5, 5 | ×1.6 |
| FTAC Recon | 540 | 10 | to 50 m: 40.3, 4 · beyond: 31.7, 5 | ×1.6 |
| Cronen Squall | 535 | 20 | to 45.5 m: 40.6, 4 · beyond: 31.9, 5 | ×1.6 |
| SA58 SPR | 480 | 20 | to 82 m: 41.8, 4 · beyond: 32.7, 5 | ×1.6 |
| Banyan BR8 | 520 | 20 | to 72 m: 40.8, 4 · beyond: 32.1, 5 | ×1.6 |
| Lodestone G7 | 330 | 14 | to 69.5 m: 63.1, 3 · beyond: 44.2, 4 | ×1.6 |
| Estuary R4 | 460 | 18 | to 76 m: 56.8, 3 · beyond: 41, 4 | ×1.6 |

## Machine guns (53)

| Gun | Rounds/min | Magazine | Damage, hits to kill | Head |
|---|---|---|---|---|
| APOC-338 | 645 | 100 | to 64 m: 31.7, 5 · beyond: 26.3, 6 | ×1.6 |
| MK.78 | 675 | 75 | to 49 m: 31.6, 5 · beyond: 26, 6 | ×1.6 |
| Type 73 | 615 | 100 | to 77 m: 31.7, 5 · beyond: 26.3, 6 | ×1.6 |
| XM325 | 745 | 60 | to 46.5 m: 31.1, 5 · to 76.5 m: 25.8, 6 · beyond: 22, 7 | ×1.6 |
| Mammoth | 705 | 100 | to 50 m: 31.1, 5 · to 82 m: 25.8, 6 · beyond: 22, 7 | ×1.6 |
| PU-21 | 715 | 75 | to 43 m: 31.1, 5 · to 70.5 m: 25.8, 6 · beyond: 22, 7 | ×1.6 |
| GPMG-7 | 615 | 50 | to 82 m: 31.9, 5 · beyond: 26.4, 6 | ×1.6 |
| Feng 82 | 655 | 100 | to 44.5 m: 31.1, 5 · beyond: 25.7, 6 | ×1.6 |
| PKP Pecheneg | 640 | 100 | to 75.5 m: 32.2, 5 · beyond: 26.6, 6 | ×1.6 |
| TAQ Eradicator | 725 | 100 | to 43 m: 31.3, 5 · to 71 m: 26, 6 · beyond: 22.1, 7 | ×1.6 |
| TAQ Evolvere | 625 | 100 | to 75 m: 32.2, 5 · beyond: 26.6, 6 | ×1.6 |
| IWI Negev NG7 | 615 | 100 | to 76 m: 31, 5 · beyond: 25.8, 6 | ×1.6 |
| RPD | 630 | 100 | to 75 m: 32.4, 5 · beyond: 26.8, 6 | ×1.6 |
| M60 | 670 | 100 | to 44.5 m: 32.3, 5 · beyond: 26.5, 6 | ×1.6 |
| CETME Ameli | 675 | 100 | to 50 m: 31.3, 5 · to 82.5 m: 26, 6 · beyond: 22.1, 7 | ×1.6 |
| PKM | 750 | 100 | to 48 m: 32.3, 5 · to 78.5 m: 26.6, 6 · beyond: 22.6, 7 | ×1.6 |
| Rheinmetall MG5 | 715 | 120 | to 44.5 m: 31.6, 5 · to 73 m: 26.1, 6 · beyond: 22.2, 7 | ×1.6 |
| MG 34 | 715 | 50 | to 50.5 m: 31.3, 5 · to 82.5 m: 26, 6 · beyond: 22.1, 7 | ×1.6 |
| FN Minimi / M249 | 750 | 200 | to 27 m: 31.7, 5 · to 70 m: 26, 6 · beyond: 22.2, 7 | ×1.6 |
| FiNN LMG | 690 | 100 | to 42.5 m: 31.1, 5 · to 70 m: 25.8, 6 · beyond: 22, 7 | ×1.6 |
| RAAL MG | 720 | 75 | to 48.5 m: 31.6, 5 · to 79.5 m: 26.1, 6 · beyond: 22.2, 7 | ×1.6 |
| Sokol 545 | 685 | 102 | to 46 m: 32.3, 5 · to 75.5 m: 26.6, 6 · beyond: 22.6, 7 | ×1.6 |
| XMG | 740 | 100 | to 26.5 m: 31.7, 5 · to 68 m: 26, 6 · beyond: 22.2, 7 | ×1.6 |
| QBZ-97 LSW | 660 | 75 | to 53.5 m: 31.8, 5 · beyond: 26.2, 6 | ×1.6 |
| HK MG36 (MWIII) | 710 | 100 | to 41 m: 31.6, 5 · to 67 m: 26.1, 6 · beyond: 22.2, 7 | ×1.6 |
| Kastov LSW | 675 | 95 | to 48.5 m: 32.5, 5 · beyond: 26.7, 6 | ×1.6 |
| Steyr AUG HBAR | 635 | 42 | to 67 m: 31.9, 5 · beyond: 26.4, 6 | ×1.6 |
| FightLite MCR | 640 | 100 | to 53 m: 31.6, 5 · beyond: 26, 6 | ×1.6 |
| RPK | 625 | 40 | to 66.5 m: 31.9, 5 · beyond: 26.4, 6 | ×1.6 |
| RAPP H | 665 | 100 | to 51 m: 31.3, 5 · to 83.5 m: 26, 6 · beyond: 22.1, 7 | ×1.6 |
| Stoner 63 | 715 | 150 | to 45.5 m: 32.3, 5 · to 75 m: 26.6, 6 · beyond: 22.6, 7 | ×1.6 |
| L86A2 | 685 | 30 | to 52.5 m: 32.3, 5 · beyond: 26.5, 6 | ×1.6 |
| HK MG36 (MW19) | 710 | 100 | to 29.5 m: 31.2, 5 · to 76.5 m: 25.7, 6 · beyond: 22, 7 | ×1.6 |
| MG3 KWS | 900 | 100 | to 45 m: 26, 6 · to 72 m: 22.2, 7 · beyond: 19.4, 8 | ×1.6 |
| M1918A2 BAR | 500 | 20 | to 70 m: 42.4, 4 · beyond: 33.1, 5 | ×1.6 |
| RPK-16 | 700 | 95 | to 44.5 m: 31.6, 5 · to 73 m: 26.1, 6 · beyond: 22.2, 7 | ×1.6 |
| RPK-12 | 700 | 45 | to 46 m: 31.6, 5 · to 75.5 m: 26.1, 6 · beyond: 22.2, 7 | ×1.6 |
| KORD-R | 380 | 14 | to 69 m: 63.2, 3 · beyond: 44.1, 4 | ×1.6 |
| HK MG4 | 850 | 100 | to 44.5 m: 25.9, 6 · to 71.5 m: 22.1, 7 · beyond: 19.3, 8 | ×1.6 |
| KAC ChainSAW | 650 | 100 | to 55 m: 31, 5 · beyond: 25.8, 6 | ×1.6 |
| MG80 | 800 | 100 | to 26.5 m: 32.1, 5 · to 69 m: 26.3, 6 · beyond: 22.5, 7 | ×1.6 |
| LSV M-04 | 650 | 30 | to 66 m: 31.7, 5 · beyond: 26.3, 6 | ×1.6 |
| M27 IAR | 750 | 30 | to 41.5 m: 31.8, 5 · to 68 m: 26.3, 6 · beyond: 22.4, 7 | ×1.6 |
| M60E6 | 580 | 100 | to 24.5 m: 41, 4 · to 66 m: 32, 5 · beyond: 26.4, 6 | ×1.6 |
| FN HAMR | 625 | 30 | to 66.5 m: 31.7, 5 · beyond: 26.3, 6 | ×1.6 |
| RPK-74 | 600 | 45 | to 26 m: 39.8, 4 · to 69.5 m: 31.3, 5 · beyond: 26, 6 | ×1.6 |
| FALO 50.41 | 650 | 30 | to 72 m: 33.1, 5 · beyond: 27.2, 6 | ×1.6 |
| MG 42 | 1200 | 100 | to 30 m: 22.1, 7 · to 47 m: 19.3, 8 · to 72.5 m: 17.1, 9 · beyond: 15.4, 10 | ×1.6 |
| M249 STANAG | 800 | 30 | to 26.5 m: 31.4, 5 · to 68.5 m: 25.9, 6 · beyond: 22.1, 7 | ×1.6 |
| MCR STANAG | 660 | 30 | to 50.5 m: 31.3, 5 · beyond: 25.9, 6 | ×1.6 |
| Buffalo 80 | 620 | 80 | to 69.5 m: 31.9, 5 · beyond: 26.4, 6 | ×1.6 |
| Sunder L20 | 700 | 70 | to 43 m: 31.3, 5 · to 70.5 m: 26, 6 · beyond: 22.1, 7 | ×1.6 |
| Mekong H9 | 780 | 60 | to 61.5 m: 25.4, 6 · beyond: 21.9, 7 | ×1.6 |

## Marksman rifles (51)

| Gun | Rounds/min | Magazine | Damage, hits to kill | Head |
|---|---|---|---|---|
| Mosin–Nagant | 345 | 5 | to 38 m: 93, 2 · to 70.5 m: 75.8, 2 · beyond: 52.5, 3 | ×2 |
| Oris 8.6 | 365 | 10 | to 41.5 m: 81, 2 · to 76.5 m: 75.8, 2 · beyond: 52.5, 3 | ×2 |
| Dragunov | 345 | 10 | beyond: 48.6 (above the waist 58.3), 3 | ×2.25 |
| Marlin Model 336 | 325 | 6 | to 35.5 m: 83.5, 2 · to 66 m: 75.8, 2 · beyond: 52.5, 3 | ×2 |
| Mauser Kar98k | 45 | 5 | to 46 m: 105.3 (above the waist 163.2), 1 · to 80 m: 88.5, 2 · beyond: 75.8, 2 | ×2 |
| Remington 700 | 325 | 5 | to 41.5 m: 81.9, 2 · to 76.5 m: 75.8, 2 · beyond: 52.5, 3 | ×2 |
| MAR-9 | 330 | 20 | beyond: 47.5 (above the waist 57), 3 | ×2.25 |
| Warden 308 | 335 | 8 | beyond: 48.6 (above the waist 58.3), 3 | ×2.25 |
| KRS-7.62 | 330 | 20 | beyond: 46.3 (above the waist 55.6), 3 | ×2.25 |
| Swordfish A1 | 355 | 30 | to 76.5 m: 45.2 (above the waist 54.2), 3 · beyond: 33.1 (above the waist 39.7), 4 | ×2.25 |
| SWAT 5.56 | 370 | 30 | to 74.5 m: 47.1 (above the waist 56.5), 3 · beyond: 34.1 (above the waist 40.9), 4 | ×2.25 |
| KAC SR-25 (BO6) | 310 | 20 | beyond: 44.7 (above the waist 53.6), 3 | ×2.25 |
| ACR DMR | 360 | 10 | to 79 m: 44.8 (above the waist 53.8), 3 · beyond: 33 (above the waist 39.6), 4 | ×2.25 |
| DM56 | 365 | 20 | to 76.5 m: 47.5 (above the waist 57), 3 · beyond: 34.3 (above the waist 41.2), 4 | ×2.25 |
| CZ BREN 2 DMR | 320 | 10 | beyond: 45.1 (above the waist 54.1), 3 | ×2.25 |
| Torque 35 | 320 | 1 | to 46 m: 99 (above the waist 153.5), 1 · to 80 m: 88.5, 2 · beyond: 75.8, 2 | ×2 |
| SIG Sauer 716 | 335 | 20 | beyond: 45.1 (above the waist 54.1), 3 | ×2.25 |
| SA-B 50 | 345 | 10 | to 39 m: 89.8, 2 · to 72 m: 75.8, 2 · beyond: 52.5, 3 | ×2 |
| TAQ-M | 375 | 20 | to 76 m: 48.3 (above the waist 58), 3 · beyond: 34.7 (above the waist 41.6), 4 | ×2.25 |
| KAC SR-25 (MWII) | 370 | 20 | to 76 m: 47.1 (above the waist 56.5), 3 · beyond: 34.1 (above the waist 40.9), 4 | ×2.25 |
| Mk 14 EBR | 365 | 20 | to 76 m: 46 (above the waist 55.2), 3 · beyond: 33.6 (above the waist 40.3), 4 | ×2.25 |
| MK2 Carbine | 355 | 8 | to 39.5 m: 93, 2 · to 73.5 m: 75.8, 2 · beyond: 52.5, 3 | ×2 |
| SKS | 345 | 10 | beyond: 44.7 (above the waist 53.6), 3 | ×2.25 |
| M34 Novaline | 340 | 20 | beyond: 40.6, 4 | ×1.6 |
| M8A1 | 335 | 32 | to 81 m: 41.4, 4 · beyond: 32.5, 5 | ×1.6 |
| AEK-971 | 345 | 30 | to 79.5 m: 39.5, 4 · beyond: 31.4, 5 | ×1.6 |
| Type 63 | 475 | 20 | to 78.5 m: 37.7, 4 · beyond: 30.3, 5 | ×1.6 |
| M16A1 | 470 | 30 | to 80.5 m: 37.7, 4 · beyond: 30.3, 5 | ×1.6 |
| Steyr AUG A1 | 565 | 30 | to 73 m: 37.7, 4 · beyond: 30.3, 5 | ×1.6 |
| M14 | 565 | 20 | to 69.5 m: 37.7, 4 · beyond: 30.3, 5 | ×1.6 |
| HK G11 | 570 | 45 | to 68.5 m: 37.7, 4 · beyond: 30.3, 5 | ×1.6 |
| Crossbow | 320 | 1 | to 46 m: 99 (above the waist 153.5), 1 · to 80 m: 88.5, 2 · beyond: 75.8, 2 | ×2 |
| MK12 SPR | 380 | 30 | to 72 m: 44 (above the waist 52.8), 3 · beyond: 32.5 (above the waist 39), 4 | ×2.25 |
| FN Mk 20 SSR | 360 | 20 | to 78 m: 46.8 (above the waist 56.2), 3 · beyond: 34 (above the waist 40.8), 4 | ×2.25 |
| Q Mini Fix | 330 | 10 | to 31.5 m: 88.2, 2 · to 59 m: 75.8, 2 · beyond: 52.5, 3 | ×2 |
| QBU-88 | 345 | 10 | beyond: 47 (above the waist 56.4), 3 | ×2.25 |
| SVU | 340 | 10 | beyond: 47.5 (above the waist 57), 3 | ×2.25 |
| Ruger 10-22 | 520 | 10 | to 61.5 m: 42.2 (above the waist 50.6), 3 · beyond: 31.6 (above the waist 37.9), 4 | ×2.25 |
| M110A1 CSASS | 350 | 20 | beyond: 47.5 (above the waist 57), 3 | ×2.25 |
| Walther WA2000 | 300 | 6 | to 69.5 m: 93.1 (above the waist 111.7), 2 · beyond: 51.9 (above the waist 62.3), 3 | ×2.25 |
| FT300 | 300 | 1 | to 30.5 m: 99 (above the waist 153.5), 1 · to 54 m: 88.5, 2 · beyond: 75.8, 2 | ×2 |
| M28 GDMR | 370 | 20 | to 75.5 m: 47.1 (above the waist 56.5), 3 · beyond: 34.1 (above the waist 40.9), 4 | ×2.25 |
| PL8 | 380 | 10 | to 75 m: 43.3 (above the waist 52), 3 · beyond: 32.2 (above the waist 38.6), 4 | ×2.25 |
| VSS Vintorez | 420 | 10 | to 65 m: 42.2 (above the waist 50.6), 3 · beyond: 31.6 (above the waist 37.9), 4 | ×2.25 |
| M21 | 345 | 20 | beyond: 47 (above the waist 56.4), 3 | ×2.25 |
| Obrez | 350 | 5 | to 19 m: 86.7, 2 · to 35.5 m: 75.8, 2 · beyond: 52.5, 3 | ×2 |
| Mosin AA9130 | 350 | 10 | to 38 m: 91.4, 2 · to 70.5 m: 75.8, 2 · beyond: 52.5, 3 | ×2 |
| SKS-M | 345 | 30 | beyond: 44.4 (above the waist 53.3), 3 | ×2.25 |
| Needlework S7 | 320 | 12 | beyond: 43.6 (above the waist 52.3), 3 | ×2.25 |
| Heron DM4 | 340 | 12 | beyond: 46.7 (above the waist 56), 3 | ×2.25 |
| Fathom G3 | 250 | 8 | to 69.5 m: 86.1 (above the waist 103.3), 2 · beyond: 49.6 (above the waist 59.5), 3 | ×2.25 |

## Sniper rifles (47)

| Gun | Rounds/min | Magazine | Damage, hits to kill | Head |
|---|---|---|---|---|
| Signal .50 | 50 | 5 | to 47 m: 151.5, 1 · to 82 m: 104.3 (above the waist 151.2), 1 · beyond: 93.8, 2 | ×2 |
| XR-3 Ion | 50 | 15 | to 50 m: 151.5, 1 · to 87 m: 104.3 (above the waist 151.2), 1 · beyond: 93.8, 2 | ×2 |
| CheyTac M200 | 45 | 7 | to 49 m: 151.5, 1 · to 85 m: 104.3 (above the waist 151.2), 1 · beyond: 93.8, 2 | ×2 |
| GM6 Lynx | 50 | 5 | to 50.5 m: 163.9, 1 · to 88 m: 104.3 (above the waist 151.2), 1 · beyond: 93.8, 2 | ×2 |
| Barrett M82 | 45 | 10 | to 55 m: 171, 1 · to 95 m: 104.3 (above the waist 151.2), 1 · beyond: 93.8, 2 | ×2 |
| ZRG 20mm | 50 | 3 | to 47.5 m: 156.8, 1 · to 83 m: 104.3 (above the waist 151.2), 1 · beyond: 93.8, 2 | ×2 |
| HDR | 38 | 5 | to 65 m: 192.4, 1 · to 112.5 m: 104.3 (above the waist 151.2), 1 · beyond: 93.8, 2 | ×2 |
| Barrett XM109 | 55 | 5 | to 50.5 m: 163.9, 1 · to 88 m: 104.3 (above the waist 151.2), 1 · beyond: 93.8, 2 | ×2 |
| KG-7 Vulcan | 45 | 5 | to 76.5 m: 105 (above the waist 162.8), 1 · to 115 m: 105 (above the waist 126), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| VS Recon | 45 | 6 | to 69 m: 105 (above the waist 162.8), 1 · to 103.5 m: 105 (above the waist 126), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| Hawker HX | 50 | 7 | to 78.5 m: 115.5 (above the waist 179), 1 · to 118 m: 115.5 (above the waist 138.6), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| Strider 300 | 45 | 8 | to 80.5 m: 110.3 (above the waist 171), 1 · to 121 m: 110.3 (above the waist 132.4), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| LW3A1 Frostline | 45 | 5 | to 87 m: 105 (above the waist 162.8), 1 · to 130.5 m: 105 (above the waist 126), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| Longbow | 50 | 10 | to 51 m: 105 (above the waist 162.8), 1 · to 76.5 m: 105 (above the waist 126), 2 · beyond: 82.5, 2 | ×2 |
| AI AX50 (MWIII) | 55 | 5 | to 89.5 m: 110.3 (above the waist 171), 1 · to 134.5 m: 110.3 (above the waist 132.4), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| MORS | 55 | 1 | to 90.5 m: 120.8 (above the waist 187.2), 1 · to 136 m: 120.8 (above the waist 145), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| Barrett MRAD | 45 | 10 | to 98 m: 120.8 (above the waist 187.2), 1 · to 147 m: 120.8 (above the waist 145), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| AI AX50 (MWII) | 45 | 5 | to 89.5 m: 110.3 (above the waist 171), 1 · to 134.5 m: 110.3 (above the waist 132.4), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| FJX Imperium | 50 | 5 | to 84 m: 110.3 (above the waist 171), 1 · to 126 m: 110.3 (above the waist 132.4), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| Carrack .300 | 50 | 6 | to 51 m: 115.5 (above the waist 179), 1 · to 76.5 m: 115.5 (above the waist 138.6), 2 · beyond: 82.5, 2 | ×2 |
| Remington 700 | 50 | 5 | to 80 m: 120.8 (above the waist 187.2), 1 · to 120 m: 120.8 (above the waist 145), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| LW3 - Tundra | 45 | 5 | to 84.5 m: 115.5 (above the waist 179), 1 · to 127 m: 115.5 (above the waist 138.6), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| Karabiner 31 | 50 | 6 | to 76.5 m: 120.8 (above the waist 187.2), 1 · to 115 m: 120.8 (above the waist 145), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| AI AX50 (MW19) | 42 | 5 | to 100 m: 131.3 (above the waist 203.5), 1 · to 150 m: 131.3 (above the waist 157.6), 1 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| Shadow SK | 50 | 10 | to 50.5 m: 115.5 (above the waist 179), 1 · to 76 m: 115.5 (above the waist 138.6), 2 · beyond: 82.5, 2 | ×2 |
| LR 7.62 | 55 | 5 | to 74 m: 110.3 (above the waist 171), 1 · to 111 m: 110.3 (above the waist 132.4), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| Dragunov (BO6) | 45 | 10 | to 48.5 m: 115.5 (above the waist 179), 1 · to 73 m: 115.5 (above the waist 138.6), 2 · beyond: 82.5, 2 | ×2 |
| Zastava M93 | 50 | 5 | to 92.5 m: 110.3 (above the waist 171), 1 · to 139 m: 110.3 (above the waist 132.4), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| LA-B 330 | 55 | 5 | to 68 m: 110.3 (above the waist 171), 1 · to 102 m: 110.3 (above the waist 132.4), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| Victus XMR | 50 | 5 | to 95 m: 115.5 (above the waist 179), 1 · to 142.5 m: 115.5 (above the waist 138.6), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| Dragunov (MW19) | 50 | 10 | to 47 m: 105 (above the waist 162.8), 1 · to 70.5 m: 105 (above the waist 126), 2 · beyond: 82.5, 2 | ×2 |
| Mjolnir ASR | 60 | 10 | to 48.5 m: 105 (above the waist 162.8), 1 · to 73 m: 105 (above the waist 126), 2 · beyond: 82.5, 2 | ×2 |
| JG-90 | 48 | 5 | to 68 m: 100.8 (above the waist 156.2), 1 · to 102 m: 100.8 (above the waist 121), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| AI AWM | 46 | 5 | to 79.5 m: 113.4 (above the waist 175.8), 1 · to 119.5 m: 113.4 (above the waist 136.1), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| Serbu BFG-50 | 40 | 1 | to 54 m: 178.2, 1 · to 94 m: 104.3 (above the waist 151.2), 1 · beyond: 93.8, 2 | ×2 |
| Sako TRG-42 | 47 | 5 | to 79.5 m: 111.3 (above the waist 172.5), 1 · to 119.5 m: 111.3 (above the waist 133.6), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| PGM Hecate II | 45 | 7 | to 55 m: 171, 1 · to 95 m: 104.3 (above the waist 151.2), 1 · beyond: 93.8, 2 | ×2 |
| FN Ballista | 50 | 8 | to 77.5 m: 109.2 (above the waist 169.3), 1 · to 116.5 m: 109.2 (above the waist 131), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| DSR-50 | 44 | 3 | to 54 m: 171, 1 · to 94 m: 104.3 (above the waist 151.2), 1 · beyond: 93.8, 2 | ×2 |
| VKS Vykhlop | 52 | 5 | to 61 m: 107.1 (above the waist 166), 1 · to 91.5 m: 107.1 (above the waist 128.5), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| AI AWS | 52 | 5 | to 62.5 m: 98.7 (above the waist 153), 1 · to 94 m: 98.7 (above the waist 118.4), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| SFG 50 | 42 | 1 | to 35.5 m: 163.9, 1 · to 61.5 m: 104.3 (above the waist 151.2), 1 · beyond: 93.8, 2 | ×2 |
| R700 Chassis | 52 | 10 | to 87 m: 117.6 (above the waist 182.3), 1 · to 130.5 m: 117.6 (above the waist 141.1), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| Longwave X9 | 60 | 5 | to 56.5 m: 97.5 (above the waist 151.1), 1 · to 85 m: 97.5 (above the waist 117), 2 · beyond: 82.5, 2 | ×2 |
| Kestrel LR1 | 48 | 5 | to 83 m: 100.8 (above the waist 156.2), 1 · to 124.5 m: 100.8 (above the waist 121), 2 · beyond: 82.5 (above the waist 99), 2 | ×2 |
| Signalman 12 | 30 | 3 | to 59 m: 171, 1 · to 102.5 m: 104.3 (above the waist 151.2), 1 · beyond: 93.8, 2 | ×2 |
| Relay L5 | 230 | 10 | to 42.5 m: 97.5 (above the waist 151.1), 1 · to 64 m: 97.5 (above the waist 117), 2 · beyond: 82.5, 2 | ×2 |

## Shotguns (one pellet of eight; hits: full pattern) (41)

| Gun | Rounds/min | Magazine | Damage, hits to kill | Head |
|---|---|---|---|---|
| Warlord | 105 | 14 | to 11 m: 26.5, 1 · to 18.5 m: 17.5, 2 · to 32 m: 11.1, 2 · beyond: 5.3, 4 | ×1.25 |
| Akita | 135 | 8 | to 10 m: 22, 1 · to 17 m: 14.5, 2 · to 28.5 m: 9.2, 3 · beyond: 4.4, 5 | ×1.25 |
| Rezi 12 | 135 | 7 | to 11 m: 19.7, 1 · to 18.5 m: 13, 2 · to 32 m: 8.3, 3 · beyond: 3.9, 5 | ×1.25 |
| M10 Breacher | 115 | 8 | to 9 m: 26, 1 · to 15 m: 17.2, 2 · to 25.5 m: 10.9, 2 · beyond: 5.2, 4 | ×1.25 |
| USAS-12 | 205 | 20 | to 9 m: 17.5, 2 · to 15 m: 11.6, 2 · to 25.5 m: 7.4, 3 · beyond: 3.5, 6 | ×1.25 |
| Riveter | 205 | 15 | to 10 m: 17.5, 2 · to 17 m: 11.6, 2 · to 28.5 m: 7.4, 3 · beyond: 3.5, 6 | ×1.25 |
| Expedite 12 | 150 | 7 | to 9 m: 22, 1 · to 15 m: 14.5, 2 · to 25.5 m: 9.2, 3 · beyond: 4.4, 5 | ×1.25 |
| Mossberg 590M | 120 | 10 | to 11 m: 28, 1 · to 18.5 m: 18.5, 2 · to 32 m: 11.8, 2 · beyond: 5.6, 4 | ×1.25 |
| MX Guardian | 190 | 15 | to 9 m: 17.5, 2 · to 15 m: 11.6, 2 · to 25.5 m: 7.4, 3 · beyond: 3.5, 6 | ×1.25 |
| SPAS-12 (BOCW) | 155 | 8 | to 9 m: 21.2, 1 · to 15 m: 14, 2 · to 25.5 m: 8.9, 3 · beyond: 4.2, 5 | ×1.25 |
| Striker-12 | 155 | 12 | to 10 m: 21.2, 1 · to 17 m: 14, 2 · to 28.5 m: 8.9, 3 · beyond: 4.2, 5 | ×1.25 |
| DP-12 | 180 | 14 | to 10 m: 26.5, 1 · to 17 m: 17.5, 2 · to 28.5 m: 11.1, 2 · beyond: 5.3, 4 | ×1.25 |
| Fostech Origin-12 | 145 | 20 | to 11 m: 21.2, 1 · to 18.5 m: 14, 2 · to 32 m: 8.9, 3 · beyond: 4.2, 5 | ×1.25 |
| AA-12 | 200 | 20 | to 10 m: 17.5, 2 · to 17 m: 11.6, 2 · to 28.5 m: 7.4, 3 · beyond: 3.5, 6 | ×1.25 |
| Echo 12 | 120 | 12 | to 10 m: 26.5, 1 · to 17 m: 17.5, 2 · to 28.5 m: 11.1, 2 · beyond: 5.3, 4 | ×1.25 |
| Citori 725 (MWII) | 170 | 2 | to 11.5 m: 26.5, 1 · to 19.5 m: 17.5, 2 · to 33.5 m: 11.1, 2 · beyond: 5.3, 4 | ×1.25 |
| .410 Ironhide | 105 | 6 | to 11 m: 29.5, 1 · to 18.5 m: 19.5, 1 · to 32 m: 12.4, 2 · beyond: 5.9, 4 | ×1.25 |
| Citori 725 (MW19) | 160 | 2 | to 11.5 m: 26.5, 1 · to 19.5 m: 17.5, 2 · to 33.5 m: 11.1, 2 · beyond: 5.3, 4 | ×1.25 |
| SG-12 | 135 | 8 | to 10 m: 22, 1 · to 17 m: 14.5, 2 · to 28.5 m: 9.2, 3 · beyond: 4.4, 5 | ×1.25 |
| Mossberg 500 | 115 | 6 | to 10 m: 25.5, 1 · to 17 m: 16.8, 2 · to 28.5 m: 10.7, 2 · beyond: 5.1, 4 | ×1.25 |
| Remington 870 | 70 | 6 | to 13 m: 33.5, 1 · to 22 m: 22.1, 1 · to 37.5 m: 14.1, 2 · beyond: 6.7, 3 | ×1.25 |
| Saiga-12 | 150 | 8 | to 9 m: 21.2, 1 · to 15 m: 14, 2 · to 25.5 m: 8.9, 3 · beyond: 4.2, 5 | ×1.25 |
| SPAS-12 (MWIII) | 130 | 8 | to 10 m: 22, 1 · to 17 m: 14.5, 2 · to 28.5 m: 9.2, 3 · beyond: 4.4, 5 | ×1.25 |
| Mossberg 590 | 110 | 8 | to 10 m: 29, 1 · to 17 m: 19.1, 1 · to 28.5 m: 12.2, 2 · beyond: 5.8, 4 | ×1.25 |
| Vepr-12 | 135 | 8 | to 9 m: 22, 1 · to 15 m: 14.5, 2 · to 25.5 m: 9.2, 3 · beyond: 4.4, 5 | ×1.25 |
| Ithaca 37 | 115 | 7 | to 10 m: 29, 1 · to 17 m: 19.1, 1 · to 28.5 m: 12.2, 2 · beyond: 5.8, 4 | ×1.25 |
| Remington 870 MCS | 65 | 8 | to 13 m: 33.5, 1 · to 22 m: 22.1, 1 · to 37.5 m: 14.1, 2 · beyond: 6.7, 3 | ×1.25 |
| VLK Rogue | 115 | 8 | to 10 m: 27, 1 · to 17 m: 17.8, 2 · to 28.5 m: 11.3, 2 · beyond: 5.4, 4 | ×1.25 |
| SSG-410 | 95 | 7 | to 11.5 m: 25.6, 1 · to 19.5 m: 16.9, 2 · to 33.5 m: 10.8, 2 · beyond: 5.1, 4 | ×1.25 |
| Kel-Tec KSG | 100 | 14 | to 10 m: 28, 1 · to 17 m: 18.5, 2 · to 28.5 m: 11.8, 2 · beyond: 5.6, 4 | ×1.25 |
| KS-23M | 60 | 3 | to 13 m: 33.5, 1 · to 22 m: 22.1, 1 · to 37.5 m: 14.1, 2 · beyond: 6.7, 3 | ×1.25 |
| Stevens DB | 150 | 2 | to 11.5 m: 26.5, 1 · to 19.5 m: 17.5, 2 · to 33.5 m: 11.1, 2 · beyond: 5.3, 4 | ×1.25 |
| Beretta DT11 | 165 | 2 | to 11.5 m: 26.5, 1 · to 19.5 m: 17.5, 2 · to 33.5 m: 11.1, 2 · beyond: 5.3, 4 | ×1.25 |
| SCX-12 | 150 | 10 | to 10 m: 19.5, 1 · to 17 m: 12.9, 2 · to 28.5 m: 8.2, 3 · beyond: 3.9, 5 | ×1.25 |
| Serbu Super-Shorty | 105 | 2 | to 6 m: 25.5, 1 · to 10 m: 16.8, 2 · to 17.5 m: 10.7, 2 · beyond: 5.1, 4 | ×1.25 |
| Ithaca Stakeout | 120 | 4 | to 7.5 m: 27.6, 1 · to 13 m: 18.2, 2 · to 22.5 m: 11.6, 2 · beyond: 5.5, 4 | ×1.25 |
| Remington 870 DM | 72 | 6 | to 13 m: 33.5, 1 · to 22 m: 22.1, 1 · to 37.5 m: 14.1, 2 · beyond: 6.7, 3 | ×1.25 |
| Akita Akimbo | 215 | 24 | to 6.5 m: 17.5, 2 · to 11 m: 11.6, 2 · to 19 m: 7.4, 3 · beyond: 3.5, 6 | ×1.25 |
| Coupler 12 | 75 | 7 | to 13.5 m: 33.5, 1 · to 23 m: 22.1, 1 · to 39.5 m: 14.1, 2 · beyond: 6.7, 3 | ×1.25 |
| Arcspread E6 | 180 | 8 | to 11.5 m: 19.5, 1 · to 19.5 m: 12.9, 2 · to 33.5 m: 8.2, 3 · beyond: 3.9, 5 | ×1.25 |
| Flock S3 | 220 | 10 | to 11.5 m: 19.5, 1 · to 19.5 m: 12.9, 2 · to 33.5 m: 8.2, 3 · beyond: 3.9, 5 | ×1.25 |

## Pistols (48)

| Gun | Rounds/min | Magazine | Damage, hits to kill | Head |
|---|---|---|---|---|
| Sang 9mm | 350 | 15 | to 10.5 m: 55, 3 · to 17.5 m: 40, 4 · to 22.5 m: 26, 6 · beyond: 22.2, 7 | ×1.6 |
| Velox 5.7 | 355 | 15 | to 10.5 m: 55, 3 · to 17.5 m: 40, 4 · to 26.5 m: 26, 6 · beyond: 22.2, 7 | ×1.6 |
| IWI Uzi Pro | 365 | 20 | to 9.5 m: 54.1, 3 · to 15.5 m: 39.6, 4 · to 23.5 m: 25.9, 6 · beyond: 22.1, 7 | ×1.6 |
| Glock 18 | 360 | 17 | to 10.5 m: 55, 3 · to 17 m: 40, 4 · to 26 m: 26, 6 · beyond: 22.2, 7 | ×1.6 |
| Beretta 93R (BOCW) | 365 | 20 | to 10 m: 55.8, 3 · to 17 m: 40.4, 4 · to 25.5 m: 26.2, 6 · beyond: 22.3, 7 | ×1.6 |
| Škorpion vz. 61 | 390 | 20 | to 16 m: 40.7, 4 · to 24 m: 26.4, 6 · beyond: 19.5, 8 | ×1.6 |
| Beretta 93R (MW19) | 480 | 20 | to 11 m: 38.8, 4 · to 17 m: 30.8, 5 · to 24.5 m: 21.8, 7 · beyond: 16.9, 9 | ×1.6 |
| Makarov PM (MW19) | 355 | 8 | to 10 m: 55, 3 · to 16.5 m: 40, 4 · to 21 m: 31.5, 5 · beyond: 22.2, 7 | ×1.6 |
| Astaroth .57 | 360 | 6 | to 8 m: 55.8, 3 · to 16 m: 40.4, 4 · to 24 m: 31.8, 5 · beyond: 26.2, 6 | ×1.6 |
| Mojave .357 | 360 | 6 | to 8 m: 53.3, 3 · to 16 m: 39.2, 4 · to 23.5 m: 31, 5 · beyond: 25.7, 6 | ×1.6 |
| Jäger 45 | 390 | 12 | to 7 m: 55, 3 · to 14.5 m: 40, 4 · to 22 m: 31.5, 5 · beyond: 26, 6 | ×1.6 |
| S&W Model 500 | 395 | 5 | to 7.5 m: 54.1, 3 · to 15 m: 39.6, 4 · to 22.5 m: 31.3, 5 · beyond: 25.9, 6 | ×1.6 |
| Deagle (MWII) | 380 | 7 | to 8 m: 52.5, 3 · to 16.5 m: 38.8, 4 · to 24.5 m: 30.8, 5 · beyond: 25.5, 6 | ×1.6 |
| Python (BOCW) | 415 | 6 | to 7.5 m: 55, 3 · to 15 m: 40, 4 · to 22.5 m: 31.5, 5 · beyond: 26, 6 | ×1.6 |
| Python (MW19) | 360 | 6 | to 8 m: 56.6, 3 · to 16.5 m: 40.8, 4 · to 24.5 m: 32, 5 · beyond: 26.4, 6 | ×1.6 |
| Deagle (MW19) | 190 | 7 | to 33.5 m: 63.1, 3 · beyond: 44.2, 4 | ×1.6 |
| Krait P68 | 360 | 10 | to 18.5 m: 39.5, 4 · to 25 m: 31.3, 5 · beyond: 22.1, 7 | ×1.6 |
| PM-40 Anvil | 385 | 12 | to 18.5 m: 39.9, 4 · to 25 m: 31.5, 5 · beyond: 22.2, 7 | ×1.6 |
| CODA 9 | 400 | 20 | to 17.5 m: 38.7, 4 · to 24 m: 30.8, 5 · beyond: 21.8, 7 | ×1.6 |
| Makarov PM (BO6) | 380 | 8 | to 17 m: 38.7, 4 · to 23.5 m: 30.8, 5 · beyond: 21.8, 7 | ×1.6 |
| GS45 | 400 | 10 | to 17 m: 39.5, 4 · to 23.5 m: 31.3, 5 · beyond: 22.1, 7 | ×1.6 |
| Glock 21 (MWIII) | 345 | 13 | to 17 m: 39.9, 4 · to 23 m: 31.5, 5 · beyond: 22.2, 7 | ×1.6 |
| RSh-12 | 410 | 5 | to 10.5 m: 53.3, 3 · to 19 m: 39.2, 4 · to 26 m: 31, 5 · beyond: 25.7, 6 | ×1.6 |
| SIG Sauer P220 | 380 | 8 | to 16 m: 39.1, 4 · to 22 m: 31, 5 · beyond: 21.9, 7 | ×1.6 |
| Glock 17 | 390 | 17 | to 17.5 m: 38.7, 4 · to 24 m: 30.8, 5 · beyond: 21.8, 7 | ×1.6 |
| FTAC Siege | 415 | 32 | to 16.5 m: 39.1, 4 · to 22.5 m: 31, 5 · beyond: 21.9, 7 | ×1.6 |
| TP-82 | 400 | 3 | to 10.5 m: 56.6, 3 · to 14 m: 40.8, 4 · to 25.5 m: 32, 5 · beyond: 26.4, 6 | ×1.6 |
| Glock 21 (MW19) | 345 | 13 | to 17 m: 39.9, 4 · to 23 m: 31.5, 5 · beyond: 22.2, 7 | ×1.6 |
| Colt M1911A1 | 315 | 7 | to 11 m: 60.8, 3 · to 19 m: 42.9, 4 · to 26 m: 33.3, 5 · beyond: 27.2, 6 | ×1.6 |
| SIG Sauer P320 | 395 | 17 | to 16 m: 40.3, 4 · to 21.5 m: 31.8, 5 · beyond: 22.3, 7 | ×1.6 |
| FN Five-seveN | 410 | 20 | to 21 m: 38.7, 4 · to 28.5 m: 30.8, 5 · beyond: 21.8, 7 | ×1.6 |
| USFA ZiP 22 | 400 | 10 | to 11 m: 37.8, 4 · to 18.5 m: 30.3, 5 · beyond: 21.6, 7 | ×1.6 |
| AMT Automag III | 340 | 8 | to 11 m: 62.5, 3 · to 22.5 m: 43.8, 4 · to 33 m: 33.8, 5 · beyond: 27.5, 6 | ×1.6 |
| LAR Grizzly | 330 | 7 | to 10 m: 63.3, 3 · to 30.5 m: 44.1, 4 · beyond: 27.7, 6 | ×1.6 |
| GSh-18 | 400 | 18 | to 17 m: 39.5, 4 · to 23 m: 31.3, 5 · beyond: 22.1, 7 | ×1.6 |
| MBA Gyrojet | 240 | 6 | to 24.5 m: 41.2, 4 · to 33.5 m: 32.3, 5 · beyond: 22.5, 7 | ×1.6 |
| AF2011-A1 | 320 | 8 | to 8 m: 31.7, 5 · to 24 m: 22.1, 7 · beyond: 17, 9 | ×1.6 |
| MP-412 REX | 380 | 6 | to 9 m: 58.3, 3 · to 18 m: 41.7, 4 · to 26.5 m: 32.5, 5 · beyond: 26.7, 6 | ×1.6 |
| Mateba 6 Unica | 400 | 6 | to 9.5 m: 60.8, 3 · to 28.5 m: 42.8, 4 · beyond: 27.2, 6 | ×1.6 |
| 1858 New Army | 220 | 6 | to 15 m: 59, 3 · beyond: 42, 4 | ×1.6 |
| Redhawk 44 | 300 | 6 | to 21.5 m: 63.2, 3 · to 32.5 m: 44.2, 4 · beyond: 34, 5 | ×1.6 |
| Taurus Judge | 280 | 5 | to 9 m: 63.2, 3 · to 15 m: 44.2, 4 · beyond: 34, 5 | ×1.6 |
| Thunder 50 | 60 | 1 | to 16.5 m: 114 (above the waist 176.7), 1 · to 30 m: 78.8, 2 · beyond: 52.5, 3 | ×2 |
| SASS 308 | 70 | 1 | to 18 m: 99 (above the waist 153.5), 1 · to 30 m: 78.8, 2 · beyond: 52.5, 3 | ×2 |
| MTs-569 | 240 | 5 | to 23.5 m: 63.2, 3 · beyond: 44.1, 4 | ×1.6 |
| Sparrow P9 | 420 | 18 | to 18 m: 39.1, 4 · to 24.5 m: 31, 5 · beyond: 21.9, 7 | ×1.6 |
| Lantern E2 | 240 | 9 | to 17.5 m: 63.2, 3 · to 29.5 m: 44.2, 4 · beyond: 34, 5 | ×1.6 |
| Stubb 50 | 170 | 5 | to 21.5 m: 63.1, 3 · beyond: 44.2, 4 | ×1.6 |
