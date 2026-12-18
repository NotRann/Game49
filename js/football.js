
/* ---------- ⚽ Candidate Cup (football v1) ---------- */
const FB_W=360,FB_M=18,FB_PITCH={c:{n:'🟩 สนามปกติ',tr:[]},y:{n:'🏫 สนามโรงเรียน',tr:[[.25,.36],[.75,.36],[.25,.64],[.75,.64]]},r:{n:'🌧️ สนามฝนตก',tr:[],rain:1}};
const FB_REQ={1:['AL'],3:['GK','MF','ST'],5:['GK','DF','DF','MF','ST']},FB_DIM={1:{H:470,r:20,gw:96,len:60},3:{H:540,r:16,gw:120,len:60},5:{H:620,r:12,gw:140,len:90}};
const FB_SK={drib:['💨','เลี้ยงทะลวง','ถือบอลโดนประกบ: พุ่งผ่าน แย่งไม่ได้ 0.9 วิ'],iron:['🛡️','แย่งไม่ได้','ถือบอลโดนประกบ: แย่งไม่ได้ 2 วิ'],slow:['🌀','หน่วงคู่แข่ง','คู่แข่งที่ถือบอลใกล้ๆ: รอบตัวช้าลง 2 วิ'],long:['🎯','บอลยาว','ส่งยาวแม่นๆ หรือยิงไกล'],steal:['🦊','ขโมยบอล','ฉกบอลจากคู่แข่งในระยะใกล้'],sprint:['👟','สปรินต์','วิ่งไล่บอลเร็วขึ้น 1.5 วิ']};
function fbSkKey(p){const ks=Object.keys((brKit(p).ab||{}).e||{}),has=L=>ks.some(k=>L.includes(k));if(has(['dash','tele','blink','charge','leap','jump','rush']))return'drib';if(has(['summon','sum','rats','ratArmy','minion','pull','steal']))return'steal';if(has(['slow','stun','freeze','frz','charm','confuse','fear','hypno','root','sleep','singRoll','sl3']))return'slow';if(has(['heal','shield','invuln','regen','dr','armor']))return'iron';if(has(['shots','burst','spread','lob','beam','snipe','nuke','ring','focus','cone','shot']))return'long';return'sprint'}
/* --- ⚡ unique football ults (player-fired) --- */
const fbSpd=(pl,m,d)=>{pl.spd=Math.max(pl.spd,m);pl.spT=Math.max(pl.spT||0,d)};
const fbOk=t=>!t.imm;
function fbLoose(F,c,ang,sp){if(F.own!==c)return;F.own=null;c.kcd=Math.max(c.kcd,.6);const b=F.ball;b.vx=Math.cos(ang)*sp;b.vy=Math.sin(ang)*sp;b.ng=.05;b.svd=null}
function fbKnock(F,pl,R,dist){F.tm[1-pl.s].forEach(e=>{const dx=e.x-pl.x,dy=e.y-pl.y,d=Math.hypot(dx,dy)||1;if(d<R&&fbOk(e)){e.x+=dx/d*dist;e.y+=dy/d*dist;if(F.own===e)fbLoose(F,e,Math.atan2(dy,dx),180)}})}
function fbBlink(F,pl,dx,dy){pl.x=Math.max(pl.r,Math.min(FB_W-pl.r,pl.x+dx));pl.y=Math.max(pl.r,Math.min(F.H-pl.r,pl.y+dy))}
const fbFwd=(F,pl)=>fbUp(F,pl.s)?-1:1;
function fbSteal(F,pl,c){if(!c){const b=F.ball;if(!F.own){const dx=pl.x-b.x,dy=pl.y-b.y,d=Math.hypot(dx,dy)||1;b.vx=dx/d*Math.min(420,d*2.2+120);b.vy=dy/d*Math.min(420,d*2.2+120);b.ng=0}return}F.own=null;c.kcd=.7;fbGive(F,pl);pl.tk++}
/* k: tgt = needs opponent carrier (else nearest opponent to ball) · arm = fires when this player next has the ball (sprints to it) · shot = next shot · now */
const FB_ULT={
 ภารุจ:{ic:'🏊',n:'ว่ายแหวก',d:'ได้บอลแล้วพุ่ง ×1.9 2 วิ แย่งไม่ได้',k:'arm',f:(F,pl)=>{fbSpd(pl,1.9,2);pl.inv=2}},
 ศิวัจน์:{ic:'📞',n:'เมียโทรตาม',d:'คู่แข่งที่ถือบอลหยุดรับสาย 1.8 วิ · บอลหลุด',k:'tgt',f:(F,pl,c)=>{if(fbOk(c)){c.frz=1.8;fbLoose(F,c,Math.random()*6.28,90)}}},
 สิรภพ:{ic:'🤝',n:'ช่วยงาน',d:'ทั้งทีมเร็ว ×1.4 4 วิ',k:'now',f:(F,pl)=>F.tm[pl.s].forEach(m=>fbSpd(m,1.4,4))},
 คุณานนท์:{ic:'🪳',n:'อยู่เป็น',d:'ได้บอลแล้วแย่งไม่ได้ 4 วิ',k:'arm',f:(F,pl)=>{pl.inv=4}},
 ปวีร์:{ic:'⚖️',n:'เป่านกหวีด',d:'หยุดเกม 1 วิ แล้วบอลเป็นของเรา',k:'now',f:(F,pl)=>{F.all.forEach(q=>{if(q!==pl&&q.s!==pl.s&&fbOk(q))q.frz=1});const c=F.own&&F.own.s!==pl.s?F.own:null;if(c){F.own=null;c.kcd=1}F.own=null;const b=F.ball;b.x=pl.x;b.y=pl.y;b.vx=b.vy=0;fbGive(F,pl)}},
 ยศกร:{ic:'👬',n:'เรียกเพื่อน',d:'คู่แข่งทั้งทีมช้า 3 วิ · ตัวเองเร็ว ×1.4',k:'now',f:(F,pl)=>{F.tm[1-pl.s].forEach(e=>{if(fbOk(e))e.slow=Math.max(e.slow,3)});fbSpd(pl,1.4,3)}},
 จุฑาภัทร:{ic:'🦘',n:'กระโดดข้าม',d:'ได้บอลแล้วกระโดดไปข้างหน้า 2 ครั้ง',k:'arm',f:(F,pl)=>{fbBlink(F,pl,(FB_W/2-pl.x)*.15,fbFwd(F,pl)*70);pl.hop=.6}},
 พีรณัฐ:{ic:'🌟',n:'แบบอย่าง',d:'เพื่อนทุกคน Ult +30',k:'now',f:(F,pl)=>F.tm[pl.s].forEach(m=>{if(m!==pl)m.ult=Math.min(100,m.ult+30)})},
 พีรภาพ:{ic:'🧠',n:'จำทุกท่า',d:'ใช้อัลติล่าสุดของคู่แข่งซ้ำ',k:'now',copy:1},
 ปณิกต์:{ic:'⏰',n:'โอที',d:'ทั้งทีมเร็ว ×1.25 จนจบครึ่ง (ยิ่งใกล้หมดเวลายิ่งคุ้ม)',k:'now',f:(F,pl)=>F.tm[pl.s].forEach(m=>fbSpd(m,1.25,Math.max(3,F.len+F.stop-F.t)))},
 พรหมพิริยะ:{ic:'😡',n:'กระทืบเท้า',d:'คู่แข่งรอบตัว 130 กระเด็น 70 · บอลหลุด',k:'now',f:(F,pl)=>fbKnock(F,pl,130,70)},
 กัญจน์:{ic:'🎭',n:'อารมณ์แปรปรวน',d:'สุ่ม 1 ใน 3: ทีมเร็ว / คู่แข่งงง / ลูกยิงโค้งเทพ',k:'now',f:(F,pl)=>{const r=Math.random();if(r<.34)F.tm[pl.s].forEach(m=>fbSpd(m,1.4,3));else if(r<.67)F.tm[1-pl.s].forEach(e=>{if(fbOk(e)&&e.pos!=='GK')e.hyp=1.5});else{pl.shB={curve:1,sho:15,sv:.15};fbSpd(pl,1.6,2)}}},
 ฐิรกร:{ic:'🕊️',n:'ไกล่เกลี่ย',d:'คู่แข่งทั้งทีมแย่งบอลไม่ได้ 3 วิ',k:'now',f:(F,pl)=>F.tm[1-pl.s].forEach(e=>{if(fbOk(e)){e.tcd=Math.max(e.tcd,3);e.kcd=Math.max(e.kcd,1)}})},
 โชติพัฒน์:{ic:'🛡️',n:'พ่อซื้อเกราะ',d:'ทั้งทีมแย่งไม่ได้ 2.5 วิ',k:'now',f:(F,pl)=>F.tm[pl.s].forEach(m=>{m.inv=Math.max(m.inv,2.5)})},
 ณดณ:{ic:'✨',n:'หล่อจนตาพร่า',d:'คู่แข่งรอบตัว 150 ตาพร่า เดินมั่ว 2 วิ',k:'now',f:(F,pl)=>F.tm[1-pl.s].forEach(e=>{if(Math.hypot(e.x-pl.x,e.y-pl.y)<150&&fbOk(e)&&e.pos!=='GK')e.hyp=2})},
 พร้อม:{ic:'🎖️',n:'ฝึกโหด',d:'ทั้งทีมเร็ว ×1.3 และ Ult +10',k:'now',f:(F,pl)=>F.tm[pl.s].forEach(m=>{fbSpd(m,1.3,4);if(m!==pl)m.ult=Math.min(100,m.ult+10)})},
 ภูมิพัฒน์:{ic:'💡',n:'ออร่าคนขาว',d:'ได้บอลแล้วเรืองแสง: คู่แข่งรอบตัวแย่งไม่ได้ 3 วิ',k:'arm',f:(F,pl)=>{pl.aura=3}},
 ภูมิ:{ic:'📄',n:'กองงานค้างขวางทาง',d:'กองแฟ้มขวางหน้าคู่แข่ง 3 วิ · ลูกยิงถัดไปโค้ง',k:'sig',sig:'paper'},
 รุ่งรดิศ:{ic:'🥋',n:'ท่าสวนกลับ',d:'ตั้งท่า 4 วิ: ใครแย่งบอลโดนสวนนิ่ง 1 วิ บอลเป็นของเรา',k:'arm',f:(F,pl)=>{pl.ctr=4}},
 วิศเวศ:{ic:'💡',n:'ไอเดียแล่น',d:'ได้บอลแล้วจ่ายทะลุช่องแม่นเป๊ะ · คนรับเร็วขึ้น',k:'arm',f:(F,pl)=>{pl.ppf=2}},
 อิทธิพัทธ์:{ic:'📋',n:'เป็นงานเป็นการ',d:'ลูกยิงถัดไป SHO +25 แม่นเข้ามุม',k:'shot',f:(F,pl)=>{pl.shB={sho:25,acc:1,sv:.1}}},
 ภูดิศ:{ic:'📡',n:'ประสานงาน',d:'เพื่อนทุกคน Ult +20 · ผู้ถือบอลจ่ายแม่น',k:'now',f:(F,pl)=>{F.tm[pl.s].forEach(m=>{if(m!==pl)m.ult=Math.min(100,m.ult+20)});if(F.own&&F.own.s===pl.s)F.own.ppf=1}},
 หฤษฎ์:{ic:'🗯️',n:'โม้',d:'คู่แข่งที่ถือบอลหลงทาง หันกลับ 2 วิ',k:'tgt',f:(F,pl,c)=>{if(fbOk(c))c.hyp=2}},
 กันตพิชญ์:{ic:'🎸',n:'จังหวะเบส',d:'คลื่นเบส 3 จังหวะ ดันคู่แข่งรอบตัว',k:'now',f:(F,pl)=>{pl.bass=3}},
 พชร:{ic:'👤',n:'ล่องหน',d:'ได้บอลแล้วหายตัว เร็ว ×1.5 แย่งไม่ได้ 2.5 วิ',k:'arm',f:(F,pl)=>{pl.inv=2.5;fbSpd(pl,1.5,2.5);pl.ghost=2.5}},
 บูรพา:{ic:'💣',n:'ลูกยิงระเบิด',d:'ลูกยิงถัดไปทำผู้รักษาประตูมึน',k:'sig',sig:'bomb'},
 ภูชิสส์กานต์:{ic:'🙏',n:'พรคุ้มครอง',d:'ผู้รักษาประตูทีมเซฟง่ายขึ้นมาก 8 วิ',k:'now',f:(F,pl)=>{F.bless[pl.s]=8}},
 ปรินทร์:{ic:'⏳',n:'Quick Load',d:'ย้อนเวลา: บอลกลับมาที่เท้า คู่แข่งรอบตัวนิ่ง 0.8 วิ',k:'now',f:(F,pl)=>{const c=F.own;if(c&&c!==pl){F.own=null;c.kcd=.8}const b=F.ball;b.x=pl.x;b.y=pl.y;b.vx=b.vy=0;fbGive(F,pl);F.tm[1-pl.s].forEach(e=>{if(Math.hypot(e.x-pl.x,e.y-pl.y)<110&&fbOk(e))e.frz=.8})}},
 ภาสวุฒิ:{ic:'⚽',n:'เลี้ยงหลบ',d:'ได้บอลแล้วเลี้ยงหลบ เร็ว ×1.7 แย่งไม่ได้ 2 วิ · ยิงแรงขึ้น',k:'arm',f:(F,pl)=>{fbSpd(pl,1.7,2);pl.inv=2;pl.shB={sho:12}}},
 สิริกร:{ic:'💻',n:'ไฟร์วอลล์',d:'กำแพงขวางหน้าประตูเรา 4 วิ',k:'now',f:(F,pl)=>{F.wall[pl.s]=4}},
 ปาลินธน์:{ic:'🎲',n:'เสี่ยงดวง',d:'70% ลูกยิงโค้งเทพ (เซฟยากมาก) · 30% สะดุดบอลหลุด',k:'arm',f:(F,pl)=>{if(Math.random()<.7)pl.shB={curve:1,sho:20,sv:.28};else fbLoose(F,pl,Math.random()*6.28,120)}},
 นันทวัชร์:{ic:'🗣️',n:'ขอพูดคำสุดท้าย',d:'คู่แข่งทั้งทีมหยุดเถียง 1.2 วิ (เรานิ่ง 0.4)',k:'now',f:(F,pl)=>{F.tm[1-pl.s].forEach(e=>{if(fbOk(e))e.frz=1.2});pl.frz=.4}},
 ศตายุ:{ic:'✈️',n:'ไปเชียงใหม่',d:'ได้บอลแล้ววาร์ปไปหน้าประตูคู่แข่ง',k:'arm',f:(F,pl)=>{const gy=fbGoalY(F,pl.s);fbBlink(F,pl,(FB_W/2-pl.x)*.6+(Math.random()-.5)*40,(gy+(gy?-150:150))-pl.y)}},
 บุญกัญจน์:{ic:'🃏',n:'จั่วการ์ด',d:'จั่ว 2 ใบ: ทีมเร็ว / ทีม Ult +15 / คู่แข่งช้า / กำแพงประตู',k:'now',f:(F,pl)=>{rgShuf([0,1,2,3]).slice(0,2).forEach(r=>{if(r===0)F.tm[pl.s].forEach(m=>fbSpd(m,1.3,3));else if(r===1)F.tm[pl.s].forEach(m=>{if(m!==pl)m.ult=Math.min(100,m.ult+15)});else if(r===2)F.tm[1-pl.s].forEach(e=>{if(fbOk(e))e.slow=Math.max(e.slow,3)});else F.wall[pl.s]=3})}},
 ปณิธิ:{ic:'🐀',n:'ขบวนหนูขนบอล',d:'หนูขนบอลมาให้ · แย่งไม่ได้ 3 วิ · คู่แข่งช้า',k:'sig',sig:'rats'},
 ธีระวิศว์:{ic:'🎙️',n:'สะกดจิตกองหลัง',d:'คู่แข่งรอบตัวเดินกลับประตูตัวเอง 2.5 วิ',k:'sig',sig:'hypno'},
 ปัณณธร:{ic:'🐠',n:'นีโม่!',d:'หายตัวไปโผล่ที่บอล แล้วแย่งไม่ได้ 1.5 วิ',k:'now',f:(F,pl)=>{const b=F.ball,c=F.own&&F.own.s!==pl.s?F.own:null;fbBlink(F,pl,b.x-pl.x,b.y-pl.y);if(c)fbSteal(F,pl,c);pl.inv=1.5}},
 นที:{ic:'🤡',n:'จิ้มตูด',d:'วาร์ปไปจิ้มผู้ถือบอล: ขโมย + เขาช้า 2 วิ',k:'tgt',f:(F,pl,c)=>{if(c.inv>0)return;fbBlink(F,pl,c.x-pl.x-10,c.y-pl.y);if(fbOk(c))c.slow=Math.max(c.slow,2);fbSteal(F,pl,c)}},
 ณัฐพล:{ic:'🗨️',n:'เหน่อจนงง',d:'คู่แข่งทั้งทีม (ยกเว้นโกล) งง 1.5 วิ',k:'now',f:(F,pl)=>F.tm[1-pl.s].forEach(e=>{if(fbOk(e)&&e.pos!=='GK')e.hyp=1.5})},
 กิตติธาดา:{ic:'💥',n:'บุกเดี่ยว',d:'ได้บอลแล้วพุ่ง ×1.7 + ลูกยิงแรงสุด แล้วเหนื่อย',k:'arm',f:(F,pl)=>{fbSpd(pl,1.7,2.5);pl.shB={sho:25,sv:.12};pl.tired=3}},
 ดุลยวัต:{ic:'📚',n:'ขยันทั้งคืน',d:'อัลติชาร์จคืน 60% และเร็ว ×1.3 4 วิ',k:'now',f:(F,pl)=>{fbSpd(pl,1.3,4);pl.ultB=60}},
 ศุภกฤต:{ic:'🧊',n:'หัวเย็น',d:'ลูกยิงถัดไปแม่นเป๊ะ เซฟยาก · จ่ายแม่น',k:'shot',f:(F,pl)=>{pl.shB={acc:1,sv:.2,sho:10};pl.ppf=1}},
 สมิทธิ์:{ic:'💘',n:'รักเต็มหัวใจ',d:'วิ่งหาที่ว่างเร็ว ×1.6 · บอลถัดไปที่จ่ายมาหาจะแม่นและเขาได้ยิงโค้ง',k:'now',f:(F,pl)=>{fbSpd(pl,1.6,3);pl.shB={curve:1,sho:10};if(F.own&&F.own.s===pl.s&&F.own!==pl){F.own.ppf=1;fbPass(F,F.own,pl)}}},
 ทศธรรมรังสี:{ic:'🗿',n:'ก๊อปอัลติ',d:'ใช้อัลติล่าสุดของคู่แข่ง · ไม่โดนสถานะใดๆ',k:'sig',sig:'copy'},
 ขจรศักดิ์:{ic:'😪',n:'งีบ',d:'งีบ 1 วิ แล้วตื่นมาเร็ว ×2 3 วิ แย่งไม่ได้',k:'now',f:(F,pl)=>{pl.frz=1;pl.wake=1}},
 รัญชน์:{ic:'📸',n:'Focus Shot',d:'แฟลชใส่ผู้รักษาประตูคู่แข่ง + ลูกยิงถัดไปเซฟยากมาก',k:'shot',f:(F,pl)=>{pl.shB={sv:.3,sho:12};const g=F.tm[1-pl.s].find(q=>q.pos==='GK');if(g&&fbOk(g))g.frz=1}},
 สรวิชญ์:{ic:'🔥',n:'อารมณ์ร้อน',d:'สไลด์แย่งบอลชัวร์จากระยะไกล แล้วเสียหลัก 1 วิ',k:'tgt',f:(F,pl,c)=>{if(c.inv>0)return;fbBlink(F,pl,(c.x-pl.x)*.8,(c.y-pl.y)*.8);fbSteal(F,pl,c);pl.slow=Math.max(pl.slow,1)}},
 ธิติพงศ์:{ic:'🩼',n:'ไม้ค้ำเกี่ยว',d:'เกี่ยวบอลจากคู่แข่งให้ไหลมาหา (ระยะไกล)',k:'tgt',f:(F,pl,c)=>{if(c.inv>0)return;fbLoose(F,c,Math.atan2(pl.y-c.y,pl.x-c.x),Math.min(420,Math.hypot(pl.x-c.x,pl.y-c.y)*2+140))}},
 ภคณจิตต์:{ic:'🌀',n:'Let it Rip!',d:'หมุนเบย์ 3 วิ ชนคู่แข่งกระเด็น พร้อมพุ่ง',k:'now',f:(F,pl)=>{pl.ram=3;fbSpd(pl,1.4,3)}},
 ชัยวัฒน์:{ic:'🩺',n:'สั่งการวอร์ด',d:'รักษาทั้งทีม หายช้า/งง/นิ่ง + Ult +15 + เร็ว',k:'now',f:(F,pl)=>F.tm[pl.s].forEach(m=>{m.slow=m.hyp=0;m.frz=0;fbSpd(m,1.25,2);if(m!==pl)m.ult=Math.min(100,m.ult+15)})},
 อัศวินทมิฬ:{ic:'⛓️',n:'โซ่เงาดึงบอล',d:'โซ่ดึงบอลมาที่เท้าจากทุกที่ + พุ่ง',k:'sig',sig:'chain'},
 ชาวนา:{ic:'🌾',n:'นาข้าวหน้าประตู',d:'นาข้าวหน้าประตูเรา คู่แข่งเดินช้า 6 วิ',k:'sig',sig:'rice'}};
