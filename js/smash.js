/* smash.js v1 — "Smash 49": platform fighter (damage % -> knockback -> ring out). 1v1 / FFA4 vs bots.
   Each character gets a named skill + ult from its Brawl kit; behaviour archetype picked from Link role + name hash. */
(function(){
if(window.SM)return;
const W=800,H=450,TAU=Math.PI*2;let GR=1500;
let PL=[{x:190,y:330,w:420,h:20,solid:1},{x:250,y:240,w:110,h:8},{x:440,y:240,w:110,h:8}];
const MAPS=[
 {id:'court',n:'สนามหลัก',pl:[[190,330,420,20,1],[250,240,110,8],[440,240,110,8]]},
 {id:'twin',n:'เกาะคู่',pl:[[90,340,250,20,1],[460,340,250,20,1],[330,250,140,8],[40,230,90,8],[670,230,90,8]]},
 {id:'tower',n:'หอคอย',pl:[[300,345,200,20,1],[170,275,120,8],[510,275,120,8],[320,205,160,8],[230,135,100,8],[470,135,100,8]]},
 {id:'bridge',n:'สะพานยาว',pl:[[110,335,580,14,1],[360,235,80,8,'m']],mv:1},
 {id:'sky',n:'เกาะลอยฟ้า',pl:[[330,325,140,16,1],[150,270,100,8],[550,270,100,8],[340,200,120,8,'m'],[40,190,80,8],[680,190,80,8]]},
 {id:'arena',n:'ลานเคลื่อนที่',pl:[[250,335,300,20,1],[110,255,100,8,'m'],[590,255,100,8,'m'],[350,175,100,8]]}];
const THEMES=[
 {n:'ราตรี',s:['#150f3a','#2a1f5c','#0f172a'],m1:'#1a1340',m2:'#241a4d',moon:'254,243,199',tint:'rgba(0,0,0,0)',gr:'#4ade80',st:1},
 {n:'อาทิตย์ตก',s:['#3b0764','#be185d','#7c2d12'],m1:'#431407',m2:'#7c2d12',moon:'253,186,116',tint:'rgba(251,146,60,.18)',gr:'#a3e635',st:0},
 {n:'รุ่งอรุณ',s:['#0c4a6e','#0ea5e9','#fde68a'],m1:'#0f766e',m2:'#155e75',moon:'255,251,235',tint:'rgba(125,211,252,.12)',gr:'#4ade80',st:0},
 {n:'พายุ',s:['#0f172a','#334155','#1e293b'],m1:'#1e293b',m2:'#273449',moon:'148,163,184',tint:'rgba(100,116,139,.2)',gr:'#94a3b8',st:0},
 {n:'ภูเขาไฟ',s:['#1c0a0a','#7f1d1d','#431407'],m1:'#2a0a0a',m2:'#450a0a',moon:'252,165,165',tint:'rgba(239,68,68,.15)',gr:'#fb923c',st:0}];
const GRAV=[{n:'',g:1500,w:60},{n:'แรงโน้มถ่วงต่ำ',g:1150,w:20},{n:'แรงโน้มถ่วงสูง',g:1800,w:20}];
const pickW=a=>{let r=Math.random()*a.reduce((x,y)=>x+y.w,0);for(const o of a){r-=o.w;if(r<=0)return o}return a[0]};
let MAPSEL='rnd';
function genMap(id){const m=id&&id!=='rnd'?MAPS.find(x=>x.id===id):MAPS[Math.floor(Math.random()*MAPS.length)];const mir=Math.random()<.5;
  const pl=m.pl.map(a=>{let x=a[0],w=a[2];if(a[4]!==1){w=Math.round(w*rnd(.88,1.18));x+=rnd(-22,22)}else{w=Math.round(w*rnd(.94,1.08));x=a[0]-(w-a[2])/2}
    let y=a[1]+(a[4]===1?0:rnd(-12,12));if(mir)x=W-x-w;
    const p={x,y,w,h:a[3],solid:a[4]===1?1:0};
    if(a[4]==='m'||(a[4]!==1&&Math.random()<.22&&m.id!=='court')){p.ox=x;p.amp=rnd(45,100);p.sp=rnd(.7,1.4);p.ph=rnd(0,6)}else if(!p.solid&&Math.random()<.4){p.brk=1;p.hp=p.mhp=22}return p});
  const th=THEMES[Math.floor(Math.random()*THEMES.length)],gv=pickW(GRAV);
  return {id:m.id,pl,th,gv,label:`${m.n} · ${th.n}${gv.n?' · '+gv.n:''}`}}
function MN(x){let b=null,bd=1e9;for(const p of PL)if(p.solid){const d=Math.abs(p.x+p.w/2-x);if(d<bd){bd=d;b=p}}return b||PL[0]}
const ZONE={l:-130,r:W+130,t:-170,b:H+110};
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const POOL={ctrl:['pull','freeze','wave'],ender:['proj','arc','dash'],heal:['heal','buff','wave'],summ:['summon','trap','proj'],buff:['buff','heal','wave'],guard:['shield','counter','wave'],eng:['dash','launch','pull'],deb:['freeze','arc','trap'],trap:['trap','arc','summon'],wild:['proj','dash','shield','summon','launch','freeze']};
const ULT={ctrl:'hole',ender:'beam',heal:'blast',summ:'rain',buff:'blast',guard:'blast',eng:'multi',deb:'rain',trap:'hole',wild:'beam'};
const SKN={proj:'ลูกพลัง',arc:'ลูกระเบิด',dash:'พุ่งชน',wave:'คลื่นกระแทก',pull:'ดึงเข้า',launch:'ฟาดขึ้น',shield:'โล่สะท้อน',heal:'ฟื้นพลัง',trap:'กับดัก',summon:'เรียกผู้ช่วย',counter:'สวนกลับ',buff:'เร่งพลัง',freeze:'หน่วงเวลา'};
function skillOf(p){
  let role='wild',sec=null;try{const r=LK.of(p);role=r.main;sec=r.sec}catch(e){}
  const pool=POOL[role].concat(sec?POOL[sec].slice(0,1):[]);const h=hash(p.name);
  const kind=pool[h%pool.length];let kit=null;try{kit=brKit(p)}catch(e){}
  const ab=(kit&&kit.ab)||{},ul=(kit&&kit.ul)||{};
  return {role,kind,ult:ULT[role],cd:4+(h>>3)%30/10,pw:.85+((h>>6)%40)/100,
    sn:ab.n||ab.t||SKN[kind],si:ab.ic||'✨',un:ul.n||'ไม้ตาย',ui:ul.ic||'💥'}}
function statsOf(p){let cl='mark';try{cl=brClassOf(p)}catch(e){}
  return {front:{w:1.3,sp:.9},assn:{w:.8,sp:1.2},mark:{w:.95,sp:1},blast:{w:1.05,sp:.95},ctrl:{w:.95,sp:1},sup:{w:.9,sp:1.05},summ:{w:.9,sp:1},trap:{w:1,sp:.95}}[cl]||{w:1,sp:1}}

const rnd=(a,b)=>a+Math.random()*(b-a);
let S=null;const IC={};
let AC=null,MUTE=false;try{MUTE=localStorage.getItem('smMute')==='1'}catch(e){}
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function tone(f0,f1,d,type,v,t0){const a=ac();if(!a||MUTE||(S&&S.sim))return;try{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+(t0||0);o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);g.gain.setValueAtTime(v||.12,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.03)}catch(e){}}
function noise(d,v,fq,t0){const a=ac();if(!a||MUTE||(S&&S.sim))return;try{const n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n);const o=a.createBufferSource();o.buffer=b;const fl=a.createBiquadFilter();fl.type='lowpass';fl.frequency.value=fq||2000;const g=a.createGain();g.gain.value=v||.15;o.connect(fl);fl.connect(g);g.connect(a.destination);o.start(a.currentTime+(t0||0))}catch(e){}}
let sfxT={};const lim=(k,ms)=>{const n=performance.now();if(n-(sfxT[k]||0)<ms)return false;sfxT[k]=n;return true};
const SFX={
 hit(p){if(!lim('hit',40))return;noise(.08+p*.1,.18+p*.25,1800+p*2500);tone(190-p*80,50,.12+p*.1,'square',.1+p*.12)},
 swing(){if(lim('sw',60))noise(.06,.07,3500)},
 jump(){if(lim('j',50))tone(260,520,.12,'triangle',.09)},
 jump2(){if(lim('j2',50))tone(380,760,.14,'triangle',.08)},
 land(){if(lim('ld',80))noise(.05,.06,600)},
 skill(){tone(300,900,.22,'sawtooth',.07);noise(.12,.08,2800)},
 shield(){tone(700,1100,.18,'sine',.08);tone(1400,900,.2,'sine',.05)},
 heal(){tone(520,780,.14,'sine',.09);tone(780,1040,.18,'sine',.08,.1)},
 boom(){noise(.45,.3,700);tone(120,35,.5,'sawtooth',.16)},
 ult(){tone(180,1200,.5,'sawtooth',.09);tone(90,45,.6,'square',.1);noise(.5,.2,2200)},
 ko(){noise(.5,.28,900);tone(420,60,.6,'sawtooth',.14);tone(200,40,.7,'square',.1,.05)},
 ready(){tone(660,990,.15,'triangle',.08);tone(990,1320,.2,'triangle',.07,.12)},
 go(){tone(520,780,.1,'square',.07)}};
