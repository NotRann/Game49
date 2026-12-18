
/* ---------- 🪷 Loy Krathong 2569 (24/11) ---------- */
const LK_END=Date.parse('2026-11-25T00:00:00+07:00');
function lkOn(){try{const v=localStorage.getItem('lkF');if(v==='1')return true;if(v==='0')return false}catch(e){}return Date.now()<LK_END}
const LK_ST=[['leaf','🍃','ใบตอง'],['bread','🍞','ขนมปัง'],['coco','🥥','กะลา'],['flower','🌸','ดอกไม้']];
const LK_FORT=['🎐 ใบเซียมซี: สอบผ่านฉลุย ไม่ต้องรีเกรด','🎐 ใบเซียมซี: เวรนี้ผ่านไปไว ได้นอนเต็มอิ่ม','🎐 ใบเซียมซี: อาจารย์ไม่เรียกตอบเช้านี้','🎐 ใบเซียมซี: มีเพื่อนช่วยติวก่อนสอบ','🎐 ใบเซียมซี: เคสง่าย ประวัติครบ','🎐 ใบเซียมซี: ตื่นทันแถวตอนเช้า','🎐 ใบเซียมซี: ข้าวโรงอาหารอร่อยทั้งสัปดาห์','🎐 ใบเซียมซี: ชีทสรุปมาทันเวลา','🎐 ใบเซียมซี: ปีนี้โชคดี เรื่องเรียนราบรื่น','🎐 ใบเซียมซี: ได้เกรดเกินคาด'];
const LK_LINE=['อ่านหนังสือด้วยกันชัวร์','ขนของลงเรือได้ทั้งลำ','เข้าแถวตรงกันเป๊ะ','คุยกันจนกระทงลอยไปถึงทะเล','ทำงานกลุ่มเสร็จก่อนเดดไลน์'];
const KRA={i:RGP.length,name:'กระทงยักษ์',s:[4.5,4.5,4.5,4.5,4.5],rar:3,npc:1,cat:'บอส',notes:{pros:['🪷 บอสคืนลอยกระทง'],cons:['ลอยตามน้ำ']},img:'data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 300"><rect width="240" height="300" fill="#0b1e3f"/><circle cx="185" cy="60" r="34" fill="#fef3c7"/><rect y="215" width="240" height="85" fill="#1e3a8a"/><path d="M30 215 Q120 270 210 215 Z" fill="#65a30d"/><path d="M60 215 L80 170 L100 215 M100 215 L120 160 L140 215 M140 215 L160 170 L180 215" fill="#f9a8d4" stroke="#be185d" stroke-width="3"/><rect x="114" y="120" width="12" height="45" fill="#fde68a"/><path d="M120 92 Q130 108 120 120 Q110 108 120 92 Z" fill="#f59e0b"/></svg>'),ov:4.5};
RGP.push(KRA);
try{BR_K[KRA.name]={t:'Loy Krathong',wp:{n:'เทียนหมุน',ic:'🕯️',k:'orbit',d:14,c:4},ab:{n:'คลื่นน้ำ',ic:'🌊',cd:6,e:{wave:[30,120],slow:1.5}},ul:{n:'พลุลอยกระทง',ic:'🎆',e:{nuke:110,confuse:1.5,shield:100}}};BR_HP[KRA.name]=1000}catch(e){console.warn('kra',e)}
if(lkOn()){BR_MAPS.river={n:'ริมน้ำลอยกระทง',ic:'🪷',bg:'#1e3a5f',d:'🌊 แม่น้ำกลางสนาม ลงไปเดินช้าลง · 🪷 แตะกระทงฟื้น 40 · 🎆 พลุตกทุก 20 วินาที'}}
{const _dt=dToday;dToday=function(){const T=_dt();if(T.key==='2026-11-24'&&!T.elect)return {key:T.key,seed:T.seed,boss:KRA.i,map:BR_MAPS.river?'river':'pool',buffs:['heal','ult','spd'],loy:1};return T}}
{const _ms=brMapStep;brMapStep=function(B,dt){_ms(B,dt);if(B.map!=='river')return;try{lkRiverStep(B,dt)}catch(e){}}}
function lkRiverStep(B,dt){const W=BR_W,y0=W*.43,y1=W*.57,L=B.f.filter(f=>f.hp>0&&!f.bench);
 if(!B.lkI){B.lkI=1;B.lkK=[0,1,2].map(j=>({x:j*W/3,y:y0+(y1-y0)*(.3+.4*Math.random()),cd:0}));B.lkFw=[];B.lkFT=20}
 L.forEach(f=>{f.inPool=f.y>y0&&f.y<y1});
 B.lkK.forEach(k=>{k.x+=28*dt;if(k.x>W+20)k.x=-20;if(k.cd>0){k.cd-=dt;return}const g=L.find(f=>Math.hypot(f.x-k.x,f.y-k.y)<f.r+14);if(g){brHeal(g,40);k.cd=6;brPop(k.x,k.y-18,'🪷 +40','#86efac',15)}});
 B.lkFT-=dt;if(B.lkFT<=0){B.lkFT=20;brBan('🎆 พลุลอยกระทง!','#f9a8d4');for(let i=0;i<3;i++){const t=rgPick(L);if(t)B.lkFw.push({x:Math.max(30,Math.min(W-30,t.x+(Math.random()-.5)*90)),y:Math.max(30,Math.min(W-30,t.y+(Math.random()-.5)*90)),t:1.3})}}
 B.lkFw=B.lkFw.filter(z=>{z.t-=dt;if(z.t>0)return true;B.booms.push({x:z.x,y:z.y,r:50,life:.4});brPop(z.x,z.y,'🎆','#fff',28);B.shake=.25;L.forEach(f=>{if(Math.hypot(f.x-z.x,f.y-z.y)<50+f.r&&!f.st.inv)brDmg(f,f,50,'self')});return false})}
{const _dd=domDraw;domDraw=function(x,B){if(B.map==='river'){try{lkRiverDraw(x,B)}catch(e){}}return _dd(x,B)}}
function lkRiverDraw(x,B){const W=BR_W,y0=W*.43,y1=W*.57,t=B.time;x.save();x.fillStyle='rgba(254,243,199,.9)';x.beginPath();x.arc(W*.82,W*.12,22,0,6.28);x.fill();
 const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#1d4ed8');g.addColorStop(1,'#1e3a8a');x.fillStyle=g;x.fillRect(0,y0,W,y1-y0);x.strokeStyle='rgba(191,219,254,.35)';x.lineWidth=1.5;for(let r=0;r<3;r++){x.beginPath();for(let i=0;i<=W;i+=8){const yy=y0+(y1-y0)*(.25+.25*r)+Math.sin(i*.05+t*2+r)*2;i?x.lineTo(i,yy):x.moveTo(i,yy)}x.stroke()}
 x.font='20px sans-serif';x.textAlign='center';x.textBaseline='middle';(B.lkK||[]).forEach(k=>{x.globalAlpha=k.cd>0?.3:1;x.fillText('🪷',k.x,k.y+Math.sin(t*2+k.x)*1.5);if(k.cd<=0){x.fillStyle='rgba(253,224,71,.35)';x.beginPath();x.arc(k.x,k.y-6,8+Math.sin(t*6)*1.5,0,6.28);x.fill()}});x.globalAlpha=1;
 (B.lkFw||[]).forEach(z=>{x.strokeStyle='rgba(249,168,212,.9)';x.setLineDash([4,4]);x.lineWidth=2;x.beginPath();x.arc(z.x,z.y,50*(1-z.t/1.3*.4),0,6.28);x.stroke();x.setLineDash([])});x.restore()}
