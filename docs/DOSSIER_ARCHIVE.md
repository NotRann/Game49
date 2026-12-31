# DOSSIER: the archive

Behind DOSSIER on the main menu (`?hq=operators`, the address did not change). Universe: PCM_ORIGINAL.

| File | What it does |
|---|---|
| `dossier.js`, `dz_folder2.js`, `dz_extra.js`, `dz_*.js` | the papers, the unlock rules and the ledger. The only source of content |
| `js/archive_data.js` (`ARCD`) | the index: people, papers with their clearance, pairs, units, photographs, search |
| `js/archive.js` (`ARC`) | the pages, the way back, the doors older code uses |
| `js/archive_file.js` (`ARCF`) | the frame of one open folder |
| `js/archive.css` | the look |
| `js/hq_notices.js` | notice bars of the main menu (was part of `dz_term.js`, which is gone) |
| `frontend/tests/dossier_test.py` | the test |

```
DOSSIER                first page: file on the desk, commanders, read last, unlocked but unread, unsealed last
├─ Personnel           category, class, pins, order · files | cards | score table (the last two are the older views)
│   └─ folder          identity · biography · assessment · equipment · field records · case · associates · observer · variants · clearance
├─ SYN-RIV             SYN | RIV · class 49 | BETA
│   └─ paired file     both people, what links them, the difference, papers, other pairs
├─ Units → unit        platoon and teams
├─ Documents → kind    every paper by its kind; the classified ones with their progress
└─ Evidence            photographs · seals
```

## Rules

- **Who has a file:** whoever is in `ALLP()`. Anybody else has no record in the index, so lists, counts, pairs, photographs and search cannot show him.
- **What is locked:** `DZ2.gate` decides, as before. The index says that a paper exists, how far it is and what opens it. It never reads what a paper says, and search looks only at names, callsigns, numbers, units and kinds.
- **BETA:** no figures, no comparison. Their three classified papers are provisional sheets and are not counted as unlocked.
- **A new person, pair or unit** needs nothing here. A new kind of paper is one line in `KIND`.

## Saves

Nothing was renamed or reset: `opts`, `dz2_paid`, `dz2_seals`, `dz2_all`, `dzSeen`, `brWins`. New: `pcmDzRecent`, the last twelve folders opened.

## The way back

Every page adds one step to the history (`state.dz`). Back returns to the page before, at the same place and filter; from the first page it leads to the main menu. Previous and next person replace the step instead of adding one. After twenty pages the oldest one inside is given up, because a browser keeps fifty steps and would throw away the way out.

## Doors for other code

`show(i)` opens a folder, `setCat(c)` the drawer, `step(±1)` the neighbour. New: `ARC.open(name, kind)`.
If `js/archive.js` is missing, the older character page appears as it was, with the folder in its first look.
