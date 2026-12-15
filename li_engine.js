/* หมึกสุดท้าย · engine v2 (content comes from li_core.js and later update files) */
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rr=(a,b)=>a+Math.random()*(b-a),now=()=>Date.now(),pick=a=>a[Math.floor(Math.random()*a.length)];
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fm=n=>{n=Math.floor(n||0);if(n<1e3)return''+n;const u=['K','M','B','T','Qa','Qi'];let i=-1;while(n>=1e3&&i<u.length-1){n/=1e3;i++}return n.toFixed(n<10?2:n<100?1:0)+u[i]};
const fT=s=>{s=Math.max(0,Math.ceil(s));if(s<60)return s+' วิ';if(s<3600)return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');const h=Math.floor(s/3600);return h>=24?Math.floor(h/24)+' วัน '+(h%24)+' ชม.':h+' ชม. '+Math.floor(s%3600/60)+' น.'};
const FAST=/[?&]fast=1/.test(location.search),TS=FAST?.1:1;
/* ═══ class ═══ */
const C=(window.LI_CLASS||[]).map((r,i)=>({i,n:r[0],cs:r[1],nick:r[2],role:r[3],t:r[4],img:r[5]}));
const N=C.length,PI=N;C.push({i:PI,n:'พชร เพชรโชติ',cs:'▢ #'+(N+1),nick:'▢',role:'heart',t:'',img:'',pac:1});
const ROLE={fight:['⚔️','ลุย'],care:['🩺','ดูแล'],wit:['🧠','คิด'],heart:['💛','ใจ']};
const idxOf=n=>C.findIndex(c=>c.n===n);
const IMG={};C.forEach(c=>{if(c.img){const im=new Image();im.src=c.img;IMG[c.i]=im}});
C.forEach(c=>{c.far=LI.far&&LI.far[c.n]||null;c.cond=LI.cond&&LI.cond[c.n]?idxOf(LI.cond[c.n]):-1;
 c.q=(LI.quirks||[]).find(q=>c.t.includes(q.k))||Object.assign({k:'role'},LI.roleQuirk[c.role])});
const Q=(i,k,d=1)=>{const q=C[i]&&C[i].q;return q&&q[k]!=null?q[k]:d};
const ROOMORD=C.filter(c=>!c.pac&&!c.far).map(c=>c.i);
/* ═══ state + migration ═══ */
const KEY='g49_li',SV=2;
function fresh(){const mc={};(LI.machines||[]).forEach(m=>mc[m.id]={b:m.tier===1?1:0,lv:0,w:-1,jam:0});
 return{sv:SV,ink:0,mem:0,files:0,sup:0,open:3,mc,rm:{},perk:{},law:{},keepers:[],vig:0,yr:1,morale:60,
 d:C.map(c=>({s:c.pac?'pac':c.far?'far':'sleep',p:c.far?.3:0,f:0,b:0,job:'idle',mc:null,st:100,lv:0,pity:0,xp:0,inj:0,ih:0,tr:null,prev:null})),
 trips:[],lost:{},calls:{},tallyDay:'',goal:0,tabs:{room:1,book:1},flag:{},seen:{},pages:[],scenes:[],bond:{},req:null,reqNext:0,
 st:{woke:0,trips:0,faded:0,rescued:0,evOk:0,evFail:0,zoneOk:{},pacTap:0,taps:0,runInk:0,lost:0,assigned:0,guarded:0,trainOk:0,trainFail:0,maxLv:0,maxBond:0,raidWin:0,raidLose:0,healed:0,farTower:0,frags:0},
 ev:null,evNext:0,raid:null,raidNext:0,deb:{},ts:now(),started:false,mute:false,focus:-1,cur:{files:0,sup:0,mem:0}}}
let S=fresh();
function load(){try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(!o)return false;const f=fresh();
 for(const k in f){if(o[k]===undefined)continue;if(f[k]&&typeof f[k]==='object'&&!Array.isArray(f[k]))S[k]=Object.assign({},f[k],o[k]);else S[k]=o[k]}
 S.st=Object.assign({},f.st,o.st||{});S.st.zoneOk=Object.assign({},o.st&&o.st.zoneOk);
 const d=f.d;(o.d||[]).forEach((x,i)=>{if(d[i]&&x){const keep=Object.assign({},d[i],x);if(C[i].far&&keep.s==='sleep')keep.s='far';d[i]=keep}});S.d=d;
 if((o.sv||1)<2){/* v1 → v2: awake people keep their names; machines from old upgrades */S.goal=0;S.d.forEach(x=>{if(x.s==='awake'){x.job='idle';x.st=100;x.b=Math.max(.5,x.b)}if(x.s==='away')x.s='awake'});S.trips=[];
  const up=o.up||{};if(up.lamp)S.mc.lamp={b:1,lv:Math.max(0,up.lamp-1),w:-1,jam:0};S.mc.well.lv=up.well||0;S.mc.pen.lv=up.quill||0;S.open=Math.max(3,o.open||3);S.flag={};S.tabs={room:1,book:1}}
 Object.keys(f.mc).forEach(k=>{S.mc[k]=Object.assign({},f.mc[k],S.mc[k]||{})});S.st.woke=S.d.filter(x=>x.s==='awake'||x.s==='lost').length;S.sv=SV;return true}catch(e){console.warn(e);return false}}
function save(){S.ts=now();try{localStorage.setItem(KEY,JSON.stringify(S));localStorage.setItem('g49_q5',JSON.stringify({held:awake(),tot:N,vig:S.vig,kp:S.vig,ct:false,end:null,line:'',yr:Math.floor(S.yr),v:'idle2',lv:S.st.maxLv}))}catch(e){}}
/* ═══ derived numbers ═══ */
const P=k=>S.perk[k]||0,Lw=(k,d=1)=>S.law[k]==null?d:S.law[k];
const D=i=>S.d[i],isAwake=i=>D(i).s==='awake';
const awake=()=>S.d.filter(x=>x.s==='awake').length;
const woke=()=>S.st.woke;
const mdef=id=>LI.machines.find(m=>m.id===id),rdef=id=>LI.rooms.find(r=>r.id===id);
const built=id=>S.mc[id]&&S.mc[id].b;
const rlv=id=>S.rm[id]||0;
function cap(id){const r=rdef(id),l=rlv(id);if(!r||!l)return 0;let c=r.base+r.per*(l-1);if(id==='dorm')c+=0;return c}
const teamMax=()=>2+Math.floor((rlv('gate')-1)/2);
const inJob=j=>S.d.map((x,i)=>i).filter(i=>S.d[i].s==='awake'&&S.d[i].job===j);
const stMax=i=>100+D(i).lv*.5;
function moodV(i){const x=D(i);let m=S.morale;if(x.st<=0)m-=35;else if(x.st<25)m-=15;if(x.inj)m-=15*x.inj;return cl(m,0,100)}
function moodIc(i){const x=D(i);if(x.inj>=2)return'🤕';if(x.inj)return'🩹';if(x.st<=0)return'😵';if(x.st<25)return'😴';const m=moodV(i);return m>75?'😊':m>45?'🙂':'😤'}
function eff(i){const x=D(i);return(x.st>0?1:.3)*(x.inj===1?.8:x.inj>1?.4:1)*(.9+moodV(i)/500)}
const inkMul=()=>(1+P('pInk')*.3)*Lw('ink')*(.92+S.morale/625);
function mOut(id){const m=S.mc[id],d=mdef(id);if(!m||!m.b||m.jam)return 0;let w=.25;if(m.w>=0&&isAwake(m.w)&&D(m.w).job==='work'){const i=m.w;w=eff(i)*(1+D(i).lv*.02)*(C[i].role===d.role?1.25:1)*Q(i,'work')*(id==='binder'?Q(i,'file'):1)}return w*(1+m.lv*.35)}
function inkRate(){let r=.6*mOut('well')+awake()*.04;if(built('binder'))r-=1.5*Math.min(1,mOut('binder'));return Math.max(0,r)*inkMul()}
const decayR=()=>.0011*Lw('decay')/(1+.3*mOut('shelf'))*(S.ev&&S.ev.k==='grey'?5:1);
const lampR=()=>.006*mOut('lamp')*(S.deb.lamp>now()?.5:1);
function fragChance(){return(woke()<3?.7:1)*(woke()<3?1:(.22+.12*mOut('voice'))*(1+P('pFrag')*.15)/(1+woke()*.28))}
function needF(){const w=woke();return w<3?2:Math.round(3+15*Math.pow(w/57,1.4))}
function deskCost(){const k=S.open-3;return{ink:Math.ceil(25*Math.pow(1.6,k)),files:S.open>=15?Math.ceil((S.open-13)*1.5):0}}
function mBuildCost(m){return{ink:m.c}}
function mLvCost(id){const m=mdef(id),l=S.mc[id].lv;return{ink:Math.ceil(Math.max(20,m.c*.5)*Math.pow(1.55,l)),files:l>=8?Math.ceil(l/2):0}}
function rCost(id){const r=rdef(id),l=rlv(id);return{ink:Math.ceil(r.c*Math.pow(r.m,l)),files:l>=4?l*2:0}}
const afford=c=>S.ink>=(c.ink||0)&&S.files>=(c.files||0)&&S.mem>=(c.mem||0);
const pay=c=>{S.ink-=c.ink||0;S.files-=c.files||0;S.mem-=c.mem||0};
const cstr=c=>[c.ink?'🖋 '+fm(c.ink):'',c.files?'📁 '+fm(c.files):'',c.mem?'✨ '+c.mem:''].filter(Boolean).join(' · ');
function clock(){const m=193+Math.round(woke()/N*167);return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
/* ═══ bonds ═══ */
const BT=[0,15,45,110,240,480];
const bk=(a,b)=>a<b?a+','+b:b+','+a;
const bpts=(a,b)=>S.bond[bk(a,b)]||0;
const blv=(a,b)=>{const p=bpts(a,b);let l=0;BT.forEach((t,k)=>{if(p>=t)l=k});return l};
const isRival=(a,b)=>LI.rivals.some(([x,y])=>(idxOf(x)===a&&idxOf(y)===b)||(idxOf(x)===b&&idxOf(y)===a));
const partnerOf=i=>{const p=LI.pairs.find(q=>q.includes(C[i].n));return p?idxOf(p.find(n=>n!==C[i].n)):-1};
function initBonds(){LI.pairs.forEach(([a,b])=>{const A=idxOf(a),B=idxOf(b);if(A>=0&&B>=0&&bpts(A,B)<45)S.bond[bk(A,B)]=45})}
function addBond(a,b,v){if(a===b)return;const before=blv(a,b);const m=Math.max(Q(a,'bond'),Q(b,'bond'))*(isRival(a,b)?.7:1);S.bond[bk(a,b)]=bpts(a,b)+v*m;const after=blv(a,b);
 if(after>before){S.st.maxBond=Math.max(S.st.maxBond,after);if(before<3&&after>=3)scene(a,b,3);if(before<5&&after>=5)scene(a,b,5);if(after<3||(before>=3&&after<5)) toast(`♥${after} · ${C[a].nick} กับ ${C[b].nick} สนิทกันขึ้น`,'y')}}
function topBonds(i,k=3){const L=[];S.d.forEach((_,j)=>{if(j!==i&&bpts(i,j)>0)L.push([j,blv(i,j),bpts(i,j)])});return L.sort((a,b)=>b[2]-a[2]).slice(0,k)}
function scene(a,b,lv){const key=bk(a,b)+':'+lv;if(S.scenes.some(s=>s.k===key))return;const rv=isRival(a,b);const T=rv?LI.rivalScenes:LI.scenes;const t=T[(a*7+b*3+lv)%T.length].replace(/\{a\}/g,C[a].nick).replace(/\{b\}/g,C[b].nick);
 S.scenes.push({k:key,a,b,lv,t});let bonus=lv===5?2:1;if(Q(a,'luck')>1||Q(b,'luck')>1)bonus++;S.mem+=bonus;S.cur.mem=1;
 queue(()=>modal(`<p class="k">ความทรงจำ · ♥${lv}${rv?' · คู่ปรับ':''}</p><h2>${E(C[a].nick)} &amp; ${E(C[b].nick)}</h2><div class="faces big">${[a,b].map(i=>`<img src="${C[i].img}" alt="">`).join('')}</div><p class="big">${E(t)}</p><p style="color:var(--mem)">✨ +${bonus} · เก็บไว้ในสมุดรุ่นแล้ว</p><div class="acts"><button class="bt" onclick="shut()">กลับเข้าห้อง</button></div>`))}
function bondTick(){const groups={};S.d.forEach((x,i)=>{if(x.s!=='awake')return;const g=x.job==='staff'||x.job==='med'?'med':x.job;(groups[g]=groups[g]||[]).push(i)});
 S.trips.forEach(t=>{groups['t'+t.id]=t.team.slice()});
 for(const g in groups){let L=groups[g];if(g==='idle')continue;if(L.length>10)L=L.sort(()=>Math.random()-.5).slice(0,10);const v=g==='rest'?.5:1;for(let x=0;x<L.length;x++)for(let y=x+1;y<L.length;y++)addBond(L[x],L[y],v)}}
/* ═══ audio: small sfx + room ambience that grows with machines ═══ */
let AC=null,AMB={};
function ac(){if(AC)return AC;try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}return AC}
function tn(f,d,v,t){if(S.mute)return;const c=ac();if(!c)return;try{const o=c.createOscillator(),g=c.createGain(),s=c.currentTime;o.type=t||'sine';o.frequency.value=f;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.01);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g);g.connect(c.destination);o.start(s);o.stop(s+d+.02)}catch(e){}}
function nz(d,v,f){if(S.mute)return;const c=ac();if(!c)return;try{const n=c.createBufferSource(),len=Math.ceil(c.sampleRate*d),b=c.createBuffer(1,len,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<len;i++)a[i]=(Math.random()*2-1)*(1-i/len);n.buffer=b;const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f;const g=c.createGain();g.gain.value=v;n.connect(bp);bp.connect(g);g.connect(c.destination);n.start()}catch(e){}}
const SF={tap:()=>tn(rr(420,520),.09,.035,'triangle'),wake:()=>[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tn(f,.6,.045),i*90)),buy:()=>{tn(660,.08,.035,'square');setTimeout(()=>tn(990,.1,.03),50)},bad:()=>tn(110,.8,.06,'sawtooth'),ok:()=>[659,880].forEach((f,i)=>setTimeout(()=>tn(f,.4,.045),i*100)),alarm:()=>tn(70,.6,.07,'sawtooth')};
function ambTick(){if(S.mute||document.hidden||!AC)return;const r=Math.random();
 if(built('well')&&r<.35)tn(rr(760,980),.12,.012);
 if(built('pen')&&r>.6&&r<.8)nz(.06,.01,2600);
 if(built('voice')&&r>.9)tn(rr(300,420),.5,.008,'triangle');
 if(built('binder')&&r>.4&&r<.5)nz(.05,.018,900);
 if(built('cab')&&r>.5&&r<.55)tn(1400,.08,.008);
 nz(.25,.006*(1+Object.values(S.mc).filter(m=>m.b).length*.3),320)}
