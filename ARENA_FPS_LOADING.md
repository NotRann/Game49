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

## Loading time (v2.0)
Universe: PCM_REALISM_ARENA.

**What took the time.** 44 script files were asked for one after another, each only once the one before had arrived. Opening a match was cut into more than 100 slices with a pause after each, about 6 s of doing nothing in all. The graphics card's programs were linked one by one. The scene with the soldier was built before the menu could be used. The first pictures were drawn twice, and a finished screen was held for up to 2.6 s. The guns of all computer players for all their lives were built before the start.

**What is done now.**
- `PCM.arenaWarm()` (frontend/pcm_launcher.js) asks for all files at once. It runs when the button is pressed, and in idle time for people who have played before; not with data saving or a 2g line. The click answers at once with a count of files that is real.
- The menu comes first, the soldier behind it when there is time.
- Opening works in bites of up to 45 ms. Programs are compiled together and asked whether they are ready (`KHR_parallel_shader_compile`) in place of waiting for each.
- Only guns in hands are built before the start, the others while the screen is up, during the arrival and the countdown. Whatever is needed earlier is built at that moment, as before.
- `sw.js` keeps the last three numbers of a file, not every version ever seen.
- Fixed on the way: after leaving ARENA FPS and coming back, PLAY could do nothing, because the sound mixer reached for a closed sound device.

**Measured** with `frontend/tests/arena_loadtime_test.py` and a timing script, seconds, headless Chromium on 2 processor cores with a software renderer. A real computer with a graphics card is faster on both sides; compare the columns, not the numbers with your own.

| Case | Click to menu, before → now | Play to first playable picture, before → now |
|---|---|---|
| BOXYARD, High, local, first time | 8.2–9.2 → 1.0 | 17.5 → 13.6 |
| BOXYARD, High, local, again | 4.6–5.2 → 0.6 | 17.3 → 11.7 |
| BOXYARD, Low, 60 ms / 30 Mbit, first | 13.1 → 4.2 | 13.8 → 9.5 |
| BOXYARD, Low, 60 ms / 30 Mbit, again | · | 11.4 → 8.4 |
| BOXYARD, Low, 150 ms / 10 Mbit, first | 22.6 → 11.2 | 14.6 → 10.3 |
| BOCAGE, High, 60 ms / 30 Mbit, first | 13.7 → 4.8 | 26.4 → 19.7 |
| BOCAGE, High, 60 ms / 30 Mbit, again | 5.2 → 0.5 | 21.2 → 18.3 |
| BLACKSITE, Low, 60 ms / 30 Mbit, first | 13.2 → 4.3 | 17.8 → 14.1 |
| BLACKSITE, Low, 60 ms / 30 Mbit, again | 4.5 → 0.6 | 12.1 → 9.5 |

Seven matches opened and left one after another: memory and number of canvases stay level. The local server sends files without compression, GitHub Pages compresses them. Not measured: real phones, Safari, Firefox, a real graphics card.
