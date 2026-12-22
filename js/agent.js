

/* ---------- 🕶️ secret: สายลับ กันตพิชญ์ ---------- */
try{const N=AGENT.name;
 BR_K[N]={t:'Secret Agent',agentP:1,wp:{n:'ปืนเก็บเสียง',ic:'🔫',k:'agent',d:6.5,cd:.5},ab:{n:'เขย่า ไม่คน',ic:'🍸',cd:9,e:{agentSkill:1}},ul:{n:'ใบอนุญาตฆ่า',ic:'🎯',e:{agentUlt:1}},ps:{k:'agent',ic:'🕶️',n:'มาดสายลับ',d:'ยิงลำแสงทะลุ 2 นัด/วิ แม็ก 20 นัด รีโหลด 3–5 วิ · ไม่โดนตี 3 วิ → HEADSHOT ×2 · นัดสุดท้ายของแม็กเป็น HEADSHOT เสมอ'}};
 BR_HP[N]=900;
 FX[N]={pa:{n:"มาดสายลับ",d:"คริติคอล +15%",crit:.15},ul:{n:"ใบอนุญาตฆ่า",d:"ดาเมจ 45",dmg:[45]},qk:{n:"แอบชอบเบส",d:"10% โจมตีพลาด",miss:.1}};
 SUP['สายลับ']={ic:'🔫',n:'ยิงคุ้มกัน',d:'ยิงลำแสงทะลุใส่ศัตรู ดาเมจ 60',cd:16,e:{agentRay:60}};
 FB_ULT['สายลับ']={ic:'🔫',n:'ยาสลบ',d:'ยิงยาสลบใส่ผู้ถือบอล หลับ 2 วิ บอลหลุด',k:'tgt',f:(F,pl,c)=>{if(fbOk(c)){c.frz=2;fbLoose(F,c,Math.random()*6.28,80)}}};
 setTimeout(()=>{BA_UL['สายลับ']={ic:'🎯',n:'ใบอนุญาตฆ่า',d:'สไนเปอร์ทะลุทั้งคอลัมน์ (−3) และตีบอส ×2',f:X=>{const c=Math.floor(X.px/(BA_BW+4));baDmgBlocks(X,baCol(X,[c]),3);baBossHit(X,X.dmg*2);X.laser=Math.max(X.laser,.3)}};},0);
}catch(e){console.warn('agent',e)}
try{const N=DOC.name;
 BR_K[N]={t:'Jack of All Trades',johnP:1,wp:{n:'มะเขือยาว',ic:'🍆',k:'melee',d:30},ab:{n:'Jack of All Trades',ic:'🃏',cd:9,e:{johnSkill:1}},ul:{n:'อาชีพสุ่ม',ic:'🎲',e:{johnUlt:1}},ps:{k:'john',ic:'🍑',n:'แอบหลัง',d:'ตีโดนจากด้านหลังศัตรู ดาเมจ +70%'}};
 BR_HP[N]=1080;
 FX[N]={pa:{n:'แอบหลัง',d:'คริติคอล +15%',crit:.15},ul:{n:'อาชีพสุ่ม',d:'ดาเมจ 40 และทำให้มึน',dmg:[40],stun:1},qk:{n:'หิวข้าวบ่อย',d:'10% โจมตีพลาด',miss:.1}};
 SUP['จอห์นนี่']={ic:'🩺',n:'ตรวจอาการ',d:'ฟื้น 18% และล้างสถานะแย่',cd:16,e:{healPct:.18,cleanse:1}};
 FB_ULT['จอห์นนี่']={ic:'🙏',n:'สวัสดีครับ',d:'ไหว้ผู้ถือบอล เขาไหว้ตอบ 1.5 วิ บอลหลุด',k:'tgt',f:(F,pl,c)=>{if(fbOk(c)){c.frz=1.5;fbLoose(F,c,Math.random()*6.28,70)}}};
 setTimeout(()=>{BA_UL['จอห์นนี่']={ic:'💉',n:'ฉีดยา',d:'บล็อกสุ่ม 10 ก้อน −2 และตีบอส ×2',f:X=>{baDmgBlocks(X,rgShuf(X.blocks).slice(0,10),2);baBossHit(X,X.dmg*2)}};},0);
}catch(e){console.warn('doc',e)}
/* ---------- 🔑 code-only trio: บูตัวจริง · The special 21 ภารุจ · LGTV ปาลิน ---------- */
const CXSTEP={},CXAB={},CXUL={};
function cxFoes(f){return BR.f.filter(e=>e.s!==f.s&&e.hp>0&&!e.bench&&!e.off&&!e.domOut)}
function cxNear(f,r=1e9){let b=null,bd=r;for(const e of cxFoes(f)){const d=Math.hypot(e.x-f.x,e.y-f.y);if(d<bd){bd=d;b=e}}return b}
function cxCharm(src,g,dur){if(!g||g.st.inv||g.hp<=0)return;g.st.dis=Math.max(g.st.dis||0,dur);const a=Math.atan2(src.y-g.y,src.x-g.x);g.vx=Math.cos(a);g.vy=Math.sin(a);brPop(g.x,g.y-g.r-20,'😍','#f9a8d4',18)}
function cxMut(f,n){const D=BR.dom;if(D&&D.k==='sab'&&D.o===f)return;f.mut=Math.min(100,(f.mut||0)+n)}
function cxClamp(f,v){const m=Math.max(BR.sd||0,BR.sdD||0)+f.r;return Math.max(m,Math.min(BR_W-m,v))}
/* domains */
function domStart(B,D){if(B.dom)domEnd(B,1);B.dom=D}
function domEnd(B,cut){const D=B.dom;if(!D)return;B.dom=null;B.sdD=0;
 if(D.k==='sab'){B.f.forEach(e=>{if(e.domOut){e.domOut=0;e.st.frz=0;e.st.inv=0}});const f=D.o,g=D.g;f.st.grow=0;f.mut=0;f.ult=0;
  if(!cut&&f.hp>0&&g&&g.hp>0&&!B.over){B.booms.push({x:g.x,y:g.y,r:90,life:.6});B.shake=.6;brPop(g.x,g.y-g.r-30,'🌌 โดเมนยุบ!','#c084fc',20);brDmg(f,g,Math.round(g.mx*.15),'ult',{raw:1,pierce:1})}}
 if(D.k==='pln')B.palB=[]}
function domStep(B,dt){const D=B.dom;if(!D)return;D.t-=dt;if(D.o.hp<=0||B.over){domEnd(B,1);return}
 if(D.k==='sab'){if(!D.g||D.g.hp<=0){domEnd(B,1);return}B.sdD=Math.min(BR_W*.2,(10-D.t)/10*BR_W*.2);D.g.st.slow=Math.max(D.g.st.slow||0,.2)}
 if(D.k==='pln'){D.tk=(D.tk||0)-dt;if(D.tk<=0){D.tk=.5;cxFoes(D.o).forEach(e=>{if((B.palB||[]).some(b=>Math.hypot(b.x-e.x,b.y-e.y)<24+e.r)){e.st.slow=Math.max(e.st.slow||0,.6);brDmg(D.o,e,5,'dot');brPop(e.x,e.y-e.r,'🌹','#fda4af',12)}});B.f.forEach(a=>{if(a.s===D.o.s&&a.hp>0&&!a.bench)brHeal(a,a.mx*.01)})}}
 if(D.t<=0)domEnd(B)}
function domDraw(x,B){const D=B.dom;if(!D)return;const t=B.time,W=BR_W;x.save();
 if(D.k==='sab'){const m=B.sdD||0;x.fillStyle='rgba(5,0,12,.92)';x.fillRect(0,0,W,W);const g=x.createRadialGradient(W/2,W/2,10,W/2,W/2,W*.6);g.addColorStop(0,'rgba(59,7,100,.9)');g.addColorStop(1,'rgba(10,0,20,.95)');x.fillStyle=g;x.fillRect(m,m,W-2*m,W-2*m);
  x.strokeStyle='rgba(168,85,247,.9)';x.lineWidth=3;x.beginPath();const L=W-2*m,N=40;for(let s=0;s<4;s++)for(let i=0;i<=N;i++){const u=i/N,w=Math.sin(u*18+t*6+s)*5;let px,py;if(s===0){px=m+u*L;py=m+w}else if(s===1){px=W-m+w;py=m+u*L}else if(s===2){px=W-m-u*L;py=W-m+w}else{px=m+w;py=W-m-u*L}i||s?x.lineTo(px,py):x.moveTo(px,py)}x.closePath();x.stroke();
  x.globalAlpha=.5;x.fillStyle='#c084fc';x.font='bold 13px sans-serif';x.textAlign='center';x.fillText('🌌 TRISONOMY · '+Math.ceil(D.t),W/2,m+18)}
 if(D.k==='pln'){x.fillStyle='rgba(251,207,232,.38)';x.fillRect(0,0,W,W);for(let i=0;i<W;i+=26){const on=(Math.floor(t*4)+i/26)%3<2;x.fillStyle=on?'rgba(254,240,138,.95)':'rgba(254,240,138,.35)';[[i,8],[i,W-8],[8,i],[W-8,i]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,3,0,6.28);x.fill()})}
  x.font='14px sans-serif';x.textAlign='center';x.textBaseline='middle';x.globalAlpha=.75;for(let i=0;i<22;i++){const px=(i*53+Math.sin(t+i)*20+t*12)%W,py=(i*97+t*45)%W;x.fillText('🌸',px,py)}x.globalAlpha=1;
  (B.palB||[]).forEach(b=>{x.strokeStyle='rgba(190,18,60,.6)';x.setLineDash([3,3]);x.beginPath();x.arc(b.x,b.y,24,0,6.28);x.stroke();x.setLineDash([]);x.font='22px sans-serif';x.fillText('🌹',b.x,b.y)})}
 x.restore()}
function cxIn(src,tgt,d,kind){const B=BR,K=src.k.cxK;
 if(K==='boo'&&(kind==='wp'||kind==='hit')){const m=(src.pMv||1)/(src.booB||1);d*=m;if(m>=1.9&&!(src.booPp>B.time)){src.booPp=B.time+.4;brPop(tgt.x,tgt.y-tgt.r-24,'💨 '+Math.round(d),'#fdba74',16)}
  if(src.booCh>B.time&&!tgt.st.inv){src.booCh=0;tgt.st.frz=Math.max(tgt.st.frz||0,1);brPop(tgt.x,tgt.y-tgt.r-36,'😱 ชน!','#fed7aa',16)}
  if(src.booUT>B.time&&!tgt.st.inv){const a=Math.atan2(tgt.y-src.y,tgt.x-src.x);tgt.vx=Math.cos(a);tgt.vy=Math.sin(a);tgt.st.dash=Math.max(tgt.st.dash||0,.5);tgt.st.conf=Math.max(tgt.st.conf||0,1)}}
 if(K==='sab'&&kind==='wp')cxMut(src,4);
 if(K==='aml'&&kind!=='dot'){if(src.amlQ>B.time)d*=AML_Q;if(tgt.amlMk>B.time&&tgt.amlBy===src)d*=1.2}
 if(K==='pln'&&kind==='wp'){const dm=B.dom&&B.dom.k==='pln'&&B.dom.o===src;if(Math.random()<(dm?.3:.1))cxCharm(src,tgt,1)}
 return d}
/* 😱 บูตัวจริง */
CXSTEP.boo=(f,dt)=>{const B=BR;if(!f.cxI){f.cxI=1;f.booB=f.pMv||1}const ch=f.booCh>B.time,ul=f.booUT>B.time;f.pMv=f.booB*1.2*(ch?2:1)*(ul?1.6:1);
 f.booAi=(f.booAi||0)-dt;if(ch||f.booAi<=0){f.booAi=BOO_AI;const g=cxNear(f);if(g&&!f.st.conf){const a=Math.atan2(g.y-f.y,g.x-f.x);f.vx=Math.cos(a);f.vy=Math.sin(a)}}
 if(ul){f.booPn=(f.booPn||0)-dt;if(f.booPn<=0){f.booPn=.5;cxFoes(f).forEach(e=>{if(Math.hypot(e.x-f.x,e.y-f.y)<120+e.r&&!e.st.inv){e.st.conf=Math.max(e.st.conf||0,.6);const a=Math.atan2(e.y-f.y,e.x-f.x);e.vx=Math.cos(a);e.vy=Math.sin(a)}})}}};