/* ═══ ui helpers ═══ */
function toast(m,k){const w=$('#toast');while(w.children.length>3)w.firstChild.remove();const e=document.createElement('div');e.className='to '+(k||'');e.innerHTML=m;w.appendChild(e);setTimeout(()=>e.remove(),k==='r'?3800:2600)}
function floatAt(el,t){if(!el)return;const r=el.getBoundingClientRect();const f=document.createElement('div');f.className='fl';f.textContent=t;f.style.left=(r.left+r.width/2-20)+'px';f.style.top=(r.top+10)+'px';document.body.appendChild(f);setTimeout(()=>f.remove(),900)}
const MQ=[];function queue(f){if($('#mo').classList.contains('on'))MQ.push(f);else f()}
function modal(html){$('#sh').innerHTML=html;$('#mo').classList.add('on')}
function shut(){$('#mo').classList.remove('on');if(MQ.length)setTimeout(()=>{if(!$('#mo').classList.contains('on')&&MQ.length)MQ.shift()()},250)}
window.shut=shut;
$('#mo').addEventListener('click',e=>{if(e.target.id==='mo'&&!S.modalLock)shut()});
function card(id){const c=LI.cards[id];if(!c||S.seen[id])return;S.seen[id]=1;queue(()=>modal(`<p class="k">วิธีเล่น</p><h2>${c[0]}</h2><p class="big">${c[1]}</p><div class="acts"><button class="bt" onclick="shut()">เข้าใจแล้ว</button></div>`));save()}
/* ═══ fragments + waking ═══ */
function wakeReady(i){const x=D(i),c=C[i];if(c.cond>=0&&!isAwake(c.cond))return false;return x.p>=.3&&x.f>=needF()}
function gainFrag(n,zone){for(let k=0;k<n;k++){let t=-1;
  if(zone){const L=C.filter(c=>c.far===zone&&D(c.i).s==='far');if(L.length)t=L.sort((a,b)=>D(b.i).f-D(a.i).f)[0].i}
  if(t<0){const L=ROOMORD.slice(0,S.open).filter(i=>D(i).s==='sleep'&&!(C[i].cond>=0&&!isAwake(C[i].cond)&&D(i).f>=needF()));if(S.focus>=0&&L.includes(S.focus))t=S.focus;else if(L.length)t=L.sort((a,b)=>(D(b).p+D(b).f/needF())-(D(a).p+D(a).f/needF()))[0]}
  if(t<0){const A=S.d.map((x,i)=>i).filter(isAwake);if(A.length){const a=pick(A);D(a).xp=Math.min(30,D(a).xp+Q(a,'xp'));}continue}
  D(t).f++;S.st.frags++;tryWake(t)}}
function tryWake(i){const x=D(i);if((x.s==='sleep'||x.s==='far')&&wakeReady(i))wake(i);else paintDesk(i)}
function wake(i,quiet){const x=D(i),c=C[i];const wasFar=x.s==='far';x.s='awake';x.b=1;x.p=1;x.f=0;x.job='idle';x.st=Math.max(x.st,60);S.st.woke++;if(wasFar&&c.far==='tower')S.st.farTower++;
 if(!quiet){SF.wake();const o=document.createElement('div');o.className='pres';o.innerHTML=`<div><img src="${c.img}" alt=""><b>${E(c.n)}</b><small>${wasFar?'กลับมาจาก'+(LI.zones.find(z=>z.id===c.far)||{}).n+' · ':''}มา · PRESENT</small></div>`;document.body.appendChild(o);setTimeout(()=>o.remove(),1600)}
 LI.emit('wake',i);checkPages();paintRoom()}
function fadeOut(i){const x=D(i);leaveJob(i);x.s=C[i].far?'far':'sleep';x.p=.3;x.f=Math.floor(needF()*.5);x.b=0;S.st.faded++;S.st.woke--;
 toast('🌫 '+C[i].nick+' จางกลับเป็นรหัส · ต้องใช้เศษชื่อปลุกใหม่ (ระดับและความสัมพันธ์ยังอยู่)','r');checkPages()}
/* ═══ jobs ═══ */
function leaveJob(i){const x=D(i);if(x.job==='work'&&x.mc&&S.mc[x.mc]&&S.mc[x.mc].w===i)S.mc[x.mc].w=-1;if(x.job==='train')x.tr=null;x.mc=null;x.job='idle'}
function setJob(i,job,arg,quiet){const x=D(i);if(x.s!=='awake')return false;
 const full=j=>inJob(j).filter(k=>k!==i).length>=(j==='rest'?cap('dorm'):j==='guard'?cap('guard'):j==='med'||j==='staff'?cap('med'):j==='train'?cap('train'):99);
 if(job!=='idle'&&job!=='work'&&full(job)){if(!quiet)toast('เต็มแล้ว · อัปเกรดห้องเพื่อเพิ่มที่','r');return false}
 if(job==='work'){const m=S.mc[arg];if(!m||!m.b)return false;if(m.w>=0&&m.w!==i&&isAwake(m.w)){D(m.w).job='idle';D(m.w).mc=null}}
 if((job==='guard'||job==='work'||job==='staff')&&x.inj>=2){if(!quiet)toast(C[i].nick+' เจ็บอยู่ ทำงานไม่ได้','r');return false}
 leaveJob(i);x.job=job;if(job==='work'){x.mc=arg;S.mc[arg].w=i;S.st.assigned++}if(job==='guard')S.st.guarded++;
 LI.emit('job',i,job);reqCheck();return true}
function autoAssign(){const A=S.d.map((x,i)=>i).filter(i=>isAwake(i));let n=0;
 A.filter(i=>D(i).inj>=1).sort((a,b)=>D(b).inj-D(a).inj).forEach(i=>{if(D(i).job!=='med'&&setJob(i,'med',0,1))n++});
 A.filter(i=>D(i).job!=='med'&&D(i).job!=='train'&&D(i).st<25&&!Q(i,'noRest',0)).forEach(i=>{if(D(i).job!=='rest'&&setJob(i,'rest',0,1))n++});
 const free=()=>A.filter(i=>(D(i).job==='idle'||(D(i).job==='rest'&&D(i).st>=90))&&D(i).inj<2&&D(i).st>=25);
 LI.machines.forEach(m=>{const s=S.mc[m.id];if(!s.b||(s.w>=0&&isAwake(s.w)&&D(s.w).job==='work'))return;const L=free().sort((a,b)=>(C[b].role===m.role)-(C[a].role===m.role)||D(b).lv-D(a).lv);if(L.length&&setJob(L[0],'work',m.id,1))n++});
 while(inJob('guard').length<cap('guard')){const L=free().sort((a,b)=>(C[b].role==='fight')-(C[a].role==='fight')||D(b).lv-D(a).lv);if(!L.length||!setJob(L[0],'guard',0,1))break;n++}
 while(inJob('staff').length+inJob('med').length<cap('med')&&inJob('staff').length<1&&inJob('med').length){const L=free().filter(i=>C[i].role==='care');if(!L.length||!setJob(L[0],'staff',0,1))break;n++}
 free().filter(i=>D(i).st<90&&D(i).job==='idle').forEach(i=>{if(setJob(i,'rest',0,1))n++});
 toast(n?`⚡ จัดเวรแล้ว ${n} คน`:'ทุกคนมีงานที่เหมาะอยู่แล้ว','');renderAll();save()}
/* ═══ room ═══ */
const grid=$('#grid');let dEl={};
const JOBIC={idle:'💤',work:'🛠',guard:'🛡',rest:'🛏',med:'🏥',staff:'🩺',train:'🏋️',exp:'🧭'};
function deskBtn(c){const b=document.createElement('button');b.type='button';b.className='dk';b.dataset.i=c.i;
 b.innerHTML=`${c.img?`<img src="${c.img}" alt="" loading="lazy">`:''}<span class="sil"></span><span class="tg" hidden></span><span class="jb" hidden></span><span class="lv" hidden></span><span class="lb"><b></b><small></small><span class="br"><i></i></span><span class="sb"><i></i></span></span>`;
 b.onclick=e=>{if(e.target.closest('.jb'))personSheet(c.i);else tapDesk(c.i)};return b}
function buildGrid(){grid.innerHTML='';dEl={};ROOMORD.forEach(i=>{const b=deskBtn(C[i]);grid.appendChild(b);dEl[i]=b});const p=deskBtn(C[PI]);grid.appendChild(p);dEl[PI]=p;
 const fg=$('#farG');fg.innerHTML='';C.filter(c=>c.far).forEach(c=>{const b=deskBtn(c);fg.appendChild(b);dEl[c.i]=b})}
function paintDesk(i){const c=C[i],x=D(i),e=dEl[i];if(!e)return;
 const pos=ROOMORD.indexOf(i);const opened=c.pac?S.open>=10:c.far?true:pos<S.open;
 e.hidden=c.far?!(S.tabs.exp&&(x.s!=='far'||x.f>0||zoneOpen(LI.zones.find(z=>z.id===c.far)))):(!opened&&pos!==S.open)||(c.pac&&!opened);
 let cls='dk'+(c.pac?' pac':'');const tg=e.querySelector('.tg'),jb=e.querySelector('.jb'),lv=e.querySelector('.lv');tg.hidden=true;tg.className='tg';jb.hidden=true;lv.hidden=true;
 const nm=e.querySelector('.lb b'),sm=e.querySelector('.lb small'),br=e.querySelector('.br i'),sb=e.querySelector('.sb');sb.hidden=true;
 if(!opened&&!c.pac&&!c.far){cls+=' closed';nm.textContent='🔒';const dc=deskCost();sm.textContent='เปิดโต๊ะ · '+cstr(dc);br.style.width='0'}
 else if(c.pac){nm.textContent='▢';sm.textContent=c.cs;br.style.width='0';if(S.st.pacTap<1)cls+=' glow'}
 else if(x.s==='awake'){cls+=' awake'+(x.b<.3?' dim':'');nm.textContent=c.nick;sm.textContent=ROLE[c.role][0]+' '+c.cs;br.style.width=(x.b*100)+'%';
  if(S.tabs.fac){jb.hidden=false;jb.textContent=JOBIC[x.job]+moodIc(i);sb.hidden=false;sb.firstChild.style.width=cl(x.st/stMax(i)*100,0,100)+'%';sb.classList.toggle('lo',x.st<25)}
  if(x.lv){lv.hidden=false;lv.textContent='Lv'+x.lv}if(S.ev&&S.ev.k==='roll'&&S.ev.need&&S.ev.need.includes(i))cls+=' mark'}
 else if(x.s==='lost'){cls+=' lost';nm.textContent=c.nick;const L=S.lost[i];sm.textContent=L?('หลง · '+fT((L.t-now())/1000)):'หลง';br.style.width='0';tg.hidden=false;tg.className='tg r';tg.textContent=S.calls[i]?'📣':'❓'}
 else if(x.s==='far'){cls+=' far';const z=LI.zones.find(q=>q.id===c.far);nm.textContent=c.cs;sm.textContent='🧭 อยู่ที่'+(z?z.n:'');br.style.width=cl(x.f/needF()*100,0,100)+'%';tg.hidden=false;tg.className='tg b';tg.textContent='🧩 '+x.f+'/'+needF()}
 else{const wt=c.cond>=0&&!isAwake(c.cond);const prog=Math.min(1,x.p+x.f/needF()*.7);cls+=(S.focus===i?' foc':'')+(woke()<3&&i===ROOMORD.slice(0,S.open).find(k=>D(k).s==='sleep')?' glow':'');nm.textContent=c.cs;
  sm.textContent=wt?('รอ '+C[c.cond].nick+' ก่อน'):(x.p<.3?'แตะเพื่อมอง':'รอเศษชื่อ 🧩');br.style.width=(prog*100)+'%';tg.hidden=false;tg.className='tg'+(wt?' r':'');tg.textContent=wt?'⏳':'🧩 '+x.f+'/'+needF()}
 if(e.className!==cls)e.className=cls}
function paintRoom(){C.forEach(c=>paintDesk(c.i));const a=awake();$('#roomN').textContent=`ตื่นแล้ว ${a}/${N}`;
 const dc=deskCost();const db=$('#bDesk');db.hidden=!(woke()>=3)||S.open>=ROOMORD.length;db.disabled=!afford(dc);db.innerHTML=`🪑 เปิดโต๊ะ · ${cstr(dc)}`;
 $('#bAuto').hidden=!S.tabs.fac;$('#farH').hidden=!S.tabs.exp||!C.some(c=>c.far&&!dEl[c.i].hidden);
 $('#roomR').textContent=a?`หมึก ${inkRate().toFixed(1)}/วิ · 🧩 เศษชื่อมาจากสายพาน การสำรวจ และเหตุการณ์ · แตะโต๊ะเพื่อมอง${S.tabs.fac?' · แตะไอคอนมุมซ้ายเพื่อสั่งงาน':''}`:'แตะโต๊ะที่ส่องแสง แล้วรอ 🧩 จากสายพานด้านบน';reqPaint()}
