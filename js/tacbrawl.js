/* Tactical Brawl — hybrid mode: characters fight on their own, player issues tactical commands.
   Wraps the existing Brawl engine (brFight/brStep/brDmg/brResult). Original Brawl is untouched (everything gated by B.tb). */
(function(){'use strict';
const $=s=>document.querySelector(s),E=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),LSg=(k,d)=>{try{return localStorage.getItem(k)??d}catch(e){return d}};
const CLSA={assn:.9,blast:.8,front:.6,mark:.35,ctrl:.45,sup:.2,summ:.35,trap:.3};
/* ---------- personality (derived from existing stats + class; nothing stored) ---------- */
function trait(p){const s=(p.s||[]).map(x=>+x||3);while(s.length<5)s.push(3);const c=brClassOf(p),n=x=>(x-1)/4;
 const agg=cl(.5*(CLSA[c]??.4)+.5*(n(s[1])*.6+(1-n(s[0]))*.4)),dis=cl(n(s[2])*.6+n(s[0])*.4),exp=cl((n(s[2])+n(s[4]))/2),imp=cl(1-(dis*.6+exp*.4)+agg*.25-.1);
 let k='bal',nm='สมดุล',ds='ปรับตามสถานการณ์';
 if(agg>.62&&imp>.45){k='rel';nm='บุกไม่หยุด';ds='กดดันต่อเนื่อง ไม่ค่อยถอยแม้เลือดต่ำ'}
 else if(imp>.62){k='imp';nm='ใจร้อน';ds='ชอบพุ่งเกินตัว เสี่ยงเปิดช่อง'}
 else if(dis>.62){k='dis';nm='ระเบียบ';ds='ระวังตัว ทำตามแผนแม่น'}
 else if(agg<.4){k='def';nm='ตั้งรับสวนกลับ';ds='รอจังหวะ สวนเมื่อโดนตี'}
 else if(exp>.66){k='vet';nm='ช่ำชอง';ds='รู้จังหวะถอยและกลับมา'}
 return{agg,dis,exp,imp,k,nm,ds,ret:cl(.12+(1-agg)*.3+dis*.12),cls:c}}
const TR=p=>p._tbT||(p._tbT=trait(p));
/* ---------- command table ---------- */
const CMD={push:{ic:'⚔️',n:'PUSH',th:'บุก',cd:10,du:5,tip:'บุกเข้าหาศัตรู ตีแรงขึ้น แต่เปิดช่อง'},
 hold:{ic:'🛡️',n:'HOLD',th:'ตั้งรับ',cd:12,du:6,tip:'ยึดจุด ลดดาเมจ สวนกลับเมื่อโดนตี'},
 flank:{ic:'↪️',n:'FLANK',th:'อ้อม',cd:14,du:4.5,tip:'อ้อมข้าง ตีแรกแรงมาก (ต้องอยู่ห่าง)'},
 diseng:{ic:'💨',n:'RETREAT',th:'ถอย',cd:12,du:3.5,tip:'ถอยตั้งหลัก ลดดาเมจที่รับ'},
 focus:{ic:'🎯',n:'FOCUS',th:'โฟกัส',cd:15,du:6,tip:'ทั้งทีมรุมเป้าหมายเดียว (แตะชิปศัตรู)'},
 sig:{ic:'✨',n:'SIGNATURE',th:'ท่าเด่น',cd:24,du:4,tip:'รีเซ็ตสกิลทันที และสกิลถัดไปแรงขึ้น'}};
const APP={rush:{n:'บุกเร็ว',d:'PUSH เย็นเร็ว · เริ่มด้วยไม้ตาย +20',cd:{push:.7},ult:20},
 wall:{n:'ตั้งรับ',d:'HOLD เย็นเร็ว · เริ่มด้วยเกราะ +10% HP',cd:{hold:.7},hp:.1},
 pinc:{n:'ล้อมโจมตี',d:'FLANK เย็นเร็ว · ตีแรกอ้อมแรงขึ้น',cd:{flank:.7},flk:1.15},
 scout:{n:'สอดแนม',d:'ข่าวกรองศัตรูแม่นยำ · SIGNATURE เย็นเร็ว',cd:{sig:.7},scout:1}};
const SIT=[{k:'n',n:'ปะทะตรงหน้า',d:'ไม่มีเงื่อนไขพิเศษ'},{k:'amb',n:'ถูกดักซุ่ม',d:'ศัตรูเริ่มด้วยไม้ตาย +30 แต่ HP -10%'},{k:'hi',n:'ได้ที่สูง',d:'ทีมคุณเริ่มด้วยไม้ตาย +25'},{k:'rush',n:'เวลาจำกัด',d:'Overdrive มาเร็วขึ้น'}];
let S=null,root=null,sty=null;
/* ---------- intel (shown on prep; tags may be estimated and wrong until observed) ---------- */
function intelFor(p,scout){const t=TR(p),all=['rel','imp','dis','def','vet','bal'],seen=S&&S.seen[p.name]||{};
 const tag=(key,val,real)=>{const ok=seen[key]||Math.random()>(scout?.08:.28);return{key,v:ok?val:all[(all.indexOf(val)+1+(Math.random()*4|0))%all.length],c:!!seen[key]}};
 return[tag('arch',t.k,1),{key:'ret',v:t.ret>.28?'ถอยเร็ว':'ไม่ค่อยถอย',c:!!seen.ret},{key:'ult',v:p._tbU||(p._tbU=Math.random()<.5?'ใช้ไม้ตายทันที':'เก็บไม้ตายรอจังหวะ'),c:false}]}
const ARCH={rel:'บุกไม่หยุด',imp:'ใจร้อน',dis:'ระเบียบ',def:'ตั้งรับสวนกลับ',vet:'ช่ำชอง',bal:'สมดุล'};
/* ---------- CSS ---------- */
function css(){if(sty)return;sty=document.createElement('style');sty.textContent=`
#tbRoot{position:fixed;z-index:9000;background:#0b1017;color:#e8eef5;font:14px/1.4 system-ui,'Noto Sans Thai',sans-serif;overflow:auto;-webkit-overflow-scrolling:touch}
#tbRoot *{box-sizing:border-box}#tbRoot .w{max-width:760px;margin:0 auto;padding:14px 14px 90px}
#tbRoot h1{font-size:20px;margin:0;letter-spacing:.04em}#tbRoot .sub{color:#8fa3b8;font-size:12px}
#tbRoot .top{display:flex;gap:10px;align-items:center;margin-bottom:12px}#tbRoot .bk{border:0;background:#1a2431;color:#cfd8e3;border-radius:10px;width:40px;height:40px;font-size:20px;cursor:pointer}
#tbRoot h3{font-size:12px;letter-spacing:.12em;color:#8fa3b8;margin:16px 0 6px;font-weight:600}
#tbRoot .row{display:flex;gap:8px;flex-wrap:wrap}#tbRoot .pill{border:1px solid #2a3544;background:#101620;color:#cfd8e3;border-radius:99px;padding:8px 14px;font:inherit;font-size:13px;cursor:pointer}
#tbRoot .pill.on{border-color:#f2a93b;background:#241c0e;color:#fff}
#tbRoot .slots{display:flex;gap:8px}#tbRoot .slot{flex:1;min-height:76px;border:1px dashed #2a3544;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;color:#6b7c90;padding:4px;text-align:center}
#tbRoot .slot.f{border:1px solid #f2a93b;background:#17120a;color:#fff}#tbRoot .slot img{width:40px;height:40px;border-radius:50%;object-fit:cover}
#tbRoot input.q{width:100%;border:1px solid #2a3544;background:#101620;color:#fff;border-radius:10px;padding:10px 12px;font:inherit;margin-bottom:8px}
#tbRoot .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(72px,1fr));gap:6px;max-height:300px;overflow:auto;padding:2px}
#tbRoot .t{position:relative;border:1px solid #1f2a38;background:#101620;border-radius:10px;padding:4px;cursor:pointer;color:#cfd8e3;font:inherit;font-size:10px;text-align:center}
#tbRoot .t img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px;display:block}#tbRoot .t.on{border-color:#f2a93b;box-shadow:0 0 0 1px #f2a93b}
#tbRoot .t i{position:absolute;top:3px;right:3px;font-style:normal;font-size:12px;background:#0008;border-radius:6px;padding:0 3px}
#tbRoot .en{display:flex;gap:10px;align-items:flex-start;border:1px solid #1f2a38;background:#101620;border-radius:12px;padding:8px;margin-bottom:6px}
#tbRoot .en img{width:48px;height:48px;border-radius:10px;object-fit:cover}#tbRoot .tg{display:inline-block;font-size:11px;border:1px solid #2a3544;border-radius:99px;padding:1px 8px;margin:2px 4px 0 0;color:#cfd8e3}
#tbRoot .tg.c{border-color:#14532d;color:#4ade80}#tbRoot .tg.e{border-style:dashed;color:#fbbf24}
#tbRoot .ap{border:1px solid #2a3544;background:#101620;border-radius:12px;padding:10px;text-align:left;color:#cfd8e3;font:inherit;cursor:pointer;flex:1 1 140px}
#tbRoot .ap.on{border-color:#f2a93b;background:#17120a;color:#fff}#tbRoot .ap b{display:block}#tbRoot .ap small{color:#8fa3b8}
#tbRoot .go{position:sticky;bottom:10px;display:block;width:100%;border:0;border-radius:14px;background:#f2a93b;color:#1a1204;font:inherit;font-weight:700;font-size:16px;padding:15px;margin-top:16px;cursor:pointer}
#tbRoot .go:disabled{opacity:.4}#tbRoot .bar{height:8px;border-radius:5px;background:#1a2431;overflow:hidden;margin:4px 0}#tbRoot .bar i{display:block;height:100%;background:#f2a93b}
#tbRoot .kv{display:flex;justify-content:space-between;border-bottom:1px solid #1a2431;padding:6px 0;font-size:13px}
#tbDock{position:fixed;z-index:8500;pointer-events:none;display:flex;flex-direction:column;gap:5px;justify-content:flex-end;padding:0 66px calc(6px + env(safe-area-inset-bottom)) 6px}
#tbDock>*{pointer-events:auto}#tbDock .ch{display:flex;gap:5px;justify-content:space-between}#tbDock .ca,#tbDock .ce{display:flex;gap:4px;flex-wrap:wrap}
#tbDock .u{border:1px solid #2a3544;background:#0c121add;color:#fff;border-radius:9px;padding:2px 6px 3px;font:inherit;font-size:10.5px;min-width:58px;text-align:left;cursor:pointer}
#tbDock .u.sel{border-color:#f2a93b}#tbDock .u.dead{opacity:.3}#tbDock .u.e{border-color:#4a2a2a}#tbDock .u.e.tgt{border-color:#ef4444}
#tbDock .u .h{height:4px;border-radius:3px;background:#222;margin-top:2px;overflow:hidden}#tbDock .u .h i{display:block;height:100%;background:#4ade80}#tbDock .u.e .h i{background:#f87171}
#tbDock .u small{display:block;color:#9fb0c3;font-size:9.5px;white-space:nowrap}
#tbDock .cm{display:flex;gap:5px}#tbDock .cb{position:relative;flex:1;height:54px;border:1px solid #2a3544;background:#0c121aee;color:#fff;border-radius:11px;font:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;overflow:hidden;cursor:pointer;padding:0}
#tbDock .cb b{font-size:19px;line-height:1}#tbDock .cb span{font-size:9.5px;color:#9fb0c3}#tbDock .cb .cd{position:absolute;left:0;bottom:0;height:100%;background:#000a;width:0;transition:none}
#tbDock .cb.act{border-color:#f2a93b;background:#241c0e}#tbDock .cb.no{opacity:.45}#tbDock .cb u{position:absolute;top:2px;right:4px;text-decoration:none;font-size:10px;color:#fbbf24}
#tbFeed{position:fixed;z-index:8400;pointer-events:none;font-size:11.5px;color:#fff;text-shadow:0 1px 2px #000;display:flex;flex-direction:column;gap:2px}
#tbFeed div{background:#000a;border-radius:6px;padding:1px 7px;width:fit-content;max-width:90%}
#tbToast{position:fixed;z-index:8600;left:50%;transform:translateX(-50%);background:#7f1d1de6;color:#fff;border-radius:9px;padding:6px 12px;font-size:12.5px;pointer-events:none;opacity:0;transition:opacity .2s}
@media (max-height:480px){#tbDock .cb{height:38px}#tbDock .cb span{display:none}#tbFeed{display:none}}
@media (prefers-reduced-motion:reduce){#tbRoot *{transition:none!important}}`;document.head.appendChild(sty)}
function fit(el){const v=window.visualViewport;if(!el)return;if(v){el.style.left=v.offsetLeft+'px';el.style.top=v.offsetTop+'px';el.style.width=v.width+'px';el.style.height=v.height+'px'}else{el.style.left=el.style.top='0';el.style.width='100vw';el.style.height='100vh'}}
function fitAll(){fit(root);const d=$('#tbDock');if(d){fit(d);const v=window.visualViewport;d.style.height='auto';d.style.top='auto';d.style.bottom=(v?Math.max(0,innerHeight-v.height-v.offsetTop):0)+'px'}const f=$('#tbFeed');if(f){const v=window.visualViewport;f.style.left=((v?v.offsetLeft:0)+8)+'px';f.style.top=((v?v.offsetTop:0)+(innerWidth<innerHeight?96:60))+'px'}}
addEventListener('resize',fitAll);window.visualViewport&&visualViewport.addEventListener('resize',fitAll);
/* ---------- roster ---------- */
const pool=()=>RGP.filter(p=>!p.pcm&&!p.codeOnly&&p.img&&p.s);
const tileH=(p,on)=>{const t=TR(p),c=BR_CLS[t.cls]||{};return`<button class="t${on?' on':''}" data-pk="${RGP.indexOf(p)}" title="${E(p.name)}"><img loading="lazy" src="${E(p.img)}" alt=""><i>${c.ic||''}</i>${E(nm1(p.name))}</button>`};
/* ---------- prep screen ---------- */
function open(){css();if(root)root.remove();root=document.createElement('div');root.id='tbRoot';document.body.appendChild(root);root.onclick=onClick;fitAll();
 S={n:+LSg('tbN','2')||2,mine:[],foe:[],app:'rush',q:'',cls:'',sit:SIT[Math.random()*SIT.length|0],wins:[0,0],round:1,mom:0,adj:[],seen:{},cmdN:{},cmdOk:{},mapK:null};newFoes();prep()}
function newFoes(){const P=pool(),f=[];while(f.length<S.n){const p=P[Math.random()*P.length|0];if(!f.includes(p)&&!S.mine.includes(p))f.push(p)}S.foe=f;S.intel=f.map(p=>intelFor(p,S.app==='scout'))}
function prep(){if(!root)return;const keep=root.scrollTop;const P=pool().filter(p=>(!S.q||p.name.includes(S.q))&&(!S.cls||brClassOf(p)===S.cls)).slice(0,90);
 const ok=S.mine.length===S.n;
 root.innerHTML=`<div class="w"><div class="top"><button class="bk" data-a="x" aria-label="ปิด">‹</button><div><h1>TACTICAL BRAWL</h1><div class="sub">ตัวละครสู้เอง · คุณสั่งแผน · ชนะ 2 ใน 3 ปะทะ</div></div></div>
 <h3>ขนาดทีม</h3><div class="row">${[2,3].map(n=>`<button class="pill${S.n===n?' on':''}" data-a="n" data-v="${n}">${n}v${n}</button>`).join('')}</div>
 <h3>กำลังพลของคุณ (${S.mine.length}/${S.n})</h3><div class="slots">${Array.from({length:S.n},(_,i)=>{const p=S.mine[i];if(!p)return'<div class="slot">ว่าง</div>';const t=TR(p);return`<div class="slot f"><img src="${E(p.img)}" alt=""><b>${E(nm1(p.name))}</b><span>${(BR_CLS[t.cls]||{}).n||''} · ${t.nm}</span></div>`}).join('')}</div>
 <div class="row" style="margin-top:8px"><button class="pill" data-a="auto">🎲 สุ่มเต็มทีม</button><button class="pill" data-a="clr">ล้าง</button></div>
 <h3>เลือกตัวละคร</h3><input class="q" placeholder="ค้นหาชื่อ" value="${E(S.q)}" data-a="q"><div class="row" style="margin-bottom:8px"><button class="pill${S.cls?'':' on'}" data-a="c" data-v="">ทั้งหมด</button>${Object.entries(BR_CLS).map(([k,v])=>`<button class="pill${S.cls===k?' on':''}" data-a="c" data-v="${k}">${v.ic} ${v.n}</button>`).join('')}</div>
 <div class="grid">${P.map(p=>tileH(p,S.mine.includes(p))).join('')}</div>
 <h3>แนวทางการรบ</h3><div class="row">${Object.entries(APP).map(([k,a])=>`<button class="ap${S.app===k?' on':''}" data-a="app" data-v="${k}"><b>${a.n}</b><small>${a.d}</small></button>`).join('')}</div>
 <h3>ข่าวกรองคู่ต่อสู้ <span style="font-weight:400">· ขอบประ = ประมาณการ อาจผิด · เส้นเขียว = ยืนยันแล้ว</span></h3>${S.foe.map((p,i)=>`<div class="en"><img src="${E(p.img)}" alt=""><div><b>${E(nm1(p.name))}</b> <span class="sub">${(BR_CLS[brClassOf(p)]||{}).ic||''} ${(BR_CLS[brClassOf(p)]||{}).n||''}</span><div>${S.intel[i].map(t=>`<span class="tg ${t.c?'c':'e'}">${E(t.key==='arch'?ARCH[t.v]:t.v)}</span>`).join('')}</div></div></div>`).join('')}
 <div class="row"><button class="pill" data-a="re">🔄 เปลี่ยนคู่ต่อสู้</button></div>
 <h3>สถานการณ์</h3><div class="kv"><span>${S.sit.n}</span><span class="sub">${S.sit.d}</span></div>
 <button class="go" data-a="go" ${ok?'':'disabled'}>${ok?'เริ่มปะทะ':'เลือกให้ครบ '+S.n+' คน'}</button></div>`;
 root.scrollTop=keep;const q=root.querySelector('input.q');if(q)q.oninput=()=>{S.q=q.value.trim();const g=root.querySelector('.grid'),P=pool().filter(p=>(!S.q||p.name.includes(S.q))&&(!S.cls||brClassOf(p)===S.cls)).slice(0,90);g.innerHTML=P.map(p=>tileH(p,S.mine.includes(p))).join('')}}
function onClick(e){const b=e.target.closest('[data-a],[data-pk]');if(!b)return;if(b.dataset.pk!=null){const p=RGP[+b.dataset.pk],i=S.mine.indexOf(p);if(i>=0)S.mine.splice(i,1);else if(S.mine.length<S.n&&!S.foe.includes(p))S.mine.push(p);return prep()}
 const a=b.dataset.a,v=b.dataset.v;
 if(a==='x'){close(true);return}if(a==='n'){S.n=+v;try{localStorage.setItem('tbN',v)}catch(e){}S.mine=S.mine.slice(0,S.n);newFoes();return prep()}
 if(a==='c'){S.cls=v;return prep()}if(a==='app'){S.app=v;S.intel=S.foe.map(p=>intelFor(p,v==='scout'));return prep()}if(a==='re'){newFoes();S.sit=SIT[Math.random()*SIT.length|0];return prep()}
 if(a==='clr'){S.mine=[];return prep()}if(a==='auto'){const P=pool().filter(p=>!S.foe.includes(p)&&!S.mine.includes(p));while(S.mine.length<S.n)S.mine.push(P.splice(Math.random()*P.length|0,1)[0]);return prep()}
 if(a==='go'&&S.mine.length===S.n)startFight(true)}
/* ---------- fight start ---------- */
function startFight(first){if(first){S.mapK=null}root.style.display='none';
 const ids=[...S.mine,...S.foe].map(p=>RGP.indexOf(p));
 const ar=document.getElementById('arena');['intro','g49home','bpXP'].forEach(i=>{const e=document.getElementById(i);e&&e.remove()});if(ar&&ar.hidden&&typeof openArena==='function')openArena();
 if(typeof brHideResult==='function')try{brHideResult()}catch(e){}const er=document.getElementById('brEnd');if(er){er.className='';er.innerHTML=''}
 BR_N=S.n;const mk=brMapKey('rnd');brFight(ids,{map:mk});const B=BR;
 const A=APP[S.app];B.tb={cd:{},act:{},log:[],dmg:{},cmds:{},ok:{},evt:{},sel:0,seen:{},sit:S.sit.k,mom:S.mom,ads:S.adj.slice(),lastEnemyNote:0,t0:0};
 const cds=Object.assign({},...[A.cd]),adjC=S.adj.includes('cd')?.75:1;B.tb.cdm={};Object.keys(CMD).forEach(k=>B.tb.cdm[k]=(cds[k]||1)*adjC);
 B.f.forEach(f=>{f.tb={tr:TR(f.p),cmd:null,until:0,mood:null,mu:0,nx:3+Math.random()*6,flk:0,sig:0,over:0};
  if(f.s===0){if(A.ult)f.ult=Math.min(100,f.ult+A.ult);if(A.hp){f.mx*=1+A.hp;f.hp=f.mx}if(S.adj.includes('ult'))f.ult=Math.min(100,f.ult+30);if(S.adj.includes('hp')){f.mx*=1.08;f.hp=f.mx}if(S.mom>0)f.ult=Math.min(100,f.ult+12*S.mom);if(S.mom<0)f.ult=Math.min(100,f.ult+8*-S.mom)}
  else{f.tb.adapt=S.enAd||{};if(S.sit.k==='amb'){f.ult=Math.min(100,f.ult+30);f.hp=f.mx*=.9}}
  if(f.s===0&&S.sit.k==='hi')f.ult=Math.min(100,f.ult+25)});
 if(S.sit.k==='rush')B.bt=Math.max(B.bt||0,22);
 try{window.QTE&&(QTE.CFG.qte=false)}catch(e){}
 mkDock();fitAll();brBan(`⚑ ปะทะที่ ${S.round} · ${S.sit.n}`,'#fde68a')}
/* ---------- dock ---------- */
function mkDock(){let d=$('#tbDock');if(d)d.remove();d=document.createElement('div');d.id='tbDock';document.body.appendChild(d);
 let f=$('#tbFeed');if(f)f.remove();f=document.createElement('div');f.id='tbFeed';document.body.appendChild(f);let t=$('#tbToast');if(!t){t=document.createElement('div');t.id='tbToast';document.body.appendChild(t)}
 d.onclick=e=>{const b=e.target.closest('[data-c],[data-u],[data-e]');if(!b)return;const B=BR;if(!B||!B.tb)return;if(b.dataset.u!=null){B.tb.sel=+b.dataset.u;return dockUpd(true)}if(b.dataset.e!=null){const o=B.f[+b.dataset.e];return cmd('focus',o)}cmd(b.dataset.c)};
 addEventListener('keydown',kd);dockUpd(true)}
function kd(e){const B=typeof BR!=='undefined'&&BR;if(!B||!B.tb||B.over)return;const k={'1':'push','2':'hold','3':'flank','4':'diseng','5':'focus','6':'sig'}[e.key];if(k)cmd(k)}
function toast(m){const t=$('#tbToast');if(!t)return;t.textContent=m;t.style.opacity=1;t.style.bottom=(($('#tbDock')||{}).offsetHeight||120)+14+'px';clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.opacity=0,1600)}
function logE(B,t){B.tb.log.unshift({t,at:B.time});B.tb.log.length=Math.min(B.tb.log.length,12)}
const allies=B=>B.f.filter(f=>f.s===0&&!f.bench&&!f.off),foes=B=>B.f.filter(f=>f.s===1&&!f.bench&&!f.off);
function nearest(f,B){let b=null,d=1e9;B.f.forEach(o=>{if(o.s!==f.s&&o.hp>0&&!o.bench&&!o.off){const q=Math.hypot(o.x-f.x,o.y-f.y);if(q<d){d=q;b=o}}});return b?{o:b,d}:null}
function dockUpd(force){const B=typeof BR!=='undefined'&&BR,d=$('#tbDock');if(!d||!B||!B.tb)return;const T=B.tb,A=allies(B),Fo=foes(B);if(!A.find((f,i)=>B.f.indexOf(f)===T.sel&&f.hp>0)){const a=A.find(f=>f.hp>0);if(a)T.sel=B.f.indexOf(a)}
 const sel=B.f[T.sel],now=B.time;
 const chip=(f,e)=>{const i=B.f.indexOf(f),dead=f.hp<=0,c=f.tb&&f.tb.cmd&&now<f.tb.until?CMD[f.tb.cmd].ic:'';return`<button class="u${e?' e':''}${!e&&i===T.sel?' sel':''}${dead?' dead':''}${e&&B.focus&&B.focus[1]&&B.focus[1].o===f&&now<B.focus[1].until?' tgt':''}" ${e?`data-e="${i}"`:`data-u="${i}"`}>${E(nm1(f.p.name))} ${c}<div class="h"><i style="width:${Math.max(0,f.hp/f.mx*100)}%"></i></div><small>${e?(f.tb&&f.tb.mood==='ret'?'ถอย':f.hp/f.mx<.3?'เปราะ!':ARCH[f.tb?f.tb.tr.k:'bal']):(f.ult>=100?'⚡ไม้ตายพร้อม':f.hp/f.mx<.3?'HP ต่ำ':'ปกติ')}</small></button>`};
 const ck=k=>avail(B,k,sel);const html=`<div class="ch"><div class="ca">${B.f.filter(f=>f.s===0&&!f.bench).map(f=>chip(f,0)).join('')}</div><div class="ce">${B.f.filter(f=>f.s===1&&!f.bench).map(f=>chip(f,1)).join('')}</div></div>
 <div class="cm">${Object.keys(CMD).map((k,i)=>{const c=CMD[k],cdl=Math.max(0,(T.cd[k]||0)-now),tot=c.cd*(T.cdm[k]||1),av=ck(k),on=sel&&sel.tb&&sel.tb.cmd===k&&now<sel.tb.until;return`<button class="cb${on?' act':''}${av.ok?'':' no'}" data-c="${k}" title="${E(c.tip)}" aria-label="${c.th}"><b>${c.ic}</b><span>${c.th}</span><u>${i+1}</u><i class="cd" style="width:${cdl>0?Math.min(100,cdl/tot*100):0}%"></i></button>`}).join('')}</div>`;
 const sig=html.replace(/style="width:[\d.]+%"/g,'');if(force||d._h!==sig){d._h=sig;d.innerHTML=html}else{const tp=document.createElement('div');tp.innerHTML=html;const a=d.querySelectorAll('.h i,.cd'),b=tp.querySelectorAll('.h i,.cd');a.forEach((el,i)=>{if(b[i])el.style.width=b[i].style.width})}
 const fd=$('#tbFeed');if(fd)fd.innerHTML=T.log.filter(l=>now-l.at<7).slice(0,3).map(l=>`<div>${l.t}</div>`).join('')}
