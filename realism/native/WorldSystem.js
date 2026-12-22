/* Realism native simulation. WorldSystem. */
import { MS } from './state.js';
import { hurt } from './CombatSystem.js';
import { alertT, feed } from './HudSystem.js';
import { snd } from './SoundSystem.js';
import { gun } from './WeaponSystem.js';
import { ENV, FLOORS, H, MAPS, NT, NVARS, QNV, VAR, W, ZMAX, dctx, hyp, opt } from './data.js';
import { R, angd, clamp, rnd } from './util.js';

export function cgBuild(){MS.CG=new Map();for(const c of MS.cover){const x0=Math.floor((c.x-24)/100),x1=Math.floor((c.x+c.w+24)/100),y0=Math.floor((c.y-24)/100),y1=Math.floor((c.y+c.h+24)/100);for(let gx=x0;gx<=x1;gx++)for(let gy=y0;gy<=y1;gy++){const k=gx*100+gy;let l=MS.CG.get(k);if(!l){l=[];MS.CG.set(k,l)}l.push(c)}}MS.CGn=MS.cover.length;MS.CGv=MS.CV}
export function coverAt(x,y,r){r=r||0;if(MS.CGn!==MS.cover.length||MS.CGv!==MS.CV)cgBuild();const l=MS.CG.get(Math.floor(x/100)*100+Math.floor(y/100));if(!l)return null;for(let i=0;i<l.length;i++){const c=l[i];if(x>c.x-r&&x<c.x+c.w+r&&y>c.y-r&&y<c.y+c.h+r)return c}return null}
export const inCover=(x,y,r=0)=>!!coverAt(x,y,r);
export function freeSpot(x,y){for(let r=0;r<460;r+=14)for(let k=0;k<(r?16:1);k++){const an=k*.3927+r*.1,px=clamp(x+Math.cos(an)*r,60,W-60),py=clamp(y+Math.sin(an)*r,60,H-60);if(!coverAt(px,py,40)&&!ENV.reserved(px,py,20))return[px,py]}return[x,y]}
export const sr=()=>{MS.SEED=MS.SEED+0x6D2B79F5|0;let t=Math.imul(MS.SEED^MS.SEED>>>15,1|MS.SEED);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const sri=(a,b)=>a+sr()*(b-a);
export function varyMap(k,M){const T=[];const mir=(c,fx,fy)=>{if(fx)c.x=W-c.x-c.w;if(fy)c.y=H-c.y-c.h};
 const fx=sr()<.5,fy=sr()<.5;let sp=M.sp.map(q=>q.slice());
 if(fx||fy){MS.cover.forEach(c=>mir(c,fx,fy));ENV.mirror(fx,fy);MS.CV++;
  MS.PTS=MS.PTS.map(p=>[fx?W-p[0]:p[0],fy?H-p[1]:p[1]]);MS.SITES=MS.SITES.map(p=>[fx?W-p[0]:p[0],fy?H-p[1]:p[1]]);
  sp=sp.map(q=>[q[0],fy?H-q[1]-q[3]:q[1],q[2],q[3]]);
  if(fx){const a=sp[0],b=sp[1];sp=[[W-b[0]-b[2],b[1],b[2],b[3]],[W-a[0]-a[2],a[1],a[2],a[3]]]}
  T.push((fx?'สลับซ้าย-ขวา':'')+(fx&&fy?' · ':'')+(fy?'กลับบน-ล่าง':''))}
 MS.SPAWN=sp;MS.PTS=MS.PTS.map(p=>freeSpot(p[0],p[1]));MS.SITES=MS.SITES.map(p=>freeSpot(p[0],p[1]));
 const nearSp=(x,y,pd)=>sp.some(q=>x>q[0]-pd&&x<q[0]+q[2]+pd&&y>q[1]-pd&&y<q[1]+q[3]+pd),nearObj=(x,y)=>MS.SITES.some(p=>hyp(p[0]-x,p[1]-y)<120)||MS.PTS.some(p=>hyp(p[0]-x,p[1]-y)<90);
 let rm=0;for(let i=MS.cover.length-1;i>=0;i--){const c=MS.cover[i];if(c.mat!=='w'&&c.mat!=='b'||c.he)continue;if(nearSp(c.x+c.w/2,c.y+c.h/2,90)||nearObj(c.x+c.w/2,c.y+c.h/2))continue;if(sr()<(c.mat==='b'?.3:.11)){MS.cover.splice(i,1);rm++}}
 MS.CV++;let add=0;const want=Math.round(sri(9,16));
 for(let n=0;n<want*6&&add<want;n++){const x=sri(90,W-90),y=sri(90,H-90),t=sr(),w=t<.4?sri(36,56):t<.65?sri(60,90):t<.85?30:sri(40,52),h=t<.4?w:t<.65?sri(26,34):t<.85?30:sri(40,52),m=t<.4?'w':t<.65?(sr()<.5?'m':'c'):t<.85?'b':'c';
  if(nearSp(x,y,50)||nearObj(x,y)||ENV.reserved(x,y,100)||ENV.nearPanel(x,y,110))continue;let ok=1;for(const [qx,qy] of [[x,y],[x+w,y],[x,y+h],[x+w,y+h],[x+w/2,y+h/2]])if(coverAt(qx,qy,40)){ok=0;break}if(!ok)continue;
  R(MS.cover,x,y,w,h,m);MS.CV++;add++;if(sr()<.3&&m==='w'){const ox=sr()<.5?w+8:-w-8;if(!coverAt(x+ox,y,34)&&!nearSp(x+ox,y,50)){R(MS.cover,x+ox,y+sri(-10,10),w*.8,h*.8,'w');MS.CV++}}}
 const fl=FLOORS[k]||FLOORS.yard;MS.FLOOR=fl[Math.floor(sr()*fl.length)];
 MS.DECOR={k,seed:Math.floor(sr()*1e9)};
 T.push('+'+add+' ที่กำบัง'+(rm?' · -'+rm:''));VAR.txt=T.join(' · ')}
export function decorMap(){if(!MS.DECOR)return;const sv=MS.SEED;MS.SEED=MS.DECOR.seed;const k=MS.DECOR.k,d=dctx;d.save();
 const blob=(x,y,r,col)=>{d.fillStyle=col;d.beginPath();d.ellipse(x,y,r,r*sri(.5,1),sr()*3,0,7);d.fill()};
 const N=k==='roof'?60:80;for(let i=0;i<N;i++){const x=sri(30,W-30),y=sri(30,H-30);
  if(k==='yard'){const t=sr();if(t<.35)blob(x,y,sri(14,40),'rgba(0,0,0,.22)');else if(t<.6){d.strokeStyle='rgba(230,230,230,.07)';d.lineWidth=3;d.beginPath();d.moveTo(x,y);d.lineTo(x+sri(-90,90),y+sri(-30,30));d.stroke()}else for(let j=0;j<6;j++)blob(x+sri(-14,14),y+sri(-14,14),sri(2,5),'rgba(70,120,60,.22)')}
  else if(k==='ware'){const t=sr();if(t<.4){d.strokeStyle='rgba(250,204,21,.10)';d.lineWidth=5;d.beginPath();d.moveTo(x,y);d.lineTo(x+sri(-110,110),y+(sr()<.5?0:sri(-110,110)));d.stroke()}else if(t<.75)blob(x,y,sri(12,34),'rgba(0,0,0,.2)');else{d.fillStyle='rgba(120,90,60,.12)';d.fillRect(x,y,sri(24,60),sri(24,60))}}
  else if(k==='roof'){const t=sr();if(t<.5)for(let j=0;j<10;j++){d.fillStyle='rgba(200,200,200,.10)';d.fillRect(x+sri(-30,30),y+sri(-30,30),2,2)}else if(t<.8)blob(x,y,sri(20,50),'rgba(0,0,0,.16)');else{d.strokeStyle='rgba(120,160,200,.10)';d.lineWidth=2;d.strokeRect(x,y,sri(30,70),sri(20,40))}}
  else{const t=sr();if(t<.4)blob(x,y,sri(20,50),'rgba(110,80,40,.16)');else if(t<.7)for(let j=0;j<7;j++)blob(x+sri(-18,18),y+sri(-18,18),sri(2,6),'rgba(80,130,60,.24)');else blob(x,y,sri(10,26),'rgba(70,110,150,.12)')}}
 d.restore();MS.SEED=sv}
export function loadMap(k){if(!MAPS[k])k='yard';const M=MAPS[k];MS.SEED=(MS.CFG&&MS.CFG.seed!=null)?((+MS.CFG.seed)+(window.__sdr=(window.__sdr||0)+1)*7919)|0:(Math.random()*4294967296)|0;
 MS.cover=[];M.build(MS.cover);ENV.load(k,(MS.CFG&&MS.CFG.nv)||QNV,MS.cover);MS.CV++;MS.MAPD=M;MS.PTS=M.pts.map(p=>freeSpot(p[0],p[1]));MS.SITES=M.sites.map(p=>freeSpot(p[0],p[1]));MS.SPAWN=null;if(!(MS.CFG&&MS.CFG.novar)&&!M.fixed)varyMap(k,M);else{MS.FLOOR=M.floor||(FLOORS[k]||['#1e2730'])[0];MS.DECOR=null;VAR.txt=''}MS.NAV=null}
/* start-of-map environment: night lighting, persistent fire/smoke. Called for a new match and again for every Search & Destroy round. */
export function envStart(){const E=ENV.E;MS.G.night=null;if(MS.MAPD&&MS.MAPD.night||E&&E.night)nightInit(E.v);if(!E)return;
 E.fire.forEach(f=>MS.G.fire.push({x:f[0],y:f[1],r:f[2],t:1e9,dps:ENV.FIRE,o:null,env:1}));E.smoke.forEach(s=>MS.G.smoke.push({x:s[0],y:s[1],r:s[2],t:1e9,env:1}))}
export const smokeAt=(x,y)=>MS.G&&MS.G.smoke.some(s=>hyp(s.x-x,s.y-y)<s.r);
export function ray(x1,y1,x2,y2,vis){const d=hyp(x2-x1,y2-y1),n=Math.ceil(d/8);for(let i=1;i<n;i++){const t=i/n,x=x1+(x2-x1)*t,y=y1+(y2-y1)*t;{const cv=coverAt(x,y);if(cv&&cv.mat!=='g')return false}if(vis&&smokeAt(x,y))return false}return true}
export const bar=f=>'▓'.repeat(Math.round(clamp(f,0,1)*8))+'░'.repeat(8-Math.round(clamp(f,0,1)*8));
export const outZone=(x,y,p=0)=>{const Z=MS.G.zone;if(!Z||Z.m<=0&&!p)return false;const mx=Z.m+p,my=Z.m*.5+p;return x<mx||x>W-mx||y<my||y>H-my};
export function zoneReset(){const Z=MS.G.zone;MS.G.winks=[];if(Z){Z.m=0;Z.tgt=0;Z.t=0;Z.next=60;Z.warn=0}if(MS.G.ev){MS.G.ev.next=rnd(35,55);MS.G.ev.k=null;MS.G.ev.t=0}}
export function zoneTick(dt){const Z=MS.G.zone;if(!Z)return;Z.t+=dt;if(Z.m<Z.tgt)Z.m=Math.min(Z.tgt,Z.m+dt*16);
 if(Z.t>=Z.next&&Z.tgt<ZMAX){if(!Z.warn){Z.warn=1;alertT('สนามกำลังถล่ม · เข้าสู่ศูนย์กลาง!');snd('boom',.5)}if(Z.t>=Z.next+5){Z.tgt=Math.min(ZMAX,Z.tgt+75);Z.next=Z.t+35;Z.warn=0}}
 if(Z.m>0)for(const a of MS.G.acts)if(!a.dead&&outZone(a.x,a.y))hurt(a,a,14*dt,'body',0,'fire')}
export function evTick(dt){const E=MS.G.ev;if(!E)return;
 if(E.k){E.t-=dt;if(E.k==='wind'){for(const a of MS.G.acts){if(a.dead)continue;const nx=a.x+E.vx*dt,ny=a.y+E.vy*dt;if(!inCover(nx,a.y,10))a.x=clamp(nx,12,W-12);if(!inCover(a.x,ny,10))a.y=clamp(ny,12,H-12)}}
  else if(E.k==='heli'){E.hx+=E.vx*dt;E.hy+=E.vy*dt;for(const a of MS.G.acts){if(a.dead||hyp(a.x-E.hx,a.y-E.hy)>130)continue;a.lit=Math.max(a.lit||0,.4);a.litR=900;a.mapT=Math.max(a.mapT||0,.4);a.mapHeli=1;a.mapR=2200}}
  if(E.t<=0){if(E.k==='dark')for(const a of MS.G.acts)a.sonar=0;E.k=null;E.next=E.emp?1e9:rnd(45,75)}return}
 E.next-=dt;if(E.next<=0){const rv=Math.random();if(rv<.3){darkStart(24)}else if(rv<.65){const an=rnd(0,6.28);E.k='wind';E.t=4;E.vx=Math.cos(an)*70;E.vy=Math.sin(an)*70;alertT('ลมแรง · ทุกคนถูกพัด 4 วิ')}else{const l=Math.random()<.5;E.k='heli';E.t=9;E.hx=l?60:W-60;E.hy=rnd(250,H-250);E.vx=(l?1:-1)*(W-120)/9;E.vy=rnd(-60,60);alertT('เฮลิคอปเตอร์ส่องไฟ · ใครอยู่ในแสงจะถูกเปิดเผย');snd('heli',.8)}}}
export function darkStart(t,why){if(!MS.G.ev)MS.G.ev={next:1e9,k:null,t:0,emp:1};const E=MS.G.ev;const was=E.k==='dark'?E.t:0;E.k='dark';E.t=Math.max(was,t);for(const a of MS.G.acts)if(!a.dead){a.sonar=1;a.snT=rnd(2,7)}snd('dark',1);alertT(why||'ไฟดับ! มองเห็นแคบลง · กด Sonar Pulse เพื่อสแกนหาศัตรู');feed('ไฟดับ '+t+' วิ · ทุกคนได้ Sonar Pulse 1 ครั้ง')}
/* damage falloff: full damage up close, fades past effective range, bullets keep flying (weak) instead of vanishing */
export function fallF(trav,b){const r=trav/Math.max(1,b.rng);let f;if(b.sg){f=r<=.5?1:r<=1?1-.5*((r-.5)/.5):Math.max(.12,.5-.38*((r-1)/.7))}else{f=r<=.55?1:r<=1?1-.35*((r-.55)/.45):Math.max(.2,.65-.45*((r-1)/1.6))}if(b.sn)f=Math.max(f,.55);return f}
export function castRay(x,y,an,range,th){const c=Math.cos(an),s=Math.sin(an);let d=0;for(;d<range;d+=12){const px=x+c*d,py=y+s*d;if(inCover(px,py)||(!th&&smokeAt(px,py))){d=Math.max(0,d-6);break}}return Math.min(d,range)}
export function visPath(c,p,an0,fov,range,N,cone){c.beginPath();if(cone)c.moveTo(p.x,p.y);const th=gun(p).s.th;for(let i=0;i<=N;i++){const an=an0+fov*i/N,d=castRay(p.x,p.y,an,range,th);const x=p.x+Math.cos(an)*d,y=p.y+Math.sin(an)*d;if(i===0&&!cone)c.moveTo(x,y);else c.lineTo(x,y)}c.closePath()}
export function nightInit(v){const gen=MS.MAPD!==MAPS.night,EN=ENV.E;v=gen?v:NVARS[v]?v:'std';const N={v,alarm:gen?!!EN.V.alarm:v==='emerg',power:1,L:[],sl:[],fires:[],t:0};MS.G.night=N;
 const lamps=MS.cover.filter(c=>c.lamp);const mk=(c,pw,r,col,o)=>N.L.push(Object.assign({x:c.x+c.w/2,y:c.y+c.h/2,r,c,pw,col},o||{}));
 const pt=(x,y,pw,r,col,o)=>N.L.push(Object.assign({x,y,r,c:null,pw,col},o||{}));
 if(gen){if(!EN.dark)lamps.forEach(c=>mk(c,'main',NT.lampR,'#ffd9a0'));EN.em.forEach(q=>pt(q[0],q[1],'em',q[2],q[3],q[4]));EN.fire.forEach(f=>pt(f[0],f[1],'em',f[2]*2.6,'#ff8a3a',{fire:1,ph:f[0]|0}))}
 else if(v==='std')lamps.forEach(c=>mk(c,'main',NT.lampR,'#ffd9a0'));
 else if(v==='blackout'){[[925,392],[1075,392],[925,848],[1075,848]].forEach(([x,y])=>pt(x,y,'em',NT.exitR,'#7dffa0',{tag:'exit'}))}
 else if(v==='emerg'){[[850,410],[1150,410],[850,830],[1150,830],[470,350],[1530,350]].forEach(([x,y])=>pt(x,y,'em',NT.emR,'#ff4a3a',{pulse:1,ph:x*.01}))}
 else if(v==='search'){lamps.filter(c=>c.x<330||c.x>1660).forEach(c=>mk(c,'main',NT.lampR,'#ffd9a0'));
  [[994,92,1000,118,Math.PI/2,0],[994,1136,1000,1122,-Math.PI/2,Math.PI]].forEach(([hx,hy,sx,sy,a0,ph])=>{const h={x:hx,y:hy,w:12,h:12,mat:'l',hp:30,mhp:30,lamp:1,sl:1};MS.cover.push(h);N.sl.push({x:sx,y:sy,a0,ph,head:h})});MS.CV++}
 else if(v==='damaged'){lamps.forEach((c,i)=>{if(i%2){const k=MS.cover.indexOf(c);if(k>=0)MS.cover.splice(k,1);c.hp=0}else mk(c,'main',NT.lampR*.85,'#ffcf8a',{fl:1,id:i})});MS.CV++;
  [[800,730,60,30,'c'],[1140,730,60,30,'c'],[660,610,30,60,'w'],[1310,610,30,60,'w'],[520,1000,50,40,'c'],[1430,1000,50,40,'c']].forEach(([x,y,w,h,m])=>R(MS.cover,x,y,w,h,m));MS.CV++;
  [[700,630],[1300,630]].forEach(([x,y])=>MS.G.smoke.push({x,y,r:70,t:1e9}));
  [[720,1010],[1280,1010],[1000,330]].forEach(([x,y])=>{N.fires.push({x,y,r:90});pt(x,y,'em',100,'#ff8a3a',{fire:1,ph:x})})}
 MS.cover.filter(c=>c.gen).forEach(c=>{N.gen=c});return N}
export const nHash=(a,b)=>((Math.imul(a|0,2654435761)^Math.imul(b|0,40503))>>>0)%100;
export function nOn(l){const N=MS.G.night;if(l.c&&l.c.hp<=0)return false;if(l.pw==='main'&&!N.power)return false;if(l.fl&&nHash(Math.floor(MS.G.t*9),l.id)<32)return false;if(l.pulse&&Math.sin(MS.G.t*5+(l.ph||0))<-.35)return false;if(l.fire&&nHash(Math.floor(MS.G.t*14),l.ph)<12)return false;return true}
export function slAng(s){return s.a0+NT.slAmp*Math.sin(MS.G.t*6.2832/NT.slPer+s.ph)}
export function slOn(s){return MS.G.night.power&&s.head.hp>0}
export function slBeam(x,y){for(const s of MS.G.night.sl)if(slOn(s)&&slHit(s,x,y))return true;return false}
export function slHit(s,x,y){const d=hyp(x-s.x,y-s.y);if(d>NT.slLen||d<20)return false;if(Math.abs(angd(Math.atan2(y-s.y,x-s.x),slAng(s)))>NT.slHalf)return false;return ray(s.x,s.y,x,y,false)}
/* 0..1 ambient light at a point (static lights + beams + live fire/explosions). Cheap enough to call per actor a few times a second. */
export function lightAt(x,y){const N=MS.G.night;if(!N)return 1;let v=0;
 for(const l of N.L){if(!nOn(l))continue;const d=hyp(x-l.x,y-l.y);if(d>=l.r)continue;const k=1-d/l.r;if(k<=v)continue;if(d>32&&!ray(l.x,l.y,x,y,false))continue;v=k}
 for(const s of N.sl)if(slOn(s)&&slHit(s,x,y))return 1;
 for(const f of MS.G.fx)if((f.k==='boom'||f.k==='flash')&&f.t>0){const d=hyp(x-f.x,y-f.y),r=(f.r||120)*1.4;if(d<r)v=Math.max(v,1-d/r)}
 for(const f of MS.G.fire){const d=hyp(x-f.x,y-f.y),r=f.r*2.2;if(d<r)v=Math.max(v,1-d/r)}
 return v}
/* how overwhelmed an NVG user is right now (0..1) */
export function nvExposure(a){let e=a.flash>0?1:0;const N=MS.G.night;
 for(const f of MS.G.fx)if((f.k==='boom'||f.k==='flash')&&f.t>0){const d=hyp(a.x-f.x,a.y-f.y),r=f.k==='boom'?260:Math.max(260,(f.r||0)*.8);if(d<r&&ray(f.x,f.y,a.x,a.y,false))e=Math.max(e,(f.k==='boom'?.85:1)*(1-d/r))}
 for(const f of MS.G.flashes){const d=hyp(a.x-f.x,a.y-f.y);if(d<170&&ray(f.x,f.y,a.x,a.y,false))e=Math.max(e,.4*(1-d/170)*clamp(f.t/.09,0,1))}
 for(const f of MS.G.fire){const d=hyp(a.x-f.x,a.y-f.y);if(d<150)e=Math.max(e,.5*(1-d/150))}
 if(N){for(const s of N.sl)if(slOn(s)&&slHit(s,a.x,a.y))e=Math.max(e,.9);for(const l of N.L){if(!nOn(l)||l.tag==='exit')continue;const d=hyp(a.x-l.x,a.y-l.y);if(d<90)e=Math.max(e,.2*(1-d/90))}}
 return Math.min(1,e)}
export function nightStep(dt){const N=MS.G.night;if(N.alarm){N.al=(N.al==null?0:N.al)-dt;if(N.al<=0){N.al=2.4;snd('alarm',.45,1000,620)}}N.t-=dt;const tick=N.t<=0;if(tick){N.t=NT.tick;for(const a of MS.G.acts)a.lv=a.dead?0:lightAt(a.x,a.y)}
 for(const a of MS.G.acts){if(a.nvg>0&&!a.dead){const e=nvExposure(a);a.nvW=Math.max(Math.max(0,(a.nvW||0)-dt*NT.rec),e)}else if(a.nvW)a.nvW=Math.max(0,a.nvW-dt*NT.rec)}}
export function nightLamp(c){MS.G.fx.push({x:c.x+6,y:c.y+6,t:.25,k:'spark'});snd('lamp',.8,c.x+6,c.y+6)}
export function nightHoles(kx,L){const N=MS.G.night;for(const l of N.L){if(!nOn(l))continue;L(l.x,l.y,l.r,l.pulse?.8:.88)}
 for(const s of N.sl){if(!slOn(s))continue;const a=slAng(s),g=kx.createRadialGradient(s.x,s.y,20,s.x,s.y,NT.slLen);g.addColorStop(0,'rgba(0,0,0,.92)');g.addColorStop(1,'rgba(0,0,0,.35)');kx.fillStyle=g;kx.beginPath();kx.moveTo(s.x,s.y);kx.arc(s.x,s.y,NT.slLen,a-NT.slHalf,a+NT.slHalf);kx.closePath();kx.fill()}}
export function traceTick(dt){
 for(let i=MS.G.pings.length-1;i>=0;i--){MS.G.pings[i].t-=dt;if(MS.G.pings[i].t<=0)MS.G.pings.splice(i,1)}
 for(let i=MS.G.prints.length-1;i>=0;i--){MS.G.prints[i].t-=dt;if(MS.G.prints[i].t<=0)MS.G.prints.splice(i,1)}}
/* visual leftovers and dropped guns */
export function effectTick(dt){
 for(let i=MS.G.blood.length-1;i>=0;i--){const b=MS.G.blood[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.vx*=.9;b.vy*=.9;b.l-=dt;if(b.l<=0){if(opt.blood){dctx.fillStyle='rgba(110,8,10,.5)';dctx.beginPath();dctx.arc(b.x,b.y,b.r,0,7);dctx.fill()}MS.G.blood.splice(i,1)}}
 for(let i=MS.G.fx.length-1;i>=0;i--){MS.G.fx[i].t-=dt;if(MS.G.fx[i].t<=0)MS.G.fx.splice(i,1)}
 for(let i=MS.G.flashes.length-1;i>=0;i--){MS.G.flashes[i].t-=dt;if(MS.G.flashes[i].t<=0)MS.G.flashes.splice(i,1)}
 for(let i=MS.G.drops.length-1;i>=0;i--){MS.G.drops[i].life-=dt;if(MS.G.drops[i].life<=0)MS.G.drops.splice(i,1)}}
