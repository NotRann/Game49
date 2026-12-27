# Rooms and ways (Arena FPS)
Universe: `PCM_REALISM_ARENA`. Written by `arsenal/tools/arena_routes.mjs -w` from the net the computer players use. Do not edit by hand.

### LAST BUS (`lastbus`, compact)

Rooms: Open bus, Workshop ×2, Bus stops ×2, Gate ×2.

| From | To | How |
|---|---|---|
| Gate | Workshop | door |
| Bus stops | Gate | open |
| Gate | Open bus | open |
| Bus stops | Open bus | open |
| Bus stops | Workshop | low |

### KILNSIDE (`kilnside`, intermediate)

Rooms: Kiln, Loft, Flue tunnel (below ground), Quay, Brick store ×2, Loading bay ×2, Drying deck ×2, Side yard ×2, Clay yard.

| From | To | How |
|---|---|---|
| Loading bay | Brick store | door |
| Loading bay | Side yard | open |
| Side yard | Drying deck | stair |
| Side yard | Flue tunnel | stair |
| Drying deck | Flue tunnel | drop, drop (one way) |
| Side yard | Clay yard | open |
| Loading bay | Quay | open |
| Brick store | Quay | door |
| Side yard | Quay | open |
| Side yard | Kiln | door |
| Drying deck | Loft | bridge |
| Drying deck | Kiln | drop, drop (one way) |
| Loft | Kiln | stair |
| Kiln | Flue tunnel | drop, drop (one way) |
| Loft | Flue tunnel | drop, drop (one way) |
| Loft | Side yard | drop, drop (one way) |
| Kiln | Clay yard | door |
| Loft | Clay yard | drop, drop (one way) |
| Quay | Kiln | door |

### GRAND CURVE (`grandcurve`, complex)

Rooms: Great hall, Gallery, Platforms, Platform ends ×2, Footbridge ×2, Goods hall, Offices, Underpass ×2 (below ground), Service corridor (below ground), Side tunnel ×2 (below ground), Tenement ×2, Station road ×2, End street ×2, Back corner ×2, The square, Forecourt.

| From | To | How |
|---|---|---|
| End street | Back corner | open |
| End street | Tenement | door |
| End street | Side tunnel | stair |
| End street | Station road | open |
| Station road | Platform ends | open |
| End street | Platform ends | open |
| Tenement | Back corner | stair |
| Platform ends | Side tunnel | drop, drop (one way) |
| End street | Goods hall | door |
| Back corner | The square | open |
| Offices | Goods hall | stair |
| Platform ends | Goods hall | door |
| Footbridge | Platform ends | stair |
| Footbridge | Station road | drop, drop (one way) |
| Goods hall | The square | door |
| Footbridge | Side tunnel | drop, drop (one way) |
| Footbridge | Goods hall | drop, drop (one way) |
| Footbridge | Offices | bridge |
| Offices | Platform ends | drop, drop (one way) |
| Forecourt | Station road | open |
| Station road | Great hall | door |
| Footbridge | Great hall | drop, drop (one way) |
| Gallery | Great hall | stair |
| Gallery | Footbridge | bridge |
| Forecourt | Great hall | door |
| Great hall | Platform ends | door |
| Platform ends | Platforms | open |
| Footbridge | Platforms | drop, drop (one way) |
| Platforms | Side tunnel | drop, drop (one way) |
| Great hall | Underpass | stair |
| Gallery | Underpass | drop, drop (one way) |
| Platforms | Underpass | drop, drop (one way) |
| Side tunnel | Underpass | tunnel |
| Goods hall | Underpass | stair |
| Offices | Underpass | drop, drop (one way) |
| Platforms | Service corridor | drop, drop (one way) |
| Underpass | Service corridor | tunnel |
| Great hall | Platforms | door |
| Platforms | Goods hall | door |
| Offices | The square | drop, drop (one way) |
| Back corner | Goods hall | low |

### INK RAIN (`inkrain`, complex)

