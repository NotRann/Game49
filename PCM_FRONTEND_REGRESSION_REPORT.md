# PCM Frontend — Regression Report

## What changed vs `f3d912d` (the commit before this task)
`git diff --stat f3d912d..HEAD`: new `frontend/*`, 4 new `PCM_*` docs/audit, and edits to **`index.html`** (script tags + cache-version bumps), **`settings.js`** (one new toggle, Intro option relabel), **`title.js`** (optional `dpr`/`fps` options — defaults identical).
**Not modified:** `brx.js, brx_modes.js, brx_data.js, opx.js, opx_data.js, home.js, nh.js, js/*, realism.html, realism/*, q6/*, q6-src/*, audio.js`.

## Behaviour changes a player will notice
1. The first screen is the new HQ instead of the 4-tile home. Reversible: Settings → Graphics → "HQ MENU" off, `?home=classic`, or `localStorage.pcmHome='classic'` (verified: classic home renders, HQ absent).
2. Intro: full once, quick afterwards. The old "card wall" intro is no longer shown under HQ. `Settings → Intro` now has *Auto* (new default) / *Always* / *Daily* / *Skip*; previously-stored `always`/`daily`/`skip` keep their meaning, an unset value now means Auto.
3. Realism is reachable from the home screen (PLAY → REALISM) in addition to the old path (Battle → Brawl → Operations), which still works.
4. The old home's season-pass strip and "dust" tile are replaced by the profile chip (level bar, OPS rank, dust). The TCG hub is under the secondary links with its red dot.

## Regression checks
| Item | Result | Label |
|---|---|---|
| Realism Quick Match shows 8 modes `tdm ffa sd dom hp kc gg ls` | ✔ | A |
| Night Operations map button + 5 variant chips + layout preview present | ✔ | A |
| Realism iframe `ready` / `start{cfg}` handshake still works | ✔ | A |
| Realism parity harness `tdm/yard` 6 s | 6/6 | A |
| Brawl hub opens through HQ; tiles `skirm team surv daily tourn rush opx local` | ✔ | A |
| Campaign story hub opens; Q6 page loads from HQ | ✔ | A |
| Existing return paths (✕ up the hub stack, 🏠, TCG close, pass close, settings close) | ✔ | A |
| Existing saves untouched by HQ flows | ✔ (see integration report) | A |
| Settings panel opens from HQ and shows new row + relabelled Intro | ✔ | A |
| No horizontal overflow, nav/card buttons reachable on 4 phone/tablet viewports | ✔ | E |

## Not re-run (no code in these areas changed, but also not re-verified now)
Brawl arena variants/destruction in play, Night map in a played match, Phaser runtime (`realism/play.html`), Q6 chapter navigation and combat, online Brawl, TCG flows other than open/close, Smash/Tactical Brawl in play, other mini-games, `?nohome` boot path. A change that reaches them is only `title.js` options (defaults unchanged) and the `index.html` script list.

## Risks to watch after deploy
- Players who relied on the old home's single-tap TCG/Characters tiles now have one extra step (Characters = OPERATORS; TCG = secondary link).
- Service-worker cache: new files are `?v=`-versioned (cache-first), so a stale `index.html` served offline could miss them — the HQ then simply doesn't load and the classic home runs (HQ is additive and guarded).
- HQ stage cost on weak phones is unmeasured (see test report). If it stutters, Settings → Performance Mode shortens the intro; a static-image stage for Performance Mode is a known follow-up.
