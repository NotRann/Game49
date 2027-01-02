# Arsenal audit

Made by `python3 arsenal/tools/arsenal_audit.py --doc`. Every entry was built as a 3D model and compared with every other: exact geometry, side view, name, identity, numbers. The full list is in [ARSENAL_INVENTORY.md](ARSENAL_INVENTORY.md).

| | |
|---|---|
| Entries before | 543 |
| Genuine duplicates | 27 |
| Entries after the merge | 516 |
| With the hundred new weapons ([ARSENAL_EXPANSION_100.md](ARSENAL_EXPANSION_100.md)) | 616 |
| Entries with the same id | 0 |
| Entries without a model, magazine or feed | 0 |

## Why there were duplicates

The first list was put together from eight games. A firearm that appeared in three of them stood here three times: one model, one mechanism, other numbers. 27 entries were like that. In `catalog.js` they were already marked as the same real firearm.

## Merged

Same model and same real firearm in every row. Numbers: damage, rounds a minute, magazine, reach, reload of the catalogue.

| Entry that went | Class | Old source | Numbers | Stays as | Numbers |
|---|---|---|---|---|---|
| `ar\|AN-94 (MWIII)` | Assault rifle | Modern Warfare III · 2023 | 26 / 681 / 30 / 33 / 2.1 | `ar\|AN-94 (MW19)` | 30 / 750 / 30 / 34 / 2.4 |
| `ar\|SIG MCX (MWII)` | Assault rifle | Modern Warfare II · 2022 | 32 / 650 / 30 / 35 / 2.2 | `ar\|SIG MCX (BO7)` | 29 / 750 / 30 / 34 / 2.1 |
| `ar\|SIG MCX (MW19)` | Assault rifle | Modern Warfare · 2019 | 28 / 765 / 30 / 33 / 2.1 | `ar\|SIG MCX (BO7)` | 29 / 750 / 30 / 34 / 2.1 |
| `ar\|FN SCAR-H` | Assault rifle | Modern Warfare · 2019 | 28 / 745 / 20 / 31 / 2.2 | `br\|FN SCAR-H` | 39 / 565 / 20 / 36 / 2.8 |
| `mk\|M14` | Marksman rifle | Black Ops Cold War · 2020 | 39 / 565 / 20 / 37 / 2.3 | `br\|M14` | 40 / 620 / 20 / 36 / 2.4 |
| `smg\|Bizon (BOCW)` | Submachine gun | Black Ops Cold War · 2020 | 27 / 810 / 64 / 17 / 1.8 | `smg\|Bizon (MWII)` | 28 / 765 / 64 / 17 / 1.8 |
| `smg\|Bizon (MW19)` | Submachine gun | Modern Warfare · 2019 | 28 / 880 / 64 / 18 / 2.1 | `smg\|Bizon (MWII)` | 28 / 765 / 64 / 17 / 1.8 |
| `smg\|Vector (MW19)` | Submachine gun | Modern Warfare · 2019 | 25 / 1090 / 25 / 12 / 2 | `smg\|Vector (MWII)` | 25 / 1090 / 25 / 13 / 2.1 |
| `smg\|IMI Uzi (MWIII)` | Submachine gun | Modern Warfare III · 2023 | 24 / 800 / 32 / 18 / 2.1 | `smg\|IMI Uzi (MW19)` | 25 / 765 / 32 / 18 / 1.9 |
| `smg\|HK MP5 (MWII)` | Submachine gun | Modern Warfare II · 2022 | 27 / 895 / 30 / 17 / 2 | `smg\|HK MP5A3` | 31 / 800 / 30 / 16 / 2 |
| `smg\|AKS-74U` | Submachine gun | Black Ops Cold War · 2020 | 25 / 805 / 30 / 18 / 2 | `ar\|AKS-74U` | 32 / 698 / 30 / 23 / 2.2 |
| `smg\|CZ EVO 3 (MW19)` | Submachine gun | Modern Warfare · 2019 | 28 / 930 / 30 / 17 / 2 | `smg\|CZ EVO 3 (MWIII)` | 26 / 885 / 30 / 18 / 1.9 |
| `smg\|CZ EVO 3` | Submachine gun | Black Ops 6 · 2024 | 29 / 779 / 30 / 16 / 1.9 | `smg\|CZ EVO 3 (MWIII)` | 26 / 885 / 30 / 18 / 1.9 |
| `smg\|HK MP7 (MW19)` | Submachine gun | Modern Warfare · 2019 | 25 / 950 / 40 / 15 / 1.9 | `smg\|HK MP7 (MWII)` | 24 / 915 / 40 / 18 / 2.1 |
| `smg\|FN P90 (MW19)` | Submachine gun | Modern Warfare · 2019 | 28 / 800 / 50 / 17 / 2 | `smg\|FN P90 (MWII)` | 27 / 900 / 50 / 17 / 2.1 |
| `lmg\|HK MG36 (MW19)` | Machine gun | Modern Warfare · 2019 | 29 / 710 / 100 / 44 / 5.2 | `lmg\|HK MG36 (MWIII)` | 31 / 710 / 100 / 38 / 5.2 |
| `mk\|KAC SR-25 (MWII)` | Marksman rifle | Modern Warfare II · 2022 | 56 / 370 / 20 / 47 / 2.6 | `mk\|KAC SR-25 (BO6)` | 50 / 310 / 20 / 43 / 2.3 |
| `sn\|AI AX50 (MWII)` | Sniper rifle | Modern Warfare II · 2022 | 105 / 45 / 5 / 82 / 3.7 | `sn\|AI AX50 (MWIII)` | 105 / 55 / 5 / 82 / 3.1 |
| `sn\|AI AX50 (MW19)` | Sniper rifle | Modern Warfare · 2019 | 125 / 42 / 5 / 92 / 3.5 | `sn\|AI AX50 (MWIII)` | 105 / 55 / 5 / 82 / 3.1 |
| `sn\|Dragunov (BO6)` | Sniper rifle | Black Ops 6 · 2024 | 110 / 45 / 10 / 82 / 3.2 | `sn\|Dragunov (MW19)` | 100 / 50 / 10 / 80 / 3.5 |
| `sg\|Citori 725 (MW19)` | Shotgun | Modern Warfare · 2019 | 200 / 160 / 2 / 11 / 2.3 | `sg\|Citori 725 (MWII)` | 195 / 170 / 2 / 11 / 2.2 |
| `sg\|SPAS-12 (MWIII)` | Shotgun | Modern Warfare III · 2023 | 155 / 130 / 8 / 9 / 2.6 | `sg\|SPAS-12 (BOCW)` | 140 / 155 / 8 / 8 / 2.8 |
| `hg\|Beretta 93R (MW19)` | Pistol, revolver | Modern Warfare · 2019 | 26 / 480 / 20 / 15 / 1.6 | `hg\|Beretta 93R (BOCW)` | 30 / 365 / 20 / 14 / 1.6 |
| `hg\|Makarov PM (BO6)` | Pistol, revolver | Black Ops 6 · 2024 | 26 / 380 / 8 / 14 / 1.4 | `hg\|Makarov PM (MW19)` | 29 / 355 / 8 / 13 / 1.4 |
| `hg\|Python (BOCW)` | Pistol, revolver | Black Ops Cold War · 2020 | 29 / 415 / 6 / 13 / 1.4 | `hg\|Python (MW19)` | 31 / 360 / 6 / 14 / 1.5 |
| `hg\|Deagle (MWII)` | Pistol, revolver | Modern Warfare II · 2022 | 26 / 380 / 7 / 14 / 1.4 | `hg\|Deagle (MW19)` | 68 / 190 / 7 / 22 / 1.8 |
| `hg\|Glock 21 (MW19)` | Pistol, revolver | Modern Warfare · 2019 | 29 / 345 / 13 / 14 / 1.6 | `hg\|Glock 21 (MWIII)` | 29 / 345 / 13 / 14 / 1.4 |

