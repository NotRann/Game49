/* ===== 🧩 วอร์ดวน 49 · roguelike match-3 (v1: floor 1) ===== */
(function(){
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const W8=ms=>new Promise(r=>setTimeout(r,ms));
const N=6;
/* colours: 0 red(Muscle/Military) 1 blue(Academic) 2 green(Social) 3 yellow(Workskill) 4 heart */
const COL=['#D85A30','#378ADD','#1D9E75','#EF9F27','#D4537E'],CN=['🔴 แดง','🔵 น้ำเงิน','🟢 เขียว','🟡 เหลือง','💗 หัวใจ'];
const SP={bomb:['💣','ระเบิด','จับคู่แล้วระเบิด 3×3 รอบตัว'],chain:['⚡','สายฟ้า','จับคู่แล้วฟาดศัตรูทุกตัว 6'],med:['🩹','ชุดปฐมพยาบาล','จับคู่แล้วฟื้น 12'],burn:['🔥','ไฟ','จับคู่แล้วเป้าหมายติดไฟ 3 (โดน 3/เทิร์นศัตรู)'],ice:['🧊','น้ำแข็ง','จับคู่แล้วเป้าหมายแข็ง ข้าม 1 แอ็กชัน'],coin:['🪙','เหรียญ','จับคู่แล้ว +3 เหรียญ']};
const RELICS={
 coffee:['☕','กาแฟดำ','+1 swap ในเทิร์นแรกของทุกไฟต์'],
 pager:['📟','เพจเจอร์','ทุกครั้งที่โดนดาเมจ เม็ดสุ่ม 1 เม็ดบนกระดานกลายเป็นเม็ดพิเศษ'],
 steth:['🩺','หูฟังทอง','หัวใจฟื้น ×2 แต่ Max HP −10'],
 sheet:['📒','ชีทรุ่นพี่','เห็นเม็ด 3 เม็ดถัดไปที่จะตกลงมา'],
 mama:['🍜','มาม่าเวรดึก','ฟื้น 6 หลังจบทุกไฟต์'],
 glove:['🧤','ถุงมือ 2 ชั้น','เริ่มทุกไฟต์ด้วยเกราะ 8'],
 para:['💊','พาราฉุกเฉิน','ไฟต์ละครั้ง HP ต่ำกว่า 30% ฟื้น 15'],
 ruler:['📏','ไม้บรรทัด','จับ 4 ได้โบนัสเท่าจับ 5 (×2)'],
 bag:['🎒','กระเป๋าเวร','+1 swap ทุกเทิร์น แต่ศัตรูแรงขึ้น 20%'],
 piggy:['🐷','กระปุกออมสิน','ได้เหรียญเพิ่ม 25%']};
/* hero rules */
const RULES={
 row4:['🌊','จับเม็ดสีตัวเอง 4+ ล้างทั้งแถวด้วย'],
 third:['🌑','ทุก 3 เทิร์น การจับครั้งแรกดาเมจ ×2'],
 heartdmg:['💞','หัวใจทำดาเมจด้วย 3 ต่อเม็ด'],
 armor:['🛡️','จับเม็ดสีตัวเองได้เกราะ 2 ต่อเม็ด'],
 combo:['🔗','คอมโบต่อเนื่อง +35% (ปกติ +20%)'],
 opener:['⏩','+1 swap ในเทิร์นแรกของทุกไฟต์'],
 bounty:['💰','ฆ่าศัตรูได้ +4 เหรียญ'],
 leech:['🩸','ฟื้น 10% ของดาเมจที่ทำ'],
 ember:['🔥','จับเม็ดสีตัวเองทำให้เป้าหมายติดไฟ 1'],
 five:['✋','จับ 5 เม็ดขึ้นไป เป้าหมายแข็ง 1 แอ็กชัน']};
const RULE_FIX={'ภารุจ ตั้งเทียนทอง':'row4','พชร เพชรโชติ':'third','ปาลิน X ภูมิพัฒน์':'heartdmg','อัศวินทมิฬ พชร':'leech','โฟร์แมน ขจรศักดิ์':'armor','ศตายุ ไพรจรุงสิทธิ์':'bounty'};
const hash=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h};
const heroCol=p=>{const s=p.s||[3,3,3,3,3],m=[1,0,0,2,3];let b=0;for(let i=1;i<5;i++)if(s[i]>s[b])b=i;return m[b]};
const heroRule=p=>RULE_FIX[p.name]||Object.keys(RULES)[hash(p.name)%Object.keys(RULES).length];
const nmS=p=>String(p.name).split(' ')[0];
/* enemies */
const EN={
 report:{ic:'📄',n:'ใบรายงานหาย',hp:61,it:[['atk',8],['def',6],['atk',11]]},
 night:{ic:'⏰',n:'เวรดึก',hp:72,it:[['atk',13],['drain',1],['atk',10]]},
 iv:{ic:'💉',n:'IV ไม่ติด',hp:54,it:[['multi',[6,2]],['atk',8]]},
 pager:{ic:'📟',n:'เพจตอนตีสาม',hp:65,it:[['lock',1],['atk',10],['atk',7]]},
 bug:{ic:'🦠',n:'เชื้อดื้อยา',hp:79,it:[['def',8],['atk',11],['buff',2]]},
 coffee:{ic:'🥤',n:'กาแฟหมดเครื่อง',hp:50,it:[['atk',7],['heal',8],['atk',8]]},
 chart:{ic:'🗂️',n:'Chart ค้างกองโต',hp:142,elite:1,it:[['atk',17],['def',10],['lock',2],['atk',20]]},
 round:{ic:'📋',n:'Pre-round ตีห้า',hp:128,elite:1,it:[['multi',[7,3]],['drain',1],['atk',18]]},
 order:{ic:'🧾',n:'Order ค้าง',hp:70,it:[['atk',12],['def',10],['atk',14]]},
 admit:{ic:'🚑',n:'Admit ใหม่ตีสอง',hp:62,it:[['multi',[7,3]],['atk',10]]},
 sleepy:{ic:'😵',n:'ง่วงหนักมาก',hp:66,it:[['drain',1],['atk',13],['atk',11]]},
 blood:{ic:'🩸',n:'เจาะเลือดไม่ติด',hp:58,it:[['lock',2],['atk',13]]},
 line:{ic:'📱',n:'ไลน์กรุ๊ปวอร์ด 99+',hp:74,it:[['buff',1],['multi',[5,3]],['def',8]]},
 headnurse:{ic:'👩‍⚕️',n:'หัวหน้าเวรสายโหด',hp:150,elite:1,it:[['def',14],['atk',22],['lock',2],['atk',18]]},
 handover:{ic:'🗒️',n:'ส่งเวรยาวเหยียด',hp:140,elite:1,it:[['drain',1],['multi',[8,3]],['atk',20]]},
 boss2:{ic:'⏰',n:'เวรดึก 36 ชม.',hp:470,boss:1,it:[['drain',1],['atk',20],['multi',[9,3]],['drain',1],['atk',30]]},
 mcq:{ic:'📝',n:'MCQ 200 ข้อ',hp:80,it:[['atk',15],['multi',[6,3]],['def',10]]},
 osce:{ic:'🫀',n:'Station OSCE',hp:72,it:[['lock',2],['atk',16]]},
 sp:{ic:'🧑‍🎓',n:'ผู้ป่วยจำลองซักไม่ได้',hp:78,it:[['steal',1],['atk',14],['heal',10]]},
 sheetlate:{ic:'📚',n:'ชีทไม่ทัน',hp:84,it:[['buff',1],['atk',15],['def',12]]},
 timer:{ic:'⌛',n:'เวลาหมด',hp:64,it:[['drain',1],['atk',17]]},
 viva:{ic:'🗣️',n:'กรรมการสอบปากเปล่า',hp:175,elite:1,it:[['lock',3],['atk',24],['steal',1],['atk',20]]},
 harrison:{ic:'📖',n:'Harrison เล่มหนา',hp:200,elite:1,it:[['def',16],['atk',26],['buff',1]]},
 boss3:{ic:'🏥',n:'วันสอบ Long case',hp:560,boss:1,it:[['atk',22],['lock',2],['def',16],['atk',28]],it2:[['steal',1],['atk',26],['multi',[10,3]],['drain',1],['atk',36]]},
 boss:{ic:'👨‍🏫',n:'อาจารย์ถามจุก',hp:380,boss:1,it:[['atk',17],['lock',3],['def',14],['atk',30]]}};
const FL={1:{n:'วอร์ดแตก',f:[['report'],['iv','coffee'],['night'],['pager','report'],['bug'],['coffee','iv','report'],['night','pager'],['bug','coffee']],e:['chart','round'],b:'boss'},
 2:{n:'เวรดึก',f:[['order'],['admit','coffee'],['sleepy','report'],['blood','iv'],['line'],['order','blood'],['admit','sleepy'],['line','pager']],e:['headnurse','handover'],b:'boss2'},
 3:{n:'วันสอบ',f:[['mcq'],['osce','timer'],['sp'],['sheetlate','osce'],['mcq','timer'],['sp','sheetlate'],['osce','osce','timer']],e:['viva','harrison'],b:'boss3'}};
const FIGHTS=[['report'],['iv','coffee'],['night'],['pager','report'],['bug'],['coffee','iv','report'],['night','pager'],['bug','coffee']];
/* events */
const EVENTS=[
 {t:'🍱 ญาติผู้ป่วยยื่นขนมให้',d:'"หมอเหนื่อยไหมลูก กินอะไรหน่อย"',o:[['กินเลย (+12 HP)',R=>{heal(R,12)}],['แบ่งให้ทีม (+1 swap เทิร์นแรกไฟต์หน้า)',R=>{R.nextBonus=(R.nextBonus||0)+1}]]},
 {t:'📚 เจอชีทรุ่นพี่ในห้องพัก',d:'มีเนื้อหาแน่นมาก แต่ต้องอดนอนอ่าน',o:[['อ่านทั้งคืน (−8 HP, อัปเกรดเม็ด 3 เม็ด)',R=>{R.hp=Math.max(1,R.hp-8);for(let i=0;i<3;i++)upgradeRandom(R)}],['ไปนอน (+8 HP)',R=>heal(R,8)]]},
 {t:'🎰 ตู้กาแฟเสีย',d:'เขย่าแรงๆ อาจได้ของ หรืออาจโดนรปภ.ดุ',o:[['เขย่า! (50%: +25 เหรียญ / 50%: −6 HP)',R=>{if(Math.random()<.5){R.coins+=25;R.msg='ได้เหรียญ 25!'}else{R.hp=Math.max(1,R.hp-6);R.msg='โดนดุ… −6 HP'}}],['เดินผ่านไป',R=>{}]]},
 {t:'🧹 ห้องเก็บของรก',d:'ทิ้งของที่ไม่จำเป็นได้ 1 ชิ้น',o:[['ทิ้งเม็ดธรรมดา 2 เม็ด',R=>{removePlain(R);removePlain(R)}],['เก็บไว้ก่อน (+10 เหรียญ จากของเก่า)',R=>{R.coins+=10}]]}];
/* ---------- run state ---------- */
const LS='wardRun',LM='wardMeta';
let R=null,M=(()=>{try{return JSON.parse(localStorage.getItem(LM)||'{}')}catch(e){return {}}})();M.runs=M.runs||0;M.wins=M.wins||0;M.best=M.best||0;M.pts=M.pts||0;M.up=Object.assign({hp:0,dmg:0,heal:0,arm:0,coin:0,gem:0,sw:0},M.up||{});
const UPG={hp:['❤️','Max HP +8',[20,35,55,80,110]],dmg:['⚔️','เม็ดธรรมดาดาเมจ +1',[40,80,130]],heal:['💗','หัวใจฟื้น +1 ต่อเม็ด',[30,60,100]],arm:['🛡️','เริ่มทุกไฟต์มีเกราะ +4',[30,60,100]],coin:['🪙','เหรียญเริ่มต้น +15',[15,30,50,75]],gem:['💎','เริ่มรันพร้อมเม็ดพิเศษสุ่ม +1',[35,70,120]],sw:['🔁','+1 swap ในเทิร์นแรกของทุกไฟต์',[150]]};const U=k=>M.up[k]||0;
const saveRun=()=>{try{if(R&&!R.over)localStorage.setItem(LS,JSON.stringify(R));else localStorage.removeItem(LS)}catch(e){}};
const saveMeta=()=>{try{localStorage.setItem(LM,JSON.stringify(M))}catch(e){}};
const pp=()=>{try{return ALLP().filter(p=>!p.npc&&!p.bossF)}catch(e){return []}};
const P=n=>pp().find(p=>p.name===n)||{name:n,s:[3,3,3,3,3],img:''};
function newRun(lead){const p=P(lead);R={v:1,heroes:[lead],hp:0,mhp:60+Math.round((p.s[1]||3)*5),coins:20,relics:[],bag:[],row:-1,col:-1,map:genMap(),floor:1,turnsTotal:0,kills:0};R.mhp+=8*U('hp');R.coins+=15*U('coin');R.hp=R.mhp;
 for(let c=0;c<4;c++)for(let k=0;k<6;k++)R.bag.push({c,u:0});for(let k=0;k<5;k++)R.bag.push({c:4,u:0});for(let k=0;k<U('gem');k++)R.bag.push({c:Math.floor(Math.random()*4),u:0,s:Object.keys(SP)[Math.floor(Math.random()*6)]});M.runs++;saveMeta();saveRun()}
const has=k=>R.relics.includes(k);
const heal=(R,n)=>{R.hp=Math.min(R.mhp,R.hp+n)};
function upgradeRandom(R){const pl=R.bag.filter(g=>!g.s&&g.c<4);if(pl.length){const g=pl[Math.floor(Math.random()*pl.length)];g.u=(g.u||0)+1}}
function removePlain(R){const i=R.bag.findIndex(g=>!g.s&&!g.u);if(i>=0&&R.bag.length>16)R.bag.splice(i,1)}
/* ---------- map ---------- */
function genMap(){const rows=[];const T=['fight','fight','fight','event','recruit','shop','rest','elite'];
 for(let r=0;r<10;r++){let n=r===0||r===9?1:2+Math.floor(Math.random()*2);const row=[];for(let i=0;i<n;i++){let t;if(r===0)t='fight';else if(r===9)t='boss';else if(r===8)t='rest';else if(r===2)t='recruit';else if(r===5&&i===0)t='shop';else{t=T[Math.floor(Math.random()*T.length)];if(r<3&&t==='elite')t='fight'}row.push({t,x:n===1?1:i*(2/(n-1)),to:[]})}rows.push(row)}
 for(let r=0;r<9;r++){const a=rows[r],b=rows[r+1];a.forEach((nd,i)=>{const near=b.map((m,j)=>[Math.abs(m.x-nd.x),j]).sort((p,q)=>p[0]-q[0]);nd.to.push(near[0][1]);if(near[1]&&near[1][0]<=1.01&&Math.random()<.5)nd.to.push(near[1][1])});b.forEach((m,j)=>{if(!a.some(nd=>nd.to.includes(j))){const k=a.map((nd,i)=>[Math.abs(nd.x-m.x),i]).sort((p,q)=>p[0]-q[0])[0][1];a[k].to.push(j)}})}
 return rows}
const NI={fight:['⚔️','ไฟต์'],elite:['💀','อีลิท'],recruit:['🧑‍⚕️','รับเพื่อน'],shop:['🛒','ร้านค้า'],rest:['🛏️','พัก'],event:['❓','เหตุการณ์'],boss:['👨‍🏫','บอส']};const BIC={1:'👨‍🏫',2:'⏰',3:'🏥'};
/* ---------- DOM ---------- */
const CSS=`#wl{position:fixed;inset:0;z-index:100008;background:#14111a;color:#f1ecf5;overflow:auto;font-family:inherit}
#wl .wl-w{max-width:520px;margin:0 auto;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px calc(env(safe-area-inset-bottom,0px) + 24px)}
#wl .wl-hd{display:flex;align-items:center;gap:8px;margin-bottom:8px}#wl .wl-hd h2{flex:1;margin:0;font-size:18px}
#wl .wl-x{border:0;background:#2a2433;color:#f1ecf5;border-radius:999px;width:34px;height:34px;font-size:15px}
#wl .wl-bt{display:block;width:100%;border:1px solid #3b3346;background:#211b29;color:#f1ecf5;border-radius:12px;padding:11px 12px;margin:6px 0;font:inherit;font-size:14.5px;text-align:left;cursor:pointer}
#wl .wl-bt.wl-pri{background:#d97706;border-color:#d97706;color:#1a1208;font-weight:700;text-align:center}#wl .wl-bt:disabled{opacity:.4}
#wl .wl-pn{background:#1d1824;border:1px solid #2f2839;border-radius:14px;padding:12px;margin:8px 0}
#wl .wl-ms{font-size:12px;color:#a69bb3}#wl .wl-bar{height:8px;border-radius:5px;background:#2f2839;overflow:hidden}#wl .wl-bar i{display:block;height:100%}
#wl .wl-top{display:flex;gap:10px;align-items:center;font-size:13px;flex-wrap:wrap}#wl .wl-rl{font-size:18px;cursor:pointer}
#wl .wl-ens{display:flex;gap:6px;justify-content:center;margin:6px 0}#wl .wl-en{flex:1;max-width:150px;background:#1d1824;border:2px solid #2f2839;border-radius:12px;padding:6px;text-align:center;position:relative;cursor:pointer}
#wl .wl-en.wl-tg{border-color:#f59e0b}#wl .wl-en.wl-dead{opacity:.25}#wl .wl-en .wl-ic{font-size:30px;line-height:1.1}#wl .wl-en .wl-it{font-size:13px;margin-top:2px}
#wl canvas{display:block;margin:6px auto;touch-action:none;border-radius:12px;background:#0f0c14}
#wl .wl-hs{display:flex;gap:6px;justify-content:center}#wl .wl-h{width:52px;text-align:center;font-size:10.5px;cursor:pointer}#wl .wl-h img{width:46px;height:46px;border-radius:50%;object-fit:cover;object-position:50% 15%;border:3px solid}
#wl .wl-pop{position:absolute;left:50%;top:6px;transform:translateX(-50%);font-weight:800;color:#fde68a;pointer-events:none;animation:wlp .8s ease-out forwards;font-size:16px;text-shadow:0 1px 3px #000}@keyframes wlp{to{transform:translate(-50%,-28px);opacity:0}}
#wl .wl-map{position:relative}#wl .wl-nd{position:absolute;width:52px;height:52px;margin-left:-26px;border-radius:50%;border:2px solid #3b3346;background:#211b29;font-size:22px;color:#fff;cursor:pointer}#wl .wl-nd.wl-av{border-color:#f59e0b;box-shadow:0 0 0 3px rgba(245,158,11,.25)}#wl .wl-nd.wl-dn{opacity:.35}#wl .wl-nd.wl-cur{background:#d97706}#wl .wl-nd:disabled{cursor:default}
#wl .wl-ch{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}#wl .wl-ch button{border:1px solid #3b3346;background:#211b29;color:#f1ecf5;border-radius:10px;padding:4px;font:inherit;font-size:11px}#wl .wl-ch img{width:100%;aspect-ratio:1;object-fit:cover;object-position:50% 15%;border-radius:8px}
#wl :focus-visible{outline:2px solid #f59e0b;outline-offset:2px}`;
function root(){let o=document.getElementById('wl');if(!o){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);o=document.createElement('div');o.id='wl';o.setAttribute('role','dialog');o.setAttribute('aria-label','วอร์ดวน 49');document.body.appendChild(o)}return o}
function scr(title,body,noX){const o=root();o.innerHTML=`<div class="wl-w"><div class="wl-hd"><h2>${title}</h2>${noX?'':'<button class="wl-x" id="wlX" aria-label="ปิด">✕</button>'}</div>${body}</div>`;const x=o.querySelector('#wlX');if(x)x.onclick=close;return o}
function close(){const o=document.getElementById('wl');if(o)o.remove();document.body.style.overflow='';saveRun()}
function topBar(){return `<div class="wl-top"><span>❤️ ${R.hp}/${R.mhp}</span><span>🪙 ${R.coins}</span><span>💎 ${R.bag.length} เม็ด</span><span>${R.relics.map(k=>`<span class="wl-rl" data-r="${k}" title="${esc(RELICS[k][1])}">${RELICS[k][0]}</span>`).join('')}</span></div>`}
function bindRel(o){o.querySelectorAll('[data-r]').forEach(e=>e.onclick=()=>toast(`${RELICS[e.dataset.r][0]} ${RELICS[e.dataset.r][1]}: ${RELICS[e.dataset.r][2]}`))}
function toast(t){const d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#2a2433;color:#fff;padding:10px 14px;border-radius:12px;z-index:100009;max-width:90vw;font-size:13.5px';document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
/* ---------- title / start ---------- */
function title(){const cont=(()=>{try{return JSON.parse(localStorage.getItem(LS)||'null')}catch(e){return null}})();
 const o=scr('🧩 วอร์ดวน 49',`<div class="wl-pn"><p style="margin:0 0 6px">โรกไลก์จับคู่ 3: เริ่มด้วยฮีโร่ 1 คน เดินทางผ่านวอร์ด เก็บเพื่อน เม็ดพิเศษ และเรลิก แล้วสู้บอส</p><p class="wl-ms" style="margin:0">ตาละ 3 swap · ศัตรูบอกล่วงหน้าว่าจะทำอะไร · ตายแล้วเริ่มใหม่ · 3 ชั้น: วอร์ดแตก → เวรดึก → วันสอบ</p></div>
 ${cont?'<button class="wl-bt wl-pri" id="wlC">▶ เล่นต่อ</button>':''}<button class="wl-bt${cont?'':' wl-pri'}" id="wlN" style="text-align:center">เริ่มรันใหม่</button>
 <button class="wl-bt" id="wlUp" style="text-align:center">🏫 อัปเกรดถาวร · 🎓 ${M.pts}</button><div class="wl-pn wl-ms">รันทั้งหมด ${M.runs} · ชนะครบ 3 ชั้น ${M.wins} · ไกลสุดห้อง ${M.best}/30</div>`);o.querySelector('#wlUp').onclick=upgrades;
 const c=o.querySelector('#wlC');if(c)c.onclick=()=>{R=cont;mapView()};o.querySelector('#wlN').onclick=()=>pickLead()}
function upgrades(){const o=scr('🏫 อัปเกรดถาวร',`<p class="wl-ms">ได้ 🎓 ใบประกาศทุกครั้งที่รันจบ (ห้องที่ผ่าน + ศัตรูที่ล้ม + บอส) · อัปเกรดติดตัวทุกรัน</p><div class="wl-pn" style="text-align:center"><b>🎓 ${M.pts}</b></div>`+Object.entries(UPG).map(([k,[ic,d,c]])=>{const l=U(k),mx=l>=c.length,cost=mx?0:c[l];return `<button class="wl-bt" data-u="${k}" ${mx||M.pts<cost?'disabled':''}><b>${ic} ${d}</b> · ระดับ ${l}/${c.length}<br><span class="wl-ms">${mx?'สูงสุดแล้ว':'🎓 '+cost}</span></button>`}).join('')+'<button class="wl-bt wl-pri" id="wlB2">กลับ</button>');
 o.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const k=b.dataset.u,l=U(k),cost=UPG[k][2][l];if(cost==null||M.pts<cost)return;M.pts-=cost;M.up[k]=l+1;saveMeta();upgrades()});o.querySelector('#wlB2').onclick=title}
