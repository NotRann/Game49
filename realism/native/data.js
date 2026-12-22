/* Realism native simulation. Static tables, canvases and the starting values of the match state. Evaluated before anything runs. */
import { MS } from './state.js';
import { readDF } from './match.js';
import { $, PICK, R, _wrap, mqOK, ring, seg } from './util.js';

if(!window.OPX_DATA)throw new Error('OPX_DATA missing');
export const D=window.OPX_DATA;
export const cv=$('cv');
export const ctx=cv.getContext('2d');
export const hyp=Math.hypot;
export const DEVON=(()=>{try{return localStorage.getItem('dev')==='1'}catch(e){return false}})();
MS.DF={};
readDF();
setInterval(readDF,400);
MS.touch=/[?&]touch=1/.test(location.search)||(!/[?&]touch=0/.test(location.search)&&(mqOK('(pointer:coarse)')||((navigator.maxTouchPoints||0)>0&&!mqOK('(any-pointer:fine)'))));
document.body.classList.toggle('touch',MS.touch);
MS.VW=1000;
MS.VH=620;
export const W=2000;
export const H=1240;
export const WBY={};
D.WP.forEach(w=>WBY[w[2]+'|'+w[0]]=w);
export const GTX={};
D.G.le.concat(D.G.ta,D.G.fu).forEach(g=>GTX[g[0]]=g);
/* ================= weapons ================= */
export const CLS={ar:{spd:950,sp:.06,sw:.5,mv:.96,rec:.012},br:{spd:1000,sp:.04,sw:.5,mv:.95,rec:.03},smg:{spd:820,sp:.08,sw:.35,mv:1.02,rec:.009},lmg:{spd:950,sp:.08,sw:.8,mv:.88,rec:.013},mk:{spd:1300,sp:.025,sw:.6,mv:.94,rec:.04},sn:{spd:1900,sp:.01,sw:.9,mv:.9,rec:.07},sg:{spd:760,sp:.12,sw:.6,mv:.96,rec:.08},hg:{spd:820,sp:.05,sw:.25,mv:1.02,rec:.02},ln:{spd:650,sp:.02,sw:.9,mv:.9,rec:.05}};
/* ================= perks (3 slots x 10) ================= */
export const PERKS=window.RLM_PERKS;
/* perk icons: diamond badge + line glyph, coloured by category (same look as the original perk package) */
export const PCOL={e:'#e24b4a',r:'#378add',s:'#3fb950'};
export const PI={fasthands:['e','<path d="M22 9 13 22H20L18 31 27 18H20Z"/>'],doubletime:['e','<circle cx="20" cy="20" r="9"/><path d="M20 14V20L24 22"/>'],scav:['s','<rect x="11" y="18" width="18" height="12"/><path d="M20 9V17M16.5 13.5 20 17 23.5 13.5"/>'],light:['e','<path d="M28 10C16 10 11 18 11 30M28 10C28 22 20 28 11 30M11 30 20 20"/>'],steady:['e','<circle cx="20" cy="20" r="6"/><path d="M20 9V14M20 26V31M9 20H14M26 20H31"/>'],bandolier:['s','<path d="M12 29V18L14 14 16 18V29ZM18 29V18L20 14 22 18V29ZM24 29V18L26 14 28 18V29Z"/>'],flak:['s','<path d="M20 9 30 13V20Q30 28 20 32 10 28 10 20V13Z"/><path d="M20 15V26M15 20.5H25"/>'],tough:['s','<path d="M20 30C10 22 10 13 16 12 18 12 20 14 20 15 20 14 22 12 24 12 30 13 30 22 20 30Z"/>'],medic:['s','<path d="M17 10H23V17H30V23H23V30H17V23H10V17H17Z"/>'],gungho:['e','<path d="M10 20H27M22 14 29 20 22 26M10 14V26"/>'],
silent:['r','<path d="M11 17H15L21 12V28L15 23H11Z"/><path d="M25 15 31 25M31 15 25 25"/>'],ghost:['r','<path d="M12 30V19C12 13 16 10 20 10S28 13 28 19V30L24 27 20 30 16 27Z"/><path d="M17 19V20M23 19V20"/>'],cold:['r','<path d="M20 9V31M11 14.5 29 25.5M11 25.5 29 14.5"/>'],tracker:['r','<path d="M10 29 15 24M19 21 23 17M27 14 31 10M26 10H31V15"/>'],tacmask:['s','<path d="M12 16Q20 8 28 16V22Q28 30 20 31 12 30 12 22Z"/><path d="M16 20V21M24 20V21M17 26H23"/>'],lowp:['r','<path d="M20 10V27M14 21 20 27 26 21M12 31H28"/>'],cat:['r','<path d="M9 20Q20 9 31 20Q20 31 9 20Z"/><path d="M20 15V25"/>'],eagle:['r','<path d="M9 20Q20 9 31 20Q20 31 9 20Z"/><circle cx="20" cy="20" r="3"/>'],hardline:['s','<path d="M12 17Q20 6 28 17Z"/><path d="M13 17 18 26M27 17 22 26"/><rect x="16" y="26" width="8" height="5"/>'],bomb:['s','<circle cx="19" cy="23" r="8"/><path d="M24 17 28 12M27 10 30 13"/>'],
overkill:['e','<path d="M10 13 26 29M30 13 14 29M10 13H14M30 13H26"/>'],amped:['e','<path d="M11 15H28M24 11 28 15 24 19M29 25H12M16 21 12 25 16 29"/>'],rage:['e','<path d="M20 9C23 15 28 17 28 24A8 8 0 0 1 12 24C12 20 15 19 15 15 17 16 18 17 18 20 20 17 21 13 20 9Z"/>'],venge:['e','<path d="M20 9 23 16 30 14 26 20 31 25 24 25 22 31 19 25 12 27 15 20 10 15 17 16Z"/>'],last:['s','<path d="M20 30V12M13 19 20 12 27 19M13 31H27"/>'],pocket:['s','<path d="M13 15H27L29 31H11Z"/><path d="M16 15V12Q20 8 24 12V15"/>'],marks:['e','<circle cx="20" cy="20" r="9"/><path d="M20 8V14M20 26V32M8 20H14M26 20H32"/>'],iron:['s','<path d="M12 11H28V24L20 31 12 24Z"/><path d="M12 17H28"/>'],demo:['e','<rect x="10" y="16" width="20" height="12"/><path d="M15 21V23M20 21V23M25 21V23M20 16V12M17 12H23"/>'],intel:['r','<path d="M20 20 29 13M9 20A11 11 0 0 1 20 9M13 20A7 7 0 0 1 20 13"/><circle cx="20" cy="20" r="1.2"/>']};
export const UNL=[0,45,100];
/* ================= line-icon library (inline SVG, no emoji so it renders on every device) ================= */
export const PLANE='<path d="M20 9 24 22H31L28 25H22L22 31H18L18 25H12L9 22H16Z"/>';
export const BOMB='<circle cx="19" cy="23" r="8"/><path d="M24 17 28 12M27 10 30 13"/>';
export const FLAME='<path d="M20 9C23 15 28 17 28 24A8 8 0 0 1 12 24C12 20 15 19 15 15 17 16 18 17 18 20 20 17 21 13 20 9Z"/>';
export const SHLD='<path d="M20 9 30 13V20Q30 28 20 32 10 28 10 20V13Z"/>';
export const CLOUD='<path d="M13 28A5 5 0 0 1 13 18 7 7 0 0 1 26 15 6 6 0 0 1 28 28Z"/>';
export const KIT='<path d="M9 15H31V30H9Z M15 15V11H25V15 M20 19V27 M16 23H24"/>';
export const CRATE='<path d="M12 17Q20 6 28 17Z M13 17 18 26M27 17 22 26"/><rect x="16" y="26" width="8" height="5"/>';
export const BOLT='<path d="M22 8 14 21H20L18 32 27 18H21Z"/>';
export const RADAR='<path d="M20 20 29 13M9 20A11 11 0 0 1 20 9M13 20A7 7 0 0 1 20 13"/><circle cx="20" cy="20" r="1.2"/>';
export const SPK='<path d="M11 17H15L21 12V28L15 23H11Z M25 15 31 25M31 15 25 25"/>';
export const EYE='<path d="M9 20Q20 9 31 20Q20 31 9 20Z"/>';
export const IC={
band:'<path d="M12 22 22 12 28 18 18 28Z M17 17 23 23"/>',tq:'<circle cx="19" cy="21" r="9"/><path d="M26 8 33 15M14 26 30 10"/>',splint:'<path d="M13 27 27 13M10 24 16 30M24 10 30 16M17 20 20 23M20 17 23 20"/>',pain:'<rect x="8" y="15" width="24" height="10" rx="5" transform="rotate(-45 20 20)"/><path d="M20 14.5V25.5" transform="rotate(-45 20 20)"/>',ifak:KIT,
bleed:'<path d="M20 8C14 17 12 20 12 24A8 8 0 0 0 28 24C28 20 26 17 20 8Z"/>',fracture:'<path d="M13 27 27 13M10 24 16 30M24 10 30 16"/>',painc:BOLT,syr:'<path d="M12 28 28 12M24 8 32 16M10 30 14 26M16 22 20 26"/>',blind:EYE+'<path d="M10 30 30 10"/>',stun:'<path d="M12 20Q16 12 20 20T28 20M12 27Q16 19 20 27T28 27"/>',shield:SHLD,
frag:BOMB,semtex:BOMB+'<path d="M18 22H20M19 21V23"/>',claymore:'<path d="M8 26H32M12 26 16 19M20 26V17M28 26 24 19M10 30H30"/>',prox:'<circle cx="20" cy="20" r="4"/><circle cx="20" cy="20" r="9"/><path d="M20 8V11M20 29V32M8 20H11M29 20H32"/>',c4:'<path d="M9 16H31V28H9Z M15 20V24M20 20V24M25 20V24M20 16V12M17 12H23"/>',thermite:FLAME,molotov:'<path d="M17 10H23V15L26 20V31H14V20L17 15Z M16 24H24"/>',knife:'<path d="M11 29 27 13 31 9 31 15 17 31Z"/>',
flash:'<circle cx="20" cy="20" r="3"/><path d="M20 9V14M20 26V31M9 20H14M26 20H31M12 12 16 16M24 24 28 28M28 12 24 16M12 28 16 24"/>',smoke:CLOUD,snap:'<path d="M10 18Q20 9 30 18M14 23Q20 18 26 23M20 28V28.5"/>',hb:'<path d="M8 21H14L17 13L22 28L25 21H32"/>',decoy:'<path d="M14 27V19A6 6 0 0 1 26 19V27L29 30H11ZM18 33H22"/>',gas:CLOUD+'<path d="M16 22V23M23 22V23"/>',stim:'<path d="M12 28 28 12M24 8 32 16M10 30 14 26M16 22 20 26"/>',nvg:'<path d="M8 17H32V25H8Z M14 21H14.5M26 21H26.5M12 14V17M28 14V17"/>',
medkit:KIT,ammo:'<path d="M10 18H30V31H10Z M14 18V12M20 18V10M26 18V12"/>',cover:'<path d="M9 12H31V30H9Z M9 18H31M9 24H31M20 12V18M14 18V24M26 18V24M20 24V30"/>',trophy:'<path d="M13 10H27V18A7 7 0 0 1 13 18Z M20 25V30M15 31H25M13 12H9V15A4 4 0 0 0 13 18M27 12H31V15A4 4 0 0 1 27 18"/>',silence:SPK,drone:'<path d="M12 18H28V23H12ZM8 14H16M24 14H32M10 14V18M30 14V18"/>',radar:RADAR,rage:FLAME,
uav:PLANE,wink:PLANE+'<path d="M6 31Q20 21 34 31M10 35Q20 28 30 35"/>',auav:PLANE+'<path d="M30 9V15M27 12H33"/>',cuav:PLANE+'<path d="M8 8 32 32"/>',care:CRATE,airdrop:CRATE+'<path d="M31 28H35M5 28H9"/>',cluster:'<circle cx="12" cy="14" r="3"/><circle cx="28" cy="14" r="3"/><circle cx="12" cy="28" r="3"/><circle cx="28" cy="28" r="3"/><circle cx="20" cy="21" r="3"/>',mortar:'<path d="M13 30 23 10M19 8 28 13"/><circle cx="30" cy="30" r="3"/>',airstrike:'<path d="M20 9V22M16 18 20 22 24 18M12 28H28M14 32H26"/>',cruise:'<path d="M12 28 28 12 31 9 31 13 15 29Z M12 28H8M12 28V32"/>',cmine:'<circle cx="20" cy="20" r="4"/><circle cx="20" cy="20" r="10"/><path d="M20 6V10M20 30V34M6 20H10M30 20H34"/>',bdrone:'<circle cx="20" cy="20" r="5"/><path d="M8 14 15 17M32 14 25 17M8 26 15 23M32 26 25 23"/>',sentry:'<path d="M10 30H30M14 30V24H26V30M20 24V17M20 17H31"/>',sturret:SHLD+'<path d="M20 15V25"/>',jugg:'<path d="M10 24A10 10 0 0 1 30 24V28H10Z M20 14V19M15 24H25"/>',emp:'<circle cx="20" cy="20" r="11"/>'+BOLT,vtol:PLANE+'<path d="M10 33H30"/>'};
/* ================= gear ================= */
export const LE={frag:{t:'nade',fuse:1.6,r:115,dmg:125,n:2,ic:'💣'},semtex:{t:'nade',fuse:1.3,r:100,dmg:135,n:2,stick:1,ic:'🧨'},claymore:{t:'mine',r:95,dmg:150,n:1,cone:1,ic:'🔻'},prox:{t:'mine',r:70,dmg:125,n:1,ic:'⭕'},c4:{t:'nade',fuse:2.3,r:150,dmg:170,n:1,ic:'🎒'},thermite:{t:'fire',fuse:.9,r:75,dur:5,dps:32,n:2,ic:'🔥'},molotov:{t:'fire',fuse:.5,r:90,dur:6,dps:26,n:1,ic:'🍾'},knife:{t:'knife',n:2,ic:'🔪'}};
export const TA={flash:{t:'flash',n:2,ic:'⚡'},stun:{t:'stun',n:2,ic:'💫'},smoke:{t:'smoke',n:2,ic:'🌫'},snap:{t:'snap',n:2,ic:'📡'},hb:{t:'hb',n:1,ic:'💓'},decoy:{t:'decoy',n:2,ic:'🔔'},gas:{t:'gas',n:1,ic:'☁'},stim:{t:'stim',n:1,ic:'💉'},nvg:{t:'nvg',n:1,ic:'🥽'}};
export const FU={medkit:{n:'IFAK เพิ่ม',ic:'🩹',cd:5},ammo:{n:'กล่องกระสุน',ic:'📦',cd:50},cover:{n:'ที่กำบัง',ic:'🧱',cd:40},trophy:{n:'Trophy',ic:'🛡',cd:45},silence:{n:'Dead Silence',ic:'🤫',cd:50},drone:{n:'โดรน',ic:'🛸',cd:55},radar:{n:'เรดาร์',ic:'📶',cd:45},rage:{n:'Battle Rage',ic:'😡',cd:60}};
export const MEDS={band:{n:'ผ้าพันแผล',k:'4',t:2.5,ic:'🩹'},tq:{n:'ห้ามเลือดหนัก',k:'5',t:3,ic:'🪢'},splint:{n:'เฝือก',k:'6',t:3,ic:'🦴'},pain:{n:'ยาแก้ปวด',k:'7',t:2,ic:'💊'},ifak:{n:'IFAK',k:'8',t:4.5,ic:'🧰'}};
/* ================= arena ================= */
MS.cover=[];
export const baseCover=[[340,220,180,100],[860,140,120,220],[1460,240,200,92],[180,660,100,240],[600,540,240,80],[1120,500,140,240],[1640,660,120,280],[400,1000,280,80],[940,940,220,100],[1400,1000,180,92],[1760,140,88,88],[80,120,88,88],[700,860,60,60],[1250,160,60,60],[250,430,70,70],[1050,720,70,70],[1560,520,70,70],[520,760,70,70],[1300,820,60,60],[1860,500,60,60],[800,60,70,70],[1500,1120,70,70],[120,1000,90,90],[1000,330,60,60]];
/* ===== OPERATION: maps / destructible cover / nav ===== */
export const ART=window.RLM_ART;
export const MAT={w:{hp:70,c:'#5b4630',c2:'#7a5f40'},c:{hp:260,c:'#4b5560',c2:'#667380'},m:{hp:190,c:'#38434e',c2:'#46535f'},b:{hp:34,c:'#7f1d1d',c2:'#b91c1c'},x:{hp:1e9,c:'#1a2026',c2:'#252d35'},t:{hp:1e9,c:'#4a5a68',c2:'#5d7080'},l:{hp:30,c:'#6b7280',c2:'#e5e7eb'},g:{hp:12,c:'#5fb6d9',c2:'#bfe9fa'}};
MS.CV=0;
MS.CG=null;
MS.CGn=-1;
MS.CGv=-1;
MS.MAPD=null;
MS.PTS=[];
MS.SITES=[];
MS.SPAWN=null;
MS.FLOOR='#1e2730';
export const VAR={txt:''};
MS.DECOR=null;
MS.SEED=1;
export const MAPS={
 yard:{n:'ลานโรงงาน',ic:'🏭',d:'กลางแจ้ง · ตู้คอนเทนเนอร์ ลังไม้ และถังเชื้อเพลิง',sp:[[60,420,150,400],[1790,420,150,400]],pts:[[640,420],[1000,640],[1380,840]],sites:[[900,300],[1100,980]],
  build(L){baseCover.forEach(([x,y,w,h])=>R(L,x,y,w,h,(w>=100||h>=100)?'m':'w'));[[760,420],[1240,380],[520,900],[1480,740],[960,780],[300,300]].forEach(([x,y])=>R(L,x,y,30,30,'b'))}},
 ware:{n:'โกดัง',ic:'🏚️',d:'ในอาคาร · ห้อง ทางแคบ ผนังคอนกรีตพังได้',sp:[[80,120,400,1000],[1540,120,380,1000]],pts:[[1000,170],[1000,620],[1000,1060]],sites:[[860,170],[1140,1070]],
  build(L){ring(L,30,30,1940,1180,22,'x');
   seg(L,0,520,52,1198,20,'c',[[360,130],[820,130]]);seg(L,0,1480,52,1198,20,'c',[[360,130],[820,130]]);
   seg(L,1,300,700,1300,16,'w',[[1000,140]]);seg(L,1,940,700,1300,16,'w',[[1000,140]]);
   [[640,420],[640,720],[1160,420],[1160,720]].forEach(([x,y])=>R(L,x,y,200,30,'w'));
   [[120,200],[300,200],[120,980],[300,1000],[1560,200],[1740,220],[1580,1000],[1760,980]].forEach(([x,y])=>R(L,x,y,70,70,'w'));
   [[860,600],[1100,580],[400,620],[1580,620]].forEach(([x,y])=>R(L,x,y,30,30,'b'));[[860,240],[1040,1000]].forEach(([x,y])=>R(L,x,y,50,50,'c'))}},
 roof:{n:'ดาดฟ้า',ic:'🏢',d:'พื้นที่โล่ง · ที่กำบังน้อย เหมาะกับปืนไกล',sp:[[60,420,130,400],[1810,420,130,400]],pts:[[640,300],[1000,640],[1360,940]],sites:[[760,260],[1240,980]],
  build(L){ring(L,20,20,1960,1200,18,'x');[[500,250,120,80],[1300,200,120,80],[500,900,120,80],[1300,950,120,80],[860,560,140,60],[1020,640,140,60]].forEach(([x,y,w,h])=>R(L,x,y,w,h,'m'));
   ring(L,880,120,200,150,16,'c',{b:[[980,70]]});ring(L,920,980,200,150,16,'c',{t:[[1020,70]]});
   R(L,300,520,16,200,'w');R(L,1684,520,16,200,'w');R(L,700,330,160,16,'w');R(L,1140,900,160,16,'w');R(L,760,760,16,120,'w');R(L,1230,380,16,120,'w');
   [[420,700],[1560,560],[1000,430],[1000,820],[700,1100],[1300,120]].forEach(([x,y])=>R(L,x,y,40,40,'c'));[[600,600],[1400,640],[960,980],[1000,250]].forEach(([x,y])=>R(L,x,y,30,30,'b'))}},
 vill:{n:'หมู่บ้านร้าง',ic:'🏘️',d:'บ้านหลายหลัง · ผนังไม้บาง กระสุนเจาะทะลุได้',sp:[[60,420,150,400],[1790,420,150,400]],pts:[[620,420],[1000,640],[1380,820]],sites:[[1010,210],[1010,1030]],
  build(L){const H=(x,y,w,h,m,g)=>ring(L,x,y,w,h,m==='c'?18:14,m,g);
   H(280,140,260,200,'w',{b:[[410,70]]});H(280,900,260,200,'w',{t:[[410,70]]});H(870,100,280,220,'c',{b:[[1010,80]],l:[[210,70]]});H(870,920,280,220,'c',{t:[[1010,80]],r:[[1030,70]]});
   H(1460,140,260,200,'w',{b:[[1590,70]]});H(1460,900,260,200,'w',{t:[[1590,70]]});H(680,500,240,170,'w',{l:[[585,70]],r:[[585,70]]});H(1080,570,240,170,'w',{l:[[655,70]],r:[[655,70]]});
   R(L,620,320,100,14,'w');R(L,1280,860,100,14,'w');R(L,740,860,90,14,'w');R(L,1300,380,90,14,'w');
   R(L,600,1000,90,44,'m');R(L,1280,420,44,90,'m');R(L,1000,430,90,44,'m');R(L,820,760,44,90,'m');R(L,1000,780,40,40,'c');[[460,640],[1560,640],[1000,520],[700,1100]].forEach(([x,y])=>R(L,x,y,30,30,'b'))}},
 night:{n:'ด่านเรดาร์ยามค่ำ',ic:'🌙',night:1,fixed:1,d:'ปฏิบัติการกลางคืน · ค่ายทหารร้าง อาคารบัญชาการ โรงจอดรถ ไฟส่องสว่างพังได้ · ใช้ NVG ได้',sp:[[60,420,130,400],[1810,420,130,400]],pts:[[560,620],[1000,620],[1440,620]],sites:[[1000,215],[1000,1030]],
  build(L){const mm=(x,y,w,h,m)=>{R(L,x,y,w,h,m);R(L,W-x-w,y,w,h,m)};
   ring(L,20,20,1960,1200,18,'x');
   /* barracks NW (doors W/E/S, boarded window N) + partition */
   const bar=(m)=>{const X=(x,w)=>m?W-x-w:x;const g=(a)=>a;ring(L,X(330,280),150,280,210,16,'c',{t:[[X(400,0),60]],b:[[470,80]],l:[[255,80]],r:[[255,80]]});R(L,X(370,60),150,60,16,'g');R(L,X(468,12),166,12,70,'w')};bar(0);bar(1);
   /* motor pool SW: back + side wall, vehicles */
   const mp=(m)=>{const X=(x,w)=>m?W-x-w:x;R(L,X(300,320),1090,320,16,'c');R(L,X(300,16),900,16,190,'c');R(L,X(350,110),950,110,50,'m');R(L,X(350,110),1010,110,50,'m');R(L,X(540,50),960,50,110,'m')};mp(0);mp(1);
   /* fence lines (thin, shoot-through-able wood) forming alleys */
   mm(660,470,160,10,'w');mm(700,560,10,150,'w');mm(620,780,150,10,'w');mm(250,260,10,110,'m');mm(250,870,10,110,'m');
   /* crates & barrels */
   mm(600,520,50,50,'w');mm(760,610,40,40,'c');mm(560,900,60,60,'w');mm(700,1000,40,40,'c');mm(440,640,44,44,'w');
   [[600,440],[740,1000],[420,820]].forEach(([x,y])=>{R(L,x,y,30,30,'b');R(L,W-x-30,y,30,30,'b')});
   /* command building: 2 doors per long side, 1 per... boarded windows */
   ring(L,840,400,320,440,18,'c',{t:[[925,80],[1075,80]],b:[[925,80],[1075,80]],l:[[520,90],[620,50],[720,90]],r:[[520,90],[620,50],[720,90]]});R(L,840,595,18,50,'g');R(L,1142,595,18,50,'g');
   R(L,860,618,70,12,'w');R(L,1070,618,70,12,'w');R(L,985,610,30,30,'c');R(L,900,470,12,90,'w');R(L,1088,470,12,90,'w');R(L,900,690,12,90,'w');R(L,1088,690,12,90,'w');
   
   /* guard towers (searchlight bases) N and S, generator shed S */
   R(L,980,50,40,40,'c');R(L,980,1150,40,40,'c');
   ring(L,930,1010,140,100,14,'c',{t:[[1000,70]]});R(L,975,1060,50,30,'m');L[L.length-1].gen=1;
   /* lamps: fragile, light sources */
   const LP=[[280,300],[280,940],[560,470],[560,770],[720,330],[720,910],[540,640],[900,540],[900,730]];LP.forEach(([x,y])=>{const a={x,y,w:12,h:12,mat:'l',hp:30,mhp:30,lamp:1},b={x:W-x-12,y,w:12,h:12,mat:'l',hp:30,mhp:30,lamp:1};L.push(a,b)});
   L.push({x:994,y:480,w:12,h:12,mat:'l',hp:30,mhp:30,lamp:1},{x:994,y:760,w:12,h:12,mat:'l',hp:30,mhp:30,lamp:1});}}
};
/* shared map data + environment runtime (realism_maps.js): new maps, variants, hidden entrances, hazards. This file only provides the hooks. */
export const ENV=window.RLM_ENV({R,seg,ring,W,H});
Object.assign(MAPS,ENV.D.maps);
export const FLOORS={night:['#171d24','#1a2026','#161c20','#1b1f24'],yard:['#1e2730','#232a2c','#1f2a24','#2a2724'],ware:['#1f242b','#26252a','#1c2528','#2a2824'],roof:['#232a31','#1f2630','#2b2a2a','#202b2d'],vill:['#222a22','#2a2620','#1f2a26','#26262c']};
export const QNV=(new URLSearchParams(location.search)).get('nv')||'';
/* navigation for bots (grid flood-fill so they walk around walls and through doors) */
export const NC=40;
export const NX=Math.ceil(W/NC);
export const NY=Math.ceil(H/NC);
export const NF=new Map();
MS.NAV=null;
MS.NAVv=-1;
MS.NAVn=-1;
MS.NAVt=0;
/* ================= state ================= */
/* ===== OPERATION: game modes ===== */
export const GGL=['hg','smg','sg','ar','br','lmg','mk','sn','hg','me'];
export const MODEN={tdm:'ดวลทีม',sd:'ค้นหาและทำลาย',dom:'ยึดพื้นที่',hp:'จุดร้อน',kc:'ไล่ล่า',gg:'ไต่อาวุธ',ls:'ยืนหยัดคนสุดท้าย',ffa:'สู้ทุกคน'};
/* ===== OPERATION: buy phase + AI roles (S&D) ===== */
export const BUYT=22;
export const CASH0=1000;
/* S&D economy: everyone starts every round with a pistol (+knife) only; guns, armor, grenades and medical items are bought */
export const GP={sg:900,smg:1000,mk:2200,ar:2400,br:2600,lmg:3000,sn:3600};
export const GCN={smg:'SMG',sg:'ลูกซอง',ar:'ไรเฟิล',br:'Battle Rifle',mk:'Marksman',lmg:'LMG',sn:'สไนเปอร์'};
export const MEDI=[['band','ผ้าพันแผล','🩹',100,5],['pain','ยาแก้ปวด','💊',150,4],['splint','เฝือก','🦴',150,4],['tq','สายรัดห้ามเลือด','🎗️',150,4],['ifak','ชุดปฐมพยาบาล IFAK','🧰',250,3]];
export const SHOP=[
 {k:'arm',t:'eq',n:'เกราะ',ic:'🛡️',p:650,d:'HP สูงสุด +25 · คงอยู่ถ้ารอดรอบนี้',ok:a=>!a.buy.arm},
 {k:'le',t:'eq',n:'ระเบิดสังหาร',ic:'💣',p:300,d:'+1 ลูก (สูงสุด 3)',ok:a=>a.gr.le.n<3},
 {k:'ta',t:'eq',n:'อุปกรณ์ยุทธวิธี',ic:'💨',p:200,d:'+1 ชิ้น (สูงสุด 3)',ok:a=>a.gr.ta.n<3},
 {k:'ammo',t:'eq',n:'แม็กสำรอง',ic:'🔫',p:150,d:'+1 แม็กอาวุธหลัก',ok:a=>{const g=a.slots&&a.slots[0];return !!(g&&!g.melee&&g.res<g.s.mag*6)}},
 ...MEDI.map(m=>({k:m[0],t:'med',n:m[1],ic:m[2],p:m[3],d:'+1 (สูงสุด '+m[4]+')',ok:a=>a.med[m[0]]<m[4]}))];