function tapDesk(i){const c=C[i],x=D(i);if(!S.started)return;S.st.taps++;ac();
 if(c.pac){if(S.open<10)return;S.st.pacTap++;const g=2;S.ink+=g;floatAt(dEl[i],'+'+fm(g));SF.tap();if(S.st.pacTap%15===1)toast('…ไม่มีเสียงตอบ แต่โต๊ะอุ่นขึ้นนิดหนึ่ง','');checkPages();return}
 const pos=ROOMORD.indexOf(i);if(!c.far&&pos>=S.open){if(pos===S.open)buyDesk();return}
 if(x.s==='lost'){rescueMenu(i);return}
 if(x.s==='far'){toast(C[i].cs+' อยู่ที่'+(LI.zones.find(z=>z.id===c.far)||{}).n+' · ส่งทีมสำรวจไปหาเศษชื่อ','');return}
 if(x.s==='awake'){if(x.job==='exp'){toast(c.nick+' ออกสำรวจอยู่','');return}x.b=cl(x.b+.3,0,1);const g=.8*(1+awake()*.03)*inkMul();S.ink+=g;S.st.runInk+=g;floatAt(dEl[i],'+'+fm(g));SF.tap();
  if(S.ev&&S.ev.k==='roll'&&S.ev.need&&S.ev.need.includes(i)){S.ev.need=S.ev.need.filter(k=>k!==i);toast('มา · '+c.nick,'g')}paintDesk(i);return}
 if(x.p<.3){x.p=cl(x.p+.03,0,.3);S.ink+=.3;floatAt(dEl[i],'+👁');SF.tap();if(x.p>=.3)toast(c.cs+' เริ่มจำได้ลางๆ · รอ 🧩 '+needF()+' ชิ้น','')}
 else if(S.focus!==i){S.focus=i;toast('🎯 เศษชื่อชิ้นถัดไปจะไปที่ '+c.cs,'')}tryWake(i)}
function buyDesk(){const c=deskCost();if(!afford(c)){toast('ยังไม่พอ · '+cstr(c),'r');return}pay(c);S.open++;SF.buy();paintRoom();save()}
/* ═══ person sheet ═══ */
function personSheet(i){const c=C[i],x=D(i);if(x.s!=='awake')return;const opts=[['idle','💤 ว่าง',1],['rest','🛏 พัก','dorm'],['guard','🛡 เฝ้ายาม','guard'],['staff','🩺 เจ้าหน้าที่พยาบาล','med'],['med','🏥 นอนรักษา','med'],['train','🏋️ ไปห้องฝึก','train']].filter(o=>o[2]===1||rlv(o[2])>0);
 const ms=LI.machines.filter(m=>built(m.id));const tb=topBonds(i);
 modal(`<div class="ps"><img src="${c.img}" alt=""><div><p class="k">${ROLE[c.role].join(' ')} · ${E(c.cs)}</p><h2>${E(c.n)}</h2><p style="margin:0;color:var(--mu);font-size:13px">${E(c.t)} · Lv ${x.lv} ${moodIc(i)}</p></div></div>
 <div class="kv"><span>แรง</span><b>${Math.round(x.st)}/${Math.round(stMax(i))}</b><span>นิสัย</span><b>${E(c.q.n)}</b></div><p style="font-size:12.5px;color:var(--mu);margin:-4px 0 8px">${E(c.q.d)}</p>
 ${x.inj?`<p style="color:#ffb1aa">${['','🩹 ฟกช้ำ','🤕 บาดเจ็บ','🚑 อาการหนัก'][x.inj]} · ไปห้องพยาบาลเพื่อหายเร็ว</p>`:''}
 ${tb.length?`<p style="font-size:13px">♥ ${tb.map(([j,l])=>`${E(C[j].nick)} ${'♥'.repeat(l)}${isRival(i,j)?' ⚔️':''}`).join(' · ')}</p>`:''}
 <p class="k" style="margin-top:12px">ตอนนี้: ${JOBIC[x.job]} ${x.job==='work'&&x.mc?mdef(x.mc).n:''}</p>
 ${ms.length&&S.tabs.fac?`<div class="seg">${ms.map(m=>`<button data-m="${m.id}" class="${x.job==='work'&&x.mc===m.id?'on':''}">${m.ic} ${m.n}${S.mc[m.id].w>=0&&S.mc[m.id].w!==i&&isAwake(S.mc[m.id].w)?' ('+E(C[S.mc[m.id].w].nick)+')':''}</button>`).join('')}</div>`:''}
 <div class="seg">${opts.map(o=>`<button data-j="${o[0]}" class="${x.job===o[0]?'on':''}">${o[1]}</button>`).join('')}</div>
 <div class="acts"><button class="bt g" onclick="shut()">ปิด</button></div>`);
 $$('#sh [data-m]').forEach(b=>b.onclick=()=>{if(setJob(i,'work',b.dataset.m)){shut();renderAll();save()}});
 $$('#sh [data-j]').forEach(b=>b.onclick=()=>{const j=b.dataset.j;if(j==='train'){shut();goTab('trn');return}if(setJob(i,j)){shut();renderAll();save()}})}
window.personSheet=personSheet;
/* ═══ factory: machines, rooms, vigil ═══ */
function renderFac(){const p=$('#p-fac');const a=woke();
 const nx=LI.machines.filter(m=>!built(m.id)).sort((x,y)=>x.need-y.need)[0];const ms=LI.machines.filter(m=>built(m.id)||a>=m.need||m===nx);
 let h=`<h3>⚙️ เครื่องจักร <small>เครื่องละ 1 คน · ไม่มีคนคุม = 25%</small></h3>`+ms.map(m=>{const s=S.mc[m.id];
  if(!s.b){const ok=a>=m.need,c=mBuildCost(m);return `<div class="it ${ok?'':'lk'}"><span class="ic">${m.ic}</span><span class="tx"><b>${m.n} <em>ระดับ ${['','I','II','III'][m.tier]}</em></b><small>${m.d}</small>${ok?'':`<small style="color:var(--red)">ต้องตื่น ${m.need} คน (ตอนนี้ ${a})</small>`}</span><button class="bt b" data-b="${m.id}" ${ok&&afford(c)?'':'disabled'}>สร้าง · ${cstr(c)}</button></div>`}
  const w=s.w>=0&&isAwake(s.w)&&D(s.w).job==='work'?s.w:-1,c=mLvCost(m.id);
  return `<div class="it ${s.jam?'jam':''}"><span class="ic">${m.ic}</span><span class="tx"><b>${m.n} <em>LV ${s.lv+1}</em>${s.jam?` <em style="color:var(--red)">${s.jam>1?'เสียหาย':'ติดขัด'}</em>`:''}</b><small>${m.d}</small>
   <small style="color:var(--ink)">${w>=0?`👤 ${E(C[w].nick)} ${C[w].role===m.role?'· ถนัด +25%':''} ${moodIc(w)}`:'👤 ไม่มีคนคุม (ถนัด: '+ROLE[m.role].join(' ')+')'} · กำลัง ${Math.round(mOut(m.id)*100)}%</small></span>
   <span class="col">${s.jam?`<button class="bt r" data-f="${m.id}">${s.jam>1?'ซ่อม · 🖋 '+fm(repairCost()):'แก้'}</button>`:`<button class="bt b" data-u="${m.id}" ${afford(c)?'':'disabled'}>⬆ ${cstr(c)}</button>`}<button class="bt g" data-w="${m.id}">คน</button></span></div>`}).join('');
 const nr=LI.rooms.filter(r=>!rlv(r.id)&&a<r.need).sort((x,y)=>x.need-y.need)[0];const rs=LI.rooms.filter(r=>rlv(r.id)>0||a>=r.need||r===nr);
 if(rs.length)h+=`<h3>🏠 ห้อง <small>เพิ่มความจุ</small></h3>`+rs.map(r=>{const l=rlv(r.id),ok=a>=r.need,c=rCost(r.id),mx=l>=r.mx;
  return `<div class="it ${ok?'':'lk'}"><span class="ic">${r.ic}</span><span class="tx"><b>${r.n} <em>${l?'LV '+l:''}</em></b><small>${r.d}</small><small style="color:var(--ink)">${l?`ความจุ ${cap(r.id)}${r.id==='gate'?' ทีม · ทีมละ '+teamMax()+' คน':''}`:ok?'ยังไม่ได้สร้าง':'ต้องตื่น '+r.need+' คน'}</small></span><button class="bt b" data-r="${r.id}" ${ok&&!mx&&afford(c)?'':'disabled'}>${mx?'เต็ม':(l?'⬆ ':'สร้าง · ')+cstr(c)}</button></div>`}).join('');
 if(S.flag.vig){const ok=woke()>=12,used=new Set(S.keepers);
  h+=`<h3>🕯 เวรยาม <small>ส่งแล้ว ${S.vig} ครั้ง</small></h3><div class="it"><span class="ic">🕯</span><span class="tx"><b>ส่งปากกาให้เพื่อนถือ</b><small>หมึก แฟ้ม เวชภัณฑ์ และระดับเครื่องจักรเริ่มใหม่ (เครื่องที่สร้างแล้วยังอยู่) · <b style="color:var(--tx)">ชื่อ ระดับฝึก ความสัมพันธ์ ห้อง ไม่หาย</b></small><small style="color:var(--mem)">ได้ ✨ ${vigReward()}</small></span><button class="bt y" id="bVig" ${ok?'':'disabled'}>เลือกผู้เฝ้า</button></div>
  <h3>✨ ความทรงจำ <small>ถาวร · มี ✨ ${S.mem}</small></h3>${LI.perks.map(k=>{const l=P(k.id),mx=l>=k.mx,c=Math.ceil(k.c*Math.pow(k.m,l));return `<div class="it"><span class="ic">${k.ic}</span><span class="tx"><b>${k.n} <em>${mx?'MAX':'LV '+l}</em></b><small>${k.d}</small></span><button class="bt y" data-k="${k.id}" ${mx||S.mem<c?'disabled':''}>${mx?'เต็ม':'✨ '+c}</button></div>`}).join('')}
  <h3>กฎของผู้เฝ้า</h3>${LI.keepers.map(k=>{const u=used.has(k.n);return `<div class="it ${u?'':'lk'}"><span class="ic">${u?'✅':'🔒'}</span><span class="tx"><b>${E(k.n.split(' ')[0])} · ${k.law}</b><small>${u?k.e:k.d}</small></span></div>`}).join('')}`}
 p.innerHTML=h;
 p.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const m=mdef(b.dataset.b),c=mBuildCost(m);if(!afford(c))return;pay(c);S.mc[m.id].b=1;SF.buy();toast(m.ic+' สร้าง'+m.n+'แล้ว · สายพานยาวขึ้น','g');LI.emit('build',m.id);renderAll();save();checkGoal()});
 p.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const id=b.dataset.u,c=mLvCost(id);if(!afford(c))return;pay(c);S.mc[id].lv++;SF.buy();renderFac();save()});
 p.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const m=S.mc[b.dataset.f];if(m.jam>1){const c=repairCost();if(S.ink<c)return;S.ink-=c}m.jam=0;SF.ok();toast('🔧 ซ่อมแล้ว','g');renderFac();save()});
 p.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>workerPick(b.dataset.w));
 p.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const id=b.dataset.r,c=rCost(id);if(!afford(c))return;pay(c);S.rm[id]=rlv(id)+1;SF.buy();toast(rdef(id).ic+' '+rdef(id).n+' LV '+S.rm[id],'g');renderAll();save();checkGoal()});
 p.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=LI.perks.find(x=>x.id===b.dataset.k),c=Math.ceil(k.c*Math.pow(k.m,P(k.id)));if(S.mem<c)return;S.mem-=c;S.perk[k.id]=P(k.id)+1;SF.buy();renderFac();save()});
 const vb=$('#bVig');if(vb)vb.onclick=vigPick}
const repairCost=()=>Math.ceil(40*(1+woke()))
function workerPick(id){const m=mdef(id);const L=C.filter(c=>!c.pac&&isAwake(c.i)&&D(c.i).job!=='exp');
 modal(`<p class="k">${m.ic} ${m.n}</p><h2>ใครคุมเครื่องนี้</h2><p style="font-size:13px;color:var(--mu)">ถนัด: ${ROLE[m.role].join(' ')} (+25%) · กรอบเหลือง = ถนัด</p>
 <div class="pick">${L.map(c=>{const x=D(c.i);return `<button class="pk ${S.mc[id].w===c.i?'on':''} ${c.role===m.role?'pr':''}" data-p="${c.i}"><img src="${c.img}" alt=""><i>${JOBIC[x.job]}</i><span>${E(c.nick)} · ${Math.round(x.st)}</span></button>`}).join('')}</div>
 <div class="acts"><button class="bt g" onclick="shut()">ปิด</button></div>`);
 $$('#sh [data-p]').forEach(b=>b.onclick=()=>{if(setJob(+b.dataset.p,'work',id)){shut();renderAll();save()}})}
/* ═══ training ═══ */
function trChance(i){const x=D(i),l=x.lv;let b=l<50?95-l*.5:70-(l-50)*.5;b+=x.pity+Math.min(30,x.xp)+Q(i,'train',0);inJob('train').forEach(k=>{if(k!==i&&C[k].q.k==='Drill')b+=3});return cl(Math.round(b),1,99)}
function trCost(i){const l=D(i).lv;return{ink:Math.ceil(25*Math.pow(1.11,l)),files:l>=20?Math.ceil((l-15)/5):0}}
const trDur=i=>(20+D(i).lv*3)*TS;
const LVMAX=()=>100;
function renderTrn(){const p=$('#p-trn');const T=inJob('train');const slots=cap('train');
 let h=`<h3>🏋️ ห้องฝึก <small>${T.length}/${slots} ห้อง · สูงสุด Lv ${LVMAX()} · ระดับไม่หายตลอดเกม</small></h3>`;
 for(let k=0;k<slots;k++){const i=T[k];if(i==null){h+=`<div class="it"><span class="ic">🏋️</span><span class="tx"><b>ห้อง ${k+1} · ว่าง</b><small>เลือกคนเข้าฝึก</small></span><button class="bt b" data-pick="1">เลือกคน</button></div>`;continue}
  const x=D(i),c=trCost(i),ch=trChance(i),busy=x.tr&&x.tr.end>now();
  h+=`<div class="trn"><img src="${C[i].img}" alt=""><div class="tx"><b>${E(C[i].nick)} · Lv ${x.lv}</b><small>สำเร็จ ${ch}%${x.pity?' (+'+x.pity+'% จากที่พลาด)':''}${x.xp?' · 🧩+'+Math.round(Math.min(30,x.xp))+'%':''} · แรง ${Math.round(x.st)} ${x.lv>=50?'· พลาดอาจบาดเจ็บ':''}</small>
   ${busy?`<div class="pb"><i style="width:${cl((1-(x.tr.end-now())/(x.tr.dur*1e3))*100,0,100)}%"></i></div><small>กำลังฝึก · ${fT((x.tr.end-now())/1000)}</small>`:''}</div>
   <span class="col">${busy?'':`<button class="bt" data-t="${i}" ${afford(c)&&x.st>=20&&x.inj<2&&x.lv<LVMAX()?'':'disabled'}>${x.lv>=LVMAX()?'สูงสุด':'ฝึก · '+cstr(c)}</button>`}<button class="bt g" data-o="${i}">ออก</button></span></div>`}
 h+=`<p class="note">ระดับ 1–50 ไม่มีอะไรเสีย · หลัง 50 พลาดอาจบาดเจ็บหรือหมดแรง · พลาดแต่ละครั้ง +2% ครั้งถัดไป · 🧩 เศษชื่อซ้ำกลายเป็นโบนัสฝึก</p>`;
 p.innerHTML=h;
 p.querySelectorAll('[data-pick]').forEach(b=>b.onclick=trPick);
 p.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>trStart(+b.dataset.t));
 p.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{setJob(+b.dataset.o,'idle');renderTrn();save()})}