function pickLead(){const L=pp().sort(()=>Math.random()-.5).slice(0,3);
 const o=scr('เลือกฮีโร่เริ่มต้น',`<p class="wl-ms">สุ่มมา 3 คน · แต่ละคนมีสีและกฎพิเศษของตัวเอง</p>${L.map(p=>{const c=heroCol(p),r=RULES[heroRule(p)];return `<button class="wl-bt" data-p="${esc(p.name)}" style="display:flex;gap:10px;align-items:center"><img src="${esc(p.img)}" alt="" style="width:48px;height:48px;border-radius:50%;object-fit:cover;object-position:50% 15%;border:3px solid ${COL[c]}"><span><b>${esc(p.name)}</b><br><span class="wl-ms">${CN[c]} ×1.5 · ${r[0]} ${esc(r[1])}</span></span></button>`}).join('')}`);
 o.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{newRun(b.dataset.p);mapView()})}
/* ---------- map view ---------- */
function mapView(){if(R.over)return endRun();const rows=R.map,H=78,o=scr(`🗺️ ชั้น ${R.floor||1}/3 · ${FL[R.floor||1].n}`,topBar()+`<div class="wl-pn" style="padding:8px"><div class="wl-hs">${R.heroes.map(n=>heroChip(P(n))).join('')}</div></div><div class="wl-map" id="wlM" style="height:${rows.length*H+20}px"></div>`);bindRel(o);bindHeroes(o);
 const m=o.querySelector('#wlM'),wd=m.clientWidth||340,X=x=>40+x/2*(wd-80),Y=r=>(rows.length-1-r)*H+36;
 let svg=`<svg width="${wd}" height="${rows.length*H+20}" style="position:absolute;inset:0">`;rows.forEach((row,r)=>row.forEach(nd=>nd.to.forEach(j=>{const b=rows[r+1][j];svg+=`<line x1="${X(nd.x)}" y1="${Y(r)}" x2="${X(b.x)}" y2="${Y(r+1)}" stroke="#3b3346" stroke-width="2" stroke-dasharray="4 4"/>`})));m.innerHTML=svg+'</svg>';
 const avail=R.row<0?[[0,0]]:rows[R.row][R.col].to.map(j=>[R.row+1,j]);
 rows.forEach((row,r)=>row.forEach((nd,i)=>{const b=document.createElement('button');b.className='wl-nd';const av=avail.some(a=>a[0]===r&&a[1]===i),cur=r===R.row&&i===R.col;if(av)b.classList.add('wl-av');if(cur)b.classList.add('wl-cur');if(r<R.row||r===R.row&&!cur)b.classList.add('wl-dn');b.style.left=X(nd.x)+'px';b.style.top=(Y(r)-26)+'px';b.textContent=nd.t==='boss'?BIC[R.floor||1]:NI[nd.t][0];b.setAttribute('aria-label',NI[nd.t][1]);b.disabled=!av;b.onclick=()=>{R.row=r;R.col=i;M.best=Math.max(M.best,((R.floor||1)-1)*10+r+1);saveMeta();saveRun();enter(nd.t)};m.appendChild(b)}));
 setTimeout(()=>{const a=m.querySelector('.wl-av');if(a)a.scrollIntoView({block:'center',behavior:'smooth'})},60)}
