# REALISM operations archive (v4.23)

Every arena, legacy map, MERIDIAN stage and breach map of REALISM belongs to one operation, with a date, a local hour, a time zone, a place, a duration and an objective. All of it stands in `js/rlm_ops.js`; nothing about a mission is written anywhere else.

- **Places are real, events are not.** Towns, coordinates and time zones are real. Operations, forces and everything that happens are invented. No place with a present war is used.
- **Canon.** REALISM belongs to the timeline of PCM. It follows the soldiers and units of `rlm_factions_data.js`, never class 49 or the player, and retells nothing of Brawl or the campaign.
- **Not one story.** Operations are linked only where one really leads to, supports, or distracts from another (`LINK`). Training stands apart (`TR`).
- **Ids.** `OP-261/02` is the second mission of operation 261. Map keys are the old ones; saves are not touched.
- **Status** is worked out against `ASOF` in `rlm_ops.js`, not against the clock of the device.
- **The map** (`js/rlm_world.js`, loaded only when it is opened) is drawn from Natural Earth 1:50m, public domain, through world-atlas. Borders are as that source draws them and state no position.
- **After dark** a mission moves to its night phase, so what is drawn dark also has a dark hour.

Where it is seen: launcher (แฟ้มปฏิบัติการ), the arena menu, MERIDIAN and breach lists (แฟ้มภารกิจ), and the loading screen.

To add a map: one row in `MIS`, a place in `LOC` if it is new, then `RLMOPS.audit()` must give an empty list.

Checks: `python3 frontend/tests/rlm_ops_test.py` · `python3 frontend/tests/universe_test.py`

Limits: the archive tells, it does not change a match. Weather in the file describes the map and does not start weather events.

## Briefings (`js/rlm_brief.js`)
Every operation: the situation, what each side wants, what failure costs. Every mission: what is going on. Thai and English. `RLMBRIEF.audit()` lists what is missing.

## Missions

### EN-272 COLD CHAIN

The cold store at Liège keeps medicine and food for the whole region. Its owner has had a threatening letter and hires guards for one shift.

- **VANGUARD PMC:** Watch four doors until the shift changes.
- **SHADOW COMPANY:** Somebody pays Shadow Company to switch the cooling off for a single hour.
- **If it fails:** One hour is enough to spoil all the medicine.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 COLD CHAIN | `coldcut` | 2026-12-13 0840 | UTC+1 | LIÈGE, BELGIUM (50°38′N 5°34′E) | Keep the cold store until the shift changes |

### EN-273 TOPPING OUT

One of the buyers in the Paper Lantern ledger owns an unfinished tower in Osaka. A light is on in the top room, though no workers are there.

- **VANGUARD PMC:** Go up and see who is there before the workers return.
- **ECLIPSE DIRECTORATE:** Guard that room for one more morning.
- **If it fails:** Once the top floor is poured, the evidence will be in the concrete.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 TOPPING OUT | `steelframe` | 2026-12-22 1130 | UTC+9 | OSAKA, JAPAN (34°40′N 135°30′E) | Take both scaffolds before the workers return |

### EN-274 SILENT BELL

Both sides agreed to a truce of one night for the Christmas market at Sighișoara. Everybody kept their word until somebody fired.

- **WESTERN COALITION:** Hold the square while people leave through the town gate.
- **IRON DIRECTORATE:** The Iron Directorate believes the other side fired first, and has come to answer.
- **If it fails:** Nobody knows who fired, and nobody ever will if the market burns.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 SILENT BELL | `yule` | 2026-12-25 1750 | UTC+2 | SIGHIȘOARA, ROMANIA (46°13′N 24°47′E) | Hold the market until the civilians are out |

### EN-275 CAPTAIN’S TABLE

A passenger on the M/S Aurelia called for help by radio and then fell silent. The ship is six hours from land.

- **VANGUARD PMC:** Bring that passenger to the boat deck alive.
- **SHADOW COMPANY:** Shadow Company came aboard dressed as crew, and wants the same person.
- **If it fails:** At sea there is no relief. There is only who is on board.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 CAPTAIN’S TABLE | `aurelia` | 2026-12-27 1245 | UTC+1 | M/S AURELIA, MEDITERRANEAN SEA (39°18′N 6°12′E) | Bring the passenger to the boat deck |

### OP-258 MERIDIAN

The only road out of the valley is closed by Directorate posts. Several thousand villagers are trapped, food will last less than a week, and snow will shut the pass in five days.

