/* เกม 49 · 🃏 การ์ด 49 — trading card game (packs · binder · grading · daily · season · online) */
(function(){
'use strict';
const D={"CS":{"ภารุจ ตั้งเทียนทอง":"RIPTIDE","ศิวัจน์ วัฒนะศรีพงษ์":"SWITCHBOARD","สิรภพ อัฒพันธ์":"BULWARK","คุณานนท์ เริงทรง":"HOLDOUT","ปวีร์ วิลาศชัยเจริญ":"ARBITER","ยศกร ชวรัตนานันท์":"RALLY POINT","จุฑาภัทร ดวงจินดา":"HOPPER","พีรณัฐ เดชสุทธาชีพ":"POINTMAN","พีรภาพ เข็มทอง":"LEDGER","ปณิกต์ เกียรติยุทธชาติ":"NIGHT SHIFT","พรหมพิริยะ อัครเศรษฐโชติ":"THUNDERCLAP","กัญจน์ กลินวิทยา":"WEATHERMAN","ฐิรกร เณรยอด":"BLUE HELMET","โชติพัฒน์ ศยามพรรณราย":"GOLD CARD","ณดณ บุญบุตตะ":"FLASHBULB","พร้อม สุขกิจบำรุง":"DRILL MASTER","ภูมิพัฒน์ จิตการค้า":"WHITE STAR","ภูมิ แสงทอง":"HOURGLASS","รุ่งรดิศ บุญพงษ์":"IRON FIST","วิศเวศ ตรีวิกรม":"SPARK","อิทธิพัทธ์ ธีราวัฒนานนท์":"RAMPART","ภูดิศ แก้วภักดี":"FIRE MISSION","หฤษฎ์ คงคาหลวง":"DECOY","กันตพิชญ์ ศุภนุกูลสมัย":"BASSLINE","พชร เพชรโชติ":"ECLIPSE","บูรพา อาชากุลวาณิช":"TRIPWIRE","ภูชิสส์กานต์ ปานพรม":"CHAPLAIN","ปรินทร์ นวลศิริ":"REWIND","ภาสวุฒิ ณ นคร":"RICOCHET","สิริกร ปิติเจริญกุล":"KILLSWITCH","ปาลินธน์ โชคจินดาชัย":"SNAKE EYES","นันทวัชร์ บุญเฮง":"LAST STAND","ศตายุ ไพรจรุงสิทธิ์":"NORTHWIND","บุญกัญจน์ อร่ามรุ่งโรจน์":"ACE","ปณิธิ โกวานิชย์":"RAT KING","ธีระวิศว์ พันธ์มีเชาว์":"BROADCAST","ปัณณธร ยุคันตพรพงษ์":"NEMO","นที ศรีหิรัญพัลลภ":"CRICKET","ณัฐพล อุทรักษ์":"CIPHER","กิตติธาดา โสมรรค":"DETONATOR","ดุลยวัต เสรีวัฒนา":"ZERO HOUR","ศุภกฤต เนียมน้อม":"COLD STEEL","สมิทธิ์ ปทุมสูติ":"OVERWATCH","ทศธรรมรังสี รัตนเสถียร":"PERFECT","ขจรศักดิ์ ดาวเรือง":"SLEEPER","รัญชน์ เทวาขลาอังกูร":"PATCH","สรวิชญ์ เอื้อสุกิจวัฒนา":"FLASHPOINT","ธิติพงศ์ เสถียรสัมฤทธิ์":"SPLINT","ภคณจิตต์ ทัศนประเสริฐ":"SPINNER","ชัยวัฒน์ แซ่ตั้ง":"SCALPEL ONE","อมลิน พิชญังกูร":"CROWN","ศศิกานต์ แหวนสัมฤทธิ์":"SKYTALK","นายเซมเบ้":"PROFILER","จิรรัตน์ พิสารวัฒนา":"PENALTY","ภัทรวิชญ์ คุ้มเปลี่ยน":"REVEILLE","ปาณัสม์ หอมบุตร":"FIELD MANUAL","ชัยวุฒิ เกียรติผดุงกุล":"GROOVE","ทศพล แท่นหยู":"BUNNY"},"P50":["ธิติภูมิ แจ้งอรุณ","นพรุจ คงแก้ว","ปภังกร นานอก","พชร จงบัญญัติเจริญ","กฤตินภ์ ไชยมงคล","กัณฑพัฒธ์ บุตรดาวงษ์","กันตินันท์ เส็นโต๊ะหมีน","จิณณวิชย์ จันทเบญจม์ภัทร","ณัฐกิตติ์ รุ่งรัตนเจริญชัย","ณัฐพนธ์ เรืองสุคนธ์","ณัฐภัทร ม่วงพรม","ธเนศ เหรียญทองคำ","ธนวัฒน์ มหาชะโล","ธรรญธร ไชยกายุต","ชวินท์ อินเพ็ง","ฟาฮัท มัสโอดี","ภัคพนธ์ ภักติวงษ์","ภูวสิษฏ์ พงศ์ธารินสิริ","ศิวกรณ์ สกลกิติวัฒน์","ศุภกิจ เตวิชพงศ์","สิรวิชญ์ อรัญชัยยะ","เตชิต ศีละวงษ์เสรี","เนติธร จองโพธิ์","เปรม ปรานนรเศรษฐ์","โชติวรุตม์ พรพงศ์ภาณุรัฐ","กรีทัต ดวงคุระ","กฤษฎ์หิรัญ วยากรณ์วิจิตร","จารุตน์ ว่องวชิรพันธ์","ปานเมธ โกพระ","ณภัทร เกียรติไชยากร","ณัฐดนัย พรมาลัยรุ่งเรือง","ถิโรดม แสงสว่าง","ธนกฤต อุ้ยเอ้ง","ธนภัทร แจ่มนุช","ธราเทพ พัฒน์มาก","ธิติสรณ์ สถิตย์ไทย","นฤนาท เจริญบูลย์วิวัฒน์","ปกป้อง ปิยโรจโน","ปฏิภาณ สายพันธ์","ปรณัฐ จั่นบุญมี","ปรัตถกร โฉมสุข","ปัญญากร ฤกษ์เกษม","วิธวินท์ ชีวาสิทธิ์","ปราเมศ ศิริไพบูลย์","ปิยวัฒน์ คุ้มสุข","พงษ์พิสุทธิ์ หวันดะหวา","พรหมศักดิ์ ทิพย์มาลย์มาศ","พีรพัฒน์ สวัสดี","ภณธน ประเสริฐดี","ภวิศ ฉัตรภูมิรุจี","ภูริต รุ่งพิบูลโสภิษฐ์","ภูวดล วงษ์เสถียรโชติ","ยุทธภูมิ จันทเขต","รัชพล สิงห์โตโรจน์","วชิรวิทย์ ปริสุทธิวุฒิพร","วรกมล ฉิมม่วง","ชุติกาญจน์ กุลจิระจรูญ","ศุภกร ศรีสุขกาญจน์","ศุภกฤต อุ่นสากล","สิรวิชญ์ เล็กพิทยา","เจริญรัตน์ พันธ์คำ","แก้วกล้ากวี ฤทธิ์คุ้ม","กานธ์กนิษฐ์ ลักษณวิศิษฏ์","กายา กุนอก","ขวัญชนก แซ่อึ้ง","ชญาน์นันท์ เหลืองศรีสุข","ชนม์นิภา พึ่งแสงธรรมเลิศ","ชมพูนุท แดงบรรจง","ชยาภรณ์ ชนะศุภไผท","ชวิศา วิเชษฐ์พันธุ์","ปริม กระแจะเจิม","ฐานิดา คงศรี","ฑิมมณี อือรวมสัมพันธ์","ณทกัญ วราธนานันทน์","ณฤมล วิวัฒนชัยวงศ์","ณัฐณิชา กลางณรงค์","ณิชารีย์ อังคณานุพงศ์","ธวัลรัตน์ พงศ์ราศรี","ธัญภัส ศรีประเสริฐ","นฎา ประเสริฐดีงาม","นภัสนันท์ บุญรอด","นันท์นภัส อดิศัยนิกร","บงกชนันทน์ แท่งทอง","ปณาลี อุดมธนกิจ","ศุภจิรา สุบรรณรัตน์","ปัณฑิตา สมควรพาณิชย์","ปิญชาน์พัชร พิศาลวรรรกุล","พริมา จึงกิจเจริญ","พิชามญชุ์ กิตติศักดิ์นาวิน","พิณพิชญ์ เจริญพงศ์","พิมพ์มาดา รุจิจยานนท์","ภัททิยา สงวนจีน","ภัทรานิษฐ์ กระจ่างโพธิ์","วรัตถา จักรพันธุ์ ณ อยุธยา","วรินทร ประไพวรรณ์กุล","ศรินรัตน์ พงศ์ภานุสิทธิ์","ศศิณัฏฐ์ อรรถภิวัฒนกุล","ศิริรัตนา ไตรบุญ","อาเรน เรย์ นูกิด","สิริกร สภาพงศ์ภักดี","อจลญา แตงน้อย","อัญญรินทร์ ทรัพย์ส่งแสง","อภิมงคล ธงสิบเจ็ด","อัครวัฒน์ สรรสิริเสริม"],"W":[["กชพร พิมพ์ชัยมูล","d320328620b01f8071b86387981c15b1"],["กนกภรณ์ อนุกูลวุฒิพงศ์","b96859241c1379448d7f5114b5059a73"],["กฤษฎาภา ประกอบกิจ","115f8ac0fbcb22a0572ef03e1756568b"],["ธนัชชา กลีบแก้ว","5adfbb9f1876e1ad1c0d47e4ecf7a59a"],["กัญญาวีณ์ รัฐศานติบูรณ์","f61b14c673b74a0a0181b30203f5fa00"],["กันต์ฤทัย ธนาสุวรรณ","004dcb74a3827eaaafa810b1a0ba0e15"],["กันตา ตั้งเจริญไพศาล","ecaa6814c52f71e2ef99557f056ef17d"],["กานต์ธีรา สาธา","cf06c7ca95a7e618d0ff627b34d3c578"],["กุลธนา ชาติปรีชากุล","5bbcbf77edba80ce899359ffdd67be55"],["ชญาดา ฐาปนะพงศ์","79cdb2fba9b2251a8a0c25d2ee926524"],["ชนัญชิดา แพ่งสภา","c1dcd5e126431245997063c84733eb80"],["ชนิดาภา นวลช่วย","a2eb21f8353def3d570ae037e2e632de"],["ชุติกาญจน์ สุขะวัฒนะ","b807c9c98721944982510096941319a9"],["ฐิตาภรณ์ สอนบุญ","bbfd67c3185f37046c1c6d88926b8d83"],["ฐิติชญา วงศ์จิรประภากุล","228e479a387b6ccac9d839d40b244bfd"],["ณิชกุล คงวัฒนานนท์","af65e9a168be137d66dac854d7a34c26"],["ณิชารีย์ หวังตระกูลดี","75b7284faaebd5b92cad7f17b529a670"],["พิมพ์วรัญช์ ตัณฑวัชน์","9d41def916df029029ef4c5c079c2885"],["ธัญลักษณ์ สุขอาภา","4326ffc154f69a2ee8ddb77f674daa8f"],["นฤดี ปรีฐนัทธ์","fbf3dbc7e3205e9c6b14dc630491db55"],["นันทพัทธ์ ตั้งจันทรประภาพ","76cfbba72715c349019560c2fa1ed3d6"],["นิชกานต์ กาญจนศีรีธำรง","0a81a08afef6fb26a022ec2fef275331"],["นิชานันท์ พิพิธภัณฑ์","5b0c0acca42785e5adab3738e548c4bf"],["บุณยวีร์ จันทพันธุ์ปรีชา","4b12ba7e84bf23817068dcae46d9d6d3"],["บุณยานุช วงษ์ถาวร","e55f1b1adf6dd086b68e699e7d00df5c"],["บุณยาพร ศรีวาลัย","660cfb0e652ca4f6ac2d358c92dd129f"],["ปริชญา สิทธิกุล","24d3444774314e4d3778238b3ef156d5"],["ปาลิตา ศรีสุแล","7b29871bff4ecdc8db2f736828b123a8"],["พรรณพัชร เฮงสว่าง","5d8cdb48cd5dbebe17871d5f7447e1f5"],["พิชญ์สินี อิ่มปิติวงศ์","a21d8faeba573275b19167a0f1d593d0"],["พิมนภัทร์ ศุภพิทักษ์พงษ์","0384cac5717506d598938b6dd3d074e2"],["อมลิน พิชญังกูร","677caadcd217cfe53cf065de8b4ac37f"],["ภัฏธีรา รัตนะคุณชัย","5fba76285be817815fba5948cbffad8c"],["มณิศรา ลาภผล","1e9cdef93e40f185622e652601b484bb"],["รวิณท์มาด โรจนอนันต์","357f0ecb3ba3b72255cf18cac03ce4e9"],["รินรดา แดงสกุล","2b5b86f45939ba11a3d8227992fac256"],["ศศิกานต์ แหวนสัมฤทธิ์","ea8a3d0bd59893904dd32291acd11887"],["ศศิวิมล ร่วมจิตร","46bbc7ff3bd5c96982bce2d7b106f92a"],["สรนันท์ กระจ่างวงศ์ไพศาล","c447b07f69877dbf378ed30a627abb08"],["สิริกร กังอุบล","9f4324e0cf1f6e7d76b2a65b8fb720dc"],["สุพิชฌาย์ เพ็ชรประสาร","f4be331a5e0e4bcc7fc2c0c2c6b8a67b"]],"BD":{}};
const BLOB=!/github\.io|localhost|127\.0|file:/.test(location.href);
const LS=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}};
const SS=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const H=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=Math.random,pick=a=>a[Math.floor(R()*a.length)],cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const now=()=>Date.now(),TZ=7*36e5,DAY=864e5;
const dk=(t)=>{const d=new Date((t||now())+TZ);return d.toISOString().slice(0,10)};
const bkk=()=>new Date(now()+TZ);
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const LAUNCH=Date.parse('2026-12-13T00:00:00+07:00');

/* ═══ callsigns ═══ */
const W1='IRON SILVER SILENT RED NIGHT GHOST STONE NORTH COLD SWIFT STEEL BRIGHT DUSK DAWN AMBER COBALT JADE ONYX ASH EMBER FROST STORM WILD LONE HIGH DEEP IVORY RAVEN HOLLOW SOLAR LUNAR CRIMSON GOLDEN QUIET RAPID BLUE GREY SCARLET HIDDEN FINAL FIRST BRAVE NOBLE STRAY ROGUE ZERO DELTA ECHO SIERRA TANGO VECTOR'.split(' ');
const W2='HERON FALCON LANTERN ANCHOR ARROW BADGER BEACON CEDAR COMET CROWN DAGGER DRIFT FLARE FORGE GARNET HAWK HELM HORIZON JAVELIN KESTREL LYNX MANTIS MERIDIAN NEEDLE ORBIT OTTER PARADE PILOT PRISM QUILL RANGER RELAY SABRE SENTRY SHEPHERD SIGNAL SPARROW SPIRE SUMMIT TALON THISTLE TIDE TORCH VALE VIPER WARDEN WILLOW WREN ZEPHYR MEDIC SCALPEL PULSE SUTURE'.split(' ');
const usedCS=new Set(Object.values(D.CS));
function genCS(seed){let h=hash(seed);for(let k=0;k<4000;k++){const c=W1[h%W1.length]+' '+W2[(h>>>8)%W2.length];if(!usedCS.has(c)){usedCS.add(c);return c}h=hash(c+k)}return 'UNIT-'+(hash(seed)%9999)}

/* ═══ pool ═══ */
const POOL={},SETS={B49:[],FS:[],P50:[],P48:[]};
let built=false;
function build(){if(built||typeof PEOPLE==='undefined')return;built=true;
 const add=(e)=>{POOL[e.k]=e;SETS[e.set].push(e.k)};
 PEOPLE.forEach((p,i)=>add({k:'B'+i,set:'B49',n:p.name,call:D.CS[p.name]||genCS(p.name),img:p.img,th:(typeof thumbSrc==='function'?thumbSrc(p):p.img),s:p.s,cls:1,who:p.name}));
 let wi=0;D.W.forEach(([n,b],k)=>{if(PEOPLE.some(p=>p.name===n))return;const f='img/p49f/f'+String(k+1).padStart(2,'0')+'.jpg';
  add({k:'W'+k,set:'B49',n,call:genCS(n),img:BLOB?'/_blob/'+b:f,th:BLOB?'/_blob/'+b:'img/p49f/t/f'+String(k+1).padStart(2,'0')+'.jpg',who:n});wi++});
 const fam=typeof FAM_OF!=='undefined'?FAM_OF:{};
 RGP.filter(p=>p.secret&&fam[p.name]&&fam[p.name]!==p.name&&p.name!=='Grader รัญชน์').forEach((p,k)=>add({k:'F'+k,set:'FS',n:p.name,call:(D.CS[fam[p.name]]||genCS(fam[p.name]))+' · '+p.name.split(' ')[0],img:p.img,th:p.img,s:p.s,form:1,who:fam[p.name]}));
 ['Grader รัญชน์','Tally','#59'].forEach((n,k)=>{const p=RGP.find(q=>q.name===n);if(p)add({k:'S'+k,set:'FS',n,call:n==='Grader รัญชน์'?'THE GRADER':n==='Tally'?'TALLY':'▢ #59',img:p.img,th:p.img,s:p.s,sec:1,who:n})});
 add({k:'H0',set:'FS',n:'03:13',call:'03:13',img:'img/x54.jpg',th:'img/t/x54.jpg',sec:1,hid:1,who:'03:13'});
 const G=RGP.find(q=>q.name==='Grader รัญชน์');add({k:'H1',set:'FS',n:"Tally's ledger",call:'YOU · AS TALLY DREW YOU',img:G?G.img:'img/x50.jpg',th:G?G.img:'img/x50.jpg',sec:1,hid:1,who:'ledger'});
 D.P50.forEach((n,k)=>add({k:'J'+k,set:'P50',n,call:genCS('50'+n),img:'img/p50/p'+String(k+1).padStart(2,'0')+'.jpg',th:'img/p50/p'+String(k+1).padStart(2,'0')+'.jpg',who:n}));
 if(typeof SECRET_RAW!=='undefined')SECRET_RAW.slice(29).forEach((r,k)=>add({k:'O'+k,set:'P48',n:(typeof SEC_REAL!=='undefined'&&SEC_REAL[r[0]])||r[0],call:genCS('48'+r[0]),img:'img/s'+String(30+k).padStart(2,'0')+'.jpg',th:'img/s'+String(30+k).padStart(2,'0')+'.jpg',s:r[1],who:r[0]}));
 Object.values(SETS).forEach(L=>L.forEach((k,i)=>POOL[k].no=i+1));}
