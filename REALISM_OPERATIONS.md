# REALISM operations archive (v4.22)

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

## Missions

### EN-272 COLD CHAIN

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 COLD CHAIN | `coldcut` | 2026-12-13 0840 | UTC+1 | LIÈGE, BELGIUM (50°38′N 5°34′E) | Keep the cold store until the shift changes |

### EN-273 TOPPING OUT

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 TOPPING OUT | `steelframe` | 2026-12-22 1130 | UTC+9 | OSAKA, JAPAN (34°40′N 135°30′E) | Take both scaffolds before the workers return |

### EN-274 SILENT BELL

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 SILENT BELL | `yule` | 2026-12-25 1750 | UTC+2 | SIGHIȘOARA, ROMANIA (46°13′N 24°47′E) | Hold the market until the civilians are out |

### EN-275 CAPTAIN’S TABLE

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 CAPTAIN’S TABLE | `aurelia` | 2026-12-27 1245 | UTC+1 | M/S AURELIA, MEDITERRANEAN SEA (39°18′N 6°12′E) | Bring the passenger to the boat deck |

### OP-258 MERIDIAN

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

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 DARK SCREEN | `L:night` | 2026-11-24 2240 | UTC+0 | PENICHE, PORTUGAL (39°22′N 9°23′W) | Go and see why the radar went dark |
| 02 EMPTY SHELF | `L:quarry` | 2026-11-25 0920 | UTC+0 | ESTREMOZ, PORTUGAL (38°50′N 7°35′W) | Retake the explosives store before it leaves the quarry |
| 03 LOAD SHEDDING | `L:powerstation` | 2026-11-26 0510 | UTC+0 | SETÚBAL, PORTUGAL (38°31′N 8°53′W) | Keep the turbine hall running |
| 04 STALLED TRAIN | `L:metro` | 2026-11-26 0605 | UTC+0 | LISBON, PORTUGAL (38°43′N 9°08′W) | Get people off the trains stopped by the blackout |
| 05 THIRD COURTYARD | `L:oldquarter` | 2026-11-27 1650 | UTC+0 | LISBON, PORTUGAL (38°43′N 9°08′W) | Search the old quarter for the leader of the cell |
| 06 LAST LANE | `L:checkpoint` | 2026-11-28 0710 | UTC+0 | ELVAS, PORTUGAL (38°53′N 7°10′W) | Stop three trucks before they cross the border |

### OP-261 OPEN MANIFEST

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 FORWARDING ADDRESS | `movingday` | 2026-12-02 1010 | UTC+1 | LEIDEN, NETHERLANDS (52°10′N 4°29′E) | Find a file in a house that is being moved out of |
| 02 STACKED DECK | `yard` | 2026-12-03 1440 | UTC+1 | ROTTERDAM, NETHERLANDS (51°57′N 4°03′E) | Find one numbered box among a thousand |
| 03 SAME DAY DELIVERY | `nightfreight` | 2026-12-04 0200 | UTC+1 | LIÈGE, BELGIUM (50°38′N 5°34′E) | Follow the part that left with a parcel van |
| 04 LOOSE CARGO | `chaos` | 2026-12-04 1610 | UTC+1 | ROTTERDAM, NETHERLANDS (51°57′N 4°03′E) | Open the box before the others lift it aboard |
| 05 END OF THE LINE | `lastbus` | 2026-12-05 1625 | UTC+1 | LIÈGE, BELGIUM (50°38′N 5°34′E) | Pick up the driver who is willing to talk |
| 06 HIGH WIRE | `roofs` | 2026-12-05 1640 | UTC+1 | BRUSSELS, BELGIUM (50°51′N 4°21′E) | Cut the mast that keeps warning the other side |

### OP-262 PAPER LANTERN

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 WET INK | `inkrain` | 2026-12-06 1650 | UTC+9 | KOBE, JAPAN (34°41′N 135°11′E) | Buy the ledger from a clerk before the rain stops |
| 02 PAPER SIGN | `neon` | 2026-12-06 1930 | UTC+9 | OSAKA, JAPAN (34°40′N 135°30′E) | Bring the clerk across the night district |
| 03 RED LANTERN | `lanternline` | 2026-12-07 1855 | UTC+9 | OSAKA, JAPAN (34°40′N 135°30′E) | Clear the way below the tracks to the harbour |

