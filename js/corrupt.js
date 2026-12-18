
/* ---------- 🖼️ portrait corruption (nights 2–5) + daily out-of-place / uncanny / glitch ---------- */
(function(){
const SEL='#stage .photo img, #multi img, #track img';
const T0=Date.now(),RM=(typeof HD_RM!=='undefined')&&HD_RM;
const elect=()=>{try{const f=localStorage.getItem('hdElF');if(f!=null)return f==='1'}catch(e){}return dKey()==='2026-11-25'};
const forced=()=>{try{const f=localStorage.getItem('hdcF');return f!=null&&f!==''}catch(e){return false}};
const off=()=>{if(forced())return false;try{const P=hxProg();return hdOff()||(P.n||0)>=6||n51On()}catch(e){return false}};
const lvl=()=>{try{const f=localStorage.getItem('hdcF');if(f!=null&&f!=='')return +f}catch(e){}return (hxProg().n||0)};
const day=()=>{const d=hdDay();return elect()?2:d};
const grow=()=>1+Math.min(1,(Date.now()-T0)/600000);
const seedR=k=>{let h=2166136261;for(const c of k){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return ()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return (h>>>0)/4294967296}};
const ALL=()=>PEOPLE.concat(SECRET);const sh=(a,r)=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const isCand=n=>PEOPLE.some(p=>p.name===n);
const pOf=im=>{if(im.dataset.pn)return RGP.find(q=>q.name===im.dataset.pn);const s=im.getAttribute('src')||'';if(s.startsWith('data:'))return null;return RGP.find(q=>q.img&&s.includes(q.img.split('?')[0]))};
let dev='';try{dev=localStorage.getItem('hdcS')||'';if(!dev){dev=String(Math.random()).slice(2,10);localStorage.setItem('hdcS',dev)}}catch(e){dev='x'}
/* A: corruption set */
const CNT=[0,0,3,6,10,15],POOLA={2:[['static','jpeg'],['dots','smear'],['static','vhs']],3:[['lowEyes','vhs'],['melt','smear'],['lowEyes','jpeg']],4:[['mask','darkgrain'],['void','vhs'],['foreEyes','mosaic']],5:[['grin','intruder'],['noface','darkgrain'],['grin','datamosh']]};
let CSET=null,CK=-1;
function corrSet(){const L=Math.min(5,lvl());if(L===CK&&CSET)return CSET;CK=L;CSET={};if(L<2)return CSET;const r=seedR('hdc'+dev),order=sh(ALL().map(p=>p.name),r);let i=0;for(let k=2;k<=L;k++){const n=CNT[k]-CNT[k-1];for(let j=0;j<n&&i<order.length;j++,i++){const P=POOLA[k];CSET[order[i]]=P[j%P.length]}}return CSET}
const CURL={};
function corrURL(p,ks){if(CURL[p.name])return CURL[p.name];const im=hfImg(p);if(!hfOk(im))return null;try{const c=document.createElement('canvas');c.width=240;c.height=300;uncDraw(c,im,ks[0],.75,ks[1]);CURL[p.name]=c.toDataURL()}catch(e){CURL[p.name]=null}return CURL[p.name]}
/* B: daily picks */
const OCNT=[0,1,2,4,6,9];let DSET=null,DK='';
function daily(){const d=day(),k=dKey()+':'+d+':'+elect();if(DK===k&&DSET)return DSET;DK=k;const r=seedR('hdo'+dKey()+dev),names=sh(ALL().map(p=>p.name),r),n=OCNT[Math.max(0,Math.min(5,d))]||0,O={};
 names.slice(0,n).forEach(nm=>{O[nm]={dx:(r()<.5?-1:1)*(d>=3?3+r()*3:2+r()*1.5),dy:(r()-.5)*(d>=3?4:2),rot:d>=2?(r()-.5)*(d>=4?5:3):0,mir:0}});
 if(d>=3){const m=names[0];if(O[m])O[m].mir=1}if(d>=4&&names[1]&&O[names[1]])O[names[1]].mir=1;
 DSET={O,U:names.slice(n,n+2),d};return DSET}
/* natural-size helpers */
function natCanvas(im){const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0);return c}
function geo(el){const r=el.getBoundingClientRect();let L=r.left,T=r.top,R=r.right,B=r.bottom;let p=el.parentElement;for(let i=0;i<3&&p;i++,p=p.parentElement){const cs=getComputedStyle(p);if(cs.overflow!=='visible'||cs.overflowX!=='visible'){const q=p.getBoundingClientRect();L=Math.max(L,q.left);T=Math.max(T,q.top);R=Math.min(R,q.right);B=Math.min(B,q.bottom)}}return {r,L,T,W:Math.max(0,R-L),H:Math.max(0,B-T)}}
function coverDraw(c,src,el,G){const r=G.r,S=2,x=c.getContext('2d'),W=r.width*S,H=r.height*S,sw=src.width,sh=src.height,sc=Math.max(W/sw,H/sh),dw=sw*sc,dh=sh*sc;let px=.5,py=.22;try{const op=getComputedStyle(el).objectPosition.split(' ');px=parseFloat(op[0])/100;py=parseFloat(op[1])/100;if(isNaN(px))px=.5;if(isNaN(py))py=.22}catch(e){}x.clearRect(0,0,c.width,c.height);x.save();x.translate((r.left-G.L)*S,(r.top-G.T)*S);if(el.style.scale&&el.style.scale.startsWith('-1')){x.translate(W,0);x.scale(-1,1)}x.drawImage(src,(W-dw)*px,(H-dh)*py,dw,dh);x.restore()}
function over(el,dur,make,opt={}){let G=geo(el);if(G.W<20||G.H<20||G.T>innerHeight||G.T+G.H<0)return null;const c=document.createElement('canvas');const br=getComputedStyle(el).borderRadius;
 const place=()=>{c.width=Math.round(G.W*2);c.height=Math.round(G.H*2);c.style.cssText=`position:fixed;left:${G.L}px;top:${G.T}px;width:${G.W}px;height:${G.H}px;z-index:40;pointer-events:none;border-radius:${br}`};place();
 document.body.appendChild(c);const t0=performance.now();let dead=0,last=-1;const f=now=>{if(dead)return;if(!el.isConnected){dead=1;c.remove();return}const k=Math.min(1,(now-t0)/dur);if(last<0||now-last>(opt.every||60)||k>=1){last=now;const g2=geo(el);if(g2.L!==G.L||g2.T!==G.T||g2.W!==G.W||g2.H!==G.H){G=g2;place()}if(G.W<2||G.H<2){c.style.visibility='hidden'}else{c.style.visibility='';try{const s=make(k);if(s)coverDraw(c,s,el,G)}catch(e){}}}if(k<1&&!(opt.stop&&opt.stop()))requestAnimationFrame(f);else{dead=1;c.remove()}};requestAnimationFrame(f);return {kill:()=>{dead=1;c.remove()}}}
const EY=[[.40,.295],[.58,.295]];
function lidFrame(im,k){const c=natCanvas(im),x=c.getContext('2d'),w=c.width,h=c.height,cl=Math.sin(Math.PI*k);if(cl<.05)return c;EY.forEach(([u,v])=>{const ew=w*.11,eh=h*.05*cl;x.drawImage(c,u*w-ew/2,v*h-h*.07,ew,h*.03,u*w-ew/2,v*h-h*.028,ew,eh+h*.01)});return c}
function wideSmile(im){const c=natCanvas(im),x=c.getContext('2d'),w=c.width,h=c.height,b=natCanvas(im);x.drawImage(b,w*.39,h*.405,w*.2,h*.05,w*.37,h*.403,w*.24,h*.054);return c}
function eyesApart(im){const c=natCanvas(im),x=c.getContext('2d'),w=c.width,h=c.height,b=natCanvas(im);EY.forEach(([u,v],i)=>{const ew=w*.1,eh=h*.05;x.drawImage(b,u*w-ew/2,v*h-eh/2,ew,eh,u*w-ew/2+(i?1:-1)*w*.022,v*h-eh/2,ew,eh)});return c}
function sharedEyes(im,src){const c=natCanvas(im),x=c.getContext('2d'),w=c.width,h=c.height,s=natCanvas(src),sw=s.width,sh=s.height;EY.forEach(([u,v])=>{x.drawImage(s,u*sw-sw*.055,v*sh-sh*.028,sw*.11,sh*.056,u*w-w*.055,v*h-h*.028,w*.11,h*.056)});return c}
function glitchFrame(im,kind,other){const c=natCanvas(im),x=c.getContext('2d'),w=c.width,h=c.height,b=natCanvas(im);
 if(kind==='rgb'){x.globalCompositeOperation='source-over';x.globalAlpha=.55;x.drawImage(b,-w*.012,0);x.globalCompositeOperation='multiply';x.fillStyle='rgba(255,60,60,.25)';x.fillRect(0,0,w,h);x.globalCompositeOperation='source-over';x.globalAlpha=.45;x.drawImage(b,w*.012,0);x.globalCompositeOperation='multiply';x.fillStyle='rgba(60,120,255,.22)';x.fillRect(0,0,w,h);x.globalCompositeOperation='source-over';x.globalAlpha=1}
 if(kind==='tear'){for(let i=0;i<2;i++){const y=h*(.15+Math.random()*.6),bh=h*(.03+Math.random()*.05);x.drawImage(b,0,y,w,bh,(Math.random()<.5?-1:1)*w*(.05+Math.random()*.06),y,w,bh)}}
 if(kind==='blocks'){for(let i=0;i<7;i++){const bw=w*(.08+Math.random()*.12),bh=h*(.04+Math.random()*.08),sx=Math.random()*(w-bw),sy=Math.random()*(h-bh);x.drawImage(b,sx,sy,bw,bh,sx+(Math.random()-.5)*w*.15,sy+(Math.random()-.5)*h*.06,bw,bh)}}
 if(kind==='frame'&&other&&hfOk(other)){x.drawImage(other,0,0,w,h);x.fillStyle='rgba(0,0,0,.12)';for(let y=0;y<h;y+=4)x.fillRect(0,y,w,1)}
 if(kind==='mosh'){if(other&&hfOk(other)){x.globalAlpha=.45;x.drawImage(other,0,0,w,h);x.globalAlpha=1}for(let i=0;i<5;i++){const y=Math.random()*h,bh=h*.04;x.drawImage(c,0,y,w*.4,bh,w*.3*Math.random(),y,w*.9,bh)}}
 return c}
/* apply loop */
let busy=0;const live=new Set();
function tick(){if(document.hidden)return;let O={},U=[],d=0;const on=!off();const cs=on?corrSet():{};if(on&&hdDay()>=1&&hdDay()<6||on&&elect()){const D=daily();O=D.O;U=D.U;d=D.d}const g=grow();
 document.querySelectorAll(SEL).forEach(im=>{const s0=im.getAttribute('src')||'';if(im.dataset.o&&!s0.startsWith('data:')&&s0!==im.dataset.o&&!im.dataset.peek){delete im.dataset.pn;delete im.dataset.o;delete im.dataset.uc}const p=pOf(im);if(!p)return;im.dataset.pn=p.name;if(!im.dataset.o)im.dataset.o=im.getAttribute('src');
  const ck=cs[p.name],blockC=elect()&&isCand(p.name),inStage=!!im.closest('#stage');
  if(ck&&!blockC&&!im.dataset.peek){const u=corrURL(p,ck);if(u&&im.getAttribute('src')!==u){im.src=u}}else if(!im.dataset.peek&&im.dataset.uc!=='1'&&im.getAttribute('src')!==im.dataset.o)im.src=im.dataset.o;
  const o=O[p.name];if(o){im.style.translate=`${(o.dx*g).toFixed(1)}px ${(o.dy*g).toFixed(1)}px`;im.style.rotate=o.rot?`${(o.rot*Math.min(g,1.5)).toFixed(2)}deg`:'';if(!im.dataset.tap)im.style.scale=o.mir?'-1 1':''}else if(!im.dataset.lag){im.style.translate='';im.style.rotate='';if(!im.dataset.tap)im.style.scale=''}
  /* static uncanny (Thu wide smile, Fri eyes apart, Sat shared eyes) */
  const ui=U.indexOf(p.name);if(ui>=0&&!ck&&!(elect())){let key=null,mk=null;const src=hfImg(p);if(hfOk(src)){if(d===3&&ui===0){key='smile';mk=()=>wideSmile(src)}if(d===4&&ui===0){key='apart';mk=()=>eyesApart(src)}if(d>=5){const q=RGP.find(z=>z.name===U[0]),qs=q&&hfImg(q);if(ui===1&&hfOk(qs)){key='shared';mk=()=>sharedEyes(src,qs)}}}
   if(key){const ck2=p.name+key;if(!CURL[ck2]){try{CURL[ck2]=mk().toDataURL('image/jpeg',.88)}catch(e){CURL[ck2]=null}}if(CURL[ck2]&&im.getAttribute('src')!==CURL[ck2]){im.dataset.uc='1';im.src=CURL[ck2]}}}
 })}
setInterval(tick,700);addEventListener('DOMContentLoaded',()=>setTimeout(tick,600));
/* tap: corrupted portrait flickers back; Fri turn toward tap */
addEventListener('pointerdown',e=>{const im=e.target&&e.target.closest&&e.target.closest('img[data-pn]');if(!im)return;const cs=corrSet();if(cs[im.dataset.pn]&&im.dataset.o){im.dataset.peek=1;im.src=im.dataset.o;setTimeout(()=>{delete im.dataset.peek;tick()},600)}
 if(im.dataset.cg){im.dataset.cg='';if(window.__hdcg)window.__hdcg.kill()}},true);
let lastTap=null;addEventListener('pointerdown',e=>{lastTap=[e.clientX,e.clientY]},true);
/* motion bits */
if(!RM){
 addEventListener('pointermove',e=>{if(off()||hdDay()!==1||elect())return;const D=daily(),n=D.U[0];document.querySelectorAll(SEL).forEach(im=>{if(im.dataset.pn!==n)return;const r=im.getBoundingClientRect(),dx=Math.max(-1,Math.min(1,(e.clientX-(r.left+r.width/2))/r.width)),dy=Math.max(-1,Math.min(1,(e.clientY-(r.top+r.height/2))/r.height));im.style.objectPosition=`calc(50% + ${(dx*1.6).toFixed(2)}px) calc(22% + ${(dy*1.2).toFixed(2)}px)`})},{passive:true});
 let sy=scrollY,nameCd=0;addEventListener('scroll',()=>{const dy=scrollY-sy;sy=scrollY;if(off())return;const d=day();
  if(d===3&&!elect()){const n=daily().U[1];document.querySelectorAll(SEL).forEach(im=>{if(im.dataset.pn!==n)return;im.dataset.lag=1;im.style.transition='translate .5s ease-out';im.style.translate=`0 ${Math.max(-14,Math.min(14,dy*.6)).toFixed(1)}px`;clearTimeout(im._lg);im._lg=setTimeout(()=>{im.style.translate='0 0';setTimeout(()=>{delete im.dataset.lag;im.style.transition=''},520)},60)})}
  if(d===4&&lastTap){const n=daily().U[1];document.querySelectorAll(SEL).forEach(im=>{if(im.dataset.pn!==n)return;const r=im.getBoundingClientRect();im.dataset.tap=1;im.style.scale=lastTap[0]<r.left+r.width/2?'-1 1':'1 1'})}
  if(d>=5&&!elect()&&Date.now()>nameCd){nameCd=Date.now()+9000;if(Math.random()<.5){const ns=[...document.querySelectorAll('#track .name, #multi .name, #track small, #multi b')].filter(x=>{const r=x.getBoundingClientRect();return r.top>60&&r.bottom<innerHeight&&x.textContent.trim().length>1&&!x.children.length});const nEl=ns[Math.floor(Math.random()*ns.length)];if(nEl){const t=nEl.textContent;nEl.textContent=hxId();setTimeout(()=>nEl.textContent=t,500)}}}
  if(d>=5&&!elect()&&Math.random()<.004)satSwap()},{passive:true,capture:true});
 /* Wed blink */
 setInterval(()=>{if(off()||document.hidden||day()!==2)return;const n=daily().U[0],im=[...document.querySelectorAll(SEL)].find(i=>i.dataset.pn===n);if(!im)return;const p=RGP.find(q=>q.name===n),src=p&&hfImg(p);if(!hfOk(src))return;over(im,420,k=>lidFrame(src,k),{every:30})},30000);
 /* glitch scheduler */
 const GK={1:['rgb'],2:['rgb'],3:['rgb','tear'],4:['rgb','tear','blocks','frame'],5:['rgb','tear','blocks','frame','mosh']};
 let gNext=Date.now()+15000+Math.random()*20000,gOn=0,cgDone=0;window.hdGT=(c)=>{gNext=0;if(c!=null)cgDone=c};
 setInterval(()=>{if(off()||document.hidden||gOn)return;if(document.querySelector('.hx,.hz,.eye-o,.lk-ov,.arena:not([hidden])'))return;const d=day(),cs=corrSet(),hasC=Object.keys(cs).length>0;if(!(d>=1&&d<6)&&!hasC)return;if(Date.now()<gNext)return;
  const base=40000/grow();gNext=Date.now()+(hasC?base/2:base)*(.7+Math.random()*.6);
  const ims=[...document.querySelectorAll(SEL)].filter(i=>{if(!i.dataset.pn)return false;if(elect()&&(i.closest('#stage')||isCand(i.dataset.pn)&&i.closest('#stage')))return false;const r=i.getBoundingClientRect();return r.width>36&&r.top>40&&r.bottom<innerHeight});if(!ims.length)return;
  const w=ims.flatMap(i=>cs[i.dataset.pn]?[i,i]:[i]),im=w[Math.floor(Math.random()*w.length)],p=RGP.find(q=>q.name===im.dataset.pn),src=p&&hfImg(p);if(!hfOk(src))return;
  const pool=elect()?['rgb']:(GK[Math.max(1,Math.min(5,d))]||['rgb']),kind=pool[Math.floor(Math.random()*pool.length)],oth=hfImg(rgPick(ALL()));
  if(d>=5&&!elect()&&!cgDone&&Math.random()<.35){cgDone=1;im.dataset.cg='1';window.__hdcg=over(im,600000,()=>glitchFrame(src,rgPick(['tear','blocks','rgb']),oth),{every:420,stop:()=>im.dataset.cg!=='1'||off()});return}
  gOn=1;const dur=kind==='frame'?500:200+Math.random()*300,fr=glitchFrame(src,kind,oth);over(im,dur,()=>fr,{every:1e9});setTimeout(()=>gOn=0,dur+50)},1000);
 function satSwap(){const ims=[...document.querySelectorAll(SEL)].filter(i=>{const r=i.getBoundingClientRect();return i.dataset.pn&&r.width>36&&r.top>40&&r.bottom<innerHeight});if(ims.length<2)return;const a=ims[0],b=ims[ims.length-1],sa=a.src,sb=b.src;a.dataset.peek=b.dataset.peek=1;a.src=sb;b.src=sa;setTimeout(()=>{a.src=sa;b.src=sb;delete a.dataset.peek;delete b.dataset.peek},1000)}
}
})();
