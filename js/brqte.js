/* brqte.js v1 — Brawl: QTE relay (bench swap-in), ult cinematic, 30s Overdrive pacing.
   Wraps brStep from core.js; touches nothing else. Needs js/brlink.js (LK) for roles. */
(function(){
if(window.QTE)return;
const LS=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}};
const SS=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const CFG={qte:LS('brqte','1')!=='0',auto:LS('brqAuto','0')==='1',cine:LS('brCine','1')!=='0'};
const T={OD:30,SD:75,WIN:2.5,PERF:.8,CD:18,GAP:4,CINE_GAP:6,BONUS:1.25};
const reduced=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return false}};
const act=(B,s)=>B.f.find(f=>f.s===s&&!f.bench&&f.hp>0&&!f.off);
const nSide=(B,s)=>B.f.filter(f=>f.s===s).length;
const on=v=>v&&(typeof v==='number'?v>0:true);

function events(B,s){
  const foe=act(B,1-s),al=act(B,s),e={};if(!foe)return e;
  const st=foe.st||{};
  if(on(st.frz)||on(st.slp)||on(st.conf)||on(st.sl3))e.hold=1;
  if(on(st.slow))e.pull=1;
  if(on(st.vul)||on(st.hyp))e.expose=1;
  if(foe.hp<foe.mx*.3)e.kill=1;
  if(B.time-(B.qU?.[s]??-9)<2)e.chain=1;
  if(al&&al.hp<al.mx*.3)e.rescue=1;
  return e}

const cands=(B,s)=>B.f.length>2?B.f.filter(f=>f.s===s&&f.bench):(B.part&&B.part[s]?[B.part[s]]:[]);
function mkPart(B){
  if(B.part||B.f.length!==2||B.sim||B.net||B.surv||B.f.some(f=>f.bossD)||!window.LK||typeof RGP==='undefined')return;
  B.part=[null,null];const used=new Set(B.f.map(f=>f.p.name));
  [0,1].forEach(s=>{const A=act(B,s);if(!A)return;
    const sc=RGP.filter(p=>!used.has(p.name)&&!p.pcm&&!p.codeOnly).map(p=>{let v=0;try{const r=LK.pair(A.p,p);v=typeof r==='number'?r:(r&&r.score)||0}catch(e){}return{p,v}}).sort((a,b)=>b.v-a.v);
    const top=sc.slice(0,s?5:1);const pick=top[Math.floor(Math.random()*top.length)];if(!pick)return;
    try{const c=brF(pick.p,s);c.bench=true;c.assist=1;c.qCd=4;B.part[s]=c;used.add(pick.p.name)}catch(e){}});
  if(B.part[0]){try{brFeed('🔗 คู่หูช่วย: '+nm1(B.part[0].p.name)+' (QTE)')}catch(e){}}}
function needs(f){try{return window.LK?LK.of(f.p).needs:new Set(['hold','pull','expose','kill','chain','rescue'])}catch(e){return new Set()}}

function tierStar(a,b){try{const p=LK.pair(a.p,b.p);const sc=typeof p==='number'?p:(p&&p.score)||0;return sc>=5}catch(e){return false}}

