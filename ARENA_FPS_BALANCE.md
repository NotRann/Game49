# ARENA FPS — balance of the weapons (v3.31)

For 200 health, in ARENA FPS and the firing range. REALISM and Brawl keep their own numbers. Rules: `arsenal/src/arena/balance.js`. Check: `node arsenal/tools/arena_damage_check.mjs $PWD` (every gun through the real match code); `--doc` writes the tables below.

* Every kind of weapon has a time to kill at four distances. A gun's own rhythm (rate, bursts and their pause, bolt, pump, trigger) says how many hits fit in, the damage follows. Easy guns (big magazine, little spread and climb, quick sight, long reach, quick reload) are up to 12 % slower, guns with more punch in the catalogue up to 10 % quicker.
* The distances of the steps come from the reach of each gun.
* Semi-automatic snipers (0.68 s, anti-materiel 1 s), self-loading shotguns (0.26–0.34 s) and magnums (0.19–0.33 s) can no longer be tapped faster than that. Before, any trigger could be pulled every 0.18 s.
* Median time to kill with body hits, nothing missed: SMG 0.42 s at 5 m, 0.57 at 15, 0.82 at 28 · assault rifle 0.50, 0.50, 0.56 · battle rifle 0.43, 0.43, 0.46 · machine gun 0.47, 0.47, 0.49 · marksman (chest) 0.36 · pistol 0.67, 0.88, 1.44.
* Parts from the Gunsmith do not change damage or distances. Melee is unchanged (two hits). Launchers: see ARENA_FPS_WEAPON_INTEGRATION.md.
* Computer players only (30 matches of 4 minutes, everybody against everybody, one random gun of each class): kills per death from 0.89 (battle rifles) to 1.18 (snipers); before this change 0.78 to 1.20. Computer players aim less steadily with sniper rifles than before.
* The kill times are calculated. How the guns feel against each other in a match has not been judged by a player.

## Assault rifles (83)

