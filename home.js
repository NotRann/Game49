/* เกม 49 · title screen — focused-panel carousel */
(function(){'use strict';
const LS=k=>{try{return localStorage.getItem(k)}catch(e){return null}},SS=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const today=()=>new Date(Date.now()+7*36e5).toISOString().slice(0,10);
const intro=document.getElementById('intro'),start=document.getElementById('start');
if(!intro||!start||new URLSearchParams(location.search).has('nohome')){const x=document.getElementById('nhIntroHide');x&&x.remove();return}
const full=(()=>{const m=LS('g49intro')||'always';return m==='always'||(m==='daily'&&LS('g49homeDay')!==today())})();SS('g49homeDay',today());
try{intro.click()}catch(e){}intro.style.display='none';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=typeof PEOPLE!=='undefined'?PEOPLE:[];const pickImg=n=>P.length?P[(Math.floor(Date.now()/864e5)*7+n*13)%P.length].img:'';
const fmt=ms=>{ms=Math.max(0,ms);const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5);return d?d+' วัน '+h+' ชม.':h+' ชม. '+Math.floor(ms%36e5/6e4)+' น.'};
const T=()=>{try{return window.TCG&&TCG.home?TCG.home()||{}:{}}catch(e){return{}}};
const me=()=>{try{const v=JSON.parse(LS('g49me')||'null');return v&&!v.anon&&v.name?v.name.split(' ')[0]:''}catch(e){return''}};
function modes(){const t=T();return[
 {k:'tcg',n:'การ์ด 49',en:'TRADING CARDS',d:t.free?`ซองฟรีพร้อม ${t.free} ซอง · เปิดซอง สะสม เทรด`:'เปิดซอง · สะสม · ส่งเกรด · เทรด',img:'img/menu/tcg.jpg',pos:'45% 50%',dot:t.dot,main:1},
 {k:'char',n:'ตัวละคร',en:'CHARACTERS',d:'แฟ้มเพื่อนรุ่น 49 · ค่าพลัง · เทียบตัวต่อตัว',img:'img/menu/char.jpg',pos:'60% 40%'},
 {k:'battle',n:'แบทเทิล',en:'BATTLE',d:'Brawl · Turn-based · Tower · Roguelite',img:'img/menu/battle.jpg',pos:'50% 45%'},
 {k:'story',n:'เนื้อเรื่อง',en:'STORY',d:'Kardia · ด้ายสุดท้าย · หมึกสุดท้าย',img:'img/menu/story.jpg',pos:'40% 55%'}]}
const H=document.createElement('div');H.id='g49home';if(full)H.classList.add('full');['pointerdown','pointermove','pointerup','touchstart','touchmove','touchend','wheel'].forEach(t=>H.addEventListener(t,e=>e.stopPropagation(),{passive:true}));

const INTRO={th:[]};
/* everyone this player can use right now (main roster + unlocked secrets + BETA/card-game roster). [thumb, full] pairs, de-duplicated */
function rosterPairs(){let pool;try{pool=typeof ALLP==='function'?ALLP():P}catch(e){pool=P}const seen=new Set(),out=[];pool.forEach(p=>{if(!p||!p.img||seen.has(p.img))return;seen.add(p.img);out.push([p.th||(typeof thumbSrc==='function'?thumbSrc(p):p.img),p.img])});return out}
function introHTML(){const th=rosterPairs();const t=T(),back=t.back||'std';
 INTRO.th=th;const col=i=>`<div class="hi-c ${i%2?'dn':'up'}"></div>`;
 return `<div id="hmIntro" class="bk-${/^S\d/.test(back)?'season':back}"><div class="hi-wall">${[0,1,2,3,4,5,6].map(col).join('')}</div><i class="hi-vig"></i><div class="hi-ti"><small>${t.s0?"❄ SEASON 0 · BETA WINTER":esc(t.en||"")}</small><b>PCM</b><strong class="hi-pcm">GAME</strong><span class="hi-49">48 · 49 · 50</span></div><span class="hi-sk hi-go">▶ แตะเพื่อเริ่ม</span></div>`}
/* intro: endless random card wall. Columns scroll forever; a tile that leaves the screen is replaced by a fresh
   random character (shared shuffled deck, so nobody repeats on screen until everyone has been shown). */
function spin(I){const th=INTRO.th;let deck=[],chk=0;const known=new Set(th.map(x=>x[1]));
 const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 /* the roster can grow while the intro is open (BETA characters load a moment after the page): re-read it every ~1.5s and queue newcomers to appear next */
 const refresh=()=>{const n=Date.now();if(n-chk<1500)return;chk=n;const add=rosterPairs().filter(x=>!known.has(x[1]));if(!add.length)return;add.forEach(x=>{known.add(x[1]);th.push(x)});deck.push(...shuf(add))};
 const draw=()=>{refresh();if(!th.length)return null;if(!deck.length)deck=shuf(th.slice());return deck.pop()};
 const mk=(c,n)=>{const d=document.createElement('div'),pr=((n%4)+4)%4===c.r?null:draw(),bk=()=>{d.className='hi-t bk';d.innerHTML='<i>PCM</i>'};
  if(!pr)bk();else{d.className='hi-t';const im=new Image();im.alt='';im.decoding='async';im.onerror=()=>{if(pr[1]&&im.getAttribute('src')!==pr[1])im.src=pr[1];else bk()};im.src=pr[0];d.appendChild(im)}return d};
 const SP=[.28,.2,.34,.24,.3,.22,.26];
 const cols=[...I.querySelectorAll('.hi-c')].map((el,i)=>({el,i,r:i%4,dn:el.classList.contains('dn'),lo:0,hi:0,y:0,sp:SP[i%SP.length]}));
 let pitch=0,last=0,remeasure=false;
 const fill=()=>{const need=Math.ceil(Math.max(innerHeight,innerWidth)*1.7/pitch)+3;cols.forEach(c=>{while(c.el.children.length<need)c.el.appendChild(mk(c,c.hi++))})};
 const measure=()=>{const t=cols[0]&&cols[0].el.firstElementChild;let h=t?t.offsetHeight:0;if(!h)return false;const np=h+12;if(np!==pitch){pitch=np;fill()}return true};
 cols.forEach(c=>c.el.appendChild(mk(c,c.hi++)));
 if(!measure()){pitch=Math.min(innerWidth*.2,150)*88/63+12;fill();remeasure=true}
 cols.forEach(c=>{c.y=-Math.random()*pitch;c.el.style.transform=`translate3d(0,${c.y}px,0)`});
 const onR=()=>{remeasure=true};addEventListener('resize',onR);
 const tick=t=>{if(!I.isConnected){removeEventListener('resize',onR);return}requestAnimationFrame(tick);
  if(document.hidden||document.body.classList.contains('perf')){last=0;return}
  const dt=last?Math.min(.05,(t-last)/1000):0;last=t;
  if(remeasure&&measure())remeasure=false;
  cols.forEach(c=>{const v=c.sp*pitch*dt,e=c.el;
   if(c.dn){c.y+=v;while(c.y>=0){e.insertBefore(mk(c,--c.lo),e.firstChild);e.lastChild.remove();c.y-=pitch}}
   else{c.y-=v;while(c.y<=-pitch){e.firstChild.remove();e.appendChild(mk(c,c.hi++));c.y+=pitch}}
   e.style.transform=`translate3d(0,${c.y}px,0)`})};
 requestAnimationFrame(tick)}
function draw(){const M=modes(),t=T(),nm=me();
 H.innerHTML=`<div class="hm-top"><b class="hm-lg">PCM GAME</b><span class="hm-st">${nm?esc(nm)+' · ':''}✨ ${(t.dust||0).toLocaleString()}${t.name?' · Lv '+t.tier:''}</span></div>
 <div class="hm-grid">${M.map((m,i)=>`<button class="hm-tile${m.main?' main':''}" data-a="${m.k}" style="--d:${i}"><i class="hm-img" style="--im:url('${m.img}');--pc:url('${m.img.replace('menu/','menu/pc/')}');--ps:${m.pos}"></i><span class="hm-tx"><small>${m.en}</small><b>${esc(m.n)}</b><span>${esc(m.d)}</span></span>${m.dot?'<em aria-label="มีของรอรับ"></em>':''}<i class="hm-ar">›</i></button>`).join('')}</div>
 ${(()=>{let sp=null;try{sp=window.G49BP&&G49BP.strip()}catch(e){}if(!sp)return (t.name?`<button class="hm-sea${t.s0?' s0':''}" data-a="pass" style="--d:4"><i class="hm-img" style="--im:url('img/menu/season.jpg');--pc:url('img/menu/pc/season.jpg');--ps:30% 55%"></i><span class="hm-tx"><small>${esc(t.en||'SEASON')}</small><b>${t.s0?'🎄 ซีซัน 0 · ':'ซีซันพาส · '}${esc(t.name)}</b></span><span class="hm-lv">Lv ${t.tier}/${t.max}<u><i style="width:${Math.min(100,t.tier/t.max*100)}%"></i></u></span><span class="hm-cd">⏳ ${fmt(t.end-Date.now())}</span></button>`:'');return `<button class="hm-sea2 ${sp.cls}" data-a="pass" style="--d:4"><span class="hs2-hd"><span><small>SEASON ${sp.idx} · ${esc(sp.en)}</small><b>${sp.idx?'📡':'🎄'} ${esc(sp.th)}</b></span><em>⏳ ${sp.left} วัน</em></span><span class="hs2-bar"><i class="rl"></i><i class="fl" style="width:${sp.pct}%"></i>${sp.marks.map(([n,ic,g])=>`<i class="mk${n<=sp.tier?' ok':''}${g?' g':''}" style="left:${n/sp.max*100}%">${g?`<u>${ic}</u>`:''}</i>`).join('')}<i class="me" style="left:${Math.max(4,Math.min(96,sp.pct))}%">${sp.tier}</i></span><span class="hs2-ft"><span>Lv ${sp.tier}/${sp.max} · ถัดไป: ${esc(sp.next)}</span>${sp.unc>0?`<b>🎁 ×${sp.unc} พร้อมรับ ›</b>`:'<b>ดูพาส ›</b>'}</span></button>`})()}`;
 H.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>go(b.dataset.a));
 if(H.classList.contains('full')&&!H.__intro){H.__intro=1;H.insertAdjacentHTML('beforeend',introHTML());const I=H.querySelector('#hmIntro');try{const t0=T();const ok=window.G49TITLE&&G49TITLE.mount(I,{photos:rosterPairs().map(x=>x[1]),top:t0.s0?'❄ SEASON 0 · BETA WINTER':(t0.en||''),fallback:()=>{I.classList.remove('tt');spin(I)}});if(!ok)spin(I)}catch(e){console.warn('intro roll',e);try{spin(I)}catch(_){}}const end=()=>{if(!I.isConnected||I.classList.contains('gone'))return;I.classList.add('gone');H.classList.add('play');setTimeout(()=>I.remove(),600)};I.onclick=end;I.tabIndex=0;I.setAttribute('role','button');I.setAttribute('aria-label','แตะเพื่อเริ่ม');I.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();end()}};setTimeout(()=>{try{I.focus()}catch(e){}},50)}}