Rooms: Plaza, Market ×2, Market upstairs ×2, Rooftops ×2, Corner shop ×2, Old flats ×2, Noodle row ×2, Office house ×2, Passage (below ground), Market lane ×2, Back lane ×2, Side street ×2, Flats road ×2.

| From | To | How |
|---|---|---|
| Side street | Flats road | open |
| Side street | Old flats | door |
| Flats road | Old flats | door |
| Market lane | Side street | open |
| Market lane | Market | door |
| Market upstairs | Market | stair |
| Rooftops | Market | drop, drop (one way) |
| Rooftops | Market upstairs | stair |
| Side street | Noodle row | stair |
| Flats road | Back lane | open |
| Market upstairs | Market lane | drop, drop (one way) |
| Back lane | Office house | stair |
| Flats road | Noodle row | stair |
| Flats road | Office house | stair |
| Market upstairs | Passage | drop, drop (one way) |
| Market | Passage | stair |
| Market lane | Passage | drop, drop (one way) |
| Side street | Passage | drop, drop (one way) |
| Rooftops | Market lane | drop, drop (one way) |
| Side street | Plaza | open |
| Flats road | Plaza | open |
| Rooftops | Corner shop | stair |
| Market lane | Corner shop | stair |
| Market lane | Plaza | open |
| Plaza | Passage | stair |
| Plaza | Back lane | open |
| Market lane | Back lane | open |
| Corner shop | Back lane | stair |

### M.V. AURELIA (`aurelia`, intermediate)

Rooms: Ballroom, Ballroom gallery, Cabins ×2, Suites ×2, Sun deck, Engine room ×2 (below ground), Fore deck ×2, North side, South side.

| From | To | How |
|---|---|---|
| Fore deck | Engine room | stair |
| Fore deck | Suites | stair |
| Suites | Engine room | drop, drop (one way) |
| Fore deck | North side | open |
| Fore deck | Cabins | door |
| Suites | Cabins | stair |
| Fore deck | South side | open |
| Sun deck | Suites | stair |
| Sun deck | Cabins | drop, drop (one way) |
| Cabins | Engine room | drop, drop (one way) |
| North side | Cabins | door |
| Cabins | South side | door |
| Suites | Ballroom | drop, drop (one way) |
| Suites | Ballroom gallery | bridge |
| Cabins | Ballroom | open |
| Ballroom gallery | Ballroom | drop, drop (one way) |
| Sun deck | Ballroom | drop, drop (one way) |
| Sun deck | Ballroom gallery | drop, drop (one way) |
| Sun deck | North side | drop, drop (one way) |
| Ballroom gallery | Cabins | drop, drop (one way) |
| Sun deck | South side | drop, drop (one way) |
| Ballroom | Engine room | stair |

### LANTERN LINE (`lanternline`, intermediate)

Rooms: Under the line ×2, Elevated line, Tea house ×2, Arcade ×2, Back shop ×2, Storm drain (below ground), Lantern alley ×2, Arcade court ×2, Street end ×2.

| From | To | How |
|---|---|---|
| Street end | Under the line | open |
| Elevated line | Under the line | drop, drop (one way) |
| Street end | Back shop | stair |
| Under the line | Back shop | door |
| Lantern alley | Street end | open |
| Street end | Tea house | door |
| Under the line | Arcade court | open |
| Tea house | Under the line | door |
| Lantern alley | Tea house | door |
| Lantern alley | Storm drain | stair |
| Lantern alley | Under the line | open |
| Under the line | Storm drain | drop, drop (one way) |
| Lantern alley | Arcade court | open |
| Lantern alley | Arcade | stair |
| Arcade | Arcade court | door |

### COLD CUT (`coldcut`, intermediate)

Rooms: Work floor, Hanging office, Cold store ×2, Hanging room, Floor drain (below ground), Dock, Side yard ×2, Store ×2, Gap ×2, Pens.

