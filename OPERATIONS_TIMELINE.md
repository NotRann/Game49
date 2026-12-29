# GAME49 master timeline

Written by `node arsenal/tools/ops_timeline.mjs` from `js/rlm_ops.js`. Do not edit by hand.

- **Campaign → operation → mission → map.** A campaign (`CAMP`) is a drawer: it has no story of its own, and its dates, sides and status are worked out from the operations in it. Numbers and map keys are the old ones, so saves and links still work.
- **Days** are kept as `YYYY-MM-DD` and shown one way everywhere: 9 March 2061.
- **Canon.** *Established*: documented before the campaigns. *Proposed*: waits for the owner. *New*: ordered by the owner and written together with its map. The campaigns themselves, their names and what lies in which, are newly implemented.
- All operations, forces and events are invented; the places are real.

Audit: nothing contradicts itself.

## Campaigns

| Campaign | Era | Region | Days | Operations | Canon |
|---|---|---|---|---|---|
| THE DEEP SURVEY | WWII | North Africa, Europe and the Pacific | 26 October 1942–28 April 1945 | OP-011 SALT PAPERS, OP-012 COLD KILN, OP-014 CORAL DRIFT, OP-021 HEDGE GATE, OP-022 BURIED LINE, OP-023 STILL WOOD, OP-027 TORN PAGE | Newly implemented canon |
| THE IRON FRONT | Modern | Eastern Europe and Oman | 18 November–26 December 2026 | OP-258 MERIDIAN, OP-264 SAND LEDGER, OP-265 HIGH WATERSHED, OP-267 WHITE LINE, EN-274 SILENT BELL | Established canon |
| THE SHADOW CARGO | Modern | Western Europe and its coasts | 24 November–29 December 2026 | OP-259 LOW CURRENT, OP-261 OPEN MANIFEST, OP-263 HARD WATER, EN-272 COLD CHAIN, OP-268 STORM GLASS, OP-276 TIDE TABLE, EN-275 CAPTAIN’S TABLE | Established canon |
| TRAINING CALENDAR | Modern | Switzerland, Spain and Belgium | 1 December 2026–11 February 2027 | TR-049 OPEN GATE, OP-280 RECALL | Established canon |
| THE ECLIPSE LEDGER | Modern | Japan, Europe, Brazil and nine rented rooms | 6 December 2026–27 February 2027 | OP-262 PAPER LANTERN, OP-266 WINTER ARCHIVE, OP-269 BRIGHT ROOM, OP-271 DOOR LIST, EN-273 TOPPING OUT, OP-277 AFTERSHOCK, OP-278 LONG LEASE, OP-279 RED ZONE, OP-281 RUNNING BULLET, OP-282 DEEP EARTH | Newly implemented canon |
| TEST SITE 09 | Modern | Malaysia to low orbit | 16 December 2026–22 January 2027 | OP-270 HOLLOW PROOF | Established canon |
| THE NEXUS PROGRAMME | NEXUS | Worldwide | 9 March–21 April 2061 | OP-349 GLASS VILLAGE, OP-350 OPEN CIRCUIT | Proposed connection |

## All operations

