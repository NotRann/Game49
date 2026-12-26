# ARENA FPS counterplay to rewards (v3.70)

Universe: PCM_REALISM_ARENA. Rules `arsenal/src/arena/threats.js` with `streaks.js`, `streaks2.js`, `sim.js`; screen and tones `arsenal/arena_threat.js`; voice `arsenal/announcer.js`. No online play exists: the match on the device is the only authority.

## What was there already and was kept
Health and damage shares of every machine, launchers that lock on, flares of the gunship, Trophy against grenades and rockets, Skyguard against aircraft, Counter-UAV, EMP, active camouflage, stealing packages, roofs.

## What is new
| | |
|---|---|
| Warnings in states | in the area, closing in, targeting you, landing here, hitting you; then destroyed or gone |
| Way out of a strike | seconds left, metres to the nearest edge, arrow. The shape is as large as its explosions really reach (tested for all five) |
| Weak places | bullets do more: tail rotor of helicopters ×1.9, rotors of the Lifter ×1.7, engines of the Gunship ×1.8, back of Sentry, Bulwark and Hammerhead ×1.7, back of the Mule ×1.5 |
| Missile interception | the Trophy stops a Cruise Missile within 10 m for two of its three charges, the Skyguard shoots at it |
| Coming in | places under a strike or in front of an enemy gun are avoided; if there is none better, protection lasts until two seconds after it lands |
| Own aircraft | the owner is told when a Skyguard tracks it |

Why the damage at weak places: the machines were already said to be weak from behind ("go round"), but nothing made it so. Damage anywhere else is unchanged.

## Each reward
| Reward | Kind of warning | Stopped by |
|---|---|---|
| UAV, Advanced UAV, Counter-UAV, High Watch | in the area, no direction | guns (not High Watch), launchers, Counter-UAV, Skyguard |
| Attack Helicopter, Night Owl, Door Gunner, Lifter, Gunship | up to targeting and hitting | walls and smoke, launchers, Skyguard, weak places |
| Sentry, Bulwark, Hammerhead, Mule, Shepherd, Hum Tower | when seen, targeting, hitting | walls, EMP, explosives, from behind |
| Stinger, Starlings, Hounds, Cart Charge, Bomb Kite | closing in, targeting, under it | guns, EMP |
| Cruise Missile | in the area, closing in, landing here | guns, Trophy, Skyguard, roof |
| Mortar, Scatter, Airstrike, Gun Run, Long Carpet | near, landing here | leaving, roof |
| Scout Cart, Kite, Listening Post, Skyguard | only when seen, no alarm | guns, EMP |
| Silent Run | none, that is what it is for. One second of sound as before | staying indoors |
| Ammo, Cover, Trophy, Care Package, Airdrop, Plates, Suit, Blackout, Last Word | not a threat of this kind; Suit, Blackout and Last Word keep their own message | |

## Settings
`thH` on screen, `thS` tones, `thN` voice, `thI` strength. Words of the voice: `annS`.

## Tests
`arena_threat_test.py` (22 checks): every reward, line of sight, EMP, destroyed, run out, following the arrow, shapes against explosions, weak places with the real gun, interception, coming in, three phone sizes, cost. Emulated Chromium only.

## Limits
Computer players do not flee from strikes and do not aim at weak places. They shoot at machines with rifles, not with launchers.