| Gun | Rounds/min | Magazine | Damage, hits to kill | Head |
|---|---|---|---|---|
| FN F2000 Tactical | 725 | 30 | to 21 m: 29.4, 7 · to 37 m: 25.6, 8 · to 57.5 m: 20.4, 10 · beyond: 17, 12 | ×1.6 |
| FAMAS Valorisé | 660 | 25 | to 35 m: 29.8, 7 · to 57 m: 23, 9 · beyond: 18.7, 11 | ×1.6 |
| TR-76 Geist | 670 | 30 | to 32 m: 29.5, 7 · to 52 m: 22.8, 9 · beyond: 18.6, 11 | ×1.6 |
| SIG SG 550 | 720 | 30 | to 22 m: 29.2, 7 · to 39 m: 25.5, 8 · to 61 m: 20.3, 10 · beyond: 16.9, 12 | ×1.6 |
| OTs-14 Groza | 740 | 20 | to 19 m: 29.4, 7 · to 33.5 m: 25.6, 8 · to 52.5 m: 20.4, 10 · beyond: 17, 12 | ×1.6 |
| QBZ-95 | 695 | 30 | to 32.5 m: 30.1, 7 · to 53 m: 23.2, 9 · beyond: 18.8, 11 | ×1.6 |
| FAMAS F1 | 695 | 25 | to 20.5 m: 29.6, 7 · to 36.5 m: 25.8, 8 · to 51 m: 22.8, 9 · beyond: 18.6, 11 | ×1.6 |
| ShAK-12 | 670 | 20 | to 37 m: 29.6, 7 · to 60 m: 22.9, 9 · beyond: 18.6, 11 | ×1.6 |
| IWI Tavor CTAR-21 | 770 | 30 | to 19.5 m: 30, 7 · to 34.5 m: 26.1, 8 · to 54.5 m: 20.7, 10 · beyond: 17.2, 12 | ×1.6 |
| Hyeon Burst | 750 | 30 | to 19 m: 43, 5 · to 33.5 m: 35.4, 6 · to 58 m: 30, 7 · beyond: 26.1, 8 | ×1.6 |
| DS20 Mirage | 655 | 30 | to 22.5 m: 42.3, 5 · to 40 m: 34.9, 6 · to 67.5 m: 29.7, 7 · beyond: 25.9, 8 | ×1.6 |
| ArmaLite AR-18 | 730 | 30 | to 19.5 m: 42, 5 · to 35 m: 34.7, 6 · to 59.5 m: 29.6, 7 · beyond: 25.8, 8 | ×1.6 |
| M16A3 | 650 | 30 | to 23 m: 43, 5 · to 49.5 m: 35.3, 6 · beyond: 26.1, 8 | ×1.6 |
| FAMAS G2 FELIN | 760 | 30 | to 35 m: 34.4, 6 · to 60 m: 29.4, 7 · beyond: 25.6, 8 | ×1.6 |
| AN-94 (MW19) | 750 | 30 | to 22 m: 42.3, 5 · to 35.5 m: 34.9, 6 · to 60.5 m: 29.7, 7 · beyond: 25.9, 8 | ×1.6 |
| Axion | 695 | 30 | to 21.5 m: 30, 7 · to 38 m: 26.1, 8 · to 52.5 m: 23.1, 9 · beyond: 18.8, 11 | ×1.6 |
| Cronen Osprey | 740 | 30 | to 19 m: 29.6, 7 · to 33 m: 25.8, 8 · to 52 m: 20.5, 10 · beyond: 17, 12 | ×1.6 |
| SIG MCX (BO7) | 750 | 30 | to 21 m: 29.6, 7 · to 37 m: 25.8, 8 · to 58 m: 20.5, 10 · beyond: 17, 12 | ×1.6 |
| MXR-17 | 745 | 25 | to 18.5 m: 30, 7 · to 33 m: 26.1, 8 · to 51.5 m: 20.7, 10 · beyond: 18.8, 11 | ×1.6 |
| Peacekeeper Mk1 | 655 | 30 | to 33 m: 29.8, 7 · to 53.5 m: 23, 9 · beyond: 18.7, 11 | ×1.6 |
| EGRT-17 | 780 | 34 | to 30 m: 25.5, 8 · to 47.5 m: 20.4, 10 · beyond: 17, 12 | ×1.6 |
| Maddox RFB | 665 | 40 | to 35 m: 29.9, 7 · to 57 m: 23.1, 9 · beyond: 18.8, 11 | ×1.6 |
| X9 Maverick | 730 | 30 | to 20.5 m: 29.9, 7 · to 36 m: 26, 8 · to 56.5 m: 20.6, 10 · beyond: 18.7, 11 | ×1.6 |
| MK35 ISR | 675 | 30 | to 35.5 m: 29.9, 7 · to 57.5 m: 23.1, 9 · beyond: 18.8, 11 | ×1.6 |
| TKB-022PM | 680 | 30 | to 33 m: 29.8, 7 · to 53.5 m: 23, 9 · beyond: 18.7, 11 | ×1.6 |
| AN-94 (MWIII) | 681 | 30 | to 21.5 m: 29.1, 7 · to 38 m: 25.4, 8 · to 52.5 m: 22.5, 9 · beyond: 18.4, 11 | ×1.6 |
| HK G36 | 735 | 30 | to 20 m: 29.7, 7 · to 35.5 m: 25.9, 8 · to 56 m: 20.6, 10 · beyond: 17.1, 12 | ×1.6 |
| QBZ-97 | 685 | 30 | to 23.5 m: 29.6, 7 · to 41 m: 25.8, 8 · to 57.5 m: 22.8, 9 · beyond: 18.6, 11 | ×1.6 |
| Remington ACR | 714 | 30 | to 21.5 m: 29.1, 7 · to 38 m: 25.4, 8 · to 59.5 m: 20.3, 10 · beyond: 16.9, 12 | ×1.6 |
| BAL-27 | 785 | 30 | to 34.5 m: 25.7, 8 · to 54 m: 20.5, 10 · beyond: 17, 12 | ×1.6 |
| M4A1 Block III | 811 | 30 | to 19 m: 25.6, 8 · to 32.5 m: 22.7, 9 · to 49.5 m: 18.5, 11 · beyond: 15.6, 13 | ×1.6 |
| FN SCAR-L | 625 | 30 | to 20.5 m: 34.9, 6 · to 37.5 m: 29.7, 7 · to 61 m: 22.9, 9 · beyond: 20.6, 10 | ×1.6 |
| HK HK93A2 / HK33 | 725 | 30 | to 21.5 m: 29.9, 7 · to 37.5 m: 26, 8 · to 52.5 m: 23, 9 · beyond: 18.7, 11 | ×1.6 |
| Steyr AUG A3 | 700 | 30 | to 22 m: 29.7, 7 · to 39 m: 25.9, 8 · to 54.5 m: 22.9, 9 · beyond: 18.6, 11 | ×1.6 |
| AAC Honey Badger | 695 | 30 | to 21.5 m: 29.6, 7 · to 38.5 m: 25.8, 8 · to 53.5 m: 22.8, 9 · beyond: 18.6, 11 | ×1.6 |
| B&T APC556 | 740 | 30 | to 21.5 m: 30, 7 · to 38 m: 26.1, 8 · to 59.5 m: 20.7, 10 · beyond: 17.2, 12 | ×1.6 |
| SIG MCX (MWII) | 650 | 30 | to 37.5 m: 29.9, 7 · to 61 m: 23.1, 9 · beyond: 20.7, 10 | ×1.6 |
| Colt Model 723 | 722 | 30 | to 21 m: 29.7, 7 · to 37.5 m: 25.9, 8 · to 58.5 m: 20.6, 10 · beyond: 18.6, 11 | ×1.6 |
| HK HK433 | 750 | 30 | to 19 m: 29.4, 7 · to 33.5 m: 25.6, 8 · to 52.5 m: 20.4, 10 · beyond: 17, 12 | ×1.6 |
| Colt M4A1 | 800 | 30 | to 19 m: 25.6, 8 · to 32.5 m: 22.7, 9 · to 44.5 m: 20.4, 10 · beyond: 15.6, 13 | ×1.6 |
| SIG MCX (MW19) | 765 | 30 | to 20 m: 29.4, 7 · to 35 m: 25.6, 8 · to 55 m: 20.4, 10 · beyond: 17, 12 | ×1.6 |
| IWI Galil ACE | 665 | 30 | to 33 m: 30.1, 7 · to 53.5 m: 23.2, 9 · beyond: 18.8, 11 | ×1.6 |
| SIG SG 551 | 730 | 30 | to 21.5 m: 29.4, 7 · to 37.5 m: 25.6, 8 · to 59 m: 20.4, 10 · beyond: 17, 12 | ×1.6 |
| VX Compact | 740 | 30 | to 21 m: 30.2, 7 · to 37 m: 26.2, 8 · to 58 m: 20.8, 10 · beyond: 17.2, 12 | ×1.6 |
| AK-105 | 765 | 30 | to 33.5 m: 25.5, 8 · to 53 m: 20.4, 10 · beyond: 17, 12 | ×1.6 |
| AKS-74U | 698 | 30 | to 15.5 m: 30, 7 · to 27 m: 26.1, 8 · to 38 m: 23.1, 9 · beyond: 18.8, 11 | ×1.6 |
| HS Produkt VHS-K2 | 675 | 30 | to 30 m: 29.9, 7 · to 49 m: 23.1, 9 · beyond: 18.8, 11 | ×1.6 |
| M13C | 780 | 30 | to 20.5 m: 30.2, 7 · to 36 m: 26.2, 8 · to 57 m: 20.8, 10 · beyond: 17.2, 12 | ×1.6 |
| CETME Model L | 780 | 30 | to 20 m: 30.2, 7 · to 35 m: 26.2, 8 · to 55 m: 20.8, 10 · beyond: 17.2, 12 | ×1.6 |
| AS Val | 885 | 20 | to 15.5 m: 26.2, 8 · to 26.5 m: 23.2, 9 · to 40.5 m: 18.8, 11 · beyond: 15.9, 13 | ×1.6 |
| Han 86 | 710 | 30 | to 32 m: 29.9, 7 · to 52 m: 23.1, 9 · beyond: 18.8, 11 | ×1.6 |
| AK-12K | 720 | 30 | to 21.5 m: 29.2, 7 · to 38 m: 25.5, 8 · to 53 m: 22.6, 9 · beyond: 18.5, 11 | ×1.6 |
| AK-74N | 638 | 30 | to 20 m: 35.6, 6 · to 36 m: 30.2, 7 · to 51.5 m: 26.2, 8 · beyond: 20.8, 10 | ×1.6 |
| FG 42 | 775 | 20 | to 20 m: 29.4, 7 · to 35.5 m: 25.6, 8 · to 55.5 m: 20.4, 10 · beyond: 17, 12 | ×1.6 |
| CZ 805 BREN A2 | 715 | 30 | to 22 m: 29.7, 7 · to 39 m: 25.9, 8 · to 54 m: 22.9, 9 · beyond: 18.6, 11 | ×1.6 |
| STG44 | 765 | 30 | to 20.5 m: 29.9, 7 · to 36 m: 26, 8 · to 56.5 m: 20.6, 10 · beyond: 17.1, 12 | ×1.6 |
| AK-103 | 600 | 30 | to 35.5 m: 35.9, 6 · to 60.5 m: 26.5, 8 · beyond: 23.4, 9 | ×1.6 |
| Galil ACE | 700 | 30 | to 36.5 m: 29.8, 7 · to 59 m: 23, 9 · beyond: 18.7, 11 | ×1.6 |
| FN FAL | 685 | 20 | to 20 m: 35.1, 6 · to 36 m: 29.9, 7 · to 58.5 m: 23, 9 · beyond: 20.6, 10 | ×1.6 |
| FN SCAR-H | 745 | 20 | to 20 m: 29.4, 7 · to 35.5 m: 25.6, 8 · to 49.5 m: 22.7, 9 · beyond: 18.5, 11 | ×1.6 |
| AK-47 | 560 | 30 | to 19.5 m: 44.3, 5 · to 37 m: 36.2, 6 · to 54.5 m: 30.7, 7 · beyond: 23.5, 9 | ×1.6 |
| MK18 CQBR | 800 | 30 | to 15.5 m: 25.5, 8 · to 27 m: 22.6, 9 · to 37 m: 20.3, 10 · beyond: 15.6, 13 | ×1.6 |
| M16A4 | 650 | 30 | to 23.5 m: 43, 5 · to 51.5 m: 35.3, 6 · beyond: 30, 7 | ×1.6 |
| C7A2 | 700 | 30 | to 22.5 m: 29.7, 7 · to 39.5 m: 25.9, 8 · to 55 m: 22.9, 9 · beyond: 18.6, 11 | ×1.6 |
| SIG MCX Rattler | 750 | 30 | to 12 m: 29.9, 7 · to 21 m: 26, 8 · to 33.5 m: 20.6, 10 · beyond: 17.1, 12 | ×1.6 |
| HK G36K | 735 | 30 | to 18 m: 29.7, 7 · to 31.5 m: 25.9, 8 · to 49 m: 20.6, 10 · beyond: 17.1, 12 | ×1.6 |
| HK G36C | 735 | 30 | to 15 m: 29.6, 7 · to 27 m: 25.8, 8 · to 42 m: 20.5, 10 · beyond: 17, 12 | ×1.6 |
| AK-104 | 600 | 30 | to 28.5 m: 35.7, 6 · to 48.5 m: 26.3, 8 · beyond: 23.3, 9 | ×1.6 |
| HK HK416 | 780 | 30 | to 34.5 m: 25.8, 8 · to 54.5 m: 20.6, 10 · beyond: 17.1, 12 | ×1.6 |
| Daewoo K2 | 730 | 30 | to 21.5 m: 29.7, 7 · to 38 m: 25.9, 8 · to 59.5 m: 20.6, 10 · beyond: 17.1, 12 | ×1.6 |
| Daewoo K1A | 820 | 30 | to 16 m: 25.6, 8 · to 27.5 m: 22.7, 9 · to 41.5 m: 18.5, 11 · beyond: 15.6, 13 | ×1.6 |
| Type 88 | 620 | 75 | to 34 m: 29.5, 7 · to 55.5 m: 22.8, 9 · beyond: 18.6, 11 | ×1.6 |
| C8A3 | 780 | 30 | to 31.5 m: 25.7, 8 · to 49.5 m: 20.5, 10 · beyond: 17, 12 | ×1.6 |
| C25 | 760 | 30 | to 19 m: 29.6, 7 · to 33.5 m: 25.8, 8 · to 52.5 m: 20.5, 10 · beyond: 17, 12 | ×1.6 |
| M231 | 1100 | 30 | to 9.5 m: 20.3, 10 · to 15.5 m: 18.4, 11 · to 23 m: 15.6, 13 · beyond: 14.4, 14 | ×1.6 |
| HK M38A7 | 790 | 30 | to 34.5 m: 25.8, 8 · to 54 m: 20.6, 10 · beyond: 17.1, 12 | ×1.6 |
| L85A2 | 690 | 30 | to 24 m: 29.7, 7 · to 42.5 m: 25.9, 8 · to 59 m: 22.9, 9 · beyond: 18.6, 11 | ×1.6 |
| L22A2 | 700 | 30 | to 14.5 m: 29.4, 7 · to 25.5 m: 25.6, 8 · to 35.5 m: 22.7, 9 · beyond: 18.5, 11 | ×1.6 |
| EF88 | 760 | 30 | to 21 m: 29.7, 7 · to 36.5 m: 25.9, 8 · to 57.5 m: 20.6, 10 · beyond: 17.1, 12 | ×1.6 |
| AK-15 | 700 | 30 | to 36 m: 30.3, 7 · to 58.5 m: 23.3, 9 · beyond: 18.9, 11 | ×1.6 |
| AK-19 | 700 | 30 | to 22 m: 29.7, 7 · to 38.5 m: 25.9, 8 · to 53.5 m: 22.9, 9 · beyond: 18.6, 11 | ×1.6 |
| VHS-D2 | 760 | 30 | to 22 m: 29.7, 7 · to 39 m: 25.9, 8 · to 61 m: 20.6, 10 · beyond: 17.1, 12 | ×1.6 |
| Stoner 63A | 700 | 30 | to 25.5 m: 30, 7 · to 44.5 m: 26.1, 8 · to 62 m: 23.1, 9 · beyond: 18.8, 11 | ×1.6 |

## Submachine guns (70)