function spark(x,y,dx,dy,n,col){if(!S||S.sim)return;const L=Math.hypot(dx,dy)||1;for(let i=0;i<n;i++){const a=Math.atan2(dy,dx)+rnd(-.9,.9),v=rnd(120,420);S.pa.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:rnd(.25,.5),t0:.5,c:col||'#fff',s:rnd(1.5,3.5),g:300,k:'s'})}}
function dust(x,y,n,col){if(!S||S.sim)return;for(let i=0;i<n;i++)S.pa.push({x:x+rnd(-8,8),y,vx:rnd(-60,60),vy:rnd(-50,-10),t:rnd(.3,.55),t0:.55,c:col||'rgba(203,213,225,.7)',s:rnd(2,5),g:-20,k:'d'})}
function pburst(x,y,n,col,v0){if(!S||S.sim)return;for(let i=0;i<n;i++){const a=rnd(0,TAU),v=rnd(40,v0||300);S.pa.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:rnd(.4,.9),t0:.9,c:col,s:rnd(2,5),g:200,k:'s'})}}const im=s=>{if(!IC[s]){const i=new Image();i.src=s;IC[s]=i}return IC[s]};


function mk(p,i,bot,n){const sk=skillOf(p),st=statsOf(p);
  const mm=MN(W/2),cxm=mm.x+mm.w/2,sp0=Math.min(160,mm.w/2-28),sx=cxm+(n===2?[-.8,.8][i]:[-1,-.33,.33,1][i])*sp0;
  return {p,i,bot,sk,w:st.w,sp:st.sp,x:sx,y:200,vx:0,vy:0,face:i%2?-1:1,pct:0,stocks:3,jumps:2,ground:0,stun:0,inv:1.5,atk:0,atkCd:0,skCd:2,ult:0,buff:0,shield:0,counter:0,slow:0,freeze:0,alive:1,res:0,ai:{t:0,mx:0,jmp:0,at:0,sk:0},k:{l:0,r:0,j:0,a:0,s:0,u:0},kills:0}}

function start(ids,ffa,sim,mapId){
  const n=ffa?4:2,pl=ids.slice(0,n);
  const gm=genMap(mapId);PL=gm.pl;GR=gm.gv.g;
  const ENV={i:-1,s:-1,ult:0,pct:0,buff:0,kills:0,sk:{pw:1},w:1,st:{},k:{}};
  S={env:ENV,as:[],ev:{next:rnd(8,12),cur:null},wind:null,map:gm,pa:[],cam:{x:W/2,y:H/2,z:1},fz:0,f:pl.map((id,i)=>mk(RGP[id],i,i>0,n)),pj:[],tr:[],su:[],fx:[],t:0,over:null,sim:!!sim,ffa:!!ffa,shake:0};
  {const cand=PL.filter(p=>p.w>=70),n=3;for(let i=0;i<n&&cand.length;i++){const p=cand[Math.floor(Math.random()*cand.length)],barrel=Math.random()<.4;S.as.push({kind:barrel?'barrel':'crate',hp:barrel?10:12,x:p.x+rnd(16,p.w-16),y:p.y,vy:0,sup:p,ox:0,dead:0});const a=S.as[S.as.length-1];a.ox=a.x-p.x}}
  if(!sim)S.fx.push({k:'txt',x:W/2,y:110,s:gm.label,t:2.2});}
function breakAsset(a,src){if(a.dead)return;a.dead=1;pburst(a.x,a.y-12,a.kind==='barrel'?22:12,a.kind==='barrel'?'#fb923c':'#d6a066',260);
  if(a.kind==='barrel'){SFX.boom();burst(src||S.env,a.x,a.y-12,85,12,430)}
  else{SFX.hit(.5);const L=['heal','ult','buff'][Math.floor(Math.random()*3)];if(src&&src.i>=0){if(L==='heal'){src.pct=Math.max(0,src.pct-15);S.fx.push({k:'txt',x:a.x,y:a.y-30,s:'💚 −15%',t:.9})}else if(L==='ult'){src.ult=Math.min(100,src.ult+35);S.fx.push({k:'txt',x:a.x,y:a.y-30,s:'💥 +35',t:.9})}else{src.buff=4;S.fx.push({k:'txt',x:a.x,y:a.y-30,s:'⚡ เร่งพลัง',t:.9})}SFX.heal()}}}
function dmgAsset(src,x,y,r,dmg){if(!S||!S.as)return;for(const a of S.as){if(a.dead)continue;if(Math.hypot(a.x-x,a.y-12-y)<r+14){a.hp-=dmg;S.fx.push({k:'hit',x:a.x,y:a.y-12,t:.2});if(a.hp<=0)breakAsset(a,src)}}
  for(const p of PL){if(p.brk&&!(p.gone>0)&&x>p.x-r&&x<p.x+p.w+r&&Math.abs(y-p.y)<r+10){p.hp-=dmg;if(p.hp<=0){p.gone=7;pburst(p.x+p.w/2,p.y,16,'#a8855a',200);SFX.boom()}}}}
function envStep(dt){
  if(S.as)for(const a of S.as){if(a.dead)continue;if(a.sup&&a.sup.gone>0)a.sup=null;
    if(a.sup){a.x=a.sup.x+a.ox;a.y=a.sup.y}else{a.vy+=GR*.7*dt;const py=a.y;a.y+=a.vy*dt;for(const p of PL){if(p.gone>0)continue;if(a.vy>=0&&py<=p.y+2&&a.y>=p.y&&a.x>p.x&&a.x<p.x+p.w){a.y=p.y;a.vy=0;a.sup=p;a.ox=a.x-p.x}}if(a.y>H+160)a.dead=1}}
  for(const p of PL)if(p.gone>0){p.gone-=dt;if(p.gone<=0){p.gone=0;p.hp=p.mhp}}
  const E=S.ev;E.next-=dt;
  if(!E.cur&&E.next<=0){const k=['meteor','wind','supply','bolt'][Math.floor(Math.random()*4)];E.cur={k,t:0,n:0};E.next=rnd(14,22);
    const nm={meteor:'☄️ ฝนดาวตก!',wind:'🌬️ ลมแรง!',supply:'📦 เสบียงตกลงมา!',bolt:'⚡ ฟ้าผ่า! ระวังวงเตือน'}[k];S.fx.push({k:'banner',s:nm,t:1.5,c:3});SFX.ready();
    if(k==='wind')S.wind={d:Math.random()<.5?-1:1,t:5};
    if(k==='supply'){const sol=PL.filter(p=>p.solid&&!p.gone),q=sol[Math.floor(Math.random()*sol.length)]||PL[0],b=Math.random()<.35;S.as.push({kind:b?'barrel':'crate',hp:b?10:12,x:q.x+rnd(20,q.w-20),y:-30,vy:0,sup:null,ox:0,dead:0});E.cur=null}}
  const C=E.cur;if(C){C.t+=dt;
    if(C.k==='meteor'){C.n+=dt;if(C.n>.28){C.n=0;S.pj.push({x:rnd(40,W-40),y:-30,vx:rnd(-40,40),vy:380,r:13,dmg:9,kb:320,o:S.env,life:3,g:260,col:'#f97316',bomb:1,burstR:58})}if(C.t>5)E.cur=null}
    else if(C.k==='wind'){if(C.t>5)E.cur=null}
    else if(C.k==='bolt'){if(!C.tg){const l=S.f.filter(f=>f.alive&&f.res<=0);const t=l[Math.floor(Math.random()*l.length)];C.tg=t?t.x:W/2;C.n=0}C.n+=dt;
      if(C.n<1&&((C.t*8)|0)%2===0&&!S.sim)S.pa.push({x:C.tg+rnd(-14,14),y:rnd(-20,H-60),vx:0,vy:0,t:.15,t0:.15,c:'#fde047',s:3,g:0,k:'s'});
      if(C.n>=1){const fy=floorBelow(C.tg,-100)??H-100;burst(S.env,C.tg,fy-10,72,14,540);S.shake=9;S.flash=.3;SFX.boom();S.fx.push({k:'ring',x:C.tg,y:fy,r:80,t:.4});E.cur=null}}}
  if(S.wind){S.wind.t-=dt;for(const f of S.f)if(f.alive&&f.res<=0&&!f.dash)f.vx+=S.wind.d*(f.ground?150:300)*dt/f.w;if(!S.sim&&Math.random()<.5)S.pa.push({x:S.wind.d>0?-40:W+40,y:rnd(0,H),vx:S.wind.d*rnd(500,800),vy:rnd(-20,20),t:.9,t0:.9,c:'rgba(255,255,255,.55)',s:2,g:0,k:'s'});if(S.wind.t<=0)S.wind=null}}

function ground(f){let on=null;for(const p of PL){if(p.gone>0)continue;if(f.x>p.x-6&&f.x<p.x+p.w+6){const top=p.y;if(f.vy>=0&&f.y<=top+6+f.vy*.02&&f.y>=top-14-Math.abs(f.vy)*.03){if(p.solid||!f.drop)on=p}}}return on}

function hit(src,t,dmg,kb,dx,dy,st){
  if(!t.alive||t.inv>0||t.res>0)return;
  if(t.counter>0){t.counter=0;t.inv=.4;src.stun=Math.max(src.stun,.7);src.vx=-dx*420;src.vy=-260;SFX.boom();S.fz=.08;S.fx.push({k:'txt',x:t.x,y:t.y-40,s:'สวนกลับ!',t:.7});return}
  if(t.shield>0){t.shield-=dmg*.25;S.fx.push({k:'txt',x:t.x,y:t.y-40,s:'🛡️',t:.4});SFX.shield();spark(t.x,t.y-20,dx,-.2,6,'#67e8f9');return}
  const d=dmg*(src.buff>0?1.3:1);t.pct+=d;
  const v=(kb+t.pct*3.4)/t.w;const L=Math.hypot(dx,dy)||1;
  t.vx=dx/L*v;t.vy=dy/L*v;t.stun=Math.min(.9,.15+v/1600);t.ground=0;t.last=src;
  src.ult=Math.min(100,src.ult+d*.9);t.ult=Math.min(100,t.ult+d*.5);
  if(st==='freeze')t.freeze=1.2;
  S.fx.push({k:'hit',x:t.x,y:t.y-18,t:.25});S.shake=Math.max(S.shake,Math.min(8,v/160));
  const pw=Math.min(1,v/900);S.fz=Math.max(S.fz||0,Math.min(.11,.025+v/9500));spark(t.x,t.y-18,dx,dy,4+Math.round(pw*10),pw>.6?'#fde047':'#fff');SFX.hit(pw);}

