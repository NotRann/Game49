# AFTERMARKET kits

Version 4.06. One new slot in the Gunsmith and in the loadout screen of a running match: a whole kit that turns a gun into another one. Kits work in ARENA FPS and the firing range. REALISM LEGACY does not read them, and other people's and computer players' guns stay as they come from the factory.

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
| **Long Rider Carbine** (`rider`) | real ideas | revolvers | 12 | 6 | as before | Steady and far-reaching like a rifle, as strong as ever | Slow to load and to raise, no more rounds than before |
| **Phantom** (`phantom`) | made up | submachine guns, self-loading pistols | 81 | 15 | Crouch still for 1.3 s and enemies far away cannot see you until you fire or run | Real ambushes, quick to raise, quick on foot | Weaker, smaller magazine. Move fast or fire and you are seen again |
| **Gravity Core** (`gravity`) | made up | shotguns | 37 | 28 | Draws enemies within 3.6 m toward the point of impact. One core a shot | Pulls people out of cover and together for your team | One core a shot, weaker than a real slug |
| **Wildcard** (`wild`) | made up | pistols and submachine guns, revolvers too | 61 | 17 | Three cards a round: heavy, half as strong again · spread, five pieces · bounce, twice | Read the cards and you hold three guns in one | You cannot pick the card, you have to wait for it |
| **Heavy Monster** (`monster`) | made up | AR family rifles | 20 | 20 | as before | Three hits in its first range, the strongest single shot of its family | Slow, heavy, few rounds |
| **Kodiak Bear** (`kodiak`) | made up | AK family rifles | 14 | 20 | as before | Very strong shots, and more rounds than the Monster | Kicks sideways too, hard to hold |
| **Cyclone** (`cyclone`) | made up | AR family rifles, machine guns | 64 | 24 | Starts at 50% of its rate, full speed in 0.85 s | At full speed nothing fires faster | Very slow in the first second, and it wanders more the faster it goes |
| **Overcharge** (`over`) | made up | rifles and marksman rifles | 99 | 26 | Hold 0.4 s for each shot. 4 shots in a row before it overheats, then 2 s of rest | One full charge to the chest is enough | Has to charge before every shot, and wait when hot |
| **Twinstrike** (`twin`) | made up | AK family rifles, classic submachine guns | 28 | 22 | Two rounds at once every time | Up close both hit, stronger than before | Eats twice the ammunition, far away only one hits |
| **Splitter** (`split`) | made up | battle rifles, marksman rifles, modern rifles | 55 | 25 | Divides into 3 pieces at 16 m, 45% each | Easy to hit with at a distance, even one piece hurts | Weaker than the original before it divides |
| **Pinball** (`rico`) | made up | pistols, shotguns, modern submachine guns | 68 | 21 | 2 bounces, 80% of the power left after each | Shoots round corners if you can read the angle | Goes through nothing, weaker in a straight line |
| **Hyperburst** (`hyper`) | made up | rifles outside the AR and AK families, modern submachine guns | 67 | 23 | 6 rounds a burst, then 0.56 s of rest | If all of them hit, it is over at once | Miss and you wait. Empties magazines quickly |
| **Echo Chamber** (`echo`) | made up | snipers and marksman rifles | 81 | 27 | Fires again along the same line after 0.34 s at 62% | Someone who stands still is hit twice, and so is whoever steps into the line | The first shot alone is not enough. Those who move in time live |

371 of the 421 guns that could take a kit have at least one (1,013 pairs). The other 50 have none: double-barrelled guns whose shape leaves no room, some unusual submachine guns, and most of PCM's own fictional guns, which have mechanisms of their own.

Not made from the list of ideas: a bullpup conversion. It would need the hands, the reload and the magazine well to move behind the grip on every gun, and none of that follows by itself.

## How it works