let BOO_AI=.9;CXAB.boo=f=>{f.booCh=BR.time+1.2;f.st.dash=Math.max(f.st.dash||0,1.2);brPop(f.x,f.y-f.r-30,'😱 เห้ยยย!','#fed7aa',16)};
CXUL.boo=f=>{f.booUT=BR.time+6;BR.shake=.4};
/* ⚡ The special 21 ภารุจ */
CXSTEP.sab=(f,dt)=>{const B=BR,D=B.dom,inD=D&&D.k==='sab'&&D.o===f;f.mut=f.mut||0;f.ult=f.mut;
 const g=inD&&D.g&&D.g.hp>0?D.g:cxNear(f);f.swT=(f.swT||0)-dt;f.thT=(f.thT||0)-dt;if(f.swA)f.swA.t-=dt;
 if(g&&!f.st.frz&&!f.st.dis){const R=f.r*(f.st.grow?1.5:1),dd=Math.hypot(g.x-f.x,g.y-f.y);
  if(dd<R+g.r+38){if(f.swT<=0){f.swT=SAB_SW;f.swA={a:Math.atan2(g.y-f.y,g.x-f.x),t:.14};brDmg(f,g,SAB_D,'wp')}}
  else if(dd>150&&f.thT<=0){f.thT=1.4;brShot(f,Math.atan2(g.y-f.y,g.x-f.x),18,{boom:1,ic:'🗡️'})}}
 f.fcT=(f.fcT??3)-dt;if(f.fcT<=0&&!f.frc){f.fcT=inD?3:6;const v=g;if(v&&!v.st.inv){const m=Math.max(B.sd||0,B.sdD||0),lo=v.r+m,hi=BR_W-v.r-m,o=[[lo,v.y],[hi,v.y],[v.x,lo],[v.x,hi]],w=o.reduce((a,b)=>Math.hypot(b[0]-v.x,b[1]-v.y)<Math.hypot(a[0]-v.x,a[1]-v.y)?b:a);f.frc={v,x0:v.x,y0:v.y,tx:w[0],ty:w[1],t:0};brPop(v.x,v.y-v.r-22,'✋ The Force','#c4b5fd',14)}}
 if(f.frc){const F=f.frc,v=F.v;F.t+=dt;const k=Math.min(1,F.t/.3);if(v.hp>0){v.x=F.x0+(F.tx-F.x0)*k;v.y=F.y0+(F.ty-F.y0)*k}if(k>=1||v.hp<=0){f.frc=null;if(v.hp>0&&!v.st.inv){B.shake=.3;brPop(v.x,v.y-v.r-10,'💥','#fff',22);v.st.frz=Math.max(v.st.frz||0,.5);brDmg(f,v,inD?80:40,'ab');cxMut(f,8)}}}
 if(f.chT>B.time){f.chK=(f.chK||0)-dt;if(f.chK<=0){f.chK=1/6;let s=f;const hit=[];for(let j=0;j<3;j++){let b=null,bd=j?160:1e9;for(const e of cxFoes(f)){if(hit.includes(e))continue;const q=Math.hypot(e.x-s.x,e.y-s.y);if(q<bd){bd=q;b=e}}if(!b)break;const mx=(s.x+b.x)/2+(Math.random()-.5)*24,my=(s.y+b.y)/2+(Math.random()-.5)*24;B.beams.push({x1:s.x,y1:s.y,x2:mx,y2:my,col:'#a5f3fc',life:.12,wd:2.5});B.beams.push({x1:mx,y1:my,x2:b.x,y2:b.y,col:'#e0f2fe',life:.12,wd:2});brDmg(f,b,3,'ab');hit.push(b);s=b}if(hit.length)cxMut(f,1)}}
 if(f.mut>=100&&!inD&&g&&!B.over){domStart(B,{k:'sab',o:f,g,t:10});B.f.forEach(e=>{if(e!==f&&e!==g&&e.hp>0&&!e.bench){e.domOut=1;e.st.frz=10.5;e.st.inv=10.5}});f.st.grow=10;f.st.frz=0;B.shake=.8;brBan(`🧬 ${f.p.name} · กลายพันธุ์! 🌌 TRISONOMY`,'#c084fc')}};
let SAB_SW=.32,SAB_D=15;
CXAB.sab=f=>{f.chT=BR.time+5;f.chK=0};CXUL.sab=f=>{};
/* 🌹 LGTV ปาลิน */
CXSTEP.pln=(f,dt)=>{const B=BR,dm=B.dom&&B.dom.k==='pln'&&B.dom.o===f;
 f.drT=(f.drT??5)-dt;if(f.drT<=0){f.drT=dm?2:5;cxFoes(f).filter(e=>!PLN_SKIP.includes(e.p.name)).forEach(e=>{const d=Math.max(1,Math.round(e.mx*.03));brDmg(f,e,d,'dot',{raw:1});brHeal(f,d*.5);for(let k=0;k<3;k++)brPop(e.x+(Math.random()-.5)*e.r*2,e.y-e.r*.3+(Math.random()-.5)*e.r,'💦','#7dd3fc',13+k*2)})}
 if(f.petT>B.time){f.ptK=(f.ptK||0)-dt;if(f.ptK<=0){f.ptK=.5;cxFoes(f).forEach(e=>{if(Math.hypot(e.x-f.x,e.y-f.y)<110+e.r){e.st.slow=Math.max(e.st.slow||0,.6);brDmg(f,e,8,'ab')}})}}
 if(f.slQ>0){f.slT=(f.slT||0)-dt;if(f.slT<=0){f.slT=.3;const g=cxNear(f);if(g){const a=Math.atan2(g.y-f.y,g.x-f.x),x0=f.x,y0=f.y;f.x=cxClamp(f,g.x+Math.cos(a)*(g.r+f.r+14));f.y=cxClamp(f,g.y+Math.sin(a)*(g.r+f.r+14));B.beams.push({x1:x0,y1:y0,x2:f.x,y2:f.y,col:'#f9a8d4',life:.25,wd:6});brDmg(f,g,60,'ult');cxCharm(f,g,1.5)}f.slQ--;
  if(f.slQ<=0){B.booms.push({x:f.x,y:f.y,r:110,life:.5});const m=50;B.palB=Array.from({length:6},()=>({x:m+Math.random()*(BR_W-2*m),y:m+Math.random()*(BR_W-2*m)}));domStart(B,{k:'pln',o:f,t:8});brBan('💕 สวนกุหลาบแห่งรัก','#f9a8d4')}}}};
CXAB.pln=f=>{f.petT=BR.time+4;f.ptK=0;brPop(f.x,f.y-f.r-30,'🌹 พายุกลีบกุหลาบ','#fbcfe8',14)};
CXUL.pln=f=>{f.slQ=3;f.slT=0};
/* visuals */
function cxDraw(x,f){const B=BR,t=B.time,R=f.r*(f.st.grow?1.5:1),K=f.k.cxK;x.save();
 if(K==='boo'){const ul=f.booUT>B.time,A=ul?8:3;x.strokeStyle=ul?'#fb923c':'#fdba74';x.lineWidth=3;x.beginPath();for(let i=0;i<=28;i++){const a=i/28*6.28,r=R+5+Math.sin(a*7+t*9)*A*.6+Math.sin(a*13-t*14)*A*.5;i?x.lineTo(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r):x.moveTo(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r)}x.closePath();x.stroke()}
 if(K==='sab'){const D=B.dom,inD=D&&D.k==='sab'&&D.o===f,mu=(f.mut||0)/100;
  if(inD){const jx=(Math.random()-.5)*3,jy=(Math.random()-.5)*3;x.translate(jx,jy);x.fillStyle='rgba(59,7,100,.55)';x.strokeStyle='#a855f7';x.lineWidth=2.5;x.beginPath();for(let i=0;i<=32;i++){const a=i/32*6.28,sp=i%2?R*1.05:R*(1.35+.25*Math.sin(t*7+i*1.7));i?x.lineTo(f.x+Math.cos(a)*sp,f.y+Math.sin(a)*sp):x.moveTo(f.x+Math.cos(a)*sp,f.y+Math.sin(a)*sp)}x.closePath();x.fill();x.stroke();
   x.strokeStyle='rgba(126,34,206,.85)';x.lineWidth=4;for(let k=0;k<6;k++){const a=k/6*6.28+t*.6,l=R*(1.6+.4*Math.sin(t*3+k));x.beginPath();x.moveTo(f.x+Math.cos(a)*R,f.y+Math.sin(a)*R);x.quadraticCurveTo(f.x+Math.cos(a+.6)*l,f.y+Math.sin(a+.6)*l,f.x+Math.cos(a+.2)*l*1.25,f.y+Math.sin(a+.2)*l*1.25);x.stroke()}
   for(let k=0;k<5;k++){const a=k/5*6.28-t*.4,ex=f.x+Math.cos(a)*R*1.15,ey=f.y+Math.sin(a)*R*1.15,bl=Math.sin(t*2+k*2)>.92;x.fillStyle='#fef9c3';x.beginPath();x.ellipse(ex,ey,6,bl?1:5,a,0,6.28);x.fill();if(!bl){x.fillStyle='#dc2626';x.beginPath();x.arc(ex+Math.cos(t*3+k)*1.5,ey,2.4,0,6.28);x.fill()}}}
  else{x.strokeStyle=`rgba(168,85,247,${.4+.5*mu})`;x.lineWidth=2+mu*2;x.beginPath();for(let i=0;i<=28;i++){const a=i/28*6.28,r=R+4+Math.sin(a*5+t*(3+mu*8))*mu*7;i?x.lineTo(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r):x.moveTo(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r)}x.closePath();x.stroke();
   if(f.swA&&f.swA.t>0){x.strokeStyle='rgba(239,68,68,.9)';x.lineWidth=5;x.shadowColor='#ef4444';x.shadowBlur=10;x.beginPath();x.arc(f.x,f.y,R+26,f.swA.a-1,f.swA.a+1);x.stroke();x.shadowBlur=0}
   x.font='10px sans-serif';x.textAlign='center';x.textBaseline='top';x.fillStyle='#e9d5ff';x.fillText('🧬'+Math.floor(f.mut||0),f.x,f.y+R+8)}}
 if(K==='pln'){x.strokeStyle='rgba(244,114,182,.8)';x.lineWidth=2;x.beginPath();x.arc(f.x,f.y,R+5,0,6.28);x.stroke();if(f.petT>B.time){x.font='14px sans-serif';x.textAlign='center';x.textBaseline='middle';for(let k=0;k<10;k++){const a=k/10*6.28+t*2.4,r=60+30*Math.sin(t*3+k);x.fillText('🌸',f.x+Math.cos(a)*r,f.y+Math.sin(a)*r)}}}
 x.restore()}
try{
 BR_K[BOO.name]={t:'Real Boo',cxK:'boo',wp:{n:'หัวพุ่งชน',ic:'😱',k:'melee',d:44},ab:{n:'เห้ยยย!',ic:'😱',cd:8,e:{cxAb:1}},ul:{n:'OMG!!!',ic:'😲',e:{cxUl:1}},ps:{k:'boo',ic:'💨',n:'ตัวจริงต้องเร็ว',d:'เร็วขึ้น 20% · ยิ่งเร็ว ยิ่งชนแรง'}};BR_HP[BOO.name]=1260;
 BR_K[SAB.name]={t:'The Special 21',cxK:'sab',mutP:1,wp:{n:'ดาบเลเซอร์',ic:'🗡️',k:'melee',d:8},ab:{n:'สายฟ้าลูกโซ่',ic:'⚡',cd:9,e:{cxAb:1}},ul:{n:'Trisonomy',ic:'🌌',e:{cxUl:1}},ps:{k:'sab',ic:'✋',n:'The Force · กลายพันธุ์',d:'ทุก 6 วิ ดึงศัตรูกระแทกกำแพง 40 · ใกล้ฟันดาบ ไกลขว้างดาบ · ไม่มี Ult ปกติ: ฟัน/ขว้างโดน +4, สายฟ้า +1, กระแทก +8 → เต็ม 100 เข้าโดเมน 🌌'}};BR_HP[SAB.name]=780;
 BR_K[PLN.name]={t:'LGTV',cxK:'pln',wp:{n:'จุ๊บ',ic:'🫦',k:'gun',d:14,cd:1,homing:1},ab:{n:'พายุกลีบกุหลาบ',ic:'🌹',cd:9,e:{cxAb:1}},ul:{n:"Sabre de la fleur d'amour",ic:'🗡️',e:{cxUl:1}},ps:{k:'pln',ic:'💦',n:'ดูดพลังหนุ่ม',d:'ทุก 5 วิ ศัตรูทุกคนเสีย HP 3% (💦) และฟื้นครึ่งหนึ่ง · 🫦 10% ทำให้เคลิ้ม'}};BR_HP[PLN.name]=790;
 FX[BOO.name]={pa:{n:'ตัวจริงต้องเร็ว',d:'คริติคอล +10%',crit:.1},ul:{n:'OMG!!!',d:'ดาเมจ 40 และทำให้มึน',dmg:[40],stun:1},qk:{n:'ตกใจง่าย',d:'10% โจมตีพลาด',miss:.1}};
 FX[SAB.name]={pa:{n:'The Force',d:'คริติคอล +15%',crit:.15},ul:{n:'Trisonomy',d:'ดาเมจ 50',dmg:[50]},qk:{n:'กลายพันธุ์',d:'10% โจมตีพลาด',miss:.1}};
 FX[PLN.name]={pa:{n:'ดูดพลังหนุ่ม',d:'คริติคอล +10%',crit:.1},ul:{n:"Sabre de la fleur d'amour",d:'ดาเมจ 40 และทำให้มึน',dmg:[40],stun:1},qk:{n:'ผมชมพูหลุด',d:'10% โจมตีพลาด',miss:.1}};
 const a=nm1(BOO.name),b=nm1(SAB.name),c=nm1(PLN.name);
 SUP[a]={ic:'😱',n:'เห้ยยย!',d:'ศัตรูงง 1.5 วิ และช้าลง 3 วิ',cd:14,e:{confuse:1.5,slow:3}};
 SUP[b]={ic:'⚡',n:'สายฟ้า',d:'สายฟ้า 3 ลูก ลูกละ 22',cd:16,e:{sp_shot:[3,22,'⚡',24,0]}};
 SUP[c]={ic:'🌹',n:'กุหลาบให้',d:'ศัตรูตาพร่า 1.5 วิ และฟื้น 40',cd:16,e:{charm:1.5,heal:40}};
 FB_ULT[a]={ic:'😱',n:'วิ่งตกใจ',d:'เร็ว ×1.7 3 วิ',k:'now',f:(F,pl)=>{fbSpd(pl,1.7,3)}};
 FB_ULT[b]={ic:'✋',n:'The Force',d:'ดูดบอลจากผู้ถือมาหาตัว และเขาแข็ง 1 วิ',k:'tgt',f:(F,pl,c)=>{if(c.inv>0)return;if(fbOk(c))c.frz=1;fbSteal(F,pl,c)}};
 FB_ULT[c]={ic:'🫦',n:'จุ๊บ',d:'ผู้ถือบอลเคลิ้ม 2 วิ บอลหลุด',k:'tgt',f:(F,pl,c)=>{if(fbOk(c)){c.frz=2;fbLoose(F,c,Math.random()*6.28,70)}}};
 setTimeout(()=>{BA_UL[a]={ic:'😱',n:'OMG!!!',d:'ลูกไฟ 4 วิ และตีบอส ×1.5',f:X=>{X.fire=Math.max(X.fire,4);baBossHit(X,X.dmg*1.5)}};
  BA_UL[b]={ic:'🗡️',n:'ดาบเลเซอร์',d:'ฟันทะลุทั้งคอลัมน์ (−2) และตีบอส ×1.5',f:X=>{const q=Math.floor(X.px/(BA_BW+4));baDmgBlocks(X,baCol(X,[q]),2);baBossHit(X,X.dmg*1.5);X.laser=Math.max(X.laser,.3)}};
  BA_UL[c]={ic:'🌹',n:'พายุกุหลาบ',d:'บล็อกสุ่ม 12 ก้อน −2 และตีบอส ×1.5',f:X=>{baDmgBlocks(X,rgShuf(X.blocks).slice(0,12),2);baBossHit(X,X.dmg*1.5)}}},0);
}catch(e){console.warn('cx3',e)}


