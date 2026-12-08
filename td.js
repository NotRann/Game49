(function(){'use strict';
/* ===== Attack on Thos — data ===== */
const W=480,H=640,PW=30,TR=15;
const STARTERS=['ณดณ','โชติพัฒน์','รุ่งรดิศ','หฤษฎ์','ฐิรกร','กัญจน์'];
const DT_IC={sharp:'🔪',blast:'💥',energy:'⚡',ice:'❄️',pure:'✨'};
const DT_N={sharp:'มีคม',blast:'ระเบิด',energy:'พลังงาน',ice:'น้ำแข็ง',pure:'บริสุทธิ์'};
const PROP={iron:['⚙️','เหล็ก','กันมีคม','#9ca3af'],night:['🌙','กลางคืน','กันระเบิด','#7c3aed'],icep:['❄️','กันหนาว','กันน้ำแข็ง/สโลว์น้ำแข็ง','#67e8f9'],insul:['🟣','ฉนวน','กันพลังงาน','#c026d3'],
 twins:['👯','แฝด','แตกเป็น 2 ตัวเมื่อเสียชั้น','#f472b6'],camo:['👻','พราง','ป้อมต้องมองเห็นพราง','#e5e7eb'],regrow:['🌱','งอกใหม่','ชั้นงอกคืนถ้าไม่โดนตี','#4ade80'],fort:['🧱','เสริมเกราะ','HP ×2 ทุกชั้น','#b45309'],cer:['🏺','เปลือกเซรามิก','มีเปลือก HP หนาก่อน','#d97706']};
const LCOL=['#000','#ef4444','#3b82f6','#22c55e','#facc15','#ec4899'];
const HPL=[0,5,6,7,8,10],SPD=[0,1,1.1,1.25,1.4,1.6],BASESPD=34;
const AIR={bat:{ic:'🦇',n:'ค้างคาว',L:2,sp:1.5},plane:{ic:'🛩️',n:'เครื่องบินกระดาษ',L:2,sp:1.9},balloon:{ic:'🎈',n:'บอลลูนขนของ',L:3,sp:.8,kids:[3,2]},
 hawk:{ic:'🦅',n:'เหยี่ยว',L:4,sp:1.3},drone:{ic:'🛸',n:'โดรน',L:3,sp:1.2,pr:['camo']},heli:{ic:'🚁',n:'เฮลิคอปเตอร์',L:5,sp:.8,pr:['iron','fort']}};
const DEB={slack:{ic:'🛋️',n:'ตัวขี้เกียจ',d:'ป้อมรอบๆ ยิงช้าลง 40%'},smoke:{ic:'🚬',n:'สายควัน',d:'ป้อมรอบๆ ระยะลด 30%'},lull:{ic:'😴',n:'เพลงกล่อม',d:'ทำให้ป้อม 1 ตัวหลับ'},
 mag:{ic:'🧲',n:'แม่เหล็ก',d:'ป้อมรอบๆ ยิงพลาด 30%'},thief:{ic:'🦹',n:'หัวขโมย',d:'ขโมย 💰 (ฆ่าแล้วได้คืน ×1.5)'},sil:{ic:'🤫',n:'ตัวเงียบ',d:'ป้อมรอบๆ ใช้สกิลไม่ได้'},
 sab:{ic:'🔧',n:'นักก่อวินาศ',d:'ปิดป้อม 1 ตัว 3 วิ'},inf:{ic:'🦠',n:'ตัวแพร่เชื้อ',d:'ป้อมติดเชื้อ ดาเมจ -20% และแพร่ต่อ'}};
const DEB_ORDER=['slack','smoke','lull','mag','thief','sil','sab','inf'];
const CAR={van:{ic:'🚐',n:'รถตู้หอ',hp:300,kids:[4,4],leak:25,g:30},bus:{ic:'🚌',n:'รถบัสรับส่ง',hp:1100,kids:'van2',leak:60,g:80},
 truck:{ic:'🚚',n:'รถขนเสบียง',hp:3200,pr:['iron','fort'],kids:'bus2',leak:140,g:160},nvan:{ic:'🚐',n:'รถตู้กลางคืน',hp:2000,pr:['camo','night'],kids:[5,5,['camo']],leak:50,g:90}};

/* maps: 480×640 */
const MAPS=[
 {n:'ห้องเรียน',ic:'🏫',bg:'#2b3a2f',pc:'#c9a36b',water:[[130,300,220,70]],high:[[440,330,28],[40,500,28]],paths:[[[-20,90],[390,90],[390,250],[90,250],[90,410],[390,410],[390,570],[500,570]]],obs:[[190,150,100,44,'🧑‍🏫']],bp:null,bn:'ทศธรรม · หัวหน้าห้อง'},
 {n:'ทางเดินวอร์ด',ic:'🏥',bg:'#22313a',pc:'#d6e4ea',water:[[260,98,120,44],[78,455,62,50]],high:[[455,240,22],[25,360,22]],paths:[[[-20,60],[420,60],[420,180],[60,180],[60,300],[420,300],[420,420],[60,420],[60,540],[500,540]]],obs:[[150,100,56,40,'🛏️'],[280,220,56,40,'🛏️'],[150,340,56,40,'🛏️'],[280,460,56,40,'🛏️']],bp:'regrow',bn:'ทศธรรม · หมอเวร'},
 {n:'โรงอาหาร',ic:'🍛',bg:'#3a2a22',pc:'#e8c48c',water:[[255,255,80,70],[20,520,70,90]],high:[[420,110,26],[140,280,24]],paths:[[[-20,110],[230,110],[230,350],[120,450],[240,560],[240,660]],[[500,230],[360,230],[360,350],[230,350],[120,450],[240,560],[240,660]]],obs:[[40,190,70,40,'🍱'],[300,420,70,40,'🍜'],[380,520,60,40,'🥤']],bp:'twins',bn:'ทศธรรม · เจ้าของโรงอาหาร'},
 {n:'ลานสวนสนาม',ic:'🎖️',bg:'#2e3524',pc:'#b9b08a',water:[[262,300,48,150],[80,300,50,150]],high:[[460,330,18],[240,128,24]],paths:[[[240,-20],[240,70],[420,70],[420,580],[60,580],[60,170],[330,170],[330,480],[150,480],[150,270],[240,270],[240,380]]],obs:[],bp:'fort',bn:'ทศธรรม · ผู้บังคับแถว'},
 {n:'ห้องสมุด',ic:'📚',bg:'#2d2433',pc:'#c8b7d8',water:[[100,250,80,80],[345,465,70,80]],high:[[260,40,22],[140,604,24]],paths:[[[-20,580],[80,580],[80,70],[200,70],[200,580],[320,580],[320,70],[430,70],[430,660]]],obs:[[120,140,40,90,'📚'],[120,350,40,90,'📚'],[240,190,40,90,'📚'],[240,400,40,90,'📚'],[358,150,40,90,'📚'],[358,360,40,90,'📚']],bp:'camo',bn:'ทศธรรม · บรรณารักษ์'},
 {n:'ทางรถไฟ',ic:'🚆',bg:'#2f2f2a',pc:'#cbbf9f',water:[[130,140,220,40],[130,350,220,62]],high:[[445,270,22],[240,592,24]],paths:[[[-20,100],[400,100],[400,320],[80,320],[80,540],[500,540]]],rails:[205,435],obs:[],ev:'train',bp:'fast',bn:'ทศธรรม · นายสถานี'},
 {n:'ภูเขาไฟ',ic:'🌋',bg:'#3a1d17',pc:'#8b5a44',water:[[205,320,90,110],[30,180,60,80]],high:[[420,80,24],[60,520,26]],paths:[[[-20,120],[180,120],[180,470],[250,540],[250,660]],[[500,160],[320,160],[320,470],[250,540],[250,660]]],lava:[[90,330,38],[400,330,38],[250,270,34]],obs:[],ev:'rocks',bp:'burn',bn:'ทศธรรม · ลาวา'},
 {n:'แล็บวาร์ป',ic:'🌀',bg:'#1b2440',pc:'#8fb3ff',water:[[232,150,138,150],[120,362,220,80]],high:[[440,520,26],[40,200,24]],paths:[[[-20,80],[200,80],[200,240],[400,110],[400,330],[90,330],[90,470],[360,470],[180,600],[180,660]]],warps:[[2,7]],obs:[],bp:'warp',bn:'ทศธรรม · นักวิจัย'},
 {n:'ไฟดับทั้งวิทยาลัย',ic:'🌑',bg:'#10131a',pc:'#4b5563',water:[[140,120,200,70],[270,370,120,130]],high:[[40,150,26],[440,200,24]],paths:[[[-20,320],[110,320],[110,80],[370,80],[370,320],[240,320],[240,560],[500,560]]],lamps:[[60,520],[240,190],[420,420],[170,440]],obs:[],ev:'dark',bp:'dark',bn:'ทศธรรม · เงามืด'},
 {n:'หอพัก',ic:'🏯',bg:'#2a2030',pc:'#d1a6b8',water:[[80,240,130,60],[320,240,110,60],[80,365,110,70]],high:[[250,500,24],[380,520,24]],paths:[[[-20,60],[460,60],[460,200],[240,200],[240,330]],[[-20,600],[200,600],[200,460],[40,460],[40,330],[240,330]],[[500,620],[440,620],[440,420],[300,420],[300,330],[240,330]]],obs:[],ev:'rocks',bp:'all',bn:'ทศธรรมรังสี · TRUE PERFECT'}];

/* role templates */
const ROLE={
 normal:{n:'ระยะปกติ',ic:'🎯',c:200,dmg:6,rate:1.2,rng:110,k:'proj',dt:['sharp']},
 long:{n:'ระยะไกล',ic:'🔭',c:320,dmg:20,rate:.45,rng:230,k:'hit',air:1,dt:['sharp']},
 short:{n:'ระยะใกล้',ic:'👊',c:220,dmg:3.5,rate:3.2,rng:62,k:'melee',dt:['blast']},
 cc:{n:'ควบคุม',ic:'❄️',c:260,dmg:2,rate:.9,rng:105,k:'proj',slow:[.4,1.5],dt:['ice']},
 aerial:{n:'ต่อสู้อากาศ',ic:'🦅',c:260,dmg:5,rate:1.3,rng:140,k:'proj',air:1,airX:2,dt:['sharp']},
 splash:{n:'วงกว้าง',ic:'💥',c:340,dmg:6,rate:.6,rng:120,k:'lob',spl:40,dt:['blast']},
 support:{n:'สนับสนุน',ic:'📣',c:300,dmg:0,rate:0,rng:100,k:'aura',aura:{dmg:.12,rate:.1}},
 blocker:{n:'ขวางทาง',ic:'🛡️',c:260,dmg:5,rate:1.2,rng:30,k:'block',blk:2,stam:100,dt:['blast'],onPath:1},
 special:{n:'พิเศษ',ic:'✨',c:300,dmg:6,rate:1,rng:110,k:'proj',dt:['sharp']}};
const ROLE_ORDER=['normal','long','short','cc','aerial','splash','support','blocker','special'];
const u=(n,d,m)=>({n,d,m});
/* D(name, role, icon, weapon, base overrides, A2, A3, B2, B3) */
const TD_DEF={};
function D(n,r,ic,w,b,A2,A3,B2,B3){TD_DEF[n]={r,ic,w,b:b||{},A:[A2,A3],B:[B2,B3]}}
// NORMAL
D('ณดณ','normal','✨','ประกายหล่อ',{dt:['energy'],k:'hit',conf:.1},u('ประกายแรง','ดาเมจ ×1.5 ทะลุ +1',{dmg:1.5,pierce:1}),u('ซุปตาร์','ยิงเร็ว ×1.6 สับสน +15%',{rate:1.6,conf:.15}),u('กระจกสะท้อน','ลำแสงเด้งต่อ 2 ตัว',{bounce:2}),u('พัดลมหล่อ','ทุก 5 วิ พัดศัตรูในระยะถอย + สับสน',{ab:{k:'blow',cd:8,px:60}}));
D('ปวีร์','normal','⚖️','ปืนกลตาชั่ง',{rate:1.6,dmg:4.5,scale:.1},u('ปืนกลหนัก','ยิงเร็ว ×1.5',{rate:1.5}),u('ถ่วงน้ำหนัก','ยิ่งชั้นหนายิ่งแรง ×2 · ทะลุ +1 · เพิ่ม 💥',{scale:.2,pierce:1,dtAdd:'blast'}),u('เป็นกลาง','เพิ่มธาตุ ⚡',{dtAdd:'energy',dmg:1.2}),u('ชั่งใจ','คริ +25% · คริ ×3',{crit:.25,critX:3}));
D('ภาสวุฒิ','normal','⚽','ลูกบอลเด้ง',{dt:['blast'],bounce:2},u('ลูกยิงไกล','ระยะ ×1.3 เด้ง +2',{rng:1.3,bounce:2}),u('ฟรีคิก','ทุก 6 วิ ยิงลูกแรง ×8 ทะลุ 6',{ab:{k:'kick',cd:10,x:8,p:6}}),u('ลูกเด้งแรง','กระแทกถอย',{knock:14,dmg:1.3}),u('ทีมฟุตบอล','ยิงทีละ 3 ลูก',{multi:2}));
D('บุญกัญจน์','normal','🃏','ไพ่บูมเมอแรง',{k:'boom',pierce:4,suit:1,rate:.9},u('จั่วสองใบ','ปาทีละ 2 ใบ',{multi:1}),u('Royal Flush','ได้ครบ 4 หน้าไพ่ ติดกัน → โจมตีทั้งแมพ',{royal:1}),u('ไพ่ตาย','ดาเมจ ×1.6',{dmg:1.6}),u('โจ๊กเกอร์','15% ลบพราง/งอกใหม่ + ดาเมจ ×2',{joker:1}));
// LONG
D('โชติพัฒน์','long','🎯','สไนเปอร์ตามใจ',{},u('กล้องส่องไกล','มองเห็นพราง · ระยะ ×1.2',{camo:1,rng:1.2}),u('ตามใจตัวเอง','ดาเมจ ×2.5 · ลบพรางเป้าหมาย',{dmg:2.5,strip:'camo'}),u('กระสุนเจาะเกราะ','ดาเมจ ×1.6 เพิ่มธาตุ ⚡',{dmg:1.6,dtAdd:'energy'}),u('ตามใจพ่อ','ยิงเร็ว ×2.5',{rate:2.5}));
D('พีรภาพ','long','🧠','ลำแสงความจำ',{k:'beam',dt:['energy'],dmg:2.4,rate:4,rng:190,dog:6},u('ความจำดี','ยิงเป้าเดิมแรงขึ้นถึง ×3',{ramp:3}),u('จำได้หมด','ลำแสงทะลุ 3 ตัว',{pierce:2,dmg:1.3}),u('ปาหมา','ปา 🐶 ทุก 2 วิ',{dog:3}),u('ฝูงหมา','ปา 🐶 ทีละ 3 ตัว แรงขึ้น',{dogN:3,dog:3}));
D('ภูมิพัฒน์','long','🤍','แสงขาว',{dt:['energy'],pierce:2,camo:1,dmg:15},u('แสงจ้า','สตัน 0.3 วิ',{stun:[1,.3]}),u('แสงสวรรค์','ทุก 8 วิ ยิงทุกตัวในแมพ',{ab:{k:'mapdmg',cd:12,d:30}}),u('ลำแสงยาว','ระยะ ×1.3 ทะลุ +3',{rng:1.3,pierce:3}),u('แสงบริสุทธิ์','ลบงอกใหม่ · ดาเมจ ×2',{strip:'regrow',dmg:2}));
D('สิริกร','long','💻','เลเซอร์ทะลุโล่',{dt:['energy'],shellX:3,fortX:2},u('โอเวอร์คล็อก','ยิงเร็ว ×1.6',{rate:1.6}),u('เจาะระบบ','ดาเมจกับรถ/บอส ×3',{carX:3}),u('ไฟร์วอลล์','เป้าหมายรับดาเมจ +20%',{vul:.2}),u('แฮก','มองเห็นพราง · เด้ง 3 ตัว',{camo:1,bounce:3}));
D('สรวิชญ์','long','📄','ปาชีทสรุป',{k:'proj',crit:.2,critX:3,dmg:16,rate:.6},u('อ่านขาด','คริ +15%',{crit:.15}),u('อัจฉริยะ','ทะลุ 3 + ระเบิดเล็ก',{pierce:2,spl:25}),u('ใจร้อน','ยิงเร็ว ×1.5',{rate:1.5}),u('ระเบิดอารมณ์','ทุก 6 วิ ยิงเร็ว ×3 นาน 4 วิ',{ab:{k:'rage',cd:10,x:3,t:4}}));
// SHORT
D('รุ่งรดิศ','short','🥋','หมัดเคนโปรัว',{rate:4,dmg:3.5,rng:72,multi:1,combo:6,comboX:5,shellX:2,fortX:1.5},u('เคนโปไหลลื่น','ยิ่งต่อยยิ่งเร็ว สูงสุด ×2 (ค่อยๆ ลดเมื่อว่าง)',{flow:1}),u('Final Barrage','ทุก 10 วิ รัวหมัดทั้งระยะ 3 วิ แล้วปิดด้วยหมัดระเบิด',{ab:{k:'barrage',cd:15,t:3},finisher:12}),u('♀ สควอด','ส่ง ♀ ทุก 3 วิ (3 ตัว) ตายแล้วทำศัตรูรอบๆ งง',{fem:5,femMax:3,charm:1}),u('♀ กองทัพ','♀ ได้ 6 ตัว HP 150 ยิงเร็ว +50%',{femMax:6,femX:1.5,femHp:150,fem:3.5}))
D('จุฑาภัทร','short','🦘','กระโดดถีบ',{dmg:9,rate:1.4,rng:72,spl:22},u('กระโดดสูง','ถีบศัตรูอากาศได้',{air:1}),u('ถีบลอยฟ้า','กระแทกถอย + สตัน 0.5',{knock:30,stun:[1,.5]}),u('กระโดดต่อ','เด้ง 3 ตัว',{bounce:3}),u('ถีบกระจาย','วงระเบิด 50 ดาเมจ ×2',{spl:28,dmg:2}));
D('พรหมพิริยะ','short','💢','วีน',{dmg:7,rate:1.6,rage:1.5,knock:6},u('วีนแตก','ดาเมจ ×1.4',{dmg:1.4}),u('ระเบิดวีน','เมื่อเสียชีวิต ปล่อยคลื่นวีนรอบตัว',{rageNova:1}),u('เสียงดัง','วงระเบิด 30',{spl:30}),u('โมโหสุดขีด','โกรธขั้นต่ำ +50% เสมอ',{rageMin:.5}));
D('นันทวัชร์','short','🗣️','สายเถียงไม่จบ',{k:'beam',dmg:1.6,rate:5,rng:90,ramp:3,slow:[.3,1],dt:['energy']},u('เถียงไม่หยุด','เพิ่มแรงเร็วขึ้น',{ramp:4}),u('เถียงทั้งห้อง','สายเถียงต่อไป 3 ตัว',{pierce:2}),u('ตัดบท','สตันเป็นระยะ',{stun:[.08,.6]}),u('ปิดปาก','ศัตรูดีบัฟในระยะ ใช้ดีบัฟไม่ได้',{silDeb:1}));
// CC
D('หฤษฎ์','cc','🫧','ฟองคำโม้',{slow:[.45,1.8]},u('ฟองใหญ่','ฟองแตกเป็นวง 30',{spl:30}),u('โม้ทั้งโลก','ทุก 8 วิ แช่แข็งทุกตัวในระยะ 2 วิ',{ab:{k:'freeze',cd:12,t:2}}),u('สลับตำแหน่ง','ทุก 4 วิ ย้ายตัวหน้าสุดไปท้าย',{ab:{k:'swap',cd:6,n:1}}),u('สลับใหญ่','สลับ 3 ตัว รวมรถได้',{ab:{k:'swap',cd:6,n:3,car:1}}));
D('ปณิกต์','cc','🗂️','กองงาน',{k:'pile',rate:.5,dmg:3,slow:[.5,2],pileMax:6,pileUse:5,dt:['pure']},u('งานล้น','กองได้ 10 · ใช้ได้ 10 ครั้ง',{pileMax:4,pileUse:5}),u('โอทีไม่จบ','กองงานสตัน 1 วิ',{stun:[1,1]}),u('งานด่วน','กองงานดาเมจ ×4',{dmg:4}),u('งานถล่ม','กองงานระเบิดเป็นวง',{spl:40,dmg:2}));
D('กันตพิชญ์','cc','🎸','คลื่นเบส',{k:'pulse',dmg:2.5,rate:.7,slow:[.35,1.2],dt:['energy']},u('เบสหนัก','ดาเมจ ×2',{dmg:2}),u('ซับวูฟเฟอร์','ทุกจังหวะที่ 3 สตัน 0.5',{beat:3}),u('คลื่นกว้าง','ระยะ ×1.3',{rng:1.3}),u('ดรอป','ทุก 6 วิ คลื่นใหญ่ดันถอย',{ab:{k:'blow',cd:10,px:50}}));
D('ปณิธิ','cc','🌬️','ลมหายใจ',{wat:'only',k:'pulse',rate:1.5,dmg:1,slow:[.3,1]},u('ลมหนาว','สโลว์ 50%',{slow:[.5,1.2]}),u('ลมแข็ง','15% แช่แข็ง 1 วิ',{stun:[.15,1]}),u('ลมแรง','ระยะ ×1.3 ดันถอย',{rng:1.3,knock:4}),u('พายุ','ตีศัตรูอากาศได้ · ลบพราง',{air:1,strip:'camo',camo:1}));
D('นที','cc','😂','มุกตลก',{dt:['energy'],stun:[.25,.8],dmg:3,slow:null},u('มุกแป้ก','สตันนาน ×1.5',{stunX:1.5}),u('มุกเด็ด','ทุก 8 วิ ทุกตัวในระยะขำ 2 วิ',{ab:{k:'freeze',cd:12,t:2,pure:1}}),u('ขำกลิ้ง','ตัวที่โดนรับดาเมจ +30%',{vul:.3}),u('มุกติดต่อ','สตันกระจายไป 2 ตัว',{bounce:2}));
D('รัญชน์','cc','📸','แฟลชกล้อง',{k:'cone',dt:['energy'],stun:[.3,.4],dmg:3,camo:1,strip:'camo',slow:null},u('แฟลชถี่','ยิงเร็ว ×1.6',{rate:1.6}),u('โฟโต้เซต','ทุก 6 วิ แฟลชสตันทั้งระยะ 1.5 วิ',{ab:{k:'freeze',cd:10,t:1.5,pure:1}}),u('เลนส์ไกล','ระยะ ×1.4',{rng:1.4}),u('ภาพหลุด','ตัวที่โดนรับดาเมจ +30%',{vul:.3}));
// AERIAL
D('ฐิรกร','aerial','🕊️','นกพิราบสันติ',{airX:2.5,wat:'both'},u('นกฝูง','ปล่อยทีละ 2 ตัว',{multi:1}),u('สันติภาพ','ทุก 10 วิ สตันศัตรูอากาศทั้งแมพ 2 วิ',{ab:{k:'airstun',cd:15,t:2,d:20}}),u('นกเหยี่ยว','มองเห็นพราง · ดาเมจ ×1.5',{camo:1,dmg:1.5}),u('นกสื่อสาร','ป้อมรอบๆ ยิงศัตรูอากาศได้',{auraAir:1}));
D('สมิทธิ์','aerial','💌','จดหมายรักติดตาม',{pierce:2,airX:2,dt:['energy']},u('จดหมายรัก','ส่งทีละ 2 ฉบับ',{multi:1}),u('สารภาพรัก','20% ทำให้เดินถอยหลัง',{conf:.2}),u('ตามติด','ระยะ ×1.5 · มองเห็นพราง',{rng:1.5,camo:1}),u('รักแรง','ดาเมจ ×2.2',{dmg:2.2}));
D('ขจรศักดิ์','aerial','🏐','ตบวอลเลย์',{dt:['blast'],spl:25,airX:2,sleepy:1,dmg:7},u('ตื่นแล้ว','ไม่ง่วงอีก · ยิงเร็ว ×1.3',{sleepy:0,rate:1.3}),u('สไปก์ตบ','ตบศัตรูอากาศตกพื้น + สตัน',{ground:1,stun:[1,.6]}),u('นอนสะสม','ตื่นมาลูกแรก ×4',{wake:4}),u('สะดุ้งตื่น','ตื่นมาตบ 5 ลูกรวด',{wakeN:5}));
// SPLASH
D('ภารุจ','splash','🌊','คลื่นน้ำ',{wat:'only',k:'pulse',dt:['ice'],rate:.8,dmg:5,slow:[.2,1]},u('คลื่นยักษ์','ดาเมจ ×1.7 ดันถอย',{dmg:1.7,knock:8}),u('สึนามิ','ทุก 10 วิ ดันศัตรูทั้งระยะถอย 80',{ab:{k:'blow',cd:15,px:80}}),u('ว่ายเร็ว','ยิงเร็ว ×1.6',{rate:1.6}),u('น้ำวน','ศัตรูในระยะช้าลง 50% ตลอด',{auraSlow:.5}));
D('ณัฐพล','splash','🗯️','คลื่นเหน่อ',{dt:['energy'],spl:45},u('เหน่อหนัก','วง 65',{spl:20}),u('เหน่อทั้งหอ','ตัวในวงสับสน 20%',{conf:.2}),u('คลื่นเสียง','ตีศัตรูอากาศได้',{air:1}),u('สำเนียงทะลุ','เพิ่ม 💥 · ดาเมจ ×2',{dtAdd:'blast',dmg:2}));
D('กิตติธาดา','splash','💣','กับระเบิด',{k:'mine',dmg:20,rate:.7,spl:40,mineMax:8},u('ระเบิดถี่','วางเร็ว ×1.7',{rate:1.7}),u('ระเบิดใหญ่','ดาเมจ ×2.5 วง 60 · รถ ×2',{dmg:2.5,spl:20,carX:2}),u('ทุ่นระเบิด','วางได้ 16 ลูก',{mineMax:8}),u('นิวเคลียร์','ทุก 13 วิ ระเบิดทั้งระยะ 150',{ab:{k:'nova',cd:20,d:150}}));
// SUPPORT
D('ยศกร','support','👬','แก๊งเพื่อน',{aura:{dmg:.15,rate:.1}},u('แก๊งใหญ่','ระยะออร่า ×1.3 ดาเมจ +10%',{rng:1.3,aura:{dmg:.1}}),u('พี่น้องกัน','ป้อมในออร่าทะลุ +1',{aura:{pierce:1}}),u('เรียกเพื่อน','ส่ง 👬 ออกไปตีทุก 5 วิ',{bro:8}),u('ยกแก๊ง','ส่งทีละ 3',{bro:8,broN:3}));
D('พร้อม','support','🗡️','จ่าฝึก',{aura:{rate:.2}},u('ตะโกน','ออร่ายิงเร็ว +15%',{aura:{rate:.15}}),u('ฝึกหนัก','ทุก 13 วิ ป้อมในออร่ายิงเร็ว ×2 5 วิ',{ab:{k:'drill',cd:20,t:5}}),u('ดาบปลายปืน','แทงเองด้วย',{k:'melee',dmg:12,rate:1.2,dt:['sharp'],atk:1}),u('วินัย','ป้อมในออร่ากันดีบัฟ',{aura:{imm:1}}));
D('ภูชิสส์กานต์','support','✝️','ไม้กางเขน',{aura:{dmg:.1},cleanse:4},u('สวดถี่','ล้างดีบัฟทุก 1 วิ',{cleanse:2}),u('ปาฏิหาริย์','จบเวฟ +3 ชีวิต',{lifeW:3}),u('ไม้กางเขนหมุน','ตีศัตรูรอบตัว เห็นพราง',{k:'pulse',dmg:4,rate:1,dt:['pure'],camo:1,atk:1}),u('แสงศักดิ์สิทธิ์','ป้อมในออร่ามองเห็นพราง',{aura:{camo:1}}));
D('ธีระวิศว์','support','🎵','คอรัสตัวโน้ต',{aura:{rng:.12,rate:.08}},u('คอรัส','ออร่าระยะ +10%',{aura:{rng:.1}}),u('คอนเสิร์ต','ทุก 13 วิ ป้อมทั้งแมพดาเมจ +30% 5 วิ',{ab:{k:'concert',cd:20,t:5}}),u('โน้ตแหลม','ยิงโน้ตเอง',{k:'proj',dmg:5,rate:1.2,dt:['energy'],atk:1}),u('เสียงสูง','ป้อมในออร่าเห็นพราง + ยิงอากาศได้',{aura:{camo:1,air:1}}));
// BLOCKER
D('สิรภพ','blocker','📦','ผลักงาน',{push:3},u('ทีมเวิร์ค','ขวาง 3 · อึด ×1.5',{blk:1,stam:1.5}),u('ผลักทั้งทีม','ทุก 4 วิ ผลักทุกตัวในระยะ',{ab:{k:'blow',cd:6,px:40}}),u('แบ่งงาน','ดาเมจ ×2',{dmg:2}),u('โยนงาน','ตัวที่โดนขวางรับดาเมจ +30%',{vul:.3}));
D('คุณานนท์','blocker','🧗','ยิ่งอยู่ยิ่งเก๋า',{grow:1},u('อึด','อึด ×1.6 ฟื้นเร็ว',{stam:1.6,regen:2}),u('อยู่ยาว','ขวางรถและบอสได้',{heavy:1}),u('เก๋า','ดาเมจ ×2',{dmg:2}),u('ไม่ตาย','หมดแรงแล้วฟื้นทันที 1 ครั้ง/เวฟ',{revive:1}));
D('อิทธิพัทธ์','blocker','🛡️','โล่กันกระสุน',{blk:3,stam:1.5,dmg:3},u('โล่หนา','อึด ×2',{stam:2}),u('กำแพง','ขวางได้ 6',{blk:3}),u('สะท้อน','ตัวที่ชนโล่โดนสะท้อนดาเมจ',{thorn:1}),u('โล่คุ้มกัน','ป้อมรอบๆ กันดีบัฟ',{aura:{imm:1},rng:2.6}));
D('ธิติพงศ์','blocker','🦯','ไม้เท้า',{knock:4,dmg:6,splint:25},u('ไม้เท้าเหล็ก','ดาเมจ ×1.6',{dmg:1.6}),u('ถอดเฝือกถาวร','ถอดเฝือกตลอด',{splintPerm:1}),u('เรียนเก่ง','คริ +25%',{crit:.25}),u('กายภาพบำบัด','ฟื้นแรง ×3 ขวาง 3',{regen:3,blk:1}));
// SPECIAL
D('กัญจน์','special','😤','อารมณ์แปรปรวน',{sp:'evo',k:'melee',dmg:5,rate:1.3,rng:75,dt:['blast'],c:250},null,null,null,null);
D('ศิวัจน์','special','🛩️','ชีทพับเครื่องบิน',{sp:'fly',air:1,dmg:5,rate:1.5,rng:80,loop:80,place:'any'},u('บินเลขแปด','วงบินใหญ่ขึ้น ยิงเร็ว ×1.4',{loop:1.4,rate:1.4}),u('ฝูงเครื่องบิน','ปล่อยทีละ 3',{multi:2}),u('ทิ้งระเบิด','วงระเบิด 30 เพิ่ม 💥',{spl:30,dtAdd:'blast'}),u('โทรเรียกทีม','ทุก 10 วิ ถล่มทางรอบวงบิน',{ab:{k:'nova',cd:15,d:40,r:140}}));
D('พีรณัฐ','special','🚩','ธงแบบอย่าง',{sp:'flag',k:'none',onPath:1,zone:50,zdps:6,zslow:.25,aura:{rate:.1},rng:90},u('ธงใหญ่','โซนใหญ่ขึ้น ดาเมจ ×2',{zone:1.4,zdps:2}),u('แบบอย่าง','ศัตรูในโซนรับดาเมจ +25%',{zvul:.25}),u('ปืนทหาร','ยิงเองด้วย',{k:'proj',dmg:8,rate:1.2,rng:120,atk:1}),u('เคารพธง','ทุก 6 วิ ศัตรูในโซนหยุด 1.5 วิ',{ab:{k:'freeze',cd:10,t:1.5,zone:1,pure:1}}));
D('ภูมิ','special','⏸️','ตู้งานทับ',{sp:'stop',k:'melee',dmg:8,rate:1,rng:70,stun:[.2,.6],ab:{k:'tstop',cd:25,t:2}},u('หยุดนานขึ้น','หยุดเวลา 3.5 วิ',{ab:{k:'tstop',cd:25,t:3.5}}),u('โลกหยุดหมุน','คูลดาวน์ 15 วิ',{ab:{k:'tstop',cd:15,t:3.5}}),u('งานทับ','30% แช่แข็ง 1 วิ',{stun:[.3,1]}),u('ตู้ถล่ม','ทุบเป็นวง 40 ดาเมจ ×2',{spl:40,dmg:2}));
D('วิศเวศ','special','💡','ไอเดียใหม่',{sp:'copy',copy:.7,rng:120},u('ไอเดียดี','ก๊อป 85%',{copy:.85}),u('ไอเดียสุด','ก๊อป 100% + สกิลด้วย',{copy:1,copyAb:1}),u('ไอเดียแชร์','ออร่ายิงเร็ว +15%',{aura:{rate:.15}}),u('ไอเดียบรรเจิด','ออร่าดาเมจ +25% · ก๊อปพราง/อากาศ',{aura:{dmg:.25},copyCA:1}));
D('ภูดิศ','special','📻','วิทยุเรียกปืนใหญ่',{sp:'call',k:'none',dmg:14,rate:.25,spl:50,dt:['blast'],place:'any'},u('ยิงถี่','ยิงเร็ว ×1.5',{rate:1.5}),u('ปืนใหญ่หนัก','ดาเมจ ×2.5 วง 70',{dmg:2.5,spl:20}),u('ประสานงาน','ยิงอากาศ/พรางได้',{air:1,camo:1}),u('ปูพรม','ทุก 13 วิ ยิง 8 นัดตามทาง',{ab:{k:'carpet',cd:20,n:8}}));
D('พชร','special','🌑','เงาดูดพลัง',{sp:'shadow',k:'melee',dmg:9,rate:1.5,rng:70,camo:1,noAir:1,marks:3,hop:3,dt:['pure']},u('นักฆ่า','กระโดดทุก 1 วิ ฆ่าทันที 1 ตัว (ชั้น ≤3)',{hop:2,assn:1}),u('ภูตเงา','เงา 5 จุด ทะลุ 3',{marks:5,pierce:2}),u('เทพเจ้าดำ','เงามืด: ศัตรูช้า 20% ป้อมดาเมจ +15%',{dark:1}),u('สุริยคราส','ทุก 26 วิ ทั้งแมพมืด สับสน 4 วิ + 120',{ab:{k:'eclipse',cd:40,t:4,d:120}}));
D('บูรพา','special','🪖','ปืนกลมือ',{sp:'patrol',onPath:1,rate:3,dmg:3,rng:90,pat:60},u('ลาดตระเวนไกล','เดินไกลขึ้น ระยะ ×1.2',{pat:2,rng:1.2}),u('ทหารเก่า','ยิงเร็ว ×2 ดาเมจ ×1.5',{rate:2,dmg:1.5}),u('ระเบิดมือ','ทุก 3 วิ ปาระเบิดวง 40',{ab:{k:'grenade',cd:5,d:20}}),u('ประวัติศาสตร์ซ้ำรอย','ทุก 13 วิ เรียก 🪖 2 นาย',{ab:{k:'troops',cd:20,n:2}}));
D('ปรินทร์','special','⏳','นาฬิกาย้อนกลับ',{sp:'rewind',k:'boom',pierce:3,dmg:5,ab:{k:'rewind',cd:12,px:80}},u('ย้อนไกล','ย้อน 140',{ab:{k:'rewind',cd:12,px:140}}),u('ย้อนชีวิต','คืนชีวิตที่เสีย 30%',{refund:.3}),u('นาฬิกาเร็ว','ย้อนทุก 5 วิ',{ab:{k:'rewind',cd:7,px:80}}),u('ย้อนทั้งแมพ','ย้อนศัตรูทุกตัวในแมพ',{ab:{k:'rewind',cd:7,px:80,all:1}}));
D('ปาลินธน์','special','🎲','ทอยเต๋า',{sp:'dice',dmg:5,rate:1.1},u('ดวงขึ้น','ทอยต่ำสุด 3',{dmin:3}),u('แจ็กพอต','ทอยได้ 6 → ระเบิดดาเมจ ×10',{djack:1}),u('โยนเหรียญ','จบเวฟ 50% ได้ 💰 โบนัส',{coin:1}),u('เจ้ามือ','ทอยได้ 6 → +10 💰',{d6g:10}));
D('ศตายุ','special','💸','โปรยเงิน',{sp:'eco',gold:1,dmg:4,c:350},u('ดอกเบี้ย','จบเวฟ +5% ของ 💰 (สูงสุด 150)',{intr:[.05,150]}),u('เศรษฐี','ดอกเบี้ย 10% (สูงสุด 400)',{intr:[.1,400]}),u('ทริปหรู','ป้อมในออร่าฆ่าได้ 💰 +1',{aura:{gold:1},rng:1.2}),u('เหมาจ่าย','ป้อมในออร่าอัปเกรดถูกลง 15%',{aura:{disc:.15}}));
D('ปัณณธร','special','🐠','กลิตช์',{sp:'glitch'},u('กลิตช์ดี','ค่าพลังทุกอย่าง ×1.4',{dmg:1.4,rate:1.2,rng:1.1}),u('บั๊กทะลุ','ไม่สนการกันธาตุ',{dtAdd:'pure'}),u('ลบไฟล์','8% ลบชั้นเพิ่ม 1',{del:.08}),u('ล่มระบบ','ทุก 10 วิ ทุกตัวในระยะเสีย 1 ชั้น',{ab:{k:'crash',cd:15}}));
D('ดุลยวัต','special','📚','ตำราวนรอบตัว',{sp:'mimic',k:'pulse',dmg:4,rate:1.3,rng:70,dt:['sharp']},u('จดจำ','ก๊อปนาน 15 วิ',{mimT:15}),u('ตำราใหญ่','ดาเมจ ×2.5 ระยะ ×1.3',{dmg:2.5,rng:1.3}),u('จดโน้ต','ตีพราง/อากาศได้',{camo:1,air:1}),u('บ้างาน','ยิงเร็ว ×2',{rate:2}));
D('ศุภกฤต','special','👻','ร่างใจเย็น',{sp:'spirit',k:'none',rng:70,link:1,lnk:{dmg:.3,rate:.2},sdmg:4,place:'link'},u('วิญญาณแกร่ง','ป้อมที่ผูก ดาเมจ +50%',{lnk:{dmg:.2}}),u('ใจเย็น','ป้อมที่ผูกกันดีบัฟ ยิงเร็ว +30%',{lnk:{rate:.1,imm:1}}),u('หมัดวิญญาณ','วิญญาณต่อยแรง ×2',{sdmg:2}),u('สองร่าง','ผูกได้ 2 ป้อม',{link:1}));
D('ทศธรรมรังสี','special','🗿','โครตลำแสง',{sp:'perfect',k:'beam',dmg:3.5,rate:5,rng:260,air:1,camo:1,dt:['pure'],c:1200},u('สมบูรณ์แบบ','ดาเมจ ×1.5',{dmg:1.5}),u('PERFECT','ทุก 13 วิ ทุกตัวในแมพโดน 100',{ab:{k:'mapdmg',cd:20,d:100}}),u('ลำแสงคู่','ยิง 2 ลำแสง',{multi:1}),u('ไร้ที่ติ','ป้อมทั้งแมพดาเมจ +15%',{globalDmg:.15}));
D('ภคณจิตต์','special','🌀','เบย์เบลด',{sp:'bey',k:'none',dmg:6,rng:120,bey:3,beyMax:3,dt:['sharp']},u('Let it Rip','เบย์ได้ 5 ลูก หมุนเร็วขึ้น',{beyMax:2,beySp:1.4}),u('Burst Finish','เบย์แตกแล้วระเบิดเป็นวง',{beyBurst:1}),u('เบย์เหล็ก','เพิ่ม 💥 ทุบเกราะและเปลือก',{dtAdd:'blast',shellX:2,fortX:2}),u('เบย์ศัลกรรม','ทุก 10 วิ ปล่อยเบย์ 6 ลูกพร้อมกัน',{ab:{k:'beystorm',cd:15,n:6}}));
D('ชัยวัฒน์','special','🏥','โซนผ่าตัด',{sp:'zone',k:'none',dmg:20,rng:115,zcd:2.2,zn:3,zr:32,dt:['sharp']},u('ผ่าตัดถี่','โซน 5 จุด เร็วขึ้น',{zn:2,zcd:.75}),u('เข้า Field','ทุก 13 วิ ผ่าตัด 8 รอบทั่วระยะ',{ab:{k:'field',cd:20}}),u('มีดผ่าตัด','แทงศัตรูใกล้ตัวด้วย',{k:'melee',dmg:9,rate:1.5,atk:1}),u('ชีฟศัลยกรรม','โซนฆ่าครบ 10 ตัว → +1 ❤️',{zlife:10}));
const EVO=[0,25,90,220,450];
const EVO_TXT=['😤 Lv1 ตีด้วยอารมณ์สุ่ม','Lv2 ดาเมจ +30% ระยะ +15%','⭐ Lv3 มือสะอาด: เล็งตัวดีบัฟก่อน ฆ่าแล้วล้างดีบัฟป้อมรอบๆ · ทุก 10 วิ ล้างดีบัฟในระยะ','Lv4 ตีทีละ 2 · 🔪💥⚡ · เห็นพราง','⭐ Lv5 Royal Flush: ทุก 20 วิ พายุทั้งแมพ ลบพราง/งอกใหม่ ป้อมกันดีบัฟ 5 วิ'];
const PERKS=[['gold','💰','เงินเริ่มต้น +60',3],['life','❤️','ชีวิต +15',3],['cost','🏷️','ราคาป้อม -4%',3],['upc','⬆️','ราคาอัปเกรด -5%',3],['tk','🎫','ตั๋วที่ได้ +15%',3],['wb','📈','โบนัสจบเวฟ +15%',3],
 ['sell','💸','ขายคืน 70→80→90%',2],['early','⏩','โบนัสเรียกเวฟเร็ว +30%',2],['radar','👁️','ป้อมระยะไกลทุกตัวเห็นพราง',1],['res','🧹','ดีบัฟสั้นลง 20%',2],['rng','📏','ระยะป้อม +4%',3]];
const PERK_COST=[30,60,120];
/* ===== Attack on Thos — engine ===== */
let G=null,TS=null;
const MULT=['dmg','rate','rng','stam','loop','zone','zdps','sdmg','stunX','pat','beySp','zcd'];
const ALLP=()=>PEOPLE.concat(SECRET);
const PBY={};function PP(n){if(!PBY[n]){PBY[n]=ALLP().find(p=>p.name.split(' ')[0]===n)}return PBY[n]}
const IMG={};function img(n){if(!IMG[n]){const p=PP(n);const i=new Image();if(p)i.src=p.img;IMG[n]=i}return IMG[n]}
function rng(seed){let s=seed>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s/4294967296}}
const pick=(R,a)=>a[Math.floor(R()*a.length)];
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
function perk(k){return (TS&&TS.perk[k])||0}

/* ---------- paths ---------- */
function mkPath(pts,warps){const segs=[];let L=0;for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],w=!!(warps&&warps.includes(i));const len=w?0:Math.hypot(b[0]-a[0],b[1]-a[1]);segs.push({a,b,len,s:L,w});L+=len}return {pts,segs,len:L}}
function posAt(P,d){for(const s of P.segs){if(d<=s.s+s.len&&!s.w){const f=s.len?(d-s.s)/s.len:0;return [s.a[0]+(s.b[0]-s.a[0])*f,s.a[1]+(s.b[1]-s.a[1])*f]}}const e=P.pts[P.pts.length-1];return [e[0],e[1]]}
function segDist(px,py,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],l2=dx*dx+dy*dy;let f=l2?((px-a[0])*dx+(py-a[1])*dy)/l2:0;f=Math.max(0,Math.min(1,f));return [Math.hypot(px-a[0]-dx*f,py-a[1]-dy*f),f]}
function nearPath(x,y){let best={dd:1e9,P:null,d:0};for(const P of G.paths)for(const s of P.segs){if(s.w)continue;const [dd,f]=segDist(x,y,s.a,s.b);if(dd<best.dd)best={dd,P,d:s.s+s.len*f}}return best}