- **WESTERN COALITION:** Open the road stretch by stretch from the village to the town, then hold it until the last civilian truck is through.
- **IRON DIRECTORATE:** Play for time until the snow arrives. If the road closes by itself, the valley is theirs without a shot.
- **If it fails:** If this fails there is no way out before spring.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 FIRST HOUSE | `M:m1` | 2026-11-18 0640 | UTC+1 | MEDZILABORCE, SLOVAKIA (49°16′N 21°54′E) | Search the houses and destroy the store at the mouth of the road |
| 01 FIRST HOUSE | `L:vill` | 2026-11-18 0640 | UTC+1 | MEDZILABORCE, SLOVAKIA (49°16′N 21°54′E) | Search the houses and destroy the store at the mouth of the road |
| 02 MOTOR POOL | `M:m2` | 2026-11-19 1015 | UTC+1 | SNINA, SLOVAKIA (48°59′N 22°09′E) | Hold three points of the repair yard at once |
| 02 MOTOR POOL | `L:yard` | 2026-11-19 1015 | UTC+1 | SNINA, SLOVAKIA (48°59′N 22°09′E) | Hold three points of the repair yard at once |
| 03 LONG VIEW | `M:m3` | 2026-11-20 1430 | UTC+1 | HUMENNÉ, SLOVAKIA (48°56′N 21°55′E) | Keep the roofs while the convoy passes |
| 03 LONG VIEW | `L:roof` | 2026-11-20 1430 | UTC+1 | HUMENNÉ, SLOVAKIA (48°56′N 21°55′E) | Keep the roofs while the convoy passes |
| 04 LAST STORE | `M:m4` | 2026-11-21 2110 | UTC+1 | HUMENNÉ, SLOVAKIA (48°56′N 21°55′E) | Hold the freight hall until the last truck has left |
| 04 LAST STORE | `L:ware` | 2026-11-21 2110 | UTC+1 | HUMENNÉ, SLOVAKIA (48°56′N 21°55′E) | Hold the freight hall until the last truck has left |
| 05 CLOSING TIME | `M:m5` | 2026-11-22 0550 | UTC+1 | SNINA, SLOVAKIA (48°59′N 22°09′E) | The last man shuts the gate of the corridor |

### OP-259 LOW CURRENT

A coastal radar went dark for a night. By morning the explosives of a quarry were gone, and then the lights of Lisbon began to flicker. Somebody is using the dark to hide three trucks on their way to the border.

- **WESTERN COALITION:** Follow the blackouts back to whoever ordered them, and stop the three trucks before they leave the country.
- **SHADOW COMPANY:** Shadow Company is paid to get a cargo to a harbour. The dark city is a curtain, not the target.
- **If it fails:** If the trucks pass the border, nobody will know what was in them.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 DARK SCREEN | `L:night` | 2026-11-24 2240 | UTC+0 | PENICHE, PORTUGAL (39°22′N 9°23′W) | Go and see why the radar went dark |
| 02 EMPTY SHELF | `L:quarry` | 2026-11-25 0920 | UTC+0 | ESTREMOZ, PORTUGAL (38°50′N 7°35′W) | Retake the explosives store before it leaves the quarry |
| 03 LOAD SHEDDING | `L:powerstation` | 2026-11-26 0510 | UTC+0 | SETÚBAL, PORTUGAL (38°31′N 8°53′W) | Keep the turbine hall running |
| 04 STALLED TRAIN | `L:metro` | 2026-11-26 0605 | UTC+0 | LISBON, PORTUGAL (38°43′N 9°08′W) | Get people off the trains stopped by the blackout |
| 05 THIRD COURTYARD | `L:oldquarter` | 2026-11-27 1650 | UTC+0 | LISBON, PORTUGAL (38°43′N 9°08′W) | Search the old quarter for the leader of the cell |
| 06 LAST LANE | `L:checkpoint` | 2026-11-28 0710 | UTC+0 | ELVAS, PORTUGAL (38°53′N 7°10′W) | Stop three trucks before they cross the border |

### OP-261 OPEN MANIFEST

The trucks that got past Elvas unloaded at Rotterdam. One container is on no ship’s list. The insurer does not want it in the news and has hired Vanguard.

