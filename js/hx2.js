
/* ---------- 👁️ he.exe part 2 · Count Again (main-menu ARG) ---------- */
const P2_REL=Date.parse('2026-11-30T00:00:00+07:00'),P2_DAY=864e5;
function p2S(){try{return JSON.parse(localStorage.getItem('p2')||'{}')||{}}catch(e){return {}}}
function p2W(s){try{localStorage.setItem('p2',JSON.stringify(s))}catch(e){}}
function p2Beta(){try{return localStorage.getItem('p2Beta')==='1'}catch(e){return false}}
function p2Part1(){try{return (hxProg().n||0)>=6||n51On()}catch(e){return false}}
function p2Eligible(){if(p2Beta())return true;if(Date.now()<P2_REL)return false;const s=p2S();return !!s.code||p2Part1()}
function p2Fast(){const s=p2S();return p2Beta()||s.replay}
function p2Act(){const s=p2S();if(!p2Eligible())return 0;if(!s.act){s.act=1;p2W(s)}if(s.act>5)return 0;if(!p2Fast()&&s.t&&Date.now()<s.t+P2_DAY)return 0;return s.act}
function p2Solve(k){const s=p2S();if(s.act!==k)return;s.act=k+1;s.t=Date.now();p2W(s);p2Hum()}
function p2Me(){try{return hxMe()}catch(e){return PEOPLE[0]}}
const P2_PAC='พชร เพชรโชติ',P2_ITT='อิทธิพัทธ์ ธีราวัฒนานนท์';
/* styles */
(function(){const st=document.createElement('style');st.textContent=`
.p2t{flex:0 0 auto;margin-right:10px;width:66px;padding:0;border:none;background:none;cursor:pointer;font:inherit;color:#2a1a1e;text-align:center;vertical-align:top}
.p2t .ti{position:relative;display:block;width:66px;height:82px;border-radius:10px;overflow:hidden;border:2px solid #fff;box-shadow:0 3px 10px rgba(40,20,30,.18);background:#050505}
.p2t img,.p2t canvas{width:100%;height:100%;object-fit:cover;object-position:50% 18%;display:block}
.p2t .tn{display:block;font-size:11.5px;margin-top:4px;white-space:nowrap;overflow:hidden;filter:blur(2.2px)}
.p2t.sil .tn{filter:none;letter-spacing:.2em}
.p2t .sh{position:absolute;inset:0;background:radial-gradient(circle at 50% 35%,transparent 30%,rgba(0,0,0,.65))}
.thumb.p2mask .ti{transform:translate(2px,-3px) rotate(-2deg);outline:2px solid #f5f0e6;outline-offset:-4px;box-shadow:4px 6px 10px rgba(0,0,0,.35)}
.thumb.p2mask .ti::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,.18),transparent 40%);pointer-events:none}
.p2-ov{position:fixed;inset:0;z-index:100005;background:rgba(3,3,5,.94);color:#e7e5e4;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;font:500 16px/1.7 ui-monospace,Menlo,monospace;text-align:center}
.p2-ov p{max-width:340px;margin:0 0 14px;white-space:pre-wrap}
.p2-ov .q{color:#a8a29e;font-size:13px}
.p2-ov button{margin:6px;padding:11px 18px;border-radius:10px;border:1px solid #57534e;background:#1c1917;color:#f5f5f4;font:inherit}
.p2-ov .dots{position:fixed;left:50%;top:45%;transform:translate(-50%,-50%);font-size:28px;letter-spacing:.5em}
.p2-hook{position:fixed;left:10px;bottom:62px;z-index:60;background:rgba(10,8,8,.86);color:#e7e5e4;border-radius:12px;padding:6px 10px;font:600 13px ui-monospace,monospace;letter-spacing:.1em}
.p2-roll{display:grid;grid-template-columns:repeat(8,1fr);gap:4px;max-width:360px;margin:0 auto 14px}
.p2-roll img,.p2-roll canvas{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 18%;border-radius:4px;filter:grayscale(.4)}
.p2-line{font-size:22px;letter-spacing:.25em;min-height:34px;border-bottom:2px solid #78716c;padding:2px 10px;margin-bottom:12px}
.p2-line .w{color:#ef4444}
.p2-keys{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;max-width:330px}
.p2-keys button{min-width:38px;padding:10px 0;margin:0}
.p2-ep{display:flex;align-items:center;gap:10px;margin:8px 12px 0;padding:8px;border-radius:14px;background:#1c1917;color:#f5f5f4}
.p2-ep img{width:92px;border-radius:8px}
.p2-ep small{display:block;color:#a8a29e}
@media (prefers-reduced-motion:reduce){.thumb.p2mask .ti{transform:none}}`;document.head.appendChild(st)})();
/* overlay helper: typed lines, then buttons */
function p2Say(lines,btns,opt={}){return new Promise(res=>{const o=document.createElement('div');o.className='p2-ov';o.setAttribute('role','dialog');document.body.appendChild(o);
 const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;let i=0,done=false;const ps=lines.map(l=>{const p=document.createElement('p');if(l.q)p.className='q';o.appendChild(p);return [p,l.t||l]});
 const finish=()=>{if(done)return;done=true;ps.forEach(([p,t])=>p.textContent=t);const bs=btns||[['continue',null]];bs.forEach(([lab,v])=>{const b=document.createElement('button');b.type='button';b.textContent=lab;b.onclick=e=>{e.stopPropagation();o.remove();res(v)};o.appendChild(b)})};
 if(RM){finish();return}let li=0,ci=0;const ty=()=>{if(done)return;if(li>=ps.length){finish();return}const [p,t]=ps[li];if(ci<=t.length){p.textContent=t.slice(0,ci++);setTimeout(ty,opt.spd||38)}else{li++;ci=0;setTimeout(ty,420)}};ty();o.addEventListener('click',()=>finish())})}
