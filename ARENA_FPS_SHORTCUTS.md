# Movement shortcuts (Arena FPS)
Universe: `PCM_REALISM_ARENA`. Written by `arsenal/tools/arena_low_doc.mjs` from the list in `arsenal/src/arena/low.js` and `maps3.js`; do not edit by hand.

**45 maps, 274 ways: 90 slide, 95 prone, 89 supine. All of them are built and walked by the tests; none is only planned.** Every slide and prone way works in both directions; 52 of the supine ways are one way only, because there is no room to run up on the other side. The same way stands on both sides of a map (turned by 180°, mirrored on Killhouse), so neither side has an advantage.

## Rules for every map, new ones too
- At least one way for each posture. A map without them fails `arena_low_check.mjs`.
- Openings: slide 1.3 m, prone 0.85 m, supine 0.56 m. Bodies: standing 1.8, crouched and sliding 1.15, lying 0.62, on the back 0.5. The collision boxes decide, nothing is switched by a script.
- There is always a way round. No end lies within 2.2 m of a start.
- Risk: who crawls moves at 1.6 m/s and sees little; both ends can be watched. Counterplay: the ground in front of both ends is scuffed, the edges are broken or framed in a way that shows, and shots and grenades go through the opening just like bodies do.
- Supine slide: sprint, slide, then crouch again. Feet first on the back, at most 1.05 s, never quicker than the slide it came from, 0.42 s to get up. Risk: no jumping, no sprint, wider hip fire and a run-up that can be heard. Who loses speed under an edge pushes himself out with the heels, so nobody is trapped. Counterplay: both ends can be watched or mined, the runner cannot turn round, and he comes out low, slow and on his back.
- Computer players know them (`lowPaths`). They choose by time, so a crawl is taken only where it pays.

## Checked by program (`node arsenal/tools/arena_low_check.mjs`)
Blocked upright and, for a crawl, crouched · passable low both ways · nobody stuck when too slow for a slide · upright afterwards · eye never in the ceiling · a way round exists and is longer · not beside a start · a computer player gets through. For supine ways also: not passable crouched, prone or by an ordinary slide · never quicker than a slide · somebody stopped halfway gets out.

**Not checked:** play between people, real phones. There is no online play in this mode, so nothing could be tested for synchronisation; movement runs through the one rule set in `sim.js`.

### BOXYARD (`yard`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| yard-1 | slide (crouch-walk also fits) | (-16.3, 0.3) → (-9.7, 0.3)<br>(16.3, -0.3) → (9.7, -0.3) | stands on timber, marked edge | ลอดใต้ตู้ที่วางบนหมอน จากหลังแนวตู้พุ่งเข้ากลางลาน |
| yard-2 | prone only | (-7.2, -11.1) → (-0.8, -11.1)<br>(7.2, 11.1) → (0.8, 11.1) | stands on timber, marked edge | คลานใต้ตู้ฝั่งเหนือ หลบแนวยิงบนหลังคา |
| yard-3 | supine slide only | (-4.4, -1.5) → (-4.4, 6.4)<br>(4.4, 1.5) → (4.4, -6.4) | stands on timber, marked edge | นอนหงายไถลลอดตู้เปิดกลางลาน ตัดผ่านผนังทั้งสองด้าน |

### ROOFTOPS (`roofs`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| roofs-1 | prone only | (-11, -23.7) → (-11, -20)<br>(11, 23.7) → (11, 20) | duct frame, grille pulled off | ช่องระบายอากาศเข้าตึกจากตรอกหลัง |
| roofs-2 | slide (crouch-walk also fits) | (-7.2, 18.6) → (-11.5, 18.6)<br>(7.2, -18.6) → (11.5, -18.6) | roller door stuck halfway | ลอดประตูม้วนครึ่งบานเข้าชั้นล่างตึกสูง |
| roofs-3 | supine slide only | (-23.4, 10.4) → (-18.4, 10.4)<br>(23.4, -10.4) → (18.4, -10.4) | duct frame, grille pulled off | ร่องใต้ผนังตึกสูงจากตรอกตะวันตก เข้าห้องหลังโดยไม่ผ่านประตู |

### BUNKER (`bunker`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| bunker-1 | slide (crouch-walk also fits) | (-14, -6) → (-10.1, -6)<br>(14, 6) → (10.1, 6) | broken wall, rebar and chunks | ลอดกำแพงที่ถล่ม ตัดจากทางเดินนอกเข้าห้องตะวันตก |
| bunker-2 | prone only | (-10, -6.6) → (-10, -2.5)<br>(10, 6.6) → (10, 2.5) | duct frame, grille pulled off | ท่อลมออกจากห้องไปโถงกลาง ไม่ต้องผ่านประตูเหล็ก |
| bunker-3 | supine slide only | (-4, -8) → (1.6, -8)<br>(4, 8) → (-1.6, 8) | broken wall, rebar and chunks | ร่องสายไฟใต้กำแพงคอนกรีต ตัดจากทางเหนือเข้าโถงกลาง |

