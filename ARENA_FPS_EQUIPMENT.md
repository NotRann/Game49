# ARENA FPS — launchers, lethal and tactical equipment (v3.26)

Code: `arsenal/src/arena/gear.js` (catalogue and rules, no pictures), `gear_view.js` (models and effects), `range.js` (`toss`, throwing with the hand), `play.js` (joins them), `arsenal/arena.js` (loadout, keys, screen, sound). A new item is one row in `GEAR`, one model in `gearModel` and, if it does something new, one rule.

## What existed before
Launchers hit at once like a gun. The three launchers under the barrel in the Gunsmith only had a text. Throwables existed as numbers in REALISM and Brawl (2D) and are unchanged. In first person there was nothing.

## Equipment

| Item | Slot | Per life | What it does | Thrown | Model | Animation | Sound | Rules | Tested by program |
|---|---|---|---|---|---|---|---|---|---|
| M67 | lethal | 1, one back after 32 s | bounces, goes off 3.4 s after the pin, may be held; 235 in the middle, 6 m | over the shoulder | new | shared throw of its kind, own grip | own | done | yes |
| M26 | lethal | 1, one back after 30 s | rolls little, 4.1 s, wider and weaker: 170, 8.5 m | over the shoulder | new | shared throw of its kind, own grip | own | done | yes |
| Semtex | lethal | 1, one back after 32 s | sticks to anything and anybody, blinks, 1.9 s; 205, 5 m | over the shoulder | new | shared throw of its kind, own grip | own | done | yes |
| Impact | lethal | 2, one back after 26 s | goes off on contact; 125, 3.6 m | over the shoulder | new | shared throw of its kind, own grip | own | done | yes |
| Thermite | lethal | 1, one back after 32 s | sticks, burns white on a small spot for 7 s, 130 a second | over the shoulder | new | shared throw of its kind, own grip | own | done | yes |
| Molotov | lethal | 1, one back after 34 s | breaks on the ground, wide fire for 6 s, 58 a second, edge marked | high lob | new | shared throw of its kind, own grip | own | done | yes |
| C4 | lethal | 1, one back after 36 s | sticks, waits, same button sets it off; 260, 5.5 m | low toss | new | shared throw of its kind, own grip | own | done | yes |
| Proximity | lethal | 1, one back after 36 s | ready after 1 s, goes off when an enemy is within 2.4 m; blinks and beeps | set down | new | shared throw of its kind, own grip | own | done | yes |
| Throwing Knife | lethal | 2, one back after 30 s | silent; 150 to the body, 300 to the head; can be picked up again | flick across the body | new | shared throw of its kind, own grip | own | done | yes |
| M84 | tactical | 2, one back after 24 s | blinds by distance, by where one looks and by what is between | over the shoulder | new | shared throw of its kind, own grip | own | done | yes |
| Concussion | tactical | 2, one back after 24 s | slower walking and turning, 1.2 to 3.8 s | over the shoulder | new | shared throw of its kind, own grip | own | done | yes |
| M18 | tactical | 1, one back after 30 s | round cloud, 12 s, hides from people and bots; four colours | over the shoulder | new | shared throw of its kind, own grip | own | done | yes |
| Smoke Screen | tactical | 1, one back after 30 s | wall of smoke 11 m wide, 7 s | low toss | new | shared throw of its kind, own grip | own | done | yes |
| Gas | tactical | 1, one back after 32 s | low cloud, 8 s: slow, 9 a second | over the shoulder | new | shared throw of its kind, own grip | own | done | yes |
| Decoy | tactical | 1, one back after 26 s | gunfire and a false dot on the radar, 9 s, no damage | low toss | new | shared throw of its kind, own grip | own | done | yes |
| Noisemaker | tactical | 2, one back after 22 s | silent for 2 s, then footsteps and reloading for 10 s; not on the radar | low toss | new | shared throw of its kind, own grip | own | done | yes |
| Snapshot | tactical | 2, one back after 24 s | one pulse: enemies in plain sight within 13 m are marked for 2.5 s | over the shoulder | new | shared throw of its kind, own grip | own | done | yes |
| Sensor | tactical | 1, one back after 34 s | sticks; marks enemies within 9 m every 1.5 s, through walls, and they are told | low toss | new | shared throw of its kind, own grip | own | done | yes |
| EMP | tactical | 1, one back after 34 s | radar, crosshair and aim help off for 6 s; destroys sensor, decoy, noisemaker, jammer, C4 and mines of the other side | over the shoulder | new | shared throw of its kind, own grip | own | done | yes |
| Jammer | tactical | 1, one back after 34 s | stands for 14 s; enemies within 8 m have no radar and no aim help | set down | new | shared throw of its kind, own grip | own | done | yes |

