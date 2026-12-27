/* brx_modes.js — PCM GAME · Brawl modes + command layer
   • tactical orders + manual ult (team A) · 13 scorestreaks · hidden enemy info (UAV reveals)
   • modes: ปะทะ · S&D · ยึดพื้นที่ · จุดร้อน · ยึดธง · คุ้มกัน · ไล่ล่า · ตัวเป้า · กันชน · ยืนหยัดคนสุดท้าย · สุ่มชุด · จัดอันดับ
   • moving map: หอนาฬิกา (clock tower) */
(()=>{
const X=window.BRX;if(!X)return;
const LSg=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}};
const LSs=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=(a,b)=>a+Math.random()*(b-a),PICK=a=>a[Math.floor(Math.random()*a.length)];
const hyp=Math.hypot;

/* ============ data ============ */
const MODES=[
 {k:'brawl',n:'ปะทะ',ic:'⚔️',d:'แบบเดิม · ทีมผลัดกันลงทีละคน · ฝั่งที่เหลือคนสุดท้ายชนะ',sz:[1,2,3]},
 {k:'sd',n:'ค้นหาและทำลาย',ic:'💣',d:'ชีวิตเดียว · ฝ่ายบุกวางหีบระเบิดที่จุด A หรือ B · ฝ่ายรับกู้ (7 วิ) · ชนะ 4 รอบก่อน · สลับฝั่งหลังรอบ 3',sz:[2,3],sim:1,round:1,win:4},
 {k:'dom',n:'ยึดพื้นที่',ic:'🚩',d:'ยึดจุด A B C · จุดละ 1 แต้ม/วิ · เกิดใหม่ 5 วิ · ถึง 100 ชนะ',sz:[2,3],sim:1,resp:5,goal:100},
 {k:'hp',n:'จุดร้อน',ic:'📍',d:'โซนเดียวย้ายทุก 30 วิ · ยืนในโซนคนเดียวได้แต้ม · ถึง 60 ชนะ',sz:[2,3],sim:1,resp:5,goal:60},
 {k:'ctf',n:'ยึดธง',ic:'🏳️',d:'ขโมยธงหน่วยศัตรูกลับฐาน (ธงตัวเองต้องอยู่ที่ฐาน) · 3 ธงชนะ',sz:[2,3],sim:1,resp:6,goal:3},
 {k:'esc',n:'คุ้มกัน',ic:'🛏️',d:'ทีม A เข็นเปลถึงปลายทางใน 120 วิ · ทีม B ขวาง · มีคนอีกฝั่งใกล้เปล = เปลหยุด',sz:[2,3],sim:1,resp:6},
 {k:'kc',n:'ไล่ล่า',ic:'🏷️',d:'ล้มศัตรูแล้วเก็บป้ายชื่อเพื่อได้แต้ม · เก็บป้ายเพื่อนเพื่อกันแต้ม · 10 ป้ายชนะ',sz:[2,3],sim:1,resp:4,goal:10},
 {k:'vip',n:'ตัวเป้า',ic:'🎖️',d:'คนแรกของทีมเป็นหัวหน้า HP ×2 แต่โจมตีไม่ได้ · ล้มหัวหน้าศัตรูชนะ',sz:[2,3],sim:1,resp:6},
 {k:'gf',n:'กันชน',ic:'🔫',d:'2v2 ชีวิตเดียว · ทุกคนได้อาวุธเดียวกันแบบสุ่มทุกรอบ · ชนะ 6 รอบก่อน',sz:[2],sim:1,round:1,win:6},
 {k:'ls',n:'ยืนหยัดคนสุดท้าย',ic:'🗿',d:'3v3 พร้อมกัน · คนสุดท้ายของฝั่งกลายเป็นมินิบอส ดาเมจ ×2',sz:[3],sim:1},
 {k:'ar',n:'สุ่มชุด',ic:'🎲',d:'3v3 พร้อมกัน · สุ่มตัว เพิร์ก และสตรีคให้ทุกแมตช์',sz:[3],sim:1},
 {k:'rk',n:'จัดอันดับ',ic:'🏅',d:'สุ่ม S&D หรือยึดพื้นที่ กับทีม AI สุ่ม · ชนะ +25 แต้มยศ · แพ้ −15',sz:[3],sim:1}];
const MOD=k=>MODES.find(m=>m.k===k)||MODES[0];
const STREAKS=[
 {k:'uav',n:'UAV โดรนลาดตระเวน',ic:'📡',c:3,d:'เห็นคูลดาวน์ อัลติ และเพิร์กของศัตรู 8 วิ'},
 {k:'smoke',n:'ม่านควัน',ic:'🌫️',c:3,d:'วางควันรอบทีม ศัตรูยิงพลาด 30% ใส่คนในควัน 6 วิ'},
 {k:'cuav',n:'ตัดสัญญาณ',ic:'📵',c:4,d:'ศัตรูหยุดเก็บแต้มสตรีคและใช้ UAV ไม่ได้ 8 วิ'},
 {k:'drop',n:'เสบียงทางอากาศ',ic:'🪂',c:4,d:'ทิ้งกล่องกลางสนาม เพื่อนที่เก็บได้ฟื้น HP 20%'},
 {k:'armor',n:'เติมเกราะ',ic:'🛡️',c:4,d:'ทั้งทีมได้โล่ 120'},
 {k:'mortar',n:'ปืนครก',ic:'💥',c:5,d:'3 วงเตือนรอบศัตรู แล้วระเบิดวงละ 90'},
 {k:'k9',n:'สุนัขทหาร K9',ic:'🐕',c:6,d:'สุนัขไล่กัดศัตรู 10 วิ ทำให้ช้า 8/วิ'},
 {k:'sentry',n:'ป้อมปืนอัตโนมัติ',ic:'🔫',c:6,d:'ตั้งป้อมยิงศัตรูในระยะ 15 วิ'},
 {k:'medevac',n:'เฮลิคอปเตอร์พยาบาล',ic:'🚁',c:7,d:'ทั้งทีมฟื้น 3%/วิ 8 วิ · โหมดเกิดใหม่: เพื่อนที่ล้มกลับมาทันที'},
 {k:'air',n:'โจมตีทางอากาศ',ic:'✈️',c:8,d:'เส้นเตือนพาดสนาม แล้วระเบิดตามแนว 180'},
 {k:'emp',n:'EMP',ic:'⚡',c:9,d:'6 วิ: ศัตรูดาเมจ −50% ใช้สกิล/อัลติไม่ได้ · ลบสตรีคและสิ่งที่ศัตรูเรียกออกมาทั้งหมด · แต้มสตรีคศัตรูเป็นศูนย์'},
 {k:'attn',n:'แถวตรง!',ic:'📢',c:10,d:'ผู้บังคับบัญชาเรียกแถว ศัตรูทุกคนนิ่ง 2 วิ'},
 {k:'pen',n:'ปากกาแดงของ Grader',ic:'🖋️',c:12,d:'ศัตรูทุกคนรับดาเมจ +25% 8 วิ · ลับ: ชนะด้วยรัญชน์ 1 ครั้งเพื่อปลดล็อก',sec:1}];
const RANKS=['พลทหาร','สิบตรี','สิบโท','สิบเอก','จ่าสิบตรี','จ่าสิบโท','จ่าสิบเอก','ร้อยตรี','ร้อยโท','ร้อยเอก','พันตรี','พันโท','พันเอก','พลตรี','พลโท','พลเอก'];
const rankOf=rp=>{const i=Math.min(RANKS.length-1,Math.floor(rp/100));return {i,n:RANKS[i],p:rp%100,rp}};
const penOK=()=>{try{return Object.keys(brWins()).some(n=>/^รัญชน์ เทวา/.test(n)&&brWins()[n]>0)}catch(e){return false}};

/* settings */
const on=(k,d='1')=>LSg(k,d)!=='0';
let MODE=LSg('brMode','brawl');if(!MODES.some(m=>m.k===MODE))MODE='brawl';
let SEL=(()=>{try{const a=JSON.parse(LSg('brStreaks','[0,5,9]'));return Array.isArray(a)&&a.length?a.slice(0,3):[0,5,9]}catch(e){return [0,5,9]}})();
/* dev console: Realism "unlock all" */const devAll=()=>!!(window.DEV&&DEV.on&&DEV.flags&&DEV.flags.rlAll);
const stkOK=j=>STREAKS[j]&&(!STREAKS[j].sec||penOK()||devAll());
function setStreaks(a){SEL=a.filter(stkOK).slice(0,3).sort((x,y)=>STREAKS[x].c-STREAKS[y].c);LSs('brStreaks',JSON.stringify(SEL))}
let RP=+LSg('brRP','0')||0;
const SER={};/* round series state */

/* ============ map: หอนาฬิกา (moving) ============ */
BR_MAPS.clock={n:'หอนาฬิกา',ic:'🕰️',bg:'#2a2118',sz:540,d:'⚙️ เข็มนาฬิกา 2 เข็มหมุนกวาด ชนแล้วกระเด็น · กำแพงเฟืองเลื่อนไปมาบังกระสุน · สายพานบนล่างพาไหล · ลูกตุ้มทุบตามแถวที่เตือน · ทุก 20 วิ เวลาย้อนกลับ ทุกคนกลับไปตำแหน่งเมื่อ 4 วิก่อน'};
try{Object.assign(BRX_DATA.LORE,{clock:['หอนาฬิกาเก่า','หอนาฬิกาบนตึกบัญชาการที่หยุดเดินมาหลายปี จนวันหนึ่งมันเริ่มเดินอีกครั้ง และไม่ยอมเดินตรงเวลาอีกเลย','เฟืองทุกตัวยังหมุน เข็มยังกวาด และทุกยี่สิบวินาทีเวลาจะกระตุกถอยหลัง ใครอยู่ที่นี่นานพอจะเริ่มจำไม่ได้ว่าตัวเองมาถึงตอนไหน']});BRX_DATA.HZ.clock=3;BRX_DATA.CV.clock=2}catch(e){}
function clockInit(B){const W=BR_W;B.xclk={hands:[{a:0,v:.35,L:W*.36},{a:2,v:-.95,L:W*.24}],walls:[{ax:'x',c:W*.27,y:W*.27,amp:W*.22,ph:0,w:120,h:22},{ax:'x',c:W*.73,y:W*.73,amp:W*.22,ph:3,w:120,h:22},{ax:'y',c:W*.27,x:W*.78,amp:W*.2,ph:1.5,w:22,h:120},{ax:'y',c:W*.73,x:W*.22,amp:W*.2,ph:4.5,w:22,h:120}],belts:[{y:W*.07,d:1},{y:W*.93,d:-1}],pend:null,pT:9,rwT:20,hist:[],hT:0,cd:new Map()};
 B.xclk.walls.forEach(o=>{o.mv=1;if(o.ax==='x')o.x=o.c+Math.sin(o.ph)*o.amp;else o.y=o.c+Math.sin(o.ph)*o.amp;B.obs.push(o)})}