function heroChip(p){const c=heroCol(p);return `<div class="wl-h" data-h="${esc(p.name)}"><img src="${esc(p.img)}" alt="" style="border-color:${COL[c]}"><div>${esc(nmS(p))}</div></div>`}
function bindHeroes(o){o.querySelectorAll('[data-h]').forEach(e=>e.onclick=()=>{const p=P(e.dataset.h),r=RULES[heroRule(p)];toast(`${nmS(p)} · ${CN[heroCol(p)]} ดาเมจ ×1.5 · ${r[0]} ${r[1]}`)})}
function enter(t){const L=FL[R.floor||1];if(t==='fight')return fight(L.f[Math.floor(Math.random()*L.f.length)]);if(t==='elite')return fight([L.e[Math.floor(Math.random()*L.e.length)]]);if(t==='boss')return fight([L.b]);if(t==='recruit')return recruit();if(t==='shop')return shop();if(t==='rest')return rest();if(t==='event')return event()}
/* ---------- non-fight rooms ---------- */
function recruit(){const L=pp().filter(p=>!R.heroes.includes(p.name)).sort(()=>Math.random()-.5).slice(0,3);const full=R.heroes.length>=4;
 const o=scr('🧑‍⚕️ เพื่อนมาช่วย',topBar()+`<p class="wl-ms">${full?'ทีมเต็ม 4 คนแล้ว เลือกแทนที่ไม่ได้ในเวอร์ชันนี้':'เลือก 1 คนเข้าทีม (สูงสุด 4) · +15 Max HP'}</p>${L.map(p=>{const c=heroCol(p),r=RULES[heroRule(p)];return `<button class="wl-bt" data-p="${esc(p.name)}" ${full?'disabled':''} style="display:flex;gap:10px;align-items:center"><img src="${esc(p.img)}" alt="" style="width:46px;height:46px;border-radius:50%;object-fit:cover;object-position:50% 15%;border:3px solid ${COL[c]}"><span><b>${esc(p.name)}</b><br><span class="wl-ms">${CN[c]} ×1.5 · ${r[0]} ${esc(r[1])}</span></span></button>`}).join('')}<button class="wl-bt" id="wlS" style="text-align:center">ข้าม (+10 เหรียญ)</button>`);bindRel(o);
 o.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{R.heroes.push(b.dataset.p);R.mhp+=15;R.hp+=15;saveRun();mapView()});o.querySelector('#wlS').onclick=()=>{R.coins+=10;saveRun();mapView()}}
