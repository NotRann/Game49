# ARENA FPS: soldiers, scenes and places behind the menus (v4.52)
Only pictures. Nothing here is asked by a match, no weapon number is touched.

| File | What it does |
|---|---|
| `arsenal/arena_lobby.js` | the screens: home with playlists, waiting room, private match, soldier behind the pages of the old menu |
| `arsenal/src/arena/lobby_scenes.js` | poses, cast, cameras: numbers only. `ROLL`: which scene a screen shows next |
| `arsenal/src/arena/lobby_places.js` | eight places with light, fog and weather, and which arena looks like which |
| `arsenal/src/arena/lobby_hands.js` | the hands and arms of the menu soldier |
| `arsenal/src/arena/lobby.js` | builds and draws it |

## Hands
**Why it looked wrong:** the figure of a match has a closed fist modelled on each forearm. It cannot turn at the wrist or open, and the arm was only pointed at the weapon, with no elbow of its own. Good enough at twenty metres, not at two.
**Now, in the menus only:** the fists (and the elbow pads, which stand off a sharply bent arm) are left out of the drawn figure. He gets the hands of the first person view (`src/hands.js`): the place on each weapon follows the same rules as there, and each finger is closed on the real triangles of that weapon with its parts. Index finger along the frame, off the trigger. The support hand goes to the pump, the front grip, or the middle of the handguard, and slides back when a pose cannot reach. Shoulder, elbow and wrist are solved for every picture, each elbow with a side of its own.
**Checked:** 543 weapons in 987 pictures: both wrists within 4 mm of their hands. `frontend/tests/arena_lobby_test.py` keeps sixteen of them.
**Limits:** on a phone the men of the back row keep their fists. The side plate of the vest stands a little off the body (part of the old model). Emulated browser only; no real phone was tried.
