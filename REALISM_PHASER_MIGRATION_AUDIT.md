# Realism Mode — Phaser Migration Audit (Phase 0)
Audited at commit `7bd0b46` (+ insignia work). Nothing in the legacy runtime was deleted.

## 1. Files & sizes
`realism.html` 176 KB / 1060 lines (one IIFE: sim + Canvas2D render + DOM HUD + touch + audio + menus) · `brx.js` 105 KB (operator select, perk screens, Brawl, Realism launcher `rlmLaunch`) · `brx_modes.js` 65 KB · `brx_data.js` 37 KB (46 Brawl perks, categories, lore) · `opx.js` 67 KB (Operation: weapon pick, Gunsmith, tactical/equipment, kits, `reward`) · `opx_data.js` 62 KB (weapon + attachment DB, `D.WP`).

## 2. Architecture of `realism.html`
| Area | Where / how |
|---|---|
| Loop | `requestAnimationFrame` -> `update(dt)` (sim) + `render()` (Canvas2D) + `hud()` (DOM) |
| Entities | "actors" `G.acts` (player `G.p` + AI): `mkActor/equip/spawnPos`; projectiles/fx/grenades arrays on `G` |
| Movement/aim | `move()`, `mvMul()`; mouse aim or touch aim-stick with assist (`aimTouch`, `pickLock`) |
| Weapons | `buildSlots/mkSpec/mkGun`; `fire()`, `startReload()`, `swapTo()`, fire modes `toggleFM`, recoil/bloom `bloomOf`, attachments `attFx` |
| Damage | `hurt(o,a,dmg,zone,ang,src)` with zones (head/limb), bleed/fracture, `kill()`, `explode()` |
| Collision/maps | `cover[]` AABBs + spatial grid `cgBuild/coverAt`, destructible `dmgCover`, nav grid `navBuild/navStep`, 3 maps (`yard`,`ware`,`roof`) + `varyMap` mirroring + decor |
| AI | `ai(a,dt)`, `aiWeapon`, `aiNeed`, `aiBuy`, `roleAssign`, `roamPt`, vision cones `fovOf/inCone/seen` |
| Gear | Lethal `LE`, Tactical `TA`, Field upgrades `FU`, meds `MEDS` (`startUse/finishUse`), Killstreaks `KS`/`useStreak` |
| Perks | `PERKS` 3x10, `UNL=[0,45,100]`s, checked via `has(a,key)` (time-gated) — table now in `realism_perks_data.js` |
| Modes | tdm, sd, dom, hp, kc, gg, ls, ffa (`modeInit/modeKill/objTick/sdTick/ptsTick/kcTick`) + zone/event system (`zoneTick/evTick`: dark, emp, sonar, UAV) |
| HUD | DOM overlay (`hud()`, `objHud`, minimap `mini()`), radial wheel `wheelOpen`, kill feed `feed()`, alerts |
| Input | keyboard (rebindable, `rlm_kb`), mouse, touch sticks/buttons (HUD scale/opacity `rlm_hud`) |
| Audio | WebAudio synthesis `snd(kind,…)` (no audio files) with positional pan/lowpass `outFor` |
| Dev | `window.__rlm` test hooks, `rlmDev` messages |

## 3. Integration contract (postMessage) — must be preserved
Launcher `rlmLaunch` in `brx.js` creates `<iframe id="rlm-fr" src="realism.html?v=N" allow="autoplay">` (fixed, full-screen, z 99999) and listens on `window` (checks `e.source===f.contentWindow`).
| Dir | Message | Payload | Handling |
|---|---|---|---|
| child->parent | `{rlm:'ready'}` | — | parent replies `start` |
| parent->child | `{rlm:'start',cfg}` | `cfg={n,A:[kit],B:[kit],mode,map,col,ev}`; kit = `O.kit(id,team)` from opx.js (name, img, `kit:{p,s,m,mods,smods,att,le,ta,fu,…}`) | child `start(cfg)` -> perk screen -> match |
| child->parent | `{rlm:'end',res}` | `{win,draw,k,d,dmg,heads,A,B,wep}` | parent `OPS.reward(res)` (XP, weapon XP) + `__OPM.onEnd` |
| child->parent | `{rlm:'loadout'}` | — | parent hides iframe, opens `OPS.tactical`, then sends `{rlm:'kit',kit}` |
| parent->child | `{rlm:'kit',kit}` | kit | stored as `G.pendKit`, applied on respawn |
| child->parent | `{rlm:'exit'}` | — | parent removes iframe + listener |
| parent->child | `{rlmDev:cmd,arg}` | dev console | `devCmd` |
Origin: all `postMessage(...,'*')`; the child listener has **no source/origin check** (legacy risk; the Phaser bridge adds `e.source===parent` + same-origin).

## 4. Networking / multiplayer
`grep` for WebSocket/Peer/g49net in `realism.html`, `brx.js`, `brx_modes.js`, `opx.js` = **0 hits**. Realism is a **fully local simulation** (player + AI). No netcode, no server-authoritative state. Therefore Phase 7 has no protocol to preserve; multi-client testing is not applicable (do **not** claim multiplayer exists).

## 5. Persistence (localStorage keys — must not be renamed)
`g49ops` (Operation state: `xp, wxp{weapon xp}, ld{loadouts}, ko{camo kills}, n, team`) · `rlmPerks` (3 perk keys) · `rlm_hud` `{s,o}` · `rlm_kb` (bindings) · brx.js keys via `LSs` (e.g. `brTact`) · dev flags `dev`,`devFlags`.

## 6. Progression
`OPS.reward(res)`: `xp=40+(win?80:draw?30:0)+k*10+heads*5`; weapon XP `k*20+(win?30:10)`. Lives in parent (`opx.js`), unchanged by any runtime swap.

## 7. Risks of a full Phaser port
1. The sim is interleaved with `ctx` drawing and `$()` DOM updates in ~1000 dense lines; a faithful port needs the sim extracted first, then verified by deterministic comparison (seeded `SEED`/`sr()` helps).
2. Equivalence tests must compare kill/damage outcomes under identical seeds; no such harness exists yet.
3. Visibility/fog, lighting cones, decals and cases are Canvas-specific effects needing a Phaser render re-design (RenderTexture/masks).
4. Mobile performance cannot be proven from desktop headless runs.
5. Parent contract must stay byte-compatible (done in `ParentBridge`).

## 8. Proposed Phaser architecture (adopted in `realism/`)
Phaser **4.3.0** pinned (same version already shipped for Q6; vendored `realism/vendor/phaser-4.3.0.min.js`, GitHub Pages friendly, no bundler). **Arcade Physics** (not Matter): top-down circles vs AABB cover, hitscan/ray bullets — Matter's rigid-body solver adds cost and risks changing handling. Layout: `config.js, main.js, integration/{ParentBridge,SaveAdapter}.js, ui/PerkInsignia.js, scenes/*`; simulation to move to `systems/` as pure modules (no DOM/Canvas) so it is unit-testable and renderer-agnostic.