function relicPool(){return Object.keys(RELICS).filter(k=>!R.relics.includes(k))}
function addRelic(k){R.relics.push(k);if(k==='steth'){R.mhp-=10;R.hp=Math.min(R.hp,R.mhp)}}
function shop(){const rl=relicPool().sort(()=>Math.random()-.5).slice(0,2),sp=Object.keys(SP).sort(()=>Math.random()-.5).slice(0,2);const items=[...rl.map(k=>({k:'r',v:k,c:45,t:`${RELICS[k][0]} ${RELICS[k][1]}`,d:RELICS[k][2]})),...sp.map(k=>({k:'g',v:k,c:25,t:`${SP[k][0]} เม็ด${SP[k][1]}`,d:SP[k][2]})),{k:'u',c:20,t:'⬆️ อัปเกรดเม็ด 2 เม็ด',d:'เม็ดธรรมดาสุ่ม 2 เม็ด ดาเมจ +2'},{k:'x',c:20,t:'🗑️ ทิ้งเม็ดธรรมดา 1 เม็ด',d:'ถุงเม็ดเล็กลง เม็ดดีโผล่บ่อยขึ้น'},{k:'h',c:15,t:'❤️ พักกินข้าว',d:'+20 HP'}];
 const draw=()=>{const o=scr('🛒 ร้านหน้าวอร์ด',topBar()+items.map((it,i)=>`<button class="wl-bt" data-i="${i}" ${it.sold||R.coins<it.c?'disabled':''}><b>${it.t}</b> · 🪙 ${it.c}${it.sold?' ✓':''}<br><span class="wl-ms">${esc(it.d)}</span></button>`).join('')+'<button class="wl-bt wl-pri" id="wlL">ออกจากร้าน</button>');bindRel(o);
  o.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const it=items[+b.dataset.i];if(R.coins<it.c)return;R.coins-=it.c;it.sold=1;if(it.k==='r')addRelic(it.v);if(it.k==='g')R.bag.push({c:Math.floor(Math.random()*4),u:0,s:it.v});if(it.k==='u'){upgradeRandom(R);upgradeRandom(R)}if(it.k==='x'){removePlain(R);it.sold=0;it.c+=10}if(it.k==='h'){heal(R,20);it.sold=0}saveRun();draw()});o.querySelector('#wlL').onclick=mapView};draw()}
