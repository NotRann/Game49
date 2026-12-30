# Unprofessional conduct and soldier reactions (v2.1)
Universe: PCM_REALISM_ARENA. Also in its training facility, the proving ground and the firing range of the Gunsmith.

## What was there (audit)
- Every reload is one clip in `arsenal/src/range.js`: `go(name, seconds, picture, events, end)`. The events put the rounds in and play sounds at fixed shares of the time; the picture only fills a description of where gun, magazine and hands are.
- A let go magazine was already a picture of its own (`letgo`). Tired hands already missed the well now and then (`stress.js`); that stays, and a joke or a slip never comes on top of it.
- Suppression, near shots, hits and blasts are counted by the match (`suppress.js`, events `near`, `boom`, `dmg`).
- There is no online play. All others are computer players, so nothing is sent over a network. Chance is drawn once and told to everybody as one event (`antic`: who, what, how long, delay), which is what an online version would have to send.

## Joke reloads (`arsenal/src/antics.js`)
Rare (one reload in ten, the default), Occasional (one in five) or Frequent (one in three), never the same twice in a row. Every joke can be switched off by itself. A joke changes the picture until the magazine locks. The clip keeps its length and its events, so rounds, readiness and breaking off are those of the ordinary reload.

| Joke | Guns |
|---|---|
| Same magazine again, juggled, from behind the ear, wrong one, delivered to the hand | a box magazine underneath |
| Invisible magazine, one dramatic slap | the same, drums too |
| Throws the gun away and takes another | the same, not machine guns |
| A flourish | pistols, rifles, SMGs, shotguns; not snipers, marksman rifles, machine guns, launchers |
| Vanishes, field maintenance, a very thorough look | also belts, speed loaders, launchers, when there is over 1.15 s before the rounds go in |
| Juggles a shell | tube magazines |
| Called to the hand (five endings: caught, flies past, hits hard, two come, comes slowly), upside down, flourish of the magazine, looks for the one in his hand | a box magazine underneath |
| Where did it go, comes and goes by itself | the same, drums too |

None: double barrels, clip loaded rifles, magazines on top or at the side (P90), a single round into a revolver. They reload as always. A new joke is one entry in `JOKES`.

## Realistic variants (`REAL` in the same file)
Three separate pools: half full, empty, jokes. When no joke comes up, the ordinary reload may be handled a little differently. Setting: on (default) or off; Low 30 %, Normal 55 %, High 80 % (default) of the reloads, never the same twice in a row, the last two left out where four or more fit. Length, events, rounds and breaking off are those of the ordinary reload.

| Variant | Guns in the game |
|---|---|
| Checks the magazine first; slams it home; misses and tries again; tilts the gun to see the well | box magazines (347, 360, 360, 322) |
| Holds the magazine low | pistols, SMGs, assault rifles (208) |
| Pulls the gun close | SMGs, pistols (117) |
| Magazine against magazine | 41, list below |
| Tugs the belt, slaps the box, presses the cover | belts (33) |
| Shells by the handful, from the side, with short rests | shell by shell loading (26) |

None: speed loaders and single chambers, clip loaded rifles, helical and top magazines, launchers (81 guns). They keep their one reload.

Used again rather than made new: keeping or dropping the old magazine, the bolt or charging handle at the end, both inspections, tired hands. They existed before.

### Magazine against magazine: compatible guns
The catch must be a lever or paddle in front of the trigger guard that the new magazine can sweep. Push buttons, heel catches, bolt rifles, sniper rifles and magazines behind the grip are left out.

AEK-971, AK-103, AK-104, AK-105, AK-12K, AK-15, AK-19, AK-47, AK-74N, AKS-74U, AKS-74U, AN-94 (MW19), AN-94 (MWIII), AS Val, CETME Model L, FALO 50.41, FN FAL, Fathom G3, Galil ACE, HK HK91A2, HK HK93A2 / HK33, HK MP5 (BO6), HK MP5 (MWII), HK MP5A3, HK MP5K, IWI Galil ACE, M14, M14, M21, Mk 14 EBR, Oris 8.6, RK-9, RPK, RPK-12, RPK-74, SA58 SPR, Saiga-12, Sokol 545, Type 63, Type 88, Vepr-12

## A magazine that slips
Own switch. Asked once when a reload begins: 0 % in quiet, 3 % in a hard fight, 5 % in a very hard one (hit in the last 3 s, suppressed, below 40 health, a blast, two enemies within 18 m; three of these are "very hard"). Never on the two reloads after one. Five kinds. It puts 0.3 to 0.5 s into the clip before the rounds go in; everything after is that much later. The magazine that falls is a copy of the one drawn on the gun, a picture only: gone after 1.6 s, with the gun, on death and on a new life. Computer players are held to the same rule.

## Reactions and quiet moments (`arsenal/src/arena/conduct.js`)
- Near miss, blast by distance, breath under fire or below 38 health, a glance at a low magazine, running into a friend, a hard landing. With sights up they fade to nothing. None moves the point of aim, none holds back trigger, aim or reload.
- After 11 to 23 s of doing nothing: watch, shoulders, helmet, gun, kit, a look round. Salute and dance: 1 % (CHAOS 5 %).
- 1 % (4 %): a slip when a sprint begins, a landing for the judges, a cough of the thrusters, a gun nearly dropped after a change. A line under the kill card: 1 % (5 %).
- Character (calm, nervous, tired, proud, clumsy): by chance each match, or chosen for oneself. It changes how often and how much, nothing a match reads, except that "clumsy" slips 1.5 times as often, never above 5 %.

## Not done
Moving props of the scenery by walking past, and handling things in the lobby: the scenery has no movable small parts. No jokes in a lesson that is being graded. The bodies in the world show throwing, spinning, vanishing, looking and a dropped magazine; the finer finger work is first person only.

## Settings
Jokes off, now and then, often; joke reloads on or off, their frequency, single ones; realistic variation on or off, its variety; slips; reactions; idle gestures; character. Kept in `pcmArena`. The firing range and the proving ground have buttons to try the next variant, joke and slip.

## Checked
`frontend/tests/arena_antics_test.py` in a running match: every joke and every variant that fits on 15 guns, half full and empty, against the ordinary reload of the same gun. In the range: all 500 guns, 1,718 reloads, none longer, shorter or with other ammunition. Every kind and gesture was looked at in pictures. Nobody has played it for hours.
