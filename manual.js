/* เกม 49 · manual.js — Brawl "🎮 คุมเอง" (manual control) mode
   You steer one fighter yourself and trigger Skill / Ultimate / Sidekick (support) by hand.
   · Desktop : WASD / arrow keys to move · J K L (or Z X C) for Skill / Ult / Sidekick · Q or Tab switches fighter (Team Brawl)
               every key can be rebound (⌨️ ปุ่มควบคุม) and is saved on the device
   · Mobile  : floating thumb joystick on the left · round buttons on the right (optional left-handed layout)
   Engine hooks live in index.html (brStep / brSupStep / brEnd / brIntro / brTeamIntro). This file does the rest.
   Manual matches do NOT count toward Brawl stats, mastery or secret unlocks (set COUNT_STATS=true to change). */
(function(){
'use strict';
const COUNT_STATS=false;

/* ---------- storage ---------- */
const LS_ON='g49man',LS_KEYS='g49keys',LS_CFG='g49manc';
const rd=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}};
const wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

/* ---------- key bindings ---------- */
const ACTS=[
 ['up','⬆️','เดินขึ้น','Up'],['left','⬅️','เดินซ้าย','Left'],['down','⬇️','เดินลง','Down'],['right','➡️','เดินขวา','Right'],
 ['ab','✨','สกิล','Skill'],['ul','💥','อัลติ','Ultimate'],['sup','🤝','ซัพพอร์ต','Sidekick'],['sw','🔁','สลับตัว (Team)','Switch']];
const DEF={up:['KeyW','ArrowUp'],left:['KeyA','ArrowLeft'],down:['KeyS','ArrowDown'],right:['KeyD','ArrowRight'],
 ab:['KeyJ','KeyZ'],ul:['KeyK','KeyX'],sup:['KeyL','KeyC'],sw:['KeyQ','Tab']};
const clone=o=>JSON.parse(JSON.stringify(o));
let KEYS=clone(DEF);
{const sv=rd(LS_KEYS,null);if(sv&&typeof sv==='object')for(const a in DEF)if(Array.isArray(sv[a]))KEYS[a]=[sv[a][0]||'',sv[a][1]||''];}
let MAP={};
function rebuild(){MAP={};for(const a in KEYS)KEYS[a].forEach(c=>{if(c)MAP[c]=a})}
rebuild();
function keyName(c){
 if(!c)return '—';
 if(/^Key[A-Z]$/.test(c))return c.slice(3);
 if(/^Digit\d$/.test(c))return c.slice(5);
 if(/^Numpad/.test(c))return 'Num'+c.slice(6).replace('Add','+').replace('Subtract','-').replace('Multiply','*').replace('Divide','/').replace('Decimal','.').replace('Enter','↵');
 const m={ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',Space:'Space',ShiftLeft:'L-Shift',ShiftRight:'R-Shift',ControlLeft:'L-Ctrl',ControlRight:'R-Ctrl',AltLeft:'L-Alt',AltRight:'R-Alt',
  Semicolon:';',Quote:"'",Comma:',',Period:'.',Slash:'/',Backslash:'\\',BracketLeft:'[',BracketRight:']',Minus:'-',Equal:'=',Backquote:'`',Enter:'Enter',Tab:'Tab',CapsLock:'Caps'};
 return m[c]||c;
}
const keyOf=a=>KEYS[a].filter(Boolean).map(keyName).join(' / ')||'—';
const k1=a=>KEYS[a].find(Boolean)?keyName(KEYS[a].find(Boolean)):'—';