### SAND TEMPLE (`temple`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| temple-1 | slide (crouch-walk also fits) | (-17.4, -22.7) → (-17.4, -17.7)<br>(17.4, 22.7) → (17.4, 17.7) | broken wall, rebar and chunks | ลอดหินทับหลังที่ร่วงลงมา เข้าสุสานจากด้านหลัง |
| temple-2 | prone only | (-20.3, 16.1) → (-20.3, 19.9)<br>(20.3, -16.1) → (20.3, -19.9) | broken wall, rebar and chunks | รูใต้กำแพงอิฐพัง คลานอ้อมด้านหลังแนวกำแพง |
| temple-3 | supine slide only | (-22.3, 10.4) → (-15.7, 10.4)<br>(22.3, -10.4) → (15.7, -10.4) | broken wall, rebar and chunks | ช่องใต้ฐานกำแพงหิน หลบแนวยิงยาวข้างวิหาร |

### LAB 49 (`lab`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| lab-1 | slide (crouch-walk also fits) | (-6.6, 13) → (-1.4, 13)<br>(6.6, -13) → (1.4, -13) | duct frame, grille pulled off | ลอดใต้ถังทดลองไปใต้ทางเดินชั้นบน |
| lab-2 | prone only | (-3.3, 0) → (3.3, 0) | duct frame, grille pulled off | ท่อเดินสายใต้แท่นกลาง ทะลุจากฝั่งหนึ่งไปอีกฝั่ง |
| lab-3 | supine slide only | (0, -4.7) → (0, 4.7) | duct frame, grille pulled off | ร่องใต้แท่นกลางแนวเหนือใต้ ตัดกับท่อเดินสาย ผ่านใต้จุดยึดในพริบตา |

### SNOWGATE (`snow`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| snow-1 | prone only | (-6.8, 14.5) → (-10.7, 14.5)<br>(6.8, -14.5) → (10.7, -14.5) | split boards | ช่องฟืนเข้ากระท่อมจากฝั่งกำแพง |
| snow-2 | supine slide only | (-4.2, -11.9) → (4.2, -11.9)<br>(4.2, 11.9) → (-4.2, 11.9) | broken wall, rebar and chunks | รางน้ำแข็งละลายใต้กำแพงด่าน เร็วและลับกว่าช่องประตู |
| snow-3 | slide (crouch-walk also fits) | (-3.3, 0) → (3.3, 0) | broken wall, rebar and chunks | ทางระบายน้ำแข็งใต้กำแพงด่าน พุ่งลอดกลางกำแพง |

### NEON ALLEY (`neon`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| neon-1 | slide (crouch-walk also fits) | (-5, -12.1) → (-5, -16.1)<br>(5, 12.1) → (5, 16.1) | roller door stuck halfway | ลอดประตูม้วนหลังร้านเข้าร้านยาว |
| neon-2 | prone only | (-14.6, -7.7) → (-14.6, -11.6)<br>(14.6, 7.7) → (14.6, 11.6) | duct frame, grille pulled off | ช่องส่งของหลังร้านฝั่งตะวันตก |
| neon-3 | supine slide only | (0.3, -2.6) → (-5, -2.6)<br>(-0.3, 2.6) → (5, 2.6) | duct frame, grille pulled off | ร่องระบายน้ำใต้ผนังร้านกลาง หนีจากกลางถนนเข้าร้าน |

### CANYON (`canyon`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| canyon-1 | prone only | (-11.3, -6.2) → (-11.3, -0.6)<br>(11.3, 6.2) → (11.3, 0.6) | fallen rock | โพรงน้ำเซาะในหน้าผา โผล่กลางอุโมงค์โดยไม่ต้องผ่านปากอุโมงค์ |
| canyon-2 | slide (crouch-walk also fits) | (-6.5, -11.3) → (-6.5, -6.7)<br>(6.5, 11.3) → (6.5, 6.7) | fallen rock | ลอดแผ่นหินที่พาดระหว่างก้อนหิน แนบหน้าผาไปกลางหุบ |
| canyon-3 | supine slide only | (-17, -12) → (-22.3, -12)<br>(17, 12) → (22.3, 12) | fallen rock | ร่องใต้ขอบหน้าต่างป้อมหิน เข้าป้อมจากฝั่งหน้าผา ทางเดียว ในป้อมไม่มีที่วิ่งส่ง **One way only.** |

### WARD 49 (`ward`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| ward-1 | slide (crouch-walk also fits) | (-2.6, -2.3) → (-2.6, -6)<br>(2.6, 2.3) → (2.6, 6) | broken wall, rebar and chunks | ผนังที่พังครึ่งล่าง เข้าห้องผู้ป่วยจากทางเดิน |
| ward-2 | prone only | (-16.5, -5) → (-13.3, -5)<br>(16.5, 5) → (13.3, 5) | duct frame, grille pulled off | ช่องท่อระหว่างห้องผู้ป่วย ข้ามห้องโดยไม่ออกทางเดิน |
| ward-3 | supine slide only | (-22.9, -1.4) → (-22.9, -6.6)<br>(22.9, 1.4) → (22.9, 6.6) | broken wall, rebar and chunks | ช่องใต้แผงผนังห้องแรก สไลด์หงายเข้าห้องผู้ป่วย |

### ORBITAL (`orbit`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| orbit-1 | prone only | (-18, -0.4) → (-18, 4.4)<br>(18, 0.4) → (18, -4.4) | open underside | คลานใต้ชุดแบตเตอรี่ ออกอีกด้านโดยไม่โดนเห็นจากสะพาน |
| orbit-2 | supine slide only | (-8.3, -17) → (-14.5, -17)<br>(8.3, 17) → (14.5, 17) | open underside | ไถลใต้แผงโซลาร์จากสะพานเข้าจุดยึดบนแท่นเหนือ ทางเดียว **One way only.** |
| orbit-3 | slide (crouch-walk also fits) | (-3.4, 0) → (3.4, 0) | duct frame, grille pulled off | ลอดช่องซ่อมบำรุงใต้เสากลาง |