/* ---------- 🥅 Penalty Showdown ---------- */
const PS_W=360,PS_H=560,PS_G={x:40,y:60,w:280,h:150};
let PSX=null,PSS={mode:'quick',me:null};try{Object.assign(PSS,JSON.parse(localStorage.getItem('psLast')||'{}'))}catch(e){}
const psSave=()=>{try{localStorage.setItem('psLast',JSON.stringify(PSS))}catch(e){}};
function psRec(){try{return JSON.parse(localStorage.getItem('psRec')||'{}')}catch(e){return {}}}
function psRecSet(o){try{localStorage.setItem('psRec',JSON.stringify(Object.assign(psRec(),o)))}catch(e){}}
function psPow(p){const n=nm1(p.name),u=typeof FB_ULT!=='undefined'?FB_ULT[n]:null;const typ=n==='บูรพา'?'stun':n==='ภคณจิตต์'||n==='ปาลินธน์'?'curve':n==='ศิวัจน์'||n==='นันทวัชร์'?'late':n==='ทศธรรมรังสี'||n==='พีรภาพ'?'copy':['stun','curve','late'][[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%3];
  const D={stun:'ผู้รักษาประตูมึน พุ่งไม่ได้',curve:'บอลเปลี่ยนทิศกลางอากาศ',late:'ผู้รักษาประตูพุ่งช้าเกินไป',copy:'ก๊อปลูกพลังล่าสุดของคู่แข่ง'};return {typ,ic:u?u.ic:'⚡',n:u?u.n:'ลูกพลัง',d:D[typ]}}
function psOpen(){arena.hidden=false;document.body.style.overflow='hidden';sndInit();psSetup()}
function psSetup(){PSX=null;document.getElementById('arTitle').textContent='🥅 Penalty Showdown';arRound.textContent='';const pool=ALLP(),R=psRec(),S=PSS;if(S.me!=null&&!pool.some(p=>p.i===S.me))S.me=null;
  const me=S.me!=null?RGP[S.me]:null,t=me?fbSt(me):null,pw=me?psPow(me):null;
  arBody.innerHTML=`<div class="ar-wrap fb-set"><p class="ar-sub">ยิงเองและเซฟเอง · ลากในประตูเพื่อเล็ง (ปัดข้างเพื่อเพิ่มโค้ง) · แตะหยุดแถบพลัง · เบาๆ ตรงกลาง = ชิพ Panenka · เซฟแล้วชาร์จ ⚡</p>
   <div class="fb-tg">${[['quick','⚡ Quick 5 รอบ'],['gaunt',`🏔️ Gauntlet${R.gb?` (สูงสุด ${R.gb}/10)`:''}`],['score',`🎯 Score Attack${R.sb?` (${R.sb})`:''}`]].map(([k,l])=>`<button data-v="m${k}" aria-pressed="${S.mode===k}">${l}</button>`).join('')}</div>
   ${me?`<div class="fb-sl"><img src="${me.img}" alt=""><span><b>${esc(nm1(me.name))}</b><small>SHO ${t.SHO} · GK ${t.GK} · PAC ${t.PAC}</small><small class="fb-u">⚡ ${pw.ic} ${esc(pw.n)} · ${pw.d}</small></span></div>`:'<p class="ar-sub" style="text-align:center">👇 เลือกผู้เล่นของคุณ</p>'}
   <div class="fb-grid">${pool.map(p=>{const s=fbSt(p);return `<button class="fb-pk${S.me===p.i?' on':''}" data-v="a${p.i}"><img src="${p.img}" alt="" loading="lazy"><b>${esc(pkN(p))}</b><i>${Math.round((s.SHO+s.GK)/2)}</i></button>`}).join('')}</div>
   <div class="fb-bar"><button class="ar-btn" data-v="back">←</button><button class="ar-btn fb-go" data-v="go" ${me?'':'disabled'}>🥅 เริ่ม</button></div></div>`;
  arBody.onclick=e=>{if(!arBody.querySelector('.fb-set')||PSX){arBody.onclick=null;return}const el=e.target.closest('[data-v]');if(!el)return;const v=el.dataset.v;
    if(v==='back'){arBody.onclick=null;menu('');return}if(v[0]==='m'){S.mode=v.slice(1);return psSetup()}if(v[0]==='a'){S.me=+v.slice(1);return psSetup()}
    if(v==='go'&&S.me!=null){arBody.onclick=null;psSave();psStart()}}}
function psOpp(stage){const pool=ALLP().filter(p=>p.i!==PSS.me);if(PSS.mode==='gaunt'&&stage===10&&typeof bossPickIdx==='function')return RGP[bossPickIdx()];return rgPick(pool)}
function psStart(stage=1){const me=RGP[PSS.me],mode=PSS.mode;const X=PSX={mode,stage,me,ms:fbSt(me),mp:psPow(me),meter:0,cm:0,sc:[0,0],res:[[],[]],turn:0,st:'intro',t:0,score:0,left:60,targets:[],ball:null,lastPow:[null,null],fx:[]};
  X.diff=mode==='gaunt'?.2+stage*.07:.45;if(mode!=='score'){const o=psOpp(stage);X.op=o;X.os=fbSt(o);X.opw=psPow(o);if(o.npc)X.diff=1}
  X.imgs={me:new Image(),op:new Image()};X.imgs.me.src=me.img;if(X.op)X.imgs.op.src=X.op.img;
  document.getElementById('arTitle').textContent='🥅 Penalty Showdown';arRound.textContent=mode==='score'?'🎯 Score Attack':mode==='gaunt'?`🏔️ Gauntlet ${stage}/10`:'⚡ Quick';
  arBody.innerHTML=`<div class="fb-wrap"><div class="fb-hd"><span class="fb-sc" id="psSc"></span><span class="fb-tm" id="psTm"></span></div><div class="fb-cv"><canvas id="psCv"></canvas><div id="fbOv" hidden></div></div><div class="fb-ub n1"><button class="fb-ul" id="psPw"><span class="fb-ring" id="psR"><img src="${me.img}" alt=""></span><span class="fb-ut"><b>${X.mp.ic} ${esc(X.mp.n)}</b><small>${X.mp.d} · แตะเพื่อใช้กับลูกถัดไป</small></span></button></div><div class="fb-ctl"><button class="ar-btn" data-v="pause" id="psP">⏸️</button><button class="ar-btn" data-v="quit">✕ ออก</button></div></div>`;
  arBody.scrollTop=0;const cv=document.getElementById('psCv'),dpr=Math.min(2,window.devicePixelRatio||1);cv.width=PS_W*dpr;cv.height=PS_H*dpr;cv.style.aspectRatio=`${PS_W}/${PS_H}`;cv.style.touchAction='none';X.cx=cv.getContext('2d');X.dpr=dpr;
  const pt=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*PS_W,y:(e.clientY-r.top)/r.height*PS_H}},clampA=p=>({x:Math.max(PS_G.x+6,Math.min(PS_G.x+PS_G.w-6,p.x)),y:Math.max(PS_G.y+6,Math.min(PS_G.y+PS_G.h-4,p.y))});
  cv.onpointerdown=e=>{const p=pt(e);if(X.st==='aim'&&X.turn===0&&p.y<PS_G.y+PS_G.h+60){X.drag={x:p.x};X.aim=clampA(p);X.curl=0}else if(X.st==='power')psShoot(X,X.bar);else if(X.st==='save'&&!X.dive&&p.y<PS_G.y+PS_G.h+40){X.dive=clampA(p);X.diveT=X.run}};
  cv.onpointermove=e=>{if(X.drag&&X.st==='aim'){const p=pt(e);X.aim=clampA(p);X.curl=Math.max(-1,Math.min(1,(p.x-X.drag.x)/140))}};
  cv.onpointerup=()=>{if(X.drag){X.drag=null;if(X.st==='aim'){X.st='power';X.bar=0;X.bd=1;if(X.mode!=='score')X.t=5}}};
  document.getElementById('psPw').onclick=()=>{if(X.meter>=100&&X.turn===0&&(X.st==='aim'||X.st==='power'))X.usePow=!X.usePow};
  arBody.querySelector('[data-v=quit]').onclick=()=>{PSX=null;psSetup()};document.getElementById('psP').onclick=e=>{X.paused=!X.paused;e.target.textContent=X.paused?'▶️':'⏸️'};
  if(mode==='score'){X.st='aim';X.turn=0;for(let i=0;i<3;i++)psTarget(X)}else{X.st='intro';X.t=1.4}
  arcHelp(X,'psHelp',['⚽ ตาคุณยิง: <b>ลาก</b>ในประตูเพื่อเล็ง (ปัดข้างให้โค้ง) แล้วปล่อยนิ้ว','📶 <b>แตะ</b>หยุดแถบพลัง: 🟩 ดี · 🟨 อ่อน · 🟥 ข้าม · 🟦 ชิพ','🧤 ตาคุณเซฟ: ดูลูกศรท่าทางคนยิง แล้ว<b>แตะ</b>จุดที่จะพุ่ง · เซฟแล้วชาร์จ ⚡ ลูกพลัง']);
  let last=performance.now();const loop=now=>{if(PSX!==X||arena.hidden)return;const dt=Math.min(.05,(now-last)/1000);last=now;if(!X.ov&&!X.paused)psStep(X,dt);psDraw(X);psHud(X);requestAnimationFrame(loop)};requestAnimationFrame(loop)}
function arcHelp(X,key,steps){try{if(localStorage.getItem(key))return}catch(e){}X.ov=1;const o=document.getElementById('fbOv');o.innerHTML=`<div class="fb-ovb"><h3>📖 วิธีเล่น</h3>${steps.map((s,i)=>`<div class="fb-sr" style="justify-content:flex-start;gap:10px"><b>${i+1}</b><span style="color:#fff">${s}</span></div>`).join('')}<div class="fb-tg"><button data-h="1">เข้าใจแล้ว ▶️</button></div></div>`;o.hidden=false;o.onclick=e=>{if(!e.target.closest('[data-h]'))return;try{localStorage.setItem(key,1)}catch(er){}o.hidden=true;o.innerHTML='';o.onclick=null;X.ov=0}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)return;[[typeof PSX!=='undefined'&&PSX,'psP'],[typeof BAX!=='undefined'&&BAX,'baP']].forEach(([X,id])=>{if(X&&!X.paused){X.paused=1;const b=document.getElementById(id);if(b)b.textContent='▶️'}})});
function psTarget(X){X.targets.push({x:PS_G.x+24+Math.random()*(PS_G.w-48),y:PS_G.y+20+Math.random()*(PS_G.h-40),r:15+Math.random()*10,vx:(Math.random()-.5)*(50+X.score*2),v:1+Math.floor(Math.random()*3)})}
function psShoot(X,v){const t=X.ms,gw=.14+t.SHO/99*.16;const ult=X.usePow&&X.meter>=100;X.usePow=false;if(ult)X.meter=0;
  const a={...(X.aim||{x:PS_W/2,y:PS_G.y+PS_G.h/2})};const q=v>.9?'miss':v>=.9-gw?'good':v<.22?'chip':'weak';if(q==='miss')a.y=PS_G.y-34-Math.random()*20;else{const er=q==='good'?6:24;a.x+=(Math.random()-.5)*er*2;a.y+=(Math.random()-.5)*er}
  const pw=ult?(X.mp.typ==='copy'?(X.lastPow[1]||'curve'):X.mp.typ):null;if(ult){X.lastPow[0]=pw;X.fx.push({t:`${X.mp.ic} ${X.mp.n}!`,l:1.2})}
  X.ball={sx:PS_W/2,sy:PS_H-90,tx:a.x,ty:a.y,t:0,dur:q==='chip'?.95:.45,curl:X.curl||0,q,pw};
  if(pw==='curve'){X.ball.tx2=Math.max(PS_G.x+14,Math.min(PS_G.x+PS_G.w-14,a.x+(a.x<PS_W/2?110:-110)))}
  if(X.mode==='score'){X.st='fly';snd('hit');return}
  const gk=X.os,reach=30+gk.GK*.3+X.diff*30,read=Math.random()<.22+X.diff*.38;let kx=read?a.x+(Math.random()-.5)*60:PS_G.x+20+Math.random()*(PS_G.w-40),ky=read?a.y:PS_G.y+PS_G.h*(.3+Math.random()*.6);if(Math.random()<.14){kx=PS_W/2;ky=PS_G.y+PS_G.h*.65}
  if(pw==='stun'){kx=PS_W/2;ky=PS_G.y+PS_G.h*.65}if(pw==='late'){kx=PS_W/2+(kx-PS_W/2)*.3}if(pw==='curve'&&read)kx=a.x;
  X.kp={x:kx,y:ky,reach};X.st='fly';snd('hit')}
