# ARENA FPS: expanded Gunsmith (v3.44)

Applies to ARENA FPS and the trial build of the firing range. REALISM, Brawl, Campaign and saved Gunsmith builds are untouched: the shared catalogue has no new entries and no changed ones.

## 1–2. Weapon categories and what each can take

Numbers: weapons of the category that have the slot. Same-as-class conversions are not counted.

| Category | Weapons | Shared slots | Extra slots |
|---|---|---|---|
| Assault rifle | 65 | Muzzle 63, Barrel 65, Laser 65, Sight 65, Grip 61, Magazine 65, Ammunition / spring 65, Underbarrel 57, Stock 48 | Handguard 60, Cheek Rest 65, Butt Pad 65, Trigger Unit 65, Bolt Carrier 65, Magwell 65 |
| SMG | 66 | Muzzle 64, Barrel 66, Underbarrel 37, Laser 58, Sight 66, Magazine 60, Ammunition / spring 66, Stock 55, Grip 40 | Handguard 42, Butt Pad 66, Trigger Unit 66, Bolt Carrier 66, Magwell 63 |
| Battle rifle | 11 | Barrel 11, Underbarrel 11, Laser 11, Sight 11, Stock 9, Grip 10, Magazine 11, Ammunition / spring 11, Muzzle 10 | Handguard 11, Cheek Rest 11, Butt Pad 11, Trigger Unit 11, Bolt Carrier 11, Magwell 11, Bipod 11 |
| Machine gun | 41 | Muzzle 40, Barrel 41, Underbarrel 33, Laser 37, Sight 41, Stock 37, Grip 38, Magazine 41, Ammunition / spring 41 | Handguard 40, Cheek Rest 41, Butt Pad 41, Trigger Unit 41, Bolt Carrier 41, Bipod 33, Magwell 12 |
| Marksman rifle | 39 | Muzzle 35, Barrel 37, Underbarrel 34, Laser 38, Sight 39, Ammunition / spring 37, Stock 20, Grip 23, Magazine 27 | Handguard 33, Cheek Rest 39, Butt Pad 39, Trigger Unit 39, Bipod 32, Magwell 29, Bolt Carrier 27 |
| Sniper rifle | 40 | Muzzle 36, Barrel 40, Laser 40, Sight 40, Grip 26, Magazine 37, Ammunition / spring 40, Stock 24, Underbarrel 27 | Cheek Rest 40, Butt Pad 40, Trigger Unit 40, Bipod 27 |
| Shotgun | 34 | Barrel 34, Laser 34, Sight 34, Grip 19, Ammunition / spring 34, Muzzle 26, Stock 20, Underbarrel 10, Magazine 11 | Butt Pad 34, Trigger Unit 34, Choke 34, Shells 34, Shell Carrier 23 |
| Pistol | 25 | Muzzle 25, Barrel 25, Laser 16, Sight 25, Magazine 22, Ammunition 25 | Trigger Unit 25, Magwell 22, Slide 22, Pistol Grip 25, Cylinder Kit 1 |
| Machine pistol | 8 | Muzzle 8, Barrel 8, Sight 8, Magazine 8, Ammunition 8, Laser 5 | Trigger Unit 8, Magwell 8, Slide 8, Pistol Grip 8, Stock Brace 8 |
| Revolver | 12 | Muzzle 12, Barrel 12, Sight 12, Magazine 12, Ammunition 12 | Trigger Unit 12, Pistol Grip 12, Cylinder Kit 12 |
| Launcher | 12 | none | Trigger Unit 12, Launcher Kit 12 |
| Melee | 43 | none | Handle Kit 43 |

Up to 5 shared parts (as before) plus 3 extra parts. A bipod and an underbarrel part share one place. Belt, tube, cylinder and internal feeds get no magwell.

## 3. Functional parts

45 new parts in 16 slots, and all 143 shared parts now have their own effects in this mode. Changes in percent; a minus on time, spread or recoil is better. Unlock: weapon level 2, 9, 17, 25 for the first to fourth part of a slot.

