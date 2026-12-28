# ARENA FPS — NEXUS (future era): audit, plan and report

State on 29 December 2026: **all five stages are built (v4.28 and v4.29).** What is missing or not tested stands at the end of this file. The owner's specification has twelve phases; this file says what exists, what is reused and in which order it is built.

## Audit

| Asked about | What is there | For NEXUS |
|---|---|---|
| Rendering | Three.js WebGL, `arsenal/src/viewer.js`, `src/arena/view.js`, `src/gfx/*`; built into one file | reused |
| HUD | `arsenal/arena_hud.js` (panels, minimap, rewards), `arena_feedback.js`, `arena_nav.js` (compass, large map), `arena_threat.js`; HTML over the picture | extended by an era look and one state machine |
| Rewards | 40, rules in `src/arena/streaks.js` and `streaks2.js`; cost, limits and use are decided in `M.skCan` and `M.skUse` | rules reused |
| Choosing a place | `M.skMark` (where he looks) and `M.skSpot` (a point on a map) exist. `ops.js`, `ops_view.js` and `ops_models.js` already put a device into the hands for every reward (tablet, designator, radio, controller and more) with its own picture, times and way out (corrected on reading; the first version of this file said there was none). There are **no** multiple targets | extended: headset, visor and Tactical Command Vision |
| Steered machines | `arsenal/arena_remote.js`: seven machines, each with its own picture | restyled as Remote Control Vision |
| Hands and guns | hands and arms with their own animation, left hand holds a device while the right one works it | NEXUS uses the hand gesture without a device |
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
2. **Command.** Headset and visor (first a wrist device, replaced in v4.31), Tactical Command Vision, the four kinds of call (quick, one target, several targets, steered). Each reward names its kind. Death, damage and a wrong target always lead back to Combat Vision.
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

**Stage 2, command (v4.29).** Every reward says what kind of call it is (`callOf` in `ops.js`): quick, one target, several targets, direct control. *(Replaced in v4.31, see Stage 6.)* On NEXUS maps the wrist device replaced tablet, radio, controller, switch and designator (`nxt`, `nxs`, `nxd` in `ops_models.js`); steps, times, checks and ways out are those of `ops.js`, quick calls are shorter. The picture on the wrist (`ops_view.js`) is shown large as Tactical Command Vision; a finger on it chooses the place on a phone. Closed ground under a roof is drawn dark, by asking the rules. Several targets: up to three marks, never two on one spot, aim takes the last one back, nothing is sent before all are confirmed, and `M.skUse` looks at every place again.

**Stage 3, machines (v4.29).** Machines are steered with the same visor over the picture. New shapes for UAV, Counter-UAV, Advanced UAV, High Watch, attack and escort aircraft, gunship, strike aircraft, missile, sentry, four drones, Mule, Hammerhead and package (`nx_models.js`); sizes, weak points and behaviour are the old ones. Two rewards of this era only: GRID SCAN (5 eliminations, quick) and TRIAD LANCE (7 eliminations, three targets). They are refused everywhere else, and shown for choosing on NEXUS maps only.

**Stage 4, soldiers and arrival (v4.29).** Armour over the ordinary figure in three fits (`armor.js`), three draw calls a soldier, strips in the colour of the side. No names, persons or abilities; hit areas are decided in `sim.js` and did not change. The squad comes by transit platform (`lifts.js`, `lift_models.js`, sequence of `lift.js`): it waits inside, takes its weapons, the doors open, all walk to their places.

**Stage 5, presentation (v4.29).** Loading file, title, ending and results in the look of the era (`data-es`). Containment failure as an event of the base: amber lamps, a little of it in the light, two low notes. It changes no number of the match (tested).

**Stage 6, headset and visor (v4.31).** The wrist device is gone: model, grips, screens and words. Nothing is taken out any more to call or to steer.