- **VANGUARD PMC:** Find the number, find the box, and open it before anybody lifts it aboard.
- **SHADOW COMPANY:** Shadow Company has to get the cargo out in time for the ship, and has already sent the most important part ahead in a parcel van.
- **If it fails:** Inside is a waybill that says who the buyers are. If the ship sails, it goes too.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 FORWARDING ADDRESS | `movingday` | 2026-12-02 1010 | UTC+1 | LEIDEN, NETHERLANDS (52°10′N 4°29′E) | Find a file in a house that is being moved out of |
| 02 STACKED DECK | `yard` | 2026-12-03 1440 | UTC+1 | ROTTERDAM, NETHERLANDS (51°57′N 4°03′E) | Find one numbered box among a thousand |
| 03 SAME DAY DELIVERY | `nightfreight` | 2026-12-04 0200 | UTC+1 | LIÈGE, BELGIUM (50°38′N 5°34′E) | Follow the part that left with a parcel van |
| 04 LOOSE CARGO | `chaos` | 2026-12-04 1610 | UTC+1 | ROTTERDAM, NETHERLANDS (51°57′N 4°03′E) | Open the box before the others lift it aboard |
| 05 END OF THE LINE | `lastbus` | 2026-12-05 1625 | UTC+1 | LIÈGE, BELGIUM (50°38′N 5°34′E) | Pick up the driver who is willing to talk |
| 06 HIGH WIRE | `roofs` | 2026-12-05 1640 | UTC+1 | BRUSSELS, BELGIUM (50°51′N 4°21′E) | Cut the mast that keeps warning the other side |

### OP-262 PAPER LANTERN

The waybill points to buyers in Japan. A clerk in Kobe keeps the real ledger and wants to sell it, but the Eclipse Directorate reached the city a day earlier.

- **VANGUARD PMC:** Pay, take the ledger, and bring the clerk safely to the harbour.
- **ECLIPSE DIRECTORATE:** The Eclipse Directorate does not want the ledger. It wants nobody to read it.
- **If it fails:** The ledger holds four addresses in Europe. Several later operations begin on that page.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 WET INK | `inkrain` | 2026-12-06 1650 | UTC+9 | KOBE, JAPAN (34°41′N 135°11′E) | Buy the ledger from a clerk before the rain stops |
| 02 PAPER SIGN | `neon` | 2026-12-06 1930 | UTC+9 | OSAKA, JAPAN (34°40′N 135°30′E) | Bring the clerk across the night district |
| 03 RED LANTERN | `lanternline` | 2026-12-07 1855 | UTC+9 | OSAKA, JAPAN (34°40′N 135°30′E) | Clear the way below the tracks to the harbour |

### OP-263 HARD WATER

The box at Rotterdam has been opened, and what was in it is gone. Shadow Company is moving it out along the coast a little at a time. The Coalition takes over and shuts one harbour after another.

- **WESTERN COALITION:** Close harbours, works and small landings until there is no way left to the North Sea.
- **SHADOW COMPANY:** Find the gaps in the line, and strike back at the naval base so that the Coalition has to pull its ships.
- **If it fails:** One gap is enough for everything to vanish at sea.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 BLACK WATER | `tideline` | 2026-12-07 0750 | UTC+1 | ANTWERP, BELGIUM (51°17′N 4°20′E) | Hold the crane walk before the ship sails |
| 02 IRON COLLAR | `district` | 2026-12-08 1430 | UTC+1 | LIÈGE, BELGIUM (50°38′N 5°34′E) | Seal the factory district where the cargo is kept |
| 03 FIRED CLAY | `kilnside` | 2026-12-09 0810 | UTC+1 | BOOM, BELGIUM (51°05′N 4°22′E) | Close the landing that has no customs house |
| 04 SEA WALL | `breakwater` | 2026-12-10 0820 | UTC+1 | DEN HELDER, NETHERLANDS (52°58′N 4°46′E) | Hold the naval base against the counter-attack |

### OP-264 SAND LEDGER

A Coalition transport helicopter came down near Nizwa. The crew survived and is hiding in the town. Nobody has found the code book yet.

- **WESTERN COALITION:** Bring the crew home, then run down the convoy that carries the code book into the desert.
- **IRON DIRECTORATE:** The Iron Directorate has to send the codes from the antenna field, or drive them out by hand.
- **If it fails:** If the codes get out, every order along the northern line can be read.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 SAFE RETURN | `rotorfall` | 2026-12-10 1350 | UTC+4 | NIZWA, OMAN (22°56′N 57°32′E) | Bring the crew out of the town |
| 02 LONG SIGNAL | `dustline` | 2026-12-11 1310 | UTC+4 | HAIMA, OMAN (19°58′N 56°17′E) | Shut the antenna field before the code is sent |
| 03 GOLDEN STEP | `temple` | 2026-12-12 1510 | UTC+4 | SHISR, OMAN (18°16′N 53°39′E) | Take the high ground above the road |
| 04 RED LEDGE | `canyon` | 2026-12-13 1420 | UTC+4 | WADI GHUL, OMAN (23°10′N 57°12′E) | Stop the convoy at the bridges |
| 05 DEEP WELL | `dustbore` | 2026-12-14 1440 | UTC+4 | MARMUL, OMAN (18°08′N 55°11′E) | Take the rig where the convoy refuels |

