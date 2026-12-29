# GAME49: one world, three eras

The place where the history of the REALISM side of GAME49 is kept together. Days, places and links of single missions stand in `js/rlm_ops.js`; the full table is written by `node arsenal/tools/ops_timeline.mjs` into `OPERATIONS_TIMELINE.md`. If this file and `rlm_ops.js` disagree, `rlm_ops.js` is right.

Three kinds of canon, the same words as on the screens:

- **Established**: written down before the eras were joined.
- **Newly implemented**: ordered by the owner and written together with its map.
- **Proposed**: fits, but waits for the owner. Never shown as a fact.

## 1. The three eras

| Era | Years in the game | What it is | Where it stands |
|---|---|---|---|
| WWII | 1942 to 1945 | the real war as background, with a small invented story in it | campaign THE DEEP SURVEY, `ARENA_FPS_WWII.md` |
| Modern | 18 November 2026 to 27 February 2027 | the established timeline of the five sides | `REALISM_OPERATIONS.md` |
| NEXUS | March and April 2061 | a joint programme, 34 years after OP-270 | `ARENA_FPS_NEXUS.md`, still a proposal as a story |

## 2. What is history and what is not (WWII)

| History | Made up for GAME49 |
|---|---|
| the war, its years, its theatres, the armies of the United States, the United Kingdom, the Soviet Union, Germany and Japan | every operation, every day and hour given for it |
| El Alamein in autumn 1942, Stalingrad in the winter of 1942 to 1943, the Solomon Islands in 1943, Normandy in June 1944, the Ardennes in December 1944, Berlin in April 1945 | HALT 40, RED FOUNDRY, CORAL STRIP, the village of BOCAGE, the hamlet at FROST ROAD, LAST STREET. They are built after what such places looked like, not after one of them |
| the weapons, their makers, cartridges and years of adoption | their numbers in the game |
| | the survey party, its stamp, its crates and its billeting book |

No real unit is named. No real action is retold or given another ending. The German side is shown as an army of its time, without symbols, slogans or praise; nothing of its crimes is used as decoration.

## 3. THE DEEP SURVEY (newly implemented)

A small German survey party travels through occupied Europe and North Africa and measures how deep things are: caves, mines, railway tunnels, cisterns. It works for an office that wants to move factories below ground, which is an ordinary idea of those years. It has no special technology, and nobody in it knows of anything beyond its time. Its papers are scattered, and each army comes upon one part.

| Id | Day | Place | Sides | What happens | Left behind |
|---|---|---|---|---|---|
| OP-011 SALT PAPERS | 26 October 1942 | near El Alamein | UK / Germany | a goods train is stuck at a halt; in one wagon stands a crate of survey drawings | a photograph of the stamp on the crate |
| OP-012 COLD KILN | 5 December 1942 | Stalingrad | USSR / Germany | a cabinet in the drawing office of a foundry carries the same stamp | drawings of mines, incomplete |
| OP-014 CORAL DRIFT | 14 March 1943 | Solomon Islands | US / Japan | a case of papers from Europe, landed by submarine, asks for plans of lava caves | copies of the plans |
| OP-021 HEDGE GATE | 19 June 1944 | Normandy | US / Germany | the party lodged in this village and left for the east with four chests | the billeting book |
| OP-022 BURIED LINE | 11 October 1944 | Limburg | UK / Germany | a town of one street; the drawings from the foundry say that it is hollow below, and the shells prove it | an old tramway tunnel, open again |
| OP-023 STILL WOOD | 20 December 1944 | Ardennes | US / Germany | the lorry with the four chests is snowed in; two of them are empty | the labels of the other two |
| OP-027 TORN PAGE | 28 April 1945 | Berlin | USSR / Germany | the office of the survey; its last man burns papers | an index of 49 pages, one torn out |

## 4. Armies then, sides now

The armies of 1939 to 1945 are states and their forces. The five sides of 2026 (WESTERN COALITION, VANGUARD PMC, IRON DIRECTORATE, ECLIPSE DIRECTORATE, SHADOW COMPANY) are inventions of GAME49. **None of the five descends from one of the armies**, and no screen suggests it. NEXUS is a programme, not an army; what became of the five sides by 2061 is left open.

## 5. Threads between the eras

| Thread | From | To | Canon |
|---|---|---|---|
| Things that were dug under the ground outlive those who dug them | the page torn out of the index, Berlin 1945 | the installation in the Julian Alps that no army admits to (OP-282 DEEP EARTH, 27 February 2027). It may have been one of the places on the list | **proposed** |
| A test range that is on no map | OP-270 HOLLOW PROOF at TEST SITE 09, December 2026 | BLACKSITE 09, 2061 (OP-349 GLASS VILLAGE) | **proposed**, unchanged |
| The archive | field reports of 1942 to 1944 on paper | the archive of 2026, which files them under one campaign | newly implemented |

What is **not** claimed: that anybody in the war had, wanted or foresaw NEXUS technology; that TEST SITE 09 or BLACKSITE 09 is older than its own story says; that a side of 2026 was founded by an army of the war.

## 6. Installations

| Place | Then | Now | Later |
|---|---|---|---|
| Julian Alps, the hollow | perhaps an entry in the survey (proposed) | OP-282, five floors, still has power | open |
| Test Site 09, Malaysia | nothing | model village, OP-270 | BLACKSITE 09, OP-349 (proposed) |
| the wood at Verdun | a battlefield of the war before | OP-279, the fire lays trenches and a pillbox open | open |

## 7. Open questions for the owner

1. Is the Julian Alps installation one of the places of the survey? Until then it stays a proposal and no mission text says it.
2. NEXUS, OP-349 and OP-350 are still marked as proposals.
3. What stood on the torn page is not told anywhere.

## 8. Checked

`RLMOPS.audit()` (every day exists, lies inside its era and in order; every operation lies in exactly one campaign) and `frontend/tests/rlm_ops_test.py`. Names, numbers, days and places of all older operations are unchanged.
