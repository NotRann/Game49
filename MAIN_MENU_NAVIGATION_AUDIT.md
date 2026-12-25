# Main menu: every button and where it really goes

Traced by `frontend/tests/menu_trace.py`: each button is pressed in a fresh page and the screen it lands on is read from the page, not from its label. 66 buttons before the change, 37 after (the trace opens each hub once; actions on PLAY cards that are folded on a phone are listed under the map).

Handlers: `frontend/pcm_hq.js` (sections, secondary row, PLAY), `frontend/pcm_launcher.js` (engine cards and their actions), `nh.js` (hubs: battleHub, brawlHub, cardHub, miniHub, storyHub), `home.js` (☰ sheet of the character page).

## Before (v3.21)

| Screen | Button | Internal id | Lands on |
|---|---|---|---|
| menu | PLAY | `0` | hq:play > realism |
| menu | CAMPAIGN | `1` | hq:play > campaign |
| menu | OPERATORS | `2` | fullscreen:g49chatBtn,bpXP |
| menu | ARSENAL | `3` | overlay:arsenal3d |
| menu | PROGRESSION | `4` | overlay:season > เส้นทาง 24 |
| menu | CHALLENGES | `5` | overlay:season > ภารกิจ |
| menu | SETTINGS | `6` | overlay:settings |
| menu row 2 | การ์ด 49 | `cards` | overlay:cards |
| menu row 2 | มินิเกม | `mini` | hub:mini |
| menu row 2 | ทุกโหมด | `modes` | hub:battle |
| menu row 2 | แพตช์โน้ต | `notes` | arena: 📋 Patch Notes | 📋 แพตช์โน้ต |
| PLAY | Quick Match | `qm` | first-person arena (since v3.47) |
| PLAY | Legacy Mode | `legacy` | overlay:operations > LEGACY MODE |
| PLAY | Operation 49 | `cp` | overlay:operations > OPERATION 49 |
| PLAY | Loadout | `arsenal` | arena: 🎖️ ปฏิบัติการ 49 | ปฏิบัติการ 49 |
| PLAY | Realism: Breach | `breach` | overlay:breach |
| PLAY | Brawl | `hub` | hub:brawl |
| PLAY | Story | `story` | hub:story |
| hub:mini | เรียงแถว 49ใหม่ | `m3` | arena:  | 💎 เรียงแถว 49 |
| hub:mini | วอร์ดวน 49 | `ww` | arena: 📋 วอร์ดวน 49 | 🧩 วอร์ดวน 49 |
| hub:mini | Arcade คลาสสิก | `classic` | arena:  | 🎯 Arcade คลาสสิก |
| hub:mini | 🥅 Penalty Showdown | `classic|mPen` | arena:  | ภารุจ |
| hub:mini | 🧱 Boss Assault | `classic|mBrk` | arena:  | 📄 |
| hub:mini | Candidate Cup | `fb` | arena:  | คุณกด ⚡ อัลติเอง |
| hub:mini | 49-dle | `dle` | arena:  | 🎮 มินิเกม |
| hub:mini | เวรวุ่น 49 | `wr` | arena:  | 🎮 มินิเกม |
| hub:mini | Hell Week | `hell` | arena:  | 📅 Hell Week |
| hub:mini | Dorm Manager | `dorm` | arena:  | 🏢 Dorm Manager |
| hub:battle | Brawl | `brawlhub` | hub:brawl |
| hub:battle | Card turn base | `cardtb` | hub:card |
| hub:battle | Tactical Brawl | `tactb` | overlay:tactical |
| hub:battle | Smash 49 | `smash` | overlay:smash |
| hub:battle | ผู้บังคับหมู่ 49 | `mission` | arena:  | 🗺️ ผจญภัย |
| hub:battle | REALISM: BREACH | `breach` | overlay:breach |
| hub:battle | Attack on Thos | `td` | arena:  | 🏯 Attack on Thos |
| hub:battle | มินิเกม | `mini` | hub:mini |
| hub:battle | ตัวละครของฉัน | `mine` | arena: 🎨 ตัวละครของฉัน | 🎨 ตัวละครของฉัน |
| hub:battle | เควสต์ร่าง | `quest` | overlay:quests |
| hub:battle | ปฏิทินคริสต์มาส | `advc` | overlay:advent |
| hub:battle | Codex | `codex` | arena: 📖 Codex | INTEL ARCHIVE · 202 FILESคลังข่าวกรองประ |
| hub:battle | BETA | `beta` | page:/dungeon.html |
| hub:battle | 🗝️ ดันเจี้ยน | `battle|mBetaDg` | page:/dungeon.html |
| hub:battle | 🛡️ Lane War | `battle|mBetaLw` | page:/lanewar.html |
| hub:battle | Patch Notes | `patch` | arena: 📋 Patch Notes | 📋 แพตช์โน้ต |
| hub:brawl | Skirmish | `skirm` | arena: 🎯 เลือกกำลังพล | เลือกนักสู้ |
| hub:brawl | Team Brawl | `team` | arena: 🎯 เลือกกำลังพล | Team Brawl |
| hub:brawl | 👥 2v2 | `battle|mTB2` | arena: 🎯 เลือกกำลังพล | Team Brawl |
| hub:brawl | 👥 3v3 | `battle|mTB3` | arena: 🎯 เลือกกำลังพล | Team Brawl |
| hub:brawl | Survival | `surv` | arena: 🧟 Survival | 🧟 Survival |
| hub:brawl | Daily Challenge | `daily` | arena: 🗓️ Daily Challenge | 🗓️ Daily Challenge |
| hub:brawl | Tournament | `tourn` | arena: 🏆 Tournament | 🏆 Brawl Tournament |
| hub:brawl | Boss Rush | `rush` | arena: 👑 Boss Rush | 👑 Boss Rush |
| hub:brawl | ปฏิบัติการ 49 | `opx` | overlay:operations > OPERATION |
| hub:brawl | Local Play | `local` | arena: 👥 Local Play | 👥 Local Play |
| hub:card | Versus Bot | `vsbot` | arena: 🤖 Versus Bot | 🤖 Versus Bot |
| hub:card | ออนไลน์ | `online` | arena:  | 🌐 ออนไลน์ 2 เครื่อง |
| hub:card | Tower | `tower` | arena: เลือกทีม | คุณ: เลือก 3 ใบ |
| hub:card | Roguelite | `rogue` | arena: 🗺️ Roguelite | 🗺️ Roguelite: เลือก 1 คนเริ่มต้น |
| hub:card | Auto Battle | `auto` | arena: 🧩 Auto Battle | 🧩 รอบ 1/20❤️ 100🪙 8🌍 เลือกสภาพแวดล้อม |
| hub:card | Local Play | `local` | arena: 👥 Local Play | 👥 Local Play |
| hub:story | Q1 PCM Game | `q` | hq:menu |
| hub:story | Q2 he.exe | `hexe` | hub:story |
| hub:story | Q3 Kardia | `kardia` | hub:story |
| hub:story | Q4 ด้ายสุดท้าย | `lt` | page:/lastthread.html |
| hub:story | Q5 หมึกสุดท้าย | `li` | page:/lastink.html |
| hub:story | Q6 THE DEAD FREQUENCY | `q6` | fullscreen:q6,q6ui |
| hub:story | 📖 เรื่องที่ผ่านมา | `—` | hub:story |