/* ---------- run ---------- */
function newRun(mi,endless){
 const M=MAPS[mi];
 G={mi,M,endless:!!endless,paths:M.paths.map(p=>mkPath(p,M.warps&&M.warps[0])),lives:150+perk('life')*15,gold:800+perk('gold')*60,wave:0,waveOn:false,cleared:true,cd:null,q:[],qT:0,
  en:[],tw:[],pj:[],fx:[],al:[],mines:[],t:0,spd:1,pause:false,sel:null,place:null,markFor:null,over:false,tstop:0,concert:0,eclipse:0,dbImm:0,tkRun:0,id:1,hm:1,
  trainT:24,train:null,zones:[],rockT:20,rocks:[],ghost:null,boss:null,ban:null,leakW:0,kills:0};
 G.maxLives=G.lives;
}
function genWave(w,mi){
 const R=rng(w*977+mi*131+7),gs=[];const add=o=>gs.push(o);
 const hm=(1+mi*.08)*(1+Math.max(0,w-12)*.035)*(w>40?Math.pow(1.07,w-40):1);
 const n=Math.round((6+w*.6)*(1+mi*.04)),top=Math.min(5,1+Math.floor((w-1)/5));
 if(top===1)add({t:'n',L:1,n,gap:Math.max(.5,1-w*.05)});
 else{add({t:'n',L:top,n:Math.ceil(n*.55),gap:Math.max(.22,1-w*.018)});add({t:'n',L:top-1,n:Math.ceil(n*.4),gap:Math.max(.2,.8-w*.015)})}
 const pr=[];if(w>=6)pr.push('twins');if(w>=9)pr.push('regrow');if(w>=14)pr.push('iron');if(w>=18)pr.push('camo');if(w>=16)pr.push('night');if(w>=18)pr.push('insul');if(w>=22)pr.push('icep');if(w>=24)pr.push('fort');if(w>=26)pr.push('cer');
 const np=w<6?0:w<14?1:w<26?2:3;
 for(let i=0;i<np&&pr.length;i++){let a=pick(R,pr);if(a==='camo'&&w<24&&i>0)a='twins';const props=[a];if(w>=30&&R()<.5){const b=pick(R,pr);if(b!==a)props.push(b)}add({t:'n',L:Math.max(1,top-(R()<.5?1:0)),props,n:Math.ceil(a==='camo'&&w<24?2+w*.07:2+w*.15),gap:.7})}
 const air=[];if(w>=8)air.push('bat');if(w>=13)air.push('plane');if(w>=16)air.push('balloon');if(w>=18)air.push('hawk');if(w>=24)air.push('drone');if(w>=30)air.push('heli');
 if(air.length&&(w%2===0||w>=20))add({t:'air',s:pick(R,air),n:Math.ceil(1+w*.12),gap:1});
 const nd=w<12?0:Math.min(8,1+Math.floor((w-12)/3)),db=DEB_ORDER.slice(0,nd);
 if(db.length)for(let k=0;k<Math.min(2,1+Math.floor((w-12)/12));k++)add({t:'deb',s:pick(R,db),n:1+(w>25?1:0),gap:2.5});
 if(w>=15&&w%3===0)add({t:'car',s:'van',n:1+Math.floor((w-15)/9),gap:4});
 if(w>=28&&w%4===0)add({t:'car',s:'bus',n:1+(w>36?1:0),gap:6});
 if(w===35||w===38||w===39||(w>40&&w%5===0))add({t:'car',s:'truck',n:1,gap:8});
 if(w===37||w===39||(w>40&&w%7===0))add({t:'car',s:'nvan',n:1,gap:6});
 if(w===20||w===40||(w>40&&w%10===0))add({t:'boss',n:1,gap:1,final:w>=40});
 return {gs,hm};
}
function waveIcons(w){const {gs}=genWave(w,G.mi),s=new Set();gs.forEach(g=>{if(g.t==='n'){s.add(`<i style="color:${g.props&&g.props[0]&&PROP[g.props[0]]?PROP[g.props[0]][3]:'#ef4444'}">●</i>`);(g.props||[]).forEach(p=>s.add(PROP[p][0]))}else if(g.t==='air')s.add(AIR[g.s].ic);else if(g.t==='deb')s.add(DEB[g.s].ic);else if(g.t==='car')s.add(CAR[g.s].ic);else s.add('🗿')});return [...s].join('')}
function wavePaths(w){const n=G.paths.length;if(n===1)return [0];const R=rng(w*31+G.mi*7+3),all=[...Array(n).keys()];if(w<=4)return [w%n];const r=R();if(r<.4)return [Math.floor(R()*n)];if(r<.75&&n>2){const a=Math.floor(R()*n);return [a,(a+1)%n]}return all}
function startWave(){
 G.wave++;const {gs,hm}=genWave(G.wave,G.mi);G.hm=hm;G.q=[];G.qT=0;G.waveOn=true;G.cleared=false;G.cd=null;G.leakW=0;
 const wp=wavePaths(G.wave);G.curPaths=wp;gs.forEach((g,gi)=>{for(let i=0;i<g.n;i++)G.q.push({at:gi*1.4+i*g.gap,g,pi:wp[(gi+i)%wp.length]})});G.q.sort((a,b)=>a.at-b.at);
 G.tw.forEach(t=>{if(TD_DEF[t.n].b.sp==='glitch'){t.gl=pick(Math.random,['normal','long','short','cc','aerial','splash']);recalc(t)}t.revUsed=0});
 if(G.wave===20||G.wave===40||G.wave%10===0&&G.wave>40)ban('🗿 ทศธรรมรังสี กำลังมา!','#fde68a');
}
function callEarly(){
 if(G.over||G.waveOn)return;const em=1+perk('early')*.3;
 if(G.wave===0){startWave();return}
 if(!G.cleared){waveClear(true);const b=Math.round(30*em);G.gold+=b;addTk(1);fxT(W/2,H/2,`⏩ +${b}💰 +1🎫`,'#ffd76a')}
 else{const r=Math.ceil(G.cd||0),b=Math.round(r*4*em);G.gold+=b;if(r>=5)addTk(1);if(b)fxT(W/2,H/2,`⏩ +${b}💰${r>=5?' +1🎫':''}`,'#ffd76a')}
 if(G.wave>=40&&!G.endless){return}
 startWave();
}
function addTk(n){n=n*(1+perk('tk')*.15);G.tkRun+=n;TS.tk+=n}
function waveClear(early){
 const w=G.wave;G.cleared=true;
 const b=Math.round((140+w*9)*(1+perk('wb')*.15));G.gold+=b;addTk(1+(w%10===0?2:0));
 G.tw.forEach(t=>{const S=t.S;t.waves=(t.waves||0)+1;if(S.intr){const g=Math.min(S.intr[1],Math.round(G.gold*S.intr[0]));G.gold+=g;fxT(t.x,t.y-20,`+${g}💰`,'#ffd76a')}
  if(S.coin&&Math.random()<.5){const g=100+w*5;G.gold+=g;fxT(t.x,t.y-20,`🪙 +${g}`,'#ffd76a')}if(S.lifeW){G.lives+=S.lifeW;fxT(t.x,t.y-20,`+${S.lifeW}❤️`,'#f87171')}if(S.grow)recalc(t)});
 TS.best[G.mi]=Math.max(TS.best[G.mi]||0,w);tdSave();
 if(G.endless&&w>40&&w%10===0&&w>(TS.emax[G.mi]||40)){TS.emax[G.mi]=w;const p=tdSecret(false);if(p){ban('✨ ตัวลับใหม่: '+p.name.split(' ')[0],'#fde68a');addTk(10)}tdSave()}
 if(w>=40&&!G.endless){win();return}
 if(!early)G.cd=12;
}