/* ---------- settings ---------- */
const CFG=Object.assign({ctl:'auto',lefty:0},rd(LS_CFG,{}));
const saveCfg=()=>wr(LS_CFG,CFG);
const on=()=>{try{return localStorage.getItem(LS_ON)==='1'}catch(e){return false}};
const setOn=v=>{try{localStorage.setItem(LS_ON,v?'1':'0')}catch(e){}};
const coarse=()=>{try{return matchMedia('(hover:none) and (pointer:coarse)').matches}catch(e){return false}};
const isTouch=()=>CFG.ctl==='touch'||(CFG.ctl==='auto'&&coarse());
const getBR=()=>{try{return typeof BR!=='undefined'?BR:null}catch(e){return null}};
const live=()=>{const B=getBR();return B&&B.man&&!B.dead&&B.cv&&document.body.contains(B.cv)?B:null};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- css ---------- */
const css=document.createElement('style');css.id='manCss';css.textContent=`
.man-dock{--c:#34d399;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:none;font-family:inherit}
.man-dock.pc{display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center;justify-content:center;margin-top:10px;padding:8px 10px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}
.man-dock .man-mv{display:flex;align-items:center;gap:6px;color:#e7dce1;font-size:12.5px}
.man-dock .kc{display:inline-flex;align-items:center;justify-content:center;min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:#2a2230;border:1px solid rgba(255,255,255,.22);border-bottom-width:3px;color:#fff;font:600 12px/1 ui-monospace,Menlo,monospace}
.man-dock .man-mv .kg{display:grid;grid-template-columns:repeat(3,24px);grid-template-rows:repeat(2,24px);gap:2px}
.man-dock .man-mv .kg .kc{min-width:0;padding:0}
.man-dock .man-mv .kg .u{grid-column:2;grid-row:1}.man-dock .man-mv .kg .l{grid-column:1;grid-row:2}.man-dock .man-mv .kg .d{grid-column:2;grid-row:2}.man-dock .man-mv .kg .r{grid-column:3;grid-row:2}
.man-b{--p:100;position:relative;width:58px;height:58px;border-radius:50%;border:0;padding:0;cursor:pointer;color:#fff;background:conic-gradient(var(--c) calc(var(--p)*1%),#463b50 0);display:flex;align-items:center;justify-content:center;flex-direction:column;-webkit-tap-highlight-color:transparent;transition:transform .08s,filter .15s,box-shadow .2s}
.man-b::after{content:"";position:absolute;inset:5px;border-radius:50%;background:#2a2230;z-index:0}
.man-b>*{position:relative;z-index:1;pointer-events:none}
.man-b .ic{font-size:22px;line-height:1}
.man-b .nm{font-size:9.5px;line-height:1.1;margin-top:1px;color:#d8ccd2;max-width:48px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.man-b kbd{position:absolute;z-index:2;right:-4px;top:-4px;min-width:20px;height:20px;padding:0 4px;border-radius:6px;background:#111827;border:1px solid rgba(255,255,255,.3);color:#fde68a;font:700 11px/18px ui-monospace,Menlo,monospace;text-align:center}
.man-b .cdn{position:absolute;z-index:2;inset:0;display:none;align-items:center;justify-content:center;font:700 17px/1 'Oswald',sans-serif;color:#fff;text-shadow:0 1px 3px #000}
.man-b.wait .ic,.man-b.wait .nm{opacity:.35}.man-b.wait .cdn{display:flex}
.man-b.rdy{--c:#fbbf24;box-shadow:0 0 0 2px rgba(251,191,36,.35),0 0 14px rgba(251,191,36,.55);animation:manPulse 1.1s ease-in-out infinite}
.man-b.ul.rdy{--c:#f472b6;box-shadow:0 0 0 2px rgba(244,114,182,.35),0 0 16px rgba(244,114,182,.7)}
.man-b.su{--c:#60a5fa}.man-b.su.rdy{--c:#60a5fa;box-shadow:0 0 0 2px rgba(96,165,250,.35),0 0 14px rgba(96,165,250,.6)}
.man-b.sw{--c:#a78bfa;width:44px;height:44px}.man-b.sw::after{inset:4px}.man-b.sw .ic{font-size:17px}
.man-b.na{filter:grayscale(1) opacity(.45)}
.man-b:active{transform:scale(.92)}
.man-b.nope{animation:manNope .25s}
.man-b.hide,.man-dock .hide{display:none!important}
.man-cfg{font:inherit;font-size:13px;padding:7px 11px;border-radius:10px;border:1px solid rgba(255,255,255,.16);background:#2a2230;color:#fff;cursor:pointer}
@keyframes manPulse{50%{filter:brightness(1.25)}}
@keyframes manNope{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
.man-dock.pc .man-b .nm{max-width:50px}
.man-dock.pc .man-sp{width:1px;height:34px;background:rgba(255,255,255,.12)}
/* touch dock */
.man-dock.touch{position:fixed;left:0;right:0;bottom:0;z-index:99990;height:168px;pointer-events:none;padding-bottom:env(safe-area-inset-bottom,0)}
.man-dock.touch>*{pointer-events:auto}
.man-dock.touch.off{opacity:0;pointer-events:none;visibility:hidden}
.man-joy{position:absolute;left:max(12px,env(safe-area-inset-left,0));bottom:calc(18px + env(safe-area-inset-bottom,0));width:136px;height:136px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.10) 0,rgba(255,255,255,.04) 62%,rgba(255,255,255,.13) 64%,rgba(255,255,255,.04) 100%);border:2px solid rgba(255,255,255,.28);backdrop-filter:blur(2px);touch-action:none}
.man-joy .knob{position:absolute;left:50%;top:50%;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#a7f3d0,#34d399 55%,#059669);box-shadow:0 3px 10px rgba(0,0,0,.5);transform:translate(0,0);transition:transform .07s;pointer-events:none}
.man-joy.hold .knob{transition:none}
.man-acts{position:absolute;right:max(8px,env(safe-area-inset-right,0));bottom:calc(10px + env(safe-area-inset-bottom,0));width:176px;height:156px}
.man-acts .man-b{position:absolute}
.man-acts .ab{right:6px;bottom:6px;width:76px;height:76px}.man-acts .ab .ic{font-size:30px}
.man-acts .ul{right:92px;bottom:22px;width:66px;height:66px}.man-acts .ul .ic{font-size:26px}
.man-acts .su{right:14px;bottom:92px;width:58px;height:58px}
.man-acts .sw{right:88px;bottom:98px}
.man-dock.touch.lefty .man-joy{left:auto;right:max(12px,env(safe-area-inset-right,0))}
.man-dock.touch.lefty .man-acts{right:auto;left:max(8px,env(safe-area-inset-left,0));transform:scaleX(-1)}
.man-dock.touch.lefty .man-acts .man-b>*{transform:scaleX(-1)}
.man-dock.touch.lefty .man-acts .man-b kbd{display:none}
.man-dock.touch .man-b kbd{display:none}
.man-dock.touch .man-cfg{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(6px + env(safe-area-inset-bottom,0));padding:3px 10px;font-size:11px;opacity:.65;border-radius:999px}
.man-pad{height:176px;flex:none}
/* key editor */
.man-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(5,3,10,.72);display:flex;align-items:center;justify-content:center;padding:12px;font-family:inherit}
.man-box{width:min(460px,100%);max-height:92vh;overflow:auto;background:#1b1522;color:#f3e8ee;border:1px solid rgba(255,255,255,.16);border-radius:16px;padding:14px 14px 12px;box-shadow:0 12px 40px rgba(0,0,0,.6)}
.man-box h3{margin:0 0 2px;font-size:17px}.man-box .sub{margin:0 0 10px;font-size:12px;color:#b9adb3}
.man-box .sec{margin:12px 0 6px;font-size:12px;letter-spacing:.04em;color:#fbbf24}
.man-rows{display:grid;grid-template-columns:1fr auto auto;gap:6px 8px;align-items:center}
.man-rows .lb{font-size:13.5px}.man-rows .lb small{color:#b9adb3;margin-left:4px}
.man-slot{min-width:84px;font:600 13px ui-monospace,Menlo,monospace;padding:7px 8px;border-radius:9px;border:1px solid rgba(255,255,255,.2);background:#2a2230;color:#fff;cursor:pointer}
.man-slot.cap{border-color:#fbbf24;color:#fbbf24;animation:manPulse .8s infinite}
.man-slot.emp{color:#8b7f89}
.man-chips{display:flex;gap:6px;flex-wrap:wrap}
.man-chips button{font:inherit;font-size:13px;padding:7px 11px;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:#2a2230;color:#fff;cursor:pointer}
.man-chips button.on{background:#3d2a12;color:#ffd76a;border-color:#fbbf24}
.man-foot{display:flex;gap:8px;margin-top:14px}
.man-foot button{flex:1;font:inherit;font-size:14px;padding:10px;border-radius:11px;border:1px solid rgba(255,255,255,.18);background:#2a2230;color:#fff;cursor:pointer}
.man-foot button.pri{background:#b8325f;border-color:#e9a0a4}
.man-tip{font-size:11.5px;color:#b9adb3;margin:8px 0 0;line-height:1.5}
body.man-lock{overscroll-behavior:none}
`;
document.head.appendChild(css);

