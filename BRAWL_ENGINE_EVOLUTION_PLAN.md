# Brawl Engine Evolution Plan

Status: **plan only — nothing implemented.** Based on `BRAWL_ENGINE_AUDIT.md`.

## Principles
- Existing maps, controls, progression and saves stay byte-for-byte unchanged unless a map opts in (`destruct:true`).
- No second competing engine: destruction/effects logic is written as a small engine-agnostic module (state + events, no drawing) that Realism's Phaser effects and Brawl's canvas can both consume.
- Determinism first: destruction state advances only from the seeded sim; cosmetic effects use a private PRNG (as Realism `EffectsSystem` does).

## Phases (each shippable; ask before gameplay-number changes)
1. **Destructible obstacle prototype** (one opt-in map): give `B.obs` entries optional `hp,mat`; `brDmg`-style hits from projectiles/blasts reduce hp; stages intact→damaged→critical→destroyed; destroyed removes obstacle (collision update). Needs approved hp/damage numbers.
2. **Shared module** `shared/destruction_core.js`: stage thresholds, hit→stage, serialisable state, deterministic reset on round start.
3. **Map definition format** (JSON-like, e.g. `{id,size,floors:[{obs:[…],hazards:[…]}]}`) loaded alongside legacy `BR_MAPS`; legacy maps untouched.
4. **Multi-floor / collapse**: requires fighter `z`/floor index, per-floor collision, drop-through on floor destruction. Largest risk; prototype on one new map only.
5. **Effects**: port Realism `EffectsSystem` ideas (impact particles, scorch, debris) to canvas with quality caps.
6. **Online validation**: two real `room` clients; compare sim hashes per N steps. Until then multiplayer is "unverified".
7. **Phaser renderer** only after parity harness (like Realism's seeded parity test) exists for Brawl.

## Dependencies / blockers
- Phases 1–5: none external (needs balance sign-off).
- Phase 6: infrastructure (two clients with the `room` capability).
- QoL catalog: see audit; none started.