function clockStep(B,dt){const C=B.xclk,W=BR_W,L=B.f.filter(f=>f.hp>0&&!f.bench&&!f.off);
 C.hands.forEach(h=>h.a+=h.v*dt);C.walls.forEach(o=>{o.ph+=dt*.6;if(o.ax==='x'){o.x=o.c+Math.sin(o.ph)*o.amp}else{o.y=o.c+Math.sin(o.ph)*o.amp}});
 L.forEach(f=>{C.belts.forEach(b=>{if(Math.abs(f.y-b.y)<34)f.x=Math.max(f.r,Math.min(W-f.r,f.x+b.d*70*dt))});
  C.hands.forEach((h,j)=>{const ex=W/2+Math.cos(h.a)*h.L,ey=W/2+Math.sin(h.a)*h.L,dx=ex-W/2,dy=ey-W/2,l2=dx*dx+dy*dy,t=Math.max(0,Math.min(1,((f.x-W/2)*dx+(f.y-W/2)*dy)/l2)),px=W/2+dx*t,py=W/2+dy*t,d=hyp(f.x-px,f.y-py);
   if(d<f.r+8&&t>.12){const k=f.p.name+j;if((C.cd.get(k)||0)<B.time){C.cd.set(k,B.time+.7);const nx=-Math.sin(h.a)*Math.sign(h.v),ny=Math.cos(h.a)*Math.sign(h.v);f.x=Math.max(f.r,Math.min(W-f.r,f.x+nx*40));f.y=Math.max(f.r,Math.min(W-f.r,f.y+ny*40));f.st.dash=Math.max(f.st.dash||0,.4);brDmg(f,f,14,'self');brPop(f.x,f.y-f.r-14,'🕰️','#fde68a',16)}}})});
 C.pT-=dt;if(C.pT<=0&&!C.pend){C.pend={y:R(W*.2,W*.8),w:1.4};C.pT=11}
 if(C.pend){C.pend.w-=dt;if(C.pend.w<=0){const y=C.pend.y;L.forEach(f=>{if(Math.abs(f.y-y)<46){brDmg(f,f,70,'self');f.y=Math.max(f.r,Math.min(W-f.r,f.y+(f.y<y?-60:60)));brPop(f.x,f.y-f.r-20,'🔔 -70','#fca5a5',18)}});B.shake=.6;C.pend=null;try{snd('big')}catch(e){}}}
 C.hT-=dt;if(C.hT<=0){C.hT=.25;C.hist.push(L.map(f=>[f,f.x,f.y]));if(C.hist.length>16)C.hist.shift()}
 C.rwT-=dt;if(C.rwT<=0){C.rwT=20;const old=C.hist[0];if(old){old.forEach(([f,x,y])=>{if(f.hp>0){f.x=x;f.y=y}});brBan('⏪ เวลาย้อนกลับ 4 วิ!','#c4b5fd');B.shake=.4}}}