One of each slot is carried. Everything is refilled at a respawn, and single pieces come back in time during a life. Not in Gun Game and Parkour. No item has to be unlocked.

**Honest about the animations:** there are five ways of throwing plus the clacker of the C4. Items share them by kind; what differs per item is the way it is held, what comes off when it is made ready (pin, cap, flame, light) and the moment of release. There are not twenty separately drawn animations.

## Launchers

| Launcher | Round | Speed | Flight | Blast (200 health) | Rounds |
|---|---|---|---|---|---|
| M79 | 40 mm grenade | 40 m/s | curved | 200, 4.2 m | 1 to 6 loaded, 4 spare |
| Milkor MGL | 40 mm grenade | 36 m/s | curved | 165, 3.8 m | 1 to 6 loaded, 0 spare |
| A.R.C. M1 | energy bolt | 58 m/s | nearly straight | 120, 2.6 m | 1 to 6 loaded, 3 spare |
| RPG-7 family | rocket | 26 → 60 m/s | nearly straight | 235, 4.6 m | 1 to 6 loaded, 1 spare |
| RPG-7 | rocket | 26 → 60 m/s | nearly straight | 235, 4.6 m | 1 to 6 loaded, 1 spare |
| PILA | rocket | 26 → 74 m/s | nearly straight | 235, 4 m | 1 to 6 loaded, 1 spare |
| CIGMA 2B | rocket | 26 → 60 m/s | follows a target it saw when fired | 235, 4.6 m | 1 to 6 loaded, 1 spare |
| Cigma 2 | rocket | 26 → 60 m/s | follows a target it saw when fired | 235, 4.6 m | 1 to 6 loaded, 1 spare |
| AAROW 109 | rocket | 26 → 60 m/s | follows a target it saw when fired | 205, 4 m | 1 to 6 loaded, 1 spare |
| Stormender | EMP bolt | 44 m/s | nearly straight | 60, 5 m | 1 to 6 loaded, 1 spare |
| Strela-P | rocket | 26 → 70 m/s | follows a target it saw when fired | 205, 3.8 m | 1 to 6 loaded, 1 spare |
| FGM-148 Javelin | rocket | 16 → 60 m/s | climbs for far targets, then follows it saw when fired | 260, 5.4 m | 1 to 6 loaded, 0 spare |
| under the barrel: HE | 40 mm grenade | 38 m/s | curved | 170, 3.8 m | 2 per life |
| under the barrel: Drill | 40 mm grenade | 36 m/s | curved | 190, 3.2 m | 2 per life |
| under the barrel: Smoke | 40 mm grenade | 32 m/s | curved | smoke 3.8 m, 9 s | 2 per life |

* Launchers can be chosen as a secondary weapon in ARENA FPS. Their ammunition is limited.
* 40 mm rounds are not live for the first 3.2 m: closer than that they only bounce.
* In the firing range launchers now also fire a visible round. REALISM and Brawl keep their own 2D rounds.
* Launchers under the barrel are fired with B (or the "40" button) when the part is fitted in the Gunsmith. There is no reload animation for them.

## Rules that hold for all
One system moves everything. A thing cannot pass through a wall (it is moved along its path, not from place to place), goes off once, does not hurt friends, and hurts its owner at a reduced rate. At most 24 things in flight, 5 clouds of smoke and 5 fires.

## Computer players
Each carries one random lethal and one tactical item (no knife). They use them on places where they saw somebody in the last 3.5 seconds, wait 9 to 25 seconds between two, and throw with an error that depends on the difficulty. They cannot see through smoke, are blinded, slowed and jammed like the player, and follow decoys and noise. In bot matches about 3 % of all eliminations came from equipment. They show no throwing movement.

## Screen
Slots with picture, number and time to the next one. Arrow and distance for live grenades close by. Marks on enemies that were found, and a message when the player was found. White screen, smoke, interference.