function fbUInfo(pl){const u=FB_ULT[nm1(pl.p.name)];if(u)return [u.ic,u.n,u.d];const k=pl.uk||fbUltKey(pl);return [...FB_UN[k],{wall:'กำแพงหน้าประตู 4 วิ',cannon:'ลูกยิงถัดไปแรงสุด',curve:'ลูกยิงถัดไปโค้งเซฟยาก'}[k]||'']}
function fbUltRun(F,pl,u){if(u.copy){const k=F.lastU[1-pl.s];if(k&&k!=='u:พีรภาพ')return fbUltApply(F,pl,k);return fbUltApply(F,pl,'curve')}
  if(u.k==='tgt'){let c=F.own&&F.own.s!==pl.s?F.own:null;if(!c){c=F.tm[1-pl.s].filter(e=>e.pos!=='GK').sort((a,b)=>Math.hypot(a.x-F.ball.x,a.y-F.ball.y)-Math.hypot(b.x-F.ball.x,b.y-F.ball.y))[0]}if(c)u.f(F,pl,c);return}
  if(u.k==='arm'){if(F.own===pl){u.f(F,pl);return}pl.arm={u,t:5};fbSpd(pl,1.6,2.5);return}
  if(u.k==='shot'){u.f(F,pl);fbSpd(pl,1.4,2);if(F.own===pl&&Math.abs(fbGoalY(F,pl.s)-pl.y)<260)fbShoot(F,pl);return}
  u.f(F,pl)}
function fbStatTick(F,pl,dt){if(pl.wake&&pl.frz<=0){pl.wake=0;fbSpd(pl,2,3);pl.inv=Math.max(pl.inv,3)}if(pl.tired>0){pl.tired-=dt;if(pl.tired<=0)pl.slow=Math.max(pl.slow,1.2)}if(pl.ctr>0)pl.ctr-=dt;
  if(pl.arm){pl.arm.t-=dt;if(F.own===pl){const u=pl.arm.u;pl.arm=null;u.f(F,pl);fbFx(F,pl.x,pl.y-pl.r-10,u.ic)}else if(pl.arm.t<=0)pl.arm=null}
  if(pl.hop>0){pl.hop-=dt;if(pl.hop<=0&&F.own===pl)fbBlink(F,pl,0,fbFwd(F,pl)*60)}
  if(pl.aura>0){pl.aura-=dt;F.tm[1-pl.s].forEach(e=>{if(Math.hypot(e.x-pl.x,e.y-pl.y)<95&&fbOk(e))e.tcd=Math.max(e.tcd,.3)})}
  if(pl.bass>0){const b0=Math.ceil(pl.bass);pl.bass-=dt;if(Math.ceil(pl.bass)<b0||pl.bass<=0){fbKnock(F,pl,95,40);fbFx(F,pl.x,pl.y-pl.r-10,'🎸')}}
  if(pl.ultB>0){pl.ult=Math.min(100,pl.ult+pl.ultB);pl.ultB=0}if(pl.ghost>0)pl.ghost-=dt;
  if(pl.ram>0){pl.ram-=dt;F.tm[1-pl.s].forEach(e=>{if(Math.hypot(e.x-pl.x,e.y-pl.y)<pl.r+e.r+4&&fbOk(e)){const dx=e.x-pl.x,dy=e.y-pl.y,d=Math.hypot(dx,dy)||1;e.x+=dx/d*30;e.y+=dy/d*30;if(F.own===e)fbLoose(F,e,Math.atan2(dy,dx),170)}})}
  if(pl.imm){pl.slow=0;pl.hyp=0;if(pl.frz>0&&!pl.wake)pl.frz=0}}

const FB_POS={GK:{ic:'🧤',n:'ผู้รักษาประตู'},DF:{ic:'🛡️',n:'กองหลัง'},MF:{ic:'🎯',n:'กองกลาง'},ST:{ic:'⚽',n:'กองหน้า'},AL:{ic:'⭐',n:'ออลราวด์'}};
const FB_MELEE=['melee','swipe','whip','aura','orbit','pulse','trail','stand','wth','fist'];
let FB=null,FBS={n:3,pitch:'c',mine:[],cpu:[]};
function fbSt(p){let s=p.s.slice();try{if(typeof BDAY_ON!=='undefined'&&BDAY_ON&&p.name===BDAY.n)s=s.map(v=>v*1.5)}catch(e){}const c=v=>Math.min(99,Math.round(40+v*11.8)),[A,M,Mi,S,W]=s;
  return {PAC:c(Mi),SHO:c(M*.6+W*.4),PAS:c(S*.6+A*.4),DRI:c(W),DEF:c(Mi*.5+A*.5),PHY:c(M),GK:c(A*.5+Mi*.5)}}
function fbOvr(t,pos){const o={ST:t.SHO*.4+t.PAC*.3+t.DRI*.2+t.PHY*.1,MF:t.PAS*.4+t.DRI*.3+t.PAC*.15+t.DEF*.15,GK:t.GK*.8+t.PHY*.1+t.PAS*.1,DF:t.DEF*.45+t.PHY*.3+t.PAC*.15+t.PAS*.1};o.AL=(o.ST+o.MF)/2;return Math.round(o[pos])}
function fbBest(t,n){if(n===1)return'AL';const L=n===3?['GK','MF','ST']:['GK','DF','MF','ST'];const v=q=>fbOvr(t,q)+(q==='GK'?-1:0);return L.reduce((a,b)=>v(b)>v(a)?b:a)}
function fbAuto(ps){if(ps.length===1)return ['AL'];if(ps.length===5){const st=ps.map(fbSt),r=Array(5).fill(''),free=()=>[0,1,2,3,4].filter(i=>!r[i]),pick=(f,pos)=>{const c=free();const i=c.reduce((a,b)=>f(st[b])>f(st[a])?b:a,c[0]);r[i]=pos};pick(t=>t.GK,'GK');pick(t=>t.SHO+t.PAC,'ST');pick(t=>t.DEF+t.PHY,'DF');pick(t=>t.DEF+t.PHY,'DF');pick(()=>0,'MF');return r}const st=ps.map(fbSt),r=['','',''];let g=0;st.forEach((t,i)=>{if(t.GK>st[g].GK)g=i});r[g]='GK';let k=-1;st.forEach((t,i)=>{if(i!==g&&(k<0||t.SHO+t.PAC>st[k].SHO+st[k].PAC))k=i});r[k]='ST';r.forEach((v,i)=>{if(!v)r[i]='MF'});return r}
function fbUltKey(pl){const n=nm1(pl.p.name);if(typeof FB_ULT!=='undefined'&&FB_ULT[n])return FB_ULT[n].sig||'u:'+n;if(n==='ปณิธิ')return'rats';if(n==='ธีระวิศว์')return'hypno';if(n==='บูรพา')return'bomb';if(n==='ภูมิ')return'paper';if(n==='ทศธรรมรังสี')return'copy';if(n==='ชาวนา')return'rice';if(n==='อัศวินทมิฬ')return'chain';if(pl.pos==='GK')return'wall';const k=brKit(pl.p).wp.k;return FB_MELEE.includes(k)?'cannon':'curve'}
const FB_UN={rats:['🐀','ขบวนหนูขนบอล'],hypno:['🎙️','สะกดจิตกองหลัง'],bomb:['💣','ลูกยิงระเบิด'],paper:['📄','กองงานค้างขวางทาง'],copy:['🗿','ก๊อปอัลติ'],rice:['🌾','นาข้าวหน้าประตู'],chain:['⛓️','โซ่เงาดึงบอล'],wall:['🧱','กำแพงหน้าประตู'],cannon:['💥','ลูกยิงปืนใหญ่'],curve:['🌀','ลูกยิงโค้งจรวด']};
/* --- core --- */
function fbNew(A,Bt,n,pitch,sim){const{H,r,gw,len}=FB_DIM[n];
  const mk=(ids,s)=>{const ps=ids.map(i=>RGP[i]),pos=fbAuto(ps);return ps.map((p,j)=>{let img=null;if(!sim){img=new Image();img.src=p.img}const pl={p,s,pos:pos[j],slot:pos.slice(0,j).filter(q=>q===pos[j]).length,st:fbSt(p),sk:fbSkKey(p),skc:3+Math.random()*3,x:0,y:0,r,img,ult:0,kcd:0,tcd:0,inv:0,spd:1,slow:0,frz:0,hyp:0,sup:null,g:0,a:0,sh:0,sv:0,tk:0,us:0};pl.uk=fbUltKey(pl);return pl})};
  const F={n,H,r,gw,pitch,sim,rain:!!FB_PITCH[pitch].rain,half:1,t:0,len,stop:0,phase:'ko',pt:0,sc:[0,0],tm:[mk(A,0),mk(Bt,1)],ball:{x:FB_W/2,y:H/2,vx:0,vy:0,tr:[]},own:null,last:null,lastPass:null,poss:[0,0],tac:['bal','bal'],walls:[],rice:[],wall:[0,0],lastU:[null,null],goals:[],fx:[],banner:null,flash:null,ids:[A,Bt]};
  F.all=F.tm[0].concat(F.tm[1]);F.lastSk=[null,null];F.bless=[0,0];F.all.forEach(q=>{q.imm=nm1(q.p.name)==='ทศธรรมรังสี'});F.bots=n===1?[0,1].map(s=>({bot:1,s,pos:'GK',st:{GK:92},x:FB_W/2,y:0,r:15,frz:0,sv:0,ult:0})):[null,null];F.tr=FB_PITCH[pitch].tr.map(([x,y])=>({x:x*FB_W,y:y*H,r:13}));fbKick(F,0);return F}