function near(f){let b=null,bd=1e9;for(const o of S.f){if(o===f||!o.alive||o.res>0)continue;const d=Math.hypot(o.x-f.x,o.y-f.y);if(d<bd){bd=d;b=o}}return b}
function burst(f,x,y,r,dmg,kb,pull,st){dmgAsset(f,x,y,r,dmg*.9);for(const o of S.f){if(o===f||!o.alive)continue;const d=Math.hypot(o.x-x,o.y-y);if(d<r+16){if(pull){o.vx+=(x-o.x)*4;o.vy+=(y-o.y)*3;o.stun=.3;o.pct+=dmg*.3}else hit(f,o,dmg,kb,o.x-x||f.face,-.6,st)}}S.fx.push({k:'ring',x,y,r,t:.35});pburst(x,y,Math.min(26,6+r/6),'#fbbf24',r*2.4);if(r>=90)SFX.boom()}

function doAtk(f){if(f.atkCd>0||f.stun>0||f.freeze>0)return;const ty=f.cr?'low':(!f.ground?'high':'mid');f.atkT=ty;f.atk=ty==='low'?.22:.2;f.atkCd=ty==='low'?.4:ty==='high'?.38:.34;f.atkHit=0;SFX.swing();if(ty!=='mid')S.fx.push({k:'txt',x:f.x,y:f.y-58,s:ty==='low'?'⬇ ล่าง':'⬆ สูง',t:.5})}
function doSkill(f){if(f.skCd>0||f.stun>0||f.freeze>0)return;const k=f.sk.kind,pw=f.sk.pw,d=f.face;f.skCd=f.sk.cd;if(k==='heal')SFX.heal();else if(k==='shield'||k==='counter')SFX.shield();else SFX.skill();
  S.fx.push({k:'txt',x:f.x,y:f.y-52,s:f.sk.si+' '+f.sk.sn,t:.8});
  const pj=(o)=>S.pj.push(Object.assign({x:f.x+d*20,y:f.y-18,vx:d*420,vy:0,r:10,dmg:7*pw,kb:240,o:f,life:1.6,g:0,col:'#fde047',pierce:0},o));
  switch(k){
    case'proj':pj({dmg:8*pw,vx:d*520});break;
    case'arc':pj({vx:d*300,vy:-300,g:600,r:12,bomb:1,dmg:9*pw,col:'#fb923c'});break;
    case'dash':f.dash=.25;f.vx=d*820;f.vy=0;f.dashDmg=1;break;
    case'wave':burst(f,f.x,f.y-4,90*pw,8*pw,300);break;
    case'pull':{const o=near(f);if(o)pj({vx:d*620,r:14,pull:1,dmg:4,col:'#a78bfa',life:1});break}
    case'launch':{for(const o of S.f)if(o!==f&&o.alive&&Math.abs(o.x-(f.x+d*30))<44&&o.y<f.y+10&&o.y>f.y-90)hit(f,o,9*pw,520,0,-1);f.vy=-380;S.fx.push({k:'ring',x:f.x+d*28,y:f.y-30,r:36,t:.3});break}
    case'shield':f.shield=2.8;break;
    case'heal':f.pct=Math.max(0,f.pct-18*pw);S.fx.push({k:'txt',x:f.x,y:f.y-70,s:'💚 −'+Math.round(18*pw)+'%',t:.9});break;
    case'trap':S.tr.push({x:f.x+d*30,y:f.y,o:f,life:9,dmg:11*pw});break;
    case'summon':S.su.push({x:f.x,y:f.y-50,o:f,life:5,t:0,dmg:3.5*pw});break;
    case'counter':f.counter=.7;break;
    case'buff':f.buff=4;break;
    case'freeze':burst(f,f.x+d*60,f.y-10,80,3,60,0,'freeze');break}}
function doUlt(f){if(f.ult<100||f.stun>0||f.freeze>0)return;f.ult=0;f.inv=Math.max(f.inv,.4);const d=f.face,u=f.sk.ult;
  S.fx.push({k:'banner',s:f.sk.ui+' '+f.sk.un,t:1.1,c:f.i});S.shake=9;S.fz=.18;S.flash=.35;SFX.ult();pburst(f.x,f.y-20,26,'#fde047',380);
  if(u==='beam')S.pj.push({x:f.x,y:f.y-20,vx:d*900,vy:0,r:26,dmg:22,kb:620,o:f,life:1.1,g:0,col:'#f0abfc',pierce:1,hits:new Set()});
  else if(u==='blast'){burst(f,f.x,f.y-10,150,20,600)}
  else if(u==='multi'){const o=near(f);if(o){f.ultSt={t:0,n:0,o}}else burst(f,f.x,f.y,110,18,500)}
  else if(u==='rain'){f.rain={n:10,t:0}}
  else if(u==='hole'){const o=near(f);const hx=o?o.x:f.x+d*140,hy=o?o.y-10:f.y;S.tr.push({hole:1,x:hx,y:hy,o:f,life:1.5,t:0})}}

function sim(f,dt){
  if(!f.alive)return;
  if(f.res>0){f.res-=dt;if(f.res<=0){f.alive=1;f.inv=2}return}
  for(const k of['inv','atkCd','skCd','buff','shield','counter','freeze'])if(f[k]>0)f[k]-=dt;
  f.atk=Math.max(0,f.atk-dt);f.stun=Math.max(0,f.stun-dt);
  const K=f.k;f.cr=!!(K.dn&&f.ground&&f.stun<=0&&!f.dash&&f.freeze<=0);f.crT=K.dn?(f.crT||0)+dt:0;
  const sp=210*f.sp*(f.buff>0?1.3:1)*(f.freeze>0?.4:1)*(f.cr?.3:1);
  if(f.dash>0){f.dash-=dt;for(const o of S.f)if(o!==f&&o.alive&&f.dashDmg&&Math.hypot(o.x-f.x,o.y-f.y)<34){hit(f,o,10*f.sk.pw,420,f.face,-.5);f.dashDmg=0}}
  else if(f.stun<=0){const mv=(K.r-K.l);if(f.freeze<=0||mv){f.vx+=((mv*sp)-f.vx)*Math.min(1,(f.ground?14:5)*dt)}if(mv)f.face=mv>0?1:-1;
    if(K.j){K.j=0;f.jb=.13}
    if(f.jb>0){f.jb-=dt;if(f.ground||f.coy>0){f.vy=-530;f.ground=0;f.coy=0;f.jb=0;f.jumps=1;SFX.jump();dust(f.x,f.y,4)}else if(f.jumps>0&&(f.air||0)>.06){f.jumps--;f.vy=-500;f.jb=0;S.fx.push({k:'ring',x:f.x,y:f.y,r:20,t:.22});SFX.jump2();dust(f.x,f.y,5,'rgba(147,197,253,.8)')}}
    if(K.dn&&!f.ground&&f.vy>-100)f.vy=Math.max(f.vy,640);
    if(K.a){K.a=0;doAtk(f)}if(K.s){K.s=0;doSkill(f)}if(K.u){K.u=0;doUlt(f)}}
  else{K.j=K.a=K.s=K.u=0}
  if(f.atk>0&&!f.atkHit&&f.atk<.14){f.atkHit=1;const ty=f.atkT||'mid',b=f.buff>0?2:0,pw=f.sk.pw,d=f.face;
    if(ty==='mid'){dmgAsset(f,f.x+d*26,f.y-20,30,5);for(const o of S.f)if(o!==f&&o.alive&&Math.abs(o.x-(f.x+d*26))<34&&Math.abs(o.y-f.y)<40)hit(f,o,(5+b)*pw,230,d,-.35)}
    else if(ty==='high'){dmgAsset(f,f.x+d*24,f.y-42,34,5);for(const o of S.f)if(o!==f&&o.alive&&!o.cr&&Math.abs(o.x-(f.x+d*22))<40&&o.y>f.y-85&&o.y<f.y+64)hit(f,o,(6+b)*pw,300,d*.45,-1)}
    else{dmgAsset(f,f.x+d*30,f.y-8,26,4);for(const o of S.f)if(o!==f&&o.alive&&o.ground&&Math.abs(o.x-(f.x+d*30))<46&&Math.abs(o.y-f.y)<14){hit(f,o,(4.5+b)*pw,150,d,-.12);o.stun=Math.max(o.stun,.55)}}}
  f.vy+=GR*dt;if(f.vy>900)f.vy=900;f.drop=K.dn===2||(K.dn&&f.crT>.28);
  if(f.on&&f.ground&&f.on.dx)f.x+=f.on.dx;const py=f.y,wasG=f.ground;f.x+=f.vx*dt;f.y+=f.vy*dt;f.ground=0;
  for(const p of PL){if(p.gone>0)continue;if(f.vy>=0&&py<=p.y+2&&f.y>=p.y&&f.x>p.x-6&&f.x<p.x+p.w+6&&(p.solid||!f.drop)){f.on=p;f.y=p.y;if(!wasG&&f.vy>260){dust(f.x,f.y,5);SFX.land()}f.vy=0;f.ground=1;f.jumps=1}}
  if(f.ground){f.coy=.09;f.air=0}else{f.coy=Math.max(0,(f.coy||0)-dt);f.air=(f.air||0)+dt}
  if(f.stun>0&&Math.hypot(f.vx,f.vy)>520&&((S.t*40)|0)%2===0)S.pa.push({x:f.x,y:f.y-20,vx:0,vy:0,t:.25,t0:.25,c:['#38bdf8','#f87171','#4ade80','#facc15'][f.i],s:15,g:0,k:'a',im:f.p.img});
  if(f.stun>0&&f.ground)f.vx*=.9;
  if(f.ultSt){const U=f.ultSt;U.t+=dt;if(U.t>.18){U.t=0;U.n++;const o=U.o;if(o&&o.alive){f.x=o.x-f.face*28;f.y=o.y;f.face=o.x>f.x?1:-1;hit(f,o,U.n>=4?9:5,U.n>=4?640:120,f.face,U.n>=4?-.7:-.15);f.vy=0}if(U.n>=4)f.ultSt=null}f.inv=Math.max(f.inv,.2)}
  if(f.rain){const R=f.rain;R.t+=dt;if(R.t>.12){R.t=0;R.n--;S.pj.push({x:f.x+f.face*rnd(30,220),y:-20,vx:rnd(-20,20),vy:420,r:14,dmg:8,kb:300,o:f,life:2,g:300,col:'#f97316',bomb:1,burstR:50});if(R.n<=0)f.rain=null}}
  if(f.x<ZONE.l||f.x>ZONE.r||f.y>ZONE.b||f.y<ZONE.t){die(f)}
}
function die(f){f.stocks--;S.fx.push({k:'ko',x:Math.max(30,Math.min(W-30,f.x)),y:Math.max(30,Math.min(H-30,f.y)),t:.7});S.shake=10;S.fz=.14;S.flash=.25;SFX.ko();pburst(Math.max(10,Math.min(W-10,f.x)),Math.max(10,Math.min(H-10,f.y)),30,['#38bdf8','#f87171','#4ade80','#facc15'][f.i],420);
  if(f.last&&f.last!==f)f.last.kills++;
  f.pct=0;f.vx=f.vy=0;f.stun=0;f.ultSt=null;f.rain=null;f.dash=0;f.buff=f.shield=f.counter=f.freeze=0;
  if(f.stocks<=0){f.alive=0;f.res=0}else{{const sol=PL.filter(p=>p.solid),q=sol[Math.floor(Math.random()*sol.length)]||PL[0];f.x=q.x+q.w/2+rnd(-q.w*.25,q.w*.25)}f.y=-40;f.res=0;f.inv=2.5;f.jumps=1}
  const left=S.f.filter(o=>o.stocks>0);if(left.length<=1&&!S.over)S.over={w:left[0]||null,t:0}}

