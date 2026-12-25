# Arenas of ARENA FPS (PCM_REALISM_ARENA)

Data: `arsenal/src/arena/maps.js`, `maps2.js`. World and match: `sim.js`. Doors, glass, light props: `pieces.js` (rules), `pieces_view.js` (picture). Markings, skyline, landmarks: `deco.js`. Loading screen and introduction: `arsenal/arena_show.js`.

| Size | Arenas | Largest teams |
|---|---|---|
| Small | Boxyard, Bunker, Lab 49, Neon Street, Ward 49, **Container Chaos**, **Killhouse**, **Test Site 09** | 6 v 6 |
| Medium | Rooftops, Sand Temple, Snowgate, Canyon, Orbit, **Black Tideline**, **Iron District**, **Dustline** | 10 v 10 |
| Large | **Breakwater**, **Dead City**, **Cold Front** | 10 v 10 |

Bold: new in v3.55. All are PCM's own layouts and are drawn by the game's code; no outside assets.

## Loading pictures
`img/map/arena/<key>.jpg`, 16:9 (1280×720 or larger). Today they are renders of the arena itself (`python3 arsenal/tools/arena_art.py`). To use other art: replace the file and raise `ART` in `arena_show.js` by one. A missing file falls back to the plan of the map.

## Pieces that change
A map calls `k.piece({ k: 'door' | 'glass' | 'prop', x, z, w, d, h, y, m, hp, hinge })`. Doors open and close with the use key, do not shut on anybody, can be shot or blown through; bots open them. A pane breaks on the first bullet, which flies on. Everything stands again in the next match, and in every round of Search & Destroy. So far only the three new small arenas have pieces.

## Night (v3.57)
Every arena can be played by day or by night (`night.js`, `night_view.js`). Same walls, places and routes. Out of doors moon and stars, in buildings the power is off. Bots make somebody out at 24 m in the dark (33 running, 16 crouched), and as by day under a lamp, with a lamp on the gun, or for a second after a shot. Lamps can be shot out and burn again in the next match or round. Pictures: `<key>_night.jpg`.

## Checks
`node arsenal/tools/arena_night_check.mjs` ·
`node arsenal/tools/arena_maps_check.mjs [key]` · `node arsenal/tools/arena_big_check.mjs` · `python3 frontend/tests/arena_show_test.py`. They cover data, rules and page behaviour. They do not say how a map feels, looks on a real screen, or runs on a real phone.
