# Brawl: balance and test report

**Emulated Chromium and bot fights only. No real players, phones, Safari, Firefox or two-device online matches.**

## Win rates against the whole roster
Old: 40 fights per character. New: 80. Each character has a damage multiplier in `js/brsig_tune.js`, set by simulation; the target was halfway between the old win rate and the average of the group. This also adjusts characters whose weapon did not change.

| Group | Average | Lowest | Highest | Spread (points) |
|---|---|---|---|---|
| Normal, old | 34 % | 8 % | 68 % | 11.8 |
| Normal, new | 36 % | 15 % | 65 % | 10.5 |
| Secret, old | 65 % | 0 % | 98 % | 21.1 |
| Secret, new | 64 % | 22 % | 90 % | 14.6 |

Secret characters are meant to be stronger, as before.

## Shared limits, for all 115
- 5 s between ultimates (14 s for time stop). Before, damage could recharge an ultimate almost at once.
- A stun soon after another lasts a third as long, and none lasts over 3.2 s.
- At most 220 projectiles from new weapons and 90 placed objects.

## Bug found and fixed
Older signature scripts did not use the shared random seed, so two phones in an online Brawl could see different fights. Same seed now gives the same fight, tested in 12 team fights and, for each character, a mirror fight. **Both players must have the new version: refresh both.**

## Tests: `frontend/tests/brawl_signature_test.py`
- PASS: 79 characters use 46 mechanics, none shared by more than 3
- PASS: no cone flash that stuns is left 

- PASS: every mechanic is used 

- PASS: mirror matches: all 115 finish and both sides deal damage
- PASS: no stun lock: longest stun under 4.2 s and under 35 % of the time
- PASS: every new skill and ultimate changes the fight
- PASS: counterplay: interrupt, counter, deflect, wall, bubble, missed rush
- PASS: 3v3: same seed gives the same fight (needed for online)
- PASS: worst case 3v3 of one character: under 5 ms per frame, under 260 objects
- PASS: no script warnings
- PASS: no mechanic family is unwinnable against another (15 to 85 %)

Also passed: character selection 51 / 51; one live 1v1 on a 390 x 844 screen started through the menus.

## Limits
- Sounds are short generated tones, one per mechanic, pitched per character. Nobody has listened to them.
- Bots do not dodge telegraphs the way people do, so slow, readable attacks may be weaker against humans than these numbers say.
- Special modes (Tower, Boss Rush, survival) were not re-balanced.
- Off switch: `localStorage.brsig='0'`.

Values by character:

