# Brawl: balance and test report

**Emulated Chromium and bot fights only. No real players, phones, Safari, Firefox or two-device online matches.**

## Win rates against the whole roster
Old: 40 fights per character. New: 80. Each character has a damage multiplier in `js/brsig_tune.js`, set by simulation; the target was halfway between the old win rate and the average of the group. This also adjusts characters whose weapon did not change.

| Group | Average | Lowest | Highest | Spread (points) |
|---|---|---|---|---|
| Normal, old | 34 % | 8 % | 68 % | 11.8 |
| Normal, new | 35 % | 16 % | 57 % | 9.2 |
| Secret, old | 65 % | 0 % | 98 % | 21.1 |
| Secret, new | 65 % | 38 % | 86 % | 12.2 |

Secret characters are meant to be stronger, as before. A last change to one character (time stop gap 11 to 14 s) was made after this measurement.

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
- FAIL: no stun lock: longest stun under 4.2 s and under 35 % of the time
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
| ภารุจ ตั้งเทียนทอง | 35 % | 30 % |
| ปวีร์ วิลาศชัยเจริญ | 38 % | 39 % |
| พีรภาพ เข็มทอง | 42 % | 46 % |
| ฐิรกร เณรยอด | 18 % | 30 % |
| ภูมิพัฒน์ จิตการค้า | 15 % | 22 % |
| อิทธิพัทธ์ ธีราวัฒนานนท์ | 60 % | 57 % |
| พชร เพชรโชติ | 25 % | 24 % |
| ภาสวุฒิ ณ นคร | 22 % | 25 % |
| ศตายุ ไพรจรุงสิทธิ์ | 42 % | 48 % |
| ปัณณธร ยุคันตพรพงษ์ | 8 % | 16 % |
| ดุลยวัต เสรีวัฒนา | 22 % | 31 % |
| ขจรศักดิ์ ดาวเรือง | 22 % | 44 % |
| ภคณจิตต์ ทัศนประเสริฐ | 32 % | 34 % |
| นายเซมเบ้ | 35 % | 36 % |
| ชัยวุฒิ เกียรติผดุงกุล | 55 % | 51 % |
| สายลับ กันตพิชญ์ | 85 % | 74 % |
| LGTV ปาลิน | 78 % | 80 % |
| หน่วยรบพิเศษ พชร | 80 % | 71 % |
| หน่วยจู่โจมทางน้ำ อิทธิพัทธ์ | 82 % | 79 % |
| หมอสมอง ปาลินธน์ | 62 % | 66 % |
| มาราธอน นันทวัชร์ | 92 % | 82 % |
| นักกิน กันตพิชญ์ | 92 % | 78 % |
| ทหารเรือ พร้อม | 78 % | 74 % |
| ผู้กำกับ ปรินทร์ | 68 % | 44 % |
| นักเทรด ทศธรรมรังสี | 50 % | 52 % |
| ตัวตลก พชร | 0 % | 38 % |
| HR สิรภพ | 32 % | 48 % |
| ดีว่า พรหมพิริยะ | 10 % | 51 % |
| Shockz กันตพิชญ์ | 62 % | 61 % |
| ศิวัจน์ วัฒนะศรีพงษ์ | 25 % | 28 % |
| ยศกร ชวรัตนานันท์ | 32 % | 31 % |
| ปณิกต์ เกียรติยุทธชาติ | 32 % | 40 % |
| โชติพัฒน์ ศยามพรรณราย | 55 % | 56 % |
| ภูมิ แสงทอง | 40 % | 41 % |
| ภูดิศ แก้วภักดี | 50 % | 49 % |
| บูรพา อาชากุลวาณิช | 28 % | 36 % |
| สิริกร ปิติเจริญกุล | 12 % | 20 % |
| บุญกัญจน์ อร่ามรุ่งโรจน์ | 42 % | 45 % |
| นที ศรีหิรัญพัลลภ | 30 % | 41 % |
| ศุภกฤต เนียมน้อม | 40 % | 32 % |
| รัญชน์ เทวาขลาอังกูร | 22 % | 18 % |
| ชัยวัฒน์ แซ่ตั้ง | 22 % | 29 % |
| จิรรัตน์ พิสารวัฒนา | 38 % | 34 % |
| ทศพล แท่นหยู | 32 % | 45 % |
| จอห์นนี่ เรือ | 88 % | 79 % |
| #59 | 82 % | 64 % |
| EOD อิทธิพัทธ์ | 88 % | 76 % |
| ผบ.สนาม วิศเวศ | 80 % | 78 % |
| โดดร่ม ภารุจ | 75 % | 75 % |
| มือเบส จุฑาภัทร | 65 % | 52 % |
| หัวหน้ากลุ่ม ปณิกต์ | 52 % | 61 % |
| คริสต์มาส ภูมิ | 65 % | 70 % |
| อีสาน ณัฐพล | 82 % | 74 % |
| ศัลยแพทย์ พีรภาพ | 75 % | 72 % |
| นักมายากล คุณานนท์ | 48 % | 60 % |
| Game Master บุญกัญจน์ | 55 % | 62 % |
| Titan ดุลยวัต | 80 % | 82 % |
| Matrix สิริกร | 48 % | 49 % |
| สิรภพ อัฒพันธ์ | 42 % | 44 % |
| จุฑาภัทร ดวงจินดา | 38 % | 36 % |
| พรหมพิริยะ อัครเศรษฐโชติ | 22 % | 18 % |
| ณดณ บุญบุตตะ | 22 % | 22 % |
| รุ่งรดิศ บุญพงษ์ | 30 % | 28 % |
| หฤษฎ์ คงคาหลวง | 38 % | 42 % |
| ภูชิสส์กานต์ ปานพรม | 25 % | 36 % |
| ปาลินธน์ โชคจินดาชัย | 45 % | 41 % |
| ปณิธิ โกวานิชย์ | 28 % | 28 % |
| ณัฐพล อุทรักษ์ | 30 % | 38 % |
| สมิทธิ์ ปทุมสูติ | 25 % | 39 % |
| สรวิชญ์ เอื้อสุกิจวัฒนา | 35 % | 34 % |
| อมลิน พิชญังกูร | 20 % | 35 % |
| ภัทรวิชญ์ คุ้มเปลี่ยน | 40 % | 35 % |
| อัศวินทมิฬ พชร | 90 % | 79 % |
| บูตัวจริง | 62 % | 57 % |
| ปาลิน X ภูมิพัฒน์ | 80 % | 78 % |
| Alex the XVI | 50 % | 55 % |
| ซุปตาร์ รุ่งรดิศ | 75 % | 71 % |
| คอนเสิร์ต ธีระวิศว์ | 65 % | 62 % |
| Pachara Pedro | 52 % | 54 % |
| ขี้เกียจ กันตพิชญ์ | 78 % | 72 % |
| เมด ปณิธิ | 35 % | 41 % |
| เหรัญญิก อิทธิพัทธ์ | 60 % | 65 % |
| ซานต้า ภูดิศ | 78 % | 66 % |
| White King ภูมิพัฒน์ | 50 % | 56 % |
| Shaolin อิทธิพัทธ์ | 75 % | 81 % |
| นักมวย นที | 68 % | 61 % |
| Detective ศิวัจน์ | 72 % | 72 % |
| คุณานนท์ เริงทรง | 38 % | 29 % |
| พีรณัฐ เดชสุทธาชีพ | 30 % | 41 % |
| กัญจน์ กลินวิทยา | 25 % | 35 % |
| พร้อม สุขกิจบำรุง | 35 % | 28 % |
| วิศเวศ ตรีวิกรม | 32 % | 40 % |
| กันตพิชญ์ ศุภนุกูลสมัย | 20 % | 28 % |
| ปรินทร์ นวลศิริ | 55 % | 39 % |
| นันทวัชร์ บุญเฮง | 48 % | 30 % |
| ธีระวิศว์ พันธ์มีเชาว์ | 50 % | 42 % |
| กิตติธาดา โสมรรค | 38 % | 42 % |
| ทศธรรมรังสี รัตนเสถียร | 68 % | 48 % |
| ธิติพงศ์ เสถียรสัมฤทธิ์ | 38 % | 35 % |
| ศศิกานต์ แหวนสัมฤทธิ์ | 40 % | 40 % |
| ปาณัสม์ หอมบุตร | 32 % | 28 % |
| ชาวนา พชร | 82 % | 61 % |
| The special 21 ภารุจ | 62 % | 61 % |
| โฟร์แมน ขจรศักดิ์ | 65 % | 64 % |
| ทะเลทราย ปวีร์ | 92 % | 85 % |
| ดิ่งพสุธา พีรณัฐ | 60 % | 65 % |
| นักเดินป่า ศุภกฤต | 82 % | 76 % |
| เชียงใหม่ ศตายุ | 68 % | 68 % |
| ผบ.รถถัง บูรพา | 62 % | 70 % |
| อัศวินดาบแดง ภารุจ | 48 % | 60 % |
| นักแข่ง จุฑาภัทร | 57 % | 65 % |
| กำนัน หฤษฎ์ | 18 % | 38 % |
| จอมเวทสายฟ้า ปัณณธร | 50 % | 59 % |
| Grader รัญชน์ | 98 % | 86 % |
| Tally | 12 % | 42 % |