function psCpuKick(X){const k=X.os,ult=X.cm>=100&&Math.random()<.7;if(ult)X.cm=0;const pw=ult?(X.opw.typ==='copy'?(X.lastPow[0]||'curve'):X.opw.typ):null;if(ult){X.lastPow[1]=pw;X.fx.push({t:`${X.opw.ic} ${X.opw.n}!`,l:1.2})}
  const miss=Math.random()<.05+(1-k.SHO/99)*.2*(1.3-X.diff);const a={x:PS_G.x+18+Math.random()*(PS_G.w-36),y:PS_G.y+16+Math.random()*(PS_G.h-28)};if(miss)a.y=PS_G.y-34;
  if(X.tell&&X.tellTrue){a.x=X.tell<0?PS_G.x+18+Math.random()*(PS_G.w/2-30):PS_W/2+12+Math.random()*(PS_G.w/2-30)}
  if(X.dive&&X.runT-X.diveT>.45&&Math.random()<.6){a.x=X.dive.x<PS_W/2?PS_G.x+PS_G.w-30:PS_G.x+30}
  X.ball={sx:PS_W/2,sy:PS_H-90,tx:a.x,ty:a.y,t:0,dur:.42,curl:(Math.random()-.5)*.6,q:miss?'miss':'good',pw};if(pw==='curve')X.ball.tx2=Math.max(PS_G.x+14,Math.min(PS_G.x+PS_G.w-14,a.x+(a.x<PS_W/2?110:-110)));
  const reach=30+X.ms.GK*.33;X.kp=X.dive?{x:X.dive.x,y:X.dive.y,reach}:{x:PS_W/2,y:PS_G.y+PS_G.h*.65,reach:22};X.st='fly';snd('hit')}
function psResolve(X){const b=X.ball,fx=b.tx2??b.tx,fy=b.ty;
  if(X.mode==='score'){let pts=0;if(b.q!=='miss'){X.targets=X.targets.filter(T=>{if(Math.hypot(T.x-fx,T.y-fy)<T.r+7){pts+=T.v*(fy<PS_G.y+40&&(fx<PS_G.x+50||fx>PS_G.x+PS_G.w-50)?2:1);return false}return true});while(X.targets.length<3)psTarget(X)}X.score+=pts;X.meter=Math.min(100,X.meter+(pts?15:0));X.fx.push({t:pts?`+${pts}`:'พลาด',l:.9});if(pts)snd('boom');X.st='aim';X.ball=null;return}
  const inGoal=b.q!=='miss'&&fx>PS_G.x&&fx<PS_G.x+PS_G.w&&fy>PS_G.y-4;const kp=X.kp,chip=b.q==='chip'&&Math.abs(fx-PS_W/2)<55,kc=Math.abs(kp.x-PS_W/2)<30;
  const saved=inGoal&&kp.reach>0&&Math.hypot(kp.x-fx,kp.y-fy)<kp.reach*(b.q==='weak'?1.25:1)*(b.pw?.4:1)&&!(chip&&!kc);
  const res=!inGoal?'miss':saved?'save':'goal',s=X.turn;X.res[s].push(res==='goal');if(res==='goal')X.sc[s]++;
  if(s===0){X.meter=Math.min(100,X.meter+(res==='goal'?25:10));X.cm=Math.min(100,X.cm+(res==='save'?45:12))}else{X.meter=Math.min(100,X.meter+(res==='save'?50:12));X.cm=Math.min(100,X.cm+(res==='goal'?25:10))}
  X.out=res;X.st='result';X.t=1.3;if(res==='goal')snd('boom')}
function psStep(X,dt){X.fx=X.fx.filter(f=>(f.l-=dt)>0);if(X.mode==='score'){X.left-=dt;X.targets.forEach(T=>{T.x+=T.vx*dt;if(T.x<PS_G.x+T.r||T.x>PS_G.x+PS_G.w-T.r)T.vx=-T.vx});if(X.left<=0&&X.st!=='done'&&X.st!=='fly'){X.st='done';psEnd(X);return}}
  if(X.st==='intro'){X.t-=dt;if(X.t<=0){X.turn=0;X.st='aim';X.t=6;X.aim=null}}
  else if(X.st==='aim'||X.st==='power'){if(X.mode!=='score'){X.t-=dt;if(X.t<=0)psShoot(X,X.st==='power'?X.bar:.5)}if(X.st==='power'){const sp=1.7-X.ms.SHO/99*.7;X.bar+=X.bd*sp*dt;if(X.bar>1){X.bar=1;X.bd=-1}if(X.bar<0){X.bar=0;X.bd=1}}}
  else if(X.st==='save'){X.run+=dt;if(X.run>=X.runT)psCpuKick(X)}
  else if(X.st==='fly'){const b=X.ball;b.t+=dt/b.dur;if(b.t>=1){b.t=1;psResolve(X)}}
  else if(X.st==='result'){X.t-=dt;if(X.t<=0)psNext(X)}}
function psNext(X){const n0=X.res[0].length,n1=X.res[1].length,R=5,[a,b]=X.sc;
  const over=(n0>=R&&n1>=R&&n0===n1&&a!==b)||(a+(Math.max(0,R-n0))<b)||(b+(Math.max(0,R-n1))<a);if(over&&n0>=n1){X.st='done';psEnd(X);return}
  if(n0>n1){X.turn=1;X.st='save';X.dive=null;X.ball=null;X.run=0;X.runT=1.7-X.os.PAC/99*.6+Math.random()*.4;X.tell=Math.random()<.35+X.ms.GK/99*.35?(Math.random()<.5?-1:1):0;X.tellTrue=Math.random()<.78;return}
  X.turn=0;X.st='aim';X.t=6;X.aim=null;X.ball=null}
function psEnd(X){X.ov=1;const o=document.getElementById('fbOv');let h;
  if(X.mode==='score'){const R=psRec();if(!(R.sb>=X.score))psRecSet({sb:X.score});h=`<h3>🎯 หมดเวลา · ${X.score} แต้ม</h3><p class="ar-sub" style="text-align:center">สถิติสูงสุด ${Math.max(R.sb||0,X.score)}</p>`}
  else{const win=X.sc[0]>X.sc[1];X.win=win;if(win)snd('win');let extra='';if(X.mode==='gaunt'){const R=psRec();if(win&&!(R.gb>=X.stage))psRecSet({gb:X.stage});extra=`<p class="ar-sub" style="text-align:center">${win?(X.stage<10?`ผ่านด่าน ${X.stage}/10 · ด่านต่อไปยากขึ้น`:'🏆 พิชิต Gauntlet ครบ 10 ด่าน!'):`ตกรอบที่ด่าน ${X.stage}/10`}</p>`}
    h=`<h3>${win?'🏆 ชนะ':'😵 แพ้'} · ${X.sc[0]} – ${X.sc[1]}</h3>${extra}<div class="fb-sr"><b>${X.res[0].map(v=>v?'✅':'❌').join('')}</b><span>${esc(nm1(X.me.name))} vs ${esc(nm1(X.op.name))}</span><b>${X.res[1].map(v=>v?'✅':'❌').join('')}</b></div>`}
  o.innerHTML=`<div class="fb-ovb">${h}<div class="fb-tg">${X.mode==='gaunt'&&X.win&&X.stage<10?'<button data-p="next">▶️ ด่านต่อไป</button>':'<button data-p="again">🔁 อีกครั้ง</button>'}<button data-p="setup">⚙️ เปลี่ยน</button><button data-p="menu">🏠 เมนู</button></div></div>`;o.hidden=false;
  o.onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const k=b.dataset.p;if(k==='next')psStart(X.stage+1);else if(k==='again')psStart(1);else if(k==='setup')psSetup();else{PSX=null;menu('')}}}
function psHud(X){const sc=document.getElementById('psSc'),tm=document.getElementById('psTm');if(!sc)return;const s=X.mode==='score'?`🎯 ${X.score}`:`🟡 ${X.sc[0]} – ${X.sc[1]} 🔴`;if(sc.textContent!==s)sc.textContent=s;
  const ts=X.mode==='score'?`⏱️ ${Math.ceil(Math.max(0,X.left))} วิ`:`${X.turn===0?'⚽ คุณยิง':'🧤 คุณเซฟ'} · ${X.op?nm1(X.op.name):''}`;if(tm.textContent!==ts)tm.textContent=ts;
  const r=document.getElementById('psR');if(r){r.style.setProperty('--p',Math.floor(X.meter));const b=r.parentElement;b.classList.toggle('rdy',X.meter>=100);b.classList.toggle('hb',!!X.usePow)}}
function psFace(x,img,cx,cy,R,col){x.save();x.beginPath();x.arc(cx,cy,R,0,6.28);x.clip();if(img&&img.complete&&img.naturalWidth){const iw=img.naturalWidth,ih=img.naturalHeight,sz=Math.min(iw,ih*.8);x.drawImage(img,(iw-sz)/2,ih*.06,sz,sz,cx-R,cy-R,R*2,R*2)}else{x.fillStyle='#555';x.fill()}x.restore();x.strokeStyle=col;x.lineWidth=4;x.beginPath();x.arc(cx,cy,R,0,6.28);x.stroke()}
function psDraw(X){const x=X.cx,G=PS_G;x.setTransform(X.dpr,0,0,X.dpr,0,0);const g=x.createLinearGradient(0,0,0,PS_H);g.addColorStop(0,'#1e3a2a');g.addColorStop(.35,'#2f8f46');g.addColorStop(1,'#36a052');x.fillStyle=g;x.fillRect(0,0,PS_W,PS_H);
  x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=2;x.strokeRect(10,G.y+G.h,PS_W-20,170);x.beginPath();x.arc(PS_W/2,PS_H-90,4,0,6.28);x.fillStyle='#fff';x.fill();
  x.fillStyle='rgba(255,255,255,.1)';x.fillRect(G.x,G.y,G.w,G.h);x.save();x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=1;for(let i=0;i<=G.w;i+=14){x.beginPath();x.moveTo(G.x+i,G.y);x.lineTo(G.x+i,G.y+G.h);x.stroke()}for(let j=0;j<=G.h;j+=14){x.beginPath();x.moveTo(G.x,G.y+j);x.lineTo(G.x+G.w,G.y+j);x.stroke()}x.restore();
  x.strokeStyle='#fff';x.lineWidth=7;x.beginPath();x.moveTo(G.x,G.y+G.h);x.lineTo(G.x,G.y);x.lineTo(G.x+G.w,G.y);x.lineTo(G.x+G.w,G.y+G.h);x.stroke();x.textAlign='center';x.textBaseline='middle';
  if(X.mode==='score')X.targets.forEach(T=>{x.fillStyle=T.v===3?'#f87171':T.v===2?'#facc15':'#86efac';x.globalAlpha=.85;x.beginPath();x.arc(T.x,T.y,T.r,0,6.28);x.fill();x.globalAlpha=1;x.fillStyle='#14532d';x.font='bold 13px sans-serif';x.fillText('+'+T.v,T.x,T.y)});
  if(X.mode!=='score'&&X.st!=='intro'){const kImg=X.turn===0?X.imgs.op:X.imgs.me,col=X.turn===0?'#ef4444':'#facc15';let kx=PS_W/2,ky=G.y+G.h-34;if((X.st==='fly'||X.st==='result')&&X.kp){const t=Math.min(1,(X.ball?X.ball.t:1)*1.6);kx+=(X.kp.x-kx)*t;ky+=(X.kp.y-ky)*t}else if(X.st==='save'&&X.dive){kx+=(X.dive.x-kx)*.5;ky+=(X.dive.y-ky)*.5}
    psFace(x,kImg,kx,ky,28,col);x.font='15px sans-serif';x.fillText('🧤',kx+24,ky-22);if(X.ball&&X.ball.pw==='stun'&&(X.st==='fly'||X.st==='result'))x.fillText('💫',kx,ky-38)}
  const kickImg=X.mode==='score'||X.turn===0?X.imgs.me:X.imgs.op,kcol=X.mode==='score'||X.turn===0?'#facc15':'#ef4444';let px=PS_W/2-46,py=PS_H-60;
  if(X.st==='save'){const r=Math.min(1,X.run/X.runT);py=PS_H-20-r*40;px=PS_W/2-80+r*34;if(X.run<.5){x.font='bold 20px sans-serif';x.fillStyle='#fde68a';x.fillText('🧤 เตรียมพุ่ง!',PS_W/2,PS_H/2-20)}if(X.tell&&r>.35){x.font='bold 34px sans-serif';const dir=X.tellTrue?X.tell:-X.tell;x.fillText(dir<0?'↖️':'↗️',px+34,py-46);x.font='bold 11px sans-serif';x.fillStyle='#fff';x.fillText('ท่าทาง',px+34,py-70)}if(X.dive){const reach=30+X.ms.GK*.33;x.fillStyle='rgba(250,204,21,.18)';x.strokeStyle='rgba(250,204,21,.7)';x.lineWidth=2;x.beginPath();x.arc(X.dive.x,X.dive.y,reach,0,6.28);x.fill();x.stroke()}}
  if(X.st==='intro'){psFace(x,X.imgs.me,PS_W/2-70,PS_H/2,44,'#facc15');psFace(x,X.imgs.op,PS_W/2+70,PS_H/2,44,'#ef4444');x.font='bold 26px sans-serif';x.fillStyle='#fff';x.fillText('VS',PS_W/2,PS_H/2)}else psFace(x,kickImg,px,py,24,kcol);
  if(X.turn===0&&(X.st==='aim'||X.st==='power')&&X.aim){x.save();x.setLineDash([6,6]);x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=2;x.beginPath();x.moveTo(PS_W/2,PS_H-90);x.quadraticCurveTo((PS_W/2+X.aim.x)/2-(X.curl||0)*120,(PS_H-90+X.aim.y)/2,X.aim.x,X.aim.y);x.stroke();x.restore();const corner=X.aim.y<G.y+50&&(X.aim.x<G.x+60||X.aim.x>G.x+G.w-60),lowc=X.aim.y>G.y+G.h-45&&(X.aim.x<G.x+60||X.aim.x>G.x+G.w-60);if(corner||lowc){x.fillStyle=corner?'rgba(250,204,21,.25)':'rgba(134,239,172,.2)';x.beginPath();x.arc(X.aim.x,X.aim.y,26,0,6.28);x.fill();x.font='bold 12px sans-serif';x.fillStyle='#fde68a';x.fillText(corner?'🎯 มุมบน · เซฟยาก':'มุมล่าง',Math.max(75,Math.min(PS_W-75,X.aim.x)),X.aim.y+(corner?36:-30))}else if(Math.abs(X.aim.x-PS_W/2)<45){x.font='bold 12px sans-serif';x.fillStyle='#fca5a5';x.fillText('⚠️ ตรงกลาง: ใช้ชิพหลอก',X.aim.x,X.aim.y+30)}
    x.strokeStyle='#facc15';x.lineWidth=3;x.beginPath();x.arc(X.aim.x,X.aim.y,12,0,6.28);x.stroke();if(X.usePow){x.font='18px sans-serif';x.fillText(X.mp.ic,X.aim.x,X.aim.y-24)}}
  if(X.st==='power'){const bx=PS_W-30,by=G.y+G.h+60,bh=200,gw=.14+X.ms.SHO/99*.16;x.fillStyle='#fde047';x.fillRect(bx,by,16,bh);x.fillStyle='#38bdf8';x.fillRect(bx,by+bh*.78,16,bh*.22);x.fillStyle='#22c55e';x.fillRect(bx,by+bh*.1,16,bh*gw);x.fillStyle='#ef4444';x.fillRect(bx,by,16,bh*.1);x.fillStyle='#fff';x.fillRect(bx-6,by+bh*(1-X.bar)-2,28,4)}
  let bx=PS_W/2,by=PS_H-90,bs=20;if(X.ball&&(X.st==='fly'||X.st==='result')){const b=X.ball,t=b.t,ex=b.tx2!=null&&t>.5?b.tx+(b.tx2-b.tx)*((t-.5)*2):b.tx;bx=b.sx+(ex-b.sx)*t+Math.sin(t*3.14)*b.curl*-120;by=b.sy+(b.ty-b.sy)*t-(b.q==='chip'?Math.sin(t*3.14)*90:0);bs=20-t*8;if(X.out==='save'&&X.st==='result'&&X.kp){bx=X.kp.x;by=X.kp.y+20}if(b.pw){x.fillStyle='rgba(250,204,21,.45)';x.beginPath();x.arc(bx,by,bs,0,6.28);x.fill()}}
  if(X.st!=='intro'){x.font=`${bs}px sans-serif`;x.fillText('⚽',bx,by)}
  x.font='bold 14px sans-serif';x.fillStyle='#fff';const tip=X.st==='aim'&&X.turn===0?'👆 ลากในประตูเพื่อเล็ง · ปัดข้างให้โค้ง':X.st==='power'?'👆 แตะหยุดแถบพลัง (🟦 ล่าง = ชิพ)':X.st==='save'?(X.dive?'🧤 พุ่งแล้ว!':'👆 แตะจุดที่จะพุ่งเซฟ · ดูลูกศรท่าทาง'):'';x.fillText(tip,PS_W/2,30);
  if(X.mode!=='score'&&(X.st==='aim'||X.st==='power')){x.font='bold 12px sans-serif';x.fillText(`⏱️ ${Math.ceil(X.t)}`,PS_W-26,G.y+G.h+44)}
  if(X.mode!=='score'){x.font='13px sans-serif';x.textAlign='left';x.fillText('🟡 '+X.res[0].map(v=>v?'✅':'❌').join(''),12,G.y+G.h+22);x.textAlign='right';x.fillText(X.res[1].map(v=>v?'✅':'❌').join('')+' 🔴',PS_W-12,G.y+G.h+22);x.textAlign='center'}
  if(X.st==='result'){const m=X.out==='goal'?['GOAL!','#facc15']:X.out==='save'?['SAVED!','#93c5fd']:['MISS!','#f87171'];x.fillStyle='rgba(0,0,0,.5)';x.fillRect(0,PS_H/2-30,PS_W,60);x.fillStyle=m[1];x.font='bold 32px sans-serif';x.fillText(m[0],PS_W/2,PS_H/2)}
  X.fx.forEach((f,i)=>{x.globalAlpha=Math.min(1,f.l*2);x.font='bold 18px sans-serif';x.fillStyle='#fde68a';x.fillText(f.t,PS_W/2,PS_H/2-60-i*24-(1-f.l)*20);x.globalAlpha=1})}

