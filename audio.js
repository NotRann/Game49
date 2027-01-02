/* audio.js — menu/battle/season music (shuffled per open) + UI sound effects + mini music player */
(()=>{
const BLOB={menu1:'239621e4cb6fad047c3a1a7ec676e823',menu2:'18fc64685046f120b1d2f419da7ed978',menu3:'c62c86241074e5f1c080c507371c29f0',battle1:'243b132195d47a708af1c6e558ef0035',battle2:'c655ca44b8e005b1335a28e2a04ab0ae',battle3:'47f22b21a03ca183493a76454a95a750',story1:'a2ad57d831463c68bd8a6b8fc64b69ba',xmas:'4ba0ba9c10030bdb828c58d778cd6075',tap:'8e431306eab21fabc1bdf242165051e5',back:'36665784bbbba78b42c11176a5352d36',folder:'f2abe23f44775a8734eb03acc8ec9bda',locked:'325a3edc31758d9914b9d4ebd57f2396',unlock:'768cc672e1ef0277aef1b5ca887db4e2',whoosh:'70508b2989bf7f589c16b22d69b988be',shimmer:'ee053d09faa6e3bdf9e6a77ea68bd637'};
const GH=/github\.io$|^localhost$|^127\./.test(location.hostname)||location.protocol==='file:';
const src=k=>GH||!BLOB[k]?'audio/'+k+'.mp3':'/_blob/'+BLOB[k];
const POOL={menu:['menu1','menu2','menu3','menu4','menu5','menu6','menu7','menu8','menu9','menu10','menu12','menu13'],battle:['battle1','battle2','battle3','battle4','battle5','battle6','battle7','battle8','battle9','battle10','battle11'],xmas:['xmas'],story:['story1','story2','story3','story4','story5','story6'],arcade:['arcade1']};
const AV=k=>GH||!!BLOB[k];
/* files that exist but are not playable audio — never picked. story5.mp3 is a saved Google sign-in page, not an mp3:
   upload a real mp3 under that name, then delete 'story5' from this list. Tracks that fail to play are added here automatically. */
const BAD=new Set(['story5']);
/* pick up newly uploaded tracks: ask only for the NEXT number of each group (menu14, battle11 …) instead of 13 guesses per group */
if(GH){/* once a day and when the page is at rest: five questions for files that are not there. What was found is remembered */
 const day=new Date().toDateString();let F={d:'',k:[]};try{F=JSON.parse(localStorage.getItem('a49new')||'0')||F}catch(e){}const add=k=>{const g=k.replace(/\d+$/,'');if(POOL[g]&&!POOL[g].includes(k)&&!BAD.has(k))POOL[g].push(k)};F.k.forEach(add);
 const keep=()=>{F.d=day;try{localStorage.setItem('a49new',JSON.stringify(F))}catch(e){}};
 const ask=()=>{Promise.all(['menu','battle','story','xmas','arcade'].map(g=>{let n=Math.max(0,...POOL[g].map(k=>+k.slice(g.length)||0))+1;const next=()=>{const k=g+n;if(BAD.has(k)||POOL[g].includes(k)){n++;return next()}return fetch('audio/'+k+'.mp3',{method:'HEAD'}).then(r=>{if(r.ok){F.k.push(k);add(k);n++;if(n<80)return next()}}).catch(()=>{})};return next()})).then(keep)};
 if(F.d!==day){const go=()=>setTimeout(()=>window.requestIdleCallback?requestIdleCallback(ask,{timeout:6000}):ask(),9000);document.readyState==='complete'?go():addEventListener('load',go)}}
const LSa=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
let MV=+(LSa('a49vol')||.32),SV=+(LSa('a49sfxv')||.55),muted=LSa('a49pause')==='1'||LSa('a49mute')==='1',sfxOn=LSa('a49sfx')!=='0'&&LSa('a49mute')!=='1',curK='',hist=[];
let started=false,ctx=null,cur=null,last={};
let OFF=[];try{OFF=JSON.parse(LSa('a49off')||'[]')}catch(e){}const LOCK=()=>{try{return JSON.parse(LSa('a49lock')||'{}')}catch(e){return {}}};
let shuf=LSa('a49shuf')!=='0',rep=LSa('a49rep')==='1',favs=[];try{favs=JSON.parse(LSa('a49fav')||'[]')}catch(e){}
/* waveform analyser (only on http/https: same-origin audio; file:// would be silenced by the browser) */
let AC=null,AN=null,AD=null;
/* a match may ask the music to step back (arena_sound.js). A gain of its own: on an iPhone the volume of an audio element cannot be changed */let DG=null,DK=1;function duck(v){DK=v==null?1:Math.max(0,Math.min(1.5,v));if(DG)DG.gain.setTargetAtTime(DK,AC.currentTime,.35);else if(cur)cur.volume=Math.min(1,MV*DK)}
function hook(a){if(!/^https?:$/.test(location.protocol))return;try{const X=window.AudioContext||window.webkitAudioContext;if(!X)return;if(!AC){AC=new X();AN=AC.createAnalyser();AN.fftSize=128;AN.smoothingTimeConstant=.8;DG=AC.createGain();DG.gain.value=DK;AN.connect(DG);DG.connect(AC.destination);AD=new Uint8Array(AN.frequencyBinCount)}if(AC.state==='suspended')AC.resume().catch(()=>{});AC.createMediaElementSource(a).connect(AN)}catch(e){}}
const fade=(a,to,ms,done)=>{const from=a.volume,t0=performance.now();const step=()=>{const k=Math.min(1,(performance.now()-t0)/ms);a.volume=Math.max(0,Math.min(1,from+(to-from)*k));if(k<1)requestAnimationFrame(step);else done&&done()};step()};
const poolOf=c=>((c==='arcade'||c==='battle')?POOL.battle.concat(POOL.arcade):POOL[c]).filter(k=>AV(k)&&!BAD.has(k));
const pick=c=>{let P=poolOf(c);if(!P.length)P=poolOf('menu');let k;
 if(shuf){const F=P.filter(x=>favs.includes(x));k=(F.length&&Math.random()<.4)?F[Math.floor(Math.random()*F.length)]:P[Math.floor(Math.random()*P.length)];if(P.length>1&&k===last[c])k=P[(P.indexOf(k)+1)%P.length]}
 else k=P[(P.indexOf(curK)+1)%P.length];
 last[c]=k;return k};
/* a REALISM match is played without music. ARENA FPS says so itself (hold), the older REALISM is on while its frame is shown. a49rm = 1: the player wants music in the older one. The track stands still and goes on where it was */
let HOLD=false,held=null;const quiet=()=>{if(HOLD)return true;const f=document.getElementById('rlm-fr');return !!f&&LSa('a49rm')!=='1'&&f.getClientRects().length>0};
function still(){const q=quiet();if(q&&!held){held={a:cur};if(cur){const x=cur;fade(x,0,500,()=>{if(held)x.pause()})}UI()}else if(!q&&held){const x=held.a;held=null;if(x&&x===cur&&!muted&&started&&ctx===now()){x.play().then(()=>fade(x,MV,900)).catch(()=>{})}else if(started&&!muted)playCtx(now())}return q}
let fails=0;
function playCtx(c,force){if(quiet()&&!force){still();return}ctx=c;const old=cur;if(old){fade(old,0,700,()=>{old.pause()})}if(muted||!started||OFF.includes(c)){cur=null;UI();return}
 const lk=LOCK()[c],k=force||(lk&&poolOf(c).includes(lk)?lk:pick(c));if(curK&&!force)hist.push(curK);curK=k;const a=new Audio(src(k));a.volume=0;a.preload='auto';hook(a);a.onended=()=>{if(ctx===c&&cur===a)playCtx(c,rep?k:undefined)};a.play().then(()=>{fails=0;fade(a,MV,900)}).catch(e=>{if(cur!==a)return;cur=null;if(e&&e.name==='NotSupportedError'&&fails++<5){BAD.add(k);curK='';playCtx(c);return}ctx=null;UI()});cur=a;UI()}
const PG=(location.pathname.match(/(dungeon|lanewar|lastink|xmas)\.html/)||[])[1],PGC={dungeon:'battle',lanewar:'battle',lastink:'story',xmas:'xmas'}[PG];
/* one continuous battle mix: moving between the battle menu, its sub-hubs (Brawl, Card turn base, Mini Games) and the modes never switches the track */
const now=()=>{if(PGC)return PGC;if(document.body.classList.contains('tcg-open'))return 'xmas';/* ARENA FPS, menu and matches: the battle mix */if(document.getElementById('pcmAF'))return 'battle';const ar=document.getElementById('arena');if(!ar||ar.hidden)return 'menu';if(document.querySelector('#arena .nh-story'))return 'story';return 'battle'};
setInterval(()=>{if(!started)return;if(still())return;const c=now();if(c!==ctx)playCtx(c)},600);
const cache={};function sfx(k){try{if(LSa('g49hap')==='1'&&navigator.vibrate)navigator.vibrate(k==='locked'?[20,40,20]:8)}catch(e){}if(!sfxOn||!started||!BLOB[k])return;try{const b=cache[k]||(cache[k]=new Audio(src(k)));const a=b.cloneNode();a.volume=SV;a.play().catch(()=>{})}catch(e){}}
window.A49={sfx,duck,hold(v){HOLD=!!v;if(started)still()},get held(){return !!held},get ok(){return started&&sfxOn},
 get st(){return {mv:MV,sv:SV,sfx:sfxOn,muted,off:OFF.slice(),lock:LOCK(),bg:LSa('a49bg')==='1',cur:curK,ctx:ctx||now()}},
 pools(){const o={};['menu','battle','story','arcade','xmas'].forEach(c=>o[c]=poolOf(c));return o},name:k=>NM(k),
 set(k,v){if(k==='mv'){MV=v;LSa('a49vol',v);if(cur)cur.volume=v}else if(k==='sv'){SV=v;LSa('a49sfxv',v)}else if(k==='sfx'){sfxOn=v;LSa('a49sfx',v?'1':'0');LSa('a49mute','0')}
  else if(k==='muted'){muted=v;LSa('a49pause',v?'1':'0');LSa('a49mute','0');if(v){if(cur){const x=cur;fade(x,0,300,()=>x.pause());cur=null}}else{started=true;playCtx(now())}}
  else if(k==='off'){OFF=v;LSa('a49off',JSON.stringify(v));if(v.includes(ctx||now())){if(cur){const x=cur;fade(x,0,300,()=>x.pause());cur=null}}else if(!cur&&started&&!muted)playCtx(now())}
  else if(k==='lock'){LSa('a49lock',JSON.stringify(v));if(started&&!muted)playCtx(now())}else if(k==='bg')LSa('a49bg',v?'1':'0');UI()},
 open(){if(!P)mk();const b=P.querySelector('[data-a=tg]');if(!P.classList.contains('open'))b.click()}};
const start=e=>{if(AC&&AC.state==='suspended')AC.resume().catch(()=>{});if(e&&e.target&&e.target.closest&&e.target.closest('#a49p'))return;if(!started){started=true;if(!muted)playCtx(now());UI();return}if(!muted&&!quiet()&&(!cur||cur.paused))playCtx(now())};
['pointerdown','pointerup','click','touchend','keydown'].forEach(t=>addEventListener(t,start,{capture:true,passive:true}));
const CL='button,a,[role="button"],[onclick],.thumb,[data-pn],[data-pk],[data-a],[data-v],summary,label';
document.addEventListener('click',e=>{if(e.target.closest('#a49p'))return;const t=e.target,el=t.closest(CL);if(!el)return;
 const txt=((el&&(el.getAttribute('aria-label')||el.textContent))||'').trim().slice(0,24),cls=((el&&el.className)||'')+'';
 if(t.closest('.lk,.locked,[aria-disabled="true"],[disabled]')||/^🔒/.test(txt))return sfx('locked');
 if(/กลับ|^‹|^✕|^×|ปิด|^back|^close/i.test(txt)||/back|close|\bx\b/i.test(cls))return sfx('back');
 
 sfx('tap')},true);
new MutationObserver(M=>{if(!started||!sfxOn)return;for(const m of M)for(const n of m.addedNodes){if(n.nodeType!==1)continue;const c=(n.className||'')+'';if(/toast|ach|unl|reward|tcg-st/i.test(c)&&/ปลดล็อก|unlock|ได้รับ/i.test(n.textContent||'')){sfx('unlock');return}}}).observe(document.documentElement,{childList:true,subtree:true});
const NM=k=>{const m=/^([a-z]+)(\d*)$/.exec(k||'');if(!m)return '—';const T={menu:'Menu',battle:'Battle',story:'Story',xmas:'Winter',arcade:'Arcade'}[m[1]]||m[1];return T+(m[2]?' '+m[2]:'')};
const CX={menu:'เมนูหลัก',battle:'แบทเทิล',story:'เนื้อเรื่อง',xmas:'Season 0',arcade:'อาร์เคด'};

/* ---------- icons ---------- */
const svg=(b,s)=>'<svg viewBox="0 0 24 24" width="'+(s||22)+'" height="'+(s||22)+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+b+'</svg>';
const IC={
 shuf:svg('<path d="M3 7h3.5c3 0 4.5 3 6 5.5s3 5.5 6 5.5H21M3 17h3.5c1.5 0 2.7-.9 3.7-2.300M13.500 8.500C14.500 7.500 15.700 7 17 7h4M18 4l3 3-3 3M18 15l3 3-3 3"/>'),
 prev:svg('<path d="M6 5v14M19 5v14L8.500 12z" fill="currentColor"/>',24),
 next:svg('<path d="M18 5v14M5 5v14l10.500-7z" fill="currentColor"/>',24),
 b10:svg('<path d="M4.500 12a7.500 7.500 0 1 0 2.300-5.400M4 4v4.500h4.500"/><text x="12" y="15.500" font-size="7.500" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">10</text>',26),
 f10:svg('<path d="M19.500 12a7.500 7.500 0 1 1-2.300-5.400M20 4v4.500h-4.500"/><text x="12" y="15.500" font-size="7.500" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">10</text>',26),
 play:'<svg viewBox="0 0 24 24" width="26" height="26" fill="#111" aria-hidden="true"><path d="M8.500 5.500v13l10-6.500z"/></svg>',
 pause:'<svg viewBox="0 0 24 24" width="26" height="26" fill="#111" aria-hidden="true"><path d="M7 5h3.600v14H7zM13.400 5H17v14h-3.600z"/></svg>',
 rep:svg('<path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/><text class="ap-one" x="12" y="15" font-size="8" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">1</text>'),
 queue:svg('<path d="M3 6h18M3 11h18M3 16h9M15 14.500v6l5-3z"/>',24),
 heart:svg('<path d="M12 20.500S4.500 16 2.800 11.300C1.700 8.200 3.500 5 6.800 5c2 0 3.600 1.100 5.200 3 1.600-1.900 3.200-3 5.200-3 3.300 0 5.100 3.200 4 6.300C19.500 16 12 20.500 12 20.500z"/>',24),
 dots:'<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="19" cy="12" r="1.900"/></svg>'
};

/* ---------- player ---------- */
const fmt=s=>{s=Math.max(0,s|0);return (s/60|0)+':'+String(s%60).padStart(2,'0')};
let P=null,bar,tc,td,cv,seeking=false,raf=0;
const q=s=>P.querySelector(s);
const dur=()=>cur&&isFinite(cur.duration)?cur.duration:0;

function draw(){
 if(!cv)return;const g=cv.getContext('2d');if(!g)return;const W=cv.width,H=cv.height;
 const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#ff6bf0');gr.addColorStop(1,'#7b5cff');
 g.fillStyle=gr;g.fillRect(0,0,W,H);
 const playing=!!cur&&!cur.paused&&!muted,live=!!AN&&playing;
 if(live)AN.getByteFrequencyData(AD);
 const N=22,bw=W/N,T=performance.now()/1000;
 g.fillStyle='rgba(255,255,255,.93)';
 for(let i=0;i<N;i++){
  let v;
  if(live)v=Math.min(1,AD[Math.min(AD.length-1,Math.floor(i*AD.length*.7/N))]/255*1.1);
  else v=playing?.28+.2*Math.sin(T*3+i*.7)+.14*Math.sin(T*5.3+i*1.9):.05;
  const h=Math.max(6,v*H*.82),x=i*bw+bw*.2,w=bw*.6,y=(H-h)/2;
  g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,w/2);else g.rect(x,y,w,h);g.fill();
 }
}
function tick(){
 if(!P||!P.classList.contains('open')){raf=0;return}
 raf=requestAnimationFrame(tick);
 const d=dur(),t=cur?cur.currentTime:0;
 if(!seeking){bar.value=d?Math.round(t/d*1000):0;tc.textContent=fmt(t);bar.style.setProperty('--p',(d?t/d*100:0)+'%')}
 td.textContent=fmt(d);
 draw();
}
function UI(){if(!P)return;
 const c=ctx||now(),on=!!cur&&!muted,pool=poolOf(c);
 P.classList.toggle('on',on);
 q('.ap-t').textContent=muted?'หยุดเพลงไว้':started?NM(curK):'แตะที่ใดก็ได้เพื่อเริ่มเพลง';
 q('.ap-c').textContent=(CX[c]||'')+(pool.length>1?' · '+(shuf?'สุ่ม ':'เรียง ')+pool.length+' เพลง':'');
 const pp=q('[data-a=pp]');pp.innerHTML=muted?IC.play:IC.pause;pp.setAttribute('aria-label',muted?'เล่นเพลง':'หยุดเพลง');
 q('[data-a=sh]').classList.toggle('act',shuf);q('[data-a=sh]').setAttribute('aria-pressed',shuf);
 q('[data-a=rp]').classList.toggle('act',rep);q('[data-a=rp]').setAttribute('aria-pressed',rep);
 q('[data-a=hr]').classList.toggle('fav',favs.includes(curK));
 q('[data-a=q]').classList.toggle('act',P.classList.contains('q-open'));
 const s=q('[data-a=sfx]');s.textContent=sfxOn?'🔔 เสียงปุ่ม: เปิด':'🔕 เสียงปุ่ม: ปิด';s.setAttribute('aria-pressed',sfxOn);
 const vo=q('.ap-vo');vo.value=Math.round(MV*100);vo.style.setProperty('--p',Math.round(MV*100)+'%');
 if(P.classList.contains('q-open'))q('.ap-q').innerHTML=pool.map(k=>'<button class="ap-qi'+(k===curK?' cur':'')+'" data-a="qi" data-k="'+k+'"><span>'+NM(k)+'</span><em>'+(favs.includes(k)?'♥ ':'')+(k===curK&&on?'▶':'')+'</em></button>').join('');
}
const mk=()=>{if(P)return;P=document.createElement('div');P.id='a49p';
 P.innerHTML='<button class="ap-b" data-a="tg" aria-label="เครื่องเล่นเพลง" aria-expanded="false"><i></i><i></i><i></i></button>'
 +'<div class="ap-pn" role="dialog" aria-label="เครื่องเล่นเพลง">'
 +'<div class="ap-art"><canvas width="360" height="360"></canvas></div>'
 +'<div class="ap-ti"><button class="ap-ic ap-hr" data-a="hr" aria-label="ถูกใจเพลงนี้">'+IC.heart+'</button><div class="ap-tx"><b class="ap-t"></b><small class="ap-c"></small></div><button class="ap-ic" data-a="mo" aria-label="ตัวเลือกเพิ่มเติม">'+IC.dots+'</button></div>'
 +'<div class="ap-mo"><button data-a="sfx" class="ap-s"></button></div>'
 +'<div class="ap-tm"><span class="ap-tc">0:00</span><span class="ap-td">0:00</span></div>'
 +'<input class="ap-sk" type="range" min="0" max="1000" value="0" aria-label="ตำแหน่งเพลง">'
 +'<div class="ap-ct">'
 +'<button class="ap-ic" data-a="sh" aria-label="สุ่มเพลง">'+IC.shuf+'</button>'
 +'<button class="ap-ic" data-a="pv" aria-label="เพลงก่อนหน้า">'+IC.prev+'</button>'
 +'<button class="ap-ic" data-a="b10" aria-label="ย้อนกลับ 10 วินาที">'+IC.b10+'</button>'
 +'<button class="ap-pp" data-a="pp"></button>'
 +'<button class="ap-ic" data-a="f10" aria-label="ข้ามไป 10 วินาที">'+IC.f10+'</button>'
 +'<button class="ap-ic" data-a="nx" aria-label="เพลงถัดไป">'+IC.next+'</button>'
 +'<button class="ap-ic ap-rp" data-a="rp" aria-label="เล่นเพลงเดิมซ้ำ">'+IC.rep+'</button>'
 +'</div>'
 +'<div class="ap-bt"><label class="ap-v"><span>🔈</span><input class="ap-vo" type="range" min="0" max="100" aria-label="ความดังเพลง"><span>🔊</span></label><button class="ap-ic" data-a="q" aria-label="รายการเพลง">'+IC.queue+'</button></div>'
 +'<div class="ap-q"></div></div>';
 document.body.appendChild(P);
 bar=q('.ap-sk');tc=q('.ap-tc');td=q('.ap-td');cv=q('canvas');
 const open=v=>{P.classList.toggle('open',v);q('[data-a=tg]').setAttribute('aria-expanded',v);if(v&&!raf)tick();UI()};
 const wake=()=>{if(muted){muted=false;LSa('a49pause','0')}};
 P.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;started=true;
  if(a==='tg')open(!P.classList.contains('open'));
  else if(a==='pp'){muted=!muted;LSa('a49pause',muted?'1':'0');LSa('a49mute','0');if(muted){if(cur){const x=cur;fade(x,0,300,()=>x.pause());cur=null}}else playCtx(now())}
  else if(a==='nx'){wake();playCtx(now())}
  else if(a==='pv'){wake();if(cur&&cur.currentTime>3)cur.currentTime=0;else{const k=hist.pop();if(k)playCtx(now(),k);else if(cur)cur.currentTime=0;else playCtx(now())}}
  else if(a==='b10'||a==='f10'){const d=dur();if(cur&&d)cur.currentTime=Math.max(0,Math.min(d-.5,cur.currentTime+(a==='f10'?10:-10)))}
  else if(a==='sh'){shuf=!shuf;LSa('a49shuf',shuf?'1':'0')}
  else if(a==='rp'){rep=!rep;LSa('a49rep',rep?'1':'0')}
  else if(a==='hr'){if(curK){const i=favs.indexOf(curK);i<0?favs.push(curK):favs.splice(i,1);LSa('a49fav',JSON.stringify(favs))}}
  else if(a==='mo')P.classList.toggle('mo-open');
  else if(a==='q')P.classList.toggle('q-open');
  else if(a==='qi'){const k=b.dataset.k;if(k){wake();if(curK&&k!==curK)hist.push(curK);playCtx(now(),k)}}
  else if(a==='sfx'){sfxOn=!sfxOn;LSa('a49sfx',sfxOn?'1':'0');LSa('a49mute','0')}
  UI()});
 bar.addEventListener('input',()=>{seeking=true;tc.textContent=fmt(dur()*bar.value/1000);bar.style.setProperty('--p',bar.value/10+'%')});
 bar.addEventListener('change',()=>{const d=dur();if(cur&&d)cur.currentTime=d*bar.value/1000;seeking=false});
 q('.ap-vo').addEventListener('input',e=>{MV=e.target.value/100;LSa('a49vol',MV);if(cur)cur.volume=MV;e.target.style.setProperty('--p',e.target.value+'%')});
 document.addEventListener('pointerdown',e=>{if(P.classList.contains('open')&&!e.target.closest('#a49p'))open(false)},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
 UI()};
