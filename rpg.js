/* ===== Kardia · The Other Side of the Card · Chapter 1 (RPG engine) ===== */
(function(){
const T=16,VW=13,VH=15,SPEEDS={slow:3,normal:4.5,fast:6.5};
const KD=window.KD={st:null};
const $=s=>document.querySelector(s);
const W8=ms=>new Promise(r=>setTimeout(r,ms));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nm=p=>p?String(p.name).split(' ')[0]:'';
KD.esc=esc;KD.nm=nm;KD.W8=W8;
/* ---------- sound ---------- */
let AC=null;function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
KD.beep=(f=440,d=.08,v=.05,type='square')=>{const c=ac();if(!c||KD.mute)return;try{const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,c.currentTime);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+d);o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+d+.02)}catch(e){}};
KD.ac=ac;KD.chime=()=>{[880,1320].forEach((f,i)=>setTimeout(()=>KD.beep(f,.5,.05,'sine'),i*120))};
/* ---------- tiles (procedural pixel art) ---------- */
let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function px(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
const TL={
 '.':{d:(c,x,y)=>{px(c,x,y,T,T,'#5d9a3d');for(let i=0;i<8;i++)px(c,x+Math.floor(rnd()*15),y+Math.floor(rnd()*15),1,2,rnd()<.5?'#4d8433':'#72ad4c')}},
 ',':{d:(c,x,y)=>{TL['.'].d(c,x,y);px(c,x+4,y+5,2,2,'#f1d36b');px(c,x+10,y+10,2,2,'#e98aa0');px(c,x+11,y+3,2,2,'#f4f1e8')}},
 '"':{d:(c,x,y)=>{px(c,x,y,T,T,'#4f8a35');for(let i=0;i<5;i++){const a=Math.floor(rnd()*12)+1,b=Math.floor(rnd()*8)+6;px(c,x+a,y+b,1,5,'#3a6e27');px(c,x+a+1,y+b-1,1,5,'#69a84a');px(c,x+a+2,y+b+1,1,4,'#3a6e27')}},enc:1},
 '=':{d:(c,x,y)=>{px(c,x,y,T,T,'#b99d6e');for(let i=0;i<5;i++)px(c,x+Math.floor(rnd()*14),y+Math.floor(rnd()*14),2,2,rnd()<.5?'#a3875a':'#cdb486')}},
 's':{d:(c,x,y)=>{px(c,x,y,T,T,'#9b958a');for(let r=0;r<2;r++)for(let q=0;q<2;q++){px(c,x+q*8+(r%2?4:0)%8,y+r*8,7,7,'#aaa49a');px(c,x+q*8+(r%2?4:0)%8,y+r*8+6,7,1,'#7f796f')}}},
 'T':{s:1,d:(c,x,y)=>{TL['.'].d(c,x,y);px(c,x+6,y+10,4,6,'#6b4424');c.fillStyle='#2f6b2a';c.beginPath();c.arc(x+8,y+7,7,0,7);c.fill();c.fillStyle='#3f8436';c.beginPath();c.arc(x+6,y+5,4,0,7);c.fill();px(c,x+4,y+3,2,2,'#5aa64a')}},
 'b':{s:1,d:(c,x,y)=>{TL['.'].d(c,x,y);c.fillStyle='#3c7a30';c.beginPath();c.arc(x+8,y+9,6,0,7);c.fill();px(c,x+5,y+6,2,2,'#5aa64a');px(c,x+9,y+10,1,1,'#c0392b')}},
 'W':{s:1,d:(c,x,y)=>{px(c,x,y,T,T,'#3b78c8');px(c,x+2,y+4,5,1,'#7fb0ea');px(c,x+9,y+10,4,1,'#7fb0ea')}},
 'H':{s:1,d:(c,x,y)=>{px(c,x,y,T,T,'#a2452e');for(let r=0;r<4;r++)px(c,x,y+r*4+3,T,1,'#7a3020');px(c,x+((y/T)%2?0:8),y,1,T,'#7a3020')}},
 'D':{s:1,d:(c,x,y)=>{px(c,x,y,T,T,'#c7a57a');for(let r=0;r<4;r++)px(c,x,y+r*4,T,1,'#a88559');px(c,x+4,y+5,8,6,'#5b7fa8');px(c,x+4,y+8,8,1,'#c7a57a')}},
 'P':{s:1,d:(c,x,y)=>{px(c,x,y,T,T,'#c7a57a');for(let r=0;r<4;r++)px(c,x,y+r*4,T,1,'#a88559')}},
 'd':{s:1,d:(c,x,y)=>{TL.P.d(c,x,y);px(c,x+3,y+3,10,13,'#5b3a1e');px(c,x+10,y+10,1,1,'#f1d36b')}},
 'f':{s:1,d:(c,x,y)=>{TL['.'].d(c,x,y);px(c,x,y+7,T,2,'#8a6a42');px(c,x+2,y+4,2,10,'#8a6a42');px(c,x+12,y+4,2,10,'#8a6a42')}},
 'F':{s:1,d:(c,x,y)=>{TL['.'].d(c,x,y);px(c,x+4,y+1,8,12,'#d8d4cc');px(c,x+4,y+1,8,1,'#9a968e');px(c,x+5,y+3,6,5,'#9a968e');px(c,x+6,y+13,4,3,'#6d6a64')}},
 'R':{s:1,d:(c,x,y)=>{TL['.'].d(c,x,y);c.fillStyle='#7d7a72';c.beginPath();c.ellipse(x+8,y+10,7,5,0,0,7);c.fill();px(c,x+4,y+7,4,2,'#9c988f')}},
 'L':{s:1,d:(c,x,y)=>{TL.s.d(c,x,y);px(c,x+7,y+4,2,12,'#3b3b3b');px(c,x+5,y+1,6,4,'#e8c36a');px(c,x+6,y+2,4,2,'#fff3c4')}},
 'N':{s:1,d:(c,x,y)=>{TL.s.d(c,x,y);px(c,x+2,y+2,12,9,'#8a6a42');px(c,x+3,y+3,10,7,'#e7dcc4');for(let i=0;i<3;i++)px(c,x+4,y+4+i*2,8,1,'#8d8576');px(c,x+4,y+11,2,5,'#6b4424');px(c,x+10,y+11,2,5,'#6b4424')}},
 'k':{s:1,d:(c,x,y)=>{TL.s.d(c,x,y);px(c,x+1,y+5,14,8,'#8a6a42');px(c,x+1,y+5,14,2,'#a8845a');px(c,x+3,y+2,4,3,'#d35400');px(c,x+9,y+3,4,2,'#f1c40f')}},
 'X':{s:1,d:(c,x,y)=>{px(c,x,y,T,T,'#3a3430');px(c,x,y+12,T,4,'#2a2522');for(let i=0;i<3;i++)px(c,x+Math.floor(rnd()*12),y+Math.floor(rnd()*10),3,2,'#4a433d')}},
 'c':{d:(c,x,y)=>{px(c,x,y,T,T,'#5a524a');for(let i=0;i<4;i++)px(c,x+Math.floor(rnd()*14),y+Math.floor(rnd()*14),2,1,'#4c453e')}},
 'e':{d:(c,x,y)=>{TL.c.d(c,x,y);for(let i=0;i<3;i++)px(c,x+Math.floor(rnd()*12)+1,y+Math.floor(rnd()*8)+6,1,5,'#3e3832')},enc:1},
 'w':{s:1,d:(c,x,y)=>{px(c,x,y,T,T,'#2b2a33');px(c,x,y+13,T,3,'#1c1b22')}},
 'o':{d:(c,x,y)=>{px(c,x,y,T,T,'#6b4f36');for(let r=0;r<4;r++)px(c,x,y+r*4+3,T,1,'#5a4130')}},
 'B':{s:1,d:(c,x,y)=>{TL.o.d(c,x,y);px(c,x+1,y+1,14,14,'#d9d4c7');px(c,x+1,y+1,14,4,'#f4f1e8');px(c,x+1,y+9,14,6,'#5b7fa8')}},
 '#':{s:1,d:(c,x,y)=>px(c,x,y,T,T,'#000')}};
/* ---------- sprites ---------- */
function sprite(c,x,y,o){if(KD.doll&&(o.nm||o.npcK||KD.cutting)&&KD.doll(c,x,y,o))return;const dir=o.dir||'d',f=o.f||0,bow=o.bow?1:0;y+=bow;
 const hair=o.hair||'#3a2a1c',skin=o.skin||'#f0c8a0',body=o.body||'#185FA5',dark=o.dark||'#0C447C';
 if(o.gray){c.save();c.filter='grayscale(1) brightness(.85)'}
 px(c,x+5,y+1,6,5,hair);px(c,x+5,y+4,6,4,skin);if(dir==='u')px(c,x+5,y+3,6,4,hair);
 if(dir!=='u'){px(c,x+(dir==='l'?5:6),y+5,1,1,'#222');px(c,x+(dir==='r'?10:9),y+5,1,1,'#222')}
 px(c,x+4,y+8,8,5,body);px(c,x+4,y+8,8,1,dark);if((o.acc==='bell'||o.acc2==='bell')){px(c,x+11,y+9,3,3,'#d4ac0d')}if((o.acc==='shawl'||o.acc2==='shawl')){px(c,x+3,y+7,10,3,'#7d5a8c')}if((o.acc==='lamp'||o.acc2==='lamp')){px(c,x+12,y+8,3,4,o.lampCol||'#9a968e')}
 const a=f?1:0;px(c,x+5,y+13,2,3-a,dark);px(c,x+9,y+13,2,2+a,dark);if(o.gray)c.restore()}
function fox(c,x,y,t){if(KD.foxHD&&KD.dollOn&&KD.dollOn()){KD.foxHD(c,x,y,t);return}const b=Math.round(Math.sin(t*3));px(c,x+3,y+7+b,9,5,'#f1efe8');px(c,x+9,y+4+b,5,5,'#f1efe8');px(c,x+9,y+2+b,2,2,'#f1efe8');px(c,x+12,y+2+b,2,2,'#f1efe8');px(c,x+12,y+6+b,1,1,'#222');px(c,x,y+6+b,4,3,'#f1efe8');px(c,x+1,y+7+b,2,1,'#E24B4A');px(c,x+4,y+12+b,2,2,'#d3d1c7');px(c,x+9,y+12+b,2,2,'#d3d1c7')}
function frozenCard(c,x,y,t,gold){px(c,x+3,y,10,14,'#b4b2a9');px(c,x+3,y,10,1,'#d3d1c7');px(c,x+5,y+2,6,6,'#888780');if(gold){px(c,x+9,y+9,4,4,'#EF9F27');px(c,x+10,y+10,2,2,'#633806')}if(Math.sin(t*4)>.6)px(c,x+2,y-1,1,1,'#fff')}
function shard(c,x,y,t){const b=Math.round(Math.sin(t*4));c.fillStyle='#ff9a3c';c.beginPath();c.moveTo(x+8,y+2+b);c.lineTo(x+12,y+8+b);c.lineTo(x+8,y+14+b);c.lineTo(x+4,y+8+b);c.closePath();c.fill();px(c,x+7,y+5+b,2,4,'#ffe0a8')}
function assessor(c,x,y,t){px(c,x+3,y-12,10,26,'#e7dcc4');for(let i=0;i<6;i++)px(c,x+3,y-8+i*4,10,1,'#b8ad96');px(c,x+4,y-16,8,8,'#8a6a42');px(c,x+5,y-15,6,6,'#efe6d2');px(c,x+6,y-14,4,1,'#555');px(c,x+6,y-12,4,1,'#555');px(c,x+6,y-17,4,2,'#666')}
KD.spr={sprite,fox,frozenCard,shard,assessor,px};KD.TL=TL;
/* ---------- state ---------- */
function newState(pName){return {v:1,p:pName,map:'meadow',x:5,y:12,dir:'d',flags:{},party:[{name:pName,lv:1,exp:0}],inv:{rice:3,coffee:1},coins:20,judg:0,colour:{meadow:.04,village:.08,hollow:0},pockets:{},codex:{},spd:'normal',steps:0,t0:Date.now()}}
KD.save=()=>{try{const s=KD.st;s.party.forEach(m=>{const a=KD.acts&&KD.acts.find(q=>q.name===m.name);if(a){m.hp=a.hp;m.mp=a.mp}});localStorage.setItem('kd1',JSON.stringify(s))}catch(e){}};
KD.load=()=>{try{return JSON.parse(localStorage.getItem('kd1')||'null')}catch(e){return null}};
/* ---------- DOM ---------- */
function css(){if($('#kdCss'))return;const s=document.createElement('style');s.id='kdCss';s.textContent=`
#kd{position:fixed;inset:0;z-index:100008;background:#0c0b0a;color:#f1efe8;display:flex;flex-direction:column;font:15px/1.5 Kanit,system-ui,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none;padding:env(safe-area-inset-top,0) 0 env(safe-area-inset-bottom,0)}
#kd .kd-top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;font:500 12px ui-monospace,Menlo,monospace;color:#d3d1c7}
#kd .kd-top button{background:none;border:1px solid #57534e;color:#f1efe8;border-radius:8px;padding:4px 10px;font:inherit}
#kd .kd-view{position:relative;width:100%;max-width:520px;margin:0 auto;aspect-ratio:${VW}/${VH};max-height:62vh;background:#000;overflow:hidden}
#kd canvas.kd-map{width:100%;height:100%;display:block;image-rendering:pixelated}
#kd .kd-fade{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .45s}
#kd .kd-box{position:absolute;left:8px;right:8px;bottom:8px;display:none;gap:10px;padding:10px 12px;border-radius:10px;background:rgba(20,19,18,.96);border:1px solid #888780;font-size:14px;line-height:1.55;z-index:5}
#kd .kd-box img,#kd .kd-box canvas{width:52px;height:64px;flex:0 0 52px;border-radius:6px;object-fit:cover;object-position:50% 15%;background:#f1efe8;image-rendering:pixelated}
#kd .kd-box .who{color:#FAC775;font-weight:600}#kd .kd-box .ch{display:grid;gap:6px;margin-top:8px}
#kd .kd-box .ch button{text-align:left;padding:8px 10px;border-radius:8px;border:1px solid #5F5E5A;background:#211f1d;color:#f1efe8;font:inherit;font-size:13px}
#kd .kd-box .more{position:absolute;right:10px;bottom:6px;font-size:11px;color:#a8a29e;animation:kdb 1s infinite}@keyframes kdb{50%{opacity:.2}}
#kd .kd-pad{flex:1;display:flex;align-items:center;justify-content:space-between;padding:8px 18px;max-width:520px;width:100%;margin:0 auto;box-sizing:border-box}
#kd .kd-dpad{display:grid;grid-template-columns:repeat(3,52px);grid-template-rows:repeat(3,52px);gap:3px;touch-action:none}
#kd .kd-dpad button,#kd .kd-ab button{border:1px solid #57534e;background:#1c1a18;color:#e7e5e4;border-radius:10px;font:600 18px system-ui;touch-action:none}
#kd .kd-dpad button:active,#kd .kd-ab button:active{background:#302c28}
#kd .kd-ab{display:grid;grid-template-columns:auto auto;gap:14px;align-items:end}
#kd .kd-ab button{width:66px;height:66px;border-radius:50%}#kd .kd-ab .b{width:52px;height:52px;margin-bottom:26px}
#kd .kd-scene{position:fixed;inset:0;z-index:30;background:#0c0b0a;display:flex;flex-direction:column;overflow:auto;padding:calc(env(safe-area-inset-top,0px) + 14px) 14px calc(env(safe-area-inset-bottom,0px) + 14px);box-sizing:border-box}
#kd .kd-panel{position:fixed;inset:0;z-index:100009;background:rgba(8,8,8,.94);overflow:auto;padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 20px}
#kd .kd-panel h3{margin:4px 0 10px;font-size:18px}#kd .kd-row{display:flex;gap:10px;align-items:center;padding:8px;border-radius:10px;background:#1c1a18;margin-bottom:8px}
#kd .kd-row img{width:46px;height:56px;border-radius:6px;object-fit:cover;object-position:50% 15%}
#kd .kd-btn{display:block;width:100%;text-align:left;padding:11px 12px;margin:6px 0;border-radius:10px;border:1px solid #57534e;background:#1c1a18;color:#f1efe8;font:inherit}
#kd .kd-btn.pri{background:#f1efe8;color:#1c1917;border-color:#f1efe8;text-align:center;font-weight:600}
#kd .bar{height:5px;border-radius:3px;background:#3a3633;overflow:hidden}#kd .bar i{display:block;height:100%}
#kd .kd-hint{position:absolute;left:0;right:0;top:8px;text-align:center;font-size:12px;color:#fde68a;text-shadow:0 1px 3px #000;pointer-events:none;z-index:4}
`;document.head.appendChild(s)}
function buildDom(){css();let o=$('#kd');if(o)o.remove();o=document.createElement('div');o.id='kd';o.innerHTML=`
<div class="kd-top"><span id="kdName">Kardia</span><span id="kdCol"></span><button id="kdMenuB" type="button">☰</button></div>
<div class="kd-view"><canvas class="kd-map" id="kdC" width="${VW*T}" height="${VH*T}"></canvas><div class="kd-hint" id="kdHint"></div><div class="kd-fade" id="kdFade"></div>
<div class="kd-box" id="kdBox"><span id="kdFace"></span><div style="flex:1;min-width:0"><div class="who" id="kdWho"></div><div id="kdTxt"></div><div class="ch" id="kdCh"></div></div><span class="more" id="kdMore">▼</span></div>
<div id="kdBattle" hidden></div><div class="kd-scene" id="kdScene" hidden></div></div>
<div class="kd-pad" id="kdPad"><div class="kd-dpad"><span></span><button data-d="u" aria-label="Up">▲</button><span></span><button data-d="l" aria-label="Left">◀</button><span></span><button data-d="r" aria-label="Right">▶</button><span></span><button data-d="d" aria-label="Down">▼</button><span></span></div>
<div class="kd-ab"><button class="b" id="kdB" type="button" aria-label="Menu">B</button><button id="kdA" type="button" aria-label="Talk">A</button></div></div>`;document.body.appendChild(o);return o}
KD.dom=buildDom;
/* ---------- dialogue ---------- */
let dq=null;
function faceEl(f){if(!f)return '';if(f.img)return `<img src="${esc(f.img)}" alt="">`;return `<canvas width="16" height="20" data-face="${f.k}"></canvas>`}
function paintFace(){document.querySelectorAll('#kdFace canvas[data-face]').forEach(cv=>{const c=cv.getContext('2d'),k=cv.dataset.face;c.fillStyle='#f1efe8';c.fillRect(0,0,16,20);if(k==='fox')fox(c,0,3,0);else if(k==='card')frozenCard(c,0,3,0,1);else if(k==='assessor'){assessor(c,0,18,0)}else if(k==='wick')sprite(c,0,3,{hair:'#d8d4cc',body:'#7d5a8c',dark:'#4d3757',acc:'shawl'});else if(k==='pip')sprite(c,0,3,{hair:'#6b4424',body:'#8b6f47',dark:'#5a4630'});else if(k==='mom')sprite(c,0,3,{hair:'#3a2a1c',body:'#4a7a6a',dark:'#2f4f44'});else if(k==='moth')sprite(c,0,3,{hair:'#555',body:'#6b4f36',dark:'#3a2a1c'});else if(k==='villager')sprite(c,0,3,{hair:'#666',body:'#888',dark:'#555'});else if(k==='voice'){c.fillStyle='#111';c.fillRect(0,0,16,20);c.fillStyle='#d4ac0d';c.fillRect(4,8,8,4)}})}
KD.say=(who,lines,face)=>new Promise(res=>{const b=$('#kdBox');let i=0;b.style.display='flex';$('#kdFace').innerHTML=faceEl(face);paintFace();$('#kdWho').textContent=who||'';$('#kdCh').innerHTML='';
 const show=()=>{$('#kdTxt').textContent=lines[i];try{KD.onLine&&KD.onLine(who,lines[i],face)}catch(e){}$('#kdMore').style.display='block';KD.beep(660,.03,.02)};show();dq=()=>{i++;if(i<lines.length)show();else{b.style.display='none';dq=null;res()}}});
KD.choose=(who,prompt,opts,face)=>new Promise(res=>{const b=$('#kdBox');b.style.display='flex';$('#kdFace').innerHTML=faceEl(face);paintFace();$('#kdWho').textContent=who||'';$('#kdTxt').textContent=prompt;$('#kdMore').style.display='none';const ch=$('#kdCh');ch.innerHTML='';dq='choice';
 opts.forEach(([l,v])=>{const bt=document.createElement('button');bt.type='button';bt.textContent=l;bt.onclick=e=>{e.stopPropagation();ch.innerHTML='';b.style.display='none';dq=null;KD.beep(520,.05,.04);res(v)};ch.appendChild(bt)})});
KD.adv=()=>{if(typeof dq==='function')dq()};
KD.busy=()=>!!dq||KD.lock;
KD.fade=(v,ms=450)=>{const f=$('#kdFade');f.style.transitionDuration=ms+'ms';f.style.opacity=v;return W8(ms)};
KD.hint=t=>{const h=$('#kdHint');if(h)h.textContent=t||''};
})();
/* ---------- Kardia: maps + field ---------- */
(function(){
const KD=window.KD,T=16,VW=13,VH=15,{px,sprite,fox,frozenCard,shard,assessor}=KD.spr;
const SPD={slow:3,normal:4.5,fast:6.5},DV={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]};
/* map builder */
function grid(w,h,ch){return [...Array(h)].map(()=>Array(w).fill(ch))}
function R(g,x0,y0,x1,y1,ch){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(g[y]&&g[y][x]!==undefined)g[y][x]=ch}
function S(g,x,y,ch){if(g[y]&&g[y][x]!==undefined)g[y][x]=ch}
function house(g,x,y,w){R(g,x,y,x+w-1,y+1,'H');for(let i=0;i<w;i++)S(g,x+i,y+2,i===0||i===w-1?'D':'P');S(g,x+(w>>1),y+2,'d')}
let sd=99;const rr=()=>(sd=(sd*16807)%2147483647)/2147483647;
function sprinkle(g,ch,n,on='.'){for(let i=0;i<n;i++){const x=1+Math.floor(rr()*(g[0].length-2)),y=1+Math.floor(rr()*(g.length-2));if(g[y][x]===on)g[y][x]=ch}}
function meadow(){const g=grid(30,22,'.');R(g,0,0,29,0,'T');R(g,0,21,29,21,'T');R(g,0,0,0,21,'T');R(g,29,0,29,21,'T');
 R(g,3,2,7,4,'"');R(g,19,2,24,3,'"');R(g,22,5,26,7,'"');R(g,4,15,9,17,'"');R(g,17,16,23,18,'"');R(g,11,17,14,19,'"');
 R(g,20,8,23,9,'W');R(g,21,10,22,10,'W');R(g,1,1,2,3,'T');R(g,26,1,28,2,'T');R(g,1,18,3,20,'T');R(g,25,18,28,20,'T');S(g,12,2,'T');S(g,13,2,'T');S(g,8,19,'T');
 [[10,5],[12,4],[14,6],[16,5],[17,7],[11,7],[15,8],[13,9],[18,4],[9,8],[19,6]].forEach(([x,y])=>S(g,x,y,'F'));
 [[25,4],[3,7],[24,14],[7,13]].forEach(([x,y])=>S(g,x,y,'R'));
 sprinkle(g,',',40);R(g,1,11,29,11,'=');R(g,9,12,9,14,'=');S(g,29,11,'=');return g}
function village(){const g=grid(28,24,'.');R(g,0,0,27,0,'T');R(g,0,23,27,23,'T');R(g,0,0,0,23,'T');R(g,27,0,27,23,'T');
 R(g,0,12,27,12,'s');R(g,14,0,14,12,'s');S(g,0,12,'s');S(g,14,0,'s');R(g,13,0,13,0,'T');R(g,15,0,15,0,'T');
 house(g,3,4,5);house(g,19,4,5);house(g,3,15,6);house(g,19,16,5);
 R(g,5,7,5,11,'s');R(g,21,7,21,11,'s');R(g,6,13,6,14,'s');R(g,21,13,21,15,'s');
 S(g,12,10,'N');S(g,10,13,'L');S(g,17,13,'L');S(g,10,11,'L');R(g,5,19,7,19,'k');
 R(g,1,1,3,2,'T');R(g,24,1,26,3,'T');R(g,1,20,4,22,'T');R(g,24,20,26,22,'T');R(g,10,2,11,3,'b');R(g,17,2,18,3,'b');S(g,9,16,'b');S(g,16,19,'b');S(g,25,10,'f');S(g,25,11,'f');S(g,25,14,'f');S(g,25,15,'f');
 sprinkle(g,',',30);return g}
function hollow(){const g=grid(34,14,'X');R(g,1,3,9,10,'c');R(g,10,6,12,7,'c');R(g,13,2,21,11,'c');R(g,22,6,24,7,'c');R(g,25,3,32,10,'c');R(g,5,11,5,13,'c');
 [[2,8],[3,9],[7,5],[8,6],[6,9],[15,4],[16,8],[18,9],[20,6],[14,10],[17,5]].forEach(([x,y])=>S(g,x,y,'e'));S(g,4,6,'R');S(g,18,7,'R');return g}
/* maps + events */
const M=KD.maps={};
function mk(id,name,g,o){M[id]=Object.assign({id,name,g,w:g[0].length,h:g.length,ev:[],exits:[]},o)}
KD.buildMaps=()=>{sd=99;mk('meadow','The Gray Meadow',meadow(),{enc:[['wisp'],['wisp','wisp']],rate:[16,26]});mk('village','Hollow Village',village(),{});mk('hollow','Wisp Hollow',hollow(),{enc:[['hound'],['ink'],['wisp','hound'],['ink','wisp']],rate:[12,22],dark:{x0:13,x1:21}});
 if(KD.extraMaps)KD.extraMaps(mk);const ev=KD.storyEvents?KD.storyEvents():{};Object.keys(ev).forEach(k=>{if(!M[k])return;M[k].ev=ev[k].ev||[];M[k].exits=ev[k].exits||[]});
 Object.values(M).forEach(m=>{m.cC=document.createElement('canvas');m.cC.width=m.w*T;m.cC.height=m.h*T;const c=m.cC.getContext('2d');let s=7;
  for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const t=KD.TL[m.g[y][x]]||KD.TL['.'];t.d(c,x*T,y*T)}
  m.gC=document.createElement('canvas');m.gC.width=m.cC.width;m.gC.height=m.cC.height;const g=m.gC.getContext('2d');g.drawImage(m.cC,0,0);const d=g.getImageData(0,0,m.gC.width,m.gC.height),a=d.data;for(let i=0;i<a.length;i+=4){const v=(a[i]*.3+a[i+1]*.59+a[i+2]*.11)*.74;a[i]=v;a[i+1]=v;a[i+2]=v+5}g.putImageData(d,0,0)})};
/* field state */
const F=KD.F={map:null,x:0,y:0,fx:0,fy:0,k:1,dir:'d',dist:0,held:null,trail:[],nextEnc:20,t:0,run:false};
KD.tileAt=(m,x,y)=>(m.g[y]||[])[x];
function evAt(x,y){return F.map.ev.find(e=>e.x===x&&e.y===y&&(!e.show||e.show()))}
function solid(x,y){const m=F.map,ch=KD.tileAt(m,x,y);if(ch===undefined)return true;if((KD.TL[ch]||{}).s)return true;const e=evAt(x,y);return !!(e&&e.solid!==false)}
KD.solid=solid;
KD.enter=(id,x,y,dir)=>{F.map=M[id];F.x=F.fx=x;F.y=F.fy=y;F.k=1;F.dir=dir||F.dir;F.trail=[];F.nextEnc=KD.rndEnc();const s=KD.st;s.map=id;s.x=x;s.y=y;s.dir=F.dir;document.getElementById('kdName').textContent=F.map.name+(s.flags.dawn&&id==='village'?' · dawn':s.flags.night&&id==='village'?' · night':'');KD.colHud()};
KD.rndEnc=()=>{const r=(F.map&&F.map.rate)||[16,26];return r[0]+Math.floor(Math.random()*(r[1]-r[0]))};
KD.colHud=()=>{const c=KD.st.colour[F.map.id]||0;document.getElementById('kdCol').textContent='colour '+Math.round(c*100)+'%'};
KD.addColour=(id,v,pocket)=>{const s=KD.st;s.colour[id]=Math.min(1,(s.colour[id]||0)+v);if(pocket){(s.pockets[id]=s.pockets[id]||[]).push(pocket)}KD.colHud()};
function tryStep(d){F.dir=d;const nx=F.x+DV[d][0],ny=F.y+DV[d][1];if(solid(nx,ny)){return false}F.trail.unshift([F.x,F.y,d]);F.trail.length=Math.min(F.trail.length,7);F.fx=F.x;F.fy=F.y;F.x=nx;F.y=ny;F.k=0;return true}
async function arrive(){const m=F.map,s=KD.st;s.x=F.x;s.y=F.y;s.dir=F.dir;
 const ex=m.exits.find(e=>e.x===F.x&&e.y===F.y);if(ex){if(ex.cond&&!ex.cond()){F.held=null;KD.lock=true;await (ex.no&&ex.no());const b=DV[F.dir];F.fx=F.x;F.fy=F.y;F.x-=b[0];F.y-=b[1];F.k=0;F.dir={u:'d',d:'u',l:'r',r:'l'}[F.dir];KD.lock=false;return}
  KD.lock=true;F.held=null;await KD.fade(1,300);KD.enter(ex.to,ex.tx,ex.ty,ex.dir);KD.save();if(ex.after)await ex.after();await KD.fade(0,300);KD.lock=false;return}
 const te=m.ev.find(e=>e.touch&&e.x===F.x&&e.y===F.y&&(!e.show||e.show()));if(te){F.held=null;KD.lock=true;try{await te.touch(te)}finally{KD.lock=false}return}
 if((KD.TL[KD.tileAt(m,F.x,F.y)]||{}).enc&&m.enc&&!s.flags.noEnc){s.steps=(s.steps||0)+1;if(--F.nextEnc<=0){F.nextEnc=KD.rndEnc();F.held=null;KD.lock=true;const grp=m.enc[Math.floor(Math.random()*m.enc.length)];try{await KD.battle(grp,{random:1})}finally{KD.lock=false}}}}
async function interact(){if(KD.busy())return KD.adv();if(F.k<1)return;let tx=F.x+DV[F.dir][0],ty=F.y+DV[F.dir][1];let e=evAt(tx,ty);if(!e&&KD.tileAt(F.map,tx,ty)==='k'){tx+=DV[F.dir][0];ty+=DV[F.dir][1];e=evAt(tx,ty)}
 if(e&&e.talk){F.held=null;KD.lock=true;if(e.kind==='npc'&&!e.fixed)e.dir={u:'d',d:'u',l:'r',r:'l'}[F.dir];KD.talkEv=e;try{await e.talk(e)}finally{KD.lock=false;KD.talkEv=null}}}
KD.interact=interact;
/* scripted moves */
KD.walk=async(dirs,ms=180)=>{for(const d of dirs){if(!tryStep(d)){F.dir=d;continue}await new Promise(r=>{const f=()=>{if(F.k>=1)r();else requestAnimationFrame(f)};f()})}};
KD.walkEv=async(e,dirs,ms=230)=>{for(const d of dirs){e.dir=d;const[a,b]=DV[d];const x0=e.x,y0=e.y;e.x+=a;e.y+=b;e.ox=-a;e.oy=-b;const t0=performance.now();await new Promise(r=>{const f=()=>{const k=Math.min(1,(performance.now()-t0)/ms);e.ox=-a*(1-k);e.oy=-b*(1-k);e.f=k<.5?1:0;if(k>=1){e.ox=e.oy=0;e.f=0;r()}else requestAnimationFrame(f)};f()})}};
KD.shake=0;
/* render */
const oc=document.createElement('canvas');oc.width=VW*T;oc.height=VH*T;const ox=oc.getContext('2d');
function draw(){const cv=document.getElementById('kdC');if(!cv)return;const m=F.map,s=KD.st;if(!m)return;const S=KD.hdOn&&KD.hdOn()&&KD.hdMap&&!KD.hdFail?(KD.HS||3):1;if(cv.width!==VW*T*S){cv.width=VW*T*S;cv.height=VH*T*S}cv.lw=VW*T;cv.lh=VH*T;const c=cv.getContext('2d');c.setTransform(S,0,0,S,0,0);c.imageSmoothingEnabled=false;const HM=S>1?KD.hdMap(m):null;if(S>1&&!HM){KD.hdFail=1}const MW=m.w*T,MH=m.h*T,GC=HM?HM.g:m.gC,CC=HM?HM.c:m.cC;
 const k=Math.min(1,F.k),PX=(F.fx+(F.x-F.fx)*k)*T,PY=(F.fy+(F.y-F.fy)*k)*T;
 let cx=Math.round(PX-(VW*T)/2+8),cy=Math.round(PY-(VH*T)/2+8);cx=Math.max(0,Math.min(m.w*T-VW*T,cx));cy=Math.max(0,Math.min(m.h*T-VH*T,cy));if(m.w*T<VW*T)cx=-(VW*T-m.w*T)/2;if(m.h*T<VH*T)cy=-(VH*T-m.h*T)/2;
 if(KD.shake>0){cx+=Math.round((Math.random()-.5)*4);cy+=Math.round((Math.random()-.5)*4)}
 c.fillStyle='#000';c.fillRect(0,0,cv.width,cv.height);c.save();c.translate(-cx,-cy);
 c.drawImage(GC,0,0,MW,MH);const col=s.colour[m.id]||0;if(col>0){c.globalAlpha=col;c.drawImage(CC,0,0,MW,MH);c.globalAlpha=1}
 (s.pockets[m.id]||[]).forEach(([x,y,r])=>{c.save();c.beginPath();c.arc(x*T+8,y*T+8,r*T,0,7);c.clip();c.drawImage(CC,0,0,MW,MH);c.restore()});
 const L=[];m.ev.forEach(e=>{if(e.show&&!e.show())return;L.push({x:(e.x+(e.ox||0))*T,y:(e.y+(e.oy||0))*T,f:()=>drawEv(c,e)})});
 const party=s.party;for(let i=1;i<party.length&&i<=3;i++){const gp=KD.dollOn&&KD.dollOn()?2:1,ti=i*gp-(gp>1?0:1);const tr=F.trail[ti]||F.trail[F.trail.length-1];if(!tr)continue;const nx=ti===0?[F.fx,F.fy]:(F.trail[ti-1]||tr);const fxp=(tr[0]+(nx[0]-tr[0])*k)*T,fyp=(tr[1]+(nx[1]-tr[1])*k)*T;const lk=KD.look(party[i].name);L.push({x:fxp,y:fyp,f:()=>sprite(c,fxp,fyp,Object.assign({},lk,{dir:tr[2],f:F.k<1?Math.floor(F.dist*2)%2:0,wk:F.k<1?F.dist+i*.25:null}))})}
 L.push({x:PX,y:PY,f:()=>{const fd=s.fade||0;if(fd)c.filter=`saturate(${Math.max(.35,1-fd)})`;sprite(c,PX,PY,Object.assign({},KD.look(s.p),{dir:(F.turnT!=null&&F.t-F.turnT<.07&&F.k>=1)?'d':F.dir,f:F.k<1?Math.floor(F.dist*2)%2:0,wk:F.k<1?F.dist*(F.running?1.3:1):null,run:F.running}));c.filter='none'}});if(F.dir!==F.ldir){if(F.ldir&&F.k>=1)F.turnT=F.t;F.ldir=F.dir}
 if(F.dust&&F.dust.length){F.dust=F.dust.filter(d=>F.t-d.t<.45);for(const d of F.dust){const a=(F.t-d.t)/.45;c.fillStyle=`rgba(225,215,195,${.55*(1-a)})`;c.beginPath();c.arc(d.x-3-a*4,d.y-a*3,1.5+a*2.5,0,7);c.arc(d.x+3+a*4,d.y-a*2,1.2+a*2,0,7);c.fill()}}
 if(KD.hdUnder)KD.hdUnder(c,m,L);L.sort((a,b)=>a.y-b.y).forEach(o=>o.f());if(KD.drawEmotes)KD.drawEmotes(c);
 if(!KD.busy()&&F.k>=1){let tx=F.x+DV[F.dir][0],ty=F.y+DV[F.dir][1];let e=evAt(tx,ty);if(!e&&KD.tileAt(m,tx,ty)==='k'){tx+=DV[F.dir][0];ty+=DV[F.dir][1];e=evAt(tx,ty)}if(e&&e.talk)px(c,tx*T+6,ty*T-7+Math.round(Math.sin(F.t*5)),4,4,'#FAC775')}
 c.restore();
 if(m.dark&&F.x>=m.dark.x0&&F.x<=m.dark.x1&&!s.flags['lit_'+m.id]){ox.globalCompositeOperation='source-over';ox.clearRect(0,0,oc.width,oc.height);ox.fillStyle='rgba(0,0,0,.93)';ox.fillRect(0,0,oc.width,oc.height);ox.globalCompositeOperation='destination-out';const gx=PX-cx+8,gy=PY-cy+8,gr=ox.createRadialGradient(gx,gy,8,gx,gy,46);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');ox.fillStyle=gr;ox.beginPath();ox.arc(gx,gy,46,0,7);ox.fill();c.drawImage(oc,0,0)}
 if(s.flags.night&&m.id==='village'&&!s.flags.dawn){c.fillStyle='rgba(30,8,14,.45)';c.fillRect(0,0,cv.width,cv.height)}
 if(s.flags.dawn&&m.id==='village'){c.fillStyle='rgba(255,170,90,.12)';c.fillRect(0,0,cv.width,cv.height)}if(m.tint){const t=typeof m.tint==='function'?m.tint():m.tint;if(t){c.fillStyle=t;c.fillRect(0,0,cv.width,cv.height)}}if(KD.fx)KD.fx(c,cv,cx,cy,m)}
function drawEv(c,e){const x=(e.x+(e.ox||0))*T,y=(e.y+(e.oy||0))*T,t=F.t;if(e.draw)return e.draw(c,x,y,t,e);
 if(e.kind==='fox')return fox(c,x,y,t);if(e.kind==='card')return frozenCard(c,x,y,t,e.gold);if(e.kind==='shard')return shard(c,x,y,t);if(e.kind==='assessor')return assessor(c,x,y,t);
 if(e.kind==='npc'){const near=e.bow&&Math.abs(F.x-e.x)+Math.abs(F.y-e.y)<=2;sprite(c,x,y,Object.assign({},e.look||{},{dir:e.dir||'d',f:e.f||0,bow:near,npcK:e._k||(e._k=(e.id||'')+Math.random().toString(36).slice(2,8))}))}}
/* loop + input */
let last=0;function loop(now){if(!F.run)return;if(document.hidden||(document.body.classList.contains('perf')&&now-last<30)){requestAnimationFrame(loop);return}const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;F.t+=dt;if(KD.shake>0)KD.shake=Math.max(0,KD.shake-dt);
 if(F.held&&F.k<1)F.heldT=(F.heldT||0)+dt;else if(!F.held)F.heldT=0;F.running=!!F.held&&(F.joy?!!F.forceRun:(!!(KD.dollOn&&KD.dollOn())&&F.heldT>.55));
 const sp=(SPD[KD.st.spd]||4.5)*(F.running?1.35:1);
 if(F.running&&F.k<1){const ds=Math.floor(F.dist*2);if(ds!==F.lastDust){F.lastDust=ds;(F.dust||(F.dust=[])).push({x:(F.fx+(F.x-F.fx)*F.k)*T+8,y:(F.fy+(F.y-F.fy)*F.k)*T+15,t:F.t})}}
 if(F.k<1){F.k+=dt*sp;F.dist+=dt*sp;if(F.k>=1){const over=F.k-1;F.k=1;arrive().then(()=>{});if(F.held&&!KD.busy()&&F.k>=1&&tryStep(F.held))F.k=over}}
 else if(F.held&&!KD.busy())tryStep(F.held);
 try{draw()}catch(e){if(!KD.hdFail){KD.hdFail=1;console.error('[kd draw]',e)}}requestAnimationFrame(loop)}
KD.start=()=>{F.run=true;last=performance.now();requestAnimationFrame(loop)};KD.stop=()=>{F.run=false};
KD.bindInput=()=>{const o=document.getElementById('kd');
 o.querySelectorAll('[data-d]').forEach(b=>{const d=b.dataset.d;b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}F.held=d;KD.dpad&&KD.dpad(d)});['pointerup','pointercancel','lostpointercapture'].forEach(k=>b.addEventListener(k,()=>{if(F.held===d)F.held=null}))});
 document.getElementById('kdA').onclick=()=>{if(KD.onA)return KD.onA();interact()};
 document.getElementById('kdB').onclick=()=>{if(KD.onB)return KD.onB();if(KD.busy())return KD.adv();KD.menu()};
 document.getElementById('kdMenuB').onclick=()=>{if(!KD.busy()&&!KD.inBattle)KD.menu()};
 document.getElementById('kdBox').addEventListener('click',()=>KD.adv());
 KD.keyH=e=>{if(!document.getElementById('kd'))return;const m={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r'}[e.key];if(m){e.preventDefault();if(KD.dpad&&KD.inBattle)return KD.dpad(m);F.held=m}if(e.key===' '||e.key==='Enter'||e.key==='z'){e.preventDefault();document.getElementById('kdA').click()}if(e.key==='x'||e.key==='Escape'){e.preventDefault();document.getElementById('kdB').click()}};
 KD.keyU=e=>{const m={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r'}[e.key];if(m&&F.held===m)F.held=null};
 addEventListener('keydown',KD.keyH);addEventListener('keyup',KD.keyU)};
KD.unbind=()=>{removeEventListener('keydown',KD.keyH);removeEventListener('keyup',KD.keyU)};
})();
/* ---------- Kardia: battle ---------- */
(function(){
const KD=window.KD,esc=KD.esc,W8=KD.W8;
const ITEMS=KD.ITEMS={
 rice:{n:'ข้าวกล่อง',d:'ฟื้น HP 45',use:'ally',f:(A,B)=>{const h=KD.heal(B,45);return `${B.short} ฟื้น ${h} HP`}},
 coffee:{n:'กาแฟเย็น',d:'ฟื้น MP 18',use:'ally',f:(A,B)=>{const g=Math.min(B.mmp-B.mp,18);B.mp+=g;return `${B.short} MP +${g}`}},
 epi:{n:'Adrenaline auto-injector',d:'Adrenaline (epinephrine) IM ต้นขาด้านหน้า-ข้าง · first-line ของ anaphylaxis',use:'ally',f:(A,B)=>{if(B.st.ana){delete B.st.ana;KD.heal(B,12);KD.st.codex.ana=1;return `IM adrenaline ที่ต้นขาด้านหน้า-ข้างของ ${B.short} · หายใจโล่งขึ้น ผื่นค่อยๆ ยุบ`}return `${B.short} ไม่ได้มีอาการแพ้รุนแรง · เก็บไว้ก่อนดีกว่า`},keep:B=>!B.st.ana},
 antih:{n:'Cetirizine (antihistamine)',d:'ลดผื่นคัน · ไม่ใช่ยาหลักของ anaphylaxis',use:'ally',f:(A,B)=>{if(B.st.ana){KD.tip=['ana_wrong'];return `ผื่นคันของ ${B.short} ดีขึ้นเล็กน้อย แต่ยังหายใจมีเสียงวี้ด · antihistamine ไม่แก้ทางเดินหายใจหรือความดัน · first-line คือ IM adrenaline`}return `${B.short} คันน้อยลงนิดหน่อย`}},
 saline:{n:'น้ำเกลือล้างตา',d:'แก้ตาพร่า (Blind)',use:'ally',f:(A,B)=>{delete B.st.blind;return `${B.short} มองเห็นชัดขึ้น`}}};
const EN={
 wisp:{n:'Gray Wisp',hp:28,atk:9,def:3,spd:6,exp:6,coin:4},
 hound:{n:'Paper Hound',hp:44,atk:12,def:5,spd:11,exp:10,coin:6},
 ink:{n:'Ink Blot',hp:38,atk:10,def:4,spd:7,exp:9,coin:6},
 assessor:{n:'The Assessor',hp:560,atk:15,def:8,spd:8,exp:90,coin:60,boss:1}};
/* party stats */
function cap(v){return Math.max(1,Math.min(6,+v||1))}
KD.actor=m=>{const p=RGP.find(q=>q.name===m.name)||{s:[3,3,3,3,3],name:m.name,img:''};const[A,Mu,Mi,So,Wo]=p.s.map(cap),L=m.lv||1,bf=m.buff||1,hid=(m.hidden?1.25:1)*bf;
 const a={name:m.name,short:KD.nm(p),p,img:p.img,lv:L,mhp:Math.round((50+Mu*16+L*10)*bf),mmp:Math.round(16+A*6+Wo*2+L*2),atk:(6+Mu*2+L*1.6)*hid,mag:(6+A*2.2+L*1.6)*hid,def:(3+Mi*1.6+L*.9)*hid,spd:4+Wo*1.2+So*.6+L*.3,st:{},party:1,ref:m};
 a.hp=m.hp!=null?Math.min(a.mhp,m.hp):a.mhp;a.mp=m.mp!=null?Math.min(a.mmp,m.mp):a.mmp;let sk=[];try{sk=rgSkOf(p)||[]}catch(e){}a.skills=sk.slice(0,2);return a};
KD.heal=(B,n)=>{if(B.hp<=0)return 0;const h=Math.min(B.mhp-B.hp,Math.round(n));B.hp+=h;return h};
KD.expNeed=L=>Math.round(14*Math.pow(L,1.6));
/* battle state */
let B=null;
function mkEnemy(k,i){const d=EN[k];return Object.assign({k,i,st:{},maxHp:d.hp,name:d.n},d,{hp:d.hp,mhp:d.hp,mag:d.atk})}
function alive(L){return L.filter(x=>x.hp>0)}
function eff(a,k){let v=a[k];if(a.st.md)v*=.75;if(a.st.ana&&(k==='atk'||k==='def'))v*=.7;if(k==='def'&&a.st.fold)v*=2;return v}
function dmgCalc(A,D,pow,pierce){let d=pow-(pierce?0:eff(D,'def')*.7);d=Math.max(1,d*(.9+Math.random()*.2));if(D.graded)d*=1.3;if(D.st&&D.st.tag==='over')d*=1.4;if(D.st.guard)d*=.5;if(D.st.shield)d*=.65;if(!D.party&&A&&A.party&&KD.RULE&&KD.RULE[D.k]){const f=KD.RULE[D.k](A,D,B);d*=f;if(B&&!B.ruleTip&&f<1&&KD.RULEHINT[D.k]){B.ruleTip=1;B.ruleMsg=1}}return Math.max(1,Math.round(d))}
function hit(A,D,pow,o={}){if(A.st.blind&&Math.random()<.5){pop(D,'miss');return `${A.short||A.name} พลาด (ตาพร่า)`}const d=dmgCalc(A,D,pow,o.pierce);D.hitT=performance.now();D.hp=Math.max((D.party&&o.noKo)||(!D.party&&B&&B.noKoEn)?1:0,D.hp-d);pop(D,'-'+d);KD.beep(D.party?180:240,.06,.05);return `${D.short||D.name} −${d}`}
/* ---------- UI ---------- */
function ui(){let el=document.getElementById('kdBattle');el.hidden=false;el.style.cssText='position:fixed;inset:0;z-index:100009;background:#100d0c;display:flex;flex-direction:column;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px calc(env(safe-area-inset-bottom,0px) + 10px);box-sizing:border-box';
 OBon=!!(KD.OB&&KD.OB.on());el.classList.toggle('ob',OBon);if(OBon)KD.OB.css();el.innerHTML=`<canvas id="kbC" width="${OBon?640:240}" height="${OBon?360:120}" style="width:100%;max-width:520px;margin:0 auto;display:block;image-rendering:pixelated;border-radius:10px;background:#2a1d1b"></canvas>
 <div id="kbMsg" style="max-width:520px;margin:8px auto 6px;width:100%;min-height:42px;padding:8px 10px;border-radius:8px;background:#1c1a18;border:1px solid #57534e;font-size:13.5px;line-height:1.45;box-sizing:border-box"></div>
 <div id="kbParty" style="max-width:520px;margin:0 auto;width:100%;display:grid;gap:5px"></div>
 <div id="kbCmd" style="max-width:520px;margin:8px auto 0;width:100%;display:grid;grid-template-columns:1fr 1fr;gap:6px;flex:1;align-content:start"></div>`;return el}
let OBon=false;const POP=[];function pop(t,txt){POP.push({t,txt,l:1})}
function drawEnemies(){const cv=document.getElementById('kbC');if(!cv||!B)return;const c=cv.getContext('2d'),{px}=KD.spr;c.imageSmoothingEnabled=false;if(OBon){c.setTransform(2,0,0,2,0,0);KD.OB.bg(c,B)}else{c.fillStyle=B.boss?'#2d1a1a':'#22201d';c.fillRect(0,0,240,120);c.fillStyle='rgba(255,255,255,.04)';for(let i=0;i<240;i+=12)c.fillRect(i,84,6,1)}
 const E=B.en,n=E.length;E.forEach((e,i)=>{let [x,y]=OBon?KD.OB.epos(i,n):[Math.round((i+.5)*240/n),78];e.sx=x;e.sy=y;if(e.hp<=0&&!e.fade)return;if(OBon){if(e.anim){const p=(performance.now()-e.anim.t0)/700;if(p>=1)e.anim=null;else if(p<.55){x-=Math.round(7*p/.55);e.wind=p/.55}else{e.wind=0;x+=Math.round(Math.sin((p-.55)/.45*Math.PI)*26)}}else e.wind=0;c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(x,y+2,18,4,0,0,7);c.fill()}c.save();if(e.flash>0||(e.hitT&&performance.now()-e.hitT<200)){c.globalAlpha=.45}if(B.sel===e){c.fillStyle='rgba(250,199,117,.18)';c.fillRect(x-24,y-56,48,62)}
  const t=B.t;if(OBon&&KD.OB.enemy){KD.OB.enemy(c,e,x,y,t,i,drawKind);if(e.wind>0){c.save();c.globalCompositeOperation='lighter';const r=4+e.wind*10,g2=c.createRadialGradient(x,y-40,0,x,y-40,r*2);g2.addColorStop(0,`rgba(255,80,60,${.7*e.wind})`);g2.addColorStop(1,'rgba(255,80,60,0)');c.fillStyle=g2;c.fillRect(x-r*2,y-40-r*2,r*4,r*4);c.restore()}}else drawKind(c,e,x,y,t,i);
  c.restore();const w=40;c.fillStyle='#3a3633';c.fillRect(x-w/2,y+8,w,3);c.fillStyle=e.boss?'#E24B4A':'#d3d1c7';c.fillRect(x-w/2,y+8,w*Math.max(0,e.hp/e.mhp),3);c.fillStyle='#d3d1c7';c.font='7px sans-serif';c.textAlign='center';c.fillText(e.name+(e.graded?' [D]':'')+(e.st.fold?' ▣':''),x,y+20)});
 if(OBon){KD.OB.party(c,B,POP);KD.OB.turns(c,B)}
 POP.forEach(p=>{p.l-=.03;if(p.t.party)return;c.fillStyle=p.txt==='miss'?'#a8a29e':'#fde68a';c.font='bold 10px monospace';c.textAlign='center';c.fillText(p.txt,p.t.sx,p.t.sy-40-(1-p.l)*14)});for(let i=POP.length-1;i>=0;i--)if(POP[i].l<=0)POP.splice(i,1)}
function drawKind(c,e,x,y,t,i){const {px}=KD.spr;if(e.k==='wisp'){const b=Math.sin(t*3+i)*2;c.fillStyle='#cfcac0';c.beginPath();c.ellipse(x,y-18+b,10,13,0,0,7);c.fill();c.beginPath();c.moveTo(x-8,y-12+b);c.lineTo(x,y-2+b);c.lineTo(x+8,y-12+b);c.fill();px(c,x-5,y-22+b,3,3,'#3a3633');px(c,x+2,y-22+b,3,3,'#3a3633')}
  else if(e.k==='hound'){c.fillStyle=e.st.fold?'#bfb6a2':'#e7dcc4';c.fillRect(x-16,y-20,26,12);c.fillRect(x+6,y-28,12,12);c.fillRect(x-14,y-8,4,8);c.fillRect(x+2,y-8,4,8);px(c,x+14,y-25,2,2,'#222');c.strokeStyle='#a89b80';c.strokeRect(x-16,y-20,26,12);c.beginPath();c.moveTo(x-16,y-18);c.lineTo(x-24,y-26);c.stroke()}
  else if(e.k==='ink'){const b=Math.sin(t*2+i)*1.5;c.fillStyle='#14121a';c.beginPath();c.ellipse(x,y-12,16+b,12-b,0,0,7);c.fill();c.beginPath();c.arc(x-12,y-4,4,0,7);c.arc(x+13,y-3,3,0,7);c.fill();px(c,x-6,y-16,3,3,'#f1efe8');px(c,x+3,y-16,3,3,'#f1efe8')}
  else if(KD.ENDRAW&&KD.ENDRAW[e.k]){KD.ENDRAW[e.k](c,x,y,t,e,i)}
  else if(e.k==='assessor'){c.save();c.translate(x,y);c.scale(2,2);KD.spr.assessor(c,-8,-2,t);c.restore()}}
function drawParty(){const el=document.getElementById('kbParty');if(!el||!B)return;if(OBon){el.innerHTML=KD.OB.rows(B,esc);return}el.innerHTML=B.pa.map(a=>`<div style="display:flex;gap:8px;align-items:center;padding:5px 7px;border-radius:9px;background:${B.cur===a?'#2c2a26':'#1c1a18'};border:1px solid ${B.cur===a?'#FAC775':'transparent'};opacity:${a.hp>0?1:.45}">
 <img src="${esc(a.img)}" alt="" style="width:30px;height:36px;border-radius:5px;object-fit:cover;object-position:50% 15%"><div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between;font-size:12.5px"><b>${esc(a.short)} <span style="font-weight:400;color:#a8a29e">Lv${a.lv}</span></b><span>${a.hp}/${a.mhp}</span></div>
 <div class="bar"><i style="width:${a.hp/a.mhp*100}%;background:#97C459"></i></div><div style="display:flex;justify-content:space-between;font-size:11px;color:#a8a29e;margin-top:2px"><span>${[a.st.ana?'🫁 anaphylaxis':'',a.st.md?'▼ Mark Down':'',a.st.blind?'◌ ตาพร่า':'',a.st.tag==='over'?'🏷️ แพงเกิน (+40% ดาเมจ)':'',a.st.tag==='worth'?'🏷️ ไร้ค่า (ข้ามเทิร์น)':'',a.st.guard?'🛡️':''].filter(Boolean).join(' · ')}</span><span>MP ${a.mp}/${a.mmp}</span></div></div></div>`).join('')}
function msg(t){const m=document.getElementById('kbMsg');if(m)m.textContent=t}
function cmdBtns(list){const el=document.getElementById('kbCmd');el.innerHTML='';return new Promise(res=>{list.forEach(([l,v,dis,sub])=>{const b=document.createElement('button');b.type='button';b.innerHTML=l+(sub?`<small style="display:block;font-size:10.5px;color:#a8a29e;font-weight:400">${sub}</small>`:'');b.disabled=!!dis;b.style.cssText='padding:10px;border-radius:10px;border:1px solid #57534e;background:#1c1a18;color:#f1efe8;font:inherit;font-size:14px;font-weight:600;text-align:left;'+(dis?'opacity:.4':'');b.onclick=()=>{KD.beep(520,.04,.03);res(v)};el.appendChild(b)})})}
async function pickTarget(list,label){B.sel=null;const v=await cmdBtns(list.map(t=>[esc(t.short||t.name)+(t.party?` <small style="color:#a8a29e">${t.hp}/${t.mhp}</small>`:''),t]).concat([['← กลับ','back']]));B.sel=null;return v}
/* ---------- commands ---------- */
async function chooseCmd(A){B.cur=A;drawParty();msg(`${A.short} จะทำอะไร?`);
 for(;;){const opts=[['⚔️ Attack','atk'],['✦ Skill','sk',!A.skills.length],['💭 Recall','rec',0,'ล้าง debuff เพื่อน'],['🛡️ Guard','grd'],['🎒 Item','item',!Object.values(KD.st.inv).some(n=>n>0)]];
  if(A.isBearer&&KD.st.flags.grade)opts.push(['🔖 Grade','grade',0,'ประทับเกรดศัตรู']);if(B.random)opts.push(['🏃 Run','run']);
  const c=await cmdBtns(opts);
  if(c==='atk'){const t=await pickTarget(alive(B.en));if(t==='back')continue;return {A,type:'atk',t}}
  if(c==='grd')return {A,type:'grd'};
  if(c==='run')return {A,type:'run'};
  if(c==='grade'){const t=await pickTarget(alive(B.en).filter(e=>!e.graded));if(!t||t==='back')continue;return {A,type:'grade',t}}
  if(c==='rec'){const t=await pickTarget(alive(B.pa));if(t==='back')continue;return {A,type:'rec',t}}
  if(c==='sk'){const s=await cmdBtns(A.skills.map((s,i)=>[esc(s.n),i,A.mp<skCost(s),`${skCost(s)} MP · ${esc(String(s.d||'').slice(0,46))}`]).concat([['← กลับ','back']]));if(s==='back')continue;const sk=A.skills[s],k=skKind(sk);let t=null;if(k==='dmg'){t=await pickTarget(alive(B.en));if(t==='back')continue}else if(k==='heal'){t=await pickTarget(alive(B.pa));if(t==='back')continue}return {A,type:'sk',sk,t}}
  if(c==='item'){const inv=KD.st.inv;const ks=Object.keys(inv).filter(k=>inv[k]>0&&ITEMS[k]);const it=await cmdBtns(ks.map(k=>[`${esc(ITEMS[k].n)} ×${inv[k]}`,k,0,esc(ITEMS[k].d)]).concat([['← กลับ','back']]));if(it==='back')continue;const t=await pickTarget(B.pa.filter(a=>a.hp>0));if(t==='back')continue;return {A,type:'item',it,t}}}}
function skCost(s){return Math.max(3,Math.round((s.mp||10)*.4))}
function skKind(s){const e=s.e||{};if(e.heal||e.healPct||e.healLow)return 'heal';if(e.healTeam)return 'healAll';if(e.teamShield||e.shield||e.dodgeNext)return 'buff';return 'dmg'}
function statV(A,i){return cap((A.p.s||[])[i]||3)}
function doSkill(A,sk,t){const e=sk.e||{},k=skKind(sk),out=[];A.mp-=skCost(sk);
 if(k==='heal'){const h=KD.heal(t,(e.heal||16)*1.6+A.mag*.9);out.push(`${t.short} ฟื้น ${h} HP`)}
 else if(k==='healAll'){B.pa.forEach(x=>{const h=KD.heal(x,x.mhp*(e.healTeam||.15)*1.4+A.mag*.4);if(h)out.push(`${x.short} +${h}`)})}
 else if(k==='buff'){B.pa.forEach(x=>{if(x.hp>0)x.st.shield=2});out.push('ทั้งทีมได้โล่ 2 เทิร์น')}
 else{const base=e.dmg?(e.dmg[0]+statV(A,e.dmg[1]||0)*(e.dmg[2]||1)):16;const useMag=e.dmg&&e.dmg[1]===0;const pow=base*1.25+(useMag?A.mag:A.atk)*.95;const hits=e.hits?Math.min(4,e.hits[0]):1;
  for(let h=0;h<hits&&t.hp>0;h++)out.push(hit(A,t,hits>1?pow*.45:pow,{pierce:e.pierce}));
  if(t.hp>0&&(e.stun||e.conf||e.silence)&&Math.random()<.5){t.st.stun=1;out.push(`${t.name} มึน`)}
  if(e.lifesteal){const h=KD.heal(A,8);if(h)out.push(`ดูด ${h}`)}if(e.vulnE&&t.hp>0){t.graded=true}}
 return `✦ ${sk.n}: ${out.join(' · ')}`}
/* ---------- enemy AI ---------- */
function enemyAct(E){const P=alive(B.pa);if(!P.length)return null;const tg=P[Math.floor(Math.random()*P.length)];if(KD.ENAI&&KD.ENAI[E.k])return KD.ENAI[E.k](E,tg,P,{hit,B,mkEnemy,pop});
 if(E.k==='wisp'){if(Math.random()<.3&&tg.mp>0){const d=Math.min(tg.mp,5);tg.mp-=d;E.hp=Math.min(E.mhp,E.hp+4);return `${E.name} ดูดพลัง ${tg.short} MP −${d}`}return `${E.name} พุ่งชน · `+hit(E,tg,E.atk*1.5)}
 if(E.k==='hound'){E.turn=(E.turn||0)+1;delete E.st.fold;if(E.turn%3===0){E.st.fold=1;return `${E.name} พับตัวเป็นโล่`}return `${E.name} กัด · `+hit(E,tg,E.atk*1.5)}
 if(E.k==='ink'){if(Math.random()<.4&&!tg.st.blind){tg.st.blind=2;return `${E.name} พ่นหมึก · ${tg.short} ตาพร่า`}return `${E.name} ซัด · `+hit(E,tg,E.atk*1.5)}
 if(E.k==='assessor'){E.turn=(E.turn||0)+1;if(E.hp<E.mhp*.5&&!E.summon){E.summon=1;B.en.push(mkEnemy('wisp',B.en.length),mkEnemy('wisp',B.en.length+1));return '"Supplementary assessment." · Gray Wisp ×2 ปรากฏ'}
  const cyc=E.turn%4;if(cyc===2&&!P.some(x=>x.st.ana)){tg.st.ana=1;B.anaTip=1;return `"Allergic to the truth? D−." · หมึกแห่งการประเมินกระเซ็นใส่ ${tg.short} · ผื่นลมพิษขึ้นทั้งตัว หายใจมีเสียงวี้ด (anaphylaxis)`}
  if(cyc===3||cyc===0&&Math.random()<.5){tg.st.md=3;return `"Mark Down." · ${tg.short} ค่าพลังลด (ATK/DEF −25%)`}
  return `"C. C. D. Unremarkable." · ${P.map(x=>hit(E,x,E.atk*1.1)).join(' · ')}`}
 return null}
/* ---------- main ---------- */
KD.battle=async(kinds,opt={})=>{const s=KD.st;KD.inBattle=true;KD.F.held=null;
 const start=()=>{B={en:kinds.map(mkEnemy),pa:(opt.party||s.party.slice(0,4)).map(m=>{const a=KD.actor(m);a.isBearer=m.name===s.p;return a}),t:0,random:opt.random,boss:kinds.some(k=>EN[k]&&EN[k].boss),round:0,noKoEn:!!opt.forceLose};KD.acts=B.pa};
 start();const el=ui();let raf=0;const loop=()=>{if(!B)return;B.t+=.016;try{drawEnemies()}catch(e){if(!KD._be){KD._be=1;console.error('[kd battle draw]',e)}}raf=requestAnimationFrame(loop)};loop();drawParty();
 KD.beep(330,.12,.05);msg(opt.intro||`${B.en.map(e=>e.name).join(', ')} ปรากฏตัว!`);await W8(900);{const rk=kinds.find(k=>KD.RULEHINT&&KD.RULEHINT[k]);if(rk){msg(KD.RULEHINT[rk]);await W8(3200)}}
 let result=null;
 while(!result){B.round++;const cmds=[];
  if(opt.forceLose&&B.round>opt.forceLose){msg(opt.loseMsg||'');await W8(2200);B.pa.forEach(a=>{a.hp=0;pop(a,'✕')});drawParty();await W8(1000);result='lose';break}
  for(const A of B.pa){if(A.hp<=0)continue;if(A.st.stun){delete A.st.stun;continue}if(A.st.tag==='worth'){if(--A.st.tagT<=0)delete A.st.tag;msg(`🏷️ ${A.short} ถูกตีราคา "ไร้ค่า" · ข้ามเทิร์น (ใช้ Recall ล้างได้)`);await W8(900);continue}if(opt.scripted&&B.round===1&&opt.tutorial){}cmds.push(await chooseCmd(A));if(cmds[cmds.length-1].type==='run')break}
  B.cur=null;drawParty();document.getElementById('kbCmd').innerHTML='';
  const run=cmds.find(c=>c.type==='run');if(run){if(Math.random()<.65){msg('หนีพ้น!');await W8(700);result='run';break}msg('หนีไม่พ้น!');await W8(700)}
  const acts=cmds.filter(c=>c.type!=='run').map(c=>({...c,spd:eff(c.A,'spd')+Math.random()*3}));
  alive(B.en).forEach(E=>{if(E.st.stun){delete E.st.stun;return}acts.push({E,spd:E.spd+Math.random()*3})});acts.sort((a,b)=>b.spd-a.spd);
  for(const a of acts){if(result)break;if(a.A&&a.A.hp<=0)continue;if(a.E&&a.E.hp<=0)continue;let t;
   if(a.E){if(OBon){B.acting=a.E;a.E.anim={k:'wind',t0:performance.now()};await W8(400)}t=enemyAct(a.E)}else{const A=a.A;if(A.ref)A.ref.used=(A.ref.used||0)+1;let tg=a.t;if(tg&&!tg.party&&tg.hp<=0)tg=alive(B.en)[0];if(!tg&&(a.type==='atk'||a.type==='grade'))tg=alive(B.en)[0];
    if(OBon){B.acting=A;const dmgT=a.type==='atk'||a.type==='grade'||(a.type==='sk'&&skKind(a.sk)==='dmg');const at=tg&&tg.hp>0?tg:alive(B.en)[0];const sk=a.type==='sk'?skKind(a.sk):null;if(dmgT&&at){A.anim={k:'dash',t0:performance.now(),to:at,ms:660};await W8(310);KD.OB.addFx(a.type==='grade'?'stamp':sk==='dmg'?'slash':'impact',at,A)}else{const col=a.type==='sk'?(sk==='heal'||sk==='healAll'?'150,230,140':sk==='buff'?'140,190,255':'200,170,255'):a.type==='item'?'150,230,140':a.type==='rec'?'200,160,255':'250,199,117';A.anim={k:a.type==='item'?'item':'cast',t0:performance.now(),ms:760,col};
     const tgt=tg&&tg.party?tg:A;if(a.type==='item')KD.OB.addFx('toss',tgt,A);await W8(300);
     if(sk==='heal')KD.OB.addFx('heal',tgt,A);else if(sk==='healAll')B.pa.forEach(x=>x.hp>0&&KD.OB.addFx('heal',x,A));else if(sk==='buff')B.pa.forEach(x=>x.hp>0&&KD.OB.addFx('shield',x,A));else if(a.type==='item')KD.OB.addFx('heal',tgt,A);else if(a.type==='grd')KD.OB.addFx('shield',A,A);else if(a.type==='rec')KD.OB.addFx('echo',A,A)}}
    if(a.type==='atk')t=`${A.short} โจมตี · `+hit(A,tg,eff(A,'atk')*1.6);
    else if(a.type==='grd'){A.st.guard=1;t=`${A.short} ตั้งการ์ด`}
    else if(a.type==='grade'){if(tg){tg.graded=true;s.judg=(s.judg||0)+1;t=`🔖 ${A.short} ประทับตรา: "${tg.name} — D." · มันรับดาเมจ +30%`;KD.beep(140,.2,.06,'sawtooth')}}
    else if(a.type==='rec'){const x=a.t;const had=[x.st.md&&'Mark Down',x.st.blind&&'ตาพร่า',x.st.tag&&'ป้ายราคา'].filter(Boolean);delete x.st.md;delete x.st.blind;delete x.st.tag;KD.heal(x,6);t=`💭 ${A.short} นึกถึง ${x.short} ให้ชัดๆ`+(had.length?` · หาย ${had.join(', ')}`:' · ใจสงบขึ้น')+(x.st.ana?' · แต่ anaphylaxis ต้องรักษาด้วยยา':'')}
    else if(a.type==='sk')t=doSkill(A,a.sk,a.t&&a.t.hp>0?a.t:(skKind(a.sk)==='dmg'?alive(B.en)[0]:A));
    else if(a.type==='item'){s.inv[a.it]--;t=`🎒 ${ITEMS[a.it].n}: `+ITEMS[a.it].f(A,a.t)}}
   if(t){msg(t);drawParty();await W8(950)}
   if(B.ruleMsg){B.ruleMsg=0;const rk=B.en.find(e=>KD.RULEHINT&&KD.RULEHINT[e.k]);if(rk){msg('💡 '+KD.RULEHINT[rk.k]);await W8(2200)}}
   if(B.anaTip&&!s.flags.anaTip){s.flags.anaTip=1;B.anaTip=0;msg('Tally: "ผื่นทั้งตัว หายใจวี้ด หลังสัมผัสสิ่งกระตุ้น — นั่นคือ anaphylaxis! first-line คือ IM adrenaline · ดูในกระเป๋าเลย!"');await W8(2600)}
   if(!alive(B.en).length)result='win';else if(!alive(B.pa).length)result='lose'}
  if(result)break;
  B.pa.forEach(x=>{x.lastGuard=!!x.st.guard;delete x.st.guard;if(x.st.shield&&--x.st.shield<=0)delete x.st.shield;if(x.st.md&&--x.st.md<=0)delete x.st.md;if(x.st.blind&&--x.st.blind<=0)delete x.st.blind;if(x.st.ana&&x.hp>0){const d=Math.max(1,Math.round(x.mhp*.08));x.hp=Math.max(1,x.hp-d);pop(x,'-'+d)}});
  if(opt.onRound){const ot=opt.onRound(B,{hit,pop,alive});if(ot){msg(ot);drawParty();await W8(1500)}if(!alive(B.en).length){result='win';break}}
  if(B.pa.some(x=>x.st.ana)){msg('🫁 anaphylaxis: HP ลดทุกเทิร์น จนกว่าจะได้รับการรักษา');drawParty();await W8(800)}}
 if(OBon&&result==='win'){B.win=performance.now();B.cur=null;B.acting=null;KD.beep(784,.15,.05,'triangle');setTimeout(()=>KD.beep(1046,.3,.05,'triangle'),160);await W8(1600)}
 cancelAnimationFrame(raf);
 if(result==='win'){const ex=B.en.reduce((a,e)=>a+e.exp,0),co=B.en.reduce((a,e)=>a+e.coin,0);s.coins+=co;const lines=[`ชนะ! +${ex} EXP · +${co} เหรียญ`];
  B.pa.forEach(a=>{const m=a.ref;m.exp=(m.exp||0)+ex;while(m.exp>=KD.expNeed(m.lv)){m.exp-=KD.expNeed(m.lv);m.lv++;lines.push(`⬆️ ${a.short} Lv ${m.lv}!`);KD.chime()}m.hp=Math.max(1,a.hp);m.mp=a.mp;if(m.lv>a.lv){const n=KD.actor(m);m.hp=Math.min(n.mhp,m.hp+12)}});
  msg(lines.join(' · '));await cmdBtns([['ต่อไป',1]])}
 else if(result==='lose'&&opt.forceLose){s.party.forEach(m=>{m.hp=null;m.mp=null})}
 else if(result==='lose'){msg('ทุกคนล้มลง… Tally ดึงพวกคุณกลับมาจากความเทา');const r=await cmdBtns(opt.random?[['กลับไปตั้งหลัก',1]]:[['ลองอีกครั้ง',1]]);
  if(!opt.random){s.party.forEach(m=>{m.hp=null;m.mp=null});document.getElementById('kdBattle').hidden=true;KD.inBattle=false;B=null;return KD.battle(kinds,opt)}
  s.party.forEach(m=>{const a=KD.actor(Object.assign({},m,{hp:null}));m.hp=Math.round(a.mhp*.5)})}
 else{B.pa.forEach(a=>{a.ref.hp=Math.max(1,a.hp);a.ref.mp=a.mp})}
 document.getElementById('kdBattle').hidden=true;KD.inBattle=false;const res=result;B=null;KD.acts=null;KD.save();return res};
KD.EN=EN;
})();
/* ---------- Kardia: chapter 1 story, menus, entry ---------- */
(function(){
const KD=window.KD,esc=KD.esc,W8=KD.W8,nm=KD.nm;
const ITT='อิทธิพัทธ์ ธีราวัฒนานนท์',PAC='พชร เพชรโชติ',CH2=Date.parse('2026-12-03T00:00:00+07:00');
const F=()=>KD.st.flags;
const P=n=>RGP.find(q=>q.name===n);
const face=n=>{const p=P(n);return p?{img:p.img}:{k:'villager'}};
KD.look=n=>{const p=P(n)||{},cat=p.cat;let body='#5f6f86',dark='#3d4a5c';if(cat==='ง'){body='#556b2f';dark='#3b4a20'}else if(cat==='จ'){body='#185FA5';dark='#0C447C'}else if(cat==='ญ'){body='#8a3a4a';dark='#5e2632'}
 let h=0;for(const c of String(n))h=(h*31+c.charCodeAt(0))>>>0;const hair=['#2a1d14','#1e1a18','#3a2a1c','#4a3424'][h%4];return {hair,body,dark,acc:n===ITT?'bell':null,nm:n}};
const GRAY={hair:'#6d6a64',body:'#8a877f',dark:'#5f5c56',skin:'#c9c4bb'};
const TALLY={k:'fox'};
const sayT=l=>KD.say('Tally',l,TALLY);
/* ---------- tile edits (freeing strangers) ---------- */
KD.setTile=(m,x,y,ch)=>{m.g[y][x]=ch;const T=16;[m.cC,m.gC].forEach((cv,i)=>{const c=cv.getContext('2d');KD.TL[ch].d(c,x*T,y*T);if(i===1){const d=c.getImageData(x*T,y*T,T,T),a=d.data;for(let j=0;j<a.length;j+=4){const v=(a[j]*.3+a[j+1]*.59+a[j+2]*.11)*.74;a[j]=v;a[j+1]=v;a[j+2]=v+5}c.putImageData(d,x*T,y*T)}});m.hd=null};
/* ---------- Recall ---------- */
async function recall(p,o={}){const pros=(p.notes&&p.notes.pros||[]).filter(Boolean),pro=pros[0]||'ทำงานของตัวเองเงียบๆ เสมอ';let score=0;
 const q1=await KD.choose('Recall',`What was ${nm(p)} actually good at?`,KD.shuffle([[pro,2],['I never really noticed.',0],['Whatever their card says.',-1]]),{k:'card'});score+=q1;
 const q2=await KD.choose('Recall',`When did you last really talk to ${nm(p)}?`,KD.shuffle([['Not long ago. I should do it more.',2],["I can't remember.",0],['Why would I?',-1]]),{k:'card'});score+=q2;
 const q3=await KD.choose('Recall',`What would you say to ${nm(p)} now?`,[['"I see you."',2],['"Sorry it took this long."',2],['…(say nothing)',-1]],{k:'card'});score+=q3;
 const s=KD.st;if(score<=0)s.judg=(s.judg||0)+2;else if(score>=5)s.judg=Math.max(0,(s.judg||0)-1);(s.recalls=s.recalls||[]).push({n:p.name,score});return score}
KD.shuffle=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
function join(name,hidden){const s=KD.st;if(s.party.some(m=>m.name===name))return;const lv=s.party[0].lv;s.party.push({name,lv,exp:0,hidden:hidden?1:0});KD.chime()}
/* ---------- forgotten one ---------- */
function pickForgotten(pn){let w={};try{w=brWins()||{}}catch(e){}const pool=PEOPLE.filter(p=>!p.npc&&p.name!==pn&&p.name!==ITT&&p.name!==PAC);const min=Math.min(...pool.map(p=>w[p.name]||0));const L=pool.filter(p=>(w[p.name]||0)===min);let h=0;for(const c of pn)h=(h*31+c.charCodeAt(0))>>>0;return (L[h%L.length]||pool[0]).name}
/* ---------- events per map ---------- */
KD.storyEvents=()=>{const ev={meadow:{ev:[],exits:[]},village:{ev:[],exits:[]},hollow:{ev:[],exits:[]}};
 /* meadow */
 ev.meadow.ev.push({id:'tally1',kind:'fox',x:6,y:10,show:()=>!F().leftMeadow,talk:async()=>{if(!F().tut)await sayT(['Walk east along the path.','Careful. The wisps drift around in the tall grass.']);else if(!F().freed1)await sayT(['The card by the path, just south.','Somebody is in there. Go and remember them.']);else await sayT(['The village is east.',"Let's see if anyone else is still coloured."])}});
 ev.meadow.ev.push({id:'tut',x:10,y:11,solid:false,show:()=>!F().tut,touch:async()=>{F().tut=1;await sayT(['Wait! Gray Wisps!','They feed on colour. Hit them before they hit you.','Attack, Guard, Item. You know how this goes.']);await KD.battle(['wisp'],{intro:'Gray Wisp ลอยเข้ามา!',tutorial:1});await sayT(['See? Not so scary.','Your numbers, ATK, DEF, all of it…',"that's what the world thinks you are.","Doesn't mean it's right."])}});
 ev.meadow.ev.push({id:'forgot',kind:'card',gold:1,x:9,y:14,show:()=>!F().freed1,talk:async()=>{const s=KD.st,p=P(s.forgot);await KD.say('Frozen card',['A card stuck in the ground, flat and gray.',`The face… you know this face. ${nm(p)}.`,'A gold seal is stamped across it. Grade: D.','The D is written in the same handwriting as your own name.'],{k:'card'});
  await sayT(["You can call them back.",'Remember them. Properly.']);const sc=await recall(p);F().freed1=1;KD.addColour('meadow',.12,[9,14,score2r(sc)]);
  await KD.fade(.6,250);await KD.fade(0,350);await KD.say(nm(p),sc>0?['…',"I was waiting for someone to look at me again.",'Thanks. I mean it.']:['…oh. It\'s you.','Thanks for getting me out, I guess.'],face(p.name));join(p.name,true);
  await sayT([`${nm(p)} joined the party.`,"Their card said D. Funny. They don't fight like a D."]);
  await sayT(['One more thing.','That crest on your hand. The blank one.','I think… it can stamp things. Grade them.','Use it in battle if you have to.']);F().grade=1;KD.save()}});
 [[12,4],[16,5],[11,7]].forEach(([x,y],i)=>ev.meadow.ev.push({id:'str'+i,x,y,draw:()=>{},show:()=>!F()['str'+i],talk:async(e)=>{const v=await KD.choose('A stranger',`A frozen stranger. Their seal says ${['C−','D','C'][i]}.`,[['Look closely at them',1],['Walk away',0]]);if(!v)return;F()['str'+i]=1;KD.st.judg=Math.max(0,(KD.st.judg||0)-1);KD.setTile(KD.maps.meadow,x,y,'.');KD.addColour('meadow',.03,[x,y,1.6]);KD.st.coins+=3;await KD.say('',['You look at their face until it stops being a grade.','Colour runs back into them. They nod and walk off into the gray.','(+3 เหรียญ)'])}}));
 ev.meadow.exits.push({x:29,y:11,to:'village',tx:1,ty:12,dir:'r',cond:()=>F().freed1,no:()=>sayT(['Wait.','The card by the path, south of here.',"Someone's in there."]),after:async()=>{F().leftMeadow=1;if(!F().villageIn){F().villageIn=1;await sayT(['A village.','Everyone here wears a grade on their chest.',"Let's find whoever's in charge."])}}});
 /* village */
 const V=ev.village.ev;
 V.push({id:'tally2',kind:'fox',x:2,y:11,show:()=>F().villageIn&&!F().night,talk:async()=>{if(!F().quest)await sayT(['Try the old woman with the lamp. North-west, by the first house.']);else if(!F().pipQ)await sayT(['The road north leads to Wisp Hollow.','Someone small is standing in the way.']);else await sayT(['Three Ember Shards, in the Hollow. North road.'])}});
 V.push({id:'wick',kind:'npc',x:6,y:8,look:{hair:'#d8d4cc',body:'#7d5a8c',dark:'#4d3757',acc:'shawl',acc2:'lamp',get lampCol(){return F().dawn||F().quest&&0?'#EF9F27':'#9a968e'}},talk:async()=>{const f=F();const W=['Grandmother Wick'],wf={k:'wick'};
  if(f.dawn){await KD.say('Grandmother Wick',['Look at my lamp. Orange again.','You held it like the old officials held their pens. Steady. Careful.','Ha. Old eyes. Rest now, dear.'],wf);return}
  if(!f.quest){await KD.say('Grandmother Wick',["Coloured folk. Haven't seen your kind in years.",'My lamp went gray when the Grader\'s men came. So did the village.','Bring me three Ember Shards from Wisp Hollow, north of here.','With them I can light it again, and maybe we\'ll see colour.'],wf);f.quest=1;KD.save();return}
  const sh=['sh0','sh1','sh2'].filter(k=>f[k]).length;if(sh<3){const r=await KD.choose('Grandmother Wick',`Shards: ${sh}/3. Rest by my lamp a while?`,[['Rest (heal everyone)',1],['Not now',0]],wf);if(r){KD.st.party.forEach(m=>{m.hp=null;m.mp=null});await KD.fade(1,300);await KD.fade(0,300);await KD.say('',['Everyone feels rested.'])}return}}});
 V.push({id:'pip',kind:'npc',x:14,y:2,look:{hair:'#6b4424',body:'#8b6f47',dark:'#5a4630'},show:()=>!F().pipQ,talk:async()=>pipScene()});
 V.push({id:'pipOk',kind:'npc',x:16,y:9,look:{hair:'#6b4424',body:'#8b6f47',dark:'#5a4630'},show:()=>F().dawn,talk:async()=>KD.say('Pip',F().caseScore>=3?['The fever doctor said I was in the "critical phase".','You noticed the warning signs. Thank you.']:['I\'m getting better. Slowly.','Mum says you helped.'],{k:'pip'})});
 V.push({id:'mom',kind:'npc',x:20,y:8,look:{hair:'#3a2a1c',body:'#4a7a6a',dark:'#2f4f44'},talk:async()=>KD.say("Pip's mother",F().pipQ?['Pip is resting inside.','Thank you for looking at her properly.']:["Have you seen my Pip? Little one, patched coat.","She's had a fever for days. I gave her something for it…"],{k:'mom'})});
 V.push({id:'moth',kind:'npc',x:6,y:20,fixed:1,dir:'u',look:{hair:'#555',body:'#6b4f36',dark:'#3a2a1c'},talk:async()=>shop()});
 V.push({id:'board',x:12,y:10,draw:()=>{},talk:async()=>{await KD.say('Noticeboard',['RANKINGS OF HOLLOW VILLAGE.','The top line is blank, as if a name was scraped off.','The lowest names are crossed out in gold ink.'])}});
 [[11,15,'"Morning. Don\'t mind me."'],[16,9,'"We bow to coloured folk. Habit."'],[22,13,'"My badge says C. I used to bake bread."'],[8,14,'"You look… familiar. Never mind."']].forEach(([x,y,l],i)=>V.push({id:'vil'+i,kind:'npc',x,y,bow:1,look:GRAY,show:()=>!F().night||F().dawn,talk:async()=>{await KD.say('Villager',[F().dawn?'"Is that… colour on my sleeves?"':l],{k:'villager'})}}));
 V.push({id:'assessor',kind:'assessor',x:14,y:9,show:()=>F().night&&!F().bossDone,talk:async()=>bossScene()});
 V.push({id:'herald',kind:'npc',x:13,y:9,look:Object.assign({},KD.look(ITT)),show:()=>F().dawn,talk:async()=>KD.say(nm(P(ITT)),['HEAR YE, HEAR YE!','Hollow Village has colour again!',`All thanks to ${nm(P(KD.st.p))}!`],face(ITT))});
 V.push({id:'edge',x:1,y:12,solid:false,show:()=>F().dawn&&!F().done,touch:async()=>endingScene()});
 ev.village.exits.push({x:0,y:12,to:'meadow',tx:28,ty:11,dir:'l',cond:()=>!F().night,no:()=>sayT(["Not now. Something's coming."])});
 ev.village.exits.push({x:14,y:0,to:'hollow',tx:5,ty:12,dir:'u',cond:()=>F().pipQ&&F().quest,no:()=>sayT([F().quest?'Someone small is blocking the road.':'Talk to the lamp lady first. North-west.'])});
 /* hollow */
 const H=ev.hollow.ev;[[3,4],[19,3],[30,9]].forEach(([x,y],i)=>H.push({id:'sh'+i,kind:'shard',x,y,solid:false,show:()=>!F()['sh'+i],touch:async()=>{F()['sh'+i]=1;KD.chime();const n=['sh0','sh1','sh2'].filter(k=>F()[k]).length;await KD.say('',[`Ember Shard (${n}/3). It is warm, the only warm thing here.`]);if(n===3&&F().freed2)await sayT(['That\'s all three. Back to Wick!'])}}));
 H.push({id:'herald',kind:'card',gold:1,x:29,y:5,show:()=>!F().freed2,talk:async()=>{const p=P(ITT);await KD.say('Frozen card',['A frozen card, ringing faintly. A muffled bell.',`${nm(p)}.`],{k:'card'});const sc=await recall(p);F().freed2=1;KD.addColour('hollow',.15,[29,5,3]);await KD.fade(.6,250);await KD.fade(0,350);
  await KD.say(nm(p),['—AND HEAR YE, HEAR YE—','…wait. Where am I?','Why is everything gray? Why am I wearing a tabard?'],face(ITT));await KD.say(nm(p),['Kardia? The Grader?','Hah. We were all graded by someone, I guess.','Fine. I\'m coming with you. My bell finds hidden paths.'],face(ITT));join(ITT,false);await sayT([`${nm(p)} joined the party.`]);KD.save()}});
 H.push({id:'decree',x:27,y:2,draw:()=>{},talk:async()=>{await KD.say('A decree nailed to the wall',['"By order of the Grader,','the unremarkable shall be filed."','Under the gold seal, a signature has been scratched out.','Only the first letter is left. It looks like yours.'])}});
 ev.hollow.exits.push({x:5,y:13,to:'village',tx:14,ty:1,dir:'d',after:async()=>{const f=F();if(['sh0','sh1','sh2'].every(k=>f[k])&&f.freed2&&!f.night)await nightScene()}});
 return ev};
function score2r(s){return s>=5?3.2:s>0?2.2:1.2}
/* ---------- Pip + dengue case ---------- */
async function pipScene(){const f=F(),pf={k:'pip'};
 await KD.say('Pip',['Stop.','You\'re the coloured one everyone\'s bowing to.'],pf);
 const a=await KD.choose('Pip','Who gave you the right to judge?',[['"Nobody."','nobody'],['"The Grader."','grader'],['…(say nothing)','silent']],pf);f.pipAns=a;
 await KD.say('Pip',[a==='nobody'?'Hm. Then don\'t.':a==='grader'?'…Then I don\'t like you.':'…','…','I feel… dizzy…'],pf);KD.shake=.4;await W8(400);
 await KD.say("Pip's mother",['PIP!','She\'s had a fever four days. It finally broke this morning, but now she\'s worse!','Please, you\'re coloured, you must know something!'],{k:'mom'});
 const sc=await KD.caseDengue();f.caseScore=sc;f.pipQ=1;KD.st.codex.dengue=1;
 await KD.say("Pip's mother",sc>=3?['I\'ll take her to Wick\'s infirmary right now. Fluids, rest, no more of that fever pill.','Thank you. You actually looked at her.']:['We\'ll take her to Wick\'s infirmary.','Thank you for trying.'],{k:'mom'});
 await sayT(['The road north is clear now.','Wisp Hollow. Three shards.']);KD.save()}
KD.caseDengue=()=>new Promise(res=>{const pn=document.createElement('div');pn.className='kd-panel';document.getElementById('kd').appendChild(pn);KD.lock=true;
 const H=[['ไข้มากี่วัน ลักษณะไข้เป็นอย่างไร?','ไข้สูงลอย 3 วัน วันนี้ (วันที่ 4) ไข้ลดลงแล้ว แต่ซึมลง',1],['อาเจียนบ่อยแค่ไหน?','อาเจียน 4 ครั้งตั้งแต่เช้า กินอะไรแทบไม่ได้',1],['มีเลือดออกที่ไหนไหม?','เลือดกำเดาไหลเมื่อคืน เหงือกมีเลือดซึม',1],['ปวดท้องไหม?','ปวดท้องใต้ชายโครงขวา กดแล้วร้อง',1],['กินยาอะไรมาบ้าง?','แม่ให้ ibuprofen เพราะไข้ไม่ลง',1],['มีคนแถวบ้านป่วยแบบนี้ไหม?','เพื่อนบ้าน 2 คนเป็นไข้เลือดออกเดือนนี้',0]];
 let picked=[],step=0,score=0,test=null;
 const card=(t,b)=>`<div class="kd-row" style="display:block"><b>${t}</b><div style="font-size:13.5px;color:#d6d3d1;margin-top:3px">${b}</div></div>`;
 const head=`<h3>🩺 ผู้ป่วยใน Kardia · Peds</h3><div class="kd-row" style="display:block;font-size:13.5px"><b>Pip</b> หญิง 8 ปี · <b>CC:</b> ไข้ 4 วัน วันนี้ไข้ลดแต่ซึมลง</div>`;
 const R=()=>{let h=head;
  if(step===0){h+=`<p style="font-size:13px;color:#a8a29e">ซักประวัติ: เลือกถาม 3 ข้อ (${picked.length}/3)</p>`+picked.map(i=>card('✓ '+H[i][0],H[i][1])).join('')+(picked.length<3?H.map((q,i)=>picked.includes(i)?'':`<button class="kd-btn" data-h="${i}">${q[0]}</button>`).join(''):`<button class="kd-btn pri" data-go="1">ตรวจร่างกาย →</button>`)}
  if(step>=1){h+=picked.map(i=>card(H[i][0],H[i][1])).join('');h+=card('ตรวจร่างกาย','T 37.2°C · PR 118/min · BP 102/80 mmHg · RR 24/min · capillary refill 2 วินาที · ซึม ปลุกตื่น · ตับโต 2 cm ใต้ชายโครงขวา กดเจ็บ · tourniquet test positive')}
  if(step===1){h+=`<p style="font-size:13px;color:#a8a29e">ส่งตรวจ 1 อย่าง</p>`+[['CBC',0],['Dengue NS1 Ag',1],['Hemoculture',2],['CXR',3]].map(([n,i])=>`<button class="kd-btn" data-t="${i}">${n}</button>`).join('')}
  if(step>=2){const T=[['CBC','Hct 46% (baseline ที่คลินิกเมื่อ 2 วันก่อน 38%, เพิ่ม ~21%) · WBC 3,200 · Plt 45,000 (จาก 130,000)'],['Dengue NS1 Ag','Negative · NS1 มักลบได้หลังวันที่ 4–5 ของไข้ ผลลบไม่ตัดโรค และไม่เปลี่ยนการดูแลตอนนี้ · ควรดู CBC'],['Hemoculture','รอผล 2–3 วัน · ไม่ช่วยตัดสินใจตอนนี้ · ควรดู CBC'],['CXR','Right pleural effusion เล็กน้อย · ช่วยยืนยัน plasma leakage แต่สิ่งที่ใช้ติดตามคือ CBC']];h+=card('ผล: '+T[test][0],T[test][1]);if(test!==0)h+=card('CBC (ทีม Lamp ส่งให้)',T[0][1])}
  if(step===2){h+=`<p style="font-size:13px;color:#a8a29e">วินิจฉัย</p>`+[['Dengue with warning signs (critical phase)',1],['Dengue without warning signs',0],['Acute gastroenteritis',0],['Bacterial sepsis',0]].map(([n,v],i)=>`<button class="kd-btn" data-d="${v}">${n}</button>`).join('')}
  if(step===3){h+=`<p style="font-size:13px;color:#a8a29e">การดูแลที่เหมาะสมที่สุด</p>`+[['Admit · IV isotonic crystalloid · monitor vital signs, urine output, Hct · หยุด ibuprofen · paracetamol เมื่อมีไข้',1],['ให้กลับบ้าน · ORS · ibuprofen ต่อ · นัดดูอาการ 3 วัน',0],['ให้ platelet transfusion ทันทีเพราะ Plt < 50,000',0],['ให้ ceftriaxone IV แล้วกลับบ้าน',0]].map(([n,v])=>`<button class="kd-btn" data-m="${v}">${n}</button>`).join('')}
  if(step===4){h+=card(score>=3?'✅ ดีมาก':'💡 สรุป',`<b>Dengue with warning signs ในระยะวิกฤต (critical phase)</b> — ช่วงไข้ลงเป็นช่วงที่มี plasma leakage ได้มากที่สุด<br>Warning signs ใน Pip: ปวดท้อง/ตับกดเจ็บ, อาเจียนต่อเนื่อง, เลือดออกตามเยื่อบุ, ซึม, ตับโต, Hct สูงขึ้นพร้อมเกล็ดเลือดลดเร็ว<br><b>Mx:</b> admit, IV isotonic crystalloid ตามแนวทาง, ติดตาม vital signs / urine output / Hct เป็นระยะ · paracetamol สำหรับไข้ · <b>หลีกเลี่ยง NSAIDs และ aspirin</b> · ไม่ให้ platelet transfusion เพื่อป้องกันในผู้ป่วยที่ไม่มีเลือดออกรุนแรง`)+`<p style="font-size:11.5px;color:#a8a29e">อ้างอิง: WHO, Dengue: Guidelines for diagnosis, treatment, prevention and control (2009) · CDC, Clinical Care of Dengue · ปลดล็อกหน้า Codex: Dengue</p><button class="kd-btn pri" data-end="1">กลับไปที่หมู่บ้าน</button>`}
  pn.innerHTML=h;pn.scrollTop=pn.scrollHeight;
  pn.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{if(picked.length<3){picked.push(+b.dataset.h);if(H[+b.dataset.h][2])score+=.34;R()}});
  pn.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{step=1;R()});
  pn.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{test=+b.dataset.t;if(test===0)score+=.5;step=2;R()});
  pn.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{if(+b.dataset.d)score+=1;else KD.st.flags.dxMiss=1;step=3;R()});
  pn.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{if(+b.dataset.m)score+=1.5;step=4;R()});
  pn.querySelectorAll('[data-end]').forEach(b=>b.onclick=()=>{pn.remove();KD.lock=false;res(Math.round(score))})};R()});
/* ---------- shop ---------- */
async function shop(){const items=[['rice',8],['coffee',10],['saline',8],['epi',25],['antih',6]];for(;;){const s=KD.st;const v=await KD.choose('Quartermaster Moth',`"Supplies. Coins only." (คุณมี ${s.coins} เหรียญ)`,items.map(([k,c])=>[`${KD.ITEMS[k].n} · ${c}`,k]).concat([['ไม่ซื้อแล้ว',null]]),{k:'moth'});if(!v)return;const c=items.find(i=>i[0]===v)[1];if(s.coins<c){await KD.say('Quartermaster Moth',['"Not enough coins."'],{k:'moth'});continue}s.coins-=c;s.inv[v]=(s.inv[v]||0)+1;KD.beep(880,.06,.04)}}
/* ---------- night + boss ---------- */
async function nightScene(){const f=F();await KD.say('',['You return with three Ember Shards.']);await KD.say('Grandmother Wick',['Bless you. Let me—','…','Do you hear that? Paper. Rustling.'],{k:'wick'});await KD.fade(1,600);f.night=1;KD.enter('village',14,12,'u');await KD.fade(0,600);
 await KD.say('',['Night. The lamps go out one by one.','Something tall walks down the road, reading from a clipboard.']);await KD.say('The Assessor',['"C. C. D. Unremarkable."','"Hollow Village: overdue for assessment."'],{k:'assessor'});await sayT(["That's one of the Grader's.",'Talk to it, if you dare. Or hit it.']);KD.save()}
async function bossScene(){const f=F();await KD.say('The Assessor',['"Ah. The coloured one."','"You are not on my list."','"…Odd. My pen will not point at you."','"…but your companions are. Let me correct them."'],{k:'assessor'});
 const r=await KD.battle(['assessor'],{intro:'The Assessor ขยับปากกา: "Begin assessment."'});f.bossDone=1;
 await KD.say('The Assessor',['"…"','The Assessor kneels. Not to the party. To you.','"Forgive me. I only graded as I was told, my—"','It comes apart into blank answer sheets before it can finish.'],{k:'assessor'});KD.save();await KD.fade(1,900);dawn()}
async function dawn(){const f=F();f.dawn=1;KD.addColour('village',.35,[6,8,5]);KD.addColour('village',0,[14,12,4]);KD.st.party.forEach(m=>{m.hp=null;m.mp=null});KD.enter('village',12,12,'u');await KD.fade(0,900);
 await KD.say('',['Dawn. Grandmother Wick\'s lamp burns orange.','Colour seeps back into the village, starting around your feet.']);await KD.say(nm(P(ITT)),['HEAR YE, HEAR YE!',`Hollow Village saved by ${nm(P(KD.st.p))} and friends!`],face(ITT));await sayT(['Take a walk. Talk to people.','When you\'re ready, the road west leads out of the village.']);KD.save()}
async function endingScene(){const f=F();KD.F.held=null;await KD.say('',['You walk to the edge of the village. Alone, for a moment.']);await W8(400);
 await KD.say('???',['"You\'re doing so well."','"Keep going."'],{k:'voice'});await KD.say('',['The voice sounded almost like your own.','Tally shivers, and says nothing.']);f.done=1;KD.save();await KD.fade(1,900);if(KD.playCut)await KD.playCut('c1out');endCard()}
/* ---------- screens ---------- */
function scene(html){const sc=document.getElementById('kdScene');sc.hidden=false;sc.innerHTML=html;return sc}
function hideScene(){const sc=document.getElementById('kdScene');sc.hidden=true;sc.innerHTML=''}
function endCard(){const s=KD.st,N=PEOPLE.filter(p=>!p.npc).length;const cols=['meadow','village','hollow'].map(k=>s.colour[k]||0),avg=Math.round(cols.reduce((a,b)=>a+b,0)/3*100);const freed=s.party.length-1,warm=(s.judg||0)<=2;
 const sc=scene(`<div style="margin:auto;text-align:center;max-width:340px"><p style="color:#a8a29e;font-size:12px;letter-spacing:.2em">CHAPTER 1 COMPLETE</p><h2 style="margin:6px 0 4px">The Gray Meadow</h2>
  <p style="font-size:13.5px;color:#d6d3d1">colour restored ${avg}% · classmates freed ${freed}/${N} · Lv ${s.party[0].lv}<br>patients helped ${s.flags.pipQ?1:0}/1</p>
  <p style="font-size:13px;color:#a8a29e;font-style:italic">${warm?'The blank crest on your hand feels cold.':'The blank crest on your hand feels warm. Almost proud.'}</p>
  <div style="margin:18px 0;padding:14px;border-radius:14px;border:1px solid #57534e;background:#1c1a18"><p style="margin:0;font-size:12px;color:#a8a29e">โปรดติดตาม · stay tuned</p><h3 style="margin:6px 0">บทที่ 2 · Port of Coins</h3><p style="margin:0;font-size:13.5px">มาใน 1 สัปดาห์ · 3 ธ.ค. 2569</p><p id="kdCd" style="margin:8px 0 0;font:600 15px ui-monospace,monospace;color:#FAC775"></p><p style="margin:8px 0 0;font-size:12px;color:#a8a29e">เซฟของคุณจะไปต่อในบทที่ 2</p></div>
  <button class="kd-btn pri" id="kdEndQ">กลับไปที่ PCM Game</button><button class="kd-btn" id="kdEndR" style="text-align:center">เล่นบทที่ 1 อีกครั้ง</button></div>`);
 const cd=()=>{const e=document.getElementById('kdCd');if(!e)return;const l=CH2-Date.now();if(l<=0){e.textContent='พร้อมแล้ว · ready';return}const d=Math.floor(l/864e5),h=Math.floor(l%864e5/36e5),m=Math.floor(l%36e5/6e4);e.textContent=`${d}d ${String(h).padStart(2,'0')}h ${String(m).padStart(2,'0')}m`;setTimeout(cd,30000)};cd();
 document.getElementById('kdEndQ').onclick=()=>KD.close();document.getElementById('kdEndR').onclick=()=>{try{localStorage.removeItem('kd1')}catch(e){}KD.close();setTimeout(()=>kdOpen(),100)}}
KD.close=()=>{KD.stop();KD.unbind();const o=document.getElementById('kd');if(o)o.remove();document.body.style.overflow=''};
/* menu */
KD.menu=()=>{if(KD.inBattle||KD.lock)return;KD.F.held=null;KD.lock=true;const pn=document.createElement('div');pn.className='kd-panel';document.getElementById('kd').appendChild(pn);
 const close=()=>{pn.remove();KD.lock=false};
 const main=()=>{const s=KD.st;pn.innerHTML=`<h3>☰ เมนู</h3><p style="font-size:12.5px;color:#a8a29e;margin:0 0 8px">${esc(KD.F.map.name)} · ${s.coins} เหรียญ</p>`+s.party.map((m,i)=>{const a=KD.actor(m);const g=m.hidden?'D':(typeof gradeO==='function'?gradeO(a.p.ov||3):'B');return `<div class="kd-row"><img src="${esc(a.img)}" alt=""><div style="flex:1;font-size:12.5px">${i>0?`<button data-up="${i}" aria-label="เลื่อนขึ้น" style="float:right;border:1px solid #57534e;background:#1c1a18;color:#f1efe8;border-radius:8px;padding:2px 7px">⬆️</button>`:''}<b style="font-size:14px">${esc(a.short)}</b> Lv${a.lv}${i>=4?' <span style="color:#fbbf24">· สำรอง</span>':''} <span style="color:#a8a29e">· เกรด (ในสายตาคุณ): ${esc(g)}</span><div class="bar" style="margin:4px 0"><i style="width:${a.hp/a.mhp*100}%;background:#97C459"></i></div>HP ${a.hp}/${a.mhp} · MP ${a.mp}/${a.mmp}<br><span style="color:#a8a29e">ATK ${Math.round(a.atk)} · MAG ${Math.round(a.mag)} · DEF ${Math.round(a.def)} · SPD ${Math.round(a.spd)} · EXP ${m.exp||0}/${KD.expNeed(m.lv)}</span><br><span style="color:#a8a29e">✦ ${a.skills.map(k=>esc(k.n)).join(' · ')}</span></div></div>`}).join('')+
  `<button class="kd-btn pri" data-a="quest">🧭 ตอนนี้ต้องทำอะไร</button><button class="kd-btn" data-a="items">🎒 ของใช้</button><button class="kd-btn" data-a="codex">📖 Codex ${Object.keys(s.codex).length}</button><button class="kd-btn" data-a="spd">🚶 ความเร็วเดิน: ${s.spd}</button><button class="kd-btn" data-a="snd">${KD.mute?'🔇 เสียง: ปิด':'🔊 เสียง: เปิด'}</button><button class="kd-btn" data-a="cuts">🎬 คัตซีน</button><button class="kd-btn" data-a="hd">✨ กราฟิก HD-2D: ${KD.hdOn&&KD.hdOn()?'เปิด':'ปิด'}</button><button class="kd-btn" data-a="lang">🌐 ภาษาเนื้อเรื่อง: ${KD.lang&&KD.lang()==='en'?'English':'ไทย'}</button><button class="kd-btn" data-a="save">💾 เซฟ</button><button class="kd-btn" data-a="quit">🚪 ออกไป PCM Game (เซฟอัตโนมัติ)</button><button class="kd-btn" data-a="x">กลับเข้าเกม</button>`;
  pn.querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>{const i=+b.dataset.up,P=s.party;[P[i-1],P[i]]=[P[i],P[i-1]];KD.save();main()});pn.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='x')close();if(a==='save'){KD.save();b.textContent='💾 เซฟแล้ว · Tally: "Got it. I\'ll remember. Probably."'}if(a==='quit'){KD.save();close();KD.close()}if(a==='spd'){s.spd={slow:'normal',normal:'fast',fast:'slow'}[s.spd]||'normal';main()}if(a==='snd'){KD.mute=!KD.mute;main()}if(a==='items')items();if(a==='quest')KD.questPanel(pn,main);if(a==='cuts')KD.cutGallery(pn,main);if(a==='hd'&&KD.hdToggle){KD.hdToggle();main()}if(a==='lang'){try{localStorage.setItem('kdLang',KD.lang()==='en'?'th':'en')}catch(e){}main()}if(a==='codex')codex()})};
 const items=()=>{const s=KD.st;pn.innerHTML=`<h3>🎒 ของใช้</h3>`+Object.keys(s.inv).filter(k=>s.inv[k]>0).map(k=>`<div class="kd-row" style="display:block"><b>${esc(KD.ITEMS[k].n)} ×${s.inv[k]}</b><div style="font-size:12.5px;color:#a8a29e">${esc(KD.ITEMS[k].d)}</div>${['rice','coffee'].includes(k)?s.party.map((m,i)=>`<button class="kd-btn" style="display:inline-block;width:auto;margin:6px 6px 0 0;padding:6px 10px" data-u="${k}" data-i="${i}">ใช้กับ ${esc(nm(P(m.name)))}</button>`).join(''):''}</div>`).join('')+`<button class="kd-btn pri" data-b="1">← กลับ</button>`;
  pn.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const k=b.dataset.u,m=s.party[+b.dataset.i],a=KD.actor(m);KD.acts=[a];KD.ITEMS[k].f(a,a);m.hp=a.hp;m.mp=a.mp;KD.acts=null;s.inv[k]--;items()});pn.querySelector('[data-b]').onclick=main};
 const codex=()=>{const s=KD.st,C=KD.CODEX;pn.innerHTML=`<h3>📖 Codex of Kardia</h3>`+Object.keys(C).map(k=>s.codex[k]?`<details class="kd-row" style="display:block"><summary><b>${C[k].t}</b></summary><div style="font-size:13px;line-height:1.6;margin-top:6px">${C[k].b}</div><div style="font-size:11.5px;color:#a8a29e;margin-top:6px">อ้างอิง: ${C[k].ref}</div></details>`:`<div class="kd-row" style="opacity:.5">🔒 ???</div>`).join('')+`<button class="kd-btn pri" data-b="1">← กลับ</button>`;pn.querySelector('[data-b]').onclick=main};
 main()};
KD.CODEX={
 ana:{t:'Anaphylaxis',b:'ปฏิกิริยาแพ้รุนแรงทั้งระบบ เกิดเร็วหลังสัมผัสสิ่งกระตุ้น: ผื่นลมพิษ/บวม ร่วมกับหายใจลำบาก หลอดลมตีบ (wheeze) หรือความดันต่ำ<br><b>First-line: adrenaline (epinephrine) IM</b> 1 mg/mL (1:1,000) ขนาด 0.01 mg/kg สูงสุด 0.5 mg ในผู้ใหญ่ / 0.3 mg ในเด็ก ฉีดที่ต้นขาด้านหน้า-ข้าง (mid-anterolateral thigh) ซ้ำได้ทุก 5–15 นาที<br>Antihistamine และ glucocorticoid เป็นยาเสริม ไม่ใช่ยาหลัก และไม่ควรทำให้การให้ adrenaline ล่าช้า',ref:'World Allergy Organization Anaphylaxis Guidance 2020'},
 dengue:{t:'Dengue: warning signs',b:'ระยะวิกฤต (critical phase) มักเกิดช่วงไข้ลง ราววันที่ 3–7 ของโรค ช่วงนี้มี plasma leakage ได้<br><b>Warning signs:</b> ปวดท้องหรือกดเจ็บ · อาเจียนต่อเนื่อง · มีน้ำในช่องท้อง/ช่องปอด · เลือดออกตามเยื่อบุ · ซึมหรือกระสับกระส่าย · ตับโต > 2 cm · Hct สูงขึ้นพร้อมเกล็ดเลือดลดลงเร็ว<br><b>มี warning signs:</b> admit, IV isotonic crystalloid ตามแนวทาง, ติดตาม vital signs, urine output และ Hct · ใช้ paracetamol ลดไข้ · <b>หลีกเลี่ยง NSAIDs และ aspirin</b>',ref:'WHO, Dengue: Guidelines for diagnosis, treatment, prevention and control (2009) · CDC, Clinical Care of Dengue'}};
/* ---------- title + new game ---------- */
function title(){const has=KD.load();const sc=scene(`<div style="margin:auto;text-align:center;max-width:320px"><p style="color:#a8a29e;font-size:12px;letter-spacing:.25em">PCM Game · RPG</p><h2 style="margin:8px 0 2px;font-size:24px">The Other Side of the Card</h2><p style="color:#d6d3d1;margin:0 0 18px">Chapter 1 · The Gray Meadow</p>
 ${has&&!has.flags.done?'<button class="kd-btn pri" id="kdCont">▶ เล่นต่อ</button>':''}<button class="kd-btn${has&&!has.flags.done?'':' pri'}" id="kdNew" style="text-align:center">เริ่มใหม่</button><button class="kd-btn" id="kdQ" style="text-align:center">กลับไปที่ PCM Game</button>
 <p style="font-size:11.5px;color:#78716c;margin-top:14px">ประมาณ 30–40 นาที · เซฟอัตโนมัติ</p></div>`);
 const c=document.getElementById('kdCont');if(c)c.onclick=()=>{KD.st=has;resume()};document.getElementById('kdNew').onclick=()=>pick();document.getElementById('kdQ').onclick=()=>KD.close()}
function pick(){let q='';const draw=()=>{const L=PEOPLE.filter(p=>!p.npc&&(!q||p.name.includes(q)));const sc=scene(`<h3 style="margin:0 0 4px">Who are you?</h3><p style="font-size:12.5px;color:#a8a29e;margin:0 0 8px">เลือกการ์ดของคุณ · ตัวเอกของเรื่องคือคุณ</p><input id="kdQs" placeholder="🔍 ค้นหาชื่อ" value="${esc(q)}" style="padding:9px 12px;border-radius:10px;border:1px solid #57534e;background:#1c1a18;color:#f1efe8;font:inherit;margin-bottom:8px">
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">${L.map(p=>`<button data-p="${esc(p.name)}" style="padding:4px;border-radius:10px;border:1px solid #3a3633;background:#1c1a18;color:#f1efe8;font:inherit;font-size:11px"><img src="${esc(p.img)}" alt="" style="width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 15%;border-radius:6px"><br>${esc(nm(p))}</button>`).join('')}</div>`);
  const i=document.getElementById('kdQs');i.oninput=()=>{q=i.value.trim();draw();const j=document.getElementById('kdQs');j.focus()};sc.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>confirmPick(b.dataset.p))};draw()}
async function confirmPick(n){const p=P(n);const sc=scene(`<div style="margin:auto;text-align:center;max-width:300px"><img src="${esc(p.img)}" alt="" style="width:150px;aspect-ratio:4/5;object-fit:cover;object-position:50% 15%;border-radius:12px;border:2px solid #f1efe8"><h3>${esc(p.name)}</h3><p style="font-size:13px;color:#a8a29e">นี่คือคุณใช่ไหม?</p><button class="kd-btn pri" id="kdY">ใช่ · เริ่มเลย</button><button class="kd-btn" id="kdN" style="text-align:center">เลือกใหม่</button></div>`);
 document.getElementById('kdN').onclick=pick;document.getElementById('kdY').onclick=()=>{const s=newState(n);s.forgot=pickForgotten(n);KD.st=s;prologue()}}
function newState(pName){return {v:1,p:pName,map:'meadow',x:4,y:11,dir:'r',flags:{},party:[{name:pName,lv:1,exp:0}],inv:{rice:3,coffee:1,saline:1,epi:1,antih:1},coins:20,judg:0,colour:{meadow:.04,village:.08,hollow:0},pockets:{},codex:{},spd:'normal',steps:0,t0:Date.now()}}
async function prologue(){const s=KD.st,me=P(s.p),list=[me].concat(PEOPLE.filter(p=>!p.npc&&p!==me).sort((a,b)=>(b.ov||0)-(a.ov||0)).slice(0,6));
 const sc=scene(`<div style="margin:auto;width:100%;max-width:300px"><div style="border-radius:26px;border:3px solid #2a2725;background:#0f0e0d;padding:14px 10px"><p style="text-align:center;font-size:11px;color:#a8a29e;margin:0 0 8px">PCM Game · Rankings</p>${list.map((p,i)=>`<div class="kdpr" style="display:flex;align-items:center;gap:8px;padding:5px 6px;border-radius:8px;margin-bottom:4px;background:${i===0?'#2c2a26':'#181614'};transition:opacity .5s"><b style="width:18px;color:#FAC775">${i+1}</b><img src="${esc(p.img)}" style="width:26px;height:32px;object-fit:cover;object-position:50% 15%;border-radius:4px" alt=""><span style="font-size:12.5px">${esc(p.name)}</span></div>`).join('')}</div><p id="kdPl" style="text-align:center;min-height:44px;margin-top:14px;font:14px ui-monospace,monospace;color:#d6d3d1"></p></div>`);
 const pl=document.getElementById('kdPl');const type=async t=>{for(let i=0;i<=t.length;i++){pl.textContent=t.slice(0,i);await W8(38)}await W8(900)};
 await type(KD.L?KD.L('sent to class 49: "see you all at formation tomorrow."','ส่งเข้ากลุ่มห้อง 49: "เจอกันที่แถวพรุ่งนี้นะ"'):'sent to class 49: "see you all at formation tomorrow."');await type(KD.L?KD.L('just one more look at the rankings.','ขอดูอันดับอีกรอบเดียว'):'just one more look at the rankings.');const rows=[...sc.querySelectorAll('.kdpr')];for(let i=rows.length-1;i>=1;i--){rows[i].style.opacity=.08;await W8(380)}await W8(700);KD.chime();await W8(500);hideScene();if(KD.playCut)await KD.playCut('c1in');scene(`<div style="margin:auto;text-align:center"><p style="color:#a8a29e;font-size:12px;letter-spacing:.3em">CHAPTER 1</p><h2>The Gray Meadow</h2></div>`);await W8(2200);hideScene();
 KD.buildMaps();KD.enter('meadow',4,11,'r');KD.start();await KD.fade(1,10);await KD.fade(0,1200);KD.lock=true;
 await KD.say('',['Grass. Cold grass.','You open your eyes in a meadow with no colour in it.','Everything is gray. Everything except you.']);
 await KD.say('???',['…oh!'],TALLY);KD.F.held=null;await KD.say('Tally',["You're coloured! Nobody's coloured anymore!",'I\'m Tally. I was folded out of an old grade sheet, I think.','Welcome to Kardia. It wasn\'t always this gray.','The Grader freezes anyone below an A into a flat card.','…your friends are here too. Somewhere.'],TALLY);
 await KD.say('',['Formation is at six. You told everyone you\'d see them there.','So everyone has to wake up. All of them.']);
 KD.lock=false;KD.hint('ใช้ปุ่มลูกศรเดิน · A คุย/ใช้ · B เมนู');setTimeout(()=>KD.hint(''),6000);KD.save()}
function resume(){hideScene();KD.buildMaps();const s=KD.st;KD.enter(s.map,s.x,s.y,s.dir);KD.start();KD.fade(1,10).then(()=>KD.fade(0,600))}
Object.assign(KD,{title,scene,hideScene,resume,recall,join,sayT,face,P,endCard,shop,pick,TALLY,nightScene,pickForgotten,GRAY});
window.kdOpen=()=>{document.body.style.overflow='hidden';KD.dom();KD.bindInput();KD.mute=false;KD.title()};
})();
/* ---------- Kardia: chapter 1 extension · The Old Schoolhouse + Baker ---------- */
(function(){
const KD=window.KD,esc=KD.esc,W8=KD.W8,nm=KD.nm,{px}=KD.spr,T=16,r=Math.random;
const F=()=>KD.st.flags,TALLY={k:'fox'},sayT=l=>KD.say('Tally',l,TALLY);
const P=n=>RGP.find(q=>q.name===n),face=n=>{const p=P(n);return p?{img:p.img}:{k:'villager'}};
const ITT='อิทธิพัทธ์ ธีราวัฒนานนท์',PAC='พชร เพชรโชติ';
/* tiles */
Object.assign(KD.TL,{
 'Y':{d:(c,x,y)=>{px(c,x,y,T,T,'#7a5b3c');for(let i=0;i<4;i++)px(c,x,y+i*4+3,T,1,'#5f452c');if(r()<.4)px(c,x+Math.floor(r()*12),y+Math.floor(r()*12),3,2,'#4a3522')},enc:1},
 'A':{s:1,d:(c,x,y)=>{KD.TL.Y.d(c,x,y);px(c,x+2,y+4,12,6,'#a07a4c');px(c,x+2,y+4,12,1,'#c4996a');px(c,x+3,y+10,2,5,'#6b4f30');px(c,x+11,y+10,2,5,'#6b4f30')}},
 'K':{s:1,d:(c,x,y)=>{px(c,x,y,T,T,'#3d3a36');px(c,x+1,y+2,14,10,'#2f4a3a');px(c,x+1,y+12,14,2,'#8a6a42');if(r()<.5)px(c,x+3+Math.floor(r()*8),y+5,4,1,'#d8d4cc')}},
 'U':{s:1,d:(c,x,y)=>{px(c,x,y,T,T,'#3d3a36');px(c,x+2,y+2,12,12,'#6b5a7a');px(c,x+4,y+4,3,4,'#e8c36a');px(c,x+9,y+5,3,4,'#d35400');px(c,x+5,y+10,6,2,'#9a968e')}}});
function grid(w,h,ch){return [...Array(h)].map(()=>Array(w).fill(ch))}
function R(g,x0,y0,x1,y1,ch){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(g[y]&&g[y][x]!==undefined)g[y][x]=ch}
function school(){const g=grid(24,18,'w');R(g,1,12,22,16,'Y');R(g,1,1,10,10,'Y');R(g,13,1,22,10,'Y');R(g,1,1,10,1,'K');S(g,12,17,'Y');S(g,5,11,'Y');S(g,6,11,'Y');S(g,17,11,'Y');
 for(let y=3;y<=9;y+=2)for(let x=2;x<=9;x+=2)S(g,x,y,'A');S(g,1,6,'U');S(g,22,13,'U');R(g,14,2,21,2,'B');R(g,14,4,16,4,'B');R(g,19,4,21,4,'B');return g}
function S(g,x,y,ch){if(g[y]&&g[y][x]!==undefined)g[y][x]=ch}
const _xm=KD.extraMaps;
KD.extraMaps=mk=>{mk('school','The Old Schoolhouse',school(),{enc:[['ink'],['eraser'],['wisp','eraser'],['ink','wisp']],rate:[12,20]});if(_xm)_xm(mk)};
/* enemies */
Object.assign(KD.EN,{eraser:{n:'Eraser Mite',hp:40,atk:11,def:4,spd:10,exp:11,coin:6},redpen:{n:'The Red Pen',hp:340,atk:14,def:6,spd:8,exp:70,coin:45,boss:1}});
KD.ENDRAW=Object.assign(KD.ENDRAW||{},{
 eraser:(c,x,y,t,e,i)=>{const b=Math.abs(Math.sin(t*5+i))*3;c.fillStyle='#e7a3b0';c.fillRect(x-12,y-16-b,24,12);c.fillStyle='#5b7fa8';c.fillRect(x-12,y-16-b,9,12);c.fillStyle='#222';c.fillRect(x+2,y-12-b,2,2);c.fillRect(x+7,y-12-b,2,2);c.fillStyle='#b9b4aa';for(let k=0;k<4;k++)c.fillRect(x-10+k*6,y-4-b,2,3)},
 redpen:(c,x,y,t,e,i)=>{const b=Math.sin(t*2)*3;c.save();c.translate(x,y-30+b);c.rotate(.35);c.fillStyle='#b91c1c';c.fillRect(-7,-34,14,52);c.fillStyle='#7f1d1d';c.fillRect(-7,-34,14,8);c.fillStyle='#e7e5e4';c.fillRect(-7,10,14,6);c.fillStyle='#d4d4d4';c.beginPath();c.moveTo(-6,16);c.lineTo(6,16);c.lineTo(0,30);c.fill();c.fillStyle='#b91c1c';c.beginPath();c.arc(0,29,2,0,7);c.fill();c.fillStyle='#fde68a';c.fillRect(-4,-20,3,3);c.fillRect(2,-20,3,3);c.restore();c.fillStyle='rgba(185,28,28,.5)';for(let k=0;k<3;k++){c.fillRect(x-30+k*22,y-2,14,2)}}});
KD.ENAI=Object.assign(KD.ENAI||{},{
 eraser:(E,tg,P,{hit})=>{if(Math.random()<.35&&tg.mp>0){const d=Math.min(tg.mp,5);tg.mp-=d;return `${E.name} ลบความจำ ${tg.short} · MP −${d}`}return `${E.name} กัด · `+hit(E,tg,E.atk*1.5)},
 redpen:(E,tg,P,{hit,B,mkEnemy})=>{E.turn=(E.turn||0)+1;
  if(E.hp<E.mhp*.5&&!E.summon){E.summon=1;B.en.push(mkEnemy('eraser',B.en.length));return '"Correction needed." · Eraser Mite ปรากฏ'}
  const c=E.turn%3;if(c===1){tg.st.md=2;return `✒️ วงแดงรอบชื่อ ${tg.short}: "See me after class." · ค่าพลังลด`}
  if(c===2)return `✒️ ขีดฆ่าทั้งแถว · ${P.map(x=>hit(E,x,E.atk*1.0)).join(' · ')}`;
  return `✒️ แทง · `+hit(E,tg,E.atk*2.1)}});
Object.assign(KD.ITEMS,{bread:{n:'ขนมปังลุงทอง',d:'ฟื้น HP 60 และ MP 4',use:'ally',f:(A,B)=>{const h=KD.heal(B,60);const g=Math.min(B.mmp-B.mp,4);B.mp+=g;return `${B.short} ฟื้น ${h} HP · MP +${g}`}}});
/* back-row classmate */
function pickBack(){const s=KD.st,inP=n=>s.party.some(m=>m.name===n);let w={};try{w=brWins()||{}}catch(e){}const pool=PEOPLE.filter(p=>!p.npc&&!p.kb&&!inP(p.name)&&p.name!==s.p&&p.name!==ITT&&p.name!==PAC);const sorted=pool.slice().sort((a,b)=>(a.s[3]||0)-(b.s[3]||0)||(w[a.name]||0)-(w[b.name]||0));return (sorted[1]||sorted[0]).name}
/* events */
const _se=KD.storyEvents;
KD.storyEvents=()=>{const ev=_se();const f=()=>F();ev.school={ev:[],exits:[]};const Se=ev.school.ev;
 /* village hooks */
 const V=ev.village.ev,wick=V.find(e=>e.id==='wick');const wt=wick.talk;
 wick.talk=async(e)=>{const g=f(),sh=['sh0','sh1','sh2'].every(k=>g[k]);if(g.dawn||!sh||!g.freed2)return wt(e);const wf={k:'wick'};
  if(g.wickGot){await KD.say('Grandmother Wick',['The old wick! From the schoolhouse!','Shards… wick… now hold the lamp steady, dear.'],wf);return KD.nightScene()}
  if(!g.schoolQ){g.schoolQ=1;await KD.say('Grandmother Wick',['Three shards. Warm as bread. Bless you.','But my lamp has no wick. It burned out the night the gray came.','There\'s a spare in the old schoolhouse, east along the road.','The Witnesses taught there, long ago. Before the Grader.','Mind the storeroom. Something red lives in it now.'],wf);await sayT(['A schoolhouse.','…I don\'t love schoolhouses. No reason.']);KD.save();return}
  await KD.say('Grandmother Wick',['The schoolhouse is east, at the end of the road.','Rest first, if you like.'],wf);const v=await KD.choose('Grandmother Wick','Rest by the lamp?',[['Rest (heal everyone)',1],['Not now',0]],wf);if(v){KD.st.party.forEach(m=>{m.hp=null;m.mp=null});await KD.fade(1,300);await KD.fade(0,300)}};
 const tl=V.find(e=>e.id==='tally2');if(tl){const tt=tl.talk;tl.talk=async(e)=>{const g=f();if(g.schoolQ&&!g.wickGot)return sayT(['The schoolhouse. East, end of the big road.']);if(g.wickGot)return sayT(['Wick\'s waiting. North-west.']);return tt(e)}}
 const baker=V.find(e=>e.id==='vil2');if(baker){baker.talk=async()=>bakerScene()}
 ev.village.exits.push({x:27,y:12,to:'school',tx:12,ty:16,dir:'u',cond:()=>f().schoolQ&&!f().night,no:()=>sayT(f().night?['Not now!']:['The road keeps going east.','Nothing there for us yet.']),after:async()=>{if(!f().schoolIn){f().schoolIn=1;await KD.say('',['A one-room schoolhouse that grew too many rooms.','Forty-nine little desks in the classroom. Most of them gray.']);await sayT(['…','Forty-nine. I counted. I always count.','Why does that number feel—','Never mind! Let\'s look around.'])}}});
 /* hollow exit: night only after the wick */
 const hx=ev.hollow.exits.find(e=>e.to==='village');if(hx)hx.after=async()=>{const g=f();if(['sh0','sh1','sh2'].every(k=>g[k])&&g.freed2&&!g.night&&!g.schoolQ)await sayT(['All three shards!','Back to Wick. North-west of the square.'])};
 /* meadow wheat */
 [[5,19],[22,13],[27,9]].forEach(([x,y],i)=>ev.meadow.ev.push({id:'wh'+i,x,y,solid:false,draw:(c,X,Y,t)=>{c.fillStyle='#d4ac0d';for(let k=0;k<4;k++)c.fillRect(X+3+k*3,Y+3+Math.sin(t*2+k)*1,2,11);c.fillStyle='#b7950b';c.fillRect(X+2,Y+11,12,2)},show:()=>f().breadQ===1&&!f()['wh'+i],touch:async()=>{f()['wh'+i]=1;KD.chime();const n=[0,1,2].filter(k=>f()['wh'+k]).length;await KD.say('',[`A sheaf of gray wheat (${n}/3). It smells faintly of summer.`]);KD.save()}}));
 /* schoolhouse */
 Se.push({id:'lumen',kind:'npc',x:5,y:2,fixed:1,dir:'d',look:{hair:'#e7e5e4',body:'#a7c4d4',dark:'#7a98a8',skin:'#e8eef2'},talk:async()=>seatPuzzle()});
 Se.push({id:'mural1',x:1,y:6,draw:()=>{},talk:async()=>{f().mural1=1;await KD.say('A painted window',['A stained window of people sitting in a circle. No front, no back.','Words in the glass: "WE KEEP NO RECORDS. WE LOOK UNTIL WE SEE."','Someone has painted a gold frame around it, very carefully, then scratched the gold off.'])}});
 Se.push({id:'back',kind:'card',gold:1,x:9,y:10,show:()=>!f().backFreed,talk:async()=>backScene()});
 Se.push({id:'monitor',kind:'npc',x:20,y:14,look:Object.assign({},KD.GRAY,{acc:'bell'}),show:()=>!f().key3,talk:async()=>monitorScene()});
 Se.push({id:'lock',x:17,y:11,draw:(c,X,Y)=>{px(c,X,Y,T,T,'#5b3a1e');px(c,X+2,Y+2,12,12,'#6e4a28');const n=[1,2,3].filter(k=>f()['key'+k]).length;for(let k=0;k<3;k++)px(c,X+3+k*4,Y+6,3,4,k<n?'#f4f1e8':'#2a1d12')},show:()=>!f().unlocked,talk:async()=>{const n=[1,2,3].filter(k=>f()['key'+k]).length;if(n<3){await KD.say('Storeroom door',[`Three chalk-shaped keyholes. ${n}/3 filled.`]);return}f().unlocked=1;KD.chime();await KD.say('',['The three chalk keys click into place. The door swings open.','Something inside is scratching. Rhythmic. Like marking.']);KD.save()}});
 Se.push({id:'pen',x:17,y:5,draw:()=>{},show:()=>!f().penDone,touch:async()=>penScene(),solid:false});
 Se.push({id:'wickItem',kind:'shard',x:17,y:3,solid:false,show:()=>f().penDone&&!f().wickGot,touch:async()=>{f().wickGot=1;KD.chime();await KD.say('',['You found: the old lamp wick.','Wrapped around it, a torn page from an attendance book.']);
  await KD.say('Attendance page',['Forty-nine names, in a Witness hand.','Beside each name, no grade. Just a small drawing of their face.','One line has been written and erased so many times the paper has worn through.']);await sayT(['…','We should go. Wick\'s waiting.']);KD.save()}});
 Se.push({id:'ledger',x:22,y:13,draw:()=>{},talk:async()=>KD.say('A lunch tin on the shelf',['Somebody\'s lunch, left behind decades ago. Still neatly packed.','A note inside: "eat something, you always forget."','No name. Just a little paper fox drawn in the corner.']).then(()=>{if(window.argFind)argFind(7)})});
 ev.school.exits.push({x:12,y:17,to:'village',tx:26,ty:12,dir:'l'});
 return ev};
/* scenes */
async function bakerScene(){const g=F(),bf={k:'villager'};
 if(g.dawn){await KD.say('Old Thong the baker',['"The oven\'s warm again. Come by tomorrow, first loaf is yours."'],bf);return}
 if(!g.breadQ){await KD.say('Old Thong the baker',['"My badge says C. I used to bake bread."','"Then the Grader said bread was an unremarkable trade."','"…I still have a starter in a jar. If I had wheat, I could try."','"There\'s gray wheat growing out in the meadow. Three sheaves would do."'],bf);g.breadQ=1;KD.save();return}
 if(g.breadQ===1){const n=[0,1,2].filter(k=>g['wh'+k]).length;if(n<3){await KD.say('Old Thong the baker',[`"${n} sheaves so far. Meadow\'s west, past the gate."`],bf);return}
  g.breadQ=2;KD.st.inv.bread=(KD.st.inv.bread||0)+3;KD.st.judg=Math.max(0,(KD.st.judg||0)-1);KD.addColour('village',.06,[22,13,3]);await KD.fade(.5,300);await KD.fade(0,400);
  await KD.say('Old Thong the baker',['The whole street smells of bread for the first time in years.','"Here. Three loaves. Don\'t argue."','"Funny. Nobody graded the bread. Everyone just ate it."'],bf);await KD.say('',['You received: ขนมปังลุงทอง ×3 (ฟื้น HP 60)']);await sayT(['That\'s the best thing I\'ve smelled since I was folded.']);KD.save();return}
 await KD.say('Old Thong the baker',['"Bread\'s for everyone. That was always the point."'],bf)}
async function seatPuzzle(){const g=F(),lf={k:'wick'};if(g.key1){await KD.say('Miss Lumen',['"A classroom is a circle pretending to be rows."'],lf);return}
 await KD.say('Miss Lumen',['A faint, chalk-white woman stands at the board. You can see the board through her.','"Oh. A visitor. Coloured, even."','"I was the last Witness teacher here. I\'m mostly chalk dust now."','"The Grader\'s men seated my class by grade. A at the front, D at the back."','"Help me seat three of them properly, and the first chalk key is yours."'],lf);
 const Q=[['"Nok can\'t read the board from the back. Her grade is C because she copies notes wrong."','ใครควรนั่งแถวหน้า?',[['Nok (สายตาสั้น)',1],['Pim (เกรด A เสมอ)',0],['Tan (หลับในห้อง)',0]],'"Seats are for what people need, not what they scored."'],
  ['"Tan sleeps in class. Grade D. He works the mill until midnight to feed his brothers."','ใครควรนั่งข้างหน้าต่าง ลมเย็น?',[['Tan (ทำงานกะดึก)',1],['Nok',0],['Pim',0]],'"Look at why someone struggles before you decide what they are."'],
  ['"Pim gets an A on everything. She\'s always alone at lunch."','Pim ควรนั่งตรงไหน?',[['กลางห้อง ใกล้ Tan กับ Nok จะได้ช่วยกัน',1],['แถวหน้าสุด เพราะเกรดดีที่สุด',0],['โต๊ะแยกเดี่ยว จะได้ไม่มีใครกวน',0]],'"The best student in the room can be the loneliest one in it."']];
 for(const [ctx,q,opts,lesson] of Q){await KD.say('Miss Lumen',[ctx],lf);for(;;){const v=await KD.choose('Miss Lumen',q,KD.shuffle(opts),lf);if(v){await KD.say('Miss Lumen',['"Yes."',lesson],lf);break}await KD.say('Miss Lumen',['"Hm. That\'s how the Grader\'s men would seat them."','"Try again. Look at the person, not the letter."'],lf)}}
 g.key1=1;KD.chime();KD.addColour('school',.12,[5,4,4]);await KD.say('Miss Lumen',['"There. A circle again."','She presses a stick of chalk into your hand. It\'s cold. (Chalk key 1/3)','"Your seat used to be right there, you know. Second row."','"…No, that can\'t be right. My memory is chalk. Go on."'],lf);await sayT(['She\'s confused. Probably.','Probably.']);KD.save()}
async function backScene(){const s=KD.st,g=F();if(!s.backN)s.backN=pickBack();const p=P(s.backN);
 await KD.say('Frozen card',['A card propped in the very last seat, half under the desk.',`${nm(p)}. The seal says "C−. Unremarkable. Seat 49."`],{k:'card'});
 const sc=await KD.recall(p,{kind:'unseen'});g.backFreed=1;KD.addColour('school',.15,[9,10,3]);await KD.fade(.6,250);await KD.fade(0,350);
 await KD.say(nm(p),['…','The back row. Of course.','I always came in late. I helped at the market before class, every morning.','Nobody ever asked why. They just wrote "late" and moved on.',sc>0?'You asked. Sort of. That counts.':'…thanks for pulling me out.'],face(p.name));
 KD.join(p.name,false);await sayT([`${nm(p)} joined the party.`]);await KD.say(nm(p),['Oh, and this was stuck to my desk.','Looks like chalk. Feels like a key. (Chalk key 2/3)'],face(p.name));g.key2=1;KD.chime();KD.save()}
async function monitorScene(){const g=F();await KD.say('Hall Monitor',['A gray figure with an armband and a clipboard.','"No running. No colour. No loitering."','"You have no hall pass. You have no GRADE."','"…that is extremely irregular. I must report you."'],{k:'villager'});
 await KD.battle(['eraser','ink','eraser'],{intro:'Hall Monitor เป่านกหวีด!'});g.key3=1;KD.chime();await KD.say('',['The Hall Monitor drops his clipboard and stares at it.','Every page is blank, except one line: "report to the Grader."','He wanders off, confused. He left a chalk key behind. (Chalk key 3/3)']);KD.save()}
async function penScene(){const g=F();KD.F.held=null;await KD.say('',['A huge red pen hangs in the air above a pile of marked papers.','Every paper has the same thing written on it, over and over, in red:','"see me."']);await sayT(['That\'s the red thing Wick meant.','It\'s… marking. Even with nobody to mark.']);
 await KD.battle(['redpen'],{intro:'The Red Pen หันปลายปากกามาทางคุณ'});g.penDone=1;KD.addColour('school',.2,[17,5,5]);
 await KD.say('',['The Red Pen clatters to the floor. Its ink runs out in a thin line…','…that runs, very slowly, across the floor towards you. Then stops.']);await sayT(['Ugh. Red ink. I hate red ink.','…I don\'t know why I said that.']);KD.save()}
})();
/* ---------- Kardia: chapter 2 · Port of Coins ---------- */
(function(){
const KD=window.KD,esc=KD.esc,W8=KD.W8,nm=KD.nm,{px}=KD.spr,T=16;
const CH2=Date.parse('2026-12-03T00:00:00+07:00');
KD.ch2Open=()=>{try{if(localStorage.getItem('kdCh2')==='1')return true}catch(e){}return Date.now()>=CH2};
const F=()=>KD.st.flags,TALLY={k:'fox'},sayT=l=>KD.say('Tally',l,TALLY);
const r=Math.random;
/* ---------- tiles ---------- */
Object.assign(KD.TL,{
 '~':{s:1,d:(c,x,y)=>{px(c,x,y,T,T,'#2f5f8a');for(let i=0;i<3;i++)px(c,x+Math.floor(r()*12),y+Math.floor(r()*14),4,1,'#6c9cc4')}},
 'p':{d:(c,x,y)=>{px(c,x,y,T,T,'#8b6a45');for(let i=0;i<4;i++)px(c,x,y+i*4+3,T,1,'#6e5235');px(c,x+Math.floor(r()*12),y+Math.floor(r()*12),2,1,'#a88559')}},
 'j':{d:(c,x,y)=>{KD.TL.p.d(c,x,y);px(c,x+3,y+6,5,2,'#5b7fa8');px(c,x+9,y+11,4,1,'#5b7fa8')},enc:1},
 'C':{s:1,d:(c,x,y)=>{KD.TL.p.d(c,x,y);px(c,x+1,y+2,14,13,'#a0743f');px(c,x+1,y+2,14,2,'#c08f55');px(c,x+1,y+8,14,1,'#7a5530');px(c,x+7,y+2,1,13,'#7a5530')}},
 'm':{s:1,d:(c,x,y)=>{KD.TL.s.d(c,x,y);px(c,x,y+1,T,5,(x/T)%2?'#c0392b':'#f4f1e8');px(c,x+1,y+6,14,8,'#8a6a42');px(c,x+3,y+7,3,3,'#f1c40f');px(c,x+9,y+8,3,3,'#e67e22')}},
 'g':{d:(c,x,y)=>{px(c,x,y,T,T,'#d9c79b');for(let i=0;i<6;i++)px(c,x+Math.floor(r()*15),y+Math.floor(r()*15),1,1,'#bfa978')}},
 'Q':{s:1,d:(c,x,y)=>{KD.TL.p.d(c,x,y);px(c,x+5,y+5,6,8,'#3b3b3b');px(c,x+4,y+4,8,2,'#555')}},
 'Z':{d:(c,x,y)=>{KD.TL.P.d(c,x,y);px(c,x+2,y+2,12,14,'#2a1d12');px(c,x+2,y+2,12,2,'#5b3a1e');px(c,x+6,y+5,4,3,'#fbbf24')}},
 'q':{d:(c,x,y)=>{KD.TL.o.d(c,x,y);for(let i=0;i<3;i++)px(c,x+Math.floor(r()*13),y+Math.floor(r()*13),3,1,'#8a7a66')},enc:1}});
/* ---------- maps ---------- */
function grid(w,h,ch){return [...Array(h)].map(()=>Array(w).fill(ch))}
function R(g,x0,y0,x1,y1,ch){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(g[y]&&g[y][x]!==undefined)g[y][x]=ch}
function S(g,x,y,ch){if(g[y]&&g[y][x]!==undefined)g[y][x]=ch}
function house(g,x,y,w){R(g,x,y,x+w-1,y+1,'H');for(let i=0;i<w;i++)S(g,x+i,y+2,i===0||i===w-1?'D':'P');S(g,x+(w>>1),y+2,'d')}
function port(){const g=grid(30,24,'s');R(g,0,0,29,3,'~');R(g,0,4,29,6,'p');R(g,13,0,15,3,'p');R(g,3,5,6,6,'j');R(g,20,4,26,5,'j');
 [[2,4],[8,4],[9,4],[17,6],[18,6],[27,4],[27,5]].forEach(([x,y])=>S(g,x,y,'C'));[[12,6],[16,6]].forEach(([x,y])=>S(g,x,y,'Q'));
 R(g,0,23,29,23,'H');R(g,0,7,0,22,'H');R(g,29,7,29,17,'H');
 R(g,4,10,11,10,'m');R(g,17,10,24,10,'m');S(g,8,10,'s');S(g,21,10,'s');
 house(g,2,14,6);house(g,10,16,5);house(g,20,14,6);S(g,5,16,'Z');S(g,14,12,'N');S(g,9,8,'L');S(g,20,8,'L');S(g,14,19,'L');
 R(g,25,18,28,22,'g');R(g,29,18,29,22,'g');R(g,1,20,5,22,'C');return g}
function ware(){const g=grid(22,16,'w');R(g,1,1,20,14,'q');R(g,1,1,20,1,'o');
 [[3,2,3,8],[6,4,6,13],[9,1,9,6],[9,9,9,13],[12,3,12,10],[15,1,15,7],[15,10,15,14],[18,4,18,12]].forEach(([x0,y0,x1,y1])=>R(g,x0,y0,x1,y1,'C'));
 R(g,4,10,5,10,'C');R(g,13,12,14,12,'C');R(g,16,9,17,9,'C');S(g,2,15,'q');R(g,10,15,10,15,'q');return g}
function light(){const g=grid(13,22,'w');R(g,1,1,11,20,'o');R(g,1,7,4,7,'w');R(g,8,7,11,7,'w');R(g,1,14,4,14,'w');R(g,8,14,11,14,'w');S(g,6,21,'o');
 S(g,2,10,'N');S(g,10,10,'N');S(g,2,3,'L');S(g,10,3,'L');[[3,17],[9,18],[4,11],[9,4]].forEach(([x,y])=>S(g,x,y,'q'));return g}
const _xm2=KD.extraMaps;KD.extraMaps=mk=>{if(_xm2)_xm2(mk);mk('port','Port of Coins',port(),{enc:[['gull'],['gull','gull'],['crab']],rate:[14,24],tint:()=>{const f=F();return f.c2_dusk&&!f.c2_dawn?'rgba(60,20,40,.32)':f.c2_dawn?'rgba(255,170,90,.12)':'rgba(180,190,200,.08)'}});
 mk('ware','Warehouse 7',ware(),{enc:[['crab'],['tagw'],['crab','gull']],rate:[12,20],dark:{x0:0,x1:21}});
 mk('light','The Old Lighthouse',light(),{enc:[['tagw'],['tagw','gull']],rate:[10,18]})};
/* ---------- enemies ---------- */
Object.assign(KD.EN,{gull:{n:'Coin Gull',hp:58,atk:15,def:5,spd:12,exp:16,coin:9},crab:{n:'Ledger Crab',hp:78,atk:15,def:10,spd:6,exp:18,coin:10},tagw:{n:'Price Wraith',hp:66,atk:14,def:6,spd:9,exp:20,coin:8},
 appraiser:{n:'The Appraiser',hp:900,atk:21,def:9,spd:9,exp:200,coin:140,boss:1}});
KD.ENDRAW=Object.assign(KD.ENDRAW||{},{
 gull:(c,x,y,t,e,i)=>{const b=Math.sin(t*4+i)*3;c.fillStyle='#e7e5e4';c.beginPath();c.ellipse(x,y-18+b,12,7,0,0,7);c.fill();c.fillStyle='#a8a29e';c.beginPath();c.moveTo(x-12,y-20+b);c.lineTo(x-24,y-28-b);c.lineTo(x-6,y-18+b);c.moveTo(x+12,y-20+b);c.lineTo(x+24,y-28-b);c.lineTo(x+6,y-18+b);c.fill();px(c,x+8,y-21+b,6,2,'#f59e0b');px(c,x+3,y-22+b,2,2,'#222');c.fillStyle='#fbbf24';c.beginPath();c.arc(x+15,y-17+b,3,0,7);c.fill()},
 crab:(c,x,y,t,e,i)=>{const b=Math.sin(t*2+i);c.fillStyle='#b45309';c.beginPath();c.ellipse(x,y-10,16,10,0,0,7);c.fill();px(c,x-8,y-14,14,8,'#f4f1e8');for(let k=0;k<3;k++)px(c,x-6,y-13+k*2,10,1,'#57534e');c.fillStyle='#d97706';c.beginPath();c.arc(x-20,y-16+b,6,0,7);c.arc(x+20,y-16-b,6,0,7);c.fill();for(let k=-1;k<=1;k+=2)for(let j=0;j<3;j++)px(c,x+k*(8+j*4),y-2,2,6,'#92400e')},
 tagw:(c,x,y,t,e,i)=>{const b=Math.sin(t*3+i)*2;c.fillStyle='rgba(214,211,209,.85)';c.beginPath();c.moveTo(x-12,y-34+b);c.lineTo(x+12,y-34+b);c.lineTo(x+14,y-6+b);c.lineTo(x-14,y-6+b);c.fill();c.fillStyle='#fbbf24';c.fillRect(x-7,y-28+b,14,10);c.fillStyle='#1c1917';c.font='bold 7px monospace';c.textAlign='center';c.fillText('$',x,y-20+b);px(c,x-5,y-14+b,3,3,'#3a3633');px(c,x+2,y-14+b,3,3,'#3a3633');c.strokeStyle='#a8a29e';c.beginPath();c.moveTo(x,y-34+b);c.lineTo(x,y-42+b);c.stroke()},
 appraiser:(c,x,y,t,e,i)=>{c.save();c.translate(x,y);const s=1.9;c.scale(s,s);px(c,-7,-30,14,22,'#e7e5e4');px(c,-7,-30,14,3,'#d6d3d1');px(c,-6,-38,12,9,'#d6b48c');px(c,-7,-40,14,3,'#1c1917');px(c,-4,-35,3,2,'#222');c.fillStyle='rgba(250,204,21,.9)';c.beginPath();c.arc(3,-34,3.2,0,7);c.fill();c.strokeStyle='#a16207';c.lineWidth=.8;c.stroke();px(c,-9,-24,3,10,'#e7e5e4');px(c,6,-24,3,10,'#e7e5e4');px(c,7,-15,6,4,'#fbbf24');px(c,-5,-8,4,8,'#44403c');px(c,1,-8,4,8,'#44403c');c.restore()}});
const pick=a=>a[Math.floor(Math.random()*a.length)];
KD.ENAI=Object.assign(KD.ENAI||{},{
 gull:(E,tg,P,{hit})=>{if(Math.random()<.3&&KD.st.coins>0){const d=Math.min(KD.st.coins,4);KD.st.coins-=d;return `${E.name} ฉกเหรียญไป ${d} เหรียญ!`}return `${E.name} จิก · `+hit(E,tg,E.atk*1.5)},
 crab:(E,tg,P,{hit})=>{E.turn=(E.turn||0)+1;if(E.turn%2===0){tg.st.md=2;return `${E.name} ตรวจบัญชี: "${tg.short} ขาดทุน" · ค่าพลังลด`}return `${E.name} หนีบ · `+hit(E,tg,E.atk*1.5)},
 tagw:(E,tg,P,{hit})=>{if(Math.random()<.4&&!tg.st.tag){tg.st.tag='over';return `${E.name} แปะป้าย "แพงเกินไป" ที่ ${tg.short} · รับดาเมจ +40%`}return `${E.name} ฟาด · `+hit(E,tg,E.atk*1.5)},
 appraiser:(E,tg,P,{hit,B,mkEnemy})=>{E.turn=(E.turn||0)+1;
  if(E.hp<E.mhp*.5&&!E.summon){E.summon=1;B.en.push(mkEnemy('tagw',B.en.length),mkEnemy('tagw',B.en.length+1));return '"Let me get a second opinion." · Price Wraith ×2 ปรากฏ'}
  const c=E.turn%4;if(c===1){const t2=P.find(x=>!x.st.tag)||tg;t2.st.tag='worth';t2.st.tagT=2;return `"${t2.short}? Zero coins." · ${t2.short} ถูกตีราคา "ไร้ค่า" · ข้ามเทิร์น 2 ครั้ง`}
  if(c===2)return `"Everything has a price." · ${P.map(x=>hit(E,x,E.atk*1.05)).join(' · ')}`;
  if(c===3){const lo=P.slice().sort((a,b)=>a.hp-b.hp)[0];lo.st.tag='over';return `"Overpriced." · ${lo.short} รับดาเมจ +40%`}
  return `🔍 Loupe beam · `+hit(E,tg,E.atk*2.3)}});
/* ---------- items ---------- */
Object.assign(KD.ITEMS,{ors:{n:'ORS (ผงเกลือแร่)',d:'ฟื้น HP 30 และ MP 6',use:'ally',f:(A,B)=>{const h=KD.heal(B,30);const g=Math.min(B.mmp-B.mp,6);B.mp+=g;return `${B.short} ฟื้น ${h} HP · MP +${g}`}}});
/* ---------- cases ---------- */
KD.caseRun=(C)=>new Promise(res=>{const pn=document.createElement('div');pn.className='kd-panel';document.getElementById('kd').appendChild(pn);KD.lock=true;let picked=[],step=0,score=0,test=null,dx=null,mx=null;
 const card=(t,b)=>`<div class="kd-row" style="display:block"><b>${t}</b><div style="font-size:13.5px;color:#d6d3d1;margin-top:3px">${b}</div></div>`;
 const Rr=()=>{let h=`<h3>🩺 ผู้ป่วยใน Kardia · ${C.sj}</h3><div class="kd-row" style="display:block;font-size:13.5px"><b>${C.who}</b> · <b>CC:</b> ${C.cc}</div>`;
  h+=picked.map(i=>card('✓ '+C.H[i][0],C.H[i][1])).join('');
  if(step===0)h+=`<p style="font-size:13px;color:#a8a29e">ซักประวัติ: เลือกถาม 3 ข้อ (${picked.length}/3)</p>`+(picked.length<3?C.H.map((q,i)=>picked.includes(i)?'':`<button class="kd-btn" data-h="${i}">${q[0]}</button>`).join(''):`<button class="kd-btn pri" data-go="1">ตรวจร่างกาย →</button>`);
  if(step>=1)h+=card('ตรวจร่างกาย',C.pe);
  if(step===1)h+=`<p style="font-size:13px;color:#a8a29e">ส่งตรวจ 1 อย่าง</p>`+C.T.map((t,i)=>`<button class="kd-btn" data-t="${i}">${t[0]}</button>`).join('');
  if(step>=2){h+=card('ผล: '+C.T[test][0],C.T[test][1]);if(!C.T[test][2]){const k=C.T.findIndex(t=>t[2]);h+=card('ทีมส่งเพิ่ม: '+C.T[k][0],C.T[k][1])}}
  if(step===2)h+=`<p style="font-size:13px;color:#a8a29e">วินิจฉัย</p>`+C.D.map((d,i)=>`<button class="kd-btn" data-d="${i}">${d[0]}</button>`).join('');
  if(step>=3)h+=card('Diagnosis',(C.D[dx][1]?'✅ ':'❌ ')+C.D[dx][0]+(C.D[dx][1]?'':' · คำตอบ: '+C.D.find(d=>d[1])[0]));
  if(step===3)h+=`<p style="font-size:13px;color:#a8a29e">การดูแลที่เหมาะสมที่สุด</p>`+C.M.map((m,i)=>`<button class="kd-btn" data-m="${i}">${m[0]}</button>`).join('');
  if(step===4)h+=card((C.M[mx][1]?'✅ ':'💡 ')+'สรุป',C.k)+`<p style="font-size:11.5px;color:#a8a29e">อ้างอิง: ${C.src} · ปลดล็อกหน้า Codex: ${C.cx}</p><button class="kd-btn pri" data-end="1">กลับเข้าเกม</button>`;
  pn.innerHTML=h;pn.scrollTop=pn.scrollHeight;
  pn.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{const i=+b.dataset.h;picked.push(i);if(C.H[i][2])score+=1/3;Rr()});
  pn.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{step=1;Rr()});
  pn.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{test=+b.dataset.t;if(C.T[test][2])score+=.5;step=2;Rr()});
  pn.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{dx=+b.dataset.d;if(C.D[dx][1])score+=1;step=3;Rr()});
  pn.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{mx=+b.dataset.m;if(C.M[mx][1])score+=1.5;step=4;Rr()});
  pn.querySelectorAll('[data-end]').forEach(b=>b.onclick=()=>{pn.remove();KD.lock=false;res(Math.round(score))})};Rr()});
const HEAT={sj:'ER',who:'Mara หญิง 38 ปี',cc:'คนงานท่าเรือ ล้มลงขณะขนลังกลางแดด เรียกไม่ค่อยตอบ',
 H:[['ทำงานกลางแดดนานแค่ไหน?','ขนลังตั้งแต่เช้า 6 ชั่วโมง ไม่ได้พักเลย',1],['ดื่มน้ำบ้างไหม?','ดื่มน้ำไปขวดเดียวทั้งวัน',1],['ก่อนล้มมีอาการอะไร?','ปวดหัว คลื่นไส้ เดินเซ แล้วพูดสับสน',1],['มียาประจำไหม?','ไม่มี',0],['แพ้อาหารทะเลไหม?','ไม่แพ้',0],['ประจำเดือนครั้งล่าสุด?','สัปดาห์ที่แล้ว',0]],
 pe:'Core (rectal) temperature 41.2 °C · PR 132 · BP 96/58 · RR 28 · GCS E2V3M5 · ผิวร้อน (ใน exertional heat stroke เหงื่ออาจยังออกได้)',
 T:[['วัดอุณหภูมิแกน (rectal)','ยืนยัน core temperature 41.2 °C · ต้องใช้อุณหภูมิแกน ไม่ใช่ทางหูหรือรักแร้',1],['CBC','WBC 13,500 · Plt 160,000',0],['CK / Creatinine','CK 4,800 · Cr 1.6 · ระวัง rhabdomyolysis และ AKI',0],['CT brain','ปกติ · ไม่ควรทำก่อน cooling เพราะทำให้รักษาช้า',0]],
 D:[['Exertional heat stroke',1],['Heat exhaustion',0],['Hypoglycemia',0],['Acute stroke',0]],
 M:[['Cooling ทันที: cold-water immersion จนอุณหภูมิแกน ~38.6–39 °C แล้วหยุด · ABC · IV fluid · ติดตาม CK, Cr, electrolyte, coagulation',1],['ให้ paracetamol ลดไข้แล้วรอดูอาการ',0],['ส่ง CT brain ก่อนแล้วค่อย cooling',0],['ห่มผ้าห่มแล้วให้ดื่มน้ำเย็น',0]],
 k:'<b>Heat stroke</b> = อุณหภูมิแกน > 40 °C ร่วมกับความผิดปกติของระบบประสาท · หลัก <b>"cool first, transport second"</b> · cold-water immersion เร็วที่สุดใน exertional heat stroke · antipyretic ไม่ได้ผล · ระวัง rhabdomyolysis, AKI, DIC',
 src:'ACSM Expert Consensus Statement on Exertional Heat Illness (2023) · Wilderness Medical Society Heat Illness Guidelines (2019)',cx:'Heat stroke'};
const COMP={sj:'Sx',who:'Hal ชาย 30 ปี',cc:'ลังสินค้าหล่นทับปลายแขนขวา 4 ชั่วโมงก่อน ปวดมากขึ้นเรื่อยๆ',
 H:[['ปวดแค่ไหน ยาแก้ปวดช่วยไหม?','ปวดมาก ฉีดมอร์ฟีนแล้วยังไม่ดีขึ้น',1],['ชาไหม?','ชาๆ ที่ปลายนิ้ว',1],['บาดเจ็บยังไง ทำอะไรมาแล้ว?','กระดูกปลายแขนหัก ใส่เฝือกพันแน่นมาจากหน้าท่า',1],['กินอะไรครั้งล่าสุด?','ข้าวเช้า',0],['เคยผ่าตัดไหม?','ไม่เคย',0],['มีโรคประจำตัว?','ไม่มี',0]],
 pe:'ปลายแขนบวมตึงแข็ง · ปวดมากเมื่อเหยียดนิ้วแบบ passive · ชาเล็กน้อย · คลำชีพจร radial ได้ · capillary refill ปกติ',
 T:[['วัด compartment pressure','ΔP (diastolic − compartment pressure) = 22 mmHg · ≤ 30 mmHg สนับสนุนการวินิจฉัย',1],['X-ray ปลายแขน','Shaft fracture of radius and ulna',0],['CK','สูงขึ้นเล็กน้อย',0],['Doppler','ชีพจรปกติ · ชีพจรยังคลำได้ไม่ตัดโรค',0]],
 D:[['Acute compartment syndrome of the forearm',1],['ปวดจากกระดูกหักอย่างเดียว',0],['DVT',0],['Cellulitis',0]],
 M:[['ผ่าเฝือกและผ้าพันออกทั้งหมด · วางแขนระดับหัวใจ (ไม่ยกสูง) · ปรึกษาศัลยแพทย์ด่วนเพื่อทำ fasciotomy',1],['ยกแขนสูง ประคบเย็น รอดูอาการ',0],['เพิ่มมอร์ฟีนแล้วนัดดูพรุ่งนี้',0],['รอจนชีพจรหายแล้วค่อยผ่าตัด',0]],
 k:'<b>Pain out of proportion</b> และ <b>pain on passive stretch</b> คืออาการแรก · ชีพจรหายเป็นอาการท้ายๆ ชีพจรปกติไม่ตัดโรค · ΔP ≤ 30 mmHg · รักษาด้วย <b>fasciotomy ด่วน</b> หลังคลายทุกอย่างที่รัด',
 src:'BOAST: Diagnosis and Management of Compartment Syndrome of the Limbs · Schwartz 11th ed.',cx:'Compartment syndrome'};
Object.assign(KD.CODEX,{heat:{t:'Heat stroke',b:'อุณหภูมิแกน > 40 °C ร่วมกับความผิดปกติของระบบประสาท (สับสน ชัก หมดสติ)<br><b>Cool first, transport second:</b> cold-water immersion ทันทีใน exertional heat stroke จนอุณหภูมิแกนราว 38.6–39 °C แล้วหยุด<br>วัดอุณหภูมิแกน (rectal) ไม่ใช่ทางหูหรือรักแร้ · antipyretic ไม่ได้ผล<br>ติดตาม rhabdomyolysis, AKI, liver injury, DIC',ref:'ACSM Expert Consensus Statement on Exertional Heat Illness (2023) · WMS Heat Illness Guidelines (2019)'},
 comp:{t:'Acute compartment syndrome',b:'อาการแรก: ปวดมากเกินกว่าที่เห็น และปวดเมื่อยืดกล้ามเนื้อแบบ passive · ชา · บวมตึง<br>ชีพจรหายเป็นอาการท้าย ชีพจรปกติไม่ตัดโรค<br>วัด compartment pressure: ΔP (diastolic − compartment) ≤ 30 mmHg สนับสนุน<br><b>Mx:</b> คลายเฝือก/ผ้าพันทั้งหมด วางแขนขาระดับหัวใจ ปรึกษาศัลยแพทย์ทำ <b>fasciotomy ด่วน</b>',ref:'BOAST: Compartment Syndrome · Schwartz 11th ed.'}});
/* ---------- helpers ---------- */
const P=n=>RGP.find(q=>q.name===n);
const face=n=>{const p=P(n);return p?{img:p.img}:{k:'villager'}};
const GRAY={hair:'#6d6a64',body:'#8a877f',dark:'#5f5c56',skin:'#c9c4bb'};
function chooseWorker(){let w={};try{w=brWins()||{}}catch(e){}const s=KD.st,inP=n=>s.party.some(m=>m.name===n);const pool=PEOPLE.filter(p=>!p.npc&&!p.kb&&!inP(p.name)&&p.name!==s.p);const min=Math.min(...pool.map(p=>w[p.name]||0));const low=pool.filter(p=>(w[p.name]||0)<=min+1);return (low.sort((a,b)=>(b.s[4]||0)-(a.s[4]||0))[0]||pool[0]).name}
function chooseAngry(){const s=KD.st,inP=n=>s.party.some(m=>m.name===n)||n===s.c2_worker;let hid=[];try{hid=(O.hidden||[]).map(i=>RGP[i]&&RGP[i].name).filter(Boolean)}catch(e){}const h=hid.find(n=>P(n)&&!inP(n)&&n!==s.p);if(h)return h;let w={};try{w=brWins()||{}}catch(e){}const pool=PEOPLE.filter(p=>!p.npc&&!p.kb&&!inP(p.name)&&p.name!==s.p).sort((a,b)=>(w[a.name]||0)-(w[b.name]||0));return pool[1]?pool[1].name:pool[0].name}
function fadeMe(){const s=KD.st;s.fade=Math.min(.5,(s.fade||0)+.12)}
async function oddJob(){return new Promise(res=>{const pn=document.createElement('div');pn.className='kd-panel';document.getElementById('kd').appendChild(pn);KD.lock=true;let round=0,ok=0,x=0,dir=1,raf=0,zone=[.4,.6];
 const draw=()=>{const bar=pn.querySelector('#ojB');if(!bar)return;x+=dir*.018*(1+round*.35);if(x>1){x=1;dir=-1}if(x<0){x=0;dir=1}bar.style.left=(x*100)+'%';raf=requestAnimationFrame(draw)};
 const show=()=>{zone=[.3+Math.random()*.4];zone[1]=zone[0]+.18-round*.03;pn.innerHTML=`<h3>📦 ขนลัง · รอบ ${round+1}/3</h3><p style="font-size:13px;color:#a8a29e">กด "ยก!" ตอนเข็มอยู่ในช่องสีเขียว · สำเร็จรอบละ 5 เหรียญ</p><div style="position:relative;height:34px;border-radius:10px;background:#292524;margin:14px 0;overflow:hidden"><div style="position:absolute;top:0;bottom:0;left:${zone[0]*100}%;width:${(zone[1]-zone[0])*100}%;background:#3f6212"></div><div id="ojB" style="position:absolute;top:0;bottom:0;width:4px;margin-left:-2px;background:#fde68a"></div></div><button class="kd-btn pri" id="ojG" style="text-align:center;font-size:18px">ยก!</button><p style="font-size:12px;color:#a8a29e">Foreman: "Stop tapping so hard, you'll crack your screen."</p>`;
  pn.querySelector('#ojG').onclick=()=>{cancelAnimationFrame(raf);const hit=x>=zone[0]&&x<=zone[1];if(hit){ok++;KD.chime()}else KD.beep(160,.1,.05);round++;if(round<3){show();draw()}else{const c=ok*5;KD.st.coins+=c;pn.innerHTML=`<h3>📦 เสร็จงาน</h3><p>สำเร็จ ${ok}/3 · +${c} เหรียญ</p><button class="kd-btn pri" id="ojE">รับเงิน</button>`;pn.querySelector('#ojE').onclick=()=>{pn.remove();KD.lock=false;res(ok)}}}};show();draw()})}
async function dockShop(){const items=[['rice',8],['coffee',10],['ors',12],['saline',8],['epi',25]];for(;;){const s=KD.st;const v=await KD.choose('Salt the trader',`"Everything here has a price, friend." (คุณมี ${s.coins} เหรียญ)`,items.map(([k,c])=>[`${KD.ITEMS[k].n} · ${c}`,k]).concat([['ไม่ซื้อแล้ว',null]]),{k:'moth'});if(!v)return;const c=items.find(i=>i[0]===v)[1];if(s.coins<c){await KD.say('Salt',['"No coins, no goods."'],{k:'moth'});continue}s.coins-=c;s.inv[v]=(s.inv[v]||0)+1;KD.beep(880,.06,.04)}}
/* ---------- events ---------- */
const _se=KD.storyEvents;
KD.storyEvents=()=>{const ev=_se();ev.port={ev:[],exits:[]};ev.ware={ev:[],exits:[]};ev.light={ev:[],exits:[]};const Pe=ev.port.ev,f=()=>F();
 Pe.push({id:'c2tally',kind:'fox',x:13,y:7,show:()=>!f().c2_dusk||f().c2_dawn,talk:async()=>{const h=new Date().getHours();if(h<5)await sayT(["It's past midnight where you are, isn't it?",'Go to sleep after this one. …I don\'t know why I said that.']);
  if(!f().c2_mara)await sayT(['Someone on the dock looks like she\'s about to fall over.','East side, by the cranes.']);else if(!f().c2_worker)await sayT(['Mara said Warehouse 7. South-west, the big door.']);else if(!f().c2_crane)await sayT(['Something happened at the cranes. Hurry!']);else if(!f().c2_angry)await sayT(['The lighthouse. East, past the sand.','The mist is coming in. I… don\'t love mist.']);else if(!f().c2_dusk)await sayT(['Let\'s head back to the square.']);else await sayT(['We did it. Mostly.'])}});
 Pe.push({id:'ferry',kind:'npc',x:14,y:4,fixed:1,dir:'d',look:{hair:'#3a2a1c',body:'#1e3a5f',dark:'#0f2238'},talk:async()=>KD.say('Ferry master',['"Fares are by worth here."','"Yours was… zero. Never seen that before."','"Don\'t look at me like that. The scale said zero."'],{k:'villager'})});
 Pe.push({id:'mara',kind:'npc',x:22,y:6,look:{hair:'#2a1d14',body:'#4a7a6a',dark:'#2f4f44'},show:()=>!f().c2_mara,talk:async()=>maraScene()});
 Pe.push({id:'maraOk',kind:'npc',x:21,y:9,look:{hair:'#2a1d14',body:'#4a7a6a',dark:'#2f4f44'},show:()=>f().c2_mara,talk:async()=>KD.say('Mara',f().c2_dawn?['No tags today. No pay either.','…I\'ll figure it out. Thank you for looking at me, not my price.']:['My tag said 40 coins yesterday. Today it says 0, because I fell.','Under the Appraiser you get fed if you work. I hate it. I need it.'],{k:'mom'})});
 Pe.push({id:'foreman',kind:'npc',x:8,y:7,look:{hair:'#555',body:'#b45309',dark:'#78350f'},talk:async()=>{const v=await KD.choose('Foreman',`"Need coins? Haul crates." (วันนี้ทำแล้ว ${f().c2_jobs||0}/3)`,[['ทำงาน (มินิเกม)',1],['ไม่เป็นไร',0]],{k:'villager'});if(!v)return;if((f().c2_jobs||0)>=3){await KD.say('Foreman',['"That\'s enough for today. Even the Appraiser lets you rest. Sometimes."'],{k:'villager'});return}f().c2_jobs=(f().c2_jobs||0)+1;await oddJob();KD.save()}});
 Pe.push({id:'salt',kind:'npc',x:7,y:11,fixed:1,dir:'u',look:{hair:'#d8d4cc',body:'#1e40af',dark:'#1e3a8a'},talk:async()=>dockShop()});
 Pe.push({id:'board2',x:14,y:12,draw:()=>{},talk:async()=>KD.say('Noticeboard',['TODAY\'S PRICES','Fish: 2 coins. Rope: 3 coins. Dockhand (healthy): 40 coins. Dockhand (tired): 12 coins.','Someone has written underneath in small letters: "who prices the Appraiser?"'])});
 [[5,8,'"Price tag says 22. Good day."'],[18,8,'"I used to sing. Singing doesn\'t pay."'],[24,12,'"Coloured folk! Your tag… is blank?"'],[11,13,'"Don\'t stand still too long. Standing still costs."']].forEach(([x,y,l],i)=>Pe.push({id:'pv'+i,kind:'npc',x,y,look:GRAY,show:()=>!f().c2_dusk||f().c2_dawn,talk:async()=>KD.say('Dockhand',[f().c2_dawn?['"No tag. I keep checking my chest for it."','"We argued over the fish this morning. Nobody knew who goes first."','"Is this better? Ask me tomorrow."','"I sang a little today. Felt strange."'][i]:l],{k:'villager'})}));
 Pe.push({id:'crane',x:10,y:5,solid:false,show:()=>f().c2_worker&&!f().c2_crane,touch:async()=>craneScene()});
 Pe.push({id:'appr',kind:'npc',x:14,y:9,fixed:1,dir:'d',look:{hair:'#1c1917',body:'#e7e5e4',dark:'#a8a29e',acc:'bell'},show:()=>f().c2_dusk&&!f().c2_boss,talk:async()=>bossScene()});
 Pe.push({id:'porter',kind:'npc',x:17,y:12,look:{hair:'#d8d4cc',body:'#78716c',dark:'#57534e'},show:()=>f().c2_dawn&&!f().c2_porter,talk:async()=>porterScene()});
 Pe.push({id:'c2end',x:14,y:2,solid:false,show:()=>f().c2_dawn&&f().c2_riot&&!f().c2_done,touch:async()=>endScene()});
 ev.port.exits.push({x:5,y:16,to:'ware',tx:2,ty:14,dir:'u',cond:()=>f().c2_mara,no:()=>sayT(['Locked. Somebody must have the key.']),after:async()=>{if(!f().c2_wareIn){f().c2_wareIn=1;await sayT(['It\'s dark in here.','Stock. Everything stacked like stock.','…Is that a card on the shelf?'])}}});
 ev.port.exits.push({x:29,y:20,to:'light',tx:6,ty:20,dir:'u',cond:()=>f().c2_crane,no:()=>sayT(['The path to the lighthouse is blocked by a crowd at the cranes.','Let\'s see what happened first.'])});
 /* warehouse */
 const We=ev.ware.ev;
 We.push({id:'worker',kind:'card',gold:1,x:20,y:13,show:()=>!f().c2_worker,talk:async()=>workerScene()});
 We.push({id:'tag0',x:11,y:2,draw:()=>{},talk:async()=>KD.say('',['A shipping tag hangs from a crate: "Item: one classmate. Value: 0."','The handwriting is neat. Familiar. You look away.'])});
 ev.ware.exits.push({x:2,y:15,to:'port',tx:5,ty:17,dir:'d'});
 /* lighthouse */
 const Le=ev.light.ev;
 Le.push({id:'lamp',kind:'npc',x:6,y:16,look:{hair:'#e7e5e4',body:'#57534e',dark:'#292524',acc:'lamp'},talk:async()=>lampScene()});
 Le.push({id:'mural',x:2,y:10,draw:()=>{},talk:async()=>{if(f().c2_mural&&KD.st.inv.lens){await KD.say('Witness mural',['Through the lens, the faceless figure has a face after all.','It is smudged. Only the hands are clear. They are holding a pen, and a small folded paper fox.']);if(window.argFind)argFind(5);return}f().c2_mural=1;await KD.say('Witness mural',['A faded mural of people. Fishermen, children, an old singer.','None of them have numbers. None of them have tags.','In the corner, one figure has no face. It is holding a pen.']);await sayT(['…','Let\'s keep going.'])}});
 Le.push({id:'mural2',x:10,y:10,draw:()=>{},talk:async()=>KD.say('Witness inscription',['"We kept no records.','We looked until we saw.','That was the whole of the law."'])});
 Le.push({id:'angry',kind:'card',gold:1,x:6,y:2,show:()=>!f().c2_angry,talk:async()=>angryScene()});
 ev.light.exits.push({x:6,y:21,to:'port',tx:28,ty:20,dir:'d',after:async()=>{if(f().c2_angry&&!f().c2_dusk)await duskScene()}});
 return ev};
/* ---------- scenes ---------- */
async function maraScene(){const f=F();await KD.say('Mara',['Another crate… just… one more…'],{k:'mom'});KD.shake=.4;await W8(400);await KD.say('',['Mara collapses on the hot planks. Nobody stops working.','Her price tag flickers: 40 → 12 → 0.']);await sayT(['Nobody\'s helping her!','You know what to do. Right?']);
 const sc=await KD.caseRun(HEAT);f.c2_mara=1;f.c2_case1=sc;KD.st.codex.heat=1;KD.addColour('port',.1,[22,6,3]);
 await KD.say('Mara',sc>=3?['…cold. So cold. Why am I in a barrel of ice water?','You saved me. Here. The key to Warehouse 7.','They took someone in there yesterday. Stacked them like stock.']:['…you got me cool, at least. Thank you.','Take this key. Warehouse 7. They took someone in there.'],{k:'mom'});KD.save()}
async function workerScene(){const s=KD.st,f=F();if(!s.c2_worker)s.c2_worker=chooseWorker();const p=P(s.c2_worker);await KD.say('Frozen card',['A card shelved between boxes of rope, like inventory.',`${nm(p)}. The tag says: "Output: none. Value: 0."`],{k:'card'});
 const sc=await KD.recall(p,{kind:'memory'});f.c2_worker=1;fadeMe();KD.addColour('port',.12,[4,16,3]);await KD.fade(.6,250);await KD.fade(0,350);
 await KD.say(nm(p),['…','I kept working. Even after they froze me, I think I kept working.','If I stopped… I\'d disappear. That\'s what it felt like. Every day.',sc>0?'You stopped and looked at me. That\'s the first time anyone did that in a while.':'…thanks for getting me out.'],face(p.name));
 KD.join(p.name,false);await sayT([`${nm(p)} joined the party.`,KD.st.party.length>4?'Only four can fight at once. You can change the order in the menu.':'That\'s four of us now.']);
 await KD.say('',['You feel lighter as you leave the warehouse. Lighter, and a little paler.']);KD.save()}
async function craneScene(){const f=F();KD.F.held=null;await KD.say('',['A crane rope snaps. A crate drops onto a porter\'s forearm.','Someone splints it tight with rope and goes back to work.']);await KD.say('Hal',['It\'s fine. It\'s fine. It\'s… getting worse.'],{k:'villager'});
 const sc=await KD.caseRun(COMP);f.c2_crane=1;f.c2_case2=sc;KD.st.codex.comp=1;KD.addColour('port',.08,[10,5,3]);
 await KD.say('Hal',sc>=3?['The pressure\'s gone. I can feel my fingers again.','The crowd\'s clearing. The lighthouse path is open, if you want it.']:['They\'re taking me to the infirmary. Thank you.','The lighthouse path is clear now.'],{k:'villager'});KD.save()}
async function lampScene(){const f=F();if(f.c2_lamp){await KD.say('Old Lamplighter',['Look properly, child. That\'s all the Witnesses ever asked.'],{k:'wick'});return}f.c2_lamp=1;
 await KD.say('Old Lamplighter',['Footsteps. Coloured footsteps. I can\'t see well anymore, but I can hear colour.','I was a Witness, once. Before the Grader. We kept no records at all.','We just… looked at people until we saw them.','The Grader said that was too slow. Too messy. And people agreed.'],{k:'wick'});
 await KD.say('Old Lamplighter',['Take this. A Witness lens. It shows what was written and then scratched out.','Someone is frozen at the top of my tower. Be gentle. They\'ve been waiting a long time.','…Your footsteps. I\'ve heard them on these stairs before. Long ago.','No. My ears are old. Go on.'],{k:'wick'});KD.st.inv.lens=1;await KD.say('',['You received: Witness Lens.']);KD.save()}
async function angryScene(){const s=KD.st,f=F();if(!s.c2_angry)s.c2_angry=chooseAngry();const p=P(s.c2_angry);await KD.say('Frozen card',['At the top of the lighthouse, a card faces the sea.',`${nm(p)}. No tag. No grade. Just turned away.`],{k:'card'});
 await KD.recall(p,{kind:'words'});f.c2_angry=1;fadeMe();KD.addColour('light',.25,[6,2,4]);await KD.fade(.8,300);await KD.fade(0,500);
 await KD.say(nm(p),['…','You.'],face(p.name));await KD.say('',[`${nm(p)} looks at you for a long time. Not at your face. At your hands.`]);
 const v=await KD.choose(nm(p),'"You."',[['"What did I do?"','ask'],['"I came to help."','help'],['…(say nothing)','none']],face(p.name));
 await KD.say(nm(p),[v==='ask'?'I don\'t know yet. That\'s the worst part.':v==='help'?'Sure you did.':'…','I\'ll come with you. Not because I trust you.','Because I want to see what you do next.'],face(p.name));KD.join(p.name,false);await sayT([`${nm(p)} joined the party.`,'…they didn\'t say thank you.','Nobody\'s ever not said thank you before.']);
 await KD.say('',['You look at the scratched-out writing on the lighthouse wall through the Witness lens.','Under the scratches: a list of names. The newest one is in neat, familiar handwriting.','The lens fogs over before you can read who wrote it.']);KD.save()}
async function duskScene(){const f=F();f.c2_dusk=1;KD.F.held=null;await KD.say('',['Dusk. The mist rolls in from the sea.','A man in a spotless coat stands in the square, reading prices through a jeweller\'s loupe.']);
 await sayT(['Ugh. Mist.','My tail feels… damp.']);if(KD.rainBurst)KD.rainBurst(5);await KD.say('',['For a moment the red ink on Tally\'s tail runs, and a letter shows underneath.','Tally curls its tail away before you can see it.']);await sayT(['It\'s nothing! Just ink.','The Appraiser\'s in the square. Let\'s go.']);KD.save()}
async function bossScene(){const f=F();await KD.say('The Appraiser',['"Ah. The famous coloured one."','"Let me see…"','He lifts the loupe to your face. The numbers inside it spin, and spin, and land on nothing.','"…Blank. How curious. How very expensive."','"Your companions, however, I can price at a glance."','"Strange. My ledgers are written in ink the exact shade of your—"','He stops. Smiles. Says nothing else about it.'],{k:'assessor'});
 await KD.battle(['appraiser'],{intro:'The Appraiser ขยับแว่นขยาย: "Let\'s begin the valuation."'});f.c2_boss=1;
 await KD.say('The Appraiser',['"…Fine. Fine. A poor investment on my part."','"But think, coloured one. I gave them certainty. A number tells you where you stand."','"What will you give them instead?"','"Here. Any price. Name it. For that blank crest of yours."'],{k:'assessor'});
 const v=await KD.choose('The Appraiser','"Any price."',[['"It\'s not for sale."','no'],['…(hide your hand)','hide']],{k:'assessor'});await KD.say('The Appraiser',[v==='no'?'"Everything is for sale. You\'ll see."':'"Shy. That\'s new."','He dissolves into a shower of coins that roll into the sea.'],{k:'assessor'});
 await KD.fade(1,700);f.c2_dawn=1;KD.addColour('port',.3,[14,9,6]);KD.st.party.forEach(m=>{m.hp=null;m.mp=null});KD.enter('port',14,8,'d');await KD.fade(0,700);await riotScene()}
async function riotScene(){const f=F();await KD.say('',['Morning. The price tags are gone.','For an hour, everyone just stands there.','Then the arguing starts.']);await KD.say('Fishmonger',['"Who gets the last crates? Under the Appraiser the highest tag went first!"'],{k:'villager'});
 await sayT(['They\'re going to fight. No rules left to stop them.','We can\'t hit this one. We have to listen.']);
 const a=await KD.choose('ตลาดชุลมุน','ฟังใครก่อน?',[['Mara: แม่ที่ต้องเลี้ยงลูก','m'],['Dockhand: คนที่ทำงานหนักสุดเมื่อวาน','d'],['Fishmonger: เจ้าของปลา','f']]);
 await KD.say('',[a==='m'?'Mara: "I don\'t need the most. I need enough for two kids."':a==='d'?'Dockhand: "I earned the most yesterday. Doesn\'t that count anymore?"':'Fishmonger: "I caught it. But I can\'t eat forty crates."']);
 const b=await KD.choose('ตลาดชุลมุน','เสนออะไร?',[['แบ่งตามที่แต่ละบ้านต้องใช้จริง','need'],['ให้คนที่ทำงานมากได้ก่อน เหมือนเดิม','work'],['จับฉลาก','lot']]);
 f.c2_riotC=b;if(b==='work'){KD.st.judg=(KD.st.judg||0)+1}else if(b==='need'){KD.st.judg=Math.max(0,(KD.st.judg||0)-1)}
 await KD.say('',[b==='need'?'It takes a long time. People shout. But one by one, they say what they actually need, and it mostly fits.':b==='work'?'The crowd calms quickly. It sounds exactly like the old rule. Some faces fall.':'The lottery is fair, and nobody likes it. But nobody fights.','The crates go out. Nobody is happy. Nobody is hurt.']);
 f.c2_riot=1;await sayT(['That was harder than the boss.','…Was it better than the tags? I honestly don\'t know.','The ferry dock, when you\'re ready.']);KD.save()}
async function porterScene(){const f=F();await KD.say('Old porter',['Please. Put the tag back on me.','Forty years I had a number. At least I knew I mattered.','You have that blank crest. They say it can stamp. Just one tag. For me.'],{k:'villager'});
 const v=await KD.choose('Old porter','Stamp a tag for him?',[['"You mattered before the number."','no'],['(Quietly stamp a tag with the crest)','yes']]);f.c2_porter=1;
 if(v==='yes'){KD.st.judg=(KD.st.judg||0)+2;await KD.say('',['The crest is warm. The stamp comes easily. Too easily.','"Value: 35." The old man smiles and goes back to his stall, calm.','Tally doesn\'t say anything for a while.'])}else await KD.say('Old porter',['…','Maybe. I\'ll have to find out what I am without it.','That\'s frightening, at my age.'],{k:'villager'});KD.save()}
async function endScene(){const f=F();KD.F.held=null;await KD.say('',['The ferry horn sounds. The next stop: inland, where the towers are.']);await W8(300);
 await KD.say('???',['"Look how much you\'ve earned."'],{k:'voice'});await KD.say('',['The voice sounded almost like your own. Again.','Tally counts the waves under the pier. Out loud. It doesn\'t stop until you leave.']);f.c2_done=1;KD.save();await KD.fade(1,900);await KD.playCut('c2out');endCard2()}
function endCard2(){const s=KD.st,cols=['port','ware','light'].map(k=>s.colour[k]||0),avg=Math.round(cols.reduce((a,b)=>a+b,0)/3*100),pat=(s.flags.c2_mara?1:0)+(s.flags.c2_crane?1:0),warm=(s.judg||0)<=2;
 const sc=KD.scene(`<div style="margin:auto;text-align:center;max-width:340px"><p style="color:#a8a29e;font-size:12px;letter-spacing:.2em">CHAPTER 2 COMPLETE</p><h2 style="margin:6px 0 4px">Port of Coins</h2>
  <p style="font-size:13.5px;color:#d6d3d1">colour restored ${avg}% · party ${s.party.length} · Lv ${s.party[0].lv}<br>patients helped ${pat}/2</p>
  <p style="font-size:13px;color:#a8a29e;font-style:italic">${warm?'You look at your hands. They seem a little paler than before.':'The blank crest feels warm. It remembers the stamp.'}</p>
  <div style="margin:18px 0;padding:14px;border-radius:14px;border:1px solid #57534e;background:#1c1a18"><p style="margin:0;font-size:12px;color:#a8a29e">ต่อไป</p><h3 style="margin:6px 0">บทที่ 3 · Tower of Laurels</h3><p style="margin:0;font-size:13.5px">"What do we miss when we only see the best?"</p></div>
  ${KD.startCh3?'<button class="kd-btn pri" id="kdEndN">▶ ไปต่อบทที่ 3</button>':''}<button class="kd-btn${KD.startCh3?'':' pri'}" id="kdEndQ">กลับไปที่ PCM Game</button></div>`);document.getElementById('kdEndQ').onclick=()=>KD.close();const n=document.getElementById('kdEndN');if(n)n.onclick=()=>KD.startCh3()}
/* ---------- chapter 2 start ---------- */
async function startCh2(){const s=KD.st;s.ch=2;s.colour.port=s.colour.port||.06;s.colour.ware=0;s.colour.light=0;s.party.forEach(m=>{m.hp=null;m.mp=null});s.inv.ors=(s.inv.ors||0)+1;s.coins+=10;
 let sc=null;if(!KD.cineTitles){sc=KD.scene(`<div style="margin:auto;text-align:center"><p style="color:#a8a29e;font-size:12px;letter-spacing:.3em">CHAPTER 2</p><h2>Port of Coins</h2></div>`);await W8(2000);KD.hideScene();}await KD.playCut('c2in');sc=KD.scene('');
 sc.innerHTML=`<div style="margin:auto;max-width:320px;padding:16px;border-radius:12px;background:#f4ecd8;color:#3a2f1e;font-family:Georgia,serif;line-height:1.6"><p style="margin:0 0 8px">${KD.tr('Dear coloured one,')}</p><p style="margin:0 0 8px">${KD.tr('The lamp still burns. The village is bright. And we are arguing.')}</p><p style="margin:0 0 8px">${KD.tr('Over lamp oil. Over who sits nearest the fire. Two neighbours have stopped speaking.')}</p><p style="margin:0 0 8px">${KD.tr('I do not blame you. But I must ask: what do we use instead?')}</p><p style="margin:0 0 8px">${KD.tr('— Wick')}</p></div>`;await W8(5500);KD.hideScene();
 KD.buildMaps();KD.enter('port',14,5,'d');KD.start();await KD.fade(1,10);await KD.fade(0,1000);KD.lock=true;
 await KD.say('',['The ferry bumps against a gray pier.','Gulls with coins in their beaks circle overhead.','Everyone on the dock wears a little tag. Not a grade. A price.']);
 await KD.say('Ferry master',['"Fares are by worth here. Let me check yours."','"…Zero? The scale says zero. Free ride, I suppose."'],{k:'villager'});
 await sayT(['Port of Coins. Nobody gets graded here.','They get priced. Every single day.','People who earn nothing… fade.']);KD.lock=false;KD.save()}
const _title=KD.title;
KD.title=()=>{const has=KD.load();if(!has||!has.flags.done)return _title();const open=KD.ch2Open(),c2=has.ch===2;
 const sc=KD.scene(`<div style="margin:auto;text-align:center;max-width:320px"><p style="color:#a8a29e;font-size:12px;letter-spacing:.25em">PCM Game · RPG</p><h2 style="margin:8px 0 2px;font-size:24px">The Other Side of the Card</h2><p style="color:#d6d3d1;margin:0 0 18px">${c2?'Chapter 2 · Port of Coins':'Chapter 1 ✓ · Chapter 2'}</p>
  ${open?(has.flags.c2_done?'<p style="font-size:13px;color:#a8a29e">จบบทที่ 2 แล้ว · บทที่ 3 เร็วๆ นี้</p>':`<button class="kd-btn pri" id="kdC2">▶ ${c2?'เล่นต่อ บทที่ 2':'เริ่มบทที่ 2'}</button>`):`<p style="font-size:13.5px">บทที่ 2 มา 3 ธ.ค. 2569</p>`}
  <button class="kd-btn" id="kdNew" style="text-align:center">เริ่มบทที่ 1 ใหม่ (ลบเซฟ)</button><button class="kd-btn" id="kdQ" style="text-align:center">กลับไปที่ PCM Game</button></div>`);
 const b=document.getElementById('kdC2');if(b)b.onclick=()=>{KD.st=has;if(c2)KD.resume();else startCh2()};
 const nb=document.getElementById('kdNew');nb.onclick=()=>{if(!nb.dataset.c){nb.dataset.c=1;nb.textContent='แตะอีกครั้งเพื่อลบเซฟ';return}try{localStorage.removeItem('kd1')}catch(e){}_title()};document.getElementById('kdQ').onclick=()=>KD.close()};
KD.startCh2=startCh2;
})();
/* ---------- Kardia: chapter 3 · Tower of Laurels ---------- */
(function(){
const KD=window.KD,esc=KD.esc,W8=KD.W8,nm=KD.nm,{px}=KD.spr,T=16,r=Math.random;
const F=()=>KD.st.flags,TALLY={k:'fox'},sayT=l=>KD.say('Tally',l,TALLY);
const P=n=>RGP.find(q=>q.name===n),face=n=>{const p=P(n);return p?{img:p.img}:{k:'villager'}};
const GRAY={hair:'#6d6a64',body:'#8a877f',dark:'#5f5c56',skin:'#c9c4bb'},GOLDY={hair:'#3a2a1c',body:'#c9a227',dark:'#8a6d12'};
/* ---------- tiles ---------- */
Object.assign(KD.TL,{
 'M':{d:(c,x,y)=>{px(c,x,y,T,T,'#d9d4c7');px(c,x,y,T,1,'#c4bdac');px(c,x,y,1,T,'#c4bdac');if(r()<.3)px(c,x+Math.floor(r()*10)+2,y+Math.floor(r()*10)+2,4,1,'#bdb6a4')},enc:1},
 'I':{s:1,d:(c,x,y)=>{KD.TL.M.d(c,x,y);px(c,x+3,y,10,T,'#efeae0');px(c,x+3,y,2,T,'#fffdf7');px(c,x+11,y,2,T,'#c9c2b2');px(c,x+2,y,12,2,'#c9a227');px(c,x+2,y+14,12,2,'#c9a227')}},
 'V':{s:1,d:(c,x,y)=>{KD.TL.w.d(c,x,y);if(r()<.6)px(c,x+5,y+4,6,1,'#3f3e48')}},
 'E':{d:(c,x,y)=>{px(c,x,y,T,T,'#b8b0a0');for(let i=0;i<4;i++)px(c,x,y+i*4,T,2,'#e2dccd')}},
 'G':{d:(c,x,y)=>{px(c,x,y,T,T,'#a8322a');px(c,x+1,y,1,T,'#d4ac0d');px(c,x+14,y,1,T,'#d4ac0d')}},
 'n':{s:1,d:(c,x,y)=>{px(c,x,y,T,T,'#3c6b2f');for(let i=0;i<6;i++)px(c,x+Math.floor(r()*13),y+Math.floor(r()*13),3,3,i%2?'#4f8a35':'#2f5a26');px(c,x+6,y+6,3,3,'#d4ac0d')}}});
function grid(w,h,ch){return [...Array(h)].map(()=>Array(w).fill(ch))}
function R(g,x0,y0,x1,y1,ch){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(g[y]&&g[y][x]!==undefined)g[y][x]=ch}
function S(g,x,y,ch){if(g[y]&&g[y][x]!==undefined)g[y][x]=ch}
function house(g,x,y,w){R(g,x,y,x+w-1,y+1,'H');for(let i=0;i<w;i++)S(g,x+i,y+2,i===0||i===w-1?'D':'P');S(g,x+(w>>1),y+2,'d')}
function ring(){const g=grid(26,20,'s');R(g,0,0,25,0,'n');R(g,0,1,0,19,'n');R(g,25,1,25,19,'n');R(g,0,19,25,19,'n');S(g,13,0,'E');
 R(g,1,1,6,7,'w');R(g,2,2,5,6,'o');S(g,3,1,'o');S(g,3,0,'o');S(g,3,2,'V');S(g,4,7,'o');
 house(g,8,3,4);house(g,16,3,5);house(g,2,12,5);house(g,10,14,5);house(g,18,13,5);S(g,13,8,'N');S(g,9,9,'L');S(g,17,9,'L');S(g,6,10,'L');S(g,21,10,'L');S(g,13,18,'s');
 R(g,11,1,12,2,'I');R(g,14,1,15,2,'I');return g}
function tower(){const g=grid(20,30,'w');R(g,1,1,18,28,'M');R(g,1,19,18,19,'w');R(g,1,9,18,9,'w');S(g,7,19,'E');S(g,16,9,'E');S(g,10,29,'M');S(g,10,0,'E');S(g,10,1,'E');
 [[4,22],[8,22],[12,22],[16,22],[4,26],[16,26],[5,12],[9,14],[13,12],[7,16],[11,16],[4,4],[8,6],[12,4],[15,6]].forEach(([x,y])=>S(g,x,y,'I'));
 R(g,6,24,13,24,'w');R(g,1,15,4,15,'w');R(g,4,16,4,18,'w');S(g,2,15,'V');
 R(g,14,3,18,3,'w');R(g,13,1,13,3,'w');S(g,16,3,'V');R(g,6,10,6,13,'w');R(g,14,14,18,14,'w');return g}
function summit(){const g=grid(15,13,'w');R(g,1,1,13,11,'M');R(g,6,1,8,11,'G');S(g,7,12,'M');[[3,3],[11,3],[3,7],[11,7]].forEach(([x,y])=>S(g,x,y,'I'));S(g,2,2,'N');return g}
const _xm=KD.extraMaps;
KD.extraMaps=mk=>{if(_xm)_xm(mk);mk('ring','The Lower Ring',ring(),{enc:[],tint:()=>F().c3_done?'rgba(255,190,110,.1)':'rgba(40,40,70,.22)'});
 mk('tower','Tower of Laurels',tower(),{enc:[['medal'],['quill'],['echo','echo'],['quill','echo'],['medal','echo']],rate:[11,19],tint:()=>F().c3_rain&&!F().c3_rainDone?'rgba(60,80,120,.28)':null});
 mk('summit','The Laurel Hall',summit(),{enc:[],tint:()=>'rgba(212,172,13,.08)'})};
/* ---------- enemies ---------- */
Object.assign(KD.EN,{medal:{n:'Medal Sentinel',hp:120,atk:18,def:14,spd:6,exp:28,coin:12},quill:{n:'Red Quill',hp:92,atk:19,def:8,spd:12,exp:26,coin:11},echo:{n:'Applause Echo',hp:66,atk:13,def:5,spd:14,exp:20,coin:8},
 laureate:{n:'The Laureate',hp:1150,atk:24,def:11,spd:9,exp:320,coin:220,boss:1}});
KD.ENDRAW=Object.assign(KD.ENDRAW||{},{
 medal:(c,x,y,t,e,i)=>{const b=Math.sin(t*2+i)*2;c.fillStyle='#8a6d12';c.fillRect(x-3,y-44+b,6,14);c.fillStyle='#b91c1c';c.fillRect(x-8,y-46+b,6,16);c.fillStyle='#1e40af';c.fillRect(x+2,y-46+b,6,16);c.fillStyle='#d4ac0d';c.beginPath();c.arc(x,y-18+b,14,0,7);c.fill();c.fillStyle='#f6e27a';c.beginPath();c.arc(x,y-18+b,10,0,7);c.fill();c.fillStyle='#8a6d12';c.font='bold 11px sans-serif';c.textAlign='center';c.fillText('1',x,y-14+b)},
 quill:(c,x,y,t,e,i)=>{const b=Math.sin(t*3+i)*3;c.save();c.translate(x,y-22+b);c.rotate(-.5+Math.sin(t*2)*.1);c.fillStyle='#f4f1e8';c.beginPath();c.ellipse(0,-6,7,20,0,0,7);c.fill();c.strokeStyle='#d6d3d1';c.beginPath();c.moveTo(0,-26);c.lineTo(0,14);c.stroke();c.fillStyle='#b91c1c';c.fillRect(-1.5,12,3,10);c.restore();c.fillStyle='rgba(185,28,28,.6)';c.fillRect(x-14,y-2,28,2)},
 echo:(c,x,y,t,e,i)=>{const b=Math.sin(t*6+i)*2;c.fillStyle='rgba(214,211,209,.8)';for(let k=-1;k<=1;k+=2){c.beginPath();c.ellipse(x+k*7,y-20+b*k,6,10,k*.4,0,7);c.fill()}c.strokeStyle='rgba(250,204,21,.7)';c.lineWidth=1.5;for(let k=0;k<3;k++){c.beginPath();c.arc(x,y-20,14+k*5+(t*20%5),-.9,-.3);c.stroke();c.beginPath();c.arc(x,y-20,14+k*5+(t*20%5),Math.PI+.3,Math.PI+.9);c.stroke()}},
 laureate:(c,x,y,t,e,i)=>{c.save();c.translate(x,y);c.scale(2,2);const g='#c9a227';px(c,-8,-32,16,24,g);px(c,-8,-32,16,3,'#e8c84a');px(c,-6,-42,12,10,'#d8b437');px(c,-4,-38,2,2,'#5a4a10');px(c,2,-38,2,2,'#5a4a10');px(c,-3,-35,6,1,'#5a4a10');
  c.fillStyle='#3c6b2f';for(let k=0;k<7;k++){c.beginPath();c.ellipse(-7+k*2.3,-43-Math.sin(k/6*Math.PI)*2,1.6,2.6,(k-3)*.4,0,7);c.fill()}
  px(c,-11,-28,3,14,g);px(c,8,-28,3,14,g);px(c,9,-17,6,5,'#f4f1e8');px(c,-6,-8,5,8,'#8a6d12');px(c,1,-8,5,8,'#8a6d12');c.restore();
  c.fillStyle='rgba(250,230,140,'+(0.15+Math.sin(t*2)*.1)+')';c.beginPath();c.moveTo(x-40,y-120);c.lineTo(x+40,y-120);c.lineTo(x+60,y);c.lineTo(x-60,y);c.fill()}});
KD.ENAI=Object.assign(KD.ENAI||{},{
 medal:(E,tg,P,{hit})=>{E.turn=(E.turn||0)+1;if(E.turn%3===0){E.st.guard=1;return `${E.name} ยืดอกรับเหรียญ · ป้องกันสูงขึ้น`}return `${E.name} กระแทก · `+hit(E,tg,E.atk*1.5)},
 quill:(E,tg,P,{hit})=>{if(Math.random()<.35){tg.st.md=2;return `${E.name} เขียนคอมเมนต์ใต้ชื่อ ${tg.short}: "could do better" · ค่าพลังลด`}return `${E.name} จิ้ม · `+hit(E,tg,E.atk*1.5)},
 echo:(E,tg,P,{hit})=>{const t2=P[Math.floor(Math.random()*P.length)];return `${E.name} ปรบมือรัว · `+hit(E,tg,E.atk*.9)+' · '+hit(E,t2,E.atk*.9)},
 laureate:(E,tg,P,{hit,B,mkEnemy})=>{E.turn=(E.turn||0)+1;
  if(E.hp<E.mhp*.5&&!E.summon){E.summon=1;B.en.push(mkEnemy('medal',B.en.length),mkEnemy('echo',B.en.length+1));return '"Applause, please." · Medal Sentinel และ Applause Echo ปรากฏ'}
  const best=P.slice().sort((a,b)=>b.atk-a.atk)[0];if(E.turn===1)E.spotA=best;const c=E.turn%4;
  if(c===1){E.spotA=best;return `🏅 Spotlight! "Only ${best.short} deserves to be seen." · ${best.short} อยู่ใต้สปอตไลต์ ตี Laureate แทบไม่เข้า`}
  if(c===2){const lo=P.slice().sort((a,b)=>a.hp-b.hp)[0];lo.st.tag='worth';lo.st.tagT=2;return `"${lo.short}? Not on the board." · ${lo.short} ถูกมองข้าม ข้ามเทิร์น 2 ครั้ง`}
  if(c===3)return `🌿 Laurel crash · ${P.map(x=>hit(E,x,E.atk*1.05)).join(' · ')}`;
  return `"First place." · `+hit(E,best,E.atk*2.2)}});
Object.assign(KD.ITEMS,{juice:{n:'น้ำผลไม้กล่อง',d:'ฟื้น HP 35 และ MP 10',use:'ally',f:(A,B)=>{const h=KD.heal(B,35);const g=Math.min(B.mmp-B.mp,10);B.mp+=g;return `${B.short} ฟื้น ${h} HP · MP +${g}`}}});
/* ---------- cases ---------- */
const HYPO={sj:'Med',who:'Juno ชาย 19 ปี · "Rank 4"',cc:'เพื่อนพบนอนซึม เหงื่อแตก พูดสับสน ที่โต๊ะอ่านหนังสือ',
 H:[['เป็นโรคประจำตัวอะไร?','เบาหวานชนิดที่ 1 ฉีดอินซูลินทุกวัน',1],['ฉีดยากับกินข้าวล่าสุดเมื่อไร?','ฉีดอินซูลินออกฤทธิ์เร็วก่อนมื้อเย็น แล้วไม่ได้กินเพราะอ่านหนังสือต่อ',1],['อาการเริ่มยังไง?','มือสั่น ใจสั่น หิวมาก แล้วค่อยๆ สับสน',1],['ดื่มเหล้าไหม?','ไม่ดื่ม',0],['นอนกี่ชั่วโมง?','4 ชั่วโมงต่อคืนมาทั้งเดือน',0],['แพ้ยาไหม?','ไม่แพ้',0]],
 pe:'GCS E3V4M6 · เหงื่อท่วม ตัวสั่น · PR 112 · BP 128/76 · ไม่มีแขนขาอ่อนแรง · ยังกลืนได้ไม่ปลอดภัยเพราะซึม',
 T:[['เจาะน้ำตาลปลายนิ้ว (capillary glucose)','42 mg/dL (2.3 mmol/L)',1],['CT brain','ปกติ · ไม่ควรทำก่อนเช็กน้ำตาล',0],['CBC','ปกติ',0],['ECG','Sinus tachycardia',0]],
 D:[['Hypoglycemia (level 3) จากอินซูลิน + งดมื้ออาหาร',1],['Acute stroke',0],['Vasovagal syncope',0],['Alcohol intoxication',0]],
 M:[['ให้ IV dextrose (หรือ glucagon ถ้าไม่มีเส้น) · เจาะน้ำตาลซ้ำใน 15 นาที · พอตื่นดีให้กินอาหารมีคาร์บ · ทบทวนขนาดอินซูลินและสอนเรื่องมื้ออาหาร',1],['ให้ดื่มน้ำหวานทันทีทั้งที่ยังซึมอยู่',0],['ให้อินซูลินเพิ่ม เพราะเป็นเบาหวาน',0],['ส่ง CT ก่อน แล้วค่อยตัดสินใจ',0]],
 k:'<b>Hypoglycemia</b> level 1 < 70 mg/dL · level 2 < 54 mg/dL · <b>level 3</b> = มีความผิดปกติทางสติหรือร่างกายจนต้องมีคนช่วย ไม่ว่าน้ำตาลเท่าไร · คนที่ตื่นดีกลืนได้: กฎ <b>15–15</b> (คาร์บออกฤทธิ์เร็ว 15 g แล้วเช็กซ้ำใน 15 นาที) · ถ้าซึมกลืนไม่ปลอดภัย: <b>IV dextrose หรือ glucagon</b> · เจาะน้ำตาลก่อนส่งภาพสมองเสมอ',
 src:'ADA Standards of Care in Diabetes 2025 · Section 6 (Glycemic Goals and Hypoglycemia)',cx:'Hypoglycemia'};
const ASTH={sj:'ER',who:'Rin หญิง 20 ปี · "Rank 9"',cc:'วิ่งขึ้นบันไดหอคอยท่ามกลางฝุ่นชอล์ก หอบมาก พูดได้ทีละคำ',
 H:[['เคยเป็นแบบนี้ไหม?','เป็นหอบหืดตั้งแต่เด็ก เคยนอน ICU หนึ่งครั้ง',1],['ใช้ยาพ่นอะไรอยู่?','ใช้แต่ยาพ่นบรรเทา ช่วงนี้ใช้วันละหลายครั้ง',1],['อะไรกระตุ้น?','ฝุ่นชอล์กบนบันได และวิ่งขึ้นมา 12 ชั้น',1],['มีไข้ไหม?','ไม่มี',0],['เจ็บหน้าอกข้างเดียวไหม?','ไม่มี',0],['ประจำเดือน?','ปกติ',0]],
 pe:'พูดได้ทีละคำ · นั่งโน้มตัวไปข้างหน้า ใช้กล้ามเนื้อช่วยหายใจ · RR 32 · PR 124 · SpO₂ 89% room air · wheeze ทั้งสองข้าง · ยังตื่นดี',
 T:[['PEF (peak flow)','40% ของค่าที่ดีที่สุดของผู้ป่วย',1],['Chest X-ray','Hyperinflation ไม่มี pneumothorax',0],['D-dimer','ปกติ',0],['Troponin','ปกติ',0]],
 D:[['Severe acute asthma exacerbation',1],['Panic attack',0],['Pulmonary embolism',0],['Pneumonia',0]],
 M:[['O₂ ให้ SpO₂ ราว 93–95% · SABA (salbutamol) ซ้ำถี่ + ipratropium · steroid ชนิดกินหรือฉีดภายในชั่วโมงแรก · พิจารณา IV MgSO₄ · ประเมินซ้ำบ่อย',1],['ให้ยานอนหลับเพราะดูกังวล',0],['ให้แต่ยาปฏิชีวนะ',0],['ให้ O₂ อย่างเดียวแล้วรอดูอาการ',0]],
 k:'<b>Severe asthma:</b> พูดได้ทีละคำ · RR > 30 · HR > 120 · SpO₂ < 90% · PEF ≤ 50% · <b>Mx:</b> O₂ titrate SpO₂ 93–95% · SABA ซ้ำทุก 20 นาทีในชั่วโมงแรก (หรือต่อเนื่อง) + ipratropium · systemic corticosteroid เร็ว · พิจารณา IV magnesium · <b>ห้ามให้ยากดประสาท</b> · สัญญาณอันตราย: ซึม silent chest',
 src:'GINA Global Strategy for Asthma Management and Prevention 2024 · AAFP 2024: Acute Asthma Exacerbations',cx:'Severe asthma'};
Object.assign(KD.CODEX,{hypo:{t:'Hypoglycemia',b:'Level 1: < 70 mg/dL · Level 2: < 54 mg/dL · Level 3: สติหรือร่างกายผิดปกติจนต้องมีคนช่วย ไม่ว่าน้ำตาลเท่าไร<br>ตื่นดีกลืนได้: <b>กฎ 15–15</b> คาร์บออกฤทธิ์เร็ว 15 g แล้วเช็กซ้ำใน 15 นาที ทำซ้ำจนน้ำตาลกลับมา แล้วกินอาหารต่อ<br>กลืนไม่ปลอดภัย: <b>IV dextrose</b> หรือ <b>glucagon</b><br>คนที่สับสนเฉียบพลัน เจาะน้ำตาลปลายนิ้วก่อนเสมอ',ref:'ADA Standards of Care in Diabetes 2025, Section 6'},
 asthma:{t:'Severe acute asthma',b:'Severe: พูดได้ทีละคำ · นั่งโน้มตัว · RR > 30 · HR > 120 · SpO₂ < 90% · PEF ≤ 50%<br>Life-threatening: ซึม สับสน silent chest<br><b>Mx:</b> O₂ titrate SpO₂ 93–95% · SABA ซ้ำทุก 20 นาทีในชั่วโมงแรก + ipratropium · systemic corticosteroid เร็ว · พิจารณา IV MgSO₄ · ไม่ให้ยากดประสาท',ref:'GINA 2024 report · AAFP 2024'}});
/* ---------- helpers ---------- */
function pickLamp(){const s=KD.st,inP=n=>s.party.some(m=>m.name===n);const pool=PEOPLE.filter(p=>!p.npc&&!p.kb&&!inP(p.name)&&p.name!==s.p);return (pool.slice().sort((a,b)=>(b.s[3]-a.s[3])||((a.ov||0)-(b.ov||0)))[0]||pool[0]).name}
function pickTop(){const s=KD.st,inP=n=>s.party.some(m=>m.name===n)||n===s.c3_lamp;const pool=PEOPLE.filter(p=>!p.npc&&!p.kb&&!inP(p.name)&&p.name!==s.p);return (pool.slice().sort((a,b)=>(b.s[0]-a.s[0])||((b.ov||0)-(a.ov||0)))[0]||pool[0]).name}
function fadeMe(){const s=KD.st;s.fade=Math.min(.55,(s.fade||0)+.1)}
async function ringShop(){const items=[['rice',8],['juice',12],['coffee',10],['ors',12],['saline',8],['epi',25]];for(;;){const s=KD.st;const v=await KD.choose('Bram the stallkeeper',`"Rank doesn\'t matter at my stall. Coins do." (${s.coins} เหรียญ)`,items.map(([k,c])=>[`${KD.ITEMS[k].n} · ${c}`,k]).concat([['ไม่ซื้อแล้ว',null]]),{k:'moth'});if(!v)return;const c=items.find(i=>i[0]===v)[1];if(s.coins<c){await KD.say('Bram',['"Short. Come back."'],{k:'moth'});continue}s.coins-=c;s.inv[v]=(s.inv[v]||0)+1;KD.beep(880,.06,.04)}}
/* ---------- events ---------- */
const _se=KD.storyEvents;
KD.storyEvents=()=>{const ev=_se();const f=()=>F();ev.ring={ev:[],exits:[]};ev.tower={ev:[],exits:[]};ev.summit={ev:[],exits:[]};const Re=ev.ring.ev,Te=ev.tower.ev,Su=ev.summit.ev;
 Re.push({id:'c3tally',kind:'fox',x:16,y:17,show:()=>!f().c3_done,talk:async()=>{const h=new Date().getHours();
  if(!f().c3_juno)await sayT(['Somebody collapsed by the study benches. East side.']);else if(!f().c3_lamp)await sayT(['The lamps here… someone\'s been lighting them. Look around the west houses.']);else if(!f().c3_veil)await sayT(['The gate guard won\'t let anyone under Rank 10 in.','That old ruin to the north-west. Your Witness lens. Try it.']);else await sayT(['Up the tower. I\'ll count the stairs.',h>=0&&h<5?'…It\'s late for you, isn\'t it. One floor, then sleep. Deal?':'All of them.'])}});
 Re.push({id:'gate',kind:'npc',x:13,y:1,fixed:1,dir:'d',look:{hair:'#1c1917',body:'#c9a227',dark:'#8a6d12'},talk:async()=>KD.say('Gate warden',['"The Tower admits the Top Ten. Your rank?"','"…Your badge is blank. A blank is not a rank."','"Away with you."'],{k:'villager'})});
 Re.push({id:'board3',x:13,y:8,draw:()=>{},talk:async()=>{await KD.say('The Laureate Board',['TEN NAMES IN GOLD. Under them, nothing. Everyone else is a number.','Above Rank 1 there is one more slot. Rank 0.','It is blank, and shaped exactly like the crest on your hand.']);await sayT(['…','Rank zero isn\'t a real rank. Let\'s go.'])}});
 Re.push({id:'juno',kind:'npc',x:21,y:7,look:GOLDY,show:()=>!f().c3_juno,talk:async()=>junoScene()});
 Re.push({id:'junoOk',kind:'npc',x:20,y:11,look:GOLDY,show:()=>f().c3_juno,talk:async()=>KD.say('Juno',f().c3_done?['I ate breakfast. All of it. Rin made me.','Nobody\'s told me my rank today. I keep waiting for it.']:['Rank 4 isn\'t allowed to rest. If I slip to 11, I\'m out of the tower.','…You don\'t have a rank and you look fine. How?'],{k:'villager'})});
 Re.push({id:'lampc',kind:'card',gold:0,x:4,y:16,show:()=>!f().c3_lamp,talk:async()=>lampScene()});
 Re.push({id:'veil',x:3,y:2,draw:()=>{},show:()=>!f().c3_veil,talk:async()=>veilScene()});
 Re.push({id:'bram',kind:'npc',x:8,y:9,fixed:1,dir:'r',look:{hair:'#555',body:'#7c3aed',dark:'#4c1d95'},talk:async()=>ringShop()});
 [[16,11,'"I\'m #1,204. My dad was #1,190. We don\'t talk about it."'],[11,12,'"The top ten live up there. They wave sometimes. Nobody waves back."'],[19,16,'"You don\'t have a number? Lucky. Or cursed."'],[6,8,'"Somebody keeps lighting our lamps. Nobody knows who. Nobody thought to ask."']].forEach(([x,y,l],i)=>Re.push({id:'rv'+i,kind:'npc',x,y,look:GRAY,talk:async()=>KD.say('Lower Ring',[f().c3_done?['"They took the board down. I keep looking at where it was."','"My kid asked what rank she was. I said: \'mine.\'"','"Someone waved from the tower. I waved back."','"We found out who lit the lamps. We said thank you. Took us long enough."'][i]:l],{k:'villager'})}));
 Re.push({id:'c3end',x:13,y:18,solid:false,show:()=>f().c3_board&&!f().c3_done,touch:async()=>endScene()});
 ev.ring.exits.push({x:3,y:0,to:'tower',tx:10,ty:28,dir:'u',after:async()=>{if(!f().c3_towerIn){f().c3_towerIn=1;await KD.say('',['A servants\' stair, hidden for a hundred years, lets out inside the Tower.','Marble. Gold trim. And very, very quiet. Everyone here is studying.']);await sayT(['One. Two. Three…','I\'m counting the stairs. Don\'t mind me.'])}}});
 /* tower */
 [[5,27,'Rank 10','"I\'m tenth. Tenth is the worst. One slip and I\'m nobody."'],[15,21,'Rank 8','"I haven\'t talked to my sister in a year. She\'s rank 3,000-something. It would look bad."'],[3,13,'Rank 6','"Do you know what Rank 1 is like? Nobody does. Nobody\'s ever talked to them."'],[12,7,'Rank 3','"I used to paint. Painting doesn\'t rank."']].forEach(([x,y,n,l],i)=>Te.push({id:'tv'+i,kind:'npc',x,y,look:GOLDY,talk:async()=>KD.say(n,[f().c3_done?['"I slept eight hours. I feel like a criminal."','"I wrote to my sister. She wrote back."','"Rank 1 says hello. Actually says it. Out loud."','"I found my old brushes."'][i]:l],{k:'villager'})}));
 Te.push({id:'rin',kind:'npc',x:9,y:17,look:{hair:'#2a1d14',body:'#c9a227',dark:'#8a6d12'},show:()=>!f().c3_rin,talk:async()=>rinScene(),bow:0});
 Te.push({id:'rinOk',kind:'npc',x:15,y:16,look:{hair:'#2a1d14',body:'#c9a227',dark:'#8a6d12'},show:()=>f().c3_rin,talk:async()=>KD.say('Rin',['I\'m okay. Sitting down. Inhaler in my pocket where I can reach it.','I ran because I was afraid of losing my rank. Over stairs. Wow.'],{k:'villager'})});
 Te.push({id:'rain',x:17,y:12,solid:false,show:()=>f().c3_rin&&!f().c3_rainDone,touch:async()=>rainScene()});
 Te.push({id:'v2',x:2,y:15,draw:()=>{},show:()=>!f().c3_v2,talk:async()=>{if(!KD.st.inv.lens){await KD.say('',['The wall looks thinner here.']);return}f().c3_v2=1;KD.setTile(KD.maps.tower,2,15,'M');KD.chime();await KD.say('',['Through the Witness lens, the wall is only paint. You step through.','A little alcove. A Witness left a satchel here: ข้าวกล่อง ×2, ORS ×1.']);KD.st.inv.rice=(KD.st.inv.rice||0)+2;KD.st.inv.ors=(KD.st.inv.ors||0)+1;KD.save()}});
 Te.push({id:'v3',x:16,y:3,draw:()=>{},show:()=>!f().c3_v3,talk:async()=>{if(!KD.st.inv.lens){await KD.say('',['The wall looks thinner here.']);return}f().c3_v3=1;KD.setTile(KD.maps.tower,16,3,'M');KD.chime();await KD.say('',['Another painted wall. Behind it, a tiny Witness study with a mural.','Ten faces in a row, all different heights. No numbers.','Under it: "the tallest tree in the forest cannot see the forest."','A drawer: น้ำผลไม้กล่อง ×2, Adrenaline ×1.']);KD.st.inv.juice=(KD.st.inv.juice||0)+2;KD.st.inv.epi=(KD.st.inv.epi||0)+1;KD.save()}});
 ev.tower.exits.push({x:10,y:29,to:'ring',tx:3,ty:1,dir:'d'});
 ev.tower.exits.push({x:10,y:0,to:'summit',tx:7,ty:11,dir:'u',cond:()=>f().c3_rainDone,no:()=>sayT(['Wait. Something\'s happening on the balcony. East side.']),after:async()=>{if(!f().c3_summitIn){f().c3_summitIn=1;await KD.say('',['The Laurel Hall. Gold on every surface.','At the far end, on a pedestal, a card frozen not in gray but in gold.'])}}});
 /* summit */
 Su.push({id:'laur',kind:'npc',x:7,y:5,fixed:1,dir:'d',look:{hair:'#3c6b2f',body:'#c9a227',dark:'#8a6d12'},show:()=>!f().c3_boss,talk:async()=>bossScene()});
 Su.push({id:'top',kind:'card',gold:1,x:7,y:2,show:()=>f().c3_boss&&!f().c3_top,talk:async()=>topScene()});
 Su.push({id:'board',x:2,y:2,draw:()=>{},show:()=>f().c3_top&&!f().c3_board,talk:async()=>boardScene()});
 ev.summit.exits.push({x:7,y:12,to:'tower',tx:10,ty:1,dir:'d',cond:()=>!f().c3_boss||f().c3_board,no:()=>sayT(['Not yet.',f().c3_top?'The board. On the left wall.':'The card on the pedestal.']),after:async()=>{if(f().c3_board&&!f().c3_done){KD.enter('ring',13,16,'d');await sayT(['Back down. All the way down.','Every stair. I counted them all. It\'s 1,204. Like that man\'s number.'])}}});
 return ev};
/* ---------- scenes ---------- */
async function junoScene(){const f=F();await KD.say('',['A student in a gold sash is slumped over a book on the bench, sweating, mumbling page numbers.']);await sayT(['That\'s a Rank 4 badge. Why is he down here?','He\'s shaking. Help him!']);
 const sc=await KD.caseRun(HYPO);f.c3_juno=1;f.c3_case1=sc;KD.st.codex.hypo=1;KD.addColour('ring',.1,[21,7,3]);
 await KD.say('Juno',sc>=3?['…sugar. You checked my sugar first. Smart.','I skipped dinner to study. Rank 4 doesn\'t get to eat if Rank 5 is still reading.','Thank you. Really.']:['…I feel better. What happened?','I skipped dinner. Again. Thank you.'],{k:'villager'});
 await KD.say('Juno',['You want to get into the tower? The gate warden won\'t budge.','But there\'s an old Witness stair. North-west ruin. Nobody can find the door.'],{k:'villager'});KD.save()}
async function lampScene(){const s=KD.st,f=F();if(!s.c3_lamp)s.c3_lamp=pickLamp();const p=P(s.c3_lamp);
 await KD.say('',['Between two houses, a card leans against a lamp post. The lamp is lit.','Every lamp on this street is lit. Someone has been doing this every night.']);await KD.say('Frozen card',[`${nm(p)}. Their badge says #3,511.`,'There\'s still a little oil on their fingers.'],{k:'card'});
 const sc=await KD.recall(p,{kind:'unseen'});f.c3_lamp=1;fadeMe();KD.addColour('ring',.15,[4,16,4]);await KD.fade(.6,250);await KD.fade(0,350);
 await KD.say(nm(p),['…the lamps. Did I miss a night?','Nobody asked me to. It\'s just that the old lady at the end of the row can\'t see well after dark.',sc>0?'You noticed the lamps. Most people only notice when they\'re out.':'Thanks for… whatever this is.'],face(p.name));KD.join(p.name,false);await sayT([`${nm(p)} joined the party.`,'They never once mentioned their number. I like that.']);KD.save()}
async function veilScene(){const f=F(),s=KD.st;if(!f.c3_juno){await KD.say('',['A crumbling ruin wall. It hums, faintly.']);return}
 if(!s.inv.lens){s.inv.lens=1;await KD.say('',['Your pocket feels heavy. The Witness lens from the lighthouse. You almost forgot it.'])}
 await KD.say('',['Through the Witness lens, the wall is only a painting of a wall.','Behind it: a narrow stair, going up and up.']);f.c3_veil=1;KD.setTile(KD.maps.ring,3,2,'o');KD.chime();
 await sayT(['A secret stair for people without a rank.','The Witnesses thought of everything.']);KD.save()}
async function rinScene(){const f=F();KD.F.held=null;await KD.say('',['A runner in a gold sash is doubled over on the landing, wheezing, chalk dust everywhere.','She tries to say something and only gets one word out: "…rank."']);
 const sc=await KD.caseRun(ASTH);f.c3_rin=1;f.c3_case2=sc;KD.st.codex.asthma=1;KD.addColour('tower',.12,[9,17,4]);
 await KD.say('Rin',sc>=3?['…I can breathe. Okay. Okay.','I ran up because the Laureate re-ranks at noon and I was late.','That\'s stupid, right? Almost dying for a number.']:['Thank you. I\'m… okay now. I think.','I just didn\'t want to lose my rank.'],{k:'villager'});
 await KD.say('Rin',['The balcony on this floor looks over the whole Lower Ring.','We\'re not supposed to look down. Go look.'],{k:'villager'});KD.save()}
async function rainScene(){const f=F();f.c3_rain=1;KD.F.held=null;await KD.say('',['On the balcony, it starts to rain. Real rain, cold and loud.','Down below, every lamp in the Lower Ring is lit.']);
 await sayT(['Rain. Great. I\'m paper, you know.','Seven, eight, nine…','I\'m counting raindrops. It helps.']);
 if(KD.rainBurst)KD.rainBurst(9);await KD.say('',['The rain runs down Tally\'s tail. The red ink blurs.','Under it, for a second, you see letters. More this time. Handwriting.','Neat. Careful. Very familiar.']);
 await sayT(['DON\'T LOOK!','…','Sorry. Sorry. I didn\'t mean to shout.','It\'s nothing. Just ink.']);await KD.say('',['Tally walks a few steps behind you for the rest of the climb.']);f.c3_rainDone=1;await W8(200);
 let ag={};try{ag=JSON.parse(localStorage.getItem('arg')||'{}')}catch(e){}if(Object.keys(ag).length>=7)await sayT(['…You\'ve been reading the red ink. All of it. Haven\'t you?','Don\'t tell me what it says. Please.']);
 await sayT(['…Hey. Out there. Not you, the one holding the phone.','You\'ve been climbing a long time. Stretch your thumbs.','Okay. Back in character.']);KD.save()}
async function bossScene(){const f=F();await KD.say('The Laureate',['A gilded statue with a laurel crown turns its head. Slowly. Like a judge.','"Visitors. Unranked."','"Do you know what I do? I find the best, and I let the world look only at them."','"It is very efficient. Nobody wastes time looking at the rest."'],{k:'assessor'});
 await KD.say('The Laureate',['"And you. Blank badge. I cannot rank you."','"…Strange. I feel I should stand up when you enter. I do not know why."'],{k:'assessor'});
 await KD.battle(['laureate'],{intro:'The Laureate ยกมงกุฎใบลอเรล: "Let us see who is best."'});f.c3_boss=1;
 await KD.say('The Laureate',['"…You fought as a group. All of you. Even the ones I didn\'t look at."','"That should not work."','"I only ever looked where I was told to look. At the top."','"Look behind me, then. If you\'re so clever."'],{k:'assessor'});
 await KD.say('',['The Laureate cracks down the middle and becomes ten gold medals, which roll away under the pillars.']);KD.addColour('summit',.3,[7,5,6]);KD.save()}
async function topScene(){const s=KD.st,f=F();if(!s.c3_top)s.c3_top=pickTop();const p=P(s.c3_top);
 await KD.say('Gold card',['A card frozen in gold. Not dull gray: brilliant, polished, untouchable.',`${nm(p)}. The plaque says: RANK 1. EXEMPLARY. NO FURTHER COMMENT REQUIRED.`],{k:'card'});
 await sayT(['Gold is still frozen.','Same as gray. Just shinier.']);
 const q=await KD.choose('Recall',`What did you always assume about ${nm(p)}?`,[['"They\'re fine. They\'re always fine."','fine'],['"They didn\'t need anyone."','need'],['"I never thought about it."','none']],{k:'card'});
 const sc=await KD.recall(p,{kind:'memory'});f.c3_top=1;fadeMe();KD.addColour('summit',.25,[7,2,5]);await KD.fade(.9,300);await KD.fade(0,500);
 await KD.say(nm(p),['…','Everyone looked at my number. Every single day.','Nobody looked at me. Not once.','I ate lunch alone for three years. People thought I wanted to. That I was "focused".',q==='fine'?'"Fine." Yeah. I was always "fine". That was the problem.':q==='need'?'I needed people. I just didn\'t know how to ask from up here.':'…Nobody thought about it. That\'s honest, at least.'],face(p.name));
 await KD.say(nm(p),[sc>0?'You came all the way up here. For me. Not for the rank.':'Thanks. I mean it. Even if it took a while.','…You know, you used to sit next to me. Second row.','Didn\'t you?'],face(p.name));
 await KD.say('',['You don\'t remember a second row. You don\'t remember a lot of things, now that you think about it.']);KD.join(p.name,false);await sayT([`${nm(p)} joined the party.`,'…Second row. That\'s what the chalk lady said too.','Funny.']);KD.save()}
async function boardScene(){const f=F();await KD.say('The Laurel Board',['The original board. Ten names in gold leaf, taller than a house.','The Lower Ring\'s copy is just a shadow of this one.']);
 await sayT(['If we leave it, they\'ll make a new Laureate by Tuesday.','If we break it… nobody will know who\'s best at anything.','Is that bad? I don\'t know. You decide.']);
 const v=await KD.choose('The Laurel Board','ทำอะไรกับกระดาน?',[['ทุบทิ้ง ไม่มีอันดับอีกต่อไป','smash'],['เขียนชื่อทุกคนใน Lower Ring ลงไปด้วย','all'],['ปล่อยไว้ แค่ลบอันดับที่ 0 ออก','keep']]);f.c3_boardC=v;
 if(v==='keep')KD.st.judg=(KD.st.judg||0)+1;else KD.st.judg=Math.max(0,(KD.st.judg||0)-1);
 await KD.say('',[v==='smash'?'The board comes down in a shower of gold leaf. For a moment it is quiet. Then Rank 3 laughs, a real laugh, and can\'t stop.':v==='all'?'It takes all night. Thousands of names, in every handwriting, crowding the gold ones until nobody can tell where the top was.':'You scrape the blank Rank 0 slot off the board. It comes away too easily, like it wanted to.']);
 await KD.say('',[v==='keep'?'The top ten stay at the top. Some of them look relieved. Some of them look trapped.':'Not everyone is happy. Juno panics: "How will I know if I\'m doing well?"','Rin answers him before you can: "Ask someone. Out loud."']);
 f.c3_board=1;await sayT(['Down we go. The Lower Ring should hear about this.','And I\'m… I\'m fine. Totally fine.']);KD.save()}
async function endScene(){const f=F();KD.F.held=null;
 await KD.say('',['The Lower Ring is out in the street. Someone has hung paper lanterns from the lamp posts.','Nobody is wearing a number.']);
 await KD.say('',['Tally sits by the last lamp, tail tucked under its body so you can\'t see the ink.','It doesn\'t count anything. That\'s how you know something is wrong.']);
 await KD.say('???',['"You were always the best of them."'],{k:'voice'});await KD.say('',['The voice sounded closer than ever. Close enough to be anyone\'s.','Even yours.']);
 await sayT(['…Did you hear something?','No? Me neither.','Let\'s go. The road south goes to the Even Fields.']);f.c3_done=1;KD.save();await KD.fade(1,900);await KD.playCut('c3out');endCard3()}
function endCard3(){const s=KD.st,cols=['ring','tower','summit'].map(k=>s.colour[k]||0),avg=Math.round(cols.reduce((a,b)=>a+b,0)/3*100),pat=(s.flags.c3_juno?1:0)+(s.flags.c3_rin?1:0),warm=(s.judg||0)<=2;
 KD.scene(`<div style="margin:auto;text-align:center;max-width:340px"><p style="color:#a8a29e;font-size:12px;letter-spacing:.2em">CHAPTER 3 COMPLETE</p><h2 style="margin:6px 0 4px">Tower of Laurels</h2>
  <p style="font-size:13.5px;color:#d6d3d1">colour restored ${avg}% · party ${s.party.length} · Lv ${s.party[0].lv}<br>patients helped ${pat}/2</p>
  <p style="font-size:13px;color:#a8a29e;font-style:italic">${warm?'Your hands look paler. Your reflection in the gold took a second too long to move.':'The crest is warm. Someone, somewhere, is still ranking.'}</p>
  <div style="margin:18px 0;padding:14px;border-radius:14px;border:1px solid #57534e;background:#1c1a18"><p style="margin:0;font-size:12px;color:#a8a29e">โปรดติดตาม · stay tuned</p><h3 style="margin:6px 0">บทที่ 4 · The Even Fields</h3><p style="margin:0;font-size:13.5px">"Is fairness the same as sameness?"</p><p style="margin:8px 0 0;font-size:12px;color:#a8a29e">เร็วๆ นี้ · เซฟของคุณจะไปต่อ</p></div>
  ${KD.lateOpen&&KD.lateOpen()?'<button class="kd-btn pri" id="kdEndN">▶ ไปต่อบทที่ 4</button>':''}<button class="kd-btn" id="kdEndQ">กลับไปที่ PCM Game</button></div>`);document.getElementById('kdEndQ').onclick=()=>KD.close();const n=document.getElementById('kdEndN');if(n)n.onclick=()=>KD.startCh4()}
/* ---------- start ---------- */
async function startCh3(){const s=KD.st;s.ch=3;s.colour.ring=.05;s.colour.tower=0;s.colour.summit=0;s.party.forEach(m=>{m.hp=null;m.mp=null});s.inv.juice=(s.inv.juice||0)+1;s.coins+=15;KD.save();
 let sc=null;if(!KD.cineTitles){sc=KD.scene(`<div style="margin:auto;text-align:center"><p style="color:#a8a29e;font-size:12px;letter-spacing:.3em">CHAPTER 3</p><h2>Tower of Laurels</h2></div>`);await W8(2000);KD.hideScene();}await KD.playCut('c3in');sc=KD.scene('');
 const c=s.flags.c2_riotC,body=c==='need'?['We share the crates by need now. It is slow. People shout.','Yesterday old Hal said out loud what he needed, for the first time in his life.','Nobody laughed.']:c==='work'?['We went back to the old way. Hardest worker eats first.','It is calm. Calm like before.','I can\'t tell anymore if that\'s good.']:['We draw lots for the crates now.','Nobody fights. Nobody is happy. The children like the drawing part.'];
 sc.innerHTML=`<div style="margin:auto;max-width:320px;padding:16px;border-radius:12px;background:#f4ecd8;color:#3a2f1e;font-family:Georgia,serif;line-height:1.6"><p style="margin:0 0 8px">${KD.tr('To the coloured one,')}</p>${body.map(l=>`<p style="margin:0 0 8px">${esc(KD.tr(l))}</p>`).join('')}<p style="margin:0">${KD.tr('— Mara, Port of Coins')}</p></div>`;await W8(6000);KD.hideScene();
 KD.buildMaps();KD.enter('ring',13,17,'u');KD.start();await KD.fade(1,10);await KD.fade(0,1000);KD.lock=true;
 await KD.say('',['Inland, the road ends at a white tower so tall it disappears into the clouds.','Around its base, the Lower Ring: thousands of houses, thousands of people.','Each of them wears a number. Most of the numbers have four digits.']);
 await sayT(['Tower of Laurels. Here they don\'t grade you, and they don\'t price you.','They rank you. Against everybody else.','Only the top ten get to live in the tower.']);KD.lock=false;KD.save()}
KD.startCh3=startCh3;
const _title=KD.title;
KD.title=()=>{const has=KD.load();if(!has||!has.flags.c2_done)return _title();const c3=has.ch===3;
 KD.scene(`<div style="margin:auto;text-align:center;max-width:320px"><p style="color:#a8a29e;font-size:12px;letter-spacing:.25em">PCM Game · RPG</p><h2 style="margin:8px 0 2px;font-size:24px">The Other Side of the Card</h2><p style="color:#d6d3d1;margin:0 0 18px">${c3?'Chapter 3 · Tower of Laurels':'Chapter 1 ✓ · Chapter 2 ✓ · Chapter 3'}</p>
  ${has.flags.c3_done?'<p style="font-size:13px;color:#a8a29e">จบบทที่ 3 แล้ว · บทที่ 4 เร็วๆ นี้</p>':`<button class="kd-btn pri" id="kdC3">▶ ${c3?'เล่นต่อ บทที่ 3':'เริ่มบทที่ 3'}</button>`}
  <button class="kd-btn" id="kdNew" style="text-align:center">เริ่มบทที่ 1 ใหม่ (ลบเซฟ)</button><button class="kd-btn" id="kdQ" style="text-align:center">กลับไปที่ PCM Game</button></div>`);
 const b=document.getElementById('kdC3');if(b)b.onclick=()=>{KD.st=has;if(c3)KD.resume();else startCh3()};
 const nb=document.getElementById('kdNew');nb.onclick=()=>{if(!nb.dataset.c){nb.dataset.c=1;nb.textContent='แตะอีกครั้งเพื่อลบเซฟ';return}try{localStorage.removeItem('kd1')}catch(e){}_title()};document.getElementById('kdQ').onclick=()=>KD.close()};
})();
/* ---------- Kardia mini-games: ch1 Petal Catch · ch3 Lamp Round ---------- */
(function(){
const KD=window.KD,W8=KD.W8;const L=(en,th)=>KD.L?KD.L(en,th):th;
const F=()=>KD.st.flags,TALLY={k:'fox'};
function panel(){const pn=document.createElement('div');pn.className='kd-panel';document.getElementById('kd').appendChild(pn);KD.lock=true;return pn}
function done(pn){pn.remove();KD.lock=false}
/* ---------- Petal Catch (chapter 1, meadow) ---------- */
function petal(){return new Promise(res=>{const pn=panel();const T=25;let sc=0,miss=0,t0=0,raf=0,items=[],last=0,spawnT=0,over=false;
 pn.innerHTML=`<h3>🌸 ${L('Petal Catch','เก็บกลีบสี')}</h3><p style="font-size:12.5px;color:#a8a29e;margin:0 0 6px">${L('Tap the coloured petals before they hit the gray. Don\'t tap the wisps.','แตะกลีบดอกไม้ที่มีสีก่อนตกถึงพื้น อย่าแตะวิสป์สีเทา')}</p>
 <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px"><b id="pcS">0</b><span id="pcT">${T}</span></div>
 <div id="pcA" style="position:relative;height:300px;border-radius:12px;background:linear-gradient(#6d6a64,#4a4844);overflow:hidden;touch-action:manipulation"></div>`;
 const A=pn.querySelector('#pcA'),S=pn.querySelector('#pcS'),TT=pn.querySelector('#pcT');const W=A.clientWidth||300;
 const COL=['#e98aa0','#f1d36b','#7fb0ea','#97C459','#f0997b','#c3a6f0'];
 function spawn(){const wisp=Math.random()<.24,e=document.createElement('button');e.type='button';const sz=wisp?34:30;e.style.cssText=`position:absolute;left:${Math.random()*(W-sz)}px;top:-40px;width:${sz}px;height:${sz}px;border:none;border-radius:50%;padding:0;font-size:20px;background:${wisp?'rgba(200,198,192,.85)':COL[Math.floor(Math.random()*COL.length)]};box-shadow:0 0 0 3px rgba(255,255,255,.15)`;e.textContent=wisp?'👻':'';
  const it={e,y:-40,v:(60+Math.random()*60)*(1+sc/60),wisp,dead:false};e.onpointerdown=ev=>{ev.preventDefault();if(it.dead||over)return;it.dead=true;if(wisp){sc=Math.max(0,sc-3);KD.beep(160,.12,.05);A.style.transform='translateX(4px)';setTimeout(()=>A.style.transform='',80)}else{sc++;KD.beep(660+sc*8,.05,.04,'sine')}S.textContent=sc;e.remove()};A.appendChild(e);items.push(it)}
 function loop(now){if(over)return;if(!t0)t0=last=now;const dt=Math.min(.05,(now-last)/1000);last=now;const left=Math.max(0,T-(now-t0)/1000);TT.textContent=Math.ceil(left);
  spawnT-=dt;if(spawnT<=0){spawn();spawnT=Math.max(.28,.75-sc*.01)}
  items.forEach(it=>{if(it.dead)return;it.y+=it.v*dt;it.e.style.top=it.y+'px';if(it.y>300){it.dead=true;it.e.remove();if(!it.wisp)miss++}});items=items.filter(i=>!i.dead);
  if(left<=0){over=true;finish();return}raf=requestAnimationFrame(loop)}
 function finish(){const coins=Math.min(18,Math.floor(sc/2));KD.st.coins+=coins;let prize='';if(sc>=25){KD.st.inv.rice=(KD.st.inv.rice||0)+1;prize=L(' · +1 boxed rice',' · +ข้าวกล่อง 1')}KD.addColour('meadow',Math.min(.05,sc*.002));
  pn.innerHTML=`<h3>🌸 ${L('Done','จบรอบ')}</h3><p>${L('Petals caught','กลีบที่เก็บได้')}: <b>${sc}</b> · ${L('missed','หลุดมือ')} ${miss}</p><p>+${coins} ${L('coins','เหรียญ')}${prize}</p><p style="font-size:12.5px;color:#a8a29e">${sc>=25?L('Tally: "That\'s a whole field\'s worth of colour!"','แทลลี่: "สีเต็มทุ่งเลย!"'):L('Tally: "The meadow looks a bit brighter."','แทลลี่: "ทุ่งดูสว่างขึ้นนิดนึงนะ"')}</p><button class="kd-btn pri" id="pcE">${L('Back','กลับ')}</button>`;pn.querySelector('#pcE').onclick=()=>{done(pn);res(sc)}}
 raf=requestAnimationFrame(loop)})}
/* ---------- Lamp Round (chapter 3, Lower Ring) ---------- */
function lamps(){return new Promise(res=>{const pn=panel();let round=0,seq=[],inp=0,busy=true,coins=0;
 pn.innerHTML=`<h3>🏮 ${L('Lamp Round','รอบจุดตะเกียง')}</h3><p style="font-size:12.5px;color:#a8a29e;margin:0 0 6px">${L('Watch which lamps light, then light them in the same order. Nobody asked you to. Do it anyway.','ดูว่าตะเกียงดวงไหนติดก่อนหลัง แล้วจุดตามลำดับเดิม ไม่มีใครขอให้ทำ แต่ทำเถอะ')}</p><p id="lrM" style="font-size:13.5px;min-height:20px;margin:0 0 6px"></p>
 <div id="lrG" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:300px;margin:0 auto">${[...Array(9)].map((_,i)=>`<button type="button" data-l="${i}" style="aspect-ratio:1;border-radius:14px;border:2px solid #3a3633;background:#1c1a18;font-size:28px;opacity:.55">🏮</button>`).join('')}</div>`;
 const M=pn.querySelector('#lrM'),B=[...pn.querySelectorAll('[data-l]')];
 const glow=(i,on)=>{B[i].style.opacity=on?1:.55;B[i].style.background=on?'#7a4a12':'#1c1a18';B[i].style.boxShadow=on?'0 0 18px #f0b44a':'none'};
 async function show(){busy=true;M.textContent=L(`Round ${round+1} · watch`,`รอบ ${round+1} · ดูให้ดี`);await W8(600);for(const i of seq){glow(i,1);KD.beep(330+i*55,.25,.04,'sine');await W8(Math.max(300,560-round*40));glow(i,0);await W8(160)}M.textContent=L('Your turn','ตาคุณ');inp=0;busy=false}
 function next(){seq.push(Math.floor(Math.random()*9));if(seq.length<3){seq.push(Math.floor(Math.random()*9),Math.floor(Math.random()*9))}show()}
 B.forEach(b=>b.onclick=async()=>{if(busy)return;const i=+b.dataset.l;glow(i,1);KD.beep(330+i*55,.18,.04,'sine');setTimeout(()=>glow(i,0),220);
  if(i!==seq[inp]){busy=true;KD.beep(140,.3,.05);M.textContent=L('A lamp went out. That\'s okay.','ตะเกียงดับไปดวงหนึ่ง ไม่เป็นไร');await W8(900);return end()}
  inp++;if(inp>=seq.length){round++;coins+=3+round;busy=true;M.textContent='✓';KD.chime();await W8(700);if(round>=6)return end();next()}});
 function end(){KD.st.coins+=coins;let prize='';if(round>=5){KD.st.inv.juice=(KD.st.inv.juice||0)+1;prize=L(' · +1 juice box',' · +น้ำผลไม้กล่อง 1')}KD.addColour('ring',Math.min(.06,round*.01));
  pn.innerHTML=`<h3>🏮 ${L('Night\'s done','จบคืนนี้')}</h3><p>${L('Rounds','รอบ')}: <b>${round}</b>/6</p><p>+${coins} ${L('coins','เหรียญ')}${prize}</p><p style="font-size:12.5px;color:#a8a29e">${round>=6?L('"Every lamp on the street. Old Nim will see her door tonight."','"ครบทุกดวงในซอย คืนนี้ยายนิ่มจะมองเห็นประตูบ้าน"'):L('"Some lamps are lit. That\'s already more than yesterday."','"ตะเกียงติดไปบางดวงแล้ว ก็มากกว่าเมื่อวานแล้ว"')}</p><button class="kd-btn pri" id="lrE">${L('Back','กลับ')}</button>`;pn.querySelector('#lrE').onclick=()=>{done(pn);res(round)}}
 next()})}
KD.mini={petal,lamps};
/* ---------- hook into maps ---------- */
const _se=KD.storyEvents;
KD.storyEvents=()=>{const ev=_se();const f=()=>F();
 ev.meadow.ev.push({id:'bee',kind:'npc',x:14,y:13,look:{hair:'#3a2a1c',body:'#e98aa0',dark:'#b85f78'},show:()=>f().freed1,talk:async()=>{const dd=new Date().toDateString();if(f().pcD!==dd){f().pcD=dd;f().pcN=0}const n=f().pcN||0;
  const v=await KD.choose('Bee',L(`"Petals still fall here, even in the gray. Help me catch the coloured ones?" (today ${n}/3)`,`"กลีบดอกไม้ยังร่วงอยู่นะ ถึงจะเป็นสีเทา ช่วยเก็บกลีบที่มีสีหน่อยได้ไหม?" (วันนี้ ${n}/3)`),[[L('Play','เล่น'),1],[L('Not now','ไว้ก่อน'),0]],{k:'pip'});if(!v)return;
  if(n>=3){await KD.say('Bee',[L('"That\'s enough for today. The petals need time to grow back."','"วันนี้พอแล้ว กลีบต้องใช้เวลางอกใหม่"')],{k:'pip'});return}f().pcN=n+1;await petal();KD.save()}});
 if(ev.ring)ev.ring.ev.push({id:'nim',kind:'npc',x:5,y:10,look:{hair:'#e7e5e4',body:'#7d5a8c',dark:'#4d3757'},show:()=>f().c3_lamp,talk:async()=>{const dd=new Date().toDateString();if(f().lrD!==dd){f().lrD=dd;f().lrN=0}const n=f().lrN||0;
  const v=await KD.choose(L('Old Nim','ยายนิ่ม'),L(`"Your friend lights the lamps every night. Would you help tonight?" (tonight ${n}/3)`,`"เพื่อนหลานจุดตะเกียงทุกคืน คืนนี้ช่วยหน่อยได้ไหม?" (คืนนี้ ${n}/3)`),[[L('Light the lamps','จุดตะเกียง'),1],[L('Not now','ไว้ก่อน'),0]],{k:'wick'});if(!v)return;
  if(n>=3){await KD.say(L('Old Nim','ยายนิ่ม'),[L('"The street is bright enough. Thank you, dear."','"ถนนสว่างพอแล้ว ขอบใจนะหลาน"')],{k:'wick'});return}f().lrN=n+1;await lamps();KD.save()}});
 return ev};
})();
/* ---------- Kardia QoL: language, boss rules, quest log, recall variants ---------- */
(function(){
const KD=window.KD,esc=KD.esc,nm=KD.nm,W8=KD.W8;
/* ---------- language ---------- */
KD.lang=()=>{try{return localStorage.getItem('kdLang')||'th'}catch(e){return 'th'}};
const L=(en,th)=>KD.lang()==='en'?en:th;KD.L=L;
let PAT=null;
function pats(){if(PAT)return PAT;PAT=[];const T=KD.TH||{};for(const k in T){if(k.indexOf('{0}')<0)continue;const parts=k.split(/\{(\d)\}/);let re='^',order=[];for(let i=0;i<parts.length;i++){if(i%2){re+='([\\s\\S]+?)';order.push(+parts[i])}else re+=parts[i].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}PAT.push([new RegExp(re+'$'),order,T[k]])}return PAT}
KD.tr=str=>{if(typeof str!=='string'||KD.lang()==='en')return str;const T=KD.TH||{};if(T[str]!=null)return T[str];for(const [re,order,th] of pats()){const m=str.match(re);if(m){let out=th;order.forEach((n,i)=>{out=out.split('{'+n+'}').join(KD.tr(m[i+1]))});return out}}return str};
const _say=KD.say,_choose=KD.choose;
KD.say=(who,lines,face)=>_say(KD.tr(who),(lines||[]).map(KD.tr),face);
KD.choose=(who,prompt,opts,face)=>_choose(KD.tr(who),KD.tr(prompt),(opts||[]).map(o=>[KD.tr(o[0])].concat(o.slice(1))),face);
/* ---------- boss rules ---------- */
const low=(B)=>{const P=(B&&B.pa||[]).filter(x=>x.hp>0);return P.slice().sort((a,b)=>a.atk-b.atk)[0]};
KD.RULE={
 redpen:(A)=>A.lastGuard?1.7:.5,
 assessor:(A,D,B)=>A===low(B)?1.8:.5,
 appraiser:(A)=>A.st.tag==='over'?1.8:A.st.tag==='worth'?.2:.65,
 laureate:(A,D,B)=>A===D.spotA?.25:A===low(B)?1.8:.9};
const RH={
 redpen:['✒️ The Red Pen marks down rushed attacks. Guard for one turn, and that ally\'s next attack hits much harder.','✒️ The Red Pen ขีดฆ่าการโจมตีที่รีบร้อน · ตั้งการ์ด 1 เทิร์นก่อน แล้วคนนั้นจะตีแรงขึ้นมากในเทิร์นถัดไป'],
 assessor:['📋 The Assessor shrugs off the "good" grades. Only the ally it rates lowest (lowest ATK) can really hurt it.','📋 The Assessor ไม่สะเทือนกับคนเกรดดี · มีแค่คนที่มันให้ค่าต่ำสุด (ATK ต่ำสุดในทีม) ที่ทำร้ายมันได้เต็มที่'],
 appraiser:['🏷️ Allies tagged "Overpriced" hit him ×1.8. Untagged allies only ×0.65. His tags are a risk, and a chance.','🏷️ คนที่ถูกตีป้าย "แพงเกิน" ตีเขาแรง ×1.8 · คนไม่มีป้ายแค่ ×0.65 · ป้ายของเขาคือทั้งความเสี่ยงและโอกาส'],
 laureate:['🏅 Whoever stands in the Spotlight barely scratches the Laureate. The ally with the lowest ATK, the one it never looks at, hits ×1.8.','🏅 คนที่อยู่ใต้สปอตไลต์แทบตี Laureate ไม่เข้า · คนที่ ATK ต่ำสุด ที่มันไม่เคยมอง ตีแรง ×1.8']};
KD.RULEHINT=new Proxy({},{get:(t,k)=>RH[k]?L(RH[k][0],RH[k][1]):undefined,has:(t,k)=>k in RH});
/* ---------- quest log ---------- */
function Q(){const s=KD.st,f=s.flags,ch=s.ch||1;if(ch>=4&&KD.questMore){return KD.questMore(s)}const sh=['sh0','sh1','sh2'].filter(k=>f[k]).length;
 if(ch===3){if(!f.c3_juno)return ['ring',21,7,'Someone collapsed by the study benches, east side of the Lower Ring.','มีคนล้มอยู่แถวม้านั่งอ่านหนังสือ ฝั่งตะวันออกของ Lower Ring'];
  if(!f.c3_lamp)return ['ring',4,16,'Who has been lighting the lamps? Look between the south-west houses.','ใครจุดตะเกียงทุกคืน? ลองดูระหว่างบ้านฝั่งตะวันตกเฉียงใต้'];
  if(!f.c3_veil)return ['ring',3,3,'The gate won\'t let you in. Try the Witness lens on the north-west ruin wall.','ประตูไม่ให้เข้า · ลองใช้เลนส์ Witness ที่กำแพงซากปรักทางตะวันตกเฉียงเหนือ'];
  if(!f.c3_rin)return ['tower',9,17,'Climb the tower. Someone is struggling to breathe on the second floor.','ขึ้นหอคอย · มีคนหายใจไม่ออกอยู่ชั้น 2'];
  if(!f.c3_rainDone)return ['tower',17,12,'Rin said to look from the balcony, east side of the second floor.','Rin บอกให้ไปดูที่ระเบียง ฝั่งตะวันออกของชั้น 2'];
  if(!f.c3_boss)return ['summit',7,5,'Go to the top of the tower: the Laurel Hall.','ขึ้นไปยอดหอคอย: Laurel Hall'];
  if(!f.c3_top)return ['summit',7,2,'The gold card on the pedestal.','การ์ดทองบนแท่น'];
  if(!f.c3_board)return ['summit',2,2,'Decide what to do with the Laurel Board (left wall).','ตัดสินใจว่าจะทำอะไรกับ Laurel Board (ผนังซ้าย)'];
  if(!f.c3_done)return ['ring',13,18,'Go back down and walk to the south edge of the Lower Ring.','ลงไปข้างล่าง แล้วเดินไปขอบใต้ของ Lower Ring'];return null}
 if(ch===2){if(!f.c2_mara)return ['port',22,6,'Someone on the east dock looks about to collapse.','มีคนบนท่าเรือฝั่งตะวันออกดูจะล้ม'];
  if(!f.c2_worker)return [f.c2_wareIn?'ware':'port',f.c2_wareIn?20:5,f.c2_wareIn?13:16,'Warehouse 7, south-west. Someone was shelved inside like stock.','โกดัง 7 ฝั่งตะวันตกเฉียงใต้ · มีคนถูกเก็บไว้ข้างในเหมือนสินค้า'];
  if(!f.c2_crane)return ['port',10,5,'Something happened at the cranes on the dock.','มีเรื่องเกิดขึ้นที่เครนบนท่าเรือ'];
  if(!f.c2_lamp)return [s.map==='light'?'light':'port',s.map==='light'?6:29,s.map==='light'?16:20,'The lighthouse, east past the sand. Talk to the Old Lamplighter.','ประภาคาร ทางตะวันออกเลยหาดทราย · คุยกับคนจุดตะเกียงชรา'];
  if(!f.c2_angry)return ['light',6,2,'Someone is frozen at the top of the lighthouse.','มีคนถูกแช่แข็งอยู่บนยอดประภาคาร'];
  if(!f.c2_dusk)return ['port',28,20,'Head back to the port.','กลับไปที่ท่าเรือ'];
  if(!f.c2_boss)return ['port',14,9,'The Appraiser is in the square.','The Appraiser อยู่กลางจัตุรัส'];
  if(!f.c2_done)return ['port',14,2,'The ferry, top of the pier, when you\'re ready.','ท่าเรือข้ามฟาก ปลายสะพาน เมื่อพร้อมแล้ว'];return null}
 if(!f.tut)return ['meadow',10,11,'Walk east along the path.','เดินไปทางตะวันออกตามทาง'];
 if(!f.freed1)return ['meadow',9,14,'A frozen card, just south of the path.','การ์ดที่ถูกแช่แข็ง ทางใต้ของทางเดิน'];
 if(!f.villageIn)return ['meadow',29,11,'The village is east.','หมู่บ้านอยู่ทางตะวันออก'];
 if(!f.quest)return ['village',6,8,'Talk to the old woman with the lamp, north-west.','คุยกับยายที่ถือตะเกียง ทางตะวันตกเฉียงเหนือ'];
 if(!f.pipQ)return ['village',14,2,'Someone small is blocking the north road.','มีเด็กตัวเล็กยืนขวางถนนทางเหนือ'];
 if(sh<3||!f.freed2){const H=[[3,4],[19,3],[30,9]];const i=['sh0','sh1','sh2'].findIndex(k=>!f[k]);const t=i>=0?H[i]:[29,5];return ['hollow',t[0],t[1],`Wisp Hollow: Ember Shards ${sh}/3${f.freed2?'':' · and a card that rings like a bell'}.`,`Wisp Hollow: Ember Shard ${sh}/3${f.freed2?'':' · และการ์ดที่มีเสียงกระดิ่ง'}`]}
 if(!f.schoolQ)return ['village',6,8,'Take the shards back to Wick.','เอา Shard กลับไปให้ยายวิก'];
 if(!f.wickGot){if(!f.key1)return ['school',5,2,'Old Schoolhouse (east end of the road): the chalk-white teacher.','โรงเรียนเก่า (สุดถนนฝั่งตะวันออก): ครูผีชอล์กขาว'];if(!f.key2)return ['school',9,10,'Something in the very last seat of the classroom.','มีอะไรอยู่ที่นั่งแถวหลังสุดของห้องเรียน'];if(!f.key3)return ['school',20,14,'The Hall Monitor in the corridor.','ครูเวรที่โถงทางเดิน'];if(!f.unlocked)return ['school',17,11,'Open the storeroom door with the three chalk keys.','เปิดประตูห้องเก็บของด้วยกุญแจชอล์ก 3 อัน'];if(!f.penDone)return ['school',17,5,'Something red is in the storeroom.','มีอะไรสีแดงอยู่ในห้องเก็บของ'];return ['school',17,3,'Pick up the lamp wick.','เก็บไส้ตะเกียง']}
 if(!f.night)return ['village',6,8,'Bring the wick to Wick.','เอาไส้ตะเกียงไปให้ยายวิก'];
 if(!f.bossDone)return ['village',14,9,'Face the Assessor in the square.','เผชิญหน้า The Assessor กลางจัตุรัส'];
 if(!f.done)return ['village',1,12,'Walk out the west edge of the village.','เดินออกทางขอบตะวันตกของหมู่บ้าน'];return null}
function side(){const s=KD.st,f=s.flags,o=[];if((s.ch||1)===1&&f.breadQ===1)o.push(L(`Baker: wheat ${[0,1,2].filter(k=>f['wh'+k]).length}/3 (meadow)`,`ลุงคนทำขนมปัง: ข้าวสาลี ${[0,1,2].filter(k=>f['wh'+k]).length}/3 (ทุ่งหญ้า)`));if(s.ch===2&&f.c2_dawn&&!f.c2_porter)o.push(L('An old porter wants to talk (market).','คนแบกของชราอยากคุยด้วย (ตลาด)'));return o}
function mini(id,tx,ty){const m=KD.maps[id];if(!m)return '';const c=document.createElement('canvas'),z=Math.max(3,Math.min(9,Math.floor(300/m.w)));c.width=m.w*z;c.height=m.h*z;const g=c.getContext('2d');
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const ch=m.g[y][x],T=KD.TL[ch]||{};g.fillStyle=T.s?(ch==='~'||ch==='W'?'#3b6b96':'#3a3632'):T.enc?'#6b7a52':'#9a9284';g.fillRect(x*z,y*z,z,z)}
 m.exits.forEach(e=>{g.fillStyle='#e0b84a';g.fillRect(e.x*z,e.y*z,z,z)});
 if(KD.F.map&&KD.F.map.id===id){g.fillStyle='#4fc3f7';g.beginPath();g.arc(KD.F.x*z+z/2,KD.F.y*z+z/2,z*.8,0,7);g.fill()}
 if(tx!=null){g.strokeStyle='#ef4444';g.lineWidth=2;g.beginPath();g.arc(tx*z+z/2,ty*z+z/2,z*1.4,0,7);g.stroke();g.fillStyle='#ef4444';g.fillRect(tx*z+z/2-1,ty*z+z/2-1,3,3)}
 return c.toDataURL()}
KD.questPanel=(pn,back)=>{const q=Q(),s=KD.st;const cur=KD.F.map;let h=`<h3>🧭 ${L('What now?','ตอนนี้ต้องทำอะไร')}</h3>`;
 if(!q)h+=`<p>${L('Chapter complete.','จบบทนี้แล้ว')}</p>`;else{const [id,x,y,en,th]=q,m=KD.maps[id];h+=`<div class="kd-row" style="display:block;font-size:14px"><b>📍 ${esc(L(en,th))}</b><div style="font-size:12px;color:#a8a29e;margin-top:3px">${L('Where','ที่')}: ${esc(m?m.name:id)}${cur&&cur.id!==id?L(' · you are in ',' · ตอนนี้คุณอยู่ที่ ')+esc(cur.name):''}</div></div><img src="${mini(id,x,y)}" alt="" style="display:block;width:100%;max-width:320px;margin:6px auto;image-rendering:pixelated;border-radius:8px;border:1px solid #57534e"><p style="font-size:11.5px;color:#a8a29e;margin:0 0 6px">🔵 ${L('you','คุณ')} · 🔴 ${L('goal','เป้าหมาย')} · 🟨 ${L('exits','ทางออก')}</p>`}
 const sd=side();if(sd.length)h+=`<p style="font-size:13px;margin:8px 0 4px"><b>${L('Side','งานเสริม')}</b></p>`+sd.map(t=>`<div style="font-size:12.5px;color:#d6d3d1">• ${esc(t)}</div>`).join('');
 h+=`<button class="kd-btn" data-q="b" style="margin-top:10px">← ${L('Back','กลับ')}</button>`;pn.innerHTML=h;pn.querySelector('[data-q="b"]').onclick=back};
/* ---------- recall variants ---------- */
const QUIET=[['Stayed late to clean up after everyone left','อยู่เก็บกวาดจนดึกหลังทุกคนกลับ'],['Shared their notes with someone who missed class','แบ่งชีทให้คนที่ขาดเรียน'],['Walked a sick friend all the way to the infirmary','พาเพื่อนที่ไม่สบายเดินไปห้องพยาบาลจนถึง'],['Quietly fixed the mistake before anyone saw','แอบแก้ข้อผิดพลาดให้ก่อนใครจะเห็น'],['Saved the last seat for someone who always came late','จองที่นั่งสุดท้ายไว้ให้คนที่มาสายเสมอ'],['Took the night shift nobody wanted','รับเวรดึกที่ไม่มีใครอยากอยู่']];
const LOUD=[['Topped the ranking','ได้ที่หนึ่งของรุ่น'],['Won the race on sports day','ชนะวิ่งวันกีฬาสี'],['Gave a perfect speech in front of everyone','พูดหน้าชั้นได้สมบูรณ์แบบ'],['Got the highest score in the exam','ได้คะแนนสอบสูงสุด']];
const MEM=[[['It was raining at the bus stop.','ฝนตกที่ป้ายรถเมล์'],['{n} held their umbrella over someone else.','{n} กางร่มให้คนอื่น ตัวเองเปียก'],['You walked past, already thinking about the exam.','คุณเดินผ่านไป ในหัวคิดแต่เรื่องสอบ']],
 [['Lab practical. Everyone was panicking.','สอบแล็บ ทุกคนลนกันหมด'],['{n} quietly fixed your slide before the teacher came.','{n} แอบแก้สไลด์ให้คุณก่อนอาจารย์เดินมา'],['You got the marks. You never said thanks.','คุณได้คะแนน แต่ไม่เคยพูดขอบคุณ']],
 [['A long night shift.','เวรดึกยาวเหยียด'],['{n} brought two coffees and gave one away.','{n} ซื้อกาแฟมาสองแก้ว แล้วยกให้คนอื่นหนึ่งแก้ว'],['You were too tired to notice who it went to.','คุณเหนื่อยเกินกว่าจะสังเกตว่าแก้วนั้นไปถึงใคร']],
 [['Sports day. The sun was brutal.','วันกีฬาสี แดดเปรี้ยง'],['{n} carried water to the back of the line.','{n} ถือน้ำไปแจกคนท้ายแถว'],['Only the winners got photographed.','มีแต่คนชนะที่ได้ถ่ายรูป']]];
const sh=a=>KD.shuffle(a);
async function recallUnseen(p){const n=nm(p),i=Math.floor(Math.random()*QUIET.length),real=QUIET[i],d=sh(LOUD).slice(0,2);let sc=0;
 const a=await KD.choose('Recall',L(`Which of these did ${n} do, when nobody was looking?`,`ข้อไหนที่ ${n} ทำ ตอนที่ไม่มีใครมอง?`),sh([[L(real[0],real[1]),2],[L(d[0][0],d[0][1]),-1],[L(d[1][0],d[1][1]),-1]]),{k:'card'});sc+=a;
 if(a<0)await KD.say('',[L('That\'s what their card would say. Look again.','นั่นคือสิ่งที่การ์ดของเขาจะบอก · ลองมองใหม่'),L(`It was this: ${real[0].toLowerCase()}.`,`จริงๆ คือ: ${real[1]}`)]);
 sc+=await KD.choose('Recall',L('Why didn\'t anyone notice?','ทำไมไม่มีใครสังเกต?'),sh([[L('Because nobody was looking.','เพราะไม่มีใครมองเลย'),2],[L('Because it wasn\'t on their card.','เพราะมันไม่อยู่ในการ์ด'),1],[L('Because it didn\'t really matter.','เพราะมันไม่ได้สำคัญอะไร'),-1]]),{k:'card'});
 sc+=await KD.choose('Recall',L(`What do you tell ${n}?`,`คุณจะบอก ${n} ว่าอะไร?`),[[L('"I saw it. I should have said so."','"เราเห็นนะ น่าจะพูดออกไปตั้งนานแล้ว"'),2],[L('"Thank you. For all of it."','"ขอบคุณนะ สำหรับทุกอย่าง"'),2],[L('…(say nothing)','…(ไม่พูดอะไร)'),-1]],{k:'card'});return sc}
async function recallMemory(p){const n=nm(p),M=MEM[Math.floor(Math.random()*MEM.length)].map(x=>[x[0].replace('{n}',n),x[1].replace('{n}',n)]);let left=[0,1,2],sc=0;
 await KD.say('Recall',[L(`A memory with ${n} in it. The pieces are out of order.`,`ความทรงจำที่มี ${n} อยู่ด้วย · แต่ชิ้นส่วนสลับกันหมด`),L('Put it back together.','เรียงมันกลับให้ถูก')],{k:'card'});
 for(let step=0;step<3;step++){const v=await KD.choose('Recall',L(['What happened first?','Then?','And at the end?'][step],['เกิดอะไรขึ้นก่อน?','แล้วต่อมา?','สุดท้าย?'][step]),sh(left.map(i=>[L(M[i][0],M[i][1]),i])),{k:'card'});if(v===step)sc+=2;else sc-=1;left=left.filter(i=>i!==v)}
 await KD.say('',[L(M[0][0]+' '+M[1][0]+' '+M[2][0],M[0][1]+' · '+M[1][1]+' · '+M[2][1]),sc>=4?L('You remember it right, for the first time.','ครั้งแรกที่คุณจำมันได้ถูก'):L('Some of it is still blurry. But it\'s coming back.','บางส่วนยังเบลออยู่ แต่มันเริ่มกลับมาแล้ว')]);return sc}
async function recallWords(p){const n=nm(p),f={k:'card'};let sc=0;
 await KD.say(n,[L('(Even frozen, the card seems to be talking.)','(ทั้งที่ถูกแช่แข็ง การ์ดใบนี้เหมือนกำลังพูด)'),L('"You only noticed me when I was useful."','"นายสังเกตเห็นเราแค่ตอนที่เรามีประโยชน์"')],f);
 sc+=await KD.choose('Recall',L('What do you say?','คุณจะตอบว่าอะไร?'),[[L('"That\'s fair. I\'m sorry."','"ก็จริง ขอโทษนะ"'),2],[L('"That\'s not true."','"ไม่จริงหรอก"'),0],[L('"Everyone\'s like that."','"ใครๆ ก็เป็นแบบนั้น"'),-1]],f);
 await KD.say(n,[L('"So what am I to you now?"','"แล้วตอนนี้เราเป็นอะไรสำหรับนาย?"')],f);
 sc+=await KD.choose('Recall',L('What do you say?','คุณจะตอบว่าอะไร?'),[[L('"A person. Not a number."','"เป็นคน ไม่ใช่ตัวเลข"'),2],[L('"I don\'t know yet. I want to find out."','"ยังไม่รู้ แต่อยากรู้"'),2],[L('"Someone strong enough to fight with us."','"คนที่เก่งพอจะสู้ไปกับเรา"'),-1]],f);
 sc+=await KD.choose('Recall',L(`One last thing to ${n}:`,`อีกอย่างที่อยากบอก ${n}:`),[[L('"Come back. Please."','"กลับมาเถอะนะ"'),2],[L('…(reach for the card)','…(ยื่นมือไปหาการ์ด)'),1]],f);return sc}
const _recall=KD.recall;
KD.recall=async(p,o={})=>{const k=o.kind;if(!k)return _recall(p,o);const sc=k==='unseen'?await recallUnseen(p):k==='memory'?await recallMemory(p):await recallWords(p);const s=KD.st;if(sc<=0)s.judg=(s.judg||0)+2;else if(sc>=5)s.judg=Math.max(0,(s.judg||0)-1);(s.recalls=s.recalls||[]).push({n:p.name,score:sc,k});return sc};
})();
/* ---------- Kardia: chapter 4 · The Even Fields (beta) ---------- */
(function(){
const KD=window.KD,esc=KD.esc,W8=KD.W8,nm=KD.nm,{px}=KD.spr,T=16,r=Math.random;const L=(en,th)=>KD.L?KD.L(en,th):th;
const F=()=>KD.st.flags,TALLY={k:'fox'},sayT=l=>KD.say('Tally',l,TALLY);
const P=n=>RGP.find(q=>q.name===n),face=n=>{const p=P(n);return p?{img:p.img}:{k:'villager'}};
const GRAY={hair:'#6d6a64',body:'#8a877f',dark:'#5f5c56',skin:'#c9c4bb'},FARM={hair:'#3a2a1c',body:'#8a7a4a',dark:'#5f5530'};
KD.LATE_AT=Date.parse('2026-12-10T00:00:00+07:00');
KD.lateOpen=()=>{if(Date.now()>=KD.LATE_AT)return true;try{return localStorage.getItem('beta')==='1'||localStorage.getItem('kdCh4')==='1'}catch(e){return false}};
/* tiles */
Object.assign(KD.TL,{
 'h':{d:(c,x,y)=>{px(c,x,y,T,T,'#7a6a48');for(let i=0;i<4;i++){px(c,x,y+i*4+1,T,1,'#5f5236');if(r()<.5)px(c,x+Math.floor(r()*14),y+i*4,2,2,'#8a9a5a')}},enc:1},
 'v':{s:1,d:(c,x,y)=>{KD.TL.h.d(c,x,y);px(c,x,y+6,T,2,'#a08460');px(c,x,y+11,T,2,'#a08460');px(c,x+2,y+3,2,12,'#7a5f3c');px(c,x+12,y+3,2,12,'#7a5f3c')}},
 'z':{s:1,d:(c,x,y)=>{KD.TL.h.d(c,x,y);px(c,x+7,y+3,2,13,'#6b4f30');px(c,x+2,y+6,12,2,'#6b4f30');px(c,x+5,y+1,6,5,'#d8c79b');px(c,x+6,y+3,1,1,'#222');px(c,x+9,y+3,1,1,'#222');px(c,x+4,y+7,8,5,'#8a877f');px(c,x+6,y+8,4,3,'#c9c4bb')}},
 'O':{s:1,d:(c,x,y)=>{KD.TL.s.d(c,x,y);px(c,x+5,y+3,6,12,'#5b6b7a');px(c,x+3,y+3,10,2,'#7a8a9a');px(c,x+11,y+6,4,2,'#5b6b7a');px(c,x+6,y+14,4,2,'#3a6b96')}}});
function grid(w,h,ch){return [...Array(h)].map(()=>Array(w).fill(ch))}
function R(g,x0,y0,x1,y1,ch){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(g[y]&&g[y][x]!==undefined)g[y][x]=ch}
function S(g,x,y,ch){if(g[y]&&g[y][x]!==undefined)g[y][x]=ch}
function house(g,x,y,w){R(g,x,y,x+w-1,y+1,'H');for(let i=0;i<w;i++)S(g,x+i,y+2,i===0||i===w-1?'D':'P');S(g,x+(w>>1),y+2,'d')}
function fields(){const g=grid(28,22,'h');R(g,0,0,27,0,'T');R(g,0,21,27,21,'T');R(g,0,0,0,21,'T');R(g,27,0,27,21,'T');R(g,1,11,26,11,'s');R(g,14,1,14,20,'s');S(g,14,0,'s');S(g,14,21,'s');
 R(g,1,9,13,9,'v');R(g,15,9,26,9,'v');R(g,1,15,13,15,'v');R(g,15,15,26,15,'v');S(g,6,9,'h');S(g,20,9,'h');S(g,6,15,'h');S(g,20,15,'h');
 for(let y=2;y<=7;y+=2)for(let x=2;x<=11;x+=3)S(g,x,y,'z');house(g,2,16,5);house(g,20,16,5);S(g,16,12,'O');S(g,13,12,'N');R(g,9,19,11,20,'s');return g}
function yard(){const g=grid(15,12,'w');R(g,1,1,13,10,'o');S(g,7,11,'o');[[3,3],[11,3],[3,8],[11,8]].forEach(([x,y])=>S(g,x,y,'I'));return g}
const _xm=KD.extraMaps;KD.extraMaps=mk=>{if(_xm)_xm(mk);
 mk('fields','The Even Fields',fields(),{enc:[['measurer'],['crow','crow'],['thresher'],['measurer','crow']],rate:[12,20],tint:()=>F().c4_fire&&!F().c4_boss?'rgba(200,80,30,.16)':F().c4_done?'rgba(255,200,120,.08)':'rgba(200,190,150,.06)'});
 mk('yard','The Threshing Yard',yard(),{enc:[]})};
/* enemies */
Object.assign(KD.EN,{measurer:{n:'Measurer',hp:140,atk:21,def:12,spd:8,exp:34,coin:13},crow:{n:'Gray Crow',hp:92,atk:18,def:6,spd:15,exp:24,coin:9},thresher:{n:'Thresher',hp:175,atk:24,def:10,spd:6,exp:40,coin:15},
 leveller:{n:'The Leveller',hp:1500,atk:26,def:12,spd:8,exp:380,coin:240,boss:1}});
KD.ENDRAW=Object.assign(KD.ENDRAW||{},{
 measurer:(c,x,y,t,e,i)=>{const b=Math.sin(t*2+i)*2;c.fillStyle='#6b4f30';c.fillRect(x-2,y-38+b,4,34);c.fillRect(x-18,y-28+b,36,3);c.fillStyle='#d8c79b';c.fillRect(x-7,y-46+b,14,12);c.fillStyle='#222';c.fillRect(x-4,y-42+b,2,2);c.fillRect(x+2,y-42+b,2,2);c.fillStyle='#f4f1e8';for(let k=-18;k<18;k+=4)c.fillRect(x+k,y-29+b,1,3);c.fillStyle='#8a877f';c.fillRect(x-8,y-26+b,16,14)},
 crow:(c,x,y,t,e,i)=>{const b=Math.sin(t*6+i)*3;c.fillStyle='#3a3836';c.beginPath();c.ellipse(x,y-18+b,10,7,0,0,7);c.fill();c.beginPath();c.moveTo(x-8,y-20+b);c.lineTo(x-20,y-28-b);c.lineTo(x-2,y-16+b);c.moveTo(x+8,y-20+b);c.lineTo(x+20,y-28-b);c.lineTo(x+2,y-16+b);c.fill();c.fillStyle='#d6d3d1';c.fillRect(x+7,y-21+b,5,2);c.fillStyle='#f6c66b';c.fillRect(x+3,y-22+b,2,2)},
 thresher:(c,x,y,t,e,i)=>{c.fillStyle='#5b4a3a';c.fillRect(x-20,y-30,40,26);c.fillStyle='#8a7a5a';for(let k=0;k<5;k++){const a=t*4+k*1.25;c.fillRect(x+Math.cos(a)*12-2,y-18+Math.sin(a)*8-2,4,4)}c.fillStyle='#2b2a2e';c.fillRect(x-18,y-6,8,6);c.fillRect(x+10,y-6,8,6)},
 leveller:(c,x,y,t,e,i)=>{const tilt=Math.sin(t*1.5)*.04;c.save();c.translate(x,y);c.fillStyle='#4a4a52';c.fillRect(-6,-110,12,100);c.fillRect(-30,-12,60,12);c.rotate(tilt);c.fillStyle='#c9a227';c.fillRect(-70,-106,140,5);c.strokeStyle='#8a6d12';c.beginPath();c.moveTo(-60,-102);c.lineTo(-70,-70);c.moveTo(-60,-102);c.lineTo(-50,-70);c.moveTo(60,-102);c.lineTo(50,-70);c.moveTo(60,-102);c.lineTo(70,-70);c.stroke();c.fillStyle='#d8b437';c.beginPath();c.ellipse(-60,-70,14,4,0,0,7);c.fill();c.beginPath();c.ellipse(60,-70,14,4,0,0,7);c.fill();c.restore();c.fillStyle='#f4f1e8';c.font='bold 14px serif';c.textAlign='center';c.fillText('B',x,y-118)}});
function spread(name){const p=P(name);if(!p||!p.s)return 0;return Math.max(...p.s)-Math.min(...p.s)}
KD.ENAI=Object.assign(KD.ENAI||{},{
 measurer:(E,tg,P2,{hit})=>{if(Math.random()<.35){tg.st.md=2;return `${E.name}: "${L('Too tall. Trim.','สูงเกิน ตัดให้เท่า')}" · ${tg.short} ${L('stats down','ค่าพลังลด')}`}return `${E.name} · `+hit(E,tg,E.atk*1.5)},
 crow:(E,tg,P2,{hit})=>`${E.name} · `+hit(E,tg,E.atk*.85)+' · '+hit(E,P2[Math.floor(Math.random()*P2.length)],E.atk*.85),
 thresher:(E,tg,P2,{hit})=>`${E.name} · `+hit(E,tg,E.atk*1.8),
 leveller:(E,tg,P2,{hit,B,mkEnemy})=>{E.turn=(E.turn||0)+1;if(E.hp<E.mhp*.5&&!E.summon){E.summon=1;B.en.push(mkEnemy('measurer',B.en.length),mkEnemy('measurer',B.en.length+1));return `"${L('Measure them again.','วัดพวกเขาใหม่')}" · Measurer ×2`}
  const c=E.turn%3;if(c===0){const live=P2.filter(x=>x.hp>0),avg=Math.round(live.reduce((a,x)=>a+x.hp,0)/live.length);live.forEach(x=>x.hp=Math.min(x.mhp,avg));return `⚖️ Even Shares · ${L('everyone\'s HP set to','HP ทุกคนเท่ากันที่')} ${avg}`}
  if(c===1)return `⚖️ ${L('Equal blow','ทุบเท่ากัน')} · `+P2.map(x=>hit(E,x,E.atk*1.0)).join(' · ');
  const hi=P2.slice().sort((a,b)=>b.hp-a.hp)[0];return `⚖️ "${L('No one above.','ห้ามใครอยู่สูงกว่า')}" · `+hit(E,hi,E.atk*2.1)}});
KD.RULE=Object.assign(KD.RULE||{},{leveller:(A,D,B)=>{const pa=(B&&B.pa||[]).filter(x=>x.hp>0);const top=pa.slice().sort((a,b)=>spread(b.name)-spread(a.name))[0];return A===top?1.8:.7}});
const _rh=KD.RULEHINT;try{Object.defineProperty(KD,'RULEHINT',{value:new Proxy({},{get:(t,k)=>k==='leveller'?L('⚖️ The Leveller flattens everyone. Only your most uneven friend (biggest gap between best and worst stat) hits it fully, ×1.8. Everyone else ×0.7.','⚖️ The Leveller ทำให้ทุกคนเท่ากัน · มีแค่เพื่อนที่ค่าพลัง "ไม่เท่ากัน" ที่สุด (ห่างระหว่างค่าสูงสุดกับต่ำสุดมากที่สุด) ที่ตีเต็ม ×1.8 · คนอื่น ×0.7'):_rh[k],has:(t,k)=>k==='leveller'||(k in _rh)}),writable:true,configurable:true})}catch(e){}
/* cases */
const PREE={sj:'OB',who:L('Oat, woman, 31, pregnant 34 weeks','โอ๊ต หญิง 31 ปี ตั้งครรภ์ 34 สัปดาห์'),cc:'ปวดหัวมากและตามัวตอนไถนาจนสุดแถว',
 H:[['ปวดหัวแบบไหน?','ปวดตื้อทั้งหัว รุนแรงที่สุดในชีวิต กินยาแล้วไม่ดีขึ้น',1],['ตามองเห็นยังไง?','มีแสงวูบวาบ ตาพร่า',1],['ปวดท้องตรงไหนไหม?','จุกแน่นใต้ลิ้นปี่ค่อนไปขวา',1],['ลูกดิ้นดีไหม?','ดิ้นดี',0],['ครรภ์ก่อนเป็นอะไรไหม?','ปกติ',0],['แพ้ยาอะไรไหม?','ไม่แพ้',0]],
 pe:'BP 168/112 วัดซ้ำ 15 นาที 164/110 · PR 96 · บวมหน้าและมือ · reflex ไวเกิน มี clonus · ยอดมดลูกเข้ากับ 34 สัปดาห์ · FHR 140',
 T:[['UPCR + CBC + LFT + Cr','UPCR 0.6 · Plt 98,000 · AST 120 · Cr 0.9',1],['CT brain','ยังไม่จำเป็นเป็นอย่างแรก',0],['D-dimer','สูงเล็กน้อย (ปกติในครรภ์)',0],['Urine culture','รอผล',0]],
 D:[['Preeclampsia with severe features',1],['Migraine',0],['Chronic hypertension',0],['Tension headache',0]],
 M:[['MgSO₄ ป้องกันชัก · ลดความดันระดับรุนแรงทันที (IV labetalol / hydralazine หรือ oral nifedipine) · ประเมินแม่และลูก · วางแผนคลอดหลังอาการคงที่ (≥ 34 สัปดาห์)',1],['ให้ยาขับปัสสาวะเพื่อลดบวม',0],['ให้กลับบ้าน นัดดูอาการสัปดาห์หน้า',0],['ให้แค่ยาแก้ปวดแล้วนอนพัก',0]],
 k:'<b>Severe features:</b> BP ≥ 160/110 · ปวดหัวหรืออาการทางตา · ปวดใต้ลิ้นปี่/RUQ · Plt < 100,000 · ตับอักเสบ · ไตเสื่อม · pulmonary edema<br><b>Mx:</b> MgSO₄ ป้องกันชัก · ลดความดันระดับรุนแรงภายใน 30–60 นาที · คลอดคือการรักษาที่หายขาด (≥ 34 สัปดาห์ที่มี severe features: คลอดหลังทำให้อาการคงที่)',
 src:'ACOG Practice Bulletin No. 222: Gestational Hypertension and Preeclampsia (2020)',cx:'Preeclampsia'};
const OPP={sj:'Tox',who:L('Old Saeng, man, 58, farmer','ลุงแสง ชาย 58 ปี ชาวนา'),cc:'พบนอนอยู่กลางนาตอนเช้า น้ำลายไหล หายใจมีเสียงวี้ด กล้ามเนื้อกระตุก',
 H:[['เมื่อคืนทำอะไร?','ฉีดยาฆ่าแมลงคนเดียวทั้งคืน เพราะกลางวันทุกคนได้เวลาเท่ากัน',1],['ใช้ยาอะไร?','ขวดฉลากหลุด เพื่อนบอกว่าเป็นกลุ่มออร์กาโนฟอสเฟต',1],['ใส่อุปกรณ์ป้องกันไหม?','ไม่ได้ใส่อะไรเลย เปียกทั้งตัว',1],['มีโรคประจำตัวไหม?','ไม่มี',0],['ดื่มเหล้าไหม?','นานๆ ครั้ง',0],['แพ้ยาไหม?','ไม่แพ้',0]],
 pe:'GCS E3V4M6 · รูม่านตาเล็กมาก · HR 48 · BP 92/58 · RR 28 · เสมหะมาก crackles + wheeze ทั้งสองข้าง · เหงื่อท่วม · fasciculation · อาเจียน ถ่ายเหลว',
 T:[['RBC acetylcholinesterase','ต่ำมาก (ยืนยัน แต่ไม่ต้องรอผลก่อนรักษา)',1],['CXR','bronchorrhea ไม่มี consolidation',0],['CT brain','ปกติ',0],['Blood alcohol','ไม่พบ',0]],
 D:[['Organophosphate poisoning (cholinergic toxidrome)',1],['Opioid overdose',0],['Acute stroke',0],['Heat stroke',0]],
 M:[['ถอดเสื้อผ้า ล้างตัว (ทีมใส่ PPE) · ABC · atropine IV เพิ่มขนาดเท่าตัวทุก 5 นาทีจนปอดโล่ง HR > 80 SBP > 80 · พิจารณา pralidoxime · เฝ้าระวัง intermediate syndrome',1],['ทำให้อาเจียนเพื่อเอายาออก',0],['ให้ naloxone',0],['รอผล cholinesterase ก่อนให้ยา',0]],
 k:'<b>Cholinergic toxidrome</b> (SLUDGE/BBB): น้ำลาย น้ำตา ปัสสาวะ ถ่าย อาเจียน · <b>bronchorrhea, bronchospasm, bradycardia</b> · รูม่านตาเล็ก · fasciculation<br><b>Mx:</b> decontamination + ป้องกันทีม · <b>atropine</b> เพิ่มขนาดเท่าตัวจนอก "แห้ง" HR > 80 SBP > 80 · pralidoxime ยังถกเถียง · ระวัง intermediate syndrome 1–4 วัน',
 src:'Eddleston M, et al. Management of acute organophosphorus pesticide poisoning. Lancet 2008',cx:'Organophosphate'};
Object.assign(KD.CODEX,{pree:{t:'Preeclampsia with severe features',b:PREE.k,ref:PREE.src},opp:{t:'Organophosphate poisoning',b:OPP.k,ref:OPP.src}});
/* Fair Rows mini-game (harvest) */
async function fairRows(){const s=KD.st;const mates=s.party.slice(0,4).map(m=>m.name).filter(n=>P(n));const ROWS=[[L('Rocky row','แถวหิน'),1,'Muscle'],[L('Wet row','แถวน้ำขัง'),2,'Military'],[L('Long row','แถวยาว'),4,'Workskill']];
 await KD.say('Farmer Gren',[L('"Harvest! Everyone gets the same row. That\'s the rule."','"เก็บเกี่ยว! ทุกคนได้แถวเดียวกัน นี่คือกฎ"'),L('"…But you can choose who works which row, if you\'re brave."','"…แต่ถ้ากล้า จะเลือกเองว่าใครทำแถวไหนก็ได้"')],{k:'villager'});
 const eq=await KD.choose('Farmer Gren',L('How do you split the work?','จะแบ่งงานยังไง?'),[[L('Everyone the same row (the rule)','ทุกคนทำแถวเดียวกัน (ตามกฎ)'),'same'],[L('Match each friend to a row','เลือกให้เหมาะกับแต่ละคน'),'match']]);
 let score=0;if(eq==='same'){score=3;KD.st.judg=(KD.st.judg||0)+1;await KD.say('',[L('Everyone ploughs the rocky row together. Some finish fast. Some can barely lift the hoe.','ทุกคนไถแถวหินด้วยกัน บางคนเสร็จเร็ว บางคนแทบยกจอบไม่ขึ้น'),L('Harvest: poor. Fair, maybe. But poor.','ผลผลิต: น้อย ยุติธรรมมั้ง แต่น้อย')])}
 else{const used=[];for(const [row,si,sn] of ROWS){const opts=mates.filter(n=>!used.includes(n)).map(n=>[`${nm(P(n))} · ${sn} ${P(n).s[si]}`,n]);if(!opts.length)break;const n=await KD.choose('Farmer Gren',`${row} (${L('needs','ต้องใช้')} ${sn})`,opts);used.push(n);score+=P(n).s[si]}
  await KD.say('',[L('Each row gets the person who fits it.','แต่ละแถวได้คนที่เหมาะกับมัน'),score>=11?L('Harvest: the best in years. Farmer Gren stares at the baskets.','ผลผลิต: ดีที่สุดในรอบหลายปี ลุงเกรนจ้องตะกร้าอยู่นาน'):L('Harvest: good. Different rows, different people.','ผลผลิต: ดี แถวต่างกัน คนต่างกัน')])}
 const coins=Math.round(score*1.5);s.coins+=coins;await KD.say('Farmer Gren',[L(`"…${coins} coins. Don\'t tell the Measurers."`,`"…${coins} เหรียญ อย่าบอกพวก Measurer นะ"`)],{k:'villager'});return score}
/* helpers */
function pickUneven(){const s=KD.st,inP=n=>s.party.some(m=>m.name===n);const pool=PEOPLE.filter(p=>!p.npc&&!p.kb&&p.s&&!inP(p.name)&&p.name!==s.p);return (pool.slice().sort((a,b)=>spread(b.name)-spread(a.name))[0]||pool[0]).name}
function tallyHere(){return !F().c4_fire||F().c4_done}
/* events */
const _se=KD.storyEvents;
KD.storyEvents=()=>{const ev=_se();const f=()=>F();ev.fields={ev:[],exits:[]};ev.yard={ev:[],exits:[]};const E=ev.fields.ev;
 E.push({id:'c4tally',kind:'fox',x:15,y:19,show:()=>tallyHere()&&!f().c4_done,talk:async()=>{if(!f().c4_harvest)await sayT([L('Farmer Gren is calling everyone for harvest. Near the middle path.','ลุงเกรนเรียกทุกคนไปเก็บเกี่ยว แถวทางเดินกลาง')]);else if(!f().c4_refused)await sayT([L('The scarecrow field, north-west. Something there looks like a card.','ทุ่งหุ่นไล่กา ตะวันตกเฉียงเหนือ มีอะไรเหมือนการ์ดอยู่')]);else if(!f().c4_oat)await sayT([L('Someone just sat down in the middle of her row. East side.','มีคนนั่งลงกลางแถวนา ฝั่งตะวันออก')]);else await sayT([L('Everyone looks the same here. I keep counting the same number.','ทุกคนที่นี่ดูเหมือนกันหมด เรานับได้เลขเดิมตลอด')])}});
 E.push({id:'gren',kind:'npc',x:12,y:13,look:FARM,talk:async()=>{if(!f().c4_harvest){await fairRows();f().c4_harvest=1;KD.addColour('fields',.06,[12,13,3]);KD.save();return}await KD.say('Farmer Gren',[L('"Same row, same grade, same bread. Nobody envies anybody."','"แถวเดียวกัน เกรดเดียวกัน ขนมปังเท่ากัน ไม่มีใครอิจฉาใคร"'),L('"…Nobody\'s happy either. Funny, that."','"…แต่ก็ไม่มีใครมีความสุขเหมือนกัน ตลกดี"')],{k:'villager'})}});
 E.push({id:'uneven',kind:'card',gold:1,x:6,y:5,show:()=>!f().c4_uneven,talk:async()=>unevenScene()});
 E.push({id:'oat',kind:'npc',x:22,y:13,look:{hair:'#2a1d14',body:'#c79a6a',dark:'#8a6a42'},show:()=>!f().c4_oat,talk:async()=>oatScene()});
 E.push({id:'oatOk',kind:'npc',x:22,y:20,look:{hair:'#2a1d14',body:'#c79a6a',dark:'#8a6a42'},show:()=>f().c4_oat,talk:async()=>KD.say('Oat',[f().c4_done?L('The midwife says the baby\'s fine. I\'m not ploughing a full row until spring. Nobody argued.','หมอตำแยบอกว่าลูกปลอดภัย ฉันจะไม่ไถเต็มแถวจนถึงหน้าใบไม้ผลิ ไม่มีใครเถียง'):L('"Same row as everyone. That was the rule. I didn\'t want to be the one who asked for less."','"แถวเท่ากับทุกคน นั่นคือกฎ ฉันไม่อยากเป็นคนที่ขอน้อยกว่าคนอื่น"')],{k:'mom'})});
 E.push({id:'pump',x:16,y:12,draw:()=>{},talk:async()=>{if(f().c4_oat&&!f().c4_quarrel)return quarrel();await KD.say('',[L('The water pump. One handle, a long queue, everyone the same number of buckets.','ปั๊มน้ำ ด้ามเดียว คิวยาว ทุกคนได้น้ำเท่ากันกี่ถังก็ไม่รู้')])}});
 E.push({id:'board4',x:13,y:12,draw:()=>{},talk:async()=>KD.say(L('Notice','ประกาศ'),[L('EVERYONE: GRADE B. RATION: 2 LOAVES. ROW: 40 PACES.','ทุกคน: เกรด B · ปันส่วน: ขนมปัง 2 ก้อน · แถว: 40 ก้าว'),L('In the corner a seal is pressed into the wax. No name. Just the shape of your crest.','ที่มุมมีตราประทับบนขี้ผึ้ง ไม่มีชื่อ มีแค่รูปตราบนมือคุณ')])});
 E.push({id:'saeng',kind:'npc',x:24,y:4,look:{hair:'#d8d4cc',body:'#5f6b4a',dark:'#3d4530'},show:()=>f().c4_quarrel&&!f().c4_saeng,talk:async()=>saengScene()});
 E.push({id:'fire',x:20,y:6,solid:false,show:()=>f().c4_saeng&&!f().c4_fire,touch:async()=>fireScene()});
 [[4,12,'"B. Like everyone. It\'s restful, not being better or worse."','"B เหมือนทุกคน มันสบายดีนะ ไม่ต้องดีกว่าหรือแย่กว่าใคร"'],[9,17,'"My boy is fast. My girl is strong. They get the same tool. Neither can use it."','"ลูกชายฉันว่องไว ลูกสาวฉันแข็งแรง ได้เครื่องมือเหมือนกัน ใช้ไม่ได้ทั้งคู่"'],[18,13,'"I\'m left-handed. The sickle isn\'t."','"ฉันถนัดซ้าย แต่เคียวไม่ใช่"']].forEach(([x,y,en,th],i)=>E.push({id:'fv'+i,kind:'npc',x,y,look:GRAY,bow:1,talk:async()=>KD.say(L('Farmer','ชาวนา'),[f().c4_done?[L('"I said I was fine being a B. I lied a little."','"ฉันบอกว่าเป็น B ก็ดี ฉันโกหกนิดหน่อย"'),L('"My boy runs the messages now. My girl carries the sacks. Fair."','"ตอนนี้ลูกชายวิ่งส่งข่าว ลูกสาวแบกกระสอบ ยุติธรรมดี"'),L('"Someone found me a left-handed sickle. I cried a bit."','"มีคนหาเคียวถนัดซ้ายมาให้ ฉันร้องไห้นิดหน่อย"')][i]:L(en,th)],{k:'villager'})}));
 E.push({id:'c4end',x:14,y:20,solid:false,show:()=>f().c4_fence&&!f().c4_done,touch:async()=>endScene()});
 ev.fields.exits.push({x:14,y:0,to:'yard',tx:7,ty:10,dir:'u',cond:()=>f().c4_fire,no:()=>KD.say('',[L('The threshing yard gate is shut. Measurers stand in a perfectly even row in front of it.','ประตูลานนวดข้าวปิดอยู่ Measurer ยืนเรียงแถวเท่ากันเป๊ะอยู่หน้าประตู')])});
 ev.yard.ev.push({id:'lev',kind:'npc',x:7,y:4,fixed:1,look:{hair:'#4a4a52',body:'#c9a227',dark:'#8a6d12'},show:()=>!f().c4_boss,talk:async()=>bossScene()});
 ev.yard.exits.push({x:7,y:11,to:'fields',tx:14,ty:1,dir:'d'});
 return ev};
/* scenes */
async function unevenScene(){const s=KD.st,f=F();if(!s.c4_uneven)s.c4_uneven=pickUneven();const p=P(s.c4_uneven);
 await KD.say(L('Frozen card','การ์ดแช่แข็ง'),[L('A card among a hundred identical scarecrows, stamped B like all of them.','การ์ดใบหนึ่งท่ามกลางหุ่นไล่กาที่เหมือนกันร้อยตัว ประทับ B เหมือนตัวอื่น'),`${nm(p)}. `+L('The B has been stamped over and over, as if something underneath kept showing through.','ตัว B ถูกประทับซ้ำแล้วซ้ำอีก เหมือนมีอะไรข้างใต้โผล่ขึ้นมาตลอด')],{k:'card'});
 if(!f.c4_boss){f.c4_refused=1;await KD.say(nm(p),[L('(The card is warm. A voice, very faint.)','(การ์ดอุ่น มีเสียงแผ่วมาก)'),L('"Not yet."','"ยังก่อน"'),L('"Average is safer. Nobody looks at average."','"ปานกลางปลอดภัยกว่า ไม่มีใครมองคนปานกลาง"')],face(p.name));await sayT([L('…They said no.','…เขาปฏิเสธ'),L('Nobody\'s ever said no before.','ไม่เคยมีใครปฏิเสธมาก่อนเลย')]);KD.save();return}
 const sc=await KD.recall(p,{kind:'unseen'});f.c4_uneven=1;s.fade=Math.min(.6,(s.fade||0)+.1);KD.addColour('fields',.15,[6,5,4]);await KD.fade(.6,250);await KD.fade(0,350);
 await KD.say(nm(p),[L('I was brilliant at one thing and bad at everything else.','เราเก่งมากเรื่องเดียว แล้วแย่ทุกเรื่องที่เหลือ'),L('Averaged out, I disappeared. Both ways.','พอเฉลี่ยแล้ว เราก็หายไป ทั้งสองทาง'),L('You came back for me. After I said no. Nobody does that.','นายกลับมาหาเรา ทั้งที่เราปฏิเสธไปแล้ว ไม่มีใครทำแบบนั้นหรอก')],face(p.name));KD.join(p.name,false);KD.save();if(!f.c4_fence)await fenceScene()}
async function oatScene(){const f=F();KD.F.held=null;await KD.say('Oat',[L('"Just… one more pace. Forty paces. Same as everyone."','"อีก… ก้าวเดียว สี่สิบก้าว เท่าทุกคน"')],{k:'mom'});await KD.say('',[L('Oat sits down hard in the furrow, holding her head.','โอ๊ตทรุดนั่งลงในร่องนา กุมหัวไว้')]);
 if(F().c4_fire&&!F().c4_done){}else await sayT([L('She\'s pregnant. And she\'s ploughing the same row as everyone.','เธอตั้งท้อง แล้วยังไถแถวเท่ากับทุกคน')]);
 const sc=await KD.caseRun(PREE);f.c4_oat=1;KD.st.codex.pree=1;KD.addColour('fields',.08,[22,13,3]);
 await KD.say('Oat',sc>=3?[L('"Magnesium… and the midwife\'s coming. The headache\'s easing."','"แมกนีเซียม… หมอตำแยกำลังมา ปวดหัวเบาลงแล้ว"'),L('"I didn\'t want to ask for a shorter row. It felt like cheating."','"ฉันไม่อยากขอแถวที่สั้นกว่า รู้สึกเหมือนโกง"')]:[L('"Thank you. I\'ll rest. Someone else can take my row."','"ขอบคุณ ฉันจะพัก ให้คนอื่นทำแถวฉันแทน"')],{k:'mom'});
 await KD.say('',[L('By the pump, voices are getting louder.','ที่ปั๊มน้ำ เสียงเริ่มดังขึ้นเรื่อยๆ')]);KD.save()}
async function quarrel(){const f=F();await KD.say('',[L('Two families at the pump, shouting. The handle is broken. There is one bucket left.','สองครอบครัวที่ปั๊มน้ำกำลังตะโกนใส่กัน ด้ามปั๊มหัก เหลือน้ำถังเดียว')]);
 await KD.say(L('Measurer','Measurer'),[L('"Simple. Stamp them all equal. Same water. Same grade. End of argument."','"ง่ายนิด ประทับให้ทุกคนเท่ากัน น้ำเท่ากัน เกรดเท่ากัน จบ"'),L('"Your crest can do it. Everyone knows."','"ตราของท่านทำได้ ทุกคนรู้"')],{k:'assessor'});
 const v=await KD.choose(L('The pump','ปั๊มน้ำ'),L('What do you do?','จะทำยังไง?'),[[L('Stamp everyone equal (fast)','ประทับให้ทุกคนเท่ากัน (เร็ว)'),'stamp'],[L('Ask who needs what (slow)','ถามว่าใครต้องการอะไร (ช้า)'),'listen']]);f.c4_quarrel=1;
 if(v==='stamp'){f.c4_stamp=1;KD.st.judg=(KD.st.judg||0)+2;await KD.say('',[L('The crest is warm. The stamps come easily. Everyone gets one bucket\'s share.','ตราอุ่นขึ้น การประทับง่ายดาย ทุกคนได้ส่วนแบ่งเท่ากันคนละนิด'),L('Oat, pregnant and dizzy, gets the same cup as a boy who just drank. Nobody argues. A thin red drizzle starts to fall.','โอ๊ตที่ตั้งท้องและเวียนหัว ได้น้ำแก้วเท่ากับเด็กที่เพิ่งดื่มไป ไม่มีใครเถียง ฝนสีแดงบางๆ เริ่มตก')])}
 else{KD.st.judg=Math.max(0,(KD.st.judg||0)-1);await KD.say('',[L('It takes an hour. Oat needs water most. The old man needs shade. The boy can wait.','ใช้เวลาเป็นชั่วโมง โอ๊ตต้องการน้ำมากที่สุด ลุงแก่ต้องการที่ร่ม เด็กรอได้'),L('Somebody fixes the handle with a belt. It isn\'t fair. It\'s right, mostly.','มีคนซ่อมด้ามด้วยเข็มขัด มันไม่เท่ากัน แต่ส่วนใหญ่ถูกต้อง')])}
 await KD.say('',[L('Far to the north-east, someone is still out in the fields from last night.','ไกลไปทางตะวันออกเฉียงเหนือ ยังมีคนอยู่กลางนาตั้งแต่เมื่อคืน')]);KD.save()}
async function saengScene(){const f=F();await KD.say('',[L('An old farmer lies between the rows, drooling, wheezing, his muscles twitching. A spray tank lies beside him.','ชาวนาชราล้มอยู่ระหว่างแถว น้ำลายไหล หายใจวี้ด กล้ามเนื้อกระตุก ถังพ่นยาวางอยู่ข้างตัว')]);
 const sc=await KD.caseRun(OPP);f.c4_saeng=1;KD.st.codex.opp=1;KD.addColour('fields',.08,[24,4,3]);
 await KD.say(L('Old Saeng','ลุงแสง'),[L('"…sprayed at night. Day hours are the same for everyone. I needed more."','"…ฉีดตอนกลางคืน ชั่วโมงกลางวันทุกคนได้เท่ากัน แต่ฉันต้องการมากกว่านั้น"'),sc>=3?L('"Atropine. My chest is clear. Thank you."','"อะโทรปีน อกโล่งแล้ว ขอบใจนะ"'):L('"Thank you. I\'ll wear the mask next time."','"ขอบใจ คราวหน้าจะใส่หน้ากาก"')],{k:'villager'});KD.save()}
async function fireScene(){const f=F();KD.F.held=null;if(KD.rainBurst)KD.rainBurst(10);
 await KD.say('',[L('Smoke. The stubble fire has jumped the firebreak.','ควัน ไฟเผาตอซังลามข้ามแนวกันไฟ'),L('Red rain hisses into steam on the burning fields, and the fire won\'t go out.','ฝนแดงตกลงบนนาที่ไหม้ กลายเป็นไอ แต่ไฟไม่ยอมดับ')]);
 await sayT([L('Fire. Fire and ink. Fire and ink.','ไฟ ไฟกับหมึก ไฟกับหมึก'),L('I\'m paper. I\'m paper!','เราเป็นกระดาษ! เราเป็นกระดาษนะ!')]);
 await KD.say('',[L('You put your hand over Tally. The crested hand.','คุณเอามือบังแทลลี่ไว้ มือที่มีตรา'),L('Tally stops shaking. It looks at the crest, very close, for the first time.','แทลลี่หยุดสั่น มันมองตราใกล้ๆ เป็นครั้งแรก')]);
 await sayT([L('…It\'s warm.','…มันอุ่น'),L('Why is it warm?','ทำไมมันถึงอุ่น?')]);
 await KD.say('',[L('Tally steps back. Then it turns and walks off into the smoke, without a word.','แทลลี่ถอยออก แล้วหันหลังเดินหายไปในควัน ไม่พูดอะไรเลย'),L('You call after it. It doesn\'t look back.','คุณเรียกตาม มันไม่หันกลับมา')]);f.c4_fire=1;KD.save()}
async function bossScene(){const f=F();await KD.say('The Leveller',[L('A giant set of scales on threshing legs. Both pans hang perfectly level.','ตาชั่งยักษ์บนขานวดข้าว จานทั้งสองข้างเท่ากันเป๊ะ'),L('"No one above. No one below. No one envies. No one falls."','"ไม่มีใครสูงกว่า ไม่มีใครต่ำกว่า ไม่มีใครอิจฉา ไม่มีใครร่วง"'),L('"Everyone gets a B. Except you. You get to give them."','"ทุกคนได้ B ยกเว้นท่าน ท่านเป็นคนให้"')],{k:'assessor'});
 await KD.battle(['leveller'],{intro:L('The Leveller tilts, just slightly, toward you.','The Leveller เอียงเข้าหาคุณ นิดเดียว')});f.c4_boss=1;
 await KD.say('The Leveller',[L('"…Uneven. All of you. And it worked."','"…ไม่เท่ากัน ทุกคนเลย แล้วมันได้ผล"'),L('"If no one is above anyone, no one can be hurt by falling. Wasn\'t that kind?"','"ถ้าไม่มีใครอยู่สูงกว่าใคร ก็ไม่มีใครเจ็บเพราะร่วง นั่นไม่ใจดีเหรอ?"')],{k:'assessor'});
 await KD.say('',[L('The scales crash down. One pan lands higher than the other, and stays that way.','ตาชั่งพังลง จานข้างหนึ่งตกสูงกว่าอีกข้าง และค้างอยู่อย่างนั้น')]);KD.addColour('yard',.3,[7,4,5]);
 const p=P(KD.st.c4_uneven);if(p&&!f.c4_uneven){await KD.say('',[L('Back in the scarecrow field, a card is still waiting.','ที่ทุ่งหุ่นไล่กา การ์ดใบหนึ่งยังรออยู่')])}KD.save()}
async function fenceScene(){const f=F();await KD.say('',[L('The farmers gather at the middle path. The fences are still standing.','ชาวนามารวมกันที่ทางเดินกลาง รั้วยังตั้งอยู่')]);
 const v=await KD.choose(L('The fences','รั้ว'),L('What happens to the even squares?','จะทำยังไงกับแปลงที่แบ่งเท่ากัน?'),[[L('Tear them down. Each family claims what it can.','รื้อทิ้ง แต่ละบ้านจับจองเท่าที่ทำได้'),'tear'],[L('Keep shares, but adjust them for need.','เก็บส่วนแบ่งไว้ แต่ปรับตามความจำเป็น'),'need'],[L('Leave the B grades. People were calmer.','ปล่อยเกรด B ไว้ ผู้คนสงบกว่า'),'keep']]);f.c4_fenceC=v;f.c4_fence=1;
 if(v==='keep')KD.st.judg=(KD.st.judg||0)+1;else if(v==='need')KD.st.judg=Math.max(0,(KD.st.judg||0)-1);
 await KD.say('',[v==='tear'?L('The fences come down by noon. By evening the strongest family has the best field. Nobody stops them.','รั้วพังลงก่อนเที่ยง ตกเย็นบ้านที่แข็งแรงที่สุดได้นาที่ดีที่สุด ไม่มีใครห้าม'):v==='need'?L('It takes all day and three arguments. Oat gets the field by the well. The old man gets the shade. Nobody thinks it\'s perfect.','ใช้ทั้งวันกับการเถียงกันสามรอบ โอ๊ตได้นาข้างบ่อ ลุงแก่ได้ที่ร่ม ไม่มีใครคิดว่ามันสมบูรณ์แบบ'):L('The farmers go back to their even rows. It\'s quiet. Oat sits by the fence and watches.','ชาวนากลับไปที่แถวเท่ากันของตัวเอง เงียบดี โอ๊ตนั่งดูอยู่ข้างรั้ว')]);KD.save()}
async function endScene(){const f=F();KD.F.held=null;await KD.say('',[L('At the edge of the fields, something small and white is sitting in the furrow.','ที่ขอบนา มีอะไรเล็กๆ สีขาวนั่งอยู่ในร่อง')]);
 await sayT([L('…Hi.','…ไง'),L('I counted every row. All the way to the horizon.','เรานับทุกแถว จนถึงขอบฟ้า'),L('It didn\'t help.','มันไม่ได้ช่วยอะไรเลย')]);
 await KD.say('',[L('Tally walks beside you again. Not in front. Beside.','แทลลี่เดินข้างคุณอีกครั้ง ไม่ใช่ข้างหน้า ข้างๆ'),L('For the first time, the voice says nothing at all. The silence is worse.','เป็นครั้งแรกที่เสียงนั้นไม่พูดอะไรเลย ความเงียบแย่กว่า')]);
 f.c4_done=1;KD.save();await KD.fade(1,900);await KD.playCut('c4out');endCard()}
function endCard(){const s=KD.st,f=s.flags;KD.scene(`<div style="margin:auto;text-align:center;max-width:340px"><p style="color:#a8a29e;font-size:12px;letter-spacing:.2em">CHAPTER 4 COMPLETE</p><h2 style="margin:6px 0 4px">The Even Fields</h2><p style="font-size:13.5px;color:#d6d3d1">party ${s.party.length} · Lv ${s.party[0].lv} · 🕐 ${KD.clock?KD.clock():''}</p><p style="font-size:13px;color:#a8a29e;font-style:italic">${f.c4_stamp?L('Somewhere in the fields, a thin red drizzle is still falling.','ที่ไหนสักแห่งในทุ่ง ฝนแดงบางๆ ยังตกอยู่'):L('Tally walks beside you. It hasn\'t counted anything in a while.','แทลลี่เดินข้างคุณ มันไม่ได้นับอะไรมาสักพักแล้ว')}</p><div style="margin:18px 0;padding:14px;border-radius:14px;border:1px solid #57534e;background:#1c1a18"><h3 style="margin:6px 0">${L('Chapter 5','บทที่ 5')} · The Archive</h3><p style="margin:0;font-size:13.5px">"Who graded the Grader?"</p></div>${KD.startCh5?'<button class="kd-btn pri" id="kdEndN">▶ '+L('Continue to chapter 5','ไปต่อบทที่ 5')+'</button>':''}<button class="kd-btn" id="kdEndQ">${L('Back to PCM Game','กลับไปที่ PCM Game')}</button></div>`);document.getElementById('kdEndQ').onclick=()=>KD.close();const n=document.getElementById('kdEndN');if(n)n.onclick=()=>KD.startCh5()}
/* start */
async function startCh4(){const s=KD.st;s.ch=4;s.colour.fields=.05;s.colour.yard=0;s.party.forEach(m=>{m.hp=null;m.mp=null});s.coins+=20;KD.save();
 KD.scene(`<div style="margin:auto;text-align:center"><p style="color:#a8a29e;font-size:12px;letter-spacing:.3em">CHAPTER 4</p><h2>The Even Fields</h2></div>`);await W8(2000);KD.hideScene();await KD.playCut('c4in');
 const c=s.flags.c3_boardC,who=c==='keep'?'Juno':'Rin';const body=c==='smash'?[L('The board is gone. Some of us are sleeping. Some of us can\'t stop asking each other how we\'re doing.','บอร์ดไม่อยู่แล้ว บางคนได้นอน บางคนเลิกถามกันไม่ได้ว่าทำได้ดีไหม')]:c==='all'?[L('Every name is on the board now. Rank 3 found her name next to her sister\'s.','ทุกชื่ออยู่บนบอร์ดแล้ว อันดับ 3 เจอชื่อตัวเองข้างชื่อน้องสาว')]:[L('The top ten are still the top ten. I\'m still Rank 4. I ate breakfast, at least.','สิบอันดับแรกยังเหมือนเดิม ผมยังเป็นอันดับ 4 อย่างน้อยก็ได้กินข้าวเช้า')];
 KD.scene(`<div style="margin:auto;max-width:320px;padding:16px;border-radius:12px;background:#f4ecd8;color:#3a2f1e;font-family:Georgia,serif;line-height:1.6"><p style="margin:0 0 8px">${L('To the coloured one,','ถึงคนมีสี')}</p>${body.map(l=>`<p style="margin:0 0 8px">${esc(l)}</p>`).join('')}<p style="margin:0">— ${who}, Tower of Laurels</p></div>`);await W8(5500);KD.hideScene();
 KD.buildMaps();KD.enter('fields',14,20,'u');KD.start();await KD.fade(1,10);await KD.fade(0,1000);KD.lock=true;
 await KD.say('',[L('Flat fields, cut into perfect squares to the horizon.','ทุ่งราบ ถูกตัดเป็นช่องสี่เหลี่ยมเท่ากันจนสุดขอบฟ้า'),L('Every farmer wears the same grade. B. Every one of them smiles the same smile.','ชาวนาทุกคนติดเกรดเดียวกัน B ทุกคนยิ้มแบบเดียวกัน')]);
 await sayT([L('The Even Fields. Nobody\'s better. Nobody\'s worse.','Even Fields ไม่มีใครดีกว่า ไม่มีใครแย่กว่า'),L('Sounds nice. Doesn\'t it?','ฟังดูดีนะ ใช่ไหม?')]);KD.lock=false;KD.save()}
KD.startCh4=startCh4;KD.ch4={fenceScene};
/* quest */
const _qm=KD.questMore;KD.questMore=s=>{if(s.ch!==4)return _qm?_qm(s):null;const f=s.flags;
 if(!f.c4_harvest)return ['fields',12,13,'Farmer Gren is starting the harvest.','ลุงเกรนกำลังเริ่มเก็บเกี่ยว'];if(!f.c4_refused&&!f.c4_uneven)return ['fields',6,5,'A card in the scarecrow field, north-west.','การ์ดในทุ่งหุ่นไล่กา ตะวันตกเฉียงเหนือ'];
 if(!f.c4_oat)return ['fields',22,13,'Someone stopped in the middle of her row, east side.','มีคนหยุดกลางแถวนา ฝั่งตะวันออก'];if(!f.c4_quarrel)return ['fields',16,12,'An argument at the water pump.','มีเรื่องที่ปั๊มน้ำ'];
 if(!f.c4_saeng)return ['fields',24,4,'Someone is still in the north-east field from last night.','ยังมีคนอยู่ในนาฝั่งตะวันออกเฉียงเหนือตั้งแต่เมื่อคืน'];if(!f.c4_fire)return ['fields',20,6,'Smoke, north-east.','ควัน ทางตะวันออกเฉียงเหนือ'];
 if(!f.c4_boss)return ['yard',7,4,'The threshing yard, north end of the middle path.','ลานนวดข้าว สุดทางเดินกลางด้านเหนือ'];if(!f.c4_uneven)return ['fields',6,5,'Go back for the card that said no.','กลับไปหาการ์ดที่ปฏิเสธ'];
 if(!f.c4_done)return ['fields',14,20,'South edge of the fields.','ขอบทุ่งด้านใต้'];return null};
/* title */
const _title=KD.title;
KD.title=()=>{const has=KD.load();if(!has||!has.flags.c3_done)return _title();const open=KD.lateOpen(),ch=has.ch||3,started=ch>=4;
 const label=has.flags.c6_done?L('The story is complete','จบเรื่องแล้ว'):ch>=6?L('Chapter 6 · The Crown','บทที่ 6 · The Crown'):ch>=5?L('Chapter 5 · The Archive','บทที่ 5 · The Archive'):ch>=4?L('Chapter 4 · The Even Fields','บทที่ 4 · The Even Fields'):'Chapter 1–3 ✓';
 const nextFn=has.flags.c6_done?null:has.flags.c5_done?(ch>=6?'resume':'s6'):has.flags.c4_done?(ch>=5?'resume':'s5'):(started?'resume':'s4');
 KD.scene(`<div style="margin:auto;text-align:center;max-width:320px"><p style="color:#a8a29e;font-size:12px;letter-spacing:.25em">PCM Game · RPG</p><h2 style="margin:8px 0 2px;font-size:24px">The Other Side of the Card</h2><p style="color:#d6d3d1;margin:0 0 18px">${label}</p>
  ${!open?`<p style="font-size:13.5px">${L('Chapters 4–6 open Thursday 10 Dec, 00:00.','บทที่ 4–6 เปิด พฤหัสฯ 10 ธ.ค. 00:00')}</p>`:nextFn?`<button class="kd-btn pri" id="kdC4">▶ ${nextFn==='resume'?L('Continue','เล่นต่อ'):L('Start the next chapter','เริ่มบทถัดไป')}</button>`:''}${KD.endingsLine?KD.endingsLine():''}
  <button class="kd-btn" id="kdNew" style="text-align:center">${L('Restart chapter 1 (delete save)','เริ่มบทที่ 1 ใหม่ (ลบเซฟ)')}</button><button class="kd-btn" id="kdQ" style="text-align:center">${L('Back to PCM Game','กลับไปที่ PCM Game')}</button></div>`);
 const b=document.getElementById('kdC4');if(b)b.onclick=()=>{KD.st=has;if(nextFn==='resume')KD.resume();else if(nextFn==='s4')startCh4();else if(nextFn==='s5')KD.startCh5();else KD.startCh6()};
 const nb=document.getElementById('kdNew');nb.onclick=()=>{if(!nb.dataset.c){nb.dataset.c=1;nb.textContent=L('Tap again to delete','แตะอีกครั้งเพื่อลบเซฟ');return}try{localStorage.removeItem('kd1')}catch(e){}_title()};document.getElementById('kdQ').onclick=()=>KD.close()};
})();
/* ---------- Kardia: chapter 5 · The Archive (beta) ---------- */
(function(){
const KD=window.KD,esc=KD.esc,W8=KD.W8,nm=KD.nm,{px}=KD.spr,T=16,r=Math.random;const L=(en,th)=>KD.L?KD.L(en,th):th;
const F=()=>KD.st.flags,TALLY={k:'fox'},sayT=l=>KD.say('Tally',l,TALLY);
const P=n=>RGP.find(q=>q.name===n),face=n=>{const p=P(n);return p?{img:p.img}:{k:'villager'}};
const PAPER={hair:'#e7e3d8',body:'#d6d0c0',dark:'#a8a290',skin:'#efe9da'};
Object.assign(KD.TL,{
 'i':{d:(c,x,y)=>{px(c,x,y,T,T,'#4a3f36');px(c,x,y,T,1,'#3a312a');px(c,x,y,1,T,'#3a312a');if(r()<.25)px(c,x+Math.floor(r()*12),y+Math.floor(r()*12),3,2,'#e7e3d8')},enc:1},
 'l':{s:1,d:(c,x,y)=>{px(c,x,y,T,T,'#3a2a1c');for(let k=0;k<3;k++){px(c,x+1,y+1+k*5,14,1,'#5b3a1e');for(let j=0;j<6;j++)px(c,x+2+j*2,y+2+k*5,1,3,['#d6d0c0','#c9c2b2','#a8322a','#e7e3d8'][(j+k)%4])}}},
 'S':{s:1,d:(c,x,y)=>{px(c,x,y,T,T,'#2b2a2e');px(c,x+2,y+3,12,11,'#3a3836');px(c,x+4,y+7,8,5,'#e8762a');if(r()<.6)px(c,x+6,y+8,4,3,'#f6c66b')}},
 'J':{d:(c,x,y)=>{px(c,x,y,T,T,'#2e2a28');for(let i=0;i<5;i++)px(c,x+Math.floor(r()*14),y+Math.floor(r()*14),2,1,'#5a5452')},enc:0}});
function grid(w,h,ch){return [...Array(h)].map(()=>Array(w).fill(ch))}
function R(g,x0,y0,x1,y1,ch){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(g[y]&&g[y][x]!==undefined)g[y][x]=ch}
function S(g,x,y,ch){if(g[y]&&g[y][x]!==undefined)g[y][x]=ch}
function stacks(){const g=grid(26,22,'w');R(g,1,1,24,20,'i');S(g,13,21,'i');S(g,13,0,'i');
 for(let x=3;x<=22;x+=3){if(x===12||x===15)continue;R(g,x,11,x,17,'l')}for(let x=15;x<=23;x+=2)R(g,x,2,x,7,'l');
 R(g,1,1,8,8,'J');R(g,1,9,8,9,'w');S(g,5,9,'J');R(g,9,1,9,8,'w');S(g,9,5,'J');
 [[2,19],[4,19],[6,19],[8,19]].forEach(([x,y])=>S(g,x,y,'S'));R(g,11,9,15,9,'U');S(g,13,9,'i');return g}
function hall(){const g=grid(15,13,'w');R(g,1,1,13,11,'o');S(g,7,12,'o');S(g,7,0,'E');for(let y=6;y<=10;y+=2)for(let x=2;x<=12;x+=2)if(x!==6&&x!==8)S(g,x,y,'A');return g}
const _xm=KD.extraMaps;KD.extraMaps=mk=>{if(_xm)_xm(mk);mk('stacks','The Archive',stacks(),{enc:[['archivist'],['inkling','inkling'],['stamp'],['archivist','inkling']],rate:[12,20],dark:{x0:0,x1:25},tint:()=>F().c5_sheet?'rgba(120,10,18,.10)':'rgba(30,20,10,.18)'});mk('hall','The Great Exam Hall',hall(),{enc:[]})};
Object.assign(KD.EN,{archivist:{n:'Archivist',hp:150,atk:22,def:12,spd:9,exp:40,coin:14},inkling:{n:'Inkling',hp:100,atk:20,def:7,spd:14,exp:30,coin:10},stamp:{n:'Stamp Golem',hp:205,atk:26,def:14,spd:5,exp:48,coin:16},
 proctor:{n:'The Proctor',hp:1700,atk:27,def:12,spd:10,exp:440,coin:260,boss:1}});
KD.ENDRAW=Object.assign(KD.ENDRAW||{},{
 archivist:(c,x,y,t,e,i)=>{const b=Math.sin(t*2+i)*2;c.fillStyle='#e7e3d8';c.fillRect(x-9,y-36+b,18,30);c.fillStyle='#c9c2b2';for(let k=0;k<5;k++)c.fillRect(x-7,y-32+k*5+b,14,1);c.fillStyle='#222';c.fillRect(x-4,y-30+b,2,2);c.fillRect(x+2,y-30+b,2,2);c.fillStyle='#a8322a';c.fillRect(x+9,y-22+b,4,10)},
 inkling:(c,x,y,t,e,i)=>{const b=Math.sin(t*5+i)*3;c.fillStyle='#5a0d14';c.beginPath();c.ellipse(x,y-12,14+b,10-b/2,0,0,7);c.fill();c.fillStyle='#f4f1e8';c.fillRect(x-5,y-15,3,3);c.fillRect(x+3,y-15,3,3);c.fillStyle='rgba(120,10,18,.6)';c.fillRect(x-16,y-2,32,2)},
 stamp:(c,x,y,t,e,i)=>{const b=Math.abs(Math.sin(t*2))*6;c.fillStyle='#5b3a1e';c.fillRect(x-6,y-48-b,12,22);c.fillStyle='#3a2a1c';c.fillRect(x-14,y-28-b,28,12);c.fillStyle='#a8322a';c.fillRect(x-16,y-16-b,32,6);c.fillStyle='rgba(168,50,42,.6)';c.fillRect(x-16,y-4,32,3)},
 proctor:(c,x,y,t,e,i)=>{c.save();c.translate(x,y);c.scale(2,2);px(c,-8,-34,16,30,'#2b2a2e');px(c,-10,-12,20,8,'#2b2a2e');px(c,-5,-44,10,10,'#c9a227');const s=(t*.5)%1;px(c,-3,-42,6,3*(1-s),'#e8d9a0');px(c,-3,-37+3*s,6,3*s,'#e8d9a0');px(c,8,-30,3,16,'#2b2a2e');px(c,9,-14,2,6,'#a8322a');c.restore()}});
KD.ENAI=Object.assign(KD.ENAI||{},{
 archivist:(E,tg,P2,{hit})=>{if(Math.random()<.35){tg.st.md=2;return `${E.name}: "${L('Filed under: unremarkable.','จัดเข้าแฟ้ม: ธรรมดา')}" · ${tg.short} ${L('stats down','ค่าพลังลด')}`}return `${E.name} · `+hit(E,tg,E.atk*1.5)},
 inkling:(E,tg,P2,{hit})=>`${E.name} · `+hit(E,tg,E.atk*1.4),
 stamp:(E,tg,P2,{hit})=>`${E.name} ${L('stamps','ประทับ')} · `+hit(E,tg,E.atk*1.9),
 proctor:(E,tg,P2,{hit,B,mkEnemy})=>{E.turn=(E.turn||0)+1;if(E.hp<E.mhp*.5&&!E.summon){E.summon=1;B.en.push(mkEnemy('archivist',B.en.length),mkEnemy('inkling',B.en.length+1));return `"${L('Invigilators, please.','ผู้คุมสอบ เข้ามา')}"`}
  const c=E.turn%4;if(c===1){P2.forEach(x=>x.st.md=1);return `⌛ ${L('"Pens down." Everyone\'s stats drop.','"วางปากกา" ค่าพลังทุกคนลด')}`}
  if(c===2){const t2=P2.slice().sort((a,b)=>b.atk-a.atk)[0];t2.st.tag='worth';t2.st.tagT=1;return `⌛ "${L('Talking during the exam.','คุยกันในห้องสอบ')}" · ${t2.short} ${L('skips a turn','ข้ามเทิร์น')}`}
  if(c===3)return `✒️ ${L('Red pen sweep','ปากกาแดงกวาด')} · `+P2.map(x=>hit(E,x,E.atk*1.0)).join(' · ');return `✒️ "${L('See me.','มาพบครู')}" · `+hit(E,tg,E.atk*2.2)}});
KD.RULE=Object.assign(KD.RULE||{},{proctor:(A,D,B)=>{const s=KD.st,pa=B&&B.pa||[];if(A===pa[0])return .5;const rc=(s.recalls||[]).find(x=>x.n===A.name);return rc&&rc.score>=3?1.6:.9}});
const _rh=KD.RULEHINT;try{Object.defineProperty(KD,'RULEHINT',{value:new Proxy({},{get:(t,k)=>k==='proctor'?L('⌛ "A remembered person can\'t be marked." Friends you Recalled well hit ×1.6. You, holding the pen, barely hurt it (×0.5).','⌛ "คนที่ถูกจดจำ ให้คะแนนไม่ได้" · เพื่อนที่คุณ Recall ได้ดีตีแรง ×1.6 · ตัวคุณเองที่ถือปากกา ตีแทบไม่เข้า (×0.5)'):_rh[k],has:(t,k)=>k==='proctor'||(k in _rh)}),writable:true,configurable:true})}catch(e){}
/* cases */
const CO={sj:'ER',who:L('Archivist Quire, 40','ผู้จดบันทึกไควร์ 40 ปี'),cc:'ปวดหัว คลื่นไส้ สับสน ล้มที่ห้องเตาเผาถ่าน · เพื่อนร่วมงานอีกสามคนก็ปวดหัว',
 H:[['ใครมีอาการแบบนี้อีก?','ทุกคนที่ทำงานในห้องเตาปวดหัว ออกไปข้างนอกแล้วดีขึ้น',1],['อาการเป็นมานานแค่ไหน?','สองสามวัน แย่ลงช่วงฤดูหนาวที่ปิดหน้าต่าง',1],['ระบายอากาศดีไหม?','ปิดหมดเพื่อกันความชื้นให้แฟ้ม',1],['มีไข้ไหม?','ไม่มี',0],['กินยาอะไรอยู่?','ไม่มี',0],['สูบบุหรี่ไหม?','ไม่สูบ',0]],
 pe:'GCS 14 สับสนเล็กน้อย · ปวดหัว · PR 108 · BP 128/80 · RR 22 · SpO₂ 99% (pulse oximeter) · ผิวไม่เขียว',
 T:[['COHb (co-oximetry)','28%',1],['CT brain','ปกติ',0],['CBC','ปกติ',0],['Blood glucose','102 mg/dL',0]],
 D:[['Carbon monoxide poisoning',1],['Migraine',0],['Viral meningitis',0],['Anxiety',0]],
 M:[['O₂ 100% ทาง non-rebreather mask ทันที · ย้ายทุกคนออกจากห้อง · พิจารณา hyperbaric oxygen ในรายรุนแรง (หมดสติ อาการทางระบบประสาท ตั้งครรภ์)',1],['เชื่อค่า SpO₂ 99% แล้วให้กลับไปทำงาน',0],['ให้ยาแก้ปวดแล้วนอนพักในห้องเดิม',0],['ให้ O₂ cannula 2 L/min',0]],
 k:'<b>CO poisoning:</b> ปวดหัว คลื่นไส้ สับสน เป็นหลายคนในที่เดียวกัน · <b>pulse oximeter อ่านปกติได้</b> ต้องวัด COHb ด้วย co-oximetry · O₂ 100% ทันที · พิจารณา hyperbaric oxygen ในรายรุนแรง',
 src:'ACEP Clinical Policy: Carbon Monoxide Poisoning (2017)',cx:'CO poisoning'};
const GIB={sj:'Med',who:L('Head Archivist Folio, 55','หัวหน้าผู้จดบันทึกโฟลิโอ 55 ปี'),cc:'อาเจียนเป็นเลือดหลังเคาน์เตอร์ หน้ามืด',
 H:[['กินยาอะไรอยู่?','ยาแก้ปวดกลุ่ม NSAID ทุกวันหลายสัปดาห์ เพราะปวดหลังจากยกแฟ้ม',1],['อาเจียนเป็นอะไร?','เลือดแดงปนก้อนคล้ำ สองครั้ง',1],['อุจจาระเป็นยังไง?','ดำเหนียวตั้งแต่เมื่อวาน',1],['ดื่มเหล้าไหม?','ไม่ดื่ม',0],['เคยผ่าตัดไหม?','ไม่เคย',0],['แพ้ยาไหม?','ไม่แพ้',0]],
 pe:'ซีด เหงื่อออก · PR 118 · BP 92/60 · ท้องกดเจ็บลิ้นปี่เล็กน้อย · ไม่มีอาการของตับแข็ง',
 T:[['CBC + BUN/Cr + Glasgow-Blatchford','Hb 7.8 · BUN สูง · GBS 12 (เสี่ยงสูง)',1],['CT abdomen','ยังไม่จำเป็นเป็นอย่างแรก',0],['Lipase','ปกติ',0],['Troponin','ปกติ',0]],
 D:[['Acute upper GI bleeding (น่าจะเป็น peptic ulcer จาก NSAID)',1],['Variceal bleeding',0],['Acute pancreatitis',0],['Myocardial infarction',0]],
 M:[['IV เส้นใหญ่ 2 เส้น · resuscitate · ให้เลือดแบบจำกัด (Hb < 7, หรือสูงกว่านี้ถ้ามีโรคหัวใจ) · IV PPI · ส่องกล้องภายใน 24 ชม. · หยุด NSAID',1],['ให้กลับบ้านพร้อมยาลดกรด',0],['ให้เลือดจนได้ Hb 12',0],['ให้ NSAID ต่อเพราะยังปวดหลัง',0]],
 k:'<b>Upper GI bleed:</b> resuscitate ก่อน · Glasgow-Blatchford ช่วยแบ่งความเสี่ยง · ให้เลือดแบบจำกัด (Hb เป้าราว 7 g/dL, สูงกว่าถ้ามีโรคหัวใจ) · IV PPI · <b>endoscopy ภายใน 24 ชม.</b> · หยุด NSAID',
 src:'ACG Clinical Guideline: Upper GI and Ulcer Bleeding (2021)',cx:'Upper GI bleed'};
Object.assign(KD.CODEX,{co:{t:'Carbon monoxide poisoning',b:CO.k,ref:CO.src},gib:{t:'Acute upper GI bleed',b:GIB.k,ref:GIB.src}});
/* Return the File mini-game */
async function returnFile(){const pool=PEOPLE.filter(p=>!p.npc&&!p.kb&&p.img);let sc=0;
 const SEEN=[['Stays late so others can leave on time.','อยู่ดึกเพื่อให้คนอื่นได้กลับตรงเวลา'],['Remembers everyone\'s allergies.','จำได้ว่าใครแพ้อะไรบ้าง'],['Laughs at their own jokes before the punchline.','หัวเราะมุกตัวเองก่อนเล่าจบ'],['Walks the long way home with a friend who\'s scared of the dark.','เดินอ้อมกลับบ้านเป็นเพื่อนคนที่กลัวความมืด'],['Learns everyone\'s name in a week.','จำชื่อทุกคนได้ในอาทิตย์เดียว']];
 for(let round=0;round<3;round++){const p=pool[Math.floor(r()*pool.length)],good=SEEN[Math.floor(r()*SEEN.length)],g1=`Rank ${10+Math.floor(r()*40)} · ${L('Score','คะแนน')} ${50+Math.floor(r()*40)}/100`,g2=`${L('Grade','เกรด')} ${'ABCD'[Math.floor(r()*4)]} · ${L('Attendance','การเข้าเรียน')} ${80+Math.floor(r()*20)}%`;
  await KD.say('Folio',[L(`"File to return: ${KD.nm(p)}. Which of these is them?"`,`"แฟ้มที่ต้องคืน: ${KD.nm(p)} ใบไหนคือตัวเขา?"`)],{img:p.img});
  const v=await KD.choose('Folio',L('Which file describes the person?','แฟ้มไหนบอกว่าเขาเป็นคนยังไง?'),KD.shuffle([[L(good[0],good[1]),1],[g1,0],[g2,0]]));if(v)sc++;
  await KD.say('Folio',[v?L('"Yes. That\'s them."','"ใช่ นั่นแหละตัวเขา"'):L('"Accurate. But that\'s a number, not a person."','"ถูกต้องนะ แต่นั่นคือตัวเลข ไม่ใช่คน"')],{k:'villager'})}
 KD.st.coins+=sc*6;if(sc===3){KD.st.inv.juice=(KD.st.inv.juice||0)+1}await KD.say('Folio',[L(`"${sc}/3 returned properly. +${sc*6} coins."`,`"คืนถูกคน ${sc}/3 · +${sc*6} เหรียญ"`)],{k:'villager'});return sc}
/* events */
const _se=KD.storyEvents;
KD.storyEvents=()=>{const ev=_se();const f=()=>F();ev.stacks={ev:[],exits:[]};ev.hall={ev:[],exits:[]};const E=ev.stacks.ev;
 E.push({id:'c5tally',kind:'fox',x:12,y:20,show:()=>!f().c5_sheet,talk:async()=>sayT([f().c5_co?L('…I\'m not counting anything. I keep losing my place.','…เราไม่ได้นับอะไรเลย นับแล้วหลงตลอด'):L('The furnaces, south-west. Somebody\'s coughing down there.','เตาเผา ตะวันตกเฉียงใต้ มีคนไออยู่ข้างล่าง')])});
 E.push({id:'explain',x:13,y:15,solid:false,show:()=>!f().c5_explain,touch:async()=>explainScene()});
 E.push({id:'quire',kind:'npc',x:5,y:17,look:PAPER,show:()=>!f().c5_co,talk:async()=>coScene()});
 E.push({id:'ruin',x:4,y:4,solid:false,show:()=>f().c5_co&&!f().c5_ruin,touch:async()=>ruinScene()});
 E.push({id:'folio',kind:'npc',x:13,y:8,fixed:1,dir:'d',look:PAPER,talk:async()=>{if(f().c5_ruin&&!f().c5_gi)return giScene();if(f().c5_gi){const dd=new Date().toDateString();if(f().rfD!==dd){f().rfD=dd;f().rfN=0}const v=await KD.choose('Folio',L(`"Help me return a few files to the right people?" (${f().rfN||0}/3 today)`,`"ช่วยคืนแฟ้มให้ถูกคนหน่อยไหม?" (วันนี้ ${f().rfN||0}/3)`),[[L('Help','ช่วย'),1],[L('Not now','ไว้ก่อน'),0]],{k:'villager'});if(!v)return;if((f().rfN||0)>=3){await KD.say('Folio',[L('"That\'s enough for today. My back thanks you."','"วันนี้พอแล้ว หลังฉันขอบคุณเธอ"')],{k:'villager'});return}f().rfN=(f().rfN||0)+1;await returnFile();KD.save();return}
  await KD.say('Folio',[L('"Records protect people. A file that says \'allergic to penicillin\' saves a life."','"บันทึกช่วยปกป้องคน แฟ้มที่เขียนว่า \'แพ้เพนิซิลลิน\' ช่วยชีวิตคนได้"'),L('"A file that says \'C minus\'… I never knew what that one was for."','"แฟ้มที่เขียนว่า \'C ลบ\'… ฉันไม่เคยรู้ว่ามันมีไว้ทำไม"')],{k:'villager'})}});
 E.push({id:'myfile',x:23,y:4,draw:()=>{},show:()=>f().c5_gi&&!f().c5_file,talk:async()=>fileScene()});
 E.push({id:'sheet',kind:'shard',x:24,y:1,solid:false,show:()=>f().c5_file&&!f().c5_sheet,touch:async()=>sheetScene()});
 ev.stacks.exits.push({x:13,y:0,to:'hall',tx:7,ty:11,dir:'u',cond:()=>f().c5_sheet,no:()=>KD.say('',[L('The great exam hall. The doors are locked. You hear a clock ticking inside.','ห้องสอบใหญ่ ประตูล็อกอยู่ ได้ยินเสียงนาฬิกาเดินข้างใน')])});
 ev.hall.ev.push({id:'proc',kind:'npc',x:7,y:3,fixed:1,look:{hair:'#c9a227',body:'#2b2a2e',dark:'#1c1917'},show:()=>!f().c5_boss,talk:async()=>bossScene()});
 ev.hall.ev.push({id:'folio2',kind:'npc',x:5,y:4,look:PAPER,show:()=>f().c5_boss&&!f().c5_archive,talk:async()=>archiveScene()});
 ev.hall.exits.push({x:7,y:0,to:'hall',tx:7,ty:1,dir:'u',cond:()=>f().c5_archive,no:()=>KD.say('',[L('A door marked OFFICE OF THE GRADER. Not yet.','ประตูเขียนว่า OFFICE OF THE GRADER ยังไม่ใช่ตอนนี้')]),after:async()=>{if(!f().c5_done)await endScene()}});
 ev.hall.exits.push({x:7,y:12,to:'stacks',tx:13,ty:1,dir:'d'});
 return ev};
/* scenes */
async function explainScene(){const s=KD.st,f=F();KD.F.held=null;f.c5_explain=1;const a=s.c2_angry&&s.party.some(m=>m.name===s.c2_angry)?s.c2_angry:null;
 if(a){await KD.say(nm(P(a)),[L('Wait.','เดี๋ยว'),L('Back at the lighthouse, I said "You." I know why now.','ที่ประภาคาร เราพูดว่า "นาย" ตอนนี้รู้แล้วว่าทำไม'),L('My grade sheet. The one that froze me. It was in handwriting I knew.','ใบเกรดของเรา ใบที่แช่แข็งเรา มันเป็นลายมือที่เรารู้จัก'),L('Yours.','ของนาย'),L('…I don\'t know if the Grader forged it. I don\'t know anything. I just wanted you to know I saw it.','…เราไม่รู้ว่า Grader ปลอมมันหรือเปล่า เราไม่รู้อะไรเลย แค่อยากให้นายรู้ว่าเราเห็น')],face(a));
  const v=await KD.choose(nm(P(a)),L('"Say something."','"พูดอะไรหน่อยสิ"'),[[L('"…I don\'t know either. I\'m scared of the answer."','"…เราก็ไม่รู้ และกลัวคำตอบ"'),-1],[L('"It must be forged."','"ต้องเป็นของปลอมแน่"'),1]],face(a));s.judg=Math.max(0,(s.judg||0)+v)}
 else await KD.say('',[L('Somewhere in the stacks, two Archivists whisper: "…the handwriting on the freezing orders. Have you seen it? It\'s always the same."','ที่ไหนสักแห่งระหว่างชั้น ผู้จดบันทึกสองคนกระซิบ: "…ลายมือบนคำสั่งแช่แข็ง เห็นไหม มันเหมือนกันทุกใบ"')]);
 await sayT([L('…Let\'s keep going. Please.','…ไปต่อกันเถอะ นะ')]);KD.save()}
async function coScene(){const f=F();await KD.say('',[L('In the furnace hall, an Archivist is slumped against the coal bin. Two more sit nearby, holding their heads.','ในห้องเตาเผา ผู้จดบันทึกคนหนึ่งฟุบอยู่ข้างถังถ่าน อีกสองคนนั่งกุมหัวอยู่ใกล้ๆ')]);
 const sc=await KD.caseRun(CO);f.c5_co=1;KD.st.codex.co=1;KD.addColour('stacks',.08,[5,17,3]);
 await KD.say('Quire',[sc>=3?L('"Oxygen… the headache\'s going. The windows were shut to protect the paper."','"ออกซิเจน… ปวดหัวหายแล้ว เราปิดหน้าต่างเพื่อกันกระดาษชื้น"'):L('"Thank you. We\'ll open a window."','"ขอบคุณ เราจะเปิดหน้าต่าง"'),L('"There\'s a burned room north-west. We don\'t go there. Something still talks in it."','"มีห้องไหม้อยู่ตะวันตกเฉียงเหนือ เราไม่เข้าไป ยังมีอะไรพูดอยู่ข้างใน"')],{k:'villager'});KD.save()}
async function ruinScene(){const f=F();KD.F.held=null;await KD.say('',[L('A reading room, burned to the beams. Ash everywhere. It is very quiet.','ห้องอ่านหนังสือที่ไหม้จนเหลือแต่คาน ขี้เถ้าเต็มไปหมด เงียบมาก')]);
 await KD.say(L('A voice in the ash','เสียงในขี้เถ้า'),[L('"Coloured one. You came down after all."','"คนมีสี สุดท้ายก็ลงมาจนได้"'),L('"We Witnesses did not lose to the Grader. People chose numbers."','"พวก Witness ไม่ได้แพ้ Grader ผู้คนเลือกตัวเลขเอง"'),L('"Seeing each other was too slow. Too frightening. A number never surprises you."','"การมองกันและกันมันช้าเกินไป น่ากลัวเกินไป ตัวเลขไม่เคยทำให้ใครประหลาดใจ"'),L('"The last of us stopped looking, and started marking. We never learned their name."','"Witness คนสุดท้ายเลิกมอง แล้วเริ่มให้คะแนน เราไม่เคยรู้ชื่อเขาเลย"')],{k:'voice'});
 await KD.say('',[L('On the one wall still standing: a mural of a Witness with a pen, half scraped away.','บนกำแพงที่ยังเหลืออยู่: ภาพ Witness ถือปากกา ถูกขูดออกไปครึ่งหนึ่ง')]);f.c5_ruin=1;KD.addColour('stacks',.06,[4,4,3]);
 await KD.say('',[L('At the front desk, someone has collapsed.','ที่เคาน์เตอร์หน้า มีคนล้มอยู่')]);KD.save()}
async function giScene(){const f=F();await KD.say('',[L('Head Archivist Folio is on the floor behind the counter, pale, a bucket of red beside him.','หัวหน้าผู้จดบันทึกโฟลิโอล้มอยู่หลังเคาน์เตอร์ หน้าซีด ถังข้างตัวมีสีแดง')]);
 const sc=await KD.caseRun(GIB);f.c5_gi=1;KD.st.codex.gib=1;KD.addColour('stacks',.08,[13,8,3]);
 await KD.say('Folio',[sc>=3?L('"…The tablets for my back. I had no idea. Thank you."','"…ยาแก้ปวดหลังนั่นเอง ฉันไม่รู้เลย ขอบคุณ"'):L('"Thank you. I\'ll rest."','"ขอบคุณ ฉันจะพัก"'),L('"You\'re the coloured one. There is a file for you, you know. Top shelf, east wall."','"เธอคือคนมีสีสินะ มีแฟ้มของเธออยู่นะ ชั้นบนสุด ผนังตะวันออก"'),L('"It has no name on it. Only your crest."','"ไม่มีชื่อบนนั้น มีแค่ตราของเธอ"')],{k:'villager'});KD.save()}
async function fileScene(){const f=F();KD.F.held=null;await KD.say('',[L('A shelf with no name. Just the shape of your crest, burned into the wood.','ชั้นที่ไม่มีชื่อ มีแค่รูปตราของคุณ ประทับไหม้ลงในเนื้อไม้'),L('Inside: report cards. Dozens of them. Years of them.','ข้างใน: สมุดพก หลายสิบเล่ม หลายปี')]);
 await KD.say(L('Report cards','สมุดพก'),[L('"Rank 2. Could do better."','"อันดับ 2 ทำได้ดีกว่านี้"'),L('"Excellent, but anxious."','"ดีเยี่ยม แต่วิตกกังวล"'),L('"Compared with the others: satisfactory."','"เมื่อเทียบกับคนอื่น: พอใช้"'),L('"Why not first?"','"ทำไมไม่ได้ที่หนึ่ง?"')],{k:'card'});
 await KD.say('',[L('You feel sick reading them, and you can\'t say why.','คุณรู้สึกคลื่นไส้ตอนอ่าน และบอกไม่ได้ว่าทำไม'),L('Under the last card, a note in a child\'s handwriting: "if I grade them first, they can\'t grade me."','ใต้สมุดเล่มสุดท้าย มีโน้ตลายมือเด็ก: "ถ้าเราให้คะแนนพวกเขาก่อน พวกเขาก็ให้คะแนนเราไม่ได้"')]);
 f.c5_file=1;KD.st.fade=Math.min(.7,(KD.st.fade||0)+.1);await sayT([L('…There\'s a drawer under it. The deepest one.','…มีลิ้นชักอยู่ข้างใต้ อันที่ลึกที่สุด')]);KD.save()}
async function sheetScene(){const f=F();KD.F.held=null;if(KD.rainBurst)KD.rainBurst(4);
 await KD.say('',[L('Sheet 0001. The first grade ever given in Kardia.','แผ่นที่ 0001 คะแนนแรกที่เคยให้ใน Kardia'),L('One corner is torn away, in the shape of a small fox.','มุมหนึ่งถูกฉีกออก เป็นรูปจิ้งจอกตัวเล็ก'),L('Beside the tear, in neat red ink: "Well done. I see you."','ข้างรอยฉีก หมึกแดงเรียบร้อย: "เก่งมาก เราเห็นนะ"')]);
 await KD.say('',[L('Every drip from the ceiling stops at once.','หยดหมึกจากเพดานหยุดพร้อมกันทุกหยด'),L('Tally walks to the sheet. It fits the gap exactly. The ink matches.','แทลลี่เดินไปที่แผ่นกระดาษ มันพอดีกับช่องว่างเป๊ะ หมึกเป็นสีเดียวกัน')]);
 await sayT([L('…','…'),L('I know this handwriting.','เรารู้จักลายมือนี้')]);await KD.say('',[L('Tally looks at your hand for a long time.','แทลลี่มองมือคุณอยู่นาน')]);
 await sayT([L('…Did you fold me?','…นายเป็นคนพับเราใช่ไหม?')]);
 const v=await KD.choose('Tally',L('"Did you?"','"ใช่ไหม?"'),[[L('"I don\'t remember."','"เราจำไม่ได้"'),0],[L('"…Maybe. I\'m sorry."','"…อาจจะ ขอโทษนะ"'),-1]],TALLY);KD.st.judg=Math.max(0,(KD.st.judg||0)+v);
 await sayT([v<0?L('Don\'t be sorry. "I see you." That\'s a nice thing to write.','ไม่ต้องขอโทษ "เราเห็นนะ" มันเป็นคำที่ดีนะ'):L('Okay. Okay. Me neither.','โอเค โอเค เราก็จำไม่ได้'),L('The exam hall is open now. I heard the lock.','ห้องสอบเปิดแล้ว เราได้ยินเสียงกุญแจ')]);f.c5_sheet=1;KD.save()}
async function bossScene(){const f=F();await KD.say('The Proctor',[L('A tall robed examiner. An hourglass for a face, a red pen for a hand.','ผู้คุมสอบตัวสูงในชุดคลุม ใบหน้าเป็นนาฬิกาทราย มือเป็นปากกาแดง'),L('"Every exam in Kardia passed through this hall. I have marked them all."','"ข้อสอบทุกฉบับใน Kardia ผ่านห้องนี้ ข้าตรวจมาหมดแล้ว"'),L('"No one has ever marked me. Sit down. Begin."','"ไม่เคยมีใครตรวจข้า นั่งลง เริ่มได้"')],{k:'assessor'});
 await KD.battle(['proctor'],{intro:L('The Proctor turns over the hourglass.','The Proctor พลิกนาฬิกาทราย')});f.c5_boss=1;
 await KD.say('The Proctor',[L('The Proctor raises its red pen toward you, to mark you, and stops.','The Proctor ยกปากกาแดงมาที่คุณ จะให้คะแนน แล้วหยุด'),L('"…I cannot mark the one who holds the pen."','"…ข้าให้คะแนนคนที่ถือปากกาไม่ได้"')],{k:'assessor'});
 await KD.say('',[L('The hourglass cracks. The sand runs out all at once.','นาฬิกาทรายแตก ทรายไหลออกหมดในทีเดียว')]);KD.addColour('hall',.3,[7,3,5]);KD.save()}
async function archiveScene(){const f=F();await KD.say('Folio',[L('"It\'s over, then. The Archive is yours to decide."','"จบแล้วสินะ แฟ้มทั้งหมดอยู่ที่เธอตัดสินใจ"'),L('"Burn it, and no one is graded again. No one has records again either. Allergies. Surgeries. Who has dengue."','"เผามัน แล้วจะไม่มีใครถูกให้คะแนนอีก แต่ก็ไม่มีใครมีบันทึกอีกเช่นกัน ประวัติแพ้ยา การผ่าตัด ใครเคยเป็นไข้เลือดออก"')],{k:'villager'});
 const v=await KD.choose(L('The Archive','หอจดหมายเหตุ'),L('What happens to the files?','จะทำอะไรกับแฟ้มทั้งหมด?'),[[L('Burn it all.','เผาทิ้งทั้งหมด'),'burn'],[L('Return every file to its owner.','คืนแฟ้มให้เจ้าของทุกคน'),'return'],[L('Keep the Archive, strike out every grade.','เก็บไว้ แต่ขีดฆ่าเกรดทั้งหมด'),'strike']]);f.c5_archiveC=v;f.c5_archive=1;
 if(v==='burn')KD.st.judg=Math.max(0,(KD.st.judg||0)-1);
 await KD.say('',[v==='burn'?L('The stacks burn for a day. Folio watches with his hands folded. Somewhere, a doctor will one day wish a file still existed.','ชั้นแฟ้มไหม้อยู่หนึ่งวัน โฟลิโอยืนดูมือประสานกัน สักวันหนึ่ง จะมีหมอที่อยากให้แฟ้มสักแฟ้มยังอยู่'):v==='return'?L('It will take years. Archivists start walking out with armfuls of files, one name at a time.','มันจะใช้เวลาหลายปี ผู้จดบันทึกเริ่มเดินออกไปพร้อมแฟ้มเต็มแขน ทีละชื่อ'):L('Red lines through every grade. The allergies stay. The surgeries stay. "C minus" is gone. Folio smiles for the first time.','เส้นแดงขีดทับทุกเกรด ประวัติแพ้ยายังอยู่ การผ่าตัดยังอยู่ "C ลบ" หายไป โฟลิโอยิ้มเป็นครั้งแรก')]);
 await KD.say('',[L('Behind the Proctor\'s desk: a door marked OFFICE OF THE GRADER.','หลังโต๊ะของ Proctor: ประตูเขียนว่า OFFICE OF THE GRADER')]);KD.save()}
async function endScene(){const f=F();KD.F.held=null;await KD.say('',[L('The keyhole is the shape of the crest.','รูกุญแจเป็นรูปตรา'),L('Your hand fits.','มือคุณพอดี')]);
 await KD.say('???',[L('"Welcome home."','"ยินดีต้อนรับกลับบ้าน"')],{k:'voice'});f.c5_done=1;KD.save();await KD.fade(1,900);await KD.playCut('c5out');endCard()}
function endCard(){const s=KD.st;KD.scene(`<div style="margin:auto;text-align:center;max-width:340px"><p style="color:#a8a29e;font-size:12px;letter-spacing:.2em">CHAPTER 5 COMPLETE</p><h2 style="margin:6px 0 4px">The Archive</h2><p style="font-size:13.5px;color:#d6d3d1">party ${s.party.length} · Lv ${s.party[0].lv} · 🕐 ${KD.clock?KD.clock():''}</p><div style="margin:18px 0;padding:14px;border-radius:14px;border:1px solid #57534e;background:#1c1a18"><h3 style="margin:6px 0">${L('Chapter 6','บทที่ 6')} · The Crown</h3></div>${KD.startCh6?'<button class="kd-btn pri" id="kdEndN">▶ '+L('Open the door','เปิดประตู')+'</button>':''}<button class="kd-btn" id="kdEndQ">${L('Back to PCM Game','กลับไปที่ PCM Game')}</button></div>`);document.getElementById('kdEndQ').onclick=()=>KD.close();const n=document.getElementById('kdEndN');if(n)n.onclick=()=>KD.startCh6()}
async function startCh5(){const s=KD.st;s.ch=5;s.colour.stacks=.03;s.colour.hall=0;s.party.forEach(m=>{m.hp=null;m.mp=null});s.coins+=20;KD.save();
 KD.scene(`<div style="margin:auto;text-align:center"><p style="color:#a8a29e;font-size:12px;letter-spacing:.3em">CHAPTER 5</p><h2>The Archive</h2></div>`);await W8(2000);KD.hideScene();await KD.playCut('c5in');
 KD.buildMaps();KD.enter('stacks',13,20,'u');KD.start();await KD.fade(1,10);await KD.fade(0,1000);KD.lock=true;
 await KD.say('',[L('Under the mountain, a city of shelves. Every grade, price and rank ever given in Kardia is filed here.','ใต้ภูเขา เมืองแห่งชั้นหนังสือ ทุกเกรด ทุกราคา ทุกอันดับที่เคยให้ใน Kardia ถูกเก็บไว้ที่นี่'),L('It smells of old paper and coal. Red ink drips from the ceiling onto the shelves.','กลิ่นกระดาษเก่ากับถ่านหิน หมึกแดงหยดจากเพดานลงบนชั้น')]);
 await sayT([L('…','…'),L('I\'ll walk behind you. If that\'s okay.','เราจะเดินข้างหลังนายนะ ถ้าไม่ว่าอะไร')]);KD.lock=false;KD.save()}
KD.startCh5=startCh5;
const _qm=KD.questMore;KD.questMore=s=>{if(s.ch!==5)return _qm?_qm(s):null;const f=s.flags;
 if(!f.c5_co)return ['stacks',5,17,'The furnace hall, south-west. Someone collapsed.','ห้องเตาเผา ตะวันตกเฉียงใต้ มีคนล้ม'];if(!f.c5_ruin)return ['stacks',4,4,'The burned reading room, north-west.','ห้องอ่านหนังสือที่ไหม้ ตะวันตกเฉียงเหนือ'];
 if(!f.c5_gi)return ['stacks',13,8,'The front desk. Head Archivist Folio.','เคาน์เตอร์หน้า หัวหน้าผู้จดบันทึกโฟลิโอ'];if(!f.c5_file)return ['stacks',23,4,'The shelf with your crest, east wall.','ชั้นที่มีตราของคุณ ผนังตะวันออก'];
 if(!f.c5_sheet)return ['stacks',24,1,'The deepest drawer.','ลิ้นชักที่ลึกที่สุด'];if(!f.c5_boss)return ['hall',7,3,'The great exam hall, north.','ห้องสอบใหญ่ ทางเหนือ'];if(!f.c5_archive)return ['hall',5,4,'Folio is waiting for your decision.','โฟลิโอรอการตัดสินใจของคุณ'];
 if(!f.c5_done)return ['hall',7,0,'The door behind the Proctor\'s desk.','ประตูหลังโต๊ะ Proctor'];return null};
})();
/* ---------- Kardia: chapter 6 · The Crown + endings (beta) ---------- */
(function(){
const KD=window.KD,esc=KD.esc,W8=KD.W8,nm=KD.nm,{px}=KD.spr,T=16;const L=(en,th)=>KD.L?KD.L(en,th):th;
const F=()=>KD.st.flags,TALLY={k:'fox'},sayT=l=>KD.say('Tally',l,TALLY);
const P=n=>RGP.find(q=>q.name===n),face=n=>{const p=P(n);return p?{img:p.img}:{k:'villager'}};
Object.assign(KD.TL,{
 'a':{d:(c,x,y)=>{px(c,x,y,T,T,'#8a6a48');for(let i=0;i<4;i++)px(c,x,y+i*4+3,T,1,'#6e5235')}},
 'y':{s:1,d:(c,x,y)=>{KD.TL.a.d(c,x,y);px(c,x+1,y+2,14,13,'#3a4a63');px(c,x+1,y+2,14,4,'#e7e3d8');px(c,x+2,y+3,5,2,'#c9c2b2')}},
 't':{s:1,d:(c,x,y)=>{KD.TL.a.d(c,x,y);px(c,x+1,y+4,14,8,'#5b3a1e');px(c,x+1,y+4,14,2,'#7a5530');px(c,x+6,y+5,4,2,'#8fc0ff')}}});
function office(){const g=[...Array(10)].map(()=>Array(12).fill('w'));for(let y=1;y<=8;y++)for(let x=1;x<=10;x++)g[y][x]='a';[[1,2],[1,4],[1,6],[10,2],[10,4],[10,6]].forEach(([x,y])=>g[y][x]='y');g[2][5]='t';g[2][6]='t';g[9][5]='a';return g}
const _xm=KD.extraMaps;KD.extraMaps=mk=>{if(_xm)_xm(mk);mk('office','Office of the Grader',office(),{enc:[],tint:()=>'rgba(40,50,90,.18)'})};
/* final boss: every rule in turn */
Object.assign(KD.EN,{grader:{n:'The Grader',hp:2600,atk:28,def:13,spd:10,exp:0,coin:0,boss:1}});
KD.ENDRAW=Object.assign(KD.ENDRAW||{},{grader:(c,x,y,t,e,i)=>{c.save();c.translate(x,y);c.scale(2.2,2.2);const look=KD.look?KD.look(KD.st.p):{};const g=Object.assign({},look,{body:'#9a968e',dark:'#6d6a64'});const HDd=KD.dollOn&&KD.dollOn();KD.spr.sprite(c,-8,HDd?-16:-34,Object.assign({dir:'d',f:0},g));c.fillStyle='rgba(212,172,13,.9)';const cy=HDd?-31:-40;c.fillRect(-7,cy,14,3);for(let k=0;k<4;k++)c.fillRect(-7+k*4,cy-4,2,4);c.fillStyle='#a8322a';c.fillRect(8,HDd?-12:-20,2,10);c.restore()}});
function phase(D){const r=D.hp/D.mhp;return r>.8?'redpen':r>.6?'assessor':r>.4?'appraiser':r>.2?'laureate':'leveller'}
KD.RULE=Object.assign(KD.RULE||{},{grader:(A,D,B)=>{const k=phase(D),f=KD.RULE[k];return f?f(A,D,B):1}});
const _rh=KD.RULEHINT;try{Object.defineProperty(KD,'RULEHINT',{value:new Proxy({},{get:(t,k)=>k==='grader'?L('👑 The Grader uses every rule you\'ve met, one after another: the Red Pen, the Assessor, the Appraiser, the Laureate, the Leveller. Watch which one it\'s using.','👑 The Grader ใช้ทุกกติกาที่คุณเคยเจอ ทีละอย่าง: Red Pen, Assessor, Appraiser, Laureate, Leveller · ดูให้ดีว่าตอนนี้ใช้อันไหน'):_rh[k],has:(t,k)=>k==='grader'||(k in _rh)}),writable:true,configurable:true})}catch(e){}
KD.ENAI=Object.assign(KD.ENAI||{},{grader:(E,tg,P2,{hit})=>{E.turn=(E.turn||0)+1;const k=phase(E);
 if(k==='redpen')return `✒️ "${L('See me.','มาพบครู')}" · `+hit(E,tg,E.atk*1.8);
 if(k==='assessor'){const lo=P2.slice().sort((a,b)=>a.atk-b.atk)[0];return `📋 "${L('C. C. D. Unremarkable.','C C D ธรรมดา')}" · `+hit(E,lo,E.atk*1.6)}
 if(k==='appraiser'){const t2=P2[Math.floor(Math.random()*P2.length)];t2.st.tag=Math.random()<.5?'over':'worth';if(t2.st.tag==='worth')t2.st.tagT=1;return `🏷️ ${t2.short}: ${t2.st.tag==='over'?L('"Overpriced."','"แพงเกิน"'):L('"Worthless."','"ไร้ค่า"')}`}
 if(k==='laureate'){const best=P2.slice().sort((a,b)=>b.atk-a.atk)[0];E.spotA=best;return `🏅 Spotlight · ${best.short}`}
 return `⚖️ ${L('Equal blow','ทุบเท่ากัน')} · `+P2.map(x=>hit(E,x,E.atk*.9)).join(' · ')}});
/* real PCM Game data, read only on this device */
function realData(){const out={};try{const w=JSON.parse(localStorage.getItem('brWins')||'{}');const top=Object.entries(w).sort((a,b)=>b[1]-a[1])[0];if(top)out.brawl=top[0]}catch(e){}try{const h=(window.O&&O.hidden||[]).map(i=>RGP[i]&&RGP[i].name).filter(Boolean);if(h.length)out.hidden=h[0]}catch(e){}return out}
/* Count with Tally */
function countTally(){return new Promise(res=>{const pn=document.createElement('div');pn.className='kd-panel';document.getElementById('kd').appendChild(pn);KD.lock=true;let beat=0,hits=0,t0=0,timer=0;const N=8,gap=900;
 const LINES=[L('One.','หนึ่ง'),L('Two.','สอง'),L('Three.','สาม'),L('Four.','สี่'),L('Five…','ห้า…'),L('…six?','…หก?'),L('I don\'t want to count anymore.','เราไม่อยากนับแล้ว'),L('I just want to sit here with you.','แค่อยากนั่งตรงนี้กับนาย')];
 pn.innerHTML=`<h3>🦊 ${L('Count with Tally','นับกับแทลลี่')}</h3><p style="font-size:12.5px;color:#a8a29e">${L('Tap when the circle glows.','แตะตอนวงกลมเรืองแสง')}</p><div id="ctL" style="min-height:44px;font-size:17px;text-align:center;margin:10px 0"></div><button id="ctB" type="button" style="display:block;margin:0 auto;width:120px;height:120px;border-radius:50%;border:3px solid #57534e;background:#1c1a18;color:#f1efe8;font-size:30px">🦊</button>`;
 const B=pn.querySelector('#ctB'),Ln=pn.querySelector('#ctL');let glowAt=0;
 B.onclick=()=>{const d=Math.abs(performance.now()-glowAt);if(glowAt&&d<380){hits++;B.style.borderColor='#97C459';KD.beep(660,.06,.04,'sine')}else{B.style.borderColor='#a8322a'}};
 function step(){if(beat>=N){clearInterval(timer);setTimeout(()=>{pn.remove();KD.lock=false;res(hits)},1400);return}Ln.textContent=LINES[beat];glowAt=performance.now();B.style.background='#3a3020';B.style.boxShadow='0 0 24px #f0b44a';setTimeout(()=>{B.style.background='#1c1a18';B.style.boxShadow='none';B.style.borderColor='#57534e'},300);if(beat<5)KD.beep(440,.08,.03,'sine');beat++}
 setTimeout(()=>{step();timer=setInterval(step,gap)},900)})}
/* endings */
const END={
 'break-low':['Open Sky','ท้องฟ้าเปิด',['Colour everywhere, arguments everywhere.','สีทุกที่ การเถียงกันทุกที่'],['You stop seeing numbers at all, even the useful ones. Deciding anything is hard now.','คุณเลิกเห็นตัวเลขไปเลย แม้แต่ตัวเลขที่มีประโยชน์ การตัดสินใจอะไรสักอย่างยากขึ้น']],
 'break-mid':['Loud Morning','เช้าที่เสียงดัง',['Freedom, with all its noise.','อิสรภาพ พร้อมเสียงดังทั้งหมดของมัน'],['Wick\'s village fights over lamp oil. The port shares slowly and loudly. People laugh more, and shout more.','หมู่บ้านยายวิกทะเลาะกันเรื่องน้ำมันตะเกียง ท่าเรือแบ่งของกันช้าๆ เสียงดัง ผู้คนหัวเราะมากขึ้น และตะโกนมากขึ้น']],
 'break-high':['Habit','ความเคยชิน',['The crown breaks. Kardia is free.','มงกุฎแตก Kardia เป็นอิสระ'],['But you still see faint numbers over everyone\'s heads. The world changed. You didn\'t, yet.','แต่คุณยังเห็นตัวเลขจางๆ เหนือหัวทุกคน โลกเปลี่ยนไปแล้ว คุณยังไม่เปลี่ยน']],
 'keep-low':['Soft Ink','หมึกนุ่ม',['You grade kindly: an A for everyone.','คุณให้คะแนนอย่างใจดี: A ให้ทุกคน'],['Calm, warm, and the A slowly stops meaning anything. Tally: "That\'s kinder. It\'s still a stamp."','สงบ อบอุ่น และ A ค่อยๆ ไม่มีความหมายอะไร แทลลี่: "ใจดีขึ้นนะ แต่มันก็ยังเป็นตราประทับ"']],
 'keep-mid':['Same as Yesterday','เหมือนเมื่อวาน',['Order continues. Pip is safe. The queues are tidy.','ระเบียบยังคงอยู่ พิปปลอดภัย คิวเรียบร้อย'],['Rin is still Rank 9, and still running. Nothing gets worse, and nothing changes. Tally: "I honestly don\'t know if that\'s bad."','รินยังอันดับ 9 และยังวิ่งอยู่ ไม่มีอะไรแย่ลง และไม่มีอะไรเปลี่ยน แทลลี่: "บอกตรงๆ เราไม่รู้ว่ามันแย่หรือเปล่า"']],
 'keep-high':['Clockwork','กลไกนาฬิกา',['Kardia runs better than ever. No hunger, no fights.','Kardia ทำงานดีกว่าที่เคย ไม่มีความหิว ไม่มีการทะเลาะ'],['Every life is planned to the hour. Nobody is ever surprised again. The colour stays only on you.','ทุกชีวิตถูกวางแผนเป็นรายชั่วโมง ไม่มีใครประหลาดใจอีกเลย สีเหลืออยู่บนตัวคุณคนเดียว']],
 'witness-low':['Lantern','ตะเกียง',['You and Tally travel from region to region, listening.','คุณกับแทลลี่เดินทางไปทีละแคว้น ฟังผู้คน'],['The conflicts don\'t end. People remember you, even as your colour fades. "Nothing\'s solved. But someone\'s looking."','ความขัดแย้งไม่จบ ผู้คนจำคุณได้ แม้สีของคุณจะจางลง "ไม่มีอะไรแก้ได้ แต่มีคนมองอยู่"']],
 'witness-mid':['Apprentice','ลูกศิษย์',['You join Miss Lumen and the Old Lamplighter to start the Witnesses again.','คุณร่วมกับครูลูเมนและคนจุดตะเกียงชรา เริ่มต้นกลุ่ม Witness ใหม่'],['A slow school, half-empty. Some regions refuse it and keep their grades.','โรงเรียนที่ช้า ว่างไปครึ่ง บางแคว้นปฏิเสธ และเก็บเกรดของตัวเองไว้']],
 'witness-high':['Watcher','ผู้เฝ้ามอง',['You try to see without judging, and can\'t quite do it.','คุณพยายามมองโดยไม่ตัดสิน และทำไม่ได้เสียทีเดียว'],['So you choose never to step in. You see everything, and change nothing.','คุณจึงเลือกไม่ยื่นมือเข้าไปเลย คุณเห็นทุกอย่าง และไม่เปลี่ยนอะไร']],
 'empty':['The Empty Chair','เก้าอี้ว่าง',['You leave the crown on the desk and walk out.','คุณวางมงกุฎไว้บนโต๊ะ แล้วเดินออกไป'],['Kardia decides for itself. Some regions keep their grades, some break them, and they argue across the borders.','Kardia ตัดสินใจเอง บางแคว้นเก็บเกรด บางแคว้นทุบทิ้ง แล้วเถียงกันข้ามพรมแดน']],
 'pen':['Tally\'s Pen','ปากกาของแทลลี่',['Tally asks to hold the pen.','แทลลี่ขอถือปากกา'],['The first kind mark becomes the Grader. The only grade it ever gives is "I see you." The world is gentle, and Tally can never leave the chair.','รอยหมึกที่ใจดีรอยแรกกลายเป็น Grader คะแนนเดียวที่มันให้คือ "เราเห็นนะ" โลกอ่อนโยน และแทลลี่ไม่มีวันลุกจากเก้าอี้ได้อีก']]};
KD.ENDINGS=END;
function endingsGot(){try{return JSON.parse(localStorage.getItem('kdEndings')||'{}')}catch(e){return {}}}
KD.endingsLine=()=>{const g=endingsGot(),n=Object.keys(g).length;return n?`<p style="font-size:12.5px;color:#a8a29e;margin:6px 0">${L('Endings found','ตอนจบที่พบ')} ${n}/11</p>`:''};
function band(){const j=KD.st.judg||0;return j<=3?'low':j<=9?'mid':'high'}
async function credits(){const names=PEOPLE.filter(p=>!p.npc&&!p.kb&&!p.pcm).map(p=>p.name);const sc=KD.scene(`<div style="margin:auto;width:100%;height:100%;overflow:hidden;position:relative"><div id="crl" style="position:absolute;left:0;right:0;top:100%;text-align:center;line-height:2;color:#d6d3d1;font-size:14px">${L('Class 49','รุ่น 49')}<br><br>${names.map(n=>esc(n)).join('<br>')}<br><br><br>${L('There was no right answer.','ไม่มีคำตอบที่ถูก')}<br>${L('Thanks for choosing anyway.','ขอบคุณที่เลือกอยู่ดี')}</div></div>`);
 const el=sc.querySelector('#crl'),H=sc.clientHeight||700;let y=H;await new Promise(res=>{const tot=el.scrollHeight+H;const t0=performance.now();const sp=document.body.classList.contains('perf')?3:1;function f(now){const d=(now-t0)/1000*45*sp;el.style.top=(H-d)+'px';if(d<tot-H*.4)requestAnimationFrame(f);else res()}requestAnimationFrame(f);sc.onclick=()=>{res()}})}
async function playEnding(key){const E=END[key];const g=endingsGot();g[key]=Date.now();try{localStorage.setItem('kdEndings',JSON.stringify(g))}catch(e){}KD.st.flags.c6_done=1;KD.st.flags.c6_end=key;KD.save();
 await KD.fade(1,800);await KD.playCut('end_'+key.split('-')[0]);
 KD.scene(`<div style="margin:auto;text-align:center;max-width:340px"><p style="color:#a8a29e;font-size:12px;letter-spacing:.2em">${L('ENDING','ตอนจบ')}</p><h2 style="margin:6px 0 10px">${esc(L(E[0],E[1]))}</h2><p style="font-size:14.5px;line-height:1.7">${esc(L(E[2][0],E[2][1]))}</p><p style="font-size:14px;line-height:1.7;color:#d6d3d1">${esc(L(E[3][0],E[3][1]))}</p><p style="font-size:12px;color:#a8a29e;margin-top:14px">${L('Endings found','ตอนจบที่พบ')} ${Object.keys(g).length}/11</p></div>`);await W8(9000);
 await credits();KD.scene(`<div style="margin:auto;text-align:center;max-width:320px"><p style="font-size:15px;line-height:1.8">${L('There was no right answer.','ไม่มีคำตอบที่ถูก')}<br>${L('Thanks for choosing anyway.','ขอบคุณที่เลือกอยู่ดี')}</p><p style="font-size:12px;color:#a8a29e">${L('Your save stays. Replay from chapter 6 to find other endings.','เซฟของคุณยังอยู่ เล่นบทที่ 6 ใหม่เพื่อหาตอนจบอื่น')}</p><button class="kd-btn pri" id="kdRe" style="text-align:center">${L('Replay the final choice','เลือกตอนจบใหม่')}</button><button class="kd-btn" id="kdEndQ" style="text-align:center">${L('Back to PCM Game','กลับไปที่ PCM Game')}</button></div>`);
 document.getElementById('kdEndQ').onclick=()=>KD.close();document.getElementById('kdRe').onclick=()=>{KD.hideScene();finalChoice()}}
/* scenes */
const _se=KD.storyEvents;
KD.storyEvents=()=>{const ev=_se();const f=()=>F();ev.office={ev:[],exits:[]};
 ev.office.ev.push({id:'grader',kind:'npc',x:5,y:3,fixed:1,dir:'d',look:Object.assign({},KD.look?KD.look(KD.st&&KD.st.p):{},{body:'#9a968e',dark:'#6d6a64'}),show:()=>!f().c6_battle,talk:async()=>graderScene()});
 ev.office.ev.push({id:'phone',x:1,y:3,draw:(c,X,Y,t)=>{px(c,X+5,Y+4,6,9,'#1b2433');px(c,X+6,Y+5,4,7,`rgba(140,190,255,${.6+Math.sin(t*3)*.3})`)},talk:async()=>KD.say('',[L('A phone on a pillow, glowing. PCM Game is open on the rankings.','โทรศัพท์บนหมอน เรืองแสง PCM Game เปิดค้างที่หน้าอันดับ'),L('There is an unsent message in the group chat: "see you all at formation tomorrow."','มีข้อความที่ยังไม่ได้ส่งในกลุ่มห้อง: "เจอกันที่แถวพรุ่งนี้นะ"')])});
 ev.office.ev.push({id:'window',x:10,y:8,draw:()=>{},talk:async()=>KD.say('',[L('Through the window, red rain is falling upward, back into the sky.','นอกหน้าต่าง ฝนแดงตกย้อนขึ้นไปบนฟ้า')])});
 return ev};
async function graderScene(){const s=KD.st,f=F();KD.F.held=null;
 await KD.say('',[L('Someone is sitting in the desk chair, scrolling the rankings on a glowing phone.','มีคนนั่งอยู่บนเก้าอี้หน้าโต๊ะ ไถดูอันดับบนโทรศัพท์ที่เรืองแสง'),L('They turn around.','เขาหันมา'),L('It is your own card. Gray and gold, with a pen in its hand.','มันคือการ์ดของคุณเอง สีเทาและทอง มีปากกาอยู่ในมือ')]);
 await KD.say('The Grader',[L('"Hi."','"ไง"'),L('"If everyone has a number, nobody can surprise you. Nobody can disappoint you. Nobody can hurt you."','"ถ้าทุกคนมีตัวเลข ก็ไม่มีใครทำให้เราประหลาดใจได้ ไม่มีใครทำให้ผิดหวัง ไม่มีใครทำให้เจ็บ"'),L('"I made it safe. For both of us."','"เราทำให้มันปลอดภัย สำหรับเราทั้งคู่"'),L('"You hated being Rank 2. So I made sure nobody could ever rank you again. I ranked them first."','"นายเกลียดการเป็นอันดับ 2 เราเลยทำให้ไม่มีใครจัดอันดับนายได้อีก เราจัดอันดับพวกเขาก่อน"')],{k:'voice'});
 /* party reactions */
 const R=[[s.c2_angry,['"I knew it." …"I\'m still here, aren\'t I?"','"เรารู้อยู่แล้ว" …"แต่เราก็ยังอยู่ตรงนี้นะ"']],[s.forgot,['"You said you didn\'t think about me much. At least that was true."','"นายบอกว่าไม่ค่อยได้คิดถึงเรา อย่างน้อยนั่นก็จริง"']],[s.backN,['"You never asked why I was late. You\'re asking things now, though."','"นายไม่เคยถามว่าทำไมเรามาสาย แต่ตอนนี้นายเริ่มถามแล้ว"']],[s.c2_worker,['"You told me to sit. So I\'m sitting. Right here. Next to you."','"นายบอกให้เรานั่ง เราก็นั่ง ตรงนี้ ข้างนาย"']],[s.c3_lamp,['"I lit lamps nobody asked for. You can do things nobody asked for too."','"เราจุดตะเกียงที่ไม่มีใครขอ นายก็ทำอะไรที่ไม่มีใครขอได้เหมือนกัน"']],[s.c3_top,['"Second row. I knew it was you."','"แถวที่สอง เรารู้ว่าเป็นนาย"']],[s.c4_uneven,['"You came back after I said no. Don\'t stop doing that."','"นายกลับมาหลังจากเราปฏิเสธ อย่าเลิกทำแบบนั้นนะ"']]];
 for(const [n,l] of R){if(n&&s.party.some(m=>m.name===n)){const p=P(n);if(p)await KD.say(nm(p),[L(l[0],l[1])],face(n))}}
 /* Tally speaks to the player */
 const D=realData();await KD.say('',[L('Tally turns away from you. It looks out of the screen.','แทลลี่หันหลังให้คุณ มันมองออกมานอกจอ')]);
 const lines=[L('Hey. You. Holding the phone.','นี่ นายน่ะ คนที่ถือโทรศัพท์อยู่')];if(D.brawl&&P(D.brawl))lines.push(L(`You picked ${nm(P(D.brawl))} in Brawl more than anyone.`,`นายเลือก ${nm(P(D.brawl))} ใน Brawl มากกว่าใครเลย`));if(D.hidden&&P(D.hidden))lines.push(L(`You hid ${nm(P(D.hidden))}'s card.`,`นายซ่อนการ์ดของ ${nm(P(D.hidden))}`));
 lines.push(L('Who were you looking at? And who did you look away from?','นายมองใครอยู่? แล้วนายเบือนหน้าหนีจากใคร?'),L('I\'m not mad. You folded me. You made one kind thing, first.','เราไม่โกรธนะ นายพับเรา นายเคยทำสิ่งที่ใจดีขึ้นมาสิ่งหนึ่ง ก่อนอย่างอื่น'),L('Remember that part.','จำส่วนนั้นไว้นะ'));await sayT(lines);
 /* returning patients */
 await KD.say('',[L('The door opens behind you. Pip, Mara, Hal, Juno, Rin, Oat, old Saeng, Folio.','ประตูข้างหลังเปิดออก พิป มาร่า ฮาล จูโน ริน โอ๊ต ลุงแสง โฟลิโอ'),L('Everyone you treated. They don\'t say much. They just stand behind you.','ทุกคนที่คุณเคยรักษา ไม่มีใครพูดอะไรมาก แค่ยืนอยู่ข้างหลังคุณ'),L('Mara presses ORS into your hand. Juno gives you a juice box. Folio gives you nothing, and nods.','มาร่ายัดซอง ORS ใส่มือคุณ จูโนให้น้ำผลไม้กล่อง โฟลิโอไม่ให้อะไร แค่พยักหน้า')]);s.inv.ors=(s.inv.ors||0)+2;s.inv.juice=(s.inv.juice||0)+2;s.inv.epi=(s.inv.epi||0)+1;
 await sayT([L('Before the end. Count with me? Just once.','ก่อนจะจบ นับด้วยกันหน่อยไหม? แค่ครั้งเดียว')]);await countTally();
 f.c6_battle=1;if(KD.mirrorFinal)await KD.mirrorFinal();else await KD.battle(['grader'],{intro:L('The Grader stands up. The phone light fills the room.','The Grader ลุกขึ้น แสงโทรศัพท์สว่างเต็มห้อง')});
 await KD.say('',[L('Your own card kneels on the floor, out of ink. The pen rolls to your feet.','การ์ดของคุณเองคุกเข่าอยู่บนพื้น หมึกหมด ปากการะดมลงมาที่เท้าคุณ'),L('Outside, the red rain stops in mid-air, and hangs there.','ข้างนอก ฝนแดงหยุดกลางอากาศ แล้วค้างอยู่อย่างนั้น')]);
 const v=await KD.choose('',L('The pen is at your feet.','ปากกาอยู่ที่เท้าคุณ'),[[L('Lower your hand.','ลดมือลง'),0],[L('Strike the last blow.','ฟาดครั้งสุดท้าย'),1]]);s.judg=(s.judg||0)+v;f.c6_lower=1;KD.save();await finalChoice()}
async function finalChoice(){const s=KD.st;const arg=(()=>{try{return Object.keys(JSON.parse(localStorage.getItem('arg')||'{}')).length>=7}catch(e){return false}})();
 const opts=[[L('Break the crown','ทุบมงกุฎ'),'break'],[L('Keep the crown','เก็บมงกุฎไว้'),'keep'],[L('Become a Witness','เป็น Witness'),'witness'],[L('…','…'),'empty']];if(arg)opts.push([L('Give Tally the pen','ยื่นปากกาให้แทลลี่'),'pen']);
 const v=await KD.choose('The Crown',L('The crown is on the desk. It looks like a phone.','มงกุฎวางอยู่บนโต๊ะ มันดูเหมือนโทรศัพท์'),opts);
 const key=v==='empty'||v==='pen'?v:`${v}-${band()}`;await playEnding(key)}
async function startCh6(){const s=KD.st;s.ch=6;s.colour.office=0;s.party.forEach(m=>{m.hp=null;m.mp=null});KD.save();
 KD.scene(`<div style="margin:auto;text-align:center"><p style="color:#a8a29e;font-size:12px;letter-spacing:.3em">CHAPTER 6</p><h2>The Crown</h2></div>`);await W8(2000);KD.hideScene();await KD.playCut('c6in');
 KD.buildMaps();KD.enter('office',5,8,'u');KD.start();await KD.fade(1,10);await KD.fade(0,1000);KD.lock=true;
 await KD.say('',[L('Behind the door is a dorm room.','หลังประตูคือห้องนอนในหอ'),L('The same room. The night after the election. Six beds, a desk, a phone glowing on a pillow.','ห้องเดิม คืนหลังวันเลือกตั้ง เตียงหกเตียง โต๊ะหนึ่งตัว โทรศัพท์เรืองแสงอยู่บนหมอน'),L('The clock on the wall says 05:59.','นาฬิกาบนผนังบอกเวลา 05:59')]);
 await sayT([L('…This is your room.','…นี่ห้องนาย')]);KD.lock=false;KD.save()}
KD.startCh6=startCh6;KD.finalChoice=finalChoice;
const _qm=KD.questMore;KD.questMore=s=>{if(s.ch!==6)return _qm?_qm(s):null;const f=s.flags;if(!f.c6_battle)return ['office',5,3,'Someone is sitting in the desk chair.','มีคนนั่งอยู่บนเก้าอี้หน้าโต๊ะ'];return null};
})();
/* ---------- Kardia: final battle · your own party, then the ones you never picked ---------- */
(function(){
const KD=window.KD,W8=KD.W8,nm=KD.nm;const L=(en,th)=>KD.L?KD.L(en,th):th;
const P=n=>RGP.find(q=>q.name===n),face=n=>{const p=P(n);return p?{img:p.img}:{k:'villager'}};
const TALLY={k:'fox'},sayT=l=>KD.say('Tally',l,TALLY);
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const grade=p=>{try{return typeof gradeO==='function'?gradeO(p.ov||avgS(p)):'A'}catch(e){return 'A'}},avgS=p=>p.s.reduce((a,b)=>a+b,0)/p.s.length;
/* who you leaned on, who you left on the bench, who you never picked at all */
function teams(){const s=KD.st,bear=s.party.find(m=>m.name===s.p)||s.party[0];
 const others=s.party.filter(m=>m!==bear).map((m,i)=>({m,i,u:m.used||0}));
 const fav=others.slice().sort((a,b)=>b.u-a.u||a.i-b.i).slice(0,3).map(o=>o.m);
 const bench=others.filter(o=>!fav.includes(o.m)).sort((a,b)=>a.u-b.u||b.i-a.i).map(o=>o.m);
 let br={};try{br=JSON.parse(localStorage.getItem('brWins')||'{}')}catch(e){}
 const inParty=new Set(s.party.map(m=>m.name));
 const never=shuf(RGP.filter(p=>p.s&&p.img&&!inParty.has(p.name))).sort((a,b)=>(br[a.name]||0)-(br[b.name]||0));
 const lv=Math.max(...s.party.map(m=>m.lv||1));
 const side=bench.map(m=>({name:m.name,lv:Math.max(m.lv||1,lv-1),hidden:m.hidden,bench:1}));
 for(const p of never){if(side.length>=3)break;side.push({name:p.name,lv,never:1})}
 return {bear,fav,side:side.slice(0,3),lv}}
/* gray copies of your favourites */
const ENDRAW=KD.ENDRAW||(KD.ENDRAW={}),ENAI=KD.ENAI||(KD.ENAI={});
const TAUNT=[['"Pick me again. You always do."','"เลือกเราอีกสิ นายเลือกเราทุกที"'],['"You only ever needed me for the damage."','"นายต้องการเราแค่ตอนต้องการดาเมจ"'],['"Who else would you even pick?"','"นายจะเลือกใครได้อีกล่ะ?"'],['"I was your best card. That\'s all I was."','"เราคือการ์ดที่ดีที่สุดของนาย แค่นั้นเอง"']];
function drawMir(c,x,y,t,e){const look=Object.assign({},KD.look(e.src),{dir:'d',f:Math.floor(t*2)%2});c.save();c.translate(x-16,y-36+Math.round(Math.sin(t*2+e.i)*1));c.scale(2,2);c.filter='grayscale(1) brightness(.8) contrast(1.1)';KD.spr.sprite(c,0,0,look);c.restore();c.filter='none';
 c.fillStyle='rgba(192,57,43,.9)';c.font='bold 11px sans-serif';c.textAlign='center';c.fillText(e.gr||'A',x+15,y-34);c.strokeStyle='rgba(192,57,43,.9)';c.strokeRect(x+8,y-45,14,14);c.textAlign='left'}
let tc=0;function aiMir(E,tg,P2,{hit}){const sh=E.name;if(Math.random()<.3){const l=TAUNT[(tc++)%TAUNT.length];return `${sh}: ${L(l[0],l[1])} · `+hit(E,tg,E.atk*1.5)}
 if(E.wide&&P2.length>1){return `${sh} `+L('sweeps the row','กวาดทั้งแถว')+' · '+P2.slice(0,2).map(x=>hit(E,x,E.atk*1.05)).join(' · ')}return `${sh} `+L('strikes','โจมตี')+' · '+hit(E,tg,E.atk*1.45)}
function mirrorKinds(fav){return fav.map((m,i)=>{const a=KD.actor(Object.assign({},m,{hp:null,mp:null})),k='mir'+i;
 KD.EN[k]={n:L(`Graded ${a.short}`,`${a.short} (ถูกตัดเกรด)`),hp:Math.round(a.mhp*4),atk:Math.max(a.atk,a.mag)*1.2,def:a.def*1.35,spd:a.spd+3,exp:0,coin:0,boss:1,src:m.name,gr:grade(a.p),wide:a.mag>a.atk};
 ENDRAW[k]=drawMir;ENAI[k]=aiMir;return k})}
/* support from the side in phase 2 */
function support(favs){let n=0;return (B,{hit,pop,alive})=>{if(B.round%2)return null;n++;const E=alive(B.en)[0],P2=alive(B.pa);if(!E)return null;
 const who=favs[(n-1)%Math.max(1,favs.length)];const sh=who?nm(P(who.name)):'Tally';
 if(n%3===0){const pats=['Mara','Juno','Folio','Pip','Hal','Rin','Oat','ลุงแสง'];const pt=pats[n%pats.length];P2.forEach(x=>{const h=KD.heal(x,x.mhp*.22);if(h)pop(x,'+'+h)});return `📣 ${pt} `+L('shouts from the doorway. Everyone gets back up a little · HP +22%','ตะโกนมาจากประตู ทุกคนลุกขึ้นได้อีกนิด · HP +22%')}
 if(n%2===0){P2.forEach(x=>{const h=KD.heal(x,x.mhp*.15);if(h)pop(x,'+'+h)});return `📣 ${sh}: `+L('"We\'re right here. Keep going." · HP +15%','"เราอยู่ตรงนี้ ไปต่อ" · HP +15%')}
 const P0=P2[0]||{atk:30,party:1};return `📣 ${sh} `+L('throws one hit from the side','ช่วยตีจากข้างสนามหนึ่งที')+' · '+hit({atk:P0.atk,short:sh,st:{},party:1},E,(P0.atk||30)*2.2,{pierce:1})}}
KD.mirrorFinal=async()=>{const s=KD.st,{bear,fav,side}=teams();
 /* phase 1: the friends you leaned on, against you and the bench */
 if(fav.length){
  await KD.say('The Grader',[L('"You always picked the same ones."','"นายเลือกคนเดิมๆ ตลอด"'),L('"Let\'s see who you are without them."','"มาดูกันว่าถ้าไม่มีพวกเขา นายเป็นใคร"')],{k:'voice'});
  await KD.say('',[L(`${fav.map(m=>nm(P(m.name))).join(', ')} walk across the room and stand behind the Grader.`,`${fav.map(m=>nm(P(m.name))).join(', ')} เดินข้ามห้องไปยืนข้างหลัง Grader`),L('Their colour drains to gray. A red letter is stamped over each of them.','สีของพวกเขาจางเป็นสีเทา มีตัวอักษรสีแดงประทับอยู่เหนือแต่ละคน'),L('Next to you: the ones you left on the bench, and faces you barely remember picking.','ข้างตัวคุณ: คนที่คุณปล่อยไว้บนม้านั่ง กับหน้าที่คุณแทบจำไม่ได้ว่าเคยเลือก')]);
  const ks=mirrorKinds(fav);const t1=[bear,...side.map(o=>Object.assign({},o,{hp:null,mp:null}))];
  await KD.battle(ks,{party:t1,forceLose:3,intro:L('Your best cards turn to face you.','การ์ดที่ดีที่สุดของคุณหันมาเผชิญหน้ากับคุณ'),loseMsg:L('The Grader taps the phone once. "Final grade." Every number in the room lands on you at once.','Grader แตะโทรศัพท์หนึ่งที "เกรดสุดท้าย" ตัวเลขทุกตัวในห้องตกใส่คุณพร้อมกัน')});
  await KD.say('',[L('You hit the floor. The gray comes up over your hands, then your arms.','คุณล้มลงกับพื้น สีเทาไต่ขึ้นมาที่มือ แล้วขึ้นมาถึงแขน')]);
  await KD.say('The Grader',[L('"See? Without the strong ones, you\'re a number too."','"เห็นไหม ถ้าไม่มีคนเก่งๆ นายก็เป็นแค่ตัวเลขเหมือนกัน"')],{k:'voice'});
  /* support arrives */
  await KD.say('',[L('Then a hand you have never held pulls you up.','แล้วก็มีมือที่คุณไม่เคยจับ ดึงคุณขึ้นมา')]);
  const nv=side.filter(o=>o.never),bn=side.filter(o=>o.bench);
  if(nv[0])await KD.say(nm(P(nv[0].name)),[L('"You never picked me. That\'s okay."','"นายไม่เคยเลือกเรา ไม่เป็นไรหรอก"'),L('"I\'m picking you."','"เราเลือกนายเอง"')],face(nv[0].name));
  if(bn[0])await KD.say(nm(P(bn[0].name)),[L('"Bench is a good seat. You see everything from there."','"ม้านั่งสำรองก็ที่นั่งดีนะ มองเห็นทุกอย่างเลย"'),L('"Including you."','"รวมถึงนายด้วย"')],face(bn[0].name));
  if(nv[1])await KD.say(nm(P(nv[1].name)),[L('"Second row, back row, bench. We were here the whole time."','"แถวสอง แถวหลัง ม้านั่ง เราอยู่ตรงนี้มาตลอด"')],face(nv[1].name));
  await sayT([L('Look behind you.','หันไปดูข้างหลังสิ')]);
  await KD.say('',[L('Everyone you treated is standing in the doorway. Mara is already shouting.','ทุกคนที่คุณเคยรักษายืนอยู่ที่ประตู มาร่าตะโกนอยู่แล้ว'),L('The gray copies of your friends crack down the middle. Inside: nothing. Just the grades you gave them.','ร่างสีเทาของเพื่อนคุณร้าวกลางตัว ข้างในไม่มีอะไรเลย มีแค่เกรดที่คุณเคยให้พวกเขา'),L(`${fav.map(m=>nm(P(m.name))).join(', ')} stumble out of the gray, blinking.`,`${fav.map(m=>nm(P(m.name))).join(', ')} เดินโซเซออกมาจากสีเทา กะพริบตาปริบๆ`)]);
  await KD.say(nm(P(fav[0].name)),[L('"Sorry. That wasn\'t us. …It kind of was."','"ขอโทษนะ นั่นไม่ใช่เรา …ก็ใช่นิดนึงแหละ"'),L('"Go. They\'ve got you this time. We\'ll be loud from the side."','"ไปเถอะ รอบนี้พวกเขาดูแลนายเอง เราจะเชียร์ดังๆ อยู่ข้างสนาม"')],face(fav[0].name));
  await sayT([L('✦ Everyone here is Seen. Stats up, HP full.','✦ ทุกคนตรงนี้ "ถูกมองเห็น" ค่าพลังเพิ่ม HP เต็ม')]);KD.chime&&KD.chime()}
 /* phase 2: the Grader, against a stronger team */
 const BF=1.35;bear.buff=BF;bear.hp=null;bear.mp=null;const t2=[bear,...side.map(o=>Object.assign({},o,{hp:null,mp:null,buff:BF}))];
 try{await KD.battle(['grader'],{party:t2,onRound:support(fav),intro:L('The Grader stands up. The phone light fills the room. Behind you, the doorway is full.','Grader ลุกขึ้น แสงโทรศัพท์สว่างเต็มห้อง ข้างหลังคุณ ประตูแน่นไปด้วยผู้คน')})}finally{delete bear.buff}
 s.party.forEach(m=>{m.hp=null;m.mp=null});KD.save()};
})();
/* ---------- Kardia music: composed themes per region (chords, motifs, instruments, drums, reverb) ---------- */
(function(){
const KD=window.KD;
const N=n=>440*Math.pow(2,(n-69)/12);
const MODES={ion:[0,2,4,5,7,9,11],dor:[0,2,3,5,7,9,10],phr:[0,1,3,5,7,8,10],lyd:[0,2,4,6,7,9,11],mix:[0,2,4,5,7,9,10],aeo:[0,2,3,5,7,8,10],hm:[0,2,3,5,7,8,11]};
/* each track: key root (midi), mode, bpm, beats per bar, progressions A/B (scale degrees, 0-based), instruments, drum patterns, seed */
const TR={
 meadow:{r:62,m:'dor',bpm:70,b:4,A:[0,3,5,4],B:[5,3,0,4],lead:'celesta',acc:'piano',arp:[0,2,1,2],pad:'pad',bass:'soft',seed:11,v:.9},
 village:{r:60,m:'ion',bpm:100,b:3,A:[0,3,4,0,5,3,4,4],B:[5,4,3,4,0,3,4,0],lead:'flute',acc:'pluck',arp:[0,1,2],bass:'waltz',dr:{sh:'x.x.x.x.x.x.'},pad:'pad',seed:23,v:.85},
 dawn:{r:64,m:'ion',bpm:84,b:4,A:[0,4,5,3],B:[3,4,0,0],lead:'strings',acc:'piano',arp:[0,1,2,3],pad:'pad',bass:'soft',bell:1,seed:5,v:.9},
 night:{r:57,m:'aeo',bpm:58,b:4,A:[0,5,3,4],B:[3,0,5,4],lead:'piano',acc:'celesta',arp:[0,2,1,3],pad:'pad',bass:'soft',sparse:1,seed:31,v:.85},
 hollow:{r:57,m:'phr',bpm:54,b:4,A:[0,1,0,6],B:[5,1,6,0],lead:'bell',acc:null,pad:'drone',bass:'drone',sparse:1,wind:1,seed:7,v:.9},
 school:{r:72,m:'ion',bpm:104,b:4,A:[0,5,3,4],B:[3,4,2,5],lead:'celesta',acc:'pluck',arp:[0,1,2,1],bass:'pluckb',dr:{hh:'..x...x...x...x.'},seed:13,v:.75},
 port:{r:62,m:'mix',bpm:112,b:4,A:[0,6,3,0],B:[3,0,6,4],lead:'reed',acc:'pluck',arp:[0,2,1,2],bass:'oompa',dr:{k:'x.......x.......',sn:'....x.......x...',sh:'x.xxx.xxx.xxx.xx'},swing:.12,seed:42,v:.8},
 ware:{r:50,m:'phr',bpm:72,b:4,A:[0,1,0,5],B:[3,1,5,0],lead:'bell',acc:'piano',arp:[0,1,2,1],pad:'drone',bass:'pulse',dr:{tk:'x...x...x...x...'},sparse:1,seed:3,v:.85},
 light:{r:67,m:'lyd',bpm:66,b:4,A:[0,1,0,4],B:[3,4,5,0],lead:'flute',acc:'harp',arp:[0,1,2,3,2,1],pad:'pad',bass:'soft',seed:17,v:.85},
 ring:{r:58,m:'aeo',bpm:118,b:4,A:[0,5,6,4],B:[3,4,0,5],lead:'reed',acc:'pluck',arp:[0,1,2,1],bass:'drive',dr:{k:'x..x..x...x..x..',sn:'....x.......x...',hh:'x.x.x.x.x.x.x.x.'},seed:29,v:.75},
 tower:{r:64,m:'lyd',bpm:104,b:4,A:[0,1,4,5],B:[3,1,0,4],lead:'strings',acc:'harp',arp:[0,1,2,3,2,1,2,3],pad:'pad',bass:'soft',dr:{tk:'..x...x...x...x.'},seed:19,v:.8},
 summit:{r:60,m:'ion',bpm:72,b:4,A:[0,4,5,3],B:[1,4,0,5],lead:'strings',acc:'piano',arp:[0,1,2,3],pad:'choir',bass:'soft',bell:1,seed:2,v:.9},
 fields:{r:65,m:'mix',bpm:92,b:4,A:[0,6,3,0],B:[5,3,6,4],lead:'flute',acc:'pluck',arp:[0,2,1,2],bass:'soft',pad:'pad',dr:{sh:'x.x.x.x.x.x.x.x.'},seed:37,v:.85},
 yard:{r:53,m:'aeo',bpm:96,b:4,A:[0,6,5,4],B:[3,4,0,0],lead:'reed',acc:'piano',arp:[0,1,2,1],bass:'pulse',dr:{k:'x.......x.......',tk:'....x.......x...'},seed:41,v:.8},
 stacks:{r:57,m:'aeo',bpm:84,b:4,A:[0,3,6,2],B:[5,1,4,0],lead:'celesta',acc:'harpsi',arp:[0,1,2,1,0,2,1,2],bass:'pluckb',dr:{tk:'x.x.x.x.x.x.x.x.'},pad:'pad',seed:53,v:.8},
 hall:{r:57,m:'hm',bpm:76,b:4,A:[0,3,4,0],B:[5,3,4,4],lead:'strings',acc:'harpsi',arp:[0,1,2,1],bass:'pulse',dr:{tk:'x...x...x...x...'},pad:'choir',seed:59,v:.8},
 office:{r:50,m:'aeo',bpm:60,b:4,A:[0,5,3,4],B:[0,1,0,6],lead:'bell',acc:'piano',arp:[0,2,1,2],pad:'choir',bass:'drone',dr:{k:'x..x............'},sparse:1,seed:61,v:.9},
 battle:{r:57,m:'aeo',bpm:144,b:4,A:[0,5,2,6],B:[3,4,0,4],lead:'brass',acc:'strings8',arp:[0,1,2,1],bass:'drive',dr:{k:'x...x...x...x.x.',sn:'....x.......x...',hh:'xxxxxxxxxxxxxxxx'},seed:71,v:.75,stab:1},
 boss:{r:52,m:'hm',bpm:156,b:4,A:[0,5,0,4],B:[1,0,5,4],lead:'brass',acc:'strings8',arp:[0,2,1,2],bass:'drive',pad:'choir',dr:{k:'x..xx...x..xx.x.',sn:'....x.......x..x',hh:'x.x.x.x.x.x.x.x.',tim:'x.......x...x...'},seed:83,v:.75,stab:1}};
/* ---------- audio graph ---------- */
let G=null;
function graph(){const c=KD.ac&&KD.ac();if(!c)return null;if(G&&G.c===c)return G;
 const comp=c.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=3;comp.connect(c.destination);
 const master=c.createGain();master.gain.value=.85;master.connect(comp);
 const bus=c.createGain();bus.gain.value=1;bus.connect(master);
 const rev=c.createConvolver();const len=c.sampleRate*2.6,ir=c.createBuffer(2,len,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}rev.buffer=ir;
 const revG=c.createGain();revG.gain.value=.32;rev.connect(revG).connect(master);
 const dl=c.createDelay(1);const fb=c.createGain();fb.gain.value=.28;const dlG=c.createGain();dlG.gain.value=.16;const dlf=c.createBiquadFilter();dlf.type='lowpass';dlf.frequency.value=2400;dl.connect(dlf).connect(fb).connect(dl);dlf.connect(dlG).connect(master);
 const nb=c.createBuffer(1,c.sampleRate,c.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
 G={c,master,bus,rev,dl,noise:nb};return G}
function route(g,wet,echo){const{bus,rev,dl}=G;g.connect(bus);if(wet){const s=G.c.createGain();s.gain.value=wet;g.connect(s).connect(rev)}if(echo){const s=G.c.createGain();s.gain.value=echo;g.connect(s).connect(dl)}}
function env(g,t,a,v,d,r){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setTargetAtTime(v*.0001,t+a+d,r)}
function osc(type,f,t,stop,det){const o=G.c.createOscillator();o.type=type;o.frequency.value=f;if(det)o.detune.value=det;o.start(t);o.stop(stop);return o}
/* ---------- instruments ---------- */
const INS={
 piano:(f,t,d,v)=>{const g=G.c.createGain();env(g,t,.005,v,.05,d*.5+.25);[[1,'triangle',1],[2,'sine',.35],[3,'sine',.12]].forEach(([m,w,a])=>{const gg=G.c.createGain();gg.gain.value=a;osc(w,f*m,t,t+d+2).connect(gg).connect(g)});route(g,.35,.08)},
 celesta:(f,t,d,v)=>{const g=G.c.createGain();env(g,t,.003,v,.02,.5);[[1,1],[2.76,.18],[5.4,.07]].forEach(([m,a])=>{const gg=G.c.createGain();gg.gain.value=a;osc('sine',f*2*m,t,t+2.5).connect(gg).connect(g)});route(g,.5,.25)},
 bell:(f,t,d,v)=>{const g=G.c.createGain();env(g,t,.002,v,.05,1.4);[[1,1],[2.01,.4],[3.9,.18],[5.43,.1]].forEach(([m,a])=>{const gg=G.c.createGain();gg.gain.value=a;osc('sine',f*m,t,t+5).connect(gg).connect(g)});route(g,.7,.3)},
 pluck:(f,t,d,v)=>{const g=G.c.createGain();env(g,t,.003,v,.01,.18);const lp=G.c.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(f*8,t);lp.frequency.exponentialRampToValueAtTime(f*1.5,t+.3);osc('sawtooth',f,t,t+1.2).connect(lp).connect(g);route(g,.25,.12)},
 harp:(f,t,d,v)=>{const g=G.c.createGain();env(g,t,.002,v,.02,.6);osc('triangle',f,t,t+3).connect(g);const g2=G.c.createGain();g2.gain.value=.25;osc('sine',f*2,t,t+3).connect(g2).connect(g);route(g,.55,.2)},
 harpsi:(f,t,d,v)=>{const g=G.c.createGain();env(g,t,.002,v*.8,.01,.22);const hp=G.c.createBiquadFilter();hp.type='highpass';hp.frequency.value=300;osc('sawtooth',f,t,t+1).connect(hp);const sq=osc('square',f*2,t,t+1,4);const g2=G.c.createGain();g2.gain.value=.3;sq.connect(g2).connect(hp);hp.connect(g);route(g,.3,.06)},
 flute:(f,t,d,v)=>{const g=G.c.createGain();env(g,t,.07,v,d,.12);const o=osc('sine',f,t,t+d+.8);const lfo=osc('sine',5.2,t,t+d+.8);const lg=G.c.createGain();lg.gain.value=f*.006;lfo.connect(lg).connect(o.frequency);o.connect(g);const g3=G.c.createGain();g3.gain.value=.18;osc('triangle',f*2,t,t+d+.8).connect(g3).connect(g);route(g,.45,.22)},
 reed:(f,t,d,v)=>{const g=G.c.createGain();env(g,t,.03,v*.7,d,.08);const lp=G.c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=f*4;lp.Q.value=2;osc('square',f,t,t+d+.5).connect(lp);osc('sawtooth',f*1.003,t,t+d+.5).connect(lp);lp.connect(g);route(g,.3,.12)},
 strings:(f,t,d,v)=>{const g=G.c.createGain();env(g,t,.18,v*.8,d,.35);const lp=G.c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=f*5;[-7,0,7].forEach(dt=>{const o=osc('sawtooth',f,t,t+d+1.4,dt);o.connect(lp)});lp.connect(g);route(g,.55,.1)},
 strings8:(f,t,d,v)=>{const g=G.c.createGain();env(g,t,.01,v*.55,.03,.08);const lp=G.c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=f*4;[-6,6].forEach(dt=>osc('sawtooth',f,t,t+.5,dt).connect(lp));lp.connect(g);route(g,.2,0)},
 brass:(f,t,d,v)=>{const g=G.c.createGain();env(g,t,.04,v*.7,d,.12);const lp=G.c.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(f*1.5,t);lp.frequency.linearRampToValueAtTime(f*6,t+.08);lp.frequency.setTargetAtTime(f*3,t+.1,.2);[-5,5].forEach(dt=>osc('sawtooth',f,t,t+d+.6,dt).connect(lp));lp.connect(g);route(g,.3,.1)},
 pad:(f,t,d,v)=>{const g=G.c.createGain();env(g,t,1.1,v*.5,d,.9);const lp=G.c.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(500,t);lp.frequency.linearRampToValueAtTime(1300,t+d*.5);lp.frequency.linearRampToValueAtTime(600,t+d);[-9,0,9].forEach(dt=>osc('sawtooth',f,t,t+d+3,dt).connect(lp));lp.connect(g);route(g,.7,0)},
 choir:(f,t,d,v)=>{const g=G.c.createGain();env(g,t,.9,v*.45,d,1);const bp=G.c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=800;bp.Q.value=1.2;const bp2=G.c.createBiquadFilter();bp2.type='bandpass';bp2.frequency.value=1200;bp2.Q.value=2;[-11,0,11].forEach(dt=>{const o=osc('sawtooth',f,t,t+d+3,dt);o.connect(bp);o.connect(bp2)});bp.connect(g);bp2.connect(g);route(g,.8,0)},
 drone:(f,t,d,v)=>{const g=G.c.createGain();env(g,t,2,v*.5,d,1.5);const lp=G.c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=380;osc('sawtooth',f/2,t,t+d+4,-4).connect(lp);osc('sawtooth',f/2*1.5,t,t+d+4,4).connect(lp);lp.connect(g);route(g,.8,0)},
 bassS:(f,t,d,v)=>{const g=G.c.createGain();env(g,t,.01,v,d*.6,.12);osc('sine',f,t,t+d+.6).connect(g);const g2=G.c.createGain();g2.gain.value=.3;osc('triangle',f*2,t,t+d+.6).connect(g2).connect(g);route(g,.05,0)},
 bassD:(f,t,d,v)=>{const g=G.c.createGain();env(g,t,.005,v,d*.5,.06);const lp=G.c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=f*5;osc('sawtooth',f,t,t+d+.3).connect(lp);osc('sine',f/2,t,t+d+.3).connect(g);lp.connect(g);route(g,.03,0)}};
/* ---------- drums ---------- */
function noiseHit(t,len,type,fr,q,v,wet){const s=G.c.createBufferSource();s.buffer=G.noise;const f=G.c.createBiquadFilter();f.type=type;f.frequency.value=fr;f.Q.value=q;const g=G.c.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(f).connect(g);route(g,wet||0,0);s.start(t);s.stop(t+len+.05)}
const DR={
 k:(t,v)=>{const g=G.c.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.32);const o=osc('sine',120,t,t+.35);o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);o.connect(g);route(g,.05,0)},
 sn:(t,v)=>{noiseHit(t,.16,'bandpass',1800,.8,v*.7,.25);const g=G.c.createGain();env(g,t,.002,v*.4,.01,.04);osc('triangle',190,t,t+.15).connect(g);route(g,.1,0)},
 hh:(t,v)=>noiseHit(t,.04,'highpass',8000,.5,v*.35,.05),
 sh:(t,v)=>noiseHit(t,.07,'bandpass',6000,1.4,v*.28,.1),
 tk:(t,v)=>{const g=G.c.createGain();env(g,t,.001,v*.5,.005,.03);osc('sine',1450,t,t+.1).connect(g);route(g,.35,.15)},
 tim:(t,v)=>{const g=G.c.createGain();g.gain.setValueAtTime(v*1.1,t);g.gain.exponentialRampToValueAtTime(.0001,t+1);const o=osc('sine',82,t,t+1.1);o.frequency.setValueAtTime(96,t);o.frequency.exponentialRampToValueAtTime(76,t+.3);o.connect(g);route(g,.6,0);noiseHit(t,.12,'lowpass',400,1,v*.4,.4)}};
/* ---------- composition: seeded motifs over chord progressions ---------- */
function rng(s){let x=s*2654435761>>>0||1;return()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return(x>>>0)/4294967296}}
function compose(T){const r=rng(T.seed),sc=MODES[T.m],spb=T.b*4,mk=()=>{const bars=[];for(let b=0;b<2;b++){const notes=[];for(let s=0;s<spb;s++){const strong=s%4===0,beat1=s===0;const p=beat1?.95:strong?.6:s%2===0?.32:.12;if(r()<p*(T.sparse?.6:1))notes.push({s,deg:Math.round((r()-.5)*6),len:strong?(r()<.4?4:2):1})}bars.push(notes)}return bars};
 return {A:mk(),B:mk(),sc,spb}}
function degNote(T,sc,deg){const o=Math.floor(deg/7),i=((deg%7)+7)%7;return T.r+sc[i]+o*12}
function chordTones(T,sc,d){return [d,d+2,d+4].map(x=>degNote(T,sc,x))}
/* ---------- scheduler ---------- */
let cur=null,lastK=null,timer=0,next=0,step=0,S=null,trackGain=null,battleKey=null,fieldKey=null;
function setTrack(k){const g=graph();if(!g)return;if(trackGain){const old=trackGain;old.gain.setTargetAtTime(0,g.c.currentTime,.35);setTimeout(()=>{try{old.disconnect()}catch(e){}},2500)}
 trackGain=g.c.createGain();trackGain.gain.value=0;trackGain.gain.setTargetAtTime((TR[k].v||.8),g.c.currentTime+.05,.6);trackGain.connect(g.master);G.bus=trackGain;
 S=Object.assign({k},compose(TR[k]));step=0;next=0}
function tick(){const g=graph();if(!g||!cur||KD.mute||document.hidden){next=0;return}const T=TR[cur],c=g.c,sixteenth=60/T.bpm/4;if(!S||S.k!==cur)setTrack(cur);
 if(!next||next<c.currentTime)next=c.currentTime+.06;
 while(next<c.currentTime+.35){const spb=S.spb,s=step%spb,bar=Math.floor(step/spb),sec=Math.floor(bar/8)%4,form=['A','A','B','A'][sec],prog=T[form],bi=bar%8,deg=prog[bi%prog.length];
  const sw=T.swing&&s%2?sixteenth*T.swing:0,t=next+sw,ct=chordTones(T,S.sc,deg);
  /* pad + bass */
  if(s===0&&T.pad)ct.forEach(n=>INS[T.pad](N(n-12),t,sixteenth*spb,.05));
  if(T.bass){const root=N(degNote(T,S.sc,deg)-24),fifth=N(degNote(T,S.sc,deg+4)-24);
   if(T.bass==='soft'&&s===0)INS.bassS(root,t,sixteenth*spb*.9,.11);
   else if(T.bass==='waltz'&&s===0)INS.bassS(root,t,sixteenth*3,.12);
   else if(T.bass==='oompa'&&s%4===0)INS.bassS(s%8===0?root:fifth,t,sixteenth*1.5,.12);
   else if(T.bass==='pluckb'&&s%4===0)INS.bassS(s%8===0?root:fifth,t,sixteenth*2,.1);
   else if(T.bass==='pulse'&&s%2===0)INS.bassS(root,t,sixteenth*1.2,.08);
   else if(T.bass==='drive'&&s%2===0)INS.bassD(s%8===6?fifth:root,t,sixteenth*1.4,.1);
   else if(T.bass==='drone'&&s===0&&bi%2===0)INS.drone(N(degNote(T,S.sc,0)-12),t,sixteenth*spb*2,.06)}
  /* accompaniment: arpeggio through the chord */
  if(T.acc&&T.arp){const every=T.acc==='strings8'||T.acc==='harpsi'?1:2;if(s%every===0&&!(T.sparse&&s%4!==0)){const a=T.arp[(s/every)%T.arp.length],n=a<3?ct[a]:ct[a-3]+12;INS[T.acc](N(n),t,sixteenth*every*1.6,T.acc==='strings8'?.045:.05)}}
  if(T.stab&&s===0)ct.forEach(n=>INS.brass(N(n),t,sixteenth*2,.04));
  /* melody: motif of the section, fitted to the current chord, cadence on the last bar */
  const motif=S[form][bi%2],cad=bi===7;const hit=motif.find(x=>x.s===s);
  if(hit&&!(cad&&s>0)){let n;if(cad)n=degNote(T,S.sc,0)+12;else{const base=degNote(T,S.sc,deg+hit.deg)+12;n=s%4===0?ct.reduce((a,b)=>Math.abs(b+12-base)<Math.abs(a-base)?b+12:a,ct[0]+12):base}
   const len=sixteenth*(cad?spb:hit.len*2);INS[T.lead](N(n),t,len,T.lead==='bell'?.06:T.lead==='brass'?.08:.07);if(T.bell&&s===0)INS.celesta(N(n),t,len,.03)}
  /* drums */
  if(T.dr)for(const k in T.dr){const p=T.dr[k];if(p[s%p.length]==='x')DR[k](t,(k==='k'?.5:.4)*(s===0?1.1:1))}
  if(T.wind&&s===0&&bi%4===0)noiseHit(t,sixteenth*spb*3,'bandpass',500,.6,.05,.9);
  next+=sixteenth;step++}}
KD.musicResume=()=>{if(lastK&&!cur)KD.music(lastK)};
KD.music=k=>{if(!TR[k])k='meadow';if(k===cur)return;cur=k;lastK=k;if(graph())setTrack(k);if(!timer)timer=setInterval(tick,100)};
KD.musicStop=()=>{cur=null;clearInterval(timer);timer=0;if(trackGain&&G){trackGain.gain.setTargetAtTime(0,G.c.currentTime,.3)}S=null};
function regionKey(id){const f=KD.st&&KD.st.flags||{};if(id==='village')return f.dawn?'dawn':f.night?'night':'village';return TR[id]?id:'meadow'}
const _enter=KD.enter;KD.enter=(id,x,y,dir)=>{_enter(id,x,y,dir);fieldKey=regionKey(id);if(!KD.inBattle)KD.music(fieldKey)};
const _battle=KD.battle;KD.battle=async(kinds,opt={})=>{const boss=kinds.some(k=>KD.EN[k]&&KD.EN[k].boss);KD.music(boss?'boss':'battle');try{return await _battle(kinds,opt)}finally{KD.music(fieldKey||'meadow')}};
const _close=KD.close;KD.close=()=>{KD.musicStop();_close()};
/* recall + join stinger */
function sting(){const g=graph();if(!g||KD.mute)return;const t=g.c.currentTime+.05,b=trackGain;G.bus=g.master;[72,76,79,84,88].forEach((m,i)=>INS.celesta(N(m-12),t+i*.11,1,.07));G.bus=b||g.master}
const _recall=KD.recall;KD.recall=async(p,o)=>{const r=await _recall(p,o);sting();return r};
KD.sting=sting;KD.MUSIC=TR;KD._musG=()=>G;
})();
/* ---------- Kardia atmosphere: red-ink rain ---------- */
(function(){
const KD=window.KD,T=16;
let drops=[],splash=[],last=0,burst=0,noise=null,ng=null,lp=null,cur=0,occ={on:0,t:0};
const stains={};
KD.rainBurst=s=>{burst=Math.max(burst,s)};
function want(m){const s=KD.st,f=s.flags,id=m.id,col=s.colour[id]||0;
 if(burst>0)return 1;
 if(id==='village'&&f.night&&!f.dawn)return f.bossDone?0:.7;
 if(id==='port'&&f.c2_dusk&&!f.c2_dawn)return .45;
 if(id==='tower'&&f.c3_rain&&!f.c3_rainDone)return .6;
 if(['hollow','ware','school'].includes(id)&&col<.15)return .12;
 if(id==='fields'&&f.c4_stamp&&!f.c4_done)return .22;
 if(id==='stacks'&&!f.c5_sheet)return 0;
 if(id==='office')return 0;
 if((s.judg||0)>=8&&col<.35&&!['tower','summit','light'].includes(id))return occ.on?.3:0;
 return 0}
function audio(level){const c=KD.ac&&KD.ac();if(!c)return;if(!noise){const b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;noise=c.createBufferSource();noise.buffer=b;noise.loop=true;lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1400;ng=c.createGain();ng.gain.value=0;noise.connect(lp).connect(ng).connect(c.destination);noise.start()}
 const v=KD.mute||document.hidden?0:level*.05;ng.gain.setTargetAtTime(v,c.currentTime,.4)}
KD.rainStop=()=>{if(ng){try{ng.gain.value=0}catch(e){}}drops=[];splash=[]};
KD.fx=(c,cv,cx,cy,m)=>{const now=performance.now()/1000,dt=last?Math.min(.05,now-last):0;last=now;if(burst>0)burst-=dt;
 occ.t-=dt;if(occ.t<=0){occ.on=Math.random()<.35?1:0;occ.t=60+Math.random()*90}
 const perf=document.body.classList.contains('perf'),target=want(m);cur+=(target-cur)*Math.min(1,dt*.8);if(cur<.01&&target===0){cur=0}
 audio(cur);
 const W=(cv.lw||cv.width),H=(cv.lh||cv.height),st=stains[m.id]||(stains[m.id]=[]);
 /* stains on the ground, in map space */
 if(st.length){c.save();c.translate(-cx,-cy);for(const p of st){c.fillStyle=`rgba(120,10,18,${Math.min(.38,p.a)})`;c.beginPath();c.ellipse(p.x,p.y,p.r,p.r*.45,0,0,7);c.fill()}c.restore()}
 if(cur<=0)return;
 c.fillStyle=`rgba(70,0,10,${cur*.22})`;c.fillRect(0,0,W,H);
 const n=Math.round((perf?45:110)*cur);while(drops.length<n)drops.push({x:Math.random()*W,y:Math.random()*-H,v:260+Math.random()*180,l:4+Math.random()*5,ty:Math.random()*H});
 if(drops.length>n)drops.length=n;
 c.strokeStyle=`rgba(185,18,32,${.5+cur*.35})`;c.lineWidth=1;c.beginPath();
 for(const d of drops){d.y+=d.v*dt;d.x-=d.v*dt*.12;c.moveTo(d.x,d.y);c.lineTo(d.x+d.l*.12,d.y-d.l);
  if(d.y>=d.ty){if(!perf&&splash.length<60)splash.push({x:d.x,y:d.y,t:0});if(Math.random()<.03*cur&&st.length<45)st.push({x:d.x+cx,y:d.y+cy,r:2+Math.random()*3,a:.05});d.y=-10-Math.random()*40;d.x=Math.random()*W*1.1;d.ty=Math.random()*H}}
 c.stroke();
 for(const s of splash){s.t+=dt;c.strokeStyle=`rgba(200,30,40,${.6*(1-s.t/.3)})`;c.beginPath();c.ellipse(s.x,s.y,1+s.t*12,.5+s.t*4,0,0,7);c.stroke()}splash=splash.filter(s=>s.t<.3);
 for(const p of st){if(p.a<.38)p.a+=dt*.02*cur;if(p.r<7)p.r+=dt*.08*cur}};
/* freeing someone washes the stains in that map */
const _add=KD.addColour;KD.addColour=(id,v,pocket)=>{const r=_add(id,v,pocket);if(stains[id])stains[id].forEach(p=>p.a*=.4);return r};
const _close=KD.close;KD.close=()=>{KD.rainStop();_close()};
})();
/* ---------- Kardia: HD-2D look (tilt, depth blur, bloom, light, shadows) ---------- */
(function(){
const KD=window.KD,T=16;
const TALL=new Set('THDPdXwbKUIlSyOAzvCQnf'.split(''));
let on=true;try{on=localStorage.getItem('kdHD')!=='0'}catch(e){}
const perf=()=>document.body.classList.contains('perf');
KD.hdOn=()=>on&&!perf()&&!KD.hdFail;
KD.hdToggle=()=>{on=!on;try{localStorage.setItem('kdHD',on?'1':'0')}catch(e){}apply()};
/* region mood: [light colour, haze colour, sun strength] */
const MOOD={meadow:['255,236,190','170,190,210',.9],village:['255,214,150','190,170,150',1],hollow:['150,190,255','20,20,40',.25],port:['255,226,170','160,200,220',.85],ring:['255,200,140','150,120,110',.7],school:['255,230,190','140,130,120',.6],tower:['230,235,255','180,190,220',.9],fields:['255,210,140','200,170,120',1],yard:['255,210,140','170,150,120',.8],stacks:['255,220,170','60,50,40',.35],hall:['255,220,170','60,50,40',.35],office:['220,225,255','40,40,60',.3]};
const mood=m=>MOOD[m.id]||['255,228,180','150,160,180',.7];
const css=`
#kd .kd-view{perspective:none}
#kd .kd-view.hd canvas.kd-map,#kd .kd-view.hd canvas.hdx{transform:none}
#kd canvas.hdx{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;display:none}
#kd .kd-view.hd canvas.hdx{display:block}
#kd #hdB{image-rendering:auto;filter:blur(3px) brightness(.85) contrast(2.6) saturate(1.3);mix-blend-mode:screen;opacity:.2}
#kd #hdL{image-rendering:auto;mix-blend-mode:screen}
#kd .hdts{position:absolute;left:0;right:0;pointer-events:none;display:none;-webkit-backdrop-filter:blur(.9px);backdrop-filter:blur(.9px)}
#kd .kd-view.hd .hdts{display:block}
#kd .hdts.t{top:0;height:11%;-webkit-mask-image:linear-gradient(#000,transparent);mask-image:linear-gradient(#000,transparent)}
#kd .hdts.b{bottom:0;height:8%;-webkit-mask-image:linear-gradient(transparent,#000);mask-image:linear-gradient(transparent,#000)}
#kd .hdv{position:absolute;inset:0;pointer-events:none;display:none;background:radial-gradient(ellipse 95% 90% at 50% 50%,transparent 72%,rgba(0,0,0,.22) 100%)}
#kd .kd-view.hd .hdv{display:block}`;
function ensure(){const v=document.querySelector('#kd .kd-view');if(!v)return null;if(!v.querySelector('#hdL')){
 if(!document.getElementById('hdCss')){const st=document.createElement('style');st.id='hdCss';st.textContent=css;document.head.appendChild(st)}
 const cv=document.getElementById('kdC');const B=document.createElement('canvas');B.id='hdB';B.className='hdx';B.width=52;B.height=60;
 const Lc=document.createElement('canvas');Lc.id='hdL';Lc.className='hdx';Lc.width=104;Lc.height=120;
 cv.after(B,Lc);const t=document.createElement('div');t.className='hdts t';const b=document.createElement('div');b.className='hdts b';const vg=document.createElement('div');vg.className='hdv';Lc.after(t,b,vg)}
 return v}
function apply(){const v=ensure();if(v)v.classList.toggle('hd',KD.hdOn())}
/* static tile shadows, built once per map */
function shadowOf(m){if(m.hdS)return m.hdS;const S=document.createElement('canvas');S.width=m.w*T*HS;S.height=m.h*T*HS;const c=S.getContext('2d');if(!c)return S;c.filter='blur(2.5px)';c.scale(HS,HS);
 const tall=(x,y)=>m.g[y]&&TALL.has(m.g[y][x]);c.fillStyle='rgba(10,6,20,.30)';
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){if(!tall(x,y))continue;const X=x*T,Y=y*T;
  if(!tall(x,y+1)&&y+1<m.h){c.beginPath();c.moveTo(X,Y+T);c.lineTo(X+T,Y+T);c.lineTo(X+T+4,Y+T+5);c.lineTo(X+4,Y+T+5);c.fill()}
  if(!tall(x+1,y)&&x+1<m.w){c.beginPath();c.moveTo(X+T,Y);c.lineTo(X+T+4,Y+5);c.lineTo(X+T+4,Y+T+5);c.lineTo(X+T,Y+T);c.fill()}}
 const L=[],Wt=[];for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const ch=m.g[y][x];if(ch==='L')L.push([x*T+8,y*T+3]);else if(ch==='W'&&Math.random()<.35)Wt.push([x*T+3+Math.random()*10,y*T+3+Math.random()*10,Math.random()*6])}
 m.hdLamps=L;m.hdWater=Wt;return m.hdS=S}
KD.hdUnder=(c,m,L)=>{if(!KD.hdOn())return;c.drawImage(shadowOf(m),0,0,m.w*T,m.h*T);c.fillStyle='rgba(10,6,20,.32)';for(const o of L){if(o.x==null)continue;c.beginPath();c.ellipse(o.x+9,o.y+15,6,2.2,0,0,7);c.fill()}};
/* ---- hi-res textured map: painted ground, bevelled solids, grain ---- */
const LOWMEM=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||(navigator.deviceMemory&&navigator.deviceMemory<=4)||(navigator.maxTouchPoints>1&&/Mac/.test(navigator.userAgent));const HS=LOWMEM?2:3,keep=[];const free=cv=>{try{if(cv){cv.width=0;cv.height=0}}catch(e){}};KD.HS=HS;KD.lowMem=LOWMEM;
function rng(seed){let x=seed>>>0||1;return()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return(x>>>0)/4294967296}}
function vnoise(w,h,cell,r){const gw=Math.ceil(w/cell)+2,gh=Math.ceil(h/cell)+2,g=new Float32Array(gw*gh);for(let i=0;i<g.length;i++)g[i]=r()*2-1;
 return (x,y)=>{const fx=x/cell,fy=y/cell,ix=fx|0,iy=fy|0,tx=fx-ix,ty=fy-iy,sx=tx*tx*(3-2*tx),sy=ty*ty*(3-2*ty),a=g[iy*gw+ix],b=g[iy*gw+ix+1],c=g[(iy+1)*gw+ix],d=g[(iy+1)*gw+ix+1];return a+(b-a)*sx+(c-a+(a-b+d-c)*sx)*sy}}
function kindOf(r,g,b){const mx=Math.max(r,g,b),mn=Math.min(r,g,b),sat=mx?(mx-mn)/mx:0;
 if(b>r+18&&b>=g-6)return 'water';if(g>r+6&&g>b+4)return 'grass';if(sat<.14)return 'stone';if(r>=g&&g>=b)return mx>150?'sand':'wood';return 'plain'}
const shade=(r,g,b,k)=>`rgb(${Math.max(0,Math.min(255,r*k))|0},${Math.max(0,Math.min(255,g*k))|0},${Math.max(0,Math.min(255,b*k))|0})`;
function bake(m){const S=HS,W=m.w*T*S,H=m.h*T*S,r=rng(m.w*131+m.h*7+(m.id||'').length*977);
 const base=document.createElement('canvas');base.width=W;base.height=H;const b=base.getContext('2d',{willReadFrequently:true});if(!b)throw new Error('canvas');b.imageSmoothingEnabled=false;b.scale(S,S);
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const t=KD.TL[m.g[y][x]]||KD.TL['.'];t.d(b,x*T,y*T)}b.setTransform(1,0,0,1,0,0);
 const tall=(x,y)=>!!(m.g[y]&&TALL.has(m.g[y][x]));
 /* average colour per tile */
 const px=b.getImageData(0,0,W,H).data,TS=T*S,avg=[];
 for(let y=0;y<m.h;y++){avg[y]=[];for(let x=0;x<m.w;x++){let R=0,G=0,B=0,n=0;for(let j=6;j<TS-6;j+=5)for(let i=6;i<TS-6;i+=5){const o=((y*TS+j)*W+x*TS+i)*4;R+=px[o];G+=px[o+1];B+=px[o+2];n++}avg[y][x]=[R/n,G/n,B/n]}}
 /* painted ground: soften the ground, keep solids crisp */
 const out=document.createElement('canvas');out.width=W;out.height=H;const c=out.getContext('2d',{willReadFrequently:true});if(!c)throw new Error('canvas');c.filter='blur(.9px)';c.drawImage(base,0,0);c.filter='none';
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(tall(x,y))c.drawImage(base,x*TS,y*TS,TS,TS,x*TS,y*TS,TS,TS);
 /* surface detail by material */
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const X=x*TS,Y=y*TS,[R,G,B]=avg[y][x];
  if(tall(x,y)){const g=c.createLinearGradient(X,Y,X+TS,Y+TS);g.addColorStop(0,'rgba(255,248,230,.16)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(20,10,30,.22)');c.fillStyle=g;c.fillRect(X,Y,TS,TS);
   c.fillStyle='rgba(255,250,235,.18)';c.fillRect(X+2,Y+1,TS-4,2);continue}
  const k=kindOf(R,G,B);
  if(k==='grass'){for(let i=0;i<22;i++){const bx=X+r()*TS,by=Y+r()*TS,h=4+r()*7,lean=(r()-.5)*4;c.strokeStyle=shade(R,G,B,r()<.5?1.25+r()*.2:.72);c.lineWidth=1.2;c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(bx+lean*.3,by-h*.6,bx+lean,by-h);c.stroke()}
   if(r()<.12){const fx=X+8+r()*(TS-16),fy=Y+8+r()*(TS-16);c.fillStyle=r()<.5?'rgba(255,240,200,.85)':'rgba(255,190,210,.8)';for(let q=0;q<4;q++){c.beginPath();c.arc(fx+Math.cos(q*1.57)*2,fy+Math.sin(q*1.57)*2,1.6,0,7);c.fill()}c.fillStyle='rgba(250,200,80,.9)';c.fillRect(fx-1,fy-1,2,2)}}
  else if(k==='water'){for(let i=0;i<5;i++){const wy=Y+4+r()*(TS-8),wx=X+r()*TS*.6,wl=8+r()*16;c.strokeStyle=`rgba(255,255,255,${.12+r()*.14})`;c.lineWidth=1.2;c.beginPath();c.moveTo(wx,wy);c.quadraticCurveTo(wx+wl/2,wy-2,wx+wl,wy);c.stroke()}
   const g=c.createLinearGradient(X,Y,X,Y+TS);g.addColorStop(0,'rgba(255,255,255,.05)');g.addColorStop(1,'rgba(0,20,60,.12)');c.fillStyle=g;c.fillRect(X,Y,TS,TS)}
  else if(k==='sand'||k==='wood'||k==='plain'){for(let i=0;i<10;i++){const sx=X+r()*TS,sy=Y+r()*TS,sr=.8+r()*2;c.fillStyle=shade(R,G,B,.7+r()*.15);c.beginPath();c.ellipse(sx,sy,sr*1.3,sr,0,0,7);c.fill();c.fillStyle=shade(R,G,B,1.25);c.fillRect(sx-sr*.6,sy-sr*.7,sr*.8,.9)}}
  else if(k==='stone'){for(let i=0;i<3;i++){const sx=X+r()*TS,sy=Y+r()*TS;const g=c.createRadialGradient(sx,sy,0,sx,sy,8+r()*10);g.addColorStop(0,r()<.5?'rgba(0,0,0,.10)':'rgba(255,255,255,.09)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(X,Y,TS,TS)}
   if(r()<.35){c.strokeStyle='rgba(20,15,25,.28)';c.lineWidth=1;c.beginPath();let cx2=X+r()*TS,cy2=Y+r()*TS;c.moveTo(cx2,cy2);for(let q=0;q<3;q++){cx2+=(r()-.5)*12;cy2+=r()*8;c.lineTo(cx2,cy2)}c.stroke()}}
  /* contact shadow where ground meets a solid */
  const ao=(x0,y0,x1,y1)=>{const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'rgba(15,8,25,.28)');g.addColorStop(1,'rgba(15,8,25,0)');c.fillStyle=g;c.fillRect(Math.min(x0,x1)-(x0===x1?0:0),Math.min(y0,y1),Math.abs(x1-x0)||TS,Math.abs(y1-y0)||TS)};
  if(tall(x,y-1))ao(X,Y,X,Y+12);if(tall(x-1,y))ao(X,Y,X+10,Y);if(tall(x+1,y))ao(X+TS,Y,X+TS-10,Y)}
 /* film grain + slow tonal drift so nothing reads flat */
 const d=c.getImageData(0,0,W,H),a=d.data,vn=vnoise(W,H,36,r);
 for(let y=0,o=0;y<H;y++)for(let x=0;x<W;x++,o+=4){const n=(r()-.5)*9+vn(x,y)*10;a[o]+=n;a[o+1]+=n;a[o+2]+=n*.9}
 c.putImageData(d,0,0);
 const gC=document.createElement('canvas');gC.width=W;gC.height=H;const gg=gC.getContext('2d'),gd=c.getImageData(0,0,W,H),ga=gd.data;
 for(let i=0;i<ga.length;i+=4){const v=(ga[i]*.3+ga[i+1]*.59+ga[i+2]*.11)*.74;ga[i]=v;ga[i+1]=v;ga[i+2]=v+5}gg.putImageData(gd,0,0);
 free(base);return {c:out,g:gC}}
KD.hdMap=m=>{if(m.hd)return m.hd;while(keep.length>=(LOWMEM?1:2)){const o=keep.shift();if(o!==m&&o.hd){free(o.hd.c);free(o.hd.g);o.hd=null;free(o.hdS);o.hdS=null}}try{m.hd=bake(m)}catch(e){console.error('[kd hd bake]',e);m.hd=null}if(m.hd)keep.push(m);return m.hd};
/* per-frame overlay */
const motes=[];let tt=0;
function overlay(cv,cx,cy,m){const B=document.getElementById('hdB'),Lc=document.getElementById('hdL');if(!B||!Lc)return;
 const b=B.getContext('2d');b.clearRect(0,0,52,60);b.drawImage(cv,0,0,52,60);
 const c=Lc.getContext('2d'),W=104,H=120,k=W/(cv.lw||cv.width);tt+=1/60;c.clearRect(0,0,W,H);
 const [lc,hz,sun]=mood(m),s=KD.st||{flags:{}},night=s.flags&&s.flags.night&&!s.flags.dawn&&m.id==='village';const sn=night?.15:sun;
 /* sun shafts from the top-left */
 if(sn>.2){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const x0=-20+i*34+Math.sin(tt*.3+i)*6,w=10+i%2*8;const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,`rgba(${lc},${.11*sn})`);g.addColorStop(1,`rgba(${lc},0)`);c.fillStyle=g;c.beginPath();c.moveTo(x0,0);c.lineTo(x0+w,0);c.lineTo(x0+w+60,H);c.lineTo(x0+50,H);c.fill()}c.restore()}
 /* distance haze at the top */
 const hg=c.createLinearGradient(0,0,0,H*.4);hg.addColorStop(0,`rgba(${hz},${.13*Math.max(.3,sun)})`);hg.addColorStop(1,`rgba(${hz},0)`);c.fillStyle=hg;c.fillRect(0,0,W,H*.4);
 /* lamps and water glints */
 shadowOf(m);c.save();c.globalCompositeOperation='lighter';const fl=night?1:.45;
 for(const [x,y] of m.hdLamps){const X=(x-cx)*k,Y=(y-cy)*k;if(X<-30||X>W+30||Y<-30||Y>H+30)continue;const r=(night?26:15)+Math.sin(tt*7+x)*1.2;const g=c.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(255,200,110,${.55*fl})`);g.addColorStop(1,'rgba(255,160,60,0)');c.fillStyle=g;c.fillRect(X-r,Y-r,r*2,r*2)}
 for(const w of m.hdWater){const a=Math.max(0,Math.sin(tt*2.2+w[2]))**6;if(a<.05)continue;const X=(w[0]-cx)*k,Y=(w[1]-cy)*k;if(X<0||X>W||Y<0||Y>H)continue;c.fillStyle=`rgba(255,255,255,${a*.8})`;c.fillRect(X-1,Y,3,1);c.fillRect(X,Y-1,1,3)}
 /* player glow so the party reads in dark rooms */
 if((sun<.5||night)&&!(m.dark&&!(s.flags||{})['lit_'+m.id])){const F=KD.F,X=((F.x)*T+8-cx)*k,Y=((F.y)*T+6-cy)*k;const g=c.createRadialGradient(X,Y,0,X,Y,22);g.addColorStop(0,'rgba(255,220,170,.13)');g.addColorStop(1,'rgba(255,220,170,0)');c.fillStyle=g;c.fillRect(X-22,Y-22,44,44)}
 /* drifting dust in the light */
 const n=sun>.5?18:10;while(motes.length<n)motes.push({x:Math.random()*W,y:Math.random()*H,v:2+Math.random()*4,p:Math.random()*6});
 for(const d of motes){d.y-=d.v/60*.6;d.x+=Math.sin(tt+d.p)*.08;if(d.y<-2){d.y=H+2;d.x=Math.random()*W}const a=.25+.25*Math.sin(tt*1.5+d.p);c.fillStyle=`rgba(${lc},${a*Math.max(.4,sun)})`;c.fillRect(d.x,d.y,1,1)}
 c.restore()}
const prev=KD.fx;let applied=null;
KD.fx=(c,cv,cx,cy,m)=>{if(prev)prev(c,cv,cx,cy,m);const o=KD.hdOn();const v=document.querySelector('#kd .kd-view');if(v&&(!v.querySelector('#hdL')||v.classList.contains('hd')!==o))apply();if(o){try{overlay(cv,cx,cy,m)}catch(e){}}};
})();
/* ---------- Kardia: layered "doll" sprites (HD-2D character remodel prototype) ---------- */
(function(){
const KD=window.KD;
/* sheet data, in the sheet's row order (sorted names). skin W/T/D/B, height cm, club code */
const SKIN='TWDTTTTTTTTTTWTTTTTTTDTTTTTTTBTTTDTTDTTTWWTTTTWTTTWTTTTTT';
const HGT=[179,178,170,175,168,170,177,178,161,179,185,179,179,172,177,172,172,178,177,172,172,160,178,178,173,174,173,181,175,175,170,189,173,177,171,178,178,161,176,181,176,172,170,175,179,176,178,160,176,171,178,175,177,172,173,155,168,176];
const CLUB=['m','m','f','f','px','f','x','','d','v','f','','','','','','f','f','r','','b','','c','','p','','','s','','p','d','x','v','a','','','w','f','','b','v','v','d','p','','px','','','','x','e','','','','t','','px',''];
const FEM=new Set([47,55]);/* sheet rows 49 and 57 */
let IDX=null;const idx=n=>{if(!IDX){IDX={};(typeof PEOPLE!=='undefined'?PEOPLE:[]).filter(p=>p.img&&p.s).map(p=>p.name).sort().forEach((n,i)=>IDX[n]=i)}return IDX[n]};
const SKINS={W:['#f6d9bf','#e9c1a0','#cf9f7d'],T:['#e8bd93','#d29f74','#b07d55'],D:['#c99466','#ad794d','#8a5c36'],B:['#a8724a','#8c5a35','#6c4224']};
const hash=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h};
function faceOf(h){const b=k=>(h>>>k)&3;return {jaw:b(2),brow:b(5),eye:b(8),mouth:b(11),nose:b(14)%3,ears:b(17)===0,mole:b(20)===0?1+(h&1):0,line:b(23)}}
function info(n){const i=idx(n),h=hash(n);const face=faceOf(hash(n+'·face'));if(i==null)return {skin:'T',cm:172+h%8,club:'',fem:false,h,face};return {skin:SKIN[i]||'T',cm:HGT[i]||172,club:CLUB[i]||'',fem:FEM.has(i),h,face}}
/* colour helpers */
const hx=c=>{c=c.replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');const v=parseInt(c,16);return [v>>16&255,v>>8&255,v&255]};
const rgb=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(c,t,k)=>{const a=hx(c),b=hx(t);return rgb(a.map((v,i)=>v+(b[i]-v)*k))};
const lite=c=>mix(c,'#fff4dc',.28),dark=c=>mix(c,'#1a1024',.32),line=c=>mix(c,'#140c1c',.62);
/* a 16x28 grid of material ids; materials carry base colours */
const W=16,H=28;
function build(n,o,dir,fr,blink){const I=info(n),M={},civ=n.startsWith('npc:'),pose=o.pose||'';const G=new Array(W*H).fill(null);
 const put=(x,y,w,h,mat)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&i<W&&j>=0&&j<H)G[j*W+i]=mat};
 const sk=SKINS[I.skin]||SKINS.T;M.skin=sk[0];M.skinS=sk[2];
 M.hair=o.hair||'#1e1a18';M.cloth=o.body||'#185FA5';M.clothD=o.dark||'#0C447C';M.shirt='#e9e4d6';M.belt='#2b2420';M.boot='#231c18';M.eye='#1b1416';M.mouth=mix(sk[2],'#7a2a2a',.4);
 M.brow=mix(o.hair||'#1e1a18','#000',.25);M.blush=mix(sk[0],'#e07a7a',.35);M.apron=mix(o.body||'#888','#f4efe2',.7);M.shawl='#7d5a8c';M.lamp=o.lampCol||'#9a968e';M.acc1='#d9a441';M.acc2='#c0392b';M.acc3='#3a3f46';M.white='#f4f1ea';
 const tall=I.cm>=178?1:I.cm<=168?-1:0,leg0=7+tall,leg=pose==='kneel'?2:pose==='sit'?3:leg0,top=27-19-leg;/* feet at y=27 */
 const breath=(fr==='i1')?1:0,wk=typeof fr==='number'?fr:-1;
 const bob=(wk===1||wk===3)?1:0,hy=top+breath+bob,ty=hy+9;
 const side=dir==='l'||dir==='r';
 /* legs + boots */
 const ly=ty+9;let lA=0,lB=0;if(wk===1){lA=-1}else if(wk===3){lB=-1}
 if(!side){put(5,ly+lA,3,leg+1,'clothD');put(9,ly+lB,3,leg+1,'clothD');if(I.fem&&!side){put(4,ly,8,3,'cloth')}
  if(pose==='sit'){put(3,ly+leg,4,2,'boot');put(9,ly+leg,4,2,'boot')}put(5,ly+leg+1+lA,3,1,'boot');put(9,ly+leg+1+lB,3,1,'boot');put(4,ly+leg+lA,4,1,'boot');put(9,ly+leg+lB,4,1,'boot')}
 else{const sw=wk===1?2:wk===3?-2:0;put(6+sw,ly,3,leg+1,'clothD');put(8-sw,ly,3,leg+1,'clothD');put(5+sw,ly+leg,4,2,'boot');put(7-sw,ly+leg,4,2,'boot');if(I.fem)put(5,ly,7,3,'cloth')}
 /* torso */
 put(4,ty,8,8,'cloth');if(!civ){put(5,ty+8,6,1,'belt');put(7,ty,2,3,'shirt');if(!side)put(7,ty+3,2,1,'clothD')}else{put(4,ty+8,8,1,'clothD');if((I.h>>4)%3===0&&dir!=='u')put(5,ty+3,6,7,'apron');if((I.h>>6)%5<2)put(side?5:4,ty+8,side?7:8,4,'cloth')}
 if(side)put(5,ty,6,8,'cloth');
 /* arms swing opposite to legs */
 const aA=wk===1?1:wk===3?-1:0;
 if(!side){put(3,ty,2,2,'cloth');put(11,ty,2,2,'cloth');const P=pose;
  if(P==='armsx'){put(2,ty+1,2,4,'cloth');put(12,ty+1,2,4,'cloth');put(3,ty+4,10,2,'clothD');put(4,ty+4,1,1,'skin');put(11,ty+4,1,1,'skin')}
  else if(P==='hug'){put(2,ty+1,2,3,'cloth');put(12,ty+1,2,3,'cloth');put(2,ty+3,12,2,'clothD');put(7,ty+3,2,2,'skin')}
  else{if(P==='victory'){put(1,ty+2,2,3,'cloth');put(2,ty+5,2,1,'skin')}else{put(2,ty+1+aA,2,6,'cloth');put(2,ty+7+aA,2,2,'skin')}
   if(P==='point'||P==='victory'){put(12,ty-5,2,6,'cloth');put(12,ty-7,2,2,'skin')}else if(P==='shoulder'){put(12,ty+1,4,2,'cloth');put(15,ty+1,1,2,'skin')}else{put(12,ty+1-aA,2,6,'cloth');put(12,ty+7-aA,2,2,'skin')}}}
 else{const f=dir==='l'?-1:1;const fw={point:[2,6],shoulder:[3,5],hug:[3,5],armsx:[4,3]}[pose];if(fw){const [oy,ln]=fw,sx=dir==='l'?7-ln:9;put(sx,ty+oy,ln,2,'clothD');put(dir==='l'?sx-1:sx+ln,ty+oy,1,2,'skin')}else if(pose==='victory'){put(7,ty-5,2,6,'clothD');put(7,ty-7,2,2,'skin')}else{const ax=7+(wk===1?2*f:wk===3?-2*f:0);put(ax,ty+1,2,6,'clothD');put(ax,ty+7,2,2,'skin')}}
 /* neck + head */
 put(6,hy+8,4,1,'skinS');put(4,hy+1,8,7,'skin');put(5,hy+8,6,0,'skin');
 /* hair: military cut, or neat bun */
 if(dir==='u'){put(4,hy,8,6,'hair');put(4,hy+6,8,1,'skinS');if(I.fem){put(5,hy-2,6,3,'hair');put(6,hy-3,4,1,'hair')}}
 else{put(4,hy,8,2,'hair');put(4,hy+2,1,2,'hair');put(11,hy+2,1,2,'hair');{const L=I.face.line;if(!side&&!I.fem){if(L===1)put(5,hy+2,2,1,'hair');else if(L===2)put(9,hy+2,2,1,'hair');else if(L===3){G[hy*W+4]=null;G[hy*W+11]=null}}}if(I.fem){put(4,hy+2,1,4,'hair');put(11,hy+2,1,4,'hair');put(5,hy+2,3,1,'hair');if(!side)put(6,hy-2,4,2,'hair');else put(dir==='l'?10:2,hy+1,3,3,'hair')}
  if(side){const back=dir==='l'?9:4;put(back,hy+2,3,3,'hair')}}
 /* face */
 if(dir!=='u'){const ey=hy+4-(pose==='lookup'?1:0);
  if(!side){const F=I.face;
  /* jaw */ if(F.jaw===1){put(3,hy+3,1,3,'skin');put(12,hy+3,1,3,'skin')}else if(F.jaw===2){put(4,hy+7,8,1,'skin')}else if(F.jaw===3){G[(hy+7)*W+4]=null;G[(hy+7)*W+11]=null;G[(hy+6)*W+4]=null;G[(hy+6)*W+11]=null}
  /* ears */ if(F.ears){put(3,hy+3,1,2,'skinS');put(12,hy+3,1,2,'skinS')}
  /* brows */ const by=ey-1-(F.brow===3?1:0);if(F.brow===1){put(5,by,2,1,'brow');put(9,by,2,1,'brow');put(4,by,1,1,'brow');put(11,by,1,1,'brow')}else if(F.brow===2){put(5,by+1,1,1,'brow');put(6,by,1,1,'brow');put(9,by,1,1,'brow');put(10,by+1,1,1,'brow')}else{put(5,by,2,1,'brow');put(9,by,2,1,'brow')}
  /* eyes */ if(blink){put(5,ey+1,2,1,'skinS');put(9,ey+1,2,1,'skinS')}
  else if(F.eye===1){put(5,ey+1,2,1,'eye');put(9,ey+1,2,1,'eye')}
  else if(F.eye===2){put(6,ey,1,2,'eye');put(9,ey,1,2,'eye');put(5,ey,1,1,'eye');put(10,ey,1,1,'eye')}
  else if(F.eye===3){put(5,ey+1,2,1,'eye');put(9,ey+1,2,1,'eye');put(5,ey+2,1,1,'skinS');put(10,ey+2,1,1,'skinS')}
  else{put(6,ey,1,2,'eye');put(9,ey,1,2,'eye')}
  /* nose */ if(F.nose===1)put(7,ey+2,1,1,'skinS');else if(F.nose===2)put(7,ey+1,2,2,'skinS');
  /* mouth */ const my=hy+7-(F.jaw===3?1:0);if(F.mouth===1){put(6,my-1,1,1,'mouth');put(7,my,2,1,'mouth');put(9,my-1,1,1,'mouth')}else if(F.mouth===2)put(7,my,1,1,'mouth');else if(F.mouth===3)put(6,my,4,1,'mouth');else put(7,my,2,1,'mouth');
  /* marks */ if(F.mole)put(F.mole===1?10:5,ey+3,1,1,'skinS');if(I.fem)put(4,ey+2,1,1,'blush'),put(11,ey+2,1,1,'blush');
const X=o.expr;if(X&&!side){const by=ey-1-(F.brow===3?1:0),my=hy+7-(F.jaw===3?1:0);put(5,by,6,my-by+1,'skin');
   if(X==='smile'){put(5,by,2,1,'brow');put(9,by,2,1,'brow');put(5,ey+1,1,1,'eye');put(6,ey,1,1,'eye');put(9,ey,1,1,'eye');put(10,ey+1,1,1,'eye');put(6,my-1,1,1,'mouth');put(7,my,2,1,'mouth');put(9,my-1,1,1,'mouth');put(4,ey+2,1,1,'blush');put(11,ey+2,1,1,'blush')}
   else if(X==='sad'){put(5,by+1,1,1,'brow');put(6,by,1,1,'brow');put(9,by,1,1,'brow');put(10,by+1,1,1,'brow');put(6,ey+1,1,1,'eye');put(9,ey+1,1,1,'eye');put(6,my,1,1,'mouth');put(7,my-1,2,1,'mouth');put(9,my,1,1,'mouth');if(o.tear)put(10,ey+2,1,2,'white')}
   else if(X==='angry'){put(5,by,1,1,'brow');put(6,by+1,1,1,'brow');put(9,by+1,1,1,'brow');put(10,by,1,1,'brow');put(6,ey+1,1,1,'eye');put(9,ey+1,1,1,'eye');put(6,my,4,1,'mouth')}
   else if(X==='surprised'){put(5,by-1,2,1,'brow');put(9,by-1,2,1,'brow');put(6,ey-1,1,3,'eye');put(9,ey-1,1,3,'eye');put(7,my-1,2,2,'mouth')}
   else if(X==='closed'){put(5,by,2,1,'brow');put(9,by,2,1,'brow');put(5,ey+1,2,1,'eye');put(9,ey+1,2,1,'eye');put(7,my,2,1,'mouth')}}}
  else{const ex=dir==='l'?5:10,F=I.face;put(ex,ey-1-(F.brow===3?1:0),2,1,'brow');if(blink)put(ex,ey+1,1,1,'skinS');else if(F.eye===1||F.eye===3)put(ex,ey+1,2,1,'eye');else put(ex,ey,1,2,'eye');if(F.ears)put(dir==='l'?8:7,hy+3,1,2,'skinS');put(dir==='l'?3:12,hy+4,1,2,'skin');put(dir==='l'?5:10,hy+7,1,1,'mouth');const X=o.expr;if(X==='smile')put(dir==='l'?5:9,hy+6,2,1,'mouth');else if(X==='surprised'){put(ex,ey-1,1,3,'eye');put(dir==='l'?5:10,hy+6,1,2,'mouth')}else if(X==='angry'||X==='sad')put(ex,ey-1,2,1,X==='angry'?'brow':'skin'),put(dir==='l'?(X==='angry'?6:5):(X==='angry'?9:10),ey-1,1,1,'brow');else if(X==='closed')put(ex,ey,2,2,'skin'),put(ex,ey+1,2,1,'eye')}}
 /* signature item by club */
 const c=I.club,f=dir==='l'?-1:1;
 if(c.includes('p')&&dir!=='u'){put(5,ty,1,4,'acc3');put(10,ty,1,4,'acc3');put(6,ty+4,4,3,'acc3');put(7,ty+5,2,1,'white')}
 if(c.includes('x')){put(4,hy-1,8,2,'clothD');put(dir==='l'?2:dir==='r'?11:4,hy+1,dir==='u'?8:3,1,'clothD')}
 if(c==='m'){if(dir==='u'){put(5,ty-1,6,9,'acc1');put(7,ty-4,2,4,'acc3')}else put(dir==='r'?3:11,ty-3,2,4,'acc3')}
 if(c==='d'&&dir!=='u'){put(4,hy+8,8,1,'acc3');put(4,hy+7,1,2,'acc3');put(11,hy+7,1,2,'acc3')}
 if(c==='v'){put(5,ly+leg-3,3,2,'white');put(9,ly+leg-3,3,2,'white')}
 if(c==='r'||c==='c'){put(4,hy+2,8,1,c==='r'?'acc2':'acc1')}
 if(c==='w'){put(4,hy+1,8,1,'acc3');if(dir!=='u'){put(5,hy+1,2,1,'white');put(9,hy+1,2,1,'white')}}
 if(c==='e'&&dir!=='u'){put(side?(dir==='l'?6:8):12,ty+2,2,2,'white');put(side?(dir==='l'?6:8):12,ty+2,1,1,'acc2')}
 if(c==='a'&&dir!=='u'){put(10,ty+1,1,3,'acc2')}
 if(c==='s'&&dir!=='u'){put(7,ty+3,2,3,'white')}
 if(c==='b'&&dir!=='u'){put(12,ty+5,3,3,'acc1')}
 if(c==='t'&&dir!=='u'){put(dir==='l'?0:13,ty+6,3,3,'acc2')}
 if(c==='f'&&dir!=='u'){put(4,ty+5,8,1,'white')}
 if(c===''){if((I.h>>3)%3===0)put(2,ty+6,2,1,'acc3');if((I.h>>5)%3===0)put(9,ty+1,2,1,'acc1')}
 if(o.acc==='shawl'||o.acc2==='shawl')put(3,ty-1,10,3,'shawl');if((o.acc==='lamp'||o.acc2==='lamp')&&dir!=='u')put(side?(dir==='l'?2:12):13,ty+6,3,4,'lamp');if(o.acc==='bell'||o.acc2==='bell')put(11,ty+5,2,2,'acc1');
 /* paint: 3 tones lit from top-left + selective outline */
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
 const at=(i,j)=>i<0||j<0||i>=W||j>=H?null:G[j*W+i];
 const FLAT=new Set(['eye','mouth','blush','white','brow','acc1','acc2','acc3']);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const m=G[j*W+i];if(!m)continue;let col=M[m]||'#f0f';if(FLAT.has(m)){x.fillStyle=col;x.fillRect(i,j,1,1);continue}
  const up=at(i,j-1),lf=at(i-1,j),rt=at(i+1,j),dn=at(i,j+1);
  if((up!==m||lf!==m)&&m!=='skin')col=lite(col);else if(rt!==m||dn!==m)col=dark(col);
  x.fillStyle=col;x.fillRect(i,j,1,1)}
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){if(G[j*W+i])continue;const ns=[at(i-1,j),at(i+1,j),at(i,j-1),at(i,j+1)].filter(Boolean);if(!ns.length)continue;x.fillStyle=line(M[ns[0]]||'#333');x.fillRect(i,j,1,1)}
 return cv}
const cache=new Map();
function get(n,o,dir,fr,blink){const k=n+'|'+(o.body||'')+'|'+(o.hair||'')+'|'+(o.acc||'')+(o.acc2||'')+(o.lampCol||'')+'|'+(o.pose||'')+(o.expr||'')+(o.tear?'t':'')+'|'+dir+'|'+fr+'|'+(blink?1:0);let v=cache.get(k);if(!v){if(cache.size>900)cache.clear();v=build(n,o,dir==='r'?'r':dir,fr,blink);cache.set(k,v)}return v}
let on=true;try{on=localStorage.getItem('kdDoll')!=='0'}catch(e){}
KD.dollOn=()=>on&&KD.hdOn&&KD.hdOn();KD.dollToggle=v=>{on=v==null?!on:!!v;try{localStorage.setItem('kdDoll',on?'1':'0')}catch(e){}};
KD.dollImg=(n,o,dir,fr)=>get(n,o,dir,fr||'i0',false);
/* draw: returns true when it handled the sprite */
KD.doll=(c,x,y,o)=>{if(!KD.dollOn())return false;if(!KD.EXPR)return false;if(!o.nm){const k=o.npcK||(KD.cutting&&o.body?'c'+o.body+(o.hair||''):null);if(!k)return false;o=Object.assign({},o,{nm:'npc:'+k})}const t=(KD.F&&KD.F.t)||performance.now()/1000;const dir=o.dir||'d';
 let fr;if(o.wk!=null)fr=Math.floor(o.wk*2.5)%4;else fr=(Math.floor(t/1.2+(hash(o.nm)%7)/7)%2)?'i1':'i0';
 const ph=hash(o.nm)%97/97,cyc=(t/4+ph)%1,blink=dir!=='u'&&cyc<.035;
 const now=performance.now(),ex=KD.EXPR[o.nm];let ny=o.bow?1:0;
 if(ex&&ex.until>now){if(!o.expr)o=Object.assign({},o,{expr:ex.x,tear:ex.tear});if(ex.nod&&now-ex.nod<260)ny+=1}
 else if(KD.cutting&&KD.cutExpr&&!o.expr)o=Object.assign({},o,{expr:KD.cutExpr});
 KD.SPOS[o.nm]={x,y,t:now};
 if(o.run&&o.wk!=null)ny-=(fr===1||fr===3)?1:0;
 c.save();if(o.gray)c.filter='grayscale(1) brightness(.85)';
 if(o.pose==='collapse'){const im=get(o.nm,Object.assign({},o,{pose:''}),'d','i0',true);c.translate(x+8,y+14);c.rotate(dir==='l'?-Math.PI/2:Math.PI/2);c.drawImage(im,-W/2,-H+4);c.restore();return true}
 if(dir==='r'){c.translate(x+16,0);c.scale(-1,1);c.drawImage(get(o.nm,o,'l',fr,blink),0,y+16-H+ny)}else c.drawImage(get(o.nm,o,dir,fr,blink),x,y+16-H+ny);c.restore();return true};
KD.EXPR={};KD.SPOS={};
/* expression + emote for a character for a while: KD.react(name,{x:'smile',emote:'♪',ms:1600}) */
KD.react=(nm,o)=>{if(!nm)return;const now=performance.now();KD.EXPR[nm]={x:o.x||null,emote:o.emote||null,until:now+(o.ms||1800),nod:o.nod?now:0,t0:now,tear:o.tear}};
KD.drawEmotes=(c)=>{const now=performance.now();for(const k in KD.EXPR){const e=KD.EXPR[k],p=KD.SPOS[k];if(!e.emote||e.until<now||!p||now-p.t>200)continue;const a=Math.min(1,(now-e.t0)/140),sc=a<1?.6+a*.5:1+Math.sin((now-e.t0)/120)*.03,fade=Math.min(1,(e.until-now)/250);
  const bx=p.x+11,by=p.y-17;c.save();c.globalAlpha=fade;c.translate(bx,by);c.scale(sc,sc);c.fillStyle='#fbfaf6';c.strokeStyle='#2a2430';c.lineWidth=.8;c.beginPath();c.roundRect?c.roundRect(-6,-6,12,10,3):c.rect(-6,-6,12,10);c.fill();c.stroke();c.beginPath();c.moveTo(-2,4);c.lineTo(-4,7);c.lineTo(1,4);c.fill();
  const col={'!':'#c0392b','?':'#2563eb','♪':'#7c3aed','💧':'#2b8fd6','💢':'#c0392b','…':'#2a2430'}[e.emote]||'#2a2430';c.fillStyle=col;c.font='bold 8px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(e.emote==='💧'?'💧':e.emote==='💢'?'💢':e.emote,0,-.5);c.restore()}};
})();
/* ---------- Tally the fox, remodelled to match the new sprites ---------- */
(function(){const KD=window.KD,W=22,H=18,cache=new Map();
 const hx=c=>{const v=parseInt(c.slice(1),16);return [v>>16&255,v>>8&255,v&255]},rgb=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join(''),mix=(a,b,k)=>{const A=hx(a),B=hx(b);return rgb(A.map((v,i)=>v+(B[i]-v)*k))};
 const M={fur:'#efece4',furS:'#d3cfc4',chest:'#fbfaf6',ear:'#e8a3a0',eye:'#231a18',nose:'#231a18',rib:'#E24B4A',paw:'#cfcabd',tip:'#ffffff'};
 const FLAT=new Set(['eye','nose','rib','tip']);
 function build(fr,blink){const G=new Array(W*H).fill(null),put=(x,y,w,h,m)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&j>=0&&i<W&&j<H)G[j*W+i]=m},
  ell=(cx,cy,rx,ry,m)=>{for(let j=Math.floor(cy-ry);j<=cy+ry;j++)for(let i=Math.floor(cx-rx);i<=cx+rx;i++){const dx=(i+.5-cx)/rx,dy=(j+.5-cy)/ry;if(dx*dx+dy*dy<=1&&i>=0&&j>=0&&i<W&&j<H)G[j*W+i]=m}};
  const sway=fr?1:0;
  /* sitting fox, side-on, facing right: big brush tail, upright chest, long snout, tall ears */
  ell(4.5,12-sway,3.8,4.2,'fur');ell(2.6,9-sway,2,2.2,'tip');put(5,13-sway,2,1,'rib');
  ell(10.5,12,4.2,4.8,'fur');ell(13,10.5,2.4,4,'chest');put(7,15,8,2,'fur');
  put(12,12,2,5,'fur');put(14,12,2,5,'furS');put(11,16,3,1,'paw');put(14,16,3,1,'paw');
  ell(15,6,3.6,3.2,'fur');ell(19,7,3,1.5,'fur');ell(16.5,8,2.4,1.3,'chest');
  put(12,1,2,4,'fur');put(12,0,1,1,'fur');put(15,1,2,4,'fur');put(16,0,1,1,'fur');put(13,2,1,2,'ear');put(15,2,1,2,'ear');if(fr)G[0*W+16]=null;
  put(21,6,1,2,'nose');if(blink)put(16,6,2,1,'furS');else{put(16,5,2,2,'eye');put(16,5,1,1,'tip')}put(18,8,2,1,'furS');
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d'),at=(i,j)=>i<0||j<0||i>=W||j>=H?null:G[j*W+i];
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const m=G[j*W+i];if(!m)continue;let c=M[m];if(!FLAT.has(m)){const up=at(i,j-1),lf=at(i-1,j),rt=at(i+1,j),dn=at(i,j+1);if(up!==m&&!up)c=mix(c,'#fffdf4',.5);else if(!dn||!rt)c=mix(c,'#5a4a5a',.28)}x.fillStyle=c;x.fillRect(i,j,1,1)}
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){if(G[j*W+i])continue;const n=[at(i-1,j),at(i+1,j),at(i,j-1),at(i,j+1)].find(Boolean);if(n){x.fillStyle=mix(M[n],'#1a1020',.6);x.fillRect(i,j,1,1)}}
  return cv}
 KD.foxHD=(c,x,y,t)=>{const fr=Math.floor(t*1.6)%2,bl=(t/3.3)%1<.04,k=fr+'|'+bl;let im=cache.get(k);if(!im){im=build(fr,bl);cache.set(k,im)}c.drawImage(im,x-4,y-2+Math.round(Math.sin(t*3)*.6))};
})();
/* ---------- dialogue reactions: the speaker's sprite nods, changes face, shows a bubble ---------- */
(function(){const KD=window.KD;
 const RX=[[/!{2}|💢|angry|enough|stop it|shut up|โกรธ|หยุดนะ|พอแล้ว|อย่ามา|ไม่ไหวแล้ว/i,'angry','💢'],
  [/sorry|cry|tears|miss (you|them)|ขอโทษ|เสียใจ|ร้องไห้|คิดถึง|เศร้า/i,'sad','💧'],
  [/^(…|\.\.\.)|…$|\.\.\.$|เหนื่อย|ไม่รู้สิ/i,'sad','…'],
  [/haha|ha!|thank|great|nice|yay|love|ฮ่า|555|ขอบคุณ|ดีใจ|เยี่ยม|สุดยอด|สนุก|♪/i,'smile','♪'],
  [/!|เอ๊ะ|หา\?|อะไรนะ|จริงเหรอ|ว้าว|wow|what\?/i,'surprised','!'],
  [/\?$|\?"$|ไหม\??"?$|มั้ย\??"?$|เหรอ\??"?$/i,null,'?']];
 function target(who,face){if(face&&face.img&&typeof RGP!=='undefined'){const p=RGP.find(q=>q.img===face.img);if(p)return p.name}
  if(who&&KD.st&&typeof RGP!=='undefined'){for(const m of KD.st.party||[]){const p=RGP.find(q=>q.name===m.name);if(p&&(KD.nm?KD.nm(p):p.name)===who)return m.name}}
  const e=KD.talkEv;if(e&&e.kind==='npc'){if(e.look&&e.look.nm)return e.look.nm;if(e._k)return 'npc:'+e._k}return null}
 KD.onLine=(who,line,face)=>{if(!who||!KD.dollOn||!KD.dollOn())return;const nm=target(who,face);if(!nm)return;const t=String(line||'');
  let x=null,em=null;for(const [re,xx,ee] of RX){if(re.test(t)){x=xx;em=ee;break}}
  KD.react(nm,{x,emote:em,nod:1,ms:em?1700:900})};
})();
/* ---------- Kardia: Octopath-style battle layout (side-on stage, turn order, animated party) ---------- */
(function(){
const KD=window.KD,LW=320,LH=180;
const PPOS=[[226,98],[250,114],[222,134],[246,152]];
const now=()=>performance.now();
KD.OB={on:()=>!!(KD.dollOn&&KD.dollOn()),LW,LH,
 epos(i,n){const span=170,x=30+(i+.5)*span/n,y=118+(n>1&&i%2?16:0);return [Math.round(x),y]},
 ppos(i){return PPOS[i]||PPOS[0]}};
const CSS=`#kdBattle.ob{background:radial-gradient(ellipse at 50% 0%,#2a2230,#0d0b10 70%)!important}
#kdBattle.ob #kbC{border-radius:4px!important;box-shadow:0 0 0 1px rgba(214,184,120,.35),0 10px 30px rgba(0,0,0,.6);background:#000!important}
#kdBattle.ob #kbMsg{text-align:center;background:linear-gradient(90deg,transparent,rgba(10,8,14,.92) 18%,rgba(10,8,14,.92) 82%,transparent)!important;border:none!important;border-top:1px solid rgba(214,184,120,.5)!important;border-bottom:1px solid rgba(214,184,120,.5)!important;border-radius:0!important;font-size:13px;letter-spacing:.01em}
#kdBattle.ob #kbParty{gap:3px!important}
#kdBattle.ob .obRow{display:grid;grid-template-columns:14px 1fr 118px;align-items:center;gap:6px;padding:4px 10px 5px 6px;background:linear-gradient(90deg,rgba(20,16,26,.2),rgba(20,16,26,.92) 30%);border-bottom:1px solid rgba(214,184,120,.18)}
#kdBattle.ob .obRow.cur{background:linear-gradient(90deg,rgba(120,90,40,.15),rgba(60,44,24,.95) 30%);border-bottom-color:rgba(250,199,117,.7)}
#kdBattle.ob .obRow.ko{opacity:.45}
#kdBattle.ob .obRow .dm{color:#FAC775;font-size:11px;visibility:hidden}#kdBattle.ob .obRow.cur .dm{visibility:visible}
#kdBattle.ob .obRow .nm{font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#kdBattle.ob .obRow .st{display:block;font-size:10.5px;color:#a8a29e;font-weight:400;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#kdBattle.ob .obRow .hp{font:700 15px/1 ui-monospace,monospace;text-align:right;white-space:nowrap}#kdBattle.ob .obRow .hp small{font-size:10px;color:#a8a29e;font-weight:400}
#kdBattle.ob .obBar{height:3px;background:#2b2630;margin-top:3px}#kdBattle.ob .obBar i{display:block;height:100%}
#kdBattle.ob #kbCmd{grid-template-columns:1fr!important;gap:2px!important;max-width:300px!important;margin-left:auto!important;margin-right:0!important}
#kdBattle.ob #kbCmd button{border:none!important;border-radius:0!important;background:linear-gradient(90deg,rgba(20,16,26,.15),rgba(20,16,26,.9) 25%)!important;padding:8px 12px 8px 26px!important;position:relative;font-size:14px!important;border-bottom:1px solid rgba(214,184,120,.15)!important}
#kdBattle.ob #kbCmd button::before{content:'◆';position:absolute;left:9px;top:9px;font-size:10px;color:rgba(214,184,120,.45)}
#kdBattle.ob #kbCmd button:hover:not(:disabled),#kdBattle.ob #kbCmd button:focus-visible{background:linear-gradient(90deg,rgba(120,90,40,.2),rgba(70,52,26,.95) 25%)!important}
#kdBattle.ob #kbCmd button:hover::before{color:#FAC775}`;
KD.OB.css=()=>{if(!document.getElementById('obCss')){const st=document.createElement('style');st.id='obCss';st.textContent=CSS;document.head.appendChild(st)}};
/* backdrop: the current map, blurred like a diorama behind the stage */
let bgKey=null,bgCv=null;
function backdrop(c,B){const m=KD.F&&KD.F.map,key=(m&&m.id)+'|'+(B.boss?1:0)+'|'+(KD.st&&KD.st.colour&&m?KD.st.colour[m.id]:0);
 if(key!==bgKey){bgKey=key;bgCv=document.createElement('canvas');bgCv.width=LW*2;bgCv.height=LH*2;const b=bgCv.getContext('2d');b.scale(2,2);
  const HM=m&&KD.hdMap?KD.hdMap(m):null,src=HM?HM.c:(m&&m.cC);
  if(src){const sc=src.width/(m.w*16),px=KD.F.x*16,py=KD.F.y*16,w=200,h=112;const sx=Math.max(0,Math.min(m.w*16-w,px-w/2)),sy=Math.max(0,Math.min(m.h*16-h,py-h/2));
   const col=Math.max(.15,(KD.st.colour&&KD.st.colour[m.id])||0);b.filter=`blur(3px) saturate(${.3+col*.8}) brightness(.62)`;b.drawImage(src,sx*sc,sy*sc,w*sc,h*sc,-10,-10,LW+20,LH*.62+20);b.filter='none'}
  else{const g=b.createLinearGradient(0,0,0,LH);g.addColorStop(0,'#2c2733');g.addColorStop(1,'#141017');b.fillStyle=g;b.fillRect(0,0,LW,LH)}
  /* ground plane */
  const gy=LH*.55,g=b.createLinearGradient(0,gy,0,LH);g.addColorStop(0,B.boss?'rgba(60,24,26,.85)':'rgba(46,40,36,.85)');g.addColorStop(1,'rgba(14,11,12,1)');b.fillStyle=g;b.fillRect(0,gy,LW,LH-gy);
  b.strokeStyle='rgba(255,240,210,.06)';b.lineWidth=.6;for(let i=-8;i<=8;i++){b.beginPath();b.moveTo(LW/2+i*14,gy);b.lineTo(LW/2+i*60,LH);b.stroke()}for(let k=1;k<6;k++){const y=gy+(LH-gy)*Math.pow(k/6,1.6);b.beginPath();b.moveTo(0,y);b.lineTo(LW,y);b.stroke()}
  const hz=b.createLinearGradient(0,gy-14,0,gy+10);hz.addColorStop(0,'rgba(255,230,190,0)');hz.addColorStop(.6,'rgba(255,230,190,.10)');hz.addColorStop(1,'rgba(255,230,190,0)');b.fillStyle=hz;b.fillRect(0,gy-14,LW,24);
  const v=b.createRadialGradient(LW/2,LH*.55,LH*.3,LW/2,LH*.55,LH*.95);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.6)');b.fillStyle=v;b.fillRect(0,0,LW,LH)}
 c.drawImage(bgCv,0,0,LW,LH)}
KD.OB.bg=(c,B)=>backdrop(c,B);
/* party on the right, facing left */
function lookOf(a){return Object.assign({},KD.look(a.name))}
KD.OB.fx=[];KD.OB.addFx=(k,at,from)=>{KD.OB.fx.push({k,at,from,t0:now()})};
KD.OB.party=(c,B,POP)=>{const t=now();B.pa.forEach((a,i)=>{let [x,y]=KD.OB.ppos(i);a.sx=x;a.sy=y;const L=lookOf(a);let wk=null,dir='l';
  if(B.cur===a)x-=12;
  const an=a.anim;if(an){const p=(t-an.t0)/(an.ms||640);if(p>=1)a.anim=null;else if(an.k==='dash'&&an.to){const tx=(an.to.sx||120)+28,ty=an.to.party?an.to.sy:(an.to.sy||118);const q=p<.45?p/.45:p<.6?1:1-(p-.6)/.4;const e=q*q*(3-2*q);x+= (tx-x)*e;y+=(ty-y)*e*.6;wk=p*5;if(p>.6)dir='r'}
   else if(an.k==='cast'){y-=Math.sin(p*Math.PI)*4}}
  /* ground shadow */
  c.fillStyle='rgba(0,0,0,.38)';c.beginPath();c.ellipse(x+15,y+1,13,3.5,0,0,7);c.fill();
  c.save();const ko=a.hp<=0,low=!ko&&a.hp<a.mhp*.25,hitT=a.hitT&&t-a.hitT<220;
  if(ko){c.translate(x+2,y-2);c.rotate(-Math.PI/2);c.translate(-x-2,-y+2);c.filter='grayscale(1) brightness(.7)';c.translate(-26,-6)}

  if(hitT){c.filter='brightness(2.6)';c.translate(Math.sin(t/20)*2,0)}
  const won=B.win&&!ko;let pose='',expr=null;if(won){pose='victory';expr='smile';const j=Math.max(0,Math.sin((t-B.win)/180*Math.PI+i));y-=Math.round(j*5)}else if(low){pose='kneel';expr='sad'}else if(an&&(an.k==='cast'||an.k==='item')){pose='point'}else if(hitT){expr='angry'}
  c.translate(x,y-32);c.scale(2,2);KD.doll(c,0,0,Object.assign(L,{dir:won?'d':dir,wk,pose,expr}));c.restore();
  if(an&&(an.k==='cast'||an.k==='item')){const p=(t-an.t0)/(an.ms||640);c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x+16,y-26,2,x+16,y-26,30);g.addColorStop(0,`rgba(${an.col||'250,199,117'},${.5*(1-p)})`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-20,y-60,72,72);c.restore()}
  if(B.cur===a){c.fillStyle='#FAC775';const b=Math.sin(t/180)*2;c.beginPath();c.moveTo(x+16,y-62+b);c.lineTo(x+12,y-68+b);c.lineTo(x+20,y-68+b);c.fill()}});
 drawFx(c,B,t);
 if(B.win){for(let k=0;k<14;k++){const a=((t-B.win)/1600+k/14)%1,x=200+((k*53)%110),y=150-a*120;c.fillStyle=`rgba(255,${200+k*3},120,${1-a})`;c.fillRect(x,y,1.5,1.5)}}
 POP.forEach(p=>{if(!p.t.party)return;const a=p.t;c.fillStyle=p.txt.startsWith('+')?'#9fe08a':p.txt==='miss'?'#a8a29e':'#ff9b8a';c.font='bold 11px ui-monospace,monospace';c.textAlign='center';c.strokeStyle='rgba(0,0,0,.8)';c.lineWidth=3;const y=(a.sy||100)-60-(1-p.l)*14;c.strokeText(p.txt,(a.sx||270)+16,y);c.fillText(p.txt,(a.sx||270)+16,y)})};
function ctr(u){return u.party?[(u.sx||250)+16,(u.sy||120)-26]:[u.sx||100,(u.sy||118)-30]}
const ITEM_IC='🧪';
function drawFx(c,B,t){KD.OB.fx=KD.OB.fx.filter(f=>t-f.t0<1100);for(const f of KD.OB.fx){const p=(t-f.t0)/({slash:380,impact:300,stamp:700,heal:1000,shield:900,echo:1000,toss:420}[f.k]||800);if(p>1)continue;const [x,y]=ctr(f.at);c.save();
  if(f.k==='impact'){c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,245,220,${1-p})`;c.lineWidth=1.4;for(let k=0;k<8;k++){const a=k/8*Math.PI*2,r0=3+p*6,r1=6+p*16;c.beginPath();c.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0);c.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);c.stroke()}}
  else if(f.k==='slash'){c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(200,225,255,${1-p})`;c.lineWidth=3*(1-p)+.6;c.beginPath();c.arc(x+6,y+4,22,-2.4+p*1.2,-.9+p*1.2);c.stroke();c.strokeStyle=`rgba(255,255,255,${1-p})`;c.lineWidth=1;c.beginPath();c.arc(x+6,y+4,20,-2.3+p*1.2,-1+p*1.2);c.stroke()}
  else if(f.k==='stamp'){const sc=p<.25?2-p*4:1;c.globalAlpha=p<.7?1:1-(p-.7)/.3;c.translate(x,y);c.rotate(-.18);c.scale(sc,sc);c.strokeStyle='#c0392b';c.lineWidth=1.6;c.strokeRect(-9,-9,18,18);c.fillStyle='#c0392b';c.font='bold 14px serif';c.textAlign='center';c.textBaseline='middle';c.fillText('D',0,1)}
  else if(f.k==='heal'){c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y+10,1,x,y+10,26);g.addColorStop(0,`rgba(150,240,150,${.45*(1-p)})`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-26,y-16,52,52);for(let k=0;k<7;k++){const sx=x-14+((k*37)%28),sy=y+22-p*40-((k*13)%12),a=1-p;c.fillStyle=`rgba(190,255,190,${a})`;c.fillRect(sx-.5,sy-2,1,5);c.fillRect(sx-2,sy-.5,5,1)}}
  else if(f.k==='shield'){c.globalCompositeOperation='lighter';const r=10+p*10;c.strokeStyle=`rgba(140,190,255,${.9*(1-p)})`;c.lineWidth=1.4;c.beginPath();for(let k=0;k<7;k++){const a=k/6*Math.PI*2+p;c.lineTo(x+Math.cos(a)*r,y+8+Math.sin(a)*r*1.2)}c.stroke();c.fillStyle=`rgba(140,190,255,${.15*(1-p)})`;c.fill()}
  else if(f.k==='echo'){const [fx,fy]=ctr(f.from);for(let k=1;k<=3;k++){c.globalAlpha=(1-p)*(.5/k);c.globalCompositeOperation='lighter';c.fillStyle='rgba(200,160,255,1)';c.beginPath();c.ellipse(fx-k*8*p*2,fy+6,7,16,0,0,7);c.fill()}c.globalAlpha=1-p;c.strokeStyle='rgba(220,190,255,.9)';c.lineWidth=1;c.beginPath();c.arc(fx,fy+6,6+p*24,0,7);c.stroke()}
  else if(f.k==='toss'){const [fx,fy]=ctr(f.from),qx=fx+(x-fx)*p,qy=fy+(y-fy)*p-Math.sin(p*Math.PI)*24;c.font='9px sans-serif';c.textAlign='center';c.fillText(ITEM_IC,qx,qy)}
  c.restore()}}
/* turn order strip, top left */
const imgs={};
KD.OB.turns=(c,B)=>{const L=[...B.pa.filter(a=>a.hp>0),...B.en.filter(e=>e.hp>0)].sort((a,b)=>(b.spd||0)-(a.spd||0));let x=6;
 c.fillStyle='rgba(10,8,14,.7)';c.fillRect(0,4,Math.min(LW,12+L.length*19),20);c.fillStyle='rgba(214,184,120,.6)';c.fillRect(0,24,Math.min(LW,12+L.length*19),.6);
 L.forEach(u=>{const act=B.cur===u||B.acting===u;c.fillStyle=u.party?'#2a3644':'#4a2226';c.fillRect(x,7,15,15);
  if(u.party){const im=KD.dollImg&&KD.dollImg(u.name,lookOf(u),'d');if(im){c.save();c.imageSmoothingEnabled=false;c.drawImage(im,3,0,10,11,x+1,8,13,14);c.restore()}}
  else{c.fillStyle='#f1d6c8';c.font='bold 9px sans-serif';c.textAlign='center';c.fillText(String(u.name||'?').replace(/^[^\wก-๙]+/,'').slice(0,1),x+7.5,18)}
  c.strokeStyle=act?'#FAC775':u.party?'rgba(160,190,220,.5)':'rgba(230,120,110,.55)';c.lineWidth=act?1.4:.8;c.strokeRect(x+.5,7.5,14,14);x+=19})};
KD.OB.rows=(B,esc)=>B.pa.map(a=>{const st=[a.st.ana?'🫁 anaphylaxis':'',a.st.md?'▼ Mark Down':'',a.st.blind?'◌ ตาพร่า':'',a.st.tag==='over'?'🏷️ แพงเกิน':'',a.st.tag==='worth'?'🏷️ ไร้ค่า':'',a.st.guard?'🛡️':'',a.st.shield?'◈ โล่':''].filter(Boolean).join(' · ');
 return `<div class="obRow${B.cur===a?' cur':''}${a.hp<=0?' ko':''}"><span class="dm">◆</span><div style="min-width:0"><span class="nm">${esc(a.short)} <span style="font-weight:400;color:#a8a29e;font-size:11px">Lv${a.lv}</span></span>${st?`<span class="st">${st}</span>`:''}</div>
 <div><div class="hp">${a.hp}<small>/${a.mhp}</small></div><div class="obBar"><i style="width:${Math.max(0,a.hp/a.mhp*100)}%;background:${a.hp<a.mhp*.25?'#e0705a':'#97C459'}"></i></div><div class="obBar" style="height:2px;margin-top:2px"><i style="width:${Math.max(0,a.mp/a.mmp*100)}%;background:#6fa8dc"></i></div></div></div>`}).join('');
})();
/* ---------- enemy HD pass: shading, outline, texture, idle breathing, size normalised ---------- */
(function(){const KD=window.KD,SC={},BW=170,BH=240,AX=85,AY=220;
 const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
 const buf=mk(BW*2,BH*2),out=mk(BW*2,BH*2),noise=mk(64,64);{const n=noise.getContext('2d'),d=n.createImageData(64,64);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}n.putImageData(d,0,0)}
 let pat=null;
 function measure(e,draw,i){const c=mk(BW,BH),g=c.getContext('2d');try{draw(g,e,AX,AY,0,i)}catch(x){}const d=g.getImageData(0,0,BW,BH).data;let top=BH,bot=0,l=BW,r=0;for(let y=0;y<BH;y++)for(let x=0;x<BW;x++)if(d[(y*BW+x)*4+3]>20){if(y<top)top=y;if(y>bot)bot=y;if(x<l)l=x;if(x>r)r=x}
  const h=Math.max(8,bot-top),w=Math.max(8,r-l);const want=e.boss?110:62;let s=Math.min(want/h,(e.boss?160:84)/w);return Math.max(.8,Math.min(2.4,s))}
 KD.OB.enemy=(c,e,x,y,t,i,draw0)=>{const draw=(KD.OB.HD&&KD.OB.HD[e.k])||draw0;const k=e.k+(e.boss?'*':'');if(SC[k]==null)SC[k]=measure(e,draw,i);const s=SC[k];
  const g=buf.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,buf.width,buf.height);g.setTransform(2,0,0,2,0,0);g.imageSmoothingEnabled=false;
  const br=1+Math.sin(t*2.2+i*1.7)*.025;g.translate(AX,AY);g.scale(s,s*br);g.translate(-x,-y);try{draw(g,e,x,y,t,i)}catch(x){}
  g.setTransform(1,0,0,1,0,0);
  /* light from the top-left, shadow bottom-right, contact darkening at the feet */
  g.globalCompositeOperation='source-atop';const lg=g.createLinearGradient(AX*2-90,AY*2-200,AX*2+90,AY*2);lg.addColorStop(0,'rgba(255,244,214,.30)');lg.addColorStop(.45,'rgba(255,255,255,0)');lg.addColorStop(1,'rgba(24,10,40,.42)');g.fillStyle=lg;g.fillRect(0,0,buf.width,buf.height);
  const ao=g.createLinearGradient(0,AY*2-24,0,AY*2);ao.addColorStop(0,'rgba(0,0,0,0)');ao.addColorStop(1,'rgba(10,4,16,.35)');g.fillStyle=ao;g.fillRect(0,AY*2-24,buf.width,24);
  if(!pat)pat=g.createPattern(noise,'repeat');g.globalAlpha=.07;g.fillStyle=pat;g.fillRect(0,0,buf.width,buf.height);g.globalAlpha=1;
  /* rim light on the side facing the party */
  g.globalCompositeOperation='source-atop';const rl=g.createLinearGradient(AX*2+20,0,AX*2+90,0);rl.addColorStop(0,'rgba(255,220,170,0)');rl.addColorStop(1,'rgba(255,220,170,.18)');g.fillStyle=rl;g.fillRect(0,0,buf.width,buf.height);g.globalCompositeOperation='source-over';
  const o=out.getContext('2d');o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,out.width,out.height);o.filter='drop-shadow(2px 0 0 #120a18) drop-shadow(-2px 0 0 #120a18) drop-shadow(0 2px 0 #120a18) drop-shadow(0 -2px 0 #120a18)';o.drawImage(buf,0,0);o.filter='none';
  if(e.boss){o.globalCompositeOperation='destination-over';o.filter='blur(6px)';o.globalAlpha=.55;o.drawImage(buf,0,0);o.filter='none';o.globalAlpha=1;o.globalCompositeOperation='source-over'}
  c.drawImage(out,x-AX,y-AY,BW,BH)};
})();

/* hand-redrawn common enemies for the HD stage */
(function(){const KD=window.KD;
 const blob=(g,pts)=>{g.beginPath();pts.forEach(([x,y],k)=>k?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
 KD.OB.HD={
 wisp:(g,e,x,y,t,i)=>{const b=Math.sin(t*3+i)*2.5,cx=x,cy=y-22+b;
  const gl=g.createRadialGradient(cx,cy,2,cx,cy,22);gl.addColorStop(0,'rgba(220,226,240,.35)');gl.addColorStop(1,'rgba(220,226,240,0)');g.fillStyle=gl;g.fillRect(cx-24,cy-26,48,52);
  const bd=g.createLinearGradient(cx,cy-14,cx,cy+18);bd.addColorStop(0,'#eceae4');bd.addColorStop(1,'rgba(170,168,176,.15)');g.fillStyle=bd;
  g.beginPath();g.moveTo(cx-10,cy-2);g.bezierCurveTo(cx-11,cy-16,cx+11,cy-16,cx+10,cy-2);
  for(let k=0;k<4;k++){const sx=cx+10-k*5,w=Math.sin(t*4+k+i)*2;g.quadraticCurveTo(sx-1+w,cy+12+(k%2)*5,sx-5,cy+4+w)}g.closePath();g.fill();
  g.fillStyle='#2b2733';g.beginPath();g.ellipse(cx-4,cy-5,1.8,2.6,0,0,7);g.ellipse(cx+4,cy-5,1.8,2.6,0,0,7);g.fill();
  g.fillStyle='rgba(255,255,255,.8)';g.fillRect(cx-5,cy-7,1,1);g.fillRect(cx+3,cy-7,1,1);
  g.strokeStyle='rgba(60,56,70,.6)';g.lineWidth=.8;g.beginPath();g.arc(cx,cy+1,2.2,.2*Math.PI,.8*Math.PI);g.stroke()},
 hound:(g,e,x,y,t,i)=>{const f=e.st&&e.st.fold,b=Math.round(Math.sin(t*5+i)),p0='#efe6d0',p1='#d9ccad',p2='#c2b38f',ln='#9c8c68';
  g.save();g.translate(x-2,y);if(f){g.fillStyle=p1;blob(g,[[-16,-2],[16,-2],[12,-16],[-12,-16]]);g.fillStyle=p0;blob(g,[[-12,-16],[12,-16],[0,-24]]);g.strokeStyle=ln;g.lineWidth=.7;g.beginPath();g.moveTo(0,-24);g.lineTo(0,-2);g.stroke();g.restore();return}
  g.fillStyle=p2;blob(g,[[-14,-10],[-10,0],[-7,0],[-9,-10]]);blob(g,[[6,-10],[9,0],[12,0],[11,-10]]);
  g.fillStyle=p0;blob(g,[[-18,-20+b],[8,-22+b],[12,-10],[-14,-9]]);g.fillStyle=p1;blob(g,[[-14,-9],[12,-10],[8,-22+b],[-2,-14]]);
  g.fillStyle=p2;blob(g,[[-14,-12],[-10,0],[-6,0],[-8,-11]]);blob(g,[[4,-11],[7,0],[11,0],[10,-11]]);
  g.fillStyle=p0;blob(g,[[6,-24+b],[20,-28+b],[24,-20+b],[14,-14+b]]);g.fillStyle=p1;blob(g,[[8,-24+b],[11,-34+b],[15,-26+b]]);blob(g,[[16,-26+b],[19,-35+b],[21,-27+b]]);
  g.fillStyle=p0;blob(g,[[-18,-20+b],[-28,-30+b+Math.sin(t*8)*2],[-24,-18+b]]);
  g.strokeStyle=ln;g.lineWidth=.6;g.beginPath();g.moveTo(-18,-20+b);g.lineTo(12,-10);g.moveTo(8,-22+b);g.lineTo(-2,-14);g.moveTo(14,-14+b);g.lineTo(20,-28+b);g.stroke();
  g.fillStyle='#1d1a16';g.fillRect(18,-24+b,2,2);g.fillStyle='#7a6c52';g.fillRect(23,-21+b,2,1);g.restore()},
 ink:(g,e,x,y,t,i)=>{const b=Math.sin(t*2+i)*1.5;g.save();g.translate(x,y);
  const gr=g.createRadialGradient(-5,-20,2,0,-12,22);gr.addColorStop(0,'#3a3550');gr.addColorStop(.6,'#15121e');gr.addColorStop(1,'#0a0810');g.fillStyle=gr;
  g.beginPath();g.moveTo(-18-b,-2);g.bezierCurveTo(-22,-18,-10,-28+b,2,-26+b);g.bezierCurveTo(16,-26,22,-14,18+b,-2);g.closePath();g.fill();
  [[-14,0,4],[12,1,3],[-3,2,3.5],[20,-1,2]].forEach(([dx,dy,r],k)=>{g.beginPath();g.ellipse(dx,dy,r+Math.sin(t*3+k)*.5,r*.6,0,0,7);g.fill()});
  for(let k=0;k<3;k++){const dx=-8+k*8,ln=4+((t*6+k*1.7)%6);g.fillRect(dx,-4,1.6,ln);g.beginPath();g.arc(dx+.8,-4+ln,1.4,0,7);g.fill()}
  g.fillStyle='rgba(200,200,255,.35)';g.beginPath();g.ellipse(-7,-20+b,4,2,-.5,0,7);g.fill();
  g.fillStyle='#f1efe8';g.beginPath();g.ellipse(-5,-13,2.2,3,0,0,7);g.ellipse(5,-13,2.2,3,0,0,7);g.fill();g.fillStyle='#15121e';g.fillRect(-5,-12,1.5,2);g.fillRect(5,-12,1.5,2);g.restore()},
 eraser:(g,e,x,y,t,i)=>{const b=Math.abs(Math.sin(t*6+i))*2;g.save();g.translate(x,y-b);
  g.fillStyle='#e7a6b8';g.fillRect(-14,-16,16,12);g.fillStyle='#6d9fd6';g.fillRect(2,-16,12,12);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(-14,-16,28,2);
  g.fillStyle='#f4f1ea';g.fillRect(-4,-14,8,8);g.fillStyle='#8a8578';g.font='bold 5px sans-serif';g.textAlign='center';g.fillText('49',0,-8.5);
  g.fillStyle='#2a2430';for(let k=0;k<4;k++){const lx=-12+k*7,s=Math.sin(t*12+k)*1.5;g.fillRect(lx,-4,1.2,4+s)}
  g.fillStyle='#1b1620';g.fillRect(8,-13,2,2);g.fillRect(11,-13,2,2);g.fillStyle='rgba(240,220,230,.5)';for(let k=0;k<5;k++){const px=-18-((t*20+k*7)%14),py=-2-((k*3)%6);g.fillRect(px,py,1.5,1.5)}g.restore()}};
})();
/* ---------- hand-redrawn bosses ---------- */
(function(){const KD=window.KD,HD=KD.OB.HD;
 const lg=(g,x0,y0,x1,y1,st)=>{const G=g.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,c])=>G.addColorStop(o,c));return G};
 const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
 HD.redpen=(g,e,x,y,t)=>{const b=Math.sin(t*2)*3;
  g.fillStyle='rgba(150,16,24,.55)';for(let k=0;k<3;k++){const mx=x-34+k*30,my=y-2;g.fillRect(mx-6,my-1,12,2.2);g.save();g.translate(mx+8,my);g.rotate(.7);g.fillRect(-5,-1,10,2);g.rotate(-1.4);g.fillRect(-5,-1,10,2);g.restore()}
  g.save();g.translate(x,y-46+b);g.rotate(.38);
  g.fillStyle=lg(g,-9,0,9,0,[[0,'#7f1018'],[.35,'#d4252f'],[.55,'#ef4a4a'],[1,'#8f141c']]);rr(g,-8,-40,16,54,4);g.fill();
  g.fillStyle=lg(g,-9,0,9,0,[[0,'#3a0a0e'],[.5,'#6d1219'],[1,'#3a0a0e']]);rr(g,-8.5,-44,17,16,4);g.fill();
  g.fillStyle=lg(g,0,-44,0,-20,[[0,'#f0d27a'],[1,'#a77c1f']]);g.fillRect(6,-42,3,22);g.beginPath();g.arc(7.5,-20,2,0,7);g.fill();
  g.fillStyle='#e8e4da';g.fillRect(-8,12,16,6);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(-8,16,16,2);
  g.fillStyle=lg(g,-6,0,6,0,[[0,'#8a8c92'],[.5,'#f2f3f5'],[1,'#7a7c82']]);g.beginPath();g.moveTo(-6,18);g.lineTo(6,18);g.lineTo(0,36);g.closePath();g.fill();g.strokeStyle='#4a4c52';g.lineWidth=.5;g.beginPath();g.moveTo(0,22);g.lineTo(0,34);g.stroke();
  const dl=(t*14)%16;g.fillStyle='#b3121d';g.beginPath();g.arc(0,36+dl*.4,1.6+dl*.05,0,7);g.fill();
  const gl=.7+Math.sin(t*5)*.3;g.fillStyle=`rgba(255,214,90,${gl})`;g.fillRect(-5,-18,4,1.6);g.fillRect(1.5,-18,4,1.6);g.fillStyle=`rgba(255,240,180,${gl*.5})`;g.fillRect(-5,-19,4,.6);g.fillRect(1.5,-19,4,.6);
  g.fillStyle='rgba(255,255,255,.35)';g.fillRect(-5,-36,1.5,44);g.restore()};
 HD.appraiser=(g,e,x,y,t)=>{const sw=Math.sin(t*2.4)*.25;g.save();g.translate(x,y);
  g.fillStyle='#2c2522';g.fillRect(-9,-22,7,22);g.fillRect(2,-22,7,22);g.fillStyle='#151110';g.fillRect(-10,-2,9,3);g.fillRect(1,-2,9,3);
  g.fillStyle=lg(g,-16,0,16,0,[[0,'#b9b4aa'],[.4,'#f2efe8'],[1,'#a9a49a']]);g.beginPath();g.moveTo(-14,-62);g.lineTo(14,-62);g.lineTo(17,-16);g.lineTo(-17,-16);g.closePath();g.fill();
  g.fillStyle='#5b4636';g.beginPath();g.moveTo(-6,-62);g.lineTo(6,-62);g.lineTo(5,-30);g.lineTo(-5,-30);g.closePath();g.fill();g.fillStyle='#c9a227';for(let k=0;k<3;k++){g.beginPath();g.arc(0,-56+k*8,1,0,7);g.fill()}
  g.strokeStyle='#8c877d';g.lineWidth=.8;g.beginPath();g.moveTo(-6,-62);g.lineTo(-2,-48);g.moveTo(6,-62);g.lineTo(2,-48);g.stroke();
  g.fillStyle='#d2a77c';rr(g,-8,-80,16,18,5);g.fill();g.fillStyle='#1a1514';rr(g,-9,-84,18,8,3);g.fill();g.fillRect(-9,-80,3,6);
  g.fillStyle='#2a2120';g.fillRect(-5,-73,3,1.6);g.fillStyle='#7a4f38';g.fillRect(-2,-66,5,1);
  g.strokeStyle='#a16207';g.lineWidth=1;g.fillStyle='rgba(250,204,21,.35)';g.beginPath();g.arc(3.5,-72,3.6,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(7,-71);g.quadraticCurveTo(10,-60,8,-50);g.stroke();
  g.fillStyle=`rgba(255,255,220,${.5+Math.sin(t*3)*.4})`;g.fillRect(2,-74,1.5,1.5);
  g.fillStyle=lg(g,0,-60,0,-30,[[0,'#ece8e0'],[1,'#b5b0a6']]);g.fillRect(-20,-60,6,30);g.fillRect(14,-60,6,26);g.fillStyle='#d2a77c';g.fillRect(-20,-31,6,4);g.fillRect(14,-35,6,4);
  g.save();g.translate(17,-31);g.rotate(sw);g.strokeStyle='#a8a29e';g.lineWidth=.6;g.beginPath();g.moveTo(0,0);g.lineTo(0,8);g.stroke();g.fillStyle='#fbbf24';g.beginPath();g.moveTo(-5,8);g.lineTo(5,8);g.lineTo(5,18);g.lineTo(-5,18);g.lineTo(-7,13);g.closePath();g.fill();g.fillStyle='#78350f';g.font='bold 6px sans-serif';g.textAlign='center';g.fillText('฿?',0,15.5);g.restore();g.restore()};
 HD.laureate=(g,e,x,y,t)=>{g.save();const a=.18+Math.sin(t*2)*.08;g.fillStyle=lg(g,0,y-130,0,y,[[0,`rgba(255,236,160,${a*1.6})`],[1,'rgba(255,236,160,0)']]);g.beginPath();g.moveTo(x-18,y-130);g.lineTo(x+18,y-130);g.lineTo(x+46,y);g.lineTo(x-46,y);g.fill();
  g.translate(x,y);g.fillStyle=lg(g,-24,0,24,0,[[0,'#bdb6aa'],[.5,'#efe9de'],[1,'#a59e92']]);g.fillRect(-24,-14,48,14);g.fillStyle='#8f887c';g.fillRect(-26,-16,52,3);g.fillRect(-26,-2,52,2);
  const gold=lg(g,-14,0,14,0,[[0,'#8a6d12'],[.35,'#e8c84a'],[.55,'#fff1a8'],[1,'#9a7a18']]);g.fillStyle=gold;
  g.beginPath();g.moveTo(-12,-64);g.lineTo(12,-64);g.lineTo(16,-16);g.lineTo(-16,-16);g.closePath();g.fill();
  g.strokeStyle='rgba(90,74,16,.6)';g.lineWidth=.7;for(let k=0;k<4;k++){g.beginPath();g.moveTo(-8+k*5,-60);g.lineTo(-11+k*7,-17);g.stroke()}
  rr(g,-8,-82,16,18,6);g.fill();g.fillStyle='rgba(70,56,10,.8)';g.fillRect(-5,-74,3,1.4);g.fillRect(2,-74,3,1.4);g.fillRect(-2,-68,4,1);
  for(let k=0;k<9;k++){const ang=Math.PI*(1.05+k*.1);g.fillStyle=k%2?'#3c6b2f':'#4f8a3c';g.save();g.translate(Math.cos(ang)*10,-77+Math.sin(ang)*8);g.rotate(ang+1.6);g.beginPath();g.ellipse(0,0,1.8,4,0,0,7);g.fill();g.restore()}
  g.fillStyle=gold;g.fillRect(-20,-60,6,26);g.save();g.translate(17,-56);g.rotate(-.5+Math.sin(t*1.5)*.08);g.fillRect(-3,0,6,22);g.fillStyle='#f4f1e8';g.fillRect(-6,-12,12,10);g.fillStyle='#c9a227';g.beginPath();g.arc(0,-14,5,Math.PI,0);g.fill();g.restore();
  for(let k=0;k<5;k++){const sp=(t*.6+k/5)%1;g.fillStyle=`rgba(255,240,180,${1-sp})`;g.fillRect(-20+k*10+Math.sin(t+k)*3,-90+sp*-20,1.4,1.4)}g.restore()};
 HD.leveller=(g,e,x,y,t)=>{const tilt=Math.sin(t*1.5)*.05;g.save();g.translate(x,y);
  g.fillStyle=lg(g,-30,0,30,0,[[0,'#2e2e35'],[.5,'#5a5a64'],[1,'#26262c']]);g.beginPath();g.moveTo(-28,0);g.lineTo(28,0);g.lineTo(20,-10);g.lineTo(-20,-10);g.closePath();g.fill();
  g.fillStyle=lg(g,-6,0,6,0,[[0,'#3a3a42'],[.5,'#76767f'],[1,'#33333a']]);g.fillRect(-4,-104,8,96);for(let k=0;k<4;k++){g.fillStyle='#c9a227';g.fillRect(-5,-90+k*22,10,2)}
  g.fillStyle='#c9a227';g.beginPath();g.arc(0,-108,6,0,7);g.fill();g.fillStyle='#fff1a8';g.beginPath();g.arc(-1.5,-109.5,2,0,7);g.fill();
  g.rotate(tilt);g.fillStyle=lg(g,0,-108,0,-100,[[0,'#f0d27a'],[1,'#8a6d12']]);rr(g,-62,-106,124,5,2);g.fill();
  [[-56,1],[56,-1]].forEach(([px,s])=>{const dy=s*tilt*-260;g.strokeStyle='#8a6d12';g.lineWidth=.8;g.beginPath();g.moveTo(px,-102);g.lineTo(px-10,-72+dy);g.moveTo(px,-102);g.lineTo(px+10,-72+dy);g.stroke();
   g.fillStyle=lg(g,px-14,0,px+14,0,[[0,'#a17e1a'],[.5,'#f4d97a'],[1,'#8a6d12']]);g.beginPath();g.ellipse(px,-71+dy,14,4,0,0,Math.PI);g.fill();g.fillStyle='rgba(60,40,0,.4)';g.beginPath();g.ellipse(px,-72+dy,13,2.4,0,0,7);g.fill()});
  g.restore();g.fillStyle='#f4f1e8';g.font='bold 15px serif';g.textAlign='center';g.shadowColor='rgba(255,220,120,.9)';g.shadowBlur=8;g.fillText('B',x,y-120);g.shadowBlur=0};
 HD.proctor=(g,e,x,y,t)=>{const s=(t*.5)%1,sw=Math.sin(t*1.6)*2;g.save();g.translate(x,y);
  g.fillStyle=lg(g,-22,0,22,0,[[0,'#121116'],[.45,'#36343c'],[1,'#0e0d12']]);g.beginPath();g.moveTo(-12,-66);g.lineTo(12,-66);g.quadraticCurveTo(20,-30,24+sw,0);g.lineTo(-24+sw,0);g.quadraticCurveTo(-20,-30,-12,-66);g.closePath();g.fill();
  g.strokeStyle='rgba(120,116,130,.35)';g.lineWidth=.8;for(let k=0;k<4;k++){g.beginPath();g.moveTo(-8+k*5,-62);g.quadraticCurveTo(-10+k*6,-30,-16+k*10+sw,-1);g.stroke()}
  g.fillStyle='#1d1c22';g.beginPath();g.moveTo(-14,-66);g.lineTo(14,-66);g.lineTo(10,-56);g.lineTo(-10,-56);g.closePath();g.fill();
  g.fillStyle=lg(g,-8,0,8,0,[[0,'#8a6d12'],[.5,'#f0d27a'],[1,'#8a6d12']]);g.fillRect(-9,-90,18,3);g.fillRect(-9,-68,18,3);g.fillRect(-8,-88,2,20);g.fillRect(6,-88,2,20);
  g.fillStyle='rgba(220,230,255,.18)';g.beginPath();g.moveTo(-6,-87);g.lineTo(6,-87);g.lineTo(1,-78);g.lineTo(6,-69);g.lineTo(-6,-69);g.lineTo(-1,-78);g.closePath();g.fill();
  g.fillStyle='#e8d9a0';g.beginPath();g.moveTo(-5*(1-s),-86);g.lineTo(5*(1-s),-86);g.lineTo(0,-79);g.closePath();g.fill();g.beginPath();g.moveTo(-5*s,-69);g.lineTo(5*s,-69);g.lineTo(0,-69-6*s);g.closePath();g.fill();g.fillRect(-.4,-79,.8,10*(.3+.7*Math.abs(Math.sin(t*20))));
  g.fillStyle='#d8d4cc';g.fillRect(-24,-46,12,16);g.fillStyle='#8a877f';for(let k=0;k<4;k++)g.fillRect(-22,-42+k*3,8,.8);g.fillStyle='#5a4636';g.fillRect(-20,-48,4,3);
  g.save();g.translate(18,-44);g.rotate(-.4+Math.sin(t*3)*.15);g.fillStyle='#b3121d';g.fillRect(-1.2,-2,2.4,16);g.fillStyle='#e6e2d8';g.fillRect(-1.2,12,2.4,3);g.restore();g.restore()};
})();
/* ---------- Kardia cutscenes: chapter intros and endings ---------- */
(function(){
const KD=window.KD,W8=KD.W8,{px,sprite,fox}=KD.spr;const L=a=>Array.isArray(a)?(KD.L?KD.L(a[0],a[1]):a[1]):a;
const W=320,H=180,R=Math.random;
/* ---------- drawing helpers ---------- */
function sky(g,top,bot){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,top);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(0,0,W,H)}
function stars(g,t,n=40,seed=3){let s=seed;const r=()=>(s=(s*9301+49297)%233280)/233280;for(let i=0;i<n;i++){const x=r()*W,y=r()*H*.55,a=.3+.5*Math.abs(Math.sin(t*2+i));g.fillStyle=`rgba(255,255,255,${a})`;g.fillRect(x|0,y|0,1,1)}}
function hills(g,y,col,amp=10,f=.03,ph=0){g.fillStyle=col;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=4)g.lineTo(x,y+Math.sin(x*f+ph)*amp+Math.sin(x*f*2.3+ph)*amp*.4);g.lineTo(W,H);g.fill()}
function tower(g,x,y,h,col,glint){g.fillStyle=col;g.fillRect(x-4,y-h,8,h);g.fillRect(x-7,y-h*.35,14,h*.35);g.beginPath();g.moveTo(x-6,y-h);g.lineTo(x,y-h-14);g.lineTo(x+6,y-h);g.fill();if(glint){g.fillStyle=glint;g.fillRect(x-1,y-h-8,2,2)}}
function crown(g,x,y,col){g.fillStyle=col;g.fillRect(x-14,y-8,28,8);for(let i=0;i<4;i++){g.beginPath();g.moveTo(x-14+i*9,y-8);g.lineTo(x-10+i*9,y-18);g.lineTo(x-6+i*9,y-8);g.fill()}}
function rain(g,t,a=.6,col='185,18,32'){g.strokeStyle=`rgba(${col},${a})`;g.lineWidth=1;g.beginPath();for(let i=0;i<70;i++){const x=(i*47+t*60)%W,y=(i*83+t*420)%H;g.moveTo(x,y);g.lineTo(x+1,y-6)}g.stroke()}
function cards(g,t,n=14,gray=true){for(let i=0;i<n;i++){const x=(i*37+Math.sin(t*1.3+i)*20+t*12*(i%3+1))%W,y=(i*29+t*30*(1+i%4))%H,w=6,h=8;g.save();g.translate(x,y);g.rotate(Math.sin(t*2+i)*.8);g.fillStyle=gray?'#b9b4aa':['#e98aa0','#f1d36b','#7fb0ea','#97C459'][i%4];g.fillRect(-w/2,-h/2,w,h);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-w/2+1,-h/2+1,w-2,2);g.restore()}}
function person(g,x,y,s,o){g.save();g.translate(x,y);g.scale(s,s);sprite(g,0,0,Object.assign({dir:'d',f:0},o||{}));g.restore()}
function foxAt(g,x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);fox(g,0,0,t||0);g.restore()}
function lamp(g,x,y,lit,t){g.fillStyle='#2b2724';g.fillRect(x,y,2,18);if(lit){const r=10+Math.sin(t*6+x)*1.5,gr=g.createRadialGradient(x+1,y,1,x+1,y,r);gr.addColorStop(0,'rgba(255,200,110,.9)');gr.addColorStop(1,'rgba(255,200,110,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2+2,r*2)}g.fillStyle=lit?'#f6c66b':'#6d6a64';g.fillRect(x-2,y-3,6,4)}
function sea(g,y,t,col='#2f5f8a'){g.fillStyle=col;g.fillRect(0,y,W,H-y);g.fillStyle='rgba(200,220,240,.35)';for(let i=0;i<30;i++){const x=(i*31+t*15)%W,yy=y+6+(i*13)%(H-y-6);g.fillRect(x|0,yy|0,6,1)}}
function vign(g,a=.55){const gr=g.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,W*.65);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,`rgba(0,0,0,${a})`);g.fillStyle=gr;g.fillRect(0,0,W,H)}
function gray(g,amt){if(amt<=0)return;g.save();g.globalCompositeOperation='saturation';g.fillStyle=`rgba(128,128,128,${amt})`;g.fillRect(0,0,W,H);g.restore()}
const ME=()=>{const s=KD.st,n=s&&s.p;return KD.look?KD.look(n):{hair:'#2a1d14',body:'#5f6f86',dark:'#3d4a5c'}};
/* ---------- player ---------- */
KD.cut=(shots)=>new Promise(res=>{const root=document.getElementById('kd');if(!root)return res();if(KD.musicStop)KD.musicStop();
 const o=document.createElement('div');o.style.cssText='position:absolute;inset:0;z-index:60;background:#000;display:flex;flex-direction:column;justify-content:center;align-items:center';
 o.innerHTML=`<div style="width:100%;height:9%;background:#000"></div><canvas width="${W}" height="${H}" style="width:100%;max-width:720px;aspect-ratio:16/9;image-rendering:pixelated;display:block"></canvas><div id="cutT" style="min-height:64px;width:100%;max-width:720px;box-sizing:border-box;padding:12px 18px;color:#f1efe8;font-size:15px;line-height:1.55;text-align:center"></div><div style="flex:1"></div><button type="button" id="cutS" style="position:absolute;right:12px;top:12px;border:1px solid #57534e;background:rgba(0,0,0,.5);color:#d6d3d1;border-radius:999px;padding:6px 12px;font:inherit;font-size:12px">${L(['Skip ▶▶','ข้าม ▶▶'])}</button>`;
 root.appendChild(o);const cv=o.querySelector('canvas'),g=cv.getContext('2d'),T=o.querySelector('#cutT');g.imageSmoothingEnabled=false;
 let i=0,t0=performance.now(),skip=false,raf=0,typed=0,adv=false;const perf=document.body.classList.contains('perf');
 o.querySelector('#cutS').onclick=e=>{e.stopPropagation();skip=true};o.onclick=()=>{adv=true};
 function frame(now){if(skip||i>=shots.length){cancelAnimationFrame(raf);o.style.transition='opacity .5s';o.style.opacity=0;setTimeout(()=>{o.remove();res()},500);return}
  const S=shots[i],el=(now-t0)/1000,p=Math.min(1,el/S.d),fadeIn=Math.min(1,el/.6),fadeOut=Math.min(1,(S.d-el)/.6);
  g.save();g.clearRect(0,0,W,H);try{S.draw(g,el,p)}catch(e){}g.restore();
  const a=1-Math.min(fadeIn,fadeOut);if(a>0){g.fillStyle=`rgba(0,0,0,${a})`;g.fillRect(0,0,W,H)}
  const txt=L(S.t||'');const n=Math.min(txt.length,Math.floor(el*38));if(n!==typed){typed=n;T.textContent=txt.slice(0,n);T.style.fontStyle=S.voice?'italic':'normal';T.style.color=S.voice?'#e8b4b4':'#f1efe8'}
  if(adv){adv=false;if(typed<txt.length){t0=now-txt.length/38*1000}else{i++;t0=now;typed=-1}}
  else if(el>=S.d){i++;t0=now;typed=-1}
  raf=perf?setTimeout(()=>frame(performance.now()),33):requestAnimationFrame(frame)}
 raf=requestAnimationFrame(frame)});
/* ---------- shot lists ---------- */
const C={};
C.c1in=()=>[
 {d:4.5,t:['The night after the election. Everyone fell asleep with the app still open.','คืนหลังวันเลือกตั้ง ทุกคนหลับไปทั้งที่แอปยังเปิดอยู่'],draw:(g,t)=>{sky(g,'#0b0d1a','#1a1830');stars(g,t,30);g.fillStyle='#14121c';g.fillRect(0,110,W,70);for(let i=0;i<6;i++){g.fillStyle='#221f2c';g.fillRect(20+i*50,118,40,14);g.fillStyle='#2e2a3a';g.fillRect(22+i*50,114,14,6)}const gl=.6+Math.sin(t*3)*.2;g.fillStyle=`rgba(140,190,255,${gl})`;g.fillRect(170,120,6,10);const gr=g.createRadialGradient(173,125,2,173,125,40);gr.addColorStop(0,'rgba(140,190,255,.35)');gr.addColorStop(1,'rgba(140,190,255,0)');g.fillStyle=gr;g.fillRect(120,80,110,80);vign(g)}},
 {d:4.5,t:['The screen got brighter. The cards started to lift off it.','หน้าจอสว่างขึ้นเรื่อยๆ การ์ดเริ่มลอยขึ้นจากจอ'],draw:(g,t)=>{sky(g,'#0b0d1a','#101624');const cx=160,cy=120;g.fillStyle='#d7e8ff';g.fillRect(cx-22,cy-36,44,72);g.fillStyle='#1b2433';g.fillRect(cx-19,cy-32,38,64);for(let i=0;i<5;i++){g.fillStyle='#3a4a63';g.fillRect(cx-16,cy-28+i*12,32,9)}for(let i=0;i<18;i++){const k=(t*.35+i/18)%1,x=cx-30+((i*53)%60)+Math.sin(t+i)*8,y=cy-30-k*110;g.globalAlpha=1-k;g.fillStyle='#e6e1d6';g.fillRect(x|0,y|0,5,7);g.globalAlpha=1}vign(g,.6)}},
 {d:5,t:['Falling. Through a sky with no colour in it.','ร่วงลงไป ผ่านท้องฟ้าที่ไม่มีสีเลย'],draw:(g,t)=>{sky(g,'#8d8a84','#5f5c56');cards(g,t,22,true);const y=40+Math.sin(t*2)*4;person(g,152,y,1.6,Object.assign({},ME(),{dir:'d'}));vign(g,.4)}},
 {d:5,t:['A gray meadow. Everything gray, except you.','ทุ่งหญ้าสีเทา ทุกอย่างเป็นสีเทา ยกเว้นคุณ'],draw:(g,t,p)=>{sky(g,'#9a968e','#77736b');hills(g,90,'#6f6c66',6,.02,1);hills(g,115,'#5f5c56',8,.03,2);g.fillStyle='#4e4b46';g.fillRect(0,140,W,40);for(let i=0;i<60;i++){g.fillStyle='#6a675f';g.fillRect((i*29)%W,142+(i*7)%36,1,3+Math.sin(t*3+i)*1)}const s=1.4+p*.4;person(g,160-8*s,138-20*s,s,Object.assign({},ME(),{dir:'d'}));vign(g,.45)}}];
C.c1out=()=>[
 {d:4.5,t:['Dawn. Wick\'s lamp burns orange, and the village remembers its colours.','รุ่งเช้า ตะเกียงของยายวิกลุกเป็นสีส้ม หมู่บ้านค่อยๆ จำสีของตัวเองได้'],draw:(g,t,p)=>{sky(g,'#f3b07a','#f7dcb0');hills(g,120,'#7a9a5a',6,.02);for(let i=0;i<5;i++){g.fillStyle='#a2452e';g.fillRect(30+i*60,104,34,16);g.fillStyle='#c7a57a';g.fillRect(32+i*60,120,30,12)}lamp(g,150,110,1,t);gray(g,1-p)}},
 {d:4.5,t:['The road west leads out of the meadow. Your friends walk with you.','ถนนทางตะวันตกพาออกจากทุ่งหญ้า เพื่อนๆ เดินไปกับคุณ'],draw:(g,t)=>{sky(g,'#c7ccd6','#e6dccb');hills(g,110,'#8aa070',8,.025,t*.2);g.fillStyle='#b99d6e';g.fillRect(0,140,W,10);const s=1.3;const x0=200-t*12;person(g,x0,118,s,Object.assign({},ME(),{dir:'l',f:Math.floor(t*4)%2}));person(g,x0+22,118,s,{hair:'#3a2a1c',body:'#185FA5',dark:'#0C447C',dir:'l',f:Math.floor(t*4+1)%2});foxAt(g,x0-20,130,1.2,t)}},
 {d:5,t:['Far away, something tall stands over all of Kardia. A red glint, like an eye.','ไกลออกไป มีบางอย่างสูงตระหง่านเหนือ Kardia ทั้งหมด มีประกายแดงคล้ายดวงตา'],draw:(g,t)=>{sky(g,'#5f5c56','#8d8a84');hills(g,140,'#4e4b46',4,.02);tower(g,240,140,90,'#2b2a2e',`rgba(220,30,40,${.5+Math.sin(t*4)*.5})`);crown(g,240,64,'#2b2a2e');rain(g,t,.25);vign(g)}},
 {d:4,t:['Tally looks back at you, just for a second. Then it shivers.','แทลลี่หันกลับมามองคุณครู่เดียว แล้วตัวสั่น'],draw:(g,t)=>{sky(g,'#2a2725','#45403b');g.fillStyle='#3a3632';g.fillRect(0,130,W,50);foxAt(g,140,92,3,t);const s=Math.sin(t*30)*(t>2?1:0);g.fillStyle='rgba(185,18,32,.8)';g.fillRect(146+s,131,10,2);vign(g,.6)}}];
C.c2in=()=>[
 {d:4.5,t:['A ferry crosses a gray sea. Gulls circle overhead with coins in their beaks.','เรือข้ามฟากแล่นผ่านทะเลสีเทา นกนางนวลคาบเหรียญบินวนอยู่ข้างบน'],draw:(g,t)=>{sky(g,'#8d939c','#b9bec4');sea(g,110,t,'#4a5a6a');const x=60+t*14;g.fillStyle='#3a3430';g.fillRect(x,100,60,12);g.fillStyle='#6b5a4a';g.fillRect(x+10,88,30,12);g.fillStyle='#2b2a2e';g.fillRect(x+30,76,3,12);for(let i=0;i<5;i++){const gx=(i*70+t*30)%W,gy=40+Math.sin(t*3+i)*8;g.fillStyle='#e7e5e4';g.fillRect(gx-4,gy,9,2);g.fillRect(gx-6,gy-2,3,2);g.fillRect(gx+4,gy-2,3,2);g.fillStyle='#f1c40f';g.fillRect(gx+5,gy+1,2,2)}}},
 {d:4.5,t:['Port of Coins. Nobody wears a grade here. Everyone wears a price.','Port of Coins ที่นี่ไม่มีใครติดเกรด ทุกคนติดราคา'],draw:(g,t)=>{sky(g,'#a7a29a','#c9c2b6');for(let i=0;i<9;i++){g.fillStyle=i%2?'#6b625a':'#7a7068';g.fillRect(i*36,80-(i*13)%30,30,100)}g.fillStyle='#5b4a3a';g.fillRect(0,140,W,40);for(let i=0;i<7;i++){const x=20+i*44,y=150;person(g,x,y-20,1,{hair:'#555',body:'#8a877f',dark:'#5f5c56',dir:'d'});g.fillStyle='#f1c40f';g.fillRect(x+3,y-13,6,4);g.fillStyle='#222';g.font='4px monospace';g.fillText(String((i*17+12)%60),x+3,y-10)}}},
 {d:4,t:['And yours? The scale says zero.','แล้วของคุณล่ะ? ตาชั่งบอกว่าศูนย์'],draw:(g,t)=>{sky(g,'#2a2725','#3a3632');g.fillStyle='#f4f1e8';g.fillRect(120,60,80,56);g.fillStyle='#c0392b';g.fillRect(120,60,80,8);g.fillStyle='#2b2a2e';g.font='bold 28px monospace';g.textAlign='center';g.fillText('0',160,104);g.textAlign='left';vign(g,.7)}}];
C.c2out=()=>[
 {d:4.5,t:['The ferry leaves at night. The mist closes behind it.','เรือข้ามฟากออกตอนกลางคืน หมอกปิดตามหลัง'],draw:(g,t)=>{sky(g,'#101624','#2a3040');stars(g,t,25,7);sea(g,115,t,'#1b2a3a');const x=200-t*10;g.fillStyle='#1c1917';g.fillRect(x,105,54,11);g.fillStyle='#f6c66b';g.fillRect(x+12,100,3,3);g.fillStyle=`rgba(200,200,210,${.15+t*.05})`;for(let i=0;i<8;i++)g.fillRect(0,95+i*6+Math.sin(t+i)*3,W,4)}},
 {d:4.5,t:['Tally counts the waves out loud. It doesn\'t stop.','แทลลี่นับคลื่นออกเสียงดัง และไม่หยุด'],draw:(g,t)=>{sky(g,'#1a1d2a','#2a3040');sea(g,120,t,'#22344a');g.fillStyle='#3a3430';g.fillRect(0,112,W,8);foxAt(g,140,82,2.4,t);g.fillStyle='rgba(185,18,32,.7)';g.fillRect(158,117,10,2);g.fillStyle='#d6d3d1';g.font='6px monospace';g.fillText(String(Math.floor(t*3)+11)+'…',190,80);vign(g,.6)}},
 {d:4.5,t:['Inland, white towers. Somewhere at the top, a list of names.','ในแผ่นดิน มีหอคอยสีขาว ที่ไหนสักแห่งบนยอด มีรายชื่ออยู่'],draw:(g,t)=>{sky(g,'#2a3040','#6a7080');hills(g,140,'#1c1f28',5,.02);tower(g,160,140,110,'#e7e3d8',null);tower(g,120,140,60,'#c9c4b8',null);tower(g,200,140,70,'#c9c4b8',null);vign(g)}}];
C.c3in=()=>[
 {d:4.5,t:['The road ends at a white tower so tall it disappears into the clouds.','ถนนไปสิ้นสุดที่หอคอยสีขาว สูงจนหายเข้าไปในเมฆ'],draw:(g,t,p)=>{sky(g,'#9fb0c4','#dfe4ea');g.save();g.translate(0,-p*30);tower(g,160,210,200,'#f4f1e8','#d4ac0d');g.restore();g.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<6;i++){g.beginPath();g.ellipse((i*67+t*8)%(W+60)-30,14+i*9,34+(i%3)*10,6+(i%2)*3,0,0,7);g.fill()}hills(g,150,'#7a7466',4,.03)}},
 {d:4.5,t:['Around it, the Lower Ring. Thousands of houses. Thousands of numbers.','รอบๆ คือ Lower Ring บ้านนับพัน ตัวเลขนับพัน'],draw:(g,t)=>{sky(g,'#3a3a5a','#5a5a7a');for(let i=0;i<40;i++){const x=(i*29)%W,y=110+(i*17)%60;g.fillStyle='#2a2a3a';g.fillRect(x,y,14,12);g.fillStyle='#f6c66b';g.fillRect(x+4,y+4,2,2)}g.fillStyle='rgba(240,240,255,.8)';g.font='5px monospace';for(let i=0;i<14;i++){const y=(100-(t*14+i*11)%100);g.fillText('#'+(1000+(i*373)%9000),(i*41)%W,y)}}},
 {d:4,t:['Only ten of them get to live in the tower.','มีแค่สิบคนเท่านั้นที่ได้อยู่ในหอคอย'],draw:(g,t)=>{sky(g,'#1c1a22','#2a2730');g.fillStyle='#c9a227';g.fillRect(110,30,100,120);g.fillStyle='#e8c84a';for(let i=0;i<10;i++)g.fillRect(120,40+i*10,80-((i*13)%30),5);g.fillStyle='#f4f1e8';g.fillRect(140,22,40,6);vign(g,.6)}}];
C.c3out=()=>[
 {d:4.5,t:['The Lower Ring is out in the street. Nobody is wearing a number.','ชาว Lower Ring ออกมาเต็มถนน ไม่มีใครติดตัวเลข'],draw:(g,t)=>{sky(g,'#1a1830','#3a2f4a');for(let i=0;i<8;i++)lamp(g,20+i*40,90+(i%2)*6,1,t);g.fillStyle='#2a2620';g.fillRect(0,130,W,50);for(let i=0;i<9;i++)person(g,12+i*34,110,1.1,{hair:['#2a1d14','#555','#3a2a1c'][i%3],body:['#8a3a4a','#185FA5','#556b2f','#7c3aed'][i%4],dark:'#333',dir:'d',f:Math.floor(t*3+i)%2})}},
 {d:4.5,t:['Tally sits by the last lamp, tail tucked away. It isn\'t counting anything.','แทลลี่นั่งข้างตะเกียงดวงสุดท้าย ซุกหางไว้ มันไม่ได้นับอะไรเลย'],draw:(g,t)=>{sky(g,'#14121c','#1e1b28');lamp(g,190,70,1,t);g.fillStyle='#2a2620';g.fillRect(0,120,W,60);foxAt(g,140,82,2.6,0);vign(g,.7)}},
 {d:5,voice:1,t:['"You were always the best of them."','"นายเป็นคนที่เก่งที่สุดในหมู่พวกเขาเสมอ"'],draw:(g,t)=>{sky(g,'#0c0a10','#1a0c10');tower(g,160,180,150,'#2b2a2e',`rgba(220,30,40,${.6+Math.sin(t*5)*.4})`);rain(g,t,.7);vign(g,.75)}},
 {d:3.5,t:['The voice sounded closer than ever.','เสียงนั้นใกล้กว่าที่เคย'],draw:(g,t)=>{g.fillStyle='#000';g.fillRect(0,0,W,H);rain(g,t,.35)}}];
KD.CUTS=C;KD.cutH={sky,stars,hills,tower,crown,rain,cards,person,foxAt,lamp,sea,vign,gray,ME,W,H};
const LIST=KD.CUTLIST=[['c1in','1','The night after the election','คืนหลังวันเลือกตั้ง',s=>true],['c1out','1','The road west','ถนนสายตะวันตก',s=>s.flags.done],['c2in','2','A price of zero','ราคาศูนย์',s=>(s.ch||1)>=2||s.flags.c2_done],['c2out','2','Into the mist','สู่สายหมอก',s=>s.flags.c2_done],['c3in','3','The white tower','หอคอยสีขาว',s=>(s.ch||1)>=3||s.flags.c3_done],['c3out','3','Your voice','เสียงของคุณ',s=>s.flags.c3_done]];
function cutHTML(s){const LIST2=LIST.concat(KD.CUTLIST_MORE||[]);const beta=(()=>{try{return localStorage.getItem('beta')==='1'}catch(e){return false}})();return `<h3 style="margin:0 0 4px">🎬 ${L(['Cutscenes','คัตซีน'])}</h3><p style="font-size:12px;color:#a8a29e;margin:0 0 8px">${L(['Scenes you have reached in your save.','ฉากที่คุณเล่นมาถึงแล้วในเซฟนี้'])}</p>`+LIST2.map(([k,ch,en,th,ok],i)=>{const u=beta||(s&&ok(s));return `<button class="kd-btn" data-cut="${u?k:''}" ${u?'':'disabled style="opacity:.45"'}>${i%2?'🌙':'🌅'} ${L(['Ch.','บทที่ '])}${ch} · ${u?L([en,th]):'??? 🔒'}<small style="display:block;color:#a8a29e;font-size:11px">${i%2?L(['Ending','ตอนจบ']):L(['Opening','ตอนเปิด'])}</small></button>`}).join('')}
async function playFrom(k){await KD.playCut(k)}
KD.CUTLIST_MORE=[];
KD.cutGallery=(pn,back)=>{const s=KD.st;pn.innerHTML=cutHTML(s)+`<button class="kd-btn" data-cb="1">← ${L(['Back','กลับ'])}</button>`;pn.querySelector('[data-cb]').onclick=back;pn.querySelectorAll('[data-cut]').forEach(b=>b.onclick=async()=>{const k=b.dataset.cut;if(!k)return;pn.style.visibility='hidden';await playFrom(k);pn.style.visibility='';if(KD.musicResume)KD.musicResume()})};
const _title=KD.title;KD.title=()=>{_title();const sc=document.getElementById('kdScene');if(!sc)return;const box=sc.querySelector('div')||sc;const b=document.createElement('button');b.className='kd-btn';b.style.textAlign='center';b.textContent='🎬 '+L(['Cutscenes','คัตซีน']);b.onclick=()=>{const has=KD.load();sc.innerHTML=`<div style="margin:auto;width:100%;max-width:340px">${cutHTML(has)}<button class="kd-btn" data-cb="1" style="text-align:center">← ${L(['Back','กลับ'])}</button></div>`;sc.querySelector('[data-cb]').onclick=()=>KD.title();sc.querySelectorAll('[data-cut]').forEach(x=>x.onclick=async()=>{const k=x.dataset.cut;if(!k)return;const prev=KD.st;KD.st=has||prev;await playFrom(k);KD.st=prev;b.onclick()})};const q=box.querySelector('#kdQ');if(q)box.insertBefore(b,q);else box.appendChild(b)};KD.playCut=k=>C[k]?KD.cut(C[k]()):Promise.resolve();
KD.cutSeen=k=>{const s=KD.st;if(!s)return false;s.cuts=s.cuts||{};const was=!!s.cuts[k];s.cuts[k]=1;return was};
})();
/* ---------- Kardia cutscenes: chapters 4–6 and endings ---------- */
(function(){
const KD=window.KD,C=KD.CUTS,H_=KD.cutH;if(!C||!H_)return;const {sky,stars,hills,tower,crown,rain,cards,person,foxAt,lamp,sea,vign,gray,ME,W,H}=H_;
const px=KD.spr.px;
function fieldsBg(g,t,burn){sky(g,burn?'#5a2a1a':'#c9c2a6',burn?'#a8502a':'#e6dcb8');g.fillStyle=burn?'#4a2a1a':'#8a7a4a';g.fillRect(0,100,W,80);for(let i=0;i<8;i++){g.fillStyle=burn?'#2a1a10':'#6b5f3a';g.fillRect(0,104+i*10,W,1)}for(let x=0;x<W;x+=40){g.fillStyle='#a08460';g.fillRect(x,100,2,80)}}
function upRain(g,t){g.strokeStyle='rgba(185,18,32,.6)';g.beginPath();for(let i=0;i<60;i++){const x=(i*47)%W,y=H-((i*83+t*300)%H);g.moveTo(x,y);g.lineTo(x+1,y+6)}g.stroke()}
function shelves(g,t){sky(g,'#1a1410','#2a2018');for(let i=0;i<9;i++){g.fillStyle='#3a2a1c';g.fillRect(i*36+4,20,26,150);for(let k=0;k<12;k++){g.fillStyle=['#d6d0c0','#a8322a','#c9c2b2'][(i+k)%3];g.fillRect(i*36+6,24+k*12,22,8)}}for(let i=0;i<14;i++){const x=(i*29)%W,y=(i*37+t*60)%H;g.fillStyle='rgba(185,18,32,.8)';g.fillRect(x,y,1,4)}}
function dorm(g,t,up){sky(g,'#0e1220','#1a2036');g.fillStyle='#22283a';g.fillRect(0,110,W,70);for(let i=0;i<3;i++){g.fillStyle='#2e3650';g.fillRect(20+i*100,120,60,22);g.fillStyle='#d6d0c0';g.fillRect(22+i*100,118,18,6)}g.fillStyle='#4a3a2a';g.fillRect(140,96,60,12);const gl=.6+Math.sin(t*3)*.25;g.fillStyle=`rgba(140,190,255,${gl})`;g.fillRect(165,90,8,6);g.fillStyle='#10141f';g.fillRect(230,30,70,56);if(up){g.save();g.beginPath();g.rect(230,30,70,56);g.clip();upRain(g,t);g.restore()}g.strokeStyle='#3a4258';g.strokeRect(230,30,70,56);g.fillStyle='#d6d0c0';g.font='7px monospace';g.fillText('05:59',30,40)}
C.c4in=()=>[
 {d:4.5,t:['Flat fields, cut into perfect squares, all the way to the horizon.','ทุ่งราบ ถูกตัดเป็นช่องเท่ากันจนสุดขอบฟ้า'],draw:(g,t)=>{fieldsBg(g,t);vign(g,.35)}},
 {d:4.5,t:['Every farmer wears the same grade. Every one of them smiles the same smile.','ชาวนาทุกคนติดเกรดเดียวกัน ทุกคนยิ้มแบบเดียวกัน'],draw:(g,t)=>{fieldsBg(g,t);for(let i=0;i<8;i++){const x=18+i*38;person(g,x,110,1.2,{hair:'#6d6a64',body:'#8a877f',dark:'#5f5c56',dir:'d'});g.fillStyle='#f4f1e8';g.fillRect(x+4,118,8,6);g.fillStyle='#222';g.font='bold 6px monospace';g.fillText('B',x+6,123)}}},
 {d:4,t:['Nobody is better. Nobody is worse.','ไม่มีใครดีกว่า ไม่มีใครแย่กว่า'],draw:(g,t)=>{sky(g,'#2a2725','#3a3632');g.fillStyle='#c9a227';g.fillRect(100,70,120,4);g.fillRect(156,70,8,70);g.beginPath();g.ellipse(110,96,16,4,0,0,7);g.ellipse(210,96,16,4,0,0,7);g.fill();vign(g,.6)}}];
C.c4out=()=>[
 {d:4.5,t:['The fields at dusk. Some fences down, some still standing.','ทุ่งยามเย็น รั้วบางส่วนพัง บางส่วนยังตั้งอยู่'],draw:(g,t)=>{fieldsBg(g,t);g.fillStyle='rgba(255,150,80,.25)';g.fillRect(0,0,W,H)}},
 {d:4.5,t:['Tally walks beside you. Not in front. Beside.','แทลลี่เดินข้างคุณ ไม่ใช่ข้างหน้า ข้างๆ'],draw:(g,t)=>{sky(g,'#6a4a3a','#c08a5a');g.fillStyle='#5a4a2a';g.fillRect(0,130,W,50);const x=200-t*10;person(g,x,112,1.3,Object.assign({},ME(),{dir:'l',f:Math.floor(t*4)%2}));foxAt(g,x-4,128,1.1,t)}},
 {d:4,t:['The voice says nothing at all.','เสียงนั้นไม่พูดอะไรเลย'],draw:(g,t)=>{g.fillStyle='#000';g.fillRect(0,0,W,H)}}];
C.c5in=()=>[
 {d:4.5,t:['Under the mountain: a city of shelves.','ใต้ภูเขา: เมืองแห่งชั้นหนังสือ'],draw:(g,t)=>{shelves(g,t);vign(g,.55)}},
 {d:4.5,t:['Every grade ever given is filed here.','ทุกเกรดที่เคยให้ถูกเก็บไว้ที่นี่'],draw:(g,t)=>{sky(g,'#1a1410','#2a2018');for(let i=0;i<30;i++){const x=(i*41)%W,y=(i*23+t*10)%H;g.fillStyle='#e7e3d8';g.fillRect(x,y,10,13);g.fillStyle='#a8322a';g.font='bold 7px monospace';g.fillText('CDBAC'[i%5],x+2,y+10)}vign(g,.6)}},
 {d:4,t:['Tally walks behind you. It isn\'t counting.','แทลลี่เดินตามหลังคุณ มันไม่ได้นับอะไร'],draw:(g,t)=>{shelves(g,t);person(g,150,120,1.3,Object.assign({},ME(),{dir:'u'}));foxAt(g,154,148,1,t);vign(g,.7)}}];
C.c5out=()=>[
 {d:4.5,t:['A door marked OFFICE OF THE GRADER.','ประตูเขียนว่า OFFICE OF THE GRADER'],draw:(g,t)=>{sky(g,'#140f0c','#221a14');g.fillStyle='#3a2a1c';g.fillRect(130,40,60,120);g.fillStyle='#c9a227';g.fillRect(156,96,8,10);g.fillStyle='#d6d0c0';g.font='6px monospace';g.fillText('OFFICE OF THE GRADER',112,34);vign(g,.6)}},
 {d:4.5,voice:1,t:['"Welcome home."','"ยินดีต้อนรับกลับบ้าน"'],draw:(g,t)=>{sky(g,'#000','#0a0608');g.fillStyle=`rgba(212,172,13,${.3+Math.sin(t*3)*.2})`;g.fillRect(150,80,20,20);rain(g,t,.35)}}];
C.c6in=()=>[
 {d:4.5,t:['The door opens.','ประตูเปิดออก'],draw:(g,t,p)=>{g.fillStyle='#000';g.fillRect(0,0,W,H);const w=p*W*.6;g.fillStyle='#8fa8d8';g.fillRect(W/2-w/2,30,w,120)}},
 {d:5,t:['Outside the window, the red rain falls upward.','นอกหน้าต่าง ฝนแดงตกย้อนขึ้นไปบนฟ้า'],draw:(g,t)=>{dorm(g,t,true);vign(g,.5)}}];
C.end_break=()=>[{d:4.5,t:['The phone cracks. Colour floods Kardia.','โทรศัพท์แตก สีไหลท่วม Kardia'],draw:(g,t,p)=>{sky(g,'#7fb0ea','#f1d36b');hills(g,120,'#97C459',8,.02);cards(g,t,18,false);gray(g,1-p)}},{d:4.5,t:['You wake up in the dorm. 06:00. Everyone else is waking up too.','คุณตื่นขึ้นในหอ 06:00 ทุกคนก็กำลังตื่น'],draw:(g,t)=>{dorm(g,t,false);g.fillStyle='rgba(255,220,160,.25)';g.fillRect(0,0,W,H);foxAt(g,180,84,1.2,0)}}];
C.end_keep=()=>[{d:4.5,t:['You sit in the chair and pick up the pen.','คุณนั่งลงบนเก้าอี้ แล้วหยิบปากกาขึ้นมา'],draw:(g,t)=>{dorm(g,t,false);person(g,150,80,1.6,Object.assign({},ME(),{dir:'u'}));vign(g,.6)}},{d:4.5,t:['Kardia stays calm. Nothing gets worse. Nothing changes.','Kardia ยังสงบ ไม่มีอะไรแย่ลง ไม่มีอะไรเปลี่ยน'],draw:(g,t)=>{sky(g,'#9a968e','#77736b');for(let i=0;i<10;i++)person(g,10+i*31,110,1,{hair:'#6d6a64',body:'#8a877f',dark:'#5f5c56',dir:'d'});vign(g,.4)}}];
C.end_witness=()=>[{d:4.5,t:['The crown breaks. You stay behind.','มงกุฎแตก คุณเลือกอยู่ต่อ'],draw:(g,t)=>{sky(g,'#3a3a5a','#6a6a8a');hills(g,130,'#2a2a3a',6,.02);person(g,150,108,1.4,Object.assign({},ME(),{dir:'d'}));foxAt(g,176,124,1.1,t);rain(g,t,.4)}},{d:4.5,t:['No umbrella. Someone is looking.','ไม่มีร่ม แต่มีคนมองอยู่'],draw:(g,t)=>{sky(g,'#2a2a3a','#4a4a5a');lamp(g,160,90,1,t);rain(g,t,.55);vign(g,.6)}}];
C.end_empty=()=>[{d:5,t:['You leave the crown on the desk and walk out.','คุณวางมงกุฎไว้บนโต๊ะ แล้วเดินออกไป'],draw:(g,t,p)=>{dorm(g,t,false);g.fillStyle='rgba(0,0,0,'+p*.7+')';g.fillRect(0,0,W,H)}}];
C.end_pen=()=>[{d:5,t:['Tally holds the pen. "I see you."','แทลลี่ถือปากกา "เราเห็นนะ"'],draw:(g,t)=>{dorm(g,t,false);foxAt(g,150,74,2,t);g.fillStyle='#a8322a';g.fillRect(178,92,2,10);vign(g,.6)}}];
const has=(s,k)=>s&&s.flags&&s.flags[k];const endGot=k=>{try{return Object.keys(JSON.parse(localStorage.getItem('kdEndings')||'{}')).some(x=>x.startsWith(k))}catch(e){return false}};
(KD.CUTLIST_MORE||[]).push(['c4in','4','Even rows','แถวเท่ากัน',s=>(s.ch||1)>=4],['c4out','4','Beside','ข้างๆ',s=>has(s,'c4_done')],['c5in','5','A city of shelves','เมืองแห่งชั้นหนังสือ',s=>(s.ch||1)>=5],['c5out','5','Welcome home','ยินดีต้อนรับกลับบ้าน',s=>has(s,'c5_done')],['c6in','6','The door','ประตู',s=>(s.ch||1)>=6],
 ['end_break','★','Break the crown','ทุบมงกุฎ',s=>endGot('break')],['end_keep','★','Keep the crown','เก็บมงกุฎ',s=>endGot('keep')],['end_witness','★','Become a Witness','เป็น Witness',s=>endGot('witness')],['end_empty','★','The Empty Chair','เก้าอี้ว่าง',s=>endGot('empty')],['end_pen','★','Tally\'s Pen','ปากกาของแทลลี่',s=>endGot('pen')]);
})();
/* ---------- Kardia: cinematic cutscene player (camera, letterbox, impact, title cards) + one-minute endings ---------- */
(function(){
const KD=window.KD,C=KD.CUTS,HH=KD.cutH;if(!C||!HH)return;
const {sky,stars,hills,tower,crown,rain,cards,person,foxAt,lamp,sea,vign,gray,ME,W,H}=HH;
const L=a=>Array.isArray(a)?(KD.L?KD.L(a[0],a[1]):a[1]):a,R=KD.lowMem?2:3;
const ease=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
const IMPACT=/\b(crack|cracks|break|breaks|shatter|fell|falls|collapse|scream|stamp|strike|snaps)\b|แตก|ล้ม|พัง|ฟาด|ประทับ|หัก/i;
const TITLES={c1in:[1,['The Gray Meadow','ทุ่งหญ้าสีเทา']],c2in:[2,['Port of Coins','ท่าเรือเหรียญ']],c3in:[3,['Tower of Laurels','หอคอยแห่งช่อชัย']],c4in:[4,['The Even Fields','ทุ่งเสมอภาค']],c5in:[5,['The Archive','หอจดหมายเหตุ']],c6in:[6,['The Crown','มงกุฎ']]};
let noise=null;function grain(){if(noise)return noise;noise=document.createElement('canvas');noise.width=noise.height=128;const n=noise.getContext('2d'),d=n.createImageData(128,128);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}n.putImageData(d,0,0);return noise}
function titleShot(num,name){return {d:4.2,title:1,cam:false,t:'',draw:(g,t,p)=>{g.fillStyle='#050407';g.fillRect(0,0,W,H);const a=Math.min(1,t/1.2),sp=1+ease(Math.min(1,t/3))*4;
 g.textAlign='center';g.fillStyle=`rgba(214,184,120,${a*.8})`;g.font='600 7px serif';g.save();g.translate(W/2,H/2-18);const lbl=L(['CHAPTER '+num,'บทที่ '+num]);const gs=typeof Intl!=='undefined'&&Intl.Segmenter?[...new Intl.Segmenter('th',{granularity:'grapheme'}).segment(lbl)].map(x=>x.segment):[...lbl];let x=-(gs.length*(4+sp))/2;for(const ch of gs){g.fillText(ch,x+2,0);x+=4+sp}g.restore();
 const w=ease(Math.min(1,Math.max(0,(t-.4)/1.4)))*120;g.fillStyle=`rgba(214,184,120,${a*.7})`;g.fillRect(W/2-w/2,H/2-10,w,.6);
 const b=Math.min(1,Math.max(0,(t-.7)/1));g.fillStyle=`rgba(241,239,232,${b})`;g.font='bold 18px serif';g.fillText(L(name),W/2,H/2+12);
 g.fillStyle=`rgba(168,162,158,${b*.7})`;g.font='6px sans-serif';g.fillText(L(['The Other Side of the Card','อีกด้านของการ์ด']),W/2,H/2+26)}}}
function endTitle(name){return {d:5,title:1,cam:false,t:'',draw:(g,t)=>{g.fillStyle='#050407';g.fillRect(0,0,W,H);const a=Math.min(1,t/1.5);g.textAlign='center';g.fillStyle=`rgba(214,184,120,${a*.8})`;g.font='600 7px serif';g.fillText(L(['E N D I N G','ต อ น จ บ']),W/2,H/2-14);g.fillStyle=`rgba(241,239,232,${a})`;g.font='bold 17px serif';g.fillText(L(name),W/2,H/2+10)}}}
/* ---------- player ---------- */
KD.cut=(shots0)=>new Promise(res0=>{const root=document.getElementById('kd');const res=()=>{KD.cutting=false;res0()};if(!root)return res();KD.cutting=true;if(KD.musicStop)KD.musicStop();
 const perf=document.body.classList.contains('perf');
 const shots=shots0.map((S,i)=>{const txt=L(S.t||'');return Object.assign({impact:S.impact!=null?S.impact:IMPACT.test(txt),dir:i%2?1:-1},S)});
 const o=document.createElement('div');o.style.cssText='position:absolute;inset:0;z-index:60;background:#000;display:flex;flex-direction:column;justify-content:center;align-items:center;overflow:hidden';
 o.innerHTML=`<canvas width="${W*R}" height="${H*R}" style="width:100%;max-width:820px;aspect-ratio:16/9;display:block"></canvas>
 <div style="width:100%;max-width:820px;min-height:86px;box-sizing:border-box;padding:14px 22px 8px;text-align:center"><div id="cutW" style="font-size:11px;letter-spacing:.18em;color:#d6b878;min-height:14px;opacity:.85"></div><div id="cutT" style="color:#f1efe8;font-size:16px;line-height:1.6;text-shadow:0 1px 0 #000,0 0 12px rgba(0,0,0,.8);transition:opacity .25s"></div></div>
 <button id="cutS" type="button" style="position:absolute;top:calc(env(safe-area-inset-top,0px) + 10px);right:12px;background:rgba(0,0,0,.4);color:#a8a29e;border:1px solid #44403c;border-radius:999px;padding:5px 12px;font:inherit;font-size:12px">${L(['Skip ⏭','ข้าม ⏭'])}</button>`;
 root.appendChild(o);const cv=o.querySelector('canvas'),g=cv.getContext('2d'),T=o.querySelector('#cutT'),WHO=o.querySelector('#cutW');
 let i=0,t0=performance.now(),tAll=performance.now(),skip=false,raf=0,typed=-1,adv=false,started=-1;
 o.querySelector('#cutS').onclick=e=>{e.stopPropagation();skip=true};o.onclick=()=>{adv=true};
 const EXR=[[/sorry|cry|tears|alone|gone|lost|ขอโทษ|ร้องไห้|เสียใจ|จากไป|หายไป|เหงา/i,'sad'],[/angry|shout|argu|fight|โกรธ|ตะโกน|เถียง|ทะเลาะ/i,'angry'],[/!|suddenly|cracks?|break|แตก|ทันใดนั้น/i,'surprised'],[/smile|laugh|warm|together|thank|ยิ้ม|หัวเราะ|อบอุ่น|ด้วยกัน|ขอบคุณ/i,'smile'],[/sleep|close[sd]? (his|her|your) eyes|หลับ/i,'closed']];
 function enter(S){const tx=L(S.t||'');KD.cutExpr=S.expr!==undefined?S.expr:(EXR.find(([re])=>re.test(tx))||[])[1]||null;if(S.title){KD.beep(70,1.1,.09,'triangle');KD.beep(105,1.1,.04,'sine')}else if(S.impact){KD.beep(48,.6,.12,'sine');KD.beep(96,.25,.05,'sawtooth')}else KD.beep(55,Math.min(4,S.d),.018,'sine')}
 function frame(now){if(skip||i>=shots.length){cancelAnimationFrame(raf);clearTimeout(raf);o.style.transition='opacity .6s';o.style.opacity=0;setTimeout(()=>{o.remove();res()},600);return}
  const S=shots[i],el=(now-t0)/1000,p=Math.min(1,el/S.d);if(started!==i){started=i;enter(S)}
  /* camera: slow push and drift, a harder push on voices, shake on impact */
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.imageSmoothingEnabled=false;
  let z=1,dx=0,dy=0;if(S.cam!==false&&!perf){const c=S.cam||{},e=ease(p);const z0=c.z?c.z[0]:1.0,z1=c.z?c.z[1]:(S.voice?1.12:1.07);z=z0+(z1-z0)*e;dx=c.x?c.x[0]+(c.x[1]-c.x[0])*e:S.dir*7*(e-.5);dy=c.y?c.y[0]+(c.y[1]-c.y[0])*e:-2*e}
  let sx=0,sy=0;if(S.impact&&el<.45&&!perf){const k=(1-el/.45)*3;sx=(Math.random()-.5)*k;sy=(Math.random()-.5)*k}
  g.setTransform(R*z,0,0,R*z,R*(W/2-z*(W/2+dx))+sx*R,R*(H/2-z*(H/2+dy))+sy*R);
  try{S.draw(g,el,p)}catch(e){}
  g.setTransform(1,0,0,1,0,0);
  if(!perf&&!S.title){g.save();g.globalCompositeOperation='screen';g.globalAlpha=.28;g.filter='blur(10px) brightness(.85)';g.drawImage(cv,0,0);g.restore();
   const vg=g.createRadialGradient(cv.width/2,cv.height*.55,cv.height*.35,cv.width/2,cv.height*.55,cv.width*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=vg;g.fillRect(0,0,cv.width,cv.height);
   g.save();g.globalAlpha=.06;g.globalCompositeOperation='overlay';const pt=g.createPattern(grain(),'repeat');g.translate(Math.random()*128,Math.random()*128);g.fillStyle=pt;g.fillRect(-128,-128,cv.width+256,cv.height+256);g.restore()}
  /* dip to black between shots, white flash on impact */
  const fi=Math.min(1,el/.45),fo=Math.min(1,(S.d-el)/.45),a=1-Math.min(fi,fo);if(a>0){g.fillStyle=`rgba(0,0,0,${a})`;g.fillRect(0,0,cv.width,cv.height)}
  if(S.impact&&el<.3){g.fillStyle=`rgba(255,248,236,${(1-el/.3)*.55})`;g.fillRect(0,0,cv.width,cv.height)}
  /* letterbox slides in at the start */
  const lb=Math.min(1,(now-tAll)/700)*cv.height*.085;g.fillStyle='#000';g.fillRect(0,0,cv.width,lb);g.fillRect(0,cv.height-lb,cv.width,lb);
  const txt=L(S.t||'');const n=Math.min(txt.length,Math.floor(el*40));if(n!==typed){typed=n;T.textContent=txt.slice(0,n);T.style.fontStyle=S.voice?'italic':'normal';T.style.color=S.voice?'#e8b4b4':'#f1efe8';WHO.textContent=S.who?L(S.who):''}
  if(adv){adv=false;if(typed<txt.length){t0=now-txt.length/40*1000}else{i++;t0=now;typed=-1}}
  else if(el>=S.d){i++;t0=now;typed=-1}
  raf=perf?setTimeout(()=>frame(performance.now()),33):requestAnimationFrame(frame)}
 raf=requestAnimationFrame(frame)});
KD.cineTitles=true;KD.playCut=k=>{if(!C[k])return Promise.resolve();let s=C[k]();if(TITLES[k])s=[titleShot(TITLES[k][0],TITLES[k][1])].concat(s);return KD.cut(s)};
/* ---------- shared scenery for the endings ---------- */
function office(g,t,lit,crownOn){sky(g,'#0d0b12','#16121c');g.fillStyle='#1d1822';g.fillRect(0,118,W,62);g.fillStyle='#2a2330';for(let i=0;i<5;i++)g.fillRect(14+i*64,30,40,60);g.fillStyle='rgba(120,140,200,.08)';for(let i=0;i<5;i++)g.fillRect(16+i*64,32,36,56);
 g.fillStyle='#3a2c22';g.fillRect(110,104,100,8);g.fillRect(116,112,6,24);g.fillRect(198,112,6,24);g.fillStyle='#2b2128';g.fillRect(150,78,22,30);g.fillRect(146,106,30,6);
 if(lit){const gl=.55+Math.sin(t*3)*.2,gr=g.createRadialGradient(160,98,1,160,98,40);gr.addColorStop(0,`rgba(150,190,255,${gl})`);gr.addColorStop(1,'rgba(150,190,255,0)');g.fillStyle=gr;g.fillRect(110,58,100,80);g.fillStyle='#cfe0ff';g.fillRect(154,100,12,3)}
 if(crownOn)crown(g,186,104,'#d4ac0d')}
function village(g,t,col){sky(g,col?'#8fbbe8':'#8a8a92',col?'#f3dca0':'#b4b2aa');hills(g,104,col?'#7fae54':'#8a8a84',6,.02,1);g.fillStyle=col?'#9c7b54':'#77736b';g.fillRect(0,128,W,52);
 for(let i=0;i<4;i++){const x=20+i*80;g.fillStyle=col?'#b5453a':'#6d6a64';g.beginPath();g.moveTo(x-4,96);g.lineTo(x+22,80);g.lineTo(x+48,96);g.fill();g.fillStyle=col?'#e6cfa2':'#9a968e';g.fillRect(x,96,44,32);g.fillStyle=col?'#5b7fa8':'#5f5c56';g.fillRect(x+16,108,10,20)}}
function rainStreet(g,t){sky(g,'#1c1c2a','#33334a');g.fillStyle='#24242e';g.fillRect(0,124,W,56);for(let i=0;i<6;i++)lamp(g,18+i*58,96,1,t);g.fillStyle='rgba(200,210,255,.06)';for(let i=0;i<14;i++)g.fillRect((i*29+t*8)%W,140+(i*7)%30,18,1);rain(g,t,.5,'200,210,240')}
function pName(m){const p=(typeof RGP!=='undefined'?RGP:[]).find(q=>q.name===m.name);return p&&KD.nm?KD.nm(p):m.name}
function party(){const s=KD.st||{party:[]};return (s.party||[]).filter(m=>m.name!==s.p).slice(0,4)}
function partyShot(m,bg,line,pose,col){return {d:5,who:pName(m),t:line,draw:(g,t)=>{bg(g,t);const lk=Object.assign({},KD.look?KD.look(m.name):{},{dir:'d',pose});
  g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(160,141,26,5,0,0,7);g.fill();person(g,138,96,2.8,lk);
  if(col){const gr=g.createRadialGradient(160,110,4,160,110,90);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.save();g.globalCompositeOperation='lighter';g.fillStyle=gr;g.fillRect(60,20,200,160);g.restore()}vign(g,.55)}}}
function band(){const j=(KD.st&&KD.st.judg)||0;return j<=3?0:j<=9?1:2}
const pick=(arr)=>arr[band()]||arr[0];
const me=()=>Object.assign({},ME());
/* ---------- the five endings, about a minute each ---------- */
C.end_break=()=>{const P=party(),bg=(g,t)=>{village(g,t,true);cards(g,t,10,false)};return [
 {d:4.5,t:['You bring the crown down on the desk. Once.','คุณฟาดมงกุฎลงกับโต๊ะ ครั้งเดียว'],impact:1,draw:(g,t)=>{office(g,t,true,false);crown(g,170+Math.min(1,t)*0,96+Math.min(t*20,10),'#d4ac0d');person(g,206,92,1.6,Object.assign(me(),{dir:'l',pose:'point'}))}},
 {d:4.5,t:['The phone cracks down the middle. The rankings go dark.','โทรศัพท์แตกกลางจอ อันดับทั้งหมดดับลง'],impact:1,draw:(g,t)=>{office(g,t,false,false);g.strokeStyle='#cfe0ff';g.lineWidth=.8;g.beginPath();g.moveTo(152,100);g.lineTo(160,103);g.lineTo(156,106);g.lineTo(166,108);g.stroke()}},
 {d:5,t:['Colour floods Kardia, all at once, with nothing to sort it.','สีไหลท่วม Kardia พร้อมกันหมด ไม่มีอะไรมาจัดลำดับ'],draw:(g,t,p)=>{village(g,t,true);cards(g,t,22,false);gray(g,1-p)}},
 {d:5,t:['By noon, two streets are arguing over whose colour came first.','ตกเที่ยง ถนนสองสายเถียงกันว่าสีของใครมาก่อน'],draw:(g,t)=>{village(g,t,true);for(let k=0;k<4;k++){person(g,40+k*22,112,1.2,{hair:'#2a1d14',body:'#b5453a',dark:'#6d241e',dir:'r',pose:k%2?'point':''});person(g,250-k*22,112,1.2,{hair:'#3a2a1c',body:'#2f6fae',dark:'#1d4673',dir:'l',pose:k%2?'':'point'})}}},
 {d:5,t:['Nobody is ranking anyone. Nobody is stopping anyone, either.','ไม่มีใครจัดอันดับใคร และก็ไม่มีใครห้ามใครด้วย'],draw:(g,t)=>{village(g,t,true);rain(g,t,.25,'185,18,32');vign(g,.6)}},
 ...P.map((m,k)=>partyShot(m,bg,[['"It\'s loud now. But it\'s ours."','"ตอนนี้มันวุ่นวาย แต่มันเป็นของเรา"'],['"Who decides now? …I guess we do."','"ทีนี้ใครตัดสิน …คงเป็นพวกเราเองมั้ง"'],['"I liked being picked. I\'ll learn to pick myself."','"เราชอบตอนถูกเลือกนะ ต่อไปจะหัดเลือกตัวเอง"'],['"Somebody has to talk the two streets down. Fine. Me."','"ต้องมีใครไปห้ามสองถนนนั้น โอเค เราเอง"']][k],['hug','sit','lookup','point'][k],'rgba(255,200,120,.18)')),
 {d:5,t:['You wake in the dorm at 06:00. The group chat is already arguing.','คุณตื่นในหอ 06:00 กลุ่มแชทกำลังเถียงกันอยู่แล้ว'],draw:(g,t)=>{sky(g,'#2a2f45','#5a5f80');g.fillStyle='rgba(255,220,160,.25)';g.fillRect(0,0,W,H);g.fillStyle='#22283a';g.fillRect(0,120,W,60);person(g,146,92,1.8,Object.assign(me(),{dir:'d',pose:'sit'}));foxAt(g,190,118,1.2,t)}},
 {d:5.5,t:pick([['You never graded much. It shows: they will have to learn how to settle it themselves.','คุณแทบไม่เคยตัดเกรดใคร มันเห็นผล: พวกเขาต้องหัดตกลงกันเอง'],['There is no score to hide behind anymore. Only each other.','ไม่มีคะแนนให้หลบอยู่ข้างหลังอีกแล้ว มีแค่กันและกัน'],['You graded a lot. Without the pen, your hand keeps reaching for it.','คุณตัดเกรดเยอะ พอไม่มีปากกา มือคุณยังเอื้อมหามันอยู่']]),draw:(g,t)=>{village(g,t,true);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,0,W,H);vign(g,.7)}}]};
C.end_keep=()=>{const P=party(),bg=(g,t)=>{sky(g,'#9a968e','#77736b');g.fillStyle='#6d6a64';g.fillRect(0,128,W,52)};return [
 {d:5,t:['You sit down in the chair. It fits.','คุณนั่งลงบนเก้าอี้ มันพอดีตัว'],draw:(g,t)=>{office(g,t,true,true);person(g,146,80,1.6,Object.assign(me(),{dir:'u',pose:'sit'}))}},
 {d:4.5,t:['You pick up the pen. The rankings refresh.','คุณหยิบปากกาขึ้นมา อันดับรีเฟรชใหม่'],draw:(g,t)=>{office(g,t,true,true);g.fillStyle='#a8322a';g.fillRect(170,90,2,10);g.fillStyle='rgba(207,224,255,.8)';for(let k=0;k<6;k++)g.fillRect(152,86+k*3-(t*6%3),14,1)}},
 {d:5,t:['Kardia stays calm. Every row is even. Every name has a number.','Kardia สงบ ทุกแถวเท่ากัน ทุกชื่อมีตัวเลข'],draw:(g,t)=>{bg(g,t);for(let r=0;r<2;r++)for(let k=0;k<9;k++)person(g,14+k*34,96+r*22,1,{hair:'#6d6a64',body:'#8a877f',dark:'#5f5c56',dir:'d'})}},
 {d:5,t:['No one fights. No one shouts. No one gets worse.','ไม่มีใครทะเลาะ ไม่มีใครตะโกน ไม่มีใครแย่ลง'],draw:(g,t)=>{bg(g,t);lamp(g,60,96,0,t);lamp(g,250,96,0,t);vign(g,.5)}},
 {d:5,t:['No one changes, either.','และก็ไม่มีใครเปลี่ยนไปด้วย'],draw:(g,t,p)=>{bg(g,t);gray(g,1);g.fillStyle=`rgba(0,0,0,${p*.4})`;g.fillRect(0,0,W,H)}},
 ...P.map((m,k)=>partyShot(m,bg,[['"It\'s quiet. I didn\'t know quiet could be this heavy."','"มันเงียบดีนะ ไม่เคยรู้ว่าความเงียบหนักได้ขนาดนี้"'],['"You\'re fair. I just wish you\'d look up sometimes."','"นายยุติธรรม แค่อยากให้เงยหน้ามาบ้าง"'],['"My number\'s fine. I\'m fine. Right?"','"เลขเราโอเค เราก็โอเค ใช่มั้ย"'],['"Same seat as yesterday. Same as tomorrow."','"ที่นั่งเดิมกับเมื่อวาน เหมือนพรุ่งนี้"']][k],['armsx','sit','','kneel'][k],null)),
 {d:5,t:['In the dorm, at 06:00, your phone lights up before you do.','ในหอ 06:00 โทรศัพท์สว่างขึ้นก่อนที่คุณจะตื่น'],draw:(g,t)=>{sky(g,'#0e1220','#1a2036');g.fillStyle='#22283a';g.fillRect(0,120,W,60);const gl=.5+Math.sin(t*3)*.2;g.fillStyle=`rgba(150,190,255,${gl})`;g.fillRect(150,112,14,4);person(g,140,96,1.6,Object.assign(me(),{dir:'u',pose:'sit'}))}},
 {d:5.5,t:pick([['You rarely graded before. Now it is all you do, gently, every day.','ก่อนนี้คุณแทบไม่ตัดเกรด ตอนนี้ทำอยู่ทุกวัน อย่างอ่อนโยน'],['The world is safe. It is also exactly the size of the chair.','โลกปลอดภัย และก็เล็กเท่าเก้าอี้ตัวนั้นพอดี'],['You were made for this chair. That is the saddest part.','คุณถูกสร้างมาเพื่อเก้าอี้ตัวนี้ นั่นแหละที่เศร้าที่สุด']]),draw:(g,t)=>{office(g,t,true,true);vign(g,.75)}}]};
C.end_witness=()=>{const P=party();return [
 {d:4.5,t:['The crown breaks in your hands.','มงกุฎแตกในมือคุณ'],impact:1,draw:(g,t)=>{office(g,t,false,false);crown(g,160,100,'#d4ac0d');g.fillStyle='#000';g.fillRect(158,88,2,14)}},
 {d:5,t:['Everyone else walks out into the colour. You stay behind.','ทุกคนเดินออกไปหาสีสัน คุณเลือกอยู่ข้างหลัง'],draw:(g,t,p)=>{village(g,t,true);for(let k=0;k<5;k++)person(g,40+k*30+p*60,110,1,{hair:'#2a1d14',body:['#b5453a','#2f6fae','#556b2f','#7c3aed','#b45309'][k],dark:'#333',dir:'r',f:Math.floor(t*4)%2});person(g,22,110,1.2,Object.assign(me(),{dir:'r'}))}},
 {d:5,t:['It starts to rain. The red kind. You don\'t open an umbrella.','ฝนเริ่มตก ฝนสีแดง คุณไม่กางร่ม'],draw:(g,t)=>{rainStreet(g,t);rain(g,t,.5);person(g,148,98,1.6,Object.assign(me(),{dir:'d',pose:'lookup'}))}},
 {d:5,t:['When a fight breaks out on the corner, you don\'t stop it. You watch, and you remember.','เมื่อมีคนทะเลาะที่หัวมุม คุณไม่ห้าม คุณมอง แล้วจำไว้'],draw:(g,t)=>{rainStreet(g,t);person(g,70,104,1.2,{hair:'#2a1d14',body:'#b5453a',dark:'#6d241e',dir:'r',pose:'point'});person(g,100,104,1.2,{hair:'#3a2a1c',body:'#2f6fae',dark:'#1d4673',dir:'l'});person(g,240,104,1.2,Object.assign(me(),{dir:'l'}))}},
 {d:5,t:['Someone is always looking. This time it is you.','มีใครบางคนมองอยู่เสมอ ครั้งนี้คือคุณ'],draw:(g,t)=>{rainStreet(g,t);vign(g,.7)}},
 ...P.map((m,k)=>partyShot(m,rainStreet,[['"You saw it. Good. Someone should."','"นายเห็นแล้วใช่มั้ย ดี ต้องมีใครสักคนเห็น"'],['"You\'re soaked. Come inside when you\'re done remembering."','"เปียกหมดแล้ว จำเสร็จเมื่อไหร่ค่อยเข้ามานะ"'],['"I made a mess today. Did you see? …Thanks for not grading it."','"วันนี้เราทำพัง เห็นมั้ย …ขอบคุณที่ไม่ตัดเกรด"'],['"Watching is a job too. Nobody pays it, though."','"การเฝ้ามองก็เป็นงานนะ แค่ไม่มีใครจ่ายเงิน"']][k],['armsx','shoulder','kneel','sit'][k],'rgba(200,210,255,.12)')),
 {d:5,t:['06:00. The rain is still on your window when you wake up.','06:00 ฝนยังเกาะหน้าต่างตอนคุณตื่น'],draw:(g,t)=>{sky(g,'#1a1e2e','#2c3048');rain(g,t,.3,'200,210,240');g.fillStyle='#22283a';g.fillRect(0,120,W,60);person(g,146,96,1.6,Object.assign(me(),{dir:'u'}))}},
 {d:5.5,t:pick([['You hardly ever graded. Watching suits you.','คุณแทบไม่เคยตัดเกรด การเฝ้ามองจึงเหมาะกับคุณ'],['Not ruling, not leaving. Just seeing.','ไม่ปกครอง ไม่จากไป แค่เห็น'],['You graded a lot. Now you only watch, and it is harder.','คุณตัดเกรดเยอะ ตอนนี้แค่มองดู และมันยากกว่า']]),draw:(g,t)=>{rainStreet(g,t);lamp(g,160,90,1,t);vign(g,.75)}}]};
C.end_empty=()=>{const P=party(),bg=(g,t)=>{village(g,t,true);g.fillStyle='rgba(30,20,40,.25)';g.fillRect(0,0,W,H)};return [
 {d:5,t:['You set the crown on the desk, beside the phone.','คุณวางมงกุฎไว้บนโต๊ะ ข้างโทรศัพท์'],draw:(g,t)=>{office(g,t,true,true);person(g,206,92,1.6,Object.assign(me(),{dir:'l'}))}},
 {d:5,t:['You walk out. You don\'t look back at the chair.','คุณเดินออกไป ไม่หันกลับไปมองเก้าอี้'],draw:(g,t,p)=>{office(g,t,true,true);person(g,206+p*90,92,1.6,Object.assign(me(),{dir:'r',f:Math.floor(t*4)%2}))}},
 {d:5,t:['The chair stays empty. The phone keeps glowing for no one.','เก้าอี้ว่างเปล่า โทรศัพท์ยังสว่างอยู่ให้ไม่มีใครดู'],draw:(g,t,p)=>{office(g,t,true,true);g.fillStyle=`rgba(0,0,0,${p*.5})`;g.fillRect(0,0,W,H)}},
 {d:5,t:['Outside, some people wait for someone to sit in it. Some don\'t.','ข้างนอก บางคนรอให้ใครสักคนมานั่ง บางคนก็ไม่รอ'],draw:(g,t)=>{bg(g,t);for(let k=0;k<6;k++)person(g,30+k*46,110,1.1,{hair:'#2a1d14',body:['#9a968e','#b5453a','#9a968e','#2f6fae','#9a968e','#556b2f'][k],dark:'#333',dir:k%2?'u':'d'})}},
 ...P.map((m,k)=>partyShot(m,bg,[['"You just… left it there?"','"นายแค่… วางไว้ตรงนั้นเหรอ"'],['"Maybe nobody should have it. Maybe that\'s the point."','"อาจจะไม่ควรมีใครถือมันเลย อาจเป็นประเด็นก็ได้"'],['"Someone\'s going to sit there eventually. Hope they\'re kind."','"สักวันต้องมีคนไปนั่ง หวังว่าจะใจดีนะ"'],['"Walk with us, then. No numbers."','"งั้นเดินไปด้วยกันสิ ไม่มีตัวเลข"']][k],['lookup','armsx','sit','shoulder'][k],null)),
 {d:5,t:['06:00. You turn your phone face down, and leave it there.','06:00 คุณคว่ำโทรศัพท์ลง แล้ววางไว้อย่างนั้น'],draw:(g,t)=>{sky(g,'#2a2f45','#5a5f80');g.fillStyle='#22283a';g.fillRect(0,120,W,60);g.fillStyle='#111';g.fillRect(150,114,14,3);person(g,120,96,1.6,Object.assign(me(),{dir:'r'}))}},
 {d:5.5,t:pick([['You barely judged anyone. Leaving was easy, and that is its own question.','คุณแทบไม่ตัดสินใคร การจากไปจึงง่าย และนั่นก็เป็นคำถามอีกข้อ'],['Not broken, not kept. Just left for whoever comes next.','ไม่ได้ทำลาย ไม่ได้รักษา แค่ทิ้งไว้ให้คนต่อไป'],['You judged a lot. Walking away was the first thing you didn\'t grade.','คุณตัดสินเยอะ การเดินจากมาคือสิ่งแรกที่คุณไม่ได้ให้เกรด']]),draw:(g,t)=>{office(g,t,true,true);g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,0,W,H)}}]};
C.end_pen=()=>{const P=party(),bg=(g,t)=>{office(g,t,true,false);g.fillStyle='rgba(255,200,140,.08)';g.fillRect(0,0,W,H)};return [
 {d:5,t:['All seven files, open on the desk. Tally reads them in silence.','แฟ้มทั้งเจ็ดเปิดอยู่บนโต๊ะ แทลลี่อ่านเงียบๆ'],draw:(g,t)=>{office(g,t,true,false);for(let k=0;k<7;k++){g.fillStyle='#e9e4d6';g.fillRect(116+k*12,98,10,7)}foxAt(g,140,72,1.6,t)}},
 {d:5,t:['You hold out the pen. Not to grade with. To give away.','คุณยื่นปากกาให้ ไม่ใช่เพื่อตัดเกรด แต่เพื่อมอบให้'],draw:(g,t)=>{bg(g,t);person(g,196,84,1.8,Object.assign(me(),{dir:'l',pose:'point'}));foxAt(g,110,92,1.6,t);g.fillStyle='#a8322a';g.fillRect(186,96,8,2)}},
 {d:5,voice:1,t:['Tally takes it in its teeth. "I see you."','แทลลี่คาบปากกาไว้ "เราเห็นนะ"'],draw:(g,t)=>{bg(g,t);foxAt(g,130,74,2.4,t);g.fillStyle='#a8322a';g.fillRect(168,96,10,2)}},
 {d:5,t:['It doesn\'t write a grade. It writes a name. Then another.','มันไม่ได้เขียนเกรด มันเขียนชื่อ แล้วอีกชื่อ'],draw:(g,t)=>{bg(g,t);g.fillStyle='#e9e4d6';g.fillRect(110,60,100,60);g.fillStyle='#a8322a';for(let k=0;k<Math.min(8,Math.floor(t*2));k++)g.fillRect(118,66+k*6,40+(k*13)%40,1.5)}},
 {d:5,t:['Across Kardia, people look up, as if somebody had just said their name.','ทั่ว Kardia ผู้คนเงยหน้าขึ้น เหมือนมีใครเพิ่งเรียกชื่อพวกเขา'],draw:(g,t)=>{village(g,t,true);for(let k=0;k<7;k++)person(g,20+k*42,110,1.1,{hair:'#2a1d14',body:['#b5453a','#2f6fae','#556b2f','#7c3aed','#b45309','#2f6fae','#8a3a4a'][k],dark:'#333',dir:'d',pose:'lookup'})}},
 ...P.map((m,k)=>partyShot(m,bg,[['"It wrote my name. Just my name."','"มันเขียนชื่อเรา แค่ชื่อเรา"'],['"No number after it. Weird. Good weird."','"ไม่มีเลขต่อท้าย แปลกดี แปลกแบบดี"'],['"So that\'s what the pen was for, all along."','"ที่แท้ปากกามีไว้ทำแบบนี้มาตลอด"'],['"Tally, write mine bigger."','"แทลลี่ เขียนชื่อเราใหญ่ๆ หน่อย"']][k],['lookup','','point','sit'][k],'rgba(255,190,150,.2)')),
 {d:5,t:['06:00. On your desk, a note in red ink. Just your name.','06:00 บนโต๊ะมีโน้ตหมึกแดง เขียนแค่ชื่อคุณ'],draw:(g,t)=>{sky(g,'#2a2f45','#5a5f80');g.fillStyle='rgba(255,220,160,.2)';g.fillRect(0,0,W,H);g.fillStyle='#22283a';g.fillRect(0,120,W,60);g.fillStyle='#e9e4d6';g.fillRect(140,110,30,18);g.fillStyle='#a8322a';g.fillRect(146,118,18,1.5)}},
 {d:5.5,t:pick([['You found every file and barely graded at all. Tally noticed both.','คุณเจอแฟ้มครบและแทบไม่ตัดเกรดเลย แทลลี่สังเกตทั้งสองอย่าง'],['The pen was never the problem. It was what it wrote.','ปากกาไม่เคยเป็นปัญหา สิ่งที่มันเขียนต่างหาก'],['You graded so much, and still gave the pen away. That counts for something.','คุณตัดเกรดมากมาย แต่ก็ยังยกปากกาให้ นั่นมีความหมาย']]),draw:(g,t)=>{bg(g,t);foxAt(g,146,82,2,t);vign(g,.7)}}]};
})();
/* ---------- Kardia story layer: clock, phone buzz, campfires, party chatter ---------- */
(function(){
const KD=window.KD,W8=KD.W8,esc=KD.esc,T=16,{px}=KD.spr;const L=(en,th)=>KD.L?KD.L(en,th):th;
const F=()=>KD.st.flags,TALLY={k:'fox'};
const ITT='อิทธิพัทธ์ ธีราวัฒนานนท์';
const P=n=>RGP.find(q=>q.name===n),face=n=>{const p=P(n);return p?{img:p.img}:{k:'villager'}},nm=n=>{const p=P(n);return p?KD.nm(p):n};
const inParty=n=>n&&KD.st.party.some(m=>m.name===n);
/* ---------- the clock (real dorm time creeping toward 06:00) ---------- */
const MS={1:['tut','freed1','villageIn','quest','pipQ','sh0','sh1','sh2','freed2','schoolQ','key1','key2','key3','wickGot','night','bossDone','done'],2:['c2_mara','c2_worker','c2_crane','c2_lamp','c2_angry','c2_dusk','c2_boss','c2_riot','c2_done'],3:['c3_juno','c3_lamp','c3_veil','c3_rin','c3_rainDone','c3_boss','c3_top','c3_board','c3_done'],4:['c4_harvest','c4_refused','c4_oat','c4_quarrel','c4_saeng','c4_fire','c4_boss','c4_uneven','c4_fence','c4_done'],5:['c5_explain','c5_co','c5_ruin','c5_gi','c5_file','c5_sheet','c5_boss','c5_archive','c5_done']};
const BASE={1:[60,4],2:[150,8],3:[225,7],4:[290,3],5:[320,3],6:[359,0]};
KD.clock=()=>{const s=KD.st;if(!s)return '01:00';const ch=s.ch||1,f=s.flags,n=(MS[ch]||[]).filter(k=>f[k]).length,[b,st]=BASE[ch]||[359,0];const m=Math.min(359,b+n*st);return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const _col=KD.colHud;KD.colHud=()=>{_col();const e=document.getElementById('kdCol');if(e)e.textContent+=' · 🕐 '+KD.clock()};
const _save=KD.save;KD.save=()=>{const r=_save();try{KD.colHud()}catch(e){}return r};
/* ---------- phone buzz, once per chapter ---------- */
const BUZZ=[['b1',s=>s.flags.freed2,['Class 49','ห้อง 49'],['anyone awake? formation at 6','ตื่นกันยัง? แถวหกโมงนะ']],
 ['b2',s=>s.flags.c2_crane,['Class 49','ห้อง 49'],['why won\'t anyone wake up','ทำไมปลุกใครก็ไม่ตื่นเลย']],
 ['b3',s=>s.flags.c3_rin,['Class 49','ห้อง 49'],['whose phone has been glowing all night?','โทรศัพท์ใครสว่างอยู่ทั้งคืนเนี่ย']],
 ['b4',s=>s.flags.c4_oat,['Class 49','ห้อง 49'],['did anyone set an alarm??','มีใครตั้งปลุกไว้บ้างไหม??']],
 ['b5',s=>s.flags.c5_co,['Class 49','ห้อง 49'],['why is everyone smiling in their sleep','ทำไมทุกคนนอนยิ้มกันหมดเลย']]];
async function buzz(){const s=KD.st;if(!s||KD.lock)return;s.buzz=s.buzz||{};const b=BUZZ.find(x=>!s.buzz[x[0]]&&x[1](s));if(!b)return;s.buzz[b[0]]=1;KD.lock=true;
 try{navigator.vibrate&&navigator.vibrate([60,40,60])}catch(e){}KD.shake=.25;KD.beep(220,.05,.05);await W8(120);KD.beep(220,.05,.05);
 const root=document.getElementById('kd'),o=document.createElement('div');o.style.cssText='position:absolute;left:50%;top:18%;transform:translateX(-50%);z-index:40;width:250px;background:#0f0e0d;border:3px solid #2a2725;border-radius:22px;padding:12px;box-shadow:0 10px 30px rgba(0,0,0,.6);color:#f1efe8;font-size:13px';
 o.innerHTML=`<p style="text-align:center;font-size:10.5px;color:#a8a29e;margin:0 0 8px">${L('06:00 alarm set','ตั้งปลุก 06:00')} · 🕐 ${KD.clock()}</p><div style="background:#1f2a1f;border-radius:12px;padding:8px 10px"><b style="font-size:12px;color:#97C459">💬 ${esc(L(b[2][0],b[2][1]))}</b><div style="margin-top:3px">${esc(L(b[3][0],b[3][1]))}</div><div style="font-size:10.5px;color:#a8a29e;margin-top:4px">${L('sender: (no name)','ผู้ส่ง: (ไม่มีชื่อ)')}</div></div>`;
 root.appendChild(o);await W8(3200);o.style.transition='opacity .6s';o.style.opacity=0;await W8(600);o.remove();
 await KD.say('Tally',[L('Your pocket just buzzed.','กระเป๋านายเพิ่งสั่น'),L('…You don\'t have a pocket in Kardia.','…ใน Kardia นายไม่มีกระเป๋านะ')],TALLY);KD.lock=false;KD.save()}
const _enter=KD.enter;KD.enter=(id,x,y,dir)=>{_enter(id,x,y,dir);setTimeout(buzz,900)};
/* ---------- campfires ---------- */
const R=(who,en,th)=>[who,en,th];
const CAMP=[
 {id:'f1',ch:1,need:s=>s.flags.freed2&&inParty(s.forgot)&&inParty(ITT),lines:s=>[R(ITT,'So! What does everyone\'s card say? Mine says D. D for Dazzling.','เอาล่ะ! การ์ดทุกคนเขียนว่าอะไร? ของเราได้ D · D ย่อมาจาก Dazzling'),R(s.forgot,'Mine said D too.','ของเราก็ D'),R(ITT,'See? Twins.','เห็นไหม ฝาแฝด'),R(s.forgot,'…Nobody ever looked at my card for long. I got used to it.','…ไม่เคยมีใครมองการ์ดเรานานๆ เลย ชินแล้วล่ะ'),R(ITT,'I\'m looking now. It\'s a nice card.','ตอนนี้เรากำลังมองอยู่นะ การ์ดสวยดี')],who:s=>s.forgot,ask:['"What did you think of me, before? Honestly."','"ก่อนหน้านี้ นายคิดยังไงกับเรา? บอกตรงๆ"'],opts:[['"I didn\'t think about you much. I\'m sorry."','"ไม่ค่อยได้คิดถึงเลย ขอโทษนะ"',-1],['"You were always great!"','"นายเจ๋งมาตลอดอยู่แล้ว!"',1]]},
 {id:'b1',ch:1,need:s=>s.flags.backFreed&&inParty(s.backN),lines:s=>[R(s.backN,'I keep waking up at five. Market habit.','เราตื่นตีห้าตลอดเลย ติดมาจากตลาด'),R(s.forgot||ITT,'You can sleep in now.','ตอนนี้นอนต่อได้แล้วนะ'),R(s.backN,'Can I? Feels like if I stop, I\'ll fall behind.','ได้เหรอ? รู้สึกเหมือนถ้าหยุด จะตามไม่ทัน')],who:s=>s.backN,ask:['"Did you ever wonder why I was always late?"','"เคยสงสัยไหมว่าทำไมเรามาสายตลอด?"'],opts:[['"No. I should have asked."','"ไม่เคย น่าจะถามตั้งนานแล้ว"',-1],['"Late is late."','"สายก็คือสาย"',1]]},
 {id:'f2',ch:2,need:s=>s.flags.c2_mara&&inParty(s.forgot),lines:s=>[R(s.forgot,'Here I\'m "worth 12". In the meadow I was "D". Same person both places.','ที่นี่เรา "มีค่า 12" ที่ทุ่งหญ้าเราได้ "D" เป็นคนเดียวกันทั้งสองที่'),R(ITT,'Twelve\'s a good number! It\'s a dozen!','สิบสองเป็นเลขที่ดีนะ! ครบโหลเลย!'),R(s.forgot,'…I want to be more than a number. Even a good one.','…เราอยากเป็นมากกว่าตัวเลข ถึงจะเป็นตัวเลขที่ดีก็เถอะ')],who:s=>s.forgot,ask:['"Am I?"','"เราเป็นมากกว่านั้นไหม?"'],opts:[['"You are."','"เป็นสิ"',-1],['"Twelve isn\'t bad."','"สิบสองก็ไม่เลวนะ"',1]]},
 {id:'w1',ch:2,need:s=>s.flags.c2_worker&&inParty(s.c2_worker),lines:s=>[R(s.c2_worker,'I don\'t know how to stop. My hands keep looking for crates.','เราไม่รู้ว่าจะหยุดยังไง มือมันยังหาลังอยู่เลย'),R(s.backN||s.forgot||ITT,'Market at five, class at eight?','ตลาดตีห้า เรียนแปดโมง?'),R(s.c2_worker,'Warehouse at five, warehouse at eight.','โกดังตีห้า โกดังแปดโมง'),R(s.backN||s.forgot||ITT,'…Ha. Same.','…ฮ่า เหมือนกันเลย')],who:s=>s.c2_worker,ask:['"Is it okay if I just sit here?"','"นั่งเฉยๆ ตรงนี้ได้ไหม?"'],opts:[['"Sit with us. Hands can rest too."','"นั่งด้วยกันสิ มือก็พักได้"',-1],['"Better keep busy. You\'re useful."','"ทำอะไรไว้ดีกว่า นายมีประโยชน์นะ"',1]]},
 {id:'a1',ch:2,need:s=>s.flags.c2_angry&&inParty(s.c2_angry),lines:s=>[R(ITT,'Come sit closer. We don\'t bite.','มานั่งใกล้ๆ สิ ไม่กัดหรอก'),R(s.c2_angry,'I\'m fine here.','ตรงนี้ก็ดีแล้ว'),R(s.c2_angry,'…You keep looking at your hand. Why?','…นายมองมือตัวเองตลอดเลย ทำไม?')],who:s=>s.c2_angry,ask:['"Well?"','"ว่าไง?"'],opts:[['"I don\'t know. It feels warm."','"ไม่รู้สิ มันรู้สึกอุ่นๆ"',-1],['"No reason."','"ไม่มีอะไร"',1]]},
 {id:'w2',ch:3,need:s=>s.flags.c3_lamp&&inParty(s.c2_worker)&&inParty(s.c3_lamp),lines:s=>[R(s.c2_worker,'I slept eight hours last night. First time ever.','เมื่อคืนเรานอนแปดชั่วโมง ครั้งแรกในชีวิต'),R(s.c3_lamp,'Me too. Then I lit the lamps anyway.','เราก็ด้วย แล้วก็ยังไปจุดตะเกียงอยู่ดี'),R(s.c2_worker,'Habit?','ติดเป็นนิสัย?'),R(s.c3_lamp,'Choice. It\'s different when it\'s a choice.','เลือกเอง มันต่างกันนะ ตอนที่เราเลือกเอง')],who:s=>s.c3_lamp,ask:['"Do you do things because you want to, or because someone\'s counting?"','"นายทำอะไรเพราะอยากทำ หรือเพราะมีคนนับอยู่?"'],opts:[['"I don\'t know anymore."','"ไม่รู้แล้วเหมือนกัน"',-1],['"Because someone\'s counting. That\'s how it works."','"เพราะมีคนนับ มันก็เป็นแบบนั้นแหละ"',1]]},
 {id:'a2',ch:3,need:s=>s.flags.c3_juno&&inParty(s.c2_angry),lines:s=>[R(s.c2_angry,'I tried to work out why I said "You." back at the lighthouse.','เราพยายามคิดว่าทำไมถึงพูดว่า "นาย" ที่ประภาคาร'),R(s.c2_angry,'I can\'t. When I look at you, I just feel… graded.','คิดไม่ออก แค่เวลามองนาย เรารู้สึกเหมือน… ถูกให้เกรด')],who:s=>s.c2_angry,ask:['"Does that bother you?"','"นายรู้สึกยังไงกับเรื่องนี้?"'],opts:[['"Tell me when it happens. I want to know."','"บอกเราทุกครั้งที่รู้สึกแบบนั้นนะ อยากรู้"',-1],['"That\'s your problem."','"นั่นปัญหาของนาย"',1]]},
 {id:'l1',ch:3,need:s=>s.flags.c3_lamp&&inParty(s.c3_lamp),lines:s=>[R(s.c3_lamp,'Nobody here knew who lit the lamps. I liked that.','ที่นี่ไม่มีใครรู้ว่าใครจุดตะเกียง เราชอบแบบนั้นนะ'),R(s.c3_top&&inParty(s.c3_top)?s.c3_top:ITT,'I\'d have hated that. I wanted someone to notice.','ถ้าเป็นเราคงเกลียด เราอยากให้มีคนสังเกต'),R(s.c3_lamp,'Did they?','แล้วมีไหม?'),R(s.c3_top&&inParty(s.c3_top)?s.c3_top:ITT,'They noticed the number.','เขาสังเกตแค่ตัวเลข')],who:s=>s.c3_lamp,ask:['"Which would you rather be: unseen, or seen as a number?"','"นายอยากเป็นแบบไหน: ไม่มีใครเห็น หรือถูกเห็นเป็นตัวเลข?"'],opts:[['"Neither. Seen as me."','"ไม่ทั้งสองอย่าง อยากให้เห็นว่าเป็นเรา"',-1],['"A number. At least it\'s something."','"ตัวเลข อย่างน้อยก็ยังมีอะไรสักอย่าง"',1]]},
 {id:'t1',ch:3,need:s=>s.flags.c3_top&&inParty(s.c3_top),lines:s=>[R(s.c3_top,'Second row. I keep thinking about it.','แถวที่สอง เรายังคิดถึงมันอยู่เลย'),R(ITT,'Second row was the best row. Close enough to see, far enough to nap.','แถวสองดีที่สุดแล้ว ใกล้พอจะเห็นกระดาน ไกลพอจะแอบหลับ'),R(s.c3_top,'…You sat there. Didn\'t you?','…นายนั่งตรงนั้นใช่ไหม?')],who:s=>s.c3_top,ask:['"Didn\'t you?"','"ใช่ไหม?"'],opts:[['"I don\'t remember."','"จำไม่ได้"',-1],['"Must have been someone else."','"คงเป็นคนอื่นมั้ง"',1]]}];
async function campfire(){const s=KD.st,ch=s.ch||1;s.camp=s.camp||{};KD.F.held=null;
 const sc=CAMP.find(c=>c.ch<=ch&&!s.camp[c.id]&&c.need(s)&&[...c.lines(s).map(l=>l[0]),c.who(s)].every(n=>n===ITT?inParty(ITT):inParty(n)));
 await KD.fade(.55,300);
 if(!sc){await KD.say('Tally',[L('Just sitting by the fire is nice too.','แค่นั่งข้างกองไฟเฉยๆ ก็ดีนะ'),L('Nobody\'s counting anything. Not even me.','ไม่มีใครนับอะไรเลย แม้แต่เรา')],TALLY)}
 else{s.camp[sc.id]=1;for(const [who,en,th] of sc.lines(s))await KD.say(nm(who),[L(en,th)],face(who));const w=sc.who(s);const v=await KD.choose(nm(w),L(sc.ask[0],sc.ask[1]),sc.opts.map(o=>[L(o[0],o[1]),o[2]]),face(w));s.judg=Math.max(0,(s.judg||0)+v);
  await KD.say(nm(w),[v<0?L('…Thanks. That helps more than you\'d think.','…ขอบคุณนะ ช่วยได้มากกว่าที่นายคิด'):L('…Right. Okay.','…อืม โอเค')],face(w))}
 s.party.forEach(m=>{m.hp=null;m.mp=null});await KD.fade(0,400);KD.save()}
KD.campfire=campfire;
function fire(c,x,y,t){px(c,x+3,y+12,10,3,'#5b3a1e');px(c,x+4,y+10,8,2,'#7a4a24');const h=Math.sin(t*12)*1.5;c.fillStyle='#e8762a';c.beginPath();c.moveTo(x+4,y+12);c.quadraticCurveTo(x+8,y-1+h,x+12,y+12);c.fill();c.fillStyle='#f6c66b';c.beginPath();c.moveTo(x+6,y+12);c.quadraticCurveTo(x+8,y+4-h,x+10,y+12);c.fill()}
const SPOTS={village:[16,14],port:[24,20],ring:[20,17],school:[12,14],tower:[12,26],fields:[10,19],stacks:[12,19]};
function freeNear(m,x,y){for(let r=0;r<6;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const X=x+dx,Y=y+dy;const ch=m.g[Y]&&m.g[Y][X];if(!ch||(KD.TL[ch]||{}).s||(KD.TL[ch]||{}).enc)continue;if(m.ev.some(e=>e.x===X&&e.y===Y)||m.exits.some(e=>e.x===X&&e.y===Y))continue;return [X,Y]}return null}
const _bm=KD.buildMaps;KD.buildMaps=()=>{_bm();for(const id in SPOTS){const m=KD.maps[id];if(!m)continue;const p=freeNear(m,SPOTS[id][0],SPOTS[id][1]);if(!p)continue;m.ev.push({id:'camp_'+id,x:p[0],y:p[1],draw:(c,X,Y,t)=>fire(c,X,Y,t),talk:async()=>{const v=await KD.choose(L('Campfire','กองไฟ'),L('Rest by the fire? Your party will talk for a while.','พักข้างกองไฟไหม? เพื่อนๆ จะคุยกันสักพัก'),[[L('🔥 Rest','🔥 พัก'),1],[L('Not now','ไว้ก่อน'),0]]);if(v)await campfire()}})}};
/* ---------- after-battle chatter ---------- */
const CHAT=[['That gull took my last coin.','นกนางนวลตัวนั้นเอาเหรียญสุดท้ายเราไป',2],['I think it graded me on the way out.','เหมือนมันให้เกรดเราก่อนตายเลย',0],['Is it weird that I miss my bed?','คิดถึงเตียงตัวเอง แปลกไหม?',0],['Good fight. Nobody\'s keeping score, right?','สู้ดีนะ ไม่มีใครนับคะแนนใช่ไหม?',0],['My hands are shaking. Good shaking.','มือสั่นเลย สั่นแบบดีๆ นะ',0],['If this were an exam I\'d have failed it.','ถ้านี่เป็นข้อสอบ เราตกแน่',0],['Did anyone else hear a phone buzz?','มีใครได้ยินเสียงโทรศัพท์สั่นไหม?',0],['Formation at six. We\'ll make it.','แถวหกโมง ทันแน่นอน',0],['Next time, I\'m guarding first.','รอบหน้าเราตั้งการ์ดก่อนนะ',0]];
function bubble(t){const root=document.getElementById('kd');if(!root)return;const o=document.createElement('div');o.style.cssText='position:absolute;left:50%;top:54px;transform:translateX(-50%);z-index:35;max-width:300px;background:rgba(28,26,24,.92);border:1px solid #57534e;color:#f1efe8;border-radius:12px;padding:7px 12px;font-size:13px;pointer-events:none;transition:opacity .5s';o.textContent=t;root.appendChild(o);setTimeout(()=>o.style.opacity=0,2600);setTimeout(()=>o.remove(),3200)}
const _battle=KD.battle;KD.battle=async(kinds,opt={})=>{const r=await _battle(kinds,opt);try{const boss=kinds.some(k=>KD.EN[k]&&KD.EN[k].boss);const s=KD.st;const mates=s.party.slice(1,4).map(m=>m.name).filter(Boolean);if(!boss&&mates.length&&Math.random()<.35){const pool=CHAT.filter(c=>c[2]!==2||s.ch===2);const c=pool[Math.floor(Math.random()*pool.length)];setTimeout(()=>bubble(nm(mates[Math.floor(Math.random()*mates.length)])+': '+L(c[0],c[1])),600)}}catch(e){}return r};
})();
/* ---------- Kardia: floating joystick + redesigned A/B buttons ---------- */
(function(){
const KD=window.KD;
const CSS=`#kd .kd-pad{position:relative;padding:6px 14px 10px;align-items:stretch}
#kd .kd-dpad{display:none!important}
#kd .kd-joyz{position:relative;flex:1;min-height:150px;touch-action:none;-webkit-user-select:none;user-select:none}
#kd .kd-joy{position:absolute;width:132px;height:132px;margin:-66px 0 0 -66px;border-radius:50%;pointer-events:none;
 background:radial-gradient(circle,rgba(255,255,255,.05) 0 55%,rgba(255,255,255,.09) 56% 100%);box-shadow:inset 0 0 0 1.5px rgba(214,184,120,.35),0 6px 18px rgba(0,0,0,.35);transition:opacity .2s}
#kd .kd-joy i{position:absolute;left:50%;top:50%;width:0;height:0;border:6px solid transparent;opacity:.55;transition:opacity .1s}
#kd .kd-joy i.u{border-bottom:8px solid #d6b878;transform:translate(-50%,-58px)}#kd .kd-joy i.d{border-top:8px solid #d6b878;transform:translate(-50%,46px)}
#kd .kd-joy i.l{border-right:8px solid #d6b878;transform:translate(-58px,-50%)}#kd .kd-joy i.r{border-left:8px solid #d6b878;transform:translate(46px,-50%)}
#kd .kd-joy i.on{opacity:1;filter:drop-shadow(0 0 4px #fac775)}
#kd .kd-knob{position:absolute;left:50%;top:50%;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;
 background:radial-gradient(circle at 38% 32%,#4a4238,#221e1a 70%);box-shadow:inset 0 0 0 1.5px rgba(214,184,120,.55),0 4px 10px rgba(0,0,0,.5)}
#kd .kd-joy.run .kd-knob{box-shadow:inset 0 0 0 2px #fac775,0 0 14px rgba(250,199,117,.45)}
#kd .kd-joy.idle{opacity:.55}
#kd .kd-joyh{position:absolute;left:0;right:0;bottom:2px;text-align:center;font-size:10.5px;color:#78716c;pointer-events:none}
#kd .kd-ab{display:grid!important;grid-template-columns:auto auto;grid-template-rows:auto auto;gap:6px 14px;align-items:end;align-self:center}
#kd .kd-ab button{position:relative;border:none!important;color:#f4f1ea!important;font:700 22px/1 system-ui!important;border-radius:50%!important;touch-action:none;
 background:radial-gradient(circle at 38% 30%,#4c4339,#1f1b17 72%)!important;box-shadow:inset 0 0 0 1.5px rgba(214,184,120,.6),0 5px 14px rgba(0,0,0,.5)}
#kd .kd-ab #kdA{width:78px!important;height:78px!important;grid-column:2;grid-row:1/3}
#kd .kd-ab #kdB{width:56px!important;height:56px!important;margin:0 0 4px!important;grid-column:1;grid-row:2;font-size:18px!important}
#kd .kd-ab button:active{transform:scale(.94);box-shadow:inset 0 0 0 2px #fac775,0 2px 6px rgba(0,0,0,.5)}
#kd .kd-ab button small{position:absolute;left:0;right:0;top:calc(100% + 4px);font:500 10.5px system-ui;color:#a8a29e;letter-spacing:.02em}`;
function joystick(){const pad=document.getElementById('kdPad');if(!pad||pad.querySelector('.kd-joyz'))return;
 if(!document.getElementById('kdPadCss')){const st=document.createElement('style');st.id='kdPadCss';st.textContent=CSS;document.head.appendChild(st)}
 const z=document.createElement('div');z.className='kd-joyz';z.innerHTML=`<div class="kd-joy idle"><i class="u"></i><i class="d"></i><i class="l"></i><i class="r"></i><div class="kd-knob"></div></div><div class="kd-joyh">${KD.L?KD.L('Drag anywhere here · push far to run','ลากตรงไหนก็ได้ · ดันสุดเพื่อวิ่ง'):'ลากตรงไหนก็ได้ · ดันสุดเพื่อวิ่ง'}</div>`;
 pad.insertBefore(z,pad.firstChild);
 const joy=z.querySelector('.kd-joy'),knob=z.querySelector('.kd-knob'),hint=z.querySelector('.kd-joyh');
 const home=()=>{const r=z.getBoundingClientRect();return [Math.min(r.width/2,96),r.height/2]};
 const place=(x,y)=>{joy.style.left=x+'px';joy.style.top=y+'px'};const ph=home();place(ph[0],ph[1]);
 let id=null,cx=0,cy=0,cur=null;const R=48;
 const setDir=d=>{if(d===cur)return;cur=d;const F=KD.F;if(F)F.held=d;joy.querySelectorAll('i').forEach(i=>i.classList.toggle('on',i.classList.contains(d||'-')));if(d){try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}KD.dpad&&KD.dpad(d)}};
 z.addEventListener('pointerdown',e=>{e.preventDefault();if(id!==null)return;id=e.pointerId;try{z.setPointerCapture(id)}catch(_){}const r=z.getBoundingClientRect();cx=e.clientX-r.left;cy=e.clientY-r.top;place(cx,cy);joy.classList.remove('idle');hint.style.opacity=0;if(KD.F)KD.F.joy=true;move(e)});
 const move=e=>{if(e.pointerId!==id)return;const r=z.getBoundingClientRect();let dx=e.clientX-r.left-cx,dy=e.clientY-r.top-cy;const dist=Math.hypot(dx,dy),k=dist>R?R/dist:1;knob.style.transform=`translate(${dx*k}px,${dy*k}px)`;
  if(dist<12){setDir(null);joy.classList.remove('run');if(KD.F)KD.F.forceRun=false;return}
  setDir(Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u'));const run=dist>R*.92;joy.classList.toggle('run',run);if(KD.F)KD.F.forceRun=run};
 z.addEventListener('pointermove',move);
 const up=e=>{if(e.pointerId!==id)return;id=null;knob.style.transform='';setDir(null);joy.classList.remove('run');joy.classList.add('idle');if(KD.F){KD.F.forceRun=false;KD.F.joy=false}const h=home();place(h[0],h[1])};
 ['pointerup','pointercancel','lostpointercapture'].forEach(k=>z.addEventListener(k,up));
 const A=document.getElementById('kdA'),B=document.getElementById('kdB');
 if(A&&!A.querySelector('small'))A.insertAdjacentHTML('beforeend',`<small>${KD.L?KD.L('Talk','คุย/ตรวจ'):'คุย/ตรวจ'}</small>`);
 if(B&&!B.querySelector('small'))B.insertAdjacentHTML('beforeend',`<small>${KD.L?KD.L('Menu','เมนู'):'เมนู'}</small>`);
 addEventListener('resize',()=>{if(id===null){const h=home();place(h[0],h[1])}})}
const _bind=KD.bindInput;KD.bindInput=(...a)=>{const r=_bind.apply(KD,a);try{joystick()}catch(e){console.error('[kd pad]',e)}return r};
KD.joystick=joystick;
})();
/* Kardia Thai dialogue */
window.KD.TH={"What was {0} actually good at?": "{0} เก่งเรื่องอะไรจริงๆ?", "I never really noticed.": "ไม่เคยสังเกตเลย", "Whatever their card says.": "ตามที่การ์ดเขียนไว้นั่นแหละ", "When did you last really talk to {0}?": "คุยกับ {0} จริงๆ ครั้งล่าสุดเมื่อไร?", "Not long ago. I should do it more.": "ไม่นานมานี้ น่าจะคุยให้บ่อยกว่านี้", "I can't remember.": "จำไม่ได้แล้ว", "Why would I?": "จะคุยไปทำไม?", "What would you say to {0} now?": "ตอนนี้อยากบอก {0} ว่าอะไร?", "\"I see you.\"": "\"เราเห็นนายนะ\"", "\"Sorry it took this long.\"": "\"ขอโทษที่ช้าไปขนาดนี้\"", "…(say nothing)": "…(ไม่พูดอะไร)", "Walk east along the path.": "เดินไปทางตะวันออกตามทาง", "Careful. The wisps drift around in the tall grass.": "ระวังนะ วิสป์ลอยอยู่ในหญ้าสูงๆ", "The card by the path, just south.": "การ์ดข้างทาง ทางใต้นิดเดียว", "Somebody is in there. Go and remember them.": "มีคนอยู่ในนั้น ไปจำเขาให้ได้สิ", "The village is east.": "หมู่บ้านอยู่ทางตะวันออก", "Let's see if anyone else is still coloured.": "ไปดูกันว่ายังมีใครมีสีอยู่อีกไหม", "Wait! Gray Wisps!": "เดี๋ยว! Gray Wisp!", "They feed on colour. Hit them before they hit you.": "พวกมันกินสี ตีมันก่อนที่มันจะตีเรา", "Attack, Guard, Item. You know how this goes.": "โจมตี ตั้งการ์ด ใช้ของ รู้ๆ กันอยู่", "See? Not so scary.": "เห็นไหม ไม่น่ากลัวเท่าไร", "Your numbers, ATK, DEF, all of it…": "ตัวเลขของนาย ATK DEF ทั้งหมดนั่น…", "that's what the world thinks you are.": "คือสิ่งที่โลกคิดว่านายเป็น", "Doesn't mean it's right.": "ไม่ได้แปลว่ามันถูกนะ", "Frozen card": "การ์ดแช่แข็ง", "A card stuck in the ground, flat and gray.": "การ์ดใบหนึ่งปักอยู่ในดิน แบนและเทา", "The face… you know this face. {0}.": "หน้านี้… คุณรู้จักหน้านี้ {0}", "A gold seal is stamped across it. Grade: D.": "มีตราทองประทับทับไว้ เกรด: D", "The D is written in the same handwriting as your own name.": "ตัว D เขียนด้วยลายมือเดียวกับชื่อของคุณเอง", "You can call them back.": "นายเรียกเขากลับมาได้นะ", "Remember them. Properly.": "จำเขาให้ได้ จำให้ถูก", "I was waiting for someone to look at me again.": "เรารอให้ใครสักคนมองเราอีกครั้ง", "Thanks. I mean it.": "ขอบคุณนะ พูดจริง", "…oh. It's you.": "…อ้าว นายเองเหรอ", "Thanks for getting me out, I guess.": "ขอบคุณที่ช่วยออกมา มั้ง", "{0} joined the party.": "{0} เข้าร่วมทีมแล้ว", "Their card said D. Funny. They don't fight like a D.": "การ์ดเขียนว่า D ตลกดี สู้ไม่เหมือน D เลยนะ", "One more thing.": "อีกเรื่องหนึ่ง", "That crest on your hand. The blank one.": "ตราบนมือนาย อันที่ว่างเปล่านั่น", "I think… it can stamp things. Grade them.": "เราว่า… มันประทับตราได้ ให้เกรดได้", "Use it in battle if you have to.": "ใช้ในการต่อสู้ถ้าจำเป็นนะ", "A stranger": "คนแปลกหน้า", "A frozen stranger. Their seal says {0}.": "คนแปลกหน้าที่ถูกแช่แข็ง ตราบนตัวเขียนว่า {0}", "Look closely at them": "มองเขาให้ดีๆ", "Walk away": "เดินผ่านไป", "You look at their face until it stops being a grade.": "คุณมองหน้าเขาจนมันไม่ใช่เกรดอีกต่อไป", "Colour runs back into them. They nod and walk off into the gray.": "สีไหลกลับเข้าตัวเขา เขาพยักหน้าแล้วเดินหายไปในความเทา", "Wait.": "เดี๋ยว", "The card by the path, south of here.": "การ์ดข้างทาง ทางใต้ของตรงนี้", "Someone's in there.": "มีคนอยู่ในนั้น", "A village.": "หมู่บ้าน", "Everyone here wears a grade on their chest.": "ทุกคนที่นี่ติดเกรดไว้ที่หน้าอก", "Let's find whoever's in charge.": "ไปหาคนที่ดูแลที่นี่กัน", "Try the old woman with the lamp. North-west, by the first house.": "ลองคุยกับยายที่ถือตะเกียงดู ตะวันตกเฉียงเหนือ ข้างบ้านหลังแรก", "The road north leads to Wisp Hollow.": "ถนนทางเหนือไปถึง Wisp Hollow", "Someone small is standing in the way.": "มีใครตัวเล็กๆ ยืนขวางทางอยู่", "Three Ember Shards, in the Hollow. North road.": "Ember Shard สามชิ้น อยู่ใน Hollow ถนนทางเหนือ", "Grandmother Wick": "ยายวิก", "Look at my lamp. Orange again.": "ดูตะเกียงยายสิ กลับเป็นสีส้มแล้ว", "You held it like the old officials held their pens. Steady. Careful.": "หลานถือมันเหมือนเจ้าหน้าที่สมัยก่อนถือปากกา มั่นคง ระมัดระวัง", "Ha. Old eyes. Rest now, dear.": "ฮ่ะ ตาแก่แล้ว พักเถอะหลาน", "Coloured folk. Haven't seen your kind in years.": "คนมีสี ไม่ได้เห็นคนแบบหลานมาหลายปีแล้ว", "My lamp went gray when the Grader's men came. So did the village.": "ตะเกียงยายกลายเป็นสีเทาตอนที่คนของ Grader มา หมู่บ้านก็เหมือนกัน", "Bring me three Ember Shards from Wisp Hollow, north of here.": "ช่วยเอา Ember Shard สามชิ้นจาก Wisp Hollow ทางเหนือมาให้ยายหน่อย", "With them I can light it again, and maybe we'll see colour.": "ถ้ามี ยายจะจุดมันได้อีก แล้วเราอาจได้เห็นสีกันอีกครั้ง", "Shards: {0}/3. Rest by my lamp a while?": "Shard: {0}/3 พักข้างตะเกียงยายสักหน่อยไหม?", "Rest (heal everyone)": "พัก (ฟื้นทุกคน)", "Not now": "ไว้ก่อน", "Everyone feels rested.": "ทุกคนรู้สึกสดชื่นขึ้น", "The fever doctor said I was in the \"critical phase\".": "หมอบอกว่าหนูอยู่ใน \"ระยะวิกฤต\"", "You noticed the warning signs. Thank you.": "พี่สังเกตเห็นสัญญาณอันตราย ขอบคุณนะ", "I'm getting better. Slowly.": "หนูค่อยๆ ดีขึ้นแล้ว", "Mum says you helped.": "แม่บอกว่าพี่ช่วยไว้", "Pip's mother": "แม่ของพิป", "Pip is resting inside.": "พิปนอนพักอยู่ข้างใน", "Thank you for looking at her properly.": "ขอบคุณที่มองลูกฉันอย่างตั้งใจ", "Have you seen my Pip? Little one, patched coat.": "เห็นพิปของฉันไหม? ตัวเล็กๆ ใส่เสื้อปะ", "She's had a fever for days. I gave her something for it…": "ลูกเป็นไข้มาหลายวันแล้ว ฉันให้ยาไป…", "RANKINGS OF HOLLOW VILLAGE.": "อันดับของหมู่บ้าน Hollow", "The top line is blank, as if a name was scraped off.": "บรรทัดบนสุดว่างเปล่า เหมือนมีชื่อถูกขูดออก", "The lowest names are crossed out in gold ink.": "ชื่อท้ายๆ ถูกขีดฆ่าด้วยหมึกทอง", "\"Morning. Don't mind me.\"": "\"อรุณสวัสดิ์ ไม่ต้องสนใจฉันหรอก\"", "\"We bow to coloured folk. Habit.\"": "\"เราโค้งให้คนมีสี เป็นนิสัยน่ะ\"", "\"My badge says C. I used to bake bread.\"": "\"ป้ายฉันเขียนว่า C เมื่อก่อนฉันอบขนมปัง\"", "\"You look… familiar. Never mind.\"": "\"หน้าคุณดู… คุ้นๆ ช่างเถอะ\"", "\"Is that… colour on my sleeves?\"": "\"นั่น… สีบนแขนเสื้อฉันเหรอ?\"", "HEAR YE, HEAR YE!": "ประกาศ ประกาศ!", "Hollow Village has colour again!": "หมู่บ้าน Hollow มีสีอีกครั้งแล้ว!", "All thanks to {0}!": "ทั้งหมดนี้ต้องขอบคุณ {0}!", "Not now. Something's coming.": "ไม่ใช่ตอนนี้ มีอะไรกำลังมา", "Someone small is blocking the road.": "มีใครตัวเล็กๆ ขวางทางอยู่", "Talk to the lamp lady first. North-west.": "ไปคุยกับยายถือตะเกียงก่อน ตะวันตกเฉียงเหนือ", "Ember Shard ({0}/3). It is warm, the only warm thing here.": "Ember Shard ({0}/3) มันอุ่น เป็นสิ่งเดียวที่อุ่นที่นี่", "That's all three. Back to Wick!": "ครบสามชิ้นแล้ว กลับไปหายายวิก!", "A frozen card, ringing faintly. A muffled bell.": "การ์ดแช่แข็งที่มีเสียงดังแผ่วๆ เหมือนกระดิ่งที่ถูกอุดไว้", "—AND HEAR YE, HEAR YE—": "—และประกาศ ประกาศ—", "…wait. Where am I?": "…เดี๋ยว นี่ที่ไหน?", "Why is everything gray? Why am I wearing a tabard?": "ทำไมทุกอย่างเป็นสีเทา? ทำไมเราใส่ชุดคนประกาศ?", "Kardia? The Grader?": "Kardia? Grader?", "Hah. We were all graded by someone, I guess.": "ฮ่ะ ก็ทุกคนโดนใครสักคนให้เกรดอยู่แล้วแหละ", "Fine. I'm coming with you. My bell finds hidden paths.": "ก็ได้ เราไปด้วย กระดิ่งของเราหาทางลับได้", "A decree nailed to the wall": "ประกาศที่ถูกตอกไว้บนผนัง", "\"By order of the Grader,": "\"ตามคำสั่งของ Grader", "the unremarkable shall be filed.\"": "ผู้ธรรมดาจะถูกจัดเก็บเข้าแฟ้ม\"", "Under the gold seal, a signature has been scratched out.": "ใต้ตราทอง มีลายเซ็นถูกขูดออก", "Only the first letter is left. It looks like yours.": "เหลือแค่ตัวอักษรตัวแรก มันดูเหมือนของคุณ", "Stop.": "หยุดก่อน", "You're the coloured one everyone's bowing to.": "พี่คือคนมีสีที่ทุกคนโค้งให้", "Who gave you the right to judge?": "ใครให้สิทธิ์พี่ตัดสินคนอื่น?", "\"Nobody.\"": "\"ไม่มีใคร\"", "\"The Grader.\"": "\"Grader\"", "Hm. Then don't.": "อืม งั้นก็อย่าตัดสินสิ", "…Then I don't like you.": "…งั้นหนูไม่ชอบพี่", "I feel… dizzy…": "หนู… เวียนหัว…", "PIP!": "พิป!", "She's had a fever four days. It finally broke this morning, but now she's worse!": "ลูกเป็นไข้มาสี่วัน เพิ่งลดเมื่อเช้า แต่ตอนนี้อาการแย่ลง!", "Please, you're coloured, you must know something!": "ได้โปรด คุณมีสี คุณต้องรู้อะไรสักอย่างแน่ๆ!", "I'll take her to Wick's infirmary right now. Fluids, rest, no more of that fever pill.": "ฉันจะพาลูกไปห้องพยาบาลของยายวิกเดี๋ยวนี้ ให้น้ำ พักผ่อน ไม่ให้ยาลดไข้ตัวนั้นอีกแล้ว", "Thank you. You actually looked at her.": "ขอบคุณ คุณมองลูกฉันจริงๆ", "We'll take her to Wick's infirmary.": "เราจะพาลูกไปห้องพยาบาลของยายวิก", "Thank you for trying.": "ขอบคุณที่พยายามนะ", "The road north is clear now.": "ถนนทางเหนือโล่งแล้ว", "Wisp Hollow. Three shards.": "Wisp Hollow Shard สามชิ้น", "Quartermaster Moth": "ฝ่ายพลาธิการ Moth", "\"Not enough coins.\"": "\"เหรียญไม่พอ\"", "You return with three Ember Shards.": "คุณกลับมาพร้อม Ember Shard สามชิ้น", "Bless you. Let me—": "ขอบใจนะหลาน ให้ยาย—", "Do you hear that? Paper. Rustling.": "ได้ยินไหม? เสียงกระดาษ ขยับๆ", "Night. The lamps go out one by one.": "กลางคืน ตะเกียงดับลงทีละดวง", "Something tall walks down the road, reading from a clipboard.": "มีอะไรตัวสูงๆ เดินมาตามถนน อ่านจากคลิปบอร์ด", "The Assessor": "The Assessor", "\"C. C. D. Unremarkable.\"": "\"C. C. D. ธรรมดา\"", "\"Hollow Village: overdue for assessment.\"": "\"หมู่บ้าน Hollow: เลยกำหนดประเมินแล้ว\"", "That's one of the Grader's.": "นั่นคนของ Grader", "Talk to it, if you dare. Or hit it.": "คุยกับมันถ้ากล้า หรือไม่ก็ตีมันเลย", "\"Ah. The coloured one.\"": "\"อา คนมีสี\"", "\"You are not on my list.\"": "\"เจ้าไม่อยู่ในรายชื่อของข้า\"", "\"…Odd. My pen will not point at you.\"": "\"…แปลก ปากกาของข้าไม่ยอมชี้มาที่เจ้า\"", "\"…but your companions are. Let me correct them.\"": "\"…แต่พวกพ้องของเจ้าอยู่ ให้ข้าแก้ไขพวกเขา\"", "The Assessor kneels. Not to the party. To you.": "The Assessor คุกเข่าลง ไม่ใช่ต่อหน้าทีม แต่ต่อหน้าคุณ", "\"Forgive me. I only graded as I was told, my—\"": "\"ยกโทษให้ข้า ข้าแค่ให้เกรดตามที่ถูกสั่ง ท่าน—\"", "It comes apart into blank answer sheets before it can finish.": "มันแตกออกเป็นกระดาษคำตอบเปล่าๆ ก่อนจะพูดจบ", "Dawn. Grandmother Wick's lamp burns orange.": "รุ่งเช้า ตะเกียงของยายวิกลุกเป็นสีส้ม", "Colour seeps back into the village, starting around your feet.": "สีค่อยๆ ซึมกลับเข้าหมู่บ้าน เริ่มจากรอบเท้าคุณ", "Hollow Village saved by {0} and friends!": "หมู่บ้าน Hollow ได้รับการช่วยเหลือจาก {0} และเพื่อนๆ!", "Take a walk. Talk to people.": "เดินเล่นดูสิ ไปคุยกับผู้คน", "When you're ready, the road west leads out of the village.": "พร้อมเมื่อไร ถนนทางตะวันตกจะพาออกจากหมู่บ้าน", "You walk to the edge of the village. Alone, for a moment.": "คุณเดินไปที่ขอบหมู่บ้าน อยู่คนเดียวครู่หนึ่ง", "\"You're doing so well.\"": "\"นายทำได้ดีมากเลย\"", "\"Keep going.\"": "\"ไปต่อเถอะ\"", "The voice sounded almost like your own.": "เสียงนั้นฟังเกือบเหมือนเสียงของคุณเอง", "Tally shivers, and says nothing.": "แทลลี่สั่น แล้วไม่พูดอะไร", "just one more look at the rankings.": "ขอดูอันดับอีกรอบเดียว", "Grass. Cold grass.": "หญ้า หญ้าเย็นๆ", "You open your eyes in a meadow with no colour in it.": "คุณลืมตาขึ้นกลางทุ่งที่ไม่มีสีเลย", "Everything is gray. Everything except you.": "ทุกอย่างเป็นสีเทา ทุกอย่างยกเว้นคุณ", "…oh!": "…อ๊ะ!", "You're coloured! Nobody's coloured anymore!": "นายมีสี! ไม่มีใครมีสีแล้วนะ!", "I'm Tally. I was folded out of an old grade sheet, I think.": "เราชื่อแทลลี่ ถูกพับมาจากใบให้เกรดเก่าๆ มั้ง", "Welcome to Kardia. It wasn't always this gray.": "ยินดีต้อนรับสู่ Kardia เมื่อก่อนมันไม่ได้เทาขนาดนี้", "The Grader freezes anyone below an A into a flat card.": "Grader แช่แข็งทุกคนที่ได้ต่ำกว่า A ให้กลายเป็นการ์ดแบนๆ", "…your friends are here too. Somewhere.": "…เพื่อนของนายก็อยู่ที่นี่ด้วย ที่ไหนสักแห่ง", "The old wick! From the schoolhouse!": "ไส้ตะเกียงเก่า! จากโรงเรียน!", "Shards… wick… now hold the lamp steady, dear.": "Shard… ไส้ตะเกียง… ทีนี้ถือตะเกียงให้นิ่งๆ นะหลาน", "Three shards. Warm as bread. Bless you.": "Shard สามชิ้น อุ่นเหมือนขนมปัง ขอบใจนะ", "But my lamp has no wick. It burned out the night the gray came.": "แต่ตะเกียงยายไม่มีไส้ มันไหม้หมดคืนที่ความเทามาถึง", "There's a spare in the old schoolhouse, east along the road.": "มีอันสำรองอยู่ที่โรงเรียนเก่า ไปทางตะวันออกตามถนน", "The Witnesses taught there, long ago. Before the Grader.": "พวก Witness เคยสอนที่นั่น นานมาแล้ว ก่อนจะมี Grader", "Mind the storeroom. Something red lives in it now.": "ระวังห้องเก็บของนะ ตอนนี้มีอะไรสีแดงอาศัยอยู่", "A schoolhouse.": "โรงเรียน", "…I don't love schoolhouses. No reason.": "…เราไม่ค่อยชอบโรงเรียน ไม่มีเหตุผลอะไรหรอก", "The schoolhouse is east, at the end of the road.": "โรงเรียนอยู่ทางตะวันออก สุดถนน", "Rest first, if you like.": "พักก่อนก็ได้นะ", "Rest by the lamp?": "พักข้างตะเกียงไหม?", "The schoolhouse. East, end of the big road.": "โรงเรียน ตะวันออก สุดถนนใหญ่", "Wick's waiting. North-west.": "ยายวิกรออยู่ ตะวันตกเฉียงเหนือ", "Not now!": "ไม่ใช่ตอนนี้!", "The road keeps going east.": "ถนนยังไปต่อทางตะวันออก", "Nothing there for us yet.": "ยังไม่มีอะไรให้เราที่นั่น", "A one-room schoolhouse that grew too many rooms.": "โรงเรียนห้องเดียวที่งอกห้องเพิ่มมาเยอะเกินไป", "Forty-nine little desks in the classroom. Most of them gray.": "มีโต๊ะเล็กๆ สี่สิบเก้าตัวในห้องเรียน ส่วนใหญ่เป็นสีเทา", "Forty-nine. I counted. I always count.": "สี่สิบเก้า เรานับแล้ว เรานับเสมอ", "Why does that number feel—": "ทำไมตัวเลขนี้รู้สึก—", "Never mind! Let's look around.": "ช่างเถอะ! ไปดูรอบๆ กัน", "All three shards!": "Shard ครบสามชิ้นแล้ว!", "Back to Wick. North-west of the square.": "กลับไปหายายวิก ตะวันตกเฉียงเหนือของจัตุรัส", "A sheaf of gray wheat ({0}/3). It smells faintly of summer.": "ฟ่อนข้าวสาลีสีเทา ({0}/3) มีกลิ่นหน้าร้อนจางๆ", "A painted window": "หน้าต่างกระจกสี", "A stained window of people sitting in a circle. No front, no back.": "หน้าต่างกระจกสีรูปคนนั่งล้อมวง ไม่มีแถวหน้า ไม่มีแถวหลัง", "Words in the glass: \"WE KEEP NO RECORDS. WE LOOK UNTIL WE SEE.\"": "ตัวอักษรบนกระจก: \"เราไม่จดบันทึก เรามองจนกว่าจะเห็น\"", "Someone has painted a gold frame around it, very carefully, then scratched the gold off.": "มีคนทาสีกรอบทองรอบมันไว้อย่างประณีต แล้วขูดทองออก", "Storeroom door": "ประตูห้องเก็บของ", "Three chalk-shaped keyholes. {0}/3 filled.": "รูกุญแจรูปชอล์กสามรู ใส่แล้ว {0}/3", "The three chalk keys click into place. The door swings open.": "กุญแจชอล์กทั้งสามเข้าล็อก ประตูเปิดออก", "Something inside is scratching. Rhythmic. Like marking.": "ข้างในมีเสียงขีดๆ เป็นจังหวะ เหมือนกำลังตรวจงาน", "You found: the old lamp wick.": "คุณพบ: ไส้ตะเกียงเก่า", "Wrapped around it, a torn page from an attendance book.": "มีกระดาษหน้าหนึ่งที่ฉีกจากสมุดเช็กชื่อพันอยู่รอบๆ", "Attendance page": "หน้าเช็กชื่อ", "Forty-nine names, in a Witness hand.": "ชื่อสี่สิบเก้าชื่อ ด้วยลายมือของ Witness", "Beside each name, no grade. Just a small drawing of their face.": "ข้างชื่อแต่ละคนไม่มีเกรด มีแค่รูปวาดหน้าเล็กๆ", "One line has been written and erased so many times the paper has worn through.": "มีบรรทัดหนึ่งถูกเขียนแล้วลบซ้ำจนกระดาษทะลุ", "We should go. Wick's waiting.": "ไปกันเถอะ ยายวิกรออยู่", "A lunch tin on the shelf": "กล่องข้าวบนชั้น", "Somebody's lunch, left behind decades ago. Still neatly packed.": "ข้าวกล่องของใครสักคน ถูกลืมไว้หลายสิบปี ยังจัดไว้เรียบร้อย", "A note inside: \"eat something, you always forget.\"": "มีโน้ตข้างใน: \"กินอะไรบ้างนะ นายลืมกินตลอด\"", "No name. Just a little paper fox drawn in the corner.": "ไม่มีชื่อ มีแค่รูปจิ้งจอกกระดาษตัวเล็กๆ วาดไว้ที่มุม", "Old Thong the baker": "ลุงทองคนทำขนมปัง", "\"The oven's warm again. Come by tomorrow, first loaf is yours.\"": "\"เตาอุ่นอีกแล้ว พรุ่งนี้แวะมานะ ก้อนแรกเป็นของหลาน\"", "\"Then the Grader said bread was an unremarkable trade.\"": "\"แล้ว Grader ก็บอกว่าการทำขนมปังเป็นอาชีพธรรมดา\"", "\"…I still have a starter in a jar. If I had wheat, I could try.\"": "\"…ลุงยังเก็บหัวเชื้อไว้ในขวดนะ ถ้ามีข้าวสาลี ลุงจะลองดู\"", "\"There's gray wheat growing out in the meadow. Three sheaves would do.\"": "\"มีข้าวสาลีสีเทาขึ้นอยู่ในทุ่ง สามฟ่อนก็พอ\"", "\"{0} sheaves so far. Meadow's west, past the gate.\"": "\"ได้มา {0} ฟ่อนแล้ว ทุ่งอยู่ทางตะวันตก เลยประตูไป\"", "The whole street smells of bread for the first time in years.": "ทั้งถนนหอมกลิ่นขนมปังเป็นครั้งแรกในรอบหลายปี", "\"Here. Three loaves. Don't argue.\"": "\"เอ้า สามก้อน ไม่ต้องเถียง\"", "\"Funny. Nobody graded the bread. Everyone just ate it.\"": "\"ตลกดีนะ ไม่มีใครให้เกรดขนมปัง ทุกคนแค่กินมัน\"", "That's the best thing I've smelled since I was folded.": "นั่นกลิ่นที่ดีที่สุดตั้งแต่เราถูกพับมาเลย", "\"Bread's for everyone. That was always the point.\"": "\"ขนมปังเป็นของทุกคน นั่นแหละคือประเด็นมาตลอด\"", "Miss Lumen": "ครูลูเมน", "\"A classroom is a circle pretending to be rows.\"": "\"ห้องเรียนคือวงกลมที่แกล้งทำเป็นแถว\"", "A faint, chalk-white woman stands at the board. You can see the board through her.": "ผู้หญิงขาวซีดเหมือนชอล์กยืนอยู่หน้ากระดาน มองทะลุตัวเธอเห็นกระดาน", "\"Oh. A visitor. Coloured, even.\"": "\"อ้อ มีคนมาเยี่ยม มีสีด้วย\"", "\"I was the last Witness teacher here. I'm mostly chalk dust now.\"": "\"ฉันเป็นครู Witness คนสุดท้ายที่นี่ ตอนนี้เหลือแต่ฝุ่นชอล์กเป็นส่วนใหญ่\"", "\"The Grader's men seated my class by grade. A at the front, D at the back.\"": "\"คนของ Grader จัดที่นั่งห้องฉันตามเกรด A อยู่หน้า D อยู่หลัง\"", "\"Help me seat three of them properly, and the first chalk key is yours.\"": "\"ช่วยจัดที่นั่งให้สามคนให้ถูก แล้วกุญแจชอล์กอันแรกเป็นของเธอ\"", "\"Nok can't read the board from the back. Her grade is C because she copies notes wrong.\"": "\"นกอ่านกระดานจากข้างหลังไม่เห็น เธอได้ C เพราะจดโน้ตผิด\"", "\"Seats are for what people need, not what they scored.\"": "\"ที่นั่งมีไว้ตามที่คนต้องการ ไม่ใช่ตามคะแนนที่ได้\"", "\"Tan sleeps in class. Grade D. He works the mill until midnight to feed his brothers.\"": "\"ตาลหลับในห้อง เกรด D เขาทำงานโรงสีถึงเที่ยงคืนเพื่อเลี้ยงน้องๆ\"", "\"Look at why someone struggles before you decide what they are.\"": "\"ดูก่อนว่าทำไมใครสักคนถึงลำบาก ก่อนจะตัดสินว่าเขาเป็นคนแบบไหน\"", "\"Pim gets an A on everything. She's always alone at lunch.\"": "\"พิมได้ A ทุกวิชา เธอกินข้าวกลางวันคนเดียวตลอด\"", "\"The best student in the room can be the loneliest one in it.\"": "\"นักเรียนที่เก่งที่สุดในห้อง อาจเป็นคนที่เหงาที่สุดในห้อง\"", "\"Yes.\"": "\"ใช่\"", "\"Hm. That's how the Grader's men would seat them.\"": "\"อืม นั่นคือวิธีที่คนของ Grader จะจัด\"", "\"Try again. Look at the person, not the letter.\"": "\"ลองใหม่ มองที่คน ไม่ใช่ตัวอักษร\"", "\"There. A circle again.\"": "\"นั่นไง กลับเป็นวงกลมอีกครั้ง\"", "She presses a stick of chalk into your hand. It's cold. (Chalk key 1/3)": "เธอกดแท่งชอล์กใส่มือคุณ มันเย็น (กุญแจชอล์ก 1/3)", "\"Your seat used to be right there, you know. Second row.\"": "\"ที่นั่งของเธอเคยอยู่ตรงนั้นนะ แถวที่สอง\"", "\"…No, that can't be right. My memory is chalk. Go on.\"": "\"…ไม่สิ เป็นไปไม่ได้ ความจำฉันเป็นชอล์ก ไปเถอะ\"", "She's confused. Probably.": "เธอคงสับสน มั้ง", "Probably.": "มั้งนะ", "A card propped in the very last seat, half under the desk.": "การ์ดใบหนึ่งพิงอยู่ที่นั่งหลังสุด ครึ่งหนึ่งอยู่ใต้โต๊ะ", "{0}. The seal says \"C−. Unremarkable. Seat 49.\"": "{0} ตราเขียนว่า \"C− ธรรมดา ที่นั่ง 49\"", "The back row. Of course.": "แถวหลัง แน่นอนอยู่แล้ว", "I always came in late. I helped at the market before class, every morning.": "เรามาสายตลอด ต้องช่วยที่บ้านขายของในตลาดก่อนเข้าเรียนทุกเช้า", "Nobody ever asked why. They just wrote \"late\" and moved on.": "ไม่เคยมีใครถามว่าทำไม เขาแค่เขียนว่า \"สาย\" แล้วก็ผ่านไป", "You asked. Sort of. That counts.": "นายถาม ก็ประมาณนั้น นับว่าถามแล้วกัน", "…thanks for pulling me out.": "…ขอบคุณที่ดึงเราออกมา", "Oh, and this was stuck to my desk.": "อ้อ แล้วอันนี้ติดอยู่ที่โต๊ะเรา", "Looks like chalk. Feels like a key. (Chalk key 2/3)": "ดูเหมือนชอล์ก แต่รู้สึกเหมือนกุญแจ (กุญแจชอล์ก 2/3)", "Hall Monitor": "ครูเวร", "A gray figure with an armband and a clipboard.": "ร่างสีเทาติดปลอกแขน ถือคลิปบอร์ด", "\"No running. No colour. No loitering.\"": "\"ห้ามวิ่ง ห้ามมีสี ห้ามเตร็ดเตร่\"", "\"You have no hall pass. You have no GRADE.\"": "\"เธอไม่มีบัตรผ่าน เธอไม่มีเกรด\"", "\"…that is extremely irregular. I must report you.\"": "\"…ผิดระเบียบอย่างร้ายแรง ฉันต้องรายงาน\"", "The Hall Monitor drops his clipboard and stares at it.": "ครูเวรทำคลิปบอร์ดหล่นแล้วจ้องมัน", "Every page is blank, except one line: \"report to the Grader.\"": "ทุกหน้าว่างเปล่า ยกเว้นบรรทัดเดียว: \"รายงานต่อ Grader\"", "He wanders off, confused. He left a chalk key behind. (Chalk key 3/3)": "เขาเดินงงๆ จากไป ทิ้งกุญแจชอล์กไว้ (กุญแจชอล์ก 3/3)", "A huge red pen hangs in the air above a pile of marked papers.": "ปากกาแดงยักษ์ลอยอยู่เหนือกองกระดาษที่ตรวจแล้ว", "Every paper has the same thing written on it, over and over, in red:": "กระดาษทุกแผ่นเขียนข้อความเดียวกันซ้ำๆ ด้วยหมึกแดง:", "\"see me.\"": "\"มาพบครู\"", "That's the red thing Wick meant.": "นั่นแหละของสีแดงที่ยายวิกพูดถึง", "It's… marking. Even with nobody to mark.": "มันกำลัง… ตรวจงาน ทั้งที่ไม่มีใครให้ตรวจ", "The Red Pen clatters to the floor. Its ink runs out in a thin line…": "ปากกาแดงร่วงลงพื้นดังกึก หมึกไหลออกมาเป็นเส้นบางๆ…", "…that runs, very slowly, across the floor towards you. Then stops.": "…ที่ค่อยๆ ไหลข้ามพื้นมาหาคุณ ช้ามาก แล้วก็หยุด", "Ugh. Red ink. I hate red ink.": "แหวะ หมึกแดง เราเกลียดหมึกแดง", "…I don't know why I said that.": "…ไม่รู้ทำไมถึงพูดแบบนั้น", "Salt the trader": "พ่อค้าซอลต์", "\"No coins, no goods.\"": "\"ไม่มีเหรียญ ไม่มีของ\"", "It's past midnight where you are, isn't it?": "ที่ที่นายอยู่เลยเที่ยงคืนแล้วใช่ไหม?", "Go to sleep after this one. …I don't know why I said that.": "เล่นอันนี้จบแล้วไปนอนนะ …ไม่รู้ทำไมถึงพูดแบบนั้น", "Someone on the dock looks like she's about to fall over.": "มีผู้หญิงบนท่าเรือที่ดูเหมือนจะล้ม", "East side, by the cranes.": "ฝั่งตะวันออก ข้างเครน", "Mara said Warehouse 7. South-west, the big door.": "มาร่าบอกว่าโกดัง 7 ตะวันตกเฉียงใต้ ประตูใหญ่", "Something happened at the cranes. Hurry!": "มีเรื่องเกิดขึ้นที่เครน เร็วเข้า!", "The lighthouse. East, past the sand.": "ประภาคาร ทางตะวันออก เลยหาดทรายไป", "The mist is coming in. I… don't love mist.": "หมอกกำลังมา เรา… ไม่ค่อยชอบหมอก", "Let's head back to the square.": "กลับไปที่จัตุรัสกันเถอะ", "We did it. Mostly.": "เราทำได้ ก็ประมาณนั้น", "Ferry master": "นายท่าเรือ", "\"Fares are by worth here.\"": "\"ค่าโดยสารที่นี่คิดตามมูลค่า\"", "\"Yours was… zero. Never seen that before.\"": "\"ของคุณ… ศูนย์ ไม่เคยเห็นมาก่อน\"", "\"Don't look at me like that. The scale said zero.\"": "\"อย่ามองผมแบบนั้น ตาชั่งบอกว่าศูนย์\"", "No tags today. No pay either.": "วันนี้ไม่มีป้าย ไม่มีค่าแรงด้วย", "…I'll figure it out. Thank you for looking at me, not my price.": "…เดี๋ยวฉันหาทางเอง ขอบคุณที่มองฉัน ไม่ใช่มองราคาฉัน", "My tag said 40 coins yesterday. Today it says 0, because I fell.": "เมื่อวานป้ายฉันเขียน 40 เหรียญ วันนี้เขียน 0 เพราะฉันล้ม", "Under the Appraiser you get fed if you work. I hate it. I need it.": "ใต้ Appraiser ถ้าทำงานก็มีกิน ฉันเกลียดมัน แต่ฉันต้องการมัน", "\"That's enough for today. Even the Appraiser lets you rest. Sometimes.\"": "\"วันนี้พอแล้ว ขนาด Appraiser ยังให้พักบ้าง บางครั้ง\"", "TODAY'S PRICES": "ราคาวันนี้", "Fish: 2 coins. Rope: 3 coins. Dockhand (healthy): 40 coins. Dockhand (tired): 12 coins.": "ปลา: 2 เหรียญ เชือก: 3 เหรียญ คนงานท่าเรือ (แข็งแรง): 40 เหรียญ คนงานท่าเรือ (เหนื่อย): 12 เหรียญ", "Someone has written underneath in small letters: \"who prices the Appraiser?\"": "มีคนเขียนตัวเล็กๆ ไว้ข้างใต้: \"ใครตีราคา Appraiser?\"", "\"Price tag says 22. Good day.\"": "\"ป้ายบอก 22 วันนี้ดี\"", "\"I used to sing. Singing doesn't pay.\"": "\"เมื่อก่อนฉันร้องเพลง ร้องเพลงไม่ได้เงิน\"", "\"Coloured folk! Your tag… is blank?\"": "\"คนมีสี! ป้ายของคุณ… ว่างเปล่า?\"", "\"Don't stand still too long. Standing still costs.\"": "\"อย่ายืนนิ่งนานนะ ยืนนิ่งก็เสียเงิน\"", "\"No tag. I keep checking my chest for it.\"": "\"ไม่มีป้าย ฉันยังคลำหน้าอกหามันอยู่เลย\"", "\"We argued over the fish this morning. Nobody knew who goes first.\"": "\"เช้านี้เถียงกันเรื่องปลา ไม่มีใครรู้ว่าใครได้ก่อน\"", "\"Is this better? Ask me tomorrow.\"": "\"แบบนี้ดีกว่าไหม? ถามฉันพรุ่งนี้\"", "\"I sang a little today. Felt strange.\"": "\"วันนี้ฉันร้องเพลงนิดหน่อย รู้สึกแปลกดี\"", "Locked. Somebody must have the key.": "ล็อกอยู่ ต้องมีใครมีกุญแจ", "It's dark in here.": "ข้างในมืดจัง", "Stock. Everything stacked like stock.": "สินค้า ทุกอย่างถูกกองไว้เหมือนสินค้า", "…Is that a card on the shelf?": "…นั่นการ์ดบนชั้นหรือเปล่า?", "The path to the lighthouse is blocked by a crowd at the cranes.": "ทางไปประภาคารถูกฝูงคนที่เครนบังอยู่", "Let's see what happened first.": "ไปดูก่อนว่าเกิดอะไรขึ้น", "A shipping tag hangs from a crate: \"Item: one classmate. Value: 0.\"": "ป้ายขนส่งห้อยจากลัง: \"สินค้า: เพื่อนร่วมชั้นหนึ่งคน มูลค่า: 0\"", "The handwriting is neat. Familiar. You look away.": "ลายมือเรียบร้อย คุ้นเคย คุณเบือนหน้าหนี", "Witness mural": "ภาพจิตรกรรม Witness", "Through the lens, the faceless figure has a face after all.": "ผ่านเลนส์ ร่างที่ไม่มีหน้ากลับมีหน้า", "It is smudged. Only the hands are clear. They are holding a pen, and a small folded paper fox.": "มันเลอะเลือน มีแค่มือที่ชัด มือนั้นถือปากกา กับจิ้งจอกกระดาษพับตัวเล็กๆ", "A faded mural of people. Fishermen, children, an old singer.": "ภาพผู้คนที่ซีดจาง ชาวประมง เด็กๆ นักร้องชรา", "None of them have numbers. None of them have tags.": "ไม่มีใครมีตัวเลข ไม่มีใครมีป้าย", "In the corner, one figure has no face. It is holding a pen.": "ที่มุมภาพ มีร่างหนึ่งไม่มีหน้า มันถือปากกา", "Let's keep going.": "ไปต่อกันเถอะ", "Witness inscription": "จารึกของ Witness", "\"We kept no records.": "\"เราไม่จดบันทึก", "We looked until we saw.": "เรามองจนกว่าจะเห็น", "That was the whole of the law.\"": "นั่นคือกฎทั้งหมดของเรา\"", "Another crate… just… one more…": "อีกลัง… แค่… อีกลังเดียว…", "Mara collapses on the hot planks. Nobody stops working.": "มาร่าล้มลงบนไม้กระดานร้อนๆ ไม่มีใครหยุดทำงาน", "Her price tag flickers: 40 → 12 → 0.": "ป้ายราคาของเธอกะพริบ: 40 → 12 → 0", "Nobody's helping her!": "ไม่มีใครช่วยเธอเลย!", "You know what to do. Right?": "นายรู้ว่าต้องทำอะไร ใช่ไหม?", "…cold. So cold. Why am I in a barrel of ice water?": "…เย็น เย็นมาก ทำไมฉันอยู่ในถังน้ำแข็ง?", "You saved me. Here. The key to Warehouse 7.": "คุณช่วยชีวิตฉันไว้ นี่ กุญแจโกดัง 7", "They took someone in there yesterday. Stacked them like stock.": "เมื่อวานพวกเขาพาใครคนหนึ่งเข้าไปในนั้น กองไว้เหมือนสินค้า", "…you got me cool, at least. Thank you.": "…อย่างน้อยคุณก็ทำให้ฉันเย็นลง ขอบคุณ", "Take this key. Warehouse 7. They took someone in there.": "เอากุญแจนี่ไป โกดัง 7 พวกเขาพาใครคนหนึ่งเข้าไป", "A card shelved between boxes of rope, like inventory.": "การ์ดใบหนึ่งถูกวางบนชั้นระหว่างกล่องเชือก เหมือนสินค้าในคลัง", "{0}. The tag says: \"Output: none. Value: 0.\"": "{0} ป้ายเขียนว่า: \"ผลผลิต: ไม่มี มูลค่า: 0\"", "I kept working. Even after they froze me, I think I kept working.": "เราทำงานต่อไปเรื่อยๆ ขนาดถูกแช่แข็งแล้ว เรายังคิดว่าตัวเองทำงานอยู่", "If I stopped… I'd disappear. That's what it felt like. Every day.": "ถ้าหยุด… เราจะหายไป รู้สึกแบบนั้นทุกวัน", "You stopped and looked at me. That's the first time anyone did that in a while.": "นายหยุดแล้วมองเรา ไม่มีใครทำแบบนั้นมานานแล้ว", "…thanks for getting me out.": "…ขอบคุณที่ช่วยออกมา", "Only four can fight at once. You can change the order in the menu.": "ลงสนามได้ทีละสี่คน เปลี่ยนลำดับได้ในเมนู", "That's four of us now.": "ตอนนี้เรามีสี่คนแล้ว", "You feel lighter as you leave the warehouse. Lighter, and a little paler.": "ตอนเดินออกจากโกดัง คุณรู้สึกตัวเบาขึ้น เบาขึ้น และซีดลงนิดหน่อย", "A crane rope snaps. A crate drops onto a porter's forearm.": "เชือกเครนขาด ลังหล่นทับแขนคนแบกของ", "Someone splints it tight with rope and goes back to work.": "มีคนเอาเชือกมาดามไว้แน่นๆ แล้วกลับไปทำงานต่อ", "It's fine. It's fine. It's… getting worse.": "ไม่เป็นไร ไม่เป็นไร มัน… แย่ลงเรื่อยๆ", "The pressure's gone. I can feel my fingers again.": "แรงตึงหายไปแล้ว ผมรู้สึกนิ้วอีกครั้ง", "The crowd's clearing. The lighthouse path is open, if you want it.": "ฝูงคนเริ่มสลายแล้ว ทางไปประภาคารเปิดแล้วถ้าอยากไป", "They're taking me to the infirmary. Thank you.": "เขาจะพาผมไปห้องพยาบาล ขอบคุณ", "The lighthouse path is clear now.": "ทางไปประภาคารโล่งแล้ว", "Old Lamplighter": "คนจุดตะเกียงชรา", "Look properly, child. That's all the Witnesses ever asked.": "มองให้ดีๆ หนู นั่นคือทั้งหมดที่ Witness เคยขอ", "Footsteps. Coloured footsteps. I can't see well anymore, but I can hear colour.": "เสียงฝีเท้า ฝีเท้ามีสี ตาฉันมองไม่ค่อยเห็นแล้ว แต่ฉันได้ยินสี", "I was a Witness, once. Before the Grader. We kept no records at all.": "ฉันเคยเป็น Witness ก่อนจะมี Grader เราไม่จดบันทึกอะไรเลย", "We just… looked at people until we saw them.": "เราแค่… มองผู้คนจนกว่าจะเห็นพวกเขา", "The Grader said that was too slow. Too messy. And people agreed.": "Grader บอกว่ามันช้าเกินไป ยุ่งเหยิงเกินไป แล้วผู้คนก็เห็นด้วย", "Take this. A Witness lens. It shows what was written and then scratched out.": "เอานี่ไป เลนส์ Witness มันแสดงสิ่งที่เคยเขียนแล้วถูกขูดออก", "Someone is frozen at the top of my tower. Be gentle. They've been waiting a long time.": "มีคนถูกแช่แข็งอยู่บนยอดหอของฉัน ค่อยๆ นะ เขารอมานานแล้ว", "…Your footsteps. I've heard them on these stairs before. Long ago.": "…เสียงฝีเท้าของหนู ฉันเคยได้ยินบนบันไดนี้มาก่อน นานมาแล้ว", "No. My ears are old. Go on.": "ไม่หรอก หูฉันแก่แล้ว ไปเถอะ", "You received: Witness Lens.": "คุณได้รับ: เลนส์ Witness", "At the top of the lighthouse, a card faces the sea.": "บนยอดประภาคาร มีการ์ดใบหนึ่งหันหน้าออกทะเล", "{0}. No tag. No grade. Just turned away.": "{0} ไม่มีป้าย ไม่มีเกรด แค่หันหลังให้", "You.": "นาย", "{0} looks at you for a long time. Not at your face. At your hands.": "{0} มองคุณอยู่นาน ไม่ได้มองหน้า มองที่มือ", "\"You.\"": "\"นาย\"", "\"What did I do?\"": "\"เราทำอะไรผิด?\"", "\"I came to help.\"": "\"เรามาช่วยนะ\"", "I don't know yet. That's the worst part.": "ยังไม่รู้ นั่นแหละที่แย่ที่สุด", "Sure you did.": "ใช่สิ", "I'll come with you. Not because I trust you.": "เราจะไปด้วย ไม่ใช่เพราะไว้ใจนาย", "Because I want to see what you do next.": "แต่เพราะอยากเห็นว่านายจะทำอะไรต่อ", "…they didn't say thank you.": "…เขาไม่ได้พูดขอบคุณ", "Nobody's ever not said thank you before.": "ไม่เคยมีใครไม่พูดขอบคุณมาก่อนเลย", "You look at the scratched-out writing on the lighthouse wall through the Witness lens.": "คุณมองรอยขูดบนผนังประภาคารผ่านเลนส์ Witness", "Under the scratches: a list of names. The newest one is in neat, familiar handwriting.": "ใต้รอยขูด: รายชื่อคน ชื่อล่าสุดเขียนด้วยลายมือที่เรียบร้อยและคุ้นเคย", "The lens fogs over before you can read who wrote it.": "เลนส์ขึ้นฝ้าก่อนที่คุณจะอ่านได้ว่าใครเขียน", "Dusk. The mist rolls in from the sea.": "พลบค่ำ หมอกลอยมาจากทะเล", "A man in a spotless coat stands in the square, reading prices through a jeweller's loupe.": "ชายในเสื้อคลุมไร้รอยเปื้อนยืนกลางจัตุรัส ส่องราคาผ่านแว่นขยายช่างทอง", "Ugh. Mist.": "แหวะ หมอก", "My tail feels… damp.": "หางเรารู้สึก… ชื้นๆ", "For a moment the red ink on Tally's tail runs, and a letter shows underneath.": "ชั่วขณะหนึ่ง หมึกแดงบนหางแทลลี่ไหลเยิ้ม และมีตัวอักษรโผล่ขึ้นมาข้างใต้", "Tally curls its tail away before you can see it.": "แทลลี่ม้วนหางหนีก่อนที่คุณจะเห็น", "It's nothing! Just ink.": "ไม่มีอะไร! แค่หมึก", "The Appraiser's in the square. Let's go.": "Appraiser อยู่ที่จัตุรัส ไปกันเถอะ", "\"Ah. The famous coloured one.\"": "\"อา คนมีสีผู้โด่งดัง\"", "\"Let me see…\"": "\"ขอดูหน่อย…\"", "He lifts the loupe to your face. The numbers inside it spin, and spin, and land on nothing.": "เขายกแว่นขยายขึ้นส่องหน้าคุณ ตัวเลขข้างในหมุน หมุน แล้วหยุดที่ความว่างเปล่า", "\"…Blank. How curious. How very expensive.\"": "\"…ว่างเปล่า น่าสนใจ แพงมากทีเดียว\"", "\"Your companions, however, I can price at a glance.\"": "\"แต่พวกพ้องของเจ้า ข้าตีราคาได้ในพริบตา\"", "\"Strange. My ledgers are written in ink the exact shade of your—\"": "\"แปลก บัญชีของข้าเขียนด้วยหมึกสีเดียวกับ—\"", "He stops. Smiles. Says nothing else about it.": "เขาหยุด ยิ้ม แล้วไม่พูดถึงมันอีก", "\"…Fine. Fine. A poor investment on my part.\"": "\"…ก็ได้ ก็ได้ การลงทุนที่แย่ของข้า\"", "\"But think, coloured one. I gave them certainty. A number tells you where you stand.\"": "\"แต่ลองคิดดู คนมีสี ข้าให้ความแน่นอนกับพวกเขา ตัวเลขบอกว่าเจ้ายืนอยู่ตรงไหน\"", "\"What will you give them instead?\"": "\"แล้วเจ้าจะให้อะไรพวกเขาแทน?\"", "\"Here. Any price. Name it. For that blank crest of yours.\"": "\"เอาสิ ราคาเท่าไรก็ได้ บอกมา แลกกับตราว่างเปล่าของเจ้า\"", "\"Any price.\"": "\"ราคาเท่าไรก็ได้\"", "\"It's not for sale.\"": "\"ไม่ขาย\"", "…(hide your hand)": "…(ซ่อนมือ)", "\"Everything is for sale. You'll see.\"": "\"ทุกอย่างขายได้ เดี๋ยวเจ้าก็รู้\"", "\"Shy. That's new.\"": "\"ขี้อาย ใหม่ดีนี่\"", "He dissolves into a shower of coins that roll into the sea.": "เขาสลายเป็นสายฝนเหรียญที่กลิ้งลงทะเล", "Morning. The price tags are gone.": "เช้าแล้ว ป้ายราคาหายไปหมด", "For an hour, everyone just stands there.": "ทุกคนยืนเฉยๆ อยู่เป็นชั่วโมง", "Then the arguing starts.": "แล้วการเถียงกันก็เริ่มขึ้น", "\"Who gets the last crates? Under the Appraiser the highest tag went first!\"": "\"ใครได้ลังสุดท้าย? สมัย Appraiser ป้ายแพงสุดได้ก่อน!\"", "They're going to fight. No rules left to stop them.": "พวกเขาจะตีกัน ไม่มีกฎเหลือไว้หยุดแล้ว", "We can't hit this one. We have to listen.": "อันนี้ตีไม่ได้ ต้องฟัง", "Mara: \"I don't need the most. I need enough for two kids.\"": "มาร่า: \"ฉันไม่ต้องการมากที่สุด ฉันต้องการแค่พอเลี้ยงลูกสองคน\"", "Dockhand: \"I earned the most yesterday. Doesn't that count anymore?\"": "คนงานท่าเรือ: \"เมื่อวานฉันหาได้มากที่สุด มันไม่นับแล้วเหรอ?\"", "Fishmonger: \"I caught it. But I can't eat forty crates.\"": "แม่ค้าปลา: \"ฉันจับมาเอง แต่ฉันกินสี่สิบลังไม่หมดหรอก\"", "It takes a long time. People shout. But one by one, they say what they actually need, and it mostly fits.": "มันใช้เวลานาน ผู้คนตะโกน แต่ทีละคน พวกเขาบอกสิ่งที่ต้องการจริงๆ และมันก็พอดีเกือบหมด", "The crowd calms quickly. It sounds exactly like the old rule. Some faces fall.": "ฝูงชนสงบลงเร็ว มันฟังเหมือนกฎเก่าเป๊ะ บางคนหน้าเสีย", "The lottery is fair, and nobody likes it. But nobody fights.": "การจับฉลากยุติธรรม และไม่มีใครชอบ แต่ไม่มีใครตีกัน", "The crates go out. Nobody is happy. Nobody is hurt.": "ลังถูกแจกออกไป ไม่มีใครมีความสุข ไม่มีใครเจ็บ", "That was harder than the boss.": "อันนั้นยากกว่าบอสอีก", "…Was it better than the tags? I honestly don't know.": "…มันดีกว่าป้ายราคาไหม? บอกตรงๆ เราไม่รู้", "The ferry dock, when you're ready.": "ท่าเรือข้ามฟาก เมื่อพร้อมแล้ว", "Old porter": "คนแบกของชรา", "Please. Put the tag back on me.": "ได้โปรด ติดป้ายกลับให้ฉันที", "Forty years I had a number. At least I knew I mattered.": "สี่สิบปีที่ฉันมีตัวเลข อย่างน้อยฉันก็รู้ว่าตัวเองมีค่า", "You have that blank crest. They say it can stamp. Just one tag. For me.": "เธอมีตราว่างเปล่านั่น เขาว่ามันประทับได้ ป้ายเดียวก็พอ สำหรับฉัน", "Stamp a tag for him?": "ประทับป้ายให้เขาไหม?", "\"You mattered before the number.\"": "\"ลุงมีค่าตั้งแต่ก่อนจะมีตัวเลขแล้ว\"", "(Quietly stamp a tag with the crest)": "(แอบประทับป้ายด้วยตรา)", "The crest is warm. The stamp comes easily. Too easily.": "ตราอุ่นขึ้น การประทับง่ายดาย ง่ายเกินไป", "\"Value: 35.\" The old man smiles and goes back to his stall, calm.": "\"มูลค่า: 35\" ชายชรายิ้มแล้วกลับไปที่แผงอย่างสงบ", "Tally doesn't say anything for a while.": "แทลลี่ไม่พูดอะไรอยู่พักหนึ่ง", "Maybe. I'll have to find out what I am without it.": "อาจจะนะ ฉันคงต้องหาว่าตัวเองเป็นอะไรเมื่อไม่มีมัน", "That's frightening, at my age.": "น่ากลัวนะ ในวัยนี้", "The ferry horn sounds. The next stop: inland, where the towers are.": "แตรเรือข้ามฟากดังขึ้น ป้ายต่อไป: ในแผ่นดิน ที่ที่มีหอคอย", "\"Look how much you've earned.\"": "\"ดูสิ นายหามาได้ตั้งเท่าไร\"", "The voice sounded almost like your own. Again.": "เสียงนั้นฟังเกือบเหมือนเสียงของคุณเอง อีกแล้ว", "Tally counts the waves under the pier. Out loud. It doesn't stop until you leave.": "แทลลี่นับคลื่นใต้สะพานท่าเรือ ออกเสียงดัง และไม่หยุดจนคุณเดินจากไป", "The ferry bumps against a gray pier.": "เรือข้ามฟากชนเบาๆ กับสะพานท่าเรือสีเทา", "Gulls with coins in their beaks circle overhead.": "นกนางนวลคาบเหรียญบินวนอยู่เหนือหัว", "Everyone on the dock wears a little tag. Not a grade. A price.": "ทุกคนบนท่าเรือติดป้ายเล็กๆ ไม่ใช่เกรด แต่เป็นราคา", "\"Fares are by worth here. Let me check yours.\"": "\"ค่าโดยสารที่นี่คิดตามมูลค่า ขอเช็กของคุณหน่อย\"", "\"…Zero? The scale says zero. Free ride, I suppose.\"": "\"…ศูนย์? ตาชั่งบอกว่าศูนย์ งั้นนั่งฟรีแล้วกัน\"", "Port of Coins. Nobody gets graded here.": "Port of Coins ที่นี่ไม่มีใครถูกให้เกรด", "They get priced. Every single day.": "พวกเขาถูกตีราคา ทุกวัน", "People who earn nothing… fade.": "คนที่หาเงินไม่ได้… จะจางหายไป", "Bram the stallkeeper": "แบรมคนขายของ", "\"Short. Come back.\"": "\"ขาด ไว้มาใหม่\"", "Somebody collapsed by the study benches. East side.": "มีคนล้มอยู่แถวม้านั่งอ่านหนังสือ ฝั่งตะวันออก", "The lamps here… someone's been lighting them. Look around the west houses.": "ตะเกียงแถวนี้… มีคนจุดมันอยู่ ลองดูแถวบ้านฝั่งตะวันตก", "The gate guard won't let anyone under Rank 10 in.": "ยามประตูไม่ให้ใครที่อันดับต่ำกว่า 10 เข้า", "That old ruin to the north-west. Your Witness lens. Try it.": "ซากปรักหักพังทางตะวันตกเฉียงเหนือ เลนส์ Witness ของนาย ลองดูสิ", "Up the tower. I'll count the stairs.": "ขึ้นหอคอยกัน เราจะนับขั้นบันไดเอง", "…It's late for you, isn't it. One floor, then sleep. Deal?": "…ดึกแล้วสำหรับนายใช่ไหม ชั้นเดียวแล้วไปนอน ตกลงนะ?", "All of them.": "ทุกขั้นเลย", "Gate warden": "ยามประตู", "\"The Tower admits the Top Ten. Your rank?\"": "\"หอคอยรับเฉพาะสิบอันดับแรก อันดับของเจ้า?\"", "\"…Your badge is blank. A blank is not a rank.\"": "\"…ป้ายของเจ้าว่างเปล่า ความว่างเปล่าไม่ใช่อันดับ\"", "\"Away with you.\"": "\"ไปให้พ้น\"", "The Laureate Board": "Laureate Board", "TEN NAMES IN GOLD. Under them, nothing. Everyone else is a number.": "สิบชื่อสีทอง ข้างใต้ไม่มีอะไรเลย ทุกคนที่เหลือเป็นแค่ตัวเลข", "Above Rank 1 there is one more slot. Rank 0.": "เหนืออันดับ 1 ยังมีอีกช่องหนึ่ง อันดับ 0", "It is blank, and shaped exactly like the crest on your hand.": "มันว่างเปล่า และมีรูปร่างเหมือนตราบนมือคุณเป๊ะ", "Rank zero isn't a real rank. Let's go.": "อันดับศูนย์ไม่ใช่อันดับจริงหรอก ไปกันเถอะ", "I ate breakfast. All of it. Rin made me.": "ผมกินข้าวเช้าแล้ว หมดจาน Rin บังคับ", "Nobody's told me my rank today. I keep waiting for it.": "วันนี้ยังไม่มีใครบอกอันดับผมเลย ผมรออยู่ตลอด", "Rank 4 isn't allowed to rest. If I slip to 11, I'm out of the tower.": "อันดับ 4 ไม่มีสิทธิ์พัก ถ้าตกไป 11 ผมต้องออกจากหอคอย", "…You don't have a rank and you look fine. How?": "…คุณไม่มีอันดับ แต่ดูสบายดี ทำได้ไง?", "\"I'm #1,204. My dad was #1,190. We don't talk about it.\"": "\"ฉันอันดับ 1,204 พ่อฉัน 1,190 เราไม่คุยเรื่องนี้กัน\"", "\"The top ten live up there. They wave sometimes. Nobody waves back.\"": "\"สิบอันดับแรกอยู่ข้างบนนั่น บางทีก็โบกมือ ไม่มีใครโบกตอบ\"", "\"You don't have a number? Lucky. Or cursed.\"": "\"คุณไม่มีตัวเลขเหรอ? โชคดี หรือไม่ก็โชคร้าย\"", "\"Somebody keeps lighting our lamps. Nobody knows who. Nobody thought to ask.\"": "\"มีคนคอยจุดตะเกียงให้เรา ไม่มีใครรู้ว่าใคร ไม่มีใครคิดจะถาม\"", "Lower Ring": "Lower Ring", "\"They took the board down. I keep looking at where it was.\"": "\"เขาเอาบอร์ดลงแล้ว ฉันยังมองไปตรงที่มันเคยอยู่\"", "\"My kid asked what rank she was. I said: 'mine.'\"": "\"ลูกสาวถามว่าตัวเองอันดับเท่าไร ฉันบอกว่า 'ของแม่'\"", "\"Someone waved from the tower. I waved back.\"": "\"มีคนโบกมือจากหอคอย ฉันโบกตอบ\"", "\"We found out who lit the lamps. We said thank you. Took us long enough.\"": "\"เรารู้แล้วว่าใครจุดตะเกียง เราพูดขอบคุณแล้ว ใช้เวลานานเหมือนกัน\"", "A servants' stair, hidden for a hundred years, lets out inside the Tower.": "บันไดคนรับใช้ที่ถูกซ่อนไว้ร้อยปี พาเข้ามาข้างในหอคอย", "Marble. Gold trim. And very, very quiet. Everyone here is studying.": "หินอ่อน ขอบทอง และเงียบมาก มากๆ ทุกคนที่นี่กำลังอ่านหนังสือ", "One. Two. Three…": "หนึ่ง สอง สาม…", "I'm counting the stairs. Don't mind me.": "เรานับขั้นบันไดอยู่ ไม่ต้องสนใจ", "Rank 10": "อันดับ 10", "\"I'm tenth. Tenth is the worst. One slip and I'm nobody.\"": "\"ฉันที่สิบ ที่สิบแย่ที่สุด พลาดนิดเดียวก็ไม่เป็นใครเลย\"", "Rank 8": "อันดับ 8", "\"I haven't talked to my sister in a year. She's rank 3,000-something. It would look bad.\"": "\"ฉันไม่ได้คุยกับน้องสาวมาปีนึงแล้ว น้องอันดับสามพันกว่า มันจะดูไม่ดี\"", "Rank 6": "อันดับ 6", "\"Do you know what Rank 1 is like? Nobody does. Nobody's ever talked to them.\"": "\"รู้ไหมว่าอันดับ 1 เป็นยังไง? ไม่มีใครรู้ ไม่เคยมีใครคุยด้วย\"", "Rank 3": "อันดับ 3", "\"I used to paint. Painting doesn't rank.\"": "\"เมื่อก่อนฉันวาดรูป การวาดรูปไม่มีอันดับ\"", "\"I slept eight hours. I feel like a criminal.\"": "\"ฉันนอนแปดชั่วโมง รู้สึกเหมือนเป็นอาชญากร\"", "\"I wrote to my sister. She wrote back.\"": "\"ฉันเขียนจดหมายถึงน้องสาว น้องตอบกลับมา\"", "\"Rank 1 says hello. Actually says it. Out loud.\"": "\"อันดับ 1 ฝากสวัสดี พูดออกมาจริงๆ ด้วย\"", "\"I found my old brushes.\"": "\"ฉันเจอพู่กันเก่าแล้ว\"", "I'm okay. Sitting down. Inhaler in my pocket where I can reach it.": "ฉันโอเค นั่งอยู่ ยาพ่นอยู่ในกระเป๋าหยิบถึง", "I ran because I was afraid of losing my rank. Over stairs. Wow.": "ฉันวิ่งเพราะกลัวเสียอันดับ เพราะบันได ว้าว", "The wall looks thinner here.": "ผนังตรงนี้ดูบางกว่า", "Through the Witness lens, the wall is only paint. You step through.": "ผ่านเลนส์ Witness ผนังเป็นแค่สีทา คุณเดินทะลุเข้าไป", "Another painted wall. Behind it, a tiny Witness study with a mural.": "ผนังทาสีอีกอัน ข้างหลังเป็นห้องอ่านหนังสือเล็กๆ ของ Witness พร้อมภาพจิตรกรรม", "Ten faces in a row, all different heights. No numbers.": "หน้าสิบหน้าเรียงกัน สูงไม่เท่ากัน ไม่มีตัวเลข", "Under it: \"the tallest tree in the forest cannot see the forest.\"": "ข้างใต้เขียนว่า: \"ต้นไม้ที่สูงที่สุดในป่า มองไม่เห็นป่า\"", "Wait. Something's happening on the balcony. East side.": "เดี๋ยว มีอะไรเกิดขึ้นที่ระเบียง ฝั่งตะวันออก", "The Laurel Hall. Gold on every surface.": "Laurel Hall ทองทุกพื้นผิว", "At the far end, on a pedestal, a card frozen not in gray but in gold.": "สุดห้อง บนแท่น มีการ์ดใบหนึ่งถูกแช่แข็ง ไม่ใช่สีเทา แต่เป็นสีทอง", "Not yet.": "ยังก่อน", "The board. On the left wall.": "บอร์ด ที่ผนังซ้าย", "The card on the pedestal.": "การ์ดบนแท่น", "Back down. All the way down.": "ลงไปข้างล่าง ลงไปจนสุด", "Every stair. I counted them all. It's 1,204. Like that man's number.": "ทุกขั้น เรานับครบแล้ว 1,204 ขั้น เท่ากับตัวเลขของผู้ชายคนนั้น", "A student in a gold sash is slumped over a book on the bench, sweating, mumbling page numbers.": "นักเรียนสวมสายสะพายทองฟุบอยู่บนหนังสือที่ม้านั่ง เหงื่อออก พึมพำเลขหน้า", "That's a Rank 4 badge. Why is he down here?": "นั่นป้ายอันดับ 4 ทำไมมาอยู่ข้างล่าง?", "He's shaking. Help him!": "เขาตัวสั่น ช่วยเขา!", "…sugar. You checked my sugar first. Smart.": "…น้ำตาล คุณเช็กน้ำตาลผมก่อน ฉลาดมาก", "I skipped dinner to study. Rank 4 doesn't get to eat if Rank 5 is still reading.": "ผมงดมื้อเย็นเพื่ออ่านหนังสือ อันดับ 4 ไม่ได้กินถ้าอันดับ 5 ยังอ่านอยู่", "Thank you. Really.": "ขอบคุณ จริงๆ", "…I feel better. What happened?": "…รู้สึกดีขึ้น เกิดอะไรขึ้น?", "I skipped dinner. Again. Thank you.": "ผมงดมื้อเย็น อีกแล้ว ขอบคุณ", "You want to get into the tower? The gate warden won't budge.": "อยากเข้าหอคอยเหรอ? ยามประตูไม่ยอมแน่", "But there's an old Witness stair. North-west ruin. Nobody can find the door.": "แต่มีบันไดเก่าของ Witness ซากปรักทางตะวันตกเฉียงเหนือ ไม่มีใครหาประตูเจอ", "Between two houses, a card leans against a lamp post. The lamp is lit.": "ระหว่างบ้านสองหลัง การ์ดใบหนึ่งพิงเสาตะเกียงไว้ ตะเกียงจุดอยู่", "Every lamp on this street is lit. Someone has been doing this every night.": "ตะเกียงทุกดวงบนถนนนี้จุดอยู่ มีคนทำแบบนี้ทุกคืน", "{0}. Their badge says #3,511.": "{0} ป้ายเขียนว่า #3,511", "There's still a little oil on their fingers.": "นิ้วยังมีน้ำมันติดอยู่นิดหน่อย", "…the lamps. Did I miss a night?": "…ตะเกียง เราพลาดไปคืนนึงหรือเปล่า?", "Nobody asked me to. It's just that the old lady at the end of the row can't see well after dark.": "ไม่มีใครขอให้ทำ แค่ยายท้ายซอยมองไม่ค่อยเห็นตอนมืด", "You noticed the lamps. Most people only notice when they're out.": "นายสังเกตเห็นตะเกียง คนส่วนใหญ่สังเกตแค่ตอนที่มันดับ", "Thanks for… whatever this is.": "ขอบคุณสำหรับ… อะไรก็ตามที่เกิดขึ้น", "They never once mentioned their number. I like that.": "เขาไม่พูดถึงตัวเลขของตัวเองเลยสักครั้ง เราชอบนะ", "A crumbling ruin wall. It hums, faintly.": "กำแพงซากปรักที่ผุพัง มีเสียงหึ่งๆ แผ่วๆ", "Your pocket feels heavy. The Witness lens from the lighthouse. You almost forgot it.": "กระเป๋ารู้สึกหนัก เลนส์ Witness จากประภาคาร คุณเกือบลืมไปแล้ว", "Through the Witness lens, the wall is only a painting of a wall.": "ผ่านเลนส์ Witness กำแพงเป็นแค่ภาพวาดของกำแพง", "Behind it: a narrow stair, going up and up.": "ข้างหลังคือบันไดแคบๆ ขึ้นไปเรื่อยๆ", "A secret stair for people without a rank.": "บันไดลับสำหรับคนที่ไม่มีอันดับ", "The Witnesses thought of everything.": "พวก Witness คิดไว้หมดแล้ว", "A runner in a gold sash is doubled over on the landing, wheezing, chalk dust everywhere.": "นักวิ่งสวมสายสะพายทองก้มตัวงออยู่บนชานพัก หายใจวี้ด ฝุ่นชอล์กเต็มไปหมด", "She tries to say something and only gets one word out: \"…rank.\"": "เธอพยายามพูดแต่ได้แค่คำเดียว: \"…อันดับ\"", "…I can breathe. Okay. Okay.": "…หายใจได้แล้ว โอเค โอเค", "I ran up because the Laureate re-ranks at noon and I was late.": "ฉันวิ่งขึ้นมาเพราะ Laureate จัดอันดับใหม่ตอนเที่ยง แล้วฉันสาย", "That's stupid, right? Almost dying for a number.": "โง่ใช่ไหม เกือบตายเพราะตัวเลข", "Thank you. I'm… okay now. I think.": "ขอบคุณ ฉัน… โอเคแล้ว มั้ง", "I just didn't want to lose my rank.": "ฉันแค่ไม่อยากเสียอันดับ", "The balcony on this floor looks over the whole Lower Ring.": "ระเบียงชั้นนี้มองเห็น Lower Ring ทั้งหมด", "We're not supposed to look down. Go look.": "เราไม่ควรมองลงไป ไปดูสิ", "On the balcony, it starts to rain. Real rain, cold and loud.": "บนระเบียง ฝนเริ่มตก ฝนจริงๆ เย็นและดัง", "Down below, every lamp in the Lower Ring is lit.": "ข้างล่าง ตะเกียงทุกดวงใน Lower Ring จุดอยู่", "Rain. Great. I'm paper, you know.": "ฝน เยี่ยมเลย เราเป็นกระดาษนะ", "Seven, eight, nine…": "เจ็ด แปด เก้า…", "I'm counting raindrops. It helps.": "เรานับเม็ดฝนอยู่ มันช่วยได้", "The rain runs down Tally's tail. The red ink blurs.": "ฝนไหลลงหางแทลลี่ หมึกแดงเลือนราง", "Under it, for a second, you see letters. More this time. Handwriting.": "ใต้หมึก ชั่ววินาทีหนึ่ง คุณเห็นตัวอักษร คราวนี้มากขึ้น เป็นลายมือ", "Neat. Careful. Very familiar.": "เรียบร้อย ประณีต คุ้นเคยมาก", "DON'T LOOK!": "อย่ามอง!", "Sorry. Sorry. I didn't mean to shout.": "ขอโทษ ขอโทษ ไม่ได้ตั้งใจตะโกน", "It's nothing. Just ink.": "ไม่มีอะไร แค่หมึก", "Tally walks a few steps behind you for the rest of the climb.": "แทลลี่เดินตามหลังคุณไม่กี่ก้าวตลอดทางที่เหลือ", "…You've been reading the red ink. All of it. Haven't you?": "…นายอ่านหมึกแดงแล้ว ทั้งหมด ใช่ไหม?", "Don't tell me what it says. Please.": "อย่าบอกเรานะว่ามันเขียนว่าอะไร ขอร้อง", "…Hey. Out there. Not you, the one holding the phone.": "…นี่ ตรงนั้นน่ะ ไม่ใช่นาย คนที่ถือโทรศัพท์อยู่", "You've been climbing a long time. Stretch your thumbs.": "เล่นปีนมานานแล้วนะ ยืดนิ้วโป้งหน่อย", "Okay. Back in character.": "โอเค กลับเข้าบทแล้ว", "A gilded statue with a laurel crown turns its head. Slowly. Like a judge.": "รูปปั้นปิดทองสวมมงกุฎใบลอเรลหันหัวมา ช้าๆ เหมือนผู้พิพากษา", "\"Visitors. Unranked.\"": "\"ผู้มาเยือน ไร้อันดับ\"", "\"Do you know what I do? I find the best, and I let the world look only at them.\"": "\"รู้ไหมว่าข้าทำอะไร? ข้าหาคนที่ดีที่สุด แล้วให้โลกมองแค่พวกเขา\"", "\"It is very efficient. Nobody wastes time looking at the rest.\"": "\"มีประสิทธิภาพมาก ไม่มีใครเสียเวลามองคนที่เหลือ\"", "\"And you. Blank badge. I cannot rank you.\"": "\"และเจ้า ป้ายว่างเปล่า ข้าจัดอันดับเจ้าไม่ได้\"", "\"…Strange. I feel I should stand up when you enter. I do not know why.\"": "\"…แปลก ข้ารู้สึกว่าควรลุกขึ้นยืนตอนเจ้าเข้ามา ข้าไม่รู้ว่าทำไม\"", "\"…You fought as a group. All of you. Even the ones I didn't look at.\"": "\"…เจ้าสู้กันเป็นกลุ่ม ทุกคน แม้แต่คนที่ข้าไม่เคยมอง\"", "\"That should not work.\"": "\"มันไม่ควรได้ผล\"", "\"I only ever looked where I was told to look. At the top.\"": "\"ข้ามองแค่ที่ที่ถูกสั่งให้มอง ที่ข้างบนสุด\"", "\"Look behind me, then. If you're so clever.\"": "\"งั้นมองข้างหลังข้าสิ ถ้าฉลาดนัก\"", "The Laureate cracks down the middle and becomes ten gold medals, which roll away under the pillars.": "The Laureate แตกกลางออกเป็นเหรียญทองสิบเหรียญ กลิ้งหายไปใต้เสา", "Gold card": "การ์ดทอง", "A card frozen in gold. Not dull gray: brilliant, polished, untouchable.": "การ์ดถูกแช่แข็งในทอง ไม่ใช่เทาหม่น แต่เงาวับ ขัดมัน แตะต้องไม่ได้", "{0}. The plaque says: RANK 1. EXEMPLARY. NO FURTHER COMMENT REQUIRED.": "{0} ป้ายเขียนว่า: อันดับ 1 ยอดเยี่ยม ไม่ต้องมีความเห็นเพิ่มเติม", "Gold is still frozen.": "ทองก็ยังแช่แข็งอยู่ดี", "Same as gray. Just shinier.": "เหมือนสีเทา แค่เงากว่า", "What did you always assume about {0}?": "คุณคิดเอาเองเสมอว่า {0} เป็นยังไง?", "\"They're fine. They're always fine.\"": "\"เขาโอเค เขาโอเคตลอด\"", "\"They didn't need anyone.\"": "\"เขาไม่ต้องการใคร\"", "\"I never thought about it.\"": "\"ไม่เคยคิดถึงเลย\"", "Everyone looked at my number. Every single day.": "ทุกคนมองตัวเลขของเรา ทุกวัน", "Nobody looked at me. Not once.": "ไม่มีใครมองตัวเรา ไม่เคยเลยสักครั้ง", "I ate lunch alone for three years. People thought I wanted to. That I was \"focused\".": "เรากินข้าวกลางวันคนเดียวมาสามปี คนคิดว่าเราอยากอยู่คนเดียว ว่าเรา \"โฟกัส\"", "\"Fine.\" Yeah. I was always \"fine\". That was the problem.": "\"โอเค\" ใช่ เรา \"โอเค\" ตลอด นั่นแหละปัญหา", "I needed people. I just didn't know how to ask from up here.": "เราต้องการคนอื่น แค่ไม่รู้ว่าจะขอยังไงจากบนนี้", "…Nobody thought about it. That's honest, at least.": "…ไม่มีใครคิดถึงเลย อย่างน้อยก็ซื่อตรงดี", "You came all the way up here. For me. Not for the rank.": "นายขึ้นมาถึงนี่ เพื่อเรา ไม่ใช่เพื่ออันดับ", "Thanks. I mean it. Even if it took a while.": "ขอบคุณนะ พูดจริง ถึงจะใช้เวลานานไปหน่อย", "…You know, you used to sit next to me. Second row.": "…รู้ไหม นายเคยนั่งข้างเรา แถวที่สอง", "Didn't you?": "ใช่ไหม?", "You don't remember a second row. You don't remember a lot of things, now that you think about it.": "คุณจำแถวที่สองไม่ได้ คุณจำอะไรไม่ได้หลายอย่าง พอคิดดูแล้ว", "…Second row. That's what the chalk lady said too.": "…แถวที่สอง ครูผีชอล์กก็พูดแบบนี้", "Funny.": "ตลกดี", "The Laurel Board": "Laurel Board", "The original board. Ten names in gold leaf, taller than a house.": "บอร์ดต้นฉบับ สิบชื่อในแผ่นทอง สูงกว่าบ้าน", "The Lower Ring's copy is just a shadow of this one.": "ของ Lower Ring เป็นแค่เงาของอันนี้", "If we leave it, they'll make a new Laureate by Tuesday.": "ถ้าปล่อยไว้ เขาจะตั้ง Laureate คนใหม่ภายในวันอังคาร", "If we break it… nobody will know who's best at anything.": "ถ้าทุบทิ้ง… จะไม่มีใครรู้ว่าใครเก่งที่สุดในอะไรเลย", "Is that bad? I don't know. You decide.": "แบบนั้นแย่ไหม? เราไม่รู้ นายตัดสินใจเถอะ", "The board comes down in a shower of gold leaf. For a moment it is quiet. Then Rank 3 laughs, a real laugh, and can't stop.": "บอร์ดพังลงเป็นฝนแผ่นทอง เงียบไปครู่หนึ่ง แล้วอันดับ 3 ก็หัวเราะ หัวเราะจริงๆ และหยุดไม่ได้", "It takes all night. Thousands of names, in every handwriting, crowding the gold ones until nobody can tell where the top was.": "ใช้เวลาทั้งคืน ชื่อนับพัน ทุกลายมือ เบียดชื่อสีทองจนไม่มีใครบอกได้ว่าข้างบนสุดอยู่ตรงไหน", "You scrape the blank Rank 0 slot off the board. It comes away too easily, like it wanted to.": "คุณขูดช่องอันดับ 0 ที่ว่างเปล่าออกจากบอร์ด มันหลุดออกมาง่ายเกินไป เหมือนมันอยากหลุด", "The top ten stay at the top. Some of them look relieved. Some of them look trapped.": "สิบอันดับแรกยังอยู่ข้างบน บางคนดูโล่งใจ บางคนดูติดกับ", "Not everyone is happy. Juno panics: \"How will I know if I'm doing well?\"": "ไม่ใช่ทุกคนที่มีความสุข จูโนตื่นตระหนก: \"แล้วผมจะรู้ได้ไงว่าทำดีอยู่?\"", "Rin answers him before you can: \"Ask someone. Out loud.\"": "Rin ตอบเขาก่อนคุณ: \"ถามใครสักคนสิ พูดออกมา\"", "Down we go. The Lower Ring should hear about this.": "ลงไปกันเถอะ Lower Ring ควรได้ยินเรื่องนี้", "And I'm… I'm fine. Totally fine.": "แล้วเรา… เราโอเค โอเคมากเลย", "The Lower Ring is out in the street. Someone has hung paper lanterns from the lamp posts.": "Lower Ring ออกมาเต็มถนน มีคนแขวนโคมกระดาษไว้ที่เสาตะเกียง", "Nobody is wearing a number.": "ไม่มีใครติดตัวเลข", "Tally sits by the last lamp, tail tucked under its body so you can't see the ink.": "แทลลี่นั่งข้างตะเกียงดวงสุดท้าย ซุกหางไว้ใต้ตัวไม่ให้คุณเห็นหมึก", "It doesn't count anything. That's how you know something is wrong.": "มันไม่นับอะไรเลย นั่นแหละที่ทำให้รู้ว่ามีอะไรผิดปกติ", "\"You were always the best of them.\"": "\"นายเป็นคนที่เก่งที่สุดในหมู่พวกเขาเสมอ\"", "This time the voice was not almost like yours.": "คราวนี้เสียงนั้นไม่ได้ \"เกือบเหมือน\" เสียงของคุณ", "It was yours.": "มันคือเสียงของคุณ", "…Did you hear something?": "…ได้ยินอะไรไหม?", "No? Me neither.": "ไม่เหรอ? เราก็ไม่ได้ยิน", "Let's go. The road south goes to the Even Fields.": "ไปกันเถอะ ถนนทางใต้ไปถึง Even Fields", "We share the crates by need now. It is slow. People shout.": "ตอนนี้เราแบ่งลังตามที่แต่ละบ้านต้องใช้ มันช้า ผู้คนตะโกน", "Yesterday old Hal said out loud what he needed, for the first time in his life.": "เมื่อวานลุงฮาลพูดออกมาดังๆ ว่าต้องการอะไร เป็นครั้งแรกในชีวิต", "Nobody laughed.": "ไม่มีใครหัวเราะ", "We went back to the old way. Hardest worker eats first.": "เรากลับไปใช้วิธีเดิม คนทำงานหนักสุดได้กินก่อน", "It is calm. Calm like before.": "มันสงบ สงบเหมือนเมื่อก่อน", "I can't tell anymore if that's good.": "ฉันบอกไม่ได้แล้วว่ามันดีหรือเปล่า", "We draw lots for the crates now.": "ตอนนี้เราจับฉลากแบ่งลัง", "Nobody fights. Nobody is happy. The children like the drawing part.": "ไม่มีใครตีกัน ไม่มีใครมีความสุข เด็กๆ ชอบตอนจับฉลาก", "Inland, the road ends at a white tower so tall it disappears into the clouds.": "ในแผ่นดิน ถนนไปสิ้นสุดที่หอคอยสีขาวสูงจนหายเข้าไปในเมฆ", "Around its base, the Lower Ring: thousands of houses, thousands of people.": "รอบฐานคือ Lower Ring บ้านนับพัน ผู้คนนับพัน", "Each of them wears a number. Most of the numbers have four digits.": "ทุกคนติดตัวเลข ส่วนใหญ่เป็นเลขสี่หลัก", "Tower of Laurels. Here they don't grade you, and they don't price you.": "Tower of Laurels ที่นี่เขาไม่ให้เกรด และไม่ตีราคา", "They rank you. Against everybody else.": "เขาจัดอันดับ แข่งกับคนอื่นทุกคน", "Only the top ten get to live in the tower.": "มีแค่สิบอันดับแรกที่ได้อยู่ในหอคอย", "Tally": "แทลลี่", "Recall": "ระลึก", "Villager": "ชาวบ้าน", "Noticeboard": "กระดานประกาศ", "Mara": "มาร่า", "Hal": "ฮาล", "Foreman": "หัวหน้าคนงาน", "Dockhand": "คนงานท่าเรือ", "Fishmonger": "แม่ค้าปลา", "Juno": "จูโน", "Rin": "ริน", "Pip": "พิป", "Salt": "ซอลต์", "Bram": "แบรม", "ตลาดชุลมุน": "ตลาดชุลมุน", "To the coloured one,": "ถึงคนมีสี", "— Mara, Port of Coins": "— มาร่า, Port of Coins", "Dear coloured one,": "ถึงคนมีสีที่รัก", "The lamp still burns. The village is bright. And we are arguing.": "ตะเกียงยังลุกอยู่ หมู่บ้านสว่างไสว และเรากำลังทะเลาะกัน", "Over lamp oil. Over who sits nearest the fire. Two neighbours have stopped speaking.": "เรื่องน้ำมันตะเกียง เรื่องใครได้นั่งใกล้ไฟที่สุด เพื่อนบ้านสองคนเลิกพูดกันแล้ว", "I do not blame you. But I must ask: what do we use instead?": "ยายไม่โทษหลานหรอก แต่ยายต้องถาม: เราจะใช้อะไรแทน?", "— Wick": "— ยายวิก", "You received: ขนมปังลุงทอง ×3 (ฟื้น HP 60)": "ได้รับ: ขนมปังลุงทอง ×3 (ฟื้น HP 60)", "A little alcove. A Witness left a satchel here: ข้าวกล่อง ×2, ORS ×1.": "ซอกเล็กๆ มี Witness ทิ้งย่ามไว้: ข้าวกล่อง ×2, ORS ×1", "A drawer: น้ำผลไม้กล่อง ×2, Adrenaline ×1.": "ในลิ้นชัก: น้ำผลไม้กล่อง ×2, Adrenaline ×1", "Formation is at six. You told everyone you'd see them there.": "แถวตอนหกโมงเช้า คุณบอกทุกคนไว้แล้วว่าจะเจอกันที่นั่น", "So everyone has to wake up. All of them.": "งั้นทุกคนต้องตื่น ทุกคนเลย", "The voice sounded closer than ever. Close enough to be anyone's.": "เสียงนั้นใกล้กว่าที่เคย ใกล้จนเป็นเสียงของใครก็ได้", "Even yours.": "แม้แต่เสียงของคุณ"};
