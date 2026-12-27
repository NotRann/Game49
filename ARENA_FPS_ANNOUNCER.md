# ARENA FPS announcer (v3.69)

Universe: PCM_REALISM_ARENA.

| File | What it is |
|---|---|
| `arsenal/announcer.js` | listens to the match, decides what is said and when, plays it, shows the words |
| `arsenal/voice/lines.js` | every line as data: kind, weight, pause before a repeat, words for each voice, Thai text |
| `arsenal/voice/{cmd,agg,ops}.bin` + `.json` | one pack for each voice: MP3 clips one after the other, and where each begins |
| `arsenal/tools/voice_build.py` | makes the packs, takes real recordings where there are some |

## State of the voices
**All 246 lines have a clip in all three voices, and all of them are synthetic.** They were made with Piper and the model "en-us-libritts-high" (LibriTTS, http://www.openslr.org/60/, CC BY 4.0), speakers 518 (command), 287 (assault), 345 (special operations). No actor has recorded anything, and there is no spoken Thai: the free model has none. Thai is shown as words.
To replace a line: put `WORK/own/<voice>/<id>.wav` and run `voice_build.py MODEL.onnx arsenal/voice WORK`. Ids and words are in the list below. To add a voice: an entry in `VOICES`, a fourth text in each line, a pack.

## Rules
- One voice at a time. Weight 3 (critical) cuts in; 2 high, 1 normal, 0 low wait, at most three, the lightest are dropped.
- A line waits 1.2 / 2.6 / 4.5 / 7 seconds at most (weight 0 to 3), then it is not said any more. Lines about a state are checked again before they are said.
- Own pauses for each line; the same place, streak or lead only has its newest line.
- Nothing is said for: a call that was put away; small things of the enemy he set down unseen; a silent bomber of the enemy; courses; the firing range.
- Success of a reward comes from the event of the match after it really counted, failure from the refused call.
- Not in the game, so not announced: overtime.
- Environment lines (`ev_*`) are recorded but nothing calls them until a map has such events.

## Settings (`pcmArena.opt`)
`annOn annV annP annR annF annS`: on, volume, voice, radio sound, how often, words (1 both, 2 language of the game, 3 spoken, 0 none). Game mute and volume apply too. A muted game still shows the words.

## Size
Only the chosen voice is fetched, once, 1.9 / 1.7 / 1.5 MB. Clips are decoded when first needed; 40 stay in memory.

## Tests
`frontend/tests/arena_announcer_test.py` (26 checks). Not tested: how it sounds to a person, real phones, Safari, Firefox.

## Lines
| id | weight | MILITARY COMMAND | ASSAULT | SPECIAL OPERATIONS | Thai |
|---|---|---|---|---|---|
| welcome | 3 | All units, this is command. Your location is | Listen up! We are going into | Position confirmed. | ถึงทุกหน่วย พื้นที่ปฏิบัติการคือ |
| m_tdm | 3 | Team Deathmatch. Eliminate the opposing force. | Team Deathmatch! Hit them hard, hit them first! | Team Deathmatch. Remove all hostiles. | กำจัดทีมตรงข้ามให้ถึงเป้าก่อน |
| m_ffa | 3 | Free for all. Every contact is hostile. | Free for all! Trust nobody out there! | Free for all. You are alone. | ทุกคนที่เจอคือศัตรู |
| m_hp | 3 | Hardpoint. Hold the marked position. It moves. | Hardpoint! Take the zone and do not give it back! | Hardpoint. Hold the zone. Move when it moves. | ยึดจุดที่กำหนด จุดจะย้ายเป็นระยะ |
| m_gg | 3 | Gun Game. Each elimination brings the next weapon. | Gun Game! Earn every weapon, one body at a time! | Gun Game. One elimination, one weapon. | กำจัดหนึ่งคน ได้ปืนกระบอกถัดไป |
| m_kc | 3 | Kill Confirmed. Collect the tags to score. | Kill Confirmed! No tag, no point. Go get them! | Kill Confirmed. Collect tags. Deny theirs. | เก็บป้ายจึงได้แต้ม |
| m_dom | 3 | Domination. Capture and hold Alpha, Bravo and Charlie. | Domination! Three points. We want all three! | Domination. Three positions. Hold two. | ยึดและรักษาจุด A B และ C |
| m_snd | 3 | Search and Destroy. One life each round. | Search and Destroy! One life. Make it count! | Search and Destroy. One life. Be patient. | หนึ่งชีวิตต่อหนึ่งรอบ |
| standby | 2 | Prepare for deployment. | Weapons hot! Get ready! | Stand by. | เตรียมเข้าพื้นที่ |
| three | 1 | Three. | Three! | Three. | สาม |
| two | 1 | Two. | Two! | Two. | สอง |
| one | 1 | One. | One! | One. | หนึ่ง |
| go | 3 | You are cleared to engage. | Go, go, go! | Execute. | เริ่มปฏิบัติการได้ |
| attack | 3 | Your team attacks. Plant the charge. | We are attacking! Get that charge down! | Offense. Plant the charge. | ทีมคุณบุก วางระเบิดให้ได้ |
| defend | 3 | Your team defends. Protect both sites. | We are defending! Nobody touches those sites! | Defense. Hold both sites. | ทีมคุณป้องกัน รักษาทั้งสองจุด |
| a_own | 2 | Alpha secured. | Alpha is ours! | Alpha, secure. | ยึดจุด A ได้แล้ว |
| b_own | 2 | Bravo secured. | Bravo is ours! | Bravo, secure. | ยึดจุด B ได้แล้ว |
| c_own | 2 | Charlie secured. | Charlie is ours! | Charlie, secure. | ยึดจุด C ได้แล้ว |
| a_foe | 2 | The enemy has captured Alpha. | They took Alpha! Take it back! | Alpha, hostile. | ศัตรูยึดจุด A |
| b_foe | 2 | The enemy has captured Bravo. | They took Bravo! Take it back! | Bravo, hostile. | ศัตรูยึดจุด B |
| c_foe | 2 | The enemy has captured Charlie. | They took Charlie! Take it back! | Charlie, hostile. | ศัตรูยึดจุด C |
| a_lost | 2 | We have lost Alpha. | We lost Alpha! | Alpha, lost. | เสียจุด A |
| b_lost | 2 | We have lost Bravo. | We lost Bravo! | Bravo, lost. | เสียจุด B |
| c_lost | 2 | We have lost Charlie. | We lost Charlie! | Charlie, lost. | เสียจุด C |
| a_hot | 1 | Alpha is contested. | They are pushing Alpha! | Contact, Alpha. | จุด A กำลังถูกแย่ง |
| b_hot | 1 | Bravo is contested. | They are pushing Bravo! | Contact, Bravo. | จุด B กำลังถูกแย่ง |
| c_hot | 1 | Charlie is contested. | They are pushing Charlie! | Contact, Charlie. | จุด C กำลังถูกแย่ง |
| all_own | 2 | All positions are under our control. | We own every point! Keep it that way! | All positions secure. | เรายึดครบทุกจุด |
| all_foe | 2 | The enemy holds every position. | They have everything! Break them out! | All positions hostile. | ศัตรูยึดครบทุกจุด |
| hp_new | 2 | The hardpoint has moved. | New hardpoint! Move, move! | New position. Relocate. | จุดยึดย้ายแล้ว |
| hp_soon | 1 | Next hardpoint in ten seconds. | Ten seconds! Get to the next one! | Ten seconds. Rotate. | อีกสิบวินาทีจุดยึดจะย้าย |
| hp_own | 2 | We control the hardpoint. | Hardpoint is ours! Dig in! | Hardpoint secure. | เราคุมจุดยึดอยู่ |
| hp_foe | 2 | The enemy controls the hardpoint. | They are in the hardpoint! Clear it! | Hardpoint hostile. | ศัตรูคุมจุดยึดอยู่ |
| hp_hot | 1 | The hardpoint is contested. | Fight for that hardpoint! | Hardpoint contested. | จุดยึดกำลังถูกแย่ง |
| planted | 3 | Charge planted. Defend it. | Charge is down! Protect it! | Charge set. Hold. | วางระเบิดแล้ว กันไว้ |
| planted_foe | 3 | The enemy has planted. Defuse the charge. | They planted! Get in there and defuse it! | Charge active. Defuse. | ศัตรูวางระเบิดแล้ว ไปกู้ |
| defused | 3 | Charge defused. | It is dead! Charge defused! | Defused. | กู้ระเบิดสำเร็จ |
| detonated | 3 | The charge has detonated. | Boom! Site is gone! | Detonation. | ระเบิดทำงานแล้ว |
| ten | 2 | Ten seconds to detonation. | Ten seconds! It is going to blow! | Detonation in ten. | อีกสิบวินาทีระเบิดทำงาน |
| last_us | 2 | You are the last one standing. | You are all we have left! | You are alone. | เหลือคุณคนเดียว |
| last_foe | 2 | One enemy remaining. | One left! Finish it! | One hostile. | ศัตรูเหลือคนเดียว |
| r_won | 3 | Round won. | Round is ours! | Round. Won. | ชนะรอบนี้ |
| r_lost | 3 | Round lost. | We lost that one! Shake it off! | Round. Lost. | แพ้รอบนี้ |
| mp_own | 2 | Match point. Finish it. | Match point! One more and it is over! | Match point. | อีกรอบเดียวชนะ |
| mp_foe | 2 | Match point for the enemy. | We lose this one, we lose it all! | Enemy match point. | ศัตรูอีกรอบเดียวชนะ |
| tag | 0 | Tag confirmed. | Tag! Keep them coming! | Tag confirmed. | เก็บป้ายได้ |
| deny | 0 | Friendly tag recovered. | Denied! Nice grab! | Tag denied. | เก็บป้ายเพื่อนกลับมาได้ |
| lastgun | 2 | Final weapon. One elimination wins. | Last weapon! Finish this! | Final weapon. | อาวุธสุดท้าย |
| foegun | 2 | An enemy has the final weapon. | Somebody is on the last weapon! Stop them! | Enemy, final weapon. | มีศัตรูถึงอาวุธสุดท้ายแล้ว |
| lead | 1 | We have taken the lead. | We are in front! Stay on them! | We have the lead. | เราขึ้นนำแล้ว |
| behind | 1 | We have lost the lead. | They passed us! Get back in it! | We are behind. | เราตามอยู่ |
| losing | 1 | We are falling behind. Regroup. | They are running away with it! Push back! | Falling behind. Adjust. | เราตามหลังห่างขึ้น |
| ahead | 0 | We are in control. Keep the pressure on. | We are crushing them! | We are ahead. Maintain. | เราคุมเกมอยู่ |
| near | 2 | We are close to victory. | Almost there! Finish them! | Victory close. | ใกล้ชนะแล้ว |
| near_foe | 2 | The enemy is close to victory. | They are about to win this! Do something! | Enemy victory close. | ศัตรูใกล้ชนะแล้ว |
| min | 2 | One minute remaining. | One minute! Leave nothing! | One minute. | เหลือหนึ่งนาที |
| half | 2 | Thirty seconds remaining. | Thirty seconds! All in! | Thirty seconds. | เหลือสามสิบวินาที |
| tens | 2 | Ten seconds. | Ten seconds! | Ten seconds. | เหลือสิบวินาที |
| win | 3 | Mission accomplished. Victory. | Victory! That is how it is done! | Objective complete. Victory. | ชนะ ภารกิจสำเร็จ |
| lose | 3 | Mission failed. We will get another chance. | We lost it. Remember this one! | Defeat. Withdraw. | แพ้ ภารกิจล้มเหลว |
| draw | 3 | It is a draw. | A draw? Not good enough! | Draw. | เสมอ |
| win1 | 3 | You are the last name on the board. Victory. | Nobody could touch you! Victory! | You win. | คุณชนะ |
| lose1 | 3 | Match over. | It is over! Somebody was better today! | Match over. | จบแมตช์ |
| k2 | 1 | Two down. | Two down! | Two. | สองคนรวด |
| k3 | 2 | Three down. | Three! Keep going! | Three down. | สามคนรวด |
| k4 | 2 | Four down. Outstanding. | Four! They cannot stop you! | Four down. Good. | สี่คนรวด |
| k5 | 2 | Five down. Exceptional work. | Five! Unbelievable! | Five. Impressive. | ห้าคนรวด |
| k6 | 2 | The whole squad is down. | You wiped them out! | All of them. | กวาดเรียบ |
| r5 | 1 | Five eliminations. Keep it up. | Five without a scratch! More! | Five confirmed. | กำจัดห้าคนติดกัน |
| r10 | 2 | Ten eliminations. Exceptional. | Ten! You are on fire! | Ten confirmed. Exceptional. | กำจัดสิบคนติดกัน |
| r15 | 2 | Fifteen eliminations. You own this field. | Fifteen! They are afraid of you! | Fifteen confirmed. | กำจัดสิบห้าคนติดกัน |
| r20 | 2 | Twenty eliminations. I have no words. | Twenty! This is a massacre! | Twenty. Unreal. | กำจัดยี่สิบคนติดกัน |
| ended | 0 | Your run is over. Start again. | They stopped you. Make them pay! | Run over. Reset. | สถิติต่อเนื่องของคุณจบแล้ว |
| stop | 1 | You ended an enemy streak. | You shut him down! | Enemy streak ended. | หยุดสถิติของศัตรูได้ |
| ready | 1 | is ready. | is ready! Use it! | ready. | พร้อมใช้ |
| readyp | 1 | are ready. | are ready! Use them! | ready. | พร้อมใช้ |
| failed | 1 | Call failed. Your support is still available. | It did not go through! Try again! | Call failed. Retry. | เรียกไม่สำเร็จ รางวัลยังอยู่ |
| supdown | 1 | Enemy support destroyed. | Scratch one! Enemy support is down! | Enemy asset down. | ทำลายกำลังสนับสนุนของศัตรูแล้ว |
| suplost | 1 | Our support has been destroyed. | They knocked out our support! | Support lost. | กำลังสนับสนุนของเราถูกทำลาย |
| supover | 0 | Our support is leaving the area. | Support is out! You are on your own! | Support off station. | กำลังสนับสนุนของเราออกจากพื้นที่ |
| crate | 1 | Your package is on the ground. | Package is down! Go get it! | Package down. | พัสดุถึงพื้นแล้ว |
| stolen | 1 | The enemy has taken your package. | They stole your package! | Package lost. | พัสดุถูกแย่ง |
| cover | 3 | Strike on your position. Move! | Get out of there! It is coming down on you! | Danger close. Move. | กำลังลงใกล้คุณ ออกจากพื้นที่ |
| missile | 3 | Incoming missile. Take cover. | Missile! Get down! | Missile inbound. | ขีปนาวุธกำลังมา หาที่กำบัง |
| spotted | 1 | Enemy surveillance has your position. | They can see you! Keep moving! | You are being tracked. | ศัตรูเห็นตำแหน่งคุณ |
| jammed | 1 | Radar interference. Your map is unreliable. | They are jamming us! Use your eyes! | Radar down. | เรดาร์ถูกรบกวน |
| clear | 0 | Interference has ended. | Radar is back! | Radar restored. | เรดาร์กลับมาแล้ว |
| intercept | 1 | Projectile intercepted. | Got it! Shot it right out of the air! | Intercepted. | สกัดกระสุนได้ |
| hunter | 2 | A hunter drone is on you. Shoot it down. | Drone on you! Kill it! | Drone on you. | โดรนกำลังไล่คุณ |
| disrupted | 1 | Enemy systems disrupted. | Fried them! Move in! | Systems disrupted. | ระบบของศัตรูขัดข้อง |
| sold | 1 | Your equipment is offline. | They fried your gear! | Equipment offline. | อุปกรณ์ของคุณขัดข้อง |
| locked | 2 | You are targeted. Break line of sight. | It is locked on you! Get behind something! | You are targeted. Break contact. | ถูกเล็งอยู่ หลบให้พ้นสายตา |
| asset | 2 | Enemy anti-air is tracking our aircraft. | They are locking on to our bird! | Our aircraft is targeted. | ต่อต้านอากาศยานของศัตรูล็อกเครื่องของเรา |
| passed | 0 | The threat has passed. | It is gone! Move! | Threat gone. | ภัยผ่านไปแล้ว |
| ctl_on | 1 | You have control. | You have it! Take them down! | Control is yours. | คุณควบคุมแล้ว |
| ctl_off | 0 | Control released. | Hands back on your weapon! | Link closed. | เลิกควบคุมแล้ว |
| ctl_cut | 2 | Signal disrupted. Stand by. | They are jamming the link! Hold on! | Link disrupted. | สัญญาณถูกรบกวน |
| ctl_back | 1 | Signal restored. | The link is back! Go! | Link restored. | สัญญาณกลับมาแล้ว |
| ctl_lost | 2 | Connection lost. The unit is destroyed. | We lost the unit! Get back in the fight! | Unit destroyed. Link lost. | ขาดการติดต่อ เครื่องถูกทำลาย |
| ev_rain | 1 | Heavy rain moving in. | Here comes the rain! | Rain inbound. | ฝนหนักกำลังเข้ามา |
| ev_fog | 2 | Coastal fog approaching. Visibility will drop. | Fog is rolling in! Watch your corners! | Fog inbound. Visibility dropping. | หมอกกำลังเข้า ทัศนวิสัยจะลดลง |
| ev_storm | 2 | Severe thunderstorm approaching. | Big storm coming! Hold on to something! | Storm inbound. | พายุฝนฟ้าคะนองกำลังมา |
| ev_power | 2 | Power grid is unstable. Expect lights to fail. | Power is going! Lights out any second! | Grid unstable. | ระบบไฟไม่เสถียร |
| ev_surge | 3 | Coastal surge warning. Leave the low ground. | Water is coming up! Get off the low ground! | Surge warning. Move high. | คลื่นหนุน ออกจากพื้นที่ต่ำ |
| ev_calm | 0 | Conditions are improving. | It is clearing up! Back to work! | Conditions improving. | สภาพอากาศดีขึ้นแล้ว |
| ev_lit | 0 | Power restored. | Lights are back! | Power restored. | ไฟกลับมาแล้ว |
| ev_slow | 2 | Temporal anomaly detected. Grenades and rockets will slow inside it. | Anomaly! Your grenades will crawl in there! | Anomaly forming. Explosives will slow. | พบเขตเวลาผิดปกติ ระเบิดและจรวดข้างในจะช้าลง |
| ev_hold | 2 | Containment is unstable. Doors and machines will stop. | Everything is locking up! Find another way! | Containment unstable. | ระบบกักกันไม่เสถียร ประตูและเครื่องจักรจะหยุด |
| ev_flow | 0 | Temporal systems restored. | Time is back to normal! | Systems restored. | ระบบเวลากลับเป็นปกติ |
| ev_bridge | 2 | Bridge rotation in progress. Stand clear. | The bridge is turning! Get off it! | Bridge rotating. | สะพานกำลังหมุน |
| ev_wall | 2 | Access routes are changing. | The walls are moving! New way in! | Routes changing. | เส้นทางกำลังเปลี่ยน |
| ev_lift | 1 | Platforms are moving. | Platforms are running! Ride them! | Platforms active. | แท่นยกกำลังเคลื่อนที่ |
| ev_firm | 0 | Structural systems restored. | It stopped moving! Good! | Structure stable. | โครงสร้างกลับที่เดิมแล้ว |
| map_yard | 3 | Boxyard. | Boxyard! | Boxyard. |  |
| map_roofs | 3 | Rooftops. | Rooftops! | Rooftops. |  |
| map_bunker | 3 | The Bunker. | The Bunker! | The Bunker. |  |
| map_temple | 3 | Sand Temple. | Sand Temple! | Sand Temple. |  |
| map_lab | 3 | Lab Forty-nine. | Lab Forty-nine! | Lab Forty-nine. |  |
| map_snow | 3 | Snowgate. | Snowgate! | Snowgate. |  |
| map_neon | 3 | Neon Alley. | Neon Alley! | Neon Alley. |  |
| map_canyon | 3 | The Canyon. | The Canyon! | The Canyon. |  |
| map_ward | 3 | Ward Forty-nine. | Ward Forty-nine! | Ward Forty-nine. |  |
| map_orbit | 3 | Orbital. | Orbital! | Orbital. |  |
| map_chaos | 3 | Container Chaos. | Container Chaos! | Container Chaos. |  |
| map_killhouse | 3 | The Killhouse. | The Killhouse! | The Killhouse. |  |
| map_site09 | 3 | Test Site Nine. | Test Site Nine! | Test Site Nine. |  |
| map_tideline | 3 | Black Tideline. | Black Tideline! | Black Tideline. |  |
| map_district | 3 | Iron District. | Iron District! | Iron District. |  |
| map_dustline | 3 | Dustline. | Dustline! | Dustline. |  |
| map_breakwater | 3 | Breakwater. | Breakwater! | Breakwater. |  |
| map_deadcity | 3 | Dead City. | Dead City! | Dead City. |  |
| map_coldfront | 3 | Cold Front. | Cold Front! | Cold Front. |  |
| map_yule | 3 | Yule Market. | Yule Market! | Yule Market. |  |
| map_midnight | 3 | Countdown Plaza. | Countdown Plaza! | Countdown Plaza. |  |
| map_tempest | 3 | Tempest. | Tempest! | Tempest. |  |
| map_parallax | 3 | Parallax. | Parallax! | Parallax. |  |
| map_fracture | 3 | Fracture. | Fracture! | Fracture. |  |
| n_ammo | 1 | Ammo resupply | Ammo resupply | Ammo resupply |  |
| own_ammo | 2 | Resupply is on the field. | Ammo is up! Load up! | Ammo available. | กล่องกระสุนพร้อมแล้ว |
| n_cover | 1 | Cover | Cover | Cover |  |
| own_cover | 2 | Cover deployed. | Cover is up! Use it! | Cover set. | วางที่กำบังแล้ว |
| n_uav | 1 | Drone | Drone | Drone |  |
| own_uav | 2 | Friendly drone overhead. Contacts on your map. | Our drone is up! Hunt them down! | Drone on station. | โดรนสอดแนมของเราขึ้นแล้ว |
| foe_uav | 2 | Enemy drone overhead. | Enemy drone! They are watching us! | Enemy drone. | โดรนสอดแนมของศัตรู |
| n_cuav | 1 | Radar jammer | Radar jammer | Radar jammer |  |
| own_cuav | 2 | Enemy radar is jammed. | We blinded them! Move in! | Enemy radar down. | รบกวนเรดาร์ของศัตรูแล้ว |
| foe_cuav | 2 | The enemy is jamming our radar. | They jammed us! Radar is gone! | Our radar is down. | ศัตรูรบกวนเรดาร์ของเรา |
| n_trophy | 1 | Interceptor | Interceptor | Interceptor |  |
| own_trophy | 2 | Interceptor deployed. It stops explosives. | Interceptor is up! Let them throw! | Interceptor active. | ระบบสกัดระเบิดทำงานแล้ว |
| n_care | 1 | Care package | Care package | Care package |  |
| own_care | 2 | Care package inbound. | Package on the way! Guard that spot! | Package inbound. | พัสดุกำลังมา |
| n_mortar | 1 | Mortar strike | Mortar strike | Mortar strike |  |
| own_mortar | 2 | Mortar coordinates confirmed. Rounds away. | Mortars firing! Watch it rain! | Mortars, firing. | ยิงปืนครกแล้ว |
| foe_mortar | 3 | Enemy mortars. Take cover. | Enemy mortars! Find a roof! | Enemy mortars. | ปืนครกของศัตรู หาที่กำบัง |
| n_cruise | 1 | Cruise missile | Cruise missile | Cruise missile |  |
| own_cruise | 2 | Missile launched. You have control. | Missile is yours! Put it down their throats! | Missile away. Guide it. | ปล่อยขีปนาวุธแล้ว |
| foe_cruise | 3 | Enemy cruise missile inbound. | Enemy missile in the air! Run! | Enemy missile. | ขีปนาวุธนำวิถีของศัตรู |
| n_airstrike | 1 | Airstrike | Airstrike | Airstrike |  |
| own_airstrike | 2 | Precision strike inbound. | Strike is on the way! Bring the house down! | Strike inbound. | เครื่องบินโจมตีกำลังมา |
| foe_airstrike | 3 | Enemy strike inbound. Take cover. | Enemy strike! Get inside! | Enemy strike. | เครื่องบินโจมตีของศัตรู หาที่กำบัง |
| n_sentry | 1 | Sentry gun | Sentry gun | Sentry gun |  |
| own_sentry | 2 | Sentry deployed. | Sentry is hot! Let it work! | Sentry active. | ป้อมปืนของเราทำงานแล้ว |
| foe_sentry | 2 | Enemy sentry gun detected. | They have a sentry! Flank it! | Enemy sentry. | พบป้อมปืนของศัตรู |
| n_adv | 1 | Advanced drone | Advanced drone | Advanced drone |  |
| own_adv | 2 | Advanced reconnaissance active. You see everything. | We see every one of them! Go! | Full picture. Move. | สอดแนมขั้นสูงทำงานแล้ว |
| foe_adv | 2 | The enemy has advanced reconnaissance. | They see everything! Do not stand still! | Enemy sees all. | ศัตรูใช้สอดแนมขั้นสูง |
| n_heli | 1 | Attack helicopter | Attack helicopter | Attack helicopter |  |
| own_heli | 2 | Friendly attack helicopter on station. | Our gunbird is here! Give them hell! | Helicopter on station. | เฮลิคอปเตอร์โจมตีของเรามาแล้ว |
| foe_heli | 3 | Enemy attack helicopter approaching. | Enemy chopper! Get under cover! | Enemy helicopter. | เฮลิคอปเตอร์โจมตีของศัตรู |
| n_airdrop | 1 | Emergency airdrop | Emergency airdrop | Emergency airdrop |  |
| own_airdrop | 2 | Emergency supplies inbound. | Three crates coming down! Grab them! | Supplies inbound. | พัสดุฉุกเฉินกำลังมา |
| foe_airdrop | 2 | The enemy is receiving supplies. | They are getting crates! Steal them! | Enemy supply drop. | ศัตรูกำลังรับพัสดุ |
| n_gunship | 1 | Gunship | Gunship | Gunship |  |
| own_gunship | 2 | Gunship overhead. You have the guns. | Gunship is yours! Light them up! | Gunship ready. Your guns. | เครื่องบินปืนใหญ่ของเราอยู่เหนือสนาม |
| foe_gunship | 3 | Enemy gunship in the airspace. | Enemy gunship! Do not go outside! | Enemy gunship. | เครื่องบินปืนใหญ่ของศัตรู |
| n_kite | 1 | Kite | Kite | Kite |  |
| own_kite | 2 | Kite is following you. | Kite is up! It has your back! | Kite active. | โดรนติดตามตัวขึ้นแล้ว |
| n_post | 1 | Listening post | Listening post | Listening post |  |
| own_post | 2 | Listening post online. | We can hear them now! | Post online. | เสาดักฟังทำงานแล้ว |
| n_watch | 1 | High Watch | High Watch | High Watch |  |
| own_watch | 2 | High Watch is on station. | High Watch is up! They cannot hide! | High Watch, on station. | เครื่องบินเฝ้าระวังของเรามาแล้ว |
| foe_watch | 2 | Enemy surveillance aircraft overhead. | Eyes in the sky! And they are not ours! | Enemy surveillance. | เครื่องบินเฝ้าระวังของศัตรู |
| n_plates | 1 | Plate drop | Plate drop | Plate drop |  |
| own_plates | 2 | Armor plates available. Collect yours. | Armor is here! Suit up! | Plates available. | กล่องเกราะมาแล้ว หยิบได้คนละครั้ง |
| n_skyg | 1 | Skyguard | Skyguard | Skyguard |  |
| own_skyg | 2 | Skyguard deployed. Our airspace is protected. | Skyguard is up! Nothing flies here! | Skyguard active. | ป้อมต่อต้านอากาศยานทำงานแล้ว |
| foe_skyg | 2 | Enemy anti-air is active. | They have anti-air! Forget about flying! | Enemy anti-air. | ศัตรูมีป้อมต่อต้านอากาศยาน |
| n_humt | 1 | Hum Tower | Hum Tower | Hum Tower |  |
| own_humt | 2 | Hum Tower active. Enemies will slow near it. | Hum Tower is humming! Drag them in! | Hum Tower active. | เสาคลื่นเสียงทำงานแล้ว |
| foe_humt | 2 | Enemy Hum Tower detected. | You hear that? Break that tower! | Enemy Hum Tower. | พบเสาคลื่นเสียงของศัตรู |
| n_bulw | 1 | Bulwark gun | Bulwark gun | Bulwark gun |  |
| own_bulw | 2 | Bulwark gun in position. | Bulwark is up! Nothing gets past! | Bulwark set. | ป้อมปืนมีโล่ประจำที่แล้ว |
| foe_bulw | 2 | Enemy shielded gun detected. | Shielded gun! Go around it! | Enemy Bulwark. | พบป้อมปืนมีโล่ของศัตรู |
| n_scout | 1 | Scout cart | Scout cart | Scout cart |  |
| own_scout | 2 | Scout cart rolling. | Scout cart is rolling! Find them! | Scout rolling. | รถสอดแนมออกแล้ว |
| n_boomc | 1 | Cart charge | Cart charge | Cart charge |  |
| own_boomc | 2 | Cart charge rolling. | Special delivery! Drive it in! | Charge rolling. | รถระเบิดออกแล้ว |
| n_sting | 1 | Stinger drone | Stinger drone | Stinger drone |  |
| own_sting | 2 | Stinger drone hunting. | Stinger is loose! Go get them! | Stinger away. | ปล่อยโดรนล่าเป้าแล้ว |
| foe_sting | 2 | Enemy hunter drone in the area. | They let a hunter loose! Shoot it! | Enemy hunter. | โดรนล่าเป้าของศัตรูอยู่ในพื้นที่ |
| n_bombk | 1 | Bomb kite | Bomb kite | Bomb kite |  |
| own_bombk | 2 | Bomb kite airborne. You have control. | Bombs are yours! Drop them! | Bomb kite up. | โดรนทิ้งระเบิดขึ้นแล้ว |
| foe_bombk | 3 | Enemy bomber drone in the area. | Bomber drone! Look up! | Enemy bomber drone. | โดรนทิ้งระเบิดของศัตรู |
| n_mule | 1 | Mule | Mule | Mule |  |
| own_mule | 2 | Mule deployed. You have control. | The Mule is yours! Run them over! | Mule active. | รถปืนบังคับพร้อมแล้ว |
| foe_mule | 2 | Enemy combat vehicle detected. | They brought a gun on wheels! Hit it hard! | Enemy vehicle. | พบรถปืนบังคับของศัตรู |
| n_shep | 1 | Shepherd drone | Shepherd drone | Shepherd drone |  |
| own_shep | 2 | Shepherd is protecting the team. | Shepherd is up! Stay close to it! | Shepherd active. | โดรนคุ้มกันทำงานแล้ว |
| n_starl | 1 | Starlings | Starlings | Starlings |  |
| own_starl | 2 | Starlings released. | Swarm is out! Let them sting! | Swarm released. | ปล่อยฝูงโดรนแล้ว |
| foe_starl | 3 | Enemy swarm inbound. | Swarm! Swat them down! | Enemy swarm. | ฝูงโดรนของศัตรู |
| n_scat | 1 | Scatter strike | Scatter strike | Scatter strike |  |
| own_scat | 2 | Scatter strike falling. | It is raining steel on them! | Scatter, falling. | ระเบิดลูกปรายกำลังลง |
| foe_scat | 3 | Enemy scatter strike. Get under a roof. | Scatter strike! Get a roof over your head! | Enemy scatter. | ระเบิดลูกปรายของศัตรู หาหลังคา |
| n_gunr | 1 | Gun run | Gun run | Gun run |  |
| own_gunr | 2 | Gun run inbound. | Guns coming in! Heads down! | Gun run inbound. | เครื่องบินกราดยิงกำลังมา |
| foe_gunr | 3 | Enemy aircraft on a gun run. | They are strafing us! Off the street! | Enemy gun run. | เครื่องบินกราดยิงของศัตรู |
| n_silent | 1 | Silent run | Silent run | Silent run |  |
| own_silent | 2 | Silent run confirmed. They will not hear it. | They will never see it coming! | Silent run. On its way. | เครื่องล่องหนกำลังไป ศัตรูไม่รู้ตัว |
| n_lifter | 1 | Lifter | Lifter | Lifter |  |
| own_lifter | 2 | Lifter inbound with support. | Heavy lift coming in! Cover it! | Lifter inbound. | เครื่องยกกำลังมา |
| foe_lifter | 2 | Enemy lifter approaching. | They are flying in something heavy! | Enemy lifter. | เครื่องยกของศัตรูกำลังมา |
| n_owl | 1 | Night Owl | Night Owl | Night Owl |  |
| own_owl | 2 | Night Owl is covering you. | Night Owl is with you! Push up! | Night Owl, on you. | เฮลิคอปเตอร์คุ้มกันมาแล้ว |
| foe_owl | 2 | Enemy escort helicopter overhead. | They have a bird covering them! Drop it! | Enemy escort. | เฮลิคอปเตอร์คุ้มกันของศัตรู |
| n_doorg | 1 | Door gunner | Door gunner | Door gunner |  |
| own_doorg | 2 | Door gun is yours. | Grab that door gun! Hose them down! | Door gun. Yours. | ปืนข้างลำเป็นของคุณ |
| foe_doorg | 2 | Enemy door gunner overhead. | Door gunner! Get off the open ground! | Enemy door gunner. | พลปืนข้างลำของศัตรู |
| n_carpet | 1 | Long Carpet | Long Carpet | Long Carpet |  |
| own_carpet | 2 | Long Carpet inbound. Clear the line. | Carpet is coming! Say goodbye to that street! | Carpet inbound. | ปูพรมกำลังมา |
| foe_carpet | 3 | Enemy heavy bombers. Take cover now. | Heavy bombers! Find something solid! | Enemy bombers. | เครื่องทิ้งระเบิดหนักของศัตรู หาที่กำบัง |
| n_suit | 1 | Heavy suit | Heavy suit | Heavy suit |  |
| own_suit | 2 | Heavy armor engaged. | You are a walking tank! Go! | Armor on. | สวมเกราะหนักแล้ว |
| foe_suit | 2 | Enemy in heavy armor. | They have a walking tank! Focus fire! | Heavy armor, hostile. | ศัตรูสวมเกราะหนัก |
| n_hounds | 1 | Hounds | Hounds | Hounds |  |
| own_hounds | 2 | Hounds released. | Hounds are loose! Good boys! | Hounds out. | ปล่อยหุ่นสุนัขแล้ว |
| foe_hounds | 2 | Enemy hounds in the area. | Dogs! Metal ones! Shoot! | Enemy hounds. | หุ่นสุนัขของศัตรูอยู่ในพื้นที่ |
| n_hammer | 1 | Hammerhead | Hammerhead | Hammerhead |  |
| own_hammer | 2 | Hammerhead is walking. | Hammerhead is here! Make some noise! | Hammerhead active. | หุ่นจู่โจมหนักออกแล้ว |
| foe_hammer | 2 | Enemy Hammerhead on the field. | Big one! Use explosives! | Enemy Hammerhead. | หุ่นจู่โจมหนักของศัตรู |
| n_black | 1 | Blackout | Blackout | Blackout |  |
| own_black | 2 | Blackout complete. Enemy systems are down. | Lights out! They have nothing left! | Blackout. Move. | ดับทั้งสนาม ระบบศัตรูใช้ไม่ได้ |
| foe_black | 2 | Blackout. All our systems are down. | Everything is dead! Go manual! | Systems down. | ระบบของเราดับทั้งหมด |
| n_last | 1 | Last Word | Last Word | Last Word |  |
| own_last | 2 | Last Word is counting. Stay alive. | Last Word! Hold on and we win! | Last Word. Survive. | Last Word กำลังนับ อยู่ให้รอด |
| foe_last | 3 | The enemy has armed Last Word. Stop the carrier. | Last Word! Find him! Kill him now! | Last Word, hostile. Stop him. | ศัตรูใช้ Last Word หยุดคนถือ |

## v4.00.3: livelier voices

* Every line was made again (`arsenal/tools/voice_build.py`, acting and mix in `arsenal/tools/voice_act.py`): up to three takes per line, the melody widened, stressed syllables lifted, compression, bass, presence and a short room. A speech recogniser chose the take that can be understood best.
* Still synthetic. This is not voice acting, and nobody has listened to it here: it was judged by measurements only (range of the melody, loudness, words a recogniser misses). Real recordings still replace lines through `WORK/own/<voice>/<id>.wav`.
* `<voice>.json` now says for each clip where the words end (4th number), so that a second clip begins there while the room of the first rings on.
* Before the words comes a short sound made in the page (`sting` in `arsenal/announcer.js`), by kind of news. Setting `annX`, on by default. A limiter keeps voice and sound together below the top.