document.addEventListener('visibilitychange',()=>{if(AC&&AC.state==='suspended'&&!document.hidden)AC.resume().catch(()=>{});if(!cur)return;if(document.hidden){if(LSa('a49bg')!=='1')cur.pause()}else if(!muted)cur.play().catch(()=>{})});

const st=document.createElement('style');st.textContent=`
html.g-lefty #a49p{left:auto;right:0}html.g-lefty #a49p .ap-pn{left:auto;right:44px}html.g-lefty #a49p .ap-b{border-radius:12px 0 0 12px;border:1px solid #ffffff33;border-right:0}
#a49p{position:fixed;left:0;top:calc(50% + 32px);z-index:2147483000;font:14px/1.3 system-ui,sans-serif;color:#fff}
#a49p button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
#a49p .ap-b{width:34px;height:46px;border-radius:0 12px 12px 0;border:1px solid #ffffff33;border-left:0;opacity:.85;background:#0b0d10d9;display:flex;align-items:flex-end;justify-content:center;gap:3px;padding:0 0 13px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
#a49p .ap-b i{width:4px;height:6px;border-radius:2px;background:var(--g49a,#f2a93b)}
#a49p.on .ap-b i{animation:apEq 1s ease-in-out infinite}
#a49p.on .ap-b i:nth-child(2){animation-delay:.25s}
#a49p.on .ap-b i:nth-child(3){animation-delay:.5s}
@keyframes apEq{50%{height:18px}}
#a49p:not(.on) .ap-b i{background:#9aa3ad}
#a49p .ap-pn{display:none;position:fixed;left:44px;bottom:calc(12px + env(safe-area-inset-bottom));width:min(330px,calc(100vw - 56px));max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);overflow-y:auto;background:#222124;border:1px solid #ffffff1f;border-radius:18px;padding:18px 16px 12px;box-shadow:0 14px 36px #000a;box-sizing:border-box}
#a49p.open .ap-pn{display:block}
#a49p .ap-art{width:64%;aspect-ratio:1;margin:0 auto 16px;border-radius:20px;overflow:hidden;box-shadow:0 8px 22px #0006}
#a49p .ap-art canvas{display:block;width:100%;height:100%}
#a49p .ap-ti{display:grid;grid-template-columns:40px 1fr 40px;align-items:center;gap:4px}
#a49p .ap-tx{min-width:0;text-align:center}
#a49p .ap-t{display:block;font-size:17px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#a49p .ap-c{display:block;color:#9a9a9a;font-size:12px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#a49p .ap-ic{width:40px;height:40px;border:0;background:none;border-radius:50%;display:grid;place-items:center;padding:0;color:#e8e8e8}
#a49p .ap-ic:active{background:#ffffff1a}
#a49p .ap-ic.act{color:var(--g49a,#f2a93b)}
#a49p .ap-hr.fav{color:#ff5a7a}
#a49p .ap-hr.fav svg{fill:#ff5a7a}
#a49p .ap-rp .ap-one{display:none}
#a49p .ap-rp.act .ap-one{display:block}
#a49p .ap-mo{display:none;margin-top:8px}
#a49p.mo-open .ap-mo{display:block}
#a49p .ap-s{width:100%;min-height:38px;border-radius:10px;border:1px solid #ffffff26;background:#ffffff0d}
#a49p .ap-s[aria-pressed=false]{opacity:.6}
#a49p .ap-tm{display:flex;justify-content:space-between;font-size:12px;margin:14px 4px 0;font-variant-numeric:tabular-nums}
#a49p input[type=range]{-webkit-appearance:none;appearance:none;background:transparent;width:100%;margin:0;height:24px;cursor:pointer}
#a49p input[type=range]::-webkit-slider-runnable-track{height:5px;border-radius:3px;background:linear-gradient(90deg,var(--g49a,#f2a93b) var(--p,0%),#8b8b8b var(--p,0%))}
#a49p input[type=range]::-moz-range-track{height:5px;border-radius:3px;background:#8b8b8b}
#a49p input[type=range]::-moz-range-progress{height:5px;border-radius:3px;background:var(--g49a,#f2a93b)}
#a49p input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:#f5c518;border:0;margin-top:-5.5px}
#a49p input[type=range]::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:#f5c518;border:0}
#a49p .ap-ct{display:flex;align-items:center;justify-content:space-between;margin:10px 0 6px}
#a49p .ap-ct .ap-ic{width:38px;height:38px}
#a49p .ap-pp{width:60px;height:60px;border-radius:50%;background:#fff;border:9px solid #484848;box-sizing:border-box;display:grid;place-items:center;padding:0;flex:none}
#a49p .ap-pp:active{transform:scale(.94)}
#a49p .ap-bt{display:flex;align-items:center;gap:8px;margin-top:4px}
#a49p .ap-v{display:flex;align-items:center;gap:6px;flex:1;font-size:12px}
#a49p .ap-q{display:none;margin-top:8px;max-height:170px;overflow-y:auto;border-top:1px solid #ffffff1a;padding-top:6px}
#a49p.q-open .ap-q{display:block}
#a49p .ap-qi{display:flex;justify-content:space-between;width:100%;min-height:38px;align-items:center;border:0;background:none;border-radius:8px;padding:0 10px;color:#ddd;text-align:left}
#a49p .ap-qi em{font-style:normal;color:var(--g49a,#f2a93b);font-size:12px}
#a49p .ap-qi.cur{background:#ffffff14;color:#fff;font-weight:600}
#a49p button:focus-visible,#a49p input:focus-visible{outline:2px solid var(--g49a,#f2a93b);outline-offset:2px}
@media (prefers-reduced-motion:reduce){#a49p.on .ap-b i{animation:none;height:12px}}
`;
document.head.appendChild(st);
if(document.body)mk();else addEventListener('DOMContentLoaded',mk);
})();