/* ---------- 🧱 Boss Assault ---------- */
const BA_W=360,BA_H=600,BA_COLS=8,BA_BW=40,BA_BH=16,BA_TOP=118,BA_PY=556;
let BAX=null,BAS={me:null,mode:'camp'};try{Object.assign(BAS,JSON.parse(localStorage.getItem('baLast')||'{}'))}catch(e){}
const baSave=()=>{try{localStorage.setItem('baLast',JSON.stringify(BAS))}catch(e){}};
function baRec(){try{return JSON.parse(localStorage.getItem('baRec')||'{}')}catch(e){return {}}}
function baRecSet(o){try{localStorage.setItem('baRec',JSON.stringify(Object.assign(baRec(),o)))}catch(e){}}
function baOpen(){arena.hidden=false;document.body.style.overflow='hidden';sndInit();baSetup()}
function baSetup(){BAX=null;document.getElementById('arTitle').textContent='🧱 Boss Assault';arRound.textContent='';const pool=ALLP(),R=baRec(),S=BAS;if(S.me!=null&&!pool.some(p=>p.i===S.me))S.me=null;const me=S.me!=null?RGP[S.me]:null,u=me?baUlt(me):null,st=R.st||{};
  arBody.innerHTML=`<div class="ar-wrap fb-set"><p class="ar-sub">ลากนิ้วเพื่อเลื่อนแป้น · แตะเพื่อปล่อยลูก · ทำลายกำแพงแล้วตีบอส · บอสสวนกลับตามท่าของตัวเอง · ทุบบล็อกชาร์จ ⚡</p>
   <div class="fb-tg"><button data-v="mcamp" aria-pressed="${S.mode==='camp'}">🗺️ Campaign</button><button data-v="mend" aria-pressed="${S.mode==='end'}">♾️ Endless${R.eb?` (${R.eb})`:''}</button></div>
   ${S.mode==='camp'?`<div class="ba-st">${BOSSF.map((D,i)=>{const ok=i===0||st[BOSSF[i-1].k];return `<button data-v="s${i}" ${ok?'':'disabled'} aria-pressed="${S.stage===i}"><img src="img/${D.img}.jpg?v=1" alt="">${ok?'':'<i>🔒</i>'}<b>${D.ic}</b><small>${'⭐'.repeat(st[D.k]||0)||'—'}</small></button>`}).join('')}</div>`:''}
   ${me?`<div class="fb-sl"><img src="${me.img}" alt=""><span><b>${esc(nm1(me.name))}</b><small>ดาเมจ ${(1.5+me.s[1]*.18).toFixed(1)} · ความเร็วแป้น ${Math.round(500+me.s[2]*35)} · แป้นกว้าง ${Math.round(66+me.s[4]*5)} · คอมโบ ×${(1+me.s[3]*.04).toFixed(2)}</small><small class="fb-u">⚡ ${u.ic} ${esc(u.n)} · ${u.d}</small></span></div>`:'<p class="ar-sub" style="text-align:center">👇 เลือกแป้นของคุณ</p>'}
   <div class="fb-grid">${pool.map(p=>`<button class="fb-pk${S.me===p.i?' on':''}" data-v="a${p.i}"><img src="${p.img}" alt="" loading="lazy"><b>${esc(pkN(p))}</b></button>`).join('')}</div>
   <div class="fb-bar"><button class="ar-btn" data-v="back">←</button><button class="ar-btn fb-go" data-v="go" ${me?'':'disabled'}>🧱 เริ่ม</button></div></div>`;
  arBody.onclick=e=>{if(!arBody.querySelector('.fb-set')||BAX){arBody.onclick=null;return}const el=e.target.closest('[data-v]');if(!el||el.disabled)return;const v=el.dataset.v;
    if(v==='back'){arBody.onclick=null;menu('');return}if(v[0]==='m'){S.mode=v.slice(1);return baSetup()}if(v[0]==='s'){S.stage=+v.slice(1);return baSetup()}if(v[0]==='a'){S.me=+v.slice(1);return baSetup()}
    if(v==='go'&&S.me!=null){arBody.onclick=null;baSave();baStart(S.mode==='camp'?(S.stage??0):0)}}}
function baRows(X,n,hpMax){if(X.mode==='camp'){const mr=X.blocks.reduce((m,b)=>Math.max(m,b.r),-1);n=Math.min(n,8-mr);if(n<=0)return}X.blocks.forEach(b=>b.r+=n);for(let r=0;r<n;r++){const gap=Math.floor(Math.random()*BA_COLS);for(let c=0;c<BA_COLS;c++)if(c!==gap&&Math.random()<.85)X.blocks.push({c,r,hp:1+Math.floor(Math.random()*Math.min(3,hpMax))})}}
function baBlockXY(b){return {x:2+b.c*(BA_BW+4)+4,y:BA_TOP+b.r*(BA_BH+4)}}
function baStart(stage){const me=RGP[BAS.me],D=BAS.mode==='camp'?BOSSF[stage]:BOSSF[Math.floor(Math.random()*BOSSF.length)];const s=me.s;
  const X=BAX={stage,mode:BAS.mode,me,D,u:baUlt(me),dmg:1.5+s[1]*.18,pspd:500+s[2]*35,pw0:66+s[4]*5,cmb:1+s[3]*.04,drop:.09+s[0]*.008,px:BA_W/2,pw:66+s[4]*5,balls:[],blocks:[],drops:[],hazards:[],lives:3,ult:0,score:0,combo:0,phase:1,bhp:60+stage*4,bmx:60+stage*4,bT:4,st:'ready',t:0,fx:[],wob:0,shrink:0,frzP:0,net:0,fire:0,mag:0,laser:0,rev:0,ratsW:[]};
  if(X.mode==='end'){X.bhp=X.bmx=1e9}baRows(X,4,1);X.balls.push({x:BA_W/2,y:BA_PY-14,vx:0,vy:0,stuck:1});
  X.img=new Image();X.img.src=me.img;X.bimg=new Image();X.bimg.src=`img/${D.img}.jpg?v=1`;
  document.getElementById('arTitle').textContent='🧱 Boss Assault';arRound.textContent=X.mode==='camp'?`🗺️ ${stage+1}/10`:'♾️ Endless';
  arBody.innerHTML=`<div class="fb-wrap"><div class="fb-hd"><span class="fb-sc" id="baSc"></span><span class="fb-tm" id="baTm"></span></div><div class="fb-cv"><canvas id="baCv"></canvas><div id="fbOv" hidden></div></div><div class="fb-ub n1"><button class="fb-ul" id="baU"><span class="fb-ring" id="baR"><img src="${me.img}" alt=""></span><span class="fb-ut"><b>${X.u.ic} ${esc(X.u.n)}</b><small>${X.u.d}</small></span></button></div><div class="fb-ctl"><button class="ar-btn" data-v="pause">⏸️</button><button class="ar-btn" data-v="quit">✕ ออก</button></div></div>`;
  arBody.scrollTop=0;const cv=document.getElementById('baCv'),dpr=Math.min(2,window.devicePixelRatio||1);cv.width=BA_W*dpr;cv.height=BA_H*dpr;cv.style.aspectRatio=`${BA_W}/${BA_H}`;cv.style.touchAction='none';X.cx=cv.getContext('2d');X.dpr=dpr;
  const px=e=>{const r=cv.getBoundingClientRect();return (e.clientX-r.left)/r.width*BA_W};let down=0,sx=0,sp0=0,mv=0;
  cv.onpointerdown=e=>{down=1;sx=px(e);sp0=X.px;mv=0};cv.onpointermove=e=>{if(!down)return;const d=px(e)-sx;if(Math.abs(d)>6)mv=1;X.tx=Math.max(0,Math.min(BA_W,sp0+d*1.25))};cv.onpointerup=()=>{if(down&&!mv)baLaunch(X);down=0};cv.onpointercancel=()=>{down=0};
  arcHelp(X,'baHelp',['👆 <b>ลากนิ้วตรงไหนก็ได้</b>บนจอ แป้นจะเลื่อนตาม (ไม่ต้องวางนิ้วบนแป้น)','🎯 ลูกศรส่ายไปมา · <b>แตะ</b>ตอนชี้ทางที่ต้องการเพื่อปล่อยลูก','🧱 ทุบกำแพงแล้วตีบอส · ระวังเส้นแดง = ของตกใส่แป้น · ทุบบล็อกชาร์จ ⚡']);
  document.getElementById('baU').onclick=()=>baFire(X);
  arBody.querySelector('[data-v=quit]').onclick=()=>{BAX=null;baSetup()};arBody.querySelector('[data-v=pause]').onclick=e=>{X.paused=!X.paused;e.target.textContent=X.paused?'▶️':'⏸️'};arBody.querySelector('[data-v=pause]').id='baP';
  let last=performance.now();const loop=now=>{if(BAX!==X||arena.hidden)return;const dt=Math.min(.033,(now-last)/1000);last=now;if(!X.paused&&!X.ov){baStep(X,dt/2);baStep(X,dt/2)}baDraw(X);baHud(X);requestAnimationFrame(loop)};requestAnimationFrame(loop)}