function trPick(){const L=C.filter(c=>!c.pac&&isAwake(c.i)&&!['train','exp'].includes(D(c.i).job));
 modal(`<p class="k">🏋️ ห้องฝึก</p><h2>ใครจะฝึก</h2><div class="pick">${L.map(c=>`<button class="pk" data-p="${c.i}"><img src="${c.img}" alt=""><i>Lv${D(c.i).lv}</i><span>${E(c.nick)} · ${Math.round(D(c.i).st)}</span></button>`).join('')}</div><div class="acts"><button class="bt g" onclick="shut()">ปิด</button></div>`);
 $$('#sh [data-p]').forEach(b=>b.onclick=()=>{if(setJob(+b.dataset.p,'train')){shut();renderTrn();save()}})}
function trStart(i){const x=D(i),c=trCost(i);if(!afford(c)||x.st<20||x.inj>=2)return;pay(c);x.st-=20;const dur=trDur(i);x.tr={end:now()+dur*1e3,dur};SF.tap();renderTrn();save()}
function trResolve(i){const x=D(i);x.tr=null;const ch=trChance(i);
 if(Math.random()*100<ch){x.lv++;x.pity=0;x.xp=0;S.st.trainOk++;S.st.maxLv=Math.max(S.st.maxLv,x.lv);SF.ok();
  const ms=x.lv%25===0;toast(`🏋️ ${C[i].nick} → Lv ${x.lv}${ms?' · ⭐ ถึงหลักสำคัญ!':''}`,ms?'y':'g');if(ms){S.mem+=x.lv/25;S.cur.mem=1}
  inJob('train').forEach(k=>{if(k!==i)addBond(i,k,3)})}
 else{x.pity+=2;S.st.trainFail++;SF.bad();let m='';if(x.lv>=51&&Math.random()<.3*Q(i,'hurt')){hurt(i,Math.random()<.7?1:2);m=' · บาดเจ็บ'}else if(x.lv>=51){x.st=0;m=' · หมดแรง'}
  toast(`❌ ${C[i].nick} ฝึกพลาด (Lv ${x.lv})${m} · ครั้งหน้า +${x.pity}%`,'r')}
 checkGoal();checkPages();if(tab==='trn')renderTrn();save()}
/* ═══ medical ═══ */
function hurt(i,lv){const x=D(i);x.inj=Math.max(x.inj,lv);x.ih=0;if(x.inj>=2&&['work','guard','staff'].includes(x.job))setJob(i,'idle',0,1)}
const healNeed=[0,600,3600,14400];
function healRate(i){const x=D(i);if(!x.inj)return 0;const inBed=x.job==='med';let r=1/(healNeed[x.inj]*TS);
 if(inBed){let staff=1;inJob('staff').forEach(k=>{staff+=.25*Q(k,'med')*(1+D(k).lv*.01)*(C[k].role==='care'?1.3:1)});r*=staff*(S.sup>0?1:.35)*(1+P('pHeal')*.25)*Lw('heal');
  if(S.d.some((y,j)=>j!==i&&y.s==='awake'&&blv(i,j)>=3))r*=1.25}
 else r*=x.inj===1?.3:x.inj===2?.05:0;return r}
function renderMed(){const p=$('#p-med');const B=inJob('med'),St=inJob('staff');const inj=C.filter(c=>isAwake(c.i)&&D(c.i).inj);
 let h=`<h3>🏥 ห้องพยาบาล <small>เตียง ${B.length}/${cap('med')} · 🧴 ${fm(S.sup)}</small></h3>`;
 h+=B.map(i=>{const x=D(i);return `<div class="trn"><img src="${C[i].img}" alt=""><div class="tx"><b>${E(C[i].nick)} · ${['','🩹 ฟกช้ำ','🤕 บาดเจ็บ','🚑 อาการหนัก'][x.inj]||'✅ หายแล้ว'}</b><div class="pb"><i style="width:${cl(x.ih*100,0,100)}%;background:var(--green)"></i></div><small>${x.inj?'หายใน '+fT((1-x.ih)/Math.max(1e-9,healRate(i))):'พร้อมกลับไปทำงาน'}</small></div><button class="bt g" data-o="${i}">ออก</button></div>`}).join('')||'<p class="note">ไม่มีคนนอนรักษา</p>';
 const waiting=inj.filter(c=>D(c.i).job!=='med');
 if(waiting.length)h+=`<h3>รอรักษา <small>คัดกรอง: หนักก่อน</small></h3>`+waiting.sort((a,b)=>D(b.i).inj-D(a.i).inj).map(c=>`<div class="it"><img class="av" src="${c.img}" alt=""><span class="tx"><b>${E(c.nick)} · ${['','🩹','🤕','🚑'][D(c.i).inj]}</b><small>${D(c.i).inj>=3?'ไม่หายเองถ้าไม่ได้นอนรักษา':'หายช้ามากนอกห้อง'}</small></span><button class="bt" data-a="${c.i}" ${B.length<cap('med')?'':'disabled'}>รับเข้าเตียง</button></div>`).join('');
 h+=`<h3>เจ้าหน้าที่ <small>${St.length} คน · 🩺 ดูแลถนัด · ยิ่ง Lv สูงยิ่งเร็ว</small></h3>`+St.map(i=>`<div class="it"><img class="av" src="${C[i].img}" alt=""><span class="tx"><b>${E(C[i].nick)} · Lv ${D(i).lv}</b><small>${E(C[i].q.n)}</small></span><button class="bt g" data-o="${i}">ออก</button></div>`).join('')+`<button class="bt b" id="bStaff" style="width:100%;margin-top:4px">+ เพิ่มเจ้าหน้าที่</button>`;
 h+=`<p class="note">🧴 เวชภัณฑ์มาจากตู้ยาและการสำรวจ · ไม่มีเวชภัณฑ์ = รักษาช้าลงมาก · เพื่อนที่สนิท ♥3 ขึ้นไปอยู่ในห้อง ช่วยให้หายเร็วขึ้น</p>`;
 p.innerHTML=h;
 p.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{setJob(+b.dataset.o,'idle');renderMed();save()});
 p.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{if(setJob(+b.dataset.a,'med'))renderMed();save()});
 $('#bStaff').onclick=()=>{const L=C.filter(c=>!c.pac&&isAwake(c.i)&&!D(c.i).inj&&!['staff','exp'].includes(D(c.i).job));modal(`<p class="k">🏥</p><h2>ใครช่วยดูแล</h2><div class="pick">${L.map(c=>`<button class="pk ${c.role==='care'?'pr':''}" data-p="${c.i}"><img src="${c.img}" alt=""><i>${ROLE[c.role][0]}</i><span>${E(c.nick)}</span></button>`).join('')}</div><div class="acts"><button class="bt g" onclick="shut()">ปิด</button></div>`);$$('#sh [data-p]').forEach(b=>b.onclick=()=>{if(setJob(+b.dataset.p,'staff')){shut();renderMed();save()}})}}
/* ═══ expeditions ═══ */
let tripDraft=null;
const zoneOpen=z=>z&&z.unlock(S);
function teamOdds(z,team,dur,bonus){let p=z.base+(bonus||0);team.forEach(i=>{p+=(z.good.includes(C[i].role)?10:4)+D(i).lv*.3+Q(i,'exp',0);if(D(i).st<=0)p-=10;if(D(i).inj)p-=8});
 for(let a=0;a<team.length;a++)for(let b=a+1;b<team.length;b++)p+=blv(team[a],team[b])*1.5;p-=(dur.r-1)*14;return cl(Math.round(p),5,97)}
function renderExp(){const p=$('#p-exp');const lostL=Object.keys(S.lost).map(Number);let h='';
 if(lostL.length)h+=`<h3>❓ มีคนหลง</h3>`+lostL.map(i=>{const L=S.lost[i],z=LI.zones.find(q=>q.id===L.z)||{};return `<div class="it lostc"><img class="av" src="${C[i].img}" alt=""><span class="tx"><b>${E(C[i].nick)} หลงอยู่ใน${z.n||'รอยต่อ'}</b><small>${S.calls[i]?'📣 กำลังเรียกชื่อ · กลับใน '+fT((S.calls[i]-now())/1000):'ชื่อจะแตกเป็นเศษใน '+fT((L.t-now())/1000)}</small></span>${S.calls[i]?'':`<button class="bt r" data-r="${i}">ตามหา</button>`}</div>`}).join('');
 if(S.trips.length)h+=`<h3>🧭 กำลังสำรวจ</h3>`+S.trips.map(t=>{const z=LI.zones.find(q=>q.id===t.z),el=(now()-t.t0)/1000,pc=cl(el/t.dur*100,0,100);
  return `<div class="trip"><div class="hd"><b>${t.rescue!=null?'🔦 ตามหา '+E(C[t.rescue].nick)+' · ':''}${z.ic} ${z.n}</b><span>${pc>=100?'<button class="bt b" data-c="'+t.id+'">รับผล</button>':fT(t.dur-el)}</span></div><div class="faces">${t.team.map(i=>`<img src="${C[i].img}" alt="">`).join('')}</div><div class="pb"><i style="width:${pc}%"></i></div></div>`}).join('');
 h+=`<h3>สถานที่ <small>ทีมพร้อมกัน ${S.trips.filter(t=>t.rescue==null).length}/${cap('gate')} · ทีมละ ${teamMax()} คน</small></h3>`+LI.zones.filter(z=>zoneOpen(z)||LI.zones.indexOf(z)<=LI.zones.findIndex(q=>!zoneOpen(q))).map(z=>{const op=zoneOpen(z);const far=C.filter(c=>c.far===z.id&&D(c.i).s==='far').length;
  return `<div class="it ${op?'':'lk'}"><span class="ic">${z.ic}</span><span class="tx"><b>${z.n} <em>${z.from}</em></b><small>${op?z.d:'🔒 สำรวจมากขึ้นเพื่อปลดล็อก'}</small>${op?`<small style="color:var(--ink)">พื้นฐาน ${z.base}% · ถนัด ${z.good.map(r=>ROLE[r][0]).join('')}${far?` · 🧩 มีเพื่อนหลงอยู่ ${far} คน`:''}</small>`:''}</span><button class="bt b" data-z="${z.id}" ${op&&S.trips.filter(t=>t.rescue==null).length<cap('gate')?'':'disabled'}>ส่งทีม</button></div>`}).join('');
 h+=`<p class="note">ทีมที่สนิทกัน (♥) สำเร็จง่ายขึ้น · กลับมาแล้วแรงลดตามระยะทาง · พลาดอาจบาดเจ็บหรือหลง</p>`;p.innerHTML=h;
 p.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>teamPick(b.dataset.z));p.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>finishTrip(+b.dataset.c));p.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>rescueMenu(+b.dataset.r))}
function teamPick(zid,rescueI){tripDraft={z:zid,team:[],dur:LI.durs[rescueI!=null?0:(S.st.trips?1:0)],rescue:rescueI};drawPick()}
function drawPick(){const T=tripDraft,z=LI.zones.find(q=>q.id===T.z);const av=C.filter(c=>!c.pac&&isAwake(c.i)&&D(c.i).job!=='exp'&&D(c.i).inj<2&&D(c.i).st>=15);
 const first=S.st.trips===0&&T.rescue==null;if(first)T.dur={s:30,n:'30 วิ (ครั้งแรก)',k:1,r:.4};
 const pt=T.rescue!=null?partnerOf(T.rescue):-1;let bonus=0;if(T.rescue!=null){bonus=Lw('rescue',0);T.team.forEach(i=>{if(blv(i,T.rescue)>=4)bonus+=30;else if(i===pt)bonus+=25;bonus+=Q(i,'rescue',0)})}
 const odds=first?100:teamOdds(z,T.team,T.dur,bonus);
 modal(`<p class="k">${T.rescue!=null?'ทีมค้นหา':'ส่งทีมสำรวจ'}</p><h2>${z.ic} ${z.n}</h2>${T.rescue!=null?`<p>ไปตาม <b>${E(C[T.rescue].nick)}</b> กลับมา · เพื่อน ♥4+ ไปด้วย +30%</p>`:`<p>${z.d}</p>`}
 ${T.rescue==null&&!first?`<div class="seg">${LI.durs.map((d,k)=>`<button data-d="${k}" class="${d===T.dur?'on':''}">${d.n}</button>`).join('')}</div>`:''}
 <p style="margin:6px 0 0;font-size:13px;color:var(--mu)">เลือกได้ ${teamMax()} คน · ถนัด ${z.good.map(r=>ROLE[r].join(' ')).join(' / ')} · กรอบทอง = สนิทกับคนในทีม · ตัวเลข = แรง</p>
 <div class="pick">${av.map(c=>{const on=T.team.includes(c.i),pr=!on&&(T.team.some(t=>blv(t,c.i)>=2)||(T.rescue!=null&&blv(c.i,T.rescue)>=3));return `<button class="pk ${on?'on':''} ${pr?'pr':''}" data-p="${c.i}"><img src="${c.img}" alt=""><i>${ROLE[c.role][0]}</i><span>${E(c.nick)} · ${Math.round(D(c.i).st)}</span></button>`}).join('')||'<p>ยังไม่มีใครว่าง (ต้องมีแรง 15+ และไม่เจ็บหนัก)</p>'}</div>
 <div class="odds"><span>${first?'ครั้งแรก · ปลอดภัย':'โอกาสสำเร็จ'}</span><b style="color:${odds>=70?'var(--green)':odds>=45?'var(--mem)':'var(--red)'}">${odds}%</b></div>
 <div class="acts"><button class="bt b" id="goT" ${T.team.length?'':'disabled'}>ส่ง ${T.team.length} คน · ${T.dur.n}</button><button class="bt g" onclick="shut()">ยกเลิก</button></div>`);
 $$('#sh [data-p]').forEach(b=>b.onclick=()=>{const i=+b.dataset.p;if(T.team.includes(i))T.team=T.team.filter(x=>x!==i);else if(T.team.length<teamMax())T.team.push(i);drawPick()});
 $$('#sh [data-d]').forEach(b=>b.onclick=()=>{T.dur=LI.durs[+b.dataset.d];drawPick()});$('#goT').onclick=()=>{startTrip(T,odds,first);shut()}}
