# Team Brawl 2.0: audit

Checked by running the mode at 1280×800 and 390×844, and by reading `core.js`, `v27.js`, `brx.js`, `brx_modes.js`, `manual.js`, `js/brtac.js`, `js/hudkit.js`, `js/charselect.js`, `js/brarenas.js`.

| Found | Effect | Now |
|---|---|---|
| Whole 1260-unit arena squeezed into the phone's width | A fighter was about 17 px wide, damage text unreadable | Camera frames the fight; fighters are at least 26 px wide on every tested screen |
| Character screen said "one at a time" | Wrong: everybody fights at once | Correct text, only for this mode |
| 1v1, Tournament, Boss Rush and Survival buttons on the Team Brawl screen | Led out of the mode without saying so | Only 2v2 and 3v3 |
| Phone: roster hidden under a tall VS banner | Long scroll to pick anyone | Both teams, the chosen fighter and the roster on one screen |
| Desktop: half the screen empty, HUD bars 400 px wide | Eyes had to travel | Teams beside the picture |
| Focus and Rally did not respond | The big map's tap handler swallowed the tap | Fixed |
| Rivalry warning and ultimate portrait covered the picture | Fight not visible for up to 3 s | One text line; small portrait in a corner |
| Unlock and XP popups covered the results | Buttons not reachable | Unlock waits behind a button; XP is one slim line |
| Results showed team totals only | No idea who did what | Table for each fighter |
| Replays could end differently | Slow motion ran the outer rule layers on skipped steps; laser and tile maps took their start from an unseeded source | Fixed (`js/brqte.js`, `js/brarenas.js`) |

Team Brawl on the big map is played on one device. There is no online version of it, before or after this work.
