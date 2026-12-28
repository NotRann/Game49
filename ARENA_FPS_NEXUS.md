# ARENA FPS — NEXUS (future era): audit and plan

State on 28 December 2026: **stage 1 of 5 is built (v4.28); stages 2 to 5 are not.** The owner's specification has twelve phases; this file says what exists, what is reused and in which order it is built.

## Audit

| Asked about | What is there | For NEXUS |
|---|---|---|
| Rendering | Three.js WebGL, `arsenal/src/viewer.js`, `src/arena/view.js`, `src/gfx/*`; built into one file | reused |
| HUD | `arsenal/arena_hud.js` (panels, minimap, rewards), `arena_feedback.js`, `arena_nav.js` (compass, large map), `arena_threat.js`; HTML over the picture | extended by an era look and one state machine |
| Rewards | 40, rules in `src/arena/streaks.js` and `streaks2.js`; cost, limits and use are decided in `M.skCan` and `M.skUse` | rules reused |
| Choosing a place | `M.skMark` (where he looks) and `M.skSpot` (a point on a map) exist. `ops.js`, `ops_view.js` and `ops_models.js` already put a device into the hands for every reward (tablet, designator, radio, controller and more) with its own picture, times and way out (corrected on reading; the first version of this file said there was none). There are **no** multiple targets | extended: a wrist device and Tactical Command Vision |
| Steered machines | `arsenal/arena_remote.js`: seven machines, each with its own picture | restyled as Remote Control Vision |
| Hands and guns | hands and arms with their own animation, left hand holds a device while the right one works it | the wrist device is one more device |
| Soldiers | one jointed figure (`view.js`). `suit.js` hangs a space suit on its joints without touching hit areas | the same way for armour and helmets |
| Insertion | `insert.js`: squads start together, nine ways, handover to the match | a transport of its own is new |
| Maps, operations | `maps*.js`, `js/rlm_ops.js`, `js/rlm_brief.js` | reused |
| Sound | made in code (`audio/*`, `announcer.js`) | reused, new tones |
| Eras | none. No map or setting knows an era | new: one field on a map |
| Multiplayer | **no online play and no server.** `sim.js` decides everything on one device | the calls go through `sim.js`; "server-side validation", late joining and synchronisation cannot be built or tested |

Costly parts to watch: the minimap (36 pictures a second), full-screen passes, soldiers (about 5 surfaces each).

## Story

**Established:** the five sides, their dates and operations (`REALISM_OPERATIONS.md`); operation OP-270 HOLLOW PROOF takes place at TEST SITE 09, a model village for weapon tests.

**New, a proposal of this file, not canon until the owner agrees:** decades later the site has been dug out and closed off as BLACKSITE 09, a military laboratory under the old village. NEXUS is the name of the joint programme that runs it. Old signs, the measuring mast and a wall with the names of old operations remain. What became of the five sides is left open.

## Order of work

1. **Profile and place.** `era: 'nexus'` on a map; BLACKSITE 09 built from the plan of TEST SITE 09; Combat Vision. A test that no other map gets anything of it.
2. **Command.** Wrist device, Tactical Command Vision, the four kinds of call (quick, one target, several targets, steered). Each reward names its kind. Death, damage and a wrong target always lead back to Combat Vision.
3. **Machines.** Remote Control Vision, future shapes for fitting rewards, a few rewards of this era only.
4. **Soldiers and arrival.** Armour and helmets hung on the joints, hit areas unchanged; a transport the squad rides in.
5. **Presentation.** Opening, alerts, end, sound, the containment alarm (picture and sound only), measurements, full regression, final report.

## Built

**Stage 1 (v4.28).**

- `era: 'nexus'` on a map is the only switch. `arsenal/nexus_hud.js` asks for it (`nexusOn`); without it the file draws nothing, and its styles hang on `data-era="nexus"`.
- State: `nexusState(M, me, op)` gives combat, command, remote or off. It is worked out from the match on every frame and stored nowhere, so nothing can leave it hanging.
- Combat Vision: round map, slim panels turned to the middle, squad list (up, hurt, down), distance to the surface under the sight while aiming, a short start-up, a jolt when hit, almost dark under EMP. No enemy is shown that the other screens would not show. Phones get flat panels and bars instead of names. Reduced motion turns the start-up and the jolt off.
- BLACKSITE 09 (`maps20.js`), 78 × 54 m, two floors, mirrored: excavation hall with the two old houses and the mast, systems laboratory, prototype testing, security, wings, access rooms. New props: strip light, console, hard case, mast, test arm.
- `lid` on a map: height of a roof that closes the whole place. Plans, small map and tablet leave it out, and a strike cannot be set on top of it. Also set on THE ARCHIVE, whose small map showed only its roof.
- Operation OP-349 GLASS VILLAGE, 9 March 2061 (a proposal, see Story).
- Test: `frontend/tests/arena_nexus_test.py`.

Untouched throughout: weapons, Gunsmith, movement, damage, match rules, every other map.