| Gun | Rounds/min | Magazine | Damage, hits to kill | Head |
|---|---|---|---|---|
| PPSh-41 | 909 | 71 | to 10.5 m: 25.6, 8 · to 17 m: 20.4, 10 · beyond: 14.4, 14 | ×1.6 |
| Wz. 55 Striga | 800 | 32 | to 13 m: 29.5, 7 · to 22 m: 22.8, 9 · to 32.5 m: 17, 12 · beyond: 14.5, 14 | ×1.6 |
| CMMG Four Six | 855 | 40 | to 10 m: 29.4, 7 · to 17 m: 22.7, 9 · to 27.5 m: 15.6, 13 · beyond: 14.5, 14 | ×1.6 |
| Bizon (MWII) | 765 | 64 | to 12 m: 30.1, 7 · to 17.5 m: 26.1, 8 · to 29.5 m: 17.2, 12 · beyond: 14.7, 14 | ×1.6 |
| Bizon (BOCW) | 810 | 64 | to 11.5 m: 29.9, 7 · to 19 m: 23, 9 · to 28 m: 17.1, 12 · beyond: 14.6, 14 | ×1.6 |
| Bizon (MW19) | 880 | 64 | to 11 m: 30.1, 7 · to 19 m: 23.1, 9 · to 30 m: 15.8, 13 · beyond: 14.7, 14 | ×1.6 |
| Dravec 45 | 925 | 36 | to 11.5 m: 29.7, 7 · to 22 m: 20.6, 10 · to 31 m: 15.7, 13 · beyond: 14.6, 14 | ×1.6 |
| Ryden 45K | 880 | 30 | to 11 m: 30.1, 7 · to 18.5 m: 23.1, 9 · to 27.5 m: 17.2, 12 · beyond: 14.7, 14 | ×1.6 |
| REV-46 | 845 | 35 | to 11 m: 29.7, 7 · to 19 m: 22.9, 9 · to 27.5 m: 17.1, 12 · beyond: 14.6, 14 | ×1.6 |
| Sturmwolf 45 | 800 | 32 | to 13.5 m: 29.5, 7 · to 23 m: 22.8, 9 · to 34 m: 17, 12 · beyond: 14.5, 14 | ×1.6 |
| HK UMP45 | 765 | 25 | to 10 m: 35.2, 6 · to 17.5 m: 26, 8 · to 26.5 m: 18.7, 11 · beyond: 14.6, 14 | ×1.6 |
| Beretta PMX | 915 | 30 | to 10 m: 29.7, 7 · to 17 m: 22.9, 9 · to 27 m: 15.7, 13 · beyond: 14.6, 14 | ×1.6 |
| B&T APC45 | 825 | 25 | to 12 m: 29.5, 7 · to 20.5 m: 22.8, 9 · to 30 m: 17, 12 · beyond: 14.5, 14 | ×1.6 |
| Lachmann Shroud | 780 | 30 | to 12.5 m: 29.4, 7 · to 18.5 m: 25.6, 8 · to 31.5 m: 16.9, 12 · beyond: 14.5, 14 | ×1.6 |
| Milano 821 | 915 | 32 | to 11.5 m: 29.4, 7 · to 22 m: 20.4, 10 · to 31 m: 15.6, 13 · beyond: 14.5, 14 | ×1.6 |
| KSP 45 | 865 | 30 | to 11 m: 29.5, 7 · to 18.5 m: 22.8, 9 · to 30 m: 15.7, 13 · beyond: 14.5, 14 | ×1.6 |
| LWRC SMG-45 | 855 | 25 | to 13 m: 29.5, 7 · to 22 m: 22.8, 9 · to 32.5 m: 17, 12 · beyond: 14.5, 14 | ×1.6 |
| Gremlin | 915 | 30 | to 10.5 m: 30.1, 7 · to 18 m: 23.1, 9 · to 29 m: 15.8, 13 · beyond: 14.7, 14 | ×1.6 |
| Kogot-7 | 780 | 30 | to 13 m: 29.5, 7 · to 19 m: 25.7, 8 · to 29 m: 18.6, 11 · beyond: 14.5, 14 | ×1.6 |
| Kel-Tec P50 | 845 | 50 | to 11 m: 29.4, 7 · to 18.5 m: 22.7, 9 · to 29.5 m: 15.6, 13 · beyond: 14.5, 14 | ×1.6 |
| Vector (MWII) | 1090 | 25 | to 8 m: 25.7, 8 · to 14.5 m: 18.6, 11 · beyond: 14.4, 14 | ×1.6 |
| Ingram MAC-10 | 920 | 30 | to 10 m: 29.5, 7 · to 17 m: 22.8, 9 · to 27.5 m: 15.7, 13 · beyond: 14.5, 14 | ×1.6 |
| OTs-9 | 910 | 30 | to 12 m: 30.1, 7 · to 20 m: 23.1, 9 · to 32.5 m: 15.8, 13 · beyond: 14.7, 14 | ×1.6 |
| LAPA SM Modelo 3 | 905 | 32 | to 11.5 m: 29.2, 7 · to 22 m: 20.3, 10 · to 31.5 m: 15.6, 13 · beyond: 14.5, 14 | ×1.6 |
| Intratec TEC-9 | 865 | 32 | to 11 m: 29.9, 7 · to 19 m: 23, 9 · to 27.5 m: 17.1, 12 · beyond: 14.6, 14 | ×1.6 |
| IMI Uzi (MW19) | 765 | 32 | to 11 m: 34.7, 6 · to 19 m: 25.7, 8 · to 29.5 m: 18.6, 11 · beyond: 14.5, 14 | ×1.6 |
| Vector (MW19) | 1090 | 25 | to 7.5 m: 25.7, 8 · to 13.5 m: 18.6, 11 · beyond: 14.4, 14 | ×1.6 |
| ISO Nightshade | 795 | 30 | to 12.5 m: 29.7, 7 · to 21 m: 22.9, 9 · to 31 m: 17.1, 12 · beyond: 14.6, 14 | ×1.6 |
| MPC-25 | 860 | 30 | to 11.5 m: 29.4, 7 · to 19.5 m: 22.7, 9 · to 31 m: 15.6, 13 · beyond: 14.5, 14 | ×1.6 |
| Razor 9mm | 845 | 30 | to 12.5 m: 30.3, 7 · to 21.5 m: 23.2, 9 · to 31 m: 17.2, 12 · beyond: 14.7, 14 | ×1.6 |
| RK-9 | 855 | 30 | to 11.5 m: 29.9, 7 · to 19.5 m: 23, 9 · to 29 m: 17.1, 12 · beyond: 14.6, 14 | ×1.6 |
| HK MP5 (BO6) | 789 | 30 | to 12 m: 30.1, 7 · to 17.5 m: 26.1, 8 · to 29.5 m: 17.2, 12 · beyond: 14.7, 14 | ×1.6 |
| IWI Uzi Pro | 820 | 32 | to 12 m: 29.9, 7 · to 20.5 m: 23, 9 · to 30 m: 17.1, 12 · beyond: 14.6, 14 | ×1.6 |
| CMMG MkG | 810 | 33 | to 11.5 m: 29.7, 7 · to 19.5 m: 22.9, 9 · to 28.5 m: 17.1, 12 · beyond: 14.6, 14 | ×1.6 |
| IMI Uzi (MWIII) | 800 | 32 | to 12 m: 29.4, 7 · to 20.5 m: 22.7, 9 · to 30 m: 16.9, 12 · beyond: 14.5, 14 | ×1.6 |
| CZ EVO 3 (MWIII) | 885 | 30 | to 11.5 m: 29.7, 7 · to 19 m: 22.9, 9 · to 30.5 m: 15.7, 13 · beyond: 14.6, 14 | ×1.6 |
| HK UMP9 | 865 | 30 | to 11 m: 29.7, 7 · to 18.5 m: 22.9, 9 · to 29.5 m: 15.7, 13 · beyond: 14.6, 14 | ×1.6 |
| Tavor 9mm | 915 | 32 | to 10 m: 30.1, 7 · to 16.5 m: 23.1, 9 · to 26.5 m: 15.8, 13 · beyond: 14.7, 14 | ×1.6 |
| MX9 | 800 | 25 | to 12.5 m: 30.1, 7 · to 18.5 m: 26.1, 8 · to 31 m: 17.2, 12 · beyond: 14.7, 14 | ×1.6 |
| HK MP7 (MWII) | 915 | 40 | to 12.5 m: 25.6, 8 · to 20.5 m: 20.4, 10 · beyond: 14.4, 14 | ×1.6 |
| HK MP5 (MWII) | 895 | 30 | to 10.5 m: 29.9, 7 · to 18 m: 23, 9 · to 29 m: 15.8, 13 · beyond: 14.6, 14 | ×1.6 |
| AR-57 | 855 | 50 | to 11.5 m: 30.1, 7 · to 19.5 m: 23.1, 9 · to 31 m: 15.8, 13 · beyond: 14.7, 14 | ×1.6 |
| SIG Sauer MPX | 915 | 30 | to 11.5 m: 29.7, 7 · to 22 m: 20.6, 10 · to 31 m: 15.7, 13 · beyond: 14.6, 14 | ×1.6 |
| ISO 9mm | 795 | 33 | to 13 m: 29.5, 7 · to 22 m: 22.8, 9 · to 32 m: 17, 12 · beyond: 14.5, 14 | ×1.6 |
| AKS-74U | 805 | 30 | to 12 m: 29.5, 7 · to 20.5 m: 22.8, 9 · to 30 m: 17, 12 · beyond: 14.5, 14 | ×1.6 |
| LC10 | 920 | 30 | to 11.5 m: 29.9, 7 · to 22 m: 20.6, 10 · to 31.5 m: 15.8, 13 · beyond: 14.6, 14 | ×1.6 |
| HK MP5A3 | 800 | 30 | to 11 m: 30.6, 7 · to 19 m: 23.4, 9 · to 27.5 m: 17.4, 12 · beyond: 14.8, 14 | ×1.6 |
| CZ EVO 3 (MW19) | 930 | 30 | to 10.5 m: 30.1, 7 · to 19.5 m: 20.7, 10 · to 28 m: 15.8, 13 · beyond: 14.7, 14 | ×1.6 |
| B&T APC9 | 855 | 30 | to 11 m: 29.4, 7 · to 18.5 m: 22.7, 9 · to 29 m: 15.6, 13 · beyond: 14.5, 14 | ×1.6 |
| X-58 Nyx | 850 | 30 | to 11 m: 29.9, 7 · to 19 m: 23, 9 · to 27.5 m: 17.1, 12 · beyond: 14.6, 14 | ×1.6 |
| Carbon 57 | 795 | 50 | to 12.5 m: 29.5, 7 · to 21.5 m: 22.8, 9 · to 31.5 m: 17, 12 · beyond: 14.5, 14 | ×1.6 |
| CZ EVO 3 | 779 | 30 | to 9.5 m: 35.7, 6 · to 17 m: 26.3, 8 · to 26 m: 18.9, 11 · beyond: 14.7, 14 | ×1.6 |
| B&T MP9-N | 780 | 30 | to 12.5 m: 29.5, 7 · to 18.5 m: 25.7, 8 · to 31 m: 17, 12 · beyond: 14.5, 14 | ×1.6 |
| PP-19 Vityaz | 775 | 30 | to 14 m: 29.4, 7 · to 23.5 m: 22.7, 9 · to 34.5 m: 16.9, 12 · beyond: 14.5, 14 | ×1.6 |
| FN P90 (MWII) | 900 | 50 | to 12 m: 26, 8 · to 19.5 m: 20.6, 10 · to 27.5 m: 15.8, 13 · beyond: 14.6, 14 | ×1.6 |
| Steyr AUG A3 | 925 | 32 | to 10.5 m: 29.9, 7 · to 19.5 m: 20.6, 10 · to 28 m: 15.8, 13 · beyond: 14.6, 14 | ×1.6 |
| FN P90 (MW19) | 800 | 50 | to 11.5 m: 30.1, 7 · to 19 m: 23.1, 9 · to 28 m: 17.2, 12 · beyond: 14.7, 14 | ×1.6 |
| HK MP7 (MW19) | 950 | 40 | to 10 m: 25.7, 8 · to 16.5 m: 20.5, 10 · beyond: 14.4, 14 | ×1.6 |
| HK MP5K | 900 | 30 | to 7.5 m: 30.4, 7 · to 13 m: 23.3, 9 · to 21 m: 15.9, 13 · beyond: 14.8, 14 | ×1.6 |
| Mini Uzi | 950 | 32 | to 10.5 m: 25.6, 8 · to 17 m: 20.4, 10 · beyond: 14.4, 14 | ×1.6 |
| M3A1 | 450 | 30 | to 9.5 m: 56.4, 4 · to 16.5 m: 43.9, 5 · to 26 m: 30.4, 7 · beyond: 23.3, 9 | ×1.6 |
| MGV-176 | 1100 | 161 | to 9.5 m: 22.4, 9 · to 16 m: 16.8, 12 · beyond: 14.3, 14 | ×1.6 |
| OTs-126 | 700 | 30 | to 13 m: 34.9, 6 · to 23 m: 25.9, 8 · to 34.5 m: 18.6, 11 · beyond: 14.6, 14 | ×1.6 |
| SMX-9 | 900 | 30 | to 10.5 m: 29.7, 7 · to 18 m: 22.9, 9 · to 28.5 m: 15.7, 13 · beyond: 14.6, 14 | ×1.6 |
| RAMA 1130 | 1130 | 60 | to 8.5 m: 22.6, 9 · to 13.5 m: 18.4, 11 · beyond: 14.4, 14 | ×1.6 |
| FIVE-0 | 950 | 35 | to 12 m: 25.7, 8 · to 20 m: 20.5, 10 · beyond: 14.4, 14 | ×1.6 |
| Arm Pistol | 700 | 20 | to 16 m: 35.9, 6 · to 24.5 m: 30.4, 7 · to 39 m: 20.9, 10 · beyond: 15.9, 13 | ×1.6 |
| Coilgun | 900 | 25 | to 6 m: 28.8, 7 · to 11.5 m: 20.1, 10 · to 16.5 m: 15.5, 13 · beyond: 14.4, 14 | ×1.6 |
| Colt 633 | 900 | 32 | to 8.5 m: 29.9, 7 · to 15 m: 23, 9 · to 23.5 m: 15.8, 13 · beyond: 14.6, 14 | ×1.6 |
| PDC-45 | 420 | 10 | to 16 m: 57.1, 4 · to 27 m: 44.3, 5 · to 43.5 m: 30.6, 7 · beyond: 26.6, 8 | ×1.6 |

