# Factions and operators of REALISM
Universe: `PCM_REALISM_ARENA`. Only REALISM (matches and Breach) uses this. Not ARENA FPS, not Brawl, not Campaign, nobody of class 49.

| file | what |
|---|---|
| `js/rlm_factions_data.js` | five sides, 100 operators: id, side, call sign, name, sex, age, origin, rank, unit, specialty, life (Thai and English), look |
| `js/rlm_draw.js` | draws one figure from parts (helmets, face covers, eyewear, hair, beards, shirts, trousers, vests, pouches, packs, radios, gloves, boots, knees, extras, eight cloth patterns); portrait, bust and whole body are pieces of the same figure |
| `js/rlm_ident.js` | which operator stands in which place of the roster (frozen table), the side of each team (`localStorage rlmFac`), random teams, colours for the view from above |
| `js/charselect.js`, `brx.js`, `js/breach_ui.js`, `realism/match/MatchScene.js` | choosing, match, Breach, uniform in the match |

## How old data stays
The 270 places of the roster keep their keys. Loadouts, wins and favourites are saved under those keys and were not moved. Each place is a **field kit** of one operator; an operator has two or three. Every operator is reachable from the start.

## Rules
A team comes from one side; the two teams never wear the same; nobody stands in a match twice (Free For All too). Who is chosen changes looks only: health and weapons do not depend on it. In Breach the seven numbers belong to the roster place, as before; the list shows the first kit of each operator.

## What the pictures are, honestly
Drawings (SVG) made by the program from modular parts, each operator with a written configuration of his own. They are not 3D models: REALISM is seen from above and has none. In the Phaser match the soldier is drawn from above with his cloth, vest, pack and headgear colours; in the older renderer the portrait stands in the ring. The fifth side carries the name the owner of the game asked for, SHADOW COMPANY; its people, uniforms and crest are drawn for this game and are not those of any other. Crests: WC, VP, ID and ED were supplied by the owner (`img/fac`), OG is drawn here.

## WESTERN COALITION
A joint force of five invented countries. Standard kit, long training, everything by procedure.

| id | call sign | name | rank | specialty |
|---|---|---|---|---|
| WC01 | HALYARD | Maren Osterlund | Captain | Assault lead |
| WC02 | BRISTLE | Tobin Achterberg | Sergeant | Rifleman |
| WC03 | SEXTON | Idris Kelmendi | Master Sergeant | Recon lead |
| WC04 | PLOVER | Signe Valdahl | Corporal | Observer |
| WC05 | TILLER | Bastien Corvane | Warrant Officer | Machine gunner |
| WC06 | ORIEL | Priya Ravensworth | Lieutenant | Field medic |
| WC07 | CORBEL | Hugh Lindqvist-Amari | Sergeant | Combat engineer |
| WC08 | SPINDRIFT | Keahi Lorne | Corporal | Coastal raider |
| WC09 | WICKET | Eleanor Prideaux | Major | Field commander |
| WC10 | GRISTMILL | Otis Barrowclough | Staff Sergeant | Anti-armour gunner |
| WC11 | FERRULE | Noa Bergamin | Sergeant | Signaller |
| WC12 | CAIRNGORM | Alasdair Munnoch | Colour Sergeant | Mountain leader |
| WC13 | LODEN | Emilia Strasse | Corporal | Breacher |
| WC14 | QUILLON | Rafael Domeneche | Sergeant | Special operations |
| WC15 | DUNLIN | Freja Holmqvist | Lance Corporal | Drone operator |
| WC16 | STANCHION | Samson Adeyinka | Staff Sergeant | Shield bearer |
| WC17 | HAVERSACK | Pim Terlouw | Private | Ammunition bearer |
| WC18 | MERLON | Constance Abiodun | Warrant Officer | Marksman |
| WC19 | TRUNNION | Viktor Hallgren | Sergeant Major | Heavy weapons fitter |
| WC20 | SALTIRE | Isla Fennimore | Lieutenant | Special reconnaissance |

## VANGUARD PMC
A private security company. Everybody brings gear of their own choice and works by contract.