/* ---------- command logic ---------- */
function avail(B,k,u){const T=B.tb;if(!u||u.hp<=0)return{ok:0,r:'ไม่มีตัวที่เลือก'};const now=B.time;if((T.cd[k]||0)>now)return{ok:0,r:'ยังเย็นตัว '+Math.ceil(T.cd[k]-now)+' วิ'};
 const live=Object.values(T.act).filter(x=>x&&x.until>now).length;if(k!=='focus'&&k!=='sig'&&live>=2)return{ok:0,r:'สั่งพร้อมกันได้ 2 คำสั่ง'};
 if(k!=='focus'&&u.tb.cmd&&now<u.tb.until&&k!=='sig')return{ok:0,r:'ตัวนี้กำลังทำคำสั่งอยู่'};
 const n=nearest(u,B);if(!n)return{ok:0,r:'ไม่มีศัตรู'};
 if(k==='push'&&u.hp/u.mx<.25)return{ok:0,r:'HP ต่ำเกินจะบุก'};
 if(k==='flank'&&n.d<110)return{ok:0,r:'ศัตรูใกล้เกินจะอ้อม'};
 if(k==='diseng'&&u.hp/u.mx>=.7&&n.d>170)return{ok:0,r:'ยังไม่จำเป็นต้องถอย'};
 if(k==='sig'&&(u.abT||0)<=.6)return{ok:0,r:'สกิลพร้อมอยู่แล้ว'};
 return{ok:1}}