## Battle rifles (12)

| Gun | Rounds/min | Magazine | Damage, hits to kill | Head |
|---|---|---|---|---|
| SIG MCX-SPEAR | 600 | 20 | to 22 m: 41.6, 5 · to 56.5 m: 34.3, 6 · beyond: 29.4, 7 | ×1.6 |
| Patriot XMR | 650 | 20 | to 40 m: 33.8, 6 · to 63.5 m: 29, 7 · beyond: 25.3, 8 | ×1.6 |
| ACR .450 | 555 | 20 | to 42 m: 42.2, 5 · to 69.5 m: 34.9, 6 · beyond: 29.7, 7 | ×1.6 |
| CZ BREN 2 BR | 620 | 20 | to 24 m: 42.6, 5 · to 61.5 m: 35, 6 · beyond: 29.8, 7 | ×1.6 |
| Beretta ARX200 | 540 | 20 | to 37 m: 41, 5 · to 61 m: 34.1, 6 · beyond: 29.1, 7 | ×1.6 |
| HCAR | 550 | 20 | to 38.5 m: 42.2, 5 · to 63.5 m: 34.9, 6 · beyond: 29.7, 7 | ×1.6 |
| HK HK91A2 | 610 | 20 | to 22.5 m: 41.3, 5 · to 58 m: 34.1, 6 · beyond: 29.2, 7 | ×1.6 |
| M14 | 620 | 20 | to 22.5 m: 42.3, 5 · to 58 m: 34.8, 6 · beyond: 29.7, 7 | ×1.6 |
| FN SCAR-H | 565 | 20 | to 37 m: 42, 5 · to 61.5 m: 34.7, 6 · beyond: 29.6, 7 | ×1.6 |
| FTAC Recon | 540 | 10 | to 43.5 m: 42.2, 5 · beyond: 34.8, 6 | ×1.6 |
| Cronen Squall | 535 | 20 | to 39.5 m: 42.5, 5 · to 65 m: 35.1, 6 · beyond: 29.8, 7 | ×1.6 |
| SA58 SPR | 480 | 20 | to 26 m: 56, 4 · to 70.5 m: 43.5, 5 · beyond: 35.7, 6 | ×1.6 |

## Machine guns (50)

