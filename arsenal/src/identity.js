/* identity.js — what the real firearms of the catalogue are: maker, country, how they work, calibre, what they are known for. Keyed by the name shown; the source game in brackets is left out. Names, ids and numbers of the game do not depend on it.
   Only what is generally known about the type is written. A dash means: not stated, because it differs between variants or could not be said with certainty. Fictional weapons are not in here; the naming map says what they were drawn after. */
const T = `
FN F2000 Tactical|FN Herstal|Belgium|gas, rotating bolt|5.56x45|bullpup that throws its cases out in front
FAMAS Valorisé;FAMAS G2 FELIN|GIAT / Nexter|France|lever-delayed blowback|5.56x45|bullpup with a long carrying handle
QBZ-191|Norinco|China|gas, rotating bolt|5.8x42|took the place of the bullpup QBZ-95 from 2019
Howa Type 20|Howa|Japan|gas, rotating bolt|5.56x45|made to be wet with sea water
SAR 21|ST Kinetics|Singapore|gas, rotating bolt|5.56x45|sight of 1.5 power in the carrying handle
Beretta ARX160|Beretta|Italy|gas, rotating bolt|5.56x45|apart without tools, throws cases to either side
Sa vz. 58|Česká zbrojovka|Czechoslovakia|gas, tilting block|7.62x39|shares no part with the Kalashnikov it looks like
FN FNC|FN Herstal|Belgium|gas, rotating bolt|5.56x45|service rifle of Sweden and Indonesia in its own forms
Kel-Tec RDB|Kel-Tec|United States|gas, rotating bolt|5.56x45|throws its cases straight down behind the magazine
APS Underwater|TsNIITochMash|Soviet Union|gas, rotating bolt|5.66x39 darts|a rifle for divers, smooth barrel
Stgw 57|SIG|Switzerland|roller-delayed blowback|7.5x55|known abroad as SIG 510
ArmaLite AR-10|ArmaLite / Artillerie-Inrichtingen|United States / Netherlands|gas, rotating bolt (direct)|7.62x51|E. Stoner, 1956: what the M16 was made out of
Beretta BM59|Beretta|Italy|gas, rotating bolt|7.62x51|M1 Garand with a magazine of twenty and automatic fire
MAS-49/56|MAS|France|gas (direct), tilting bolt|7.5x54|no piston and nothing to adjust
Sterling L2A3|Sterling Armaments|United Kingdom|blowback, open bolt|9x19|magazine on the left with two rollers as a follower
MAT-49|MAT|France|blowback, open bolt|9x19|magazine well folds forward under the barrel
Spectre M4|SITES|Italy|blowback, closed bolt|9x19|double action, fifty rounds in four rows
Calico M960|Calico|United States|roller-delayed blowback|9x19|helical magazine on top, cases fall out below
Jatimatic|Tampereen Asepaja|Finland|blowback, rising bolt|9x19|front grip is the cocking handle; about 400 made
CBJ-MS|CBJ Tech|Sweden|blowback|6.5x25|the spare magazine is the front grip
Star Z-84|Star Bonifacio Echeverría|Spain|blowback, open bolt|9x19|made for combat swimmers
Ultimax 100|ST Kinetics|Singapore|gas, rotating bolt, constant recoil|5.56x45|the bolt never strikes the back of the receiver
Vektor SS-77|Lyttelton / Denel|South Africa|gas, bolt swings sideways|7.62x51|slim, fluted barrel
FN MAG|FN Herstal|Belgium|gas, tilting lever|7.62x51|M240, L7 and many more names in over eighty countries
XM214 Microgun|General Electric|United States|six rotating barrels, electric|5.56x45|stayed a prototype
HK PSG-1|Heckler & Koch|Germany|roller-delayed blowback|7.62x51|made after the Munich attack of 1972 for police marksmen
SVCh Chukavin|Kalashnikov Concern|Russia|gas, rotating bolt|7.62x54R|takes the place of the Dragunov
Zastava M76|Zastava|Yugoslavia|gas, rotating bolt|7.92x57|Kalashnikov action, lengthened
FR F2|MAS / Nexter|France|bolt action|7.62x51|sleeve round the barrel against heat haze
OSV-96|KBP|Russia|gas, rotating bolt|12.7x108|folds in front of the receiver
Steyr SSG 69|Steyr|Austria|bolt action|7.62x51|first sniper rifle with a plastic stock, rotary magazine
Blaser R93 Tactical|Blaser|Germany|straight-pull bolt|.300 Win Mag|the bolt grips the barrel with a ring that opens
P7M13|Heckler & Koch|Germany|gas-delayed blowback|9x19|cocked by squeezing the grip
Stechkin APS|Molot|Soviet Union|blowback|9x18|automatic, a weight in the grip slows it down
Laugo Alien|Laugo Arms|Czechia|gas-delayed blowback|9x19|barrel below the hand, sights on a bar that stays still
PSS Silent|TsNIITochMash|Soviet Union|blowback|7.62x41 SP-4|a piston in the case keeps the gas in
FAMAS F1|MAS|France|lever-delayed blowback|5.56x45|bullpup, about 900 to 1,000 rounds a minute
SIG SG 550;SIG SG 551|SIG|Switzerland|gas, rotating bolt|5.56x45|clear magazines that clip together
OTs-14 Groza|TsKIB SOO|Russia|gas, rotating bolt|9x39 / 7.62x39|bullpup on a Kalashnikov action
QBZ-95|Norinco|China|gas, rotating bolt|5.8x42|bullpup
QBZ-97|Norinco|China|gas, rotating bolt|5.56x45|export form of the QBZ-95
QBZ-97 LSW|Norinco|China|gas, rotating bolt|5.56x45|squad weapon of the QBZ family with a drum
ShAK-12|TsKIB SOO|Russia|gas, rotating bolt|12.7x55|bullpup for a very heavy subsonic round
IWI Tavor CTAR-21|IWI|Israel|gas, rotating bolt|5.56x45|compact bullpup
Tavor 9mm|IWI|Israel|blowback|9x19|the X95 bullpup as a submachine gun
ArmaLite AR-18|ArmaLite|United States|gas, rotating bolt|5.56x45|stamped receiver, piston action copied by many later rifles
M16A3;M16A4;M16A1|Colt and others|United States|gas, rotating bolt (direct)|5.56x45|service rifle of the United States
AN-94|Izhmash|Russia|gas, receiver recoils|5.45x39|two shots at 1,800 rounds a minute before the recoil is felt
SIG MCX;SIG MCX Rattler|SIG Sauer|United States|gas, rotating bolt|—|recoil springs above the bolt, so the stock can fold
SIG MCX-SPEAR|SIG Sauer|United States|gas, rotating bolt|6.8x51|the rifle chosen as M7
TKB-022PM|TsKIB SOO, G. Korobov|Soviet Union|gas, vertical bolt|7.62x39|experimental bullpup of the 1960s, magazine at the very end
HK G36;HK G36K;HK G36C|Heckler & Koch|Germany|gas, rotating bolt|5.56x45|polymer receiver, clear magazines
HK MG36|Heckler & Koch|Germany|gas, rotating bolt|5.56x45|G36 with a heavy barrel
Remington ACR|Remington / Bushmaster|United States|gas, rotating bolt|5.56x45|barrel changed without tools, from the Magpul Masada
ACR .450;ACR DMR|Remington / Bushmaster|United States|gas, rotating bolt|—|a fictional chambering of the ACR
M4A1 Block III;Colt M4A1;Colt Model 723;MK18 CQBR;M4A1|Colt and others|United States|gas, rotating bolt (direct)|5.56x45|carbine of the AR-15 family
C7A2;C8A3|Colt Canada|Canada|gas, rotating bolt (direct)|5.56x45|Canadian forms of the M16 and M4
M231|Colt|United States|gas, open bolt|5.56x45|made to be fired through the ports of a Bradley
FN SCAR-L|FN Herstal|Belgium / United States|gas, rotating bolt|5.56x45|monolithic upper receiver
FN SCAR-H|FN Herstal|Belgium / United States|gas, rotating bolt|7.62x51|the heavy SCAR
FN Mk 20 SSR|FN Herstal|Belgium / United States|gas, rotating bolt|7.62x51|sniper support form of the SCAR-H
FN HAMR|FN Herstal|Belgium / United States|gas, open and closed bolt|5.56x45|changes to open bolt when the barrel is hot
HK HK93A2 / HK33|Heckler & Koch|Germany|roller-delayed blowback|5.56x45|small form of the G3
HK HK91A2|Heckler & Koch|Germany|roller-delayed blowback|7.62x51|civilian form of the G3
Steyr AUG A3;Steyr AUG A1|Steyr|Austria|gas, rotating bolt|5.56x45|bullpup, trigger pulled further fires on
Steyr AUG HBAR|Steyr|Austria|gas, rotating bolt|5.56x45|AUG with a long heavy barrel
EF88|Lithgow Arms / Thales|Australia|gas, rotating bolt|5.56x45|Australian development of the AUG
AAC Honey Badger|Advanced Armament|United States|gas, rotating bolt (direct)|.300 Blackout|built around its suppressor
B&T APC556|B&T|Switzerland|gas, rotating bolt|5.56x45|two charging handles, low felt recoil
B&T APC45|B&T|Switzerland|blowback, hydraulic buffer|.45 ACP|APC family
B&T APC9|B&T|Switzerland|blowback, hydraulic buffer|9x19|APC family
B&T MP9-N|B&T|Switzerland|short recoil, rotating barrel|9x19|developed from the Steyr TMP
HK HK433|Heckler & Koch|Germany|gas, rotating bolt|5.56x45|joins features of G36 and HK416
HK HK416;HK M38A7|Heckler & Koch|Germany|gas, rotating bolt|5.56x45|AR pattern with a short-stroke piston
M27 IAR|Heckler & Koch|Germany / United States|gas, rotating bolt|5.56x45|automatic rifle of the Marine Corps, from the HK416
M28 GDMR|Heckler & Koch|Germany / United States|gas, rotating bolt|7.62x51|—
M110A1 CSASS|Heckler & Koch|Germany / United States|gas, rotating bolt|7.62x51|from the G28 / HK417
IWI Galil ACE;Galil ACE|IWI|Israel|gas, rotating bolt|—|modern Galil on a Kalashnikov action
AK-47|Kalashnikov design|Soviet Union|gas, rotating bolt|7.62x39|long-stroke piston, loose fits
AK-74N|Izhmash|Soviet Union|gas, rotating bolt|5.45x39|large muzzle brake
AKS-74U|Izhmash / Tula|Soviet Union|gas, rotating bolt|5.45x39|shortened AK-74
AK-103;AK-104|Izhmash|Russia|gas, rotating bolt|7.62x39|AK-100 series
AK-105|Izhmash|Russia|gas, rotating bolt|5.45x39|AK-100 series, short
AK-12K|Kalashnikov Concern|Russia|gas, rotating bolt|5.45x39|short AK-12
AK-15|Kalashnikov Concern|Russia|gas, rotating bolt|7.62x39|AK-12 in the older calibre
AK-19|Kalashnikov Concern|Russia|gas, rotating bolt|5.56x45|AK-12 for the NATO round
AEK-971|Degtyarev plant|Russia|gas, balanced|5.45x39|a counterweight cancels the jerk of the bolt
RPK|Kalashnikov design|Soviet Union|gas, rotating bolt|7.62x39|long, heavy AK with a bipod
RPK-74|Kalashnikov design|Soviet Union|gas, rotating bolt|5.45x39|squad weapon of the AK-74
RPK-16;RPK-12|Kalashnikov Concern|Russia|gas, rotating bolt|5.45x39|squad weapon of the AK-12 family
Type 88|Norinco|China|gas, rotating bolt|—|—
HS Produkt VHS-K2;VHS-D2|HS Produkt|Croatia|gas, rotating bolt|5.56x45|bullpup, ejects to either side
CETME Model L|CETME|Spain|roller-delayed blowback|5.56x45|small form of the CETME rifle
CETME Ameli|CETME|Spain|roller-delayed blowback|5.56x45|light belt gun that looks like an MG 42
AS Val|TsNIITochMash|Soviet Union|gas, rotating bolt|9x39|suppressor is part of the gun
VSS Vintorez|TsNIITochMash|Soviet Union|gas, rotating bolt|9x39|silent sniper rifle, suppressor is part of the gun
FG 42|Rheinmetall|Germany|gas, open and closed bolt|7.92x57|paratroop rifle with the magazine at the side
STG44|Haenel|Germany|gas, tilting bolt|7.92x33|the first assault rifle in wide use
CZ 805 BREN A2;CZ BREN 2 BR;CZ BREN 2 DMR|Česká zbrojovka|Czechia|gas, rotating bolt|—|BREN family
FN FAL|FN Herstal|Belgium|gas, tilting bolt|7.62x51|used by more than 90 countries
SA58 SPR|DS Arms|United States|gas, tilting bolt|7.62x51|American FAL
Daewoo K2|Daewoo / SNT Motiv|South Korea|gas, rotating bolt|5.56x45|service rifle of South Korea
Daewoo K1A|Daewoo / SNT Motiv|South Korea|gas, rotating bolt (direct)|5.56x45|short, wire stock
L85A2;L22A2|Royal Ordnance / HK|United Kingdom|gas, rotating bolt|5.56x45|bullpup SA80 family
L86A2|Royal Ordnance / HK|United Kingdom|gas, rotating bolt|5.56x45|SA80 with a long barrel
Stoner 63A;Stoner 63|Cadillac Gage|United States|gas, rotating bolt|5.56x45|one receiver, built up as rifle or belt gun
M14;Mk 14 EBR;M21|Springfield Armory|United States|gas, rotating bolt|7.62x51|M14 family
Beretta ARX200|Beretta|Italy|gas, rotating bolt|7.62x51|—
HCAR|Ohio Ordnance Works|United States|gas, tilting bolt|.30-06|modern BAR
M1918A2 BAR|Browning design|United States|gas, tilting bolt|.30-06|squad weapon of two world wars
PPSh-41|Shpagin design|Soviet Union|blowback|7.62x25|about 1,000 rounds a minute
CMMG Four Six|CMMG|United States|delayed blowback|4.6x30|AR pattern for the round of the MP7
CMMG MkG|CMMG|United States|radial-delayed blowback|.45 ACP|AR pattern
Bizon|Izhmash|Russia|blowback|9x18|64-round helical magazine under the barrel
PP-19 Vityaz|Izhmash|Russia|blowback|9x19|on the receiver of the AK
HK UMP45|Heckler & Koch|Germany|blowback|.45 ACP|light polymer submachine gun
HK UMP9|Heckler & Koch|Germany|blowback|9x19|light polymer submachine gun
Beretta PMX|Beretta|Italy|blowback|9x19|folding stock
LWRC SMG-45|LWRC|United States|—|.45 ACP|—
Kel-Tec P50|Kel-Tec|United States|blowback|5.7x28|magazine of the P90 lies flat under a hinged top
Vector|KRISS|United States / Switzerland|delayed blowback|.45 ACP|the bolt is led downward to take away the climb
Ingram MAC-10|Military Armament Corporation|United States|blowback, open bolt|.45 ACP / 9x19|more than 1,000 rounds a minute from a tiny gun
OTs-9|TsKIB SOO|Russia|—|—|—
OTs-126|TsKIB SOO|Russia|—|—|—
LAPA SM Modelo 3|LAPA|Brazil|blowback|9x19|polymer bullpup that stayed a prototype
Intratec TEC-9|Intratec|United States|blowback|9x19|—
IMI Uzi;Mini Uzi|IMI|Israel|blowback, open bolt|9x19|the bolt wraps round the barrel
IWI Uzi Pro|IWI|Israel|blowback, closed bolt|9x19|modern small Uzi
HK MP5A3;HK MP5;HK MP5K|Heckler & Koch|Germany|roller-delayed blowback|9x19|closed bolt, very steady
CZ EVO 3|Česká zbrojovka|Czechia|blowback|9x19|Scorpion EVO 3
HK MP7|Heckler & Koch|Germany|gas, rotating bolt|4.6x30|made to go through body armour
AR-57|AR57 LLC|United States|blowback|5.7x28|takes the magazine of the P90 on top, throws cases out of the magazine well
SIG Sauer MPX|SIG Sauer|United States|gas, rotating bolt|9x19|gas-operated submachine gun
FN P90|FN Herstal|Belgium|blowback|5.7x28|50 rounds lie across the top of the gun
M3A1|General Motors|United States|blowback, open bolt|.45 ACP|cocked with a finger in the bolt
MGV-176|Gorenje|Slovenia|blowback|.22 LR|161-round drum
Colt 633|Colt|United States|blowback|9x19|very short AR for the 9 mm
PKM;PKP Pecheneg|Degtyarev plant|Russia|gas, rotating bolt|7.62x54R|belt gun of Kalashnikov; Pecheneg with forced air cooling
IWI Negev NG7|IWI|Israel|gas, rotating bolt|7.62x51|fires single shots too
RPD|Degtyarev design|Soviet Union|gas, flaps lock the bolt|7.62x39|belt in a drum
M60;M60E6|Saco / US Ordnance|United States|gas, rotating bolt|7.62x51|—
Rheinmetall MG5|Heckler & Koch|Germany|gas, rotating bolt|7.62x51|the HK121; the maker in the name shown is wrong
MG 34|Rheinmetall / Mauser|Germany|recoil, rotating bolt|7.92x57|two-part trigger: single above, automatic below
MG 42|Mauser and others|Germany|recoil, roller-locked|7.92x57|about 1,200 rounds a minute
MG3 KWS|Rheinmetall|Germany|recoil, roller-locked|7.62x51|modernised MG3
FN Minimi / M249;M249 STANAG|FN Herstal|Belgium|gas, rotating bolt|5.56x45|belt or rifle magazines
FightLite MCR;MCR STANAG|FightLite|United States|gas, rotating bolt|5.56x45|belt-fed upper for an AR
KORD-R|Degtyarev plant|Russia|gas|—|—
HK MG4|Heckler & Koch|Germany|gas, rotating bolt|5.56x45|—
KAC ChainSAW|Knight's Armament|United States|gas|5.56x45|held low with a grip on top
Mosin–Nagant;Mosin AA9130|Tula / Izhevsk|Russia|bolt action|7.62x54R|service rifle from 1891
Obrez|home-made|Russia|bolt action|7.62x54R|a Mosin sawn down to a pistol
Mauser Kar98k|Mauser|Germany|bolt action|7.92x57|model for most bolt rifles since
Dragunov|Izhmash|Soviet Union|gas, rotating bolt|7.62x54R|SVD, skeleton wooden stock
SVU|TsKIB SOO|Russia|gas, rotating bolt|7.62x54R|the Dragunov as a bullpup
Marlin Model 336|Marlin|United States|lever action|.30-30|—
Remington 700;R700 Chassis|Remington|United States|bolt action|7.62x51|base of the M24 and M40
KAC SR-25|Knight's Armament|United States|gas, rotating bolt (direct)|7.62x51|became the M110
SIG Sauer 716|SIG Sauer|United States|gas, rotating bolt|7.62x51|AR-10 pattern with a piston
SKS;SKS-M;Type 63|Simonov design|Soviet Union / China|gas, tilting bolt|7.62x39|loaded from ten-round clips
HK G11|Heckler & Koch|Germany|gas, rotating chamber|4.73x33 caseless|no cases, magazine lies above the barrel, three shots at 2,000 rounds a minute
MK12 SPR|Crane / Navy|United States|gas, rotating bolt (direct)|5.56x45|accurate AR with an 18 inch barrel
Q Mini Fix|Q LLC|United States|bolt action|.300 Blackout|bolt with a 45 degree throw
QBU-88|Norinco|China|gas, rotating bolt|5.8x42|bullpup marksman rifle
Ruger 10-22|Ruger|United States|blowback|.22 LR|rotary magazine
Walther WA2000|Walther|Germany|gas, rotating bolt|.300 Win Mag|bullpup, fewer than 200 made
CheyTac M200|CheyTac|United States|bolt action|.408 CheyTac|barrel in a sleeve, for more than 2,000 m
GM6 Lynx|Sero|Hungary|long recoil|.50 BMG|bullpup, the barrel slides back to carry
Barrett M82|Barrett|United States|short recoil|.50 BMG|the first widely used semi-automatic .50 rifle
Barrett XM109|Barrett|United States|short recoil|25x59|fires grenades of a cannon
Barrett MRAD|Barrett|United States|bolt action|.338 Lapua|barrel changed in the field, the Mk 22
AI AX50|Accuracy International|United Kingdom|bolt action|.50 BMG|—
AI AWM|Accuracy International|United Kingdom|bolt action|.338 Lapua|record shot of 2,475 m in 2009
AI AWS|Accuracy International|United Kingdom|bolt action|7.62x51|suppressor is part of the gun
Karabiner 31|Waffenfabrik Bern|Switzerland|straight-pull bolt|7.5x55|bolt pulled straight back
Zastava M93|Zastava|Serbia|bolt action|.50 BMG / 12.7x108|Black Arrow
Serbu BFG-50|Serbu|United States|single shot bolt|.50 BMG|—
Sako TRG-42|Sako|Finland|bolt action|.338 Lapua|—
PGM Hecate II|PGM Précision|France|bolt action|.50 BMG|—
FN Ballista|FN Herstal / Unique Alpine|Belgium|bolt action|.338 Lapua|—
DSR-50|DSR-Precision|Germany|bolt action|.50 BMG|bullpup
VKS Vykhlop|TsKIB SOO|Russia|straight-pull bolt|12.7x55|silent bullpup for a heavy subsonic round
JG-90|—|—|bolt action|7.62x51|—
Glock 17|Glock|Austria|short recoil|9x19|polymer frame, no outside safety
Glock 18|Glock|Austria|short recoil|9x19|Glock 17 that fires on automatically
Glock 21|Glock|Austria|short recoil|.45 ACP|—
Beretta 93R|Beretta|Italy|short recoil|9x19|three-shot bursts, folding front grip
Škorpion vz. 61|Česká zbrojovka|Czechoslovakia|blowback|.32 ACP|a hook in the grip slows the bolt
Makarov PM|Izhevsk|Soviet Union|blowback|9x18|—
S&W Model 500|Smith & Wesson|United States|revolver|.500 S&W|five very large rounds
Deagle|Magnum Research / IWI|United States / Israel|gas, rotating bolt|.50 AE|a pistol that works like a rifle
Python|Colt|United States|revolver|.357 Magnum|—
RSh-12|KBP|Russia|revolver|12.7x55|fires from the lowest chamber
MTs-569|TsKIB SOO|Russia|revolver|—|—
SIG Sauer P220|SIG Sauer|Switzerland / Germany|short recoil|.45 ACP / 9x19|—
SIG Sauer P320|SIG Sauer|United States / Germany|short recoil|9x19|chosen as M17 and M18
TP-82|TOZ|Soviet Union|break action|12.5x70 / 5.45x39|survival gun of the cosmonauts, two shotgun barrels over a rifle barrel
Colt M1911A1|Colt|United States|short recoil|.45 ACP|service pistol for more than 70 years
FN Five-seveN|FN Herstal|Belgium|delayed blowback|5.7x28|20 light, fast rounds
USFA ZiP 22|USFA|United States|blowback|.22 LR|polymer block, cocked from the front
AMT Automag III|AMT|United States|short recoil|.30 Carbine|—
LAR Grizzly|L.A.R.|United States|short recoil|.45 Win Mag|a 1911 for magnum rounds
GSh-18|KBP|Russia|short recoil, rotating barrel|9x19|—
MBA Gyrojet|MB Associates|United States|rocket|13 mm rocket|fires small rockets that speed up in flight
AF2011-A1|Arsenal Firearms|Italy|short recoil|.45 ACP|two 1911 pistols in one, two bullets for one pull
MP-412 REX|Izhevsk|Russia|revolver, breaks open|.357 Magnum|—
Mateba 6 Unica|Mateba|Italy|automatic revolver|.357 Magnum|the recoil turns the cylinder, fires from the lowest chamber
1858 New Army|Remington|United States|percussion revolver|.44|loaded with powder and ball
Taurus Judge|Taurus|Brazil|revolver|.45 Colt / .410|takes shotgun shells
Redhawk 44|Ruger|United States|revolver|.44 Magnum|—
Thunder 50|Triple Action|United States|single shot|.50 BMG|a pistol for the round of a heavy machine gun
USAS-12|Daewoo|South Korea|gas|12 gauge|fully automatic
Mossberg 590M|Mossberg|United States|pump action|12 gauge|box magazine
Mossberg 500;Mossberg 590|Mossberg|United States|pump action|12 gauge|—
SPAS-12|Franchi|Italy|gas and pump|12 gauge|self-loading or by hand
Striker-12|Armsel|South Africa|revolving cylinder|12 gauge|twelve shells in a wound-up drum
DP-12|Standard Manufacturing|United States|pump action|12 gauge|two barrels, two tubes
Fostech Origin-12|Fostech|United States|gas|12 gauge|—
AA-12|Maxwell Atchisson / MPS|United States|blowback, long recoil system|12 gauge|automatic with very little kick
Citori 725|Browning|United States / Japan|break action|12 gauge|barrels one above the other
Remington 870;Remington 870 MCS;Remington 870 DM|Remington|United States|pump action|12 gauge|the most widely sold pump gun
Saiga-12|Izhmash|Russia|gas, rotating bolt|12 gauge|Kalashnikov shotgun
Vepr-12|Molot|Russia|gas, rotating bolt|12 gauge|on the receiver of the RPK
Ithaca 37;Ithaca Stakeout|Ithaca|United States|pump action|12 / 20 gauge|loads and throws out below
Kel-Tec KSG|Kel-Tec|United States|pump action|12 gauge|bullpup with two tubes
KS-23M|TOZ|Soviet Union|pump action|23 mm|barrels from those of an anti-aircraft gun
Beretta DT11|Beretta|Italy|break action|12 gauge|for clay targets
Stevens DB|Stevens|United States|break action|12 gauge|barrels side by side
Serbu Super-Shorty|Serbu|United States|pump action|12 gauge|no stock, folding front grip
RPG-7 family;RPG-7|Bazalt|Soviet Union|recoilless, rocket|40 mm tube|—
Milkor MGL|Milkor|South Africa|revolving cylinder|40x46|six grenades
FGM-148 Javelin|Raytheon / Lockheed Martin|United States|guided missile|127 mm|climbs and strikes from above
Arm Pistol|Bushmaster|United States|gas, rotating bolt|5.56x45|bullpup pistol of the 1970s, the grip swings to the side
FALO 50.41|FN Herstal|Belgium|gas, tilting bolt|7.62x51|FAL with a heavy barrel and bipod
SSG-410|Henry|United States|lever action|.410|loads through a gate at the side
Type 73|—|North Korea|gas|7.62x54R|takes a belt from the side or a magazine on top
C25|Colt Canada|Canada|gas, rotating bolt (direct)|5.56x45|C8A4
M79|Springfield Armory|United States|break action|40x46|—`;
const M = new Map(); for (const l of T.trim().split('\n')) { const [n, maker, country, action, cal, known] = l.split('|'), o = { maker, country, action, cal, known }; for (const k of n.split(';')) M.set(k.trim(), o); }
/* names of the catalogue that are the real thing but carry the round or game in brackets */
export const bare = (n) => n.replace(/ \((MW19|MWII|MWIII|BO6|BO7|BOCW)\)$/, '');
/* who identified less certainly: the shape in the source game leaves room for more than one answer */
const MID = new Set('SIG MCX (BO7)|CZ BREN 2 DMR|ACR .450|ACR DMR|Beretta ARX200|Beretta PMX|LWRC SMG-45|CMMG MkG|CMMG Four Six|Rheinmetall MG5|FightLite MCR|KAC SR-25 (BO6)|Zastava M93|CheyTac M200|Type 88|OTs-9|OTs-126|KORD-R|JG-90|Type 73|C25|M28 GDMR|HK M38A7|AR-57|IWI Uzi Pro'.split('|'));
/* w: row of the catalogue. → { maker, country, action, cal, known, sure: 'high' | 'medium' } or null when nothing real is claimed */
/* the same name in two classes, but not the same weapon */ const BYID = { 'smg|Steyr AUG A3': { maker: 'Steyr', country: 'Austria', action: 'blowback, closed bolt', cal: '9x19', known: 'AUG Para: the 9 mm form, long barrel, straight magazine' }, 'mk|Dragunov': { maker: 'Izhmash', country: 'Soviet Union', action: 'gas, rotating bolt', cal: '7.62x54R', known: 'SVDS: folding stock and short barrel, for the airborne' } };
export const identity = (w) => { const o = BYID[w[2] + '|' + w[0]] || M.get(w[0]) || M.get(bare(w[0])); return o ? { ...o, sure: MID.has(w[0]) || MID.has(bare(w[0])) || o.maker === '—' ? 'medium' : 'high' } : null; };
export const count = M.size;
