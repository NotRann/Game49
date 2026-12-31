
/* ===== 🌐 online 2-device play (room capability · presence-only, works for viewers) ===== */
const NET={api:undefined,room:null,code:'',role:null,game:'card',n:1,pitch:'c',modOn:true,evOn:true,picks:[],ready:false,ph:'off',P:null,peerId:null,startId:null,cur:null,side:0,mine:[],applied:0,remote:0,fi:[],q:'',tm:null,saved:null};
const NET_D=20,NET_ST=1/60,NET_AL='abcdefghjkmnpqrstuvwxyz23456789';
function netNick(){try{return (localStorage.getItem('netNick')||'').slice(0,16)}catch(e){return ''}}
function netPool(){let u=[];try{u=secUnlocked()}catch(e){}return RGP.filter(p=>p&&!p.npc&&!p.my&&!p.kb&&(BR_K[p.name]||!p.secret)&&(!SECRET.includes(p)||p.pcm||u.includes(p.name)))}
function netIdx(names){const out=[];for(const nm of (names||[])){const i=RGP.findIndex(q=>q&&q.name===nm);if(i<0)return null;out.push(i)}return out}
function netP(patch){if(!NET.room)return;try{NET.room.presence(Object.assign({code:NET.code},patch)).catch(e=>{NET.err=(e&&e.code)||'presence';})}catch(e){}}
async function netApi(){if(NET.api!==undefined)return NET.api;try{NET.api=(window.claude&&claude.use)?await claude.use('room'):null}catch(e){NET.api=null}return NET.api}
function netGameN(g){return {card:'🃏 การ์ดเทิร์นเบส',br:'🗳️ Brawl',fb:'⚽ ฟุตบอล'}[g]||g}
async function netOpen(game){arena.hidden=false;document.body.style.overflow='hidden';G=null;document.getElementById('arTitle').textContent='🌐 ออนไลน์ 2 เครื่อง';arRound.textContent='';
  if(game)NET.game=game;if(NET.room&&NET.ph!=='off'){NET.ph='lobby';return netDraw()}
  arBody.innerHTML=`<div class="ar-wrap net"><p class="ar-h">🌐 ออนไลน์</p><p class="ar-sub">กำลังเชื่อมต่อห้อง…</p></div>`;
  const api=await netApi();if(!arBody.querySelector('.net'))return;
  if(!api){arBody.innerHTML=`<div class="ar-wrap net"><p class="ar-h">🌐 ออนไลน์ยังใช้ไม่ได้ในเครื่องนี้</p>
    <p class="ar-sub">ห้องออนไลน์ใช้ได้เฉพาะคนที่ล็อกอิน Claude และอยู่องค์กรเดียวกับเจ้าของเกม (หรือได้รับเชิญ) · คนที่เปิดจากลิงก์สาธารณะจะเข้าห้องไม่ได้</p>
    <p class="mv-s">👥 เล่น 2 คนเครื่องเดียวแทน</p><div class="mv-g">
    <button class="ar-btn mv-c" data-n="lc"><span class="ic">🃏</span><span>การ์ด · Local Play<small>ผลัดกันกดเครื่องเดียว</small></span></button>
    <button class="ar-btn mv-c" data-n="lb"><span class="ic">🗳️</span><span>Brawl<small>เลือกทีมทั้งสองฝั่งแล้วดูด้วยกัน</small></span></button>
    <button class="ar-btn mv-c" data-n="lf"><span class="ic">⚽</span><span>ฟุตบอล 2 คน<small>แถบบน = ทีมแดง · แถบล่าง = ทีมเหลือง</small></span></button></div>
    <button class="ar-btn" data-n="back" style="justify-content:center;margin-top:10px">← เมนู</button></div>`;
    arBody.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const k=b.dataset.n;if(k==='lc')qbSetup({cpu:false});if(k==='lb')brPick();if(k==='lf'){FBS.h2=true;fbSave();fbSetup()}if(k==='back')menu('')});return}
  NET.ph='entry';netDraw()}
