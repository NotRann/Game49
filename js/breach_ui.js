/* REALISM: BREACH — UI (SVG floor plan, orders, dilemma, stair POV, debrief). window.BXU */
(function(){'use strict';
const D=window.BXD,BX=window.BX,$=s=>document.querySelector(s),E=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CELL=44,reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,MC=['#60a5fa','#f87171','#4ade80','#fbbf24'];
let root=null,sty=null,M=null,U=null,tmr=null;
const nm1=n=>(typeof nm1g==='function'?nm1g(n):String(n).split(' ')[0]);
function css(){if(sty)return;sty=document.createElement('style');sty.textContent=`
#bxR{position:fixed;z-index:9000;background:#0a0f16;color:#e8eef5;font:14px/1.4 system-ui,'Noto Sans Thai',sans-serif;overflow:auto;-webkit-overflow-scrolling:touch}
#bxR *{box-sizing:border-box}#bxR .w{max-width:880px;margin:0 auto;padding:12px 12px 80px}#bxR h1{font-size:20px;margin:0;letter-spacing:.05em}#bxR .sub{color:#8fa3b8;font-size:12px}
#bxR .top{display:flex;gap:10px;align-items:center;margin-bottom:10px}#bxR .bk{border:0;background:#1a2431;color:#cfd8e3;border-radius:10px;width:40px;height:40px;font-size:20px;cursor:pointer}
#bxR h3{font-size:12px;letter-spacing:.12em;color:#8fa3b8;margin:14px 0 6px;font-weight:600}
#bxR .md{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}#bxR .mc{border:1px solid #223042;background:#0f1722;border-radius:12px;padding:10px;text-align:left;color:#cfd8e3;font:inherit;cursor:pointer}
#bxR .mc.on{border-color:#f2a93b;background:#1a1409;color:#fff}#bxR .mc b{display:block;font-size:15px}#bxR .mc small{color:#8fa3b8;font-size:11.5px}
#bxR .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}#bxR .pill{border:1px solid #2a3544;background:#101620;color:#cfd8e3;border-radius:99px;padding:8px 14px;font:inherit;font-size:13px;cursor:pointer}#bxR .pill.on{border-color:#f2a93b;background:#241c0e;color:#fff}
#bxR input.q{border:1px solid #2a3544;background:#101620;color:#fff;border-radius:10px;padding:9px 12px;font:inherit;width:130px}
#bxR .go{display:block;width:100%;border:0;border-radius:14px;background:#f2a93b;color:#1a1204;font:inherit;font-weight:700;font-size:16px;padding:14px;margin-top:14px;cursor:pointer}#bxR .go:disabled{opacity:.4}
#bxR .sq{display:grid;grid-template-columns:repeat(auto-fill,minmax(66px,1fr));gap:6px;max-height:240px;overflow:auto}#bxR .t{border:1px solid #1f2a38;background:#101620;border-radius:10px;padding:4px;color:#cfd8e3;font:inherit;font-size:10px;text-align:center;cursor:pointer}
#bxR .t img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px;display:block}#bxR .t.on{border-color:#f2a93b;box-shadow:0 0 0 1px #f2a93b}
#bxR .intel{border-left:3px solid #2a3544;padding:6px 10px;margin:5px 0;background:#0f1722;border-radius:0 8px 8px 0;font-size:13px}#bxR .rel{display:inline-block;font-size:10px;border-radius:5px;padding:0 5px;margin-right:6px;background:#1f2a38}
#bxR .hud{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px}#bxR .tm{font:700 20px ui-monospace,monospace}#bxR .bar{flex:1;min-width:70px;height:8px;border-radius:5px;background:#1a2431;overflow:hidden}#bxR .bar i{display:block;height:100%}
#bxR .map{width:100%;max-height:46vh;background:#0c121a;border-radius:12px;border:1px solid #1a2431;touch-action:manipulation}
#bxR .fl{display:flex;gap:6px;margin:6px 0}#bxR .gp>*{min-width:0}#bxR .gp{display:grid;grid-template-columns:1fr;gap:8px}@media(min-width:760px){#bxR .gp{grid-template-columns:1.25fr 1fr}}
#bxR .mm{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px}#bxR .mb{flex:0 0 auto;min-width:104px;border:1px solid #223042;background:#0f1722;border-radius:10px;padding:5px 7px;color:#cfd8e3;font:inherit;text-align:left;cursor:pointer;font-size:11px}
#bxR .mb.sel{border-color:#f2a93b}#bxR .mb.dn{opacity:.4}#bxR .mb b{font-size:12.5px}#bxR .mb .a{color:#8fa3b8;font-size:10px}
#bxR .ob{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:6px}#bxR .ob button{border:1px solid #2a3544;background:#101620;color:#e8eef5;border-radius:10px;padding:9px 6px;font:inherit;font-size:12.5px;cursor:pointer;min-height:42px}
#bxR .ob button:disabled{opacity:.35}#bxR .bxlg{max-height:130px;overflow:auto;font-size:12px;border-top:1px solid #1a2431;margin-top:6px;padding-top:4px}#bxR .bxlg div{padding:1px 0}#bxR .bxlg .bad{color:#fca5a5}#bxR .bxlg .warn{color:#fcd34d}#bxR .bxlg .good{color:#86efac}
#bxR .at{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;margin-top:4px}#bxR .at span{font-size:8.5px;overflow:hidden;white-space:nowrap;color:#8fa3b8;text-align:center}#bxR .at i{display:block;height:5px;border-radius:3px;background:#1a2431;margin-top:2px;overflow:hidden}#bxR .at i b{display:block;height:100%;background:#60a5fa}
#bxR .dil{position:fixed;inset:0;background:#000b;display:flex;align-items:flex-end;justify-content:center;z-index:2}#bxR .dil>div{background:#101823;border-top:2px solid #f2a93b;border-radius:16px 16px 0 0;padding:14px;width:min(560px,100%);max-height:80%;overflow:auto}
#bxR .dil button{display:block;width:100%;text-align:left;border:1px solid #2a3544;background:#0c121a;color:#fff;border-radius:10px;padding:10px;margin-top:6px;font:inherit;cursor:pointer}#bxR .dil button:disabled{opacity:.4}
#bxPov{position:fixed;inset:0;z-index:9500;background:#05080c;overflow:hidden;perspective:420px;cursor:pointer}#bxPov .st{position:absolute;left:50%;top:62%;width:60%;height:14%;margin-left:-30%;background:linear-gradient(#2a3442,#161d27);border-top:2px solid #4b5b70;transform-origin:50% 100%;opacity:0}
#bxPov .tx{position:absolute;left:0;right:0;bottom:16%;text-align:center;color:#e8eef5;font:600 16px system-ui}#bxPov .rt{position:absolute;left:50%;top:44%;width:34px;height:34px;margin:-17px;border:2px solid #fff8;border-radius:50%}#bxPov .rt:after{content:'';position:absolute;left:50%;top:50%;width:4px;height:4px;margin:-2px;background:#fff;border-radius:50%}
#bxPov .vg{position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 40%,#000 100%)}
@keyframes bxs{0%{transform:translateZ(-300px) translateY(0);opacity:0}25%{opacity:1}100%{transform:translateZ(260px) translateY(var(--dy));opacity:0}}
@media(prefers-reduced-motion:reduce){#bxPov .st{animation:none!important;opacity:.5}}`;document.head.appendChild(sty)}
function fit(){const v=window.visualViewport;if(!root)return;root.style.left=(v?v.offsetLeft:0)+'px';root.style.top=(v?v.offsetTop:0)+'px';root.style.width=(v?v.width:innerWidth)+'px';root.style.height=(v?v.height:innerHeight)+'px'}
addEventListener('resize',fit);const top0=()=>{if(root)root.scrollTop=0};window.visualViewport&&visualViewport.addEventListener('resize',fit);
/* one entry for each operator of the chosen side; the numbers are those of his first field kit, as before */const pool=()=>{const u=new Set();return RGP.filter(p=>!p.pcm&&!p.codeOnly&&p.img&&p.s&&RLMID.fits(p,0)).filter(p=>{const k=RLMID.key(p);return !u.has(k)&&u.add(k)}).sort((a,b)=>RLMID.op(a).no-RLMID.op(b).no)};
/* ---------- setup ---------- */
function open(){css();if(root)root.remove();root=document.createElement('div');root.id='bxR';document.body.appendChild(root);fit();root.onclick=click;
 U={gear:[0,1,2,3].map(()=>({nvg:0,fl:1,lz:1})),mode:'hostage',team:[],seed:(Math.random()*1e6|0)+1,q:'',view:'setup',sel:0,tgt:null,fl:0,speed:1,showObj:0,povN:0};setup()}
function close(){clearInterval(tmr);tmr=null;const p=$('#bxPov');p&&p.remove();if(root){root.remove();root=null}M=null}
function setup(){U.team=U.team.filter(p=>RLMID.fits(p,0));const sh=pool().filter(p=>!U.q||(RLMID.of(p).call+' '+RLMID.of(p).name).toLowerCase().includes(String(U.q).toLowerCase())).slice(0,60),ok=U.team.length===4;
 top0();root.innerHTML=`<div class="w"><div class="top"><button class="bk" data-a="x" aria-label="ปิด">‹</button><div><h1>REALISM: BREACH</h1><div class="sub">เคลียร์อาคารแบบเรียลไทม์หยุดเวลาได้ · วินิจฉัยก่อนใช้กำลัง</div></div></div>
 <h3>ประเภทภารกิจ</h3><div class="md">${Object.entries(D.MODES).map(([k,m])=>`<button class="mc${U.mode===k?' on':''}" data-a="mode" data-v="${k}"><b>${m.ic} ${m.n}</b><small>${m.d}</small></button>`).join('')}</div>
 <h3>SEED (ใช้เล่นซ้ำภารกิจเดิม)</h3><div class="row"><input class="q" value="${U.seed}" data-a="seed" inputmode="numeric"><button class="pill" data-a="rs">🎲 สุ่ม</button></div>
 <h3>ทีม 4 คน (${U.team.length}/4)</h3><div class="row" role="radiogroup" aria-label="ฝ่าย">${RLMID.ORDER.map(k=>`<button class="pill${RLMID.sides()[0]===k?' on':''}" role="radio" aria-checked="${RLMID.sides()[0]===k}" data-a="fac" data-v="${k}" style="display:inline-flex;align-items:center;gap:7px"><img src="${RLMID.mark(k)}" alt="" style="width:22px;height:22px">${RLMID.F[k].n}</button>`).join('')}</div><div class="row"><button class="pill" data-a="auto">🎲 สุ่มครบทีม</button><button class="pill" data-a="clr">ล้าง</button><input class="q" placeholder="ค้นหาชื่อ" value="${E(U.q)}" data-a="q" style="width:150px"></div>
 <div class="row" style="margin:8px 0">${U.team.map((p,i)=>{const a=BX.attrs(p);return`<div class="mb" style="min-width:130px;border-color:${MC[i]}"><b>${E(RLMID.of(p).call)}</b>${atH(a)}</div>`}).join('')}</div>
 <div class="sq">${sh.map(p=>`<button class="t${U.team.includes(p)?' on':''}" data-pk="${RGP.indexOf(p)}"><img loading="lazy" src="${E(RLMID.of(p).img)}" alt="">${E(RLMID.of(p).call)}</button>`).join('')}</div>
 <div class="sub" style="margin-top:6px">ค่า 7 ด้านเป็นความถนัดของทหารแต่ละคนในภารกิจนี้</div>
 <button class="go" data-a="brief" ${ok?'':'disabled'}>${ok?'รับฟังบรีฟ':'เลือกให้ครบ 4 คน'}</button></div>`;
 const q=root.querySelector('input[data-a=seed]');q.onchange=()=>{U.seed=+q.value||1};const s=root.querySelector('input[data-a=q]');s.oninput=()=>{U.q=s.value.trim();setup();const n=root.querySelector('input[data-a=q]');n.focus();n.setSelectionRange(99,99)}}
const atH=a=>`<div class="at">${BX.ATT.map(([k,n])=>`<span>${n}<i><b style="width:${a[k]*20}%"></b></i></span>`).join('')}</div>`;
function brief(){M=BX.mk(U.mode,U.seed,U.team,U.gear);U.view='brief';const m=D.MODES[U.mode];top0();
 root.innerHTML=`<div class="w"><div class="top"><button class="bk" data-a="setup" aria-label="กลับ">‹</button><div><h1>${m.ic} ${m.n}</h1><div class="sub">อาคาร: ${D.TEMPLATES[M.tk].n}${D.TEMPLATES[M.tk].fl?' · '+D.TEMPLATES[M.tk].fl+' ชั้น':''} · SEED ${M.seed} · เวลา ${Math.round(M.lim/60)} นาที</div></div></div>
 <p>${m.d}</p>${window.RLMARC&&RLMOPS.mission('B:'+M.tk)?`<button class="pill" data-a="file" style="text-align:left"><b>แฟ้มภารกิจ</b> <span data-i18n="off">${E(RLMARC.line('B:'+M.tk))}</span></button>`:''}<h3>วัตถุประสงค์</h3>${m.goal.map(g=>`<div class="intel">▪ ${g}</div>`).join('')}
 <h3>ข่าวกรองที่ได้รับ <span style="font-weight:400">· ระดับความเชื่อถือ A สูง · B ปานกลาง · C ต่ำ — ข้อมูลอาจคลาดเคลื่อน</span></h3>${M.intel.map(i=>`<div class="intel"><span class="rel">${i.rel}</span>${E(i.txt)}</div>`).join('')}
 <h3>อุปกรณ์ <span style="font-weight:400">· NVG มีจำกัด 2 ชุด</span></h3><div class="row">${M.mem.map((x,i)=>`<div class="mb" style="min-width:150px;border-color:${MC[i]}"><b>${E(x.name)}</b>${atH(x.att)}<div class="row" style="margin-top:6px;gap:4px">${[['nvg','🌙 NVG'],['fl','🔦 ไฟฉาย'],['lz','🔴 เลเซอร์']].map(([k,l])=>`<button class="pill${U.gear[i][k]?' on':''}" style="padding:5px 8px;font-size:11px" data-a="g" data-v="${i}:${k}">${l}</button>`).join('')}</div></div>`).join('')}</div><div class="sub" style="margin-top:6px">NVG: มองเห็นในห้องมืดแม่นยำ แต่ห้องสว่างแสบตาเล็กน้อย · ไฟฉาย: ลดผลห้องมืดครึ่งหนึ่ง แต่เข้าเงียบยากขึ้น ช่วยให้ประกาศเตือนได้ผลขึ้น · เลเซอร์: ช่วยให้เตือนและควบคุมเป้าหมายได้ผลขึ้น</div>
 <button class="go" data-a="start">เข้าสู่พื้นที่</button></div>`}
/* ---------- play ---------- */
function start(){U.view='play';U.sel=0;U.fl=0;U.tgt=null;U.povN=0;M.paused=true;play();clearInterval(tmr);tmr=setInterval(tick,100)}
function tick(){if(!M||U.view!=='play')return;if(M.stairEv&&M.stairEv.n!==U.povN){U.povN=M.stairEv.n;pov(M.stairEv)}
 if(!M.paused&&!M.dil&&!M.over&&!$('#bxPov')){const n=U.speed*2;for(let i=0;i<n;i++)BX.step(M,.125);}
 if(M.over){clearInterval(tmr);return debrief()}upd()}
function room(id){return M.rooms[id]}
function badges(r){const b=[];if(!r.tk)b.push('UNKNOWN');else{b.push(r.tk>=2?'ENTERED':'INSPECTED');const i=r.ri;if(i){if(i.civ+i.sus>0)b.push('OCCUPIED');if(i.civ>0)b.push('CIVILIAN');if(i.sus>0||i.hos)b.push('SUSPECT');if(i.ev>0||i.dev)b.push('EVIDENCE')}}if(r.sec)b.push('SECURED');if(r._al)b.push('COMPROMISED');return b}
function svg(){const T=M.T,fl=U.fl,rs=M.order.map(i=>M.rooms[i]).filter(r=>(r.fl||0)===fl),sq=M.mem;let h=`<svg class="map" viewBox="-4 -4 ${T.W*CELL+8} ${T.H*CELL+8}" xmlns="http://www.w3.org/2000/svg">`;
 rs.forEach(r=>{const x=r.x*CELL,y=r.y*CELL,w=r.w*CELL,hh=r.h*CELL,tg=U.tgt===r.id,here=sq[U.sel]&&sq[U.sel].at===r.id,bd=badges(r),fill=r.sec?'#12301e':r._al?'#33161a':r.tk===0?'#141b25':r.tk===1?'#1b2a3d':'#1d2c3c';
  h+=`<g data-room="${r.id}" style="cursor:pointer"><rect x="${x+2}" y="${y+2}" width="${w-4}" height="${hh-4}" rx="6" fill="${fill}" stroke="${tg?'#f2a93b':here?'#60a5fa':'#2a3a4e'}" stroke-width="${tg||here?3:1.5}"/>
  <text x="${x+8}" y="${y+16}" fill="#cfd8e3" font-size="11" font-weight="600">${r.tk||r.vis?E(r.nm):'?'}</text>${r.mods.filter(m=>r.tk).map((m,i)=>`<text x="${x+w-18-i*14}" y="${y+16}" font-size="11">${D.MODS[m].ic}</text>`).join('')}
  <text x="${x+8}" y="${y+hh-8}" fill="${r.tk?'#8fa3b8':'#4b5b70'}" font-size="8.5">${bd.slice(0,3).join(' · ')}</text>`;
  if(r.ri&&r.tk){h+=`<text x="${x+8}" y="${y+32}" font-size="10" fill="#fbbf24">${r.ri.civ?'🧍'+r.ri.civ+' ':''}${r.ri.sus?'🕴'+r.ri.sus+' ':''}${r.ri.hos?'⛓ ':''}${r.ri.ev?'🗂'+r.ri.ev+' ':''}${r.ri.dev?'💣':''}</text>`}
  if(r.t==='stairs')h+=`<text x="${x+w/2-8}" y="${y+hh/2+6}" font-size="16">🪜</text>`;
  h+='</g>'});
 M.doors.forEach(d=>{const a=M.rooms[d.a],b=M.rooms[d.b];if(d.stair)return;if((a.fl||0)!==fl)return;let cx,cy,ox=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),oy=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);if(ox===0){cx=(a.x<b.x?b.x:a.x)*CELL;cy=(Math.max(a.y,b.y)+oy/2)*CELL}else{cy=(a.y<b.y?b.y:a.y)*CELL;cx=(Math.max(a.x,b.x)+ox/2)*CELL}
  const col={open:'#4ade80',closed:'#cbd5e1',locked:'#f59e0b',blocked:'#ef4444'}[d.s],vis=a.tk||b.tk||a.vis||b.vis;h+=`<rect x="${cx-5}" y="${cy-5}" width="10" height="10" rx="2" fill="${vis?col:'#2a3a4e'}" stroke="#0a0f16" stroke-width="1.5"/>`});
 sq.forEach((m,i)=>{if(m.out)return;const r=M.rooms[m.at];if((r.fl||0)!==fl)return;const k=sq.slice(0,i).filter(o=>!o.out&&o.at===m.at).length;h+=`<g data-m="${i}" style="cursor:pointer"><circle cx="${r.x*CELL+18+k*20}" cy="${(r.y+r.h)*CELL-30}" r="9" fill="${MC[i]}" stroke="${U.sel===i?'#fff':'#0a0f16'}" stroke-width="2" opacity="${m.down?.4:1}"/><text x="${r.x*CELL+18+k*20}" y="${(r.y+r.h)*CELL-26}" fill="#0a0f16" font-size="10" font-weight="700" text-anchor="middle">${i+1}</text></g>`});
 return h+'</svg>'}
