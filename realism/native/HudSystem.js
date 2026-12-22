/* Realism native simulation. HudSystem. */
import { MS } from './state.js';
import { autoTreat, startUse } from './CombatSystem.js';
import { objHud } from './ObjectiveHud.js';
import { has } from './PlayerSystem.js';
import { bloomOf, gun } from './WeaponSystem.js';
import { ENV, FU, HB, HUDP, IC, KS, LE, MEDN, MEDORD, MEDS, PERKS, TA, TOUCH, UNL, W, WH, cam, hyp, keys, mouse, opt } from './data.js';
import { ctx, cv, xh } from './surface.js';
import { $, clamp, pico, rnd, svgi } from './util.js';

export function feed(t){try{(window.RLM_FEED=window.RLM_FEED||[]).push({t,at:performance.now()});if(window.RLM_FEED.length>20)window.RLM_FEED.shift()}catch(e){}const f=$('feed');const d=document.createElement('div');d.textContent=t;f.appendChild(d);while(f.children.length>3)f.firstChild.remove();setTimeout(()=>d.remove(),4200)}
export function alertT(t){const a=$('alert');a.textContent=t;a.classList.remove('on');void a.offsetWidth;a.classList.add('on')}
/* legacy-canvas night presentation (screen space, VW x VH units): moonlight tint, or NVG phosphor + vignette + grain + washout. Phaser runtime draws its own version (realism/match/NightScene.js). */
export function nightPost(p){const c=ctx,nv=p.nvg>0&&!p.dead,w=p.nvW||0;c.save();
 if(!nv){c.globalCompositeOperation='multiply';c.fillStyle='rgb(196,208,236)';c.globalAlpha=.7;c.fillRect(0,0,MS.VW,MS.VH)}
 else{c.globalCompositeOperation='multiply';c.globalAlpha=1;c.fillStyle='rgb(108,255,144)';c.fillRect(0,0,MS.VW,MS.VH);
  c.globalCompositeOperation='lighter';c.fillStyle='rgba(12,74,28,'+(.5*(1-.5*w))+')';c.fillRect(0,0,MS.VW,MS.VH);
  c.globalCompositeOperation='source-over';const g=c.createRadialGradient(MS.VW/2,MS.VH/2,MS.VW*.2,MS.VW/2,MS.VH/2,MS.VW*.62);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.7,'rgba(0,12,4,.35)');g.addColorStop(1,'rgba(0,6,2,.8)');c.fillStyle=g;c.fillRect(0,0,MS.VW,MS.VH);
  if(!MS.NVGR){const q=document.createElement('canvas');q.width=q.height=96;const x=q.getContext('2d'),im=x.createImageData(96,96);let sd=7;for(let i=0;i<9216;i++){sd=(sd*1664525+1013904223)>>>0;const v=90+(sd>>>8)%165;im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=v;im.data[i*4+3]=255}x.putImageData(im,0,0);MS.NVGR=c.createPattern(q,'repeat')}
  c.globalCompositeOperation='lighter';c.globalAlpha=.09;c.translate((MS.G.t*997%96),(MS.G.t*613%96));c.fillStyle=MS.NVGR;c.fillRect(-96,-96,MS.VW+192,MS.VH+192);c.setTransform(cv.width/MS.VW,0,0,cv.width/MS.VW,0,0);c.globalAlpha=1;
  if(w>.02){c.fillStyle='rgba(216,255,224,'+Math.min(.9,w*.85)+')';c.fillRect(0,0,MS.VW,MS.VH)}}
 c.restore()}