function netDraw(){const W=s=>arBody.innerHTML=`<div class="ar-wrap net">${s}</div>`;
  if(NET.ph==='entry'){W(`<p class="ar-h">🌐 ออนไลน์ 2 เครื่อง</p><p class="ar-sub">คนหนึ่งสร้างห้อง แล้วส่งโค้ด 4 ตัวให้อีกคน</p>
    <label class="net-l">ชื่อเล่นในห้อง<input id="netNk" maxlength="16" placeholder="เช่น แรนน์" value="${esc(netNick())}"></label>
    <button class="ar-btn pri" id="netMk" style="justify-content:center">➕ สร้างห้อง</button>
    <div class="net-j"><input id="netCd" maxlength="4" placeholder="โค้ดห้อง" autocapitalize="off" autocomplete="off"><button class="ar-btn" id="netJn">เข้าห้อง</button></div>
    <button class="ar-btn" id="netBk" style="justify-content:center;margin-top:10px">← เมนู</button>`);
    const nk=()=>{try{localStorage.setItem('netNick',document.getElementById('netNk').value.trim().slice(0,16))}catch(e){}};
    document.getElementById('netMk').onclick=()=>{nk();let c='';for(let k=0;k<4;k++)c+=NET_AL[Math.floor(Math.random()*NET_AL.length)];netJoin(c,'host')};
    document.getElementById('netJn').onclick=()=>{nk();const c=document.getElementById('netCd').value.trim().toLowerCase();if(!/^[a-z0-9]{4}$/.test(c))return toast('โค้ดห้องต้องมี 4 ตัว');netJoin(c,'guest')};
    document.getElementById('netBk').onclick=()=>{NET.ph='off';menu('')};return}
  if(NET.ph!=='lobby')return;
  const host=NET.role==='host',P=NET.P,g=host?NET.game:(P&&P.game)||NET.game,n=host?NET.n:(P&&P.n)||1,pitch=host?NET.pitch:(P&&P.pitch)||'c';
  const pool=netPool(),opp=(P&&Array.isArray(P.picks))?P.picks:[],mine=NET.picks;
  const sizes=g==='fb'?[3,5]:[1,2,3];
  const cd=g==='card'?1:0,pk=p=>{const on=mine.includes(p.name),op=opp.includes(p.name);return `<button class="sp${on?' on':''}${op?' op':''}" data-p="${esc(p.name)}" data-v="${p.i}" ${pkAttrs(p,cd)} ${op?'disabled':''}>${cd?pkRoleC(p):pkRole(p)}<img src="${thumbSrc(p)}" alt="" loading="lazy"><b>${esc(secDN(p).split(' • ')[0])}</b><small>${esc(SECRET.includes(p)||p.real?secDN(p).split(' • ').slice(1).join(' ')||pkN(p):(BR_K[p.name]?brKit(p).t:''))}</small>${op?'<i class="net-op">เพื่อน</i>':''}</button>`};
  const list=pool;
  const bothReady=NET.ready&&P&&P.ready&&opp.length===n&&mine.length===n;
  W(`<p class="ar-sub" style="font-size:11px;margin:0 0 4px">${(()=>{let c=false;try{const k=NET.room.connected;c=typeof k==='function'?k.call(NET.room):!!k}catch(e){}return (c?'🟢 เชื่อมต่อแล้ว':'🔴 ยังไม่เชื่อมต่อ')+(NET.lobby?' · โหมดสำรอง':'')+(NET.err?' · '+esc(String(NET.err)):'')+' · คนในห้อง '+(()=>{try{return NET.room.peers().filter(p=>p.presence&&p.presence.code===NET.code).length}catch(e){return '?'}})()})()}</p><div class="net-hd"><div><small>โค้ดห้อง</small><b class="net-cd">${NET.code.toUpperCase()}</b></div><button class="ar-btn" id="netCp">📋 คัดลอก</button></div>
   <div class="net-ps"><span class="me">${host?'🟡':'🔴'} ${esc(netNick()||'คุณ')} <small>(คุณ${host?' · หัวห้อง':''})</small>${NET.ready?' ✅':''}</span>
   <span>${P?`${host?'🔴':'🟡'} ${esc(String(P.nick||'เพื่อน').slice(0,16))}${P.ready?' ✅':' <small>กำลังเลือก…</small>'}`:'<small>⏳ รอเพื่อนเข้าห้อง…</small>'}</span></div>
   <p class="mv-s">🎮 เกม ${host?'':'<small>(หัวห้องเลือก)</small>'}</p>
   <div class="ac-btns main">${['card','br','fb'].map(k=>`<button data-g="${k}" class="${g===k?'on':''}" ${host?'':'disabled'}>${netGameN(k)}</button>`).join('')}</div>
   <div class="ac-btns main">${sizes.map(k=>`<button data-s="${k}" class="${n===k?'on':''}" ${host?'':'disabled'}>${k}v${k}</button>`).join('')}</div>
   ${g==='card'?`<div class="ac-btns main"><button data-o="mod" class="${(host?NET.modOn:P&&P.modOn)?'on':''}" ${host?'':'disabled'}>🎲 โมดิฟายสุ่ม</button><button data-o="ev" class="${(host?NET.evOn:P&&P.evOn)?'on':''}" ${host?'':'disabled'}>🎪 เหตุการณ์</button></div><p class="ar-sub" style="font-size:12px">ใช้กฎเองของหัวห้อง · ฝั่งใครเริ่มก่อนสุ่ม</p>`:''}
   ${g==='fb'?`<div class="ac-btns main">${Object.entries(FB_PITCH).map(([k,Q])=>`<button data-pt="${k}" class="${pitch===k?'on':''}" ${host?'':'disabled'}>${Q.n}</button>`).join('')}</div><p class="ar-sub" style="font-size:12px">หัวห้อง = 🟡 · เพื่อน = 🔴 · กดอัลติทีมตัวเอง · เสมอยิงจุดโทษอัตโนมัติ</p>`:''}
   ${g==='br'?'<p class="ar-sub" style="font-size:12px">เลือกทีมคนละเครื่อง แล้วดูไฟต์เดียวกันพร้อมกัน</p>':''}
   <p class="mv-s">👤 ทีมคุณ ${mine.length}/${n}</p>
   <div class="net-tm">${mine.map(nm=>{const p=pool.find(q=>q.name===nm);return p?`<span><img src="${p.img}" alt="">${esc(pkN(p))}</span>`:''}).join('')||'<small>แตะรายชื่อด้านล่าง</small>'}</div>
   ${pkBar(cd)}<div class="sim-pick" data-nolk>${list.map(pk).join('')}</div>
   <div class="net-bar"><button class="ar-btn" id="netLv">ออก</button><button class="ar-btn${NET.ready?'':' pri'}" id="netRd" ${mine.length===n?'':'disabled'}>${NET.ready?'↩️ แก้ทีม':'✅ พร้อม'}</button>${host?`<button class="ar-btn pri" id="netGo" ${bothReady?'':'disabled'}>▶️ เริ่ม</button>`:''}</div>`);
  try{pkWire(arBody)}catch(e){}
  document.getElementById('netCp').onclick=()=>{try{navigator.clipboard.writeText(NET.code.toUpperCase());toast('คัดลอกโค้ดแล้ว')}catch(e){toast(NET.code.toUpperCase())}};
  arBody.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{NET.game=b.dataset.g;NET.n=NET.game==='fb'?3:1;netReset();netHostPub();netDraw()});
  arBody.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{NET.n=+b.dataset.s;netReset();netHostPub();netDraw()});
  arBody.querySelectorAll('[data-pt]').forEach(b=>b.onclick=()=>{NET.pitch=b.dataset.pt;netHostPub();netDraw()});
  arBody.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{if(b.dataset.o==='mod')NET.modOn=!NET.modOn;else NET.evOn=!NET.evOn;netHostPub();netDraw()});
  arBody.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{if(NET.ready)return toast('กด ↩️ แก้ทีม ก่อน');const nm=b.dataset.p;if(NET.picks.includes(nm))NET.picks=NET.picks.filter(x=>x!==nm);else if(NET.picks.length<n)NET.picks.push(nm);else return toast(`เลือกได้ ${n} คน`);netP({picks:NET.picks.slice()});netDraw()});
  document.getElementById('netRd').onclick=()=>{if(NET.picks.length!==n)return;NET.ready=!NET.ready;netP({ready:NET.ready});netDraw()};
  document.getElementById('netLv').onclick=netLeave;
  const go=document.getElementById('netGo');if(go)go.onclick=netStart}
