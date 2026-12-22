/* Realism native simulation. Objective display and the buy menu (page elements). Reads the match state; the rules are in ObjectiveSystem. */
import { MS } from './state.js';
import { feed } from './HudSystem.js';
import { buyDo, ownGun } from './ObjectiveSystem.js';
import { snd } from './SoundSystem.js';
import { gun } from './WeaponSystem.js';
import { bar } from './WorldSystem.js';
import { D, GCN, GGL, GP, MODEN, SHOP } from './data.js';
import { on } from './events.js';
import { $, K } from './util.js';

export function modeHud(){const M=MS.G.mode;$('mode').textContent='OPERATION · '+MODEN[M];$('lim').textContent=M==='tdm'?'ถึง '+MS.G.lim+' คิล':M==='dom'||M==='hp'?'ถึง '+MS.G.lim+' แต้ม':M==='kc'?'ถึง '+MS.G.lim+' ป้าย':M==='gg'?'ไต่ '+MS.G.lim+' ขั้น':M==='ffa'?'ถึง '+MS.G.lim+' คิล':M==='ls'?'ไม่จำกัด · ตายคือจบ':'ชนะ '+MS.G.lim+' รอบ';
 const mp=(MS.MAPD&&MS.MAPD.n)||'';feed(MODEN[M]+' · แผนที่ '+mp)}
export function buyUI(){const e=$('buy'),S=MS.G&&MS.G.sd,p=MS.G&&MS.G.p;if(!e)return;if(!S||!S.buy||S.frz<=0){e.classList.remove('on');return}
 e.classList.add('on');const og=ownGun(p),cur=p.buy.gun;if(!MS.buyCls)MS.buyCls=og?og.cls:'smg';
 const btn=(k,ic,n,d,pr,dis,on)=>'<button class="it'+(on?' own':'')+'" data-b="'+k+'"'+(dis?' disabled':'')+'><i>'+ic+'</i><span><b>'+n+'</b><small>'+d+'</small></span><em>'+(pr?'$'+pr:'✓')+'</em></button>';
 let body='';
 if(MS.buyTab==='gun'){
  body+='<div class="bn">อาวุธตอนนี้: '+(cur?cur.n+' ('+GCN[cur.cls]+')':'ปืนพกเท่านั้น')+(cur?' · ขายคืนครึ่งราคาถ้าเปลี่ยน':'')+'</div>';
  if(og)body+='<div class="bi">'+btn('w:own','⭐','ปืนหลักในชุดของคุณ',og.n+' + ตัวเสริม',og.price,(p.cash||0)<og.price||(cur&&cur.p===og.p),cur&&cur.p===og.p)+'</div>';
  body+='<div class="bt2">'+Object.keys(GP).map(c=>'<button data-c="'+c+'" class="'+(c===MS.buyCls?'on':'')+'">'+GCN[c]+' $'+GP[c]+'</button>').join('')+'</div><div class="bw">'+
   D.WP.map((w,i)=>w[2]===MS.buyCls?btn('w:'+i,'🔫',w[0],'ดาเมจ '+w[4]+' · '+w[5]+' rpm · แม็ก '+w[6],GP[MS.buyCls],(p.cash||0)<GP[MS.buyCls]||(cur&&cur.p===K(w)),cur&&cur.p===K(w)):'').join('')+'</div>'}
 else body='<div class="bi">'+SHOP.filter(it=>it.t===MS.buyTab).map(it=>btn(it.k,it.ic,it.n,it.d,it.p,(p.cash||0)<it.p||!it.ok(p),0)).join('')+'</div>';
 e.innerHTML='<div class="bh"><b>ช่วงซื้อของ · <span id="buyT">'+Math.ceil(S.frz)+'</span> วิ</b><span class="bc">$'+(p.cash||0)+'</span></div><div class="bt2 tabs">'+[['gun','🔫 อาวุธ'],['eq','🛡️ อุปกรณ์'],['med','🩹 การแพทย์']].map(t=>'<button data-t="'+t[0]+'" class="'+(t[0]===MS.buyTab?'on':'')+'">'+t[1]+'</button>').join('')+'</div>'+body+'<button class="bg" id="buyGo">พร้อมแล้ว ▶</button>';
 const sc=e.querySelector('.bw');if(sc&&buyUI.sc)sc.scrollTop=buyUI.sc;
 e.querySelectorAll('[data-t]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();MS.buyTab=b.dataset.t;buyUI.sc=0;buyUI()});
 e.querySelectorAll('[data-c]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();MS.buyCls=b.dataset.c;buyUI.sc=0;buyUI()});
 e.querySelectorAll('[data-b]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();const w=e.querySelector('.bw');buyUI.sc=w?w.scrollTop:0;if(buyDo(p,b.dataset.b)){snd('buy',1);buyUI()}});$('buyGo').onclick=ev=>{ev.stopPropagation();S.frz=Math.min(S.frz,.5)}}
export function objHud(){const e=$('obj');if(!e)return;const M=MS.G.mode,S=MS.G.sd;let t='';
 if(M==='dom')t=MS.G.ob.pts.map(p=>'<b class="'+(p.o===0?'a':p.o===1?'b':'')+'">'+p.n+'</b>').join(' ');
 else if(M==='hp')t='จุด <b>'+MS.G.ob.pts[MS.G.ob.cur].n+'</b> · ย้ายใน '+Math.ceil(MS.G.ob.rot)+' วิ';
 else if(M==='kc')t='ป้ายบนพื้น <b>'+MS.G.tags.length+'</b>';
 else if(M==='gg')t='อาวุธ <b>'+((MS.G.p.ggi||0)+1)+'/'+GGL.length+'</b> · '+gun(MS.G.p).s.n+' · อันดับ '+([...MS.G.acts].sort((x,y)=>(y.ggi||0)-(x.ggi||0)).indexOf(MS.G.p)+1)+'/'+MS.G.acts.length;
 else if(M==='ffa'){const L=[...MS.G.acts].sort((x,y)=>y.k-x.k);t='อันดับ <b>'+(L.indexOf(MS.G.p)+1)+'/'+MS.G.acts.length+'</b> · คุณ <b class="a">'+MS.G.p.k+'</b> · นำ <b class="b">'+L[0].k+'</b>/'+MS.G.lim}
 else if(M==='ls')t='ฆ่าได้ <b class="a">'+MS.G.p.k+'</b> คน · ศัตรูคนที่ '+((MS.G.lsK||0)+1)+' · HP ศัตรู '+Math.round((MS.G.acts.find(x=>x!==MS.G.p)||{hp:0}).hp);
 else if(S){const al=[0,1].map(x=>MS.G.acts.filter(a=>a.team===x&&!a.dead).length);t='รอบ '+S.r+' · '+(M==='sd'?(S.att===MS.G.p.team?'<span class="rl at">⚔ ฝ่ายบุก</span>':'<span class="rl df">🛡 ฝ่ายรับ</span>')+' · ':'')+'<b class="a">'+al[0]+'</b>v<b class="b">'+al[1]+'</b> · '+Math.max(0,Math.ceil(S.t))+' วิ';
  if(S.frz>0)t+=S.buy?' · ช่วงซื้อ '+Math.ceil(S.frz)+' วิ':' · เตรียมตัว';else if(M==='sd'){if(S.bomb)t+=' · 💣 '+Math.ceil(S.bomb.t)+' วิ'+(S.df>0?' · ถอด '+bar(S.df/6):'');else if(S.pl>0)t+=' · วาง '+bar(S.pl/4)}}
 if(t!==MS._ob){MS._ob=t;e.innerHTML=t}}