export function mini(){const m=$('mm'),c=m.getContext('2d'),k=m.width/W,p=MS.G.p;c.clearRect(0,0,m.width,m.height);c.fillStyle='#0f1317e6';c.fillRect(0,0,m.width,m.height);c.fillStyle='#39434c';for(const v of MS.cover)c.fillRect(v.x*k,v.y*k,Math.max(2,v.w*k),Math.max(2,v.h*k));if(ENV.E)for(const h of ENV.E.hid)if(h.room&&!h.open)c.fillRect(h.room[0]*k,h.room[1]*k,h.room[2]*k,h.room[3]*k);
 c.strokeStyle='#ffffff40';c.strokeRect(cam.x*k,cam.y*k,MS.VW*k,MS.VH*k);for(const q of MS.G.crates){c.fillStyle='#f2a93b';c.fillRect(q.x*k-2,q.y*k-2,4,4)}
 if(MS.G.ob&&MS.G.ob.pts)MS.G.ob.pts.forEach((pt,i)=>{if(MS.G.mode==='hp'&&i!==MS.G.ob.cur)return;c.strokeStyle=pt.o===0?'#facc15':pt.o===1?'#ef4444':'#cbd5e1';c.lineWidth=1.5;c.beginPath();c.arc(pt.x*k,pt.y*k,6,0,7);c.stroke()});
 if(MS.G.sd&&MS.G.mode==='sd'){c.strokeStyle='#fbbf24';for(const q of MS.G.sd.sites)c.strokeRect(q.x*k-4,q.y*k-4,8,8);if(MS.G.sd.bomb){c.fillStyle='#ef4444';c.fillRect(MS.G.sd.bomb.x*k-3,MS.G.sd.bomb.y*k-3,6,6)}}
 if(MS.G.zone&&MS.G.zone.m>0){c.fillStyle='rgba(180,30,30,.35)';const mx=MS.G.zone.m*k,my=MS.G.zone.m*.5*k;c.fillRect(0,0,m.width,my);c.fillRect(0,m.height-my,m.width,my);c.fillRect(0,my,mx,m.height-2*my);c.fillRect(m.width-mx,my,mx,m.height-2*my)}
 if(MS.G.tags)for(const t of MS.G.tags){c.fillStyle=t.team===p.team?'#4ade80':'#f87171';c.fillRect(t.x*k-1.5,t.y*k-1.5,3,3)}
 for(const w of MS.G.winks||[]){if(w.t!==p.team)continue;const gx=w.x*k,gg=c.createLinearGradient(gx-w.d*34,0,gx,0);gg.addColorStop(0,'rgba(34,211,238,0)');gg.addColorStop(1,'rgba(34,211,238,.38)');c.fillStyle=gg;c.fillRect(w.d>0?gx-34:gx,0,34,m.height);c.fillStyle='#67e8f9';c.fillRect(gx-1,0,2,m.height)}
 const jam=MS.G.jam[p.team]>MS.G.t,det=900*(has(p,'eagle')?1.5:1),rev=MS.G.rev[p.team]>MS.G.t&&!jam,rm=MS.G.revMode?MS.G.revMode[p.team]:0;
 for(const a of MS.G.acts){if(a.dead)continue;if(a.team===p.team){c.fillStyle=a===p?'#facc15':'#fde68a';c.beginPath();c.arc(a.x*k,a.y*k,a===p?3.2:2.6,0,7);c.fill();continue}
  const d=hyp(a.x-p.x,a.y-p.y);let show=a.vis&&(!has(a,'ghost')||d<350)&&a.sil<=0&&d<det;if(a.wk>MS.G.t&&a.wkT===p.team&&!jam)show=true;if(a.mapT>0&&a.mapHeli&&d<a.mapR)show=true;if(p.rdr>0&&d<650&&!has(a,'ghost'))show=true;if(jam)show=false;if(rev&&d<rm&&!has(a,'ghost'))show=true;
  if(show){c.fillStyle='#ef4444';c.beginPath();c.arc(a.x*k,a.y*k,2.8,0,7);c.fill()}}
 document.body.classList.toggle('jamd',!!jam);
 if(jam){for(let i=0;i<7;i++){const y=Math.floor(Math.random()*m.height),h=4+Math.floor(Math.random()*14),dx=Math.floor((Math.random()-.5)*34);c.drawImage(m,0,y,m.width,h,dx,y,m.width,h)}c.fillStyle='rgba(15,19,23,.55)';c.fillRect(0,0,m.width,m.height);if(Math.random()<.25){c.fillStyle='rgba(239,68,68,.18)';c.fillRect(0,0,m.width,m.height)}for(let i=0;i<70;i++){c.fillStyle='rgba(255,255,255,'+Math.random()*.25+')';c.fillRect(Math.random()*m.width,Math.random()*m.height,rnd(2,18),1.5)}}
 for(const pg of MS.G.pings){if(jam||pg.team===p.team)continue;if(hyp(pg.x-p.x,pg.y-p.y)>pg.r)continue;c.strokeStyle='rgba(239,68,68,'+Math.min(1,pg.t/pg.m)+')';c.lineWidth=1;c.beginPath();c.arc(pg.x*k,pg.y*k,3+(1-pg.t/pg.m)*10,0,7);c.stroke()}}