function netReset(){NET.picks=NET.picks.slice(0,NET.game==='fb'?NET.n:NET.n);if(NET.picks.length>NET.n)NET.picks.length=NET.n;NET.ready=false;netP({picks:NET.picks.slice(),ready:false})}
function netHostPub(){if(NET.role!=='host')return;netP({game:NET.game,n:NET.n,pitch:NET.pitch,modOn:NET.modOn,evOn:NET.evOn})}
async function netJoin(code,role){const api=await netApi();if(!api)return netOpen();
  arBody.innerHTML=`<div class="ar-wrap net"><p class="ar-sub">กำลังเข้าห้อง ${code.toUpperCase()}…</p></div>`;
  let room;NET.lobby=false;try{room=await api.join('g49-'+code)}catch(e){NET.err=(e&&e.code)||'join';if(api.presence&&api.peers&&api.onPeers){room=api;NET.lobby=true}else{toast('เข้าห้องไม่ได้ ('+NET.err+')');NET.ph='entry';return netDraw()}}
  NET.room=room;NET.code=code;NET.role=role;NET.ph='lobby';NET.ready=false;NET.P=null;NET.peerId=null;NET.startId=null;if(role==='guest'){NET.picks=NET.picks.slice(0,3)}else NET.picks=NET.picks.slice(0,NET.n);
  netP({g49:1,role,nick:netNick()||(role==='host'?'หัวห้อง':'เพื่อน'),picks:NET.picks.slice(),ready:false,ph:'lobby',mv:[],fi:[],fs:0,bt:null,ht:null,start:null});netHostPub();
  try{room.onPeers(netPeers,e=>{NET.err=(e&&e.code)||'peers';toast('การเชื่อมต่อห้องหลุด ('+NET.err+')');netDraw()})}catch(e){}
  setTimeout(()=>{if(NET.room===room&&!NET.P&&role==='guest'&&NET.ph==='lobby')toast('ยังไม่เจอหัวห้อง · เช็คโค้ดอีกครั้ง')},6000);netDraw()}