const fbUp=(F,s)=>(s===0)!==(F.half===2);
const fbGoalY=(F,s)=>fbUp(F,s)?0:F.H; // goal that side s attacks
const fbOwnY=(F,s)=>fbUp(F,s)?F.H:0;
const fbProgY=(F,s,pr)=>fbUp(F,s)?F.H-pr*F.H:pr*F.H;
function fbKick(F,s){F.bax=null;const b=F.ball;b.x=FB_W/2;b.y=F.H/2;b.vx=b.vy=0;b.sup=null;b.svd=null;F.own=null;F.walls=[];
  F.tm.forEach((T,ts)=>T.forEach(pl=>{const sp=fbSpot(F,pl,.5,true);pl.x=sp.x;pl.y=sp.y;pl.sup=null;pl.hyp=pl.slow=pl.frz=0}));
  F.bots.forEach((g,gs)=>{if(g){g.x=FB_W/2;g.y=fbOwnY(F,gs)+(fbOwnY(F,gs)?-12:12);g.frz=0}});const T=F.tm[s],k=T.find(p=>p.pos==='ST'||p.pos==='AL')||T[0];k.x=FB_W/2;k.y=F.H/2+(fbUp(F,s)?k.r+6:-k.r-6);F.koS=s;F.koK=k;F.koLock=1;F.koHad=0;F.koT=F.t;F.phase='ko';F.pt=.8}
function fbSpot(F,pl,bp,ko){const s=pl.s,n=F.n;let pr={GK:.035,DF:.2,MF:n===5?.42:.33,ST:n===5?.66:.6,AL:.4}[pl.pos],x=.5;if(n===3){if(pl.pos==='MF')x=.35;if(pl.pos==='ST')x=.62}if(n===5){if(pl.pos==='DF')x=pl.slot?.72:.28;if(pl.pos==='MF')x=.42;if(pl.pos==='ST')x=.58}
  if(ko)pr=Math.min(pr,.42);else{const tc=F.tac[s];if(pl.pos!=='GK'){pr+=(bp-.5)*.4+(tc==='att'?.08:tc==='def'?-.1:0);x=x*.6+(F.ball.x/FB_W)*.4}}
  return {x:x*FB_W,y:fbProgY(F,s,Math.max(.03,Math.min(.92,pr)))}}
function fbOffBall(F,pl,bp){const s=pl.s,att=F.own&&F.own.s===s,def=F.own&&F.own.s!==s;pl.seed=pl.seed??Math.random()*6.28;
  if(def&&pl.pos!=='GK'){const tgt=F.mark&&F.mark.get(pl);
    if(tgt){const oy=fbOwnY(F,s),dx=FB_W/2-tgt.x,dy=oy-tgt.y,dl=Math.hypot(dx,dy)||1;return {x:tgt.x+dx/dl*28,y:tgt.y+dy/dl*28}}}
  const sp=fbSpot(F,pl,bp);if(att&&pl.pos!=='GK'){const fw=fbUp(F,s)?-1:1,wob=Math.sin(F.t*.9+pl.seed);sp.y+=fw*(F.H*.1+(pl.pos==='ST'?F.H*.06:0));sp.x+=wob*FB_W*.18;F.tm[s].forEach(m=>{if(m===pl)return;const dx=sp.x-m.x,dy=sp.y-m.y,d=Math.hypot(dx,dy)||1;if(d<85){sp.x+=dx/d*(85-d);sp.y+=dy/d*(85-d)*.6}});if(pl.pos==='ST'&&Math.abs(F.ball.y-fbGoalY(F,s))<F.H*.5)sp.y=fbGoalY(F,s)-fw*(70+30*Math.cos(F.t*.7+pl.seed))}
  else if(!F.own&&pl.pos!=='GK'){sp.x+=Math.sin(F.t*.6+pl.seed)*FB_W*.08}
  sp.x=Math.max(24,Math.min(FB_W-24,sp.x));sp.y=Math.max(20,Math.min(F.H-20,sp.y));return sp}
function fbBP(F,s){return fbUp(F,s)?1-F.ball.y/F.H:F.ball.y/F.H}
function fbGive(F,pl){if(F.own!==pl){F.own=pl;pl.ax=pl.x;pl.ay=pl.y;pl.at=F.t;pl.wv=(Math.random()-.5)*130;if(F.prevOwn!==pl&&F.t-(pl.ugT||-9)>1){pl.ugT=F.t;pl.ult=Math.min(100,pl.ult+(F.n===5?4:6))}F.prevOwn=pl;pl.inv=Math.max(pl.inv,.4);F.ball.svd=null;F.ball.sup=null;if(pl.sup&&pl.sup.t>0)fbSuper(F,pl)}}
function fbShoot(F,pl,sup){const B0=pl.shB;pl.shB=null;const b=F.ball,gy=fbGoalY(F,pl.s),t={...pl.st};if(B0&&B0.sho)t.SHO=Math.min(99,t.SHO+B0.sho);const err=sup||(B0&&B0.acc)?6:(1-t.SHO/99)*70+12;let tx=FB_W/2+(Math.random()-.5)*F.gw*.8+(Math.random()-.5)*err;const d=Math.hypot(tx-b.x,gy-b.y),sp=sup?(sup==='cannon'?720:620):330+t.SHO*2.6;
  b.vx=(tx-b.x)/d*sp;b.vy=(gy-b.y)/d*sp;b.ng=.11;b.sup=sup||null;b.sbon=B0?(B0.sv||0)+(B0.curve?.12:0):0;const cvv=sup==='curve'||(B0&&B0.curve);b.cv=cvv?(Math.random()<.5?-1:1)*260:0;if(cvv)b.vx-=b.cv*.5;F.own=null;pl.kcd=.45;pl.sh++;F.last=pl;F.lastPass=null;b.svd=null;if(!F.sim)snd(sup?'boom':'hit')}
function fbPass(F,pl,to){const b=F.ball,t=pl.st,pf=pl.ppf;pl.ppf=0;const err=pf?0:(1-t.PAS/99)*36,tx=to.x+(Math.random()-.5)*err,ty=to.y+(fbUp(F,pl.s)?-18:18)+(Math.random()-.5)*err,d=Math.hypot(tx-b.x,ty-b.y)||1,sp=230+t.PAS*1.6;
  b.vx=(tx-b.x)/d*sp;b.vy=(ty-b.y)/d*sp;b.ng=.07;b.sup=null;b.cv=0;F.own=null;pl.kcd=.35;F.last=pl;F.lastPass={by:pl,t:F.t}}
function fbSuper(F,pl){const k=pl.sup.k;pl.sup=null;fbShoot(F,pl,k)}
function fbULab(key){if(key.startsWith('u:')){const u=FB_ULT[key.slice(2)];return [u.ic,u.n]}return FB_UN[key]}
function fbUlt(F,pl,key){if(pl.ult<100||pl.frz>0||F.phase!=='play')return false;pl.ult=0;pl.us++;key=key||pl.uk;const s=pl.s;F.lastU[s]=key==='copy'?F.lastU[s]:key;fbUltApply(F,pl,key);if(!F.sim){F.flash={pl,t:F.n===5?.4:.6,lab:fbULab(key)};snd('sparkle')}return true}
function fbUltApply(F,pl,key){const s=pl.s,E=F.tm[1-s],b=F.ball;
  if(key.startsWith('u:')){fbUltRun(F,pl,FB_ULT[key.slice(2)]);return}
  if(key==='copy'){const k=F.lastU[1-s];fbFx(F,pl.x,pl.y-30,'🗿 ก๊อป!');if(k&&k!=='copy')return fbUltApply(F,pl,k);key='curve'}
  if(key==='wall')F.wall[s]=4;
  else if(key==='rats'){fbGive(F,pl);pl.inv=3;pl.spd=1.5;pl.spT=3;E.forEach(e=>e.slow=Math.max(e.slow,2));for(let j=0;j<6;j++)fbFx(F,pl.x+(Math.random()-.5)*60,pl.y+(Math.random()-.5)*60,'🐀')}
  else if(key==='hypno'){E.forEach(e=>{if(Math.hypot(e.x-pl.x,e.y-pl.y)<170&&e.pos!=='GK'){e.hyp=2.5;fbFx(F,e.x,e.y-24,'😵‍💫')}})}
  else if(key==='rice'){const oy=fbOwnY(F,s);F.rice.push({s,x:FB_W/2,y:oy+(oy?-70:70),w:200,h:90,t:6})}
  else if(key==='chain'){fbGive(F,pl);b.x=pl.x;b.y=pl.y;pl.spd=1.6;pl.spT=2;pl.inv=1}
  else if(key==='paper'){E.filter(e=>e.pos!=='GK').forEach(e=>{const dy=fbUp(F,e.s)?-34:34;F.walls.push({x:e.x,y:e.y+dy,w:54,h:16,t:3})});pl.sup={k:'curve',t:5};if(F.own===pl)fbSuper(F,pl)}
  else{pl.sup={k:key,t:5};pl.spd=1.8;pl.spT=2.5;if(F.own===pl)fbSuper(F,pl)}}
function fbFx(F,x,y,t){if(!F.sim)F.fx.push({x,y,t,l:1})}
function fbGoal(F,s){const sc=F.last&&F.last.s===s?F.last:null;F.sc[s]++;F.stop+=4;if(sc)sc.g++;const as=F.lastPass&&F.lastPass.by.s===s&&F.lastPass.by!==sc&&F.t-F.lastPass.t<6?F.lastPass.by:null;if(as)as.a++;
  F.goals.push({s,pl:sc,as,t:F.t,h:F.half,gg:F.gg});F.tm[s].forEach(p=>p.ult=Math.min(100,p.ult+12));F.tm[1-s].forEach(p=>p.ult=Math.min(100,p.ult+18));
  F.phase='goal';F.pt=F.sim?0:1.7;F.gs=s;F.banner={t:'GOAL!',pl:sc,s};if(!F.sim)snd('boom')}
