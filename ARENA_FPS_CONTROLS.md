# ARENA FPS: keys, tactical sprint, blow with the gun (v3.35)

## Keys
`arsenal/arena_keys.js` holds the actions, the defaults and the screen for changing them. ARENA FPS and the firing range share one set, kept in `pcmArena` → `opt.keys` (only what differs from the defaults).

- Every action has a first and a second key: keyboard, any mouse button, wheel. The wheel is refused for actions that have to be held.
- A key that is in use asks first: swap, take it away, or cancel. Movement, jump, fire, aim, reload and use always keep at least one key.
- Unknown keys and actions in old saves are ignored; an action without a valid key gets its default back.
- Esc is fixed: pause, and cancel while choosing a key.

Defaults that changed: Shift tactical sprint, Ctrl slide, C crouch only, E use (F stays as second key), I look at the gun, Q tactical, B fire mode, V close combat, X launcher under the barrel. The wheel and 1/2 change guns; Q no longer does.

### Ctrl and the browser
Ctrl+W closes a tab and a page cannot forbid it. In browsers with the Keyboard Lock API (Chrome, Edge) a match goes to full screen and holds the keyboard. Elsewhere, or with that option off, the browser asks before the tab is closed.

## Tactical sprint
Part of `move` in `sim.js`: 1.22 times running speed, forwards only, 3 s, full again after 4 s (0.7 s pause first). When it has been used up it only starts again from 70 %. It ends on aiming, firing, reloading, crouching, sliding and stun. The first shot comes 0.17 s later because the gun has to come down.

## Blow with the gun
`Match.butt`: three lines from the eyes, stopped by walls, the first enemy in reach is hit.

| Class | Damage | Reach | Until ready |
|---|---|---|---|
| Pistol | 60 | 1.9 m | 0.50 s |
| SMG | 70 | 2.0 m | 0.54 s |
| Assault | 80 | 2.2 m | 0.60 s |
| Battle | 85 | 2.2 m | 0.62 s |
| Marksman, shotgun | 85 | 2.2 m | 0.64 s |
| Sniper | 90 | 2.3 m | 0.74 s |
| Machine gun | 95 | 2.3 m | 0.84 s |
| Launcher | 90 | 2.1 m | 0.86 s |

It breaks off a reload the way changing guns does, no rounds are lost. Computer players use the same numbers when somebody is right in front of them.

Not done: computer players do not use tactical sprint and do not carry a separate close combat weapon.

Tests: `python3 frontend/tests/arena_keys_test.py`.