const SETN={B49:'Class 49 · Base',FS:'Forms & Secrets',P50:'PCM50',P48:'PCM48'};

/* ═══ tables ═══ */
const RAR={C:{n:'Common',ic:'●',v:5},R:{n:'Rare',ic:'◆',v:15},H:{n:'Holo Rare',ic:'★',v:40},F:{n:'Form',ic:'✦',v:80},A:{n:'Full Art',ic:'🌟',v:150},S:{n:'Secret',ic:'♛',v:400}};
const COND=[[.03,'MT','💎 Mint',2],[.10,'NM','✨ Near Mint',1.5],[.25,'LP','👍 Lightly Played',1.2],[.45,'PL','📄 Played',1],[.70,'WN','🩹 Worn',.8],[1.01,'TR','💀 Torn',.6]];
const cond=w=>COND.find(c=>w<c[0]);
const VARS={sketch:['✏️ Sketch',3],polaroid:['📷 Polaroid',3],pop:['🖨 Pop Art',3],noir:['🎞 Noir',2],neon:['🌆 Neon',2],pixel:['🕹 Pixel 8-bit',2],manga:['📜 Manga Ink',1],corrupt:['👾 Corrupted',1]};
const FRAMES={military:'🎖 Military',medical:'🩺 Medical',royal:'👑 Royal',ward:'🏷 Ward Tag',kardia:'🗡 Kardia',hexe:'💻 he.exe',paper:'🦊 Paper Fox',bday:'🎂 Birthday',season:'🏁 Season',xmas:'🎄 Christmas',beta:'β Beta Tester'};
const FX={snow:'❄️ Snowfall',fire:'🎆 Fireworks',splash:'💦 Splash',petal:'🌸 Petals',candle:'🕯 Candlelight',exam:'📚 Exam Storm',static:'⚡ Static',hollow:'🌑 Hollow',confetti:'🎉 Confetti'};
function seasonFx(){const m=bkk().getUTCMonth()+1;return m===12?'snow':m===1?'fire':m===2?'petal':m===4?'splash':m===11?'candle':(m===3||m===10||m===5)?'exam':null}
const PACKS={
 base:{n:'Class 49 · Base',ic:'📦',c:100,k:5,set:'B49',hit:{R:70,H:22,F:6,S:.3,A:1.7},w:[0,1],wp:.8,gb:0,col:'#3b82f6'},
 adv:{n:'Advanced 49',ic:'🎖',c:350,k:5,set:'B49',hit:{R:55,H:28,F:12,S:3,A:2},w:[0,.6],wp:1,gb:.5,col:'#8b5cf6'},
 elite:{n:'Elite 49',ic:'🏅',c:900,k:5,set:'B49',hit:{H:70,F:20,S:5,A:5},w:[0,.3],wp:1,gb:1,col:'#f59e0b',mx:1.5},
 grader:{n:"Grader's Collection",ic:'👑',c:2500,k:3,set:'B49',hit:{H:50,F:30,S:10,A:10},w:[0,.1],wp:1,gb:1.5,col:'#dc2626',slab:1,mx:2},
 p50:{n:'PCM50',ic:'🎓',c:200,k:5,set:'P50',hit:{R:75,H:20,A:5},w:[0,1],wp:.8,gb:0,col:'#10b981'},
 p48:{n:'PCM48',ic:'🎖',c:200,k:5,set:'P48',hit:{R:75,H:20,A:5},w:[0,1],wp:.8,gb:0,col:'#64748b'},
 season:{n:'Seasonal',ic:'🎄',c:300,k:5,set:'MIX',hit:{R:60,H:28,F:8,S:1,A:3},w:[0,.7],wp:1,gb:.3,col:'#e11d48',sfx:1}};
const EVENTS=[{k:'neon',n:'🌆 Neon Week',d:'โอกาสได้ร่าง Neon ×4'},{k:'holo',n:'★ Holo Week',d:'ช่องพิเศษได้ Holo Rare เพิ่ม +10%'},{k:'fresh',n:'🖨 Fresh Print Week',d:'การ์ดสภาพดีขึ้น (สึกน้อยลง 40%)'},{k:'frame',n:'🖼 Frame Week',d:'โอกาสได้กรอบพิเศษ ×2'}];
const weekEv=()=>EVENTS[Math.floor((now()+TZ-Date.UTC(2026,0,5))/(7*DAY))%EVENTS.length];
const isSun=()=>bkk().getUTCDay()===0;

/* ═══ state ═══ */
const KEY='g49tcg';
let S=LS(KEY,null);
function fresh(){return{v:1,dust:600,tok:{base:1,adv:0,elite:0,grader:0},cards:[],nid:1,pity:{},streak:{n:0,last:''},daily:{d:'',m:[],p:{},cl:{}},draft:{d:''},free:{t:now(),held:2},pass:{s:'',xp:0,cl:[]},shop:{d:'',b:[]},stats:{open:0,grade:0,shred:0,pulls:0},gift:{d:''},back:'std',backs:['std'],show:[],grading:[],last0313:'',seenHelp:0}}
if(!S||S.v!==1)S=fresh();
const save=()=>{SS(KEY,S);try{const best={};S.cards.forEach(c=>{const P=POOL[c.k];if(P&&c.g)best[P.who]=Math.max(best[P.who]||0,c.g)});SS('g49tcgBest',best)}catch(e){}};

/* ═══ rolling ═══ */
const wpick=o=>{let t=0;for(const k in o)t+=o[k];let r=R()*t;for(const k in o){r-=o[k];if(r<=0)return k}return Object.keys(o)[0]};
function storyDone(){try{const kd=LS('kdEndings',{}),lt=LS('g49_lt',{}),q5=LS('g49_q5',{}),hx=LS('hxProg',{});return Object.keys(kd).length&&Object.keys(lt).length&&(hx.n||0)>=6&&(q5.held||0)>=50}catch(e){return false}}
function cotd(){const L=SETS.B49;return L[hash(dk())%L.length]}
function poolFor(set,r){if(r==='F')return SETS.FS.filter(k=>POOL[k].form);if(r==='S')return SETS.FS.filter(k=>POOL[k].sec&&!POOL[k].hid);
 if(set==='MIX')return SETS.B49.concat(SETS.P50,SETS.P48);return SETS[set]}
function bdayToday(k){const P=POOL[k];if(!P||P.set!=='B49')return false;const b=(D.BD||{})[P.who];if(!b)return false;return dk().slice(5)===b}
function mkCard(k,r,pk,o){o=o||{};const P=POOL[k],pack=PACKS[pk]||PACKS.base,ev=weekEv().k;
 let w=pack.w[0]+(pack.w[1]-pack.w[0])*Math.pow(R(),pack.wp);if(ev==='fresh')w*=.6;
 let v='';if(R()<.001)v='golden';else if(R()<(ev==='neon'?.2:.15)){const vw={};for(const x in VARS)vw[x]=VARS[x][1]*(ev==='neon'&&x==='neon'?4:1);v=wpick(vw)}
 let fr='';if(R()<.002)fr='paper';else if(R()<(ev==='frame'?.2:.1))fr=pick(['military','medical','royal','ward','kardia','hexe']);
 let fx='';const sf=seasonFx();if(pack.sfx&&o.hit&&sf)fx=sf;else if(R()<.08)fx=(sf&&R()<.6)?sf:pick(['static','hollow']);
 let sd=1+Math.floor(R()*999);if(R()<.001)sd=1;else if(R()<.001)sd=49;
 let mis='';if(R()<.003*(pack.mx||1))mis=pick(['off','color','back']);
 if(bdayToday(k)&&R()<.5){fr='bday';fx='confetti'}
 const c={id:S.nid++,k,r,v,fr,fx,w:+w.toFixed(3),sd,e1:now()-LAUNCH<7*DAY,mis,g:0,t:now(),src:pk,gb:pack.gb||0};
 if(r==='S'||r==='A'||v==='golden')c.lk=now()+2*DAY;Object.assign(c,o.over||{});return c}
let FORCE=null;
function rollPack(pk){build();const P=PACKS[pk],out=[];
 for(let i=0;i<P.k-1;i++){const r=(P.set==='B49'||P.set==='MIX')&&R()<.1?'R':(R()<.1?'R':'C');const L=poolFor(P.set,'C');let k=pick(L);if(P.set==='B49'&&R()<.05)k=cotd();out.push(mkCard(k,r,pk))}
 let hit=Object.assign({},P.hit);if(weekEv().k==='holo'&&hit.H!=null)hit.H+=10;
 S.pity[pk]=(S.pity[pk]||0)+1;let r=wpick(hit);if(hit.S&&S.pity[pk]>=40)r='S';if(r==='S')S.pity[pk]=0;
 let L=poolFor(P.set,r);if(!L.length){r='H';L=poolFor(P.set,'H')}let k=pick(L);
 const t=bkk();if(P.set!=='P50'&&P.set!=='P48'&&t.getUTCHours()===3&&t.getUTCMinutes()===13&&S.last0313!==dk()){k='H0';r='S';S.last0313=dk()}
 else if(P.set!=='P50'&&P.set!=='P48'&&storyDone()&&R()<.0005){k='H1';r='S'}
 if(FORCE){if(FORCE.r&&FORCE.r!==r){r=FORCE.r;const L2=poolFor(P.set==='MIX'?'B49':P.set,r);if(L2.length)k=pick(L2)}if(FORCE.k&&POOL[FORCE.k])k=FORCE.k}
 const hc=mkCard(k,r,pk,{hit:1});if(FORCE){['v','fr','fx','mis','g','sd'].forEach(x=>{if(FORCE[x]!=null&&FORCE[x]!=='')hc[x]=FORCE[x]});if(FORCE.w!=null)hc.w=FORCE.w;if(FORCE.g)hc.slab=1;FORCE=null}if(P.slab){hc.g=cl(Math.round(7+R()*3),7,10);hc.slab=1}out.push(hc);return out}

/* ═══ card render ═══ */
function imgOf(c,big){const P=POOL[c.k];return big?P.img:(P.th||P.img)}
function stars(c){return RAR[c.r].ic}
function cardHTML(c,o){o=o||{};const P=POOL[c.k];if(!P)return'';const cd=cond(c.w);
 const cls=['tc','r-'+c.r,c.v?'v-'+c.v:'',c.fr?'f-'+c.fr:'',c.fx&&o.anim?'fx-'+c.fx:'','w-'+cd[1],c.mis?'m-'+c.mis:'',c.g?'slab':'',o.sm?'sm':''].join(' ');
 const fxl=c.fx&&o.anim?`<i class="tc-fx">${fxParts(c.fx)}</i>`:'';
 return `<div class="${cls}" data-id="${c.id}"><div class="tc-in"><div class="tc-ph"><img src="${H(imgOf(c,o.big))}" alt="" loading="lazy" ${c.v==='pixel'?'data-pix="1"':''}>${c.v==='corrupt'?`<img class="tc-g1" src="${H(imgOf(c,o.big))}" alt=""><img class="tc-g2" src="${H(imgOf(c,o.big))}" alt="">`:''}<i class="tc-vo"></i></div>
 <div class="tc-bar"><b>${H(P.call)}</b><span>${stars(c)}</span></div><div class="tc-no">${SETN[P.set].split(' ')[0]} · ${String(P.no).padStart(3,'0')}/${String(SETS[P.set].length).padStart(3,'0')}${c.e1?' · 1st':''}</div>
 <i class="tc-holo"></i><i class="tc-wear"></i>${fxl}${c.g?`<i class="tc-slab"><b>${c.g===10?'GEM MINT':'GRADE'} ${c.g}</b></i>`:''}${c.sd===1||c.sd===49?`<i class="tc-seed">#${String(c.sd).padStart(3,'0')}</i>`:''}</div></div>`}
function fxParts(fx){const g={snow:'❄',fire:'✷',splash:'💧',petal:'🌸',candle:'🕯',exam:'📄',static:'⚡',hollow:'',confetti:'🎊'}[fx]||'';if(!g)return'';let s='';for(let i=0;i<10;i++)s+=`<u style="left:${(i*97)%100}%;animation-delay:${(i*.37)%3}s;animation-duration:${3+(i%4)}s">${g}</u>`;return s}
function backHTML(c){const P=POOL[c.k],cd=cond(c.w),L=typeof LABELS!=='undefined'?LABELS:['','','','',''];
 const st=P.s&&(P.set==='B49'||P.set==='FS'||P.set==='P48')&&P.cls!==undefined||P.form||P.sec||P.set==='P48'?P.s:null;
 const fl={B49:'ตัวจริงรุ่น 49',P50:'ตัวจริงรุ่น 50',P48:'รุ่นพี่ 48',FS:'ร่างพิเศษ'}[P.set];
 return `<div class="tc-back"><h4>${H(P.call)}</h4><small>${SETN[P.set]} · #${String(P.no).padStart(3,'0')} · ${RAR[c.r].ic} ${RAR[c.r].n}</small>
 ${st?st.map((v,i)=>`<div class="tb-st"><span>${H(L[i]||'')}</span><u><i style="width:${cl(v,0,10)*10}%"></i></u><b>${(+v).toFixed(1)}</b></div>`).join(''):`<p class="tb-fl">“${fl}”</p>`}
 <div class="tb-q"><span>สภาพ</span><b>${cd[2]} <small>${c.w.toFixed(3)}</small></b><span>ลาย</span><b>#${String(c.sd).padStart(3,'0')}</b>
 ${c.v?`<span>ร่าง</span><b>${c.v==='golden'?'🏆 Golden Statue':VARS[c.v][0]}</b>`:''}${c.fr?`<span>กรอบ</span><b>${FRAMES[c.fr]}</b>`:''}${c.fx?`<span>เอฟเฟกต์</span><b>${FX[c.fx]}</b>`:''}
 ${c.g?`<span>เกรด</span><b>${c.g===10?'💎 Gem Mint ':''}${c.g}</b>`:''}${c.e1?`<span>พิมพ์</span><b>1st Edition</b>`:''}${c.mis?`<span>พิมพ์ผิด</span><b>${{off:'ภาพเยื้อง',color:'สีกรอบผิด',back:'หลังพิมพ์ทับหน้า'}[c.mis]}</b>`:''}</div>
 ${(P.set==='B49'||P.set==='FS')&&P.n&&P.cls?`<small class="tb-real">${H(P.n)}</small>`:''}</div>`}
function pixelate(root){root.querySelectorAll('img[data-pix]').forEach(im=>{const go=()=>{try{const c=document.createElement('canvas');c.width=28;c.height=35;const x=c.getContext('2d');x.drawImage(im,0,0,28,35);im.removeAttribute('data-pix');im.src=c.toDataURL();im.style.imageRendering='pixelated'}catch(e){}};im.complete&&im.naturalWidth?go():im.addEventListener('load',go,{once:true})})}

/* ═══ economy helpers ═══ */
const val=c=>Math.round(RAR[c.r].v*cond(c.w)[3]*(c.v?(c.v==='golden'?20:2):1)*(c.g?1+c.g/5:1)*(c.sd===1||c.sd===49?5:1)*(c.mis?4:1)*(c.e1?1.3:1));
const gradeCost=()=>isSun()?75:150;
function toast(m){let t=document.getElementById('tcToast');if(!t){t=document.createElement('div');t.id='tcToast';document.body.appendChild(t)}const e=document.createElement('div');e.innerHTML=m;t.appendChild(e);setTimeout(()=>e.remove(),2800)}
function addXP(n,src){const s=seasonId();if(S.pass.s!==s){S.pass={s,xp:0,cl:[]}}S.pass.xp+=n;try{dispatchEvent(new CustomEvent('g49xp',{detail:{n,src:src||'tcg'}}))}catch(e){}}
const S0_END=Date.parse('2027-01-28T00:00:00+07:00');
const seasonIdx=()=>now()<S0_END?0:1+Math.floor((now()-S0_END)/(28*DAY));
const seasonId=()=>'S'+seasonIdx();
const seasonEnd=()=>{const i=seasonIdx();return i?S0_END+i*28*DAY:S0_END};
const maxT=()=>seasonIdx()?50:100;
const MPOOL=[['open2','เปิดซอง 2 ซอง',2],['open4','เปิดซอง 4 ซอง',4],['grade','ส่งเกรด 1 ใบ',1],['shred','ย่อยการ์ดซ้ำ 3 ใบ',3],['draft','เลือกการ์ดประจำวัน',1],['binder','เปิดดูแฟ้ม',1],['battle','เล่นแบทเทิล 1 ครั้ง',1],['gift','ส่งของขวัญให้เพื่อน',1],['flip','พลิกดูหลังการ์ด 3 ใบ',3]];
function dailyRoll(){const d=dk();if(S.daily.d===d)return;const L=MPOOL.slice().sort((a,b)=>hash(d+a[0])-hash(d+b[0])).slice(0,3);S.daily={d,m:L.map(x=>x[0]),p:{},cl:{}};save()}
function prog(id,n){try{dispatchEvent(new CustomEvent('g49prog',{detail:{id,n:n||1}}))}catch(e){}dailyRoll();if(S.daily.m.includes(id)){S.daily.p[id]=(S.daily.p[id]||0)+(n||1)}
 if(id.startsWith('open')){['open2','open4'].forEach(x=>{if(x!==id&&S.daily.m.includes(x))S.daily.p[x]=(S.daily.p[x]||0)+(n||1)})}save();try{renderHubBits()}catch(e){}}
function freeTick(){const per=8*36e5;while(S.free.held<2&&now()-S.free.t>=per){S.free.held++;S.free.t+=per}if(S.free.held>=2)S.free.t=now();}
window.addEventListener('g49battleEnd',()=>{S.dust+=15;prog('battle');addXP(10);save()});

/* ═══ UI shell ═══ */
let tab='hub',ov=null,net=null;
function open(t){build();dailyRoll();freeTick();tab=t||tab;if(!ov){ov=document.createElement('div');ov.id='tcg';document.body.appendChild(ov)}ov.classList.add('on');document.body.classList.add('tcg-open');render();if(!S.seenHelp)setTimeout(tutorial,250)}
function shut(){const was=ov&&ov.classList.contains('on');ov&&ov.classList.remove('on');document.body.classList.remove('tcg-open');if(was)try{dispatchEvent(new Event('tcgclose'))}catch(e){}}
const TABS=[['hub','🏠','ฮับ'],['pack','📦','ซอง'],['bind','📒','แฟ้ม'],['net','🤝','เทรด']];
function render(){ov.innerHTML=`<div class="tg-top"><button class="tg-x" aria-label="ปิด">✕</button><b>🃏 การ์ด 49</b><span class="tg-d">✨ ${S.dust.toLocaleString()}</span></div><div class="tg-body" id="tgB"></div>
 <nav class="tg-nav">${TABS.map(([k,i,n])=>`<button data-t="${k}" class="${tab===k?'on':''}"><i>${i}</i>${n}</button>`).join('')}</nav>`;
 ov.querySelector('.tg-x').onclick=shut;ov.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;render()});
 (({hub:rHub,pack:rPack,bind:rBind,net:rNet}[tab])||(tab='hub',rHub))(ov.querySelector('#tgB'));pixelate(ov)}