function fbStep(F,dt){if(F.flash){F.flash.t-=dt;if(F.flash.t<=0)F.flash=null;else return}
  F.fx=F.fx.filter(f=>(f.l-=dt*.9)>0);
  if(F.phase==='goal'){F.pt-=dt;if(F.pt<=0){F.banner=null;if(F.gg){F.phase='end';return}fbKick(F,1-F.gs)}return}
  if(F.phase==='ko'){F.pt-=dt;if(F.pt<=0)F.phase='play';return}
  if(F.phase!=='play')return;
  F.t+=dt;const lim=F.len+F.stop;if(F.t>=lim){if(F.gg){F.phase='pen';return}if(F.half===1){F.phase='ht';return}F.phase=F.sc[0]===F.sc[1]?'gg0':'end';return}
  const b=F.ball,H=F.H;
  [0,1].forEach(s=>{if(F.wall[s]>0)F.wall[s]-=dt});F.walls=F.walls.filter(w=>(w.t-=dt)>0);F.rice=F.rice.filter(r=>(r.t-=dt)>0);
  if(F.own)F.poss[F.own.s]+=dt;
  /* ult charge + cpu ults */
  F.all.forEach(pl=>{pl.ult=Math.min(100,pl.ult+3.6*dt*(F.n===5?.65:F.n===3?.9:1));['kcd','tcd','inv','slow','frz','hyp'].forEach(k=>{if(pl[k]>0)pl[k]-=dt});if(pl.spT>0){pl.spT-=dt;if(pl.spT<=0)pl.spd=1}if(pl.sup){pl.sup.t-=dt;if(pl.sup.t<=0)pl.sup=null}});
  F.aiT=(F.aiT||0)-dt;if(F.aiT<=0){F.aiT=.5;F.all.forEach(pl=>{if(((pl.s===1&&!F.h2)||F.sim||F.auto)&&pl.ult>=100&&Math.random()<.55&&fbAiUlt(F,pl))fbUlt(F,pl)})}
  /* football skills */
  if(F.bless[0]>0)F.bless[0]-=dt;if(F.bless[1]>0)F.bless[1]-=dt;F.all.forEach(pl=>fbStatTick(F,pl,dt));
  if(F.rain&&F.own&&F.own.inv<=0&&Math.random()<(1-F.own.st.DRI/99)*.55*dt){const c=F.own,dir=fbUp(F,c.s)?-1:1;F.own=null;c.kcd=.45;F.ball.vx=(Math.random()-.5)*120;F.ball.vy=dir*110;fbFx(F,c.x,c.y-c.r-8,'💦')}
  /* movement */
  const chs=[0,1].map(s=>{let best=null,bd=1e9;F.tm[s].forEach(pl=>{if(pl.pos==='GK'&&F.n>1)return;const d=Math.hypot(pl.x-b.x,pl.y-b.y);if(d<bd){bd=d;best=pl}});return best});
  F.mark=new Map();if(F.own){const ds=1-F.own.s,D=F.tm[ds].filter(m=>m.pos!=='GK'&&m!==chs[ds]),A=F.tm[F.own.s].filter(e=>e.pos!=='GK'&&e!==F.own),pr=[];D.forEach(d=>A.forEach(a=>pr.push([Math.hypot(d.x-a.x,d.y-a.y),d,a])));pr.sort((x,y)=>x[0]-y[0]);const ud=new Set(),ua=new Set();pr.forEach(([_,d,a])=>{if(ud.has(d)||ua.has(a))return;ud.add(d);ua.add(a);F.mark.set(d,a)})}
  F.all.forEach(pl=>{if(pl.frz>0)return;const s=pl.s,bp=fbBP(F,s);let tx,ty;
    if(pl.hyp>0){tx=FB_W/2;ty=fbOwnY(F,s)}
    else if(F.own===pl){const gy=fbGoalY(F,s);tx=Math.max(30,Math.min(FB_W-30,FB_W/2+(pl.x-FB_W/2)*.5+(pl.wv||0)));if(Math.abs(gy-pl.y)<90&&Math.abs(pl.x-FB_W/2)>F.gw*.6)tx=FB_W/2+Math.sign(pl.x-FB_W/2)*F.gw*.4;ty=gy;
      {const fx=tx-pl.x,fy=ty-pl.y,fl=Math.hypot(fx,fy)||1,ux=fx/fl,uy=fy/fl;let blk=null,bd=1e9;F.tm[1-s].forEach(e=>{const rx=e.x-pl.x,ry=e.y-pl.y,fw=rx*ux+ry*uy,pp=Math.abs(rx*uy-ry*ux);if(fw>0&&fw<75&&pp<pl.r+e.r+8&&fw<bd){bd=fw;blk=e}});
       if(blk){if(!(pl.sdT>F.t)){const cross=(blk.x-pl.x)*uy-(blk.y-pl.y)*ux;let sd=cross>0?-1:1;const px=pl.x+uy*sd*40;if(px<pl.r+6||px>FB_W-pl.r-6)sd=-sd;if((pl.x<pl.r+14||pl.x>FB_W-pl.r-14)){const want=pl.x<FB_W/2?1:-1;sd=uy*want>=0?1:-1}pl.sd=sd;pl.sdT=F.t+.6}const gap=pl.r+blk.r+22;tx=blk.x+uy*pl.sd*gap+ux*20;ty=blk.y-ux*pl.sd*gap+uy*20}}
      if(Math.hypot(pl.x-pl.ax,pl.y-pl.ay)>18){pl.ax=pl.x;pl.ay=pl.y;pl.at=F.t}else if(F.t-pl.at>1){pl.at=F.t;const mates=F.tm[s].filter(m=>m!==pl&&m.frz<=0);if(mates.length&&F.n>1)fbPass(F,pl,mates[Math.floor(Math.random()*mates.length)]);else{const b=F.ball,dir=fbUp(F,s)?-1:1;F.own=null;pl.kcd=.25;b.vx=(Math.random()<.5?-1:1)*170;b.vy=dir*90;b.svd=null}}
      pl.dT=(pl.dT||0)-dt;if(pl.dT<=0&&F.own===pl){pl.dT=.22;fbDecide(F,pl)}}
    else if(pl.pos==='GK'&&F.n>1){const oy=fbOwnY(F,s),near=Math.hypot(b.x-FB_W/2,b.y-oy)<90&&!F.own;tx=near?b.x:Math.max(FB_W/2-F.gw/2+10,Math.min(FB_W/2+F.gw/2-10,b.x));ty=near?b.y:oy+(oy?-16:16)}
    else if(pl===chs[s]||(pl.sup&&!F.own)||(pl.arm&&!F.own)){tx=b.x;ty=b.y;if(F.own&&F.own.s!==s&&pl.tcd>0){const oy=fbOwnY(F,s),dx=FB_W/2-F.own.x,dy=oy-F.own.y,dl=Math.hypot(dx,dy)||1;tx=F.own.x+dx/dl*75;ty=F.own.y+dy/dl*75}else if(F.own&&F.own.s!==s){const oy=fbOwnY(F,s),dx=FB_W/2-b.x,dy=oy-b.y,dl=Math.hypot(dx,dy)||1;tx=b.x+dx/dl*pl.r*.9;ty=b.y+dy/dl*pl.r*.9}}
    else{const sp=fbOffBall(F,pl,bp);tx=sp.x;ty=sp.y}
    let dx=tx-pl.x,dy=ty-pl.y;const d=Math.hypot(dx,dy);let v=(60+pl.st.PAC)*pl.spd*(pl.slow>0?.5:1)*(F.own===pl?.82:1);if(F.rice.some(r=>r.s!==s&&Math.abs(pl.x-r.x)<r.w/2&&Math.abs(pl.y-r.y)<r.h/2))v*=.4;
    if(d>2){const m=Math.min(v*dt,d);pl.x+=dx/d*m;pl.y+=dy/d*m}});
  F.bots.forEach(g=>{if(!g)return;if(g.frz>0){g.frz-=dt;return}const oy=fbOwnY(F,g.s),tx=Math.max(FB_W/2-F.gw/2+8,Math.min(FB_W/2+F.gw/2-8,b.x)),d=tx-g.x;g.x+=Math.sign(d)*Math.min(Math.abs(d),110*dt);g.y=oy+(oy?-12:12)});
  if(F.koLock){if(F.own===F.koK)F.koHad=1;if((F.koHad&&F.own!==F.koK)||F.t-F.koT>1.5)F.koLock=0;else F.tm[1-F.koS].forEach(pl=>{const dx=pl.x-FB_W/2,dy=pl.y-H/2,d=Math.hypot(dx,dy)||.01,R=46+pl.r;if(d<R){pl.x=FB_W/2+dx/d*R;pl.y=H/2+dy/d*R}})}
  /* separation + obstacles */
  for(let i=0;i<F.all.length;i++)for(let j=i+1;j<F.all.length;j++){const a=F.all[i],c=F.all[j],dx=c.x-a.x,dy=c.y-a.y,d=Math.hypot(dx,dy)||.01,m=a.r+c.r;if(d<m){const k=(m-d)/2;a.x-=dx/d*k;a.y-=dy/d*k;c.x+=dx/d*k;c.y+=dy/d*k;
      if(F.own&&(F.own===a||F.own===c)&&a.s!==c.s){const car=F.own,tk=car===a?c:a;fbTackle(F,tk,car)}}}
  F.all.forEach(pl=>{F.tr.forEach(t=>{const dx=pl.x-t.x,dy=pl.y-t.y,d=Math.hypot(dx,dy)||.01;if(d<pl.r+t.r){pl.x=t.x+dx/d*(pl.r+t.r);pl.y=t.y+dy/d*(pl.r+t.r)}});F.walls.forEach(w=>fbBoxPush(pl,w,pl.r));pl.x=Math.max(pl.r,Math.min(FB_W-pl.r,pl.x));pl.y=Math.max(pl.r-6,Math.min(H-pl.r+6,pl.y))});
  /* ball */
  if(Math.hypot(b.x-(F.bax??b.x),b.y-(F.bay??b.y))>40||F.bax==null){F.bax=b.x;F.bay=b.y;F.bat=F.t}else if(F.t-F.bat>1.6){F.bat=F.t;const c=F.own;F.own=null;F.all.forEach(q=>{if(Math.hypot(q.x-b.x,q.y-b.y)<60)q.kcd=.5});const dx=FB_W/2-b.x,dy=H/2-b.y,dl=Math.hypot(dx,dy)||1;b.vx=dx/dl*260+(Math.random()-.5)*80;b.vy=dy/dl*260;b.svd=null;b.sup=null;fbFx(F,b.x,b.y-14,'💨')};
  if(F.own){const pl=F.own,dir=fbUp(F,pl.s)?-1:1;b.x=Math.max(6,Math.min(FB_W-6,pl.x));b.y=Math.max(4,Math.min(H-4,pl.y+dir*(pl.r+6)));b.vx=b.vy=0}
  else{if(b.cv){b.vx+=b.cv*dt;b.cv*=Math.pow(.2,dt)}b.x+=b.vx*dt;b.y+=b.vy*dt;const fr=Math.pow(F.rain?.52:.42,dt);b.vx*=fr;b.vy*=fr;
    if(b.x<6){b.x=6;b.vx=Math.abs(b.vx)*.7}if(b.x>FB_W-6){b.x=FB_W-6;b.vx=-Math.abs(b.vx)*.7}
    F.tr.forEach(t=>{const dx=b.x-t.x,dy=b.y-t.y,d=Math.hypot(dx,dy)||.01;if(d<t.r+6){const nx=dx/d,ny=dy/d,dot=b.vx*nx+b.vy*ny;b.x=t.x+nx*(t.r+6);b.y=t.y+ny*(t.r+6);if(dot<0){b.vx-=1.7*dot*nx;b.vy-=1.7*dot*ny}}});
    F.walls.forEach(w=>{if(Math.abs(b.x-w.x)<w.w/2+5&&Math.abs(b.y-w.y)<w.h/2+5){b.vy=-b.vy*.6;b.y=w.y+Math.sign(b.y-w.y||1)*(w.h/2+6);b.sup=null}});
    const inMouth=Math.abs(b.x-FB_W/2)<F.gw/2;
    for(const[ly,sgn]of[[0,1],[H,-1]]){if((sgn>0&&b.y<ly)||(sgn<0&&b.y>ly)){const att=[0,1].find(s=>fbGoalY(F,s)===ly),def=1-att;if(inMouth&&!(F.wall[def]>0)){fbGoal(F,att);return}b.y=ly;b.vy=-b.vy*.6;if(inMouth)fbFx(F,b.x,b.y,'🧱')}}
    /* keeper save */
    if(b.svd==null){const vs=Math.hypot(b.vx,b.vy);[0,1].forEach(def=>{const gk=F.tm[def].find(p=>p.pos==='GK')||F.bots[def];if(!gk||gk.frz>0||b.svd!=null)return;const oy=fbOwnY(F,def),toward=oy?b.vy>0:b.vy<0;if(!toward||vs<120)return;const reach=gk.r+10+gk.st.GK*.16;if(Math.hypot(b.x-gk.x,b.y-gk.y)<reach){b.svd=gk;if(b.sup==='bomb'){gk.frz=2;fbFx(F,gk.x,gk.y-26,'💥 สตั๊น');return}
        const p=.18+gk.st.GK/99*.55-vs/2200-(b.sup?(gk.bot?.22:.35):0)+(gk.bot?.3:0)+(F.bless[def]>0?.2:0)-(b.sbon||0);if(Math.random()<p){gk.sv++;if(!gk.bot)gk.ult=Math.min(100,gk.ult+18);fbFx(F,gk.x,gk.y-26,'🧤');if(vs<420&&!gk.bot){fbGive(F,gk)}else{const away=oy?-1:1;if(gk.bot)F.all.forEach(q=>{if(Math.hypot(q.x-b.x,q.y-b.y)<90)q.kcd=Math.max(q.kcd,.7)});b.vy=away*(gk.bot?400:220+Math.random()*120);b.vx=(Math.random()-.5)*300;b.sup=null;b.cv=0}}}})}
    if(Math.hypot(b.vx,b.vy)<40)b.svd=null;
    if(b.ng>0)b.ng-=dt;let near=null,nd=1e9;if(!(b.ng>0))F.all.forEach(pl=>{if(pl.kcd>0||pl.frz>0)return;const d=Math.hypot(pl.x-b.x,pl.y-b.y);if(d<pl.r+9&&d<nd){nd=d;near=pl}});if(near)fbGive(F,near)}
  if(!F.sim){b.tr.push([b.x,b.y]);if(b.tr.length>8)b.tr.shift()}}
function fbBoxPush(pl,w,r){const dx=pl.x-w.x,dy=pl.y-w.y,ox=w.w/2+r-Math.abs(dx),oy=w.h/2+r-Math.abs(dy);if(ox>0&&oy>0){if(ox<oy)pl.x+=Math.sign(dx||1)*ox;else pl.y+=Math.sign(dy||1)*oy}}
function fbTackle(F,tk,car){if(tk.tcd>0||car.inv>0||tk.frz>0)return;if(car.ctr>0){car.ctr=0;tk.frz=.8;tk.tcd=1.2;fbFx(F,car.x,car.y-car.r-10,'🥋 สวน!');return}const p=.35+(tk.st.DEF-(F.rain?car.st.DRI:Math.max(car.st.DRI,car.st.PHY)))/140;if(Math.random()<p){tk.tk++;tk.ult=Math.min(100,tk.ult+10);F.own=null;fbGive(F,tk);car.kcd=.5;car.tcd=1;if(nm1(car.p.name)==='ปรินทร์'&&car.skc<=0){car.skc=12;F.own=null;tk.kcd=.6;tk.tcd=1;car.kcd=0;fbGive(F,car);fbFx(F,car.x,car.y-car.r-10,'⏳');return}{const dx=car.x-tk.x,dy=car.y-tk.y,dl=Math.hypot(dx,dy)||1;car.x+=dx/dl*18;car.y+=dy/dl*18}fbFx(F,tk.x,tk.y-24,'🦶')}else tk.tcd=1.1}
function fbDecide(F,pl){const s=pl.s,gy=fbGoalY(F,s),d=Math.hypot(FB_W/2-pl.x,gy-pl.y),t=pl.st,E=F.tm[1-s];
  if(pl.sup){fbSuper(F,pl);return}
  if(pl.pos==='GK'&&F.n>1){const m=F.tm[s].filter(q=>q!==pl).sort((a,b)=>Math.abs(gy-a.y)-Math.abs(gy-b.y))[0];if(m){fbPass(F,pl,m);return}}
  if(pl.lng){pl.lng=0;const fw=F.tm[s].filter(m=>m!==pl&&m.pos!=='GK').sort((a,b)=>Math.abs(gy-a.y)-Math.abs(gy-b.y))[0];pl.skc=8;fbFx(F,pl.x,pl.y-pl.r-10,'🎯');if(d<300&&(!fw||Math.abs(gy-fw.y)>Math.abs(gy-pl.y)-40)){const s0=t.SHO;t.SHO=Math.min(99,s0+14);fbShoot(F,pl);t.SHO=s0;return}if(fw){const p0=t.PAS;t.PAS=99;fbPass(F,pl,fw);t.PAS=p0;return}}
  const press=E.some(e=>Math.hypot(e.x-pl.x,e.y-pl.y)<pl.r*2+14);
  const lane=(()=>{const ux=(FB_W/2-pl.x)/(d||1),uy=(gy-pl.y)/(d||1);return E.some(e=>{if(e.pos==='GK')return false;const rx=e.x-pl.x,ry=e.y-pl.y,fw=rx*ux+ry*uy;return fw>0&&fw<50&&Math.abs(rx*uy-ry*ux)<pl.r+e.r})})();
  if(Math.abs(gy-pl.y)<70&&Math.abs(pl.x-FB_W/2)>=F.gw*.9){if(!F.tm[s].some(m=>m!==pl&&m.pos!=='GK'))return;else{const m=F.tm[s].filter(q=>q!==pl&&q.pos!=='GK').sort((a,b)=>Math.abs(a.x-FB_W/2)-Math.abs(b.x-FB_W/2))[0];fbPass(F,pl,m)}return}
  if(!lane&&(d<60||(d<(F.n===1?60+t.SHO*.5:150+t.SHO*.6)&&Math.random()<(pl.pos==='ST'||pl.pos==='AL'?.45:.25)))){fbShoot(F,pl);return}
  const mates=F.tm[s].filter(m=>m!==pl&&m.pos!=='GK'&&m.frz<=0);if(!mates.length){if(press&&!lane&&d<300&&Math.random()<.35)fbShoot(F,pl);return}
  const ahead=mates.filter(m=>Math.abs(gy-m.y)<Math.abs(gy-pl.y)-30&&!E.some(e=>Math.hypot(e.x-m.x,e.y-m.y)<40));
  if(ahead.length&&Math.random()<t.PAS/99*.55){fbPass(F,pl,ahead[0]);return}
  if(press&&Math.random()<(1-t.DRI/120)*.7){const m=ahead[0]||mates[Math.floor(Math.random()*mates.length)];fbPass(F,pl,m)}}
