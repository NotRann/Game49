# Arena FPS · coming by lift (v3.98)

Universe: PCM_REALISM_ARENA. Maps: Rooftops, Lab 49, Ward 49, Bunker. All other maps come as before.

## Parts
- `arena/lifts.js`: where each lift is and how big. Two on every map, one for each side, in the outer wall behind a starting place. The shaft lies outside the arena. For play the doors are wall: solid, not a way for computer players, no change to paths.
- `arena/lift_models.js`: the four cars, their light, words and doors, and the doors seen from the arena, which are there all the time.
- `arena/lift.js`: one sequence for all four, always through the player's own eyes, about 16 seconds, can be skipped at any moment.
- `insert.js` chooses it where there is a lift; `arena_show.js` makes the sounds, different on each map.

## The sequence
They stand round a bag · the leader kneels, opens it · each is thrown his own weapon and catches it, the player second · the leader takes his · all look over their weapon · the car stops · the doors open · the leader goes first, the rest one after the other to the places the match has given them · the doors close.

Weapons are those of the match, the player's with its parts. In the bag they wear one dark surface; camouflage is seen from the moment he holds it. Rounds are not touched.

## The four
| Map | Car | Light | Opens onto |
|---|---|---|---|
| Rooftops | brushed panels, three light strips, floors 31 to R | bright, neutral | the west edge of the roof between two buildings, from a lift tower built for it |
| Lab 49 | white panels, ventilation, yellow line, clearance signs, −4 to 2 | cold, red signal lamp | the upper walkway round the hall |
| Ward 49 | bed lift: worn green panels, bumper rails, one lamp that flickers, an open ceiling panel, 4 to G | greenish, amber emergency lamp | the long corridor of the ward |
| Bunker | freight lift: concrete behind a steel cage, striped door frame, blast doors, G to S7 | dim amber, turning red beacon, the floor shakes | the west passage of the bunker |

## Checks
`frontend/tests/arena_lift_test.py`, every map by itself: all inside at the start, empty hands, one weapon at a time, none twice and none lost, all make ready, nobody out before the doors open, leader first, nobody through anybody, everybody on his place with the same weapon and rounds, doors solid afterwards, match runs, skipped at six moments. Also 2 to 10 people, three modes, night.

## Limits
- The match is against computer players on one machine: there is nobody to wait for and nobody who could disconnect.
- Pistols and heavy weapons are thrown like the others.
- Nobody has listened to the sounds. Seen in pictures only, with a software renderer.