function perform(B,c,manual){
  const s=c.s,A=act(B,s);if(!A||!c.bench||c.hp<=0||c.off||!c.qL)return false;
  if(c.assist){const type=c.qL.type,perfect=manual&&B.time-c.qL.t0<=T.PERF,star=tierStar(A,c),foe=act(B,1-s);if(!foe)return false;
    c.qCd=T.CD*(star?.8:1);B.qGap=B.time+T.GAP;c.qL=null;c.x=A.x+(s?-30:30);c.y=A.y;c.bench=false;B.f.push(c);
    try{brBan(`${star?'★ ':''}⚡ ${nm1(c.p.name)} ช่วย${perfect?' เป๊ะ!':'!'}`,s?'#fca5a5':'#fde68a');snd('ult')}catch(e){}
    try{brEff(c,c.k.ab.e)}catch(e){}
    let d=18+c.mx*.03;if(type==='kill')d*=1.5;if(perfect)d*=T.BONUS;if(star)d*=T.BONUS;
    try{brDmg(c,foe,d,'qte')}catch(e){}
    if(perfect&&foe.st&&!foe.st.inv)foe.st.frz=Math.max(foe.st.frz||0,.8);
    if(type==='rescue'){try{brHeal(A,A.mx*.12)}catch(e){}}
    B.f.splice(B.f.indexOf(c),1);c.bench=true;B.shake=Math.max(B.shake||0,4);B.qN=(B.qN||0)+1;return true}
  const type=c.qL.type,perfect=manual&&B.time-c.qL.t0<=T.PERF,star=tierStar(A,c);
  const foe=act(B,1-s);
  A.bench=true;A.qCd=Math.max(A.qCd||0,6);
  c.bench=false;c.x=A.x+(s?-28:28);c.y=A.y;c.st=Object.assign(c.st||{},{inv:.8});
  c.qCd=T.CD*(star?.8:1);B.qGap=B.time+T.GAP;c.qL=null;
  try{brBan(`${star?'★ ':''}⚡ ${nm1(c.p.name)} ${perfect?'จังหวะเป๊ะ!':'QTE!'}`,s?'#fca5a5':'#fde68a')}catch(e){}
  try{snd('ult')}catch(e){}
  try{brEff(c,c.k.ab.e)}catch(e){}
  if(foe&&foe.hp>0){
    let d=18+c.mx*.03;if(type==='kill')d*=1.5;if(perfect)d*=T.BONUS;if(star)d*=T.BONUS;
    try{brDmg(c,foe,d,'qte')}catch(e){}
    if(perfect&&foe.st&&!foe.st.inv)foe.st.frz=Math.max(foe.st.frz||0,.8)}
  if(type==='rescue'){try{brHeal(A,A.mx*.12)}catch(e){}}
  B.shake=Math.max(B.shake||0,5);
  B.qN=(B.qN||0)+1;return true}

function tick(B,dt){
  const slowQ=B._qlit;let anyLit=false;
  if(B.qGap===undefined)B.qGap=0;
  [0,1].forEach(s=>{
    B.qE=B.qE||[{},{}];B.qOn=B.qOn||[{},{}];
    const ev=events(B,s);
    for(const k of Object.keys(ev)){if(!B.qOn[s][k]){B.qOn[s][k]=1;B.qE[s][k]=B.time}}
    for(const k of Object.keys(B.qOn[s]))if(!ev[k])delete B.qOn[s][k];
    cands(B,s).forEach(c=>{
      if(c.qCd>0)c.qCd-=dt*(B.bt>=T.OD?2:1);
      if(!c.bench||c.hp<=0||c.off||c.qCd>0||B.time<B.qGap){if(c.qL&&!(c.bench&&c.hp>0))c.qL=null;return}
      const nd=needs(c);let best=null;
      for(const k of Object.keys(B.qE[s])){const t0=B.qE[s][k];if(nd.has(k)&&B.time-t0<=T.WIN&&(!best||t0>best.t0))best={type:k,t0}}
      if(!best){c.qL=null;return}
      if(!c.qL||c.qL.t0!==best.t0)c.qL={type:best.type,t0:best.t0,d:.6+Math.random()*.6};
      if(s===0&&!(B.man&&0))anyLit=anyLit||(B.time-c.qL.t0<=T.PERF);
      const bot=s!==0||CFG.auto;
      if(bot&&B.time-c.qL.t0>=(s!==0?c.qL.d:1.0))perform(B,c,false);
    })})
  B._qlit=anyLit}

function pace(B){
  if(B.surv||B.f.some(f=>f.bossD))return false;
  if(B.sdAt===150||B.sdAt===undefined)B.sdAt=T.SD+10;return true}

/* cinematic */
let lastCine=-99;
function cine(B,f){
  if(!CFG.cine||B.sim||B.net||reduced()||(typeof BR_SPEED!=='undefined'&&BR_SPEED>=3))return;
  const now=performance.now()/1000;if(now-lastCine<T.CINE_GAP)return;lastCine=now;
  const st=document.querySelector('.br-stage');if(!st)return;
  const el=document.createElement('div');el.className='qc '+(f.s?'r':'l');
  el.innerHTML=`<i class="qc-f"></i><img src="${f.p.img}" alt=""><b>${f.k.ul.ic||'⚡'} ${f.k.ul.n}</b><span>${typeof secDN==='function'?secDN(f.p):f.p.name}</span>`;
  const done=()=>{if(el.parentNode)el.remove();B.cineUntil=0;const cv=st.querySelector('canvas');cv&&(cv.style.transform='')};
  el.onclick=done;st.appendChild(el);
  B.cineUntil=performance.now()+400;B.shake=Math.max(B.shake||0,.35);
  const cv=st.querySelector('canvas');if(cv){cv.style.transition='transform .35s';cv.style.transform='scale(1.06)'}
  setTimeout(()=>{const c2=st.querySelector('canvas');c2&&(c2.style.transform='')},500);
  setTimeout(done,900)}