let netDrawT=0;
function netPeers(ch){if(!NET.room)return;const want=NET.role==='host'?'guest':'host';
  let pr=null;for(const p of NET.room.peers()){if(p.sameTab||!p.presence||p.presence.g49!==1||p.presence.role!==want||p.presence.code!==NET.code)continue;if(NET.peerId&&p.peer===NET.peerId){pr=p;break}if(!pr)pr=p}
  const prev=NET.P;NET.P=pr?pr.presence:null;
  if(pr&&!NET.peerId)NET.peerId=pr.peer;
  if(!pr&&prev){NET.peerId=null;toast('เพื่อนออกจากห้อง');if(NET.ph==='play')netPeerGone()}
  const P=NET.P;
  if(P&&NET.role==='guest'){if(P.n&&NET.picks.length>P.n){NET.picks.length=P.n;NET.ready=false;netP({picks:NET.picks.slice(),ready:false})}
    if(prev&&(prev.game!==P.game||prev.n!==P.n)&&NET.ready){NET.ready=false;netP({ready:false})}
    if(P.start&&P.start.id&&P.start.id!==NET.startId&&P.ph==='play'&&NET.ph==='lobby')netBegin(P.start)}
  if(NET.ph==='lobby'&&!document.activeElement?.matches?.('#netQ,.pk-q')){clearTimeout(netDrawT);netDrawT=setTimeout(()=>{if(NET.ph==='lobby'&&arBody.querySelector('.net'))netDraw()},60)}}
