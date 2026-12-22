/* REALISM MAP DATA — single source for every map addition: 5 new maps, variants for all 10, hidden entrances, prop art, ground paint.
 * Loaded by realism.html (production, canvas) AND realism/play.html (Phaser test build). Data + pure helpers only: simulation, collision, damage and navigation
 * stay in realism.html (cover[] / dmgCover / navBuild). Everything here is deterministic: no Math.random.
 *
 * map     : {n,en,ic,env,d,fixed,sp:[team0,team1],pts:[3],sites:[2],floor,build(L),ground(ctx),lamps:[[x,y]],hid:[...],vars:{key:variant}}
 * variant : {n,d, night,dark(no main power),alarm, vis,gust,wx,step, em:[[x,y,r,col,opts]], fire:[[x,y,r]], smoke:[[x,y,r]], wat:[[x,y,w,h]], cut:[[x,y,w,h]], add(L)}
 * hidden  : {id,type,room:[x,y,w,h]|null,to,ents:[{id,side,at,len,mat,hp}|{id,rect,mat,hp}]}  room walls are indestructible, only the marked panels break. */
(function(){'use strict';
window.RLM_MAPDATA=function(K){const {R,seg,ring,W,H}=K;
/* P: ordinary cover (same splitting + material HP as R) tagged with a prop skin */
const P=(L,x,y,w,h,m,k)=>{const n=L.length;R(L,x,y,w,h,m);for(let i=n;i<L.length;i++){L[i].k=k;L[i].pi=i-n;L[i].pn=L.length-n}};
const PS=(L,A,m,k)=>A.forEach(a=>P(L,a[0],a[1],a[2],a[3],m,k));
const B=(L,A)=>A.forEach(([x,y])=>R(L,x,y,30,30,'b'));
const rg=(L,x,y,w,h,t,m,g,k)=>{const n=L.length;ring(L,x,y,w,h,t,m,g);for(let i=n;i<L.length;i++)L[i].k=k};
const sg=(L,hor,f,a,b,t,m,g,k)=>{const n=L.length;seg(L,hor,f,a,b,t,m,g);for(let i=n;i<L.length;i++)L[i].k=k};
const edge=L=>rg(L,20,20,1960,1200,18,'x',null,'edge');
/* ground paint helpers */
const g=(d,c,x,y,w,h)=>{d.fillStyle=c;d.fillRect(x,y,w,h)};
const ln=(d,c,lw,x1,y1,x2,y2,dash)=>{d.save();d.strokeStyle=c;d.lineWidth=lw;if(dash)d.setLineDash(dash);d.beginPath();d.moveTo(x1,y1);d.lineTo(x2,y2);d.stroke();d.restore()};
const haz=(d,x,y,w,h)=>{d.save();d.beginPath();d.rect(x,y,w,h);d.clip();d.fillStyle='rgba(224,168,40,.30)';for(let i=-h;i<w+h;i+=24){d.beginPath();d.moveTo(x+i,y+h);d.lineTo(x+i+h,y);d.lineTo(x+i+h+11,y);d.lineTo(x+i+11,y+h);d.fill()}d.restore()};
const speck=(d,c,n,s,a)=>{let q=s;const r=()=>(q=(q*1664525+1013904223)>>>0)/4294967296;d.fillStyle=c;for(let i=0;i<n;i++){const x=40+r()*(W-80),y=40+r()*(H-80),z=a*(.4+r());d.beginPath();d.ellipse(x,y,z,z*(.5+r()*.5),r()*3,0,7);d.fill()}};

const M={};
/* ===================== 06 METRO TERMINAL — long platforms cut by trains; ticket hall N, service corridors S ===================== */
M.metro={n:'สถานีรถไฟใต้ดิน',en:'Metro Terminal',ic:'🚇',env:'ใต้ดิน · ชานชาลายาว',d:'ชานชาลายาวกับขบวนรถจอดขวาง · โถงขายตั๋วด้านเหนือ · ทางซ่อมบำรุงด้านใต้',fixed:1,floor:'#2d363c',
 sp:[[50,400,150,440],[1800,400,150,440]],pts:[[760,190],[1000,700],[1330,1075]],sites:[[620,190],[1420,1075]],
 lamps:[[330,430],[760,430],[1220,430],[1650,430],[330,730],[900,730],[1540,730],[560,110],[980,110],[1620,110],[300,1080],[1140,1010],[1700,1080]],
 build(L){edge(L);
  sg(L,1,330,38,1962,16,'c',[[420,90],[820,110],[1170,90],[1454,108],[1700,90]],'tile');           /* hall <-> north platform */
  sg(L,1,930,38,1962,16,'c',[[160,90],[450,90],[1000,100],[1330,90],[1760,90]],'tile');            /* south platform <-> service */
  sg(L,0,250,346,930,16,'x',[[430,90],[580,90],[850,90]],'tile');sg(L,0,1734,346,930,16,'x',[[470,90],[700,100],[850,90]],'tile'); /* tunnel portals */
  sg(L,0,1290,38,330,14,'c',[[130,90]],'tile');sg(L,0,1590,38,330,14,'c',[[230,90]],'tile');sg(L,0,300,38,330,14,'c',[[150,90]],'tile');
  P(L,470,532,250,86,'m','train');P(L,810,532,250,86,'m','train');P(L,1180,532,320,86,'m','train');  /* line 1 */
  P(L,330,776,300,86,'m','train');P(L,1120,776,250,86,'m','train');P(L,1470,776,170,86,'m','train'); /* line 2 */
  PS(L,[[380,684,26,26],[600,684,26,26],[820,684,26,26],[1160,684,26,26],[1390,684,26,26],[1610,684,26,26]],'c','pillar');
  PS(L,[[560,420,70,22],[980,400,70,22],[1330,440,70,22],[730,884,70,20],[1240,884,70,20]],'w','bench');
  PS(L,[[480,240,24,56],[600,240,24,56],[720,240,24,56],[900,240,24,56],[1020,240,24,56]],'m','turnstile');
  PS(L,[[430,60,120,36],[860,60,110,36],[1140,150,44,90]],'w','kiosk');P(L,1100,60,60,30,'m','machine');P(L,1360,220,70,50,'w','crate');P(L,1720,70,150,34,'w','desk');P(L,1660,250,40,40,'m','machine');
  P(L,120,150,90,40,'w','desk');P(L,140,1060,60,60,'w','crate');P(L,330,1110,110,34,'m','pipe');P(L,460,1000,40,60,'m','cabinet');
  sg(L,0,1540,946,1202,14,'c',[[1080,100]],'tile');P(L,1060,1100,120,30,'m','pipe');P(L,1220,1010,44,60,'m','cabinet');P(L,1450,1130,60,44,'w','crate');P(L,1640,1010,44,70,'m','cabinet');P(L,1780,1110,110,34,'m','pipe');
  P(L,540,946,330,64,'x','rock');P(L,540,1118,330,84,'x','rock');B(L,[[1870,960]])},
 ground(d){g(d,'rgba(8,9,11,.55)',38,520,1924,112);g(d,'rgba(8,9,11,.55)',38,764,1924,112);for(const y of [548,602,792,846]){ln(d,'rgba(160,170,180,.35)',3,38,y,1962,y)}for(let x=50;x<1960;x+=26){g(d,'rgba(90,72,52,.35)',x,538,9,76);g(d,'rgba(90,72,52,.35)',x,782,9,76)}
  for(const y of [512,632,756,876])g(d,'rgba(233,196,60,.42)',38,y,1924,5);for(let x=320;x<1290;x+=40)for(let y=40;y<330;y+=40)if(((x+y)/40|0)%2)g(d,'rgba(255,255,255,.035)',x,y,40,40)},
 hid:[{id:'metro-tunnel',type:'boarded',to:'west service room ↔ east service hall',room:[540,1010,330,108],ents:[{id:'w',side:'l',at:1064,len:80,mat:'w',hp:140},{id:'e',side:'r',at:1064,len:80,mat:'w',hp:140}]},
  {id:'metro-link',type:'maintenance',to:'staff room ↔ north platform',room:[1400,238,108,108],ents:[{id:'n',side:'t',at:1454,len:80,mat:'m',hp:240},{id:'s',side:'b',at:1454,len:80,mat:'m',hp:240}]}],
 vars:{std:{n:'เปิดให้บริการ',en:'Operational',d:'ไฟสว่างเต็มสถานี'},
  blackout:{n:'ไฟดับทั้งสถานี',en:'Station Blackout',d:'มืดสนิท เหลือไฟทางออก · ขบวนกลางเปิดประตูทะลุได้',night:1,dark:1,em:[[420,360,70,'#7dffa0',{tag:'exit'}],[820,360,70,'#7dffa0',{tag:'exit'}],[1700,360,70,'#7dffa0',{tag:'exit'}],[1000,960,70,'#7dffa0',{tag:'exit'}],[450,960,70,'#7dffa0',{tag:'exit'}]],cut:[[880,532,100,86]]},
  flood:{n:'น้ำท่วมราง',en:'Flooded Platform',d:'รางทั้งสองน้ำท่วม เดินช้า · ขบวนสาย 2 หนึ่งตู้ถูกพัดหาย',wat:[[38,520,1924,112],[38,764,1924,112]],vis:.92,cut:[[1120,776,250,86]],add(L){PS(L,[[660,806,60,30],[1260,800,60,30]],'w','crate')}},
  evac:{n:'อพยพฉุกเฉิน',en:'Emergency Evacuation',d:'ไฟแดง ควัน · แผงกั้นปิดช่องกลาง สัมภาระเกลื่อน',night:1,dark:1,alarm:1,em:[[700,120,170,'#ff4a3a',{pulse:1,ph:1}],[1000,430,170,'#ff4a3a',{pulse:1,ph:2}],[1500,700,170,'#ff4a3a',{pulse:1,ph:3}],[500,700,170,'#ff4a3a',{pulse:1,ph:4}],[1300,1070,170,'#ff4a3a',{pulse:1,ph:5}],[160,620,150,'#ff4a3a',{pulse:1,ph:6}],[1850,620,150,'#ff4a3a',{pulse:1,ph:7}]],smoke:[[1090,700,80],[700,440,70]],add(L){P(L,775,326,90,24,'m','barrier');PS(L,[[880,690,50,26],[1240,430,46,30],[660,150,40,30],[1500,700,46,30]],'w','luggage')}}}};
/* ===================== 07 BORDER CHECKPOINT — one hard wall across the middle: lanes, a building, an alley ===================== */
M.checkpoint={n:'ด่านชายแดน',en:'Border Checkpoint',ic:'🛂',env:'กลางแจ้ง · คอขวด',d:'กำแพงพรมแดนผ่ากลางแผนที่ · ช่องตรวจ 3 เลน อาคารตรวจค้น และตรอกด้านใต้',fixed:1,floor:'#393d41',
 sp:[[50,400,150,420],[1800,400,150,420]],pts:[[1000,210],[990,640],[960,1060]],sites:[[1060,170],[1330,1060]],
 lamps:[[600,470],[600,780],[1380,470],[1380,780],[930,110],[1100,280],[430,300],[1600,260],[700,1130],[1560,1130],[958,560],[1030,720]],
 build(L){edge(L);
  rg(L,820,60,360,300,18,'c',{t:[],l:[[250,90]],r:[[160,108],[290,80]],b:[[900,90],[1100,80]]},'wall');P(L,994,120,14,100,'c','wall');P(L,900,150,60,30,'w','desk');P(L,1060,250,80,26,'m','scanner');P(L,870,270,40,26,'w','desk');
  sg(L,0,990,360,1202,20,'x',[[500,90],[640,100],[780,90],[940,90],[1140,90]],'bwall');
  PS(L,[[974,548,52,42],[974,693,52,42]],'c','booth');
  PS(L,[[790,560,120,18],[790,700,120,18],[1090,560,120,18],[1090,700,120,18]],'c','barrier');
  PS(L,[[640,480,100,46],[540,620,100,46],[690,740,100,46]],'m','car');P(L,1260,600,150,60,'m','truck');P(L,1480,480,100,46,'m','car');P(L,1330,790,100,46,'m','car');
  PS(L,[[430,440,50,50],[1300,420,50,50]],'x','tower');PS(L,[[380,820,110,24],[560,390,24,90],[1500,700,24,100],[1420,330,110,24]],'w','sandbag');
  rg(L,300,90,300,220,16,'c',{b:[[380,80]],r:[[200,80]]},'wall');P(L,400,150,90,30,'w','desk');P(L,340,230,40,40,'w','crate');
  rg(L,1380,80,330,190,16,'c',{l:[[180,80]],b:[[1620,90]]},'wall');P(L,1480,130,40,80,'m','rack');P(L,1590,130,40,60,'m','rack');
  sg(L,1,900,280,960,12,'w',[[440,90],[740,90]],'fence');sg(L,1,890,1040,1720,12,'w',[[1160,90],[1540,90]],'fence');
  rg(L,460,960,330,170,16,'w',{l:[[1045,80]],t:[[620,80]],r:[[1045,80]]},'plank');P(L,560,1060,60,40,'w','crate');P(L,690,1010,40,40,'w','crate');
  rg(L,1200,960,280,180,16,'c',{l:[[1050,80]],t:[[1400,80]],r:[[1050,80]]},'wall');P(L,1300,980,30,60,'m','rack');P(L,860,1010,44,44,'m','dumpster');P(L,1610,1000,90,46,'m','car');P(L,1100,1130,44,44,'w','crate');P(L,250,1040,60,60,'w','crate');B(L,[[760,430],[1220,820],[640,1150],[1760,960]])},
 ground(d){g(d,'rgba(70,74,80,.30)',38,450,1924,380);for(const y of [570,710])ln(d,'rgba(235,235,225,.28)',4,220,y,1790,y,[34,26]);ln(d,'rgba(235,235,225,.4)',6,770,470,770,810);ln(d,'rgba(235,235,225,.4)',6,1230,470,1230,810);haz(d,930,450,60,90);haz(d,1010,450,60,90);haz(d,930,735,60,95);haz(d,1010,735,60,95);speck(d,'rgba(90,84,60,.20)',40,41,30)},
 hid:[{id:'cp-inspection',type:'false-wall',to:'inspection room ↔ east yard',room:[1162,106,108,108],ents:[{id:'w',side:'l',at:160,len:80,mat:'c',hp:230},{id:'e',side:'b',at:1216,len:80,mat:'c',hp:230}]},
  {id:'cp-fence',type:'exterior',to:'south-west alley ↔ south-east alley',room:null,ents:[{id:'f',rect:[990,1095,20,90],mat:'w',hp:140}]}],
 vars:{std:{n:'เปิดด่านปกติ',en:'Active Checkpoint',d:'ช่องตรวจเปิดทุกเลน รถจอดรอตรวจ'},
  abandoned:{n:'ด่านร้าง',en:'Abandoned',d:'รถหายหมด กำแพงกลางถล่มหนึ่งช่วง · โล่งและยิงไกลขึ้น',cut:[[640,480,100,46],[690,740,100,46],[1480,480,100,46],[790,560,120,18],[1090,700,120,18]],open:[[990,820,20,75]],add(L){PS(L,[[930,850,44,30],[1040,840,44,30]],'c','rubble')}},
  riot:{n:'ควบคุมจลาจล',en:'Riot Control',d:'เลนกลางถูกปิด ควันแก๊สลอย · ยางไหม้กลางถนน',smoke:[[860,640,80],[1150,480,75]],fire:[[620,570,44],[1310,720,44]],add(L){P(L,986,590,28,103,'m','barrier');PS(L,[[700,620,24,90],[1190,610,24,90]],'m','shield')}},
  night:{n:'ตรวจยามค่ำ',en:'Night Inspection',d:'กลางคืน ไฟสปอตไลต์ส่องเลนตรวจ · รถบรรทุกจอดปิดเลนเหนือ',night:1,add(L){P(L,1080,478,120,48,'m','truck')},cut:[[1260,600,150,60]]}}};
/* ===================== 08 OLD QUARTER — thirteen buildings, crooked streets ===================== */
M.oldquarter={n:'ย่านเมืองเก่า',en:'Old Quarter',ic:'🏮',env:'เมืองหนาแน่น · หักมุม',d:'ตรอกแคบ มุมหักถี่ ตึกเดินทะลุถึงกัน · ลานกลางเป็นจุดชิง',fixed:1,floor:'#413a32',
 sp:[[50,400,130,440],[1810,400,130,440]],pts:[[740,610],[1190,655],[1590,760]],sites:[[1140,470],[810,1000]],
 lamps:[[600,400],[960,280],[1330,320],[510,790],[1340,650],[960,830],[1440,780],[620,840],[220,340],[1760,340],[1020,970],[1420,1170]],
 build(L){edge(L);
  rg(L,260,60,300,230,16,'c',{b:[[410,80]],r:[[180,80]]},'brick');rg(L,660,60,230,290,16,'c',{l:[[250,80]],b:[[800,80]]},'brick');P(L,1000,60,170,180,'x','tower');rg(L,1280,60,390,220,16,'w',{l:[[190,80]],b:[[1370,80],[1580,80]]},'plank');
  rg(L,240,400,220,330,16,'w',{r:[[600,80]],b:[[330,80]],l:[[480,80]]},'plank');rg(L,560,450,360,320,16,'c',{t:[[720,90]],b:[[660,90]],r:[[524,108],[690,80]],l:[[620,90]]},'brick');
  rg(L,1020,360,250,240,16,'c',{t:[[1160,80]],b:[[1110,80]],l:[[524,108]],r:[[500,80]]},'brick');rg(L,1400,400,280,300,16,'c',{l:[[560,80]],t:[[1560,80]],r:[[600,80]]},'brick');
  rg(L,250,830,330,280,16,'c',{t:[[470,80]],r:[[910,80],[1040,108]]},'brick');rg(L,680,880,260,230,16,'w',{t:[[790,80]],r:[[990,80]],l:[[1040,108]]},'plank');
  rg(L,1060,700,250,200,16,'w',{l:[[800,80]],b:[[1210,80]]},'plank');rg(L,1060,1000,330,120,16,'c',{t:[[1150,80]],r:[[1060,80]]},'brick');rg(L,1480,820,250,290,16,'c',{l:[[960,80]],t:[[1620,80]]},'brick');
  P(L,400,130,70,30,'w','counter');P(L,740,130,40,90,'w','counter');P(L,1440,130,110,30,'w','counter');P(L,300,520,80,30,'w','counter');P(L,720,590,44,44,'c','fountain');P(L,620,500,40,30,'w','crate');P(L,840,700,40,30,'w','crate');P(L,1120,440,30,80,'w','counter');
  P(L,1500,520,80,34,'w','counter');P(L,330,960,90,34,'w','counter');P(L,770,970,34,60,'w','counter');P(L,1160,790,70,30,'w','counter');P(L,1560,940,34,80,'w','counter');P(L,1260,1050,60,26,'w','crate');
  P(L,590,330,40,40,'c','well');P(L,1340,420,40,30,'m','dumpster');P(L,970,650,34,50,'m','dumpster');P(L,1720,500,40,90,'m','car');P(L,1400,740,50,30,'w','crate');P(L,480,760,40,30,'w','crate');B(L,[[950,280],[1330,960],[210,760],[1750,760]])},
 ground(d){for(let y=40,r=0;y<1200;y+=22,r++)for(let x=40+(r%2)*16;x<1960;x+=32){d.strokeStyle='rgba(255,240,215,.045)';d.lineWidth=1;d.strokeRect(x,y,30,20)}ln(d,'rgba(20,24,30,.35)',10,610,40,610,440);ln(d,'rgba(20,24,30,.35)',10,1345,290,1345,1190);speck(d,'rgba(0,0,0,.16)',34,77,26)},
 hid:[{id:'oq-court',type:'false-wall',to:'courtyard ↔ guild house',room:[904,470,132,108],ents:[{id:'w',side:'l',at:524,len:80,mat:'c',hp:230},{id:'e',side:'r',at:524,len:80,mat:'c',hp:230}]},
  {id:'oq-shop',type:'boarded',to:'west workshop ↔ corner shop',room:[564,986,132,108],ents:[{id:'w',side:'l',at:1040,len:80,mat:'w',hp:140},{id:'e',side:'r',at:1040,len:80,mat:'w',hp:140}]}],
 vars:{std:{n:'มีผู้อยู่อาศัย',en:'Occupied District',d:'ตึกครบทุกหลัง ตรอกปกติ'},
  market:{n:'วันตลาดนัด',en:'Market Day',d:'แผงขายของเต็มถนน ที่กำบังไม้เยอะ พังง่าย',add(L){PS(L,[[610,790,70,26],[960,330,30,70],[960,700,30,70],[1300,330,70,26],[1330,560,30,70],[1420,740,70,26],[500,330,60,26],[190,860,30,70],[980,930,70,26],[1410,900,30,70],[1740,640,30,70],[640,400,60,24]],'w','stall')}},
  fire:{n:'เพลิงไหม้ย่าน',en:'Firestorm',d:'ไฟไหม้สองหลัง ผนังพังเปิดทะลุ · ควันบังตา ระวังไฟ',night:0,vis:.85,fire:[[1200,180,46],[1200,860,40],[340,640,42]],smoke:[[1240,300,75],[980,820,80],[500,560,65]],cut:[[1120,884,70,20],[1296,790,20,80],[240,560,20,90]],add(L){PS(L,[[1330,860,46,30],[200,600,34,40]],'c','rubble')}},
  night:{n:'ลาดตระเวนยามดึก',en:'Night Patrol',d:'กลางคืน โคมไฟถนน · มีแผงกั้นสองตรอก',night:1,add(L){P(L,928,600,90,20,'m','barrier');P(L,1290,300,20,60,'m','barrier')}}}};
/* ===================== 09 QUARRY — open bowl, few solid rocks ===================== */
const rock=(L,A)=>A.forEach(a=>P(L,a[0],a[1],a[2],a[3],'x','rock'));
M.quarry={n:'เหมืองหิน',en:'Quarry',ic:'⛏️',env:'เปิดโล่ง · ระยะไกล',d:'หลุมขุดเปิดโล่งตรงกลาง ที่กำบังน้อยแต่แข็ง · ทางอ้อมหลังแนวหินทั้งสองฝั่ง',fixed:1,floor:'#524a3f',
 sp:[[60,330,140,380],[1800,540,140,380]],pts:[[960,640],[540,1010],[1500,250]],sites:[[1010,330],[1130,980]],
 lamps:[[300,250],[620,560],[980,470],[1330,820],[1660,420],[760,1050],[1440,130],[1180,650],[420,820]],
 build(L){edge(L);
  rock(L,[[640,120,560,30],[640,258,560,30],[700,500,70,110],[1190,440,120,60],[880,800,142,60],[1130,800,50,80],[300,520,70,120],[1610,620,90,110],[420,250,110,60],[1450,900,130,60]]);
  rg(L,1380,70,330,210,16,'m',{l:[[190,80]],b:[[1480,80],[1640,80]]},'metal');P(L,1540,110,90,70,'m','crusher');P(L,1420,100,50,40,'m','cabinet');
  rg(L,240,920,260,200,14,'w',{t:[[330,80]],r:[[1030,80]]},'plank');P(L,300,1040,90,30,'w','desk');P(L,420,960,40,40,'w','crate');
  P(L,560,700,120,70,'m','excav');P(L,1000,540,120,64,'m','truck');P(L,1380,560,120,60,'m','truck');P(L,900,1000,130,70,'m','excav');
  P(L,1290,1060,190,20,'m','conveyor');P(L,600,940,20,150,'m','conveyor');PS(L,[[840,400,60,30],[1710,1000,60,30],[760,1130,60,30]],'c','slab');PS(L,[[1700,220,60,60],[190,240,50,50],[1620,1050,50,50]],'w','crate');B(L,[[1010,430],[1300,680],[700,1000],[1560,430],[380,740]])},
 ground(d){d.save();for(let i=0;i<5;i++){d.strokeStyle='rgba(18,14,10,'+(.34-i*.05)+')';d.lineWidth=16-i*2;d.beginPath();d.ellipse(970,640,520-i*62,330-i*42,.08,0,7);d.stroke()}d.restore();ln(d,'rgba(150,130,100,.16)',46,40,520,520,470);ln(d,'rgba(150,130,100,.16)',46,1500,760,1960,740);ln(d,'rgba(0,0,0,.18)',5,60,505,560,455);ln(d,'rgba(0,0,0,.18)',5,60,540,560,490);speck(d,'rgba(190,170,140,.13)',120,19,14)},
 hid:[{id:'qr-tunnel',type:'collapsed',to:'west haul road ↔ crusher yard',room:[640,150,560,108],ents:[{id:'w',side:'l',at:204,len:80,mat:'c',hp:260},{id:'e',side:'r',at:204,len:80,mat:'w',hp:140},{id:'s',side:'b',at:900,len:80,mat:'c',hp:260,through:[860,258,80,30]}]},
  {id:'qr-dig',type:'concealed',to:'pit floor ↔ south dig',room:[1022,800,108,108],ents:[{id:'n',side:'t',at:1076,len:80,mat:'c',hp:230},{id:'s',side:'b',at:1076,len:80,mat:'c',hp:230}]}],
 vars:{std:{n:'กำลังขุด',en:'Active Extraction',d:'เครื่องจักรจอดครบ ทัศนวิสัยเต็ม'},
  dust:{n:'พายุฝุ่น',en:'Dust Storm',d:'ฝุ่นพัดเป็นระลอก มองได้สั้นลงมากช่วงลมแรง',wx:'dust',vis:.62,gust:.2,add(L){PS(L,[[620,420,60,24],[1260,900,60,24]],'w','sandbag')}},
  rain:{n:'ฝนหนัก',en:'Heavy Rain',d:'ก้นหลุมน้ำขัง เดินช้า · เสียงฝนกลบเสียงฝีเท้า',wx:'rain',vis:.84,step:.6,wat:[[760,660,360,110],[840,500,150,160]],cut:[[1000,540,120,64]]},
  abandoned:{n:'เหมืองร้าง',en:'Abandoned Site',d:'เครื่องจักรถูกขนออก โรงโม่ผุพังเปิดโล่ง · ที่กำบังน้อยที่สุด',cut:[[560,700,120,70],[1380,560,120,60],[600,900,20,190],[1694,130,20,90],[1380,70,60,20]],add(L){PS(L,[[1000,700,50,26],[620,740,50,26]],'c','rubble')}}}};
/* ===================== 10 POWER STATION — turbine hall N, transformer yard SW, control block SE, cable trench between ===================== */
M.powerstation={n:'โรงไฟฟ้า',en:'Power Station',ic:'⚡',env:'อุตสาหกรรม · ในร่มสลับกลางแจ้ง',d:'โถงกังหันเต็มไปด้วยเครื่องจักร · ลานหม้อแปลงกลางแจ้ง · ห้องควบคุมและร่องสายเคเบิล',fixed:1,floor:'#343c42',
 sp:[[50,380,140,420],[1810,380,140,420]],pts:[[960,250],[620,930],[1380,960]],sites:[[1120,250],[1330,1010]],
 lamps:[[520,120],[860,110],[1240,110],[1560,120],[700,430],[1300,430],[300,600],[1000,590],[1660,600],[420,800],[800,1140],[1180,840],[1480,1120],[1740,1000]],
 build(L){edge(L);
  rg(L,440,60,1120,440,18,'c',{l:[[170,90],[400,90]],r:[[130,90],[380,90]],b:[[560,90],[880,100],[1200,90],[1454,108]]},'metal');
  P(L,560,150,250,70,'m','turbine');P(L,910,150,150,70,'m','turbine');P(L,1220,150,220,70,'m','turbine');P(L,640,320,150,60,'m','turbine');P(L,1010,330,250,60,'m','turbine');PS(L,[[860,100,24,60],[500,290,24,70],[1330,270,24,60],[890,390,60,24]],'m','cabinet');
  sg(L,1,560,300,820,14,'c',[[460,90],[700,90]],'wall');sg(L,1,560,940,1700,14,'c',[[1080,90],[1330,90],[1600,90]],'wall');sg(L,1,656,300,900,14,'c',[[360,90],[620,90],[830,90]],'wall');sg(L,1,656,1060,1700,14,'c',[[1150,90],[1500,90]],'wall');
  PS(L,[[420,590,70,20],[760,610,60,20],[1200,590,70,20],[1440,610,60,20]],'m','pipe');
  sg(L,0,300,740,1130,10,'w',[[840,90],[1040,90]],'fence');sg(L,0,900,740,1130,10,'w',[[800,90],[1010,90]],'fence');sg(L,1,1130,300,900,10,'w',[[620,90]],'fence');
  PS(L,[[380,750,90,70],[560,750,90,70],[740,750,90,70],[380,930,90,70],[740,930,90,70],[480,1050,60,50]],'m','trans');
  rg(L,1100,760,520,350,18,'c',{l:[[850,90]],t:[[1280,90]],r:[[830,90]],b:[[1420,108]]},'wall');sg(L,0,1360,778,1092,12,'c',[[840,90],[1030,90]],'wall');sg(L,1,940,1372,1602,12,'c',[[1550,90]],'wall');
  PS(L,[[1160,900,120,30],[1450,820,100,30],[1200,1000,90,28]],'w','console');P(L,1440,1020,30,60,'m','cabinet');
  PS(L,[[1690,760,80,80],[1690,930,80,80]],'m','cooler');P(L,1700,1100,110,34,'m','pipe');PS(L,[[240,110,90,44],[240,260,60,44]],'m','drum');P(L,1660,170,110,50,'m','truck');P(L,1000,840,44,44,'w','crate');P(L,980,1040,50,50,'w','crate');P(L,220,1000,40,60,'m','cabinet');B(L,[[350,330],[1640,320],[960,960],[1650,900],[230,880]])},
 ground(d){g(d,'rgba(0,0,0,.30)',300,574,1400,82);for(let x=310;x<1700;x+=30)g(d,'rgba(170,180,190,.07)',x,576,4,78);haz(d,440,505,1120,14);g(d,'rgba(120,125,120,.12)',310,740,590,390);haz(d,360,834,500,10);haz(d,360,1012,500,10);for(let x=458;x<1540;x+=54)ln(d,'rgba(255,255,255,.035)',1,x,78,x,482)},
 hid:[{id:'ps-cable',type:'maintenance',to:'turbine hall ↔ cable trench (east)',room:[1400,466,108,108],ents:[{id:'n',side:'t',at:1454,len:80,mat:'m',hp:240},{id:'s',side:'b',at:1454,len:80,mat:'m',hp:240,clear:[1400,556,108,20]}]},
  {id:'ps-control',type:'false-wall',to:'control room ↔ south perimeter',room:[1366,1092,108,110],ents:[{id:'n',side:'t',at:1420,len:80,mat:'c',hp:230},{id:'w',side:'l',at:1148,len:78,mat:'c',hp:230}]}],
 vars:{std:{n:'เดินเครื่องเต็มกำลัง',en:'Full Power',d:'ไฟสว่าง เครื่องจักรครบ'},
  grid:{n:'ไฟฟ้าขัดข้อง',en:'Grid Failure',d:'โรงมืดสนิท ประตูไฟฟ้าค้างปิดหนึ่งบาน',night:1,dark:1,em:[[880,470,70,'#7dffa0',{tag:'exit'}],[485,170,70,'#7dffa0',{tag:'exit'}],[1515,380,70,'#7dffa0',{tag:'exit'}],[1280,790,70,'#7dffa0',{tag:'exit'}]],add(L){P(L,515,482,90,18,'m','barrier')}},
  emergency:{n:'ไฟฉุกเฉิน',en:'Emergency Lighting',d:'ไฟแดงกะพริบ ไอน้ำรั่วบังทาง',night:1,dark:1,alarm:1,em:[[700,260,180,'#ff4a3a',{pulse:1,ph:1}],[1150,270,180,'#ff4a3a',{pulse:1,ph:2}],[500,610,150,'#ff4a3a',{pulse:1,ph:3}],[1300,610,150,'#ff4a3a',{pulse:1,ph:4}],[1230,950,180,'#ff4a3a',{pulse:1,ph:5}],[620,890,180,'#ff4a3a',{pulse:1,ph:6}]],smoke:[[860,270,70],[1000,615,60]],cut:[[890,390,60,24]]},
  critical:{n:'เสียหายวิกฤต',en:'Critical Damage',d:'หม้อแปลงไหม้ ผนังโถงพังเปิดทางใหม่ · ระวังไฟ',vis:.9,fire:[[600,885,46],[1500,250,44],[1000,450,38]],smoke:[[700,870,75],[1450,300,70]],cut:[[740,482,90,18],[1320,482,60,18],[900,900,10,60],[560,750,90,70]],add(L){PS(L,[[780,520,50,24],[1340,520,46,24],[930,900,40,30]],'c','rubble')}}}};

/* ===================== additions for the five original maps (geometry itself stays in realism.html) ===================== */
const X={};
X.yard={en:'Factory Yard',env:'กลางแจ้ง · อุตสาหกรรม',skin:{m:'container',w:'crate'},lamps:[[300,180],[560,480],[1000,460],[1420,460],[1700,600],[700,980],[1220,900],[1000,1100],[360,900]],
 hid:[{id:'yd-container',type:'concealed',to:'north lane ↔ centre lane',room:[1060,296,180,108],ents:[{id:'w',side:'l',at:350,len:80,mat:'m',hp:240},{id:'e',side:'r',at:350,len:80,mat:'m',hp:240}]},
  {id:'yd-fence',type:'exterior',to:'south-west lane ↔ south-east lane',room:null,walls:[[1180,1040,16,55],[1180,1185,16,55]],ents:[{id:'f',rect:[1180,1095,16,90],mat:'w',hp:140}]}],
 vars:{std:{n:'กะปกติ',en:'Standard Shift',d:'แบบเดิม · ผังสุ่มเล็กน้อยทุกแมตช์'},rain:{n:'ฝนหนัก',en:'Heavy Rain',d:'มองสั้นลง เสียงฝีเท้าเบาลง ลานกลางน้ำขัง',wx:'rain',vis:.84,step:.6,wat:[[820,560,240,150]]},
  smoke:{n:'เหตุควันรั่ว',en:'Smoke Incident',d:'ควันหนาสามจุด ถังไหม้หนึ่งจุด',smoke:[[760,560,90],[1330,620,90],[1000,880,80]],fire:[[1090,440,38]],add(L){P(L,860,470,60,40,'c','rubble')}},
  night:{n:'กะกลางคืน',en:'Night Shift',d:'กลางคืน ไฟเสาส่องลาน · มีตู้เพิ่มหนึ่งแนว',night:1,add(L){P(L,860,640,140,44,'m','container')}}}};
X.ware={en:'Warehouse',env:'ในอาคาร · แคบ',skin:{w:'rack',c:'wall'},lamps:[[300,460],[300,860],[700,120],[1300,120],[980,480],[980,820],[700,1080],[1300,1080],[1700,460],[1700,860]],
 hid:[{id:'wh-door',type:'boarded',to:'north storage ↔ centre floor',room:[720,208,108,108],ents:[{id:'n',side:'t',at:774,len:80,mat:'w',hp:140},{id:'s',side:'b',at:774,len:80,mat:'w',hp:140}]},
  {id:'wh-storage',type:'false-wall',to:'centre floor ↔ south storage',room:[1226,940,108,108],ents:[{id:'n',side:'t',at:1280,len:80,mat:'c',hp:230},{id:'s',side:'b',at:1280,len:80,mat:'c',hp:230}]}],
 vars:{std:{n:'กำลังใช้งาน',en:'Active Storage',d:'แบบเดิม · ผังสุ่มเล็กน้อยทุกแมตช์'},power:{n:'ไฟดับ',en:'Power Failure',d:'มืดสนิท เหลือไฟทางออก · ชั้นวางล้มหนึ่งแถว',night:1,dark:1,em:[[530,360,70,'#7dffa0',{tag:'exit'}],[530,820,70,'#7dffa0',{tag:'exit'}],[1490,360,70,'#7dffa0',{tag:'exit'}],[1490,820,70,'#7dffa0',{tag:'exit'}],[1000,310,70,'#7dffa0',{tag:'exit'}]],cut:[[640,720,200,30]]},
  fire:{n:'ไฟไหม้',en:'Fire Emergency',d:'กองสินค้าไหม้ ควันบังทาง',vis:.88,fire:[[760,500,42],[1260,660,42]],smoke:[[780,400,75],[1240,780,75]],cut:[[640,420,200,30]]},
  damage:{n:'โครงสร้างเสียหาย',en:'Structural Damage',d:'ผนังพังหลายช่อง ทางเดินใหม่ เศษคอนกรีตเกลื่อน',cut:[[520,440,20,120],[1480,680,20,70],[760,300,130,16],[1100,940,100,16],[860,240,50,50]],add(L){PS(L,[[560,480,40,30],[1430,700,36,34],[820,340,50,26],[1140,900,50,26]],'c','rubble')}}}};
X.roof={en:'Rooftop',env:'ดาดฟ้า · เปิดโล่ง',skin:{m:'hvac',w:'panel'},lamps:[[420,300],[760,420],[1000,480],[1240,500],[1580,300],[420,960],[800,880],[1220,820],[1580,960]],
 hid:[{id:'rf-service',type:'maintenance',to:'north stairwell ↔ west roof',room:[788,141,108,108],ents:[{id:'e',side:'r',at:195,len:80,mat:'m',hp:240},{id:'w',side:'l',at:195,len:80,mat:'m',hp:240}]},
  {id:'rf-partition',type:'exterior',to:'south roof ↔ helipad side',room:null,walls:[[1120,1068,90,14],[1300,1068,150,14]],ents:[{id:'p',rect:[1210,1068,90,14],mat:'w',hp:140}]}],
 vars:{std:{n:'ฟ้าโปร่ง',en:'Clear Skyline',d:'แบบเดิม · ผังสุ่มเล็กน้อยทุกแมตช์'},rain:{n:'ฝนหนัก',en:'Heavy Rain',d:'มองสั้นลง น้ำขังกลางดาดฟ้า',wx:'rain',vis:.84,step:.6,wat:[[700,440,140,300],[1180,560,140,280]]},
  dust:{n:'พายุฝุ่น',en:'Dust Storm',d:'ฝุ่นพัดเป็นระลอก แผงกั้นปลิวหาย มีกระสอบทรายแทน',wx:'dust',vis:.62,gust:.2,cut:[[300,520,16,200],[1684,520,16,200]],add(L){PS(L,[[560,560,24,90],[1420,560,24,90]],'w','sandbag')}},
  night:{n:'เมืองยามค่ำ',en:'Night Skyline',d:'กลางคืน ไฟเตือนบนดาดฟ้า',night:1,add(L){P(L,930,800,120,34,'m','hvac')}}}};
X.vill={en:'Abandoned Village',env:'หมู่บ้าน · หักมุม',skin:{w:'plank',c:'brick',m:'car'},lamps:[[420,400],[420,860],[1010,360],[1010,890],[1590,400],[1590,860],[800,430],[1240,780],[620,640]],
 hid:[{id:'vl-passage',type:'boarded',to:'north-west house ↔ lane',room:[526,186,120,108],ents:[{id:'w',side:'l',at:240,len:80,mat:'w',hp:140},{id:'e',side:'r',at:240,len:80,mat:'w',hp:140}]},
  {id:'vl-cellar',type:'concealed',to:'south hall ↔ west garden',room:[768,966,120,108],ents:[{id:'e',side:'r',at:1020,len:80,mat:'c',hp:230},{id:'w',side:'l',at:1020,len:80,mat:'c',hp:230}]}],
 vars:{std:{n:'หลังอพยพ',en:'Civilian Evacuation',d:'แบบเดิม · ผังสุ่มเล็กน้อยทุกแมตช์'},rain:{n:'ฝนตก',en:'Rainfall',d:'ถนนเป็นโคลน เดินช้า เสียงฝีเท้าเบาลง',wx:'rain',vis:.86,step:.6,wat:[[560,380,120,400],[1330,440,110,380]]},
  outage:{n:'ไฟดับ',en:'Power Outage',d:'กลางคืนไม่มีไฟถนน มีกองไฟสองจุด',night:1,dark:1,fire:[[930,470,32],[1080,810,32]],add(L){PS(L,[[560,840,50,30],[1390,380,50,30]],'w','crate')}},
  ruined:{n:'หมู่บ้านพังยับ',en:'Ruined Village',d:'บ้านถล่มหลายหลัง ผนังเปิดทะลุ เศษซากเกลื่อน',cut:[[280,140,14,200],[1706,900,14,200],[870,302,80,18],[680,500,240,14],[1080,726,240,14]],smoke:[[1590,1000,70]],add(L){PS(L,[[230,220,40,40],[1730,1000,40,40],[900,340,50,28],[780,460,50,26],[1180,750,50,26]],'c','rubble')}}}};
X.night={en:'Radar Facility',env:'กลางคืน · ฐานทหาร',hid:[{id:'nt-gen',type:'concealed',to:'west motor pool ↔ south service lane',room:[446,1092,108,110],ents:[{id:'n',side:'t',at:500,len:80,mat:'c',hp:230},{id:'e',side:'r',at:1147,len:80,mat:'c',hp:230},{id:'w',side:'l',at:1147,len:80,mat:'c',hp:230}]},
  {id:'nt-utility',type:'maintenance',to:'north road ↔ north-east lane',room:[1110,70,180,108],ents:[{id:'w',side:'l',at:124,len:80,mat:'m',hp:240},{id:'s',side:'b',at:1240,len:80,mat:'m',hp:240}]}],
 vars:{std:{n:'ปกติ',en:'Standard Night',d:'คืนปกติ · ไฟตะเกียงทั่วด่าน'},blackout:{n:'ไฟดับ',en:'Blackout',d:'ไฟส่วนใหญ่ดับ · เหลือแค่ไฟทางออกสีเขียว'},emerg:{n:'ฉุกเฉิน',en:'Emergency',d:'ไฟฉุกเฉินสีแดงกะพริบ'},search:{n:'ไฟส่อง',en:'Searchlight',d:'ไฟสปอตไลท์หมุนกวาดสนาม · ทำลายหัวไฟได้'},damaged:{n:'เสียหาย',en:'Combat Damaged',d:'ไฟชำรุดกะพริบ ควัน เศษซาก ไฟลุก'}}};
return{maps:M,extra:X}};

/* ===================== ENVIRONMENT RUNTIME (engine-neutral) =====================
 * One instance per loaded map. Owns: variant state, hidden-entrance state machine, hazard zones, weather/visibility modifiers.
 * It never owns collision or damage: hidden panels are ordinary entries of the engine's cover[] array (field `he`), so bullets, explosions, navigation,
 * line of sight and minimap all go through the one existing system. Host API K = {R,seg,ring,W,H}. */
window.RLM_ENV=function(K){const D=window.RLM_MAPDATA(K),{R,W,H}=K,T=14;
 const hit=(c,r)=>c.x<r[0]+r[2]-1&&c.x+c.w>r[0]+1&&c.y<r[1]+r[3]-1&&c.y+c.h>r[1]+1;
 const ex=k=>D.maps[k]||D.extra[k]||null;
 const vkey=(k,v)=>{const m=ex(k);return m&&m.vars&&m.vars[v]?v:'std'};
 /* build variant + hidden entrances into the engine's cover list, before the engine's own mirroring/clutter pass */
 function load(k,v,cover){const m=ex(k)||{},key=vkey(k,v),V=(m.vars&&m.vars[key])||{};
  const E={map:k,v:key,V,hid:[],fire:(V.fire||[]).map(a=>a.slice()),smoke:(V.smoke||[]).map(a=>a.slice()),wat:(V.wat||[]).map(a=>a.slice()),em:(V.em||[]).map(a=>a.slice()),night:!!V.night,dark:!!V.dark,vis:V.vis||1,gust:V.gust||0,wx:V.wx||'',step:V.step||1,kn:-9};
  if(m.skin)for(const c of cover)if(!c.k&&m.skin[c.mat])c.k=m.skin[c.mat];
  const rm=(r,fx)=>{for(let i=cover.length-1;i>=0;i--){const c=cover[i];if((fx||c.mat!=='x')&&!c.gen&&hit(c,r))cover.splice(i,1)}};
  (V.cut||[]).forEach(r=>rm(r));(V.open||[]).forEach(r=>rm(r,1));
  for(const h of m.hid||[]){const o={id:h.id,map:k,type:h.type,to:h.to,room:h.room?h.room.slice():null,open:0,seen:0,ents:[]};
   if(h.room){const[x,y,w,hh]=h.room;rm([x,y,w,hh],1);const g={t:[],b:[],l:[],r:[]};h.ents.forEach(e=>{if(e.through){rm(e.through,1);e._at=e.through[0]+e.through[2]/2}g[e.side].push([e._at||e.at,e.len]);if(e.clear)rm(e.clear)});
    const n=cover.length;K.ring(cover,x,y,w,hh,T,'x',g);for(let i=n;i<cover.length;i++){cover[i].k='hwall';cover[i].hw=1}}
   (h.walls||[]).forEach(r=>{rm(r);const n=cover.length;R(cover,r[0],r[1],r[2],r[3],'x');for(let i=n;i<cover.length;i++){cover[i].k='wall';cover[i].hw=1}});
   for(const e of h.ents){let r=e.rect;if(!r){const[x,y,w,hh]=h.room,a=(e._at||e.at)-e.len/2;r=e.side==='l'?[x,a,T,e.len]:e.side==='r'?[x+w-T,a,T,e.len]:e.side==='t'?[a,y,e.len,T]:[a,y+hh-T,e.len,T]}else rm(r,1);
    /* keep a body-width approach clear on the outer side(s) of every panel */
    const G=48;if(e.side==='l')rm([r[0]-G,r[1],G,r[3]]);else if(e.side==='r')rm([r[0]+T,r[1],G,r[3]]);else if(e.side==='t')rm([r[0],r[1]-G,r[2],G]);else if(e.side==='b')rm([r[0],r[1]+T,r[2],G]);else rm([r[0]-G,r[1]-G,r[2]+2*G,r[3]+2*G].map((v,i)=>r[2]>=r[3]?[r[0],r[1]-G,r[2],r[3]+2*G][i]:[r[0]-G,r[1],r[2]+2*G,r[3]][i]));
    const c={x:r[0],y:r[1],w:r[2],h:r[3],mat:e.mat,hp:e.hp,mhp:e.hp,he:h.id+'.'+e.id,k:'hid'};cover.push(c);o.ents.push({id:c.he,c,state:'sealed'})}
   E.hid.push(o)}
  if(V.add)V.add(cover);
  if(E.night)(m.lamps||[]).forEach(([x,y])=>{const r=[x-20,y-20,40,40];if(!cover.some(c=>hit(c,r)))cover.push({x:x-6,y:y-6,w:12,h:12,mat:'l',hp:30,mhp:30,lamp:1})});
  api.E=E;return E}
 function mirror(fx,fy){const E=api.E;if(!E)return;const r4=r=>{if(fx)r[0]=W-r[0]-r[2];if(fy)r[1]=H-r[1]-r[3]},p=a=>{if(fx)a[0]=W-a[0];if(fy)a[1]=H-a[1]};E.hid.forEach(h=>h.room&&r4(h.room));E.wat.forEach(r4);[E.fire,E.smoke,E.em].forEach(L=>L.forEach(p))}
 const inR=(r,x,y,p)=>x>r[0]-p&&x<r[0]+r[2]+p&&y>r[1]-p&&y<r[1]+r[3]+p;
 /* never place spawns, objectives, crates or roam targets in a secret room (sealed or not), in fire, or right in front of a panel */
 const reserved=(x,y,p)=>{const E=api.E;if(!E)return false;p=p||0;for(const h of E.hid)if(h.room&&inR(h.room,x,y,p))return true;for(const f of E.fire)if(Math.hypot(x-f[0],y-f[1])<f[2]+20+p)return true;return false};
 const nearPanel=(x,y,p)=>{const E=api.E;if(!E)return false;for(const h of E.hid)for(const e of h.ents)if(inR([e.c.x,e.c.y,e.c.w,e.c.h],x,y,p))return true;return false};
 /* called by the engine when a cover entry with `he` is destroyed */
 function opened(c){const E=api.E;for(const h of E.hid)for(const e of h.ents)if(e.c===c){e.state='open';h.open=1;return h}return null}
 /* bullet struck something close to a sealed panel: returns the panel if a hollow knock should sound (rate limited, sim time) */
 function knock(x,y,cc,t){const E=api.E;if(!E||t-E.kn<.5)return null;for(const h of E.hid)for(const e of h.ents)if(e.state==='sealed'&&(cc===e.c||cc&&cc.hw&&h.room&&inR(h.room,x,y,8)||inR([e.c.x,e.c.y,e.c.w,e.c.h],x,y,70))){E.kn=t;return e.c}return null}
 const visMul=t=>{const E=api.E;return!E?1:E.gust?Math.max(.35,E.vis+E.gust*Math.sin(t*.55)):E.vis};
 const wet=(x,y)=>{const E=api.E;if(!E||!E.wat.length)return false;for(const r of E.wat)if(inR(r,x,y,0))return true;return false};
 const burning=(x,y,p)=>{const E=api.E;if(!E||!E.fire.length)return false;for(const f of E.fire)if(Math.hypot(x-f[0],y-f[1])<f[2]+(p||0))return true;return false};
 const fireLine=(x1,y1,x2,y2)=>{const E=api.E;if(!E||!E.fire.length)return false;const dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy||1;for(const f of E.fire){const t=Math.max(0,Math.min(1,((f[0]-x1)*dx+(f[1]-y1)*dy)/l));if(Math.hypot(x1+dx*t-f[0],y1+dy*t-f[1])<f[2]+12)return true}return false};
 /* water + ground paint, drawn once into the baked decal layer that both renderers show */
 function ground(d,mapDef){const E=api.E;if(mapDef&&mapDef.ground){d.save();mapDef.ground(d);d.restore()}if(!E)return;
  for(const r of E.wat){d.save();d.fillStyle='rgba(58,104,128,.42)';d.fillRect(r[0],r[1],r[2],r[3]);d.strokeStyle='rgba(170,215,235,.16)';d.lineWidth=2;d.beginPath();d.rect(r[0],r[1],r[2],r[3]);d.clip();for(let y=r[1]+10,i=0;y<r[1]+r[3];y+=18,i++)for(let x=r[0]+(i%2)*40;x<r[0]+r[2];x+=90){d.beginPath();d.moveTo(x,y);d.quadraticCurveTo(x+14,y-5,x+28,y);d.stroke()}d.restore()}
  for(const f of E.fire){d.fillStyle='rgba(10,8,6,.6)';d.beginPath();d.arc(f[0],f[1],f[2]*1.15,0,7);d.fill()}
  /* clue: faint scuffs / dust at the foot of each panel */
  for(const h of E.hid)for(const e of h.ents){const c=e.c,L=c.w>=c.h;d.fillStyle='rgba(205,190,160,.13)';for(let i=0;i<5;i++){const t=(i+.5)/5;d.beginPath();d.ellipse(L?c.x+c.w*t:c.x-5,L?c.y+c.h+6:c.y+c.h*t,L?6:3,L?3:6,0,0,7);d.fill();if(L){d.beginPath();d.ellipse(c.x+c.w*t,c.y-6,6,3,0,0,7);d.fill()}else{d.beginPath();d.ellipse(c.x+c.w+5,c.y+c.h*t,3,6,0,0,7);d.fill()}}}}
 const api={E:null,D,ex,vkey,load,mirror,reserved,nearPanel,opened,knock,visMul,wet,burning,fireLine,ground,WET:.72,FIRE:14};return api};

/* ===================== prop art: flat vector primitives shared by both renderers =====================
 * ['r',x,y,w,h,col,a] · ['l',x1,y1,x2,y2,col,a,lw] · ['c',x,y,r,col,a]. Cached on the cover object after the first draw. */
const PR={};const def=(ks,f)=>ks.split(' ').forEach(k=>PR[k]=f);
const base=(c,a,b)=>[['r',c.x,c.y,c.w,c.h,a,1],['r',c.x+2,c.y+2,Math.max(1,c.w-4),Math.max(1,c.h-4),b,1]];
const hor=c=>(c.pn>1?(c.w>=60&&c.h<100||c.w>=c.h):c.w>=c.h);
const ribs=(c,p,col,a,st)=>{if(hor(c))for(let x=c.x+st/2;x<c.x+c.w-1;x+=st)p.push(['l',x,c.y+3,x,c.y+c.h-3,col,a,1.4]);else for(let y=c.y+st/2;y<c.y+c.h-1;y+=st)p.push(['l',c.x+3,y,c.x+c.w-3,y,col,a,1.4]);return p};
def('container',c=>{const q=[['#6b3b2e','#8a4d3b'],['#2f5566','#3f6e82'],['#4d5a36','#647548']][(((c.x-(hor(c)?c.pi*c.w:0))/37|0)+((c.y-(hor(c)?0:c.pi*c.h))/53|0))%3]||['#6b3b2e','#8a4d3b'];return ribs(c,base(c,q[0],q[1]),'#000000',.28,9)});
def('crate',c=>base(c,'#5b4630','#80633f').concat([['l',c.x+3,c.y+3,c.x+c.w-3,c.y+c.h-3,'#3d2e1e',.7,2],['l',c.x+c.w-3,c.y+3,c.x+3,c.y+c.h-3,'#3d2e1e',.7,2]]));
def('luggage',c=>base(c,'#4a3550','#6a4c74').concat([['r',c.x+c.w*.42,c.y,c.w*.16,c.h,'#2a1c2e',.7]]));
def('rack',c=>ribs(c,base(c,'#4a3a2a','#6b5338').concat([['l',c.x+2,c.y+c.h/2,c.x+c.w-2,c.y+c.h/2,'#c08a3e',.55,2]]),'#1c1610',.6,14));
def('plank',c=>ribs(c,base(c,'#4c3a28','#6e5539'),'#2b2015',.6,11));def('brick',c=>ribs(c,base(c,'#5a4038','#77564b'),'#2e201b',.55,13));def('wall',c=>base(c,'#4b5560','#66727e'));def('tile',c=>ribs(c,base(c,'#47545a','#6d7f86'),'#26302f',.45,16));def('metal',c=>ribs(c,base(c,'#3a444c','#53616b'),'#1b2126',.55,18));
def('hwall',c=>base(c,'#474e54','#626b72'));def('edge',c=>base(c,'#14181c','#20262c'));def('bwall',c=>ribs(c,base(c,'#565b5e','#7b8285'),'#33383b',.6,24));def('panel',c=>ribs(c,base(c,'#5b5344','#7c725e'),'#2c281f',.5,20));
def('fence',c=>{const p=[['r',c.x,c.y,c.w,c.h,'#2a2f33',1]];return hor(c)?ribs(c,p.concat([['l',c.x,c.y+c.h/2,c.x+c.w,c.y+c.h/2,'#9aa5ad',.8,1.5]]),'#9aa5ad',.5,8):ribs(c,p.concat([['l',c.x+c.w/2,c.y,c.x+c.w/2,c.y+c.h,'#9aa5ad',.8,1.5]]),'#9aa5ad',.5,8)});
def('hvac',c=>{const p=base(c,'#525c64','#7a868f'),n=Math.max(1,Math.round(Math.max(c.w,c.h)/48)),r=Math.min(c.w/(hor(c)?n:1),c.h/(hor(c)?1:n))*.34;for(let i=0;i<n;i++){const x=c.x+c.w*(hor(c)?(i+.5)/n:.5),y=c.y+c.h*(hor(c)?.5:(i+.5)/n);p.push(['c',x,y,r,'#23292e',1],['l',x-r*.8,y,x+r*.8,y,'#99a5ae',.8,2],['l',x,y-r*.8,x,y+r*.8,'#99a5ae',.8,2])}return p});
def('train',c=>{const p=base(c,'#5b646b','#a9b3b8');p.push(['r',c.x,c.y+c.h*.44,c.w,c.h*.12,'#b4472f',.9],['r',c.x+7,c.y+9,c.w-14,12,'#1b262d',.85],['r',c.x+7,c.y+c.h-21,c.w-14,12,'#1b262d',.85]);if(c.pi===0)p.push(['r',c.x,c.y+6,5,c.h-12,'#e6d98a',.8]);if(c.pi===c.pn-1)p.push(['r',c.x+c.w-5,c.y+6,5,c.h-12,'#e6d98a',.8]);return p});
def('pillar',c=>base(c,'#59666b','#8b9aa0').concat([['c',c.x+c.w/2,c.y+c.h/2,c.w*.26,'#46525a',1]]));
def('bench stall counter',c=>{const col=c.k==='stall'?['#7a2f2a','#a6463c']:c.k==='bench'?['#4e3b26','#7a5e3b']:['#4d3a29','#73583c'];const p=base(c,col[0],col[1]);return c.k==='stall'?(ribs(c,p,'#e9dcc0',.6,12)):p.concat(hor(c)?[['l',c.x+3,c.y+c.h/2,c.x+c.w-3,c.y+c.h/2,'#231810',.6,2]]:[['l',c.x+c.w/2,c.y+3,c.x+c.w/2,c.y+c.h-3,'#231810',.6,2]])});
def('turnstile',c=>base(c,'#39434a','#8b979e').concat([['r',c.x+5,c.y+6,c.w-10,8,'#6fd08c',.8],['r',c.x+4,c.y+c.h/2-2,c.w-8,4,'#1c2226',1]]));
def('kiosk desk console',c=>{const p=base(c,c.k==='console'?'#2e3a42':'#4b3b2b',c.k==='console'?'#4a5b66':'#755c41'),n=Math.max(1,Math.floor(Math.max(c.w,c.h)/34));for(let i=0;i<n;i++){const x=hor(c)?c.x+(i+.5)*c.w/n-8:c.x+c.w/2-8,y=hor(c)?c.y+c.h/2-5:c.y+(i+.5)*c.h/n-5;p.push(['r',x,y,16,10,'#12202a',1],['r',x+2,y+2,12,6,c.k==='kiosk'?'#e8b64a':'#5fb6d9',.8])}return p});
def('machine cabinet',c=>base(c,'#38444c','#566570').concat([['r',c.x+5,c.y+5,Math.max(4,c.w-10),7,'#101a20',1],['c',c.x+c.w-9,c.y+c.h-9,2.6,'#e0533f',1],['c',c.x+c.w-17,c.y+c.h-9,2.6,'#69d08a',1]]));
def('pipe conveyor',c=>{const p=base(c,'#3b4348',c.k==='pipe'?'#7d6a4a':'#5b5f60');return ribs(c,p,'#15191b',.6,c.k==='pipe'?28:10)});
def('booth',c=>base(c,'#51606b','#8597a3').concat([['r',c.x+8,c.y+8,c.w-16,c.h-16,'#24323c',1],['r',c.x+c.w/2-7,c.y+c.h/2-4,14,8,'#e8b64a',.8]]));
def('barrier',c=>{const p=base(c,'#8b8d88','#b9bbb4'),L=hor(c);for(let i=0,n=Math.floor((L?c.w:c.h)/22);i<n;i+=2)p.push(L?['r',c.x+i*22+4,c.y+3,18,c.h-6,'#c2482f',.85]:['r',c.x+3,c.y+i*22+4,c.w-6,18,'#c2482f',.85]);return p});
def('shield',c=>base(c,'#1f2a33','#3d5566').concat([['r',c.x+4,c.y+c.h/2-8,c.w-8,16,'#dfe6ea',.55]]));
def('car truck',c=>{const L=hor(c),q=[['#5a2f2c','#7d443f'],['#2d4254','#40607a'],['#4a4a44','#6b6b62']][((c.x/31|0)+(c.y/47|0))%3],p=base(c,q[0],q[1]),e=c.pn>1;if(e){p.push(['r',c.x,c.y+6,c.w,c.h-12,'#3c4a3a',c.pi?1:.15]);if(!c.pi)p.push(['r',c.x+c.w*.3,c.y+7,12,c.h-14,'#16222b',.9])}else p.push(L?['r',c.x+c.w*.24,c.y+5,c.w*.16,c.h-10,'#16222b',.9]:['r',c.x+5,c.y+c.h*.24,c.w-10,c.h*.16,'#16222b',.9],L?['r',c.x+c.w*.68,c.y+6,c.w*.12,c.h-12,'#16222b',.9]:['r',c.x+6,c.y+c.h*.68,c.w-12,c.h*.12,'#16222b',.9]);return p});
def('tower',c=>base(c,'#3b4146','#565e64').concat([['r',c.x+c.w*.2,c.y+c.h*.2,c.w*.6,c.h*.6,'#2a2f33',1],['l',c.x+4,c.y+4,c.x+c.w-4,c.y+c.h-4,'#8a949b',.4,2],['l',c.x+c.w-4,c.y+4,c.x+4,c.y+c.h-4,'#8a949b',.4,2]]));
def('sandbag',c=>{const p=base(c,'#5d5138','#8a7a56');return ribs(c,p,'#3d3423',.7,15)});
def('dumpster drum',c=>base(c,'#2d4a3a','#40694f').concat([['l',c.x+3,c.y+c.h/2,c.x+c.w-3,c.y+c.h/2,'#16261d',.8,2]]));
def('scanner',c=>base(c,'#2c3942','#5a6d7a').concat([['r',c.x+c.w*.3,c.y+3,c.w*.4,c.h-6,'#0e171d',1],['l',c.x+c.w*.5,c.y+3,c.x+c.w*.5,c.y+c.h-3,'#69d08a',.9,2]]));
def('fountain well',c=>base(c,'#5a5f60','#7d8384').concat([['c',c.x+c.w/2,c.y+c.h/2,c.w*.34,c.k==='well'?'#0d1418':'#3b6f86',1]]));
def('rock slab rubble',c=>{const q=c.k==='rubble'?['#4b5054','#6c7277']:c.k==='slab'?['#6b6255','#8c8271']:['#4d463d','#6b6255'],p=base(c,q[0],q[1]);let s=((c.x*13+c.y*7)|0)>>>0;const r=()=>(s=(s*1664525+1013904223)>>>0)/4294967296,n=Math.min(9,2+(c.w*c.h/900|0));for(let i=0;i<n;i++){const z=4+r()*9;p.push(['c',c.x+z+r()*Math.max(0,c.w-2*z),c.y+z+r()*Math.max(0,c.h-2*z),z*.8,i%2?q[0]:'#94897a',i%2?.8:.28])}return p});
def('excav',c=>{const p=base(c,'#8a6a1f','#c2952b');if(c.pi===0)p.push(['r',c.x+8,c.y+10,c.w-14,c.h-20,'#1d2429',.85]);else p.push(['r',c.x,c.y+c.h*.38,c.w,c.h*.24,'#5f4a16',1]);p.push(['r',c.x,c.y,c.w,7,'#262626',1],['r',c.x,c.y+c.h-7,c.w,7,'#262626',1]);return p});
def('crusher turbine',c=>{const p=base(c,'#39535a','#557a83');p.push(['r',c.x,c.y+c.h*.3,c.w,c.h*.4,'#7fa3ab',.35]);return ribs(c,p,'#16262a',.7,21)});
def('trans',c=>{const p=ribs(c,base(c,'#3f4a45','#5f7068'),'#1a211e',.6,10);for(let i=0;i<3;i++)p.push(['c',c.x+c.w*(.22+.28*i),c.y+c.h/2,7,'#c9b9a0',1],['c',c.x+c.w*(.22+.28*i),c.y+c.h/2,3,'#5b3a24',1]);return p});
def('cooler',c=>base(c,'#4a5a63','#6e838e').concat([['c',c.x+c.w/2,c.y+c.h/2,c.w*.38,'#1f292f',1],['l',c.x+c.w*.2,c.y+c.h/2,c.x+c.w*.8,c.y+c.h/2,'#9fb2bc',.8,3],['l',c.x+c.w/2,c.y+c.h*.2,c.x+c.w/2,c.y+c.h*.8,'#9fb2bc',.8,3]]));
/* hidden panels: nearly the same as the wall around them. Clues at full health: an off-tone face, a hairline seam, loose nails / a hinge. */
def('hid',c=>{const w=c.mat==='w',m=c.mat==='m',p=base(c,w?'#51402c':m?'#3c474f':'#4e545a',w?'#6d5538':m?'#535f69':'#6d7378'),L=c.w>=c.h;
 if(L)p.push(['l',c.x+1.5,c.y+2,c.x+1.5,c.y+c.h-2,'#0c0f11',.55,1.2],['l',c.x+c.w-1.5,c.y+2,c.x+c.w-1.5,c.y+c.h-2,'#0c0f11',.55,1.2]);else p.push(['l',c.x+2,c.y+1.5,c.x+c.w-2,c.y+1.5,'#0c0f11',.55,1.2],['l',c.x+2,c.y+c.h-1.5,c.x+c.w-2,c.y+c.h-1.5,'#0c0f11',.55,1.2]);
 if(w)ribs(c,p,'#2b2015',.5,13);else p.push(['l',c.x+c.w*.3,c.y+c.h*.2,c.x+c.w*.42,c.y+c.h*.75,'#15181a',.45,1]);if(m)p.push(['c',c.x+(L?8:c.w/2),c.y+(L?c.h/2:8),2,'#aab4bb',.8]);return p});
/* extra damage stages for hidden panels (the ordinary <70 % crack is still drawn by the renderer) */
function stage(c){const r=c.hp/c.mhp,L=c.w>=c.h,p=[];if(r<.66)for(let i=0;i<4;i++){const t=.14+i*.23;p.push(L?['l',c.x+c.w*t,c.y+1,c.x+c.w*(t+.08),c.y+c.h-1,'#000000',.75,1.6]:['l',c.x+1,c.y+c.h*t,c.x+c.w-1,c.y+c.h*(t+.08),'#000000',.75,1.6])}
 if(r<.33)for(const t of [.2,.52,.78])p.push(L?['r',c.x+c.w*t,c.y+2,c.w*.11,c.h-4,'#050607',.92]:['r',c.x+2,c.y+c.h*t,c.w-4,c.h*.11,'#050607',.92]);return p}
window.RLM_ART={prims(c){if(c._p===undefined){const f=PR[c.k];c._p=f?f(c):null}return c._p},stage,
 roof(h){const [x,y,w,hh]=h.room,p=[['r',x+12,y+12,w-24,hh-24,'#23292e',1]];for(let i=20;i<w-20;i+=26)p.push(['l',x+i,y+13,x+i,y+hh-13,'#12161a',.7,1.5]);return p},
 /* weather streaks in world space; deterministic in time, ~34/26 lines */
 wx(kind,t,cam,VW,VH,amt){const p=[],n=kind==='rain'?34:26,f=v=>v-Math.floor(v);for(let i=0;i<n;i++){const a=f(i*.618034+.13),b=f(i*.754877+.41);
  if(kind==='rain'){const y=f(b+t*(1.5+a*.5))*(VH+80)-40,x=f(a+t*.06)*(VW+60)-30;p.push(['l',cam.x+x,cam.y+y,cam.x+x-5,cam.y+y+24,'#a9c4dc',.30,1.3])}
  else{const x=f(a+t*(.35+b*.3))*(VW+260)-130,y=b*VH+Math.sin(t*1.7+i)*14,l=60+a*110;p.push(['l',cam.x+x,cam.y+y,cam.x+x+l,cam.y+y-6,'#d3b98a',.10+.14*(amt||0),3+a*7])}}return p},
 ctx(d,P){for(const q of P){if(q[0]==='r'){d.globalAlpha=q[6];d.fillStyle=q[5];d.fillRect(q[1],q[2],q[3],q[4])}else if(q[0]==='c'){d.globalAlpha=q[5];d.fillStyle=q[4];d.beginPath();d.arc(q[1],q[2],q[3],0,7);d.fill()}else{d.globalAlpha=q[6];d.strokeStyle=q[5];d.lineWidth=q[7];d.beginPath();d.moveTo(q[1],q[2]);d.lineTo(q[3],q[4]);d.stroke()}}d.globalAlpha=1}};
/* light catalogue for menus (no geometry evaluated until asked) */
window.RLM_MAPLIST=['yard','ware','roof','vill','night','metro','checkpoint','oldquarter','quarry','powerstation'];
})();
