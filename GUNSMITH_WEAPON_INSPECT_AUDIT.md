# Weapon inspection: what existed before

| Area | Found | Decision |
|---|---|---|
| First-person renderer | `arsenal/src/range.js`, one weapon group per slot, hands parented to the weapon | Kept |
| Inspection | One shared tilt left and right for every gun, 4.2 s, plus a separate "show the magazine" | Replaced |
| Reload and firing | One state machine (idle, cycle, reload, inspect, swap) with clips that fill a frame description | Kept. Inspection is another clip in the same machine |
| Moving parts | magazine, bolt, charging handle, slide, pump, lever, cylinder, rocket and barrels are separate groups | Reused |
| Ammunition | One counter per weapon in the range | Reused. No second counter was added |
| Hands | Five fixed shapes swapped on and off | Replaced by two jointed hands |
| Melee | Could not be opened in first person | All 43 can now be held, inspected and swung |
| Realism | Matches are seen from above (canvas and Phaser), with no first-person weapon | Shares the same weapon, parts and build data. The inspection itself plays in the Gunsmith range only |