function clockDraw(x,B){const C=B.xclk,W=BR_W;x.save();x.strokeStyle='rgba(253,230,138,.18)';x.lineWidth=3;x.beginPath();x.arc(W/2,W/2,W*.38,0,6.28);x.stroke();
 for(let i=0;i<12;i++){const a=i/12*6.28;x.beginPath();x.moveTo(W/2+Math.cos(a)*W*.35,W/2+Math.sin(a)*W*.35);x.lineTo(W/2+Math.cos(a)*W*.38,W/2+Math.sin(a)*W*.38);x.stroke()}
 C.belts.forEach(b=>{x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,b.y-30,W,60);x.fillStyle='rgba(253,230,138,.35)';x.font='bold 18px sans-serif';x.textAlign='center';x.textBaseline='middle';for(let i=0;i<9;i++){const xx=((i*W/9+b.d*B.time*70)%W+W)%W;x.fillText(b.d>0?'»':'«',xx,b.y)}});
 C.walls.forEach(o=>{x.fillStyle='#5b4a33';x.fillRect(o.x-o.w/2,o.y-o.h/2,o.w,o.h);x.strokeStyle='#d6b370';x.lineWidth=2;x.strokeRect(o.x-o.w/2,o.y-o.h/2,o.w,o.h);x.fillStyle='#d6b370';x.font='16px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('⚙️',o.x,o.y)});
 C.hands.forEach((h,j)=>{x.strokeStyle=j?'#e5e7eb':'#fbbf24';x.lineWidth=j?8:11;x.lineCap='round';x.beginPath();x.moveTo(W/2,W/2);x.lineTo(W/2+Math.cos(h.a)*h.L,W/2+Math.sin(h.a)*h.L);x.stroke()});
 x.fillStyle='#fbbf24';x.beginPath();x.arc(W/2,W/2,12,0,6.28);x.fill();
 if(C.pend){x.fillStyle=`rgba(239,68,68,${.18+.15*Math.sin(B.time*16)})`;x.fillRect(0,C.pend.y-46,W,92);x.font='26px sans-serif';x.fillText('🔔',24,C.pend.y)}
 if(C.rwT<3){x.fillStyle=`rgba(167,139,250,${.12*(3-C.rwT)})`;x.fillRect(0,0,W,W)}
 x.restore()}
const _mi=brMapInit;brMapInit=function(B,k){const r=_mi.apply(this,arguments);try{if(k==='clock')clockInit(B);else B.xclk=null}catch(e){}return r};

/* ============ ไฟดับ: ambient dark · real blackout · Sonar Pulse ============ */
let WK_AUD=null;function wkSound(vol){try{if(LSg('a49sfx','1')==='0')return;if(!WK_AUD){WK_AUD=new Audio('audio/wink.mp3');WK_AUD.preload='auto'}const a=WK_AUD.cloneNode();a.volume=Math.max(0,Math.min(1,(+LSg('a49sfxv','.7')||.7)*vol));a.play().catch(()=>{})}catch(e){}}
function darkStep(B,dt){if(B.map!=='dark')return;const W=BR_W;B.wink=B.wink||{ch:[0,0],dark:false,waves:[],ai:0};const K=B.wink,dk=B.darkT>0;
 if(dk&&!K.dark){K.ch=[1,1];K.ai=R(1.2,2.8)}K.dark=dk;if(!dk)K.ch=[0,0];
 if(dk&&K.ch[1]){K.ai-=dt;if(K.ai<=0)wink(B,1)}if(dk&&K.ch[0]&&!B.cmd){K.ai2=(K.ai2??R(1,2.5))-dt;if(K.ai2<=0){K.ai2=null;wink(B,0)}}
 K.waves=K.waves.filter(w=>{const px=w.x;w.x+=w.d*W/1.3*dt;B.f.forEach(f=>{if(f.s===w.s||f.hp<=0||f.bench)return;const lo=Math.min(px,w.x),hi=Math.max(px,w.x);if(f.x>=lo&&f.x<=hi&&!f.pkSix){f.wk=B.time+(sideHas(B,w.s,q=>q.spec==='rs')?5:2.5);f.wkS=w.s;try{brPop(f.x,f.y-f.r-18,'◉','#67e8f9',16)}catch(e){}}});return w.d>0?w.x<W+170:w.x>-170})}
function wink(B,s){const K=B.wink;if(!K||!K.ch[s]||B.over)return;K.ch[s]=0;if(s===0&&B.cnt)B.cnt.wink++;const W=BR_W,me=alive(B,s)[0];K.waves.push({s,x:s?W:0,d:s?-1:1});wkSound(s?.55:1);if(me)try{brPop(me.x,me.y-me.r-26,'Sonar Pulse',s?'#fca5a5':'#a5f3fc',20)}catch(e){}feed(`📡 ทีม ${s?'B':'A'}: Sonar Pulse`)}
function darkDraw(x,B){if(B.map!=='dark')return;const W=BR_W,K=B.wink||{waves:[]},dk=B.darkT>0,pov=B.cmd;
 if(pov||!dk){const R0=dk?110:170,al=dk?.93:.5;x.save();x.beginPath();x.rect(-10,-10,W+20,W+20);B.f.forEach(f=>{if(f.hp>0&&!f.bench&&(f.s===0||!pov)){const rr=R0*(f.pkHawk?1.4:1);x.moveTo(f.x+rr,f.y);x.arc(f.x,f.y,rr,0,6.28)}});x.clip('evenodd');x.fillStyle=`rgba(2,6,23,${al})`;x.fillRect(-10,-10,W+20,W+20);x.restore()}
 K.waves.forEach(w=>{const L=170,x0=w.d>0?w.x-L:w.x,gr=x.createLinearGradient(w.x-w.d*L,0,w.x,0),c=w.s?['244,63,94','236,72,153','251,113,133']:['139,92,246','59,130,246','34,211,238'];gr.addColorStop(0,`rgba(${c[0]},0)`);gr.addColorStop(.55,`rgba(${c[1]},.32)`);gr.addColorStop(1,`rgba(${c[2]},.85)`);
  x.save();x.globalCompositeOperation='lighter';x.fillStyle=gr;x.fillRect(x0,0,L,W);x.shadowColor=w.s?'#fb7185':'#22d3ee';x.shadowBlur=22;x.fillStyle=w.s?'#ffe4e6':'#ecfeff';x.fillRect(w.x-2.5,0,5,W);x.restore()});
 B.f.forEach(f=>{if(!(f.wk>B.time)||f.hp<=0)return;const a=Math.min(1,(f.wk-B.time)/1.2);x.save();x.globalAlpha=a;x.shadowColor=f.wkS?'#fb7185':'#22d3ee';x.shadowBlur=18;x.strokeStyle=f.wkS?'#fda4af':'#67e8f9';x.lineWidth=3.5;x.beginPath();x.arc(f.x,f.y,f.r+5,0,6.28);x.stroke();
  if(f.img&&f.img.complete){x.beginPath();x.arc(f.x,f.y,f.r,0,6.28);x.clip();x.globalAlpha=a*.85;x.drawImage(f.img,f.x-f.r,f.y-f.r,f.r*2,f.r*2)}x.restore()})}
function uavDraw(x,B){const W=BR_W;B.pings=(B.pings||[]).filter(p=>(p.t-=1/60)>0);x.save();B.pings.forEach(p=>{const k=1-p.t/1.5;x.strokeStyle=p.s?`rgba(248,113,113,${1-k})`:`rgba(250,204,21,${1-k})`;x.lineWidth=2;x.beginPath();x.arc(p.x,p.y,10+k*30,0,6.28);x.stroke();x.fillStyle=p.s?'#f87171':'#facc15';x.beginPath();x.arc(p.x,p.y,4,0,6.28);x.fill()});
 if(B.map!=='dark')B.f.forEach(f=>{if(f.wk>B.time&&f.hp>0){const a=Math.min(1,(f.wk-B.time)/.8);x.globalAlpha=a;x.strokeStyle=f.wkS?'#fda4af':'#67e8f9';x.lineWidth=2.5;x.setLineDash([5,4]);x.beginPath();x.arc(f.x,f.y,f.r+6,0,6.28);x.stroke();x.setLineDash([]);x.globalAlpha=1}});
 x.font='bold 13px sans-serif';x.textAlign='left';x.textBaseline='top';let y=6;[[0,'#facc15','📡 UAV ONLINE'],[1,'#f87171','⚠ UAV ศัตรู']].forEach(([s,c,t])=>{if(B.uav&&B.uav[s]>0){x.fillStyle='rgba(0,0,0,.55)';x.fillRect(6,y,130,20);x.fillStyle=c;x.fillText(`${t} ${Math.ceil(B.uav[s])}s`,10,y+3);y+=24}});
 [[0,'⚡ EMP ใส่ทีมคุณ'],[1,'⚡ EMP ใส่ศัตรู']].forEach(([s,t])=>{if(B.emp&&B.emp[s]>0){x.fillStyle='rgba(0,0,0,.6)';x.fillRect(6,y,150,20);x.fillStyle='#93c5fd';x.fillText(`${t} ${Math.ceil(B.emp[s])}s`,10,y+3);y+=24}});x.restore()}
function empDraw(x,B){if(!B.emp)return;const W=BR_W;x.save();
 if(B.empW){const k=B.empW.t;x.strokeStyle=`rgba(147,197,253,${.8*(1-k)})`;x.lineWidth=6*(1-k)+1;x.beginPath();x.arc(B.empW.x,B.empW.y,k*W*1.2,0,6.28);x.stroke()}
 if(B.emp[0]>0){x.fillStyle='rgba(2,6,23,.5)';x.fillRect(0,0,W,W);x.strokeStyle='rgba(148,163,184,.22)';x.lineWidth=1;for(let i=0;i<40;i++){const y=Math.random()*W;x.beginPath();x.moveTo(0,y);x.lineTo(W,y+R(-4,4));x.stroke()}}
 B.f.forEach(f=>{if(f.hp<=0||f.bench||!(B.emp[f.s]>0))return;x.font='12px sans-serif';x.textAlign='center';x.fillText('⚡',f.x,f.y-f.r-8);x.fillStyle='rgba(15,23,42,.55)';x.beginPath();x.arc(f.x,f.y,f.r+3,0,6.28);x.fill();x.strokeStyle='rgba(147,197,253,.8)';x.lineWidth=1.5;for(let i=0;i<4;i++){const a=Math.random()*6.28;x.beginPath();x.moveTo(f.x+Math.cos(a)*f.r,f.y+Math.sin(a)*f.r);x.lineTo(f.x+Math.cos(a)*(f.r+10),f.y+Math.sin(a)*(f.r+10)+R(-4,4));x.stroke()}});x.restore()}
/* ============ AI movement: nav grid · flow fields · unstick · roles · spacing ============ */
const CELL=18;
function navBuild(B){const W=BR_W,n=Math.ceil(W/CELL),g=new Uint8Array(n*n),pad=14;
 (B.obs||[]).forEach(o=>{if(o.w){const x0=o.x-o.w/2-pad,x1=o.x+o.w/2+pad,y0=o.y-o.h/2-pad,y1=o.y+o.h/2+pad;for(let cy=Math.max(0,Math.floor(y0/CELL));cy<=Math.min(n-1,Math.floor(y1/CELL));cy++)for(let cx=Math.max(0,Math.floor(x0/CELL));cx<=Math.min(n-1,Math.floor(x1/CELL));cx++)g[cy*n+cx]=1}
  else if(o.r){const R=o.r+pad;for(let cy=Math.max(0,Math.floor((o.y-R)/CELL));cy<=Math.min(n-1,Math.floor((o.y+R)/CELL));cy++)for(let cx=Math.max(0,Math.floor((o.x-R)/CELL));cx<=Math.min(n-1,Math.floor((o.x+R)/CELL));cx++)if(hyp(cx*CELL+CELL/2-o.x,cy*CELL+CELL/2-o.y)<R)g[cy*n+cx]=1}});
 B.nav={n,g,t:B.time,ff:new Map()}}
function navOf(B){if(!B.obs||!B.obs.length)return null;if(!B.nav||(B.xclk&&B.time-B.nav.t>.5))navBuild(B);return B.nav}
const NB=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
function flow(B,tx,ty){const N=B.nav,n=N.n,cl=v=>Math.max(0,Math.min(n-1,v)),gx=cl(Math.floor(tx/CELL)),gy=cl(Math.floor(ty/CELL)),key=gy*n+gx;let F=N.ff.get(key);if(F&&B.time-F.t<.6)return F.d;
 const d=new Int16Array(n*n).fill(-1),q=new Int32Array(n*n);let h=0,t=0;d[key]=0;q[t++]=key;
 while(h<t){const c=q[h++],cx=c%n,cy=(c-cx)/n;for(const [ox,oy] of NB){const x=cx+ox,y=cy+oy;if(x<0||y<0||x>=n||y>=n)continue;const k=y*n+x;if(d[k]>=0||N.g[k])continue;if(ox&&oy&&(N.g[cy*n+x]||N.g[y*n+cx]))continue;d[k]=d[c]+1;q[t++]=k}}
 N.ff.set(key,{d,t:B.time});if(N.ff.size>24)N.ff.delete(N.ff.keys().next().value);return d}
function steerDir(B,f,tx,ty){const dx=tx-f.x,dy=ty-f.y,dd=hyp(dx,dy)||1,N=navOf(B);let los=true;try{los=brLos(f.x,f.y,tx,ty)}catch(e){}
 if(!N||los)return [dx/dd,dy/dd];const D=flow(B,tx,ty),n=N.n,cx=Math.max(0,Math.min(n-1,Math.floor(f.x/CELL))),cy=Math.max(0,Math.min(n-1,Math.floor(f.y/CELL)));let bv=D[cy*n+cx],best=null;
 for(const [ox,oy] of NB){const x=cx+ox,y=cy+oy;if(x<0||y<0||x>=n||y>=n)continue;const v=D[y*n+x];if(v>=0&&(bv<0||v<bv)){bv=v;best=[ox,oy]}}
 if(!best)return [dx/dd,dy/dd];const L=hyp(best[0],best[1]);return [best[0]/L,best[1]/L]}
function blocked(B,x,y,r){for(const o of B.obs||[]){if(o.w){if(x>o.x-o.w/2-r*.6&&x<o.x+o.w/2+r*.6&&y>o.y-o.h/2-r*.6&&y<o.y+o.h/2+r*.6)return true}else if(o.r&&hyp(x-o.x,y-o.y)<o.r+r*.6)return true}return false}
function nudge(f,tx,ty,w,dt){const B=BR,dx=tx-f.x,dy=ty-f.y,d=hyp(dx,dy);if(d<6)return d;const [ux,uy]=steerDir(B,f,tx,ty),v=Math.min(BR_SPD0*(f.sp||1)*w*dt,d),nx=Math.max(f.r,Math.min(BR_W-f.r,f.x+ux*v)),ny=Math.max(f.r,Math.min(BR_W-f.r,f.y+uy*v));
 if(!blocked(B,nx,ny,f.r)){f.x=nx;f.y=ny}f.vx+=ux*dt*6;f.vy+=uy*dt*6;return d}
function aiMove(B,dt){const sim=B.M.sim&&B.mode!=='brawl';
 B.f.forEach(f=>{if(f.hp<=0||f.bench||f.off)return;
  /* unstick */
  const S=f.stk||(f.stk={x:f.x,y:f.y,t:0});S.t+=dt;if(S.t>=1){const mv=hyp(f.x-S.x,f.y-S.y);if(mv<10&&(f.goal||f.hadGoal)&&!(f.st&&f.st.frz)){f.side=.7;f.sideA=Math.atan2(f.vy,f.vx)+(Math.random()<.5?1.57:-1.57)}S.x=f.x;S.y=f.y;S.t=0}
  f.hadGoal=!!f.goal;if(f.side>0){f.side-=dt;nudge(f,f.x+Math.cos(f.sideA)*60,f.y+Math.sin(f.sideA)*60,.7,dt);f.goal=null;return}
  if(!sim)return;const pc=isA(f)&&B.cmd&&B.ord!=null;
  /* roles (AI-controlled only) */
  if(!pc&&f.goal&&f.role==='flank'){const b=B.base[f.s],vx=f.goal.x-b.x,vy=f.goal.y-b.y,L=hyp(vx,vy)||1,dg=hyp(f.goal.x-f.x,f.goal.y-f.y);if(dg>110){const sg=f.fi%2?1:-1;f.goal={...f.goal,x:Math.max(30,Math.min(BR_W-30,f.goal.x-vy/L*80*sg)),y:Math.max(30,Math.min(BR_W-30,f.goal.y+vx/L*80*sg))}}}
  if(!pc&&f.role==='sup'){const al=B.f.filter(x=>x.s===f.s&&x!==f&&x.hp>0&&!x.bench).sort((a,b)=>a.hp/a.mx-b.hp/b.mx)[0];if(al&&al.hp<al.mx*.6)f.goal={x:al.x,y:al.y,r:55,w:.6}}
  /* spacing when fighting (no objective) */
  if(!f.goal){const g=brFoe(f);if(g&&g.hp>0){const d=hyp(g.x-f.x,g.y-f.y);let los=true;try{los=brLos(f.x,f.y,g.x,g.y)}catch(e){}
   if(X.statsOf&&!MELEE_K.has(f.w&&f.w.k)){if(d<120)nudge(f,f.x+(f.x-g.x),f.y+(f.y-g.y),.45,dt);else if(!los){const a=Math.atan2(g.y-f.y,g.x-f.x)+1.57*(f.fi%2?1:-1);nudge(f,f.x+Math.cos(a)*50,f.y+Math.sin(a)*50,.45,dt)}else if(d>260)nudge(f,g.x,g.y,.35,dt)}
   else if(d>60)nudge(f,g.x,g.y,.35,dt)}}})}
function freeSpot(B,x,y,r=40){if(!(B.obs||[]).length)return {x,y};for(let rad=0;rad<=200;rad+=12){for(let a=0;a<6.28;a+=rad?0.5:7){const px=x+Math.cos(a)*rad,py=y+Math.sin(a)*rad;if(px<r||py<r||px>BR_W-r||py>BR_W-r)continue;if(!blocked(B,px,py,r*1.6))return {x:px,y:py}}}return {x,y}}
const MELEE_K=new Set(['melee','orbit','aura','trail','pulse','swipe','tether','stand','whip']);
/* ============ helpers ============ */
const sideHas=(B,s,fn)=>B.f.some(f=>f.s===s&&f.hp>0&&fn(f));const cost=(B,s,j)=>Math.max(2,STREAKS[j].c-(sideHas(B,s,f=>f.spec==='s')?1:0));const reveal=(B,f,s,t)=>{if(f.pkSix||f.hp<=0)return;if(s===0&&!(f.wk>B.time)&&B.cnt)B.cnt.rev++;f.wk=Math.max(f.wk||0,B.time+t);f.wkS=s};
const alive=(B,s)=>B.f.filter(f=>f.s===s&&f.hp>0&&!f.bench&&!f.off);
const isA=f=>f.s===0;
function spawnPos(B,f){const n=B.f.filter(x=>x.s===f.s),i=n.indexOf(f),k=n.length,W=BR_W;const bx=B.base?B.base[f.s]:{x:f.s?W*.88:W*.12,y:W/2};return {x:bx.x,y:Math.max(f.r+4,Math.min(W-f.r-4,bx.y+(i-(k-1)/2)*Math.min(90,W*.18)))}}
function revive(B,f){const p=spawnPos(B,f);f.x=p.x;f.y=p.y;f.hp=f.mx;f.sh=0;f.st={inv:1.5};f.deadSeen=0;f.rsT=null;f.carry=null;brPop(f.x,f.y-f.r-20,'↺ กลับเข้าสนาม',f.s?'#fca5a5':'#fde68a',14)}
let allowEnd=0;function finish(B,w,why){if(B.over)return;B.modeEnd={w,why};allowEnd=1;try{brEnd(w)}finally{allowEnd=0}}
const ban=(t,c)=>{try{brBan(t,c||'#fde68a')}catch(e){}};const feed=t=>{try{brFeed(t)}catch(e){}};

/* ============ fight setup ============ */
function startMatch(ids){const M=MOD(MODE);Object.keys(SER).forEach(k=>delete SER[k]);
 if(M.k==='rk'){const sub=Math.random()<.5?'sd':'dom';SER.rk=1;SER.sub=sub;const n=ids.length/2,pool=draftPool().filter(p=>!ids.slice(0,n).includes(p.i));const B=[];while(B.length<n&&pool.length){const p=pool.splice(Math.floor(Math.random()*pool.length),1)[0];B.push(p.i)}ids=ids.slice(0,n).concat(B)}
 if(M.round||SER.sub==='sd'){SER.score=[0,0];SER.round=1;SER.ids=ids}
 SER.mode=M.k;SER.map=BR_MAP;X.ovr=null;if(M.k==='ar'){X.ovr={};ids.forEach(i=>{const p=RGP[i];if(p)X.ovr[p.name]=X.rndP(p)})}return brFight(ids)}
function curMode(){return SER.mode?(SER.sub||SER.mode):'brawl'}
const _fight=brFight;brFight=function(ids,o={}){o=o||{};const nrm=!(o.tour||o.rush||o.surv||o.daily||o.net||o.replay);if(!nrm||!SER.mode){SER.mode=SER.mode&&nrm?SER.mode:null}
 const r=_fight.apply(this,arguments);try{if(nrm&&SER.mode&&BR&&!BR.sim)msetup(BR,ids)}catch(e){console.warn('brm',e)}return r};
function msetup(B,ids){const k=curMode(),M=MOD(k);B.mode=k;B.M=M;B.cmd=on('brCmd');B.stkOn=on('brStk');B.xsp=[0,0];B.uav=[0,0];B.cuav=[0,0];B.fxx=[];B.ms=[0,0];B.xT=0;
 B.stk=[SEL.filter(stkOK),(()=>{const c=STREAKS.map((s,j)=>j).filter(j=>!STREAKS[j].sec);const a=[];while(a.length<3){const j=PICK(c);if(!a.includes(j))a.push(j)}return a.sort((x,y)=>STREAKS[x].c-STREAKS[y].c)})()];
 if(SER.mode==='ar'){B.stk[0]=B.stk[1].slice();}
 if(B.stkOn)B.noPu=1;
 const W=BR_W;B.base=[{x:W*.12,y:W/2},{x:W*.88,y:W/2}];
 [0,1].forEach(s=>B.f.filter(f=>f.s===s).forEach((f,i)=>{f.fi=i;f.role=['point','flank','sup'][i%3]}));
 if(M.sim){B.f.forEach(f=>{f.bench=false});B.f.forEach(f=>{const p=spawnPos(B,f);f.x=p.x;f.y=p.y});B.sim2=1}
 if(M.resp||['sd','gf','esc','vip','dom','hp','ctf','kc'].includes(k)){B.sdAt=1e9}
 B.ord=null;B.f.forEach(f=>{f.ultGo=0});
 /* mode-specific */
 if(k==='sd'){const att=SER.round<=3?0:1;B.xsd={att,site:[{n:'A',x:W*(att?.25:.75),y:W*.22},{n:'B',x:W*(att?.25:.75),y:W*.78}],bomb:null,carrier:null,plant:0,def:0,t:75,tgt:Math.random()<.5?0:1,defT:[0,1]};const A=alive(B,att);B.xsd.carrier=A[0];A[0].carry='bomb'}
 if(k==='gf'){const ks=Object.keys(BR_K).filter(n=>BR_K[n].wp&&!['glitch','agent','stand','summon'].includes(BR_K[n].wp.k)),w=BR_K[PICK(ks)].wp;B.f.forEach(f=>{f.w=w});B.gfW=w;feed(`🔫 อาวุธรอบนี้: ${w.ic} ${w.n}`)}
 if(k==='dom')B.pts=[['A',.5,.2],['B',.5,.5],['C',.5,.8]].map(([n,a,b])=>({n,x:W*a,y:W*b,r:48,own:-1,p:0}));
 if(k==='hp'){B.xhz={L:[[.5,.5],[.28,.28],[.72,.72],[.28,.72],[.72,.28]],i:0,t:30,r:58};}
 if(k==='ctf'){B.flags=[0,1].map(s=>({s,hx:B.base[s].x,hy:B.base[s].y,x:B.base[s].x,y:B.base[s].y,car:null,home:1}))}
 if(k==='esc'){B.esc={x:W*.1,y:W/2,end:W*.9,t:120}}
 if(k==='kc')B.tags=[];
 if(k==='vip'){[0,1].forEach(s=>{const v=B.f.find(f=>f.s===s);if(v){v.vip=1;v.mx=Math.round(v.mx*2);v.hp=v.mx;v.r=Math.round(v.r*1.15)}})}
 /* keep objectives out of obstacles */
 try{if(B.pts)B.pts.forEach(p=>Object.assign(p,freeSpot(B,p.x,p.y,p.r)));if(B.xsd)B.xsd.site.forEach(p=>Object.assign(p,freeSpot(B,p.x,p.y,40)));if(B.xhz)B.xhz.L=B.xhz.L.map(([a,b])=>{const q=freeSpot(B,BR_W*a,BR_W*b,B.xhz.r);return [q.x/BR_W,q.y/BR_W]});if(B.flags)B.flags.forEach(F=>{const q=freeSpot(B,F.hx,F.hy,30);F.hx=F.x=q.x;F.hy=F.y=q.y;B.base[F.s]={x:q.x,y:q.y}})}catch(e){}
 B.vf={};B.cnt={ko:0,cap:0,wink:0,uav:0,stk:0,rev:0};
 /* UI */
 panel(B);scoreBar(B);
 if(k!=='brawl')ban(`${M.ic} ${M.n}${SER.round?` · รอบ ${SER.round}`:''}`,'#fde68a');
 if(k==='sd')feed(`💣 ทีม ${B.xsd.att?'B':'A'} บุก · ทีม ${B.xsd.att?'A':'B'} รับ`);
}

/* ============ step ============ */
const MOVE_W={push:.55,back:.6};
const _step=brStep;brStep=function(dt){const B=BR;let pre=null;
 if(B&&B.mode&&!B.over){B.f.forEach(f=>{if(f.hp<=0)return;if(B.emp&&B.emp[f.s]>0){if(f.ult>99.5)f.ult=99.5;return}if(!isA(f)||!B.cmd)return;if(f.ultGo){f.ult=100;f.ultGo=0}else if(f.ult>99.5)f.ult=99.5})}
 if(B&&B.mode&&(B.M.resp||B.M.sim)&&B.mode!=='brawl')B.bt=Math.min(B.bt||0,30);
 const r=_step.apply(this,arguments);
 try{if(B&&B.mode&&!B.over)mstep(B,dt)}catch(e){if(!B.errd){B.errd=1;console.warn('mstep',e)}}
 try{if(B&&B.xclk&&!B.over)clockStep(B,dt)}catch(e){}
 return r};
function orderOf(B,f){return isA(f)&&B.cmd&&B.ord!=null?B.ord:null}
function mstep(B,dt){const k=B.mode,W=BR_W;B.xT+=dt;
 /* deaths / respawn */
 B.f.forEach(f=>{if(f.hp<=0&&!f.deadSeen){f.deadSeen=1;onDeath(B,f)}if(f.hp<=0&&B.M.resp&&!(k==='vip'&&f.vip)&&f.rsT!=null){f.rsT-=dt;if(f.rsT<=0)revive(B,f)}});
 /* streak points trickle from damage handled in dmg wrapper; timers */
 [0,1].forEach(s=>{if(B.emp&&B.emp[s]>0)B.f.forEach(f=>{if(f.s===s&&f.hp>0){f.st.sil=Math.max(f.st.sil||0,B.emp[s]);f.abT=Math.max(f.abT||0,B.emp[s])}});
  if(B.uav[s]>0){B.uavP=B.uavP||[0,0];B.uavP[s]-=dt;if(B.uavP[s]<=0){B.uavP[s]=1.5;B.pings=B.pings||[];B.f.forEach(f=>{if(f.s!==s&&f.hp>0&&!f.bench&&!f.pkSix){reveal(B,f,s,1.7);B.pings.push({x:f.x,y:f.y,s,t:1.5})}})}if(sideHas(B,s,f=>f.spec==='rs'))B.f.forEach(f=>{if(f.s===s&&f.hp>0){f.rsR=(f.rsR||0)+dt;if(f.rsR>=1){f.rsR=0;brHeal(f,f.mx*.01)}}})}
  B.f.forEach(f=>{if(f.s!==s||f.hp<=0||f.bench)return;if(f.pkIntel&&!f.intG){f.intG=1;B.xsp[s]=Math.min(15,B.xsp[s]+2)}if(f.spec==='r'||f.pkHawk)B.f.forEach(e=>{if(e.s!==s&&e.hp>0&&!e.bench&&((f.spec==='r'&&hyp(e.x-f.x,e.y-f.y)<220)||(f.pkHawk&&e.hp<e.mx*.5)))reveal(B,e,s,.3)})});
  if(B.uav[s]>0)B.uav[s]-=dt;if(B.cuav[s]>0)B.cuav[s]-=dt;if(B.emp&&B.emp[s]>0)B.emp[s]-=dt});if(B.empFl>0)B.empFl-=dt;if(B.empW){B.empW.t+=dt;if(B.empW.t>1)B.empW=null}darkStep(B,dt);
 B.fxx=B.fxx.filter(e=>fxStep(B,e,dt));
 /* AI streak use: side 1 always, side 0 when command off */
 [0,1].forEach(s=>{if(s===0&&B.cmd)return;if(!B.stkOn)return;const L=B.stk[s].filter(j=>B.xsp[s]>=cost(B,s,j));if(L.length&&Math.random()<dt*.6)useStreak(B,s,L[L.length-1])});
 /* orders effects (side A) */
 B.f.forEach(f=>{if(f.hp<=0||f.bench)return;const o=orderOf(B,f);if(o==null){if(isA(f))f.oK=null;return}const O=ordersFor(B)[o];if(!O)return;f.oK=O.k;
  if(O.k==='back'){const g=brFoe(f);if(g)nudge(f,f.x+(f.x-g.x),f.y+(f.y-g.y),MOVE_W.back,dt);f.oReg=(f.oReg||0)+dt;if(f.oReg>=1){f.oReg=0;brHeal(f,f.mx*.01)}}
  else if(O.k==='push'){const g=brFoe(f);if(g&&hyp(g.x-f.x,g.y-f.y)>60)nudge(f,g.x,g.y,MOVE_W.push,dt)}
  else if(O.pt){const p=O.pt(B,f);if(p)f.goal=p}});
 /* mode logic */
 const G=MLOGIC[k];if(G)G(B,dt);
 /* goal steering (AI + orders) */
 aiMove(B,dt);B.f.forEach(f=>{if(f.hp<=0||f.bench||f.off)return;if(f.goal){const d=hyp(f.goal.x-f.x,f.goal.y-f.y);if(d>(f.goal.r||26))nudge(f,f.goal.x,f.goal.y,f.goal.w||.75,dt)}f.goal=null})}

/* order sets per mode (side A) */
function ordersFor(B){const k=B.mode,sd=B.xsd;
 const P=(n,ic,fn)=>({k:'pt',n,ic,pt:fn});
 if(k==='sd'){const att=sd.att===0,S=sd.site;return att?[P('บุก A','🅰️',()=>sd.bomb?sd.bomb:S[0]),P('บุก B','🅱️',()=>sd.bomb?sd.bomb:S[1]),{k:'back',n:'ถอย',ic:'↩️'}]:[P('เฝ้า A','🅰️',()=>sd.bomb||S[0]),P('เฝ้า B','🅱️',()=>sd.bomb||S[1]),{k:'push',n:'ล่า',ic:'🎯'}]}
 if(k==='dom')return B.pts.map(p=>P('ยึด '+p.n,p.n==='A'?'🅰️':p.n==='B'?'🅱️':'©️',()=>p));
 if(k==='hp')return [P('เข้าโซน','📍',()=>hzPos(B)),{k:'push',n:'ล่า',ic:'🎯'},{k:'back',n:'ถอย',ic:'↩️'}];
 if(k==='ctf')return [P('บุกธง','🏳️',(B,f)=>{const F=B.flags[1];return f.carry?{x:B.base[0].x,y:B.base[0].y}:{x:F.x,y:F.y}}),P('เฝ้าธง','🛡️',()=>{const F=B.flags[0];return F.car?{x:F.car.x,y:F.car.y}:{x:F.x+40,y:F.y}}),{k:'push',n:'ล่า',ic:'🎯'}];
 if(k==='esc')return [P('เข็นเปล','🛏️',()=>({x:B.esc.x-20,y:B.esc.y})),P('คุ้มกันหน้าเปล','🛡️',()=>({x:B.esc.x+70,y:B.esc.y})),{k:'back',n:'ถอย',ic:'↩️'}];
 if(k==='kc')return [{k:'push',n:'ล่า',ic:'🎯'},P('เก็บป้าย','🏷️',(B,f)=>nearTag(B,f)),{k:'back',n:'ถอย',ic:'↩️'}];
 if(k==='vip')return [{k:'push',n:'บุก',ic:'⚔️'},P('คุ้มกันหัวหน้า','🎖️',(B,f)=>{const v=B.f.find(x=>x.s===0&&x.vip&&x.hp>0);return v&&v!==f?{x:v.x+30,y:v.y}:null}),{k:'back',n:'ถอย',ic:'↩️'}];
 return [{k:'push',n:'บุก',ic:'⚔️'},{k:'hold',n:'ตั้งรับ',ic:'🛡️'},{k:'back',n:'ถอย',ic:'↩️'}]}
function hzPos(B){const H=B.xhz,p=H.L[H.i%H.L.length];return {x:BR_W*p[0],y:BR_W*p[1],r:H.r*.6}}
function nearTag(B,f){let b=null,bd=1e9;(B.tags||[]).forEach(t=>{const d=hyp(t.x-f.x,t.y-f.y);if(d<bd){bd=d;b=t}});return b&&bd<260?b:null}

const MLOGIC={
 brawl(B){},
 ls(B){[0,1].forEach(s=>{const L=alive(B,s);if(L.length===1&&B.f.filter(f=>f.s===s).length>1&&!L[0].lsBoss){const f=L[0];f.lsBoss=1;f.bDmg=(f.bDmg||1)*2;brHeal(f,f.mx*.5);f.r=Math.round(f.r*1.3);ban(`🗿 ${nm1(f.p.name)} ยืนหยัดคนสุดท้าย! ดาเมจ ×2`,s?'#fca5a5':'#fde68a')}})},
 ar(B){},gf(B){},
 sd(B,dt){const S=B.xsd,att=S.att,def=1-att,A=alive(B,att),Dd=alive(B,def);
  if(!S.bomb){S.t-=dt;if(S.t<=0)return finish(B,def,'หมดเวลา');
   let c=S.carrier&&S.carrier.hp>0?S.carrier:null;if(!c&&S.drop){A.forEach(f=>{f.goal={x:S.drop.x,y:S.drop.y,r:8,w:.8};if(hyp(f.x-S.drop.x,f.y-S.drop.y)<24&&!S.carrier){S.carrier=f;f.carry='bomb';S.drop=null;feed(`💣 ${nm1(f.p.name)} เก็บหีบระเบิด`)}});c=S.carrier}
   const tgt=att===0&&B.cmd&&B.ord!=null&&[0,1].includes(B.ord)?B.ord:S.tgt,site=S.site[tgt];
   if(c&&c.hp>0){if(!(att===0&&B.cmd&&B.ord!=null)||[0,1].includes(B.ord))c.goal={x:site.x,y:site.y,r:10,w:.85};
    A.forEach(f=>{if(f!==c&&!(att===0&&B.cmd&&B.ord!=null))f.goal={x:site.x+R(-40,40),y:site.y+R(-40,40),r:30,w:.5}});
    const inS=S.site.find(s=>hyp(c.x-s.x,c.y-s.y)<40);
    if(inS){const tk=c.taken||0;if(S.lastTk!=null&&tk>S.lastTk+1)S.plant=Math.max(0,S.plant-.3);S.lastTk=tk;S.plant+=dt;if(S.plant>=3){S.bomb={x:inS.x,y:inS.y,t:25,n:inS.n};c.carry=null;S.carrier=null;S.def=0;ban(`💣 วางหีบระเบิดที่ ${inS.n}! 25 วิ`,'#fca5a5');try{snd('ult')}catch(e){}}}else S.plant=Math.max(0,S.plant-dt*2)}
   if(!(def===0&&B.cmd&&B.ord!=null))Dd.forEach((f,i)=>{const s=S.site[(i+S.tgt)%2];f.goal={x:s.x+R(-30,30),y:s.y+R(-30,30),r:40,w:.45}});
   if(!A.length)return finish(B,def,'ฝ่ายบุกถูกล้มหมด');if(!Dd.length)return finish(B,att,'ฝ่ายรับถูกล้มหมด')}
  else{const b=S.bomb;b.t-=dt;
   if(!(def===0&&B.cmd&&B.ord!=null&&B.ord===2))Dd.forEach(f=>f.goal={x:b.x,y:b.y,r:8,w:.9});
   if(!(att===0&&B.cmd&&B.ord!=null))A.forEach(f=>f.goal={x:b.x+R(-50,50),y:b.y+R(-50,50),r:40,w:.5});
   const dfn=Dd.find(f=>hyp(f.x-b.x,f.y-b.y)<30);if(dfn){S.def+=dt;if(S.def>=7){ban('✂️ กู้ระเบิดสำเร็จ!','#93c5fd');return finish(B,def,'กู้ระเบิดสำเร็จ')}}
   b.bp=(b.bp||0)-dt;if(b.bp<=0){b.bp=b.t>10?1:b.t>5?.5:.22;b.flash=.12;try{snd('hit')}catch(e){}}if(b.flash>0)b.flash-=dt;
   if(b.t<=0){B.modeEnd={w:att,why:'ระเบิดทำงาน'};B.shake=1.6;B.xboom={x:b.x,y:b.y,t:1.2};B.f.forEach(f=>{if(f.hp>0){const d=hyp(f.x-b.x,f.y-b.y);if(d<260)brDmg(f,f,d<130?9999:600,'self')}});try{snd('big')}catch(e){}ban('💥 หีบระเบิดทำงาน!','#fca5a5');return finish(B,att,'ระเบิดทำงาน')}
   if(!Dd.length)return finish(B,att,'ฝ่ายรับถูกล้มหมด')}},
 dom(B,dt){B.pts.forEach(p=>{const n=[0,1].map(s=>alive(B,s).filter(f=>hyp(f.x-p.x,f.y-p.y)<p.r).length);
   if(n[0]&&!n[1])p.p=Math.min(1,p.p+dt/3);else if(n[1]&&!n[0])p.p=Math.max(-1,p.p-dt/3);
   const own=p.p>=1?0:p.p<=-1?1:p.own;if(own!==p.own&&(p.p>=1||p.p<=-1)){p.own=own;if(own===0&&B.cnt)B.cnt.cap++;feed(`🚩 ทีม ${own?'B':'A'} ยึดจุด ${p.n}`);B.xsp[own]=Math.min(15,B.xsp[own]+1)}
   if(p.own>=0)B.ms[p.own]+=dt});
  [0,1].forEach(s=>{if(s===0&&B.cmd&&B.ord!=null)return;alive(B,s).forEach((f,i)=>{const L=B.pts.filter(p=>p.own!==s);const p=L.length?L.sort((a,b)=>hyp(a.x-f.x,a.y-f.y)-hyp(b.x-f.x,b.y-f.y))[Math.min(i,L.length-1)]:B.pts[i%3];f.goal={x:p.x,y:p.y,r:p.r*.6,w:.55}})});
  [0,1].forEach(s=>{if(B.ms[s]>=B.M.goal)finish(B,s,'ถึง 100 แต้ม')});if(B.xT>180)finish(B,B.ms[0]>=B.ms[1]?0:1,'หมดเวลา')},
 hp(B,dt){const H=B.xhz;H.t-=dt;if(H.t<=0){H.t=30;H.i++;feed('📍 จุดร้อนย้ายแล้ว!');ban('📍 จุดร้อนย้าย!','#fde68a')}const p=hzPos(B),n=[0,1].map(s=>alive(B,s).filter(f=>hyp(f.x-p.x,f.y-p.y)<H.r).length);
  if(n[0]&&!n[1])B.ms[0]+=dt;else if(n[1]&&!n[0])B.ms[1]+=dt;
  [0,1].forEach(s=>{if(s===0&&B.cmd&&B.ord!=null)return;alive(B,s).forEach((f,i)=>{if(i<2||Math.random()<.5)f.goal={x:p.x+R(-20,20),y:p.y+R(-20,20),r:H.r*.6,w:.6}})});
  [0,1].forEach(s=>{if(B.ms[s]>=B.M.goal)finish(B,s,'ถึง 60 แต้ม')});if(B.xT>200)finish(B,B.ms[0]>=B.ms[1]?0:1,'หมดเวลา')},
 ctf(B,dt){B.flags.forEach(F=>{const en=1-F.s;if(F.car){if(F.car.hp<=0){F.x=F.car.x;F.y=F.car.y;F.car.carry=null;F.car=null;F.home=0;feed(`🏳️ ธงทีม ${F.s?'B':'A'} หล่น`)}else{F.x=F.car.x;F.y=F.car.y}}
   if(!F.car){alive(B,en).forEach(f=>{if(!F.car&&!f.carry&&hyp(f.x-F.x,f.y-F.y)<24){F.car=f;f.carry='flag';F.home=0;feed(`🏳️ ${nm1(f.p.name)} ขโมยธง!`);ban(`🏳️ ทีม ${en?'B':'A'} ขโมยธง!`,en?'#fca5a5':'#fde68a')}});
    if(!F.home&&!F.car)alive(B,F.s).forEach(f=>{if(hyp(f.x-F.x,f.y-F.y)<24){F.x=F.hx;F.y=F.hy;F.home=1;feed(`🏳️ ทีม ${F.s?'B':'A'} เก็บธงคืน`)}})}
   if(F.car){const c=F.car,my=B.flags[c.s];if(my.home&&hyp(c.x-B.base[c.s].x,c.y-B.base[c.s].y)<34){B.ms[c.s]++;c.carry=null;F.car=null;F.x=F.hx;F.y=F.hy;F.home=1;ban(`🏳️ ทีม ${c.s?'B':'A'} ยึดธงได้! ${B.ms[c.s]}/3`,c.s?'#fca5a5':'#fde68a');B.xsp[c.s]=Math.min(15,B.xsp[c.s]+2);if(B.ms[c.s]>=3)finish(B,c.s,'ยึดธงครบ 3')}}});
  [0,1].forEach(s=>{if(s===0&&B.cmd&&B.ord!=null)return;const E=B.flags[1-s],M=B.flags[s];alive(B,s).forEach((f,i)=>{if(f.carry)f.goal={x:B.base[s].x,y:B.base[s].y,r:10,w:.8};else if(M.car&&i>0)f.goal={x:M.car.x,y:M.car.y,r:10,w:.6};else if(i===0||i===2)f.goal={x:E.x,y:E.y,r:8,w:.65}})});
  B.f.forEach(f=>{if(f.carry==='flag'&&f.hp>0)f.x-=0})
  ;if(B.xT>200)finish(B,B.ms[0]>=B.ms[1]?0:1,'หมดเวลา')},
 esc(B,dt){const S=B.esc,n=[0,1].map(s=>alive(B,s).filter(f=>hyp(f.x-S.x,f.y-S.y)<70).length);S.t-=dt;
  if(n[0]&&!n[1]){S.x=Math.min(S.end,S.x+BR_W/30*dt);S.mv=1}else S.mv=0;B.ms[0]=Math.round((S.x-BR_W*.1)/(S.end-BR_W*.1)*100);
  if(!(B.cmd&&B.ord!=null))alive(B,0).forEach((f,i)=>f.goal={x:S.x+(i?60:-10),y:S.y+R(-30,30),r:30,w:.6});
  alive(B,1).forEach((f,i)=>f.goal={x:S.x+60+i*20,y:S.y+R(-40,40),r:30,w:.55});
  if(S.x>=S.end)finish(B,0,'เปลถึงปลายทาง');if(S.t<=0)finish(B,1,'หมดเวลา')},
 kc(B){(B.tags=B.tags||[]);B.tags=B.tags.filter(t=>{const f=B.f.find(f=>f.hp>0&&!f.bench&&hyp(f.x-t.x,f.y-t.y)<22);if(!f)return (t.age=(t.age||0)+1/120)<20;if(f.s!==t.s){B.ms[f.s]++;brPop(t.x,t.y-14,'🏷️ +1',f.s?'#fca5a5':'#fde68a',16)}else brPop(t.x,t.y-14,'🏷️ กันแต้ม','#9aa5af',14);return false});
  [0,1].forEach(s=>{if(s===0&&B.cmd&&B.ord!=null)return;alive(B,s).forEach(f=>{const t=nearTag(B,f);if(t&&hyp(t.x-f.x,t.y-f.y)<160)f.goal={x:t.x,y:t.y,r:6,w:.7}})});
  [0,1].forEach(s=>{if(B.ms[s]>=10)finish(B,s,'เก็บป้ายครบ 10')});if(B.xT>200)finish(B,B.ms[0]>=B.ms[1]?0:1,'หมดเวลา')},
 vip(B){[0,1].forEach(s=>{const v=B.f.find(f=>f.s===s&&f.vip);if(!v)return;if(v.hp<=0)return finish(B,1-s,'ล้มหัวหน้าได้');const W=BR_W;v.goal={x:s?W*.9:W*.1,y:W/2+Math.sin(B.xT*.5)*W*.25,r:20,w:.5};if(!(s===0&&B.cmd&&B.ord!=null))alive(B,s).forEach((f,i)=>{if(!f.vip&&i===1)f.goal={x:v.x+(s?-40:40),y:v.y,r:20,w:.5}})})}};

function onDeath(B,f){const k=B.mode,M=B.M;try{if(B.ops){const kl=B.f.find(q=>q.s!==f.s&&q.pkScav&&q.hp>0&&(q.kos||[]).includes(f));if(kl){if(kl.xmag){kl.xam=kl.xmag;kl.xrl=0}if(kl.xle)kl.xle.n=Math.max(kl.xle.n,1);if(kl.xta)kl.xta.n=Math.max(kl.xta.n,1);brPop(kl.x,kl.y-kl.r-26,'🎒 เก็บกระสุน','#3fb950',13)}}}catch(e){}if(f.s===1&&B.cnt)B.cnt.ko++;
 if(k==='kc')B.tags.push({x:f.x,y:f.y,s:f.s});
 if(k==='sd'&&B.xsd.carrier===f){B.xsd.drop={x:f.x,y:f.y};B.xsd.carrier=null;f.carry=null;feed('💣 หีบระเบิดหล่น!')}
 const en=1-f.s;if(f.pkCold){B.xcold=(B.xcold||0)+1;if(B.xcold%2===0)B.xsp[en]=Math.min(15,B.xsp[en]+(B.cuav[en]>0?0:1))}else B.xsp[en]=Math.min(15,B.xsp[en]+(B.cuav[en]>0?0:1));
 if(M.resp&&!(k==='vip'&&f.vip))f.rsT=M.resp;
 if(k==='sd'||k==='gf'||k==='ls'||k==='ar'){const al=[0,1].map(s=>alive(B,s).length);if(al[0]===1&&al[1]===1&&!B.clutch){B.clutch=1;ban('⚔️ 1v1 · ตัดสิน!','#fde68a')}}}

/* end gating: modes with their own win rules decide when brEnd may run */
const _end=brEnd;brEnd=function(w){const B=BR;if(B&&B.mode&&!allowEnd){const k=B.mode;
  if(B.M.resp||k==='esc'||k==='vip')return;/* respawn modes: elimination doesn't end */
  if(k==='sd'){const S=B.xsd;if(S.bomb&&w===1-S.att)return;/* must defuse */ if(!B.modeEnd)B.modeEnd={w,why:'ล้มฝั่งตรงข้ามหมด'}}
 }return _end.apply(this,arguments)};

/* ============ damage hooks: orders · smoke · VIP · streak points · pen ============ */
const _dmg=brDmg;brDmg=function(src,tgt,amt,kind,o={}){const B=BR;if(!B||!B.mode||!src||!tgt||B.over)return _dmg.apply(this,arguments);
 const foe=src!==tgt&&src.s!==tgt.s&&kind!=='self';
 if(foe){if(src.vip)return;let m=1;const os=src.oK,ot=tgt.oK;if(B.emp&&B.emp[src.s]>0)m*=.5;
  const rv=tgt.wk>B.time&&tgt.wkS===src.s;if(rv)m*=src.spec==='er'?1.18:1.1;
  if(B.map==='dark'&&kind==='wp'){const dd=hyp(src.x-tgt.x,src.y-tgt.y);if(rv||(src.xnv&&!(src.xwh>B.time)&&!(B.emp&&B.emp[src.s]>0))){}else if((B.darkT>0&&dd>140&&Math.random()<.4)||(!(B.darkT>0)&&dd>200&&Math.random()<.15)){brPop(tgt.x,tgt.y-tgt.r-10,'🌑 พลาด','#94a3b8',13);return}}if(os==='push')m*=1.15;if(os==='back')m*=.7;if(os==='hold')m*=.95;if(ot==='push')m*=1.1;if(ot==='hold')m*=.85;
  if(kind==='wp'&&B.fxx.some(e=>e.k==='smoke'&&e.s===tgt.s&&hyp(tgt.x-e.x,tgt.y-e.y)<e.r)&&Math.random()<.3){brPop(tgt.x,tgt.y-tgt.r-10,'🌫️ พลาด','#cbd5e1',13);return}
  amt*=m}
 const hp0=tgt.hp;const r=_dmg.call(this,src,tgt,amt,kind,o);
 if(foe){const d=Math.max(0,hp0-Math.max(0,tgt.hp));if(d>0&&B.stkOn&&!(B.cuav[src.s]>0))B.xsp[src.s]=Math.min(15,B.xsp[src.s]+d/110*(sideHas(B,src.s,f=>f.spec==='s')?1.3:1));
  if(d>0&&(src.pkTrack||src.spec==='er'))reveal(B,tgt,src.s,3);if(tgt.hp<=0&&src.pkInf)B.f.forEach(e=>{if(e.s!==src.s)reveal(B,e,src.s,3)})}
 return r};

/* ============ streaks ============ */
function useStreak(B,s,j){const S=STREAKS[j];if(!S||B.xsp[s]<cost(B,s,j)||B.over)return;B.xsp[s]-=cost(B,s,j);if(s===0&&B.cnt){B.cnt.stk++;if(S.k==='uav')B.cnt.uav++}const en=1-s,E=alive(B,en),A=alive(B,s),W=BR_W;
 feed(`📻 ทีม ${s?'B':'A'}: ${S.ic} ${S.n}!`);ban(`${S.ic} ${S.n}`,s?'#fca5a5':'#fde68a');try{snd('ult')}catch(e){}
 switch(S.k){
  case'uav':if(B.cuav[en]>0){feed('📵 UAV ถูกตัดสัญญาณ');break}B.uav[s]=sideHas(B,s,f=>f.spec==='rs')?16:8;B.uavP=B.uavP||[0,0];B.uavP[s]=0;break;
  case'smoke':A.forEach(f=>B.fxx.push({k:'smoke',s,x:f.x,y:f.y,r:80,t:6}));break;
  case'cuav':B.cuav[en]=sideHas(B,en,f=>f.spec==='s')?4:8;B.uav[en]=0;break;
  case'drop':B.fxx.push({k:'drop',s,x:R(W*.3,W*.7),y:R(W*.3,W*.7),fall:1.2,t:20});break;
  case'armor':A.forEach(f=>f.sh=Math.min(300,(f.sh||0)+120));break;
  case'mortar':for(let i=0;i<3;i++){const g=E[i%Math.max(1,E.length)];if(g)B.fxx.push({k:'mortar',s,x:g.x+R(-30,30),y:g.y+R(-30,30),r:55,w:1.3+i*.25})}break;
  case'k9':{const g=E[0];if(g)B.fxx.push({k:'k9',s,g,x:A[0]?A[0].x:W/2,y:A[0]?A[0].y:W/2,t:10,tk:0})}break;
  case'sentry':{const a=A[0];if(a)B.fxx.push({k:'sentry',s,x:a.x,y:a.y,t:15,cd:0})}break;
  case'medevac':B.fxx.push({k:'medevac',s,t:8,tk:0});if(B.M.resp)B.f.filter(f=>f.s===s&&f.hp<=0&&!(f.vip)).slice(0,1).forEach(f=>revive(B,f));break;
  case'air':{const g=E[0],hz=Math.random()<.5,ln=g?(hz?g.y:g.x):W/2;B.fxx.push({k:'air',s,hz,ln,w:1.6})}break;
  case'emp':{B.emp=B.emp||[0,0];B.emp[en]=sideHas(B,en,f=>f.spec==='s')?3:6;B.empFl=1;B.empW={x:A[0]?A[0].x:W/2,y:A[0]?A[0].y:W/2,t:0};ban(en===0?'⚡ โดน EMP! ระบบล่ม':'⚡ EMP ใส่ศัตรู!','#93c5fd');B.f.forEach(f=>{if(f.s===en&&f.hp>0)try{brPop(f.x,f.y-f.r-24,'⚡ ระบบล่ม','#93c5fd',13)}catch(e){}});B.xsp[en]=0;B.uav[en]=0;const n0=B.fxx.length;B.fxx=B.fxx.filter(e=>e.s!==en);
   const own=o=>o&&(o.s===en||(o.o&&o.o.s===en));['mins','mines','traps','tapes','booms','rats'].forEach(k=>{if(Array.isArray(B[k]))B[k]=B[k].filter(o=>!own(o.o||o))});B.f.forEach(f=>{if(f.s===en&&f.rats)f.rats=[]});
   B.empFl=.9;feed(`⚡ EMP! ลบสิ่งของศัตรู ${n0-B.fxx.length} อย่าง`);break}
  case'attn':E.forEach(f=>{if(!f.st.inv)f.st.frz=Math.max(f.st.frz||0,2)});B.shake=.5;break;
  case'pen':E.forEach(f=>f.st.vul=[.25,8]);break}}
function fxStep(B,e,dt){const en=1-e.s,E=alive(B,en),A=alive(B,e.s);
 switch(e.k){
  case'smoke':return (e.t-=dt)>0;
  case'drop':if(e.fall>0){e.fall-=dt;return true}{const f=A.find(f=>hyp(f.x-e.x,f.y-e.y)<26);if(f){brHeal(f,f.mx*.2);brPop(e.x,e.y-20,'🪂 +20%','#4ade80',16);return false}}if(!(e.s===0&&B.cmd)){const f=A[0];if(f)f.goal={x:e.x,y:e.y,r:8,w:.7}}return (e.t-=dt)>0;
  case'mortar':e.w-=dt;if(e.w<=0){B.shake=.4;E.forEach(f=>{if(hyp(f.x-e.x,f.y-e.y)<e.r+f.r)brDmg(B.f.find(x=>x.s===e.s)||f,f,90,'hit',{raw:1})});return false}return true;
  case'k9':{const g=e.g&&e.g.hp>0?e.g:E[0];if(!g)return false;e.g=g;const d=hyp(g.x-e.x,g.y-e.y);if(d>18){e.x+=(g.x-e.x)/d*220*dt;e.y+=(g.y-e.y)/d*220*dt}else{e.tk-=dt;if(e.tk<=0){e.tk=1;brDmg(B.f.find(x=>x.s===e.s)||g,g,8,'hit',{raw:1});g.st.slow=Math.max(g.st.slow||0,1.1)}}return (e.t-=dt)>0}
  case'sentry':{e.cd-=dt;if(e.cd<=0){const g=E.filter(f=>hyp(f.x-e.x,f.y-e.y)<230).sort((a,b)=>hyp(a.x-e.x,a.y-e.y)-hyp(b.x-e.x,b.y-e.y))[0];if(g){e.cd=.7;B.beams.push({x1:e.x,y1:e.y,x2:g.x,y2:g.y,col:e.s?'#fca5a5':'#fde68a',life:.12,wd:3});brDmg(B.f.find(x=>x.s===e.s)||g,g,16,'hit',{raw:1})}}return (e.t-=dt)>0}
  case'medevac':e.tk-=dt;if(e.tk<=0){e.tk=1;A.forEach(f=>brHeal(f,f.mx*.03))}return (e.t-=dt)>0;
  case'air':e.w-=dt;if(e.w<=0){B.shake=.8;E.forEach(f=>{if(Math.abs((e.hz?f.y:f.x)-e.ln)<44)brDmg(B.f.find(x=>x.s===e.s)||f,f,180,'hit',{raw:1})});return false}return true}
 return false}
function fxDraw(x,B){const W=BR_W;B.fxx.forEach(e=>{x.save();x.textAlign='center';x.textBaseline='middle';
  if(e.k==='smoke'){x.fillStyle='rgba(203,213,225,.28)';x.beginPath();x.arc(e.x,e.y,e.r,0,6.28);x.fill()}
  if(e.k==='drop'){x.font=e.fall>0?'30px sans-serif':'26px sans-serif';x.fillText(e.fall>0?'🪂':'📦',e.x,e.y-(e.fall>0?e.fall*60:0))}
  if(e.k==='mortar'){x.strokeStyle=`rgba(239,68,68,${.5+.4*Math.sin(B.time*14)})`;x.lineWidth=3;x.setLineDash([6,5]);x.beginPath();x.arc(e.x,e.y,e.r,0,6.28);x.stroke();x.setLineDash([]);x.font='18px sans-serif';x.fillText('💥',e.x,e.y)}
  if(e.k==='k9'){x.font='26px sans-serif';x.fillText('🐕',e.x,e.y)}
  if(e.k==='sentry'){x.fillStyle=e.s?'#7f1d1d':'#713f12';x.beginPath();x.arc(e.x,e.y,13,0,6.28);x.fill();x.font='16px sans-serif';x.fillText('🔫',e.x,e.y)}
  if(e.k==='medevac'){x.font='28px sans-serif';x.fillText('🚁',W/2+Math.sin(B.time)*W*.3,40)}
  if(e.k==='air'){x.fillStyle=`rgba(239,68,68,${.15+.12*Math.sin(B.time*16)})`;if(e.hz)x.fillRect(0,e.ln-44,W,88);else x.fillRect(e.ln-44,0,88,W);x.font='24px sans-serif';x.fillText('✈️',e.hz?((1.6-e.w)/1.6)*W:e.ln,e.hz?e.ln:((1.6-e.w)/1.6)*W)}
  x.restore()})}
function modeDraw(x,B){const W=BR_W,k=B.mode;x.save();x.textAlign='center';x.textBaseline='middle';
 const zone=(px,py,r,col,lab,p)=>{x.fillStyle=col+'22';x.strokeStyle=col;x.lineWidth=3;x.beginPath();x.arc(px,py,r,0,6.28);x.fill();x.stroke();if(p!=null){x.strokeStyle='#fff';x.lineWidth=5;x.beginPath();x.arc(px,py,r+6,-Math.PI/2,-Math.PI/2+6.28*Math.abs(p));x.stroke()}x.fillStyle=col;x.font='bold 22px sans-serif';x.fillText(lab,px,py)};
 if(k==='sd'){const S=B.xsd;S.site.forEach(s=>zone(s.x,s.y,40,'#f59e0b',s.n,S.carrier&&hyp(S.carrier.x-s.x,S.carrier.y-s.y)<40?S.plant/3:null));if(S.drop){x.font='22px sans-serif';x.fillText('💣',S.drop.x,S.drop.y)}if(S.carrier&&S.carrier.hp>0){const c=S.carrier;x.strokeStyle='rgba(239,68,68,.7)';x.lineWidth=2;x.beginPath();x.arc(c.x,c.y,c.r+8,0,6.28);x.stroke();x.font='24px sans-serif';x.fillText('💣',c.x+c.r,c.y-c.r)}
  if(S.bomb){const b=S.bomb,pu=(Math.sin(B.time*(b.t>10?6:b.t>5?12:24))+1)/2;x.fillStyle=`rgba(239,68,68,${.08+.1*pu})`;x.beginPath();x.arc(b.x,b.y,260,0,6.28);x.fill();x.strokeStyle=`rgba(239,68,68,${.35+.4*pu})`;x.lineWidth=2;x.setLineDash([10,8]);x.beginPath();x.arc(b.x,b.y,130,0,6.28);x.stroke();x.setLineDash([]);
   x.fillStyle=b.flash>0?'#fff':'#7f1d1d';x.beginPath();x.arc(b.x,b.y,24+pu*4,0,6.28);x.fill();x.strokeStyle='#fca5a5';x.lineWidth=3;x.stroke();x.font='34px sans-serif';x.fillText('💣',b.x,b.y+1);
   x.fillStyle='#0b0e11';x.fillRect(b.x-30,b.y-58,60,24);x.strokeStyle='#ef4444';x.lineWidth=2;x.strokeRect(b.x-30,b.y-58,60,24);x.fillStyle=b.t<5?'#ff5a5f':'#fca5a5';x.font='bold 17px monospace';x.fillText('0:'+String(Math.ceil(b.t)).padStart(2,'0'),b.x,b.y-46);if(S.def>0){x.strokeStyle='#93c5fd';x.lineWidth=5;x.beginPath();x.arc(b.x,b.y,30,-Math.PI/2,-Math.PI/2+6.28*S.def/7);x.stroke()}}}
 if(k==='dom')B.pts.forEach(p=>zone(p.x,p.y,p.r,p.own===0?'#facc15':p.own===1?'#ef4444':'#94a3b8',p.n,p.p));
 if(k==='hp'){const p=hzPos(B);zone(p.x,p.y,B.xhz.r,'#a78bfa','📍',B.xhz.t/30)}
 if(k==='ctf'){[0,1].forEach(s=>{const b=B.base[s];x.strokeStyle=s?'#ef4444':'#facc15';x.setLineDash([5,5]);x.lineWidth=2;x.beginPath();x.arc(b.x,b.y,34,0,6.28);x.stroke();x.setLineDash([])});B.flags.forEach(F=>{x.font='26px sans-serif';x.fillText(F.s?'🚩':'🏳️',F.x,F.y-(F.car?F.car.r:0))})}
 if(k==='esc'){const S=B.esc;x.strokeStyle='rgba(255,255,255,.25)';x.setLineDash([8,8]);x.lineWidth=3;x.beginPath();x.moveTo(W*.1,S.y);x.lineTo(S.end,S.y);x.stroke();x.setLineDash([]);x.font='22px sans-serif';x.fillText('🏁',S.end,S.y);x.strokeStyle=S.mv?'#4ade80':'#f59e0b';x.lineWidth=3;x.beginPath();x.arc(S.x,S.y,70,0,6.28);x.stroke();x.font='32px sans-serif';x.fillText('🛏️',S.x,S.y)}
 if(B.xboom&&B.xboom.t>0){const o=B.xboom;o.t-=1/60;const p=1-o.t/1.2;x.fillStyle=`rgba(255,240,200,${Math.max(0,.9-p)})`;x.fillRect(0,0,W,W);x.fillStyle=`rgba(249,115,22,${Math.max(0,.7-p*.7)})`;x.beginPath();x.arc(o.x,o.y,60+p*300,0,6.28);x.fill()}
 if(k==='kc')(B.tags||[]).forEach(t=>{x.font='20px sans-serif';x.fillText('🏷️',t.x,t.y+Math.sin(B.time*4+t.x)*3)});
 if(k==='vip')B.f.filter(f=>f.vip&&f.hp>0).forEach(f=>{x.font='18px sans-serif';x.fillText('🎖️',f.x,f.y-f.r-16)});
 x.restore()}
const _draw=brDraw;brDraw=function(){const B1=BR;let dk0=null;if(B1&&B1.map==='dark'&&B1.cmd&&B1.darkT>0){dk0=B1.darkT;B1.darkT=0}let r;try{r=_draw.apply(this,arguments)}finally{if(dk0!=null)B1.darkT=dk0}try{const B=BR;if(B&&B.cx&&(B.mode||B.xclk||B.map==='dark')){const x=B.cx,c=B.cv;x.save();
  if(B.cam){const P=B.camF||B.f[0],S0=c.width/360,cx=Math.max(180,Math.min(BR_W-180,P.x)),cy=Math.max(180,Math.min(BR_W-180,P.y));x.setTransform(S0,0,0,S0,(180-cx)*S0,(180-cy)*S0)}else{const S=c.width/BR_W;x.setTransform(S,0,0,S,0,0)}
  if(B.xclk)clockDraw(x,B);darkDraw(x,B);if(B.mode){modeDraw(x,B);fxDraw(x,B)}if(B.empFl>0){x.fillStyle=`rgba(0,0,0,${Math.min(.85,B.empFl)})`;x.fillRect(0,0,BR_W,BR_W)}uavDraw(x,B);empDraw(x,B);x.restore()}}catch(e){}return r};

/* ============ UI: control panel · score bar · hidden info ============ */
function panel(B){const wrap=document.querySelector('.ar-wrap.br');if(!wrap)return;const bar=wrap.querySelector('.br-bar');if(!bar)return;
 const d=document.createElement('div');d.className='xm-pn';B.pnl=d;bar.after(d);const tk=document.createElement('div');tk.className='xb-talk';d.after(tk);document.querySelectorAll('.br-stage .v27sb').forEach(e=>e.remove());
 if(B.n>1)wrap.classList.add('xm-cmp');B.pnK='';pnDraw(B)}
function pnDraw(B){const d=B.pnl;if(!d)return;const O=B.cmd?ordersFor(B):[],A=B.f.filter(f=>f.s===0&&!f.bench),dk=B.map==='dark';
 const key=[B.cmd,O.map(o=>o.n).join(),A.length,B.ord,B.stk[0].join(),dk].join('|');
 if(key!==B.pnK){B.pnK=key;d.innerHTML=`${B.cmd?`<div class="xm-row"><div class="xm-ord">${O.map((o,i)=>`<button data-o="${i}" class="${B.ord===i?'on':''}"><i>${o.ic}</i>${E(o.n)}</button>`).join('')}${dk?`<button class="xm-wk" data-wk="1"><i>📡</i>Sonar Pulse</button>`:''}</div></div>`:''}
   <div class="xm-row xm-r2">${B.cmd?`<div class="xm-ult">${A.map(f=>`<button data-u="${B.f.indexOf(f)}" aria-label="อัลติ ${E(nm1(f.p.name))}"><img src="${f.p.img}" alt=""><em></em></button>`).join('')}</div>`:''}
   ${B.stkOn?`<div class="xm-stk"><b class="xm-sp"></b>${B.stk[0].map(j=>`<button data-s="${j}"${B.cmd?'':' disabled'} aria-label="${E(STREAKS[j].n)}"><i class="xm-fill"></i><span>${STREAKS[j].ic}</span><small>${STREAKS[j].c}</small></button>`).join('')}</div>`:''}</div>
   ${B.cmd?`<div class="xm-hint">${B.ord==null?'ทีม A เดินเอง (AI) · แตะคำสั่งเพื่อสั่งการ':'แตะคำสั่งเดิมซ้ำ = ปล่อยให้ AI'}</div>`:''}`;
  d.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const o0=+b.dataset.o;B.ord=B.ord===o0?null:o0;B.pnK='';pnDraw(B);const o=B.ord!=null&&ordersFor(B)[B.ord];feed(o?`📻 ทีม A: ${o.n}`:'📻 ทีม A: อิสระ (AI)');B.f.forEach(f=>{if(f.s===0)f.oK=null})});
  d.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const f=B.f[+b.dataset.u];if(f&&f.hp>0&&f.ult>=99.4&&!(B.emp&&B.emp[0]>0))f.ultGo=1});
  d.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>useStreak(B,0,+b.dataset.s));
  const wb=d.querySelector('[data-wk]');if(wb)wb.onclick=()=>wink(B,0)}
 d.querySelectorAll('[data-u]').forEach(b=>{const f=B.f[+b.dataset.u];const rd=f.hp>0&&f.ult>=99.4&&!(B.emp&&B.emp[0]>0);b.classList.toggle('rd',rd);b.classList.toggle('dead',f.hp<=0);b.querySelector('em').textContent=f.hp<=0?(f.rsT?Math.ceil(f.rsT)+'s':'✕'):rd?'อัลติ!':Math.floor(f.ult)+'%'});
 const sp=d.querySelector('.xm-sp');if(sp)sp.textContent=Math.floor(B.xsp[0]);
 d.querySelectorAll('[data-s]').forEach(b=>{const S=STREAKS[+b.dataset.s];const C=cost(B,0,+b.dataset.s);b.classList.toggle('rd',B.xsp[0]>=C);b.querySelector('small').textContent=C;b.querySelector('.xm-fill').style.height=Math.min(100,B.xsp[0]/C*100)+'%'});
 const wb=d.querySelector('[data-wk]');if(wb){const ok=B.wink&&B.wink.ch[0];wb.classList.toggle('rd',!!ok);wb.disabled=!ok;wb.lastChild.textContent=ok?'Sonar Pulse':B.darkT>0?'ใช้แล้ว':'รอไฟดับ'}
 d.classList.toggle('xm-empd',!!(B.emp&&B.emp[0]>0))}