function bot(f,dt){
  const A=f.ai,K=f.k;A.t-=dt;if(A.t>0)return;A.t=.09+Math.random()*.06;K.l=K.r=0;K.dn=0;
  if(!f.alive||f.res>0)return;const o=near(f);if(!o)return;
  const m=MN(f.x),onStage=f.x>m.x-10&&f.x<m.x+m.w+10;
  if(!onStage||f.y>m.y+30){const cx=m.x+m.w/2;if(f.x<cx)K.r=1;else K.l=1;if((f.vy>0||f.y>m.y)&&Math.random()<.5)K.j=1;if(f.sk.kind==='dash'&&f.y>m.y+60&&Math.random()<.2)K.s=1;return}
  const dx=o.x-f.x,dy=o.y-f.y,ad=Math.abs(dx);
  const edge=(f.x<m.x+30&&dx<0)||(f.x>m.x+m.w-30&&dx>0);
  if(ad>34&&!(edge&&f.pct>60)){if(dx>0)K.r=1;else K.l=1}else if(ad<20){if(dx>0)K.l=1;else K.r=1}
  if(f.face!==Math.sign(dx)&&ad>10&&!K.l&&!K.r){f.face=Math.sign(dx)}
  if(ad<46&&Math.abs(dy)<40&&Math.random()<.7)K.a=1;
  if(ad<260&&Math.abs(dy)<70&&Math.random()<.18)K.s=1;
  if(f.sk.kind==='heal'||f.sk.kind==='buff'||f.sk.kind==='shield'||f.sk.kind==='counter'){K.s=(f.pct>40||ad<80)&&Math.random()<.25?1:0}
  if(f.ult>=100&&ad<300&&Math.random()<.5)K.u=1;
  if(dy<-50&&Math.random()<.35)K.j=1;if(dy>40&&f.ground&&f.y<m.y-10)K.dn=2;
  if(ad<54&&Math.abs(dy)<30&&f.ground){if(o.cr&&Math.random()<.6){K.dn=1;K.a=1}else if(!o.cr&&o.ground&&Math.random()<.12){K.dn=1;K.a=1}}
  else if(ad<60&&dy<-30&&o.y>f.y-85&&Math.random()<.25){K.j=1;K.a=1}
  for(const p of S.pj)if(p.o!==f&&!p.bomb&&Math.abs(p.x-f.x)<150&&Math.sign(f.x-p.x)===Math.sign(p.vx)&&Math.abs(p.y-(f.y-18))<26&&Math.random()<.55)K.dn=1;
  if(o.res>0)K.l=K.r=0}

function proj(dt){
  S.pj=S.pj.filter(p=>{p.life-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(!p.pull&&p.life>0)for(const a of S.as){if(!a.dead&&Math.hypot(a.x-p.x,a.y-12-p.y)<p.r+14){dmgAsset(p.o,a.x,a.y-12,2,p.dmg*.8);if(!p.pierce)p.life=0;break}}
    
    for(const o of S.f){if(o===p.o||!o.alive||o.res>0)continue;if(p.hits&&p.hits.has(o))continue;if(o.cr&&p.y<o.y-12&&!p.bomb)continue;if(Math.hypot(o.x-p.x,o.y-p.y)<p.r+16){
      if(o.shield>0&&!p.pierce){p.o=o;p.vx*=-1;p.life=1;S.fx.push({k:'txt',x:o.x,y:o.y-40,s:'สะท้อน!',t:.4});continue}
      if(p.pull){o.vx=-Math.sign(p.vx)*480;o.vy=-60;o.stun=.4;o.pct+=p.dmg;p.life=0}
      else{hit(p.o,o,p.dmg,p.kb,Math.sign(p.vx)||1,-.4);if(p.bomb)burst(p.o,p.x,p.y,p.burstR||55,p.dmg*.6,260);if(p.hits)p.hits.add(o);else p.life=0}}}
    if(p.bomb&&p.life>0){for(const pl of PL){if(pl.gone>0)continue;if(p.vy>0&&p.x>pl.x&&p.x<pl.x+pl.w&&p.y>pl.y-4&&p.y<pl.y+14){burst(p.o,p.x,pl.y,p.burstR||55,p.dmg,260);p.life=0}}}
    return p.life>0&&p.x>-200&&p.x<W+200&&p.y<H+200});
  S.tr=S.tr.filter(t=>{t.life-=dt;if(t.hole){t.t+=dt;for(const o of S.f)if(o!==t.o&&o.alive){const d=Math.hypot(o.x-t.x,o.y-t.y);if(d<170){o.vx+=(t.x-o.x)*6*dt;o.vy+=(t.y-o.y)*6*dt}}if(t.life<=0)burst(t.o,t.x,t.y,100,18,560);return t.life>0}
    for(const o of S.f)if(o!==t.o&&o.alive&&o.res<=0&&Math.hypot(o.x-t.x,o.y-t.y)<24){hit(t.o,o,t.dmg,320,o.x-t.x||1,-1);S.fx.push({k:'ring',x:t.x,y:t.y,r:40,t:.3});return false}return t.life>0});
  S.su=S.su.filter(s=>{s.life-=dt;s.t+=dt;s.x+=(s.o.x-s.o.face*30-s.x)*dt*3;s.y+=(s.o.y-60-s.y)*dt*3;if(s.t>.7){s.t=0;const o=near(s.o);if(o)S.pj.push({x:s.x,y:s.y,vx:Math.sign(o.x-s.x)*480,vy:(o.y-s.y)*1.2,r:7,dmg:s.dmg,kb:150,o:s.o,life:1.1,g:0,col:'#93c5fd'})}return s.life>0})}

function partStep(dt){if(!S.pa)return;S.pa=S.pa.filter(p=>{p.t-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;return p.t>0});if(S.pa.length>400)S.pa.splice(0,S.pa.length-400)}
function camStep(dt){const L=S.f.filter(f=>f.alive&&f.res<=0&&f.x>-60&&f.x<W+60);if(!L.length)return;let a=1e9,b=-1e9,c=1e9,d=-1e9;L.forEach(f=>{a=Math.min(a,f.x);b=Math.max(b,f.x);c=Math.min(c,f.y-40);d=Math.max(d,f.y)});
  const vw=S.vw||W,vh=S.vh||H,por=S.por,tz=Math.max(por?.7:1,Math.min(1.35,Math.min(vw/(b-a+(por?200:330)),vh/(d-c+230)))),tx=Math.max(W/2-(por?230:110),Math.min(W/2+(por?230:110),(a+b)/2)),ty=Math.max(H/2-70,Math.min(H/2+50,(c+d)/2)),k=Math.min(1,dt*4);
  S.cam.x+=(tx-S.cam.x)*k;S.cam.y+=(ty-S.cam.y)*k;S.cam.z+=(tz-S.cam.z)*k}