| From | To | How |
|---|---|---|
| Side yard | Floor drain | stair |
| Side yard | Gap | open |
| Gap | Pens | open |
| Pens | Store | stair |
| Gap | Store | open |
| Side yard | Dock | open |
| Side yard | Work floor | door |
| Side yard | Cold store | door |
| Hanging office | Work floor | stair |
| Hanging office | Cold store | drop, drop (one way) |
| Cold store | Floor drain | drop, drop (one way) |
| Cold store | Gap | door |
| Dock | Hanging office | stair, stair (one way) |
| Work floor | Dock | door |
| Work floor | Cold store | open |
| Cold store | Hanging room | open |
| Gap | Hanging room | drop, drop (one way) |
| Hanging room | Floor drain | stair |
| Work floor | Hanging room | open |
| Hanging room | Pens | door |

### DUST BORE (`dustbore`, intermediate)

Rooms: Drill floor, Under the rig, Well cellar (below ground), Control house ×2, Camp ×2, Pipe yard ×2, Tank row ×2, Motor pool ×2.

| From | To | How |
|---|---|---|
| Camp | Tank row | open |
| Camp | Pipe yard | open |
| Pipe yard | Control house | door |
| Camp | Motor pool | open |
| Tank row | Motor pool | open |
| Control house | Motor pool | door |
| Motor pool | Well cellar | stair |
| Pipe yard | Motor pool | open |
| Tank row | Pipe yard | open |
| Motor pool | Under the rig | open |
| Motor pool | Drill floor | stair |
| Drill floor | Under the rig | drop, drop (one way) |
| Under the rig | Well cellar | drop, drop (one way) |
| Drill floor | Well cellar | drop, drop (one way) |
| Pipe yard | Under the rig | open |
| Pipe yard | Drill floor | stair |

### EMBER GRAND (`emberhouse`, complex)

Rooms: Lobby, Second floor, Third floor, Wing ×2, Upper rooms ×2, Garage (below ground), Fountain court, Gatehouse ×2, Drive, Side garden ×2, Service yard, Passage ×2, Wing side ×2.

| From | To | How |
|---|---|---|
| Wing side | Service yard | open |
| Wing side | Side garden | open |
| Side garden | Drive | open |
| Side garden | Gatehouse | stair |
| Wing side | Wing | door |
| Side garden | Wing | door |
| Upper rooms | Wing | stair |
| Upper rooms | Side garden | drop, drop (one way) |
| Gatehouse | Drive | stair |
| Side garden | Garage | stair |
| Wing | Garage | drop, drop (one way) |
| Upper rooms | Garage | drop, drop (one way) |
| Service yard | Wing | door |
| Wing | Passage | door |
| Upper rooms | Passage | drop, drop (one way) |
| Side garden | Fountain court | open |
| Drive | Fountain court | open |
| Service yard | Passage | open |
| Passage | Garage | drop, drop (one way) |
| Passage | Fountain court | open |
| Fountain court | Garage | drop, drop (one way) |
| Passage | Lobby | door, door (one way) |
| Second floor | Lobby | stair |
| Third floor | Lobby | drop, drop (one way) |
| Third floor | Second floor | stair |
| Lobby | Garage | stair |
| Second floor | Garage | drop, drop (one way) |
| Third floor | Fountain court | drop, drop (one way) |
| Lobby | Fountain court | door |
| Service yard | Lobby | door |
| Second floor | Fountain court | drop, drop (one way) |

### IVY WORKS (`ivyworks`, intermediate)

Rooms: Dry canal (below ground), Pipe bridges, Engine hall ×2, Canal store ×2, Middle yard, Works gate ×2, Tank yard ×2, Wood ×2.

| From | To | How |
|---|---|---|
| Works gate | Engine hall | door |
| Canal store | Wood | stair |
| Works gate | Canal store | stair |
| Works gate | Middle yard | open |
| Canal store | Middle yard | stair |
| Canal store | Pipe bridges | door |
| Pipe bridges | Middle yard | stair |
| Middle yard | Wood | open |
| Wood | Dry canal | stair |
| Wood | Tank yard | open |
| Tank yard | Dry canal | stair |
| Engine hall | Middle yard | door |
| Engine hall | Tank yard | door |
| Tank yard | Middle yard | open |
| Middle yard | Dry canal | drop, stair |
| Pipe bridges | Dry canal | drop, drop (one way) |