### CONTAINER CHAOS (`chaos`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| chaos-1 | slide (crouch-walk also fits) | (-4.9, -13.7) → (-4.9, -7.9)<br>(4.9, 13.7) → (4.9, 7.9) | stands on timber, marked edge | ลอดใต้ตู้ที่วางบนหมอนไม้ เข้าหาตู้เปิด |
| chaos-2 | prone only | (-8.4, -12) → (-13.3, -12)<br>(8.4, 12) → (13.3, 12) | stands on timber, marked edge | คลานใต้ตู้ซ้อนสองชั้นไปแนวกำแพง |
| chaos-3 | supine slide only | (-5.3, -1.2) → (-5.3, -8.6)<br>(5.3, 1.2) → (5.3, 8.6) | stands on timber, marked edge | ลอดตู้เปิดจากกลางลานออกแนวเหนือ ต้องวิ่งจากฝั่งกลางเท่านั้น **One way only.** |

### KILLHOUSE (`killhouse`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| killhouse-1 | slide (crouch-walk also fits) | (-16.2, -11.6) → (-12.2, -11.6)<br>(16.2, -11.6) → (12.2, -11.6) | split boards | ช่องฝึกสไลด์ระหว่างห้องไม้อัด เลี่ยงประตู |
| killhouse-2 | prone only | (-14.9, 5) → (-14.9, 8.5)<br>(14.9, 5) → (14.9, 8.5) | broken wall, rebar and chunks | รูในผนังอิฐ จากลานยิงเข้าฝั่งหอ |
| killhouse-3 | supine slide only | (-2.1, -2.9) → (-2.1, -8.6)<br>(2.1, -2.9) → (2.1, -8.6) | split boards | ช่องฝึกท่านอนหงาย จากลานยิงเข้าห้องกลางโดยตรง |

### TEST SITE 09 (`site09`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| site09-1 | slide (crouch-walk also fits) | (0, -13.3) → (0, -7.7)<br>(0, 13.3) → (0, 7.7) | split boards | ลอดใต้สะพานไม้ที่ก้นคลอง |
| site09-2 | prone only | (2.3, -3) → (2.3, 3)<br>(-2.3, 3) → (-2.3, -3) | open underside | คลานใต้สะพานกลางตามก้นคลอง ผ่านใต้จุดยึดพอดี |
| site09-3 | supine slide only | (-15.3, 2.9) → (-15.3, -2.9)<br>(15.3, -2.9) → (15.3, 2.9) | split boards | ร่องใต้หน้าต่างห้องเก็บของ เข้าห้องโดยไม่เปิดประตู |

### BLACK TIDELINE (`tideline`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| tideline-1 | slide (crouch-walk also fits) | (-11, -26.8) → (-11, -21.6)<br>(11, 26.8) → (11, 21.6) | stands on timber, marked edge | ลอดใต้ตู้บนแท่น จากแนวรั้วเหนือเข้าลานตู้ |
| tideline-2 | prone only | (-13.4, -16.6) → (-16.7, -16.6)<br>(13.4, 16.6) → (16.7, 16.6) | duct frame, grille pulled off | ช่องระบายน้ำเข้าโกดังระหว่างประตูใหญ่กับประตูเล็ก |
| tideline-3 | supine slide only | (-7.5, 26.9) → (-7.5, 21.5)<br>(7.5, -26.9) → (7.5, -21.5) | duct frame, grille pulled off | ร่องใต้ผนังโรงซ่อมจากแนวรั้วใต้ ทางเดียว **One way only.** |

### IRON DISTRICT (`district`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| district-1 | slide (crouch-walk also fits) | (-19.6, -2.2) → (-19.6, 2.2)<br>(19.6, 2.2) → (19.6, -2.2) | broken wall, rebar and chunks | ผนังร้านที่ทะลุครึ่งล่าง วิ่งผ่านร้านต่อร้าน |
| district-2 | prone only | (-28.6, -22.7) → (-25.2, -22.7)<br>(28.6, 22.7) → (25.2, 22.7) | duct frame, grille pulled off | ช่องถ่านหินเข้าตึกแถวจากตรอกหลัง |
| district-3 | supine slide only | (-0.3, 23.2) → (-6, 23.2)<br>(0.3, -23.2) → (6, -23.2) | broken wall, rebar and chunks | ช่องใต้ผนังตึกหัวมุม จากทางลาดกลางเข้าชั้นล่าง |

### DUSTLINE (`dustline`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| dustline-1 | slide (crouch-walk also fits) | (-23.6, 20) → (-23.6, 16.1)<br>(23.6, -20) → (23.6, -16.1) | roller door stuck halfway | ลอดประตูม้วนที่ติดทรายเข้าโรงปั่นไฟ |
| dustline-2 | prone only | (-10.3, -17.2) → (-13.7, -17.2)<br>(10.3, 17.2) → (13.7, 17.2) | duct frame, grille pulled off | ช่องเดินสายเคเบิลเข้าอาคารสื่อสาร |
| dustline-3 | supine slide only | (-32.9, 16.3) → (-27, 16.3)<br>(32.9, -16.3) → (27, -16.3) | broken wall, rebar and chunks | ร่องทรายใต้ผนังโรงปั่นไฟฝั่งนอก |