/* audio: hum + knock */
let P2A=null;function p2Ctx(){if(!P2A){try{P2A=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}return P2A}
function p2Knock(){const c=p2Ctx();if(!c)return;[0,.0].forEach(()=>{});const o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.value=95;g.gain.setValueAtTime(.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(.5,c.currentTime+.01);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.22);o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+.25)}
let P2H=null;function p2Hum(){const a=p2Act(),c=P2A;if(!c)return;if(P2H){P2H.o.stop();P2H=null}if(!a)return;const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=[0,72,64,56,48,40][a];g.gain.value=.012+a*.004;o.connect(g).connect(c.destination);o.start();P2H={o,g}}
addEventListener('pointerdown',()=>{if(!p2Act())return;const c=p2Ctx();if(c&&c.state==='suspended')c.resume();if(!P2H)p2Hum()},{capture:true});
/* tab title */
document.addEventListener('visibilitychange',()=>{if(!p2Act())return;if(document.hidden){p2Title=document.title;document.title=Math.random()<.5?"don't go.":'count me.'}else if(p2Title){document.title=p2Title}});let p2Title=null;
/* tilt: eyes follow the phone */
let p2TiltOn=false;function p2Tilt(){if(p2TiltOn)return;p2TiltOn=true;const go=()=>addEventListener('deviceorientation',e=>{if(!p2Act())return;const x=Math.max(-1,Math.min(1,(e.gamma||0)/30)),y=Math.max(-1,Math.min(1,((e.beta||45)-45)/30));document.querySelectorAll('.p2t img,.thumb.p2mask img').forEach(im=>im.style.objectPosition=`calc(50% + ${(x*3).toFixed(1)}px) calc(18% + ${(y*3).toFixed(1)}px)`)});try{if(typeof DeviceOrientationEvent!=='undefined'&&DeviceOrientationEvent.requestPermission)DeviceOrientationEvent.requestPermission().then(r=>{if(r==='granted')go()}).catch(()=>{});else go()}catch(e){}}
/* fake thumbs in the strip */
function p2Thumb(id,img,name,cls){const tr=document.getElementById('track');if(!tr)return null;let b=tr.querySelector('#'+id);if(b)return b;b=document.createElement('button');b.type='button';b.id=id;b.className='p2t '+(cls||'');b.innerHTML='<span class="ti"></span><span class="tn"></span>';const ti=b.querySelector('.ti');if(img){const im=document.createElement('img');im.src=img;im.alt='';im.draggable=false;ti.appendChild(im)}const sh=document.createElement('span');sh.className='sh';ti.appendChild(sh);b.querySelector('.tn').textContent=name;const k=Math.min(tr.children.length,3+Math.floor(Math.random()*4));tr.insertBefore(b,tr.children[k]||null);return b}
function p2Sil(b){const ti=b.querySelector('.ti');ti.innerHTML='';const c=document.createElement('canvas');c.width=66;c.height=82;const x=c.getContext('2d');x.fillStyle='#050505';x.fillRect(0,0,66,82);x.fillStyle='#0d0d0d';x.beginPath();x.ellipse(33,34,16,19,0,0,6.3);x.fill();x.fillRect(12,56,42,30);x.fillStyle='#fff';x.fillRect(26,32,3,3);x.fillRect(37,32,3,3);ti.appendChild(c);b.classList.add('sil');b.querySelector('.tn').textContent='—'}
/* ACT 1 */
let p2Tap=0;
function p2A1(){const me=p2Me(),b=p2Thumb('p2a1',me&&me.img,me?me.name.split(' ')[0]:'?');if(!b||b.dataset.w)return;b.dataset.w=1;
 b.onclick=async e=>{e.stopPropagation();p2Tilt();p2Tap++;if(p2Tap===1){await p2Say(['just borrowing it.'],[['...',1]]);return}if(p2Tap<3){b.querySelector('img')&&(b.querySelector('img').style.filter='grayscale(1) contrast(1.4)');return}
  const o=document.createElement('div');o.className='p2-ov';o.innerHTML='<div class="dots">●&nbsp;●</div>';document.body.appendChild(o);setTimeout(()=>o.remove(),90);
  setTimeout(async()=>{p2Sil(b);await p2Say(['ACADEMIC —\nMUSCLE —\nMILITARY —\nSOCIAL —\nWORKSKILL —',{t:'OVERALL ?',q:1}],[['...',1]],{spd:20});await p2Say(['no face, no count.']);p2Solve(1)},300)}}
