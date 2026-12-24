# ARENA FPS — Tests

`frontend/tests/arena_fps_test.py` runs the real page in emulated Chromium with a software renderer: 21 checks, all passed (24–25 December 2026).

It covers: all ten maps and all modes start and draw; the player moves; bots fight; hits, elimination, reload, second weapon, death and respawn; results and rewards given once; Parkour checkpoints and best time; the weapon list and its locks; the Gunsmith save is unchanged; leaving cleans up; phone layout, stick, buttons and back button.

`sim.js` was run alone in Node: every mode ended on its own with bots, on ten maps.

Not tested: real phones, Safari, Firefox, a real graphics card, how it feels to play, how it sounds. The pointer lock is replaced by a stand-in in the test, because it makes the headless browser leak memory.