function cmd(k,tg){const B=BR;if(!B||!B.tb||B.over)return;const T=B.tb,u=B.f[T.sel],now=B.time;const a=avail(B,k,u);if(!a.ok)return toast(a.r);
 const t=u.tb,tr=t.tr,nm=nm1(u.p.name);T.cmds[k]=(T.cmds[k]||0)+1;S&&(S.cmdN[k]=(S.cmdN[k]||0)+1);
 const finish=(d)=>{T.cd[k]=now+CMD[k].cd*(T.cdm[k]||1)};
 if(k==='focus'){const e=tg||foes(B).filter(f=>f.hp>0).sort((a,b)=>a.hp/a.mx-b.hp/b.mx)[0];if(!e)return;B.focus=B.focus||{};B.focus[1]={o:e,until:now+CMD.focus.du};allies(B).forEach(f=>{f.tb._tf=now+CMD.focus.du});finish();logE(B,`🎯 โฟกัส ${E(nm1(e.p.name))}`);T.ok.focus=(T.ok.focus||0)+0;T.act.focus={until:now+CMD.focus.du};return dockUpd(true)}
 if(k==='sig'){u.abT=0;t.sig=now+CMD.sig.du;t.sigM=1.3+(tr.exp-.5)*.3;finish();logE(B,`✨ ${E(nm)} ท่าเด่น`);brPop(u.x,u.y-u.r-18,'✨ SIGNATURE','#fde68a',16);return dockUpd(true)}
 /* personality interpretation */
 let mis=null;
 if(k==='diseng'&&tr.agg>.7&&Math.random()<.35){mis='ไม่ยอมถอย!'}
 if(k==='hold'&&tr.imp>.6&&Math.random()<tr.imp-.3){t._holdBreak=now+1.6}
 if(k==='flank'&&tr.imp>.6&&Math.random()<tr.imp-.35){t._flkEarly=now+1.4}
 t.cmd=k;t.until=now+CMD[k].du*(k==='push'?(1+(tr.agg-.5)*.4):k==='hold'?(.85+tr.dis*.3):1);t.cx=u.x;t.cy=u.y;t.flk=0;t.strong=1;
 if(k==='flank'){t.side=Math.random()<.5?1:-1;t.flkM=(APP[S.app].flk||1)*(1.45+(tr.imp-.4)*.2);t.fk=0}
 if(k==='diseng'&&mis){t.cmd=null;brPop(u.x,u.y-u.r-18,'😤 '+mis,'#fca5a5',15);logE(B,`😤 ${E(nm)} ${mis}`);T.ok.dis0=(T.ok.dis0||0)+1}
 else{brPop(u.x,u.y-u.r-18,CMD[k].ic+' '+CMD[k].n,'#fde68a',15);logE(B,`${CMD[k].ic} ${E(nm)} — ${CMD[k].th}${tr.k==='vet'&&k==='diseng'?' (ถอยรัดกุม)':''}`)}
 T.act[u.p.name]={until:t.until};finish();dockUpd(true)}