function scoreBar(B){const wrap=document.querySelector('.ar-wrap.br');if(!wrap)return;const t=wrap.querySelector('.br-title');const d=document.createElement('div');d.className='xm-sc';(t||wrap.firstChild).after(d);B.scEl=d;scDraw(B)}
function scDraw(B){const d=B.scEl;if(!d)return;const k=B.mode,M=B.M;let mid='';
 if(k==='sd'){const S=B.xsd;mid=S.bomb?`💣 ${S.bomb.n} · ${Math.ceil(S.bomb.t)}s`:`⏱ ${Math.ceil(S.t)}s · บุก: ทีม ${S.att?'B':'A'}`}
 else if(k==='dom')mid=B.pts.map(p=>`<i class="o${p.own}">${p.n}</i>`).join('');
 else if(k==='hp')mid=`📍 ย้ายใน ${Math.ceil(B.xhz.t)}s`;else if(k==='esc')mid=`🛏️ ${B.ms[0]}% · ⏱ ${Math.ceil(B.esc.t)}s`;
 const sc=s=>M.round?SER.score[s]:k==='esc'?'':Math.floor(B.ms[s]);
 d.innerHTML=`<span class="s0">${M.round?'':''}${k==='brawl'||k==='ls'||k==='ar'?alive(B,0).length+' คน':sc(0)}</span><em>${M.ic} ${E(M.n)}${M.round?` · รอบ ${SER.round}`:''}${mid?`<small>${mid}</small>`:''}</em><span class="s1">${k==='brawl'||k==='ls'||k==='ar'?alive(B,1).length+' คน':sc(1)}</span>`}
