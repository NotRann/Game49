# Shotguns: how each one works

Measured in the firing range with `frontend/tests/gunsmith_ammo_test.py` and in Realism with `realism/tools/ammo_test.mjs`. One entry per weapon in `ammo_data.js`.

| Weapon | Mechanism | Modes | Holds | Fed by | Held 1.5 s | Hulls | Rate before → now | Basis |
|---|---|---|---|---|---|---|---|---|
| sg · Warlord | two barrels on one pump: two shots, then a stroke | semi | 14 + 2 | twin | 1 shots | out of the port | 105 | its own game |
| sg · Akita | side by side, two triggers: one barrel or both | semi, both | 2 + 0 | break | 1 shots | lifted, taken out by hand | 105 | **uncertain** |
| sg · Rezi 12 | semi-automatic | semi | 7 + 1 | tube | 1 shots | out of the port | 105 → 135 | **uncertain** |
| sg · M10 Breacher | pump, one shell per stroke | semi | 8 + 1 | tube | 1 shots | out of the port | 115 | its own game |
| sg · USAS-12 | automatic | auto, semi | 20 + 1 | drum | 6 shots | out of the port | 115 → 205 | real weapon |
| sg · Riveter | automatic | auto, semi | 15 + 1 | mag | 6 shots | out of the port | 115 → 205 | its own game |
| sg · Expedite 12 | semi-automatic | semi | 7 + 1 | tube | 1 shots | out of the port | 115 → 150 | real weapon |
| sg · Mossberg 590M | pump, one shell per stroke | semi | 10 + 1 | mag | 1 shots | out of the port | 120 | real weapon |
| sg · MX Guardian | automatic | auto, semi | 15 + 1 | mag | 5 shots | out of the port | 105 → 190 | its own game |
| sg · SPAS-12 (BOCW) | semi-automatic, can be switched to pump | semi, pump | 8 + 1 | tube | 1 shots | out of the port | 120 → 155 | real weapon |
| sg · Striker-12 | revolving magazine | semi | 12 + 0 | cyl | 1 shots | stay in the cylinder | 120 → 155 | real weapon |
| sg · DP-12 | two barrels on one pump: two shots, then a stroke | semi | 14 + 2 | twin | 1 shots | out of the port | 180 | real weapon |
| sg · Fostech Origin-12 | semi-automatic | semi | 20 + 1 | drum | 1 shots | out of the port | 110 → 145 | real weapon |
| sg · AA-12 | automatic | auto | 20 + 1 | drum | 5 shots | out of the port | 110 → 200 | real weapon |
| sg · Echo 12 | two barrels on one pump: two shots, then a stroke | semi | 12 + 1 | mag | 1 shots | out of the port | 120 | its own game |
| sg · Citori 725 (MWII) | over-under, one trigger, lower barrel first | semi | 2 + 0 | break | 1 shots | thrown out by ejectors | 170 | real weapon |
| sg · .410 Ironhide | lever | semi | 6 + 1 | tube | 1 shots | out of the port | 105 | real weapon |
| sg · Citori 725 (MW19) | over-under, one trigger, lower barrel first | semi | 2 + 0 | break | 1 shots | thrown out by ejectors | 160 | real weapon |
| sg · SG-12 | semi-automatic | semi | 8 + 1 | drum | 1 shots | out of the port | 105 → 135 | its own game |
| sg · Mossberg 500 | pump, one shell per stroke | semi | 6 + 1 | tube | 1 shots | out of the port | 115 | real weapon |
| sg · Remington 870 | pump, one shell per stroke | semi | 6 + 1 | tube | 1 shots | out of the port | 70 | real weapon |
| sg · Saiga-12 | semi-automatic | semi | 8 + 1 | mag | 1 shots | out of the port | 115 → 150 | real weapon |
| sg · SPAS-12 (MWIII) | semi-automatic, can be switched to pump | semi, pump | 8 + 1 | tube | 1 shots | out of the port | 100 → 130 | real weapon |
| sg · Mossberg 590 | pump, one shell per stroke | semi | 8 + 1 | tube | 1 shots | out of the port | 110 | real weapon |
| sg · Vepr-12 | semi-automatic | semi | 8 + 1 | mag | 1 shots | out of the port | 105 → 135 | real weapon |
| sg · Ithaca 37 | pump, one shell per stroke | semi | 7 + 1 | tube | 1 shots | out of the port | 115 | real weapon |
| sg · Remington 870 MCS | pump, one shell per stroke | semi | 8 + 1 | tube | 1 shots | out of the port | 65 | real weapon |
| sg · VLK Rogue | pump, one shell per stroke | semi | 8 + 1 | tube | 1 shots | out of the port | 115 | **uncertain** |
| hg · TP-82 | three barrels: right, left, rifled | semi | 3 + 0 | break | 1 shots | lifted, taken out by hand | 400 | real weapon |

## Dual-tube shotguns

Confirmed: **2** (DP-12, Warlord).

| Weapon | Tubes | Barrels | Feeding | Shots per stroke | Loading |
|---|---|---|---|---|---|
| DP-12 | 2 fixed, under the barrels, 7 each | 2, side by side | each tube feeds its own barrel | 2 | from below, behind the grip |
| Warlord | 2 fixed, clear, left and right of the barrels, 7 each | 2, over-under | rotary feed takes one shell from each tube | 2 | under a lid behind the tubes, one side at a time |

Not dual-tube although they look close: Echo 12 (two barrels, detachable magazine), Akita and Citori 725 (two chambers, no tubes), Mossberg, Remington, Ithaca, SPAS-12, VLK Rogue (one tube). The arsenal has no NeoStead 2000 and no KSG.

Warlord: references say two shots, then a conventional pump that comes back. Which barrel fires first is not documented; lower first is our choice.

The rate of self-loading guns was raised (1.3× semi, 1.8× automatic) because all shotguns shared nearly the same hand-pumped rate. Damage was not changed.