MS.buyTab='gun';
MS.buyCls='';
/* ===== optional: collapsing arena + random events ===== */
export const ZMAX=300;
MS._ob='';
MS.G=null;
MS.CFG=null;
export const last=0;
export const keys={};
export const cam={x:0,y:0};
export const mouse={x:500,y:300,sx:500,sy:300,down:0,rmb:0};
export const TOUCH={mx:0,my:0,ax:0,ay:0,fire:0,on:0,drag:0,zoom:0};
export const opt={camLead:0,snd:1,blood:1,light:1,assist:1,auto:1,hap:1,left:0,qauto:1};
export const dec=document.createElement('canvas');
dec.width=W;
dec.height=H;
export const dctx=dec.getContext('2d');
export const RLMD={dec:1,cdec:1};
_wrap(dctx,'dec');
export const fogC=document.createElement('canvas');
fogC.width=MS.VW;
fogC.height=MS.VH;
export const fog=fogC.getContext('2d');
export const dark=document.createElement('canvas');
dark.width=MS.VW;
dark.height=MS.VH;
export const kx=dark.getContext('2d');
export const IMG={};
MS.PICKS=(()=>{try{return JSON.parse(localStorage.getItem('rlmPerks'))}catch(e){return null}})();
if(!Array.isArray(MS.PICKS)||MS.PICKS.length!==3)MS.PICKS=PERKS.map(L=>PICK(L)[0]);
/* ================= audio ================= */
MS.AC=null;
MS.MB=null;
MS.NB=null;
MS.SND_N=0;
export const SH={ar:[2500,.05,900,.11,140,50,.1,600,.35,.25],smg:[3200,.04,1300,.08,190,80,.08,900,.22,.2],lmg:[2200,.05,700,.13,110,45,.12,500,.4,.28],br:[2300,.06,600,.17,100,40,.15,450,.5,.3],mk:[2600,.06,700,.15,95,38,.14,420,.55,.32],sn:[3000,.06,450,.24,80,30,.24,380,1,.4],sg:[1800,.09,500,.22,90,35,.2,420,.55,.3],hg:[3500,.04,1400,.07,220,90,.06,800,.25,.18],ln:[1200,.1,400,.3,70,28,.3,300,1,.35]};
/* snd(kind, vol, x, y [, cls]) - positional: x,y world coords (omit = non-positional) */
export const SNDG=new Set(['shot','sil','rlout','rlin','bolt','pump','shell','swap','rl1','rl2']);
export const SNDU=new Set(['click','buy','kill','hit','head','hurt','hb','ring']);
/* ===== shell casings: eject while firing, land on the floor and stay until the cap is reached ===== */
export const CASMAX=700;
export const cdec=document.createElement('canvas');
cdec.width=W;
cdec.height=H;
export const cctx=cdec.getContext('2d');
_wrap(cctx,'cdec');
MS.CASF=[];
/* ================= vision (field of view) ================= */
export const NEAR=95;
/* ================= killstreaks (loot-crate pool, CoD-inspired) ================= */
export const KS={uav:{n:'UAV',w:10,d:'เผยตำแหน่งศัตรูทั้งแมพบนมินิแมป 15 วิ'},auav:{n:'Advanced UAV',w:4,d:'เหมือน UAV แต่นานถึง 35 วิ'},cuav:{n:'Counter-UAV',w:7,d:'รบกวนมินิแมปและเรดาร์ของศัตรู 25 วิ'},radar:{n:'Personal Radar',w:8,d:'เรดาร์ส่วนตัว เห็นศัตรูในรัศมีใกล้ 30 วิ'},care:{n:'Care Package',w:8,d:'เรียกกล่องซัพพลายสตรีคลงใกล้ตัว'},airdrop:{n:'Emergency Airdrop',w:3,d:'เรียกกล่องซัพพลายสตรีค 3 กล่องรอบตัว'},
cluster:{t:1,n:'Cluster Strike',w:7,d:'ปืนครกกระจุกยิง 5 จุดที่เล็ง'},mortar:{t:1,n:'Mortar Strike',w:6,d:'ถล่มครกต่อเนื่องบริเวณที่เล็ง'},airstrike:{t:1,n:'Precision Airstrike',w:5,d:'เครื่องบินคู่ทิ้งระเบิดเป็นแนวตรง 2 เลน'},cruise:{t:1,n:'Cruise Missile',w:4,d:'ขีปนาวุธแรงสูงตกที่จุดเล็ง'},cmine:{t:1,n:'Cluster Mine',w:6,d:'โปรยทุ่นระเบิดรอบจุดที่เล็ง'},bdrone:{t:1,n:'Bomb Drone',w:6,d:'โดรนบินพุ่งชนศัตรูที่ใกล้จุดเล็งที่สุด'},vtol:{t:1,n:'VTOL Jet',w:3,d:'เครื่องบินเจ็ตกราดระเบิดเป็นแนวยาว'},
sentry:{n:'Sentry Gun',w:5,d:'ป้อมยิงอัตโนมัติ 40 วิ'},sturret:{n:'Shield Turret',w:5,d:'โล่ตั้งพื้นกันกระสุน 35 วิ'},jugg:{n:'Juggernaut Recon',w:2,d:'โล่หนา +120 แต่เดินช้าลง 40 วิ'},emp:{n:'EMP',w:4,d:'ศัตรูมึน 3.5 วิ และรบกวนเรดาร์ 12 วิ'}};
export const KSK=Object.keys(KS);
/* ================= NIGHT OPERATIONS (map 'night') =================
 * G.night = {v,power,L:lights,sl:searchlights,fires,t}. Everything here is deterministic (no Math.random) so seeded runs stay reproducible. */