function step(dt){if(!S||S.over&&S.over.t>2)return;
  if(S.flash>0)S.flash-=dt;partStep(dt);
  if(S.fz>0){S.fz-=dt;return}
  S.t+=dt;if(!S.sim)camStep(dt);
  envStep(dt);
  for(const p of PL)if(p.amp){const nx=p.ox+Math.sin(S.t*p.sp+p.ph)*p.amp;p.dx=nx-p.x;p.x=nx}
  for(const f of S.f){if(f.bot&&!S.over)bot(f,dt);sim(f,dt)}
  proj(dt);S.fx=S.fx.filter(e=>(e.t-=dt)>0);S.shake=Math.max(0,S.shake-dt*30);
  if(S.over)S.over.t+=dt;if(S.t>240&&!S.over){const b=S.f.slice().sort((a,c)=>(c.stocks-a.stocks)||(a.pct-c.pct))[0];S.over={w:b,t:0}}}

/* ---------- UI ---------- */
let root,cv,cx,raf=0,last=0,OBS=false;try{OBS=localStorage.getItem('smObs')==='1'}catch(e){}
const CSS=`#smRoot{position:fixed;inset:0;z-index:9990;background:#0b1020;color:#fff;font-family:system-ui,"Noto Sans Thai",sans-serif;display:flex;flex-direction:column;touch-action:none;user-select:none;-webkit-user-select:none}
#smRoot canvas{flex:1;min-height:0;width:100%;display:block}
#smRoot{--u:clamp(50px,13vmin,78px)}
#smRoot canvas{position:absolute;inset:0;width:100%;height:100%}
#smRoot .sm-ctl{position:absolute;inset:0;pointer-events:none;z-index:3}
#smRoot .sm-ctl>*{pointer-events:auto}
#smRoot .sm-jz{position:absolute;left:0;bottom:0;width:48%;height:66%;touch-action:none}
#smRoot .sm-jb{position:absolute;width:calc(var(--u)*2.15);height:calc(var(--u)*2.15);border-radius:50%;border:2px solid rgba(148,163,184,.65);background:radial-gradient(circle,rgba(15,23,42,.25),rgba(15,23,42,.55));transform:translate(-50%,-50%);transition:opacity .15s;opacity:.6;color:rgba(226,232,240,.6);font-size:calc(var(--u)*.28)}
#smRoot .sm-jb.on{opacity:1}
#smRoot .sm-jb b{position:absolute;font-weight:400}
#smRoot .sm-jb .u{top:4%;left:50%;transform:translateX(-50%)}#smRoot .sm-jb .d{bottom:4%;left:50%;transform:translateX(-50%)}#smRoot .sm-jb .l{left:7%;top:50%;transform:translateY(-50%)}#smRoot .sm-jb .r{right:7%;top:50%;transform:translateY(-50%)}
#smRoot .sm-jk{position:absolute;left:50%;top:50%;width:calc(var(--u)*.95);height:calc(var(--u)*.95);margin:calc(var(--u)*-.475) 0 0 calc(var(--u)*-.475);border-radius:50%;background:rgba(248,250,252,.82);border:2px solid #fde047;box-shadow:0 2px 10px rgba(0,0,0,.5)}
#smRoot .sm-b{position:absolute;border-radius:50%;border:2px solid rgba(148,163,184,.75);background:rgba(15,23,42,.55);color:#fff;font-size:calc(var(--u)*.4);touch-action:none;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.05}
#smRoot .sm-b small{font-size:calc(var(--u)*.17);opacity:.9;margin-top:1px}
#smRoot .sm-b.on,#smRoot .sm-b:active{background:rgba(253,224,71,.28);border-color:#fde047}
#smRoot .sm-b.rd{border-color:#fde047;box-shadow:0 0 14px #fde047}
#smRoot .sm-b[data-smt=a]{width:calc(var(--u)*1.12);height:calc(var(--u)*1.12);right:calc(10px + env(safe-area-inset-right));bottom:calc(12px + env(safe-area-inset-bottom))}
#smRoot .sm-b[data-smt=j]{width:var(--u);height:var(--u);right:calc(var(--u)*1.3 + 10px + env(safe-area-inset-right));bottom:calc(10px + env(safe-area-inset-bottom))}
#smRoot .sm-b[data-smt=s]{width:var(--u);height:var(--u);right:calc(10px + env(safe-area-inset-right));bottom:calc(var(--u)*1.3 + 14px + env(safe-area-inset-bottom))}
#smRoot .sm-b[data-smt=u]{width:calc(var(--u)*.92);height:calc(var(--u)*.92);right:calc(var(--u)*1.25 + 10px + env(safe-area-inset-right));bottom:calc(var(--u)*1.3 + 18px + env(safe-area-inset-bottom))}
#smRoot>.sm-x{right:8px}
#smRoot .sm-x{position:absolute;z-index:6;top:calc(6px + env(safe-area-inset-top));width:40px;height:40px;border-radius:10px;border:1px solid #64748b;background:rgba(15,23,42,.75);color:#fff;font-size:15px;padding:0}
#smRoot .sm-tp{position:absolute;z-index:6;top:calc(6px + env(safe-area-inset-top));right:calc(6px + env(safe-area-inset-right));display:flex;gap:6px}
#smRoot .sm-tp .sm-x{position:static;width:44px;height:40px}
#smRoot .sm-tp .sm-ob{width:auto;padding:0 10px;font-size:12px}
#smRoot .sm-rot{position:absolute;z-index:7;left:50%;top:40%;transform:translateX(-50%);background:rgba(15,23,42,.88);border:1px solid #fde047;border-radius:12px;padding:10px 14px;font-size:13px;text-align:center;max-width:80%}
@media (orientation:portrait){#smRoot{--u:clamp(50px,15vw,76px)}#smRoot .sm-tp{top:calc(64px + env(safe-area-inset-top))}}
#smRoot .sm-pk .x0{}
#smRoot .sm-pk{padding:calc(14px + env(safe-area-inset-top)) 12px 12px;overflow:auto;flex:1}
#smRoot h2{margin:0 0 4px;font-size:20px}
#smRoot .sm-md{display:flex;gap:8px;margin:8px 0}
#smRoot .sm-md button,#smRoot .sm-go{min-height:44px;padding:0 14px;border-radius:12px;border:1.5px solid #64748b;background:#1e293b;color:#fff;font-size:14px}
#smRoot .sm-md button.on,#smRoot .sm-go{border-color:#fde047;background:#713f12}
#smRoot .sm-gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:6px;margin:8px 0 80px}
#smRoot .sm-t{position:relative;border-radius:10px;overflow:hidden;border:2px solid #334155;background:#111827;padding:0;color:#fff;text-align:center;font-size:10px}
#smRoot .sm-t img{width:100%;aspect-ratio:1;object-fit:cover;display:block}
#smRoot .sm-t.on{border-color:#fde047}
#smRoot .sm-bar{position:fixed;left:0;right:0;bottom:0;padding:8px 12px calc(10px + env(safe-area-inset-bottom));background:linear-gradient(transparent,#0b1020 40%);display:flex;gap:8px;align-items:center}
#smRoot .sm-bar .sm-go{flex:1}`;
function pickUI(){
  let sel=null,ffa=false;
  const list=RGP.map((p,i)=>({p,i})).filter(x=>!x.p.pcm&&!x.p.codeOnly);
  root.innerHTML=`<button class="sm-x" data-smx>✕</button><div class="sm-pk"><h2>🥊 Smash 49</h2><div style="font-size:12px;opacity:.8">ยิ่งโดนตียิ่งกระเด็นไกล · ตกขอบเสียสต็อก 1 จาก 3 · ทุกตัวมีสกิลและไม้ตายเฉพาะตัว</div>
  <div class="sm-md"><button data-smm="0" class="on">1v1</button><button data-smm="1">FFA 4 คน</button><button data-smob2 class="${OBS?'on':''}">👁️ Observe</button></div><div style="font-size:11px;opacity:.7">Observe = โหมดออโต้ ให้บอทเล่นแทนคุณ ดูการต่อสู้อย่างเดียว (กดสลับได้ระหว่างเล่น)</div>
  <div class="sm-md" id="smMaps" style="flex-wrap:wrap"><button data-smmap="rnd" class="on">🎲 สุ่มแมพ</button>${MAPS.map(m=>`<button data-smmap="${m.id}">${m.n}</button>`).join('')}</div><div style="font-size:11px;opacity:.7">ทุกแมตช์สุ่มรูปแบบใหม่: ตำแหน่งแท่น · แท่นเคลื่อนที่ · ธีมฟ้า · แรงโน้มถ่วง</div><div id="smInfo" style="font-size:13px;min-height:38px">เลือกตัวละครของคุณ</div><div class="sm-gr">${list.map(x=>`<button class="sm-t" data-smi="${x.i}"><img loading="lazy" src="${x.p.img}" alt=""><span>${x.p.name.split(' ')[0]}</span></button>`).join('')}</div></div>
  <div class="sm-bar"><button class="sm-go" data-smgo disabled style="opacity:.5">เริ่มต่อสู้</button></div>`;
  root.querySelector('[data-smx]').onclick=close;
  const o2=root.querySelector('[data-smob2]');o2.onclick=()=>{OBS=!OBS;try{localStorage.setItem('smObs',OBS?'1':'0')}catch(e){}o2.classList.toggle('on',OBS)};
  root.querySelectorAll('[data-smmap]').forEach(b=>b.onclick=()=>{MAPSEL=b.dataset.smmap;root.querySelectorAll('[data-smmap]').forEach(x=>x.classList.toggle('on',x===b))});
  root.querySelectorAll('[data-smm]').forEach(b=>b.onclick=()=>{ffa=b.dataset.smm==='1';root.querySelectorAll('[data-smm]').forEach(x=>x.classList.toggle('on',x===b))});
  root.querySelectorAll('[data-smi]').forEach(b=>b.onclick=()=>{sel=+b.dataset.smi;root.querySelectorAll('[data-smi]').forEach(x=>x.classList.toggle('on',x===b));const sk=skillOf(RGP[sel]);
    root.querySelector('#smInfo').innerHTML=`<b>${RGP[sel].name}</b> · ${(()=>{try{return LK.ROLES[sk.role].n}catch(e){return sk.role}})()}<br>${sk.si} ${sk.sn} (${SKN[sk.kind]}) · ${sk.ui} ${sk.un}`;const g=root.querySelector('[data-smgo]');g.disabled=false;g.style.opacity=1});
  root.querySelector('[data-smgo]').onclick=()=>{if(sel==null)return;const pool=list.map(x=>x.i).filter(i=>i!==sel).sort(()=>Math.random()-.5);run([sel,...pool],ffa)}}