### BREAKWATER (`breakwater`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| breakwater-1 | slide (crouch-walk also fits) | (-23.4, 33.2) → (-23.4, 38.9)<br>(23.4, -33.2) → (23.4, -38.9) | stands on timber, marked edge | ลอดใต้ตู้ที่ท่าเรือไปแนวริมน้ำ |
| breakwater-2 | prone only | (-10.6, -6.6) → (-7.2, -6.6)<br>(10.6, 6.6) → (7.2, 6.6) | duct frame, grille pulled off | ท่อระบายน้ำเข้ากองบัญชาการจากด้านข้าง |
| breakwater-3 | supine slide only | (-42.6, 26.9) → (-42.6, 21.2)<br>(42.6, -26.9) → (42.6, -21.2) | duct frame, grille pulled off | ร่องระบายน้ำใต้อาคารบังคับการท่าเรือ |

### DEAD CITY (`deadcity`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| deadcity-1 | slide (crouch-walk also fits) | (-21, -9.5) → (-21, -3.7)<br>(21, 9.5) → (21, 3.7) | stands on timber, marked edge | ลอดใต้ตู้รถพ่วงที่จอดขวางถนน |
| deadcity-2 | prone only | (-36, 13.7) → (-36, 10.3)<br>(36, -13.7) → (36, -10.3) | broken wall, rebar and chunks | รูระเบิดที่โคนผนังร้านค้า |
| deadcity-3 | supine slide only | (-30.6, 21.2) → (-30.6, 27.1)<br>(30.6, -21.2) → (30.6, -27.1) | broken wall, rebar and chunks | ช่องใต้คานคอนกรีตที่ล้ม เข้าซากตึกหัวมุม ทางเดียว **One way only.** |

### COLD FRONT (`coldfront`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| coldfront-1 | slide (crouch-walk also fits) | (-14, 41.1) → (-14, 37.3)<br>(14, -41.1) → (14, -37.3) | roller door stuck halfway | ลอดประตูโรงเก็บที่หิมะดันค้าง |
| coldfront-2 | prone only | (-10.3, -23.4) → (-13.8, -23.4)<br>(10.3, 23.4) → (13.8, 23.4) | duct frame, grille pulled off | ท่อลมร้อนเข้าห้องแล็บด้านในสุด |
| coldfront-3 | supine slide only | (-30.2, 21.7) → (-35.9, 21.7)<br>(30.2, -21.7) → (35.9, -21.7) | split boards | ช่องใต้พื้นกระท่อมที่หิมะละลายเป็นร่อง ทางเดียว **One way only.** |

### YULE MARKET (`yule`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| yule-1 | slide (crouch-walk also fits) | (-14.7, -1.6) → (-14.7, 3.6)<br>(14.7, 1.6) → (14.7, -3.6) | open underside | จากหน้าร้านขนมปังทะลุแถวแผงขายของไปลานสเกต ไม่ต้องอ้อมหัวแถว |
| yule-2 | prone only | (-6.9, -12.8) → (-11.2, -12.8)<br>(6.9, 12.8) → (11.2, 12.8) | split boards | ช่องใส่ฟืนเข้าร้านขนมปังจากฝั่งตลาด โผล่หลังเคาน์เตอร์ |
| yule-3 | prone only | (0.4, -10.2) → (0.4, -4.8)<br>(-0.4, 10.2) → (-0.4, 4.8) | open underside | คลานใต้ตู้รถไฟเข้ากลางลาน เลี่ยงหัวและท้ายรถที่โดนเฝ้า |
| yule-4 | supine slide only | (-6.6, -1.6) → (-6.6, 4.7)<br>(6.6, 1.6) → (6.6, -4.7) | split boards | นอนหงายไถลใต้กองฟืนกลางตลาด ข้ามแนวยิงระหว่างแผงกับต้นไม้ |

### COUNTDOWN PLAZA (`midnight`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| midnight-1 | slide (crouch-walk also fits) | (-17.3, 12.8) → (-22.4, 12.8)<br>(17.3, -12.8) → (22.4, -12.8) | roller door stuck halfway | ลอดประตูม้วนที่ค้างครึ่งทาง เข้าเกมเซ็นเตอร์จากกลางลาน |
| midnight-2 | slide (crouch-walk also fits) | (-9.5, 9.6) → (-9.5, 14.4)<br>(9.5, -9.6) → (9.5, -14.4) | open underside | ลอดกันสาดที่ตกลงมาระหว่างรถขายอาหาร ข้ามจากกลางลานไปทางใต้โดยไม่ต้องอ้อมรถ |
| midnight-3 | prone only | (-28.9, -12.8) → (-24.9, -12.8)<br>(28.9, 12.8) → (24.9, 12.8) | duct frame, grille pulled off | ช่องส่งของหลังร้านอาหาร เข้าถึงชั้นล่างจากตรอกหลัง |
| midnight-4 | prone only | (11.5, -17) → (11.5, -25.2)<br>(-11.5, 17) → (-11.5, 25.2) | open underside | คลานใต้เวทีจากหน้าลานไปหลังเวที หลบแนวยิงยาวหน้าเวที |
| midnight-5 | supine slide only | (-23.4, 20.9) → (-23.4, 15)<br>(23.4, -20.9) → (23.4, -15) | duct frame, grille pulled off | ร่องใต้ผนังเกมเซ็นเตอร์จากตรอกใต้ โผล่กลางห้องตู้เกม |