Keys: G lethal, E tactical, hold to keep it in the hand, B launcher under the barrel. On phones two buttons (three with a launcher).

## Checked and not checked
`frontend/tests/arena_gear_test.py`, emulated Chromium: every item is thrown and does what it says, all 12 launchers, the three under the barrel, held too long, C4, mine, sticking to a person, EMP, smoke hides, respawn, saved choice, phone buttons, bots, many effects at once (under 70 more draw calls). Throwing was looked at in still pictures for ten items, effects for nine.

**Not checked:** real phones and their frame rate, how it sounds, balance between people.

## Not made
Breaching charge, trophy system, tactical insertion and deployable cover are not in the game. There is no underbarrel reload and no throwing movement of the bots.

## Shooting equipment that lies about (v3.32)

Every lethal except the throwing knife can be set off by a bullet once it has come to rest or sticks to something: C4, proximity mine, Semtex, thermite, and a grenade that has stopped rolling. An explosion also sets off the ones within three quarters of its radius and in sight, one after another.

- Whoever sets it off owns the explosion: it hurts that player's enemies and the kill is theirs. Their own things can be shot too.
- A team-mate's equipment is left alone (unless friends can hurt each other in that mode).
- Walls stop the bullet. The throwing knife is not part of it. Computer players do not aim at equipment on purpose; a stray bullet of theirs counts.
- Tactical devices (sensor, decoy, noisemaker, jammer) and tactical grenades lying about break instead: a spark, no explosion and no further effect. Smoke, gas and fire that are already out stay.
- Check: `node arsenal/tools/arena_laid_check.mjs`.

## v3.56: eighteen more items (38 in all)
Rules: `devices.js`. Models: `device_models.js`. Hands: `throws.js`. Damage below is for today's 150 health.

| Item | Slot | What only it does | Stopped by |
|---|---|---|---|
| Bounding | lethal | jumps to the chest, then goes off; a quarter of the damage to somebody low | lying down, bullets; not EMP |
| Breach Charge | lethal | works through up to 1.2 m of wall, takes doors out | thick walls |
| Thermobaric | lethal | cloud, half a second, pressure; 40 % behind cover, +25 % under a roof | leaving the cloud |
| Cluster | lethal | five pieces that scatter | interceptor, moving |
| Incendiary Mine | lethal | fire across a path | bullets; not EMP |
| Laser Tripwire | lethal | a visible light up to 7 m | crawling, bullets, EMP |
| Anti-Equipment | lethal | destroys enemy devices within 11 m, through walls | hurts nobody |
| Interceptor | tactical | stops two grenades or rockets within 5.5 m | 2 bullets, EMP, jammer |
| Field Cover | tactical | a solid plate, 30 s | going round, explosives |
| Munitions Box | tactical | ammunition and one lethal item, once a person; never itself | 3 bullets |
| Stim | tactical | 80 health in a second | being shot meanwhile |
| Heartbeat Sensor | tactical | rough dots ahead, 24 m, 9 s | jammer, EMP, being behind it |
| Shock Charge | tactical | slows whoever walks in | bullets, EMP |
| Door Jammer | tactical | keeps a door shut, 25 s; given back where there is no door | breaking the door, 2 bullets |
| Motion Sensor | tactical | reports runners in its sight, 50 s | creeping, bullets |
| Combat Drone | tactical | hunts what it sees, 15 s | 3 bullets, EMP, jammer |
| Portable Radar | tactical | sweep every 4 s, and shows itself to the enemy | 2 bullets, jammer, EMP |
| Active Camo | tactical | seen from 7 m still, 13 m running, 7 s | coming close, any shot or hit |

Already there before and kept: the first 20. The streaks Trophy System, Deployable Cover and Ammo Resupply are separate rewards and unchanged.

**Doors:** running at a closed door throws it open and dazes whoever stands behind it. A door locked by the enemy holds and loses a third of what it can bear.

**Not done:** water (no map has any), online play (ARENA FPS has bots only). Bots use most items; Breach, Munitions Box, Door Jammer and Active Camo were not used in eight test matches because they only fit rare situations. Nobody has played with these numbers yet.

Checks: `node arsenal/tools/arena_devices_check.mjs` (30), `frontend/tests/arena_gear_test.py`, `frontend/tests/arena_mouse_test.py`.