function baLaunch(X){X.balls.forEach(b=>{if(b.stuck){b.stuck=0;const a=-Math.PI/2+Math.sin(performance.now()/450)*.75;const sp=X.mode==='end'?330:310+X.stage*8;b.vx=Math.cos(a)*sp;b.vy=Math.sin(a)*sp}});X.st='play'}
/* --- 🧱 unique paddle ults --- */
function baMulti(X,n,life){const b=X.balls.find(q=>!q.stuck)||X.balls[0];for(let k=0;k<n;k++){const a=Math.atan2(b.vy||-1,b.vx||0)+(k%2?-.6:.6)*(1+k*.3),sp=Math.hypot(b.vx,b.vy)||320;X.balls.push({x:b.x,y:b.y,vx:Math.cos(a)*sp,vy:-Math.abs(Math.sin(a)*sp),life})}}
function baDmgBlocks(X,list,d){list.forEach(q=>{q.hp-=d;if(q.hp<=0)X.score+=10});X.blocks=X.blocks.filter(q=>q.hp>0)}
const baCol=(X,cs)=>X.blocks.filter(q=>cs.includes(q.c));
const baBottom=(X,n)=>{const rs=[...new Set(X.blocks.map(q=>q.r))].sort((a,b)=>b-a).slice(0,n);return X.blocks.filter(q=>rs.includes(q.r))};
function baArea(X,x,y,R,d){baDmgBlocks(X,X.blocks.filter(q=>{const p=baBlockXY(q);return Math.hypot(p.x+BA_BW/2-x,p.y+BA_BH/2-y)<R}),d);X.fx.push({x,y,t:'💥',l:.8,big:1})}
const baBallAt=X=>X.balls.find(q=>!q.stuck)||X.balls[0];
function baToTop(X){const b=baBallAt(X);b.stuck=0;b.x=40+Math.random()*(BA_W-80);b.y=104;const sp=Math.max(300,Math.hypot(b.vx,b.vy));b.vx=(Math.random()-.5)*sp;b.vy=-Math.abs(sp*.8);X.st='play'}
const BA_UL={
 ภารุจ:{ic:'🌊',n:'คลื่นน้ำ',d:'คลื่นซัดบล็อก 2 แถวล่าง −2',f:X=>baDmgBlocks(X,baBottom(X,2),2)},
 ศิวัจน์:{ic:'📞',n:'เมียโทรตาม',d:'บอสหยุดรับสาย 6 วิ และโดนตี ×1.5',f:X=>{X.bfrz=6;baBossHit(X,X.dmg*1.5)}},
 สิรภพ:{ic:'🤝',n:'ช่วยงาน',d:'ลูกเพิ่ม 1 ลูก 6 วิ + แป้นกว้าง 6 วิ',f:X=>{baMulti(X,1,6);X.wide=6}},
 คุณานนท์:{ic:'🪳',n:'อยู่เป็น',d:'ตาข่ายกันตก + เกราะกันของตก 12 วิ',f:X=>{X.net=12;X.shield=12}},
 ปวีร์:{ic:'⚖️',n:'เป่านกหวีด',d:'บล็อกแข็งทั้งหมดเหลือ 1 · บอสหยุด 3 วิ',f:X=>{X.blocks.forEach(q=>q.hp=1);X.bfrz=3}},
 ยศกร:{ic:'👬',n:'เรียกเพื่อน',d:'ลูกเพิ่ม 1 ลูก 5 วิ',f:X=>baMulti(X,1,5)},
 จุฑาภัทร:{ic:'🦘',n:'กระโดดข้าม',d:'ลูกกระโดดข้ามกำแพงไปหลังบล็อก',f:X=>baToTop(X)},
 พีรณัฐ:{ic:'🌟',n:'แบบอย่าง',d:'ลูกใหญ่ 10 วิ ทุบบล็อกข้างๆ + ดาเมจ ×1.6 4 วิ',f:X=>{X.big=10;X.pow=Math.max(X.pow||0,4)}},
 พีรภาพ:{ic:'🧠',n:'จำทุกท่า',d:'ใช้อัลติสุ่มของเพื่อนคนอื่น',f:X=>{const k=rgPick(Object.keys(BA_UL).filter(n=>n!=='พีรภาพ'&&n!=='ทศธรรมรังสี'));BA_UL[k].f(X);X.fx.push({x:BA_W/2,y:BA_H/2+30,t:`🧠 ${BA_UL[k].ic} ${BA_UL[k].n}`,l:1.2})}},
 ปณิกต์:{ic:'⏰',n:'โอที',d:'โอทียาว: ลูกไฟ 6 วิ',f:X=>{X.fire=Math.max(X.fire,6)}},
 พรหมพิริยะ:{ic:'😡',n:'กระทืบเท้า',d:'แรงสั่นสะเทือน บล็อกทุกก้อน −1 · ตีบอส ×1',f:X=>{baDmgBlocks(X,X.blocks.slice(),1);baBossHit(X,X.dmg)}},
 กัญจน์:{ic:'🎭',n:'อารมณ์แปรปรวน',d:'สุ่ม: ลูกเพิ่ม / ลูกไฟ 5 วิ / เลเซอร์ 3 วิ',f:X=>{const r=Math.random();if(r<.34)baMulti(X,1,5);else if(r<.67)X.fire=5;else X.laser=3}},
 ฐิรกร:{ic:'🕊️',n:'ไกล่เกลี่ย',d:'บอสหยุดโจมตี 9 วิ · ล้างของที่ตกอยู่',f:X=>{X.bfrz=9;X.hazards=[]}},
 โชติพัฒน์:{ic:'🛡️',n:'พ่อซื้อเกราะ',d:'เกราะกันของตก 15 วิ + แป้นกว้าง 10 วิ',f:X=>{X.shield=15;X.wide=10}},
 ณดณ:{ic:'✨',n:'หล่อจนตาพร่า',d:'บอสตาพร่า หยุด 5 วิ และรับดาเมจ ×1.5',f:X=>{X.bfrz=5;X.bvul=5}},
 พร้อม:{ic:'🎖️',n:'ฝึกโหด',d:'ดาเมจทุกอย่าง ×1.6 8 วิ',f:X=>{X.pow=8}},
 ภูมิพัฒน์:{ic:'💡',n:'ออร่าคนขาว',d:'ลำแสงกว้าง 3 คอลัมน์ 2.5 วิ',f:X=>{X.laser=2.5;X.lzW=1}},
 ภูมิ:{ic:'📄',n:'กองงานถล่ม',d:'แฟ้มร่วงใส่บล็อกสุ่ม 9 ก้อน −3',f:X=>baDmgBlocks(X,rgShuf(X.blocks).slice(0,9),3)},
 รุ่งรดิศ:{ic:'🥋',n:'ท่าสวนกลับ',d:'ชนบอส 4 ครั้งถัดไป ดาเมจ ×2',f:X=>{X.ctrN=4}},
 วิศเวศ:{ic:'💡',n:'ไอเดียแล่น',d:'ลูกพุ่งทะลุไปหลังกำแพง + ลูกใหญ่ 6 วิ',f:X=>{baToTop(X);X.big=6}},
 อิทธิพัทธ์:{ic:'📋',n:'เป็นงานเป็นการ',d:'ทำลายบล็อกที่แข็งที่สุด 6 ก้อน · ตีบอส ×1.5',f:X=>{baDmgBlocks(X,X.blocks.slice().sort((a,b)=>b.hp-a.hp).slice(0,6),9);baBossHit(X,X.dmg*1.5)}},
 ภูดิศ:{ic:'📡',n:'ประสานงาน',d:'แม่เหล็ก 12 วิ ดูดแล้วยิงเป็นลูกไฟ · ดาเมจ ×1.6',f:X=>{X.mag=12;X.pow=Math.max(X.pow||0,4)}},
 หฤษฎ์:{ic:'🗯️',n:'โม้',d:'บอสหลงกล 2 ท่าถัดไปพลาด · ตีบอส ×1',f:X=>{X.bconf=2;baBossHit(X,X.dmg)}},
 กันตพิชญ์:{ic:'🎸',n:'จังหวะเบส',d:'คลื่นเบส 3 จังหวะ ทุบแถวล่าง + ตีบอส',f:X=>{X.bass=3}},
 พชร:{ic:'👤',n:'ล่องหน',d:'ลูกหายตัวไปโผล่หลังบล็อก + ลูกไฟ 4 วิ · ตีบอส ×1.5',f:X=>{baToTop(X);X.fire=Math.max(X.fire,4);baBossHit(X,X.dmg*1.5)}},
 บูรพา:{ic:'💣',n:'ลูกระเบิด',d:'ระเบิดรัศมีกว้าง −3 · ตีบอส ×1',f:X=>{const b=baBallAt(X);baArea(X,b.x,Math.min(b.y,BA_TOP+100),110,3);baBossHit(X,X.dmg)}},
 ภูชิสส์กานต์:{ic:'🙏',n:'พรคุ้มครอง',d:'ชีวิต +1 และตาข่ายกันตก 6 วิ',f:X=>{X.lives=Math.min(5,X.lives+1);X.net=6}},
 ปรินทร์:{ic:'⏳',n:'Quick Load',d:'ย้อนเวลา: คืนชีวิตที่เสีย (ถ้าไม่เคยเสีย = ลูกไฟ 4 วิ)',f:X=>{if(X.lives<3)X.lives++;else X.fire=4}},
 ภาสวุฒิ:{ic:'⚽',n:'ลูกยิงนักบอล',d:'ลูกใหญ่ 8 วิ + ดาเมจ ×1.6 6 วิ',f:X=>{X.big=8;X.pow=Math.max(X.pow||0,6);X.balls.forEach(b=>{b.vx*=1.2;b.vy*=1.2})}},
 สิริกร:{ic:'💻',n:'ไฟร์วอลล์',d:'บอสหยุด 5 วิ · บล็อก 2 คอลัมน์กลางเหลือ 1',f:X=>{X.bfrz=5;baCol(X,[3,4]).forEach(q=>q.hp=1);X.hazards=[]}},
 ปาลินธน์:{ic:'🎲',n:'เสี่ยงดวง',d:'70% บอสเสีย 7% HP · 30% แป้นหด',f:X=>{if(Math.random()<.7)baBossHit(X,X.bmx*.07);else X.shrink=4}},
 นันทวัชร์:{ic:'🗣️',n:'ขอพูดคำสุดท้าย',d:'บอสเถียงไม่ทัน หยุด 5 วิ · ตีบอส ×2',f:X=>{X.bfrz=5;baBossHit(X,X.dmg*2)}},
 ศตายุ:{ic:'✈️',n:'ไปเชียงใหม่',d:'วาร์ปลูกไปหลังกำแพง + ลูกเพิ่ม 1 ลูก 3 วิ',f:X=>{baToTop(X);baMulti(X,1,3)}},
 บุญกัญจน์:{ic:'🃏',n:'จั่วการ์ด',d:'จั่ว 2 ใบ: ลูกไฟ / เลเซอร์ / แป้นกว้าง / ลูกเพิ่ม / บอสหยุด',f:X=>rgShuf([0,1,2,3,4]).slice(0,2).forEach(r=>{if(r===0)X.fire=Math.max(X.fire,3);else if(r===1)X.laser=2;else if(r===2)X.wide=8;else if(r===3)baMulti(X,1,4);else X.bfrz=4})},
 ปณิธิ:{ic:'🐀',n:'ไปเลยลูกๆ!',d:'หนูกัด 3 คอลัมน์ (−2) แล้วกัดบอส',f:X=>{const c=Math.floor(X.px/(BA_BW+4));baDmgBlocks(X,baCol(X,[c-1,c,c+1]),2);baBossHit(X,X.dmg*2);for(let k=0;k<6;k++)X.fx.push({x:X.px+(Math.random()-.5)*80,y:BA_TOP+Math.random()*120,t:'🐀',l:1})}},
 ธีระวิศว์:{ic:'🎙️',n:'ร้องเพลง',d:'เพลงสะเทือน บล็อกทุกก้อน −1 · ตีบอส ×1.5 · บอสหยุด 4 วิ',f:X=>{baDmgBlocks(X,X.blocks.slice(),1);baBossHit(X,X.dmg*1.5);X.bfrz=4}},
 ปัณณธร:{ic:'🐠',n:'นีโม่!',d:'ว่ายลอดไปหลังกำแพง + ลูกใหญ่ 5 วิ + ตีบอส ×1',f:X=>{baToTop(X);X.big=5;baBossHit(X,X.dmg)}},
 นที:{ic:'🤡',n:'จิ้มตูด',d:'แอบจิ้มบอส ดาเมจ ×2.5',f:X=>baBossHit(X,X.dmg*2.5)},
 ณัฐพล:{ic:'🗨️',n:'เหน่อจนงง',d:'บอสงง 2 ท่าถัดไปพลาด · บล็อกสุ่ม 14 ก้อน −2',f:X=>{X.bconf=2;baDmgBlocks(X,rgShuf(X.blocks).slice(0,14),2);baBossHit(X,X.dmg)}},
 กิตติธาดา:{ic:'💥',n:'บุกเดี่ยว',d:'ระเบิดใหญ่ −4 แต่แป้นหด 3 วิ',f:X=>{const b=baBallAt(X);baArea(X,b.x,Math.min(b.y,BA_TOP+120),100,4);X.shrink=3}},
 ดุลยวัต:{ic:'📚',n:'ขยันทั้งคืน',d:'ลูกไฟ 4 วิ และชาร์จอัลติคืน 60%',f:X=>{X.fire=Math.max(X.fire,4);X.ultB=60}},
 ศุภกฤต:{ic:'🧊',n:'หัวเย็น',d:'ลูกช้าลง + แม่เหล็ก 6 วิ',f:X=>{X.balls.forEach(b=>{b.vx*=.7;b.vy*=.7});X.mag=6}},
 สมิทธิ์:{ic:'💘',n:'รักเต็มหัวใจ',d:'ลูกหัวใจพุ่งหาบอส + ลูกไฟ 4 วิ · ตีบอส ×1',f:X=>{const b=baBallAt(X);b.stuck=0;const dx=BA_W/2-b.x,dy=62-b.y,d=Math.hypot(dx,dy)||1,sp=Math.max(340,Math.hypot(b.vx,b.vy));b.vx=dx/d*sp;b.vy=dy/d*sp;X.fire=Math.max(X.fire,4);baBossHit(X,X.dmg);X.st='play'}},
 ทศธรรมรังสี:{ic:'🗿',n:'โครตทุกอย่าง',d:'ใช้อัลติสุ่มของเพื่อน 2 อย่างพร้อมกัน แต่อ่อนลง',f:X=>{const ks=rgShuf(Object.keys(BA_UL).filter(n=>n!=='พีรภาพ'&&n!=='ทศธรรมรังสี')).slice(0,2);const d0=X.dmg;X.dmg*=.6;ks.forEach(k=>BA_UL[k].f(X));X.dmg=d0;X.fx.push({x:BA_W/2,y:BA_H/2+30,t:'🗿 '+ks.map(k=>BA_UL[k].ic).join(''),l:1.2})}},
 ขจรศักดิ์:{ic:'😪',n:'งีบ',d:'ลูกหยุด 1 วิ แล้วตื่นเป็นลูกไฟ 7 วิ ดาเมจ ×1.6',f:X=>{X.nap=1;X.pow=Math.max(X.pow||0,6)}},
 รัญชน์:{ic:'📸',n:'Focus Shot',d:'เลเซอร์โฟกัส 3 วิ ตีบอสแรงขึ้น',f:X=>{X.laser=3;X.lzB=1}},
 สรวิชญ์:{ic:'🔥',n:'อารมณ์ร้อน',d:'ลูกไฟทะลุบล็อก 8 วิ',f:X=>{X.fire=8}},
 ธิติพงศ์:{ic:'🩼',n:'ไม้ค้ำเกี่ยว',d:'แม่เหล็ก 8 วิ + แป้นกว้าง 8 วิ',f:X=>{X.mag=8;X.wide=8}},
 ภคณจิตต์:{ic:'🌀',n:'Let it Rip!',d:'ลูกเบย์หมุน ใหญ่ 7 วิ + ดาเมจ ×1.6 5 วิ',f:X=>{X.big=7;X.pow=Math.max(X.pow||0,5)}},
 ชัยวัฒน์:{ic:'🩺',n:'สั่งการวอร์ด',d:'ชีวิต +1 · ล้างแป้นหด/นิ่ง · ตาข่าย 5 วิ',f:X=>{X.lives=Math.min(5,X.lives+1);X.shrink=0;X.frzP=0;X.rev=0;X.net=5}},
 อัศวินทมิฬ:{ic:'⛓️',n:'โซ่เงา',d:'โซ่ฟาดบล็อกสุ่ม 12 ก้อน −2 และบอส',f:X=>{baDmgBlocks(X,rgShuf(X.blocks).slice(0,12),2);baBossHit(X,X.dmg*1.5)}},
 ชาวนา:{ic:'🌾',n:'เกี่ยวข้าว',d:'เกี่ยวบล็อก 3 แถวล่าง −3 · ตีบอส ×1',f:X=>{baDmgBlocks(X,baBottom(X,3),3);baBossHit(X,X.dmg)}}};
