# Movement shortcuts (Arena FPS)
Universe: `PCM_REALISM_ARENA`. Written by `arsenal/tools/arena_low_doc.mjs` from the list in `arsenal/src/arena/low.js` and `maps3.js`; do not edit by hand.

**21 maps, 87 ways: 42 slide, 45 prone. All of them are built and walked by the tests; none is only planned.** Every way can be used in both directions. The same way stands on both sides of a map (turned by 180°, mirrored on Killhouse), so neither side has an advantage.

## Rules for every map, new ones too
- At least one way for each posture. A map without them fails `arena_low_check.mjs`.
- Openings: slide 1.3 m, prone 0.85 m. Bodies: standing 1.8, crouched and sliding 1.15, lying 0.62. The collision boxes decide, nothing is switched by a script.
- There is always a way round. No end lies within 2.2 m of a start.
- Risk: who crawls moves at 1.6 m/s and sees little; both ends can be watched. Counterplay: the ground in front of both ends is scuffed, the edges are broken or framed in a way that shows, and shots and grenades go through the opening just like bodies do.
- Computer players know them (`lowPaths`). They choose by time, so a crawl is taken only where it pays.

## Checked by program (`node arsenal/tools/arena_low_check.mjs`)
Blocked upright and, for a crawl, crouched · passable low both ways · nobody stuck when too slow for a slide · upright afterwards · eye never in the ceiling · a way round exists and is longer · not beside a start · a computer player gets through.

**Not checked:** play between people, real phones. There is no online play in this mode, so nothing could be tested for synchronisation; movement runs through the one rule set in `sim.js`.

### BOXYARD (`yard`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| yard-1 | slide (crouch-walk also fits) | (-16.3, 0.3) → (-9.7, 0.3)<br>(16.3, -0.3) → (9.7, -0.3) | stands on timber, marked edge | ลอดใต้ตู้ที่วางบนหมอน จากหลังแนวตู้พุ่งเข้ากลางลาน |
| yard-2 | prone only | (-7.2, -11.1) → (-0.8, -11.1)<br>(7.2, 11.1) → (0.8, 11.1) | stands on timber, marked edge | คลานใต้ตู้ฝั่งเหนือ หลบแนวยิงบนหลังคา |

### ROOFTOPS (`roofs`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| roofs-1 | prone only | (-11, -23.7) → (-11, -20)<br>(11, 23.7) → (11, 20) | duct frame, grille pulled off | ช่องระบายอากาศเข้าตึกจากตรอกหลัง |
| roofs-2 | slide (crouch-walk also fits) | (-7.2, 18.6) → (-11.5, 18.6)<br>(7.2, -18.6) → (11.5, -18.6) | roller door stuck halfway | ลอดประตูม้วนครึ่งบานเข้าชั้นล่างตึกสูง |

### BUNKER (`bunker`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| bunker-1 | slide (crouch-walk also fits) | (-14, -6) → (-10.1, -6)<br>(14, 6) → (10.1, 6) | broken wall, rebar and chunks | ลอดกำแพงที่ถล่ม ตัดจากทางเดินนอกเข้าห้องตะวันตก |
| bunker-2 | prone only | (-10, -6.6) → (-10, -2.5)<br>(10, 6.6) → (10, 2.5) | duct frame, grille pulled off | ท่อลมออกจากห้องไปโถงกลาง ไม่ต้องผ่านประตูเหล็ก |

### SAND TEMPLE (`temple`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| temple-1 | slide (crouch-walk also fits) | (-17.4, -22.7) → (-17.4, -17.7)<br>(17.4, 22.7) → (17.4, 17.7) | broken wall, rebar and chunks | ลอดหินทับหลังที่ร่วงลงมา เข้าสุสานจากด้านหลัง |
| temple-2 | prone only | (-20.3, 16.1) → (-20.3, 19.9)<br>(20.3, -16.1) → (20.3, -19.9) | broken wall, rebar and chunks | รูใต้กำแพงอิฐพัง คลานอ้อมด้านหลังแนวกำแพง |

### LAB 49 (`lab`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| lab-1 | slide (crouch-walk also fits) | (-6.6, 13) → (-1.4, 13)<br>(6.6, -13) → (1.4, -13) | duct frame, grille pulled off | ลอดใต้ถังทดลองไปใต้ทางเดินชั้นบน |
| lab-2 | prone only | (-3.3, 0) → (3.3, 0) | duct frame, grille pulled off | ท่อเดินสายใต้แท่นกลาง ทะลุจากฝั่งหนึ่งไปอีกฝั่ง |

### SNOWGATE (`snow`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| snow-1 | prone only | (-6.8, 14.5) → (-10.7, 14.5)<br>(6.8, -14.5) → (10.7, -14.5) | split boards | ช่องฟืนเข้ากระท่อมจากฝั่งกำแพง |
| snow-2 | slide (crouch-walk also fits) | (-3.3, 0) → (3.3, 0) | broken wall, rebar and chunks | ทางระบายน้ำแข็งใต้กำแพงด่าน พุ่งลอดกลางกำแพง |