addEventListener('pointerdown',()=>{if(p2Act()!==1)return;setTimeout(()=>{const im=document.querySelector('#p2a1 img');if(im){im.style.opacity='0';setTimeout(()=>im.style.opacity='',110)}},500)},true);
/* ACT 2 */
const P2_NOTES={sh:['photo day.','I stood at the edge.','they said "squeeze in."','nobody moved.'],kn:['a drawing in the back of a notebook:','a knight in black armour.',{t:'"if I\'m strong enough, will anyone see me?"',q:1}],fa:['"I don\'t need to be first."','"I just want someone to call my name."']};
function p2A2(){const s=p2S();s.n2=s.n2||{};const f=[['sh',(RGP.find(p=>p.name===P2_PAC)||{}).img,'Shadow'],['kn',typeof SUPER!=='undefined'&&SUPER.img,'Knight'],['fa',typeof FARM!=='undefined'&&FARM.img,'Farmer']];
 f.forEach(([k,img,n])=>{if(s.n2[k])return;const b=p2Thumb('p2a2'+k,img,n);if(!b||b.dataset.w)return;b.dataset.w=1;b.onclick=async e=>{e.stopPropagation();await p2Say(P2_NOTES[k]);const S=p2S();S.n2=S.n2||{};S.n2[k]=1;p2W(S);b.remove();if(S.n2.sh&&S.n2.kn&&S.n2.fa){await p2Say(['the roster said '+hxN()+'.','his name was never written on the list.',{t:'I tried being everything.',q:1}]);p2Solve(2)}}})}