| Gun | Rounds/min | Magazine | Damage, hits to kill | Head |
|---|---|---|---|---|
| APOC-338 | 645 | 100 | to 39.5 m: 34.9, 6 · to 64.5 m: 29.8, 7 · beyond: 25.9, 8 | ×1.6 |
| MK.78 | 675 | 75 | to 26 m: 34.8, 6 · to 67 m: 29.5, 7 · beyond: 22.9, 9 | ×1.6 |
| Type 73 | 615 | 100 | to 47 m: 34.9, 6 · to 77.5 m: 29.8, 7 · beyond: 25.9, 8 | ×1.6 |
| XM325 | 745 | 60 | to 47 m: 29.2, 7 · to 75 m: 25.6, 8 · beyond: 22.7, 9 | ×1.6 |
| Mammoth | 705 | 100 | to 50.5 m: 29.2, 7 · to 80 m: 25.6, 8 · beyond: 22.7, 9 | ×1.6 |
| PU-21 | 715 | 75 | to 43 m: 29.2, 7 · to 68.5 m: 25.6, 8 · beyond: 22.7, 9 | ×1.6 |
| GPMG-7 | 615 | 50 | to 50 m: 35.1, 6 · to 82 m: 29.9, 7 · beyond: 26, 8 | ×1.6 |
| Feng 82 | 655 | 100 | to 24 m: 34.4, 6 · to 61 m: 29.2, 7 · beyond: 25.6, 8 | ×1.6 |
| PKP Pecheneg | 640 | 100 | to 46 m: 35.3, 6 · to 75.5 m: 30.1, 7 · beyond: 26.2, 8 | ×1.6 |
| TAQ Eradicator | 725 | 100 | to 43.5 m: 29.4, 7 · to 69 m: 25.7, 8 · beyond: 22.8, 9 | ×1.6 |
| TAQ Evolvere | 625 | 100 | to 46 m: 35.3, 6 · to 75.5 m: 30.1, 7 · beyond: 26.2, 8 | ×1.6 |
| IWI Negev NG7 | 615 | 100 | to 46.5 m: 34.3, 6 · to 76 m: 29.3, 7 · beyond: 25.6, 8 | ×1.6 |
| RPD | 630 | 100 | to 46 m: 35.6, 6 · to 75.5 m: 30.2, 7 · beyond: 26.3, 8 | ×1.6 |
| M60 | 670 | 100 | to 24 m: 35.4, 6 · to 61.5 m: 30, 7 · beyond: 26.2, 8 | ×1.6 |
| CETME Ameli | 675 | 100 | to 27 m: 34.6, 6 · to 69 m: 29.4, 7 · beyond: 22.8, 9 | ×1.6 |
| PKM | 750 | 100 | to 48 m: 30, 7 · to 76.5 m: 26.2, 8 · beyond: 23.1, 9 | ×1.6 |
| Rheinmetall MG5 | 715 | 120 | to 44.5 m: 29.5, 7 · to 71 m: 25.8, 8 · beyond: 22.9, 9 | ×1.6 |
| MG 34 | 715 | 50 | to 27 m: 34.6, 6 · to 50.5 m: 29.5, 7 · to 80.5 m: 25.7, 8 · beyond: 22.8, 9 | ×1.6 |
| FN Minimi / M249 | 750 | 200 | to 43 m: 29.5, 7 · to 68 m: 25.8, 8 · beyond: 20.5, 10 | ×1.6 |
| FiNN LMG | 690 | 100 | to 23 m: 34.4, 6 · to 43 m: 29.3, 7 · to 68 m: 25.6, 8 · beyond: 22.7, 9 | ×1.6 |
| RAAL MG | 720 | 75 | to 48.5 m: 29.5, 7 · to 77.5 m: 25.8, 8 · beyond: 22.9, 9 | ×1.6 |
| Sokol 545 | 685 | 102 | to 24.5 m: 35.4, 6 · to 46.5 m: 30.1, 7 · to 73.5 m: 26.2, 8 · beyond: 23.1, 9 | ×1.6 |
| XMG | 740 | 100 | to 41.5 m: 29.5, 7 · to 66.5 m: 25.8, 8 · beyond: 22.9, 9 | ×1.6 |
| QBZ-97 LSW | 660 | 75 | to 29 m: 35, 6 · to 73.5 m: 29.7, 7 · beyond: 23, 9 | ×1.6 |
| HK MG36 (MWIII) | 710 | 100 | to 41.5 m: 29.5, 7 · to 65.5 m: 25.8, 8 · beyond: 22.9, 9 | ×1.6 |
| Kastov LSW | 675 | 95 | to 26 m: 35.7, 6 · to 66.5 m: 30.1, 7 · beyond: 23.2, 9 | ×1.6 |
| Steyr AUG HBAR | 635 | 42 | to 41 m: 35.1, 6 · to 67 m: 29.9, 7 · beyond: 26, 8 | ×1.6 |
| FightLite MCR | 640 | 100 | to 28.5 m: 34.8, 6 · to 72.5 m: 29.5, 7 · beyond: 25.8, 8 | ×1.6 |
| RPK | 625 | 40 | to 41 m: 35.1, 6 · to 67 m: 29.9, 7 · beyond: 26, 8 | ×1.6 |
| RAPP H | 665 | 100 | to 27.5 m: 34.6, 6 · to 51 m: 29.5, 7 · to 81.5 m: 25.7, 8 · beyond: 22.8, 9 | ×1.6 |
| Stoner 63 | 715 | 150 | to 46 m: 30, 7 · to 73 m: 26.2, 8 · beyond: 23.1, 9 | ×1.6 |
| L86A2 | 685 | 30 | to 28 m: 35.4, 6 · to 71.5 m: 30, 7 · beyond: 26.2, 8 | ×1.6 |
| HK MG36 (MW19) | 710 | 100 | to 47 m: 29.2, 7 · to 74.5 m: 25.6, 8 · beyond: 22.7, 9 | ×1.6 |
| MG3 KWS | 900 | 100 | to 44 m: 25.7, 8 · to 68.5 m: 22.9, 9 · beyond: 18.6, 11 | ×1.6 |
| M1918A2 BAR | 500 | 20 | to 43 m: 44, 5 · beyond: 36, 6 | ×1.6 |
| RPK-16 | 700 | 95 | to 45 m: 29.5, 7 · to 71 m: 25.8, 8 · beyond: 22.9, 9 | ×1.6 |
| RPK-12 | 700 | 45 | to 24.5 m: 34.8, 6 · to 46 m: 29.6, 7 · to 73 m: 25.8, 8 · beyond: 22.9, 9 | ×1.6 |
| KORD-R | 380 | 14 | to 78.5 m: 58.7, 4 · beyond: 45.3, 5 | ×1.6 |
| HK MG4 | 850 | 100 | to 24 m: 29.5, 7 · to 44 m: 25.7, 8 · to 68.5 m: 22.8, 9 · beyond: 20.5, 10 | ×1.6 |
| KAC ChainSAW | 650 | 100 | to 21.5 m: 34.4, 6 · to 55 m: 29.2, 7 · beyond: 25.6, 8 | ×1.6 |
| MG80 | 800 | 100 | to 27 m: 29.9, 7 · to 67.5 m: 25.9, 8 · beyond: 20.7, 10 | ×1.6 |
| LSV M-04 | 650 | 30 | to 40.5 m: 34.9, 6 · to 66.5 m: 29.8, 7 · beyond: 25.9, 8 | ×1.6 |
| M27 IAR | 750 | 30 | to 42 m: 29.7, 7 · to 66.5 m: 25.9, 8 · beyond: 23, 9 | ×1.6 |
| M60E6 | 580 | 100 | to 40 m: 35.1, 6 · to 66 m: 29.9, 7 · beyond: 26, 8 | ×1.6 |
| FN HAMR | 625 | 30 | to 41 m: 34.9, 6 · to 67 m: 29.8, 7 · beyond: 25.9, 8 | ×1.6 |
| RPK-74 | 600 | 45 | to 42.5 m: 34.5, 6 · to 70 m: 29.5, 7 · beyond: 25.7, 8 | ×1.6 |
| FALO 50.41 | 650 | 30 | to 44 m: 36.2, 6 · to 72 m: 30.7, 7 · beyond: 26.6, 8 | ×1.6 |
| MG 42 | 1200 | 100 | to 44.5 m: 20.4, 10 · to 67.5 m: 18.6, 11 · beyond: 14.5, 14 | ×1.6 |
| M249 STANAG | 800 | 30 | to 42 m: 29.4, 7 · to 67 m: 25.7, 8 · beyond: 20.5, 10 | ×1.6 |
| MCR STANAG | 660 | 30 | to 27 m: 34.6, 6 · to 69.5 m: 29.4, 7 · beyond: 25.7, 8 | ×1.6 |

## Marksman rifles (48)

| Gun | Rounds/min | Magazine | Damage, hits to kill | Head |
|---|---|---|---|---|
| Mosin–Nagant | 345 | 5 | to 31 m: 123.9, 2 · to 58 m: 101, 2 · beyond: 70, 3 | ×2 |
| Oris 8.6 | 365 | 10 | to 34 m: 108, 2 · to 63 m: 101, 2 · beyond: 70, 3 | ×2 |
| Dragunov | 345 | 10 | to 73.5 m: 65 (above the waist 78), 3 · beyond: 46.5 (above the waist 55.8), 4 | ×2.25 |
| Marlin Model 336 | 325 | 6 | to 29.5 m: 111.3, 2 · to 54.5 m: 101, 2 · beyond: 70, 3 | ×2 |
| Mauser Kar98k | 45 | 5 | to 46 m: 140.4 (above the waist 217.6), 1 · to 80 m: 118, 2 · beyond: 101, 2 | ×2 |
| Remington 700 | 325 | 5 | to 34 m: 109.2, 2 · to 63 m: 101, 2 · beyond: 70, 3 | ×2 |
| MAR-9 | 330 | 20 | to 64.5 m: 63.4 (above the waist 76.1), 3 · beyond: 45.7 (above the waist 54.8), 4 | ×2.25 |
| Warden 308 | 335 | 8 | to 79 m: 65 (above the waist 78), 3 · beyond: 46.5 (above the waist 55.8), 4 | ×2.25 |
| KRS-7.62 | 330 | 20 | to 69.5 m: 61.9 (above the waist 74.3), 3 · beyond: 45 (above the waist 54), 4 | ×2.25 |
| Swordfish A1 | 355 | 30 | to 60.5 m: 60.3 (above the waist 72.4), 3 · beyond: 44.2 (above the waist 53), 4 | ×2.25 |
| SWAT 5.56 | 370 | 30 | to 51 m: 63 (above the waist 75.6), 3 · beyond: 45.4 (above the waist 54.5), 4 | ×2.25 |
| KAC SR-25 (BO6) | 310 | 20 | to 66.5 m: 59.8 (above the waist 71.8), 3 · beyond: 43.9 (above the waist 52.7), 4 | ×2.25 |
| ACR DMR | 360 | 10 | to 66 m: 59.8 (above the waist 71.8), 3 · beyond: 43.9 (above the waist 52.7), 4 | ×2.25 |
| DM56 | 365 | 20 | to 69.5 m: 63.4 (above the waist 76.1), 3 · beyond: 45.7 (above the waist 54.8), 4 | ×2.25 |
| CZ BREN 2 DMR | 320 | 10 | to 69 m: 60.3 (above the waist 72.4), 3 · beyond: 44.2 (above the waist 53), 4 | ×2.25 |
| Torque 35 | 320 | 1 | to 38 m: 132 (above the waist 204.6), 1 · to 66 m: 118, 2 · beyond: 101, 2 | ×2 |
| SIG Sauer 716 | 335 | 20 | to 73 m: 60.3 (above the waist 72.4), 3 · beyond: 44.2 (above the waist 53), 4 | ×2.25 |
| SA-B 50 | 345 | 10 | to 32 m: 119.7, 2 · to 59 m: 101, 2 · beyond: 70, 3 | ×2 |
| TAQ-M | 375 | 20 | to 64.5 m: 64.5 (above the waist 77.4), 3 · beyond: 46.2 (above the waist 55.4), 4 | ×2.25 |
| KAC SR-25 (MWII) | 370 | 20 | to 64.5 m: 62.9 (above the waist 75.5), 3 · beyond: 45.5 (above the waist 54.6), 4 | ×2.25 |
| Mk 14 EBR | 365 | 20 | to 69.5 m: 61.4 (above the waist 73.7), 3 · beyond: 44.7 (above the waist 53.6), 4 | ×2.25 |
| MK2 Carbine | 355 | 8 | to 32.5 m: 123.9, 2 · to 60.5 m: 101, 2 · beyond: 70, 3 | ×2 |
| SKS | 345 | 10 | to 72 m: 59.8 (above the waist 71.8), 3 · beyond: 43.9 (above the waist 52.7), 4 | ×2.25 |
| M34 Novaline | 340 | 20 | to 49 m: 54.4, 4 · to 83.5 m: 42.7, 5 · beyond: 35.2, 6 | ×1.6 |
| M8A1 | 335 | 32 | to 52.5 m: 55.3, 4 · to 89.5 m: 43.3, 5 · beyond: 35.5, 6 | ×1.6 |
| AEK-971 | 345 | 30 | to 53.5 m: 52.9, 4 · to 88.5 m: 41.8, 5 · beyond: 34.5, 6 | ×1.6 |
| Type 63 | 475 | 20 | to 42 m: 50.4, 4 · to 72 m: 40.3, 5 · beyond: 33.6, 6 | ×1.6 |
| M16A1 | 470 | 30 | to 45 m: 50.4, 4 · to 76 m: 40.3, 5 · beyond: 33.6, 6 | ×1.6 |
| Steyr AUG A1 | 565 | 30 | to 39 m: 50.4, 4 · to 65.5 m: 40.3, 5 · beyond: 33.6, 6 | ×1.6 |
| M14 | 565 | 20 | to 37.5 m: 50.4, 4 · to 62.5 m: 40.3, 5 · beyond: 33.6, 6 | ×1.6 |
| HK G11 | 570 | 45 | to 37 m: 50.4, 4 · to 61.5 m: 40.3, 5 · beyond: 33.6, 6 | ×1.6 |
| Crossbow | 320 | 1 | to 40.5 m: 132 (above the waist 204.6), 1 · to 70.5 m: 118, 2 · beyond: 101, 2 | ×2 |
| MK12 SPR | 380 | 30 | to 43 m: 58.9 (above the waist 70.7), 3 · to 88 m: 43.4 (above the waist 52.1), 4 · beyond: 34.4 (above the waist 41.3), 5 | ×2.25 |
| FN Mk 20 SSR | 360 | 20 | to 66.5 m: 62.4 (above the waist 74.9), 3 · beyond: 45.2 (above the waist 54.2), 4 | ×2.25 |
| Q Mini Fix | 330 | 10 | to 26 m: 117.6, 2 · to 48.5 m: 101, 2 · beyond: 70, 3 | ×2 |
| QBU-88 | 345 | 10 | to 74 m: 62.9 (above the waist 75.5), 3 · beyond: 45.5 (above the waist 54.6), 4 | ×2.25 |
| SVU | 340 | 10 | to 69.5 m: 63.4 (above the waist 76.1), 3 · beyond: 45.7 (above the waist 54.8), 4 | ×2.25 |
| Ruger 10-22 | 520 | 10 | to 33 m: 56.4 (above the waist 67.7), 3 · to 68 m: 42.1 (above the waist 50.5), 4 · beyond: 33.6 (above the waist 40.3), 5 | ×2.25 |
| M110A1 CSASS | 350 | 20 | to 71.5 m: 63.4 (above the waist 76.1), 3 · beyond: 45.7 (above the waist 54.8), 4 | ×2.25 |
| Walther WA2000 | 300 | 6 | to 90 m: 69.1 (above the waist 82.9), 3 · beyond: 48.6 (above the waist 58.3), 4 | ×2.25 |
| FT300 | 300 | 1 | to 25 m: 132 (above the waist 204.6), 1 · to 44 m: 118, 2 · beyond: 101, 2 | ×2 |
| M28 GDMR | 370 | 20 | to 67.5 m: 62.9 (above the waist 75.5), 3 · beyond: 45.5 (above the waist 54.6), 4 | ×2.25 |
| PL8 | 380 | 10 | to 44.5 m: 57.8 (above the waist 69.4), 3 · beyond: 42.8 (above the waist 51.4), 4 | ×2.25 |
| VSS Vintorez | 420 | 10 | to 35 m: 56.4 (above the waist 67.7), 3 · beyond: 42 (above the waist 50.4), 4 | ×2.25 |
| M21 | 345 | 20 | to 72.5 m: 62.9 (above the waist 75.5), 3 · beyond: 45.5 (above the waist 54.6), 4 | ×2.25 |
| Obrez | 350 | 5 | to 15.5 m: 115.5, 2 · to 29 m: 101, 2 · beyond: 70, 3 | ×2 |
| Mosin AA9130 | 350 | 10 | to 31 m: 121.8, 2 · to 58 m: 101, 2 · beyond: 70, 3 | ×2 |
| SKS-M | 345 | 30 | to 69.5 m: 59.3 (above the waist 71.2), 3 · beyond: 43.6 (above the waist 52.3), 4 | ×2.25 |