### OP-265 HIGH WATERSHED

This morning the desert needs a sky without Directorate aircraft, so Vanguard has been hired to make trouble on the other side of the continent.

- **VANGUARD PMC:** Silence four guns on the ridge, loudly enough for the aircraft to come this way.
- **IRON DIRECTORATE:** Keep the guns. They are the only strongpoint on the plateau.
- **If it fails:** If nobody falls for it, the teams in the desert will be seen from the air.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 UNDER HILL | `flakridge` | 2026-12-11 0905 | UTC+7 | BOLAVEN PLATEAU, LAOS (15°12′N 106°24′E) | Silence four guns |

### OP-266 WINTER ARCHIVE

Below the mountain at Andermatt lie research records about time that does not run evenly, kept as two separate sets. Cameras show somebody walking in and out of the lowest level every night. The book has no name for him.

- **WESTERN COALITION:** Find that person, move both sets of records, and shut the chamber for good.
- **ECLIPSE DIRECTORATE:** The Eclipse Directorate needs a copy of both sets. One alone cannot be read.
- **If it fails:** With both, anybody could build the same chamber.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 COLD LAMP | `bunker` | 2026-12-09 0600 | UTC+1 | ANDERMATT, SWITZERLAND (46°38′N 8°35′E) | Find the one whose name is not in the book |
| 02 CLEAN ROOM | `lab` | 2026-12-14 0920 | UTC+1 | ANDERMATT, SWITZERLAND (46°38′N 8°35′E) | Protect the first set of records |
| 03 LAST HEATER | `coldfront` | 2026-12-19 1025 | UTC+1 | JUNGFRAUJOCH, SWITZERLAND (46°33′N 7°59′E) | Reach the second set before the blizzard |
| 04 SECOND CLOCK | `parallax` | 2026-12-28 0830 | UTC+1 | ANDERMATT, SWITZERLAND (46°38′N 8°35′E) | Shut down the chamber where time runs slow |

### OP-267 WHITE LINE

The code book is lost and the Iron Directorate knows its plans are being read. It has moved into the Carpathians and tries one border post after another.

- **WESTERN COALITION:** Hold the passes until Christmas, then cut the railway at Iași that feeds the whole line.
- **IRON DIRECTORATE:** Find the weakest post, then send tanks across at Giurgiu while everybody looks at the mountains.
- **If it fails:** If the passes break, there is no other line between the mountains and the capital.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 GREEN IRON | `ivyworks` | 2026-12-16 1015 | UTC+2 | HUNEDOARA, ROMANIA (45°45′N 22°54′E) | Slip in and count the other side’s vehicles |
| 02 WHITE GATE | `snow` | 2026-12-17 1105 | UTC+2 | PRISLOP PASS, ROMANIA (47°37′N 24°51′E) | Hold the pass for a day |
| 03 FIRST FROST | `pineline` | 2026-12-18 0745 | UTC+2 | VATRA DORNEI, ROMANIA (47°21′N 25°22′E) | Keep two trenches in front of the border |
| 04 EMPTY STREET | `deadcity` | 2026-12-23 1430 | UTC+2 | COPȘA MICĂ, ROMANIA (46°07′N 24°14′E) | Enter the dead city while a second force strikes at Giurgiu |
| 05 BURNING BELL | `burntborder` | 2026-12-23 1540 | UTC+2 | GIURGIU, ROMANIA (43°54′N 25°58′E) | Close the crossing used by the tanks |
| 06 LATE ARRIVAL | `grandcurve` | 2026-12-26 1350 | UTC+2 | IAȘI, ROMANIA (47°10′N 27°34′E) | Take the station before the supply train comes in |

### OP-268 STORM GLASS

A great storm is coming to a coast that has only just been closed. Patrol boats have to run for harbour. One radar at Hanstholm still sees the sea.

