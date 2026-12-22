# Brawl arenas: performance

Measured in headless Chromium with software drawing (no graphics card, two processor cores). **No phone was measured.**

| | Time |
|---|---|
| Rules, one step, 3v3 on the heaviest new variants | 0.09 to 0.23 ms |
| Picture, 3v3, heaviest new variants | 5.3 to 5.6 ms |
| Rules, one step, 1v1, older maps before → after | 20 → 19 µs on average |

What keeps it cheap:
- the floor is painted once per fight and then copied;
- the path grid is rebuilt only when an object breaks or a hole opens, and path fields refresh at most every 0.36 s;
- darkness is drawn at half resolution;
- particles, rubble and marks have fixed limits.
