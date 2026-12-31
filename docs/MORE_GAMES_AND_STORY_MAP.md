# More Games and Story: audit and entry-point map (v2.35)

Universe: PCM_ORIGINAL. Navigation and presentation only. Written before the implementation.

Four separate destinations on PLAY: Realism, Brawl, Story, More Games. Each keeps its own look, progression and engine.

## 1. More Games: every activity found

Handler = what opens it today and still opens it. Nothing gets a second handler.

| Category | Activity | Handler | Save / record (unchanged) |
|---|---|---|---|
| Card & Turn-Based | Versus Bot | `mCpu` | none |
| | Online, two devices (cards, football) | `mNet` | `netNick` |
| | Local Play | `m2p` | none |
| | Roguelite | `mRogue` | run `svRogue`, `rgBest`, `rgHardMax` |
| | Tower | `mTower` | run `svTower`, `towerBest` |
| | Auto Battle | `mAuto` | run `svAuto`, `acBest`, `acHardMax` |
| | Card collection 49 | `TCG.open('hub')` | its own save. Also in the main menu; same screen |
| Strategy & Tactics | Commander 49 | `mCmd` | `cmdMeta` |
| | Attack on Thos | `mTD` | `tdSave` |
| Mini Games & Simulation | Match line-up 49 | `mM3` | `m3` |
| | Ward loop 49 | `mWL` | its own run and upgrades |
| | Candidate Cup | `mFB` | `fbRec`, `fbTeams`, `fbLast` |
| | 49-dle | `mDle` | `dle` |
| | Ward Rush | `mWR` | `rushMeta` |
| | Hell Week | `mHell` | run `svHell`, `hwBest` |
| | Dorm Manager | `mDorm` | run `svDorm`, `dmBest` |
| Experimental (BETA) | Dungeon | `mBetaDg` → `dungeon.html` | `g49dungeon` |
| | Lane War | `mBetaLw` → `lanewar.html` | `g49lane` |

Not listed there, with the reason:

* Penalty Showdown, Boss Assault: in Brawl › ARCADE since v2.34.
* REALISM: BREACH and Operations 49: Realism.
* Quests, own characters, Codex, Advent calendar, study notes, achievements: MINE page, they are not games of their own.
* Christmas tree page (`xmas.html`): reached from the quest board; seasonal page.
* Loy Krathong (`js/krathong.js`): a dated event that switches itself on and off.

Old addresses keep working: `NH.mini()`, `NH.battle('play')`, `menu('mini')`, `menu('ctb')`, and both PLAY actions `more/modes`, `more/mini`.

## 2. Story: what exists

| | Story | Opens with | Progress is read from | Steps that can be shown |
|---|---|---|---|---|
| Q1 | PCM Game | the game's mode page | fights and forms (`g49q`) | none: it is the game itself |
| Q2 | he.exe | `mHx` | `hxProg.n` (6 = finished) | five nights |
| | he.exe Part 2 | `p2Launch(act)` | `p2` | five acts; acts 3–5 can be replayed once finished |
| Q3 | Kardia | `mRPG` | `kd1.ch`, `kdEndings` | six chapters, eleven endings |
| Q4 | The Last Thread | `lastthread.html` | `g49_lt`, `g49_lt2` | four acts, names returned |
| Q5 | The Last Ink | `lastink.html` | `g49_q5` | idle story, no missions |
| Q6 | The Dead Frequency | `q6/index.html` | `g49_q6` | fifteen missions, four perspectives, four endings |
| | Part II | same | `g49_q6.part2` | shown only after all of Part I and an ending |

Facts that shape the page:

* Q6 has fifteen missions in its campaign list, and **missions 1–8 are playable**. 9–15 have no gameplay yet. The page says so.
* Q6 cannot be opened at one mission from outside. Its own investigation board chooses the mission, so the page shows the state and opens the board. The same is true for the chapters of Kardia and the acts of The Last Thread.
* Only Q6 has character perspectives. A perspective is named here once a mission told by it is open.
* Recaps exist for Q2, Q3, Q4 and Q5 (`recapHTML` in `v27.js`) and already stop where the player stopped. Q1 and Q6 have none, and none is invented.

Spoiler rule of the page: a title, night, chapter, act, ending or perspective that was not reached is shown as locked, without its name. he.exe itself stays "???" until the game would show it.

## 3. New keys

`pcmStoryLast` (the story opened last from this page). Nothing else is written; nothing existing is renamed or cleared.

## 4. Rollback

`nh.js` keeps the old pages. If `js/moregames.js` or `js/storyhub.js` is missing or throws, the old page is shown.