- **WESTERN COALITION:** Keep the radar alive until the storm is over, then dive into the drowned mall whose wall the waves have broken open.
- **SHADOW COMPANY:** Shadow Company has waited for this night. The mall under water is where the last of the cargo is hidden.
- **If it fails:** If the radar dies, nobody will know who came or went tonight.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 BROKEN MAST | `tempest` | 2026-12-15 1450 | UTC+1 | HANSTHOLM, DENMARK (57°07′N 8°37′E) | Keep the radar alive through the storm |
| 02 DROWNED FLOOR | `lowtide` | 2026-12-17 1320 | UTC+1 | HVIDE SANDE, DENMARK (56°00′N 8°08′E) | Dive into the floors the storm has opened |

### OP-269 BRIGHT ROOM

The ledger from Osaka holds four addresses in Europe. Three are buildings. The fourth is only a time, 23:59, with no date and no name.

- **WESTERN COALITION:** Follow the addresses one by one, protect the only witness who will talk, and find out where 23:59 is.
- **ECLIPSE DIRECTORATE:** The Eclipse Directorate is closing its own network ahead of everybody else. Only the last appointment stays.
- **If it fails:** Whoever keeps that appointment on New Year’s Eve will be standing among ten thousand people.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 OPEN HOUSE | `vernissage` | 2026-12-18 1410 | UTC+1 | FIESOLE, ITALY (43°49′N 11°17′E) | Find the contact at the opening |
| 02 QUIET FLOOR | `ward` | 2026-12-20 1000 | UTC+1 | BRUSSELS, BELGIUM (50°51′N 4°21′E) | Guard a witness in hospital |
| 03 STONE STAIR | `highterrace` | 2026-12-20 1520 | UTC+1 | CORNIGLIA, ITALY (44°07′N 9°43′E) | Catch the courier on the eastern road |
| 04 CHECKOUT TIME | `emberhouse` | 2026-12-29 2010 | UTC+1 | BRUSSELS, BELGIUM (50°51′N 4°21′E) | Get the papers out of a burning hotel |
| 05 FINAL MINUTE | `midnight` | 2026-12-31 2320 | UTC+1 | BRUSSELS, BELGIUM (50°51′N 4°21′E) | Stop the appointment at 23:59 in the middle of the crowd |

### OP-270 HOLLOW PROOF

An old test range is on no map. Its parts turn up in a factory, in an aircraft graveyard, and then in a capsule that falls from the sky. The whole trail points up into orbit.

- **SHADOW COMPANY:** Shadow Company is hired to collect every part on a list. Nobody says what for.
- **ECLIPSE DIRECTORATE:** The Eclipse Directorate is ordered to erase the same trail before anybody can put it together.
- **If it fails:** Both sides may have the same employer. Whoever knows is on a station that is about to be lost.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 PAINTED HOUSE | `site09` | 2026-12-16 1140 | UTC+8 | KUALA SELANGOR, MALAYSIA (3°20′N 101°15′E) | Collect the parts left in the model village |
| 02 FAULT LINE | `fracture` | 2026-12-21 1420 | UTC+5 | KARAGANDA, KAZAKHSTAN (49°48′N 73°06′E) | Find out for whom the works is still producing |
| 03 LAST CALL | `wingfall` | 2026-12-24 1535 | UTC−8 | MOJAVE, UNITED STATES (35°03′N 118°10′W) | Search the hull of an aircraft without a registration |
| 04 SPLASHDOWN | `touchdown` | 2026-12-30 1510 | UTC+10:30 | WOOMERA, AUSTRALIA (31°12′S 136°49′E) | Reach the capsule before the others |
| 05 HIGH GROUND | `orbit` | 2027-01-18 1200 | UTC+0 | STATION AURIGA, LOW ORBIT (412 KM ALT) | Go up to the station that sent the capsule |
| 06 LAST STATION | `laststation` | 2027-01-19 0610 | UTC+0 | STATION AURIGA, LOW ORBIT (412 KM ALT) | Take the command centre before the station is lost |
| 07 DEAD ORBIT | `graveside` | 2027-01-22 0940 | UTC+0 | KEEL YARD, LOW ORBIT (412 KM ALT) | Find out who ordered the ship without a name |

### OP-271 DOOR LIST

The Coalition wants no news before the year is out, so searching the buildings on the Fiesole list falls to Vanguard. Quietly in and out, one a night.