| id | call sign | name | rank | specialty |
|---|---|---|---|---|
| VP01 | CASHBOX | Dominic Verhaal | Contract Lead | Protection lead |
| VP02 | TURNPIKE | Rosalind Achebe | Senior Contractor | Convoy security |
| VP03 | LUMBERJACK | Gunnar Wolstad | Contractor | Machine gunner |
| VP04 | PENNYWORTH | Imogen Castellane | Analyst | Intelligence |
| VP05 | RAMSHACKLE | Joss Pettibone | Contractor | Assaulter |
| VP06 | COUNTERSIGN | Teodora Vuksan | Senior Contractor | Close protection |
| VP07 | SANDPIPER | Malik Oduya | Contractor | Scout |
| VP08 | HACKSILVER | Bryndis Falkor | Specialist | Breacher |
| VP09 | MOONSHINE | Clayton Burridge | Contractor | Marksman |
| VP10 | TESSERA | Amal Benyoucef | Medical Contractor | Field medic |
| VP11 | DEADBOLT | Marcus Quarrington | Section Lead | Close quarters |
| VP12 | WAYBILL | Suri Nakamatsu | Contractor | Signaller |
| VP13 | OXHERD | Pavel Drozdek | Senior Contractor | Heavy weapons |
| VP14 | FOXTAIL | Lucienne Maravel | Specialist | Drone operator |
| VP15 | KEYSTONE | Desmond Okonjo | Site Manager | Defence engineer |
| VP16 | BRACKISH | Neve Costigan | Contractor | Maritime security |
| VP17 | GLOVEBOX | Ansel Dietmar | Contractor | Driver |
| VP18 | THRESHER | Oksana Belyk | Section Lead | Response lead |
| VP19 | PATCHWORK | Leonidas Karras | Specialist | Recovery specialist |
| VP20 | CROUPIER | Vivienne Okoro | Operations Lead | Operations chief |

## IRON DIRECTORATE
The army of an invented eastern state: mechanised troops, paratroops and scouts in patterns of their own.

| id | call sign | name | rank | specialty |
|---|---|---|---|---|
| ID01 | ANVILHEAD | Bogdan Zelenkov | Colonel | Commander |
| ID02 | TAIGA | Yelena Morozhka | Senior Lieutenant | Forest scout |
| ID03 | SHTORM | Ruslan Kadyrbek | Captain | Airborne assault |
| ID04 | KUZNA | Milos Hradek | Sergeant Major | Mechanised infantry |
| ID05 | VESNA | Darya Lisovska | Junior Lieutenant | Field medic |
| ID06 | MEDVED | Grigor Tarhanov | Senior Sergeant | Heavy gunner |
| ID07 | SOKOL | Anton Reznikar | Lieutenant | Marksman |
| ID08 | ZARYA | Katarzyna Ilyich | Captain | Electronic warfare |
| ID09 | KREMEN | Tomasz Vyrub | Sergeant | Assault engineer |
| ID10 | BURAN | Lev Dubrovin | Corporal | Winter trooper |
| ID11 | OSETR | Vasilisa Konev | Senior Sergeant | River troops |
| ID12 | MOLOT | Janko Perunic | Sergeant | Breacher |
| ID13 | RYABINA | Ludmila Orsha | Warrant Officer | Vehicle commander |
| ID14 | GRANIT | Oleg Baranets | Senior Sergeant | Anti-armour gunner |
| ID15 | ISKRA | Nadezhda Volk | Junior Sergeant | Drone operator |
| ID16 | VOLOT | Arseny Glukhar | Captain | Guard officer |
| ID17 | TUMAN | Ilya Serebro | Senior Lieutenant | Chemical defence |
| ID18 | LASTOCHKA | Mira Halych | Corporal | Paratrooper |
| ID19 | KOVYL | Timur Aslanbek | Senior Sergeant | Steppe scout |
| ID20 | POLYN | Stefania Drach | Major | Staff planner |

## ECLIPSE DIRECTORATE
A secret organisation without a country. Dressed to be overlooked, with marks one can hardly see.

