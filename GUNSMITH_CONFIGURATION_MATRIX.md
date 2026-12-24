# Configuration matrix

Written by `arsenal/tools/matrix_docs.mjs` from the game data. 388 guns.

* "all N": every part sold for that slot fits. "a/N (reason)": a of N fit. "— reason": the slot is closed on this gun.
* The factory configuration is the weapon with nothing in any slot; its magazine is the number after "Fed by".
* Which parts fit follows from the model of the gun (thread, rail, room under the barrel, stock, calibre, feed), not from a list per class.
* Conversions take no slot. Their basis is in GUNSMITH_PLATFORM_CONVERSIONS.md and GUNSMITH_FEED_CONVERSIONS.md.
* Reload, inspection and handling per gun: GUNSMITH_RELOAD_COVERAGE.md, GUNSMITH_INSPECT_WEAPON_COVERAGE.md.

## How individual is it

281 different combinations of fit and feed over 388 guns; 228 guns have one of their own, the largest group sharing one has 19.

Not done: a gun-by-gun review against maker documents, and parts that exist for one gun only. The parts themselves are shared between guns of a kind; what differs is which of them fit, the magazines, the conversions and the factory look. Statistics are game balance.

## Assault rifles (83)

| Weapon | Fed by | Magazine sizes | Sight | Muzzle | Barrel | Under barrel | Laser | Stock | Grip | Magazine | Ammunition | Conversions |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| FN F2000 Tactical | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | — fixed or no stock | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| FAMAS Valorisé | magazine 25 | — | all 15 | all 12 | all 16 | all 14 | all 7 | — fixed or no stock | all 9 | 4/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| TR-76 Geist | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| SIG SG 550 | magazine 30 | 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 6/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| OTs-14 Groza | magazine 20 | 10 | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | — fixed or no stock | all 9 | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| QBZ-95 | magazine 30 | 75 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | — fixed or no stock | all 9 | 5/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| FAMAS F1 | magazine 25 | — | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | all 9 | 4/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| ShAK-12 | magazine 20 | 10 | all 15 | all 12 | 12/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | all 9 | 4/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| IWI Tavor CTAR-21 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 12/16 (too short for this gun) | — no place under the barrel | all 7 | — fixed or no stock | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| Hyeon Burst | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 12/16 (too short for this gun) | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| DS20 Mirage | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| ArmaLite AR-18 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| M16A3 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | M16A4, C7A2, LSV M-04 |
| FAMAS G2 FELIN | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | — fixed or no stock | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| AN-94 (MW19) | magazine 30 | 45 / 60 / 95 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Axion | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| Cronen Osprey | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| SIG MCX (BO7) | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| MXR-17 | magazine 25 | 30 / 40 / 50 / 75 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (other calibre, no such magazine) | 9/10 (shotgun only) | — |
| Peacekeeper Mk1 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| EGRT-17 | magazine 34 | 40 / 50 / 60 / 100 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 9/13 (other calibre, no such magazine) | 9/10 (shotgun only) | — |
| Maddox RFB | magazine 40 | 45 / 50 / 60 / 100 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | all 9 | 9/13 (other calibre, no such magazine) | 9/10 (shotgun only) | — |
| X9 Maverick | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 11/16 (too short for this gun) | all 14 | all 7 | — fixed or no stock | — one piece with the gun | 1/13 (only its own magazine exists, no such magazine) | 9/10 (shotgun only) | — |
| MK35 ISR | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| TKB-022PM | magazine 30 | 40 / 75 / 20 | all 15 | all 12 | 14/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 8/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| AN-94 (MWIII) | magazine 30 | 45 / 60 / 95 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| HK G36 | magazine 30 | 100 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 5/13 (no such magazine, other calibre) | 9/10 (shotgun only) | HK G36K, HK G36C, PL8 |
| QBZ-97 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | — fixed or no stock | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| Remington ACR | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| BAL-27 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | — fixed or no stock | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| M4A1 Block III | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| FN SCAR-L | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | FN HAMR |
| HK HK93A2 / HK33 | magazine 30 | 40 / 25 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| Steyr AUG A3 | magazine 30 | 42 / 100 | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | 7/13 (no such magazine, other calibre) | 9/10 (shotgun only) | EF88 |
| AAC Honey Badger | magazine 30 | 40 / 60 / 100 / 20 | all 15 | — factory suppressor | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| B&T APC556 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| SIG MCX (MWII) | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| Colt Model 723 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | Colt 633 |
| HK HK433 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| Colt M4A1 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | MK18 CQBR, MK12 SPR, C8A3, C25 |
| SIG MCX (MW19) | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | SIG MCX Rattler |
| IWI Galil ACE | magazine 30 | 40 / 75 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| SIG SG 551 | magazine 30 | 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 6/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| VX Compact | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| AK-105 | magazine 30 | 45 / 60 / 95 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| AKS-74U | magazine 30 | 45 / 60 / 95 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| HS Produkt VHS-K2 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | — fixed or no stock | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | VHS-D2 |
| M13C | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| CETME Model L | magazine 30 | 10 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| AS Val | magazine 20 | 30 / 10 | all 15 | — factory suppressor | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | VSS Vintorez |
| Han 86 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| AK-12K | magazine 30 | 45 / 60 / 95 / 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | AK-15, AK-19 |
| AK-74N | magazine 30 | 45 / 60 / 95 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| FG 42 | magazine 20 | 10 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 3/13 (no such magazine, belt fed) | 8/10 (5.56 only, shotgun only) | — |
| CZ 805 BREN A2 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| STG44 | magazine 30 | — | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 4/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| AK-103 | magazine 30 | 40 / 75 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | AK-104 |
| Galil ACE | magazine 30 | 40 / 75 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| FN FAL | magazine 20 | 30 / 50 / 10 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | FALO 50.41, SA58 SPR |
| FN SCAR-H | magazine 20 | 50 / 10 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| AK-47 | magazine 30 | 40 / 75 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| MK18 CQBR | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of Colt M4A1 |
| M16A4 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of M16A3 |
| C7A2 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of M16A3 |
| SIG MCX Rattler | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of SIG MCX (MW19) |
| HK G36K | magazine 30 | 100 | all 15 | all 12 | 14/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 5/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of HK G36 |
| HK G36C | magazine 30 | 100 | all 15 | all 12 | 14/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of HK G36 |
| AK-104 | magazine 30 | 40 / 75 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | of AK-103 |
| HK HK416 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | M27 IAR, HK M38A7 |
| Daewoo K2 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| Daewoo K1A | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| Type 88 | magazine 75 | 100 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| C8A3 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of Colt M4A1 |
| C25 | magazine 30 | 50 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 6/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of Colt M4A1 |
| M231 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of M16A1 |
| HK M38A7 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of HK HK416 |
| L85A2 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | — fixed or no stock | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of L86A2 |
| L22A2 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | — fixed or no stock | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of L86A2 |
| EF88 | magazine 30 | 42 / 100 | all 15 | all 12 | all 16 | all 14 | all 7 | — fixed or no stock | — one piece with the gun | 7/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of Steyr AUG A3 |
| AK-15 | magazine 30 | 40 / 75 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | of AK-12K |
| AK-19 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of AK-12K |
| VHS-D2 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | — fixed or no stock | all 9 | 9/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of HS Produkt VHS-K2 |
| Stoner 63A | magazine 30 | — | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 4/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of Stoner 63 |