const dust=()=>{const e=ov&&ov.querySelector('.tg-d');if(e)e.textContent='✨ '+S.dust.toLocaleString()};

/* ── hub ── */
function renderHubBits(){if(tab==='hub'&&ov&&ov.classList.contains('on'))rHub(ov.querySelector('#tgB'))}
function rHub(B){freeTick();const ev=weekEv(),c0=POOL[cotd()],d=dk(),st=S.streak,can=st.last!==d;
 const nxt=st.last===dk(now()-DAY)||!st.last?st.n+1:Math.max(0,st.n-1)+1;
 const ft=S.free.held>=2?'เต็ม':fmtT(8*36e5-(now()-S.free.t));
 B.innerHTML=`<div class="tg-ev"><b>${ev.n}</b><small>${ev.d}${isSun()?' · 🔍 วันอาทิตย์ส่งเกรดครึ่งราคา':''}</small></div>
 <div class="tg-row">
  <div class="tg-tile"><h5>🔥 เข้าเล่นต่อเนื่อง</h5><b class="big">${st.n} วัน</b><small>วันที่ 7 ได้ซอง Advanced · วันที่ 30 ได้ซอง Grader · ขาดวันแค่ถอยหนึ่งขั้น</small><button class="tg-b" id="hStr" ${can?'':'disabled'}>${can?`รับรางวัลวันที่ ${nxt} · ✨ ${40+10*Math.min(nxt,10)}`:'รับแล้ววันนี้'}</button></div>
  <div class="tg-tile"><h5>⏰ ซองฟรี</h5><b class="big">${S.free.held}/2</b><small>ได้ซอง Base ฟรีทุก 8 ชม. · ถัดไป ${ft}</small><button class="tg-b" id="hFree" ${S.free.held?'':'disabled'}>เปิดซองฟรี</button></div>
 </div>
 <div class="tg-tile"><h5>📅 ภารกิจวันนี้</h5>${S.daily.m.map(id=>{const m=MPOOL.find(x=>x[0]===id),p=Math.min(m[2],S.daily.p[id]||0),done=p>=m[2],cl=S.daily.cl[id];return `<div class="tg-ms"><span>${m[1]}</span><u><i style="width:${p/m[2]*100}%"></i></u><button class="tg-b sm" data-m="${id}" ${done&&!cl?'':'disabled'}>${cl?'✓':'✨80'}</button></div>`}).join('')}</div>
 <div class="tg-row">
  <div class="tg-tile"><h5>🎴 เลือกการ์ดประจำวัน</h5><small>เลือก 1 ใน 3 ใบคว่ำ ฟรีวันละครั้ง</small><button class="tg-b" id="hDr" ${S.draft.d===d?'disabled':''}>${S.draft.d===d?'เลือกแล้ววันนี้':'เลือกเลย'}</button></div>
  <div class="tg-tile cotd"><h5>🃏 การ์ดประจำวัน</h5><div class="tg-cm">${cardHTML({id:0,k:c0.k,r:'H',v:'',fr:'royal',fx:'',w:.02,sd:hash(d)%999+1,g:0},{sm:1})}</div><small>${H(c0.call)} · ออกบ่อยขึ้น 2× วันนี้</small></div>
 </div>
 <div class="tg-tile"><h5>🔄 ร้านหมุนเวียน <small>เปลี่ยนทุกวัน</small></h5><div class="tg-shop">${shopItems().map((it,i)=>{const b=S.shop.d===d&&S.shop.b.includes(i);return `<div class="tg-si">${cardHTML(it.c,{sm:1})}<button class="tg-b sm" data-s="${i}" ${b||S.dust<it.p?'disabled':''}>${b?'ซื้อแล้ว':'✨ '+it.p}</button></div>`}).join('')}</div></div>
 <div class="tg-tile"><h5>📊 สะสม</h5><small>เปิดแล้ว ${S.stats.open} ซอง · การ์ด ${S.cards.length} ใบ · Base ${pct('B49')}% · PCM50 ${pct('P50')}% · PCM48 ${pct('P48')}%</small><button class="tg-b g" id="hHelp">❓ วิธีเล่น · อัตราการออก</button></div>`;
 pixelate(B);
 const $=id=>B.querySelector('#'+id);
 $('hStr').onclick=()=>{const y=dk(now()-DAY);let n=st.last===y?st.n+1:(st.last?Math.max(0,st.n-1)+1:1);S.streak={n,last:d};const g=40+10*Math.min(n,10);S.dust+=g;let m=`🔥 วันที่ ${n} · ✨ +${g}`;if(n%7===0){S.tok.adv++;m+=' · 🎖 ซอง Advanced'}if(n%30===0){S.tok.grader++;m+=" · 👑 ซอง Grader"}addXP(15);save();toast(m);render()};
 $('hFree').onclick=()=>{if(!S.free.held)return;S.free.held--;if(S.free.held===1)S.free.t=now();save();openPack('base',true)};
 B.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{S.daily.cl[b.dataset.m]=1;S.dust+=80;addXP(60);save();toast('📅 ภารกิจสำเร็จ · ✨ +80');render()});
 $('hDr').onclick=draft;
 B.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const i=+b.dataset.s,it=shopItems()[i];if(S.dust<it.p)return;S.dust-=it.p;if(S.shop.d!==d)S.shop={d,b:[]};S.shop.b.push(i);const c=Object.assign({},it.c,{id:S.nid++,t:now()});S.cards.push(c);save();toast('🛒 ได้ '+H(POOL[c.k].call));render()});
 $('hHelp').onclick=help;
 B.querySelector('.cotd .tc')&&(B.querySelector('.cotd .tc').onclick=()=>{})}
const fmtT=ms=>{ms=Math.max(0,ms);const h=Math.floor(ms/36e5),m=Math.floor(ms%36e5/6e4);return h?h+' ชม. '+m+' น.':m+' น.'};
function pct(set){const own=new Set(S.cards.map(c=>c.k));const L=SETS[set];return L.length?Math.round(L.filter(k=>own.has(k)).length/L.length*100):0}
function shopItems(){const d=dk();const h=hash('shop'+d);const L=SETS.B49.concat(SETS.FS.filter(k=>POOL[k].form),SETS.P50,SETS.P48);const out=[];
 for(let i=0;i<4;i++){const k=L[hash(d+i)%L.length],P=POOL[k],r=P.form?'F':['R','H','R','H'][i];out.push({c:{id:-1-i,k,r,v:i===3&&h%3===0?Object.keys(VARS)[h%8]:'',fr:'',fx:'',w:.05+((h>>i)%10)/100,sd:hash(d+k)%999+1,g:0,e1:false},p:RAR[r].v*(r==='F'?6:10)+(i===3?400:0)})}return out}
function draft(){if(S.draft.d===dk())return;const L=SETS.B49;const cs=[0,1,2].map(()=>mkCard(pick(L),R()<.3?'R':R()<.08?'H':'C','base'));
 const m=modal(`<h3>🎴 เลือก 1 ใบ</h3><div class="tg-fan">${cs.map((c,i)=>`<button class="tg-fd" data-i="${i}">${cardBack()}</button>`).join('')}</div><small>ใบที่ไม่ได้เลือกจะเปิดให้ดูหลังเลือก</small>`);
 m.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;S.draft.d=dk();S.cards.push(cs[i]);prog('draft');addXP(10);save();
  m.querySelector('.tg-fan').innerHTML=cs.map((c,j)=>`<div class="tg-fd ${j===i?'pk':'no'}">${cardHTML(c,{sm:1})}</div>`).join('');pixelate(m);toast('🎴 ได้ '+H(POOL[cs[i].k].call));setTimeout(()=>{try{render()}catch(e){}},50)})}
function cardBack(){const b=S.back;return `<div class="tc-bk bk-${/^S\d/.test(b)?'season':b}"><i>${b==='beta'?'β':b==='xmas'?'🎄':'49'}</i></div>`}

/* ── packs ── */
function rPack(B){const t=S.tok;B.innerHTML=`<p class="tg-h">ซองการ์ด <small>✨ ใช้ฝุ่นเท่านั้น · กด ❓ ดูอัตราการออก</small></p><div class="tg-packs">${Object.entries(PACKS).map(([k,P])=>{const tk=t[k]||0;const sea=k==='season'&&!seasonFx();
  return `<div class="tg-pk" style="--pc:${P.col}"><div class="pk-art"><i>${P.ic}</i><b>${P.n}</b><small>${P.k} ใบ${P.slab?' · 1 ใบเกรดแล้ว 7+':''}</small></div>
  ${sea?'<small class="pk-off">ไม่มีซองตามฤดูกาลตอนนี้</small>':`<button class="tg-b" data-p="${k}" ${S.dust<P.c&&!tk?'disabled':''}>${tk?`เปิด (มี ${tk} ซอง)`:'✨ '+P.c}</button>`}
  ${P.hit.S?`<small class="pk-pt">การันตี ♛ ใน ${40-(S.pity[k]||0)} ซอง</small>`:''}</div>`}).join('')}</div>`;
 B.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>openPack(b.dataset.p))}
function openPack(pk,free){const P=PACKS[pk];if(!free){if(S.tok[pk]>0)S.tok[pk]--;else{if(S.dust<P.c)return;S.dust-=P.c}}
 const cards=rollPack(pk);S.cards.push(...cards);S.stats.open++;prog('open2');addXP(20);save();dust();
 const ann=cards.filter(c=>c.r==='S'||c.r==='A'||c.v==='golden'||c.mis||c.fr==='bday'||(cond(c.w)[1]==='MT'&&(c.r==='H'||c.r==='F'))||c.g===10);
 ann.forEach(announce);
 const RK=['C','R','H','F','A','S'],RC=['#e2e8f0','#3b82f6','#22d3ee','#d946ef','#fbbf24','#a855f7'],RN=['','◆ Rare','★ Holo','✦ Form','🌟 Full Art','♛ SECRET'];
 const best=Math.max(...cards.map(c=>RK.indexOf(c.r)+(c.v==='golden'?1:0))),bi=Math.min(5,best);
 const m=modal(`<div class="op"><div class="apk" style="--pc:${P.col};--gc:${RC[0]}"><i class="apk-ray"></i><div class="apk-box"><i class="apk-crk"></i><i class="apk-ic">${P.ic}</i><b>${P.n}</b></div><div class="apk-bar"><i></i></div><small class="apk-h">แตะค้างหรือแตะรัว ๆ เพื่อเปิด</small><b class="apk-tag"></b></div><div class="op-fan"></div><button class="tg-b op-all" hidden>เปิดทั้งหมด</button><button class="tg-b op-done" hidden>เก็บเข้าแฟ้ม</button></div>`,{wide:1,lock:1});
 const ap=m.querySelector('.apk'),fan=m.querySelector('.op-fan'),bar=m.querySelector('.apk-bar i'),tag=m.querySelector('.apk-tag');let ch=0,hold=0,torn=false,lvl=0,raf=0;
 const steps=[.0,.35,.6,.8,.9,.96];
 const setLvl=()=>{let L=0;for(let k=0;k<=bi;k++)if(ch>=steps[k])L=k;if(L!==lvl){lvl=L;ap.style.setProperty('--gc',RC[L]);ap.classList.remove('bump');void ap.offsetWidth;ap.classList.add('bump');snd('flip');if(L>=2&&navigator.vibrate)try{navigator.vibrate(30*L)}catch(e){}}
  ap.style.setProperty('--ch',ch);bar.style.width=(ch*100)+'%'};
 const tick=()=>{if(torn)return;if(hold)ch=Math.min(1,ch+.012);else ch=Math.max(0,ch-.002);setLvl();if(ch>=1){burst();return}raf=requestAnimationFrame(tick)};
 const burst=()=>{if(torn)return;torn=true;cancelAnimationFrame(raf);ap.style.setProperty('--gc',RC[bi]);ap.classList.add('pop','b'+bi);tag.textContent=RN[bi]||'';snd(bi>=3?'rare':'tear');if(bi>=4&&navigator.vibrate)try{navigator.vibrate([60,40,120])}catch(e){}
  setTimeout(()=>{ap.remove();fan.innerHTML=cards.map((c,i)=>{const g=c.r==='S'?'gS':c.r==='A'||c.v==='golden'?'gA':c.r==='F'?'gF':c.r==='H'?'gH':'';return `<button class="op-c ${g}" data-i="${i}" style="animation-delay:${i*.08}s"><div class="op-f">${cardBack()}</div><div class="op-b">${cardHTML(c,{anim:1})}</div></button>`}).join('');pixelate(fan);m.querySelector('.op-all').hidden=false;
  let left=cards.length;fan.querySelectorAll('.op-c').forEach(b=>b.onclick=()=>{if(b.classList.contains('fl')){insp(cards[+b.dataset.i]);return}b.classList.add('fl');snd(b.classList.contains('gS')||b.classList.contains('gA')?'rare':'flip');if(--left===0){m.querySelector('.op-all').hidden=true;m.querySelector('.op-done').hidden=false}})},bi>=4?1700:1100)};
 ap.addEventListener('pointerdown',e=>{e.preventDefault();hold=1;ch=Math.min(1,ch+.08)});['pointerup','pointerleave','pointercancel'].forEach(v=>ap.addEventListener(v,()=>hold=0));
 raf=requestAnimationFrame(tick);
 m.querySelector('.op-all').onclick=()=>fan.querySelectorAll('.op-c:not(.fl)').forEach((b,i)=>setTimeout(()=>b.click(),i*120));
 m.querySelector('.op-done').onclick=()=>{m.close();render()}}
let AC=null;function snd(k){if(window.A49&&A49.ok){A49.sfx({tear:'whoosh',flip:'tap',rare:'shimmer'}[k]||'tap');return}try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.connect(g);g.connect(AC.destination);
 const f={tear:[180,.25,'sawtooth'],flip:[700,.08,'triangle'],rare:[880,.6,'sine']}[k]||[500,.1,'sine'];o.type=f[2];o.frequency.setValueAtTime(f[0],t);if(k==='rare')o.frequency.exponentialRampToValueAtTime(1760,t+.4);g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.0001,t+f[1]);o.start(t);o.stop(t+f[1]+.02)}catch(e){}}

/* ── modal + inspector ── */
function modal(html,o){o=o||{};const m=document.createElement('div');m.className='tg-mo'+(o.wide?' wide':'');m.innerHTML=`<div class="tg-sh"><button class="tg-x tg-mx" aria-label="ปิด">✕</button>${html}</div>`;document.body.appendChild(m);
 m.close=()=>m.remove();m.querySelector('.tg-mx').onclick=m.close;if(!o.lock)m.onclick=e=>{if(e.target===m)m.close()};return m}