function startTrip(T,odds,first){const dur=T.dur.s*TS;const t={id:now(),z:T.z,team:T.team.slice(),t0:now(),dur,k:T.dur.k,r:T.dur.r,odds,first,rescue:T.rescue};
 T.team.forEach(i=>{leaveJob(i);D(i).job='exp'});S.trips.push(t);if(T.rescue==null)S.st.trips++;toast('🧭 ส่งทีมแล้ว · กลับใน '+fT(dur),'');reqCheck();renderAll();save();checkGoal()}
function finishTrip(id,quiet){const t=S.trips.find(x=>x.id===id);if(!t||(now()-t.t0)/1000<t.dur)return null;S.trips=S.trips.filter(x=>x!==t);
 const z=LI.zones.find(q=>q.id===t.z);const ok=Math.random()*100<t.odds;const res={ok,z,ink:0,mem:0,frag:0,sup:0,lost:null,hurt:[],rescued:null};
 t.team.forEach(i=>{const x=D(i);if(x.job==='exp')x.job='idle';x.st=Math.max(0,x.st-(t.first?2:10*Math.sqrt(t.k)*Q(i,'expDrain')))});
 if(t.rescue!=null){if(ok){rescueDone(t.rescue);res.rescued=t.rescue;t.team.forEach(i=>addBond(i,t.rescue,15))}}
 else{const mul=t.k*(1+t.team.length*.35)*inkMul();res.ink=Math.round(z.ink*mul*(ok?1:.3));
  if(ok){res.frag=t.first?2:1+Math.floor(t.k/5);const luck=Math.max(...t.team.map(i=>Q(i,'luck')));if(Math.random()<z.mem*Math.min(3,t.k/2+.5)*luck)res.mem=1+(t.k>=22?1:0);if(Math.random()<z.sup)res.sup=Math.ceil(t.k*1.5);S.st.zoneOk[z.id]=(S.st.zoneOk[z.id]||0)+1}
  if(!ok&&!t.first){t.team.forEach(i=>{if(Math.random()<z.hurt*Q(i,'hurt')*(D(i).st<=0?1.5:1)){hurt(i,Math.random()<.65?1:2);res.hurt.push(i)}});
   if(Math.random()<Math.min(.9,z.lose*t.r*4*Lw('lose'))){const L=t.team.filter(i=>Math.random()>(1-Q(i,'lose')));const v=pick(L.length?L:t.team);loseOne(v,z.id);res.lost=v}}
  S.ink+=res.ink;S.st.runInk+=res.ink;S.mem+=res.mem;S.sup+=res.sup;if(res.sup)S.cur.sup=1;if(res.mem)S.cur.mem=1;if(res.frag)gainFrag(res.frag,z.id)}
 LI.emit('tripEnd',t,res);checkPages();if(!quiet)showLoot(res,t);renderAll();save();checkGoal();return res}
function showLoot(r,t){if(t.rescue!=null){queue(()=>modal(r.rescued!=null?`<p class="k">ทีมค้นหากลับมาแล้ว</p><h2>เจอแล้ว 💛</h2><p class="big"><b>${E(C[r.rescued].nick)}</b> กลับเข้าห้อง แถบความทรงจำเหลือครึ่งหนึ่ง</p><p class="qt">คนที่ไม่ถูกมองจะจาง แต่คนที่ถูกตามหาจะกลับมา</p><div class="acts"><button class="bt" onclick="shut()">กลับเข้าห้อง</button></div>`:`<p class="k">ทีมค้นหากลับมาแล้ว</p><h2>ยังไม่เจอ</h2><p>ทีมกลับมาครบ ไม่มีใครหลงเพิ่ม ลองอีกครั้ง หรือใช้วิธีอื่น</p><div class="acts"><button class="bt" onclick="shut()">ตกลง</button></div>`));return}
 queue(()=>{modal(`<p class="k">${r.z.ic} ${r.z.n} · ทีมกลับมาแล้ว</p><h2>${r.ok?'สำเร็จ':'ไม่ค่อยดีนัก'}</h2><div class="loot"><span>🖋 +${fm(r.ink)}</span>${r.frag?`<span>🧩 +${r.frag}</span>`:''}${r.mem?`<span>✨ +${r.mem}</span>`:''}${r.sup?`<span>🧴 +${r.sup}</span>`:''}</div>
 ${r.hurt.length?`<p style="color:#ffb1aa">🩹 บาดเจ็บ: ${r.hurt.map(i=>E(C[i].nick)).join(', ')}${S.tabs.med?' · พาไปห้องพยาบาล':''}</p>`:''}
 ${r.lost!=null?`<p class="big" style="color:#ffd2cd">❓ <b>${E(C[r.lost].nick)}</b> หลงอยู่ข้างใน</p><p>คุณมี 3 วันไปตามเขากลับมา</p>`:''}
 <div class="acts">${r.lost!=null?`<button class="bt r" onclick="rescueMenu(${r.lost})">ไปตามหาตอนนี้</button>`:''}<button class="bt ${r.lost!=null?'g':''}" onclick="shut()">ตกลง</button></div>`);if(r.lost!=null)S.seen.lost=1})}
window.rescueMenu=rescueMenu;
function loseOne(i,z){leaveJob(i);D(i).s='lost';S.lost[i]={z,t:now()+3*864e5*TS};S.st.lost++;SF.bad();LI.emit('lost',i)}
function rescueDone(i){delete S.lost[i];delete S.calls[i];const x=D(i);x.s='awake';x.job='idle';x.b=.5;x.st=Math.min(x.st,40);hurt(i,1);S.st.rescued++;SF.ok();toast('💛 '+C[i].nick+' กลับมาแล้ว','g');LI.emit('rescue',i);checkPages()}
const todayK=()=>new Date(now()+7*36e5).toISOString().slice(0,10);
const callCost=()=>Math.ceil(40*Math.pow(1.35,woke()/3)*(1-P('pCall')*.3));
function rescueMenu(i){const L=S.lost[i];if(!L)return;const z=LI.zones.find(q=>q.id===L.z)||LI.zones[0];const cc=callCost(),tOK=S.tallyDay!==todayK();
 modal(`<p class="k">❓ ${z.ic} ${z.n}</p><h2>ตามหา ${E(C[i].nick)}</h2><p>ชื่อจะแตกเป็นเศษใน <b>${fT((L.t-now())/1000)}</b></p>
 <div class="acts"><button class="ch" data-m="search"><span style="font-size:24px">🔦</span><span class="tx"><b>ส่งทีมค้นหา</b><small>เพื่อน ♥4+ ไปด้วย +30% · คู่หู +25% · ล้มเหลวก็ไม่มีใครหลงเพิ่ม</small></span></button>
  <button class="ch" data-m="call" ${S.ink<cc?'disabled':''}><span style="font-size:24px">📣</span><span class="tx"><b>เรียกชื่อ</b><small>ใช้ 🖋 ${fm(cc)} · กลับแน่นอนใน ${P('pCall')?'20':'30'} นาที</small></span><span class="pc">100%</span></button>
  <button class="ch" data-m="tally" ${tOK?'':'disabled'}><span style="font-size:24px">🦊</span><span class="tx"><b>ให้แทลลี่นับ</b><small>${tOK?'ฟรี · วันละครั้ง · จิ้งจอกจะเหนื่อย ชั่วโมงสีเทาครั้งหน้านานขึ้น':'ใช้ไปแล้ววันนี้'}</small></span><span class="pc">100%</span></button>
  <button class="bt g" onclick="shut()">ไว้ก่อน</button></div>`);
 $$('#sh [data-m]').forEach(b=>b.onclick=()=>{const m=b.dataset.m;if(m==='search'){teamPick(L.z,i)}
  else if(m==='call'){if(S.ink<cc)return;S.ink-=cc;S.calls[i]=now()+(P('pCall')?20:30)*6e4*TS;shut();toast('📣 เรียกชื่อ '+C[i].nick+' แล้ว','');renderAll();save()}
  else{S.tallyDay=todayK();S.flag.tallyTired=1;shut();rescueDone(i);toast('🦊 แทลลี่ยกหัวขึ้น นับเขากลับมา แล้วขดตัวหลับต่อ','y');renderAll();save()}})}
/* ═══ events + raids ═══ */
const guardBonus=()=>Math.min(20,inJob('guard').length*2)+S.d.reduce((a,x,i)=>a+(x.s==='awake'?Q(i,'ev',0):0),0);
LI.add({events:[
 {k:'grey',n:'ชั่วโมงสีเทา',d:'ทุกคนจางเร็วขึ้น · แตะคนที่แถบแดง ห้ามให้ใครจาง',len:40,min:4,start(ev){ev.fell=0;document.body.classList.add('grey');goTab('room');if(S.flag.tallyTired){ev.left+=15;S.flag.tallyTired=0}},end(){document.body.classList.remove('grey')},ok:ev=>ev.fell===0,fail(){S.d.filter(x=>x.s==='awake').sort((a,b)=>a.b-b.b).slice(0,3).forEach(x=>x.b*=.5);return 'แถบของ 3 คนลดลงครึ่งหนึ่ง'}},
 {k:'flick',n:'ตะเกียงกะพริบ',d:'แตะปุ่มให้ครบ 8 ครั้ง',len:20,min:3,need:()=>built('lamp'),btn:'🏮 ประคอง',start(ev){ev.c=0},press(ev){ev.c++;$('#evD').textContent=`ประคองแล้ว ${ev.c}/8`;return ev.c>=8},ok:ev=>ev.c>=8,fail(){S.deb.lamp=now()+30*6e4;return 'ตะเกียงทำงานครึ่งเดียว 30 นาที'}},
 {k:'spill',n:'หมึกหก',d:'เช็ดคราบหมึกให้ทัน (แตะ 5 ครั้ง)',len:15,min:3,start(ev){ev.c=0;spillSpawn(ev)},end(){$$('.spill').forEach(s=>s.remove())},ok:ev=>ev.c>=5,fail(){const l=Math.floor(S.ink*.15);S.ink-=l;return 'เสียหมึก '+fm(l)}},
 {k:'roll',n:'ขานชื่อ',d:'แทลลี่ละเมอขานชื่อ แตะโต๊ะที่กะพริบให้ครบ',len:30,min:6,start(ev){const L=S.d.map((x,i)=>i).filter(i=>isAwake(i)&&D(i).job!=='exp');ev.need=L.sort(()=>Math.random()-.5).slice(0,4);ev.all=ev.need.slice();goTab('room')},ok:ev=>!ev.need.length,fail(ev){ev.all.forEach(i=>S.deb['d'+i]=now()+36e5);return 'คนที่ไม่ได้ขานชื่อจางเร็วขึ้น 1 ชม.'}},
 {k:'jam',n:'เครื่องติดขัด',d:'แตะปุ่มซ่อม 5 ครั้ง ก่อนเครื่องหยุด',len:20,min:5,btn:'🔧 ซ่อม',need:()=>LI.machines.some(m=>built(m.id)&&!S.mc[m.id].jam&&!(S.mc[m.id].w>=0&&Q(S.mc[m.id].w,'nojam',0))),start(ev){const L=LI.machines.filter(m=>built(m.id)&&!S.mc[m.id].jam&&!(S.mc[m.id].w>=0&&Q(S.mc[m.id].w,'nojam',0)));ev.m=pick(L).id;ev.c=0;$('#evT').textContent='⚠️ '+mdef(ev.m).n+'ติดขัด'},press(ev){ev.c++;$('#evD').textContent=`ซ่อมแล้ว ${ev.c}/5`;return ev.c>=5},ok:ev=>ev.c>=5,fail(ev){S.mc[ev.m].jam=1;return mdef(ev.m).n+'หยุดทำงาน · ไปแก้ในโรงงาน'}}]});
function spillSpawn(ev){$$('.spill').forEach(s=>s.remove());if(!S.ev||S.ev!==ev||ev.c>=5)return;const b=document.createElement('button');b.className='spill';b.textContent='💧';b.setAttribute('aria-label','เช็ดหมึก');b.style.left=rr(10,Math.max(20,innerWidth-90))+'px';b.style.top=rr(140,Math.max(160,innerHeight-200))+'px';b.onclick=()=>{ev.c++;SF.tap();$('#evD').textContent=`เช็ดแล้ว ${ev.c}/5`;b.remove();if(ev.c>=5)evEnd(true);else spillSpawn(ev)};document.body.appendChild(b)}
function evStart(){const a=woke();const L=LI.events.filter(e=>a>=(e.min||0)&&(!e.need||e.need()));if(!L.length){S.evNext=now()+6e4;return}const d=pick(L);const ev={k:d.k,left:(d.len+guardBonus())*(1+P('pWarn')*.25)};S.ev=ev;
 $('#ev').classList.add('on');$('#evT').textContent='⚠️ '+d.n;$('#evD').textContent=d.d+(guardBonus()?` · 🛡 +${guardBonus()} วิจากยาม`:'');d.start&&d.start(ev);SF.alarm();const b=$('#evB');b.hidden=!d.btn;if(d.btn){b.textContent=d.btn;b.onclick=()=>{if(S.ev===ev&&d.press&&d.press(ev))evEnd(true)}}paintRoom()}
function evEnd(win){const ev=S.ev;if(!ev)return;const d=LI.events.find(x=>x.k===ev.k);S.ev=null;d.end&&d.end(ev);$('#ev').classList.remove('on');if(win===undefined)win=d.ok(ev);
 if(win){const r=Math.ceil(20+woke()*6+inkRate()*30);S.ink+=r;S.st.evOk++;S.morale=cl(S.morale+3,0,100);let ex='';if(Math.random()<.4){gainFrag(1);ex=' · 🧩 +1'}toast(`✅ ${d.n} · ผ่าน · 🖋 +${fm(r)}${ex}`,'g');SF.ok()}
 else{const m=d.fail(ev);S.st.evFail++;S.morale=cl(S.morale-4,0,100);toast(`❌ ${d.n} · ${m}`,'r');SF.bad()}
 S.evNext=now()+rr(600,1200)*1e3*TS*Lw('evGap');LI.emit('event',ev.k,win);renderAll();save();checkGoal()}
