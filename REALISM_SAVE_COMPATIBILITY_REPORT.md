# Realism — Save Compatibility Report
Keys used (unchanged, none renamed/deleted): `rlmPerks`, `rlm_hud`, `rlm_kb`, `g49ops`, `brTact`, dev flags.
| Test | Result |
|---|---|
| Existing `rlmPerks=["bandolier","tracker","last"]` loaded by Phaser PerkScene | PASS (restored exactly) |
| Corrupt `rlmPerks="garbage"` | PASS — defaults used in memory only; stored value untouched until the player picks a perk |
| Perk click in Phaser writes same JSON array format the legacy reader accepts | PASS (`["light","silent","overkill"]`) |
| Legacy `realism.html` after `realism_perks_data.js` extraction: picker renders 30 perks, saves | PASS |
| `g49ops` (XP, weapon XP, loadouts) | Not touched by this work; owned by `opx.js`. Not tested against a large real save. |
| Migration adapter for new Phaser-only data | None needed so far (no new keys). |
Not tested: real long-term player saves from production devices; cross-version upgrade with every historical save shape.
