/* PCM Game · v2.7 "ร่าง" update (11 Dec 2026)
   forms on classmate tiles · 13 new forms · Grader · Tally · quests · quest board · daily free form · mastery
   rivals & synergies for all 58 · versus screen · AI focus · Team Brawl (big map) · advent calendar · he.exe link */
(function(){
'use strict';
const LSg=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}};
const LSs=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N1=n=>String(n||'').split(' ').slice(-1)[0];
const T=()=>BR?BR.time:0,live=f=>f&&f.hp>0&&!f.bench&&!f.off,D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const foes=f=>BR.f.filter(e=>e.s!==f.s&&live(e)),pals=f=>BR.f.filter(e=>e.s===f.s&&live(e)&&e!==f);
const pop=(f,t,c,s)=>{try{brPop(f.x,f.y-f.r-18,t,c||'#fde68a',s||14)}catch(e){}};
const BKK=()=>new Date(Date.now()+7*36e5);const dayKey=()=>BKK().toISOString().slice(0,10);
const GRADER='Grader รัญชน์',TALLY='Tally';
window.V27={};

/* ================= 1 · new forms ================= */
const NF=[
 {n:'ซานต้า ภูดิศ',real:'ภูดิศ แก้วภักดี',img:41,t:'Santa Guy',cls:'sup',s:[4.2,4.4,4.2,4.8,4.3],hp:1180,
  wp:{n:'ปาของขวัญ',ic:'🎁',k:'gun',d:22,cd:1.2,homing:1},ab:{n:'แจกของขวัญ',ic:'🎄',cd:9,e:{healPct:.08}},ul:{n:'ลากเลื่อน',ic:'🛷',e:{dash:2,shoot:[6,18],heal:60}},
  sg:'แจกของขวัญ: วางกล่องของขวัญ 2 กล่องข้างเพื่อนที่เลือดน้อยสุด ใครเก็บก็ฟื้น',line:'โฮ่ โฮ่… มีของมาส่ง 🎁',th:['#0b3d2e','#b91c1c','❄️'],
  rg:{pa:{n:'ถุงของขวัญ',d:'ฟื้นทั้งทีม 4% ทุกเทิร์น',regen:.04},sk:[{n:'แจกของขวัญ',d:'ทั้งทีมฟื้น 14%',mp:25,cd:3,e:{healTeam:.14}},{n:'ปาของขวัญ',d:'ดาเมจ 14 + Social×2',mp:20,cd:2,e:{dmg:[14,0,2]}}],ul:{n:'ลากเลื่อน',d:'ดาเมจ 24 + ทั้งทีมฟื้น 10%',dmg:[24,0,3],healTeam:.1}}},
 {n:'กำนัน หฤษฎ์',real:'หฤษฎ์ คงคาหลวง',img:42,t:'Village Chief Guy',cls:'ctrl',s:[4.3,4.5,4.4,4.6,4.2],hp:1220,
  wp:{n:'ไม้เท้ากำนัน',ic:'🦯',k:'melee',d:34,fx:{knock:1}},ab:{n:'ประกาศเสียงตามสาย',ic:'📢',cd:8,e:{confuse:1.5}},ul:{n:'ประชุมหมู่บ้าน',ic:'🏛️',e:{pull:1,slow:3,shield:90}},
  sg:'ผู้ใหญ่ในหมู่บ้าน: ตีศัตรูที่มึนหรือช้า ดาเมจ +25%',line:'ประกาศ ๆ ลูกบ้านทุกท่าน…',th:['#3f2d16','#d4a24c','📢'],
  rg:{pa:{n:'ผู้ใหญ่บ้าน',d:'คริติคอล +8%',crit:.08},sk:[{n:'ประกาศ',d:'ศัตรูรับดาเมจ +15%',mp:25,cd:3,e:{vuln:.15}},{n:'ไม้เท้า',d:'ดาเมจ 16 + Military×2',mp:20,cd:2,e:{dmg:[16,0,2]}}],ul:{n:'ประชุมหมู่บ้าน',d:'ดาเมจ 26 + โล่ทั้งทีม',dmg:[26,0,3],teamShield:40}}},
 {n:'ตัวตลก พชร',real:'พชร เพชรโชติ',img:43,t:'Jester Guy',cls:'blast',s:[4.4,4.0,4.2,4.7,4.3],hp:1080,
  wp:{n:'ลูกไฟจั๊กกลิ้ง',ic:'🔥',k:'orbit',d:10,c:3,spin:4.2},ab:{n:'ตลกร้าย',ic:'🤡',cd:7,e:{confuse:2}},ul:{n:'โชว์ไฟ',ic:'🎪',e:{burst:[10,15],dmgUp:[1.4,4]}},
  sg:'มุกตลก: ทุกการโจมตีมีโอกาส 15% ทำให้ศัตรูมึน 1 วิ',line:'ขำไหม? ไม่ขำก็ต้องขำ 🤡',th:['#4a0d2b','#eab308','🎉'],
  rg:{pa:{n:'มุกตลก',d:'15% ศัตรูพลาด',miss:-.15},sk:[{n:'ตลกร้าย',d:'ศัตรูมึน',mp:25,cd:3,e:{vuln:.12}},{n:'ลูกไฟ',d:'ดาเมจ 15 + Social×2',mp:20,cd:2,e:{dmg:[15,0,2]}}],ul:{n:'โชว์ไฟ',d:'ดาเมจ 30 + Social×3',dmg:[30,0,3]}}},
 {n:'นักมายากล คุณานนท์',real:'คุณานนท์ เริงทรง',img:44,t:'Magician Guy',cls:'ctrl',s:[4.3,4.3,4.1,4.6,4.5],hp:1120,
  wp:{n:'ไพ่บิน',ic:'🃏',k:'gun',d:20,cd:1.1,homing:1},ab:{n:'หายตัว',ic:'🎩',cd:8,e:{tele:1,invuln:1}},ul:{n:'นกพิราบ',ic:'🕊️',e:{shoot:[6,16],confuse:1.5}},
  sg:'ภาพลวงตา: หลบการโจมตีได้ 20%',line:'ดูไพ่ใบนี้ไว้นะ… หายไปแล้ว 🎩',th:['#1a0b14','#b91c1c','🃏'],
  rg:{pa:{n:'ภาพลวงตา',d:'หลบ 12%',dodge:.12},sk:[{n:'หายตัว',d:'หลบการโจมตีถัดไป',mp:20,cd:3,e:{dodgeNext:1}},{n:'ไพ่บิน',d:'ดาเมจ 15 + Workskill×2',mp:20,cd:2,e:{dmg:[15,0,2]}}],ul:{n:'นกพิราบ',d:'ดาเมจ 28 + Workskill×3',dmg:[28,0,3]}}},
 {n:'White King ภูมิพัฒน์',real:'ภูมิพัฒน์ จิตการค้า',img:45,t:'White King Guy',cls:'front',s:[4.5,4.8,4.5,4.4,4.4],hp:1380,
  wp:{n:'คทาน้ำแข็ง',ic:'❄️',k:'melee',d:36,fx:{slow:1}},ab:{n:'บัลลังก์น้ำแข็ง',ic:'🧊',cd:9,e:{shield:130}},ul:{n:'ราชโองการ',ic:'👑',e:{freeze:1.6,slow:3,shield:80}},
  sg:'เกราะน้ำแข็ง: รับดาเมจ −15% · ตี 10% แช่แข็ง 0.4 วิ',line:'คุกเข่าต่อหน้าราชาซะ ❄️',th:['#cbd5e1','#f8fafc','❄️'],
  rg:{pa:{n:'เกราะน้ำแข็ง',d:'รับดาเมจ −12%',def:.12},sk:[{n:'บัลลังก์',d:'โล่ทั้งทีม 30',mp:25,cd:3,e:{teamShield:30}},{n:'คทา',d:'ดาเมจ 16 + Military×2',mp:20,cd:2,e:{dmg:[16,0,2]}}],ul:{n:'ราชโองการ',d:'ดาเมจ 28 + Military×3',dmg:[28,0,3]}}},
 {n:'จอมเวทสายฟ้า ปัณณธร',real:'ปัณณธร ยุคันตพรพงษ์',img:46,t:'Lightning Mage Guy',cls:'mark',s:[4.7,4.0,4.0,4.2,4.6],hp:1040,
  wp:{n:'สายฟ้า',ic:'⚡',k:'gun',d:26,cd:1.2,spd:420},ab:{n:'วงเวท',ic:'🔯',cd:8,e:{slow:2,shoot:[3,16]}},ul:{n:'สายฟ้าฟาด',ic:'🌩️',e:{nuke:65}},
  sg:'ฟ้าต่อเนื่อง: ทุกการโจมตีที่ 4 สายฟ้ากระโดดไปโดนศัตรูอีกคน 50%',line:'ฟ้าจะผ่าเธอ… ตามตำรา ⚡',th:['#0c1a33','#60a5fa','⚡'],
  rg:{pa:{n:'ฟ้าต่อเนื่อง',d:'คริติคอล +12%',crit:.12},sk:[{n:'วงเวท',d:'ดาเมจ 18 + Academic×2',mp:25,cd:2,e:{dmg:[18,0,2]}},{n:'สายฟ้า',d:'ดาเมจ 12 ×2',mp:20,cd:2,e:{dmg:[12,0,1],hits:2}}],ul:{n:'สายฟ้าฟาด',d:'ดาเมจ 34 + Academic×3',dmg:[34,0,3]}}},
 {n:'HR สิรภพ',real:'สิรภพ อัฒพันธ์',img:47,t:'HR Guy',cls:'sup',s:[4.2,4.3,4.2,4.8,4.6],hp:1160,
  wp:{n:'แฟ้มประวัติ',ic:'📋',k:'melee',d:26},ab:{n:'ปฐมนิเทศ',ic:'🪪',cd:8,e:{shield:60,heal:40}},ul:{n:'จ้างงาน',ic:'🤝',e:{summon:[2,7,9],healPct:.12}},
  sg:'สวัสดิการ: เพื่อนร่วมทีมรับดาเมจ −10%',line:'Welcome aboard. เอกสารอยู่บนโต๊ะนะครับ',th:['#0f172a','#38bdf8','🪪'],
  rg:{pa:{n:'สวัสดิการ',d:'ทั้งทีมรับดาเมจ −6%',def:.06},sk:[{n:'ปฐมนิเทศ',d:'ทั้งทีมฟื้น 10%',mp:25,cd:3,e:{healTeam:.1}},{n:'แฟ้ม',d:'ดาเมจ 14 + Social×2',mp:20,cd:2,e:{dmg:[14,0,2]}}],ul:{n:'จ้างงาน',d:'ดาเมจ 22 + ทั้งทีมฟื้น 12%',dmg:[22,0,3],healTeam:.12}}},
 {n:'Game Master บุญกัญจน์',real:'บุญกัญจน์ อร่ามรุ่งโรจน์',img:48,t:'Game Master Guy',cls:'ctrl',s:[4.4,4.2,4.1,4.6,4.6],hp:1120,
  wp:{n:'ลูกเต๋า d20',ic:'🎲',k:'gun',d:20,cd:1.2},ab:{n:'ทอยเต๋า',ic:'🎲',cd:8,e:{coin:[{nuke:45},{heal:60}]}},ul:{n:'Nat 20',ic:'🐉',e:{dmgUp:[1.8,4],shoot:[4,22]}},
  sg:'เริ่มเกม: ทอย d20 ให้ทั้งทีม · 20 = ดาเมจ +25% ทั้งแมตช์ · 1 = ซวย',line:'Roll for initiative. 🎲',th:['#2a1608','#f59e0b','🎲'],
  rg:{pa:{n:'ทอยเต๋า',d:'คริติคอล +10%',crit:.1},sk:[{n:'ทอยเต๋า',d:'ดาเมจสุ่ม',mp:20,cd:2,e:{dmg:[10,0,3]}},{n:'กติกาใหม่',d:'ศัตรูรับดาเมจ +15%',mp:25,cd:3,e:{vuln:.15}}],ul:{n:'Nat 20',d:'ดาเมจ 30 คริติคอลแน่นอน',dmg:[30,0,3],critSure:1}}},
 {n:'Shaolin อิทธิพัทธ์',real:'อิทธิพัทธ์ ธีราวัฒนานนท์',img:49,t:'Shaolin Guy',cls:'assn',s:[4.4,4.6,4.8,4.1,4.4],hp:1200,
  wp:{n:'ฝ่ามือ',ic:'🤚',k:'melee',d:36},ab:{n:'ฝ่ามือพุทธะ',ic:'🙏',cd:7,e:{dash:1.5,multiHit:[3,12]}},ul:{n:'ระฆังทอง',ic:'🔔',e:{invuln:1.5,reflect:3}},
  sg:'ปัดป้อง: 20% สะท้อนการโจมตี 60% กลับไปหาคนตี',line:'จิตนิ่ง… กายนิ่ง… 🙏',th:['#3b1d0a','#f59e0b','🔔'],
  rg:{pa:{n:'ปัดป้อง',d:'สวนกลับ 15%',counter:.15},sk:[{n:'ฝ่ามือพุทธะ',d:'ดาเมจ 12 ×3',mp:25,cd:2,e:{dmg:[12,0,1],hits:3}},{n:'สมาธิ',d:'ฟื้น 15%',mp:20,cd:3,e:{heal:.15}}],ul:{n:'ระฆังทอง',d:'ดาเมจ 26 + Muscle×3',dmg:[26,0,3]}}},
 {n:GRADER,real:'รัญชน์ เทวาขลาอังกูร',img:50,t:'The Grader',cls:'assn',s:[5,5,5,5,5],hp:1500,
  wp:{n:'ตราประทับ',ic:'🖍️',k:'gun',d:40,cd:.9,homing:1},ab:{n:'ตัดเกรด',ic:'📝',cd:6,e:{dmgUp:[1.3,3]}},ul:{n:'REJECTED',ic:'🟥',e:{nuke:90}},
  sg:'Grading: ตัดเกรดศัตรูทุก 3 วิ · F = รับดาเมจ +50% และใช้สกิลไม่ได้ · Ult REJECTED: ทุกคนที่ได้ F โดนเพิ่ม 80 · เกือบตาย: re-evaluate ฟื้น 40% ครั้งเดียว · ค่าพลังสูงกว่าตัวที่แรงที่สุดในเกมเสมอ',line:'Evaluating…',th:['#020617','#ef4444','🟥'],
  rg:{pa:{n:'Grading',d:'คริติคอล +30% · รับดาเมจ −20%',crit:.3,def:.2},sk:[{n:'ตัดเกรด',d:'ดาเมจ 30 + Academic×3',mp:20,cd:2,e:{dmg:[30,0,3]}},{n:'F',d:'ศัตรูรับดาเมจ +30%',mp:20,cd:2,e:{vuln:.3}}],ul:{n:'REJECTED',d:'ดาเมจ 70 + Academic×5 คริติคอลแน่นอน',dmg:[70,0,5],critSure:1}}},
 {n:'ดีว่า พรหมพิริยะ',real:'พรหมพิริยะ อัครเศรษฐโชติ',img:51,t:'Diva Guy',cls:'blast',s:[4.5,4.1,4.2,4.8,4.3],hp:1100,
  wp:{n:'แฟลชกล้อง',ic:'✨',k:'gun',d:22,cd:1.1},ab:{n:'สปอตไลต์',ic:'🔦',cd:8,e:{dmgUp:[1.5,4],dash:2}},ul:{n:'แฟลชรัว',ic:'📸',e:{freeze:1.2,burst:[8,14]}},
  sg:'ตัวแม่: HP มากกว่า 80% ดาเมจ +20%',line:'Darling, this is MY spotlight 💅',th:['#3b0a2a','#ec4899','💖'],
  rg:{pa:{n:'ตัวแม่',d:'ดาเมจ +10%',atk:.1},sk:[{n:'สปอตไลต์',d:'ดาเมจ 16 + Social×2',mp:20,cd:2,e:{dmg:[16,0,2]}},{n:'แฟลช',d:'ศัตรูรับดาเมจ +12%',mp:20,cd:3,e:{vuln:.12}}],ul:{n:'แฟลชรัว',d:'ดาเมจ 30 + Social×3',dmg:[30,0,3]}}},
 {n:'Titan ดุลยวัต',real:'ดุลยวัต เสรีวัฒนา',img:52,t:'Titan Guy',cls:'front',s:[4.2,4.9,4.9,4.0,4.2],hp:1520,
  wp:{n:'มือยักษ์',ic:'✊',k:'melee',d:46,fx:{knock:1}},ab:{n:'คว้ากำแพง',ic:'🧱',cd:9,e:{shield:150,grow:4}},ul:{n:'ทลายกำแพง',ic:'💥',e:{knock:1,nuke:70}},
  sg:'ร่างยักษ์: ตัวใหญ่ขึ้น · ไม่โดนสตันครั้งแรก',line:'กำแพงนี้… ไม่พอหรอก',th:['#2a0e05','#f97316','🔥'],
  rg:{pa:{n:'ร่างยักษ์',d:'HP +15%',hp:.15},sk:[{n:'คว้ากำแพง',d:'โล่ทั้งทีม 35',mp:25,cd:3,e:{teamShield:35}},{n:'มือยักษ์',d:'ดาเมจ 18 + Muscle×2',mp:20,cd:2,e:{dmg:[18,0,2]}}],ul:{n:'ทลายกำแพง',d:'ดาเมจ 32 + Muscle×3',dmg:[32,0,3]}}},
 {n:'นักมวย นที',real:'นที ศรีหิรัญพัลลภ',img:53,t:'Boxer Guy',cls:'assn',s:[4.3,4.6,4.8,4.2,4.2],hp:1200,
  wp:{n:'หมัดตรง',ic:'🥊',k:'melee',d:40},ab:{n:'จ๊ะ-ฮุก',ic:'👊',cd:6,e:{dash:1,multiHit:[2,18]}},ul:{n:'น็อกเอาต์',ic:'🔔',e:{freeze:1.5,nuke:55}},
  sg:'คอมโบ: ทุกหมัดที่ 3 ทำให้มึน 0.4 วิ',line:'ขึ้นเวทีแล้ว ห้ามร้องไห้นะ 🥊',th:['#0a0a0a','#e5e7eb','🥊'],
  rg:{pa:{n:'คอมโบ',d:'คริติคอล +10%',crit:.1},sk:[{n:'จ๊ะ-ฮุก',d:'ดาเมจ 14 ×2',mp:20,cd:2,e:{dmg:[14,0,1],hits:2}},{n:'การ์ดสูง',d:'โล่ 30',mp:20,cd:3,e:{shield:30}}],ul:{n:'น็อกเอาต์',d:'ดาเมจ 32 + Muscle×3',dmg:[32,0,3]}}},
 {n:TALLY,real:null,img:54,t:'The One in the Chair',cls:'ctrl',s:[4.6,4.6,4.0,4.4,4.6],hp:1320,uniq:1,
  wp:{n:'ปากกา',ic:'✒️',k:'gun',d:22,cd:1.3,homing:1},ab:{n:'The Pen',ic:'🖋️',cd:9,e:{slow:3}},ul:{n:'Un-remember',ic:'👁️',e:{}},
  sg:'Count: ทุกการโจมตีขีดเส้นนับ ┼ · ครบ 5 = "ถูกนับ" ช้า + รับดาเมจ +20% · The Pen: ศัตรูรอบตัวหยุด 1 วิ · Un-remember: ศัตรูที่ถูกนับมากสุดหายไป 4 วิ (ตีไม่ได้) · ช้าที่สุดในเกม',line:'I count them.',th:['#120c1c','#fcd34d','┼'],
  rg:{pa:{n:'Count',d:'ศัตรูรับดาเมจ +10%',vulnAll:.1},sk:[{n:'The Pen',d:'ศัตรูรับดาเมจ +20%',mp:25,cd:3,e:{vuln:.2}},{n:'ขีด',d:'ดาเมจ 16 + Academic×2',mp:20,cd:2,e:{dmg:[16,0,2]}}],ul:{n:'Un-remember',d:'ดาเมจ 30 + Academic×3',dmg:[30,0,3]}}}
];
const NEWP={};
NF.forEach(v=>{const P={i:RGP.length,name:v.n,s:v.s,rar:3,secret:true,cat:'ลับ',real:v.real||undefined,img:`img/x${v.img}.jpg?v=1`,notes:{pros:[v.sg.split(':')[0],v.line],cons:v.n===GRADER?['ไม่มีจุดอ่อน','—']:['ต้องทำเควสต์ก่อนถึงจะได้ใช้','ร่างพิเศษ']},v27:1};
 if(v.uniq)P.uniq=1;P.ov=Math.round(P.s.reduce((a,b)=>a+b,0)/5*100)/100;
 RGP.push(P);SECRET.push(P);NEWP[v.n]=P;
 try{RGFX[v.n]=Object.assign({qk:{n:'—',d:'—'}},v.rg)}catch(e){}
 BR_K[v.n]={t:v.t,wp:v.wp,ab:v.ab,ul:v.ul,sp:v.n===TALLY?.62:undefined,sig:{ic:'✨',n:v.sg.split(':')[0],d:v.sg}};
 BR_HP[v.n]=v.hp;try{BR_CLASS[v.n]=v.cls}catch(e){}
 if(v.real){(FAMS[v.real]=FAMS[v.real]||[]);if(!FAMS[v.real].includes(v.n))FAMS[v.real].push(v.n);FAM_OF[v.n]=v.real}
 try{if(typeof AURA!=='undefined')AURA[v.n]=[v.th[1],v.th[2],'ring']}catch(e){}
});
V27.NF=NF;
/* achievement forms that were missing a family */
[['บูตัวจริง','บูรพา อาชากุลวาณิช'],['จอห์นนี่ เรือ','นที ศรีหิรัญพัลลภ'],['LGTV ปาลิน','ปาลินธน์ โชคจินดาชัย'],['สายลับ กันตพิชญ์','กันตพิชญ์ ศุภนุกูลสมัย'],['คู่ใจเกเร ภูมิพัฒน์','ภูมิพัฒน์ จิตการค้า']].forEach(([n,b])=>{if(!FAM_OF[n]){(FAMS[b]=FAMS[b]||[]).push(n);FAM_OF[n]=b}});
try{if(typeof N51!=='undefined')N51.uniq=1}catch(e){}

/* ================= 2 · helpers: forms, unlocks ================= */
const base=n=>FAM_OF[n]||n;
const EXTRA=()=>{const o=[];try{o.push(SUPER,FARM,AGENT,DOC,...CX3)}catch(e){}return o.filter(Boolean)};
const byName=n=>RGP.find(p=>p.name===n)||EXTRA().find(p=>p.name===n)||null;
const _ALLP=ALLP,_draft=draftPool;
let _avail=null,_availT=0;
function availSet(){const now=Date.now();if(_avail&&now-_availT<800)return _avail;_avail=new Set(_ALLP().map(p=>p.name));_availT=now;return _avail}
const isUn=n=>availSet().has(n);
V27.isUn=isUn;/* read only, for the FIGHTERS tab of the Brawl hub (js/brawlhub.js) */V27.fx={isUn,name:n=>byName(n),known:n=>!!(Q[n]||ACHF[n]),lock:n=>lockTxt(n),stars:n=>stars(n),wins:n=>+(QS.f[n]||0),trial:()=>trialForms()};

/* ================= 3 · quest stats ================= */
const QS=LSg('g49q',{b:{},f:{},used:[],days:[],dec:[],gifts:0,rivW:0});
const qsave=()=>LSs('g49q',QS);
const BS=b=>QS.b[b]=QS.b[b]||{};
(function markDay(){const k=dayKey();if(!QS.days.includes(k)){QS.days.push(k);if(QS.days.length>60)QS.days=QS.days.slice(-60)}if(k.slice(5,7)==='12'&&!QS.dec.includes(k))QS.dec.push(k);qsave()})();
const ext=()=>{let g=0;try{g=+localStorage.getItem('g49giftN')||0}catch(e){}return{
 tw:(()=>{try{return towerBest()}catch(e){return 0}})(),
 rg:(()=>{try{return (rgBest()||{}).won?1:0}catch(e){return 0}})(),
 dg:LSg('g49dungeon',{}),lw:LSg('g49lane',{}),kd:LSg('kdEndings',{}),kd1:LSg('kd1',{}),lt:LSg('g49_lt',{}),
 hx:(()=>{try{return (hxProg().n||0)>=6}catch(e){return false}})(),gifts:Math.max(g,QS.gifts||0),
 daily:(()=>{try{return Object.keys(localStorage).filter(k=>k.startsWith('daily:')).length}catch(e){return 0}})()}};
const v=(B,k)=>+(B[k]||0);
/* quest table: form → [description, (B,X)=>[cur,need], menu id] */
const Q={
 'ซานต้า ภูดิศ':['แขวนของขวัญบนต้นคริสต์มาส 3 ชิ้น · หรือชนะ Brawl 25 ครั้งด้วยภูดิศ',(B,X)=>[Math.max(Math.min(X.gifts,3)/3*25,v(B,'w')),25],'xmas'],
 'กำนัน หฤษฎ์':['ชนะ Lane War 2 ครั้ง',(B,X)=>[+(X.lw.wins||0),2],'lw'],
 'ตัวตลก พชร':['แพ้ Brawl 10 ครั้งด้วยพชร (มุกนี้ขำคนอื่น)',B=>[v(B,'l'),10],'mBrawl'],
 'นักมายากล คุณานนท์':['หลบการโจมตี 30 ครั้งด้วยคุณานนท์',B=>[v(B,'dodge'),30],'mBrawl'],
 'White King ภูมิพัฒน์':['ชนะ Brawl ติดกัน 10 ครั้งด้วยภูมิพัฒน์',B=>[v(B,'best'),10],'mBrawl'],
 'จอมเวทสายฟ้า ปัณณธร':['ไปถึงชั้น 3 ในดันเจี้ยน',(B,X)=>[+(X.dg.best||0),3],'dg'],
 'HR สิรภพ':['ใช้ตัวละครต่างกัน 20 ตัวใน Brawl',()=>[QS.used.length,20],'mBrawl'],
 'Game Master บุญกัญจน์':['จบ Kardia ฉากจบใดก็ได้',(B,X)=>[Object.keys(X.kd).length?1:0,1],'mRPG'],
 'Shaolin อิทธิพัทธ์':['ชนะ Brawl โดยโดนดาเมจไม่เกิน 10% ของ HP',B=>[v(B,'clean'),1],'mBrawl'],
 'ดีว่า พรหมพิริยะ':['ชนะ 5 ครั้งโดยจบด้วย HP มากกว่า 80%',B=>[v(B,'hp80'),5],'mBrawl'],
 'Titan ดุลยวัต':['ทำดาเมจรวม 10,000 ด้วยดุลยวัต',B=>[v(B,'dmg'),10000],'mBrawl'],
 'นักมวย นที':['ชนะ 10 ครั้งโดยไม่ได้ใช้อัลติ',B=>[v(B,'ultless'),10],'mBrawl'],
 'โฟร์แมน ขจรศักดิ์':['ทำดาเมจรวม 3,000 ด้วยขจรศักดิ์',B=>[v(B,'dmg'),3000],'mBrawl'],
 'หน่วยจู่โจมทางน้ำ อิทธิพัทธ์':['ชนะ Brawl ภายใน 60 วินาที',B=>[v(B,'fast'),1],'mBrawl'],
 'ผบ.สนาม วิศเวศ':['ชนะ Brawl แบบทีม 3 ครั้ง',B=>[v(B,'team'),3],'mBrawl'],
 'ซุปตาร์ รุ่งรดิศ':['ดาเมจสูงสุดในแมตช์ (MVP) 5 ครั้ง',B=>[v(B,'mvp'),5],'mBrawl'],
 'ดิ่งพสุธา พีรณัฐ':['ไปถึง Tower ชั้น 10',(B,X)=>[X.tw,10],'mTower'],
 'หมอสมอง ปาลินธน์':['ฟื้นเลือดรวม 2,000 ด้วยปาลินธน์',B=>[v(B,'heal'),2000],'mBrawl'],
 'โดดร่ม ภารุจ':['ชนะหลังเหลือเลือดต่ำกว่า 10%',B=>[v(B,'low'),1],'mBrawl'],
 'อัศวินดาบแดง ภารุจ':['ไปถึง Tower ชั้น 15',(B,X)=>[X.tw,15],'mTower'],
 'คอนเสิร์ต ธีระวิศว์':['ชนะ Brawl ติดกัน 3 ครั้งด้วยธีระวิศว์',B=>[v(B,'best'),3],'mBrawl'],
 'นักเดินป่า ศุภกฤต':['เล่นดันเจี้ยน 5 รอบ',(B,X)=>[+(X.dg.runs||0),5],'dg'],
 'มาราธอน นันทวัชร์':['ลง Brawl 30 แมตช์ด้วยนันทวัชร์',B=>[v(B,'n'),30],'mBrawl'],
 'มือเบส จุฑาภัทร':['ชนะ Brawl 2v2',B=>[v(B,'duo'),1],'mBrawl'],
 'นักแข่ง จุฑาภัทร':['ชนะ Brawl ที่ความเร็ว ×2 ขึ้นไป',B=>[v(B,'x2'),1],'mBrawl'],
 'Pachara Pedro':['ชนะ Brawl ออนไลน์',B=>[v(B,'online'),1],'mNetB'],
 'เชียงใหม่ ศตายุ':['เปิดเกม 7 วันที่ต่างกัน',()=>[QS.days.length,7],null],
 'นักกิน กันตพิชญ์':['เก็บไอเทมในสนาม 50 ชิ้นด้วยกันตพิชญ์',B=>[v(B,'pu'),50],'mBrawl'],
 'ขี้เกียจ กันตพิชญ์':['ชนะโดยยืนนิ่งรวม 20 วินาที',B=>[v(B,'still'),1],'mBrawl'],
 'หัวหน้ากลุ่ม ปณิกต์':['ชนะ Lane War',(B,X)=>[+(X.lw.wins||0),1],'lw'],
 'ผบ.รถถัง บูรพา':['รับดาเมจรวม 5,000 ด้วยบูรพา',B=>[v(B,'taken'),5000],'mBrawl'],
 'ทหารเรือ พร้อม':['ไปถึงชั้น 5 ในดันเจี้ยน',(B,X)=>[+(X.dg.best||0),5],'dg'],
 'คริสต์มาส ภูมิ':['เปิดเกมในเดือนธันวาคม 5 วัน',()=>[QS.dec.length,5],null],
 'เมด ปณิธิ':['ทำโพยรายวัน 5 ครั้ง',(B,X)=>[X.daily,5],null],
 'ผู้กำกับ ปรินทร์':['เล่น Kardia ถึงบทที่ 2',(B,X)=>[Math.min(2,+(X.kd1.ch||0)),2],'mRPG'],
 'อีสาน ณัฐพล':['ชนะ Brawl 10 ครั้งด้วยณัฐพล',B=>[v(B,'w'),10],'mBrawl'],
 'เหรัญญิก อิทธิพัทธ์':['ชนะ Brawl 15 ครั้งด้วยอิทธิพัทธ์',B=>[v(B,'w'),15],'mBrawl'],
 'นักเทรด ทศธรรมรังสี':['ชนะหลังจากเลือดตามหลังคู่แข่ง',B=>[v(B,'behind'),1],'mBrawl'],
 'ศัลยแพทย์ พีรภาพ':['จบ Roguelite 1 รอบ',(B,X)=>[X.rg,1],'mRogue'],
 'หน่วยรบพิเศษ พชร':['ชนะ 5 ครั้งในแมพไฟดับ (หรือใช้รหัส)',B=>[v(B,'dark'),5],'mBrawl'],
 'EOD อิทธิพัทธ์':['รอดจากสกิล/อัลติศัตรู 40 ครั้ง (หรือใช้รหัส)',B=>[v(B,'abHit'),40],'mBrawl'],
 'Alex the XVI':['ชนะติดกัน 3 ครั้งด้วยภูชิสส์กานต์ (หรือใช้รหัส)',B=>[v(B,'best'),3],'mBrawl'],
 'ทะเลทราย ปวีร์':['อยู่รอดใน Brawl แมตช์เดียวนาน 3 นาที (หรือใช้รหัส)',B=>[v(B,'long'),1],'mBrawl']
};
const QK=()=>Object.keys(Q).filter(n=>byName(n));
Q[GRADER]=['ปลดล็อกทุกร่าง + Tower ชั้น 20 + จบ Roguelite + จบ The Last Thread + จบ he.exe',(B,X)=>{const others=QK().filter(n=>n!==GRADER),un=others.filter(isUn).length;const ach=(()=>{try{return [superOn(),farmOn(),agentOn(),docOn(),cxOn()].filter(Boolean).length}catch(e){return 0}})();
 const parts=[un/others.length,ach/5,Math.min(1,X.tw/20),X.rg,(X.lt.endings&&Object.keys(X.lt.endings).length)?1:0,X.hx?1:0];return [Math.floor(parts.reduce((a,b)=>a+b,0)/parts.length*100),100]},null];
Q[TALLY]=['ไปถึงฉากจบ "Pen" ของ Kardia',(B,X)=>[X.kd.pen?1:0,1],'mRPG'];
V27.Q=Q;
function qProg(n){const q=Q[n];if(!q)return null;let r=[0,1];try{r=q[1](BS(base(n)),ext())}catch(e){}return {d:q[0],c:Math.min(r[0],r[1]),m:r[1],ok:r[0]>=r[1],go:q[2]}}
V27.qProg=qProg;
/* achievement-form descriptions */
const ACHF={'อัศวินทมิฬ พชร':'ได้ครบทุกเหรียญตรา','ชาวนา พชร':'ได้เหรียญตราตามจำนวน (ชาวนา)','สายลับ กันตพิชญ์':'ได้เหรียญตรา 30 อัน','จอห์นนี่ เรือ':'รางวัลตัวลับ (การ์ดแพทย์)','บูตัวจริง':'รางวัลตัวลับ (Codex)','The special 21 ภารุจ':'รางวัลตัวลับ (Codex)','LGTV ปาลิน':'รางวัลตัวลับ (Codex)','คู่ใจเกเร ภูมิพัฒน์':'รหัสลับ BLACKESTKNIGHT'};
const lockTxt=n=>{const p=qProg(n);if(p)return p;return {d:ACHF[n]||'รางวัลพิเศษ',c:0,m:1,ok:false,go:null}};

/* unlock + reveal queue */
const RVQ=[];let rvOn=0;
function unlockForm(n,quiet){try{const u=secRaw();if(!u.includes(n)){secSave(u.concat([n]),1);const s=achGet('secNat',[]);if(!s.includes(n)){s.push(n);achSet('secNat',s)}}}catch(e){console.warn(e)}_avail=null;if(!quiet){RVQ.push(n);rvNext()}}
function qCheck(quiet){let any=0;for(const n of Object.keys(Q)){if(!byName(n)||isUn(n))continue;const p=qProg(n);if(p&&p.ok){unlockForm(n,quiet);any=1}}if(any)try{achCheck(1)}catch(e){}return any}
V27.qCheck=qCheck;

/* ================= 4 · secret page = uniques only; forms join their classmate ================= */
/* new forms come from quests, not from the achievement-count drip */
try{const _so=secOrder;secOrder=function(){return _so.apply(this,arguments).filter(n=>!Q[n])}}catch(e){}
const _inCat=inCat;
inCat=function(p,c){if(!p)return false;if(c==='ลับ')return !!p.uniq;if(p.uniq)return false;const b=FAM_OF[p.name];if(b&&b!==p.name)return false;return _inCat(p,c)};
/* character card screen: classmates show their forms as tabs above the card (like the old secret tab) */
Object.keys(FAMS).forEach(b=>{if(!FAM_OF[b])FAM_OF[b]=b});
famOpen=function(){return new Set(ALLP().map(p=>p.name))};
try{const _fh=famHint;famHint=function(p){try{if(p){const L=lockTxt(p.name);if(L)return (Q[p.name]?'📜 เควสต์: ':'🏅 ')+L.d+(L.m>1?` · ${L.m>=100?Math.floor(L.c)+'%':Math.floor(L.c).toLocaleString()+'/'+L.m.toLocaleString()}`:'')}}catch(e){}return _fh.apply(this,arguments)}}catch(e){}
const _tc=tabCounts;tabCounts=function(){const r=_tc.apply(this,arguments);try{const b=tabs.find(x=>x.dataset.c==='ลับ');if(b)b.querySelector('small').textContent='('+ALLP().filter(p=>p.uniq).length+' คน)'}catch(e){}return r};
/* daily free form + advent trial */
function trialForms(){const L=QK().filter(n=>n!==GRADER&&n!==TALLY&&!isUn(n));const out=[];if(L.length){const d=Math.floor((Date.now()+7*36e5)/864e5);out.push(L[d%L.length])}
 const A=advTrial();if(A&&!isUn(A)&&!out.includes(A))out.push(A);return out}
V27.trial=trialForms;
function order(list){const pos={};list.forEach((p,i)=>{pos[p.name]=i});const key=p=>{const b=FAM_OF[p.name];return b&&pos[b]!=null?pos[b]+.5:pos[p.name]};return list.slice().sort((a,b)=>key(a)-key(b))}
ALLP=function(){const L=_ALLP.apply(this,arguments);try{trialForms().forEach(n=>{const p=byName(n);if(p&&!L.includes(p)){p.trial=1;L.push(p)}});return order(L)}catch(e){return L}};
draftPool=function(){const L=_draft.apply(this,arguments);try{trialForms().forEach(n=>{const p=byName(n);if(p&&!L.includes(p)){p.trial=1;L.push(p)}})}catch(e){}return L};

/* ================= 5 · pick tiles: ⇄ cycle incl. locked forms, last pick remembered ================= */
const REM=LSg('g49form',{}),CYC={};
const idx=t=>{const m=/(\d+)$/.exec(t.dataset.v||t.dataset.i||'');return m?+m[1]:-1};
const stars=n=>{const w=+(QS.f[n]||0);return w>=75?3:w>=30?2:w>=10?1:0};
V27.stars=stars;
function restack(root){if(!root||!root.querySelectorAll)return;const flat=(PK.q||'').trim()||PK.role!=='all';
 root.querySelectorAll('.sim-pick,.dr-grid').forEach(g=>{
  const Tl=[...g.querySelectorAll('[data-pn]')];g.querySelectorAll('.fam-c,.v27lk,.v27st,.v27tr').forEach(b=>b.remove());Tl.forEach(t=>{t.classList.remove('fam-h','v27-locked')});
  Tl.forEach(t=>{const p=RGP[idx(t)];if(!p)return;if(p.trial&&!isUn(p.name))t.insertAdjacentHTML('beforeend','<span class="v27tr">🌟 ทดลองวันนี้</span>');const s=stars(p.name);if(s)t.insertAdjacentHTML('beforeend',`<span class="v27st">${'⭐'.repeat(s)}</span>`)});
  if(flat)return;
  const G={};Tl.forEach(t=>{const p=RGP[idx(t)];if(!p||p.uniq)return;const b=base(p.name);(G[b]=G[b]||[]).push(t)});
  const lockedOK=!g.closest('[data-nolk]');
  for(const b in G){const M=G[b].sort((x,y)=>(+x.style.order||0)-(+y.style.order||0));
   const have=new Set(M.map(t=>RGP[idx(t)].name));const LK=lockedOK?(FAMS[b]||[]).filter(n=>!have.has(n)&&byName(n)):[];
   const C=M.map(t=>({t})).concat(LK.map(n=>({lk:n})));if(C.length<2)continue;
   let v=M.findIndex(t=>t.classList.contains('on'));
   if(v<0){if(CYC[b]!=null)v=Math.min(CYC[b],C.length-1);else{const r=C.findIndex(c=>c.t&&RGP[idx(c.t)].name===REM[b]);v=r>=0?r:0}}
   const show=C[v].t||M[0];M.forEach(t=>{if(t!==show)t.classList.add('fam-h')});show.style.order=M[0].style.order;
   if(C[v].lk){const n=C[v].lk,p=byName(n),L=lockTxt(n);show.classList.add('v27-locked');show.dataset.lk27=n;
    show.insertAdjacentHTML('beforeend',`<span class="v27lk"><img src="${E(thumbSrc(p))}" alt=""><b>🔒 ${E(secDN(p)||n)}</b><small>${E(L.d)}</small><i><u style="width:${Math.round(L.c/L.m*100)}%"></u></i></span>`)}else{delete show.dataset.lk27}
   const c=document.createElement('span');c.className='fam-c';c.textContent='⇄ '+(v+1)+'/'+C.length;c.setAttribute('role','button');c.setAttribute('aria-label','สลับร่าง');
   c.onclick=e=>{e.stopPropagation();e.preventDefault();CYC[b]=(v+1)%C.length;restack(root)};show.appendChild(c)}
 })}
const _pk=pkApply;pkApply=function(root){const r=_pk.apply(this,arguments);try{restack(root)}catch(e){console.warn('v27 stack',e)}return r};
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-pn]');if(!t)return;
 if(t.classList.contains('v27-locked')&&!e.target.closest('.fam-c')){e.stopPropagation();e.preventDefault();qbOpen(t.dataset.lk27);return}
 const p=RGP[idx(t)];if(p&&FAM_OF[p.name]!==undefined||p&&FAMS[p.name]){const b=base(p.name);REM[b]=p.name;delete CYC[b];LSs('g49form',REM)}},true);

/* ================= 6 · Brawl hooks: stats, kits, pairs, AI, big map ================= */
const SIGX={};
const _dmg=brDmg;
brDmg=function(src,tgt,amt,kind,o){
 try{if(BR&&src&&tgt&&src!==tgt&&src.s!==tgt.s&&amt>0){
  const sn=src.p.name,tn=tgt.p.name;src.q=src.q||{};tgt.q=tgt.q||{};tgt.q.last=src;
  if(tgt.st&&tgt.st.inv>0){tgt.q.dodge=(tgt.q.dodge||0)+1}
  if(kind==='ab'||kind==='ult')tgt.q.abHit=(tgt.q.abHit||0)+1;
  if(tgt.v27F>T())amt*=1.5;
  if(tgt.v27cnt>T())amt*=1.2;
  if(SIGX[sn]&&SIGX[sn].out&&kind!=='dot'&&kind!=='self')amt=SIGX[sn].out(src,tgt,amt,kind);
  if(SIGX[tn]&&SIGX[tn].in&&kind!=='self'){const a2=SIGX[tn].in(tgt,src,amt,kind);if(a2===0){tgt.q.dodge=(tgt.q.dodge||0)+1;return}amt=a2}
  pals(tgt).forEach(h=>{if(h.p.name==='HR สิรภพ')amt*=.9});
  /* pair interactions */
  const bs=base(sn),bt=base(tn);
  if(src.v27riv===tgt)amt*=1.1;
  if(sn==='Shaolin อิทธิพัทธ์'&&src.v27combo&&src.v27combo.t===tgt&&T()-src.v27combo.at<1)amt*=1.3;
  if(sn==='นักมวย นที'){const sh=BR.f.find(h=>h.s===src.s&&h.p.name==='Shaolin อิทธิพัทธ์'&&live(h));if(sh)sh.v27combo={t:tgt,at:T()}}
  if(sn==='จอมเวทสายฟ้า ปัณณธร'&&tgt.st&&tgt.st.frz>0&&BR.f.some(h=>h.s===src.s&&h.p.name==='White King ภูมิพัฒน์'&&live(h))){amt*=1.4;pop(tgt,'💎 แตก!','#bae6fd',13)}
  if(tn==='Shaolin อิทธิพัทธ์'&&bs==='ปัณณธร ยุคันตพรพงษ์'&&Math.random()<.5){pop(tgt,'🙏 ปัดสายฟ้า','#fde68a',13);_dmg.call(this,tgt,src,amt*.8,'refl',{raw:1});return}
  /* Grader re-evaluation */
  if(tn===GRADER&&!tgt.v27rev&&amt>=tgt.hp){tgt.v27rev=1;tgt.hp=Math.round(tgt.mx*.4);tgt.st.inv=Math.max(tgt.st.inv||0,1.2);pop(tgt,'📝 re-evaluating…','#fca5a5',16);return}
 }}catch(e){console.warn('v27 dmg',e)}
 return _dmg.apply(this,[src,tgt,amt,kind,o])};
const _eff=brEff;
brEff=function(f,e,m){const r=_eff.apply(this,arguments);try{if(BR&&f&&f.k){const n=f.p.name;f.q=f.q||{};if(e===f.k.ul.e){f.q.ult=(f.q.ult||0)+1;if(Math.random()<.6)say(f,2);SIGX[n]&&SIGX[n].ult&&SIGX[n].ult(f)}if(e===f.k.ab.e){SIGX[n]&&SIGX[n].ab&&SIGX[n].ab(f)}}}catch(er){console.warn('v27 eff',er)}return r};
const _heal=brHeal;brHeal=function(f,n){if(BR&&BR.big)n*=.75;return _heal.call(this,f,n)};
const _foe=brFoe;brFoe=function(f){const g=_foe.apply(this,arguments);try{const r=f.v27riv;if(r&&live(r)&&g&&r!==g&&D(f,r)<D(f,g)*2.2)return r}catch(e){}return g};
/* per-form signatures */
const hitN=(f)=>{f.q=f.q||{};f.q.hn=(f.q.hn||0)+1;return f.q.hn};
SIGX['ซานต้า ภูดิศ']={ab:f=>{const a=pals(f).concat([f]).sort((p,q)=>p.hp/p.mx-q.hp/q.mx)[0];for(let i=0;i<2;i++)BR.pu.push({x:Math.max(30,Math.min(BR_W-30,a.x+(Math.random()-.5)*90)),y:Math.max(30,Math.min(BR_W-30,a.y+(Math.random()-.5)*90)),k:'food'});pop(a,'🎁 ของขวัญ!','#86efac')}};
SIGX['กำนัน หฤษฎ์']={out:(f,t,a)=>t.st&&(t.st.conf||t.st.slow||t.st.sl3)?a*1.25:a};
SIGX['ตัวตลก พชร']={out:(f,t,a)=>{if(Math.random()<.15&&t.st){t.st.conf=Math.max(t.st.conf||0,1);pop(t,'🤡','#fde047',18)}return a}};
SIGX['นักมายากล คุณานนท์']={in:(f,s,a)=>{if(Math.random()<.2){pop(f,'🎩 หลบ!','#f0abfc');return 0}return a}};
SIGX['White King ภูมิพัฒน์']={in:(f,s,a)=>a*.85,out:(f,t,a)=>{if(Math.random()<.1&&t.st&&!t.st.inv){t.st.frz=Math.max(t.st.frz||0,.4);pop(t,'❄️','#e0f2fe',16)}return a}};
SIGX['จอมเวทสายฟ้า ปัณณธร']={out:(f,t,a,k)=>{if(hitN(f)%4===0){const o=foes(f).filter(e=>e!==t).sort((p,q)=>D(p,t)-D(q,t))[0];if(o){_dmg.call(null,f,o,a*.5,'ps',{raw:1});pop(o,'⚡ ต่อ!','#93c5fd',13)}}return a}};
SIGX['Game Master บุญกัญจน์']={};
SIGX['Shaolin อิทธิพัทธ์']={in:(f,s,a,k)=>{if(k!=='ult'&&Math.random()<.2){pop(f,'🙏 ปัด!','#fde68a');try{_dmg.call(null,f,s,a*.6,'refl',{raw:1})}catch(e){}return 0}return a}};
SIGX['ดีว่า พรหมพิริยะ']={out:(f,t,a)=>f.hp/f.mx>.8?a*1.2:a};
SIGX['นักมวย นที']={out:(f,t,a)=>{if(hitN(f)%3===0&&t.st&&!t.st.inv){t.st.frz=Math.max(t.st.frz||0,.4);pop(t,'🥊 มึน','#fca5a5')}return a}};
SIGX['Titan ดุลยวัต']={ult:f=>{foes(f).forEach(e=>{if(base(e.p.name)==='นที ศรีหิรัญพัลลภ'){f.st.frz=Math.max(f.st.frz||0,1);pop(e,'🥊 สวนกลับ!','#fca5a5',15)}else if(D(f,e)<220&&!e.st.inv){e.st.frz=Math.max(e.st.frz||0,1);}})}};
SIGX[GRADER]={out:(f,t,a)=>a*(BR.big?1.1:1.25),ult:f=>{foes(f).forEach(e=>{if(e.v27F>T()){_dmg.call(null,f,e,80,'ps',{raw:1});pop(e,'🟥 REJECTED','#ef4444',16)}else{e.v27F=T()+4;pop(e,'F','#ef4444',22)}})}};
SIGX[TALLY]={out:(f,t,a)=>{t.v27tl=(t.v27tl||0)+1;if(t.v27tl%5===0){t.v27cnt=T()+5;t.st.slow=Math.max(t.st.slow||0,3);pop(t,'┼┼┼┼ counted','#fcd34d',13)}return a},
 ab:f=>{foes(f).forEach(e=>{if(D(f,e)<170&&!e.st.inv){e.st.frz=Math.max(e.st.frz||0,1);pop(e,'🖋️','#fcd34d')}})},
 ult:f=>{const e=foes(f).sort((p,q)=>(q.v27tl||0)-(p.v27tl||0))[0];if(e){e.st.frz=Math.max(e.st.frz||0,4);e.st.inv=Math.max(e.st.inv||0,4);e.v27fade=T()+4;pop(e,'👁️ un-remembered','#e5e7eb',14)}}};
function graderScale(f){if(BR.big)return;let mh=0,md=0,ms=1;for(const n in BR_K){if(n===GRADER)continue;const k=BR_K[n];if(k&&k.wp&&+k.wp.d)md=Math.max(md,+k.wp.d);if(k&&+k.sp)ms=Math.max(ms,+k.sp)}
 for(const n in BR_HP)if(n!==GRADER)mh=Math.max(mh,+BR_HP[n]||0);try{RGP.forEach(p=>{if(p.name!==GRADER&&!p.npc)mh=Math.max(mh,brHP0(p))})}catch(e){}
 const cm=f.mx/(BR_HP[GRADER]||1500);f.mx=Math.round(Math.max(f.mx,mh*1.15*cm));f.hp=f.mx;f.sp=Math.min(1.7,Math.max(f.sp||1,ms*1.15));f.w=Object.assign({},f.w,{d:Math.round(Math.max(f.w.d,md*1.15))})}
/* step */
const _step=brStep;
brStep=function(dt){const B=BR;const pu0=B&&B.pu?B.pu.slice():null;const r=_step.apply(this,arguments);
 try{if(!B||B!==BR||B.sim)return r;
  if(!B.v27i){B.v27i=1;v27init(B)}
  B.f.forEach(f=>{if(!f.p)return;f.q=f.q||{};if(f.hp>0){const rt=f.hp/f.mx;f.q.min=Math.min(f.q.min==null?1:f.q.min,rt);
   const mv=f.q.lx==null?9:Math.hypot(f.x-f.q.lx,f.y-f.q.ly);f.q.lx=f.x;f.q.ly=f.y;if(mv<.15)f.q.still=(f.q.still||0)+dt;
   const fo=B.f.filter(e=>e.s!==f.s&&e.hp>0);if(fo.length&&fo.every(e=>e.hp/e.mx>rt+.3))f.q.behind=1}
   if(f.hp>0){if(f.hp/f.mx<.2&&!f.q.lowSaid&&!f.bench){f.q.lowSaid=1;say(f,1)}f.q.alive=1}else if(f.q.alive){f.q.alive=0;const k=f.q.last;if(k&&k.hp>0)say(k,0,1)}
   const n=f.p.name;
   if(n===GRADER&&live(f)){f.q.gT=(f.q.gT||0)-dt;if(f.q.gT<=0){f.q.gT=3;const e=brFoe(f);if(e&&live(e)){const g=['A','B','C','D','F','F'][Math.floor(Math.random()*6)];
     if(g==='F'){if(base(e.p.name)==='บุญกัญจน์ อร่ามรุ่งโรจน์'&&Math.random()<.35){pop(e,'🎲 NAT 20 · overruled → A','#fde68a',13);e.bDmg=(e.bDmg||1)*1.05}else{e.v27F=T()+4;e.abT=Math.max(e.abT||0,3);pop(e,'F','#ef4444',22)}}else pop(e,g,'#e5e7eb',16)}}}
   if(n==='Titan ดุลยวัต'&&live(f)){f.r=Math.max(f.r,36);if(f.st.frz>0&&!f.q.imm){f.q.imm=1;f.st.frz=0;pop(f,'🧱 ไม่สะเทือน','#fdba74')}}
   if(f.v27syn&&live(f)&&live(f.v27syn)){const p=f.v27syn,d=D(f,p);if(d>240){const ax=(p.x-f.x)/d,ay=(p.y-f.y)/d;f.vx=f.vx*.97+ax*.03;f.vy=f.vy*.97+ay*.03;const L=Math.hypot(f.vx,f.vy)||1;f.vx/=L;f.vy/=L}}
  });
  if(pu0&&B.pu&&B.pu.length<pu0.length){pu0.filter(u=>!B.pu.includes(u)).forEach(u=>{let b=null,bd=1e9;B.f.forEach(f=>{if(f.hp>0){const d=Math.hypot(f.x-u.x,f.y-u.y);if(d<bd){bd=d;b=f}}});if(b&&bd<90){b.q=b.q||{};b.q.pu=(b.q.pu||0)+1}})}
  if(B.big){['fx','pj','booms','rings'].forEach(k=>{const a=B[k];if(Array.isArray(a)&&a.length>(B.lite?90:160))a.splice(0,a.length-(B.lite?90:160))})}
 }catch(e){console.warn('v27 step',e)}return r};
function v27init(B){
 B.f.forEach(f=>{f.q=f.q||{};if(f.p.name===GRADER)graderScale(f);
  if(f.p.name==='Game Master บุญกัญจน์'&&!B.v27roll){B.v27roll=1;const d=1+Math.floor(Math.random()*20);const mul=d===20?1.25:d===1?.95:1+d/200;B.f.filter(h=>h.s===f.s).forEach(h=>h.bDmg=(h.bDmg||1)*mul);try{brBan(`🎲 d20 = ${d}${d===20?' · NAT 20!':d===1?' · nat 1…':''}`,'#fde68a')}catch(e){}}
  if(B.big){f.mx=Math.round(f.mx*1.3);f.hp=f.mx;if(f.bench){f.bench=false}}});
 if(B.big){[0,1].forEach(s=>{const L=B.f.filter(f=>f.s===s);L.forEach((f,k)=>{f.x=BR_W*(s?.78:.22);f.y=BR_W*(.3+.4*(L.length>1?k/(L.length-1):.5))})});try{B.f.forEach(f=>f.abT=Math.min(f.abT||0,2))}catch(e){}}
 B.f.forEach(f=>{const b=base(f.p.name);const rv=RIV27[b];if(rv){const o=B.f.find(e=>e.s!==f.s&&base(e.p.name)===rv);if(o)f.v27riv=o}const sy=SYN27[b];if(sy){const o=B.f.find(e=>e.s===f.s&&e!==f&&base(e.p.name)===sy);if(o)f.v27syn=o}});
}
/* results */
const _end=brEnd;
brEnd=function(w){const B=BR,was=B&&B.over;const r=_end.apply(this,arguments);
 try{if(!B||was||B.sim||B.replay||!B.f)return r;const dbl=advBoost()?2:1;
  const mvp=B.f.slice().sort((a,b)=>(b.dealt||0)-(a.dealt||0))[0];
  B.f.forEach(f=>{if(!f.p||f.p.npc)return;const n=f.p.name,b=base(n),S=BS(b),q=f.q||{};const won=w===f.s;
   const add=(k,x)=>{S[k]=(S[k]||0)+(x==null?1:x)*dbl};
   S.n=(S.n||0)+1;add('dmg',Math.round(f.dealt||0));add('heal',Math.round(f.healed||0));add('taken',Math.round(f.taken||0));add('dodge',q.dodge||0);add('pu',q.pu||0);if(f.hp>0)add('abHit',q.abHit||0);
   if(B.time>=180&&f.hp>0)add('long');
   if(!QS.used.includes(n))QS.used.push(n);
   if(won){add('w');S.str=(S.str||0)+1;S.best=Math.max(S.best||0,S.str);QS.f[n]=(QS.f[n]||0)+1;
    if((q.min??1)<.1)add('low');if(!q.ult)add('ultless');if((f.taken||0)<=f.mx*.1)add('clean');if(B.time<60)add('fast');if(f.hp/f.mx>.8)add('hp80');
    if(B.opt&&B.opt.net)add('online');if(B.n===2)add('duo');if(B.n>1)add('team');if(B.map==='dark')add('dark');if(BR_SPEED>=2)add('x2');if(q.behind)add('behind');if((q.still||0)>=20)add('still');
    if(f.v27riv&&f.v27riv.hp<=0)QS.rivW=(QS.rivW||0)+1;
    const st=stars(n),pv=(QS.f[n]-1)>=75?3:(QS.f[n]-1)>=30?2:(QS.f[n]-1)>=10?1:0;if(st>pv)setTimeout(()=>{try{uiToast(`${'⭐'.repeat(st)} Mastery · ${secDN(f.p)||n}${st===3?' · กรอบทอง':''}`)}catch(e){}},1800)}
   else if(w===0||w===1){S.str=0;add('l')}
   if(f===mvp&&won)add('mvp')});
  try{const W=B.f.filter(f=>f.s===w&&f.p).sort((x,y)=>(y.dealt||0)-(x.dealt||0))[0];const wl=W&&winLine(W);if(wl){brFeed(`🏆 ${N1(secDN(W.p)||W.p.name)}: “${wl}”`);bubble(W,wl,'win')}const Lz=B.f.filter(f=>f.s!==w&&f.p&&(w===0||w===1)).sort((x,y)=>(y.dealt||0)-(x.dealt||0))[0];const ll=Lz&&mLine(Lz,3);if(ll)setTimeout(()=>{try{brFeed(`💀 ${N1(secDN(Lz.p)||Lz.p.name)}: “${ll}”`);bubble(Lz,ll,'loss')}catch(e){}},700);}catch(e){}
  qsave();setTimeout(()=>{qCheck();try{achCheck()}catch(e){}},2400)}catch(e){console.warn('v27 end',e)}return r};

/* ================= 7 · rivals & synergies for all 58 ================= */
const RV=[
 ['รัญชน์ เทวาขลาอังกูร','บุญกัญจน์ อร่ามรุ่งโรจน์',{n:'ตัดเกรดกลางกระดาน',ic:'📝',e:{dmgUp:[1.5,4],confuse:1}},{n:'ทอยหนีเกรด F',ic:'🎲',e:{coin:[{invuln:1.5},{nuke:40}]}},'Grade: F.','Roll for initiative.'],
 ['ดุลยวัต เสรีวัฒนา','นที ศรีหิรัญพัลลภ',{n:'ทำงานไม่พัก',ic:'💼',e:{dmgUp:[1.4,5],shield:60}},{n:'มุกกลางประชุม',ic:'😂',e:{confuse:1.5,slow:2}},'งานยังไม่เสร็จ อย่ามาเล่น','เครียดไปไหมพี่ หัวเราะหน่อย'],
 ['ภูมิพัฒน์ จิตการค้า','พรหมพิริยะ อัครเศรษฐโชติ',{n:'แสงเย็น',ic:'❄️',e:{freeze:1,slow:2}},{n:'ปรอทแตก',ic:'😤',e:{dmgUp:[1.6,3],dash:1.5}},'ใจเย็นๆ ก่อนนะ','เย็นอะไร ร้อนจะตายอยู่แล้ว!'],
 ['คุณานนท์ เริงทรง','พชร เพชรโชติ',{n:'เล่นกลหนี',ic:'🎩',e:{tele:1,invuln:1}},{n:'โผล่จากเงา',ic:'🌑',e:{dash:1.5,multiHit:[3,12]}},'ฉันรอดทุกครั้งแหละ','รอดจากเงาไม่ได้หรอก'],
 ['อิทธิพัทธ์ ธีราวัฒนานนท์','ปัณณธร ยุคันตพรพงษ์',{n:'ฝ่ามือจริงจัง',ic:'🤚',e:{multiHit:[3,14]}},{n:'ปิดกล้องร่ายเวท',ic:'🔯',e:{tele:1,shoot:[4,16]}},'ตั้งใจหน่อย','ขอไม่เปิดกล้องนะ'],
 ['ภูดิศ แก้วภักดี','ภูมิ แสงทอง',{n:'ประสานงานด่วน',ic:'📞',e:{dash:2,heal:60}},{n:'งานล้นโต๊ะ',ic:'📄',e:{slow:3,shoot:[5,14]}},'เดี๋ยวผมประสานให้','งานผมยังไม่เสร็จเลย!'],
 ['สิรภพ อัฒพันธ์','ปรินทร์ นวลศิริ',{n:'ทำงานเป็นทีม',ic:'🤝',e:{shield:80,dmgUp:[1.3,4]}},{n:'ย้อนเวลา',ic:'⏳',e:{rewind:3,invuln:1}},'ทีมเราต้องไปด้วยกัน','เดี๋ยวผมย้อนไปแก้ก่อน'],
 ['หฤษฎ์ คงคาหลวง','ปณิกต์ เกียรติยุทธชาติ',{n:'บลัฟ',ic:'🃏',e:{confuse:1.5,nuke:40}},{n:'OT ไม่เลิก',ic:'⏰',e:{dmgUp:[1.4,5]}},'เชื่อผมสิ ผมไม่โกหก','คืนนี้ทำต่ออีกนิด'],
 ['ภารุจ ตั้งเทียนทอง','พีรณัฐ เดชสุทธาชีพ',{n:'ว่ายแซง',ic:'🏊',e:{dash:2.5,invuln:1}},{n:'ทำตัวเป็นแบบอย่าง',ic:'🎖️',e:{shield:90,heal:50}},'ตามน้ำมาให้ทันนะ','ดูเป็นตัวอย่างไว้'],
 ['พีรภาพ เข็มทอง','ชัยวัฒน์ แซ่ตั้ง',{n:'จำทุกเคส',ic:'🧠',e:{copyAb:1,dmgUp:[1.4,3]}},{n:'หัวหน้าทีมผ่าตัด',ic:'🩺',e:{healPct:.15,nuke:40}},'เคสนี้ผมจำได้','ห้องผ่าตัดนี้ใครคุม?'],
 ['ศิวัจน์ วัฒนะศรีพงษ์','สิริกร ปิติเจริญกุล',{n:'แฮ็กผ่านมือถือ',ic:'📱',e:{confuse:1.5,shoot:[3,16]}},{n:'ปิดเครื่องรีสตาร์ท',ic:'💻',e:{freeze:1,nuke:35}},'มือถือผมแรงกว่า','ลอง Ctrl+Alt+Del ดูไหม'],
 ['ปวีร์ วิลาศชัยเจริญ','สรวิชญ์ เอื้อสุกิจวัฒนา',{n:'เป็นกลางทุกฝ่าย',ic:'⚖️',e:{equalize:1,invuln:1}},{n:'อัจฉริยะขี้โมโห',ic:'🔥',e:{dmgUp:[1.8,3],selfDmg:15}},'ผมไม่เลือกข้างนะ','เลือกสักทีได้ไหม!'],
 ['ยศกร ชวรัตนานันท์','ภัทรวิชญ์ คุ้มเปลี่ยน',{n:'เรียกแก๊ง',ic:'👬',e:{summon:[2,6,8]}},{n:'ล็อกประตูห้อง',ic:'🚪',e:{freeze:1,shield:70}},'แก๊งผมมาแล้ว','ห้องนี้ของผม'],
 ['จุฑาภัทร ดวงจินดา','ศศิกานต์ แหวนสัมฤทธิ์',{n:'กระโดดสูง',ic:'🦘',e:{dash:1.2,multiHit:[2,16]}},{n:'ทิ้งดิ่ง',ic:'🪂',e:{tele:1,nuke:40}},'กระโดดได้สูงกว่านี้อีก','ฟ้าเป็นของฉัน'],
 ['กัญจน์ กลินวิทยา','ฐิรกร เณรยอด',{n:'อารมณ์แปรปรวน',ic:'😤',e:{dmgUp:[1.6,3],selfDmg:10}},{n:'สงบสติ',ic:'🕊️',e:{freeze:1,healPct:.08}},'อย่ามายุ่ง วันนี้ไม่มูด','หายใจลึกๆ นะ'],
 ['โชติพัฒน์ ศยามพรรณราย','ปาณัสม์ หอมบุตร',{n:'บัตรพ่อ',ic:'💳',e:{dmgUp:[1.5,4],shoot:[3,20]}},{n:'ขยันกว่า',ic:'📚',e:{shield:70,dmgUp:[1.3,5]}},'เดี๋ยวจ้างคนทำ','ผมทำเองเสร็จแล้ว'],
 ['ณดณ บุญบุตตะ','สมิทธิ์ ปทุมสูติ',{n:'หล่อหยุดโลก',ic:'😎',e:{confuse:1.5,invuln:1}},{n:'แย่งซีน',ic:'💘',e:{dash:2,dmgUp:[1.4,4]}},'กล้องหันมาทางนี้','ซีนนี้ของผม'],
 ['พร้อม สุขกิจบำรุง','ขจรศักดิ์ ดาวเรือง',{n:'แถวตรง!',ic:'🗣️',e:{freeze:1,slow:2}},{n:'ตื่นมาตบ',ic:'🏐',e:{dmgUp:[1.3,4],shoot:[2,30]}},'ตื่น! แถวตรง!','ขออีกห้านาที… แล้วตบ'],
 ['รุ่งรดิศ บุญพงษ์','จิรรัตน์ พิสารวัฒนา',{n:'เคนโปสวน',ic:'🥋',e:{multiHit:[4,12],reflect:1}},{n:'ยิงไกล',ic:'⚽',e:{shoot:[2,36],knock:1}},'เข้ามาใกล้ๆ สิ','ยิงจากตรงนี้ก็ถึง'],
 ['วิศเวศ ตรีวิกรม','ทศธรรมรังสี รัตนเสถียร',{n:'ไอเดียใหม่',ic:'💡',e:{shoot:[5,16],slow:2}},{n:'ไร้ที่ติ',ic:'🗿',e:{reflect:2,shield:80}},'ผมมีไอเดีย!','ไอเดียต้องเพอร์เฟกต์'],
 ['กันตพิชญ์ ศุภนุกูลสมัย','ธีระวิศว์ พันธ์มีเชาว์',{n:'เบสกลบ',ic:'🎸',e:{slow:3,burst:[10,14]}},{n:'ร้องข่ม',ic:'🎤',e:{confuse:1.5,shoot:[4,16]}},'เบสต้องดังกว่า','เสียงร้องต้องนำ'],
 ['บูรพา อาชากุลวาณิช','กิตติธาดา โสมรรค',{n:'ระเบิดโต้',ic:'💣',e:{bomb:[1.2,130,60]}},{n:'ระเบิดตัวเอง',ic:'💥',e:{nuke:55,selfDmg:20}},'ใครระเบิดดังกว่า','ฉันนี่แหละระเบิด'],
 ['ภูชิสส์กานต์ ปานพรม','ปาลินธน์ โชคจินดาชัย',{n:'สวดให้ซวย',ic:'🙏',e:{confuse:1.5,healPct:.08}},{n:'ดวงกลับ',ic:'🎲',e:{coin:[{nuke:50},{selfDmg:20}]}},'ขอให้วันนี้ดวงตก','ดวงผมตกทุกวันอยู่แล้ว'],
 ['ภาสวุฒิ ณ นคร','ภคณจิตต์ ทัศนประเสริฐ',{n:'ยิงจุดโทษ',ic:'⚽',e:{shoot:[2,38],knock:1}},{n:'ปล่อยเบลด',ic:'🌀',e:{multiHit:[4,12],dash:1}},'ประตูอยู่ตรงนั้น','Let it rip!'],
 ['นันทวัชร์ บุญเฮง','ณัฐพล อุทรักษ์',{n:'เถียงไม่หยุด',ic:'🗯️',e:{confuse:1.5,dmgUp:[1.3,3]}},{n:'เหน่อใส่',ic:'🗣️',e:{confuse:1.5,slow:2}},'ผมยังไม่จบประโยค','ฟังสำเนียงข้อยก่อน'],
 ['ศตายุ ไพรจรุงสิทธิ์','ศุภกฤต เนียมน้อม',{n:'พาเที่ยวกับดัก',ic:'🗺️',e:{slow:3,bomb:[1.5,110,45]}},{n:'ใจเย็นในป่า',ic:'🌲',e:{healPct:.12,shield:60}},'ไปเที่ยวกัน ตรงนี้วิวสวย','ป่าเงียบกว่าเยอะ'],
 ['ปณิธิ โกวานิชย์','ทศพล แท่นหยู',{n:'กองทัพหนู',ic:'🐀',e:{summon:[3,4,6]}},{n:'กระต่ายกระโดด',ic:'🐰',e:{dash:2,multiHit:[3,10]}},'หนูของผมหิว','กระต่ายวิ่งเร็วกว่า'],
 ['ธิติพงศ์ เสถียรสัมฤทธิ์','ชัยวุฒิ เกียรติผดุงกุล',{n:'ใส่เฝือก',ic:'🦴',e:{freeze:1,shield:70}},{n:'เต้นสะบัด',ic:'💃',e:{dash:2,confuse:1}},'อยู่นิ่งๆ เดี๋ยวกระดูกเคลื่อน','ห้ามฉันเต้นไม่ได้หรอก'],
 ['อมลิน พิชญังกูร','นายเซมเบ้',{n:'พระราชเสาวนีย์',ic:'👑',e:{shield:90,dmgUp:[1.3,4]}},{n:'อ่านใจ',ic:'🧠',e:{invuln:1,confuse:1.5}},'ราชินีพูดแล้ว','ผมอ่านใจคุณออกนะ']
];
const SY=[
 ['รัญชน์ เทวาขลาอังกูร','สิรภพ อัฒพันธ์','📝','ฝ่ายบุคคลกับผู้ตัดเกรด','ดาเมจ +10% · HP +10%',{dmg:1.1,hp:1.1}],
 ['บุญกัญจน์ อร่ามรุ่งโรจน์','คุณานนท์ เริงทรง','🃏','กลไพ่ + ทอยใหม่','ชาร์จ Ult +25%',{ult:1.25}],
 ['ดุลยวัต เสรีวัฒนา','อิทธิพัทธ์ ธีราวัฒนานนท์','🧱','ยักษ์โยนพระ','HP +15% · โล่ 60',{hp:1.15,sh:60}],
 ['นที ศรีหิรัญพัลลภ','รุ่งรดิศ บุญพงษ์','🥋','คอมโบต่อเนื่อง','ดาเมจ +15%',{dmg:1.15}],
 ['ภูมิพัฒน์ จิตการค้า','ปัณณธร ยุคันตพรพงษ์','💎','น้ำแข็งแตก','ดาเมจ +10% · ศัตรูรับดาเมจ +8%',{dmg:1.1},.08],
 ['พรหมพิริยะ อัครเศรษฐโชติ','ธีระวิศว์ พันธ์มีเชาว์','🎤','Headliner','ดาเมจ +12% · ชาร์จ Ult +15%',{dmg:1.12,ult:1.15}],
 ['ภูดิศ แก้วภักดี','ปณิธิ โกวานิชย์','🎁','ของขวัญล้างพิษ','HP +12% · โล่ 50',{hp:1.12,sh:50}],
 ['พชร เพชรโชติ','หฤษฎ์ คงคาหลวง','🌾','หมู่บ้าน','HP +10% · ดาเมจ +8%',{hp:1.1,dmg:1.08}],
 ['ภูมิ แสงทอง','ปณิกต์ เกียรติยุทธชาติ','⏰','ครันช์','ดาเมจ +15%',{dmg:1.15}],
 ['ปรินทร์ นวลศิริ','ณดณ บุญบุตตะ','🎬','พระเอกของผู้กำกับ','ชาร์จ Ult +25%',{ult:1.25}],
 ['ภารุจ ตั้งเทียนทอง','พร้อม สุขกิจบำรุง','⚓','ราชนาวี','HP +10% · ดาเมจ +10%',{hp:1.1,dmg:1.1}],
 ['พีรณัฐ เดชสุทธาชีพ','ปาณัสม์ หอมบุตร','🎓','นักเรียนตัวอย่าง','ชาร์จ Ult +20% · โล่ 40',{ult:1.2,sh:40}],
 ['พีรภาพ เข็มทอง','ปาลินธน์ โชคจินดาชัย','🩺','ทีมแพทย์','HP +15%',{hp:1.15}],
 ['ชัยวัฒน์ แซ่ตั้ง','ธิติพงศ์ เสถียรสัมฤทธิ์','🦴','ออร์โธ','HP +12% · โล่ 50',{hp:1.12,sh:50}],
 ['ศิวัจน์ วัฒนะศรีพงษ์','ศตายุ ไพรจรุงสิทธิ์','📍','GPS','ศัตรูรับดาเมจ +10%',{},.1],
 ['สิริกร ปิติเจริญกุล','ทศธรรมรังสี รัตนเสถียร','📈','อัลกอเทรด','ดาเมจ +12%',{dmg:1.12}],
 ['ปวีร์ วิลาศชัยเจริญ','ฐิรกร เณรยอด','🕊️','หยุดยิง','HP +12% · โล่ 60',{hp:1.12,sh:60}],
 ['สรวิชญ์ เอื้อสุกิจวัฒนา','วิศเวศ ตรีวิกรม','💡','ระดมสมอง','ชาร์จ Ult +20% · ดาเมจ +8%',{ult:1.2,dmg:1.08}],
 ['ยศกร ชวรัตนานันท์','ภาสวุฒิ ณ นคร','👬','สควอด','ดาเมจ +10% · HP +8%',{dmg:1.1,hp:1.08}],
 ['ภัทรวิชญ์ คุ้มเปลี่ยน','ขจรศักดิ์ ดาวเรือง','🛏️','รูมเมทคุ้มกัน','HP +15%',{hp:1.15}],
 ['จุฑาภัทร ดวงจินดา','ภคณจิตต์ ทัศนประเสริฐ','🏎️','สปีดรัน','ดาเมจ +12%',{dmg:1.12}],
 ['ศศิกานต์ แหวนสัมฤทธิ์','บูรพา อาชากุลวาณิช','💣','ทิ้งระเบิดจากฟ้า','ดาเมจ +10% · ศัตรูรับดาเมจ +6%',{dmg:1.1},.06],
 ['กัญจน์ กลินวิทยา','ชัยวุฒิ เกียรติผดุงกุล','💃','ไวบ์ดี','ชาร์จ Ult +20%',{ult:1.2}],
 ['โชติพัฒน์ ศยามพรรณราย','กันตพิชญ์ ศุภนุกูลสมัย','🛋️','คู่ขี้เกียจ','HP +15%',{hp:1.15}],
 ['สมิทธิ์ ปทุมสูติ','อมลิน พิชญังกูร','💘','ราชินีกับคนแอบชอบ','โล่ 70 · ดาเมจ +8%',{sh:70,dmg:1.08}],
 ['จิรรัตน์ พิสารวัฒนา','กิตติธาดา โสมรรค','💥','ยิงจุดระเบิด','ดาเมจ +15%',{dmg:1.15}],
 ['ภูชิสส์กานต์ ปานพรม','ศุภกฤต เนียมน้อม','🧘','เซน','HP +12% · โล่ 40',{hp:1.12,sh:40}],
 ['นันทวัชร์ บุญเฮง','ทศพล แท่นหยู','🐇','มาราธอนกระต่าย','ดาเมจ +10% · HP +8%',{dmg:1.1,hp:1.08}],
 ['ณัฐพล อุทรักษ์','นายเซมเบ้','🛋️','ห้องบำบัด','ชาร์จ Ult +15% · โล่ 50',{ult:1.15,sh:50}]
];
const RIV27={},SYN27={},RLINE={};
RV.forEach(r=>{RIV27[r[0]]=r[1];RIV27[r[1]]=r[0];RLINE[r[0]+'|'+r[1]]=[r[4],r[5]];if(!BR_RIV.some(x=>(x[0]===r[0]&&x[1]===r[1])||(x[0]===r[1]&&x[1]===r[0])))BR_RIV.push([r[0],r[1],r[2],r[3],undefined,'v27'])});
SY.forEach(s=>{SYN27[s[0]]=s[1];SYN27[s[1]]=s[0];if(!BR_TEAM.some(T=>T.mem.includes(s[0])&&T.mem.includes(s[1])))BR_TEAM.push({mem:[s[0],s[1]],ic:s[2],n:s[3],d:s[4],all:s[5],vul:s[6]||0,v27:1})});
V27.RIV=RIV27;V27.SYN=SYN27;
/* Public registration hook for dynamically generated Beta dossiers and relationships. */
V27.addBetaRelations=function(data){
 const seenS=new Set(),seenR=new Set();
 (data&&data.syn||[]).forEach(x=>{
  if(!x||!x.a||!x.b||x.a===x.b)return;
  const key=[x.a,x.b].sort().join('|');
  if(seenS.has(key))return;seenS.add(key);
  SYN27[x.a]=x.b;SYN27[x.b]=x.a;
  if(!BR_TEAM.some(T=>T.mem.includes(x.a)&&T.mem.includes(x.b)))
   BR_TEAM.push({mem:[x.a,x.b],ic:'🤝',n:'คู่หู Beta',d:'คู่ร่วมทีมในช่วงประเมินผลของ '+x.group,all:{dmg:1.05,hp:1.03},vul:0,v27:1,beta:1});
 });
 (data&&data.riv||[]).forEach(x=>{
  if(!x||!x.a||!x.b||x.a===x.b)return;
  const key=[x.a,x.b].sort().join('|');
  if(seenR.has(key))return;seenR.add(key);
  RIV27[x.a]=x.b;RIV27[x.b]=x.a;
  RLINE[x.a+'|'+x.b]=['คู่แข่ง Beta · '+x.group,{dmg:1.04}];RLINE[x.b+'|'+x.a]=['คู่แข่ง Beta · '+x.group,{dmg:1.04}];
  if(!BR_RIV.some(r=>(r[0]===x.a&&r[1]===x.b)||(r[0]===x.b&&r[1]===x.a)))
   BR_RIV.push([x.a,x.b,'⚡','คู่แข่งร่วมรุ่น Beta · '+x.group,undefined,'beta']);
 });
 V27.RIV=RIV27;V27.SYN=SYN27;
};
/* forms inherit their classmate's rivals & synergies */
const _riv=brRival;brRival=function(){const r=_riv.apply(this,arguments);try{let add=0;for(const x of BR_RIV){if(BR.rivs.some(v=>v.r===x))continue;const a=BR.f.find(f=>base(f.p.name)===x[0]),b=a&&BR.f.find(f=>base(f.p.name)===x[1]&&f.s!==a.s);if(a&&b&&!(a.p.name===x[0]&&b.p.name===x[1])){BR.rivs.push({A:a,B:b,r:x,shown:0});add=1}}if(add)brRivChk()}catch(e){}return r};
const _sl=brSynList;brSynList=function(ps){const o=_sl.apply(this,arguments);try{for(const T of BR_TEAM){if(o.some(y=>y.T===T||(y.T&&y.T.src===T)))continue;const m=T.mem.map(n=>ps.find(p=>base(p.name)===n));if(m.every(Boolean)&&m.some((p,i)=>p.name!==T.mem[i])){const per={};if(T.per)T.mem.forEach((n,i)=>{if(T.per[n])per[m[i].name]=T.per[n]});const T2=Object.assign({},T,{mem:m.map(p=>p.name),per,src:T});o.push({k:'team',lv:1,T:T2,mem:T2.mem,ic:T.ic,n:T.n,d:T.d})}}}catch(e){}return o};

/* ================= 8 · versus screen ================= */
const GEN={front:['ยืนตรงนี้แหละ ผ่านไปไม่ได้','รับได้ทุกดอก'],assn:['เร็วกว่าที่คิดนะ','หันหลังเมื่อไหร่ จบ'],mark:['เล็งไว้แล้ว','อยู่นิ่งๆ นะ'],blast:['บึ้มเดียวจบ','ถอยไปหน่อย'],ctrl:['เล่นตามเกมฉันนะ','งงหรือยัง?'],sup:['ทีมฉันไม่ล้มง่ายๆ','เดี๋ยวดูแลเอง'],summ:['ฉันไม่ได้มาคนเดียว','เรียกเพื่อนก่อน'],trap:['ระวังเท้านะ','เหยียบแล้วแหละ']};
function lineFor(f,i){const n=f.p.name;const nf=NF.find(x=>x.n===n);if(nf)return nf.line;let c='front';try{c=brClassOf(f.p)}catch(e){}const L=GEN[c]||GEN.front;return L[i%L.length]}
function vsShow(run,o){if(!run||run.sim||run.replay||(o&&o.surv))return;if(LSg('g49vsOff',0))return;
 const A=run.f.filter(f=>f.s===0),B=run.f.filter(f=>f.s===1);if(!A.length||!B.length)return;
 let lines=[];const a=A[0],b=B[0];const ab=base(a.p.name),bb=base(b.p.name);const k1=RLINE[ab+'|'+bb],k2=RLINE[bb+'|'+ab];
 if(k1)lines=[[a,k1[0]],[b,k1[1]]];else if(k2)lines=[[a,k2[1]],[b,k2[0]]];else lines=[[a,lineFor2(a,0)],[b,lineFor2(b,1)]];
 for(const S of [A,B]){let done=0;for(const x of S){for(const y of S){if(x===y||done)continue;const L=SYL[base(x.p.name)+'|'+base(y.p.name)];if(L){lines.push([x,L[0]],[y,L[1]]);done=1}}}if(done)break}
 const g=run.f.find(f=>f.p.name===GRADER);if(g)lines.push([g,'Evaluating. Grade: F.']);else{const t=run.f.find(f=>f.p.name===TALLY);if(t)lines.push([t,'I count them.'])}
 const hold=!(o&&o.net);if(hold)run.hold=1;
 const ov=document.createElement('div');ov.className='v27vs';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Versus');
 const side=(L,s)=>`<div class="vs-side s${s}">${L.slice(0,3).map((f,i)=>`<div class="vs-p" style="--i:${i}"><img src="${E(f.p.img)}" alt=""><span><b>${E(secDN(f.p)||f.p.name)}</b><small>${E((BR_K[f.p.name]||{}).t||'')}</small>${window.BRX?BRX.vsInfo(f):''}</span></div>`).join('')}</div>`;
 ov.innerHTML=`${side(A,0)}<div class="vs-mid"><b>VS</b>${window.BRX?BRX.vsMid(run):''}</div>${side(B,1)}<div class="vs-talk"></div><small class="vs-skip">แตะเพื่อข้าม</small>`;
 document.body.appendChild(ov);const talk=ov.querySelector('.vs-talk');let i=0,done=0;
 const fin=()=>{if(done)return;done=1;ov.classList.add('out');setTimeout(()=>ov.remove(),260);run.hold=0};
 const nx=()=>{if(done)return;if(i>=lines.length){setTimeout(fin,700);return}const [f,t]=lines[i++];const el=document.createElement('p');el.className='vs-b s'+f.s;el.innerHTML=`<b>${E(N1(secDN(f.p)||f.p.name))}</b> ${E(t)}`;talk.appendChild(el);setTimeout(nx,1050)};
 ov.onclick=fin;setTimeout(nx,550);setTimeout(fin,1400+lines.length*1100)}
/* ---------- v2.7.1 · unique versus lines for everyone (opener · win line) ---------- */
const LN={
'ภารุจ ตั้งเทียนทอง':['ตามน้ำมาให้ทันนะ','ว่ายเข้าเส้นชัยก่อนเสมอ 🏊'],
'ศิวัจน์ วัฒนะศรีพงษ์':['เดี๋ยวขอเช็กโทรศัพท์แป๊บ 📱','แคปจอไว้แล้ว เอาไปลงกลุ่ม'],
'สิรภพ อัฒพันธ์':['ทีมเวิร์กคือทุกอย่าง','ชนะกันทั้งทีม ไม่ใช่ผมคนเดียว 🤝'],
'คุณานนท์ เริงทรง':['ฉันรอดทุกครั้งแหละ','บอกแล้ว รอดเสมอ'],
'ปวีร์ วิลาศชัยเจริญ':['ผมไม่เลือกข้างนะ','กลางๆ แต่ชนะ ⚖️'],
'ยศกร ชวรัตนานันท์':['ไงโบร มาสู้กันหน่อย','จับมือหน่อยโบร GG 👊'],
'จุฑาภัทร ดวงจินดา':['กระโดดได้สูงกว่านี้อีก','ลอยข้ามหัวไปเลย 🦘'],
'พีรณัฐ เดชสุทธาชีพ':['ดูเป็นตัวอย่างไว้นะ','จดไว้ นี่คือวิธีที่ถูก'],
'พีรภาพ เข็มทอง':['ผมจำท่าคุณได้หมดแล้ว','บอกแล้วว่าจำได้ 🧠'],
'ปณิกต์ เกียรติยุทธชาติ':['คืนนี้ OT อีกแล้ว…','เลิกงานได้ซะที ⏰'],
'พรหมพิริยะ อัครเศรษฐโชติ':['อย่ามาทำให้หงุดหงิดนะ','ปรอทแตกแล้วหยุดไม่อยู่ 😤'],
'กัญจน์ กลินวิทยา':['วันนี้ไม่มูด อย่ายุ่ง','โอเค ตอนนี้มูดดีขึ้นละ'],
'ฐิรกร เณรยอด':['ใจเย็นๆ คุยกันก่อนไหม','สันติภาพกลับมาแล้ว 🕊️'],
'โชติพัฒน์ ศยามพรรณราย':['เดี๋ยวให้คนอื่นทำแทน','ง่ายๆ ไม่ต้องพยายามเลย 💳'],
'ณดณ บุญบุตตะ':['กล้องหันมาทางนี้หน่อย','หล่อแล้วยังชนะอีก 😎'],
'พร้อม สุขกิจบำรุง':['แถวตรง! ตั้งใจฟัง!','พัก! เก่งมาก'],
'ภูมิพัฒน์ จิตการค้า':['ใจเย็นๆ นะ','แสงสว่างนำทางเสมอ ✨'],
'ภูมิ แสงทอง':['งานผมยังไม่เสร็จเลย!','เคลียร์ได้อีกหนึ่งงาน 📄'],
'รุ่งรดิศ บุญพงษ์':['เข้ามาใกล้ๆ สิ','เคนโปไม่เคยโกหก 🥋'],
'วิศเวศ ตรีวิกรม':['ผมมีไอเดีย!','เห็นไหม ไอเดียผมเวิร์ก 💡'],
'อิทธิพัทธ์ ธีราวัฒนานนท์':['ตั้งใจหน่อย นี่ของจริง','จริงจังแล้วก็จบเร็ว'],
'ภูดิศ แก้วภักดี':['เดี๋ยวผมประสานให้','ประสานเรียบร้อย ทุกฝ่ายแฮปปี้ 📞'],
'หฤษฎ์ คงคาหลวง':['เชื่อผมสิ ผมไม่โกหก','…จริงๆ ก็โกหกนิดนึง 🃏'],
'กันตพิชญ์ ศุภนุกูลสมัย':['ฟังเสียงเบสก่อน','เบสลงจังหวะพอดี 🎸'],
'พชร เพชรโชติ':['มองไม่เห็นผมหรอก','เงามาถึงก่อนตัวเสมอ 🌑'],
'บูรพา อาชากุลวาณิช':['ถอยไปหน่อย จะบึ้ม','บึ้มเดียวจบ 💣'],
'ภูชิสส์กานต์ ปานพรม':['ขอพรก่อนนะ 🙏','สาธุ ได้ผลจริง'],
'ปรินทร์ นวลศิริ':['ผมมาจากอนาคต รู้ผลแล้ว','บอกแล้วว่าจบแบบนี้ ⏳'],
'ภาสวุฒิ ณ นคร':['ประตูอยู่ตรงนั้น','โกล! ⚽'],
'สิริกร ปิติเจริญกุล':['ลอง Ctrl+Alt+Del ดูไหม','Process completed 💻'],
'ปาลินธน์ โชคจินดาชัย':['ดวงผมตกทุกวันอยู่แล้ว','เดี๋ยวนะ… วันนี้ดวงขึ้นเฉย 🎲'],
'นันทวัชร์ บุญเฮง':['ผมยังไม่จบประโยค','สรุปผมถูก จบ 🗯️'],
'ศตายุ ไพรจรุงสิทธิ์':['ไปเที่ยวกัน ตรงนี้วิวสวย','ติดกับดักแล้วสิ 🗺️'],
'บุญกัญจน์ อร่ามรุ่งโรจน์':['จั่วไพ่ก่อนนะ','ไพ่ตายใบสุดท้าย 🃏'],
'ปณิธิ โกวานิชย์':['หนูๆ ของผมหิวแล้ว','ราชาหนูไม่เคยแพ้ 🐀'],
'ธีระวิศว์ พันธ์มีเชาว์':['ขอเพลงเปิดก่อน','อังกอร์! 🎤'],
'ปัณณธร ยุคันตพรพงษ์':['ขอไม่เปิดกล้องนะ','…ขอกลับห้องได้ยัง'],
'นที ศรีหิรัญพัลลภ':['เครียดไปไหม หัวเราะหน่อย','มุกนี้จบสวย 😂'],
'ณัฐพล อุทรักษ์':['ฟังสำเนียงข้อยก่อน','แซบอีหลีเด้อ'],
'กิตติธาดา โสมรรค':['ฉันนี่แหละระเบิด','ตูม! 💥'],
'ดุลยวัต เสรีวัฒนา':['งานยังไม่เสร็จ อย่ามาเล่น','เสร็จหนึ่ง ต่ออีกสิบ 💼'],
'ศุภกฤต เนียมน้อม':['ไม่ต้องรีบ ค่อยๆ ไป','ใจเย็นชนะเสมอ 🌲'],
'สมิทธิ์ ปทุมสูติ':['ซีนนี้ของผมนะ','ใครเห็นบ้าง ตอนผมชนะ 💘'],
'ทศธรรมรังสี รัตนเสถียร':['ทุกอย่างต้องเพอร์เฟกต์','ไร้ที่ติ 🗿'],
'ขจรศักดิ์ ดาวเรือง':['ขออีกห้านาที…','ตื่นมาตบทีเดียวจบ 🏐'],
'รัญชน์ เทวาขลาอังกูร':['ยิ้มหน่อย จะถ่ายแล้ว 📸','ล้างฟิล์มเสร็จ ภาพสวย'],
'สรวิชญ์ เอื้อสุกิจวัฒนา':['อย่าทำให้ผมโมโห','อัจฉริยะไม่ต้องอธิบาย 🔥'],
'ธิติพงศ์ เสถียรสัมฤทธิ์':['อยู่นิ่งๆ เดี๋ยวกระดูกเคลื่อน','ใส่เฝือกให้เรียบร้อย 🦴'],
'ภคณจิตต์ ทัศนประเสริฐ':['Let it rip!','เบลดผมยังหมุนอยู่ 🌀'],
'ชัยวัฒน์ แซ่ตั้ง':['ห้องผ่าตัดนี้ผมคุม','เคสนี้ปิดได้ 🩺'],
'อมลิน พิชญังกูร':['ราชินีพูดแล้ว','คุกเข่า 👑'],
'ศศิกานต์ แหวนสัมฤทธิ์':['ฟ้าเป็นของฉัน','ลงจอดสวย 🪂'],
'นายเซมเบ้':['ผมอ่านใจคุณออกนะ','เล่าความรู้สึกตอนนี้ให้ฟังหน่อยสิ 🧠'],
'จิรรัตน์ พิสารวัฒนา':['ยิงจากตรงนี้ก็ถึง','เข้าเต็มๆ ⚽'],
'ภัทรวิชญ์ คุ้มเปลี่ยน':['ห้องนี้ของผม','ปิดไฟ นอนได้ 🛏️'],
'ปาณัสม์ หอมบุตร':['ผมทำการบ้านมาแล้ว','ขยันก็ชนะ 📚'],
'ชัยวุฒิ เกียรติผดุงกุล':['เปิดเพลงหน่อย','เต้นฉลองเลย 💃'],
'ทศพล แท่นหยู':['กระต่ายวิ่งเร็วกว่า','กระโดดดึ๋งๆ 🐰'],
'อัศวินทมิฬ พชร':['ความมืดมาพร้อมกับผม','ดำกว่าดำ ⚫'],
'ชาวนา พชร':['ฤดูเก็บเกี่ยวมาถึงแล้ว','ข้าวเต็มยุ้ง 🌾'],
'สายลับ กันตพิชญ์':['คุณไม่เคยเห็นผม','ภารกิจสำเร็จ 🕶️'],
'จอห์นนี่ เรือ':['ทำได้ทุกอย่าง แต่เก่งสุดคือชนะ','งานไหนก็ได้ ส่งมา 🧰'],
'บูตัวจริง':['บูตัวจริงมาแล้ว','ของแท้ไม่ต้องพิสูจน์'],
'The special 21 ภารุจ':['21 ไม่ใช่เลขธรรมดา','พิเศษจริงๆ 🎖️'],
'LGTV ปาลิน':['เปิดทีวีดูหน่อย 📺','ภาพคมชัดทุกช็อต'],
'#59':['…นับด้วยกันไหม','ครบแล้ว นับใหม่ได้'],
'ปาลิน X ภูมิพัฒน์':['เราสองคนแยกกันไม่ได้','โซ่ยังไม่ขาด ⛓️'],
'โฟร์แมน ขจรศักดิ์':['ไซต์งานนี้ผมคุม','ตรวจรับงานผ่าน 🦺'],
'หน่วยรบพิเศษ พชร':['ไม่มีใครเห็นเราตอนกลางคืน','ภารกิจกลางคืนเสร็จสิ้น 🌙'],
'EOD อิทธิพัทธ์':['อย่าขยับ ตัดสายฟ้าก่อน','กู้ระเบิดเรียบร้อย ✂️'],
'Alex the XVI':['จงโค้งให้ฝ่าบาท','ราชวงศ์ยังยืนยง 👑'],
'ทะเลทราย ปวีร์':['ทรายจะกลบทุกอย่าง','ฝุ่นจางแล้ว ยังยืนอยู่คนเดียว'],
'หน่วยจู่โจมทางน้ำ อิทธิพัทธ์':['เราขึ้นจากน้ำแล้ว','ยึดหัวหาดสำเร็จ 🚤'],
'ผบ.สนาม วิศเวศ':['ทุกหน่วย ฟังคำสั่ง!','เป้าหมายถูกยึด 🎖️'],
'ซุปตาร์ รุ่งรดิศ':['แฟนคลับรออยู่','ขอบคุณที่มาดูนะ ⭐'],
'ดิ่งพสุธา พีรณัฐ':['กระโดดจากหมื่นฟุต','กางร่มพอดีเป๊ะ 🪂'],
'หมอสมอง ปาลินธน์':['ผมรู้ว่าคุณคิดอะไร','ผ่าตัดสมองสำเร็จ 🧠'],
'โดดร่ม ภารุจ':['ปีกพร้อม ร่มพร้อม','ลงจอดตรงเป้า 🪽'],
'คอนเสิร์ต ธีระวิศว์':['สนามนี้เต็มแล้ว!','ขอเสียงหน่อยยย 🏟️'],
'นักเดินป่า ศุภกฤต':['เส้นทางนี้ผมเดินมาแล้ว','ถึงยอดเขา ⛰️'],
'มาราธอน นันทวัชร์':['42 กิโล ยังไม่เหนื่อย','เข้าเส้นชัยไม่หยุด 🏃'],
'มือเบส จุฑาภัทร':['เบสต้องแน่นๆ','กรูฟได้ 🎸'],
'Pachara Pedro':['Hola, soy Pedro','Adiós amigo 💃'],
'เชียงใหม่ ศตายุ':['ม่วนแต้ๆ เจ้า','ขอบคุณเจ้า 🏔️'],
'นักกิน กันตพิชญ์':['ขอกินก่อนสู้นะ','อิ่มแล้วชนะ 🍜'],
'หัวหน้ากลุ่ม ปณิกต์':['ส่งงานกลุ่มพรุ่งนี้นะ','กลุ่มเราได้ A 📋'],
'ขี้เกียจ กันตพิชญ์':['…ต้องลุกด้วยเหรอ','ไม่ต้องขยับก็ชนะ 🛋️'],
'ผบ.รถถัง บูรพา':['ยานเกราะ เดินหน้า!','ทางโล่งแล้ว 🛡️'],
'ทหารเรือ พร้อม':['คลื่นแรงแค่ไหนก็ไม่ถอย','ทอดสมอ ⚓'],
'คริสต์มาส ภูมิ':['เมอร์รี่คริสต์มาส!','ของขวัญคือชัยชนะ 🎄'],
'เมด ปณิธิ':['ยินดีต้อนรับกลับค่ะนายท่าน','ทำความสะอาดเรียบร้อย 🧹'],
'อัศวินดาบแดง ภารุจ':['ดาบเล่มนี้เคยล้มมาแล้ว','ลุกขึ้นได้อีกครั้ง 🗡️'],
'ผู้กำกับ ปรินทร์':['แอ็กชัน!','คัต! เทคเดียวผ่าน 🎬'],
'อีสาน ณัฐพล':['ม่วนซื่นโฮแซว','บ่ต้องย่าน ข้อยชนะแล้ว'],
'เหรัญญิก อิทธิพัทธ์':['ค่าสู้ครั้งนี้ใครจ่าย','งบลงตัว 💰'],
'นักแข่ง จุฑาภัทร':['ไฟเขียวแล้ว!','เข้าเส้นชัยที่หนึ่ง 🏁'],
'นักเทรด ทศธรรมรังสี':['ตลาดกำลังจะแดง','ขายทำกำไร 📈'],
'ศัลยแพทย์ พีรภาพ':['ขอมีด…','เย็บแผลเรียบร้อย 🩺']};
const SYL={};SY.forEach(s=>{SYL[s[0]+'|'+s[1]]=null});
const SYLX={
'รัญชน์ เทวาขลาอังกูร|สิรภพ อัฒพันธ์':['คนนี้ผมรับรองเอง','งั้นผ่านโปรเลย'],
'บุญกัญจน์ อร่ามรุ่งโรจน์|คุณานนท์ เริงทรง':['ไพ่ใบนี้ของนาย','ดูนะ… หายไปแล้ว'],
'ดุลยวัต เสรีวัฒนา|อิทธิพัทธ์ ธีราวัฒนานนท์':['พร้อมโดนโยนไหม','ตั้งใจโยนให้ตรงนะ'],
'นที ศรีหิรัญพัลลภ|รุ่งรดิศ บุญพงษ์':['ผมตบมุก','ผมตบหน้า'],
'ภูมิพัฒน์ จิตการค้า|ปัณณธร ยุคันตพรพงษ์':['ฉันแช่แข็ง','ฉันทุบให้แตก'],
'พรหมพิริยะ อัครเศรษฐโชติ|ธีระวิศว์ พันธ์มีเชาว์':['สปอตไลต์มาแล้ว','ไมค์พร้อม'],
'ภูดิศ แก้วภักดี|ปณิธิ โกวานิชย์':['ของขวัญวางไว้แล้ว','เดี๋ยวเก็บกวาดให้'],
'พชร เพชรโชติ|หฤษฎ์ คงคาหลวง':['หมู่บ้านนี้ปลอดภัย','เพราะผู้ใหญ่บ้านบอกงั้น'],
'ภูมิ แสงทอง|ปณิกต์ เกียรติยุทธชาติ':['งานยังไม่เสร็จ','OT ด้วยกันอีกคืน'],
'ปรินทร์ นวลศิริ|ณดณ บุญบุตตะ':['แสงพร้อม กล้องพร้อม','พระเอกพร้อม'],
'ภารุจ ตั้งเทียนทอง|พร้อม สุขกิจบำรุง':['ลงน้ำ!','รับทราบ ผู้กอง'],
'พีรณัฐ เดชสุทธาชีพ|ปาณัสม์ หอมบุตร':['การบ้านเสร็จยัง','เสร็จตั้งแต่เมื่อวาน'],
'พีรภาพ เข็มทอง|ปาลินธน์ โชคจินดาชัย':['เคสนี้ผมจำได้','ส่งต่อผมได้เลย'],
'ชัยวัฒน์ แซ่ตั้ง|ธิติพงศ์ เสถียรสัมฤทธิ์':['ผ่าเสร็จแล้ว','ใส่เฝือกต่อเลย'],
'ศิวัจน์ วัฒนะศรีพงษ์|ศตายุ ไพรจรุงสิทธิ์':['GPS บอกไปทางนี้','วิวสวยด้วย'],
'สิริกร ปิติเจริญกุล|ทศธรรมรังสี รัตนเสถียร':['อัลกอพร้อม','ตลาดเปิด'],
'ปวีร์ วิลาศชัยเจริญ|ฐิรกร เณรยอด':['ไม่ต้องตีกัน','คุยกันดีๆ ก็ได้'],
'สรวิชญ์ เอื้อสุกิจวัฒนา|วิศเวศ ตรีวิกรม':['ผมมีไอเดีย','ผมทำให้มันเวิร์ก'],
'ยศกร ชวรัตนานันท์|ภาสวุฒิ ณ นคร':['สควอดมาครบ','ส่งบอลมา'],
'ภัทรวิชญ์ คุ้มเปลี่ยน|ขจรศักดิ์ ดาวเรือง':['นอนไปเลย เดี๋ยวเฝ้าให้','…ขอบใจ zzz'],
'จุฑาภัทร ดวงจินดา|ภคณจิตต์ ทัศนประเสริฐ':['ใครถึงก่อน','เบลดหรือเท้า'],
'ศศิกานต์ แหวนสัมฤทธิ์|บูรพา อาชากุลวาณิช':['ส่งระเบิดขึ้นมา','ปล่อยได้เลย'],
'กัญจน์ กลินวิทยา|ชัยวุฒิ เกียรติผดุงกุล':['มูดดีขึ้นมาแล้ว','เต้นต่อเลย'],
'โชติพัฒน์ ศยามพรรณราย|กันตพิชญ์ ศุภนุกูลสมัย':['ขี้เกียจด้วยกันไหม','นั่งรอไปเลย'],
'สมิทธิ์ ปทุมสูติ|อมลิน พิชญังกูร':['ผมจะปกป้องเอง','ราชินีอนุญาต'],
'จิรรัตน์ พิสารวัฒนา|กิตติธาดา โสมรรค':['ยิงตรงนั้น','แล้วฉันจุดระเบิด'],
'ภูชิสส์กานต์ ปานพรม|ศุภกฤต เนียมน้อม':['สวดก่อน','แล้วค่อยเดิน'],
'นันทวัชร์ บุญเฮง|ทศพล แท่นหยู':['วิ่งไม่หยุด','กระโดดตามไป'],
'ณัฐพล อุทรักษ์|นายเซมเบ้':['เว้าภาษาอีสานได้บ่','เล่ามาเลย ผมฟังอยู่']};
Object.assign(SYL,SYLX);
V27.LN=LN;
function lineFor2(f,i){const n=f.p.name;const nf=NF.find(x=>x.n===n);if(nf)return nf.line;if(n.startsWith('#')&&LN['#59'])return LN['#59'][0];const L=LN[n]||LN[base(n)];if(L)return L[0];return lineFor(f,i)}
function winLine(f){const n=f.p.name;const nf=NF.find(x=>x.n===n);if(n===GRADER)return 'Grade: A+ (for me).';if(n===TALLY)return 'Counted.';if(nf)return nf.line;if(n.startsWith('#'))return LN['#59'][1];const L=LN[n]||LN[base(n)];return L?L[1]:''}
V27.lineFor=lineFor2;V27.winLine=winLine;

/* ---------- v2.7.2 · mid-fight lines [KO, low HP, ult, loss] ---------- */
const ML={
'ภารุจ ตั้งเทียนทอง':['จมไปเลย','หายใจไม่ทัน…','ฟรีสไตล์!','น้ำลึกกว่าที่คิด'],
'ศิวัจน์ วัฒนะศรีพงษ์':['แคปไว้แล้ว','แบตใกล้หมด!','ดูนี่ 📱','จอแตก…'],
'สิรภพ อัฒพันธ์':['ทีมเราได้แต้ม','ช่วยผมหน่อย!','รวมพลัง!','ทีมยังดีอยู่นะ'],
'คุณานนท์ เริงทรง':['เธอไม่รอด','ยังไม่ตายหรอก','เอาตัวรอด!','รอดครั้งหน้า'],
'ปวีร์ วิลาศชัยเจริญ':['ไม่ได้ตั้งใจนะ','เริ่มเลือกข้างแล้ว','สมดุล!','เสมอกันได้ไหม'],
'ยศกร ชวรัตนานันท์':['เบาๆ โบร','โบรช่วยด้วย','แก๊งมา!','GG โบร'],
'จุฑาภัทร ดวงจินดา':['เหยียบหัวเลย','ขาเริ่มล้า','กระโดด!','ตกลงมาแรงไป'],
'พีรณัฐ เดชสุทธาชีพ':['จดไว้นะ','อย่าเอาเยี่ยงอย่าง','ดูให้ดี!','ไม่ใช่ตัวอย่างที่ดี'],
'พีรภาพ เข็มทอง':['จำไว้แล้ว','ลืมท่าแล้ว…','ความจำเต็ม!','จำบทเรียนนี้ไว้'],
'ปณิกต์ เกียรติยุทธชาติ':['เคลียร์ไปหนึ่ง','ง่วงมาก','OT โหมด!','ขอลาป่วย'],
'พรหมพิริยะ อัครเศรษฐโชติ':['สมน้ำหน้า','เดือดแล้ว!','ระเบิดอารมณ์!','ยังไม่จบนะ!'],
'กัญจน์ กลินวิทยา':['มูดดีขึ้นนิด','มูดดิ่ง','เปลี่ยนมูด!','วันนี้ไม่ใช่วันของผม'],
'ฐิรกร เณรยอด':['ขอโทษนะ','ไม่อยากสู้แล้ว','สงบ…','สันติภาพชนะใจ'],
'โชติพัฒน์ ศยามพรรณราย':['จ่ายแล้วจบ','โทรหาที่บ้าน!','รูดบัตร!','ไม่ยุติธรรม!'],
'ณดณ บุญบุตตะ':['หล่อเกินต้าน','หน้าอย่าโดน!','โพสท่า!','ยังหล่ออยู่นะ'],
'พร้อม สุขกิจบำรุง':['ล้มลุกคลุกคลาน!','ยังยืนไหว!','ทั้งแถว หน้าเดิน!','วิดพื้นห้าสิบครั้ง…'],
'ภูมิพัฒน์ จิตการค้า':['ไปสู่แสง','แสงริบหรี่','แสงสว่าง!','แสงจะกลับมา'],
'ภูมิ แสงทอง':['ปิดงาน','งานท่วมหัว','เร่งงาน!','ขอเลื่อนเดดไลน์'],
'รุ่งรดิศ บุญพงษ์':['เคนโป!','การ์ดตก','กระบวนท่า!','ฝึกใหม่'],
'วิศเวศ ตรีวิกรม':['ไอเดียเวิร์ก','ไอเดียหมด','บรรเจิด!','ไอเดียหน้าดีกว่านี้'],
'อิทธิพัทธ์ ธีราวัฒนานนท์':['จบ','ไม่ตลกนะ','จริงจัง!','ครั้งหน้าจริงจังกว่านี้'],
'ภูดิศ แก้วภักดี':['ประสานเสร็จ','ติดต่อไม่ได้!','สั่งการ!','ประสานงานพลาด'],
'หฤษฎ์ คงคาหลวง':['หลอกแล้ว','บลัฟไม่ขึ้น','เปิดไพ่!','แพ้จริง…ไม่ได้บลัฟ'],
'กันตพิชญ์ ศุภนุกูลสมัย':['ดรอปเบส','สายขาด','โซโล่เบส!','เบสเพี้ยน'],
'พชร เพชรโชติ':['หายไปในเงา','แสงเยอะไป','เงาครอบ!','เงาจางแล้ว'],
'บูรพา อาชากุลวาณิช':['บึ้ม','ชนวนสั้น!','ระเบิด!','ด้าน…'],
'ภูชิสส์กานต์ ปานพรม':['สาธุ','ขอพรด่วน!','อธิษฐาน!','บุญไม่ถึง'],
'ปรินทร์ นวลศิริ':['ประวัติศาสตร์บันทึก','ย้อนเวลาด่วน!','ข้ามเวลา!','ไทม์ไลน์นี้พัง'],
'ภาสวุฒิ ณ นคร':['เข้าประตู','ใบเหลือง!','ยิงไกล!','ล้ำหน้า…'],
'สิริกร ปิติเจริญกุล':['ลบไฟล์','RAM ไม่พอ','รันสคริปต์!','จอฟ้า…'],
'ปาลินธน์ โชคจินดาชัย':['ฟลุก!','ซวยตามเคย','ทอยดวง!','ดวงไม่เข้าข้างอีกแล้ว'],
'นันทวัชร์ บุญเฮง':['เถียงไม่ขึ้นแล้วล่ะ','ฟังผมก่อน!','สรุปคือ…','ผมไม่ได้แพ้ ผมแค่ยังเถียงไม่จบ'],
'ศตายุ ไพรจรุงสิทธิ์':['ติดกับดักแล้ว','หลงทาง','จุดเช็กอิน!','ทริปนี้ไม่คุ้ม'],
'บุญกัญจน์ อร่ามรุ่งโรจน์':['ทิ้งไพ่','มือไม่ดี','จั่ว!','สับไพ่ใหม่'],
'ปณิธิ โกวานิชย์':['หนูกินแล้ว','หนูหนีหมด','บุกกองทัพหนู!','หนูไม่ฟังคำสั่ง'],
'ธีระวิศว์ พันธ์มีเชาว์':['ปิดเพลง','เสียงแหบ','ท่อนฮุก!','ร้องเพี้ยน'],
'ปัณณธร ยุคันตพรพงษ์':['…','ขอปิดไมค์','…ร่ายเวท','ขอออกจากห้อง'],
'นที ศรีหิรัญพัลลภ':['ขำไหม','มุกแป้ก','มุกเด็ด!','คนดูเงียบ…'],
'ณัฐพล อุทรักษ์':['บักหำน้อย','โอ๊ยตาย!','เอิ้นเลย!','บ่เป็นหยังดอก'],
'กิตติธาดา โสมรรค':['ตูม','จะระเบิดแล้ว!','บึ้ม!!!','ระเบิดตัวเอง…'],
'ดุลยวัต เสรีวัฒนา':['เสร็จหนึ่ง','burnout…','โหมดทำงาน!','งานค้าง'],
'ศุภกฤต เนียมน้อม':['ไปสงบซะ','ยังใจเย็นอยู่','ลมหายใจ…','ไม่เป็นไร'],
'สมิทธิ์ ปทุมสูติ':['ใจละลาย','หัวใจสลาย!','สารภาพรัก!','อกหัก'],
'ทศธรรมรังสี รัตนเสถียร':['สมบูรณ์แบบ','มีตำหนิ!','เพอร์เฟกต์!','99%… ไม่พอ'],
'ขจรศักดิ์ ดาวเรือง':['ตบลง','ง่วงจัด','สไปก์!','ขอนอนต่อ'],
'รัญชน์ เทวาขลาอังกูร':['ภาพนี้สวย','ฟิล์มจะหมด','แฟลช!','ภาพเบลอ…'],
'สรวิชญ์ เอื้อสุกิจวัฒนา':['ง่ายไป','โมโหแล้วนะ!','อัจฉริยะ!','ทำไมไม่ฟังผม!'],
'ธิติพงศ์ เสถียรสัมฤทธิ์':['ดามแน่น','กระดูกร้าว!','ใส่เฝือก!','ต้องพักฟื้น'],
'ภคณจิตต์ ทัศนประเสริฐ':['เบลดออก!','หมุนช้าลง','Let it rip!','เบลดหยุดหมุน'],
'ชัยวัฒน์ แซ่ตั้ง':['ปิดเคส','สัญญาณชีพตก!','ลงมีด!','ส่ง ICU'],
'อมลิน พิชญังกูร':['ตัดหัว!','ทหารคุ้มกัน!','พระราชโองการ!','ราชินีไม่แพ้ แค่พัก'],
'ศศิกานต์ แหวนสัมฤทธิ์':['ร่วงไปแล้ว','ลมแรง!','ดิ่ง!','ลงจอดผิดที่'],
'นายเซมเบ้':['มีอะไรค้างในใจไหม','ผมก็ต้องการคนฟัง','อ่านใจ!','เรื่องนี้ต้องคุยกันยาว'],
'จิรรัตน์ พิสารวัฒนา':['ประตู!','ขาเจ็บ','ยิงไกล!','ชนเสา'],
'ภัทรวิชญ์ คุ้มเปลี่ยน':['ออกไปจากห้อง','ห้องรก!','ล็อกห้อง!','โดนไล่ออกจากห้อง'],
'ปาณัสม์ หอมบุตร':['ทำการบ้านมา','อ่านไม่ทัน','ทบทวน!','ต้องอ่านเพิ่ม'],
'ชัยวุฒิ เกียรติผดุงกุล':['เต้นข้ามศพ','จังหวะหลุด','ท่าเด็ด!','ตกจังหวะ'],
'ทศพล แท่นหยู':['ดึ๋ง','หูตก','กระโดดสูง!','กระต่ายหลับ'],
'#59':['นับไปหนึ่ง','…ยังอยู่ไหม','นับด้วยกัน','เดี๋ยวนับใหม่']};
const MLG={front:['ผ่านไม่ได้','ยังยืนไหว','ตั้งรับ!','ล้มแล้ว…'],assn:['ช้าไป','หนีก่อน!','ตอนนี้แหละ!','พลาดจังหวะ'],mark:['เข้าเป้า','โดนเล็งกลับ','ยิง!','เล็งพลาด'],blast:['บึ้ม','ใกล้ระเบิด','ตูม!','ระเบิดด้าน'],ctrl:['ตามแผน','แผนพัง','ควบคุม!','เกมไม่เป็นใจ'],sup:['ดูแลแล้ว','ช่วยด้วย','ฮีล!','ดูแลไม่ทัน'],summ:['พวกเรามา','เพื่อนหายหมด','เรียก!','ลูกน้องหนีหมด'],trap:['ติดกับ','กับดักหมด','วางกับดัก!','เหยียบกับดักตัวเอง']};
const NFML={'ซานต้า ภูดิศ':['ถ่านสำหรับเด็กดื้อ','เลื่อนจะพัง!','โฮ่ โฮ่ โฮ่!','ปีหน้ามาใหม่'],'กำนัน หฤษฎ์':['ปิดประชุม','ลูกบ้านช่วยด้วย!','ประกาศ!','ผู้ใหญ่ขอโทษ'],'ตัวตลก พชร':['ขำตายเลย','มุกไม่ขำ!','โชว์ไฟ!','ไม่มีใครขำ'],'นักมายากล คุณานนท์':['หายไปแล้ว','กลแตก!','ดูไพ่ใบนี้!','เปิดโปงกล'],'White King ภูมิพัฒน์':['คุกเข่า','บัลลังก์สั่น!','ราชโองการ!','มงกุฎหล่น'],'จอมเวทสายฟ้า ปัณณธร':['ฟ้าผ่า','มานาหมด','สายฟ้าฟาด!','เวทล้มเหลว'],'HR สิรภพ':['ไม่ผ่านโปร','เรียกประชุมด่วน!','จ้างงาน!','ยื่นใบลาออก'],'Game Master บุญกัญจน์':['Nat 20','Nat 1…','Roll for damage!','TPK…'],'Shaolin อิทธิพัทธ์':['สงบ','จิตไม่นิ่ง','ระฆังทอง!','กลับไปฝึกที่วัด'],'ดีว่า พรหมพิริยะ':['บ๊ายบาย ดาร์ลิ่ง','เมคอัพเลอะ!','แฟลช!','นี่ไม่ใช่มุมฉัน'],'Titan ดุลยวัต':['เหยียบ','กำแพงร้าว!','ทลาย!','กำแพงยังยืน…'],'นักมวย นที':['น็อก!','ยังไม่ลงนับ!','ฮุกขวา!','แพ้คะแนน'],'Grader รัญชน์':['F.','re-evaluating…','REJECTED.','…incomplete.'],'Tally':['counted.','…lost count','un-remember.','I will count again.']};
function mLine(f,k){const n=f.p.name;const L=NFML[n]||(n.startsWith('#')?ML['#59']:ML[n]||ML[base(n)]);if(L)return L[k];let c='front';try{c=brClassOf(f.p)}catch(e){}return (MLG[c]||MLG.front)[k]}
let mlT=0;function say(f,k,force){try{if(!BR||BR.sim||!f||!f.p)return;const now=BR.time;if(!force&&now-mlT<2.2)return;mlT=now;const t=mLine(f,k);if(t)bubble(f,t)}catch(e){}}
/* speech lives in the arena's bottom corners: yellow side left, red side right */
function bubble(f,t,kind){try{const cv=BR&&BR.cv;if(!cv||!cv.parentNode)return;const host=document.querySelector('.ar-wrap.br .xb-talk')||cv.parentNode;if(getComputedStyle(host).position==='static')host.style.position='relative';
 const s=f.s?1:0;let box=host.querySelector('.v27sb.s'+s);if(!box){box=document.createElement('div');box.className='v27sb s'+s;box.setAttribute('aria-live','polite');host.appendChild(box)}
 const el=document.createElement('div');el.className='v27sp'+(kind?' '+kind:'');const tt=Math.floor((BR&&BR.time)||0);el.innerHTML=`<img src="${E(thumbSrc(f.p))}" alt=""><span><b>${E(N1(secDN(f.p)||f.p.name))}</b><i class="xt-t">T+${Math.floor(tt/60)}:${String(tt%60).padStart(2,'0')}</i>${E(t)}</span>`;
 box.appendChild(el);while(box.children.length>2)box.firstChild.remove();setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),300)},kind?4200:2600)}catch(e){}}
V27.mLine=mLine;

/* Team Brawl big map + VS */
let TB_BIG=0;V27.tb=n=>{TB_BIG=1;BR_N=n;try{brPick()}catch(e){console.warn(e)}};
const _fight=brFight;
brFight=function(ids,o){o=o||{};document.querySelectorAll('.v27sb').forEach(e=>e.remove());const big=((TB_BIG&&ids.length>=4)||window.OPS_ON)&&!o.surv&&!o.rush&&!o.tour&&!o.daily;let mk=null,sz0;
 if(big){mk=o.map=o.map&&BR_MAPS[o.map]?o.map:brMapKey();sz0=BR_MAPS[mk].sz;BR_MAPS[mk].sz=Math.round((BR_MAPS[mk].tb||sz0||360)*(window.OPS_ON?(ids.length>=6?3:ids.length>=4?2.2:1.6):3.5))}
 let r;try{r=_fight.call(this,ids,o)}finally{if(big)BR_MAPS[mk].sz=sz0}
 try{const run=BR;if(run){if(big){run.big=1;run.cam=0;run.camF=null;run.lite=(navigator.hardwareConcurrency||4)<=4||innerWidth<500;try{if(!window.OPS_ON)brFeed('🗺️ แมพใหญ่ ×3.5 · แตะตัวละครเพื่อซูมตาม · แตะอีกครั้งเพื่อดูทั้งสนาม')}catch(e){}
   const cv=run.cv;cv.addEventListener('click',e=>{if(BR!==run||run.paused||run.tb2)return;e.stopImmediatePropagation();
    if(run.cam){run.cam=0;run.camF=null;return}
    const r=cv.getBoundingClientRect(),wx=(e.clientX-r.left)/r.width*BR_W,wy=(e.clientY-r.top)/r.height*BR_W;
    let best=null,bd=1e9;run.f.forEach(f=>{if(f.hp<=0||f.bench)return;const d=Math.hypot(f.x-wx,f.y-wy);if(d<bd){bd=d;best=f}});
    if(best&&bd<Math.max(90,best.r*2.5)){run.camF=best;run.cam=1;try{brPop(best.x,best.y-best.r-20,'🎥','#fff',18)}catch(er){}}},true)}vsShow(run,o)}}catch(e){console.warn('vs',e)}return r};
const _draw=brDraw;
brDraw=function(){const B0=BR;let sw=-1;if(B0&&B0.big){if(B0.cam&&(!B0.camF||B0.camF.hp<=0)){B0.cam=0;B0.camF=null}if(B0.cam&&B0.camF){sw=B0.f.indexOf(B0.camF);if(sw>0){const t=B0.f[0];B0.f[0]=B0.camF;B0.f[sw]=t}}}let r;try{r=_draw.apply(this,arguments)}finally{if(sw>0){const t=B0.f[0];B0.f[0]=B0.f[sw];B0.f[sw]=t}}try{const B=BR;if(B&&B.big&&!B.tb2&&B.cx&&B.cam&&!(B.emp&&B.emp[0]>0)){const x=B.cx,c=B.cv,s=Math.min(c.width,c.height)*.26,m=8*(window.devicePixelRatio||1);x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=.85;x.fillStyle='rgba(2,6,23,.7)';x.fillRect(c.width-s-m,m,s,s);x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=1;x.strokeRect(c.width-s-m,m,s,s);
  B.f.forEach((f,k)=>{if(f.hp<=0)return;x.fillStyle=f.s?'#f87171':'#facc15';const px=c.width-s-m+f.x/BR_W*s,py=m+f.y/BR_W*s;x.beginPath();x.arc(px,py,f===B.camF?5.5:3.5,0,6.28);x.fill();if(f===B.camF){x.strokeStyle='#fff';x.lineWidth=1.5;x.stroke()}});x.restore()}}catch(e){}return r};
/* hold the clock while the VS screen is up (fight loop already respects run.hold) */

/* ================= 9 · quest board · mastery · daily free ================= */
function qbOpen(focus){const old=document.getElementById('v27qb');if(old)old.remove();qCheck(1);
 const all=Object.keys(Q).filter(n=>byName(n)).concat(Object.keys(ACHF).filter(n=>byName(n)&&!Q[n]));
 const tr=trialForms();let tab=focus?'all':'near';
 const ov=document.createElement('div');ov.id='v27qb';ov.className='v27m';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','กระดานเควสต์');
 const row=n=>{const p=byName(n),un=isUn(n),L=lockTxt(n),pc=Math.round(L.c/L.m*100);const st=stars(n);
  return `<div class="qb-r${un?' un':''}${n===focus?' foc':''}" data-n="${E(n)}"><img src="${E(thumbSrc(p))}" alt=""><span class="qb-t"><b>${un?'✅':'🔒'} ${E(secDN(p)||n)}${tr.includes(n)&&!un?' <em>🌟 ทดลองวันนี้</em>':''}</b><small>${un?(st?`${'⭐'.repeat(st)} · ชนะ ${QS.f[n]||0} ครั้ง`:`Mastery: ชนะ ${QS.f[n]||0}/10 · 30 · 75`):E(L.d)}</small>${un?'':`<i><u style="width:${pc}%"></u></i><small>${L.m>=100?L.c+'%':Math.floor(L.c).toLocaleString()+' / '+L.m.toLocaleString()}</small>`}</span>${!un&&L.go?`<button type="button" data-go="${E(L.go)}">▶ ไปเล่น</button>`:''}</div>`};
 const draw=()=>{let L=all.slice();if(tab==='near')L=L.filter(n=>!isUn(n)).sort((a,b)=>{const A=lockTxt(a),B2=lockTxt(b);return B2.c/B2.m-A.c/A.m});if(tab==='free')L=L.filter(n=>tr.includes(n));if(tab==='mas')L=L.filter(isUn).sort((a,b)=>(QS.f[b]||0)-(QS.f[a]||0));if(tab==='all'&&focus){L.sort((a,b)=>(b===focus)-(a===focus))}
  const un=all.filter(isUn).length;
  ov.innerHTML=`<div class="v27m-in"><header><b>📜 กระดานเควสต์ร่าง</b><small>ปลดล็อกแล้ว ${un}/${all.length}</small><button type="button" data-x aria-label="ปิด">✕</button></header>
   <nav>${[['near','ใกล้ได้'],['all','ทั้งหมด'],['free','🌟 วันนี้ฟรี'],['mas','⭐ Mastery']].map(([k,l])=>`<button type="button" data-t="${k}" aria-pressed="${tab===k}">${l}</button>`).join('')}</nav>
   <div class="qb-l">${L.map(row).join('')||'<p class="qb-e">ยังไม่มีในหมวดนี้ · ลองหมวดอื่น</p>'}</div></div>`};
 draw();document.body.appendChild(ov);
 ov.onclick=e=>{if(e.target===ov||e.target.closest('[data-x]')){ov.remove();return}const t=e.target.closest('[data-t]');if(t){tab=t.dataset.t;draw();return}
  const g=e.target.closest('[data-go]');if(g){ov.remove();goMode(g.dataset.go)}};
 if(focus)setTimeout(()=>{const f=ov.querySelector('.qb-r.foc');f&&f.scrollIntoView({block:'center'})},50)}
V27.qb=qbOpen;
function goMode(id){if(id==='xmas'){location.href='xmas.html';return}if(id==='lw'){location.href='lanewar.html';return}if(id==='dg'){location.href='dungeon.html';return}
 try{if(arena&&arena.hidden){arena.hidden=false;document.body.style.overflow='hidden'}menu()}catch(e){}setTimeout(()=>{const b=document.getElementById(id);b&&b.click()},60)}

/* reveal */
function rvNext(){if(rvOn||!RVQ.length)return;const n=RVQ.shift(),p=byName(n);if(!p){rvNext();return}rvOn=1;
 const nf=NF.find(x=>x.n===n),th=nf?nf.th:['#111827','#fde68a','✨'],bp=PEOPLE.find(q=>q.name===base(n))||p,L=lockTxt(n);
 const isG=n===GRADER;
 const ov=document.createElement('div');ov.className='v27rv'+(isG?' grader':'');ov.style.setProperty('--a',th[0]);ov.style.setProperty('--b',th[1]);ov.setAttribute('role','dialog');ov.setAttribute('aria-label','ปลดล็อกร่างใหม่');
 const rain=Array.from({length:22},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:${(i%7)*.25}s">${th[2]}</i>`).join('');
 const stamps=isG?`<div class="rv-st">${QK().filter(x=>x!==GRADER).slice(0,18).map((x,i)=>{const q=byName(x);return q?`<img src="${E(thumbSrc(q))}" alt="" style="animation-delay:${.15*i}s">`:''}).join('')}</div>`:'';
 ov.innerHTML=`<div class="rv-rain">${rain}</div>${stamps}<div class="rv-in"><p class="rv-q">✅ QUEST CLEAR · ${E(L.d)}</p>
  <div class="rv-card"><img class="rv-a" src="${E(bp.img)}" alt=""><img class="rv-b" src="${E(p.img)}" alt=""></div>
  <h2>${isG?'GRADE: F · REJECTED':'ร่างใหม่!'}</h2><h3>${E(secDN(p)||n)}</h3><p class="rv-l">${E(isG?'the last one. no one comes after him.':(nf?nf.line:'ปลดล็อกแล้ว'))}</p>
  <div class="rv-bt"><button type="button" data-p>⚔️ เล่นเลย</button><button type="button" data-r>ดูในโรสเตอร์</button></div></div>`;
 document.body.appendChild(ov);
 const close=()=>{ov.remove();rvOn=0;setTimeout(rvNext,300)};
 ov.querySelector('[data-p]').onclick=()=>{REM[base(n)]=n;LSs('g49form',REM);close();goMode('mBrawl')};ov.querySelector('[data-r]').onclick=()=>{REM[base(n)]=n;LSs('g49form',REM);close()}}
V27.reveal=n=>{RVQ.push(n);rvNext()};

/* ================= 10 · advent calendar ================= */
const ADV=LSg('g49adv',{});
function advDay(){const d=BKK();if(d.getUTCFullYear()!==2026||d.getUTCMonth()!==11)return /[?&]xmas=1/.test(location.search)?25:0;return d.getUTCDate()}
function advBoost(){return (ADV.boost||0)>Date.now()}
function advTrial(){const d=advDay();if(!d||!ADV[d])return null;if(d===21)return 'ซานต้า ภูดิศ';if([7,14,25].includes(d))return null;const L=QK().filter(n=>n!==GRADER&&n!==TALLY&&!isUn(n));return L.length?L[(d*7)%L.length]:null}
const ADVR=d=>d===7?['🗺️','แมพคริสต์มาส','ลานคริสต์มาสใน Brawl (น้ำแข็งลื่น + ของขวัญหล่น) ปลดล็อกถาวร']:d===14?['⏫','ความคืบหน้าเควสต์ ×2','24 ชั่วโมง']:d===21?['🎅','ซานต้า ภูดิศ เล่นฟรีทั้งวัน','']:d===25?['🌟','ตัวละครใหม่','ของขวัญวันคริสต์มาส · กำลังเตรียม']:['🎁','ทดลองร่างลับ 1 ตัว','เล่นได้ทั้งวัน'];
function advOpen(){const old=document.getElementById('v27adv');if(old)old.remove();const td=advDay();
 const ov=document.createElement('div');ov.id='v27adv';ov.className='v27m';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','ปฏิทินคริสต์มาส');
 const draw=()=>{const got=Object.keys(ADV).filter(k=>/^\d+$/.test(k)).length;ov.innerHTML=`<div class="v27m-in adv"><header><b>🗓️ ปฏิทินคริสต์มาส</b><small>เปิดแล้ว ${got}/25${td?'':' · เปิดได้ 1–25 ธ.ค.'}</small><button type="button" data-x aria-label="ปิด">✕</button></header>
  <div class="adv-g">${Array.from({length:25},(_,i)=>{const d=i+1,o=!!ADV[d],can=td&&d<=td&&!o,R=ADVR(d);return `<button type="button" class="adv-d${o?' o':''}${can?' can':''}${d===25?' big':''}" data-d="${d}" ${can?'':'aria-disabled="true"'}><b>${d}</b>${o?`<span>${R[0]}</span><small>${E(R[1])}</small>`:can?'<span>🎁</span>':'<span>🔒</span>'}</button>`}).join('')}</div>
  <p class="adv-n">${advBoost()?'⏫ เควสต์ ×2 กำลังทำงาน · ':''}${advTrial()?'🌟 ร่างทดลองวันนี้: '+E(advTrial()):''}</p></div>`};
 draw();document.body.appendChild(ov);
 ov.onclick=e=>{if(e.target===ov||e.target.closest('[data-x]')){ov.remove();return}const b=e.target.closest('.adv-d.can');if(!b)return;const d=+b.dataset.d;ADV[d]=Date.now();
  if(d===7)ADV.map=1;if(d===14)ADV.boost=Date.now()+864e5;LSs('g49adv',ADV);_avail=null;addXmasMap();const R=ADVR(d);try{uiToast(`${R[0]} วันที่ ${d}: ${R[1]}${d!==25&&d!==7&&d!==14&&d!==21&&advTrial()?' · '+advTrial():''}`)}catch(e){}draw();try{achCheck()}catch(e){}}}
V27.adv=advOpen;
function addXmasMap(){if(!ADV.map||BR_MAPS.xmas)return;BR_MAPS.xmas={n:'ลานคริสต์มาส',ic:'🎄',bg:'#1e3a5f',sz:560,tb:360,d:'❄️ พื้นน้ำแข็งลื่น · 🎁 ของขวัญหล่นจากฟ้าทุก 8 วินาที',deco:'🎄'}}
addXmasMap();
const _mi=brMapInit;brMapInit=function(B,k){const x=k==='xmas';const r=_mi.call(this,B,x?'ice':k);if(x){B.map='ice';B.xmas=1;B.v27gift=8}return r};
const _st2=brStep;brStep=function(dt){const r=_st2.apply(this,arguments);try{const B=BR;if(B&&B.xmas&&!B.over){B.v27gift-=dt;if(B.v27gift<=0){B.v27gift=8;B.pu.push({x:40+Math.random()*(BR_W-80),y:40+Math.random()*(BR_W-80),k:'food'})}}}catch(e){}return r};

/* ================= 11 · achievements · shared progress · menu ================= */
try{const nU=()=>QK().filter(isUn).length;
 ACH.push(['v27a','🧬','นักสะสมร่าง','ปลดล็อกร่างจากเควสต์ 10 แบบ',()=>[Math.min(10,nU()),10]],
  ['v27b','🧬','ตู้เสื้อผ้าเต็ม','ปลดล็อกร่างจากเควสต์ 25 แบบ',()=>[Math.min(25,nU()),25]],
  ['v27c','⭐','Mastery สามดาว','ชนะด้วยร่างเดียว 75 ครั้ง',()=>[Math.min(75,Math.max(0,...Object.values(QS.f).map(Number))),75]],
  ['v27d','⚔️','ล้างแค้นคู่ปรับ','ชนะตอนน็อกคู่ปรับได้ 10 ครั้ง',()=>[Math.min(10,QS.rivW||0),10]],
  ['v27e','🎄','Gift Giver','แขวนของขวัญบนต้นคริสต์มาส',()=>[ext().gifts?1:0,1]],
  ['v27f','🗓️','Advent Complete','เปิดปฏิทินครบ 25 ช่อง',()=>[Object.keys(ADV).filter(k=>/^\d+$/.test(k)).length,25]],
  ['v27g','🟥','Graded','ปลดล็อก Grader',()=>[isUn(GRADER)?1:0,1],1])}catch(e){console.warn(e)}
setInterval(()=>{try{localStorage.setItem('g49_shared',JSON.stringify({sec:secUnlocked(),pcm:localStorage.getItem('pcm48')==='1'?1:0,hx:ext().hx?1:0,grader:isUn(GRADER)?1:0,tally:isUn(TALLY)?1:0,hid:(()=>{try{return hxId()}catch(e){return '#59'}})(),hn:(()=>{try{return hxN()}catch(e){return 58}})(),t:Date.now()}))}catch(e){}},15000);
/* menu buttons */
try{const _mb=menuBtns;menuBtns=function(){return Object.assign(_mb.apply(this,arguments),{
  mQB:`<button class="ar-btn mv-c" id="mQB"><span class="ic">📜</span><span>กระดานเควสต์ร่าง<small>ทุกร่างลับได้จากเควสต์ · ⭐ Mastery · 🌟 ร่างฟรีวันนี้</small></span></button>`,
  mTB2:`<button class="ar-btn mv-c" id="mTB2"><span class="ic">👥</span><span>Team Brawl 2v2<small>ลงสนามพร้อมกันทุกลูก · แมพใหญ่ ×3.5 · มินิแมพ</small></span></button>`,
  mTB3:`<button class="ar-btn mv-c" id="mTB3"><span class="ic">👥</span><span>Team Brawl 3v3<small>6 ลูกพร้อมกัน · แมพใหญ่ ×3.5</small></span></button>`,
  mQ1:`<button class="ar-btn mv-c" id="mQ1" onclick="menu('battle')"><span class="ic">🃏</span><span>PCM Game<small>การ์ดเพื่อนรุ่น · Brawl · ร่าง · ทุกอย่างเริ่มจากตัวเลข</small></span></button>`,
  mLastInk:`<button class="ar-btn mv-c" id="mLastInk" onclick="location.href='lastink.html'"><span class="ic">🖋</span><span>หมึกสุดท้าย · THE LAST INK<small>เกมไอเดิลเล่าเรื่อง · ปลุกเพื่อน สำรวจ ตามหาคนหลง · เล่นต่อแม้ปิดแท็บ</small></span></button>`,
  mRecap:`<button class="ar-btn mv-c" id="mRecap"><span class="ic">📖</span><span>เรื่องที่ผ่านมา<small>สรุป Kardia · he.exe · ด้ายสุดท้าย · หมึกสุดท้าย (เท่าที่เล่นถึง)</small></span></button>`,
  mAdv:advDay()?`<button class="ar-btn mv-c" id="mAdv"><span class="ic">🗓️</span><span>ปฏิทินคริสต์มาส<small>เปิดวันละช่อง · 1–25 ธ.ค.</small></span></button>`:''})};
 MENU_GROUPS.battle.ids.splice(0,0,'h:🧬 ร่าง · เควสต์ · ทีม','mQB','mTB2','mTB3','mAdv');
 const _menu=menu;menu=function(){TB_BIG=0;const r=_menu.apply(this,arguments);try{const b=id=>document.getElementById(id);b('mQB')&&(b('mQB').onclick=()=>qbOpen());b('mTB2')&&(b('mTB2').onclick=()=>V27.tb(2));b('mTB3')&&(b('mTB3').onclick=()=>V27.tb(3));b('mAdv')&&(b('mAdv').onclick=advOpen);b('mRecap')&&(b('mRecap').onclick=recapOpen);bmDash();storyDash();ledger()}catch(e){}return r};
}catch(e){console.warn('v27 menu',e)}
/* he.exe ⇄ Kardia ledger (shown once, after any Kardia ending) */
function ledger(){if(LSg('v27ledger',0)||!Object.keys(ext().kd).length)return;LSs('v27ledger',1);
 const ov=document.createElement('div');ov.className='v27led';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','สมุดบัญชีของแทลลี่');
 const hn=(()=>{try{return hxN()}catch(e){return 58}})();const ls=['สมุดบัญชีของแทลลี่ เปิดค้างไว้บนเก้าอี้',hn+' ชื่อ · มีเกรดกำกับครบทุกชื่อ','บรรทัดที่ '+(hn+1)+' ไม่มีชื่อ','มีแค่ตราประทับสีแดง: F','มุมล่างของตรา มีอักษรตัวเดียว','R.'];
 ov.innerHTML=`<div class="led-p">${ls.map((l,i)=>`<p style="animation-delay:${i*1.1}s"${i===ls.length-1?' class="r"':''}>${E(l)}</p>`).join('')}<button type="button" style="animation-delay:${ls.length*1.1}s">ปิดสมุด</button></div>`;
 document.body.appendChild(ov);ov.querySelector('button').onclick=()=>ov.remove()}
/* he.exe tile: counted · R. */
try{const _pn=pnSecret;pnSecret=function(){let h=_pn.apply(this,arguments);try{if(LSg('g49_lt2',{}).grader)h=h.replace('counted.','counted · R.')}catch(e){}return h}}catch(e){}
/* Tower: new forms guard boss floors, the Grader waits at the top */
window.twBossHook=function(T){if(!T.boss)return null;const f=T.floor;if(f>=20&&f%10===0){const g=NEWP[GRADER];return g?[g.i]:null}if(f>=10){const L=NF.filter(x=>x.n!==GRADER&&x.n!==TALLY).map(x=>NEWP[x.n]);return [L[(f/5)%L.length].i]}return null};


/* ================= 12 · battle menu revamp ================= */
try{const B=MENU_GROUPS.battle,keep=B.ids.filter(x=>!x.startsWith('h:'));
 const want=['h:⚔️ 1v1','mBrawl','mCpu','m2p','mMine','h:👥 ทีม · แมพใหญ่','mTB2','mTB3','h:🏆 ท้าทาย','mTour','mRush','mSurv','mDaily','h:🌐 ออนไลน์','mNetB','mNet','h:🧪 BETA','mBetaDg','mBetaLw'];
 const rest=keep.filter(x=>!want.includes(x)&&!['mQB','mAdv'].includes(x));B.ids=want.concat(rest.length?['h:✨ อื่นๆ'].concat(rest):[]);
 B.d='⚔️ 1v1 · 👥 Team Brawl · 🏆 ท้าทาย · 🌐 ออนไลน์ · 📜 เควสต์ร่าง';}catch(e){console.warn(e)}
let BM_TAB='all';
function bmDash(){const body=document.getElementById('arBody');const g=body&&body.querySelector('.mv-g');if(!g||!document.getElementById('mTour')||body.querySelector('.bm-dash'))return;
 /* tag sections */
 let sec='';[...g.children].forEach(el=>{if(el.classList.contains('mv-s')){sec=el.textContent.trim();}el.dataset.sec=sec});
 const secs=[...new Set([...g.children].map(e=>e.dataset.sec).filter(Boolean))];
 const all=Object.keys(Q).filter(n=>byName(n)),un=all.filter(isUn).length;
 const near=all.filter(n=>!isUn(n)).map(n=>[n,lockTxt(n)]).sort((a,b)=>b[1].c/b[1].m-a[1].c/a[1].m)[0];
 const tr=trialForms()[0],tp=tr&&byName(tr),td=advDay(),advNew=td&&!ADV[td];
 const d=document.createElement('div');d.className='bm-dash';
 d.innerHTML=`<div class="bm-hero"><button type="button" class="bm-go" data-bm="brawl"><span>🗳️</span><b>Brawl</b><small>เลือกตัว · 1v1–3v3</small></button><button type="button" class="bm-go alt" data-bm="rand"><span>🎲</span><b>สุ่มสู้เลย</b><small>สุ่ม 2 ตัว · เริ่มทันที</small></button></div>
  <div class="bm-row">
   <button type="button" class="bm-c" data-bm="qb"><span class="bm-ic">📜</span><span><b>เควสต์ร่าง ${un}/${all.length}</b><small>${near?`ใกล้สุด: ${E(N1(secDN(byName(near[0]))||near[0]))} ${Math.round(near[1].c/near[1].m*100)}%`:'ครบแล้ว!'}</small></span></button>
   ${tp?`<button type="button" class="bm-c" data-bm="free"><img src="${E(thumbSrc(tp))}" alt=""><span><b>🌟 ฟรีวันนี้</b><small>${E(secDN(tp)||tr)}</small></span></button>`:''}
   ${td?`<button type="button" class="bm-c${advNew?' dot':''}" data-bm="adv"><span class="bm-ic">🗓️</span><span><b>ปฏิทิน · วันที่ ${td}</b><small>${advNew?'ช่องวันนี้ยังไม่เปิด':'เปิดแล้ววันนี้'}</small></span></button>`:''}
  </div>
  <nav class="bm-tabs" aria-label="หมวด">${[['all','ทั้งหมด']].concat(secs.map(s=>[s,s])).map(([k,l])=>`<button type="button" data-tab="${E(k)}" aria-pressed="${BM_TAB===k}">${E(l)}</button>`).join('')}</nav>`;
 g.parentNode.insertBefore(d,g);g.classList.add('bm-grid');
 const apply=()=>{[...g.children].forEach(el=>{el.hidden=!(BM_TAB==='all'||el.dataset.sec===BM_TAB)});d.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===BM_TAB))};
 if(BM_TAB!=='all'&&!secs.includes(BM_TAB))BM_TAB='all';apply();
 d.onclick=e=>{const t=e.target.closest('[data-tab]');if(t){BM_TAB=t.dataset.tab;apply();return}const b=e.target.closest('[data-bm]');if(!b)return;const k=b.dataset.bm;
  if(k==='brawl'){const x=document.getElementById('mBrawl');x&&x.click()}
  else if(k==='rand'){const L=ALLP().filter(p=>!p.npc);const a=L[Math.floor(Math.random()*L.length)];let c=L[Math.floor(Math.random()*L.length)];if(c===a)c=L[(L.indexOf(a)+1)%L.length];try{BR_N=1;brFight([a.i,c.i],{})}catch(er){console.warn(er)}}
  else if(k==='qb')qbOpen();else if(k==='free'){qbOpen(tr)}else if(k==='adv')advOpen()}}

/* ================= 13 · story so far ================= */
const SS=()=>{const X=ext();let hx=0,p2={};try{hx=hxProg().n||0}catch(e){}try{p2=p2S()||{}}catch(e){}return {X,hx,p2,lt2:LSg('g49_lt2',{}),hid:(()=>{try{return hxId()}catch(e){return '#59'}})()}};
function recapHTML(k){const S=SS(),X=S.X,lock=t=>`<p class="rc-l">🔒 ${t}</p>`,sec=(t,b)=>`<h4>${t}</h4><p>${b}</p>`;
 if(k==='kd'){const ch=+(X.kd1.ch||0),en=Object.keys(X.kd);let h='';if(!ch&&!en.length)return lock('ยังไม่ได้เริ่ม Kardia · เล่นบทที่ 1 แล้วเรื่องจะมาอยู่ตรงนี้');
  const C=[[1,'บทที่ 1 · คืนหลังวันเลือกตั้ง','คืนหลังวันเลือกตั้ง คุณลืมตาขึ้นกลางทุ่งที่ไม่มีสี — ดินแดน Kardia ที่ทุกคนมีเกรดติดอก และ Grader แช่แข็งใครก็ตามที่ได้ต่ำกว่า A ให้กลายเป็นการ์ดแบนๆ สีเทา ทั้งโลกเป็นสีเทา ยกเว้นคุณ ข้างๆ คุณมีแทลลี่ ตัวเล็กๆ ที่นับทุกอย่าง ("สี่สิบเก้า ฉันนับแล้ว ฉันนับเสมอ") หมู่บ้าน Hollow ได้สีคืนหลังคุณนำ Ember Shards กลับมา'],
   [2,'บทที่ 2 · ราคาศูนย์','เรือข้ามฟากพาคุณมาถึง Port of Coins — ที่นี่ไม่มีใครถูกตัดเกรด ทุกคนติดป้ายราคาแทน และปลายท่ามีการ์ดหนึ่งใบที่ถูกแช่แข็งเป็นสีทอง'],
   [3,'บทที่ 3 · หอคอยสีขาว','ถนนเข้าแผ่นดินจบที่หอคอยสีขาวสูงทะลุเมฆ มีแค่ท็อป 10 ที่ได้อยู่ข้างใน คุณปีนขึ้นไปถึง Laurel Hall และได้ยินเสียงของตัวเอง'],
   [4,'บทที่ 4 · แถวเท่ากัน','ไร่ที่ทุกคนได้เกรด B เหมือนกัน ยิ้มเหมือนกัน แถวทุกแถวเท่ากันจนสุดขอบฟ้า แทลลี่เริ่มเดินข้างคุณ ไม่ใช่ข้างหน้าอีกแล้ว'],
   [5,'บทที่ 5 · เมืองแห่งชั้นหนังสือ','ใต้ภูเขามีเมืองแห่งชั้นหนังสือ ทุกเกรด ทุกราคา ทุกอันดับที่เคยให้ใน Kardia ถูกเก็บไว้ที่นี่ Witness เล่าว่าเมื่อก่อนไม่มีใครจดบันทึกเลย — จนกระทั่ง Grader มาบอกว่ามันช้าและเลอะเทอะ แล้วทุกคนก็เห็นด้วย'],
   [6,'บทที่ 6 · ประตู','ห้องสอบใหญ่เปิดออก The Proctor ยกปากกาแดงจะตัดเกรดคุณ แล้วหยุด ใบเกรดแผ่นแรกของ Kardia — Sheet 0001 — เขียนด้วยลายมือที่คุณรู้จัก']];
  C.forEach(([n,t,b])=>{h+=ch>=n||(n===6&&en.length)?sec(t,b):''});if(ch<6&&!en.length)h+=lock(`บทถัดไปจะเปิดเมื่อคุณเล่นถึง (ตอนนี้ถึงบทที่ ${ch||1})`);
  if(en.length){const NM={'break-low':'ท้องฟ้าเปิด','break-mid':'เช้าที่เสียงดัง','break-high':'ความเคยชิน','keep-low':'หมึกนุ่ม','keep-mid':'เหมือนเมื่อวาน','keep-high':'กลไกนาฬิกา','witness-low':'ตะเกียง','witness-mid':'ลูกศิษย์','witness-high':'ผู้เฝ้ามอง','empty':'เก้าอี้ว่าง','pen':'Pen'};
   h+=sec('ความจริง','Grader ไม่ใช่ใครอื่น — คือคุณเอง ลายมือบนใบเกรดแผ่นแรกคือลายมือของคุณ ส่วนแทลลี่คือรอยแรกที่คุณวาด')+sec('ฉากจบที่ได้แล้ว',en.map(e=>'• '+E(NM[e]||e)).join('<br>'));
   if(X.kd.pen)h+=sec('Pen · ฉากจบหลัก','แทลลี่รับปากกาไป และนั่งลงบนเก้าอี้แทนคุณ — นี่คือจุดเริ่มของ ด้ายสุดท้าย')}
  return h}
 if(k==='hx'){const n=S.hx;if(!n)return lock('he.exe ยังไม่ได้เริ่ม · หาได้ในหมวด 👁️ ของเมนูเนื้อเรื่อง');let h='';
  const N=[[1,'คืนที่ 1','รายชื่อในคืนนั้นมี '+(S.hid.slice(1))+' คน ทั้งที่รุ่นมีไม่ถึง ใครบางคนเพิ่มการ์ดใบหนึ่งเข้ามา และมันไม่มีหน้า'],[2,'คืนที่ 2','กล้องวงจรปิดจับภาพได้ทุกคืนตอน 03:13 แอดมินถามในแชทว่าใครคือ '+S.hid+' — แล้วมีคนตอบที่ไม่ได้อยู่ในห้องแชท'],[3,'คืนที่ 3','เขาเดินตามเสียง เขาเลียนแบบท่าของคนที่เขาจ้องนานที่สุด'],[4,'คืนที่ 4','"he wears what he takes" — เขาเอาหน้าของคนที่เขาจับได้ไปใส่'],[5,'คืนที่ 5','ห้องเก็บของ ประตูที่ไม่มีใครเปิด เสียงเคาะจากข้างใน']];
  N.forEach(([i,t,b])=>{if(n>=i)h+=sec(t,b)});if(n<6)h+=lock(`เหลืออีก ${6-n} คืน`);
  if(n>=6)h+=sec('ความจริง','ตอนเล่นซ่อนหา อิทธิพัทธ์ซ่อนเขาไว้ในห้องเก็บของ แล้วไฟก็ดับ พอไฟติด ห้องว่างเปล่า ไม่มีใครนับว่าเขาหายไป เขาจึงนับพวกเราแทน');
  if((S.p2.act||0)>=3)h+=sec('Part 2','The Storage Room · The Knock · Count Again'+(S.p2.ending==='A'?' — คุณเจอเขาแล้ว':' — เขายังรออยู่'));
  if(S.lt2.grader)h+=sec('สิ่งที่ตามมา','ใบเกรดของ '+S.hid+' ถูกขีดฆ่า เขียนใหม่ว่า: counted · ลงชื่อ R.');
  return h}
 if(k==='lt'){const lt=X.lt;if(!lt.act&&!(lt.reunion>0))return lock('ยังไม่ได้เข้า ด้ายสุดท้าย · อยู่ในหมวด 📖 เนื้อเรื่อง');let h='';
  h+=sec('หลังจาก Kardia','แทลลี่นั่งบนเก้าอี้ ถือปากกามาสิบสองปี ทุกอย่างที่เธอเลิกมอง จะค่อยๆ จางหาย คนเรียกมันว่า Hollow — มันไม่ได้ฆ่า มันทำให้ลืม เพื่อนในรุ่นค่อยๆ เงียบไปทีละคน จนไม่มีใครจำได้ว่ามีกี่คน');
  h+=sec('คุณคือ The Maker','คุณลงไปในรอยต่อเพื่อพาเพื่อนกลับบ้าน พวกเขาจำชื่อตัวเองไม่ได้ เลยใช้รหัสเรียกขานแบบทหาร ทุกครั้งที่สู้ด้วยกัน คุยกัน หรือผ่านบททดสอบ เศษชื่อจะกลับมา ครบ 3 เศษ = ได้ชื่อคืน');
  h+=sec('ตอนนี้',`องก์ ${lt.act||1}/4 · ได้ชื่อคืน ${lt.reunion||0} คน`+(lt.diary?` · สมุดบันทึกแทลลี่ ${lt.diary} หน้า`:''));
  const en=lt.endings&&(Array.isArray(lt.endings)?lt.endings:Object.keys(lt.endings));if(en&&en.length)h+=sec('ฉากจบที่ได้แล้ว',en.map(e=>'• '+E({take:'คุณรับปากกา',break:'คุณหักปากกา',blank:'การ์ดเปล่า'}[e]||e)).join('<br>'));else h+=lock('ฉากจบจะปลดล็อกเมื่อได้ชื่อคืนครบ 40 คนและผ่านประตูสุดท้าย');
  if(S.lt2.hx58)h+=sec(S.hid,'หลังตู้เกมดับในห้องโถง คุณเจอเขา — ใส่หน้าของเพื่อนที่คุณพากลับบ้าน เมื่อหน้าหลุดออกหมด ข้างใต้มีแค่ตราสีแดง: F');
  if(S.lt2.grader)h+=sec('ห้องผู้ตัดเกรด','คุณอยู่รอดเก้าสิบวินาทีในห้องของ R. เขาขีดฆ่าเกรด F ของ '+S.hid+' แล้วเขียนว่า counted · "สุดท้ายทุกคนก็ผ่าน แม้แต่เขา"');
  return h}
 if(k==='q5'){const q=LSg('g49_q5',null);if(!q)return lock('ยังไม่ได้เริ่ม หมึกสุดท้าย · อยู่ท้ายเมนู 📖 เนื้อเรื่อง');let h='';
  h+=sec('หลังด้ายสุดท้าย','ชื่อกลับมาแล้ว แต่การเรียกชื่อครั้งเดียวไม่พอ ใครที่ไม่ถูกมองจะจางอีก แทลลี่หลับอยู่ข้างเตาผิงเป็นครั้งแรกในสิบสองปี และคุณ — Maker — เหลือหมึกเส้นเดียว');
  h+=sec('งานของคุณ','ไม่มีศัตรู ไม่มีประตู มีแค่ห้องเรียนที่ต้องมองทีละโต๊ะ และเพื่อนที่คุณสอนให้ถือปากกาต่อ');
  h+=sec('ตอนนี้',`ชื่อที่ยังอยู่ ${q.held}/${q.tot} · ส่งปากกาแล้ว ${q.kp} ครั้ง · ปีที่ ${q.yr} ใน Kardia`+(q.ct?' · พชรถูกนับแล้ว':''));
  if(q.end)h+=sec('สิ่งที่คุณทิ้งไว้','"'+E(q.line)+'" — แล้วหกโมง คุณกดส่ง: เจอกันที่แถวพรุ่งนี้นะ');else h+=lock('ตอนจบจะเปิดเมื่อทุกโต๊ะตอบว่า มา พร้อมกัน และคุณส่งปากกามาแล้ว 3 ครั้ง');
  return h}
 return ''}
function recapOpen(t0){const old=document.getElementById('v27rc');if(old)old.remove();let tab=typeof t0==='string'?t0:'kd';const ov=document.createElement('div');ov.id='v27rc';ov.className='v27m';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','เรื่องที่ผ่านมา');
 const draw=()=>{ov.innerHTML=`<div class="v27m-in rc"><header><b>📖 เรื่องที่ผ่านมา</b><small>เฉพาะส่วนที่คุณเล่นถึงแล้ว</small><button type="button" data-x aria-label="ปิด">✕</button></header><nav>${[['kd','📜 Kardia'],['hx','👁️ he.exe'],['lt','🧵 ด้ายสุดท้าย'],['q5','🖋 หมึกสุดท้าย']].map(([k,l])=>`<button type="button" data-t="${k}" aria-pressed="${tab===k}">${l}</button>`).join('')}</nav><div class="rc-b">${recapHTML(tab)}</div></div>`};
 draw();document.body.appendChild(ov);ov.onclick=e=>{if(e.target===ov||e.target.closest('[data-x]')){ov.remove();return}const t=e.target.closest('[data-t]');if(t){tab=t.dataset.t;draw()}}}
V27.recap=recapOpen;/* read only, for the STORY page (js/storyhub.js) */V27.story={q:()=>storyQ(),recap:k=>recapHTML(k)};
try{const keep=MENU_GROUPS.story.ids.filter(x=>!x.startsWith('h:')&&!['mRecap','mLastInk','mQ1','mRPG','mHx','mHxS','mP2','mBetaLT'].includes(x));
 MENU_GROUPS.story.ids=['h:📖 เรื่องที่ผ่านมา','mRecap','h:Q1 · คุณมีค่าเท่าไร','mQ1','h:Q2 · คุณอยู่ที่นี่ไหม','mHx','mHxS','mP2','h:Q3 · ใครให้สิทธิ์คุณ','mRPG','h:Q4 · เขาเรียกคุณว่าอะไร','mBetaLT','h:Q5 · คุณทิ้งอะไรไว้','mLastInk'].concat(keep.length?['h:✨ อื่นๆ'].concat(keep):[]);
 MENU_GROUPS.story.d='Q1 → Q5 · ห้าคำถาม ห้าเกม';}catch(e){}
function storyQ(){const X=ext();let hx=0;try{hx=hxProg().n||0}catch(e){}const q5=LSg('g49_q5',{});const lt=X.lt||{};
 const all=Object.keys(Q).filter(n=>byName(n)),un=all.filter(isUn).length;const brawls=Object.values(QS.b).reduce((a,b)=>a+(b.n||0),0);
 const kdE=Object.keys(X.kd).length,ltE=lt.endings?(Array.isArray(lt.endings)?lt.endings.length:Object.keys(lt.endings).length):0;
 return [{done:brawls>0,p:`Brawl ${brawls} แมตช์ · ร่าง ${un}/${all.length}`},{done:hx>=6,p:`คืน ${Math.min(hx,5)}/5${hx>=6?' · จบแล้ว':''}`},
  {done:kdE>0,p:`บทที่ ${X.kd1.ch||0}/6 · ฉากจบ ${kdE}/11`},{done:ltE>0,p:`องก์ ${lt.act||1}/4 · ชื่อคืน ${lt.reunion||0}/40`},{done:(q5.held||0)>=(q5.tot||58)||!!q5.end,p:q5.tot?`ตื่น ${q5.held}/${q5.tot} · ส่งปากกา ${q5.vig||0} ครั้ง`:'ยังไม่เริ่ม'}]}
function storyDash(){const body=document.getElementById('arBody');if(!body||!document.getElementById('mRecap')||body.querySelector('.sq-bar'))return;const g=body.querySelector('.mv-g');if(!g)return;
 const Qs=storyQ();const L=['PCM Game','he.exe','Kardia','ด้ายสุดท้าย','หมึกสุดท้าย'];
 const bar=document.createElement('div');bar.className='sq-bar';bar.innerHTML=Qs.map((q,i)=>`<span class="${q.done?'ok':''}"><i>${q.done?'●':'○'}</i><b>Q${i+1}</b><small>${L[i]}</small></span>`).join('<u></u>');g.parentNode.insertBefore(bar,g);try{tallySlot(bar)}catch(e){}
 [...g.querySelectorAll('.mv-s')].forEach(h=>{const m=/^Q(\d)/.exec(h.textContent.trim());if(!m)return;const k=+m[1]-1,q=Qs[k];
  const pi=[null,0,0,2,3][k];const prev=pi!=null&&!Qs[pi].done&&!q.done;h.insertAdjacentHTML('beforeend',`<span class="sq-p">${q.done?'✅ ':''}${q.p}${prev?` · 💡 แนะนำเล่น Q${pi+1} ก่อน`:''}${k===1?' · เรื่องคู่ขนาน':''}</span>`)})}

/* ✨ foil card viewer — tilt + holo, flip for back */
function foilKind(p){const n=p.name||'';if(n===GRADER)return'ink';if(n===TALLY)return'paper';if(p.superS)return'dark';if(p.secret&&/exe|▢|#5\d/.test(n+(p.real||'')))return'glitch';if(base(n)!==n)return'form';if(p.secret||p.cat==='ลับ')return'secret';return'std'}
function fvIdx(n){const L=Object.keys(typeof FAM_OF!=='undefined'?FAM_OF:{}).filter(x=>FAM_OF[x]!==x).sort();const i=L.indexOf(n);return i<0?[...n].reduce((a,c)=>a+c.charCodeAt(0),0):i}
function fvSty(n){const i=fvIdx(n),h=Math.round(i*137.508)%360,h2=(h+40+(i*23)%80)%360;return `--fh:${h};--fh2:${h2};--fa:${(i*47)%180}deg;--fz:${160+(i*61)%240}%`}
function foilOpen(p){if(!p)return;const k=foilKind(p),st=(()=>{try{return stars(p.name)}catch(e){return 0}})();
 let cls={ic:'',n:''};try{const r=brClassOf(p);cls=BR_CLS[r]||cls}catch(e){}let hp=0;try{hp=brHP(p)}catch(e){}let g='';try{g=gradeO(p.ov)}catch(e){}
 const b=base(p.name),riv=RIV27[b],syn=SYN27[b];const fn=x=>esc((x||'').split(' ')[0]);
 const title=p.real&&!p.pcm?p.real:(p.pcm&&p.real?p.name:'');const L=typeof LABELS!=='undefined'?LABELS:['','','','',''];
 const pros=(p.notes&&p.notes.pros||[]).slice(0,3);const KL={std:'HOLO',form:'FORM · RAINBOW',secret:'SECRET',ink:'GRADER · RED INK',paper:'PAPER FOX',glitch:'#59 · GLITCH',dark:'NIGHT'};
 const o=document.createElement('div');o.className='fo-ov';o.innerHTML=`<div class="fo-sc"><div class="fo-c fo-${k}${k==='form'?' fp'+(fvIdx(p.name)%6)+' fb'+(Math.floor(fvIdx(p.name)/6)%3):''}${st>=3?' fo-gold':''}" style="${k==='form'?fvSty(p.name):''}" tabindex="0" aria-label="การ์ด ${esc(p.name)} แตะเพื่อพลิก">
 <div class="fo-in"><div class="fo-f fo-front"><div class="fo-ph"><img src="${p.img}" alt=""></div>
  <div class="fo-top"><b>${esc(p.pcm&&p.real?p.real:p.name)}</b><span>${hp?'HP '+hp:''}</span></div>
  ${title?`<div class="fo-t">${esc(title)}</div>`:''}
  <div class="fo-bt"><span>${cls.ic||''} ${esc(cls.n||'')}</span><span class="fo-g">${esc(g)} <small>${(p.ov||0).toFixed(1)}</small></span></div>
  <div class="fo-k">${KL[k]}${st?' · '+'⭐'.repeat(st):''}</div><i class="fo-holo"></i><i class="fo-glare"></i></div>
 <div class="fo-f fo-back"><h4>${esc(p.name)}</h4>${(p.s||[]).map((v,i)=>`<div class="fo-st"><span>${esc(L[i]||'')}</span><u><i style="width:${Math.max(0,Math.min(10,v))*10}%"></i></u><b>${(+v).toFixed(1)}</b></div>`).join('')}
  ${riv?`<p>⚔️ คู่ปรับ · <b>${fn(riv)}</b></p>`:''}${syn?`<p>♥ คู่หู · <b>${fn(syn)}</b></p>`:''}
  ${pros.length?`<ul>${pros.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}<div class="fo-k">PCM Game · CLASS 49</div><i class="fo-holo"></i><i class="fo-glare"></i></div></div></div>
 <p class="fo-h">เอียงเครื่องหรือลากเพื่อดูประกาย · แตะเพื่อพลิก</p><button class="fo-x" aria-label="ปิด">✕</button></div>`;
 document.body.appendChild(o);const c=o.querySelector('.fo-c');let fl=0,rx=0,ry=0,tx=0,ty=0,raf=0,live=1,drag=0,moved=0,sx=0,sy=0;
 const set=(x,y)=>{tx=Math.max(-1,Math.min(1,x));ty=Math.max(-1,Math.min(1,y))};
 const loop=()=>{if(!live)return;rx+=(tx-rx)*.12;ry+=(ty-ry)*.12;if(!drag&&!gy){tx*=.97;ty*=.97}c.style.setProperty('--rx',(ry*-16).toFixed(2)+'deg');c.style.setProperty('--ry',(rx*20+(fl?180:0)).toFixed(2)+'deg');c.style.setProperty('--mx',(50+rx*45*(fl?-1:1)).toFixed(1)+'%');c.style.setProperty('--my',(50+ry*45).toFixed(1)+'%');c.style.setProperty('--d',Math.min(1,Math.hypot(rx,ry)).toFixed(3));raf=requestAnimationFrame(loop)};
 let gy=0;const ori=e=>{if(e.beta==null)return;gy=1;set((e.gamma||0)/25,((e.beta||0)-45)/25)};
 try{if(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==='function')DeviceOrientationEvent.requestPermission().then(r=>{if(r==='granted')addEventListener('deviceorientation',ori)}).catch(()=>{});else addEventListener('deviceorientation',ori)}catch(e){}
 c.addEventListener('pointerdown',e=>{drag=1;moved=0;sx=e.clientX;sy=e.clientY;try{c.setPointerCapture(e.pointerId)}catch(_){}});
 c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();if(drag){if(Math.hypot(e.clientX-sx,e.clientY-sy)>8)moved=1}if(drag||e.pointerType==='mouse')set(((e.clientX-r.left)/r.width-.5)*2,((e.clientY-r.top)/r.height-.5)*2)});
 c.addEventListener('pointerup',()=>{drag=0;if(!moved){fl^=1}});c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fl^=1}});
 const shut=()=>{live=0;cancelAnimationFrame(raf);removeEventListener('deviceorientation',ori);o.remove()};o.querySelector('.fo-x').onclick=shut;o.addEventListener('click',e=>{if(e.target===o||e.target.classList.contains('fo-sc'))shut()});
 set(.5,-.3);requestAnimationFrame(()=>o.classList.add('on'));loop()}
V27.foil=foilOpen;
(function(){const st=document.createElement('style');st.textContent=`
.fo-ov{position:fixed;inset:0;z-index:2147482000;background:rgba(4,3,10,.88);display:grid;place-items:center;opacity:0;transition:opacity .25s}.fo-ov.on{opacity:1}
.fo-sc{display:flex;flex-direction:column;align-items:center;gap:12px;perspective:1100px;width:100%;padding:16px}
.fo-c{--rx:0deg;--ry:0deg;--mx:50%;--my:50%;--d:0;width:min(78vw,330px);aspect-ratio:63/88;cursor:pointer;touch-action:none;outline:none;transform:scale(.6) rotateY(200deg);transition:transform .7s cubic-bezier(.2,.9,.25,1.1)}
.fo-ov.on .fo-c{transform:none}
.fo-in{position:relative;width:100%;height:100%;transform-style:preserve-3d;transform:rotateX(var(--rx)) rotateY(var(--ry))}
.fo-f{position:absolute;inset:0;border-radius:16px;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;padding:12px;display:flex;flex-direction:column;color:#fff;background:linear-gradient(160deg,#28324a,#11141f);border:6px solid #c8cdd8;box-shadow:0 20px 50px rgba(0,0,0,.6)}
.fo-back{transform:rotateY(180deg);font-size:13px;gap:4px}
.fo-ph{position:relative;flex:1;border-radius:10px;overflow:hidden;border:2px solid rgba(255,255,255,.5);box-shadow:inset 0 0 0 1px rgba(0,0,0,.4)}.fo-ph img{width:100%;height:100%;object-fit:cover;display:block}
.fo-top{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-top:8px}.fo-top b{font-size:17px;line-height:1.15}.fo-top span{font-weight:700;color:#fca5a5;white-space:nowrap}
.fo-t{font-size:12px;opacity:.8;font-style:italic}
.fo-bt{display:flex;justify-content:space-between;margin-top:4px;font-size:13px}.fo-g{font-weight:800;color:#fde68a}.fo-g small{font-weight:400;opacity:.8}
.fo-k{margin-top:6px;font-size:10px;letter-spacing:.12em;opacity:.65;text-align:center}
.fo-back h4{margin:0 0 6px;font-size:15px}.fo-st{display:grid;grid-template-columns:76px 1fr 30px;gap:6px;align-items:center}.fo-st u{height:6px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden}.fo-st u i{display:block;height:100%;background:linear-gradient(90deg,#60a5fa,#f472b6)}.fo-st b{text-align:right}
.fo-back p{margin:6px 0 0}.fo-back ul{margin:6px 0 0;padding-left:18px;opacity:.85}.fo-back .fo-k{margin-top:auto}
.fo-holo,.fo-glare{position:absolute;inset:0;pointer-events:none;border-radius:10px}
.fo-glare{background:radial-gradient(circle at var(--mx) var(--my),rgba(255,255,255,.55),rgba(255,255,255,.08) 35%,transparent 60%);mix-blend-mode:overlay;opacity:calc(.35 + var(--d)*.65)}
.fo-holo{background:repeating-linear-gradient(115deg,#ff007366 0%,#fffb0066 7%,#00ff8466 14%,#00e1ff66 21%,#a200ff66 28%,#ff007366 35%);background-size:300% 300%;background-position:var(--mx) var(--my);mix-blend-mode:color-dodge;opacity:calc(.15 + var(--d)*.5);filter:brightness(.9) contrast(1.4)}
/* classmate: foil only on the photo frame area */
.fo-c.fo-std .fo-front .fo-holo{-webkit-mask:linear-gradient(#000 0 50%,transparent 85%);mask:linear-gradient(#000 0 50%,transparent 85%)}
.fo-c.fo-form .fo-f{border-color:#e9d5ff}.fo-c.fo-form .fo-holo{opacity:calc(.22 + var(--d)*.38);mix-blend-mode:soft-light;background-image:radial-gradient(circle,#fff 0 1px,transparent 1.6px),repeating-linear-gradient(115deg,#ff0073 0%,#fffb00 7%,#00ff84 14%,#00e1ff 21%,#a200ff 28%,#ff0073 35%);background-size:18px 18px,300% 300%}
.fo-form[class*=fp] .fo-f{border-color:hsl(var(--fh) 80% 70%);box-shadow:inset 0 0 0 3px hsl(var(--fh2) 70% 55% / .6),0 0 18px hsl(var(--fh) 80% 50% / .35)}
.fo-form[class*=fp] .fo-k{color:hsl(var(--fh) 90% 75%)}
.fb1 .fo-holo{mix-blend-mode:overlay!important}.fb2 .fo-holo{mix-blend-mode:hard-light!important;opacity:calc(.16 + var(--d)*.3)!important}.fp0 .fo-holo{background-image:radial-gradient(circle,#fff8 0 1px,transparent 1.6px),linear-gradient(var(--fa),transparent 30%,hsl(var(--fh) 90% 70%) 45%,hsl(var(--fh2) 90% 60%) 55%,transparent 70%)!important;background-size:14px 14px,var(--fz) var(--fz)!important}
.fp1 .fo-holo{background-image:repeating-linear-gradient(var(--fa),hsl(var(--fh) 90% 85%) 0 6px,hsl(var(--fh) 80% 60%) 6px 12px,hsl(var(--fh2) 80% 70%) 12px 18px)!important;background-size:var(--fz) var(--fz)!important}
.fp2 .fo-holo{background-image:radial-gradient(circle at 30% 70%,hsl(var(--fh) 90% 60%),transparent 45%),radial-gradient(circle at 70% 30%,hsl(var(--fh2) 90% 60%),transparent 45%)!important;background-size:var(--fz) var(--fz)!important}
.fp3 .fo-holo{background-image:repeating-linear-gradient(var(--fa),hsl(var(--fh) 80% 75%) 0 2px,transparent 2px 9px),linear-gradient(115deg,hsl(var(--fh) 70% 45%),hsl(var(--fh2) 80% 80%),hsl(var(--fh) 70% 40%))!important;background-size:auto,var(--fz) var(--fz)!important}
.fp4 .fo-holo{background-image:repeating-radial-gradient(circle at 50% 50%,hsl(var(--fh) 85% 70%) 0 3px,hsl(var(--fh2) 85% 80%) 3px 7px,transparent 7px 12px)!important;background-size:var(--fz) var(--fz)!important}
.fp5 .fo-holo{background-image:conic-gradient(from var(--fa),hsl(var(--fh) 90% 65%),hsl(var(--fh2) 90% 70%),hsl(var(--fh) 90% 65%))!important;background-size:var(--fz) var(--fz)!important}

.fo-c.fo-secret .fo-f{border-color:#a78bfa;background:linear-gradient(160deg,#2a1748,#0d0718)}.fo-c.fo-secret .fo-holo{background-image:repeating-radial-gradient(circle at var(--mx) var(--my),#a855f766 0 8px,#22d3ee55 8px 16px,#f472b655 16px 24px);opacity:calc(.25 + var(--d)*.55)}
.fo-c.fo-ink .fo-f{border-color:#b91c1c;background:linear-gradient(160deg,#2a0b0b,#0f0505)}.fo-c.fo-ink .fo-holo{background:repeating-linear-gradient(-28deg,transparent 0 22px,#ef444488 22px 25px,transparent 25px 40px),radial-gradient(circle at var(--mx) var(--my),#f8717180,transparent 55%);mix-blend-mode:screen;opacity:calc(.3 + var(--d)*.6)}.fo-c.fo-ink .fo-g{color:#fca5a5}
.fo-c.fo-paper .fo-f{border-color:#efe6d3;color:#3b2a1c;background:#f3ece0 repeating-linear-gradient(45deg,transparent 0 9px,rgba(120,90,60,.06) 9px 10px)}.fo-c.fo-paper .fo-holo{background:linear-gradient(115deg,transparent 30%,#ffd9a866 45%,#ffffffaa 50%,#ffd9a866 55%,transparent 70%);background-size:250% 250%;mix-blend-mode:soft-light}.fo-c.fo-paper .fo-g{color:#b91c1c}.fo-c.fo-paper .fo-st u{background:rgba(0,0,0,.1)}
.fo-c.fo-glitch .fo-f{border-color:#334155;background:#05070b}.fo-c.fo-glitch .fo-holo{background:repeating-linear-gradient(0deg,rgba(0,255,170,.12) 0 2px,transparent 2px 4px);mix-blend-mode:screen;opacity:.7}
@keyframes foG{0%,92%{filter:none;transform:none}93%{filter:hue-rotate(90deg) saturate(3);transform:translateX(-4px)}95%{filter:invert(1);transform:translateX(3px)}97%{filter:none;transform:skewX(6deg)}}
.fo-c.fo-dark .fo-f{border-color:#1e1b2e;background:linear-gradient(160deg,#1a0f2e,#000)}.fo-c.fo-dark .fo-holo{background:radial-gradient(circle at var(--mx) var(--my),#7c3aed88,transparent 50%),repeating-conic-gradient(from 0deg at var(--mx) var(--my),#00000000 0 10deg,#4c1d9555 10deg 12deg)}
.fo-c.fo-gold .fo-f{border-color:#fbbf24;box-shadow:0 0 0 2px #92400e,0 0 30px rgba(251,191,36,.5),0 20px 50px rgba(0,0,0,.6)}
.fo-h{margin:0;color:rgba(255,255,255,.6);font-size:12.5px}
.fo-x{position:absolute;top:14px;right:14px;width:44px;height:44px;border-radius:12px;border:0;background:rgba(255,255,255,.12);color:#fff;font-size:18px;cursor:pointer}
#foilBtn{}
@media (prefers-reduced-motion:reduce){.fo-c{transition:none}.fo-c.fo-glitch .fo-ph img{animation:none}}`;document.head.appendChild(st)})();
try{const a=document.querySelector('.acts');if(a&&!document.getElementById('foilBtn')){const fb=document.createElement('button');fb.id='foilBtn';fb.textContent='✨ การ์ดฟอยล์';fb.onclick=()=>{try{foilOpen(ALLP().find(p=>p.i===cur)||RGP.find(p=>p.i===cur)||(typeof view!=='undefined'?view:[]).find(p=>p.i===cur))}catch(e){}};a.insertBefore(fb,a.firstChild)}
 const sg=document.getElementById('stage');sg&&sg.addEventListener('click',e=>{if(e.target.closest('.fam-tabs,button,a,.fam-lock'))return;const cd=e.target.closest('.card');if(!cd)return;try{foilOpen(ALLP().find(p=>p.i===cur)||RGP.find(p=>p.i===cur)||(typeof view!=='undefined'?view:[]).find(p=>p.i===cur))}catch(_){}})}catch(e){}

/* 🦊 Tally 3D slot (story menu) — unlocked after Q3 Pen ending / meeting Tally */
function tallyOK(){const X=ext();const sh=LSg('g49_shared',{});return !!((X.kd&&X.kd.pen)||sh.tally||(X.lt&&Object.keys(X.lt).length))}
function tallySlot(bar){const ok=tallyOK();const d=document.createElement('button');d.type='button';d.className='tl-slot';
 d.innerHTML=ok?`<img src="img/t/x54.jpg" alt=""><span><b>🦊 แทลลี่</b><small>จิ้งจอกกระดาษ · ดูแบบ 3D</small></span><i>3D</i>`:`<span class="q">?</span><span><b>🔒 ???</b><small>มีบางอย่างนับอยู่ในความมืด · จบ Q3 เพื่อปลดล็อก</small></span>`;
 d.disabled=!ok;d.onclick=tallyView;bar.parentNode.insertBefore(d,bar.nextSibling)}
function tallyView(){if(!document.querySelector('script[data-mv]')){const sc=document.createElement('script');sc.type='module';sc.dataset.mv=1;sc.src='https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js';document.head.appendChild(sc)}
 const o=document.createElement('div');o.className='tl-ov';o.innerHTML=`<div class="tl-box"><button class="tl-x" aria-label="ปิด">✕</button>
 <model-viewer src="${/github\.io|localhost|127\.0/.test(location.host)?'img/tally.glb':'/_blob/c2fc06aca0bc2a4dfca5686891c943e0'}" alt="แทลลี่ จิ้งจอกกระดาษ" camera-controls auto-rotate auto-rotate-delay="0" rotation-per-second="18deg" shadow-intensity="1" exposure="0.95" interaction-prompt="none" camera-orbit="35deg 72deg auto"><div slot="progress-bar" class="tl-ld">กำลังพับกระดาษ…</div></model-viewer>
 <p class="tl-n">แทลลี่ · TALLY</p><p class="tl-q">"ฉันวางปากกาไม่เป็น เธอสอนฉันได้ไหม"</p><small>ลากเพื่อหมุน · บีบเพื่อซูม</small></div>`;
 document.body.appendChild(o);const sh=()=>o.remove();o.querySelector('.tl-x').onclick=sh;o.onclick=e=>{if(e.target===o)sh()};
 const mv=o.querySelector('model-viewer');mv.addEventListener('load',()=>{const l=o.querySelector('.tl-ld');l&&l.remove()})}
(function(){const st=document.createElement('style');st.textContent=`.tl-slot{display:flex;align-items:center;gap:10px;width:100%;margin:-4px 0 14px;padding:8px 12px;border-radius:14px;border:1px solid rgba(240,153,60,.35);background:linear-gradient(90deg,rgba(240,153,60,.14),rgba(255,255,255,.03));color:inherit;font:inherit;text-align:left;cursor:pointer}
.tl-slot img{width:46px;height:46px;border-radius:10px;object-fit:cover}.tl-slot .q{width:46px;height:46px;border-radius:10px;display:grid;place-items:center;background:rgba(0,0,0,.4);font-size:22px;opacity:.6}.tl-slot span{flex:1}.tl-slot b{display:block}.tl-slot small{opacity:.7;font-size:12px}.tl-slot i{font-style:normal;font-weight:700;font-size:12px;padding:3px 8px;border-radius:8px;background:rgba(240,153,60,.3)}.tl-slot:disabled{cursor:default;border-color:rgba(255,255,255,.1);background:rgba(255,255,255,.03)}
.tl-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(5,3,8,.85);display:grid;place-items:center;padding:16px}
.tl-box{position:relative;width:min(520px,100%);border-radius:20px;padding:14px;background:radial-gradient(ellipse at 50% 75%,#4a2414,#120b09 70%);text-align:center;color:#f2ecdc}
.tl-box model-viewer{width:100%;height:min(62vh,440px);--poster-color:transparent;background:transparent}
.tl-x{position:absolute;right:10px;top:10px;z-index:2;width:40px;height:40px;border-radius:12px;border:0;background:rgba(0,0,0,.45);color:#fff;font-size:16px;cursor:pointer}
.tl-ld{position:absolute;inset:0;display:grid;place-items:center;font-size:14px;opacity:.75}.tl-n{margin:6px 0 2px;font-weight:600;letter-spacing:.08em}.tl-q{margin:0 0 4px;font-style:italic;opacity:.8}.tl-box small{opacity:.5}`;document.head.appendChild(st)})();
try{MENU_GROUPS.story.ids=MENU_GROUPS.story.ids}catch(e){}

/* patch notes */
try{PN_LIST.unshift({v:'2.7',d:'11 ธ.ค. 2569',ic:'🧬',t:'ร่าง · เควสต์ · Grader · Team Brawl',tag:['battle'],l:[
 '🧬 ร่างลับทุกร่างย้ายไปอยู่บนการ์ดของเพื่อนคนนั้น กด ⇄ เพื่อสลับร่าง · ร่างที่ยังไม่ได้แสดง 🔒 พร้อมเควสต์ · การ์ดจำร่างที่เลือกล่าสุด',
 '🆕 13 ร่างใหม่: ซานต้า ภูดิศ · กำนัน หฤษฎ์ · ตัวตลก พชร · นักมายากล คุณานนท์ · White King ภูมิพัฒน์ · จอมเวทสายฟ้า ปัณณธร · HR สิรภพ · Game Master บุญกัญจน์ · Shaolin อิทธิพัทธ์ · Grader รัญชน์ · ดีว่า พรหมพิริยะ · Titan ดุลยวัต · นักมวย นที',
 '🟥 Grader รัญชน์: ค่าพลังสูงกว่าตัวที่แรงที่สุดในเกมเสมอ · ปลดล็อกได้หลังทำทุกอย่างครบ · รอที่ Tower ชั้น 20',
 '📜 กระดานเควสต์: ทุกร่างได้จากเควสต์ (ร่างรหัสใช้รหัสได้เหมือนเดิม) · 🌟 ร่างทดลองฟรีวันละ 1 ร่าง · ⭐ Mastery 10/30/75 ชัยชนะ',
 '✨ ปลดล็อกร่างแล้วมีฉากเปิดตัวของตัวเอง',
 '⚔️🤝 ทุกคนใน 58 คนมีคู่ปรับ 1 คนและคู่หู 1 คน · ร่างทุกร่างได้คู่ปรับ/คู่หูตามเจ้าของ · มีท่าพิเศษเมื่อเจอกัน · บอทไล่ตีคู่ปรับและอยู่ใกล้คู่หู',
 '🆚 หน้า VS ก่อนเริ่ม Brawl แบบเกมต่อสู้ มีบทพูดโต้กัน (แตะเพื่อข้าม)',
 '👥 Team Brawl 2v2 / 3v3: ลงสนามพร้อมกันทุกลูก แมพใหญ่ ×3.5 กล้องตาม มินิแมพ',
 '🗓️ ปฏิทินคริสต์มาส 1–25 ธ.ค. · วันที่ 7 ได้แมพลานคริสต์มาส',
 '👁️ Tally เข้าแท็บตัวลับ (ได้จากฉากจบ Pen ของ Kardia) · แท็บตัวลับเหลือแค่ตัวที่ไม่ใช่ร่างของเพื่อน',
 '🧵 he.exe เชื่อมกับ Kardia และ ด้ายสุดท้าย']})}catch(e){}
try{PN_LIST.unshift({v:'2.7.1',d:'13 ธ.ค. 2569',ic:'🖋',t:'หมึกสุดท้าย · เมนูเนื้อเรื่อง Q1–Q5 · บทพูดทุกตัว',tag:['story','battle'],l:[
 '🖋 หมึกสุดท้าย (Q5) ใหม่ทั้งเกม: เกมไอเดิลเล่าเรื่องหลัง ด้ายสุดท้าย · เริ่มจากโต๊ะเดียว ปลุกเพื่อนทั้ง 58 คนทีละคน · สายพานความทรงจำยังอยู่',
 '🧭 ส่งเพื่อนออกสำรวจ 3 พื้นที่ใน Kardia · ❓ มีคนหลงได้ ต้องไปตามกลับ (ทีมค้นหา · เรียกชื่อ · ให้แทลลี่นับ) · ⚠️ เหตุการณ์ 4 แบบ · 🕯 เวรยาม + ✨ ความทรงจำ',
 '📖 เมนูเนื้อเรื่องจัดใหม่ตามลำดับ Q1→Q5 พร้อมแถบความคืบหน้าและคำแนะนำลำดับการเล่น · ปุ่ม 📚 เรื่องที่ผ่านมา สรุปทุกเรื่องเท่าที่เล่นถึง',
 '⚔️ เมนูแบทเทิลใหม่: ปุ่ม Brawl / สุ่มสู้เลย · การ์ดเควสต์ ร่างฟรีวันนี้ ปฏิทิน · แท็บกรองหมวด',
 '🆚 ทุกตัวละครมีบทพูดของตัวเอง: เปิดฉาก VS · ระหว่างสู้ (น็อก / เลือดน้อย / อัลติ) · ตอนชนะ · ตอนแพ้ · บทพูดขึ้นที่มุมล่างของสนาม',
 '👥 Team Brawl: เริ่มแบบเห็นทั้งสนาม แตะตัวละครเพื่อซูมตาม แตะอีกครั้งเพื่อซูมออก',
 '🃏 หน้าการ์ดตัวละคร: ร่างทั้งหมดเป็นแท็บด้านบนการ์ด (ร่างที่ล็อกแสดงเควสต์)',
 '💬 แชทโลกล้างอัตโนมัติทุกวัน 00:00 · 🔑 RESETALL ล้างความคืบหน้า v2.7 ด้วย',
 '👁️ he.exe: เอาฉากบั๊กตอนเปิดเกมออก · ความหลอนในเมนูยังอยู่จนกว่าจะเล่นจบ',
 '🗑️ เอาแบนเนอร์นับถอยหลัง Kardia ออกจากหน้าแรก']})}catch(e){}
/* v2.8.0 — Operations · Brawl menu · battle pass · title screen */
try{PN_LIST.unshift({v:'2.8.0',d:'19 ธ.ค. 2569',ic:'🎖️',t:'ปฏิบัติการ 49 · เมนู Brawl ใหม่ · ซีซันพาส · หน้าไตเติลใหม่',tag:['battle'],l:[
 '🎬 หน้าไตเติลใหม่: โต๊ะอุปกรณ์แบบ 2.5D ขยับตามการเอียงเครื่อง · แท็บเล็ตเปิดแฟ้มเพื่อนรุ่น 49 ทีละคน · การ์ดตัวละครจริงบนโต๊ะ · มีทั้งแนวตั้งและแนวนอน',
 '🗳️ เมนู Brawl ใหม่ รวม 7 โหมดไว้ที่เดียว: Skirmish (ชื่อใหม่ของ Brawl เดิม) · Team Brawl · Survival · Daily Challenge · Tournament · Boss Rush · ปฏิบัติการ 49',
 '🎖️ ปฏิบัติการ 49 (Operations) โหมดใหม่: คลังอาวุธ 338 ชิ้นจาก 7 ภาค (MW2019–MW4 · Cold War · BO6 · BO7) · นักสู้สายยิงใช้ได้ทุกปืน · ปืนพก/ลอนเชอร์เป็นอาวุธรอง · สายประชิดเลือกอาวุธประชิด 43 แบบ · เรียงตามเกม/ดาเมจ/ระยะ และค้นหาได้',
 '🔫 อาวุธแต่ละประเภทเล่นต่างกัน: Burst ยิงชุด · Bullpup วิ่งไว · 7.62 กระแทกถอย · Belt-fed ต้องหมุนลำกล้องก่อนยิง · Anti-materiel ยิงทะลุที่กำบัง · โล่กันด้านหน้า · ปืนพกยิงตอนรีโหลด · Gunsmith อุปกรณ์เสริม 75 ชิ้น · อาวุธร้ายแรง/ยุทธวิธี/Field Upgrade 25 แบบ · คาโม',
 '🧱 สนาม Operations ใหญ่ขึ้น: 1v1 ×1.6 · 2v2 ×2.2 · 3v3 ×3 พร้อมมินิแมพ · ที่กำบัง 6 วัสดุ (ไม้ · กระสอบทราย · คอนกรีต · เหล็ก · กระจก · ถังระเบิด) พังแล้วเหลือเศษชะลอการเดิน · กระสุนและรีโหลด · คอมโบทีม · กล้อง NV',
 '⚡ EMP เห็นชัดขึ้น: คลื่นกระแทก · จอดับวูบ · ฝั่งที่โดนจอมืดมีสัญญาณรบกวน มินิแมพดับ ใช้อุปกรณ์/สกิล/อัลติไม่ได้ 6 วิ',
 '◆ เพิร์กใหม่ 5 อย่าง (เกราะกันสะเก็ด · เลือดเย็น · สปรินต์ · ตื่นตัว · ใจแข็ง) และเฉพาะ Operations อีก 6 · XP อาวุธได้จากทั้ง Skirmish และ Operations',
 '⚔️ Brawl: 12 โหมด (ยึดพื้นที่ · S&D · ยึดธง และอื่นๆ) · สตรีค 13 แบบ (UAV · EMP …) · Sonar Pulse บนแมพมืด · หอนาฬิกาแมพเคลื่อนที่ · เพิร์ก 3 ชั้น + ความถนัด · AI หาทางเดิน แบ่งบทบาท',
 '🎟️ ซีซันพาสใหม่: แถบความคืบหน้าในหน้าแรก · ภารกิจรายวัน/รายสัปดาห์ · XP จากทุกโหมด · ทุกระดับได้การ์ดพร้อมของ Brawl หรือโปรไฟล์ (แบนเนอร์ VS · ป้ายชื่อ · เอฟเฟกต์ K.O. · ฉายา · กรอบบัตร) · แท็บล็อกเกอร์',
 '🎨 หน้าตาใหม่โทนเดียวกันทั้งเกม · ภาพเมนูใหม่ (Brawl · Operations · Auto Battle · เวรวุ่น 49 · Dorm Manager) · ภาพแผนที่ใหม่ 30 แมพ',
 '⚡ เปิดเกมเร็วขึ้น: หน้าโหลดขึ้นทันที · ฟอนต์ไม่บล็อกการแสดงผล · แคชไฟล์ในเครื่อง อัปเดตครั้งต่อไปโหลดเฉพาะส่วนที่เปลี่ยน',
 '🐛 แก้หน้าแรกว่างเปล่า · ปุ่มย้อนกลับในตั้งค่า · ภาพเมนูขึ้นภาพเก่าก่อน · สีใบหน้าบน iPhone · เอาพาสในการ์ด 49 ออก (ย้ายไปซีซันพาส)']});
/* v3.0 — engine update: Realism Night Operations · Brawl destruction & arena variants · new-engine groundwork */
try{PN_LIST.unshift({v:'3.0',d:'22 ธ.ค. 2569',ic:'🌙',t:'อัปเดตเอนจิน · Realism ปฏิบัติการกลางคืน · Brawl สนามพังได้ + สภาพสนาม',tag:['battle'],l:[
 '🌙 Realism แผนที่ใหม่ "ด่านเรดาร์ยามค่ำ": ค่ายทหารกลางคืน มีอาคารบัญชาการ ค่ายทหาร โรงจอดรถ หอยาม และเครื่องปั่นไฟ · รองรับทั้ง 8 โหมด (เลือกที่ Quick Match → แผนที่)',
 '👁️ มืดจริงมีผลต่อการเล่น: ไม่มี NVG เห็นศัตรูในที่มืดได้ใกล้ ๆ เท่านั้น · ยืนในที่สว่างจะถูกเห็นไกลขึ้น · ยิงปืนเปิดเผยตำแหน่ง · บอทใช้กฎเดียวกัน',
 '🥽 NVG (อุปกรณ์ยุทธวิธีเดิม) ใช้งานเต็มรูปแบบ: ภาพเขียวแบบกล้องมองกลางคืน เม็ดภาพ ขอบมืด · กดซ้ำเพื่อเปิด/ปิด (แบตเตอรี่ 40 วินาทีบนแมพนี้) · มองทะลุกำแพง/ควันไม่ได้ · แฟลชแบง ระเบิด ไฟจ้า และสปอตไลท์ทำให้ภาพขาวชั่วคราวแล้วค่อยกลับมา',
 '💡 แสงเป็นกลยุทธ์: ยิงตะเกียงให้ดับ · ทำลายเครื่องปั่นไฟเพื่อตัดไฟหลักทั้งด่าน · สปอตไลท์กวาดสนาม ยิงหัวไฟให้ดับได้ · หน้าต่างกระจกแตกได้ กระสุนทะลุต่อ',
 '🎚️ 5 สภาพแสงของแมพกลางคืน: ปกติ · ไฟดับ (เหลือไฟทางออกสีเขียว) · ฉุกเฉิน (ไฟแดงกะพริบ + เสียงเตือน) · สปอตไลท์ · เสียหาย (ไฟกะพริบ ควัน ไฟลุก เศษซาก) · โครงแมพและจุดเกิดเหมือนเดิม',
 '🧱 Brawl สนามใหม่ "ซากกำแพง" พังได้: ไม้ < อิฐ < คอนกรีต < เหล็ก (ยิ่งแข็งยิ่งทน) · ระเบิดทำลายกำแพงได้ · ท่าประชิดและอัลติของตัวละครทุบสิ่งกีดขวางได้ด้วย · พังแล้วเส้นทางและแนวยิงเปลี่ยนจริง',
 '🏥 Brawl แมพ "วอร์ด" มี 6 สภาพสนามให้เลือก (ปุ่ม 🏥 สภาพสนาม): Standard · Ruined · Structural Failure (เสาพังแล้วหลุมขยาย) · Industrial Emergency (ไฟฟ้าช็อต) · Night Operations (ตะเกียงพังได้) · Active Disaster (เศษตก ไฟลุก) · ออนไลน์ซิงก์สภาพสนามให้ทั้งห้อง · ไม่เลือก = วอร์ดแบบเดิม',
 '🔬 เอนจินใหม่ (ทดลอง ยังไม่ใช่ค่าเริ่มต้น): Realism เวอร์ชัน Phaser พร้อม HUD ปุ่มทัชบนมือถือ ระบบเสียงใหม่ และเมนูหยุดเกม/สรุปผล · เปิดผ่านพารามิเตอร์ทดสอบเท่านั้น เกมปกติยังใช้เอนจินเดิม',
 'ℹ️ ยังไม่ผ่านการทดสอบบนเครื่องจริง/ผู้เล่นจริง · พบบั๊กหรือภาพกระตุกบนมือถือแจ้งได้เลย']})}catch(e){}
 PN_LIST.unshift({v:'3.1',d:'22 ธ.ค. 2569',ic:'🗺️',t:'Realism 10 สนาม · ทางลับ · คลังอาวุธ 3D',tag:['battle'],l:[
 '🗺️ Realism มีสนามใหม่ 5 แห่ง: สถานีรถไฟใต้ดิน ด่านชายแดน ย่านเมืองเก่า เหมืองหิน โรงไฟฟ้า · รวมเป็น 10 สนาม เล่นได้ทั้ง 8 โหมด',
 '🌧️ ทุกสนามเลือกสภาพได้อย่างน้อย 4 แบบ เช่น ฝนหนัก พายุฝุ่น ไฟไหม้ ไฟดับ น้ำท่วม · เปลี่ยนทั้งเส้นทาง ที่กำบัง และระยะมองเห็น',
 '🧱 ทางลับพังได้ทุกสนาม · สังเกตสีผนังที่ต่างไปเล็กน้อย รอยต่อ และเสียงกลวงเวลายิงใกล้ๆ',
 '🎯 หน้าเลือกสนามใหม่ มีรูปผังจริงและปุ่มเลือกสภาพสนาม',
 '🔫 คลังอาวุธ 3D ในเมนูหลัก: ดูอาวุธทั้ง 338 ชิ้น หมุนและซูมได้ · บางชิ้นใช้โมเดลตัวแทน และ 113 ชิ้นยังไม่มีโมเดล',
 '👤 หน้าเลือกตัวใหม่เฉพาะสองโหมด: Realism แบบแฟ้มกำลังพล และ Brawl แบบจอประจันหน้า VS · ระบบเลือกและตัวละครเหมือนเดิม',
 '↩️ กดย้อนกลับจากทุกเมนูแล้วกลับหน้าเมนูหลักทันที รวมถึงปุ่มย้อนกลับของมือถือ',
 '🔧 แก้: โหมดค้นหาและทำลายบนสนามกลางคืน แสงและควันกลับมาถูกต้องตั้งแต่รอบที่ 2',
 '⚠️ ทดสอบด้วยบอทและเบราว์เซอร์จำลองเท่านั้น ยังไม่ได้ลองบนมือถือจริง']});
 PN_LIST.unshift({v:'3.1.1',d:'22 ธ.ค. 2569',ic:'📱',t:'แก้ปุ่มสัมผัสใน Realism',tag:['battle'],l:[
 '📱 เอนจิน Phaser (ทดลอง): เดิน เล็ง ยิง รีโหลด สลับปืน และใช้อุปกรณ์ด้วยนิ้วได้แล้ว · ก่อนหน้านี้กดปุ่มไม่ติดเลย',
 '🕹️ ปุ่มจัดใหม่: จอยใหญ่ฝั่งหนึ่ง ปุ่มยิงใหญ่อีกฝั่ง ลากที่ว่างเพื่อเล็งโดยไม่ยิง · ใช้ได้ทั้งแนวตั้ง แนวนอน และคนถนัดซ้าย',
 '🔧 สลับแอป หมุนจอ หรือมีสายเข้า แล้วปุ่มไม่ค้าง (ทั้งสองเอนจิน)',
 '🔧 ป้าย XP ไม่บังจอยระหว่างแมตช์แล้ว (ทั้งสองเอนจิน)',
 '⚠️ ทดสอบบนมือถือจำลองเท่านั้น ยังไม่ได้ลองบนเครื่องจริง']});
 PN_LIST.unshift({v:'3.1.2',d:'22 ธ.ค. 2569',ic:'🔎',t:'ตัวลับใหม่ 3 ร่าง',tag:['battle'],l:[
 '🎧 Shockz กันตพิชญ์: ได้ยินทุกอย่างรอบตัว ลดดาเมจครั้งถัดไปแล้วสวนด้วยคลื่นเสียง · ปลดล็อก: ลง Brawl 20 แมตช์ด้วยกันตพิชญ์',
 '🕶️ Matrix สิริกร: หยุดกระสุนกลางอากาศแล้วยิงคืน · ปลดล็อก: ชนะ Brawl ภายใน 60 วินาทีด้วยสิริกร',
 '🔎 Detective ศิวัจน์: เก็บเบาะแสจากศัตรู แล้วไขคดีทีเดียว · ปลดล็อก: ชนะ Brawl 8 ครั้งด้วยศิวัจน์',
 '🎮 เลือกได้ทั้ง Brawl และ Realism หลังปลดล็อก',
 '↩️ แก้: กดกลับจากเมนูใดก็ตามที่เปิดจากหน้าหลัก จะกลับหน้าหลักในครั้งเดียว ไม่โผล่เมนูแบทเทิลอีก · เมนูแบทเทิลเดิมอยู่ที่ปุ่ม "ทุกโหมด"']});
 PN_LIST.unshift({v:'3.2',d:'22 ธ.ค. 2569',ic:'⚔️',t:'Brawl: ทุกคนสู้ไม่เหมือนกัน',tag:['battle'],l:[
 '⚔️ เปลี่ยนวิธีโจมตีของ 79 ตัวละคร จากเดิมที่ใช้แค่ ยิง ชน ลำแสง เป็น 46 กลไกใหม่ เช่น ดันตู้งานทับ ตีตารางบนพื้น ฟองคำโม้กลืนกระสุน ลำแสงสะท้อนกำแพง',
 '✨ สกิลและอัลติใหม่ 81 ท่า ต่อยอดจากอาวุธของตัวเอง ไม่ใช่ปุ่มดาเมจบวกแช่แข็งเหมือนกันหมด · ซิกเนเจอร์เดิมทุกคนยังอยู่ครบ',
 '🛡️ มีทางแก้ทุกท่า: ตีให้เสียจังหวะตอนชาร์จ ปัดกระสุน พังป้อม พังตู้ และคนที่พุ่งพลาดจะมึนเอง',
 '⚖️ ปรับสมดุลจากการจำลองบอทหลายหมื่นไฟต์ · อัลติเว้นอย่างน้อย 5 วิ และโดนสตันซ้ำติดกันจะสั้นลง',
 '🌐 แก้บั๊ก: Brawl ออนไลน์สองเครื่องอาจเห็นผลไม่ตรงกัน · รีเฟรชหน้าทั้งสองเครื่องก่อนเล่น']});
 PN_LIST.unshift({v:'3.3',d:'23 ธ.ค. 2569',ic:'🏗️',t:'Brawl: สนามใหม่ 5 แห่ง และยกเครื่องสนามเดิมทั้งหมด',tag:['battle'],l:[
 '🏗️ สนามใหม่: ลานอุตสาหกรรม สถานีรถไฟใต้ดิน เมืองเก่า เหมืองหิน โรงไฟฟ้า แต่ละแห่งมีสภาพสนาม 4 แบบ เลือกได้ที่หน้าแผนที่',
 '💥 สนามเดิมทั้งหมดกว้างขึ้น พื้นวาดใหม่ มีที่กำบังตามธีมที่พังได้ · กฎประจำสนามเดิมยังอยู่ครบ',
 '🔴 ที่กำบังบังเลเซอร์และกระสุนป้อมได้ แต่จะค่อยๆ พัง · รถ ควาย และดัมเบลที่วิ่งผ่านชนที่กำบังแตก',
 '🎥 กล้องตามการต่อสู้และซูมให้พอดี มีลูกศรบอกคนที่อยู่นอกจอ',
 '🧭 ตัวละครรู้จักเดินอ้อมกำแพงและหลุม และหลบจุดที่เตือนไว้ (แต่ไม่ทุกครั้ง)',
 '🌐 เล่นออนไลน์: รีเฟรชหน้าทั้งสองเครื่องก่อน ไม่อย่างนั้นสนามจะไม่ตรงกัน']});
 PN_LIST.unshift({v:'3.4',d:'23 ธ.ค. 2569',ic:'👥',t:'Team Brawl 2.0',tag:['battle'],l:[
 '👥 หน้าจอแข่งใหม่ทั้งหมด: คะแนน เวลา และเป้าหมายอยู่บรรทัดบน ทีมคุณสีทอง ▲ คู่แข่งสีแดง ●',
 '🎥 กล้องซูมตามกลุ่มที่กำลังสู้ ตัวละครใหญ่ขึ้นเกือบเท่าตัวบนมือถือ · แตะเพื่อนเพื่อตาม แตะคู่แข่งเพื่อรุม · มีแผนที่ย่อมุมจอ',
 '📱 มือถือแนวตั้ง แนวนอน แท็บเล็ต และคอม จัดหน้าจอคนละแบบ ปุ่มไม่ทับสนาม',
 '🧍 หน้าเลือกตัวใหม่: เห็นสองทีม ข้อมูลตัวที่เลือก และรายชื่อพร้อมกัน',
 '📊 ตารางผลแข่งบอกจำนวนล้ม ช่วย ดาเมจ รับ และฮีล · ของที่ปลดล็อกจะรอให้ดูผลก่อน ไม่เด้งทับ',
 '🛠️ แก้: ปุ่มโฟกัสและรวมพลกดบนแมพใหญ่ไม่ได้ · รีเพลย์บางแมตช์จบไม่เหมือนของจริง']});
 PN_LIST.unshift({v:'3.5',d:'23 ธ.ค. 2569',ic:'🔧',t:'Gunsmith 3D',tag:['battle'],l:[
 '🔧 แต่งปืนแบบ 3D: เข้าจากคลังอาวุธ กด “แต่งปืน” หรือจากหน้าชุดอาวุธของ Operations',
 '🔫 อาวุธครบทั้ง 338 ชิ้นมีโมเดล 3D แล้ว ชิ้นส่วนที่เลือกจะติดบนปืนจริงตามตำแหน่ง · อาวุธสมมติยังเป็นแบบชั่วคราว',
 '📊 เห็นค่าพลังก่อนและหลังแต่ง ตรงกับที่ใช้ในเกมจริง',
 '💾 บันทึกแบบปืนตั้งชื่อได้อาวุธละ 10 แบบ เทียบกันได้ · สลับปืนแล้วชิ้นส่วนไม่หายอีกต่อไป',
 '⚠️ ชิ้นส่วนบางอย่างใส่กับปืนบางกระบอกไม่ได้แล้ว พร้อมบอกเหตุผล · ของที่ใส่ไว้ก่อนหน้านี้ยังใช้ได้จนกว่าจะถอด']});
 PN_LIST.unshift({v:'3.6',d:'23 ธ.ค. 2569',ic:'🎯',t:'สนามยิงมุมมองบุคคลที่หนึ่ง',tag:['battle'],l:[
 '🎯 กด “ลองยิง” ในคลังอาวุธหรือ Gunsmith เพื่อถือปืนที่แต่งไว้จริงๆ เล็งผ่านศูนย์ที่ติด ยิง บรรจุ และสลับปืน',
 '🔭 ศูนย์ทุกแบบมีภาพเล็งของตัวเอง สโคปขยายตามกำลังจริง · ใช้ได้กับปืนและลอนเชอร์ทั้ง 295 ชิ้น',
 '🔫 โหมดยิงและความเร็วยิงตรงกับในเกม ท่าบรรจุต่างกันตามชนิดปืน · ดูภาพช้าได้']});
 PN_LIST.unshift({v:'3.7',d:'23 ธ.ค. 2569',ic:'💡',t:'แสงและเงาของปืนสมจริงขึ้น',tag:['battle'],l:[
 '💡 ปืนทุกกระบอกมีเงาจริงระหว่างชิ้นส่วน ศูนย์ เลเซอร์ และรางดูติดกับปืนจริงๆ ไม่ลอย',
 '🔩 ผิวเหล็ก พลาสติก ยาง และไม้ต่างกันชัด มีรอยกัด รอยสึก และลายไม้',
 '🥁 แก้ทิศแม็กกาซีนแบบดรัมทุกกระบอก: หน้ากลมหันไปทางปากลำกล้องเหมือนของจริง',
 '🎛️ ปุ่ม “ปรับแสง” ในคลังอาวุธ: ไฟหลัก ไฟเสริม ไฟขอบ ทิศไฟ และคุณภาพ · เครื่องช้าจะลดคุณภาพให้เอง']});
 PN_LIST.unshift({v:'3.8',d:'23 ธ.ค. 2569',ic:'🔍',t:'ตรวจอาวุธแบบเฉพาะตัว 338 ชิ้น',tag:['battle'],l:[
 '🔍 อาวุธทั้ง 338 ชิ้นมีท่าตรวจของตัวเอง ถอดแม็ก ง้างรังเพลิง เปิดโม่ เช็คสายกระสุน และอาวุธประชิดก็ถือดูได้แล้ว',
 '🟡 ถอดแม็กแล้วเห็นกระสุนทีละนัดเท่าที่เหลือจริง',
 '🎬 ปุ่ม “ตรวจปืน” ในคลังอาวุธ: หยุดภาพ เลื่อนดูทีละช่วง หมุนกล้อง ซูม ปรับกระสุน และเทียบบิลด์',
 '🧤 มือใหม่ขยับนิ้วได้ทุกข้อ · ยิงหรือเล็งเพื่อเลิกตรวจได้ทันที']});
 PN_LIST.unshift({v:'3.9',d:'23 ธ.ค. 2569',ic:'🔫',t:'โมเดลใหม่ 118 ชิ้น · ปืนกลเปิดฝาบรรจุ',tag:['battle'],l:[
 '🔫 อาวุธ 118 ชิ้นที่เคยใช้โมเดลชั่วคราวมีโมเดลของตัวเองครบแล้ว ชื่อและค่าพลังเหมือนเดิม',
 '📖 หน้าโมเดล 3D ในคลังอาวุธบอกว่าอิงรูปทรงจากปืนจริงรุ่นไหน หรือออกแบบขึ้นใหม่',
 '📦 ปืนกลสายพานเปิดฝาก่อนบรรจุ: เปลี่ยนกล่องกระสุน วางสายบนราง แล้วปิดฝา',
 '🔧 ปืนบางกระบอกเปลี่ยนรูปทรง ของแต่งที่ใส่ไม่ได้แล้วจะถูกถอดออกพร้อมแจ้งให้รู้']});
 PN_LIST.unshift({v:'3.10',d:'23 ธ.ค. 2569',ic:'🗳️',t:'Brawl อ่านง่ายขึ้น · แก้บั๊กในสนาม',tag:['battle'],l:[
 '👹 ป้าย BOSS และวงแดงอยู่บนตัวบอสแล้ว เดิมลอยไปอยู่อีกที่',
 '🔢 ตัวเลขดาเมจ ชื่อสกิล และหลอดเลือดไม่ทับกันแล้ว ดาเมจถี่ๆ รวมเป็นตัวเลขเดียว',
 '📱 การ์ดสองฝั่งอยู่ระดับเดียวกัน ปุ่มช่วยเหลือย้ายออกจากสนาม บันทึกการต่อสู้อ่านได้เต็มบรรทัด',
 '🖥️ จอใหญ่ สนามใหญ่ขึ้น บันทึกอยู่ด้านขวา',
 '🔣 สัญลักษณ์สกิลและสถานะใหญ่ขึ้น มือถือรุ่นเก่าที่ไม่มีบางสัญลักษณ์จะเห็นตัวแทนแทนช่องว่าง']});
 PN_LIST.unshift({v:'3.11',d:'23 ธ.ค. 2569',ic:'🎯',t:'ศูนย์เหล็กเฉพาะของแต่ละปืน',tag:['battle'],l:[
 '🎯 ปืน 233 กระบอกมีศูนย์เหล็กตามแบบของตัวเอง ไม่ใช้วงกลมแบบเดียวกันทั้งหมดแล้ว รูเล็ง บาก ดรัมหมุน บันได แท่งไฟเบอร์ และเม็ดบนลูกซอง',
 '👁️ ภาพตอนเล็งมาจากโมเดล 3D จริง ศูนย์หน้าและหลังตรงกัน ไม่มีวงกลมวาดทับจอ',
 '🔧 คลังอาวุธ → ศูนย์เหล็ก: ดูข้าง หลัง หน้า และเล็งจริง ปืนที่มีรางหรือปืนพกเปลี่ยนชุดศูนย์ได้ ค่าพลังเท่าเดิม',
 '🔭 ใส่กล้องแล้วศูนย์แบบพับจะพับลงเอง',
 '🔫 ศูนย์หน้าของปืนกลสูงขึ้นเท่าศูนย์หลัง เดิมเล็งแล้วปืนเอียง']});
 PN_LIST.unshift({v:'3.12',d:'23 ธ.ค. 2569',ic:'🧤',t:'มือใหม่ทั้งหมด · รีโหลดทำใหม่',tag:['battle'],l:[
 '🧤 มือและแขนใหม่ นิ้วงอทีละข้อ ข้อมือและข้อศอกขยับจริง นิ้วกำแนบผิวปืนแต่ละกระบอก',
 '🔄 รีโหลดใหม่สำหรับไรเฟิล ปืนกลมือ ปืนพก ลูกซองบรรจุทีละนัด และปืนกลสายกระสุน แม็กเปล่าหลุดตกพื้นจริง แม็กใหม่ถูกหยิบขึ้นมาเสียบและตบให้เข้าที่',
 '✋ ปืนตระกูล HK ตบคันรั้ง ตระกูล AR กดปลดลูกเลื่อน',
 '🪖 AK ตอนกระสุนหมดมีท่าเฉพาะ 6 แบบ กดตัวล็อกแม็กแล้วโยกออก หรือใช้แม็กใหม่กระแทกแม็กเก่าให้หลุด เกี่ยวหน้าแล้วโยกหลังเข้าล็อก มือซ้ายอ้อมไปดึงคันรั้งด้านขวา',
 '🔁 ถ้าสลับปืนก่อนดึงคันรั้ง กลับมาแล้วต้องดึงให้เสร็จก่อนจึงยิงได้',
 '⚖️ ปืนหนักขยับช้ากว่าและแกว่งตามแรงมือ ปืนเบาไวกว่า',
 '🖐️ สนามยิง → ถุงมือ: ถุงมือเต็ม เปิดนิ้ว หรือมือเปล่า 4 สีผิว']});
 PN_LIST.unshift({v:'3.13',d:'23 ธ.ค. 2569',ic:'🎯',t:'ลูกเลื่อน ศูนย์เล็ง และไรเฟิลบรรจุทีละนัด',tag:['battle'],l:[
 '🔩 ดึงคันรั้งด้วยทั้งฝ่ามือ พอปล่อยมือลูกเลื่อนดีดกลับเอง ปืน HK ตบคันรั้งด้วยฝ่ามือ',
 '🪖 Mosin, Kar98k, K31, SKS, Remington 700: ใช้ศูนย์เหล็กหรือศูนย์เล็ก บรรจุด้วยคลิปกระสุน · ติดกล้อง ต้องใส่ทีละนัด กดยิงเพื่อหยุดใส่กลางคันได้',
 '🔭 เปลี่ยนศูนย์แล้วกล้องเดิมถูกถอดออกจริง (G36, MG36, AUG, P90, G11, Carbon 57)',
 '👁️ แก้ศูนย์ M16A3 ที่บังตา ศูนย์ลอยของ AR-57 และ P50 และนิ้วที่บังศูนย์ของปืนไม้',
 '🧲 Bizon จับแม็กทรงกระบอกถูกวิธี · ไม่มีกระสุนโผล่นอกแม็กแล้ว']});
 PN_LIST.unshift({v:'3.14',d:'23 ธ.ค. 2569',ic:'📦',t:'สนามยิง: เก็บแม็ก ประกบคู่ ตัว L · ปืนโมเดลใหม่',tag:['battle'],l:[
 '📦 แม็กแต่ละอันจำจำนวนกระสุนของตัวเอง ถอดแม็กที่ยังมีกระสุนแล้วเก็บเข้ากระเป๋า หยิบกลับมาใช้ได้อีก · จำนวนกระสุนของทุกแม็กอยู่มุมขวาบน',
 '🤝 ประกบคู่: ถือแม็กใหม่แนบแม็กเก่า ดึงออกพร้อมกันแล้วเลื่อนอันใหม่เข้า',
 '📐 ตัว L: ถือแม็กสองอันเป็นรูปตัว L แล้วหมุนมือให้แม็กใหม่ตั้งขึ้น',
 '⚙️ ปุ่มเทคนิค (H) เลือกท่าเองหรืออัตโนมัติ · เก็บแม็ก (N) · บรรจุเร็ว ทิ้งแม็กเก่า (G) · เติมแม็ก',
 '🔁 บรรจุค้างไว้แล้วสลับปืน แม็กและกระสุนไม่หาย',
 '🔫 ปั้นใหม่ตามรูปจริง: Uzi, MP5, SCAR-L, SCAR-H, OTs-9 Kiparis, P50, P90, AR-57, LC10']});
 PN_LIST.unshift({v:'3.15',d:'23 ธ.ค. 2569',ic:'🔫',t:'ปืนปั้นใหม่ตามรูปจริง · ปืนกลเปิดฝาใส่สายกระสุนใหม่',tag:['battle'],l:[
 '🔫 ปั้นใหม่ 32 แบบ เช่น FAMAS, AUG, Tavor, F2000, Vector, AA-12, UMP, MP7, G36, FAL, Glock, M1911, Desert Eagle, Makarov, M60, M249, PKM, MG 34, Barrett M82, CheyTac M200',
 '🎞️ ปืนกล: กระสุนเรียงเป็นสายจริงจากกล่องถึงถาดป้อน ไม่ทะลุตัวปืนแล้ว',
 '🖐️ บรรจุปืนกล: เปิดฝา ถอดกล่อง ใส่กล่องใหม่ ดึงสายกระสุนพาดถาด แล้วตบฝาปิด · กระสุนหมดจะดึงคันรั้งก่อน',
 '☝️ นิ้วชี้พาดข้างโครงปืน แตะไกเฉพาะตอนเล็งหรือยิง',
 '🤝 ปืนพกจับสองมือแน่นขึ้น ไม่ลอยห่างหลังสลับปืน']});
 PN_LIST.unshift({v:'3.16',d:'23 ธ.ค. 2569',ic:'🔊',t:'เสียงปืนใหม่ทั้งคลัง · สตูดิโอเสียง',tag:['battle'],l:[
 '🔊 ปืนทุกกระบอกมีเสียงยิงของตัวเอง ตามกระสุน ความยาวลำกล้อง และกลไก ยิงซ้ำแต่ละนัดไม่เหมือนกัน',
 '🤫 ท่อเก็บเสียงแต่ละแบบเสียงต่างกัน กระสุนที่เร็วกว่าเสียงยังได้ยินเสียงแหวกอากาศ',
 '🔁 เสียงบรรจุตรงกับภาพ: ปลดแม็ก แม็กเข้าที่ ลูกเลื่อน สไลด์ ตบคันรั้ง ฝาปืนกล สายกระสุน · ขัดจังหวะแล้วเสียงหยุดทันที',
 '🧤 ได้ยินมือแตะปืน กระสุนขยับในแม็ก สายสะพาย และฝีเท้าตอนวิ่ง',
 '🎚️ สตูดิโอเสียงในสนามยิง: เลือกอาวุธ สลับเทียบ เปลี่ยนสถานที่ ระยะห่าง และปรับความดังแต่ละส่วน']});
 PN_LIST.unshift({v:'3.17',d:'23 ธ.ค. 2569',ic:'🎯',t:'กระสุนตรงตามปืนจริง · ลูกซองแต่ละกระบอกทำงานไม่เหมือนกัน',tag:['battle'],l:[
 '🎯 ตรวจความจุปืนทั้ง 295 กระบอก แก้ 143 กระบอกที่เคยใช้เลขกลาง ๆ เช่น 30 นัด ทั้งในช่างปืนและโหมด Realism',
 '🧰 กระสุนในปืน กระสุนในรังเพลิง และกระสุนสำรองแยกกันชัดเจน รีโหลดตอนยังเหลือนัดในรังเพลิงจะได้เพิ่มอีก 1 นัด',
 '🔫 ลูกซองแบบปั๊ม กึ่งอัตโนมัติ อัตโนมัติ คานเหวี่ยง ลูกโม่ และสองลำกล้อง ยิงต่างกันจริง DP-12 Echo 12 และ Warlord ยิงได้ 2 นัดต่อการปั๊ม 1 ครั้ง',
 '💥 Akita เลือกยิงทีละลำกล้องหรือลั่นพร้อมกันสองลำกล้องได้ SPAS-12 สลับไปปั๊มเองได้',
 '🤲 รีโหลดลูกซองหักลำใหม่หมด: ปลอกที่ยิงแล้วเท่านั้นที่ออก นัดที่ยังไม่ยิงอยู่ที่เดิม ใส่ทีละลำกล้อง และหยุดกลางคันได้',
 '🧪 โมเดลใหม่ Warlord และ HDR ตามภาพจริง Warlord มีหลอดกระสุนใสสองข้าง เห็นกระสุนที่เหลือทุกนัด เปิดฝาบนใส่ทีละข้าง',
 '👆 นิ้วชี้วางตรงไกพอดีทุกกระบอก และแนบเหนือโกร่งไกตอนไม่ยิง',
 '🔦 เลเซอร์และไฟฉายใช้ได้จริง: เห็นลำแสงกับจุดบนเป้า ไฟฉายส่องสว่างจริงทั้งในสนามยิงและโหมด Realism ปิดไฟสนามลองได้',
 '🔎 ท่าตรวจปืนแก้ใหม่: ดูรังเพลิงจากด้านที่ถูกต้อง ปืนกลเปิดฝาบนดูสายกระสุนโดยไม่ถอดกล่อง และแขนสองข้างไม่ทะลุกัน',
 '⚡ บรรจุเร็วทำใหม่ (ปุ่ม “บรรจุเร็ว ทิ้งแม็ก” หรือปุ่ม G): แม็กเก่าหลุดทิ้งทันที แม็กใหม่ตามขึ้นมาเลย ปืนที่ปลดด้วยคันจะใช้แม็กใหม่กระแทกแม็กเก่าออก ส่วนสไนเปอร์แบบเก็บแม็กจะตั้งปืนขึ้นก่อนเปลี่ยน',
 '🔄 ลูกโม่ ปืนยิงลูกระเบิด RPG หน้าไม้ และปืนแม็กบน/แม็กข้าง ได้ท่าบรรจุใหม่ทั้งหมด มือจับลูกจริงทุกจังหวะ ลูกซองบรรจุเร็วได้ทีละสองนัด',
 '😮‍💨 ยิงยาวแล้วแขนล้า ปืนสั่นเล็กน้อย และบางครั้งใส่แม็กพลาดแล้วต้องใส่ซ้ำ (ไม่มีผลกับความแม่น ปิดได้ที่ปุ่ม “แขนล้า”)',
 '🔥 ยิงในที่มืด แสงปากกระบอกจะสว่างวาบทั้งห้อง ปืนเก็บเสียงแทบไม่เห็นแสง สายกระสุนปืนกลขยับทุกนัด',
 '🔧 AS VAL และ ZRG-20 ทำโมเดลใหม่ · แก้เสียงปืนหายตอนหยุดเพลง',
 '🔁 ช่อง “แพลตฟอร์ม” ใน Gunsmith: เปลี่ยนปืนเป็นรุ่นอื่นในตระกูลเดียวกันได้ 11 แบบ (MK18, MK12, M16A4, C7A2, MCX Rattler, G36K, G36C, AK-104, MP5K, Mini Uzi, Mk 20) ไม่กินช่องติดตั้ง',
 '🔫 ปืนรองใส่ชิ้นส่วนได้ 5 ชิ้น (เดิม 3)']});
 PN_LIST.unshift({v:'3.18',d:'24 ธ.ค. 2569',ic:'⌨️',t:'สนามยิง: เล็งพร้อมยิงได้ทั้งเมาส์และคีย์บอร์ด',tag:['battle'],l:[
 '🎯 แก้บั๊กคลิกขวาค้างแล้วคลิกซ้ายไม่ยิง ตอนนี้เล็งกับยิงพร้อมกันได้ทุกแบบ ทั้งเมาส์ คีย์บอร์ด หรือผสมกัน',
 '⌨️ ปุ่มเล็งใหม่ E ยิงด้วย Space หรือ F เปลี่ยนปุ่มเองได้ทุกปุ่มในแท็บ “ตั้งปุ่ม” และเลือกได้ว่าเล็งแบบกดค้างหรือกดครั้งเดียว',
 '🗂️ ปุ่มด้านล่างจัดเป็นแท็บ ปืน / บรรจุ / ท่าถือ / สนาม / ตั้งปุ่ม กดเปิดและกดปิดได้ ไม่บังจออีก',
 '😮‍💨 ใส่แม็กพลาดตอนแขนล้าเห็นชัดขึ้นและเกิดบ่อยขึ้น มีแถบความล้าใต้จำนวนกระสุน มีข้อความบอก และปุ่ม “ลองดูบรรจุพลาด” ในแท็บบรรจุ',
 '🔃 แม็กคู่ (Flip Mag) ทำใหม่: บรรจุครั้งแรกดึงออกมาพลิกใช้อีกด้าน ครั้งต่อไปเป็นท่าบรรจุปกติแล้วใส่แม็กคู่ชุดใหม่ แม็กอีกอันมัดกลับหัวเหมือนของจริง']});
 PN_LIST.unshift({v:'3.19',d:'24 ธ.ค. 2569',ic:'🥽',t:'ปืนใหม่ 58 กระบอก กล้องกลางคืน และแม็กตามปืนจริง',tag:['battle'],l:[
 '🔫 ปืนใหม่ 58 กระบอก เช่น HK416, BFG-50, AWM, MG3, BAR, KSG, Five-seveN, M79, WA2000, Hecate II ทุกกระบอกมีโมเดล ศูนย์ ท่าบรรจุ ท่าตรวจปืน และเสียงของตัวเอง',
 '🔁 แพลตฟอร์มใหม่อีก 29 แบบ รวมเป็น 40 เช่น AK-15, AK-19, MG 42, VSS, L85A2, M27 IAR, M60E6 ไม่กินช่องติดตั้ง',
 '🥽 กล้องมองกลางคืนในสนามยิง (ปุ่ม V หรือแท็บ “สนาม”): ตาเดียว สองตา สี่ท่อ มีท่าหยิบสวมและถอดด้วยมือ ภาพเขียวหรือขาว (REALISM ใช้ค่าเดียวกัน) มีเม็ดรบกวนในที่มืด และจ้าเมื่อเจอแสงแรง',
 '🎯 กล้องขยายใช้หลัง NVG ไม่ได้ ปืนจะเอียงแล้วเล็งด้วยเลเซอร์ IR ส่วนศูนย์จุดแดงและศูนย์เหล็กที่สูงพอยังเล็งได้ตามปกติ Gunsmith บอกไว้ที่ศูนย์ทุกอัน',
 '🌙 REALISM แผนที่กลางคืน: ใส่ NVG แล้วเลเซอร์จะเป็น IR เห็นได้เฉพาะคนที่ใส่ NVG และซูมกล้องขยายไม่ได้จนกว่าจะปิด',
 '📦 แม็กตามปืนจริง: แต่ละกระบอกเลือกได้เฉพาะแม็กที่มีจริง พร้อมบอกจำนวนนัด เช่น M4 มี 20/30/40/60/100 ส่วน PPSh-41 เปลี่ยนจากดรัม 71 เป็นแม็กตรง 35 จำนวนนัดของแม็กขยายบางรุ่นจึงเปลี่ยนไป ของที่ใส่ไว้เดิมยังอยู่',
 '🎨 ผิวปืนใหม่: เหล็กรมดำ พาร์เกอร์ อะโนไดซ์ พอลิเมอร์ ไม้อัด วอลนัต และเบกาไลต์ แยกตามวัสดุจริงของแต่ละกระบอก']});
 PN_LIST.unshift({v:'3.20',d:'24 ธ.ค. 2569',ic:'🚀',t:'จับปืนสมจริงขึ้น: แขน ปุ่มปลดแม็ก และจรวด RPG ทั้งลูก',tag:['battle'],l:[
 '💪 แขนไม่ยืดแล้ว: มือไปได้ไม่ไกลเกินความยาวแขนจริง ถ้าไกลไปปืนจะขยับเข้าหาตัวแทน',
 '🚀 RPG บรรจุทั้งลูก เห็นครบทั้งหัวรบ มอเตอร์ ครีบ ดินส่ง และหาง สอดเข้าลำกล้องแล้วบิดล็อก',
 '🔘 ปืนแม็ก 285 กระบอกมีตัวปลดแม็กที่ขยับจริงก่อนแม็กจะหลุด แยกแบบปุ่มกด คันปลด สลักโยก ตัวปลดท้ายปืน (bullpup) และส้นด้าม',
 '⚡ บรรจุตอนหมดแม็ก: แม็กใหม่เข้าเร็วในจังหวะเดียว ไม่หน่วงแล้ว เวลาที่เหลือไปอยู่ที่การปล่อยลูกเลื่อนหรือดึงคันรั้ง เวลารวมเท่าเดิม',
 '⌨️ กด R สองครั้งติดกัน (หรือแตะปุ่มบรรจุสองครั้ง) = ทิ้งแม็กเก่าเลย กดครั้งเดียว = เก็บแม็ก',
 '🔎 ท่าตรวจปืนไม่มีลำดับซ้ำกันในประเภทเดียวกันแล้ว']});
 PN_LIST.unshift({v:'3.21',d:'24 ธ.ค. 2569',ic:'🔩',t:'ตรวจปืนได้ 4 แบบ: รอบตัวปืน กลไก กระสุน และแม็ก',tag:['battle'],l:[
 '🔩 ตรวจ 2: กลไก — ดึงคันรั้ง ดูรังเพลิง ดูช่องแม็ก เช็คระบบก๊าซและคันบังคับยิง ลำดับท่าต่างกันตามระบบของปืนแต่ละกระบอก',
 '🟡 ตรวจ 3: กระสุน — หยิบขึ้นมาหนึ่งนัด หมุนดูหัวกระสุน ปลอก และจานท้าย ขนาดตามกระสุนจริงของปืนนั้น ดูแล้วเก็บคืน จำนวนกระสุนไม่เปลี่ยน',
 '📦 ดูแม็กตามกระสุนที่เหลือ: แม็กเต็ม เหลือบางส่วน (ชั่งน้ำหนักในมือ) เหลือนัดเดียวในรังเพลิง หมดเกลี้ยงเห็นแผ่นรองกระสุน หรือไม่มีแม็ก',
 '⌨️ กด I ซ้ำระหว่างดูเพื่อไปแบบถัดไป กด M ดูแม็ก บนมือถืออยู่ในแท็บ “ปืน” และเลือกแบบได้ในสตูดิโอตรวจปืน',
 '⚙️ ปืนมีสถานะกลไกจริง: AA-12 กับ BAR ยิงจากลูกเลื่อนเปิด จึงไม่มี +1 ในรังเพลิงแล้ว ส่วน B&T MP9 กับ Colt 633 ได้ +1 เพราะลูกเลื่อนปิด (REALISM ด้วย)',
 '🛠️ แก้ FAMAS Valorisé ที่ใช้กระสุนผิดขนาด และตำแหน่งบรรจุของ SPAS-12']});
 PN_LIST.unshift({v:'3.22',d:'25 ธ.ค. 2569',ic:'✋',t:'มือมีชีวิตขึ้น ปืนขัดข้องได้ และกดปลดแม็กจริงทุกครั้ง',tag:['battle'],l:[
 '👆 บรรจุทุกครั้งนิ้วแตะตัวปลดแม็กจริง แล้วตัวปลดค่อยขยับ: นิ้วชี้กดปุ่มข้างปืน นิ้วโป้งกดปุ่มปืนพก หรือมือที่จับแม็กดันสลักหลังแม็ก',
 '✋ มือไม่กระโดดเปลี่ยนตำแหน่งแล้ว นิ้วเริ่มและหยุดนุ่มไล่ทีละนิ้ว นิ้วชี้บีบไกทุกนัด ขยับจับปืนใหม่เป็นระยะตอนพัก และนิ้วแตะลูกกระสุนจริงในท่าตรวจกระสุน',
 '⚠️ ปืนขัดข้องได้ 8 แบบตามกลไกของปืน เช่น ปลอกคา กระสุนด้าน สายขัด แต่ละแบบมีท่าแก้ของตัวเอง ปุ่มบรรจุจะเปลี่ยนเป็น “แก้ปืน” ปรับความถี่หรือปิดได้ที่แท็บ “บรรจุ” ในสนามยิง',
 '🎖️ REALISM มีตัวเลือก “ปืนขัดข้องได้” ก่อนลงสนาม ปกติปิดไว้',
 '🛠️ แก้บรรจุเร็วแบบเอาแม็กใหม่ปัดแม็กเก่าออก ที่แม็กเก่าหายไปก่อนถูกปัดบนเครื่องที่เฟรมเรตสูง',
 '🔁 เปลี่ยนระบบป้อนกระสุนได้ 7 กระบอกในช่องแพลตฟอร์ม: Bruen Mk9 ใส่แม็ก M4 ที่ช่องด้านซ้าย, 556 Icarus และ Stoner 63 จากสายเป็นแม็ก, Remington 700, Mosin–Nagant, Remington 870 และ SKS เป็นแบบแม็กถอดได้',
 '🎨 ลายปืน 62 ลายใน Gunsmith: ทหาร แทคติคอล พรีเมียม และมาสเตอรีที่เคลื่อนไหวได้ ลงทั้งกระบอกหรือแยกแม็ก ไม่กินช่องติดตั้ง ไม่เปลี่ยนค่าพลัง ใช้ได้ทันที 36 ลาย ที่เหลือปลดด้วยปืนกระบอกนั้นใน REALISM',
 '🧭 เมนูหลักไม่มีปุ่มซ้ำแล้ว เหลือ 5 หมวด: ทุกอย่างที่เล่นได้อยู่ใน PLAY (การ์ด กลยุทธ์ และมินิเกมอยู่การ์ด MORE MODES) ภารกิจรวมกับซีซันพาส และ “ของฉัน · เควสต์” รวมบัตรประจำตัว เหรียญ Codex และทบทวนความรู้',
 '🔫 Hyeon Burst ปั้นใหม่ตามภาพอ้างอิง เป็นปืนแม็กอยู่หลังด้าม (ช่องพานท้าย ด้าม และใต้ลำกล้องปิดตามทรงใหม่ ของที่ใส่ไว้เดิมยังใช้ได้)']});
 PN_LIST.unshift({v:'3.23',d:'25 ธ.ค. 2569',ic:'🏃',t:'โหมดใหม่ ARENA FPS ยิงมุมมองบุคคลที่หนึ่ง',tag:['battle'],l:[
 '🏃 ARENA FPS อยู่ใน PLAY: วิ่งเร็ว สไลด์ กระโดดต่อเนื่อง ยิงกลางอากาศได้ เล่นกับบอทสูงสุด 11 ตัว ปรับความเก่งได้ 3 ระดับ (ยังไม่มีออนไลน์)',
 '🗺️ 10 สนามที่ออกแบบใหม่สำหรับโหมดนี้ เช่น ลานตู้คอนเทนเนอร์ ดาดฟ้า วิหารทราย หุบผา และสถานีวงโคจรที่ตกได้',
 '🎯 6 โหมด: Free For All, Team Deathmatch, Hardpoint, Kill Confirmed, Gun Game และ Parkour จับเวลา 2 เส้นทาง',
 '🔫 ใช้ปืน ชิ้นส่วน และลายจาก Gunsmith ของตัวละครที่เลือก ค่าพลังของโหมดนี้แยกจาก REALISM และยอดกำจัดนับให้ภารกิจลายปืนด้วย',
 '📱 มือถือเล่นแนวนอน มีจอยซ้าย หันด้วยนิ้วขวา และเลือกให้ยิงเองเมื่อเป้าอยู่กลางจอได้ ส่วนคอมใช้เมาส์ล็อกกลางจอ']});
 PN_LIST.unshift({v:'3.24',d:'25 ธ.ค. 2569',ic:'🤲',t:'มือและแขนมีน้ำหนัก',tag:['battle'],l:[
 '✊ แรงจับเปลี่ยนตามจังหวะ: แน่นขึ้นตอนยิง ตอนเล็ง และตอนมือเดียวถือปืนระหว่างบรรจุ คลายตามลมหายใจตอนพัก',
 '🤚 มือที่กลับมาจับปืนจะบีบแน่นก่อนแล้วค่อยผ่อน และมือหน้าขยับตำแหน่งเล็กน้อยเป็นระยะ กลับเข้าที่ทุกครั้งที่เล็งหรือยิง',
 '💪 ข้อศอกตามปืนช้ากว่าเล็กน้อย แกว่งเลยนิดหนึ่งตอนหยุด และถูกแรงถีบดัน แรงต่างกันตามชนิดปืน',
 '⚡ ตอนยืนนิ่งคำนวณผิวมือใหม่เฉพาะเมื่อขยับจนเห็นได้']});
 PN_LIST.unshift({v:'3.25',d:'25 ธ.ค. 2569',ic:'🎯',t:'ARENA FPS เล็งและยิงแบบใหม่',tag:['battle'],l:[
 '❤️ เลือดใน ARENA FPS เป็น 200 สู้กันได้นานขึ้น สไนเปอร์ยังจบด้วยยิงหัวนัดเดียว',
 '➕ ปืนแต่ละกระบอกมีความแม่นตอนยิงจากสะโพกของตัวเอง ยิงต่อเนื่องแล้วบาน หยุดแล้วค่อยหุบ เดินหรือกระโดดบานขึ้น หมอบแล้วนิ่งขึ้น',
 '🎯 ยกศูนย์เล็งแล้วกระสุนค่อยรวมตามศูนย์ที่ยกขึ้นจริง ไม่แม่นทันทีที่กด เป้าเล็งกลางจอบอกวงกระสุนจริงตลอด',
 '📱 จอสัมผัสมีช่วยเล็งแบบนุ่ม ไม่ล็อกเป้า ไม่ทะลุกำแพง ปรับหรือปิดได้ในตั้งค่า',
 '🤖 บอทเล็งแบบคนขึ้น: ใช้เวลาตอบสนอง ตามเป้าช้ากว่าเดิม พลาดมากขึ้นเมื่อไกลหรือเคลื่อนที่']});
 PN_LIST.unshift({v:'3.26',d:'25 ธ.ค. 2569',ic:'💣',t:'อุปกรณ์ 20 แบบ และเครื่องยิงที่เห็นลูกจริง',tag:['battle'],l:[
 '💣 ARENA FPS มีช่องอุปกรณ์สังหารกับยุทธวิธี เลือกได้ช่องละหนึ่ง: M67, M26, Semtex, Impact, Thermite, Molotov, C4, กับระเบิด, มีดขว้าง',
 '🌫️ ยุทธวิธี 11 แบบ: แสง, มึน, ควันเลือกสีได้, กำแพงควัน, แก๊ส, ตัวล่อ, เสียงฝีเท้าหลอก, Snapshot, เซนเซอร์, EMP และเครื่องรบกวน แต่ละอย่างทำงานไม่เหมือนกัน',
 '🖐️ มือซ้ายหยิบของจากกระเป๋า ดึงสลัก แล้วขว้างจริง กดค้างเพื่อถือไว้ก่อนได้ (G สังหาร · E ยุทธวิธี หรือปุ่มบนจอ)',
 '🚀 เครื่องยิงทั้ง 12 กระบอกยิงลูกที่เห็นบินไปจริง รวม M79 และเลือกเป็นปืนรองใน ARENA FPS ได้ ส่วนเครื่องยิงใต้ลำกล้องยิงได้แล้วด้วยปุ่ม B',
 '🤖 บอทใช้อุปกรณ์ด้วย และโดนควัน แสง กับ EMP เหมือนกัน']});
 PN_LIST.unshift({v:'3.27',d:'25 ธ.ค. 2569',ic:'🧰',t:'ดูอุปกรณ์ 20 แบบใน ARSENAL',tag:['battle'],l:[
 '🧰 ARSENAL มีหมวด “อุปกรณ์” แล้ว หมุนดูโมเดล 3D ของทั้ง 20 แบบ พร้อมคำอธิบายและค่าที่ใช้จริงใน ARENA FPS']});
 PN_LIST.unshift({v:'3.27.1',d:'25 ธ.ค. 2569',ic:'🔧',t:'แก้ ARENA FPS ค้างบนมือถือ',tag:['battle'],l:[
 '🔧 แก้เกมค้างตอนศัตรูอยู่ตรงเป้าเล็ง เกิดเมื่อเปิดยิงอัตโนมัติ (เปิดไว้เป็นค่าเริ่มต้นบนมือถือ)']});
 PN_LIST.unshift({v:'3.28',d:'25 ธ.ค. 2569',ic:'🎯',t:'ศูนย์ทดสอบอาวุธ',tag:['battle'],l:[
 '🎯 ศูนย์ทดสอบใหม่ใน ARSENAL เดินได้ เลนยิงจริง 5 ถึง 120 เมตร ห้องประชิด ลานระเบิด ห้องปิด ทางเดินควัน และห้องอิเล็กทรอนิกส์',
 '🧍 วางเป้าเอง: เหล็ก กระดาษ หุ่น เป้าล้ม เป้าเคลื่อนที่ ปรับระยะ ขนาด ความเร็ว และเกราะ 0 ถึง 3 แผ่น',
 '📊 สถิติสดจากทุกนัดที่ยิง แผ่นวัดแรงถีบเก็บทุกรอย และเทียบชุดแต่งสองแบบโดยไม่แตะชุดที่บันทึก',
 '⏱️ โหมดฝึก 8 แบบ: ความแม่น ปฏิกิริยา ตามเป้า คุมแรงถีบ บรรจุ ระยะไกล หลายเป้า และทดสอบอิสระ',
 '💥 ลองอุปกรณ์ทั้ง 20 แบบ เครื่องยิง 12 แบบ และใต้ลำกล้อง 3 แบบ แล้วดูค่าที่วัดได้เทียบกับค่าที่ตั้งไว้']});
 PN_LIST.unshift({v:'3.29',d:'25 ธ.ค. 2569',ic:'🧤',t:'ท่ามือใหม่ของอุปกรณ์ทุกชิ้น',tag:['battle'],l:[
 '🧤 อุปกรณ์ทั้ง 20 แบบมีท่าหยิบ เตรียม และปล่อยของตัวเอง อุปกรณ์สังหารใช้สองมือและลดปืนลง อุปกรณ์ยุทธวิธีใช้มือเดียว ปืนยังอยู่ในอีกมือตลอด',
 '🔄 สลับปืนหรือยิงก่อนดึงสลักจะเก็บของคืน หลังดึงแล้วจะขว้างออกไปก่อน เวลาปล่อยและดาเมจเท่าเดิม',
 '🎯 ศูนย์ทดสอบมีปุ่มเล่นท่า ภาพช้า ถือดูรอบ ๆ และลองสลับปืนกลางคัน']});
 PN_LIST.unshift({v:'3.29.1',d:'25 ธ.ค. 2569',ic:'🎯',t:'เข้าสนามยิงง่ายและแน่นอนขึ้น',tag:['battle'],l:[
 'เข้าสนามยิงปืนได้จากเมนูหลักและหน้า ARENA FPS โดยตรง ไม่ต้องผ่านคลังอาวุธ',
 'ถ้าโหลดไฟล์หรือเปิดกราฟิกไม่ผ่าน เกมจะลองใหม่ให้เอง ถ้ายังไม่ได้จะบอกสาเหตุพร้อมปุ่มลองใหม่ แทนที่จะเงียบไป']});
 PN_LIST.unshift({v:'3.29.2',d:'25 ธ.ค. 2569',ic:'💥',t:'ARENA: ปรับดาเมจให้เข้ากับเลือด 200',tag:['battle'],l:[
 'สไนเปอร์: โดนหัวหรือช่วงอกนัดเดียวล้ม ต่ำกว่าเอวสองนัด · ลำกล้องใหญ่ (กลุ่ม .50 และ 20 มม.) นัดเดียวล้มทุกจุด',
 'ปืนแม่นปืน: กึ่งอัตโนมัติส่วนใหญ่ 3 นัด หรือหัวบวกตัว · แบบลูกเลื่อนและคานเหวี่ยง 2 นัด หัวนัดเดียว · Kar98k กับ FT300 โดนอกนัดเดียว',
 'ลูกซองแบบปั๊มและหักลำ ยิงประชิดโดนเกือบครบกลุ่มล้มในนัดเดียว · ปืนลูกโม่และแม็กนั่มแรงขึ้น · ปืนพกแบบนัดเดียวโดนอกล้ม',
 'เครื่องยิง: โดนตัวตรง ๆ ล้มทันที · แรงระเบิดแบ่งเป็นชั้นตามระยะ ต่างกันในแต่ละกระบอก ดูตัวเลขได้ในศูนย์ทดสอบ',
 'ปืนเล็กยาว ปืนกลมือ และปืนกลเท่าเดิม · REALISM ไม่เปลี่ยน']});
 PN_LIST.unshift({v:'3.30',d:'25 ธ.ค. 2569',ic:'🏁',t:'ARENA FPS: กติกาแมตช์เต็มรูปแบบ',tag:['battle'],l:[
 'โหมดใหม่: Domination ยึดสามจุด · Search & Destroy วางและกู้ระเบิด แบบรอบ ไม่มีเกิดใหม่กลางรอบ',
 'ตั้งกติกาเองได้: ขนาดทีม เป้าหมาย เวลา รอเกิดใหม่ ยิงโดนเพื่อน กระสุนที่พก ของตก และอาวุธที่ห้ามใช้',
 'กระสุนมีจำนวนจริงทั้งคุณและบอท · บรรจุหนึ่งครั้งเก็บแม็กเดิม กดสองครั้งติดกันทิ้งแม็กลงพื้น เดินกลับไปเก็บคืนได้',
 'ปืนตกเมื่อถูกกำจัด กด F ค้าง (มือถือ: ปุ่มค้างหยิบ) เพื่อหยิบพร้อมชิ้นส่วนและกระสุนที่เหลือ',
 'เปลี่ยนชุดอาวุธกลางแมตช์ด้วยปุ่ม L (มือถือ: ปุ่มชุด) ใช้เมื่อเกิดใหม่ครั้งหน้า ไม่แตะชุดที่บันทึกใน Gunsmith',
 'ตั้งให้ปุ่มยิงยกศูนย์ให้ · ปุ่มเล็งแบบกดค้างหรือกดสลับ · ขนาดตัวเลขบนจอ · มือถือลากปุ่มไปวางเองได้ (ในหน้าพักเกม)',
 'สรุปผลมีดาเมจ งานตามโหมด และผลงานของปืนกับอุปกรณ์แต่ละชิ้น · แก้ปัญหากดเล่นอีกครั้งแล้วเกมหยุดเอง']});
 PN_LIST.unshift({v:'3.31',d:'25 ธ.ค. 2569',ic:'⚖️',t:'ARENA FPS: ปรับสมดุลปืนทุกกระบอก',tag:['battle'],l:[
 'ปืน 388 กระบอกมีดาเมจตามระยะเป็นของตัวเอง ดูตารางได้ในศูนย์ทดสอบ (แผงอาวุธ) หน้าตั้งค่าแมตช์ และหน้าเปลี่ยนชุดกลางแมตช์',
 'ปืนยิงช้าแรงขึ้น ปืนยิงเร็วเบาลง เวลาล้มจึงใกล้กันในประเภทเดียวกัน · ปืนที่คุมง่ายหรือแม็กใหญ่ช้ากว่าเล็กน้อย',
 'ปืนกลมือเด่นระยะประชิด ปืนเล็กยาวเด่นกลาง แบทเทิลไรเฟิลและปืนกลแรงตกช้าสุด ลูกซองเด่นไม่เกินราว 8 เมตร',
 'ปืนแม่นปืนกึ่งอัตโนมัติ: อก 3 นัด ต่ำกว่าเอว 4 นัด · สไนเปอร์นัดเดียวที่อกมีระยะจำกัดตามกระบอก ยิงหัวนัดเดียวเสมอ',
 'สไนเปอร์กึ่งอัตโนมัติ ลูกซองกึ่งอัตโนมัติ และแม็กนั่ม รัวเร็วเกินจริงไม่ได้แล้ว · REALISM ไม่เปลี่ยน']});
 PN_LIST.unshift({v:'3.31.1',d:'25 ธ.ค. 2569',ic:'🔧',t:'แก้ศูนย์ทดสอบและโหมดปืนเปิดไม่ได้',tag:['battle'],l:[
 'แก้ข้อผิดพลาดของเสียงบนเครื่องที่การ์ดเสียงทำงานที่ 48 kHz ซึ่งทำให้ศูนย์ทดสอบ ARENA FPS และการลองยิงเปิดไม่ได้',
 'ต่อไปถ้าเสียงมีปัญหา เกมจะเล่นต่อได้โดยไม่มีเสียงปืน แทนที่จะหยุด']});
 PN_LIST.unshift({v:'3.32',d:'25 ธ.ค. 2569',ic:'📊',t:'สถิติละเอียดของปืนทุกกระบอก (คอมพิวเตอร์)',tag:['battle'],l:[
 'กด “สถิติละเอียด” ในคลังอาวุธหรือ Gunsmith เพื่อดูดาเมจแต่ละส่วนของร่างกาย กราฟตามระยะ การกระจาย ความเร็ว และเวลาบรรจุ',
 'ลากเส้นบนกราฟเพื่อดูค่าที่ระยะไหนก็ได้ · เทียบกับปืนเปล่า แบบที่บันทึก หรือปืนกระบอกอื่น',
 'ใน Gunsmith ชี้ที่ชิ้นส่วนแล้วตัวเลขเปลี่ยนให้เห็นก่อนใส่ · เวลาบรรจุจับจากท่ามือจริง ไม่ใช่ค่าที่ตั้งไว้',
 'ARENA FPS: สะบัดเมาส์ตอนสไลด์แล้วตัวไม่กระชากตามอีก สไลด์ไปตามทางเดิมและค่อย ๆ เปลี่ยนทิศเมื่อลุกขึ้น',
 'ARENA FPS: ยิงระเบิดที่วางหรือเกาะอยู่ (C4, กับระเบิด, Semtex ฯลฯ) ให้ระเบิดได้ ลูกที่อยู่ใกล้กันจะระเบิดต่อกันเป็นทอด',
 'ARENA FPS: ยิงอุปกรณ์แทคติคอลของศัตรู (เซนเซอร์ ตัวล่อ เครื่องส่งเสียง เครื่องรบกวน) ให้พังได้']});
 PN_LIST.unshift({v:'3.33',d:'25 ธ.ค. 2569',ic:'🎯',t:'หันเร็วไม่สะดุด · ลูกซองเล็งแล้วกลุ่มแคบลง · ปลอกกระสุนค้างบนพื้น',tag:['battle'],l:[
 'สะบัดเมาส์แรง ๆ แล้วภาพไม่สะดุด: โหลดฉากทั้งหมดก่อนเริ่ม ปืนไม่เหวี่ยงหลุดจอ และนับการสะบัดครบทุกพิกเซล',
 'ลูกซอง: เล็งผ่านศูนย์แล้วกลุ่มลูกปรายแคบลงราวหนึ่งในสาม (เดิมหนึ่งในห้า) การยิงจากสะโพกเหมือนเดิม',
 'บรรจุพลาดตอนมือล้า มีในปืนที่ใส่ทีละนัดแล้ว: ลูกซอง ปืนลูกโม่ ไรเฟิลลูกเลื่อน แถบกระสุน และ MGL',
 'ปลอกกระสุนกระดอนแล้วค้างบนพื้นราว 25 วินาที รวมของคู่ต่อสู้ที่ยิงใกล้ ๆ',
 'เครื่องยิงมีตารางดาเมจตามระยะแล้ว ทั้งในคลังแสง (PC) หน้าจัดชุด และศูนย์ทดสอบ',
 'ARENA FPS ใช้เพลงจากเพลย์ลิสต์แบทเทิล']});
 PN_LIST.unshift({v:'3.34',d:'25 ธ.ค. 2569',ic:'🎒',t:'ARENA FPS: หน้าจัดชุดอาวุธใหม่ระหว่างแมตช์',tag:['battle'],l:[
 'กด L (มือถือ: ปุ่ม “ชุด”) เปิดหน้าจัดชุดเต็มจอ เห็นปืนจริงแบบหมุนได้ แมตช์ยังเดินอยู่ด้านหลัง',
 'เลือกปืนหลัก ปืนรอง อาวุธประชิด อุปกรณ์สังหารและยุทธวิธี แยกประเภท ค้นหาได้ และเทียบค่ากับกระบอกเดิมก่อนเลือก',
 'แต่งปืนได้ทุกช่องที่ปืนนั้นใส่ได้ บอกผลดีผลเสียจากค่าที่ใช้จริงในโหมดนี้',
 'กด “ใช้ชุดนี้ ตอนเกิดใหม่” แล้วชุดใหม่จะมาเมื่อเกิดครั้งหน้า ไม่เปลี่ยนปืนในมือและไม่เติมกระสุน',
 'บันทึกชุดของตัวเองได้ 10 ชุด ตั้งชื่อ ทำสำเนา ลบ และเปิดจากหน้าก่อนเริ่มแมตช์ได้',
 'อาวุธประชิดในชุด: กด V ค้างเพื่อหยิบ กดอีกครั้งเพื่อเก็บ (มือถือ: กดปุ่ม “สลับ” ค้าง) อาวุธหนักแรงแต่ช้า มีดเร็ว แต่ละแบบระยะเอื้อมไม่เท่ากัน']});
 PN_LIST.unshift({v:'3.35',d:'25 ธ.ค. 2569',ic:'⌨️',t:'ปุ่มใหม่ตั้งเองได้ · Tactical Sprint · ฟาดพานท้าย · ท่าถืออาวุธประชิดใหม่',tag:['battle'],l:[
 'ปุ่มเริ่มต้นใหม่ใน ARENA FPS และศูนย์ทดสอบ: Shift วิ่งเร็ว · Ctrl สไลด์ · C ย่อ · E หยิบ · I ตรวจปืน · Q อุปกรณ์ยุทธวิธี · B โหมดยิง · V ประชิด · X เครื่องยิงใต้ลำกล้อง',
 'ตั้งปุ่มเองได้ทุกคำสั่งในหน้าตั้งค่า ทั้งคีย์บอร์ด ปุ่มเมาส์ และล้อ อย่างละสองปุ่ม ปุ่มซ้ำจะถามก่อนว่าจะสลับหรือถอด',
 'Tactical Sprint: เร็วขึ้น 22% ราว 3 วินาทีแล้วต้องพัก ยกปืนขึ้นข้างหัว ยิงได้ช้ากว่าปกติเล็กน้อย (มือถือ: ดันจอยไปข้างหน้าสุดแล้วดันต่อ)',
 'กด V สั้น ๆ ฟาดด้วยปืน แต่ละประเภทท่าและดาเมจต่างกัน กดค้างหยิบอาวุธประชิด บอทก็ฟาดได้ (มือถือ: ปุ่ม “ฟาด”)',
 'แก้ท่าถืออาวุธประชิดทั้งหมด แขนไม่บังจอแล้ว',
 'เล่นบน PC จะเต็มจอเพื่อกัน Ctrl+W ปิดแท็บ ปิดได้ในหน้าตั้งค่า เบราว์เซอร์ที่ทำไม่ได้จะถามก่อนปิดแท็บแทน']});
PN_LIST.unshift({v:'3.36',d:'25 ธ.ค. 2569',ic:'🧗',t:'ARENA FPS: กระโดดข้ามและปีน',tag:['battle'],l:['วิ่งเข้าหาลัง กำแพงเตี้ย หรือขอบสูง แล้วกด Space: ก้าวขึ้น ข้าม หรือโหนขึ้นตามความสูง','กด Space ค้างไว้ก่อนถึงก็ได้ ตัวจะข้ามเองเมื่อถึง (ปิดได้ในตั้งค่า) ไม่มีอะไรให้ปีนก็กระโดดปกติ','สไลด์เข้าหาของเตี้ยแล้วกดข้าม จะสไลด์ผ่านไปเลย','ระหว่างข้าม มือจับขอบจริง ปืนลดลง ยิงและเล็งไม่ได้ และการรีโหลดถูกยกเลิกโดยกระสุนไม่หาย','มือถือ: ดันจอยเข้าหาขอบแล้วข้ามหรือปีนให้เอง ไม่ต้องกดปุ่ม (ปิดได้ในตั้งค่า) ระหว่างเล็ง ยิง หรือรีโหลดจะไม่ข้ามเอง และปุ่มโดดเปลี่ยนเป็น "ข้าม" หรือ "ปีน"','บอทข้ามและปีนได้ด้วยกติกาเดียวกัน ขึ้นหลังคาที่ไม่ใช่ทางเล่นไม่ได้ทั้งคู่']});
PN_LIST.unshift({v:'3.37',d:'25 ธ.ค. 2569',ic:'🛩️',t:'ARENA FPS: รางวัลต่อเนื่อง 14 แบบ และหน้าจอใหม่',tag:['battle'],l:['เลือกรางวัลได้ 3 จาก 14 แบบก่อนลงสนาม นับจากการกำจัดต่อเนื่องหรือนับจากแต้มก็ได้: UAV, Counter-UAV, Advanced UAV, พัสดุ, เติมกระสุน, พัสดุฉุกเฉิน, ขีปนาวุธ, โจมตีทางอากาศ, ปืนครก, ระบบสกัดระเบิด, ป้อมปืน, ที่กำบัง, เฮลิคอปเตอร์ และ Gunship','คอมพิวเตอร์: กด 3 4 5 (6 สำหรับของจากพัสดุ) · มือถือ: แตะไอคอนใต้แผนที่ย่อ','UAV ส่งคลื่นกวาดบนแผนที่ ศัตรูขึ้นจุดแดงเมื่อคลื่นไปถึงจริง','ขีปนาวุธและ Gunship บังคับเองได้ แต่ตัวเราอยู่ที่เดิมและโดนยิงได้','ศัตรูใช้รางวัลด้วยกติกาเดียวกัน ยิงทำลายได้ เครื่องยิงที่ติดตามเป้า (Javelin, Strela-P, AAROW 109, CIGMA) เล็งค้างราว 1 วินาทีเพื่อล็อก','หน้าจอใหม่ทั้งหมด ปรับความทึบ ขนาด และซ่อนแต่ละส่วนได้ในตั้งค่า กด M ขยายแผนที่','สนามยิงแสดงกระสุนในแม็ก ขนาดแม็ก และแม็กที่เหลือแล้ว','รางวัลเดิมที่ได้เองเมื่อครบ 3 5 8 K.O. ถูกแทนด้วยระบบนี้']});
PN_LIST.unshift({v:'3.38',d:'25 ธ.ค. 2569',ic:'🤸',t:'ARENA FPS: ข้ามและปีนเร็วขึ้น ลื่นขึ้น',tag:['battle'],l:['ของเตี้ยและสูงระดับอก: ข้ามด้วยมือซ้ายมือเดียว ปืนยังอยู่ในมือขวา เร็วขึ้นตามความเร็วที่วิ่งมา ไม่หยุดหน้าขอบ และไม่เสียความเร็ว','ของเตี้ยแต่ยาว เช่น เตียงหรือโต๊ะ: วิ่งเข้าหาแล้วสไลด์ผ่านด้านบน หรือสไลด์เข้าไปได้เลยโดยไม่ต้องกดข้าม','กำแพงสูง: ใช้สองมือเหมือนเดิม ปีนเร็วขึ้นเล็กน้อย','ช่องต่ำ: กดกระโดดตอนวิ่งจะสไลด์ลอดให้','เห็นขาตัวเองตอนสไลด์ และบอทมีท่าข้าม ปีน สไลด์ของตัวเอง','มือถือ: ข้ามเองได้ทันจังหวะตอนวิ่งเร็ว และไม่ข้ามซ้ำโดยไม่ตั้งใจ']});
PN_LIST.unshift({v:'3.39',d:'25 ธ.ค. 2569',ic:'🌐',t:'เล่นเป็นภาษาอังกฤษได้แล้ว (ชุดแรก)',tag:['ui'],l:['ปุ่ม EN / ไทย มุมขวาบนของเมนูหลัก หรือ ตั้งค่า → หน้าจอ → ภาษา','แปลด้วยมือแล้วราว 3,900 ข้อความ: เมนูหลัก ตั้งค่า ARENA FPS สนามยิง คลังอาวุธ Gunsmith REALISM Smash และบางส่วนของ Brawl','เนื้อเรื่อง แฟ้มประวัติตัวละคร แพตช์โน้ต และมินิเกมส่วนใหญ่ยังเป็นภาษาไทย จะทยอยแปลเพิ่ม','Chrome บนคอมเปิด “แปลส่วนที่เหลืออัตโนมัติ” ในตั้งค่าได้ ข้อความที่เครื่องแปลมีเส้นประใต้','เซฟเดิมไม่เปลี่ยน และชื่อคนยังเป็นภาษาไทย']});
PN_LIST.unshift({v:'3.40',d:'25 ธ.ค. 2569',ic:'🔍',t:'แม็กใส มองเห็นกระสุนจริง',tag:['battle'],l:['ปืน 33 กระบอกมีแม็กใสหรือแม็กมีช่องมอง เช่น G36, AUG, SIG 550, P90, CZ EVO 3, AK-12K, UMP45','Glock ใส่แม็กยาวแล้วเป็นแม็กใส','จำนวนนัดที่เห็นคือจำนวนที่เหลือจริง ทั้งในปืน ในมือ และแม็กที่ตกพื้น','เห็นแผ่นดันกระสุนกับสปริงขยับตามจำนวนนัด','ค่าพลัง ความจุ และเวลารีโหลดเท่าเดิม']});
PN_LIST.unshift({v:'3.41',d:'25 ธ.ค. 2569',ic:'🎯',t:'แรงถีบเฉพาะปืนแต่ละกระบอก (ARENA FPS)',tag:['battle'],l:['ปืนทุกกระบอกมีแนวถีบของตัวเอง ทั้งขึ้นและออกข้าง ฝึกคุมได้ เพราะกระสุนไปตามที่เห็นจริง','AK ขึ้นแรงเอียงขวา MP5 นิ่ม MAC-10 ดุ Vector ขึ้นน้อยสุด','ดึงเมาส์หรือนิ้วต้านได้ ปล่อยไกแล้วมุมมองไม่จมลง','ตัวลดแรงถีบ ด้ามจับ พานท้าย และลำกล้องช่วยคนละแบบ มีข้อแลก','สนามยิง: หน้าแรงถีบบอกผลทีละชุดจากรอยกระสุนจริง','ดาเมจและความเร็วยิงเท่าเดิม']});
PN_LIST.unshift({v:'3.42',d:'25 ธ.ค. 2569',ic:'🚀',t:'Javelin พุ่งขึ้นฟ้าแล้วดิ่งใส่เป้า',tag:['battle'],l:['Javelin ดีดขึ้น จุดเครื่อง ไต่ขึ้นฟ้า พลิกหัว แล้วดิ่งลงจากด้านบน','ต้องเล็งค้างจนล็อกเป้าก่อนจึงยิงได้ ล็อกคนได้แล้ว ไม่ใช่แค่เครื่องจักร','ถ้ามีหลังคาบัง จะบินต่ำเข้าหาเป้าแทน','Stormender ไม่ใช้กระสุน ไม่ต้องบรรจุ ไม่มีคูลดาวน์ ยิงคนตรง ๆ ต้องสามครั้ง','โมเดล Stormender ใหม่ตามรูป และปรับโมเดล Javelin']});
PN_LIST.unshift({v:'3.43',d:'25 ธ.ค. 2569',ic:'🏃',t:'ท่าวิ่งเต็มสปีดแยกตามชนิดปืน',tag:['battle'],l:['ไรเฟิลและแบทเทิลไรเฟิลถือมือเดียวชูขึ้น อีกแขนแกว่งตามจังหวะวิ่ง','SMG ถือมือเดียวต่ำชิดตัว ปืนพกถือมือเดียวตามธรรมชาติ','ลูกซอง สไนเปอร์ DMR ปืนกล และเครื่องยิงจรวดถือสองมือ หนักคนละแบบ','อาวุธประชิดมีท่าวิ่งตามชนิด','จังหวะแขนตามความเร็วจริง เล็ง ยิง บรรจุ สไลด์ มือกลับมาจับปืนก่อน']});
PN_LIST.unshift({v:'3.44',d:'25 ธ.ค. 2569',ic:'🔧',t:'Gunsmith ของ ARENA: ช่องเสริม 16 แบบ มีข้อดีข้อเสียทุกชิ้น',tag:['battle'],l:['ชิ้นส่วนใหม่ 45 ชิ้นเฉพาะ ARENA และสนามซ้อม ใส่เพิ่มได้อีก 3 ชิ้นโดยไม่กินช่องหลัก: ประกับ แผ่นรองแก้ม ยางรองไหล่ ชุดไก ลูกเลื่อน ปากแม็ก ขาทราย โช้ก ชนิดลูกปราย ที่เก็บลูก สไลด์ ด้าม พานปืนพก ลูกโม่ เครื่องยิง และด้ามอาวุธประชิด','ชิ้นส่วนเดิม 143 ชิ้นมีทั้งข้อดีและข้อเสียในโหมดนี้ ผลซ้ำแบบเดียวกันได้น้อยลงเรื่อย ๆ และทุกค่ามีเพดาน','หน้าแต่งปืนเทียบ CURRENT → PROPOSED เป็นตัวเลข เขียวคือดีขึ้น แดงคือแลกกับอะไร พร้อมบอกว่าชุดนี้เหมาะกับแนวไหน','ปุ่มจัดชุดให้ 8 แนวทาง คืนชุดเดิม และถอดทั้งหมด','ชุดเก็บเสียงมีผลจริง: บอทที่ยังไม่เห็นใครจะเดินมาดูเมื่อได้ยินเสียงปืน','อัตรายิงจากชิ้นส่วนใน ARENA เปลี่ยนได้ไม่เกิน −12 ถึง +8% ส่วน REALISM เหมือนเดิม']});
PN_LIST.unshift({v:'3.45',d:'25 ธ.ค. 2569',ic:'🛸',t:'FICTIONAL WEAPONS ชุดแรก: 5 จาก 30 กระบอก',tag:['battle'],l:['หมวดใหม่ FICTIONAL ใน ARENA FPS ศูนย์ทดสอบ และ ARSENAL แยกจากปืนจริงชัดเจน ออกแบบเองทั้งหมดโดยผู้ผลิตสมมติ 4 ราย','Hornbill KR6 ไรเฟิลกระสุนไร้ปลอก ไม่มีปลอกดีดออก','Stormcell V ปืนกลมือพลังงาน ยิงค้างนานจะร้อนเกินและต้องรอเย็น','Needlework S7 DMR กระสุนปรับทิศ เล็งค้างให้จับเป้าก่อน ควันและกำบังตัดการจับ','Longwave X9 ไรเฟิลราง ต้องกดค้างชาร์จก่อนยิง','Coupler 12 ลูกซองปั๊มเหล็กรางรถไฟ','ชิ้นส่วนเฉพาะระบบ 17 ชิ้น: เซลล์ เลนส์ ระบายความร้อน หัวปล่อย โมดูลจับเป้า ชุดเร่งแม่เหล็ก','อีก 25 กระบอกกำลังตามมา ส่วน REALISM และปืนจริงทุกกระบอกเหมือนเดิม']});
PN_LIST.unshift({v:'3.46',d:'25 ธ.ค. 2569',ic:'⚡',t:'ปืนสมมติครบ 30 กระบอก',tag:['battle'],l:['เพิ่มอีก 25 กระบอกในหมวด FICTIONAL ครบทุกประเภท ทุกกระบอกมีโมเดล แรงถีบ และชิ้นส่วนของตัวเอง ใช้ได้ใน ARENA FPS และศูนย์ทดสอบ','ปืนพลังงาน 6 กระบอก ใช้เซลล์แทนกระสุน: Stormcell V, Ionfall C11, Sunder L20, Arcspread E6, Lantern E2 ร้อนเกินได้ และ Tidewall W1 ปล่อยคลื่นช้าที่ช็อตคนใกล้ทางผ่าน','Twinrail H2 สลับโหมดยิงเพื่อใช้รางแม่เหล็ก: ชาร์จสั้นแล้วยิงนัดหนักหนึ่งนัด ใช้กระสุนห้านัด','Swarm M6 ออกสามลูกต่อครั้ง และ Switchyard G3 ยิงลูกระเบิดได้สามนัดก่อนบรรจุ']});
PN_LIST.unshift({v:'3.47',d:'25 ธ.ค. 2569',ic:'🎯',t:'Quick Match แบบบุคคลที่หนึ่ง',tag:['battle','ui'],l:['ARENA FPS เป็น Quick Match ของ REALISM แล้ว เข้าได้จาก PLAY › REALISM › Quick Match','Quick Match มุมบนแบบเดิมอยู่ที่ Legacy Mode ในการ์ดเดียวกัน เล่นได้เหมือนเดิมทุกอย่าง','ติดเทป BETA บนการ์ด REALISM','ปืนสมมติสี่กระบอกมีท่าตรวจปืนของตัวเองแล้ว ไม่ซ้ำกับปืนอื่น']});
PN_LIST.unshift({v:'3.48',d:'25 ธ.ค. 2569',ic:'🔧',t:'ปั้นปืนใหม่ + Akita คู่ + เมาส์ลื่นขึ้น',tag:['battle'],l:['ปั้นโมเดลใหม่: Riveter, MX Guardian, Fostech Origin-12, IWI Uzi Pro ทั้งปืนกลมือและปืนพก, Sang 9mm, FTAC Siege, ด้าม Deagle และ Akita ทรงใหม่ที่ออกแบบเอง','เมาส์ที่ส่งข้อมูลเกิน 1000 ครั้งต่อวินาทีไม่ทำให้ภาพกระตุกเพราะงานซ้ำอีก: เกมรวมการขยับแล้วหมุนกล้องครั้งเดียวต่อเฟรม','Akita ใช้แม็กกล่องแปดนัดแล้ว และแปลงเป็น Akita Akimbo ได้: ถือข้างละมือ ใช้สายกระสุน ยิงสลับกัน เล็งผ่านศูนย์ไม่ได้','ดรัมของ Origin-12 แม็กของ Riveter และสายของ Akita Akimbo เห็นลูกปืนลดลงตามที่ยิงจริง','AF2011-A1 ยิงสองนัดพร้อมกัน ตัวเลขกระสุนนับเป็นคู่ ดาเมจรวมต่อครั้งเท่าเดิม','MBA Gyrojet ยิงจรวดลูกเล็กจริง ออกช้าแล้วเร่งขึ้น ต้องเผื่อระยะเป้าที่วิ่ง']});
PN_LIST.unshift({v:'3.49',d:'25 ธ.ค. 2569',ic:'🎯',t:'เลือด 150 + ลูกซองแรงขึ้น + Slug ทุกกระบอก',tag:['battle'],l:['Arena FPS: เลือดทุกคนลดจาก 200 เหลือ 150 ปรับดาเมจปืนทุกกระบอกใหม่ตามนั้น ระเบิด มีด และ killstreak ยังใช้จำนวนครั้งเท่าเดิม','ลูกซองแรงขึ้น: แบบปั๊มและหักลำล้มได้ในนัดเดียวถึงราว 8–10 เมตร แบบกึ่งอัตโนมัติสองนัด และทุกกระบอกยิงได้ไกลขึ้น','Slug ใส่ลูกซองได้ทุกกระบอก: ยิงลูกโดดหนึ่งนัด ไปได้ไกลขึ้นมาก แต่ยิงจากสะโพกแทบไม่โดน เล็งช้าลง และเด้งกว่าเดิม','Akita Akimbo ไม่ต้องบรรจุอีกแล้ว ยิงได้เรื่อยๆ แต่ค้างราว 16 นัดจะร้อนเกิน ต้องรอเย็น 2.6 วินาที']});
PN_LIST.unshift({v:'3.50',d:'25 ธ.ค. 2569',ic:'🔩',t:'Akita แบบใหม่ที่สร้างได้จริง',tag:['battle'],l:['Akita ไม่ใช่ปืนจริง เลยออกแบบใหม่ให้เหมือนปืนที่โรงงานทำได้จริง ทุกชิ้นมีหน้าที่: ระบบแก๊ส แผ่นกันร้อนเจาะรู พานพับ แม็กมีรูนับลูก','Akita Akimbo ใช้ดรัมหันหน้าไปทางปากกระบอก ลูกปรายนอนตามแนวลำกล้องเหมือนของจริง มีฝาครอบทางป้อนสายกระสุนด้านบน','ค่าปืน การปลดล็อก และชุดแต่งเดิมอยู่ครบ']});
PN_LIST.unshift({v:'3.51',d:'25 ธ.ค. 2569',ic:'🎬',t:'หน้าเมนูหลักมีฉากของตัวเองทุกหัวข้อ',tag:['battle'],l:['PLAY, OPERATORS, ARSENAL, PROGRESSION และ SETTINGS มีฉากหลังคนละภาพ ค่อยๆ เปลี่ยนเวลาเลื่อนเมนู ไม่กระพริบ','ภาพขยับตามเมาส์เบาๆ บนคอม มือถือแนวตั้งใช้ภาพตัดพิเศษ และภาพของหัวข้อจะอยู่ต่อระหว่างรอโหลด','ARSENAL บอกปืนที่เปิดดูล่าสุด ภาพโหลดไม่ได้จะกลับไปใช้ฉากเดิมเอง']});
PN_LIST.unshift({v:'3.52',d:'26 ธ.ค. 2569',ic:'🧨',t:'กระสุนพิเศษที่ต่างกันจริง + เมนูหลักกลับไปภาพเดิม',tag:['battle'],l:['Arena FPS: ช่องใหม่ “ชนิดกระสุน” 10 แบบ เช่น Hollow Point, Armor Piercing, Tracer, Subsonic, Incendiary, Duplex, High Explosive ปืนแต่ละกระบอกใส่ได้ตามขนาดกระสุนของมัน','กระสุนทะลุกำแพงบางได้แล้ว แกนแข็งทะลุหนาสุด หลังกำแพงจะเบาลง','ปืนพลังงานของ PCM มีโมดูลกระสุน: ชะงัก แช่แข็งให้เดินช้า ติดไฟ ทะลุ และทำลายเครื่องจักร','ลูกซองเพิ่ม Birdshot, Dragon Breath และ Frag','เมนูหลัก: ไม่ได้เลือกปุ่มไหน ฉากหลังจะกลับไปเป็นภาพโต๊ะเดิม']});
PN_LIST.unshift({v:'3.53',d:'26 ธ.ค. 2569',ic:'🛠️',t:'สนามยิงมีจุดเติมกระสุน + โต๊ะ Gunsmith + ปุ่มออก',tag:['battle'],l:['สนามยิง: เดินไปที่ลังเพื่อเติมกระสุนและระเบิด หรือโต๊ะช่างเพื่อเปิด Gunsmith แล้วกลับมายิงต่อด้วยปืนกระบอกเดิม','สนามยิงบนคอม: กด Esc เปิดแผง มีปุ่ม “ออกจากสนามยิง” อยู่ล่างสุดแล้ว','แม็กหมดแล้วกด R ครั้งเดียวหรือสองครั้งเร็วเท่ากัน','ปืนพลังงาน ปืนแม่เหล็ก และปืนไร้ปลอก ไม่โชว์ลูกทองเหลืองและไม่ดีดปลอกอีก','Arena FPS: ปืนทุกกระบอกแรงขึ้นเล็กน้อย ล้มเร็วขึ้นราว 5–10% ลูกซอง DMR และสไนเปอร์แรงไกลขึ้นแทน']});
PN_LIST.unshift({v:'3.54',d:'26 ธ.ค. 2569',ic:'🤸',t:'Omnimovement: สไลด์และพุ่งหมอบได้ทุกทิศ',tag:['battle'],l:['Arena FPS: วิ่งเร็ว สไลด์ และพุ่งหมอบได้ทุกทิศ หน้าเร็วสุด ข้างช้าลงนิด ถอยช้าสุด','C = ย่อ ถ้าวิ่งอยู่จะสไลด์ · Ctrl = หมอบ ถ้าวิ่งอยู่จะพุ่งหมอบ เปลี่ยนปุ่มได้ในตั้งค่าปุ่ม','มือถือ: ปุ่มย่อแตะครั้งเดียวสไลด์ แตะสองครั้งเร็วๆ พุ่งหมอบ ยืนแล้วกดค้างเพื่อหมอบ','หมอบแล้วปืนเด้งน้อยลง คลานลอดที่ต่ำได้ แต่กลางอากาศยิงไม่ได้ และต้องใช้เวลาลุก','สไลด์ลงเนินไปได้ไกล ขึ้นเนินหยุดเร็ว หิมะลื่นกว่าทราย']});
PN_LIST.unshift({v:'3.55',d:'26 ธ.ค. 2569',ic:'🗺️',t:'ARENA FPS · เก้าสนามใหม่ หน้าโหลด ฉากเปิดตัว และ 10v10',tag:['battle'],l:['สนามเล็กใหม่สามสนาม: CONTAINER CHAOS ลานตู้แคบที่เดินทะลุตู้ได้ · KILLHOUSE โรงฝึกสามเลนมีหอยิง · TEST SITE 09 หมู่บ้านทดสอบริมคลองแห้ง','สนามกลางใหม่: BLACK TIDELINE · IRON DISTRICT · DUSTLINE — สนามใหญ่ใหม่: BREAKWATER · DEAD CITY · COLD FRONT','สนามกลางและใหญ่เล่นได้ถึง 10v10 เลือกที่ช่องขนาดทีม สนามเล็กสูงสุด 6v6','ทุกสนามมีหน้าโหลดของตัวเองและฉากแนะนำก่อนเริ่ม กดข้ามได้ หรือปิดในตั้งค่า','เลือกสนามจากการ์ดภาพ กรองตามขนาดเล็ก กลาง ใหญ่','สนามเล็กใหม่มีประตูเปิดปิดได้ (ปุ่มใช้) กระจกที่แตก และของเบาที่ยิงพังได้','สนามเดิมทุกสนามได้พื้นและฉากหลังใหม่ ผังสนามยังเหมือนเดิม']});
PN_LIST.unshift({v:'3.56',d:'26 ธ.ค. 2569',ic:'🧰',t:'ARENA FPS · อุปกรณ์ใหม่ 18 ชิ้น กระแทกประตู และเมาส์แบบตรง',tag:['battle'],l:['อุปกรณ์สังหารใหม่ 7 ชิ้น: กับระเบิดกระโดด ระเบิดทะลวงผนัง ระเบิดแรงดัน ระเบิดลูกปราย กับระเบิดเพลิง ลำแสงดักทาง และระเบิดล้างอุปกรณ์','อุปกรณ์ยุทธวิธีใหม่ 11 ชิ้น: เครื่องสกัดระเบิด แผ่นกำบัง กล่องกระสุน เข็มกระตุ้น เครื่องจับชีพจร กับไฟฟ้า เครื่องล็อกประตู เครื่องจับการเคลื่อนไหว โดรนต่อสู้ เรดาร์พกพา และชุดพรางตัว','ทุกชิ้นมีวิธีแก้ทาง ดูได้ที่ช่อง “ถูกหยุดด้วย” ในหน้าชุดอาวุธ','วิ่งใส่ประตูแล้วกระแทกเปิดได้เลย คนที่ยืนหลังประตูจะมึน','PC: รับค่าจากเมาส์โดยตรง แก้ภาพกระโดดเวลาสะบัดแรง ปิดได้ในตั้งค่า ความไวอาจรู้สึกต่างจากเดิม','ตั้งค่าใหม่: แสดงเฟรมและความหน่วง']});
PN_LIST.unshift({v:'3.57',d:'26 ธ.ค. 2569',ic:'🌙',t:'ARENA FPS · ทุกสนามเล่นกลางคืนได้',tag:['battle'],l:['เลือกกลางวัน กลางคืน หรือสุ่มเวลา ได้ที่หน้าเลือกสนาม ครบทั้ง 19 สนาม','อยู่ในที่มืดจะถูกบอทมองเห็นยากขึ้น แต่ยิงปืน เปิดไฟฉาย หรือยืนใต้โคมแล้วจะถูกเห็นเหมือนกลางวัน','ยิงโคมไฟให้ดับได้','กล้องกลางคืน: ปุ่ม N บนคอม ปุ่ม NV บนมือถือ · ไฟฉายและเลเซอร์ที่ติดกับปืน: ปุ่ม J','หน้าโหลดมีภาพกลางคืนของทุกสนาม']});
PN_LIST.unshift({v:'3.58',d:'26 ธ.ค. 2569',ic:'🛰️',t:'ARENA FPS · รางวัลต่อเนื่องใหม่ 26 อย่าง',tag:['battle'],l:['รวมทั้งหมด 40 อย่าง เลือกได้ 3 อย่างก่อนเริ่ม นับจากกำจัดต่อเนื่องหรือนับแต้มก็ได้','บังคับเอง: รถสอดแนม รถระเบิด รถติดปืนกล โดรนทิ้งระเบิด และพลปืนบนเฮลิคอปเตอร์','ป้องกัน: ป้อมต่อต้านอากาศยาน ป้อมปืนมีโล่ เสาคลื่นเสียง โดรนคุ้มกัน กล่องเกราะ','จากฟ้า: ลูกปราย กราดยิง เครื่องล่องหน ปูพรม','ระดับสูง: ชุดเกราะหนัก หุ่นสุนัขคู่ หุ่นจู่โจม ฝูงโดรน และดับทั้งสนาม','ทุกอย่างบอกวิธีหยุดไว้ในหน้าเลือก บางอย่างใช้ไม่ได้ในสนามเล็กหรือสนามมีหลังคา','Last Word จบแมตช์ได้ ปิดไว้ก่อน เปิดได้ที่กติกาของแมตช์']});
PN_LIST.unshift({v:'3.59',d:'26 ธ.ค. 2569',ic:'🎯',t:'ARENA FPS · เวลายกเล็งของปืนแต่ละกระบอก',tag:['battle'],l:['ปืนทุกกระบอกมีเวลายกเล็งของตัวเอง จากยืน วิ่ง วิ่งเร็ว สไลด์ พุ่งตัว และหลังสลับปืน','เดินตอนเล็งเร็วช้าต่างกันตามปืน ปืนพกและปืนกลมือคล่อง ปืนกลเบาและสไนเปอร์ช้า','ปืนเบายิงได้ไวขึ้นหลังวิ่งเร็ว ปืนหนักช้าลง','หน้าแต่งปืนเทียบเวลาก่อนและหลังใส่ชิ้นส่วน ตัวเลขตรงกับที่ใช้จริงในเกม']});
PN_LIST.unshift({v:'3.60',d:'26 ธ.ค. 2569',ic:'🧱',t:'ARENA FPS · ปรับสนามเก่าทุกแห่ง และผนังที่พังได้',tag:['battle'],l:['สนามเก่าสิบแห่งเข้าไปข้างในตึกได้แล้ว มีประตู กระจก ทางลัด และของที่ยิงแตก','ผนังบางช่วงร้าวแล้วพังเป็นช่องให้เดินผ่าน ยิปซัมใช้ไม่กี่นัด อิฐต้องยิงนาน คอนกรีตต้องใช้ระเบิด','ถังแดงระเบิดเมื่อโดนยิง','หุบผามีถ้ำพร้อมทางขึ้นหน้าผา ด่านหิมะมีประตูที่ถูกตอกไม้ปิดไว้ ลานตู้เดินเข้าตู้ได้','สนามกลางและใหญ่มีประตู กระจก และผนังอ่อนเพิ่ม','บอทใช้ทางใหม่ที่เปิดออกได้']});
PN_LIST.unshift({v:'3.61',d:'26 ธ.ค. 2569',ic:'🌤️',t:'ARENA FPS · กราฟิกใหม่ ขั้นที่ 1',tag:['battle'],l:['ตึกและตู้มีเงาจากดวงอาทิตย์จริง ในอาคารมืดสว่างตามหน้าต่างและหลอดไฟ','ผิวอิฐ ปูน เหล็ก ไม้ หิน และหิมะมีความนูนและความมันของตัวเอง','ถนนเปียก แอ่งน้ำ หิมะเกาะขอบกำแพง และหมอกต่ำ ตามแต่ละสนาม','คุณภาพภาพหกระดับ และปรับทีละอย่างได้ 18 อย่างในหน้าตั้งค่า','จำกัดเฟรมต่อวินาทีได้ ถ้าเครื่องหน่วงให้ลดระดับลง']});
PN_LIST.unshift({v:'3.62',d:'26 ธ.ค. 2569',ic:'🌧️',t:'ARENA FPS · กราฟิกใหม่ ขั้นที่ 2',tag:['battle'],l:['ตึกมีวงกบ ขอบกำแพง ท่อ และหลอดไฟในห้อง ตู้คอนเทนเนอร์มีเสามุมและกลอนประตู','ท้องฟ้ามีเมฆและดวงอาทิตย์','ฝน หิมะ ฝุ่น และเถ้า ตามแต่ละสนาม ไม่ทะลุหลังคาและปิดได้','ภาพสนามในเมนูถ่ายใหม่ทั้งหมด']});
PN_LIST.unshift({v:'3.63',d:'26 ธ.ค. 2569',ic:'🪖',t:'ARENA FPS · กราฟิกใหม่ ขั้นที่ 3',tag:['battle'],l:['ศัตรูและเพื่อนร่วมทีมเป็นทหารเต็มตัว มีหมวก เสื้อเกราะ ซองแม็ก และชุดตามสนาม สีทีมยังเห็นชัด','เงาคนทอดลงพื้นและกำแพง (บนคอม)','กระสุนโดนเหล็กเกิดประกายไฟ โดนปูนเกิดฝุ่น โดนไม้เกิดเสี้ยน และทิ้งรอยไว้','ระเบิดมีฝุ่น ควันลอยค้าง และรอยไหม้บนพื้น','แขนเสื้อของเรามีลายพราง']});
PN_LIST.unshift({v:'3.64',d:'26 ธ.ค. 2569',ic:'🔧',t:'ARENA FPS · ปืนและอาวุธประชิด',tag:['battle'],u:'both',l:['สลับปืนมีท่าลดกระบอกเดิมและยกกระบอกใหม่ ใช้เวลาราว 0.35 ถึง 1 วินาทีตามน้ำหนัก ยิงไม่ได้จนกว่าจะยกขึ้น (เดิมปืนโผล่มาทันที)','อาวุธประชิด 25 ชิ้นขึ้นรูปใหม่ มีคมเจียร ด้ามเข้ามือ หมุด และโล่โค้ง','พานท้าย ด้าม และไม้รองมือของปืนทุกกระบอกโค้งมน ไม่เป็นแผ่นไม้ตัดตรง','ไกปืนขยับตามนิ้ว ลำกล้องร้อนและมีควันลอยหลังยิงยาว ที่เก็บเสียงร้อนจนเป็นสีแดงคล้ำ ไม่มีผลต่อการยิง','ปืนเปียกฝน มีฝุ่นหรือหิมะเกาะตามสนาม และแห้งเมื่ออยู่ใต้หลังคา','กล้องตั้งแต่ 4 เท่าปรับกำลังขยายได้ตอนเล็ง: หมุนล้อเมาส์ กดปุ่มตรวจปืน หรือปุ่ม × บนมือถือ','ตั้งความสว่างของจุดเล็งได้ในตั้งค่า และเลนส์มีแสงสะท้อน','จบแมตช์แล้วมีฉาก K.O. สุดท้าย ช่วงเด็ด และผู้เล่นดีเด่นสามคน ข้ามได้ และปิดได้ในตั้งค่า','ปืนที่ PCM ออกแบบเองเพิ่ม 6 กระบอก ที่เปลี่ยนตัวเองได้: Estuary R4 Shuttle K2 Taphan B7 Static M3 Relay L5 และ Undertow G1','ภาษาอังกฤษเพิ่มอีกกว่า 3,400 ข้อความ: Brawl ทั้งหมด พาส โปรไฟล์ การ์ดสะสม ฟุตบอล ป้อมปราการ วอร์ด และมินิเกม']});
PN_LIST.unshift({v:'3.65',d:'26 ธ.ค. 2569',ic:'📱',t:'ARENA FPS · ปุ่มบนมือถือจัดใหม่ทั้งหมด',tag:['battle'],u:'R',l:['ปุ่มฝั่งขวาเรียงเป็นวงรอบปุ่มยิง ตรงกลางจอโล่งไว้หันกล้อง ปุ่มที่ใช้ไม่บ่อยย้ายไปอยู่หลังปุ่มจุดสามจุด','ปุ่มหยิบปืนย้ายออกจากที่เล็ง ต้องกดให้โดนปุ่มแล้วค้างไว้ นิ้วที่ลากผ่านหรือปุ่มที่โผล่มาใต้นิ้วไม่หยิบปืนอีกแล้ว ตั้งให้ถามก่อนได้','หนึ่งนิ้วคุมหนึ่งอย่าง นิ้วที่สองแย่งจอยหรือไกปืนไม่ได้ พักเกมหรือสลับแอปแล้วปุ่มไม่ค้าง แตะเร็วกว่าหนึ่งเฟรมก็ยังนับ','หน้าจัดปุ่มใหม่ ลาก ย่อ ขยาย ปรับความทึบ ซ่อน ถนัดซ้าย เก็บได้สามแบบ ลองก่อนลงสนามได้ และไม่ให้บันทึกแบบที่ปุ่มทับกัน','ปุ่มเปลี่ยนโหมดยิง ดูปืน และเปิดไฟ มีบนมือถือแล้ว โดรนทิ้งระเบิดขึ้นลงบนมือถือได้','ปุ่มปรับขนาดตามจอ ตั้งแต่มือถือเล็กถึงแท็บเล็ต ตำแหน่งปุ่มที่เคยจัดไว้เก็บเป็นแบบที่สาม']});
PN_LIST.unshift({v:'3.66',d:'26 ธ.ค. 2569',ic:'🦾',t:'ARENA FPS · การถือและขยับอาวุธ',tag:['battle'],u:'R',l:['ปืนแต่ละกระบอกมีน้ำหนักของตัวเอง จังหวะเดิน การแกว่ง และการคืนตัวหลังยิงต่างกัน ชิ้นส่วนที่ทำให้ยกปืนช้าลงก็ทำให้ปืนแกว่งช้าลงด้วย','ท่าวิ่งแยกตามชนิดปืนเก้าแบบ และปืนขยับตามตอนย่อ หมอบ คลาน สไลด์ กระโดด ลงพื้น และเดินข้าง ตอนคลานปืนพาดแขน กดยิงแล้วยกขึ้นทันที','เครื่องยิงแปดกระบอกบรรจุให้เห็นจริง เปิดท้ายใส่ลูก เปลี่ยนท่อกับแบตเตอรี่ หรือเปลี่ยนเซลล์พลังงาน ใช้เวลาเท่าเดิม','เครื่องยิงใต้ลำกล้องต้องใส่ลูกใหม่หลังยิงทุกนัด 1.55 วินาที (เดิมยิงสองนัดติดกันได้) กดยิงปืนเพื่อหยุดใส่ได้','อาวุธประชิดฟันครั้งที่สองสวนกลับจากอีกด้าน ความเร็วและดาเมจเท่าเดิม']});
PN_LIST.unshift({v:'v3.67',d:'26 ธ.ค. 2569',ic:'◎',t:'ARENA FPS: สัญญาณตอนต่อสู้ใหม่ทั้งหมด',tag:['battle'],u:'R',l:['เครื่องหมายเมื่อยิงโดนมีรูปร่างต่างกัน: โดนตัว ยิงหัว โดนเกราะ เกราะแตก กำจัด และโดนอุปกรณ์ ลูกซองบอกจำนวนเม็ดที่โดน ระเบิดบอกจำนวนคน','ยิงคนที่เพิ่งเกิดและยังกันยิงอยู่ จะไม่ขึ้นเครื่องหมายหลอกอีกแล้ว','ทิศที่โดนยิงมีเส้นเดียวต่อหนึ่งคน แยกหน้า ข้าง หลังด้วยรูปร่าง และหมุนตามที่หันไป เกราะรับแทนเป็นเส้นประสีฟ้า','แถบเกราะแยกจากแถบเลือด บอกเมื่อเกราะแตก และมีเสียงหัวใจไม่กี่ครั้งเมื่อเลือดน้อย','ข้อความตอนกำจัด: รวดกี่คน ล้างแค้น ระยะไกล ประชิดตัว หยุดสถิติศัตรู ในจุดภารกิจ และช่วยกำจัดใคร แต้มเท่าเดิม','รายการกำจัดมีไอคอนอาวุธ ยิงหัว และคนช่วย','เสียงใหม่ของเกมเอง ปรับขนาด สี ความดัง ขอบจอ และลดการกระพริบได้ที่ ตั้งค่า › สัญญาณตอนต่อสู้ สนามยิงใช้ชุดเดียวกัน']});
PN_LIST.unshift({v:'v3.68',d:'26 ธ.ค. 2569',ic:'▣',t:'ARENA FPS: เข้าพื้นที่กับทีม และเรียกรางวัลด้วยอุปกรณ์จริง',tag:['battle'],u:'R',l:['ก่อนเริ่มแมตช์ ทีมเข้าพื้นที่เอง: โรยตัวจากเฮลิคอปเตอร์ มากับรถ กระโดดร่ม หรือเดินเท้า ตามสนาม และจบตรงจุดเกิดจริงของทุกคน เต็มครั้งแรกของแต่ละสนาม ครั้งต่อไปสั้น กดข้ามได้เสมอ','จากมุมมองบุคคลที่สามเข้ามุมมองบุคคลที่หนึ่งในการเคลื่อนกล้องครั้งเดียว: วนไปหลังตัวคุณ ข้ามไหล่ เข้าสู่สายตา แล้วยกปืนขึ้น','รางวัลต่อเนื่องทั้ง 40 อย่างมีอุปกรณ์ในมือ: แท็บเล็ตแผนที่ เครื่องชี้เป้าเลเซอร์ วิทยุ รีโมต ปล่อยโดรนจากมือ สวิตช์ และกล่องที่ถือไปวาง','แท็บเล็ตเลือกจุดบนแผนที่ได้ทั้งสนาม มือถือแตะหรือลากบนจอแท็บเล็ตได้เลย ระเบิดปูพรมหมุนแนวได้','รางวัลถูกใช้เมื่ออุปกรณ์ทำงานเสร็จเท่านั้น เก็บก่อน ตาย เลเซอร์หลุด หรือเรียกไม่ได้ รางวัลยังอยู่','การเรียกใช้เวลา 0.6 ถึง 1.2 วินาที ระหว่างนั้นยิงไม่ได้ กดยิงตอนเก็บอุปกรณ์จะกลับไปที่ปืนทันที','เครื่องหมายตอนกำจัดเป็นขีดเหมือนตอนยิงโดน แต่สีแดง ไม่มีวงกลมแล้ว','ตั้งค่าฉากเข้าพื้นที่ได้: ปิด สั้น เต็มครั้งแรก หรือเต็มทุกครั้ง']});
PN_LIST.unshift({v:'v3.69',d:'26 ธ.ค. 2569',ic:'◈',t:'ARENA FPS: ผู้ประกาศในสนาม พูดจริง 3 เสียง',tag:['battle'],u:'R',l:['ผู้ประกาศแนะนำสนาม โหมด และเป้าหมายก่อนเริ่ม แล้วบอกเหตุการณ์จริงของแมตช์: จุดที่ยึดหรือเสีย ระเบิด รอบ คะแนนนำ ตามหลัง ใกล้ชนะ เวลาที่เหลือ และผลแมตช์','รางวัลต่อเนื่องครบ 40 อย่างมีเสียงบอก แยกของเราและของศัตรู สิ่งที่ศัตรูไม่ควรรู้จะไม่ถูกบอก ถ้ามีอะไรกำลังลงใกล้คุณจะเตือนให้หนีก่อนอย่างอื่น','เลือกได้ 3 เสียง คำพูดต่างกันจริง: ศูนย์บัญชาการ หน่วยจู่โจม และหน่วยพิเศษ','พูดทีละเรื่อง เรื่องสำคัญแทรกได้ เรื่องที่ผ่านไปแล้วจะไม่พูด มีคำบรรยายสองภาษา ปรับความดัง เสียงวิทยุ และความถี่ได้ที่ ตั้งค่า › ผู้ประกาศ','เสียงสร้างด้วยคอมพิวเตอร์ ยังไม่ใช่คนพากย์ อัดเสียงจริงแทนทีละประโยคได้']});
PN_LIST.unshift({v:'v3.70',d:'26 ธ.ค. 2569',ic:'⚠',t:'ARENA FPS: รับมือรางวัลของศัตรูได้จริง',tag:['battle'],u:'R',l:['รางวัลของศัตรู 26 อย่างเตือนเป็นขั้น: อยู่ในพื้นที่ กำลังเข้ามา เล็งคุณอยู่ กำลังลงตรงนี้ กำลังโดนยิง แล้วบอกเมื่อถูกทำลายหรือหมดเวลา ของเล็กที่ยังไม่เห็นและเครื่องล่องหนจะไม่ถูกบอก','ระเบิดที่กำลังลง: นับถอยหลัง ลูกศรชี้ทางออกที่ใกล้ที่สุดพร้อมระยะ อยู่ใต้หลังคาก็ปลอดภัย','จุดอ่อน: ใบพัดหางเฮลิคอปเตอร์ เครื่องยนต์ของเครื่องบิน และด้านหลังของป้อมปืน รถปืน และหุ่น กระสุนเข้าแรงขึ้น 1.5 ถึง 1.9 เท่า','ขีปนาวุธนำวิถีถูกสกัดได้แล้วด้วย Trophy (ใช้ 2 ครั้ง) และ Skyguard หรือยิงตกด้วยปืนเหมือนเดิม','เกิดใหม่จะไม่โดนจุดที่ระเบิดกำลังลง และเลี่ยงหน้าปืนของศัตรู ถ้าเลี่ยงไม่ได้จะกันยิงให้','เจ้าของเครื่องบินรู้ตัวเมื่อถูกล็อก ตั้งค่าได้ที่ เตือนภัยจากรางวัลของศัตรู','แท็บเล็ตเรียกรางวัลหันจอเข้าหาตาแล้ว อ่านแผนที่ได้ชัด ป้ายและเป้าเล็งหลบให้ทั้งบนคอมและมือถือ','เปิดแท็บเล็ตแล้วเรดาร์กวาด 1 ครั้งต่อรางวัล เห็นจุดที่ศัตรูอยู่ตอนนั้นบนจอ 6 วินาที ไม่ตามตัว และใช้ไม่ได้ตอนโดนรบกวนเรดาร์']});
PN_LIST.unshift({v:'v3.71',d:'26 ธ.ค. 2569',ic:'🗡',t:'ARENA FPS: ประชิดตัวโดนจริง',tag:['battle'],u:'R',l:['ฟันหรือกระแทกปืนใส่ศัตรูที่อยู่ใกล้ ตัวเราพุ่งเข้าหาเล็กน้อยเอง ยิ่งไกลยิ่งพุ่งแรง ไกลสุดราว 3 ถึง 4 เมตร อยู่ชิดแล้วไม่พุ่ง','ไม่พุ่งทะลุกำแพง ไม่พุ่งตกหลุม ไม่ตามเลี้ยวมุม กดถอยหลังไว้คือไม่พุ่ง และพุ่งติดกันไม่ได้','แก้บั๊กเดิม: มีดฟันต่ำกว่าจุดที่มองราว 20 องศา ทำให้ฟันคนที่อยู่ตรงหน้าไม่โดน','โดนตอนอาวุธไปถึงตัวจริง ไม่ใช่ตอนกดปุ่ม เล็งเยื้องเล็กน้อยก็ยังโดน ฟันหนึ่งครั้งโดนหนึ่งคนหนึ่งครั้ง ดาเมจและความเร็วเท่าเดิม']});
PN_LIST.unshift({v:'v3.72',d:'26 ธ.ค. 2569',ic:'🎮',t:'ARENA FPS: อุปกรณ์บังคับของจริงสำหรับรางวัล',tag:['battle'],u:'R',l:['รางวัลที่บังคับเอง 7 อย่างมีเครื่องบังคับของตัวเอง หยิบขึ้นมา เปิดจอ เชื่อมต่อ แล้วค่อยเห็นภาพจากกล้อง ไม่ตัดภาพทันทีแล้ว','หน้าจอตอนบังคับต่างกันทุกเครื่อง: เข็มทิศ สัญญาณ แบตเตอรี่ ความเสียหาย และข้อมูลที่ใช้จริง เช่น เวลาก่อนกระแทกของขีปนาวุธ หรือจุดที่ระเบิดจะตก','โจมตีทางอากาศเลือกจุดบนแท็บเล็ต หมุนแนวได้ และเตือนถ้าคุณหรือเพื่อนยืนอยู่ในแนว','โดรนสอดแนมขั้นสูงมีสถานีภาคพื้น เปิดดูข้อมูลสดได้ กดยิงเพื่อกลับไปถือปืน','ตัวคุณยังยืนอยู่ในสนามและโดนยิงได้ จอจะเตือน EMP ตัดสัญญาณเครื่องเล็กได้','มือถือ: กดค้างที่ปุ่มออกเพื่อเลิกบังคับ แตะเฉย ๆ ไม่หลุด']});
PN_LIST.unshift({v:'v3.73',d:'26 ธ.ค. 2569',ic:'🪖',t:'REALISM มีทหารของตัวเองแล้ว',tag:['battle'],u:'R',l:['REALISM และ Realism: Breach ใช้ทหารของจักรวาลตัวเอง มีนามเรียกขาน ชื่อ หมายเลข และภาพวาดทหารปิดหน้าของตัวเอง ไม่มีเพื่อนรุ่น 49 แล้ว แม้แต่แขกรับเชิญ','ชุดอาวุธ เลเวล คาโม และสถิติที่ปลดล็อกไว้อยู่ครบที่ช่องเดิม','Operation 49 เปลี่ยนชื่อเป็น Operation MERIDIAN ด่านและความคืบหน้าเหมือนเดิม','ค้นหากำลังพลด้วยนามเรียกขาน ชื่อ หรือหมายเลขได้']});
PN_LIST.unshift({v:'3.73.1',d:'26 ธ.ค. 2569',ic:'🔭',t:'เห็นปืนก่อนลงสนาม และแก้แว่นกลางคืน',tag:['battle'],u:'R',l:['หน้าก่อนเริ่มแมตช์ของ Arena FPS มีรูปปืนจริงทุกกระบอกแล้ว แตะเพื่อดูโมเดลใหญ่ หมุนได้ พร้อมดาเมจ อัตรายิง และแม็ก ก่อนกดเลือก','รายการเปิดที่ประเภทของปืนที่ถืออยู่ เลยไม่ต้องเลื่อนหาจากทั้งหมดทีเดียว','แก้บล็อกสีขาวเป็นขั้น ๆ ที่บังจอเมื่อใส่แว่นกลางคืน','กล้องกลางคืนใช้งานได้จริงแล้ว: เห็นเงามืดชัด มุมมองเกือบเต็มจอ เกรนน้อยลง คนเด่นจากฉาก และเล็งผ่านศูนย์เล็งทุกแบบได้','สนามกลางคืนมืดขึ้นและมีโคมไฟน้อยลง ควรใส่กล้องกลางคืน']});
PN_LIST.unshift({v:'3.74',d:'26 ธ.ค. 2569',ic:'🎄',t:'สองสนามใหม่รับเทศกาล: คริสต์มาสและปีใหม่',tag:['battle'],u:'R',l:['YULE MARKET (เล็ก): ตลาดหิมะกับต้นคริสต์มาสยักษ์ ไฟระยิบ ร้านขนมปัง ลานสเกต และตู้รถไฟที่คลานลอดได้','COUNTDOWN PLAZA (กลาง): คืนส่งท้ายปีใต้พลุ หอนาฬิกากลางลานนับถอยหลังถึงปีใหม่ตามเวลาจริงของเครื่องคุณ','ทั้งสองสนามมีทางลัดที่ต้องสไลด์หรือหมอบคลาน บอทใช้ทางพวกนี้เป็น มีทั้งกลางวันและกลางคืน','สนามเดิมทั้ง 19 แผนที่ก็มีทางลัดสไลด์และคลานแล้ว ออกแบบแยกตามฉากของแต่ละที่ สังเกตรอยขูดที่พื้นกับขอบที่แตก']});
PN_LIST.unshift({v:'3.74.1',d:'26 ธ.ค. 2569',ic:'🥽',t:'กล้องกลางคืนแบบสมจริง และแก้เมนู',tag:['battle'],u:'R',l:['กล้องกลางคืนแสดงภาพอย่างที่คนใส่เห็นจริง: วงภาพเดียวจากสองตา รอบนอกเห็นความมืดด้วยตาเปล่า ปืนในมือเบลอเพราะโฟกัสไกล แสงไฟมีวงฮาโลขอบคม และมีจุดซ่าในที่มืด','แบบท่อเดี่ยวเห็นตาเปล่าอีกข้างไปพร้อมกัน แบบสี่ท่อมุมกว้างสุดและเป็นค่าเริ่มต้นในสนามกลางคืน เปลี่ยนได้ในสนามยิง','แก้ปุ่มในการ์ด REALISM ซ้อนทับกันหลังออกจาก Quick Match']});
PN_LIST.unshift({v:'3.75',d:'26 ธ.ค. 2569',ic:'🛝',t:'Supine Slide + กล้องกลางคืนปรับใหม่',tag:['battle'],u:'R',l:['Supine Slide: วิ่ง สไลด์ แล้วกดย่อซ้ำ จะพลิกหงายหลัง เท้านำหน้า ลอดช่องต่ำกว่าที่หมอบลอดได้','ทุกสนามมีช่องที่ผ่านได้เฉพาะ Supine Slide รวม 41 จุดใน 21 สนาม บอทใช้เป็น','มือถือ: แตะปุ่มย่อซ้ำตอนสไลด์ = หงายหลัง · แตะตอนลอยตัวหลังกระโดด = พุ่งหมอบ','กล้องกลางคืน: ไม่เน้นตัวศัตรูให้สว่างอีกแล้ว ขอบเลนส์ชัดกลับมา','ท่าสวมและถอดกล้องกลางคืนเห็นชัดขึ้น กล้องพับลงมาแล้วภาพค่อยติด']});
PN_LIST.unshift({v:'3.77',d:'26 ธ.ค. 2569',ic:'🎖️',t:'REALISM: ห้าฝ่าย ร้อยนาย',tag:['battle'],u:'R',l:['เลือกฝ่ายให้แต่ละทีมได้แล้ว: WESTERN COALITION, VANGUARD PMC, IRON DIRECTORATE, ECLIPSE DIRECTORATE และ SHADOW COMPANY ฝ่ายละ 20 นาย','แต่ละนายมีชื่อ นามเรียกขาน ประวัติ หน้าที่ และชุดของตัวเอง ดูใบหน้าหรือเต็มตัวได้','ชุดของแต่ละนายเห็นในแมตช์ด้วย และในทีมไม่มีใครซ้ำกัน','เลือกใครก็เก่งเท่ากัน ชุดอาวุธที่เซฟไว้ยังอยู่ครบ ย้ายไปเป็นชุดสนามของแต่ละนาย','Arena FPS: ปืนทุกประเภทล้มศัตรูได้เร็วขึ้นราว 10–13% ลูกซอง สไนเปอร์ และมาร์คสแมนแรงเต็มได้ไกลขึ้น']});
PN_LIST.unshift({v:'3.78',d:'26 ธ.ค. 2569',ic:'🛡️',t:'โล่กันด้านหน้าได้จริง + เมนู Arena ใหม่',tag:['battle'],u:'R',l:['ถือโล่ใน Arena FPS กันกระสุนและอาวุธประชิดจากด้านหน้าได้ทั้งหมด ระเบิดด้านหน้าเหลือหนึ่งในสี่','โล่ไม่กันด้านข้างและด้านหลัง และไม่กันตอนฟาด วิ่งเต็มฝีเท้า หรือหมอบ','เมนู Arena FPS แบ่งเป็น 5 หน้า ปุ่มลงสนามอยู่ในจอตลอด','Gunsmith ใช้ชื่อทหารของ REALISM แทนชื่อคนในห้อง','📦 ปีนขึ้นตู้คอนเทนเนอร์ได้แล้วทุกแมพ กดกระโดดค้างตอนวิ่งเข้าหา จะกระโดดเกาะขอบแล้วดึงตัวขึ้น ส่วนตู้ชั้นที่สองยังขึ้นไม่ได้ และบอทตามขึ้นไปได้','ห้าฝ่ายของ REALISM มีตราของตัวเองแล้ว ฝ่ายที่ห้าชื่อ SHADOW COMPANY','👁️ he.exe: เอาเอฟเฟกต์หลอนนอกเกมออกทั้งหมด ทั้งรูปเพี้ยน ชื่อเปลี่ยน แท็บเปลี่ยน และคนแปลกหน้าใน Brawl ตัวเนื้อเรื่องยังเล่นได้จากเมนูเนื้อเรื่อง']});
PN_LIST.unshift({v:'3.79',d:'27 ธ.ค. 2569',ic:'🧨',t:'ระเบิดเจาะ และ Semtex โฉมใหม่',tag:['battle'],u:'R',l:['🆕 Drill Charge ใน ARENA FPS: เกาะผนังหรือพื้น เจาะ 1.8 วินาทีแล้วส่งลูกระเบิดไปโผล่อีกฝั่ง ทะลุได้หนา 2.6 เมตร','เสียงสว่านดังทั้งสองฝั่ง ได้ยินแล้วออกห่างผนังทัน ผนังที่หนากว่านั้นจะระเบิดคาฝั่งคนวาง','Semtex เปลี่ยนโมเดลใหม่ทั้งลูก ปลอกเหนียว แผ่นยางเกาะผิว และชุดเข็มแทงชนวนที่เห็นสปริง ดาเมจและเวลาเท่าเดิม','บอทใช้ระเบิดเจาะไล่คนที่หลบหลังกำแพงได้','เปิด Gunsmith หรือสนามทดสอบจาก ARENA FPS แล้วไม่เห็นหน้าตัวละครเก่าโผล่อยู่ข้างหลังอีก','🌙 NVG: ภาพไม่วูบวาบหรือสว่างจ้าตอนยิงแล้ว แสงปากกระบอกปืนและแรงระเบิดถูกกดลงขณะใส่แว่น']});
PN_LIST.unshift({v:'3.80',d:'27 ธ.ค. 2569',ic:'🔧',t:'โต๊ะแต่งปืนใหม่ ใส่ได้ทุกช่องไม่จำกัด',tag:['battle'],u:'R',l:['ช่องแต่งอยู่บนตัวปืน 3 มิติ แตะป้ายหรือแตะที่ปืนเพื่อเปิดช่องนั้น เส้นชี้ตามปืนตอนหมุน','ใน ARENA FPS ใส่ชิ้นส่วนได้ทุกช่องพร้อมกัน ไม่มีเพดานจำนวน ส่วน REALISM LEGACY ยังใช้ 5 ชิ้นแรกเหมือนเดิม','ชิ้นส่วนเสริมของ ARENA แต่งได้ก่อนเข้าแมตช์แล้ว ทั้งประกับ แผ่นรองแก้ม ชุดลั่นไก ลูกเลื่อน และอื่น ๆ','🆕 รางประกับ: เลือกตำแหน่งบนรางขวา ซ้าย ล่าง บน ได้ถึง 16 จุดตามความยาวประกับจริง ติดไฟฉาย เลเซอร์ ตุ้มถ่วง ด้ามสั้น และอื่น ๆ ซ้อนที่กันไม่ได้ เปลี่ยนประกับแล้วของที่ไม่มีที่ยึดจะหลุดออก','ชิ้นที่ขัดกันจะบอกเหตุผล เช่น ยางรองไหล่ต้องมีพานท้าย โช้กกับที่เก็บเสียงใช้เกลียวเดียวกัน ชุดที่บันทึกไว้เดิมยังใช้ได้ครบ','ตัวเลขทุกแถวเป็นค่าจริงที่แมตช์ใช้ มีค้นหา เรียงตามค่า จัดชุดให้ตามแนวเล่น และปุ่มย้อนกลับ']});
PN_LIST.unshift({v:'3.81',d:'27 ธ.ค. 2569',ic:'☀️',t:'ARENA FPS: แสงใหม่ทั้งเกม',tag:['battle'],u:'R',l:[
'แดดกับร่มต่างกันจริง: ที่โล่งสว่างด้วยแดด ในร่มได้แสงจากท้องฟ้า ท้องฟ้าไม่ขาวโพลน ทุกสนามปรับใหม่',
'เงาใกล้ตัวคมขึ้นบนคอม ทั้งของอาคารและของคน',
'แอ่งน้ำและพื้นมันสะท้อนสิ่งรอบข้าง แสงแดดส่องเป็นลำผ่านช่องประตูหน้าต่าง (ระดับสูงขึ้นไป)',
'ตาปรับตามแสงเมื่อเดินเข้าออกอาคาร ปิดได้ในตั้งค่ากราฟิก กลางคืนยังมืดเหมือนเดิม',
'สนามที่สีจัดเกินจริงถูกลดลง เช่น ตรอกนีออนและดาดฟ้า']});
PN_LIST.unshift({v:'3.82',d:'27 ธ.ค. 2569',ic:'🧱',t:'ARENA FPS: ผิววัสดุใหม่ทุกสนาม',tag:['battle'],u:'R',l:[
'อิฐ คอนกรีต ยางมะตอย กระเบื้อง และเหล็กลูกฟูกทำใหม่ในขนาดจริง ดูใกล้แล้วยังมีเนื้อวัสดุ',
'ร่องรอยการใช้งานตามที่ควรอยู่: คราบน้ำมัน รอยยาง ท่อระบายน้ำ คราบน้ำใต้ขอบหลังคา สนิม รอยกระสุน',
'หมายเลขบนตู้คอนเทนเนอร์ ป้ายเตือน ช่องลม และโปสเตอร์เก่า',
'ห้องทดลองสะอาด เมืองร้างสกปรก: ความเก่าของแต่ละสนามไม่เท่ากัน',
'ทางเดิน กำแพง และจุดเกิดเหมือนเดิมทุกอย่าง']});
PN_LIST.unshift({v:'3.83',d:'27 ธ.ค. 2569',ic:'🧭',t:'ARENA FPS: เข็มทิศ แผนที่ยุทธวิธี และหน้าสรุปแมตช์',tag:['battle'],u:'R',l:[
'เข็มทิศเหนือคะแนน บอกทิศและจุดที่ต้องไป ปิดได้ในตั้งค่า',
'แผนที่ยุทธวิธีเต็มจอ: กด M หรือแตะแผนที่ย่อ ซูมและเลื่อนได้ มีชั้นเป้าหมาย ทีม ทางลอด และจุดเกิด',
'ตอนถูกกำจัด เลือกขอจุดเกิดบนแผนที่ได้ ระบบให้เมื่อจุดนั้นปลอดภัย',
'ตารางคะแนนเทียบสองทีม และหน้าสรุปแบบสามหน้า มีกราฟคะแนนตลอดแมตช์',
'แก้แผนที่ทับเมนูพัก และแถบผู้ประกาศทับหน้าเปลี่ยนอาวุธ']});
PN_LIST.unshift({v:'3.84',d:'27 ธ.ค. 2569',ic:'🌩️',t:'ARENA FPS: สามสนามใหม่ที่เปลี่ยนไปเองระหว่างแมตช์',tag:['battle'],u:'R',l:[
'ฐานพายุ: ฝน หมอก พายุฝนฟ้าคะนอง ไฟดับ และน้ำท่วมถนนริมทะเล',
'พารัลแลกซ์: เขตที่ระเบิดและจรวดเคลื่อนช้า และเครื่องจักรหยุดนิ่ง',
'แฟรกเจอร์: สะพานหมุน ลิฟต์ แท่นเลื่อน และกำแพงที่ปิดเปิด',
'ทุกสนามมีทางสไลด์ ทางคลาน และทางนอนหงายไถล เล่นกลางคืนได้ มีคำเตือนก่อนเหตุการณ์ และปิดเหตุการณ์ได้',
'ทุกสนามเดิมมีเหตุการณ์ของตัวเองแล้ว เช่น เครนวางตู้ขวางทาง พายุทราย พายุหิมะ ท่อไอน้ำแตก พลุชุดใหญ่ และมีพัสดุไม่มีเจ้าของลงกลางสนาม ปิดได้ในกติกาแมตช์','ภาพสนามในเมนูถ่ายใหม่ทั้งหมดด้วยแสงและผิววัสดุใหม่']});
PN_LIST.unshift({v:'3.85',d:'27 ธ.ค. 2569',ic:'🗺️',t:'ชุดสนามใหม่ 1: หอศิลป์ ไซต์ก่อสร้าง วันย้ายบ้าน สุสานเครื่องบิน',tag:['battle'],u:'R',l:['สนามใหม่สี่แห่งใน ARENA FPS: VERNISSAGE หอศิลป์บนเนิน, STEELFRAME ตึกยังไม่เสร็จ, MOVING DAY บ้านกลางซอย (เล็ก) และ WINGFALL สุสานเครื่องบิน','ขอบสนามไม่เป็นสี่เหลี่ยมอีกต่อไป มีมุมหัก ช่องแคบ และเวิ้งข้างทาง','ของในสนามมีรูปทรงจริง: รถเก๋ง รถตู้ รถบรรทุก ต้นไม้ พุ่มไม้ ลำตัวเครื่องบินที่วิ่งทะลุได้ เครื่องยนต์ รถอัดซ้อน เครนก่อสร้าง','แต่ละสนามมีเหตุการณ์ของตัวเอง เช่น ควันกันขโมย เครนส่งเหล็ก หัวฉีดสนามหญ้า แม่เหล็กยกซาก บวกเหตุการณ์กลางที่มีทุกสนาม','ทุกสนามเล่นกลางคืนได้ และมีทางสไลด์ ทางคลาน ทางสไลด์หงายครบ']});
PN_LIST.unshift({v:'3.86',d:'27 ธ.ค. 2569',ic:'🧭',t:'สนามเปิดโล่ง: ไม่มีกำแพงล้อม มีใต้ดิน และสามสนามใหม่',tag:['battle'],u:'R',l:['รื้อกำแพงล้อมสนามออก 23 สนาม โลกต่อออกไปนอกพื้นที่รบ ออกไปได้แต่ต้องกลับใน 5 วินาที มีลูกศรชี้ทางกลับ','ตกหน้าผา ตกดาดฟ้า หรือลงน้ำลึกตายเร็วกว่านั้น ไม่นับเป็นแต้มของศัตรู','สนามใต้ดินจริง: อุโมงค์ ทางลอด บันไดลงและขึ้น ไม่ใช่แค่ภาพ','สนามใหม่สามระดับ: LAST BUS เล็กเข้าใจง่าย, KILNSIDE โรงอิฐริมท่ามีอุโมงค์ควัน, GRAND CURVE สถานีใหญ่ที่มีทางลอด สะพานลอย และชั้นสอง','ชื่อสถานที่ขึ้นใต้มินิแมปและบนแผนที่ยุทธวิธี','คอมเลือกเส้นทางไม่ซ้ำกัน และไม่เดินออกนอกสนาม','บังเกอร์ ห้องทดลอง วอร์ด 49 และพารัลแลกซ์ยังมีกำแพง เพราะเป็นอาคารจริง']});
PN_LIST.unshift({v:'3.87',d:'27 ธ.ค. 2569',ic:'🗺️',t:'สนามใหม่ 14 แห่งในครั้งเดียว',tag:['battle'],u:'R',l:['Arena FPS มีสนามเปิดใหม่ 14 แห่ง ทุกแห่งมีรูปทรงของตัวเอง ไม่ใช่สี่เหลี่ยม มีทางสไลด์ ทางคลาน ทางสไลด์หงาย กลางวันและกลางคืน','สนามเล็ก: PINE LINE คูกลางป่าสน และ NIGHT FREIGHT ลานรถตู้ตอนตีสอง','สนามกลาง: AURELIA เรือกลางทะเล, LANTERN LINE ใต้รางยกระดับ, COLD CUT โรงแช่เนื้อ, DUST BORE แท่นเจาะ, IVY WORKS โรงงานที่ป่ากินคืน, FLAK RIDGE เนินปืนกับถ้ำ, ROTORFALL เมืองรอบซากเฮลิคอปเตอร์, TOUCHDOWN หุบเขาแดงกับแคปซูล, BURNT BORDER เมืองชายแดนกับหอไฟไหม้','สนามซับซ้อน: INK RAIN ย่านเมืองกลางฝน, EMBER GRAND โรงแรมสามชั้นที่ไฟกำลังลาม, HIGH TERRACE หมู่บ้านสามขั้นใต้สายส่ง','แต่ละสนามมีเหตุการณ์ของตัวเองผสมกับเหตุการณ์กลาง เช่น หัวดับเพลิงทำงาน หย่อนก้านเจาะ แคปซูลระบายแรงดัน สายส่งลัดวงจร','แก้เพดานอุโมงค์ที่มองทะลุเห็นฟ้าใน KILNSIDE และ GRAND CURVE และแสงแดดที่ส่องทะลุลงใต้ดิน']});
PN_LIST.unshift({v:'3.88',d:'27 ธ.ค. 2569',ic:'🚁',t:'ฉากเข้าพื้นที่แบบภาพยนตร์',tag:['battle'],u:'R',l:['ก่อนเริ่มแมตช์ Arena FPS ทั้งชุดนั่งรอด้วยกันในมุมมองบุคคลที่หนึ่ง หันมองรอบตัวได้ แล้วเดินทางเข้าพื้นที่จริงบนแผนที่จริง ลงจากยานพาหนะ และกล้องเข้าไปในสายตาคุณโดยไม่ตัดภาพ','เข้าพื้นที่ได้แปดแบบ: โรยตัวจากเฮลิคอปเตอร์ เฮลิคอปเตอร์ลงจอด รถบรรทุก รถเกราะ ขี่หลังรถถัง เรือยาง เดินเท้า และกระโดดร่มจากเครื่องลำเลียงใต้ไฟเขียวไฟแดง','แต่ละสนามสุ่มจากแบบที่มีที่ว่างพอจริง ไม่ซ้ำกันติดกัน กลางคืนมีโอกาสได้กระโดดร่มมากขึ้น','ทั้งสองทีมเริ่มเป็นกลุ่มในรูปขบวน ไม่กระจายทั่วสนามอีกต่อไป','หน้าจอใหม่บอกวันที่ปฏิบัติการ สถานที่ เวลาท้องถิ่น อากาศ และชื่อปฏิบัติการของทั้ง 45 สนาม (สถานที่สมมติทั้งหมด)','เสียงวิทยุใหม่ตามภาพ และผู้ประกาศเรียกชื่อสนามครบทุกสนามแล้ว','เลือกได้ในตั้งค่า: ปิด สั้น เต็มสามครั้งแรก เต็มทุกครั้ง หรือยาวแบบแคมเปญ กดข้ามได้เสมอ']});
PN_LIST.unshift({v:'3.89',d:'27 ธ.ค. 2569',ic:'✋',t:'หยิบปืนแล้วขึ้นลำ',tag:['battle'],u:'R',l:['Arena FPS: กดค้างหยิบปืนแล้วได้ปืนทันที ปืนกระบอกนั้นจะยกขึ้นจากจุดที่วางอยู่จริงเข้ามือ แล้วขึ้นลำสั้น ๆ ก่อนพร้อมยิง','ท่าขึ้นลำเป็นไปตามกลไกของปืนแต่ละกระบอก: ดึงคันรั้ง AK กับ AR คนละแบบ ตบคันรั้งแบบ HK รูดสไลด์ปืนพก โยกลูกเลื่อน รูดปั๊ม เปิดโม่ หักลำ','เล็ง ยิง รีโหลด หรือวิ่ง ตัดท่าขึ้นลำได้ทันที หยิบกระบอกเดิมซ้ำจะสั้นลง','จำนวนกระสุนไม่เปลี่ยน ถ้ามีนัดค้างในรังเพลิงจะแค่แง้มดู']});
PN_LIST.unshift({v:'3.90',d:'27 ธ.ค. 2569',ic:'🎨',t:'ลายปืน 270 แบบ',tag:['battle'],u:'R',l:['ลายปืนใหม่ทั้งชุด: ลายพรางและลายพิเศษ 226 แบบ กับสีพื้น 44 สี วาดด้วยโค้ดเองทั้งหมด แยกแท็บ สีพื้น / ลายพราง / เอฟเฟกต์ / มาสเตอรี','ลายเคลื่อนไหว 25 แบบ และลายที่ตอบสนองการยิง 14 แบบ เช่น คลื่นแรงถีบ ลำกล้องร้อน กิ้งก่าเปลี่ยนสี นับนัด','สีพื้นเลือกผิวได้ 7 แบบ ด้าน กึ่งเงา เงา เมทัลลิก โลหะขัดเส้น เซรามิก หุ้มยาง และลงลายแยกส่วนได้ โครงปืน ประกับ พานท้าย แม็ก','ปลดครั้งเดียวใช้ได้กับปืนทุกกระบอก ยกเว้นลายมาสเตอรี (ทองคำ แพลทินัม ดามัสกัส สุดยอดนักรบ) ที่เป็นของปืนกระบอกนั้น ลายที่ปลดไว้แล้วไม่หาย','ภารกิจใหม่นับจาก Arena FPS เช่น K.O. หลังสไลด์ หลังปีนข้าม ระยะไกล กลางคืน และหน้าสรุปแมตช์บอกลายที่เพิ่งปลด']});
PN_LIST.unshift({v:'3.91',d:'27 ธ.ค. 2569',ic:'🏃',t:'ศูนย์ฝึกการเคลื่อนที่',tag:['battle'],u:'R',l:['Arena FPS มีสนามฝึกจริงสำหรับการเคลื่อนที่: 14 บทเรียน ตั้งแต่เดิน วิ่งเร็ว สไลด์ หมอบ พุ่งหมอบ สไลด์หงาย ข้าม ปีน จนถึงท่าต่อเนื่อง','ครูฝึกวิ่งสาธิตให้ดูก่อน แล้วระบบตรวจท่าจริงในสนาม เดินไปถึงปลายทางเฉย ๆ ไม่ผ่าน','ปุ่มที่แสดงคือปุ่มที่ตั้งไว้เอง บนมือถือปุ่มที่ต้องกดจะสว่างขึ้น','สนามสอบสี่ช่วง แบบทดสอบจับเวลา 7 แบบพร้อมเหรียญ และลานซ้อมอิสระ เข้าได้จากเมนู ARENA FPS']});
PN_LIST.unshift({v:'3.91.1',d:'27 ธ.ค. 2569',ic:'🔓',t:'อุปกรณ์เสริมปลดครั้งเดียวใช้ได้ทุกปืน',tag:['battle'],u:'R',l:['อุปกรณ์เสริมที่ปลดล็อกแล้วใช้ได้กับปืนทุกกระบอกที่ใส่ได้ และกับกำลังพลทุกคน นับจากเลเวลสูงสุดที่เคยทำได้','เลเวลสูงสุดที่อุปกรณ์ต้องการคือ 30 ห้าชิ้นที่เคยต้องการ 31 ถึง 34 จึงปลดได้จริงแล้ว']});
PN_LIST.unshift({v:'3.92',d:'27 ธ.ค. 2569',ic:'🚀',t:'สนามทดสอบแรงขับ วิ่งไต่ผนังและชุดแรงขับ',tag:['battle'],u:'R',l:['สนามใหม่ขนาดใหญ่ใน Arena FPS ที่วิ่งไต่ผนังและจุดชุดแรงขับกลางอากาศได้ สนามอื่นเล่นเหมือนเดิมทุกอย่าง','กระโดดเข้าหาผนังสีเขียวน้ำทะเลแล้วกดเดินหน้าค้างเพื่อไต่ กระโดดเพื่อดีดออก แล้วกดอีกครั้งเพื่อจุดแรงขับ','เชื้อเพลิงมีจำกัดและเติมเองเมื่ออยู่บนพื้น แถบใต้เป้าเล็งบอกตลอด','ลองคนเดียวได้ที่ ลานแรงขับ ในหน้าฝึกการเคลื่อนที่ ปิดท่าทดลองหรือลดภาพเอียงได้ในตั้งค่า']});
PN_LIST.unshift({v:'3.93',d:'27 ธ.ค. 2569',ic:'⚡',t:'Arena FPS เบาเครื่องลง',tag:['battle'],u:'R',l:['จำนวนครั้งที่ต้องสั่งวาดต่อภาพลดลงราวครึ่งหนึ่งเมื่อมีคนเยอะ หน้าตาในเกมเหมือนเดิม','ภาพระดับต่ำและต่ำมากบนคอมไม่ลบรอยหยักแอบแฝงอีกแล้ว วาดเร็วขึ้นมากในเครื่องที่ไม่มีการ์ดจอ อยากได้ขอบเนียนให้เปิดลบรอยหยักในตั้งค่า','แผนที่ย่อ เครื่องหมายบนจอ เมฆ และแสงสะท้อนตอนเริ่มแมตช์ กินแรงเครื่องน้อยลง']});
PN_LIST.unshift({v:'3.94',d:'27 ธ.ค. 2569',ic:'🌤️',t:'ภาพแบบใหม่: เมฆมีมิติ น้ำจริง เงาสะท้อนจริง และกลางคืนที่ดำจริง',tag:['battle'],u:'R',l:['ARENA FPS: ตั้งค่ากราฟิก 35 อย่างแบ่งเป็น 8 หมวดที่พับได้ ทุกอย่างมีผลกับภาพจริง และมีคำอธิบายสั้น ๆ','ปุ่ม ดูฉากทดสอบภาพ 12 ฉาก ในตั้งค่ากราฟิก ไว้เทียบระดับภาพด้วยตาตัวเอง คอมกดลูกศรเปลี่ยนฉาก กดเลขเปลี่ยนระดับ','ระดับสูงมากและสูงสุด: เมฆมีความลึก แสงสะท้อนจากของใกล้ตัว อิฐกับหินมีร่องลึก แอ่งน้ำและพื้นมันสะท้อนฉากจริง','ระดับสูงขึ้นไป: เงารอบตัวละเอียดขึ้นและมีเงาของคน เงาเล็กตรงที่ของแตะพื้น ลบรอยหยักแบบ TAA เลือกเปิดเองได้','น้ำทะเลและน้ำในสนามมีคลื่น ความลึก และฟองที่ฝั่ง ใบไม้ไหวตามลม','สนามกลางคืนไม่มีม่านเทาบังภาพแล้ว มืดจริงแต่เห็นปืนในมือ ระดับภาพต่ำกับสูงมืดใกล้เคียงกัน ไม่ได้เปรียบกัน','ระดับต่ำไม่ซีดขาวเหมือนเดิม สีของสนามใกล้เคียงระดับสูง']});
PN_LIST.unshift({v:'3.95',d:'27 ธ.ค. 2569',ic:'🎖️',t:'ศูนย์ฝึกรบแห่งเดียว เดินเรียนต่อกันตั้งแต่ก้าวแรกถึงสนามสอบ',tag:['battle'],u:'R',l:['ARENA FPS → หลักสูตรฝึก: 33 บทในสนามเดียวที่ต่อถึงกันหมด จบบทหนึ่งแล้วเดินตามลูกศรไปบทต่อไปได้เลย ไม่มีการย้ายตัว','ใหม่: ใช้อาวุธ ยิงเป้า อุปกรณ์ และฝึกรวม 4 แบบ ต่อจากการเคลื่อนที่เดิม ใช้ปืน เป้า และอุปกรณ์จริงของเกม','ทุกบทมีดู ฝึก แล้วทดสอบโดยไม่บอกปุ่ม ปุ่มที่ขึ้นคือปุ่มที่คุณตั้งไว้จริง บนมือถือปุ่มที่ต้องกดจะสว่าง','สอบภาคสนามใหม่: วิ่ง ยิง บรรจุ และขว้างในรอบเดียว จบแล้วมีหน้าสรุปผล','เลือกฝึกซ้ำได้ทีละช่วงหรือทีละบทโดยไม่ต้องเริ่มใหม่และไม่ต้องโหลดใหม่ ครั้งแรกไม่คิดเกรด ฝึกซ้ำได้เกรด S ถึง C ของเดิมที่ผ่านแล้วยังอยู่','มีเสียงครูฝึกภาษาอังกฤษ ปิดได้ที่ผู้ประกาศ เสียงสร้างด้วยคอมพิวเตอร์']});
PN_LIST.unshift({v:'3.96',d:'27 ธ.ค. 2569',ic:'🪖',t:'คนและรถโค้งมนจริง ไม่ใช่กล่องต่อกันแล้ว',tag:['battle'],u:'R',l:['ทหารปั้นใหม่ทั้งตัวเป็นผิวเดียว ข้อศอก เข่า และไหล่งอต่อเนื่อง ไม่มีรอยต่อ มีเสื้อเกราะ ซองแม็ก หมวก และวิทยุ 4 ชุด','รถเก๋ง รถตู้ รถบรรทุก กระสอบทราย ถัง และพุ่มไม้ ใช้พื้นผิวแบบแบ่งย่อยให้มน กระจกรถเจาะเข้าไปในตัวถังจริง','ปาล์มมีใบย่อยทีละใบ บล็อกใหญ่มีขอบลบมุมรับแสง และชิ้นกลมของปืนเรียบขึ้นเมื่อมองใกล้','ตั้งค่าได้ที่ กราฟิก · ความโค้งมนของรูปทรง 4 ระดับ คนที่อยู่ไกลใช้รูปทรงที่เบากว่า']});
PN_LIST.unshift({v:'3.96.1',d:'27 ธ.ค. 2569',ic:'⚡',t:'Arena FPS ลื่นขึ้นบน PC',tag:['battle'],u:'R',l:['ระหว่างแมตช์ หน้าเว็บด้านหลังหยุดวาดและหยุดเคลื่อนไหว เดิมภาพเบลอเต็มจอ หิมะ และแถบเลื่อนยังทำงานอยู่ใต้เกมตลอด','เล็งผ่านกล้องครั้งแรกไม่ค้างแล้ว ภาพในกล้องเตรียมไว้ตั้งแต่ตอนหยิบปืน','ภาพในกล้องปรับขนาดตามระดับกราฟิก เล็งแล้วเฟรมตกน้อยลง','บน PC ความละเอียดลดเองเมื่อต่ำกว่า 60 เฟรม และเพิ่มกลับเมื่อเครื่องไหว ปิดได้ที่ตั้งค่ากราฟิก','ระดับกราฟิกอัตโนมัติจำจากแมตช์ล่าสุดว่าเครื่องไหวแค่ไหน ระดับที่เลือกเองไม่ถูกเปลี่ยน']});
PN_LIST.unshift({v:'3.97',d:'27 ธ.ค. 2569',ic:'🦺',t:'เห็นร่างกายตัวเองแล้ว',tag:['battle'],u:'R',l:['ก้มลงเห็นเสื้อเกราะ ซองแม็ก ขา และรองเท้า ขยับตามการเดิน วิ่ง คุกเข่า สไลด์ และนอนหงาย พร้อมเงาตัวเองบนพื้น','รีโหลดหยิบแม็กจากซองบนอกจริง ปืนพกหยิบจากเข็มขัด กล่องกระสุนและดรัมหยิบจากกระเป๋าข้างสะโพก','แม็กที่เห็นในซองตรงกับที่เหลือจริง แม็กที่ใช้ไปบ้างแล้วอยู่ซองซ้ายสุด','แก้: ศัตรูที่ย่อหรือนอนหงายเคยถูกวาดหัวสูงกว่าจุดที่ยิงโดนราว 30 ซม. ตอนนี้ตรงกันแล้ว','ปิดได้ที่ กราฟิก · เห็นร่างกายตัวเอง']});
PN_LIST.unshift({v:'3.98',d:'27 ธ.ค. 2569',ic:'🛗',t:'เข้าสนามด้วยลิฟต์ 4 แผนที่',tag:['battle'],u:'R',l:['ดาดฟ้า ห้องทดลอง วอร์ด 49 และบังเกอร์ เริ่มแมตช์ในลิฟต์ของตัวเอง แสง เสียง และตัวลิฟต์ต่างกันทุกแผนที่','หัวหน้าชุดเปิดกระเป๋าปืน โยนปืนประจำตัวให้ทีละคน ทุกคนรับแล้วตรวจปืน ประตูเปิดแล้วเดินออกพร้อมกัน','ประตูเปิดสู่สนามจริง แล้วปิดกลับเป็นผนัง ไม่กินพื้นที่เล่น กดข้ามได้ทุกเมื่อ','แก้: ทหารในเครื่องบินลำเลียงยืนแข็งและไม่ขยับ']});
PN_LIST.unshift({v:'3.99',d:'27 ธ.ค. 2569',ic:'🧿',t:'สนามใหม่ GLITCH และสไลด์เร่งด้วยชุดแรงขับ',tag:['battle'],u:'R',l:['GLITCH สนามขนาดกลาง ผนังโค้งสี่แผ่นวิ่งไต่ต่อกันจากฐานไปถึงดาดฟ้าแกลเลอรีฝั่งตรงข้าม มีวงแหวนลอยและหอกลางสนาม','ทุกจุดยึดเดินถึงได้โดยไม่ต้องใช้ท่าพิเศษ บันได ทางลาด และทางพื้นมีที่กำบังครบสองฝั่งเท่ากัน','วิ่งไต่ผนังโค้งได้ มุมมองหันตามแนวผนังเอง','สไลด์อยู่แล้วกดวิ่งอีกครั้งเพื่อเร่ง บนมือถือกดปุ่มสไลด์ซ้ำ ใช้เชื้อเพลิงถังเดียวกับแรงขับกลางอากาศ มีความเร็วสูงสุด','เชื้อเพลิงเติมเร็วขึ้น เริ่มเติมเร็วขึ้น และเติมได้ระหว่างวิ่งหรือไต่ผนัง มีเสียงบอกตอนหมดและตอนพร้อม','แผนที่ย่อแสดงรูปทรงจริงของผนังโค้ง']});
PN_LIST.unshift({v:'4.00',d:'27 ธ.ค. 2569',ic:'🌈',t:'ลายปืน RGB และลายมีชีวิต 25 ลาย',tag:['battle'],u:'R',l:['ชุด RGB 10 ลาย และชุดพรีเมียม 10 ลาย เช่น โครเมียมเหลว วงจรนีออน พายุไฟฟ้า และคลื่นอนันต์ สีวิ่งไปบนผิวปืนจริง','ลายมีชีวิต 5 ลาย คลื่นทะเล เนินทราย และเส้นชั้นความสูงที่ค่อย ๆ เปลี่ยนรูป ใช้สีสนามรบ','ปรับเองได้ใน Gunsmith ทั้งสี ความเร็ว ทิศทาง ขนาด ความนุ่ม แสงเรือง และวิธีเคลื่อนไหว เห็นผลบนปืนทันที มีชุดสีสำเร็จ 9 ชุด','ตั้งค่ากราฟิกเพิ่ม 5 ข้อสำหรับลายปืน ปิดการเคลื่อนไหวได้โดยลายไม่หาย','ลายเดิมทุกลายและเงื่อนไขปลดล็อกยังเหมือนเดิม']});
PN_LIST.unshift({v:'4.00.1',d:'27 ธ.ค. 2569',ic:'🛠️',t:'แก้ช่องลายปืนหาย',tag:['battle'],u:'R',l:['ช่องเลือกลายปืนใน Gunsmith กลับมาแล้ว เดิมหายไปในเบราว์เซอร์ที่เคยเปิดเกมไว้ก่อนเวอร์ชัน 4.00']});
PN_LIST.unshift({v:'4.00.2',d:'27 ธ.ค. 2569',ic:'⚡',t:'เกมลื่นขึ้นและแก้ปืนซ้อน',tag:['battle'],u:'R',l:["แก้เกมค้างได้สองกรณี: สลับเป็นปืนหนักระหว่างวิ่งเต็มฝีเท้า และกล้องเปลี่ยนมุมระหว่างรีโหลด", "แก้ภาพค้างตอนหยิบปืนที่ติดไฟฉายครั้งแรก และเลเซอร์ไม่กินเฟรมทุกเฟรมอีก", "ปืนรองถูกเตรียมไว้ตั้งแต่ก่อนเริ่มแมตช์ สลับปืนครั้งแรกไม่สะดุด", "Burnt Border และแมตช์ยาว ๆ เบาลง: รอยกระสุน ปืนที่ตก และของตกแต่งใช้แรงเครื่องน้อยลง เงาคนอัปเดตถี่น้อยลงเมื่อเฟรมต่ำ", "แก้ปืนซ้อนสองกระบอกหลังเปลี่ยนหรือเก็บปืน", "ภาพระดับสูงสุด: ระบบปรับความละเอียดไม่ปรับระหว่างยิงหรือเล็ง และไม่ปรับต่อเนื่องหลายครั้งอีก", "ตัวนับ FPS บอกระดับภาพ ความละเอียด และชื่อการ์ดจอที่เบราว์เซอร์ใช้ และเตือนถ้าเป็นการ์ดจอตัวที่ช้ากว่า"]});
PN_LIST.unshift({v:'4.01',d:'28 ธ.ค. 2569',ic:'🎯',t:"สไนเปอร์ลูกเลื่อนยกยิงได้ทันที",tag:['battle'],u:'R',l:["ปืนสไนเปอร์แบบลูกเลื่อน 26 กระบอกยกกล้องเร็วขึ้นราวหนึ่งในสาม แบ่งเป็นเบา มาตรฐาน และหนัก", "ยิงทันทีที่กล้องเข้าตาแล้วกระสุนไปตรงจุดเล็ง ไม่เบี่ยงแบบสุ่มอีก ยิงจากสะโพกยังกว้างเท่าเดิม", "หัวและอกตายในนัดเดียวในระยะของปืน ท้องไม่ตาย ขาเจ็บน้อยลง", "ชักลูกเลื่อนไม่จบแล้วสลับปืน ต้องชักใหม่ และกดยิงก่อนลูกเลื่อนปิดเล็กน้อยก็นับ"]});
PN_LIST.unshift({v:'4.01.1',d:'28 ธ.ค. 2569',ic:'📢',t:'ผู้ประกาศมีชีวิตชีวาขึ้น',tag:['battle'],u:'R',l:["เสียงผู้ประกาศทำใหม่ทั้งสามเสียง ทุกประโยค: น้ำเสียงขึ้นลงมากขึ้น หนักแน่นขึ้น และดังขึ้น", "มีเสียงเปิดสั้น ๆ ก่อนประกาศ ต่างกันตามเหตุการณ์: ฆ่าต่อเนื่อง ยึดจุด เสียจุด อันตราย ชนะ แพ้ ปิดได้ในตั้งค่า", "เสียงแบบวิทยุชัดขึ้น ไม่แหลมบางเหมือนเดิม"]});
PN_LIST.unshift({v:'4.02',d:'28 ธ.ค. 2569',ic:'🔭',t:"ศูนย์เล็งใหม่และลายศูนย์ที่ปรับเองได้",tag:['battle'],u:'R',l:["ศูนย์เล็งใหม่ 27 แบบ 15 ประเภท ตั้งแต่ไมโครดอตถึงกล้อง 25 เท่า จับความร้อน และมองกลางคืน แต่ละแบบมีข้อดีและข้อเสีย", "เลือกลายศูนย์ได้ 18 ลาย ปรับสี ความสว่าง ขนาด และไฟได้ เห็นภาพผ่านศูนย์จริงก่อนใส่ในช่อง “ลายศูนย์เล็ง”", "แว่นขยายพับข้าง ศูนย์เอียง 45° และกล้องที่ปรับกำลังขยาย สลับได้ขณะเล็งด้วยล้อเมาส์หรือปุ่มซูม", "หน้าข้อมูลอาวุธบอกผู้ผลิต ประเทศ และกระสุนของปืนจริง"]});
PN_LIST.unshift({v:'4.03',d:'28 ธ.ค. 2569',ic:'🗼',t:"VERTICAL ASCENT หอคอยแข่งกับเวลา",tag:['battle'],u:'R',l:["โหมดใหม่ใน ARENA FPS: ปีนหอคอยสูง 232 เมตร 9 โซน 36 จุดบันทึก แข่งกับเวลาและเงาของรอบที่ดีที่สุด", "ท่าใหม่เฉพาะโหมดนี้: กระโดดสองจังหวะ วิ่งบนกำแพง ถีบกำแพง ปีนตะแกรง และโหนสลิง", "ทุกโซนมีทางหลัก ทางยาก และทางลัดที่ซ่อนอยู่ พร้อมเหรียญซ่อน 18 เหรียญและภารกิจ 8 ข้อ", "แมตช์ปกติเคลื่อนที่เหมือนเดิมทุกอย่าง"]});
PN_LIST.unshift({v:'4.04',d:'28 ธ.ค. 2569',ic:'🌊',t:"LOWTIDE ห้างใต้น้ำ และระบบว่ายน้ำ",tag:['battle'],u:'R',l:["สนามใหม่ LOWTIDE: ห้างร้างจมน้ำห้าชั้น เชื่อมกันด้วยบันไดเลื่อน ปล่องลิฟต์ บันไดลิง และทางใต้น้ำที่ซ่อนอยู่", "ว่ายและดำน้ำได้จริง มีอากาศจำกัด หายใจได้ในช่องอากาศใต้เพดาน", "กระสุนเสียแรงในน้ำและหยุดในระยะราวสามเมตร", "คู่ต่อสู้คอมพิวเตอร์ว่ายบนผิวน้ำได้ แต่ไม่ดำน้ำ"]});
PN_LIST.unshift({v:'4.05',d:'28 ธ.ค. 2569',ic:'🛠️',t:"โมเดลปืนใหม่ทั้งคลัง และชุดแปลงปืน AFTERMARKET",tag:['battle'],u:'R',l:["ปืนทุกกระบอกขอบมนขึ้น ด้ามและพานท้ายโค้งจริง ท่อโลหะมีขอบกลึง ผิวพลาสติกละเอียดขึ้น ทรงเดิมของแต่ละกระบอกยังอยู่", "ช่องใหม่ในช่างปืน: ชุดแปลงปืน เปลี่ยนปืนหนึ่งกระบอกให้เป็นอีกกระบอก มีทั้งแบบอิงของจริงและแบบสมมติ", "ลำกล้องหมุน กระสุนเด้ง กระสุนแตกสาม ขดลวดอัดประจุ นัดสะท้อน และอีกมาก แต่ละตระกูลปืนได้ชุดไม่เหมือนกัน", "ดูปืนแปลงร่างก่อนใส่ เทียบกับของเดิม และดูภาพผ่านศูนย์ได้ ปลดด้วยเลเวลอาวุธเดิม", "ทุกชุดมีข้อแลก และใช้เฉพาะ ARENA FPS กับสนามยิง"]});
PN_LIST.unshift({v:'4.06',d:'28 ธ.ค. 2569',ic:'🎯',t:"เล็งแล้วโลกไม่ซูม และชุดแปลงปืนใหม่สี่แบบ",tag:['battle'],u:'R',l:["ยกปืนขึ้นเล็งแล้วมุมมองกว้างเท่าเดิม ทั้งศูนย์เหล็ก จุดแดง และศูนย์ที่ไม่ขยายทุกแบบ", "กล้องขยายเท่าที่เขียนไว้บนตัวกล้องพอดี ภาพนอกกล้องไม่ซูมตาม", "ความไวการหันตอนเล็งเท่ากับตอนยิงจากสะโพก กล้องขยายหันช้าลงตามกำลัง ปรับเพิ่มได้ที่ “ความไวตอนเล็ง”", "ปืนทุกกระบอกมีรายละเอียดเพิ่ม: หัวสกรู รอยต่อ ลอนแม็ก โกร่งไกแบบแผ่นพับ ขนาดกระสุนและหมายเลขสลักข้างปืน", "ชุดแปลงใหม่: Phantom, Gravity Core, Wildcard และ Long Rider สำหรับลูกโม่ ลายปืนแยกสีแผงของชุดแปลงได้", "ชิ้นส่วนของชุดแปลงเป็นพลาสติกขาวเทา บางชิ้นมองทะลุเห็นกลไกและกระสุนข้างใน ตัวปืนเดิมยังเป็นสีเดิม"]});
PN_LIST.unshift({v:'4.07',d:'28 ธ.ค. 2569',ic:'🗂️',t:"แฟ้มตัวละครโฉมใหม่",tag:['ui'],u:'R',l:["หน้าแฟ้มตัวละครเป็นเทอร์มินัลฐานข้อมูลกำลังพล รูปกับตัวตนอยู่ซ้าย เอกสารอยู่กลาง สิทธิ์เปิดอ่านอยู่ขวา", "ชีวประวัติ ผลประเมิน ความสัมพันธ์ อุปกรณ์ และแฟ้มลับทุกฉบับอยู่ครบเหมือนเดิม", "สลับหน้าเอกสารแล้วกลับมาอ่านต่อจากบรรทัดเดิมได้", "ประวัติทางจิตวิทยามีกราฟห้าแกน", "ประกาศต้นคริสต์มาสและผลเลือกตั้งย้ายไปอยู่เมนูหลัก"]});
PN_LIST.unshift({v:'4.08',d:'28 ธ.ค. 2569',ic:'🔴',t:"ศูนย์เล็งใหม่สิบแบบ และแต่งลายศูนย์ได้เต็มที่",tag:['battle'],u:'R',l:["โฮโลกราฟิกใหม่สี่แบบ รีเฟล็กซ์กรอบมนสามแบบ และ ELO ที่ลายลอยเหนือปืนโดยไม่มีกรอบอีกสามแบบ ไม่ขยายทั้งหมด", "ลายใหม่เก้าแบบ สีเพิ่มเป็นเก้าสีและเลือกสีเองได้ ความสว่าง ขนาด ความทึบ อย่างละห้าระดับ และแสงของลายสี่แบบ", "ภาพผ่านศูนย์ในช่างปืนดูใกล้ได้ มีฉากหลังหกแบบ และตรงกับที่เห็นตอนเล่น", "ศูนย์แต่ละอันบนปืนแต่ละแบบจำลายของตัวเอง เปลี่ยนศูนย์ไปมาแล้วลายไม่หาย", "ลายที่ใช้กับศูนย์นั้นไม่ได้จะขึ้นบอกพร้อมเหตุผล"]});
PN_LIST.unshift({v:'4.09',d:'28 ธ.ค. 2569',ic:'🌊',t:"LOWTIDE มีเมืองล้อมรอบ กระโดดผ่านหน้าต่างได้ทุกบาน",tag:['battle'],u:'R',l:["รอบห้างเป็นเมืองจมน้ำทั้งเมือง มีตึกแถว แฟลต รถไฟฟ้าค้างบนราง ตึกสร้างค้าง และวัด ไม่ใช่ห้างลอยน้ำเปล่า ๆ แล้ว", "กระโดดผ่านหน้าต่างได้ทุกบานใน LOWTIDE และเกือบทุกบานในสนามอื่น หน้าต่างชั้นบนก็กระโดดออกได้ ถ้ามีกระจกจะพังกระจกผ่านไปเลย", "ว่ายน้ำอยู่ก็เกาะขอบแล้วดึงตัวขึ้นได้ทุกขอบที่เอื้อมถึง ถ้าสูงไปหน่อยกดกระโดดเพื่อพุ่งขึ้นจากน้ำก่อน", "ว่ายน้ำอยู่ใช้ปืนหลักไม่ได้ ปืนพกหรืออาวุธประชิดจะออกมาเอง ขึ้นจากน้ำแล้วปืนหลักกลับมาเอง คู่ต่อสู้ก็ใช้กฎเดียวกัน", "ถนนรอบห้างมีแพ รถบรรทุก และรถจมน้ำให้ปีนและหลบ แนวทุ่นสีส้มบอกสุดเขตสนาม"]});
PN_LIST.unshift({v:'4.10',d:'28 ธ.ค. 2569',ic:'🔩',t:"ช่องรวม กระสุนที่มองเห็น และชุดแปลงเฉพาะกระบอก",tag:['battle'],u:'R',l:["ศูนย์เล็งและศูนย์เล็งพิเศษรวมเป็นช่องเดียว ศูนย์ใหม่อยู่บนสุดและมีป้าย “ใหม่”", "กระสุนและชนิดกระสุนรวมเป็นช่องเดียว สปริงยังใส่คู่กับกระสุนพิเศษได้", "ตัวอย่างกระสุนวางอยู่ข้างปืน ไม่ค้างในรังเพลิงแล้ว กระสุนในแม็กใสเปลี่ยนตามชนิดที่ใส่", "ลูกซองแต่ละชนิดมีสีของตัวเอง ทั้งในแม็ก ที่เก็บลูก และปลอกที่ตกพื้น", "ดึงคันรั้งแล้วลูกเลื่อนถอยไปด้วย เห็นช่องรังเพลิงเปิด", "ชุดแปลงเฉพาะกระบอก 383 ชุด ปืนแต่ละกระบอกมีชุดของตัวเองที่ปืนอื่นใส่ไม่ได้ รูปทรงและลูกเล่นไม่ซ้ำกัน", "ปืนสมมติของ PCM และปืนที่มีกลไกพิเศษอยู่แล้ว 38 กระบอกไม่มีชุดเฉพาะ"]});
PN_LIST.unshift({v:'4.11',d:'28 ธ.ค. 2569',ic:'🔧',t:"ช่องคายปลอกจริงและมือที่จับคันรั้งจริง",tag:['battle'],u:'R',l:["ช่องคายปลอกของปืนทุกกระบอกเจาะจริง มองเห็นลูกเลื่อน ปากลำกล้อง และความลึกข้างใน รูปทรงต่างกันตามปืน", "ปืนที่คายปลอกลงล่าง ทางซ้าย หรือไปข้างหน้า คายถูกทางแล้ว ปลอกออกจากช่องจริง", "ฝาปิดกันฝุ่นเปิดเมื่อลูกเลื่อนขยับครั้งแรก กระสุนที่ค้างในรังเพลิงถอยออกมากับลูกเลื่อน", "นิ้วโป้งกับนิ้วชี้จับคันรั้งจริง มือกับคันรั้งเคลื่อนไปด้วยกันตลอด", "คันรั้งที่อยู่ด้านขวาดึงด้วยมือขวา ส่วนมือซ้ายประคองปืน สไลด์ปืนพกถูกกำจากด้านบน", "ชุดแปลงที่เปลี่ยนกลไกจะเปลี่ยนช่องคายปลอกตามด้วย"]});
PN_LIST.unshift({v:'4.12',d:'28 ธ.ค. 2569',ic:'📏',t:"ลำกล้องยาวจริง QBZ-97 ใหม่ และงานวาดน้อยลง",tag:['battle'],u:'R',l:["ลำกล้องยาวในช่างปืนยาวขึ้นจริงและเห็นชัด ประกับ ศูนย์หน้า และช่องแก๊สยาวตามไปด้วย", "QBZ-97 ปั้นใหม่ตามรูปถ่ายจริง หูหิ้ว ศูนย์หน้า ประกับลายซี่ ซองกระสุน และปลอกลดแสง", "มือ แขน และปืนใช้คำสั่งวาดน้อยลง ภาพเหมือนเดิม", "มีหน้าวัดความเร็วที่ bench.html เปิดบนเครื่องตัวเองแล้วคัดลอกผลได้"]});
PN_LIST.unshift({v:'4.13',d:'28 ธ.ค. 2569',ic:'🏙️',t:"ทุกสนามมีโลกรอบตัว",tag:['battle'],u:'R',l:["43 สนามไม่ได้ลอยอยู่กลางที่ว่างอีกแล้ว มีเมือง โรงงาน ทะเลทราย ภูเขาหิมะ ป่า หมู่บ้าน และทะเล ตามแต่ละสนาม", "ถนนต่อออกไปจากสนาม มีรถวิ่ง ควันโรงงาน เรดาร์หมุน กังหันลม นก และเครื่องบินผ่านเป็นระยะ", "ตั้งได้ที่ กราฟิก หัวข้อ โลกรอบสนาม ค่าต่ำมากยังเป็นแบบเดิม", "แผนที่ กำแพง และเขตเล่นเหมือนเดิมทุกอย่าง"]});
PN_LIST.unshift({v:'4.13.1',d:'28 ธ.ค. 2569',ic:'🧗',t:"ปีนกำแพงบนมือถือใช้ได้แล้ว",tag:['battle'],u:'R',l:["Parkour บนมือถือ แตะกระโดดครั้งเดียวหรือดันจอยเข้าหาขอบก็ปีนขึ้น เดิมต้องกดค้างเท่านั้น","กระโดดเข้าหาแผงวิ่งไต่ตรงๆ จะวิ่งขึ้นกำแพงได้ราวสองเมตร แล้วคว้าขอบหรือถีบออก","วิ่งเลียบกำแพงเริ่มง่ายขึ้น ไม่ต้องวิ่งเร็วก่อน และดันจอยครึ่งเดียวก็ปีนตะแกรงถึงยอด","Parkour ถืออาวุธประชิดได้ เลือกในหน้าโหมด หรือกดปุ่มสลับระหว่างวิ่ง"]});
PN_LIST.unshift({v:'4.14',d:'28 ธ.ค. 2569',ic:'🗺️',t:"REALISM มีแผนที่โลกและไทม์ไลน์",tag:['battle'],u:'R',l:["ทุกสนามของ REALISM มีวัน เวลา และเมืองจริงของมัน อยู่ใน 18 ปฏิบัติการ บางปฏิบัติการเชื่อมต่อกัน","แผนที่โลกจริง ซูมและลากได้ แตะหมุดเพื่อเปิดแฟ้มภารกิจ หรือดูเรียงตามเวลาในหน้าไทม์ไลน์","หน้าโหลดบอกปฏิบัติการ เวลา สถานที่ ฝ่ายที่รบ และภารกิจก่อนหน้ากับถัดไป","เปิดได้จาก แฟ้มปฏิบัติการ ในหน้าแรก หรือปุ่ม แฟ้มภารกิจ ในหน้าเลือกสนาม"]});
PN_LIST.unshift({v:'4.14.1',d:'28 ธ.ค. 2569',ic:'🧗',t:"ปล่องกำแพงฟ้าขึ้นได้บนมือถือ",tag:['battle'],u:'R',l:["Parkour: กดกระโดดค้างในปล่องกำแพงฟ้า จะถีบสลับข้างขึ้นไปเองจนถึงยอด แตะทีละครั้งก็ยังได้","จอยไม่ดึงกลับไปติดกำแพงเดิมหลังถีบออกมา","พอสูงกว่าแท่นถัดไป ปล่อยกระโดด หันไปทางออก แล้วกดกระโดดซ้ำกลางอากาศ"]});
PN_LIST.unshift({v:'4.15',d:'28 ธ.ค. 2569',ic:'🌧️',t:"สนามรบที่ตอบสนอง",tag:['battle'],u:'R',l:["กลางคืนยิงตู้ไฟฝาเหลืองแล้วไฟดับทั้งโซน ไฟฉุกเฉินสีแดงติดแทน สนามใหญ่มีเครื่องปั่นไฟด้วย ยิงโคมทีละดวงก็ยังได้","กระสุนเฉียดมีเสียงแหวกจากข้างที่ผ่าน ถูกยิงใส่ต่อเนื่องขอบจอจะมืดและเสียงอื้อ เล็งและเดินได้ตามปกติ ปิดได้ในตั้งค่า","กระสุนทะลุตามวัสดุ แผ่นยิปซัมกับไม้ทะลุง่าย คอนกรีตกับเหล็กหนาทะลุยาก ยิงเฉียดเหล็กหรือปูนกระสุนแฉลบ","อากาศเปลี่ยนระหว่างแมตช์ เมฆ ฝนปรอย ฝน หมอกบาง หิมะ ฝุ่น พื้นเปียกและมีแอ่งน้ำขึ้นเรื่อยๆ","โดนยิงแล้วเลือดติดปืนและแขนเสื้อ ล้างออกในน้ำ เลือดใกล้หมดจอแดงจางๆ สีซีด หัวใจเต้น และเหมือนจะหมดสติ ปิดได้ในตั้งค่า","รอยเท้าบนหิมะ ทราย และโคลน ฝุ่นตอนคลานและสไลด์ ขึ้นจากน้ำแล้วชุดกับปืนเปียก หยดน้ำ และค่อยๆ แห้ง"]});
PN_LIST.unshift({v:'4.16',d:'28 ธ.ค. 2569',ic:'🌊',t:"สนามน้ำห้าแห่ง วิ่งไต่ผนังได้",tag:['battle'],u:'R',l:["สนามใหม่ห้าแห่ง: FLOODLINE สถานีรถไฟใต้ดิน PRESSURE โรงกรองน้ำ UNDERTOW รีสอร์ต DEEP SIGNAL สถานีใต้ทะเล และ HIGH WATER ตลาดน้ำท่วม เล่นได้ทั้งกลางวันและกลางคืน", "แผงลูกศรเหนือน้ำวิ่งไต่ได้ กระโดดเข้าหาแล้วดันไปข้างหน้า ยิงปืนได้ขณะไต่ กดย่อเพื่อทิ้งตัวลงน้ำ และกระโดดจากน้ำขึ้นแผงได้", "ทุกสนามมีทางใต้น้ำไปโผล่หลังอีกฝ่าย ทางสั้นพอสำหรับหนึ่งลมหายใจ และมีทางเดินบนบกให้เลือกเสมอ", "แฟ้มปฏิบัติการมี TIDE TABLE เพิ่มห้าภารกิจ", "คอมพิวเตอร์เล็งแม่นขึ้นเมื่อถูกยิงเฉียด หลังอ่อนเกินไปในรุ่นก่อน"]});
PN_LIST.unshift({v:'4.17',d:'28 ธ.ค. 2569',ic:'🛰️',t:"ORBITAL: LAST STATION ไร้แรงโน้มถ่วง",tag:['battle'],u:'R',l:["สนามใหม่ในสถานีอวกาศที่ลอยได้ทุกทิศ เจ็ดส่วนเชื่อมกันสามระดับ ทุกคนใส่ชุดอวกาศ บอทบินได้ทั้งสถานี", "บังคับ: ไปทางที่มอง ปุ่มกระโดดขึ้น ปุ่มย่อหรือสไลด์ลง ถีบตัวจากผนังได้ ม้วนตัวด้วยสองปุ่มเหนือจอย หรือ Z กับ Alt ซ้าย ภาพตั้งตรงเอง ปิดได้ในตั้งค่า", "แม็กกาซีนที่ทิ้งตอนบรรจุลอยออกจากมือจริงตามความเร็วของคุณ เด้งผนังได้ คนอื่นเห็นด้วย ปลอกกระสุน ปืนที่ตก และระเบิดก็ลอยเหมือนกัน", "กระจกแตกได้ มีสัญญาณเตือนสี่วินาทีแล้วดูดออกไป บินหนีได้เสมอ จากนั้นแผ่นกั้นจะปิด วาล์วแดงยิงให้พ่นแก๊สได้ และไฟดับทีละส่วน", "ในสนามนี้ใช้รางวัลต่อเนื่องได้เฉพาะ UAV สองแบบกับ Counter-UAV"]});
PN_LIST.unshift({v:'4.18',d:'28 ธ.ค. 2569',ic:'🚀',t:"GRAVESIDE: DEAD ORBIT อู่ต่อยานร้าง",tag:['battle'],u:'R',l:["สนามไร้แรงโน้มถ่วงแห่งที่สอง ใหญ่เกือบสามเท่าของ ORBITAL: LAST STATION สิบส่วนซ้อนกันสามชั้น มีทางอ้อมทั้งบน ล่าง และในท่อ", "สีและป้ายเลขบอกว่าอยู่ส่วนไหน: อู่แห้งขาว โรงประกอบเหลือง เตาปฏิกรณ์ส้ม ลูกเรือเขียว ห้องแช่แข็งฟ้า เขตฉุกเฉินแดง สะพานเดินเรือม่วง", "ในอู่แห้งมียานสองลำที่บินทะลุลำตัวได้ แนะนำเล่นกับบอทจำนวนมาก", "ห้องที่มองไม่เห็นไม่ถูกวาด สถานีทั้งสองแห่งจึงลื่นขึ้น และแสงในสถานีสม่ำเสมอขึ้น", "แก้แสงแดงลอยกลางอากาศในโหมดกลางคืนของ LAST STATION"]});
PN_LIST.unshift({v:'4.19',d:'28 ธ.ค. 2569',ic:'🛰️',t:"เทียบท่าจากยานอวกาศ",tag:['battle'],u:'R',l:["สนามในอวกาศทั้งสองแห่ง (LAST STATION และ GRAVESIDE) เริ่มด้วยยานลำเลียงเข้าเทียบสถานี นั่งรัดเข็มขัดในยาน เห็นยานเข้าเทียบ ตัวล็อกจับ ประตูเปิด แล้วลอยเข้าทีละคน", "แก้จุดเริ่มในสถานีที่กระจัดกระจาย ทั้งสองฝ่ายเริ่มเป็นกลุ่มหน้าประตูเทียบยานของตัวเองแล้ว", "เพิ่มอุโมงค์เทียบยานที่ผนังนอกสองฝั่งของสถานี หลังเริ่มเกมประตูปิดและยานถอนตัวออกไป", "ท่านั่งในยานและชุดอวกาศสีขาวในห้องโดยสาร กดข้ามได้เหมือนเดิม"]});
PN_LIST.unshift({v:'4.20',d:'28 ธ.ค. 2569',ic:'💥',t:"ปืนถีบให้เห็นในมือ",tag:['battle'],u:'R',l:["ปืนถีบในมือให้เห็นทุกนัด ถอยเข้าไหล่ ปากกระบอกเงย บิดเล็กน้อย แล้วค่อยกลับเข้าที่ ทั้งยิงจากเอวและตอนเล็ง", "ปืน 401 กระบอกถีบไม่เหมือนกันสักกระบอก SMG เบาและถี่ ไรเฟิลซุ่มยิงหนักและช้า ลูกโม่สะบัดกว่าปืนพก ชิ้นส่วนที่ลดแรงถีบก็ลดตรงนี้ด้วย", "ยิงรัวแล้วปืนถูกดันเข้าไหล่ทีละนัด ปล่อยไกแล้วค่อย ๆ คืนที่ ไม่เด้งไปมา", "ปืนที่ลำกล้องถอยจริงอย่าง Barrett M82 เห็นลำกล้องถอยแล้ว ส่วนที่ไม่ควรขยับ เช่น คันรั้งของ M4 อยู่นิ่ง", "กล้องไม่สั่นเพิ่ม และกระสุนยังไปตรงที่เล็งเหมือนเดิม", "เพดานที่มองจากด้านล่างแล้วดำสนิทจนเหมือนไม่มี ตอนนี้มองเห็นผิวและสีแล้วในทุกสนามกลางแจ้ง"]});
PN_LIST.unshift({v:'4.21',d:'28 ธ.ค. 2569',ic:'🎯',t:"สไนเปอร์เล็งง่ายขึ้น",tag:['battle'],u:'R',l:["ไรเฟิลซุ่มยิงทุกกระบอกและไรเฟิลลูกเลื่อน ช่วยเล็งบนจอสัมผัสแรงขึ้น ไกลขึ้น และทำงานแม้ตั้งช่วยเล็งเป็นปิด", "กระสุนของปืนกลุ่มนี้โดนง่ายขึ้น เป้าตัวกว้างขึ้นข้างละ 10 ซม. หัวข้างละ 6 ซม. ใช้กับผู้เล่นเท่านั้น คอมไม่ได้", "ไรเฟิลลูกเลื่อนกลุ่ม Marksman ยิงเหนือเอวนัดเดียวจบในระยะใกล้ (ราว 11–24 ม. แล้วแต่ปืน) ไกลออกไปดาเมจตกเร็วกว่าสไนเปอร์"]});
PN_LIST.unshift({v:'4.22',d:'28 ธ.ค. 2569',ic:'🏚️',t:"COLLAPSE ตึกถล่มกลางสนาม",tag:['battle'],u:'R',l:["สนามใหม่ COLLAPSE: AFTERSHOCK กลางเมืองเซาเปาโล ตึกสูง 27 เมตรกลางสนามพังลงมาจริงระหว่างแข่ง กลายเป็นกองซากที่ปีนได้และมีทางลงอุโมงค์", "เครน ปล่องไฟ สะพานลอย และประตูน้ำพังได้ด้วย แต่ละอย่างเปลี่ยนเส้นทางถาวร ยิงหรือระเบิดให้พังเร็วขึ้นได้", "มีไซเรนและนับถอยหลังก่อนทุกครั้ง โดนเศษตึกเจ็บแต่ไม่ตาย คอมก็วิ่งหนีเหมือนกัน", "ยิงหม้อแปลงไฟให้ดับทั้งย่านได้ กระจกและผนังอิฐบางจุดยิงแตกได้", "ปฏิบัติการใหม่ OP-277 AFTERSHOCK"]});
PN_LIST.unshift({v:'4.23',d:'28 ธ.ค. 2569',ic:'📁',t:"บรีฟปฏิบัติการ",tag:['story'],u:'R',l:["แฟ้มปฏิบัติการมีบรีฟครบทั้ง 20 ปฏิบัติการ: เกิดอะไรขึ้น แต่ละฝ่ายต้องการอะไร และถ้าพลาดจะเป็นอย่างไร", "ทุกภารกิจบอกสถานการณ์ตรงหน้าและงานของชุด ก่อนข้อมูลวัน เวลา และพิกัด", "หน้าโหลดเข้าสนามเล่าสถานการณ์ของภารกิจนั้นด้วย"]});
PN_LIST.unshift({v:'4.24',d:'28 ธ.ค. 2569',ic:'🗺️',t:"หน้าโหลดใหม่",tag:['ui','battle'],u:'R',l:["หน้าโหลดสนาม ARENA FPS ทำใหม่ทั้งหน้า: ภาพสนามเต็มจอ ชื่อสนาม ที่ตั้ง เวลา สภาพอากาศ และแฟ้มบรีฟภารกิจ", "แถบโหลดบอกขั้นที่กำลังทำจริงห้าขั้น ไม่มีเปอร์เซ็นต์ปลอม ถ้าเปิดไม่ได้จะบอกว่าหยุดที่ขั้นไหน", "คำเตือนและเคล็ดลับตรงกับสนาม โหมด และเวลากลางคืนที่เลือก", "กด หยุดอ่านแฟ้มก่อน เพื่ออ่านต่อ หรือแตะจอเมื่อพร้อมเพื่อเข้าทันที", "ปิดเสียงห้องยุทธการบนหน้าโหลดได้ในตั้งค่า"]});
PN_LIST.unshift({v:'4.25',d:'28 ธ.ค. 2569',ic:'🌍',t:"สนามรอบโลก",tag:['battle'],u:'R',l:["สนามใหม่เก้าแห่ง: นามิเบีย ฝูเจี้ยน ท่าเรือขั้วโลกรัสเซีย ชวาตะวันออก แอนตาร์กติกา วอชิงตัน และนิวยอร์กสองสนาม กับลอนดอน", "TIMES SQUARE จอโฆษณาทั้งลานสว่างและเปลี่ยนภาพเอง ไฟดับเมื่อไรจอดับด้วย", "จอใน TIMES SQUARE และ PICCADILLY จะขึ้นประกาศจับ WANTED ของตัวละครในเกมเป็นครั้งคราว", "PICCADILLY CIRCUS สนามใหญ่ วงเวียน ระเบียงโค้งสี่ด้าน และสถานีใต้ดิน", "ORBITAL ใหม่: ชุดอวกาศมีไอพ่น แรงโน้มถ่วงต่ำ กระโดดได้สูงกว่าเดิมสองเท่า", "มองดวงอาทิตย์บน ORBITAL แล้วตาพร่าและเสียเลือด และบนโลกข้างล่างมีสงครามนิวเคลียร์ให้เห็น", "ปฏิบัติการใหม่ OP-278 LONG LEASE เก้าภารกิจ พร้อมบรีฟครบ"]});
PN_LIST.unshift({v:'4.26',d:'28 ธ.ค. 2569',ic:'🔥',t:"ป่าไหม้และประตูชัย",tag:['battle'],u:'R',l:["CINDER LINE: ป่าไหม้บนสนามรบเก่า คูสองแนว บังเกอร์ ซากรถถังและเครื่องบิน หมอกควัน ฝุ่น และประกายไฟปลิวทั้งสนาม มองได้ไม่ไกล บอตก็เช่นกัน", "ÉTOILE: ประตูชัยกลางถนนแปดสาย เดินทะลุร้านได้ทุกตึก และปีนนั่งร้านขึ้นไปซุ่มบนดาดฟ้าได้", "ปฏิบัติการใหม่ OP-279 RED ZONE สองภารกิจ"]});
PN_LIST.unshift({v:'4.26.1',d:'28 ธ.ค. 2569',ic:'🧱',t:"แนวเถ้าถ่านเบาเครื่องขึ้น",tag:['fix'],u:'R',l:["CINDER LINE ใช้สามเหลี่ยมน้อยลงราว 40% ที่กราฟิกระดับสูง โดยหน้าตาเกือบเหมือนเดิม"]});
PN_LIST.unshift({v:'4.27',d:'28 ธ.ค. 2569',ic:'📼',t:"กลับไปที่เดิม",tag:['battle'],u:'R',l:["ห้าสนามจาก Campaign: ถนนคาลเดอร์ 17, เวสเปอร์คลับ (คืนที่เปิด), เวสเปอร์ร้าง, หอคอยลอเรล และหอเอกสาร","เวสเปอร์ร้างใช้ตึกเดียวกับเวสเปอร์คลับ แต่เพดานพัง มีทางขึ้นระเบียงใหม่ และฝนรั่วลงถึงพื้น","ปฏิบัติการใหม่ OP-280 RECALL ห้าภารกิจ","มีแค่สถานที่ ไม่มีตัวละครหรือเนื้อเรื่องของ Campaign","แว่นกลางคืน: เล็งด้วยเลเซอร์ ไฟฉาย หรือจุดแดงแล้วภาพไม่มืดอีก","รีโหลดแบบเก็บซองกระสุนเดิมเร็วขึ้นราว 18%","กลางคืน: เอาโคมไฟที่ลอยอยู่เหนือสนามเพลาะ บนลัง และบนต้นไม้ออก เสาไฟในสนามส่องสว่างจริง"]});
PN_LIST.unshift({v:'4.27.1',d:'28 ธ.ค. 2569',ic:'🌘',t:"สุริยุปราคา",tag:['battle'],u:'R',l:["ORBITAL: โลกใหญ่ขึ้นและอยู่ไกลออกไป มีดวงจันทร์บนฟ้า", "ORBITAL กลางคืน: สุริยุปราคาเต็มดวง ดวงจันทร์บังดวงอาทิตย์ เห็นแสงเมืองบนโลก และมองได้โดยไม่ตาบอด"]});
PN_LIST.unshift({v:'4.27.2',d:'28 ธ.ค. 2569',ic:'🛠️',t:"แก้ศูนย์ฝึกจอดำ",tag:['fix'],u:'R',l:["ศูนย์ฝึกรบไม่ขึ้นจอดำแล้ว ทุกบทเข้าเล่นได้ตามปกติ"]});
PN_LIST.unshift({v:'4.28',d:'28 ธ.ค. 2569',ic:'🛰️',t:"NEXUS: แบล็กไซต์ 09",tag:['battle'],u:'R',l:["สนามแรกของยุค NEXUS: ห้องวิจัยที่สร้างครอบสถานีทดสอบ 09 เรือนเก่าสองหลังยังอยู่ข้างใน", "หน้าจอหมวกแบบใหม่ เฉพาะสนามยุค NEXUS: สถานะเพื่อนร่วมทีม และระยะถึงผิวที่เล็งอยู่ เปลี่ยนเองตอนเรียกรางวัลหรือบังคับเครื่อง", "ปฏิบัติการใหม่ OP-349 GLASS VILLAGE ปี 2061", "หอเอกสาร: แผนที่ย่อแสดงผังข้างในแทนหลังคา", "สนามยุคเดิมไม่เปลี่ยน"]});
PN_LIST.unshift({v:'4.29',d:'29 ธ.ค. 2569',ic:'🛰️',t:"NEXUS เต็มรูปแบบ",tag:['battle'],u:'R',l:["เรียกรางวัลจากอุปกรณ์ข้อมือ พร้อมแผนที่ใหญ่ในหน้าจอหมวก เฉพาะสนามยุค NEXUS", "รางวัลใหม่ Grid Scan: สแกนทั้งฐานหนึ่งครั้ง", "รางวัลใหม่ Triad Lance: เลือกสามจุดแล้วยิงจากวงโคจร", "โดรน เครื่องบิน ป้อมปืน และหุ่นรบหน้าตาใหม่ พลังเท่าเดิม", "ทหารสวมเกราะยุคใหม่ จุดที่ยิงโดนเท่าเดิม", "หมู่ลงฐานด้วยแท่นลำเลียงใต้ดิน", "สัญญาณเตือนระบบกักกันล้มเหลว มีแต่ไฟกับเสียง ไม่มีผลกับการรบ"]});
PN_LIST.unshift({v:'4.30',d:'29 ธ.ค. 2569',ic:'🔊',t:'ยกเครื่องเสียงทั้งสนาม',tag:['battle'],u:'R',l:["เสียงในสนาม ARENA FPS ทำใหม่ทั้งระบบ ทุกเสียงมีทิศ ระยะ และทึบลงเมื่อมีกำแพงกั้น", "ปืนของบอทใช้เสียงเดียวกับปืนที่คุณถือ และเปลี่ยนเป็นเสียงไกลเมื่ออยู่ห่าง", "ได้ยินเสียงเท้าของทุกคนตามพื้นที่เหยียบ ย่อตัวแล้วเกือบเงียบ", "ระเบิด โดรน เฮลิคอปเตอร์ และบรรยากาศของแต่ละสนามมีเสียงของตัวเอง", "สนาม NEXUS มีชุดเสียงและดนตรีของยุคตัวเอง", "ตั้งค่าได้ 10 กลุ่มเสียง เสียงรอบทิศสำหรับหูฟัง และคำบรรยายเสียง", "เสียงใหม่ทั้งหมดสร้างด้วยโค้ด ยังไม่ใช่เสียงอัดจริง"]});
PN_LIST.unshift({v:'4.31',d:'29 ธ.ค. 2569',ic:'🪖',t:"NEXUS: หูฟังและกระจกหมวก",tag:['battle'],u:'R',l:["สนาม NEXUS ไม่หยิบนาฬิกาหรือแท็บเล็ตแล้ว เรียกรางวัลผ่านชุดหูฟังบนหมวก", "รางวัลที่ต้องเลือกจุดใช้กระจกหมวก มองไปที่ไหนก็เลือกตรงนั้น ปืนยังอยู่ในมือ", "คลื่นสแกนวางจุดบนพื้นผิวจริง สีเขียวเลือกได้ สีแดงมีหลังคาหรือไกลเกินไป", "หลายเป้าหมายมีหมายเลขตั้งอยู่ในสนามจริง", "กดปุ่มบรรจุเพื่อมองพื้นที่จากด้านบนเมื่อจุดนั้นมองไม่เห็น", "บังคับโดรนและเครื่องบินผ่านภาพในกระจกหมวก"]});
PN_LIST.unshift({v:'4.32',d:'29 ธ.ค. 2569',ic:'📡',t:"NEXUS: เครือข่ายปฏิบัติการ",tag:['battle'],u:'R',l:["รางวัลใหม่ 8 อย่างเฉพาะสนาม NEXUS", "Ghostline, Veil Array และ Spectre Link สำหรับสอดแนมและต่อต้านการสอดแนม", "Sentinel Node, Hammerfall และ Overwatch สำหรับคุมพื้นที่", "Orbital Lance และ Breaker สำหรับโจมตี ทุกอย่างมีวิธีหยุด", "BLACKSITE 09 ทำงานจริงรอบตัวคุณ มีแขนกล รถขนของใต้เพดาน โดรนตรวจ จอ และบานเลื่อน", "หน้าจอหมวกบอกว่าเครื่องของฝั่งคุณตัวไหนทำงานอยู่และเหลือกี่วินาที"]});
PN_LIST.unshift({v:'4.33',d:'29 ธ.ค. 2569',ic:'🔧',t:'อาวุธโครงการ NEXUS',tag:['battle'],u:'R',l:['ARENA FPS: อาวุธใหม่ 16 กระบอกของยุค NEXUS ออกแบบเองทั้งหมด ใช้ได้เฉพาะแผนที่ยุค NEXUS','เจ็ดกระบอกเปลี่ยนรูปได้จริงในมือ (ปุ่มเปลี่ยนโหมด): VXR-12 Manticore ลูกซองกับปืนกลมือ, ARX-9 Splinter, Helix Paradox, KX-40 Breacher ที่มีท่อยิงลูกระเบิดของตัวเอง, Raven Shift, Nova-12 Afterburn และ Horizon-40 Vector','ระหว่างเปลี่ยนรูปยิงไม่ได้ และการเปลี่ยนไม่เติมกระสุนให้','หน้าจอบอกรูปที่ใช้อยู่และรูปที่จะเปลี่ยนไป']});
PN_LIST.unshift({v:'4.34',d:'29 ธ.ค. 2569',ic:'🏗️',t:'แผนที่ NEXUS หกแห่ง',tag:['battle'],u:'R',l:["แผนที่ใหม่ 6 แห่งของยุค NEXUS: เล็ก SKYHOOK (แรงขับ) กับ TIDE CORE (ดำน้ำได้) กลาง LINE ZERO กับ SWARMWORKS (แรงขับ) ใหญ่ ATOLL 9 (ดำน้ำได้) กับ TERRACE 61 (แรงขับ)", "ทั้งหกแห่งพังได้: ผนังบาง กระจก ลัง ถังระเบิด และของชิ้นใหญ่ที่ถล่มลงมาจริง เช่น แท่นลอย หลังคาโรงงาน ถังน้ำ ถล่มแล้วกลายเป็นที่กำบัง", "แก้ประตูที่อยู่ติดบันไดใน 37 แผนที่ บางบานเลื่อนออกไป บางบานเป็นหน้าต่างหรือผนัง"]});
PN_LIST.unshift({v:'4.35',d:'29 ธ.ค. 2569',ic:'🦿',t:'ปืนของใครของมัน และโครงเสริมแรง NEXUS',tag:['battle'],u:'R',l:["ปืนที่ตกพื้นเป็นของมันเอง: หยิบปืนของใครมา จะได้ชิ้นส่วน ลายปืน และกระสุนของกระบอกนั้น ไม่ใช่ชุดแต่งของคุณ", "บอทแต่ละคนถือปืนไม่เหมือนกัน พร้อมชิ้นส่วนที่ใส่ได้จริงใน Gunsmith และเปลี่ยนชุดใหม่ทุกครั้งที่เกิด", "ยุค NEXUS เคลื่อนที่ด้วยโครงเสริมแรง: วิ่งเร่งเร็วและนานกว่า กระโดดสูงและไกลกว่า สไลด์ไกลตามความเร็วที่เข้า และปีนขอบสูงถึง 2.7 เมตรได้", "แผนที่ยุคปัจจุบันเคลื่อนที่เหมือนเดิมทุกอย่าง"]});
PN_LIST.unshift({v:'4.36',d:'29 ธ.ค. 2569',ic:'🛰️',t:'เหตุการณ์ใหญ่และจอหน้ากาก NEXUS',tag:['battle'],u:'R',l:["เหตุการณ์ใหญ่บนแผนที่ NEXUS: เศษจากวงโคจรตก อากาศยานเสียการควบคุม ยานลำเลียงตก และระบบแรงดันระเบิด มีวงแดงและเสียงเตือนก่อนเสมอ ซากที่เหลือใช้เป็นที่กำบังได้", "BLACKSITE 09: หลังคาและผนังห้องทดลองพังได้จริง เปิดทางใหม่กลางเกม", "รางวัลที่ต้องเลือกจุดในยุค NEXUS ไม่ต้องเล็งพื้นแล้ว: มือซ้ายปัดหน้ากาก แผนที่เลื่อนเข้ามา ลากเพื่อเลื่อน ถ่างนิ้วหรือล้อเมาส์เพื่อซูม แตะเพื่อเลือกจุด แล้วยืนยัน", "ขีปนาวุธร่อนก็ใช้จอหน้ากากแบบเดียวกัน แผนที่ยุคปัจจุบันยังใช้แท็บเล็ตเหมือนเดิม", "ปิดเหตุการณ์ใหญ่ได้ที่ตัวเลือกเหตุการณ์ในสนาม ก่อนเริ่มเกม"]});
PN_LIST.unshift({v:'4.37',d:'29 ธ.ค. 2569',ic:'🎒',t:'หน้าชุดอาวุธใหม่',tag:['battle'],u:'R',l:["หน้าชุดอาวุธทำใหม่ทั้งหมด: ของที่เลือกอยู่โชว์เป็นโมเดลจริงขนาดใหญ่กลางจอ พร้อมชิ้นส่วนและลายที่ใส่อยู่ ลากเพื่อหมุน ซูม และดูเต็มจอได้", "แถบหกหมวดด้านล่าง: ปืนหลัก ปืนรอง อุปกรณ์ยุทธวิธี อุปกรณ์สังหาร อาวุธประชิด และรางวัลต่อเนื่อง เลื่อนเลือกของในแถบเดียวกัน", "หน้าเดียวกันทั้งก่อนเริ่มและระหว่างแมตช์ Gunsmith ทุกช่องอยู่ครบ", "ชุดที่บันทึกอยู่ด้านบน สลับ เปลี่ยนชื่อ ทำสำเนา ลบ และบันทึกทับได้ บอกชัดเมื่อยังไม่ได้บันทึก และถามก่อนออก", "หน้าตาเปลี่ยนตามยุคของแผนที่ ใช้ลูกศร เลข 1–6 และจอยได้"]});
PN_LIST.unshift({v:'4.38',d:'29 ธ.ค. 2569',ic:'🗂️',t:'ปฏิบัติการรวมเป็นแคมเปญ',tag:['battle'],u:'R',l:["ปฏิบัติการทั้งหมดจัดเป็นแคมเปญ: เปิดทีละแคมเปญแล้วเห็นปฏิบัติการข้างในเรียงตามวันที่ ทั้งในเมนู ARENA FPS และแฟ้มปฏิบัติการ", "กรองตามยุค ค้นหาชื่อ เมือง หรือสนาม และเรียงเก่าไปใหม่หรือใหม่ไปเก่าได้", "วันที่เขียนแบบเดียวกันทั้งเกม เช่น 9 มีนาคม 2061 และไทม์ไลน์แสดงครบทุกปฏิบัติการ รวมปี 2061 ที่เคยตกขอบ", "ไม่มีปฏิบัติการหรือสนามไหนถูกลบ รหัสและความคืบหน้าเดิมใช้ได้เหมือนเดิม"]});
PN_LIST.unshift({v:'4.39',d:'29 ธ.ค. 2569',ic:'🚆',t:'รถไฟที่ไม่หยุดวิ่ง',tag:['battle'],u:'R',l:["ใหม่ RUNNING BULLET: สนามบนรถไฟที่วิ่งอยู่จริง แปดตู้ สู้ได้ทั้งข้างในและบนหลังคา", "บนหลังคามีโครงเหล็กและป้ายต่ำผ่านมา หวูดจะดังก่อนและหน้าจอนับถอยหลังให้ ย่อตัวให้ทัน", "ผ่านทุ่ง ป่า สถานี สะพาน และอุโมงค์ที่มืดลงจริง ประตูตู้เลื่อนเปิดเอง ตกจากรถคือตาย", "เปิดฉากแบบใหม่: ทั้งชุดนั่งปนมากับขบวน หัวหน้าดูนาฬิกา “ถึงเวลาแล้ว” แล้วแต่ละคนหยิบปืนของตัวเองออกจากกระเป๋า กดข้ามได้", "ภารกิจใหม่ OP-281 ต่อจากหีบที่ปารีส"]});
PN_LIST.unshift({v:'4.40',d:'29 ธ.ค. 2569',ic:'⛰️',t:'ลงไปใต้ภูเขา',tag:['battle'],u:'R',l:["ใหม่ DEEP EARTH: ถ้ำใต้ภูเขาห้าชั้น ตั้งแต่ลานบนผิวดิน ถ้ำชั้นบน ฐานเหล็กกลางถ้ำ ทะเลสาบใต้ดิน ไปจนถึงห้องปฏิบัติการลับชั้นล่างสุด", "สลิงไฟฟ้าแนวดิ่งหกเส้น เกาะขึ้นหรือลงได้สองชั้น กดกระโดดเพื่อเกาะและปล่อยมือ ระหว่างอยู่บนสลิงยิงไม่ได้และโดนยิงได้", "ผนังห้องทดลอง แผ่นเหล็ก และหินเหนือหัวบางก้อนยิงจนพังหรือร่วงลงมาเป็นที่กำบังได้", "บันไดลิง ทางลาดหิน และบันไดเชื่อมทุกชั้น บอทใช้สลิงและบันไดลิงเป็น", "เปิดฉากแบบใหม่: ทั้งชุดเกี่ยวเชือกแล้วโรยตัวจากปากถ้ำลงไปสิบแปดเมตร กดข้ามได้", "ไฟในถ้ำดับและกระพริบเมื่อไฟฟ้าขัดข้อง บางดวงติดไฟแดงสำรอง แสงแดดจากปากถ้ำยังอยู่", "ภารกิจใหม่ OP-282 ต่อจากรถไฟ"]});
PN_LIST.unshift({v:'4.41',d:'29 ธ.ค. 2569',ic:'🎖️',t:'ยุคสงครามโลกครั้งที่สอง',tag:['battle'],u:'R',l:['แผนที่ยุค WWII หกแห่ง: BOCAGE ในนอร์มังดี RED FOUNDRY ในสตาลินกราด HALT 40 ใกล้เอลอาลาเมน CORAL STRIP บนหมู่เกาะโซโลมอน FROST ROAD ในอาร์แดนส์ และ LAST STREET ในเบอร์ลิน','BURIED LINE: เมืองถนนเดียวในลิมเบิร์ก ปืนใหญ่ถล่มถนนกลางแมตช์จนทรุดลงไปเจออุโมงค์รถรางเก่า แล้วสู้กันได้ทั้งบนดินและใต้ดิน','การลงพื้นที่ตามยุค: WWII ใช้เครื่องบินลำเลียง เรือยกพล และรถบรรทุก ส่วน NEXUS ใช้ VTOL ยานลำเลียง และการกระโดดจากเพดานบินสูง','อาวุธ 43 แบบของยุคนั้น รุ่นใหม่ 33 แบบ เช่น M1 Garand, Lee-Enfield, SVT-40, Thompson, MP 40, Sten, Bren และ Luger พร้อมปีที่ใช้ กระสุน และประวัติย่อในหน้าจัดชุด','แผนที่ยุคไหนใช้ได้แต่อาวุธ อุปกรณ์ และรางวัลของยุคนั้น ชุดของ WWII เก็บแยกจากชุดปกติ','บอตแต่ละฝั่งแต่งเครื่องแบบและถือปืนของกองทัพตัวเอง และไม่มีใครถือปืนที่ยังไม่ผลิตในปีนั้น','การเคลื่อนที่แบบทหารราบ: ปืนหนักทำให้ช้าลง ไม่มีสไลด์ยาวแบบสมัยใหม่','หน้าโหลด หน้าจอ และฉากจบแบบเอกสารสมัยสงคราม เสียงปืนใหญ่และเครื่องบินไกล ๆ รอบสนาม','เรื่องใหม่ THE DEEP SURVEY ในแฟ้มปฏิบัติการ สงครามเป็นเรื่องจริง ส่วนปฏิบัติการในเกมเป็นเรื่องแต่ง','DEEP EARTH มีชื่อห้องบนแผนที่แล้ว']});
PN_LIST.unshift({v:'4.42',d:'29 ธ.ค. 2569',ic:'🪶',t:'เล่นยาวได้เบาขึ้น',tag:['battle'],u:'R',l:['แก้หน่วยความจำที่โตขึ้นทุกครั้งที่จบแมตช์ใน ARENA FPS ฉากเก่าค้างอยู่ทั้งฉาก ตอนนี้ออกแล้วคืนหมด เล่นต่อกันหลายแมตช์จึงเบาขึ้น','ปืนลูกเลื่อนยุคสงครามโลกสิบกระบอกต้องชักลูกเลื่อนทุกนัดจริงแล้ว และได้ตัวช่วยเล็งแบบสไนเปอร์เหมือนปืนลูกเลื่อนอื่น','ลูกซองปั๊ม Winchester M1897 และ M12 ชักปั๊มทุกนัดและแรงขึ้นต่อนัด','แผนที่ WWII มีชุดรางวัลต่อเนื่องของตัวเอง ไม่ปนกับชุดปกติ และอุปกรณ์ใช้ชื่อของยุคนั้น เช่น Mk 2 และ TNT','หน้าเลือกปืนยุคสงครามโลก: ปืนยาวไม่ลอดใต้แผงค่าพลังแล้ว และปืนที่แรงไม่ลดตามระยะแสดงเป็น ∞']});
PN_LIST.unshift({v:'4.43',d:'29 ธ.ค. 2569',ic:'🔭',t:'ชิ้นส่วนตามยุคสงครามโลก',tag:['battle'],u:'R',l:['บนแผนที่ WWII ปืนทุกกระบอกใส่ได้เฉพาะชิ้นส่วนที่มีในยุคนั้น: กล้องเล็งสมัยสงครามบนไรเฟิลที่มีรุ่นพลซุ่มยิง แผ่นรองแก้ม ยางรองไหล่ โช้กลูกซอง และกระสุนเจาะเกราะ ส่องวิถี เพลิง','จุดแดง เลเซอร์ ที่เก็บเสียง ด้ามจับหน้า แม็กเสริม ชุดแปลงปืน และของสมัยใหม่อื่น ๆ ถูกเอาออกจากยุคนั้น บอตก็เช่นกัน ชุดที่บันทึกไว้สำหรับแผนที่อื่นไม่ถูกแตะ','Mosin–Nagant บนแผนที่ WWII ใช้ศูนย์เหล็กแทนกล้องสมัยใหม่ และใส่กล้องสมัยสงครามได้ Kar98k ก็ใส่ได้','แก้ชุดแต่งปืน WWII ที่บันทึกแล้วไม่ถูกอ่านกลับมาเมื่อเปิดเกมใหม่']});
PN_LIST.unshift({v:'4.44',d:'29 ธ.ค. 2569',ic:'🗺️',t:"แผนที่กระดาษ โทรศัพท์สนาม และปืนใหม่ยุค WWII",tag:['battle'],u:'R',l:["ปืนจริงยุคสงครามโลกครั้งที่สองเพิ่ม 14 กระบอก: VG 1-5, AVS-36, De Lisle, Owen, MP 28, Lanchester, PPD-40, Lewis, M1941 Johnson, Type 99, M1919A6, Browning Auto-5, Mauser C96, Enfield No.2 รวมเป็น 57 กระบอก", "สนาม WWII เรียกการสนับสนุนด้วยแผนที่กระดาษกับโทรศัพท์สนาม แทนแท็บเล็ต เลเซอร์ และวิทยุสมัยใหม่", "เครื่องบินใบพัดแทนเครื่องบินเจ็ต: เครื่องบินดำทิ้งระเบิด เครื่องบินขับไล่ เครื่องบินทิ้งระเบิดสี่เครื่องยนต์ และเครื่องบินตรวจการณ์ พร้อมลังไม้และกระสอบทราย", "รางวัลใหม่บนสนาม WWII: Spotter Plane และ Rocket Barrage ทุกรางวัลมีชื่อตามยุค", "แก้ฝาช่องคัดปลอกที่เป็นลายไม้บนปืนเก่าหลายกระบอก"]});
PN_LIST.unshift({v:'4.45',d:'29 ธ.ค. 2569',ic:'📏',t:"ปืนจริงขนาดเท่าของจริง และลูกโม่ทำใหม่",tag:['battle'],u:'R',l:["เทียบความยาวปืนจริง 154 กระบอกกับขนาดที่เผยแพร่ เดิมคลาดเกิน 5% อยู่ 81 กระบอก ตอนนี้ไม่มีแล้ว ปืนพกสั้นลงเท่าจริง ปืนยุค WWII และสไนเปอร์ยาวขึ้นเท่าจริง", "ลูกโม่ทุกกระบอกปั้นใหม่: โครงปืน โกร่งไก นกสับ ร่องลูกโม่ และด้ามจับตามแบบของแต่ละรุ่น", "แก้รูปทรงที่ผิด: BAR ไม่มีด้ามปืนพกแยก, M14/M21 ไม่มีท่อโผล่หลังโครงปืน, โกร่งไก Ithaca 37 และ DP-12, ท้าย RPG-7 เปิดเป็นกรวย, โม่ MGL มีร่อง", "แมกกาซีนเหล็กมีสันตามแนวยาวแบบของจริง ด้ามและพานท้ายไม้โค้งมนขึ้น", "ค่าปืน แรงถีบ ของแต่ง และชุดที่บันทึกไว้เหมือนเดิม"]});
PN_LIST.unshift({v:'4.46',d:'29 ธ.ค. 2569',ic:'⚡',t:"ลดอาการกระตุกกลางแมตช์ และเก็บงานปืน",tag:['battle'],u:'R',l:["ปืนของบอทเตรียมครบทุกระยะตั้งแต่หน้าโหลด เดิมเกมหยุดสร้างปืนกลางแมตช์ทุกครั้งที่เห็นปืนใหม่หรือมีคนล้ม", "รายชื่อการกำจัดไม่ทำให้ภาพสะดุดแล้ว", "เข็มทิศและแผนที่ย่อวาดเบาลง", "กล่องกระสุนปืนกลมีฝา สลัก และสันโลหะ ฐานแมกกาซีนเหล็กบางเท่าของจริง แผ่นยางรองไหล่โค้งมน", "หน้าแต่งปืนโหลดโมเดลชุดใหม่ให้ผู้เล่นเดิมแล้ว"]});
PN_LIST.unshift({v:'4.47',d:'29 ธ.ค. 2569',ic:'🔩',t:"ลูกเลื่อนและลูกโม่ยุค WWII ทำงานถูกต้อง",tag:['battle'],u:'R',l:["ไรเฟิลลูกเลื่อนยุค WWII 11 กระบอก: คันรั้งยกขึ้นและถอยสุดทาง มือจับคันรั้งจริง ช่องคายปลอกเปิดเห็นนัดถัดไป เดิมลูกเลื่อนแทบไม่ขยับ", "Webley Mk VI และ Enfield No.2 หักลำกล้องลงเพื่อบรรจุแบบของจริง ไม่ใช่เหวี่ยงโม่ออกข้าง", "ความเร็วและค่าปืนเหมือนเดิม"]});
PN_LIST.unshift({v:'4.48',d:'30 ธ.ค. 2569',ic:'🎯',t:"แรงถีบสมจริงขึ้น แยกเป็นเล็ง ปืน กล้อง และการคืนตัว",tag:['battle'],u:'R',l:["กล้องตอบสนองต่อทุกนัดเล็กน้อยตามชนิดปืน จุดเล็งกลางจอไม่ขยับตาม และไม่ซูม เปิดโหมดลดการเคลื่อนไหวแล้วส่วนนี้จะหายไป", "หยุดยิงแล้วปืนค่อย ๆ คืนที่เดิม เดิมดีดกลับทันที", "ยิงจากเอวต่างกันตามชนิดปืน ปืนกลส่ายข้างมากสุด ปืนกลมือเชิดน้อย", "เพิ่งลงพื้นหรือเพิ่งหยุดสปรินต์ แรงถีบมากขึ้นชั่วครู่ ยิงยาวแล้วปืนส่ายข้างมากขึ้น", "ขนาดกระสุนมีผลต่อแรงถีบด้วย ความเร็วยกเล็งและการควิกสโคปเท่าเดิม"]});
PN_LIST.unshift({v:'4.49',d:'30 ธ.ค. 2569',ic:'🪖',t:"ล็อบบี้ก่อนแมตช์ และหน้าชุดอาวุธแบบใหม่",tag:['battle'],u:'R',l:["ปุ่ม QUICK PLAY ใน ARENA FPS เข้าล็อบบี้ก่อนแมตช์ เห็นทหารของคุณถือปืนที่เลือก โหวตสนามจากสามแห่ง แล้วเริ่มเองเมื่อหมดเวลา", "ภารกิจวันนี้สามข้อ เปลี่ยนทุกวัน ข้อละ 100 XP ครบทั้งสามได้อีก 150", "หน้าชุดอาวุธจัดใหม่ ชุดที่บันทึกอยู่ซ้าย ช่องอาวุธอยู่กลาง ทหารถือปืนจริงอยู่ขวา หมุนดูได้", "ฉากหลังเปลี่ยนตามยุค ปัจจุบัน NEXUS และ WWII", "ยังไม่มีออนไลน์ ผู้เล่นอื่นในล็อบบี้เป็นบอทและมีป้าย BOT ทุกคน"]});
PN_LIST.unshift({v:'4.50',d:'30 ธ.ค. 2569',ic:'🔫',t:"Gun Game สุ่มปืนและของแต่งใหม่ทุกแมตช์",tag:['battle'],u:'R',l:["ทุกแมตช์สุ่มปืนใหม่ 15 กระบอกพร้อมของแต่ง แล้วจบที่มีด ทุกคนได้ลำดับเดียวกัน บอทด้วย", "สนาม WWII ใช้เฉพาะปืนและของแต่งของยุคนั้น สนาม NEXUS มีปืน NEXUS ปนอยู่ด้วย", "โดนมีดแล้วถอยหนึ่งขั้น เกิดใหม่พร้อมปืนของขั้นนั้นจริง เดิมยังถือปืนเดิม", "ขั้นสุดท้ายเป็นมีดแล้ว เดิมเป็นอาวุธประชิดชิ้นอื่น"]});
PN_LIST.unshift({v:'4.51',d:'30 ธ.ค. 2569',ic:'🔄',t:"รีโหลดตอนกระสุนหมด มีสองแบบ",tag:['battle'],u:'R',l:["ปืน 155 กระบอกที่มีทั้งปุ่มปล่อยลูกเลื่อนและคันรั้ง: รีโหลดตอนกระสุนหมดจะสุ่มว่ากดปุ่มปล่อยลูกเลื่อน หรือดึงคันรั้ง (ปืนพก: กดคันค้างสไลด์ หรือดึงสไลด์) แบบกดปุ่มออกบ่อยกว่า","รีโหลดตอนกระสุนหมดนานขึ้น 0.5 วินาทีเท่ากันทุกกระบอก รวมถึงบอต ทั้งสองแบบใช้เวลาเท่ากัน","รีโหลดตอนกระสุนยังเหลือใช้เวลาเท่าเดิม","สายตาหันไปมองจุดที่มือกำลังทำงานเล็กน้อย แล้วกลับมาก่อนยกปืนขึ้น (ปิดเมื่อเปิดโหมดลดการเคลื่อนไหว)","ปืนบูลพัป: ปุ่มปล่อยลูกเลื่อนย้ายไปอยู่เหนือซองกระสุน"]});
PN_LIST.unshift({v:'4.52',d:'30 ธ.ค. 2569',ic:'🎖️',t:"หน้าเล่นใหม่ ชุดสนาม แมตช์ส่วนตัว และฉากที่เปลี่ยนไปทุกครั้ง",tag:['battle'],u:'R',l:["เปิด ARENA FPS มาเจอหน้าเล่นเลย: QUICK PLAY สุ่มโหมดกับสนามให้ เลือกโหมดที่อยากให้สุ่มได้ และมีชุดสนามให้เลือก 12 ชุด เช่น สนามเล็ก WWII NEXUS กลางคืน และสนามใหญ่", "PRIVATE MATCH อยู่ใต้ QUICK PLAY เลือกโหมด สนาม และกติกาเองได้ที่นี่ที่เดียว", "ฉากหลังเปลี่ยนทุกครั้งที่เข้า: หมู่ลาดตระเวน นั่งบนรถถัง ในห้องโดยสาร ท่ามกลางฝน หิมะ หมอก ทะเลทราย ถนนกลางเมือง หรือทุ่งไฟ หน้ารอแมตช์ใช้ฉากใกล้เคียงสนามถัดไป", "แต่ละเมนูมีมุมกล้องของตัวเอง: ปืนระยะใกล้ ด้านข้าง และด้านหลัง", "ทหารในเมนูจับอาวุธแบบคนจริง: นิ้วกำด้ามและรองปืนตามรูปของอาวุธแต่ละชิ้น นิ้วชี้แนบข้างไกปืน ข้อมือ ศอก และท่ายืนเป็นธรรมชาติขึ้น", "ยังไม่มีออนไลน์ ทุกคนนอกจากคุณเป็นบอท"]});
PN_LIST.unshift({v:'4.53',d:'30 ธ.ค. 2569',ic:'🧍',t:"รูปร่างทหารใหม่ทั้งตัว",tag:['battle'],u:'R',l:["ลำตัว ไหล่ แขน สะโพก และขาเป็นผิวต่อเนื่องชิ้นเดียว ไม่มีช่องว่างที่ไหล่และสะโพกแล้ว","ไหล่ อก เอว ต้นขา เข่า น่อง คอ ศีรษะ และรองเท้ามีรูปทรงแบบคนจริง ผ้ามีรอยยับตามข้อต่อ","เกราะยุค NEXUS เป็นแผ่นโค้งตามลำตัว แทนกล่องสี่เหลี่ยม","มือทั้งสองข้างของทหารคนอื่นจับปืนจริงทุกท่า","จุดที่ยิงโดน การเคลื่อนไหว และสีทีมเหมือนเดิม"]});
PN_LIST.unshift({v:'4.54',d:'30 ธ.ค. 2569',ic:'💨',t:"เบลอตามความเร็ว",tag:['battle'],u:'R',l:["วิ่งและสปรินต์: ขอบภาพพร่าเป็นเส้นเบา ๆ ตามความเร็ว กลางภาพและปืนยังชัด","เจ็ตแพ็ก สไลด์ด้วยแรงขับ ไต่ผนัง และตัวขับในสนามไร้น้ำหนัก: พร่าแรงตอนเริ่มพุ่ง แล้วค่อย ๆ ลดลง","ปรับได้ที่ตั้งค่ากราฟิก หมวดเอฟเฟกต์ภาพ: ปิด ต่ำ กลาง สูง","กราฟิกต่ำปิดไว้ก่อน และปิดเสมอเมื่อเครื่องตั้งลดการเคลื่อนไหว","ความเร็ว เชื้อเพลิง และการยิงเหมือนเดิม"]});
PN_LIST.unshift({v:'2.0',d:'30 ธ.ค. 2569',ic:'🎖️',t:"ARENA FPS โฉมใหม่ · โหลดไวขึ้น · ทางเดินโล่งขึ้น",tag:['battle'],u:'R',l:["ภาพ: ขอบตู้และกำแพงสึกจนเห็นเนื้อเหล็ก คราบน้ำไหล ฝุ่นตามซอก รั้วต้นไม้และต้นไม้เป็นใบจริง พื้นหญ้า รอยพับบนเสื้อ ปืนมีรอยขีดและฝุ่น","ควันและระเบิด: ควันเป็นก้อนรับแสงแดด ระเบิดมีลูกไฟ เสาควันดำ ฝุ่นจากพื้น และเศษกระเด็น","ตั้งค่ากราฟิกใหม่: ขอบสึกและคราบ (ปิด / สีและคราบ / เต็ม) ชุดสูงขึ้นไปเปิดเต็ม ชุดกลางลงมาปิดไว้","เข้าเกมไวขึ้น: กดแล้วขึ้นจำนวนไฟล์ที่โหลดทันที เมนูมาก่อน ทหารตามมา ปืนของคนอื่นประกอบระหว่างนับถอยหลัง","แก้: ออกจาก ARENA FPS แล้วกลับเข้ามา กดเล่นแล้วบางครั้งไม่เกิดอะไรขึ้น","สนาม 53 แห่ง: ขยับลัง รถ และแผงที่ขวางประตูหรือทางเดิน 97 จุด ผังเดิมทั้งหมดยังอยู่","BULLET: คนที่ตกเข้าไปในห้องคนขับรถไฟออกมาได้แล้ว · HIGH TERRACE: ซอยหลังร้านมีลังให้ปีนออก","ชุดที่แนะนำแบ่งใหม่ ตามระยะ: ระยะประชิด สมดุล ระยะไกล และตามแนวเล่น: เคลื่อนที่ ยกไว คุมแรงถีบ สนับสนุน ลอบเร้น ระยะประชิดใช้กล้อง ELO กับไฟฉาย","ไฟฉายติดปืนทำให้คนที่มองเข้ามาตาพร่าในระยะ 16 เมตร ทั้งคุณและบอต แลกกับการถูกเห็นง่ายจากด้านข้าง เสียงดังขึ้น และยกปืนช้าลง"]});
PN_LIST.unshift({v:'2.1',d:'30 ธ.ค. 2569',ic:'🤹',t:"ทหารไม่ค่อยมืออาชีพ",tag:['battle'],u:'R',l:["เปลี่ยนกระสุนแบบตลก 18 ท่า เช่น เรียกแม็กกาซีนมาหามือ โยนปืนทิ้งแล้วหยิบใหม่ ใส่กลับหัว เลือกความถี่ได้ และปิดทีละท่าได้","เปลี่ยนกระสุนจริงจังอีก 13 แบบ ต่างกันตามปืน เช่น แม็กกาซีนชนแม็กกาซีนของปืนตระกูล AK เวลาและกระสุนเท่าเดิมทุกท่า","แม็กกาซีนของปืน 90 กระบอกมีขนาดตรงกับกระสุนแล้ว ปืนพกก็ด้วย มีชื่อกระสุนเขียนบนแม็กกาซีน","แม็กกาซีนหลุดมือเมื่อถูกกดดันหนัก 3 ถึง 5 % ช้าลง 0.3 ถึง 0.5 วินาที บอตก็โดนเหมือนกัน ปิดแยกได้","สะดุ้งเมื่อกระสุนเฉียด ก้มหลบระเบิด หอบเมื่อถูกกดดัน ชำเลืองแม็กกาซีนที่ใกล้หมด ไม่กระทบจุดเล็ง","ยืนว่างนาน ๆ จะดูนาฬิกา ขยับหมวก ตรวจปืน บางครั้งก็เต้น","ห้าบุคลิก: ใจเย็น ขี้กังวล เหนื่อยล้า มั่นใจ ซุ่มซ่าม","เพลงหยุดเองเมื่ออยู่ในแมตช์ ARENA FPS และ REALISM LEGACY แล้วเล่นต่อเมื่อออก เปิดกลับได้ในตั้งค่าเสียง","สนามซ้อมยิงและสนามทดสอบมีปุ่มลองทุกท่า ตั้งค่าที่ อีสเตอร์เอ้กและมุกตลก"]});
PN_LIST.unshift({v:'2.2',d:'31 ธ.ค. 2569',ic:'🔩',t:"Vector และ Bizon ตรงกับของจริง",tag:['battle'],u:'R',l:["KRISS Vector แม็กกาซีนอยู่ตำแหน่งจริงแล้ว เอียงและอยู่ค่อนไปข้างหน้า","กลไก Super V ของ Vector: ลูกเลื่อนถอยแล้วดำลงข้างหลังแม็กกาซีน กดดูปืนสองครั้งเพื่อมองทะลุเข้าไปข้างใน","PP-19 Bizon ประกับหน้าเหล็กยาวมีช่องระบายอากาศ แม็กกาซีนเกลียว 64 นัดและปลายลำกล้องแบบใหม่","Gun Game มี 25 กระบอกแล้วจบที่มีด เวลาแมตช์ 15 นาที"]});
PN_LIST.unshift({v:'2.21',d:'31 ธ.ค. 2569',ic:'🧹',t:"แก้แฟ้มตัวละครค้าง และ Gun Game กระตุก",tag:['battle'],u:'R',l:["แฟ้มตัวละครและแถบรูปเลื่อนไม่ค้างอยู่หลัง REALISM, ARENA FPS และ BRAWL อีกแล้ว","Gun Game ไม่กระตุกตอนได้ปืนใหม่ เตรียมปืนทุกกระบอกไว้ก่อนเริ่ม","Gun Game: ฟาดด้วยปืนไม่นับเป็นขั้นของคุณ แต่ทำให้ศัตรูถอยหนึ่งขั้น","ยิงโดนคนที่ยืนซ้อนกันได้แล้ว ก่อนหน้านี้กระสุนทะลุผ่าน","FFA และ Gun Game เกิดในจุดที่ปลอดภัยกว่าเดิม ไม่เกิดทับใครและไม่ซ้ำที่เดิม"]});
PN_LIST.unshift({v:'2.3',d:'31 ธ.ค. 2569',ic:'🎒',t:"อุปกรณ์เฉพาะทาง 24 ชิ้น และหน้าผลงาน",tag:['battle'],u:'R',l:["ARENA FPS มีอุปกรณ์เฉพาะทาง 24 ชิ้น ใส่ได้หมวดละหนึ่งชิ้น คือการเคลื่อนที่ การต่อสู้ และการลาดตระเวน ทำงานเองโดยไม่ต้องกดปุ่ม", "ช่องใส่ทั้งสามอยู่มุมล่างซ้ายของหน้าหลัก และอยู่ในชุดอาวุธด้วย กดช่องเพื่อเลือก ชุดที่บันทึกจำอุปกรณ์ให้", "หน้าเลือกอุปกรณ์มีสามแบบ ปัจจุบัน ใบเบิกของปี 1944 และแผงของปี 2061 ชื่อและรูปต่างกันทุกชิ้น", "ใส่ Overkill แล้วพกปืนหลักได้สองกระบอก", "กดเลเวลที่มุมซ้ายบนเพื่อดูผลงาน: เลเวล สถิติ ประวัติ 20 แมตช์ล่าสุด และของที่ปลดแล้ว", "ใช้ไม่ได้ใน Gun Game สนามปีนและการฝึก บอตยังไม่ใส่อุปกรณ์ และ ARENA ยังไม่มีเล่นออนไลน์"]});
try{PN_LIST.unshift({v:'2.3',d:'31 ธ.ค. 2569',ic:'🌦️',t:'สนามเดิม วันใหม่ · SMG แรงขึ้น',tag:['battle'],u:'R',l:[
 '🧱 ผังสนามแบบใหม่: 82 สนามมีแบบเสริมแนวป้องกัน และ 66 สนามมีแบบทะลวงแล้ว สองฝ่ายได้เหมือนกันเสมอ',
 '🏚️ สภาพสนาม: สมบูรณ์ เสียหายจากการรบ ร้าง หรือไฟไหม้ · แสงและอากาศ: พระอาทิตย์ตก ฟ้าครึ้ม ฝน หมอก ฝุ่น หิมะหนา',
 '💥 เหตุการณ์ใหม่: ปืนใหญ่ยิงถล่ม คลื่นแม่เหล็กไฟฟ้า ไฟไหม้ แรงโน้มถ่วงขัดข้อง และอพยพฉุกเฉิน · เครื่องบินบินต่ำมีเงาและแบบตามยุค',
 '🎚️ กติกาของแมตช์: เลือกได้ว่าจะมีเหตุการณ์แค่ไหน (ไม่มี น้อย ปกติ มาก) และเลือกผัง สภาพ อากาศ หรือให้สุ่ม',
 '🏃 เดินและวิ่งช้าลงราว 6 ถึง 10% เปลี่ยนทิศหนักขึ้นนิดหน่อย · สไลด์ ปีน และความสูงกระโดดเท่าเดิม',
 '🔫 ปืนกลมือทั้ง 89 กระบอกแรงขึ้น: ยิงถี่ขึ้น กระจายน้อยลง แรงดีดน้อยลง ยกเล็งไวขึ้น · ปืนชนิดอื่นไม่เปลี่ยน',
 '🎯 กระสุนโดนตัวง่ายและแน่นอนขึ้น ยิงจากข้างบนลงไหล่ไม่ทะลุแล้ว · หัวเล็กเท่าเดิม · คอมไม่ได้แม่นขึ้น']})}catch(e){}
try{PN_LIST.unshift({v:'2.31',d:'31 ธ.ค. 2569',ic:'🎬',t:'จังหวะสุดท้าย · ล้มสมจริงและ killcam',tag:['battle'],u:'R',l:[
 '🎬 Killcam: ถูกกำจัดแล้วดูจากมุมมองของผู้ยิง ปืนจริง ระยะจริง · V เปลี่ยนกล้อง B ช้าลง Space ข้าม',
 '🧍 ล้มตามที่โดนจริง: จากหน้า หลัง ข้าง ขา หัว ระเบิด หรือมือเปล่า ไม่ซ้ำท่าเดิมทุกครั้ง พิงกำแพงแล้วไถลลง ปืนหลุดมือ',
 '👁️ ตอนเราถูกกำจัด กล้องล้มลงไปกับตัว',
 '🏆 จบแมตช์: ดูผู้เล่นดีเด่นจากมุมมองของเขาเอง พร้อมอาวุธและแต้มของเขา',
 '⚙️ ปิดหรือปรับได้ทุกอย่างในการตั้งค่า รวมทั้งความยาวและลดการเคลื่อนของกล้อง',
 '🎓 สนามฝึก: กดกระโดดก่อนถึงพื้นเล็กน้อยตอนกระโดดต่อเนื่อง ระบบนับให้แล้ว']})}catch(e){}
try{PN_LIST.unshift({v:'2.32',d:'31 ธ.ค. 2569',ic:'🪪',t:'Career · โปรไฟล์ของคุณในหน้าเดียว',tag:['ui'],u:'R',l:[
 '🪪 กดชื่อที่มุมเมนูหลัก หรือปุ่ม Career: เลเวล ยศ สถิติ ภารกิจวันนี้ ซีซัน และทหารของคุณพร้อมปืนที่จัดไว้',
 '📊 สถิติใหม่ของ Arena FPS: ความแม่นยำ ดาเมจ เวลาเล่น และช่วยกำจัด เริ่มนับจากเวอร์ชันนี้',
 '🏅 ดูความสำเร็จและเหรียญทั้งหมด เลือกฉายาได้ในหน้าเดียว',
 '🔢 เลขที่มุมเมนูเป็นเลเวลของคุณแล้ว ไม่ใช่ขั้นของซีซัน',
 '💾 ทุกอย่างเก็บในเครื่องนี้ ยังไม่มีอันดับออนไลน์']})}catch(e){}
try{PN_LIST.unshift({v:'2.33',d:'31 ธ.ค. 2569',ic:'🧨',t:'อุปกรณ์ของแต่ละยุค · WWII และ NEXUS',tag:['battle'],u:'R',l:[
 '🧨 WWII มีอุปกรณ์ 20 ชิ้น รูปทรงและชื่อตามยุค ของใหม่: ระเบิดด้ามไม้ Gammon Bomb กระเป๋าดินระเบิด ลวดสะดุด หลอดแก้วควัน พลุส่องสว่าง โทรศัพท์สนาม กล้องส่อง และประทัดลวง',
 '🛰️ NEXUS มีอุปกรณ์ 31 ชิ้น ของใหม่: ระเบิดอัจฉริยะ โดรนจิ๋วโจมตี หุ่นไล่ล่า ประจุสายฟ้า ระเบิดแรงโน้มถ่วง โดรนลาดตระเวน คลื่นตรวจจับ ภาพลวงสามมิติ สมอแรงโน้มถ่วง ควันหักเหแสง และโล่พลังงาน',
 '✋ ทุกชิ้นมีท่าหยิบ เตรียม และขว้างของตัวเอง ทั้งสองยุคไม่ใช้ท่าเดียวกัน',
 '🚫 ของยุคหนึ่งไม่ไปโผล่ในอีกยุค NEXUS จำอุปกรณ์ที่เลือกแยกจากสนามปัจจุบัน',
 '📋 หน้าเลือกอุปกรณ์เรียงตามหน้าที่ บอกเวลาก่อนพ้นมือ ระยะขว้าง สิ่งที่ใช้แก้ทาง และผลของ EMP',
 '🎯 สนามยิงปืน: เลือกยุคแล้วลองได้ทุกชิ้น']})}catch(e){}
try{PN_LIST.unshift({v:'2.34',d:'31 ธ.ค. 2569',ic:'🗳️',t:'Brawl หน้าใหม่ · 6 แท็บ',tag:['ui'],u:'O',l:[
 '🗳️ Brawl แบ่งเป็น 6 แท็บ: BATTLE · TEAM · CHALLENGES · ARCADE · TOGETHER · FIGHTERS ทุกโหมดเดิมยังอยู่ครบ กติกาและเซฟไม่เปลี่ยน',
 '⚔️ BATTLE: เลือกกติกา Skirmish ทั้ง 12 แบบได้จากหน้าแรก เห็นนักสู้ เพิร์ก ยศ และผลแมตช์ล่าสุด',
 '🏆 CHALLENGES: Daily, Survival, Boss Rush, Tournament และ Ranked พร้อมสถิติของคุณ',
 '🕹️ ARCADE: Penalty Showdown กับ Boss Assault ย้ายมาจากหน้ามินิเกม',
 '🌐 TOGETHER: สร้างห้องหรือเข้าห้อง Brawl ออนไลน์ด้วยโค้ดได้จากหน้านี้',
 '👥 FIGHTERS: ดูนักสู้และทุกร่าง ค้นหา กรอง ดูวิธีปลดล็อกและ Mastery แล้วเลือกคนลงสนามได้',
 '🎬 หน้าเลือกนักสู้ ชุดปฏิบัติการ และสนาม อ่านง่ายขึ้น หน้า VS บอกเป้าหมายและกฎของสนาม',
 '🔧 แก้แถบเตือนสีแดงที่ขึ้นเองเมื่อออกจากแมตช์เร็ว และสถานะห้องออนไลน์ที่ขึ้นว่ายังไม่เชื่อมต่อทั้งที่ต่ออยู่']})}catch(e){}
try{PN_LIST.unshift({v:'2.35',d:'31 ธ.ค. 2569',ic:'🗂️',t:'More Games และแฟ้มเนื้อเรื่อง',tag:['ui'],u:'O',l:[
 '🎲 More Modes เปลี่ยนเป็น More Games: 18 เกมในหน้าเดียว แยก 4 หมวด ค้นหาได้ เห็นสถิติ และกดเล่นต่อจากเซฟได้ทันที',
 '🗂️ หน้าเนื้อเรื่องใหม่แบบแฟ้มลับ: เล่นต่อเรื่องที่ค้าง เส้นเวลา Q1–Q6 เรื่องที่ผ่านมา มุมมองตัวละคร และบันทึก',
 '🔒 บท คืน ภารกิจ และฉากจบที่ยังไม่ถึงจะไม่บอกชื่อ',
 '📼 Q6 บอกตรง ๆ ว่าตอนนี้เล่นได้ 8 จาก 15 ภารกิจ',
 '💾 ทุกเรื่องและทุกเกมเปิดจากเซฟเดิม',
 '🔧 แก้การ์ดเทิร์นเบสที่วาดทับหน้าถัดไป เมื่อออกตอนคอมกำลังเล่นตา']})}catch(e){}
try{PN_LIST.unshift({v:'2.36',d:'31 ธ.ค. 2569',ic:'🎯',t:'เครื่องยิงใต้ลำกล้อง และท่าหมอบ',tag:['fix'],u:'R',l:['เครื่องยิงใต้ลำกล้องอยู่ในปุ่มเปลี่ยนโหมดยิงแล้ว (B บนคอม ปุ่มโหมดยิงบนมือถือ) อยู่ต่อจากโหมดสุดท้ายของปืน จากนั้นปุ่มยิงจะยิงลูกระเบิด','จอบอกว่ากำลังใช้เครื่องยิง และเหลือลูกระเบิดกี่นัด เมื่อหมดจะกลับเป็นปืนเอง','ปุ่ม X ยังยิงได้ทันทีเหมือนเดิม','เก็บปืนที่มีเครื่องยิงจากพื้นแล้วใช้เครื่องยิงได้ และเครื่องยิงไม่ติดไปกับปืนกระบอกอื่น','แก้ภาพคอเสื้อและหัวของตัวเองบังจอตอนหมอบ']})}catch(e){}
try{PN_LIST.unshift({v:'2.41',d:'31 ธ.ค. 2569',ic:'🗂️',t:'ภูมิหลังและความถนัดของหน่วย',tag:['new'],u:'O',l:['หน้าหน่วยใน DOSSIER มีภูมิหลัง ความถนัด จุดเด่น ข้อจำกัด และจำนวนคนแต่ละสายงานครบทุกหน่วย','ค้นหาหน่วยจากความถนัดได้']})}catch(e){}
 if(typeof MODE_NOTES!=='undefined'&&MODE_NOTES.gen){const P=PN_LIST[0];MODE_NOTES.gen.n='v'+P.v+' · '+P.t.split(' · ')[0];MODE_NOTES.gen.ic=P.ic;MODE_NOTES.gen.v='p'+P.v;MODE_NOTES.gen.l=P.l}}catch(e){}
try{PN_LIST.unshift({v:'2.37',d:'31 ธ.ค. 2569',ic:'🗄️',t:"แฟ้มข้อมูลใหม่ทั้งหมด: คลังข่าวกรอง",tag:['fix'],u:'O',l:["หน้า DOSSIER ในเมนูหลัก (เดิมชื่อ OPERATORS) เป็นคลังข่าวกรอง มีห้าลิ้นชัก: บุคลากร SYN-RIV หน่วย เอกสาร และหลักฐาน", "แฟ้มแต่ละคนเปิดบนโต๊ะเป็นกระดาษอ่านง่าย มีแถบเอกสารครบทุกฉบับ และลิงก์ไปคู่หู คู่ปรับ และหน่วย", "เอกสารที่ยังล็อกบอกว่าต้องทำอะไรถึงจะเปิดได้ เงื่อนไขเดิมทุกข้อ ความคืบหน้าอยู่ครบ", "ค้นหาได้ด้วยชื่อ callsign เลขแฟ้ม หน่วย หรือชนิดเอกสาร ปุ่มย้อนกลับพากลับไปที่เดิมในรายการ", "มุมมองการ์ดและตารางคะแนนแบบเดิมยังอยู่ในลิ้นชักบุคลากร"]});
try{PN_LIST.unshift({v:'2.38',d:'31 ธ.ค. 2569',ic:'🎒',t:'ชุดอาวุธทุกยุคในที่เดียว และเมนูที่ยังเห็นสนาม',tag:['new','ui'],u:'R',l:['หน้าแรกของ ARENA FPS มีชุดอาวุธสามยุค WWII, MODERN และ NEXUS แก้ชุดของยุคไหนก็ได้ทุกเวลา โดยสนามที่เลือกไว้ไม่เปลี่ยน','แต่ละยุคมีปืน ชิ้นส่วน อุปกรณ์ อุปกรณ์เฉพาะทาง รางวัล และชุดที่บันทึกของตัวเอง เก็บได้ยุคละ 10 ชุด','เซฟเดิมอยู่ครบ NEXUS ได้สำเนาชุดที่เคยใช้ร่วมกับ MODERN','เลือกปืน: เรียงได้ 4 แบบ ปักปืนโปรด และดูปืนที่ใช้ล่าสุด','แต่งปืน: จัดชิ้นส่วนเป็นหมวด และถอดชิ้นที่ใส่อยู่ได้ด้วยการกดครั้งเดียว','ในแมตช์ ปุ่ม L เปิดรายการชุดข้างจอ เดินต่อได้ กดเลือกแล้วใช้ตอนเกิดใหม่','เมนูในแมตช์โปร่งขึ้น ปรับความทึบได้ในตั้งค่า']})}catch(e){}
 if(typeof MODE_NOTES!=='undefined'&&MODE_NOTES.gen){const P=PN_LIST[0];MODE_NOTES.gen.n='v'+P.v+' · '+P.t.split(' · ')[0];MODE_NOTES.gen.ic=P.ic;MODE_NOTES.gen.v='p'+P.v;MODE_NOTES.gen.l=P.l}}catch(e){}
try{PN_LIST.unshift({v:'2.39',d:'31 ธ.ค. 2569',ic:'🗄️',t:"แฟ้มข้อมูล: ตัดของซ้ำ เพิ่มเหตุการณ์ และจดวันที่ค้นพบ",tag:['fix'],u:'O',l:["เอา คดีค้าง ข่าวกรองความสัมพันธ์ และประวัติทางจิตวิทยา ออกไปก่อน ฝุ่นและผนึกที่ได้แล้วยังอยู่", "ลิ้นชักใหม่ เหตุการณ์: บันทึกจากเนื้อเรื่องที่คุณเล่นแล้ว อ่านได้ทีละหน้า และเพิ่มเองเมื่อเล่นต่อ", "สิ่งที่เปิดได้ใหม่ขึ้นป้าย ใหม่ พร้อมวันที่จริงที่คุณค้นพบ แยกจากเวลาในเรื่อง", "ผลประเมินมีความเห็นที่เขียนให้ทีละคน แทนรายงานแบบสุ่ม และตัดบัตร ป้ายชื่อ กับประวัติที่ซ้ำกันออก", "ภาพขยายดูได้ถึงหกเท่า ชีวประวัติแบ่งเป็นแผ่น และเสียงแฟ้มเปิดปิดได้ที่หน้าแรกของคลัง", "แฟ้ม BETA เหลือเฉพาะประจำตัวกับอุปกรณ์"]});
try{PN_LIST.unshift({v:'2.40',d:'31 ธ.ค. 2569',ic:'🩹',t:'แก้แผ่นสีครีมบังเมนู ARENA FPS',tag:['fix'],u:'both',l:['หน้าแต่งปืน ผลงาน และตั้งค่าของ ARENA FPS อ่านได้และจัดวางถูกต้องอีกครั้ง','หน้าชุดอาวุธเปิดได้แม้โหมดที่เลือกไว้เป็น Gun Game','ตั้งค่า “เสียงในสนาม” กลับมาอยู่ในรายการและกดเปิดได้']})}catch(e){}
 if(typeof MODE_NOTES!=='undefined'&&MODE_NOTES.gen){const P=PN_LIST[0];MODE_NOTES.gen.n='v'+P.v+' · '+P.t.split(' · ')[0];MODE_NOTES.gen.ic=P.ic;MODE_NOTES.gen.v='p'+P.v;MODE_NOTES.gen.l=P.l}}catch(e){}
try{PN_LIST.unshift({v:'2.42',d:'1 ม.ค. 2570',ic:'🔧',t:'Gunsmith ใหม่ใน ARENA FPS และชุดอาวุธที่บันทึกเอง',tag:['new'],u:'both',l:['Gunsmith ออกแบบใหม่ทั้งหน้า: เลือกส่วนของปืนทางซ้าย ปืนอยู่กลางจอ ชิ้นส่วนพร้อมภาพทางขวา ชี้แล้วเห็นข้อดีข้อเสียก่อนใส่','ลายปืนอยู่ใน Gunsmith แล้ว ใช้ได้ทั้งก่อนลงสนามและระหว่างแมตช์','ทุกการแก้บันทึกเอง ไม่ต้องกดยืนยัน กดย้อนกลับได้ทีละขั้น','บันทึก ตั้งชื่อ ทำสำเนา และบันทึกทับแบบของปืนได้','แต่งอาวุธ WWII, MODERN และ NEXUS ได้จากหน้าเดียว','ปุ่มเกิดใหม่ในเมนูพัก','ปืนกลมือล้มเร็วสุดใน 6 นัด ปืนพกยิงทีละนัด 3 ถึง 4 นัด ปืนพกอัตโนมัติ 4 ถึง 5 นัด','ปืนพกกลยิงเร็วเท่าของจริง: Škorpion vz. 61 850 นัดต่อนาที Glock 18 1,150 Beretta 93R และ Velox ยิงเป็นชุดสามนัด Sang เป็นกึ่งอัตโนมัติ มาคารอฟมีชุดแปลงเป็นอัตโนมัติ','เล่นกับเพื่อนด้วยโค้ดใน PRIVATE MATCH ไม่ต้องมีบัญชีก็ได้ และเลือกสนามจากภาพ']})}catch(e){}
try{PN_LIST.unshift({v:'2.43',d:'1 ม.ค. 2570',ic:'🎥',t:'Killcam ผ่านตาคนยิง ไฟฉายกับเลเซอร์ที่คนอื่นเห็น และชุดลูกเลื่อนใหม่',tag:['new'],u:'R',l:['Killcam เห็นผ่านตาคนที่ยิงคุณจริง ๆ: ปืนของเขา เล็งหรือยิงจากสะโพก รีโหลด สลับปืน และเห็นจนคุณล้มก่อนเกิดใหม่ คลิกพลาดจะไม่ข้ามก่อนถึงนัดที่โดน','เห็นเลเซอร์และไฟฉายบนปืนของคนอื่นแล้ว ทั้งบอตและผู้เล่นออนไลน์','ไฟฉายส่องตาทำให้ตาพร่าในแมตช์ออนไลน์ด้วย หันหนี อยู่หลังกำแพง หรือไกลออกไปจะไม่โดน','คนอื่นถืออาวุธประชิดในมือจริง มีท่ายืน วิ่ง กระโดด ฟัน และสลับอาวุธ ปืนยาวยกขึ้นตาเมื่อเล็ง','ชุดลูกเลื่อนใหม่ 8 แบบ แยกตามปืนอัตโนมัติ ลูกเลื่อนชักมือ และปืนชักประกับ','ศูนย์เล็ง PCM Glassless ไม่มีกระจก ไม่มีกรอบบน']})}catch(e){}
try{PN_LIST.unshift({v:'2.44',d:'1 ม.ค. 2570',ic:'🧰',t:'PCM ARMORY: ตรวจ สร้าง และทดสอบปืนในหน้าเดียว',tag:['new'],u:'R',l:['Gunsmith โตเป็น PCM ARMORY มีสามหน้า: แต่งและสร้าง ตรวจปืน และจัดแสดง','ตรวจปืน: ดูได้หกด้าน ซูม กดเลือกชิ้น ถอดแม็ก ดึงลูกเลื่อน แยกชิ้น ดูเป็นภาพลายเส้น และเทียบกับตอนออกโรงงาน','สร้างปืน: เปลี่ยนโครงในตระกูลเดียวกัน ชิ้นที่ใส่ได้ย้ายตามไป ตั้งชื่อ บันทึก และส่งโค้ดให้เพื่อน','ห้องทดสอบ: จัดอันดับปืนตามค่าจริง เทียบสองชุด และชุดแนะนำ','ห้องศูนย์เล็ง: เห็นภาพผ่านศูนย์ทุกอันและดูว่าบังตาแค่ไหน','เรียงชิ้นส่วนตามค่าที่อยากได้ ติดดาวชิ้น ปืน และแบบที่ชอบ']})}catch(e){}
try{PN_LIST.unshift({v:'2.45',d:'1 ม.ค. 2570',ic:'⚙️',t:'กลไกภายในปืน: ผ่าดู ปรับ และดูแล',tag:['new'],u:'R',l:['หน้า กลไกใน ใน PCM ARMORY: ผ่าปืนครึ่งกระบอก แยกชิ้น และดูกลไกเดินช้า ๆ ทีละจังหวะ ปืน 479 กระบอก 14 ระบบ','ปรับข้างในได้ตามระบบของปืนแต่ละแบบ: สปริงส่ง ระบบแก๊ส ลูกกลิ้ง ชุดขัดกลอน ชุดคัดปลอก แท่นป้อน และผิวราง','ปืนมีสภาพตามที่ยิงจริง ระบบดูแลให้เองได้ ดูแลเองแล้วปืนนิ่งขึ้นช่วงหนึ่ง มีผลเฉพาะแมตช์กับบอต','รูปกลไกเป็นแบบจำลองอย่างง่าย ไม่ใช่แบบจริง']})}catch(e){}
try{PN_LIST.unshift({v:'2.46',d:'1 ม.ค. 2570',ic:'⚡',t:'เกมลื่นและเปิดเร็วขึ้น',tag:['fix'],u:'both',l:['หน้าแต่งปืนไม่ค้างแล้ว เปลี่ยนชิ้นส่วนไวขึ้น กลับไปปืนที่เพิ่งดูได้ทันที','เลือกคุณภาพภาพในหน้าแต่งปืนได้: ละเอียด สมดุล ลื่นสุด','เมนูหลักขึ้นเร็วขึ้น และโหลดครั้งแรกน้อยลง','หน้า PLAY และบัตรซีซันใช้แรงเครื่องน้อยลงมาก']})}catch(e){}
try{PN_LIST.unshift({v:'2.47',d:'1 ม.ค. 2570',ic:'🚩',t:'ศึกชิงเป้าหมาย · 16 สนามใหม่',tag:['new'],u:'R',l:['ห้าโหมดใหม่ใน FPS Arena: Control Point, Payload, Attack / Defend, Breakthrough และ Operation เลือกฝั่งบุกหรือรับได้','16 สนามใหม่จากสามยุค ตั้งแต่หมู่บ้านในนอร์ม็องดีถึงฐานปล่อยยานปี 2061','ขนาดใหม่ EXTRA LARGE: The Last Train, Fallen Sky และ Skyfall ย้ายสนามกลางแมตช์ คะแนนไม่หาย','Fallen Sky เริ่มแบบไร้แรงโน้มถ่วงในอู่ GRAVESIDE ที่มีท่าดีดแคปซูลเพิ่มมา แล้วตกลงไปสู้ต่อบนพื้นโลก','บอตไม่ยืนค้างเหนือห้องใต้ดินอีก จะเดินลงบันไดไปหาเป้าหมายจริง','โหมดใหม่ยังเล่นกับบอตเท่านั้น เล่นออนไลน์จะตามมา']})}catch(e){}
try{PN_LIST.unshift({v:'2.48',d:'1 ม.ค. 2570',ic:'🌐',t:'ชิงเป้าหมายกับเพื่อนออนไลน์',tag:['new'],u:'R',l:['โหมดชิงเป้าหมายทั้งห้าเล่นกับเพื่อนออนไลน์ได้แล้ว ในห้องส่วนตัว สูงสุด 4 ต่อ 4','The Last Train, Fallen Sky และ Skyfall ย้ายสนามพร้อมกันทุกคน หลุดแล้วกลับเข้ามาได้','ฝั่งบุกและฝั่งรับสุ่มตอนเริ่มแมตช์ออนไลน์']})}catch(e){}
try{PN_LIST.unshift({v:'2.49',d:'1 ม.ค. 2570',ic:'🛠️',t:'แก้ปุ่มบนมือถือใน Operation และ Breakthrough',tag:['fix'],u:'R',l:['หน้าจอและปุ่มไม่ค้างอีกเมื่อช่วงต่อไปมีจุดเป้าหมายเพิ่ม เป็นทั้งบนมือถือและคอมพิวเตอร์','ปุ่มสำหรับกู้ระบบขึ้นแล้วเมื่อยืนที่เครื่อง กดค้างไว้จนครบ','วงบนพื้นย้ายตามเป้าหมายของช่วงนั้น']})}catch(e){}
try{PN_LIST.unshift({v:'2.50',d:'1 ม.ค. 2570',ic:'🏮',t:'DEAD END: ย่านตึกเก่าที่เดินทะลุได้ทุกทาง',tag:['new'],u:'R',l:['สนามใหม่ขนาดกลาง DEAD END ถนนตลาด ตรอก ห้องเช่า สะพานข้ามตึก และดาดฟ้า เล่นได้ใน Team Deathmatch, Control Point และ Attack / Defend','บันไดแบบใหม่มีขั้นจริงทุกขั้น พร้อมชานพักและราว มีสี่แบบ ตึกพัก ร้านค้า ทางหนีไฟ และบันไดเหล็ก ใช้เฉพาะสนามใหม่','ภารกิจใหม่ NAMES ON THE DOOR ต่อจาก PAPER MONEY','แก้ขอบปูนที่โผล่บนพื้นเหนือห้องใต้ดินในบางสนาม']})}catch(e){}
try{PN_LIST.unshift({v:'2.51',d:'1 ม.ค. 2570',ic:'🏙️',t:'SKYLINE: ตึกสูงที่ลิฟต์ใช้ได้จริง',tag:['new'],u:'R',l:['สนามใหม่ขนาดใหญ่ SKYLINE ตึกสูงสี่หลัง ห้าง สวนบนหลังคา และสะพานเชื่อมตึกสามระดับ เล่นได้ใน Team Deathmatch, Control Point และ Attack / Defend','ลิฟต์หกตัวใช้ได้จริง กดเรียกหน้าประตู เข้าไปแล้วกดเพื่อเลือกชั้น ประตูไม่หนีบคน และทุกชั้นมีบันไดเสมอ','กดค้างที่ตู้สีเทาเพื่อตัดไฟลิฟต์ทั้งกลุ่ม 30 วินาที หรือเปิดคืนก่อนเวลา','บอตไม่ใช้ลิฟต์ จะเดินบันไดและสะพานเสมอ']})}catch(e){}
try{PN_LIST.unshift({v:'2.52',d:'1 ม.ค. 2570',ic:'✈️',t:'EXECUTIVE: ย้ายเครื่องบินกลางอากาศ',tag:['new'],u:'R',l:['สนามใหม่ขนาดเล็ก EXECUTIVE สู้กันบนเครื่องบินของผู้นำ เล่นได้ทุกโหมดเดิม และ Control Point แบบสามจุด','ครึ่งทางของแมตช์เครื่องจะเสียการควบคุม โหนสลิงจากประตูซ้ายไปอีกลำ แล้วสู้ต่อด้วยเลือด อาวุธ และคะแนนเดิม','คะแนนทีมหยุดนับระหว่างย้ายลำ ใครไม่ไปที่ประตู ลูกเรือจะมาดึงไปเอง','ข้างนอกมืดเสมอ ห้องเก็บของ ครัว และชั้นบนไม่มีไฟ ทุกคนมีกล้องกลางคืน กดเปิดได้ทันที','ฉากเปิดใหม่เฉพาะสนามนี้ ข้ามได้ ถ้าเล่นออนไลน์จะเริ่มทันที']})}catch(e){}
try{PN_LIST.unshift({v:'2.53',d:'2 ม.ค. 2570',ic:'🛠️',t:'แก้จอเหลืองครึ่งจอตอนยึดจุด',tag:['fix'],u:'R',l:['ยืนในจุดยึดแล้วภาพไม่ถูกแสงสีของวงบังอีก แก้ทุกโหมดที่มีจุดยึด รวมถึงด่านยึดจุดใน Payload','เส้นวงบนพื้นและแถบความคืบหน้ายังอยู่ มองจากข้างนอกยังเห็นจุดเรืองแสงเหมือนเดิม']})}catch(e){}
try{PN_LIST.unshift({v:'2.54',d:'2 ม.ค. 2570',ic:'🔍',t:'ตรวจปืนแบบใหม่: ผ่ากลไกและแยกชิ้นส่วน',tag:['new'],u:'R',l:['ผ่ากลไก: เปิดครึ่งหนึ่งของปืนในมือ เห็นชุดลูกเลื่อน สปริง ระบบก๊าซ ชุดไก และกระสุนเท่าที่เหลืออยู่จริง','แยกชิ้นส่วน: ชิ้นส่วนลอยออกรอบปืนแล้วกลับเข้าที่ ปืนแต่ละกระบอกแยกไม่เหมือนกัน และใช้ของแต่งที่คุณใส่อยู่','แก้ท่าตรวจปืนมาตรฐานของปืน 64 กระบอกที่เคยใช้ท่าเดียวกัน ตอนนี้แต่ละกระบอกมีท่าของตัวเอง','ปืนว่างมีท่าตรวจของตัวเอง ไม่บรรจุกระสุนให้','คอมพิวเตอร์: กด I เพื่อตรวจ กดซ้ำเพื่อดูแบบถัดไป กดค้างเพื่อผ่ากลไกทันที · มือถือ: เปิด ··· แล้วเลือก ดูปืน จากนั้นเลือกแบบด้านบน','ยิง เล็ง บรรจุ วิ่ง หรือสลับปืน หยุดการตรวจทันที ผู้เล่นออนไลน์คนอื่นเห็นว่าคุณกำลังตรวจปืน']})}catch(e){}

/* style */
const css=document.createElement('style');css.textContent=`
.v27lk{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:2px;padding:6px;border-radius:inherit;background:linear-gradient(180deg,rgba(15,23,42,.15),rgba(15,23,42,.92));color:#f8fafc;text-align:center;font-size:11px;line-height:1.25;overflow:hidden}
.v27lk img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(1) brightness(.45);z-index:-1}
.v27lk b{font-size:12px}.v27lk small{opacity:.85;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.v27lk i{display:block;width:90%;height:5px;border-radius:3px;background:rgba(255,255,255,.2);overflow:hidden}.v27lk u{display:block;height:100%;background:#fbbf24}
[data-pn]{position:relative}.v27st{position:absolute;top:4px;left:4px;z-index:2;font-size:10px;text-shadow:0 1px 2px #000}
.v27tr{position:absolute;top:4px;right:4px;z-index:2;font:700 9px/1.4 inherit;background:#fbbf24;color:#422006;border-radius:6px;padding:1px 5px}
.fam-c{z-index:4}
.v27vs{position:fixed;inset:0;z-index:2147482000;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;background:#05030a;color:#fff;cursor:pointer;animation:vsIn .25s ease-out;overflow:hidden}
.v27vs.out{opacity:0;transition:opacity .25s}
@keyframes vsIn{from{opacity:0}to{opacity:1}}
.vs-side{display:flex;flex-direction:column;gap:10px;padding:16px;height:100%;justify-content:center}
.vs-side.s0{background:linear-gradient(100deg,#a16207 0,#facc15 60%,transparent 60.5%);clip-path:polygon(0 0,100% 0,82% 100%,0 100%)}
.vs-side.s1{background:linear-gradient(-80deg,#991b1b 0,#ef4444 60%,transparent 60.5%);clip-path:polygon(18% 0,100% 0,100% 100%,0 100%);align-items:flex-end}
.vs-p{display:flex;align-items:center;gap:10px;animation:vsSlide .45s cubic-bezier(.2,1.4,.4,1) both;animation-delay:calc(var(--i)*.12s)}
.s1 .vs-p{flex-direction:row-reverse;text-align:right;animation-name:vsSlideR}
.vs-p img{width:clamp(64px,22vw,150px);aspect-ratio:4/5;object-fit:cover;border-radius:10px;border:3px solid #fff;box-shadow:0 6px 0 rgba(0,0,0,.35)}
.vs-p b{display:block;font-size:clamp(14px,3.6vw,22px);text-shadow:0 2px 0 #000}.vs-p small{font-size:11px;opacity:.9;text-shadow:0 1px 0 #000}
@keyframes vsSlide{from{transform:translateX(-120%)}to{transform:none}}@keyframes vsSlideR{from{transform:translateX(120%)}to{transform:none}}
.vs-mid b{font:900 clamp(44px,14vw,110px)/1 Impact,'Arial Black',sans-serif;color:#fff;-webkit-text-stroke:3px #000;text-shadow:0 0 24px #f97316;display:block;animation:vsPop .5s .3s both}
@keyframes vsPop{from{transform:scale(3);opacity:0}to{transform:none;opacity:1}}
.vs-talk{position:absolute;left:0;right:0;bottom:56px;display:flex;flex-direction:column;gap:8px;padding:0 14px;pointer-events:none}
.vs-b{max-width:76%;margin:0;padding:8px 12px;border-radius:14px;background:#fff;color:#111;font-size:14px;line-height:1.35;animation:vsB .25s ease-out;box-shadow:0 3px 0 rgba(0,0,0,.4)}
.vs-b.s0{align-self:flex-start;border-bottom-left-radius:3px}.vs-b.s1{align-self:flex-end;border-bottom-right-radius:3px}.vs-b b{color:#b45309;margin-right:4px}
@keyframes vsB{from{transform:scale(.6);opacity:0}to{transform:none;opacity:1}}
@media(max-width:640px){.vs-p,.s1 .vs-p{flex-direction:column;align-items:center;text-align:center}.vs-side.s1{align-items:center}.vs-side.s0{align-items:center}.vs-p b{font-size:15px}.vs-p span{max-width:34vw}}
.vs-skip{position:absolute;bottom:16px;left:0;right:0;text-align:center;opacity:.6;font-size:12px}
.v27m{position:fixed;inset:0;z-index:2147481000;background:rgba(2,6,23,.72);display:flex;align-items:flex-end;justify-content:center}
.v27m-in{width:min(560px,100%);max-height:88vh;display:flex;flex-direction:column;background:#0f172a;color:#e2e8f0;border-radius:18px 18px 0 0;overflow:hidden;border:1px solid #334155}
@media(min-width:700px){.v27m{align-items:center}.v27m-in{border-radius:18px}}
.v27m-in header{position:static;margin:0;background:#0f172a!important;color:#e2e8f0!important;box-shadow:none;display:flex;align-items:center;gap:8px;padding:14px 16px;border-bottom:1px solid #1e293b}.v27m-in header b{font-size:17px}.v27m-in header small{opacity:.7;flex:1}
.v27m-in header button{background:none;border:0;color:inherit;font-size:20px;min-width:44px;min-height:44px;cursor:pointer}
.v27m-in nav{display:flex;gap:6px;padding:10px 12px;overflow-x:auto}.v27m-in nav button{flex:0 0 auto;border:1px solid #334155;background:#1e293b;color:#e2e8f0;border-radius:999px;padding:8px 12px;font:inherit;font-size:13px;min-height:36px;cursor:pointer}
.v27m-in nav button[aria-pressed=true]{background:#fbbf24;color:#422006;border-color:#fbbf24}
.qb-l{overflow-y:auto;padding:4px 12px 16px;display:flex;flex-direction:column;gap:8px}
.qb-r{display:flex;align-items:center;gap:10px;padding:8px;border-radius:12px;background:#111c33;border:1px solid #1e293b}.qb-r.foc{border-color:#fbbf24}
.qb-r img{width:46px;height:58px;object-fit:cover;border-radius:8px;filter:grayscale(1) brightness(.6)}.qb-r.un img{filter:none}
.qb-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}.qb-t b{font-size:14px}.qb-t em{font-style:normal;font-size:11px;background:#fbbf24;color:#422006;border-radius:6px;padding:0 5px}.qb-t small{font-size:12px;opacity:.8}
.qb-t i{display:block;height:6px;border-radius:3px;background:#1e293b;overflow:hidden}.qb-t u{display:block;height:100%;background:linear-gradient(90deg,#f59e0b,#fde047)}
.qb-r button{flex:0 0 auto;border:0;background:#22c55e;color:#052e16;font:inherit;font-weight:700;font-size:13px;border-radius:10px;padding:8px 10px;min-height:40px;cursor:pointer}
.qb-e{opacity:.7;text-align:center;padding:20px}
.adv-g{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;padding:12px;overflow-y:auto}
.adv-d{aspect-ratio:1;border-radius:12px;border:1px solid #334155;background:#14213d;color:#cbd5e1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;font:inherit;padding:3px;cursor:default}
.adv-d b{font-size:12px;opacity:.7}.adv-d span{font-size:20px}.adv-d small{font-size:9px;line-height:1.1;text-align:center}
.adv-d.can{background:linear-gradient(135deg,#b91c1c,#15803d);color:#fff;cursor:pointer;animation:advW 1.6s ease-in-out infinite}.adv-d.o{background:#0b3d2e;color:#fef3c7}.adv-d.big{grid-column:span 5;aspect-ratio:auto;min-height:64px}
@keyframes advW{50%{transform:rotate(-3deg)}}.adv-n{padding:0 14px 14px;font-size:13px;opacity:.85;margin:0}
.v27rv{position:fixed;inset:0;z-index:2147482500;background:radial-gradient(circle at 50% 40%,var(--b),var(--a) 70%);display:flex;align-items:center;justify-content:center;color:#fff;overflow:hidden;animation:vsIn .3s}
.v27rv.grader{background:#020617}
.rv-rain i{position:absolute;top:-40px;font-style:normal;font-size:22px;animation:rvF 3.2s linear infinite;opacity:.8}@keyframes rvF{to{transform:translateY(110vh) rotate(200deg)}}
.rv-in{position:relative;text-align:center;padding:20px;max-width:420px}.rv-q{display:inline-block;margin:0 0 14px;padding:6px 12px;border:3px solid #22c55e;color:#bbf7d0;font-weight:800;transform:rotate(-4deg);animation:rvS .4s cubic-bezier(.2,1.6,.4,1) both;background:rgba(0,0,0,.4);border-radius:6px;font-size:13px}
@keyframes rvS{from{transform:scale(2.5) rotate(-4deg);opacity:0}to{transform:rotate(-4deg)}}
.rv-card{position:relative;width:min(56vw,220px);aspect-ratio:4/5;margin:0 auto;perspective:800px}
.rv-card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:14px;border:4px solid #fff;backface-visibility:hidden;box-shadow:0 10px 30px rgba(0,0,0,.5)}
.rv-a{animation:rvA 1.4s .6s both}.rv-b{transform:rotateY(180deg);animation:rvB 1.4s .6s both}
@keyframes rvA{to{transform:rotateY(-180deg)}}@keyframes rvB{to{transform:rotateY(0)}}
.v27rv h2{margin:16px 0 0;font-size:26px;text-shadow:0 3px 0 rgba(0,0,0,.5)}.v27rv.grader h2{color:#ef4444;letter-spacing:.04em}.v27rv h3{margin:4px 0;font-size:20px}.rv-l{opacity:.9;margin:6px 0 16px}
.rv-bt{display:flex;gap:10px;justify-content:center}.rv-bt button{border:0;border-radius:12px;padding:12px 16px;font:inherit;font-weight:800;min-height:44px;cursor:pointer;background:#fff;color:#111}.rv-bt button+button{background:rgba(255,255,255,.18);color:#fff}
.rv-st{position:absolute;inset:0;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:6px;opacity:.35;pointer-events:none}.rv-st img{width:54px;height:68px;object-fit:cover;border-radius:6px;animation:rvStamp .3s both;position:relative}
@keyframes rvStamp{from{transform:scale(2);opacity:0}to{transform:none;opacity:1;filter:grayscale(1) sepia(1) hue-rotate(-50deg) saturate(5)}}
.v27led{position:fixed;inset:0;z-index:2147482500;background:#0b0710;display:flex;align-items:center;justify-content:center;padding:20px}
.led-p{max-width:380px;padding:28px 22px;background:#f3ead7;color:#3b2f1e;border-radius:6px;font-family:Georgia,serif;box-shadow:0 20px 60px rgba(0,0,0,.6)}
.led-p p{margin:0 0 12px;opacity:0;animation:vsIn .8s forwards}.led-p p.r{font-size:42px;color:#b91c1c;text-align:right;margin:0}
.led-p button{opacity:0;animation:vsIn .6s forwards;margin-top:10px;border:1px solid #3b2f1e;background:none;color:inherit;font:inherit;padding:10px 14px;border-radius:6px;min-height:44px;cursor:pointer}
.v27sb{position:absolute;bottom:8px;z-index:5;display:flex;flex-direction:column;gap:6px;max-width:58%;pointer-events:none}
.v27sb.s0{left:8px;align-items:flex-start}.v27sb.s1{right:8px;align-items:flex-end}
.v27sp{display:flex;align-items:center;gap:7px;padding:6px 10px 6px 6px;border-radius:14px;background:rgba(15,23,42,.82);color:#fff;font-size:13px;line-height:1.3;box-shadow:0 3px 10px rgba(0,0,0,.35);border:2px solid #facc15;animation:spIn .22s ease-out;backdrop-filter:blur(2px)}
.v27sb.s1 .v27sp{flex-direction:row-reverse;text-align:right;padding:6px 6px 6px 10px;border-color:#f87171}
.v27sp img{width:28px;height:28px;border-radius:50%;object-fit:cover;flex:0 0 auto}.v27sp b{display:block;font-size:11px;opacity:.75}
.v27sp.win{background:rgba(120,53,15,.9);border-color:#fde68a}.v27sp.loss{background:rgba(30,41,59,.9);border-color:#64748b;opacity:.95}
.v27sp.out{opacity:0;transform:translateY(6px);transition:.3s}
@keyframes spIn{from{opacity:0;transform:translateY(8px) scale(.9)}to{opacity:1;transform:none}}
.sq-bar{display:flex;align-items:flex-start;gap:0;margin:4px 0 14px;padding:10px 8px;border-radius:14px;background:rgba(255,255,255,.05);overflow-x:auto}
.sq-bar span{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;min-width:54px;text-align:center;opacity:.6}.sq-bar span.ok{opacity:1}
.sq-bar i{font-style:normal;font-size:16px;color:#fbbf24}.sq-bar b{font-size:12px}.sq-bar small{font-size:9.5px;opacity:.8}
.sq-bar u{flex:1 1 10px;min-width:8px;height:2px;margin-top:9px;background:rgba(255,255,255,.2)}
.sq-p{display:block;font-size:11px;font-weight:400;opacity:.75;margin-top:2px;letter-spacing:0;text-transform:none}
.bm-dash{display:flex;flex-direction:column;gap:10px;margin:4px 0 12px}
.bm-hero{display:grid;grid-template-columns:1.4fr 1fr;gap:10px}
.bm-go{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:16px;border-radius:18px;border:0;cursor:pointer;font:inherit;text-align:left;background:linear-gradient(135deg,#f59e0b,#ef4444);color:#fff;box-shadow:0 4px 0 rgba(0,0,0,.25);min-height:96px}
.bm-go.alt{background:linear-gradient(135deg,#6366f1,#0ea5e9)}.bm-go span{font-size:28px}.bm-go b{font-size:19px}.bm-go small{opacity:.9;font-size:12px}
.bm-go:active{transform:translateY(2px);box-shadow:0 2px 0 rgba(0,0,0,.25)}
.bm-row{display:flex;gap:8px;overflow-x:auto;padding-bottom:2px}
.bm-c{flex:1 0 46%;display:flex;align-items:center;gap:8px;padding:10px;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:inherit;font:inherit;text-align:left;cursor:pointer;min-height:56px;position:relative}
.bm-c img{width:34px;height:42px;object-fit:cover;border-radius:6px}.bm-ic{font-size:22px}.bm-c b{display:block;font-size:13px}.bm-c small{display:block;font-size:11px;opacity:.75}
.bm-c.dot::after{content:'';position:absolute;top:8px;right:8px;width:9px;height:9px;border-radius:50%;background:#ef4444}
.bm-tabs{display:flex;gap:6px;overflow-x:auto;padding:2px 0}
.bm-tabs button{flex:0 0 auto;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.05);color:inherit;border-radius:999px;padding:7px 12px;font:inherit;font-size:13px;min-height:36px;cursor:pointer}
.bm-tabs button[aria-pressed=true]{background:#fbbf24;color:#422006;border-color:#fbbf24}
.bm-grid [hidden]{display:none!important}
.rc-b{overflow-y:auto;padding:4px 18px 22px;line-height:1.65}.rc-b h4{margin:16px 0 4px;font-size:15px;color:#fbbf24}.rc-b p{margin:0;font-size:14px;opacity:.92}.rc-l{margin-top:14px!important;padding:10px 12px;border-radius:10px;background:#111c33;opacity:.75!important}
@media (prefers-reduced-motion:reduce){.v27vs *,.v27rv *,.adv-d.can,.led-p *{animation-duration:.01s!important;animation-iteration-count:1!important}}
`;document.head.appendChild(css);

/* first pass */
setTimeout(()=>{qCheck(0)},2500);setInterval(()=>{if(!document.hidden&&!(BR&&!BR.over))qCheck(0)},20000);
})();