function raidPower(){let g=0;const G=inJob('guard');G.forEach(i=>{const x=D(i);g+=(10+x.lv*1.5)*(C[i].role==='fight'?1.3:1)*Q(i,'guard')*(x.st>0?1:.4)*(x.inj?.5:1)});
 for(let a=0;a<G.length;a++)for(let b=a+1;b<G.length;b++){if(blv(G[a],G[b])>=2)g*=1.05}return g}
const raidEnemy=()=>15+woke()*3.5+S.vig*12+S.st.raidWin*2;
function raidStart(){S.raid={t:now()+12e3};SF.alarm();$('#ev').classList.add('on');$('#evT').textContent='🌑 Hollow กำลังบุกห้อง!';$('#evB').hidden=false;$('#evB').textContent='🛡 จัดยาม';$('#evB').onclick=()=>{goTab('room');autoAssign()};toast('🌑 Hollow กำลังมา · ตั้งยามให้ทันใน 12 วินาที','r')}
function raidEnd(){S.raid=null;$('#ev').classList.remove('on');const G=inJob('guard'),g=raidPower(),e=raidEnemy();const win=g>=e||Math.random()<g/e;
 if(win){const ink=Math.ceil(30*woke());S.ink+=ink;S.sup+=2;S.cur.sup=1;S.st.raidWin++;gainFrag(g>1.5*e?2:1);G.forEach(i=>{if(Math.random()<.12)hurt(i,1)});S.morale=cl(S.morale+5,0,100);SF.ok();toast(`🛡 ยามกัน Hollow ได้ (${Math.round(g)} vs ${Math.round(e)}) · 🖋 +${fm(ink)} · 🧩 · 🧴 +2`,'g');G.forEach((a,k)=>G.slice(k+1).forEach(b=>addBond(a,b,4)))}
 else{const L=LI.machines.filter(m=>built(m.id));const m=pick(L);S.mc[m.id].jam=2;G.forEach(i=>{if(Math.random()<.4)hurt(i,2)});const vic=S.d.map((x,i)=>i).filter(i=>isAwake(i)&&!G.includes(i)&&D(i).job!=='exp');if(vic.length)hurt(pick(vic),1);S.st.raidLose++;S.morale=cl(S.morale-8,0,100);SF.bad();toast(`🌑 Hollow ฝ่าเข้ามาได้ (${Math.round(g)} vs ${Math.round(e)}) · ${m.n}เสียหาย · มีคนเจ็บ`,'r')}
 S.raidNext=now()+rr(15,30)*6e4*TS;checkPages();renderAll();save()}
/* ═══ requests ═══ */
function reqNew(){const A=S.d.map((x,i)=>i).filter(i=>isAwake(i)&&D(i).job!=='exp');if(A.length<4)return;const i=pick(A);const types=[['rest','อยากพักสักหน่อย ขอไปหอนอนได้ไหม',()=>rlv('dorm')>0]];
 if(S.tabs.exp)types.push(['trip','อยากออกไปข้างนอกบ้าง ส่งผมไปสำรวจรอบหน้าได้ไหม',()=>true]);if(rlv('train'))types.push(['train','อยากลองฝึกดู ให้ผมเข้าห้องฝึกหน่อย',()=>true]);
 const fr=topBonds(i,1)[0];if(fr&&isAwake(fr[0])&&S.tabs.fac)types.push(['with','อยากทำงานข้างๆ '+C[fr[0]].nick,()=>true,fr[0]]);
 const T=pick(types.filter(t=>t[2]()));if(!T)return;S.req={i,k:T[0],t:T[1],w:T[3],end:now()+12*6e4*TS};paintRoom()}
function reqCheck(){const r=S.req;if(!r)return;const x=D(r.i);let ok=false;if(r.k==='rest')ok=x.job==='rest';if(r.k==='trip')ok=x.job==='exp';if(r.k==='train')ok=x.job==='train';if(r.k==='with')ok=x.job==='work'&&D(r.w).job==='work';
 if(ok){S.req=null;S.morale=cl(S.morale+4,0,100);const A=S.d.map((y,j)=>j).filter(j=>isAwake(j)&&j!==r.i);const b=r.w!=null?r.w:(A.length?pick(A):-1);if(b>=0)addBond(r.i,b,12);toast(`💬 ${C[r.i].nick}: ขอบคุณนะ · ขวัญกำลังใจ +4 · ♥`,'g');paintRoom()}}
function reqPaint(){const b=$('#req');const r=S.req;if(!r){b.hidden=true;return}b.hidden=false;b.innerHTML=`<img src="${C[r.i].img}" alt=""><span><b>${E(C[r.i].nick)}</b> ${E(r.t)}<small>หมดเวลาใน ${fT((r.end-now())/1000)}</small></span><button class="bt b" id="reqOk">ตกลง</button><button class="bt g" id="reqNo">ไว้ก่อน</button>`;
 $('#reqOk').onclick=()=>{if(r.k==='rest')setJob(r.i,'rest');else if(r.k==='trip'){goTab('exp');toast('เลือกสถานที่ แล้วใส่ '+C[r.i].nick+' ในทีม','')}else if(r.k==='train'){if(setJob(r.i,'train'))goTab('trn')}else if(r.k==='with'){const m=LI.machines.filter(q=>built(q.id)&&!(S.mc[q.id].w>=0&&isAwake(S.mc[q.id].w)));if(m.length>=2||(m.length>=1&&D(r.w).job==='work')){if(D(r.w).job!=='work')setJob(r.w,'work',m.shift().id);setJob(r.i,'work',m.shift()?m[0]?m[0].id:LI.machines.find(q=>built(q.id)&&S.mc[q.id].w!==r.w).id:LI.machines.find(q=>built(q.id)&&S.mc[q.id].w!==r.w).id)}else toast('เครื่องว่างไม่พอ','r')}reqCheck();renderAll();save()};
 $('#reqNo').onclick=()=>{S.req=null;S.morale=cl(S.morale-2,0,100);paintRoom()}}
/* ═══ chatter ═══ */
function chatter(){if(tab!=='room')return;const A=S.d.map((x,i)=>i).filter(i=>isAwake(i)&&D(i).job!=='exp'&&dEl[i]&&!dEl[i].hidden);if(!A.length)return;
 if(Math.random()<.2){bubbleAt($('#stage'),pick(LI.chat.fox),true);return}
 const i=pick(A),x=D(i);let L=LI.chat[x.job==='staff'?'med':x.job]||LI.chat.idle;const rv=A.find(j=>j!==i&&D(j).job===x.job&&isRival(i,j));if(rv!=null&&Math.random()<.5)L=LI.chat.rival;bubbleAt(dEl[i],pick(L))}
function bubbleAt(el,t,fox){if(!el)return;const r=el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const b=document.createElement('div');b.className='bub'+(fox?' fox':'');b.textContent=t;b.style.left=cl(r.left+(fox?r.width-150:8),6,innerWidth-170)+'px';b.style.top=(r.top+(fox?r.height-60:4))+'px';document.body.appendChild(b);setTimeout(()=>b.remove(),3200)}
/* ═══ vigil ═══ */
const vigReward=()=>Math.max(1,Math.floor(woke()/4+Math.sqrt(S.st.runInk/500)+S.st.maxLv/20));
function vigPick(){const used=new Set(S.keepers);const av=LI.keepers.filter(k=>!used.has(k.n));
 modal(`<p class="k">เวรยาม · PASS THE PEN</p><h2>ส่งปากกาให้ใคร</h2><p class="big">ไม่ใช่เพราะคุณอ่อนแอ เพราะไม่มีใครควรถือคนเดียว</p><div class="acts">${av.map(k=>{const i=idxOf(k.n),can=i>=0&&isAwake(i);return `<button class="ch" data-k="${E(k.n)}" ${can?'':'disabled'}>${i>=0?`<img src="${C[i].img}" alt="" style="width:44px;height:44px;border-radius:50%;object-fit:cover">`:''}<span class="tx"><b>${E(k.n.split(' ')[0])} · ${k.law}</b><small>${can?k.e:'ต้องปลุกเขาก่อน'}</small></span></button>`}).join('')}${!av.length?`<button class="ch" data-k="_"><span class="tx"><b>ส่งต่อให้ทั้งห้อง</b></span></button>`:''}<button class="bt g" onclick="shut()">ยังถือเอง</button></div>`);
 $$('#sh [data-k]').forEach(b=>b.onclick=()=>doVig(b.dataset.k))}
function doVig(n){const k=LI.keepers.find(x=>x.n===n);const g=vigReward();S.mem+=g;S.cur.mem=1;if(k){S.keepers.push(k.n);k.f(S.law)}S.vig++;S.yr+=12;
 S.ink=0;S.files=0;S.sup=Math.min(S.sup,5);S.st.runInk=0;Object.values(S.mc).forEach(m=>{m.lv=0;m.jam=0});
 S.d.forEach((x,i)=>{if(x.s==='awake'){x.b=Math.max(x.b,.7);x.st=stMax(i)}});S.ev=null;$('#ev').classList.remove('on');document.body.classList.remove('grey');
 LI.emit('vigil',n);shut();toast(`🕯 ส่งปากกาให้ ${n==='_'?'ทั้งห้อง':n.split(' ')[0]} · ✨ +${g} · สิบสองปีผ่านไป ข้างนอกยังคือคืนเดิม`,'y');checkPages();renderAll();save();checkGoal()}
/* ═══ book ═══ */
function checkPages(){let n=0;LI.pages.forEach(p=>{if(!S.pages.includes(p.i)&&p.f(S)){S.pages.push(p.i);n++}});if(n){toast('📖 บันทึกใหม่ '+n+' หน้า','y');$('#dBook').hidden=false}}
let bookTab='class';
function renderBook(){const p=$('#p-book');$('#dBook').hidden=true;
 let h=`<div class="seg">${[['class','📒 รุ่น'],['scenes','💗 ความทรงจำ'],['diary','📖 บันทึก'],['upd','📜 อัปเดต']].map(([k,l])=>`<button data-bt="${k}" class="${bookTab===k?'on':''}">${l}</button>`).join('')}</div>`;
 if(bookTab==='class'){const known=C.filter(c=>!c.pac);h+=`<h3>📒 สมุดรุ่น <small>ตื่นแล้ว ${woke()}/${N}</small></h3><div class="book">${known.map(c=>{const x=D(c.i),aw=x.s==='awake'||x.s==='lost';return `<button class="bk ${aw?'':'unk'}" data-p="${c.i}">${aw?`<img src="${c.img}" alt="">`:'<span class="q">?</span>'}<span>${aw?E(c.nick):E(c.cs)}${x.lv?' · Lv'+x.lv:''}</span></button>`}).join('')}</div>`}
 else if(bookTab==='scenes'){h+=`<h3>💗 ความทรงจำ <small>${S.scenes.length} ฉาก · ได้เมื่อคู่ไหนสนิทถึง ♥3 และ ♥5</small></h3>`+(S.scenes.slice().reverse().map(s=>`<div class="pg"><b>${E(C[s.a].nick)} &amp; ${E(C[s.b].nick)} · ♥${s.lv}</b><p>${E(s.t)}</p></div>`).join('')||'<p class="note">ให้เพื่อนทำงาน เฝ้ายาม พัก หรือสำรวจด้วยกัน แล้วความทรงจำจะกลับมา</p>')}
 else if(bookTab==='diary'){h+=`<h3>📖 บันทึก <small>${S.pages.length}/${LI.pages.length}</small></h3>`+LI.pages.map(g=>{const k=S.pages.includes(g.i);return `<div class="pg ${k?'':'lk'}"><b>${k?g.n:'🔒 ยังไม่พบ'}</b><p>${k?g.th:'<span style="font:13px var(--sans);color:var(--mu)">หน้านี้จะเขียนตัวเองเมื่อคุณทำบางสิ่ง</span>'}</p></div>`}).join('')}
 else h+=LI.updates.slice().reverse().map(u=>`<div class="it"><span class="tx"><b>v${u.v} <em>${u.d}</em></b>${u.l.map(x=>`<small>• ${x}</small>`).join('')}</span></div>`).join('')+`<p class="note">Q5 ของห้าคำถาม · <b style="color:var(--ember)">คุณทิ้งอะไรไว้</b></p>`;
 p.innerHTML=h;p.querySelectorAll('[data-bt]').forEach(b=>b.onclick=()=>{bookTab=b.dataset.bt;renderBook()});p.querySelectorAll('.bk').forEach(b=>b.onclick=()=>bookPage(+b.dataset.p))}
function bookPage(i){const c=C[i],x=D(i),aw=x.s==='awake'||x.s==='lost';if(!aw){toast(c.far?'อยู่ที่'+(LI.zones.find(z=>z.id===c.far)||{}).n+' · ยังไม่ได้พบ':'ยังจำชื่อไม่ได้','');return}
 const tb=topBonds(i,5);const sc=S.scenes.filter(s=>s.a===i||s.b===i);
 modal(`<div class="ps"><img src="${c.img}" alt=""><div><p class="k">${ROLE[c.role].join(' ')} · ${E(c.cs)}</p><h2>${E(c.n)}</h2><p style="margin:0;color:var(--mu);font-size:13px">${E(c.t)} · Lv ${x.lv}</p></div></div>
 <div class="kv"><span>นิสัย</span><b>${E(c.q.n)}</b><span>${E(c.q.d)}</span></div>
 <h3>♥ ความสัมพันธ์</h3>${tb.map(([j,l])=>`<p style="margin:2px 0">${E(C[j].nick)} ${'♥'.repeat(l)}${'♡'.repeat(5-l)}${isRival(i,j)?' ⚔️ คู่ปรับ':''}</p>`).join('')||'<p class="note">ยังไม่สนิทกับใคร</p>'}
 ${sc.length?`<h3>💗 ความทรงจำ</h3>${sc.map(s=>`<p style="font:14px/1.7 var(--serif)">${E(s.t)}</p>`).join('')}`:''}
 <div class="acts">${x.s==='awake'?`<button class="bt b" onclick="shut();personSheet(${i})">สั่งงาน</button>`:''}<button class="bt g" onclick="shut()">ปิด</button></div>`)}