function rest(){const o=scr('🛏️ ห้องพักแพทย์',topBar()+`<button class="wl-bt" id="wlH"><b>นอนพัก</b><br><span class="wl-ms">ฟื้น 30% (${Math.round(R.mhp*.3)} HP)</span></button><button class="wl-bt" id="wlU"><b>อ่านหนังสือ</b><br><span class="wl-ms">อัปเกรดเม็ด 3 เม็ด</span></button>`);bindRel(o);
 o.querySelector('#wlH').onclick=()=>{heal(R,Math.round(R.mhp*.3));saveRun();mapView()};o.querySelector('#wlU').onclick=()=>{for(let i=0;i<3;i++)upgradeRandom(R);saveRun();mapView()}}
function event(){const E=EVENTS[Math.floor(Math.random()*EVENTS.length)];const o=scr('❓ เหตุการณ์',topBar()+`<div class="wl-pn"><h3 style="margin:0 0 4px">${E.t}</h3><p style="margin:0">${esc(E.d)}</p></div>${E.o.map((x,i)=>`<button class="wl-bt" data-i="${i}">${esc(x[0])}</button>`).join('')}`);bindRel(o);
 o.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{R.msg='';E.o[+b.dataset.i][1](R);saveRun();if(R.msg)toast(R.msg);mapView()})}
/* ---------- reward ---------- */
function reward(elite,boss){const base=elite?28:15,c=Math.round((base+Math.floor(Math.random()*6))*(has('piggy')?1.25:1));R.coins+=c;if(has('mama'))heal(R,6);
 if(boss)return (R.floor||1)<3?floorClear():victory();
 const opts=[];const sp=Object.keys(SP).sort(()=>Math.random()-.5);opts.push({t:`${SP[sp[0]][0]} เพิ่มเม็ด${SP[sp[0]][1]}`,d:SP[sp[0]][2],f:()=>R.bag.push({c:Math.floor(Math.random()*4),u:0,s:sp[0]})});opts.push({t:`${SP[sp[1]][0]} เพิ่มเม็ด${SP[sp[1]][1]}`,d:SP[sp[1]][2],f:()=>R.bag.push({c:Math.floor(Math.random()*4),u:0,s:sp[1]})});opts.push({t:'⬆️ อัปเกรดเม็ด 2 เม็ด',d:'ดาเมจ +2 ต่อเม็ด',f:()=>{upgradeRandom(R);upgradeRandom(R)}});
 const rl=relicPool().sort(()=>Math.random()-.5)[0];
 const o=scr('🎉 ชนะ!',topBar()+`<p>+${c} เหรียญ${has('mama')?' · 🍜 +6 HP':''}</p>${elite&&rl?`<div class="wl-pn"><b>เรลิกจากอีลิท</b><br>${RELICS[rl][0]} ${RELICS[rl][1]} <span class="wl-ms">· ${RELICS[rl][2]}</span></div>`:''}<p class="wl-ms">เลือกรางวัล 1 อย่าง</p>${opts.map((x,i)=>`<button class="wl-bt" data-i="${i}"><b>${x.t}</b><br><span class="wl-ms">${esc(x.d)}</span></button>`).join('')}<button class="wl-bt" id="wlS" style="text-align:center">ข้าม</button>`);
 if(elite&&rl)addRelic(rl);saveRun();bindRel(o);
 o.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{opts[+b.dataset.i].f();saveRun();mapView()});o.querySelector('#wlS').onclick=mapView}
function award(win){const prog=((R.floor||1)-1)*10+Math.max(0,R.row)+1;const p=prog+R.kills+(R.pts||0)+(win?25:0);M.pts+=p;saveMeta();return p}
function floorClear(){const f=R.floor||1,h=Math.round(R.mhp*.4);heal(R,h);R.floor=f+1;R.map=genMap();R.row=-1;R.col=-1;R.pts=(R.pts||0)+10;const rl=relicPool().sort(()=>Math.random()-.5)[0];if(rl)addRelic(rl);saveRun();
 const o=scr(`🎉 ผ่านชั้น ${f}!`,topBar()+`<div class="wl-pn" style="text-align:center"><div style="font-size:44px">${BIC[f]}💥</div><p>${esc(EN[FL[f].b].n)} ยอมแพ้!</p><p class="wl-ms">+${h} HP${rl?` · เรลิกบอส ${RELICS[rl][0]} ${esc(RELICS[rl][1])}`:''}</p></div><div class="wl-pn"><b>ชั้น ${f+1}: ${FL[f+1].n}</b><br><span class="wl-ms">ศัตรูแรงขึ้น · บอส ${BIC[f+1]} ${esc(EN[FL[f+1].b].n)}</span></div><button class="wl-bt wl-pri" id="wlA">ไปต่อ</button>`);bindRel(o);o.querySelector('#wlA').onclick=mapView}
