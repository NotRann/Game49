# Realism — Expanded Feature Catalog (classification, honest status)

Method (per spec §6): each feature was checked against the existing code (`realism.html`, `brx*.js`, `opx*.js`) with keyword searches before classification. **Result: none of the new features exist in the current game; none has been implemented yet.** The "ping" and "assist" hits in legacy are noise pings (footsteps on the minimap) and aim-assist, not tactical pings / kill assists. Realism has **no networking** (see multiplayer report), so network-dependent features are blocked as described.

Legend: IT implemented+tested · IP implemented partially tested · PI partially implemented · BI blocked by infrastructure · NI not implemented.

| Feature | Status | Dependencies / why | Realistic path |
|---|---|---|---|
| Suppression | NI | sim hook in `bullet` update near player (`G.bul`), aim bloom (`bloomOf`), camera shake | add `p.sup` meter fed by near-miss distance/rate, recover over ~1.5 s; effects: bloom +, vignette; no input lock. Gameplay change -> needs approval of numbers |
| Doors / breach | NI | maps have no door objects (`cover[]` AABBs only); needs map data + nav/vision updates (`navBuild`, `castRay`) | add door entities as togglable cover with open/closed state; AI nav must treat as passable; per-map placement |
| Environmental damage: impact marks | NI (cover damage exists: `dmgCover`, crack lines drawn) | decals via `dctx` | add per-hit decal in `hurt/bullet` miss path |
| Breakable lights | NI | no light objects exist (lighting is mask-based) | add lamp entities to maps + light-mask contribution |
| Destructible objects | PI (legacy: cover with `hp`, rubble via `dmgCover/rubble`) | already in sim | extend with props |
| Tactical ping | NI (local only) | teammates are AI; no network | local ping marks consumed by AI allies (needs AI behavior change) + HUD wheel; multiplayer sync BI |
| Weapon inspection (armory) | NI | armory is `opx.js` DOM; needs weapon art | Phaser PerkScene-style InspectScene using weapon DB stats; needs 3D/sprite assets (none exist) |
| Weapon malfunctions (optional) | NI | affects balance | opt-in toggle, contextual (overheat after sustained fire), clear UI; needs balance approval |
| Operator presets | NI | `S.ld` (opx.js) stores per-operator loadouts; presets = named snapshots of `ld`+`rlmPerks` | new key `rlm_presets` (new, no rename), UI in armory |
| Spectator | NI (local) | after death the player respawns (`rt` timer); spectator needs team-alive logic; mode rules | camera follow of living teammate during `p.dead`; for SD mode (no respawn) meaningful |
| Killcam | NI | needs recorded events; sim is deterministic only with identical RNG | record last N s of killer position/aim/fire events; replay as ghost (fabricated footage forbidden) |
| Tactical map | PI (minimap exists: `mini()`) | full-screen map = scaled minimap + objectives; ping layer needs pings | Phaser overlay scene |
| Map/mode voting | NI | match is launched by parent (`brx.js`) with fixed cfg; no next-match flow | results-screen vote UI -> parent sends new `start`; local AI votes; online BI |
| Practice range | NI | needs a map + static targets; weapon DB/combat calcs reusable by `demoCfg` with `mode:'ffa'` bots set to dummy | new map entry + dummy actors flag; damage readout from `hurt` |
| Custom matches (local) | PI | `cfg` already supports n/mode/map/ev/col; no UI | Phaser custom-match scene writing a `cfg`; kill limit/duration need `G.lim`/time hooks (exist: `G.lim`) |
| Private online matches | BI | no netcode in project for Realism; PeerJS exists elsewhere (`peer-room.js`) but Realism sim is not network-ready (non-authoritative, floating RNG) | authoritative host sim + input/state sync would be a separate architecture project |
| Match replay | NI | sim not guaranteed deterministic across machines (Math.random, timing) | event-log replay (positions/fire/kills) not full-sim replay |
| After-action report | PI | legacy end screen shows k,d,dmg,accuracy,heads,crates; per-player assists/objective counts/equipment usage are **not tracked** | extend tracking in sim (new counters) then render; only show real counters |
| Spectator/killcam/ping/vote online | BI | no network | see above |

## Refinement items (second message) — change type classification (plan, none shipped yet except as noted)
| Refinement | Type | Status |
|---|---|---|
| Phaser world renderer (camera, Graphics, masks, decals) | Visual + performance | PI — shipped in `realism/play.html` transitional build |
| Perk insignias (76) | Visual + Animation | IT-ish — shipped (headless-tested) |
| Weapon handling animation, hit reactions, movement polish | Animation | NI |
| Lighting/atmosphere/environmental effects | Visual | NI (existing fog/light masks ported 1:1) |
| Phaser-native HUD + mobile control ergonomics | Visual + Input | NI (legacy DOM HUD still used) |
| Armory/Gunsmith redesign | Visual + Input | NI (`opx.js` DOM unchanged) |
| Audio feedback & transitions | Audio | NI |
| Deployment/scene transitions | Animation | NI |
| Any numeric balance change | Gameplay | **None made** |