/* ACT 3 */
function p2Masks(){const s=p2S();if(!s.m3){const pool=PEOPLE.filter(p=>p.name!==P2_PAC&&p.name!==P2_ITT).map(p=>p.i);s.m3=rgShuf(pool.slice()).slice(0,5);s.r3=0;p2W(s)}return s}
function p2A3(){const s=p2Masks();document.querySelectorAll('#track .thumb').forEach(t=>t.classList.toggle('p2mask',s.m3.includes(+t.dataset.i)));let h=document.querySelector('.p2-hook');if(!h){h=document.createElement('div');h.className='p2-hook';h.setAttribute('aria-label','masks');document.body.appendChild(h)}h.textContent='🪝 '+'🎭'.repeat(s.m3.length)+'·'.repeat(s.r3||0)}
document.addEventListener('click',async e=>{if(p2Act()!==3)return;const t=e.target.closest&&e.target.closest('.thumb.p2mask');if(!t)return;const s=p2S(),i=+t.dataset.i;if(!s.m3||!s.m3.includes(i))return;
 if(s.m3.length===1){const v=await p2Say(['if you return them all, I\'ll disappear.'],[['return it','r'],['leave it','l']]);const S=p2S();S.kept=v==='l'?1:0;if(v==='r'){S.m3=[];S.r3=5}p2W(S);document.querySelector('.p2-hook')&&document.querySelector('.p2-hook').remove();document.querySelectorAll('.p2mask').forEach(x=>x.classList.remove('p2mask'));await p2Say(['every card here is a mask he could wear.',{t:v==='l'?'one mask stays on its hook.':'the hooks are empty.',q:1}]);p2Solve(3);return}
 s.m3=s.m3.filter(x=>x!==i);s.r3=(s.r3||0)+1;p2W(s);t.classList.remove('p2mask');p2A3();if(s.r3===1)p2Say(['a mask, printed from a card photo.','you put it back on its hook.']);},true);
/* ACT 4 */
const P2_ITTN=['"I check the door every night."','"there was a knock that night. I thought it was the music."','"I\'m the loudest one in our class. I never listened for the quiet ones."'];
function p2A4(){const s=p2S();const it=RGP.find(p=>p.name===P2_ITT);if(!s.n4){const b=p2Thumb('p2a4',it&&it.img,'Ittiphat 📝');if(b&&!b.dataset.w){b.dataset.w=1;b.querySelector('.tn').style.filter='none';b.onclick=async e=>{e.stopPropagation();await p2Say(P2_ITTN);const S=p2S();S.n4=1;p2W(S);b.remove()}}return}
 if(s.k4&&!p2Fast()&&Date.now()<s.k4+P2_DAY)return;if(p2A4.armed)return;p2A4.armed=1;let idle=0;const iv=setInterval(()=>{if(p2Act()!==4){clearInterval(iv);return}if(document.hidden||document.querySelector('.p2-ov,.hx,.arena:not([hidden])'))return;idle++;if(idle<6)return;clearInterval(iv);p2KnockScene()},1000);addEventListener('pointerdown',()=>{idle=0},true)}
async function p2KnockScene(){const o=document.createElement('div');o.className='p2-ov';o.style.background='rgba(0,0,0,.8)';o.innerHTML='<p class="q">·</p>';document.body.appendChild(o);p2Knock();
 const b=document.createElement('button');b.type='button';b.textContent="I'm here";b.style.transition='opacity 5s linear';o.appendChild(b);requestAnimationFrame(()=>requestAnimationFrame(()=>b.style.opacity='0'));
 let ok=false;b.onclick=e=>{e.stopPropagation();ok=true};setTimeout(async()=>{o.remove();p2A4.armed=0;if(ok){await p2Say(['the knock was Pachara saying "here."','the loudest one didn\'t hear the quietest one.',{t:'heard.',q:1}]);p2Solve(4)}else{const s=p2S();s.k4=Date.now();p2W(s)}},5200)}