function victory(){R.over='win';M.wins++;const pt=award(1);localStorage.removeItem(LS);const o=scr('🏆 ผ่านครบ 3 ชั้น!',`<div class="wl-pn" style="text-align:center"><div style="font-size:48px">🏥💥🎓</div><p>สอบผ่าน! ทีม ${R.heroes.map(n=>esc(nmS(P(n)))).join(' · ')} รอดครบทั้งวอร์ด เวรดึก และวันสอบ</p><p><b>+${pt} 🎓 ใบประกาศ</b></p><p class="wl-ms">เทิร์นรวม ${R.turnsTotal} · ฆ่า ${R.kills} · เรลิก ${R.relics.length} · เม็ด ${R.bag.length}</p></div><button class="wl-bt wl-pri" id="wlA">กลับหน้าแรก</button>`);o.querySelector('#wlA').onclick=title}
function endRun(){localStorage.removeItem(LS);const pt=R.over==='win'?0:award(0);const o=scr('💀 รันจบแล้ว',`<div class="wl-pn" style="text-align:center"><div style="font-size:44px">🛌</div><p>ทีมหมดแรงที่ชั้น ${R.floor||1} ห้อง ${R.row+1}/10</p><p><b>+${pt} 🎓 ใบประกาศ</b> <span class="wl-ms">ใช้อัปเกรดถาวรได้ที่หน้าแรก</span></p><p class="wl-ms">เทิร์นรวม ${R.turnsTotal} · ฆ่า ${R.kills} · เรลิก ${R.relics.map(k=>RELICS[k][0]).join('')||'—'}</p></div><button class="wl-bt wl-pri" id="wlA">ลองใหม่</button>`);o.querySelector('#wlA').onclick=title}
/* ---------- fight ---------- */
let F=null;const DIFF={hp:1.6,atk:1.8};const dScale=()=>{const r=Math.max(0,R.row)+((R.floor||1)-1)*10;return {hp:1.15+.05*r,atk:1.25+.055*r}};
function refill(){while(F.queue.length<6){const g=R.bag[Math.floor(Math.random()*R.bag.length)];F.queue.push({c:g.c,u:g.u||0,s:g.s||null})}}
function drawGem(){refill();return Object.assign({},F.queue.shift())}
function fight(kinds){const en=kinds.map((k,i)=>{const e=EN[k];const hp=Math.round(e.hp*dScale().hp);return {k,ic:e.ic,n:e.n,hp,mhp:hp,arm:0,it:e.it,ii:i%e.it.length,burn:0,ice:0,buff:0,elite:e.elite,boss:e.boss}});
 F={en,tg:0,board:[],queue:[],swaps:0,turn:0,arm:(has('glove')?8:0)+4*U('arm'),paraUsed:0,locks:0,busy:false,kinds};
 for(let r=0;r<N;r++){F.board.push([]);for(let c=0;c<N;c++){let g;do{g=drawGem()}while((c>=2&&F.board[r][c-1].c===g.c&&F.board[r][c-2].c===g.c)||(r>=2&&F.board[r-1][c].c===g.c&&F.board[r-2][c].c===g.c));F.board[r].push(g)}}
 startTurn();fightView()}
function swapsPerTurn(){let n=3;if(has('bag'))n++;if(F.turn===1){n+=U('sw');if(has('coffee'))n++;R.heroes.forEach(h=>{if(heroRule(P(h))==='opener')n++});if(R.nextBonus){n+=R.nextBonus;R.nextBonus=0}}if(F.drain){n=Math.max(1,n-F.drain);F.drain=0}return n}
function startTurn(){F.turn++;R.turnsTotal++;F.swaps=swapsPerTurn();F.firstMatch=true}
const intentTxt=e=>{const [a,v]=e.it[e.ii],m=(e.buff?1+.25*e.buff:1)*dScale().atk,bg=has('bag')?1.2:1;const d=x=>Math.round(x*m*bg);return a==='atk'?`⚔️ ${d(v)}`:a==='multi'?`⚔️ ${d(v[0])}×${v[1]}`:a==='def'?`🛡️ ${v}`:a==='lock'?`🔒 ${v} เม็ด`:a==='drain'?`⏳ −${v} swap`:a==='heal'?`💚 ${v}`:a==='buff'?`💪 แรงขึ้น`:a==='steal'?`🫳 ขโมยเม็ดพิเศษ ${v}`:'?'};
function fightView(){const o=scr(F.kinds.some(k=>EN[k].boss)?BIC[R.floor||1]+' บอส':F.kinds.some(k=>EN[k].elite)?'💀 อีลิท':'⚔️ ไฟต์',topBar(),true);bindRel(o);const w=o.querySelector('.wl-w');
 w.insertAdjacentHTML('beforeend',`<div class="wl-ens" id="wlE"></div><div class="wl-top" style="justify-content:space-between"><span id="wlSw"></span><span id="wlAr"></span><span class="wl-ms">แตะศัตรูเพื่อเล็ง</span></div><canvas id="wlB"></canvas><div class="wl-pn" style="padding:8px"><div class="wl-bar" style="margin-bottom:6px"><i id="wlHP" style="background:#e11d48"></i></div><div class="wl-hs" id="wlHs">${R.heroes.map(n=>heroChip(P(n))).join('')}</div></div><button class="wl-bt" id="wlEnd" style="text-align:center">จบเทิร์น (ข้าม swap ที่เหลือ)</button>${has('sheet')?'<div class="wl-ms" id="wlQ" style="text-align:center"></div>':''}`);bindHeroes(o);
 o.querySelector('#wlEnd').onclick=()=>{if(F&&!F.busy)enemyPhase()};
 const cv=o.querySelector('#wlB'),sz=Math.min((w.clientWidth||384)-24,420);cv.width=sz*2;cv.height=sz*2;cv.style.width=sz+'px';cv.style.height=sz+'px';F.cv=cv;F.cs=sz/N;bindInput(cv);hud();draw()}
function hud(){const e=document.getElementById('wlE');if(!e)return;e.innerHTML=F.en.map((x,i)=>`<div class="wl-en${i===F.tg&&x.hp>0?' wl-tg':''}${x.hp<=0?' wl-dead':''}" data-e="${i}"><div class="wl-ic">${x.ic}</div><div style="font-size:11px">${esc(x.n)}</div><div class="wl-bar" style="margin:3px 0"><i style="width:${Math.max(0,x.hp/x.mhp*100)}%;background:#22c55e"></i></div><div class="wl-ms">${Math.max(0,x.hp)}/${x.mhp}${x.arm?` · 🛡️${x.arm}`:''}${x.burn?` · 🔥${x.burn}`:''}${x.ice?' · 🧊':''}</div>${x.hp>0?`<div class="wl-it">${x.ice?'🧊 แข็ง':intentTxt(x)}</div>`:''}</div>`).join('');
 e.querySelectorAll('[data-e]').forEach(d=>d.onclick=()=>{const i=+d.dataset.e;if(F.en[i].hp>0){F.tg=i;hud()}});
 document.getElementById('wlSw').textContent='🔁 '+'●'.repeat(F.swaps)+' swap';document.getElementById('wlAr').textContent=F.arm?`🛡️ ${F.arm}`:'';
 document.getElementById('wlHP').style.width=Math.max(0,R.hp/R.mhp*100)+'%';const t=document.querySelector('#wl .wl-top span');if(t)t.textContent=`❤️ ${Math.max(0,R.hp)}/${R.mhp}`;
 const q=document.getElementById('wlQ');if(q){refill();q.textContent='📒 ถัดไป: '+F.queue.slice(0,3).map(g=>g.s?SP[g.s][0]:['🔴','🔵','🟢','🟡','💗'][g.c]).join(' ')}}
