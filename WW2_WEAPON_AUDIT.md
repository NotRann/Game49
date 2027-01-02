# Weapons of 1939 to 1945: aiming, magazines, reloading

Made by `python3 arsenal/tools/ww2_doc.py` from the last run of `frontend/tests/ww2_weapons_test.py`. 57 weapons, each alone through nine tests: hip, up to the eye, at the eye, down again, reload, empty reload, reload broken off at five places, inspection, magazine and Gunsmith.

## What was wrong

- **Sights**: 47 weapons had one and the same rear block and blade. Now there are 41 different pairs. Bren, Type 96 and Type 99 are aimed past the left of the magazine, the Owen past the right.
- **Coming up to the eye**: every weapon took the same way. Now seven families, changed for weight and for the single gun (`arsenal/src/raise.js`). Nothing zooms more than before; camera, time and accuracy are as they were.
- **Loading**: six weapons were loaded in a way the real ones cannot be, five held their magazine in the air.

## Weapon by weapon

"Way" is how far the movement leaves the straight line, in cm; "up" and "down" are pictures of 1/60 s.

| Weapon | Found | Rear sight / front sight | Up to the eye | Way | Up / down | Loaded by | Full from half / empty, s | Broken off | Inspection |
|---|---|---|---|---|---|---|---|---|---|
| FG 42 | nothing | drum diopter with guard ears / barleycorn blade | level | 1.2 | 14 / 12 | box on the left side | 2.2 / 3.1 | nothing lost | ok |
| M1 Carbine | generic sights | L-shaped flip aperture / blade between flared wings | level | 0.9 | 14 / 12 | box from below | 2.6 / 2.6 | nothing lost | ok |
| STG44 | nothing | tangent leaf, U notch / post in a ring | level | 1.0 | 14 / 12 | box from below | 2.6 / 3.2 | nothing lost | ok |
| AVS-36 | generic sights | tangent leaf, U notch / thin blade between tall curved ears | level | 0.6 | 16 / 14 | box from below | 2.9 / 3.3 | nothing lost | ok |
| Gewehr 43 | generic sights | long tangent leaf, V notch / barleycorn blade under a hood | level | 0.7 | 16 / 14 | box from below | 2.9 / 3.1 | nothing lost | ok |
| M1 Garand | generic sights | receiver aperture with two drums / blade between flared wings | level | 0.5 | 16 / 14 | clip that goes in with the rounds | 1.9 / 2.8 | nothing lost | ok |
| SVT-40 | generic sights | tangent leaf, U notch / post in a ring | level | 1.4 | 16 / 14 | box from below | 2.9 / 3.1 | nothing lost | ok |
| VG 1-5 | generic sights | fixed square notch / barleycorn blade | level | 1.5 | 16 / 14 | box from below | 2.9 / 3.1 | nothing lost | ok |
| Browning Hi-Power | generic sights | small military notch, half-moon blade | both arms stretched | 3.5 | 9 / 8 | box from below | 2.1 / 2.4 | nothing lost | ok |
| Colt M1911A1 | nothing | small military notch, half-moon blade | both arms stretched | 3.4 | 9 / 8 | box from below | 2.0 / 2.3 | nothing lost | ok |
| Enfield No.2 | generic sights | plain black notch and blade | swung up by the grip | 1.5 | 9 / 8 | frame breaks open, all cases out at once | 4.5 / 4.2 | nothing lost | ok |
| Luger P08 | generic sights; all four had the same magazine with a plastic foot | narrow V notch, pointed blade | both arms stretched | 3.6 | 9 / 8 | box from below | 2.1 / 2.4 | nothing lost | ok |
| Mauser M712 (C96) | generic sights; named after a pistol without this magazine; now M712 | narrow V notch, pointed blade | both arms stretched | 3.4 | 9 / 8 | box from below | 2.4 / 2.8 | nothing lost | ok |
| Nagant M1895 | generic sights; cylinder swung out like a modern revolver | plain black notch and blade | swung up by the grip | 1.9 | 9 / 8 | gate on the right side: case out, round in, one chamber on | 5.0 / 8.2 | nothing lost | ok |
| Tokarev TT-33 | generic sights; all four had the same magazine with a plastic foot | small military notch, half-moon blade | both arms stretched | 3.2 | 9 / 8 | box from below | 2.1 / 2.4 | nothing lost | ok |
| Type 14 Nambu | generic sights; all four had the same magazine with a plastic foot | narrow V notch, pointed blade | both arms stretched | 3.9 | 9 / 8 | box from below | 2.2 / 2.5 | nothing lost | ok |
| Walther P38 | generic sights; all four had the same magazine with a plastic foot | wide U notch, round-topped blade | both arms stretched | 4.1 | 9 / 8 | box from below | 2.1 / 2.4 | nothing lost | ok |
| Webley Mk VI | generic sights | plain black notch and blade | swung up by the grip | 1.5 | 9 / 8 | frame breaks open, all cases out at once | 4.5 / 4.2 | nothing lost | ok |
| Bren Mk II | generic sights; magazine stood in the line of sight | elevating aperture on a windage base / thin blade between tall curved ears | sinks, then heaved up | 5.1 | 22 / 19 | box on top | 2.6 / 3.6 | nothing lost | ok |
| DP-27 | generic sights; sights stood on nothing | tangent leaf, U notch / post in a closed drum hood | sinks, then heaved up | 4.9 | 22 / 19 | round pan on top | 3.2 / 4.3 | nothing lost | ok |
| Lewis Mk I | generic sights; sights stood on nothing | raised leaf with a hole, wings spread to the sides / thin blade between tall curved ears | sinks, then heaved up | 6.6 | 22 / 19 | round pan on top | 3.4 / 4.5 | nothing lost | ok |
| M1918A2 BAR | nothing | drum diopter with guard ears / blade between flared wings | sinks, then heaved up | 5.7 | 22 / 19 | box from below | 3.0 / 4.0 | nothing lost | ok |
| M1919A6 | generic sights | upright ladder with sliding notch / blade on a ramp | sinks, then heaved up | 2.3 | 22 / 19 | belt, cover opens | 5.2 / 6.7 | nothing lost | ok |
| M1941 Johnson | generic sights; magazine and its top round floated beside the hand | ghost ring / thin blade between tall curved ears | sinks, then heaved up | 5.5 | 22 / 19 | box on the left side | 2.3 / 3.2 | nothing lost | ok |
| MG 34 | nothing | long tangent leaf, V notch / barleycorn blade | sinks, then heaved up | 5.9 | 22 / 19 | belt, cover opens | 4.5 / 5.8 | nothing lost | ok |
| MG 42 | nothing | long tangent leaf, V notch / folding triangle with blade | sinks, then heaved up | 6.3 | 22 / 19 | belt, cover opens | 5.0 / 6.4 | nothing lost | ok |
| Type 96 | generic sights; magazine stood in the line of sight | elevating aperture on a windage base / blade under an open arch | sinks, then heaved up | 5.1 | 22 / 19 | box on top | 2.7 / 3.7 | nothing lost | ok |
| Type 99 LMG | generic sights; magazine stood in the line of sight | elevating aperture on a windage base / blade under an open arch | sinks, then heaved up | 5.0 | 22 / 19 | box on top | 2.7 / 3.7 | nothing lost | ok |
| Carcano M1938 | generic sights; clip was pulled out again instead of staying in | fixed V notch / barleycorn blade | muzzle first, stock to the cheek | 2.8 | 18 / 16 | clip that goes in with the rounds | 2.8 / 3.3 | nothing lost | ok |
| De Lisle Carbine | generic sights | tangent leaf, U notch / blade on a ramp | muzzle first, stock to the cheek | 3.2 | 18 / 16 | box from below | 2.9 / 3.2 | nothing lost | ok |
| Lebel M1886 | generic sights; was filled with a clip it cannot take | leaf lying flat, notch at its foot / barleycorn blade | muzzle first, stock to the cheek | 2.3 | 18 / 16 | tube under the barrel, round by round | 3.9 / 6.5 | nothing lost | ok |
| Lee-Enfield Mk III | generic sights; dropped its magazine like a modern rifle | tangent leaf, U notch / post between square wings | muzzle first, stock to the cheek | 2.4 | 18 / 16 | stays in the rifle: five-round clips from above, single rounds when fewer are missing | 2.3 / 3.7 | nothing lost | ok |
| Lee-Enfield No.4 | generic sights; dropped its magazine like a modern rifle | small hole in a fixed plate / post between square wings | muzzle first, stock to the cheek | 1.8 | 18 / 16 | stays in the rifle: five-round clips from above, single rounds when fewer are missing | 2.3 / 3.7 | nothing lost | ok |
| M1917 Enfield | generic sights | ghost ring / blade between flared wings | muzzle first, stock to the cheek | 1.8 | 18 / 16 | stays in the rifle: five-round clips from above, single rounds when fewer are missing | 3.0 / 4.5 | nothing lost | ok |
| MAS-36 | generic sights | small hole in a fixed plate / blade between flared wings | muzzle first, stock to the cheek | 3.2 | 18 / 16 | stays in the rifle: five-round clips from above, single rounds when fewer are missing | 3.0 / 3.3 | nothing lost | ok |
| Mannlicher M1895 | generic sights; clip was pulled out again instead of staying in | leaf lying flat, notch at its foot / barleycorn blade | muzzle first, stock to the cheek | 2.4 | 18 / 16 | clip that goes in with the rounds | 2.8 / 3.3 | nothing lost | ok |
| Mauser Kar98k | nothing | long tangent leaf, V notch / barleycorn blade under a hood | muzzle first, stock to the cheek | 2.3 | 18 / 16 | stays in the rifle: five-round clips from above, single rounds when fewer are missing | 3.1 / 3.6 | nothing lost | ok |
| Mosin–Nagant | nothing | long tangent leaf, V notch / post in a ring | muzzle first, stock to the cheek | 2.4 | 18 / 16 | stays in the rifle: five-round clips from above, single rounds when fewer are missing | 2.8 / 3.3 | nothing lost | ok |
| Springfield M1903 | generic sights | leaf lying flat, notch at its foot / blade on a ramp | muzzle first, stock to the cheek | 2.0 | 18 / 16 | stays in the rifle: five-round clips from above, single rounds when fewer are missing | 3.0 / 3.3 | nothing lost | ok |
| Type 38 Arisaka | generic sights | leaf lying flat, notch at its foot / blade under an open arch | muzzle first, stock to the cheek | 2.7 | 18 / 16 | stays in the rifle: five-round clips from above, single rounds when fewer are missing | 3.0 / 3.3 | nothing lost | ok |
| Type 99 Arisaka | generic sights | raised leaf with a hole, wings spread to the sides / blade under an open arch | muzzle first, stock to the cheek | 2.5 | 18 / 16 | stays in the rifle: five-round clips from above, single rounds when fewer are missing | 3.0 / 3.3 | nothing lost | ok |
| Browning Auto-5 | generic sights | groove along the receiver / brass bead | swung up | 2.1 | 16 / 14 | tube, shell by shell | 3.1 / 4.0 | nothing lost | ok |
| Winchester M12 | generic sights | groove along the receiver / brass bead | swung up | 1.6 | 16 / 14 | tube, shell by shell | 2.6 / 4.2 | nothing lost | ok |
| Winchester M1897 | generic sights; a second heat shield stood in front of the sight | groove along the receiver / brass bead | swung up | 1.8 | 16 / 14 | tube, shell by shell | 3.1 / 4.0 | nothing lost | ok |
| Beretta MAB 38A | generic sights | long tangent leaf, V notch / blade on a ramp | pushed forward | 1.4 | 11 / 9 | box from below | 2.8 / 3.1 | nothing lost | ok |
| Lanchester Mk I | generic sights; magazine and its top round floated beside the hand | long tangent leaf, V notch / blade on a ramp | pushed forward | 1.3 | 11 / 9 | box on the left side | 2.6 / 3.6 | nothing lost | ok |
| M3A1 | nothing | fixed square notch / blade on a ramp | pushed forward | 2.7 | 11 / 9 | box from below | 2.8 / 3.0 | nothing lost | ok |
| MP 28 | generic sights; magazine and its top round floated beside the hand | long tangent leaf, V notch / barleycorn blade | pushed forward | 1.3 | 11 / 9 | box on the left side | 2.2 / 3.1 | nothing lost | ok |
| MP 40 | generic sights | two small flip leaves, U notch / barleycorn blade under a hood | pushed forward | 1.2 | 11 / 9 | box from below | 2.8 / 3.1 | nothing lost | ok |
| Owen Gun | generic sights; magazine stood in the line of sight | small hole in a fixed plate / thin blade between tall curved ears | pushed forward | 2.0 | 11 / 9 | box on top | 2.2 / 3.1 | nothing lost | ok |
| PPD-40 | generic sights; had the drum of the Suomi | tangent leaf, U notch / post in a ring | pushed forward | 1.2 | 11 / 9 | drum | 2.4 / 3.9 | nothing lost | ok |
| PPS-43 | generic sights | two small flip leaves, U notch / post in a ring | pushed forward | 2.0 | 11 / 9 | box from below | 2.8 / 3.0 | nothing lost | ok |
| PPSh-41 | nothing | L-shaped flip aperture / post in a ring | pushed forward | 1.5 | 11 / 9 | drum | 2.0 / 3.3 | nothing lost | ok |
| Sten Mk II | generic sights; magazine and its top round floated beside the hand | small hole in a fixed plate / barleycorn blade | pushed forward | 2.4 | 11 / 9 | box on the left side | 2.1 / 3.0 | nothing lost | ok |
| Suomi KP-31 | generic sights | tangent leaf, U notch / blade on a ramp | pushed forward | 1.1 | 11 / 9 | drum | 2.4 / 3.9 | nothing lost | ok |
| Thompson M1A1 | generic sights | plate with a hole between three-cornered wings / blade on a ramp | pushed forward | 2.4 | 11 / 9 | box from below | 2.8 / 3.1 | nothing lost | ok |
| Type 100 | generic sights; magazine and its top round floated beside the hand | tangent leaf, U notch / blade under an open arch | pushed forward | 1.1 | 11 / 9 | box on the left side | 2.3 / 3.2 | nothing lost | ok |

## Not historical, on purpose

- A reload that is begun with rounds left in a Carcano or Mannlicher puts a full clip in; the rounds left over go back to the pouch. The real rifle would have to be emptied first.
- Webley and Enfield No.2 take all six rounds from a speed loader when empty. Such loaders existed (Prideaux), most soldiers had loose rounds.
- The M712 fires single shots here.

## Seen by others and online

Other players see the same weapon and the general movement of a reload. Its length is that of this table. The clip, the single rounds and the gate are only drawn in one's own hands. The server counts rounds itself (`online/dev/net_test.mjs`).
