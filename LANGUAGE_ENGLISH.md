# The game in English (v3.39, first part)
Universe: both. Interface only; no story text was changed.

`js/i18n.js` puts English over the Thai text as it appears: page text, labels, placeholders, canvas text, dialogs. `lang/en.js` holds the pairs, written by hand; `#` stands for a number. Language is kept in `localStorage.pcmLang` (`th` by default) and changing it reloads the page. With Thai chosen nothing is loaded or changed. Saves are not touched.

A phrase is translated as a whole or left in Thai. Names of people stay Thai. What players type is not translated.

"Translate the rest automatically" uses the translator built into desktop Chrome, when there is one. Its text has a dotted line. It was tested with a stand-in only.

## Coverage by phrases found in the files
| Part | Phrases | Translated | |
|---|---|---|---|
| Main menu, settings, launcher | 288 | 286 | 99 % |
| Arena FPS, firing range, arsenal, Gunsmith | 1782 | 1780 | 100 % |
| Realism | 893 | 884 | 99 % |
| Brawl, Team Brawl, Smash | 1920 | 1041 | 54 % |
| Pass, profile, cards, first page | 1303 | 218 | 17 % |
| Other modes and minigames | 2974 | 154 | 5 % |
| Files of the characters, story, patch notes, core | 10339 | 262 | 3 % |

Counted from the source, so names, code fragments and unused text are included. On the screens that `frontend/tests/lang_test.py` opens (main menu, Arena FPS menu, equipment, loadout, HUD) no Thai is left except names of people.

## Still in Thai
Story and dialogue, character files, patch notes, most minigames, card game, parts of Brawl characters and the Q6 campaign (a separate program).
