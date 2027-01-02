/* title.js — 2.5D parallax title screen (MW-style still life) for the home intro.
   Layers cut from one generated photo: plate (empty table) · folder · main cluster (tablet, radio, rounds, cards, tags).
   Live: tablet cycles character cards · polaroid shows a portrait · lamp flicker · dust · brass glint · film grain. */
(function(){
/* two scenes cut from two generated photos; quads are TL TR BR BL in photo pixels */
const SCN={
 p:{IW:864,IH:1152,src:{plate:'img/title/plate.webp',main:'img/title/main.webp',folder:'img/title/folder.webp'},LAY:{main:[139,125],folder:[0,527]},
  SCR:[[453,437],[772,472],[736,712],[431,656]],POL:[[147,587],[277,603],[207,691],[67,668]],
  CARDS:[[[192,890],[336,854],[413,998],[270,1034]],[[304,850],[451,840],[467,989],[320,999]],[[423,837],[570,856],[521,1000],[374,982]],[[532,851],[675,890],[602,1032],[460,994]]],GL:[262,705,140]},
 l:{IW:1344,IH:756,src:{plate:'img/title/lplate.webp',main:'img/title/lmain.webp',folder:'img/title/lfolder.webp'},LAY:{main:[461,0],folder:[0,334]},
  SCR:[[921,222],[1226,261],[1183,507],[877,445]],POL:[[334,389],[492,396],[442,479],[273,468]],
  CARDS:[[[511,559],[629,539],[688,636],[570,656]],[[597,540],[717,533],[731,632],[611,639]],[[684,538],[804,543],[775,634],[655,629]],[[806,546],[923,571],[848,665],[720,630]]],GL:[660,345,150]}};
const DEPTH={plate:3,folder:7,main:12};                // parallax px (css) at full tilt
const IMG={p:{},l:{}};const ready={};
const pickScene=()=>innerWidth/innerHeight>=1.15?'l':'p';
function load(k){k=k||pickScene();if(ready[k])return ready[k];ready[k]=Promise.all(Object.entries(SCN[k].src).map(([n,u])=>new Promise((ok,no)=>{const i=new Image();i.decoding='async';i.onload=()=>{IMG[k][n]=i;ok()};i.onerror=no;i.src=u})));return ready[k]}
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const quadPt=(q,u,v)=>lerp(lerp(q[0],q[1],u),lerp(q[3],q[2],u),v);
/* projective map unit square → quad (real perspective for a screen seen from the side) */
function homo(q){const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q,dx1=x1-x2,dx2=x3-x2,dy1=y1-y2,dy2=y3-y2,sx=x0-x1+x2-x3,sy=y0-y1+y2-y3,den=dx1*dy2-dx2*dy1;
 const g=(sx*dy2-dx2*sy)/den,h=(dx1*sy-sx*dy1)/den,a=x1-x0+g*x1,b=x3-x0+h*x3,c=x0,d=y1-y0+g*y1,e=y3-y0+h*y3,f=y0;
 return (u,v)=>{const w=g*u+h*v+1;return [(a*u+b*v+c)/w,(d*u+e*v+f)/w]}}
function tri(x,img,s,d){// affine-map triangle s (src px) → d (dst px)
 const [[x0,y0],[x1,y1],[x2,y2]]=s,[[u0,v0],[u1,v1],[u2,v2]]=d,den=x0*(y1-y2)+x1*(y2-y0)+x2*(y0-y1);if(!den)return;
 const a=(u0*(y1-y2)+u1*(y2-y0)+u2*(y0-y1))/den,b=(v0*(y1-y2)+v1*(y2-y0)+v2*(y0-y1))/den,c=(u0*(x2-x1)+u1*(x0-x2)+u2*(x1-x0))/den,dd=(v0*(x2-x1)+v1*(x0-x2)+v2*(x1-x0))/den,e=(u0*(x1*y2-x2*y1)+u1*(x2*y0-x0*y2)+u2*(x0*y1-x1*y0))/den,f=(v0*(x1*y2-x2*y1)+v1*(x2*y0-x0*y2)+v2*(x0*y1-x1*y0))/den;
 const cx=(u0+u1+u2)/3,cy=(v0+v1+v2)/3,gr=(px,py)=>{const dx=px-cx,dy=py-cy,l=Math.hypot(dx,dy)||1;return [px+dx/l*.8,py+dy/l*.8]},P0=gr(u0,v0),P1=gr(u1,v1),P2=gr(u2,v2);
 x.save();x.beginPath();x.moveTo(P0[0],P0[1]);x.lineTo(P1[0],P1[1]);x.lineTo(P2[0],P2[1]);x.closePath();x.clip();x.transform(a,b,c,dd,e,f);x.drawImage(img,0,0);x.restore()}
function warp(x,img,q,N=6){const W=img.width,H=img.height,M=homo(q),qp=(_,u,v)=>M(u,v);// subdivided projective → affine tiles
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const u0=i/N,u1=(i+1)/N,v0=j/N,v1=(j+1)/N,s=[[u0*W,v0*H],[u1*W,v0*H],[u1*W,v1*H],[u0*W,v1*H]],d=[qp(q,u0,v0),qp(q,u1,v0),qp(q,u1,v1),qp(q,u0,v1)];
  /* exact corners: tri() grows only its clip, so neighbouring tiles overlap with identical pixels (no doubled or sheared text) */
  tri(x,img,[s[0],s[1],s[2]],[d[0],d[1],d[2]]);tri(x,img,[s[0],s[2],s[3]],[d[0],d[2],d[3]])}}
/* into how many parts a side has to be cut until no point lies more than a third of a screen point from where it belongs. Eight for everything was far more than a tablet seen almost from the front needs */
function cuts(q,px,max){const M=homo(q);for(let N=1;N<max;N++){let w=0;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=M(i/N,j/N),b=M((i+1)/N,(j+1)/N),c=M((i+.5)/N,(j+.5)/N);w=Math.max(w,Math.hypot((a[0]+b[0])/2-c[0],(a[1]+b[1])/2-c[1]))}if(w*px<.34)return N}return max}
function affine(x,img,q){const [a,b,,d]=q,w=img.width,h=img.height;x.save();x.transform((b[0]-a[0])/w,(b[1]-a[1])/w,(d[0]-a[0])/h,(d[1]-a[1])/h,a[0],a[1]);x.drawImage(img,0,0);x.restore()}
/* night sight: one brightness gives one colour, so it is worked out 256 times and not once for every point; the grain comes from a list of its own */
const NVL=new Float32Array(256);for(let i=0;i<256;i++)NVL[i]=255*Math.pow(Math.max(0,i-12)/243,.92)*1.04;const NVN=new Float32Array(4093);for(let i=0;i<4093;i++)NVN[i]=(Math.random()-.5)*7;
/* colour work done per pixel: iOS Safari ignores CanvasRenderingContext2D.filter */
function tone(img,w,h,mode,yb=.18){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
 const r=Math.max(w/img.naturalWidth,h/img.naturalHeight),dw=img.naturalWidth*r,dh=img.naturalHeight*r;g.drawImage(img,(w-dw)/2,(h-dh)*yb,dw,dh);
 let d;try{d=g.getImageData(0,0,w,h)}catch(e){return c}const a=d.data;
 if(mode==='nv'){let n=Math.random()*4093|0;for(let i=0;i<a.length;i+=4){const v=NVL[(a[i]*77+a[i+1]*150+a[i+2]*29)>>8]+NVN[n];if(++n===4093)n=0;/* a clamped list: below 0 and over 255 are cut off by themselves */a[i]=v*.56;a[i+1]=v*.97+6;a[i+2]=v*.5}g.putImageData(d,0,0);return c}
 for(let i=0;i<a.length;i+=4){let R=a[i],G=a[i+1],B=a[i+2];const L=.299*R+.587*G+.114*B;
  if(mode==='sepia'){const s=.35;R=R*(1-s)+(L*1.07)*s;G=G*(1-s)+(L*.95)*s;B=B*(1-s)+(L*.78)*s;a[i]=R;a[i+1]=G;a[i+2]=B}
  else if(mode==='grade'){const k=.4;R=L+(R-L)*k;G=L+(G-L)*k;B=L+(B-L)*k;a[i]=Math.min(255,R*.86+10);a[i+1]=G*.82+5;a[i+2]=B*.72}
  else if(mode==='lift'){a[i]=Math.min(255,R*2.2-20);a[i+1]=Math.min(255,G*2.2-20);a[i+2]=Math.min(255,B*2.2-20)}}
 g.putImageData(d,0,0);return c}
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function css(){if(document.getElementById('ttCss'))return;const s=document.createElement('style');s.id='ttCss';s.textContent=`
#hmIntro.tt{background:#070605}#hmIntro.tt>*:not(.tt-ui):not(canvas){display:none!important}
#hmIntro .tt-cv{position:absolute;inset:0;width:100%;height:100%;display:block}
#hmIntro .tt-ui{position:absolute;inset:0;pointer-events:none;color:#f1efe9;font-family:"Oswald","Kanit",system-ui,sans-serif}
.tt-logo{position:absolute;left:50%;top:var(--lt,12%);transform:translateX(-50%);text-align:center;white-space:nowrap;filter:drop-shadow(0 6px 24px #000c)}
.tt-logo small{display:block;font-weight:700;font-size:clamp(18px,5vw,30px);letter-spacing:.02em;line-height:1}
.tt-logo b{display:flex;align-items:stretch;justify-content:center;gap:.14em;font-weight:700;font-size:clamp(44px,13.5vw,140px);line-height:.86;letter-spacing:.01em;margin:.08em 0 .1em}
.tt-logo b i{font-style:normal}.tt-logo b em{font-style:normal;background:#f2a93b;color:#120d06;padding:0 .08em;line-height:.86}
.tt-logo b,.tt-logo small{-webkit-mask-image:var(--grit);mask-image:var(--grit);-webkit-mask-size:220px;mask-size:220px}
.tt-ui.land .tt-logo b{font-size:clamp(48px,14vh,130px)}.tt-ui.land .tt-logo small{font-size:clamp(16px,3.6vh,28px)}.tt-logo span{display:block;font-family:"Kanit",system-ui,sans-serif;font-weight:500;font-size:clamp(10px,2.7vw,15px);letter-spacing:.62em;margin-right:-.62em;opacity:.92}
.tt-go{position:absolute;left:0;right:0;top:var(--gt,44%);text-align:center;font-family:"Kanit",system-ui,sans-serif;font-size:clamp(15px,4.2vw,20px);letter-spacing:.08em;text-shadow:0 2px 12px #000}
.tt-go i{font-style:normal;opacity:.75;margin:0 .7em;font-size:.8em}
.tt-top{position:absolute;top:calc(14px + env(safe-area-inset-top));left:16px;font-family:"Kanit",system-ui,sans-serif;font-size:11px;letter-spacing:.08em;opacity:.7}
.tt-ft{position:absolute;left:0;right:0;bottom:calc(10px + env(safe-area-inset-bottom));text-align:center;font-family:"Kanit",system-ui,sans-serif;font-size:10px;opacity:.45}
@media (prefers-reduced-motion:reduce){.tt-go{animation:none}}}`;document.head.appendChild(s)}
function grit(){const c=document.createElement('canvas');c.width=c.height=220;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,220,220);
 for(let i=0;i<1400;i++){g.fillStyle=`rgba(0,0,0,${Math.random()*0.55})`;const r=Math.random()*1.6+0.3;g.beginPath();g.arc(Math.random()*220,Math.random()*220,r,0,6.3);g.fill()}
 for(let i=0;i<26;i++){g.strokeStyle=`rgba(0,0,0,${0.25+Math.random()*0.3})`;g.lineWidth=Math.random()*1.2+0.3;g.beginPath();const x0=Math.random()*220,y0=Math.random()*220;g.moveTo(x0,y0);g.lineTo(x0+(Math.random()-.5)*60,y0+(Math.random()-.5)*20);g.stroke()}
 return c.toDataURL()}