/* dock UI (player side only) */
let uiT=0;
function dock(B){
  const st=document.querySelector('.br-stage');if(!st||B.net||!cands(B,0).length)return;
  let d=document.getElementById('qDock');
  if(!d){d=document.createElement('div');d.id='qDock';if(B.tb2)st.appendChild(d);else{st.after(d);setTimeout(()=>dispatchEvent(new Event('resize')))}}
  const mine=cands(B,0).filter(f=>f.hp>0);
  const key=mine.map(f=>f.p.name+(f.bench?'b':'a')).join('|');
  if(d.dataset.k!==key){d.dataset.k=key;
    d.innerHTML=mine.filter(f=>f.bench&&!f.off).map((f,i)=>`<button type="button" class="qb" data-q="${i}" aria-label="QTE ${f.p.name}"><img src="${f.p.img}" alt=""><u></u><em></em></button>`).join('')+
    `<button type="button" class="qa${CFG.auto?' on':''}" data-qa="1" aria-pressed="${CFG.auto}" aria-label="Auto QTE">⚡<small>AUTO</small></button><button type="button" class="qa${CFG.cine?' on':''}" data-qc="1" aria-pressed="${CFG.cine}" aria-label="Ult cinematic">🎬</button>`;
    d.querySelectorAll('[data-q]').forEach(b=>b.onclick=e=>{e.stopPropagation();const f=cands(B,0).filter(x=>x.hp>0&&x.bench&&!x.off)[+b.dataset.q];if(f)perform(B,f,true)});
    d.querySelector('[data-qa]').onclick=e=>{e.stopPropagation();CFG.auto=!CFG.auto;SS('brqAuto',CFG.auto?'1':'0');d.dataset.k='';};
    d.querySelector('[data-qc]').onclick=e=>{e.stopPropagation();CFG.cine=!CFG.cine;SS('brCine',CFG.cine?'1':'0');d.dataset.k='';}}
  d.querySelectorAll('[data-q]').forEach(b=>{const f=cands(B,0).filter(x=>x.hp>0&&x.bench&&!x.off)[+b.dataset.q];if(!f)return;
    const lit=!!f.qL&&!f.bench===false;const cd=Math.max(0,f.qCd||0);
    b.classList.toggle('lit',lit&&cd<=0);b.classList.toggle('cd',cd>0);
    b.style.setProperty('--p',cd>0?Math.round((1-cd/T.CD)*100)+'%':'100%');
    const em=b.querySelector('em');const html=lit&&window.LK?LK.linkIcon(f.qL.type,14):'';if(em.dataset.t!==(f.qL?f.qL.type:'')){em.dataset.t=f.qL?f.qL.type:'';em.innerHTML=html}})}

/* slow motion skips whole steps. It has to be the outermost layer: when it sat further in, the layers around it still ran on skipped steps, so a replay of the same seed could end differently */
(window.G49LATE||(f=>addEventListener('load',f)))(()=>{const _o=window.brStep;window.brStep=function(dt){const B=typeof BR!=="undefined"?BR:null;if(B&&!B.over&&!B.sim&&!B.net){const nw=performance.now(),slow=B.cineUntil&&nw<B.cineUntil?.4:B._qlit&&CFG.qte&&B.f.length>2?.5:1;if(slow<1){B.qAcc=(B.qAcc||0)+slow;if(B.qAcc<1)return;B.qAcc-=1}}return _o.apply(this,arguments)}});
const _bs=window.brStep;
window.brStep=function(dt){
  const B=typeof BR!=="undefined"?BR:null;
  if(!B||B.over||typeof _bs!=='function')return _bs(dt);
  const real=!B.sim&&!B.net;
  const p=pace(B),b0=B.bt||0;
  if(p){B.otMsg=1;B.bt=b0+10}
  const u0=B.f.map(f=>f.ulN||0);
  _bs(dt);
  if(p){if(B.bt>=b0+10)B.bt-=10;else if(b0>=T.OD)B.bt=Math.max(B.bt,18)}
  if(B.over||!B.f)return;
  if(p){
    const rb=B.bt||0;
    if(rb>=T.OD){
      if(!B.odMsg){B.odMsg=1;try{brBan('⚡ OVERDRIVE! ไม้ตายชาร์จเร็วขึ้น · QTE คูลดาวน์ลดครึ่ง · สนามเริ่มหด','#fde047')}catch(e){}}
      B.f.forEach(f=>{if(f.hp>0&&!f.bench&&!f.hb&&!f.k.mutP)f.ult=Math.min(100,f.ult+dt*1.1*(f.bUlt||1))});
      B.sdD=Math.min(BR_W*.1,(rb-T.OD)*1.2)}
    else if(rb<5&&B.odMsg){B.odMsg=0;B.sdD=0}}
  B.f.forEach((f,i)=>{if((f.ulN||0)>u0[i]){B.qU=B.qU||[-9,-9];B.qU[f.s]=B.time;if(real)cine(B,f)}});
  if(CFG.qte&&!B.net&&!B.surv&&!B.man){mkPart(B);B.qT=(B.qT||0)+1;if(B.qT%4===0)tick(B,dt*4)}
  if(real){const n=performance.now();if(n-uiT>90){uiT=n;try{dock(B)}catch(e){}}}
};