function play(){const T=M.T,nf=T.fl||1;top0();
 root.innerHTML=`<div class="w"><div class="top"><button class="bk" data-a="x" aria-label="ออก">‹</button><div style="flex:1"><div class="hud"><span class="tm" id="bxT"></span><span class="sub">ตึงเครียด</span><div class="bar"><i id="bxTn" style="background:#ef4444"></i></div><span class="sub">แจ้งเตือน</span><div class="bar"><i id="bxAl" style="background:#f59e0b"></i></div></div></div></div>
 <div class="row" style="margin-bottom:6px"><button class="pill" data-a="pp" id="bxPP"></button>${[1,2,4].map(s=>`<button class="pill${U.speed===s?' on':''}" data-a="sp" data-v="${s}">×${s}</button>`).join('')}<button class="pill" data-a="obj">🎯 วัตถุประสงค์</button><span class="sub" style="margin-left:auto">${D.TEMPLATES[M.tk].n}</span></div>
 <div id="bxOb"></div><div class="gp"><div>${nf>1?`<div class="fl" id="bxFl">${Array.from({length:nf},(_,i)=>`<button class="pill${U.fl===i?' on':''}" data-a="fl" data-v="${i}">ชั้น ${i+1}</button>`).join('')}</div>`:''}<div id="bxMap">${svg()}</div></div><div><div class="mm" id="bxMem"></div><div id="bxPanel"></div><div class="bxlg" id="bxLg"></div></div></div><div id="bxDil"></div></div>`;upd(1)}
