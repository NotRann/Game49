# ARENA FPS — NEXUS (future era): audit and plan

State on 28 December 2026: **audit and plan only. Nothing of NEXUS is built yet.** The owner's specification has twelve phases; this file says what exists, what is reused and in which order it is built.

## Audit

| Asked about | What is there | For NEXUS |
|---|---|---|
| Rendering | Three.js WebGL, `arsenal/src/viewer.js`, `src/arena/view.js`, `src/gfx/*`; built into one file | reused |
| HUD | `arsenal/arena_hud.js` (panels, minimap, rewards), `arena_feedback.js`, `arena_nav.js` (compass, large map), `arena_threat.js`; HTML over the picture | extended by an era look and one state machine |
| Rewards | 40, rules in `src/arena/streaks.js` and `streaks2.js`; cost, limits and use are decided in `M.skCan` and `M.skUse` | rules reused |
| Choosing a place | `M.skMark` (where he looks) and `M.skSpot` (a point on a map) exist. There is **no** screen for it, no multiple targets and no hand movement for a call | new: Tactical Command Vision |
| Steered machines | `arsenal/arena_remote.js`: seven machines, each with its own picture | restyled as Remote Control Vision |
| Hands and guns | hands and arms with their own animation; the gun can be lowered (climbing, equipment) | a wrist device is new |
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

Untouched throughout: weapons, Gunsmith, movement, damage, match rules, every other map.