function netPeerGone(){const el=document.createElement('div');el.className='net-gone';el.innerHTML=`<b>📡 เพื่อนหลุดจากห้อง</b><small>รอให้กลับมา หรือกลับไปห้อง</small><button class="ar-btn">🌐 กลับห้อง</button>`;el.querySelector('button').onclick=()=>{el.remove();netBack()};document.body.appendChild(el);setTimeout(()=>{if(NET.P)el.remove()},100);const iv=setInterval(()=>{if(NET.P||!document.body.contains(el)){el.remove();clearInterval(iv)}},800)}
function netStart(){const P=NET.P;if(!P||!P.ready||!NET.ready)return;const n=NET.n,opp=(P.picks||[]).slice(0,n);
  if(opp.length!==n||NET.picks.length!==n)return toast('ทีมยังไม่ครบ');if(opp.some(x=>NET.picks.includes(x)))return toast('มีตัวซ้ำกับเพื่อน เปลี่ยนก่อน');
  if(!netIdx(opp))return toast('เครื่องคุณไม่มีการ์ดบางใบของเพื่อน');
  const seed=(Math.random()*4294967296)>>>0,st={id:Date.now().toString(36)+Math.floor(Math.random()*1e4),game:NET.game,n,seed,p0:NET.picks.slice(),p1:opp};
  if(NET.game==='card'){st.first=seed&1;st.modOn=NET.modOn;st.modI=Math.floor(((seed>>>3)%997)/997*QB_MODS.length);st.evOn=NET.evOn;st.rules=qrGet()}
  if(NET.game==='br'){st.map=brMapKey();st.brc=Object.assign({},BRC);st.variant=window.BAREN?BAREN.anyVariant(st.map):(st.map==='ward'&&window.BVAR)?BVAR.sel():null}
  if(NET.game==='fb')st.pitch=FB_PITCH[NET.pitch]?NET.pitch:'c';
  netP({start:st,ph:'play'});netBegin(st)}
function netBegin(st){const side=NET.role==='host'?0:1,p0=netIdx(st.p0),p1=netIdx(st.p1);
  if(!p0||!p1){toast('การ์ดไม่ตรงกัน · ลองรีเฟรชทั้งสองเครื่อง');return}
  NET.startId=st.id;NET.cur=st;NET.side=side;NET.ph='play';NET.mine=[];NET.applied=0;NET.fi=[];NET.remote=0;
  netP({ph:'play',mv:[],fi:[],fs:0,bt:0,ht:null});arena.hidden=false;
  if(st.game==='card'){NET_RNG=brRng(st.seed);NET_QR=st.rules&&typeof st.rules==='object'?st.rules:null;const mod=st.modOn?QB_MODS[Math.max(0,Math.min(QB_MODS.length-1,st.modI|0))]:null;
    const cfg={cpu:false,size:st.n,modOn:!!st.modOn,mod,evOn:!!st.evOn,first:st.first?1:0,net:{side}};document.getElementById('arTitle').textContent='🌐 การ์ดออนไลน์';startBattle(cfg,[p0,p1]);arRound.textContent=`🌐 คุณ = ผู้เล่น ${side+1}`;netCardTick()}
  if(st.game==='br'){NET.saved={brc:Object.assign({},BRC),spd:BR_SPEED};if(st.brc&&typeof st.brc==='object')['ft','hp','pu','sd','ev'].forEach(k=>{if(st.brc[k]!==undefined)BRC[k]=st.brc[k]});BR_SPEED=1;
    if(!BR_MAPS[st.map]||st.variant&&!(window.BAREN?BAREN.known(st.map,st.variant):window.BVAR&&BVAR.has(st.variant)&&st.map==='ward')){toast('เครื่องนี้ไม่รู้จักสภาพสนามที่เลือก · รีเฟรชทั้งสองเครื่อง');NET.ph='lobby';return netDraw()}
    brFight(p0.concat(p1),{seed:st.seed>>>0,map:BR_MAPS[st.map]?st.map:undefined,variant:st.variant||null,sup:[null,null],net:{side}})}
  if(st.game==='fb'){document.getElementById('arTitle').textContent='⚽ ฟุตบอลออนไลน์';fbStart(p0,p1,{net:{side},rng:brRng(st.seed),n:st.n,pitch:FB_PITCH[st.pitch]?st.pitch:'c',side})}}
/* --- card: lockstep moves through presence --- */
const _rgAct0=rgAct;
rgAct=function(a){if(RB&&RB.net&&!NET.remote){if(typeof a!=='string'||a==='autoT'||a==='spdT'||a[0]==='c'||a[0]==='C'||a==='coX')return;if(RB.busy||RB.turn!==RB.net.side)return;
    NET.mine.push([NET.mine.length?NET.mine[NET.mine.length-1][0]+1:1,a]);if(NET.mine.length>30)NET.mine.shift();netP({mv:NET.mine.slice()})}return _rgAct0(a)};