Four of these were one firearm in two classes (SCAR-H, M14, AKS-74U) or listed again as a sniper rifle (SVD). The class that fits the real use stays.

## What happens to a player's save

`arsenal_merge.js` moves it when the page loads: what is equipped, parts, finishes, classes, favourites. Kills, matches and wins of merged entries add up. Of two sets of parts the one of the weapon that stays is kept, and the other becomes a named build. The lowest unlock level of the group counts, so nobody loses a weapon. The save as it was stays once under `a49gunsBefore`. Old ids are understood by the match server too. Test: `node arsenal/tools/arsenal_merge_check.mjs`.

REALISM does not load that file. Its list is as it was, and everything that stays here exists there.

## Looked alike, but kept

| Pair | Alike from the side | Why both stay |
|---|---|---|
| `hg\|Glock 18` · `hg\|Glock 17` | 100.0 % | the 18 has a selector on the slide and fires automatically |
| `sg\|Remington 870` · `sg\|Winchester M12` | 98.0 % | two different real firearms of one family or layout, each with a model of its own |
| `sg\|Ithaca 37` · `sg\|Winchester M12` | 97.6 % | two different real firearms of one family or layout, each with a model of its own |
| `sg\|Remington 870` · `sg\|Ithaca 37` | 97.5 % | two different real firearms of one family or layout, each with a model of its own |
| `ar\|M4A1 Block III` · `ar\|C25` | 97.3 % | two different real firearms of one family or layout, each with a model of its own |
| `hg\|GS45` · `hg\|SIG Sauer P320` | 94.2 % | two different real firearms of one family or layout, each with a model of its own |
| `mk\|Remington 700` · `sn\|Remington 700` | – | short and long form, different barrel and role |
| `smg\|Steyr AUG A3` · `ar\|Steyr AUG A3` | – | the first is the 9 mm AUG Para; it was listed with the wrong cartridge |
| `smg\|IWI Uzi Pro` · `hg\|IWI Uzi Pro` | – | with and without stock, as sold |
| `sg\|Akita` · `sg\|Akita Akimbo` | – | one and a pair: two barrels fire, reloading is another movement |

## Corrected on the way

| Entry | Was | Is |
|---|---|---|
| `mk\|Dragunov` | third SVD, listed as bolt action | SVDS: short barrel, folding stock, self-loading |
| `smg\|Steyr AUG A3` | 5.56x45 | 9x19, shown as AUG Para |
| `sg\|Mossberg 590M`, `sg\|DP-12` | semi-automatic | pump action |
| `sg\|Saiga-12`, `sg\|Vepr-12` | pump action | semi-automatic |
| `hg\|Mauser C96` | C96 of 1896 with a magazine it never had | M712 of 1932, which has one |

Names of the other games in brackets are no longer shown where only one entry is left. The ids are unchanged.