/* menu look + krathong maker */
function lkCss(){if(document.getElementById('lkCss'))return;const s=document.createElement('style');s.id='lkCss';s.textContent=`
#lkBan{display:flex;align-items:center;gap:10px;margin:8px 12px 0;padding:9px 12px;border-radius:14px;background:linear-gradient(120deg,#0b1e3f,#1e3a8a);color:#fef3c7;border:2px solid #fcd34d}
#lkBan .mo{flex:none;width:38px;height:38px;border-radius:50%;background:radial-gradient(circle at 38% 35%,#fffbeb,#fde68a 60%,#f59e0b);box-shadow:0 0 18px 4px rgba(253,224,71,.55)}#lkBan .t{display:flex;flex-direction:column;line-height:1.3;flex:1}#lkBan small{font-size:.8em;color:#fde68a}
#lkBan button{background:#fcd34d;color:#0b1e3f;border:0;border-radius:10px;padding:8px 10px;font-weight:700;font:inherit;font-weight:700}
#lkRiv{position:fixed;left:0;right:0;bottom:0;height:46px;pointer-events:none;z-index:1;overflow:hidden}
#lkRiv i{position:absolute;bottom:6px;font-style:normal;font-size:20px;animation:lkF linear infinite;left:-30px}
#lkRiv i.up{animation-name:lkB;pointer-events:auto;cursor:pointer;filter:grayscale(.6) brightness(.8)}
@keyframes lkF{from{transform:translateX(0)}to{transform:translateX(calc(100vw + 60px))}}
@keyframes lkB{from{transform:translateX(calc(100vw + 60px))}to{transform:translateX(0)}}
#lkMoon{position:fixed;top:10px;right:12px;width:30px;height:30px;border-radius:50%;background:#fef3c7;box-shadow:0 0 22px #fde68a;pointer-events:none;z-index:1;opacity:.85}
.lk-ov{position:fixed;inset:0;z-index:9000;background:rgba(5,12,30,.92);color:#f8fafc;overflow:auto;padding:16px 14px 40px}
.lk-ov h3{margin:4px 0 10px;color:#fde68a}.lk-ov .x{position:absolute;top:10px;right:12px;background:none;border:0;color:#fff;font-size:22px}
.lk-row{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 12px}.lk-row button{flex:1;min-width:70px;padding:10px 6px;border-radius:12px;border:2px solid #334155;background:#0f172a;color:#fff;font:inherit}
.lk-row button.on{border-color:#fcd34d;background:#1e3a8a}
.lk-ov input,.lk-ov select{width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid #475569;background:#0f172a;color:#fff;font:inherit;margin:4px 0 10px}
.lk-go{width:100%;padding:12px;border-radius:12px;border:0;background:#fcd34d;color:#0b1e3f;font:inherit;font-weight:700;font-size:1.05em}
.lk-res{margin-top:12px;padding:12px;border-radius:12px;background:#111c3a;border:1px solid #fcd34d;line-height:1.5}
.lk-wall{position:relative;height:300px;border-radius:14px;overflow:hidden;background:linear-gradient(#0b1e3f 0 35%,#1e3a8a 35%);margin-top:8px}
.lk-wall .k{position:absolute;font-size:22px;cursor:pointer;animation:lkW linear infinite;background:none;border:0;color:inherit;padding:0}
@keyframes lkW{from{left:-40px}to{left:calc(100% + 10px)}}
.lk-note{font-size:.85em;color:#cbd5e1;margin:6px 0}.lk-card{margin-top:8px;padding:10px;border-radius:10px;background:#0f172a;border:1px solid #334155;line-height:1.45}
.lk-card small{color:#94a3b8}.lk-del{margin-left:8px;background:#7f1d1d;color:#fff;border:0;border-radius:8px;padding:2px 8px}
.lk-float{font-size:56px;text-align:center;animation:lkGo 2.4s ease-in forwards}@keyframes lkGo{0%{transform:translate(0,0);opacity:1}100%{transform:translate(60vw,-10px) scale(.4);opacity:0}}
@media (prefers-reduced-motion:reduce){#lkRiv i,.lk-wall .k,.lk-float{animation:none!important}}`;document.head.appendChild(s)}
function lkSetup(){if(!lkOn())return;lkCss();document.body.classList.add('loyk');
 if(!document.getElementById('lkBan')){const d=document.createElement('div');d.id='lkBan';d.innerHTML='<span class="mo" aria-hidden="true"></span><span class="t"><b>🪷 ลอยกระทง 2569</b><small>คืนนี้ถึงเที่ยงคืน · แมพริมน้ำ + บอสกระทงยักษ์</small></span><button type="button">ลอยกระทง</button>';d.querySelector('button').onclick=lkOpen;const h=document.getElementById('annBan')||document.querySelector('header');h&&h.after(d)}
 if(!document.getElementById('lkRiv')){const r=document.createElement('div');r.id='lkRiv';r.setAttribute('aria-hidden','true');const E=['🪷','🪷','🕯️','🪷','🌸'];for(let i=0;i<6;i++){const k=document.createElement('i');k.textContent=E[i%E.length];k.style.animationDuration=(22+i*5)+'s';k.style.animationDelay=(-i*6)+'s';r.appendChild(k)}
  let up=false;try{up=hdDay()>=1&&!hdOff()&&Math.random()<.08}catch(e){}if(up){const k=document.createElement('i');k.className='up';k.textContent='🪷';k.style.animationDuration='40s';k.onclick=()=>{k.remove();const n=document.createElement('div');n.className='lk-ov';n.style.background='rgba(0,0,0,.94)';n.style.display='flex';n.style.alignItems='center';n.style.justifyContent='center';const p=document.createElement('p');p.style.cssText='font-family:monospace;color:#d1d5db;font-size:15px';p.textContent='ฝากหาเราด้วย — P.';n.appendChild(p);n.onclick=()=>n.remove();document.body.appendChild(n)};r.appendChild(k)}
  document.body.appendChild(r)}}