function popOn(i,t,c){const d=document.querySelector(`#wlE [data-e="${i}"]`);if(!d)return;const s=document.createElement('div');s.className='wl-pop';s.textContent=t;if(c)s.style.color=c;d.appendChild(s);setTimeout(()=>s.remove(),800)}
/* drawing */
const AN={};let animT=0;
function shape(x,c,cx,cy,r){x.beginPath();if(c===0){x.moveTo(cx,cy-r);x.lineTo(cx+r,cy);x.lineTo(cx,cy+r);x.lineTo(cx-r,cy)}else if(c===1){x.arc(cx,cy,r*.9,0,7)}else if(c===2){x.moveTo(cx,cy-r);x.lineTo(cx+r*.95,cy+r*.75);x.lineTo(cx-r*.95,cy+r*.75)}else if(c===3){for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;x.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}}else{x.moveTo(cx,cy+r*.8);x.bezierCurveTo(cx-r*1.3,cy-r*.1,cx-r*.5,cy-r*1.1,cx,cy-r*.35);x.bezierCurveTo(cx+r*.5,cy-r*1.1,cx+r*1.3,cy-r*.1,cx,cy+r*.8)}x.closePath();x.fillStyle=COL[c];x.fill();x.lineWidth=2;x.strokeStyle='rgba(255,255,255,.35)';x.stroke()}
function draw(){if(!F||!F.cv)return;const x=F.cv.getContext('2d'),s=F.cs*2;x.clearRect(0,0,F.cv.width,F.cv.height);
 for(let r=0;r<N;r++)for(let c=0;c<N;c++){x.fillStyle=(r+c)%2?'#17131d':'#1b1622';x.fillRect(c*s,r*s,s,s)}
 if(F.sel){x.fillStyle='rgba(245,158,11,.25)';x.fillRect(F.sel[1]*s,F.sel[0]*s,s,s)}
 for(let r=0;r<N;r++)for(let c=0;c<N;c++){const g=F.board[r][c];if(!g)continue;const a=g.a||{dx:0,dy:0,al:1,sc:1};const cx=(c+.5+a.dx)*s,cy=(r+.5+a.dy)*s;x.globalAlpha=a.al;shape(x,g.c,cx,cy,s*.36*a.sc);
  if(g.s){x.font=`${s*.36}px sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(SP[g.s][0],cx,cy+1)}
  if(g.u){x.fillStyle='#fff';x.font=`bold ${s*.22}px sans-serif`;x.textAlign='right';x.textBaseline='top';x.fillText('+'+(g.u>1?g.u:''),c*s+s-4,r*s+3)}
  if(g.lk){x.font=`${s*.3}px sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('🔒',cx+s*.22,cy+s*.22)}x.globalAlpha=1}}
function tween(ms,fn){return new Promise(res=>{const t0=performance.now();const st=()=>{const k=Math.min(1,(performance.now()-t0)/ms);fn(k);draw();if(k<1)requestAnimationFrame(st);else res()};requestAnimationFrame(st)})}
/* input */
function bindInput(cv){let d=null;const cell=e=>{const b=cv.getBoundingClientRect();return [Math.floor((e.clientY-b.top)/F.cs),Math.floor((e.clientX-b.left)/F.cs),e.clientX,e.clientY]};
 cv.onpointerdown=e=>{if(!F||F.busy)return;const [r,c,x,y]=cell(e);if(r<0||r>=N||c<0||c>=N)return;d={r,c,x,y};cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(!d||!F||F.busy)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.hypot(dx,dy)>F.cs*.4){const [tr,tc]=Math.abs(dx)>Math.abs(dy)?[d.r,d.c+Math.sign(dx)]:[d.r+Math.sign(dy),d.c];const a=d;d=null;F.sel=null;trySwap(a.r,a.c,tr,tc)}};
 cv.onpointerup=e=>{if(!d)return;const a=d;d=null;if(F.sel){const [r,c]=F.sel;F.sel=null;if(Math.abs(r-a.r)+Math.abs(c-a.c)===1)return trySwap(r,c,a.r,a.c)}F.sel=[a.r,a.c];draw()}}
async function trySwap(r1,c1,r2,c2){if(!F||F.busy||F.swaps<=0||r2<0||r2>=N||c2<0||c2>=N)return draw();const A=F.board[r1][c1],B=F.board[r2][c2];if(A.lk||B.lk){toast('🔒 เม็ดนี้ถูกล็อก · จับคู่ข้างๆ เพื่อปลดล็อก');return}
 F.busy=true;const dr=r2-r1,dc=c2-c1;A.a={dx:0,dy:0,al:1,sc:1};B.a={dx:0,dy:0,al:1,sc:1};await tween(110,k=>{A.a.dx=dc*k;A.a.dy=dr*k;B.a.dx=-dc*k;B.a.dy=-dr*k});
 F.board[r1][c1]=B;F.board[r2][c2]=A;delete A.a;delete B.a;
 if(!findRuns().length){A.a={dx:-dc,dy:-dr,al:1,sc:1};B.a={dx:dc,dy:dr,al:1,sc:1};F.board[r1][c1]=A;F.board[r2][c2]=B;await tween(110,k=>{A.a.dx=-dc*(1-k);A.a.dy=-dr*(1-k);B.a.dx=dc*(1-k);B.a.dy=dr*(1-k)});delete A.a;delete B.a;draw();F.busy=false;return}
 F.swaps--;await resolve();if(R.hp<=0||!alive().length){F.busy=false;return checkEnd()}hud();if(F.swaps<=0){await W8(250);await enemyPhase()}if(F)F.busy=false}
function findRuns(){const runs=[];for(let r=0;r<N;r++){let c=0;while(c<N){let e=c;while(e+1<N&&F.board[r][e+1].c===F.board[r][c].c)e++;if(e-c>=2)runs.push({c:F.board[r][c].c,cells:Array.from({length:e-c+1},(_,k)=>[r,c+k]),h:1});c=e+1}}
 for(let c=0;c<N;c++){let r=0;while(r<N){let e=r;while(e+1<N&&F.board[e+1][c].c===F.board[r][c].c)e++;if(e-r>=2)runs.push({c:F.board[r][c].c,cells:Array.from({length:e-r+1},(_,k)=>[r+k,c]),h:0});r=e+1}}return runs}