## Sniper rifles (43)

| Gun | Rounds/min | Magazine | Damage, hits to kill | Head |
|---|---|---|---|---|
| Signal .50 | 50 | 5 | to 38.5 m: 202, 1 · to 67 m: 139 (above the waist 201.5), 1 · beyond: 125, 2 | ×2 |
| XR-3 Ion | 50 | 15 | to 41 m: 202, 1 · to 71.5 m: 139 (above the waist 201.5), 1 · beyond: 125, 2 | ×2 |
| CheyTac M200 | 45 | 7 | to 40 m: 202, 1 · to 69.5 m: 139 (above the waist 201.5), 1 · beyond: 125, 2 | ×2 |
| GM6 Lynx | 50 | 5 | to 41.5 m: 218.5, 1 · to 72 m: 139 (above the waist 201.5), 1 · beyond: 125, 2 | ×2 |
| Barrett M82 | 45 | 10 | to 45 m: 228, 1 · to 78 m: 139 (above the waist 201.5), 1 · beyond: 125, 2 | ×2 |
| ZRG 20mm | 50 | 3 | to 39 m: 209, 1 · to 68 m: 139 (above the waist 201.5), 1 · beyond: 125, 2 | ×2 |
| HDR | 38 | 5 | to 53 m: 256.5, 1 · to 92.5 m: 139 (above the waist 201.5), 1 · beyond: 125, 2 | ×2 |
| Barrett XM109 | 55 | 5 | to 41.5 m: 218.5, 1 · to 72 m: 139 (above the waist 201.5), 1 · beyond: 125, 2 | ×2 |
| KG-7 Vulcan | 45 | 5 | to 63 m: 140 (above the waist 217), 1 · to 94.5 m: 140 (above the waist 168), 2 · beyond: 110, 2 | ×2 |
| VS Recon | 45 | 6 | to 61.5 m: 140 (above the waist 217), 1 · to 92.5 m: 140 (above the waist 168), 2 · beyond: 110, 2 | ×2 |
| Hawker HX | 50 | 7 | to 64.5 m: 154 (above the waist 238.7), 1 · to 97 m: 154 (above the waist 184.8), 2 · beyond: 110, 2 | ×2 |
| Strider 300 | 45 | 8 | to 66 m: 147 (above the waist 227.9), 1 · to 99 m: 147 (above the waist 176.4), 2 · beyond: 110, 2 | ×2 |
| LW3A1 Frostline | 45 | 5 | to 71.5 m: 140 (above the waist 217), 1 · to 107.5 m: 140 (above the waist 168), 2 · beyond: 110, 2 | ×2 |
| Longbow | 50 | 10 | to 42 m: 140 (above the waist 217), 1 · to 63 m: 140 (above the waist 168), 2 · beyond: 110, 2 | ×2 |
| AI AX50 (MWIII) | 55 | 5 | to 63.5 m: 147 (above the waist 227.9), 1 · to 95.5 m: 147 (above the waist 176.4), 2 · beyond: 110, 2 | ×2 |
| MORS | 55 | 1 | to 64.5 m: 161 (above the waist 249.6), 1 · to 97 m: 161 (above the waist 193.2), 2 · beyond: 110, 2 | ×2 |
| Barrett MRAD | 45 | 10 | to 70 m: 161 (above the waist 249.6), 1 · to 105 m: 161 (above the waist 193.2), 2 · beyond: 110, 2 | ×2 |
| AI AX50 (MWII) | 45 | 5 | to 63.5 m: 147 (above the waist 227.9), 1 · to 95.5 m: 147 (above the waist 176.4), 2 · beyond: 110, 2 | ×2 |
| FJX Imperium | 50 | 5 | to 60 m: 147 (above the waist 227.9), 1 · to 90 m: 147 (above the waist 176.4), 2 · beyond: 110, 2 | ×2 |
| Carrack .300 | 50 | 6 | to 42 m: 154 (above the waist 238.7), 1 · to 63 m: 154 (above the waist 184.8), 2 · beyond: 110, 2 | ×2 |
| Remington 700 | 50 | 5 | to 71.5 m: 161 (above the waist 249.6), 1 · to 107.5 m: 161 (above the waist 193.2), 2 · beyond: 110, 2 | ×2 |
| LW3 - Tundra | 45 | 5 | to 69 m: 154 (above the waist 238.7), 1 · to 103.5 m: 154 (above the waist 184.8), 2 · beyond: 110, 2 | ×2 |
| Karabiner 31 | 50 | 6 | to 68.5 m: 161 (above the waist 249.6), 1 · to 103 m: 161 (above the waist 193.2), 2 · beyond: 110, 2 | ×2 |
| AI AX50 (MW19) | 42 | 5 | to 71.5 m: 175 (above the waist 271.3), 1 · to 107.5 m: 175 (above the waist 210), 1 · beyond: 110, 2 | ×2 |
| Shadow SK | 50 | 10 | to 41.5 m: 154 (above the waist 238.7), 1 · to 62.5 m: 154 (above the waist 184.8), 2 · beyond: 110, 2 | ×2 |
| LR 7.62 | 55 | 5 | to 66 m: 147 (above the waist 227.9), 1 · to 99 m: 147 (above the waist 176.4), 2 · beyond: 110, 2 | ×2 |
| Dragunov (BO6) | 45 | 10 | to 39.5 m: 154 (above the waist 238.7), 1 · to 59.5 m: 154 (above the waist 184.8), 2 · beyond: 110, 2 | ×2 |
| Zastava M93 | 50 | 5 | to 66 m: 147 (above the waist 227.9), 1 · to 99 m: 147 (above the waist 176.4), 2 · beyond: 110, 2 | ×2 |
| LA-B 330 | 55 | 5 | to 60.5 m: 147 (above the waist 227.9), 1 · to 91 m: 147 (above the waist 176.4), 2 · beyond: 110, 2 | ×2 |
| Victus XMR | 50 | 5 | to 67.5 m: 154 (above the waist 238.7), 1 · to 101.5 m: 154 (above the waist 184.8), 2 · beyond: 110, 2 | ×2 |
| Dragunov (MW19) | 50 | 10 | to 38.5 m: 140 (above the waist 217), 1 · to 58 m: 140 (above the waist 168), 2 · beyond: 110, 2 | ×2 |
| Mjolnir ASR | 60 | 10 | to 39.5 m: 140 (above the waist 217), 1 · to 59.5 m: 140 (above the waist 168), 2 · beyond: 110, 2 | ×2 |
| JG-90 | 48 | 5 | to 60.5 m: 134.4 (above the waist 208.3), 1 · to 91 m: 134.4 (above the waist 161.3), 2 · beyond: 110, 2 | ×2 |
| AI AWM | 46 | 5 | to 65.5 m: 151.2 (above the waist 234.4), 1 · to 98.5 m: 151.2 (above the waist 181.4), 2 · beyond: 110, 2 | ×2 |
| Serbu BFG-50 | 40 | 1 | to 44.5 m: 237.5, 1 · to 77.5 m: 139 (above the waist 201.5), 1 · beyond: 125, 2 | ×2 |
| Sako TRG-42 | 47 | 5 | to 65.5 m: 148.4 (above the waist 230), 1 · to 98.5 m: 148.4 (above the waist 178.1), 2 · beyond: 110, 2 | ×2 |
| PGM Hecate II | 45 | 7 | to 45 m: 228, 1 · to 78 m: 139 (above the waist 201.5), 1 · beyond: 125, 2 | ×2 |
| FN Ballista | 50 | 8 | to 63.5 m: 145.6 (above the waist 225.7), 1 · to 95.5 m: 145.6 (above the waist 174.7), 2 · beyond: 110, 2 | ×2 |
| DSR-50 | 44 | 3 | to 44.5 m: 228, 1 · to 77.5 m: 139 (above the waist 201.5), 1 · beyond: 125, 2 | ×2 |
| VKS Vykhlop | 52 | 5 | to 54.5 m: 142.8 (above the waist 221.3), 1 · to 82 m: 142.8 (above the waist 171.4), 2 · beyond: 110, 2 | ×2 |
| AI AWS | 52 | 5 | to 56 m: 131.6 (above the waist 204), 1 · to 84 m: 131.6 (above the waist 157.9), 2 · beyond: 110, 2 | ×2 |
| SFG 50 | 42 | 1 | to 29 m: 218.5, 1 · to 50.5 m: 139 (above the waist 201.5), 1 · beyond: 125, 2 | ×2 |
| R700 Chassis | 52 | 10 | to 71.5 m: 156.8 (above the waist 243), 1 · to 107.5 m: 156.8 (above the waist 188.2), 2 · beyond: 110, 2 | ×2 |

