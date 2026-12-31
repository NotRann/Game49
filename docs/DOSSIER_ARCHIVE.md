# DOSSIER: the archive

Behind DOSSIER on the main menu (`?hq=operators`, the address did not change). Universe: PCM_ORIGINAL.

| File | What it does |
|---|---|
| `dossier.js`, `dz_folder2.js`, `dz_extra.js`, `dz_*.js` | the papers, the unlock rules and the ledger. The only source of content |
| `js/archive_data.js` (`ARCD`) | the index: people, papers with their clearance, pairs, units, photographs, search |
| `js/archive.js` (`ARC`) | the pages, the way back, the doors older code uses |
| `js/archive_file.js` (`ARCF`) | the frame of one open folder |
| `js/unit_lore.js` (`UNIT_LORE`) | background and specialty of each unit, written on 31 December at the owner's wish. Units only, never a person; the page counts the roles itself |
| `js/archive.css` | the look |
| `js/dz_notes.js` | the assessor's remarks |
| `js/hq_notices.js` | notice bars of the main menu (was part of `dz_term.js`, which is gone) |
| `frontend/tests/dossier_test.py` | the test |

```
DOSSIER                first page: file on the desk, commanders, newly found, incomplete, read last, switch for paper sounds
├─ Personnel           category, class, pins, order · files | cards | score table (the last two are the older views)
│   └─ folder          identity · biography (history, from classmates, statements of variants) · assessment · equipment · field records · variants
├─ SYN-RIV             SYN | RIV · class 49 | BETA
│   └─ paired file     both people, what links them, the difference, papers, other pairs
├─ Units → unit        platoon and teams
├─ Events              order of the story | days of discovery
│   └─ event           pages of the recap, picture, people it names
├─ Documents → kind    every paper by its kind, with what is missing
└─ Evidence            portraits · pictures of the stories that were begun
```

## Rules

- **Who has a file:** whoever is in `ALLP()`. Anybody else has no record in the index, so lists, counts, pairs, photographs and search cannot show him.
- **What is sealed:** lines of a biography. `plan()` in `dz_folder2.js` decides which and from how many Brawl wins (2, 4, 6, 8); the page, the ledger and the index (`DZ2.needs`) ask the same function. The text of a sealed line is not in the page. Search looks only at names, callsigns, numbers, units and kinds.
- **Events** are the game's own recaps (`V27.story.recap`), which hold only what was played, plus the finished missions of Q6. Nothing is written in the archive. A story that was not begun is not listed.
- **Two kinds of time:** `STORY[].when` is the time of the story in its own words; the log holds real days. They never stand on the same sheet.
- **BETA:** identity and equipment only. No history, no figures, no comparison.
- **Assessment:** scores and one remark per person (`js/dz_notes.js`). A variant has scores and its statement, no remark.
- **Unresolved case, associates, observer file** were taken out on 31 December at the owner's wish. New texts for them wait on the branch `dossier-classified-drafts`. `dz2_seals` and the paid entries in `dz2_paid` stay untouched. `dz_addendum.js` is in the repository but not loaded.
- **A new person, pair or unit** needs nothing here. A new kind of paper is one line in `KIND`.

## Saves

Nothing was renamed or reset: `opts`, `dz2_paid`, `dz2_seals`, `dz2_all`, `dzSeen`, `brWins`. New: `pcmDzRecent`, the last twelve folders opened; `pcmDzLog`, what was known and the last 200 discoveries with their day (what was known before the log began is counted, without a date); `pcmDzSnd`, paper sounds on or off.

The log is written when the archive opens and when the saves that count look different (asked every 20 seconds, in an idle moment). Reading a paper or a page marks it as read.

## The way back

Every page adds one step to the history (`state.dz`). Back returns to the page before, at the same place and filter; from the first page it leads to the main menu. Previous and next person replace the step instead of adding one. After twenty pages the oldest one inside is given up, because a browser keeps fifty steps and would throw away the way out.

## Doors for other code

`show(i)` opens a folder, `setCat(c)` the drawer, `step(±1)` the neighbour. New: `ARC.open(name, kind)`.
If `js/archive.js` is missing, the older character page appears as it was, with the folder in its first look.
