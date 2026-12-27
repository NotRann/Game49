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