const KEYS={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'j',w:'j',' ':'j',ArrowDown:'dn',s:'dn',j:'a',k:'s',l:'u'};
function kd(e){if(!S||S.sim||!root)return;const k=KEYS[e.key];if(!k)return;const f=S.f[0];if(f.bot)return;f.k[k]=1;e.preventDefault()}
function ku(e){if(!S||!root)return;const k=KEYS[e.key];if(k==='l'||k==='r'||k==='dn')S.f[0].k[k]=0}
function run(ids,ffa){start(ids,ffa,false,MAPSEL);S.f[0].bot=OBS;root.innerHTML=`<canvas></canvas><div class="sm-tp"><button class="sm-x sm-ob" data-smob>👁️ Observe</button><button class="sm-x" data-smmu>🔊</button><button class="sm-x" data-smx>✕</button></div><div class="sm-ctl"><div class="sm-jz" data-smjz><div class="sm-jb" data-smjb><b class="u">▲</b><b class="d">▼</b><b class="l">◀</b><b class="r">▶</b><div class="sm-jk"></div></div></div><button class="sm-b" data-smt="j">⤒<small>กระโดด</small></button><button class="sm-b" data-smt="a">👊<small>โจมตี</small></button><button class="sm-b" data-smt="s" id="smS">✨<small>สกิล</small></button><button class="sm-b" data-smt="u" id="smU">💥<small>ไม้ตาย</small></button></div>`;
  cv=root.querySelector('canvas');cx=cv.getContext('2d');fit();TX=null;
  const ob=root.querySelector('[data-smob]'),mu=root.querySelector('[data-smmu]'),ctl=root.querySelector('.sm-ctl');
  const setOb=v=>{OBS=v;try{localStorage.setItem('smObs',v?'1':'0')}catch(e){}S.f[0].bot=!!v;ob.style.borderColor=v?'#fde047':'#64748b';ob.style.color=v?'#fde047':'#fff';ctl.style.opacity=v?.35:1;ctl.style.pointerEvents=v?'none':'auto';if(v)S.f[0].k={l:0,r:0,j:0,a:0,s:0,u:0}};
  ob.onclick=()=>setOb(!OBS);setOb(OBS);
  const sm=()=>{mu.textContent=MUTE?'🔇':'🔊'};sm();mu.onclick=()=>{MUTE=!MUTE;try{localStorage.setItem('smMute',MUTE?'1':'0')}catch(e){}sm();ac()};ac();SFX.go();
  root.querySelector('[data-smx]').onclick=close;
  root.querySelectorAll('[data-smh]').forEach(b=>{const k=b.dataset.smh,on=e=>{e.preventDefault();S.f[0].k[k]=1},off=e=>{e.preventDefault();S.f[0].k[k]=0};b.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(t=>b.addEventListener(t,off))});
  root.querySelectorAll('[data-smt]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();S.f[0].k[b.dataset.smt]=1}));
  {const zn=root.querySelector('[data-smjz]'),jb=root.querySelector('[data-smjb]'),jk=jb.querySelector('.sm-jk');let pid=null,ox=0,oy=0,latch=0;
    const idle=()=>{const r=zn.getBoundingClientRect(),w=jb.offsetWidth||120;jb.style.left=(16+w/2)+'px';jb.style.top=(r.height-18-w/2)+'px';jk.style.transform='';jb.classList.remove('on')};
    const clr=()=>{const K=S&&S.f[0].k;if(K){K.l=K.r=K.dn=0}latch=0;idle()};
    const upd=e=>{const w=jb.offsetWidth||120,R=w*.42;let vx=(e.clientX-ox)/R,vy=(e.clientY-oy)/R;const m=Math.hypot(vx,vy);if(m>1){vx/=m;vy/=m}
      jk.style.transform=`translate(${vx*R}px,${vy*R}px)`;const K=S.f[0].k;K.l=vx<-.3?1:0;K.r=vx>.3?1:0;K.dn=vy>.55&&Math.abs(vx)<.8?1:0;
      if(vy<-.6&&Math.abs(vx)<.9){if(!latch){latch=1;K.j=1}}else if(vy>-.3)latch=0};
    zn.addEventListener('pointerdown',e=>{if(pid!==null)return;e.preventDefault();pid=e.pointerId;try{zn.setPointerCapture(pid)}catch(x){}const r=zn.getBoundingClientRect();jb.classList.add('on');ox=e.clientX;oy=e.clientY;jb.style.left=(e.clientX-r.left)+'px';jb.style.top=(e.clientY-r.top)+'px';jk.style.transform=''});
    zn.addEventListener('pointermove',e=>{if(e.pointerId===pid)upd(e)});
    ['pointerup','pointercancel','lostpointercapture'].forEach(t=>zn.addEventListener(t,e=>{if(e.pointerId!==pid)return;pid=null;clr()}));
    idle();addEventListener('resize',idle)}
  root.querySelectorAll('.sm-b').forEach(b=>{const k=b.dataset.smt||b.dataset.smh;b.addEventListener('pointerdown',()=>{try{navigator.vibrate&&navigator.vibrate(k==='dn'?0:8)}catch(e){}})});
  if(cv.clientHeight>cv.clientWidth&&!(S.rotHint)){S.rotHint=1;const h=document.createElement('div');h.className='sm-rot';h.textContent='📱 หมุนจอเป็นแนวนอนจะเล่นง่ายกว่า (แตะเพื่อปิด)';h.onclick=()=>h.remove();root.appendChild(h);setTimeout(()=>h.remove(),5000)}
  const s0=S.f[0].sk;root.querySelector('#smS').firstChild.nodeValue=s0.si;root.querySelector('#smU').firstChild.nodeValue=s0.ui;
  last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}
function fit(){if(!root)return;const v=window.visualViewport;if(v&&(Math.abs(v.width-innerWidth)>2||Math.abs(v.height-innerHeight)>2)){root.style.inset='auto';root.style.left=v.offsetLeft+'px';root.style.top=v.offsetTop+'px';root.style.width=v.width+'px';root.style.height=v.height+'px'}else{root.style.inset='0';root.style.left=root.style.top=root.style.width=root.style.height=''}rs()}
function rs(){if(!cv)return;const d=Math.min(2,devicePixelRatio||1),r=cv.getBoundingClientRect();cv.width=r.width*d;cv.height=r.height*d}
function loop(t){if(!S||!root)return;const dt=Math.min(.05,(t-last)/1000);last=t;let a=dt;while(a>0){const s=Math.min(a,1/90);step(s);a-=s}draw();
  const f=S.f[0];const su=root.querySelector('#smU');su&&su.classList.toggle('rd',f.ult>=100);const ss=root.querySelector('#smS');if(ss)ss.style.opacity=f.skCd>0?.5:1;
  if(S.over&&S.over.t>1.6&&!S.shown){S.shown=1;result()}
  raf=requestAnimationFrame(loop)}
function result(){const w=S.over.w,me=S.f[0];const el=document.createElement('div');el.style.cssText='position:absolute;inset:0;background:rgba(0,0,0,.7);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;z-index:5';
  el.innerHTML=`<div style="font-size:26px;font-weight:900">${w===me?'🏆 ชนะ!':w?'แพ้ · '+w.p.name.split(' ')[0]+' ชนะ':'เสมอ'}</div><div style="font-size:13px;opacity:.85">KO ที่ทำได้: ${me.kills}</div><div style="display:flex;gap:8px"><button class="sm-go" data-smre style="padding:0 18px">🔁 เล่นอีกรอบ</button><button class="sm-go" data-smpk style="padding:0 18px">🎲 เลือกใหม่</button></div>`;
  root.appendChild(el);el.querySelector('[data-smre]').onclick=()=>{const ids=[RGP.indexOf(me.p),...RGP.map((p,i)=>i).filter(i=>RGP[i]!==me.p&&!RGP[i].pcm&&!RGP[i].codeOnly).sort(()=>Math.random()-.5)];run(ids,S.ffa)};
  el.querySelector('[data-smpk]').onclick=()=>{S=null;cancelAnimationFrame(raf);pickUI()}}
let TX=null;
function mkTex(){const mk=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c};
  const br=mk(64,40,(g,w,h)=>{g.fillStyle='#3b4358';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=20)for(let x=-(y/20%2)*16;x<w;x+=32){g.fillStyle=`hsl(222,16%,${30+((x*7+y*3)%9)}%)`;g.fillRect(x+1,y+1,30,18);g.fillStyle='rgba(255,255,255,.07)';g.fillRect(x+1,y+1,30,2);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+1,y+17,30,2)}});
  const wd=mk(48,8,(g,w,h)=>{g.fillStyle='#7c5a3a';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=12){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x,0,1,h)}g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,0,w,2)});
  const m1=[],m2=[];for(let i=0;i<9;i++){m1.push(60+((i*97)%140));m2.push(40+((i*53)%90))}
  const stars=[];for(let i=0;i<70;i++)stars.push([(i*379)%1000,(i*191)%380,.5+((i*7)%10)/10]);
  TX={br:cx.createPattern(br,'repeat'),wd:cx.createPattern(wd,'repeat'),m1,m2,stars}}