### NEON ALLEY (`neon`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| neon-1 | slide (crouch-walk also fits) | (-5, -12.1) → (-5, -16.1)<br>(5, 12.1) → (5, 16.1) | roller door stuck halfway | ลอดประตูม้วนหลังร้านเข้าร้านยาว |
| neon-2 | prone only | (-14.6, -7.7) → (-14.6, -11.6)<br>(14.6, 7.7) → (14.6, 11.6) | duct frame, grille pulled off | ช่องส่งของหลังร้านฝั่งตะวันตก |

### CANYON (`canyon`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| canyon-1 | prone only | (-11.3, -6.2) → (-11.3, -0.6)<br>(11.3, 6.2) → (11.3, 0.6) | fallen rock | โพรงน้ำเซาะในหน้าผา โผล่กลางอุโมงค์โดยไม่ต้องผ่านปากอุโมงค์ |
| canyon-2 | slide (crouch-walk also fits) | (-6.5, -11.3) → (-6.5, -6.7)<br>(6.5, 11.3) → (6.5, 6.7) | fallen rock | ลอดแผ่นหินที่พาดระหว่างก้อนหิน แนบหน้าผาไปกลางหุบ |

### WARD 49 (`ward`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| ward-1 | slide (crouch-walk also fits) | (-2.6, -2.3) → (-2.6, -6)<br>(2.6, 2.3) → (2.6, 6) | broken wall, rebar and chunks | ผนังที่พังครึ่งล่าง เข้าห้องผู้ป่วยจากทางเดิน |
| ward-2 | prone only | (-16.5, -5) → (-13.3, -5)<br>(16.5, 5) → (13.3, 5) | duct frame, grille pulled off | ช่องท่อระหว่างห้องผู้ป่วย ข้ามห้องโดยไม่ออกทางเดิน |

### ORBITAL (`orbit`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| orbit-1 | prone only | (-18, -0.4) → (-18, 4.4)<br>(18, 0.4) → (18, -4.4) | open underside | คลานใต้ชุดแบตเตอรี่ ออกอีกด้านโดยไม่โดนเห็นจากสะพาน |
| orbit-2 | slide (crouch-walk also fits) | (-3.4, 0) → (3.4, 0) | duct frame, grille pulled off | ลอดช่องซ่อมบำรุงใต้เสากลาง |

### CONTAINER CHAOS (`chaos`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| chaos-1 | slide (crouch-walk also fits) | (-4.9, -13.7) → (-4.9, -7.9)<br>(4.9, 13.7) → (4.9, 7.9) | stands on timber, marked edge | ลอดใต้ตู้ที่วางบนหมอนไม้ เข้าหาตู้เปิด |
| chaos-2 | prone only | (-8.4, -12) → (-13.3, -12)<br>(8.4, 12) → (13.3, 12) | stands on timber, marked edge | คลานใต้ตู้ซ้อนสองชั้นไปแนวกำแพง |

### KILLHOUSE (`killhouse`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| killhouse-1 | slide (crouch-walk also fits) | (-16.2, -11.6) → (-12.2, -11.6)<br>(16.2, -11.6) → (12.2, -11.6) | split boards | ช่องฝึกสไลด์ระหว่างห้องไม้อัด เลี่ยงประตู |
| killhouse-2 | prone only | (-14.9, 5) → (-14.9, 8.5)<br>(14.9, 5) → (14.9, 8.5) | broken wall, rebar and chunks | รูในผนังอิฐ จากลานยิงเข้าฝั่งหอ |

### TEST SITE 09 (`site09`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| site09-1 | slide (crouch-walk also fits) | (0, -13.3) → (0, -7.7)<br>(0, 13.3) → (0, 7.7) | split boards | ลอดใต้สะพานไม้ที่ก้นคลอง |
| site09-2 | prone only | (2.3, -3) → (2.3, 3)<br>(-2.3, 3) → (-2.3, -3) | open underside | คลานใต้สะพานกลางตามก้นคลอง ผ่านใต้จุดยึดพอดี |

### BLACK TIDELINE (`tideline`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| tideline-1 | slide (crouch-walk also fits) | (-11, -26.8) → (-11, -21.6)<br>(11, 26.8) → (11, 21.6) | stands on timber, marked edge | ลอดใต้ตู้บนแท่น จากแนวรั้วเหนือเข้าลานตู้ |
| tideline-2 | prone only | (-13.4, -16.6) → (-16.7, -16.6)<br>(13.4, 16.6) → (16.7, 16.6) | duct frame, grille pulled off | ช่องระบายน้ำเข้าโกดังระหว่างประตูใหญ่กับประตูเล็ก |