function fbAiUlt(F,pl){const s=pl.s,b=F.ball,k0=pl.uk,u=k0.startsWith('u:')?FB_ULT[k0.slice(2)]:null,k=u?(u.k==='tgt'?'rats':u.k==='arm'?'arm':u.k==='shot'?'curve':['สิริกร','ภูชิสส์กานต์','ฐิรกร','นันทวัชร์','ณัฐพล','ยศกร'].includes(k0.slice(2))?'wall':'now'):k0,late=F.half===2&&F.len+F.stop-F.t<10;if(late)return true;const oppHas=F.own&&F.own.s!==s,oy=fbOwnY(F,s),dOwn=Math.hypot(b.x-FB_W/2,b.y-oy),bp=fbBP(F,s);
  if(k==='wall'||k==='hypno'||k==='rice')return oppHas&&dOwn<200;if(k==='rats'||k==='chain')return oppHas||bp<.45;if(k==='copy')return !!F.lastU[1-s];if(k==='arm')return F.own===pl||(!F.own&&Math.hypot(pl.x-b.x,pl.y-b.y)<160&&bp>.35);if(k==='now')return (F.own&&F.own.s===s&&bp>.45)||(oppHas&&dOwn<220);return (F.own&&F.own.s===s&&bp>.5)||(!F.own&&bp>.55&&Math.hypot(pl.x-b.x,pl.y-b.y)<140)}
/* --- sim (balance testing) --- */
function fbSim(A,Bt,n,pitch){const F=fbNew(A,Bt,n||1,pitch||'c',1);let k=0;while(k<60*400){fbStep(F,1/60);k++;if(F.phase==='ht'){F.half=2;F.t=0;F.stop=0;fbKick(F,1)}else if(F.phase==='gg0'){F.gg=1;F.t=0;F.stop=0;F.len=60;fbKick(F,0)}else if(F.phase==='pen'){const o=[0,1].map(s=>Math.max(...F.tm[s].map(p=>p.st.SHO))-Math.max(...F.tm[1-s].map(p=>p.st.GK))*.3);F.sc[Math.random()<.5+(o[0]-o[1])/200?0:1]+=.5;break}else if(F.phase==='end')break}return F}
/* --- UI --- */
function fbSave(){try{const{q,...o}=FBS;localStorage.setItem('fbLast',JSON.stringify(o))}catch(e){}}
try{const o=JSON.parse(localStorage.getItem('fbLast')||'null');if(o)Object.assign(FBS,o)}catch(e){}
if(![3,5].includes(FBS.n))FBS.n=3;FBS.sort=FBS.sort||'ovr';FBS.pf=FBS.pf||'all';FBS.diff=FBS.diff||'rnd';FBS.q='';
function fbTeams(){try{return JSON.parse(localStorage.getItem('fbTeams')||'{}')}catch(e){return {}}}
function fbOpen(){arena.hidden=false;document.body.style.overflow='hidden';sndInit();fbSetup()}
function fbTOvr(ids,n){if(ids.length<n)return null;const pos=fbAuto(ids.map(i=>RGP[i]));return Math.round(ids.reduce((a,i,j)=>a+fbOvr(fbSt(RGP[i]),pos[j]),0)/n)}
function fbAx(ids){const ps=ids.map(i=>RGP[i]),pos=fbAuto(ps),st=ps.map(fbSt),av=f=>Math.round(st.reduce((a,t)=>a+f(t),0)/st.length);const gi=pos.indexOf('GK'),fd=st.filter((t,j)=>j!==gi);
  return {A:av(t=>(t.SHO+t.PAC)/2),M:av(t=>(t.PAS+t.DRI)/2),D:gi<0?av(t=>t.DEF):Math.round((fd.reduce((a,t)=>a+t.DEF,0)/(fd.length||1))*.6+st[gi].GK*.4)}}
function fbCpuFill(n,mine,keep=[]){const pool=ALLP().map(p=>p.i).filter(i=>!mine.includes(i)&&!keep.includes(i));const need=n-keep.length;if(need<=0)return keep.slice(0,n);const rnd=()=>keep.concat(rgShuf(pool).slice(0,need));if(FBS.diff==='rnd'||mine.length<n)return rnd();
  const tg=fbTOvr(mine,n)+(FBS.diff==='str'?4:0);let best=null,bd=1e9;for(let k=0;k<120;k++){const c=rnd(),d=Math.abs(fbTOvr(c,n)-tg);if(d<bd){bd=d;best=c}}return best}
function fbSmart(n,mine,cpu){const req=FB_REQ[n].slice(),cur=fbAuto(mine.map(i=>RGP[i]));cur.forEach(p=>{const k=req.indexOf(p);if(k>=0)req.splice(k,1)});const pool=ALLP().filter(p=>!mine.includes(p.i)&&!cpu.includes(p.i)),out=mine.slice();
  while(out.length<n){const pos=req.shift()||'ST';let b=null,bv=-1;pool.forEach(p=>{if(out.includes(p.i))return;const v=fbOvr(fbSt(p),pos);if(v>bv){bv=v;b=p}});if(!b)break;out.push(b.i)}return out}
function fbPrev(i){const p=RGP[i],t=fbSt(p),n=FBS.n,bp=fbBest(t,n),S=FBS;const old=document.getElementById('fbPv');if(old)old.remove();
  const bar=(l,v)=>`<div class="fb-bar1"><span>${l}</span><i><b style="width:${v}%;background:${v>=90?'#22c55e':v>=80?'#facc15':'#f87171'}"></b></i><em>${v}</em></div>`;
  const d=document.createElement('div');d.id='fbPv';d.innerHTML=`<div class="fb-pvb"><div class="fb-pvh"><img src="${p.img}" alt=""><span><b>${esc(p.name)}</b><small>${FB_POS[bp].ic} ${FB_POS[bp].n} · OVR <b>${fbOvr(t,bp)}</b></small></span></div>
   ${bar('⚡ PAC',t.PAC)}${bar('🎯 SHO',t.SHO)}${bar('🤝 PAS',t.PAS)}${bar('🌀 DRI',t.DRI)}${bar('🛡️ DEF',t.DEF)}${bar('💪 PHY',t.PHY)}${bar('🧤 GK',t.GK)}
   <p class="fb-pvl">⚡ อัลติ · <b>${fbUInfo({p,pos:bp}).slice(0,2).join(' ')}</b><br><small>${fbUInfo({p,pos:bp})[2]}</small></p>
   <div class="fb-tg"><button data-pv="m">➕ ทีมคุณ</button><button data-pv="c">➕ ทีม CPU</button><button data-pv="x">✕ ปิด</button></div></div>`;
  arBody.appendChild(d);d.onclick=e=>{const b=e.target.closest('[data-pv]');if(e.target===d||b&&b.dataset.pv==='x'){d.remove();return}if(!b)return;const k=b.dataset.pv;
    if(k==='m'){S.cpu=S.cpu.filter(x=>x!==i);if(!S.mine.includes(i)&&S.mine.length<n)S.mine.push(i)}else{S.mine=S.mine.filter(x=>x!==i);if(!S.cpu.includes(i)&&S.cpu.length<n)S.cpu.push(i)}d.remove();fbSetup()}}