### TEMPEST (`tempest`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| tempest-1 | slide (crouch-walk also fits) | (-23, -30.8) → (-19, -30.8)<br>(23, -30.8) → (19, -30.8) | roller door stuck halfway | ลอดประตูม้วนที่ค้างครึ่งทาง จากโรงเก็บเครื่องบินออกลานเรดาร์ |
| tempest-2 | prone only | (-31, -30.4) → (-31, -25.6)<br>(31, -30.4) → (31, -25.6) | open underside | คลานใต้ท้องเครื่องบิน ตัดผ่านกลางโรงเก็บโดยไม่โดนเห็นจากประตูใหญ่ |
| tempest-3 | prone only | (-5.3, -10.9) → (-5.3, -7.5)<br>(5.3, -10.9) → (5.3, -7.5) | duct frame, grille pulled off | ช่องสายไฟเข้าโรงไฟฟ้า โผล่หลังเครื่องปั่นไฟ |
| tempest-4 | supine slide only | (-33.8, 33.2) → (-33.8, 38.8)<br>(33.8, 33.2) → (33.8, 38.8) | duct frame, grille pulled off | ช่องระบายน้ำใต้กำแพงกันคลื่น จากถนนเข้าอุโมงค์ ทางเดียว **One way only.** |

### PARALLAX (`parallax`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| parallax-1 | slide (crouch-walk also fits) | (-29.3, -27.6) → (-29.3, -31.6)<br>(29.3, 27.6) → (29.3, 31.6) | roller door stuck halfway | ลอดประตูกันไฟที่ค้างครึ่งบาน จากห้องแล็บเข้าทางหลังอาคาร |
| parallax-2 | prone only | (-27.8, -7.4) → (-27.8, -10.7)<br>(27.8, 7.4) → (27.8, 10.7) | duct frame, grille pulled off | ช่องลมจากโถงยาวเข้าห้องแล็บ |
| parallax-3 | supine slide only | (-14.6, 14.3) → (-20.4, 14.3)<br>(14.6, -14.3) → (20.4, -14.3) | duct frame, grille pulled off | ช่องใต้ผนังห้องกักกัน สไลด์หงายจากหน้าห้องทดลองเข้าห้องขัง |

### FRACTURE (`fracture`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| fracture-1 | slide (crouch-walk also fits) | (-12.6, -0.8) → (-8.4, -0.8)<br>(12.6, 0.8) → (8.4, 0.8) | duct frame, grille pulled off | ลอดฝาครอบเครื่องจักรใต้แท่นประกอบ จากปีกตะวันตกไปใต้ลิฟต์ |
| fracture-2 | prone only | (-39.8, -16.2) → (-39.8, -19.8)<br>(39.8, 16.2) → (39.8, 19.8) | duct frame, grille pulled off | ช่องเศษเหล็กเข้าโรงแปรรูปจากลานขนของ |
| fracture-3 | supine slide only | (-45.8, 14.8) → (-45.8, 20.6)<br>(45.8, -14.8) → (45.8, -20.6) | roller door stuck halfway | ช่องระบายใต้ผนังโรงหลอม สไลด์หงายจากหน้าท่าขนของ |

### VERNISSAGE (`vernissage`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| vernissage-1 | slide (crouch-walk also fits) | (-14.3, -29.3) → (-14.3, -24.8)<br>(14.3, -29.3) → (14.3, -24.8) | roller door stuck halfway | ลอดประตูม้วนขนงานศิลป์ที่ค้างครึ่งบาน จากลานหลังเข้าห้องแสดง |
| vernissage-2 | prone only | (-28.8, -23.3) → (-25.2, -23.3)<br>(28.8, -23.3) → (25.2, -23.3) | duct frame, grille pulled off | ช่องลมข้างปีกอาคาร คลานเข้าใต้บันได |
| vernissage-3 | supine slide only | (-23.3, 27) → (-23.3, 21.4)<br>(23.3, 27) → (23.3, 21.4) | open underside | ใต้กระจกหลังคาเฟ่ที่แตก สไลด์หงายจากสวนเข้าใน |

### STEELFRAME (`steelframe`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| steelframe-1 | slide (crouch-walk also fits) | (-20.4, -12.8) → (-15.8, -12.8)<br>(20.4, 12.8) → (15.8, 12.8) | split boards | ลอดแผ่นไม้แบบที่ยังตอกไม่เสร็จ ตัดกลางชั้นล่างของโครงตึก |
| steelframe-2 | prone only | (-29.3, -2) → (-29.3, -6.2)<br>(29.3, 2) → (29.3, 6.2) | duct frame, grille pulled off | ช่องงานท่อใต้ผนังไม้ จากลานวัสดุเข้าใต้ตึก |
| steelframe-3 | supine slide only | (-23.6, 17.3) → (-17.8, 17.3)<br>(23.6, -17.3) → (17.8, -17.3) | split boards | สไลด์หงายใต้รั้วไม้อัด โผล่ข้างรถเหล็ก **One way only.** |

### MOVING DAY (`movingday`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| movingday-1 | slide (crouch-walk also fits) | (-17.3, 5.4) → (-17.3, 0.6)<br>(17.3, 5.4) → (17.3, 0.6) | roller door stuck halfway | ลอดประตูโรงรถที่ยกค้าง จากถนนเข้าหลังบ้าน |
| movingday-2 | prone only | (-13, 0.8) → (-16.6, 0.8)<br>(13, 0.8) → (16.6, 0.8) | split boards | ช่องแมวข้างโรงรถ คลานเข้าจากทางเดินข้างบ้าน |
| movingday-3 | supine slide only | (-12.2, -17) → (-17.6, -17)<br>(12.2, -17) → (17.6, -17) | split boards | ใต้ผนังโรงเก็บของที่ผุ สไลด์หงายจากสนามหญ้า **One way only.** |

