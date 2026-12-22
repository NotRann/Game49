# Realism — Feature Dependency Matrix
| Feature | Sim change | New map data | New assets | Networking | Mode interaction | Perf risk |
|---|---|---|---|---|---|---|
| Suppression | yes (bullet near-miss hook) | no | no | no | all | low |
| Doors/breach | yes (dynamic cover + nav + LOS) | **yes** per map | sprites (optional) | no | all; SD critical | med (nav rebuild) |
| Impact marks | small | no | no | no | all | low (decal canvas) |
| Breakable lights | yes | **yes** lamps | no | no | night event | low |
| Pings | small + AI hook | no | no | online sync | all | low |
| Weapon inspect | no | no | **weapon art** | no | armory | low |
| Malfunction | yes | no | no | no | all | low |
| Presets | no | no | no | no | loadout | low |
| Spectator | small | no | no | online: BI | SD, LS | low |
| Killcam | recording hook | no | no | online: BI | all | med (log size) |
| Tactical map | no | no | no | no | dom/hp/sd | low |
| Voting | parent flow | no | no | online: BI | all | low |
| Practice range | dummy actor flag | **yes** 1 map | no | no | new mode | low |
| Custom matches (local) | none (cfg) | no | no | no | all | low |
| Online private match | rewrite to authoritative | no | no | **full netcode** | all | high |
| Replay | event recorder | no | no | no | all | med |
| After-action report | new counters | no | no | no | all | low |