function fbSetup(){FB=null;document.getElementById('arTitle').textContent='⚽ Candidate Cup';arRound.textContent='';const S=FBS,n=S.n,pool=ALLP(),keepY=arBody.scrollTop;if(!FB_PITCH[S.pitch])S.pitch='c';
  S.mine=S.mine.filter(i=>pool.some(p=>p.i===i)).slice(0,n);S.cpu=S.cpu.filter(i=>pool.some(p=>p.i===i)&&!S.mine.includes(i)).slice(0,n);fbSave();
  const card=(ids,mine)=>{const ps=ids.map(i=>RGP[i]),pos=fbAuto(ps);return [...Array(n)].map((_,j)=>{const p=ps[j];if(!p)return `<button class="fb-sl e" data-v="${mine?'x':'cx'}${j}">${mine?'+ เลือกผู้เล่น (แตะในรายชื่อด้านล่าง)':'🎲 สุ่มตามระดับ'}</button>`;const t=fbSt(p),ps0=pos[j],bp=fbBest(t,n),loss=fbOvr(t,bp)-fbOvr(t,ps0);
    return `<button class="fb-sl" data-v="${mine?'x':'cx'}${j}" data-lp="${p.i}"><img src="${p.img}" alt=""><span><b>${FB_POS[ps0].ic} ${esc(pkN(p))} <i>${fbOvr(t,ps0)}</i>${loss>=4?` <u>⚠️ −${loss}</u>`:''}</b><small>PAC ${t.PAC} · SHO ${t.SHO} · PAS ${t.PAS} · DRI ${t.DRI} · DEF ${t.DEF} · PHY ${t.PHY}${ps0==='GK'?` · GK ${t.GK}`:''}</small><small class="fb-u">⚡ ${fbUInfo({p,pos:ps0}).slice(0,2).join(' ')}</small></span><em>✕</em></button>`}).join('')};
  const warn=()=>{if(n===1||S.mine.length<n)return '';const ps=S.mine.map(i=>RGP[i]),pos=fbAuto(ps),w=[];const gi=pos.indexOf('GK');if(gi>=0&&(()=>{const t=fbSt(ps[gi]);return fbOvr(t,fbBest(t,n))-fbOvr(t,'GK')>3})())w.push(`🧤 ไม่มีผู้รักษาประตูตัวจริง · ${esc(nm1(ps[gi].name))} ยืนแทน`);ps.forEach((p,j)=>{const t=fbSt(p),l=fbOvr(t,fbBest(t,n))-fbOvr(t,pos[j]);if(l>=4&&pos[j]!=='GK')w.push(`${esc(pkN(p))} เล่นนอกตำแหน่ง (−${l} OVR)`)});return w.length?`<div class="fb-warn">⚠️ ${w.join('<br>⚠️ ')}<br><small>สลับตำแหน่งได้ตอนพักครึ่ง</small></div>`:''};
  const mu=()=>{if(S.mine.length<n||S.cpu.length<n)return '';const a=fbAx(S.mine),b=fbAx(S.cpu),row=(l,x,y)=>`<div class="fb-mu"><b>${x}</b><span><i style="width:${x/(x+y)*100}%"></i></span><em>${l}</em><span class="r"><i style="width:${y/(x+y)*100}%"></i></span><b>${y}</b></div>`;return `<div class="fb-mus">${row('บุก',a.A,b.A)}${row('กลาง',a.M,b.M)}${row('รับ',a.D,b.D)}</div>`};
  const TM=fbTeams(),slot=k=>{const T=TM[k];return `<button data-v="ts${k}" aria-pressed="${S.saveM?'true':'false'}">${S.saveM?'💾 ':'⭐ '}${k}${T?` · ${T.n}v${T.n} ${fbTOvr(T.ids,T.n)??''}`:' · ว่าง'}</button>`};
  const sk=p=>{const t=fbSt(p);if(S.sort==='ovr')return fbOvr(t,fbBest(t,n));return t[S.sort]};
  let list=pool.slice();if(S.pf!=='all'&&n>1)list=list.filter(p=>fbBest(fbSt(p),n)===S.pf);list.sort((a,b)=>sk(b)-sk(a));
  const mo=fbTOvr(S.mine,n),co=fbTOvr(S.cpu,n);
  arBody.innerHTML=`<div class="ar-wrap fb-set"><p class="ar-sub">ฟุตบอลไม่มีดาเมจ · AI เดินเกมให้ · <b>คุณกด ⚡ อัลติเอง</b> · เสมอ = โกลเดนโกล → ยิงจุดโทษ (ยิงเอง) · ดูวิธีเล่นใน 📖 Codex</p>
   <div class="fb-tg">${[3,5].map(k=>`<button data-v="n${k}" aria-pressed="${n===k}">${k}v${k}</button>`).join('')}<button data-v="h2t" aria-pressed="${!!S.h2}">👥 2 คนเครื่องเดียว</button><button data-v="net">🌐 ออนไลน์</button></div><div class="fb-tg">${Object.entries(FB_PITCH).map(([k,P])=>`<button data-v="p${k}" aria-pressed="${S.pitch===k}">${P.n}</button>`).join('')}</div>
   <div class="fb-tg fb-ts">${['A','B','C'].map(slot).join('')}<button data-v="tsave" aria-pressed="${!!S.saveM}">${S.saveM?'ยกเลิก':'💾 บันทึก'}</button></div>
   <p class="cx-h">🟡 ทีมคุณ <small>OVR ${mo??'—'}</small> <button class="fb-mini" data-v="rm">🎲</button><button class="fb-mini" data-v="sm">🪄 เติมอัตโนมัติ</button></p>${card(S.mine,1)}${warn()}
   <p class="cx-h">${S.h2?'🔴 ทีมผู้เล่น 2 (กดอัลติแถบบน)':'🔴 ทีม CPU'} <small>OVR ${co??'—'}</small> <button class="fb-mini" data-v="rc">🎲</button></p><div class="fb-tg">${[['rnd','🎲 สุ่ม'],['eq','⚖️ สูสี'],['str','💪 แกร่งกว่า']].map(([k,l])=>`<button data-v="d${k}" aria-pressed="${S.diff===k}">${l}</button>`).join('')}</div>${card(S.cpu,0)}${mu()}
   <p class="cx-h">👥 เลือกผู้เล่น <small>แตะ = ใส่ทีมคุณ · กดค้าง = ดูการ์ด</small></p>
   <div class="fb-fl"><input id="fbQ" type="search" placeholder="🔍 ค้นหาชื่อ…" value="${esc(S.q||'')}"><select id="fbSort">${[['ovr','OVR'],['PAC','PAC'],['SHO','SHO'],['PAS','PAS'],['DRI','DRI'],['DEF','DEF'],['GK','GK']].map(([k,l])=>`<option value="${k}"${S.sort===k?' selected':''}>เรียง ${l}</option>`).join('')}</select></div>
   ${n>1?`<div class="fb-tg fb-pf">${[['all','ทั้งหมด'],['GK','🧤'],...(n===5?[['DF','🛡️']]:[]),['MF','🎯'],['ST','⚽']].map(([k,l])=>`<button data-v="f${k}" aria-pressed="${S.pf===k}">${l}</button>`).join('')}</div>`:''}
   <div class="fb-grid">${list.map(p=>{const t=fbSt(p),bp=fbBest(t,n),o=fbOvr(t,bp);const on=S.mine.includes(p.i)?' on':S.cpu.includes(p.i)?' cp':'';return `<button class="fb-pk${on}" data-v="a${p.i}" data-lp="${p.i}" data-nm="${esc(p.name)}"><img src="${p.img}" alt="" loading="lazy"><b>${esc(pkN(p))}</b><i>${n>1?FB_POS[bp].ic:''}${S.sort==='ovr'?o:t[S.sort]}</i></button>`}).join('')}</div>
   <div class="fb-bar"><button class="ar-btn" data-v="back">←</button><button class="ar-btn fb-go" data-v="go" ${S.mine.length<n?'disabled':''}>⚽ คิกออฟ ${S.mine.length<n?`(เลือกอีก ${n-S.mine.length})`:''}</button></div></div>`;
  arBody.scrollTop=keepY;
  const q=document.getElementById('fbQ'),flt=()=>{const v=q.value.trim();S.q=v;arBody.querySelectorAll('.fb-pk').forEach(b=>b.hidden=!!v&&!b.dataset.nm.includes(v))};q.oninput=flt;if(S.q)flt();
  document.getElementById('fbSort').onchange=e=>{S.sort=e.target.value;fbSave();fbSetup()};
  let lpT=null,lpDone=false;arBody.onpointerdown=e=>{const el=e.target.closest('[data-lp]');if(!el)return;lpDone=false;clearTimeout(lpT);lpT=setTimeout(()=>{lpDone=true;fbPrev(+el.dataset.lp)},450)};
  arBody.onpointerup=arBody.onpointercancel=arBody.onpointerleave=()=>clearTimeout(lpT);arBody.oncontextmenu=e=>{if(e.target.closest('[data-lp]'))e.preventDefault()};
  arBody.onclick=e=>{if(!arBody.querySelector('.fb-set')){arBody.onclick=arBody.onpointerdown=null;return}if(lpDone){lpDone=false;return}if(e.target.closest('#fbPv'))return;const el=e.target.closest('[data-v]');if(!el)return;const v=el.dataset.v;
    if(v==='back'){arBody.onclick=arBody.onpointerdown=null;menu('');return}
    if(/^n\d$/.test(v)){S.n=+v[1];S.pf='all';return fbSetup()}if(v[0]==='p'&&FB_PITCH[v.slice(1)]){S.pitch=v.slice(1);return fbSetup()}
    if(v[0]==='d'&&['rnd','eq','str'].includes(v.slice(1))){S.diff=v.slice(1);return fbSetup()}if(v[0]==='f'&&FB_POS[v.slice(1)]||v==='fall'){S.pf=v.slice(1);return fbSetup()}
    if(v==='tsave'){S.saveM=!S.saveM;return fbSetup()}if(v==='h2t'){S.h2=!S.h2;fbSave();return fbSetup()}if(v==='net'){arBody.onclick=arBody.onpointerdown=null;return netOpen('fb')}
    if(v.startsWith('ts')){const k=v.slice(2),TM=fbTeams();if(S.saveM){if(S.mine.length===n){TM[k]={n,ids:S.mine.slice()};try{localStorage.setItem('fbTeams',JSON.stringify(TM))}catch(e){}}S.saveM=false}else if(TM[k]){S.n=TM[k].n;S.mine=TM[k].ids.slice();S.cpu=S.cpu.filter(i=>!S.mine.includes(i))}else if(S.mine.length===n){TM[k]={n,ids:S.mine.slice()};try{localStorage.setItem('fbTeams',JSON.stringify(TM))}catch(e){}}return fbSetup()}
    if(v==='rm'){S.mine=rgShuf(pool.map(p=>p.i).filter(i=>!S.cpu.includes(i))).slice(0,n);return fbSetup()}
    if(v==='sm'){S.mine=fbSmart(n,S.mine,S.cpu);return fbSetup()}
    if(v==='rc'){S.cpu=fbCpuFill(n,S.mine);return fbSetup()}
    if(v.startsWith('cx')){S.cpu.splice(+v.slice(2),1);return fbSetup()}if(v[0]==='x'){S.mine.splice(+v.slice(1),1);return fbSetup()}
    if(v[0]==='a'){const i=+v.slice(1);if(S.mine.includes(i))S.mine=S.mine.filter(x=>x!==i);else if(S.mine.length<n){S.mine.push(i);S.cpu=S.cpu.filter(x=>x!==i)}return fbSetup()}
    if(v==='go'){if(S.mine.length<n)return;if(S.cpu.length<n)S.cpu=fbCpuFill(n,S.mine,S.cpu);fbSave();arBody.onclick=arBody.onpointerdown=null;fbStart(S.mine.slice(),S.cpu.slice(),{h2:!!S.h2})}}}
function fbRec(){try{return JSON.parse(localStorage.getItem('fbRec')||'{}')}catch(e){return {}}}
function fbRecord(F,w){if(F.sim||F.recd)return;F.recd=1;const R=fbRec();R.m=(R.m||0)+1;const k=w===0?'w':w===1?'l':'d';R[k]=(R[k]||0)+1;R.gf=(R.gf||0)+F.sc[0];R.ga=(R.ga||0)+F.sc[1];if(F.sc[1]===0)R.cs=(R.cs||0)+1;if(F.pens){R.pn=(R.pn||0)+1;if(w===0)R.pw=(R.pw||0)+1}
  R.use=R.use||{};F.tm[0].forEach(p=>R.use[p.p.name]=(R.use[p.p.name]||0)+1);R.n=R.n||{};R.n[F.n]=(R.n[F.n]||0)+1;try{localStorage.setItem('fbRec',JSON.stringify(R))}catch(e){}
  try{if(F.tm[0].some(p=>p.g>=3))achHit('fbHat');if(w===0&&F.sc[1]===0)achHit('fbCS')}catch(e){}}
function fbCodexHTML(sec){const R=fbRec(),pool=ALLP(),top=(f,lab)=>pool.map(p=>[p,f(fbSt(p))]).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([p,v],j)=>`<button class="ar-btn cx-tp" data-v="c:${p.i}"><span>${j+1}. <img src="${p.img}" alt=""> ${esc(pkN(p))}</span><b>${v}</b></button>`).join('');
  const fav=Object.entries(R.use||{}).sort((a,b)=>b[1]-a[1])[0];const SIG=[['ปณิธิ','rats'],['ธีระวิศว์','hypno'],['บูรพา','bomb'],['ภูมิ','paper'],['ทศธรรมรังสี','copy'],['ชาวนา พชร','rice'],['อัศวินทมิฬ พชร','chain']];
  return `${sec('⚽ Candidate Cup · วิธีเล่น')}<div class="tr-path"><div>🏟️ <b>3v3 · 5v5</b> · 2 ครึ่ง (5v5 ครึ่งละ 1:30) + ทดเวลา · ไม่มีดาเมจ</div><div>🤖 AI เดินเกม · <b>คุณกด ⚡ อัลติเอง</b> · เต็มแล้วเก็บไว้ได้ · ชาร์จจากเวลา จับบอล แย่งบอล เซฟ ประตู · โดนยิงได้ชาร์จเพิ่ม</div><div>🟨 พักครึ่ง: ดูสถิติ · คุยทีม ⚔️/⚖️/🛡️ · สลับตำแหน่ง · ครึ่งหลังเปลี่ยนแดน</div><div>🥅 เสมอ → โกลเดนโกล 1 นาที → ยิงจุดโทษ: แตะช่องยิง แล้วแตะหยุดแถบพลัง (🟩 ดี · 🟨 อ่อน · 🟥 ข้าม) · ตอนรับ แตะช่องให้ผู้รักษาประตูพุ่ง · ⚡ ยิงอัลติได้คนละครั้ง</div><div>🌧️ สนามฝน: บอลไหลไกล · DRI ต่ำบอลหลุดเท้าง่าย</div></div>
   ${sec('📐 ค่าพลังฟุตบอล','40 + ค่าการ์ด × 11.8')}<div class="tr-path"><div>⚡ PAC = Military · 🎯 SHO = Muscle 60% + Workskill 40%</div><div>🤝 PAS = Social 60% + Academic 40% · 🌀 DRI = Workskill</div><div>🛡️ DEF = Military 50% + Academic 50% · 💪 PHY = Muscle · 🧤 GK = Academic 50% + Military 50%</div><div>ตำแหน่งจัดให้อัตโนมัติตามค่าที่เด่น · OVR คิดตามตำแหน่ง</div></div>
   ${sec('⚡ อัลติของทุกคน','ไม่ซ้ำกัน · คุณกดเอง')}<div class="tr-path">${pool.map(p=>{const k=fbUInfo({p,pos:'MF'});return `<div>${k[0]} <b>${esc(pkN(p))} · ${k[1]}</b><br><small>${k[2]}</small></div>`}).join('')}</div>
   ${sec('🏆 ท็อป 5')}<p class="cx-h"><small>🧤 ผู้รักษาประตู</small></p>${top(t=>fbOvr(t,'GK'))}<p class="cx-h"><small>⚽ กองหน้า</small></p>${top(t=>fbOvr(t,'ST'))}<p class="cx-h"><small>🎯 กองกลาง</small></p>${top(t=>fbOvr(t,'MF'))}<p class="cx-h"><small>⚡ เร็วที่สุด</small></p>${top(t=>t.PAC)}<p class="cx-h"><small>🤝 จ่ายบอลดีสุด</small></p>${top(t=>t.PAS)}
   ${sec('📊 สถิติของคุณ')}<div class="cx-st"><span>🎮 <b>${R.m||0}</b><small>แมตช์</small></span><span>🏆 <b>${R.w||0}</b><small>ชนะ</small></span><span>🤝 <b>${R.d||0}</b><small>เสมอ</small></span><span>😵 <b>${R.l||0}</b><small>แพ้</small></span></div><div class="cx-st"><span>⚽ <b>${R.gf||0}</b><small>ยิง</small></span><span>🥅 <b>${R.ga||0}</b><small>เสีย</small></span><span>🧤 <b>${R.cs||0}</b><small>คลีนชีต</small></span><span>🎯 <b>${R.pw||0}/${R.pn||0}</b><small>ดวลจุดโทษ</small></span></div>${fav?`<p class="ar-sub">⭐ ใช้บ่อยสุด: <b>${esc(nm1(fav[0]))}</b> (${fav[1]} แมตช์)</p>`:''}
   <button class="ar-btn fb-go" data-v="fbgo">⚽ ไปเล่น Candidate Cup</button>`}