function insp(c,acts){const P=POOL[c.k];const m=modal(`<div class="ins"><div class="ins-c" tabindex="0"><div class="ins-in"><div class="ins-f">${cardHTML(c,{big:1,anim:1})}</div><div class="ins-b">${backHTML(c)}</div></div></div>
 <small class="ins-h">ลาก/เอียงเพื่อดูประกาย · แตะเพื่อพลิก</small><div class="ins-a">${acts||''}</div></div>`,{wide:1});pixelate(m);
 const cc=m.querySelector('.ins-c'),inn=m.querySelector('.ins-in');let fl=0,rx=0,ry=0,tx=.3,ty=-.2,live=1,drag=0,mv=0,sx=0,sy=0,flips=0;
 const loop=()=>{if(!live||!document.body.contains(m))return;rx+=(tx-rx)*.12;ry+=(ty-ry)*.12;if(!drag){tx*=.98;ty*=.98}inn.style.transform=`rotateX(${-ry*16}deg) rotateY(${rx*22+(fl?180:0)}deg)`;cc.style.setProperty('--mx',(50+rx*45)+'%');cc.style.setProperty('--my',(50+ry*45)+'%');cc.style.setProperty('--d',Math.min(1,Math.hypot(rx,ry)));requestAnimationFrame(loop)};
 cc.addEventListener('pointerdown',e=>{drag=1;mv=0;sx=e.clientX;sy=e.clientY;try{cc.setPointerCapture(e.pointerId)}catch(_){}});
 cc.addEventListener('pointermove',e=>{const r=cc.getBoundingClientRect();if(drag&&Math.hypot(e.clientX-sx,e.clientY-sy)>8)mv=1;if(drag||e.pointerType==='mouse'){tx=cl(((e.clientX-r.left)/r.width-.5)*2,-1,1);ty=cl(((e.clientY-r.top)/r.height-.5)*2,-1,1)}});
 cc.addEventListener('pointerup',()=>{drag=0;if(!mv){fl^=1;if(fl&&++flips<=3)prog('flip')}});
 const ori=e=>{if(e.beta==null)return;tx=cl((e.gamma||0)/25,-1,1);ty=cl(((e.beta||0)-45)/25,-1,1)};try{addEventListener('deviceorientation',ori)}catch(e){}
 const oc=m.close;m.close=()=>{live=0;removeEventListener('deviceorientation',ori);oc()};m.querySelector('.tg-mx').onclick=m.close;m.onclick=e=>{if(e.target===m)m.close()};loop();return m}

/* ── binder ── */
let bSet='B49',bSel=null;
function rBind(B){prog('binder');const own={};S.cards.forEach(c=>{(own[c.k]=own[c.k]||[]).push(c)});const L=SETS[bSet].filter(k=>!POOL[k].hid||own[k]);
 B.innerHTML=`<div class="tg-seg">${Object.keys(SETS).map(s=>`<button data-s="${s}" class="${bSet===s?'on':''}">${SETN[s]} <small>${pct(s)}%</small></button>`).join('')}</div>
 <p class="tg-h">${SETN[bSet]} <small>${L.filter(k=>own[k]).length}/${L.length} · แตะช่องเพื่อดูการ์ดที่มี</small></p>
 <div class="tg-bind">${L.map(k=>{const P=POOL[k],c=own[k];if(!c)return `<div class="bs no"><span>${String(P.no).padStart(3,'0')}</span><i>${P.hid?'?':'◇'}</i></div>`;const best=c.slice().sort((a,b)=>val(b)-val(a))[0];return `<button class="bs" data-k="${k}">${cardHTML(best,{sm:1})}${c.length>1?`<em>×${c.length}</em>`:''}</button>`}).join('')}</div>
 <div class="tg-row"><button class="tg-b g" id="bDup">♻️ ย่อยการ์ดซ้ำทั้งหมด (เก็บใบที่ดีที่สุด)</button><button class="tg-b g" id="bBack">🂠 หลังการ์ด</button></div>`;pixelate(B);
 B.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{bSet=b.dataset.s;rBind(B)});
 B.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>copies(b.dataset.k));
 B.querySelector('#bDup').onclick=()=>{let n=0,g=0;Object.values(own).forEach(cs=>{if(cs.length<2)return;const keep=cs.slice().sort((a,b)=>val(b)-val(a))[0];cs.forEach(c=>{if(c===keep||c.g||S.show.includes(c.id)||c.list)return;g+=val(c);n++;S.cards=S.cards.filter(x=>x!==c)})});S.dust+=g;S.stats.shred+=n;prog('shred',n);save();toast(n?`♻️ ย่อย ${n} ใบ · ✨ +${g}`:'ไม่มีการ์ดซ้ำ');rBind(B);dust()};
 B.querySelector('#bBack').onclick=backs}
function copies(k){const cs=S.cards.filter(c=>c.k===k).sort((a,b)=>val(b)-val(a)),P=POOL[k];
 const m=modal(`<h3>${H(P.call)} <small>${cs.length} ใบ</small></h3><div class="tg-cp">${cs.map(c=>`<div class="cp">${cardHTML(c,{sm:1})}<small>${cond(c.w)[2]}${c.g?' · G'+c.g:''}${c.v?' · '+(c.v==='golden'?'🏆':VARS[c.v][0]):''}</small><div class="cp-a"><button class="tg-b sm" data-a="see" data-i="${c.id}">ดู</button>${c.g||c.gp?'':`<button class="tg-b sm" data-a="grade" data-i="${c.id}">🔍 ${gradeCost()}</button>`}<button class="tg-b sm g" data-a="shred" data-i="${c.id}">♻️ ${val(c)}</button></div></div>`).join('')}</div>`,{wide:1});pixelate(m);
 m.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const c=S.cards.find(x=>x.id===+b.dataset.i);if(!c)return;const a=b.dataset.a;
  if(a==='see'){insp(c,cardActs(c))}
  else if(a==='shred'){if(c.list){toast('การ์ดนี้วางขายอยู่');return}S.cards=S.cards.filter(x=>x!==c);S.show=S.show.filter(x=>x!==c.id);S.dust+=val(c);S.stats.shred++;prog('shred');save();m.close();copies(k);dust();toast('♻️ ✨ +'+val(c))}
  else if(a==='grade')grade(c,()=>{m.close();copies(k)})})}
function cardActs(c){return ''}
function grade(c,after){const cost=gradeCost();if(S.dust<cost){toast('ฝุ่นไม่พอ');return}S.dust-=cost;
 let sc=10-c.w*14+(c.gb||0)+(R()*2-1);if(c.w<.03&&R()<.35+(c.gb||0)*.1)sc=10;c.g=cl(Math.round(sc),1,10);c.slab=1;S.stats.grade++;prog('grade');addXP(30);save();dust();
 const m=modal(`<h3>🔍 ผลการเกรด</h3><div class="gr-r">${cardHTML(c,{big:1})}</div><p class="gr-s ${c.g===10?'gm':''}">${c.g===10?'💎 GEM MINT 10':'เกรด '+c.g}</p><small>สภาพ ${cond(c.w)[2]} · การ์ดอยู่ในเคสแล้ว จะไม่สึกเพิ่ม</small>`);pixelate(m);snd(c.g>=9?'rare':'flip');if(c.g===10)announce(c);after&&setTimeout(after,10)}
function backs(){const un={std:'มาตรฐาน',kardia:'🗡 Kardia',hexe:'👁 he.exe',lt:'🧵 Last Thread',xmas:'🎄 คริสต์มาส',beta:'β Beta'};const have=['std'];if(Object.keys(LS('kdEndings',{})).length)have.push('kardia');if((LS('hxProg',{}).n||0)>=6)have.push('hexe');if(Object.keys(LS('g49_lt',{})).length)have.push('lt');(S.backs||[]).forEach(b=>{if(!have.includes(b))have.push(b)});
 const m=modal(`<h3>🂠 หลังการ์ด</h3><small>ปลดล็อกจากเนื้อเรื่องและซีซันพาส</small><div class="tg-fan">${Object.keys(Object.assign({},un,Object.fromEntries((S.backs||[]).map(b=>[b,b])))).map(b=>{const ok=have.includes(b);return `<button class="tg-fd ${S.back===b?'pk':''}" data-b="${b}" ${ok?'':'disabled'}><div class="tc-bk bk-${/^S\d/.test(b)?'season':b}"><i>${b==='beta'?'β':b==='xmas'?'🎄':'49'}</i></div><small>${ok?(un[b]||'ซีซัน '+b.slice(1)):'🔒'}</small></button>`}).join('')}</div>`);
 m.querySelectorAll('[data-b]').forEach(x=>x.onclick=()=>{S.back=x.dataset.b;save();m.close();toast('🂠 เปลี่ยนหลังการ์ดแล้ว')})}

/* ── season pass ── */
const SEASONS=[['ลาดตระเวน','RECON','#22d3ee','#06101a','static'],['เวรดึก','NIGHT SHIFT','#6366f1','#0f172a','static'],['พายุสอบ','EXAM STORM','#f59e0b','#1c1305','exam'],['ราวด์เช้า','MORNING ROUND','#22d3ee','#071a24','petal'],['สนามฝึก','FIELD DAY','#84cc16','#0d1a05','fire'],['หมึกสุดท้าย','LAST INK','#e11d48','#1a0509','hollow']];
const seasonInfo=()=>{const i=seasonIdx(),Z=i?SEASONS[(i-1)%SEASONS.length]:['ฤดูทดสอบ','BETA WINTER','#ef4444','#06140c','snow'],L=SETS.B49.filter(k=>POOL[k].cls);return{i,th:Z[0],en:Z[1],c:Z[2],bg:Z[3],fx:Z[4],star:L.length?L[hash('season'+i)%L.length]:SETS.B49[0]}};
function passReward0(t){const Z=seasonInfo();
 if(t===100)return{card:{k:Z.star,r:'A',fr:'beta',fx:'snow',v:'golden'},n:'Founder · Golden Full Art',big:2};
 if(t===90)return{card:{k:'*',r:'H',fr:'xmas',fx:'snow',v:'golden'},n:'Golden Statue คริสต์มาส (สุ่ม)',big:1};
 if(t===75)return{back:'beta',n:'หลังการ์ด BETA',big:1};
 if(t===70)return{card:{k:'*',r:'A',fr:'xmas',fx:'snow',v:''},n:'Full Art คริสต์มาส (สุ่ม)',big:1};
 if(t===50)return{card:{k:Z.star,r:'A',fr:'beta',fx:'static',v:''},n:'Beta Tester Full Art',big:2};
 if(t===40||t===85)return{card:{k:'?',r:'R',fr:'',fx:'',v:'?'},n:'การ์ดร่างพิเศษ (สุ่ม)',big:1};
 if(t===30||t===80||t===95)return{tok:'grader',n:"ซอง Grader's Collection",big:1};
 if(t===25)return{back:'xmas',n:'หลังการ์ดคริสต์มาส',big:1};
 if(t===20||t===60)return{card:{k:'*',r:'H',fr:'xmas',fx:'snow',v:''},n:'Holo คริสต์มาส (สุ่ม)',big:1};
 if(t%10===0)return{tok:'elite',n:'ซอง Elite',big:1};
 if(t%5===0)return{tok:'adv',n:'ซอง Advanced'};
 if(t%3===0)return{tok:'base',n:'ซอง Base'};
 return{dust:60+t*4,n:'✨ '+(60+t*4)}}
function passReward(t){if(!seasonIdx())return passReward0(t);const Z=seasonInfo();
 if(t===50)return{card:{k:Z.star,r:'A',fr:'season',fx:Z.fx,v:'golden'},n:'Golden Full Art · '+Z.en,big:2};
 if(t===45||t===35)return{tok:'grader',n:"ซอง Grader's Collection",big:1};
 if(t===40)return{card:{k:'*',r:'A',fr:'season',fx:Z.fx,v:''},n:'Full Art ซีซัน (สุ่ม)',big:1};
 if(t===30)return{card:{k:Z.star,r:'A',fr:'season',fx:Z.fx,v:''},n:'การ์ดซีซัน Full Art',big:1};
 if(t===25)return{back:'S'+Z.i,n:'หลังการ์ดซีซัน',big:1};
 if(t===20)return{card:{k:Z.star,r:'H',fr:'season',fx:'',v:''},n:'การ์ดซีซัน Holo',big:1};
 if(t===15)return{card:{k:'?',r:'R',fr:'',fx:'',v:'?'},n:'การ์ดร่างพิเศษ (สุ่ม)',big:1};
 if(t===10)return{tok:'elite',n:'ซอง Elite',big:1};
 if(t%5===0)return{tok:'adv',n:'ซอง Advanced'};
 if(t%3===0)return{tok:'base',n:'ซอง Base'};
 return{dust:100+t*10,n:'✨ '+(100+t*10)}}
function rwIcon(r){return r.card?'🃏':r.back?'🂠':r.tok?({base:'📦',adv:'🎖',elite:'🏅',grader:'👑',p50:'🎓',p48:'🎖',season:'🎄'}[r.tok]||'📦'):'✨'}
let passSel=null;
function rPass(B){const oT=B.querySelector('.sp-trk'),keep=oT?oT.scrollLeft:null;const sid=seasonId();if(S.pass.s!==sid)S.pass={s:sid,xp:0,cl:[],seen:0};const Z=seasonInfo(),tier=Math.min(maxT(),Math.floor(S.pass.xp/100));
 if(passSel==null){let f=0;for(let n=1;n<=tier;n++)if(!S.pass.cl.includes(n)){f=n;break}passSel=f||Math.min(maxT(),tier+1)}if(passSel>maxT())passSel=1;const t=passSel,r=passReward(t),ok=tier>=t,cl=S.pass.cl.includes(t);
 const P=POOL[Z.star];let prev='';
 if(r.card){const c={id:0,k:r.card.k==='?'||r.card.k==='*'?Z.star:r.card.k,r:r.card.r,v:r.card.v==='?'?'neon':r.card.v,fr:r.card.fr,fx:r.card.fx,w:.01,sd:49,g:0};prev=`<div class="sp-cd ${r.card.v==='?'||r.card.k==='*'?'mys':''}">${cardHTML(c,{big:1,anim:1})}</div>`}
 else if(r.back)prev=`<div class="sp-cd"><div class="tc-bk bk-${/^S/.test(r.back)?'season':r.back}"><i>${r.back==='beta'?'β':r.back==='xmas'?'🎄':Z.i}</i></div></div>`;
 else prev=`<div class="sp-ic">${rwIcon(r)}</div>`;
 const unclaimed=Array.from({length:tier},(_,k)=>k+1).filter(x=>!S.pass.cl.includes(x)).length;
 B.innerHTML=`<div class="sp" style="--sc:${Z.c};--sb:${Z.bg}">
  <div class="sp-hero ${Z.i?'':'s0'}"><i class="sp-bgi" style="background-image:url('${H(P.img)}')"></i>${Z.i?'':`<i class="sp-snow">${fxParts('snow')+fxParts('snow')}</i><i class="sp-tape">BETA BUILD 0.49 · BETA BUILD 0.49 · BETA BUILD 0.49 · BETA BUILD 0.49 · BETA BUILD 0.49 ·</i>`}
   <div class="sp-top"><div><small>${Z.i?'ซีซัน '+Z.i:'ซีซัน 0 · β ทดสอบระบบ'} · ฟรี ${maxT()} ระดับ</small><h3>${Z.i?'':'🎄 '}${Z.th}<span>${Z.en}${Z.i?'':' · v0.49-β'}</span></h3></div><b class="sp-t">⏳ ${fmtT(seasonEnd()-now())}</b></div>
   <div class="sp-mid">${prev}<div class="sp-inf"><small>ระดับ ${t}${r.big?' · ⭐ รางวัลใหญ่':''}</small><b>${r.n}</b>${r.card&&r.card.k===Z.star?`<small>${H(P.call)} · มีแค่ในซีซันนี้ หมดแล้วไม่กลับมา</small>`:r.card&&r.card.k==='*'?'<small>สุ่มเพื่อนรุ่น 49 · กรอบคริสต์มาส</small>':''}
    <button class="tg-b sp-cl" ${ok&&!cl?'':'disabled'}>${cl?'✓ รับแล้ว':ok?'รับรางวัล':'🔒 ถึงระดับ '+t+' ก่อน'}</button>
    ${unclaimed>1?`<button class="tg-b g sm sp-all">รับทั้งหมด (${unclaimed})</button>`:''}</div></div>
   <div class="sp-lv"><b>Lv ${tier}</b><u><i style="width:${tier>=maxT()?100:S.pass.xp%100}%"></i></u><small>${tier>=maxT()?'ครบแล้ว!':(S.pass.xp%100)+'/100 XP'}</small></div></div>
  <div class="sp-trk">${Array.from({length:maxT()},(_,k)=>{const n=k+1,q=passReward(n),o=tier>=n,c=S.pass.cl.includes(n);return `<button class="sp-ti ${q.big===2?'big huge':q.big?'big':''} ${o?'ok':''} ${c?'cl':''} ${n===t?'sel':''} ${n===tier+1?'nx':''}" data-t="${n}"><i>${rwIcon(q)}</i><b>${n}</b>${c?'<em>✓</em>':!o?'<em>🔒</em>':'<em class="go">!</em>'}</button>`}).join('')}</div>
  <small class="ps-x">XP: เปิดซอง 20 · ภารกิจ 60 · ส่งเกรด 30 · เข้าเล่นต่อเนื่อง 15 · เลือกการ์ด 10 · แบทเทิล 10 · เทรด 40</small></div>`;
 pixelate(B);
 const trk=B.querySelector('.sp-trk'),se=trk.querySelector('.sel');trk.style.scrollBehavior='auto';if(keep!=null)trk.scrollLeft=keep;else if(se)trk.scrollLeft=se.offsetLeft-trk.clientWidth/2+se.offsetWidth/2;requestAnimationFrame(()=>trk.style.scrollBehavior='');
 trk.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{passSel=+b.dataset.t;rPass(B)});
 const cc=B.querySelector('.sp-cd .tc');if(cc&&r.card&&r.card.k===Z.star)cc.onclick=()=>insp({id:0,k:Z.star,r:r.card.r,v:r.card.v||'',fr:r.card.fr,fx:r.card.fx,w:.01,sd:49,g:0});
 B.querySelector('.sp-cl').onclick=()=>{claimT(t);rPass(B)};
 const al=B.querySelector('.sp-all');if(al)al.onclick=()=>{for(let n=1;n<=tier;n++)if(!S.pass.cl.includes(n))claimT(n,1);toast('🏁 รับรางวัลทั้งหมดแล้ว');rPass(B)};
 if(tier>(S.pass.seen||0)){const was=S.pass.seen||0;S.pass.seen=tier;save();if(was||tier>1){const f=document.createElement('div');f.className='sp-up';f.innerHTML=`<b>LEVEL UP</b><span>ระดับ ${tier}</span>`;B.querySelector('.sp-hero').appendChild(f);setTimeout(()=>f.remove(),2200);snd('rare')}}}