### OP-263 HARD WATER

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 BLACK WATER | `tideline` | 2026-12-07 0750 | UTC+1 | ANTWERP, BELGIUM (51°17′N 4°20′E) | Hold the crane walk before the ship sails |
| 02 IRON COLLAR | `district` | 2026-12-08 1430 | UTC+1 | LIÈGE, BELGIUM (50°38′N 5°34′E) | Seal the factory district where the cargo is kept |
| 03 FIRED CLAY | `kilnside` | 2026-12-09 0810 | UTC+1 | BOOM, BELGIUM (51°05′N 4°22′E) | Close the landing that has no customs house |
| 04 SEA WALL | `breakwater` | 2026-12-10 0820 | UTC+1 | DEN HELDER, NETHERLANDS (52°58′N 4°46′E) | Hold the naval base against the counter-attack |

### OP-264 SAND LEDGER

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 SAFE RETURN | `rotorfall` | 2026-12-10 1350 | UTC+4 | NIZWA, OMAN (22°56′N 57°32′E) | Bring the crew out of the town |
| 02 LONG SIGNAL | `dustline` | 2026-12-11 1310 | UTC+4 | HAIMA, OMAN (19°58′N 56°17′E) | Shut the antenna field before the code is sent |
| 03 GOLDEN STEP | `temple` | 2026-12-12 1510 | UTC+4 | SHISR, OMAN (18°16′N 53°39′E) | Take the high ground above the road |
| 04 RED LEDGE | `canyon` | 2026-12-13 1420 | UTC+4 | WADI GHUL, OMAN (23°10′N 57°12′E) | Stop the convoy at the bridges |
| 05 DEEP WELL | `dustbore` | 2026-12-14 1440 | UTC+4 | MARMUL, OMAN (18°08′N 55°11′E) | Take the rig where the convoy refuels |

### OP-265 HIGH WATERSHED

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 UNDER HILL | `flakridge` | 2026-12-11 0905 | UTC+7 | BOLAVEN PLATEAU, LAOS (15°12′N 106°24′E) | Silence four guns |

### OP-266 WINTER ARCHIVE

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 COLD LAMP | `bunker` | 2026-12-09 0600 | UTC+1 | ANDERMATT, SWITZERLAND (46°38′N 8°35′E) | Find the one whose name is not in the book |
| 02 CLEAN ROOM | `lab` | 2026-12-14 0920 | UTC+1 | ANDERMATT, SWITZERLAND (46°38′N 8°35′E) | Protect the first set of records |
| 03 LAST HEATER | `coldfront` | 2026-12-19 1025 | UTC+1 | JUNGFRAUJOCH, SWITZERLAND (46°33′N 7°59′E) | Reach the second set before the blizzard |
| 04 SECOND CLOCK | `parallax` | 2026-12-28 0830 | UTC+1 | ANDERMATT, SWITZERLAND (46°38′N 8°35′E) | Shut down the chamber where time runs slow |

### OP-267 WHITE LINE

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 GREEN IRON | `ivyworks` | 2026-12-16 1015 | UTC+2 | HUNEDOARA, ROMANIA (45°45′N 22°54′E) | Slip in and count the other side’s vehicles |
| 02 WHITE GATE | `snow` | 2026-12-17 1105 | UTC+2 | PRISLOP PASS, ROMANIA (47°37′N 24°51′E) | Hold the pass for a day |
| 03 FIRST FROST | `pineline` | 2026-12-18 0745 | UTC+2 | VATRA DORNEI, ROMANIA (47°21′N 25°22′E) | Keep two trenches in front of the border |
| 04 EMPTY STREET | `deadcity` | 2026-12-23 1430 | UTC+2 | COPȘA MICĂ, ROMANIA (46°07′N 24°14′E) | Enter the dead city while a second force strikes at Giurgiu |
| 05 BURNING BELL | `burntborder` | 2026-12-23 1540 | UTC+2 | GIURGIU, ROMANIA (43°54′N 25°58′E) | Close the crossing used by the tanks |
| 06 LATE ARRIVAL | `grandcurve` | 2026-12-26 1350 | UTC+2 | IAȘI, ROMANIA (47°10′N 27°34′E) | Take the station before the supply train comes in |

