# CAREER (v2.32) — built 30 Dec 2026
`frontend/pcm_career.js`, loaded when it is first opened. Universe: the shell belongs to both; the soldier is that of `PCM_REALISM_ARENA` and is nobody in particular.
The picture that was meant as a reference never arrived, so the layout follows the written description: progress on the left, the soldier in the middle, activities on the right.

## Where it opens
The player's corner of the main menu (now a button), `Career` under the main entries. `‹`, Escape and the back button of the browser lead home. Q and E change the page.
**The corner shows something else than before:** it said "Lv 31", which was the step of the season; it now shows the level of the player. The step of the season stands under PROGRESSION and in CAREER.

## Whose numbers they are
| shown | owner |
|---|---|
| level 1 to 49, title, badges, where the XP came from | `prof.js` (`window.PROF`, new, read only except the title) |
| Operations rank | `opx.js` |
| season | `pass.js` |
| matches, weapon, tasks of the day, soldier | `arsenal/arena.js` (`career`, `careerStage`) |
| achievements | `js/core.js` |
| cosmetics | `cos.js` |

No second progress was made. New in the save `pcmArena`: `ca` (assists, time, shots and hits, damage, draws, best match) and `du` and `g` (length and weapon) in the records of `hist`, counted from v2.32 on. `hist` itself, the last 20 matches, is that of the CAREER tab inside ARENA FPS (v2.3): one list, two readers. The page says from how many matches they come.

## Online
None of it is. Everything is kept in this browser and nobody has checked it; the page says "profile kept on this device, not online yet" and "against computer players". There is no list of friends, no online rank, no party and no replay of old matches, so there are no buttons for them. In their place: his own best matches. Whoever adds a server replaces `read()` in `pcm_career.js`.

## Cost
Nothing until it is opened. The soldier is the one of the lobby (`lobbyStage`), stands still on other pages and in hidden tabs, and is given back with his renderer when the page closes.

## Tested
`frontend/tests/career_test.py`: numbers against their owners, nothing changed by looking, empty save, five sizes of screen, ways home. Emulated Chromium only.
**Limits:** sprays and loading screens to choose from do not exist in the game. The rank of the arena weapons (LVL in ARENA FPS) is still tied to the fighter chosen in the Gunsmith and does not follow this level; that is one of the open questions of the audit.