function claimT(t,quiet){const Z=seasonInfo(),r=passReward(t);if(S.pass.cl.includes(t)||Math.floor(S.pass.xp/100)<t)return;S.pass.cl.push(t);
 if(r.dust)S.dust+=r.dust;if(r.tok)S.tok[r.tok]=(S.tok[r.tok]||0)+1;
 if(r.back){S.backs=S.backs||['std'];if(!S.backs.includes(r.back))S.backs.push(r.back)}
 if(r.card){build();let c;if(r.card.k==='?'){c=mkCard(pick(SETS.B49),'R','adv');c.v=pick(['neon','manga','corrupt','noir','pixel'])}else{const k=r.card.k==='*'?pick(SETS.B49):Z.star;c=mkCard(k,r.card.r,'elite');c.fr=r.card.fr;c.fx=r.card.fx;c.v=r.card.v||'';c.w=Math.min(c.w,.05);c.season=S.pass.s;if(t===100||t===50)c.e1=true}S.cards.push(c);if(!quiet)setTimeout(()=>insp(c),100);if(r.card.r==='A'||c.v==='golden')announce(c)}
 save();dust();if(!quiet)toast('🏁 ได้ '+r.n)}

/* ── online ── */
function meName(){try{const n=window.G49NET&&window.G49NET.me.get();return n&&!n.anon&&(n.name||null)||null}catch(e){return null}}
const nk=n=>String(n||'').replace(/[.#$\[\]\/]/g,'_').slice(0,60);
function callOf(name){build();const e=Object.values(POOL).find(p=>p.who===name&&p.set==='B49');return e?e.call:'ผู้เล่น'}
function announce(c){try{if(localStorage.getItem('dev')==='1')return;const N=window.G49NET;if(!N&&window.PCM_NET){PCM_NET();G49NET_READY.then(x=>{if(x.postChat)announce(c)});return}if(!N||!N.postChat)return;const P=POOL[c.k],me=meName();
 const m=`🃏 ${me?callOf(me):'มีคน'} เปิดได้ ${RAR[c.r].ic} ${P.call}${c.v==='golden'?' · 🏆 Golden':c.v?' · '+VARS[c.v][0]:''}${c.g===10?' · 💎 Gem Mint 10':''}${c.fr==='bday'?' · 🎂 Birthday':''}${c.mis?' · พิมพ์ผิด!':''} · ${cond(c.w)[1]} #${String(c.sd).padStart(3,'0')}`;
 setTimeout(()=>N.postChat({msg:m.slice(0,200),name:me?callOf(me):'',anon:!me}).catch(()=>{}),800)}catch(e){}}
const cardPub=c=>{const o={};['k','r','v','fr','fx','w','sd','e1','mis','g','slab','gb'].forEach(x=>{if(c[x]!==undefined&&c[x]!==''&&c[x]!==false)o[x]=c[x]});return o};
const cardIn=o=>Object.assign({v:'',fr:'',fx:'',mis:'',g:0,e1:false},o,{id:S.nid++,t:now()});
let netSub='inbox';
function rNet(B){const N=window.G49NET,kv=N&&N.kv,me=meName();
 if(!N&&window.PCM_NET){/* the line is opened when it is needed */PCM_NET();B.innerHTML=`<div class="tg-tile"><h5>🤝 ออนไลน์</h5><p>กำลังเชื่อมต่อ…</p></div>`;window.addEventListener('g49net',()=>{if(B.isConnected&&B.textContent.includes('กำลังเชื่อมต่อ'))rNet(B)},{once:true});return}
 if(!kv){B.innerHTML=`<div class="tg-tile"><h5>🤝 ออนไลน์</h5><p>ยังเชื่อมต่อออนไลน์ไม่ได้${N&&N.offline?' ('+H(N.error||'')+')':''} · ลองใหม่อีกครั้งเมื่อมีอินเทอร์เน็ต</p></div>`;return}
 if(!me){B.innerHTML=`<div class="tg-tile"><h5>🤝 ออนไลน์</h5><p>เลือกชื่อของคุณในแชทโลกก่อน (ปุ่ม 💬 มุมจอ) เพื่อรับของขวัญและเทรด</p></div>`;return}
 const subs=[['inbox','📬 กล่อง'],['gift','🎁 ของขวัญ'],['market','🛒 ตลาด'],['room','🔁 ห้องเทรด'],['battle','⚔️ ประลองซอง'],['show','🏆 โชว์เคส']];
 B.innerHTML=`<div class="tg-seg">${subs.map(([k,n])=>`<button data-n="${k}" class="${netSub===k?'on':''}">${n}</button>`).join('')}</div><div id="nB"></div><small class="tg-note">ข้อมูลการ์ดเก็บในเครื่องของคุณ · การเทรดอาศัยความซื่อสัตย์ของผู้เล่น</small>`;
 B.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{netSub=b.dataset.n;rNet(B)});
 const nb=B.querySelector('#nB');({inbox:nInbox,gift:nGift,market:nMarket,room:nRoom,battle:nBattle,show:nShow}[netSub])(nb,kv,me)}
let unsub=[];const clearSubs=()=>{unsub.forEach(f=>{try{f()}catch(e){}});unsub=[]};
function nInbox(B,kv,me){clearSubs();B.innerHTML='<p class="tg-h">📬 กล่องของขวัญ</p><div id="ibL">กำลังโหลด…</div>';
 unsub.push(kv.watch('inbox/'+nk(me),v=>{const L=Object.entries(v||{}).sort((a,b)=>(b[1].at||0)-(a[1].at||0));const el=B.querySelector('#ibL');if(!el)return;
  el.innerHTML=L.length?L.map(([id,g])=>`<div class="tg-tile ib"><b>${g.type==='pack'?'📦 ซอง '+(PACKS[g.pack]||PACKS.base).n:g.type==='dust'?'✨ ฝุ่น '+(+g.n||0):'🃏 การ์ด '+H((POOL[g.card&&g.card.k]||{}).call||'')}</b><small>จาก ${H(g.fromCall||'เพื่อน')}${g.note?' · “'+H(g.note)+'”':''}</small><button class="tg-b sm" data-g="${id}">รับ</button></div>`).join(''):'<p class="tg-note">ยังไม่มีของขวัญ</p>';
  el.querySelectorAll('[data-g]').forEach(b=>b.onclick=async()=>{const id=b.dataset.g,g=(v||{})[id];if(!g)return;b.disabled=true;try{await kv.remove('inbox/'+nk(me)+'/'+id);
   if(g.type==='pack'){const pk=PACKS[g.pack]?g.pack:'base';S.tok[pk]=(S.tok[pk]||0)+1;toast('📦 ได้ซองฟรี · ไปเปิดที่แท็บซอง')}else if(g.type==='dust'){S.dust+=Math.min(50,Math.max(0,+g.n||0));dust();toast('✨ ได้ฝุ่น')}else if(g.card&&POOL[g.card.k]){S.cards.push(cardIn(g.card));toast('🃏 ได้การ์ดใหม่')}save()}catch(e){toast('รับไม่สำเร็จ')}})}))}
function nGift(B,kv,me){clearSubs();const R0=(window.G49NET.roster||[]).map(r=>r[0]).filter(n=>n!==me);const can=S.gift.d!==dk();
 B.innerHTML=`<p class="tg-h">🎁 ส่งของขวัญ</p><div class="tg-tile"><label>ส่งให้<select id="gTo">${R0.map(n=>`<option value="${H(n)}">${H(callOf(n))}</option>`).join('')}</select></label>
 <label>ข้อความ (ไม่บังคับ)<input id="gNote" maxlength="60" placeholder="ขอให้ได้ Secret!"></label>
 <button class="tg-b" id="gPack" ${can?'':'disabled'}>${can?'📦 ส่งซอง Base ฟรี (วันละครั้ง · ทั้งคู่ได้ ✨ 50)':'ส่งแล้ววันนี้'}</button>
 <button class="tg-b g" id="gCard">🃏 ส่งการ์ดจากแฟ้ม</button></div>`;
 const to=()=>B.querySelector('#gTo').value,note=()=>B.querySelector('#gNote').value.replace(/https?:\/\/\S+/g,'').slice(0,60);
 B.querySelector('#gPack').onclick=async()=>{try{await kv.push('inbox/'+nk(to()),{type:'pack',pack:'base',fromCall:callOf(me),note:note()});await kv.push('inbox/'+nk(to()),{type:'dust',n:50,fromCall:callOf(me)}).catch(()=>{});S.gift.d=dk();S.dust+=50;prog('gift');addXP(20);save();dust();toast('🎁 ส่งแล้ว · ✨ +50');nGift(B,kv,me)}catch(e){toast('ส่งไม่สำเร็จ')}};
 B.querySelector('#gCard').onclick=()=>chooseCard('เลือกการ์ดที่จะส่ง',c=>!(c.lk>now()),async c=>{try{await kv.push('inbox/'+nk(to()),{type:'card',card:cardPub(c),fromCall:callOf(me),note:note()});S.cards=S.cards.filter(x=>x!==c);prog('gift');save();toast('🎁 ส่งการ์ดแล้ว')}catch(e){toast('ส่งไม่สำเร็จ')}})}
function chooseCard(t,ok,cb){const L=S.cards.filter(c=>!c.list).sort((a,b)=>val(b)-val(a));const m=modal(`<h3>${t}</h3><small>การ์ด Secret / Full Art / Golden ที่เพิ่งได้ ติดคูลดาวน์ 48 ชม.</small><div class="tg-cp">${L.map(c=>{const o=ok(c);return `<button class="cp ${o?'':'lk'}" data-i="${c.id}" ${o?'':'disabled'}>${cardHTML(c,{sm:1})}<small>${o?'✨'+val(c):'⏳ '+fmtT(c.lk-now())}</small></button>`}).join('')||'<p>ไม่มีการ์ด</p>'}</div>`,{wide:1});pixelate(m);
 m.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const c=S.cards.find(x=>x.id===+b.dataset.i);m.close();c&&cb(c)})}
function nMarket(B,kv,me){clearSubs();const N=window.G49NET;
 B.innerHTML=`<p class="tg-h">🛒 ตลาดฝุ่น <button class="tg-b sm" id="mkSell">+ วางขาย</button></p><div id="mkL">กำลังโหลด…</div>`;
 B.querySelector('#mkSell').onclick=()=>chooseCard('เลือกการ์ดที่จะวางขาย',c=>!(c.lk>now()),c=>{const p=prompt('ตั้งราคา (✨ ฝุ่น)',String(val(c)*2));const n=Math.round(+p);if(!n||n<1||n>999999)return;
  kv.push('market',{card:cardPub(c),price:n,sellerCall:callOf(me),seller:me}).then(id=>{c.list=id;S.cards=S.cards.filter(x=>x!==c);S.listed=S.listed||{};S.listed[id]=c;save();toast('🛒 วางขายแล้ว')}).catch(()=>toast('วางขายไม่สำเร็จ'))});
 unsub.push(kv.watch('pay/'+N.uid,v=>{Object.entries(v||{}).forEach(async([id,p])=>{try{await kv.remove('pay/'+N.uid+'/'+id);S.dust+=+p.n||0;if(S.listed)delete S.listed[p.lid];addXP(40);save();dust();toast('🛒 ขายได้ ✨ +'+p.n)}catch(e){}})}));
 unsub.push(kv.watch('market',v=>{const el=B.querySelector('#mkL');if(!el)return;const L=Object.entries(v||{}).filter(([,x])=>!x.buyer&&x.card&&POOL[x.card.k]).sort((a,b)=>(b[1].at||0)-(a[1].at||0)).slice(0,60);
  el.innerHTML=L.length?`<div class="tg-cp">${L.map(([id,x])=>{const c=cardIn(x.card);S.nid--;const mine=x.uid===N.uid;return `<div class="cp">${cardHTML(c,{sm:1})}<small>${H(x.sellerCall||'')} · ${cond(c.w)[1]}${c.g?' · G'+c.g:''}</small><button class="tg-b sm ${mine?'g':''}" data-b="${id}" ${!mine&&S.dust<x.price?'disabled':''}>${mine?'ยกเลิก':'✨ '+x.price}</button></div>`}).join('')}</div>`:'<p class="tg-note">ยังไม่มีของวางขาย</p>';pixelate(el);
  el.querySelectorAll('[data-b]').forEach(b=>b.onclick=async()=>{const id=b.dataset.b,x=(v||{})[id];if(!x)return;b.disabled=true;
   if(x.uid===N.uid){try{await kv.remove('market/'+id);const c=S.listed&&S.listed[id];if(c){delete c.list;S.cards.push(c);delete S.listed[id]}save();toast('ยกเลิกแล้ว')}catch(e){toast('ไม่สำเร็จ')}return}
   if(S.dust<x.price)return;try{const ok=await kv.tx('market/'+id,cur=>{if(!cur||cur.buyer)return;cur.buyer=N.uid;return cur});if(!ok){toast('มีคนซื้อไปแล้ว');return}
    S.dust-=x.price;S.cards.push(cardIn(x.card));await kv.set('pay/'+x.uid+'/'+id,{n:x.price,lid:id});await kv.remove('market/'+id).catch(()=>{});addXP(40);save();dust();toast('🛒 ซื้อสำเร็จ')}catch(e){toast('ซื้อไม่สำเร็จ')}})}))}
function nRoom(B,kv,me){clearSubs();B.innerHTML=`<p class="tg-h">🔁 ห้องเทรด <small>แลกการ์ด 1:1 กับเพื่อนด้วยโค้ดห้อง</small></p><div class="tg-tile"><button class="tg-b" id="rNew">สร้างห้อง</button><div class="tg-row"><input id="rCode" maxlength="5" placeholder="โค้ด 5 ตัว"><button class="tg-b g" id="rJoin">เข้าห้อง</button></div></div><div id="rB"></div>`;
 const go=code=>{const side=code.side,c0=code.c;let my=null,done=false;const path='rooms/'+c0;
  const draw=v=>{const el=B.querySelector('#rB');if(!el||done)return;v=v||{};const o=side==='a'?'b':'a',a=v[side]||{},b=v[o]||{};
   if(a.ok&&b.ok&&a.card&&b.card&&!done){done=true;const mine=S.cards.find(x=>x.id===a.cid);if(mine){S.cards=S.cards.filter(x=>x!==mine);S.cards.push(cardIn(b.card));addXP(40);save();toast('🔁 แลกสำเร็จ!')}setTimeout(()=>kv.remove(path).catch(()=>{}),3000);el.innerHTML='<div class="tg-tile"><b>✅ แลกเรียบร้อย</b></div>';return}
   el.innerHTML=`<div class="tg-tile"><b>ห้อง ${H(c0)}</b><small>ส่งโค้ดนี้ให้เพื่อน</small><div class="rm"><div><h5>คุณ</h5>${a.card?cardHTML(cardIn(a.card),{sm:1}):'<i>ยังไม่เลือก</i>'}<button class="tg-b sm" id="rPick">เลือกการ์ด</button></div><div><h5>${H(b.call||'รอเพื่อน…')}</h5>${b.card?cardHTML(cardIn(b.card),{sm:1}):'<i>—</i>'}${b.ok?'<small>✓ ยืนยันแล้ว</small>':''}</div></div>
    <button class="tg-b" id="rOk" ${a.card&&b.card&&!a.ok?'':'disabled'}>${a.ok?'รอเพื่อนยืนยัน…':'🔒 ยืนยันแลก'}</button></div>`;S.nid-=(a.card?1:0)+(b.card?1:0);pixelate(el);
   el.querySelector('#rPick').onclick=()=>chooseCard('เลือกการ์ดที่จะแลก',c=>!(c.lk>now()),c=>kv.set(path+'/'+side,{call:callOf(me),card:cardPub(c),cid:c.id,ok:false}));
   el.querySelector('#rOk').onclick=()=>kv.set(path+'/'+side+'/ok',true)};
  unsub.push(kv.watch(path,draw))};
 B.querySelector('#rNew').onclick=async()=>{const c=Math.random().toString(36).slice(2,7).toUpperCase();await kv.set('rooms/'+c+'/a',{call:callOf(me),ok:false});go({c,side:'a'})};
 B.querySelector('#rJoin').onclick=async()=>{const c=B.querySelector('#rCode').value.trim().toUpperCase();if(!c)return;const v=await kv.get('rooms/'+c);if(!v){toast('ไม่พบห้อง');return}await kv.set('rooms/'+c+'/b',{call:callOf(me),ok:false});go({c,side:'b'})}}
