# Realism Mode — Feature Parity Matrix (legacy Canvas runtime vs Phaser runtime)

Legend: **DONE** implemented+tested · **PART** partial · **NONE** not implemented · tests are automated headless Chromium unless stated.
The Phaser runtime currently covers the **perk configuration screen and integration layer only**. The match simulation has NOT been migrated, so production still runs the legacy runtime (by design, per Phase 13 order).

| # | Feature | Legacy behaviour | Phaser status | Test | Remaining |
|---|---|---|---|---|---|
| 1 | Parent launch (iframe) | `rlmLaunch` iframe + `ready/start` | PART — `ParentBridge` implements full contract | not run end-to-end with parent | wire `realism/index.html` as launch target, test with parent |
| 2 | postMessage contract | ready/start/kit/end/loadout/exit/rlmDev | DONE (code) | code only; embedded round trip untested | test with real parent |
| 3 | Operator selection | brx.js | NONE (unchanged, lives in parent) | — | restyle |
| 4 | Loadout / Gunsmith / attachments | opx.js | NONE (unchanged, parent) | — | restyle, not in scope of Phaser iframe |
| 5 | Perk selection 3 slots + timed unlock labels | `drawPerks` | DONE (PerkScene) | headless d/l/p, save restore, corrupt save | in-match unlock timing not yet in Phaser |
| 6 | Perk insignias | diamond icons | DONE (both runtimes) | see insignia report | — |
| 7 | Player movement / aim | `move`, `aimTouch` | NONE | — | port |
| 8 | Weapons/fire/reload/recoil/attachments | `fire/startReload/attFx` | NONE | — | port, seed-compare |
| 9 | Damage/zones/bleed/death/respawn | `hurt/kill` | NONE | — | port |
| 10 | Grenades/tactical/field/meds/killstreaks | `LE/TA/FU/MEDS/KS` | NONE | — | port |
| 11 | AI | `ai/aiWeapon/navStep` | NONE | — | port |
| 12 | Maps/cover/destruction/nav | `MAPS,cover,navBuild` | NONE | — | port |
| 13 | Modes (8) + zone/events | `modeInit…evTick` | NONE | — | port |
| 14 | HUD/minimap/feed/wheel | DOM HUD | NONE | — | rebuild |
| 15 | Mobile controls | touch sticks/buttons, `rlm_hud` | NONE (config sets 4 active pointers) | — | build |
| 16 | Audio | WebAudio synthesis | NONE | — | port |
| 17 | Save (`rlmPerks`,`rlm_hud`,`rlm_kb`,`g49ops`) | direct localStorage | PART — `SaveAdapter` reads/writes `rlmPerks`, reads hud/kb | existing + corrupt save tested | op/xp keys remain owned by opx.js |
| 18 | Results/XP | `end` -> `OPS.reward` | NONE in Phaser | — | port ResultsScene |
| 19 | Multiplayer | none in legacy | N/A | — | — |