export function hset(id,ic,lb,bd,dim,cdw){const e=$(id);if(!e)return;const k=ic+'|'+lb+'|'+bd+'|'+dim+'|'+cdw;if(HB[id]===k)return;HB[id]=k;e.innerHTML='<i class="ic">'+ic+'</i><small>'+lb+'</small>'+(bd!==''&&bd!=null?'<b class="bd">'+bd+'</b>':'');e.classList.toggle('dim',!!dim);e.classList.toggle('cdw',!!cdw)}
export function hudBtns(p,g){if(!MS.touch)return;const le=p.gr.le,ta=p.gr.ta,fu=p.gr.fu,md=p.med?Object.values(p.med).reduce((a,b)=>a+(b|0),0):0;
 hset('tR','↻','รีโหลด',g.melee?'':(g.res!=null?g.res:''),g.melee||p.rl>0);
 hset('tS','⇄','สลับ','',0);
 hset('tL',(LE[le.k]||{}).ic||'💣','ระเบิด',le.n,le.n<=0);
 hset('tT',(TA[ta.k]||{}).ic||'⚡','ยุทธวิธี',ta.n,ta.n<=0);
 const fcd=fu.cd>0&&fu.cd<900;hset('tF',(FU[fu.k]||{}).ic||'🧰',fcd?Math.ceil(fu.cd)+'s':'สนาม',fu.ch,fu.ch<=0||fcd,fcd);
 hset('tM','🩹','ใช้ยา',md,md<=0);hset('tE','✋','เก็บ','',0);hset('tZ','🔍','ซูม','',0);hset('tN','📡','โซนาร์','',0)}