document.addEventListener('keydown',e=>{if(!document.body.contains(H)||H.classList.contains('out'))return;const L=[...H.querySelectorAll('[data-a]')];const i=L.indexOf(document.activeElement);if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();(L[i+1]||L[0]).focus()}else if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();(L[i-1]||L[L.length-1]).focus()}});
let fromHome=null;
function go(a){if(H.classList.contains('out'))return;
 try{if(!document.body.classList.contains('started'))start.click()}catch(e){}
 if(a==='char'){fromHome=null;H.classList.add('out');setTimeout(()=>H.remove(),260);return}
 try{
  if(a==='tcg')TCG.open('hub');else if(a==='pass')TCG.pass();
  else if(a==='battle')document.getElementById('battleBtn').click();
  else if(a==='story'){document.getElementById('battleBtn').click();try{menu('story')}catch(e){}}
 }catch(e){}
 fromHome=a;requestAnimationFrame(()=>requestAnimationFrame(()=>H.remove()))}
addEventListener('tcgclose',()=>{if(fromHome==='tcg'||fromHome==='pass'){fromHome=null;G49HOME.show()}});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#arX')&&document.querySelector('#arBody .nh:not(.nh-mini)')&&(fromHome==='battle'||fromHome==='story')){fromHome=null;G49HOME.show()}},true);
window.G49HOME={show:()=>{if(!document.body.contains(H)){H.classList.remove('out','full');draw();document.body.appendChild(H)}},redraw:()=>{try{if(!document.body.contains(H)||!window.G49BP||!G49BP.strip())return;const sea=H.querySelector('.hm-sea,.hm-sea2');if(!sea)return;const keep=[...H.childNodes],cls=H.className;draw();const ns=H.querySelector('.hm-sea,.hm-sea2');const nh=ns&&ns.outerHTML;H.replaceChildren(...keep);H.className=cls;if(nh){sea.outerHTML=nh;const n2=H.querySelector('.hm-sea,.hm-sea2');if(n2){n2.style.animation='none';n2.onclick=()=>go(n2.dataset.a)}}}catch(e){console.warn('home redraw',e)}}};
const st=document.createElement('style');st.textContent=`
#g49home{position:fixed;inset:0;z-index:2147470000;background:#0b0d10;color:#eef1f4;font-family:"Kanit",system-ui,sans-serif;display:flex;flex-direction:column;gap:8px;padding:calc(10px + env(safe-area-inset-top)) 10px calc(10px + env(safe-area-inset-bottom));transition:opacity .25s;overflow-y:auto}
#g49home.out{opacity:0;pointer-events:none}
.hm-sea2{position:relative;display:flex;flex-direction:column;gap:4px;width:100%;text-align:left;border-radius:14px;padding:10px 12px 11px;cursor:pointer;color:#f1f5f9;border:1px solid #ef444455;background:linear-gradient(120deg,#0a1f16,#14261c 55%,#2a0d10);overflow:hidden;font:inherit}
.hm-sea2.bp-r{border-color:#22d3ee55;background:linear-gradient(120deg,#05131a,#08202a 55%,#0b1530)}
.hm-sea2::after{content:'';position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.07) 45%,transparent 60%);animation:hs2s 4.5s infinite;pointer-events:none}@keyframes hs2s{from{transform:translateX(-60%)}to{transform:translateX(60%)}}
.hs2-hd{display:flex;justify-content:space-between;align-items:flex-end}.hs2-hd small{display:block;font-size:10px;letter-spacing:.16em;color:#fca5a5}.hm-sea2.bp-r .hs2-hd small{color:#67e8f9}.hs2-hd b{font-size:15px}.hs2-hd em{font-style:normal;font-size:11px;color:#cbd5e1}
.hs2-bar{position:relative;height:28px;margin:4px 6px 0}.hs2-bar .rl,.hs2-bar .fl{position:absolute;left:0;top:12px;height:5px;border-radius:3px}.hs2-bar .rl{right:0;background:#ffffff1f}.hs2-bar .fl{background:linear-gradient(90deg,#16a34a,#ef4444)}.hm-sea2.bp-r .hs2-bar .fl{background:linear-gradient(90deg,#0891b2,#22d3ee)}
.hs2-bar .mk{position:absolute;top:11px;width:7px;height:7px;transform:translateX(-50%) rotate(45deg);background:#1a1e24;border:1.5px solid #fbbf24}.hs2-bar .mk.ok{background:#fbbf24}.hs2-bar .mk.g{top:6px;width:17px;height:17px;display:flex;align-items:center;justify-content:center}.hs2-bar .mk.g u{transform:rotate(-45deg);text-decoration:none;font-size:10px;font-style:normal}
.hs2-bar .me{position:absolute;top:-3px;transform:translateX(-50%);font-size:10px;font-weight:800;color:#0b0d10;background:#fff;border-radius:4px;padding:0 4px;font-style:normal}
.hs2-ft{display:flex;justify-content:space-between;gap:8px;font-size:11px;color:#cbd5e1}.hs2-ft span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hs2-ft b{color:#fbbf24;white-space:nowrap}
#g49home{overscroll-behavior:contain;-webkit-overflow-scrolling:touch}html:has(#g49home:not(.out)),html:has(#g49home:not(.out)) body{overflow:hidden!important;overscroll-behavior:none}
.hm-top{display:flex;justify-content:space-between;align-items:center;padding:2px 4px 4px;flex:none}
.hm-lg{font-family:"Oswald","Kanit",sans-serif;font-size:22px;letter-spacing:.06em}.hm-st{font-size:12px;color:#b8c0c8;border:1px solid #ffffff1f;padding:4px 10px}
.hm-grid{flex:1;display:grid;grid-template-rows:1.35fr 1fr 1fr 1fr;gap:8px;min-height:420px}
.hm-tile,.hm-sea{position:relative;overflow:hidden;border:1px solid #ffffff14;background:#15181c;color:inherit;font:inherit;text-align:left;cursor:pointer;padding:0;display:flex;align-items:flex-end;border-radius:4px}
.hm-img{position:absolute;inset:0;background-size:cover;background-image:var(--im);background-position:var(--ps);filter:saturate(.85) brightness(.8);transition:transform .5s cubic-bezier(.2,.8,.3,1),filter .3s}
.hm-tile::after,.hm-sea::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#0b0d10e6 0%,#0b0d1099 42%,transparent 75%)}
.hm-tile:hover .hm-img,.hm-tile:focus-visible .hm-img{transform:scale(1.05);filter:saturate(1) brightness(.95)}
.hm-tile::before,.hm-sea::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--g49a,#f2a93b);transform:scaleY(0);transition:transform .2s;z-index:2}.hm-tile:hover::before,.hm-tile:focus-visible::before,.hm-tile:active::before{transform:none}
.hm-tile:focus-visible,.hm-sea:focus-visible{outline:2px solid var(--g49a,#f2a93b);outline-offset:2px}.hm-tile:active{transform:scale(.99)}
.hm-tx{position:relative;z-index:1;display:flex;flex-direction:column;padding:12px 16px;max-width:78%}
.hm-tx small{font-family:"Oswald",sans-serif;font-size:10.5px;letter-spacing:.24em;color:var(--g49a,#f2a93b)}
.hm-tx b{font-size:clamp(22px,6.4vw,30px);line-height:1.15;font-weight:600;text-shadow:0 2px 12px #000}.hm-tile.main .hm-tx b{font-size:clamp(28px,8.5vw,40px)}
.hm-tx>span{font-size:12.5px;color:#cfd5db;margin-top:2px;text-shadow:0 1px 6px #000}
.hm-ar{position:absolute;right:14px;bottom:12px;z-index:1;font-style:normal;font-size:26px;color:#ffffffb0}
.hm-tile em{position:absolute;top:12px;right:12px;z-index:2;width:12px;height:12px;border-radius:50%;background:#ef4444;box-shadow:0 0 0 3px #ef444455;animation:hmP 1.6s infinite}@keyframes hmP{50%{box-shadow:0 0 0 7px #ef444400}}
.hm-sea{flex:none;min-height:66px;align-items:center;gap:10px;padding-right:12px}.hm-sea .hm-tx{padding:8px 14px;flex:1;min-width:0}.hm-sea .hm-tx b{font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hm-sea.s0{border-color:#22c55e55}.hm-sea.s0>.hm-tx~*{z-index:1}
.hm-lv,.hm-cd{position:relative;z-index:1;font-size:11.5px;color:#e5e7eb;white-space:nowrap}.hm-lv{display:flex;flex-direction:column;gap:3px}.hm-lv u{display:block;width:70px;height:4px;background:#ffffff26}.hm-lv u i{display:block;height:100%;background:var(--g49a,#f2a93b)}.hm-cd{background:#000a;padding:5px 8px}
.hm-sea.s0::before{transform:none;background:repeating-linear-gradient(0deg,#facc15 0 6px,#111 6px 12px);width:5px}
@media(max-width:380px){.hm-cd{display:none}}
@media(min-width:760px){.hm-img{background-image:var(--pc);background-position:50% 40%}.hm-sea .hm-img{background-position:40% 60%}#g49home{padding:24px 28px}.hm-grid{grid-template-rows:none;grid-template-columns:1.3fr 1fr 1fr 1fr}.hm-tile{align-items:flex-end}.hm-tile::after{background:linear-gradient(0deg,#0b0d10f0 0%,#0b0d1066 45%,transparent 70%)}.hm-tx{max-width:none}.hm-sea{min-height:84px}}
#g49home.full:not(.play) .hm-tile,#g49home.full:not(.play) .hm-sea,#g49home.full:not(.play) .hm-top{opacity:0}
#g49home.play .hm-tile,#g49home.play .hm-sea{animation:hmIn .5s calc(var(--d,4)*.08s + .1s) cubic-bezier(.2,.8,.3,1) backwards}@keyframes hmIn{from{opacity:0;transform:translateY(18px)}}
#g49home.play .hm-top{animation:hmF .5s backwards}@keyframes hmF{from{opacity:0}}
#hmIntro{position:fixed;inset:0;z-index:5;background:#07080c;overflow:hidden;cursor:pointer;transition:opacity .5s,transform .6s}#hmIntro.gone{opacity:0;transform:scale(1.08);pointer-events:none}
.hi-wall{position:absolute;inset:-15%;display:flex;gap:12px;justify-content:center;transform:rotate(-10deg)}
.hi-c{display:flex;flex-direction:column;width:min(20vw,150px);flex:none;will-change:transform}

.hi-t{margin-bottom:12px;aspect-ratio:63/88;border-radius:8%/6%;overflow:hidden;border:3px solid #cbd5e1;background:#111;flex:none;filter:grayscale(.4) brightness(.75)}.hi-t img{width:100%;height:100%;object-fit:cover;object-position:50% 20%}
.hi-t.bk{display:grid;place-items:center;background:repeating-linear-gradient(45deg,#1e1b4b 0 8px,#312e81 8px 16px)}.hi-t{container-type:inline-size}.hi-t.bk i{font-style:normal;font-weight:800;font-size:15px;font-size:30cqw;letter-spacing:.02em;white-space:nowrap;color:#a5b4fc}
.bk-xmas .hi-t.bk{background:repeating-linear-gradient(45deg,#b91c1c 0 10px,#f8fafc 10px 20px);border-color:#16a34a}.bk-xmas .hi-t.bk i{color:#14532d}.bk-beta .hi-t.bk{background:repeating-linear-gradient(0deg,#020a05 0 3px,#052e16 3px 6px);border-color:#22c55e}.bk-beta .hi-t.bk i{color:#4ade80}.bk-season .hi-t.bk{background:linear-gradient(135deg,#f59e0b,#be123c,#4c1d95)}.bk-kardia .hi-t.bk{background:radial-gradient(circle,#4c1d95,#050008)}
.hi-vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,#07080c33,#07080cee 70%);animation:hiV 2.6s forwards}@keyframes hiV{from{opacity:.4}to{opacity:1}}
.hi-ti strong.hi-pcm{font-size:clamp(84px,24vw,200px)}.hi-49{font-family:"Oswald",sans-serif;font-size:14px;letter-spacing:.35em;color:var(--g49a,#f2a93b);margin-top:14px;animation:hiUp .6s 1.4s backwards}.hi-go{animation:hiPulse 1.6s ease-in-out infinite!important;opacity:1!important}@keyframes hiPulse{50%{opacity:.35}}.hi-ti{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:.85;text-align:center}
.hi-ti small{font-family:"Oswald",sans-serif;font-size:12px;letter-spacing:.3em;color:var(--g49a,#f2a93b);margin-bottom:12px;animation:hiUp .6s .3s backwards}@keyframes hiB{0%,40%{opacity:0}50%{opacity:1}60%{opacity:0}100%{opacity:1}}
.hi-ti b{font-size:clamp(40px,11vw,80px);font-weight:600;animation:hiIn .6s .9s cubic-bezier(.2,.9,.3,1.3) backwards}
.hi-ti strong{font-family:"Oswald","Kanit",sans-serif;font-size:clamp(120px,38vw,260px);font-weight:700;letter-spacing:-.04em;background:linear-gradient(180deg,#fff 35%,var(--g49a,#f2a93b));-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 10px 30px #000);animation:hiIn .7s 1.1s cubic-bezier(.2,.9,.3,1.3) backwards}
@keyframes hiUp{from{opacity:0;transform:translateY(10px);letter-spacing:.6em}}@keyframes hiIn{from{opacity:0;transform:scale(1.6);filter:blur(10px)}}
.hi-sk{position:absolute;bottom:calc(20px + env(safe-area-inset-bottom));left:0;right:0;text-align:center;font-size:12px;color:#94a3b8}
@media (prefers-reduced-motion:reduce){#g49home *{animation:none!important;transition:none!important}#hmIntro{display:none}}body.perf #g49home *{animation:none!important}body.perf #hmIntro{display:none}`;
document.head.appendChild(st);
/* the headquarters (frontend/pcm_hq.js) takes this screen over at once: painting it first meant every picture of it and a second title scene for nobody. If it does not come, the old screen does */
const HQ9=(()=>{try{const q=new URLSearchParams(location.search);return !(q.has('nohome')||q.get('home')==='classic'||localStorage.getItem('pcmHome')==='classic')}catch(e){return true}})(),first=()=>{draw();document.body.appendChild(H)};if(HQ9)setTimeout(()=>{if(!(window.PCM&&PCM.hq))first()},6000);else first();
try{const bb=document.getElementById('battleBtn');if(bb&&!document.getElementById('homeBtn')){const b=document.createElement('button');b.id='homeBtn';b.className='gear';b.setAttribute('aria-label','หน้าหลัก');b.textContent='🏠';b.onclick=()=>G49HOME.show();bb.parentNode.insertBefore(b,bb)}}catch(e){}
setTimeout(()=>{if(document.body.contains(H)&&!H.classList.contains('out')&&!H.classList.contains('full'))draw()},600);
/* ── tidy header: 🏠 + ☰ menu sheet ── */
(function(){const IDS=['tcgBtn','battleBtn','medBtn','winBtn','achBtn','profBtn','codeBtn','gear'];
 const LBL={profBtn:'🪪 บัตร นพท.',codeBtn:'🔑 รหัสลับ'};
 let sheet=null,bg=null,mb=null;
 function mk(){if(sheet)return;bg=document.createElement('div');bg.id='hmSbg';sheet=document.createElement('div');sheet.id='hmSheet';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-label','เมนู');
  sheet.innerHTML='<div class="hs-h"><b>เมนู</b><button class="hs-x" aria-label="ปิด">✕</button></div><div class="hs-g"></div>';document.body.append(bg,sheet);
  const close=()=>{sheet.classList.remove('on');bg.classList.remove('on')};bg.onclick=close;sheet.querySelector('.hs-x').onclick=close;
  sheet.querySelector('.hs-g').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.id!=='winBtn')setTimeout(close,0)})}
 function arrange(){const hb=document.getElementById('homeBtn'),bb=document.getElementById('battleBtn');const row=(hb||bb||{}).parentNode;if(!row)return;mk();
  if(!mb){mb=document.createElement('button');mb.id='hmMenuBtn';mb.className='gear';mb.innerHTML='☰ เมนู';mb.onclick=()=>{sheet.classList.add('on');bg.classList.add('on')};}
  if(hb){hb.textContent='🏠 หน้าหลัก';if(hb.parentNode!==row||hb.nextSibling!==mb)row.insertBefore(hb,row.firstChild);}
  if(mb.parentNode!==row)row.insertBefore(mb,hb?hb.nextSibling:row.firstChild);
  const g=sheet.querySelector('.hs-g');IDS.forEach(id=>{const b=document.getElementById(id);if(b&&b.parentNode!==g){if(LBL[id])b.dataset.lb=LBL[id];g.appendChild(b)}})}
 arrange();setTimeout(arrange,800);setTimeout(arrange,2500);
 const row0=(document.getElementById('homeBtn')||{}).parentNode;if(row0)new MutationObserver(()=>{if(IDS.some(id=>{const b=document.getElementById(id);return b&&b.parentNode===row0}))arrange()}).observe(row0,{childList:true});
 const c=document.createElement('style');c.textContent=`#hmMenuBtn,#homeBtn{white-space:nowrap}
#hmSbg{position:fixed;inset:0;z-index:2147400000;background:#0007;opacity:0;pointer-events:none;transition:opacity .2s}#hmSbg.on{opacity:1;pointer-events:auto}
#hmSheet{position:fixed;left:0;right:0;bottom:0;z-index:2147400001;background:var(--page,#f3e7e3);border-radius:22px 22px 0 0;padding:14px 14px calc(18px + env(safe-area-inset-bottom));transform:translateY(105%);transition:transform .25s cubic-bezier(.2,.8,.3,1);max-width:560px;margin:0 auto;box-shadow:0 -10px 40px #0004}#hmSheet.on{transform:none}
.hs-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}.hs-h b{font-size:17px}.hs-x{width:40px;height:40px;border-radius:12px;border:0;background:#0000000f;font-size:16px;cursor:pointer}
.hs-g{display:grid;grid-template-columns:1fr 1fr;gap:8px}.hs-g>button{margin:0!important;width:100%;min-height:52px;justify-content:center;font-size:15px!important}
.hs-g>button[data-lb]{font-size:0!important}.hs-g>button[data-lb]::after{content:attr(data-lb);font-size:15px}`;document.head.appendChild(c)})();

})();