### OP-268 STORM GLASS

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 BROKEN MAST | `tempest` | 2026-12-15 1450 | UTC+1 | HANSTHOLM, DENMARK (57°07′N 8°37′E) | Keep the radar alive through the storm |
| 02 DROWNED FLOOR | `lowtide` | 2026-12-17 1320 | UTC+1 | HVIDE SANDE, DENMARK (56°00′N 8°08′E) | Dive into the floors the storm has opened |

### OP-269 BRIGHT ROOM

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 OPEN HOUSE | `vernissage` | 2026-12-18 1410 | UTC+1 | FIESOLE, ITALY (43°49′N 11°17′E) | Find the contact at the opening |
| 02 QUIET FLOOR | `ward` | 2026-12-20 1000 | UTC+1 | BRUSSELS, BELGIUM (50°51′N 4°21′E) | Guard a witness in hospital |
| 03 STONE STAIR | `highterrace` | 2026-12-20 1520 | UTC+1 | CORNIGLIA, ITALY (44°07′N 9°43′E) | Catch the courier on the eastern road |
| 04 CHECKOUT TIME | `emberhouse` | 2026-12-29 2010 | UTC+1 | BRUSSELS, BELGIUM (50°51′N 4°21′E) | Get the papers out of a burning hotel |
| 05 FINAL MINUTE | `midnight` | 2026-12-31 2320 | UTC+1 | BRUSSELS, BELGIUM (50°51′N 4°21′E) | Stop the appointment at 23:59 in the middle of the crowd |

### OP-270 HOLLOW PROOF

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

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 KITCHEN DOOR | `B:rst` | 2026-12-19 2140 | UTC+1 | BRUSSELS, BELGIUM (50°51′N 4°21′E) | Clear the restaurant used as a letter box |
| 02 THIRD BELL | `B:apt` | 2026-12-20 0530 | UTC+1 | BRUSSELS, BELGIUM (50°51′N 4°21′E) | Enter the flat before dawn |
| 03 NIGHT CLEANER | `B:ofc` | 2026-12-21 0215 | UTC+1 | LIÈGE, BELGIUM (50°38′N 5°34′E) | Search the office while it stands empty |
| 04 SPARE KEY | `B:hse` | 2026-12-22 2305 | UTC+1 | LEIDEN, NETHERLANDS (52°10′N 4°29′E) | The last house on the list |

### OP-276 TIDE TABLE

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 LAST TRAIN | `floodline` | 2026-12-20 1115 | UTC+1 | HAMBURG, GERMANY (53°33′N 9°59′E) | Search the sunken train before the other side does |
| 02 FOUR BASINS | `pressure` | 2026-12-22 0930 | UTC+1 | GOTHENBURG, SWEDEN (57°43′N 11°58′E) | Keep the pumps running for the city |
| 03 LATE CHECK-IN | `undertow` | 2026-12-24 1420 | UTC+0 | LAGOS, PORTUGAL (37°06′N 8°40′W) | Find the one guest who has not left the resort |
| 04 OPEN CHANNEL | `deepsignal` | 2026-12-27 0805 | UTC+1 | BERGEN, NORWAY (60°23′N 5°19′E) | Find out who has tapped the sea cable |
| 05 SECOND FLOOR | `highwater` | 2026-12-29 1540 | UTC+7 | NAKHON SI THAMMARAT, THAILAND (8°26′N 99°58′E) | Reach the last address before the water falls |

### OP-277 AFTERSHOCK

| Mission | Map key | Local time | Zone | Place | Objective |
|---|---|---|---|---|---|
| 01 LAST FLOOR | `aftershock` | 2026-12-28 1035 | UTC−3 | SÃO PAULO, BRAZIL (23°33′S 46°38′W) | Take the tower before the sirens start |

### TR-049 OPEN GATE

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