- **VANGUARD PMC:** Reach the papers before they burn, and let the neighbours sleep.
- **ECLIPSE DIRECTORATE:** The Eclipse Directorate has left a few guards in each. Their orders are to burn everything if a door opens.
- **If it fails:** Each house keeps one page of the answer. With one missing it cannot be read.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 KITCHEN DOOR | `B:rst` | 2026-12-19 2140 | UTC+1 | BRUSSELS, BELGIUM (50°51′N 4°21′E) | Clear the restaurant used as a letter box |
| 02 THIRD BELL | `B:apt` | 2026-12-20 0530 | UTC+1 | BRUSSELS, BELGIUM (50°51′N 4°21′E) | Enter the flat before dawn |
| 03 NIGHT CLEANER | `B:ofc` | 2026-12-21 0215 | UTC+1 | LIÈGE, BELGIUM (50°38′N 5°34′E) | Search the office while it stands empty |
| 04 SPARE KEY | `B:hse` | 2026-12-22 2305 | UTC+1 | LEIDEN, NETHERLANDS (52°10′N 4°29′E) | The last house on the list |

### OP-276 TIDE TABLE

Divers have found a timetable in the drowned mall at Hvide Sande: the tides of five places, four in Europe and one in Thailand, each hour with the same mark beside it.

- **WESTERN COALITION:** Be at every place on time and pick up what was left there before the water changes.
- **SHADOW COMPANY:** Shadow Company has a copy, and it was they who left the things there.
- **If it fails:** Each thing is carried off by the water a few minutes after its hour.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 LAST TRAIN | `floodline` | 2026-12-20 1115 | UTC+1 | HAMBURG, GERMANY (53°33′N 9°59′E) | Search the sunken train before the other side does |
| 02 FOUR BASINS | `pressure` | 2026-12-22 0930 | UTC+1 | GOTHENBURG, SWEDEN (57°43′N 11°58′E) | Keep the pumps running for the city |
| 03 LATE CHECK-IN | `undertow` | 2026-12-24 1420 | UTC+0 | LAGOS, PORTUGAL (37°06′N 8°40′W) | Find the one guest who has not left the resort |
| 04 OPEN CHANNEL | `deepsignal` | 2026-12-27 0805 | UTC+1 | BERGEN, NORWAY (60°23′N 5°19′E) | Find out who has tapped the sea cable |
| 05 SECOND FLOOR | `highwater` | 2026-12-29 1540 | UTC+7 | NAKHON SI THAMMARAT, THAILAND (8°26′N 99°58′E) | Reach the last address before the water falls |

### OP-277 AFTERSHOCK

An earthquake has stopped São Paulo. The Aurora tower is cracked from its base. On its upper floors is an Eclipse record room that nobody knew about.

- **WESTERN COALITION:** The Coalition comes at the request of civil defence and has to get the record drives out before the tower falls.
- **ECLIPSE DIRECTORATE:** The Eclipse Directorate only has to keep everybody out. The tower will destroy the evidence for them.
- **If it fails:** The tower has only minutes left. Both sides will hear the siren at the same time.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 LAST FLOOR | `aftershock` | 2026-12-28 1035 | UTC−3 | SÃO PAULO, BRAZIL (23°33′S 46°38′W) | Take the tower before the sirens start |

### OP-278 LONG LEASE

The Aurora drives hold nine leases, in six countries and in Antarctica. Every room is rented for a hundred years and paid in full. Nobody knows what is in them.

- **WESTERN COALITION:** Reach one room after another, take what is there, and find out who signed.
- **ECLIPSE DIRECTORATE:** The Eclipse Directorate knows that the list is out and is clearing the rooms from both ends of it.
- **If it fails:** What lies in the rooms belongs together. With one piece missing nobody will know what it was.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 DEEP SAND | `sandhouse` | 2027-01-03 0940 | UTC+2 | KOLMANSKOP, NAMIBIA (26°42′S 15°14′E) | Find the attic the sand has not reached |
| 02 ONE ROOF | `tulou` | 2027-01-05 1530 | UTC+8 | TIANLUOKENG, CHINA (24°35′N 117°04′E) | Search the store rooms upstairs before the others do |
| 03 COLD ENGINE | `icebound` | 2027-01-07 1210 | UTC+7 | DIKSON, RUSSIA (73°31′N 80°33′E) | Board the ship and take the log from the bridge |
| 04 GREY SUGAR | `ashfall` | 2027-01-09 0720 | UTC+7 | LUMAJANG, INDONESIA (8°08′S 113°13′E) | Hold the mill until the lorry is out of the ash |
| 05 LAST FLIGHT | `whiteout` | 2027-01-12 1400 | UTC+13 | POLAR PLATEAU, ANTARCTICA (88°12′S 0°30′E) | Go down the core tunnel and bring up the box that is not ice |
| 06 READING ROOM | `rotunda` | 2027-01-14 1030 | UTC−5 | WASHINGTON, D.C., UNITED STATES (38°53′N 77°01′W) | Reach the gallery of the west reading room before the file is moved |
| 07 THREE LEVELS | `crosstown` | 2027-01-16 0815 | UTC−5 | NEW YORK CITY, UNITED STATES (40°43′N 74°00′W) | Close all three levels of the crossing |
| 08 EVERY SCREEN | `timessquare` | 2027-01-17 1850 | UTC−5 | NEW YORK CITY, UNITED STATES (40°46′N 73°59′W) | Take the control room below the news tower in time |
| 09 ROUND TABLE | `piccadilly` | 2027-01-20 1620 | UTC+0 | LONDON, UNITED KINGDOM (51°31′N 0°08′W) | Hold the circus and the station hall until the signatory is caught |