### WINGFALL (`wingfall`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| wingfall-1 | slide (crouch-walk also fits) | (-26, 26.3) → (-30.8, 26.3)<br>(26, -26.3) → (30.8, -26.3) | roller door stuck halfway | ลอดประตูม้วนโรงตัดซาก จากข้างรถบรรทุก |
| wingfall-2 | prone only | (-35.3, 13) → (-35.3, 17)<br>(35.3, -13) → (35.3, -17) | duct frame, grille pulled off | ช่องเศษโลหะเข้าโรงตัด โผล่หลังโต๊ะงาน |
| wingfall-3 | supine slide only | (-29.8, -28.5) → (-35, -28.5)<br>(29.8, 28.5) → (35, 28.5) | stands on timber, marked edge | ใต้ตู้สำนักงาน สไลด์หงายเข้าใต้บันได **One way only.** |

### LAST BUS (`lastbus`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| lastbus-1 | slide (crouch-walk also fits) | (-15.8, 11.4) → (-15.8, 18)<br>(15.8, -11.4) → (15.8, -18) | stands on timber, marked edge | ลอดใต้รถเมล์ที่ขึ้นแม่แรงในอู่ ตัดจากประตูไปหลังห้อง |
| lastbus-2 | prone only | (-7.2, 18.8) → (-11, 18.8)<br>(7.2, -18.8) → (11, -18.8) | duct frame, grille pulled off | ช่องระบายควันข้างอู่ คลานเข้าหลังถังน้ำมัน |
| lastbus-3 | supine slide only | (-19.4, 18.8) → (-25.7, 18.8)<br>(19.4, -18.8) → (25.7, -18.8) | stands on timber, marked edge | ช่องใต้ผนังหลังอู่ สไลด์หงายออกข้างตึก **One way only.** |

### KILNSIDE (`kilnside`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| kilnside-1 | slide (crouch-walk also fits) | (-17.6, 15.8) → (-12.4, 15.8)<br>(17.6, 15.8) → (12.4, 15.8) | fallen rock | ลอดปากเตาที่ก่อปิดไว้ครึ่งเดียว จากลานดินเข้าเตาเผา |
| kilnside-2 | prone only | (-30.8, -10.2) → (-30.8, -14)<br>(30.8, -10.2) → (30.8, -14) | duct frame, grille pulled off | ช่องสายพานหลังโกดัง คลานเข้าใต้ชั้นลอย |
| kilnside-3 | supine slide only | (-13.4, -18.8) → (-19.4, -18.8)<br>(13.4, -18.8) → (19.4, -18.8) | roller door stuck halfway | ใต้ประตูโกดังริมท่าที่ลงไม่สุด **One way only.** |

### GRAND CURVE (`grandcurve`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| grandcurve-1 | slide (crouch-walk also fits) | (-18.8, 13.1) → (-18.8, 17.6)<br>(18.8, 13.1) → (18.8, 17.6) | roller door stuck halfway | ลอดประตูม้วนโรงสินค้าที่ค้างครึ่งทาง จากหลังชานชาลา |
| grandcurve-2 | prone only | (-35.2, 28.5) → (-31, 28.5)<br>(35.2, 28.5) → (31, 28.5) | duct frame, grille pulled off | ช่องสายพานพัสดุข้างโรงสินค้า คลานเข้าหลังบันได |
| grandcurve-3 | supine slide only | (-50.3, 29.8) → (-50.3, 24.4)<br>(50.3, 29.8) → (50.3, 24.4) | open underside | หน้าต่างใต้ถุนตึกแถว สไลด์หงายจากถนนเข้าในตึก **One way only.** |

### INK RAIN (`inkrain`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| inkrain-1 | slide (crouch-walk also fits) | (-20.3, -29.8) → (-20.3, -24.4)<br>(20.3, 29.8) → (20.3, 24.4) | roller door stuck halfway | ลอดประตูเหล็กในซอยหลังตลาด |
| inkrain-2 | prone only | (-18.8, 18.8) → (-23.2, 18.8)<br>(18.8, -18.8) → (23.2, -18.8) | duct frame, grille pulled off | ช่องระบายน้ำข้างตึก คลานเข้าห้องล่าง |
| inkrain-3 | supine slide only | (-48.8, -11.2) → (-48.8, -3.4)<br>(48.8, 11.2) → (48.8, 3.4) | open underside | หน้าต่างใต้ถุนแฟลต สไลด์หงายจากถนนฝั่งเหนือ **One way only.** |

### M.V. AURELIA (`aurelia`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| aurelia-1 | slide (crouch-walk also fits) | (-32.6, 0) → (-27.4, 0)<br>(32.6, 0) → (27.4, 0) | roller door stuck halfway | ลอดประตูกันน้ำที่ปิดไม่สุด เข้าทางเดินกลางห้องพัก |
| aurelia-2 | prone only | (-12.8, -12.9) → (-12.8, -8.9)<br>(12.8, -12.9) → (12.8, -8.9) | duct frame, grille pulled off | ช่องส่งผ้าจากทางเดินข้างลำเข้าห้องพัก |
| aurelia-3 | supine slide only | (-12.4, 8.3) → (-7, 8.3)<br>(12.4, 8.3) → (7, 8.3) | open underside | ช่องเสิร์ฟอาหารใต้ผนัง สไลด์หงายจากห้องพักเข้าห้องเต้นรำ **One way only.** |