## Battle rifles (12)

| Weapon | Fed by | Magazine sizes | Sight | Muzzle | Barrel | Under barrel | Laser | Stock | Grip | Magazine | Ammunition | Conversions |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| SIG MCX-SPEAR | magazine 20 | 25 / 50 / 10 | all 15 | — factory suppressor | all 16 | all 14 | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Patriot XMR | magazine 20 | 25 / 50 / 10 | all 15 | all 12 | 13/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| ACR .450 | magazine 20 | 25 / 30 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 6/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| CZ BREN 2 BR | magazine 20 | 25 / 50 / 10 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Beretta ARX200 | magazine 20 | 10 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 4/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| HCAR | magazine 20 | 30 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| HK HK91A2 | magazine 20 | 50 / 5 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| M14 | magazine 20 | 25 / 50 / 10 | all 15 | all 12 | all 16 | all 14 | all 7 | — fixed or no stock | — one piece with the gun | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | M21 |
| FN SCAR-H | magazine 20 | 50 / 10 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | FN Mk 20 SSR |
| FTAC Recon | magazine 10 | 15 / 20 / 25 / 35 | all 15 | all 12 | all 16 | all 14 | all 7 | all 13 | all 9 | 8/13 (other calibre, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| Cronen Squall | magazine 20 | 25 / 50 / 10 | all 15 | all 12 | 15/16 (too short for this gun) | all 14 | all 7 | — fixed or no stock | all 9 | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| SA58 SPR | magazine 20 | 30 / 50 / 10 | all 15 | all 12 | 13/16 (too short for this gun) | all 14 | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | of FN FAL |

## Submachine guns (70)

| Weapon | Fed by | Magazine sizes | Sight | Muzzle | Barrel | Under barrel | Laser | Stock | Grip | Magazine | Ammunition | Conversions |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| PPSh-41 | drum 71 | 35 | all 15 | all 12 | 10/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 4/13 (no such magazine, cannot be paired, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Wz. 55 Striga | magazine 32 | — | all 15 | all 12 | 11/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | — one piece with the gun | 4/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| CMMG Four Six | magazine 40 | 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Bizon (MWII) | helical 64 | — | all 15 | all 12 | 14/16 (too short for this gun) | — no place under the barrel | — no rail | all 13 | all 9 | 0/13 (no such magazine, only its own magazine exists) | 8/10 (5.56 only, shotgun only) | — |
| Bizon (BOCW) | helical 64 | — | all 15 | all 12 | 14/16 (too short for this gun) | — no place under the barrel | — no rail | all 13 | all 9 | 0/13 (no such magazine, only its own magazine exists) | 8/10 (5.56 only, shotgun only) | — |
| Bizon (MW19) | helical 64 | — | all 15 | all 12 | 14/16 (too short for this gun) | — no place under the barrel | — no rail | all 13 | all 9 | 0/13 (no such magazine, only its own magazine exists) | 8/10 (5.56 only, shotgun only) | — |
| Dravec 45 | magazine 36 | 40 / 48 / 60 / 100 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 9/13 (other calibre, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| Ryden 45K | magazine 30 | 40 / 50 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| REV-46 | magazine 35 | 40 / 50 / 60 / 100 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 9/13 (other calibre, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| Sturmwolf 45 | magazine 32 | 40 / 45 / 50 / 75 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 9/13 (other calibre, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| HK UMP45 | magazine 25 | 10 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | PDC-45 |
| Beretta PMX | magazine 30 | — | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 4/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| B&T APC45 | magazine 25 | 30 / 40 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Lachmann Shroud | magazine 30 | 40 / 50 | all 15 | — factory suppressor | 11/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Milano 821 | magazine 32 | 40 / 50 | all 15 | all 12 | 11/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | — one piece with the gun | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| KSP 45 | magazine 30 | 40 / 50 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| LWRC SMG-45 | magazine 25 | 30 / 40 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Gremlin | magazine 30 | 40 / 50 | all 15 | all 12 | 14/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | — one piece with the gun | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Kogot-7 | magazine 30 | 40 / 50 | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | — one piece with the gun | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Kel-Tec P50 | magazine 50 | — | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | — one piece with the gun | 0/13 (no such magazine, only its own magazine exists) | 8/10 (5.56 only, shotgun only) | — |
| Vector (MWII) | magazine 25 | 30 / 40 / 50 / 13 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Ingram MAC-10 | magazine 30 | — | all 15 | all 12 | all 16 | — no place under the barrel | — no rail | all 13 | — one piece with the gun | 4/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| OTs-9 | magazine 30 | 20 | all 15 | all 12 | all 16 | — no place under the barrel | — no rail | all 13 | — one piece with the gun | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| LAPA SM Modelo 3 | magazine 32 | — | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | all 9 | 4/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Intratec TEC-9 | magazine 32 | 50 / 20 | all 15 | all 12 | all 16 | — no place under the barrel | — no rail | all 13 | — one piece with the gun | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| IMI Uzi (MW19) | magazine 32 | 40 / 50 / 25 | all 15 | all 12 | 12/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | — one piece with the gun | 8/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | Mini Uzi |
| Vector (MW19) | magazine 25 | 30 / 40 / 50 / 13 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| ISO Nightshade | magazine 30 | 40 / 50 | all 15 | — factory suppressor | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| MPC-25 | magazine 30 | 40 / 50 | all 15 | all 12 | 12/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | — one piece with the gun | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Razor 9mm | magazine 30 | 40 / 50 | all 15 | all 12 | 13/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | all 9 | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| RK-9 | magazine 30 | 40 / 50 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| HK MP5 (BO6) | magazine 30 | 40 / 100 / 15 | all 15 | all 12 | 12/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| IWI Uzi Pro | magazine 32 | 20 | all 15 | all 12 | 11/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | — one piece with the gun | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| CMMG MkG | magazine 33 | 40 / 50 / 17 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| IMI Uzi (MWIII) | magazine 32 | 40 / 50 / 25 | all 15 | all 12 | 12/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | — one piece with the gun | 8/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| CZ EVO 3 (MWIII) | magazine 30 | 50 / 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 6/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| HK UMP9 | magazine 30 | 15 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Tavor 9mm | magazine 32 | 40 | all 15 | all 12 | 11/16 (too short for this gun) | — no place under the barrel | all 7 | — fixed or no stock | all 9 | 6/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| MX9 | magazine 25 | 32 / 42 / 50 / 75 | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | 9/13 (other calibre, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| HK MP7 (MWII) | magazine 40 | 20 | all 15 | all 12 | 13/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | — one piece with the gun | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| HK MP5 (MWII) | magazine 30 | 40 / 100 / 15 | all 15 | all 12 | 12/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| AR-57 | magazine 50 | 30 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 1/13 (no such magazine, only its own magazine exists) | 8/10 (5.56 only, shotgun only) | — |
| SIG Sauer MPX | magazine 30 | 41 / 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| ISO 9mm | magazine 33 | 40 / 50 / 60 / 100 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 9/13 (other calibre, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| AKS-74U | magazine 30 | 45 / 60 / 95 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 9/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| LC10 | magazine 30 | 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| HK MP5A3 | magazine 30 | 40 / 100 / 15 | all 15 | all 12 | 12/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | HK MP5K |
| CZ EVO 3 (MW19) | magazine 30 | 50 / 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 6/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| B&T APC9 | magazine 30 | 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| X-58 Nyx | magazine 30 | 40 / 50 | all 15 | all 12 | 12/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | — one piece with the gun | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Carbon 57 | magazine 50 | 55 / 60 / 75 / 125 | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | 0/13 (only its own magazine exists, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| CZ EVO 3 | magazine 30 | 50 / 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 6/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| B&T MP9-N | magazine 30 | 15 | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | — one piece with the gun | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| PP-19 Vityaz | magazine 30 | 40 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 6/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| FN P90 (MWII) | magazine 50 | 30 | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | 1/13 (no such magazine, only its own magazine exists) | 8/10 (5.56 only, shotgun only) | — |
| Steyr AUG A3 | magazine 32 | 20 | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| FN P90 (MW19) | magazine 50 | 30 | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | 1/13 (no such magazine, only its own magazine exists) | 8/10 (5.56 only, shotgun only) | — |
| HK MP7 (MW19) | magazine 40 | 20 | all 15 | all 12 | 13/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | — one piece with the gun | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| HK MP5K | magazine 30 | 40 / 100 / 15 | all 15 | all 12 | 10/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | of HK MP5A3 |
| Mini Uzi | magazine 32 | 40 / 50 / 25 | all 15 | all 12 | 10/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | — one piece with the gun | 8/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | of IMI Uzi (MW19) |
| M3A1 | magazine 30 | — | all 15 | all 12 | all 16 | — no place under the barrel | — no rail | all 13 | all 9 | 4/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| MGV-176 | drum 161 | — | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | all 9 | 0/13 (no such magazine, only its own magazine exists) | 8/10 (5.56 only, shotgun only) | — |
| OTs-126 | magazine 30 | 44 | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | all 13 | — one piece with the gun | 6/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| SMX-9 | magazine 30 | 33 / 40 / 50 / 75 | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | all 13 | all 9 | 9/13 (other calibre, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| RAMA 1130 | drum 60 | — | all 15 | all 12 | 13/16 (too short for this gun) | — no place under the barrel | — no rail | all 13 | — one piece with the gun | 3/13 (no such magazine, cannot be paired, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| FIVE-0 | magazine 35 | 50 / 71 / 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Arm Pistol | magazine 20 | 30 / 40 | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | 7/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Coilgun | magazine 25 | — | all 15 | all 12 | 10/16 (too short for this gun) | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | 4/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Colt 633 | magazine 32 | 100 / 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 6/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | of Colt Model 723 |
| PDC-45 | magazine 10 | 25 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | all 9 | 6/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | of HK UMP45 |

## Machine guns (50)

| Weapon | Fed by | Magazine sizes | Sight | Muzzle | Barrel | Under barrel | Laser | Stock | Grip | Magazine | Ammunition | Conversions |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| APOC-338 | belt 100 | 125 / 150 / 200 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (belt fed, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| MK.78 | belt 75 | 100 / 125 / 150 / 250 | all 15 | — factory suppressor | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 6/13 (belt fed, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| Type 73 | belt 100 | 125 / 150 / 200 | all 15 | all 12 | all 16 | — no place under the barrel | — no rail | all 13 | all 9 | 5/13 (belt fed, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| XM325 | belt 60 | 75 / 100 / 125 / 200 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | all 9 | 6/13 (belt fed, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| Mammoth | belt 100 | 125 / 150 / 200 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (belt fed, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| PU-21 | belt 75 | 100 / 125 / 150 / 250 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 6/13 (belt fed, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| GPMG-7 | belt 50 | 75 / 100 / 125 / 200 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 6/13 (belt fed, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| Feng 82 | belt 100 | 125 / 150 / 200 | all 15 | all 12 | all 16 | — no place under the barrel | — no rail | all 13 | all 9 | 5/13 (belt fed, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| PKP Pecheneg | belt 100 | 150 / 200 / 250 | all 15 | all 12 | all 16 | — no place under the barrel | — no rail | all 13 | all 9 | 5/13 (belt fed, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| TAQ Eradicator | belt 100 | 150 / 200 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 4/13 (no such magazine, belt fed) | 8/10 (5.56 only, shotgun only) | — |
| TAQ Evolvere | belt 100 | 150 / 200 | all 15 | all 12 | 13/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 4/13 (no such magazine, belt fed) | 8/10 (5.56 only, shotgun only) | — |
| IWI Negev NG7 | belt 100 | 125 / 150 / 200 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (belt fed, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| RPD | belt 100 | 125 / 150 / 200 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (belt fed, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| M60 | belt 100 | 150 / 200 / 250 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (belt fed, no such magazine) | 8/10 (5.56 only, shotgun only) | M60E6 |
| CETME Ameli | belt 100 | 150 / 200 | all 15 | all 12 | 11/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 4/13 (no such magazine, belt fed) | 8/10 (5.56 only, shotgun only) | — |
| PKM | belt 100 | 150 / 200 / 250 | all 15 | all 12 | all 16 | — no place under the barrel | — no rail | all 13 | all 9 | 5/13 (belt fed, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| Rheinmetall MG5 | belt 120 | 150 / 200 / 250 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (belt fed, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| MG 34 | belt 50 | 75 / 100 / 125 / 200 | all 15 | all 12 | 11/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 6/13 (belt fed, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| FN Minimi / M249 | belt 200 | 250 / 300 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 4/13 (no such magazine, belt fed) | 8/10 (5.56 only, shotgun only) | M249 STANAG |
| FiNN LMG | belt 100 | 150 / 200 | all 15 | all 12 | 14/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 4/13 (no such magazine, belt fed) | 8/10 (5.56 only, shotgun only) | — |
| RAAL MG | belt 75 | 100 / 125 / 150 / 250 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 6/13 (belt fed, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| Sokol 545 | magazine 102 | 110 / 125 / 150 / 250 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 9/13 (other calibre, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| XMG | belt 100 | 125 / 150 / 200 | all 15 | all 12 | 13/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | all 9 | 5/13 (belt fed, no such magazine) | 9/10 (shotgun only) | — |
| QBZ-97 LSW | drum 75 | 30 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | all 9 | 3/13 (no such magazine, cannot be paired, other calibre) | 9/10 (shotgun only) | — |
| HK MG36 (MWIII) | drum 100 | 30 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 3/13 (no such magazine, cannot be paired, other calibre) | 9/10 (shotgun only) | — |
| Kastov LSW | drum 95 | 45 / 30 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (no such magazine, cannot be paired, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Steyr AUG HBAR | magazine 42 | 100 / 30 | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | 5/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| FightLite MCR | belt 100 | 150 / 200 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 4/13 (no such magazine, belt fed) | 9/10 (shotgun only) | MCR STANAG |
| RPK | magazine 40 | 75 / 30 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 6/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | RPK-74 |
| RAPP H | belt 100 | 125 / 150 / 200 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (belt fed, no such magazine) | 9/10 (shotgun only) | — |
| Stoner 63 | belt 150 | 200 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 3/13 (no such magazine, belt fed) | 9/10 (shotgun only) | Stoner 63A |
| L86A2 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | all 9 | 8/13 (no such magazine, other calibre) | 9/10 (shotgun only) | L85A2, L22A2 |
| HK MG36 (MW19) | drum 100 | 30 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 3/13 (no such magazine, cannot be paired, other calibre) | 9/10 (shotgun only) | — |
| MG3 KWS | belt 100 | 120 / 150 / 200 | all 15 | all 12 | 11/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (belt fed, no such magazine) | 8/10 (5.56 only, shotgun only) | MG 42 |
| M1918A2 BAR | magazine 20 | — | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | all 13 | — one piece with the gun | 3/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| RPK-16 | drum 95 | 45 / 30 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (no such magazine, cannot be paired, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| RPK-12 | magazine 45 | 60 / 95 / 30 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| KORD-R | magazine 14 | — | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | all 13 | all 9 | 3/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| HK MG4 | belt 100 | 150 / 200 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 4/13 (no such magazine, belt fed) | 8/10 (5.56 only, shotgun only) | — |
| KAC ChainSAW | belt 100 | 150 / 200 | all 15 | all 12 | 14/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | — one piece with the gun | 4/13 (no such magazine, belt fed) | 8/10 (5.56 only, shotgun only) | — |
| MG80 | belt 100 | 120 / 150 / 200 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (belt fed, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| LSV M-04 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of M16A3 |
| M27 IAR | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of HK HK416 |
| M60E6 | belt 100 | 150 / 200 / 250 | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | all 9 | 5/13 (belt fed, no such magazine) | 8/10 (5.56 only, shotgun only) | of M60 |
| FN HAMR | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of FN SCAR-L |
| RPK-74 | magazine 45 | 60 / 95 / 30 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | of RPK |
| FALO 50.41 | magazine 30 | 50 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | of FN FAL |
| MG 42 | belt 100 | 120 / 150 / 200 | all 15 | all 12 | 11/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (belt fed, no such magazine) | 8/10 (5.56 only, shotgun only) | of MG3 KWS |
| M249 STANAG | magazine 30 | 40 / 60 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (no such magazine, belt fed) | 8/10 (5.56 only, shotgun only) | of FN Minimi / M249 |
| MCR STANAG | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of FightLite MCR |

## Marksman rifles (48)

| Weapon | Fed by | Magazine sizes | Sight | Muzzle | Barrel | Under barrel | Laser | Stock | Grip | Magazine | Ammunition | Conversions |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Mosin–Nagant | internal 5 | — | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 7/10 (shotgun only, worked by hand) | Obrez, Mosin AA9130 |
| Oris 8.6 | magazine 10 | 12 / 15 / 20 / 30 | all 15 | — factory suppressor | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (other calibre, no such magazine) | 7/10 (shotgun only, worked by hand) | — |
| Dragunov | magazine 10 | 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 5/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| Marlin Model 336 | tube 6 | — | all 15 | all 12 | 12/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 7/10 (shotgun only, worked by hand) | — |
| Mauser Kar98k | internal 5 | — | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 7/10 (shotgun only, worked by hand) | — |
| Remington 700 | internal 5 | — | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 7/10 (shotgun only, worked by hand) | — |
| MAR-9 | magazine 20 | 25 / 30 / 40 / 60 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (other calibre, no such magazine) | 9/10 (shotgun only) | — |
| Warden 308 | magazine 8 | 10 / 12 / 15 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 0/13 (only its own magazine exists, no such magazine) | 9/10 (shotgun only) | — |
| KRS-7.62 | magazine 20 | 25 / 30 / 40 / 60 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 8/13 (other calibre, no such magazine) | 9/10 (shotgun only) | — |
| Swordfish A1 | magazine 30 | 35 / 40 / 50 / 75 | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | 8/13 (other calibre, no such magazine) | 9/10 (shotgun only) | — |
| SWAT 5.56 | magazine 30 | 35 / 40 / 50 / 75 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (other calibre, no such magazine) | 9/10 (shotgun only) | — |
| KAC SR-25 (BO6) | magazine 20 | 25 / 50 / 10 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| ACR DMR | magazine 10 | 15 / 20 / 30 / 45 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (other calibre, no such magazine) | 9/10 (shotgun only) | — |
| DM56 | magazine 20 | 25 / 50 / 10 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| CZ BREN 2 DMR | magazine 10 | 15 / 20 / 25 / 35 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (other calibre, no such magazine) | 9/10 (shotgun only) | — |
| Torque 35 | single shot 1 | — | all 15 | — crossbow | — crossbow | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | — crossbow | — crossbow | — |
| SIG Sauer 716 | magazine 20 | 25 / 50 / 10 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| SA-B 50 | internal 10 | — | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 7/10 (shotgun only, worked by hand) | — |
| TAQ-M | magazine 20 | 25 / 50 / 10 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| KAC SR-25 (MWII) | magazine 20 | 25 / 50 / 10 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| Mk 14 EBR | magazine 20 | 25 / 50 / 10 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| MK2 Carbine | tube 8 | — | all 15 | all 12 | 11/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 7/10 (shotgun only, worked by hand) | — |
| SKS | internal 10 | — | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 9/10 (shotgun only) | SKS-M |
| M34 Novaline | magazine 20 | 25 / 30 / 40 / 60 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (other calibre, no such magazine) | 9/10 (shotgun only) | — |
| M8A1 | magazine 32 | 36 / 40 / 48 / 75 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (other calibre, no such magazine) | 9/10 (shotgun only) | — |
| AEK-971 | magazine 30 | 45 / 60 / 95 / 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| Type 63 | magazine 20 | 30 / 10 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 6/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| M16A1 | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 9/10 (shotgun only) | M231 |
| Steyr AUG A1 | magazine 30 | 42 / 100 | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | 6/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| M14 | magazine 20 | 25 / 50 / 10 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 7/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| HK G11 | magazine 45 | 50 | all 15 | all 12 | 10/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 0/13 (no such magazine, only its own magazine exists) | 9/10 (shotgun only) | — |
| Crossbow | single shot 1 | — | all 15 | — crossbow | — crossbow | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | — crossbow | — crossbow | — |
| MK12 SPR | magazine 30 | 40 / 60 / 100 / 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of Colt M4A1 |
| FN Mk 20 SSR | magazine 20 | 50 / 10 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of FN SCAR-H |
| Q Mini Fix | magazine 10 | 20 / 30 | all 15 | all 12 | 13/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 6/13 (no such magazine, other calibre) | 7/10 (shotgun only, worked by hand) | — |
| QBU-88 | magazine 10 | — | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | all 9 | 3/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| SVU | magazine 10 | 20 | all 15 | — factory suppressor | 15/16 (too short for this gun) | — no place under the barrel | all 7 | — fixed or no stock | all 9 | 5/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| Ruger 10-22 | magazine 10 | 15 / 25 / 50 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 7/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| M110A1 CSASS | magazine 20 | 25 / 50 / 10 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 9/10 (shotgun only) | M28 GDMR |
| Walther WA2000 | magazine 6 | — | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | — fixed or no stock | all 9 | 3/13 (no such magazine, other calibre) | 9/10 (shotgun only) | — |
| FT300 | single shot 1 | — | all 15 | all 12 | all 16 | — no place under the barrel | — no rail | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 7/10 (shotgun only, worked by hand) | — |
| M28 GDMR | magazine 20 | 25 / 50 / 10 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of M110A1 CSASS |
| PL8 | magazine 10 | 30 / 100 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 6/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of HK G36 |
| VSS Vintorez | magazine 10 | 20 / 30 | all 15 | — factory suppressor | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 6/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | of AS Val |
| M21 | magazine 20 | 25 / 50 / 10 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 7/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of M14 |
| Obrez | internal 5 | — | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 7/10 (shotgun only, worked by hand) | of Mosin–Nagant |
| Mosin AA9130 | magazine 10 | — | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 3/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of Mosin–Nagant |
| SKS-M | magazine 30 | 40 / 75 / 20 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 7/13 (no such magazine, other calibre) | 9/10 (shotgun only) | of SKS |

## Sniper rifles (43)

| Weapon | Fed by | Magazine sizes | Sight | Muzzle | Barrel | Under barrel | Laser | Stock | Grip | Magazine | Ammunition | Conversions |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Signal .50 | magazine 5 | — | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | — fixed or no stock | all 9 | 3/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| XR-3 Ion | magazine 15 | 18 / 21 / 24 / 35 | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | all 9 | 7/13 (other calibre, no drums, no such magazine) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| CheyTac M200 | magazine 7 | — | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | all 13 | all 9 | 3/13 (no such magazine, other calibre) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| GM6 Lynx | magazine 5 | 10 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | all 9 | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Barrett M82 | magazine 10 | — | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | all 13 | all 9 | 3/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| ZRG 20mm | magazine 3 | 4 / 5 / 6 / 7 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (belt fed, no such magazine) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| HDR | magazine 5 | 7 / 9 / 10 / 15 | all 15 | all 12 | 11/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | all 9 | 7/13 (other calibre, no drums, no such magazine) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| Barrett XM109 | magazine 5 | — | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | all 9 | 3/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| KG-7 Vulcan | magazine 5 | — | all 15 | — factory suppressor | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 3/13 (no such magazine, other calibre) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| VS Recon | magazine 6 | 8 / 9 / 10 / 15 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (other calibre, no drums, no such magazine) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| Hawker HX | magazine 7 | 8 / 9 / 10 / 15 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (other calibre, no drums, no such magazine) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| Strider 300 | magazine 8 | 9 / 10 / 12 / 18 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 7/13 (other calibre, no drums, no such magazine) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| LW3A1 Frostline | magazine 5 | 7 / 9 / 10 / 15 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 7/13 (other calibre, no drums, no such magazine) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| Longbow | magazine 10 | 15 / 20 / 25 / 35 | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | all 13 | all 9 | 7/13 (other calibre, no drums, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| AI AX50 (MWIII) | magazine 5 | — | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 3/13 (no such magazine, other calibre) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| MORS | magazine 1 | 2 / 3 / 4 / 5 | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | all 9 | 7/13 (other calibre, no drums, no such magazine) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| Barrett MRAD | magazine 10 | — | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 3/13 (no such magazine, other calibre) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| AI AX50 (MWII) | magazine 5 | — | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 3/13 (no such magazine, other calibre) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| FJX Imperium | magazine 5 | 7 / 8 / 10 / 15 | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | all 13 | all 9 | 7/13 (other calibre, no drums, no such magazine) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| Carrack .300 | magazine 6 | 7 / 8 / 10 / 15 | all 15 | all 12 | 12/16 (too short for this gun) | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | 7/13 (other calibre, no drums, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| Remington 700 | internal 5 | — | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 6/10 (5.56 only, shotgun only, worked by hand) | R700 Chassis |
| LW3 - Tundra | magazine 5 | 6 / 7 / 8 / 10 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 7/13 (other calibre, no drums, no such magazine) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| Karabiner 31 | internal 6 | — | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| AI AX50 (MW19) | magazine 5 | — | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 3/13 (no such magazine, other calibre) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| Shadow SK | magazine 10 | 12 / 14 / 16 / 25 | all 15 | — factory suppressor | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 7/13 (other calibre, no drums, no such magazine) | 8/10 (5.56 only, shotgun only) | — |
| LR 7.62 | magazine 5 | 7 / 9 / 10 / 15 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (other calibre, no drums, no such magazine) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| Dragunov (BO6) | magazine 10 | 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Zastava M93 | magazine 5 | — | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 3/13 (no such magazine, other calibre) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| LA-B 330 | magazine 5 | 7 / 8 / 10 / 15 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (other calibre, no drums, no such magazine) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| Victus XMR | magazine 5 | 7 / 8 / 10 / 15 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (other calibre, no drums, no such magazine) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| Dragunov (MW19) | magazine 10 | 20 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 5/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| Mjolnir ASR | magazine 10 | 12 / 15 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 6/13 (no such magazine, other calibre) | 8/10 (5.56 only, shotgun only) | — |
| JG-90 | magazine 5 | 10 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 5/13 (no such magazine, other calibre) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| AI AWM | magazine 5 | 10 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 5/13 (no such magazine, other calibre) | 6/10 (5.56 only, shotgun only, worked by hand) | AI AWS |
| Serbu BFG-50 | single shot 1 | — | all 15 | all 12 | all 16 | — no place under the barrel | all 7 | all 13 | all 9 | — loaded singly or fixed magazine | 6/10 (5.56 only, shotgun only, worked by hand) | SFG 50 |
| Sako TRG-42 | magazine 5 | 10 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (no such magazine, other calibre) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| PGM Hecate II | magazine 7 | — | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 3/13 (no such magazine, other calibre) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| FN Ballista | magazine 8 | 10 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 5/13 (no such magazine, other calibre) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| DSR-50 | magazine 3 | 5 | all 15 | — factory suppressor | all 16 | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | 5/13 (no such magazine, other calibre) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| VKS Vykhlop | magazine 5 | 10 | all 15 | — factory suppressor | all 16 | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | 5/13 (no such magazine, other calibre) | 6/10 (5.56 only, shotgun only, worked by hand) | — |
| AI AWS | magazine 5 | 10 | all 15 | — factory suppressor | all 16 | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 5/13 (no such magazine, other calibre) | 6/10 (5.56 only, shotgun only, worked by hand) | of AI AWM |
| SFG 50 | single shot 1 | — | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | — fixed or no stock | all 9 | — loaded singly or fixed magazine | 6/10 (5.56 only, shotgun only, worked by hand) | of Serbu BFG-50 |
| R700 Chassis | magazine 10 | 5 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 4/13 (no such magazine, other calibre) | 6/10 (5.56 only, shotgun only, worked by hand) | of Remington 700 |

## Shotguns (37)

| Weapon | Fed by | Magazine sizes | Sight | Muzzle | Barrel | Under barrel | Laser | Stock | Grip | Magazine | Ammunition | Conversions |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Warlord | twin tube 14 | — | all 15 | — two barrels | 10/16 (too short for this gun) | — no place under the barrel | all 7 | — fixed or no stock | all 9 | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| Akita | break action 2 | — | all 15 | — two barrels | all 16 | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| Rezi 12 | tube 7 | — | all 15 | all 12 | 10/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | all 9 | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| M10 Breacher | tube 8 | — | all 15 | all 12 | 11/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | all 9 | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| USAS-12 | drum 20 | 10 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 3/13 (no such magazine, cannot be paired, other calibre) | 7/10 (5.56 only, not for shotguns) | — |
| Riveter | magazine 15 | 18 / 25 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 6/13 (no such magazine, other calibre) | 7/10 (5.56 only, not for shotguns) | — |
| Expedite 12 | tube 7 | — | all 15 | all 12 | 12/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | all 9 | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| Mossberg 590M | magazine 10 | 15 / 20 / 5 | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| MX Guardian | magazine 15 | 20 / 25 / 32 | all 15 | all 12 | 11/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 7/13 (no such magazine, other calibre) | 7/10 (5.56 only, not for shotguns) | — |
| SPAS-12 (BOCW) | tube 8 | — | all 15 | all 12 | 11/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | all 9 | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| Striker-12 | cylinder 12 | — | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | all 9 | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| DP-12 | twin tube 14 | — | all 15 | — two barrels | 10/16 (too short for this gun) | — no place under the barrel | all 7 | — fixed or no stock | all 9 | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| Fostech Origin-12 | drum 20 | 30 / 8 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 4/13 (no such magazine, cannot be paired, other calibre) | 7/10 (5.56 only, not for shotguns) | — |
| AA-12 | drum 20 | 32 / 8 | all 15 | all 12 | 11/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | 4/13 (no such magazine, cannot be paired, other calibre) | 7/10 (5.56 only, not for shotguns) | — |
| Echo 12 | magazine 12 | 14 / 16 / 20 / 25 | all 15 | — two barrels | 12/16 (too short for this gun) | — no place under the barrel | all 7 | — fixed or no stock | all 9 | 8/13 (other calibre, no such magazine) | 7/10 (5.56 only, not for shotguns) | — |
| Citori 725 (MWII) | break action 2 | — | all 15 | — two barrels | all 16 | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| .410 Ironhide | tube 6 | — | all 15 | all 12 | 13/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| Citori 725 (MW19) | break action 2 | — | all 15 | — two barrels | all 16 | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| SG-12 | drum 8 | — | all 15 | all 12 | 11/16 (too short for this gun) | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | 2/13 (no such magazine, cannot be paired, other calibre) | 7/10 (5.56 only, not for shotguns) | — |
| Mossberg 500 | tube 6 | — | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | — one piece with the gun | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | Serbu Super-Shorty |
| Remington 870 | tube 6 | — | all 15 | all 12 | 14/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | — one piece with the gun | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | Remington 870 DM |
| Saiga-12 | magazine 8 | 12 / 20 / 5 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 7/13 (no such magazine, other calibre) | 7/10 (5.56 only, not for shotguns) | — |
| SPAS-12 (MWIII) | tube 8 | — | all 15 | all 12 | 11/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | all 9 | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| Mossberg 590 | tube 8 | — | all 15 | all 12 | 10/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | — one piece with the gun | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| Vepr-12 | magazine 8 | 10 / 12 / 20 / 5 | all 15 | all 12 | all 16 | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (no such magazine, other calibre) | 7/10 (5.56 only, not for shotguns) | — |
| Ithaca 37 | tube 7 | — | all 15 | all 12 | 13/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | — one piece with the gun | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | Ithaca Stakeout |
| Remington 870 MCS | tube 8 | — | all 15 | all 12 | 10/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | all 9 | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| VLK Rogue | tube 8 | — | all 15 | all 12 | 10/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | all 9 | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| SSG-410 | tube 7 | — | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| Kel-Tec KSG | tube 14 | — | all 15 | all 12 | 11/16 (too short for this gun) | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| KS-23M | tube 3 | — | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | all 9 | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| Stevens DB | break action 2 | — | all 15 | — two barrels | all 16 | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| Beretta DT11 | break action 2 | — | all 15 | — two barrels | all 16 | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | — |
| SCX-12 | magazine 10 | 12 / 15 / 20 / 30 | all 15 | all 12 | 15/16 (too short for this gun) | 11/14 (no grenade launcher fits) | all 7 | all 13 | all 9 | 8/13 (other calibre, no such magazine) | 7/10 (5.56 only, not for shotguns) | — |
| Serbu Super-Shorty | tube 2 | — | all 15 | all 12 | 11/16 (too short for this gun) | — no place under the barrel | — no rail | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | of Mossberg 500 |
| Ithaca Stakeout | tube 4 | — | all 15 | all 12 | 12/16 (too short for this gun) | — no place under the barrel | all 7 | — fixed or no stock | — one piece with the gun | — loaded singly or fixed magazine | 5/10 (5.56 only, not for shotguns, worked by hand) | of Ithaca 37 |
| Remington 870 DM | magazine 6 | 10 | all 15 | all 12 | 15/16 (too short for this gun) | — no place under the barrel | all 7 | all 13 | — one piece with the gun | 5/13 (no such magazine, other calibre) | 5/10 (5.56 only, not for shotguns, worked by hand) | of Remington 870 |

## Pistols (45)

| Weapon | Fed by | Magazine sizes | Sight | Muzzle | Barrel | Laser | Magazine | Ammunition | Conversions |
|---|---|---|---|---|---|---|---|---|---|
| Sang 9mm | magazine 15 | 18 / 25 | all 5 | all 5 | all 5 | — no rail | 4/6 (no such magazine) | all 6 | — |
| Velox 5.7 | magazine 15 | 20 / 30 / 50 | all 5 | all 5 | all 5 | all 5 | 5/6 (no such magazine) | all 6 | — |
| IWI Uzi Pro | magazine 20 | 25 / 32 | all 5 | all 5 | all 5 | all 5 | 4/6 (no such magazine) | all 6 | — |
| Glock 18 | magazine 17 | 24 / 33 / 50 / 10 | all 5 | all 5 | all 5 | all 5 | all 6 | all 6 | — |
| Beretta 93R (BOCW) | magazine 20 | 32 | all 5 | all 5 | all 5 | all 5 | 3/6 (no such magazine) | all 6 | — |
| Škorpion vz. 61 | magazine 20 | 10 | all 5 | all 5 | all 5 | — no rail | 3/6 (no such magazine) | all 6 | — |
| Beretta 93R (MW19) | magazine 20 | 32 | all 5 | all 5 | all 5 | all 5 | 3/6 (no such magazine) | all 6 | — |
| Makarov PM (MW19) | magazine 8 | 10 | all 5 | all 5 | all 5 | — no rail | 3/6 (no such magazine) | all 6 | — |
| Astaroth .57 | cylinder 6 | — | all 5 | 4/5 (cylinder gap) | all 5 | — no rail | 1/6 (no magazine) | all 6 | — |
| Mojave .357 | cylinder 6 | — | all 5 | 4/5 (cylinder gap) | all 5 | — no rail | 1/6 (no magazine) | all 6 | — |
| Jäger 45 | magazine 12 | 15 / 18 / 30 | all 5 | all 5 | all 5 | all 5 | 5/6 (no such magazine) | all 6 | — |
| S&W Model 500 | cylinder 5 | — | all 5 | 4/5 (cylinder gap) | all 5 | — no rail | 1/6 (no magazine) | all 6 | — |
| Deagle (MWII) | magazine 7 | — | all 5 | all 5 | all 5 | all 5 | 2/6 (no such magazine) | all 6 | — |
| Python (BOCW) | cylinder 6 | — | all 5 | 4/5 (cylinder gap) | all 5 | — no rail | 1/6 (no magazine) | all 6 | — |
| Python (MW19) | cylinder 6 | — | all 5 | 4/5 (cylinder gap) | all 5 | — no rail | 1/6 (no magazine) | all 6 | — |
| Deagle (MW19) | magazine 7 | — | all 5 | all 5 | all 5 | all 5 | 2/6 (no such magazine) | all 6 | — |
| Krait P68 | magazine 10 | 12 / 15 / 25 | all 5 | all 5 | all 5 | all 5 | 5/6 (no such magazine) | all 6 | — |
| PM-40 Anvil | magazine 12 | 15 / 18 / 30 | all 5 | all 5 | all 5 | all 5 | 5/6 (no such magazine) | all 6 | — |
| CODA 9 | magazine 20 | 26 / 32 / 50 | all 5 | all 5 | all 5 | all 5 | 5/6 (no such magazine) | all 6 | — |
| Makarov PM (BO6) | magazine 8 | 10 | all 5 | all 5 | all 5 | — no rail | 3/6 (no such magazine) | all 6 | — |
| GS45 | magazine 10 | 12 / 15 / 25 | all 5 | all 5 | all 5 | all 5 | 5/6 (no such magazine) | all 6 | — |
| Glock 21 (MWIII) | magazine 13 | 26 / 10 | all 5 | all 5 | all 5 | all 5 | 4/6 (no such magazine) | all 6 | — |
| RSh-12 | cylinder 5 | — | all 5 | 4/5 (cylinder gap) | all 5 | — no rail | 1/6 (no magazine) | all 6 | — |
| SIG Sauer P220 | magazine 8 | 10 | all 5 | all 5 | all 5 | all 5 | 3/6 (no such magazine) | all 6 | — |
| Glock 17 | magazine 17 | 24 / 33 / 50 / 10 | all 5 | all 5 | all 5 | all 5 | all 6 | all 6 | — |
| FTAC Siege | magazine 32 | 36 / 40 / 50 | all 5 | all 5 | all 5 | — no rail | 5/6 (no such magazine) | all 6 | — |
| TP-82 | break action 3 | — | all 5 | 3/5 (two barrels) | all 5 | all 5 | — no magazine | all 6 | — |
| Glock 21 (MW19) | magazine 13 | 26 / 10 | all 5 | all 5 | all 5 | all 5 | 4/6 (no such magazine) | all 6 | — |
| Colt M1911A1 | magazine 7 | 8 / 10 | all 5 | all 5 | all 5 | — no rail | 4/6 (no such magazine) | all 6 | — |
| SIG Sauer P320 | magazine 17 | 21 / 32 / 10 | all 5 | all 5 | all 5 | all 5 | 5/6 (no such magazine) | all 6 | — |
| FN Five-seveN | magazine 20 | 30 / 10 | all 5 | all 5 | all 5 | all 5 | 4/6 (no such magazine) | all 6 | — |
| USFA ZiP 22 | magazine 10 | 15 / 25 / 50 | all 5 | all 5 | all 5 | — no rail | 5/6 (no such magazine) | all 6 | — |
| AMT Automag III | magazine 8 | — | all 5 | all 5 | all 5 | — no rail | 2/6 (no such magazine) | all 6 | — |
| LAR Grizzly | magazine 7 | — | all 5 | all 5 | all 5 | — no rail | 2/6 (no such magazine) | all 6 | — |
| GSh-18 | magazine 18 | — | all 5 | all 5 | all 5 | all 5 | 2/6 (no such magazine) | all 6 | — |
| MBA Gyrojet | magazine 6 | — | all 5 | all 5 | all 5 | — no rail | 2/6 (no such magazine) | all 6 | — |
| AF2011-A1 | magazine 8 | — | all 5 | all 5 | all 5 | all 5 | 2/6 (no such magazine) | all 6 | — |
| MP-412 REX | cylinder 6 | — | all 5 | 4/5 (cylinder gap) | all 5 | — no rail | 1/6 (no magazine) | all 6 | — |
| Mateba 6 Unica | cylinder 6 | — | all 5 | 4/5 (cylinder gap) | all 5 | — no rail | 1/6 (no magazine) | all 6 | — |
| 1858 New Army | cylinder 6 | — | all 5 | 4/5 (cylinder gap) | all 5 | — no rail | 1/6 (no magazine) | all 6 | — |
| Redhawk 44 | cylinder 6 | — | all 5 | 4/5 (cylinder gap) | all 5 | — no rail | 1/6 (no magazine) | all 6 | — |
| Taurus Judge | cylinder 5 | — | all 5 | 4/5 (cylinder gap) | all 5 | — no rail | 1/6 (no magazine) | all 6 | — |
| Thunder 50 | break action 1 | — | all 5 | all 5 | all 5 | — no rail | — no magazine | all 6 | — |
| SASS 308 | break action 1 | — | all 5 | all 5 | all 5 | — no rail | — no magazine | all 6 | — |
| MTs-569 | cylinder 5 | — | all 5 | 4/5 (cylinder gap) | all 5 | — no rail | 1/6 (no magazine) | all 6 | — |