| what the reward needs | how it is called | rewards |
|---|---|---|
| nothing but the call | a hand to the ear cup of the helmet, a short burst of radio, the answer. The other hand keeps the gun | UAV, Counter-UAV, Advanced UAV, High Watch, attack and escort aircraft, GRID SCAN, Hounds, Hammerhead, heavy armour, Blackout, Last Word |
| a place | visor: the place that is looked at. Both hands stay on the gun | mortar, airstrike, carpet, silent, Scatter Strike, gun run, care package, airdrop, lifter |
| three places | visor, three marks in order, then confirmation | TRIAD LANCE |
| a hand on the machine | headset, then the machine's camera in the visor | gunship, door gun, cruise missile (its place is chosen in the visor first), Mule, Scout, charge cart, bomb drone once they are out |
| something physical | set down or let go from the hand, as before: these are the machines and boxes themselves, not controllers | sentry, cover, trophy and other boxes, small drones |

- `ops.js`: `NXDEV` says `head` or `visor`. For a place, `gaze` takes the surface the eye meets and asks **the same rule as the map** (`M.skSpot`); `M.skUse` checks everything again. Costs, limits, waiting times and strikes did not change.
- A place that cannot be seen from here is still possible: the reload key (or the button on a phone) shows the ground from above in the visor, the same picture as before.
- `visor_view.js`: a scan goes out from the eye and leaves up to 2400 points (900 on touch) on real surfaces, one draw call. Pale: surface. Green: may be chosen. Red: roof or out of reach. The rays know nothing about people. Marks stand in the world with ring, pole and number, faint behind walls.
- Contacts are drawn at the place where the side last knew them, from the same reports the old map showed. The scan finds nobody.
- The field of view does not change.
- Sounds: `nx.click`, `nx.tx`, `nx.ack`, `nx.visor`, `nx.sweep`, `nx.mark`, `nx.auth`, `nx.no`, `nx.link`, `nx.cut`, `nx.close`. All made in code.

## Report

**New files:** `arsenal/nexus_hud.js`, `arsenal/src/arena/maps20.js`, `arsenal/src/arena/nx_models.js`, `arsenal/src/arena/armor.js`, `frontend/tests/arena_nexus_test.py`, two pictures of the map.

**Extended:** `arena.js`, `arena_hud.js`, `arena_load.js`, `announcer.js`, `ops.js`, `ops_models.js`, `ops_view.js`, `remote.js`, `play.js`, `streaks.js`, `streaks2.js`, `streak_view.js`, `threats.js`, `events.js`, `events_view.js`, `lifts.js`, `lift.js`, `lift_models.js`, `props_view.js`, `view.js`, `outworld.js`, `look.js`, `decals.js`, `operator.js`, `rlm_ops.js`, `rlm_brief.js`, `lang/en.js`.

**Not done, or done smaller than asked:**

- The announcer has no recorded lines for GRID SCAN, TRIAD LANCE and the containment alarm. They are written on the screen; the voice pack needs its speech model, which is not available here.
- No online play exists, so synchronisation, late joining and disconnects cannot be built or tested. All decisions go through `sim.js`.
- One map of the era. The door gunner keeps the old helicopter with new colours.
- No door lockdown during the alarm: it would change ways, and that was not approved.
- The future setting (OP-349, 2061) is a proposal until the owner agrees.
- Tested in an emulated browser with a software renderer only. **Not on a real phone and not on a graphics card**, so there is no frame rate here.

**Drawing cost** (method as in `ARENA_FPS_PERFORMANCE_REPORT.md`, same run):

| Map | Medium: draws, middle / most | triangles | High: draws, middle / most | triangles |
|---|---|---|---|---|
| site09 | 214 / 252 | 309 k | 308 / 404 | 533 k |
| archive | 201 / 234 | 371 k | 262 / 322 | 576 k |
| blacksite | 272 / 283 | 314 k | 354 / 409 | 483 k |

BLACKSITE 09 needs about 60 draw calls more than its neighbours, mostly armour and the platform doors; it is near Times Square, which is the heaviest so far. Rules cost 0.058 ms a step (site09 0.088).

Untouched throughout: weapons, Gunsmith, movement, damage, match rules, every other map.