### OP-279 RED ZONE

A fire has burnt in the old forbidden zone near Verdun for three days. It laid bare trenches, a pillbox and a cellar that is on no map. In the first night a chest vanished from it.

- **WESTERN COALITION:** Search the wood before the rain comes, then catch the chest before it leaves the capital.
- **SHADOW COMPANY:** Shadow Company is paid to carry the chest. All they were told is not to open it.
- **If it fails:** The seal on the chest is the one on the nine leases. If it is lost, everything ends here.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 OLD GROUND | `cinder` | 2027-01-22 1640 | UTC+1 | VERDUN, FRANCE (49°13′N 5°26′E) | Search the pillbox and keep everybody else out of the trenches |
| 02 EIGHT AVENUES | `etoile` | 2027-01-25 1110 | UTC+1 | PARIS, FRANCE (48°52′N 2°18′E) | Close all eight avenues until the chest is found |

### OP-280 RECALL

The training camp was sent five floor plans without a sender. Each one is exact down to the desk drawers. The engineers have built them all, and no town in the world has such buildings.

- **WESTERN COALITION:** Go in first, write down everything that differs from the plan, and let nobody carry anything out.
- **SHADOW COMPANY:** Shadow Company wants the original drawings, because the paper is the same as in the Paris chest.
- **If it fails:** Three soldiers say they have been here before. The buildings were finished yesterday.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 SEVENTEEN | `calder` | 2027-02-02 1730 | UTC+1 | THUN, SWITZERLAND (46°45′N 7°37′E) | Clear the building room by room and learn what the plan was drawn from |
| 02 LAST ORDERS | `vesper` | 2027-02-04 1815 | UTC+1 | THUN, SWITZERLAND (46°45′N 7°37′E) | Hold the floor and both sides of the gallery |
| 03 AFTER CLOSING | `vesperx` | 2027-02-06 0940 | UTC+1 | THUN, SWITZERLAND (46°45′N 7°37′E) | Search the same building in the state the second plan describes |
| 04 THE CLIMB | `laurels` | 2027-02-09 1610 | UTC+1 | THUN, SWITZERLAND (46°45′N 7°37′E) | Reach the upper hall before the other side |
| 05 LOOSE PAGES | `archive` | 2027-02-11 1120 | UTC+1 | THUN, SWITZERLAND (46°45′N 7°37′E) | Find the page that says who drew the plans |

### OP-281 RUNNING BULLET

The chest in Paris was empty. What was in it is aboard an express that does not stop on the way. A squad has been sitting among the passengers since the first station, its weapons in the bags at their feet.

- **WESTERN COALITION:** Take the train carriage by carriage, from the back to the front, before the last tunnel.
- **SHADOW COMPANY:** Shadow Company holds the locomotive. All they need is that it does not stop before the end of the line.
- **If it fails:** If the train arrives, the goods change hands once more and nobody will know where they went.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 EXPRESS | `bullet` | 2027-02-18 0740 | UTC+1 | UELZEN, GERMANY (52°58′N 10°34′E) | Take the train before it reaches the end of the line, and find what was in the chest |

### OP-282 DEEP EARTH

The papers from the train point to one mountain. Under an old quarry lie a cave five floors deep and an installation that still has power. The squad goes in on ropes through the opening in the roof.

- **WESTERN COALITION:** Reach the lowest floor before the goods are moved out.
- **SHADOW COMPANY:** Shadow Company has orders to shut the blast door and gain time.
- **If it fails:** Whoever built this knew of the chest before anybody else. If this fails there is no other address to follow.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 DEEP EARTH | `deepearth` | 2027-02-27 1030 | UTC+1 | JULIAN ALPS, SLOVENIA (46°23′N 13°37′E) | Get down to the lowest floor and find out what is kept there |

### OP-349 GLASS VILLAGE