export const NT={bat:40,lampR:190,emR:150,exitR:60,lit:.35,nvRange:.7,noNv:.42,nvFov:.92,noFov:.72,rec:.5,slLen:760,slHalf:.17,slAmp:.95,slPer:9,dim:.9,tick:.15};
export const NVARS={std:{n:'Standard Night'},blackout:{n:'Blackout'},emerg:{n:'Emergency'},search:{n:'Searchlight'},damaged:{n:'Combat Damaged'}};
MS.NVGR=null;
/* ================= HUD ================= */
export const xh=$('xh');
MS._h='';
MS._g='';
MS._m='';
MS._p='';
MS._k='';
MS.XG=12;
export const HB={};
/* ===== rebindable keys: pressed code -> default code of the action, so the rest of the code is unchanged ===== */
export const KACT=[['up','เดินขึ้น','KeyW'],['down','เดินลง','KeyS'],['left','เดินซ้าย','KeyA'],['right','เดินขวา','KeyD'],['reload','รีโหลด','KeyR'],['fm','สลับโหมดยิง','KeyB'],['s1','อาวุธหลัก','Digit1'],['s2','อาวุธรอง','Digit2'],['s3','มีด','Digit3'],['last','สลับอาวุธล่าสุด','KeyQ'],['le','ระเบิดสังหาร','KeyG'],['tac','ยุทธวิธี','KeyT'],['fld','Field Upgrade','KeyF'],['pick','เก็บของ','KeyE'],['wheel','เมนูแพทย์ (กดค้าง)','KeyH'],['m4','ผ้าพันแผล','Digit4'],['m5','สายรัดห้ามเลือด','Digit5'],['m6','เฝือก','Digit6'],['m7','ยาแก้ปวด','Digit7'],['m8','IFAK','Digit8'],['strk','Killstreak','KeyX'],['sonar','Sonar Pulse (ไฟดับ)','KeyV'],['lock','ล็อกเป้า (เปิด/ปิด)','KeyL']];
export const HUDP={s:1,o:1};
MS.KB={};
MS.REV={};
export const KDEF=new Set(KACT.map(a=>a[2]));
MS.kbWait=null;
/* ================= healing wheel ================= */
export const MEDORD=['ifak','tq','splint','pain','band'];
export const MEDN={band:['ผ้าพันแผล','หยุดเลือดไหลเบา · ฟื้น HP เล็กน้อย'],tq:['ห้ามเลือดหนัก','หยุดเลือดไหลหนักและเบา'],splint:['เฝือก','รักษากระดูกหัก (ที่ทำให้เดินช้า รีโหลดช้า เล็งแย่)'],pain:['ยาแก้ปวด','ลดอาการปวด ยิงนิ่งขึ้น ประมาณ 70 วินาที'],ifak:['IFAK','ฟื้น HP และหยุดเลือดทุกชนิด · ใช้เวลานานที่สุด']};
export const WH={on:0,hov:null,key:null,lb:0};
MS.HOLD=0;
MS.fa=0;
MS.fn=0;