function mount(I,opts){if(!I||I.dataset.tt)return false;I.dataset.tt=1;css();I.classList.add('tt');const k=pickScene();load(k).then(()=>start(I,opts||{},k)).catch(()=>{I.dataset.tt='';opts&&opts.fallback&&opts.fallback()});return true}

let held=false,wake=null;const NVQ=[],TQ=[];
const TMP=document.createElement('canvas'),TX=TMP.getContext('2d');
function blendWarp(x,img,q,N,op){const M=x.getTransform(),cw=x.canvas.width,ch=x.canvas.height;if(TMP.width!==cw||TMP.height!==ch){TMP.width=cw;TMP.height=ch}
 const P=q.map(([a,b])=>[M.a*a+M.c*b+M.e,M.b*a+M.d*b+M.f]),x0=Math.max(0,Math.floor(Math.min(...P.map(p=>p[0])))-2),y0=Math.max(0,Math.floor(Math.min(...P.map(p=>p[1])))-2),x1=Math.min(cw,Math.ceil(Math.max(...P.map(p=>p[0])))+2),y1=Math.min(ch,Math.ceil(Math.max(...P.map(p=>p[1])))+2);if(x1<=x0||y1<=y0)return;
 TX.setTransform(1,0,0,1,0,0);TX.clearRect(x0,y0,x1-x0,y1-y0);TX.setTransform(M);if(N===0)affine(TX,img,q);else warp(TX,img,q,N);x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation=op;x.drawImage(TMP,x0,y0,x1-x0,y1-y0,x0,y0,x1-x0,y1-y0);x.restore()}