### LANTERN LINE (`lanternline`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| lanternline-1 | slide (crouch-walk also fits) | (-17.3, -26.8) → (-17.3, -21.4)<br>(17.3, 26.8) → (17.3, 21.4) | roller door stuck halfway | ลอดประตูเหล็กในตรอกหลังโรงน้ำชา |
| lanternline-2 | prone only | (-36.6, -15.8) → (-41, -15.8)<br>(36.6, 15.8) → (41, 15.8) | split boards | ช่องส่งของหลังร้าน คลานเข้าใต้ชั้นวาง |
| lanternline-3 | supine slide only | (0.8, -12.4) → (0.8, -20.2)<br>(-0.8, 12.4) → (-0.8, 20.2) | roller door stuck halfway | ใต้ม่านเหล็กตู้เกมที่ปิดไม่สนิท **One way only.** |

### COLD CUT (`coldcut`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| coldcut-1 | slide (crouch-walk also fits) | (-26.8, 3.8) → (-21.6, 3.8)<br>(26.8, 3.8) → (21.6, 3.8) | roller door stuck halfway | ลอดม่านห้องเย็นที่ค้างครึ่งบาน จากลานถังเข้าห้องแช่ |
| coldcut-2 | prone only | (-17.2, 20.3) → (-21.6, 20.3)<br>(17.2, 20.3) → (21.6, 20.3) | duct frame, grille pulled off | ช่องทิ้งของหลังโรงเก็บ คลานจากคอกเข้าด้านใน |
| coldcut-3 | supine slide only | (-12.8, 18.6) → (-12.8, 12.2)<br>(12.8, 18.6) → (12.8, 12.2) | duct frame, grille pulled off | รางล้างพื้นใต้ผนังโรง สไลด์หงายเข้าห้องแขวนเนื้อ |

### DUST BORE (`dustbore`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| dustbore-1 | slide (crouch-walk also fits) | (-17.6, -18.8) → (-12.4, -18.8)<br>(17.6, 18.8) → (12.4, 18.8) | roller door stuck halfway | ลอดแผ่นกันลมที่ขาดครึ่ง |
| dustbore-2 | prone only | (-17.2, -12.8) → (-12.8, -12.8)<br>(17.2, 12.8) → (12.8, 12.8) | duct frame, grille pulled off | ช่องท่อใต้แผ่นกันลม คลานไปหาแท่นเจาะ |
| dustbore-3 | supine slide only | (-44.3, 15) → (-44.3, 7.6)<br>(44.3, -15) → (44.3, -7.6) | fallen rock | สไลด์หงายใต้รั้วสังกะสี จากร่องสายเคเบิลไปแนวท่อ **One way only.** |

### EMBER GRAND (`emberhouse`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| emberhouse-1 | slide (crouch-walk also fits) | (-23.6, -15.8) → (-18.2, -15.8)<br>(23.6, -15.8) → (18.2, -15.8) | split boards | ลอดบานเลื่อนไฟไหม้ จากปีกโรงแรมออกช่องกลาง |
| emberhouse-2 | prone only | (-27.9, 22.8) → (-32.4, 22.8)<br>(27.9, 22.8) → (32.4, 22.8) | duct frame, grille pulled off | ช่องส่งของข้างป้อมยาม คลานเข้าด้านใน |
| emberhouse-3 | supine slide only | (-31.6, -14.3) → (-38.6, -14.3)<br>(31.6, -14.3) → (38.6, -14.3) | split boards | ใต้หน้าต่างห้องพัก สไลด์หงายออกข้างตึก **One way only.** |

### IVY WORKS (`ivyworks`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| ivyworks-1 | slide (crouch-walk also fits) | (-8.3, -17.6) → (-8.3, -22.6)<br>(8.3, 17.6) → (8.3, 22.6) | fallen rock | ลอดกำแพงอิฐที่รากไม้ดันจนโหว่ |
| ivyworks-2 | prone only | (-27.8, -9.8) → (-27.8, -14.2)<br>(27.8, 9.8) → (27.8, 14.2) | fallen rock | รูใต้กำแพงโรงเครื่อง คลานเข้าหลังเครื่องจักร |
| ivyworks-3 | supine slide only | (-20.6, -23.3) → (-15, -23.3)<br>(20.6, 23.3) → (15, 23.3) | duct frame, grille pulled off | รางน้ำใต้ผนังโรงเครื่อง สไลด์หงายออกลานถัง **One way only.** |

### FLAK RIDGE (`flakridge`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| flakridge-1 | slide (crouch-walk also fits) | (-23.6, -23.3) → (-18.4, -23.3)<br>(23.6, 23.3) → (18.4, 23.3) | fallen rock | ลอดปากกระสุนที่ถล่มของบังเกอร์ |
| flakridge-2 | prone only | (-15.8, -15.8) → (-15.8, -20.2)<br>(15.8, 15.8) → (15.8, 20.2) | split boards | ช่องใต้รั้วไม้ซุง คลานหลังพุ่มไม้ |
| flakridge-3 | supine slide only | (-22.6, -29) → (-22.6, -35.4)<br>(22.6, 29) → (22.6, 35.4) | fallen rock | ช่องระบายใต้ผนังบังเกอร์ สไลด์หงายออกด้านหลัง **One way only.** |