| Slot | Part | id | Changes |
|---|---|---|---|
| Handguard | Slim Tube Handguard | `xhg:slim` | ads-6 stf-5 mv+1 inc+6 up+3 |
| Handguard | Heat Shield | `xhg:shield` | inc-12 rec+5 ads+6 stf+5 |
| Handguard | Quad Rail Handguard | `xhg:quad` | up-7 side-5 ads+7 mv-2 |
| Handguard | Extended Handguard | `xhg:ext` | side-10 stab-6 stf+8 ads+4 |
| Cheek Rest | Adjustable Riser | `xcomb:riser` | stab-11 first-5 stf+6 mv-1 |
| Cheek Rest | Low Comb | `xcomb:low` | ads-6 rec-6 first+4 |
| Cheek Rest | Padded Comb | `xcomb:pad` | rec+9 up-3 ads+5 stf+3 |
| Butt Pad | Thick Recoil Pad | `xpad:thick` | imp-20 up-6 first-5 ads+7 stf+5 |
| Butt Pad | Grip-Texture Pad | `xpad:hook` | side-7 rec+6 ads+4 stf+4 |
| Butt Pad | Stripped Butt Plate | `xpad:bare` | ads-5 stf-7 mv+1.5 imp+14 first+8 up+3 |
| Trigger Unit | Match Trigger | `xfc:match` | first-14 stab-5 inc+6 stf+3 |
| Trigger Unit | Flat-Face Trigger | `xfc:face` | stf-11 ads-2 first+7 |
| Trigger Unit | Heavy Duty Trigger | `xfc:duty` | inc-9 side-4 first+6 stf+4 |
| Bolt Carrier | Lightweight Carrier | `xbolt:light` | rpm+5 stf-3 up+9 side+6 rec-4 |
| Bolt Carrier | Heavy Buffer | `xbolt:heavy` | rpm-6 up-10 side-5 rec+6 |
| Bolt Carrier | Coated Carrier | `xbolt:coat` | inc-5 rl-3 first+4 |
| Magwell | Flared Magwell | `xmw:flare` | rl-9 ads+4 mv-.8 |
| Magwell | Quick-Pull Tabs | `xmw:couple` | rl-6 stf-3 side+5 |
| Bipod | Folding Bipod | `xbp:lt` | bi35 ads+6 stf+6 mv-1.5 |
| Bipod | Heavy Bipod | `xbp:hv` | bi50 up-3 ads+12 stf+12 mv-4 |
| Choke | Full Choke | `xch:full` | pat-24 rng+10 hip+12 ads+4 |
| Choke | Modified Choke | `xch:mod` | pat-11 rng+4 ads+3 |
| Choke | Spreader Choke | `xch:wide` | pat+24 hip-14 ads-5 stf-6 rng-12 |
| Shells | Slug | `xsh:slug` | slug rng+26 up+10 hip+16 |
| Shells | Flechette | `xsh:flech` | flech pat-20 rng+16 up+4 |
| Shells | Magnum Buckshot | `xsh:mag` | mag up+16 imp+18 rec-10 inc+8 |
| Shell Carrier | Side Saddle | `xcar:side` | rl-13 ads+7 mv-1.5 |
| Shell Carrier | Stock Cuff | `xcar:cuff` | rl-7 stf+4 ads+2 |
| Slide | Lightened Slide | `xsl:cut` | ads-8 stf-7 up+8 rec+4 |
| Slide | Weighted Slide | `xsl:weight` | up-10 first-5 ads+8 stf+6 |
| Slide | Ported Slide | `xsl:port` | up-7 inc-6 noise+16 rng-4 |
| Pistol Grip | Rubber Wrap | `xpg:rub` | side-9 rec+6 ads+4 |
| Pistol Grip | Slim Grip Panels | `xpg:slimg` | ads-6 stf-8 side+7 rec-4 |
| Pistol Grip | Oversize Grip | `xpg:big` | up-10 inc-6 ads+7 stf+7 |
| Stock Brace | Wire Stock | `xst:wire` | up-15 rec+10 stab-12 ads+13 stf+14 mv-2 |
| Stock Brace | Compact Brace | `xst:brace` | up-8 rec+5 ads+6 stf+6 |
| Cylinder Kit | Moon Clips | `xrv:moon` | rl-14 ads+3 stf+3 |
| Cylinder Kit | Bobbed Hammer | `xrv:bob` | stf-12 ads-4 first+10 |
| Cylinder Kit | Heavy Underlug | `xrv:lug` | up-12 stab-6 ads+8 stf+6 |
| Launcher Kit | Shoulder Pad | `xln:pad` | ads-10 imp-12 mv-1.5 |
| Launcher Kit | Composite Tube | `xln:light` | mv+4 stf-9 up+14 rec-10 |
| Launcher Kit | Fast Seeker | `xln:seek` | lock-24 ads+8 mv-2 |
| Handle Kit | Cord Wrap | `xwr:cord` | mv+3 reach-6 |
| Handle Kit | Extended Handle | `xwr:long` | reach+10 mv-4 |
| Handle Kit | Lanyard | `xwr:lan` | stf-15 mv-1.5 |