### FLAK RIDGE (`flakridge`, intermediate)

Rooms: Gun ridge, Cave (below ground), Bunker ×2, Camp ×2, Trench line ×2, Palm grove ×2, North jungle ×2, North slope ×2, Foot of the ridge.

| From | To | How |
|---|---|---|
| Camp | Palm grove | open |
| Camp | Trench line | open |
| Palm grove | Trench line | open |
| Camp | North jungle | open |
| North jungle | Bunker | stair |
| Camp | Cave | stair |
| Camp | Foot of the ridge | open |
| Palm grove | Foot of the ridge | open |
| Camp | North slope | open |
| North slope | Foot of the ridge | open |
| Foot of the ridge | Cave | drop, drop (one way) |
| Bunker | North slope | stair |
| Foot of the ridge | Gun ridge | stair |
| North jungle | North slope | open |
| Gun ridge | Cave | drop, drop (one way) |
| Palm grove | North slope | open |
| Trench line | North slope | open |
| North slope | Gun ridge | stair |
| Palm grove | North jungle | open |
| North slope | Cave | stair |

### PINE LINE (`pineline`, compact)

Rooms: Log clearing, Trench ×2, Dugout ×2, Rear line ×2, Pine wood ×2.

| From | To | How |
|---|---|---|
| Rear line | Pine wood | open |
| Rear line | Trench | open |
| Pine wood | Trench | open |
| Rear line | Dugout | door |
| Rear line | Log clearing | open |
| Trench | Log clearing | open |
| Pine wood | Log clearing | open |
| Pine wood | Dugout | low |

### HIGH TERRACE (`highterrace`, complex)

Rooms: Cistern (below ground), Pylon terrace, Upper house ×2, Cliff house ×2, Cliff lane ×2, Upper lane ×2, Tea house ×2, Joiner ×2, Middle terrace, Terrace edge ×2, Middle lane ×2, Corner house ×2, Grocer ×2, Barn ×2, Cistern front ×2, Fountain square, Lower street ×2, Lower gardens ×2, Orchard ×2, South yard.

| From | To | How |
|---|---|---|
| Lower street | Lower gardens | open |
| Terrace edge | Lower street | stair |
| Terrace edge | Joiner | stair |
| Lower gardens | Barn | door |
| Cliff lane | Cliff house | bridge |
| Terrace edge | Middle lane | open |
| Joiner | Middle lane | door |
| Middle lane | Lower street | stair |
| Cliff lane | Middle lane | stair |
| Lower street | Orchard | open |
| Lower gardens | Orchard | open |
| Barn | Orchard | door |
| Lower street | Corner house | door |
| Orchard | Corner house | door |
| Cliff lane | Upper lane | bridge |
| Cliff house | Upper lane | bridge |
| Middle lane | Upper lane | stair |
| Middle lane | Tea house | door |
| Upper lane | Upper house | bridge |
| Lower street | Cistern front | open |
| Lower street | Fountain square | open |
| Middle lane | Cistern front | stair |
| Cistern front | Fountain square | open |
| Fountain square | Orchard | open |
| Orchard | Grocer | stair |
| Orchard | South yard | open |
| Upper lane | Middle terrace | drop, drop (one way) |
| Middle lane | Middle terrace | open |
| Tea house | Middle terrace | bridge |
| Middle terrace | Cistern | stair |
| Fountain square | Grocer | stair |
| Middle terrace | Cistern front | drop, drop (one way) |
| Upper lane | Pylon terrace | bridge |
| Upper house | Pylon terrace | bridge |
| Grocer | South yard | stair |
| Fountain square | South yard | open |
| Cistern | Cistern front | door |
| Pylon terrace | Middle terrace | stair |

### ROTORFALL (`rotorfall`, intermediate)

Rooms: Crash square, Qanat (below ground), Tall house ×2, Flour shop ×2, Rooftops ×2, Clinic ×2, Inn ×2, Market ×2, North lane ×2, Clinic front ×2, Outer road ×2, Inn yard ×2.

