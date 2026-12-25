# ARENA FPS — aiming, spread, bots and aim help (v3.25)

Code: `arsenal/src/arena/gunplay.js` (numbers and rules), `sim.js` (bots, shots), `play.js` (player), `arsenal/arena.js` (crosshair, touch), `range.js` (aiming time). Only this mode uses it. REALISM, Brawl and the firing range are unchanged.

## Health
Everybody has 200 health instead of 100, so a fight takes longer. Since v3.29.2 the classes that lost their job through this have their own damage, `role()` in `gunplay.js` (see ARENA_FPS_WEAPON_INTEGRATION.md). Melee needs two hits.

## Where a bullet can go
The next shot lands inside a cone. The cone is worked out by one function, `cone()`, for the player, for the bots and for the crosshair.

* From the hip: the gun's own base, times 0.72–0.9 for the first shot after a rest, plus what firing has built up (never more than the gun's maximum), plus moving and jumping, less when crouched.
* **Sustained fire** builds up a share from 0 to 1. It grows with every shot by the gun's own amount, more slowly the higher it is, and recovers at the gun's own rate after a short wait.
* **Bringing the sight up**: the cone goes from hip to aimed in step with the sight as it is drawn, not with the button. Letting go half way opens it again from where it is. What firing has built up is kept.
* Recoil (what gun and camera do) is separate and was not changed.
* Shotguns: the whole pattern goes somewhere inside a small cone, the pellets lie in a pattern of the gun's own size, which narrows by 18 % when aimed.

## Numbers per class (half angles in degrees, factory configuration)

| Class | Guns | Hip | Widest | Growth per shot | Recovery /s | Moving | Aimed | Aim time s | Pattern |
|---|---|---|---|---|---|---|---|---|---|
| Pistols | 45 | 0.95–2.09 | 2.46–5.52 | 11 %–78 % | 2.3–2.8 | 30 %–30 % | 0.12–0.18 | 0.12–0.21 | — |
| Submachine guns | 70 | 1.00–2.01 | 2.35–4.75 | 4 %–11 % | 2.0–2.2 | 10 %–18 % | 0.18–0.24 | 0.11–0.19 | — |
| Assault rifles | 83 | 1.28–2.24 | 3.13–5.18 | 5 %–14 % | 1.8–1.8 | 26 %–37 % | 0.09–0.12 | 0.17–0.26 | — |
| Battle rifles | 12 | 2.05–2.40 | 4.94–5.87 | 13 %–19 % | 1.6–1.7 | 40 %–40 % | 0.08–0.09 | 0.24–0.25 | — |
| Machine guns | 50 | 1.74–3.13 | 3.29–6.47 | 3 %–9 % | 1.0–1.1 | 50 %–83 % | 0.11–0.14 | 0.24–0.40 | — |
| Marksman rifles | 48 | 2.12–3.53 | 4.18–7.05 | 8 %–50 % | 1.6–1.9 | 50 %–50 % | 0.05–0.06 | 0.23–0.30 | — |
| Sniper rifles | 43 | 4.71–7.45 | 7.51–11.91 | 31 %–73 % | 1.2–1.2 | 55 %–77 % | 0.02–0.03 | 0.38–0.57 | — |
| Shotguns | 37 | 0.59–0.72 | 1.52–2.08 | 12 %–60 % | 1.6–1.7 | 40 %–40 % | 0.24–0.30 | 0.19–0.25 | 2.55–3.65 |
| Launchers | 12 | 1.11–1.37 | 1.65–1.98 | 38 %–60 % | 0.9–1.0 | 60 %–60 % | 0.09–0.12 | 0.26–0.42 | — |

Every gun gets its own numbers from its catalogue data: sub class, damage, rate, range, magazine. 399 of 400 come out different. **49 guns** also have a hand-set correction:

| Gun | Correction | Why |
|---|---|---|
| HK MP5A3 | hip ×0.86, growth ×0.8 | closed bolt, soft recoil |
| FN P90 (MWII) | hip ×0.84, growth ×0.78, moving ×0.7 | short, weight over the hand |
| FN P90 (MW19) | hip ×0.84, growth ×0.78, moving ×0.7 | short, weight over the hand |
| Vector (MWII) | hip ×0.92, growth ×0.72 | recoil led downwards |
| Vector (MW19) | hip ×0.92, growth ×0.72 | recoil led downwards |
| IMI Uzi (MWIII) | hip ×1.05, growth ×0.92, aim time ×1.05 | heavy open bolt |
| IMI Uzi (MW19) | hip ×1.05, growth ×0.92, aim time ×1.05 | heavy open bolt |
| Ingram MAC-10 | hip ×1.3, growth ×1.25, aim time ×0.85 | tiny, very fast |
| Bizon (MWII) | growth ×0.84 | weight of the helical magazine under the barrel |
| Bizon (MW19) | growth ×0.84 | weight of the helical magazine under the barrel |
| PPSh-41 | hip ×1.06, growth ×0.86 | fast but heavy, muzzle brake |
| HK UMP45 | hip ×0.98, growth ×1.08 | slow, .45 |
| AK-47 | hip ×1.06, growth ×1.18 | 7.62x39, muzzle climbs |
| AK-74N | growth ×0.84 | muzzle brake |
| AN-94 (MWIII) | growth ×0.78 | two shots before the recoil is felt |
| AN-94 (MW19) | growth ×0.78 | two shots before the recoil is felt |
| Colt M4A1 | hip ×0.95, aim time ×0.92 | short barrel |
| M16A4 | hip ×1.08, growth ×0.9, aim time ×1.08 | long barrel |
| Steyr AUG A3 | hip ×0.88, moving ×0.85 | bullpup with front grip |
| HK G36 | growth ×0.92 | soft gas system |
| HK HK416 | growth ×0.95 | heavier barrel |
| FAMAS F1 | hip ×0.96, growth ×1.12 | very fast |
| STG44 | hip ×1.02, growth ×0.85, aim time ×1.12 | slow and heavy |
| AS Val | hip ×0.86, growth ×0.96 | short, subsonic |
| M14 | hip ×1.12, growth ×1.35 | full power rifle, high stock |
| FN FAL | hip ×1.08, growth ×1.2 | full power, long |
| FN SCAR-H | hip ×0.96, growth ×0.95 | heavy bolt carrier |
| M60 | hip ×1.05, growth ×0.85 | slow and heavy |
| MG 42 | hip ×1.12, growth ×1.35 | 1,200 rounds a minute |
| PKM | hip ×0.95 | light for a belt gun |
| RPK | hip ×0.82, growth ×1.1, aim time ×0.86 | a long AK |
| Deagle (MW19) | hip ×1.28, growth ×1.6, aim time ×1.2 | two kilograms, .50 |
| Deagle (MWII) | hip ×1.28, growth ×1.6, aim time ×1.2 | two kilograms, .50 |
| Glock 17 | hip ×0.94, growth ×0.9 | low bore |
| Glock 18 | hip ×1.15, growth ×1.05 | automatic |
| Colt M1911A1 | hip ×0.98, growth ×1.12 | .45, crisp trigger |
| FN Five-seveN | hip ×0.92, growth ×0.74 | light round |
| Makarov PM (MW19) | hip ×1.06, aim time ×0.9 | small, short sight line |
| Python (MW19) | hip ×1.05, growth ×1.25 | heavy revolver |
| Remington 870 | pattern ×0.97 | long barrel |
| SPAS-12 (MWIII) | aim time ×1.12, pattern ×0.94 | long and heavy |
| Saiga-12 | growth ×0.9, pattern ×1.05 | box magazine |
| AA-12 | growth ×0.55, pattern ×1.12 | recoil system, open bolt |
| KS-23M | growth ×1.6, pattern ×0.86 | four gauge |
| Barrett M82 | hip ×1.1, aim time ×1.12 | fourteen kilograms |
| AI AWM | aim time ×1.04 | long and heavy |
| Mauser Kar98k | hip ×0.92, aim time ×0.9 | short rifle |
| SKS | hip ×0.86, growth ×0.9, aim time ×0.92 | short, light round |
| Mosin–Nagant | hip ×1.08, aim time ×1.08 | long rifle |

All other guns use the class numbers changed by their own catalogue data. The corrections are judgement, not measurements.

## Parts
Existing part values are used, no new ones were made. Lasers count for the hip. Barrels, stocks, grips and foregrips count partly for the hip and for growth. Muzzle devices count for growth. Weight, magnification and big magazines count for aiming time. A sight does nothing for the hip.

## Aim help (touch only)
| Setting | Value |
|---|---|
| Distance | 42 m |
| Angle | 9.7° from the middle |
| Works within | 2° around the body |
| Slows the view by | up to 42 % × strength |
| Follows the target's movement | up to 50 % × strength |
| Gentle turn | at most 18°/s × strength |
| Another target must be | 1.5 × better |
| From the hip / aimed | 75 % / 100 % |

It works only while a thumb turns the view or the player walks, only on enemies in plain sight, checks for targets ten times a second, and is off as soon as a key or mouse is used. The player chooses off, light, normal or strong.

## Bots
They no longer aim at where the target is. They follow a picture that is 0.15–0.3 s old, start with an error that shrinks, keep a wandering error that grows with distance, movement of both sides and their own fire, react after a time that varies, and fire through the same cone as the player. They pause when the gun gets away from them.

Hits with an M4A1 against a player walking sideways (24 runs each, before → now):

| Distance | Easy | Normal | Hard |
|---|---|---|---|
| 8 m | 20 → 7 % | 33 → 18 % | 58 → 37 % |
| 18 m | 6 → 8 % | 15 → 15 % | 32 → 30 % |
| 32 m | 2 → 4 % | 8 → 7 % | 14 → 13 % |

Close up they hit much less, far away about as often as before; with 200 health and slower reactions a kill takes two to three times as long at every distance.

## Checked
`arena_fps_test.py`: cone, growth, recovery, walking, crouching, aiming step by step, letting go half way, crosshair equal to the cone, every gun, parts, aim help (moving target, two targets, wall, no thumb, switched off). Aiming was also looked at in four still pictures with one gun.

**Not checked:** a real phone, how the help feels, balance between people. Supported machine guns (bipod) do not exist in this mode.