export function hud(){objHud();hudBtns(MS.G.p,gun(MS.G.p));const p=MS.G.p,g=gun(p),w=g.s;if(WH.on&&performance.now()-WH.lb>160){WH.lb=performance.now();wheelBuild()}
 const q=p.ksq||[];let kh='';if(q.length){const kk=q[0],kd=KS[kk];kh='<span class="ksi">'+svgi(kk,28)+'</span><span class="kst"><b>'+kd.n+'</b><small>'+kd.d+'</small></span><kbd>X</kbd>'+(q[1]?'<i class="ksn">+'+svgi(q[1],14)+'</i>':'')}{const on=!!(p.sonar&&MS.G.ev&&MS.G.ev.k==='dark'&&!p.dead),sk=on?'1':'0';if(window._sk!==sk){window._sk=sk;const e=$('sn');e.innerHTML=on?'<span class="ksi" style="color:#22d3ee">'+svgi('wink',28)+'</span><span class="kst"><b>Sonar Pulse</b><small>คลื่นสแกนกวาดทั้งแมพ · เฉพาะตอนไฟดับ</small></span><kbd>V</kbd>':'';e.style.display=on?'flex':'none';$('tN').style.display=on&&MS.touch?'grid':'none'}}
 if(MS._k!==kh){MS._k=kh;const e=$('ks');e.innerHTML=kh;e.style.display=q.length?'flex':'none';$('tK').innerHTML=q.length?svgi(q[0],32):'';$('tK').style.display=q.length&&MS.touch?'grid':'none'}
$('sa').textContent=MS.G.A;$('sb').textContent=MS.G.B;const t=Math.floor(MS.G.t);$('tm').textContent=String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
 $('hpv').textContent=Math.max(0,Math.ceil(p.hp));$('hpb').style.width=clamp(p.hp/p.mhp*100,0,100)+'%';
 const cd=[],chip=(c,ic,t)=>cd.push('<span class="'+c+'">'+svgi(ic,12)+t+'</span>');if(p.st.hb)chip('','bleed','เลือดไหลหนัก');else if(p.st.lb)chip('','bleed','เลือดไหล');if(p.st.fx)chip('fx','fracture','กระดูกหัก');if(p.st.pn>0)chip('pn','painc','ปวด');if(p.stim>0)chip('pn','stim','สติม');if(p.blind>0)chip('fx','blind','ตาบอด');if(p.stun>0)chip('fx','stun','มึน');if(p.ov>0)chip('pn','shield','โล่ '+Math.ceil(p.ov));if(p.jug>0)chip('fx','jugg','Juggernaut');if(p.rdr>0)chip('pn','radar','เรดาร์');
 const ch=cd.join('');if(MS._h!==ch){$('cond').innerHTML=ch;MS._h=ch}
 $('wnm').textContent=w.n;$('wty').textContent=String(w.t).toUpperCase()+(w.melee?'':' · '+(w.burst?(w.hyper?'HYPERBURST×':'BURST×')+w.burst:w.auto?'AUTO':'SEMI')+(w.modes&&w.modes.length>1?' · [B] สลับ':''));
 if(g.melee){$('a1').textContent='∞';$('a2').textContent='ไม่ใช้กระสุน';$('am').classList.remove('low');$('pips').innerHTML=''}else{$('a1').textContent=g.mag;$('a2').textContent='/ '+g.res;$('am').classList.toggle('low',g.mag<=Math.ceil(w.mag*.25));let h='';const n=Math.min(w.mag,40);for(let i=0;i<n;i++)h+='<i class="'+(i<g.mag?'':'e')+'"></i>';if($('pips').dataset.h!==h){$('pips').innerHTML=h;$('pips').dataset.h=h}}
 let stt='พร้อม',bp=0;if(p.use){stt=MEDS[p.use.k].n+' '+p.use.t.toFixed(1)+'s';bp=1-p.use.t/p.use.tot}else if(p.sw>0){stt='สลับ '+p.sw.toFixed(2)+'s';bp=1-p.sw/p.swMax}else if(p.rl>0){stt=w.shell?'ใส่กระสุน':'รีโหลด '+p.rl.toFixed(1)+'s';bp=1-p.rl/p.rlMax}else if(!g.melee&&g.mag<=0&&g.res<=0)stt='กระสุนหมด · สลับอาวุธ';else if(!g.melee&&g.mag<=0)stt='แมกว่าง';else if(p.st.fx)stt='กระดูกหัก · ช้า เล็งแย่';
 $('stt').textContent=stt;$('stbar').firstChild.style.width=(bp*100)+'%';
 const U=$('use');if(p.use){U.style.display='block';$('usel').innerHTML=svgi(p.use.k,16)+' '+MEDS[p.use.k].n;$('usei').style.width=(bp*100)+'%'}else U.style.display='none';
 let sl='';p.slots.forEach((q,i)=>{if(!q)return;const nm=q.s.n,am=q.melee?'ประชิด':q.mag+'/'+q.res;sl+='<div class="sl'+(i===p.cur?' on':'')+((i===2&&p.slots[0].melee)?' mt':'')+'"><kbd>'+(i+1)+'</kbd>'+(i===0?'หลัก':i===1?'รอง':'มีด')+'<b>'+nm+' · '+am+'</b></div>'});if($('slots').dataset.h!==sl){$('slots').innerHTML=sl;$('slots').dataset.h=sl}
 let md='';Object.keys(MEDS).forEach(k=>{const need=medNeed(p,k);md+='<button data-k="'+k+'" title="'+MEDN[k][0]+': '+MEDN[k][1]+'" class="'+(need?'need ':'')+(p.med[k]<=0?'z':'')+'"><kbd>'+MEDS[k].k+'</kbd>'+svgi(k,16)+' <b>'+p.med[k]+'</b></button>'});if(MS._m!==md){$('meds').innerHTML=md;MS._m=md}
 const gr=p.gr,fcd=gr.fu.cd>=900?'—':gr.fu.cd>0?Math.ceil(gr.fu.cd)+'s':'พร้อม';const gh='<span class="gdb '+(gr.le.n<=0?'cd':'')+'"><kbd>G</kbd>'+svgi(gr.le.k in LE?gr.le.k:'frag',17)+' <b>'+gr.le.n+'</b></span><span class="gdb '+(gr.ta.n<=0?'cd':'')+'"><kbd>T</kbd>'+svgi(gr.ta.k in TA?gr.ta.k:'flash',17)+' <b>'+gr.ta.n+'</b></span><span class="gdb '+(gr.fu.ch<=0||gr.fu.cd>0?'cd':'')+'"><kbd>F</kbd>'+svgi(gr.fu.k,17)+' <b>'+fcd+'</b></span>';if(MS._g!==gh){$('gd').innerHTML=gh;MS._g=gh}
 const ph=PERKS.map((L,i)=>{const pk=L.find(q=>q[0]===p.pk[i]);const on=MS.G.t>=UNL[i];return '<i class="'+(on?'on':'')+'">'+(pk?pico(pk[0],20,on?'active':'locked',{unlocked:on&&MS.G.t-UNL[i]<1.5&&UNL[i]>0}):'')+(pk?pk[1]:'—')+(on?'':' · '+Math.ceil(UNL[i]-MS.G.t)+'s')+'</i>'}).join('');if(MS._p!==ph){$('perks').innerHTML=ph;MS._p=ph}
 const mv=hyp(p.vx,p.vy)>20&&!has(p,'gungho');const kr=cv.getBoundingClientRect(),sc2=kr.width/MS.VW;
 let tx,ty,lk=false;if(MS.touch||(opt.dlock&&MS.G.lockT&&!MS.G.lockT.dead)){const L=MS.G.lockT&&!MS.G.lockT.dead&&MS.G.lockT.vis?MS.G.lockT:null;lk=!!L;tx=L?L.x:p.x+Math.cos(p.ang)*170;ty=L?L.y:p.y+Math.sin(p.ang)*170}else{tx=mouse.x;ty=mouse.y}
 const dist=hyp(tx-p.x,ty-p.y),spr=g.melee?0:((w.spr||.05)*(mv?1.7:1)*(has(p,'steady')?.75:1)*(p.st.fx?1.4:1)*(p.st.pn>0?1.2:1)+p.rec+bloomOf(p)),gT=g.melee?9:clamp(spr*dist*sc2+7,8,48);MS.XG+=(gT-MS.XG)*.35;
 xh.style.transform='translate('+((tx-cam.x)*sc2)+'px,'+((ty-cam.y)*sc2)+'px)';const is=xh.children;
 is[0].style.transform='translateY('+(-MS.XG-4)+'px)';is[1].style.transform='translateY('+(MS.XG+4)+'px)';is[2].style.transform='rotate(90deg) translateY('+(-MS.XG-4)+'px)';is[3].style.transform='rotate(90deg) translateY('+(MS.XG+4)+'px)';
 xh.classList.toggle('rl',p.rl>0||p.sw>0||!!p.use);xh.classList.toggle('lk',lk);xh.style.opacity=(MS.touch&&!lk&&!TOUCH.drag)?.4:1;
 if(MS.touch){const near=MS.G.drops.some(d=>hyp(d.x-p.x,d.y-p.y)<34);$('tE').style.display=near?'grid':'none';$('tZ').style.display=(['sn','mk'].includes(w.c))?'grid':'none';if(!['sn','mk'].includes(w.c)&&TOUCH.zoom){TOUCH.zoom=0;$('tZ').classList.remove('on')}}}