/* ---------- step wrapper ---------- */
const _step=window.brStep;window.brStep=function(dt){_step(dt);const B=typeof BR!=='undefined'?BR:null;if(B&&B.tb&&!B.over&&!B.sim)tick(B,dt)};
function tick(B,dt){const T=B.tb,now=B.time;if(now-(T._dk||0)>.2){T._dk=now;dockUpd()}
 B.f.forEach(f=>{if(f.hp<=0||f.bench||f.off||!f.tb)return;const t=f.tb,tr=t.tr,n=nearest(f,B);if(!n)return;const e=n.o,dx=e.x-f.x,dy=e.y-f.y,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,sp=BR_SPD0*(f.sp||1)*BR_SPEED;let mx=0,my=0,am=0;
  const act=t.cmd&&now<t.until?t.cmd:null;if(t.cmd&&now>=t.until){if(t.cmd==='flank'&&!t.fk)logE(B,`↪️ ${E(nm1(f.p.name))} อ้อมไม่ทัน`);if(t.cmd==='hold'&&f.s===0&&t.cnt)T.ok.hold=(T.ok.hold||0)+1;t.cmd=null}
  if(act==='push'){const k=.5+tr.agg*.35;if(L>f.r+e.r+8){mx=ux*k;my=uy*k}}
  else if(act==='hold'){if(!(t._holdBreak>now)){const ax=t.cx-f.x,ay=t.cy-f.y,al=Math.hypot(ax,ay);if(al>26){mx=ax/al*(.55+tr.dis*.3);my=ay/al*(.55+tr.dis*.3)}}else{mx=ux*.4;my=uy*.4}}
  else if(act==='flank'){const px=-uy*t.side,py=ux*t.side,close=L<110;if(!close&&!(t._flkEarly>now)){mx=px*.9+ux*.35;my=py*.9+uy*.35}else{mx=ux*.8;my=uy*.8;if(!t.fk&&close){t.fk=1;t.flk=now+3}}}
  else if(act==='diseng'){mx=-ux*(.85+tr.exp*.3);my=-uy*(.85+tr.exp*.3);if(tr.k==='vet'&&Math.random()<dt*.5&&f.hp<f.mx){f.hp=Math.min(f.mx,f.hp+f.mx*.01)}}
  else{/* autonomous personality */
   const hp=f.hp/f.mx,adp=t.adapt||{},thr=tr.ret+(adp.ret||0);
   if(t.mood==='ret'){if(now>t.mu||hp>thr+.18)t.mood=null;else{mx=-ux*.55;my=-uy*.55}}
   else if(hp<thr&&f.s===1&&Math.random()<dt*1.4&&L<200){t.mood='ret';t.mu=now+2.2;if(!T.evt['ret'+f.p.name]){T.evt['ret'+f.p.name]=1;T.seen[f.p.name]=Object.assign(T.seen[f.p.name]||{},{ret:1});logE(B,`👁 ${E(nm1(f.p.name))} ถอยตั้งหลัก`)}}
   else if(f.s===0&&hp<.2&&tr.dis>.5&&Math.random()<dt*.8){mx=-ux*.35;my=-uy*.35}
   else if(now>t.nx){t.nx=now+(6+Math.random()*7)*(1.25-tr.imp*.5);if(tr.imp+(adp.imp||0)>.45&&Math.random()<.7){t.over=now+1.3;if(f.s===1&&!T.evt['ov'+f.p.name]){T.evt['ov'+f.p.name]=1;T.seen[f.p.name]=Object.assign(T.seen[f.p.name]||{},{arch:1});logE(B,`👁 ${E(nm1(f.p.name))} พุ่งเกินตัว — เปิดช่อง!`)}}else if(tr.agg>.6){t.over=now+.9}}
   if(t.over>now&&!t.mood){mx=ux*.55;my=uy*.55;am=1}
   if(tr.k==='def'&&L<100&&!t.mood&&Math.random()<dt*.7){mx-=ux*.2;my-=uy*.2}}
  if(mx||my){f.x+=mx*sp*dt*.6;f.y+=my*sp*dt*.6;const R=f.r+Math.max(B.sd||0,B.sdD||0),lo=R,hi=BR_W-R;f.x=cl(f.x,lo,hi);f.y=cl(f.y,lo,hi)}
  if(f.s===1&&f.hp/f.mx<.3&&!T.evt['w'+f.p.name]&&f.hp>0){T.evt['w'+f.p.name]=1;logE(B,`⚠️ โอกาส: ${E(nm1(f.p.name))} เปราะ`)}
  if(f.hp<=0&&!T.evt['d'+f.p.name]){T.evt['d'+f.p.name]=1;logE(B,`☠ ${E(nm1(f.p.name))} ล้ม`)}});
 B.f.forEach(f=>{if(f.hp<=0&&f.tb&&!T.evt['d'+f.p.name]){T.evt['d'+f.p.name]=1;logE(B,`☠ ${E(nm1(f.p.name))} ล้ม`)}})}