/* FINALE */
async function p2Finale(replay){const o=document.createElement('div');o.className='p2-ov';o.style.justifyContent='flex-start';o.style.overflow='auto';document.body.appendChild(o);
 const roll=document.createElement('div');roll.className='p2-roll';o.appendChild(roll);const L=PEOPLE.filter(p=>!p.npc);L.forEach((p,k)=>{let el;if(p.name===P2_PAC||p.name===P2_ITT){el=document.createElement('img');el.src=p.img}else{el=document.createElement('canvas');el.width=60;el.height=75;const im=hfImg(p),dr=()=>{try{uncDraw(el,im,UNC_K[k%UNC_K.length],.8,UNC_S[k%UNC_S.length])}catch(e){}};hfOk(im)?dr():im.addEventListener('load',dr,{once:true})}roll.appendChild(el)});
 const cnt=document.createElement('p');o.appendChild(cnt);const say=t=>{try{const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.8;speechSynthesis.speak(u)}catch(e){}};
 for(const n of [hxN()-2,hxN()-1,hxN()].map(String)){cnt.textContent='...'+n;say(n);await new Promise(r=>setTimeout(r,900))}
 cnt.textContent=(hxN()+1)+'. ';const line=document.createElement('div');line.className='p2-line';o.appendChild(line);const hint=document.createElement('p');hint.className='q';hint.textContent='write his name.';o.appendChild(hint);
 const T='PACHARA';let typed='',junk='',last=Date.now(),fin=false;const draw=()=>{line.innerHTML='';const a=document.createElement('span');a.textContent=typed;const w=document.createElement('span');w.className='w';w.textContent=junk;line.append(a,w)};draw();
 const keys=document.createElement('div');keys.className='p2-keys';o.appendChild(keys);rgShuf('ACDEHIKNOPRSTU'.split('')).concat(['⌫']).forEach(ch=>{const b=document.createElement('button');b.type='button';b.textContent=ch;b.onclick=()=>{if(fin)return;last=Date.now();if(ch==='⌫'){if(junk)junk=junk.slice(0,-1);else typed=typed.slice(0,-1)}else if(!junk&&T[typed.length]===ch)typed+=ch;else junk+=ch;draw();if(typed===T)end()};keys.appendChild(b)});
 const eraser=setInterval(()=>{if(fin)return;if(Date.now()-last>30000&&!typed){end('C');return}if(typed.length&&Math.random()<.3){junk+=rgPick('XQZ#▮'.split(''));draw()}},1300);
 async function end(force){if(fin)return;fin=true;clearInterval(eraser);o.remove();const s=p2S(),E=force||(s.kept?'B':'A');
  if(E==='C'){await p2Say(['he stops writing too.','he sits in the empty line.',{t:"it's okay. I'm used to it.",q:1}],[['count again',1]]);return}
  say(String(hxN()+1));if(E==='A'){await p2Say(['...'+hxN()+', '+(hxN()+1)+'. All present.','Ittiphat is waiting outside the storage room door.','he hands Pachara the tape. Pachara laughs.',{t:'count me too.',q:1}]);}else{await p2Say(['...'+hxN()+', '+(hxN()+1)+'. All present.','but one mask is still on its hook.',{t:"there's still one more.",q:1}])}
  const S=p2S();S.act=6;S.ending=E;S.doneAt=Date.now();delete S.replay;p2W(S);if(E==='A'){try{localStorage.setItem('hxEx','1')}catch(e){}}if(P2H){P2H.o.stop();P2H=null}document.title='PCM Game'}}
