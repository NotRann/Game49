# Main menu: what changed

| | Before | After |
|---|---|---|
| Entries in the first row | 7 | 5 |
| Entries in the second row | 4 | 3 |
| Cards in PLAY | 3 | 4 |
| Tiles of the "all modes" hub from the main menu | 15 | 4 in MORE MODES, 6 to 7 in ของฉัน |
| Buttons traced | 66 | 37 |

Removed as entries, and where the feature is now:

- CAMPAIGN → PLAY, card CAMPAIGN
- CHALLENGES → PROGRESSION, tab ภารกิจ
- ทุกโหมด → PLAY, card MORE MODES, and ของฉัน · เควสต์ for the collection part
- มินิเกม → PLAY, card MORE MODES
- ปฏิบัติการ 49 in the Brawl hub → PLAY, card REALISM
- Local Play in the Brawl hub → MORE MODES › การ์ด › Local Play

New in the main menu: ID card, achievements and study, which could only be reached through the character page.

Repaired: Q1 on the story page closed everything and dropped to the main menu, it lists the modes again and back returns to the story page. "ดวล" in a dossier opens Skirmish again (it looked for a tile that no longer exists). The case file on the desktop shows the real version instead of v3.1.

No mode, page, save key or internal id was removed. Files: `frontend/pcm_hq.js`, `frontend/pcm_launcher.js`, `frontend/pcm_intel.js`, `nh.js`, `dossier.js`, `index.html`, tests.

Left as they are: the look of the hubs, the classic home, the name PLAY › Brawl › Brawl.
