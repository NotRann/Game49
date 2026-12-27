# AFTERMARKET kits

Version 4.05. One new slot in the Gunsmith and in the loadout screen of a running match: a whole kit that turns a gun into another one. Kits work in ARENA FPS and the firing range. REALISM LEGACY does not read them, and other people's and computer players' guns stay as they come from the factory.

Data: `arsenal/src/aftermarket.js`. Shapes and finishes: `arsenal/src/am_models.js`. Bullets that divide, bounce or come twice: `arsenal/src/arena/kitfire.js`. Screen: `arsenal/aftermarket_ui.js`.

## The kits

| Kit | Based on | For | Guns | Level | How it fires now | Gives | Costs |
|---|---|---|---|---|---|---|---|
| **Shortstop PDW** (`pdw`) | real ideas | AR family rifles | 20 | 4 | as before | Quick to raise, quick on foot, faster fire | Loses power from middle range on, loud |
| **Hushline Integral** (`quiet`) | real ideas | AR and AK family rifles, most ordinary submachine guns | 60 | 8 | as before | Hardly any sound, a steady muzzle | Fires a little slower, power does not carry far |
| **Longsight Precision** (`dmr`) | real ideas | AR, AK, SCAR, FAL and similar rifles | 45 | 11 | Single shots only | Strong single shots that reach far, sharp first shot | No automatic fire, slow to raise |
| **Pack Mule Support** (`belt`) | real ideas | AR and AK family rifles | 34 | 14 | as before | The longest continuous fire this gun can have | Heavy, and the drum takes long to change |
| **Breachmaker** (`breach`) | real ideas | AR and AK family rifles | 34 | 18 | 8 pellets a shot. Single shots only | Stops someone in a small room with two shots | Next to nothing beyond fifteen metres |
| **Sidecar Carbine** (`carb`) | real ideas | self-loading pistols | 24 | 5 | as before | Far steadier and longer reach than a pistol | Slow to draw, not as nimble as a pistol |
| **Longhorn Slug Gun** (`slug`) | real ideas | pump and self-loading shotguns | 28 | 9 | as before | One heavy hit out to middle range | No spread to help you, you have to aim |
| **Runner Light Kit** (`assault`) | real ideas | machine guns | 46 | 10 | as before | A machine gun you can attack with | Half the rounds, more kick |
| **Mountain Scout** (`scout`) | real ideas | bolt-action snipers | 35 | 7 | as before | Quick on foot and quick to swap to | The distance for a one-shot kill is halved, first shot less exact |
| **Heavy Monster** (`monster`) | made up | AR family rifles | 20 | 20 | as before | Three hits in its first range, the strongest single shot of its family | Slow, heavy, few rounds |
| **Kodiak Bear** (`kodiak`) | made up | AK family rifles | 14 | 20 | as before | Very strong shots, and more rounds than the Monster | Kicks sideways too, hard to hold |
| **Cyclone** (`cyclone`) | made up | AR family rifles, machine guns | 64 | 24 | Starts at 50% of its rate, full speed in 0.85 s | At full speed nothing fires faster | Very slow in the first second, and it wanders more the faster it goes |
| **Overcharge** (`over`) | made up | rifles and marksman rifles | 99 | 26 | Hold 0.4 s for each shot. 4 shots in a row before it overheats, then 2 s of rest | One full charge to the chest is enough | Has to charge before every shot, and wait when hot |
| **Twinstrike** (`twin`) | made up | AK family rifles, classic submachine guns | 31 | 22 | Two rounds at once every time | Up close both hit, stronger than before | Eats twice the ammunition, far away only one hits |
| **Splitter** (`split`) | made up | battle rifles, marksman rifles, modern rifles | 55 | 25 | Divides into 3 pieces at 16 m, 45% each | Easy to hit with at a distance, even one piece hurts | Weaker than the original before it divides |
| **Pinball** (`rico`) | made up | pistols, shotguns, modern submachine guns | 68 | 21 | 2 bounces, 80% of the power left after each | Shoots round corners if you can read the angle | Goes through nothing, weaker in a straight line |
| **Hyperburst** (`hyper`) | made up | rifles outside the AR and AK families, modern submachine guns | 67 | 23 | 6 rounds a burst, then 0.56 s of rest | If all of them hit, it is over at once | Miss and you wait. Empties magazines quickly |
| **Echo Chamber** (`echo`) | made up | snipers and marksman rifles | 81 | 27 | Fires again along the same line after 0.34 s at 62% | Someone who stands still is hit twice, and so is whoever steps into the line | The first shot alone is not enough. Those who move in time live |