function baUlt(p){const n=nm1(p.name),u=BA_UL[n];if(u)return {...u,key:n};const ks=Object.keys(BA_UL),k=ks[[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%ks.length];return {...BA_UL[k],key:k}}
function baFire(X){if(X.ult<100||X.st==='win'||X.st==='lose')return;X.ult=0;snd('sparkle');X.fx.push({x:BA_W/2,y:BA_H/2,t:`${X.u.ic} ${X.u.n}!`,l:1.2,big:1});(BA_UL[X.u.key]||X.u).f(X);if(X.st==='ready'&&!X.balls.some(b=>b.stuck))X.st='play'}

function baHitBlock(X,b,nb){const dd=X.fire>0?9:Math.max(1,Math.round((X.dmg-.2)*(X.pow>0?1.6:1)));b.hp-=dd;if(X.big>0&&!nb)X.blocks.forEach(q=>{if(q!==b&&q.r===b.r&&Math.abs(q.c-b.c)===1&&q.hp>0)baHitBlock(X,q,1)});X.combo++;X.ult=Math.min(100,X.ult+2.8*X.cmb);if(b.hp<=0){X.score+=Math.round(10*(1+X.combo*.1)*X.cmb);if(Math.random()<X.drop){const p=baBlockXY(b);X.drops.push({x:p.x+BA_BW/2,y:p.y,k:rgPick(['multi','wide','slow','charge','life','multi','wide','slow'])})}}snd('hit')}
function baBoss(X){const B={x:BA_W/2,y:62,r:36};return B}
function baBossHit(X,dmg){if(X.mode==='end')return;if(X.bvul>0)dmg*=1.5;if(X.pow>0)dmg*=1.6;if(X.ctrN>0){X.ctrN--;dmg*=2}if(X.kenpo>0){X.balls.forEach(b=>{b.vx*=1.25;b.vy*=1.25});X.fx.push({x:BA_W/2,y:90,t:'🥋 สวน!',l:.8})}X.bhp-=dmg;X.ult=Math.min(100,X.ult+6);X.fx.push({x:BA_W/2+(Math.random()-.5)*40,y:70,t:'-'+dmg.toFixed(1),l:.7});if(X.sleep>0){X.sleep=0;X.fx.push({x:BA_W/2,y:40,t:'😳 ตื่น!',l:1})}snd('boom');
  const ph=X.bhp<X.bmx*.33?3:X.bhp<X.bmx*.66?2:1;if(ph>X.phase){X.phase=ph;baRows(X,2+ph,ph);X.fx.push({x:BA_W/2,y:BA_H/2,t:`👹 เฟส ${ph}`,l:1.4,big:1})}if(X.bhp<=0){X.st='win';baEnd(X,true)}}
function baBossAct(X){const k=X.D.k,P=X.phase,rnd=()=>Math.random();X.fx.push({x:BA_W/2,y:28,t:X.D.ic,l:.8});
  if(k==='paper'){if(X.blocks.reduce((m,b)=>Math.max(m,b.r),-1)<4+P)baRows(X,1,P)}
  else if(k==='sleep')X.sleep=5;
  else if(k==='bomb')for(let i=0;i<1+P;i++)X.hazards.push({x:30+rnd()*(BA_W-60),y:100,vy:110+P*25,k:'bomb'});
  else if(k==='beat')X.wob=3;
  else if(k==='copy'){X.rev=3;X.fx.push({x:BA_W/2,y:BA_H-80,t:'🗿 ควบคุมกลับด้าน!',l:1.4})}
  else if(k==='kenpo')X.kenpo=2.5;
  else if(k==='rat')for(let i=0;i<2+P;i++)X.ratsW.push({x:i%2?-20-i*30:BA_W+20+i*30,y:BA_TOP+130+rnd()*120,vx:i%2?60:-60,hp:1});
  else if(k==='dev'){const r=Math.floor(rnd()*3);if(r===0){X.balls.forEach(b=>{b.vx*=1.2;b.vy*=1.2});X.fx.push({x:BA_W/2,y:BA_H/2,t:'📝 Patch: ลูกเร็วขึ้น',l:1.4})}else if(r===1){X.shrink=5;X.fx.push({x:BA_W/2,y:BA_H/2,t:'📝 Patch: แป้นเล็กลง',l:1.4})}else{X.blocks.forEach(b=>{if(b.hp<3)b.hp++});X.fx.push({x:BA_W/2,y:BA_H/2,t:'📝 Patch: บล็อกแข็งขึ้น',l:1.4})}}
  else if(k==='cut')for(let i=0;i<P;i++)X.hazards.push({x:30+rnd()*(BA_W-60),y:100,vy:150+P*20,k:'knife'});
  else if(k==='luck'){if(rnd()<.45){X.ult=Math.min(100,X.ult+40);X.fx.push({x:BA_W/2,y:BA_H/2,t:'🎰 แจ็กพอต! ⚡+40',l:1.4})}else{X.shrink=4;X.balls.forEach(b=>{b.vx*=1.15;b.vy*=1.15});X.fx.push({x:BA_W/2,y:BA_H/2,t:'🎰 ซวย! แป้นเล็ก ลูกเร็ว',l:1.4})}}}
function baStep(X,dt){X.fx=X.fx.filter(f=>(f.l-=dt)>0);if(X.st==='win'||X.st==='lose')return;
  ['wob','shrink','frzP','net','fire','mag','laser','rev','kenpo','sleep','bfrz','shield','big','home','pow','bvul'].forEach(k=>{if(X[k]>0)X[k]-=dt});if(X.ultB>0){X.ult=Math.min(100,X.ult+X.ultB);X.ultB=0}if(X.laser<=0){X.lzW=0;X.lzB=0}
  if(X.bass>0){const b0=Math.ceil(X.bass);X.bass-=dt;if(Math.ceil(X.bass)<b0||X.bass<=0){baDmgBlocks(X,baBottom(X,1),1);baBossHit(X,X.dmg*.5);X.fx.push({x:BA_W/2,y:BA_PY-60,t:'🎸',l:.6})}}
  if(X.nap>0){X.nap-=dt;if(X.nap<=0)X.fire=Math.max(X.fire,7)}
  X.pw=X.pw0*(X.shrink>0?.6:1)*(X.wide>0?1.45:1);if(X.wide>0)X.wide-=dt;
  if(X.frzP<=0&&X.tx!=null){let tx=X.rev>0?BA_W-X.tx:X.tx;const d=tx-X.px;X.px+=Math.sign(d)*Math.min(Math.abs(d),X.pspd*dt)}X.px=Math.max(X.pw/2,Math.min(BA_W-X.pw/2,X.px));
  X.balls.forEach(b=>{if(b.stuck){b.x=X.px+(b.ox||0);b.y=BA_PY-14;if(b.mag>0){b.mag-=dt;if(b.mag<=0){b.stuck=0;b.mag=0;const a2=-Math.PI/2+(b.ox/(X.pw/2))*.8;b.vx=Math.cos(a2)*b.s2;b.vy=Math.sin(a2)*b.s2;X.fire=Math.max(X.fire,1)}}}});
  if(X.st!=='play')return;
  if(!(X.bfrz>0))X.bT-=dt;if(X.bT<=0&&X.mode==='camp'){X.bT=Math.max(3.5,7-X.phase*1.2);if(X.bconf>0){X.bconf--;X.fx.push({x:BA_W/2,y:40,t:'❓ พลาด!',l:1})}else baBossAct(X)}
  if(X.mode==='end'){X.eT=(X.eT||0)+dt;if(X.eT>9-Math.min(5,X.score/800)){X.eT=0;baRows(X,1,1+Math.floor(X.score/1500))}}if(X.blocks.some(b=>baBlockXY(b).y+BA_BH>BA_PY-30)){X.st='lose';baEnd(X,false);return}
  if(X.sleep>0){X.slT=(X.slT||0)+dt;if(X.slT>1){X.slT=0;const b=rgPick(X.blocks.filter(q=>q.hp<3));if(b)b.hp++}}
  const B=baBoss(X);
  X.balls.forEach(b=>{if(b.stuck||X.nap>0)return;if(X.wob>0)b.vx+=Math.sin(performance.now()/90)*500*dt;if(X.home>0&&b.vy<0){const tx=BA_W/2,ty=62;const sp0=Math.hypot(b.vx,b.vy),dx=tx-b.x,dy=ty-b.y,dl=Math.hypot(dx,dy)||1;b.vx+=(dx/dl*sp0-b.vx)*Math.min(1,dt*3);b.vy+=(dy/dl*sp0-b.vy)*Math.min(1,dt*3)}b.x+=b.vx*dt;b.y+=b.vy*dt;const sp=Math.hypot(b.vx,b.vy);
    if(b.x<6){b.x=6;b.vx=Math.abs(b.vx)}if(b.x>BA_W-6){b.x=BA_W-6;b.vx=-Math.abs(b.vx)}if(b.y<6){b.y=6;b.vy=Math.abs(b.vy)}
    if(X.mode==='camp'&&b.y<100&&!(b.bcd>0)&&Math.abs(b.x-BA_W/2)>40){b.bcd=.5;baBossHit(X,X.dmg*.3*(X.fire>0?2:1))}if(b.bcd>0)b.bcd-=dt;
    // boss
    if(X.mode==='camp'&&Math.hypot(b.x-B.x,b.y-B.y)<B.r+6){const bl=X.blocks.some(q=>{const p=baBlockXY(q);return p.y<BA_TOP+BA_BH*2+8&&Math.abs(p.x+BA_BW/2-B.x)<70});const nx=(b.x-B.x),ny=(b.y-B.y),nl=Math.hypot(nx,ny)||1;b.x=B.x+nx/nl*(B.r+7);b.y=B.y+ny/nl*(B.r+7);const dot=b.vx*nx/nl+b.vy*ny/nl;b.vx-=2*dot*nx/nl;b.vy-=2*dot*ny/nl;if(b.vy<60)b.vy=Math.abs(b.vy)+60;baBossHit(X,X.dmg*(X.fire>0?2:1)*(bl?.5:1))}
    // blocks
    for(const q of X.blocks){if(q.hp<=0)continue;const p=baBlockXY(q);if(b.x>p.x-5&&b.x<p.x+BA_BW+5&&b.y>p.y-5&&b.y<p.y+BA_BH+5){baHitBlock(X,q);if(X.fire<=0){const ox=Math.min(b.x-(p.x-5),p.x+BA_BW+5-b.x),oy=Math.min(b.y-(p.y-5),p.y+BA_BH+5-b.y);if(ox<oy)b.vx=-b.vx;else b.vy=-b.vy;break}}}
    // rats walkers
    X.ratsW.forEach(r=>{if(r.hp>0&&Math.hypot(b.x-r.x,b.y-r.y)<16){r.hp=0;b.vy=-b.vy;X.score+=15;X.ult=Math.min(100,X.ult+4)}});
    // paddle
    if(b.vy>0&&b.y>BA_PY-12&&b.y<BA_PY+8&&Math.abs(b.x-X.px)<X.pw/2+6){const off=(b.x-X.px)/(X.pw/2),a=-Math.PI/2+off*1.05,s2=Math.max(sp,280);if(X.mag>0){b.stuck=1;b.mag=.7;b.s2=s2;b.ox=b.x-X.px;X.st='play';b.vx=b.vy=0}else{b.vx=Math.cos(a)*s2;b.vy=Math.sin(a)*s2}b.y=BA_PY-13;X.combo=0}
    if(X.net>0&&b.vy>0&&b.y>BA_PY+14){b.vy=-Math.abs(b.vy);b.y=BA_PY+12}
    if(sp>620){b.vx*=620/sp;b.vy*=620/sp}const s3=Math.hypot(b.vx,b.vy);if(Math.abs(b.vy)<Math.max(90,s3*.32)){const ny=Math.sign(b.vy||-1)*Math.max(90,s3*.32);b.vx=Math.sign(b.vx||1)*Math.sqrt(Math.max(0,s3*s3-ny*ny));b.vy=ny}});
  X.blocks=X.blocks.filter(q=>q.hp>0);
  if(X.laser>0){const c=Math.floor(X.px/(BA_BW+4));X.lzT=(X.lzT||0)-dt;if(X.lzT<=0){X.lzT=.2;(X.lzW?[c-1,c,c+1]:[c]).forEach(cc=>{const tgt=X.blocks.filter(q=>q.c===cc&&q.hp>0).sort((a,b)=>b.r-a.r)[0];if(tgt)baHitBlock(X,tgt);else if(X.mode==='camp'&&cc===c)baBossHit(X,X.dmg*(X.lzB?.25:.15))});X.blocks=X.blocks.filter(q=>q.hp>0)}}
  X.ratsW=X.ratsW.filter(r=>{r.x+=r.vx*dt;if(r.hp>0&&r.y>BA_PY-24)return false;return r.hp>0&&r.x>-80&&r.x<BA_W+80});X.ratsW.forEach(r=>{r.y+=12*dt});
  X.drops=X.drops.filter(d=>{d.y+=120*dt;if(d.y>BA_PY-10&&d.y<BA_PY+10&&Math.abs(d.x-X.px)<X.pw/2+10){const k=d.k;if(k==='multi'){const b=X.balls.find(q=>!q.stuck)||X.balls[0];X.balls.push({x:b.x,y:b.y,vx:-b.vx||200,vy:-Math.abs(b.vy||300)})}else if(k==='wide')X.wide=8;else if(k==='slow')X.balls.forEach(b=>{b.vx*=.7;b.vy*=.7});else if(k==='charge')X.ult=Math.min(100,X.ult+30);else if(k==='life')X.lives=Math.min(5,X.lives+1);X.fx.push({x:d.x,y:d.y-20,t:{multi:'⚪⚪',wide:'↔️',slow:'🐢',charge:'⚡+30',life:'❤️+1'}[k],l:.8});return false}return d.y<BA_H});
  X.hazards=X.hazards.filter(h=>{h.y+=h.vy*dt;if(h.y>BA_PY-10&&h.y<BA_PY+10&&Math.abs(h.x-X.px)<X.pw/2+8){if(X.shield>0){X.fx.push({x:h.x,y:h.y-20,t:'🛡️',l:.6});return false}if(h.k==='bomb'){X.shrink=5;X.fx.push({x:h.x,y:h.y-20,t:'💥 แป้นหด',l:.8})}else{X.frzP=1;X.fx.push({x:h.x,y:h.y-20,t:'🔪 แป้นนิ่ง',l:.8})}snd('boom');return false}return h.y<BA_H});
  X.balls.forEach(b=>{if(b.life>0){b.life-=dt;if(b.life<=0)b.dead=1}});if(X.balls.some(b=>!b.dead))X.balls=X.balls.filter(b=>!b.dead);const before=X.balls.length;X.balls=X.balls.filter(b=>b.y<BA_H+10);if(!X.balls.length){X.lives--;X.combo=0;if(X.lives<=0){X.st='lose';baEnd(X,false);return}X.balls.push({x:X.px,y:BA_PY-14,vx:0,vy:0,stuck:1});X.st='ready';X.fx.push({x:BA_W/2,y:BA_H/2,t:'💔 -1 ชีวิต',l:1.2,big:1})}
  if(X.mode==='camp'&&!X.blocks.length)baRows(X,2,X.phase)}
function baEnd(X,win){X.ov=1;const o=document.getElementById('fbOv');let h;if(X.mode==='end'){const R=baRec();if(!(R.eb>=X.score))baRecSet({eb:X.score});h=`<h3>♾️ จบเกม · ${X.score} แต้ม</h3><p class="ar-sub" style="text-align:center">สถิติ ${Math.max(R.eb||0,X.score)}</p>`}
  else{const stars=win?X.lives>=3?3:X.lives===2?2:1:0;if(win){const R=baRec(),st=R.st||{};st[X.D.k]=Math.max(st[X.D.k]||0,stars);baRecSet({st});try{if(typeof bossMark==='function')bossMark('bossSeen',X.D.k)}catch(e){}snd('win')}h=`<h3>${win?`🏆 ล้ม ${X.D.ic} ${esc(X.D.n)}`:'💀 แพ้'}</h3><p class="ar-sub" style="text-align:center">${win?'⭐'.repeat(stars):`บอสเหลือ ${Math.max(0,Math.round(X.bhp/X.bmx*100))}%`} · ${X.score} แต้ม</p>`}
  o.innerHTML=`<div class="fb-ovb">${h}<div class="fb-tg">${X.mode==='camp'&&win&&X.stage<9?'<button data-p="next">▶️ ด่านต่อไป</button>':''}<button data-p="again">🔁 อีกครั้ง</button><button data-p="setup">⚙️ เปลี่ยน</button><button data-p="menu">🏠 เมนู</button></div></div>`;o.hidden=false;
  o.onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const k=b.dataset.p;if(k==='next'){BAS.stage=X.stage+1;baSave();baStart(X.stage+1)}else if(k==='again')baStart(X.stage);else if(k==='setup')baSetup();else{BAX=null;menu('')}}}
