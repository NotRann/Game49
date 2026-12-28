# Loading screen of ARENA FPS (v4.24)

| Part | File |
|---|---|
| What it looks like and says | `arsenal/arena_load.js` (loads nothing itself) |
| Opening a match in pieces | `openArenaSteps` (viewer.js), `arenaSteps` (play.js), `beginSteps` and `start` (arsenal/arena.js) |
| What a map really has | `arenaPlan(key).traits` (play.js), read from the finished map |
| Place, hour, operation, situation | `js/rlm_ops.js`, `js/rlm_brief.js` |
| Picture | `img/map/arena/<key>.jpg` and `_night.jpg`; missing: the plan of the map |

**Progress.** Five steps that are really done one after the other: graphics and light, map, weapons and soldiers, handing over to the graphics card, first picture. A finished step is full. Inside a step the engine cannot tell how far it is, so the running one only shows that something is happening. There is no percentage. "Ready" appears after the first picture has been drawn. `PCM.arenafps._load()` gives the milliseconds of each step of the last match.

**Going in.** At the earliest 2.6 s after the screen opened, at once with a tap, Space or Enter when it is ready, or whenever the player says so after "Stay and read the file".

**Warnings and tips** have a condition each and are left out where it is not true. Tips change every 6.5 s and name the key that is really set.

**Errors.** When the match cannot be opened the menu says so and names the step.

**Network.** There is none in the game. `NET` holds the words for later and `net(state)` shows one; nothing calls it.

**Sound.** Quiet, through the ordinary effects of the game with their volume, and a switch of its own in the settings.

Checks: `python3 frontend/tests/arena_load_test.py`: all maps by day and night on seven sizes of screen, English, three real matches, reading on, leaving half way, slow and missing picture, no WebGL.

Limits: tested in emulated Chromium only, not on a real phone. While one step runs the page answers no taps; only the moving bar and the slow picture go on. "Clearance", "field file" and the black bars are decoration.