function fbCardHTML(p,sec){const t=fbSt(p),b3=fbBest(t,3),uk=0;return `${sec('⚽ ฟุตบอล')}<div class="tr-path"><div>${FB_POS[b3].ic} ${FB_POS[b3].n} · OVR <b>${fbOvr(t,b3)}</b> · PAC ${t.PAC} · SHO ${t.SHO} · PAS ${t.PAS} · DRI ${t.DRI} · DEF ${t.DEF} · PHY ${t.PHY} · GK ${t.GK}</div><div>⚡ ${fbUInfo({p,pos:b3}).join(' · ')}</div></div>`}
function fbStart(A,Bt,o){o=o||{};if(o.net)BR=null;const F=FB=o.rng?brWith(o.rng,()=>fbNew(A,Bt,o.n,o.pitch,0)):fbNew(A,Bt,FBS.n,FBS.pitch,0);F.net=o.net||null;F.h2=!!(o.h2||o.net);F.rng=o.rng||null;F.me=o.side||0;F.step=0;F.acc=0;F.inp=[];arRound.textContent=`⚽ ${F.n}v${F.n}`;arBody.scrollTop=0;
  arBody.innerHTML=`<div class="fb-wrap"><div class="fb-hd"><span class="fb-sc" id="fbSc"></span><span class="fb-tm" id="fbTm"></span></div><div class="fb-op" id="fbOp"></div>${o.h2&&!o.net?`<div class="fb-ub fb-ub2 n${F.n}" id="fbUb2"></div>`:''}${o.net?`<p class="fb-me">คุณคือ ${F.me?'🔴 ทีมแดง':'🟡 ทีมเหลือง'} <span id="fbWait"></span></p>`:''}<div class="fb-cv"><canvas id="fbCv"></canvas><div id="fbOv" hidden></div></div><div class="fb-ub n${F.n}" id="fbUb"></div><div class="fb-ctl"><button class="ar-btn" data-v="pause">⏸️</button><button class="ar-btn" data-v="quit">✕ ออก</button></div></div>`;
  const cv=document.getElementById('fbCv'),dpr=Math.min(2,window.devicePixelRatio||1),TH=F.H+FB_M*2;cv.width=FB_W*dpr;cv.height=TH*dpr;cv.style.aspectRatio=`${FB_W}/${TH}`;F.cx=cv.getContext('2d');F.dpr=dpr;
  document.getElementById('fbOp').innerHTML=F.tm[1-F.me].map((pl,j)=>`<span><img src="${pl.p.img}" alt=""><i><b id="fbO${j}"></b></i></span>`).join('');
  const ubH=s=>F.tm[s].map((pl,j)=>`<button class="fb-ul" data-u="${j}" data-s="${s}"><span class="fb-ring" id="fbR${s!==F.me?'b':''}${j}"><img src="${pl.p.img}" alt=""></span><span class="fb-ut"><b>${F.n===5?'':FB_POS[pl.pos].ic+' '}${esc(nm1(pl.p.name))}</b><small>${fbUInfo(pl).slice(0,2).join(' ')}</small></span></button>`).join('');document.getElementById('fbUb').innerHTML=ubH(F.me);if(o.h2&&!o.net)document.getElementById('fbUb2').innerHTML=ubH(1);
  arBody.querySelector('.fb-wrap').onclick=e=>{const u=e.target.closest('[data-u]');if(u&&FB===F){const sd=+(u.dataset.s||0),pl=F.tm[sd][+u.dataset.u];if(F.net){netFbUlt(F,+u.dataset.u);return}if(fbUlt(F,pl))pl.hl=1;return}const el=e.target.closest('[data-v]');if(!el)return;const v=el.dataset.v;
    if(F.net&&typeof netFbBtn==='function'&&netFbBtn(F,v,el))return;if(v==='pause'){F.paused=!F.paused;el.textContent=F.paused?'▶️':'⏸️'}else if(v==='quit'){FB=null;fbSetup()}else if(v==='ht2'){F.half=2;F.t=0;F.stop=0;fbKick(F,1);fbOvHide()}else if(v.startsWith('tac')){F.tac[F.me||0]=v.slice(3);fbHalfTime(F)}else if(v.startsWith('sw')){fbSwapTap(F,+v.slice(2))}else if(v==='again'){fbStart(F.ids[0],F.ids[1],{h2:F.h2})}else if(v==='swap'){FBS.mine=F.ids[1].slice();FBS.cpu=F.ids[0].slice();fbSave();fbStart(F.ids[1],F.ids[0])}else if(v==='setup'){fbSetup()}else if(v==='menu'){FB=null;menu('')}};
  cv.onclick=e=>{if(F.phase==='pens')fbPenTap(F,e,cv)};
  let last=performance.now();const loop=now=>{if(FB!==F||arena.hidden)return;let dt=Math.min(.05,(now-last)/1000);last=now;if(F.net){netFbLoop(F,dt)}else{if(!F.paused&&!F.ov){const ph0=F.phase;fbStep(F,dt);if(F.phase!==ph0)fbPhase(F)}if(F.phase==='pens')fbPenStep(F,dt)}fbDraw(F);fbHud(F);requestAnimationFrame(loop)};requestAnimationFrame(loop)}
function fbOvHide(){const o=document.getElementById('fbOv');if(o){o.hidden=true;o.innerHTML=''}if(FB)FB.ov=0}
function fbOvShow(h){const o=document.getElementById('fbOv');o.innerHTML=h;o.hidden=false;FB.ov=1}
function fbPhase(F){if(F.net&&typeof netFbPhase==='function'&&netFbPhase(F))return;if(F.phase==='ht'){fbHalfTime(F)}else if(F.phase==='gg0'){F.gg=1;F.t=0;F.stop=0;F.len=60;fbOvShow(`<div class="fb-ovb"><h3>⏱️ หมดเวลา · เสมอ ${F.sc[0]}–${F.sc[1]}</h3><p>⚡ โกลเดนโกล 1 นาที · ใครยิงก่อนชนะ</p><button class="ar-btn" data-v="ggo">▶️ ลุย</button></div>`);document.getElementById('fbOv').querySelector('[data-v=ggo]').onclick=()=>{fbKick(F,0);fbOvHide()}}else if(F.phase==='pen'){fbPenStart(F)}else if(F.phase==='end')fbEnd(F)}
function fbStats(F){const P=[0,1].map(s=>F.poss[s]),tot=P[0]+P[1]||1,sh=[0,1].map(s=>F.tm[s].reduce((a,p)=>a+p.sh,0)),us=[0,1].map(s=>F.tm[s].reduce((a,p)=>a+p.us,0));
  const mvp=F.all.slice().sort((a,b)=>(b.g*3+b.a*2+b.sv*1.5+b.tk*.5)-(a.g*3+a.a*2+a.sv*1.5+a.tk*.5))[0];
  const row=(l,a,b)=>`<div class="fb-sr"><b>${a}</b><span>${l}</span><b>${b}</b></div>`;
  return `${row('ครองบอล',Math.round(P[0]/tot*100)+'%',Math.round(P[1]/tot*100)+'%')}${row('ยิง',sh[0],sh[1])}${row('⚡ อัลติ',us[0],us[1])}<div class="fb-mvp"><img src="${mvp.p.img}" alt=""><span><b>⭐ MVP · ${esc(nm1(mvp.p.name))}</b><small>⚽ ${mvp.g} · 🅰️ ${mvp.a} · 🧤 ${mvp.sv} · 🦶 ${mvp.tk}</small></span></div>`}
function fbHalfTime(F){F.swp=F.swp??null;const me=F.me||0,T=F.tm[me];fbOvShow(`<div class="fb-ovb"><h3>🟨 พักครึ่ง · ${F.sc[0]} – ${F.sc[1]}</h3>${fbStats(F)}<p class="cx-h">🗣️ คุยทีม</p><div class="fb-tg">${[['att','⚔️ บุก'],['bal','⚖️ สมดุล'],['def','🛡️ ตั้งรับ']].map(([k,l])=>`<button data-v="tac${k}" aria-pressed="${F.tac[me]===k}">${l}</button>`).join('')}</div>${F.n>1?`<p class="cx-h">🔁 สลับตำแหน่ง <small>แตะ 2 คน</small></p><div class="fb-tg">${T.map((pl,j)=>`<button data-v="sw${j}" aria-pressed="${F.swp===j}">${FB_POS[pl.pos].ic} ${esc(nm1(pl.p.name))} ${fbOvr(pl.st,pl.pos)}</button>`).join('')}</div>`:''}<button class="ar-btn fb-go" data-v="ht2">${F.net?(F.htReady?'⏳ รอเพื่อน…':'✅ พร้อมครึ่งหลัง'):'▶️ ครึ่งหลัง'}</button></div>`)}
function fbSwapTap(F,j){if(F.swp==null){F.swp=j}else{if(F.swp!==j){const T=F.tm[F.me||0],a=T[F.swp],b=T[j],t=a.pos;a.pos=b.pos;b.pos=t;[a,b].forEach(p=>p.uk=fbUltKey(p));fbUbLabels(F)}F.swp=null}fbHalfTime(F)}
function fbUbLabels(F){F.tm[F.me||0].forEach((pl,j)=>{const b=document.querySelector(`#fbUb [data-u="${j}"] .fb-ut`);if(b)b.innerHTML=`<b>${FB_POS[pl.pos].ic} ${esc(nm1(pl.p.name))}</b><small>${fbUInfo(pl).slice(0,2).join(' ')}</small>`})}
function fbEnd(F){if(F.phase==='done')return;F.phase='done';const ps=F.pens?` (จุดโทษ ${F.pens.sc[0]}–${F.pens.sc[1]})`:'';let w=F.pens?(F.pens.sc[0]>F.pens.sc[1]?0:1):F.sc[0]>F.sc[1]?0:F.sc[1]>F.sc[0]?1:-1;if(F.me&&w>=0)w=1-w;if(w===0)snd('win');
  const gl=F.goals.map(g=>`<div class="fb-gl ${g.s?'r':'y'}">⚽ ${g.pl?esc(nm1(g.pl.p.name)):'ทำเข้าประตูตัวเอง'}${g.as?` <small>🅰️ ${esc(nm1(g.as.p.name))}</small>`:''} <small>${g.gg?'โกลเดนโกล':g.h===1?'ครึ่งแรก':'ครึ่งหลัง'}</small></div>`).join('');
  fbOvShow(`<div class="fb-ovb"><h3>${F.h2&&!F.net?(w===0?'🏆 🟡 ทีมเหลืองชนะ!':w===1?'🏆 🔴 ทีมแดงชนะ!':'🤝 เสมอ'):w===0?'🏆 ชนะ!':w===1?'😵 แพ้':'🤝 เสมอ'} · ${F.sc[0]} – ${F.sc[1]}${ps}</h3>${gl||'<p class="ar-sub">ไม่มีประตู</p>'}${fbStats(F)}<div class="fb-tg"><button data-v="again">🔁 อีกครั้ง</button><button data-v="swap">🔄 สลับทีม</button><button data-v="setup">⚙️ เปลี่ยนทีม</button><button data-v="menu">🏠 เมนู</button></div></div>`);if(F.net){netAfter();return}if(!F.h2)fbRecord(F,w)}
function fbHud(F){const sc=document.getElementById('fbSc'),tm=document.getElementById('fbTm');if(!sc)return;const s=`🟡 ${F.sc[0]} – ${F.sc[1]} 🔴`;if(sc.textContent!==s)sc.textContent=s;
  const rem=Math.max(0,F.len-F.t),ex=F.t>F.len?`+${Math.ceil(F.t-F.len)}`:'',lb=F.pens?'🥅 ยิงจุดโทษ':F.gg?'⚡ โกลเดนโกล':F.half===1?'ครึ่งแรก':'ครึ่งหลัง',ts=F.pens?lb:`${lb} ${Math.floor(rem/60)}:${String(Math.floor(rem%60)).padStart(2,'0')}${ex?' '+ex:''}`;if(tm.textContent!==ts)tm.textContent=ts;
  [[F.me||0,''],...(F.h2&&!F.net?[[1,'b']]:[])].forEach(([sd,px])=>F.tm[sd].forEach((pl,j)=>{const r=document.getElementById('fbR'+px+j);if(!r)return;const k=Math.floor(pl.ult);if(r.dataset.k!==String(k)){r.dataset.k=k;r.style.setProperty('--p',k)}const btn=r.parentElement;btn.classList.toggle('rdy',pl.ult>=100);btn.classList.toggle('lk',pl.frz>0);btn.classList.toggle('hb',F.own===pl)}));
  F.tm[1-(F.me||0)].forEach((pl,j)=>{const o=document.getElementById('fbO'+j);if(o)o.style.width=Math.floor(pl.ult)+'%'})}