function nBattle(B,kv,me){clearSubs();B.innerHTML=`<p class="tg-h">⚔️ ประลองซอง <small>เปิดซองแบบเดียวกันพร้อมกัน แต้มสูงกว่าได้ ✨ 200</small></p><div class="tg-tile"><select id="bPk">${['base','adv','p50','p48'].map(k=>`<option value="${k}">${PACKS[k].n} · ✨${PACKS[k].c}</option>`).join('')}</select><button class="tg-b" id="bNew">สร้างห้อง</button><div class="tg-row"><input id="bCode" maxlength="5" placeholder="โค้ด"><button class="tg-b g" id="bJoin">เข้าห้อง</button></div></div><div id="bB"></div>`;
 const score=cs=>cs.reduce((a,c)=>a+val(c),0);
 const go=(c0,side)=>{const path='battles/'+c0;let opened=false;
  unsub.push(kv.watch(path,v=>{const el=B.querySelector('#bB');if(!el||!v)return;const o=side==='a'?'b':'a',a=v[side]||{},b=v[o]||{},pk=v.pk;
   if(a.s!=null&&b.s!=null){const win=a.s>b.s,tie=a.s===b.s;if(!v['paid'+side]){kv.set(path+'/paid'+side,true);if(win){S.dust+=200;save();dust()}}el.innerHTML=`<div class="tg-tile"><b>${tie?'เสมอ':win?'🏆 คุณชนะ! ✨ +200':'แพ้ไปนิดเดียว'}</b><small>คุณ ${a.s} แต้ม · ${H(b.call)} ${b.s} แต้ม</small></div>`;return}
   el.innerHTML=`<div class="tg-tile"><b>ห้อง ${H(c0)} · ${PACKS[pk].n}</b><small>${b.call?H(b.call)+' อยู่ในห้องแล้ว':'รอเพื่อน…'}</small><button class="tg-b" id="bGo" ${b.call&&!opened&&(S.dust>=PACKS[pk].c||S.tok[pk])?'':'disabled'}>${opened?'รอผลอีกฝั่ง…':'เปิดซอง!'}</button></div>`;
   const g=el.querySelector('#bGo');if(g)g.onclick=()=>{if(opened)return;opened=true;if(S.tok[pk]>0)S.tok[pk]--;else S.dust-=PACKS[pk].c;const cs=rollPack(pk);S.cards.push(...cs);S.stats.open++;prog('open2');save();dust();kv.set(path+'/'+side+'/s',score(cs));
    const m=modal(`<h3>ผลซองของคุณ · ${score(cs)} แต้ม</h3><div class="tg-cp">${cs.map(c=>cardHTML(c,{sm:1})).join('')}</div>`,{wide:1});pixelate(m)}}))};
 B.querySelector('#bNew').onclick=async()=>{const c=Math.random().toString(36).slice(2,7).toUpperCase();await kv.set('battles/'+c,{pk:B.querySelector('#bPk').value,a:{call:callOf(me)}});go(c,'a')};
 B.querySelector('#bJoin').onclick=async()=>{const c=B.querySelector('#bCode').value.trim().toUpperCase();const v=await kv.get('battles/'+c);if(!v){toast('ไม่พบห้อง');return}await kv.set('battles/'+c+'/b',{call:callOf(me)});go(c,'b')}}
function nShow(B,kv,me){clearSubs();const mine=S.show.map(id=>S.cards.find(c=>c.id===id)).filter(Boolean);
 B.innerHTML=`<p class="tg-h">🏆 โชว์เคสของคุณ <small>เลือกได้ 3 ใบ</small></p><div class="tg-cp">${[0,1,2].map(i=>mine[i]?`<button class="cp" data-x="${i}">${cardHTML(mine[i],{sm:1})}<small>แตะเพื่อเอาออก</small></button>`:`<button class="cp em" data-p="${i}">+ เพิ่ม</button>`).join('')}</div><p class="tg-h">โชว์เคสเพื่อน</p><div id="shL">กำลังโหลด…</div>`;pixelate(B);
 const pub=()=>kv.set('show/'+nk(me),{call:callOf(me),cards:S.show.map(id=>S.cards.find(c=>c.id===id)).filter(Boolean).map(cardPub),at:now()}).catch(()=>{});
 B.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>chooseCard('เลือกการ์ดโชว์',()=>true,c=>{if(!S.show.includes(c.id))S.show.push(c.id);S.show=S.show.slice(0,3);save();pub();nShow(B,kv,me)}));
 B.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{S.show.splice(+b.dataset.x,1);save();pub();nShow(B,kv,me)});
 unsub.push(kv.watch('show',v=>{const el=B.querySelector('#shL');if(!el)return;const L=Object.entries(v||{}).filter(([k])=>k!==nk(me)).sort((a,b)=>(b[1].at||0)-(a[1].at||0)).slice(0,20);
  el.innerHTML=L.length?L.map(([,x])=>`<div class="tg-tile"><b>${H(x.call||'')}</b><div class="tg-cp">${(x.cards||[]).filter(c=>POOL[c.k]).map(c=>{const cc=cardIn(c);S.nid--;return cardHTML(cc,{sm:1})}).join('')}</div></div>`).join(''):'<p class="tg-note">ยังไม่มีใครโชว์</p>';pixelate(el)}))}


/* ── first-time tutorial ── */
const TUT=[
 {t:'hub',ic:'🃏',h:'ยินดีต้อนรับสู่การ์ด 49',p:'สะสมการ์ดเพื่อนรุ่น 49 รุ่นพี่ 48 และน้อง 50 · ทุกใบสุ่มสภาพ ลาย และของพิเศษ ไม่มีใบไหนเหมือนกันเลย'},
 {t:'hub',ic:'✨',h:'ฝุ่นคือเงินของเกม',p:'ใช้ฝุ่นเปิดซองและส่งเกรด · ได้ฝุ่นจากเข้าเล่นทุกวัน ภารกิจ แบทเทิล และย่อยการ์ดซ้ำ · ไม่มีการเติมเงินจริง',sel:'.tg-d'},
 {t:'hub',ic:'🏠',h:'ฮับ · ของฟรีทุกวัน',p:'รับรางวัลเข้าเล่นต่อเนื่อง · ซองฟรีทุก 8 ชม. · ภารกิจ 3 อย่าง · เลือกการ์ด 1 ใน 3 · ร้านหมุนเวียน',nav:'hub'},
 {t:'pack',ic:'📦',h:'เปิดซอง',p:'ซองแพงกว่า = การ์ดหายากกว่า สภาพดีกว่า · ปัดหรือแตะเพื่อฉีก แล้วแตะการ์ดเพื่อพลิก · ใบที่เรืองแสงคือของดี',nav:'pack'},
 {t:'pack',ic:'🔍',h:'ดูการ์ดใกล้ ๆ',p:'แตะการ์ดเพื่อเปิดดู · ลากหรือเอียงมือถือเพื่อดูประกาย · แตะอีกครั้งเพื่อพลิกดูด้านหลัง (สภาพ · ลาย · ค่าพลัง)'},
 {t:'bind',ic:'📒',h:'แฟ้มสะสม',p:'ช่องว่างคือใบที่ยังไม่มี · แตะการ์ดเพื่อส่งเกรด (1–10) หรือย่อยเป็นฝุ่น · เกรด 10 ได้ป้าย 💎 Gem Mint',nav:'bind'},
 {t:'net',ic:'🤝',h:'เทรดกับเพื่อน',p:'ส่งของขวัญ · ตลาด · ห้องแลกการ์ด · ประลองซอง · โชว์เคส · ใช้ชื่อเดียวกับแชทโลก · การ์ดหายากที่เพิ่งได้ต้องรอ 48 ชม. ก่อนเทรด',nav:'net'},
 {t:'pack',ic:'🎁',h:'พร้อมแล้ว!',p:'รับซองต้อนรับ 2 ซอง · ไปเปิดซองแรกกันเลย',end:1,nav:'pack'}];
function tutorial(){let i=0;const ex=document.getElementById('tcTut');if(ex)ex.remove();const o=document.createElement('div');o.id='tcTut';document.body.appendChild(o);
 const draw=()=>{const T=TUT[i];if(tab!==T.t){tab=T.t;render()}
  document.querySelectorAll('.tut-hl').forEach(e=>e.classList.remove('tut-hl'));
  const hl=T.sel?ov.querySelector(T.sel):T.nav?ov.querySelector(`.tg-nav [data-t="${T.nav}"]`):null;hl&&hl.classList.add('tut-hl');
  o.innerHTML=`<div class="tu-c"><i>${T.ic}</i><h4>${T.h}</h4><p>${T.p}</p><div class="tu-dots">${TUT.map((_,k)=>`<b class="${k===i?'on':''}"></b>`).join('')}</div>
  <div class="tu-a">${i?'<button class="tg-b g" data-b="-1">ย้อน</button>':'<button class="tg-b g" data-b="skip">ข้าม</button>'}<button class="tg-b" data-b="1">${T.end?'รับซอง 🎁':'ถัดไป'}</button></div></div>`;
  o.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const v=b.dataset.b;if(v==='skip'||(v==='1'&&T.end)){finish();return}i=cl(i+(+v),0,TUT.length-1);draw()})};
 const finish=()=>{document.querySelectorAll('.tut-hl').forEach(e=>e.classList.remove('tut-hl'));o.remove();if(!S.seenHelp){S.seenHelp=1;S.tok.base=(S.tok.base||0)+1;save();toast('🎁 ได้ซอง Base เพิ่ม 1 ซอง')}tab='pack';render()};
 draw()}
/* ── help ── */
function help(){const rows=Object.entries(PACKS).map(([k,P])=>`<tr><td>${P.ic} ${P.n}</td>${['R','H','F','S','A'].map(r=>`<td>${P.hit[r]!=null?P.hit[r]+'%':'—'}</td>`).join('')}</tr>`).join('');
 modal(`<h3>❓ วิธีเล่น</h3><p>เปิดซองด้วย ✨ ฝุ่น · สะสมการ์ดให้ครบแฟ้ม · การ์ดแต่ละใบสุ่มสภาพ ลาย ร่าง กรอบ และเอฟเฟกต์ ไม่มีใบไหนเหมือนกัน · ส่งเกรดเพื่อเข้าเคส · การ์ดซ้ำย่อยเป็นฝุ่น</p>
 <p><b>ได้ฝุ่นจาก</b> เข้าเล่นต่อเนื่อง · ภารกิจ · แบทเทิล · ย่อยการ์ด · ขายในตลาด · ซีซันพาส</p>
 <h4>อัตราการออก (ช่องพิเศษใบสุดท้าย)</h4><div class="tg-tw"><table><tr><th>ซอง</th><th>◆</th><th>★</th><th>✦</th><th>♛</th><th>🌟</th></tr>${rows}</table></div>
 <small>ทุกใบ: ร่างพิเศษ 15% (🏆 Golden 0.1%) · กรอบพิเศษ 10% (🦊 Paper Fox 0.2%) · เอฟเฟกต์ 8% · พิมพ์ผิด 0.3% · ลาย #001/#049 0.1% · 1st Edition สัปดาห์แรก · ไม่ได้ ♛ ครบ 40 ซอง การันตีซองถัดไป</small>
 <small>การ์ดลับบางใบออกเฉพาะบางเวลา… 🕒 · 🎂</small><button class="tg-b g" id="tuAgain" style="margin-top:10px;width:100%">▶ ดูบทแนะนำอีกครั้ง</button>`);const b=document.getElementById('tuAgain');b.onclick=()=>{b.closest('.tg-mo').remove();tutorial()}}

/* ═══ menu integration ═══ */
window.TCG={passApi:{info:()=>seasonInfo(),idx:()=>seasonIdx(),max:()=>maxT(),end:()=>seasonEnd(),reward:t=>passReward(t),icon:r=>rwIcon(r),claim:t=>claimT(t,1),add:(n,src)=>{addXP(n,src);save()},state:()=>{const sid=seasonId();if(S.pass.s!==sid)S.pass={s:sid,xp:0,cl:[],seen:0};return {xp:S.pass.xp,cl:S.pass.cl.slice(),sid,dust:S.dust}},setXp:n=>{const sid=seasonId();if(S.pass.s!==sid)S.pass={s:sid,xp:0,cl:[],seen:0};S.pass.xp=Math.max(S.pass.xp,n);save()},tok:(k,n)=>{S.tok[k]=(S.tok[k]||0)+(n||1);save()},dust:n=>{S.dust+=n;save()}},dev:{dust:n=>{S.dust+=n;save();try{dust()}catch(e){}},pack:(k,n)=>{S.tok[k]=(S.tok[k]||0)+(n||1);save()},force:o=>{FORCE=o},forced:()=>FORCE,
 give:(k,o)=>{build();if(!POOL[k])return false;const P=POOL[k];const c=mkCard(k,(o&&o.r)||(P.sec?'S':P.form?'F':'H'),'elite');Object.assign(c,o||{});S.cards.push(c);save();return c},
 complete:set=>{build();(SETS[set]||[]).forEach(k=>{if(!S.cards.some(c=>c.k===k)){const P=POOL[k];S.cards.push(mkCard(k,P.sec?'S':P.form?'F':'R','base'))}});save()},
 passXp:n=>{const sid=seasonId();if(S.pass.s!==sid)S.pass={s:sid,xp:0,cl:[],seen:0};S.pass.xp=Math.max(0,n);save()},
 claimAll:()=>{const t=Math.min(maxT(),Math.floor(S.pass.xp/100));for(let n=1;n<=t;n++)claimT(n,1)},
 timers:()=>{S.free={t:now(),held:2};S.draft.d='';S.streak.last='';S.gift.d='';S.daily.d='';S.shop={d:'',b:[]};Object.keys(S.pity).forEach(k=>S.pity[k]=39);S.cards.forEach(c=>{if(c.lk)c.lk=0});save()},
 tut:()=>{S.seenHelp=0;save()},wipe:()=>{S=fresh();save()},pool:()=>(build(),POOL),sets:()=>(build(),SETS),state:()=>S,save:()=>save(),
 secret:w=>{build();const c=mkCard(w==='0313'?'H0':'H1','S','base');S.cards.push(c);save();return c}},home:()=>{try{build();freeTick();dailyRoll();const Z=seasonInfo(),tier=Math.min(maxT(),Math.floor((S.pass.s===seasonId()?S.pass.xp:0)/100)),cl=S.pass.s===seasonId()?S.pass.cl:[];
 const dot=S.free.held>0||S.streak.last!==dk()||S.draft.d!==dk()||S.daily.m.some(id=>{const m=MPOOL.find(x=>x[0]===id);return (S.daily.p[id]||0)>=m[2]&&!S.daily.cl[id]})||Array.from({length:tier},(_,k)=>k+1).some(n=>!cl.includes(n));
 return{dot,img:POOL[Z.star]&&POOL[Z.star].img,call:POOL[Z.star]&&POOL[Z.star].call,dust:S.dust,s0:!Z.i,name:Z.th,en:Z.en,col:Z.c,end:seasonEnd(),tier,max:maxT(),back:S.back,free:S.free.held,isNew:!S.seenHelp}}catch(e){return null}},pass:()=>{if(window.G49BP)G49BP.open();else open('hub')},open,shut,state:()=>S,pool:()=>(build(),POOL),sets:()=>SETS,roll:rollPack};
function mkMg(){const b=document.createElement('button');b.className='ar-btn mg-c mg-tcg';b.innerHTML='<span class="ic">🃏</span><span><b>การ์ด 49 <em>🆕</em></b><small>เปิดซอง · สะสม · เกรด · เทรด</small></span><i>›</i>';b.onclick=()=>open('hub');return b}
function hook(){try{const ab=document.getElementById('arBody');if(ab&&!ab.__tcg){ab.__tcg=1;const ck=()=>{const L=ab.querySelector('.mg-l');if(L&&!L.querySelector('.mg-tcg'))L.prepend(mkMg())};new MutationObserver(ck).observe(ab,{childList:true});ck()}}catch(e){}
 try{const bb=document.getElementById('battleBtn');if(bb&&!document.getElementById('tcgBtn')){const b=document.createElement('button');b.id='tcgBtn';b.className='gear battle-btn';b.textContent='🃏 การ์ด 49';b.onclick=()=>open('hub');bb.parentNode.insertBefore(b,bb)}}catch(e){}
 try{const st=document.getElementById('start');if(st&&!document.getElementById('startTcg')){const w=document.createElement('div');w.className='tcg-st';st.parentNode.insertBefore(w,st);w.appendChild(st);const b=document.createElement('button');b.id='startTcg';b.className='start b-go';b.textContent='🃏 การ์ด 49';b.onclick=e=>{e.stopPropagation();st.click();setTimeout(()=>open('hub'),350)};w.appendChild(b);const sync=()=>{b.classList.toggle('on',st.classList.contains('on'));if(st.classList.contains('on')&&!/ตัวละคร/.test(st.textContent))st.textContent='👤 ตัวละคร'};new MutationObserver(sync).observe(st,{attributes:true,attributeFilter:['class']});sync()}}catch(e){}}
hook();setTimeout(hook,1500);
try{const _be=window.brEnd;if(typeof _be==='function'&&!_be.__tcg){const w=function(x){const was=typeof BR!=='undefined'&&BR&&BR.over;const r=_be.apply(this,arguments);try{if(!was&&!(BR.sim||BR.replay))dispatchEvent(new Event('g49battleEnd'))}catch(e){}return r};w.__tcg=1;window.brEnd=w}}catch(e){}
setInterval(()=>{if(ov&&ov.classList.contains('on')&&tab==='hub'){freeTick()}},60000);