| Character | Old | New |
|---|---|---|
| ภารุจ ตั้งเทียนทอง | 35 % | 38 % |
| ปวีร์ วิลาศชัยเจริญ | 38 % | 39 % |
| พีรภาพ เข็มทอง | 42 % | 36 % |
| ฐิรกร เณรยอด | 18 % | 29 % |
| ภูมิพัฒน์ จิตการค้า | 15 % | 25 % |
| อิทธิพัทธ์ ธีราวัฒนานนท์ | 60 % | 49 % |
| พชร เพชรโชติ | 25 % | 28 % |
| ภาสวุฒิ ณ นคร | 22 % | 20 % |
| ศตายุ ไพรจรุงสิทธิ์ | 42 % | 35 % |
| ปัณณธร ยุคันตพรพงษ์ | 8 % | 15 % |
| ดุลยวัต เสรีวัฒนา | 22 % | 46 % |
| ขจรศักดิ์ ดาวเรือง | 22 % | 28 % |
| ภคณจิตต์ ทัศนประเสริฐ | 32 % | 32 % |
| นายเซมเบ้ | 35 % | 20 % |
| ชัยวุฒิ เกียรติผดุงกุล | 55 % | 31 % |
| สายลับ กันตพิชญ์ | 85 % | 84 % |
| LGTV ปาลิน | 78 % | 90 % |
| หน่วยรบพิเศษ พชร | 80 % | 62 % |
| หน่วยจู่โจมทางน้ำ อิทธิพัทธ์ | 82 % | 76 % |
| หมอสมอง ปาลินธน์ | 62 % | 59 % |
| มาราธอน นันทวัชร์ | 92 % | 79 % |
| นักกิน กันตพิชญ์ | 92 % | 72 % |
| ทหารเรือ พร้อม | 78 % | 65 % |
| ผู้กำกับ ปรินทร์ | 68 % | 36 % |
| นักเทรด ทศธรรมรังสี | 50 % | 55 % |
| ตัวตลก พชร | 0 % | 31 % |
| HR สิรภพ | 32 % | 50 % |
| ดีว่า พรหมพิริยะ | 10 % | 22 % |
| Shockz กันตพิชญ์ | 62 % | 68 % |
| ศิวัจน์ วัฒนะศรีพงษ์ | 25 % | 29 % |
| ยศกร ชวรัตนานันท์ | 32 % | 41 % |
| ปณิกต์ เกียรติยุทธชาติ | 32 % | 35 % |
| โชติพัฒน์ ศยามพรรณราย | 55 % | 48 % |
| ภูมิ แสงทอง | 40 % | 46 % |
| ภูดิศ แก้วภักดี | 50 % | 31 % |
| บูรพา อาชากุลวาณิช | 28 % | 24 % |
| สิริกร ปิติเจริญกุล | 12 % | 19 % |
| บุญกัญจน์ อร่ามรุ่งโรจน์ | 42 % | 50 % |
| นที ศรีหิรัญพัลลภ | 30 % | 30 % |
| ศุภกฤต เนียมน้อม | 40 % | 44 % |
| รัญชน์ เทวาขลาอังกูร | 22 % | 18 % |
| ชัยวัฒน์ แซ่ตั้ง | 22 % | 28 % |
| จิรรัตน์ พิสารวัฒนา | 38 % | 44 % |
| ทศพล แท่นหยู | 32 % | 30 % |
| จอห์นนี่ เรือ | 88 % | 57 % |
| #59 | 82 % | 81 % |
| EOD อิทธิพัทธ์ | 88 % | 78 % |
| ผบ.สนาม วิศเวศ | 80 % | 75 % |
| โดดร่ม ภารุจ | 75 % | 69 % |
| มือเบส จุฑาภัทร | 65 % | 54 % |
| หัวหน้ากลุ่ม ปณิกต์ | 52 % | 51 % |
| คริสต์มาส ภูมิ | 65 % | 56 % |
| อีสาน ณัฐพล | 82 % | 81 % |
| ศัลยแพทย์ พีรภาพ | 75 % | 61 % |
| นักมายากล คุณานนท์ | 48 % | 61 % |
| Game Master บุญกัญจน์ | 55 % | 71 % |
| Titan ดุลยวัต | 80 % | 79 % |
| Matrix สิริกร | 48 % | 62 % |
| สิรภพ อัฒพันธ์ | 42 % | 31 % |
| จุฑาภัทร ดวงจินดา | 38 % | 41 % |
| พรหมพิริยะ อัครเศรษฐโชติ | 22 % | 34 % |
| ณดณ บุญบุตตะ | 22 % | 26 % |
| รุ่งรดิศ บุญพงษ์ | 30 % | 38 % |
| หฤษฎ์ คงคาหลวง | 38 % | 36 % |
| ภูชิสส์กานต์ ปานพรม | 25 % | 52 % |
| ปาลินธน์ โชคจินดาชัย | 45 % | 50 % |
| ปณิธิ โกวานิชย์ | 28 % | 38 % |
| ณัฐพล อุทรักษ์ | 30 % | 39 % |
| สมิทธิ์ ปทุมสูติ | 25 % | 36 % |
| สรวิชญ์ เอื้อสุกิจวัฒนา | 35 % | 29 % |
| อมลิน พิชญังกูร | 20 % | 57 % |
| ภัทรวิชญ์ คุ้มเปลี่ยน | 40 % | 34 % |
| อัศวินทมิฬ พชร | 90 % | 90 % |
| บูตัวจริง | 62 % | 64 % |
| ปาลิน X ภูมิพัฒน์ | 80 % | 70 % |
| Alex the XVI | 50 % | 71 % |
| ซุปตาร์ รุ่งรดิศ | 75 % | 79 % |
| คอนเสิร์ต ธีระวิศว์ | 65 % | 65 % |
| Pachara Pedro | 52 % | 56 % |
| ขี้เกียจ กันตพิชญ์ | 78 % | 61 % |
| เมด ปณิธิ | 35 % | 66 % |
| เหรัญญิก อิทธิพัทธ์ | 60 % | 48 % |
| ซานต้า ภูดิศ | 78 % | 60 % |
| White King ภูมิพัฒน์ | 50 % | 70 % |
| Shaolin อิทธิพัทธ์ | 75 % | 86 % |
| นักมวย นที | 68 % | 64 % |
| Detective ศิวัจน์ | 72 % | 75 % |
| คุณานนท์ เริงทรง | 38 % | 41 % |
| พีรณัฐ เดชสุทธาชีพ | 30 % | 38 % |
| กัญจน์ กลินวิทยา | 25 % | 34 % |
| พร้อม สุขกิจบำรุง | 35 % | 25 % |
| วิศเวศ ตรีวิกรม | 32 % | 38 % |
| กันตพิชญ์ ศุภนุกูลสมัย | 20 % | 38 % |
| ปรินทร์ นวลศิริ | 55 % | 45 % |
| นันทวัชร์ บุญเฮง | 48 % | 60 % |
| ธีระวิศว์ พันธ์มีเชาว์ | 50 % | 35 % |
| กิตติธาดา โสมรรค | 38 % | 41 % |
| ทศธรรมรังสี รัตนเสถียร | 68 % | 65 % |
| ธิติพงศ์ เสถียรสัมฤทธิ์ | 38 % | 20 % |
| ศศิกานต์ แหวนสัมฤทธิ์ | 40 % | 31 % |
| ปาณัสม์ หอมบุตร | 32 % | 29 % |
| ชาวนา พชร | 82 % | 71 % |
| The special 21 ภารุจ | 62 % | 62 % |
| โฟร์แมน ขจรศักดิ์ | 65 % | 57 % |
| ทะเลทราย ปวีร์ | 92 % | 86 % |
| ดิ่งพสุธา พีรณัฐ | 60 % | 68 % |
| นักเดินป่า ศุภกฤต | 82 % | 76 % |
| เชียงใหม่ ศตายุ | 68 % | 70 % |
| ผบ.รถถัง บูรพา | 62 % | 52 % |
| อัศวินดาบแดง ภารุจ | 48 % | 52 % |
| นักแข่ง จุฑาภัทร | 57 % | 56 % |
| กำนัน หฤษฎ์ | 18 % | 26 % |
| จอมเวทสายฟ้า ปัณณธร | 50 % | 68 % |
| Grader รัญชน์ | 98 % | 50 % |
| Tally | 12 % | 41 % |
