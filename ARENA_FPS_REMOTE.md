# ARENA FPS: devices for steered rewards (v3.72)

Universe: PCM_REALISM_ARENA. Damage, cost, times and limits of the rewards are the same as before.

## What was there
Seven of the 40 rewards are steered by the player: Scout Cart, Cart Charge, Mule, Bomb Kite, Gunship, Door Gunner, Cruise Missile. All of them cut straight to a camera with the same circle and one line of text. The others are called for, put down or let go.

## Which device for what
| Reward | Device | What the picture shows |
|---|---|---|
| Scout Cart | hand controller, two sticks | speed, how many are marked, range of the marks |
| Cart Charge | pistol grip with a wheel | charge, radius, nearest enemy it can see, speed |
| Mule | open vehicle console with stick | speed, range, gun |
| Bomb Kite | flying tray with monitor | height, bombs, release, where a bomb would land |
| Gunship | display between two handles | three guns with their loading, range, height |
| Door Gunner | two gun handles with a small monitor | heat of the barrel, range, height |
| Cruise Missile | guidance display with a stick: map first, then the missile | time to impact, range, height, speed, motor |
| Precision Airstrike | tablet (before: laser designator) | map, line that can be turned, warning when he or friends stand in it |
| Advanced UAV | ground station, stays open 4.5 s or until fire | where the drone flies, its scan, contacts and where they look, time left, state |
| UAV, Counter-UAV, High Watch, helicopters | radio, as before | |

## How it goes
Device comes up, screen starts, connection, the player leans in, then the picture and only then the steering (`remote.js`, `LINK`: 0.3 + 0.26 + 0.19 s; a device that is already in the hands only 0.19 s). At the end the picture closes, the same device goes away in 0.36 s; fire or aim gives the gun at once. The body stands in the arena all the time and can be hit; the picture says so and shows its health.

## How it ends
Let go, time over, shot down (SIGNAL LOST and static), own death, end of the match. An EMP takes picture and steering for as long as it lasts, only from the small electric machines. A Counter-UAV of the enemy makes the picture of the four radio machines worse; it does not touch gunship, door gunner and missile. The strength of the signal is worked out from distance, walls and jammer. It is shown only and never slows the steering.

## Phone
Fire, zoom, change of gun (Gunship) and up/down (Bomb Kite) stay where the player has put them. The way out is the button for picking things up, held for 0.42 s; a tap does nothing. It moves with the layout editor like before.

## Files
New: `arsenal/src/arena/remote.js`, `arsenal/arena_remote.js`, `frontend/tests/arena_remote_test.py`. Changed: ops.js, ops_models.js, ops_view.js, play.js, sim.js, range.js, viewer.js, arena.js, arena_hud.js, arena_touch.js, announcer.js, voice packs (5 new lines in 3 voices).

## Tests
`arena_remote_test.py`, 25 checks: all seven from key to gun, steering before the picture, zoom, body hit, death, shot down, time over, broken off, EMP, jammer, end of match, station, airstrike on a bad place, three touch sizes. Emulated Chromium with a software renderer.

## Limits
- Not tried on real phones or tablets, in Safari or Firefox, or by human players. Nobody has listened to the new sounds and voice lines.
- No online play, so nothing is synchronised. Computer players use the rewards without devices.
- The live picture fills the whole screen; it is not drawn on the glass of the device at the same time, because that would mean drawing the arena twice.
- The Cruise Missile cannot be let go once it flies, as before.
