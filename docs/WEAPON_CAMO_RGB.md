# RGB and living weapon finishes (v4.00)
25 finishes in the category `rgb`: 10 RGB, 10 premium, 5 living (two waves, three contour maps). Data and shaders: `arsenal/src/camo_rgb.js`. They use the camouflage system that was there (`camo.js`): weapon space in centimetres, material zones, wear, edges and roughness stay.

- **Colour, light and reflection are separate.** The colour lies on the surface, light is a slider and a graphics setting, metal and roughness belong to the finish.
- **One set of values for each finish**, shared by every material that wears it. A slider changes numbers on the graphics card; nothing is painted or built again. Saved in `localStorage.pcmCamoRgb`, one set for a finish on all weapons.
- **Another way of moving** is part of the finish's name (`rgbflow~pulse`), as with the surfaces of plain colours, and so is kept for each weapon and in saved builds. It is offered for the 10 RGB finishes.
- **Settings:** Animated camo quality (Off, Low, High, Ultra), RGB animation, Emissive effects, Reactive camo effects, Camo material resolution. Off: the finish stays and stands still.
- **Nothing flashes:** changes take a third of a second or more.
- **Unlocks:** two are free, the others are earned like the rest of the collection. Nothing that existed was changed.

Checks: `frontend/tests/camo_rgb_test.py`. Not verified: real graphics cards and phones, Safari, Firefox.