## Shotguns (one pellet of eight; hits: full pattern) (37)

| Gun | Rounds/min | Magazine | Damage, hits to kill | Head |
|---|---|---|---|---|
| Warlord | 105 | 14 | to 7 m: 26, 1 · to 12.5 m: 16.1, 2 · to 22 m: 8.8, 3 · beyond: 4.2, 6 | ×1.25 |
| Akita | 105 | 2 | to 6 m: 26, 1 · to 11 m: 16.1, 2 · to 20 m: 8.8, 3 · beyond: 4.2, 6 | ×1.25 |
| Rezi 12 | 135 | 7 | to 7 m: 19.7, 2 · to 12.5 m: 12.2, 3 · to 22 m: 6.7, 4 · beyond: 3.2, 8 | ×1.25 |
| M10 Breacher | 115 | 8 | to 5.5 m: 26, 1 · to 10 m: 16.1, 2 · to 17.5 m: 8.8, 3 · beyond: 4.2, 6 | ×1.25 |
| USAS-12 | 205 | 20 | to 5.5 m: 18.5, 2 · to 10 m: 11.5, 3 · to 17.5 m: 6.3, 4 · beyond: 3, 9 | ×1.25 |
| Riveter | 205 | 15 | to 6 m: 18.5, 2 · to 11 m: 11.5, 3 · to 20 m: 6.3, 4 · beyond: 3, 9 | ×1.25 |
| Expedite 12 | 150 | 7 | to 5.5 m: 22, 2 · to 10 m: 13.6, 2 · to 17.5 m: 7.5, 4 · beyond: 3.5, 8 | ×1.25 |
| Mossberg 590M | 120 | 10 | to 7 m: 28, 1 · to 12.5 m: 17.4, 2 · to 22 m: 9.5, 3 · beyond: 4.5, 6 | ×1.25 |
| MX Guardian | 190 | 15 | to 5.5 m: 18.5, 2 · to 10 m: 11.5, 3 · to 17.5 m: 6.3, 4 · beyond: 3, 9 | ×1.25 |
| SPAS-12 (BOCW) | 155 | 8 | to 5.5 m: 21.2, 2 · to 10 m: 13.2, 2 · to 17.5 m: 7.2, 4 · beyond: 3.4, 8 | ×1.25 |
| Striker-12 | 155 | 12 | to 6 m: 21.2, 2 · to 11 m: 13.2, 2 · to 20 m: 7.2, 4 · beyond: 3.4, 8 | ×1.25 |
| DP-12 | 180 | 14 | to 6 m: 26, 1 · to 11 m: 16.1, 2 · to 20 m: 8.8, 3 · beyond: 4.2, 6 | ×1.25 |
| Fostech Origin-12 | 145 | 20 | to 7 m: 21.2, 2 · to 12.5 m: 13.2, 2 · to 22 m: 7.2, 4 · beyond: 3.4, 8 | ×1.25 |
| AA-12 | 200 | 20 | to 6 m: 18.5, 2 · to 11 m: 11.5, 3 · to 20 m: 6.3, 4 · beyond: 3, 9 | ×1.25 |
| Echo 12 | 120 | 12 | to 6 m: 26, 1 · to 11 m: 16.1, 2 · to 20 m: 8.8, 3 · beyond: 4.2, 6 | ×1.25 |
| Citori 725 (MWII) | 170 | 2 | to 7.5 m: 26, 1 · to 13.5 m: 16.1, 2 · to 24.5 m: 8.8, 3 · beyond: 4.2, 6 | ×1.25 |
| .410 Ironhide | 105 | 6 | to 7 m: 29, 1 · to 12.5 m: 18, 2 · to 22 m: 9.9, 3 · beyond: 4.6, 6 | ×1.25 |
| Citori 725 (MW19) | 160 | 2 | to 7.5 m: 26, 1 · to 13.5 m: 16.1, 2 · to 24.5 m: 8.8, 3 · beyond: 4.2, 6 | ×1.25 |
| SG-12 | 135 | 8 | to 6 m: 22, 2 · to 11 m: 13.6, 2 · to 20 m: 7.5, 4 · beyond: 3.5, 8 | ×1.25 |
| Mossberg 500 | 115 | 6 | to 6 m: 25.5, 1 · to 11 m: 15.8, 2 · to 20 m: 8.7, 3 · beyond: 4.1, 7 | ×1.25 |
| Remington 870 | 70 | 6 | to 8 m: 33.5, 1 · to 14.5 m: 20.8, 2 · to 26 m: 11.4, 3 · beyond: 5.4, 5 | ×1.25 |
| Saiga-12 | 150 | 8 | to 5.5 m: 21.2, 2 · to 10 m: 13.2, 2 · to 17.5 m: 7.2, 4 · beyond: 3.4, 8 | ×1.25 |
| SPAS-12 (MWIII) | 130 | 8 | to 6 m: 22, 2 · to 11 m: 13.6, 2 · to 20 m: 7.5, 4 · beyond: 3.5, 8 | ×1.25 |
| Mossberg 590 | 110 | 8 | to 6 m: 29, 1 · to 11 m: 18, 2 · to 20 m: 9.9, 3 · beyond: 4.6, 6 | ×1.25 |
| Vepr-12 | 135 | 8 | to 5.5 m: 22, 2 · to 10 m: 13.6, 2 · to 17.5 m: 7.5, 4 · beyond: 3.5, 8 | ×1.25 |
| Ithaca 37 | 115 | 7 | to 6 m: 29, 1 · to 11 m: 18, 2 · to 20 m: 9.9, 3 · beyond: 4.6, 6 | ×1.25 |
| Remington 870 MCS | 65 | 8 | to 8 m: 33.5, 1 · to 14.5 m: 20.8, 2 · to 26 m: 11.4, 3 · beyond: 5.4, 5 | ×1.25 |
| VLK Rogue | 115 | 8 | to 6 m: 27, 1 · to 11 m: 16.7, 2 · to 20 m: 9.2, 3 · beyond: 4.3, 6 | ×1.25 |
| SSG-410 | 95 | 7 | to 7.5 m: 25.6, 1 · to 13.5 m: 15.9, 2 · to 24.5 m: 8.7, 3 · beyond: 4.1, 7 | ×1.25 |
| Kel-Tec KSG | 100 | 14 | to 6 m: 28, 1 · to 11 m: 17.4, 2 · to 20 m: 9.5, 3 · beyond: 4.5, 6 | ×1.25 |
| KS-23M | 60 | 3 | to 8 m: 33.5, 1 · to 14.5 m: 20.8, 2 · to 26 m: 11.4, 3 · beyond: 5.4, 5 | ×1.25 |
| Stevens DB | 150 | 2 | to 7.5 m: 26, 1 · to 13.5 m: 16.1, 2 · to 24.5 m: 8.8, 3 · beyond: 4.2, 6 | ×1.25 |
| Beretta DT11 | 165 | 2 | to 8.5 m: 26, 1 · to 15.5 m: 16.1, 2 · to 27 m: 8.8, 3 · beyond: 4.2, 6 | ×1.25 |
| SCX-12 | 150 | 10 | to 6 m: 19, 2 · to 11 m: 11.8, 3 · to 20 m: 6.5, 4 · beyond: 3, 9 | ×1.25 |
| Serbu Super-Shorty | 105 | 2 | to 4 m: 25.5, 1 · to 7 m: 15.8, 2 · to 12 m: 8.7, 3 · beyond: 4.1, 7 | ×1.25 |
| Ithaca Stakeout | 120 | 4 | to 5 m: 27.6, 1 · to 8.5 m: 17.1, 2 · to 15.5 m: 9.4, 3 · beyond: 4.4, 6 | ×1.25 |
| Remington 870 DM | 72 | 6 | to 8 m: 33.5, 1 · to 14.5 m: 20.8, 2 · to 26 m: 11.4, 3 · beyond: 5.4, 5 | ×1.25 |