let LK_DB=null,LK_U=null,LK_UID=null,LK_WALL=[],LK_SUB=null,LK_RO=false,LK_ERR='';
async function lkInit(){try{LK_DB=await claude.use('db');LK_U=await claude.use('user');if(LK_U)LK_UID=await LK_U.id();if(LK_U){const c=await LK_U.can('data.write');if(c===false)LK_RO=true}}catch(e){LK_DB=null}
 if(!LK_DB)return;let tm=setTimeout(()=>{LK_ERR='ยังเชื่อมต่อกำแพงไม่ได้';lkWallRender()},10000);
 LK_SUB=LK_DB.collection('krathong').orderBy('t','desc').limit(80).onSnapshot(s=>{if(!s.metadata.fromCache){clearTimeout(tm);LK_ERR=''}LK_WALL=s.docs.filter(d=>d.exists).map(d=>({id:d.id,...d.data()}));lkWallRender()},e=>{clearTimeout(tm);LK_ERR='กำแพงใช้ไม่ได้ตอนนี้';lkWallRender()})}
function lkMine(){try{return JSON.parse(localStorage.getItem('lkMine')||'null')}catch(e){return null}}
function lkPair(p,q){const s=p.s.map((v,i)=>v+q.s[i]),i=s.indexOf(Math.max(...s));return `${LABELS[i]} รวมกัน ${s[i].toFixed(1)} · คืนนี้${LK_LINE[i]}`}
let LK_IN=0;function lkOpen(){if(document.querySelector('.lk-ov'))return;if(!LK_IN){LK_IN=1;lkInit()}const o=document.createElement('div');o.className='lk-ov';o.setAttribute('role','dialog');
 const pool=(()=>{try{return ALLP().filter(p=>!p.npc)}catch(e){return PEOPLE}})();const mine=lkMine();let st=(mine&&mine.st)||'leaf';
 o.innerHTML=`<button class="x" type="button" aria-label="ปิด">✕</button><h3>🪷 ลอยกระทง 2569</h3>
 <div class="lk-note">เลือกแบบกระทง</div><div class="lk-row" id="lkSt"></div>
 <label class="lk-note" for="lkNk">ชื่อเล่น (โชว์บนกำแพง)</label><input id="lkNk" maxlength="20">
 <label class="lk-note" for="lkWs">คำอธิษฐาน (สูงสุด 60 ตัวอักษร)</label><input id="lkWs" maxlength="60">
 <label class="lk-note" for="lkWt">ลอยกับใคร</label><select id="lkWt"></select>
 <button class="lk-go" type="button" id="lkGo">🪷 ลอยเลย</button><div id="lkRes"></div>
 <h3 style="margin-top:20px">🌊 กำแพงกระทง</h3><div class="lk-note" id="lkInfo"></div><div class="lk-wall" id="lkWall"></div><div id="lkList"></div>`;
 document.body.appendChild(o);o.querySelector('.x').onclick=()=>o.remove();
 const sb=o.querySelector('#lkSt');LK_ST.forEach(([k,ic,n])=>{const b=document.createElement('button');b.type='button';b.textContent=ic+' '+n;b.className=k===st?'on':'';b.onclick=()=>{st=k;sb.querySelectorAll('button').forEach(x=>x.className='');b.className='on'};sb.appendChild(b)});
 const sel=o.querySelector('#lkWt');pool.forEach(p=>{const op=document.createElement('option');op.value=p.name;op.textContent=p.name;sel.appendChild(op)});
 if(mine){o.querySelector('#lkNk').value=mine.nick||'';o.querySelector('#lkWs').value=mine.wish||'';if(mine.with)sel.value=mine.with}
 o.querySelector('#lkGo').onclick=async()=>{const nick=o.querySelector('#lkNk').value.trim().slice(0,20)||'ไม่ระบุชื่อ',wish=o.querySelector('#lkWs').value.trim().slice(0,60),w=sel.value,q=pool.find(p=>p.name===w),me=(()=>{try{return hxMe()}catch(e){return PEOPLE[0]}})();
  const rec={nick,wish,st,with:w,t:Date.now()};try{localStorage.setItem('lkMine',JSON.stringify(rec));achSet('achLoy',1);achCheck()}catch(e){}
  const res=o.querySelector('#lkRes');res.innerHTML='';const fl=document.createElement('div');fl.className='lk-float';fl.textContent=(LK_ST.find(x=>x[0]===st)||LK_ST[0])[1]+'🕯️';res.appendChild(fl);
  const box=document.createElement('div');box.className='lk-res';const l1=document.createElement('div');l1.textContent=q?`🤝 ลอยกับ ${nm1(q.name)} · ${lkPair(me&&me.s?me:PEOPLE[0],q)}`:'';const l2=document.createElement('div');l2.textContent=rgPick(LK_FORT);const l3=document.createElement('div');l3.className='lk-note';box.append(l1,l2,l3);setTimeout(()=>res.appendChild(box),HD_RM?0:1600);
  if(LK_DB&&LK_UID&&!LK_RO){try{await LK_DB.doc('krathong/'+LK_UID).set(rec);l3.textContent='✅ ขึ้นกำแพงแล้ว'}catch(e){LK_RO=true;l3.textContent='🔒 ลอยในเครื่องคุณเท่านั้น (ต้องได้สิทธิ์ "can interact" ถึงจะขึ้นกำแพง)'}}else l3.textContent=LK_DB?'🔒 ลอยในเครื่องคุณเท่านั้น (ต้องได้สิทธิ์ "can interact" ถึงจะขึ้นกำแพง)':'📱 ลอยในเครื่องคุณ (ล็อกอิน Claude เพื่อดูกำแพงรวม)'};
 lkWallRender()}