/* ═══ goals + tabs ═══ */
function checkGoal(){let g=LI.goals[S.goal];let moved=false;while(g&&g.done(S)){if(g.rw){if(g.rw.ink)S.ink+=g.rw.ink;if(g.rw.mem){S.mem+=g.rw.mem;S.cur.mem=1}}if(g.open){S.tabs[g.open]=1;const fr={fac:['dorm'],exp:['gate'],med:['guard','med'],trn:['train']}[g.open]||[];fr.forEach(r=>{if(!rlv(r)){S.rm[r]=1;toast(rdef(r).ic+' เปิด'+rdef(r).n+'แล้ว','y')}})}if(g.flag)S.flag[g.flag]=1;
  toast(`🎯 สำเร็จ: ${g.t}${g.rw?(' · '+(g.rw.ink?'🖋 +'+g.rw.ink:'')+(g.rw.mem?'✨ +'+g.rw.mem:'')):''}`,'g');if(g.card)card(g.card);S.goal++;g=LI.goals[S.goal];moved=true}
 if(moved){$('#goal').classList.remove('pop');void $('#goal').offsetWidth;$('#goal').classList.add('pop');if(S.flag.events&&!S.evNext)S.evNext=now()+18e4*TS;if(S.tabs.med&&!S.raidNext)S.raidNext=now()+6e5*TS;if(!S.reqNext)S.reqNext=now()+3e5*TS;tabsVis();save()}
 const G=LI.goals[S.goal];$('#gT').textContent=G?G.t:'ครบทุกเป้าหมาย';$('#gR').textContent=G&&G.rw?((G.rw.ink?'🖋 '+G.rw.ink:'')+(G.rw.mem?'✨ '+G.rw.mem:'')):''}
function tabsVis(){$$('nav button').forEach(b=>{b.hidden=!S.tabs[b.dataset.t]});$('#hFiles').hidden=!(S.cur.files||built('binder'));$('#hSup').hidden=!(S.cur.sup||built('cab'));$('#hMemW').hidden=!(S.cur.mem||S.mem>0||S.vig>0)}
let tab='room';function goTab(t){if(!S.tabs[t])return;tab=t;$$('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));$$('.pane').forEach(p=>p.classList.toggle('on',p.id==='p-'+t));renderTab()}
function renderTab(){({room:paintRoom,fac:renderFac,exp:renderExp,trn:renderTrn,med:renderMed,book:renderBook}[tab]||paintRoom)()}
function renderAll(){tabsVis();paintRoom();renderTab();hud();checkGoal()}
$$('nav button').forEach(b=>b.onclick=()=>goTab(b.dataset.t));
function hud(){$('#hInk').textContent=fm(S.ink);$('#hRate').textContent=inkRate().toFixed(1)+'/วิ';$('#hMem').textContent=S.mem;$('#hFil').textContent=fm(S.files);$('#hSu').textContent=fm(S.sup);$('#hClk').textContent=clock();$('#hYr').textContent=Math.floor(S.yr);
 document.body.style.setProperty('--glow',(woke()/N).toFixed(2));$('#dExp').hidden=!(Object.keys(S.lost).length||S.trips.some(t=>(now()-t.t0)/1000>=t.dur));$('#dMed').hidden=!S.d.some(x=>x.s==='awake'&&x.inj>=2&&x.job!=='med');$('#dTrn').hidden=!S.d.some(x=>x.s==='awake'&&x.job==='train'&&!x.tr)}
/* ═══ the strip (stage) ═══ */
const cv=$('#lc'),cx=cv.getContext('2d');let VW=600;const VH=300,BY=200,MW=150,X0=70;let scrollX=0,cards=[],pts=[],an=0,pushT=0,pushC=0,drag=null,shake=0;
function rs(){const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=Math.max(1,Math.round(r.width*d));cv.height=Math.max(1,Math.round(r.height*d))}
new ResizeObserver(rs).observe($('#stage'));rs();
const strip=()=>LI.machines.filter(m=>built(m.id));
function mx(k){return X0+k*MW+MW/2}
cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,s:scrollX,m:0}});
addEventListener('pointermove',e=>{if(!drag)return;const sc=cv.height/VH/(devicePixelRatio>1?Math.min(2,devicePixelRatio):1);const dx=(e.clientX-drag.x)/sc;drag.m=Math.max(drag.m,Math.abs(dx));scrollX=drag.s-dx});
addEventListener('pointerup',e=>{if(drag&&drag.m<6){const r=cv.getBoundingClientRect(),sc=r.height/VH;const vx=(e.clientX-r.left)/sc+scrollX;const k=Math.floor((vx-X0)/MW);const L=strip();if(L[k]&&S.tabs.fac)workerPick(L[k].id)}drag=null});
function draw(dt){const w=cv.width,h=cv.height;if(w<2||h<2)return;const L=strip();VW=X0+L.length*MW+190;const sc=h/VH,viewW=w/sc;const maxS=Math.max(0,VW-viewW);if(!drag)scrollX+= (cl(scrollX,0,maxS)-scrollX)*.2;scrollX=cl(scrollX,-30,maxS+30);
 cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,w,h);const ox=-scrollX*sc+(shake>.05?rr(-shake,shake):0);cx.setTransform(sc,0,0,sc,ox,0);
 const grey=S.ev&&S.ev.k==='grey';let g=cx.createLinearGradient(0,0,0,VH);g.addColorStop(0,grey?'#1a0c0e':'#161222');g.addColorStop(1,'#070510');cx.fillStyle=g;cx.fillRect(-60,0,Math.max(VW,viewW)+120,VH);
 const sky=Math.min(1,woke()/N);cx.fillStyle=`rgba(${40+sky*60},${50+sky*70},${90+sky*60},${.25+sky*.25})`;for(let k=0;k*220<VW;k++){cx.fillRect(40+k*220,24,90,70);cx.fillStyle='rgba(242,236,220,.08)';cx.fillRect(84+k*220,24,2,70);cx.fillRect(40+k*220,58,90,2);cx.fillStyle=`rgba(${40+sky*60},${50+sky*70},${90+sky*60},${.25+sky*.25})`}
 cx.fillStyle='#1c1826';cx.fillRect(20,BY,VW-40,14);const tr=(an*(pushT>0?150:70))%22;cx.fillStyle=grey?'rgba(229,83,75,.22)':'rgba(95,184,230,.2)';for(let x=20-tr;x<VW-20;x+=22)cx.fillRect(x,BY+4,11,6);
 L.forEach((m,k)=>drawM(m,mx(k)));drawHearth(X0+L.length*MW+95);
 cards.forEach(c=>{cx.save();cx.translate(c.x,BY-18+Math.sin(an*4+c.x*.03));if(c.g>0){cx.fillStyle=`rgba(240,153,60,${.35*c.g})`;cx.beginPath();cx.arc(0,0,24,0,7);cx.fill()}cx.fillStyle='#efe9dc';cx.fillRect(-12,-17,24,33);cx.fillStyle='#9a968e';cx.beginPath();cx.arc(0,-6,5,0,7);cx.fill();cx.strokeStyle='#bf3a2b';cx.lineWidth=1.2;for(let n=0;n<c.m;n++){cx.beginPath();cx.moveTo(-7,6+n*3.4);cx.lineTo(7,6+n*3.4);cx.stroke()}if(c.f){cx.fillStyle='#e7c25b';cx.font='14px serif';cx.fillText('🧩',-8,-20)}cx.restore()});
 pts=pts.filter(p=>{p.l-=dt;if(p.l<=0)return false;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=150*dt;cx.globalAlpha=cl(p.l,0,1);cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill();cx.globalAlpha=1;return true});
 if(grey){cx.fillStyle='rgba(70,0,10,.22)';cx.fillRect(scrollX,0,viewW,VH)}cx.setTransform(1,0,0,1,0,0);
 if(maxS>4){cx.fillStyle='rgba(242,236,220,.35)';const bw=w*viewW/VW;cx.fillRect((scrollX/VW)*w,h-3,bw,3)}}
function drawM(m,x){const s=S.mc[m.id],on=mOut(m.id)>0,lit=on?1:.35;cx.save();
 cx.fillStyle='#211b2e';cx.fillRect(x-52,BY-110,104,110);cx.strokeStyle=s.jam?'rgba(229,83,75,.8)':'rgba(242,236,220,.15)';cx.lineWidth=1.5;cx.strokeRect(x-52,BY-110,104,110);
 cx.globalAlpha=lit;const t=an;
 if(m.id==='well'){cx.fillStyle='#4fc3f7';cx.beginPath();cx.ellipse(x,BY-40,30,8,0,0,7);cx.fill();cx.strokeStyle='rgba(79,195,247,.6)';cx.beginPath();cx.ellipse(x,BY-40,30+((t*20)%14),8+((t*5)%4),0,0,7);cx.stroke();if(on&&Math.random()<.05)pts.push({x:x+rr(-10,10),y:BY-90,vx:0,vy:40,l:.7,c:'#4fc3f7',r:1.8})}
 if(m.id==='pen'){const dip=on?Math.abs(Math.sin(t*6))*14:0;cx.save();cx.translate(x,BY-90+dip);cx.rotate(.3);cx.fillStyle='#3a3040';cx.fillRect(-6,-30,12,30);cx.fillStyle='#dfe1e6';cx.beginPath();cx.moveTo(-6,0);cx.lineTo(6,0);cx.lineTo(0,18);cx.fill();cx.restore()}
 if(m.id==='lamp'){cx.fillStyle='#2b2430';cx.fillRect(x-14,BY-104,28,14);const g=cx.createLinearGradient(x,BY-90,x,BY);g.addColorStop(0,`rgba(240,153,60,${.45*lit*(S.deb.lamp>now()?(.5+.5*Math.sin(t*20)):1)})`);g.addColorStop(1,'rgba(240,153,60,0)');cx.fillStyle=g;cx.beginPath();cx.moveTo(x-12,BY-90);cx.lineTo(x+12,BY-90);cx.lineTo(x+46,BY);cx.lineTo(x-46,BY);cx.fill();cx.fillStyle='#ffe6b8';cx.beginPath();cx.arc(x,BY-88,5,0,7);cx.fill()}
 if(m.id==='voice'){cx.fillStyle='#3a3046';cx.beginPath();cx.moveTo(x-16,BY-90);cx.lineTo(x+16,BY-90);cx.lineTo(x+10,BY-55);cx.lineTo(x-10,BY-55);cx.fill();if(on){cx.strokeStyle='rgba(242,236,220,.4)';for(let k=1;k<=3;k++){cx.beginPath();cx.arc(x,BY-72,10+k*9+((t*25)%9),-.9,.9);cx.stroke()}}}
 if(m.id==='cab'){cx.fillStyle='#2e3d35';cx.fillRect(x-30,BY-100,60,80);for(let k=0;k<6;k++){cx.fillStyle=Math.sin(t*3+k)>.6&&on?'#8cc56b':'#4a6a52';cx.fillRect(x-24+(k%3)*18,BY-92+Math.floor(k/3)*34,10,22)}}
 if(m.id==='binder'){const p=on?Math.abs(Math.sin(t*4))*18:0;cx.fillStyle='#4a3a2a';cx.fillRect(x-30,BY-40,60,14);cx.fillStyle='#8a6a40';cx.fillRect(x-20,BY-96+p,40,16);cx.fillStyle='#c9b79a';cx.fillRect(x-4,BY-80+p,8,30-p)}
 if(m.id==='shelf'){for(let r=0;r<3;r++)for(let k=0;k<8;k++){cx.fillStyle=k%3?'#c9c2b2':'#e7c25b';if((r*8+k)<woke()/N*24)cx.fillRect(x-40+k*10,BY-100+r*30,7,24)}cx.strokeStyle='rgba(231,194,91,.3)';cx.strokeRect(x-44,BY-104,88,92)}
 cx.globalAlpha=1;cx.fillStyle='rgba(242,236,220,.6)';cx.font='500 12px Kanit,sans-serif';cx.textAlign='center';cx.fillText(m.n+(s.lv?' · '+(s.lv+1):''),x,BY+30);
 const w=s.w>=0&&isAwake(s.w)&&D(s.w).job==='work'?s.w:-1;if(w>=0&&IMG[w]&&IMG[w].complete){cx.save();cx.beginPath();cx.arc(x+38,BY-104,13,0,7);cx.clip();cx.drawImage(IMG[w],x+25,BY-117,26,26);cx.restore();cx.strokeStyle=D(w).st<25?'#e5534b':'#f0993c';cx.lineWidth=2;cx.beginPath();cx.arc(x+38,BY-104,13,0,7);cx.stroke()}
 else{cx.fillStyle='rgba(242,236,220,.25)';cx.font='14px serif';cx.fillText('👤',x+38,BY-98)}
 if(s.jam){cx.fillStyle=Math.sin(an*8)>0?'#e5534b':'#ffd2cd';cx.font='22px serif';cx.fillText('⚠',x,BY-118);if(Math.random()<.2)pts.push({x:x+rr(-30,30),y:BY-60,vx:rr(-40,40),vy:rr(-80,-30),l:.4,c:'#ffd27a',r:1.4})}
 cx.restore()}
function drawHearth(x){cx.save();cx.fillStyle='#2a1d18';cx.fillRect(x-60,BY-90,120,90);cx.fillStyle='#120b09';cx.fillRect(x-40,BY-60,80,60);
 for(let k=0;k<5;k++){const f=Math.sin(an*7+k*1.7);cx.fillStyle=`rgba(${240},${120+40*f},${40},${.6+.3*f})`;cx.beginPath();cx.ellipse(x-20+k*10,BY-14-8*Math.abs(f),5,12+6*Math.abs(f),0,0,7);cx.fill()}
 /* Tally: a small paper fox, curled, tail over nose */
 const fx=x+48,fy=BY-6,tw=Math.sin(an*1.3)>.97?-.3:0;cx.fillStyle='#f3ece0';cx.strokeStyle='rgba(120,100,80,.5)';cx.lineWidth=1;
 cx.beginPath();cx.ellipse(fx,fy-10,22,12,0,0,7);cx.fill();cx.stroke();
 cx.beginPath();cx.moveTo(fx-18,fy-16);cx.lineTo(fx-30,fy-20);cx.lineTo(fx-24,fy-8);cx.fill();cx.stroke();
 cx.save();cx.translate(fx-26,fy-20);cx.rotate(tw);cx.beginPath();cx.moveTo(0,0);cx.lineTo(-4,-12);cx.lineTo(5,-4);cx.fill();cx.stroke();cx.restore();
 cx.beginPath();cx.moveTo(fx+18,fy-8);cx.quadraticCurveTo(fx+10,fy+6,fx-22,fy-4);cx.quadraticCurveTo(fx,fy-2,fx+18,fy-8);cx.fillStyle='#e9dfcd';cx.fill();cx.stroke();
 cx.strokeStyle='rgba(191,58,43,.7)';cx.beginPath();for(let k=0;k<4;k++){cx.moveTo(fx-4+k*4,fy-18);cx.lineTo(fx-4+k*4,fy-12)}cx.moveTo(fx-6,fy-13);cx.lineTo(fx+10,fy-17);cx.stroke();
 cx.fillStyle='rgba(242,236,220,.55)';cx.font='500 12px Kanit,sans-serif';cx.textAlign='center';cx.fillText('เตาผิง · แทลลี่',x,BY+30);cx.restore()}