function floorBelow(x,y){let b=null;for(const p of PL)if(!(p.gone>0)&&x>p.x-4&&x<p.x+p.w+4&&p.y>=y-4&&(!b||p.y<b))b=p.y;return b}
function draw(){if(!TX)mkTex();const c=cx,cw=cv.width,ch=cv.height,por=ch>cw*1.05,sc=por?cw/(W*.62):Math.min(cw/W,ch/H*1.04),C=S.cam,z=C.z;S.por=por;S.vw=cw/sc;S.vh=ch/sc;
  c.setTransform(1,0,0,1,0,0);c.fillStyle='#0b1020';c.fillRect(0,0,cw,ch);
  const sx=S.shake?rnd(-S.shake,S.shake):0,sy=S.shake?rnd(-S.shake,S.shake):0;
  c.save();c.translate(cw/2+sx*sc,ch*(por?.4:.47)+sy*sc);c.scale(sc*z,sc*z);c.translate(-C.x,-C.y);
  /* sky + parallax */
  const g=c.createLinearGradient(0,-180,0,H+120);const TH=S.map.th;g.addColorStop(0,TH.s[0]);g.addColorStop(.55,TH.s[1]);g.addColorStop(1,TH.s[2]);c.fillStyle=g;c.fillRect(-260,-200,W+520,H+400);
  const px=(C.x-W/2);const BG=im('img/sm/'+S.map.id+'.jpg'),hasBG=BG.complete&&BG.naturalWidth>0;if(hasBG){const vwz=(S.vw||W)/z,vhz=(S.vh||H)/z,rw=vwz+300,rh=vhz+200,k=Math.max(rw/BG.naturalWidth,rh/BG.naturalHeight),dw=BG.naturalWidth*k,dh=BG.naturalHeight*k,cxm=C.x-px*.08,cym=C.y;c.drawImage(BG,cxm-dw/2,cym-dh/2,dw,dh);const sh=c.createLinearGradient(0,cym+vhz*.1,0,cym+vhz/2+100);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.3)');c.fillStyle=sh;c.fillRect(C.x-vwz/2-100,cym+vhz*.1,vwz+200,vhz)}
  if(!hasBG){c.fillStyle='#fff';if(TH.st)for(const t of TX.stars){c.globalAlpha=.35+.45*Math.abs(Math.sin(S.t*1.5+t[0]));c.fillRect(-200+(t[0]*1.1)-px*.03,-160+t[1],t[2]*1.6,t[2]*1.6)}c.globalAlpha=1;
  const mg=c.createRadialGradient(W*.78-px*.04,40,6,W*.78-px*.04,40,90);mg.addColorStop(0,`rgba(${TH.moon},.95)`);mg.addColorStop(.18,`rgba(${TH.moon},.9)`);mg.addColorStop(1,`rgba(${TH.moon},0)`);c.fillStyle=mg;c.fillRect(W*.78-px*.04-100,-60,200,200);
  const ridge=(arr,col,par,base)=>{c.fillStyle=col;c.beginPath();c.moveTo(-300,H+150);arr.forEach((h,i)=>c.lineTo(-300+i*(W+600)/(arr.length-1)-px*par,base-h));c.lineTo(W+300,H+150);c.closePath();c.fill()};
  ridge(TX.m2,TH.m2,.08,H-30);ridge(TX.m1,TH.m1,.16,H+20)}
  /* blast zone hint */
  c.strokeStyle='rgba(248,113,113,.18)';c.lineWidth=2;c.setLineDash([8,8]);c.strokeRect(ZONE.l+60,ZONE.t+60,ZONE.r-ZONE.l-120,ZONE.b-ZONE.t-100);c.setLineDash([]);
  /* platforms */
  for(const p of PL){if(p.gone>0){c.globalAlpha=.12;c.strokeStyle='#fff';c.setLineDash([4,4]);c.strokeRect(p.x,p.y,p.w,p.h);c.setLineDash([]);c.globalAlpha=1;continue}c.save();c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=14;c.shadowOffsetY=6;c.fillStyle=p.solid?TX.br:TX.wd;c.fillRect(p.x,p.y,p.w,p.h);c.restore();
    c.fillStyle=p.solid?TX.br:TX.wd;c.fillRect(p.x,p.y,p.w,p.h);
    c.fillStyle=p.solid?TH.gr:'#d6b98a';c.save();c.fillStyle=TH.tint;c.fillRect(p.x,p.y,p.w,p.h);c.restore();c.fillStyle=p.solid?TH.gr:'#d6b98a';c.fillRect(p.x,p.y,p.w,p.solid?5:3);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(p.x,p.y,p.w,1.5);
    if(p.solid){c.fillStyle='#22c55e';for(let x=p.x+4;x<p.x+p.w;x+=9){c.fillRect(x,p.y+4,2,3+((x*7)%4))}const gr=c.createLinearGradient(0,p.y,0,p.y+p.h);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.5)');c.fillStyle=gr;c.fillRect(p.x,p.y,p.w,p.h)}}
  for(const p of PL){if(p.brk&&!(p.gone>0)){c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=1.5;const n=Math.ceil((1-p.hp/p.mhp)*5)+1;for(let i=0;i<n;i++){const x=p.x+(i+.5)*p.w/n;c.beginPath();c.moveTo(x,p.y);c.lineTo(x+4,p.y+p.h*.5);c.lineTo(x-2,p.y+p.h);c.stroke()}}}
  for(const a of S.as){if(a.dead)continue;c.save();c.translate(a.x,a.y);if(a.kind==='crate'){c.fillStyle='#a16207';c.fillRect(-11,-22,22,22);c.strokeStyle='#713f12';c.lineWidth=2;c.strokeRect(-11,-22,22,22);c.beginPath();c.moveTo(-11,-22);c.lineTo(11,0);c.moveTo(11,-22);c.lineTo(-11,0);c.stroke();c.fillStyle='rgba(255,255,255,.2)';c.fillRect(-11,-22,22,3)}
    else{c.fillStyle='#b91c1c';c.beginPath();c.roundRect?c.roundRect(-10,-24,20,24,4):c.rect(-10,-24,20,24);c.fill();c.fillStyle='#fde047';c.fillRect(-10,-16,20,4);c.fillStyle='#450a0a';c.fillRect(-10,-8,20,2);c.fillStyle='#fff';c.font='700 9px system-ui';c.textAlign='center';c.fillText('💥',0,-18)}
    if(a.hp<(a.kind==='barrel'?10:12)){c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=1.5;c.beginPath();c.moveTo(-3,-20);c.lineTo(2,-12);c.lineTo(-2,-4);c.stroke()}c.restore()}
  for(const t of S.tr){if(t.hole){const r=24+Math.sin(S.t*14)*4;const rg=c.createRadialGradient(t.x,t.y,2,t.x,t.y,r*2);rg.addColorStop(0,'#000');rg.addColorStop(.45,'#7c3aed');rg.addColorStop(1,'rgba(124,58,237,0)');c.fillStyle=rg;c.beginPath();c.arc(t.x,t.y,r*2,0,TAU);c.fill()}else{c.fillStyle='#450a0a';c.beginPath();c.ellipse(t.x,t.y,12,5,0,0,TAU);c.fill();c.fillStyle=(S.t*4|0)%2?'#f87171':'#fecaca';c.beginPath();c.arc(t.x,t.y-4,5,0,TAU);c.fill()}}
  for(const s of S.su){c.save();c.shadowColor='#93c5fd';c.shadowBlur=12;c.fillStyle='#bfdbfe';c.beginPath();c.arc(s.x,s.y+Math.sin(S.t*6)*3,7,0,TAU);c.fill();c.restore()}
  /* trails + particles under fighters */
  for(const p of S.pa){if(p.k!=='a')continue;const I=im(p.im);c.globalAlpha=Math.max(0,p.t/p.t0)*.4;c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,18,0,TAU);c.fill();if(I.complete&&I.naturalWidth){c.save();c.beginPath();c.arc(p.x,p.y,16,0,TAU);c.clip();c.drawImage(I,p.x-16,p.y-16,32,32);c.restore()}}c.globalAlpha=1;
  for(const p of S.pj){c.save();c.shadowColor=p.col;c.shadowBlur=14;c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.r,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(p.x,p.y,p.r*.45,0,TAU);c.fill();c.restore();
    c.strokeStyle=p.col;c.globalAlpha=.35;c.lineWidth=p.r*1.2;c.lineCap='round';c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*.04,p.y-p.vy*.04);c.stroke();c.globalAlpha=1}
  const COL=['#38bdf8','#f87171','#4ade80','#facc15'];
  for(const f of S.f){if(!f.alive||f.res>0)continue;
    const fy=floorBelow(f.x,f.y);if(fy!=null){const d=Math.max(0,fy-f.y);c.fillStyle='rgba(0,0,0,'+Math.max(.08,.4-d/400)+')';c.beginPath();c.ellipse(f.x,fy+2,17-Math.min(8,d/25),4,0,0,TAU);c.fill()}
    if(f.inv>0&&((S.t*14)|0)%2)c.globalAlpha=.45;
    const run=f.ground&&Math.abs(f.vx)>40,bob=run?Math.sin(S.t*22)*2:0,sq=f.ground?1:1-Math.min(.12,Math.abs(f.vy)/5000);
    c.save();c.translate(f.x,f.y);c.scale(1/sq,f.cr?.72:sq);
    c.fillStyle='#0f172a';c.beginPath();c.ellipse(-7,-3+bob*.5,5,3.5,0,0,TAU);c.ellipse(7,-3-bob*.5,5,3.5,0,0,TAU);c.fill();
    const bg=c.createLinearGradient(0,-26,0,-4);bg.addColorStop(0,COL[f.i]);bg.addColorStop(1,'#111827');c.fillStyle=bg;c.beginPath();c.roundRect?c.roundRect(-11,-27,22,22,7):c.rect(-11,-27,22,22);c.fill();
    if(f.shield>0){c.strokeStyle='rgba(103,232,249,.9)';c.lineWidth=3;c.shadowColor='#67e8f9';c.shadowBlur=14;c.beginPath();c.arc(0,-22,31,0,TAU);c.stroke();c.shadowBlur=0}
    if(f.buff>0){c.strokeStyle='#fde047';c.lineWidth=2;c.shadowColor='#fde047';c.shadowBlur=12;c.beginPath();c.arc(0,-22,27,0,TAU);c.stroke();c.shadowBlur=0}
    c.shadowColor=COL[f.i];c.shadowBlur=f.ult>=100?16:6;c.fillStyle=COL[f.i];c.beginPath();c.arc(0,-26+bob,21,0,TAU);c.fill();c.shadowBlur=0;
    c.save();c.beginPath();c.arc(0,-26+bob,18,0,TAU);c.clip();const I=im(f.p.img);if(I.complete&&I.naturalWidth)c.drawImage(I,-18,-44+bob,36,36);c.restore();
    if(f.freeze>0){c.fillStyle='rgba(186,230,253,.5)';c.beginPath();c.arc(0,-26,21,0,TAU);c.fill()}
    if(f.stun>0){c.fillStyle='#fde047';c.font='12px sans-serif';c.textAlign='center';c.fillText('✦',Math.sin(S.t*14)*14,-52)}
    if(f.atk>0){c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=5;c.lineCap='round';const ty=f.atkT,r=ty==='high'?30:26,cy=ty==='high'?-40:ty==='low'?-6:-24;if(ty==='low')c.strokeStyle='rgba(125,211,252,.95)';else if(ty==='high')c.strokeStyle='rgba(253,224,71,.95)';c.beginPath();c.arc(f.face*10,cy,r,f.face>0?(ty==='high'?-1.6:-1.1):Math.PI-(ty==='high'?-.1:1.1),f.face>0?(ty==='high'?.2:1.1):Math.PI+(ty==='high'?1.6:1.1));c.stroke()}
    if(f.counter>0){c.font='16px sans-serif';c.textAlign='center';c.fillText('⚔️',0,-56)}
    c.restore();c.globalAlpha=1;
    c.font='700 10px system-ui';c.textAlign='center';c.fillStyle=COL[f.i];c.fillText(f.i===0?'P1':(f.bot?'CPU':'P'+(f.i+1)),f.x,f.y-58);
    if(f.x<-8||f.x>W+8||f.y<-8||f.y>H+8){const ax=Math.max(14,Math.min(W-14,f.x)),ay=Math.max(14,Math.min(H-14,f.y));c.fillStyle=COL[f.i];c.beginPath();c.arc(ax,ay,9,0,TAU);c.fill()}}
  for(const p of S.pa){if(p.k==='a')continue;c.globalAlpha=Math.max(0,p.t/p.t0);c.fillStyle=p.c;if(p.k==='s'){c.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)}else{c.beginPath();c.arc(p.x,p.y,p.s*(1.6-p.t/p.t0),0,TAU);c.fill()}}c.globalAlpha=1;
  c.textAlign='center';
  for(const e of S.fx){if(e.k==='ring'){c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=3;c.beginPath();c.arc(e.x,e.y,e.r*(1.25-e.t),0,TAU);c.stroke()}
    else if(e.k==='hit'){c.fillStyle='#fff';c.globalAlpha=e.t*3;c.beginPath();c.arc(e.x,e.y,8+(.25-e.t)*70,0,TAU);c.fill();c.globalAlpha=1}
    else if(e.k==='txt'){c.fillStyle='#fff';c.font='700 13px system-ui';c.globalAlpha=Math.min(1,e.t*2);c.fillText(e.s,e.x,e.y-(1-e.t)*20);c.globalAlpha=1}
    else if(e.k==='ko'){c.save();c.translate(e.x,e.y);c.scale(1+(.7-e.t)*.6,1+(.7-e.t)*.6);c.fillStyle='#fde047';c.strokeStyle='#7c2d12';c.lineWidth=5;c.font='900 38px system-ui';c.strokeText('K.O.!',0,0);c.fillText('K.O.!',0,0);c.restore()}}
  c.restore();
  c.setTransform(1,0,0,1,0,0);
  for(const e of S.fx){if(e.k==='banner'){const y=ch*.22,h=Math.max(40,ch*.09);c.fillStyle='rgba(0,0,0,.62)';c.fillRect(0,y,cw,h);c.fillStyle=COL[e.c];c.fillRect(0,y,cw,3);c.font='900 '+Math.round(h*.55)+'px system-ui';c.textAlign='center';c.fillText(e.s,cw/2,y+h*.68)}}
  if(S.flash>0){c.fillStyle='rgba(255,255,255,'+Math.min(.5,S.flash*1.4)+')';c.fillRect(0,0,cw,ch)}
  /* vignette */
  const vg=c.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.4,cw/2,ch/2,Math.max(cw,ch)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.4)');c.fillStyle=vg;c.fillRect(0,0,cw,ch);
  /* HUD */
  const n=S.f.length,k0=Math.max(.8,Math.min(1.1,cw/1000)),bw=(cw-(S.por?0:Math.round(150*k0)))/n,k=Math.max(.8,Math.min(1.1,cw/1000)),hh=Math.round(46*k);
  for(const f of S.f){const x=f.i*bw+6*k,yy=8*k,w=bw-12*k;c.fillStyle='rgba(15,23,42,.8)';c.fillRect(x,yy,w,hh);c.fillStyle=COL[f.i];c.fillRect(x,yy,3*k,hh);
    const I=im(f.p.img);if(I.complete&&I.naturalWidth)c.drawImage(I,x+8*k,yy+6*k,34*k,34*k);
    const pc=f.pct,col=pc<40?'#fff':pc<90?'#fde047':pc<140?'#fb923c':'#ef4444';c.fillStyle=col;c.font='900 '+Math.round(22*k)+'px system-ui';c.textAlign='left';c.fillText(Math.round(pc)+'%',x+46*k,yy+25*k);
    c.font=Math.round(12*k)+'px sans-serif';c.fillStyle=COL[f.i];c.fillText('●'.repeat(Math.max(0,f.stocks))+'○'.repeat(Math.max(0,3-f.stocks)),x+46*k,yy+39*k);
    c.fillStyle='#334155';c.fillRect(x+8*k,yy+hh-6*k,w-14*k,4*k);c.fillStyle=f.ult>=100?'#fde047':'#a78bfa';c.fillRect(x+8*k,yy+hh-6*k,(w-14*k)*f.ult/100,4*k);
    if(f.skCd>0){c.fillStyle='rgba(255,255,255,.18)';c.fillRect(x+w-30*k,yy+8*k,22*k*(f.skCd/f.sk.cd),4*k)}}}