ads time to aim · hip spread from the hip · inc spread growth · up/side recoil · rec settling · first first shot · imp push · mv walking · stf sprint to fire · rng damage distances · rl reload · stab spread while walking and aiming · noise distance bots hear · rpm rate · pat pellet pattern · lock lock time · reach melee reach · bi bipod: recoil taken off, only crouched and still. Slug: one bullet, 62 % of a full load, at most 142. Flechette: 16 % less per pellet. Magnum: 8 % more.

## 4. How values are put together

Same helpful change twice: 100, 72, 50, 36 … %. Drawbacks always count in full. Weight costs light guns more. Limits for any build:

| ads | hip | inc | up | side | rec | first | imp | mv | stf | rng | rl | stab | noise | rpm | pat | lock | reach |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| -26 / +60 | -30 / +55 | -28 / +45 | -31 / +34 | -32 / +38 | -30 / +28 | -26 / +30 | -30 / +30 | -15 / +9 | -32 / +55 | -30 / +26 | -26 / +45 | -42 / +70 | -72 / +70 | -12 / +8 | -34 / +45 | -30 / +40 | -12 / +14 |

Rate and reload of the shared data stay inside the same limits here. Before, rapid springs and calibre conversions could add about 28 % rate of fire in ARENA; now at most 8 %. **This is a balance change of ARENA.**

A shot is now heard: bots within 24 m that see nobody may go and look (55 %). Muzzle parts, lasers and some ammunition change that distance.

## 5. Models

All 45 are drawn (generic shapes of our own, measured onto each weapon). `arena_parts_check.sh fit` assembles every weapon with every part it may have and tests that each drawn piece lies within 0.65 units of the gun. No placeholders, but these are simple shapes, not models of real products. Shells are shown as a coloured plate on the receiver.

## 6. Balance model

`arena_parts_check.sh -v`: seconds until a target is down, with the formulas of the match, for ten guns in five situations; best build found by exchange. It is a model, not play.

| Gun | rush 6 m | hip 4 m | middle | walking | far |
|---|---|---|---|---|---|
| Colt M4A1 | 0.78 → 0.67 | 0.77 → 0.61 | 0.78 → 0.70 | 0.78 → 0.69 | 1.45 → 1.03 |
| AK-47 | 0.72 → 0.60 | 0.71 → 0.52 | 0.77 → 0.61 | 0.77 → 0.60 | 2.38 → 1.11 |
| HK MP5A3 | 0.70 → 0.60 | 0.62 → 0.54 | 0.76 → 0.70 | 0.76 → 0.69 | 1.96 → 1.42 |
| FN SCAR-H | 0.71 → 0.60 | 0.70 → 0.51 | 0.77 → 0.70 | 0.77 → 0.71 | 2.26 → 0.84 |
| PKM | 0.85 → 0.71 | 0.73 → 0.63 | 0.95 → 0.81 | 0.95 → 0.81 | 1.27 → 1.01 |
| SKS | 0.64 → 0.54 | 0.69 → 0.44 | 0.60 → 0.51 | 0.60 → 0.51 | 0.94 → 0.55 |
| AI AWM | 0.37 → 0.27 | 1.24 → 1.11 | 0.41 → 0.30 | 0.41 → 0.30 | 2.55 → 1.33 |
| Remington 870 | 0.28 → 0.21 | 0.17 → 0.12 | 0.94 → 0.83 | 0.22 → 0.18 | 6.52 → 2.16 |
| Glock 17 | 0.96 → 0.92 | 0.89 → 0.85 | 1.04 → 0.86 | 0.86 → 0.86 | 1.58 → 1.52 |

No build is best in all five; every best build has a drawback. "Far" holds the trigger down, so it shows recoil parts at their strongest.

## 7. Tests

`arsenal/tools/arena_parts_check.sh` 16 checks, `… fit` 2, `frontend/tests/arena_parts_test.py` 13 in a running match (emulated Chromium): slots by weapon, limits, comparison, quicker sight, reach, slugs, bipod, hearing, reload, melee, launcher, keeping after a reload of the page, foreign parts refused, phone.

## 8. Limits of this work

* Not tried by people, on real phones, or in Safari and Firefox. Balance is computed, not played.
* Tactical reloads that keep the magazine have a fixed minimum on some guns (Colt M4A1), so reload parts show there only on empty and fast reloads.
* Bots do not use parts. Extra parts are chosen in the match loadout screen, not on the main Gunsmith page.
* Some machine guns have a bipod of their own; it is a picture and gives nothing.
