# ARENA FPS: rewards and HUD (v3.37)
Universe: Realism / Arena FPS only.

## 1. HUD
`arsenal/arena_hud.js` (new) with `arsenal/arena.js` and `arena_kit.js`. New or rebuilt: score strip, square minimap with north, wave, contacts, friends with facing, machines and warnings; kill feed; player panel (health, stamina, states); weapon panel (side view of the weapon with its parts, rounds, magazines, fire mode); reward bar; marking, steering and lock overlays; assist note. Settings: size, opacity, minimap on/off and size, kill feed, hit marker, damage direction, reduced HUD, button size on phones. Saved in `pcmArena` → `opt`. While aiming, feed, objective line, reward bar, equipment and a full health bar fade.

Armour is not shown because ARENA FPS has none.

## 2. Rewards
Rules: `arsenal/src/arena/streaks.js`. Pictures: `streak_view.js`.

| Reward | Group | Kills | Score | Lasts | What it does | Health |
|---|---|---|---|---|---|---|
| Ammo Resupply | support | 3 | 350 | 45 s | every team mate refills magazines and equipment once | 160 |
| Deployable Cover | defence | 3 | 350 | 60 s | a real solid 2.3 m wide and 1.22 m high; bullets, bodies and sight are stopped; 900 health | 900 |
| UAV | recon | 4 | 450 | 30 s | scan every 3.2 s, wave 45 m/s; a contact is reported when the edge reaches it | 220 |
| Counter-UAV | recon | 4 | 500 | 25 s | stops scans of the other side and its map; an Advanced UAV falls back to a plain one | 220 |
| Trophy System | defence | 4 | 450 | 75 s | takes 3 enemy grenades or rockets out of the air within 7 m | 120 |
| Care Package | support | 5 | 600 | 60 s | package under a parachute; one weighted random reward; owner opens in 1.1 s, others in 2.6 s | – |
| Mortar Strike | offence | 5 | 600 | – | 2 s warning, 9 shells in 7 m | – |
| Cruise Missile | offence | 6 | 750 | 12 s | steered through its camera, fire speeds it up | 160 |
| Precision Airstrike | offence | 6 | 800 | – | 2.4 s warning, 6 bombs in a line along the view | – |
| Sentry Gun | defence | 7 | 900 | 45 s | sees 28 m by line of sight, bursts; EMP stops it 8 s | 450 |
| Advanced UAV | recon | 9 | 1200 | 30 s | scan every 1.1 s with facing | 320 |
| Attack Helicopter | high tier | 9 | 1200 | 35 s | circles, fires at what it can see from the air | 1150 |
| Emergency Airdrop | support | 10 | 1400 | 60 s | three packages | – |
| Gunship | high tier | 11 | 1500 | 28 s | 25, 40 and 105 mm, aimed by the player; bots use an error of 2.4 m | 1500 |

## 3. Balance
- Three are chosen. Progress is own kills in one life, or score in one life (kills, assists, objectives). Death resets progress; what was earned stays.
- Once per life each. Kills and points made by a reward count for the match but not toward the next reward.
- One UAV, Counter-UAV, Advanced UAV, helicopter and gunship per side at a time.
- Search & Destroy: no helicopter, gunship, airdrop, Advanced UAV. Progress: new every round, carried over while alive (default), or always.
- Gun Game, Parkour and the range have none. Under a roof (Bunker, Lab 49, Ward 49) nothing from the sky; the menu says what is used instead.
- The older automatic bonuses at 3, 5 and 8 kills no longer happen where rewards are on.
- Launchers with guidance lock on a machine after 0.95 s of aiming. Rockets needed: UAV 1, helicopter 2, gunship 3 or 4 (it drops flares once).
- Bots use the same thresholds, wait 2 to 9 s, strike only where they or their radar noticed somebody, steal packages, shoot at machines. In 30 simulated matches of 7 minutes rewards made about 2 % of all kills.

## 4. PC and phone
PC: 3, 4, 5, and 6 for a package; fire confirms, aim cancels; wheel or 1 to 3 changes the gunship's gun; M enlarges the map. Phone: icons under the minimap; one ready starts at a touch, several open a list with names first; touch the map to enlarge it; the bar can be moved like the buttons.

## 5. Tests
`node arsenal/tools/arena_streaks_check.mjs` (46), `frontend/tests/arena_streaks_test.py` (18; three phone sizes). Chromium in software rendering.

## 6. Limits
No person has played it, no real phone, Safari or Firefox; nobody has listened to the sounds. Frame rate on real hardware was not measured. Bots do not use launchers against machines, only rifles and machine guns. No hand animation for calling a reward. Teams are you and bots: there is no online play.

## 7. Not finished
Nothing of the 14. Not built: a tablet screen for choosing strike places (the place is chosen by looking at it).