Blacksite 09 has not answered for forty minutes. The roof over its hall stands open, and nobody ever pulled down the old village inside.

- **WESTERN COALITION:** The Western Coalition has to take the base back with every prototype before anybody learns that it exists.
- **ECLIPSE DIRECTORATE:** The Eclipse Directorate received its order of 2026 once more, not one word changed.
- **If it fails:** The containment system of the base has begun to count by itself, and neither side knows what it contains.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 SECOND DIG | `blacksite` | 2061-03-09 1015 | UTC+8 | KUALA SELANGOR, MALAYSIA (3°20′N 101°15′E) | Control the excavation hall and the roofs of both old houses |

### OP-350 OPEN CIRCUIT

Six places on the NEXUS plan are attacked within three weeks. All of them still run, because nobody knows how to stop one without the others.

- **WESTERN COALITION:** The Western Coalition has to keep all six running. Millions live on what these places make and do not know that they exist.
- **ECLIPSE DIRECTORATE:** The Eclipse Directorate wants to blow up nothing. It only wants all of them to stop on the same night.
- **If it fails:** If three are lost, the rest of the network shuts itself down to be safe.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 SLACK WATER | `tidecore` | 2061-04-02 1120 | UTC+0 | STROMNESS, UNITED KINGDOM (58°58′N 3°18′W) | Hold the turbine pool and both control rooms |
| 02 NO SERVICE | `linezero` | 2061-04-05 1440 | UTC+9 | NAGOYA, JAPAN (35°10′N 136°53′E) | Take both platforms before the trains leave |
| 03 NIGHT SHIFT | `swarmworks` | 2061-04-09 0915 | UTC+2 | TAMPERE, FINLAND (61°30′N 23°47′E) | Close the launch ring and both launch towers |
| 04 HARVEST | `terrace61` | 2061-04-13 1705 | UTC+8 | SINGAPORE, SINGAPORE (1°21′N 103°49′E) | Hold the garden square and the streets in the air |
| 05 COOLANT | `atoll` | 2061-04-17 1330 | UTC+5 | ADDU ATOLL, MALDIVES (0°38′S 73°06′E) | Keep the reactor pool and both dock houses |
| 06 LAST METRE | `skyhook` | 2061-04-21 1210 | UTC+0 | SÃO TOMÉ, SÃO TOMÉ AND PRÍNCIPE (0°01′N 6°31′E) | Take the anchor deck before the last climber goes up |

### TR-049 OPEN GATE

Two forces that work together more and more often share their training grounds. Everything in this calendar is practice. Nobody is shot at.

- **WESTERN COALITION:** Get new soldiers through the examination before the front, and try equipment before it is issued.
- **VANGUARD PMC:** Try the thrust pack and the simulator that customers want to buy.
- **If it fails:** Mistakes are allowed here and nowhere else.

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 DRY RUN | `killhouse` | 2026-12-01 0815 | UTC+1 | THUN, SWITZERLAND (46°45′N 7°37′E) | Rehearse entering a building |
| 02 BASIC WEEK | `camp` | 2026-12-01 1300 | UTC+1 | THUN, SWITZERLAND (46°45′N 7°37′E) | From walking to the final examination |
| 03 FIRST STEPS | `run1` | 2026-12-02 0730 | UTC+1 | THUN, SWITZERLAND (46°45′N 7°37′E) | Finish the course |
| 04 PROVING GROUND | `facility` | 2026-12-08 0900 | UTC+1 | ALMERÍA, SPAIN (36°56′N 2°22′W) | Test weapons and equipment |
| 05 SKYLINE | `run2` | 2026-12-12 1630 | UTC+1 | BRUSSELS, BELGIUM (50°51′N 4°21′E) | Finish the course over the roofs |
| 06 EVENT YARD | `evlab` | 2026-12-16 1000 | UTC+1 | ALMERÍA, SPAIN (36°56′N 2°22′W) | Try out events in the field |
| 07 LONG STRIDE | `thrustyard` | 2026-12-21 0930 | UTC+1 | ALMERÍA, SPAIN (36°56′N 2°22′W) | Trials of the thrust pack |
| 08 OPEN LOOP | `glitch` | 2027-01-03 0900 | UTC+1 | ZARAGOZA, SPAIN (41°39′N 0°59′W) | Exercise in the simulator |
| 09 VERTICAL ASCENT | `ascent` | 2027-01-04 1000 | UTC+1 | ZARAGOZA, SPAIN (41°39′N 0°59′W) | Climb as high as you can |
