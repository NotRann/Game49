# Arena FPS: objective modes and the maps made for them

Written 1 January 2027 (v2.47). Everything here is in the game; what is missing stands at the end.

## Modes (`arsenal/src/arena/assault.js`)

| Key | Mode | Won by |
|---|---|---|
| `cp` | Control Point | all five places in a row, or the most of them after ten minutes |
| `pay` | Payload | attackers: the load reaches its end. Defenders: time |
| `ad` | Attack / Defend | attackers: one objective after the other in time |
| `brk` | Breakthrough | attackers: hold every place of a sector together, before their people run out |
| `ops` | Operation | a fixed chain of different stages (Fallen Sky) |

One set of rules, no classes and no operators. A map describes its stages as data (`op: { ad: [stage, …] }`), the kinds of stage are `zones relay hold cart kills koth wait`. Nothing in a mode is decided by chance: events begin with a stage.
A battle through several worlds opens one world at a time. The next one is a new match that is handed what everybody has done (`pack()`); a scene is shown while it is built.

Control Point is also played on older maps of 2,200 m² and more; the five places are derived from the map's own.

## Maps and measured size

Size is the ground of all worlds of a battle. Extra large begins above 12,672 m², which was the largest map before.

| Map | Year | Size | Ground | Modes |
|---|---|---|---|---|
| Iron Village | WWII | L | 7,650 m² | cp, ad |
| The Last Train | WWII | XL | 32,112 m² in three worlds | brk |
| Sandstorm | WWII | L | 10,080 m² | brk, ad |
| White Summit | WWII | L | 9,576 m² | brk, ad |
| Steelworks | WWII | L | 9,576 m² | cp, pay |
| Broken District | Modern | M | 5,040 m² | cp |
| Dead Freight | Modern | L | 10,584 m² | pay |
| High Ground | Modern | L | 9,828 m² | brk, ad |
| Crosswind | Modern | L | 11,340 m² | cp, ad |
| The Reserve | Modern | L | 10,530 m² | ad |
| Fallen Sky | Modern | XL | 29,142 m² in two worlds | ops |
| Neon Divide | NEXUS | M | 5,040 m² | cp |
| Skyfall | NEXUS | XL | 16,686 m² in two worlds | pay |
| Cold Protocol | NEXUS | L | 9,234 m² | ad |
| Sunstrike | NEXUS | L | 10,080 m² | cp |
| Black Tide | NEXUS | L | 10,701 m² | pay, ad |
| Dead End | 2027 | M | 4,680 m² (7,600 m² with its floors) | tdm, cp, ad |
| Skyline | 2027 | L | 7,425 m² (13,300 m² with its floors) | tdm, cp, ad |

Fallen Sky begins in GRAVESIDE without gravity. `fallen_orbit.js` reads that map, closes its eastern airlock and adds the ejection port behind it; GRAVESIDE itself is not changed.

## How heavy they are

`tools/perf/arena_maps.py`, 1 January 2027: one page opens the maps one after the other, 16 bodies, picture quality "mid", 960 × 540, software renderer on a small server. The numbers compare maps with each other. They are not the speed of a phone or of a graphics card.

| Map | Open | Step of the match | Picture | Draw calls | Triangles | Geometries | Left after closing |
|---|---|---|---|---|---|---|---|
| Yard (small, old) | 5.7 s | 0.18 ms | 295 ms | 204 | 280k | 169 | 0 |
| Glitch (large, old) | 4.8 s | 0.26 ms | 284 ms | 207 | 330k | 134 | 0 |
| Piccadilly (large, old) | 5.6 s | 0.26 ms | 416 ms | 207 | 304k | 203 | 0 |
| Sandstorm (L) | 5.1 s | 0.21 ms | 236 ms | 200 | 272k | 181 | 0 |
| The Reserve (L) | 4.9 s | 0.24 ms | 348 ms | 202 | 334k | 198 | 0 |
| Black Tide (L) | 5.9 s | 0.23 ms | 301 ms | 272 | 284k | 166 | 0 |
| Sunstrike (L) | 4.6 s | 0.25 ms | 237 ms | 255 | 276k | 159 | 0 |
| Crosswind (L) | 4.8 s | 0.23 ms | 258 ms | 210 | 322k | 199 | 0 |
| Last Train: train / wreck / dustlands (XL) | 4.8 / 4.8 / 4.6 s | 0.28 / 0.18 / 0.16 ms | 463 / 258 / 255 ms | 192 / 258 / 203 | 249k / 365k / 286k | 135 / 198 / 171 | 0 |
| Fallen Sky: orbit / ground (XL) | 5.7 / 5.3 s | 0.33 / 0.18 ms | 403 / 328 ms | 615 / 289 | 584k / 395k | 147 / 254 | 0 |
| Skyfall: complex / ship (XL) | 4.7 / 4.5 s | 0.18 / 0.19 ms | 302 / 343 ms | 308 / 270 | 327k / 323k | 182 / 161 | 0 |

An extra large battle costs about as much as a large map, because one world is open at a time. The orbit of Fallen Sky is the heaviest: twice the draw calls of the others.

## Checks

* `node arsenal/tools/arena_op_check.mjs [map]`: every start is free and on the net of ways, every goal can be reached from every start, the way of the load is clear, the goals have room, the worlds exist. Prints the measured ground.
* `node arsenal/tools/arena_op_sim.mjs <mode> <map|all> [matches] [bots]`: whole matches by computer players through the real match code; who wins, how far the attackers get, milliseconds a step.
* `frontend/tests/arena_assault_test.py`: the same in the page: menu, side, goal line, apparatus, the way from world to world, report, phone.

## Online (v2.48)

