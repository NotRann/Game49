# The game in English (v3.39, second part v3.64)
Universe: both. Interface only; no story text was changed.

`js/i18n.js` puts English over the Thai text as it appears: page text, labels, placeholders, canvas text, dialogs. `lang/en.js` holds the pairs, written by hand; `#` stands for a number. Language is kept in `localStorage.pcmLang` (`th` by default) and changing it reloads the page. With Thai chosen nothing is loaded or changed. Saves are not touched.

A phrase is translated as a whole or left in Thai. Names of people stay Thai. What players type is not translated.

"Translate the rest automatically" uses the translator built into desktop Chrome, when there is one. Its text has a dotted line. It was tested with a stand-in only.

## Coverage by phrases found in the files (v3.64)
Counted with `python3 lang/tools/scan.py out.json <files>`: phrases in the source that would still show Thai. Names of people are left out.

| Part | Phrases | Still Thai |
|---|---|---|
| Brawl, Team Brawl, Smash, Tactical Brawl | 1524 | 1 (the rest of the list are names) |
| Pass, profile, title, card collection, card studio | 997 | 2 |
| Attack on Thos, Ward, Ward Loop, Commander 49, 49-dle, Breach, football, online rooms, chat, Loy Krathong | 1793 | under 20, nearly all names |
| `js/core.js`: Brawl core, achievements, options done; Roguelite, Tower, Dorm, Hell Week, card battle texts open | 4541 | 2317 |
| Study review, line-up, dossiers, adventure (`rpg.js`), Kardia | 3693 | 3172 |
| `v27.js`: story menus, patch notes | 1694 | 1372 |
| Files of the characters (`dz*.js`) | 1300 | 1102 |

Main menu, REALISM, ARENA FPS, Gunsmith, firing range: complete since v3.39, new parts are added with every update.

## Still in Thai
Story and dialogue, character files, patch notes, the medical review, the card roguelite and the adventure. Q6 is a separate program with its own language rules. The translations were written from the text alone, nobody has played every screen in English: a sentence that is put together from pieces may read stiffly.