function convTick(dt){an+=dt;if(pushT>0)pushT-=dt;if(pushC>0)pushC-=dt;if(shake>0)shake=Math.max(0,shake-dt*14);if(!S.started)return;
 const L=strip(),endX=X0+L.length*MW+40;const pen=mOut('pen');S.spT=(S.spT||0)-dt*(pushT>0?2.1:1);if(S.spT<=0){S.spT=cl(3.4/(.4+pen),.6,6);if(S.ink>=0)cards.push({x:20,m:0,g:0,f:0})}
 const sp=(pushT>0?150:74);cards=cards.filter(c=>{c.g=Math.max(0,c.g-dt*1.8);const p=c.x;c.x+=sp*dt;L.forEach((m,k)=>{const X=mx(k);if(p<X&&c.x>=X){if(m.id==='pen'||m.id==='voice')c.m=Math.min(3,c.m+1);if(m.id==='lamp')c.g=1;if(m.id==='voice'&&mOut('voice')>0&&Math.random()<.3)c.f=1}});
  if(c.x>=endX){const g=(pushT>0?2:1)*.4*inkMul();S.ink+=g;if(c.f||Math.random()<fragChance()){gainFrag(1);for(let k=0;k<10;k++)pts.push({x:endX,y:BY-20,vx:rr(-40,40),vy:rr(-90,-30),l:1,c:'#e7c25b',r:rr(1,2.4)})}return false}return true})}
$('#bPush').onclick=e=>{e.stopPropagation();if(pushC>0||!S.started)return;pushT=3.2;pushC=7;shake=2;ac();tn(2600,.07,.035,'square')};
/* ═══ main tick ═══ */
let bondT=0,chatT=6,ambT=0;
function tick(dt){if(!S.started)return;const m=dt/60;
 const r=inkRate();S.ink+=r*dt;S.st.runInk+=r*dt;
 if(built('cab'))S.sup+=.03*mOut('cab')*dt;if(built('binder')&&S.ink>2){S.files+=.012*mOut('binder')*dt;if(mOut('binder')>0)S.cur.files=1}
 S.morale+=((60+(built('shelf')?mOut('shelf')*8:0)+S.d.reduce((a,x,i)=>a+(x.s==='awake'?Q(i,'morale',0):0),0))-S.morale)*.002*dt;
 let fell=false;const dc=decayR();
 S.d.forEach((x,i)=>{if(x.s!=='awake')return;
  if(x.job!=='exp'){x.b-=dc*dt*(S.deb['d'+i]>now()?2:1);if(x.b<=0){if(S.ev&&S.ev.k==='grey')S.ev.fell++;fadeOut(i);fell=true;return}}
  const mx2=stMax(i);const j=x.job;let ds=0;
  if(j==='work')ds=-2.5*Q(i,'drain');else if(j==='guard')ds=-1.5*Q(i,'drain');else if(j==='staff')ds=-1.5;else if(j==='rest')ds=7*Q(i,'rest')*Lw('rest');else if(j==='med')ds=4;else if(j==='idle')ds=1.5;
  x.st=cl(x.st+ds*m/TS,0,mx2);
  if(x.inj){x.ih+=healRate(i)*dt;if(x.ih>=1){x.inj--;x.ih=0;if(!x.inj){S.st.healed++;toast('💚 '+C[i].nick+' หายดีแล้ว','g');checkPages();if(x.job==='med')x.job='idle'}}if(x.job==='med')S.sup=Math.max(0,S.sup-.004*dt)}
  if(x.tr&&now()>=x.tr.end)trResolve(i);
  if(P('pRot')||Q(i,'noRest',0)===0&&P('pRot')){}
  if(P('pRot')){if(['work','guard','staff'].includes(j)&&x.st<=(Q(i,'noRest',0)?3:8)){x.prev=j==='work'?'w:'+x.mc:j;setJob(i,'rest',0,1)}else if(j==='rest'&&x.st>=stMax(i)*.95&&x.prev){const pv=x.prev;x.prev=null;if(pv.startsWith('w:'))setJob(i,'work',pv.slice(2),1);else setJob(i,pv,0,1)}}});
 const lr=lampR();if(lr>0){let left=lr*dt;S.d.filter(x=>x.s==='awake'&&x.job!=='exp').sort((a,b)=>a.b-b.b).forEach(x=>{if(left<=0)return;const need=Math.min(1-x.b,left);x.b+=need;left-=need})}
 if(fell)paintRoom();
 if(S.ev){S.ev.left-=dt;$('#evTm').textContent=Math.ceil(S.ev.left);const d=LI.events.find(x=>x.k===S.ev.k);if(S.ev.left<=0)evEnd();else if(d.k==='roll'&&d.ok(S.ev))evEnd(true)}
 else if(S.raid){$('#evTm').textContent=Math.ceil((S.raid.t-now())/1000);if(now()>=S.raid.t)raidEnd()}
 else if(!document.hidden){if(S.flag.events&&S.evNext&&now()>S.evNext)evStart();else if(rlv('guard')&&S.raidNext&&now()>S.raidNext)raidStart()}
 if(S.req&&now()>S.req.end){S.req=null;paintRoom()}if(!S.req&&S.reqNext&&now()>S.reqNext&&!document.hidden){reqNew();S.reqNext=now()+rr(480,900)*1e3*TS}
 Object.keys(S.calls).forEach(k=>{if(now()>=S.calls[k]){rescueDone(+k);renderAll()}});
 Object.keys(S.lost).forEach(k=>{if(now()>=S.lost[k].t){delete S.lost[k];delete S.calls[k];const x=D(+k);x.s=C[+k].far?'far':'sleep';x.p=.3;x.f=0;S.st.woke--;toast('💔 ชื่อของ '+C[+k].nick+' แตกเป็นเศษ · ปลุกใหม่ได้เสมอ (ระดับยังอยู่)','r');paintRoom()}});
 S.trips.forEach(t=>{if(t.first&&(now()-t.t0)/1000>=t.dur)finishTrip(t.id)});
 bondT+=dt;if(bondT>=10){bondT=0;bondTick()}chatT-=dt;if(chatT<=0){chatT=rr(8,15);chatter()}ambT-=dt;if(ambT<=0){ambT=rr(.6,1.6);ambTick()}}
let last=performance.now(),acc=0,svT=0,slow=0;
function frame(t){const dt=Math.min(.25,(t-last)/1000);last=t;tick(dt);convTick(dt);if(tab==='room'){draw(dt);const b=$('#bPush');b.disabled=pushC>0;b.textContent=pushC>0?'เร่ง '+Math.ceil(pushC)+'s':'เร่งปากกา ⚡'}
 acc+=dt;svT+=dt;if(acc>.35){acc=0;hud();slow++;if(tab==='room')paintRoom();else if(!$('#mo').classList.contains('on')&&slow%3===0)renderTab();checkGoal()}if(svT>5){svT=0;save()}requestAnimationFrame(frame)}
/* ═══ offline ═══ */
function away(){const el=Math.min(8*3600,(now()-S.ts)/1000);if(el<60||!S.started)return;const ef=Lw('off',0)?1:.6;
 const ink=inkRate()*el*ef;S.ink+=ink;S.st.runInk+=ink;if(built('cab'))S.sup+=.03*mOut('cab')*el*ef;if(built('binder'))S.files+=.012*mOut('binder')*el*ef;
 const gF=Math.floor(el/(cl(3.4/(.4+mOut('pen')),.6,6))*fragChance()*ef*.5);if(gF)gainFrag(Math.min(gF,20));
 const G=inJob('guard').length;const floor=built('lamp')?.35+Math.min(.3,G*.05):.15;let dim=0;
 S.d.forEach((x,i)=>{if(x.s!=='awake'||x.job==='exp')return;const b=x.b;x.b=Math.max(floor,x.b-decayR()*el*.5);if(b>.3&&x.b<=.3)dim++;
  const j=x.job;const ds=j==='work'?-2.5:j==='guard'?-1.5:j==='rest'?7:j==='med'?4:1.5;x.st=cl(x.st+ds*el/60,0,stMax(i));if(x.inj)x.ih=Math.min(.99,x.ih+healRate(i)*el);
  if(x.tr&&now()>=x.tr.end)trResolve(i)});
 const done=[];S.trips.slice().forEach(t=>{if((now()-t.t0)/1000>=t.dur){const r=finishTrip(t.id,true);if(r)done.push(r)}});const lostN=Object.keys(S.lost).length;const h=Math.floor(el/3600),mm=Math.floor(el%3600/60);
 queue(()=>modal(`<p class="k">ระหว่างที่คุณไม่อยู่</p><h2>คุณไม่ได้มองอยู่ ${h?h+' ชม. ':''}${mm} นาที</h2><div class="loot"><span>🖋 +${fm(ink)}</span>${gF?`<span>🧩 +${Math.min(gF,20)}</span>`:''}${done.length?`<span>🧭 ทีมกลับ ${done.length}</span>`:''}</div>
 ${done.filter(r=>r.lost!=null).map(r=>`<p style="color:#ffd2cd">❓ ${E(C[r.lost].nick)} หลงอยู่ใน${r.z.n}</p>`).join('')}
 ${G?`<p style="color:var(--green)">🛡 ยาม ${G} คนเฝ้าห้องตลอดคืน</p>`:''}${dim?`<p style="color:#ffb1aa">${dim} คนแถบใกล้หมด</p>`:'<p style="color:var(--green)">ไม่มีใครจางไปไหน</p>'}${lostN?`<p style="color:#ffd2cd">มีคนหลง ${lostN} คน · ดูแท็บ 🧭</p>`:''}
 <div class="acts"><button class="bt" onclick="shut()">กลับเข้าห้อง</button></div>`));S.evNext=now()+rr(120,300)*1e3*TS;if(S.raidNext)S.raidNext=Math.max(S.raidNext,now()+3e5*TS)}
/* ═══ intro + menu ═══ */
function ltEnd(){try{const o=JSON.parse(localStorage.getItem('g49_lt')||'{}');const e=o.endings;const L=Array.isArray(e)?e:(e?Object.keys(e):[]);return L.length?L[L.length-1]:null}catch(e){return null}}
function intro(){const k=ltEnd()||'break';const A={break:'ปากกาหักแล้ว แทลลี่หัวเราะครั้งแรกในสิบสองปี แล้วขดตัวหลับข้างเตาผิง หางพาดจมูก ไม่มีใครให้เกรดใครอีก — และไม่มีระบบไหนมองใครแทนคุณอีก',take:'คุณรับปากกาคืนแล้วนั่งลง จิ้งจอกกระดาษตัวเล็กขดตัวหลับข้างเท้าคุณ คุณสัญญาว่าจะใช้มันเขียนชื่อ ไม่ใช่เกรด',blank:'คุณวางการ์ดเปล่าไว้ข้างแทลลี่แล้วเดินออกมา ระหว่างที่จิ้งจอกยังหลับ ห้องต้องมีคนมอง'}[k];
 S.modalLock=1;modal(`<p class="k">คำถามที่ 5 · WHAT DO YOU LEAVE?</p><h2>หมึกสุดท้าย</h2><p style="color:var(--mu);font-size:12px">หลัง ด้ายสุดท้าย${ltEnd()?'':' · ตามตอนจบหลัก'}</p><p class="big">${A}</p><p>ชื่อกลับมาแล้ว แต่การเรียกชื่อครั้งเดียวไม่พอ ใครที่ไม่มีใครมองจะจางอีก</p><p class="qt">"Maker, they can't see each other anymore."</p><p>ห้องมืด มีโต๊ะเดียวที่ยังส่องแสง และสายพานเก่าที่ยังเดินอยู่</p><div class="acts"><button class="bt" id="bStart">เข้าห้อง</button></div>`);
 $('#bStart').onclick=()=>{S.modalLock=0;S.started=true;ac();shut();save();setTimeout(()=>card('wake'),400)}}
$('#bMenu').onclick=()=>{modal(`<p class="k">เมนู</p><h2>หมึกสุดท้าย</h2><p style="color:var(--mu);font-size:13px">Q5 · คุณทิ้งอะไรไว้ · v${LI.ver}</p><div class="acts"><button class="ch" id="mS"><span class="tx"><b>${S.mute?'🔇 เปิดเสียง':'🔊 ปิดเสียง'}</b></span></button><button class="ch" id="mH"><span class="tx"><b>❓ วิธีเล่นทั้งหมด</b></span></button><button class="ch" onclick="location.href='index.html'"><span class="tx"><b>↩ กลับ PCM Game</b></span></button><button class="ch" id="mR"><span class="tx"><b style="color:var(--red)">↺ เริ่มใหม่ทั้งหมด</b><small>แตะสองครั้ง</small></span></button><button class="bt g" onclick="shut()">ปิด</button></div>`);
 $('#mS').onclick=()=>{S.mute=!S.mute;save();shut()};$('#mH').onclick=()=>{modal(`<p class="k">วิธีเล่น</p>`+Object.entries(LI.cards).filter(([k])=>S.seen[k]).map(([,c])=>`<h2 style="font-size:17px;margin-top:12px">${c[0]}</h2><p>${c[1]}</p>`).join('')+`<div class="acts"><button class="bt" onclick="shut()">ปิด</button></div>`)};
 let arm=0;$('#mR').onclick=()=>{if(!arm){arm=1;toast('แตะอีกครั้งเพื่อลบทุกอย่าง','r');return}localStorage.removeItem(KEY);location.reload()}};
$('#bDesk').onclick=buyDesk;$('#bAuto').onclick=autoAssign;
/* ═══ boot ═══ */
load();initBonds();buildGrid();renderAll();if(!S.started)intro();else away();LI.emit('boot');
addEventListener('beforeunload',save);document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});requestAnimationFrame(frame);
window.LIS=()=>S;
