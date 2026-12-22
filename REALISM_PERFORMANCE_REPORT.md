# Realism — Performance Report
Measured: nothing quantitative yet. Observed: Phaser 4.3.0 PerkScene initialises and renders (WebGL via SwiftShader software renderer, renderer type 2) with 120 SVG textures (30 perks x 4 states, rasterised at devicePixelRatio) without errors.
Design safeguards in code: single Phaser instance guard, textures created once, scene rebuild only on selection/resize, `activePointers:4`.
**Not measured:** frame time on real mobile GPUs, memory, draw calls in a live match (no match scene exists), texture memory at DPR 3. Desktop/headless results do not prove mobile performance. Phaser vendored bundle is 1.5 MB (loaded only by `realism/index.html`).