/* epilogue + pachara card line */
function p2Epi(){const s=p2S();if(s.act<5)return;try{const P=RGP.find(p=>p.name===P2_PAC);if(P&&P.notes&&!P.p2h){P.p2h=1;P.notes.cons=P.notes.cons.map(c=>c.startsWith('ถ้าไม่ใช่เพื่อน')?'heard.':c)}}catch(e){}
 if(s.ending==='A'&&Date.now()<s.doneAt+P2_DAY&&!document.getElementById('p2ep')){const d=document.createElement('div');d.id='p2ep';d.className='p2-ep';d.innerHTML='<img src="img/x08.png?v=1" alt=""><span><b>All present. '+(hxN()+1)+'/'+(hxN()+1)+'.</b><small>found you.</small></span>';const h=document.getElementById('annBan')||document.getElementById('winBan')||document.querySelector('header');h&&h.after(d)}}
/* main loop */
setInterval(()=>{if(document.hidden||!document.body.classList.contains('started'))return;p2Epi();const a=p2Act();if(!a)return;
 if(a===1){p2A1();const c=document.getElementById('count');if(c){try{c.textContent=(ALLP().filter(p=>inCat(p,cat)).length+1)+' คน'}catch(e){}}}
 if(a===2)p2A2();
 if(typeof P3!=='undefined'&&!P3.flat&&a>=3&&a<=5){p2Go3d(a);return}
 if(a===3)p2A3();if(a===4)p2A4();
 if(a===5&&!p2Finale.on&&!document.querySelector('.p2-ov,.hx,.arena:not([hidden])')){p2Finale.on=1;p2Say(['the menu is lining up.','count again.'],[['count',1]]).then(()=>p2Finale())}},900);
/* 3D acts launcher (falls back to the flat version if WebGL is missing) */
function p2Go3d(a){if(P3.busy||document.querySelector('.p2-ov,.p3,.hx,.arena:not([hidden])'))return;if(a===4){const s=p2S();if(s.k4&&!p2Fast()&&Date.now()<s.k4+P2_DAY)return}
 P3.busy=1;const L={3:[['a door you never noticed is open.','behind the dorm. the storage room.'],'go in'],4:[['a knock.','far down the hallway.'],'follow it'],5:[['the menu is lining up.','count again.'],'count']}[a];
 p2Say(L[0],[[L[1],1]]).then(async()=>{const ok=await p3Ok();if(!ok){P3.flat=1;P3.busy=0;return}try{await [p3Act3,p3Act4,p3Act5][a-3]()}catch(e){console.error(e);try{P3.st&&P3.st.end()}catch(_){}P3.st=null;P3.flat=1}P3.busy=0})}