export function hudApply(){document.documentElement.style.setProperty('--hs',HUDP.s);document.documentElement.style.setProperty('--ho',HUDP.o);const a=$('pHs'),b=$('pHo');if(a)a.textContent='🎛 ขนาดปุ่มทัช '+Math.round(HUDP.s*100)+'%';if(b)b.textContent='👁 ความเข้มปุ่มทัช '+Math.round(HUDP.o*100)+'%';try{localStorage.setItem('rlm_hud',JSON.stringify(HUDP))}catch(_){}}
export function hudCyc(k,L){const i=L.indexOf(HUDP[k]);HUDP[k]=L[(i+1)%L.length];hudApply()}
export function medNeed(p,k){return !!((k==='band'&&p.st.lb)||(k==='tq'&&p.st.hb)||(k==='splint'&&p.st.fx)||(k==='pain'&&p.st.pn>0)||(k==='ifak'&&p.hp<p.mhp*.6))}
export function medWhy(p,k){if(p.use)return 'กำลังใช้ไอเท็มอยู่';if(p.med[k]<=0)return 'หมดแล้ว · '+MEDN[k][0];if(k==='tq')return 'ไม่มีเลือดไหลหนัก';if(k==='splint')return 'กระดูกไม่หัก';if(k==='pain')return p.st.pnI>0?'ยาแก้ปวดยังออกฤทธิ์อยู่':'ไม่ได้ปวด';if(k==='band'||k==='ifak')return 'HP เต็มและไม่มีเลือดไหล';return 'ใช้ไม่ได้ตอนนี้'}
export function wheelDesc(){const p=MS.G.p;const k=WH.hov;let h;
 if(k&&k!=='auto'){const M=MEDS[k];h='<b>'+MEDN[k][0]+' ×'+p.med[k]+'</b>'+MEDN[k][1]+' · ใช้ '+(M.t*(has(p,'medic')?.65:1)).toFixed(1)+' วิ'+(medNeed(p,k)?' <span style="color:var(--a)">· จำเป็นตอนนี้</span>':'')}
 else if(k==='auto')h='<b>รักษาอัตโนมัติ</b>เลือกไอเท็มให้เองตามอาการที่หนักที่สุด';
 else{const c=[];if(p.st.hb)c.push('เลือดไหลหนัก');else if(p.st.lb)c.push('เลือดไหลเบา');if(p.st.fx)c.push('กระดูกหัก');if(p.st.pn>0)c.push('ปวด');h='<b>'+(c.length?'อาการ: '+c.join(' · '):'ร่างกายปกติ · HP '+Math.ceil(p.hp))+'</b>'+(MS.touch?'แตะไอเท็มเพื่อใช้ · แตะตรงกลาง = รักษาอัตโนมัติ · แตะนอกวงเพื่อปิด':'เลื่อนเมาส์เลือก แล้วปล่อยปุ่ม H/C · แตะเร็ว ๆ = อัตโนมัติ')}
 return h}