| id | call sign | name | rank | specialty |
|---|---|---|---|---|
| ED01 | PENUMBRA | Selene Vasari | Director's Hand | Covert controller |
| ED02 | SOTTO | Mathis Leroque | Field Agent | Infiltrator |
| ED03 | MOTHWING | Anneke Rouwen | Reconnaissance Agent | Night reconnaissance |
| ED04 | CIPHERTEXT | Yusra Haddadin | Analyst | Cryptanalyst |
| ED05 | HOLLOWPOINT | Declan Morrisey | Direct Action Lead | Direct action |
| ED06 | VELLUM | Ottoline Graves | Archivist | Field intelligence |
| ED07 | UNDERTOW | Kai Tamarind | Maritime Agent | Maritime infiltration |
| ED08 | STYLUS | Henrike Baumer | Technical Agent | Covert technician |
| ED09 | SABLEWOOD | Ezra Tennant | Marksman Agent | Concealed marksman |
| ED10 | GOSSAMER | Linnea Frostad | Field Agent | Climber |
| ED11 | LANTERNJAW | Casimir Dolezal | Senior Agent | Bodyguard |
| ED12 | NOCTULE | Farrah Isfahani | Sensor Agent | Sensors and drones |
| ED13 | MARGINALIA | Tobias Quennell | Medical Agent | Covert medic |
| ED14 | QUIETUS | Rhiannon Vale | Direct Action Agent | Close quarters |
| ED15 | WHITENOISE | Ishaan Verghese | Signals Agent | Jamming specialist |
| ED16 | TENEBRAE | Lorcan Dragan | Cell Leader | Cell leader |
| ED17 | SALTGLASS | Marisol Quintero | Breaching Agent | Quiet entry |
| ED18 | FOOTNOTE | Percival Aumont | Junior Agent | Courier |
| ED19 | OBOL | Theodosia Kyriakou | Quartermaster | Procurement |
| ED20 | AFTERIMAGE | Soren Vantage | Special Agent | Specialist |

## SHADOW COMPANY
A hired heavy assault force in black and dark grey. Thick armour, covered faces, first in and last out.

| id | call sign | name | rank | specialty |
|---|---|---|---|---|
| OG01 | BASILISK | Roderick Thane | Commander | Commander |
| OG02 | PITCHBLACK | Nyala Desrosiers | Assault Leader | Assault leader |
| OG03 | CLINKER | Hector Vrabel | Heavy Gunner | Heavy gunner |
| OG04 | SHRIKE | Ingrid Halloran | Scout | Reconnaissance |
| OG05 | MAUL | Thaddeus Kroll | Breacher | Breacher |
| OG06 | NIGHTSHADE | Calista Morrow | Medic | Combat medic |
| OG07 | LODESTONE | Emeka Strand | Marksman | Marksman |
| OG08 | TREMOR | Wolfgang Aster | Demolitions | Demolitions |
| OG09 | WRAITHLINE | Xanthe Pell | Communications | Communications |
| OG10 | IRONGALL | Dmitar Vuk | Security Chief | Security chief |
| OG11 | CINDERBLOCK | Moses Tallander | Shield | Assault shield |
| OG12 | VESPERTINE | Odalys Marchetti | Close Quarters | Close quarters |
| OG13 | BLACKLOCK | Fionn Garrity | Rifleman | Assault rifleman |
| OG14 | SUNDER | Brunhild Eckstrom | Heavy Assault | Heavy assault |
| OG15 | GRAPHITE | Laszlo Ferenc | Engineer | Engineer |
| OG16 | HEMLOCK | Adaeze Winterbourne | Intelligence | Intelligence |
| OG17 | SLAGHEAP | Barnabas Crook | Heavy Weapons | Heavy weapons |
| OG18 | TALONBAR | Zsofia Renn | Climber | Rope specialist |
| OG19 | MONOLITH | Augustin Bale | Rear Guard | Rear guard |
| OG20 | RAVELIN | Petronella Voss-Ahn | Second in Command | Second in command |