/* blank mask: stay with it long enough and the title remembers */
setInterval(()=>{const t=document.querySelector('#stage .p2blank-t');if(!t){p2BT=0;return}p2BT=(p2BT||0)+1;if(p2BT>=34&&t.textContent==='ผู้ลืม'){p2BT=0;t.textContent='พชร';setTimeout(()=>{if(t.isConnected)t.textContent='ผู้ลืม'},1200)}},900);let p2BT=0;
/* after part 1: glitch → "I'm not done yet" → red countdown bar to part 2 */
(function(){const st=document.createElement('style');st.textContent=`
.p2-red{position:fixed;left:0;right:0;top:0;z-index:99990;display:flex;align-items:center;justify-content:center;gap:10px;height:30px;padding-top:env(safe-area-inset-top,0px);background:#7f1d1d;color:#fecaca;font:600 12.5px ui-monospace,Menlo,monospace;letter-spacing:.08em;box-shadow:0 2px 12px rgba(127,29,29,.5);cursor:pointer;border:none;width:100%}
.p2-red b{color:#fff;font-variant-numeric:tabular-nums}.p2-red i{font-style:normal;opacity:.7}
body.p2-redon{padding-top:30px}
.p2-red.tw{animation:p2tw .5s}@keyframes p2tw{30%{transform:translateX(-3px) skewX(-6deg)}60%{transform:translateX(3px)}}
.p2-gl{position:fixed;inset:0;z-index:100006;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(0,0,0,.18) 0 2px,transparent 2px 4px)}
.p2-glx{animation:p2glx 2.4s steps(12) forwards}@keyframes p2glx{0%{filter:none;transform:none}20%{filter:hue-rotate(40deg) contrast(1.3);transform:translateX(-6px) skewX(3deg)}40%{filter:grayscale(1) contrast(1.6);transform:translate(5px,-3px)}60%{filter:hue-rotate(-60deg) saturate(2);transform:skewY(-2deg)}80%{filter:grayscale(1) brightness(.6);transform:translateX(-4px)}100%{filter:grayscale(1) brightness(.25);transform:none}}
@media (prefers-reduced-motion:reduce){.p2-glx{animation:none;filter:grayscale(1) brightness(.4)}.p2-red.tw{animation:none}}`;document.head.appendChild(st)})();
function p2Tease(){if(p2Tease.on)return;const s=p2S();if(s.act||p2Beta()||Date.now()>=P2_REL||!p2Part1())return p2RedBar();let seen=false;try{seen=localStorage.getItem('p2Tease')==='1'}catch(e){}if(seen)return p2RedBar();
 if(document.querySelector('.p2-ov,.p3,.hx,.arena:not([hidden])'))return;p2Tease.on=1;try{localStorage.setItem('p2Tease','1')}catch(e){}
 const app=document.querySelector('.app')||document.body,gl=document.createElement('div');gl.className='p2-gl';document.body.appendChild(gl);app.classList.add('p2-glx');try{p2Ctx();p3Noise&&p3Noise(1.6,.18,300)}catch(e){}
 setTimeout(async()=>{gl.remove();await p2Say(['…59. all present.','you counted him.','you thought that was the end.',{t:"I'm not done yet.",q:1}],[['…',1]]);app.classList.remove('p2-glx');p2Tease.on=0;p2RedBar(true)},2500)}
function p2RedBar(anim){let b=document.getElementById('p2red');const s=p2S();const want=p2Part1()&&!s.act&&!p2Beta()&&(()=>{try{return localStorage.getItem('p2Tease')==='1'}catch(e){return false}})();
 if(!want){if(b){b.remove();document.body.classList.remove('p2-redon')}return}
 if(!b){b=document.createElement('button');b.type='button';b.id='p2red';b.className='p2-red';document.body.appendChild(b);document.body.classList.add('p2-redon');b.onclick=()=>{b.classList.remove('tw');void b.offsetWidth;b.classList.add('tw');try{p2Ctx()&&p2Knock()}catch(e){}const t=b.querySelector('i');if(t){t.textContent=['count again.','not done yet.',"there's still one more.",'he.exe part 2'][Math.floor(Math.random()*4)]}};if(anim){b.style.transform='translateY(-100%)';b.style.transition='transform .8s';requestAnimationFrame(()=>requestAnimationFrame(()=>b.style.transform=''))}}
 const left=P2_REL-Date.now();if(left<=0){b.innerHTML='👁️ <i>he.exe part 2</i> <b>[READY]</b>';return}
 const d=Math.floor(left/864e5),h=Math.floor(left%864e5/36e5),m=Math.floor(left%36e5/6e4),sec=Math.floor(left%6e4/1e3),pad=x=>String(x).padStart(2,'0');
 const t=b.querySelector('b');const txt=`${d}d ${pad(h)}:${pad(m)}:${pad(sec)}`;if(t){t.textContent=txt}else{b.innerHTML=`👁️ <i>he.exe part 2</i> <b>${txt}</b>`}}
setInterval(()=>{if(document.hidden||!document.body.classList.contains('started'))return;try{p2Tease()}catch(e){}},1000);
/* arcade replay */
function p2Replay(){const o=p2S(),s={act:5,replay:1,code:1,kept:o.kept||0};p2W(s);try{localStorage.removeItem('hxEx')}catch(e){}location.reload()}