function lkWallRender(){const o=document.querySelector('.lk-ov');if(!o)return;const W=o.querySelector('#lkWall'),Li=o.querySelector('#lkList'),inf=o.querySelector('#lkInfo');W.innerHTML='';Li.innerHTML='';
 const own=LK_U&&LK_U.isOwner&&LK_U.isOwner();let list=LK_WALL.slice();const mine=lkMine();if(!LK_DB&&mine)list=[{id:'me',...mine}];
 inf.textContent=LK_ERR||(LK_DB?`${list.length} กระทงบนแม่น้ำ · แตะกระทงเพื่ออ่านคำอธิษฐาน`:'ล็อกอิน Claude เพื่อดูกำแพงรวมของทุกคน');
 if(!list.length){const p=document.createElement('div');p.className='lk-note';p.style.cssText='position:absolute;inset:auto 0 40% 0;text-align:center';p.textContent='ยังไม่มีกระทง ลอยเป็นคนแรกเลย';W.appendChild(p)}
 const show=k=>{Li.innerHTML='';const c=document.createElement('div');c.className='lk-card';const b=document.createElement('b');b.textContent=`${(LK_ST.find(x=>x[0]===k.st)||LK_ST[0])[1]} ${String(k.nick||'ไม่ระบุชื่อ')}`;const w=document.createElement('div');w.textContent=String(k.wish||'—');const s=document.createElement('small');s.textContent=k.with?`ลอยกับ ${nm1(String(k.with))}`:'';c.append(b,w,s);
  if(own&&k.id!=='me'){const d=document.createElement('button');d.type='button';d.className='lk-del';d.textContent='🗑️';d.onclick=async()=>{try{await LK_DB.doc('krathong/'+k.id).delete()}catch(e){d.textContent='ลบไม่ได้'}};b.appendChild(d)}Li.appendChild(c)};
 list.slice(0,40).forEach((k,i)=>{const e=document.createElement('button');e.type='button';e.className='k';e.textContent=(LK_ST.find(x=>x[0]===k.st)||LK_ST[0])[1];e.setAttribute('aria-label',String(k.nick||'กระทง'));e.style.top=(40+(i*37)%52)+'%';e.style.animationDuration=(18+(i*7)%16)+'s';e.style.animationDelay=(-(i*5.3)%30)+'s';e.onclick=()=>show(k);W.appendChild(e)})}
if(lkOn()||achGet('achLoy',0))ACH.push(['loy','🪷','ลอยแล้ว','ลอยกระทงคืนลอยกระทง 2569',()=>[achGet('achLoy',0)?1:0,1]]);
if(lkOn()){addEventListener('DOMContentLoaded',()=>{try{lkSetup()}catch(e){console.warn('lk',e)}})}
