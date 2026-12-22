# Realism — Destruction & Multiplayer

Realism has **no networking** (no WebSocket/WebRTC/room usage in `realism.html`, `brx.js`, `brx_modes.js`, `opx.js`; the only parent link is the `postMessage` contract). Therefore:
- Destruction replication, authoritative server state, late-join sync and reconnect are **not applicable / blocked by infrastructure**. Nothing was simulated or faked.
- Design note for a future netcode: destruction is already a deterministic consequence of hits on `cover[]`; a networked version should replicate hit events (not state) and keep cosmetic effects client-only (the new `EffectsSystem` already reads sim state and never writes).
- Verified: effects do not consume the sim random stream (seeded 2400-frame parity still matches). Not verified: anything across two clients.
