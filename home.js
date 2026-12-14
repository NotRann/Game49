/* เกม 49 · title screen — focused-panel carousel */
(function(){'use strict';
const LS=k=>{try{return localStorage.getItem(k)}catch(e){return null}},SS=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const today=()=>new Date(Date.now()+7*36e5).toISOString().slice(0,10);
const intro=document.getElementById('intro'),start=document.getElementById('start');
if(!intro||!start||new URLSearchParams(location.search).has('nohome')){const x=document.getElementById('nhIntroHide');x&&x.remove();return}
const full=true;SS('g49homeDay',today());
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
const H=document.createElement('div');H.id='g49home';if(full)H.classList.add('full');

const INTRO={th:[]};try{Object.defineProperty(window,'G49_INTRO_TH',{get:()=>INTRO.th})}catch(e){}

function introHTML(){const th=P.map(p=>typeof thumbSrc==='function'?thumbSrc(p):p.img).filter(Boolean);const t=T(),back=t.back||'std';
 INTRO.th=th;const col=i=>`<div class="hi-c ${i%2?'dn':'up'}"></div>`;
 return `<div id="hmIntro" class="bk-${/^S\d/.test(back)?'season':back}"><div class="hi-wall">${[0,1,2,3,4,5,6].map(col).join('')}</div><i class="hi-vig"></i><div class="hi-ti"><small>${t.s0?"❄ SEASON 0 · BETA WINTER":esc(t.en||"")}</small><b>PCM</b><strong class="hi-pcm">GAME</strong><span class="hi-49">48 · 49 · 50</span></div><span class="hi-sk hi-go">▶ แตะเพื่อเริ่ม</span></div>`}
/* intro: endless random card wall. Columns scroll forever; a tile that leaves the screen is replaced by a fresh
   random character (shared shuffled deck, so nobody repeats on screen until everyone has been shown). */
function spin(I){const th=INTRO.th;let deck=[];
 const draw=()=>{if(!th.length)return '';if(!deck.length){deck=th.slice();for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}}return deck.pop()};
 const mk=(c,n)=>{const d=document.createElement('div'),src=((n%4)+4)%4===c.r?'':draw();
  if(!src){d.className='hi-t bk';d.innerHTML='<i>PCM</i>'}else{d.className='hi-t';const im=new Image();im.alt='';im.decoding='async';im.src=src;d.appendChild(im)}return d};
 const SP=[.28,.2,.34,.24,.3,.22,.26];
 const cols=[...I.querySelectorAll('.hi-c')].map((el,i)=>({el,i,r:i%4,dn:el.classList.contains('dn'),lo:0,hi:0,y:0,sp:SP[i%SP.length]}));
 let pitch=0,last=0,remeasure=false;
 const fill=()=>{const need=Math.ceil(Math.max(innerHeight,innerWidth)*1.7/pitch)+3;cols.forEach(c=>{while(c.el.children.length<need)c.el.appendChild(mk(c,c.hi++))})};
 const measure=()=>{const t=cols[0]&&cols[0].el.firstElementChild;let h=t?t.offsetHeight:0;if(!h)return false;const np=h+12;if(np!==pitch){pitch=np;fill()}return true};
 cols.forEach(c=>c.el.appendChild(mk(c,c.hi++)));
 if(!measure()){pitch=Math.min(innerWidth*.2,150)*88/63+12;fill();remeasure=true}
 cols.forEach(c=>{c.y=-Math.random()*pitch;c.el.style.transform=`translate3d(0,${c.y}px