export function wheelBuild(){const p=MS.G.p;const R=190,r=80,pol=(rad,deg)=>[Math.cos(deg*Math.PI/180)*rad,Math.sin(deg*Math.PI/180)*rad];let h='';
 MEDORD.forEach((k,i)=>{const a0=-126+72*i+1.5,a1=a0+69,o0=pol(R,a0),o1=pol(R,a1),i1=pol(r,a1),i0=pol(r,a0);
  const cls='ws'+(medNeed(p,k)?' need':'')+(p.med[k]<=0?' zero':'')+(WH.hov===k?' hov':'');
  h+='<path class="'+cls+'" data-k="'+k+'" d="M'+o0[0].toFixed(1)+' '+o0[1].toFixed(1)+'A'+R+' '+R+' 0 0 1 '+o1[0].toFixed(1)+' '+o1[1].toFixed(1)+'L'+i1[0].toFixed(1)+' '+i1[1].toFixed(1)+'A'+r+' '+r+' 0 0 0 '+i0[0].toFixed(1)+' '+i0[1].toFixed(1)+'Z"/>';
  const m=pol(135,a0+34.5);h+='<svg class="ws-ic" x="'+(m[0]-24).toFixed(1)+'" y="'+(m[1]-38).toFixed(1)+'" width="48" height="48" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+IC[k]+'</svg><text class="wt" x="'+m[0].toFixed(1)+'" y="'+(m[1]+22).toFixed(1)+'">'+MEDN[k][0]+'</text><text class="wn" x="'+(m[0]+30).toFixed(1)+'" y="'+(m[1]-26).toFixed(1)+'">×'+p.med[k]+'</text>'});
 h+='<circle class="wc'+(WH.hov==='auto'?' hov':'')+'" data-k="auto" r="68"/><text class="wt" y="-4">รักษา</text><text class="wt wsub" y="17">อัตโนมัติ</text>';
 $('wsvg').innerHTML=h;$('wdesc').innerHTML=wheelDesc()}
export function wheelOpen(byKey){if(!MS.G||MS.G.over||MS.G.p.dead||WH.on)return;WH.on=1;WH.hov=null;WH.lb=performance.now();$('wheel').classList.add('on');wheelBuild()}
export function wheelClose(){WH.on=0;WH.key=null;$('wheel').classList.remove('on')}
export function wheelPick(k){const p=MS.G.p;if(k==='auto'){if(!autoTreat(p))alertT('ไม่มีอะไรต้องรักษา')}else if(!startUse(p,k))alertT(medWhy(p,k));wheelClose()}
export function wheelAt(e){const r=$('wsvg').getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=hyp(dx,dy)/(r.width/400);if(d<68)return 'auto';if(d>200)return null;const deg=Math.atan2(dy,dx)*180/Math.PI;return MEDORD[Math.floor(((deg+126+720)%360)/72)]}
/* ================= screens ================= */
export function drawPerks(){const c=$('pcols');c.innerHTML='';PERKS.forEach((L,si)=>{const col=document.createElement('div');col.className='pcol';col.innerHTML='<h3>ช่อง '+(si+1)+'<small>'+(si?'ปลดล็อกที่ '+Math.floor(UNL[si]/60)+':'+String(UNL[si]%60).padStart(2,'0'):'ใช้ทันที')+'</small></h3>';L.forEach(([k,n,d])=>{const b=document.createElement('button');b.className='pk'+(MS.PICKS[si]===k?' on':'');b.innerHTML=pico(k,40,MS.PICKS[si]===k?'selected':'default')+'<span><b>'+n+'</b><small>'+d+'</small></span>';b.onclick=()=>{MS.PICKS[si]=k;try{localStorage.setItem('rlmPerks',JSON.stringify(MS.PICKS))}catch(e){}drawPerks()};col.appendChild(b)});c.appendChild(col)})}
export function showPerks(){$('u2').textContent='0:45';$('u3').textContent='1:40';drawPerks();$('sPk').classList.add('on');if(MS.touch)$('kh').style.display='none'}
export const pOpen=()=>{if(!MS.G||MS.G.over||$('sPk').className.indexOf('on')>=0||$('sEnd').className.indexOf('on')>=0)return;if(typeof WH!=='undefined'&&WH.on)wheelClose();for(const k in keys)keys[k]=0;mouse.down=0;mouse.rmb=0;try{TOUCH.fire=0}catch(e){}$('sPs').classList.add('on')};
export const pClose=()=>$('sPs').classList.remove('on');