function ui(){}
function close(){try{removeEventListener('resize',fit);visualViewport.removeEventListener('resize',fit);visualViewport.removeEventListener('scroll',fit)}catch(e){}S=null;cancelAnimationFrame(raf);if(root){root.remove();root=null}document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku)}
function open(){if(root)return;if(typeof RGP==='undefined'||!window.LK){alert('ยังโหลดไม่เสร็จ ลองใหม่อีกครั้ง');return}
  root=document.createElement('div');root.id='smRoot';document.body.appendChild(root);document.addEventListener('keydown',kd);document.addEventListener('keyup',ku);addEventListener('resize',fit);try{visualViewport.addEventListener('resize',fit);visualViewport.addEventListener('scroll',fit)}catch(e){}fit();pickUI()}

const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#mBetaSm')){e.preventDefault();e.stopPropagation();open()}},true);
try{(function(){const B='<b style="display:inline-block;width:auto;background:#ef4444;color:#fff;border-radius:5px;padding:0 5px;font-size:9px;line-height:15px;margin-left:5px;vertical-align:middle;font-weight:800">BETA</b>';
  const _mb=menuBtns;menuBtns=function(){return Object.assign(_mb.apply(this,arguments),{mBetaSm:`<a class="ar-btn mv-c" id="mBetaSm" href="#" style="text-decoration:none;color:inherit"><span class="ic">🥊</span><span>Smash 49<small>ตีให้กระเด็นตกขอบ · ดาเมจ % · สกิลเฉพาะตัว</small></span></a>`})};
  {const I=MENU_GROUPS.battle.ids,i=I.indexOf('mMine');I.splice(i>=0?i:I.length,0,'h:🥊 Smash 49','mBetaSm')}})()}catch(e){}
window.SM={v:1,start,step,skillOf,get S(){return S},open,close,run};
})();
