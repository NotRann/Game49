# Hitches in a match (v4.46)
Universe: PCM_REALISM_ARENA.

Medians hide what a player feels, so single slow steps were hunted: 1,500 steps of 1/60 s with 9 bots, High, each slow one matched with a CPU profile. Same machine (2 cores, no graphics card; only the comparison means something), same random seed.

| Map | | p99 | slowest | steps over 16 ms |
|---|---|---|---|---|
| yard | v4.44 | 10.2 ms | 39.9 ms | 8 |
| yard | v4.46 | 8.6 ms | 19.1 ms | 1 |
| yule | v4.45 | 9.6 ms | 48.5 ms | at least 6 |
| yule | v4.46 | 8.0 ms | 15.8 ms | 0 |

## Causes and cures
- A weapon was assembled the moment a bot was first seen far away (simple shape), or dropped a magazine. All of it is now made while loading, one gun per slice (`play.js`). Gun Game prepares its whole ladder.
- A fallen bot lost his inventory, so the weapon in his hand was built again without its parts. Whoever is down keeps it.
- Each elimination forced the browser to lay out the page (`offsetWidth`) to restart a small movement. Two names of the same movement are used in turn.
- Compass: 24 outlined labels every frame while turning; now a strip written once, at most 60 times a second. Compass and minimap no longer choose a type on a canvas in the page, which made the browser work out all styles first.

Loading takes a little longer: three more pieces for each weapon the bots carry.

Not measured on a real graphics card or phone.