/* ═══ styles ═══ */
const st=document.createElement('style');st.textContent=`
#tcg{position:fixed;inset:0;z-index:2147480000;background:#0b0c14;color:#f1f5f9;display:none;flex-direction:column;font-family:inherit}#tcg.on{display:flex}body.tcg-open{overflow:hidden}
.tg-top{display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:1px solid #1f2335}.tg-top b{font-size:17px;flex:1}.tg-d{font-weight:700;color:#fde68a}
.tg-x{width:40px;height:40px;border-radius:12px;border:0;background:#1e2133;color:#fff;font-size:16px;cursor:pointer}
.tg-body{flex:1;overflow-y:auto;padding:12px 12px 90px;max-width:760px;width:100%;margin:0 auto}
.tg-nav{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:center;gap:2px;padding:6px 6px calc(6px + env(safe-area-inset-bottom));background:#0b0c14ee;border-top:1px solid #1f2335}
.tg-nav button{flex:1;max-width:120px;border:0;background:none;color:#94a3b8;font:inherit;font-size:12px;padding:6px 0;border-radius:10px;cursor:pointer;min-height:48px}.tg-nav button i{display:block;font-style:normal;font-size:20px}.tg-nav button.on{color:#fff;background:#1e2133}
.tg-h{font-weight:700;margin:6px 0 10px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}.tg-h small{font-weight:400;color:#94a3b8;font-size:12px}
.tg-tile{background:#151827;border:1px solid #23273a;border-radius:16px;padding:12px;margin-bottom:10px;display:flex;flex-direction:column;gap:6px}.tg-tile h5{margin:0;font-size:14px}.tg-tile small{color:#94a3b8}.tg-tile .big{font-size:26px}
.tg-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}.tg-row>.tg-tile{margin-bottom:0}@media(max-width:420px){.tg-row{grid-template-columns:1fr}}
.tg-row+.tg-tile,.tg-row+.tg-row{margin-top:10px}
.tg-b{border:0;border-radius:12px;padding:10px 14px;background:#6366f1;color:#fff;font:inherit;font-weight:700;cursor:pointer;min-height:44px}.tg-b:disabled{opacity:.4;cursor:default}.tg-b.g{background:#262a3f}.tg-b.sm{padding:6px 10px;min-height:34px;font-size:12px}
.tg-ev{background:linear-gradient(90deg,#4c1d95,#1e1b4b);border-radius:14px;padding:10px 12px;margin-bottom:10px;display:flex;flex-direction:column}.tg-ev small{opacity:.8}
.tg-ms{display:grid;grid-template-columns:1fr 70px auto;gap:8px;align-items:center;font-size:13px}.tg-ms u{height:6px;border-radius:3px;background:#262a3f;overflow:hidden}.tg-ms u i{display:block;height:100%;background:#22c55e}
.tg-cm{width:110px;margin:0 auto}.tg-shop{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.tg-si{display:flex;flex-direction:column;gap:6px}@media(max-width:420px){.tg-shop{grid-template-columns:repeat(2,1fr)}}
.tg-seg{display:flex;gap:6px;overflow-x:auto;margin-bottom:10px}.tg-seg button{flex:none;border:1px solid #2a2f47;background:#151827;color:#cbd5e1;border-radius:10px;padding:8px 12px;font:inherit;font-size:13px;cursor:pointer;min-height:40px}.tg-seg button.on{background:#312e81;color:#fff;border-color:#6366f1}
.tg-note{color:#64748b;font-size:12px;display:block;margin-top:8px}
.tg-packs{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.tg-pk{background:#151827;border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:8px;border:1px solid #23273a}
.pk-art{aspect-ratio:3/4;border-radius:12px;background:linear-gradient(160deg,var(--pc),#0b0c14);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:8px;position:relative;overflow:hidden}.pk-art i{font-style:normal;font-size:40px}.pk-art b{font-size:14px}.pk-art small{opacity:.8;font-size:11px}
.pk-art::after{content:'';position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,#fff4 48%,transparent 60%);background-size:250% 100%;animation:pkS 3s infinite}@keyframes pkS{to{background-position:-150% 0}}
.pk-pt,.pk-off{font-size:11px;color:#94a3b8;text-align:center}
/* card */
.tc{--mx:50%;--my:50%;--d:0;position:relative;aspect-ratio:63/88;width:100%;border-radius:8%/6%;container-type:inline-size}
.tc-in{position:absolute;inset:0;border-radius:inherit;overflow:hidden;background:linear-gradient(160deg,#283149,#11141f);border:4.5cqw solid #c7ccd6;display:flex;flex-direction:column;padding:3cqw;box-shadow:0 4px 14px #0008}
.tc-ph{position:relative;flex:1;border-radius:3cqw;overflow:hidden;background:#000}.tc-ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%}
.tc-bar{display:flex;justify-content:space-between;align-items:center;gap:4px;margin-top:3cqw;font-size:7.5cqw;line-height:1.1}.tc-bar b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:.02em}
.tc-no{font-size:5cqw;opacity:.6;margin-top:1cqw}
.tc-holo,.tc-wear,.tc-fx,.tc-vo{position:absolute;inset:0;pointer-events:none}
.r-H .tc-holo,.r-F .tc-holo,.r-A .tc-holo,.r-S .tc-holo{background:repeating-linear-gradient(115deg,#ff007355 0%,#fffb0055 7%,#00ff8455 14%,#00e1ff55 21%,#a200ff55 28%,#ff007355 35%);background-size:300% 300%;background-position:var(--mx) var(--my);mix-blend-mode:color-dodge;opacity:calc(.25 + var(--d)*.55)}
.r-R .tc-ph::after{content:'';position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,#fff5 50%,transparent 70%);background-size:250% 250%;background-position:var(--mx) var(--my);mix-blend-mode:overlay}
.r-F .tc-in{border-color:#e9d5ff}.r-F .tc-holo{background-image:radial-gradient(circle,#fff 0 1px,transparent 1.6px),repeating-linear-gradient(115deg,#ff0073 0%,#fffb00 7%,#00ff84 14%,#00e1ff 21%,#a200ff 28%,#ff0073 35%);background-size:16px 16px,300% 300%}
.r-A .tc-in{padding:0;border-color:#fbbf24}.r-A .tc-ph{position:absolute;inset:0;border-radius:0}.r-A .tc-bar,.r-A .tc-no{position:relative;z-index:2;margin:auto 3cqw 0;text-shadow:0 1px 3px #000}.r-A .tc-no{margin:0 3cqw 3cqw}
.r-S .tc-in{border-color:#a78bfa;background:linear-gradient(160deg,#2a1748,#0d0718)}.r-S .tc-holo{background:repeating-radial-gradient(circle at var(--mx) var(--my),#a855f766 0 8px,#22d3ee55 8px 16px,#f472b655 16px 24px)}
.tc-bar span{color:#fde68a}
.f-season .tc-in{border-color:#fff;background:linear-gradient(160deg,#1e293b,#020617);box-shadow:inset 0 0 0 1.2cqw #94a3b8,0 4px 14px #0008}.f-season .tc-in::before{content:'SEASON';position:absolute;left:0;right:0;top:0;z-index:3;text-align:center;font-size:4.5cqw;letter-spacing:.3em;background:linear-gradient(90deg,#6366f1,#ec4899,#f59e0b);color:#fff;padding:.5cqw 0}
/* variants */
.v-sketch .tc-ph img{filter:grayscale(1) contrast(1.8) brightness(1.25)}.v-sketch .tc-vo{background:repeating-linear-gradient(0deg,transparent 0 6px,#3b82f622 6px 7px),#f8f5ec;mix-blend-mode:multiply}
.v-polaroid .tc-ph{border:4cqw solid #f8f8f4;border-bottom-width:12cqw;border-radius:1cqw}.v-polaroid .tc-ph img{filter:sepia(.4) saturate(.8) contrast(.9) brightness(1.05)}
.v-pop .tc-ph img{filter:contrast(1.7) saturate(3) hue-rotate(-20deg)}.v-pop .tc-vo{background:radial-gradient(circle,#0006 1.2px,transparent 1.6px) 0 0/5px 5px;mix-blend-mode:multiply}
.v-noir .tc-ph img{filter:grayscale(1) contrast(1.5) brightness(.9)}.v-noir .tc-vo{background:radial-gradient(ellipse at 50% 40%,transparent 50%,#000c);box-shadow:inset 0 -3px 0 #dc2626}
.v-neon .tc-ph img{filter:grayscale(1) contrast(1.4)}.v-neon .tc-vo{background:linear-gradient(160deg,#ec4899,#06b6d4);mix-blend-mode:color}.v-neon .tc-ph::before{content:'';position:absolute;left:0;right:0;bottom:0;height:30%;z-index:2;background:linear-gradient(transparent 0 92%,#f0f 92%) 0 0/100% 8px,linear-gradient(90deg,transparent 0 92%,#0ff 92%) 0 0/12px 100%;opacity:.5}
.v-pixel .tc-ph img{image-rendering:pixelated}.v-pixel .tc-in{border-style:double}
.v-manga .tc-ph img{filter:grayscale(1) contrast(3.2) brightness(1.15)}.v-manga .tc-vo{background:radial-gradient(circle,#0005 1px,transparent 1.4px) 0 0/4px 4px;mix-blend-mode:multiply}
.v-corrupt .tc-ph img{filter:saturate(1.6) hue-rotate(160deg)}.v-corrupt .tc-g1,.v-corrupt .tc-g2{mix-blend-mode:screen;opacity:.6}.v-corrupt .tc-g1{filter:grayscale(1) sepia(1) saturate(9) hue-rotate(-40deg);transform:translateX(-2%)}.v-corrupt .tc-g2{filter:grayscale(1) sepia(1) saturate(9) hue-rotate(160deg);transform:translateX(2%)}.v-corrupt .tc-vo{background:repeating-linear-gradient(0deg,#0f05 0 1px,transparent 1px 3px)}
.v-golden .tc-ph img{filter:grayscale(1) sepia(1) saturate(4) hue-rotate(-8deg) brightness(1.05) contrast(1.35)}.v-golden .tc-in{border-color:#facc15;background:linear-gradient(160deg,#713f12,#1c1004)}.v-golden .tc-vo{background:linear-gradient(115deg,transparent 30%,#fff8 48%,transparent 62%);background-size:250% 250%;background-position:var(--mx) var(--my);mix-blend-mode:overlay}
/* frames */
.f-military .tc-in{border-color:#4d5a2c;background:#2b3320}.f-military .tc-bar b{font-family:monospace;text-transform:uppercase}
.f-medical .tc-in{border-color:#f8fafc;background:linear-gradient(#fff,#e2e8f0);color:#0f172a}.f-medical .tc-no{color:#334155}.f-medical .tc-bar::after{content:'';position:absolute;left:4%;right:4%;bottom:15%;height:6%;background:linear-gradient(90deg,transparent 0 30%,#ef4444 30% 32%,transparent 32% 40%,#ef4444 40% 41%,transparent 41%);opacity:.6}
.f-royal .tc-in{border-color:#d4a017;box-shadow:inset 0 0 0 1.5cqw #7c5b0a,0 4px 14px #0008}.f-royal .tc-in::before{content:'✦';position:absolute;top:1cqw;left:2cqw;color:#fde68a;font-size:8cqw;z-index:3}
.f-ward .tc-in{border-color:#bae6fd}.f-ward .tc-bar{background:#e0f2fe;color:#0c4a6e;border-radius:3cqw;padding:1cqw 3cqw}
.f-kardia .tc-in{border-color:#3b0764;background:linear-gradient(#1e0533,#050008)}.f-kardia .tc-in::after{content:'ᚱᚨᛞᛁᚨ ᚲ';position:absolute;bottom:.5cqw;right:2cqw;font-size:5cqw;color:#c084fc;opacity:calc(.3 + var(--d));text-shadow:0 0 6px #a855f7}
.f-hexe .tc-in{border-color:#0f172a;background:#020617;font-family:monospace}.f-hexe .tc-in::before{content:'● ● ●  he.exe';font-size:5cqw;color:#64748b;margin-bottom:1cqw}.f-hexe .tc-bar b::after{content:'_';animation:blink 1s steps(1) infinite}@keyframes blink{50%{opacity:0}}
.f-paper .tc-in{border-color:#efe6d3;background:#f3ece0 repeating-linear-gradient(45deg,transparent 0 9px,#7a5a3c10 9px 10px);color:#3b2a1c}
.f-bday .tc-in{border-color:#f472b6;background:linear-gradient(160deg,#831843,#1e1b4b)}.f-bday .tc-in::before{content:'🎂';position:absolute;top:1cqw;right:2cqw;font-size:9cqw;z-index:3}
/* wear — edges only */
.w-LP .tc-wear{box-shadow:inset 0 0 0 1cqw #ffffff22}.w-PL .tc-wear{box-shadow:inset 0 0 0 1.5cqw #ffffff44;background:linear-gradient(135deg,#fff3 0 4%,transparent 4% 96%,#fff3 96%)}
.w-WN .tc-wear{box-shadow:inset 0 0 0 2cqw #ffffff55;background:linear-gradient(135deg,#fff5 0 6%,transparent 6% 94%,#fff5 94%),repeating-linear-gradient(-35deg,transparent 0 30px,#fff2 30px 31px)}.w-WN .tc-in{filter:saturate(.8)}
.w-TR .tc-wear{box-shadow:inset 0 0 0 2.5cqw #fff6;background:radial-gradient(circle at 97% 2%,#a16207aa 0 5%,transparent 6%),linear-gradient(135deg,#fff7 0 8%,transparent 8% 92%,#fff7 92%)}.w-TR .tc-in{filter:saturate(.6) brightness(.9);clip-path:polygon(0 3%,4% 0,100% 0,100% 94%,96% 100%,0 100%)}
.w-TR .tc-wear::after{content:'';position:absolute;left:0;right:0;top:86%;height:2%;background:#fde68a66;transform:rotate(-3deg)}
/* misprint */
.m-off .tc-ph img{object-position:30% 0;transform:translate(6%,4%)}.m-color .tc-in{border-color:#22c55e!important}.m-back .tc-ph::after{content:'49';position:absolute;inset:0;display:grid;place-items:center;font-size:40cqw;font-weight:900;color:#6366f1;opacity:.25;mix-blend-mode:multiply}
/* slab / seed */
.slab::before{content:'';position:absolute;inset:-4%;border-radius:6%;border:2cqw solid #cbd5e199;background:linear-gradient(160deg,#ffffff18,#ffffff05);z-index:-1}
.tc-slab{position:absolute;left:0;right:0;top:0;z-index:4;text-align:center;font-style:normal;font-size:5.5cqw;background:#dc2626;color:#fff;padding:.8cqw 0;letter-spacing:.06em}.tc-seed{position:absolute;right:3cqw;top:5cqw;z-index:4;font-style:normal;font-size:6cqw;background:#000a;color:#fde68a;padding:0 2cqw;border-radius:2cqw}
/* fx */
.tc-fx{overflow:hidden;z-index:3}.tc-fx u{position:absolute;top:-10%;text-decoration:none;font-size:7cqw;animation:fxF linear infinite}@keyframes fxF{to{transform:translateY(130cqw) rotate(200deg)}}
.fx-fire .tc-fx u{top:auto;bottom:-5%;animation-name:fxU}@keyframes fxU{0%{transform:translateY(0) scale(.3);opacity:1}100%{transform:translateY(-90cqw) scale(1.6);opacity:0}}
.fx-hollow .tc-fx{background:radial-gradient(ellipse at 50% 50%,transparent 45%,#94a3b8aa);animation:hol 4s ease-in-out infinite alternate}@keyframes hol{to{opacity:.4}}
.fx-static .tc-fx{box-shadow:inset 0 0 6px #60a5fa,inset 0 0 14px #93c5fd;animation:stc .4s steps(2) infinite}@keyframes stc{50%{box-shadow:inset 0 0 2px #60a5fa}}
.fx-candle .tc-fx{background:radial-gradient(circle at 50% 100%,#f59e0b66,transparent 60%);animation:cnd 1.2s ease-in-out infinite alternate}@keyframes cnd{to{opacity:.6}}
/* backs */
.tc-bk{aspect-ratio:63/88;width:100%;border-radius:8%/6%;background:repeating-linear-gradient(45deg,#1e1b4b 0 8px,#312e81 8px 16px);border:4px solid #c7ccd6;display:grid;place-items:center;container-type:inline-size}.tc-bk i{font-style:normal;font-weight:900;font-size:26cqw;color:#a5b4fc;text-shadow:0 0 10px #6366f1}
.bk-kardia{background:radial-gradient(circle,#4c1d95,#050008)}.bk-hexe{background:repeating-linear-gradient(0deg,#020617 0 2px,#0f172a 2px 4px)}.bk-hexe i{color:#22c55e;font-family:monospace}.bk-lt{background:repeating-linear-gradient(90deg,#7f1d1d 0 2px,#1c0a0a 2px 12px)}.bk-season{background:linear-gradient(135deg,#f59e0b,#be123c,#4c1d95)}
.tc-back{position:absolute;inset:0;border-radius:8%/6%;background:linear-gradient(160deg,#1e293b,#0b1020);border:4px solid #c7ccd6;padding:7%;display:flex;flex-direction:column;gap:4px;font-size:12px;overflow:hidden}.tc-back h4{margin:0;font-size:16px}.tc-back small{opacity:.7}
.tb-st{display:grid;grid-template-columns:70px 1fr 28px;gap:5px;align-items:center}.tb-st u{height:5px;border-radius:3px;background:#ffffff18;overflow:hidden}.tb-st u i{display:block;height:100%;background:linear-gradient(90deg,#60a5fa,#f472b6)}.tb-st b{text-align:right}
.tb-fl{font-style:italic;opacity:.8;margin:8px 0}.tb-q{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;margin-top:auto}.tb-q span{opacity:.6}.tb-real{text-align:right;opacity:.4!important}
/* modal + inspector */
.tg-mo{position:fixed;inset:0;z-index:2147480500;background:#000c;display:grid;place-items:center;padding:12px}.tg-sh{position:relative;background:#11131f;border:1px solid #2a2f47;border-radius:18px;padding:16px;max-width:520px;width:100%;max-height:92vh;overflow:auto;color:#f1f5f9}.tg-mo.wide .tg-sh{max-width:760px}
.tg-mx{position:absolute;right:10px;top:10px;z-index:5}.tg-sh h3{margin:0 50px 8px 0}
.ins{display:flex;flex-direction:column;align-items:center;gap:10px;perspective:1100px}.ins-c{width:min(72vw,300px);aspect-ratio:63/88;touch-action:none;cursor:pointer;outline:none}.ins-in{position:relative;width:100%;height:100%;transform-style:preserve-3d}
.ins-f,.ins-b{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden}.ins-b{transform:rotateY(180deg)}.ins-f .tc{--mx:inherit;--my:inherit;--d:inherit}.ins-h{color:#94a3b8}
.tg-fan{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:12px 0}.tg-fd{width:110px;border:0;background:none;padding:0;cursor:pointer;color:inherit;font:inherit}.tg-fd.no{opacity:.45}.tg-fd.pk{outline:3px solid #22c55e;border-radius:10px}.tg-fd small{display:block;text-align:center;margin-top:4px}
.op{display:flex;flex-direction:column;align-items:center;gap:14px;min-height:60vh;justify-content:center}.op-pk{width:min(56vw,230px);aspect-ratio:3/4;border-radius:16px;background:linear-gradient(160deg,var(--pc),#0b0c14);display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;touch-action:none;animation:pkB 1.4s ease-in-out infinite;position:relative;overflow:hidden}.op-pk i{font-style:normal;font-size:60px}.op-pk::before{content:'';position:absolute;left:0;right:0;top:12%;border-top:2px dashed #fff8}
@keyframes pkB{50%{transform:scale(1.03) rotate(-1deg)}}.op-pk.torn{animation:tear .45s forwards}@keyframes tear{to{transform:translateY(-40px) scale(1.1);opacity:0;clip-path:polygon(0 15%,100% 10%,100% 100%,0 100%)}}
.op-fan{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,140px));gap:10px;justify-content:center;width:100%}.op-c{border:0;background:none;padding:0;position:relative;aspect-ratio:63/88;perspective:900px;cursor:pointer;animation:dealIn .4s backwards}@keyframes dealIn{from{transform:translateY(60px) scale(.6);opacity:0}}
.op-f,.op-b{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;transition:transform .55s cubic-bezier(.2,.9,.3,1.2)}.op-b{transform:rotateY(180deg)}.op-c.fl .op-f{transform:rotateY(-180deg)}.op-c.fl .op-b{transform:rotateY(0)}
.op-c.gH:not(.fl){filter:drop-shadow(0 0 8px #60a5fa)}.op-c.gF:not(.fl){filter:drop-shadow(0 0 10px #e879f9)}.op-c.gA:not(.fl){filter:drop-shadow(0 0 14px #fbbf24);animation:dealIn .4s backwards,shk .6s .5s infinite}.op-c.gS:not(.fl){filter:drop-shadow(0 0 18px #a855f7);animation:dealIn .4s backwards,shk .4s .5s infinite}@keyframes shk{50%{transform:rotate(1.5deg) scale(1.02)}}
.tg-bind{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:8px}.bs{position:relative;border:0;background:none;padding:0;cursor:pointer;color:inherit}.bs.no{aspect-ratio:63/88;border:2px dashed #2a2f47;border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#475569;font-size:11px}.bs.no i{font-style:normal;font-size:20px}.bs em{position:absolute;right:-4px;top:-4px;font-style:normal;font-size:11px;background:#6366f1;border-radius:8px;padding:1px 5px;z-index:5}
.tg-cp{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px}.cp{display:flex;flex-direction:column;gap:4px;border:0;background:none;padding:0;color:inherit;font:inherit;cursor:pointer;text-align:center}.cp small{font-size:11px;color:#94a3b8}.cp.lk{opacity:.4}.cp.em{aspect-ratio:63/88;border:2px dashed #334155;border-radius:10px;justify-content:center;align-items:center;color:#64748b}.cp-a{display:flex;gap:4px;flex-wrap:wrap;justify-content:center}
.gr-r{width:200px;margin:8px auto}.gr-s{text-align:center;font-size:22px;font-weight:800}.gr-s.gm{color:#fde68a;text-shadow:0 0 12px #f59e0b}
.ps-bar{position:relative;height:28px;border-radius:14px;background:#1e2133;overflow:hidden;margin-bottom:12px}.ps-bar i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#6366f1,#ec4899)}.ps-bar b{position:relative;display:block;text-align:center;line-height:28px;font-size:13px}
.ps-l{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.ps-t{display:grid;grid-template-columns:28px 1fr auto;gap:6px;align-items:center;background:#151827;border:1px solid #23273a;border-radius:12px;padding:8px;font-size:12px;opacity:.55}.ps-t.ok{opacity:1;border-color:#6366f1}.ps-t.cl{opacity:.5}.ps-x{display:block;margin-top:10px;color:#64748b}
.tg-tile label{display:flex;flex-direction:column;gap:4px;font-size:13px}.tg-tile select,.tg-tile input,.tg-row input{background:#0b0c14;border:1px solid #2a2f47;color:#fff;border-radius:10px;padding:10px;font:inherit;min-height:44px}
.rm{display:grid;grid-template-columns:1fr 1fr;gap:10px}.rm>div{display:flex;flex-direction:column;gap:6px;align-items:center}.rm .tc{width:110px}
.tg-tw{overflow-x:auto}.tg-tw table{border-collapse:collapse;font-size:12px;width:100%}.tg-tw td,.tg-tw th{border-bottom:1px solid #23273a;padding:5px;text-align:center}.tg-tw td:first-child{text-align:left}
#tcToast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:2147481000;display:flex;flex-direction:column;gap:6px;align-items:center;pointer-events:none}#tcToast div{background:#1e1b4b;border:1px solid #6366f1;color:#fff;padding:8px 14px;border-radius:12px;font-size:13px;animation:dealIn .3s}
.tcg-st{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.tcg-st .start{margin:0}#startTcg{background:linear-gradient(90deg,#6366f1,#a855f7);color:#fff;border-color:#a855f7}
#tcTut{position:fixed;left:0;right:0;bottom:84px;z-index:2147480800;display:flex;justify-content:center;padding:0 12px;pointer-events:none}
.tu-c{pointer-events:auto;max-width:420px;width:100%;background:#1e1b4b;border:1px solid #818cf8;border-radius:18px;padding:16px;box-shadow:0 10px 40px #000a;animation:dealIn .3s}
.tu-c>i{font-style:normal;font-size:30px}.tu-c h4{margin:4px 0 6px;font-size:17px;color:#fff!important;background:none!important;-webkit-text-fill-color:#fff}.tu-c p{margin:0;font-size:14px;line-height:1.55;color:#e0e7ff}
.tu-dots{display:flex;gap:5px;justify-content:center;margin:12px 0}.tu-dots b{width:6px;height:6px;border-radius:3px;background:#4c4f80}.tu-dots b.on{width:18px;background:#a5b4fc}
.tu-a{display:flex;gap:8px}.tu-a .tg-b{flex:1}
.tut-hl{position:relative;z-index:2;box-shadow:0 0 0 3px #fbbf24,0 0 18px #fbbf24!important;border-radius:10px;animation:tuP 1.2s ease-in-out infinite}@keyframes tuP{50%{box-shadow:0 0 0 5px #fbbf2488,0 0 26px #fbbf24}}
.sp{display:flex;flex-direction:column;gap:10px}
.sp-hero{position:relative;border-radius:20px;overflow:hidden;background:var(--sb);padding:14px;min-height:430px;display:flex;flex-direction:column;border:1px solid color-mix(in srgb,var(--sc) 50%,transparent)}
.sp-bgi{position:absolute;inset:-20px;background-size:cover;background-position:50% 25%;filter:blur(18px) saturate(1.3) brightness(.45);transform:scale(1.1)}.sp-hero::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,var(--sb) 98%),radial-gradient(circle at 30% 50%,color-mix(in srgb,var(--sc) 35%,transparent),transparent 60%)}
.sp-hero>*:not(.sp-bgi){position:relative;z-index:2}
.sp-top{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}.sp-top small{color:#cbd5e1;font-size:12px}.sp-top h3{margin:2px 0 0;font-size:30px;line-height:1;color:#fff}.sp-top h3 span{display:block;font-size:13px;letter-spacing:.25em;color:var(--sc);margin-top:4px}.sp-t{font-size:12px;background:#0008;padding:6px 10px;border-radius:10px;white-space:nowrap}
.sp-mid{flex:1;display:flex;align-items:center;gap:16px;margin:14px 0}.sp-cd{width:44%;max-width:190px;flex:none;perspective:800px;animation:spF 4s ease-in-out infinite}@keyframes spF{50%{transform:translateY(-6px) rotateY(8deg)}}.sp-cd .tc{cursor:pointer;--d:.7;--mx:70%;--my:30%}.sp-cd.mys .tc-ph img{filter:brightness(0) !important}.sp-cd.mys .tc-bar b{visibility:hidden}.sp-cd.mys::after{content:'?';position:absolute}
.sp-ic{width:44%;max-width:190px;aspect-ratio:63/88;display:grid;place-items:center;font-size:64px;border-radius:14px;background:#ffffff10;border:1px solid #ffffff22;flex:none}
.sp-inf{display:flex;flex-direction:column;gap:6px;min-width:0;flex:1}.sp-inf small{color:#cbd5e1;font-size:12px}.sp-inf b{font-size:20px;color:#fff;overflow-wrap:anywhere}.sp-cl{background:var(--sc)}
.sp-lv{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center}.sp-lv b{font-size:18px}.sp-lv u{height:10px;border-radius:5px;background:#ffffff1a;overflow:hidden}.sp-lv u i{display:block;height:100%;background:var(--sc);box-shadow:0 0 10px var(--sc)}.sp-lv small{font-size:12px;color:#cbd5e1}
.sp-trk{display:flex;gap:6px;overflow-x:auto;padding:6px 2px 10px;scroll-behavior:smooth;scrollbar-width:thin}
.sp-ti{flex:none;width:58px;height:76px;border-radius:12px;border:1px solid #2a2f47;background:#151827;color:#94a3b8;font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;position:relative}.sp-ti i{font-style:normal;font-size:22px;filter:grayscale(.7)}.sp-ti b{font-size:12px}
.sp-ti.big{width:72px;border-color:color-mix(in srgb,var(--sc) 50%,#2a2f47)}.sp-ti.ok{color:#fff;background:#1e2133}.sp-ti.ok i{filter:none}.sp-ti.cl{opacity:.55}.sp-ti.sel{outline:2px solid var(--sc);box-shadow:0 0 14px var(--sc)}.sp-ti.nx{border-style:dashed;border-color:var(--sc)}
.sp-ti em{position:absolute;top:3px;right:5px;font-style:normal;font-size:10px}.sp-ti em.go{background:#ef4444;color:#fff;border-radius:8px;padding:0 5px;font-weight:700}
.sp-up{position:absolute;inset:0;z-index:5!important;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle,color-mix(in srgb,var(--sc) 55%,transparent),transparent 70%);animation:spU 2.2s forwards;pointer-events:none}.sp-up b{font-size:40px;letter-spacing:.15em;color:#fff;text-shadow:0 0 20px var(--sc)}@keyframes spU{0%{opacity:0;transform:scale(.6)}15%{opacity:1;transform:scale(1.05)}80%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.sp-cd{animation:none}}
.sp-hero.s0{background:linear-gradient(160deg,#3b0a0a,#06140c 60%);border-color:#22c55e66}.sp-hero.s0 h3 span{color:#4ade80;font-family:monospace}.sp-hero.s0 .sp-lv u i{background:repeating-linear-gradient(45deg,#ef4444 0 10px,#fff 10px 20px);box-shadow:0 0 10px #ef4444}.sp-hero.s0 .sp-cl{background:#16a34a}
.sp-hero.s0::after{background:linear-gradient(180deg,transparent 40%,#06140c 98%),radial-gradient(circle at 20% 30%,#dc262666,transparent 55%),radial-gradient(circle at 85% 70%,#16a34a55,transparent 55%)}.sp-hero.s0 .sp-bgi{filter:blur(18px) saturate(.6) brightness(.35)}
.sp-snow{position:absolute!important;inset:0;z-index:3!important;pointer-events:none;overflow:hidden;container-type:inline-size}.sp-snow u{position:absolute;top:-10%;text-decoration:none;color:#fff;opacity:.7;font-size:4cqw;animation:fxF linear infinite}
.sp-tape{position:absolute!important;left:-10%;right:-10%;bottom:58px;z-index:1!important;transform:rotate(-4deg);background:repeating-linear-gradient(45deg,#facc15 0 14px,#111 14px 28px);color:transparent;height:20px;opacity:.18;font-style:normal;white-space:nowrap;overflow:hidden;pointer-events:none}
.s0 ~ .sp-trk .sp-ti.big,.sp-hero.s0+.sp-trk .sp-ti.big{border-color:#22c55e88}.sp-ti.huge{width:86px;border-color:#facc15!important;background:linear-gradient(160deg,#422006,#151827)}
.f-xmas .tc-in{border-color:#dc2626;border-image:repeating-linear-gradient(45deg,#dc2626 0 8px,#fff 8px 16px) 10;background:linear-gradient(160deg,#14532d,#052e16)}.f-xmas .tc-in::before{content:'🎄';position:absolute;top:1cqw;right:2cqw;font-size:8cqw;z-index:3}
.f-beta .tc-in{border-color:#22c55e;background:#020a05;font-family:monospace}.f-beta .tc-in::before{content:'β BETA TESTER · S0';position:absolute;left:0;right:0;top:0;z-index:3;text-align:center;font-size:4.5cqw;letter-spacing:.15em;background:repeating-linear-gradient(45deg,#facc15 0 6px,#111 6px 12px);color:#fff;text-shadow:0 0 3px #000,0 0 3px #000;padding:.6cqw 0}.f-beta .tc-bar b{color:#4ade80}
.bk-xmas{background:repeating-linear-gradient(45deg,#b91c1c 0 10px,#f8fafc 10px 20px);border-color:#16a34a}.bk-xmas i{text-shadow:none}.bk-beta{background:repeating-linear-gradient(0deg,#020a05 0 3px,#052e16 3px 6px);border-color:#22c55e}.bk-beta i{color:#4ade80;font-family:monospace}
.apk{--ch:0;position:relative;display:flex;flex-direction:column;align-items:center;gap:14px;padding:30px 0;touch-action:none;user-select:none;-webkit-user-select:none;cursor:pointer}
.apk-box{position:relative;width:min(56vw,220px);aspect-ratio:3/4;border-radius:22px;background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--gc) 40%,var(--pc)),#0b0c14 80%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;border:2px solid var(--gc);box-shadow:0 0 calc(10px + var(--ch)*50px) var(--gc),inset 0 0 calc(var(--ch)*40px) var(--gc);transform:translate(calc((var(--ch)*6px)*var(--sx,0)),0) scale(calc(1 + var(--ch)*.06));transition:border-color .2s,box-shadow .2s;animation:apS calc(.6s - var(--ch)*.5s) infinite;overflow:hidden;z-index:2}
@keyframes apS{25%{--sx:1;transform:rotate(calc(var(--ch)*3deg)) scale(calc(1 + var(--ch)*.06))}75%{transform:rotate(calc(var(--ch)*-3deg)) scale(calc(1 + var(--ch)*.06))}}
.apk-ic{font-style:normal;font-size:60px;filter:drop-shadow(0 0 10px var(--gc))}.apk-box b{font-size:14px}
.apk-crk{position:absolute;inset:0;opacity:var(--ch);background:linear-gradient(72deg,transparent 47%,var(--gc) 49%,#fff 50%,var(--gc) 51%,transparent 53%),linear-gradient(-30deg,transparent 46%,var(--gc) 49%,#fff 50%,var(--gc) 51%,transparent 54%),linear-gradient(15deg,transparent 60%,var(--gc) 62%,#fff 62.5%,transparent 64%);mix-blend-mode:screen}
.apk-ray{position:absolute;left:50%;top:42%;width:600px;height:600px;margin:-300px 0 0 -300px;border-radius:50%;background:repeating-conic-gradient(from 0deg,color-mix(in srgb,var(--gc) 50%,transparent) 0 6deg,transparent 6deg 18deg);opacity:calc(var(--ch)*.7);animation:apR 6s linear infinite;mask:radial-gradient(circle,#000 20%,transparent 65%);-webkit-mask:radial-gradient(circle,#000 20%,transparent 65%);pointer-events:none;z-index:1}@keyframes apR{to{transform:rotate(360deg)}}
.apk-bar{width:min(56vw,220px);height:8px;border-radius:4px;background:#ffffff1a;overflow:hidden}.apk-bar i{display:block;height:100%;width:0;background:var(--gc);box-shadow:0 0 10px var(--gc)}.apk-h{color:#94a3b8}
.apk.bump .apk-box{animation:apB .25s}@keyframes apB{50%{transform:scale(1.12)}}
.apk-tag{position:absolute;top:44%;font-size:28px;letter-spacing:.1em;color:#fff;text-shadow:0 0 20px var(--gc),0 0 40px var(--gc);opacity:0;z-index:4}
.apk.pop .apk-box{animation:apP .5s forwards}@keyframes apP{0%{transform:scale(1.1)}40%{transform:scale(1.35);filter:brightness(3)}100%{transform:scale(2.2);opacity:0;filter:brightness(5) blur(6px)}}
.apk.pop::after{content:'';position:fixed;inset:0;background:var(--gc);animation:apF .9s forwards;pointer-events:none;z-index:3}@keyframes apF{0%{opacity:0}15%{opacity:.9}100%{opacity:0}}
.apk.pop .apk-ray{opacity:1;animation:apR 1.2s linear infinite,apG 1.2s forwards}@keyframes apG{to{transform:scale(2.2) rotate(180deg)}}
.apk.pop .apk-bar,.apk.pop .apk-h{opacity:0}.apk.pop.b4 .apk-tag,.apk.pop.b5 .apk-tag,.apk.pop.b3 .apk-tag,.apk.pop.b2 .apk-tag,.apk.pop.b1 .apk-tag{animation:apT 1.6s .3s forwards}@keyframes apT{0%{opacity:0;transform:scale(.5)}30%{opacity:1;transform:scale(1.15)}80%{opacity:1}100%{opacity:0;transform:scale(1)}}
.apk.pop.b5::after{background:radial-gradient(circle,#fff,#a855f7 40%,#22d3ee 70%,#f472b6)}
@media (prefers-reduced-motion:reduce){.apk-box,.apk-ray{animation:none!important}}
.mg-tcg{background:linear-gradient(90deg,#312e81,#4c1d95)!important}
@media (prefers-reduced-motion:reduce){.tc-fx u,.op-pk,.pk-art::after,.op-c{animation:none!important}}`;
document.head.appendChild(st);
})();
