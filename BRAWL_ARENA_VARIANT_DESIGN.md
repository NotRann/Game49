# Brawl Multi-Variant Arena System — Design

## 1. Arena audit and choice
Brawl has **no multi-floor maps**: every arena is one square plane (`BR_W` 360–720) with circular fighters and `B.obs` rectangles/circles. Maps with real obstacle geometry: `library` (3 shelves), `ward` (3 beds), `laser` (1 turret), `clock` (4 objects), plus my `ruins` prototype.

**Selected arena: `ward` (วอร์ด, hospital ward, 540×540).**
- 3 long bed rectangles in a zig-zag, leaving an open centre and clear lanes → recognisable identity that survives layout changes.
- Medical/hospital setting fits all six conditions (ruin, collapsed floor, power failure/emergency lighting, night ops, fire/falling ceiling).
- Spawns are fixed at x = 25% / 75% with random y in 35–65% → easy to keep fair and verify.
- 540 size gives room for pits/hazards; no existing hazard code of its own to conflict with.
- `library` was rejected (obstacles are thin shelves, little to destroy); `laser`/`clock` are single-purpose.
`ruins` (my earlier prototype) is **included as the destruction engine** every variant uses (`js/brdestruct.js`), not as the target arena.

**Honest note on "floors":** Brawl cannot show real upper/lower floors. "Structural Failure" is implemented as *collapsed floor sections exposing the lower level*: pits that fighters cannot enter but projectiles/line of sight cross. It is a gameplay equivalent, not a second playable floor.

## 2. Architecture (no duplicated map source)
- `js/brvariants.js`: variant **data** (`VARIANTS`: obstacles by fraction of arena, material, initial HP fraction, pits, lamps, hazards, light kind, condition indicators, description, differences, supported modes) + shared systems. All gameplay numbers for hazards in one `TUNE` table.
- `js/brdestruct.js`: shared destruction engine (material HP wood 60 < brick 140 < concrete 220 < metal 320, damage stages, debris, `onBreak` callbacks). Variant objects are normal destructible obstacles in `B.obs`, so existing collision, line-of-sight and ray code apply unchanged.
- Hooks (core.js untouched): wrappers on `brFight` (injects saved variant), `brMapInit` (builds the variant), `brMapStep` (pits, hazards, lamps), `brEvDraw` (floor/hazard visuals under fighters), `brDraw` (night/emergency overlay).
- `BVAR` public API: `ids, list(), get(id), has(id), sel(), setSel(id), build(id,W), paintPreview(), openUI()`.
- Selection stored in new key `brVar:ward`. No existing key renamed. **No selection = the unchanged legacy ward.**
- Only the selected variant is ever built (`build()` per fight); nothing is loaded for the other five except small config objects. The selection screen paints previews from the same `build()` data.

## 3. Variants (see matrix for numbers)
1. **STANDARD** — original 3 beds; beds are destructible metal.
2. **RUINED** — bed 1 gone, beds 2/3 pre-damaged, concrete rubble, two cracked brick wall segments; dust tint.
3. **STRUCTURAL FAILURE** — central floor collapse (pit); two concrete support pillars; destroying a pillar collapses an extra strip of floor (progressive collapse via `onBreak`).
4. **INDUSTRIAL EMERGENCY** — pulsing red emergency light; two electrical panels arc every 7 s (1 s warning ring, 18 damage, radius 75); destroying a panel stops its arcs; wooden crate cover.
5. **NIGHT OPERATIONS** — dark overlay; 5 ceiling lamps (destructible); every fighter carries the same light radius; fighters are dimmed, never hidden; no AI/targeting change.
6. **ACTIVE DISASTER** — telegraphed falling ceiling debris at 7 predefined points (every 8 s, first at 5 s, 1.4 s warning, 28 damage, radius 40) that leaves destructible rubble cover (max 4 live); two fire patches (12 damage/s).

## 4. Fairness / identity rules enforced
- Beds keep their original positions in all variants (except the one removed in RUINED); map bounds and spawn columns untouched.
- Deterministic start nudge moves any fighter that would spawn inside an obstacle/pit.
- Layouts validated by flood-fill with fighter radius 30: **every variant fully connected, both spawn lanes in the same region** (collapse after both pillar expansions also checked in design iteration).
- Hazards use `brDmg(f,f,x,'self')`; invulnerable states are respected; mirrored layouts.

## 5. Multiplayer
Brawl online = lockstep over Claude `room` presence (`js/online.js`). Added: host writes `st.variant` (only for `ward`), guest validates `BVAR.has` before starting and aborts to lobby with a message if unknown; `brFight` receives the explicit variant (`null` = legacy) so a local selection can never leak into an online match. Destruction/hazard state is a deterministic function of seed + sim events (hazards use the seeded RNG, debris visuals a private PRNG). **Not tested with two real clients.** Late join: Brawl online has no late-join concept.

## 6. Not done / limits
- No real second floor; pits are impassable holes.
- Melee and ability splash now damage obstacles (see `BRAWL_DESTRUCTION_SYSTEM_REPORT.md` update); rays and abilities that miss everyone still don't.
- Variants ignored in Survival, Boss Rush, Daily and tournaments (by design, listed as unsupported).
- Fight AI does not avoid hazards or exploit destruction.
- Not in Phaser; Canvas2D only.