function netCardTick(){clearInterval(NET.tm);NET.tm=setInterval(()=>{if(!RB||!RB.net){clearInterval(NET.tm);return}const P=NET.P;if(!P||!Array.isArray(P.mv))return;
  const nx=P.mv.find(m=>Array.isArray(m)&&m[0]===NET.applied+1);if(!nx||RB.busy||RB.turn===RB.net.side)return;const a=String(nx[1]);NET.applied++;
  if(!/^(q|g|h|u|t|s[01]|w[0-4])$/.test(a))return;NET.remote=1;try{_rgAct0(a)}finally{NET.remote=0}},120)}
/* --- brawl: same seed on both phones, pace-locked --- */
function netBrHook(run){const st=document.querySelector('.br-bar');if(st)st.querySelectorAll('[data-b="spd"],[data-b="pause"],[data-b="re"]').forEach(b=>b.hidden=true);
  const q=st&&st.querySelector('[data-b="quit"]');if(q)q.onclick=()=>{run.dead=1;BR=null;netBack()};
  setTimeout(()=>{try{brFeed(`🌐 คุณคือ ${NET.side?'🔴 ทีมแดง':'🟡 ทีมเหลือง'}`)}catch(e){}},50);
  clearInterval(NET.tm);NET.tm=setInterval(()=>{if(run.dead||BR!==run){clearInterval(NET.tm);return}netP({bt:Math.round(run.time*100)/100});const P=NET.P;run.hold=!!(P&&typeof P.bt==='number'&&P.ph==='play'&&run.time-P.bt>.6&&!run.over)},200)}
const _brResult0=brResult;
brResult=function(){const r=_brResult0.apply(this,arguments);try{if(BR&&BR.net)netAfter()}catch(e){}return r};
/* --- football: fixed-step lockstep, inputs scheduled NET_D steps ahead --- */
function netFbUlt(F,j){if(F.phase!=='play'||F.ov)return;const pl=F.tm[F.me][j];if(!pl||pl.ult<100)return;if(NET.fi.some(x=>x[1]===j&&x[0]>=F.step))return;const k=F.step+NET_D;NET.fi.push([k,j]);F.inp.push([k,F.me,j]);NET.fi=NET.fi.filter(x=>x[0]>=F.step-120);netP({fi:NET.fi.slice(-20),fs:F.step});pl.hl=1}
function netFbLoop(F,dt){const P=NET.P;F.seen=F.seen||new Set();
  if(P&&Array.isArray(P.fi))for(const x of P.fi){if(!Array.isArray(x))continue;const k=x[0]|0,j=x[1]|0,key=k+':'+j;if(F.seen.has(key)||j<0||j>=F.n)continue;F.seen.add(key);F.inp.push([k,1-F.me,j])}
  if(F.phase==='ht'&&F.ov&&F.htReady&&P&&P.ht&&P.ht.h===1)return netFbHt2(F,P.ht);
  if(F.ov||F.phase==='done'||F.phase==='pens')return;
  const pf=P&&typeof P.fs==='number'?P.fs:0;let j=0,blocked=false;F.acc=Math.min(F.acc+dt,.2);
  while(F.acc>=NET_ST&&j<8){if(F.step>=pf+NET_D){blocked=true;break}
    const now=F.inp.filter(x=>x[0]===F.step).sort((a,b)=>a[1]-b[1]||a[2]-b[2]);
    if(now.length)brWith(F.rng,()=>now.forEach(([,s,u])=>{const pl=F.tm[s][u];if(pl&&fbUlt(F,pl))pl.hl=1}));
    F.inp=F.inp.filter(x=>x[0]>F.step);
    const ph0=F.phase;brWith(F.rng,()=>fbStep(F,NET_ST));F.step++;F.acc-=NET_ST;j++;
    if(F.phase!==ph0){fbPhase(F);break}if(F.ov)break}
  if(j)netP({fs:F.step});
  F.blk=blocked?(F.blk||0)+dt:0;const w=document.getElementById('fbWait');if(w){const t=F.blk>.5?'· ⏳ รอเพื่อน…':'';if(w.textContent!==t)w.textContent=t}}
function netFbHt2(F,ph){const o=1-F.me,T=F.tm[o];if(['att','bal','def'].includes(ph.tac))F.tac[o]=ph.tac;
  if(Array.isArray(ph.pos)&&ph.pos.length===T.length&&ph.pos.slice().sort().join()===T.map(p=>p.pos).sort().join())T.forEach((p,k)=>{if(p.pos!==ph.pos[k]){p.pos=ph.pos[k];p.uk=fbUltKey(p)}});
  F.htReady=false;F.half=2;F.t=0;F.stop=0;brWith(F.rng,()=>fbKick(F,1));fbOvHide()}