/* ---------- enemies ---------- */
function lhp(e){return HPL[e.L]*e.hm*(e.p.fort?2:1)}
function mkE(spec,P,d0){
 const g=spec.g||spec,e={id:G.id++,k:'n',L:g.L||1,p:{},P,d:d0||0,slowA:0,slowT:0,stunT:0,confT:0,vulT:0,vul:0,lastHit:-9,lastRg:0,hm:G.hm,sp:1,air:false,x:-50,y:-50,aSlow:0,held:0};
 (g.props||[]).forEach(p=>e.p[p]=1);
 if(g.t==='air'){const A=AIR[g.s];e.air=true;e.L=A.L;e.sp=A.sp;e.ic=A.ic;e.sub=g.s;(A.pr||[]).forEach(p=>e.p[p]=1)}
 else if(g.t==='deb'){e.k='deb';e.db=g.s;e.L=3;e.ic=DEB[g.s].ic;e.dbT=2;e.stolen=0}
 else if(g.t==='car'){const C=CAR[g.s];e.k='car';e.sub=g.s;e.ic=C.ic;(C.pr||[]).forEach(p=>e.p[p]=1);e.maxhp=e.hp=C.hp*G.hm*(e.p.fort?1.3:1);e.sp=.5/SPD[1]}
 else if(g.t==='boss'){e.k='boss';const bp=G.M.bp;e.bp=bp;e.maxhp=e.hp=(g.final?3000:750)*G.hm*(bp==='fort'||bp==='all'?1.6:1);e.sp=(bp==='fast'?.55:.4)/SPD[1];e.ph=1;e.abT=6;e.fin=!!g.final;e.camoT=0;e.ic='🗿';G.boss=e}
 if(e.k!=='car'&&e.k!=='boss'){e.maxL=e.L;e.hp=lhp(e);if(e.p.cer)e.shell=HPL[e.L]*3*G.hm}
 const [x,y]=posAt(P,e.d);e.x=x;e.y=y;G.en.push(e);return e;
}
function spd(e){return BASESPD*(e.k==='car'||e.k==='boss'?SPD[1]:SPD[e.L])*e.sp}
function camoOf(e){return e.p.camo||(e.k==='boss'&&e.camoT>0)}
function imm(e,dt){if(dt==='pure')return false;return dt==='sharp'&&e.p.iron||dt==='blast'&&e.p.night||dt==='energy'&&e.p.insul||dt==='ice'&&e.p.icep}
function hurt(e,amt,dts,src){
 if(e.dead||amt<=0)return 0;if(e.k==='boss'&&e.inv>0){return 0}
 if(dts&&dts.length&&dts.every(d=>imm(e,d))){if(Math.random()<.05)fxT(e.x,e.y-12,'กัน!','#9ca3af');return 0}
 if(e.vulT>0)amt*=1+e.vul;if(e.vulZ)amt*=1+e.vulZ;if(G.eclipse>0)amt*=1.15;
 e.lastHit=G.t;
 if(e.k==='boss'||e.k==='car'){e.hp-=amt;if(e.hp<=0)kill(e,src);return amt}
 let left=amt;
 while(left>0&&!e.dead){if(e.shell>0){const t=Math.min(left,e.shell);e.shell-=t;left-=t;if(e.shell<=0)fxR(e.x,e.y,14,'#d97706');continue}
  const t=Math.min(left,e.hp);e.hp-=t;left-=t;if(e.hp<=.001){pop(e,src);left*=.5;if(left<.5)break}}
 return amt;
}
function pop(e,src){
 G.gold+=1;if(src&&src.S&&src.S.gold)G.gold+=src.S.gold;
 if(e.L>1){e.L--;e.hp=lhp(e);if(e.p.twins){const c=mkE({t:'n',L:e.L,props:Object.keys(e.p).filter(k=>k!=='twins')},e.P,Math.max(0,e.d-10));c.hm=e.hm;c.hp=lhp(c)}}
 else kill(e,src);
}
function kill(e,src){
 if(e.dead)return;e.dead=true;G.kills++;
 let xp=1;if(e.k==='car'){G.gold+=CAR[e.sub].g;xp=10;const C=CAR[e.sub];
  if(C.kids==='van2'||C.kids==='bus2'){for(let i=0;i<2;i++){const c=mkE({t:'car',s:C.kids==='van2'?'van':'bus'},e.P,Math.max(0,e.d-i*14));}}
  else for(let i=0;i<C.kids[0];i++)mkE({t:'n',L:C.kids[1],props:(C.kids[2]||[]).concat(e.p.fort&&C.kids[2]?[]:[])},e.P,Math.max(0,e.d-i*9));
  fxR(e.x,e.y,30,'#fbbf24');}
 else if(e.k==='boss'){G.gold+=e.fin?800:300;xp=e.fin?100:50;G.boss=null;ban('🏆 ล้มทศธรรมรังสี!','#facc15');fxR(e.x,e.y,60,'#facc15')}
 else if(e.k==='deb'){if(e.stolen){const g=Math.round(e.stolen*1.5);G.gold+=g;fxT(e.x,e.y,`+${g}💰`,'#ffd76a')}}
 if(e.air&&AIR[e.sub]&&AIR[e.sub].kids){for(let i=0;i<3;i++)mkE({t:'n',L:2},e.P,Math.max(0,e.d-i*8))}
 if(src&&src.n)src.kills=(src.kills||0)+xp,evoXp(src,xp);
 G.tw.forEach(t=>{if(t!==src&&t.S.sp==='evo'&&dist(t.x,t.y,e.x,e.y)<t.S.rng)evoXp(t,xp*.5)});
 if(src&&src.S&&src.S.sp==='evo'&&src.lv>=3)cleanse(src.x,src.y,100);
 if(e.k==='n'||e.k==='deb'){}
}
function leak(e){
 e.dead=true;if(G.over)return;let v=e.k==='boss'?(e.fin?99999:60):e.k==='car'?CAR[e.sub].leak:(e.L+(e.k==='deb'?2:0));
 G.lives-=v;G.leakW+=v;G.tw.forEach(t=>{if(t.S.refund){const r=Math.round(v*t.S.refund);if(r>0&&e.k!=='boss'){G.lives+=r;fxT(t.x,t.y-18,`⏳+${r}❤️`,'#a5f3fc')}}if(t.S.rageNova)nova(t,t.S.dmg*4*eff(t,'dmg'),t.S.rng*1.4)});
 fxT(e.x,e.y,`-${v}❤️`,'#f87171');
 if(G.lives<=0){G.lives=0;lose()}
}
function bossStep(e,dt){
 const ph=e.hp<e.maxhp*.33?3:e.hp<e.maxhp*.66?2:1;if(ph>e.ph){e.ph=ph;e.sp*=1.15;ban(`🗿 เฟส ${ph}!`,'#fca5a5')}
 if(e.inv>0)e.inv-=dt;if(e.camoT>0)e.camoT-=dt;
 if(e.bp==='regrow'||e.bp==='all'){if(G.t-e.lastHit>3)e.hp=Math.min(e.maxhp,e.hp+e.maxhp*.01*dt)}
 e.cmT=(e.cmT||12)-dt;if((e.bp==='camo'||e.bp==='dark'||e.bp==='all')&&e.cmT<=0){e.cmT=e.bp==='dark'?7:12;e.camoT=e.bp==='dark'?4:3}
 e.wpT=(e.wpT||10)-dt;if(e.bp==='warp'&&e.wpT<=0){e.wpT=10;e.d=Math.min(e.P.len-40,e.d+60);fxR(e.x,e.y,24,'#8fb3ff')}
 e.abT-=dt;if(e.abT<=0){e.abT=8*Math.pow(.8,e.ph-1);const R=Math.random,a=pick(R,['stun','shield','summon','heal']);
  if(a==='stun'){const r=e.bp==='burn'||e.bp==='all'?180:130;G.tw.forEach(t=>{if(dist(t.x,t.y,e.x,e.y)<r)debuff(t,'sab',e.bp==='burn'?3.5:2.5)});fxR(e.x,e.y,r,'#f87171');fxT(e.x,e.y-30,'💢 ปิดป้อม!','#fca5a5')}
  else if(a==='shield'){e.inv=2;fxT(e.x,e.y-30,'🛡️ ไร้ที่ติ','#fde68a')}
  else if(a==='summon'){const n=(e.bp==='twins'||e.bp==='all'?10:5),props=G.M.bp&&PROP[G.M.bp]?[G.M.bp]:[];for(let i=0;i<n;i++)mkE({t:'n',L:Math.min(5,2+e.ph),props},e.P,Math.max(0,e.d-14-i*8));fxT(e.x,e.y-30,'👥 เรียกลูกน้อง','#fde68a')}
  else{e.hp=Math.min(e.maxhp,e.hp+e.maxhp*.06);fxT(e.x,e.y-30,'💚 ฟื้นพลัง','#86efac')}}
}
function debuff(t,k,dur){if(t.S.sp==='shadow'||t.bf.imm||G.dbImm>0)return;dur*=1-perk('res')*.2;t.db[k]=Math.max(t.db[k]||0,dur)}
function cleanse(x,y,r){G.tw.forEach(t=>{if(dist(t.x,t.y,x,y)<r&&Object.values(t.db).some(v=>v>0)){t.db={};fxT(t.x,t.y-16,'✨','#a7f3d0')}})}
function debStep(e,dt){
 if(e.silT>0)return;e.dbT-=dt;if(e.dbT>0)return;e.dbT=3;
 const near=G.tw.filter(t=>dist(t.x,t.y,e.x,e.y)<85);
 if(e.db==='thief'){if(G.gold>=6){G.gold-=6;e.stolen+=6;fxT(e.x,e.y-14,'-6💰','#fca5a5')}return}
 if(!near.length)return;
 const one=['lull','sab','inf'].includes(e.db),tg=one?[pick(Math.random,near)]:near,map={slack:'slack',smoke:'smoke',lull:'sleep',mag:'mag',sil:'sil',sab:'sab',inf:'inf'},dur={slack:3.5,smoke:3.5,lull:2.5,mag:3.5,sil:4,sab:3,inf:8}[e.db];
 tg.forEach(t=>debuff(t,map[e.db],dur));fxR(e.x,e.y,85,'rgba(190,120,255,.6)');
}
function stepEnemies(dt){
 for(const e of G.en){if(e.dead)continue;
  ['slowT','stunT','confT','vulT','silT'].forEach(k=>{if(e[k]>0)e[k]-=dt});
  if(e.p.regrow&&e.L<e.maxL&&G.t-e.lastHit>2.5&&G.t-e.lastRg>2.5){e.L++;e.hp=lhp(e);e.lastRg=G.t;fxT(e.x,e.y-10,'🌱','#4ade80')}
  if(e.k==='boss')bossStep(e,dt);if(e.k==='deb')debStep(e,dt);
  let v=spd(e);const sl=Math.max(e.slowT>0?e.slowA:0,e.aSlow);v*=1-Math.min(.8,sl);
  if(e.k==='boss'){if(G.tstop>0)v*=.3}else if(G.tstop>0)v=0;
  if(e.held)v=0;if(e.stunT>0)v=0;if(e.confT>0)v=-.5*v;
  e.d=Math.max(0,e.d+v*dt);const [x,y]=posAt(e.P,e.d);e.x=x;e.y=y;e.aSlow=0;e.held=0;e.vulZ=0;e.hid=0;
  if(e.d>=e.P.len)leak(e);}
 G.en=G.en.filter(e=>!e.dead);
}

