/* 🎧 🕶️ 🔎 three secret variants (22 Dec): Shockz กันตพิชญ์ · Matrix สิริกร · Detective ศิวัจน์.
   Loaded after v27.js on purpose: existing characters keep their roster index. Same HP/damage boost as every earned secret (index.html EARN_*). */
try{(function(){
const R=()=>Math.random(),T=()=>BR.time,D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),live=f=>f&&f.hp>0&&!f.bench&&!f.off;
const foes=f=>BR.f.filter(e=>e.s!==f.s&&live(e)),near=(o,L,r)=>L.filter(e=>D(e,o)<r);
const pop=(f,t,c='#fde68a',z=15)=>brPop(f.x,f.y-f.r-30,t,c,z),cl=v=>Math.max(30,Math.min(BR_W-30,v));
const wave=(f,r,d,fx)=>{(f.g.wv=f.g.wv||[]).push({r:20,m:r,d,fx,hit:new Set()})};
const V=[
 {name:'Shockz กันตพิชญ์',real:'กันตพิชญ์ ศุภนุกูลสมัย',img:'img/x55.jpg?v=1',s:[4.4,4.2,3.8,3.8,4.4],cls:'ctrl',hp:900,aura:['#94a3b8','🎧','ring'],
  notes:{pros:['ฟังเพลงไปด้วย ได้ยินทุกอย่างรอบตัวไปด้วย','จังหวะไม่เคยหลุด'],cons:['ลืมชาร์จหูฟังก่อนออกวิ่ง','เปิดเพลงเดิมวนทั้งวัน']},
  fx:{pa:{n:'หูเปิด',d:'หลบ 10%',dodge:.1},ul:{n:'ฟูลวอลุ่ม',d:'โจมตี 5 ครั้ง ครั้งละ 9',hits:[5,9]},qk:{n:'แบตหมด',d:'8% เสียเทิร์น',skip:.08},sk:[{n:'เปลี่ยนเพลง',d:'หลบการโจมตีครั้งถัดไป และ Mana +15',mp:20,cd:3,e:{dodgeNext:1,mana:15}},{n:'คลื่นสั่น',d:'ดาเมจ 14 + Workskill×2',mp:25,cd:2,e:{dmg:[14,4,2]}}]},
  br:{t:'Open-Ear Guy',sp:1.1,wp:{n:'คลื่นนำเสียง',ic:'🔊',k:'gun',d:17,cd:.7},ab:{n:'ดรอปจังหวะ',ic:'🎧',cd:8,e:{}},ul:{n:'ฟูลวอลุ่ม',ic:'📶',e:{}}},
  abD:'ปล่อยคลื่นเสียง 3 ลูกซ้อน ลูกละ 20 · โดนแล้วช้า 1.2 วิ',ulD:'4 วิ ปล่อยคลื่นทุก 0.8 วิ ลูกละ 24 · วิ่งเร็วขึ้น 35%',
  sig:{n:'หูเปิด',d:'ได้ยินทุกอย่างรอบตัว: ทุก 6 วิ เตรียมตัวไว้ก่อน ดาเมจที่โดนครั้งถัดไปลดลง 60% แล้วสวนด้วยคลื่นเสียง 18 · สกิลปล่อยคลื่น 3 ลูกซ้อน · Ult ปล่อยคลื่นตามจังหวะ 4 วิ และวิ่งเร็วขึ้น',
   step:(f,dt)=>{const g=f.g;g.t=(g.t||0)+dt;if(g.t>6&&!g.rd){g.rd=1}
    (g.q=(g.q||[])).slice().forEach(q=>{if(T()>=q.at){g.q.splice(g.q.indexOf(q),1);wave(f,q.r,q.d,q.fx)}});
    if(g.b==null)g.b=f.sp;if(g.fv>T()){f.sp=g.b*1.35;g.bt=(g.bt||0)-dt;if(g.bt<=0){g.bt=.8;wave(f,230,24,1);if(!BR.sim)BR.shake=Math.max(BR.shake||0,.25)}}else f.sp=g.b;
    (g.wv=(g.wv||[]).filter(w=>w.r<w.m)).forEach(w=>{w.r+=330*dt;foes(f).forEach(e=>{if(!w.hit.has(e)&&D(e,f)<w.r+e.r){w.hit.add(e);brDmg(f,e,w.d,'ps');if(w.fx)e.st.slow=Math.max(e.st.slow||0,1.2)}})})},
   in:(f,s,a)=>{if(f.g.rd&&a>4){f.g.rd=0;f.g.t=0;pop(f,'🎧 ได้ยินแล้ว','#cbd5e1',14);wave(f,150,18,0);return a*.4}return a},
   ab:f=>{const t=T();f.g.q=(f.g.q||[]).concat([0,.28,.56].map(o=>({at:t+o,r:190,d:20,fx:1})));pop(f,'🎧 ดรอป!','#cbd5e1',16)},
   ult:f=>{f.g.fv=T()+4;f.g.bt=0;brBan('📶 ฟูลวอลุ่ม!','#cbd5e1')},
   draw:(f,x)=>{x.save();x.lineWidth=3;x.strokeStyle='#cbd5e1';(f.g.wv||[]).forEach(w=>{x.globalAlpha=Math.max(0,.75*(1-w.r/w.m));x.beginPath();x.arc(f.x,f.y,w.r,0,6.28);x.stroke()});if(f.g.rd){x.globalAlpha=.8;x.lineWidth=2;x.setLineDash([5,5]);x.beginPath();x.arc(f.x,f.y,f.r+7,0,6.28);x.stroke()}x.restore()}},
  q:['ลง Brawl 20 แมตช์ด้วยกันตพิชญ์',B=>[+(B.n||0),20],'mBrawl'],ln:['เปิดเพลงแล้ว เริ่มได้','เพลงยังไม่จบเลย 🎧'],
  bio:'กันตพิชญ์ในร่างนี้วิ่งไปกับเพลงโดยไม่ปิดหูตัวเอง เขาได้ยินทั้งเบสและเสียงฝีเท้าข้างหลัง คนที่คิดจะย่องเข้ามาจึงโดนจังหวะถัดไปก่อนเสมอ'},
 {name:'Matrix สิริกร',real:'สิริกร ปิติเจริญกุล',img:'img/x56.jpg?v=1',s:[4.6,4.0,3.8,3.8,4.4],cls:'ctrl',hp:860,aura:['#22c55e','🕶️','spark'],
  notes:{pros:['มองเห็นโค้ดของทุกอย่าง','ยกมือทีเดียวกระสุนหยุด'],cons:['ใส่แว่นดำในห้องเรียน','อธิบายความจริงของโลกนานไป']},
  fx:{pa:{n:'เห็นโค้ด',d:'หลบ 12%',dodge:.12},ul:{n:'เวลาช้าลง',d:'ดาเมจ 26 + Academic×3 และศัตรูมึน 1 เทิร์น',dmg:[26,0,3],stun:1},qk:{n:'แว่นมืดไป',d:'8% โจมตีพลาด',miss:.08},sk:[{n:'หยุดกระสุน',d:'หลบการโจมตีครั้งถัดไป และ Mana +15',mp:20,cd:3,e:{dodgeNext:1,mana:15}},{n:'แก้โค้ด',d:'ดาเมจ 16 + Academic×2',mp:25,cd:2,e:{dmg:[16,0,2]}}]},
  br:{t:'Code Guy',wp:{n:'สายโค้ดเขียว',ic:'🟩',k:'beam',d:20,cd:.85,col:'#4ade80'},ab:{n:'หยุดกระสุน',ic:'✋',cd:9,e:{}},ul:{n:'เวลาช้าลง',ic:'🕶️',e:{}}},
  abD:'2 วิ กระสุนศัตรูรอบตัวหยุดกลางอากาศ แล้วพุ่งกลับไปหาศัตรู (ขั้นต่ำ 4 นัด)',ulD:'3.5 วิ ศัตรูทุกคนช้าลง · เขาหลบ 40% และแรงขึ้น 30%',
  sig:{n:'หลบกระสุน',d:'หลบการโจมตี 12% · สกิลหยุดกระสุน 2 วิ: กระสุนศัตรูที่เข้าใกล้ค้างกลางอากาศ แล้วพุ่งกลับไปหาศัตรู ยิ่งหยุดได้มากยิ่งยิงคืนมาก · Ult เวลาช้าลง 3.5 วิ ศัตรูช้า เขาหลบ 40% และแรงขึ้น',
   step:f=>{const g=f.g;if(!g.hold)return;BR.pj=BR.pj.filter(p=>{if(p.o&&p.o.s!==f.s&&D(p,f)<165&&g.ct.length<14){g.ct.push({x:p.x,y:p.y,d:Math.min(40,p.d||16)});return false}return true});
    if(T()>=g.hold){g.hold=0;const e=brFoe(f);while(g.ct.length<4){const a=R()*6.28;g.ct.push({x:cl(f.x+Math.cos(a)*70),y:cl(f.y+Math.sin(a)*70),d:16})}
     if(e)g.ct.forEach(c=>{const a=Math.atan2(e.y-c.y,e.x-c.x);BR.pj.push({o:f,x:c.x,y:c.y,vx:Math.cos(a)*380,vy:Math.sin(a)*380,sp:380,d:c.d,ic:'⚪',b:0,life:2.2,w:null,boom:0,hom:0,sz:14,hit:0})});pop(f,'✋ คืนให้ '+g.ct.length+' นัด','#86efac',16);g.ct=[]}},
   in:(f,s,a)=>{if(s&&s!==f&&a>0&&R()<(f.g.bt>T()?.4:.12)){pop(f,'🕶️ หลบ','#86efac',13);return 0}return a},
   out:(f,t,a)=>f.g.bt>T()?a*1.3:a,
   ab:f=>{f.g.hold=T()+2;f.g.ct=[];pop(f,'✋ หยุด','#86efac',17)},
   ult:f=>{f.g.bt=T()+3.5;foes(f).forEach(e=>{e.st.slow=Math.max(e.st.slow||0,3.5)});brBan('🕶️ เวลาช้าลง','#86efac')},
   draw:(f,x)=>{const g=f.g;x.save();if(g.hold){x.globalAlpha=.5;x.strokeStyle='#4ade80';x.lineWidth=2;x.setLineDash([3,7]);x.beginPath();x.arc(f.x,f.y,165,0,6.28);x.stroke();x.setLineDash([]);x.globalAlpha=1;x.fillStyle='#e5e7eb';(g.ct||[]).forEach(c=>{x.beginPath();x.arc(c.x,c.y,4.5,0,6.28);x.fill()})}
    if(g.bt>T()){x.globalAlpha=.3;x.fillStyle='#4ade80';x.font='13px monospace';for(let i=0;i<14;i++){const cx=(i+.5)*BR_W/14;for(let j=0;j<4;j++)x.fillText((i*7+j*3+Math.floor(T()*6))%2?'1':'0',cx,(T()*120+i*53+j*34)%BR_W)}}x.restore()}},
  q:['ชนะ Brawl ภายใน 60 วินาทีด้วยสิริกร',B=>[+(B.fast||0),1],'mBrawl'],ln:['ผมเห็นโค้ดของคุณแล้ว','กระสุนไม่เคยมีอยู่จริง 🕶️'],
  bio:'สิริกรในร่างนี้มองสนามเป็นบรรทัดโค้ด กระสุนทุกนัดเป็นแค่ตัวแปรที่เขาสั่งหยุดได้ และคนยิงมักได้กระสุนของตัวเองคืนก่อนจะเข้าใจว่าเกิดอะไรขึ้น'},
 {name:'Detective ศิวัจน์',real:'ศิวัจน์ วัฒนะศรีพงษ์',img:'img/x57.jpg?v=1',s:[4.8,3.6,4.0,4.4,4.4],cls:'mark',hp:860,aura:['#b45309','🔎','ring'],
  notes:{pros:['มองปราดเดียวก็รู้ว่าใครโกหก','จดทุกเบาะแสไม่มีตก'],cons:['ใส่เสื้อโค้ตในหน้าร้อน','สงสัยทุกคน รวมถึงพนักงานส่งของ']},
  fx:{pa:{n:'ช่างสังเกต',d:'คริติคอล +12%',crit:.12},ul:{n:'ไขคดี',d:'ดาเมจ 26 + Academic×3 คริติคอลแน่นอน',dmg:[26,0,3],critSure:1},qk:{n:'คิดนาน',d:'8% เสียเทิร์น',skip:.08},sk:[{n:'สอบปากคำ',d:'ศัตรูมึน 1 เทิร์น',mp:35,cd:4,e:{stun:1}},{n:'หลักฐานมัดตัว',d:'ดาเมจ 14 + Academic×2',mp:25,cd:2,e:{dmg:[14,0,2]}}]},
  br:{t:'Detective Guy',wp:{n:'แว่นขยายรวมแสง',ic:'🔎',k:'beam',d:16,cd:.7,col:'#fde68a'},ab:{n:'สอบปากคำ',ic:'🗒️',cd:9,e:{}},ul:{n:'ไขคดี',ic:'⚖️',e:{}}},
  abD:'ศัตรูใกล้สุดใช้สกิลไม่ได้ 2 วิ · ดาเมจ 25 · ได้เบาะแส 3 ชิ้นทันที',ulD:'โผล่ข้างผู้ต้องสงสัยที่มีเบาะแสมากสุด ดาเมจ 45 + เบาะแสละ 10 (สูงสุด 8) · หยุด 1.2 วิ',
  sig:{n:'เก็บเบาะแส',d:'ทุกการโจมตีที่โดนเก็บเบาะแสจากศัตรูคนนั้น 1 ชิ้น (สูงสุด 8) ครบ 5 ชิ้น = รู้จุดอ่อน ทั้งทีมตีคนนั้นแรงขึ้น 10% · สกิลสอบปากคำปิดปากศัตรู · Ult ไขคดี ยิ่งเบาะแสมากยิ่งแรง แล้วเริ่มคดีใหม่',
   out:(f,t,a)=>{if(t&&t.s!==f.s&&!(f.g.cc>T())){f.g.cc=T()+.35;const C=f.g.cl=f.g.cl||new Map(),n=Math.min(8,(C.get(t)||0)+1);C.set(t,n);if(n===5)brPop(t.x,t.y-t.r-22,'🔎 รู้จุดอ่อน','#fde68a',15)}return a},
   foeIn:(f,e,a)=>f.g.cl&&f.g.cl.get(e)>=5?a*1.1:a,
   ab:f=>{const e=brFoe(f);if(!e||!live(e))return;const C=f.g.cl=f.g.cl||new Map();C.set(e,Math.min(8,(C.get(e)||0)+3));e.st.sil=Math.max(e.st.sil||0,2);brDmg(f,e,25,'ps');brPop(e.x,e.y-e.r-20,'🗒️ ตอบมา!','#fde68a',15)},
   ult:f=>{const C=f.g.cl=f.g.cl||new Map(),e=foes(f).sort((a,b)=>(C.get(b)||0)-(C.get(a)||0)||D(a,f)-D(b,f))[0];if(!e)return;const n=C.get(e)||0,d=D(e,f)||1,k=f.r+e.r+10;f.x=cl(e.x+(e.x-f.x)/d*k);f.y=cl(e.y+(e.y-f.y)/d*k);C.delete(e);f.g.cc=T()+1;e.st.frz=Math.max(e.st.frz||0,1.2);brDmg(f,e,45+10*n,'ult');brBan('⚖️ คนร้ายคือ… '+nm1(e.p.name),'#fde68a')},
   drawAll:(f,x)=>{(f.g.cl||new Map()).forEach((n,e)=>{if(!live(e))return;x.save();x.fillStyle=n>=5?'#fbbf24':'#e7e5e4';for(let i=0;i<n;i++)x.fillRect(e.x-n*3.5+i*7,e.y-e.r-9,5,5);x.restore()})}},
  q:['ชนะ Brawl 8 ครั้งด้วยศิวัจน์',B=>[+(B.w||0),8],'mBrawl'],ln:['ทุกคนอยู่นิ่งๆ ผมกำลังคิด','ปิดคดี 🔎'],
  bio:'ศิวัจน์ในร่างนักสืบไม่รีบสรุป เขาเก็บทีละเบาะแสจนภาพครบ แล้วค่อยเดินไปยืนข้างคนที่คิดว่าตัวเองรอด'}];
V.forEach(v=>{const n=v.name,b=v.real,P={i:RGP.length,name:n,s:v.s,rar:3,secret:true,cat:'ลับ',real:b,notes:v.notes,img:v.img,ov:Math.round(v.s.reduce((a,c)=>a+c,0)/5*100)/100};
 RGP.push(P);SECRET.push(P);RGFX[n]=v.fx;v.br.ab.d=v.abD;v.br.ul.d=v.ulD;BR_K[n]=Object.assign({},v.br,{sig:{ic:'✨',n:v.sig.n,d:v.sig.d}});BR_HP[n]=v.hp;BR_CLASS[n]=v.cls;
 if(window.SIG)SIG[n]=v.sig;if(typeof AURA!=='undefined')AURA[n]=v.aura;if(typeof FAMS!=='undefined'){(FAMS[b]=FAMS[b]||[]).push(n);FAM_OF[n]=b}
 (window.SEC_DEC7=window.SEC_DEC7||[]).push(n);if(window.V27){V27.Q[n]=v.q;if(V27.LN)V27.LN[n]=v.ln}});
addEventListener('load',()=>{try{V.forEach(v=>{if(window.DZ_VAR)DZ_VAR[v.name]=v.bio});V27.qCheck(1)}catch(e){}});
})()}catch(e){console.warn('var12',e)}