const _hud=brHud;brHud=function(){const r=_hud.apply(this,arguments);try{const B=BR;if(B&&B.mode){pnDraw(B);scDraw(B);const hide=B.cmd&&!(B.uav[0]>0)&&!sideHas(B,0,f=>f.pkIntel||f.spec==='r');B.f.forEach((f,k)=>{const h=B.hud&&B.hud[k];if(!h||!h.el)return;h.el.classList.toggle('xm-hid',hide&&f.s===1);h.el.classList.toggle('xm-uav',!hide&&f.s===1&&B.uav[0]>0);h.el.classList.toggle('xm-emp',!!(B.emp&&B.emp[f.s]>0))})}}catch(e){}return r};

/* ============ result: rounds · rank ============ */
const brXP=(B,win)=>{if(B.xpSent)return;B.xpSent=1;try{dispatchEvent(new CustomEvent('g49br',{detail:Object.assign({win,mode:B.mode,map:B.map},B.cnt||{})}))}catch(e){}};
const _res=brResult;brResult=function(){const B=BR;const r=_res.apply(this,arguments);try{if(!B||!B.mode)return r;if(!B.M.round)brXP(B,B.over.w===0);const el=document.getElementById('brEnd'),w=el&&el.querySelector('.br-win');if(!w)return r;const M=B.M,win=B.over.w,why=B.modeEnd&&B.modeEnd.why;
 if(why)w.insertAdjacentHTML('afterbegin',`<div class="xm-why">${E(why)}</div>`);
 if(M.round){SER.score[win]++;const done=SER.score[win]>=M.win;brXP(B,done&&SER.score[0]>SER.score[1]);
  w.querySelectorAll('.br-wb').forEach(x=>x.style.display=done?'':'none');
  w.insertAdjacentHTML('afterbegin',`<div class="xm-rs"><b class="s0">${SER.score[0]}</b><span>${M.ic} ${done?'จบแมตช์':`รอบ ${SER.round}`}</span><b class="s1">${SER.score[1]}</b></div>`);
  if(!done){SER.round++;let n=3;const bt=document.createElement('button');bt.className='xm-next';w.appendChild(bt);const go=()=>{clearInterval(iv);if(BR===B){B.dead=1;const v0=LSg('g49vsOff',null);LSs('g49vsOff','1');try{brFight(SER.ids,{map:SER.map==='rnd'?undefined:SER.map})}finally{if(v0==null)try{localStorage.removeItem('g49vsOff')}catch(e){}else LSs('g49vsOff',v0)}}};const iv=setInterval(()=>{n--;bt.textContent=`รอบถัดไปใน ${n}…`;if(n<=0)go()},1000);bt.textContent=`รอบถัดไปใน ${n}…`;bt.onclick=go;return r}
  if(SER.rk)rankUpd(w,SER.score[0]>SER.score[1]);SER.round=1;SER.score=[0,0]}
 else if(SER.rk)rankUpd(w,win===0)}catch(e){console.warn(e)}return r};