/* ---------- towers ---------- */
function tdCost(n){const d=TD_DEF[n];return Math.round((d.b.c||ROLE[d.r].c)*(1-perk('cost')*.04))}
function upCost(t,lv){const base=TD_DEF[t.n].b.c||ROLE[TD_DEF[t.n].r].c;let c=base*(lv===2?.7:1.5)*(1-perk('upc')*.05);let disc=0;G.tw.forEach(o=>{if(o!==t&&o.S.aura&&o.S.aura.disc&&dist(o.x,o.y,t.x,t.y)<o.S.rng)disc=Math.max(disc,o.S.aura.disc)});return Math.round(c*(1-disc))}
function applyM(S,m){for(const k in m){const v=m[k];
 if(k==='dtAdd'){if(!S.dt.includes(v))S.dt.push(v)}
 else if(k==='aura'||k==='lnk'){S[k]=Object.assign({},S[k]||{});for(const kk in v)S[k][kk]=(S[k][kk]||0)+v[kk]}
 else if(MULT.includes(k)&&typeof v==='number')S[k]=S[k]===undefined?v:S[k]*v;
 else if(['pierce','bounce','multi','spl','knock','crit','conf','blk','vul','pileMax','pileUse','mineMax','link','airX','beyMax','zn'].includes(k)&&typeof S[k]==='number')S[k]+=v;
 else S[k]=v}}
function recalc(t){
 const d=TD_DEF[t.n],s=t.p.s;let S=JSON.parse(JSON.stringify(Object.assign({},ROLE[d.r],d.b)));
 if(d.b.sp==='glitch'&&t.gl){const R=ROLE[t.gl];S=Object.assign(S,JSON.parse(JSON.stringify(R)),{sp:'glitch'})}
 S.dt=(S.dt||['sharp']).slice();
 if(t.br){const L=d[t.br];if(t.lv>=2&&L[0])applyM(S,L[0].m);if(t.lv>=3&&L[1])applyM(S,L[1].m)}
 if(S.sp==='evo'){const lv=t.lv;if(lv>=2){S.dmg*=1.3;S.rng*=1.15}if(lv>=4){S.multi=(S.multi||0)+1;S.dt=['sharp','blast','energy'];S.camo=1;S.dmg*=1.4}if(lv>=5){S.dmg*=1.3}}
 if(S.grow){const g=Math.min(1,(t.waves||0)*.04);S.dmg*=1+g;S.stam*=1+g}
 S.dmg*=1+(s[1]-3)*.1;S.rng*=(1+(s[2]-3)*.06)*(1+perk('rng')*.04);S.rate*=1+(s[4]-3)*.08;S.crit=(S.crit||0)+.03*s[0];
 if(S.aura){const am=1+(s[3]-3)*.15;['dmg','rate','rng'].forEach(k=>{if(S.aura[k])S.aura[k]*=am})}
 if(perk('radar')&&d.r==='long')S.camo=1;if(t.high){S.rng*=1.2;if(d.r==='long')S.camo=1}
 if(S.ab)S.ab=Object.assign({},S.ab,{cd:+(S.ab.cd*.65).toFixed(1)});if(S.splint)S.splint=Math.round(S.splint*.65);['dog','fem','bro','cleanse','hop'].forEach(k=>{if(S[k])S[k]*=.65});
 if(S.k==='block'){S.stamMax=S.stam;}
 t.S=S;if(t.stam===undefined||t.stam>S.stam)t.stam=S.stam;
}
function mkT(n,x,y){const t={id:G.id++,n,p:PP(n),x,y,hx:x,hy:y,lv:1,br:null,cd:0,abT:3,tm:0,spent:tdCost(n),kills:0,xp:0,db:{},bf:{},ko:0,marks:[[x,y]],ang:0,waves:0,ramp:{id:0,n:0},lk:[],fem:[]};
 if(TD_DEF[n].b.sp==='glitch')t.gl='normal';
 t.high=onHigh(x,y);recalc(t);
 if(t.S.onPath||t.S.sp==='patrol'){const np=nearPath(x,y);t.P=np.P;t.pd=np.d;t.dir=1}
 if(t.S.sp==='spirit')linkSpirit(t);
 G.tw.push(t);return t}
function onHigh(x,y){return (G.M.high||[]).some(h=>dist(x,y,h[0],h[1])<h[2])}
function linkSpirit(t){const c=G.tw.filter(o=>o!==t&&o.S.sp!=='spirit').sort((a,b)=>dist(a.x,a.y,t.x,t.y)-dist(b.x,b.y,t.x,t.y));t.lk=c.slice(0,t.S.link||1).filter(o=>dist(o.x,o.y,t.x,t.y)<90).map(o=>o.id)}
function evoXp(t,x){if(!t.S||t.S.sp!=='evo')return;t.xp+=x;const lv=EVO.filter(v=>t.xp>=v).length;if(lv>t.lv){t.lv=Math.min(5,lv);recalc(t);fxT(t.x,t.y-24,`😤 Lv${t.lv}!`,'#fde68a');fxR(t.x,t.y,30,'#fde68a');if(G.sel===t)panel()}}
function placeOk(n,x,y){
 const d=TD_DEF[n],b=Object.assign({},ROLE[d.r],d.b);
 if(x<TR||y<TR||x>W-TR||y>H-TR)return 'นอกพื้นที่';
 for(const o of G.M.obs)if(x>o[0]-TR&&x<o[0]+o[2]+TR&&y>o[1]-TR&&y<o[1]+o[3]+TR)return 'มีของขวาง';
 for(const l of G.M.lava||[])if(dist(x,y,l[0],l[1])<l[2]+TR)return 'ลาวา!';
 for(const r of G.M.rails||[])if(Math.abs(y-r)<18+TR)return 'ทางรถไฟ';
 for(const t of G.tw)if(dist(t.x,t.y,x,y)<TR*2-2)return 'ชิดป้อมอื่น';
 const inW=(G.M.water||[]).some(w=>x>w[0]&&x<w[0]+w[2]&&y>w[1]&&y<w[1]+w[3]);
 if(b.wat==='only'&&!inW)return 'ต้องวางบนน้ำ 🌊';if(inW&&!b.wat&&b.place!=='any')return 'วางบนน้ำไม่ได้';
 const np=nearPath(x,y);
 if(b.onPath){if(np.dd>PW/2)return 'ต้องวางบนทางเดิน'}
 else if(b.place==='any'){}
 else if(np.dd<PW/2+TR-3)return 'วางบนทางไม่ได้';
 if(b.place==='link'&&!G.tw.some(t=>t.S.sp!=='spirit'&&dist(t.x,t.y,x,y)<90))return 'ต้องวางใกล้ป้อมอื่น';
 return '';
}
function eff(t,k){const S=t.S,bf=t.bf;
 if(k==='dmg')return (1+(bf.dmg||0)+(G.concert>0?.3:0)+(G.gDmg||0))*(t.db.inf>0?.8:1)*(t.unsp>0||S.splintPerm?3:1)*(t.mim&&t.mim.k==='boss'?3:1);
 if(k==='rate'){let r=(1+(bf.rate||0))*(t.db.slack>0?.6:1)*(t.rageT>0?S.ab.x:1)*(t.drillT>0?2:1)*(t.unsp>0||S.splintPerm?1.5:1);if(S.rateRamp)r*=1+Math.min(S.rateRamp-1,t.ramp.n*.05);if(S.flow)r*=1+(t.flow||0);return r}
 if(k==='rng'){let r=(1+(bf.rng||0))*(t.db.smoke>0?.7:1);if(G.M.ev==='dark'&&!G.M.lamps.some(l=>dist(l[0],l[1],t.x,t.y)<90))r*=.7;return r}}
function canSee(t,e){if(e.hid)return false;if(camoOf(e)&&!(t.S.camo||t.bf.camo))return false;if(e.air&&!(t.S.air||t.bf.air)||e.air&&t.S.noAir)return false;return true}
const TMODE=['หน้าสุด','ท้ายสุด','แข็งสุด','ใกล้สุด'];
function targets(t,x,y,r){const L=G.en.filter(e=>!e.dead&&canSee(t,e)&&dist(x,y,e.x,e.y)<=r+8);
 const m=t.tm;L.sort(m===0?(a,b)=>b.d/b.P.len-a.d/a.P.len:m===1?(a,b)=>a.d/a.P.len-b.d/b.P.len:m===2?(a,b)=>tough(b)-tough(a):(a,b)=>dist(x,y,a.x,a.y)-dist(x,y,b.x,b.y));
 if(t.S.sp==='evo'&&t.lv>=3)L.sort((a,b)=>(b.k==='deb')-(a.k==='deb'));return L}