/* focus-fire via brFoe (second layer, own key B.focus[1]) */
const _foe=window.brFoe;window.brFoe=function(f){const B=typeof BR!=='undefined'?BR:null;if(B&&B.tb&&f.s===0&&B.focus&&B.focus[1]&&B.time<B.focus[1].until){const o=B.focus[1].o;if(o&&o.hp>0&&!o.bench&&!o.off&&o.s!==f.s)return o}return _foe(f)};
/* damage modifiers */
const _dmg=window.brDmg;let inC=0;window.brDmg=function(src,tgt,amt,kind,o){const B=typeof BR!=='undefined'?BR:null;if(B&&B.tb&&src&&tgt&&src.tb&&tgt.tb&&src.s!==tgt.s&&amt>0&&!B.over){const T=B.tb,now=B.time,a=src.tb,b=tgt.tb;let m=1;
  const mom=src.s===0?1+.05*Math.max(0,T.mom):1+.04*Math.max(0,-T.mom);m*=mom;
  if(a.cmd==='push'&&now<a.until)m*=1.12+(a.tr.agg-.5)*.2;if(b.cmd==='push'&&now<b.until)m*=1.1;
  if(b.cmd==='hold'&&now<b.until&&!(b._holdBreak>now))m*=.72-b.tr.dis*.1;if(b.cmd==='diseng'&&now<b.until)m*=.8;
  if(a.cmd==='flank'&&a.flk>now&&!a.fHit){a.fHit=1;m*=a.flkM||1.4;brPop(tgt.x,tgt.y-tgt.r-22,'↪️ ตีข้าง!','#fde68a',17);T.ok.flank=(T.ok.flank||0)+1;logE(B,`↪️ ${E(nm1(src.p.name))} ตีข้างสำเร็จ`)}
  if(a.sig>now&&kind!=='hit'){m*=a.sigM||1.3;T.ok.sig=(T.ok.sig||0)+1}
  if(b.over>now)m*=1.15;if(a.over>now)m*=1.06;
  if(tgt.s===1&&S&&S.enAd&&S.enAd.dmgIn)m*=1+S.enAd.dmgIn;
  amt*=m;if(src.s===0)T.dmg[src.p.name]=(T.dmg[src.p.name]||0)+amt;else T.dmg['_e'+src.p.name]=(T.dmg['_e'+src.p.name]||0)+amt;
  _dmg.call(this,src,tgt,amt,kind,o);
  if(!inC&&b.cmd==='hold'&&now<b.until&&kind==='hit'&&tgt.hp>0&&Math.random()<.35+b.tr.dis*.2+(b.tr.k==='def'?.25:0)){inC=1;_dmg(tgt,src,amt*.45,'hit');inC=0;brPop(tgt.x,tgt.y-tgt.r-22,'🛡️ สวน!','#93c5fd',15);T.ok.holdC=(T.ok.holdC||0)+1;b.cnt=1}
  return}
 return _dmg.apply(this,arguments)};
