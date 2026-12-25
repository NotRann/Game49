# See-through magazines (v3.40)

The rounds behind the wall are the rounds in the magazine. Source: `arsenal/src/clear_mag.js`; which weapon has one is written only in its tables `CLR` and `PCLR`.

## 1. Weapons
33 weapons from the factory, plus four pistols with a longer magazine. The other 367 firearms are unchanged and closed.

| Kind | Weapons |
|---|---|
| Smoke | HK G36, G36K, G36C, B&T MP9-N, B&T APC9, CZ 805 BREN A2, REV-46, ISO 9mm, X-58 Nyx, MAR-9, SWAT 5.56, DM56, M8A1 |
| Dark smoke | CZ EVO 3 (three entries), SIG Sauer MPX |
| Olive | Steyr AUG A3 (rifle), AUG HBAR, AUG A1, EF88 |
| Nearly clear | SIG SG 550, SG 551 |
| Brown smoke, rounds lying across | FN P90 (two entries), Kel-Tec P50, AR-57, Carbon 57 |
| Closed body with a window | AK-12K, AK-15, AK-19, HK UMP45, HK UMP9 |
| Pistols, only with Extended Mag I or II | Glock 17, Glock 18, Glock 21 (two entries, one length fits) |

The choice follows what is commonly known of the real magazines; it was not checked against makers' documents. Tints are approximations.

## 2. Attachments
Extended I-III, fast, taped pair, speed loop, alternative and short magazines keep the see-through body of the weapon, with the length and capacity they already had. Attachments that are another make (tan with band, bakelite, steel, drum) stay closed. Compatibility, capacity, statistics and saved builds are unchanged.

## 3. How the rounds are drawn
One instance per round: rifle or pistol cartridge, two staggered columns along the curve of the body (four in the wide 60-round body), point forward; across the gun in the P90 family. Under the last round stands the follower, and the spring fills what is left. The number comes from the ammunition state already used by the game. There is no second counter.

## 4. Reload and inspection
The magazine taken out, the one kept, the one thrown down, the new one and both halves of a taped pair each keep their own number. In a match the magazine on the ground shows what is left in it, and so does the magazine of a computer player. Inspection timings, hand positions and reload animations were not touched.

## 5. Performance and tests
- At most four draw calls inside a magazine, about 9,600 triangles at full detail on a PC and roughly half as many cartridge sides on phones. On the ground and in other players' hands: three draw calls, no spring, six-sided cartridges.
- Matrices of the rounds are written once. Follower and spring change only when the count does.
- Plain alpha blending, no refraction pass. Refraction itself is therefore not simulated.
- `frontend/tests/clear_mag_test.py`: every gun with every fitting magazine at seven fill levels, 99 reloads frame by frame. `frontend/tests/arena_clear_mag_test.py`: thrown away, on the ground, picked up, computer players.
- Emulated Chromium with a software renderer only. No real phone, no real graphics card, no Safari or Firefox.

## 6. Still needing a model of their own
- HK MG36 (twin drum with clear covers), MGV-176 (clear pan), clear drums in general.
- Clear aftermarket magazines for AR-pattern rifles: there is no attachment that says so, and changing the look of existing ones without asking was avoided.
- MP9-N, APC9 and MPX share the general curved body, not a body measured from the real magazine.