Private rooms choose between team deathmatch and the five modes, up to 4 against 4. A public search is still team deathmatch only.
The server runs the same rules. Ten times a second, and at once when a stage begins or ends, it sends how the objective stands (`as.state()`, `net_host.js`). The load is drawn a little ahead on each device, because the player's own body is ahead too.
When a stage lies in another world the server builds it, hands over what everybody has done and sends `world`. The clock waits until everybody has loaded it, at most 50 seconds. Whoever was away comes back into the right world and stage.
Weightless movement (Fallen Sky) sends the roll of the body as well. In a station online no window breaks.

Tested:
* `node online/dev/net_assault_test.mjs`: eight simulated people with lines of 40 to 170 ms play whole matches through the real room, the real device code and the real rules. Every screen shows the objective as the server has it, no stage begins twice, cut lines come back.
* `frontend/tests/online_assault_test.py`: three browsers on one server, one over a slow line, Skyfall from the launch complex into the ship, one page loaded anew in the middle.

Not tested: real telephones, a mobile network, eight browsers at once.

## A fault that was found on the way

The net of ways let computer players drop through a closed floor into any cellar below. They went to the floor above a goal and stood there. A drop now ends where somebody would really land (`sim.js`, `Nav`). This helps every map with a cellar.

## Not there yet

* No test on a real telephone.
* No events of the maps (weather, alarms, floods) in online matches, in any mode.

## Stairs with real steps (`stairs.js`, v2.50)

Only the maps of `maps31.js` and later use them; stairs of older maps are unchanged. Each step is a solid 16.5 cm high and 30 cm deep, the same in the picture and in the rules. Two flights of ten steps and a landing make one storey (3.3 m) on 3 × 6 m. Kinds: `apt` (flats), `shop` (arcades), `exit` (fire stairs), `svc` (steel). No slope is used as a stair.
`node arsenal/tools/arena_steps_check.mjs` walks every kind in every direction up and down, as a player and on the way the computer players find: 632 checks.
Houses are laid out with `hk_kit.js`; what hangs on them and stands in them is drawn by `props_hk.js`. Furniture is drawn only within about 21 m (`cells`).

## Lifts that work (`cabs.js`, v2.51)

Six on SKYLINE: pairs A and D serve five floors, B and C leave out the first floor and go up to the roof. Every floor they serve can also be reached by stairs. Computer players do not use them.
A lift is a state machine (`idle, closing, move, opening`) run by the match that counts: alone by the page, online by the server. Its place follows from the time it left, so guests work out the same place from eight small numbers, sent only when something changes. An idle lift stands open, doors open again when somebody is in the way, and a lift whose power is cut finishes its way and opens, so nobody is locked in. Power is cut or restored by holding "use" at a grey cabinet; it comes back after 30 s.
Seen: `cabs_view.js`. Tests: `arsenal/tools/arena_cabs_check.mjs` (842 checks), `online/dev/net_cabs_test.mjs` (the real room, four devices at 40 to 170 ms: lift never more than 0.2 m from the server's, riding, pressing together, cut power, a cut line), `frontend/tests/arena_cabs_test.py` (the page, a phone).

## EXECUTIVE (v2.52)

Small. All the original modes (Team Deathmatch, Free-for-All, Hardpoint, Domination, Kill Confirmed, Gun Game, Search & Destroy, Combat Training) and a three-point Control Point; no Payload, Attack / Defend, Breakthrough or Operation. In Search & Destroy nobody rides: when one side has half of the rounds it needs, the next round begins in the second aircraft. In Combat Training nothing happens to the aircraft. Aboard MERIDIAN ONE, an invented aircraft of state; its rooms are invented too and copy no real aircraft or its protection.

Half-way through the match (half of the score or half of the time; in Control Point after 100 s) the aircraft is lost:

| phase | length | what happens |
|---|---|---|
| alarm | 15 s | light, sound, a bar that counts down; the second aircraft comes alongside on the left |
| lines | 24 s | both left doors open; the button at the door rides the line, 4.4 s. One person at a time on each line, .75 s apart. Whoever is still aboard at the end is fetched |
| fall | | the first aircraft falls away, seen through the right windows. New starts, points and ways lie in the second aircraft |

One light only, whatever time is chosen (`dark: 1`): night outside, lamps in the cabin, conference room, office and lounge; the hold, the galley and the upper deck are dark, and everybody has night vision. The lamps of this map cannot be shot out. On the lowest picture setting the dark rooms differ less, because the light grid is off there.

Health, weapon, ammunition, equipment, side, score and the state of the points are kept. Team scores stand still while people are in two places. Nobody on a line can be hurt.

- Rules: `arsenal/src/arena/jet.js`. Map: `maps33.js`. Picture: `props_jet.js`, `jet_view.js`. Opening scene: `jet_in.js`. Page: `arsenal/arena_jet.js`.
- Both cabins exist for collision; the interior is drawn once and moved, so two full interiors are never drawn.
- Online the server decides the moments, who hangs on which line and where he lands. A late or returning player gets the phase, its start and the riders with the first state.

Checks: `arsenal/tools/arena_jet_check.mjs` (bots, whole matches), `online/dev/net_jet_test.mjs` (the real room, six devices, 40 to 170 ms, one cut off on the line), `frontend/tests/arena_jet_test.py` (the page on a phone screen), `tools/perf/jet_phases.py`.

Drawing in each phase (software renderer, 960×540, only to compare the phases):

| phase | calls | thousand triangles |
|---|---|---|
| before | 300 | 417 |
| alarm | 275 | 418 |
| lines open | 295 | 417 |
| on the line | 108 | 184 |
| falling | 133 | 204 |
| after | 138 | 214 |

Known limits: not tested on a real iPhone. Online matches begin without the opening scene. The second aircraft is the same interior, by design.
