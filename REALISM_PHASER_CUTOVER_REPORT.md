# Realism: Phaser cutover report (2026-12-22)

**Status: ready to switch, NOT switched.** The old engine is still the default. Criteria 11, 16 and 18 need a person with a real phone.

| # | Criterion | State | Evidence |
|---|---|---|---|
| 1 | Native simulation owns the gameplay state | Pass | `realism/native/` |
| 2 | No legacy simulation needed | Pass | old copy deleted; page loads only native modules |
| 3 | All eight modes | Pass (emulated) | 80 / 80 |
| 4 | All maps and variants | Pass (emulated) | 80 / 80, 41 / 41 |
| 5 | Weapons and equipment | Pass (emulated) | Node, scripted player |
| 6 | AI | Pass, same as old | thin-wall weakness kept |
| 7 | Destruction affects gameplay | Pass (emulated) | 20 / 20 entrances |
| 8 | Night operations | Pass (emulated) | state compared |
| 9 | HUD and menus | Pass (emulated) | 64 / 64 |
| 10 | Desktop input | Pass (Chromium) | Safari and Firefox not tested |
| 11 | Mobile multitouch | **Not proven** | 54 / 54 emulated; needs a phone |
| 12 | Audio without duplication | Pass, not heard | one system |
| 13 | Parent integration | Pass (emulated) | round trip |
| 14 | Loadouts and progression persist | Pass (emulated) | XP 0 -> 180, same keys |
| 15 | No critical regression | None found | needs people playing |
| 16 | Performance on supported devices | **Not proven** | no real device measured |
| 17 | Tests show parity | Pass | sweeps |
| 18 | Real mobile verification documented | **Missing** | needs a phone |

## Phone check (about 10 minutes, one iPhone and one Android)
1. Settings > Graphics > Realism Phaser on. Start a match with `?rlmdiag=1` in the address.
2. Hold move, aim and fire together for 30 seconds. Lift each finger in turn.
3. Reload, swap, grenade, medicine wheel, killstreak. Pause and resume.
4. Rotate during the match. Switch to another app and back.
5. Play one full match. Is it smooth? Is the sound right? Did the reward arrive?
6. Send the phone model, browser and a screenshot of the diagnostic box.

## Switch
`brx.js`, top: `window.RLM_DEFAULT='legacy'` -> `'phaser'`, and raise the `brx.js?v=` number in `index.html`.

## Rollback
- For everyone: the same word back to `'legacy'`.
- For one player: Settings > Graphics > Realism Phaser off. This choice is kept (`rlmRuntime='legacy'`) after the switch too.
- If Phaser cannot start, the page offers the old engine. Saves are shared, so nothing is lost either way.

## After the switch
Keep `realism.html` for a trial period, then delete it with its copy of the rules. Until then a gameplay change must be made in both.

Main commits: steps 1 to 5 end at 13bc4af; the commit of this report adds step 6.