325 of the 421 guns that could take a kit have at least one (825 pairs). The other 96 have none: every revolver, double-barrelled guns, some unusual submachine guns, and all of PCM's own fictional guns, which have mechanisms of their own.

Not made from the list of ideas: Gravity Core, Phantom, Wildcard, a bullpup conversion and a revolver conversion.

## How it works

- **Same gun, same id.** A kit is stored like any other part (`xam`), so saved builds and loadouts from before are untouched, and builds with a kit are saved the usual way.
- **Shape.** A kit changes the gun's specification before it is put together: barrel, handguard, stock, feed, muzzle and plates, all placed from that gun's own measures. The sight line stays where it was. A front sight that loses its foot gets a new one.
- **Parts it replaces** come off when the kit is fitted, and their slots close and say why. Sights, lasers and everything else stay.
- **Finish.** Every kit has its own colours and surfaces: coloured anodising, cast iron, sand coating, woven carbon, ceramic, bare machined steel, heat-coloured titanium, colour-hardened steel. No two kits for the same gun share a main colour. Camouflage goes over the main surfaces; bare steel, titanium and lit pieces stay visible. The existing per-region camouflage choices (receiver, handguard, stock, magazine) work on kits; there is no extra region for kit panels.
- **Sound.** Each kit changes the powder charge, bore and speed that the shot is calculated from.
- **Movement.** Reloading, aiming and inspecting use the gun's own movements with the kit's real magazine and times. New: turning barrels, lights that follow the charge, and the gun coming apart and closing again in the Gunsmith. No other new hand movements were made.
- **Unlocking** uses the weapon level that already exists.

## Balance

Seconds to a kill, median over all guns a kit fits. Every shot is assumed to hit the body, so this compares a gun with itself; it does not say how it plays.

| Kit | Near: before → with kit | Far: before → with kit |
|---|---|---|
| Shortstop PDW | 0.38 → 0.4 | 0.46 → 0.6 |
| Hushline Integral | 0.33 → 0.43 | 0.52 → 0.73 |
| Longsight Precision | 0.36 → 0.37 | 0.46 → 0.46 |
| Pack Mule Support | 0.38 → 0.4 | 0.47 → 0.46 |
| Breachmaker | 0.38 → 0.25 | 0.38 → 0.76 |
| Sidecar Carbine | 0.54 → 0.44 | 0.85 → 0.5 |
| Longhorn Slug Gun | 0 → 0 | 1.39 → 1.57 |
| Runner Light Kit | 0.35 → 0.33 | 0.36 → 0.39 |
| Mountain Scout | 0.95 → 1.2 | 0.99 → 1.2 |
| Heavy Monster | 0.38 → 0.33 | 0.46 → 0.38 |
| Kodiak Bear | 0.36 → 0.32 | 0.47 → 0.34 |
| Cyclone | 0.36 → 0.48 | 0.38 → 0.51 |
| Overcharge | 0.37 → 0.4 | 0.48 → 0.4 |
| Twinstrike | 0.31 → 0.27 | 0.53 → 0.55 |
| Splitter | 0.46 → 0.38 | 0.48 → 0.96 |
| Pinball | 0.28 → 0.38 | 1.08 → 1.17 |
| Hyperburst | 0.33 → 0.2 | 0.5 → 0.88 |
| Echo Chamber | 0.52 → 0.69 | 0.68 → 1 |

"Near" is about 12 m for rifles and 5 to 30 m for other classes, "far" about 40 m (14 to 80 m). A check makes sure that every kit costs something on every gun, and that none brings a time under 0.15 s where there was none before.