const alive=()=>F.en.filter(e=>e.hp>0);
function target(){if(!F.en[F.tg]||F.en[F.tg].hp<=0){const i=F.en.findIndex(e=>e.hp>0);F.tg=Math.max(0,i)}return F.en[F.tg]}
function hit(e,d,i){if(!e||e.hp<=0||d<=0)return 0;d=Math.round(d);let a=Math.min(e.arm,d);e.arm-=a;const dd=d-a;e.hp-=dd;if(e.k==='boss3'&&!e.ph2&&e.hp>0&&e.hp<=e.mhp/2){e.ph2=1;e.it=EN.boss3.it2;e.ii=0;e.arm+=20;setTimeout(()=>toast('🏥 เข้าสู่ช่วงสอบปากเปล่า! บอสเฟส 2 · ได้เกราะ 20'),50)}popOn(i??F.en.indexOf(e),a&&!dd?`🛡️−${a}`:`−${d}`);if(e.hp<=0){R.kills++;if(R.heroes.some(h=>heroRule(P(h))==='bounty'))R.coins+=4}return dd}
async function resolve(){let combo=0;const rules=R.heroes.map(h=>({col:heroCol(P(h)),r:heroRule(P(h))}));const cb=rules.some(x=>x.r==='combo')?.35:.2;
 for(;;){const runs=findRuns();if(!runs.length)break;combo++;const kill=new Set();let dmg=0,heal=0,armG=0;const fx=[];
  for(const run of runs){const n=run.cells.length;let mul=n>=5?2:n===4?(has('ruler')?2:1.5):1;let base=0;
   run.cells.forEach(([r,c])=>{const g=F.board[r][c];kill.add(r+','+c);if(g.c<4)base+=3+U('dmg')+2*(g.u||0);if(g.s)fx.push(g.s)});
   if(run.c===4){heal+=n*(2+U('heal'))*(has('steth')?2:1);if(rules.some(x=>x.r==='heartdmg'))dmg+=n*3}
   else{const own=rules.filter(x=>x.col===run.c);let m=mul*(own.length?1.5:1);if(F.firstMatch&&F.turn%3===0&&rules.some(x=>x.r==='third'))m*=2;dmg+=base*m;
    own.forEach(x=>{if(x.r==='armor')armG+=2*n;if(x.r==='ember')target().burn+=1;if(x.r==='row4'&&n>=4){const rr=run.h?run.cells[0][0]:run.cells[1][0];for(let c=0;c<N;c++)kill.add(rr+','+c)}})}
   if(n>=5&&rules.some(x=>x.r==='five'))target().ice=1;F.firstMatch=false}
  /* specials: bomb expands */
  [...kill].forEach(k=>{const [r,c]=k.split(',').map(Number),g=F.board[r][c];if(g&&g.s==='bomb')for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const rr=r+i,cc=c+j;if(rr>=0&&rr<N&&cc>=0&&cc<N&&!kill.has(rr+','+cc)){kill.add(rr+','+cc);const h=F.board[rr][cc];if(h.c<4)dmg+=3+2*(h.u||0);if(h.s&&h.s!=='bomb')fx.push(h.s)}}});
  /* unlock adjacent locks */
  kill.forEach(k=>{const [r,c]=k.split(',').map(Number);[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const g=F.board[r+a]&&F.board[r+a][c+b];if(g&&g.lk)g.lk=0})});
  const cm=1+cb*(combo-1);dmg*=cm;heal*=cm;
  const t=target(),ti=F.en.indexOf(t);const dealt=hit(t,dmg,ti);if(rules.some(x=>x.r==='leech'))heal+=dealt*.1;
  fx.forEach(s=>{if(s==='chain')alive().forEach(e=>hit(e,6));if(s==='med')heal+=12;if(s==='burn'){const tt=target();if(tt)tt.burn+=3}if(s==='ice'){const tt=target();if(tt)tt.ice=1}if(s==='coin')R.coins+=3});
  if(heal){R.hp=Math.min(R.mhp,R.hp+Math.round(heal))}if(armG)F.arm+=armG;
  if(combo>1)toast(`🔗 คอมโบ ×${combo}`);hud();
  const cells=[...kill].map(k=>k.split(',').map(Number));cells.forEach(([r,c])=>{F.board[r][c].a={dx:0,dy:0,al:1,sc:1}});await tween(140,k=>cells.forEach(([r,c])=>{const a=F.board[r][c].a;a.al=1-k;a.sc=1+k*.3}));
  cells.forEach(([r,c])=>F.board[r][c]=null);
  /* gravity */
  const moved=[];for(let c=0;c<N;c++){let w=N-1;for(let r=N-1;r>=0;r--){if(F.board[r][c]){if(w!==r){F.board[w][c]=F.board[r][c];F.board[r][c]=null;F.board[w][c].a={dx:0,dy:-(w-r),al:1,sc:1};moved.push(F.board[w][c])}w--}}let k=1;for(let r=w;r>=0;r--){const g=drawGem();g.a={dx:0,dy:-(w+k),al:1,sc:1};k++;F.board[r][c]=g;moved.push(g)}}
  const st=moved.map(g=>g.a.dy);await tween(170,k=>moved.forEach((g,i)=>g.a.dy=st[i]*(1-k)));moved.forEach(g=>delete g.a);draw();hud();
  if(!alive().length)break}
 if(!hasMove()){toast('🔀 ไม่มีทางจับคู่ สับกระดานใหม่');shuffle()}}
function hasMove(){for(let r=0;r<N;r++)for(let c=0;c<N;c++)for(const [a,b] of [[0,1],[1,0]]){const r2=r+a,c2=c+b;if(r2>=N||c2>=N)continue;const A=F.board[r][c],B=F.board[r2][c2];if(A.lk||B.lk)continue;F.board[r][c]=B;F.board[r2][c2]=A;const ok=findRuns().length>0;F.board[r][c]=A;F.board[r2][c2]=B;if(ok)return true}return false}
function shuffle(){let t=0;do{const all=F.board.flat();all.sort(()=>Math.random()-.5);for(let r=0;r<N;r++)for(let c=0;c<N;c++)F.board[r][c]=all[r*N+c];t++}while((findRuns().length||!hasMove())&&t<50);draw()}
async function enemyPhase(){if(!F||F.busy&&F.swaps>0)return;F.busy=true;document.getElementById('wlEnd').disabled=true;
 for(const e of F.en){if(e.hp<=0)continue;const i=F.en.indexOf(e);if(e.burn){hit(e,e.burn,i);e.burn=Math.max(0,e.burn-1);hud();await W8(250);if(e.hp<=0)continue}
  if(e.ice){e.ice=0;popOn(i,'🧊 แข็ง','#a5f3fc');await W8(300);continue}
  const [a,v]=e.it[e.ii],m=(e.buff?1+.25*e.buff:1)*(has('bag')?1.2:1)*dScale().atk;
  if(a==='atk')dmgMe(Math.round(v*m));else if(a==='multi'){for(let k=0;k<v[1];k++){dmgMe(Math.round(v[0]*m));await W8(160)}}else if(a==='def'){e.arm+=v;popOn(i,'🛡️+'+v,'#93c5fd')}else if(a==='heal'){alive().forEach(x=>x.hp=Math.min(x.mhp,x.hp+v));popOn(i,'💚+'+v,'#86efac')}else if(a==='buff'){e.buff++;popOn(i,'💪','#fca5a5')}else if(a==='drain'){F.drain=(F.drain||0)+v;popOn(i,'⏳','#c4b5fd')}else if(a==='steal'){const sp=F.board.flat().filter(g=>g.s);for(let k=0;k<v&&sp.length;k++){sp.splice(Math.floor(Math.random()*sp.length),1)[0].s=null}popOn(i,'🫳','#fca5a5');draw()}else if(a==='lock'){const fr=F.board.flat().filter(g=>!g.lk);for(let k=0;k<v&&fr.length;k++){fr.splice(Math.floor(Math.random()*fr.length),1)[0].lk=1}popOn(i,'🔒','#fde68a');draw()}
  e.ii=(e.ii+1)%e.it.length;hud();await W8(320);if(R.hp<=0)break}
 F.arm=0;if(R.hp>0){if(!hasMove())shuffle();startTurn()}hud();F.busy=false;const b=document.getElementById('wlEnd');if(b)b.disabled=false;checkEnd()}
function dmgMe(d){const a=Math.min(F.arm,d);F.arm-=a;d-=a;if(d<=0)return;R.hp-=d;const w=document.getElementById('wlHs');if(w){w.style.transition='transform .1s';w.style.transform='translateX(4px)';setTimeout(()=>w.style.transform='',120)}
 if(has('pager')){const fr=F.board.flat().filter(g=>!g.s&&!g.lk);if(fr.length){const g=fr[Math.floor(Math.random()*fr.length)];g.s=Object.keys(SP)[Math.floor(Math.random()*6)];draw()}}
 if(has('para')&&!F.paraUsed&&R.hp>0&&R.hp<R.mhp*.3){F.paraUsed=1;R.hp+=15;toast('💊 พาราฉุกเฉิน +15')}hud()}
function checkEnd(){if(R.hp<=0){R.over='lose';saveRun();return setTimeout(endRun,500)}if(!alive().length){const k=F.kinds;F=null;saveRun();setTimeout(()=>reward(k.some(x=>EN[x].elite),k.some(x=>EN[x].boss)),400)}}
window.wlOpen=()=>{document.body.style.overflow='hidden';title()};
window.WL_DBG={DIFF,trySwap:(...a)=>trySwap(...a),hasMove,get R(){return R},get F(){return F},resolve,enemyPhase,findRuns,newRun,mapView,enter};
})();
