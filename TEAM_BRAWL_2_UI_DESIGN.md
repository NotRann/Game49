# Team Brawl 2.0: design system

All of it is the one stylesheet at the end of `js/teambrawl2.js`, limited to `.tb2` (match) and `.t2p` (character screen).

- **Teams:** yours gold `#ffc93c` with ▲, opponents red `#ff6257` with ●. The shape repeats the colour everywhere, for people who cannot tell the two apart.
- **Neutral:** page `#0b0e11`, panel `#12171c`, control `#1c232a`, text `#eef2f5`, quiet text `#a5b0ba`.
- **Type:** Kanit. 11 labels, 12–13 body, 15 names on desktop, 22 score, 30–40 result.
- **Spacing:** 6 between parts, 10 inside. Panels are square; buttons have a 4 px corner.
- **Buttons:** at least 44 px high, 40 on a phone held sideways, 36 for the three match buttons while steering sideways.
- **Skill and ultimate:** dim with a number = charging; full colour = ready; filled team colour = ultimate ready; very dim = silenced or frozen.
- **Movement:** 250 ms for things that arrive or leave. Reduced-motion settings switch it off.

Skill icons are still the game's own emoji, because every fighter's kit is defined with them.
