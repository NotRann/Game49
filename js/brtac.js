/* brtac.js — Brawl HUD refresh + tactical layer (loaded after js/core.js, wraps core functions; no edits to core.js)
   · fixes the portrait overflow (header wider than the phone → iOS widens the page and shifts everything)
   · dock under the arena: ⌖ focus-fire · 📍 rally · ⏸ · ⏩ · ⋯ (sound / rematch / quit)
   · danger rings: incoming bombs, kamikaze fuse, enemy mines · focus reticle · rally ping
   · tap a fighter card: highlight on the field; tap an enemy card: focus-fire
   Tactics only apply in custom (friendly) matches — not tournament / rush / daily / online / replays, so results stay fair. */
(function(){
if(typeof brFight!=='function'||typeof brFoe!=='function')return;
const CD={focus:10,rally:8},DUR={focus:8,rally:4};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- css ---------- */
const st=document.createElement('style');st.id='brtacCss';st.textContent=`
.ar-top{gap:6px!important;padding:8px 10px!important;min-width:0}
.ar-top>*{min-width:0}.ar-top button{flex:none}
.ar-top b{flex:1 1 auto!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:15px!important}
#arRound,.ar-top span{flex:0 1 auto;min-width:0!important;max-width:30vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px!important}
.ar-x{padding:5px 10px!important}
#arena{max-width:100vw;overflow-x:hidden}
html:has(#arena:not([hidden])),body:has(#arena:not([hidden])){overflow:hidden!important;max-width:100vw}
.ar-body .ar-wrap.br{gap:6px;width:100%}
.br-title{margin:2px 0!important;font-size:15px!important;text-align:center}
.bh-row.team{margin:2px 0 4px!important;gap:4px!important}
.bh-row.team .bh{padding:3px 5px!important;gap:5px;position:relative;transition:box-shadow .2s,opacity .2s}
.bh-row.team .bh img{width:30px!important;height:30px!important}
.bh-row.team .xb-hl{height:16px!important;margin:0 10px 1px!important}.bh-row.team .xb-hl .ln{top:7px!important}.bh-row.team .xb-hl .xb-pi{width:16px;height:16px}.bh.wait+.xb-hl,.bh.dead+.xb-hl{display:none}
.bh.foc{box-shadow:0 0 0 2px #ef4444,0 0 14px rgba(239,68,68,.55)}
.bh.hl{box-shadow:0 0 0 2px #fff}
.bh.s1.tapok{cursor:crosshair}
.br-stage{max-width:100%}
#brC{touch-action:manipulation;max-width:100%;border-radius:10px}
.br-stage.armed #brC{box-shadow:0 0 0 2px #fde047,0 0 18px rgba(253,224,71,.45)}
.br-hint{position:absolute;left:50%;top:8px;transform:translateX(-50%);padding:4px 12px;border-radius:999px;background:rgba(0,0,0,.72);color:#fde68a;font-size:12px;pointer-events:none;z-index:3;white-space:nowrap}
.br-bar{position:relative;width:100%;display:grid!important;grid-template-columns:auto 1fr 1fr 1fr 1fr auto;gap:6px!important;margin-top:4px!important;padding:6px;background:rgba(14,10,18,.92);border:1px solid rgba(255,255,255,.1);border-radius:16px;align-items:stretch}
.br-bar.plain{grid-template-columns:auto 1fr 1fr auto}
.br-bar #brClk{margin:0!important;align-self:center;font-size:12px!important;padding:0 4px;white-space:nowrap}
.br-bar>button{min-height:46px;border-radius:12px!important;font-size:15px!important;padding:6px 8px!important;position:relative;overflow:hidden}
.br-bar .tb{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;line-height:1.1;background:#2a2230;border:1px solid rgba(255,255,255,.14);color:#f3eef0;font:inherit}
.br-bar .tb b{font-size:17px}.br-bar .tb small{font-size:10.5px;opacity:.85}
.br-bar .tb::before{content:"";position:absolute;left:0;bottom:0;height:var(--p,0%);width:100%;background:rgba(253,224,71,.16);pointer-events:none;transition:height .2s}
.br-bar .tb.cd{opacity:.55}.br-bar .tb.on{background:#5b4a12;border-color:#fde047;color:#fde68a}
.br-bar .tb:disabled{opacity:.4}
.br-more{position:absolute;right:6px;bottom:calc(100% + 6px);display:none;gap:6px;padding:6px;background:rgba(14,10,18,.97);border:1px solid rgba(255,255,255,.16);border-radius:14px;z-index:6}
.br-more.open{display:flex}.br-more button{min-width:46px;min-height:46px}
.br .br-stat{display:grid!important;grid-template-columns:1fr 1fr;gap:6px!important;margin-top:2px!important;font-family:inherit!important;font-size:12px!important}
.br .br-stat .bst{padding:5px 7px!important;border-radius:10px;min-width:0}
.bst-n{font-weight:700;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bst-c{display:flex;flex-wrap:wrap;gap:3px;margin-top:3px}
.bst-c i{font-style:normal;font-size:11px;padding:1px 6px;border-radius:999px;background:rgba(255,255,255,.1);white-space:nowrap}
.bst-c i.ok{background:rgba(34,197,94,.22);color:#bbf7d0}.bst-c i.hp{background:rgba(239,68,68,.2);color:#fecaca}.bst-c i.st{background:rgba(251,191,36,.2);color:#fde68a;max-width:100%;overflow:hidden;text-overflow:ellipsis}
.br-feed{max-height:4.9em;overflow:hidden;margin-top:2px!important;min-height:0!important;font-size:11.5px!important;line-height:1.5!important}
@media (orientation:landscape) and (max-height:480px){.br-title{display:none}.ar-top{padding:4px 8px!important}.br-bar>button{min-height:38px}.br-feed{display:none}.br .br-stat .bst{padding:3px 6px!important}}
`;document.head.appendChild(st);

/* ---------- core wraps ---------- */
const _foe=window.brFoe;
window.brFoe=function(f){const B=typeof BR!=='undefined'?BR:null;if(B&&B.tacOn&&B.focus){const F=B.focus[f.s];if(F&&B.time<F.until){const o=F.o;if(o&&o.hp>0&&!o.bench&&!o.off&&o.s!==f.s)return o}}return _foe(f)};

const _step=window.brStep;
window.brStep=function(dt){const B=BR;
 if(B&&B.tacOn&&!B.over&&B.rally){for(const s in B.rally){const R=B.rally[s];R.t-=dt;if(R.t<=0){delete B.rally[s];continue}
   for(const f of B.f){if(String(f.s)!==s||f.hp<=0||f.bench||f.off||(f.st&&(f.st.frz||f.st.conf)))continue;const d=Math.hypot(R.x-f.x,R.y-f.y);if(d>34){const a=Math.atan2(R.y-f.y,R.x-f.x);f.vx+=Math.cos(a)*dt*6;f.vy+=Math.sin(a)*dt*6}}}}
 return _step(dt)};

const _draw=window.brDraw;
window.brDraw=function(){_draw.apply(this,arguments);const B=BR;if(!B||B.cam&&!B.arView||!B.cv||!B.cx||B.over&&B.over.t>1.5)return;try{tacDraw(B)}catch(e){}};

function ring(x,X,Y,r,col,w,dash){x.beginPath();x.arc(X,Y,r,0,6.2832);x.strokeStyle=col;x.lineWidth=w;x.setLineDash(dash||[]);x.stroke();x.setLineDash([])}
function tacDraw(B){const x=B.cx,c=B.cv,S=c.width/BR_W,t=B.time;x.save();x.setTransform(S,0,0,S,0,0);
 /* incoming bombs: landing zone + fill grows until impact */
 for(const l of B.lobs||[]){const a=Math.max(0,Math.min(1,1-l.t/(l._t0||(l._t0=Math.max(l.t,.3)))));
  x.fillStyle=`rgba(239,68,68,${.08+.12*a})`;x.beginPath();x.arc(l.x,l.y,l.r,0,6.2832);x.fill();ring(x,l.x,l.y,l.r,'rgba(248,113,113,.9)',2,[6,5]);
  x.fillStyle='rgba(248,113,113,.35)';x.beginPath();x.arc(l.x,l.y,l.r*a,0,6.2832);x.fill()}
 /* kamikaze fuse */
 for(const bm of B.bombs||[]){const f=bm.o;if(!f||f.hp<=0)continue;const p=Math.max(0,Math.min(1,bm.t/(bm._t0||(bm._t0=Math.max(bm.t,.3)))));
  ring(x,f.x,f.y,bm.r,'rgba(251,191,36,.35)',1.5,[4,4]);x.beginPath();x.arc(f.x,f.y,bm.r,-1.5708,-1.5708+6.2832*p);x.strokeStyle='rgba(251,191,36,.95)';x.lineWidth=3.5;x.stroke();
  x.font='bold 12px sans-serif';x.textAlign='center';x.fillStyle='#fde68a';x.fillText(Math.max(0,bm.t).toFixed(1),f.x,f.y-f.r-8)}
 /* enemy mines */
 for(const m of B.mines||[]){if(m.o&&m.o.s===0)continue;const arm=m.arm>0;ring(x,m.x,m.y,22+(arm?0:2*Math.sin(t*8)),arm?'rgba(148,163,184,.6)':'rgba(251,146,60,.9)',2,[3,3])}
 /* focus reticle */
 if(B.focus&&B.focus[0]&&t<B.focus[0].until){const F=B.focus[0],o=F.o;if(o.hp>0&&!o.bench){const R=o.r+12+2*Math.sin(t*6),a=t*2;x.save();x.translate(o.x,o.y);x.rotate(a);ring(x,0,0,R,'rgba(239,68,68,.95)',2.5,[8,6]);x.restore();
  x.strokeStyle='rgba(239,68,68,.95)';x.lineWidth=2;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){x.beginPath();x.moveTo(o.x+dx*(R+3),o.y+dy*(R+3));x.lineTo(o.x+dx*(R+10),o.y+dy*(R+10));x.stroke()}}}
 /* rally ping */
 if(B.rally&&B.rally[0]){const R=B.rally[0],k=(t*1.6)%1;ring(x,R.x,R.y,10+40*k,`rgba(253,224,71,${.9*(1-k)})`,3);ring(x,R.x,R.y,12,'rgba(253,224,71,.95)',2);x.font='18px sans-serif';x.textAlign='center';x.fillText('📍',R.x,R.y-14)}
 /* highlight from card tap */
 if(B.hl&&t<B.hl.until&&B.hl.o.hp>0){const o=B.hl.o;ring(x,o.x,o.y,o.r+9,'rgba(255,255,255,.95)',2.5)}
 /* armed hint border text */
 if(B.tacMode){x.font='bold 13px sans-serif';x.textAlign='center';x.lineWidth=3;x.strokeStyle='rgba(0,0,0,.8)';const tx=B.tacMode==='focus'?'⌖ แตะศัตรูที่จะให้ทีมรุม':'📍 แตะจุดที่จะให้ทีมรวมตัว';x.strokeText(tx,BR_W/2,18);x.fillStyle='#fde68a';x.fillText(tx,BR_W/2,18)}
 x.restore()}

/* ---------- status chips (replaces the long text panel) ---------- */
const _statUpd=window.brStatUpd;
window.brStatUpd=function(){const B=BR;if(!B||B.surv||!B.f){return _statUpd&&_statUpd()}
 const el=document.getElementById('brStat');if(!el)return;
 const side=s0=>{const T=B.f.filter(f=>f.s===s0);return T.find(f=>f.hp>0&&!f.bench&&!f.off)||T.find(f=>f.hp>0&&!f.bench)||T.find(f=>f.hp>0)||T[T.length-1]};
 const nm=f=>{try{return nm1(f.p.name)}catch(e){return f.p.name}};
 const col=f=>{if(!f)return '';const t=x=>Math.max(0,x).toFixed(1)+'s',ab=f.abT>0?t(f.abT):'พร้อม',ul=Math.floor(f.ult>0?f.ult:0);let s='';try{s=brStateTxt(f)}catch(e){}
  return `<div class="bst s${f.s}"><div class="bst-n">${f.s?'🔴':'🟡'} ${esc(nm(f))}</div><div class="bst-c"><i class="hp">❤️ ${Math.max(0,Math.ceil(f.hp))}<small>/${f.mx}</small></i>${f.sh>=1?`<i>🛡️ ${Math.round(f.sh)}</i>`:''}<i class="${f.abT>0?'':'ok'}">✨ ${f.k&&f.k.ab?f.k.ab.ic:''} ${ab}</i><i>⚡ ${ul}%</i>${s?`<i class="st">${esc(s)}</i>`:''}</div></div>`};
 const h=col(side(0))+col(side(1));if(el.__h!==h){el.__h=h;el.innerHTML=h}
 updDock(B)};

/* ---------- dock ---------- */
function updDock(B){if(!B.tacOn)return;const bar=document.querySelector('.br-bar');if(!bar)return;
 for(const k of ['focus','rally']){const b=bar.querySelector(`[data-t="${k}"]`);if(!b)continue;const rem=Math.max(0,(B.tacCd[k]||0)-B.time),p=rem>0?Math.round(rem/CD[k]*100):0;b.style.setProperty('--p',p+'%');b.classList.toggle('cd',rem>0);b.classList.toggle('on',B.tacMode===k);b.disabled=!!B.over;const sm=b.querySelector('small');if(sm)sm.textContent=rem>0?Math.ceil(rem)+'s':(k==='focus'?'โฟกัส':'รวมพล')}
 const stg=document.querySelector('.br-stage');if(stg)stg.classList.toggle('armed',!!B.tacMode);
 document.querySelectorAll('#brHud .bh').forEach(e=>{const f=B.f[+e.dataset.k];if(!f)return;e.classList.toggle('foc',!!(B.focus&&B.focus[0]&&B.focus[0].o===f&&B.time<B.focus[0].until&&f.hp>0));e.classList.toggle('hl',!!(B.hl&&B.hl.o===f&&B.time<B.hl.until))});
 let hint=document.querySelector('.br-hint');if(B.tacMode&&!hint&&stg){hint=document.createElement('div');hint.className='br-hint';hint.textContent=B.tacMode==='focus'?'แตะศัตรูบนสนาม':'แตะจุดบนสนาม';stg.appendChild(hint)}else if(!B.tacMode&&hint)hint.remove()}

function setMode(B,k){if(B.over)return;if(B.tacMode===k){B.tacMode=null;return updDock(B)}if((B.tacCd[k]||0)>B.time){try{brPop(BR_W/2,40,'ยังชาร์จอยู่','#e5e7eb',14)}catch(e){}return}B.tacMode=k;updDock(B)}
function doFocus(B,o){B.focus=B.focus||{};B.focus[0]={o,until:B.time+DUR.focus};B.tacCd.focus=B.time+CD.focus*(B.f.some(y=>y.s===0&&y.hp>0&&y.pkQs)?.7:1);B.tacMode=null;try{brBan(`⌖ โฟกัส ${nm1(o.p.name)}`,'#fca5a5');brPop(o.x,o.y-o.r-26,'⌖ โฟกัส!','#fca5a5',16)}catch(e){}updDock(B)}
function doRally(B,x,y){B.rally=B.rally||{};B.rally[0]={x,y,t:DUR.rally};B.tacCd.rally=B.time+CD.rally;B.tacMode=null;try{brBan('📍 รวมพล','#fde68a')}catch(e){}updDock(B)}

/* ---------- wrap brFight: build dock, canvas fit, taps ---------- */
const _fight=window.brFight;
window.brFight=function(){const r=_fight.apply(this,arguments);try{setup()}catch(e){console.warn('brtac',e)}return r};

function fit(B){if(B&&B.tb2)return;const body=document.getElementById('arBody'),wrap=body&&body.querySelector('.ar-wrap.br'),cv=B&&B.cv,stage=cv&&cv.parentElement;if(!wrap||!cv||!stage)return;
 /* the match log takes what is left after the arena, in whole lines, and never pushes the arena smaller */
 const feed=wrap.querySelector('.br-feed'),wide=innerWidth>=900&&innerHeight>480,rv=wide||innerHeight<700?0:44;if(feed)feed.style.maxHeight='0px';
 const used=wrap.scrollHeight-stage.offsetHeight+rv,avail=body.clientHeight-used-14,W=Math.round(Math.max(220,Math.min(body.clientWidth-24,wide?760:620,Math.max(220,avail)))),dpr=window.devicePixelRatio||1;
 if(feed){const lh=parseFloat(getComputedStyle(feed).lineHeight)||18,room=wide?W:body.clientHeight-(used-rv)-W-16;feed.style.maxHeight=Math.max(rv?2:0,Math.min(wide?14:9,Math.floor(room/lh)))*lh+'px'}
 if(Math.abs(cv.clientWidth-W)>2){cv.style.width=W+'px';cv.style.height=W+'px';cv.width=Math.round(W*dpr);cv.height=Math.round(W*dpr)}}

function setup(){const B=BR;if(!B||!B.cv||B.__tac)return;B.__tac=1;
 const bar=document.querySelector('.br-bar'),body=document.getElementById('arBody');if(!bar)return;
 const tac=!!(B.custom&&!B.net&&!B.replay&&!B.sim&&!B.surv&&!B.tour&&!B.rush&&!B.opt.daily);B.tacOn=tac;B.tacCd={focus:0,rally:0};
 /* move sound / rematch / quit under ⋯ */
 const more=document.createElement('div');more.className='br-more';
 ['snd','re','quit'].forEach(k=>{const b=bar.querySelector(`[data-b="${k}"]`);if(b)more.appendChild(b)});
 const mb=document.createElement('button');mb.textContent='⋯';mb.setAttribute('aria-label','เมนูเพิ่มเติม');mb.onclick=e=>{e.stopPropagation();more.classList.toggle('open')};
 bar.appendChild(more);
 if(tac){const mk=(k,ic)=>{const b=document.createElement('button');b.className='tb';b.dataset.t=k;b.innerHTML=`<b>${ic}</b><small>${k==='focus'?'โฟกัส':'รวมพล'}</small>`;b.onclick=e=>{e.stopPropagation();setMode(B,k)};return b};
  const sp=bar.querySelector('[data-b="spd"]'),pa=bar.querySelector('[data-b="pause"]');bar.insertBefore(mk('focus','⌖'),sp);bar.insertBefore(mk('rally','📍'),sp);bar.appendChild(mb);bar.classList.remove('plain')}
 else{bar.classList.add('plain');bar.appendChild(mb)}
 /* last child must be ⋯ so the popover anchors right */
 bar.appendChild(more);
 document.addEventListener('click',e=>{if(!more.contains(e.target))more.classList.remove('open')},true);
 /* canvas taps (capture: run before the paused-inspect handler) */
 B.cv.addEventListener('click',e=>{if(!B.tacOn||!B.tacMode||B.over)return;e.stopImmediatePropagation();e.preventDefault();const q=B.cv.getBoundingClientRect(),[wx,wy]=B.ar?BAREN.toWorld(B,B.cv,e):[(e.clientX-q.left)/q.width*BR_W,(e.clientY-q.top)/q.height*BR_W];
  if(B.tacMode==='rally')return doRally(B,Math.max(20,Math.min(BR_W-20,wx)),Math.max(20,Math.min(BR_W-20,wy)));
  let best=null,bd=1e9;for(const f of B.f){if(f.s===0||f.hp<=0||f.bench||f.off)continue;const d=Math.hypot(f.x-wx,f.y-wy)-f.r;if(d<bd){bd=d;best=f}}if(best)doFocus(B,best)},true);
 /* card taps */
 const hud=document.getElementById('brHud');if(hud)hud.addEventListener('click',e=>{const c=e.target.closest('.bh');if(!c||c.classList.contains('dead'))return;const f=B.f[+c.dataset.k];if(!f)return;
  if(B.tacOn&&f.s===1&&!f.bench&&(B.tacCd.focus||0)<=B.time&&f.hp>0)return doFocus(B,f);B.hl={o:f,until:B.time+2.5};updDock(B)});
 if(tac)hud&&hud.querySelectorAll('.bh.s1').forEach(e=>e.classList.add('tapok'));
 fit(B);setTimeout(()=>fit(B),120);
 const rs=()=>{if(BR===B&&document.body.contains(B.cv))fit(B);else removeEventListener('resize',rs)};addEventListener('resize',rs);addEventListener('orientationchange',()=>setTimeout(rs,200))}
})();