/* ---------- input state ---------- */
const down=new Set();           // held movement actions (keyboard)
const joy={x:0,y:0};            // joystick vector
function recalc(){
 const B=live();if(!B)return;
 let x=0,y=0;
 if(down.has('left'))x-=1;if(down.has('right'))x+=1;if(down.has('up'))y-=1;if(down.has('down'))y+=1;
 if(x||y){const m=Math.hypot(x,y);x/=m;y/=m}else{x=joy.x;y=joy.y}
 B.mIn.x=x;B.mIn.y=y;
}
const typing=t=>t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
let capturing=false;
addEventListener('keydown',e=>{
 if(capturing)return;const B=live();if(!B||typing(e.target))return;
 const isMod=/^(Control|Meta|Alt)/.test(e.code);if(!isMod&&(e.ctrlKey||e.metaKey||e.altKey))return;
 const a=MAP[e.code];if(!a)return;
 e.preventDefault();
 if(a==='up'||a==='down'||a==='left'||a==='right'){down.add(a);recalc()}
 else if(!e.repeat)act(a);
},true);
addEventListener('keyup',e=>{
 const a=MAP[e.code];if(a==='up'||a==='down'||a==='left'||a==='right'){down.delete(a);recalc()}
},true);
addEventListener('blur',()=>{down.clear();recalc()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){down.clear();recalc()}});