function tough(e){return e.k==='boss'?1e6+e.hp:e.k==='car'?1e5+e.hp:e.L*100+e.hp+(e.shell||0)}
function hitE(t,e,mult,o){
 const S=t.S;if(t.db.mag>0&&Math.random()<.3){fxT(e.x,e.y-10,'พลาด','#c4b5fd');return}
 let d=S.dmg*eff(t,'dmg')*(mult||1);
 if(e.air&&S.airX)d*=S.airX;if((e.shell>0||e.p.cer)&&S.shellX)d*=S.shellX;if(e.p.fort&&S.fortX)d*=S.fortX;if((e.k==='car'||e.k==='boss')&&S.carX)d*=S.carX;
 if(S.scale)d*=1+S.scale*e.L;if(S.rage){const lost=1-G.lives/G.maxLives;d*=1+Math.max(S.rageMin||0,Math.min(1,lost*S.rage))}
 if(S.ramp){if(t.ramp.id===e.id)t.ramp.n++;else t.ramp={id:e.id,n:0};d*=1+Math.min(S.ramp-1,t.ramp.n*.08)}else if(S.rateRamp){if(t.ramp.id===e.id)t.ramp.n++;else t.ramp={id:e.id,n:0}}
 if(S.sp==='evo'){const m=Math.floor(Math.random()*3);if(m===0){d*=1.8}else if(m===1){e.slowA=Math.max(e.slowA,.3);e.slowT=1}}
 if(S.sp==='dice'){let r=1+Math.floor(Math.random()*6);r=Math.max(r,S.dmin||1);d*=r;if(r===6){if(S.djack){nova2(t,e.x,e.y,50,d*10);fxT(e.x,e.y-14,'🎲 JACKPOT','#fde68a')}if(S.d6g)G.gold+=S.d6g}fxT(e.x,e.y-12,'⚀⚁⚂⚃⚄⚅'[r-1],'#fff')}
 let crit=false;if(Math.random()<S.crit){d*=S.critX||2;crit=true}
 if(S.suit){const s=Math.floor(Math.random()*4);t.suits=(t.suits||'')+s;if(s===0)d*=1.3;else if(s===1)stunE(e,.4);else if(s===2)G.gold+=1;else{e.slowA=Math.max(e.slowA,.3);e.slowT=1}
  if(S.royal&&/0123|1230|2301|3012/.test(t.suits.slice(-4))){t.suits='';G.en.forEach(x=>hurt(x,40*G.hm,['pure'],t));ban('🃏 ROYAL FLUSH!','#fde68a')}t.suits=t.suits.slice(-6)}
 if(S.joker&&Math.random()<.15){delete e.p.camo;delete e.p.regrow;d*=2}
 if(S.sp==='glitch'&&S.del&&Math.random()<S.del&&e.k==='n')pop(e,t);
 hurt(e,d,o&&o.dt||S.dt,t);if(crit)fxT(e.x,e.y-14,'!','#fde047');
 if(e.dead)return;
 const isIce=(S.dt||[]).includes('ice'),iceImm=isIce&&e.p.icep,cm=e.k==='boss'?.3:e.k==='car'?.5:1;
 if(S.slow&&!iceImm){e.slowA=Math.max(e.slowA,S.slow[0]);e.slowT=Math.max(e.slowT,S.slow[1]*cm)}
 if(S.stun&&Math.random()<S.stun[0]&&!iceImm)stunE(e,S.stun[1]*(S.stunX||1));
 if(S.beat){t.bt=(t.bt||0)+1;if(t.bt%S.beat===0)stunE(e,.5)}
 if(S.conf&&Math.random()<S.conf&&e.k!=='boss')e.confT=.8*cm;
 if(S.knock&&e.k!=='boss')e.d=Math.max(0,e.d-S.knock*cm);
 if(S.vul){e.vul=Math.max(e.vul,S.vul);e.vulT=3}
 if(S.strip==='camo'&&e.k!=='boss')delete e.p.camo;if(S.strip==='regrow')delete e.p.regrow;
 if(S.ground&&e.air){e.air=false;stunE(e,.6)}
 if(S.mim==='car'||t.mim&&t.mim.k==='car')nova2(t,e.x,e.y,40,d*.5);
}
function stunE(e,dur){const cm=e.k==='boss'?.3:e.k==='car'?.5:1;e.stunT=Math.max(e.stunT,dur*cm)}
function nova(t,dmg,r){G.en.forEach(e=>{if(!e.dead&&canSee(t,e)&&dist(t.x,t.y,e.x,e.y)<r)hurt(e,dmg,t.S.dt,t)});fxR(t.x,t.y,r,'#fca5a5')}
function nova2(t,x,y,r,dmg,dts){G.en.forEach(e=>{if(!e.dead&&(!camoOf(e)||t.S.camo)&&(!e.air||t.S.air)&&dist(x,y,e.x,e.y)<r)hurt(e,dmg,dts||t.S.dt,t)});fxR(x,y,r,'#fdba74')}
function splash(t,x,y,exclude,d){G.en.forEach(e=>{if(e!==exclude&&!e.dead&&(!e.air||t.S.air)&&(!camoOf(e)||t.S.camo)&&dist(x,y,e.x,e.y)<t.S.spl)hitE(t,e,.6*(d||1))});fxR(x,y,t.S.spl,'rgba(253,186,116,.8)')}
function randPathPt(t,r){for(let i=0;i<16;i++){const P=pick(Math.random,G.paths),d=Math.random()*P.len,[x,y]=posAt(P,d);if(dist(x,y,t.x,t.y)<r&&x>0&&x<W&&y>0&&y<H)return [x,y]}return null}
function spawnAlly(t,type,n){
 const np=nearPath(t.x,t.y);if(!np.P)return;const A={fem:{ic:'♀',hp:t.S.femHp||100,dmg:2.5,rate:2*(t.S.femX||1),r:60,c:'#f9a8d4'},dog:{ic:'🐶',hp:40,dmg:12,rate:1.5,r:22},bro:{ic:'👬',hp:60,dmg:5,rate:1.5,r:30},troop:{ic:'🪖',hp:80,dmg:3,rate:3,r:70},bey:{ic:'🌀',hp:60,dmg:t.S.dmg,rate:4,r:16}}[type];
 for(let i=0;i<(n||1);i++){const [x,y]=posAt(np.P,np.d);G.al.push(Object.assign({P:np.P,d:np.d+i*8,x,y,cd:0,src:t,type,mhp:A.hp},A,{hp:A.hp*(type==='dog'&&t.S.dogN?1.5:1)}))}
}
function fire(t,L,ox,oy){
 const S=t.S,x=ox??t.x,y=oy??t.y,nm=1+(S.multi||0)+(t.bf.pierce&&S.k!=='proj'?t.bf.pierce:0);
 switch(S.k){
  case 'proj':for(let i=0;i<nm;i++){const e=L[i%L.length];G.pj.push({x,y,e,tx:e.x,ty:e.y,t,sp:420,b:(S.bounce||0),pr:(S.pierce||1)+(t.bf.pierce||0),hit:[],kind:'p'})}break;
  case 'hit':case 'beam':for(let i=0;i<Math.min(nm,L.length);i++){const e=L[i];hitE(t,e);let px=S.pierce||0;if(px>0){const dx=e.x-x,dy=e.y-y,l=Math.hypot(dx,dy)||1;G.en.filter(o=>o!==e&&!o.dead&&canSee(t,o)).forEach(o=>{if(px<=0)return;const [dd,f]=segDist(o.x,o.y,[x,y],[x+dx/l*S.rng*eff(t,'rng')*1.2,y+dy/l*S.rng*eff(t,'rng')*1.2]);if(dd<12){hitE(t,o,.8);px--}})}
    if(S.bounce)bounceChain(t,e,S.bounce);
    G.fx.push({k:'line',x1:x,y1:y,x2:e.x,y2:e.y,c:S.k==='beam'?beamCol(t):'#fff',w:S.k==='beam'?3:1.5,life:S.k==='beam'?.12:.08})}break;
  case 'melee':{const n=Math.max(nm,(S.pierce||1));let hv=0;if(S.combo){t.cmb=(t.cmb||0)+1;if(t.cmb%S.combo===0)hv=1}if(S.flow)t.flow=Math.min(1,(t.flow||0)+.035);
   if(hv){const e=L[0];hitE(t,e,S.comboX);if(e.k!=='boss')e.d=Math.max(0,e.d-12);G.en.forEach(o=>{if(o!==e&&!o.dead&&!o.air&&dist(o.x,o.y,e.x,e.y)<24)hitE(t,o,S.comboX*.4)});G.fx.push({k:'hitfx',x:e.x,y:e.y-6,ic:'💥',life:.25})}
   for(let i=hv;i<Math.min(n,L.length);i++){hitE(t,L[i]);if(S.spl)splash(t,L[i].x,L[i].y,L[i]);if(S.bounce)bounceChain(t,L[i],S.bounce)}G.fx.push({k:'hitfx',x:L[0].x,y:L[0].y,ic:TD_DEF[t.n].ic,life:.2});break}
  case 'pulse':L.forEach(e=>hitE(t,e));fxR(x,y,S.rng*eff(t,'rng'),'rgba(147,197,253,.7)');break;
  case 'cone':{const a0=Math.atan2(L[0].y-y,L[0].x-x);L.forEach(e=>{let da=Math.abs(Math.atan2(e.y-y,e.x-x)-a0);if(da>Math.PI)da=2*Math.PI-da;if(da<.6)hitE(t,e)});G.fx.push({k:'cone',x,y,a:a0,r:S.rng*eff(t,'rng'),life:.15});break}
  case 'lob':G.pj.push({x,y,sx:x,sy:y,tx:L[0].x,ty:L[0].y,t,kind:'lob',T:0,dur:.55});break;
  case 'boom':for(let i=0;i<nm;i++){const e=L[i%L.length],a=Math.atan2(e.y-y,e.x-x)+(i-(nm-1)/2)*.25;G.pj.push({x,y,ox:x,oy:y,a,t,kind:'boom',T:0,R:S.rng*eff(t,'rng')*1.1,hit:[],pr:S.pierce||3})}break;
 }
}
function beamCol(t){return {'พีรภาพ':'#a5b4fc','นันทวัชร์':'#fca5a5','ทศธรรมรังสี':'#fde68a','ณดณ':'#fde68a'}[t.n]||'#93c5fd'}
function bounceChain(t,e,n){let cur=e;const hit=[e];for(let i=0;i<n;i++){const nx=G.en.filter(o=>!o.dead&&!hit.includes(o)&&canSee(t,o)&&dist(o.x,o.y,cur.x,cur.y)<80).sort((a,b)=>dist(a.x,a.y,cur.x,cur.y)-dist(b.x,b.y,cur.x,cur.y))[0];if(!nx)break;G.fx.push({k:'line',x1:cur.x,y1:cur.y,x2:nx.x,y2:nx.y,c:'#fde68a',w:1.5,life:.1});hitE(t,nx,.8);hit.push(nx);cur=nx}}
function ability(t,L){
 const A=t.S.ab,S=t.S,r=S.rng*eff(t,'rng');if(!A||t.db.sil>0)return false;
 const inR=()=>G.en.filter(e=>!e.dead&&canSee(t,e)&&dist(t.x,t.y,e.x,e.y)<r);
 switch(A.k){
  case 'blow':{const l=inR();if(!l.length)return false;l.forEach(e=>{if(e.k!=='boss')e.d=Math.max(0,e.d-A.px*(e.k==='car'?.5:1));if(t.n==='ณดณ')e.confT=.8});fxR(t.x,t.y,r,'#a5f3fc');return true}
  case 'kick':{if(!L.length)return false;const e=L[0];hitE(t,e,A.x);let n=A.p;G.en.filter(o=>o!==e&&!o.dead&&dist(o.x,o.y,e.x,e.y)<60).forEach(o=>{if(n-->0)hitE(t,o,A.x*.5)});fxT(e.x,e.y-16,'⚽ ฟรีคิก!','#fde68a');return true}
  case 'mapdmg':{if(!G.en.length)return false;G.en.forEach(e=>{if(!e.dead)hurt(e,A.d*G.hm*eff(t,'dmg'),['pure'],t)});ban(TD_DEF[t.n].ic+' '+(t.n==='ทศธรรมรังสี'?'PERFECT':'แสงสวรรค์'),'#fde68a');return true}
  case 'rage':if(!L.length)return false;t.rageT=A.t;fxT(t.x,t.y-20,'💢','#f87171');return true;
  case 'barrage':{if(!inR().length)return false;t.barT=A.t;t.barOn=1;fxT(t.x,t.y-20,'🥋 FINAL BARRAGE','#fde68a');return true}
  case 'freeze':{let l=inR();if(A.zone)l=G.en.filter(e=>dist(e.x,e.y,t.x,t.y)<S.zone);if(!l.length)return false;l.forEach(e=>{if(!A.pure&&e.p.icep)return;stunE(e,A.t)});fxR(t.x,t.y,A.zone?S.zone:r,'#bae6fd');return true}
  case 'swap':{const l=inR().filter(e=>e.k!=='boss'&&(A.car||e.k!=='car')).sort((a,b)=>b.d-a.d).slice(0,A.n);if(!l.length)return false;l.forEach(e=>{e.d=Math.max(0,e.d-150);fxT(e.x,e.y-10,'🎭','#fff')});return true}
  case 'airstun':{const l=G.en.filter(e=>e.air&&!e.dead);if(!l.length)return false;l.forEach(e=>{stunE(e,A.t);hurt(e,A.d*G.hm,['pure'],t)});ban('🕊️ สันติภาพ','#e0f2fe');return true}
  case 'nova':{const rr=A.r||r;if(!G.en.some(e=>dist(e.x,e.y,t.x,t.y)<rr))return false;nova2(t,t.x,t.y,rr,A.d*eff(t,'dmg')*(1+G.hm*.3),S.dt);return true}
  case 'drill':G.tw.forEach(o=>{if(dist(o.x,o.y,t.x,t.y)<r)o.drillT=A.t});fxR(t.x,t.y,r,'#fde68a');return true;
  case 'concert':G.concert=A.t;ban('🎵 คอนเสิร์ต! ดาเมจ +30%','#f0abfc');return true;
  case 'tstop':if(!G.en.length)return false;G.tstop=A.t;ban('⏸️ หยุดเวลา','#c4b5fd');return true;
  case 'carpet':{const l=G.en.filter(e=>!e.dead&&canSee(t,e));if(!l.length)return false;for(let i=0;i<A.n;i++){const e=l[i%l.length];G.pj.push({x:e.x,y:-20,sx:e.x,sy:-20,tx:e.x+(Math.random()-.5)*30,ty:e.y,t,kind:'lob',T:-i*.12,dur:.6})}return true}
  case 'eclipse':if(!G.en.length)return false;G.eclipse=A.t;G.en.forEach(e=>{if(e.k!=='boss')e.confT=A.t;hurt(e,A.d*eff(t,'dmg'),['pure'],t)});ban('🌑 สุริยคราส','#a78bfa');return true;
  case 'grenade':{if(!L.length)return false;G.pj.push({x:t.x,y:t.y,sx:t.x,sy:t.y,tx:L[0].x,ty:L[0].y,t,kind:'lob',T:0,dur:.5,spl:40,mult:A.d/S.dmg});return true}
  case 'troops':spawnAlly(t,'troop',A.n);return true;
  case 'rewind':{const l=A.all?G.en.filter(e=>!e.dead):inR();if(!l.length)return false;l.forEach(e=>{e.d=Math.max(0,e.d-A.px*(e.k==='boss'?.3:e.k==='car'?.5:1))});fxR(t.x,t.y,A.all?400:r,'#a5f3fc');fxT(t.x,t.y-20,'⏳ ย้อน!','#a5f3fc');return true}
  case 'beystorm':if(!G.en.length)return false;spawnAlly(t,'bey',A.n);fxT(t.x,t.y-20,'🌀 LET IT RIP!','#a5f3fc');return true;
  case 'field':if(!G.en.some(e=>dist(e.x,e.y,t.x,t.y)<r))return false;t.fld={n:8,t:0};fxT(t.x,t.y-20,'🏥 เข้า Field','#86efac');return true;
  case 'crash':{const l=inR().filter(e=>e.k==='n'||e.k==='deb');if(!l.length)return false;l.forEach(e=>pop(e,t));fxR(t.x,t.y,r,'#67e8f9');return true}
 }return false;
}
function stepTowers(dt){
 G.gDmg=0;G.tw.forEach(t=>{t.bf={};if(t.S.globalDmg)G.gDmg+=t.S.globalDmg});
 for(const t of G.tw){const S=t.S;
  if(S.aura&&!(S.k==='block'&&t.ko>0)){const r=S.rng*eff(t,'rng');G.tw.forEach(o=>{if(o!==t&&dist(o.x,o.y,t.x,t.y)<r)for(const k in S.aura)o.bf[k]=Math.max(o.bf[k]||0,S.aura[k])})}
  if(S.auraAir)G.tw.forEach(o=>{if(dist(o.x,o.y,t.x,t.y)<S.rng*1.2)o.bf.air=1});
  if(S.sp==='spirit'){t.lk=t.lk.filter(id=>G.tw.some(o=>o.id===id));if(!t.lk.length)linkSpirit(t);t.lk.forEach(id=>{const o=G.tw.find(o=>o.id===id);if(o)for(const k in S.lnk)o.bf[k]=(o.bf[k]||0)+S.lnk[k]})}
  if(S.sp==='shadow'&&S.dark)G.tw.forEach(o=>{if(t.marks.some(m=>dist(m[0],m[1],o.x,o.y)<70))o.bf.dmg=(o.bf.dmg||0)+.15})}
 for(const t of G.tw){const S=t.S;
  for(const k in t.db)if(t.db[k]>0)t.db[k]-=dt;
  ['rageT','barT','drillT','unsp','ko'].forEach(k=>{if(t[k]>0)t[k]-=dt});if(t.flow>0&&!G.en.some(e=>dist(e.x,e.y,t.x,t.y)<S.rng*1.2))t.flow=Math.max(0,t.flow-.5*dt);
  if(t.barOn&&!(t.barT>0)){t.barOn=0;if(S.finisher){nova2(t,t.x,t.y,S.rng*eff(t,'rng'),S.dmg*eff(t,'dmg')*S.finisher,S.dt);fxT(t.x,t.y-24,'💥 เคนโป!','#fde68a')}}
  if(t.db.inf>0){t.infT=(t.infT||0)-dt;if(t.infT<=0){t.infT=3;const o=G.tw.find(o=>o!==t&&!(o.db.inf>0)&&dist(o.x,o.y,t.x,t.y)<60);if(o)debuff(o,'inf',5)}}
  if(S.cleanse){t.clT=(t.clT||S.cleanse)-dt;if(t.clT<=0){t.clT=S.cleanse;cleanse(t.x,t.y,S.rng*eff(t,'rng'))}}
  if(t.db.sleep>0||t.db.sab>0)continue;
  let ox=t.x,oy=t.y;const r=S.rng*eff(t,'rng');
  // specials
  if(S.sp==='fly'){t.ang+=dt*(1.1);const R=S.loop;ox=t.x+Math.cos(t.ang)*R;oy=t.y+Math.sin(t.ang*(t.br==='A'?2:1))*R*(t.br==='A'?.6:1);t.fx=ox;t.fy=oy}
  if(S.sp==='patrol'&&t.P){t.pd+=t.dir*30*dt;const d0=nearPath(t.hx,t.hy).d;if(Math.abs(t.pd-d0)>S.pat)t.dir*=-1;[ox,oy]=posAt(t.P,Math.max(0,Math.min(t.P.len,t.pd)));t.x=ox;t.y=oy}
  if(S.sp==='flag'){const zr=S.zone;G.en.forEach(e=>{if(!e.dead&&dist(e.x,e.y,t.x,t.y)<zr){e.aSlow=Math.max(e.aSlow,S.zslow);hurt(e,S.zdps*dt*eff(t,'dmg'),['pure'],t);if(S.zvul)e.vulZ=S.zvul}})}
  if(S.sp==='shadow'){t.hopT=(t.hopT||S.hop)-dt;if(S.dark)G.en.forEach(e=>{if(t.marks.some(m=>dist(m[0],m[1],e.x,e.y)<70))e.aSlow=Math.max(e.aSlow,.2)});
   if(t.hopT<=0){t.hopT=S.hop;let best=t.marks[0],bn=-1;t.marks.forEach(m=>{const c=G.en.filter(e=>!e.air&&dist(e.x,e.y,m[0],m[1])<80).length;if(c>bn){bn=c;best=m}});if(best[0]!==t.x||best[1]!==t.y){fxR(t.x,t.y,16,'#6d28d9');t.x=best[0];t.y=best[1];fxR(t.x,t.y,16,'#6d28d9')}
    if(S.assn){const v=G.en.find(e=>!e.dead&&e.k==='n'&&e.L<=3&&dist(e.x,e.y,t.x,t.y)<r);if(v){kill(v,t);fxT(v.x,v.y-10,'🌑','#c4b5fd')}}}}
  if(S.sp==='copy'){t.cpT=(t.cpT||0)-dt;if(t.cpT<=0){t.cpT=1;const o=G.tw.filter(o=>o!==t&&o.S.sp!=='copy'&&!['aura','none','block'].includes(o.S.k)&&dist(o.x,o.y,t.x,t.y)<S.rng).sort((a,b)=>b.spent-a.spent)[0];t.cp=o?o.id:0;
    if(o){const c=S.copy,O=o.S;Object.assign(t.S,{k:O.k,dmg:O.dmg*c,rate:O.rate,rng:Math.max(O.rng,60),dt:O.dt.slice(),pierce:O.pierce,bounce:O.bounce,multi:O.multi,spl:O.spl,slow:O.slow,stun:O.stun,air:O.air,airX:O.airX,pileMax:O.pileMax,pileUse:O.pileUse,mineMax:O.mineMax});if(S.copyCA){t.S.camo=O.camo;t.S.air=O.air}if(S.copyAb)t.S.ab=O.ab}else{t.S.k='none'}}}
  if(S.sp==='mimic'){if(t.mim){t.mim.T-=dt;if(t.mim.T<=0)t.mim=null}if(!t.mim){const e=G.en.find(e=>!e.dead&&['boss','deb','car'].includes(e.k)&&dist(e.x,e.y,t.x,t.y)<r*1.5);if(e){t.mim={k:e.k,T:S.mimT||8};fxT(t.x,t.y-20,'📚 ก๊อป '+e.ic,'#fde68a')}}
   if(t.mim&&t.mim.k==='deb')G.en.forEach(e=>{if(dist(e.x,e.y,t.x,t.y)<r)e.aSlow=Math.max(e.aSlow,.4)})}
  if(S.sp==='spirit'){t.spT=(t.spT||0)-dt;const o=G.tw.find(o=>o.id===t.lk[0]);if(o){t.sx=o.x+12;t.sy=o.y-14;if(t.spT<=0){const e=targets(t,o.x,o.y,Math.max(70,o.S.rng*.7))[0];if(e){t.spT=1/3;hitE(t,e,S.sdmg/Math.max(.01,S.dmg),{dt:['pure']});G.fx.push({k:'hitfx',x:e.x,y:e.y,ic:'👊',life:.15})}}}continue}
  if(S.sp==='eco'){}
  if(S.sp==='bey'){t.byT=(t.byT??1)-dt;if(t.byT<=0&&G.en.length){t.byT=S.bey;if(G.al.filter(a=>a.src===t).length<S.beyMax)spawnAlly(t,'bey')}}
  if(S.sp==='zone'){t.zT=(t.zT??1.5)-dt;if(t.zT<=0){const L=targets(t,t.x,t.y,r).slice(0,S.zn);if(L.length){t.zT=S.zcd;L.forEach(e=>{const [x,y]=posAt(e.P,Math.min(e.P.len,e.d+spd(e)*.8*(e.slowT>0?1-e.slowA:1)));G.zones.push({x,y,r:S.zr,t:.8,src:t})})}}
   if(t.fld){t.fld.t-=dt;if(t.fld.t<=0){t.fld.n--;t.fld.t=.5;for(let j=0;j<3;j++){const p=randPathPt(t,r);if(p)G.zones.push({x:p[0],y:p[1],r:S.zr+4,t:.8,src:t})}if(t.fld.n<=0)t.fld=null}}}
  if(S.dog){t.dogT=(t.dogT??S.dog)-dt;if(t.dogT<=0&&G.en.length){t.dogT=S.dog;spawnAlly(t,'dog',S.dogN||1)}}
  if(S.fem){t.femT=(t.femT??S.fem)-dt;if(t.femT<=0&&G.en.length){t.femT=S.fem;if(G.al.filter(a=>a.src===t).length<(S.femMax||3))spawnAlly(t,'fem')}}
  if(S.bro){t.broT=(t.broT??S.bro)-dt;if(t.broT<=0&&G.en.length){t.broT=S.bro;spawnAlly(t,'bro',S.broN||1)}}
  if(S.sp==='evo'&&t.lv>=3){t.evT=(t.evT??10)-dt;if(t.evT<=0){t.evT=10;cleanse(t.x,t.y,r*1.5)}}
  if(S.sp==='evo'&&t.lv>=5){t.rfT=(t.rfT??20)-dt;if(t.rfT<=0&&G.en.length){t.rfT=20;G.en.forEach(e=>{if(e.k!=='boss'){delete e.p.camo;delete e.p.regrow}hurt(e,60*G.hm,['pure'],t)});G.dbImm=5;ban('😤 ROYAL FLUSH · พายุอารมณ์','#fde68a')}}
  if(S.splint&&!S.splintPerm){t.spl2=(t.spl2??S.splint)-dt;if(t.spl2<=0&&G.en.some(e=>dist(e.x,e.y,t.x,t.y)<60)){t.spl2=S.splint;t.unsp=10;fxT(t.x,t.y-20,'🦯 ถอดเฝือก!','#fde68a')}}
  // blocker
  if(S.k==='block'){if(t.ko>0)continue;const near=G.en.filter(e=>!e.dead&&!e.air&&(e.k==='n'||e.k==='deb'||S.heavy)&&dist(e.x,e.y,t.x,t.y)<PW/2+10).sort((a,b)=>b.d-a.d).slice(0,S.blk);
   let drain=0;near.forEach(e=>{e.held=1;drain+=e.k==='car'?20:e.k==='boss'?60:e.L*3;if(S.thorn)hurt(e,e.L*2*dt,['pure'],t);if(S.vul){e.vul=Math.max(e.vul,S.vul);e.vulT=1}});
   if(t.unsp>0||S.splintPerm)drain=0;t.stam-=drain*dt;if(!near.length)t.stam=Math.min(S.stamMax,t.stam+S.stamMax*.08*(S.regen||1)*dt);
   if(t.stam<=0){if(S.revive&&!t.revUsed){t.revUsed=1;t.stam=S.stamMax;fxT(t.x,t.y-20,'💪 ไม่ตาย!','#86efac')}else{t.ko=5;t.stam=S.stamMax*.5;fxT(t.x,t.y-20,'😵 หมดแรง','#fca5a5');continue}}
   if(S.push){t.pushT=(t.pushT||S.push)-dt;if(t.pushT<=0&&near.length){t.pushT=S.push;near.forEach(e=>e.d=Math.max(0,e.d-30))}}
   if(S.ab){t.abT-=dt;if(t.abT<=0&&ability(t,near))t.abT=S.ab.cd}
   t.cd-=dt;if(t.cd<=0&&near.length){t.cd=1/(S.rate*eff(t,'rate'));near.forEach(e=>hitE(t,e));G.fx.push({k:'hitfx',x:near[0].x,y:near[0].y,ic:TD_DEF[t.n].ic,life:.2})}continue}
  if(S.sp==='call'){t.cd-=dt;if(t.cd<=0){const l=G.en.filter(e=>!e.dead&&canSee(t,e));if(l.length){t.cd=1/(S.rate*eff(t,'rate'));let best=l[0],bc=0;l.forEach(e=>{const c=l.filter(o=>dist(o.x,o.y,e.x,e.y)<S.spl).length;if(c>bc){bc=c;best=e}});G.pj.push({x:best.x,y:-20,sx:best.x,sy:-20,tx:best.x,ty:best.y,t,kind:'lob',T:0,dur:.7})}}
   if(S.ab){t.abT-=dt;if(t.abT<=0&&ability(t,[]))t.abT=S.ab.cd}continue}
  if(S.silDeb)G.en.forEach(e=>{if(e.k==='deb'&&dist(e.x,e.y,t.x,t.y)<r)e.silT=.5});
  if(S.auraSlow)G.en.forEach(e=>{if(dist(e.x,e.y,t.x,t.y)<r&&!e.p.icep)e.aSlow=Math.max(e.aSlow,S.auraSlow)});
  if(S.sleepy){t.slpT=(t.slpT??8)-dt;if(t.slpT<=0){if(!t.asleep){t.asleep=2;t.slpT=2;fxT(t.x,t.y-18,'💤','#c4b5fd')}else{t.asleep=0;t.slpT=8;t.wakeN=S.wakeN||1;t.wakeX=S.wake||1}}if(t.asleep)continue}
  if(S.k==='mine'||S.k==='pile'){t.cd-=dt;const mine=G.mines.filter(m=>m.t===t);const max=S.k==='mine'?S.mineMax:S.pileMax;if(t.cd<=0&&mine.length<max){const p=randPathPt(t,r);if(p){t.cd=1/(S.rate*eff(t,'rate'));G.mines.push({x:p[0],y:p[1],t,k:S.k,u:S.k==='pile'?S.pileUse:1})}}}
  else if(S.k!=='aura'&&S.k!=='none'){
   const L=targets(t,ox,oy,r);
   if(S.ab&&S.ab.k!=='tstop'||S.ab&&S.ab.k==='tstop'){t.abT-=dt;if(t.abT<=0&&ability(t,L))t.abT=S.ab.cd}
   if(t.barT>0){t.bcd=(t.bcd||0)-dt;if(t.bcd<=0){t.bcd=.1;G.en.forEach(e=>{if(!e.dead&&canSee(t,e)&&dist(e.x,e.y,t.x,t.y)<r)hitE(t,e,.8)});G.fx.push({k:'hitfx',x:t.x+(Math.random()-.5)*40,y:t.y+(Math.random()-.5)*40,ic:'👊',life:.15})}}
   t.cd-=dt;if(t.cd<=0&&L.length){t.cd=1/(S.rate*eff(t,'rate'));if(t.wakeN){const n=t.wakeN;t.wakeN=0;for(let i=0;i<n;i++)fire(t,L,ox,oy)}else fire(t,L,ox,oy);t.wakeX=1}
  }else if(S.ab){t.abT-=dt;if(t.abT<=0&&ability(t,[]))t.abT=S.ab.cd}
 }
}
function stepProj(dt){
 for(const p of G.pj){
  if(p.kind==='p'){if(p.e&&!p.e.dead){p.tx=p.e.x;p.ty=p.e.y}const dx=p.tx-p.x,dy=p.ty-p.y,l=Math.hypot(dx,dy);
   if(l<10){if(p.e&&!p.e.dead&&!p.hit.includes(p.e)){hitE(p.t,p.e,p.t.wakeX||1);p.hit.push(p.e);if(p.t.S.spl)splash(p.t,p.e.x,p.e.y,p.e);
     p.pr--;if(p.b>0||p.pr>0){const nx=G.en.filter(o=>!o.dead&&!p.hit.includes(o)&&canSee(p.t,o)&&dist(o.x,o.y,p.x,p.y)<90).sort((a,b)=>dist(a.x,a.y,p.x,p.y)-dist(b.x,b.y,p.x,p.y))[0];if(nx){p.e=nx;if(p.b>0)p.b--;continue}}}
    p.dead=1;continue}
   p.x+=dx/l*p.sp*dt;p.y+=dy/l*p.sp*dt;p.life=(p.life||0)+dt;if(p.life>2)p.dead=1}
  else if(p.kind==='lob'){p.T+=dt;if(p.T<0)continue;const f=Math.min(1,p.T/p.dur);p.x=p.sx+(p.tx-p.sx)*f;p.y=p.sy+(p.ty-p.sy)*f-Math.sin(f*Math.PI)*40;
   if(f>=1){p.dead=1;const t=p.t,r=p.spl||t.S.spl||40;G.en.forEach(e=>{if(!e.dead&&(!e.air||t.S.air)&&(!camoOf(e)||t.S.camo||t.S.sp==='call'&&t.S.camo)&&dist(e.x,e.y,p.tx,p.ty)<r)hitE(t,e,p.mult||1)});fxR(p.tx,p.ty,r,'#fdba74')}}
  else if(p.kind==='boom'){p.T+=dt;const half=.45,f=p.T<half?p.T/half:2-p.T/half;p.x=p.ox+Math.cos(p.a)*p.R*f;p.y=p.oy+Math.sin(p.a)*p.R*f;
   if(Math.abs(p.T-half)<dt)p.hit=[];
   G.en.forEach(e=>{if(!e.dead&&!p.hit.includes(e)&&p.hit.length<p.pr*2&&canSee(p.t,e)&&dist(e.x,e.y,p.x,p.y)<14){hitE(p.t,e);p.hit.push(e)}});if(p.T>=half*2)p.dead=1}
 }
 G.pj=G.pj.filter(p=>!p.dead);
 for(const m of G.mines){const e=G.en.find(e=>!e.dead&&!e.air&&dist(e.x,e.y,m.x,m.y)<13);if(!e)continue;const t=m.t;
  if(m.k==='mine'){G.en.forEach(o=>{if(!o.dead&&!o.air&&dist(o.x,o.y,m.x,m.y)<t.S.spl)hitE(t,o)});fxR(m.x,m.y,t.S.spl,'#fb923c');m.u=0}
  else{if(m.cd>0)continue;m.cd=.3;hitE(t,e);if(t.S.spl){splash(t,m.x,m.y,e)}m.u--}}
 G.mines.forEach(m=>{if(m.cd>0)m.cd-=dt});G.mines=G.mines.filter(m=>m.u>0&&G.tw.includes(m.t));
 for(const a of G.al){if(a.type==='bey'){const S=a.src.S;a.d-=40*1.6*(S.beySp||1)*dt;if(a.d<=0){a.dead=1;continue}const [x,y]=posAt(a.P,a.d);a.x=x;a.y=y;a.cd-=dt;if(a.cd<=0){a.cd=.25;G.en.forEach(e=>{if(!e.dead&&!e.air&&dist(e.x,e.y,a.x,a.y)<16){hurt(e,S.dmg*eff(a.src,'dmg')*((e.shell>0||e.p.cer)&&S.shellX?S.shellX:1)*(e.p.fort&&S.fortX?S.fortX:1),S.dt,a.src);a.hp-=e.k==='car'?20:e.k==='boss'?40:e.L*3}})}
   if(a.hp<=0){a.dead=1;if(S.beyBurst)nova2(a.src,a.x,a.y,40,S.dmg*eff(a.src,'dmg')*3)}continue}
  a.d-=40*dt;if(a.d<=0){a.dead=1;continue}const [x,y]=posAt(a.P,a.d);a.x=x;a.y=y;
  G.en.forEach(e=>{if(!e.dead&&!e.air&&dist(e.x,e.y,a.x,a.y)<12)a.hp-=(e.k==='car'?30:e.k==='boss'?80:e.L*12)*dt});
  a.cd-=dt;if(a.cd<=0){const e=G.en.filter(e=>!e.dead&&!e.air&&!camoOf(e)&&dist(e.x,e.y,a.x,a.y)<a.r).sort((p,q)=>dist(p.x,p.y,a.x,a.y)-dist(q.x,q.y,a.x,a.y))[0];
   if(e){a.cd=1/a.rate;hurt(e,a.dmg*(1+G.wave*.03),['pure'],a.src);if(a.type==='fem')G.fx.push({k:'line',x1:a.x,y1:a.y,x2:e.x,y2:e.y,c:'#f9a8d4',w:1.5,life:.08});if(a.type==='dog'){a.hp-=15}}}
  if(a.hp<=0){a.dead=1;if(a.type==='fem'&&a.src.S.charm){G.en.forEach(e=>{if(e.k!=='boss'&&dist(e.x,e.y,a.x,a.y)<45)e.confT=1});fxR(a.x,a.y,45,'#f9a8d4')}}}
 G.al=G.al.filter(a=>!a.dead);
 G.zones=G.zones.filter(z=>{if(!G.tw.includes(z.src))return false;z.t-=dt;if(z.t>0)return true;const t=z.src;G.en.forEach(e=>{if(!e.dead&&!e.air&&dist(e.x,e.y,z.x,z.y)<z.r+6){hitE(t,e);if(e.dead&&t.S.zlife){t.zk=(t.zk||0)+1;if(t.zk>=t.S.zlife){t.zk=0;G.lives++;fxT(t.x,t.y-20,'🏥 +1❤️','#86efac')}}}});G.fx.push({k:'ring',x:z.x,y:z.y,r:z.r,c:'#fca5a5',life:.3});return false});
}
function stepEvents(dt){
 const ev=G.M.ev;if(G.tstop>0)G.tstop-=dt;if(G.concert>0)G.concert-=dt;if(G.eclipse>0)G.eclipse-=dt;if(G.dbImm>0)G.dbImm-=dt;
 if(ev==='train'&&G.wave>0){G.trainT-=dt;if(G.trainT<=0&&!G.train){G.trainT=24;G.train={y:G.M.rails[Math.floor(Math.random()*G.M.rails.length)],x:-160,warn:1.5}}
  if(G.train){if(G.train.warn>0)G.train.warn-=dt;else{G.train.x+=260*dt;G.en.forEach(e=>{if(Math.abs(e.y-G.train.y)<24&&e.x>G.train.x-40&&e.x<G.train.x+200)e.hid=1});if(G.train.x>W+40)G.train=null}}}
 if(ev==='rocks'&&G.wave>0){G.rockT-=dt;if(G.rockT<=0){G.rockT=20;const ts=G.tw.slice().sort(()=>Math.random()-.5).slice(0,3);ts.forEach(t=>G.rocks.push({x:t.x+(Math.random()-.5)*20,y:t.y+(Math.random()-.5)*20,t:1.5}));if(ts.length)fxT(W/2,40,'🌋 หินลาวาตก!','#fb923c')}
  G.rocks.forEach(r=>{r.t-=dt;if(r.t<=0){G.tw.forEach(t=>{if(dist(t.x,t.y,r.x,r.y)<30)debuff(t,'sab',3)});G.en.forEach(e=>{if(dist(e.x,e.y,r.x,r.y)<40)hurt(e,30,['blast'],null)});fxR(r.x,r.y,36,'#f97316')}});G.rocks=G.rocks.filter(r=>r.t>0)}
}
function step(dt){
 if(!G||G.over||G.pause)return;G.t+=dt;
 if(G.waveOn){G.qT+=dt;while(G.q.length&&G.q[0].at<=G.qT){const s=G.q.shift();mkE(s,G.paths[s.pi],0)}if(!G.q.length)G.waveOn=false}
 stepEvents(dt);stepTowers(dt);stepEnemies(dt);stepProj(dt);
 G.fx.forEach(f=>f.life-=dt);G.fx=G.fx.filter(f=>f.life>0);if(G.ban)G.ban.t-=dt;
 if(!G.waveOn&&!G.cleared&&!G.en.length&&G.wave>0)waveClear();
 if(G.cd!=null&&!G.over){G.cd-=dt;if(G.cd<=0)startWave()}
}
function fxT(x,y,s,c){if(G)G.fx.push({k:'txt',x,y,s,c,life:1})}
function fxR(x,y,r,c){if(G)G.fx.push({k:'ring',x,y,r,c,life:.35})}
function ban(s,c){if(G)G.ban={s,c,t:2.2}}
/* ===== Attack on Thos — render + UI ===== */
const TSK='tdSave';
function tdLoad(){let s=null;try{s=JSON.parse(localStorage.getItem(TSK))}catch(e){}TS=Object.assign({tk:0,own:[],sec:[],emax:{},deck:STARTERS.slice(),perk:{},best:{},clr:{}},s||{});if(TS.perk.evo){TS.tk+=PERK_COST[0];delete TS.perk.evo;tdSave()}const o=owned();TS.deck=TS.deck.filter(n=>o.includes(n));for(const n of STARTERS)if(TS.deck.length<6&&!TS.deck.includes(n))TS.deck.push(n)}
function tdSave(){try{localStorage.setItem(TSK,JSON.stringify(TS))}catch(e){}}
function owned(){const set=new Set([...STARTERS,...TS.own,...(TS.sec||[])]);return ALLP().map(p=>p.name.split(' ')[0]).filter(n=>set.has(n)&&TD_DEF[n])}
const isSec=n=>SECRET.some(p=>p.name.split(' ')[0]===n);
const tk=()=>Math.floor(TS.tk);