### IRON DISTRICT (`district`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| district-1 | slide (crouch-walk also fits) | (-19.6, -2.2) → (-19.6, 2.2)<br>(19.6, 2.2) → (19.6, -2.2) | broken wall, rebar and chunks | ผนังร้านที่ทะลุครึ่งล่าง วิ่งผ่านร้านต่อร้าน |
| district-2 | prone only | (-28.6, -22.7) → (-25.2, -22.7)<br>(28.6, 22.7) → (25.2, 22.7) | duct frame, grille pulled off | ช่องถ่านหินเข้าตึกแถวจากตรอกหลัง |

### DUSTLINE (`dustline`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| dustline-1 | slide (crouch-walk also fits) | (-23.6, 20) → (-23.6, 16.1)<br>(23.6, -20) → (23.6, -16.1) | roller door stuck halfway | ลอดประตูม้วนที่ติดทรายเข้าโรงปั่นไฟ |
| dustline-2 | prone only | (-10.3, -17.2) → (-13.7, -17.2)<br>(10.3, 17.2) → (13.7, 17.2) | duct frame, grille pulled off | ช่องเดินสายเคเบิลเข้าอาคารสื่อสาร |

### BREAKWATER (`breakwater`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| breakwater-1 | slide (crouch-walk also fits) | (-23.4, 33.2) → (-23.4, 38.9)<br>(23.4, -33.2) → (23.4, -38.9) | stands on timber, marked edge | ลอดใต้ตู้ที่ท่าเรือไปแนวริมน้ำ |
| breakwater-2 | prone only | (-10.6, -6.6) → (-7.2, -6.6)<br>(10.6, 6.6) → (7.2, 6.6) | duct frame, grille pulled off | ท่อระบายน้ำเข้ากองบัญชาการจากด้านข้าง |

### DEAD CITY (`deadcity`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| deadcity-1 | slide (crouch-walk also fits) | (-21, -9.5) → (-21, -3.7)<br>(21, 9.5) → (21, 3.7) | stands on timber, marked edge | ลอดใต้ตู้รถพ่วงที่จอดขวางถนน |
| deadcity-2 | prone only | (-36, 13.7) → (-36, 10.3)<br>(36, -13.7) → (36, -10.3) | broken wall, rebar and chunks | รูระเบิดที่โคนผนังร้านค้า |

### COLD FRONT (`coldfront`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| coldfront-1 | slide (crouch-walk also fits) | (-14, 41.1) → (-14, 37.3)<br>(14, -41.1) → (14, -37.3) | roller door stuck halfway | ลอดประตูโรงเก็บที่หิมะดันค้าง |
| coldfront-2 | prone only | (-10.3, -23.4) → (-13.8, -23.4)<br>(10.3, 23.4) → (13.8, 23.4) | duct frame, grille pulled off | ท่อลมร้อนเข้าห้องแล็บด้านในสุด |

### YULE MARKET (`yule`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| yule-1 | slide (crouch-walk also fits) | (-14.7, -1.6) → (-14.7, 3.6)<br>(14.7, 1.6) → (14.7, -3.6) | open underside | จากหน้าร้านขนมปังทะลุแถวแผงขายของไปลานสเกต ไม่ต้องอ้อมหัวแถว |
| yule-2 | prone only | (-6.9, -12.8) → (-11.2, -12.8)<br>(6.9, 12.8) → (11.2, 12.8) | split boards | ช่องใส่ฟืนเข้าร้านขนมปังจากฝั่งตลาด โผล่หลังเคาน์เตอร์ |
| yule-3 | prone only | (0.4, -10.2) → (0.4, -4.8)<br>(-0.4, 10.2) → (-0.4, 4.8) | open underside | คลานใต้ตู้รถไฟเข้ากลางลาน เลี่ยงหัวและท้ายรถที่โดนเฝ้า |

### COUNTDOWN PLAZA (`midnight`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| midnight-1 | slide (crouch-walk also fits) | (-17.3, 12.8) → (-22.4, 12.8)<br>(17.3, -12.8) → (22.4, -12.8) | roller door stuck halfway | ลอดประตูม้วนที่ค้างครึ่งทาง เข้าเกมเซ็นเตอร์จากกลางลาน |
| midnight-2 | slide (crouch-walk also fits) | (-9.5, 9.6) → (-9.5, 14.4)<br>(9.5, -9.6) → (9.5, -14.4) | open underside | ลอดกันสาดที่ตกลงมาระหว่างรถขายอาหาร ข้ามจากกลางลานไปทางใต้โดยไม่ต้องอ้อมรถ |
| midnight-3 | prone only | (-28.9, -12.8) → (-24.9, -12.8)<br>(28.9, 12.8) → (24.9, 12.8) | duct frame, grille pulled off | ช่องส่งของหลังร้านอาหาร เข้าถึงชั้นล่างจากตรอกหลัง |
| midnight-4 | prone only | (11.5, -17) → (11.5, -25.2)<br>(-11.5, 17) → (-11.5, 25.2) | open underside | คลานใต้เวทีจากหน้าลานไปหลังเวที หลบแนวยิงยาวหน้าเวที |