/* ---------- actions ---------- */
const actives=B=>B.f.filter(q=>q.s===0&&q.hp>0&&!q.bench&&!q.off);
function nope(a){const d=document.getElementById('manDock');if(!d)return;const b=d.querySelector(`[data-a="${a}"]`);if(!b)return;b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope')}
function ultOk(f){return !!f&&!f.hb&&!f.k.mutP}
function act(a){
 const B=live();if(!B||B.over||B.paused||B.hold)return;
 const f=B.mSel;if(!f||f.hp<=0)return;
 if(a==='sw'){
  const L=actives(B);if(L.length<2)return;
  B.mSel=L[(L.indexOf(f)+1)%L.length];B.mIn.ab=B.mIn.ul=B.mIn.sup=0;
  try{brPop(B.mSel.x,B.mSel.y-B.mSel.r-34,'🎮 คุมตัวนี้','#6ee7b7',14)}catch(e){}
  paint(true);return;
 }
 if(a==='ab'){if(f.abT<=0&&!f.st.frz)B.mIn.ab=.3;else nope('ab');return}
 if(a==='ul'){if(f.ult>=100&&ultOk(f)&&!f.st.frz)B.mIn.ul=.3;else nope('ul');return}
 if(a==='sup'){const S=B.sup&&B.sup[0];if(S&&S.t>=S.cd&&!(S.an>0)&&!B.supFrz)B.mIn.sup=.3;else nope('sup')}
}

/* ---------- engine step hook (called every sim tick) ---------- */
const _step=brStep;
brStep=function(dt){
 const B=BR;
 if(B&&B.man&&!B.over&&B.mIn){
  const I=B.mIn;if(I.ab>0)I.ab-=dt;if(I.ul>0)I.ul-=dt;if(I.sup>0)I.sup-=dt;
  let f=B.mSel;
  if(!f||f.hp<=0||f.bench||f.off||f.s!==0){B.mSel=actives(B)[0]||null;I.ab=I.ul=I.sup=0;f=B.mSel}
  if(B.big&&f&&(!B.cam||B.camF!==f)){B.cam=1;B.camF=f}
 }
 return _step.apply(this,arguments);
};

/* ---------- in-arena marker on the fighter you control ---------- */
const _draw=brDraw;
brDraw=function(){
 const r=_draw.apply(this,arguments);
 try{
  const B=BR;
  if(B&&B.man&&!B.tb2&&B.cx&&B.mSel&&B.mSel.hp>0){
   const f=B.mSel,x=B.cx,c=B.cv,S=c.width/BR_W,S0=c.width/360;
   x.save();
   if(B.cam){const P=B.camF||B.f[0],cx=Math.max(180,Math.min(BR_W-180,P.x)),cy=Math.max(180,Math.min(BR_W-180,P.y));x.setTransform(S0,0,0,S0,(180-cx)*S0,(180-cy)*S0)}else x.setTransform(S,0,0,S,0,0);
   const R=f.r*(f.st&&f.st.grow?1.5:1),t=B.time||0;
   x.lineWidth=2.5;x.strokeStyle='#34d399';x.shadowColor='#10b981';x.shadowBlur=8;x.setLineDash([7,5]);x.lineDashOffset=-t*26;
   x.beginPath();x.arc(f.x,f.y,R+6+Math.sin(t*5)*1.2,0,6.283);x.stroke();x.setLineDash([]);x.shadowBlur=0;
   const ty=f.y+R+16;x.fillStyle='#34d399';x.beginPath();x.moveTo(f.x,ty-8);x.lineTo(f.x-6,ty+1);x.lineTo(f.x+6,ty+1);x.closePath();x.fill();
   x.font='bold 10px sans-serif';x.textAlign='center';x.textBaseline='top';x.lineWidth=3;x.strokeStyle='rgba(0,0,0,.75)';x.strokeText('YOU',f.x,ty+2);x.fillStyle='#d1fae5';x.fillText('YOU',f.x,ty+2);
   x.restore();
  }
 }catch(e){}
 return r;
};

/* ---------- results screen tweaks ---------- */
const _res=brResult;
brResult=function(){
 const B=BR;const r=_res.apply(this,arguments);
 try{
  if(B&&B.man){
   const rp=document.getElementById('brRp');if(rp)rp.remove();
   const w=document.querySelector('#brEnd .br-win');
   if(w&&B.manNS)w.insertAdjacentHTML('beforeend','<p class="br-wt" style="opacity:.8;font-size:12px">🎮 โหมดคุมเอง · ไม่นับสถิติ Brawl / เควสต์ / ปลดล็อกตัวลับ</p>');
   else if(w)w.insertAdjacentHTML('beforeend','<p class="br-wt" style="opacity:.8;font-size:12px">🎮 โหมดคุมเอง</p>');
  }
 }catch(e){}
 return r;
};

/* ---------- fight wrapper: decides whether this match is manual, builds the controls ---------- */
let prevSpd=0;
const _fight=brFight;
brFight=function(ids,o){
 o=o||{};
 const want=on()&&!o.tour&&!o.rush&&!o.daily&&!o.surv&&!o.net&&!o.replay&&!o.sim&&ids&&ids.length>=2;
 try{if(want){if(!prevSpd)prevSpd=BR_SPEED;BR_SPEED=1}else if(prevSpd){BR_SPEED=prevSpd;prevSpd=0}}catch(e){}
 const r=_fight.call(this,ids,o);
 try{const B=BR;if(want&&B&&!B.sim)attach(B,o)}catch(e){console.warn('manual attach',e)}
 return r;
};

function dockHTML(touch,B){
 const key=a=>touch?'':`<kbd>${esc(k1(a))}</kbd>`;
 const btn=(a,cls,ic)=>`<button type="button" class="man-b ${cls}" data-a="${a}" aria-label="${esc(ACTS.find(x=>x[0]===a)[3])}">${key(a)}<span class="ic">${ic}</span><span class="nm"></span><span class="cdn"></span></button>`;
 if(touch){
  return `<div class="man-joy" id="manJoy" aria-label="Joystick"><i class="knob"></i></div>
   <div class="man-acts">${btn('ab','ab','✨')}${btn('ul','ul','💥')}${btn('sup','su','🤝')}${btn('sw','sw','🔁')}</div>
   <button type="button" class="man-cfg" data-a="cfg">⚙️ ตั้งค่าปุ่ม</button>`;
 }
 const kc=(c,a)=>`<span class="kc ${c}">${esc(k1(a))}</span>`;
 return `<div class="man-mv"><span class="kg">${kc('u','up')}${kc('l','left')}${kc('d','down')}${kc('r','right')}</span><span>เดิน</span></div><span class="man-sp"></span>
  ${btn('ab','ab','✨')}${btn('ul','ul','💥')}${btn('sup','su','🤝')}${btn('sw','sw','🔁')}<span class="man-sp"></span>
  <button type="button" class="man-cfg" data-a="cfg">⌨️ ปุ่มควบคุม</button>`;
}

function attach(run,o){
 const old=document.getElementById('manDock');if(old)old.remove();
 document.querySelectorAll('.man-pad').forEach(e=>e.remove());
 run.man=1;run.manNS=!COUNT_STATS;run.mIn={x:0,y:0,ab:0,ul:0,sup:0};
 run.mSel=run.f.find(f=>f.s===0&&!f.bench&&f.hp>0)||run.f[0];
 down.clear();joy.x=joy.y=0;
 const touch=isTouch(),dock=document.createElement('div');
 dock.id='manDock';dock.className='man-dock '+(touch?'touch':'pc')+(touch&&CFG.lefty?' lefty':'');
 dock.innerHTML=dockHTML(touch,run);
 const bar=document.querySelector('.br-bar'),wrap=document.querySelector('.ar-wrap.br');
 if(touch){
  document.body.appendChild(dock);document.body.classList.add('man-lock');
  if(wrap){const pad=document.createElement('div');pad.className='man-pad';wrap.appendChild(pad)}
  fitCanvas(run);bindJoy(dock);
 }else if(bar)bar.insertAdjacentElement('afterend',dock);
 /* buttons */
 dock.querySelectorAll('.man-b').forEach(b=>{
  const a=b.dataset.a;
  b.addEventListener('pointerdown',e=>{e.preventDefault();act(a)});
  b.addEventListener('contextmenu',e=>e.preventDefault());
 });
 const cfg=dock.querySelector('.man-cfg');
 if(cfg)cfg.addEventListener('click',()=>{
  const pb=document.querySelector('[data-b=pause]'),was=run.paused;
  if(!was){run.paused=true;if(pb){pb.textContent='▶️';pb.classList.add('on')}}
  openKeys(()=>{
   if(!was&&BR===run&&!run.over){run.paused=false;if(pb){pb.textContent='⏸';pb.classList.remove('on')}}
   ['ab','ul','sup','sw'].forEach(a=>{const k=dock.querySelector(`.man-b[data-a="${a}"] kbd`);if(k)k.textContent=k1(a)});
   const kc=dock.querySelectorAll('.man-mv .kc');if(kc.length)['up','left','down','right'].forEach((a,i)=>{kc[i].textContent=k1(a)});
  });
 });
 /* banner */
 try{brBan(touch?'🎮 คุมเอง · จอยซ้ายเดิน · ปุ่มขวา สกิล / อัลติ':`🎮 คุมเอง · ${k1('up')}${k1('left')}${k1('down')}${k1('right')} เดิน · ${k1('ab')} สกิล · ${k1('ul')} อัลติ${run.sup&&run.sup[0]?` · ${k1('sup')} ซัพพอร์ต`:''}`,'#a7f3d0')}catch(e){}
 run.manDock=dock;
 paint(true);
 const iv=setInterval(()=>{
  if(BR!==run||run.dead||!document.body.contains(run.cv)){
   clearInterval(iv);dock.remove();document.querySelectorAll('.man-pad').forEach(e=>e.remove());document.body.classList.remove('man-lock');down.clear();joy.x=joy.y=0;return}
  if(run.over){run.mIn.x=run.mIn.y=0;if(run.over.t>1.2)dock.classList.add('off')}
  paint();
 },100);
}

/* shrink the canvas on short phones so the thumb dock never covers the arena */
function fitCanvas(run){
 try{
  const cv=run.cv,dockH=innerHeight>innerWidth?176:8;
  const r=cv.getBoundingClientRect(),avail=innerHeight-dockH-Math.max(0,r.top)-6;
  if(avail<r.height&&avail>=220){cv.style.width=cv.style.height=Math.floor(avail)+'px'}
 }catch(e){}
}

/* ---------- touch joystick ---------- */
function bindJoy(dock){
 const el=dock.querySelector('#manJoy'),knob=el.querySelector('.knob');let pid=null;
 const move=e=>{
  const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
  let dx=e.clientX-cx,dy=e.clientY-cy;const lim=r.width/2-8,m=Math.hypot(dx,dy);
  if(m>lim){dx=dx/m*lim;dy=dy/m*lim}
  knob.style.transform=`translate(${dx}px,${dy}px)`;
  const mag=Math.hypot(dx,dy),n=mag/lim;
  if(n<.15){joy.x=joy.y=0}else{const k=Math.min(1,n/.75)/(mag||1);joy.x=dx*k;joy.y=dy*k}   /* dead-zone 15% · full speed at 75% push */
  recalc();
 };
 const end=e=>{if(e.pointerId!==pid)return;pid=null;joy.x=joy.y=0;knob.style.transform='translate(0,0)';el.classList.remove('hold');recalc()};
 el.addEventListener('pointerdown',e=>{if(pid!==null)return;pid=e.pointerId;try{el.setPointerCapture(pid)}catch(_){}el.classList.add('hold');e.preventDefault();move(e)});
 el.addEventListener('pointermove',e=>{if(e.pointerId===pid){e.preventDefault();move(e)}});
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);el.addEventListener('lostpointercapture',end);
 el.addEventListener('contextmenu',e=>e.preventDefault());
}