/* ---------- draw ---------- */
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function emo(ctx,s,x,y,sz){ctx.fillStyle="#fff";ctx.font=`${sz}px system-ui,"Apple Color Emoji","Segoe UI Emoji",sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y)}
const PC={};function pcache(n){if(PC[n])return PC[n];const im=img(n);if(!(im.complete&&im.naturalWidth))return null;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.beginPath();x.arc(32,32,32,0,7);x.clip();const s=Math.min(im.naturalWidth,im.naturalHeight);x.drawImage(im,(im.naturalWidth-s)/2,0,s,s,0,0,64,64);PC[n]=c;return c}
function portrait(ctx,n,x,y,r){const c=pcache(n);if(c)ctx.drawImage(c,x-r,y-r,r*2,r*2);else{ctx.fillStyle='#555';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}}
function draw(ctx){
 const M=G.M;ctx.fillStyle=M.bg;ctx.fillRect(0,0,W,H);
 ctx.fillStyle='rgba(255,255,255,.035)';for(let x=20;x<W;x+=40)for(let y=20;y<H;y+=40)ctx.fillRect(x,y,2,2);
 (M.lava||[]).forEach(l=>{const g=ctx.createRadialGradient(l[0],l[1],4,l[0],l[1],l[2]);g.addColorStop(0,'#fde047');g.addColorStop(.5,'#f97316');g.addColorStop(1,'#7c2d12');ctx.fillStyle=g;ctx.beginPath();ctx.arc(l[0],l[1],l[2],0,7);ctx.fill()});
 (M.rails||[]).forEach(y=>{ctx.fillStyle='#3f3a33';ctx.fillRect(0,y-18,W,36);ctx.fillStyle='#78716c';for(let x=0;x<W;x+=16)ctx.fillRect(x,y-16,6,32);ctx.fillStyle='#d6d3d1';ctx.fillRect(0,y-9,W,3);ctx.fillRect(0,y+6,W,3)});
 (M.water||[]).forEach(w=>{ctx.fillStyle='#1d4e89';rr(ctx,w[0],w[1],w[2],w[3],10);ctx.fill();ctx.strokeStyle='#5fa8e8';ctx.lineWidth=2;ctx.stroke();ctx.strokeStyle='rgba(191,219,254,.35)';ctx.lineWidth=1.5;for(let yy=w[1]+12;yy<w[1]+w[3]-6;yy+=14){ctx.beginPath();for(let xx=w[0]+8;xx<w[0]+w[2]-8;xx+=4){const yv=yy+Math.sin((xx+G.t*30)/8)*2;xx===w[0]+8?ctx.moveTo(xx,yv):ctx.lineTo(xx,yv)}ctx.stroke()}});
 (M.high||[]).forEach(h=>{ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.arc(h[0]+3,h[1]+5,h[2],0,7);ctx.fill();ctx.fillStyle='#8a7a5c';ctx.beginPath();ctx.arc(h[0],h[1],h[2],0,7);ctx.fill();ctx.fillStyle='#a8977a';ctx.beginPath();ctx.arc(h[0]-2,h[1]-2,h[2]*.72,0,7);ctx.fill();ctx.strokeStyle='#d6c7a6';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(h[0],h[1],h[2],0,7);ctx.stroke()});
 M.obs.forEach(o=>{ctx.fillStyle='rgba(0,0,0,.35)';rr(ctx,o[0]+3,o[1]+4,o[2],o[3],8);ctx.fill();ctx.fillStyle='#5b4636';rr(ctx,o[0],o[1],o[2],o[3],8);ctx.fill();emo(ctx,o[4],o[0]+o[2]/2,o[1]+o[3]/2,18)});
 G.paths.forEach(P=>{[[PW+8,'rgba(0,0,0,.35)'],[PW,M.pc],[PW-12,'rgba(255,255,255,.12)']].forEach(([w,c])=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();P.segs.forEach((s,i)=>{if(s.w)return;if(i===0||P.segs[i-1].w)ctx.moveTo(s.a[0],s.a[1]);ctx.lineTo(s.b[0],s.b[1])});ctx.stroke()});
  P.segs.forEach(s=>{if(!s.w)return;[s.a,s.b].forEach((p,i)=>{ctx.strokeStyle=i?'#f0abfc':'#67e8f9';ctx.lineWidth=4;ctx.beginPath();ctx.arc(p[0],p[1],15+Math.sin(G.t*4)*2,0,7);ctx.stroke()})});
  const e=P.pts[P.pts.length-1];const ex=Math.max(18,Math.min(W-18,e[0])),ey=Math.max(18,Math.min(H-18,e[1]));emo(ctx,'🏠',ex,ey,24)});
 (M.lamps||[]).forEach(l=>emo(ctx,'💡',l[0],l[1],18));
 if(!G.over&&!G.waveOn&&(G.endless||G.wave<40))drawNext(ctx);
 G.zones.forEach(z=>{const a=.25+.25*Math.sin(G.t*20);ctx.fillStyle=`rgba(239,68,68,${a})`;ctx.strokeStyle='rgba(248,113,113,.85)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(z.x,z.y,z.r,0,7);ctx.fill();ctx.stroke();emo(ctx,'🔪',z.x,z.y,11)});
 G.mines.forEach(m=>emo(ctx,m.k==='mine'?'💣':'🗂️',m.x,m.y,m.k==='mine'?12:14));
 const sel=G.sel;
 G.tw.forEach(t=>{const S=t.S;if(S.sp==='flag'){ctx.fillStyle='rgba(250,204,21,.12)';ctx.strokeStyle='rgba(250,204,21,.5)';ctx.beginPath();ctx.arc(t.x,t.y,S.zone,0,7);ctx.fill();ctx.stroke()}
  if(S.sp==='shadow')t.marks.forEach(m=>{ctx.fillStyle=S.dark?'rgba(76,29,149,.35)':'rgba(76,29,149,.25)';ctx.beginPath();ctx.arc(m[0],m[1],S.dark?70:14,0,7);ctx.fill();emo(ctx,'🌑',m[0],m[1],12)});
  if(S.sp==='fly'){ctx.strokeStyle='rgba(255,255,255,.15)';ctx.setLineDash([4,6]);ctx.beginPath();ctx.arc(t.x,t.y,S.loop,0,7);ctx.stroke();ctx.setLineDash([])}});
 if(sel){const r=sel.S.rng*eff(sel,'rng');ctx.fillStyle='rgba(255,255,255,.08)';ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(sel.fx??sel.x,sel.fy??sel.y,sel.S.sp==='call'?0:r,0,7);ctx.fill();ctx.stroke()}
 G.tw.forEach(t=>{const S=t.S,off=t.db.sleep>0||t.db.sab>0||t.ko>0||t.asleep;
  ctx.fillStyle=t===sel?'#fde68a':off?'#444':'#1f1a24';ctx.beginPath();ctx.arc(t.x,t.y,TR+2,0,7);ctx.fill();
  ctx.globalAlpha=off?.45:1;portrait(ctx,t.n,t.x,t.y,TR);ctx.globalAlpha=1;
  ctx.strokeStyle=ROLE_COL[TD_DEF[t.n].r];ctx.lineWidth=2;ctx.beginPath();ctx.arc(t.x,t.y,TR+1,0,7);ctx.stroke();
  for(let i=0;i<(S.sp==='evo'?t.lv:t.lv);i++){ctx.fillStyle=t.br==='B'?'#60a5fa':'#fbbf24';ctx.beginPath();ctx.arc(t.x-8+i*(S.sp==='evo'?4:8),t.y+TR+3,2.4,0,7);ctx.fill()}
  const db=Object.entries(t.db).find(([k,v])=>v>0);if(db)emo(ctx,{slack:'🛋️',smoke:'🚬',sleep:'💤',mag:'🧲',sil:'🤫',sab:'🔧',inf:'🦠'}[db[0]],t.x+TR,t.y-TR,11);
  if(t.ko>0)emo(ctx,'😵',t.x,t.y-TR-6,12);if(t.asleep)emo(ctx,'💤',t.x+TR,t.y-TR,12);
  if(S.k==='block'){ctx.fillStyle='#111';ctx.fillRect(t.x-14,t.y-TR-7,28,3);ctx.fillStyle='#4ade80';ctx.fillRect(t.x-14,t.y-TR-7,28*Math.max(0,t.stam/S.stamMax),3)}
  if(S.sp==='fly'&&t.fx!=null){emo(ctx,'🛩️',t.fx,t.fy,18)}
  if(S.sp==='spirit'&&t.sx!=null){ctx.globalAlpha=.75;emo(ctx,'👻',t.sx,t.sy,16);ctx.globalAlpha=1}
  if(t.unsp>0)emo(ctx,'✨',t.x-TR,t.y-TR,11);
  if(S.sp==='copy'&&t.cp){const o=G.tw.find(o=>o.id===t.cp);if(o){ctx.strokeStyle='rgba(253,224,71,.35)';ctx.setLineDash([3,4]);ctx.beginPath();ctx.moveTo(t.x,t.y);ctx.lineTo(o.x,o.y);ctx.stroke();ctx.setLineDash([])}}});
 G.al.forEach(a=>{emo(ctx,a.ic,a.x,a.y,a.type==='fem'?14:15);if(a.type==='fem'){ctx.fillStyle='#f9a8d4';ctx.fillRect(a.x-7,a.y-11,14*a.hp/a.mhp,2)}});
 G.en.forEach(e=>drawE(ctx,e));
 G.pj.forEach(p=>{if(p.kind==='boom'){emo(ctx,TD_DEF[p.t.n].ic,p.x,p.y,13)}else if(p.kind==='lob'){if(p.T>=0){ctx.fillStyle='#fdba74';ctx.beginPath();ctx.arc(p.x,p.y,4,0,7);ctx.fill()}}else{const ic=PJ_IC[p.t.n];if(ic)emo(ctx,ic,p.x,p.y,11);else{ctx.fillStyle='#fef3c7';ctx.beginPath();ctx.arc(p.x,p.y,3,0,7);ctx.fill()}}});
 G.fx.forEach(f=>{const a=Math.min(1,f.life*3);ctx.globalAlpha=a;
  if(f.k==='line'){ctx.strokeStyle=f.c;ctx.lineWidth=f.w;ctx.beginPath();ctx.moveTo(f.x1,f.y1);ctx.lineTo(f.x2,f.y2);ctx.stroke()}
  else if(f.k==='ring'){ctx.strokeStyle=f.c;ctx.lineWidth=2;ctx.beginPath();ctx.arc(f.x,f.y,f.r*(1.15-f.life*.4),0,7);ctx.stroke()}
  else if(f.k==='txt'){ctx.fillStyle=f.c;ctx.font='bold 12px Kanit,sans-serif';ctx.textAlign='center';ctx.fillText(f.s,f.x,f.y-(1-f.life)*18)}
  else if(f.k==='hitfx')emo(ctx,f.ic,f.x,f.y,12);
  else if(f.k==='cone'){ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.arc(f.x,f.y,f.r,f.a-.6,f.a+.6);ctx.closePath();ctx.fill()}
  ctx.globalAlpha=1});
 if(G.train){const T=G.train;if(T.warn>0){ctx.fillStyle=`rgba(239,68,68,${.25+.2*Math.sin(G.t*20)})`;ctx.fillRect(0,T.y-20,W,40)}else{ctx.fillStyle='#334155';rr(ctx,T.x,T.y-16,200,32,6);ctx.fill();emo(ctx,'🚆',T.x+180,T.y,26)}}
 G.rocks.forEach(r=>{ctx.strokeStyle='#f97316';ctx.lineWidth=2;ctx.setLineDash([4,4]);ctx.beginPath();ctx.arc(r.x,r.y,30,0,7);ctx.stroke();ctx.setLineDash([]);emo(ctx,'☄️',r.x,r.y-r.t*120,18)});
 if(M.ev==='dark'){ctx.save();ctx.beginPath();ctx.rect(0,0,W,H);M.lamps.forEach(l=>{ctx.moveTo(l[0]+90,l[1]);ctx.arc(l[0],l[1],90,0,Math.PI*2,true)});ctx.clip('evenodd');ctx.fillStyle='rgba(0,0,8,.55)';ctx.fillRect(0,0,W,H);ctx.restore()}
 if(G.eclipse>0){ctx.fillStyle='rgba(30,0,60,.35)';ctx.fillRect(0,0,W,H)}
 if(G.tstop>0){ctx.fillStyle='rgba(167,139,250,.12)';ctx.fillRect(0,0,W,H)}
 if(G.place&&G.ghost){const [x,y]=G.ghost,why=placeOk(G.place,x,y),b=Object.assign({},ROLE[TD_DEF[G.place].r],TD_DEF[G.place].b);ctx.globalAlpha=.6;portrait(ctx,G.place,x,y,TR);ctx.globalAlpha=1;
  ctx.strokeStyle=why?'#ef4444':'#4ade80';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,b.sp==='call'?TR+4:b.rng,0,7);ctx.stroke();ctx.fillStyle=why?'#fca5a5':'#bbf7d0';ctx.font='bold 12px Kanit,sans-serif';ctx.textAlign='center';ctx.fillText(why||'แตะอีกครั้งเพื่อวาง',x,y-TR-10)}
 if(G.markFor){ctx.fillStyle='#c4b5fd';ctx.font='bold 13px Kanit,sans-serif';ctx.textAlign='center';ctx.fillText(`🌑 แตะเพื่อวางเงา (${G.markFor.marks.length}/${G.markFor.S.marks})`,W/2,H-14)}
 if(G.boss&&!G.boss.dead){const b=G.boss;ctx.fillStyle='rgba(0,0,0,.6)';rr(ctx,40,6,W-80,20,8);ctx.fill();ctx.fillStyle=b.inv>0?'#fde68a':'#ef4444';rr(ctx,44,10,(W-88)*Math.max(0,b.hp/b.maxhp),12,5);ctx.fill();ctx.fillStyle='#fff';ctx.font='bold 11px Kanit,sans-serif';ctx.textAlign='center';ctx.fillText(`${G.M.bn} · เฟส ${b.ph}`,W/2,20)}
 if(G.ban&&G.ban.t>0){ctx.globalAlpha=Math.min(1,G.ban.t);ctx.fillStyle='rgba(0,0,0,.55)';rr(ctx,30,H/2-26,W-60,44,12);ctx.fill();ctx.fillStyle=G.ban.c;ctx.font='bold 20px Kanit,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(G.ban.s,W/2,H/2-4);ctx.globalAlpha=1}
}
function drawNext(ctx){const nw=G.wave+1,ps=wavePaths(nw),pul=.55+.45*Math.sin(G.t*5);ps.forEach(pi=>{const P=G.paths[pi];
  for(let k=0;k<5;k++){const d=((G.t*60+k*30)%150)+10,[x,y]=posAt(P,d),[x2,y2]=posAt(P,d+6);if(x<-5||x>W+5||y<-5||y>H+5)continue;const a=Math.atan2(y2-y,x2-x);ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.globalAlpha=.75*(1-k/6);ctx.fillStyle='#f87171';ctx.beginPath();ctx.moveTo(7,0);ctx.lineTo(-5,-6);ctx.lineTo(-2,0);ctx.lineTo(-5,6);ctx.closePath();ctx.fill();ctx.restore()}
  let d0=0;for(;d0<P.len;d0+=4){const [x,y]=posAt(P,d0);if(x>=14&&x<=W-14&&y>=14&&y<=H-14)break}let [sx,sy]=posAt(P,d0+8);sx=Math.max(40,Math.min(W-40,sx));sy=Math.max(30,Math.min(H-8,sy));
  ctx.globalAlpha=1;ctx.fillStyle=`rgba(127,29,29,${.75*pul+.2})`;rr(ctx,sx-34,sy-24,68,18,8);ctx.fill();ctx.fillStyle='#fff';ctx.font='bold 11px Kanit,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(`⚠️ เวฟ ${nw}${G.paths.length>1?' · ทาง '+(pi+1):''}`,sx,sy-15)});ctx.globalAlpha=1}
const ROLE_COL={normal:'#fbbf24',long:'#60a5fa',short:'#f87171',cc:'#67e8f9',aerial:'#a7f3d0',splash:'#fb923c',support:'#f0abfc',blocker:'#a3a3a3',special:'#fde68a'};
const PJ_IC={'ฐิรกร':'🕊️','สมิทธิ์':'💌','ขจรศักดิ์':'🏐','ภาสวุฒิ':'⚽','หฤษฎ์':'🫧','สรวิชญ์':'📄','ปาลินธน์':'🎲','ศตายุ':'💸','ศิวัจน์':'🛩️','นที':'😂','ธีระวิศว์':'🎵','พีรณัฐ':'•','บูรพา':'•'};
function drawE(ctx,e){
 const camo=camoOf(e);ctx.globalAlpha=camo?.45:e.hid?.2:1;const y=e.air?e.y-8:e.y;
 if(e.air){ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(e.x,e.y+6,8,3,0,0,7);ctx.fill()}
 if(e.k==='car'){ctx.fillStyle=e.p.camo?'#1f2937':'#374151';rr(ctx,e.x-17,y-11,34,22,6);ctx.fill();emo(ctx,e.ic,e.x,y,20);ctx.fillStyle='#111';ctx.fillRect(e.x-16,y-16,32,3);ctx.fillStyle='#f59e0b';ctx.fillRect(e.x-16,y-16,32*e.hp/e.maxhp,3)}
 else if(e.k==='boss'){ctx.fillStyle=e.inv>0?'#fde68a':'#7f1d1d';ctx.beginPath();ctx.arc(e.x,y,22,0,7);ctx.fill();portrait(ctx,'ทศธรรมรังสี',e.x,y,19);emo(ctx,'👑',e.x,y-24,14)}
 else{const r=6+e.L*1.3,pr=Object.keys(e.p).filter(p=>PROP[p]&&p!=='camo'),cols=pr.length?pr.map(p=>PROP[p][3]):[e.k==='deb'?'#a855f7':e.air?'#38bdf8':'#ef4444'];
  if(e.shell>0){ctx.fillStyle='#b45309';ctx.beginPath();ctx.arc(e.x,y,r+4,0,7);ctx.fill()}
  cols.forEach((c,i)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(e.x,y);ctx.arc(e.x,y,r,-Math.PI/2+i/cols.length*Math.PI*2,-Math.PI/2+(i+1)/cols.length*Math.PI*2);ctx.closePath();ctx.fill()});
  ctx.strokeStyle=camo?'#fff':'rgba(0,0,0,.55)';ctx.lineWidth=1.5;if(camo)ctx.setLineDash([3,3]);ctx.beginPath();ctx.arc(e.x,y,r,0,7);ctx.stroke();ctx.setLineDash([]);
  if(e.ic)emo(ctx,e.ic,e.x,y,e.k==='deb'?13:12);else{ctx.fillStyle='#fff';ctx.font='bold 10px Kanit,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(e.L,e.x,y+.5)}
  if(e.k==='deb'){ctx.strokeStyle='rgba(190,120,255,.25)';ctx.setLineDash([2,4]);ctx.beginPath();ctx.arc(e.x,y,85,0,7);ctx.stroke();ctx.setLineDash([])}}
 if(e.stunT>0)emo(ctx,'💫',e.x,y-14,10);else if(e.confT>0)emo(ctx,'❓',e.x,y-14,10);
 ctx.globalAlpha=1;
}

/* ---------- play screen ---------- */
let RAF=0,LAST=0,ACC=0,HUDT=0,BOTSIG='',FIT=null,ERRN=0;
function tdPlay(mi,endless){
 tdLoad();newRun(mi,endless);G.place=null;
 arRound.textContent=`${G.M.ic} ${G.M.n}`;
 arBody.innerHTML=`<div class="td"><div class="td-hud"><span>❤️<b id="tdL"></b></span><span>💰<b id="tdG"></b></span><span>🌊<b id="tdW"></b></span><span>🎫<b id="tdT"></b></span>
  <button id="tdSpd">×1</button><button id="tdPs">⏸</button><button id="tdQ">🏯</button></div>
  <div class="td-nx"><button id="tdNx" class="td-go"></button><span id="tdNi"></span></div>
  <div class="td-cw"><canvas id="tdC"></canvas><div class="td-ov" id="tdOv" hidden></div></div><div class="td-bot" id="tdBot"></div></div>`;
 const cv=document.getElementById('tdC'),ctx=cv.getContext('2d');
 const fit=()=>{if(!cv.isConnected)return;const aw=arBody.clientWidth-16,ah=window.innerHeight-330,s=Math.max(.45,Math.min(aw/W,ah/H,1.4)),dpr=Math.min(2,window.devicePixelRatio||1);cv.style.width=W*s+'px';cv.style.height=H*s+'px';cv.width=W*s*dpr;cv.height=H*s*dpr;cv._s=s*dpr};fit();if(FIT)window.removeEventListener('resize',FIT);let lw=window.innerWidth;FIT=()=>{if(Math.abs(window.innerWidth-lw)<2)return;lw=window.innerWidth;fit()};window.addEventListener('resize',FIT);
 const wp=ev=>{const r=cv.getBoundingClientRect();return [(ev.clientX-r.left)/r.width*W,(ev.clientY-r.top)/r.height*H]};
 cv.onpointerdown=ev=>{if(G.over)return;const [x,y]=wp(ev);
  if(G.markFor){const t=G.markFor;t.marks.push([x,y]);fxR(x,y,14,'#a78bfa');if(t.marks.length>=t.S.marks)G.markFor=null;bot(1);return}
  if(G.place){if(ev.pointerType==='mouse'||G.ghost&&dist(G.ghost[0],G.ghost[1],x,y)<24){const n=G.place,c=tdCost(n),why=placeOk(n,x,y);if(why){fxT(x,y,why,'#fca5a5');G.ghost=[x,y];return}if(G.gold<c){fxT(x,y,'💰 ไม่พอ','#fca5a5');return}
    G.gold-=c;const t=mkT(n,x,y);G.place=null;G.ghost=null;G.sel=t;fxR(x,y,24,'#4ade80');bot(1)}else G.ghost=[x,y];return}
  const t=G.tw.find(t=>dist(t.x,t.y,x,y)<TR+7);G.sel=t||null;bot(1)};
 cv.onpointermove=ev=>{if(G.place&&ev.pointerType==='mouse')G.ghost=wp(ev)};
 document.getElementById('tdSpd').onclick=e=>{G.spd=G.spd>=3?1:G.spd+1;e.target.textContent='×'+G.spd};
 document.getElementById('tdPs').onclick=e=>{G.pause=!G.pause;e.target.textContent=G.pause?'▶':'⏸'};
 document.getElementById('tdQ').onclick=e=>{if(e.target.dataset.c){G=null;cancelAnimationFrame(RAF);tdSave();tdHub()}else{e.target.dataset.c=1;e.target.textContent='ออก?';setTimeout(()=>{e.target.dataset.c='';e.target.textContent='🏯'},2500)}};
 document.getElementById('tdNx').onclick=()=>{callEarly();hud()};
 BOTSIG='';bot(1);hud();cancelAnimationFrame(RAF);LAST=performance.now();ACC=0;
 const frame=now=>{if(!G||arena.hidden||!cv.isConnected){G=null;return}const el=Math.min(.1,(now-LAST)/1000);LAST=now;
  try{ACC+=el*G.spd;let n=0;while(ACC>=1/60&&n<9){step(1/60);ACC-=1/60;n++}if(n>=9)ACC=0;
  ctx.setTransform(cv._s,0,0,cv._s,0,0);draw(ctx);HUDT-=el;if(HUDT<=0){HUDT=.2;hud();bot()}}catch(err){ERRN++;tdErr(err)}
  if(G)RAF=requestAnimationFrame(frame)};
 RAF=requestAnimationFrame(frame);
}
function tdErr(err){try{console.error(err);let e=document.getElementById('tdErr');if(!e){e=document.createElement('p');e.id='tdErr';e.className='td-err';const w=document.querySelector('.td');if(w)w.appendChild(e)}e.textContent='⚠️ '+(err&&err.message||err)+' @'+((err&&err.stack||'').split('\n')[1]||'').trim().slice(0,80)+' (×'+ERRN+')';if(G&&G.en)G.en=G.en.filter(x=>x&&isFinite(x.d))}catch(e){}}
function hud(){if(!G)return;const $=id=>document.getElementById(id);if(!$('tdL'))return;$('tdL').textContent=G.lives;$('tdG').textContent=Math.floor(G.gold);$('tdW').textContent=`${G.wave}/${G.endless?'∞':40}`;$('tdT').textContent=tk();
 const nx=$('tdNx');if(G.over){nx.disabled=true;nx.textContent='—'}else if(G.wave===0){nx.disabled=false;nx.textContent='▶ เริ่มเวฟ 1'}else if(G.waveOn){nx.disabled=true;nx.textContent=`🌊 เวฟ ${G.wave} กำลังมา…`}
 else if(G.wave>=40&&!G.endless){nx.disabled=true;nx.textContent='🏁'}else{nx.disabled=false;nx.textContent=G.cleared?`⏩ เวฟถัดไปใน ${Math.ceil(G.cd||0)} · เรียกเลย`:`⏩ เรียกเวฟ ${G.wave+1} เร็ว (+🎫)`}
 $('tdNi').innerHTML=G.over?'':`ถัดไป: ${waveIcons(G.wave+1)}${G.paths.length>1?` · 🚩 ทาง ${wavePaths(G.wave+1).map(i=>i+1).join(', ')}`:''}`}
function bot(force){
 if(!G)return;const el=document.getElementById('tdBot');if(!el)return;const t=G.sel;
 const sig=t?`t${t.id}|${t.lv}|${t.br}|${t.tm}|${Math.floor(G.gold/10)}|${t.marks.length}|${G.markFor?1:0}|${t.lv>=0&&t.S.sp==='evo'?Math.floor(t.xp):''}`:`d|${G.place}|`+TS.deck.map(n=>G.gold>=tdCost(n)?1:0).join('');
 if(!force&&sig===BOTSIG)return;BOTSIG=sig;
 if(!t){el.innerHTML=`<div class="td-deck">${TS.deck.map(n=>{const c=tdCost(n),d=TD_DEF[n];return `<button class="td-card ${G.place===n?'on':''} ${G.gold<c?'no':''}" data-n="${n}"><img src="${PP(n).img}" alt=""><i>${ROLE[d.r].ic}${d.b.wat==='only'?'🌊':''}</i><b>${esc(n)}</b><small>💰${c}</small></button>`}).join('')}</div>
  <p class="td-tip">${G.place?`วาง ${esc(G.place)}: แตะตำแหน่งบนแมพ แล้วแตะซ้ำเพื่อยืนยัน · <a href="#" id="tdCan">ยกเลิก</a>`:'แตะการ์ดเพื่อเลือกป้อม · แตะป้อมบนแมพเพื่ออัปเกรด'}</p>`;
  el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{G.place=G.place===b.dataset.n?null:b.dataset.n;G.ghost=null;G.sel=null;bot(1)});const c=document.getElementById('tdCan');if(c)c.onclick=e=>{e.preventDefault();G.place=null;G.ghost=null;bot(1)};return}
 const d=TD_DEF[t.n],S=t.S,hiTag=t.high?' · ⛰️':'',sell=Math.round(t.spent*(.7+perk('sell')*.1));
 let up='';
 if(S.sp==='evo'){const nx=EVO[t.lv];up=`<div class="td-evo"><div class="td-xp"><i style="width:${t.lv>=5?100:Math.min(100,(t.xp-EVO[t.lv-1])/(nx-EVO[t.lv-1])*100)}%"></i></div><small>${t.lv>=5?'⭐ วิวัฒนาการสูงสุด':`XP ${Math.floor(t.xp)}/${nx} → Lv${t.lv+1}`}</small><ul>${EVO_TXT.map((x,i)=>`<li class="${i<t.lv?'ok':''}">${esc(x)}</li>`).join('')}</ul></div>`}
 else if(t.lv===1)up=['A','B'].map(b=>{const U=d[b][0],c=upCost(t,2);return `<button class="td-up ${G.gold<c?'no':''}" data-b="${b}"><b>${b==='A'?'🅰️':'🅱️'} ${esc(U.n)}</b><small>${esc(U.d)}</small><em>💰${c}</em></button>`}).join('');
 else if(t.lv===2){const U=d[t.br][1],c=upCost(t,3),O=d[t.br==='A'?'B':'A'][0];up=`<button class="td-up ${G.gold<c?'no':''}" data-b="${t.br}"><b>${t.br==='A'?'🅰️':'🅱️'} Lv3 ${esc(U.n)}</b><small>${esc(U.d)}</small><em>💰${c}</em></button><div class="td-lock">🔒 ${esc(O.n)}</div>`}
 else up=`<div class="td-max">✅ เลเวลสูงสุด · ${t.br==='A'?'🅰️':'🅱️'} ${esc(d[t.br][1].n)}</div>`;
 const dts=(S.dt||[]).map(x=>DT_IC[x]).join('');
 el.innerHTML=`<div class="td-pan"><div class="td-ph"><img src="${t.p.img}" alt=""><div><b>${esc(t.n)} <small>${ROLE[d.r].ic} ${ROLE[d.r].n}</small></b><small>${d.ic} ${esc(d.w)} · Lv${t.lv} · ${dts} ${S.camo||t.bf.camo?'👁️':''}${S.air||t.bf.air?'🦅':''} · ฆ่า ${Math.floor(t.kills)}${hiTag}</small></div><button class="td-x" id="tdX">✕</button></div>
  <div class="td-ups">${up}</div>
  <div class="td-act"><button id="tdTm">🎯 ${TMODE[t.tm]}</button>${S.sp==='shadow'&&t.marks.length<S.marks?`<button id="tdMk">🌑 วางเงา ${t.marks.length}/${S.marks}</button>`:''}<button id="tdSell">💸 ขาย +${sell}</button></div></div>`;
 el.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const lv=t.lv+1,c=upCost(t,lv);if(G.gold<c)return;G.gold-=c;t.spent+=c;t.lv=lv;t.br=b.dataset.b;recalc(t);fxR(t.x,t.y,26,'#fde68a');bot(1)});
 document.getElementById('tdX').onclick=()=>{G.sel=null;bot(1)};
 document.getElementById('tdTm').onclick=()=>{t.tm=(t.tm+1)%4;bot(1)};
 const mk=document.getElementById('tdMk');if(mk)mk.onclick=()=>{G.markFor=t;bot(1)};
 document.getElementById('tdSell').onclick=e=>{if(!e.target.dataset.c){e.target.dataset.c=1;e.target.textContent='ขาย?';return}G.gold+=sell;G.tw=G.tw.filter(o=>o!==t);G.al=G.al.filter(a=>a.src!==t);G.sel=null;bot(1)};
}
function overlay(html){const o=document.getElementById('tdOv');if(!o)return;o.hidden=false;o.innerHTML=`<div class="td-box">${html}</div>`;return o}
function lose(){G.over=true;tdSave();const w=G.wave;
 const o=overlay(`<h3>💀 หอแตก!</h3><p>ไปถึงเวฟ <b>${w}</b>${G.endless?' (Endless)':''} · ได้ 🎫 ${Math.floor(G.tkRun)}</p><p class="td-sm">สถิติเวฟสูงสุดแมพนี้: ${TS.best[G.mi]||0}</p><div class="td-row"><button class="ar-btn pri" id="ovR">🔁 เล่นใหม่</button><button class="ar-btn" id="ovH">🏯 กลับหอ</button></div>`);
 o.querySelector('#ovR').onclick=()=>tdPlay(G.mi,G.endless);o.querySelector('#ovH').onclick=()=>{G=null;tdHub()}}
function tdSecret(perfect){const have=TS.sec,pool=SECRET.filter(p=>!have.includes(p.name.split(' ')[0])&&TD_DEF[p.name.split(' ')[0]]);let L=pool.filter(p=>!p.name.startsWith('ทศธรรม'));if(perfect){const t=pool.find(p=>p.name.startsWith('ทศธรรม'));if(t)L=[t]}if(!L.length)return null;const p=L[Math.floor(Math.random()*L.length)];TS.sec.push(p.name.split(' ')[0]);tdSave();return p}
function win(){G.over=true;const first=!TS.clr[G.mi];TS.clr[G.mi]=1;const b=first?40:15;addTk(b);
 let unl='';if(first){const p=tdSecret(G.mi===9);if(p)unl=`<p class="td-unl"><img src="${p.img}" alt="">✨ ปลดล็อกตัวลับ: <b>${esc(p.name.split(' ')[0])}</b></p>`}
 tdSave();
 const o=overlay(`<h3>🏆 ป้องกันหอสำเร็จ!</h3><p>${G.M.ic} ${G.M.n} · ผ่าน 40 เวฟ · ❤️ เหลือ ${G.lives}</p><p>🎫 +${b}${first?' (ผ่านครั้งแรก)':''} · รวมรอบนี้ ${Math.floor(G.tkRun)}</p>${unl}<div class="td-row"><button class="ar-btn pri" id="ovE">♾️ เล่นต่อ Endless</button><button class="ar-btn" id="ovH">🏯 กลับหอ</button></div>`);
 o.querySelector('#ovE').onclick=()=>{G.over=false;G.endless=true;o.hidden=true;G.cd=10;G.cleared=true};o.querySelector('#ovH').onclick=()=>{G=null;tdHub()}}

/* ---------- hub ---------- */
function mapOpen(i){return TS.unl||i===0||(TS.best[i-1]||0)>=25||TS.clr[i-1]}
function tdHub(){
 tdLoad();cancelAnimationFrame(RAF);G=null;arRound.textContent='';const own=owned(),clr=Object.keys(TS.clr).length;
 arBody.innerHTML=`<div class="ar-wrap td-hub"><p class="ar-h">🏯 Attack on Thos</p><p class="ar-sub">ป้องกันหอจากกองทัพของทศธรรมรังสี · วางป้อมได้ทุกที่ · 🎫 <b>${tk()}</b></p>
  <div class="mv-g"><button class="ar-btn mv-c" id="hC"><span class="ic">🗺️</span><span>แคมเปญ<small>${clr}/10 แมพ · 40 เวฟ</small></span></button>
  <button class="ar-btn mv-c" id="hE"><span class="ic">♾️</span><span>Endless<small>${clr||TS.unl?'แมพที่ผ่านแล้ว':'ผ่านแมพก่อน'}</small></span></button>
  <button class="ar-btn mv-c" id="hD"><span class="ic">🃏</span><span>เด็ค<small>${TS.deck.length}/6 · มี ${own.length}/${Object.keys(TD_DEF).length} คน</small></span></button>
  <button class="ar-btn mv-c" id="hG"><span class="ic">🎰</span><span>รับสมัครเพื่อน<small>100🎫 สุ่มเพื่อนที่ยังไม่มี</small></span></button>
  <button class="ar-btn mv-c" id="hU"><span class="ic">🏫</span><span>อัปเกรดหอ<small>${PERKS.length} พาสซีฟถาวร</small></span></button>
  <button class="ar-btn mv-c" id="hI"><span class="ic">📖</span><span>คู่มือ<small>ป้อม ${Object.keys(TD_DEF).length} คน · ศัตรู</small></span></button></div>
  <button class="ar-btn" id="hB" style="justify-content:center">⬅️ กลับหน้าหลัก</button></div>`;
 const $=id=>document.getElementById(id);$('hC').onclick=()=>tdMaps(false);$('hE').onclick=()=>tdMaps(true);$('hD').onclick=tdDeck;$('hG').onclick=tdGacha;$('hU').onclick=tdPerks;$('hI').onclick=()=>tdGuide('t');$('hB').onclick=()=>closeArena();
}
const EV_TXT={train:'🚆 รถไฟวิ่งผ่าน ศัตรูหลบหลังขบวน',rocks:'🌋 หินลาวาตกใส่ป้อม ปิดป้อม 3 วิ',dark:'🌑 มืด ระยะป้อม -30% ยกเว้นใกล้ไฟ 💡'};
const BP_TXT={regrow:'🌱 ฟื้นพลังถ้าไม่โดนตี',twins:'👯 เรียกลูกน้องเป็น 2 เท่า',fort:'🧱 HP ×1.6',camo:'👻 พรางตัวเป็นระยะ',fast:'💨 เดินเร็ว',burn:'🔥 ปิดป้อมวงกว้าง',warp:'🌀 วาร์ปไปข้างหน้า',dark:'🌑 พรางบ่อย',all:'👑 ทุกอย่างรวมกัน'};
function tdMaps(endless){
 arRound.textContent=endless?'♾️ Endless':'🗺️ แคมเปญ';
 arBody.innerHTML=`<div class="ar-wrap"><p class="ar-h">${endless?'♾️ Endless':'🗺️ แคมเปญ'}</p><p class="ar-sub">${endless?'เล่นต่อไม่มีจบ ศัตรูแรงขึ้นทุกเวฟ · บอสทุก 10 เวฟ':'ผ่านเวฟ 25 เพื่อปลดแมพถัดไป · เวฟ 20 มินิบอส · เวฟ 40 บอส'}</p>
  ${MAPS.map((m,i)=>{const open=endless?(TS.clr[i]||TS.unl):mapOpen(i);return `<button class="ar-btn td-map ${open?'':'lk'}" data-i="${i}" ${open?'':'disabled'}><span class="ic">${open?m.ic:'🔒'}</span><span><b>${i+1}. ${m.n}</b>${TS.clr[i]?' ✅':''}<small>${m.paths.length>1?`🛣️ ${m.paths.length} ทาง · `:''}${m.ev?EV_TXT[m.ev]+' · ':''}${m.warps?'🌀 ประตูวาร์ป · ':''}บอส: ${m.bp?BP_TXT[m.bp]:'ปกติ'}</small><small>สูงสุด: เวฟ ${TS.best[i]||0}</small></span></button>`}).join('')}
  <button class="ar-btn" id="mB" style="justify-content:center">⬅️ กลับ</button></div>`;
 arBody.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>tdPlay(+b.dataset.i,endless));document.getElementById('mB').onclick=tdHub;
}
function tdDeck(){
 arRound.textContent='🃏 เด็ค';const own=owned();
 const draw=()=>{arBody.innerHTML=`<div class="ar-wrap"><p class="ar-h">🃏 เด็ค ${TS.deck.length}/6</p><p class="ar-sub">แตะเพื่อเลือก/เอาออก · เลือกได้ 6 คน · มี ${own.length}/${Object.keys(TD_DEF).length}</p>
  <div class="td-dk">${own.map(n=>{const d=TD_DEF[n],k=TS.deck.indexOf(n);return `<button class="td-dc ${k>=0?'on':''}" data-n="${n}"><img src="${PP(n).img}" alt="">${k>=0?`<em>${k+1}</em>`:''}<i>${ROLE[d.r].ic}</i><b>${esc(n)}</b><small>${ROLE[d.r].n} · 💰${tdCost(n)}</small></button>`}).join('')}</div>
  <button class="ar-btn" id="dB" style="justify-content:center">⬅️ กลับ</button></div>`;
  arBody.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const n=b.dataset.n,k=TS.deck.indexOf(n);if(k>=0){if(TS.deck.length>1)TS.deck.splice(k,1)}else if(TS.deck.length<6)TS.deck.push(n);tdSave();draw()});document.getElementById('dB').onclick=tdHub};draw();
}
function tdGacha(){
 arRound.textContent='🎰 รับสมัคร';const own=owned(),pool=PEOPLE.map(p=>p.name.split(' ')[0]).filter(n=>TD_DEF[n]&&!own.includes(n));
 const draw=(got)=>{arBody.innerHTML=`<div class="ar-wrap"><p class="ar-h">🎰 รับสมัครเพื่อน</p><p class="ar-sub">ใช้ 100🎫 สุ่มเพื่อนที่ยังไม่มี 1 คน · โอกาสเท่ากันทุกคน · ไม่มีซ้ำ<br>ตัวลับ 🔒 ของโหมดนี้แยกจากโหมดอื่น ได้จากการผ่านแมพครั้งแรก และ Endless ทุก 10 เวฟหลังเวฟ 40</p>
  <p class="td-tk">🎫 ${tk()}</p>
  ${got?`<div class="td-got"><img src="${PP(got).img}" alt=""><b>${esc(got)}</b><small>${ROLE[TD_DEF[got].r].ic} ${ROLE[TD_DEF[got].r].n} · ${TD_DEF[got].ic} ${esc(TD_DEF[got].w)}</small></div>`:''}
  ${pool.length?`<button class="ar-btn pri" id="gGo" style="justify-content:center" ${tk()<100?'disabled':''}>🎰 รับสมัคร (100🎫) · เหลือ ${pool.length} คน</button>`:'<p class="ar-sub">✅ รับสมัครครบทุกคนแล้ว</p>'}
  <button class="ar-btn" id="gB" style="justify-content:center">⬅️ กลับ</button></div>`;
  const g=document.getElementById('gGo');if(g)g.onclick=()=>{if(tk()<100||!pool.length)return;TS.tk-=100;const n=pool.splice(Math.floor(Math.random()*pool.length),1)[0];TS.own.push(n);if(TS.deck.length<6)TS.deck.push(n);tdSave();draw(n)};document.getElementById('gB').onclick=tdHub};draw();
}
function tdPerks(){
 arRound.textContent='🏫 อัปเกรดหอ';
 const draw=()=>{arBody.innerHTML=`<div class="ar-wrap"><p class="ar-h">🏫 อัปเกรดหอ</p><p class="ar-sub">พาสซีฟถาวร ใช้ได้ทุกแมพ · 🎫 <b>${tk()}</b></p>
  ${PERKS.map(([k,ic,n,mx])=>{const lv=TS.perk[k]||0,c=PERK_COST[lv];return `<div class="td-pk"><span class="ic">${ic}</span><span><b>${n}</b><small>${'●'.repeat(lv)}${'○'.repeat(mx-lv)}</small></span>${lv<mx?`<button class="ar-btn ${tk()>=c?'pri':''}" data-k="${k}" ${tk()<c?'disabled':''}>${c}🎫</button>`:'<em>MAX</em>'}</div>`}).join('')}
  <button class="ar-btn" id="pB" style="justify-content:center">⬅️ กลับ</button></div>`;
  arBody.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,lv=TS.perk[k]||0,c=PERK_COST[lv];if(tk()<c)return;TS.tk-=c;TS.perk[k]=lv+1;tdSave();draw()});document.getElementById('pB').onclick=tdHub};draw();
}
function tdGuide(tab){
 arRound.textContent='📖 คู่มือ';const own=owned(),secOk=TS.sec;
 let body='';
 if(tab==='t')body=ROLE_ORDER.map(r=>`<p class="mv-s">${ROLE[r].ic} ${ROLE[r].n}</p>`+Object.entries(TD_DEF).filter(([n,d])=>d.r===r).map(([n,d])=>{const hid=isSec(n)&&!secOk.includes(n);const b=Object.assign({},ROLE[r],d.b);
   return `<div class="td-gd ${own.includes(n)?'':'lk'}">${hid?'<span class="td-q">?</span>':`<img src="${PP(n).img}" alt="">`}<div><b>${hid?'??? (ตัวลับ)':esc(n)}${STARTERS.includes(n)?' ⭐':''}</b><small>${hid?'ปลดล็อกเพื่อดูข้อมูล':`${d.ic} ${esc(d.w)} · ${(b.dt||['sharp']).map(x=>DT_IC[x]).join('')} · 💰${tdCost(n)}${b.camo?' · 👁️':''}${b.air?' · 🦅':''}${b.wat==='only'?' · 🌊 วางบนน้ำเท่านั้น':b.wat==='both'?' · 🌊 วางบนน้ำได้':''}`}</small>
    ${hid?'':b.sp==='evo'?`<ul>${EVO_TXT.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:`<ul><li>🅰️ ${esc(d.A[0].n)}: ${esc(d.A[0].d)} → ${esc(d.A[1].n)}: ${esc(d.A[1].d)}</li><li>🅱️ ${esc(d.B[0].n)}: ${esc(d.B[0].d)} → ${esc(d.B[1].n)}: ${esc(d.B[1].d)}</li></ul>`}</div></div>`}).join('')).join('');
 else body=`<p class="mv-s">🎯 ชั้น</p><p class="td-sm">ตัวเลขบนศัตรู = จำนวนชั้น (1–5) · ยิ่งชั้นมากตัวยิ่งใหญ่และเร็ว · แตกทีละชั้น · หลุดเข้าหอเสียชีวิตเท่าจำนวนชั้น · สีตัว = ประเภท (<i style="color:#ef4444">●</i> ธรรมดา <i style="color:#38bdf8">●</i> อากาศ <i style="color:#a855f7">●</i> ดีบัฟ · หลายคุณสมบัติ = แบ่งสี)</p>
  <p class="mv-s">🗺️ พื้นที่พิเศษ</p><p class="td-sm">🌊 น้ำ: วางได้เฉพาะป้อมน้ำ (ภารุจ ปณิธิ) และป้อมที่วางที่ไหนก็ได้ · ⛰️ ที่สูง: ระยะ +20% · ป้อมระยะไกลบนที่สูงเห็นพราง 👻</p><p class="mv-s">⚔️ ธาตุดาเมจ</p><p class="td-sm">${Object.keys(DT_IC).map(k=>`${DT_IC[k]} ${DT_N[k]}`).join(' · ')}</p>
  <p class="mv-s">🏷️ คุณสมบัติ</p>${Object.values(PROP).map(p=>`<div class="td-gl"><span><i style="color:${p[3]};font-style:normal">●</i>${p[0]}</span><b>${p[1]}</b><small>${p[2]}</small></div>`).join('')}
  <p class="mv-s">🦅 ศัตรูอากาศ (ต้องใช้ป้อม 🦅)</p>${Object.values(AIR).map(a=>`<div class="td-gl"><span>${a.ic}</span><b>${a.n}</b><small>ชั้น ${a.L}${a.pr?' · '+a.pr.map(p=>PROP[p][0]).join(''):''}${a.kids?' · ตายแล้วปล่อยศัตรู 3 ตัว':''}</small></div>`).join('')}
  <p class="mv-s">🦠 ตัวดีบัฟป้อม</p>${DEB_ORDER.map(k=>`<div class="td-gl"><span>${DEB[k].ic}</span><b>${DEB[k].n}</b><small>${DEB[k].d}</small></div>`).join('')}
  <p class="mv-s">🚐 รถขนศัตรู</p>${Object.values(CAR).map(c=>`<div class="td-gl"><span>${c.ic}</span><b>${c.n}</b><small>HP ${c.hp}${c.pr?' · '+c.pr.map(p=>PROP[p][0]).join(''):''} · หลุดเสีย ${c.leak}❤️</small></div>`).join('')}
  <p class="mv-s">🗿 บอส</p><p class="td-sm">ทศธรรมรังสี มา 2 ร่าง: เวฟ 20 และเวฟ 40 · มี 3 เฟส · ปิดป้อม · โล่ · เรียกลูกน้อง · ฟื้นพลัง · แต่ละแมพมีร่างของตัวเอง · เวฟ 20 หลุดเข้าหอเสีย 60❤️ · เวฟ 40 หลุด = แพ้</p>`;
 arBody.innerHTML=`<div class="ar-wrap"><p class="ar-h">📖 คู่มือ</p><div class="td-tabs"><button class="ar-btn ${tab==='t'?'pri':''}" id="gT">🏯 ป้อม</button><button class="ar-btn ${tab==='e'?'pri':''}" id="gE">👾 ศัตรู</button></div>${body}<button class="ar-btn" id="gB" style="justify-content:center;margin-top:10px">⬅️ กลับ</button></div>`;
 document.getElementById('gT').onclick=()=>tdGuide('t');document.getElementById('gE').onclick=()=>tdGuide('e');document.getElementById('gB').onclick=tdHub;
}
const TD_CSS=`.td{display:flex;flex-direction:column;align-items:center;gap:6px;width:100%}
.td-hud{display:flex;gap:4px;align-items:center;justify-content:center;font-size:13px;width:100%}.td-hud span{background:#2a2230;border-radius:10px;padding:4px 6px;white-space:nowrap}.td-hud b{margin-left:3px}
.td-hud button{padding:4px 8px!important}.td-hud button,.td-act button{font:inherit;font-size:13px;background:#3a3044;color:#fff;border:1px solid rgba(255,255,255,.15);border-radius:10px;padding:5px 10px;cursor:pointer}
.td-nx{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center;font-size:13px}.td-nx i{font-style:normal}
.td-go{font:inherit;font-weight:600;font-size:14px;background:#b3123a;color:#fff;border:0;border-radius:10px;padding:6px 12px;cursor:pointer}.td-go:disabled{background:#3a3044;opacity:.8}
.td-cw{position:relative;touch-action:none}.td-cw canvas{display:block;border-radius:12px;touch-action:none}
.td-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.6);border-radius:12px}
.td-box{background:#241c2a;border:1px solid rgba(255,255,255,.15);border-radius:16px;padding:18px;width:min(340px,90%);text-align:center}.td-box h3{margin:0 0 8px;font-size:22px}.td-box p{margin:6px 0}
.td-row{display:flex;gap:8px;justify-content:center;margin-top:10px}.td-row .ar-btn{font-size:14px;padding:10px 12px}
.td-unl{display:flex;align-items:center;gap:8px;justify-content:center;color:#fde68a}.td-unl img{width:40px;height:40px;border-radius:50%;object-fit:cover;object-position:top}
.td-bot{width:min(620px,100%)}.td-deck{display:grid;grid-template-columns:repeat(6,1fr);gap:5px}
.td-card{position:relative;font:inherit;background:#2a2230;color:#fff;border:2px solid transparent;border-radius:10px;padding:4px 2px;display:flex;flex-direction:column;align-items:center;cursor:pointer;min-width:0}
.td-card img{width:38px;height:38px;border-radius:50%;object-fit:cover;object-position:top}.td-card i{position:absolute;top:2px;right:3px;font-style:normal;font-size:11px}
.td-card b{font-size:10px;font-weight:600;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.td-card small{font-size:10px;color:#ffd76a}
.td-card.on{border-color:#4ade80}.td-card.no{opacity:.45}.td-tip{font-size:12px;color:#cbb8c4;text-align:center;margin:5px 0}.td-tip a{color:#fca5a5}
.td-pan{background:#241c2a;border-radius:12px;padding:8px;display:flex;flex-direction:column;gap:6px}.td-ph{display:flex;gap:8px;align-items:center}.td-ph img{width:42px;height:42px;border-radius:50%;object-fit:cover;object-position:top}
.td-ph div{flex:1;display:flex;flex-direction:column}.td-ph b{font-size:15px}.td-ph b small{font-weight:400;color:#cbb8c4;font-size:12px}.td-ph>div>small{font-size:12px;color:#cbb8c4}
.td-x{font:inherit;background:none;border:0;color:#fff;font-size:18px;cursor:pointer}
.td-ups{display:grid;grid-template-columns:1fr 1fr;gap:6px}.td-up{font:inherit;text-align:left;background:#3a3044;color:#fff;border:1px solid rgba(255,215,106,.35);border-radius:10px;padding:6px 8px;cursor:pointer;display:flex;flex-direction:column;gap:2px}
.td-up b{font-size:13px}.td-up small{font-size:11px;color:#e5d5df;line-height:1.3}.td-up em{font-style:normal;font-size:12px;color:#ffd76a}.td-up.no{opacity:.5}
.td-lock,.td-max{font-size:12px;color:#a8a0b0;align-self:center;text-align:center}.td-max{grid-column:span 2}
.td-evo{grid-column:span 2}.td-xp{height:8px;background:#111;border-radius:4px;overflow:hidden}.td-xp i{display:block;height:100%;background:linear-gradient(90deg,#f59e0b,#fde68a)}
.td-evo small{font-size:12px;color:#ffd76a}.td-evo ul{margin:4px 0 0;padding-left:16px;font-size:11px;color:#8a7f92}.td-evo li.ok{color:#e5d5df}
.td-act{display:flex;gap:6px;flex-wrap:wrap}.td-act button{flex:1}
.td-map{flex-direction:row}.td-map small{display:block;font-size:12px;color:#cbb8c4;font-weight:400}.td-map.lk{opacity:.5}
.td-dk{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:6px}.td-dc{position:relative;font:inherit;background:#2a2230;color:#fff;border:2px solid transparent;border-radius:12px;padding:6px;display:flex;flex-direction:column;align-items:center;cursor:pointer}
.td-dc img{width:52px;height:52px;border-radius:50%;object-fit:cover;object-position:top}.td-dc b{font-size:12px}.td-dc small{font-size:10px;color:#cbb8c4}.td-dc i{position:absolute;top:4px;right:6px;font-style:normal}
.td-dc em{position:absolute;top:4px;left:6px;font-style:normal;background:#4ade80;color:#111;border-radius:50%;width:18px;height:18px;font-size:12px;font-weight:700}.td-dc.on{border-color:#4ade80}
.td-tk{text-align:center;font-size:22px;font-weight:700;margin:0}.td-got{display:flex;flex-direction:column;align-items:center;gap:4px;background:#2a2230;border:1px solid #fde68a;border-radius:16px;padding:14px}
.td-got img{width:96px;height:96px;border-radius:50%;object-fit:cover;object-position:top}.td-got b{font-size:20px}.td-got small{color:#cbb8c4}
.td-pk{display:flex;gap:10px;align-items:center;background:#2a2230;border-radius:12px;padding:8px 10px}.td-pk .ic{font-size:22px}.td-pk>span:nth-child(2){flex:1;display:flex;flex-direction:column}.td-pk small{color:#ffd76a;letter-spacing:2px}
.td-pk .ar-btn{font-size:13px;padding:6px 10px}.td-pk em{font-style:normal;color:#4ade80;font-weight:700}
.td-tabs{display:flex;gap:8px}.td-tabs .ar-btn{flex:1;justify-content:center;font-size:14px;padding:8px}
.td-gd{display:flex;gap:8px;background:#2a2230;border-radius:12px;padding:8px;margin-bottom:6px}.td-gd img,.td-q{width:40px;height:40px;border-radius:50%;object-fit:cover;object-position:top;flex:none}
.td-q{display:flex;align-items:center;justify-content:center;background:#3a3044;font-weight:700}.td-gd b{font-size:14px}.td-gd small{display:block;font-size:12px;color:#cbb8c4}.td-gd ul{margin:4px 0 0;padding-left:16px;font-size:11px;color:#e5d5df}.td-gd.lk{opacity:.6}
.td-gl{display:flex;gap:8px;align-items:center;font-size:13px;margin:3px 0}.td-gl span{width:24px;text-align:center}.td-gl small{color:#cbb8c4}.td-sm{font-size:13px;color:#cbb8c4}.td-err{font-size:11px;color:#fca5a5;margin:4px 0;word-break:break-all;text-align:center}
@media (max-width:420px){.td-ups{grid-template-columns:1fr}.td-max{grid-column:auto}.td-evo{grid-column:auto}}`;
function tdOpen(){if(!document.getElementById('tdCss')){const s=document.createElement('style');s.id='tdCss';s.textContent=TD_CSS;document.head.appendChild(s)}tdHub()}
window.TD={open:tdOpen,_:()=>({G,TS,newRun,step,mkT,placeOk,startWave,callEarly,genWave,mkE,MAPS,TD_DEF,tdCost,recalc,upCost,nearPath,set:(o)=>{if(o.G!==undefined)G=o.G}})};
})();
