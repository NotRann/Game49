# ARENA FPS — Architecture

```
main menu card (frontend/pcm_launcher.js, id arenafps)
  -> arsenal/arena.js        menu, controls, HUD, results, statistics (loaded on demand)
       -> arsenal/viewer.min.js  openArena()      renderer, quality
            -> src/arena/play.js   joins the match with the first-person weapon
                 src/arena/sim.js    match rules, movement, collision, bots. No drawing, runs in Node
                 src/arena/maps.js   ten maps, two courses, as boxes and ramps
                 src/arena/view.js   themes, world mesh, fighters, tracers
                 src/range.js        weapon, hands, reload, sights (shared with the firing range)
```

* The match runs in fixed steps of 1/120 s and is independent of the picture rate.
* `sim.js` has no access to the page. It can be moved to a server without changes to the rules.
* Leaving the mode frees the renderer, the sound context and every listener.
* Saved data: `localStorage.pcmArena` (settings and statistics of this mode only). No existing key was renamed or reused.
* The hooks in `range.js` are inactive unless the arena opens it.