| Operation | Campaign | From | To | Places | Sides | Leads on from | Leads to | Canon |
|---|---|---|---|---|---|---|---|---|
| OP-011 SALT PAPERS | THE DEEP SURVEY | 26 October 1942 | 26 October 1942 | EL ALAMEIN, EGYPT | UK / DE | – | OP-012 | Newly implemented canon |
| OP-012 COLD KILN | THE DEEP SURVEY | 5 December 1942 | 5 December 1942 | STALINGRAD, SOVIET UNION | SU / DE | OP-011 | OP-014, OP-021, OP-022 | Newly implemented canon |
| OP-014 CORAL DRIFT | THE DEEP SURVEY | 14 March 1943 | 14 March 1943 | NEW GEORGIA, SOLOMON ISLANDS | US / JP | OP-012 | – | Newly implemented canon |
| OP-021 HEDGE GATE | THE DEEP SURVEY | 19 June 1944 | 19 June 1944 | NORMANDY, FRANCE | US / DE | OP-012 | OP-023 | Newly implemented canon |
| OP-022 BURIED LINE | THE DEEP SURVEY | 11 October 1944 | 11 October 1944 | LIMBURG, BELGIUM | UK / DE | OP-012 | – | Newly implemented canon |
| OP-023 STILL WOOD | THE DEEP SURVEY | 20 December 1944 | 20 December 1944 | ARDENNES, BELGIUM | US / DE | OP-021 | OP-027 | Newly implemented canon |
| OP-027 TORN PAGE | THE DEEP SURVEY | 28 April 1945 | 28 April 1945 | BERLIN, GERMANY | SU / DE | OP-023 | OP-282 | Newly implemented canon |
| OP-258 MERIDIAN | THE IRON FRONT | 18 November 2026 | 22 November 2026 | MEDZILABORCE, SLOVAKIA; SNINA, SLOVAKIA; HUMENNÉ, SLOVAKIA | WESTERN COALITION / IRON DIRECTORATE | – | – | Established canon |
| OP-259 LOW CURRENT | THE SHADOW CARGO | 24 November 2026 | 28 November 2026 | PENICHE, PORTUGAL; ESTREMOZ, PORTUGAL; SETÚBAL, PORTUGAL; LISBON, PORTUGAL; ELVAS, PORTUGAL | WESTERN COALITION / SHADOW COMPANY | – | OP-261 | Established canon |
| TR-049 OPEN GATE | TRAINING CALENDAR | 1 December 2026 | 4 January 2027 | THUN, SWITZERLAND; ALMERÍA, SPAIN; BRUSSELS, BELGIUM; ZARAGOZA, SPAIN | WESTERN COALITION / VANGUARD PMC | – | – | Established canon |
| OP-261 OPEN MANIFEST | THE SHADOW CARGO | 2 December 2026 | 5 December 2026 | LEIDEN, NETHERLANDS; ROTTERDAM, NETHERLANDS; LIÈGE, BELGIUM; BRUSSELS, BELGIUM | VANGUARD PMC / SHADOW COMPANY | OP-259 | OP-262, OP-263 | Established canon |
| OP-262 PAPER LANTERN | THE ECLIPSE LEDGER | 6 December 2026 | 7 December 2026 | KOBE, JAPAN; OSAKA, JAPAN | VANGUARD PMC / ECLIPSE DIRECTORATE | OP-261 | OP-263, OP-269, EN-273 | Established canon |
| OP-263 HARD WATER | THE SHADOW CARGO | 7 December 2026 | 10 December 2026 | ANTWERP, BELGIUM; LIÈGE, BELGIUM; BOOM, BELGIUM; DEN HELDER, NETHERLANDS | WESTERN COALITION / SHADOW COMPANY | OP-261, OP-262 | OP-268 | Established canon |
| OP-266 WINTER ARCHIVE | THE ECLIPSE LEDGER | 9 December 2026 | 28 December 2026 | ANDERMATT, SWITZERLAND; JUNGFRAUJOCH, SWITZERLAND | WESTERN COALITION / ECLIPSE DIRECTORATE | – | OP-267 | Established canon |
| OP-264 SAND LEDGER | THE IRON FRONT | 10 December 2026 | 14 December 2026 | NIZWA, OMAN; HAIMA, OMAN; SHISR, OMAN; WADI GHUL, OMAN; MARMUL, OMAN | WESTERN COALITION / IRON DIRECTORATE | OP-265 | OP-267 | Established canon |
| OP-265 HIGH WATERSHED | THE IRON FRONT | 11 December 2026 | 11 December 2026 | BOLAVEN PLATEAU, LAOS | VANGUARD PMC / IRON DIRECTORATE | – | OP-264 | Established canon |
| EN-272 COLD CHAIN | THE SHADOW CARGO | 13 December 2026 | 13 December 2026 | LIÈGE, BELGIUM | VANGUARD PMC / SHADOW COMPANY | – | – | Established canon |
| OP-268 STORM GLASS | THE SHADOW CARGO | 15 December 2026 | 17 December 2026 | HANSTHOLM, DENMARK; HVIDE SANDE, DENMARK | WESTERN COALITION / SHADOW COMPANY | OP-263 | OP-276 | Established canon |
| OP-270 HOLLOW PROOF | TEST SITE 09 | 16 December 2026 | 22 January 2027 | KUALA SELANGOR, MALAYSIA; KARAGANDA, KAZAKHSTAN; MOJAVE, UNITED STATES; WOOMERA, AUSTRALIA; STATION AURIGA, LOW ORBIT; KEEL YARD, LOW ORBIT | SHADOW COMPANY / ECLIPSE DIRECTORATE | – | OP-267, OP-349 | Established canon |
| OP-267 WHITE LINE | THE IRON FRONT | 16 December 2026 | 26 December 2026 | HUNEDOARA, ROMANIA; PRISLOP PASS, ROMANIA; VATRA DORNEI, ROMANIA; COPȘA MICĂ, ROMANIA; GIURGIU, ROMANIA; IAȘI, ROMANIA | WESTERN COALITION / IRON DIRECTORATE | OP-264, OP-270, OP-266 | EN-274 | Established canon |
| OP-269 BRIGHT ROOM | THE ECLIPSE LEDGER | 18 December 2026 | 31 December 2026 | FIESOLE, ITALY; BRUSSELS, BELGIUM; CORNIGLIA, ITALY | WESTERN COALITION / ECLIPSE DIRECTORATE | OP-262, OP-271 | OP-271 | Established canon |
| OP-271 DOOR LIST | THE ECLIPSE LEDGER | 19 December 2026 | 22 December 2026 | BRUSSELS, BELGIUM; LIÈGE, BELGIUM; LEIDEN, NETHERLANDS | VANGUARD PMC / ECLIPSE DIRECTORATE | OP-269 | OP-269 | Established canon |
| OP-276 TIDE TABLE | THE SHADOW CARGO | 20 December 2026 | 29 December 2026 | HAMBURG, GERMANY; GOTHENBURG, SWEDEN; LAGOS, PORTUGAL; BERGEN, NORWAY; NAKHON SI THAMMARAT, THAILAND | WESTERN COALITION / SHADOW COMPANY | OP-268 | – | Established canon |
| EN-273 TOPPING OUT | THE ECLIPSE LEDGER | 22 December 2026 | 22 December 2026 | OSAKA, JAPAN | VANGUARD PMC / ECLIPSE DIRECTORATE | OP-262 | – | Established canon |
| EN-274 SILENT BELL | THE IRON FRONT | 25 December 2026 | 25 December 2026 | SIGHIȘOARA, ROMANIA | WESTERN COALITION / IRON DIRECTORATE | OP-267 | – | Established canon |
| EN-275 CAPTAIN’S TABLE | THE SHADOW CARGO | 27 December 2026 | 27 December 2026 | M/S AURELIA, MEDITERRANEAN SEA | VANGUARD PMC / SHADOW COMPANY | – | – | Established canon |
| OP-277 AFTERSHOCK | THE ECLIPSE LEDGER | 28 December 2026 | 28 December 2026 | SÃO PAULO, BRAZIL | WESTERN COALITION / ECLIPSE DIRECTORATE | – | OP-278 | Established canon |
| OP-278 LONG LEASE | THE ECLIPSE LEDGER | 3 January 2027 | 20 January 2027 | KOLMANSKOP, NAMIBIA; TIANLUOKENG, CHINA; DIKSON, RUSSIA; LUMAJANG, INDONESIA; POLAR PLATEAU, ANTARCTICA; WASHINGTON, D.C., UNITED STATES; NEW YORK CITY, UNITED STATES; LONDON, UNITED KINGDOM | WESTERN COALITION / ECLIPSE DIRECTORATE | OP-277 | OP-279 | Established canon |
| OP-279 RED ZONE | THE ECLIPSE LEDGER | 22 January 2027 | 25 January 2027 | VERDUN, FRANCE; PARIS, FRANCE | WESTERN COALITION / SHADOW COMPANY | OP-278 | OP-281 | Established canon |
| OP-280 RECALL | TRAINING CALENDAR | 2 February 2027 | 11 February 2027 | THUN, SWITZERLAND | WESTERN COALITION / SHADOW COMPANY | – | – | Established canon |
| OP-281 RUNNING BULLET | THE ECLIPSE LEDGER | 18 February 2027 | 18 February 2027 | UELZEN, GERMANY | WESTERN COALITION / SHADOW COMPANY | OP-279 | OP-282 | Newly implemented canon |
| OP-282 DEEP EARTH | THE ECLIPSE LEDGER | 27 February 2027 | 27 February 2027 | JULIAN ALPS, SLOVENIA | WESTERN COALITION / SHADOW COMPANY | OP-027, OP-281 | – | Newly implemented canon |
| OP-349 GLASS VILLAGE | THE NEXUS PROGRAMME | 9 March 2061 | 9 March 2061 | KUALA SELANGOR, MALAYSIA | WESTERN COALITION / ECLIPSE DIRECTORATE | OP-270 | OP-350 | Proposed connection |
| OP-350 OPEN CIRCUIT | THE NEXUS PROGRAMME | 2 April 2061 | 21 April 2061 | STROMNESS, UNITED KINGDOM; NAGOYA, JAPAN; TAMPERE, FINLAND; SINGAPORE, SINGAPORE; ADDU ATOLL, MALDIVES; SÃO TOMÉ, SÃO TOMÉ AND PRÍNCIPE | WESTERN COALITION / ECLIPSE DIRECTORATE | OP-349 | – | Proposed connection |

## What was corrected with the campaigns (v4.38)

- The timeline of the archive ended on 20 January 2027: DEAD ORBIT, RED ZONE, RECALL, GLASS VILLAGE and OPEN CIRCUIT were off its edge. Each campaign now has its own axis.
- Days were written in three ways (`03 DEC 2026`, `3 ธ.ค. 2569`, ISO in documents). One form now, with the common year in Thai as well.
- HOLLOW PROOF and GLASS VILLAGE named each other in their texts but were not linked. They are, marked as a proposed connection.
- No date of an existing operation was changed: the audit found none that contradicts another.

## Open

- OP-349 and OP-350 (2061) stay proposals until the owner says otherwise.
- Status (done, active, planned) is measured from the day the archive was closed, 28 December 2026, not from the clock of the device.