### PINE LINE (`pineline`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| pineline-1 | slide (crouch-walk also fits) | (-9.4, -15.8) → (-14.4, -15.8)<br>(9.4, 15.8) → (14.4, 15.8) | split boards | ลอดขื่อไม้ที่หักข้างหลุมหลบภัย |
| pineline-2 | prone only | (-26.4, -17.3) → (-21.8, -17.3)<br>(26.4, 17.3) → (21.8, 17.3) | fallen rock | รูหมาจิ้งจอกข้างหลุมหลบภัย |
| pineline-3 | supine slide only | (-15.4, -19.5) → (-9.4, -19.5)<br>(15.4, 19.5) → (9.4, 19.5) | split boards | ใต้ซุงผนังข้าง สไลด์หงายออกป่า **One way only.** |

### HIGH TERRACE (`highterrace`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| highterrace-1 | slide (crouch-walk also fits) | (-45.8, 14.4) → (-45.8, 9.4)<br>(45.8, 14.4) → (45.8, 9.4) | broken wall, rebar and chunks | ลอดกำแพงสวนที่ถล่มครึ่งบาน |
| highterrace-2 | prone only | (-15.8, 23) → (-15.8, 18.8)<br>(15.8, 23) → (15.8, 18.8) | broken wall, rebar and chunks | ช่องระบายน้ำใต้กำแพง คลานจากสวนหลังบ้านออกลานน้ำพุ |
| highterrace-3 | supine slide only | (-35.2, 21.8) → (-29.6, 21.8)<br>(35.2, 21.8) → (29.6, 21.8) | split boards | ช่องถ่านใต้ผนังบ้าน สไลด์หงายจากตรอกเข้าครัว **One way only.** |

### ROTORFALL (`rotorfall`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| rotorfall-1 | slide (crouch-walk also fits) | (-7.2, -23.3) → (-1.6, -23.3)<br>(7.2, 23.3) → (1.6, 23.3) | broken wall, rebar and chunks | ลอดหน้าต่างที่พังถึงครึ่งกำแพง |
| rotorfall-2 | prone only | (-27.8, -9.8) → (-27.8, -14.2)<br>(27.8, 9.8) → (27.8, 14.2) | broken wall, rebar and chunks | รางน้ำใต้กำแพงตรอก คลานเข้าหลังตลาด |
| rotorfall-3 | supine slide only | (-34.2, -20.3) → (-39.6, -20.3)<br>(34.2, 20.3) → (39.6, 20.3) | split boards | ใต้ผนังหลังบ้าน สไลด์หงายออกตรอกนอก **One way only.** |

### NIGHT FREIGHT (`nightfreight`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| nightfreight-1 | slide (crouch-walk also fits) | (-12.8, 4.9) → (-12.8, 10.2)<br>(12.8, -4.9) → (12.8, -10.2) | roller door stuck halfway | ลอดประตูม้วนที่ค้างครึ่งบาน |
| nightfreight-2 | prone only | (-5.2, 18.8) → (-9.8, 18.8)<br>(5.2, -18.8) → (9.8, -18.8) | duct frame, grille pulled off | ช่องสายพานข้างคลัง คลานเข้าหลังชั้นวาง |
| nightfreight-3 | supine slide only | (-20.4, 17.3) → (-28, 17.3)<br>(20.4, -17.3) → (28, -17.3) | stands on timber, marked edge | ใต้ผนังคลังใต้ชั้นลอย สไลด์หงายออกข้างรั้ว **One way only.** |

### TOUCHDOWN (`touchdown`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| touchdown-1 | slide (crouch-walk also fits) | (-14.6, -25.8) → (-9.2, -25.8)<br>(14.6, 25.8) → (9.2, 25.8) | fallen rock | ลอดผนังโดมที่หินทับถล่ม |
| touchdown-2 | prone only | (-33.8, -10.2) → (-33.8, -15)<br>(33.8, 10.2) → (33.8, 15) | fallen rock | โพรงใต้แนวหิน คลานเข้าหาสถานี |
| touchdown-3 | supine slide only | (-33.8, -24.4) → (-33.8, -18.8)<br>(33.8, 24.4) → (33.8, 18.8) | duct frame, grille pulled off | ช่องสายไฟใต้ผนังสถานี สไลด์หงายออกลาน **One way only.** |

### BURNT BORDER (`burntborder`)

| Way | Posture | Entry → exit (x, z in metres) | Sign for who looks | Purpose |
|---|---|---|---|---|
| burntborder-1 | slide (crouch-walk also fits) | (-7.4, 15.8) → (-2, 15.8)<br>(7.4, 15.8) → (2, 15.8) | roller door stuck halfway | ลอดบานหน้าร้านที่พังครึ่งบาน |
| burntborder-2 | prone only | (-15.8, -27.8) → (-15.8, -32.2)<br>(15.8, -27.8) → (15.8, -32.2) | broken wall, rebar and chunks | รูระเบิดใต้กำแพงหลังเมือง |
| burntborder-3 | supine slide only | (-31.2, -21.8) → (-36.6, -21.8)<br>(31.2, -21.8) → (36.6, -21.8) | broken wall, rebar and chunks | ใต้ผนังข้างบ้าน สไลด์หงายออกถนนนอก **One way only.** |