/* ---------- report between encounters ---------- */
const _res=window.brResult;window.brResult=function(){const B=typeof BR!=='undefined'?BR:null;if(B&&B.tb&&S){report(B);return}return _res.apply(this,arguments)};
function report(B){if(B.tb._rep)return;B.tb._rep=1;const T=B.tb,w=B.over.w===0?1:0;S.wins[w?0:1]++;S.mom=cl(S.mom+(w?1:-1),-2,2);
 const mine=B.f.filter(f=>f.s===0),mvp=mine.slice().sort((a,b)=>(T.dmg[b.p.name]||0)-(T.dmg[a.p.name]||0))[0];
 B.f.filter(f=>f.s===1).forEach(f=>{S.seen[f.p.name]=Object.assign(S.seen[f.p.name]||{},{arch:1},T.seen[f.p.name]||{})});
 const top=Object.entries(S.cmdN).sort((a,b)=>b[1]-a[1])[0];const adapt={};const notes=[];
 if(top){const k=top[0];if(k==='push'){adapt.ret=-.08;adapt.imp=-.1;notes.push('ศัตรูเริ่มตั้งรับรับการบุกของคุณ')}else if(k==='hold'){adapt.imp=.15;notes.push('ศัตรูเริ่มบุกแหกแนวตั้งรับ')}else if(k==='flank'){adapt.dmgIn=-.05;notes.push('ศัตรูระวังด้านข้างมากขึ้น')}else if(k==='focus'){adapt.ret=.1;notes.push('ศัตรูถอยเร็วขึ้นเมื่อถูกรุม')}else if(k==='diseng'){adapt.imp=.1;notes.push('ศัตรูไล่บี้เมื่อคุณถอย')}else if(k==='sig'){notes.push('ศัตรูเริ่มจับจังหวะท่าเด่นของคุณ')}}
 S.enAd=Object.assign({},S.enAd||{},adapt);
 const over=S.wins[0]>=2||S.wins[1]>=2,won=S.wins[0]>=2;
 const rows=Object.keys(CMD).filter(k=>T.cmds[k]).map(k=>`<div class="kv"><span>${CMD[k].ic} ${CMD[k].th}</span><span>${T.cmds[k]} ครั้ง${k==='flank'?` · สำเร็จ ${T.ok.flank||0}`:k==='hold'?` · สวนกลับ ${T.ok.holdC||0}`:k==='sig'?` · ได้ผล ${T.ok.sig||0}`:''}</span></div>`).join('')||'<div class="sub">ไม่ได้สั่งคำสั่งเลย</div>';
 const seen=B.f.filter(f=>f.s===1).map(f=>`<div class="kv"><span>${E(nm1(f.p.name))}</span><span>${ARCH[TR(f.p).k]} ✔ ยืนยัน${(S.seen[f.p.name]||{}).ret?' · ถอยเร็ว/ช้ายืนยัน':''}</span></div>`).join('');
 const opts=[['cd','ลดคูลดาวน์คำสั่ง 25%'],['ult','เริ่มรอบหน้าด้วยไม้ตาย +30'],['hp','HP ทีม +8%'],['intel','เปิดข่าวกรองศัตรูเต็ม']].sort(()=>Math.random()-.5).slice(0,3);
 if(!root){root=document.createElement('div');root.id='tbRoot';document.body.appendChild(root)}root.style.display='';fitAll();root.style.zIndex=9100;
 root.innerHTML=`<div class="w"><div class="top"><div><h1>${over?(won?'🏆 ชนะซีรีส์':'💀 แพ้ซีรีส์'):(w?'✅ ชนะปะทะที่ '+S.round:'❌ แพ้ปะทะที่ '+S.round)}</h1><div class="sub">คะแนน ${S.wins[0]} - ${S.wins[1]} · โมเมนตัม ${S.mom>0?'+':''}${S.mom} · ${Math.round(B.time)} วิ</div></div></div>
 <h3>ผู้เล่นเด่น</h3><div class="en"><img src="${E(mvp.p.img)}" alt=""><div><b>${E(nm1(mvp.p.name))}</b><div class="sub">ดาเมจรวม ${Math.round(T.dmg[mvp.p.name]||0)} · ${TR(mvp.p).nm}</div></div></div>
 <h3>คำสั่งที่ใช้</h3>${rows}<h3>ข่าวกรองที่ยืนยัน</h3>${seen}${notes.length&&!over?`<h3>ศัตรูปรับตัว</h3><div class="sub" style="font-size:13px;color:#fbbf24">${notes.join('<br>')}</div>`:''}
 ${over?`<button class="go" data-r="end">กลับเมนู</button>`:`<h3>เลือกการปรับแผนสำหรับปะทะถัดไป</h3><div class="row">${opts.map(o=>`<button class="ap" data-r="${o[0]}"><b>${o[1]}</b></button>`).join('')}</div><div class="sub" style="margin-top:8px">คู่ต่อสู้ชุดเดิม · แผนที่และสถานการณ์เปลี่ยน</div>`}</div>`;
 root.onclick=e=>{const b=e.target.closest('[data-r]');if(!b)return;const r=b.dataset.r;if(r==='end'){close(true);return}if(r==='intel'){S.app='scout';S.intel=S.foe.map(p=>intelFor(p,1))}else S.adj.push(r);S.round++;S.sit=SIT[Math.random()*SIT.length|0];root.onclick=onClick;startFight(false)}}
function close(back){const d=$('#tbDock');d&&d.remove();const f=$('#tbFeed');f&&f.remove();const t=$('#tbToast');t&&t.remove();removeEventListener('keydown',kd);if(root){root.remove();root=null}if(back){try{if(BR)BR.tb=null}catch(e){}/* opened from the Brawl hub: back to its page, not to the main menu */if(window.BHUB&&BHUB.back('tact'))return;try{closeArena()}catch(e){}try{menu('battle')}catch(e){}}}
window.TB={open,close,trait:TR,get S(){return S},cmd,CMD};
})();
