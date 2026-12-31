# Brawl hub: entry-point migration map (v2.34)

Universe: PCM_ORIGINAL. Navigation and presentation only. No rule, number, reward, save key or match engine changes.
Written before the implementation, from reading `nh.js`, `js/core.js`, `brx.js`, `brx_modes.js`, `v27.js`, `js/agent.js`, `js/online.js`, `js/tacbrawl.js`, `js/teambrawl2.js`, `frontend/pcm_launcher.js`.

## How a mode is opened today

Every Brawl activity has one button id and one handler. A hub page calls `fire(group, id, back)` in `nh.js`, which presses that button. The new hub keeps doing exactly that, so there is still one handler per activity and nothing is duplicated.

| Activity | Handler (unchanged) | Old place | New place |
|---|---|---|---|
| Skirmish, 12 rule sets | `mBrawl` → `brPick()` | Brawl page, one tile | **BATTLE**, main panel. The rule set is chosen through the same `BRM.setMode` / `brMode` |
| Smash 49 | `SM.open()` | PLAY card action; classic battle page | **BATTLE**, lower strip. The PLAY card action stays as a direct link |
| Operations 49 (legacy Realism) | `OPHUB()` | Brawl page, classic home only | **BATTLE**, lower strip, classic home only (from the main menu it belongs to Realism) |
| Team Brawl 2v2 / 3v3 | `mTB2`, `mTB3` → `V27.tb(2 or 3)` | Brawl page, one tile with two chips | **TEAM**, main panel, two Play buttons |
| Tactical Brawl 2v2 / 3v3 | `TB.open()` | PLAY card action; classic battle page | **TEAM**, second panel. The PLAY card action stays; the classic page tile goes |
| Survival | `mSurv` → `svPick()` | Brawl page | **CHALLENGES** |
| Boss Rush | `mRush` → `rushStart()` | Brawl page | **CHALLENGES** |
| Tournament | `mTour` → `trStart()` | Brawl page | **CHALLENGES** |
| Daily Challenge | `mDaily` → `dailyShow()` | Brawl page | **CHALLENGES** |
| Ranked | rule set `rk` of Skirmish | hidden among the rule sets | **CHALLENGES** as well: sets `rk`, then the same `mBrawl`. Same points (`brRP`), same ranks |
| Penalty Showdown | `mPen` → `psOpen()`, resume `mPsQ` | Mini Games | **ARCADE** (moved) |
| Boss Assault | `mBrk` → `baOpen()`, resume `mBaQ` | Mini Games | **ARCADE** (moved). Separate from Boss Rush |
| Online Brawl | `mNetB` → `netOpen('br')` | no visible button (inside Card battles › Online) | **TOGETHER** |
| Online cards, online football | `mNet` | Card battles › Online | unchanged |
| Two players, one device | `m2p` (cards), `brPick()` (Brawl) | Brawl page, classic home only | **TOGETHER** |
| Fighters, forms, quests, codex, own characters | `RGP`, `v27.js` quests, `codex()`, `myList()` | MINE page; inside the pre-match screens | **FIGHTERS** reads the same data. The MINE page stays, it serves every mode |

Every other mini game stays in Mini Games.

## What the tabs read

| Shown | Source |
|---|---|
| Wins per fighter, champions | `brWins`, `brChamps` |
| Rank and points | `BRM.rank()` (`brRP`) |
| Perks of a fighter | `BRX.perksOf()` (`brPerks`) |
| Survival, Rush, Tournament, Daily progress | `svBest`, `rushBest` and the run in progress, `brTour`, `daily:<day>` |
| Penalty, Boss Assault records | `psRec`, `baRec` |
| Form unlocks, quest progress, mastery (10 / 30 / 75 wins) | quest state of `v27.js` (`g49q`), read only |
| Last matches | **new**: `pcmBrawlLog`, the last 12 results, written from the existing `g49br` event. The game kept no match history before |
| Fighter chosen in the hub | **new**: `pcmBrawlFighter` |

No existing key is renamed, moved or cleared.

## Going back

* The tab is remembered while the player is inside an activity, so back returns to the tab it was opened from.
* Entering Brawl from the main menu opens BATTLE.
* The old link `menu('classic')` still works and returns to ARCADE.

## Not in the game: needs a server

These are named on the TOGETHER page as missing. There is no button for them.

| Feature | What it needs |
|---|---|
| Find Room (public list) | a shared list of open rooms with expiry; rooms today are peer to peer and known only by their code |
| Matchmaking, number of players online | the same list plus presence |
| Friends, party, invitations | accounts and a friends store |
| Online for more than two devices | the room protocol has one host and one guest |

## Rollback

`nh.js` keeps the old Brawl page. If `js/brawlhub.js` does not load or throws, that page is shown.

## Files

`js/brawlhub.js` the six tabs · `js/brawlpre.js` the look of fighters → loadout → arena → briefing (view only) · `nh.js` which hub a mode returns to · `v27.js` read-only access to unlocks and mastery · `js/tacbrawl.js` back to TEAM · `js/online.js` room connection line · `opx.js` no false warning after leaving a match early.

Test: `frontend/tests/brawl_hub_test.py`. Rooms are tested between two pages with a stand-in for the connection; the real peer to peer connection between two devices is not covered.