function netFbBtn(F,v,el){if(v==='pause')return true;if(v==='quit'){FB=null;netBack();return true}
  if(v==='ht2'){if(F.htReady)return true;F.htReady=true;netP({ht:{h:1,tac:F.tac[F.me],pos:F.tm[F.me].map(p=>p.pos)},fs:F.step});fbHalfTime(F);return true}
  if((v.startsWith('tac')||v.startsWith('sw'))&&F.htReady)return true;
  if(['again','swap','setup','menu'].includes(v)){if(v==='menu'){netLeave();return true}netBack();return true}return false}
function netFbPhase(F){if(F.phase==='gg0'){F.gg=1;F.t=0;F.stop=0;F.len=60;fbOvShow(`<div class="fb-ovb"><h3>⏱️ หมดเวลา · เสมอ ${F.sc[0]}–${F.sc[1]}</h3><p>⚡ โกลเดนโกล 1 นาที · ใครยิงก่อนชนะ</p></div>`);setTimeout(()=>{if(FB!==F)return;brWith(F.rng,()=>fbKick(F,0));fbOvHide()},1800);return true}
  if(F.phase==='pen'){const P={sc:[0,0],res:[[],[]],k:[0,0]};brWith(F.rng,()=>{for(let r=1;r<=30;r++){for(const s of [0,1]){const o=F.tm[s].slice().sort((a,b)=>b.st.SHO-a.st.SHO),k=o[P.k[s]%o.length],gk=fbPenGK(F,1-s),pg=Math.max(.35,Math.min(.9,.72+(k.st.SHO-(gk.st.GK||50))/180)),g=Math.random()<pg;P.res[s].push(g);if(g)P.sc[s]++;P.k[s]++}if(r>=3&&P.sc[0]!==P.sc[1])break;if(r===30)P.sc[Math.random()<.5?0:1]++}});
    F.pens=P;fbEnd(F);return true}
  if(F.phase==='ht'){F.htReady=false}return false}
/* --- shared end + room navigation --- */
function netAfter(){const box=document.createElement('div');box.className='net-af';box.innerHTML=`<button class="ar-btn pri" data-na="back">🌐 กลับห้อง · เล่นอีกรอบ</button><button class="ar-btn" data-na="out">ออกจากห้อง</button>`;
  box.querySelector('[data-na=back]').onclick=netBack;box.querySelector('[data-na=out]').onclick=netLeave;
  ['wAgain','wNew'].forEach(id=>{const e=document.getElementById(id);if(e)e.remove()});
  const fo=document.querySelector('#fbOv .fb-ovb');if(fo){fo.querySelectorAll('[data-v=again],[data-v=swap],[data-v=setup]').forEach(e=>e.remove());fo.appendChild(box);return}
  const be=document.getElementById('brEnd');if(be&&be.innerHTML){be.querySelectorAll('button').forEach(b=>{if(!b.closest('.net-af'))b.hidden=true});be.appendChild(box);return}
  const w=arBody.querySelector('.ar-wrap');(w||arBody).appendChild(box)}
function netCleanup(){clearInterval(NET.tm);NET_RNG=null;NET_QR=null;if(NET.saved){Object.assign(BRC,NET.saved.brc);BR_SPEED=NET.saved.spd;NET.saved=null}
  if(RB&&RB.net)RB=null;if(BR&&BR.net){BR.dead=1;BR=null}if(FB&&FB.net)FB=null;document.querySelectorAll('.net-gone').forEach(e=>e.remove())}
function netBack(){netCleanup();if(!NET.room){NET.ph='off';return menu('')}NET.ph='lobby';NET.ready=false;NET.cur=null;netP({ph:'lobby',ready:false,start:null,mv:[],fi:[],fs:0,bt:null,ht:null});document.getElementById('arTitle').textContent='🌐 ออนไลน์ 2 เครื่อง';arRound.textContent='';netDraw()}
function netLeave(){netCleanup();const r=NET.room;NET.room=null;NET.ph='off';NET.P=null;NET.peerId=null;if(r)try{r.leave()}catch(e){}menu('')}
