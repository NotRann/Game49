# Team Brawl 2.0: test report

`frontend/tests/teambrawl2_test.py`: **49 checks, 0 failed.** Chromium, headless, no graphics card.

- Same result with and without the new layer; 51 further matchups repeat exactly from their seed.
- Character screen, 9 window sizes with and without orders, steering on 3 sizes, 12 modes from start to result, results, rematch, leaving.
- Busy 3v3: rules 0.5 ms, picture 2.7 ms, HUD 0.3 ms on average. The very first picture took 0.6 s here, with software drawing.

Other suites after the change: new arenas 54, older maps 23, character select 51, new variants 21, signatures 11; none failed.

**Not tested:** real devices, Safari, Firefox, frame rate on a real graphics card, sound, people playing, two devices online (the mode has no online version).
