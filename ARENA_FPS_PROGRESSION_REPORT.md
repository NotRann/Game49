# ARENA FPS — Progression

* A finished match calls `OPS.reward` once. Eliminations and headshots count half for experience, because matches are shorter than in REALISM.
* Weapon counters (camouflage challenges) receive the real number of eliminations per gun.
* Leaving a match early gives nothing. Parkour gives no experience, only a best time.
* Builds and camouflage come from the Gunsmith of the chosen fighter. The arena never writes to `g49gs`.
* Own statistics: matches, wins, eliminations, deaths, headshots, best times.
* There are no separate arena loadout presets; the last chosen primary and secondary are remembered.