function rankUpd(w,won){const a=rankOf(RP);RP=Math.max(0,RP+(won?25:-15));LSs('brRP',RP);const b=rankOf(RP);w.insertAdjacentHTML('beforeend',`<div class="xm-rk">${won?'▲ +25':'▼ −15'} แต้มยศ · ${E(b.n)} ${b.p}/100${b.i!==a.i?` · ${b.i>a.i?'เลื่อนยศ!':'ลดยศ'}`:''}</div>`)}

/* ============ API for brx.js screens ============ */
window.BRM={cur:()=>SER.mode?(SER.sub||SER.mode):'brawl',MODES,STREAKS,RANKS,mode:()=>MODE,setMode:k=>{MODE=MOD(k).k;LSs('brMode',MODE)},mod:MOD,sel:()=>SEL.filter(stkOK),setStreaks,stkOK,penOK,rank:()=>rankOf(RP),start:startMatch,cmd:()=>on('brCmd'),stk:()=>on('brStk')};

const css=`
.xm-pn{background:#0b0e11;border-radius:8px;padding:5px 6px;margin:5px 0;display:flex;flex-direction:column;gap:5px;color:#e9edf0}
.xm-row{display:flex;align-items:center;gap:6px}
.xm-ord{flex:1;display:flex;gap:4px}.xm-ord button{flex:1;min-height:40px;background:#171c22;border:1px solid #ffffff26;color:#e9edf0;border-radius:5px;font-size:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;line-height:1.2}.xm-ord button i{font-style:normal;font-size:14px}.xm-ord button.on{background:var(--g49a,#f2a93b);color:#1a1203;border-color:var(--g49a,#f2a93b);font-weight:700}
.xm-ord .xm-wk{border-color:#0e7490;color:#a5f3fc}.xm-ord .xm-wk.rd{background:#0e7490;color:#ecfeff;animation:xmP .5s infinite alternate}.xm-ord .xm-wk:disabled{opacity:.5}
.xm-r2{align-items:stretch}.xm-ult{display:flex;gap:3px}.xm-ult button{position:relative;width:42px;height:46px;padding:0;background:#171c22;border:2px solid #ffffff1f;border-radius:5px;cursor:pointer;overflow:hidden}.xm-ult img{width:100%;height:100%;object-fit:cover;opacity:.55}.xm-ult em{position:absolute;left:0;right:0;bottom:0;font-style:normal;font-size:10px;font-weight:700;background:#0b0e11cc;color:#cfd6dc;text-align:center}
.xm-ult button.rd{border-color:var(--g49a,#f2a93b);animation:xmP .5s infinite alternate}.xm-ult button.rd img{opacity:1}.xm-ult button.rd em{background:var(--g49a,#f2a93b);color:#1a1203}.xm-ult button.dead{opacity:.4}
.xm-stk{flex:1;display:flex;gap:3px;align-items:stretch}.xm-sp{display:flex;align-items:center;justify-content:center;min-width:24px;font-size:15px;color:var(--g49a,#f2a93b)}.xm-stk button{flex:1;position:relative;overflow:hidden;min-height:46px;background:#171c22;border:1px solid #ffffff1f;color:#e9edf0;border-radius:5px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center}.xm-stk span{position:relative;font-size:17px}.xm-stk small{position:relative;font-size:10px;color:#9aa5af}.xm-fill{position:absolute;left:0;right:0;bottom:0;background:#f2a93b33}.xm-stk button.rd{border-color:var(--g49a,#f2a93b)}.xm-stk button.rd small{color:var(--g49a,#f2a93b)}.xm-stk button:disabled{opacity:.7}
.xm-hint{font-size:10px;color:#64748b;text-align:center}.xm-empd .xm-ult,.xm-empd .xm-ord{filter:saturate(.2)}
.xb-talk{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin:4px 0;min-height:0}
.xb-talk .v27sb{position:static!important;inset:auto!important;display:flex;flex-direction:column;gap:3px;width:auto!important;max-width:none!important;pointer-events:none}.xb-talk .v27sb.s0{grid-column:1}.xb-talk .v27sb.s1{grid-column:2}
.xb-talk .v27sp{display:flex;align-items:flex-start;gap:6px;background:none!important;border:0!important;border-radius:3px!important;box-shadow:none!important;padding:5px 8px!important;color:#e9edf0!important;font-size:12px!important;line-height:1.4;animation:xtIn .3s ease-out;max-width:none!important}
.xb-talk .s0 .v27sp{background:linear-gradient(90deg,rgba(250,204,21,.3),rgba(250,204,21,.07) 75%,transparent)!important;border-left:3px solid #facc15!important}
.xb-talk .s1 .v27sp{flex-direction:row-reverse;text-align:right;background:linear-gradient(-90deg,rgba(239,68,68,.32),rgba(239,68,68,.07) 75%,transparent)!important;border-right:3px solid #ef4444!important}
.xb-talk .v27sp img{width:22px!important;height:22px!important;border-radius:3px!important;flex:none}.xb-talk .v27sp span{display:block}.xb-talk .v27sp b{display:inline;color:#facc15;font-weight:700;margin-right:4px}.xb-talk .s1 .v27sp b{color:#fca5a5}.xt-t{font-style:normal;font-size:10px;color:#8d98a3;margin-right:4px}.xb-talk .v27sp span{word-break:break-word}
.xb-talk .v27sp.out{opacity:0;transition:opacity .3s}@keyframes xtIn{from{opacity:0;transform:translateY(6px)}}
.v27sb .xt-t{display:none}.xb-talk .xt-t{display:inline}
.xm-cmp .br-title{display:none}.xm-cmp .bh{padding:2px 5px!important;min-height:0}.xm-cmp .bh img{width:26px!important;height:26px!important}.xm-cmp .bh-cd{display:none!important}.xm-cmp .bh-i b{font-size:11.5px}.xm-cmp .bh-col{gap:2px!important}.xm-cmp .xb-hl{height:14px;margin:1px 10px 2px}.xm-cmp .xb-hl .ln{top:6px}.xm-cmp .xb-hl .bx-pi,.xm-cmp .xb-hl svg{width:13px;height:13px}.xm-cmp .xm-sc{padding:3px 8px;margin:2px 0}.xm-cmp .bh-row{margin-bottom:4px}@media(max-width:600px){.xm-cmp #brC{width:min(320px,100%)!important;height:auto!important;aspect-ratio:1;margin:0 auto;display:block}.xm-cmp .xm-hint{display:none}.xm-cmp .br-bar{padding:2px!important;margin:3px 0!important}.xm-cmp .br-bar button{min-height:32px;padding:2px 8px}.xm-cmp .bh{gap:4px!important}.xm-cmp .bh-hp{height:12px}.xm-cmp .bh-ul{height:3px}}
@keyframes xmP{to{filter:brightness(1.25)}}
.xm-sc{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#0b0e11;color:#e9edf0;border-radius:6px;padding:5px 10px;margin:4px 0;font-weight:800}.xm-sc .s0{color:#facc15;font-size:18px}.xm-sc .s1{color:#f87171;font-size:18px}.xm-sc em{font-style:normal;font-size:12.5px;text-align:center;display:flex;flex-direction:column;align-items:center}.xm-sc small{font-size:11px;color:#9aa5af;font-weight:600;display:flex;gap:4px}.xm-sc i{font-style:normal;padding:0 5px;border-radius:3px;background:#334155}.xm-sc i.o0{background:#facc15;color:#1a1203}.xm-sc i.o1{background:#ef4444}
.xm-hid .bh-ul i{opacity:0}.xm-hid .bh-ul{position:relative}.xm-hid .bh-ul::after{content:'?';position:absolute;right:2px;top:-5px;font-size:10px;color:#9aa5af}.xm-hid .bcd{filter:grayscale(1) brightness(.6)}.xm-hid+.xb-hl .nd:not(.on){visibility:hidden}
.xm-uav{box-shadow:0 0 0 2px #5dcaa5 inset}.xm-emp{filter:grayscale(1) brightness(.6);animation:xmS .15s infinite}@keyframes xmS{50%{transform:translateX(1px)}}
.xm-rs{display:flex;align-items:center;justify-content:center;gap:12px;font-size:13px;margin-bottom:4px}.xm-rs b{font-size:26px}.xm-rs .s0{color:#facc15}.xm-rs .s1{color:#f87171}
.xm-why{font-size:12px;opacity:.8;margin-bottom:2px}.xm-next{margin-top:8px;background:var(--g49a,#f2a93b);color:#1a1203;border:0;border-radius:6px;padding:8px 16px;font-weight:800;cursor:pointer}.xm-rk{margin-top:8px;font-size:13px;font-weight:700;color:var(--g49a,#f2a93b)}
`;const st=document.createElement('style');st.id='brm-css';st.textContent=css;document.head.appendChild(st);
})();