const css=document.createElement('style');css.textContent=`
.br-stage{position:relative}
#qDock{display:flex;justify-content:center;width:100%;min-height:52px}
.br-stage>#qDock{position:absolute;left:6px;bottom:6px;width:auto;justify-content:flex-start}
#qDock{gap:8px;align-items:center;z-index:30;pointer-events:none}
#qDock>*{pointer-events:auto}
#qDock .qb{position:relative;width:52px;height:52px;border-radius:50%;border:2px solid #475569;padding:0;background:conic-gradient(#38bdf8 var(--p,100%),#1e293b 0);overflow:visible;transition:transform .15s}
#qDock .qb img{width:42px;height:42px;border-radius:50%;object-fit:cover;position:absolute;inset:3px;opacity:.55}
#qDock .qb.lit{border-color:#fde047;box-shadow:0 0 0 3px rgba(253,224,71,.35),0 0 14px #fde047;animation:qpl .5s infinite alternate;transform:scale(1.12)}
#qDock .qb.lit img{opacity:1}
#qDock .qb em{position:absolute;right:-6px;top:-6px;width:20px;height:20px;border-radius:50%;background:#fde047;color:#422006;display:flex;align-items:center;justify-content:center;font-style:normal}
#qDock .qb em:empty{display:none}
#qDock .qa{min-width:40px;height:40px;border-radius:12px;border:1.5px solid #64748b;background:rgba(15,23,42,.82);color:#e2e8f0;font-size:15px;line-height:1;padding:0 6px}
#qDock .qa small{display:block;font-size:10px;font-weight:700}
#qDock .qa.on{border-color:#fde047;color:#fde047}
@keyframes qpl{to{box-shadow:0 0 0 5px rgba(253,224,71,.15),0 0 22px #fde047}}
.qc{position:absolute;inset:0;z-index:40;overflow:hidden;pointer-events:auto;display:flex;align-items:center;background:linear-gradient(90deg,rgba(0,0,0,.0),rgba(0,0,0,.55),rgba(0,0,0,0))}
.qc.r{flex-direction:row-reverse}
.qc img{height:62%;max-height:210px;aspect-ratio:3/4;object-fit:cover;border-radius:14px;border:2px solid #fde047;animation:qin .28s ease-out}
.qc.r img{animation-name:qinr}
.qc b{position:absolute;left:0;right:0;bottom:30%;text-align:center;font:900 22px/1.2 "Oswald",sans-serif;color:#fde047;text-shadow:0 2px 8px #000;animation:qfd .6s}
.qc span{position:absolute;left:0;right:0;bottom:22%;text-align:center;font-size:13px;color:#fff;text-shadow:0 1px 4px #000}
.qc .qc-f{position:absolute;inset:0;background:#fff;animation:qfl .25s forwards}
@keyframes qin{from{transform:translateX(-120%)}}
@keyframes qinr{from{transform:translateX(120%)}}
@keyframes qfd{from{opacity:0;transform:scale(1.4)}}
@keyframes qfl{to{opacity:0}}
@media (prefers-reduced-motion:reduce){.qc,#qDock .qb.lit{animation:none}}`;
document.head.appendChild(css);
window.QTE={v:1,CFG,T,perform,events,tick};
})();