## After

| Screen | Button | Internal id | Lands on |
|---|---|---|---|
| menu | PLAY | `play` | hq:play > realism |
| menu | OPERATORS | `operators` | fullscreen:g49chatBtn,bpXP |
| menu | ARSENAL | `arsenal` | overlay:arsenal3d |
| menu | PROGRESSION | `progress` | overlay:season > เส้นทาง 24 |
| menu | SETTINGS | `settings` | overlay:settings |
| menu row 2 | การ์ดสะสม 49 | `cards` | overlay:cards |
| menu row 2 | ของฉัน · เควสต์ | `mine` | hub:battle |
| menu row 2 | แพตช์โน้ต | `notes` | arena: 📋 Patch Notes | 📋 แพตช์โน้ต |
| PLAY | Quick Match | `qm` | first-person arena (since v3.47) |
| PLAY | Legacy Mode | `legacy` | overlay:operations > LEGACY MODE |
| PLAY | Operation 49 | `cp` | overlay:operations > OPERATION 49 |
| PLAY | ชุดลงสนาม | `arsenal` | arena: 🎖️ ปฏิบัติการ 49 | ปฏิบัติการ 49 |
| PLAY | Realism: Breach | `breach` | overlay:breach |
| PLAY | Brawl | `hub` | hub:brawl |
| PLAY | Story | `story` | hub:story |
| PLAY | การ์ด · กลยุทธ์ | `modes` | hub:battle |
| hub:battle | ตัวละครของฉัน | `mine` | arena: 🎨 ตัวละครของฉัน | 🎨 ตัวละครของฉัน |
| hub:battle | เควสต์ร่าง | `quest` | overlay:quests |
| hub:battle | ปฏิทินคริสต์มาส | `advc` | overlay:advent |
| hub:battle | Codex | `codex` | arena: 📖 Codex | INTEL ARCHIVE · 202 FILESคลังข่าวกรองประ |
| hub:battle | บัตรประจำตัว | `prof` | overlay:profile |
| hub:battle | ความสำเร็จ | `ach` | arena: 🏅 Achievements | 🏅 เหรียญตรา 0/52 |
| hub:battle | ทบทวนความรู้ | `med` | overlay:study |
| hub:brawl | Skirmish | `skirm` | arena: 🎯 เลือกกำลังพล | เลือกนักสู้ |
| hub:brawl | Team Brawl | `team` | arena: 🎯 เลือกกำลังพล | Team Brawl |
| hub:brawl | 👥 2v2 | `battle|mTB2` | arena: 🎯 เลือกกำลังพล | Team Brawl |
| hub:brawl | 👥 3v3 | `battle|mTB3` | arena: 🎯 เลือกกำลังพล | Team Brawl |
| hub:brawl | Survival | `surv` | arena: 🧟 Survival | 🧟 Survival |
| hub:brawl | Daily Challenge | `daily` | arena: 🗓️ Daily Challenge | 🗓️ Daily Challenge |
| hub:brawl | Tournament | `tourn` | arena: 🏆 Tournament | 🏆 Brawl Tournament |
| hub:brawl | Boss Rush | `rush` | arena: 👑 Boss Rush | 👑 Boss Rush |
| hub:story | Q1 PCM Game | `q` | hub:battle |
| hub:story | Q2 he.exe | `hexe` | sheet:he.exe |
| hub:story | Q3 Kardia | `kardia` | overlay:kardia |
| hub:story | Q4 ด้ายสุดท้าย | `lt` | page:/lastthread.html |
| hub:story | Q5 หมึกสุดท้าย | `li` | page:/lastink.html |
| hub:story | Q6 THE DEAD FREQUENCY | `q6` | fullscreen:q6,q6ui |
| hub:story | 📖 เรื่องที่ผ่านมา | `—` | hub:story |

Q1 landed on the main menu before the change: the button was broken from the HQ. `BETA` and its first chip open the same page on purpose (the tile is the whole group).
