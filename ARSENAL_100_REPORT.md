# Arsenal: final report (v2.59)

1. **Weapons before**: 543 entries.
2. **Duplicates found**: 27, each with the same model and the same real firearm as another entry. See [ARSENAL_AUDIT.md](ARSENAL_AUDIT.md).
3. **Merged**: all 27. Their kits still work on the entry that stayed.
4. **Kept**: 516. Real variants stayed (Glock 17 and 18, for example, have one outline and another mechanism).
5. **The list of 100**: [ARSENAL_EXPANSION_100.md](ARSENAL_EXPANSION_100.md): 30 of 1939 to 1945, 40 modern, 30 NEXUS.
6. **In the game**: 100 of 100, 616 entries altogether. Each has a model, sights, reload, inspection, recoil, sound and damage table, and all were fired, aimed and reloaded in the browser.
7. **Still open in looks and animation**
   - All models are made from code. There are no scanned or hand-painted textures.
   - The inspection of most new weapons is chosen from the shared set by feed and weight. Only some have a movement of their own.
   - Sounds are made from calibre and barrel, not recorded.
   - Some modern weapons have no aftermarket kit of their own yet. NEXUS and 1939–1945 weapons have none on purpose.
8. **Saves**: an old id in a loadout, build, camouflage or statistic leads to the entry that stayed, and progress is added up. Tested with saves from before.
9. **Speed**, v2.58 against v2.59, middle of seven runs on a test computer without a graphics card. Good for comparing, not what your PC shows.

   | | v2.58 | v2.59 |
   |---|---|---|
   | To the menu | 0.92 s | 0.94 s |
   | Loaded for the menu | 3.15 MB | 3.15 MB |
   | Loaded after that, in the background | 5.49 MB | 5.55 MB |
   | To the open arsenal | 3.03 s | 2.99 s |
   | Changing the weapon in the gunsmith | 100 ms | 92 ms |
   | Memory in the arsenal | 96 MB | 104 MB (99 and 92 MB in the run before) |

   The differences in time are within what one run differs from the next. A model is made only when its weapon is shown. Frames a second were not measured on a real device.
10. **Not solved**
    - Reload test: four older weapons still show a small fault (HK G11, IWI Uzi Pro, Akita Akimbo, Owen Gun).
    - `arena_water_test.py` stops in the PRESSURE map. It did the same before this work.
    - New weapons have not been tried on an iPhone or on the PC by me.
    - Balance comes from the rules for each class. Nobody has played these weapons for long.

Weapon by weapon for 1939 to 1945 (sights, feed, reload, interrupted reload): [WW2_WEAPON_AUDIT.md](WW2_WEAPON_AUDIT.md), 87 weapons.