- **Same gun, same id.** A kit is stored like any other part (`xam`), so saved builds and loadouts from before are untouched, and builds with a kit are saved the usual way.
- **Shape.** A kit changes the gun's specification before it is put together: barrel, handguard, stock, feed, muzzle and plates, all placed from that gun's own measures. The sight line stays where it was. A front sight that loses its foot gets a new one.
- **Parts it replaces** come off when the kit is fitted, and their slots close and say why. Sights, lasers and everything else stay.
- **Finish.** Everything a kit adds is moulded in one white-grey plastic, and about nine pairs in ten have at least one part you can look into: the shells round the barrel, the plates, the box magazines (with the rounds that are really left in them), the suppressor with its baffles. Bores, barrels, screws, springs and rubber stay metal and rubber, coils and lights stay lit. The gun under the kit keeps its own finish, so you see at once what was added. In version 4.05 each kit had a colour of its own; that was changed on request before it was ever published. In other players' hands the see-through parts are drawn closed, which is cheaper.
- **Camouflage** goes over the plastic. The plates of a kit are a region of their own (receiver, handguard, stock, magazine, kit panels). A see-through part that gets a camouflage becomes closed.
- **Sound.** Each kit changes the powder charge, bore and speed that the shot is calculated from.
- **Movement.** Each kit moves in its own way when it fires, is loaded or looked at: how hard it kicks back, how the muzzle climbs and settles, dampers in the stock of the Heavy Monster that really slide, turning barrels, lights that follow the charge. This is laid over the gun's own reload; the hands do not take new holds.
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
| Long Rider Carbine | 0.4 → 0.33 | 0.76 → 0.5 |
| Phantom | 0.29 → 0.38 | 0.6 → 0.87 |
| Gravity Core | 0 → 1.04 | 1.34 → 1.04 |
| Wildcard | 0.38 → 0.33 | 0.72 → 0.78 |
| Heavy Monster | 0.38 → 0.33 | 0.46 → 0.38 |
| Kodiak Bear | 0.36 → 0.32 | 0.47 → 0.34 |
| Cyclone | 0.36 → 0.48 | 0.38 → 0.51 |
| Overcharge | 0.37 → 0.4 | 0.48 → 0.4 |
| Twinstrike | 0.32 → 0.27 | 0.53 → 0.7 |
| Splitter | 0.46 → 0.38 | 0.48 → 0.96 |
| Pinball | 0.28 → 0.38 | 1.08 → 1.17 |
| Hyperburst | 0.33 → 0.2 | 0.5 → 0.88 |
| Echo Chamber | 0.52 → 0.69 | 0.68 → 1 |

"Near" is about 12 m for rifles and 5 to 30 m for other classes, "far" about 40 m (14 to 80 m). A check makes sure that every kit costs something on every gun, and that none brings a time under 0.15 s where there was none before.

## Tests of version 4.06

All in an emulated Chromium without a graphics card, with a stepped clock. No real phone, no Safari, no frame rates, and nobody has played it yet.

| What | Result |
|---|---|
| Rules, numbers and shapes of every gun with every kit it takes | 26 checks passed |
| All 22 kits put on in a running match, fired, and their special mechanism measured; computer and phone | passed |
| World and sights while aiming (`ARENA_FPS_ADS.md`) | 17 passed |
| Gunsmith, bench, loadout, parts, optics, snipers, camouflage, languages, a whole match, LOWTIDE | passed |
| Sounds | 5 failures, none new: Akita Akimbo's reload, and three that expect an older number of weapons in a list |
| Memory: 41 guns with kits loaded three times over | the same number of shapes and textures held after each round |
| The 12 comparison scenes at low, high and extreme, before and after | same world, same light; only the gun is drawn finer |

Pictures of all guns, and of about a hundred gun and kit pairs, were looked at. Two faults were found that way and put right: a charge cell that showed loose cartridges, and the double magazine on the Bizon, which no longer gets that kit.

## Version 4.10: a kit for every gun

383 guns have one more kit that fits nothing else. It stands first in the list, marked "Only for this gun". 38 guns have none: PCM's fictional guns and the ones that already work in a way of their own (XM325, Crossbow, Akita Akimbo, Coilgun and the like).

- The ideas (name, trick, feel) are written by hand, one line a gun: `arsenal/tools/data/signature_ideas.txt`. `arsenal/tools/signature_make.sh` turns them into `arsenal/src/signature_data.js`; do not edit that file.
- `arsenal/src/signature.js` reads the tricks and writes what the screen says. `arsenal/src/arena/kitfire.js` plays them.
- No two kits share the same trick and feel, and no two share the same set of drawn parts.
- Damage is worked out by the generator so that the time to a kill stays near the gun's own. That is a model, not play: nobody has tuned it in matches yet.
- Checks: `arsenal/tools/arena_aftermarket_check.sh`, `frontend/tests/arena_signature_test.py`.

## Version 4.10: ammunition you can see

`arsenal/src/ammo_look.js` is the one table for what every kind of round looks like: case, bullet, paint, shell hull, band on the magazine. Clear magazines, belts, shell tubes, shell carriers, empties and the sample rounds beside the gun all read it. The two ammunition slots are shown as one; saved builds are unchanged. The special round of a kind that stands in both lists is shown once (REALISM LEGACY still lists all of the shared ones). Test: `frontend/tests/arena_rounds_test.py`.
