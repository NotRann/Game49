# ARENA FPS — Audit

What existed on `main` (v3.21/3.22) before this mode was built, and what was reused.

| Part | State found | Decision |
|---|---|---|
| Phaser client (REALISM, Brawl) | 2D, top-down and side view | Not usable for first person. Untouched |
| First-person view of the firing range (`arsenal/src/range.js`) | Real 3D weapons, hands, arms, reloads, sights, recoil, cases, sound | Reused as it is through a small set of hooks (`o.arena`) |
| Gunsmith catalogue and builds (`js/gunsmith.js`, `opx_data.js`) | One catalogue, unlocks by weapon level | Reused, no second catalogue |
| Character movement in first person | Did not exist (the range stands still) | New: `arsenal/src/arena/sim.js` |
| 3D maps | Did not exist (all maps are 2D) | New: `arsenal/src/arena/maps.js` |
| Networking (`js/g49net.js`) | Rooms for the 2D games through Firebase; clients trust each other | Not enough for a fast shooter, see the multiplayer report |
| Progression (`opx.js`) | Operations level, weapon level, camouflage counters | Reused through `OPS.reward` |