function baHud(X){const sc=document.getElementById('baSc'),tm=document.getElementById('baTm');if(!sc)return;const s=`${'❤️'.repeat(Math.max(0,X.lives))} · ${X.score}`;if(sc.textContent!==s)sc.textContent=s;const ts=X.mode==='camp'?`${X.D.ic} ${nm1(X.D.n)} · เฟส ${X.phase}`:'♾️ Endless';if(tm.textContent!==ts)tm.textContent=ts;
  const r=document.getElementById('baR');if(r){r.style.setProperty('--p',Math.floor(X.ult));r.parentElement.classList.toggle('rdy',X.ult>=100)}}
function baDraw(X){const x=X.cx;x.setTransform(X.dpr,0,0,X.dpr,0,0);const g=x.createLinearGradient(0,0,0,BA_H);g.addColorStop(0,'#2a0f14');g.addColorStop(1,'#151020');x.fillStyle=g;x.fillRect(0,0,BA_W,BA_H);x.textAlign='center';x.textBaseline='middle';
  if(X.mode==='camp'){const B={...baBoss(X)};if(X.bT<.7&&X.st==='play'){B.x+=Math.sin(performance.now()/25)*4;x.font='bold 13px sans-serif';x.fillStyle='#fca5a5';x.fillText('⚠️',B.x+B.r+12,B.y)}x.save();x.beginPath();x.arc(B.x,B.y,B.r,0,6.28);x.clip();const im=X.bimg;if(im.complete&&im.naturalWidth){const iw=im.naturalWidth,ih=im.naturalHeight,sz=Math.min(iw,ih*.8);x.drawImage(im,(iw-sz)/2,ih*.06,sz,sz,B.x-B.r,B.y-B.r,B.r*2,B.r*2)}x.restore();x.strokeStyle=X.kenpo>0?'#60a5fa':'#ef4444';x.lineWidth=4;x.beginPath();x.arc(B.x,B.y,B.r+2,0,6.28);x.stroke();if(X.sleep>0){x.font='18px sans-serif';x.fillText('💤',B.x+B.r,B.y-B.r)}
    x.fillStyle='rgba(0,0,0,.5)';x.fillRect(40,8,BA_W-80,8);x.fillStyle='#ef4444';x.fillRect(40,8,(BA_W-80)*Math.max(0,X.bhp/X.bmx),8);[.33,.66].forEach(f=>{x.fillStyle='#000';x.fillRect(40+(BA_W-80)*f,8,2,8)})}
  const cols=['#64748b','#f59e0b','#ef4444','#a855f7','#22d3ee'];X.blocks.forEach(b=>{const p=baBlockXY(b);x.fillStyle=cols[Math.min(4,b.hp-1)];x.fillRect(p.x,p.y,BA_BW,BA_BH);x.fillStyle='rgba(255,255,255,.25)';x.fillRect(p.x,p.y,BA_BW,3);if(b.hp>1){x.fillStyle='#fff';x.font='bold 10px sans-serif';x.fillText(b.hp,p.x+BA_BW/2,p.y+BA_BH/2)}});
  X.ratsW.forEach(r=>{x.font='18px sans-serif';x.fillText('🐀',r.x,r.y)});X.hazards.forEach(h=>{x.font='18px sans-serif';x.fillText(h.k==='bomb'?'💣':'🔪',h.x,h.y)});X.drops.forEach(d=>{x.fillStyle='rgba(255,255,255,.15)';x.beginPath();x.arc(d.x,d.y,12,0,6.28);x.fill();x.font='15px sans-serif';x.fillText({multi:'⚪',wide:'↔️',slow:'🐢',charge:'⚡',life:'❤️'}[d.k],d.x,d.y)});
  if(X.laser>0){x.fillStyle='rgba(250,204,21,.55)';const lw=X.lzW?60:12;x.fillRect(X.px-lw/2,0,lw,BA_PY)}if(X.shield>0){x.strokeStyle='rgba(147,197,253,.8)';x.lineWidth=2;x.beginPath();x.arc(X.px,BA_PY+5,X.pw/2+10,Math.PI,0);x.stroke()}if(X.bfrz>0&&X.mode==='camp'){x.font='16px sans-serif';x.fillText('⏸️',BA_W/2-46,62)}if(X.net>0){x.strokeStyle='rgba(134,239,172,.8)';x.lineWidth=3;x.setLineDash([8,6]);x.beginPath();x.moveTo(0,BA_PY+14);x.lineTo(BA_W,BA_PY+14);x.stroke();x.setLineDash([])}
  X.balls.forEach(b=>{x.fillStyle=X.fire>0?'#fb923c':X.home>0?'#f9a8d4':'#fff';x.beginPath();x.arc(b.x,b.y,X.big>0?9:6,0,6.28);x.fill();if(X.fire>0){x.fillStyle='rgba(251,146,60,.35)';x.beginPath();x.arc(b.x,b.y,11,0,6.28);x.fill()}});
  const pw=X.pw,py=BA_PY;x.fillStyle=X.frzP>0?'#93c5fd':X.mag>0?'#c084fc':'#facc15';x.beginPath();x.roundRect?x.roundRect(X.px-pw/2,py,pw,10,5):x.rect(X.px-pw/2,py,pw,10);x.fill();
  x.save();x.beginPath();x.arc(X.px,py+26,15,0,6.28);x.clip();const im=X.img;if(im.complete&&im.naturalWidth){const iw=im.naturalWidth,ih=im.naturalHeight,sz=Math.min(iw,ih*.8);x.drawImage(im,(iw-sz)/2,ih*.06,sz,sz,X.px-15,py+11,30,30)}x.restore();
  if(X.st==='ready'||X.balls.some(b=>b.stuck&&!X.mag)){const b=X.balls.find(q=>q.stuck)||X.balls[0],a=-Math.PI/2+Math.sin(performance.now()/450)*.75;x.strokeStyle='rgba(250,204,21,.9)';x.lineWidth=3;x.setLineDash([6,5]);x.beginPath();x.moveTo(b.x,b.y);x.lineTo(b.x+Math.cos(a)*90,b.y+Math.sin(a)*90);x.stroke();x.setLineDash([]);x.font='bold 15px sans-serif';x.fillStyle='#fff';x.fillText('👆 แตะเพื่อปล่อยลูกตามลูกศร',BA_W/2,BA_H/2+60)}
  X.hazards.forEach(h=>{x.strokeStyle='rgba(239,68,68,.35)';x.lineWidth=2;x.setLineDash([5,6]);x.beginPath();x.moveTo(h.x,h.y+12);x.lineTo(h.x,BA_PY);x.stroke();x.setLineDash([]);x.fillStyle='rgba(239,68,68,.35)';x.fillRect(h.x-14,BA_PY-4,28,4)});
  if(X.rev>0){x.font='bold 13px sans-serif';x.fillStyle='#fca5a5';x.fillText('🗿 ควบคุมกลับด้าน',BA_W/2,BA_PY-30)}
  X.fx.forEach(f=>{x.globalAlpha=Math.min(1,f.l*2);x.font=f.big?'bold 22px sans-serif':'bold 14px sans-serif';x.fillStyle='#fde68a';x.fillText(f.t,f.x,f.y-(1.2-f.l)*20);x.globalAlpha=1})}