function start(I,o,K){if(!I.isConnected)return;let sc_=SCN[K],G=IMG[K];let {IW,IH,LAY,SCR,POL}=sc_;I.classList.add('tt');
 const cv=document.createElement('canvas');cv.className='tt-cv';I.appendChild(cv);const x=cv.getContext('2d');
 const ui=document.createElement('div');ui.className='tt-ui';ui.innerHTML=`<div class="tt-top">${E(o.top||'')}</div><div class="tt-logo"><b><i>PCM</i><em>GAME</em></b><span>For PCM, by PCM</span></div><div class="tt-go"><i>▷</i>แตะเพื่อเริ่ม<i>◁</i></div><div class="tt-ft">© 2026 PCM 49 · โปรเจกต์ของรุ่น</div>`;I.appendChild(ui);
 try{ui.querySelector('.tt-logo').style.setProperty('--grit',`url(${grit()})`)}catch(e){}
 /* data */
 /* real PCM49 photos only: no secret / variant characters (their portraits are generated art), no PCM50 */
 const FO=(typeof FAM_OF!=='undefined'?FAM_OF:window.FAM_OF)||{};
 const real=p=>!!p&&!!p.img&&['จ','ง','ญ'].includes(p.cat)&&!p.secret&&!p.cxS&&!p.farmS&&!p.superS&&!p.npc&&!p.codeOnly&&!(FO[p.name]&&FO[p.name]!==p.name)&&/^img\/(p|s|sd)\d/.test(p.img);
 let people=[];try{people=(typeof PEOPLE!=='undefined'?PEOPLE:(window.PEOPLE||[])).filter(p=>real(p)&&p.s)}catch(e){}
 let all=[];try{all=(typeof ALLP==='function'?ALLP():people)}catch(e){all=people}
 o.photos=all.filter(p=>real(p)||(p&&p.cat==='β'&&/p49f\//.test(p.img||''))).map(p=>p.img);
 const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 people=shuf(people);const photos=shuf((o.photos||[]).filter(Boolean));

 /* the photos lie small in the picture. Where a card is not wider than the small version of a photo, the small one is fetched (7 KB and not 30 to 90) */
 const small=()=>S*dpr<=1.75,thumb=u=>small()&&/^img\/(p|s|sd)\d[^/]*\.jpg/.test(u)?u.replace(/^img\//,'img/t/').replace(/\?.*/,''):u;
 const cache={};const pic=u=>{if(!u)return null;if(cache[u])return cache[u].complete&&cache[u].naturalWidth?cache[u]:null;const i=new Image(),w=thumb(u);i.decoding='async';if(w!==u)i.onerror=()=>{i.onerror=null;i.src=u};i.src=w;cache[u]=i;return null};
 const call=p=>{try{return (typeof DZ!=='undefined'&&DZ.call&&DZ.call(p))||''}catch(e){return ''}};
 /* screen + polaroid offscreen */
 const SW=420,SH=300,SR=3,sc=document.createElement('canvas');sc.width=SW*SR;sc.height=SH*SR;const s=sc.getContext('2d');
 const pc=document.createElement('canvas');pc.width=240;pc.height=300;const pg=pc.getContext('2d');
 const grain=document.createElement('canvas');grain.width=grain.height=192;{const g=grain.getContext('2d'),d=g.createImageData(192,192);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0)}
 const dust=[];for(let i=0;i<60;i++)dust.push({x:Math.random(),y:Math.random(),z:0.3+Math.random(),p:Math.random()*6.3});
 let ci=0,cT=0,pi=0,pT=-99;
 const SNM=['ACA','MUS','MIL','SOC','WRK'];
 function drawScreen(t){const p=people.length?people[ci%people.length]:null,age=t-cT;s.setTransform(SR,0,0,SR,0,0);
  s.fillStyle='#04070a';s.fillRect(0,0,SW,SH);if(!p)return;
  const on=Math.min(1,age/0.18),flick=age<0.18?(Math.random()<0.5?0.4:1):1;s.globalAlpha=on*flick;
  const im=pic(p.img);
  s.fillStyle='rgba(159,211,106,.08)';s.fillRect(0,0,SW,SH);
  if(im){if(!p._nv){p._nv=tone(im,450,570,'nv');NVQ.push(p);while(NVQ.length>4){const q=NVQ.shift();if(q._nv){q._nv.width=q._nv.height=0;delete q._nv}}};s.drawImage(p._nv,18,18,150,190)}
  s.strokeStyle='rgba(159,211,106,.75)';s.lineWidth=2;s.strokeRect(18,18,150,190);
  s.fillStyle='#b6ea86';s.font='700 30px "Oswald",system-ui,sans-serif';s.textBaseline='top';s.fillText((call(p)||'—').toUpperCase().slice(0,12),184,20);
  s.font='500 18px "Kanit",system-ui,sans-serif';s.fillStyle='rgba(182,234,134,.8)';s.fillText(String(p.name||'').split(' ')[0],184,56);
  (p.s||[]).slice(0,5).forEach((v,k)=>{const y=96+k*22,w=Math.max(0,Math.min(1,v/5));s.fillStyle='rgba(182,234,134,.8)';s.font='700 14px ui-monospace,Menlo,monospace';s.fillText(SNM[k],184,y-3);s.fillStyle='rgba(159,211,106,.18)';s.fillRect(224,y,170,10);s.fillStyle='#9fd36a';s.fillRect(224,y,170*Math.min(1,w*Math.min(1,age/0.6)),10)});
  s.font='700 14px ui-monospace,Menlo,monospace';s.fillStyle='rgba(182,234,134,.75)';s.fillText(`PCM-49 · FILE ${String((ci%people.length)+1).padStart(2,'0')}/${people.length}`,18,222);
  s.fillText('● LINK',SW-86,222);s.fillStyle='rgba(159,211,106,.05)';s.fillRect(0,(t*90)%SH,SW,26);
  s.globalAlpha=1;s.setTransform(1,0,0,1,0,0);s.fillStyle='rgba(0,0,0,.09)';for(let y=0;y<SH*SR;y+=SR*3)s.fillRect(0,y,SW*SR,SR)}
 function drawPol(t){pg.fillStyle='#d9d4c7';pg.fillRect(0,0,240,300);const u=photos.length?photos[pi%photos.length]:null,im=pic(u);
  const pu=photos.length>1?photos[(pi-1+photos.length)%photos.length]:null;if(pu&&TONE[pu]&&t-pT<1.2)pg.drawImage(TONE[pu],0,0);
  if(im){const tc=TONE[u]||(TONE[u]=tone(im,240,300,'sepia',.12),TQ.push(u),TQ.length>4&&(()=>{const k=TQ.shift();if(TONE[k]&&k!==u){TONE[k].width=TONE[k].height=0;delete TONE[k]}})(),TONE[u]);pg.globalAlpha=Math.min(1,(t-pT)/1.2);pg.drawImage(tc,0,0);pg.globalAlpha=1}}
 const TONE={};
 /* layout */
 let W=0,H=0,dpr=1,S=1,OX=0,OY=0;
 function size(){dpr=Math.min(o.dpr||2,window.devicePixelRatio||1);W=I.clientWidth||innerWidth;H=I.clientHeight||innerHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
  if(K==='l'){S=Math.max(W/IW,H/IH)*1.04;OX=(W-IW*S)/2;OY=(H-IH*S)*0.55}else{S=Math.min(W/IW*1.07,(H*0.9)/IH);if(W/H>0.9)S=Math.min(H/IH*1.02,W/IW);OX=(W-IW*S)/2;OY=H-IH*S+Math.min(40,H*0.03)}
  const top=K==='l'?6:Math.max(6,(OY+IH*S*0.12)/H*100-26);ui.querySelector('.tt-logo').style.setProperty('--lt',(K==='l'?5:Math.max(7,Math.min(top,14)))+'%');ui.classList.toggle('land',K==='l');const lg=ui.querySelector('.tt-logo').getBoundingClientRect(),gt=K==='l'?lg.bottom+H*0.03:Math.max(lg.bottom+H*0.04,Math.min(OY+IH*S*0.3,lg.bottom+H*0.12));ui.querySelector('.tt-go').style.top=gt+'px'}
 size();const ro=()=>{const k=pickScene();if(k!==K){load(k).then(()=>{K=k;sc_=SCN[K];G=IMG[K];({IW,IH,LAY,SCR,POL}=sc_);cardL=null;buildCards();size()})}else size()};addEventListener('resize',ro);
 /* table cards: character cards printed onto the 4 blank cards, kept under chain/tags/borders via the photo's own darkness */
 let cardL=null;
 function cardArt(p){const c=document.createElement('canvas');c.width=250;c.height=350;const g=c.getContext('2d'),im=pic(p.img);
  g.fillStyle='#0d0f12';g.fillRect(0,0,250,350);if(im)g.drawImage(tone(im,226,250,'grade',.15),12,12)
  const ov=(p.ov||0),col=ov>=4?'#c9a14a':ov>=3?'#a9afb8':'#a77a52';g.strokeStyle=col;g.lineWidth=3;g.strokeRect(12,12,226,250);
  g.fillStyle=col;g.fillRect(12,270,226,40);g.fillStyle='#0d0f12';g.font='700 26px "Oswald",system-ui,sans-serif';g.textBaseline='middle';g.fillText((call(p)||'—').toUpperCase().slice(0,13),22,291);
  g.fillStyle=col;g.font='600 13px ui-monospace,Menlo,monospace';g.fillText('PCM-49',22,330);g.textAlign='right';g.fillText('★'.repeat(Math.max(1,Math.min(5,Math.round(ov)))),228,330);return c}
 function buildCards(){const pick=people.slice(-4);if(pick.length<4)return;const ims=pick.map(p=>pic(p.img));if(ims.some(i=>!i)){setTimeout(buildCards,250);return}
  const M=G.main,[lx,ly]=LAY.main,cw=M.width,ch=M.height,c=document.createElement('canvas');c.width=cw;c.height=ch;const g=c.getContext('2d');
  sc_.CARDS.forEach((q,i)=>{const qq=q.map(([a,b])=>[a-lx,b-ly]);const inner=[quadPt(qq,0.035,0.03),quadPt(qq,0.965,0.03),quadPt(qq,0.965,0.97),quadPt(qq,0.035,0.97)];affine(g,cardArt(pick[i]),inner)});
  {const gr=g.createLinearGradient(0,0,cw,ch*.4);gr.addColorStop(0,'rgba(40,22,8,0)');gr.addColorStop(1,'rgba(10,6,3,.42)');g.globalCompositeOperation='source-atop';g.fillStyle=gr;g.fillRect(0,0,cw,ch);g.fillStyle='rgba(255,170,90,.07)';g.fillRect(0,0,cw,ch);g.globalCompositeOperation='source-over'}
  {const tx=document.createElement('canvas');tx.width=cw;tx.height=ch;const tg=tx.getContext('2d');tg.drawImage(M,0,0);try{const dd=tg.getImageData(0,0,cw,ch),aa=dd.data;for(let i=0;i<aa.length;i+=4){aa[i]=Math.min(255,aa[i]*2.3-18);aa[i+1]=Math.min(255,aa[i+1]*2.3-18);aa[i+2]=Math.min(255,aa[i+2]*2.3-18)}tg.putImageData(dd,0,0)}catch(e){}tg.globalCompositeOperation='destination-in';tg.drawImage(c,0,0);g.globalCompositeOperation='soft-light';g.globalAlpha=.55;g.drawImage(tx,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  const m=document.createElement('canvas');m.width=cw;m.height=ch;const mg=m.getContext('2d');mg.drawImage(M,0,0);const d=mg.getImageData(0,0,cw,ch),a=d.data;
  for(let i=0;i<a.length;i+=4){const l=(a[i]+a[i+1]+a[i+2])/3;const v=Math.max(0,Math.min(1,(78-l)/26))*(a[i+3]/255);a[i]=a[i+1]=a[i+2]=0;a[i+3]=v*255}mg.putImageData(d,0,0);
  g.globalCompositeOperation='destination-in';g.drawImage(m,0,0);g.globalCompositeOperation='source-over';
  const sh=document.createElement('canvas');sh.width=cw;sh.height=ch;const s2=sh.getContext('2d');s2.globalAlpha=0.94;s2.drawImage(c,0,0);cardL=sh}
 people.slice(-4).forEach(p=>pic(p.img));setTimeout(buildCards,60);
 /* tilt / pointer */
 let tx=0,ty=0,gx=0,gy=0;const ori=e=>{if(e.gamma==null)return;tx=Math.max(-1,Math.min(1,e.gamma/25));ty=Math.max(-1,Math.min(1,(e.beta-45)/25))};
 const mv=e=>{tx=(e.clientX/W-0.5)*2;ty=(e.clientY/H-0.5)*2};addEventListener('deviceorientation',ori);I.addEventListener('pointermove',mv);
 const t0=performance.now();let raf,last=t0,slow=0;
 const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let cutK='',cutN=8;let lastDraw=0;function frame(now){if(!I.isConnected){stop();return}if(held&&lastDraw){raf=0;return}raf=requestAnimationFrame(frame);if(o.fps&&now-lastDraw<1000/o.fps-2)return;lastDraw=now;const t=(now-t0)/1000,dt=Math.min(.05,(now-last)/1000);last=now;
  if(dt>0.04)slow++;else slow=Math.max(0,slow-1);
  if(t-cT>3.6||cT===0&&t>0.6){if(cT)ci++;cT=t;pic(people[(ci+1)%Math.max(1,people.length)]?.img)}
  if(t-pT>7){const nx=photos[(pi+1)%Math.max(1,photos.length)];if(!photos.length||pic(nx)){pi++;pT=t;pic(photos[(pi+1)%Math.max(1,photos.length)])}}
  const ix=RM?0:Math.sin(t*0.21)*0.45+Math.sin(t*0.07)*0.25,iy=RM?0:Math.sin(t*0.16+1)*0.35;gx+=((tx||0)*0.8+ix-gx)*Math.min(1,dt*2.2);gy+=((ty||0)*0.6+iy-gy)*Math.min(1,dt*2.2);
  const push=RM?1:1+0.018*(0.5-0.5*Math.cos(t*2*Math.PI/26));
  x.setTransform(dpr,0,0,dpr,0,0);x.fillStyle='#070605';x.fillRect(0,0,W,H);
  const cx=W/2,cy=OY+IH*S*0.62;x.translate(cx,cy);x.scale(push,push);x.translate(-cx,-cy);
  const L=(img,ox,oy,d)=>{const px=OX+(ox*S)-gx*d,py=OY+(oy*S)-gy*d*0.6;x.drawImage(img,px,py,img.width*S,img.height*S);return [px,py]};
  /* plate, slightly oversized so edges never show */
  const ps=1.03,pw=IW*S*ps,ph=IH*S*ps;x.drawImage(G.plate,OX-(pw-IW*S)/2-gx*DEPTH.plate,OY-(ph-IH*S)*0.7-gy*DEPTH.plate*0.6,pw,ph);
  /* blend plate top into darkness + side fades on wide screens */
  let g=x.createLinearGradient(0,Math.max(OY,0)-2,0,Math.max(OY,0)+IH*S*0.3);if(OY>0){g.addColorStop(0,'#070605');g.addColorStop(1,'rgba(7,6,5,0)');x.fillStyle=g;x.fillRect(0,OY-H,W,H+IH*S*0.3+2)}
  if(OX>0){for(const side of [0,1]){const gg=x.createLinearGradient(side?OX+IW*S-200:OX,0,side?OX+IW*S:OX+200,0);gg.addColorStop(side?0:1,'rgba(7,6,5,0)');gg.addColorStop(side?1:0,'#070605');x.fillStyle=gg;x.fillRect(side?OX+IW*S-200:0,0,side?W:OX+200,H)}}
  /* folder layer + polaroid */
  const [fx,fy]=L(G.folder,...LAY.folder,DEPTH.folder);drawPol(t);const fdx=fx-OX-LAY.folder[0]*S,fdy=fy-OY-LAY.folder[1]*S;
  const inner=[quadPt(POL,0.075,0.07),quadPt(POL,0.925,0.07),quadPt(POL,0.925,0.8),quadPt(POL,0.075,0.8)].map(([a,b])=>[OX+a*S+fdx,OY+b*S+fdy]);
  blendWarp(x,pc,inner,0,'multiply');
  /* main layer + tablet screen (emissive) */
  const [mx,my]=L(G.main,...LAY.main,DEPTH.main),mdx=mx-OX-LAY.main[0]*S,mdy=my-OY-LAY.main[1]*S;if(cardL)x.drawImage(cardL,mx,my,G.main.width*S,G.main.height*S);drawScreen(t);
  const sq=SCR.map(([a,b])=>[OX+a*S+mdx,OY+b*S+mdy]);if(cutK!==S*dpr+K){cutK=S*dpr+K;cutN=cuts(sq,dpr,8)}blendWarp(x,sc,sq,slow>20?Math.min(4,cutN):cutN,'screen');
  /* glass: off-axis dimming toward the far edge, a lamp reflection and a sheen that slide with the camera */
  {const M2=homo(sq),gq=(u,v)=>M2(u,v);x.save();x.beginPath();const ed=[[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>gq(u,v));x.moveTo(...ed[0]);ed.slice(1).forEach(p=>x.lineTo(...p));x.closePath();x.clip();
   const a=gq(0,.5),b=gq(1,.5);let gg=x.createLinearGradient(a[0],a[1],b[0],b[1]);gg.addColorStop(0,'rgba(0,0,0,0)');gg.addColorStop(.7,'rgba(0,0,0,.10)');gg.addColorStop(1,'rgba(10,20,40,.32)');x.fillStyle=gg;x.fillRect(0,0,W,H);
   const t0=gq(.5,0),t1=gq(.5,1);gg=x.createLinearGradient(t0[0],t0[1],t1[0],t1[1]);gg.addColorStop(0,'rgba(0,0,0,.18)');gg.addColorStop(.15,'rgba(0,0,0,0)');gg.addColorStop(.85,'rgba(0,0,0,0)');gg.addColorStop(1,'rgba(0,0,0,.22)');x.fillStyle=gg;x.fillRect(0,0,W,H);
   const sh=.18+gx*.12,s0=gq(sh,0),s1=gq(sh+.32,1);gg=x.createLinearGradient(s0[0],s0[1],s1[0],s1[1]);gg.addColorStop(0,'rgba(255,255,255,0)');gg.addColorStop(.45,'rgba(255,240,220,.07)');gg.addColorStop(.55,'rgba(255,240,220,.035)');gg.addColorStop(1,'rgba(255,255,255,0)');x.globalCompositeOperation='screen';x.fillStyle=gg;x.fillRect(0,0,W,H);
   const lp=gq(.14-gx*.05,.12+gy*.04),lr=IW*S*.07;gg=x.createRadialGradient(lp[0],lp[1],0,lp[0],lp[1],lr);gg.addColorStop(0,'rgba(255,214,160,.22)');gg.addColorStop(1,'rgba(255,214,160,0)');x.fillStyle=gg;x.fillRect(lp[0]-lr,lp[1]-lr,lr*2,lr*2);
   x.globalCompositeOperation='source-over';x.restore()}
  /* screen glow spill on the frame */
  const sc0=quadPt(sq,0.5,0.5);g=x.createRadialGradient(sc0[0],sc0[1],10,sc0[0],sc0[1],IW*S*0.42);g.addColorStop(0,'rgba(159,211,106,.10)');g.addColorStop(1,'rgba(159,211,106,0)');x.fillStyle=g;x.fillRect(sc0[0]-IW*S*0.5,sc0[1]-IW*S*0.5,IW*S,IW*S);
  /* brass glint sweeping across the rounds */
  const gp=(t*0.35)%1.6;if(gp<1){const bx=OX+(sc_.GL[0]+gp*sc_.GL[2])*S+mdx,by=OY+sc_.GL[1]*S+mdy;g=x.createRadialGradient(bx,by,0,bx,by,26*S);g.addColorStop(0,'rgba(255,225,160,.55)');g.addColorStop(1,'rgba(255,225,160,0)');x.globalCompositeOperation='lighter';x.fillStyle=g;x.fillRect(bx-30*S,by-30*S,60*S,60*S);x.globalCompositeOperation='source-over'}
  x.setTransform(dpr,0,0,dpr,0,0);
  /* lamp: warm key light from the upper left with a faint flicker */
  const fl=RM?0.5:0.5+0.25*Math.sin(t*7.3)*Math.sin(t*2.1)+(Math.random()<0.012?-0.35:0);
  g=x.createRadialGradient(OX+IW*S*0.05,OY+IH*S*0.12,10,OX+IW*S*0.05,OY+IH*S*0.12,IW*S*1.1);g.addColorStop(0,`rgba(255,190,120,${0.10+0.05*fl})`);g.addColorStop(1,'rgba(255,190,120,0)');x.globalCompositeOperation='lighter';x.fillStyle=g;x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over';
  /* dust in the light */
  if(!RM)dust.forEach(d=>{d.y-=dt*0.012*d.z;if(d.y<0)d.y=1;const px=(d.x*W+Math.sin(t*0.3+d.p)*14-gx*d.z*6),py=d.y*H;const a=0.10+0.10*Math.sin(t+d.p);x.fillStyle=`rgba(255,226,180,${a*d.z})`;x.fillRect(px,py,1.6*d.z,1.6*d.z)});
  /* vignette + grain */
  g=x.createRadialGradient(W/2,H*0.55,Math.min(W,H)*0.3,W/2,H*0.55,Math.max(W,H)*0.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.72)');x.fillStyle=g;x.fillRect(0,0,W,H);
  if(!RM&&slow<20){x.globalAlpha=0.05;x.globalCompositeOperation='overlay';const ox=Math.random()*192,oy=Math.random()*192;const pat=x.createPattern(grain,'repeat');x.translate(-ox,-oy);x.fillStyle=pat;x.fillRect(ox,oy,W,H);x.setTransform(dpr,0,0,dpr,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1}
 }
 function stop(){cancelAnimationFrame(raf);removeEventListener('resize',ro);removeEventListener('deviceorientation',ori);
  /* iOS caps total canvas memory per page: free everything the title used so later screens (the arena) can draw */
  try{[cv,TMP,sc,pc,cardL].forEach(c=>{if(c){c.width=c.height=0}});cardL=null;NVQ.forEach(q=>{if(q._nv){q._nv.width=q._nv.height=0;delete q._nv}});NVQ.length=0;Object.keys(TONE).forEach(k=>{TONE[k].width=TONE[k].height=0;delete TONE[k]});TQ.length=0}catch(e){}}
 /* covered by another picture: the last frame stays, nothing is drawn until it can be seen again */wake=()=>{if(!raf&&I.isConnected){last=performance.now();raf=requestAnimationFrame(frame)}};
 raf=requestAnimationFrame(frame);people.slice(0,2).forEach(p=>pic(p.img));photos.slice(0,2).forEach(pic)}
window.G49TITLE={mount,load,hold(x){held=!!x;if(!held&&wake)wake()},get held(){return held}};
try{load()}catch(e){}
})();