/* ---------- HUD paint (cooldown rings, icons, ready glow) ---------- */
let lastSel=null;
function paint(force){
 const B=live(),d=document.getElementById('manDock');if(!B||!d)return;
 const f=B.mSel;if(!f)return;
 const set=(a,o)=>{
  const b=d.querySelector(`.man-b[data-a="${a}"]`);if(!b)return;
  if(o.hide){b.classList.add('hide');return}b.classList.remove('hide');
  b.style.setProperty('--p',Math.max(0,Math.min(100,o.p)).toFixed(0));
  b.classList.toggle('rdy',!!o.rdy);b.classList.toggle('wait',!o.rdy&&!!o.txt);b.classList.toggle('na',!!o.na);
  const ic=b.querySelector('.ic'),nm=b.querySelector('.nm'),cd=b.querySelector('.cdn');
  if(o.ic&&ic.textContent!==o.ic)ic.textContent=o.ic;
  if(nm&&o.nm!=null&&nm.textContent!==o.nm)nm.textContent=o.nm;
  if(cd){const t=o.rdy?'':(o.txt||'');if(cd.textContent!==t)cd.textContent=t}
 };
 const abCd=(f.k.ab.cd||1)*(f.bCd||1);
 set('ab',{p:f.abT<=0?100:(1-f.abT/abCd)*100,rdy:f.abT<=0,txt:f.abT>0?Math.ceil(f.abT):'',ic:f.k.ab.ic,nm:f.k.ab.n});
 const uo=ultOk(f);
 set('ul',{p:uo?f.ult:0,rdy:uo&&f.ult>=100,txt:uo&&f.ult<100?Math.floor(f.ult)+'%':'',na:!uo,ic:f.k.ul.ic,nm:f.k.ul.n});
 const S=B.sup&&B.sup[0];
 if(S)set('sup',{p:S.t/S.cd*100,rdy:S.t>=S.cd&&!(S.an>0),txt:S.t<S.cd?Math.ceil(S.cd-S.t):'',ic:S.D.ic,nm:S.D.n});else set('sup',{hide:true});
 set('sw',actives(B).length>1?{p:100,rdy:false,txt:'',ic:'🔁',nm:''}:{hide:true});
 if(force||lastSel!==f){lastSel=f}
}