| From | To | How |
|---|---|---|
| Outer road | Inn yard | open |
| Outer road | Clinic | stair |
| Outer road | Tall house | stair |
| Rooftops | Tall house | stair |
| Outer road | Clinic front | open |
| Clinic | Clinic front | stair |
| Inn yard | Clinic front | open |
| Clinic front | Qanat | stair |
| Outer road | North lane | open |
| Tall house | North lane | stair |
| Inn yard | Inn | door |
| Rooftops | North lane | drop, drop (one way) |
| North lane | Market | open |
| Outer road | Market | open |
| Clinic front | Crash square | open |
| Clinic front | Market | open |
| Inn yard | Market | open |
| Inn | Market | door |
| Market | Crash square | open |
| Crash square | Qanat | drop, drop (one way) |
| North lane | Flour shop | door |
| Rooftops | Flour shop | stair |
| Inn | North lane | door |
| Inn yard | North lane | open |
| Flour shop | Market | door |

### NIGHT FREIGHT (`nightfreight`, compact)

Rooms: Van yard, Warehouse ×2, Gate ×2, Behind the boxes ×2, Fence side ×2.

| From | To | How |
|---|---|---|
| Gate | Fence side | open |
| Fence side | Warehouse | door |
| Gate | Warehouse | door |
| Gate | Behind the boxes | open |
| Gate | Van yard | open |
| Behind the boxes | Van yard | open |
| Van yard | Warehouse | door |
| Warehouse | Behind the boxes | door |

### TOUCHDOWN (`touchdown`, intermediate)

Rooms: Capsule crater, Lava tube (below ground), Parachute ledge ×2, Station ×2, Observation dome ×2, Station roof ×2, Rock arch ×2, Station yard ×2, Canyon mouth ×2, Under the ledge ×2, Red flat ×2.

| From | To | How |
|---|---|---|
| Canyon mouth | Under the ledge | open |
| Canyon mouth | Station | door |
| Station roof | Station | stair |
| Under the ledge | Parachute ledge | stair |
| Canyon mouth | Station yard | open |
| Station | Station yard | door |
| Station roof | Station yard | stair |
| Canyon mouth | Red flat | open |
| Under the ledge | Red flat | open |
| Station yard | Lava tube | stair |
| Station yard | Red flat | open |
| Red flat | Lava tube | drop, drop (one way) |
| Red flat | Parachute ledge | stair |
| Station roof | Observation dome | drop, drop (one way) |
| Station yard | Observation dome | door |
| Station yard | Capsule crater | open |
| Red flat | Capsule crater | open |
| Under the ledge | Capsule crater | open |
| Under the ledge | Rock arch | open |
| Parachute ledge | Rock arch | stair |
| Capsule crater | Lava tube | drop, drop (one way) |
| Capsule crater | Rock arch | open |
| Station yard | Rock arch | open |
| Observation dome | Rock arch | door |

### BURNT BORDER (`burntborder`, intermediate)

Rooms: Statue square, Storm drain (below ground), Burning tower, Brick house ×2, Border office ×2, Corner shop ×2, Roof bridge ×2, Checkpoint, Tower court, Behind the tower, Outer road ×2, Border yard ×2.

| From | To | How |
|---|---|---|
| Outer road | Border yard | open |
| Border yard | Border office | stair |
| Outer road | Brick house | door |
| Outer road | Border office | stair |
| Border office | Roof bridge | stair |
| Roof bridge | Border yard | drop, drop (one way) |
| Outer road | Behind the tower | open |
| Outer road | Tower court | open |
| Brick house | Tower court | door |
| Tower court | Behind the tower | open |
| Tower court | Statue square | open |
| Outer road | Statue square | open |
| Border yard | Statue square | open |
| Statue square | Storm drain | stair |
| Border yard | Corner shop | door |
| Roof bridge | Corner shop | stair |
| Statue square | Corner shop | door |
| Behind the tower | Burning tower | stair |
| Tower court | Burning tower | stair |
| Corner shop | Checkpoint | door |
| Border yard | Checkpoint | open |
| Statue square | Checkpoint | open |
| Tower court | Storm drain | stair |
