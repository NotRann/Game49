# PCM Performance Lab

Measures the real game on a real machine. Page: `https://notrann.github.io/Game49/lab/`, or from a local copy `python3 -m http.server 8000` and `http://localhost:8000/lab/`.

## Use

1. Close other programs. Laptop on mains power. Window in front, full screen (F11).
2. Choose the tests, the quality and the size of the picture. For a comparison keep everything the same, 1920 x 1080 if the screen has it.
3. **Start the tests**. All twelve take about ten minutes. Hands off the mouse.
4. **Save the report**, and send the file to Claude or put it into `docs/perf-reports/`.
5. After a change: once more, then **Compare two reports**, the older file first.

Two ways to measure: *As played* follows the screen, so 60 Hz gives 60 at most. *Without waiting for the screen* shows how much room there is. The second figure must never be given as the frame rate of the game.

Do each run two or three times. Differences under about 4 % are chance.

## What is measured, and how

| figure | from |
|---|---|
| FPS, frame time | the browser's clock for pictures. Average = pictures / time. 1 % low = mean of the slowest hundredth, as pictures a second |
| game code ms | time inside the game's own work for one picture (rules and drawing calls), on the processor |
| graphics card ms | `EXT_disjoint_timer_query_webgl2`. Chrome and Edge on a PC have it, Safari and most phones do not. Then it stays empty |
| draw calls, triangles | counted at the WebGL calls |
| objects, effects | counted once in the scene, before and after the test, never during it |
| steps of a picture | only in "Graphics card, step by step": one clock after the other on the card, median of each step. Always runs without waiting for the screen. "depth first" and "as before" change every 20 pictures |
| longest waits | the five longest times between two pictures, and when they came |
| memory | JavaScript heap, Chrome and Edge only |

Left empty because a web page cannot know it: GPU load, video memory, temperature, clock, processor load, system memory.

### These with another program

- **Windows Task Manager**, Performance tab, GPU: load and dedicated memory. Choose the card the browser uses.
- **GPU-Z**, Sensors, or **HWiNFO64**, Sensors only: temperature, clock, memory in use. Start logging to a file, run the Lab, stop.
- **PresentMon / CapFrameX**: frame times from outside, a good cross-check.
- Chrome: `chrome://gpu` shows whether hardware acceleration is on, Shift+Esc shows the memory of the tab and of the GPU process.

The figures can be typed in at the bottom of the page. The report keeps them apart and says that they were typed in.

## The tests

Each opens the real page in a window of its own with an empty save, fixed chance (seed 4949), fixed quality and no automatic change of resolution. Your own save is neither read nor written. Four seconds of warming up are not counted.

In the arena the player is moved to the same places in turn, looks around by a fixed rule and cannot die. Everything else is the normal match: the bots decide by themselves, so two runs are alike but not identical. A match that was not drawn is reported as failed, not as a good result.

| test | what |
|---|---|
| hub | menu, every section |
| arena_empty / normal / intense | BOXYARD with 1, 11, 11 bots; the last with everybody close and constant fire |
| arena_large / arena_xl | ÉTOILE with 20 players, FALLEN SKY in orbit |
| arena_crowd | RED FOUNDRY, 20 close together, two grenades a second |
| inspect, gunsmith | weapon cut open and in pieces; the 3D workshop |
| arena_weather | TEMPEST |
| brawl, story | a 2 against 2 fight, the story page |

## Overlay in the game

**Ctrl+Shift+P** at any time, again to switch it off. Or `PCM.perfOverlay()` in the console. Nothing of it is loaded before. It writes twice a second.

## Report

JSON, `format: "pcm-perf-lab"`, `formatVersion: 1`: version and commit, date, machine (graphics card, browser, threads, screen), settings, `notMeasured`, `external`, `warnings`, and for each test the figures, a histogram of frame times and its own notes. No name, no account, no address.

## Limits

- A run in the cloud uses a software renderer. It proves that the tests work and compares draw calls and triangles, nothing else. The report says so in capitals.
- The timer query costs a little by itself. Compare runs of the Lab with runs of the Lab.
- Files: `lab/probe.js` (measuring), `scenarios.js`, `run.js`, `store.js` (own save), `compare.js`, `overlay.js`. Test: `frontend/tests/lab_test.py`.

## Engine comparison

`lab/engines/`: one scene in six ways, see [ENGINE_DECISION.md](ENGINE_DECISION.md). The engines are fetched from jsdelivr with fixed versions and are not part of the game. `tools/perf/engine_cpu.py <folder>` measures the processor side without a card.