let lastSig='';
function upd(force){if(!root||U.view!=='play')return;const T=M.lim-M.t;$('#bxT').textContent=(M.dev&&!M.dev.done?'💣 ':'')+(()=>{const s=Math.max(0,M.dev&&!M.dev.done?M.dev.t:T);return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')})();
 $('#bxTn').style.width=M.tension+'%';$('#bxAl').style.width=Math.min(100,M.alert*5)+'%';const pp=$('#bxPP');pp.textContent=M.paused?'▶ เริ่ม/เล่นต่อ':'⏸ หยุด';pp.classList.toggle('on',!M.paused);
 const sig=JSON.stringify([M.mem.map(m=>[m.at,m.act&&m.act.type,m.hp|0,m.stress|0,m.down,m.out]),M.order.map(i=>[M.rooms[i].tk,M.rooms[i].sec,M.rooms[i].vis,M.rooms[i].ri&&M.rooms[i].ri.civ]),U.sel,U.tgt,U.fl,M.log.length,!!M.dil,M.npc.map(n=>n.mood+n.st+n.room),M.ev.map(e=>e.got)]);
 if(force||sig!==lastSig){lastSig=sig;const ft=$('#bxFl');if(ft)ft.querySelectorAll('[data-a=fl]').forEach(b=>b.classList.toggle('on',+b.dataset.v===U.fl));$('#bxMap').innerHTML=svg();
  $('#bxMem').innerHTML=M.mem.map((m,i)=>`<button class="mb${U.sel===i?' sel':''}${m.down?' dn':''}" data-m="${i}" style="border-left:3px solid ${MC[i]}"><b>${i+1}. ${E(m.name)}</b> ${m.gear.nvg?'🌙':''}${m.gear.fl?'🔦':''}${m.gear.lz?'🔴':''}<div class="a">${m.out?'ออกแล้ว':m.down?'บาดเจ็บ':m.act?label(m.act):'ว่าง'} · HP ${m.hp|0}</div><div class="bar" style="height:4px"><i style="width:${m.stress}%;background:#f59e0b"></i></div></button>`).join('');
  $('#bxPanel').innerHTML=panel();$('#bxLg').innerHTML=M.log.slice(0,14).map(l=>`<div class="${l.k}">${Math.floor(l.t/60)}:${String(Math.floor(l.t%60)).padStart(2,'0')} ${l.txt}</div>`).join('');
  $('#bxOb').innerHTML=U.showObj?`<div class="ob" style="margin-bottom:8px">${BX.objs(M).map(o=>`<div class="intel" style="border-color:${o.f?'#ef4444':o.d?'#22c55e':'#2a3544'}">${o.d?'✔':o.f?'✖':'▫'} ${o.t}</div>`).join('')}</div>`:'';
  dilUi()}}
const label=a=>({move:'เคลื่อนที่',inspect:'ตรวจประตู',enter:'เข้าห้อง',hold:'ประจำจุด',secure:'ยืนยันปลอดภัย',rescue:'ช่วยเหลือ',restrain:'ควบคุมตัว',collect:'เก็บหลักฐาน',defuse:'ปลดชนวน',report:'รายงาน',extract:'ออก'})[a.type]||a.type;
function panel(){const m=M.mem[U.sel];if(!m||m.out)return'<div class="sub">เลือกสมาชิก</div>';const here=M.npc.filter(n=>n.room===m.at&&n.st==='in'),r=M.rooms[m.at],t=U.tgt,btn=(l,type,arg,key)=>{const c=BX.can(M,m,type,arg);return`<button data-o="${type}" data-arg='${JSON.stringify(arg===undefined?null:arg)}' ${c.ok?'':'disabled title="'+E(c.r)+'"'}>${l}${c.ok?'':`<br><small style="color:#8fa3b8">${E(c.r)}</small>`}</button>`};
 let h=`<h3>${E(m.name)} @ ${E(r.nm)}${r.mods.map(x=>' '+D.MODS[x].ic).join('')}</h3>${atH(m.att)}<div class="ob" style="margin-top:8px">`;
 if(t&&t!==m.at){const R=M.rooms[t];h+=`<div class="sub" style="grid-column:1/-1">เป้าหมาย: ${E(R.nm)} · ประตู ${(M.dm[t<m.at?t+'|'+m.at:m.at+'|'+t]||{}).s||'—'}</div>`+btn('👂 ตรวจ (INSPECT)','inspect',t)+btn('🚪 เข้าเงียบ','enter',{to:t,method:'quiet'})+btn('⚡ เข้าเร็ว (เสียงดัง)','enter',{to:t,method:'fast'})+btn('➡ ย้ายไป','move',t)}
 else{h+=btn('⏺ ประจำจุด (HOLD)','hold',null)+btn('✔ SECURE','secure')+btn('📻 REPORT','report')+btn('🚪 EXTRACT','extract')+btn('✖ ยกเลิก','cancel')}
 here.forEach(n=>{const pl=n.pl==='hos'?'ตัวประกัน':n.pl==='civ'?'พลเรือน':'ผู้ต้องสงสัย',un=n.verified?'':'?';h+=`<div class="intel" style="grid-column:1/-1">${n.k==='sus'?'🕴':'🧍'} ${E(n.nm)} · ${pl}${un} · ${{hide:'ซ่อน',panic:'ตื่นตระหนก',cooperate:'ร่วมมือ',surrender:'ยอมแพ้',refuse:'ไม่ยอมทำตาม',flee:'จะหนี',restrained:'ควบคุมแล้ว',aim:'เล็งอาวุธ',surprised:'ตั้งตัวไม่ทัน',scared:'หวาดกลัว',help:'ต้องการความช่วยเหลือ',guard:'เฝ้า',down:'ล้ม',escorted:'ถูกพาออก'}[n.mood]||n.mood}${n.armed?' · 🔫':''}${n.k==='sus'&&M.mode==='arrest'?' · '+E(n.look):''}</div>`+
  (n.k==='sus'?btn('🔗 RESTRAIN '+E(n.nm),'restrain',n.id):btn('🫂 RESCUE '+E(n.nm),'rescue',n.id))});
 M.ev.filter(e=>e.room===m.at&&!e.got&&!e.gone).forEach(e=>{h+=btn('🗂 เก็บ '+E(e.nm),'collect',e.id)});if(M.dev&&M.dev.room===m.at&&!M.dev.done)h+=btn('💣 DEFUSE','defuse');
 return h+'</div><div class="sub" style="margin-top:6px">แตะห้องบนแผนที่เพื่อเลือกเป้าหมาย · ค่าตัวเลขเป็นการประมาณ</div>'}
function dilUi(){const d=$('#bxDil');if(!d)return;if(!M.dil){d.innerHTML='';return}const m=M.mem[M.dil.mi],n=M.npc[M.dil.npc],pl=n.pl==='civ'?'พลเรือน':'ผู้ต้องสงสัย';
 d.innerHTML=`<div class="dil"><div><h3 style="margin-top:0">${E(m.name)} เผชิญหน้า ${E(n.nm)}</h3><div class="sub">เห็นเป็น: ${pl}${n.verified?' (ยืนยันแล้ว)':' (ยังไม่ยืนยัน)'} · ${n.armed?'ถืออาวุธ':'ไม่เห็นอาวุธ'}${n.aim?' · เล็งอยู่':''} · ท่าที: ${{refuse:'ไม่ยอมทำตาม',aim:'เล็งอาวุธ',panic:'ตื่นตระหนก',hide:'ซ่อน',surprised:'ตั้งตัวไม่ทัน'}[n.mood]||n.mood}</div>
 ${BX.dilOpts(M).map(o=>`<button data-d="${o.L}" ${o.ok?'':'disabled'}>${o.t}${o.p!=null?` <span class="sub">· โอกาส ~${Math.round(o.p*100)}%</span>`:''}${o.ok?'':`<br><small class="sub">${E(o.r||'')}</small>`}</button>`).join('')}<div class="sub" style="margin-top:8px">การใช้กำลังเกินเหตุกระทบเกรดอย่างหนัก</div></div></div>`}
/* ---------- stair POV (auto, skippable, stylised CSS) ---------- */
function pov(ev){if(reduced()&&0)return;M.paused=true;const el=document.createElement('div');el.id='bxPov';const m=M.mem[ev.mi];
 let st='';for(let i=0;i<9;i++)st+=`<div class="st" style="--dy:${ev.up?-70:70}px;animation:bxs 1.5s ${(i*.11).toFixed(2)}s ease-in both;transform:translateY(${ev.up?-i*8:i*8}px)"></div>`;
 el.innerHTML=st+`<div class="vg"></div><div class="rt"></div><div class="tx">${ev.up?'⬆ ขึ้นบันได':'⬇ ลงบันได'} · ชั้น ${ev.to+1}<br><small style="color:#8fa3b8;font-weight:400">${E(m.name)} · แตะเพื่อข้าม</small></div>`;
 const done=()=>{clearTimeout(el._t);el.remove();M.paused=U._wasPaused;U.povUntil=0;if(!M.paused)upd(1)};U._wasPaused=false;el.onclick=done;el._t=setTimeout(done,reduced()?500:1600);document.body.appendChild(el);const sm=M.mem[ev.mi];U.fl=M.rooms[sm.at].fl||0;U.sel=ev.mi;upd(1)}
/* ---------- debrief ---------- */
function debrief(){U.view='debrief';top0();const g=BX.grade(M),m=D.MODES[M.mode],S=M.st,why={civ:'พลเรือนได้รับอันตราย',force:'ใช้กำลังเกินเหตุ',dev:'ฝ่าฝืนแผน'},res={detonate:'วัตถุระเบิดทำงาน',time:'หมดเวลา',out:'ภารกิจสิ้นสุด'}[M.over.r];
 root.innerHTML=`<div class="w"><div class="top"><div><h1>DEBRIEF · ${m.n}</h1><div class="sub">${res} · ${Math.floor(M.t/60)}:${String(Math.floor(M.t%60)).padStart(2,'0')} · SEED ${M.seed}</div></div></div>
 <div style="font:800 72px/1 system-ui;color:${{S:'#fbbf24',A:'#4ade80',B:'#60a5fa',C:'#fb923c',F:'#ef4444'}[g.g]}">${g.g} <span style="font-size:20px;color:#8fa3b8">${g.sc}/100</span></div>
 ${g.caps.map(c=>`<div class="intel" style="border-color:#ef4444">⚠ ${c}</div>`).join('')}<h3>วัตถุประสงค์</h3>${g.o.map(o=>`<div class="intel" style="border-color:${o.f?'#ef4444':o.d?'#22c55e':'#2a3544'}">${o.d?'✔':o.f?'✖':'▫'} ${o.t}</div>`).join('')}
 <h3>สถิติการตัดสินใจ</h3><div class="intel">ระบุตัวผิดพลาด ${S.mis} · ใช้กำลังเกินเหตุ ${S.excess} · เข้าเสียงดัง ${S.fast} · รายงานไม่ครบ ${S.lowq} · ฝ่าฝืนแผน ${S.dev} · ควบคุมไม่สำเร็จ ${S.fails} · สภาพทีม ${g.hp}%</div>
 <h3>ลำดับเหตุการณ์สำคัญ</h3><div class="bxlg" style="max-height:220px">${M.log.slice().reverse().filter(l=>l.k!=='info'||/📻|เริ่ม/.test(l.txt)).map(l=>`<div class="${l.k}">${Math.floor(l.t/60)}:${String(Math.floor(l.t%60)).padStart(2,'0')} ${l.txt}</div>`).join('')}</div>
 <div class="row" style="margin-top:12px"><button class="pill" data-a="again">🔁 เล่นซ้ำ SEED เดิม</button><button class="pill" data-a="new">🎲 ภารกิจใหม่</button><button class="pill" data-a="x">ออก</button></div></div>`}
/* ---------- clicks ---------- */
function click(e){const t=e.target;let b;
 if((b=t.closest('[data-d]'))){const v=b.dataset.d;BX.dilChoose(M,v==='verify'?'verify':+v);if(!M.dil)M.paused=false;return upd(1)}
 if((b=t.closest('[data-o]'))){const arg=JSON.parse(b.dataset.arg);const r=BX.order(M,U.sel,b.dataset.o,arg);if(r.ok){U.tgt=null;if(M.paused&&U.autoRun)M.paused=false}upd(1);return}
 if((b=t.closest('[data-room]'))){U.tgt=b.dataset.room;const m=M.mem[U.sel];if(m&&U.tgt===m.at)U.tgt=null;return upd(1)}
 if((b=t.closest('[data-m]'))){U.sel=+b.dataset.m;U.tgt=null;const m=M.mem[U.sel];if(m)U.fl=M.rooms[m.at].fl||0;return upd(1)}
 if((b=t.closest('[data-pk]'))){const p=RGP[+b.dataset.pk],i=U.team.indexOf(p);if(i>=0)U.team.splice(i,1);else if(U.team.length<4)U.team.push(p);return setup()}
 if(!(b=t.closest('[data-a]')))return;const a=b.dataset.a,v=b.dataset.v;
 if(a==='fac'){RLMID.setSide(0,v);return setup()}
 if(a==='file')return void(window.RLMARC&&RLMARC.open({key:'B:'+M.tk}));
 if(a==='x')return close();if(a==='mode'){U.mode=v;return setup()}if(a==='rs'){U.seed=(Math.random()*1e6|0)+1;return setup()}
 if(a==='auto'){const P=pool().filter(p=>!U.team.includes(p));while(U.team.length<4)U.team.push(P.splice(Math.random()*P.length|0,1)[0]);return setup()}if(a==='clr'){U.team=[];return setup()}
 if(a==='g'){const[i,k]=v.split(':');if(k==='nvg'&&!U.gear[i].nvg&&U.gear.filter(g=>g.nvg).length>=2){return}U.gear[+i][k]=U.gear[+i][k]?0:1;M.mem[+i].gear=Object.assign({},U.gear[+i]);return brief()}if(a==='brief')return brief();if(a==='setup')return setup();if(a==='start')return start();
 if(a==='pp'){M.paused=!M.paused;return upd(1)}if(a==='sp'){U.speed=+v;return play()}if(a==='obj'){U.showObj=!U.showObj;return upd(1)}if(a==='fl'){U.fl=+v;return upd(1)}
 if(a==='again'){M=BX.mk(U.mode,U.seed,U.team,U.gear);return start()}if(a==='new'){U.seed=(Math.random()*1e6|0)+1;M=BX.mk(U.mode,U.seed,U.team,U.gear);return brief()}}
window.BXU={open,close,get M(){return M},get U(){return U}};
})();