## Pistols (45)

| Gun | Rounds/min | Magazine | Damage, hits to kill | Head |
|---|---|---|---|---|
| Sang 9mm | 350 | 15 | to 10 m: 42, 5 · to 16 m: 34.7, 6 · to 23.5 m: 25.8, 8 · beyond: 20.5, 10 | ×1.6 |
| Velox 5.7 | 355 | 15 | to 10 m: 42, 5 · to 16 m: 34.7, 6 · to 23.5 m: 25.8, 8 · beyond: 20.5, 10 | ×1.6 |
| IWI Uzi Pro | 365 | 20 | to 9 m: 41.7, 5 · to 14 m: 34.5, 6 · to 21 m: 25.6, 8 · beyond: 18.5, 11 | ×1.6 |
| Glock 18 | 360 | 17 | to 10 m: 42, 5 · to 15.5 m: 34.7, 6 · to 23.5 m: 25.8, 8 · beyond: 20.5, 10 | ×1.6 |
| Beretta 93R (BOCW) | 365 | 20 | to 9.5 m: 42.3, 5 · to 15.5 m: 34.9, 6 · to 22.5 m: 25.9, 8 · beyond: 20.6, 10 | ×1.6 |
| Škorpion vz. 61 | 390 | 20 | to 9 m: 42.7, 5 · to 14.5 m: 35.1, 6 · to 24.5 m: 23, 9 · beyond: 18.7, 11 | ×1.6 |
| Beretta 93R (MW19) | 480 | 20 | to 10 m: 34, 6 · to 17.5 m: 25.4, 8 · to 24 m: 20.3, 10 · beyond: 15.6, 13 | ×1.6 |
| Makarov PM (MW19) | 355 | 8 | to 9.5 m: 42, 5 · to 15 m: 34.7, 6 · to 22.5 m: 25.8, 8 · beyond: 20.5, 10 | ×1.6 |
| Astaroth .57 | 360 | 6 | to 9 m: 53.9, 4 · to 16.5 m: 42.3, 5 · to 24 m: 34.9, 6 · beyond: 29.7, 7 | ×1.6 |
| Mojave .357 | 360 | 6 | to 9 m: 52.2, 4 · to 16.5 m: 41.3, 5 · to 23.5 m: 34.2, 6 · beyond: 29.2, 7 | ×1.6 |
| Jäger 45 | 390 | 12 | to 8 m: 53.3, 4 · to 15 m: 42, 5 · to 21.5 m: 34.7, 6 · beyond: 25.8, 8 | ×1.6 |
| S&W Model 500 | 395 | 5 | to 8.5 m: 52.8, 4 · to 15.5 m: 41.7, 5 · to 22.5 m: 34.5, 6 · beyond: 29.4, 7 | ×1.6 |
| Deagle (MWII) | 380 | 7 | to 9 m: 51.7, 4 · to 16.5 m: 41, 5 · to 24 m: 34, 6 · beyond: 29.1, 7 | ×1.6 |
| Python (BOCW) | 415 | 6 | to 8.5 m: 53.3, 4 · to 15.5 m: 42, 5 · to 22.5 m: 34.7, 6 · beyond: 29.6, 7 | ×1.6 |
| Python (MW19) | 360 | 6 | to 9 m: 54.4, 4 · to 17 m: 42.7, 5 · to 24.5 m: 35.1, 6 · beyond: 29.9, 7 | ×1.6 |
| Deagle (MW19) | 190 | 7 | to 23 m: 84.4, 3 · to 40 m: 58.9, 4 · beyond: 45.3, 5 | ×1.6 |
| Krait P68 | 360 | 10 | to 10 m: 41.7, 5 · to 17 m: 34.5, 6 · to 23.5 m: 29.4, 7 · beyond: 22.7, 9 | ×1.6 |
| PM-40 Anvil | 385 | 12 | to 10 m: 42, 5 · to 17 m: 34.7, 6 · to 23.5 m: 29.6, 7 · beyond: 22.8, 9 | ×1.6 |
| CODA 9 | 400 | 20 | to 9.5 m: 41, 5 · to 16.5 m: 34, 6 · to 26.5 m: 25.4, 8 · beyond: 20.3, 10 | ×1.6 |
| Makarov PM (BO6) | 380 | 8 | to 9.5 m: 41, 5 · to 16 m: 34, 6 · to 22 m: 29.1, 7 · beyond: 22.5, 9 | ×1.6 |
| GS45 | 400 | 10 | to 9.5 m: 41.7, 5 · to 16 m: 34.5, 6 · to 22 m: 29.4, 7 · beyond: 22.7, 9 | ×1.6 |
| Glock 21 (MWIII) | 345 | 13 | to 9 m: 42, 5 · to 15.5 m: 34.7, 6 · to 25 m: 25.8, 8 · beyond: 20.5, 10 | ×1.6 |
| RSh-12 | 410 | 5 | to 10.5 m: 41.3, 5 · to 17.5 m: 34.2, 6 · to 24 m: 29.2, 7 · beyond: 22.6, 9 | ×1.6 |
| SIG Sauer P220 | 380 | 8 | to 8.5 m: 41.3, 5 · to 15 m: 34.2, 6 · to 20.5 m: 29.2, 7 · beyond: 22.6, 9 | ×1.6 |
| Glock 17 | 390 | 17 | to 9.5 m: 41, 5 · to 16.5 m: 34, 6 · to 26 m: 25.4, 8 · beyond: 20.3, 10 | ×1.6 |
| FTAC Siege | 415 | 32 | to 9 m: 41.3, 5 · to 15.5 m: 34.2, 6 · to 24.5 m: 25.5, 8 · beyond: 20.3, 10 | ×1.6 |
| TP-82 | 400 | 3 | to 14 m: 42.6, 5 · to 24 m: 29.9, 7 · beyond: 23, 9 | ×1.6 |
| Glock 21 (MW19) | 345 | 13 | to 9 m: 42, 5 · to 16 m: 34.7, 6 · to 25 m: 25.8, 8 · beyond: 20.5, 10 | ×1.6 |
| Colt M1911A1 | 315 | 7 | to 10.5 m: 44.3, 5 · to 18 m: 36.2, 6 · to 24.5 m: 30.7, 7 · beyond: 23.5, 9 | ×1.6 |
| SIG Sauer P320 | 395 | 17 | to 8.5 m: 42.3, 5 · to 14.5 m: 34.9, 6 · to 20 m: 29.7, 7 · beyond: 22.9, 9 | ×1.6 |
| FN Five-seveN | 410 | 20 | to 11.5 m: 41, 5 · to 19.5 m: 34, 6 · to 31 m: 25.4, 8 · beyond: 20.3, 10 | ×1.6 |
| USFA ZiP 22 | 400 | 10 | to 5.5 m: 40.3, 5 · to 10.5 m: 33.6, 6 · to 17.5 m: 25.2, 8 · beyond: 20.1, 10 | ×1.6 |
| AMT Automag III | 340 | 8 | to 12.5 m: 58.3, 4 · to 23 m: 45, 5 · to 33 m: 36.7, 6 · beyond: 31, 7 | ×1.6 |
| LAR Grizzly | 330 | 7 | to 11.5 m: 58.9, 4 · to 21 m: 45.3, 5 · to 30.5 m: 36.9, 6 · beyond: 31.1, 7 | ×1.6 |
| GSh-18 | 400 | 18 | to 9 m: 41.7, 5 · to 15.5 m: 34.5, 6 · to 25 m: 25.6, 8 · beyond: 20.4, 10 | ×1.6 |
| MBA Gyrojet | 240 | 6 | to 13.5 m: 43, 5 · to 23 m: 35.4, 6 · to 31.5 m: 30, 7 · beyond: 23.1, 9 | ×1.6 |
| AF2011-A1 | 320 | 8 | to 12.5 m: 58.8, 4 · to 24 m: 36.9, 6 · beyond: 31.1, 7 | ×1.6 |
| MP-412 REX | 380 | 6 | to 10 m: 55.5, 4 · to 18 m: 43.3, 5 · to 26.5 m: 35.6, 6 · beyond: 30.2, 7 | ×1.6 |
| Mateba 6 Unica | 400 | 6 | to 10.5 m: 57.2, 4 · to 20 m: 44.3, 5 · to 28.5 m: 36.2, 6 · beyond: 30.7, 7 | ×1.6 |
| 1858 New Army | 220 | 6 | to 8.5 m: 78.8, 3 · to 17.5 m: 56.1, 4 · to 27 m: 43.7, 5 · beyond: 35.8, 6 | ×1.6 |
| Redhawk 44 | 300 | 6 | to 16.5 m: 58.8, 4 · to 25.5 m: 45.3, 5 · beyond: 31.1, 7 | ×1.6 |
| Taurus Judge | 280 | 5 | to 10.5 m: 58.8, 4 · to 16.5 m: 45.3, 5 · beyond: 36.9, 6 | ×1.6 |
| Thunder 50 | 60 | 1 | to 16 m: 152 (above the waist 235.6), 1 · to 30 m: 105, 2 · beyond: 70, 3 | ×2 |
| SASS 308 | 70 | 1 | to 18 m: 132 (above the waist 204.6), 1 · to 30 m: 105, 2 · beyond: 70, 3 | ×2 |
| MTs-569 | 240 | 5 | to 13 m: 84.4, 3 · to 27.5 m: 58.9, 4 · to 42 m: 45.3, 5 · beyond: 36.9, 6 | ×1.6 |

## Shotguns while aiming (v3.33)

The pellet pattern shrinks to 68 % of its hip size with the sight up (before: 82 %). It changes with the sight, so half way up is half way there. Hip pattern, damage and number of pellets are as before; computer players use the same rule.
