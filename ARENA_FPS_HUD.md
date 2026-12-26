# ARENA FPS: screen, map and report (v3.83)

The last stage of the interface overhaul. Menu, loadout and Gunsmith came earlier: `ARENA_FPS_GUNSMITH_BENCH.md`, `ARENA_FPS_MOBILE_HUD.md`.

## Audit
| Screen | File | State |
|---|---|---|
| Menu, modes, arenas, records, settings | `arsenal/arena.js` | redone in v3.76 (tabs). There is no CHALLENGES tab, because the mode has no challenges |
| Loadout | `arena_loadout.js` | redone in v3.34, pictures v3.73 |
| Gunsmith | `gunsmith.js`, `bench_rules.js` | redone in v3.80 |
| Before the match | `arena_show.js` | kept: loading, briefing, entry |
| Panels, minimap, rewards | `arena_hud.js` | kept. What a map may show is now one function, `contacts()` |
| Steered rewards | `arena_remote.js` | kept: every device has its own screen (v3.72) |
| Marks, warnings, events, announcer | `arena_feedback.js`, `arena_threat.js`, `arena_events.js`, `announcer.js` | kept |
| Compass, tactical map | `arena_nav.js` | new |
| Scoreboard, report | `arena_report.js` | new |

Faults found and removed: the enlarged minimap lay over the pause menu; the announcer's banner lay over the title of the loadout screen; buttons of a phone showed through the report; marks of tasks were written a second time for each mode.

## New
* **Compass** above the score: north is the top of the map. Tasks are diamonds; one behind you waits at the nearer end. Friends are small blue marks. Can be switched off.
* **Tactical map** (M, or a tap on the minimap; also from the pause). The match goes on. Four layers: tasks, team, low ways, starting places. Wheel or two fingers zoom. With a mouse the cross moves on the map and the view stays still.
* **Asking for a place** after being eliminated: choose a circle on the map. The request weighs less than an enemy who is near or can see the place, so it cannot lead into danger or behind somebody's back. Not in Search and Destroy, which has no second life. Bots do not ask.
* **Scoreboard** with both sides compared; **report** in three pages: summary with the course of the score, table, weapons and equipment. Only counted numbers.

Enemies are on the large map only while they are on the minimap. Both use the same function; the test hides and reports one and looks at the picture.

## A new mode
```js
NAV.register('mode', {
  list: (M, me) => [{ id, n: 'A', p: [x, y, z], r: 4, k: 'area', c: '#ffffff', t: (metres) => 'words' }],
  top: (M, me) => '…',   // optional, replaces the score line
  goal: (M, me) => '…'   // optional, replaces the task line
});
```
Marks in the world, compass and map come from that list.

## Checked
`frontend/tests/arena_nav_test.py`: 17 checks at 1280×720 and 844×390 in emulated Chromium. Not seen on a real phone, and nobody has played a match with it yet.
