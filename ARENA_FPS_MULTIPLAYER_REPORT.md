# ARENA FPS — Multiplayer

**There is no online play in this mode.** The menu says so. Opponents are computer players and have call signs.

What exists: `js/g49net.js` offers rooms through Firebase for the 2D games. Each client reports its own result.

What is missing before this mode could be online:

1. A server that runs `sim.js` and decides movement, hits and score. The site is static GitHub Pages and has none.
2. A fast transport (WebSocket or WebRTC). Database updates are too slow for shots.
3. Prediction and correction for the own player, and interpolation for the others.
4. Rewinding the world for the shooter's delay when hits are checked.
5. Joining, leaving and reconnecting in a running match.
6. Protection against cheating and flooding.

What is ready for it: the rules run without a page, in fixed steps, driven only by a small input record.