/* ---------- key editor (works on desktop and phone) ---------- */
function openKeys(onClose){
 document.querySelectorAll('.man-ov').forEach(e=>e.remove());
 const ov=document.createElement('div');ov.className='man-ov';
 let cap=null;
 const render=()=>{
  ov.innerHTML=`<div class="man-box" role="dialog" aria-label="ปุ่มควบคุม">
   <h3>🎮 ปุ่มควบคุม · Controls</h3><p class="sub">คุมตัวละครเองในโหมด Brawl · เลือกแบบที่ตรงกับอุปกรณ์ของคุณ</p>
   <div class="sec">รูปแบบการควบคุม</div>
   <div class="man-chips" data-g="ctl">
    <button data-v="auto" class="${CFG.ctl==='auto'?'on':''}">🔄 อัตโนมัติ${coarse()?' (ตอนนี้: มือถือ)':' (ตอนนี้: คอม)'}</button>
    <button data-v="pc" class="${CFG.ctl==='pc'?'on':''}">⌨️ คีย์บอร์ด</button>
    <button data-v="touch" class="${CFG.ctl==='touch'?'on':''}">📱 จอสัมผัส</button></div>
   <div class="man-chips" style="margin-top:8px"><button data-lefty class="${CFG.lefty?'on':''}">🤚 โหมดถนัดซ้าย (สลับจอย/ปุ่ม บนจอสัมผัส)</button></div>
   <div class="sec">ปุ่มคีย์บอร์ด · แตะช่องแล้วกดปุ่มที่ต้องการ</div>
   <div class="man-rows">${ACTS.map(([a,ic,th,en])=>`<div class="lb">${ic} ${th}<small>${en}</small></div>${[0,1].map(i=>{const isC=cap&&cap.a===a&&cap.i===i,c=KEYS[a][i];return `<button type="button" class="man-slot${isC?' cap':''}${!c&&!isC?' emp':''}" data-a="${a}" data-i="${i}">${isC?'กดปุ่ม…':esc(keyName(c))}</button>`}).join('')}`).join('')}</div>
   <p class="man-tip">Esc = ยกเลิก · Backspace = ลบปุ่มช่องนั้น · ถ้าปุ่มซ้ำกับอีกคำสั่ง ระบบจะย้ายให้อัตโนมัติ · ใช้รหัสตำแหน่งปุ่ม จึงใช้ได้แม้เปลี่ยนเป็นคีย์บอร์ดภาษาไทย</p>
   <div class="man-foot"><button type="button" data-reset>↺ ค่าเริ่มต้น</button><button type="button" class="pri" data-close>เสร็จสิ้น</button></div></div>`;
 };
 const close=()=>{capturing=false;document.removeEventListener('keydown',kd,true);ov.remove();try{onClose&&onClose()}catch(e){}};
 const kd=e=>{
  if(!cap){if(e.code==='Escape'){e.preventDefault();e.stopPropagation();close()}return}
  e.preventDefault();e.stopPropagation();
  if(e.code==='Escape'){cap=null;render();return}
  if(e.code==='Backspace'||e.code==='Delete'){KEYS[cap.a][cap.i]=''}
  else{
   for(const a2 in KEYS)KEYS[a2]=KEYS[a2].map(c=>c===e.code?'':c);
   KEYS[cap.a][cap.i]=e.code}
  wr(LS_KEYS,KEYS);rebuild();cap=null;render();
 };
 ov.addEventListener('click',e=>{
  if(e.target===ov){close();return}
  const s=e.target.closest('.man-slot');
  if(s){cap={a:s.dataset.a,i:+s.dataset.i};capturing=true;render();return}
  const g=e.target.closest('[data-g=ctl] button');
  if(g){CFG.ctl=g.dataset.v;saveCfg();render();return}
  if(e.target.closest('[data-lefty]')){CFG.lefty=CFG.lefty?0:1;saveCfg();render();return}
  if(e.target.closest('[data-reset]')){KEYS=clone(DEF);wr(LS_KEYS,KEYS);rebuild();cap=null;render();return}
  if(e.target.closest('[data-close]'))close();
 });
 document.addEventListener('keydown',kd,true);
 document.body.appendChild(ov);capturing=false;render();
}