function fbDraw(F){const x=F.cx,H=F.H,M=FB_M;x.setTransform(F.dpr,0,0,F.dpr,0,0);x.clearRect(0,0,FB_W,H+M*2);if(F.phase==='pens'||F.pens&&F.phase!=='done'){fbPenDraw(F);return}
  x.save();x.translate(0,M);for(let i=0;i<10;i++){x.fillStyle=i%2?'#2f8f46':'#36a052';x.fillRect(0,i*H/10,FB_W,H/10+1)}
  x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=2;x.strokeRect(2,1,FB_W-4,H-2);x.beginPath();x.moveTo(0,H/2);x.lineTo(FB_W,H/2);x.stroke();x.beginPath();x.arc(FB_W/2,H/2,46,0,6.28);x.stroke();
  [0,H].forEach(gy=>{const d=gy?-1:1,g0=FB_W/2-F.gw/2;x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=2;x.strokeRect(g0-30,gy,F.gw+60,d*70);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(g0,gy,F.gw,-d*M);x.save();x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=1;for(let i=0;i<=F.gw;i+=10){x.beginPath();x.moveTo(g0+i,gy);x.lineTo(g0+i,gy-d*M);x.stroke()}x.restore();x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.moveTo(g0,gy);x.lineTo(g0,gy-d*M);x.lineTo(g0+F.gw,gy-d*M);x.lineTo(g0+F.gw,gy);x.stroke()});
  [0,1].forEach(s=>{if(F.wall[s]>0){const oy=fbOwnY(F,s);x.fillStyle='rgba(148,163,184,.9)';x.fillRect(FB_W/2-F.gw/2,oy+(oy?-10:0),F.gw,10);x.font='14px sans-serif';x.textAlign='center';x.fillText('🧱🧱🧱',FB_W/2,oy+(oy?-14:24))}});
  F.rice.forEach(r=>{x.fillStyle=r.s?'rgba(127,29,29,.3)':'rgba(190,242,100,.3)';x.fillRect(r.x-r.w/2,r.y-r.h/2,r.w,r.h);x.font='14px sans-serif';x.textAlign='center';x.textBaseline='middle';for(let i=0;i<5;i++)for(let j=0;j<2;j++)x.fillText('🌾',r.x-r.w/2+20+i*40,r.y-r.h/4+j*r.h/2)});
  F.walls.forEach(w=>{x.fillStyle='#f5f0e1';x.fillRect(w.x-w.w/2,w.y-w.h/2,w.w,w.h);x.font='12px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('📄📄📄',w.x,w.y)});
  F.tr.forEach(t=>{x.font='26px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🌳',t.x,t.y)});
  F.bots.forEach(g=>{if(!g)return;x.save();x.fillStyle=g.s?'#7f1d1d':'#854d0e';x.strokeStyle=g.s?'#ef4444':'#facc15';x.lineWidth=2;x.beginPath();x.arc(g.x,g.y,g.r,0,6.28);x.fill();x.stroke();x.font='13px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(g.frz>0?'💫':'🧤',g.x,g.y);x.restore()});
  F.all.forEach(pl=>{const R=pl.r;x.save();if(pl.hl){pl.hl=0;pl.hlT=1}if(pl.hlT>0){pl.hlT-=1/60;x.fillStyle=`rgba(250,204,21,${pl.hlT*.5})`;x.beginPath();x.arc(pl.x,pl.y,R+14,0,6.28);x.fill()}
    x.beginPath();x.arc(pl.x,pl.y,R,0,6.28);x.save();x.clip();if(pl.img&&pl.img.complete&&pl.img.naturalWidth){const iw=pl.img.naturalWidth,ih=pl.img.naturalHeight,sz=Math.min(iw,ih*0.8);x.drawImage(pl.img,(iw-sz)/2,ih*.06,sz,sz,pl.x-R,pl.y-R,R*2,R*2)}else{x.fillStyle='#555';x.fill()}x.restore();
    x.lineWidth=F.n===5?3:F.n>1?3.5:4.5;x.strokeStyle=pl.s?'#ef4444':'#facc15';if(pl.frz>0)x.strokeStyle='#93c5fd';x.stroke();if(pl.inv>0&&F.own===pl){x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=2;x.beginPath();x.arc(pl.x,pl.y,R+4,0,6.28);x.stroke()}
    x.font=`bold ${F.n===5?9:F.n>1?10:11}px sans-serif`;x.textAlign='center';x.textBaseline='top';x.lineWidth=3;x.strokeStyle='rgba(0,0,0,.65)';const lb=nm1(pl.p.name);x.strokeText(lb,pl.x,pl.y+R+2);x.fillStyle='#fff';x.fillText(lb,pl.x,pl.y+R+2);
    x.font='11px sans-serif';x.textBaseline='middle';x.fillText(FB_POS[pl.pos].ic,pl.x+R*.8,pl.y-R*.8);if(pl.hyp>0)x.fillText('😵‍💫',pl.x-R*.8,pl.y-R*.8);if(pl.slow>0)x.fillText('🐢',pl.x-R*.8,pl.y+R*.6);if(pl.sup)x.fillText('⚡',pl.x-R*.8,pl.y-R*.8);x.restore()});
  if(F.rain){x.strokeStyle='rgba(219,234,254,.35)';x.lineWidth=1;const o=(performance.now()/6)%40;for(let i=0;i<40;i++){const rx=(i*53)%FB_W,ry=((i*97)+o*8)%H;x.beginPath();x.moveTo(rx,ry);x.lineTo(rx-4,ry+12);x.stroke()}}
  const b=F.ball;b.tr.forEach((p,i)=>{x.fillStyle=`rgba(255,255,255,${i/b.tr.length*.35})`;x.beginPath();x.arc(p[0],p[1],5,0,6.28);x.fill()});x.font='16px sans-serif';x.textAlign='center';x.textBaseline='middle';if(b.sup){x.fillStyle='rgba(250,204,21,.5)';x.beginPath();x.arc(b.x,b.y,12,0,6.28);x.fill()}x.fillText('⚽',b.x,b.y);
  F.fx.forEach(f=>{x.globalAlpha=Math.min(1,f.l*1.5);x.font='15px sans-serif';x.fillText(f.t,f.x,f.y-(1-f.l)*20);x.globalAlpha=1});x.restore();
  const ban=(t,sub,col,pl)=>{x.save();x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,(H+M*2)/2-50,FB_W,100);if(pl&&pl.img&&pl.img.complete){x.save();x.beginPath();x.arc(60,(H+M*2)/2,38,0,6.28);x.clip();const iw=pl.img.naturalWidth,ih=pl.img.naturalHeight,sz=Math.min(iw,ih*.8);x.drawImage(pl.img,(iw-sz)/2,ih*.06,sz,sz,22,(H+M*2)/2-38,76,76);x.restore();x.strokeStyle=col;x.lineWidth=4;x.beginPath();x.arc(60,(H+M*2)/2,38,0,6.28);x.stroke()}x.fillStyle=col;x.font='bold 34px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,pl?210:FB_W/2,(H+M*2)/2-10);x.font='bold 14px sans-serif';x.fillStyle='#fff';x.fillText(sub,pl?210:FB_W/2,(H+M*2)/2+24);x.restore()};
  if(F.banner)ban('GOAL!',F.banner.pl?nm1(F.banner.pl.p.name):'',F.banner.s?'#f87171':'#facc15',F.banner.pl);
  else if(F.flash){const U=F.flash.lab;ban(U[0]+' ⚡',`${nm1(F.flash.pl.p.name)} · ${U[1]}`,F.flash.pl.s?'#f87171':'#facc15',F.flash.pl)}
  else if(F.phase==='ko'&&F.t<.01&&F.half===1)ban('KICK OFF','','#fff')}
/* --- penalties (manual) --- */
function fbPenStart(F){const ord=[0,1].map(s=>F.tm[s].slice().sort((a,b)=>b.st.SHO-a.st.SHO));F.pens={ord,k:[0,0],res:[[],[]],sc:[0,0],turn:0,stage:'aim',t:5,bar:0,bd:1,used:new Set(),ult:false,cell:null,dive:null,anim:0,msg:null};F.phase='pens';fbPenUi(F)}
function fbPenKicker(F,s){const P=F.pens,o=P.ord[s];return o[P.k[s]%o.length]}
function fbPenGK(F,s){const T=F.tm[s];return T.find(p=>p.pos==='GK')||T.slice().sort((a,b)=>b.st.GK-a.st.GK)[0]}
function fbPenUi(F){const P=F.pens,ub=document.getElementById('fbUb');if(!ub)return;const k=fbPenKicker(F,0);
  ub.innerHTML=P.turn===0&&(P.stage==='aim'||P.stage==='power')?`<button class="fb-ul${P.used.has(k)?' lk':' rdy'}" data-pu="1"><span class="fb-ring" style="--p:${P.used.has(k)?0:100}"><img src="${k.p.img}" alt=""></span><span class="fb-ut"><b>⚡ ยิงอัลติ ${P.ult?'(เปิด)':''}</b><small>${P.used.has(k)?'ใช้แล้ว':'ไม่สนผู้รักษาประตู · ใช้ได้ 1 ครั้ง/คน'}</small></span></button>`:`<p class="ar-sub" style="text-align:center">${P.turn===0?'':'🧤 แตะช่องที่จะให้ผู้รักษาประตูพุ่ง'}</p>`;
  const b=ub.querySelector('[data-pu]');if(b)b.onclick=e=>{e.stopPropagation();if(!P.used.has(k)){P.ult=!P.ult;fbPenUi(F)}}}
function fbPenCell(e,cv){const r=cv.getBoundingClientRect(),X=(e.clientX-r.left)/r.width*FB_W,Y=(e.clientY-r.top)/r.height*(FB.H+FB_M*2);const gx=40,gy=70,gw=FB_W-80,gh=170;if(X<gx||X>gx+gw||Y<gy||Y>gy+gh)return null;return Math.floor((Y-gy)/(gh/2))*3+Math.floor((X-gx)/(gw/3))}
function fbPenTap(F,e,cv){const P=F.pens;if(P.turn===0){if(P.stage==='aim'){const c=fbPenCell(e,cv);if(c==null)return;P.cell=c;P.stage='power';P.t=5;fbPenUi(F)}else if(P.stage==='power'){fbPenShoot(F,P.bar)}}else if(P.stage==='dive'){const c=fbPenCell(e,cv);if(c==null)return;P.dive=c;fbPenResolve(F)}}
function fbPenShoot(F,v){const P=F.pens,k=fbPenKicker(F,0),gw=.15+k.st.SHO/99*.15;P.pw=v>.88?'miss':v>=.88-gw?'good':'weak';if(P.ult&&!P.used.has(k)){P.used.add(k);P.pw=P.pw==='miss'?'miss':'ult'}P.ult=false;P.dive=Math.random()<1/6?null:Math.floor(Math.random()*6);fbPenResolve(F)}
function fbPenResolve(F){const P=F.pens,s=P.turn,k=fbPenKicker(F,s),gk=fbPenGK(F,1-s);let res;
  if(s===1){P.cell=Math.floor(Math.random()*6);P.pw=Math.random()<.06+(1-k.st.SHO/99)*.2?'miss':'good'}
  const adj=P.dive!=null&&Math.floor(P.dive/3)===Math.floor(P.cell/3)&&Math.abs(P.dive-P.cell)===1;
  if(P.pw==='miss')res='miss';else if(P.pw==='ult')res='goal';else if(P.dive===P.cell)res='save';else if(adj&&(P.pw==='weak'||Math.random()<(gk.st.GK-60)/80))res='save';else res='goal';
  P.stage='anim';P.anim=0;P.out=res;if(res==='goal')P.sc[s]++;P.res[s].push(res==='goal');P.k[s]++;fbPenUi(F)}
function fbPenStep(F,dt){const P=F.pens;if(!P)return;if(P.stage==='power'){const k=fbPenKicker(F,0),sp=1.7-k.st.SHO/99*.7;P.bar+=P.bd*sp*dt;if(P.bar>1){P.bar=1;P.bd=-1}if(P.bar<0){P.bar=0;P.bd=1}}
  if(P.stage==='aim'||P.stage==='power'||P.stage==='dive'){P.t-=dt;if(P.t<=0){if(P.stage==='aim'){P.cell=Math.floor(Math.random()*6);fbPenShoot(F,.5)}else if(P.stage==='power')fbPenShoot(F,.5);else{P.dive=Math.floor(Math.random()*6);fbPenResolve(F)}}}
  if(P.stage==='anim'){P.anim+=dt;if(P.anim>2){const n0=P.k[0],n1=P.k[1],r=[0,1].map(s=>P.sc[s]),done=(n0>=3&&n1>=3&&n0===n1&&r[0]!==r[1])||(n0<=3&&n1<=3&&(r[0]+(3-n0)<r[1]||r[1]+(3-n1)<r[0]));
      if(done){F.phase='end';fbEnd(F);return}P.turn=1-P.turn;P.stage=P.turn===0?'aim':'dive';P.t=5;P.bar=0;P.cell=null;P.dive=null;fbPenUi(F)}}}
function fbPenDraw(F){const x=F.cx,P=F.pens,TH=F.H+FB_M*2;if(!P)return;x.fillStyle='#2f8f46';x.fillRect(0,0,FB_W,TH);x.fillStyle='#36a052';x.fillRect(0,250,FB_W,TH-250);
  const gx=40,gy=70,gw=FB_W-80,gh=170;x.fillStyle='rgba(255,255,255,.12)';x.fillRect(gx,gy,gw,gh);x.strokeStyle='#fff';x.lineWidth=6;x.strokeRect(gx,gy,gw,gh+2);x.lineWidth=1;x.strokeStyle='rgba(255,255,255,.3)';for(let i=1;i<3;i++){x.beginPath();x.moveTo(gx+gw*i/3,gy);x.lineTo(gx+gw*i/3,gy+gh);x.stroke()}x.beginPath();x.moveTo(gx,gy+gh/2);x.lineTo(gx+gw,gy+gh/2);x.stroke();
  const cc=c=>[gx+gw*((c%3)+.5)/3,gy+gh*(Math.floor(c/3)+.5)/2];
  if(P.cell!=null&&P.stage!=='anim'&&P.turn===0){const[a,b]=cc(P.cell);x.fillStyle='rgba(250,204,21,.35)';x.fillRect(a-gw/6,b-gh/4,gw/3,gh/2)}
  const s=P.turn,k=fbPenKicker(F,s),gk=fbPenGK(F,1-s),t=Math.min(1,P.anim/.5);
  let kx=FB_W/2,ky=gy+gh-30;if(P.stage==='anim'&&P.dive!=null){const[a,b]=cc(P.dive);kx+=(a-kx)*t;ky+=(b-ky)*t}
  const face=(pl,cx,cy,R,col)=>{x.save();x.beginPath();x.arc(cx,cy,R,0,6.28);x.clip();if(pl.img&&pl.img.complete&&pl.img.naturalWidth){const iw=pl.img.naturalWidth,ih=pl.img.naturalHeight,sz=Math.min(iw,ih*.8);x.drawImage(pl.img,(iw-sz)/2,ih*.06,sz,sz,cx-R,cy-R,R*2,R*2)}x.restore();x.strokeStyle=col;x.lineWidth=4;x.beginPath();x.arc(cx,cy,R,0,6.28);x.stroke()};
  face(gk,kx,ky,26,gk.s?'#ef4444':'#facc15');x.font='14px sans-serif';x.textAlign='center';x.fillText('🧤',kx+22,ky-20);
  let bx=FB_W/2,by=gy+gh+170;if(P.stage==='anim'){let tx,ty;if(P.out==='miss'){tx=FB_W/2+(P.cell%3-1)*120;ty=gy-30}else{[tx,ty]=cc(P.cell)}if(P.out==='save'){tx=kx;ty=ky+20}bx+=(tx-bx)*Math.min(1,P.anim/.45);by+=(ty-by)*Math.min(1,P.anim/.45)}
  x.font='22px sans-serif';x.textBaseline='middle';x.fillText('⚽',bx,by);face(k,FB_W/2-60,gy+gh+200,24,k.s?'#ef4444':'#facc15');x.font='bold 12px sans-serif';x.fillStyle='#fff';x.fillText(nm1(k.p.name)+' ยิง',FB_W/2-60,gy+gh+236);
  if(P.stage==='power'){const bh=180,bx0=FB_W-34,by0=gy+gh+40,gw2=.15+k.st.SHO/99*.15;x.fillStyle='#fde047';x.fillRect(bx0,by0,18,bh);x.fillStyle='#22c55e';x.fillRect(bx0,by0+bh*(1-.88),18,bh*gw2);x.fillStyle='#ef4444';x.fillRect(bx0,by0,18,bh*.12);x.fillStyle='#fff';x.fillRect(bx0-6,by0+bh*(1-P.bar)-2,30,4)}
  x.font='bold 15px sans-serif';x.fillStyle='#fff';const tip=P.stage==='aim'?'👆 แตะช่องที่จะยิง':P.stage==='power'?'👆 แตะเพื่อหยุดแถบพลัง':P.stage==='dive'?`🧤 ${nm1(k.p.name)} จะยิง · แตะช่องที่จะพุ่ง`:'';x.fillText(tip,FB_W/2,30);if(P.stage!=='anim'){x.font='bold 13px sans-serif';x.fillText(`⏱️ ${Math.ceil(P.t)}`,FB_W-30,30)}
  [0,1].forEach(si=>{const y=gy+gh+16+si*0;x.textAlign=si?'right':'left';const d=P.res[si].map(v=>v?'✅':'❌').join('')+'⚪'.repeat(Math.max(0,3-P.res[si].length));x.font='13px sans-serif';x.fillText((si?'':'🟡 ')+d+(si?' 🔴':''),si?FB_W-10:10,gy-28)});x.textAlign='center';
  if(P.stage==='anim'&&P.anim>.5){const m=P.out==='goal'?['GOAL!','#facc15']:P.out==='save'?['SAVED!','#93c5fd']:['MISS!','#f87171'];x.fillStyle='rgba(0,0,0,.5)';x.fillRect(0,TH/2-30,FB_W,60);x.fillStyle=m[1];x.font='bold 32px sans-serif';x.fillText(m[0],FB_W/2,TH/2)}}