/* ---------- API used by brIntro / brTeamIntro ---------- */
function introBtns(){
 const o=on();
 return `<button data-v="manT" class="${o?'on':''}">🎮 คุมเอง: ${o?'เปิด':'ปิด'}</button>${o?'<button data-v="manK">⌨️ ปุ่มควบคุม</button>':''}`;
}
function introNote(){
 if(!on())return '';
 const t=isTouch();
 return `<p class="ar-sub" style="font-size:12px;margin:6px 0 2px">🎮 คุมฝั่ง 🟡 ด้วยตัวเอง · ${t?'จอยซ้ายเดิน · ปุ่มขวา สกิล / อัลติ / ซัพพอร์ต':`${k1('up')}${k1('left')}${k1('down')}${k1('right')} เดิน · ${k1('ab')} สกิล · ${k1('ul')} อัลติ · ${k1('sup')} ซัพพอร์ต`} · ไม่นับสถิติ/ปลดล็อกตัวลับ · ใช้ ⇄ เพื่อเปลี่ยนว่าจะคุมฝั่งไหน</p>`;
}
function introAct(v,again){
 if(v==='manT'){setOn(!on());again();return true}
 if(v==='manK'){openKeys(again);return true}
 return false;
}

window.MAN={on,setOn,isTouch,openKeys,introBtns,introNote,introAct,keys:()=>clone(KEYS),act,COUNT_STATS};
})();
