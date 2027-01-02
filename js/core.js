
var NET_RNG=null,NET_QR=null;
function hxN(){try{return PEOPLE.filter(p=>!p.npc).length}catch(e){return 58}}function hxId(){return '#'+(hxN()+1)}function hxOrd(n){const t=n%100;return n+(t>=11&&t<=13?'TH':['TH','ST','ND','RD'][n%10]||'TH')}

const JO=["หฤษฎ์ คงคาหลวง", "กัญจน์ กลินวิทยา", "ภารุจ ตั้งเทียนทอง", "พีรภาพ เข็มทอง", "ปณิกต์ เกียรติยุทธชาติ", "พรหมพิริยะ อัครเศรษฐโชติ", "ภูมิ แสงทอง", "ภูดิศ แก้วภักดี", "ยศกร ชวรัตนานันท์"];
const LABELS=["Academic","Muscle","Military","Social","Workskill"];
/* name, stats, optional custom pros/cons text: {pros:[...], cons:[...]} */
const PEOPLE=[
 ["ภารุจ ตั้งเทียนทอง",[1,3,2,2,1],{pros:["ว่ายน้ำเก่ง"],cons:["พูดไม่รู้เรื่อง ไม่ทำงาน ไม่สนใจการงาน คุยกับอาจารย์ไม่ได้ สึมระหว่างฝึก ขี้โม้ โม้ในสิ่งที่ไม่ควร ไม่ระอายใจ ไม่รับผิดชอบวอร์ดเวิร์ค ท่าทหารไม่ถูก ตีหน้ามึน"]}],
 ["ศิวัจน์ วัฒนะศรีพงษ์",[4,3.5,4,4.5,4],{pros:["เรียนเก่ง คุยง่าย ทำงานด้วยสนุก"],cons:["ติดเมีย"]}],
 ["สิรภพ อัฒพันธ์",[2.5,3,3.5,4,4],{pros:["ทำงานด้วยง่าย"],cons:["ไม่ทราบ"]}],
 ["คุณานนท์ เริงทรง",[3.8,2.7,4,3.8,4.4],{pros:["คุยง่าย อยู่เป็น ทำงานดี"],cons:["ไม่เหมาะกับร้อย 4"]}],
 ["ปวีร์ วิลาศชัยเจริญ",[4.8,2.5,3,2,2],{pros:["เก่ง","มุสลิม"],cons:["กินหมูไม่ได้"]}],
 ["ยศกร ชวรัตนานันท์",[3,3.6,3.5,4.5,4],{pros:["คุยงาน เป็นกันเอง เพื่อนเยอะ"],cons:["ติดผู้หญิง","เป็นได้แค่พี่น้อง"]}],
 ["จุฑาภัทร ดวงจินดา",[4.5,4,4,3,4],{pros:["เก่ง นักเรียนของนอเวร"],cons:["ติดปากจู๋ ชอบกระโดดตอนตื่นเต้น"]}],
 ["พีรณัฐ เดชสุทธาชีพ",[3,4.8,4.5,4.8,4.7],{pros:["เลือกไปเหอะ ทำงานทหารดี"],cons:["นอนเยอะ"]}],
 ["พีรภาพ เข็มทอง",[5,3.5,3.9,3,3.3],{pros:["เก่งจัด"],cons:["จำแล้วลืมยาก"]}],
 ["ปณิกต์ เกียรติยุทธชาติ",[4,2.5,3,2,3.7],{pros:["ทำงานเยอะน่าจะรู้งาน"],cons:["เรื่องทหารอาจจะไม่ งานหนักจะเริ่มสึม คุยไม่รู้เรื่อง"]}],
 ["พรหมพิริยะ อัครเศรษฐโชติ",[4.6,2,1.5,3.5,3],{pros:["เรียนเก่ง ทำงานได้งาน"],cons:["ขี้วีน ท.ทหารอาจจะยัง"]}],
 ["กัญจน์ กลินวิทยา",[2,3,2,3,3],{pros:["ทำงานเก่ง"],cons:["แล้วแต่อารมณ์ เรื่องทหารไม่แน่ใจ"]}],
 ["ฐิรกร เณรยอด",[4,4.1,3.6,4.2,3.7],{pros:["เก่งอยู่ คุยด้วยทำงานด้วยง่าย"],cons:["ยังไม่ทราบตอนนี้"]}],
 ["โชติพัฒน์ ศยามพรรณราย",[4.2,3.5,4,3.5,3.6],{pros:["เรียนเก่ง ทำงานได้"],cons:["เอาแต่ใจหน่อยๆ"]}],
 ["ณดณ บุญบุตตะ",[3.8,4.6,4,3,3.3],{pros:["หล่อ เท่ เรียนดีขึ้นเรื่อยๆ"],cons:["ติดหล่อนะช่วงนี้ ไม่รู้ได้งานไหม"]}],
 ["พร้อม สุขกิจบำรุง",[4.2,4.8,5,4.2,4],{pros:["เลือกไปๆ จาก นตท. สู่ นพท."],cons:["ฝึกโหดนะคนนี้"]}],
 ["ภูมิพัฒน์ จิตการค้า",[5,3.6,3.8,4,4],{pros:["คนขาวแห่ง 49 เรียนเก่ง ขยัน"],cons:["ไม่รู้ทำงานดีไหม"]}],
 ["ภูมิ แสงทอง",[3.6,3.7,4.2,3,4],{pros:["ขยันจัด ตู้งานมาก"],cons:["ติดมึนเวลาถูกเร่ง"]}],
 ["รุ่งรดิศ บุญพงษ์",[3.7,4.5,3.5,3,3.5],{pros:["เคนโป","จมูกโด่ง"],cons:["ติดแอ๊คนะเคนโป เวรเยิน"]}],
 ["วิศเวศ ตรีวิกรม",[2,3,5,3.6,2.5],{pros:["มีความคิดสร้างสรรค์ ผู้ริเริ่มสิ่งใหม่ๆ"],cons:["ติดเบียวทหารไปขนาดนึง"]}],
 ["อิทธิพัทธ์ ธีราวัฒนานนท์",[4,4,4.5,3.5,3.7],{pros:["เป็นงานเป็นการ คุยง่าย ทำงานด้วยดี"],cons:["ขี้เล่น"]}],
 ["ภูดิศ แก้วภักดี",[4,3.7,4,4,4.2],{pros:["คุยด้วยง่าย ประสานงานเก่ง"],cons:["ไม่ทราบ"]}],
 ["หฤษฎ์ คงคาหลวง",[3,3.6,4,4.2,3.8],{pros:["คุยเล่นเก่ง"],cons:["ขี้โม้"]}],
].map(([name,s,notes],i)=>({i,name,s,notes:notes||{},cat:JO.includes(name)?'จ':'ง',img:`img/p${String(i+1).padStart(2,'0')}.jpg?v=3`,ov:Math.round(s.reduce((a,b)=>a+b,0)/5*100)/100}));

const gradeO=x=>Math.round(x*10)/10>=10?'∞':Math.round(x*10)/10>=5?'S+':grade(x);
const grade=x=>{const v=Math.round(x*10)/10;return v>=10?'Ω':v>=5?'S':v>=4?'A':v>=3.5?'B':v>=3?'C':v>=2?'D':'E'};

/* ---------- themes ---------- */
const THEMES={
  pink:  {name:'Pink-gold',c:['#c9577e','#e9a0a4','#f6d3b4','#ffe8aa','#b8325f'],ink:'#3a1420',ring:'#4a2a22',accent:'#b3123a',fill:'rgba(214,40,60,.55)',fs:'#c0182f',page:'#f1e2dc',frame:'#fff8ee',nameInk:'#fff',panel:'rgba(255,248,238,.62)'},
  sunset:{name:'Sunset',c:['#6b2fa0','#e0607e','#ffb470','#ffe6a3','#3d1a6e'],ink:'#2b0f3a',ring:'#2b0f3a',accent:'#c2185b',fill:'rgba(194,24,91,.5)',fs:'#c2185b',page:'#f3e3ea',frame:'#fff4ea',nameInk:'#fff',panel:'rgba(255,244,234,.62)'},
  ocean: {name:'Ocean',c:['#1f5f8b','#4fa3c7','#bfe6ef','#e8fbff','#123e66'],ink:'#0d2a40',ring:'#0d2a40',accent:'#0b6aa8',fill:'rgba(11,106,168,.45)',fs:'#0b6aa8',page:'#e1edf3',frame:'#f4fbff',nameInk:'#fff',panel:'rgba(244,251,255,.62)'},
  mint:  {name:'Mint 🟩',c:['#1e7a4c','#5cc08a','#d4f2df','#f3fff0','#0f5234'],ink:'#0f3322',ring:'#0f3322',accent:'#d3242c',fill:'rgba(211,36,44,.4)',fs:'#d3242c',page:'#e2f1e7',frame:'#f6fff8',nameInk:'#fff',panel:'rgba(246,255,248,.62)'},
  night: {name:'Night',c:['#1b1f4b','#3a3f8f','#6c63c4','#a99cff','#0d0f2b'],ink:'#f1edff',ring:'#e6e0ff',accent:'#ffcf5a',fill:'rgba(255,207,90,.42)',fs:'#ffcf5a',page:'#e3e1f2',frame:'#e6e0ff',nameInk:'#fff',panel:'rgba(20,22,60,.5)'},
  cream: {name:'Red & cream',c:['#fffdf9','#fffdf9','#fffdf9','#fffdf9','#fffdf9'],ink:'#1d1d1f',ring:'#1d1d1f',accent:'#e8202a',fill:'rgba(232,32,42,.22)',fs:'#e8202a',page:'#f3efe9',frame:'#e8202a',nameInk:'#1d1d1f',panel:'rgba(232,32,42,.07)'},
};
const hex2rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>'#'+hex2rgb(a).map((v,i)=>Math.round(v+(hex2rgb(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
const lum=h=>{const [r,g,b]=hex2rgb(h).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b};
function customTheme(a,b){
  const light=lum(mix(a,b,.6))>.35;
  return {name:'Custom',c:[a,mix(a,b,.45),b,mix(b,'#ffffff',.55),mix(a,'#000000',.25)],
    ink:light?'#1f1a1c':'#f6f2ff',ring:light?'#1f1a1c':'#f6f2ff',accent:light?mix(a,'#000000',.2):'#ffd76a',
    fill:light?'rgba(30,20,25,.28)':'rgba(255,215,106,.42)',fs:light?mix(a,'#000000',.25):'#ffd76a',
    page:mix(b,'#ffffff',.78),frame:'#ffffff',nameInk:'#fff',panel:light?'rgba(255,255,255,.6)':'rgba(10,10,30,.45)'};
}
let custom={a:'#ff4d6d',b:'#ffd166'};
function applyTheme(key){
  const t=key==='custom'?customTheme(custom.a,custom.b):THEMES[key];
  const r=document.documentElement.style;
  t.c.forEach((v,i)=>r.setProperty('--c'+(i+1),v));
  r.setProperty('--ink',t.ink);r.setProperty('--ring',t.ring);r.setProperty('--accent',t.accent);r.setProperty('--fill',t.fill);
  r.setProperty('--fillStroke',t.fs);r.setProperty('--page',t.page);r.setProperty('--frame',t.frame);r.setProperty('--nameInk',t.nameInk);r.setProperty('--panel',t.panel);
  [...document.body.classList].filter(c=>c.startsWith('t-')).forEach(c=>document.body.classList.remove(c));
  document.body.classList.add('t-'+key);
  document.querySelectorAll('.sw').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===key));
  try{localStorage.setItem('card-theme',key);localStorage.setItem('card-custom',JSON.stringify(custom))}catch(e){}
}
const tw=document.getElementById('themes');
Object.entries(THEMES).forEach(([k,t])=>{
  const b=document.createElement('button');b.className='sw';b.dataset.k=k;b.title=t.name;b.setAttribute('aria-label','ธีม '+t.name);
  b.style.background=k==='cream'?'linear-gradient(135deg,#fffdf9 50%,#e8202a 50%)':`linear-gradient(135deg,${t.c[0]},${t.c[2]} 70%,${t.c[3]})`;
  b.onclick=()=>applyTheme(k);tw.appendChild(b);
});
const cb=document.createElement('button');cb.className='sw custom';cb.dataset.k='custom';cb.title='Custom';cb.setAttribute('aria-label','สร้างสีเอง');cb.onclick=()=>applyTheme('custom');tw.appendChild(cb);
const picks=document.createElement('label');picks.className='picks';
picks.innerHTML='สีเอง <input type="color" id="ca" aria-label="สีที่ 1"><input type="color" id="cb" aria-label="สีที่ 2">';tw.appendChild(picks);

/* ---------- dial ---------- */
const NS="http://www.w3.org/2000/svg",MAX=5,C={x:200,y:200};
const R_OUT=190,R_OUT2=176,R_IN=112,R=108;
const ang=i=>(-90+i*72)*Math.PI/180;
const P=(i,r)=>({x:C.x+Math.cos(ang(i))*r,y:C.y+Math.sin(ang(i))*r});
const poly=f=>[0,1,2,3,4].map(i=>{const p=f(i);return p.x.toFixed(1)+','+p.y.toFixed(1)}).join(' ');
function mk(t,a,parent){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(parent)parent.appendChild(e);return e}
function dial(s){
  const svg=mk('svg',{viewBox:'0 0 400 400',role:'img','aria-label':LABELS.map((l,i)=>`${l} ${grade(s[i])} ${s[i].toFixed(1)}`).join(', ')});
  const el=(t,a)=>mk(t,a,svg);
  const ring='var(--ring)';
  el('circle',{cx:C.x,cy:C.y,r:R_OUT,fill:'var(--panel)','fill-opacity':.45,stroke:ring,'stroke-width':3});
  el('circle',{cx:C.x,cy:C.y,r:R_OUT2,fill:'none',stroke:ring,'stroke-width':1.5});
  for(let t=0;t<40;t++){const a=(t*9-90)*Math.PI/180,big=t%8===0,r1=R_OUT2+(big?0:4),r2=R_OUT-(big?0:4);
    el('line',{x1:C.x+Math.cos(a)*r1,y1:C.y+Math.sin(a)*r1,x2:C.x+Math.cos(a)*r2,y2:C.y+Math.sin(a)*r2,stroke:ring,'stroke-width':big?5:2.4})}
  el('circle',{cx:C.x,cy:C.y,r:R_IN,fill:'var(--panel)','fill-opacity':.55,stroke:ring,'stroke-width':2});
  for(let k=1;k<=MAX;k++) el('polygon',{points:poly(i=>P(i,R*k/MAX)),fill:'none',stroke:ring,'stroke-opacity':k===MAX?.55:.18,'stroke-width':1});
  for(let i=0;i<5;i++){const p=P(i,R_IN);el('line',{x1:C.x,y1:C.y,x2:p.x,y2:p.y,stroke:ring,'stroke-width':1.3,'stroke-opacity':.8})}
  for(let k=1;k<=MAX;k++){const p=P(0,R*k/MAX);el('line',{x1:p.x-4,y1:p.y,x2:p.x+4,y2:p.y,stroke:ring,'stroke-width':1.5});
    el('text',{x:p.x+7,y:p.y+4.5,class:'s-scale'}).textContent=k}
  const shape=el('g',{class:'shape'});const brk=s.some(v=>v>MAX);if(brk){svg.classList.add('dial-brk');mk('polygon',{points:poly(i=>P(i,R*s[i]/MAX)),fill:'none',stroke:'#ef4444','stroke-width':2,class:'brk-r'},shape);mk('polygon',{points:poly(i=>P(i,R*s[i]/MAX)),fill:'none',stroke:'#3b82f6','stroke-width':2,class:'brk-b'},shape)}
  mk('polygon',{points:poly(i=>P(i,R*s[i]/MAX)),fill:brk?'rgba(46,16,101,.78)':'var(--fill)',stroke:brk?'#a855f7':'var(--fillStroke)','stroke-width':brk?3.5:2.5,'stroke-linejoin':'round'},shape);
  for(let i=0;i<5;i++){const v=P(i,R*s[i]/MAX);mk('circle',{cx:v.x,cy:v.y,r:4,fill:'var(--fillStroke)',stroke:'#fff','stroke-width':1.4},shape)}
  const mid=(R_IN+R_OUT2)/2;
  for(let i=0;i<5;i++){
    const p=P(i,mid),g=grade(s[i]);
    el('text',{x:p.x,y:p.y-12,'text-anchor':'middle',class:'s-lbl'}).textContent=LABELS[i];
    const gt=el('text',{x:p.x,y:p.y+24,'text-anchor':'middle'});
    mk('tspan',{class:'s-grd'+(g==='S'?' s-S':'')+(g==='Ω'?' s-O':'')},gt).textContent=g;
    mk('tspan',{class:'s-num',dx:5},gt).textContent=s[i].toFixed(1);
  }
  return svg;
}

/* ---------- pros & cons (from stats unless custom text is given) ---------- */
function prosCons(p){
  const items=p.s.map((v,i)=>({l:LABELS[i],v,g:grade(v)}));
  const hi=[...items].sort((a,b)=>b.v-a.v), lo=[...items].sort((a,b)=>a.v-b.v);
  let pros=hi.filter(x=>x.v>=4); if(!pros.length) pros=hi.filter(x=>x.v===hi[0].v);
  let cons=lo.filter(x=>x.v<3&&!pros.includes(x)); if(!cons.length) cons=lo.filter(x=>!pros.includes(x)).slice(0,1);
  return {pros:pros.slice(0,4),cons:cons.slice(0,4)};
}
const noteHTML=n=>(n&&n.length)?n.map(t=>`<li class="note">• ${esc(t)}</li>`).join(''):'';
function section(label,notes){
  const txt=(notes||[]).map(esc).join(' · ');
  return `<div class="sec"><span class="lb">${label} :</span> <span class="tx">${txt}</span></div>`;
}
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function listHTML(stats,notes){
  let h=stats.map(x=>`<li><span>${x.l}</span><span class="gr ${x.g[0]==='S'?'S':''}">${x.g} ${x.v.toFixed(1)}</span></li>`).join('');
  if(notes&&notes.length) h+=notes.map(n=>`<li class="note">• ${esc(n)}</li>`).join('');
  return h||'<li class="none">—</li>';
}

/* ---------- card + drawer ---------- */
const CARD_QUOTE={'พีรภาพ เข็มทอง':'กุจะเป็นหัวหน้าหมวด 105'};
function card(p,rank){
  const g=gradeO(p.ov);
  const e=document.createElement('div');e.className='entry';try{if(KT_ON&&p.name===KT.n)e.classList.add('kt-entry')}catch(er){}
  e.innerHTML=`<article class="card">
      <div class="flipper"><div class="face front"><div class="inner">
        <div class="left"><div class="tag">นักเรียน · CADET</div><div class="name"></div><div class="dial"></div></div>
        <div class="right"><div class="photo"><img loading="lazy" alt=""></div>
          <div class="overall"><div class="t">OVERALL</div><div class="g ${g[0]==='S'?'S':''}"><b class="og">${g}</b><span class="on">${p.ov.toFixed(1)}</span></div></div></div>
        </div></div></div>
    </article>
`;
  const c=e.querySelector('.card');
  e.querySelector('.name').textContent=p.pcm&&p.real?p.real:p.name;{if(p.real){const d=document.createElement('div');d.className='cq';d.textContent=p.pcm?p.name:p.real;e.querySelector('.name').after(d)}const qt=CARD_QUOTE[p.name];if(qt){const d=document.createElement('div');d.className='cq';d.textContent=`“${qt}”`;e.querySelector('.name').after(d)}}if(p.secret)e.querySelector('.tag').textContent='ตัวลับ · SECRET';try{if(p.p2u){e.querySelector('.tag').textContent='ไม่กลัวแล้ว · UNAFRAID';c.classList.add('p2u')}if(localStorage.getItem('p2Blank')==='1'&&p.name===localStorage.getItem('p2BlankOn')){c.classList.add('p2blank');const t=document.createElement('div');t.className='p2blank-t';t.textContent='ผู้ลืม';e.querySelector('.name').after(t)}}catch(er){}
  const im=e.querySelector('img');im.src=p.img;im.alt=p.name;
  e.querySelector('.dial').appendChild(chart(p.s));
  if(rank){const r=document.createElement('div');r.className='rank';r.textContent='#'+rank;e.querySelector('.front').appendChild(r)}
  return e;
}

const q=document.getElementById('q'),sort=document.getElementById('sort');
const stage=document.getElementById('stage'),track=document.getElementById('track'),belt=document.getElementById('belt');
let view=[],cur=null;
let cat=location.hash==='#jo'?'จ':'ง';
let showSec=false;
function ALLP(){try{const u=secUnlocked();return PEOPLE.concat(SECRET.filter(p=>u.includes(p.name)),(superOn()||freeOn())?[SUPER]:[],(farmOn()||freeOn())?[FARM]:[],(agentOn()||freeOn())?[AGENT]:[],(docOn()||freeOn())?[DOC]:[],(cxOn()||freeOn())?CX3:CX3.filter(p=>u.includes(p.name)),(typeof N51!=='undefined'&&n51On())?[N51]:[])}catch(e){return PEOPLE}}
const tabs=[...document.querySelectorAll('.tabs button')];
function tabCounts(){tabs.forEach(b=>{b.querySelector('small').textContent=b.dataset.c==='ลับ'?(()=>{try{return '('+ALLP().filter(p=>p.cat==='ลับ'&&!p.pcm&&!p.superS&&!p.farmS&&!p.agentS&&!p.docS&&!p.cxS).length+' คน)'+(superOn()?' 🖤':'')}catch(e){return ''}})():b.dataset.c==='48'?'('+ALLP().filter(p=>inCat(p,'48')).length+' คน)':'('+PEOPLE.filter(p=>p.cat===b.dataset.c).length+' คน)'})} tabs.forEach(b=>{b.querySelector('small').textContent='('+PEOPLE.filter(p=>p.cat===b.dataset.c).length+' คน)';
  b.onclick=()=>setCat(b.dataset.c)});
function inCat(p,c){if(c==='48')return p.cat==='ก'||p.cat==='ข'||(!!p.pcm&&!PEOPLE.some(q=>q.name===p.name));if(c==='ลับ')return p.cat==='ลับ'&&!p.pcm;return p.cat===c}
function setCat(c){cat=c;cur=null;tabs.forEach(b=>b.setAttribute('aria-selected',b.dataset.c===c));
  try{history.replaceState(null,'',c==='จ'?'#jo':'#ng')}catch(e){}render()}
window.addEventListener('hashchange',()=>{const c=location.hash==='#jo'?'จ':'ง';if(c!==cat)setCat(c)});
function thumbSrc(p){const m=/^img\/([^/?]+)\.(jpg|png)(\?.*)?$/.exec(p.img||'');return m?'img/t/'+m[1]+'.jpg':p.img}
function thumbHTML(p,dup){
  return `<button class="thumb" data-i="${p.i}" ${dup?'tabindex="-1" aria-hidden="true"':''} aria-label="${esc(p.name)}">
    <span class="ti"><img src="${thumbSrc(p)}" alt="" draggable="false" loading="lazy" decoding="async">${O.favs.includes(p.i)?'<span class="star">⭐</span>':''}</span>
    <span class="tn">${esc(typeof secRealN==='function'?secRealN(p):p.name.split(' ')[0])}</span></button>`;
}
function render(){try{tabCounts();const has=ALLP().some(p=>inCat(p,'ลับ')),st=document.getElementById('secTab');st.hidden=!has;st.parentElement.classList.toggle('three',has);if(!has&&cat==='ลับ'){cat='ง';tabs.forEach(b=>b.setAttribute('aria-selected',b.dataset.c==='ง'))}}catch(e){}
  let arr=ALLP().filter(p=>inCat(p,cat)&&!O.hidden.includes(p.i)&&p.name.includes(q.value.trim())&&(!window.WIN_ONLY||(typeof winOf==='function'&&winOf(p))));
  if(cat==='ลับ'&&window.famCollapse&&(!O.view||O.view==='single'))try{arr=famCollapse(arr)}catch(e){}
  const m=sort.value;
  if(m==='ov') arr.sort((a,b)=>b.ov-a.ov||a.i-b.i);
  else if(m!=='orig') arr.sort((a,b)=>b.s[+m]-a.s[+m]||b.ov-a.ov);
  if(O.favs.length){const f=arr.filter(p=>O.favs.includes(p.i));arr=f.concat(arr.filter(p=>!O.favs.includes(p.i)))}
  view=arr;
  const loop=arr.length>=6;
  belt.classList.toggle('static',!loop);
  track.innerHTML=arr.map(p=>thumbHTML(p,false)).join('')+(loop?arr.map(p=>thumbHTML(p,true)).join(''):'');
  if(window.famBadges)try{famBadges()}catch(e){}
  bx=0;measure();
  if(!arr.length){document.getElementById('multi').innerHTML='';stage.innerHTML='<div class="empty">'+(O.hidden.length&&!q.value.trim()?'ซ่อนทุกคนในหน้านี้แล้ว เปิด ⚙️ ตัวเลือก เพื่อแสดงอีกครั้ง':'ไม่พบชื่อนี้')+'</div>';document.getElementById('pos').textContent='';syncActs();return}
  if(cur===null||!arr.some(p=>p.i===cur)) cur=arr[0].i;
  show(cur,false);
  renderMulti();
  document.getElementById('count').textContent=ALLP().filter(p=>inCat(p,cat)).length+' คน';
}
function show(i,animate=true){
  cur=i;const k=view.findIndex(p=>p.i===i),p=view[k],m=sort.value;
  stage.innerHTML='';const e=card(p,m==='orig'?null:k+1);const c=e.querySelector('.card');c.classList.add('anim');stage.appendChild(e);
  if(window.famTabs&&(!O.view||O.view==='single'))try{famTabs(p,e)}catch(er){console.warn('fam',er)}
  requestAnimationFrame(()=>requestAnimationFrame(()=>c.classList.add('in')));
  if(animate){stage.classList.remove('swap');void stage.offsetWidth;stage.classList.add('swap')}
  track.querySelectorAll('.thumb').forEach(t=>t.classList.toggle('sel',+t.dataset.i===i));
  document.getElementById('pos').textContent=(k+1)+' / '+view.length;
  bgphoto.style.backgroundImage=`url(${p.img})`;syncActs();resetAuto();
}
function step(d){if(!view.length||document.body.classList.contains('hub-off'))return;const k=view.findIndex(p=>p.i===cur);show(view[(k+d+view.length)%view.length].i)}
/* belt: auto-moving, drag to scroll, tap to pick */
let bx=0,half=0,last=0,hold=false,holdT,drag=null;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function measure(){half=belt.classList.contains('static')?0:track.scrollWidth/2}
function wrap(){if(!half)return;while(bx<=-half)bx+=half;while(bx>0)bx-=half}
let beltRun=true;
function beltIdle(){const c=document.body.classList;return document.hidden||c.contains('hub-off')||c.contains('arc-list')||c.contains('ingame')||c.contains('ovl')||c.contains('perf')||!c.contains('started')}
function beltWake(){if(!beltRun&&!beltIdle()){beltRun=true;last=0;requestAnimationFrame(tick)}}
document.addEventListener('visibilitychange',beltWake);new MutationObserver(beltWake).observe(document.body,{attributes:true,attributeFilter:['class']});
function tick(t){if(beltIdle()){beltRun=false;last=0;if(half)track.style.transform=`translate3d(${bx}px,0,0)`;return}const dt=last?Math.min(.05,(t-last)/1000):0;last=t;
  if(half&&!drag&&!hold&&!reduce&&document.body.classList.contains('started')) bx-=SPEEDS[O.speed]*dt;
  wrap();if(half)track.style.transform=`translate3d(${bx}px,0,0)`;requestAnimationFrame(tick)}
requestAnimationFrame(tick);
function pause(ms){hold=true;clearTimeout(holdT);holdT=setTimeout(()=>hold=false,ms)}
belt.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hold=true;clearTimeout(holdT)}});
belt.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!drag)pause(300)});
belt.addEventListener('pointerdown',e=>{if(e.button>0)return;drag={sx:e.clientX,sy:e.clientY,x0:bx,moved:false,t:e.target.closest('.thumb'),id:e.pointerId};hold=true;clearTimeout(holdT)});
belt.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.sx;
  if(!drag.moved&&Math.abs(dx)>6&&Math.abs(dx)>Math.abs(e.clientY-drag.sy)){drag.moved=true;belt.classList.add('dragging');try{belt.setPointerCapture(drag.id)}catch(_){}}
  if(drag.moved){bx=drag.x0+dx;wrap();if(!half)bx=0;if(!beltRun)track.style.transform=`translate3d(${bx}px,0,0)`}});
function endDrag(e,cancel){if(!drag)return;const d=drag;drag=null;belt.classList.remove('dragging');
  if(!d.moved&&!cancel&&d.t)show(+d.t.dataset.i);
  pause(e&&e.pointerType==='mouse'&&belt.matches(':hover')?60000:1800)}
belt.addEventListener('pointerup',e=>endDrag(e,false));
belt.addEventListener('pointercancel',e=>endDrag(e,true));
track.addEventListener('click',e=>{if(e.detail!==0)return;const t=e.target.closest('.thumb');if(t)show(+t.dataset.i)});
window.addEventListener('resize',measure);
document.getElementById('prev').onclick=()=>step(-1);document.getElementById('next').onclick=()=>step(1);
document.addEventListener('keydown',e=>{if(!document.body.classList.contains('started')||/input|select/i.test(e.target.tagName))return;
  if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
document.getElementById('start').onclick=()=>{const it=document.getElementById('intro');it.classList.add('out');document.body.classList.add('started');
  setTimeout(()=>{it.style.display='none';const c=stage.querySelector('.card');if(c){c.classList.remove('in');void c.offsetWidth;c.classList.add('in')}},700)};


/* ---------- options ---------- */
const DEF={view:'single',layout:'wide',font:'kanit',bg:'plain',dark:false,size:'m',chart:'dial',showGrade:true,showNum:true,showOverall:true,frame:'border',speed:'normal',anim:true,autoplay:0,supFrz:true,favs:[],hidden:[]};
let O=Object.assign({},DEF);
try{const sv=JSON.parse(localStorage.getItem('opts')||'null');if(sv)O=Object.assign({},DEF,sv)}catch(e){}
const SPEEDS={off:0,slow:18,normal:38,fast:80};
const FONTS={kanit:'"Kanit"',mali:'"Mali"',chakra:'"Chakra Petch"',itim:'"Itim"'};
const bgphoto=document.getElementById('bgphoto');
const OPTS=[
 {h:'หน้าตา',items:[
  {k:'font',l:'ฟอนต์',o:[['kanit','ปกติ'],['mali','กลมน่ารัก'],['chakra','ทหาร'],['itim','ลายมือ']]},
  {k:'bg',l:'พื้นหลัง',o:[['plain','เรียบ'],['paper','กระดาษ'],['camo','ลายพราง'],['photo','รูปเบลอ']]},
  {k:'dark',l:'โหมดมืด',t:1},
  {k:'size',l:'ขนาดตัวอักษร',o:[['s','เล็ก'],['m','กลาง'],['l','ใหญ่']]}]},
 {h:'การ์ด',items:[
  {k:'view',l:'มุมมอง',o:[['single','ทีละคน'],['grid','ตาราง'],['list','รายการ']]},
  {k:'layout',l:'เลย์เอาต์การ์ด',o:[['wide','แนวนอน'],['tall','แนวตั้ง'],['auto','อัตโนมัติ']]},
  {k:'chart',l:'รูปแบบกราฟ',o:[['dial','ห้าเหลี่ยม'],['bars','แท่ง'],['nums','ตัวเลข']]},
  {k:'showGrade',l:'แสดงเกรด (A–E)',t:1},
  {k:'showNum',l:'แสดงตัวเลข',t:1},
  {k:'showOverall',l:'แสดงคะแนนรวม',t:1},
  {k:'frame',l:'กรอบรูป',o:[['border','ขอบขาว'],['polaroid','โพลารอยด์'],['rounded','มุมมน'],['none','ไม่มี']]}]},
 {h:'การเคลื่อนไหว',items:[
  {k:'speed',l:'ความเร็วแถบรูป',o:[['off','หยุด'],['slow','ช้า'],['normal','ปกติ'],['fast','เร็ว']]},
  {k:'anim',l:'แอนิเมชัน',t:1},
  {k:'autoplay',l:'เล่นอัตโนมัติ',o:[[0,'ปิด'],[5,'ทุก 5 วิ'],[8,'ทุก 8 วิ']]}]},
 {h:'แบทเทิล',items:[
  {k:'supFrz',l:'หยุดเกมตอนซัพพอร์ตออก',t:1}]},
];
const optsBody=document.getElementById('optsBody');
OPTS.forEach(sec=>{
  const el=document.createElement('section');el.innerHTML=`<h3>${sec.h}</h3>`;
  sec.items.forEach(it=>{
    const row=document.createElement('div');row.className='orow';
    if(it.t){row.innerHTML=`<span>${it.l}</span><button class="sw-t" role="switch" data-k="${it.k}"><i></i></button>`;
      row.querySelector('button').onclick=()=>{O[it.k]=!O[it.k];applyOpts()}}
    else{row.innerHTML=`<span>${it.l}</span><div class="seg">${it.o.map(([v,t])=>`<button data-k="${it.k}" data-v="${v}">${t}</button>`).join('')}</div>`;
      row.querySelectorAll('button').forEach(b=>b.onclick=()=>{const v=it.o.find(x=>String(x[0])===b.dataset.v)[0];O[it.k]=v;applyOpts()})}
    el.appendChild(row)});
  optsBody.appendChild(el)});
const pers=document.createElement('section');pers.innerHTML=`<h3>ส่วนตัว</h3>
  <div class="orow"><span>ปักหมุด ⭐ <small id="favN"></small></span><button class="mini" id="clearFav">ล้าง</button></div>
  <div class="orow"><span>คนที่ซ่อนไว้ <small id="hidN"></small></span><button class="mini" id="showHid">แสดงทั้งหมด</button></div>
  <p class="onote">กด "☆ ปักหมุด" หรือ "ซ่อนคนนี้" ใต้การ์ด ทุกอย่างบันทึกไว้ในเครื่องนี้เท่านั้น</p>`;
optsBody.appendChild(pers);
document.getElementById('clearFav').onclick=()=>{O.favs=[];applyOpts()};
document.getElementById('showHid').onclick=()=>{O.hidden=[];applyOpts()};
document.getElementById('resetAll').onclick=()=>{O=Object.assign({},DEF,{favs:[],hidden:[]});applyOpts();applyTheme('pink')};

let lastChart=O.chart,lastFH='';
function applyOpts(rerender=true){
  const b=document.body.classList;
  [...b].filter(c=>/^(bg-|fs-|fr-|hide-|dark|noanim|v-|lay-)/.test(c)).forEach(c=>b.remove(c));
  b.add('bg-'+O.bg,'fs-'+O.size,'fr-'+O.frame,'v-'+O.view,'lay-'+O.layout);
  document.querySelectorAll('.vsw button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.view===O.view));
  if(O.dark)b.add('dark');if(!O.anim)b.add('noanim');
  if(!O.showGrade)b.add('hide-grade');if(!O.showNum)b.add('hide-num');if(!O.showOverall)b.add('hide-overall');
  document.documentElement.style.setProperty('--font',FONTS[O.font]);
  document.querySelectorAll('.seg button').forEach(x=>x.setAttribute('aria-pressed',String(O[x.dataset.k])===x.dataset.v));
  document.querySelectorAll('.sw-t').forEach(x=>x.setAttribute('aria-checked',!!O[x.dataset.k]));
  document.getElementById('favN').textContent='('+O.favs.length+')';document.getElementById('hidN').textContent='('+O.hidden.length+')';
  try{localStorage.setItem('opts',JSON.stringify(O))}catch(e){}
  const fh=O.favs.join()+'|'+O.hidden.join()+'|'+O.view;
  if(rerender&&(O.chart!==lastChart||fh!==lastFH))render();
  lastChart=O.chart;lastFH=fh;resetAuto();
}
/* panel open/close */
const optsEl=document.getElementById('opts'),ovbg=document.getElementById('ovbg');
function openOpts(){optsEl.hidden=false;ovbg.hidden=false;requestAnimationFrame(()=>{optsEl.classList.add('on');ovbg.classList.add('on')});document.getElementById('optsClose').focus()}
function closeOpts(){optsEl.classList.remove('on');ovbg.classList.remove('on');setTimeout(()=>{optsEl.hidden=true;ovbg.hidden=true},300);document.getElementById('gear').focus()}
document.getElementById('gear').onclick=openOpts;document.getElementById('optsClose').onclick=closeOpts;ovbg.onclick=closeOpts;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!optsEl.hidden)closeOpts()});
/* favorites / hide */
const favBtn=document.getElementById('favBtn'),hideBtn=document.getElementById('hideBtn');
function syncActs(){const on=cur!==null&&O.favs.includes(cur);favBtn.textContent=on?'⭐ ปักหมุดแล้ว':'☆ ปักหมุด';favBtn.setAttribute('aria-pressed',on);
  favBtn.disabled=hideBtn.disabled=!view.length}
favBtn.onclick=()=>{if(cur===null)return;O.favs=O.favs.includes(cur)?O.favs.filter(x=>x!==cur):[cur,...O.favs];applyOpts()};
hideBtn.onclick=()=>{if(cur===null)return;const k=view.findIndex(p=>p.i===cur);const nxt=view[k+1]||view[k-1];O.hidden=[...O.hidden,cur];cur=nxt?nxt.i:null;applyOpts()};
/* autoplay */
let autoT=null;
function resetAuto(){clearInterval(autoT);autoT=null;if(O.autoplay>0)autoT=setInterval(()=>{if(document.body.classList.contains('started')&&O.view==='single'&&optsEl.hidden&&cmpEl.hidden&&!stage.querySelector('.entry.open'))step(1)},O.autoplay*1000)}
/* chart styles */
function chart(s){
  if(O.chart==='dial')return dial(s);
  const w=document.createElement('div');w.className=O.chart==='bars'?'bars':'nums';
  w.innerHTML=LABELS.map((l,i)=>{const g=grade(s[i]);
    return O.chart==='bars'
      ?`<div class="br"><span class="bl">${l}</span><span class="bt"><span class="bf" style="--w:${Math.min(100,s[i]/5*100)}%"></span></span><span class="bv"><b class="g ${g[0]==='S'?'S':''}">${g}</b> <span class="n">${s[i].toFixed(1)}</span></span></div>`
      :`<div class="nr"><span class="bl">${l}</span><span class="bv"><b class="g ${g[0]==='S'?'S':''}">${g}</b> <span class="n">${s[i].toFixed(1)}</span></span></div>`}).join('');
  return w;
}


/* ---------- view modes ---------- */
const multi=document.getElementById('multi');
document.querySelectorAll('.vsw button').forEach(b=>b.onclick=()=>{O.view=b.dataset.view;applyOpts();if(O.view==='single')window.scrollTo({top:0})});
function openSingle(i){O.view='single';applyOpts();show(i);window.scrollTo({top:0,behavior:'smooth'})}
function renderMulti(){
  if(O.view==='grid'){
    multi.innerHTML=`<div class="grid">${view.map((p,k)=>{const g=gradeO(p.ov);return `<button class="gi" data-i="${p.i}">
      <span class="gp"><img src="${thumbSrc(p)}" alt="" loading="lazy" decoding="async">${O.favs.includes(p.i)?'<span class="star">⭐</span>':''}${sort.value!=='orig'?`<span class="gr">#${k+1}</span>`:''}</span>
      <span class="gn">${esc(typeof secDN==='function'&&secDN(p).includes(' • ')?secDN(p):p.name)}</span>
      <span class="overall-mini"><b class="og ${g[0]==='S'?'S':''}">${g}</b><span class="on">${p.ov.toFixed(1)}</span></span></button>`}).join('')}</div>`;
  } else if(O.view==='list'){
    const cols=[['ov','รวม'],...LABELS.map((l,i)=>[String(i),l.slice(0,3)])];
    multi.innerHTML=`<div class="lt-wrap"><table class="lt"><thead><tr><th class="ln-h">ผู้สมัคร</th>${LABELS.map((l,i)=>`<th><button data-s="${i}" ${sort.value===String(i)?'aria-pressed="true"':''}>${l.slice(0,3)}</button></th>`).join('')}<th><button data-s="ov" ${sort.value==='ov'?'aria-pressed="true"':''}>รวม</button></th></tr></thead><tbody>${
      view.map((p,k)=>`<tr data-i="${p.i}" tabindex="0"><td class="ln"><img src="${p.img}" alt="" loading="lazy"><span>${sort.value!=='orig'?`<small>#${k+1}</small> `:''}${esc(p.name.split(' ')[0])}${O.favs.includes(p.i)?' ⭐':''}</span></td>${
        p.s.map(v=>{const g=grade(v);return `<td><b class="og ${g[0]==='S'?'S':''}">${g}</b><span class="on">${v.toFixed(1)}</span></td>`}).join('')}<td class="tot"><b class="og ${gradeO(p.ov)[0]==='S'?'S':''}">${gradeO(p.ov)}</b><span class="on">${p.ov.toFixed(1)}</span></td></tr>`).join('')}</tbody></table></div>`;
  } else multi.innerHTML='';
}
multi.addEventListener('click',e=>{
  const sb=e.target.closest('button[data-s]');if(sb){sort.value=sort.value===sb.dataset.s?'orig':sb.dataset.s;render();return}
  const t=e.target.closest('[data-i]');if(t)openSingle(+t.dataset.i)});
multi.addEventListener('keydown',e=>{if(e.key==='Enter'){const t=e.target.closest('tr[data-i]');if(t)openSingle(+t.dataset.i)}});

/* ---------- compare ---------- */
const cmpEl=document.getElementById('cmp'),cmpbg=document.getElementById('cmpbg'),cA=document.getElementById('cmpA'),cB=document.getElementById('cmpB');
const CMP_CAT={'ง':'ทุน ทบ.','จ':'ทุน สธ.','ญ':'หญิงแห่ง 49','ลับ':'🕵️ ตัวลับ','48':'🎓 รุ่น 48'};const cmpG=p=>(p.cat==='ก'||p.cat==='ข'||p.pcm)?'48':p.cat;
const opt=(c,L=ALLP())=>`<optgroup label="${esc(CMP_CAT[c]||'ประเภท '+c)}">${L.filter(p=>cmpG(p)===c).map(p=>`<option value="${p.i}">${esc(p.name)}</option>`).join('')}</optgroup>`;
const cmpP=v=>ALLP().find(p=>p.i===+v);
function cmpOpts(){const L=ALLP(),cats=[...new Set(L.map(cmpG))];const a=cA.value,b=cB.value;cA.innerHTML=cB.innerHTML=cats.map(c=>opt(c,L)).join('');if(a)cA.value=a;if(b)cB.value=b}
cmpOpts();
function cmpChart(a,b){
  const svg=mk('svg',{viewBox:'-70 -40 540 470',role:'img','aria-label':'กราฟเปรียบเทียบ'});const el=(t,x)=>mk(t,x,svg);
  for(let k=1;k<=MAX;k++)el('polygon',{points:poly(i=>P(i,R*1.45*k/MAX)),fill:k===MAX?'rgba(255,255,255,.5)':'none',stroke:'#3a2a30','stroke-opacity':k===MAX?.6:.15});
  for(let i=0;i<5;i++){const p=P(i,R*1.45);el('line',{x1:C.x,y1:C.y,x2:p.x,y2:p.y,stroke:'#3a2a30','stroke-opacity':.25})}
  [[a,'#e0245e'],[b,'#2f7de1']].forEach(([p,c])=>{el('polygon',{class:'cshape',points:poly(i=>P(i,R*1.45*p.s[i]/MAX)),fill:c,'fill-opacity':.22,stroke:c,'stroke-width':3,'stroke-linejoin':'round'})});
  LABELS.forEach((l,i)=>{const p=P(i,R*1.45+30);el('text',{x:p.x,y:p.y+(i===0?-4:i>=2&&i<=3?16:6),'text-anchor':'middle',class:'c-lbl'}).textContent=l});
  return svg;
}
function drawCmp(){
  const a=cmpP(cA.value),b=cmpP(cB.value);if(!a||!b)return;
  document.getElementById('cmpAi').src=a.img;document.getElementById('cmpBi').src=b.img;
  const ch=document.getElementById('cmpChart');ch.innerHTML='';ch.appendChild(cmpChart(a,b));
  const cell=(v,w)=>{const g=grade(v);return `<td class="${w?'win':''}"><b class="og ${g[0]==='S'?'S':''}">${g}</b> <span class="on">${v.toFixed(1)}</span></td>`};
  document.getElementById('cmpT').innerHTML=`<tr><th></th><th class="ca">${esc(a.name.split(' ')[0])}</th><th class="cb">${esc(b.name.split(' ')[0])}</th></tr>`+
    LABELS.map((l,i)=>`<tr><td class="lbl">${l}</td>${cell(a.s[i],a.s[i]>b.s[i])}${cell(b.s[i],b.s[i]>a.s[i])}</tr>`).join('')+
    `<tr class="tot"><td class="lbl">Overall</td>${cell(a.ov,a.ov>b.ov)}${cell(b.ov,b.ov>a.ov)}</tr>`;
}
cA.onchange=cB.onchange=drawCmp;
function openCmp(){if(cur===null)return;cmpOpts();cA.value=cur;const other=view.find(p=>p.i!==cur)||ALLP().find(p=>p.i!==cur);if(+cB.value===cur||!cB.dataset.set){cB.value=other.i;cB.dataset.set=1}
  drawCmp();cmpEl.hidden=false;cmpbg.hidden=false;requestAnimationFrame(()=>{cmpEl.classList.add('on');cmpbg.classList.add('on')});document.getElementById('cmpClose').focus()}
function closeCmp(){cmpEl.classList.remove('on');cmpbg.classList.remove('on');setTimeout(()=>{cmpEl.hidden=true;cmpbg.hidden=true},300)}
document.getElementById('cmpBtn').onclick=()=>{openCmp();drawH2H()};document.getElementById('cmpClose').onclick=closeCmp;cmpbg.onclick=closeCmp;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!cmpEl.hidden)closeCmp()});


/* head-to-head compare */
let cmpMode='chart';
document.querySelectorAll('.cmp-mode button').forEach(b=>b.onclick=()=>{cmpMode=b.dataset.m;
  document.querySelectorAll('.cmp-mode button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  document.getElementById('cmpChartView').hidden=cmpMode!=='chart';document.getElementById('cmpH2H').hidden=cmpMode!=='h2h';drawH2H()});
function drawH2H(){
  if(cmpMode!=='h2h')return;
  const a=cmpP(cA.value),b=cmpP(cB.value);if(!a||!b)return;const ga=gradeO(a.ov),gb=gradeO(b.ov);
  const wins=[0,0];a.s.forEach((v,i)=>{if(v>b.s[i])wins[0]++;else if(b.s[i]>v)wins[1]++});
  const gl=(v)=>{const g=grade(v);return `<b class="og ${g[0]==='S'?'S':''}">${g}</b><span class="on"> ${v.toFixed(1)}</span>`};
  const pc=(p,k)=>{const t=(p.notes[k]||[]).map(esc).join(' · ');return t||'<span class="none">—</span>'};
  document.getElementById('cmpH2H').innerHTML=`
   <div class="h-top">
     <div class="h-p ha"><img src="${a.img}" alt=""><b>${esc(a.name)}</b><span class="h-ov">${gl(a.ov)}</span></div>
     <div class="h-mid"><span class="h-sc"><i class="ha">${wins[0]}</i> : <i class="hb">${wins[1]}</i></span><small>ชนะด้าน</small></div>
     <div class="h-p hb"><img src="${b.img}" alt=""><b>${esc(b.name)}</b><span class="h-ov">${gl(b.ov)}</span></div>
   </div>
   <div class="h-bars">${LABELS.map((l,i)=>{const va=a.s[i],vb=b.s[i];return `
     <div class="h-row"><span class="h-v ${va>vb?'w':''}">${gl(va)}</span>
       <span class="h-tr l"><span style="--w:${Math.min(100,va/5*100)}%" class="${va>vb?'w':''}"></span></span>
       <span class="h-l">${l}</span>
       <span class="h-tr r"><span style="--w:${Math.min(100,vb/5*100)}%" class="${vb>va?'w':''}"></span></span>
       <span class="h-v ${vb>va?'w':''}">${gl(vb)}</span></div>`}).join('')}</div>
   <div class="h-pc">
     <div class="h-col ha"><h4>${esc(a.name.split(' ')[0])}</h4><p><b class="pro">Pro</b> ${pc(a,'pros')}</p><p><b class="con">Con</b> ${pc(a,'cons')}</p></div>
     <div class="h-col hb"><h4>${esc(b.name.split(' ')[0])}</h4><p><b class="pro">Pro</b> ${pc(b,'pros')}</p><p><b class="con">Con</b> ${pc(b,'cons')}</p></div>
   </div>`;
}
cA.addEventListener('change',drawH2H);cB.addEventListener('change',drawH2H);

/* ---------- save card as image ---------- */
const saveBtn=document.getElementById('saveBtn'),toastEl=document.getElementById('toast');
let toastT;function toast(m){toastEl.textContent=m;toastEl.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>toastEl.classList.remove('on'),2600)}
let DL=null;
(async()=>{try{if(window.claude&&claude.use){DL=await claude.use('downloads');if(DL)saveBtn.hidden=false}}catch(e){}})();
function cssv(n){return getComputedStyle(document.body).getPropertyValue(n).trim()}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function hexA(c,a){const m=c.match(/^#([0-9a-f]{6})$/i);if(!m)return c;const n=parseInt(m[1],16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`}
function wrapLines(ctx,text,maxW){
  const seg=('Segmenter' in Intl)?[...new Intl.Segmenter('th',{granularity:'word'}).segment(text)].map(x=>x.segment):text.split(/(\s+)/);
  const lines=[];let cur='';
  for(const w of seg){const t=cur+w;if(ctx.measureText(t).width>maxW&&cur){lines.push(cur.trimEnd());cur=w.trimStart()}else cur=t}
  if(cur.trim())lines.push(cur.trimEnd());return lines;
}
async function makeCardImage(p){
  const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const F=FONTS[O.font].replace(/"/g,''),cream=document.body.classList.contains('t-cream'),night=document.body.classList.contains('t-night');
  await Promise.all([`700 64px "${F}"`,`500 24px "${F}"`,`600 30px "${F}"`,'700 40px Oswald','500 22px Oswald'].map(f=>document.fonts.load(f).catch(()=>{})));
  const C1=cssv('--c1'),C2=cssv('--c2'),C3=cssv('--c3'),C4=cssv('--c4'),C5=cssv('--c5'),ink=cssv('--ink'),ring=cssv('--ring'),acc=cssv('--accent'),fill=cssv('--fill'),fs=cssv('--fillStroke'),frame=cssv('--frame'),nameInk=cssv('--nameInk'),panel=cssv('--panel');
  // background
  if(cream){x.fillStyle='#fffdf9';x.fillRect(0,0,W,H)}else{
    const a=160*Math.PI/180,dx=Math.sin(a),dy=-Math.cos(a),len=Math.abs(W*dx)+Math.abs(H*dy);
    const g=x.createLinearGradient(W/2-dx*len/2,H/2-dy*len/2,W/2+dx*len/2,H/2+dy*len/2);
    g.addColorStop(0,C1);g.addColorStop(.4,C2);g.addColorStop(.75,C3);g.addColorStop(1,C5);x.fillStyle=g;x.fillRect(0,0,W,H);
    const rad=(px,py,rx,ry,col,al)=>{x.save();x.translate(px*W,py*H);x.scale(1,(ry*H)/(rx*W));const r=rx*W,gr=x.createRadialGradient(0,0,0,0,0,r);
      gr.addColorStop(0,hexA(col,al));gr.addColorStop(.7,hexA(col,0));x.fillStyle=gr;x.fillRect(-r,-r,2*r,2*r);x.restore()};
    rad(.78,.3,.6,.55,C4,.95);rad(.2,.85,.7,.6,C3,.9);rad(.1,.1,.55,.45,C1,.6);rad(.95,.95,.6,.5,C5,.55);
  }
  const shadow=(on)=>{if(on&&!cream){x.shadowColor='rgba(30,10,20,.4)';x.shadowBlur=18;x.shadowOffsetY=4}else{x.shadowColor='transparent';x.shadowBlur=0;x.shadowOffsetY=0}};
  // header
  x.textBaseline='alphabetic';x.fillStyle=ink;x.globalAlpha=.8;x.font=`500 24px "${F}"`;x.fillText(p.secret?'ตัวลับ · SECRET   '+RAR[p.rar].slice(3):'นักเรียน · CADET   '+(CAT_N[p.cat]||p.cat),64,92);x.globalAlpha=1;
  x.fillStyle=cream?ink:nameInk;x.font=`700 66px "${F}"`;shadow(true);x.fillText(p.pcm&&p.real?p.real:p.name,64,170,W-128);shadow(false);
  // photo (portrait 4:5, same shape as the original photos, no cropping)
  const img=new Image();img.src=p.img;await img.decode().catch(()=>{});
  const fr=O.frame,bw=fr==='none'?0:(fr==='polaroid'?16:12),bb=fr==='polaroid'?64:bw;
  const iw=420,ih=525,pw=iw+2*bw,ph=ih+bw+bb,px=64,py=212;
  const rad=fr==='rounded'?34:(fr==='none'?18:4);
  x.save();
  if(fr==='polaroid'){x.translate(px+pw/2,py+ph/2);x.rotate(-1.6*Math.PI/180);x.translate(-(px+pw/2),-(py+ph/2))}
  if(bw){x.save();x.shadowColor='rgba(30,10,20,.32)';x.shadowBlur=30;x.shadowOffsetY=10;x.fillStyle=fr==='polaroid'?'#fffef8':(cream?acc:frame);rr(x,px,py,pw,ph,rad);x.fill();x.restore()}
  else{x.save();x.shadowColor='rgba(30,10,20,.3)';x.shadowBlur=30;x.shadowOffsetY=10;x.fillStyle='#000';rr(x,px,py,iw,ih,rad);x.fill();x.restore()}
  const ix=px+bw,iy=py+bw;
  x.save();rr(x,ix,iy,iw,ih,Math.max(0,rad-bw));x.clip();
  if(img.naturalWidth){const s=Math.max(iw/img.naturalWidth,ih/img.naturalHeight),dw=img.naturalWidth*s,dh=img.naturalHeight*s;x.drawImage(img,ix+(iw-dw)/2,iy+(ih-dh)*.2,dw,dh)}
  x.restore();x.restore();
  // overall badge (overlaps photo's bottom-right corner)
  if(O.showOverall){const g=gradeO(p.ov),bwid=200,bh=140,bx2=px+pw-bwid+40,by2=py+ph-bh+34;
    x.save();x.shadowColor='rgba(30,10,20,.35)';x.shadowBlur=24;x.shadowOffsetY=8;x.fillStyle=night?'#ffcf5a':(cream?acc:ink);rr(x,bx2,by2,bwid,bh,22);x.fill();x.restore();
    const tc=night?'#1b1f4b':'#fff';x.fillStyle=tc;x.globalAlpha=.8;x.font='500 22px Oswald';x.textAlign='left';x.fillText('O V E R A L L',bx2+24,by2+40);x.globalAlpha=1;
    let tx=bx2+24;if(O.showGrade){x.font='700 80px Oswald';x.fillStyle=g[0]==='S'?'#ffcf5a':tc;x.fillText(g,tx,by2+120);tx+=x.measureText(g).width+12}
    if(O.showNum){x.font='500 42px Oswald';x.fillStyle=tc;x.fillText(p.ov.toFixed(1),tx,by2+120)}
    if(!O.showGrade&&!O.showNum){x.font='700 80px Oswald';x.fillStyle=tc;x.fillText('?',tx,by2+120)}}
  // chart to the right of the photo
  const cx0=px+pw+44,cw=W-64-cx0;
  drawChartCanvas(x,p.s,cx0,py+(O.chart==='dial'?10:40),cw,O.chart==='dial'?cw:ph-80,{F,ink,ring,acc,fill,fs,panel});
  // pro / con: two columns across the full width
  const by=py+ph+70,bh2=H-120-by,colW=(W-128-24)/2;
  [['Pro','#1e9a57',p.notes.pros,64],['Con','#d3242c',p.notes.cons,64+colW+24]].forEach(([lab,col,arr,bx])=>{
    x.fillStyle=cream?'rgba(232,32,42,.06)':panel;rr(x,bx,by,colW,bh2,24);x.fill();
    x.textAlign='left';x.font=`700 36px "${F}"`;x.fillStyle=col;x.fillText(lab,bx+28,by+58);
    const t=(arr||[]).join(' · ')||'—';let fsz=28;x.font=`500 ${fsz}px "${F}"`;let ls=wrapLines(x,t,colW-56);
    const maxL=Math.floor((bh2-100)/(fsz*1.45));if(ls.length>maxL){fsz=22;x.font=`500 ${fsz}px "${F}"`;ls=wrapLines(x,t,colW-56)}
    const lh=fsz*1.45,ml=Math.floor((bh2-96)/lh);if(ls.length>ml){ls=ls.slice(0,ml);ls[ml-1]=ls[ml-1].replace(/.{0,2}$/,'…')}
    x.fillStyle=ink;ls.forEach((l,i)=>x.fillText(l,bx+28,by+104+i*lh));
  });
  // footer
  x.font=`600 26px "${F}"`;x.fillStyle=cream?acc:ink;x.globalAlpha=.85;x.textAlign='left';x.fillText('PCM Game',64,H-48);
  x.textAlign='right';x.font='500 22px Oswald';x.fillText('S 5.0 · A 4.0+ · B 3.5+ · C 3.0+ · D 2.0+ · E <2',W-64,H-50);x.globalAlpha=1;x.textAlign='left';
  return c;
}
function drawChartCanvas(x,s,X,Y,Wd,Hd,K){
  const showG=O.showGrade,showN=O.showNum;
  if(O.chart==='dial'){
    const size=Math.min(Wd,Hd),sc=size/400,ox=X+(Wd-size)/2,oy=Y+(Hd-size)/2;
    x.save();x.translate(ox,oy);x.scale(sc,sc);
    const Pp=(i,r)=>({x:200+Math.cos((-90+i*72)*Math.PI/180)*r,y:200+Math.sin((-90+i*72)*Math.PI/180)*r});
    const path=(f)=>{x.beginPath();for(let i=0;i<5;i++){const q=f(i);i?x.lineTo(q.x,q.y):x.moveTo(q.x,q.y)}x.closePath()};
    x.fillStyle=K.panel;x.globalAlpha=.45;x.beginPath();x.arc(200,200,190,0,7);x.fill();x.globalAlpha=1;
    x.strokeStyle=K.ring;x.lineWidth=3;x.stroke();x.lineWidth=1.5;x.beginPath();x.arc(200,200,176,0,7);x.stroke();
    for(let t=0;t<40;t++){const a=(t*9-90)*Math.PI/180,big=t%8===0,r1=176+(big?0:4),r2=190-(big?0:4);x.lineWidth=big?5:2.4;x.beginPath();x.moveTo(200+Math.cos(a)*r1,200+Math.sin(a)*r1);x.lineTo(200+Math.cos(a)*r2,200+Math.sin(a)*r2);x.stroke()}
    x.fillStyle=K.panel;x.globalAlpha=.55;x.beginPath();x.arc(200,200,112,0,7);x.fill();x.globalAlpha=1;x.lineWidth=2;x.stroke();
    for(let k=1;k<=5;k++){path(i=>Pp(i,108*k/5));x.globalAlpha=k===5?.55:.18;x.lineWidth=1;x.stroke()}x.globalAlpha=.8;
    for(let i=0;i<5;i++){const q=Pp(i,112);x.lineWidth=1.3;x.beginPath();x.moveTo(200,200);x.lineTo(q.x,q.y);x.stroke()}x.globalAlpha=1;
    x.font='500 13px Oswald';x.fillStyle=K.ink;for(let k=1;k<=5;k++){const q=Pp(0,108*k/5);x.globalAlpha=.75;x.fillText(k,q.x+7,q.y+4.5)}x.globalAlpha=1;
    path(i=>Pp(i,108*s[i]/5));x.fillStyle=K.fill;x.fill();x.strokeStyle=K.fs;x.lineWidth=2.5;x.lineJoin='round';x.stroke();
    for(let i=0;i<5;i++){const v=Pp(i,108*s[i]/5);x.beginPath();x.arc(v.x,v.y,4,0,7);x.fillStyle=K.fs;x.fill();x.strokeStyle='#fff';x.lineWidth=1.4;x.stroke()}
    const mid=144;x.textAlign='center';
    for(let i=0;i<5;i++){const q=Pp(i,mid),g=grade(s[i]);x.font=`500 19px "${K.F}"`;x.fillStyle=K.ink;x.fillText(LABELS[i],q.x,q.y-12);
      const gs=showG?g:'',ns=showN?s[i].toFixed(1):'';x.font='700 40px Oswald';const gw=gs?x.measureText(gs).width:0;x.font='500 22px Oswald';const nw=ns?x.measureText(ns).width:0;
      let tx=q.x-(gw+nw+(gs&&ns?5:0))/2;x.textAlign='left';
      if(gs){x.font='700 40px Oswald';if(g==='S'){x.strokeStyle='#5a2a0a';x.lineWidth=2.4;x.strokeText(gs,tx,q.y+24);x.fillStyle='#d99a12'}else x.fillStyle=K.ink;x.fillText(gs,tx,q.y+24);tx+=gw+5}
      if(ns){x.font='500 22px Oswald';x.fillStyle=K.acc;x.fillText(ns,tx,q.y+24)}
      if(!gs&&!ns){x.font='700 32px Oswald';x.fillStyle=K.ink;x.textAlign='center';x.fillText('?',q.x,q.y+22)}
      x.textAlign='center'}
    x.restore();x.textAlign='left';
  } else {
    const rowH=Hd/5,lw=150;
    s.forEach((v,i)=>{const yy=Y+rowH*i+rowH/2+10,g=grade(v);x.font=`600 28px "${K.F}"`;x.fillStyle=K.ink;x.textAlign='left';x.fillText(LABELS[i],X,yy);
      let right=X+Wd;x.textAlign='right';
      if(showN){x.font='500 28px Oswald';x.fillStyle=K.acc;x.fillText(v.toFixed(1),right,yy);right-=x.measureText(v.toFixed(1)).width+10}
      if(showG){x.font=`700 ${O.chart==='nums'?46:38}px Oswald`;x.fillStyle=g==='S'?'#d99a12':K.ink;x.fillText(g,right,yy+2);right-=x.measureText(g).width+16}
      if(!showG&&!showN){x.font='700 36px Oswald';x.fillStyle=K.ink;x.fillText('?',right,yy);right-=40}
      if(O.chart==='bars'){const bx=X+lw+10,bw=right-bx-10;x.fillStyle=hexA('#000000',.1);rr(x,bx,yy-20,bw,18,9);x.fill();x.fillStyle=K.fs;rr(x,bx,yy-20,Math.max(18,bw*v/5),18,9);x.fill()}
      else{x.setLineDash([6,6]);x.strokeStyle=K.ink;x.globalAlpha=.3;x.lineWidth=2;x.beginPath();x.moveTo(X,yy+16);x.lineTo(X+Wd,yy+16);x.stroke();x.setLineDash([]);x.globalAlpha=1}
      x.textAlign='left'});
  }
}
saveBtn.onclick=async()=>{
  const p=ALLP().find(q=>q.i===cur);if(!p||!DL)return;saveBtn.disabled=true;const old=saveBtn.textContent;saveBtn.textContent='กำลังสร้างรูป…';
  try{const c=await makeCardImage(p);const blob=await new Promise(r=>c.toBlob(r,'image/png'));
    const res=await DL.save({filename:`โพย-${p.name.replace(/\s+/g,'_')}.png`,data:blob});if(res&&res.status==='saved')toast('บันทึกรูปแล้ว')}
  catch(e){const code=e&&e.code;if(code==='declined')toast('ยกเลิกการบันทึก');else if(code==='rate_limited')toast('รอสักครู่แล้วลองใหม่');else if(code==='unavailable'||code==='not_granted'){saveBtn.hidden=true;toast('บันทึกรูปไม่ได้ในหน้านี้')}else toast('บันทึกรูปไม่สำเร็จ ลองอีกครั้ง')}
  finally{saveBtn.disabled=false;saveBtn.textContent=old}
};

/* ---------- battle mode ---------- */
/* stat index: 0 Academic, 1 Muscle, 2 Military, 3 Social, 4 Workskill */
const FX={
 "ภารุจ ตั้งเทียนทอง":{pa:{n:"นักว่ายน้ำ",d:"หลบการโจมตี 15%",dodge:.15},ul:{n:"ดำน้ำหนี",d:"ฟื้น HP 40% และหลบการโจมตีครั้งถัดไป",healPct:.4,dodgeNext:1},qk:{n:"มึนหนัก",d:"25% ใช้ท่าผิดเป็นโจมตีปกติ",confused:.25}},
 "ศิวัจน์ วัฒนะศรีพงษ์":{pa:{n:"ทำงานด้วยสนุก",d:"ได้พลังอัลติ +6 ทุกแอ็กชัน",enGain:6},ul:{n:"ทีมเวิร์กเต็มพลัง",d:"ดาเมจ 24 + Social×2 และฟื้น HP 10",dmg:[24,3,2],heal:10},qk:{n:"ติดเมีย",d:"12% ไปโทรหาแฟน เสียเทิร์น",skip:.12}},
 "สิรภพ อัฒพันธ์":{pa:{n:"ทำงานด้วยง่าย",d:"การ์ดคูลดาวน์เหลือ 1 เทิร์น",guardCd:-1},ul:{n:"ประสานทีม",d:"ฟื้น HP 45% และรีเซ็ตคูลดาวน์",healPct:.45,resetCd:1},qk:{n:"ไม่ทราบ",d:"ยังไม่มีใครรู้จุดอ่อน"}},
 "คุณานนท์ เริงทรง":{pa:{n:"อยู่เป็น",d:"รับดาเมจน้อยลง 10%",inMul:.9},ul:{n:"ทำงานดี",d:"ดาเมจ 24 + Workskill×2.5 แล้วตั้งการ์ด",dmg:[24,4,2.5],guard:1},qk:{n:"ไม่เหมาะกับร้อย 4",d:"Military −0.5",down:{2:-.5}}},
 "ปวีร์ วิลาศชัยเจริญ":{pa:{n:"เก่ง",d:"โอกาสคริติคอล +15%",crit:.15},ul:{n:"หัวกะทิ",d:"ดาเมจ 28 + Academic×3 ทะลุการ์ด",dmg:[28,0,3],pierce:1},qk:{n:"เอาตัวเองเป็นกลาง",d:"ดาเมจที่ทำ −20%",outMul:.8}},
 "ยศกร ชวรัตนานันท์":{pa:{n:"สู้ตามสเตต",d:"ดาเมจ +5%",dmgUp:.05},ul:{n:"เต็มที่",d:"ดาเมจ 32",dmg:[32]},qk:{n:"ติดผู้หญิง",d:"10% มัวคุยกับสาว เสียเทิร์น",skip:.1}},
 "จุฑาภัทร ดวงจินดา":{pa:{n:"ศิษย์นอเวร",d:"โจมตีหนักคูลดาวน์ลด 1",heavyCd:-1},ul:{n:"กระโดดตื่นเต้น",d:"โจมตี 3 ครั้ง ครั้งละ 11",hits:[3,11]},qk:{n:"ตื่นเต้นกระโดด",d:"12% โจมตีพลาด",miss:.12}},
 "พีรณัฐ เดชสุทธาชีพ":{pa:{n:"ทหารตัวจริง",d:"โจมตีหนักแรงขึ้น 15%",heavyMul:1.15},ul:{n:"บุกทะลวง",d:"ดาเมจ 32 ทะลุการ์ด และทำให้มึน 1 เทิร์น",dmg:[32],pierce:1,stun:1},qk:{n:"นอนเยอะ",d:"10% หลับ เสียเทิร์น (แต่ฟื้น 10 HP)",sleep:[.1,10]}},
 "พีรภาพ เข็มทอง":{pa:{n:"เก่งจัด",d:"โอกาสคริติคอล +20%",crit:.2},ul:{n:"สอบเต็ม",d:"ดาเมจ 24 + Academic×3 คริติคอลแน่นอน",dmg:[24,0,3],critSure:1},qk:{n:"บ่นเยอะ",d:"โดนตี 25% เสียพลังอัลติ 10",enLoss:[.25,10]}},
 "ปณิกต์ เกียรติยุทธชาติ":{pa:{n:"ทำงานเยอะ",d:"ได้พลังอัลติ +8 ทุกแอ็กชัน",enGain:8},ul:{n:"โอทีทั้งคืน",d:"ดาเมจ 22 และรีเซ็ตคูลดาวน์",dmg:[22],resetCd:1},qk:{n:"สึมตอนงานหนัก",d:"HP ต่ำกว่าครึ่ง 25% โจมตีพลาด",missLow:.25}},
 "พรหมพิริยะ อัครเศรษฐโชติ":{pa:{n:"ได้งาน",d:"โจมตีหนัก +3 ดาเมจ",heavyAdd:3},ul:{n:"วีนแตก",d:"ดาเมจ 18 + ยิ่ง HP น้อยยิ่งแรง (สูงสุด +30)",dmg:[18],rage:30},qk:{n:"ขี้วีน",d:"รับดาเมจ +15%",inMul:1.15}},
 "กัญจน์ กลินวิทยา":{pa:{n:"ทำงานเก่ง",d:"โจมตีปกติ +3 ดาเมจ",normalAdd:3},ul:{n:"อารมณ์ดีวันนี้",d:"ดาเมจสุ่ม 15–46",rand:[15,46]},qk:{n:"แล้วแต่อารมณ์",d:"ดาเมจแกว่ง ±25%",wobble:.25}},
 "ฐิรกร เณรยอด":{pa:{n:"เก่งอยู่",d:"ฟื้น HP 2 ทุกต้นเทิร์น",regen:2},ul:{n:"คุยง่ายทำงานง่าย",d:"ฟื้น HP 20 ตั้งการ์ด และดาเมจ 14",heal:20,guard:1,dmg:[14]},qk:{n:"ยังไม่ทราบ",d:"ยังไม่มีใครรู้จุดอ่อน"}},
 "โชติพัฒน์ ศยามพรรณราย":{pa:{n:"เรียนเก่ง",d:"โอกาสคริติคอล +10%",crit:.1},ul:{n:"ตามใจตัวเอง",d:"ดาเมจ 30 ทะลุการ์ด",dmg:[30],pierce:1},qk:{n:"เอาแต่ใจ",d:"การ์ดคูลดาวน์ +1",guardCd:1}},
 "ณดณ บุญบุตตะ":{pa:{n:"ดีขึ้นเรื่อยๆ",d:"ดาเมจ +4% ทุกเทิร์น (สูงสุด +40%)",stack:.04},ul:{n:"หล่อจนตาพร่า",d:"ดาเมจ 18 และทำให้มึน 1 เทิร์น",dmg:[18],stun:1},qk:{n:"ติดหล่อ",d:"10% ส่องกระจก เสียเทิร์น",skip:.1}},
 "พร้อม สุขกิจบำรุง":{pa:{n:"จาก นตท.",d:"ดาเมจทุกท่า +10%",dmgUp:.1},ul:{n:"ฝึกโหด",d:"ดาเมจ 30 + Military×2",dmg:[30,2,2]},qk:{n:"ฝึกโหด",d:"ใช้การ์ด/โจมตีหนัก/อัลติ เสีย HP 3",cost:3}},
 "ภูมิพัฒน์ จิตการค้า":{pa:{n:"ออร่าคนขาว",d:"หลบการโจมตี 10%",dodge:.1},ul:{n:"แสงขาวแห่ง 49",d:"ดาเมจ 26 และฟื้น HP 12",dmg:[26],heal:12},qk:{n:"ไม่รู้ทำงานดีไหม",d:"Workskill −0.5",down:{4:-.5}}},
 "ภูมิ แสงทอง":{pa:{n:"ขยันจัด",d:"ได้พลังอัลติ +10 ทุกแอ็กชัน",enGain:10},ul:{n:"ขยันทั้งวัน",d:"ฟื้น HP 25% และโจมตี 2 ครั้ง ครั้งละ 12",healPct:.25,hits:[2,12]},qk:{n:"มึนเมื่อถูกเร่ง",d:"HP ต่ำกว่าครึ่ง 20% โจมตีพลาด",missLow:.2}},
 "รุ่งรดิศ บุญพงษ์":{pa:{n:"เคนโป",d:"โจมตีปกติตี 2 ครั้ง (ครั้งละ 60%)",double:1},ul:{n:"หมัดเคนโป",d:"โจมตี 5 ครั้ง ครั้งละ 10",hits:[5,10]},qk:{n:"เวรเยิน",d:"10% เสียเทิร์น",skip:.1}},
 "วิศเวศ ตรีวิกรม":{pa:{n:"ผู้ริเริ่ม",d:"เริ่มเกมพร้อมพลังอัลติ 40",startEn:40},ul:{n:"ไอเดียใหม่",d:"ดาเมจ 22 และคูลดาวน์ศัตรู +2",dmg:[22],cdEnemy:2},qk:{n:"เบียวทหาร",d:"20% เปลี่ยนเป็นโจมตีหนัก (ถ้าพร้อม)",toHeavy:.2}},
 "อิทธิพัทธ์ ธีราวัฒนานนท์":{pa:{n:"เป็นงานเป็นการ",d:"การ์ดกันได้ 80% (ปกติ 60%)",guardPow:.8},ul:{n:"จริงจังแล้วนะ",d:"ดาเมจ 30 แล้วตั้งการ์ด",dmg:[30],guard:1},qk:{n:"ขี้เล่น",d:"10% โจมตีพลาด",miss:.1}},
 "ภูดิศ แก้วภักดี":{pa:{n:"ประสานงานเก่ง",d:"เมื่อแพ้ ส่งพลังอัลติ +30 ให้คนถัดไป",onDeathEn:30},ul:{n:"ประสานงาน",d:"ฟื้น HP 25 และรีเซ็ตคูลดาวน์",heal:25,resetCd:1},qk:{n:"ไม่ทราบ",d:"ยังไม่มีใครรู้จุดอ่อน"}},
 "หฤษฎ์ คงคาหลวง":{pa:{n:"ปั่นหัว",d:"15% ทำให้ดาเมจที่ได้รับเหลือครึ่ง",halfIn:.15},ul:{n:"โม้ใหญ่",d:"ดาเมจ 20 และศัตรูเสียพลังอัลติ 50",dmg:[20],drain:50},qk:{n:"ขี้โม้",d:"15% ดาเมจที่ทำเหลือครึ่ง",bluff:.15}},
};
const fxOf=p=>FX[p.name]||{pa:{n:"สู้สุดใจ",d:"ดาเมจ +5%",dmgUp:.05},ul:{n:"เต็มที่",d:"ดาเมจ 30",dmg:[30]},qk:{n:"—",d:"—"}};
const arena=document.getElementById('arena'),arBody=document.getElementById('arBody'),arRound=document.getElementById('arRound');
let G=null;const DECK=3,GUARD_CD=2,HEAVY_CD=3,MP_MAX=100,MP_START=50,MP_REGEN=5,MP_QUICK=8,MP_GUARD=30,MP_HEAVY=30,MP_ULT=40;
let RG_AUTO=false,RG_SPD=1;try{RG_AUTO=localStorage.getItem('rgAuto')==='1';RG_SPD=+localStorage.getItem('rgSpd')||1}catch(e){}
const sleep=ms=>new Promise(r=>setTimeout(r,(RB&&RB.turbo)?15:(RB&&RB.mode==='auto'?(O.anim?ms*.6:Math.min(ms,120)):(O.anim?ms/RG_SPD:Math.min(ms,120)))));
const PATCHES=[
 {v:'2026-11-18-surv',major:1,t:'Survival Update · 18 Nov 2026',n:[
  ['🧟 Survival',['(ยากขึ้น: เลเวลช้าลง ศัตรูอึดขึ้นเรื่อยๆ บอสแรงขึ้น) สู้ไม่รู้จบ ล้มศัตรูเก็บ 💎 เลเวลอัป · อาวุธเสริม 8 แบบ (ถือได้ 5) · พลังพิเศษ 10 แบบ · ทุก 60s เจอ Elite · ทุก 5 นาทีเจอบอส (อาจเป็นตัวลับ ล้มได้ปลดล็อก!)']],
  ['🗺️ แผนที่ใหม่ 8 แบบ (รวม 20)',['🏊 สระว่ายน้ำ ⛸️ ลานน้ำแข็ง 🌀 ห้องวาร์ป 🏀 สนามบาส 🏜️ ทะเลทราย 🩺 ห้องผ่าตัด 🌑 ไฟดับ 🎯 สนามยิงปืน']],
  ['🗓️ Daily',['เหลือด่านเดียว: 👑 Boss Fight รอดให้นานสุด']]]},
 {v:'2026-11-18-tour',major:1,t:'Tournament Update · 18 Nov 2026',n:[
  ['🏆 Tournament',['แพ้คัดออก 8 / 16 คน ดูเองหรือจำลองผล']],
  ['👑 Boss Rush',['เลือกบัฟ 3 รอบ (สุ่ม 3 เลือก 1 จาก 40 แบบ) สู้บอส 5 ตัวติดกัน บอสมี 3 เฟส']],
  ['🗓️ Daily Challenge · 📖 Codex',['รอดให้นานสุดกับบอสยักษ์ประจำวัน ทุกคนเจอเหมือนกัน · Codex รวมท่า คู่ปรับ ซินเนอร์จี แผนที่ บัฟ']],
  ['🗺️ 12 แผนที่',['หอพัก วอร์ด ทางรถไฟ ป้อมเลเซอร์ พื้นสี่สี 🌋 ภูเขาไฟ และอีกมาก']],
  ['🧩 ซินเนอร์จีทีม',['2v2 / 3v3: คลาสเดียวกัน 2 คนขึ้นไปได้โบนัส · 3 คลาสต่างกัน = ทีมสมดุล · 🛏️ รูมเมททีมเดียวกันได้โบนัส']],
  ['✨ อื่นๆ',['🧭 หน้าเลือกตัวละครใหม่ รายชื่ออยู่ด้านข้าง แตะดูท่าก่อนเลือก · 📊 แผงสถานะ 2 ฝั่งใต้สนาม · ⚙️ กฎ Brawl: ใครชนะ 2/3 ก่อน · HP · กล่องบัฟ · Sudden Death · ☠️ Sudden Death หลัง 150 วินาที · สโลว์โมตอนน็อก · 🔊 เสียง · 🎬 รีเพลย์ · เมนูจัดหมวดใหม่']],
  ['⚖️ ปรับสมดุล',['พีรณัฐ ณดณ พีรภาพ รุ่งรดิศ: ท่าใหม่ · พร้อม: อัลติเบาลง · ปรับ HP Brawl อีกหลายคนให้ใกล้ 50%']]]},
 {v:'2026-11-18b-brawl',major:1,t:'Candidate Brawl · 17 Nov 2026',n:[
  ['🗳️ Candidate Brawl',['ผู้สมัครปะทะกันเองแบบเรียลไทม์ 1v1 – 3v3 ทุกคนมีอาวุธ สกิล อัลติเฉพาะตัว']],
  ['⚖️ อื่นๆ',['ท่าใหม่ไม่ซ้ำใคร · คลาสใหม่ 🪓 เบอร์เซิร์กเกอร์ · หน้าเลือกตัวละครค้นหาและกรองได้']]]},];
const PATCH_V=PATCHES[0].v;
function patchNotes(after){arRound.textContent='📋 Patch Notes';
  const sec=n=>n.map(([h,l])=>`<div class="pn-s"><b>${h}</b><ul>${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
  arBody.innerHTML=`<div class="ar-wrap pn"><p class="ar-h">📋 Patch Notes</p>
   ${PATCHES[0].major?`<div class="pn-major">MAJOR UPDATE</div>`:''}<p class="ar-sub pn-v">🆕 ${PATCHES[0].t}</p>${sec(PATCHES[0].n)}
   ${PATCHES.length>1?`<details class="pn-old"><summary>Earlier updates (${PATCHES.length-1})</summary>${PATCHES.slice(1).map(P=>`<p class="pn-ot">${P.major?'⭐ ':''}${P.t}</p>${P.n.map(([h,l])=>l.map(x=>`<p class="pn-ol">• ${esc(x)}</p>`).join('')).join('')}`).join('')}</details>`:''}
   <button class="ar-btn pri" id="pnGo" style="justify-content:center">Enter Battle</button></div>`;
  arBody.scrollTop=0;try{localStorage.setItem('patchSeen',PATCH_V)}catch(e){}
  document.getElementById('pnGo').onclick=()=>(after||menu)()}
function openArena(){arena.hidden=false;document.body.style.overflow='hidden';let seen=null;try{seen=localStorage.getItem('patchSeen')}catch(e){}menu('')}
(function(){const run=()=>{arBody.querySelectorAll('.ar-wrap>button').forEach(b=>{if(b.dataset.stk)return;const t=b.textContent;if(!/กลับ|ทุกหมวด/.test(t))return;b.dataset.stk=1;b.classList.add(b.previousElementSibling?'stk-b':'stk-t')})};new MutationObserver(run).observe(arBody,{childList:true,subtree:true})})();
function mdLaunch(){if(window.mdOpen)return mdOpen();const s=document.createElement('script');s.src='med.js?v=3';s.onload=()=>mdOpen();document.head.appendChild(s)}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#medBtn'))mdLaunch()});
function cmLaunch(){if(window.cmOpen)return cmOpen();const s=document.createElement('script');s.src='cmd.js?v=3';s.onload=()=>cmOpen();s.onerror=()=>alert('โหลดผู้บังคับหมู่ไม่สำเร็จ ลองใหม่อีกครั้ง');document.head.appendChild(s)}
function dleLaunch(m){if(window.dleOpen)return dleOpen(m);const s=document.createElement('script');s.src='dle.js?v=3';s.onload=()=>dleOpen(m);s.onerror=()=>alert('โหลด 49-dle ไม่สำเร็จ ลองใหม่อีกครั้ง');document.head.appendChild(s)}
function wrLaunch(){if(window.wrOpen)return wrOpen();const s=document.createElement('script');s.src='rush.js?v=2';s.onload=()=>wrOpen();s.onerror=()=>alert('โหลดเวรวุ่นไม่สำเร็จ ลองใหม่อีกครั้ง');document.head.appendChild(s)}
function wlLaunch(){if(window.wlOpen)return wlOpen();const s=document.createElement('script');s.src='ward.js?v=2';s.onload=()=>wlOpen();document.head.appendChild(s)}
function kdLaunch(){if(window.kdOpen)return kdOpen();const s=document.createElement('script');s.src='rpg.js?v=30';s.onload=()=>kdOpen();s.onerror=()=>alert('โหลด Kardia ไม่สำเร็จ ลองใหม่อีกครั้ง');document.head.appendChild(s)}
function tdLaunch(){arena.hidden=false;document.body.style.overflow='hidden';document.getElementById('arTitle').textContent='🏯 Attack on Thos';if(window.TD)return TD.open();arBody.innerHTML='<p class="ar-sub" style="text-align:center">⏳ กำลังโหลด Attack on Thos…</p>';const s=document.createElement('script');s.src='td.js?v=13';s.onload=()=>TD.open();s.onerror=()=>{arBody.innerHTML='<p class="ar-sub">โหลดไม่สำเร็จ ลองใหม่อีกครั้ง</p>'};document.head.appendChild(s)}
function closeArena(){arena.hidden=true;document.body.style.overflow='';G=null}
document.getElementById('battleBtn').onclick=openArena;document.getElementById('arX').onclick=closeArena;
function sv(p,i){const w=fxOf(p).qk;let v=p.s[i];if(w.down&&w.down[i])v+=w.down[i];return v}
const maxHP=p=>Math.round(p.ov*10+20);
/* ---------- starting choice ---------- */
function stPick(title,sub,opts){return new Promise(res=>{arBody.innerHTML=`<div class="ar-wrap"><p class="ar-h">${title}</p><p class="ar-sub">${sub}</p>
   ${opts.map((o,k)=>`<button class="ar-btn" data-v="${k}"><span class="ic">${o.ic}</span><span>${esc(o.n)}<small>${esc(o.d)}</small></span></button>`).join('')}</div>`;
  arBody.scrollTop=0;arBody.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>res(+b.dataset.v))})}
async function startChoice(){const its=rgShuf(Object.keys(RG_IT).filter(k=>RG_IT[k].t===1)).slice(0,3),cos=rgShuf(Object.keys(RG_CO).filter(k=>RG_CO[k].t===1&&k!=='leave'&&k!=='adren')).slice(0,3);
  const a=await stPick('🎒 เลือกไอเทมเริ่มต้น','เลือก 1 ชิ้นติดตัวไปตั้งแต่ต้น',its.map(k=>({ic:RG_IT[k].ic,n:RG_IT[k].n,d:TIERN[1]+' · '+RG_IT[k].d})));
  const b=await stPick('🧪 เลือกของใช้เริ่มต้น','เลือก 1 ชิ้นใส่กระเป๋า (มี 💉 Adrenaline ให้อยู่แล้ว)',cos.map(k=>({ic:RG_CO[k].ic,n:RG_CO[k].n,d:RG_CO[k].d})));
  return [its[a],cos[b]]}
/* ---------- difficulty: ปี 1 – ปี 6 ---------- */
const HARD={rogue:['🔥 ศัตรู HP +15%','💸 ราคาร้าน +20%','⚔️ ศัตรูดาเมจ +10%','🛌 ไม่ฟื้นระหว่างชั้น','👑 บอสเริ่มไฟต์ด้วย Ult เต็ม'],
 auto:['🔥 ศัตรู HP +15%','💸 เงินเริ่มต้น −3','⚔️ ศัตรูดาเมจ +10%','🩹 เริ่มด้วย HP 80','👑 บอสเริ่มไฟต์ด้วย Ult เต็ม']};
const HARD_K={rogue:'rgHardMax',auto:'acHardMax'};
function hardMax(m){try{return +localStorage.getItem(HARD_K[m])||0}catch(e){return 0}}
function hardWin(m,l){if(l>=hardMax(m)&&l<5){try{localStorage.setItem(HARD_K[m],l+1)}catch(e){}return l+1}return 0}
let RG_HARDSEL=0;try{RG_HARDSEL=Math.min(+localStorage.getItem('rgHardSel')||0,hardMax('rogue'))}catch(e){}
function hardRow(m,sel){const mx=hardMax(m);return `<div class="hd"><p class="mv-s">🎓 ระดับความยาก</p><div class="hd-b">${[0,1,2,3,4,5].map(l=>`<button data-hd="${l}" class="${l===sel?'on':''}" ${l>mx?'disabled':''}>${l>mx?'🔒':''}${l+1}</button>`).join('')}</div>
  <small>${sel?HARD[m].slice(0,sel).join(' · '):'ปกติ'}${mx<5?` · ชนะที่ระดับ ${mx+1} เพื่อปลดล็อกระดับ ${mx+2}`:' · ปลดล็อกครบแล้ว'}</small></div>`}
/* ---------- custom rules (Versus Bot / Local Play) ---------- */
const QR_DEF=[['hp','❤️ HP เริ่ม',[1,.5,.75,1.5,2],v=>'×'+v],['dmg','⚔️ ดาเมจ',[1,.75,1.25,1.5,2],v=>'×'+v],['mp','🔵 Mana เริ่ม',[50,0,100],v=>v],['ult','⚡ Ult เริ่ม',[0,50,100],v=>v],
 ['trump','🃏 ไพ่ตาย',[1,0],v=>v?'เปิด':'ปิด'],['lim','⏱️ จำกัดรอบ',[0,10,15,25],v=>v?v+' รอบ':'ไม่จำกัด']];
function qrGet(){if(NET_QR)return Object.assign({},NET_QR);let r={};try{r=JSON.parse(localStorage.getItem('qbRules')||'{}')}catch(e){}QR_DEF.forEach(([k,,o])=>{if(!o.includes(r[k]))r[k]=o[0]});return r}
function qrSet(r){try{localStorage.setItem('qbRules',JSON.stringify(r))}catch(e){}}
function qrCustom(r){return QR_DEF.some(([k,,o])=>r[k]!==o[0])}
function qrApply(all){const r=qrGet();if(!qrCustom(r))return;
  all.forEach(F=>{if(r.hp!==1){F.hpBonus=(F.hpBonus||0)+Math.round(rgMaxHp(F)*(r.hp-1));F.hp=rgMaxHp(F)}if(r.dmg!==1)F.acDmg=(F.acDmg||0)+(r.dmg-1);F.mp=r.mp;F.ult=Math.max(F.ult,r.ult);if(!r.trump){F.trumpUsed=true;F.trumpOff=true}});
  RB.lim=r.lim;RB.log.push('⚙️ กฎเอง: '+QR_DEF.filter(([k,,o])=>r[k]!==o[0]).map(([k,n,,f])=>n+' '+f(r[k])).join(' · '))}
/* ---------- picker QoL: search / sort / class filter ---------- */
let PK={q:'',sort:'def',role:'all'};
const PK_SORT=[['def','ค่าเริ่มต้น'],['name','ชื่อ ก–ฮ'],['ov','ค่าพลังรวม ↓'],['hp','HP (Brawl) ↓'],['wins','ชนะ Brawl ↓'],['role','จัดกลุ่มตามคลาส'],['secret','ตัวลับก่อน']];
function pkAttrs(p,cd){const r=cd?roleOf(p):brClassOf(p),k=(typeof brKit==='function')?brKit(p).t:'';return `${typeof KT_ON!=='undefined'&&KT_ON&&p.name===KT.n?'data-kt="1" ':''}data-pn="${esc((p.name+' '+k+' '+(cd?ROLES:BR_CLS)[r].n).toLowerCase())}" data-pr="${r}" data-po="${p.ov.toFixed(2)}" data-ph="${typeof brHP==='function'?brHP(p):0}" data-pw="${(typeof brWins==='function'?brWins()[p.name]:0)||0}" data-ps="${p.secret?1:0}" data-pt="${esc(p.name)}"${p.superS?' data-sup="1"':''}${p.farmS?' data-farm="1"':''}${p.agentS?' data-agent="1"':''}`}
const pkRole=p=>{const r=BR_CLS[brClassOf(p)];return `<span class="pk-rc" title="${r.n}">${r.ic}</span>`};const pkRoleC=p=>{const r=ROLES[roleOf(p)];return `<span class="pk-rc" title="${r.n}">${r.ic}</span>`};
function pkBar(cd){const RS=cd?ROLES:BR_CLS;if(PK.role!=='all'&&!RS[PK.role])PK.role='all';return `<div class="pk"${cd?' data-cd="1"':''}><div class="pk-bar"><input class="pk-q" type="search" placeholder="🔍 ค้นหาชื่อ ฉายา หรือคลาส" value="${esc(PK.q)}"><select class="pk-s" aria-label="เรียงตาม">${PK_SORT.map(([k,l])=>`<option value="${k}" ${PK.sort===k?'selected':''}>${l}</option>`).join('')}</select></div>
  <div class="pk-roles">${['all',...Object.keys(RS)].map(k=>`<button type="button" data-pk="${k}" class="${PK.role===k?'on':''}">${k==='all'?'ทั้งหมด':RS[k].ic+' '+RS[k].n}</button>`).join('')}</div><small class="pk-n"></small></div>`}
function pkApply(root){const tiles=[...root.querySelectorAll('[data-pn]')],q=PK.q.trim().toLowerCase(),RO=Object.keys(root.querySelector('[data-cd]')?ROLES:BR_CLS);let shown=0;
  const key={def:(t,k)=>k,name:t=>t.dataset.pt,ov:t=>-t.dataset.po,hp:t=>-t.dataset.ph,wins:t=>-t.dataset.pw,role:t=>RO.indexOf(t.dataset.pr),secret:t=>-t.dataset.ps}[PK.sort]||((t,k)=>k);
  const arr=tiles.map((t,k)=>[t,key(t,k),k]);arr.sort((a,b)=>typeof a[1]==='string'?a[1].localeCompare(b[1],'th'):(a[1]-b[1])||(a[2]-b[2]));
  arr.forEach(([t],k)=>{t.style.order=k;const ok=(!q||t.dataset.pn.includes(q))&&(PK.role==='all'||t.dataset.pr===PK.role);t.style.display=ok?'':'none';if(ok)shown++});
  root.querySelectorAll('[data-lk]').forEach(t=>{t.style.order=9999;t.style.display=(q||PK.role!=='all')?'none':''});const n=root.querySelector('.pk-n');if(n)n.textContent=`แสดง ${shown}/${tiles.length} คน`}
const SIL_IMG='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 125"><rect width="100" height="125" fill="#1b1520"/><circle cx="50" cy="44" r="21" fill="#3b3142"/><path d="M8 125c3-30 20-44 42-44s39 14 42 44z" fill="#3b3142"/><text x="50" y="54" font-size="26" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#8c7d95">?</text></svg>');
function secLkInject(root){if(root&&root.querySelector&&root.querySelector('.cs-r'))return;/* REALISM has nobody of these */let u=[];try{u=secUnlocked()}catch(e){}const lk=SECRET.filter(p=>!u.includes(p.name));if(!lk.length)return;
  root.querySelectorAll('.sim-pick,.dr-grid,.pk2-side').forEach(g=>{if(g.dataset.nolk!=null||g.dataset.lkDone)return;const t=g.querySelector('[data-pn]');if(!t)return;g.dataset.lkDone=1;
    const dr=t.classList.contains('dr'),side=t.classList.contains('pk2-t');
    g.insertAdjacentHTML('beforeend',lk.map(()=>dr?`<button class="dr lk" disabled data-lk aria-label="ตัวลับที่ยังไม่ปลดล็อก"><img src="${SIL_IMG}" alt=""><span class="dr-n">???</span><span class="sec-b">🔒</span></button>`:`<button class="sp lk${side?' pk2-t':''}" disabled data-lk aria-label="ตัวลับที่ยังไม่ปลดล็อก"><img src="${SIL_IMG}" alt=""><b>???</b>${side?'':'<small>🔒 ตัวลับ</small>'}</button>`).join(''))})}
function pkWire(root){try{secLkInject(root)}catch(e){}const q=root.querySelector('.pk-q'),s=root.querySelector('.pk-s');if(!q)return;q.oninput=()=>{PK.q=q.value;pkApply(root)};s.onchange=()=>{PK.sort=s.value;pkApply(root)};
  root.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>{PK.role=b.dataset.pk;root.querySelectorAll('[data-pk]').forEach(x=>x.classList.toggle('on',x===b));pkApply(root)});pkApply(root)}
/* ===================== SIMULATION MODES ===================== */
function simScr(h){arBody.innerHTML=`<div class="ar-wrap sim">${h}</div>`;arBody.scrollTop=0}
function simWait(){return new Promise(res=>arBody.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>res(b.dataset.v)))}
const simCl=(x,a,b)=>Math.max(a,Math.min(b,x));
const simCh=v=>simCl(.2+v*.14,.1,.95);
function simTraits(p){const n=p.notes||{},pr=(n.pros||[]).join(' '),co=(n.cons||[]).join(' '),t=new Set();
  if(/นอน|หลับ/.test(co))t.add('sleepy');if(/ขี้เกียจ/.test(co))t.add('lazy');if(/หิว|กินเยอะ|กินจุ/.test(co))t.add('hungry');if(/ติดเมีย|ติดแฟน|ติดผู้หญิง|พี่กิ๊ฟ|คอลเมีย/.test(co+pr))t.add('gf');
  if(/เรียนเก่ง|หัวดี|เก่งจัด|หัวกะทิ/.test(pr)||p.s[0]>=4.5)t.add('smart');if(p.s[3]>=4||/คุย/.test(pr))t.add('social');if(p.s[2]>=4||/ทหาร|นตท/.test(pr))t.add('soldier');if(/ขี้เกียจ|เท|ตามใจ/.test(co))t.add('lazy');return t}
const SIM_TR={sleepy:'😴 นอนเยอะ',hungry:'🍜 หิวบ่อย',gf:'💌 ติดแฟน',smart:'🧠 หัวดี',social:'💬 คุยเก่ง',soldier:'🪖 สายทหาร',lazy:'🛋️ ขี้เกียจ'};
const SIM_TRD={sleepy:'งีบได้พลังเพิ่ม แต่บางทีตื่นสาย',hungry:'อาหารช่วยมากขึ้น',gf:'แฟนโทรมาบ่อย',smart:'อ่านได้ผล +20%',social:'ได้ชีทจากเพื่อนง่าย',soldier:'ผ่านเรียกแถวง่าย',lazy:'อ่านแล้วเครียดกว่าคนอื่น'};
const simChips=t=>[...t].map(k=>`<span class="role-chip" title="${SIM_TRD[k]}">${SIM_TR[k]}</span>`).join('');
const simBar=(l,v,c,mx=100)=>`<div class="sb"><span>${l}</span><span class="sbt"><i class="${c}" style="width:${simCl(v/mx*100,0,100)}%"></i></span><b>${Math.round(v)}</b></div>`;
function simPick(title,sub,n,pool,go){let sel=[];const draw=()=>{simScr(`<p class="ar-h">${title}</p><p class="ar-sub">${sub}</p>
   ${pkBar(1)}<div class="sim-pick">${pool.map(p=>`<button class="sp ${sel.includes(p.i)?'on':''}" data-v="${p.i}" ${pkAttrs(p,1)}>${pkRoleC(p)}<img src="${p.img}" alt=""><b>${esc(pkN(p))}</b><small>${[...simTraits(p)].slice(0,2).map(k=>SIM_TR[k]).join(' ')||'—'}</small></button>`).join('')}</div>
   <button class="ar-btn pri" data-v="go" ${sel.length!==n?'disabled':''} style="justify-content:center">${go} (${sel.length}/${n})</button><button class="ar-btn" data-v="back" style="justify-content:center">กลับเมนู</button>`);
   pkWire(arBody);simWait().then(v=>{if(v==='back')return menu();if(v==='go')return res(sel);const i=+v;if(sel.includes(i))sel=sel.filter(x=>x!==i);else{if(n===1)sel=[i];else if(sel.length<n)sel.push(i)}draw()})};let res;const pr=new Promise(r=>res=r);draw();return pr}

/* ---------- 📅 Hell Week ---------- */
let HW=null;const HW_SLOT=['🌅 เช้า','☀️ บ่าย','🌙 กลางคืน'],HW_DAY=['จันทร์','อังคาร','พุธ','พฤหัส'];
const HW_C={
 read:{ic:'📚',n:'อ่านชีท',d:'พร้อมสอบ ++ · พลัง − · เครียด +',f:h=>{const g=Math.round((8+h.p.s[0]*2)*(h.t.has('smart')?1.2:1)*(h.st>70?.6:1));h.r+=g;h.en-=15;h.st+=h.t.has('lazy')?9:5;return `พร้อมสอบ +${g}${h.st>70?' (เครียดจนอ่านไม่ค่อยเข้า)':''}`}},
 group:{ic:'👥',n:'ติวกับเพื่อน',d:'พร้อมสอบ + · เครียด −',f:h=>{const g=Math.round(5+h.p.s[3]*1.5);h.r+=g;h.en-=10;h.st-=5;return `พร้อมสอบ +${g} · เครียด −5`}},
 coffee:{ic:'☕',n:'กาแฟ',d:'พลัง ++ · เครียด +',f:h=>{h.coffee=(h.coffee||0)+1;h.en+=25;const s=h.coffee>=4?18:8;h.st+=s;return `พลัง +25 · เครียด +${s}${h.coffee>=4?` (แก้วที่ ${h.coffee} ใจสั่นแล้ว)`:''}`}},
 nap:{ic:'😴',n:'งีบ',d:'พลัง ++ (กลางคืนได้เยอะ) · เครียด −',f:(h,sl)=>{let e=sl===2?45:25;if(h.t.has('sleepy'))e+=10;h.en+=e;h.st-=8;h.r-=1;if(h.t.has('sleepy')&&Math.random()<.2){h.skip=1;return `พลัง +${e} · ตื่นสาย! เสียช่วงถัดไป`}return `พลัง +${e} · เครียด −8`}},
 food:{ic:'🍜',n:'กินกับเพื่อน',d:'เครียด −− · พลัง + · อาจได้ชีท',f:h=>{const m=h.t.has('hungry')?1.5:1,a=Math.round(15*m),b=Math.round(10*m);h.st-=a;h.en+=b;if(Math.random()<.2+h.p.s[3]*.07+(h.t.has('social')?.1:0)){h.r+=6;return `เครียด −${a} · ได้ชีทสรุปจากเพื่อน! พร้อมสอบ +6`}return `เครียด −${a} · พลัง +${b}`}},
 gym:{ic:'🏃',n:'ออกกำลังกาย',d:'เครียด −− · พลัง −',f:h=>{h.st-=12;const c=h.p.s[1]>=4?3:10;h.en-=c;return `เครียด −12 · พลัง −${c}`}},
 cram:{ic:'🔥',n:'อ่านโต้รุ่ง',d:'กลางคืน · พร้อมสอบ +++ · พลัง −−− · เครียด ++',night:1,f:h=>{const g=Math.round((14+h.p.s[0]*3)*(h.t.has('smart')?1.2:1)*(h.st>70?.6:1));h.r+=g;h.en-=35;h.st+=15;return `พร้อมสอบ +${g} · พลัง −35 · เครียด +15`}},
 phone:{ic:'📱',n:'ไถมือถือ',d:'เครียด − · เสียเวลา',f:h=>{h.st-=10;h.r-=1;return 'เครียด −10 · เผลอไถไปชั่วโมงนึง'}},
 ward:{ic:'🏥',n:'ขึ้นวอร์ด (บังคับ)',d:'Workskill ช่วยให้ได้ความรู้',forced:1,f:h=>{const g=Math.round(3+h.p.s[4]*2);h.r+=g;h.en-=15;h.st+=5;return `ราวด์กับอาจารย์ พร้อมสอบ +${g} · พลัง −15`}},
 drill:{ic:'🪖',n:'เรียกแถวด่วน (บังคับ)',d:'เช็ก Military',forced:1,f:h=>{const c=simCh(h.p.s[2]+(h.t.has('soldier')?.6:0));if(Math.random()<c){h.st-=5;return `ผ่านฉลุย (${Math.round(c*100)}%) · เครียด −5`}h.en-=15;h.st+=12;return `โดนทำโทษ (${Math.round(c*100)}%) · พลัง −15 · เครียด +12`}}};
const HW_EV=[
 {n:'👨‍🏫 อาจารย์เรียกถามกลางราวด์',o:[{l:'ตอบเลย',s:0,y:h=>{h.r+=6;h.st-=5;return 'ตอบถูก! อาจารย์ชม พร้อมสอบ +6'},no:h=>{h.st+=15;return 'ตอบผิด โดนสวด เครียด +15'}},{l:'ทำเป็นจดโน้ต',y:h=>{h.st+=5;return 'รอดตัว แต่ใจเต้น เครียด +5'}}]},
 {n:'📄 เพื่อนแชร์โพยในไลน์กลุ่ม',o:[{l:'อ่านเลย',y:h=>{h.r+=8;h.en-=5;return 'พร้อมสอบ +8'}},{l:'เก็บไว้อ่านทีหลัง',y:h=>{h.r+=3;return 'พร้อมสอบ +3'}}]},
 {n:'⚡ ไฟดับทั้งหอ',o:[{l:'อ่านใต้ไฟฉาย',y:h=>{h.r+=4;h.en-=15;return 'พร้อมสอบ +4 · พลัง −15'}},{l:'นอนเลย',y:h=>{h.en+=20;h.r-=2;return 'พลัง +20'}}]},
 {n:'💌 แฟนโทรมา',c:h=>h.t.has('gf')||Math.random()<.3,o:[{l:'คุยยาวๆ',y:h=>{h.st-=20;h.en-=10;h.r-=3;return 'เครียด −20 แต่เวลาหายไปเยอะ'}},{l:'ขอวางก่อนนะ',y:h=>{h.st+=10;return 'โดนงอน เครียด +10'}}]},
 {n:'🍱 ข้าวกล่องมาส่งที่หอ',o:[{l:'กินเลย',y:h=>{const m=h.t.has('hungry')?1.5:1;h.st-=Math.round(8*m);h.en+=Math.round(10*m);return 'อิ่มสบาย เครียดลด พลังเพิ่ม'}}]},
 {n:'🪖 รุ่นพี่เรียกพบ',o:[{l:'ไปตามนัด',s:2,y:h=>{h.st-=5;return 'รุ่นพี่ปล่อยไว ได้กำลังใจด้วย'},no:h=>{h.en-=15;h.st+=10;return 'โดนซ่อม พลัง −15 · เครียด +10'}},{l:'แกล้งหลับ',y:h=>{h.st+=12;return 'กลัวโดนตามตัว เครียด +12'}}]},
 {n:'🤒 เริ่มเป็นหวัด',o:[{l:'กินพาราแล้วนอน',y:h=>{h.en+=15;h.r-=3;return 'พลัง +15 · อ่านไม่ได้ไปพักนึง'}},{l:'ฝืนอ่านต่อ',y:h=>{h.r+=3;h.st+=12;h.en-=10;return 'พร้อมสอบ +3 · แต่ทรมาน'}}]},
 {n:'🎂 วันเกิดเพื่อนในหอ',o:[{l:'ไปฉลอง',y:h=>{h.st-=20;h.en-=15;return 'เครียด −20 · พลัง −15'}},{l:'ฝากของขวัญไว้',y:h=>{h.st+=3;return 'อดไปสนุก เครียด +3'}}]},
 {n:'😴 เผลอหลับบนชีท',c:h=>h.t.has('sleepy'),o:[{l:'ช่างมัน',y:h=>{h.en+=20;h.r-=4;return 'พลัง +20 · พร้อมสอบ −4'}}]},
 {n:'🍗 หิวตอนตีสอง',c:h=>h.t.has('hungry'),o:[{l:'ออกไปเซเว่น',y:h=>{h.st-=10;h.en-=5;return 'เครียด −10'}},{l:'ทนเอา',y:h=>{h.st+=8;return 'ท้องร้อง เครียด +8'}}]},
 {n:'🧑‍🤝‍🧑 เพื่อนขอให้ช่วยติว',o:[{l:'ช่วยติว',s:3,y:h=>{h.r+=5;h.st-=3;return 'สอนเพื่อนแล้วตัวเองเข้าใจขึ้น พร้อมสอบ +5'},no:h=>{h.en-=10;h.st+=5;return 'อธิบายไม่รู้เรื่องทั้งคู่ พลัง −10'}},{l:'ขอโทษนะ ไม่ว่าง',y:h=>{h.st+=4;return 'รู้สึกผิดนิดหน่อย'}}]},
 {n:'📱 ไลน์กลุ่มเด้ง 99+',o:[{l:'ไล่อ่าน',y:h=>{h.st+=5;h.r+=2;return 'ได้ข่าวขอบเขตสอบ พร้อมสอบ +2 · เครียด +5'}},{l:'ปิดเสียง',y:h=>{h.st-=3;return 'สงบใจ เครียด −3'}}]}];
function hwNew(i){return {i,p:RGP[i],day:0,slot:0,r:0,en:80,st:20,log:[],msg:'',evN:0}}
function hwHydrate(h){h.p=RGP[h.i];h.t=simTraits(h.p);return h}
async function hwStart(){const pool=draftPool();const [i]=await simPick('📅 Hell Week','เลือก 1 คนเพื่อเอาตัวรอดสัปดาห์ก่อนสอบใหญ่ · จันทร์–พฤหัส วันละ 3 ช่วง · สอบวันศุกร์',1,pool,'เริ่มสัปดาห์');HW=hwHydrate(hwNew(i));hwSlot()}
function hwHead(h){return `<div class="rg-head"><span>📅 ${HW_DAY[h.day]} · ${HW_SLOT[h.slot]}</span><span>สอบวันศุกร์</span></div>
  <div class="hw-me"><img src="${h.p.img}" alt=""><div><b>${esc(h.p.name)}</b><div>${simChips(h.t)}</div></div></div>
  ${simBar('📖 พร้อมสอบ',h.r,'r',100)}${simBar('⚡ พลัง',h.en,'en')}${simBar('😵 เครียด',h.st,h.st>=70?'st hi':'st')}`}
function hwFix(h){h.en=simCl(h.en,0,100);h.st=simCl(h.st,0,100);h.r=simCl(h.r,0,120)}
async function hwSlot(){const h=HW;svPut('hell',h);
  if(h.day>3)return hwExam();
  arRound.textContent='📅 Hell Week';
  if(h.skip){h.skip=0;h.log.push(`${HW_DAY[h.day]} ${HW_SLOT[h.slot]}: 💤 เสียช่วงนี้ไป`);h.msg='💤 ช่วงนี้หายไป…';return hwNext()}
  let hand;const forced=h.day===1&&h.slot===1?'ward':h.day===2&&h.slot===0?'drill':null;
  if(forced)hand=[forced];else{const ks=Object.keys(HW_C).filter(k=>!HW_C[k].forced&&(!HW_C[k].night||h.slot===2));hand=rgShuf(ks).slice(0,4);if(h.slot===2&&!hand.includes('nap'))hand[3]='nap'}
  simScr(`${hwHead(h)}${h.msg?`<div class="qb-ev">${h.msg}</div>`:''}
   <p class="mv-s">${forced?'⚠️ ช่วงนี้บังคับ':'🃏 เลือก 1 กิจกรรม'}</p>
   ${hand.map(k=>{const c=HW_C[k];return `<button class="ar-btn" data-v="${k}"><span class="ic">${c.ic}</span><span>${c.n}<small>${c.d}</small></span></button>`}).join('')}
   <div class="log">${h.log.slice(-4).reverse().map(esc).join('<br>')}</div>
   <button class="ar-btn" data-v="menu" style="justify-content:center">💾 พักไว้ก่อน (กลับเมนู)</button>`);
  const v=await simWait();if(v==='menu')return menu();
  const c=HW_C[v],txt=c.f(h,h.slot);hwFix(h);h.log.push(`${HW_DAY[h.day]} ${HW_SLOT[h.slot]}: ${c.ic} ${c.n} · ${txt}`);h.msg=`${c.ic} ${txt}`;
  if(h.en<=0){h.en=30;h.skip=1;h.msg+='<br>😵 หมดแรงหลับคาโต๊ะ! เสียช่วงถัดไป';h.log.push('😵 หมดแรง')}
  if(h.st>=100){h.st=60;h.r=Math.max(0,h.r-5);h.skip=1;h.msg+='<br>🤯 เครียดจนเบลอ! พร้อมสอบ −5 และเสียช่วงถัดไป';h.log.push('🤯 เครียดจัด')}
  if(!forced&&Math.random()<.35)await hwEvent(h);
  hwNext()}
function hwNext(){const h=HW;h.slot++;if(h.slot>2){h.slot=0;h.day++;h.coffee=0}hwSlot()}
async function hwEvent(h){const pool=HW_EV.filter(e=>!e.c||e.c(h));const e=rgPick(pool);
  simScr(`${hwHead(h)}<div class="qb-ev"><b>${e.n}</b></div>
   ${e.o.map((o,k)=>`<button class="ar-btn" data-v="${k}"><span>${o.l}${o.s!=null?`<small>เช็ก ${LABELS[o.s]} · โอกาส ${Math.round(simCh(h.p.s[o.s])*100)}%</small>`:''}</span></button>`).join('')}`);
  const o=e.o[+await simWait()];let t;if(o.s!=null)t=Math.random()<simCh(h.p.s[o.s])?o.y(h):o.no(h);else t=o.y(h);hwFix(h);h.msg+=`<br>${e.n.split(' ')[0]} ${t}`;h.log.push(`${e.n}: ${t}`)}
async function hwExam(){const h=HW;svDel('hell');arRound.textContent='📝 สอบวันศุกร์';
  const Q=[['MCQ ชุด 1',0],['MCQ ชุด 2',0],['Case วอร์ด',4],['OSCE ซักประวัติ',3],['Long case',0]];let ok=0;const res=[];
  for(const [n,s] of Q){const pc=simCl(.12+Math.min(h.r,100)/100*.6+h.p.s[s]/5*.25-(h.st>=70?.12:0)-(h.en<20?.08:0),.05,.95);const y=Math.random()<pc;if(y)ok++;res.push([n,s,pc,y]);
    simScr(`<p class="ar-h">📝 สอบวันศุกร์</p>${res.map(([n,s,pc,y])=>`<div class="hw-q ${y?'y':'n'}"><span>${y?'✅':'❌'} ${n}</span><small>${LABELS[s]} + พร้อมสอบ · ${Math.round(pc*100)}%</small></div>`).join('')}`);await sleep(O.anim?650:120)}
  const g=['F','F','D','C','B','A'][ok],gt={A:'🏆 ท็อปของรุ่น!',B:'✅ ผ่านสบาย',C:'✅ ผ่าน',D:'😬 เฉียดฉิว',F:'💀 ติด F ต้องสอบซ่อม'}[g];
  let best={};try{best=JSON.parse(localStorage.getItem('hwBest')||'{}')}catch(e){}const rank='FDCBA',old=best[h.p.name];if(!old||rank.indexOf(g)>rank.indexOf(old)){best[h.p.name]=g;try{localStorage.setItem('hwBest',JSON.stringify(best))}catch(e){}}
  let sec=null;if(false){const lk=SECRET.filter(p=>!p.pcm&&!p.codeOnly&&!secUnlocked().includes(p.name));if(lk.length){sec=rgPick(lk);try{const u=secUnlocked();u.push(sec.name);secSave(u)}catch(e){}}}
  simScr(`<div class="win"><p class="ar-sub">ผลสอบของ ${esc(nm1(h.p.name))}</p><p class="big hw-g g${g}">${g}</p><p class="ar-h" style="font-size:20px">${gt}</p>
   <p class="ar-sub">ถูก ${ok}/5 · พร้อมสอบ ${Math.round(h.r)} · พลัง ${Math.round(h.en)} · เครียด ${Math.round(h.st)}${old?` · เกรดที่ดีที่สุดเดิม: ${old}`:''}</p>
   ${res.map(([n,s,pc,y])=>`<div class="hw-q ${y?'y':'n'}"><span>${y?'✅':'❌'} ${n}</span><small>${Math.round(pc*100)}%</small></div>`).join('')}
   ${sec?`<div class="sec-drop"><p>✨ พบตัวลับ!</p><img src="${sec.img}" alt=""><b>${esc(sec.name)}</b><small>${RAR[sec.rar]} · ปลดล็อกแล้ว ใช้ได้ในทุกโหมด</small></div>`:''}
   <div class="ar-row" style="margin-top:12px"><button class="ar-btn" data-v="same" style="justify-content:center">🔁 คนเดิม</button><button class="ar-btn pri" data-v="new">เลือกคนใหม่</button></div>
   <button class="ar-btn" data-v="menu" style="justify-content:center">กลับเมนู</button></div>`);
  const v=await simWait();if(v==='same'){HW=hwHydrate(hwNew(h.i));return hwSlot()}if(v==='new')return hwStart();menu()}

/* ---------- 🏢 Dorm Manager ---------- */
let DM=null;const DM_WEEKS=12;
const DM_DUTY={study:{ic:'📚',n:'ติว'},clean:{ic:'🧹',n:'เวรหอ'},drill:{ic:'🪖',n:'ซ้อมพิธี'},cook:{ic:'🍳',n:'ทำกับข้าว'},rest:{ic:'😴',n:'พัก'}};
const DM_DD={study:'เกรด ↑ (Academic) · Mood −',clean:'ความสะอาดหอ ↑ (Workskill) · Mood −',drill:'คะแนนระเบียบ ↑ (Military) · HP −',cook:'ทุกคน Mood ↑',rest:'HP ↑↑ · Mood ↑ · เกรด −'};
const DM_UP={ac:{ic:'❄️',n:'แอร์ใหม่',c:80,d:'ทุกคน HP +4 และ Mood +2 ทุกสัปดาห์'},lib:{ic:'📖',n:'ห้องอ่านหนังสือ',c:70,d:'ติวได้ผล +50%'},gym:{ic:'🏋️',n:'ยิมหอ',c:60,d:'ซ้อมพิธีไม่เสีย HP'},wifi:{ic:'📶',n:'Wi-Fi แรง',c:50,d:'ทุกคน Mood +3 ทุกสัปดาห์'},micro:{ic:'🍲',n:'ไมโครเวฟ',c:40,d:'ทำกับข้าวได้ผล ×2'},mop:{ic:'🧴',n:'ชุดทำความสะอาด',c:40,d:'เวรหอได้ผล +50%'}};
const dmP=r=>RGP[r.i],dmT=r=>simTraits(dmP(r));
function dmChem(a,b){if(!a||!b)return {v:0,t:'อยู่คนเดียว'};const ta=dmT(a),tb=dmT(b),o=[];let v=0;
  if(roleOf(dmP(a))===roleOf(dmP(b))){v+=2;o.push('บทบาทเดียวกัน')}if(ta.has('social')&&tb.has('social')){v+=2;o.push('คุยถูกคอ')}
  if((ta.has('sleepy')&&tb.has('social'))||(tb.has('sleepy')&&ta.has('social'))){v-=3;o.push('คนนึงจะนอน อีกคนจะคุย')}
  if(ta.has('gf')&&tb.has('gf')){v+=1;o.push('ปรึกษาเรื่องแฟนกัน')}if(ta.has('hungry')&&tb.has('hungry')){v+=2;o.push('หาของกินด้วยกัน')}
  if((ta.has('smart')&&tb.has('lazy'))||(tb.has('smart')&&ta.has('lazy'))){v-=2;o.push('ขยันกับขี้เกียจ')}
  return {v,t:o.join(' · ')||'ปกติ'}}
function dmRooms(){const m={};DM.res.forEach(r=>{(m[r.room]=m[r.room]||[]).push(r)});return Object.keys(m).sort().map(k=>m[k])}
const dmAvg=k=>DM.res.length?DM.res.reduce((a,r)=>a+r[k],0)/DM.res.length:0;
function dmScore(){return Math.round(dmAvg('mood')*.25+dmAvg('gr')*.35+DM.clean*.2+DM.mil*.2)}
async function dmStart(){const pool=rgShuf(draftPool()).slice(0,10);const sel=await simPick('🏢 Dorm Manager','คุณคือหัวหน้าหอ เลือก 6 คนเข้าหอ (จัดเป็นห้องละ 2 ตามลำดับที่เลือก) · บริหาร 12 สัปดาห์',6,pool,'เปิดหอ');
  DM={week:1,money:120,res:sel.map((i,k)=>({i,room:Math.floor(k/2),mood:70,hp:100,gr:50,duty:'study',sick:0})),clean:60,mil:50,up:[],log:[],swap:false,msg:'🏢 เปิดหอแล้ว! ตั้งหน้าที่ให้ทุกคน แล้วกดจบสัปดาห์'};dmWeek()}
async function dmWeek(){svPut('dorm',DM);arRound.textContent=`🏢 สัปดาห์ ${DM.week}/${DM_WEEKS}`;
  simScr(`<div class="rg-head"><span>🏢 สัปดาห์ ${DM.week}/${DM_WEEKS}${DM.week===6?' · 🔍 ตรวจกลางเทอม':DM.week===DM_WEEKS?' · 🏁 ตรวจปลายเทอม':''}</span><span>💰 ${DM.money}</span></div>
   ${simBar('🧹 ความสะอาด',DM.clean,'en')}${simBar('🪖 ระเบียบ',DM.mil,'r')}${simBar('😊 Mood เฉลี่ย',dmAvg('mood'),'mo')}${simBar('📈 เกรดเฉลี่ย',dmAvg('gr'),'gr')}
   ${DM.msg?`<div class="qb-ev">${DM.msg}</div>`:''}
   ${dmRooms().map(rm=>{const ch=dmChem(rm[0],rm[1]);return `<div class="dm-room"><p class="dm-rh">🚪 ห้อง ${rm[0].room+1} <span class="${ch.v>0?'pos':ch.v<0?'neg':''}">${ch.v>0?'+':''}${ch.v} · ${ch.t}</span></p>
     ${rm.map(r=>{const k=DM.res.indexOf(r),p=dmP(r),d=r.sick?{ic:'🤒',n:'ป่วย พัก'}:DM_DUTY[r.duty];return `<div class="dm-r"><img src="${p.img}" alt=""><div class="dm-i"><b>${esc(pkN(p))}</b> ${roleTag(p)}
       ${simBar('😊',r.mood,r.mood<25?'st hi':'mo')}${simBar('❤️',r.hp,'hpb')}${simBar('📈',r.gr,'gr')}</div>
       <button class="dm-d" data-v="d${k}" ${r.sick?'disabled':''}>${d.ic}<small>${d.n}</small></button></div>`}).join('')}</div>`}).join('')}
   <p class="ar-sub" style="font-size:12px">แตะปุ่มหน้าที่เพื่อเปลี่ยน · ${Object.entries(DM_DD).map(([k,v])=>`${DM_DUTY[k].ic} ${v}`).join(' · ')}</p>
   <div class="ar-row"><button class="ar-btn" data-v="shop" style="justify-content:center">🛒 อัปเกรด (${DM.up.length}/6)</button><button class="ar-btn" data-v="swap" ${DM.swap?'disabled':''} style="justify-content:center">🔀 สลับห้อง</button></div>
   <button class="ar-btn pri" data-v="end" style="justify-content:center">▶️ จบสัปดาห์ ${DM.week}</button>
   <button class="ar-btn" data-v="menu" style="justify-content:center">💾 พักไว้ก่อน (กลับเมนู)</button>`);
  const v=await simWait();
  if(v==='menu')return menu();
  if(v[0]==='d'){const r=DM.res[+v.slice(1)],ks=Object.keys(DM_DUTY);r.duty=ks[(ks.indexOf(r.duty)+1)%ks.length];DM.msg='';return dmWeek()}
  if(v==='shop')return dmShop();if(v==='swap')return dmSwap();if(v==='end')return dmEnd()}
async function dmShop(){simScr(`<p class="ar-h">🛒 อัปเกรดหอ</p><p class="ar-sub">💰 ${DM.money}</p>
   ${Object.entries(DM_UP).map(([k,u])=>`<button class="ar-btn" data-v="${k}" ${DM.up.includes(k)||DM.money<u.c?'disabled':''}><span class="ic">${u.ic}</span><span>${u.n}<small>${u.d}</small></span><em class="dm-c">${DM.up.includes(k)?'มีแล้ว':'💰'+u.c}</em></button>`).join('')}
   <button class="ar-btn" data-v="x" style="justify-content:center">กลับ</button>`);
  const v=await simWait();if(v!=='x'){DM.money-=DM_UP[v].c;DM.up.push(v);DM.msg=`${DM_UP[v].ic} ติดตั้ง${DM_UP[v].n}แล้ว!`;return dmShop()}dmWeek()}
async function dmSwap(){let a=null;for(;;){simScr(`<p class="ar-h">🔀 สลับห้อง</p><p class="ar-sub">${a==null?'เลือกคนแรก':'เลือกคนที่จะสลับด้วย'} · ทำได้สัปดาห์ละครั้ง</p>
   <div class="sim-pick">${DM.res.map((r,k)=>`<button class="sp ${a===k?'on':''}" data-v="${k}"><img src="${dmP(r).img}" alt=""><b>${esc(nm1(dmP(r).name))}</b><small>ห้อง ${r.room+1}</small></button>`).join('')}</div>
   <button class="ar-btn" data-v="x" style="justify-content:center">ยกเลิก</button>`);
   const v=await simWait();if(v==='x')return dmWeek();const k=+v;if(a==null){a=k;continue}if(a===k){a=null;continue}
   const A=DM.res[a],B=DM.res[k];if(A.room===B.room){a=k;continue}[A.room,B.room]=[B.room,A.room];DM.swap=true;DM.msg=`🔀 ${nm1(dmP(A).name)} ⇄ ${nm1(dmP(B).name)} สลับห้องแล้ว`;return dmWeek()}}
const DM_EV=[
 {n:'🔍 ตรวจหอกะทันหัน!',o:[{l:'ให้ตรวจตามปกติ',y:()=>DM.clean>=60?(DM.money+=40,'สะอาดผ่านเกณฑ์! 💰 +40'):(DM.money-=30,DM.res.forEach(r=>r.mood-=5),'สกปรก โดนปรับ 💰 −30 · ทุกคน Mood −5')}]},
 {n:'🦠 ไข้หวัดระบาดในหอ',o:[{l:'ซื้อยาแจกทุกคน (💰 30)',y:()=>{DM.money-=30;return 'ป้องกันไว้ทัน ไม่มีใครป่วย'}},{l:'ปล่อยไป',y:()=>{rgShuf(DM.res).slice(0,2).forEach(r=>{r.hp-=35});return 'มีคนป่วย 2 คน HP −35'}}]},
 {n:'💌 จับได้ว่ามีคนแอบพาแฟนเข้าหอ',c:()=>DM.res.some(r=>dmT(r).has('gf')),o:[{l:'ช่วยปิดเรื่อง',y:()=>{const r=DM.res.find(r=>dmT(r).has('gf'));r.mood+=15;if(Math.random()<.4){DM.money-=50;return `${nm1(dmP(r).name)} ซึ้งใจ แต่ความแตก! 💰 −50`}return `${nm1(dmP(r).name)} ซึ้งใจ Mood +15`}},{l:'ลงโทษตามกฎ',y:()=>{const r=DM.res.find(r=>dmT(r).has('gf'));r.mood-=20;DM.mil+=6;return `${nm1(dmP(r).name)} Mood −20 · ระเบียบ +6`}}]},
 {n:'⚡ ไฟดับทั้งตึก',o:[{l:'เช่าเครื่องปั่นไฟ (💰 30)',y:()=>{DM.money-=30;return 'ทุกอย่างปกติ'}},{l:'ทนเอา',y:()=>{DM.res.forEach(r=>{r.mood-=6;r.gr-=2});return 'ทุกคน Mood −6 · เกรด −2'}}]},
 {n:'🎂 วันเกิดเพื่อนในหอ',o:[{l:'จัดปาร์ตี้ (💰 20)',y:()=>{DM.money-=20;DM.res.forEach(r=>r.mood+=8);DM.clean-=8;return 'ทุกคน Mood +8 · หอเลอะนิดหน่อย'}},{l:'แค่ร้องเพลงให้',y:()=>{DM.res.forEach(r=>r.mood+=2);return 'ทุกคน Mood +2'}}]},
 {n:'📝 สอบย่อยกลางสัปดาห์',o:[{l:'ลุ้นผล',y:()=>dmAvg('gr')>=60?(DM.money+=30,'เกรดเฉลี่ยดี ได้ทุนหอ 💰 +30'):(DM.res.forEach(r=>r.mood-=4),'คะแนนไม่ค่อยดี ทุกคน Mood −4')}]},
 {n:'🪖 รุ่นพี่มาตรวจระเบียบ',o:[{l:'ต้อนรับเต็มที่',y:()=>DM.mil>=55?(DM.money+=30,DM.mil+=4,'ผ่าน! 💰 +30 · ระเบียบ +4'):(DM.res.forEach(r=>r.hp-=10),'ไม่ผ่าน โดนซ่อมทั้งหอ HP −10')}]},
 {n:'🍜 ร้านป้าหน้าหอลดราคา',o:[{l:'เลี้ยงทั้งหอ (💰 25)',y:()=>{DM.money-=25;DM.res.forEach(r=>{r.mood+=6;r.hp+=5});return 'ทุกคน Mood +6 · HP +5'}},{l:'ไม่เป็นไร',y:()=>'ประหยัดไว้ก่อน'}]},
 {n:'😠 เพื่อนในหอทะเลาะกัน',c:()=>DM.res.some(r=>r.mood<35),o:[{l:'ไกล่เกลี่ย (ใช้คนที่ Social สูงสุด)',y:()=>{const m=DM.res.reduce((a,b)=>dmP(b).s[3]>dmP(a).s[3]?b:a);if(Math.random()<simCh(dmP(m).s[3])){DM.res.forEach(r=>r.mood+=6);return `${nm1(dmP(m).name)} คุยจนจบ ทุกคน Mood +6`}DM.res.forEach(r=>r.mood-=4);return 'คุยไม่รู้เรื่อง ทุกคน Mood −4'}},{l:'ปล่อยให้เคลียร์กันเอง',y:()=>{DM.res.filter(r=>r.mood<35).forEach(r=>r.mood-=8);return 'คนที่หงุดหงิดยิ่งแย่ Mood −8'}}]},
 {n:'🏆 ประกวดหอสวย',o:[{l:'ส่งเข้าประกวด',y:()=>DM.clean>=70?(DM.money+=50,'ได้รางวัล! 💰 +50'):(DM.res.forEach(r=>r.mood-=3),'ไม่ได้รางวัล Mood −3')},{l:'ไม่ส่ง',y:()=>'ข้ามไป'}]}];
function dmFix(){DM.clean=simCl(DM.clean,0,100);DM.mil=simCl(DM.mil,0,100);DM.res.forEach(r=>{r.mood=simCl(r.mood,0,100);r.hp=simCl(r.hp,0,100);r.gr=simCl(r.gr,0,100)})}
async function dmEnd(){const has=k=>DM.up.includes(k),lines=[];let cook=0;
  DM.res.forEach(r=>{const p=dmP(r),s=p.s;const d=r.sick?'rest':r.duty;
    if(d==='study'){r.gr+=(2+s[0]*1.4)*(has('lib')?1.5:1);r.mood-=3;r.hp-=3}
    if(d==='clean'){DM.clean+=(2+s[4]*1.2)*(has('mop')?1.5:1);r.mood-=4}
    if(d==='drill'){DM.mil+=2+s[2]*1.4;r.hp-=has('gym')?0:6;r.mood-=3}
    if(d==='cook'){cook++;r.mood+=2}
    if(d==='rest'){r.hp+=15;r.mood+=6;r.gr-=1}});
  DM.res.forEach(r=>{r.mood+=Math.min(8,cook*2*(has('micro')?2:1))-2;r.gr-=1.5;if(has('ac')){r.hp+=4;r.mood+=2}if(has('wifi'))r.mood+=3});
  dmRooms().forEach(rm=>{const c=dmChem(rm[0],rm[1]);rm.forEach(r=>r.mood+=c.v)});
  DM.clean-=6;DM.mil-=3;DM.money+=40;
  DM.res.forEach(r=>{if(r.sick)r.sick--;else if(r.hp<30){r.sick=2;lines.push(`🤒 ${nm1(dmP(r).name)} ป่วย ต้องพัก 2 สัปดาห์`)}});dmFix();
  const left=DM.res.filter(r=>r.mood<=0);left.forEach(r=>lines.push(`🚪 ${nm1(dmP(r).name)} ทนไม่ไหว ย้ายออกจากหอ!`));DM.res=DM.res.filter(r=>r.mood>0);
  const pool=DM_EV.filter(e=>!e.c||e.c());const e=rgPick(pool);
  simScr(`<div class="rg-head"><span>🏢 สัปดาห์ ${DM.week} จบแล้ว</span><span>💰 ${DM.money}</span></div>${lines.length?`<div class="qb-ev">${lines.join('<br>')}</div>`:''}
   <p class="ar-h" style="font-size:20px">${e.n}</p>${e.o.map((o,k)=>`<button class="ar-btn" data-v="${k}" style="justify-content:center">${o.l}</button>`).join('')}`);
  const t=e.o[+await simWait()].y();dmFix();DM.msg=[...lines,`${e.n}: ${t}`].join('<br>');
  if(DM.week===6){const sc=Math.round(DM.clean*.3+DM.mil*.3+dmAvg('gr')*.4),rw=sc>=70?60:sc>=55?30:0;DM.money+=rw;DM.msg+=`<br>🔍 ตรวจกลางเทอม: ${sc} คะแนน${rw?` · ได้ทุน 💰 +${rw}`:' · ไม่ได้ทุน'}`}
  if(!DM.res.length)return dmFinal(true);
  if(DM.week>=DM_WEEKS)return dmFinal(false);DM.week++;DM.swap=false;dmWeek()}
async function dmFinal(empty){svDel('dorm');const sc=empty?0:dmScore();const R=sc>=85?['🏆','หอดีเด่นประจำปี']:sc>=70?['🥈','หอดี']:sc>=55?['✅','ผ่านเกณฑ์']:sc>=40?['😬','อยู่ในการเฝ้าระวัง']:['💀','โดนยุบหอ'];
  let best=0;try{best=+localStorage.getItem('dmBest')||0}catch(e){}if(sc>best){try{localStorage.setItem('dmBest',sc)}catch(e){}}
  arRound.textContent='🏢 จบเทอม';
  simScr(`<div class="win"><p class="ar-sub">ผลประเมินปลายเทอม</p><p class="big">${R[0]} ${sc}</p><p class="ar-h" style="font-size:20px">${R[1]}</p>
   <p class="ar-sub">${empty?'ทุกคนย้ายออกหมด…':`😊 Mood ${Math.round(dmAvg('mood'))} · 📈 เกรด ${Math.round(dmAvg('gr'))} · 🧹 ${Math.round(DM.clean)} · 🪖 ${Math.round(DM.mil)}`} · สถิติสูงสุด ${Math.max(best,sc)}</p>
   <div class="sim-pick">${DM.res.map(r=>`<div class="sp on"><img src="${dmP(r).img}" alt=""><b>${esc(nm1(dmP(r).name))}</b><small>เกรด ${Math.round(r.gr)}</small></div>`).join('')}</div>
   <div class="ar-row" style="margin-top:12px"><button class="ar-btn pri" data-v="n">เปิดหอใหม่</button><button class="ar-btn" data-v="m" style="justify-content:center">กลับเมนู</button></div></div>`);
  const v=await simWait();v==='n'?dmStart():menu()}

/* ===================== 🗳️ CANDIDATE BRAWL ===================== */
const BR_HP={"ธิติพงศ์ เสถียรสัมฤทธิ์":980,"สรวิชญ์ เอื้อสุกิจวัฒนา":640,"รัญชน์ เทวาขลาอังกูร":650,"ขจรศักดิ์ ดาวเรือง":1130,"ภารุจ ตั้งเทียนทอง":780,"ศิวัจน์ วัฒนะศรีพงษ์":840,"สิรภพ อัฒพันธ์":1660,"คุณานนท์ เริงทรง":1080,"ปวีร์ วิลาศชัยเจริญ":710,"ยศกร ชวรัตนานันท์":1230,"จุฑาภัทร ดวงจินดา":1120,"พีรณัฐ เดชสุทธาชีพ":1310,"พีรภาพ เข็มทอง":580,"ปณิกต์ เกียรติยุทธชาติ":1630,"พรหมพิริยะ อัครเศรษฐโชติ":820,"กัญจน์ กลินวิทยา":1010,"ฐิรกร เณรยอด":1060,"โชติพัฒน์ ศยามพรรณราย":1240,"ณดณ บุญบุตตะ":860,"พร้อม สุขกิจบำรุง":620,"ภูมิพัฒน์ จิตการค้า":630,"ภูมิ แสงทอง":560,"รุ่งรดิศ บุญพงษ์":650,"วิศเวศ ตรีวิกรม":1160,"อิทธิพัทธ์ ธีราวัฒนานนท์":1000,"ภูดิศ แก้วภักดี":1600,"หฤษฎ์ คงคาหลวง":1550,"กันตพิชญ์ ศุภนุกูลสมัย":960,"พชร เพชรโชติ":770,"บูรพา อาชากุลวาณิช":750,"ภูชิสส์กานต์ ปานพรม":800,"ปรินทร์ นวลศิริ":900,"ภาสวุฒิ ณ นคร":850,"สิริกร ปิติเจริญกุล":690,"ปาลินธน์ โชคจินดาชัย":780,"นันทวัชร์ บุญเฮง":730,"ศตายุ ไพรจรุงสิทธิ์":640,"บุญกัญจน์ อร่ามรุ่งโรจน์":560,"ปณิธิ โกวานิชย์":1270,"ธีระวิศว์ พันธ์มีเชาว์":910,"ปัณณธร ยุคันตพรพงษ์":570,"นที ศรีหิรัญพัลลภ":820,"ณัฐพล อุทรักษ์":1120,"กิตติธาดา โสมรรค":890,"ดุลยวัต เสรีวัฒนา":1200,"ศุภกฤต เนียมน้อม":900,"สมิทธิ์ ปทุมสูติ":770,"ทศธรรมรังสี รัตนเสถียร":710};
const BR_K={
 "ภารุจ ตั้งเทียนทอง":{t:'Swimmer Guy',zzzP:1,ultR:1.5,wp:{n:'Zzzz',ic:'💤',k:'zzz',d:30,spd:170},ab:{n:'คลื่นน้ำ',ic:'🌊',cd:4,e:{wave:[22,75]}},ul:{n:'ฉลามพุ่ง',ic:'🦈',e:{shark:1}}},
 "ศิวัจน์ วัฒนะศรีพงษ์":{t:'Phone Guy',wp:{n:'ชีทพับเครื่องบิน',ic:'🛩️',k:'gun',d:20,cd:1.2,homing:1,split:1},ab:{n:'โทรหาเมีย',ic:'📞',cd:8,e:{hot:[35,4]}},ul:{n:'เมียมาช่วย',ic:'💞',e:{summon:[2,8,15],heal:150}}},
 "สิรภพ อัฒพันธ์":{t:'Teamwork Guy',wp:{n:'ผลักงาน',ic:'🤝',k:'melee',d:26,fx:{knock:1,shieldGain:15}},ab:{n:'ช่วยงาน',ic:'🤝',cd:7,e:{assist:[90,100]}},ul:{n:'ประสานทีม',ic:'🤝',e:{healPct:.25,dmgUp:[1.5,6]}}},
 "คุณานนท์ เริงทรง":{t:'Survivor Guy',wp:{n:'ยิ่งอยู่ยิ่งเก๋า',ic:'🫡',k:'melee',d:24,fx:{stack:2}},ab:{n:'อยู่เป็น',ic:'🫡',cd:7,e:{dr:[.6,4]}},ul:{n:'เอาตัวรอด',ic:'🫡',e:{invuln:3,heal:200}}},
 "ปวีร์ วิลาศชัยเจริญ":{t:'Neutral Guy',wp:{n:'ปืนกลตาชั่ง',ic:'🔸',k:'gun',d:5,cd:.25,jit:.25,spd:440,fx:{scale:1}},ab:{n:'ตัดสิน',ic:'🔨',cd:6,e:{judge:40}},kami:450,ul:{n:'เป็นกลางทุกฝ่าย',ic:'⚖️',e:{equalize:1,invuln:1}}},
 "ยศกร ชวรัตนานันท์":{t:'Bro Guy',wp:{n:'แก๊งเพื่อน',ic:'🧑',k:'orbit',d:9,c:3,spin:4.5,gang:1},ab:{n:'เรียกเพื่อน',ic:'📣',cd:9,e:{summon:[2,6,12]}},ul:{n:'รวมพลเพื่อน',ic:'👥',e:{summon:[5,8,14]}}},
 "จุฑาภัทร ดวงจินดา":{t:'Jumping Guy',sp:1.35,wp:{n:'กระโดดถีบ',ic:'🦘',k:'melee',d:32,fx:{hop:1}},ab:{n:'ตื่นเต้นกระโดด',ic:'🦘',cd:5,e:{leap:45}},ul:{n:'ศิษย์นอเวร',ic:'💫',e:{burst:[12,20]}}},
 "พีรณัฐ เดชสุทธาชีพ":{t:'Role Model Guy',wp:{n:'ปืนทหาร',ic:'🔸',k:'gun',d:11,cd:1.4,c:3,spread:.12,fresh:1},ab:{n:'นอนเยอะ',ic:'😴',cd:9,e:{sleep:2,heal:150}},ul:{n:'ยึดพื้นที่',ic:'🚩',e:{flag:[8,130]}}},
 "พีรภาพ เข็มทอง":{t:'Memory Guy',wp:{n:'ลำแสงความจำ',ic:'🧠',k:'beam',d:18,cd:1.7,col:'#c084fc',dog:[6,24],fx:{mark:.05}},ab:{n:'จำทุกท่า',ic:'📝',cd:7,e:{copyAb:1}},ul:{n:'แค้นนี้ไม่ลืม',ic:'🧠',e:{revenge:[.5,400]}}},
 "ปณิกต์ เกียรติยุทธชาติ":{t:'Overtime Guy',wp:{n:'กองงาน',ic:'📋',k:'trail',d:40,fx:{slow:1}},ab:{n:'โอที',ic:'⏰',cd:8,e:{dash:3,dmgUp:[1.3,3]}},ul:{n:'ปั่นงานข้ามคืน',ic:'🌙',e:{shoot:[8,25],slow:3}}},
 "พรหมพิริยะ อัครเศรษฐโชติ":{t:'Rage Guy',rage:1,wp:{n:'วีน',ic:'💢',k:'melee',d:24,fx:{knock:1}},ab:{n:'วีนแตก',ic:'💢',cd:7,e:{quake:45}},ul:{n:'วีนลั่นตึก',ic:'🌋',e:{nuke:150,knock:1,confuse:2}}},
 "กัญจน์ กลินวิทยา":{t:'Mood Guy',wp:{n:'อารมณ์แปรปรวน',ic:'🎭',k:'melee',d:25,rand:[8,48],fx:{rnd:1}},ab:{n:'แล้วแต่อารมณ์',ic:'🎭',cd:6,e:{mood:1}},ul:{n:'Road Rage',ic:'🚚',e:{truck:260}}},
 "ฐิรกร เณรยอด":{t:'Peace Guy',wp:{n:'นกพิราบสันติ',ic:'🕊️',k:'gun',d:13,cd:1.6,c:2,spread:.5,homing:1,fx:{heal:3}},ab:{n:'ไกล่เกลี่ย',ic:'🕊️',cd:8,e:{freeze:1.2,heal:40}},ul:{n:'สันติภาพ',ic:'☮️',e:{healPct:.2,shield:150}}},
 "โชติพัฒน์ ศยามพรรณราย":{t:'Spoiled Guy',wp:{n:'สไนเปอร์ตามใจ',ic:'🎯',k:'gun',d:36,cd:2.4,spd:650,far:1},ab:{n:'ขอแบบนี้',ic:'👉',cd:6,e:{pull:1,nuke:50}},ul:{n:'ขอทุกอย่าง',ic:'🔄',e:{swapHp:1}}},
 "ณดณ บุญบุตตะ":{t:'Handsome Guy',mirror:1,fans:1,wp:{n:'ประกายหล่อ',ic:'✨',k:'beam',d:30,cd:1.6,col:'#fde68a',fx:{conf:[.4,.8]}},ab:{n:'หล่อจนตาพร่า',ic:'😎',cd:7,e:{charm:2.5}},ul:{n:'หล่อสะกดจิต',ic:'😍',e:{hypno:4}}},
 "พร้อม สุขกิจบำรุง":{t:'Drill Sergeant Guy',sp:1.1,wp:{n:'ดาบปลายปืน',ic:'🗡️',k:'whip',d:36,cd:.9,r:58},ab:{n:'ฝึกโหด',ic:'💪',cd:9,e:{grow:4,shield:80}},ul:{n:'ปฏิบัติการพิเศษ',ic:'🎖️',e:{charge:[4,45]}}},
 "ภูมิพัฒน์ จิตการค้า":{t:'White Light Guy',wp:{n:'แสงขาว',ic:'🤍',k:'beam',d:15,cd:1.6,col:'#ffffff',fx:{heal:4}},ab:{n:'ออร่าคนขาว',ic:'🤍',cd:7,e:{cleanse:1,heal:80}},ul:{n:'แสงแห่ง 49',ic:'🌟',e:{nuke:200,heal:100}}},
 "ภูมิ แสงทอง":{t:'Workload Guy',sp:1,wp:{n:'ตู้งานทับ',ic:'🗄️',k:'melee',d:30,fx:{frz:[.2,.6]}},papers:1,ab:{n:'งานเข้า',ic:'📄',cd:5,e:{paperSpawn:2}},ul:{n:'หยุดเวลาทำงาน',ic:'⏸️',e:{timestop:3}}},
 "รุ่งรดิศ บุญพงษ์":{t:'Kenpo Guy',fem:1,wp:{n:'เคนโปคอมโบ',ic:'🥋',k:'melee',d:13,multi:3,fx:{stack:1}},ab:{n:'ท่าสวนกลับ',ic:'🔁',cd:6,e:{parry:3}},ul:{n:'หมัดพันหมัด',ic:'👊',e:{multiHit:[10,11]}}},
 "วิศเวศ ตรีวิกรม":{t:'Idea Guy',wp:{n:'ไอเดียใหม่',ic:'💡',k:'gun',d:22,cd:1.1,fx:{rnd:1}},ab:{n:'ริเริ่มสิ่งใหม่',ic:'💡',cd:6,e:{randomAb:1}},ul:{n:'เบียวทหารขั้นสุด',ic:'🪖',e:{grow:5,dash:5,dmgUp:[1.5,5]}}},
 "อิทธิพัทธ์ ธีราวัฒนานนท์":{t:'Serious Guy',wp:{n:'โล่กันกระสุน',ic:'🛡️',k:'orbit',d:28,c:2,rad:30,block:1,ret:1},ab:{n:'เป็นงานเป็นการ',ic:'🛡️',cd:8,e:{orbX:5,shield:80}},ul:{n:'จริงจังแล้วนะ',ic:'😤',e:{invuln:2,nuke:140}}},
 "ภูดิศ แก้วภักดี":{t:'Coordinator Guy',wp:{n:'วิทยุเรียกปืนใหญ่',ic:'📡',k:'lob',d:42,cd:2.2,r:48},ab:{n:'ประสานงาน',ic:'📻',cd:10,e:{summon:[1,8,20]}},ul:{n:'ส่งไม้ต่อ',ic:'🏃',e:{revive:.5,heal:150}}},
 "หฤษฎ์ คงคาหลวง":{t:'Bluff Guy',wp:{n:'ฟองคำโม้',ic:'💬',k:'gun',d:24,cd:1.8,spd:150,size:26,fx:{conf:[1,1]}},ab:{n:'โม้',ic:'🤥',cd:7,e:{swapPos:1.5}},ul:{n:'โม้จนเชื่อ',ic:'🌀',e:{reflect:4,confuse:4}}},
 "กันตพิชญ์ ศุภนุกูลสมัย":{t:'Bass Guy',sp:.85,beerP:1,wp:{n:'คลื่นเบส',ic:'🎸',k:'pulse',d:36,cd:1.8,r:100,fx:{slow:1.2}},ab:{n:'กินเยอะ',ic:'🍔',cd:9,e:{heal:150,grow:3}},ul:{n:'กระโดดถล่ม',ic:'🦘',e:{crash3:1}},
  drunk:{wp:{n:'ขวดเบียร์',ic:'🍺',k:'gun',d:36,cd:1,spd:300,size:20},ab:{n:'เบียร์ฟื้นพลัง',ic:'🍺',cd:8,e:{healPct:.12,beer2:5}},ul:{n:'พุ่งเมา',ic:'🍻',e:{drunkCrash:1}}}},
 "พชร เพชรโชติ":{t:'Shadow Guy',wp:{n:'เงาดูดพลัง',ic:'🌑',k:'melee',d:26,fx:{ls:.2}},ab:{n:'ล่องหน',ic:'👻',cd:7,e:{invuln:1.5,tele:1}},ul:{n:'สุริยคราส',ic:'🌑',e:{nuke:250,confuse:3}}},
 "บูรพา อาชากุลวาณิช":{t:'Bomb Guy',ultR:2,wp:{n:'WHAT THE HELLL',ic:'🗯️',k:'wth',d:20,cd:5},ab:{n:'พุ่งชน',ic:'💨',cd:5,e:{dash:1.5,invuln:.4}},ul:{n:'ถือระเบิด',ic:'💣',e:{holdbomb:1}}},
 "ภูชิสส์กานต์ ปานพรม":{t:'Prayer Guy',wp:{n:'ไม้กางเขน',ic:'✝️',k:'orbit',d:16,c:3,fx:{heal:6}},ab:{n:'แสงศักดิ์สิทธิ์',ic:'✨',cd:7,e:{holy:[50,40]}},ul:{n:'ปาฏิหาริย์',ic:'✨',e:{revive:1,healPct:.3}}},
 "ปรินทร์ นวลศิริ":{t:'Time Traveler Guy',ah:[.4,3],ahAmp:.05,wp:{n:'นาฬิกาย้อนกลับ',ic:'⏳',k:'boom',d:16,cd:1.6,c:2,fx:{delay:1.2}},ab:{n:'Quick Load',ic:'⏪',cd:8,e:{rewind:4,ahExt:[.6,5,140]}},ul:{n:'Load Game',ic:'💾',e:{rewind:10,invuln:2}}},
 "ภาสวุฒิ ณ นคร":{t:'Football Guy',wp:{n:'ลูกบอลเด้ง',ic:'⚽',k:'gun',d:22,cd:1.6,bounce:4,size:22,bounceUp:.3},ab:{n:'เลี้ยงหลบ',ic:'💨',cd:6,e:{dash:2,invuln:1}},ul:{n:'ยิงจุดโทษ',ic:'🥅',e:{penalty:240}}},
 "สิริกร ปิติเจริญกุล":{t:'Computer Guy',wp:{n:'เลเซอร์ทะลุโล่',ic:'🔴',k:'beam',d:22,cd:1.3,col:'#ef4444',pierce:1},ab:{n:'เก็บตัว',ic:'🚪',cd:9,e:{hide:2}},ul:{n:'Alt+F4',ic:'🖥️',e:{execute:.3}}},
 "ปาลินธน์ โชคจินดาชัย":{t:'Unlucky Guy',wp:{n:'ทอยเต๋า',ic:'🎲',k:'gun',d:30,cd:1.2,rand:[1,60],fx:{crit:[.15,2.5]}},ab:{n:'เสี่ยงดวง',ic:'🪙',cd:5,e:{coin:[{nuke:150},{selfDmg:80}]}},ul:{n:'ดวงพลิก',ic:'🎲',e:{coin:[{nuke:500},{selfDmg:300}]}}},
 "นันทวัชร์ บุญเฮง":{t:'Argue Guy',chain:1,wp:{n:'สายเถียงไม่จบ',ic:'🗣️',k:'tether',d:12,r:120},ab:{n:'ชอบเถียง',ic:'🗣️',cd:7,e:{argue:4,swipe:[30,3]}},ul:{n:'เถียงจนชนะ',ic:'🗣️',e:{freeze:3,nuke:120}}},
 "ศตายุ ไพรจรุงสิทธิ์":{t:'Tourist Trapper',trapC:1,trapS:1,wp:{n:'โปรยเงิน',ic:'💸',k:'gun',d:10,cd:1.2,c:3,spread:.25,fx:{ult:2}},ab:{n:'ไปเชียงใหม่',ic:'🏔️',cd:9,e:{decoy:1,tele:1,invuln:.7,heal:18}},ul:{n:'ตลาดนัดกับดัก',ic:'💰',e:{trapRing:5,shield:50}}},
 "บุญกัญจน์ อร่ามรุ่งโรจน์":{t:'Card Guy',wp:{n:'ไพ่บูมเมอแรง',ic:'🃏',k:'boom',d:15,cd:1.3,c:2,fx:{suit:1}},ab:{n:'จั่วการ์ด',ic:'🎴',cd:6,e:{draw:1}},ul:{n:'Royal Flush',ic:'🃏',e:{royal:40}}},
 "อัศวินทมิฬ พชร":{t:'Blackest Knight',sp:1.1,wp:{n:'ดาบรัตติกาล',ic:'🗡️',k:'swipe',d:25,cd:1,r:56,fx:{ls:.09}},ab:{n:'โซ่เงา',ic:'⛓️',cd:7.5,e:{pull:1,freeze:.7,nuke:28}},ul:{n:'ราตรีนิรันดร์',ic:'🌑',e:{night:4,invuln:1.2,dmgUp:[1.38,5],summon:[2,7,9]}}},
 "ชาวนา พชร":{t:'Farmer Guy',wp:{n:'จอบขุดดิน',ic:'⛏️',k:'swipe',d:24,cd:1,r:55,fx:{knock:1}},ab:{n:'เกี่ยวข้าว',ic:'🌾',cd:7,e:{wave:[30,90],heal:40}},ul:{n:'ควายบุก',ic:'🐃',e:{charge:[3,40],shield:70}}},
 "ปณิธิ โกวานิชย์":{t:'Rat King',rat:1,ah:[.35,3],wp:{n:'ลมหายใจเน่า',ic:'🤢',k:'aura',d:8,r:110,fx:{poi:[5,3]}},ab:{n:'ไปเลยลูกๆ!',ic:'🧀',cd:7,e:{cheese:1}},ul:{n:'กองทัพหนู',ic:'🐀',e:{ratArmy:1}}},
 "ธีระวิศว์ พันธ์มีเชาว์":{t:'Singer Guy',wp:{n:'คอรัสตัวโน้ต',ic:'🎵',k:'gun',d:7,cd:1.5,c:5,spread:.0001,sine:1,chorus:4,hom7:7,fx:{slow:.4}},ab:{n:'ร้องเพลง',ic:'🎤',cd:7,e:{singRoll:1}},ul:{n:'ไมค์ทอง',ic:'🎙️',e:{mic:5}}},
 "ปัณณธร ยุคันตพรพงษ์":{t:'Introvert Guy',glitch:1,wp:{n:'กลิตช์',ic:'🐠',k:'glitch',d:20},ab:{n:'นีโม่!',ic:'🐠',cd:4,e:{randomAb:1,tele:1}},ul:{n:'NEMO.EXE',ic:'🐠',e:{randomUlt:1.5}}},
 "นที ศรีหิรัญพัลลภ":{t:'Comedian Guy',wp:{n:'มุกตลก',ic:'🎤',k:'melee',d:20,fx:{frz:[.35,1]}},ab:{n:'จิ้มตูด',ic:'🍑',cd:7,e:{pull:1,nuke:60,freeze:1}},ul:{n:'เดี่ยวไมโครโฟน',ic:'🎙️',e:{freeze:4,nuke:120}}},
 "ณัฐพล อุทรักษ์":{t:'Accent Guy',wp:{n:'คลื่นเหน่อ',ic:'🗯️',k:'pulse',d:20,cd:2.2,r:85,fx:{conf:[1,1]}},ab:{n:'เหน่อจนงง',ic:'🗯️',cd:7,e:{silence:4}},ul:{n:'ติวเข้ม',ic:'📚',e:{quiz:[6,70]}}},
 "กิตติธาดา โสมรรค":{t:'Exploding Guy',wp:{n:'กับระเบิด',ic:'💣',k:'mine',d:48,cd:2.4},ab:{n:'บุกเดี่ยว',ic:'🏃',cd:7,e:{dash:3,dmgUp:[1.4,3]}},ul:{n:'ระเบิดพลีชีพ',ic:'💣',e:{bomb:[5,450,170,.25]}}},
 "ดุลยวัต เสรีวัฒนา":{t:'Workaholic Guy',dulP:1,wp:{n:'ตำราวนรอบตัว',ic:'📚',k:'orbit',d:12,c:3},ab:{n:'ปั่นงานก่อนเดดไลน์',ic:'⏰',cd:1.5,e:{dulSkill:1}},ul:{n:'โหมดโหมงาน',ic:'☕',e:{dulUlt:1}}},
 "ศุภกฤต เนียมน้อม":{t:'Calm Guy',wp:{n:'ร่างใจเย็น',ic:'🧘‍♂️',k:'stand',d:3,rate:.125,r:200},ab:{n:'หัวเย็น',ic:'🧊',cd:7,e:{cleanse:1,shield:100}},ul:{n:'บ่นทีแรง',ic:'🗯️',e:{rush:[20,6,80]}}},
 "สมิทธิ์ ปทุมสูติ":{t:'Crush Guy',wp:{n:'จดหมายรักติดตาม',ic:'💌',k:'gun',d:22,cd:1.5,homing:1,fx:{slow:.8}},ab:{n:'แอบมองพี่กิ๊ฟ',ic:'👀',cd:7,e:{stare:[.3,5]}},ul:{n:'สารภาพรัก',ic:'💘',e:{coin:[{healPct:.6,dmgUp:[2,6]},{nuke:180}]}}},
 "ธิติพงศ์ เสถียรสัมฤทธิ์":{t:'Splint Guy',splint:1,ultR:1.5,wp:{n:'ไม้เท้า',ic:'🦯',k:'swipe',d:22,cd:1.2,r:42,fx:{knock:1}},ab:{n:'แอดวอร์ด',ic:'🛏️',cd:7,e:{bedPush:[42,50]}},ul:{n:'ถอดเฝือก',ic:'💪',e:{unsplint:10}}},
 "สรวิชญ์ เอื้อสุกิจวัฒนา":{t:'Hot-Headed Genius Guy',ah:[.4,3],wp:{n:'ปาชีทสรุป',ic:'📚',k:'gun',d:16,cd:1.3,c:2,spread:.2,fx:{stack:1}},ab:{n:'อารมณ์ร้อน',ic:'🔥',cd:8,e:{dmgUp:[1.6,4],dash:3,selfDmg:25}},ul:{n:'ท็อปของรุ่น',ic:'🏆',e:{nuke:220,freeze:1}}},
 "รัญชน์ เทวาขลาอังกูร":{t:'Photo Dev Guy',wp:{n:'แฟลชกล้อง',ic:'📸',k:'cone',d:22,cd:2.6,r:999,a:.55,burst:3,fx:{frz:[1,1]}},ab:{n:'Focus Shot',ic:'🎯',cd:15,e:{focus:1}},ul:{n:'Major Update',ic:'🔥',e:{majorUp:2,ulSwap:1}},ul2:{n:'Keyboard Maniac',ic:'⌨️',e:{kbm:3,ulSwap:1}}},
 "ขจรศักดิ์ ดาวเรือง":{t:'Sleepy Spiker Guy',wp:{n:'ตบวอลเลย์',ic:'🏐',k:'gun',d:20,cd:1.6,spd:480,fx:{knock:1}},ab:{n:'หลับในคาบ',ic:'😴',cd:9,e:{sleepCtr:2,heal:60}},ul:{n:'ตบเต็มแรง',ic:'🏐',e:{nuke:130,erratic:4}}},
 "ทศธรรมรังสี รัตนเสถียร":{t:'Perfect Guy',phase:1,wp:{n:'โครตลำแสง',ic:'🗿',k:'tether',d:10,r:999,cbeam:1},ab:{n:'โครตอดทน',ic:'🗿',cd:8,e:{shield:100,heal:30}},ul:{n:'โครตทุกอย่าง',ic:'🗿',e:{nuke:180,heal:100}}}};
const BR_DEF={t:'Candidate',wp:{n:'หมัด',ic:'👊',k:'melee',d:24},ab:{n:'สู้!',ic:'🔥',cd:7,e:{dmgUp:[1.4,4]}},ul:{n:'สู้สุดใจ',ic:'💥',e:{nuke:200}}};
const brKit=p=>BR_K[p.name]||BR_DEF;
const BR_WK={agent:'ยิงลำแสงทะลุ (แม็ก 20)',cone:'แฟลชรูปกรวย',melee:'ชน',gun:'ยิง',orbit:'หมุนรอบตัว',aura:'ออร่า',trail:'ทิ้งรอย',pulse:'คลื่นกระแทก',beam:'ลำแสง',whip:'แทงระยะไกล',lob:'ปืนใหญ่',boom:'บูมเมอแรง',mine:'วางกับระเบิด',tether:'สายโยง',glitch:'สุ่มอาวุธ',zzz:'ยิงติดตาม',wth:'ตะโกนข้ามแมพ',summon:'เรียกลูกน้อง',swipe:'ฟาดวงโค้ง'};
function brWpD(w){const d=w.rand?w.rand.join('–'):w.d,o=[];
  const b={agent:`ยิงลำแสงทะลุทันที ${d} ดาเมจ ทุก ${w.cd}s · แม็ก 20 นัด · รีโหลด 3–5 วิ`,wth:`ทุก ${w.cd}s ตะโกน WHAT THE HELLL พุ่งข้ามแมพ ทุกคนที่โดนรับดาเมจ ${d} + สตัน 1 วิ`,zzz:`ปล่อย Zzz ลอยตามศัตรู ดาเมจ ${d} · ยิ่งช้ายิ่งปล่อยถี่ (สูงสุดทุก 0.35s)`,summon:`ปล่อย ${w.ic} ทุก ${w.cd}s (สูงสุด ${w.c||3}) วิ่งชนศัตรู ดาเมจ ${d}`,swipe:`ฟาดไม้เท้าเป็นวงโค้ง ระยะ ${w.r} ดาเมจ ${d} ทุก ${w.cd}s`,melee:`ชนแล้วดาเมจ ${d}${w.multi?` ×${w.multi}`:''}`,gun:`ยิงทุก ${w.cd}s ดาเมจ ${d}${w.c>1?` ×${w.c} นัด`:''}${w.homing?' · ติดตามเป้า':''}${w.bounce?' · เด้งกำแพง':''}`,orbit:`${w.c||2} ชิ้นหมุนรอบตัว ดาเมจ ${d}${w.block?' · กันกระสุน':''}`,aura:`ออร่ารอบตัว ${d}/วินาที`,trail:`ทิ้งรอย ${d}/วินาที`,
   pulse:`ปล่อยคลื่นทุก ${w.cd}s ดาเมจ ${d}`,beam:`ยิงลำแสงทุก ${w.cd}s ดาเมจ ${d}${w.pierce?' · ทะลุโล่':''}`,whip:`แทงระยะ ${w.r} ดาเมจ ${d}`,lob:`ยิงปืนใหญ่ใส่ทุก ${w.cd}s ดาเมจ ${d} (หลบได้)`,boom:`ขว้างไปแล้ววนกลับ ดาเมจ ${d}${w.c>1?` ×${w.c}`:''}`,mine:`วางกับระเบิดทุก ${w.cd}s ดาเมจ ${d}`,cone:`แฟลชรูปกรวย${w.r>=999?'ไม่จำกัดระยะ':'ระยะ '+w.r} ทุก ${w.cd}s ดาเมจ ${d} โดนทุกคนในกรวย`,tether:w.cbeam?`ลำแสงต่อเนื่องใส่ศัตรูตลอด ไม่จำกัดระยะ ดาเมจ ${d}/วินาที`:`ใกล้กันในระยะ ${w.r} ดาเมจ ${d}/วินาที${w.ramp?' ยิ่งนานยิ่งแรง':''}`,glitch:'เปลี่ยนอาวุธสุ่มทุก 6 วินาที',stand:w.rate?`ร่างวิญญาณลอยข้างตัว ศัตรูอยู่ในระยะ ${w.r} ปล่อยหมัดรัวไม่หยุด ${Math.round(1/w.rate)} หมัด/วิ หมัดละ ${d}`:`ร่างวิญญาณลอยข้างตัว ศัตรูเข้าระยะ ${w.r} พุ่งไปต่อยรัว ${w.c} หมัด หมัดละ ${d}`}[w.k];o.push(b);
  const f=w.fx||{};if(f.knock)o.push('กระเด็น');if(f.slow)o.push('ทำให้ช้า');if(f.frz)o.push(f.frz[0]>=1?`สตัน ${f.frz[1]} วินาที`:`${Math.round(f.frz[0]*100)}% แข็ง`);if(f.conf)o.push(f.conf[0]<1?`${Math.round(f.conf[0]*100)}% งง`:'ทำให้งง');if(f.poi)o.push('ติดพิษ');if(f.ls)o.push(`ดูดเลือด ${Math.round(f.ls*100)}%`);if(f.heal)o.push(`ฟื้น ${f.heal}/ครั้ง`);
  if(f.stack)o.push(`แรงขึ้น +${f.stack} ทุกครั้งที่โดน`);if(f.mark)o.push('ศัตรูรับดาเมจเพิ่มสะสม');if(f.crit)o.push(`${Math.round(f.crit[0]*100)}% คริ ×${f.crit[1]}`);if(f.hop)o.push('ตีแล้วเด้งพุ่ง');if(f.shieldGain)o.push(`ได้โล่ ${f.shieldGain}`);if(f.ult)o.push(`Ult +${f.ult}`);if(f.underdog)o.push('ตอนเลือดน้อยกว่าแรง ×1.6');if(f.rnd)o.push('เอฟเฟกต์สุ่ม');if(f.scale)o.push('ยิ่งตามหลังยิ่งแรง ยิ่งนำยิ่งเบา');if(f.delay)o.push(`เลื่อนสกิลศัตรู ${f.delay}s`);if(f.suit)o.push('ดอกไพ่สุ่ม ♥️ ฟื้น ♦️ Ult ♣️ ตีซ้ำ ♠️ ศัตรูรับดาเมจเพิ่ม');if(w.split)o.push('โดนแล้วแตกเป็น 2 ลำ');if(w.dog)o.push(`ทุก ${w.dog[0]}s ปา 🐶 ใส่ ดาเมจ ${w.dog[1]} + กระเด็น`);if(w.fresh)o.push('หลังตื่นนอน 3 ชุดแรงขึ้น ×1.5');if(w.far)o.push('ยิ่งไกลยิ่งแรง สูงสุด ×2');if(w.bounceUp)o.push(`แรงขึ้น +${w.bounceUp*100}% ทุกเด้ง`);if(w.sine)o.push('โน้ตพุ่งเป็นคลื่นเข้าหาศัตรู');if(w.burst)o.push(`ทุก ${w.burst} ครั้ง แฟลชรัวเพิ่ม 2 ครั้ง`);if(w.chorus)o.push(`ทุก ${w.chorus} ชุดยิงรอบตัว 12 โน้ต`);if(w.hom7)o.push(`ทุก ${w.hom7} ชุดยิงโน้ตติดตาม 10 ลูก`);if(w.heat)o.push(`ยิง ${w.heat} ชุดแล้วปืนร้อนพัก 1.6s`);if(w.gang)o.push('เพื่อนมาเพิ่ม 1 คนทุก 8s (สูงสุด +4)');if(w.ret)o.push('สะท้อนกระสุนกลับ');
  return o.join(' · ')}
function brED(e){const o=[],D={night:v=>`🌑 ทั้งสนามมืด ${v} วิ มีแสงแค่รอบตัวเขา`,focus:()=>`🎯 ล็อกเป้า 1.2 วิ (ยืนนิ่ง) แล้วยิงแสงรวม ${RN_FD} + ${RN_FP*100}% Max HP ศัตรู ทะลุโล่ · มีสิ่งกีดขวางบังจะพลาด · โดนสตันระหว่างเล็ง = ยกเลิก`,kbm:v=>`⌨️ รัวคีย์ใส่ศัตรู ${v} วิ · ${RN_K0}–${RN_K0+RN_K1} ปุ่ม ปุ่มละ ${RN_KD} (ยิ่ง HP น้อยยิ่งรัวเยอะ)`,ulSwap:()=>'สลับอัลติ Major Update ⇄ Keyboard Maniac ทุกครั้งที่ใช้',majorUp:v=>`🔥 อัปเดตใหญ่: ศัตรูทุกตัวดาเมจ −25% 6 วิ + สุ่มอัลติคนอื่น ${v} อย่างพร้อมกัน (แรง 60%)`,cheese:()=>`ปาชีสใส่ศัตรู หนูทุกตัวรุมไปที่ชีส กัดศัตรูแถวนั้นตัวละ ${RAT_CZ} + ช้า 30% 2 วิ · ได้หนูเพิ่ม 2 ตัว`,ratArmy:()=>`ฝูงหนูกวาดข้ามแมพ ศัตรูที่โดน 30 + พิษ 4 วิ + กระเด็น · จากนั้นมีหนู ${RAT_UM} ตัว 6 วิ`,singRoll:()=>`50%: แผ่นดินไหว ดาเมจ ${TH_Q} + หินตก 3 ก้อน ก้อนละ ${TH_B} (แม่น 65%) · 50%: ศัตรูหลงเสียงเพลง 2 วิ (ตีเราแล้วกลายเป็นฮีลให้เรา)`,mic:v=>`ออร่าไมค์ทอง ${v} วิ: ศัตรูในออร่าโดนสะกด ทุกการโจมตีกลายเป็นฮีลให้เรา`,crash3:()=>`กระโดดขึ้นแล้วกระแทกพื้น 3 ครั้ง ตำแหน่งสุ่มในแมพ ครั้งละ ${KP_JD}`,drunkCrash:()=>`พุ่งชนศัตรู · โดน: ${KP_CD} แล้วหายเมา แต่ตัวเองงง`,beer2:v=>`ปาเบียร์เพิ่ม ${v} วิ`,holdbomb:()=>`ถือระเบิด · ถ้าโดนตี นับถอยหลัง ${HB_FUSE} วิ${HB_DR?` (ระหว่างนั้นรับดาเมจ −${HB_DR*100}%)`:''} แล้วระเบิดทั้งแมพ ศัตรูทุกตัวตายทันที · ตัวเองตายด้วย (ถ้าศัตรูตายหมด บูรพาชนะ) · 10 วิไม่โดนตี: ปาใส่ศัตรู`,wave:v=>`คลื่นรอบตัว ดาเมจ ${v[0]} + กระเด็น`,shark:()=>`ชาร์จ 2 วิ แล้วพุ่งชนเร็ว 10 เท่า · โดน: 60 + สตัน 4 วิ แล้วงง 2 วิ · พลาด: เด้งกำแพงไปเรื่อยๆ`,field:()=>`ออกจากสนาม 10 วิ (โจมตีไม่ได้) · ผ่าตัด 8 รอบตามโซนแดง · โดนแต่ละโซนฟื้น ${FD_H}`,heal:v=>`ฟื้น ${v}`,healPct:v=>`ฟื้น ${Math.round(v*100)}%`,invuln:v=>`อมตะ ${v}s`,freeze:v=>`ศัตรูแข็ง ${v}s`,sleep:v=>`หลับเอง ${v}s`,dash:v=>`พุ่งเร็ว ${v}s`,grow:v=>`ตัวใหญ่ ${v}s`,shield:v=>`โล่ ${v}`,tele:()=>'วาร์ป',burst:v=>`ยิงรอบตัว ${v[0]} นัด × ${v[1]}`,shoot:v=>`ยิงใส่ ${v[0]} นัด × ${v[1]}`,bomb:v=>v[0]?`ระเบิดเวลา ${v[0]}s ดาเมจ ${v[1]}${v[3]?' (โดนตัวเองด้วย)':''}`:`ระเบิดรอบตัว ${v[1]}`,poison:v=>`พิษ ${v[0]}/s ${v[1]}s`,confuse:v=>`ศัตรูงง ${v}s`,dmgUp:v=>`ดาเมจ ×${v[0]} ${v[1]}s`,slow:v=>`ศัตรูช้า ${v}s`,swapHp:()=>'สลับ HP% กับศัตรู',equalize:()=>'HP% สองฝั่งเท่ากัน',coin:v=>`โยนเหรียญ: ${brED(v[0])} / ${brED(v[1])}`,summon:v=>`เรียกตัวช่วย ${v[0]} ตัว ${v[1]}s`,rewind:v=>`ย้อนเวลา ${v}s`,pull:()=>'ดึงศัตรูเข้ามา',knock:()=>'กระแทกศัตรูกระเด็น',reflect:v=>`สะท้อนดาเมจ ${v}s`,nuke:v=>`ดาเมจ ${v}`,revive:v=>`ตายแล้วฟื้น ${Math.round(v*100)}% (1 ครั้ง)`,randomAb:()=>'ใช้สกิลสุ่มของคนอื่น',randomUlt:v=>`ใช้อัลติสุ่ม${v>1?` ×${v}`:''}`,copyAb:()=>'ก๊อปสกิลศัตรู',copyUlt:()=>'ก๊อปอัลติศัตรู',cleanse:()=>'ล้างสถานะ',selfDmg:v=>`เสีย ${v} เอง`,revenge:v=>`ดาเมจ ${Math.round(v[0]*100)}% ของที่โดนมา (สูงสุด ${v[1]})`,execute:v=>`ศัตรูต่ำกว่า ${Math.round(v*100)}% ตายทันที ไม่งั้นดาเมจ 150`,multiHit:v=>`ต่อย ${v[0]} หมัด × ${v[1]}`,mood:()=>'สุ่มอารมณ์: ฟื้น / ตี / หลับ / ฮึด',paperSpawn:v=>`กองเอกสารโผล่ ${v} กอง · เก็บครบ 3 กองเลเวลอัป ดาเมจ +15%/เลเวล (สูงสุด Lv.4)`,timestop:v=>`หยุดเวลา ${v} วินาที: ศัตรูและกระสุนทั้งหมดหยุดนิ่ง ศัตรูทำดาเมจใส่ไม่ได้ ดาเมจที่ตีไว้จะระเบิดออกตอนเวลาเดินต่อ`,holy:v=>`แสงจากฟ้าผ่าศัตรู ดาเมจ ${v[1]} และฟื้น ${v[0]}`,keys:v=>`รัวคีย์บอร์ดใส่ ${v[0]} ปุ่ม × ${v[1]} (ยิงตรง ไม่ติดตาม)`,www:v=>`สุ่มอัลติคนอื่น ${v} อย่างพร้อมกัน (แรง 60%)`,flag:v=>`ปักธง 🚩 ยึดพื้นที่รัศมี ${v[1]} นาน ${v[0]}s: ในเขตดาเมจ ×1.7 ศัตรูในเขตช้าลง 50%`,bossMove:()=>'สลับท่าทุกครั้ง: 💥 กระแทกพื้น 55 + กระเด็น → ☄️ อุกกาบาต 5 ลูก ลูกละ 38 → 🗿 พุ่งชน 3 ครั้ง ครั้งละ 32',judgment:()=>'ปูพรม ⚖️ 8 ลูก ลูกละ 42 + ดาเมจ 110 ใส่ศัตรู + ฟื้น 140',bedPush:v=>`เข็นเตียงพุ่งใส่ศัตรู ดาเมจ ${v[0]} + กระเด็น · ฟื้น ${v[1]}`,unsplint:v=>`ถอดเฝือก ${v}s: ดาเมจ ×1.6 รับดาเมจ −25% เร็วขึ้น 25% อาวุธเป็นหมัดรัว 3 ครั้ง แล้วใส่เฝือกกลับ`,rush:v=>`ร่างวิญญาณต่อยรัว ${v[0]} หมัด หมัดละ ${v[1]} แล้วปิดท้าย ${v[2]} + กระเด็น`,sleepCtr:v=>`หลับ ${v}s: โดนโจมตีอะไรก็ตาม ไม่เจ็บ และสวนกลับด้วยดาเมจเท่าที่โดน`,erratic:v=>`ศัตรูมึนงง ${v}s เดินมั่วพุ่งไปทางสุ่ม`,swipe:v=>`ปัดใส่ ดาเมจ ${v[0]} + ช้าลง 30% ${v[1]}s`,hot:v=>`ฟื้น ${v[0]}/วินาที ${v[1]}s`,judge:v=>`ดาเมจ 15% ของ HP ศัตรู + ${v} · ลบบัฟและโล่ศัตรู`,blitz:v=>`พุ่งเร็ว + เรียกระเบิด ${v[0]} ลูก ลูกละ ${v[1]}`,dday:v=>`ทิ้งระเบิดปูพรม ${v[0]} ลูก ลูกละ ${v[1]} (หลบได้)`,orbX:v=>`โล่หมุน +2 ชิ้น ${v}s`,draw:()=>'จั่วไพ่ A=ฟื้น 110 · 2–10=ดาเมจ ×9 · J Q K=ดาเมจ 100 + สตัน',royal:v=>`ไพ่ติดตาม 5 ใบ ใบละ ${v}`,swapPos:v=>`สลับที่กับศัตรู + งง ${v}s`,silence:v=>`ศัตรูใช้สกิลไม่ได้ ${v}s`,quiz:v=>`ถาม ${v[0]} ข้อ ตอบผิดข้อละ ${v[1]}`,dr:v=>`ลดดาเมจที่รับ ${v[0]*100}% ${v[1]}s`,parry:v=>`ตั้งท่า ${v}s: ปัดการโจมตีครั้งแรก แล้วสวน 3 หมัด`,argue:v=>`ดึงศัตรูเข้ามา สายเถียงแรง ×2 ${v}s`,assist:v=>`โล่ ${v[0]} · Ult +20 · ฟื้นเพื่อนสำรอง ${v[1]}`,leap:v=>`กระโดดใส่ศัตรู ดาเมจ ${v} + กระเด็น`,quake:v=>`คลื่นวีนรอบตัว ดาเมจ ${v} + กระเด็น`,stare:v=>`ศัตรูรับดาเมจ +${v[0]*100}% ${v[1]}s`,charm:v=>`ศัตรูตาพร่า โจมตีไม่ได้ ${v}s`,hypno:v=>`สะกดจิต ${v}s: ดาเมจที่ศัตรูทำกลายเป็นฮีลให้ฝั่งเรา`,hide:v=>`วาร์ปหนีไปมุมไกลสุด อมตะ ${v}s · Ult +15`,penalty:v=>`ยิงลูกบอลยักษ์ ${v} เด้ง 3 ครั้ง แรงขึ้นทุกเด้ง (หลบได้)`,charge:v=>`พุ่งแทงทะลุ ${v[0]} ครั้ง ครั้งละ ${v[1]}`,truck:v=>`ขับรถบรรทุกพุ่งข้ามสนามทางเดียว ดาเมจ ${v} + กระเด็น (หลบได้)`};
  for(const k in e)if(D[k])o.push(D[k](e[k]));return o.join(' · ')}
/* ----- pick & intro ----- */
let BR=null;
function brWins(){try{return JSON.parse(localStorage.getItem('brWins')||'{}')}catch(e){return {}}}
let BR_N=1;try{BR_N=+localStorage.getItem('brN')||1}catch(e){}
const brRnd=n=>rgShuf(draftPool()).slice(0,2*n).map(p=>p.i);

const BR_MAPS={classic:{n:'กล่องเลือกตั้ง',ic:'🗳️',bg:'#1597d3',d:'สนามมาตรฐาน ไม่มีอะไรพิเศษ'},
 dorm:{n:'หอพัก',ic:'🛏️',bg:'#7c5a40',d:'🔔 ตรวจหอทุก 20 วินาที ทุกคนหยุดนิ่ง 1.5 วินาที',deco:'🛏️'},
 parade:{n:'สนามสวนสนาม',ic:'🎖️',bg:'#3f7d3a',d:'🗣️ "แถวตรง!" ทุก 15 วินาที ทุกคนสตัน 1 วินาทีแล้วโดนเรียกเข้ากลางสนาม',deco:'🚩'},
 library:{n:'ห้องสมุด',ic:'📚',bg:'#9a7444',sz:540,d:'📚 ชั้นหนังสือ 3 ตู้วางสลับ เดินอ้อมได้ทุกทาง กันกระสุนและกระเด้งคน',deco:'📖'},
 canteen:{n:'โรงอาหาร',ic:'🍜',bg:'#c86a32',d:'🍜 ข้าวมันไก่หล่นกลางสนามทุก 12 วินาที ใครเก็บได้ฟื้น 150',deco:'🍽️'},
 ward:{n:'วอร์ด',ic:'🏥',bg:'#5f8f8b',sz:540,d:'🛏️ เตียงผู้ป่วยวางสลับฟันปลา ต้องวิ่งซิกแซก เตียงกันกระสุนและกระเด้งคน',deco:'🩺'},
 cross:{n:'ทางม้าลาย',ic:'🚦',bg:'#4b5563',d:'🚶 ไฟแดงทุก 12 วินาที คนเดินข้ามทางม้าลาย ชนแล้วกระเด็นและกันกระสุน'},
 rail:{n:'ทางรถไฟ',ic:'🚆',bg:'#6b8e4e',sz:540,d:'🚨 รถไฟวิ่งผ่านราง 1 ใน 2 รางทุก 12 วินาที (มีสัญญาณเตือน) ชนแรง 110 + กระเด็น · กันกระสุนตอนวิ่งผ่าน'},
 laser:{n:'ป้อมเลเซอร์',ic:'🔴',bg:'#1e293b',d:'🔴 ป้อมกลางสนามหมุนยิงเลเซอร์ 2 แฉก ยิง 2.5 วินาที พัก 3 วินาที (มีเส้นเตือน) โดนแล้วไหม้ต่อเนื่อง'},
 tiles:{n:'พื้นสี่สี',ic:'🟥',bg:'#111827',sz:480,d:'🎨 พื้น 4 สี ทุก 10 วินาทีสุ่ม 1 สีให้มีเอฟเฟกต์ เช่น 🔥 ไฟ 🧊 น้ำแข็ง ⚡ ไฟช็อต 💚 ฟื้นเลือด 💪 บัฟ 🌀 งง 🦘 สปริง'},
 volcano:{n:'ภูเขาไฟ',ic:'🌋',bg:'#3b1a12',d:'🌋 ปะทุทุก 30 วินาที นาน 5 วินาที หินไฟตกใส่ (มีวงเตือน) โดนตรงๆ 100 และทิ้งลาวาไหม้ต่อเนื่อง'},
 pool:{n:'สระว่ายน้ำ',ic:'🏊',bg:'#7dd3fc',d:'🌊 สระน้ำกลางสนาม ใครลงไปเดินช้าลง 45%'},
 ice:{n:'ลานน้ำแข็ง',ic:'⛸️',bg:'#cbd5e1',d:'⛸️ พื้นลื่น ทุกคนไถลเร็วขึ้น 35% และกระเด้งแรง'},
 portal:{n:'ห้องวาร์ป',ic:'🌀',bg:'#312e81',d:'🌀 ประตูวาร์ป 2 จุด เดินเข้าแล้วโผล่อีกฝั่ง'},
 court:{n:'สนามบาส',ic:'🏀',bg:'#c2703d',d:'🏀 ลูกบาส 2 ลูกเด้งไปมาทั่วสนาม โดนแล้วเจ็บ 25 + กระเด็น',deco:'🏀'},
 desert:{n:'ทะเลทราย',ic:'🏜️',bg:'#d6b370',d:'🌪️ ทุก 15 วินาทีพายุทราย 5 วินาที ลมพัดทุกคนไปทางเดียว',deco:'🌵'},
 or:{n:'ห้องผ่าตัด',ic:'🩺',bg:'#e2e8f0',d:'✚ แท่นรักษา 2 จุด ยืนบนแท่นฟื้น 15/วินาที (แย่งกัน!)',deco:'💉'},
 dark:{n:'ไฟดับ',ic:'🌑',bg:'#334155',d:'🌑 ทุก 15 วินาทีไฟดับ 6 วินาที มองเห็นแค่รอบตัว'},
 range:{n:'สนามยิงปืน',ic:'🎯',bg:'#57534e',d:'🎯 ป้อมปืนข้างสนามยิงใส่ใครก็ได้ทุก 2.5 วินาที ดาเมจ 25',deco:'🎯'},
 storm:{n:'ฝึกกลางฝน',ic:'⛈️',bg:'#475569',d:'⚡ ฟ้าผ่าจุดสุ่มทุก 5 วินาที ดาเมจ 70 (มีวงเตือนให้หลบ)',deco:'💧'}};
/* ---------- 🎲 random-event maps ---------- */
const BR_EVN={
 spot:['👀','อาจารย์คุมสอบเดินตรวจ','สปอตไลต์กวาด ใครโดนนิ่ง 1 วิ'],paper:['📄','ข้อสอบปลิว','กระดาษเกลื่อนพื้น เหยียบแล้วช้า'],time:['⏰','เหลือ 5 นาที!','ทุกคนเร็วขึ้นและตีแรงขึ้น 5 วิ'],
 box:['📦','นับคะแนน','หีบเรืองแสง ยืนในวงชาร์จอัลติ'],close:['🚪','ปิดหีบ','กำแพงบีบเข้ามา 6 วิ'],inspect:['🕵️','กกต.ตรวจ','สุ่ม 1 คนโดนตรวจ นิ่ง 1.5 วิ'],
 dumb:['🏋️','ดัมเบลกลิ้ง','ดัมเบลกลิ้งตามเลนที่เตือน ชน 45 + กระเด็น'],shake:['🥤','โปรตีนเชค','ใครเก็บได้ดาเมจ +25% 6 วิ'],tread:['🏃','ลู่วิ่งเปิด','แถบลู่วิ่งดันคนไปด้านข้าง'],
 ambu:['🚨','รถพยาบาลออก','รถพยาบาลพุ่งตามเลน ชน 60 + กระเด็น'],stret:['🛏️','เปลหลุด','เปลไถลเด้งไปมา ชนแล้วกระเด็น'],kit:['💉','เคสด่วน','ชุดปฐมพยาบาลตก ฟื้น 15%'],
 fire:['🎆','พลุ','พลุตกตามจุดที่เตือน ระเบิด 50'],ballo:['🎈','ปาเป้า','ลูกโป่งลอย แตะแล้วสุ่มบัฟ/ดีบัฟ'],carou:['🎠','ม้าหมุน','ม้าหมุนกลางสนามดันคนวนรอบ 6 วิ'],
 mud:['💧','น้ำท่วมนา','บ่อโคลน เดินช้าลงครึ่งหนึ่ง'],buffalo:['🐃','ควายวิ่ง','ฝูงควายวิ่งตามเลน ชน 50 + กระเด็น'],rice:['🌾','หน้าเก็บเกี่ยว','ฟ่อนข้าวเก็บแล้วฟื้น 50'],
 wind:['🌬️','ลมแรง','ลมพัดทุกคนไปทางเดียว 4 วิ'],heli:['🚁','เฮลิคอปเตอร์','ไฟส่องไล่ตาม อยู่ในแสงโดน 20/วิ'],crumble:['🧱','ขอบตึกทรุด','สนามหดเข้า 8 วิ'],
 fast:['🎵','เพลงเร็ว','ทุกคนเร็ว ×1.3 5 วิ'],slow:['🎶','เพลงช้า','ทุกคนช้าลง 5 วิ'],mic:['🎙️','ไมค์ทอง','คนเก็บได้ฟื้นเลือดและทำให้ศัตรูรอบตัวงง'],
 chem:['🧴','สารเคมีหก','แอ่งสี: เขียวช้า · ม่วงงง · ฟ้าฟื้นเลือด'],tube:['💥','หลอดทดลองระเบิด','ระเบิด 3 จุดต่อเนื่อง 55'],grow:['⚗️','ยาวิเศษ','สุ่ม 1 คนตัวใหญ่ ตีแรงแต่ช้า 5 วิ'],
 ghost:['👻','ผีโผล่','ผีไล่ตาม ใครโดนแตกตื่นวิ่งมั่ว'],doors:['🚪','ประตูปิดเอง','กำแพงโผล่ใหม่ 6 วิ'],flick:['💡','ไฟกระพริบ','มองไม่ชัด ดาเมจ −25% 4 วิ']};
const BR_EVMAPS={
 exam:{n:'ห้องสอบ',ic:'📝',bg:'#8a7a5c',deco:'✏️',ev:['spot','paper','time']},
 poll:{n:'หน่วยเลือกตั้ง',ic:'🗳️',bg:'#2f5d8a',deco:'🗳️',ev:['box','close','inspect']},
 gym:{n:'ฟิตเนส',ic:'🏋️',bg:'#3f3f46',deco:'💪',ev:['dumb','shake','tread']},
 amb:{n:'ลานรถพยาบาล',ic:'🚑',bg:'#64748b',deco:'➕',ev:['ambu','stret','kit']},
 fair:{n:'งานวัด',ic:'🎡',bg:'#7c2d12',deco:'🏮',ev:['fire','ballo','carou']},
 farm:{n:'ทุ่งนา',ic:'🌾',bg:'#65a30d',deco:'🌱',ev:['mud','buffalo','rice']},
 roof:{n:'ดาดฟ้า',ic:'🏢',bg:'#475569',deco:'📡',ev:['wind','heli','crumble']},
 kara:{n:'ห้องคาราโอเกะ',ic:'🎤',bg:'#581c87',deco:'🎵',ev:['fast','slow','mic']},
 lab:{n:'ห้องแล็บ',ic:'🧪',bg:'#0f766e',deco:'⚗️',ev:['chem','tube','grow']},
 haunt:{n:'ตึกร้าง',ic:'👻',bg:'#1c1917',deco:'🕸️',ev:['ghost','doors','flick']}};
Object.entries(BR_EVMAPS).forEach(([k,m])=>{BR_MAPS[k]={...m,d:`🎲 อีเวนต์สุ่มทุก 12–18 วิ: ${m.ev.map(e=>BR_EVN[e][0]+' '+BR_EVN[e][1]).join(' · ')}`}});
function brEvOn(){try{return BRC.ev!==0}catch(e){return true}}
function brEvStart(B){const m=BR_MAPS[B.map],k=rgPick(m.ev),W=BR_W,r=(a,b)=>a+Math.random()*(b-a),L=B.f.filter(f=>f.hp>0&&!f.bench&&!f.off);const E={k,w:1.5,t:0,obj:[]};
  if(k==='spot'){E.y=r(60,W-60);E.dir=Math.random()<.5?1:-1;E.t=5}
  else if(k==='paper'||k==='mud'){E.t=k==='mud'?8:7;for(let i=0;i<(k==='mud'?4:5);i++)E.obj.push({x:r(40,W-40),y:r(40,W-40),r:k==='mud'?50:34})}
  else if(k==='time'||k==='fast'||k==='slow'){E.w=.8;E.t=5}
  else if(k==='box'){E.t=7;E.obj.push({x:r(60,W-60),y:r(60,W-60),r:42})}
  else if(k==='close'||k==='crumble'){E.t=k==='close'?6:8;E.m=0}
  else if(k==='inspect'){E.w=.8;E.t=.1;E.tg=rgPick(L)}
  else if(k==='dumb'||k==='ambu'||k==='buffalo'){E.hz=Math.random()<.5;E.lane=r(60,W-60);E.dir=Math.random()<.5?1:-1;E.t=1.2;E.p=-60;E.hit=new Set();E.sp=k==='ambu'?700:k==='buffalo'?420:500;E.dmg=k==='ambu'?60:k==='buffalo'?50:45;E.ic=k==='ambu'?'🚑':k==='buffalo'?'🐃':'🏋️';E.n=k==='buffalo'?3:1}
  else if(k==='shake'||k==='kit'||k==='mic'){E.w=.6;E.t=8;E.obj.push({x:r(50,W-50),y:r(50,W-50),r:16,pk:k})}
  else if(k==='rice'){E.w=.6;E.t=8;for(let i=0;i<4;i++)E.obj.push({x:r(40,W-40),y:r(40,W-40),r:16,pk:'rice'})}
  else if(k==='tread'){E.t=6;E.obj=[{y:W*.3,d:1},{y:W*.7,d:-1}]}
  else if(k==='stret'){E.t=5;E.obj.push({x:r(40,W-40),y:30,vx:(Math.random()<.5?-1:1)*220,vy:200,r:20})}
  else if(k==='fire'){E.t=.1;for(let i=0;i<4;i++){const tg=rgPick(L);E.obj.push({x:Math.max(30,Math.min(W-30,(tg?tg.x:W/2)+r(-50,50))),y:Math.max(30,Math.min(W-30,(tg?tg.y:W/2)+r(-50,50))),r:46})}}
  else if(k==='tube'){E.t=1.6;for(let i=0;i<3;i++)E.obj.push({x:r(40,W-40),y:r(40,W-40),r:44,at:i*.5,done:0})}
  else if(k==='ballo'){E.w=.6;E.t=8;for(let i=0;i<5;i++)E.obj.push({x:r(40,W-40),y:r(40,W-40),r:16,pk:'ballo',vy:-12})}
  else if(k==='carou'){E.t=6}
  else if(k==='wind'){E.t=4;E.a=Math.random()*6.28}
  else if(k==='heli'){E.t=6;E.x=W/2;E.y=W/2;E.tg=rgPick(L)}
  else if(k==='chem'){E.t=8;['g','p','b','g','b'].forEach(c=>E.obj.push({x:r(40,W-40),y:r(40,W-40),r:36,c}))}
  else if(k==='grow'){E.w=.8;E.t=5;E.tg=rgPick(L)}
  else if(k==='ghost'){E.t=6;E.x=Math.random()<.5?10:W-10;E.y=r(30,W-30);E.tg=rgPick(L)}
  else if(k==='doors'){E.t=6;for(let i=0;i<3;i++){const hz=Math.random()<.5;E.obj.push({x:r(60,W-60),y:r(60,W-60),w:hz?110:22,h:hz?22:110,shelf:1,evTmp:1})}}
  else if(k==='flick'){E.w=.8;E.t=4}
  B.ev=E;if(!B.sim){brBan(`${BR_EVN[k][0]} ${BR_EVN[k][1]}!`,'#fde68a');snd('hz')}}
function brEvStep(B,dt){if(!brEvOn())return;const W=BR_W,L=B.f.filter(f=>f.hp>0&&!f.bench&&!f.off);L.forEach(f=>f.evMv=1);
  if(!B.ev){B.evT=(B.evT??(8+Math.random()*4))-dt;if(B.evT<=0){B.evT=12+Math.random()*6;brEvStart(B)}return}
  const E=B.ev,k=E.k,ins=(f,o)=>Math.hypot(f.x-o.x,f.y-o.y)<o.r+f.r*.5,dodge=(f,x,y,R)=>{const dx=f.x-x,dy=f.y-y,d=Math.hypot(dx,dy)||1;if(d<R+f.r){const q=.35+(f.p.s[0]||3)/5*.65;f.x+=dx/d*70*q*dt;f.y+=dy/d*70*q*dt}};
  if(E.w>0){E.w-=dt;
    if(['dumb','ambu','buffalo'].includes(k))L.forEach(f=>{const c=E.hz?f.y:f.x;if(Math.abs(c-E.lane)<50){const s=c<E.lane?-1:1,q=.35+(f.p.s[0]||3)/5*.65;if(E.hz)f.y+=s*80*q*dt;else f.x+=s*80*q*dt}});
    if(k==='fire'||k==='tube')E.obj.forEach(o=>L.forEach(f=>dodge(f,o.x,o.y,o.r)));
    if(E.w>0)return;
    if(k==='paper'||k==='mud'||k==='chem'){}
    if(k==='doors')E.obj.forEach(o=>B.obs.push(o));
    if(k==='grow'&&E.tg)E.tg.st.grow=5;
    if(k==='inspect'&&E.tg&&!E.tg.st.inv){E.tg.st.frz=Math.max(E.tg.st.frz||0,1.5);brPop(E.tg.x,E.tg.y-E.tg.r-24,'🕵️ ตรวจ!','#fde68a',15)}
    if(k==='fire'){E.obj.forEach(o=>{B.booms.push({x:o.x,y:o.y,r:o.r,life:.35});L.forEach(f=>{if(ins(f,o)&&!f.st.inv)brDmg(f,f,50,'self')})});B.shake=.3;if(!B.sim)snd('boom')}}
  E.t-=dt;
  if(k==='spot'){const sx=E.dir>0?(1-E.t/5)*W:(E.t/5)*W;E.x=sx;L.forEach(f=>{if(Math.hypot(f.x-sx,f.y-E.y)<70&&!(f.spotT>B.time)&&!f.st.inv){f.spotT=B.time+2.5;f.st.frz=Math.max(f.st.frz||0,1);brPop(f.x,f.y-f.r-20,'👀','#fde68a',15)}})}
  if(k==='paper'||k==='mud')L.forEach(f=>{if(E.obj.some(o=>ins(f,o)))f.evMv*=k==='mud'?.5:.55});
  if(k==='time'||k==='fast')L.forEach(f=>{f.evMv*=1.3;if(k==='time'&&!(f.evDu>B.time)){f.evDu=B.time+5;f.st.dmgUp=[Math.max(f.st.dmgUp?f.st.dmgUp[0]:1,1.15),5]}});
  if(k==='slow')L.forEach(f=>f.evMv*=.6);
  if(k==='box')L.forEach(f=>{if(ins(f,E.obj[0]))f.ult=Math.min(100,(f.ult||0)+14*dt)});
  if(k==='close'||k==='crumble'){const tgt=W*(k==='close'?.18:.22);E.m=E.t>1.2?Math.min(tgt,E.m+tgt*dt/1.5):Math.max(0,E.m-tgt*dt/1.2);L.forEach(f=>{const m=E.m+f.r;if(f.x<m)f.x=m;if(f.x>W-m)f.x=W-m;if(f.y<m)f.y=m;if(f.y>W-m)f.y=W-m});E.wallM=E.m}
  if(['dumb','ambu','buffalo'].includes(k)&&E.w<=0){E.p+=E.sp*dt;const pos=E.dir>0?E.p:W-E.p;E.pos=pos;for(let j=0;j<E.n;j++){const pp=pos-E.dir*j*46;L.forEach(f=>{if(E.hit.has(f))return;const a=E.hz?f.x:f.y,c=E.hz?f.y:f.x;if(Math.abs(a-pp)<26+f.r&&Math.abs(c-E.lane)<26+f.r){E.hit.add(f);if(!f.st.inv){brDmg(f,f,E.dmg,'self');if(E.hz){f.y+=(c<E.lane?-1:1)*60}else{f.x+=(c<E.lane?-1:1)*60}B.shake=.25;if(!B.sim)snd('hit')}}})}if(E.p>W+60+E.n*46)E.t=0}
  if(['shake','kit','mic','rice','ballo'].includes(k)){E.obj=E.obj.filter(o=>{if(o.vy){o.y+=o.vy*dt;if(o.y<20)o.vy=Math.abs(o.vy);if(o.y>W-20)o.vy=-Math.abs(o.vy)}const f=L.find(q=>Math.hypot(q.x-o.x,q.y-o.y)<q.r+o.r);if(!f)return true;
      if(o.pk==='shake'){f.st.dmgUp=[1.25,6];brPop(f.x,f.y-f.r-20,'🥤 +25%','#fde68a',15)}else if(o.pk==='kit'){brHeal(f,f.mx*.15)}else if(o.pk==='rice'){brHeal(f,50)}else if(o.pk==='mic'){E.mh=f;E.mt=5;brPop(f.x,f.y-f.r-20,'🎙️','#fde68a',16)}
      else if(o.pk==='ballo'){const r=Math.random();if(r<.3){brHeal(f,60)}else if(r<.6){f.st.dmgUp=[1.25,4];brPop(f.x,f.y-f.r-20,'🎈 💪','#fde68a',14)}else if(r<.8){f.st.slow=Math.max(f.st.slow||0,2);brPop(f.x,f.y-f.r-20,'🎈 🐢','#a5f3fc',14)}else{f.st.conf=Math.max(f.st.conf||0,1.2);brPop(f.x,f.y-f.r-20,'🎈 🌀','#c4b5fd',14)}}return false});
    if(E.mh&&E.mt>0){E.mt-=dt;const h=E.mh;if(h.hp>0){h.micA=(h.micA||0)+dt;if(h.micA>=1){h.micA=0;brHeal(h,10);L.forEach(e=>{if(e.s!==h.s&&Math.hypot(e.x-h.x,e.y-h.y)<90&&!e.st.inv)e.st.conf=Math.max(e.st.conf||0,1)})}}}}
  if(k==='tread')L.forEach(f=>E.obj.forEach(o=>{if(Math.abs(f.y-o.y)<28)f.x=Math.max(f.r,Math.min(W-f.r,f.x+o.d*90*dt))}));
  if(k==='stret'){const o=E.obj[0];o.x+=o.vx*dt;o.y+=o.vy*dt;if(o.x<o.r||o.x>W-o.r)o.vx=-o.vx;if(o.y<o.r||o.y>W-o.r)o.vy=-o.vy;L.forEach(f=>{if(Math.hypot(f.x-o.x,f.y-o.y)<o.r+f.r&&!(f.strT>B.time)){f.strT=B.time+1;const a=Math.atan2(f.y-o.y,f.x-o.x);f.x+=Math.cos(a)*40;f.y+=Math.sin(a)*40;if(!f.st.inv)brDmg(f,f,15,'self')}})}
  if(k==='tube'){const el=1.6-E.t;E.obj.forEach(o=>{if(!o.done&&el>=o.at){o.done=1;B.booms.push({x:o.x,y:o.y,r:o.r,life:.35});L.forEach(f=>{if(ins(f,o)&&!f.st.inv)brDmg(f,f,55,'self')});B.shake=.25;if(!B.sim)snd('boom')}})}
  if(k==='carou')L.forEach(f=>{const dx=f.x-W/2,dy=f.y-W/2,d=Math.hypot(dx,dy)||1;if(d<120){f.x+=(-dy/d)*120*dt;f.y+=(dx/d)*120*dt}});
  if(k==='wind')L.forEach(f=>{f.x=Math.max(f.r,Math.min(W-f.r,f.x+Math.cos(E.a)*70*dt));f.y=Math.max(f.r,Math.min(W-f.r,f.y+Math.sin(E.a)*70*dt))});
  if(k==='heli'){if(!E.tg||E.tg.hp<=0)E.tg=rgPick(L);if(E.tg){const dx=E.tg.x-E.x,dy=E.tg.y-E.y,d=Math.hypot(dx,dy)||1;E.x+=dx/d*Math.min(d,85*dt);E.y+=dy/d*Math.min(d,85*dt)}E.ha=(E.ha||0)+dt;if(E.ha>=.5){E.ha=0;L.forEach(f=>{if(Math.hypot(f.x-E.x,f.y-E.y)<50+f.r*.5&&!f.st.inv)brDmg(f,f,10,'self')})}}
  if(k==='chem')L.forEach(f=>E.obj.forEach(o=>{if(!ins(f,o))return;if(o.c==='g')f.evMv*=.5;else if(o.c==='b'){f.chA=(f.chA||0)+dt;if(f.chA>=.5){f.chA=0;brHeal(f,6)}}else if(!(f.chT>B.time)&&!f.st.inv){f.chT=B.time+2;f.st.conf=Math.max(f.st.conf||0,1.2)}}));
  if(k==='grow'&&E.tg)E.tg.evMv*=.8;
  if(k==='ghost'){if(!E.tg||E.tg.hp<=0)E.tg=rgPick(L);if(E.tg){const dx=E.tg.x-E.x,dy=E.tg.y-E.y,d=Math.hypot(dx,dy)||1;E.x+=dx/d*Math.min(d,120*dt);E.y+=dy/d*Math.min(d,120*dt);L.forEach(f=>{if(Math.hypot(f.x-E.x,f.y-E.y)<f.r+14&&!(f.ghT>B.time)&&!f.st.inv){f.ghT=B.time+2.5;f.st.conf=Math.max(f.st.conf||0,1.5);brPop(f.x,f.y-f.r-20,'😱','#e5e7eb',16);E.tg=rgPick(L.filter(q=>q!==f))||f}})}}
  if(k==='flick')L.forEach(f=>{if(!(f.flT>B.time)){f.flT=B.time+4;f.st.dmgUp=[.75,4]}});
  if(E.t<=0&&E.w<=0){if(k==='doors')B.obs=B.obs.filter(o=>!o.evTmp);B.ev=null}}
function brEvDraw(x,B){const E=B.ev;if(!E||!brEvOn())return;const W=BR_W,t=B.time;x.save();x.textAlign='center';x.textBaseline='middle';const warn=E.w>0;
  const em=(s,X,Y,sz)=>{x.font=`${sz||22}px sans-serif`;x.fillText(s,X,Y)};
  if(E.k==='spot'){const sx=warn?(E.dir>0?0:W):E.x;if(warn){x.strokeStyle='rgba(253,224,71,.6)';x.setLineDash([8,6]);x.lineWidth=3;x.beginPath();x.moveTo(0,E.y);x.lineTo(W,E.y);x.stroke();x.setLineDash([])}else{x.fillStyle='rgba(253,224,71,.28)';x.beginPath();x.arc(sx,E.y,70,0,6.28);x.fill();em('👀',sx,E.y)}}
  if(E.k==='paper'||E.k==='mud')E.obj.forEach(o=>{x.fillStyle=E.k==='mud'?'rgba(120,72,30,.55)':'rgba(255,255,255,.55)';x.globalAlpha=warn?.4:1;x.beginPath();x.arc(o.x,o.y,o.r,0,6.28);x.fill();x.globalAlpha=1;em(E.k==='mud'?'💧':'📄',o.x,o.y,18)});
  if(E.k==='chem')E.obj.forEach(o=>{x.fillStyle={g:'rgba(74,222,128,.45)',p:'rgba(192,132,252,.45)',b:'rgba(96,165,250,.45)'}[o.c];x.globalAlpha=warn?.4:1;x.beginPath();x.arc(o.x,o.y,o.r,0,6.28);x.fill();x.globalAlpha=1});
  if(E.k==='box'){const o=E.obj[0];x.strokeStyle=`rgba(250,204,21,${.5+.4*Math.sin(t*6)})`;x.lineWidth=4;x.beginPath();x.arc(o.x,o.y,o.r,0,6.28);x.stroke();x.fillStyle='rgba(250,204,21,.15)';x.fill();em('📦',o.x,o.y)}
  if((E.k==='close'||E.k==='crumble')&&E.wallM>0){x.fillStyle=E.k==='close'?'rgba(30,58,138,.55)':'rgba(87,83,78,.65)';const m=E.wallM;x.fillRect(0,0,W,m);x.fillRect(0,W-m,W,m);x.fillRect(0,m,m,W-2*m);x.fillRect(W-m,m,m,W-2*m)}
  if(['dumb','ambu','buffalo'].includes(E.k)){if(warn||E.pos==null){x.fillStyle=`rgba(239,68,68,${.18+.12*Math.sin(t*14)})`;if(E.hz)x.fillRect(0,E.lane-26,W,52);else x.fillRect(E.lane-26,0,52,W);em(E.dir>0?(E.hz?'➡️':'⬇️'):(E.hz?'⬅️':'⬆️'),E.hz?(E.dir>0?20:W-20):E.lane,E.hz?E.lane:(E.dir>0?20:W-20),18)}else for(let j=0;j<E.n;j++){const pp=E.pos-E.dir*j*46;em(E.ic,E.hz?pp:E.lane,E.hz?E.lane:pp,34)}}
  if(['shake','kit','mic','rice','ballo'].includes(E.k))E.obj.forEach(o=>em({shake:'🥤',kit:'💉',mic:'🎙️',rice:'🌾',ballo:'🎈'}[o.pk],o.x,o.y+Math.sin(t*4+o.x)*3,22));
  if(E.k==='mic'&&E.mh&&E.mt>0&&E.mh.hp>0){x.strokeStyle='rgba(250,204,21,.7)';x.lineWidth=3;x.beginPath();x.arc(E.mh.x,E.mh.y,90,0,6.28);x.stroke()}
  if(E.k==='tread')E.obj.forEach(o=>{x.fillStyle='rgba(0,0,0,.3)';x.fillRect(0,o.y-28,W,56);x.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<8;i++){const xx=((i*W/8+o.d*t*90)%W+W)%W;x.fillText(o.d>0?'»':'«',xx,o.y)}});
  if(E.k==='stret')em('🛏️',E.obj[0].x,E.obj[0].y,30);
  if(E.k==='fire'||E.k==='tube')E.obj.forEach(o=>{if(E.k==='tube'&&o.done)return;x.strokeStyle=`rgba(239,68,68,${.5+.4*Math.sin(t*16)})`;x.lineWidth=3;x.setLineDash([6,5]);x.beginPath();x.arc(o.x,o.y,o.r,0,6.28);x.stroke();x.setLineDash([]);em(E.k==='fire'?'🎆':'🧪',o.x,o.y,18)});
  if(E.k==='carou'&&!warn){x.strokeStyle='rgba(253,186,116,.5)';x.lineWidth=3;x.beginPath();x.arc(W/2,W/2,120,0,6.28);x.stroke();em('🎠',W/2,W/2,40)}
  if(E.k==='wind'&&!warn){x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=2;for(let i=0;i<14;i++){const px=((i*71+t*120*Math.cos(E.a))%W+W)%W,py=((i*113+t*120*Math.sin(E.a))%W+W)%W;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(E.a)*22,py+Math.sin(E.a)*22);x.stroke()}}
  if(E.k==='heli'){x.fillStyle='rgba(254,240,138,.3)';x.beginPath();x.arc(E.x,E.y,50,0,6.28);x.fill();em('🚁',E.x,E.y-6,24)}
  if(E.k==='ghost'&&!warn)em('👻',E.x,E.y+Math.sin(t*5)*4,30);
  if(E.k==='grow'&&E.tg&&warn)em('⚗️',E.tg.x,E.tg.y-E.tg.r-26,20);
  if(E.k==='flick'&&!warn&&Math.sin(t*23)>.2){x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,0,W,W)}
  x.restore()}

let BR_MAP='classic';try{BR_MAP=localStorage.getItem('brMap')||'classic'}catch(e){}
function brMapKey(k){k=k||BR_MAP;return k==='rnd'?rgPick(Object.keys(BR_MAPS)):(BR_MAPS[k]?k:'classic')}
let BRC={ft:1,hp:1,pu:1,sd:150,ev:1},SER=null;try{Object.assign(BRC,JSON.parse(localStorage.getItem('brRules')||'{}'))}catch(e){}
const BRC_OPT={ft:[['1','1 เกม'],['2','ใครชนะ 2 ก่อน'],['3','ใครชนะ 3 ก่อน']],hp:[['0.5','HP ×0.5'],['1','HP ปกติ'],['2','HP ×2']],pu:[['1','กล่องบัฟ เปิด'],['0','กล่องบัฟ ปิด']],sd:[['90','Sudden Death 90s'],['150','Sudden Death 150s'],['0','ไม่มี Sudden Death']],ev:[['1','🎲 อีเวนต์แผนที่ เปิด'],['0','🎲 อีเวนต์แผนที่ ปิด']]};
function brRulesRow(){return `<details class="br-rules"${BRC.ft>1||BRC.hp!=1||!BRC.pu||BRC.sd!=150?' open':''}><summary>⚙️ กฎการแข่ง · ${BRC.ft>1?`🏆 ใครชนะ ${BRC.ft} ก่อน`:'1 เกม'}${BRC.hp!=1?` · HP ×${BRC.hp}`:''}${!BRC.pu?' · ไม่มีกล่องบัฟ':''}${BRC.sd!=150?(BRC.sd?` · SD ${BRC.sd}s`:' · ไม่มี SD'):''}</summary>${Object.entries(BRC_OPT).map(([k,L])=>`<div class="ac-btns">${L.map(([v,n])=>`<button data-v="r:${k}:${v}" class="${String(BRC[k])===v?'on':''}">${n}</button>`).join('')}</div>`).join('')}</details>`}
function brRuleSet(v){const [,k,x]=v.split(':');BRC[k]=+x;try{localStorage.setItem('brRules',JSON.stringify(BRC))}catch(e){}SER=null}
function brMapRow(){return `<div class="ac-btns br-map">${[['rnd','🎲','สุ่ม']].concat(Object.entries(BR_MAPS).map(([k,m])=>[k,m.ic,m.n])).map(([k,ic,n])=>`<button data-v="m:${k}" class="${BR_MAP===k?'on':''}">${ic} ${n}</button>`).join('')}</div><p class="br-mapd">${BR_MAP==='rnd'?'🎲 สุ่มแผนที่ทุกแมตช์':BR_MAPS[BR_MAP].d}</p>`}
function brMapInit(B,k){B.map=k;B.traps=[];B.tapes=[];B.ev=null;B.evT=null;(B.f||[]).forEach(f=>f.evMv=1);B.rice=[];B.dom=null;B.sdD=0;B.palB=[];B.bBombs=[];B.cutL=[];B.clov=[];B.bCheese=null;B.mic0=null;B.ratTurn=0;(B.f||[]).forEach(f=>{if(f.rats)f.rats=[];f.cheese=null;f.ratW=null});brSynApply(B);brBday(B);try{brBossInit(B)}catch(e){}{if(!B.opt?.rush&&!B.rush)(B.f||[]).filter(f=>f.k.phase&&!f.phD&&!f.p.name.startsWith('ทศธรรม')).forEach(f=>{f.phD=1;f.mx=Math.round(f.mx/BR_PHB);f.hp=f.mx})}B.mT={dorm:20,parade:15,canteen:8,storm:4,cross:6,rail:6,volcano:8,desert:10,dark:12,range:3}[k]||0;B.wind=0;B.darkT=0;B.nb=[];B.balls=k==='court'?[0,1].map(j=>({x:BR_W*(.3+.4*j),y:BR_W*.2,vx:(j?-1:1)*170,vy:150})):[];B.pads=k==='or'?[[.2,.8],[.8,.2]].map(([a,b])=>({x:BR_W*a,y:BR_W*b,r:34})):k==='portal'?[[.15,.5],[.85,.5]].map(([a,b])=>({x:BR_W*a,y:BR_W*b,r:26})):[];B.poolZ=k==='pool'?{x:BR_W/2,y:BR_W/2,r:BR_W*.22}:null;B.erupt=0;B.rocks=[];B.lava=[];B.strikes=[];B.peds=[];B.trains=[];B.rails=k==='rail'?[BR_W*.3,BR_W*.7]:[];B.laser=k==='laser'?{a:Math.random()*6.28,on:0,t:3}:null;if(k==='tiles'){const n=8;B.tiles={n,c:[...Array(n*n)].map(()=>Math.floor(Math.random()*4)),sel:null,t:3}}else B.tiles=null;B.obs=k==='library'?[[.38,.3],[.5,.7],[.62,.3]].map(([a,b])=>({x:BR_W*a,y:BR_W*b,w:34,h:130,shelf:1})):k==='ward'?[[.19,.22],[.81,.5],[.19,.78]].map(([a,b])=>({x:BR_W*a,y:BR_W*b,w:BR_W*.38,h:32,bed:1})):k==='laser'?[{x:BR_W/2,y:BR_W/2,r:24,turret:1}]:[];
  B.deco=BR_MAPS[k].deco?[...Array(14)].map((_,j)=>({x:((j*97)%13)/13*BR_W+14,y:((j*53)%11)/11*BR_W+14})):[]}
const BR_TC=[['#ef4444','🟥','แดง'],['#3b82f6','🟦','ฟ้า'],['#22c55e','🟩','เขียว'],['#eab308','🟨','เหลือง']];
const BR_TFX={fire:['🔥','ไฟ','เหยียบแล้วไหม้ ดาเมจต่อเนื่อง'],ice:['🧊','น้ำแข็ง','เหยียบแล้วแข็ง 1 วินาที'],shock:['⚡','ไฟช็อต','ดาเมจ 35 ทุกวินาทีที่ยืน'],heal:['💚','ฟื้นเลือด','ฟื้น HP ระหว่างยืน'],buff:['💪','พลังเพิ่ม','ดาเมจ ×1.4 3 วินาที'],conf:['🌀','งง','เดินมั่ว 1.5 วินาที'],spring:['🦘','สปริง','เด้งกระเด็นไปทิศสุ่ม']};
function brTileStep(B,dt,L){const T=B.tiles;T.t-=dt;if(T.t<=0){T.t=10;const c=Math.floor(Math.random()*4),e=rgPick(Object.keys(BR_TFX));T.sel={c,e};brBan(`${BR_TC[c][1]} ${BR_TC[c][2]} = ${BR_TFX[e][0]} ${BR_TFX[e][1]}`,BR_TC[c][0]);snd('hz')}
  const cs=BR_W/T.n;L.forEach(f=>{if(f.burn>0){f.burn-=dt;f.burnA=(f.burnA||0)+12*dt;if(f.burnA>=8){brDmg(f,f,f.burnA,'self');f.burnA=0}}f.tcd=(f.tcd||0)-dt;if(!T.sel||f.st.inv)return;const ix=Math.max(0,Math.min(T.n-1,Math.floor(f.x/cs))),iy=Math.max(0,Math.min(T.n-1,Math.floor(f.y/cs)));if(T.c[iy*T.n+ix]!==T.sel.c||f.tcd>0)return;
   const e=T.sel.e,P=(t)=>brPop(f.x,f.y-f.r-20,t,'#fff',15);
   if(e==='fire'){f.tcd=.5;brDmg(f,f,8,'self');if(!(f.burn>0))P('🔥 ไหม้!');f.burn=3}
   else if(e==='ice'){f.tcd=3;f.st.frz=Math.max(f.st.frz||0,1);P('🧊')}
   else if(e==='shock'){f.tcd=1;brDmg(f,f,35,'self');P('⚡')}
   else if(e==='heal'){f.tcd=.5;brHeal(f,15)}
   else if(e==='buff'){f.tcd=3;f.st.dmgUp=[1.4,3];P('💪')}
   else if(e==='conf'){f.tcd=3;f.st.conf=Math.max(f.st.conf||0,1.5);P('🌀')}
   else if(e==='spring'){f.tcd=1.2;const a=Math.random()*6.28;f.vx=Math.cos(a);f.vy=Math.sin(a);f.st.dash=Math.max(f.st.dash||0,1);P('🦘 ดึ๋ง!')}})}
function brLaserStep(B,dt,L){const z=B.laser;z.a+=dt*1.05;z.t-=dt;if(z.t<=0){z.on=!z.on;z.t=z.on?2.5:3;if(z.on)snd('hz')}if(!z.on)return;const cx=BR_W/2,cy=BR_W/2;
  L.forEach(f=>{if(f.st.inv)return;const R=f.r*(f.st.grow?1.5:1),dx=f.x-cx,dy=f.y-cy;for(const a of [z.a,z.a+Math.PI]){const ux=Math.cos(a),uy=Math.sin(a),pr=dx*ux+dy*uy,pe=Math.abs(-dx*uy+dy*ux);if(pr>0&&pe<R+6){f.lzA=(f.lzA||0)+55*dt;f.burn=Math.max(f.burn||0,1.5);if(f.lzA>=8){brDmg(f,f,f.lzA,'self');f.lzA=0}break}}if(f.burn>0){f.burn-=dt;f.burnA=(f.burnA||0)+8*dt;if(f.burnA>=8){brDmg(f,f,f.burnA,'self');f.burnA=0}}})}
function brMapStep(B,dt){const k=B.map,L=B.f.filter(f=>f.hp>0&&!f.bench);try{gbStep(B,dt,L)}catch(e){}try{window.sigStep&&sigStep(B,dt)}catch(e){}try{trapStep(B,dt)}catch(e){}if(BR_MAPS[k]&&BR_MAPS[k].ev){try{brEvStep(B,dt)}catch(e){}}
  if(B.mT){B.mT-=dt;if(B.mT<=0){
   if(k==='dorm'){B.mT=20;brBan('🔔 ตรวจหอ! ทุกคนหยุด!','#fde68a');snd('hz');L.forEach(f=>f.st.frz=Math.max(f.st.frz||0,1.5))}
   if(k==='parade'){B.mT=15;brBan('🗣️ แถวตรง!','#fde68a');snd('hz');L.forEach(f=>{f.st.frz=Math.max(f.st.frz||0,1);const a=Math.atan2(BR_W/2-f.y,BR_W/2-f.x);f.vx=Math.cos(a);f.vy=Math.sin(a)})}
   if(k==='canteen'){B.mT=12;if(!B.pu.some(u=>u.k==='food')){B.pu.push({x:BR_W/2,y:BR_W/2,k:'food'});brFeed('🍜 ข้าวมันไก่มาแล้ว!')}}
   if(k==='desert'){B.mT=15;B.wind=5;B.windA=Math.random()*6.28;brBan('🌪️ พายุทราย!','#fde68a');snd('hz')}
   if(k==='dark'){B.mT=15;B.darkT=6;brBan('🌑 ไฟดับ!','#94a3b8');snd('hz')}
   if(k==='range'){B.mT=2.5;const t=rgPick(L);if(t){const sx=Math.random()<.5?6:BR_W-6,sy=30+Math.random()*(BR_W-60),a=Math.atan2(t.y-sy,t.x-sx);B.nb.push({x:sx,y:sy,vx:Math.cos(a)*300,vy:Math.sin(a)*300,life:2.5});B.beams.push({x1:sx,y1:sy,x2:sx+Math.cos(a)*24,y2:sy+Math.sin(a)*24,col:'#fde68a',life:.15,wd:6})}}
   if(k==='volcano'){B.mT=30;B.erupt=5;B.rockT=0;brBan('🌋 ภูเขาไฟปะทุ! หินไฟตก 5 วินาที','#fb923c');snd('hz');B.shake=.6}
   if(k==='rail'){B.mT=12;const y=rgPick(B.rails),dir=Math.random()<.5?1:-1;B.trains.push({y,dir,t:1.8,x:dir>0?-60:BR_W+60,hs:[]});brBan('🚨 รถไฟกำลังมา! หลบด่วน','#fca5a5');snd('hz')}
   if(k==='cross'){B.mT=12;brBan('🚦 ไฟแดง! คนข้ามถนน','#fde68a');snd('hz');const dir=(B.pdir=-(B.pdir||-1)),P=['🚶','🚶‍♀️','🧑‍⚕️','👩‍🎓','🧓','🚶‍♂️'];for(let j=0;j<6;j++)B.peds.push({x:dir>0?-20-j*42:BR_W+20+j*42,y:BR_W/2+(Math.random()-.5)*56,v:dir*(55+Math.random()*15),ic:P[j%P.length],r:14})}
   if(k==='storm'){B.mT=5;const t=rgPick(L);if(t)B.strikes.push({x:Math.max(30,Math.min(BR_W-30,t.x+(Math.random()-.5)*60)),y:Math.max(30,Math.min(BR_W-30,t.y+(Math.random()-.5)*60)),t:1.3})}}}
  B.strikes=B.strikes.filter(z=>{z.t-=dt;if(z.t>0)return true;B.beams.push({x1:z.x,y1:0,x2:z.x,y2:z.y,col:'#fef08a',life:.35,wd:8});B.booms.push({x:z.x,y:z.y,r:44,life:.35});B.shake=.3;snd('hz');L.forEach(f=>{if(Math.hypot(f.x-z.x,f.y-z.y)<44+f.r&&!f.st.inv)brDmg(f,f,70,'self')});return false});
  if(B.wind>0){B.wind-=dt;L.forEach(f=>{f.vx+=Math.cos(B.windA)*dt*4;f.vy+=Math.sin(B.windA)*dt*4})}
  if(B.darkT>0)B.darkT-=dt;if(B.nightT>0){B.nightT-=dt;if(!B.nightO||B.nightO.hp<=0)B.nightT=0}
  if(B.poolZ)L.forEach(f=>{f.inPool=Math.hypot(f.x-B.poolZ.x,f.y-B.poolZ.y)<B.poolZ.r});
  if(B.map==='or')L.forEach(f=>{if(B.pads.some(z=>Math.hypot(f.x-z.x,f.y-z.y)<z.r+f.r*.4)){f.orA=(f.orA||0)+15*dt;if(f.orA>=5){brHeal(f,f.orA);f.orA=0}}});
  if(B.map==='portal')L.forEach(f=>{if((f.ptCd||0)>B.time)return;B.pads.forEach((z,j)=>{if(Math.hypot(f.x-z.x,f.y-z.y)<z.r+f.r*.5){const o=B.pads[1-j];f.x=o.x+f.vx*(o.r+f.r+6);f.y=o.y+f.vy*(o.r+f.r+6);f.ptCd=B.time+1.2;brPop(f.x,f.y-f.r-16,'🌀','#c4b5fd',20)}})});
  if(B.balls&&B.balls.length)B.balls.forEach(bl=>{bl.x+=bl.vx*dt;bl.y+=bl.vy*dt;if(bl.x<16||bl.x>BR_W-16){bl.vx*=-1;bl.x=Math.max(16,Math.min(BR_W-16,bl.x))}if(bl.y<16||bl.y>BR_W-16){bl.vy*=-1;bl.y=Math.max(16,Math.min(BR_W-16,bl.y))}
    L.forEach(f=>{if((f.blCd||0)>B.time||f.st.inv)return;if(Math.hypot(f.x-bl.x,f.y-bl.y)<f.r+14){f.blCd=B.time+1;brDmg(f,f,25,'self');const a=Math.atan2(f.y-bl.y,f.x-bl.x);f.vx=Math.cos(a);f.vy=Math.sin(a);f.st.dash=Math.max(f.st.dash||0,.8);bl.vx=-bl.vx;bl.vy=-bl.vy;brPop(f.x,f.y-f.r-20,'🏀 โป๊ก!','#fde68a',15)}})});
  if(B.nb&&B.nb.length)B.nb=B.nb.filter(q=>{q.x+=q.vx*dt;q.y+=q.vy*dt;q.life-=dt;const h=L.find(f=>Math.hypot(f.x-q.x,f.y-q.y)<f.r+5);if(h){if(!h.st.inv)brDmg(h,h,25,'self');return false}return q.life>0&&q.x>-10&&q.x<BR_W+10&&q.y>-10&&q.y<BR_W+10});
  if(B.erupt>0){B.erupt-=dt;B.rockT-=dt;if(B.rockT<=0){B.rockT=.5;const t=Math.random()<.5&&L.length?rgPick(L):null;B.rocks.push({x:Math.max(26,Math.min(BR_W-26,t?t.x+(Math.random()-.5)*90:26+Math.random()*(BR_W-52))),y:Math.max(26,Math.min(BR_W-26,t?t.y+(Math.random()-.5)*90:26+Math.random()*(BR_W-52))),t:1.1})}}
  if(B.rocks&&B.rocks.length)B.rocks=B.rocks.filter(z=>{z.t-=dt;if(z.t>0)return true;B.booms.push({x:z.x,y:z.y,r:34,life:.35});B.shake=Math.max(B.shake,.25);L.forEach(f=>{if(!f.st.inv&&Math.hypot(f.x-z.x,f.y-z.y)<f.r*(f.st.grow?1.5:1)+22){brDmg(f,f,100,'self');brPop(f.x,f.y-f.r-26,'🪨 โดนหินไฟ!','#fb923c',16)}});B.lava.push({x:z.x,y:z.y,r:38,t:4});return false});
  if(B.lava&&B.lava.length){B.lava=B.lava.filter(z=>(z.t-=dt)>0);L.forEach(f=>{if(f.st.inv)return;if(B.lava.some(z=>Math.hypot(f.x-z.x,f.y-z.y)<z.r+f.r*.5)){f.lvA=(f.lvA||0)+20*dt;if(f.lvA>=8){brDmg(f,f,f.lvA,'self');f.lvA=0}}})}
  if(B.tiles)brTileStep(B,dt,L);if(B.laser)brLaserStep(B,dt,L);
  B.trains=(B.trains||[]).filter(t=>{if(t.t>0){t.t-=dt;return true}t.x+=t.dir*560*dt;const L2=330,x0=t.dir>0?t.x-L2:t.x,x1=t.dir>0?t.x:t.x+L2;L.forEach(f=>{const R=f.r*(f.st.grow?1.5:1);if(!t.hs.includes(f)&&Math.abs(f.y-t.y)<R+24&&f.x>x0-R&&f.x<x1+R){t.hs.push(f);B.shake=.6;if(!f.st.inv)brDmg(f,f,110,'self');const up=f.y<t.y?-1:1;f.vy=up;f.vx=t.dir*.5;f.y=t.y+up*(R+26);f.st.dash=Math.max(f.st.dash||0,1);if(!f.st.inv)f.st.frz=Math.max(f.st.frz||0,.5);brPop(f.x,f.y-f.r-20,'🚆 โดนรถไฟ!','#fca5a5',20);snd('ko')}});B.pj=B.pj.filter(q=>!(Math.abs(q.y-t.y)<24&&q.x>x0&&q.x<x1));return t.dir>0?t.x-L2<BR_W+60:t.x+L2>-60});
  B.peds=(B.peds||[]).filter(q=>{q.x+=q.v*dt;L.forEach(f=>{const R=f.r*(f.st.grow?1.5:1),dx=f.x-q.x,dy=f.y-q.y,d=Math.hypot(dx,dy)||1;if(d<R+q.r){const nx=dx/d,ny=dy/d;f.x=q.x+nx*(R+q.r);f.y=q.y+ny*(R+q.r);f.vx=nx;f.vy=ny;f.st.dash=Math.max(f.st.dash||0,.5);if(!q.hit||B.time-q.hit>1){q.hit=B.time;brPop(q.x,q.y-22,'😠','#fff',14)}}});B.pj=B.pj.filter(z=>Math.hypot(z.x-q.x,z.y-q.y)>q.r+4);return q.v>0?q.x<BR_W+260:q.x>-260});
  for(const o of B.obs){if(o.w){const x0=o.x-o.w/2,x1=o.x+o.w/2,y0=o.y-o.h/2,y1=o.y+o.h/2;L.forEach(f=>{const R=f.r*(f.st.grow?1.5:1),cx=Math.max(x0,Math.min(x1,f.x)),cy=Math.max(y0,Math.min(y1,f.y));let dx=f.x-cx,dy=f.y-cy,d=Math.hypot(dx,dy);if(d>=R)return;if(d<.01){const up=f.y<o.y;dx=0;dy=up?-1:1;d=1;f.y=up?y0:y1}const nx=dx/d,ny=dy/d;f.x=cx+nx*R;f.y=cy+ny*R;const v=f.vx*nx+f.vy*ny;if(v<0){f.vx-=2*v*nx;f.vy-=2*v*ny}});B.pj=B.pj.filter(q=>!(q.x>x0&&q.x<x1&&q.y>y0&&q.y<y1));continue}
    L.forEach(f=>{const R=f.r*(f.st.grow?1.5:1),dx=f.x-o.x,dy=f.y-o.y,d=Math.hypot(dx,dy)||1;if(d<R+o.r){const nx=dx/d,ny=dy/d;f.x=o.x+nx*(R+o.r);f.y=o.y+ny*(R+o.r);const v=f.vx*nx+f.vy*ny;if(v<0){f.vx-=2*v*nx;f.vy-=2*v*ny}}});
    B.pj=B.pj.filter(q=>Math.hypot(q.x-o.x,q.y-o.y)>o.r)}}
const SND={on:true,ctx:null,last:0};try{SND.on=localStorage.getItem('brSnd')!=='0'}catch(e){}
function sndInit(){try{if(!SND.ctx)SND.ctx=new (window.AudioContext||window.webkitAudioContext)();if(SND.ctx.state==='suspended')SND.ctx.resume()}catch(e){}}
function snd(t){if(!SND.on||!SND.ctx||!BR||BR.sim||BR.ff)return;if(BR_SPEED>=4&&t!=='win'&&t!=='ult'&&t!=='ko'&&RND0()<.5)return;try{const c=SND.ctx,now=c.currentTime;if(t==='hit'){if(now-SND.last<.08)return;SND.last=now}
  const P={hit:[[260,.05,'square',.03]],big:[[140,.12,'square',.07]],ult:[[330,.1,'sawtooth',.06],[660,.2,'sawtooth',.06]],ko:[[180,.45,'triangle',.2]],win:[[523,.12,'square',.06],[659,.12,'square',.06],[784,.3,'square',.06]],hz:[[220,.25,'sine',.1],[160,.25,'sine',.1]],pass:[[880,.07,'sine',.05],[1320,.12,'sine',.04]],shield:[[520,.08,'triangle',.05],[780,.12,'triangle',.04]],dodge:[[1200,.05,'sine',.04],[600,.06,'sine',.03]],stun:[[700,.06,'square',.04],[500,.06,'square',.04],[700,.06,'square',.04]],boom:[[90,.35,'sawtooth',.12]],yawn:[[420,.7,'sine',.06]],snore:[[95,.45,'sawtooth',.05],[70,.5,'sawtooth',.04]],sparkle:[[1568,.06,'sine',.04],[2093,.06,'sine',.035],[2637,.12,'sine',.03]],squeak:[[2100,.04,'sine',.04],[2600,.05,'sine',.035],[1900,.04,'sine',.03]]}[t];if(!P)return;
  let tt=now;P.forEach(([f,d,ty,v])=>{const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.setValueAtTime(f,tt);if(t==='ko'||t==='boom')o.frequency.exponentialRampToValueAtTime(35,tt+d);if(t==='yawn'){o.frequency.linearRampToValueAtTime(620,tt+d*.35);o.frequency.exponentialRampToValueAtTime(180,tt+d)}if(t==='snore')o.frequency.linearRampToValueAtTime(f*1.6,tt+d*.6);g.gain.setValueAtTime(v,tt);g.gain.exponentialRampToValueAtTime(.0001,tt+d);o.connect(g);g.connect(c.destination);o.start(tt);o.stop(tt+d+.03);tt+=d*.85})}catch(e){}}
function brRng(seed){let a=seed>>>0;return ()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
/* sounds and pictures must not use up the fight's own seeded numbers */
const RND0=Math.random.bind(Math);
function brWith(rng,fn){const o=Math.random;Math.random=rng;try{return fn()}finally{Math.random=o}}


const RUSH_BUFFS={hp:['❤️','HP +40%'],dmg:['⚔️','ดาเมจ ×1.3'],ult:['⚡','ชาร์จ Ult เร็วขึ้น 60%'],shield:['🛡️','เริ่มทุกรอบด้วยโล่ 150'],ls:['🩸','ดูดเลือด 12% ของดาเมจ'],spd:['💨','เร็วขึ้น 25%'],cd:['⏱️','คูลดาวน์สกิล −30%'],heal:['💚','ฟื้น 85% ระหว่างรอบ (ปกติ 55%)'],cc:['🧊','ติดสถานะสั้นลงครึ่งหนึ่ง'],crit:['🎯','15% โจมตีคริ ×2'],thorn:['🌵','สะท้อน 20% ของดาเมจที่โดน'],burn:['🔥','อาวุธทำให้ศัตรูติดไฟ'],ultst:['🔋','เริ่มทุกรอบด้วย Ult 50%'],bslow:['🐢','บอสช้าลง 15%'],last:['💪','เลือดต่ำกว่า 30% ดาเมจ ×1.5'],frz:['❄️','8% โจมตีทำให้ศัตรูแข็ง'],pu:['🗳️','กล่องบัฟโผล่บ่อยขึ้น 2 เท่า'],help:['🪖','เริ่มทุกรอบพร้อมผู้ช่วย 2 ตัว'],rev:['✝️','ตายแล้วฟื้น 40% ได้ 1 ครั้งต่อรัน'],
 regen:['🌿','ฟื้น 1% HP ทุกวินาที'],arm:['🦺','รับดาเมจ −15%'],dodge:['💃','10% หลบการโจมตี'],exec:['☠️','บอสเลือดต่ำกว่า 20% โดนดาเมจ ×1.3'],first:['🏹','ดาเมจ ×1.5 ใน 10 วินาทีแรก'],
 giant:['🦣','ตัวใหญ่ขึ้น 25% · HP +25%'],tiny:['🐜','ตัวเล็กลง 25% · เร็วขึ้น 10%'],vamp:['🧛','ใช้ Ult แล้วฟื้น 25%'],dbl:['🎲','25% ใช้สกิลซ้ำทันที'],shreg:['🔰','ได้โล่ 60 ทุก 8 วินาที'],
 bweak:['🩹','บอสเริ่มด้วยเลือด −15%'],pdel:['🧯','บอสเข้าเฟส 2 ที่ 50% และเฟส 3 ที่ 20%'],bnoult:['🔇','บอสชาร์จ Ult ช้าลง 40%'],bdmg:['🥀','บอสดาเมจ −15%'],feast:['🍖','ชนะรอบแล้วฟื้นเพิ่มอีก 25%'],
 aura:['🦠','ศัตรูในระยะ 90 เสียเลือดเรื่อยๆ'],bump:['🏓','ชนศัตรูแล้วศัตรูกระเด็น'],ramp:['📈','ดาเมจ +2% ทุก 5 วินาที (สูงสุด +40%)'],clutch:['😤','เลือดต่ำกว่า 40% ครั้งแรก อมตะ 2 วินาที + โล่ 100'],coin:['🪙','โยนเหรียญทุกรอบ: ดาเมจ ×1.4 หรือ HP +30%'],bsil:['🤐','บอสใช้สกิลไม่ได้ 6 วินาทีแรก']};
let RUSH=null;try{RUSH=JSON.parse(localStorage.getItem('brRush')||'null')}catch(e){}
function rushSave(){try{localStorage.setItem('brRush',JSON.stringify(RUSH))}catch(e){}}
function rushBest(){try{return +localStorage.getItem('rushBest')||0}catch(e){return 0}}
function rushMenuSub(){if(RUSH&&!RUSH.done&&RUSH.buffs)return RUSH.buffs.length===3?`▶️ ค้างอยู่ · บอส ${RUSH.round}/5`:'▶️ ค้างอยู่ · เลือกบัฟ';const b=rushBest();return `สู้บอส 5 ตัวติดกัน${b?` · ดีสุด ${b>=6?'🏆 ผ่านครบ':b-1+'/5'}`:''}`}
function rushStart(){if(RUSH&&!RUSH.done&&RUSH.buffs){return RUSH.buffs.length===3?rushShow():rushBuffs()}RUSH=null;rushPick()}
function rushPick(){arRound.textContent='👑 Boss Rush';const pool=draftPool();
  simScr(`<p class="ar-h">👑 Boss Rush</p><p class="ar-sub">เลือก 1 คน เลือกบัฟ 3 รอบ (สุ่ม 3 เลือก 1) แล้วสู้บอส 5 ตัวติดกัน เลือดไม่ฟื้นเต็มระหว่างรอบ · บอสตัวใหญ่ สกิลขั้นสุด และมี 3 เฟส</p>
   ${pkBar()}<div class="sim-pick">${pool.map(p=>`<button class="sp" data-v="${p.i}" ${pkAttrs(p)}>${pkRole(p)}<img src="${p.img}" alt=""><b>${esc(pkN(p))}</b><small>${brKit(p).wp.ic} ${brKit(p).t}</small></button>`).join('')}</div>
   <button class="ar-btn" data-v="back" style="justify-content:center">กลับเมนู</button>`);pkWire(arBody);
  simWait().then(v=>{if(v==='back')return menu();const pid=+v,bosses=rgShuf(pool.map(p=>p.i).filter(i=>i!==pid)).slice(0,5);bosses[4]=bossPickIdx();if(Math.random()<.5)bosses[2]=bossPickIdx([bosses[4]]);RUSH={pid,bosses,round:1,hp:1,buffs:[],done:0};supPick('🤝 เลือกซัพพอร์ต',[pid].concat(bosses),null,i=>{RUSH.sup=i;try{rushSave()}catch(e){}rushBuffs()})})}
function rushBuffs(){arRound.textContent='👑 Boss Rush';const P=RGP[RUSH.pid],st=RUSH.buffs.length;if(!RUSH.offer||RUSH.offer.st!==st){RUSH.offer={st,o:rgShuf(Object.keys(RUSH_BUFFS).filter(k=>!RUSH.buffs.includes(k))).slice(0,3)};rushSave()}
  simScr(`<p class="ar-h">✨ เลือกบัฟ ${st+1}/3</p><p class="ar-sub">${esc(nm1(P.name))} · ${brKit(P).t} · สุ่มมา 3 อย่าง เลือก 1</p>
   ${st?`<p class="ar-sub">ได้แล้ว: ${RUSH.buffs.map(b=>RUSH_BUFFS[b][0]+' '+RUSH_BUFFS[b][1]).join(' · ')}</p>`:''}
   <div class="tr-ms">${RUSH.offer.o.map(k=>`<button class="ar-btn" data-v="${k}"><span class="ic">${RUSH_BUFFS[k][0]}</span><span>${RUSH_BUFFS[k][1]}</span></button>`).join('')}</div>
   <div class="ar-row" style="margin-top:10px"><button class="ar-btn" data-v="back" style="justify-content:center">${st?'เริ่มใหม่':'เปลี่ยนตัว'}</button></div>`);
  simWait().then(v=>{if(v==='back')return rushPick();RUSH.buffs.push(v);RUSH.offer=null;rushSave();RUSH.buffs.length<3?rushBuffs():rushShow()})}
function rushBossHP(i,r){return Math.round(brHP(RGP[i])*(.45+.08*r)/10)*10}
function rushShow(){try{achCheck()}catch(e){}if(!RUSH)return rushPick();const P=RGP[RUSH.pid];
  if(RUSH.done){const best=Math.max(rushBest(),RUSH.round);try{localStorage.setItem('rushBest',best)}catch(e){}const win=RUSH.round>5;
    simScr(`<div class="tr-ch"><p class="ar-sub">👑 Boss Rush</p><img src="${P.img}" alt=""><p class="big">${win?'🏆 ผ่านบอสครบ 5 ตัว!':`💀 แพ้ที่บอสตัวที่ ${RUSH.round}`}</p><p class="ar-sub">${esc(P.name)} · บัฟ ${RUSH.buffs.map(b=>RUSH_BUFFS[b][0]).join(' ')}</p>
     <div class="tr-path">${RUSH.bosses.map((b,k)=>`<div>${k+1<RUSH.round?'✅':k+1===RUSH.round&&!win?'💀':'⬜'} บอส ${k+1} · <b>${esc(nm1(RGP[b].name))}</b></div>`).join('')}</div></div>
     <div class="ar-row"><button class="ar-btn pri" data-v="new" style="justify-content:center">👑 เล่นใหม่</button><button class="ar-btn" data-v="back" style="justify-content:center">กลับเมนู</button></div>`);
    return simWait().then(v=>{RUSH=null;rushSave();v==='new'?rushPick():menu()})}
  const r=RUSH.round,b=RUSH.bosses[r-1],B=RGP[b],k=brKit(B);
  simScr(`<p class="ar-h">👑 บอสตัวที่ ${r}/5</p>
   <div class="tr-ms">${RUSH.bosses.map((x,j)=>`<div class="tr-m${j+1===r?' cur':''}"><div class="tr-p ${j+1<r?'l':''}"><img src="${RGP[x].img}" alt=""><b>${j+1<r?'✅ ':''}${esc(nm1(RGP[x].name))}</b></div><span>${j+1===r?'👑 ต่อไป':'BOSS '+(j+1)}</span><div></div></div>`).join('')}</div>
   <div class="bv-tab" style="margin-top:12px"><div class="bvr"><div class="bvl">👑 ${esc(nm1(B.name))} · ร่างบอส</div></div>
    <div class="bvr"><div class="bvc s1" style="grid-column:1/-1"><b>❤️ HP ${rushBossHP(b,r)}</b> · ตัวใหญ่ขึ้น<br><b>✨ ${k.ab.ic} ${esc(k.ab.n)} MAX</b><small>แรงขึ้น ×1.3 ใช้ไวขึ้น 15% · ${(k.ab.d||brED(k.ab.e))}</small>
     <b>💢 PHASE 2</b><small>เลือดต่ำกว่า 66%: ดาเมจ ×1.15 เร็วขึ้น ทุกสกิลปล่อยคลื่น 👑 กระแทกตามมา</small>
     <b>💀 PHASE 3</b><small>ต่ำกว่า 33%: ดาเมจ ×1.3 ไม่ติดสถานะ สกิลไวเกือบเท่าตัว ปล่อยอัลติ ${k.ul.ic} ${esc(k.ul.n)} ทันที</small></div></div></div>
   <p class="ar-sub" style="margin-top:8px">${esc(nm1(P.name))} · ❤️ ${Math.round(RUSH.hp*100)}% · บัฟ ${RUSH.buffs.map(x=>RUSH_BUFFS[x][0]+' '+RUSH_BUFFS[x][1]).join(' · ')}</p>
   <div class="ar-row"><button class="ar-btn pri" data-v="go" style="justify-content:center">🥊 สู้บอส!</button></div>
   <div class="ar-row"><button class="ar-btn" data-v="back" style="justify-content:center">กลับเมนู</button><button class="ar-btn" data-v="quit" style="justify-content:center">🗑️ ยอมแพ้</button></div>`);
  simWait().then(v=>{if(v==='back')return menu();if(v==='quit'){return uiConfirm('ยอมแพ้ Boss Rush นี้?','ยอมแพ้').then(ok=>{if(!ok)return rushShow();RUSH.done=1;rushSave();return rushShow()})}BR_N=1;brFight([RUSH.pid,b],{rush:1,map:brMapKey('rnd')})})}
function rushPrep(B){const RS=B.opt&&B.opt.daily?DAILY:RUSH,pl=B.f[0],bo=B.f[1],r=RS.round,bf=RS.buffs;
  bo.bossF=1;bo.r=40;bo.mx=bo.hp=rushBossHP(RS.bosses[r-1],r)*(RS.daily?4:1);const k=bo.k;bo.k={...k,phase:1,abm:1.3,ab:{...k.ab,n:k.ab.n+' MAX',cd:k.ab.cd*.85}};bo.abT=bo.k.ab.cd*.5;
  if(bf.includes('hp'))pl.mx=Math.round(pl.mx*1.4);pl.hp=Math.max(1,Math.round(pl.mx*RS.hp));if(bf.includes('dmg'))pl.bDmg=1.3;if(bf.includes('ult'))pl.bUlt=1.6;if(bf.includes('shield'))pl.sh=150;if(bf.includes('ls'))pl.bLs=.12;if(bf.includes('spd'))pl.bSp=1.25;if(bf.includes('cd'))pl.bCd=.7;if(bf.includes('cc'))pl.bCC=1;if(bf.includes('crit'))pl.bCrit=1;if(bf.includes('thorn'))pl.bThorn=1;if(bf.includes('burn'))pl.bBurn=1;if(bf.includes('ultst'))pl.ult=50;if(bf.includes('bslow'))bo.bSp=.85;if(bf.includes('last'))pl.bLast=1;if(bf.includes('frz'))pl.bFrz=1;if(bf.includes('help'))brEff(pl,{summon:[2,20,12]});if(bf.includes('rev')&&!RS.revUsed)pl.rev=.4;
  if(bf.includes('regen'))pl.bRegen=1;if(bf.includes('arm'))pl.bArm=1;if(bf.includes('dodge'))pl.bDodge=1;if(bf.includes('exec'))pl.bExec=1;if(bf.includes('first'))pl.bFirst=1;
  if(bf.includes('giant')){pl.r*=1.25;pl.mx=Math.round(pl.mx*1.25);pl.hp=Math.round(pl.hp*1.25)}if(bf.includes('tiny')){pl.r*=.75;pl.bSp=(pl.bSp||1)*1.1}if(bf.includes('vamp'))pl.bVamp=1;if(bf.includes('dbl'))pl.bDbl=1;if(bf.includes('shreg'))pl.bShreg=1;
  if(bf.includes('bweak'))bo.hp=Math.round(bo.mx*.85);if(bf.includes('pdel')){bo.ph2=.5;bo.ph3=.2}if(bf.includes('bnoult'))bo.bUlt=.6;if(bf.includes('bdmg'))bo.bDmg=.85;
  if(bf.includes('aura'))pl.bAura=1;if(bf.includes('bump'))pl.bKnock=1;if(bf.includes('ramp'))pl.bRamp=1;if(bf.includes('clutch'))pl.bClutch=1;if(bf.includes('bsil'))bo.st.sil=6;
  if(bf.includes('coin')){if(Math.random()<.5){pl.bDmg=(pl.bDmg||1)*1.4;brPop(pl.x,pl.y-pl.r-30,'🪙 ดาเมจ ×1.4','#fde68a',15)}else{pl.mx=Math.round(pl.mx*1.3);pl.hp=Math.round(pl.hp*1.3);brPop(pl.x,pl.y-pl.r-30,'🪙 HP +30%','#86efac',15)}}
  brBan(`👑 BOSS ${r}/5 · ${nm1(bo.p.name)}`,'#facc15');B.shake=.5}
function rushRecord(won,pl){if(pl.revUsed)RUSH.revUsed=1;if(!won){RUSH.done=1;rushSave();return}const heal=(RUSH.buffs.includes('heal')?.85:.55)+(RUSH.buffs.includes('feast')?.25:0);RUSH.hp=Math.min(1,pl.hp/pl.mx+heal);RUSH.round++;if(RUSH.round>5)RUSH.done=1;rushSave()}


/* ---------- SURVIVAL ---------- */
const SV_UP={dmg:['🗡️','ดาเมจอาวุธหลัก +15%'],aspd:['⚡','อาวุธหลักยิง/ตีเร็วขึ้น 12%'],proj:['➕','กระสุน +1 (อาวุธยิง) · อาวุธอื่นดาเมจ +10%'],
 books:['📚','อาวุธเสริม: ชีทลอยรอบตัว ฟาดศัตรู','W'],aura:['🔥','อาวุธเสริม: ออร่าไฟเผาศัตรูรอบตัว','W'],chain:['🌩️','อาวุธเสริม: สายฟ้าฟาดศัตรูหลายตัว','W'],knife:['🔪','อาวุธเสริม: ปามีดใส่ศัตรูใกล้สุด','W'],bomb:['💣','อาวุธเสริม: ทิ้งระเบิดใส่กลุ่มศัตรู','W'],boomer:['🪃','อาวุธเสริม: บูมเมอแรงขว้างแล้ววนกลับ','W'],nova:['❄️','อาวุธเสริม: คลื่นน้ำแข็งรอบตัว ทำให้ศัตรูช้า','W'],tornado:['🌪️','อาวุธเสริม: ปล่อยพายุหมุนไล่กวาดศัตรู','W'],
 mag:['🧲','ดูด 💎 ไกลขึ้น'],hp:['❤️','HP สูงสุด +15% และฟื้น'],regen:['🌿','ฟื้น HP ทุกวินาที'],arm:['🛡️','รับดาเมจ −6%'],spd:['💨','เร็วขึ้น 10%'],ls:['🩸','ดูดเลือด +4%'],cd:['✨','คูลดาวน์สกิล −12%'],ult:['⚡','ชาร์จ Ult +15%'],
 food:['🍜','พิเศษ: ศัตรูดรอปข้าวมันไก่ (ฟื้น)','S',3],vamp:['🧛','พิเศษ: ฆ่าศัตรูแล้วฟื้น HP','S',3],boom:['💥','พิเศษ: ศัตรูตายแล้วระเบิดใส่ตัวข้างๆ','S',3],tstop:['⏳','พิเศษ: ทุก 40 วินาทีหยุดเวลาศัตรู 3 วินาที','S',1],rev:['👼','พิเศษ: ตายแล้วฟื้น 50% (1 ครั้ง)','S',1],pull:['🌀','พิเศษ: ทุก 30 วินาทีดูด 💎 ทั้งจอ','S',1],dbl:['🔁','พิเศษ: 25% ใช้สกิลซ้ำทันที','S',1],shield:['🔰','พิเศษ: ได้โล่ทุก 10 วินาที','S',3],crit:['🎯','พิเศษ: โอกาสคริ ×2 (+10%/เลเวล)','S',3],dodge:['👟','พิเศษ: หลบการโจมตี (+8%/เลเวล)','S',3]};
const SV_EVO={books:['cd','📖','ตำราศักดิ์สิทธิ์','ชีท 6 เล่ม วงกว้างขึ้น แรงขึ้น ผลักศัตรู'],aura:['hp','☀️','เตาเผาวอร์ด','ออร่าใหญ่ขึ้น เผาแรง ×2 ศัตรูที่โดนเผาฟื้น HP ให้'],chain:['aspd','⛈️','พายุสายฟ้า','ฟาด 8 ตัว ถี่ขึ้น 2 เท่า สตันสั้นๆ'],knife:['proj','🗡️','มีดผ่าตัดพันเล่ม','ปามีด 12 เล่มรอบตัว ถี่ขึ้น'],
 bomb:['boom','☢️','ระเบิดนิวเคลียร์','ระเบิดใหญ่ขึ้น แรงขึ้น และระเบิดซ้ำอีกรอบ'],boomer:['spd','🌀','บูมเมอแรงคู่','บูมเมอแรงคู่ ถี่ 2 เท่า แรงขึ้น'],nova:['arm','🧊','ยุคน้ำแข็ง','แช่แข็งศัตรู 1 วิ แทนสโลว์ · ดาเมจ ×1.5'],tornado:['mag','🌀','เฮอริเคน','พายุเพิ่ม 2 ลูก อยู่นานขึ้น ดูด 💎 ทั้งจอทุกครั้ง']};
Object.entries(SV_EVO).forEach(([w,[p,ic,n,d]])=>SV_UP['evo_'+w]=[ic,`⭐ ${n}: ${d}`,'E',1]);
const svMax=k=>SV_UP[k][3]||5,svIsW=k=>SV_UP[k][2]==='W',svIsS=k=>SV_UP[k][2]==='S',svIsE=k=>SV_UP[k][2]==='E';
function svEvoReady(sv){return Object.keys(SV_EVO).filter(w=>(sv.up[w]||0)>=svMax(w)&&(sv.up[SV_EVO[w][0]]||0)>=1&&!sv.up['evo_'+w])}

function svClock(t){t=Math.floor(t);return `${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`}
function svBest(){try{return JSON.parse(localStorage.getItem('svBest')||'null')}catch(e){return null}}
function svMenuSub(){const b=svBest();return b?`ดีสุด ${svClock(b.t)} · ☠️ ${b.kills}`:'สู้ไม่รู้จบ เก็บ 💎 เลเวลอัป'}
function svPick(){arRound.textContent='🧟 Survival';const pool=draftPool(),b=svBest();
  simScr(`<p class="ar-h">🧟 Survival</p><p class="ar-sub">สู้ไม่รู้จบจนกว่าจะตาย · ล้มศัตรูเก็บ 💎 เลเวลอัปเลือกพลัง · ทุก 60 วินาทีเจอ Elite · ทุก 5 นาทีเจอบอส (บางทีเป็นตัวลับ!)</p>
   ${b?`<div class="tr-path"><div>🏆 สถิติดีสุด: <b>${svClock(b.t)}</b> · ☠️ ${b.kills} · Lv ${b.lv} · ${esc(nm1(RGP[b.pid].name))}</div></div>`:''}
   ${pkBar()}<div class="sim-pick">${pool.map(p=>`<button class="sp" data-v="${p.i}" ${pkAttrs(p)}>${pkRole(p)}<img src="${p.img}" alt=""><b>${esc(pkN(p))}</b><small>${brKit(p).wp.ic} ${brKit(p).t}</small></button>`).join('')}</div>
   <button class="ar-btn" data-v="back" style="justify-content:center">กลับเมนู</button>`);pkWire(arBody);
  simWait().then(v=>{if(v==='back')return menu();const pid=+v,pool2=draftPool().filter(p=>p.i!==pid);BR_N=1;brFight([pid,rgPick(pool2).i],{surv:1,map:brMapKey('rnd')})})}
function svPrep(B){const pl=B.f[0];pl.mx=pl.hp=Math.round(pl.mx*1.5);pl.x=BR_W/2;pl.y=BR_W/2;B.sv={kills:0,lv:1,xp:0,need:10,up:{},spT:1,elT:90,boT:300,boN:0,pend:0};B.gems=[];B.food=[];
  const g=B.f[1];svGruntify(g,0);g.x=60;g.y=60}
function svGruntify(f,m){f.grunt=1;f.r=15;f.mx=f.hp=Math.round((30+30*m)*Math.pow(1.15,Math.max(0,Math.floor(m*2)-4)));f.k={...f.k,t:'Grunt',wp:{n:'ชน',ic:'👊',k:'melee',d:3+2*m},ab:{n:'',ic:'',cd:1e9,e:{}},ul:{n:'',ic:'',e:{}}};f.w=f.k.wp;f.ult=-1e9;f.abT=1e9;f.sp=.75+.04*m}
function svSpawn(B,kind){const pool=draftPool(),m=B.bt/60,P=B.f[0];let x,y;for(let t=0;t<20;t++){x=30+Math.random()*(BR_W-60);y=30+Math.random()*(BR_W-60);if(Math.hypot(x-P.x,y-P.y)>260)break}
  if(kind==='boss'){const all=RGP.filter(p=>p.name!==P.p.name&&!p.npc&&!p.custom),p=B.sv.boN%2===1?RGP[bossPickIdx()]:rgPick(all),f=brF(p,1);f.x=x;f.y=y;f.bossF=1;f.r=40;f.mx=f.hp=Math.round(brHP(p)*(2+1*B.sv.boN));f.bDmg=1.6+.4*B.sv.boN;const k=f.k;f.k={...k,phase:1,abm:1.3,ab:{...k.ab,cd:k.ab.cd*.85}};f.abT=f.k.ab.cd*.5;f.svBoss=1;try{brBossInit({f:[f]})}catch(e){}B.f.push(f);B.sv.boN++;brBan(`👑 BOSS: ${p.secret&&!secUnlocked().includes(p.name)?'❓ ตัวลับ!':nm1(p.name)}`,'#facc15');B.shake=.6;snd('ult');return}
  const p=rgPick(pool.filter(q=>q.name!==P.p.name)),f=brF(p,1);f.x=x;f.y=y;
  if(kind==='elite'){f.mx=f.hp=Math.round(brHP(p)*(.3+.25*m)*Math.pow(1.08,Math.floor(m*2)));f.bDmg=.9+.12*m;f.svElite=1;{const ue={...f.k.ul.e};['swapHp','equalize','execute','timestop','copyUlt','randomUlt','www'].forEach(q=>delete ue[q]);if(!Object.keys(ue).length)ue.nuke=120;f.k={...f.k,ul:{...f.k.ul,e:ue}}}brBan(`⭐ ELITE: ${nm1(p.name)}`,'#fde68a')}else svGruntify(f,m);B.f.push(f)}
function svKill(t){const B=BR,sv=B.sv;sv.kills++;const v=t.svBoss?40:t.svElite?12:1;for(let j=0;j<Math.min(v,6);j++)B.gems.push({x:t.x+(Math.random()-.5)*30,y:t.y+(Math.random()-.5)*30,v:v/Math.min(v,6)});
  if(sv.up.food&&Math.random()<.04*sv.up.food)B.food.push({x:t.x,y:t.y});const P=B.f[0];if(sv.up.vamp&&P.hp>0)brHeal(P,2*sv.up.vamp);if(sv.up.boom&&!B.boomChain){B.boomChain=1;B.booms.push({x:t.x,y:t.y,r:60,life:.3});brEn(P).forEach(e=>{if(e!==t&&e.hp>0&&Math.hypot(e.x-t.x,e.y-t.y)<60+e.r)brDmg(P,e,15+12*sv.up.boom,'hit')});B.boomChain=0}
  if(t.svElite){sv.pend++;brPop(t.x,t.y-30,'🎁 หีบสมบัติ!','#fde68a',18)}
  if(t.svBoss){if(t.bossD&&!B.sim){bossMark('bossBeat',t.bossD.k);setTimeout(achCheck,500)}B.shake=.6;brBan(`🏆 ล้มบอส ${nm1(t.p.name)}!`,'#facc15');if(t.p.secret){try{const u=secUnlocked();if(!u.includes(t.p.name)){u.push(t.p.name);secSave(u);brBan(`✨ ปลดล็อกตัวลับ: ${nm1(t.p.name)}!`,'#fde68a')}}catch(e){}}}
  if(!t.grunt)brPop(t.x,t.y-20,'💀','#fff',26)}
function svStep(B,dt){const sv=B.sv,P=B.f[0];if(P.hp<=0)return;
  B.f=B.f.filter(f=>f.s===0||f.hp>0);if(!brEn(P).length)svSpawn(B,'grunt');
  sv.spT-=dt;const alive=B.f.filter(f=>f.s===1).length;if(sv.spT<=0){sv.spT=Math.max(.35,1.4-B.bt/240);const n=1+Math.floor(B.bt/90);for(let j=0;j<n&&alive+j<36;j++)svSpawn(B,'grunt')}
  sv.elT-=dt;if(sv.elT<=0){sv.elT=60;svSpawn(B,'elite')}sv.boT-=dt;if(sv.boT<=0){sv.boT=300;svSpawn(B,'boss')}
  const mag=P.r+40+(sv.up.mag||0)*45;B.gems=B.gems.filter(g=>{const d=Math.hypot(g.x-P.x,g.y-P.y);if(d<mag){g.x+=(P.x-g.x)*Math.min(1,dt*10);g.y+=(P.y-g.y)*Math.min(1,dt*10)}if(d<P.r+8){sv.xp+=g.v;return false}return true});
  B.food=B.food.filter(q=>{if(Math.hypot(q.x-P.x,q.y-P.y)<P.r+14){brHeal(P,P.mx*.08);brPop(q.x,q.y-14,'🍜','#fff',16);return false}return true});
  while(sv.xp>=sv.need){sv.xp-=sv.need;sv.lv++;sv.need=Math.round(8+sv.lv*4+sv.lv*sv.lv*.2);sv.pend++;snd('ult')}
  const En=brEn(P),u=sv.up;
  const EV=k=>u['evo_'+k];
  if(u.books){const nB=EV('books')?6:u.books+1,rad=EV('books')?70:48;sv.bkT=(sv.bkT||0)-dt;for(let j=0;j<nB;j++){const a=B.time*2.6+j/nB*6.28,bx=P.x+Math.cos(a)*(P.r+rad),by=P.y+Math.sin(a)*(P.r+rad);En.forEach(e=>{if(Math.hypot(e.x-bx,e.y-by)<e.r+14&&(e.bkCd||0)<B.time){e.bkCd=B.time+.5;brDmg(P,e,(8+6*u.books)*(EV('books')?1.5:1),'hit');if(EV('books')&&!e.svBoss){const g=Math.atan2(e.y-P.y,e.x-P.x);e.x+=Math.cos(g)*14;e.y+=Math.sin(g)*14}}})}}
  if(u.aura){const rr=(70+15*u.aura)*(EV('aura')?1.4:1);sv.auA=(sv.auA||0)+8*u.aura*(EV('aura')?2:1)*dt;if(sv.auA>=6){let n=0;En.forEach(e=>{if(Math.hypot(e.x-P.x,e.y-P.y)<rr+e.r){brDmg(P,e,sv.auA,'dot');n++}});if(EV('aura')&&n)brHeal(P,Math.min(8,n));sv.auA=0}}
  if(u.chain){sv.chT=(sv.chT??3)-dt;if(sv.chT<=0){sv.chT=EV('chain')?1.5:3;let px=P.x,py=P.y;En.slice().sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y)).slice(0,EV('chain')?8:u.chain+1).forEach(e=>{B.beams.push({x1:px,y1:py,x2:e.x,y2:e.y,col:EV('chain')?'#fde047':'#a5f3fc',life:.25,wd:EV('chain')?6:4});px=e.x;py=e.y;brDmg(P,e,20+10*u.chain,'hit');if(EV('chain')&&!e.st.inv&&!e.svBoss)e.st.frz=Math.max(e.st.frz||0,.3)})}}
  const nearest=n=>En.slice().sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y)).slice(0,n);sv.wt=sv.wt||{};const T=(k,cd)=>{sv.wt[k]=(sv.wt[k]??.5)-dt;if(sv.wt[k]<=0){sv.wt[k]=cd;return true}return false};
  if(u.knife&&En.length&&T('knife',EV('knife')?.8:1.1)){if(EV('knife'))for(let j=0;j<12;j++)brShot(P,j/12*6.28+B.time,(12+5*u.knife)*1.2,{ic:'🗡️',w:{size:16,spd:460,ic:'🗡️'}});else nearest(u.knife).forEach(e=>brShot(P,Math.atan2(e.y-P.y,e.x-P.x),12+5*u.knife,{ic:'🔪',w:{size:16,spd:440,ic:'🔪'}}))}
  if(u.bomb&&En.length&&T('bomb',3)){for(let j=0;j<Math.ceil(u.bomb/2);j++){const e=rgPick(En),ev=EV('bomb');B.lobs.push({o:P,w:{ic:ev?'☢️':'💣'},x:e.x,y:e.y,t:.7,r:(50+6*u.bomb)*(ev?1.5:1),dd:(30+14*u.bomb)*(ev?1.6:1)});if(ev)B.lobs.push({o:P,w:{ic:'☢️'},x:e.x,y:e.y,t:1.3,r:(50+6*u.bomb)*1.2,dd:(30+14*u.bomb)*.8})}}
  if(u.boomer&&En.length&&T('boomer',EV('boomer')?1:2)){const a=brAng(P),n=EV('boomer')?2:(u.boomer>=3?2:1);for(let j=0;j<n;j++)brShot(P,a+(j?(EV('boomer')?Math.PI:.5):0),(14+6*u.boomer)*(EV('boomer')?1.4:1),{ic:EV('boomer')?'🌀':'🪃',boom:1,w:{size:22,ic:EV('boomer')?'🌀':'🪃'}})}
  if(u.nova&&T('nova',5)){const ev=EV('nova');B.rings.push({o:P,w:{ic:ev?'🧊':'❄️'},x:P.x,y:P.y,r:P.r,max:130+15*u.nova,hit:0,life:.5,dd:(16+8*u.nova)*(ev?1.5:1)});En.forEach(e=>{if(Math.hypot(e.x-P.x,e.y-P.y)<140+15*u.nova&&!e.st.inv){if(ev&&!e.svBoss)e.st.frz=Math.max(e.st.frz||0,1);else e.st.slow=Math.max(e.st.slow||0,1.5+.3*u.nova)}})}
  if(u.tornado&&T('tornado',6)){const ev=EV('tornado');for(let j=0;j<Math.ceil(u.tornado/2)+(ev?2:0);j++){const a=Math.random()*6.28;B.mins.push({o:P,x:P.x,y:P.y,vx:Math.cos(a),vy:Math.sin(a),t:ev?8:5,d:(10+5*u.tornado)*(ev?1.4:1),cd:0,ic:'🌪️'})}if(ev){B.gems.forEach(g=>{g.x=P.x;g.y=P.y});brPop(P.x,P.y-P.r-30,'🌀 เฮอริเคนดูด 💎','#a5f3fc',14)}}
  if(u.tstop&&T('tstop',40)){En.forEach(e=>{e.st.frz=Math.max(e.st.frz||0,3)});brBan('⏳ หยุดเวลา!','#c4b5fd')}
  if(u.pull&&T('pull',30)){B.gems.forEach(g=>{g.x=P.x;g.y=P.y});brPop(P.x,P.y-P.r-30,'🌀 ดูด 💎!','#a5f3fc',15)}
  if(u.shield&&T('shield',10))P.sh=Math.min(300,P.sh+50+30*u.shield);
  if(sv.pend>0&&!B.lvOpen&&!B.over)svLevelUp(B)}
function svEqDraw(){const el=document.getElementById('svEq');if(!el||!BR||!BR.sv)return;const u=BR.sv.up,ks=Object.keys(u).filter(k=>SV_UP[k]&&u[k]>0),W=ks.filter(svIsW),S=ks.filter(svIsS),N=ks.filter(k=>!svIsW(k)&&!svIsS(k)&&!svIsE(k));
 const chip=k=>{const ev=svIsW(k)&&u['evo_'+k];return `<button class="sv-ch${svIsW(k)?' w':svIsS(k)?' s':''}${ev?' e':''}" data-k="${ev?'evo_'+k:k}">${ev?SV_EVO[k][1]:SV_UP[k][0]}<b>${ev?'⭐':u[k]}</b></button>`},row=(t,L,ex)=>`<div class="sv-er"><span>${t}</span><div>${L.map(chip).join('')||'<i>—</i>'}${ex||''}</div></div>`;
 el.innerHTML=row(`🧰 ${W.length}/5`,W,'<i>'+'▫️'.repeat(Math.max(0,5-W.length))+'</i>')+row('🌟',S)+row('📈',N)+'<p class="sv-ed" id="svEd">แตะไอคอนเพื่อดูรายละเอียด</p>';
 el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;document.getElementById('svEd').textContent=svIsE(k)?`${SV_UP[k][0]} ${SV_UP[k][1]}`:`${SV_UP[k][0]} ${SV_UP[k][1]} · Lv ${u[k]}/${svMax(k)}${SV_EVO[k]&&!u['evo_'+k]?` · ⭐ คู่วิวัฒนาการ: ${SV_UP[SV_EVO[k][0]][0]}`:''}`})}
function svApply(f,k){const B=BR,u=B.sv.up;u[k]=(u[k]||0)+1;setTimeout(svEqDraw,0);if(svIsE(k)){achHit('evo');const w=k.slice(4);brBan(`⭐ ${SV_EVO[w][1]} ${SV_EVO[w][2]}!`,'#fde68a');snd('ult');return}
  if(k==='dmg')f.bDmg=(f.bDmg||1)*1.15;if(k==='aspd')f.bAspd=(f.bAspd||1)*.88;if(k==='proj'){if(f.w.k==='gun')f.bProj=(f.bProj||0)+1;else f.bDmg=(f.bDmg||1)*1.1}
  if(k==='hp'){f.mx=Math.round(f.mx*1.15);brHeal(f,f.mx*.3)}if(k==='regen')f.bRegen=(f.bRegen||0)+.5;if(k==='arm')f.svArm=u.arm;if(k==='spd')f.bSp=(f.bSp||1)*1.1;if(k==='ls')f.bLs=(f.bLs||0)+.04;if(k==='cd')f.bCd=(f.bCd||1)*.88;if(k==='ult')f.bUlt=(f.bUlt||1)*1.15;
  if(k==='rev')f.rev=.5;if(k==='dbl')f.bDbl=1;if(k==='crit'){f.bCrit=1;f.bCritP=.1*u.crit}if(k==='dodge'){f.bDodge=1;f.bDodgeP=.08*u.dodge}
  if(u.dmg>=5&&u.aspd>=5&&!u.evo){u.evo=1;f.bDmg*=1.3;f.bAspd*=.8;brBan(`🌀 ${f.k.wp.n} MAX!`,'#c084fc')}}
function svLevelUp(B){const sv=B.sv,el=document.getElementById('brEnd');if(!el)return;B.lvOpen=1;B.paused=true;sv.pend--;
  const nW=Object.keys(sv.up).filter(k=>svIsW(k)).length,elig=Object.keys(SV_UP).filter(k=>!svIsE(k)&&(sv.up[k]||0)<svMax(k)&&!(svIsW(k)&&!sv.up[k]&&nW>=5)),pk=a=>{const c=a.filter(k=>!opts.includes(k));if(c.length)opts.push(rgPick(c))},opts=[];const ev=svEvoReady(sv);if(ev.length)opts.push('evo_'+rgPick(ev));pk(elig.filter(svIsW));pk(elig.filter(svIsS));pk(elig);while(opts.length<3&&elig.some(k=>!opts.includes(k)))pk(elig);opts.splice(3);
  el.className='show';el.innerHTML=`<div class="br-win"><p class="big">⬆️ Level ${sv.lv}!</p><p class="br-wt">เลือกพลัง 1 อย่าง</p><div class="tr-ms">${opts.map(k=>`<button class="ar-btn${svIsE(k)?' sv-evo':''}" data-sv="${k}"><span class="ic">${SV_UP[k][0]}</span><span>${SV_UP[k][1]}<small>${svIsE(k)?'⭐ วิวัฒนาการอาวุธ':svIsW(k)?(sv.up[k]?'🧰 อัปเกรด':`🧰 ใหม่ (${nW}/5 ช่อง)`):svIsS(k)?'🌟 พิเศษ':'📈 ค่าพลัง'} · Lv ${(sv.up[k]||0)+1}/${svMax(k)}</small></span></button>`).join('')}</div></div>`;
  el.querySelectorAll('[data-sv]').forEach(b=>b.onclick=()=>{svApply(B.f[0],b.dataset.sv);el.className='';el.innerHTML='';B.lvOpen=0;B.paused=false;B.last=performance.now()})}
function svHud(x){const B=BR,sv=B.sv;x.fillStyle='rgba(0,0,0,.6)';x.fillRect(0,354,360,6);x.fillStyle='#38bdf8';x.fillRect(0,354,360*Math.min(1,sv.xp/sv.need),6);
  x.font='bold 12px sans-serif';x.textAlign='left';x.textBaseline='middle';x.lineWidth=3;x.strokeStyle='rgba(0,0,0,.7)';const t=`Lv ${sv.lv}  ⏱ ${svClock(B.bt)}  ☠ ${sv.kills}`;x.strokeText(t,8,342);x.fillStyle='#fff';x.fillText(t,8,342);x.textAlign='center'}
function svDraw(x){const B=BR;(B.gems||[]).forEach(g=>{x.font=g.v>1?'16px sans-serif':'12px sans-serif';x.fillText('💎',g.x,g.y)});(B.food||[]).forEach(q=>{x.font='18px sans-serif';x.fillText('🍜',q.x,q.y)});
  const P=B.f[0],u=B.sv.up;if(u.aura){x.fillStyle='rgba(249,115,22,.12)';x.beginPath();x.arc(P.x,P.y,70+15*u.aura,0,6.28);x.fill()}if(u.books){const nB=u.books+1;x.font='18px sans-serif';for(let j=0;j<nB;j++){const a=B.time*2.6+j/nB*6.28;x.fillText('📚',P.x+Math.cos(a)*(P.r+48),P.y+Math.sin(a)*(P.r+48))}}}
function svResult(B,el){setTimeout(()=>{try{achCheck()}catch(e){}},800);const sv=B.sv,P=B.f[0],t=Math.round(B.bt),rec={t,kills:sv.kills,lv:sv.lv,pid:B.ids[0]},b=svBest(),nb=!b||t>b.t;if(nb&&!B.opt.replay)try{localStorage.setItem('svBest',JSON.stringify(rec))}catch(e){}
  el.innerHTML=`<div class="br-win"><img src="${P.p.img}" alt=""><p class="big">💀 รอดได้ ${svClock(t)}</p><p class="br-wt">${nb?'🏆 สถิติใหม่! · ':''}☠️ ${sv.kills} ศัตรู · Lv ${sv.lv}</p>
   <p class="br-wt">${Object.entries(sv.up).filter(([k])=>SV_UP[k]).map(([k,v])=>`${SV_UP[k][0]}${v}`).join(' ')||'—'}</p>
   <div class="br-wb"><button class="pri" id="svAgain">🔁 เล่นอีกครั้ง</button><button id="svNew">✏️ เปลี่ยนตัว</button><button id="svMenu">เมนู</button></div></div>`;
  document.getElementById('svAgain').onclick=()=>{const pool2=draftPool().filter(p=>p.i!==B.ids[0]);brFight([B.ids[0],rgPick(pool2).i],{surv:1,map:brMapKey('rnd')})};document.getElementById('svNew').onclick=()=>{BR=null;svPick()};document.getElementById('svMenu').onclick=()=>{BR=null;menu()}}

/* ---------- per-mode patch notes ---------- */
const PN_TAG={battle:'⚔️ แบทเทิล',adv:'🗺️ ผจญภัย',mini:'🎮 มินิเกม',story:'📖 เนื้อเรื่อง',review:'🩺 ทบทวน',fix:'🛠️ ระบบ/บาลานซ์'};
const PN_LIST=[
 {v:'2.6.1',d:'10 ธ.ค. 2569',ic:'🪪',t:'ด้ายสุดท้าย: ทวงชื่อคืน',tag:['story'],l:['🪪 ทุกคนในด้ายสุดท้ายลืมชื่อจริง เหลือแค่โค้ดเนมสไตล์ทหาร 121 ชื่อ ตั้งจากตัวตนของแต่ละคน','🧩 เก็บเศษชื่อจากการรอดจบรัน ปิดบอส คุยกันในห้องโถง และประตูทวงชื่อ ครบ 3 เศษได้ชื่อคืน + เลือด +10% ดาเมจ +5% ถาวร','🌫️ รูปเพื่อนในห้องโถงเบลอจนกว่าจะได้ชื่อคืน · ด้ายขาดเสียเศษชื่อ 1','🚪 บทต่างๆ และประตูสุดท้ายนับจากจำนวนชื่อที่ได้คืน (40 ชื่อ) · เนื้อเรื่องราว 4–5 ชั่วโมง','🎖️ CLASS OF 49 เหลือแค่ PCM49 · รุ่น 48 และ PCM48 (24 คน) ย้ายไปส่วน SENIORS มาช่วยในฐานะแขก ไม่นับใน 40 ชื่อ']},
 {v:'2.6',d:'10 ธ.ค. 2569',ic:'🧵',t:'โหมดใหม่ 3 โหมด (BETA) · ด้ายสุดท้าย',tag:['story','battle'],l:['🧵 ด้ายสุดท้าย · The Last Thread (เนื้อเรื่อง): ภาคต่อหลัง Kardia ตอนจบ "ปากกาของแทลลี่" คุณคือผู้สร้าง · 4 บท · บอสสุดท้ายแทลลี่ 3 ช่วง · 3 ตอนจบ','🏛️ ห้องโถงเตาผิงแบบ Hades: เดินคุยกับแทลลี่ ครูลูเมน คนจุดตะเกียง · อัปเกรด · คุยกับเพื่อนเก็บ ❤','👥 เพื่อนครบ 123 คน รวมตัวลับ 40 และ PCM48 · ตัวลับโผล่มาเป็นร่างถูกกลืน ชนะเพื่อพากลับมา','🤝 คู่หู · คู่ปรับ · งอนเมื่อสั่งซ้ำ · ทางแยกให้เลือก · ใบเกรดก่อนเริ่ม · สมุดบันทึกแทลลี่ 11 หน้า','🔗 ปลดตัวลับในเกม 49 แล้วปลดในด้ายสุดท้ายด้วย · จบด้ายสุดท้ายได้เหรียญตราในเกม 49','🗝️ ดันเจี้ยน (BETA): ตะลุยห้องแบบ Soul Knight · 13 ฮีโร่ · 3 โซน 3 บอส','🛡️ Lane War (BETA): ส่งเพื่อนลง 3 เลน ยึดจุด A B C ทุบฐาน AI','🧪 โหมด BETA อยู่ใน ⚔️ แบทเทิล ส่วนด้ายสุดท้ายอยู่ใน 📖 เนื้อเรื่อง']},
 {v:'2.5.2',d:'8 ธ.ค. 2569',ic:'🌐',t:'ออนไลน์: เลือกแมพ · ความเร็ว · กันหลุดซิงก์',tag:['battle'],l:['🗺️ หัวห้องเลือกแมพ Brawl ออนไลน์ได้','⏩ หัวห้องปรับความเร็ว ×1–×4 ได้ทั้งในล็อบบี้และระหว่างไฟต์','🔄 เครื่องเพื่อนซิงก์เลือดและตำแหน่งตามหัวห้องทุก 0.25 วิ ไม่หลุดซิงก์','👥 หน้าเลือกทีมออนไลน์ใช้หน้าใหม่ มีตัวลับและร่างแยกครบ','🌍 เล่นออนไลน์บน GitHub ได้ (PeerJS)']},
 {v:'2.5.1',d:'8 ธ.ค. 2569',ic:'🩺',t:'ศัลยแพทย์ พีรภาพ · ตัวลับแรงขึ้น · หน้าเลือกตัวใหม่',tag:['battle'],l:['🩺 ตัวลับใหม่: ศัลยแพทย์ พีรภาพ (Surgeon Guy) · กรีดแม่นยำ · ปลูกผิวหนัง · ผ่าตัดใหญ่','💪 ตัวลับแรงขึ้น: เลือด +40% ดาเมจ +30% ชนะตัวปกติราว 89%','📉 แก้นักเทรดกระตุก (ราคาเด้งทุกเฟรม)','📖 โค้ดเด็กซ์อธิบายสกิลและอัลติครบทุกคน','🗂️ หน้าเลือกตัวกระชับขึ้น: ร่างแยกรวมเป็นช่องเดียวกด ⇄ สลับ · 5 ช่องต่อแถว','🎓 PCM48 แสดงชื่อจริง ชื่อเล่นอยู่ข้างล่าง · ทุกคนเป็น ___ Guy']},
 {v:'2.5',d:'7 ธ.ค. 2569',ic:'🎬',t:'ตัวลับใหม่ 11 ร่าง',tag:['battle'],l:['🎬 ตัวลับใหม่: หัวหน้ากลุ่ม ปณิกต์ · ขี้เกียจ กันตพิชญ์ · ผบ.รถถัง บูรพา · ทหารเรือ พร้อม · คริสต์มาส ภูมิ · เมด ปณิธิ · อัศวินดาบแดง ภารุจ · ผู้กำกับ ปรินทร์ · อีสาน ณัฐพล · เหรัญญิก อิทธิพัทธ์ · นักแข่ง จุฑาภัทร','🆕 สกิลและ Ult ของทั้ง 11 ร่างเป็นของใหม่ทั้งหมด ไม่ซ้ำใคร เช่น รถถังบดสายพาน · ดึงด้วยพลัง · คัท! · ฝนทอง · ดริฟต์ทิ้งรอยยาง','📉 + นักเทรด ทศธรรมรังสี (Stock Guy): ดาเมจผันผวนตามราคาหุ้น · แพนิกเซล · ตลาดแตก','🩺 + ศัลยแพทย์ พีรภาพ (Surgeon Guy): กรีดแม่นยำ · ปลูกผิวหนัง · ผ่าตัดใหญ่','🏅 ได้จากเหรียญตราหรือ BETA49 เหมือนตัวลับอื่น']},
 {v:'2.4.1',d:'6 ธ.ค. 2569',ic:'🌈',t:'ออร่าตัวลับ',tag:['battle'],l:['🌈 ตัวลับทุกตัวมีออร่าของตัวเอง ทั้งในการ์ด ในแถบรูป และใน Brawl (เปลวไฟ · วงแหวน · ของลอยรอบตัว · ประกาย) เช่น อัศวินทมิฬไฟดำ 🖤 · Alex แสงทอง ✝️ · เชียงใหม่โคมลอย 🏮']},
 {v:'2.4',d:'6 ธ.ค. 2569',ic:'✨',t:'ซิกเนเจอร์ทุกคน · ตัวลับได้จากรางวัล',tag:['battle'],l:['✨ ตัวละคร Brawl ทั้ง 85 คนมีซิกเนเจอร์ของตัวเอง 1 อย่าง ดูได้ในโค้ดเด็กซ์ (บางคนทะลุจอ 🧱 เช่น Alt+F4 ของสิริกร · เมียโทรมาของศิวัจน์ · Load Game ของปรินทร์)','🏅 ตัวลับได้จากเหรียญตราหรือรหัส BETA49 เท่านั้น ไม่ดรอปจาก Brawl หรือโหมดอื่นแล้ว · ทุกเหรียญตราประมาณ 2 อันปลดตัวลับ 1 ตัว (ดูได้ในแท็บตัวลับว่าต้องมีกี่อัน) · ยกเลิกรหัส BLACKESTKNIGHT','🏆 ตัวลับทุกตัวแข็งแกร่งขึ้นใน Brawl เพื่อให้คุ้มกับการฟาร์ม: HP +15% ดาเมจ +12%','🧪 BETA49 นับว่า he.exe จบเรื่องครบแล้ว เอฟเฟกต์หลอนหายหมด · เปิดโหมดเบต้า แล้วเลือกปลดล็อกได้เอง: ตัวละครทั้งหมด · รุ่น 48 · ตัวลับทั้งหมด (มีในเมนู 🧪 ด้วย)','🎸 มือเบส จุฑาภัทร เปลี่ยนชื่อเป็น Bassist Guy']},
 {v:'2.3',d:'6 ธ.ค. 2569',ic:'🌟',t:'ตัวลับใหม่ 11 ร่าง · รวมการ์ดตามคน',tag:['battle'],l:['🌟 ตัวลับใหม่ 11 ร่าง: ซุปตาร์ รุ่งรดิศ · ดิ่งพสุธา พีรณัฐ · หมอสมอง ปาลินธน์ · โดดร่ม ภารุจ · คอนเสิร์ต ธีระวิศว์ · นักเดินป่า ศุภกฤต · มาราธอน นันทวัชร์ · มือเบส จุฑาภัทร · Pachara Pedro · เชียงใหม่ ศตายุ · นักกิน กันตพิชญ์','👥 แท็บตัวลับ: คนที่มีหลายร่างรวมเป็นการ์ดเดียว (×N) แตะแท็บด้านบนการ์ดเพื่อสลับร่าง · ร่างที่ยังไม่ปลดโชว์ 🔒','🎮 ทุกร่างมีคลาส Brawl และสกิลของตัวเอง','🤝 ทุกคนมีสกิลซัพพอร์ตแล้ว (เพิ่มให้อีก 28 คน รวมตัวลับทุกร่าง)']},
 {v:'2.2.1',d:'6 ธ.ค. 2569',ic:'🏷️',t:'ทุกคนใน Brawl เป็น "___ Guy"',tag:['battle'],l:['🏷️ ชื่อเล่นใน Brawl ทุกคนเป็นแบบ ___ Guy เช่น Rat King Guy · Bomb Squad Guy · Blackest Knight Guy','👧 อมลินกับศศิกานต์ยังเป็น Girl เหมือนเดิม']},
 {v:'2.2',d:'5 ธ.ค. 2569',ic:'📜',t:'Kardia บทที่ 4–6 · เปิด 10 ธ.ค.',tag:['story'],go:'kd',l:['📜 บทที่ 4 The Even Fields · บทที่ 5 The Archive · บทที่ 6 The Crown เปิดให้ทุกคน พฤหัสฯ 10 ธ.ค. 2569 00:00','⏳ นับถอยหลังบนหน้าแรก · กดแบนเนอร์เพื่อเปิด Kardia','🎬 ฉากจบ 5 แบบ · ศึกสุดท้ายกับทีมเงาของคุณเอง']},
 {v:'2.1.4',d:'4 ธ.ค. 2569',ic:'🎮',t:'คลาสใหม่สำหรับ Brawl',tag:['battle'],l:['🎮 Brawl มีคลาสของตัวเอง 8 แบบ (โหมดการ์ดใช้บทบาทเดิม): 🛡️ แนวหน้า · 🗡️ นักลอบสังหาร · 🎯 มือปืน · 💥 สายระเบิด · 🌀 สายป่วน · 💚 ซัพพอร์ต · 🐾 นักอัญเชิญ · 🪤 นักวางกับดัก','⚖️ แต่ละคลาสมี 9–10 คน · ซินเนอร์จีทีมใช้คลาส Brawl','🔧 ปรับสกิล 19 คนให้เข้ากับคลาสใหม่ เช่น ภารุจเรียกฝูงฉลาม · ชาวนาดำนากับดัก · ธีระวิศว์ยิงคลื่นเสียง']},
 {v:'2.1.3',d:'4 ธ.ค. 2569',ic:'💣',t:'อีเวนต์ระเบิดยักษ์',tag:['battle'],l:['💣 Candidate Brawl: ระเบิดยักษ์ตกลงมากลางสนามแบบสุ่ม · ยืนข้างๆ เพื่อตัดสาย ไปหลายคนเร็วขึ้น · ถ้าไม่ทันระเบิดโดนทุกคนในวง','☢️ บอสบูรพา เฟส 3: เรียกระเบิดยักษ์ลงสนาม ต้องปลดชนวนใน 10 วิ','🦺 EOD อิทธิพัทธ์ปลดชนวนได้ทันที','💎 ตัวลับทุกตัว (รวมคู่แท็กทีม ปาลิน X ภูมิพัฒน์) ค่าพลังขึ้นเป็นระดับ S+ เหนือตัวปกติ · ตัวลับสุดยอดสูงกว่าอีกขั้น · Brawl HP เท่าเดิม','🏷️ ปรับบทบาทให้ตรงสกิล: ปาณัสม์ ⚔️ · ทศพล 📈 · ภัทรวิชญ์ 🪓 · จิรรัตน์ ⚔️']},
 {v:'2.1.2',d:'4 ธ.ค. 2569',ic:'🎖️',t:'ตัวลับใหม่ 4 ร่าง',tag:['battle'],l:['🖤 ตัวลับสุดยอดใหม่ 4 ตัว: หน่วยรบพิเศษ พชร · EOD อิทธิพัทธ์ (แพ้ทางบูรพาทุกร่าง) · Alex the XVI · ทะเลทราย ปวีร์','🌊 ตัวลับใหม่: หน่วยจู่โจมทางน้ำ อิทธิพัทธ์ · ผบ.สนาม วิศเวศ','🔦 อาวุธยิงเป็นลำแสง','🔑 ปลดล็อกด้วยรหัสลับเท่านั้น'],},
 {v:'2.1.1',d:'4 ธ.ค. 2569',ic:'✨',t:'Kardia โฉมใหม่ HD-2D',tag:['story'],go:'kd',l:['✨ ฉากใหม่แบบ HD-2D: พื้นผิวละเอียด แสง เงา และความลึก (ปิดได้ใน ☰ เมนู)','🧍 เพื่อนทั้ง 58 คนโฉมใหม่ หน้าไม่ซ้ำกัน ส่วนสูง สีผิว และของประจำชมรมตามจริง','⚔️ หน้าต่อสู้แบบ Octopath: ทีมยืนฝั่งขวา วิ่งเข้าโจมตี มีลำดับเทิร์นด้านบน','👾 ศัตรูและบอสวาดใหม่ทั้งหมด · แทลลี่ก็ด้วย','🎬 คัตซีนแบบภาพยนตร์: กล้องเคลื่อน แถบดำ ฉากเปิดบท','🎵 เพลงประกอบใหม่ทุกพื้นที่: มีทำนองหลัก คอร์ด เครื่องดนตรีหลายชิ้น และกลองในฉากต่อสู้','🐛 แก้จอดำบนมือถือ'],},
 {v:'2.0.16',d:'2 ธ.ค. 2569',ic:'🟩',t:'โหมดใหม่: 49-dle',tag:['mini'],go:'dle',l:['🟩 ทายเพื่อนประจำวัน ทุกคนได้โจทย์เดียวกัน ทาย 6 ครั้ง','🧩 Classic: ดูค่าพลังที่ตรง ใกล้ หรือห่าง พร้อมลูกศรสูง/ต่ำ','📸 Zoom: รูปซูมเข้า ทายผิดทีละครั้ง รูปจะค่อยๆ ซูมออก','🔥 สตรีครายวัน · 📋 คัดลอกผลไปแชร์ในกลุ่มแบบไม่สปอยล์ · 🔤 โหมด Emoji ตามมาเร็วๆ นี้']},
 {v:'2.0.15',d:'2 ธ.ค. 2569',ic:'🔥',t:'Kardia เนื้อเรื่องแน่นขึ้น',tag:['story'],go:'kd',l:['🔥 กองไฟ: พักแล้วเพื่อนในทีมจะคุยกัน มีเรื่องของแต่ละคนให้ฟัง','💬 เพื่อนพูดหลังจบการต่อสู้บ้างแล้ว','🕐 นาฬิกาบนแถบด้านบน เดินเข้าใกล้ 6 โมงเช้าเรื่อยๆ','📱 บางอย่างสั่นอยู่ในกระเป๋า…']},
 {v:'2.0.14',d:'1 ธ.ค. 2569',ic:'📜',t:'Kardia ภาษาไทย · บอสมีกติกา',tag:['story'],go:'kd',l:['🇹🇭 เนื้อเรื่อง Kardia เป็นภาษาไทยแล้ว · สลับเป็น English ได้ใน ☰ เมนู','🧭 ปุ่ม "ตอนนี้ต้องทำอะไร" ใน ☰ บอกเป้าหมายพร้อมแผนที่ย่อ','💭 Recall แต่ละคนไม่ซ้ำกันแล้ว: เรียงความทรงจำ · หาสิ่งที่ไม่มีใครเห็น · เลือกคำพูด','⚔️ บอสทุกตัวมีกติกาของตัวเอง ตีมั่วไม่ได้แล้ว ต้องอ่านคำใบ้','🎵 เพลงประกอบทุกพื้นที่ + เพลงต่อสู้ · ปิดได้ที่ 🔊 ใน ☰','🌸 มินิเกมใหม่: เก็บกลีบสี (บทที่ 1 คุยกับ Bee ในทุ่ง) · 🏮 รอบจุดตะเกียง (บทที่ 3 คุยกับยายนิ่ม)','🩸 ฝนหมึกแดง: ตกในคืนที่มืดที่สุดของแต่ละบท ทิ้งคราบไว้บนพื้น และจางลงเมื่อช่วยใครสักคนได้','🎬 คัตซีนเปิดและปิดของทุกบท (กดข้ามได้) · ดูซ้ำได้ที่ปุ่ม 🎬 คัตซีน หน้าแรกหรือใน ☰']},
 {v:'2.0.13',d:'1 ธ.ค. 2569',ic:'🪪',t:'บัตร นพท. 49 · ลื่นขึ้น',tag:['fix'],l:['🪪 บัตรโปรไฟล์ใหม่ (ปุ่ม 🪪 ด้านบน): เลเวล 1–49 รวม XP จากทุกโหมด นับย้อนหลังให้ด้วย','📊 ค่าพลังของคุณเองจากวิธีเล่น · ฉายา · เหรียญบัตร 24 อัน · 📸 แชร์บัตรเป็นรูป','⚡ ลื่นขึ้น: หยุดวาดหน้าหลักระหว่างเล่นโหมดเต็มจอ แถบรูปหยุดเลื่อนเมื่อไม่ได้ดู','⚡ โหมดลื่นตอนนี้ลดเฟรม Kardia และหยุดแถบรูปเลื่อนอัตโนมัติ','🗂️ ……']},
 {v:'2.0.12',d:'1 ธ.ค. 2569',ic:'🏛️',t:'Kardia บทที่ 3 · บทที่ 1 ยาวขึ้น',tag:['story'],go:'kd',l:['🏛️ บทที่ 3 Tower of Laurels มาพร้อมบทที่ 2 · เปิด 3 ธ.ค. 2569','🏫 บทที่ 1 มีพื้นที่ใหม่: โรงเรียนเก่า ปริศนาจัดที่นั่ง บอสย่อย และเพื่อนอีก 1 คน','🍞 เควสต์เสริมคุณลุงคนทำขนมปัง','🩺 เคสใหม่บทที่ 3 อีก 2 เคส + หน้า Codex']},
 {v:'2.0.11',d:'1 ธ.ค. 2569',ic:'🎖️',t:'โหมดใหม่: ผู้บังคับหมู่ 49',tag:['adv'],go:'cm',l:['🎖️ แทคติกตาราง 8×8 หมู่ละ 4 คน · เดิน 1 ครั้ง + แอ็กชัน 1 ครั้งต่อเทิร์น','👁️ ศัตรูบอกแผนล่วงหน้า ช่องขอบแดงคือที่จะโดนตี เดินหลบได้','🧭🛡️🎯⛑️🧱 บทบาทมาจากค่าพลังสูงสุด แต่ละบทบาทมีสกิลของตัวเอง','🗺️ 12 ภารกิจ: ยึดธง ตั้งรับ คุ้มกันรถพยาบาล ล้ม ผบ. · ⭐ เลื่อนยศถึงร้อยตรี · ⚔️ ปะทะสุ่มหลังจบ','ฝ่ายแดงเป็น นนร.สมมติในการฝึก ไม่ใช่เพื่อนในรุ่น']},
 {v:'2.0.10',d:'1 ธ.ค. 2569',ic:'🏃',t:'โหมดใหม่: เวรวุ่น 49',tag:['mini'],go:'wr',l:['🏃 บริหารวอร์ด 6 เตียง: ลากเพื่อนไปเตียงที่คนไข้ต้องการ ก่อนแถบอาการหมด','📊 ค่าพลังมีผลจริง: Workskill แล็บ/ออร์เดอร์ · Muscle น้ำเกลือ/CPR · Academic ปรึกษา · Social อาการทรุดช้า · Military พักฟื้นเร็ว','🫀 CODE BLUE · 👨‍🏫 อาจารย์ถามกลางราวด์ · 🍱 ญาติเอาข้าวมาเลี้ยง','🗓️ 10 กะ 5 วอร์ด (Med Sx Peds OB ER) เก็บดาว · 🌙 เวรดึกไม่รู้จบหลังผ่านกะ 10']},
 {v:'2.0.9',d:'1 ธ.ค. 2569',ic:'⚓',t:'Kardia บทที่ 2 · Port of Coins',tag:['story'],go:'kd',l:['⚓ บทที่ 2 เปิดเล่น 3 ธ.ค. 2569 00:00 · เล่นต่อจากเซฟบทที่ 1','🗺️ แผนที่ใหม่ 3 แห่ง · ศัตรูใหม่ 3 แบบ · บอสใหม่','🩺 เคสใหม่ 2 เคส + หน้า Codex ใหม่','👥 ปาร์ตี้ลงสนามได้ 4 คน · สลับลำดับได้ในเมนู ☰','📦 มินิเกมขนลังหาเหรียญ · ไอเทมใหม่ ORS','👁️ บทที่ 1 และ 2 มีบทพูดใหม่ เก็บรายละเอียดให้ดี']},
 {v:'2.0.8',d:'30 พ.ย. 2569',ic:'⚡',t:'โหมดลื่น · แพตช์โน้ตใหม่ · จัดระเบียบ',tag:['fix'],l:['⚡ โหมดลื่น ใน ⚙️ ตัวเลือก: ปิดแอนิเมชัน ข้ามอินโทร ปิดเอฟเฟกต์หลอน เหมาะกับมือถือรุ่นเก่า','🖼️ รูปการ์ดโหลดเฉพาะที่เห็น เปิดแอปเร็วขึ้น','📋 แพตช์โน้ตใหม่: แยกตามเวอร์ชันและวันที่ กรองตามหมวด ปุ่ม ลองเลย','🧹 เก็บอีเวนต์ที่จบแล้ว: แถบ HE\'S COMING และสีแดงหลังวันอาทิตย์ 29','🎯 Penalty Showdown และ Boss Assault รวมเป็นการ์ดเดียว Arcade คลาสสิก ในหมวด 🎮 มินิเกม']},
 {v:'2.0.7',d:'30 พ.ย. 2569',ic:'🧩',t:'วอร์ดวน 49 ครบ 3 ชั้น',tag:['adv'],go:'wl',l:['🗺️ ชั้น 2 ⏰ เวรดึก และชั้น 3 🏥 วันสอบ · ศัตรูใหม่ 10 ตัว อีลิท 4 ตัว','🏥 บอสวันสอบ Long case มี 2 เฟส · ศัตรูขโมยเม็ดพิเศษได้','🎓 ใบประกาศทุกรัน · 🏫 อัปเกรดถาวร 7 อย่าง (HP ดาเมจ ฮีล เกราะ เหรียญ เม็ดพิเศษ swap)']},
 {v:'2.0.6',d:'30 พ.ย. 2569',ic:'🗂️',t:'จัดเมนูใหม่ 4 หมวด',tag:['fix'],l:['เมนูแบทเทิลเหลือ 4 หมวด: ⚔️ แบทเทิล · 🗺️ ผจญภัย · 🎮 มินิเกม · 📖 เนื้อเรื่อง','👁️ he.exe ไม่บังคับเปิดตอนเข้าแอปแล้ว · เปิดจากแบนเนอร์หน้าแรกแทน']},
 {v:'2.0.5',d:'29 พ.ย. 2569',ic:'🧩',t:'โหมดใหม่: วอร์ดวน 49',tag:['adv'],go:'wl',l:['โรกไลก์จับคู่ 3: ตาละ 3 swap ศัตรูบอกล่วงหน้า','เก็บเพื่อนระหว่างทาง แต่ละคนมีกฎพิเศษ · เม็ดพิเศษ 6 แบบ · เรลิก 10 ชิ้น','บอส 👨‍🏫 อาจารย์ถามจุก']},
 {v:'2.0.4',d:'27 พ.ย. 2569',ic:'🗳️',t:'โพยรายวัน + การ์ดแพทย์ของฉัน',tag:['review'],go:'md',l:['🗳️ โพยรายวัน 5 ข้อ ตอบไทยหรืออังกฤษ คำตอบหายากได้เกรดสูง C → A → S','🪪 การ์ดแพทย์ของฉัน: ค่าพลังจากผลโพย ทำครบ 7 วันเล่นในแบทเทิลได้','📒 สมุดคำตอบ · 🔥 รางวัล streak: กรอบเงิน ฟอยล์ ฉายา กรอบทอง']},
 {v:'2.0.3',d:'27 พ.ย. 2569',ic:'😈',t:'ตัวละครใหม่และปรับสมดุล',tag:['battle'],l:['⛓️ ปาลิน X ภูมิพัฒน์ (รหัสตัวลับสุดยอด): ใน Brawl เป็น 2 ลูกผูกโซ่ · ซินเนอร์จี คู่ใจเกเร ใน Auto Battle','👷 ตัวลับใหม่ โฟร์แมน ขจรศักดิ์ เจ้าของชุดเทปกั้นเขต','🖤 ภาพใหม่ อัศวินทมิฬ พชร','⚖️ ภูมิพัฒน์ Academic 3.7 → 5.0 (S)','⚖️ อิทธิพัทธ์ กลับไปใช้ชุดโล่ · อัลติ ดาเมจ 220 → 140 · HP −8%']},
 {v:'2.0.2',d:'27 พ.ย. 2569',ic:'🎓',t:'รุ่น 48 แท็บเดียว',tag:['battle'],l:['🎓 รุ่น 48 รวมเป็นแท็บเดียว เห็นเฉพาะคนที่ใส่รหัส PCM48','📝 ปรับข้อดีข้อเสียรุ่น 48 ให้นุ่มลง','🆚 แก้หน้าเปรียบเทียบเลือกได้ทุกหมวด']},
 {v:'2.0.1',d:'27 พ.ย. 2569',ic:'🩺',t:'แท็บใหม่: ทบทวนความรู้',tag:['review'],go:'md',l:['🩺 เคสวันนี้ · 📘 Guideline 26 หัวข้อ · 📝 MCQ · 🃏 Flashcard · 📈 ความคืบหน้า','อ้างอิง guideline ทุกหัวข้อ · คลังข้อสอบอัปเดตเพิ่มเรื่อยๆ (PRN)']},
 {v:'1.9',d:'26 พ.ย. 2569',ic:'📜',t:'Kardia บทที่ 1',tag:['story'],go:'kd',l:['📜 RPG ใหม่ The Other Side of the Card: เลือกตัวเอง ตื่นขึ้นในโลกที่ไร้สี ปลดปล่อยเพื่อนจากการ์ดแช่แข็ง','🩺 เคสผู้ป่วยในโลก Kardia · บทที่ 2 มา 3 ธ.ค.']},
 {v:'1.8',d:'26 พ.ย. 2569',ic:'💎',t:'เรียงแถว 49',tag:['mini'],go:'m3',l:['💎 เกมจับคู่ 3: ทีม 6 คน แต่ละคนเป็นเม็ดคนละรูปทรง · ⏱️ Time Attack · 👑 Boss','🏯 Attack on Thos เข้าได้จากเมนูแบทเทิล']},
 {v:'1.7',d:'25 พ.ย. 2569',ic:'🌐',t:'เล่นออนไลน์ 2 เครื่อง',tag:['battle'],l:['🌐 การ์ด · Brawl · ฟุตบอล สร้างห้องแล้วส่งโค้ด 4 ตัวให้เพื่อน','👥 ฟุตบอล 2 คนเครื่องเดียว']},
 {v:'1.6',d:'25 พ.ย. 2569',ic:'🎖️',t:'รายชื่อใหม่ · ชื่อใหม่ เกม 49',tag:['battle'],l:['🎖️ รายชื่อใหม่: ทุน ทบ. · ทุน สธ. · หญิงแห่ง 49 · นักเรียน สธ. ใหม่ 6 คน','🗳️ ผู้ชนะเลือกตั้งได้บัฟค่าพลัง · 📣 สั่งการใน Brawl','🏷️ ชื่อใหม่: เกม 49']}];
const PN_GO={dle:()=>dleLaunch(),cm:()=>cmLaunch(),wr:()=>wrLaunch(),wl:()=>wlLaunch(),md:()=>{closeArena&&closeArena();mdLaunch()},kd:()=>kdLaunch(),m3:()=>m3Open()};
const MODE_NOTES={gen:{n:'v'+PN_LIST[0].v+' · '+PN_LIST[0].t,ic:PN_LIST[0].ic,v:'p'+PN_LIST[0].v,major:1,l:PN_LIST[0].l},
 wl:{id:'mWL',ic:'🧩',n:'วอร์ดวน 49',v:'w2.6',l:PN_LIST.find(x=>x.v==='2.0.7').l}};
function pnSecret(){return '';let done=false;try{done=(hxProg().n||0)>=6}catch(e){}if(done)return `<div class="pn-x done">👁️ he.exe · ${hxN()+1}/${hxN()+1} · counted.</div>`;let live=false;try{live=hxLive()}catch(e){}return `<button type="button" class="pn-x" id="pnX">👁️ ▮▮.▮▮▮ · ${live?'[READY]':'29.11'} · <s>██████</s></button>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#pnX');if(!b)return;b.dataset.n=(+b.dataset.n||0)+1;const n=+b.dataset.n;
 const L=['👁️ ▮▮.▮▮▮ · 29.11 · <s>██████</s>','👁️ he.▮▮▮ · 5 ▮▮▮▮▮▮ · 29.11 · <s>██████</s>','👁️ he.exe · 5 nights · 29.11 · <s>INSERT COIN_</s>'];
 if(n<3){b.innerHTML=L[n];b.classList.add('pn-gl');setTimeout(()=>b.classList.remove('pn-gl'),260);return}
 const left=Math.max(0,Date.parse('2026-11-29T00:00:00+07:00')-Date.now()),d=Math.floor(left/864e5),h=Math.floor(left%864e5/36e5);
 b.innerHTML=`👁️ he.exe · <b>5 nights.</b><small>${left?`[LOADING] ${d}d ${h}h · `:'[READY] · หา he.exe ได้ในหมวด 👁️ ของเมนูแบทเทิล · '}there are ${hxN()+1} of you tonight. one of them isn't anyone.</small>`;b.classList.add('pn-open');try{p2Ctx()&&p2Knock()}catch(er){}});
let PN_F='all';
function pnCard(P,open){const go=P.go&&PN_GO[P.go];return `<details class="pn-s pn-v2"${open?' open':''}><summary><span class="pn-vv">v${P.v} · ${P.d}</span><b>${P.ic} ${esc(P.t)}</b><span class="pn-tags">${P.tag.map(t=>`<em>${PN_TAG[t]}</em>`).join('')}</span></summary><ul>${P.l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${go?`<button class="ar-btn pri pn-go" data-go="${P.go}" style="justify-content:center">▶️ ลองเลย</button>`:''}</details>`}
/* the older notes are in a file of their own, fetched the first time the list is open. base: the oldest ones, which are here */
const PN_BASE=PN_LIST.length;let pnOld=0;
function pnFetch(){if(pnOld)return;pnOld=1;const e=document.createElement('script');e.src='notes_old.js?v=1';const again=()=>{if(document.querySelector('#arBody .pn-wait')){const y=arBody.scrollTop;mnAll();arBody.scrollTop=y}};e.onload=()=>{PN_LIST.splice(PN_LIST.length-PN_BASE,0,...(window.PN_OLD||[]));pnOld=2;again()};e.onerror=()=>{e.remove();pnOld=0;const w=document.querySelector('#arBody .pn-wait');if(w)w.innerHTML='โหลดแพตช์เก่าไม่ได้ <button class="ar-btn" onclick="mnAll()">ลองอีกครั้ง</button>'};document.head.appendChild(e)}
function mnAll(){pnFetch();arRound.textContent='📋 Patch Notes';const L=PN_LIST.filter(P=>PN_F==='all'||P.tag.includes(PN_F)),top=L.slice(0,5),old=L.slice(5);
 arBody.innerHTML=`<div class="ar-wrap pn"><p class="ar-h">📋 แพตช์โน้ต</p><div class="pn-chips">${[['all','ทั้งหมด']].concat(Object.entries(PN_TAG)).map(([k,n])=>`<button class="${PN_F===k?'on':''}" data-pf="${k}">${n}</button>`).join('')}</div>
  ${annOn()?`<div class="pn-s pn-ann" role="button" tabindex="0" style="cursor:pointer" onclick="kdLaunch()"><b>${ANN.t}</b><p style="margin:4px 0 0;font-size:13px">${ANN.d}</p></div>`:''}
  ${top.map((P,k)=>pnCard(P,k===0)).join('')}${old.length?`<details class="pn-s pn-old"><summary><b>🗄️ ย้อนหลัง (${old.length})</b></summary>${old.map(P=>pnCard(P,false)).join('')}</details>`:''}
  ${pnOld<2?'<p class="ar-sub pn-wait">กำลังโหลดแพตช์เก่า…</p>':''}${L.length||pnOld<2?'':'<p class="ar-sub">ยังไม่มีแพตช์ในหมวดนี้</p>'}
  <p class="pn-lock">🔒 ???</p>${pnSecret()}<button class="ar-btn" id="mnBack" style="justify-content:center;margin-top:8px">← กลับหน้าเลือกโหมด</button></div>`;arBody.scrollTop=0;Object.keys(MODE_NOTES).forEach(mnMark);
 arBody.querySelectorAll('[data-pf]').forEach(b=>b.onclick=()=>{PN_F=b.dataset.pf;mnAll()});arBody.querySelectorAll('.pn-go').forEach(b=>b.onclick=()=>PN_GO[b.dataset.go]());document.getElementById('mnBack').onclick=()=>menu()}
function mnSeen(){try{return JSON.parse(localStorage.getItem('modeSeen')||'{}')}catch(e){return {}}}
function mnMark(k){const s=mnSeen();s[k]=MODE_NOTES[k].v;try{localStorage.setItem('modeSeen',JSON.stringify(s))}catch(e){}}
function mnNew(k){return mnSeen()[k]!==MODE_NOTES[k].v}
function mnGeneralBar(){const g=MODE_NOTES.gen;return `<button class="mn-gen${g.major?' mj':''}" id="mnGen">${g.ic} อัปเดต ${esc(g.n)}${mnNew('gen')?' <b>🆕</b>':''} · <small>${esc(g.l[0])}</small></button>`}
function mnWire(){for(const k in MODE_NOTES){const M=MODE_NOTES[k];if(!M.id)continue;const el=document.getElementById(M.id);if(!el)continue;const go=el.onclick;
   if(mnNew(k)){el.classList.add('mn-has');el.insertAdjacentHTML('beforeend',`<i class="mn-new">🆕</i><em class="mn-line">${esc(M.l[0])}</em>`)}
   el.onclick=()=>mnNew(k)?mnShow(k,go):go()}
  const g=document.getElementById('mnGen');if(g)g.onclick=()=>mnShow('gen',null)}
function mnShow(k,go){const M=MODE_NOTES[k];mnMark(k);arRound.textContent=`📋 ${M.n}`;
  const P0=k==='gen'?PN_LIST[0]:null;if(P0&&P0.go&&!go)go=PN_GO[P0.go];
  arBody.innerHTML=`<div class="ar-wrap pn">${M.major?`<div class="pn-major"><b>${P0?P0.ic+' อัปเดต v'+P0.v:'💎 MAJOR UPDATE'}</b><small>${P0?P0.d+' · '+esc(P0.t):''}</small></div>`:`<p class="ar-h">${M.ic} ${M.n}</p><p class="ar-sub pn-v">🆕 อัปเดตล่าสุดของโหมดนี้</p>`}<div class="pn-s"><ul>${M.l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>${k==='gen'?'<button class="ar-btn" id="mnAllB" style="justify-content:center;margin-top:6px">📋 ดูแพตช์ทั้งหมด</button>':''}
   ${go?`<button class="ar-btn pri" id="mnGo" style="justify-content:center">▶️ ${P0?'ลองเลย':'เข้าโหมด '+M.n}</button>`:''}<button class="ar-btn" id="mnBack" style="justify-content:center;margin-top:8px">← กลับหน้าเลือกโหมด</button></div>`;arBody.scrollTop=0;
  if(go)document.getElementById('mnGo').onclick=go;const ab=document.getElementById('mnAllB');if(ab)ab.onclick=()=>mnAll();document.getElementById('mnBack').onclick=()=>menu()}
/* ---------- daily challenge ---------- */
let DAILY=null;
function dKey(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function dHash(t){let h=2166136261;for(const c of t){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function dToday(){const key=dKey(),seed=dHash('pcm-daily2-'+key),r=brRng(seed),pick=a=>a[Math.floor(r()*a.length)],boss=(()=>{const b=pick(PEOPLE.concat(SECRET).filter(p=>!p.pcm&&!p.kb&&!p.added)).i;return r()<.25?BOSSF[Math.floor(r()*BOSSF.length)].p.i:b})(),map=pick(Object.keys(BR_MAPS)),bk=Object.keys(RUSH_BUFFS).slice(),buffs=[];while(buffs.length<3){const b=pick(bk);if(!buffs.includes(b))buffs.push(b)}if(typeof ELECT_DAY!=='undefined'&&key===ELECT_DAY){return {key,seed,boss:BALLOT.i,map:'classic',buffs:['ult','dmg','bsil'],elect:1}}return {key,seed,boss,map,buffs}}
function dRec(){try{return JSON.parse(localStorage.getItem('daily:'+dKey()+':'+dToday().boss)||'null')||{tries:0}}catch(e){return {tries:0}}}
function dailyMenuSub(){const r=dRec(),T=dToday();return r.kill?`🏆 ล้มบอสได้ใน ${r.kill}s!`:r.best?`⏱️ วันนี้รอดนานสุด ${r.best}s`:`รอดให้นานสุด vs บอส ${nm1(RGP[T.boss].name)}`}
function dailyRecord(won,t){const r=dRec(),T=Math.round(t);r.tries=(r.tries||0)+1;r.last={won,t:T,pid:DAILY.pid};if(won){if(!r.kill||T<r.kill){r.kill=T;r.kpid=DAILY.pid}}else if(!r.best||T>r.best){r.best=T;r.bpid=DAILY.pid}try{localStorage.setItem('daily:'+dKey()+':'+dToday().boss,JSON.stringify(r))}catch(e){}}
function dailyShow(){try{achCheck()}catch(e){}arRound.textContent='🗓️ Daily Challenge';const T=dToday(),B=RGP[T.boss],k=brKit(B),r=dRec(),M=BR_MAPS[T.map],d=new Date();
  const share=r.kill?`🗓️ Daily ${d.getDate()}/${d.getMonth()+1} · 👑 ${nm1(B.name)} · 🏆 ล้มบอสได้ใน ${r.kill}s ด้วย ${nm1(RGP[r.kpid].name)}!`:r.best?`🗓️ Daily ${d.getDate()}/${d.getMonth()+1} · 👑 ${nm1(B.name)} · ⏱️ รอดได้ ${r.best}s ด้วย ${nm1(RGP[r.bpid].name)} (${r.tries} ครั้ง)`:'';
  simScr(`<p class="ar-h">🗓️ Daily Challenge</p><p class="ar-sub" style="color:#ffd76a">${T.elect?'🗳️ วันเลือกตั้ง · บอสพิเศษวันเดียว!':T.loy?'🪷 ลอยกระทง · บอสกระทงยักษ์วันเดียว!':'ด่านเดียว · 👑 Boss Fight'}</p><p class="ar-sub">⏱️ อยู่รอดให้นานที่สุดกับบอสร่างยักษ์ (HP ×4) · ทุกคนเจอโจทย์เดียวกันทั้งวัน · ล้มบอสได้ = สุดยอด · เปลี่ยนโจทย์ทุกเที่ยงคืน</p>
   <div class="tr-ch"><img src="${B.img}" alt="" style="width:110px;height:110px"><p class="big" style="font-size:20px">👑 ${esc(B.name)}</p><p class="ar-sub">ร่างบอส · ❤️ ${rushBossHP(T.boss,4)*4} · ✨ ${k.ab.ic} ${esc(k.ab.n)} MAX · 💥 ${k.ul.ic} ${esc(k.ul.n)}</p></div>
   <div class="tr-path"><div>🗺️ แผนที่: <b>${M.ic} ${M.n}</b></div><div>✨ บัฟวันนี้: ${T.buffs.map(b=>RUSH_BUFFS[b][0]+' '+RUSH_BUFFS[b][1]).join(' · ')}</div>
    <div>${r.kill?`🏆 <b>ล้มบอสได้ใน ${r.kill}s</b> ด้วย ${esc(nm1(RGP[r.kpid].name))}<br>`:''}${r.best?`⏱️ รอดนานสุดวันนี้: <b>${r.best}s</b> ด้วย ${esc(nm1(RGP[r.bpid].name))}`:''}${r.tries?` · ลอง ${r.tries} ครั้ง${r.last?` · ล่าสุด ${esc(nm1(RGP[r.last.pid].name))} ${r.last.won?'ล้มบอส':'รอด'} ${r.last.t}s`:''}`:'ยังไม่ได้ลอง'}</div></div>
   ${share?`<div class="ar-row"><button class="ar-btn" data-v="share" style="justify-content:center">📋 คัดลอกผลไปอวด</button></div>`:''}
   <p class="ar-sub" style="margin-top:6px">เลือกผู้สู้ (ผลแต่ละตัวจะเหมือนเดิมทุกครั้งในวันนี้ ลองหาตัวที่รอดนานสุด)</p>
   ${pkBar()}<div class="sim-pick">${draftPool().filter(p=>p.i!==T.boss).map(p=>`<button class="sp" data-v="${p.i}" ${pkAttrs(p)}>${pkRole(p)}<img src="${p.img}" alt=""><b>${esc(pkN(p))}</b><small>${brKit(p).wp.ic} ${brKit(p).t}</small></button>`).join('')}</div>
   <button class="ar-btn" data-v="back" style="justify-content:center">กลับเมนู</button>`);pkWire(arBody);
  simWait().then(v=>{if(v==='back')return menu();if(v==='share'){uiCopy(share);return dailyShow()}
    const pid=+v;supPick('🤝 เลือกซัพพอร์ต',[pid,T.boss],DAILY&&DAILY.sup!=null&&DAILY.sup!==pid?DAILY.sup:null,si=>{DAILY={pid,bosses:[T.boss,T.boss,T.boss,T.boss],round:4,hp:1,buffs:T.buffs,daily:1,sup:si};BR_N=1;brFight([pid,T.boss],{rush:1,daily:1,seed:dHash(T.key+'#'+pid),map:T.map})})})}
/* ---------- codex ---------- */
function cxName(n){const p=RGP.find(q=>q.name===n);if(!p)return '???';return p.secret&&!secUnlocked().includes(n)?'❓ ???':nm1(n)}
function brPassives(k){const o=[];if(k.sig)o.push([`✨ ซิกเนเจอร์: ${k.sig.n}`,k.sig.d]);if(k.ps)o.push([`${k.ps.ic} ${k.ps.n}`,k.ps.d]);if(k.beerP)o.push(['🍺 สายดื่ม','ทุก 10 วิ ดื่มเบียร์ · 40% เมาถาวร: เดินมั่ว อาวุธเป็นขวดเบียร์ สกิลและอัลติเปลี่ยน · อัลติตอนเมาโดนแล้วสร่าง']);if(k.ult0)o.push(['⚡ พร้อมระเบิด',`เริ่มเกมด้วย Ult ${k.ult0}% และชาร์จเร็วขึ้น ${Math.round((k.ultR-1)*100)}%`]);if(k.zzzP)o.push(['💤 หลับทั้งเป็น','ช้าลงเรื่อยๆ จนหยุด แล้วหลับ 1 วิ (รับดาเมจ −20%) ตื่นมาเร็วปกติ วนซ้ำ']);if(k.rage)o.push(['💢 ยิ่งเจ็บยิ่งวีน',`ยิ่ง HP น้อยยิ่งแรง สูงสุด +${k.rage*100}%`]);if(k.kami)o.push(['💣 ระเบิดพลีชีพ',`เลือดเหลือ 10% ชนศัตรูแล้วระเบิด ${k.kami}`]);if(k.fem)o.push(['♀ female','เลือดต่ำกว่า 50% ปล่อยลูกบอล ♀ 6 ลูก (HP 100) ยิง 💅']);if(k.chain)o.push(['🗣️ เถียงไม่หยุด','สายเถียงติดนาน ดาเมจทุกอย่างแรงขึ้น สูงสุด ×4']);
  if(k.mirror)o.push(['🪞 ติดหล่อ','ทุก 10 วินาทีส่องกระจก ได้โล่ 80 และคริ ×2']);if(k.fans)o.push(['💕 แฟนคลับ','ทำให้ศัตรูงงหรือตาพร่า ได้แฟนคลับบังกระสุน']);if(k.phase)o.push(['🗿 3 เฟส','66% และ 33%: แรงขึ้น เรียกลูกน้องจิ๋ว ไม่ติดสถานะ']);if(k.splint)o.push(['🦴 ใส่เฝือก','ช้าลง 20% จนกว่าจะถอดเฝือก']);if(k.papers)o.push(['📄 กองเอกสาร','เก็บกองเอกสารเลเวลอัป สูงสุด Lv.4 · Lv.4: ยิงเอกสารได้ด้วย (ทุก 1 วิ ดาเมจ 8) โดนติดกันได้คอมโบ ดาเมจทุกอย่าง +5%/คอมโบ (สูงสุด +30%) · พลาดเกิน 2.5 วิ คอมโบหลุด']);if(k.ultR&&!k.ult0)o.push(k.ultR>=1?['⚡ ชาร์จไว',`ชาร์จ Ult เร็วขึ้น ${Math.round((k.ultR-1)*100)}%`]:['🐢 ชาร์จช้า',`ชาร์จ Ult ช้าลง ${Math.round((1-k.ultR)*100)}%`]);return o}
function cxImg(n){const p=RGP.find(q=>q.name===n);if(!p||p.secret&&!secUnlocked().includes(n))return '<span class="cx-q">?</span>';return `<img src="${p.img}" alt="">`}
function cxRel(p){return [...BR_RIV.filter(r=>r[0]===p.name||r[1]===p.name).map(r=>[r[4]==='ex'?'🛏️⚔️ อดีตรูมเมท':r[4]==='fr'?'🤝⚔️ คู่ปรับเพื่อนซี้':r[5]==='ai'?'⚔️ คู่ปรับ (AI generated)':'⚔️ คู่ปรับ',r[0]===p.name?r[1]:r[0]]),...BR_TEAM.filter(T=>T.mem.includes(p.name)).flatMap(T=>T.mem.filter(n=>n!==p.name).map(n=>[T.ic+' '+T.n,n])),...BR_ROOM.filter(g=>g.includes(p.name)).flatMap(g=>g.filter(n=>n!==p.name).map(n=>['🛏️ รูมเมท',n]))]}
function codex(tab='f',sel=null){try{achHit('cx')}catch(e){}arRound.textContent='📖 Codex';
  const T=[['f','👥 ตัวละคร'],['r','🔗 สัมพันธ์'],['s','🧩 ทีม'],['b','👹 บอส'],['fb','⚽ ฟุตบอล'],['m','🗺️ แผนที่'],['o','🎮 โหมด']],top=tab.split(':')[0];let body='';
  const sec=(t,n)=>`<p class="cx-h">${t}${n!=null?` <small>${n}</small>`:''}</p>`;
  if(tab==='f'&&sel!=null){const pool=draftPool(),ix=pool.findIndex(q=>q.i===sel),p=RGP[sel],k=brKit(p),ro=BR_CLS[brClassOf(p)],w=brWins()[p.name]||0,ch=trChamps()[p.name]||0,rel=cxRel(p);
    const pv=pool[(ix-1+pool.length)%pool.length],nx=pool[(ix+1)%pool.length];
    body=`<div class="cx-nav"><button class="ar-btn" data-v="c:${pv.i}">◀ ${esc(nm1(pv.name))}</button><button class="ar-btn" data-v="t:f">☰ รายชื่อ</button><button class="ar-btn" data-v="c:${nx.i}">${esc(nm1(nx.name))} ▶</button></div>
     <div class="tr-ch"><img src="${p.img}" alt="" style="width:110px;height:110px"><p class="big" style="font-size:20px">${esc(p.name)}</p><p class="ar-sub">${k.t} · ${ro.ic} ${ro.n}</p></div>
     <div class="cx-st"><span>❤️ <b>${brHP(p)}</b><small>HP</small></span><span>🏆 <b>${w}</b><small>ชนะ</small></span><span>👑 <b>${ch}</b><small>แชมป์</small></span></div>
     ${fbCardHTML(p,sec)}${sec('⚔️ ชุดท่า')}<div class="tr-path"><div>🗡️ อาวุธ · <b>${k.wp.ic} ${esc(k.wp.n)}</b><br><small>${brWpD(k.wp)}</small></div><div>✨ สกิล · <b>${k.ab.ic} ${esc(k.ab.n)}</b> · ทุก ${k.ab.cd}s<br><small>${(k.ab.d||brED(k.ab.e))}</small></div><div>💥 อัลติ · <b>${k.ul.ic} ${esc(k.ul.n)}</b><br><small>${(k.ul.d||brED(k.ul.e))}</small></div></div>
     ${brPassives(k).length?sec('🔷 พาสซีฟ')+`<div class="tr-path">${brPassives(k).map(([n,d])=>`<div><b>${n}</b><br><small>${d}</small></div>`).join('')}</div>`:''}
     ${supOf(p)?sec('🤝 ซัพพอร์ต (Tag Team)')+`<div class="tr-path"><div><b>${supOf(p).ic} ${esc(supOf(p).n)}</b> · ชาร์จ ${supOf(p).cd}s <small>(AI generated)</small><br><small>${esc(supOf(p).d)}</small></div></div>`:''}
     ${sec(`${ro.ic} คลาส ${ro.n}`)}<div class="tr-path"><div><small>${ro.d}</small></div></div>
     ${rel.length?sec('🔗 ความสัมพันธ์',rel.length)+`<div class="cx-rl">${rel.map(([t,n])=>`<div>${cxImg(n)}<span><small>${t}</small><b>${cxName(n)}</b></span></div>`).join('')}</div>`:''}`}
  else if(tab==='f')body=`${pkBar()}<div class="sim-pick">${draftPool().map(p=>`<button class="sp" data-v="c:${p.i}" ${pkAttrs(p)}>${pkRole(p)}<img src="${p.img}" alt=""><b>${esc(pkN(p))}</b><small>${brKit(p).wp.ic} ${brKit(p).t}</small></button>`).join('')}</div><p class="ar-sub">แตะเพื่อดูท่า พาสซีฟ และความสัมพันธ์ · ตัวลับที่ยังไม่ปลดล็อกจะไม่แสดง</p>`;
  else if(tab==='r'){const riv=BR_RIV.filter(r=>!r[4]),ex=BR_RIV.filter(r=>r[4]==='ex'),frv=BR_RIV.filter(r=>r[4]==='fr');
    const pair=(a,b,ic,txt,ai)=>`<div class="cx-pr"><div class="cx-fc">${cxImg(a)}${cxImg(b)}</div><span><b>${ic} ${cxName(a)} × ${cxName(b)}${ai?' <em class="cx-ai">(AI generated)</em>':''}</b><small>${txt}</small></span></div>`;
    body=`${sec('⚔️ คู่ปรับ',riv.length)}<p class="ar-sub">อยู่คนละทีม: ดาเมจใส่กัน ×1.5 และได้ท่าคู่ปรับ</p>${riv.map(r=>pair(r[0],r[1],'⚔️',r[2]?`${r[2].ic} ${esc(r[2].n)} · ${r[3].ic} ${esc(r[3].n)}`:'สกิลไวขึ้น 30% · แรงขึ้น 50%',r[5]==='ai')).join('')}
     ${ex.length?sec('🛏️⚔️ อดีตรูมเมท',ex.length)+ex.map(r=>pair(r[0],r[1],'🛏️⚔️',r[2]?`${r[2].ic} ${esc(r[2].n)} · ${r[3].ic} ${esc(r[3].n)}`:'สกิลไวขึ้น 30% · แรงขึ้น 50%')).join(''):''}
     ${sec('🤝⚔️ คู่ปรับเพื่อนซี้',frv.length)}<p class="ar-sub">คนละทีม: นับเป็นคู่ปรับ (ดาเมจ ×1.5 · สกิลแรงขึ้น) + พาสซีฟเพื่อนซี้ · ทีมเดียวกัน: ดาเมจ +15%</p>${frv.map(r=>{const F=BR_FRIEND.find(x=>x[0]===r[0]&&x[1]===r[1]);return pair(r[0],r[1],'🤝⚔️',F?`${F[2].ic} ${esc(F[2].n)}: ${esc(F[2].d)}<br>${F[3].ic} ${esc(F[3].n)}: ${esc(F[3].d)}`:'')}).join('')}
     ${sec('👥 ทีมพิเศษ',BR_TEAM.length)}<p class="ar-sub">อยู่ทีมเดียวกันครบทุกคน</p>${BR_TEAM.map(T=>`<div class="cx-pr"><div class="cx-fc">${T.mem.map(cxImg).join('')}</div><span><b>${T.ic} ${T.n}: ${T.mem.map(cxName).join(' · ')}</b><small>${T.d}</small></span></div>`).join('')}
     ${sec('🛏️ รูมเมท',BR_ROOM.length)}<p class="ar-sub">ทีมเดียวกัน: 2 คน ดาเมจ/HP +10% · 3 คน +20%</p>${BR_ROOM.map(g=>`<div class="cx-pr"><div class="cx-fc">${g.map(cxImg).join('')}</div><span><b>🛏️ ${g.map(cxName).join(' · ')}</b></span></div>`).join('')}`}
  else if(tab==='s')body=`${sec('🧩 ซินเนอร์จีคลาส')}<p class="ar-sub">2v2 / 3v3 · คลาสเดียวกันในทีม</p><div class="tr-path">${Object.values(BR_CLS).map(C=>[C.ic,C.n,C.syn[0],C.syn[1]]).map(S=>`<div>${S[0]} <b>${S[1]}</b><br><small>×2: ${S[2]} · ×3: ${S[3]}</small></div>`).join('')}</div>
     ${sec('🎁 โบนัสทีม')}<div class="tr-path"><div>🌈 <b>ทีมสมดุล</b><br><small>3 คลาสต่างกัน: ทุกคนลงสนามพร้อมโล่ 100</small></div><div>🛏️ <b>รูมเมท</b><br><small>รูมเมท 2 คน ดาเมจ/HP +10% · 3 คน +20%</small></div><div>🤝 <b>เพื่อนซี้ทีมเดียวกัน</b><br><small>ดาเมจ +15%</small></div>${BR_TEAM.map(T=>`<div>${T.ic} <b>${T.n}</b> · ${T.mem.map(cxName).join(' + ')}<br><small>${T.d}</small></div>`).join('')}</div>
     ${sec('🏷️ คลาสทั้งหมด')}<div class="tr-path">${Object.values(ROLES).map(r=>`<div>${r.ic} <b>${r.n}</b><br><small>${r.d}</small></div>`).join('')}</div>`;
  else if(tab==='fb'){body=fbCodexHTML(sec)}
  else if(tab==='b'){const sn=bossSeen(),bt=bossBeat();body=`${sec('👹 Bestiary · ร่างบอส',`${Object.keys(bt).length}/${BOSSF.length} ปราบแล้ว`)}<p class="ar-sub">ร่างบอสของเพื่อนร่วมรุ่น เล่นไม่ได้ · เจอใน Boss Rush (รอบ 5 · บางทีรอบ 3) · Survival · Daily บางวัน</p><div class="bx-l">${BOSSF.map(D=>sn[D.k]?`<div class="bx"><img src="img/${D.img}.jpg?v=1" alt=""><span><b>${D.ic} ${esc(D.n)}${bt[D.k]?' ✅':''}</b><small>❤️ ${D.hp} · ${esc(D.d)}</small><em>💡 ${esc(D.tip)}</em></span></div>`:`<div class="bx lk"><span class="bxq">❓</span><span><b>???</b><small>ยังไม่เคยเจอ${D.k==='copy'?' · ปรากฏเมื่อปราบบอสอื่นครบ 9 ร่าง':''}</small></span></div>`).join('')}</div>`}
  else if(tab==='m'){const M=Object.values(BR_MAPS),big=M.filter(m=>m.sz),nor=M.filter(m=>!m.sz);const row=m=>`<div>${m.ic} <b>${m.n}</b><br><small>${m.d}</small></div>`;
    body=`${sec('🗺️ สนามปกติ',nor.length)}<div class="tr-path">${nor.map(row).join('')}</div>${big.length?sec('🏟️ สนามใหญ่',big.length)+`<div class="tr-path">${big.map(row).join('')}</div>`:''}${sec('☠️ กฎทุกสนาม')}<div class="tr-path"><div>☠️ <b>Sudden Death</b><br><small>หลังเวลาที่ตั้งไว้ สนามหดตัว ทุกคนเสียเลือด</small></div></div>`}
  else{const sub=tab.split(':')[1]||'rush',ST=[['rush','👑 Boss Rush'],['surv','🧟 Survival']];
    body=`<div class="ac-btns cx-sub">${ST.map(([k,n])=>`<button data-v="t:o:${k}" class="${sub===k?'on':''}">${n}</button>`).join('')}</div>`;
    if(sub==='rush')body+=`${sec('✨ บัฟ Boss Rush',Object.keys(RUSH_BUFFS).length)}<p class="ar-sub">ทุกรอบสุ่ม 3 เลือก 1</p><div class="tr-path">${Object.values(RUSH_BUFFS).map(([ic,d])=>`<div>${ic} ${d}</div>`).join('')}</div>`;
    else{const E=Object.entries(SV_UP),W=E.filter(([k])=>svIsW(k)),S=E.filter(([k])=>svIsS(k)),N=E.filter(([k])=>!svIsW(k)&&!svIsS(k)&&!svIsE(k));const row=([k,v])=>`<div>${v[0]} ${esc(v[1].replace(/^(อาวุธเสริม|พิเศษ): /,''))}<small> · สูงสุด Lv${svMax(k)}</small></div>`;
     body+=`${sec('🧰 อาวุธเสริม',W.length)}<p class="ar-sub">ถือได้สูงสุด 5 ชิ้น</p><div class="tr-path">${W.map(row).join('')}</div>${sec('🌟 พลังพิเศษ',S.length)}<div class="tr-path">${S.map(row).join('')}</div>${sec('📈 อัปค่าพลัง',N.length)}<div class="tr-path">${N.map(row).join('')}</div>${sec('⭐ วิวัฒนาการอาวุธ',Object.keys(SV_EVO).length)}<p class="ar-sub">อาวุธเสริม Lv5 + มีคู่ของมัน → เลเวลอัปถัดไปจะมีการ์ดทอง ⭐</p><div class="tr-path">${Object.entries(SV_EVO).map(([w,[p,ic,n,d]])=>`<div>${SV_UP[w][0]} Lv5 + ${SV_UP[p][0]} → ${ic} <b>${n}</b><br><small>${d}</small></div>`).join('')}</div>`}}
  simScr(`<p class="ar-h">📖 Codex</p><div class="ac-btns main cx-tabs">${T.map(([k,n])=>`<button data-v="t:${k}" class="${top===k?'on':''}">${n}</button>`).join('')}</div>${body}<button class="ar-btn" data-v="back" style="justify-content:center;margin-top:10px">กลับเมนู</button>`);if(tab==='f'&&sel==null)pkWire(arBody);
  arBody.scrollTop=0;simWait().then(v=>{if(v==='back')return menu();if(v==='fbgo')return fbSetup();if(v.startsWith('t:'))return codex(v.slice(2));if(v.startsWith('c:'))return codex('f',+v.slice(2))})}
let TR=null,TR_SZ=8;try{TR=JSON.parse(localStorage.getItem('brTour')||'null');TR_SZ=+localStorage.getItem('trSz')||8}catch(e){}
function trSave(){try{localStorage.setItem('brTour',JSON.stringify(TR))}catch(e){}}
function trChamps(){try{return JSON.parse(localStorage.getItem('brChamps')||'{}')}catch(e){return {}}}
function trRoundName(sz,r){const left=Math.log2(sz)-r;return left<=1?'🏆 ชิงชนะเลิศ':left===2?'รองชนะเลิศ':left===3?'ก่อนรองฯ':'รอบ 16 คน'}
function trMenuSub(){if(TR&&TR.champ==null)return `▶️ ค้างอยู่ · ${trRoundName(TR.size,TR.rounds.length-1)}`;const c=Object.values(trChamps()).reduce((a,b)=>a+b,0);return `สาย 8 / 16 คน ชิงแชมป์${c?` · จัดไปแล้ว ${c} ครั้ง`:''}`}
function trStart(){if(TR&&TR.champ==null)return trShow();trSetup()}
function trNext(){const r=TR.rounds.length-1,R=TR.rounds[r],k=TR.res[r].length;return k<R.length/2?{r,k,a:R[2*k],b:R[2*k+1]}:null}
function trRecord(w,dmg){const m=trNext();if(!m)return;TR.res[m.r].push(w);for(const i in dmg)TR.dmg[i]=(TR.dmg[i]||0)+Math.round(dmg[i]);
  if(TR.res[m.r].length===TR.rounds[m.r].length/2){const W=TR.res[m.r];if(W.length===1){TR.champ=W[0];try{achInc('tour');if(TR.size>=16)achInc('tour16');setTimeout(achCheck,500)}catch(e){}const c=trChamps(),nm=RGP[W[0]].name;c[nm]=(c[nm]||0)+1;try{localStorage.setItem('brChamps',JSON.stringify(c))}catch(e){}}else{TR.rounds.push(W);TR.res.push([])}}trSave()}
function brSimFight(a,b,map,sup){const s=[a,b];BR_W=BR_MAPS[map].sz||360;BR={ids:s,n:1,sim:1,cc:{},f:[brF(RGP[a],0),brF(RGP[b],1)],pj:[],mins:[],pud:[],bombs:[],pu:[],fx:[],rings:[],beams:[],lobs:[],mines:[],booms:[],trucks:[],time:0,ot:1,colCd:0,puT:5,shake:0,over:null,feed:[]};
  brMapInit(BR,map);brSupInit(BR,sup||null);brRival();let n=0;while(!BR.over&&n<60*420){brStep(1/60);n++}const F=BR.f,w=BR.over?s[BR.over.w]:(F[0].hp/F[0].mx>=F[1].hp/F[1].mx?a:b),d={[a]:F[0].dealt,[b]:F[1].dealt};BR=null;return {w,d}}
function trSimNext(){const m=trNext();if(!m)return;const r=brSimFight(m.a,m.b,brMapKey(TR.map),trSupFor([m.a,m.b]));trRecord(r.w,r.d);return r}
function trSetup(sel=[]){arRound.textContent='🏆 Tournament';const pool=draftPool(),N=TR_SZ;sel=sel.slice(0,N);const ch=Object.entries(trChamps()).sort((a,b)=>b[1]-a[1]).slice(0,3);
  simScr(`<p class="ar-h">🏆 Brawl Tournament</p><p class="ar-sub">แข่งแบบแพ้คัดออก 1v1 ดูเองหรือจำลองผลก็ได้ จนเหลือแชมป์คนเดียว</p>
   <div class="ac-btns main">${[8,16].map(k=>`<button data-v="z${k}" class="${N===k?'on':''}">${k} คน</button>`).join('')}</div>${brMapRow()}<div class="ac-btns"><button data-v="tag" class="${TR_TAG?'on':''}">🤝 Tag Team: ${TR_TAG?'เปิด (สุ่มซัพพอร์ตให้ทุกคน)':'ปิด'}</button></div>
   ${ch.length?`<div class="br-top">🏆 แชมป์บ่อยสุด ${ch.map(([nm,c],k)=>`<span>${['🥇','🥈','🥉'][k]} ${esc(nm1(nm))} <b>${c}</b></span>`).join('')}</div>`:''}
   <p class="ar-sub" style="margin-top:10px">เลือกผู้เข้าแข่งขันเอง (ไม่เลือกก็ได้ ที่เหลือจะสุ่มให้) · เลือกแล้ว ${sel.length}/${N}</p>
   <div class="ar-row"><button class="ar-btn pri" data-v="go" style="justify-content:center">🏆 เริ่มทัวร์ ${sel.length<N?`(สุ่มอีก ${N-sel.length} คน)`:''}</button><button class="ar-btn" data-v="clr" style="justify-content:center">ล้าง</button></div>
   ${pkBar()}<div class="sim-pick">${pool.map(p=>`<button class="sp ${sel.includes(p.i)?'on s0':''}" data-v="${p.i}" ${pkAttrs(p)}>${pkRole(p)}<img src="${p.img}" alt=""><b>${esc(pkN(p))}</b><small>${brKit(p).wp.ic} ${brKit(p).t}</small></button>`).join('')}</div>
   <button class="ar-btn" data-v="back" style="justify-content:center">กลับเมนู</button>`);pkWire(arBody);
  simWait().then(v=>{if(v==='back')return menu();if(v==='tag'){TR_TAG=TR_TAG?0:1;try{localStorage.setItem('trTag',TR_TAG)}catch(e){}return trSetup(sel)}if(v==='clr')return trSetup();if(v[0]==='z'){TR_SZ=+v.slice(1);try{localStorage.setItem('trSz',TR_SZ)}catch(e){}return trSetup(sel)}
    if(v.startsWith('m:')){BR_MAP=v.slice(2);try{localStorage.setItem('brMap',BR_MAP)}catch(e){}return trSetup(sel)}
    if(v==='go'){const rest=rgShuf(pool.map(p=>p.i).filter(i=>!sel.includes(i))).slice(0,N-sel.length);if(sel.length+rest.length<N){uiToast('ตัวละครไม่พอ');return trSetup(sel)}TR={size:N,map:BR_MAP,rounds:[rgShuf(sel.concat(rest))],res:[[]],dmg:{},champ:null};if(TR_TAG){TR.sp={};const sp=pool.filter(p=>supOf(p));TR.rounds[0].forEach(i=>{const c=sp.filter(p=>p.i!==i);TR.sp[i]=c.length?rgPick(c).i:null})}trSave();return trShow()}
    const i=+v;sel=sel.includes(i)?sel.filter(x=>x!==i):sel.length<N?sel.concat(i):sel;trSetup(sel)})}
function trCard(a,b,w,cur){const P=i=>RGP[i],c=(i,r)=>`<div class="tr-p${r?' r':''} ${w==null?'':w===i?'w':'l'}"><img src="${P(i).img}" alt=""><b>${w===i?'🏆 ':''}${esc(nm1(P(i).name))}</b></div>`;return `<div class="tr-m${cur?' cur':''}">${c(a)}<span>VS</span>${c(b,1)}</div>`}
function trShow(){if(!TR)return trSetup();if(TR.champ!=null)return trChamp();arRound.textContent='🏆 Tournament';const m=trNext(),r=TR.rounds.length-1,R=TR.rounds[r],L=Math.log2(TR.size);
  const rds=[...Array(L)].map((_,k)=>`<span class="${k===r?'on':k<r?'d':''}">${trRoundName(TR.size,k)}</span>`).join('');
  const cards=[...Array(R.length/2)].map((_,k)=>trCard(R[2*k],R[2*k+1],TR.res[r][k],m&&m.k===k)).join('');
  const old=TR.rounds.slice(0,r).map((RR,q)=>`<p>${trRoundName(TR.size,q)}</p>${[...Array(RR.length/2)].map((_,k)=>{const a=RR[2*k],b=RR[2*k+1],w=TR.res[q][k];return `<div>🏆 ${esc(nm1(RGP[w].name))} <small>ชนะ ${esc(nm1(RGP[w===a?b:a].name))}</small></div>`}).join('')}`).join('');
  simScr(`<p class="ar-h">🏆 ${trRoundName(TR.size,r)}</p><p class="ar-sub">${TR.size} คน · 🗺️ ${TR.map==='rnd'?'🎲 สุ่มทุกแมตช์':BR_MAPS[TR.map].ic+' '+BR_MAPS[TR.map].n}</p>
   <div class="tr-rds">${rds}</div><div class="tr-ms">${cards}</div>
   ${m?`<div class="ar-row" style="margin-top:12px"><button class="ar-btn pri" data-v="watch" style="justify-content:center">▶️ ดู ${esc(nm1(RGP[m.a].name))} vs ${esc(nm1(RGP[m.b].name))}</button></div>
   <div class="ar-row"><button class="ar-btn" data-v="sim1" style="justify-content:center">⏩ จำลองแมตช์นี้</button><button class="ar-btn" data-v="simR" style="justify-content:center">⏭️ จำลองทั้งรอบ</button></div>`:''}
   ${old?`<details class="tr-old"><summary>รอบก่อนหน้า</summary>${old}</details>`:''}
   <div class="ar-row" style="margin-top:12px"><button class="ar-btn" data-v="back" style="justify-content:center">กลับเมนู</button><button class="ar-btn" data-v="quit" style="justify-content:center">🗑️ ยกเลิกทัวร์</button></div>`);
  simWait().then(v=>{if(v==='back')return menu();if(v==='quit'){return uiConfirm('ยกเลิกทัวร์นาเมนต์นี้?','ยกเลิกทัวร์','กลับ').then(ok=>{if(!ok)return trShow();TR=null;trSave();return trSetup()})}
    if(v==='watch'){BR_N=1;return brFight([m.a,m.b],{tour:1,map:brMapKey(TR.map)})}
    if(v==='sim1'){trSimNext();return trShow()}
    if(v==='simR'){const r0=TR.rounds.length-1;while(TR.champ==null&&TR.rounds.length-1===r0&&trNext())trSimNext();return trShow()}})}
function trChamp(){arRound.textContent='🏆 แชมป์!';const w=TR.champ,P=RGP[w],k=brKit(P),c=trChamps();
  const path=TR.rounds.map((R,q)=>{const j=R.indexOf(w);if(j<0)return '';const o=R[j^1];return `<div>${trRoundName(TR.size,q)} · ชนะ <b>${esc(nm1(RGP[o].name))}</b></div>`}).join('');
  simScr(`<div class="tr-ch"><p class="ar-sub">🏆 แชมป์ Brawl Tournament ${TR.size} คน</p><img src="${P.img}" alt=""><p class="big">${esc(P.name)}</p><p class="ar-sub">${k.t} · ดาเมจรวมทั้งทัวร์ ${TR.dmg[w]||0} · แชมป์สะสม ${c[P.name]||1} ครั้ง</p>
   <div class="tr-path">${path}</div></div>
   <div class="ar-row"><button class="ar-btn pri" data-v="new" style="justify-content:center">🏆 ทัวร์ใหม่</button><button class="ar-btn" data-v="back" style="justify-content:center">กลับเมนู</button></div>`);
  simWait().then(v=>{TR=null;trSave();v==='new'?trSetup():menu()})}
function brSlot(id,s,mini){const p=id!=null?RGP[id]:null;return `<div class="brs s${s}${mini?' mini':''}">${p?`<img src="${p.img}" alt=""><b>${esc(pkN(p))}</b>${mini?'':`<small>${brKit(p).t}</small>`}`:`<span class="q">?</span>${mini?'':`<b>${s?'ฝั่งแดง':'ฝั่งเหลือง'}</b><small>แตะเลือกด้านล่าง</small>`}`}</div>`}
let BR_FOC=null,BR_SIDEX=false;try{BR_SIDEX=localStorage.getItem('brSideX')==='1'}catch(e){}
let BR_ACT=0;const ROLE_COL={tank:'#60a5fa',bers:'#f87171',heal:'#4ade80',buff:'#facc15',dmg:'#fb923c',ctrl:'#c084fc',trap:'#b45309'};
function brRecent(){try{return JSON.parse(localStorage.getItem('brRecent')||'[]')}catch(e){return []}}
function brRecentAdd(ids){let r=brRecent().filter(i=>!ids.includes(i));r=ids.concat(r).slice(0,5);try{localStorage.setItem('brRecent',JSON.stringify(r))}catch(e){}}
function brMatchStrip(sel,n){if(sel.some(x=>x==null))return '';const A=sel.slice(0,n).map(i=>RGP[i]),B=sel.slice(n).map(i=>RGP[i]),an=A.map(p=>p.name),bn=B.map(p=>p.name),o=[];
  const r=brRivPairOf(an,bn);if(r)o.push(`<span class="mx riv">⚔️ คู่ปรับ! ${esc(nm1(r[0]))} vs ${esc(nm1(r[1]))} · ดาเมจ ×1.5</span>`);
  const fr=brFriendPairOf(an,bn);if(fr)o.push(`<span class="mx fr">🤝 เพื่อนซี้ ${esc(nm1(fr[0]))} + ${esc(nm1(fr[1]))}</span>`);
  for(const g of BR_ROOM){if(g.some(x=>an.includes(x))&&g.some(x=>bn.includes(x)))o.push(`<span class="mx">🛏️ รูมเมทเจอกัน</span>`)}
  return o.length?`<div class="mx-row">${o.join('')}</div>`:`<div class="mx-row"><span class="mx off">ไม่มีความสัมพันธ์พิเศษ</span></div>`}
let BR_SHEET=0;function brPick(sel=[],keep){arRound.textContent='🗳️ Candidate Brawl';const n=BR_N,W=brWins(),favs=(O.favs||[]),keepY=keep?arBody.scrollTop:0;
  let pool=draftPool();pool=pool.filter(p=>favs.includes(p.i)).concat(pool.filter(p=>!favs.includes(p.i)));
  const S=[...Array(2*n)].map((_,j)=>sel[j]!=null&&pool.some(p=>p.i===sel[j])?sel[j]:null);sel=S;
  if(BR_ACT>=2*n)BR_ACT=0;if(sel[BR_ACT]!=null){const e=sel.findIndex(x=>x==null);if(e>=0)BR_ACT=e}
  let foc=BR_FOC!=null&&pool.some(p=>p.i===BR_FOC)?BR_FOC:(sel[BR_ACT]!=null?sel[BR_ACT]:pool[0].i);
  const full=sel.every(x=>x!=null),sideOf=j=>j<n?0:1,lab=j=>`${sideOf(j)?'🔴':'🟡'}${j%n+1}`;
  const slot=j=>{const id=sel[j],p=id!=null?RGP[id]:null,act=j===BR_ACT;return `<div class="pk3-slot s${sideOf(j)}${act?' act':''}${n>1?' sm':''}"><button class="pk3-sb" data-v="s:${j}" aria-label="ช่อง ${lab(j)}">${p?`<img src="${p.img}" alt=""><span class="pk3-sn"><b>${esc(pkN(p))}</b><small>${brKit(p).t}</small></span>`:`<span class="pk3-se">${lab(j)}<small>${act?'เลือกจากรายชื่อ':'แตะเพื่อเลือกช่องนี้'}</small></span>`}</button>${p?`<button class="pk3-x" data-v="x:${j}" aria-label="ล้าง">✕</button>`:''}<button class="pk3-rd" data-v="rs:${j}" aria-label="สุ่มช่องนี้">🎲</button></div>`};
  const P=RGP[foc],k=brKit(P),ro=BR_CLS[brClassOf(P)],at=sel.indexOf(foc),D=supOf(P);
  const tile=p=>{const q=sel.indexOf(p.i),w=W[p.name]||0;return `<button class="sp pk3-t${q>=0?' on s'+sideOf(q):''}${p.i===foc?' foc':''}${full&&q<0?' dim':''}" style="--rc:${BR_CLS[brClassOf(p)].col||'#888'}" data-v="f:${p.i}" ${pkAttrs(p)}>${pkRole(p)}${favs.includes(p.i)?'<span class="pk3-fv">⭐</span>':''}<img src="${p.img}" alt=""><b>${esc(pkN(p))}</b>${w?`<span class="pk3-w">🏆${w}</span>`:''}${q>=0?`<i class="pk3-q s${sideOf(q)}">${lab(q)}</i>`:''}</button>`};
  const rec=brRecent().filter(i=>pool.some(p=>p.i===i));
  const supRow=n===1?`<div class="pk3-sup"><button data-v="spT" class="pk3-st${SUP_ON?' on':''}">🤝 ซัพพอร์ต: ${SUP_ON?'เปิด':'ปิด'}</button>${SUP_ON?`<div class="ar-row" style="gap:6px;margin:6px 0 0">${supBtn(0,sel.filter(x=>x!=null))}${supBtn(1,sel.filter(x=>x!=null))}</div>`:''}</div>`:'';
  simScr(`<div class="pk2-top"><button class="ar-btn" data-v="back">← เมนู</button><div class="ac-btns main br-sz">${[1,2,3].map(x=>`<button data-v="n${x}" class="${n===x?'on':''}">${x}v${x}</button>`).join('')}<button data-v="tour">🏆</button><button data-v="rush">👑</button><button data-v="surv">🧟</button></div></div>
   <div class="pk3-vs"><div class="pk3-team">${[...Array(n)].map((_,j)=>slot(j)).join('')}</div><span class="brs-vs">VS</span><div class="pk3-team">${[...Array(n)].map((_,j)=>slot(n+j)).join('')}</div></div>
   ${n===1?brMatchStrip(sel,n):`${brSynChips(sel.slice(0,n).filter(x=>x!=null).map(i=>RGP[i]))}${brSynChips(sel.slice(n).filter(x=>x!=null).map(i=>RGP[i]))}${brMatchStrip(sel,n)}`}
   ${supRow}
   ${BR_SHEET?`<div class="br-insp pk3-sheet" data-v="cl"><div class="bi-box" style="border-top-color:${BR_CLS[brClassOf(P)].col||'#888'}"><button class="bi-x" data-v="cl" aria-label="ปิด">✕</button><div class="pk3-card" style="--rc:${BR_CLS[brClassOf(P)].col||'#888'}"><div class="pk3-ch"><img src="${P.img}" alt=""><div><b>${esc(nm1(P.name))}</b><small>${k.t} · ${ro.ic} ${ro.n}</small><div class="pk3-chips"><span>❤️ ${brHP(P)}</span>${k.sp&&k.sp!==1?`<span>💨 ×${k.sp}</span>`:''}<span>🏆 ${W[P.name]||0}</span></div></div></div>
    <div class="pk3-kit"><div><em>🗡️ อาวุธ</em><b>${k.wp.ic} ${esc(k.wp.n)}</b><small>${brWpD(k.wp)}</small></div><div><em>✨ สกิล · ${k.ab.cd}s</em><b>${k.ab.ic} ${esc(k.ab.n)}</b><small>${(k.ab.d||brED(k.ab.e))}</small></div><div><em>💥 อัลติ</em><b>${k.ul.ic} ${esc(k.ul.n)}</b><small>${(k.ul.d||brED(k.ul.e))}</small></div>${brPassives(k).map(([a,b])=>`<div><em>🔷 พาสซีฟ</em><b>${a}</b><small>${b}</small></div>`).join('')}${D?`<div><em>🤝 ซัพพอร์ต · ${D.cd}s</em><b>${D.ic} ${esc(D.n)}</b><small>${esc(D.d)}</small></div>`:''}</div>
    <button class="ar-btn${at>=0?'':' pri'} pk3-go" data-v="a:${foc}">${at>=0?`✕ เอาออกจากช่อง ${lab(at)}`:`เลือก → ${lab(BR_ACT)}`}</button></div></div></div>`:''}
   ${pkBar()}
   ${rec.length?`<div class="pk3-rec"><span>🕘 ล่าสุด</span>${rec.map(i=>`<button data-v="f:${i}"><img src="${RGP[i].img}" alt=""></button>`).join('')}</div>`:''}
   <button class="pk3-cz" data-v="sx">${BR_SIDEX?'▦ ขยายรูป':'▤ ย่อรายชื่อ'}</button>
   <div class="sim-pick pk3-grid${BR_SIDEX?' sm':''}">${pool.map(tile).join('')}</div>
   ${brMapRow()}${brRulesRow()}
   <div class="ar-row pk3-bot"><button class="ar-btn" data-v="rnd" style="justify-content:center">🎲 สุ่มทั้งหมด</button><button class="ar-btn pri" data-v="go" ${!full?'disabled':''} style="justify-content:center">⚔️ ไปหน้า VS (${sel.filter(x=>x!=null).length}/${2*n})</button></div>`);pkWire(arBody);if(keep)arBody.scrollTop=keepY;{const bx=arBody.querySelector('.pk3-sheet .bi-box');if(bx)bx.addEventListener('click',e=>{const c=e.target.closest('[data-v]');if(!c||!bx.contains(c))e.stopPropagation()})}
  const nextEmpty=()=>{const e=sel.findIndex(x=>x==null);if(e>=0)BR_ACT=e};
  const put=i=>{const q=sel.indexOf(i);if(q>=0){sel[q]=null;BR_ACT=q;return}sel[BR_ACT]=i;nextEmpty()};
  simWait().then(v=>{if(v==='back'){BR_FOC=null;return menu()}BR_SHEET=0;if(v==='sx'){BR_SIDEX=!BR_SIDEX;try{localStorage.setItem('brSideX',BR_SIDEX?'1':'0')}catch(e){}return brPick(sel,1)}if(v==='tour')return trStart();if(v==='rush')return rushStart();if(v==='surv')return svPick();
    if(v==='spT'){SUP_ON=SUP_ON?0:1;try{localStorage.setItem('supOn',SUP_ON)}catch(e){}return brPick(sel,1)}
    if(v==='sp0'||v==='sp1'){const sd=+v[2],ids=sel.filter(x=>x!=null);return supPick(`🤝 ซัพพอร์ตฝั่ง${sd?'แดง':'เหลือง'}`,ids.concat(SUP_SEL[1-sd]!=null?[SUP_SEL[1-sd]]:[]),SUP_SEL[sd],i=>{SUP_SEL[sd]=i;supSave();brPick(sel)})}
    if(v==='cl'){BR_SHEET=0;return brPick(sel,1)}if(v.startsWith('rs:')){const j=+v.slice(3),c=pool.filter(p=>!sel.includes(p.i));if(c.length){sel[j]=rgPick(c).i;BR_FOC=sel[j]}nextEmpty();return brPick(sel,1)}
    if(v.startsWith('r:')){brRuleSet(v);return brPick(sel,1)}
    if(v.startsWith('m:')){BR_MAP=v.slice(2);try{localStorage.setItem('brMap',BR_MAP)}catch(e){}return brPick(sel,1)}
    if(v[0]==='n'&&v.length===2){BR_N=+v[1];try{localStorage.setItem('brN',BR_N)}catch(e){}BR_ACT=0;return brPick(sel)}
    if(v==='rnd'){const r=brRnd(n);if(n===1&&SUP_ON)supRnd(r);brRecentAdd(r);return brIntro(r)}
    if(v==='go'){if(!full)return brPick(sel);brRecentAdd(sel);return brIntro(sel)}
    if(v.startsWith('s:')){BR_ACT=+v.slice(2);if(sel[BR_ACT]!=null){BR_FOC=sel[BR_ACT];BR_SHEET=1}return brPick(sel,1)}
    if(v.startsWith('x:')){const j=+v.slice(2);sel[j]=null;BR_ACT=j;return brPick(sel,1)}
    if(v.startsWith('f:')){BR_FOC=+v.slice(2);BR_SHEET=1;return brPick(sel,1)}
    if(v.startsWith('a:')){put(+v.slice(2));BR_SHEET=0;return brPick(sel,1)}})}

const BR_ROOM=[['รัญชน์ เทวาขลาอังกูร','ปรินทร์ นวลศิริ','พชร เพชรโชติ'],['ณดณ บุญบุตตะ','รุ่งรดิศ บุญพงษ์'],['บูรพา อาชากุลวาณิช','ศุภกฤต เนียมน้อม'],['ปณิกต์ เกียรติยุทธชาติ','พรหมพิริยะ อัครเศรษฐโชติ'],['ศิวัจน์ วัฒนะศรีพงษ์','ภูมิพัฒน์ จิตการค้า']];
const BR_TEAM=[{mem:['อิทธิพัทธ์ ธีราวัฒนานนท์','พชร เพชรโชติ'],ic:'😈',n:'ทีม Bully-Bullied',d:'อิทธิพัทธ์ HP +20% · พชร ดาเมจ +20%',per:{'อิทธิพัทธ์ ธีราวัฒนานนท์':{hp:1.2},'พชร เพชรโชติ':{dmg:1.2}}},
 {mem:['หฤษฎ์ คงคาหลวง','รุ่งรดิศ บุญพงษ์'],ic:'😂',n:'ทีมตลก',d:'ชาร์จ Ult +20% · ศัตรูรับดาเมจ +10%',all:{ult:1.2},vul:.1},
 {mem:['พร้อม สุขกิจบำรุง','พีรณัฐ เดชสุทธาชีพ'],ic:'🚪',n:'ทีม 104',d:'ดาเมจ +10% · HP +10% · ลงสนามพร้อมโล่ 60',all:{dmg:1.1,hp:1.1,sh:60}}];
const BR_SYN=new Proxy({},{get:(_,k)=>{const C=BR_CLS[k];return C?[C.ic,C.n,C.syn[0],C.syn[1]]:undefined}});
function brSynList(ps){const o=[],c={};ps.forEach(p=>{const r=brClassOf(p);c[r]=(c[r]||0)+1});for(const r in c)if(c[r]>=2){const S=BR_SYN[r];o.push({k:r,lv:c[r]>=3?2:1,ic:S[0],n:`${S[1]} ×${c[r]}`,d:S[c[r]>=3?3:2]})}
  if(ps.length>=3&&Object.keys(c).length===ps.length)o.push({k:'bal',lv:1,ic:'🌈',n:'ทีมสมดุล',d:'ทุกคนลงสนามพร้อมโล่ 100'});
  for(const g of BR_ROOM){const m=g.filter(n=>ps.some(p=>p.name===n));if(m.length>=2)o.push({k:'room',lv:m.length>=3?2:1,mem:m,ic:'🛏️',n:`รูมเมท ×${m.length}`,d:m.length>=3?'รูมเมทดาเมจ +20% · HP +20%':'รูมเมทดาเมจ +10% · HP +10%'})}
  for(const T of BR_TEAM)if(T.mem.every(n=>ps.some(p=>p.name===n)))o.push({k:'team',lv:1,T,mem:T.mem,ic:T.ic,n:T.n,d:T.d});
  if(typeof KT_ON!=='undefined'&&KT_ON&&ps.some(p=>p.name===KT.n))o.push({k:'kt',lv:1,ic:'💬',n:'ช่างพูด (อีเวนต์)',d:'???'});  if(BDAY_ON&&ps.some(p=>p.name===BDAY.n))o.push({k:'bday',lv:1,ic:'🎂',n:'วันเกิดภคณจิตต์',d:'ภคณจิตต์ HP/ดาเมจ +50% · เพื่อนร่วมทีม +15%'});  if(BR_FRIEND.some(r=>ps.some(p=>p.name===r[0])&&ps.some(p=>p.name===r[1])))o.push({k:'fr',lv:1,ic:'🤝',n:'เพื่อนซี้ทีมเดียวกัน',d:'เพื่อนซี้ดาเมจ +15%'});return o}
function brSynApply(B){if(!(B.n>1))return;B.syn=[[],[]];for(const s of [0,1]){const T=B.f.filter(f=>f.s===s),L=brSynList(T.map(f=>f.p));B.syn[s]=L;
  for(const y0 of L){const y=Object.assign({},y0,{k:{front:'tank',assn:'bers',mark:'dmg',sup:'heal',summ:'buff'}[y0.k]||y0.k}),a=y.lv===2;T.forEach(f=>{if(y.k==='blast'){f.bDmg=(f.bDmg||1)*(a?1.15:1.08);f.bUlt=(f.bUlt||1)*(a?1.2:1.1)}if(y.k==='tank'){f.mx=Math.round(f.mx*(a?1.3:1.15));f.hp=f.mx}if(y.k==='bers')f.bLs=Math.max(f.bLs||0,a?.15:.08);if(y.k==='heal')f.bRegen=(f.bRegen||0)+(a?2:1);if(y.k==='buff')f.bUlt=(f.bUlt||1)*(a?1.5:1.25);if(y.k==='dmg')f.bDmg=(f.bDmg||1)*(a?1.25:1.12);if(y.k==='bal'){f.synSh=100;if(!f.bench)f.sh=Math.min(300,f.sh+100)}if(y.k==='room'&&y.mem.includes(f.p.name)){const q=y.lv===2?1.2:1.1;f.bDmg=(f.bDmg||1)*q;f.mx=Math.round(f.mx*q);f.hp=f.mx}if(y.k==='team'&&y.mem.includes(f.p.name)){const T=y.T,x=Object.assign({},T.all||{},(T.per||{})[f.p.name]||{});if(x.dmg)f.bDmg=(f.bDmg||1)*x.dmg;if(x.hp){f.mx=Math.round(f.mx*x.hp);f.hp=f.mx}if(x.ult)f.bUlt=(f.bUlt||1)*x.ult;if(x.sh&&!f.bench)f.sh=Math.min(300,f.sh+x.sh)}if(y.k==='fr'&&BR_FRIEND.some(r=>r[0]===f.p.name||r[1]===f.p.name))f.bDmg=(f.bDmg||1)*1.15});
    if(y.k==='ctrl')B.f.filter(f=>f.s!==s).forEach(f=>f.synVul=(f.synVul||0)+(a?.15:.08));if(y.k==='trap')B.f.filter(f=>f.s!==s).forEach(f=>f.sp=(f.sp||1)*(a?.85:.92));if(y.k==='team'&&y.T.vul)B.f.filter(f=>f.s!==s).forEach(f=>f.synVul=(f.synVul||0)+y.T.vul)}}}
function brSynChips(ps){const L=brSynList(ps);return L.length?`<div class="syn-row">${L.map(y=>`<span class="syn-chip"><b>${y.ic} ${esc(y.n)}</b> ${esc(y.d)}</span>`).join('')}</div>`:'<div class="syn-row"><span class="syn-chip off">ยังไม่มีซินเนอร์จี · มีคลาสเดียวกัน 2 คนขึ้นไปเพื่อรับโบนัส</span></div>'}
function brTeamIntro(ids){const n=ids.length/2,P=ids.map(i=>RGP[i]);arRound.textContent='🗳️ VS';
  const card=(p,s)=>{const k=brKit(p);return `<div class="btc s${s}"><img src="${p.img}" alt=""><div><b>${esc(pkN(p))}</b><small class="t">${k.t} · ❤️ ${brHP(p)}</small><small>🗡️ ${k.wp.ic} ${esc(k.wp.n)} · <em>${window.brWkN?brWkN(k.wp):BR_WK[k.wp.k]}</em></small><small>✨ ${k.ab.ic} ${esc(k.ab.n)} · 💥 ${k.ul.ic} ${esc(k.ul.n)}</small></div></div>`};
  const tot=s=>P.slice(s*n,s*n+n).reduce((a,p)=>a+brHP(p),0),riv=!!brRivPairOf(ids.slice(0,n).map(i=>RGP[i].name),ids.slice(n).map(i=>RGP[i].name));
  simScr(`<p class="ar-h">${n}v${n} ปะทะทีม</p>
   <div class="btm"><div class="btm-h s0">🟡 ทีมเหลือง <small>❤️ ${tot(0)}</small></div>${brSynChips(P.slice(0,n))}${P.slice(0,n).map(p=>card(p,0)).join('')}
   <div class="brs-vs big" style="margin:6px 0">VS</div>
   <div class="btm-h s1">🔴 ทีมแดง <small>❤️ ${tot(1)}</small></div>${brSynChips(P.slice(n))}${P.slice(n).map(p=>card(p,1)).join('')}</div>
   ${riv?`<div class="rv-warn">⚠️ มีคู่ปรับอยู่คนละทีม! เจอกันเมื่อไหร่ ดาเมจ ×1.5 + ท่าคู่ปรับ</div>`:''}
   <p class="ar-sub" style="font-size:12px">สู้ทีละคนแบบ 1v1 · ใครตกรอบ คนถัดไปในทีมลงแทน (เรียงตามลำดับ) · ทีมที่เหลือคนสุดท้ายชนะ</p>
   ${window.MAN?`<div class="ac-btns" style="margin:6px 0 0">${MAN.introBtns()}</div>${MAN.introNote()}`:''}<div class="bv-act"><button class="ar-btn pri" data-v="go" style="justify-content:center">🥊 เริ่มปะทะ!</button>
   <div class="ar-row"><button class="ar-btn" data-v="flip" style="justify-content:center">⇄ สลับฝั่ง</button><button class="ar-btn" data-v="swap" style="justify-content:center">✏️ เปลี่ยนทีม</button><button class="ar-btn" data-v="rnd" style="justify-content:center">🎲</button></div></div>`);
  simWait().then(v=>{if(window.MAN&&MAN.introAct(v,()=>brTeamIntro(ids)))return;if(v==='go'){SER=null;return brFight(ids)}if(v==='flip')return brIntro(ids.slice(n).concat(ids.slice(0,n)));if(v==='rnd')return brIntro(brRnd(n));BR_N=n;brPick(ids.slice())})}
function brIntro(ids){if(ids.length>2)return brTeamIntro(ids);const P=ids.map(i=>RGP[i]),K=P.map(brKit);arRound.textContent='🗳️ VS';
  const row=(lab,f)=>`<div class="bvr"><div class="bvl">${lab}</div><div class="bvc s0">${f(K[0],0)}</div><div class="bvc s1">${f(K[1],1)}</div></div>`;
  simScr(`<div class="bv-head"><div class="bvp s0"><img src="${P[0].img}" alt=""><b>${esc(nm1(P[0].name))}</b><small>${K[0].t}</small></div><span class="brs-vs big">VS</span><div class="bvp s1"><img src="${P[1].img}" alt=""><b>${esc(nm1(P[1].name))}</b><small>${K[1].t}</small></div></div>
   <div class="ac-btns" style="margin:6px 0 0"><button data-v="spT" class="${SUP_ON?'on':''}">🤝 ซัพพอร์ต: ${SUP_ON?'เปิด':'ปิด'}</button>${window.MAN?MAN.introBtns():''}</div>${window.MAN?MAN.introNote():''}${SUP_ON?`<div class="ar-row" style="gap:6px;margin:6px 0">${supBtn(0,ids)}${supBtn(1,ids)}</div>`:''}
   <div class="bv-tab">
    ${row('❤️ HP',(k,i)=>`<b>${brHP(P[i])}</b>${k.sp&&k.sp!==1?` · 💨×${k.sp}`:''}`)}
    ${row('🗡️ อาวุธ',k=>`<b>${k.wp.ic} ${esc(k.wp.n)}</b><em>${window.brWkN?brWkN(k.wp):BR_WK[k.wp.k]}</em><small>${brWpD(k.wp)}</small>`)}
    ${row('✨ สกิล',k=>`<b>${k.ab.ic} ${esc(k.ab.n)}</b><em>ทุก ${k.ab.cd}s</em><small>${(k.ab.d||brED(k.ab.e))}</small>`)}
    ${(()=>{const r=brRivPairOf([P[0].name],[P[1].name]);if(!r)return '';const ab=i=>{const d=P[i].name===r[0]?r[2]:r[3];return d?`<b>${d.ic} ${esc(d.n)}</b><em>ทุก 7s</em><small>${brED(d.e)}</small>`:'<small>สกิลเร็วขึ้น 30% · แรงขึ้น 1.5 เท่า</small>'};return `<div class="bvr"><div class="bvl" style="background:#7f1d1d;color:#facc15">⚠️ คู่ปรับ! ดาเมจทั้งคู่ ×1.5 · ท่าคู่ปรับ</div><div class="bvc s0">${ab(0)}</div><div class="bvc s1">${ab(1)}</div></div>`})()}
    ${(()=>{const r=brFriendPairOf([P[0].name],[P[1].name]);if(!r)return '';const d=i=>{const x=P[i].name===r[0]?r[2]:r[3];return `<b>${x.ic} ${esc(x.n)}</b><small>${esc(x.d)}</small>`};return row('🤝 เพื่อนซี้',(k,i)=>d(i))})()}
    ${K.some(k=>k.splint)?row('🔷 พาสซีฟ',k=>k.splint?`<b>🦴 ใส่เฝือก</b><small>ใส่เฝือกตั้งแต่เริ่ม เดินช้าลง 20% จนกว่าจะใช้อัลติถอดเฝือก</small>`:'<small>—</small>'):''}
    ${K.some(k=>k.phase)?row('🔷 พาสซีฟ',k=>k.phase?`<b>🗿 3 เฟส</b><small>เลือดต่ำกว่า 66% PHASE 2: เร็วขึ้น ดาเมจ ×1.25 เรียกเพื่อนร่วมรุ่นจิ๋วแบบสุ่ม 2 คน (ตัวเล็ก ดาเมจเบา อยู่ 15 วินาที ใช้สกิลประจำตัวได้ 1 ครั้ง) · ต่ำกว่า 33% PHASE 3: ดาเมจ ×1.5 ไม่ติดสถานะ สกิลไวขึ้นเกือบเท่าตัว</small>`:'<small>—</small>'):''}
    ${K.some(k=>k.mirror)?row('🔷 พาสซีฟ',k=>k.mirror?`<b>🪞 ติดหล่อ</b><small>ทุก 10 วินาทีหยุดส่องกระจก 1 วินาที ได้โล่ 80 และลำแสงถัดไปคริ ×2</small><b>💕 แฟนคลับ</b><small>ทุกครั้งที่ทำให้ศัตรูงงหรือตาพร่า ได้แฟนคลับ 1 คนวนรอบตัว (สูงสุด 4) บังกระสุนให้คนละ 1 นัด</small>`:'<small>—</small>'):''}
    ${K.some(k=>k.chain)?row('🔷 พาสซีฟ',k=>k.chain?`<b>🗣️ เถียงไม่หยุด</b><small>ยิ่งสายเถียงติดศัตรูนานไม่หลุด ดาเมจทุกอย่างยิ่งแรง +40%/วินาที สูงสุด ×4 · หลุดแล้วนับใหม่</small>`:'<small>—</small>'):''}
    ${K.some(k=>k.fem)?row('🔷 พาสซีฟ',k=>k.fem?`<b>♀ female</b><small>เลือดต่ำกว่า 50% ครั้งแรก มีปล่อยลูกบอล ♀ 6 ลูกเดินไปมาทั่วสนามเอง ยิง 💅 ดาเมจเบาๆ · แต่ละลูกมี HP 100 ศัตรูยิงหรือชนทำลายได้</small>`:'<small>—</small>'):''}
    ${K.some(k=>k.rage)?row('🔷 พาสซีฟ',k=>k.rage?`<b>💢 ยิ่งเจ็บยิ่งวีน</b><small>ยิ่ง HP น้อยยิ่งแรง ดาเมจสูงสุด +${k.rage*100}% ตอนใกล้ตาย</small>`:'<small>—</small>'):''}
    ${K.some(k=>k.kami)?row('🔷 พิเศษ',k=>k.kami?`<b>💣 ระเบิดพลีชีพ</b><small>เลือดเหลือ 10% ชนศัตรูแล้วระเบิด ดาเมจ ${k.kami} · ตายพร้อมกันนับว่าชนะ</small>`:'<small>—</small>'):''}
    ${row('💥 อัลติ',k=>`<b>${k.ul.ic} ${esc(k.ul.n)}</b><small>${(k.ul.d||brED(k.ul.e))}</small>`)}
    ${SUP_ON&&[0,1].some(i=>{const x=SUP_SEL[i];return x!=null&&!ids.includes(x)&&supOk(x)})?row('🤝 ซัพพอร์ต',(k,i)=>{const x=SUP_SEL[i];if(x==null||ids.includes(x)||!supOk(x))return '<small>—</small>';const D=supOf(RGP[x]);return `<b>${D.ic} ${esc(D.n)}</b><em>${esc(nm1(RGP[x].name))} · ทุก ${D.cd}s</em><small>${esc(D.d)}</small>`}):''}
   </div>
   <p class="ar-sub" style="font-size:12px">🗺️ ${BR_MAP==='rnd'?'🎲 สุ่มแผนที่':BR_MAPS[BR_MAP].ic+' '+BR_MAPS[BR_MAP].n} · 🗳️ กล่องบัตรโผล่ให้แย่งบัฟ · หลัง 40 วินาทีดาเมจแรงขึ้นเรื่อยๆ · 150 วินาที ☠️ Sudden Death สนามหดตัว</p>
   <div class="bv-act"><button class="ar-btn pri" data-v="go" style="justify-content:center">🥊 เริ่มปะทะ!</button>
   <div class="ar-row"><button class="ar-btn" data-v="flip" style="justify-content:center">⇄ สลับฝั่ง</button><button class="ar-btn" data-v="swap" style="justify-content:center">✏️ เปลี่ยนคู่</button><button class="ar-btn" data-v="rnd" style="justify-content:center">🎲</button></div></div>`);
  simWait().then(v=>{if(window.MAN&&MAN.introAct(v,()=>brIntro(ids)))return;if(v==='spT'){SUP_ON=SUP_ON?0:1;try{localStorage.setItem('supOn',SUP_ON)}catch(e){}return brIntro(ids)}if(v==='sp0'||v==='sp1'){const sd=+v[2];return supPick(`🤝 ซัพพอร์ตฝั่ง${sd?'แดง':'เหลือง'}`,ids.concat(SUP_SEL[1-sd]!=null?[SUP_SEL[1-sd]]:[]),SUP_SEL[sd],i=>{SUP_SEL[sd]=i;supSave();brIntro(ids)})}if(v==='go'){SER=null;return brFight(ids)}if(v==='flip'){SUP_SEL=[SUP_SEL[1],SUP_SEL[0]];supSave();return brIntro([ids[1],ids[0]])}if(v==='rnd'){const r=brRnd(1);if(SUP_ON)supRnd(r);return brIntro(r)}BR_N=1;brPick(ids.slice())})}
/* ----- engine ----- */
let BR_W=360;const BR_SPD0=115,BR_RCD=1.4;let BR_SPEED=1;try{BR_SPEED=+localStorage.getItem('brSpd')||1}catch(e){}
function brF(p,s,ki=0,n=1){const f=brF0(p,s,ki,n);if(p.npc){const D=bossOf(p);if(D){f.bossD=D;f.bph=1;f.bpI=1;f.r=44}}return f}
function brF0(p,s,ki=0,n=1){const k=brKit(p),img=new Image();img.src=p.img;const a=Math.random()*Math.PI*2,sp=k.glitch?.6+Math.random()*1.2:(k.sp||1);
  return {p,k,img,s,bench:ki>0,x:s?BR_W*.75:BR_W*.25,y:BR_W*(.35+Math.random()*.3),vx:Math.cos(a),vy:Math.sin(a),r:k.glitch?20+Math.random()*20:30,sp,hp:brHP(p),mx:brHP(p),ult:0,abT:k.ab.cd*.6,wT:1,st:{},sh:0,dealt:0,taken:0,hist:[],histT:0,rev:0,orbCd:[0,0,0,0,0,0,0,0,0],auraA:0,trailT:0,w:k.wp.k==='glitch'?brGlitchW():k.wp,glT:6,wStack:0,teth:0}}
function brGlitchW(){const ks=Object.keys(BR_K).filter(n=>BR_K[n].wp.k!=='glitch'&&BR_K[n].wp.k!=='agent');return BR_K[rgPick(ks)].wp}
function brHP0(p){return Math.round((560+p.s[1]*90+p.s[2]*40+p.s[4]*20)/10)*10}
function brHP(p){return p.farmS?FM_HP:p.superS?KN_HP:(BR_HP[p.name]||brHP0(p))}
const SUP={
 ชาวนา:{ic:'🌾',n:'ปลูกข้าว',d:'ปลูกนาข้าว 6 แปลงทั่วสนาม 12 วิ · ฝ่ายเราเหยียบ ฟื้น 28 HP · ศัตรูเหยียบ ดาเมจ 20 + พิษ',cd:20,e:{sp_rice:[6,12,28,20]}},
 อัศวินทมิฬ:{ic:'🗡️',n:'อัศวินมาช่วย',d:'โล่ 120 และอัศวินเงา 2 ตนมาช่วย 8 วิ (ตีละ 15)',cd:20,e:{shield:120,sp_sum:[2,8,15,'🗡️']}},
 ภารุจ:{ic:'🦈',n:'ฉลามโผล่',d:'ปล่อยฉลามพุ่งใส่ศัตรู ดาเมจ 40 + กระเด็น',cd:14,e:{sp_shot:[1,40,'🦈',44,1]}},
 ศิวัจน์:{ic:'📱',n:'เมียโทรมา',d:'ฟื้น 12% และล้างสถานะแย่',cd:18,e:{healPct:.12,cleanse:1}},
 สิรภพ:{ic:'🤝',n:'ช่วยงาน',d:'โล่ 70 และสกิลพร้อมใช้ทันที',cd:18,e:{shield:70,sp_cd:1}},
 คุณานนท์:{ic:'🫡',n:'อยู่เป็น',d:'อมตะ 1.2 วิ และฟื้น 20',cd:21,e:{invuln:1.2,heal:20}},
 ปวีร์:{ic:'⚖️',n:'ตัดสินใหม่',d:'ศัตรูรับดาเมจ +25% 5 วิ',cd:12,e:{stare:[.25,5]}},
 ยศกร:{ic:'👬',n:'เรียกแก๊ง',d:'เพื่อน 2 คนมาช่วยรุม 8 วิ (ตีละ 8)',cd:14,e:{sp_sum:[2,8,8,'👬']}},
 จุฑาภัทร:{ic:'🦘',n:'กระโดดเหยียบ',d:'กระโดดลงใส่ศัตรู ดาเมจ 45 + สตัน 0.8 วิ',cd:29,e:{sp_lob:[1,45,'🦘'],freeze:.8}},
 พีรณัฐ:{ic:'🎖️',n:'แบบอย่าง',d:'ดาเมจ +25% 6 วิ',cd:10,e:{dmgUp:[1.25,6]}},
 พีรภาพ:{ic:'🧠',n:'จำท่าได้',d:'สะท้อนดาเมจ 2 วิ',cd:29,e:{reflect:2}},
 ปณิกต์:{ic:'⏰',n:'ทำ OT ให้',d:'ชาร์จ Ult +30',cd:12,e:{sp_ult:30}},
 พรหมพิริยะ:{ic:'💢',n:'วีนแทน',d:'วีนใส่ศัตรู ดาเมจ 28 + กระเด็น',cd:15,e:{nuke:28,knock:1}},
 กัญจน์:{ic:'🎭',n:'แล้วแต่อารมณ์',d:'สุ่ม: ฟื้น 15% / ดาเมจ +30% 5 วิ / ดาเมจใส่ศัตรู 60',cd:26,e:{sp_rand:[{healPct:.15},{dmgUp:[1.3,5]},{nuke:60}]}},
 ฐิรกร:{ic:'🕊️',n:'สันติภาพ',d:'ศัตรูดาเมจ −25% 5 วิ',cd:14,e:{sp_nerf:[.75,5]}},
 โชติพัฒน์:{ic:'💳',n:'บัตรพ่อ',d:'เสกกล่องบัฟ 2 กล่องข้างตัว',cd:21,e:{sp_drop:2}},
 ณดณ:{ic:'😎',n:'หล่อเบิกตา',d:'ศัตรูตาพร่า โจมตีไม่ได้ 2 วิ',cd:15,e:{charm:2}},
 พร้อม:{ic:'💪',n:'ฝึกโหด',d:'โล่ 80 และดาเมจ +15% 6 วิ',cd:16,e:{shield:80,dmgUp:[1.15,6]}},
 ภูมิพัฒน์:{ic:'🤍',n:'แสงขาว',d:'ฟื้น 60 และล้างสถานะแย่',cd:12,e:{heal:60,cleanse:1}},
 ภูมิ:{ic:'📄',n:'ส่งงานด่วน',d:'งานท่วมศัตรู ช้าลง 50% 3 วิ',cd:12,e:{slow:3}},
 รุ่งรดิศ:{ic:'🥋',n:'หมัดช่วย',d:'ปล่อยหมัด 5 ลูก ลูกละ 12',cd:15,e:{sp_shot:[5,12,'👊',22,0]}},
 วิศเวศ:{ic:'💡',n:'ไอเดียใหม่',d:'สกิลพร้อมใช้ทันที และ Ult +15',cd:16,e:{sp_cd:1,sp_ult:15}},
 อิทธิพัทธ์:{ic:'🛡️',n:'จริงจังแทน',d:'โล่ 100',cd:24,e:{shield:100}},
 ภูดิศ:{ic:'📻',n:'ประสานงาน',d:'ส่งคนมาช่วย 1 คน 10 วิ (ตีละ 12) และฟื้น 40',cd:19,e:{sp_sum:[1,10,12,'📻'],heal:40}},
 หฤษฎ์:{ic:'🫧',n:'โม้ใส่',d:'ศัตรูงง 2 วิ',cd:16,e:{confuse:2}},
 กันตพิชญ์:{ic:'🎸',n:'โซโล่เบส',d:'ดาเมจ 25 และศัตรูช้าลง 1.5 วิ',cd:12,e:{nuke:25,slow:1.5}},
 พชร:{ic:'🌑',n:'เงาซุ่ม',d:'ดาเมจ 15 + พิษ 8/วิ 4 วิ',cd:18,e:{nuke:15,poison:[8,4]}},
 บูรพา:{ic:'💣',n:'โยนระเบิด',d:'โยนระเบิดใส่ศัตรู ดาเมจ 70 (มีวงเตือน)',cd:12,e:{sp_lob:[1,70,'💣']}},
 ภูชิสส์กานต์:{ic:'🙏',n:'อธิษฐาน',d:'ฟื้น 14%',cd:26,e:{healPct:.14}},
 ปรินทร์:{ic:'⏪',n:'ย้อนเวลา',d:'ย้อน HP กลับไป 3 วิก่อน',cd:24,e:{rewind:3}},
 ภาสวุฒิ:{ic:'⚽',n:'ยิงจุดโทษ',d:'ยิงบอลใส่ศัตรู ดาเมจ 55 + กระเด็น',cd:16,e:{sp_shot:[1,55,'⚽',32,1]}},
 สิริกร:{ic:'💻',n:'แฮ็กระบบ',d:'สกิลศัตรูคูลดาวน์ +4 วิ และช้าลง 2 วิ',cd:14,e:{sp_hack:4,slow:2}},
 ปาลินธน์:{ic:'🎲',n:'โยนเหรียญ',d:'50%: ดาเมจใส่ศัตรู 70 · 50%: ไม่มีอะไรเกิดขึ้น',cd:25,e:{sp_rand:[{nuke:70},{}]}},
 นันทวัชร์:{ic:'🗣️',n:'เถียงแทน',d:'ศัตรูงง 1.5 วิ และรับดาเมจ +15% 4 วิ',cd:12,e:{confuse:1.5,stare:[.15,4]}},
 ศตายุ:{ic:'💸',n:'จ่ายให้',d:'เสกกล่องบัฟ 1 กล่อง และโล่ 40',cd:14,e:{sp_drop:1,shield:40}},
 บุญกัญจน์:{ic:'🃏',n:'จั่วไพ่',d:'สุ่ม: ฟื้น 90 / ดาเมจ 70 / ดาเมจ +40% 4 วิ / ศัตรูแข็ง 1.2 วิ',cd:19,e:{sp_rand:[{heal:90},{nuke:70},{dmgUp:[1.4,4]},{freeze:1.2}]}},
 ปณิธิ:{ic:'🐀',n:'ปล่อยหนู',d:'หนู 4 ตัวมาช่วยกัด 8 วิ',cd:30,e:{sp_rats:4}},
 ธีระวิศว์:{ic:'🎵',n:'ร้องเชียร์',d:'ดาเมจ +25% 6 วิ และฟื้น 30',cd:11,e:{dmgUp:[1.25,6],heal:30}},
 ปัณณธร:{ic:'🐠',n:'นีโม่!',d:'สุ่มอะไรก็ได้ (ดีบ้าง แปลกบ้าง)',cd:19,e:{sp_rand:[{heal:60},{nuke:50},{confuse:1.5},{shield:90},{dmgUp:[1.3,4]},{slow:2}]}},
 นที:{ic:'😂',n:'มุกเด็ด',d:'ศัตรูขำจนแข็ง 1.2 วิ',cd:12,e:{freeze:1.2}},
 ณัฐพล:{ic:'🗯️',n:'เหน่อใส่',d:'ศัตรูช้าลง 3 วิ และงง 1 วิ',cd:12,e:{slow:3,confuse:1}},
 กิตติธาดา:{ic:'💣',n:'กับระเบิด',d:'ระเบิด 3 ลูกรอบศัตรู ลูกละ 32',cd:24,e:{sp_lob:[3,32,'💣']}},
 ดุลยวัต:{ic:'📚',n:'ติวให้',d:'Ult +20 และดาเมจ +15% 5 วิ',cd:25,e:{sp_ult:20,dmgUp:[1.15,5]}},
 ศุภกฤต:{ic:'🧊',n:'หัวเย็น',d:'ล้างสถานะแย่ และฟื้น 50',cd:12,e:{cleanse:1,heal:50}},
 สมิทธิ์:{ic:'💌',n:'ส่งใจ',d:'จดหมายรัก 3 ฉบับ ฉบับละ 20 และศัตรูตาพร่า 1 วิ',cd:30,e:{sp_shot:[3,20,'💌',24,0],charm:1}},
 ทศธรรมรังสี:{ic:'🗿',n:'โครตช่วย',d:'โล่ 80 และฟื้น 8%',cd:18,e:{shield:80,healPct:.08}},
 ขจรศักดิ์:{ic:'🏐',n:'ตบลูกเดียว',d:'ตบวอลเลย์ใส่ศัตรู ดาเมจ 70 + กระเด็น',cd:22,e:{sp_shot:[1,70,'🏐',30,1]}},
 รัญชน์:{ic:'📸',n:'Hotfix',d:'ศัตรูดาเมจ −20% 6 วิ และโล่ 80',cd:24,e:{sp_nerf:[.8,6],shield:80}},
 สรวิชญ์:{ic:'📚',n:'ชีทสรุป',d:'ดาเมจ 30 และศัตรูรับดาเมจ +10% 4 วิ',cd:19,e:{nuke:30,stare:[.1,4]}},
 ธิติพงศ์:{ic:'🛏️',n:'เข็นเตียงช่วย',d:'เข็นเตียงชนศัตรู 40 + กระเด็น และฟื้น 50',cd:19,e:{sp_shot:[1,40,'🛏️',34,1],heal:50}},
 ภคณจิตต์:{ic:'🌀',n:'Let it Rip',d:'เบย์เบลด 3 ลูกมาช่วย 8 วิ (ชนละ 7)',cd:30,e:{sp_sum:[3,8,7,'🌀']}},
 ชัยวัฒน์:{ic:'🩺',n:'ผ่าตัดฉุกเฉิน',d:'ฟื้น 15%',cd:20,e:{healPct:.15}}};

let SUP_CD=15,SUP_SEL=[null,null],SUP_ON=1;try{const v=localStorage.getItem('supOn');if(v!=null)SUP_ON=+v}catch(e){}
function supRnd(ids){const pool=draftPool().filter(p=>supOf(p)&&!ids.includes(p.i)).map(p=>p.i);const a=pool.length?rgPick(pool):null,rest=pool.filter(i=>i!==a);SUP_SEL=[a,rest.length?rgPick(rest):null];supSave()}
try{SUP_SEL=JSON.parse(localStorage.getItem('supSel')||'[null,null]')}catch(e){}
let TR_TAG=0;try{TR_TAG=+localStorage.getItem('trTag')||0}catch(e){}
const supOf=p=>p&&SUP[nm1(p.name)];
function supSave(){try{localStorage.setItem('supSel',JSON.stringify(SUP_SEL))}catch(e){}}
function supOk(i){if(i==null)return false;const p=RGP[i];if(!p||!supOf(p))return false;if(p.secret){try{return secUnlocked().includes(p.name)}catch(e){return false}}return true}
function trSupFor(ids){return TR&&TR.sp?[TR.sp[ids[0]]??null,TR.sp[ids[1]]??null]:null}
function brSupInit(B,ids){B.sup=[0,1].map(s=>{const i=ids&&ids[s];if(i==null)return null;const p=RGP[i],D=supOf(p);if(!D||B.f.some(f=>f.p.i===i))return null;let img=null;if(!B.sim){img=new Image();img.src=p.img}return {i,p,D,t:0,cd:D.cd,an:0,img}})}
function brSupApply(f,e){const B=BR,g=brFoe(f),std={};for(const k in e){const v=e[k];switch(k){
  case'sp_shot':{if(!g)break;const a=brAng(f);for(let j=0;j<v[0];j++)brShot(f,a+(j-(v[0]-1)/2)*.15,v[1],{ic:v[2],w:{size:v[3],spd:300,ic:v[2],fx:v[4]?{knock:1}:null}});break}
  case'sp_lob':if(g)for(let j=0;j<v[0];j++)B.lobs.push({o:f,w:{ic:v[2]},x:Math.max(30,Math.min(BR_W-30,g.x+(v[0]>1?(Math.random()-.5)*80:0))),y:Math.max(30,Math.min(BR_W-30,g.y+(v[0]>1?(Math.random()-.5)*80:0))),t:.8+j*.2,r:40,dd:v[1]});break;
  case'sp_sum':for(let j=0;j<v[0];j++){const a=Math.random()*6.28;B.mins.push({o:f,x:f.x,y:f.y,vx:Math.cos(a),vy:Math.sin(a),t:v[1],d:v[2],cd:0,ic:v[3]})}break;
  case'sp_rats':brRatAdd(f,v,1,8);break;
  case'sp_rice':{B.rice=B.rice||[];const cl=q=>Math.max(30,Math.min(BR_W-30,q));for(let j=0;j<v[0];j++){const near=j<2,a=Math.random()*6.28,d=near?50+Math.random()*30:0;B.rice.push({s:f.s,o:f,x:near?cl(f.x+Math.cos(a)*d):cl(30+Math.random()*(BR_W-60)),y:near?cl(f.y+Math.sin(a)*d):cl(30+Math.random()*(BR_W-60)),t:v[1],hl:v[2],dm:v[3],g:0})}if(!B.sim)brBan('🌾 ปลูกข้าว! เหยียบเพื่อเก็บเกี่ยว','#bef264');break}
  case'sp_cd':f.abT=0;break;
  case'sp_ult':f.ult=Math.min(100,(f.ult||0)+v);break;
  case'sp_nerf':if(g){g.nrfT=B.time+v[1];g.nrfM=v[0];brPop(g.x,g.y-g.r-20,'⬇️ nerfed','#fca5a5',14)}break;
  case'sp_drop':for(let j=0;j<v;j++)B.pu.push({x:Math.max(30,Math.min(BR_W-30,f.x+(Math.random()-.5)*120)),y:Math.max(30,Math.min(BR_W-30,f.y+(Math.random()-.5)*120)),k:rgPick(['heal','dmg','ult','shield','speed'])});break;
  case'sp_hack':if(g){g.abT=(g.abT||0)+v;brPop(g.x,g.y-g.r-20,'💻 hacked','#93c5fd',14)}break;
  case'sp_rand':brSupApply(f,rgPick(v));break;
  default:std[k]=v}}if(Object.keys(std).length)brEff(f,std,1)}
function brSupStep(B,dt){if(B.rice&&B.rice.length&&!B.over){B.rice=B.rice.filter(r=>{r.t-=dt;r.g=Math.min(1,r.g+dt*2);if(r.g<1)return r.t>0;const f=B.f.find(f=>f.hp>0&&!f.bench&&!f.off&&Math.hypot(f.x-r.x,f.y-r.y)<f.r+16);if(f){if(f.s===r.s){brHeal(f,r.hl);brPop(r.x,r.y-18,'🌾 +'+r.hl,'#bef264',15)}else{const own=B.f.find(q=>q.s===r.s&&q.hp>0)||r.o;brDmg(own,f,r.dm,'ult',{noUlt:1});if(!f.st.inv)f.st.poi=[6,4];brPop(r.x,r.y-18,'🌾🤢','#a3e635',16)}return false}return r.t>0})}if(!B.sup)return;B.sup.forEach((S,s)=>{if(!S)return;if(S.an>0)S.an-=dt;const al=B.f.find(f=>f.s===s&&f.hp>0&&!f.bench&&!f.off);if(!al||B.over||(B.ts&&B.ts.o.s!==s))return;S.t+=dt;if(B.man&&s===0&&S.t>=S.cd&&!(B.mIn.sup>0)){S.t=S.cd;return}if(S.t>=S.cd){if(B.man&&s===0)B.mIn.sup=0;if(!B.sim&&O.supFrz!==false){if(!B.supFrz){B.supFrz={s,S,al,t:0,dur:1.2};S.an=2;S.sp=null;snd('sparkle')}S.t=S.cd;return}S.t=0;S.n=(S.n||0)+1;S.an=2;S.sp=null;brSupApply(al,S.D.e);snd('sparkle')}})}
function brRiceDraw(x,B){(B.rice||[]).forEach(r=>{x.save();const a=Math.min(1,r.t/1.5)*(r.t<1.5?.5+.5*Math.sin(B.time*16):1);x.globalAlpha=Math.max(.15,a);x.fillStyle=r.s?'rgba(127,29,29,.35)':'rgba(101,163,13,.35)';x.strokeStyle=r.s?'rgba(248,113,113,.7)':'rgba(190,242,100,.8)';x.lineWidth=2;x.beginPath();x.ellipse(r.x,r.y+6,18,9,0,0,6.28);x.fill();x.stroke();x.font=`${Math.round(10+12*r.g)}px sans-serif`;x.textAlign='center';x.textBaseline='bottom';x.fillText('🌾',r.x,r.y+8);x.restore()})}
function brSupDraw(x,B,VW){if(!B.sup)return;if(B.supFrz){const Z=B.supFrz,q=Math.min(1,Z.t/.25,(Z.dur-Z.t)/.3);x.save();x.globalAlpha=Math.max(0,q);x.fillStyle='rgba(10,5,20,.35)';x.fillRect(0,0,VW,VW);const g=x.createLinearGradient(Z.s?VW:0,0,Z.s?VW-90:90,0);g.addColorStop(0,Z.s?'rgba(248,113,113,.45)':'rgba(250,204,21,.45)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,VW,VW);x.restore()}B.sup.forEach((S,s)=>{if(!S)return;
  if(S.ui){const fr=S.an>0?1:S.t/S.cd;S.ui.bar.style.width=(fr*100).toFixed(1)+'%';const tx=S.an>0?'⚡ กำลังช่วย…':`${S.D.ic} ${S.D.n} · ${Math.ceil(S.cd-S.t)}s`;if(S.ui.tx.textContent!==tx)S.ui.tx.textContent=tx;S.ui.el.classList.toggle('go',S.an>0)}
  if(!(S.an>0))return;const T=2-S.an,W=VW*.22,H=W*1.3,m=10,inA=Math.min(1,T/.3),out=T>1.6?Math.min(1,(T-1.6)/.4):0,ox=(s?1:-1)*(W+m+10)*out*out,X=(s?VW-m-W:m)+ox,Y=m+34;
  x.save();x.globalAlpha=inA*(1-out);const col=s?'#f87171':'#facc15';
  x.fillStyle='rgba(0,0,0,.55)';x.fillRect(X-3,Y-3,W+6,H+6);
  x.save();x.beginPath();x.rect(X,Y,W,H);x.clip();if(S.img&&S.img.complete&&S.img.naturalWidth){const iw=S.img.naturalWidth,ih=S.img.naturalHeight,r=W/H;let sw=iw,sh=iw/r;if(sh>ih){sh=ih;sw=ih*r}x.drawImage(S.img,(iw-sw)/2,0,sw,sh,X,Y,W,H)}else{x.fillStyle='#64748b';x.fillRect(X,Y,W,H)}
  const gr=x.createLinearGradient(0,Y+H*.55,0,Y+H);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.8)');x.fillStyle=gr;x.fillRect(X,Y,W,H);x.restore();
  x.strokeStyle=col;x.lineWidth=3;x.strokeRect(X,Y,W,H);
  x.textAlign='center';x.textBaseline='middle';x.font='bold 11px sans-serif';x.lineWidth=3;x.strokeStyle='rgba(0,0,0,.8)';const nm=`${S.D.ic} ${S.D.n}!`;x.strokeText(nm,X+W/2,Y+H-12);x.fillStyle='#fff';x.fillText(nm,X+W/2,Y+H-12);
  x.font='bold 10px sans-serif';x.fillStyle=col;x.strokeText(nm1(S.p.name),X+W/2,Y+H-26);x.fillText(nm1(S.p.name),X+W/2,Y+H-26);
  if(!S.sp){S.sp=[];for(let k=0;k<12;k++)S.sp.push({a:Math.random()*6.28,r:.45+Math.random()*.4,ph:Math.random()*6.28,z:10+Math.random()*10})}
  if(T>.15&&T<1.7){S.sp.forEach(q=>{const tw=.5+.5*Math.sin(B.time*9+q.ph);x.globalAlpha=inA*(1-out)*tw;x.font=`${q.z}px sans-serif`;x.fillText('✨',X+W/2+Math.cos(q.a+T*.6)*W*q.r,Y+H/2+Math.sin(q.a+T*.6)*H*q.r)})}
  x.restore()})}
function brSupHud(B,hudEl){if(!B.sup)return;const cols=hudEl.querySelectorAll('.bh-col');B.sup.forEach((S,s)=>{if(!S||!cols[s])return;const d=document.createElement('div');d.className=`bh-sup s${s}`;d.innerHTML=`<img src="${S.p.img}" alt=""><span class="bs-ic">${S.D.ic}</span><div class="bs-i"><small class="bs-t"></small><div class="bs-bar"><i></i></div></div>`;cols[s].appendChild(d);S.ui={el:d,bar:d.querySelector('.bs-bar i'),tx:d.querySelector('.bs-t')}})}
function supPick(title,excl,cur,cb){arRound.textContent='🤝 Tag Team';const pool=draftPool().filter(p=>!excl.includes(p.i)&&supOf(p));
  simScr(`<p class="ar-h">${title}</p><p class="ar-sub">ซัพพอร์ตไม่ลงสนาม แต่ชาร์จสกิลช่วยเป็นระยะ (10–30 วินาที ต่างกันตามคน) · ไม่บังคับ</p>
   <button class="ar-btn ${cur==null?'pri':''}" data-v="none" style="justify-content:center">🚫 ไม่ใช้ซัพพอร์ต</button>
   ${pkBar()}<div class="sim-pick">${pool.map(p=>{const D=supOf(p);return `<button class="sp ${cur===p.i?'on s0':''}" style="position:relative" data-v="${p.i}" ${pkAttrs(p)}>${pkRole(p)}<span class="sup-cd">⏳${D.cd}s</span><img src="${p.img}" alt=""><b>${esc(pkN(p))}</b><small>${D.ic} ${esc(D.n)}</small></button>`}).join('')}</div>`);pkWire(arBody);
  simWait().then(v=>cb(v==='none'?null:+v))}
function supBtn(side,ids){const i=SUP_SEL[side],ok=i!=null&&!ids.includes(i)&&supOk(i),p=ok?RGP[i]:null,D=p&&supOf(p);return `<button class="ar-btn" data-v="sp${side}" style="justify-content:center;flex:1;font-size:13px">${p?`<img src="${p.img}" alt="" style="width:22px;height:22px;border-radius:50%;object-fit:cover;margin-right:4px">${esc(pkN(p))} · ${D.ic} ${esc(D.n)}`:'＋ ซัพพอร์ต'}</button>`}
/* ---------- 🏅 achievements + super secret ---------- */

function achGet(k,d){try{return JSON.parse(localStorage.getItem(k)||'null')??d}catch(e){return d}}
function achSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function achSt(){return achGet('achStat',{})}
function achInc(k,n=1){const s=achSt();s[k]=(s[k]||0)+n;achSet('achStat',s)}
function achMax(k,v){const s=achSt();if(v>(s[k]||0)){s[k]=v;achSet('achStat',s)}}
function achHit(k){if(BR&&BR.sim)return;const s=achSt();if(!s[k]){s[k]=1;achSet('achStat',s);setTimeout(achCheck,0)}}
function secNat(){return achGet('secNat',[])}
function freeLk(){const n=Date.now();try{const v=localStorage.getItem('lkF');if(v==='1')return true;if(v==='0')return false}catch(e){}return n>=Date.parse('2026-11-24T00:00:00+07:00')&&n<Date.parse('2026-11-25T00:00:00+07:00')}
function freeOn(){const n=Date.now();return (n>=Date.parse('2026-11-23T00:00:00+07:00')&&n<=Date.parse('2026-11-23T23:59:59+07:00'))||freeLk()}
function superOn(){return !!achGet('achRev',0)}
function farmOn(){return !!achGet('achFarm',0)}
function agentOn(){return !!achGet('achAgent',0)}function docOn(){return !!achGet('achDoc',0)}function cxOn(){return !!achGet('achCx3',0)}const AG_N=30;
function achTD(){const t=achGet('tdSave',{})||{};return {clr:Object.keys(t.clr||{}).filter(k=>t.clr[k]).length,best:Math.max(0,...Object.values(t.best||{}).map(Number).filter(x=>!isNaN(x)))}}
function achDaily(){try{return Object.keys(localStorage).some(k=>k.startsWith('daily:')&&(JSON.parse(localStorage.getItem(k)||'{}')||{}).kill)}catch(e){return false}}
const ACH=[
 ['br1','⚔️','ปะทะครั้งแรก','ดู Brawl จบ 1 แมตช์',S=>[S.brN||0,1]],
 ['br25','⚔️','แฟนพันธุ์แท้','ดู Brawl จบ 25 แมตช์',S=>[S.brN||0,25]],
 ['br100','🗳️','กรรมการประจำสนาม','ดู Brawl จบ 100 แมตช์',S=>[S.brN||0,100]],
 ['br3','👥','สงครามทีม','จบแมตช์ 3v3',S=>[S.br3||0,1]],
 ['riv','⚠️','คู่ปรับเจอกัน','แมตช์ที่มีคู่ปรับปะทะกัน',S=>[S.riv||0,1]],
 ['clutch','💓','เส้นยาแดง','ชนะโดยเหลือ HP ไม่เกิน 5%',S=>[S.clutch||0,1]],
 ['sd','☠️','Sudden Death','สู้ลากยาวจนสนามหด',S=>[S.sd||0,1]],
 ['x4','⏩','ดูสปีด','ดูแมตช์จนจบที่ความเร็ว ×4',S=>[S.x4||0,1]],
 ['sup1','🤝','Tag Team','ซัพพอร์ตออกช่วยครั้งแรก',S=>[S.sup1||0,1]],
 ['sup5','🤝','ซัพพอร์ตตัวจริง','ซัพพอร์ตออก 5 ครั้งในแมตช์เดียว',S=>[S.sup5||0,1]],
 ['rush','👑','ล้มบอสครบ','ผ่าน Boss Rush ครบ 5 ตัว',()=>[(typeof rushBest==='function'&&rushBest()>5)?1:0,1]],
 ['daily','🗓️','ปราบบอสประจำวัน','ล้มบอส Daily Challenge ได้',()=>[achDaily()?1:0,1]],
 ['tour','🏆','แชมป์','ดูทัวร์นาเมนต์จนได้แชมป์',S=>[S.tour||0,1]],
 ['tour16','🏆','แชมป์ 16 คน','จบทัวร์นาเมนต์ 16 คน',S=>[S.tour16||0,1]],
 ['sv5','🧟','รอด 5 นาที','Survival รอดได้ 5:00',()=>[Math.min(300,(svBest()||{}).t||0),300]],
 ['sv10','🧟','รอด 10 นาที','Survival รอดได้ 10:00',()=>[Math.min(600,(svBest()||{}).t||0),600]],
 ['sv15','🧟','อมตะ','Survival รอดได้ 15:00',()=>[Math.min(900,(svBest()||{}).t||0),900]],
 ['evo','⭐','วิวัฒนาการ','Survival: วิวัฒนาการอาวุธ',S=>[S.evo||0,1]],
 ['td1','🏯','ป้องกันหอสำเร็จ','Attack on Thos: เคลียร์ 1 แมพ',()=>[Math.min(1,achTD().clr),1]],
 ['td10','🏯','จอมทัพ','Attack on Thos: เคลียร์ครบ 10 แมพ',()=>[achTD().clr,10]],
 ['tdE','♾️','Endless','Attack on Thos: ถึงเวฟ 50',()=>[Math.min(50,achTD().best),50]],
 ['rg','🎒','จบการเดินทาง','จบ Roguelite',()=>[(rgBest()||{}).won?1:0,1]],
 ['tw','🗼','ยอดหอคอย','Tower ถึงชั้น 20',()=>[Math.min(20,towerBest()),20]],
 ['ac','🧩','Auto ครบรอบ','Auto Battle ชนะครบ 20 รอบ',()=>[Math.min(20,acBest()),20]],
 ['hw','📅','เกรด A','Hell Week ได้เกรด A',()=>[Object.values(achGet('hwBest',{})||{}).includes('A')?1:0,1]],
 ['dm','🏢','หัวหน้าหอดีเด่น','Dorm Manager ได้ 70 คะแนนขึ้นไป',()=>[Math.min(70,+(achGet('dmBest',0)||0)),70]],
 ['sec10','🕵️','นักสืบ','ปลดล็อกตัวลับ 10 คน (ไม่นับโค้ด)',()=>[Math.min(10,secNat().length),10]],
 ['sec20','🕵️','สายลับ','ปลดล็อกตัวลับ 20 คน (ไม่นับโค้ด) · ปิดแล้ว',()=>[0,1],1],
 ['secA','🕵️','ลับที่สุด','ปลดล็อกตัวลับครบทุกคน (ไม่นับโค้ด) · ปิดแล้ว',()=>[0,1],1],
 ['my','🎨','ผู้สร้าง','สร้างตัวละครของตัวเอง',S=>[S.my||0,1]],
 ['cx','📖','นักอ่าน','เปิด Codex',S=>[S.cx||0,1]],
 ['fbHat','⚽','แฮตทริก','ยิง 3 ประตูในแมตช์ Candidate Cup เดียว',S=>[S.fbHat?1:0,1]],
 ['fbCS','🧤','คลีนชีต','ชนะ Candidate Cup โดยไม่เสียประตู',S=>[S.fbCS?1:0,1]],
 ['bf1','👹','ปราบบอสร่างแรก','ล้มร่างบอสได้ 1 ตัว',()=>[Math.min(1,Object.keys(bossBeat()).length),1]],
 ['bf10','👹','ปราบบอสครบ 10 ร่าง','ล้มร่างบอสครบทุกตัว',()=>[Object.keys(bossBeat()).length,10]],
 ['pm6','📄','งานล้นมือ','❓ ซ่อน · ภูมิ: คอมโบเอกสาร ×6',S=>[S.pm6||0,1],1],
 ['tsko','⏸️','หยุดเวลาแล้วจบ','❓ ซ่อน · KO ศัตรูตอนเวลาเดินต่อ',S=>[S.tsko||0,1],1],
 ['boom','💣','บึ้มทั้งแมพ','❓ ซ่อน · บูรพาระเบิดเต็มฟิวส์',S=>[S.boom||0,1],1],
 ['rat','🐀','ราชาหนูตัวจริง','❓ ซ่อน · ปณิธิมีหนู 8 ตัวพร้อมกัน',S=>[S.rat||0,1],1]];
function achState(){const S=achSt(),done=achGet('ach',{});return ACH.map(([id,ic,n,d,f,hid])=>{let v=[0,1];try{v=f(S)}catch(e){}const ok=!!done[id]||v[0]>=v[1];return {id,ic,n,d,hid,ok,p:Math.min(v[0],v[1]),m:v[1]}})}
function achCheck(quiet){const done=achGet('ach',{}),L=achState();let nw=[];L.forEach(a=>{if(a.ok&&!done[a.id]){done[a.id]=Date.now();nw.push(a)}});if(nw.length){achSet('ach',done);if(!quiet)nw.slice(0,3).forEach((a,k)=>setTimeout(()=>{try{uiToast(`🏅 ${a.ic} ${a.n}`)}catch(e){}},k*2200))}achBadge();if(L.filter(a=>a.ok||done[a.id]).length>=FARM_N&&!farmOn()){achSet('achFarm',1);setTimeout(()=>superReveal(FARM),nw.length?2500:300)}if(L.filter(a=>a.ok||done[a.id]).length>=AG_N&&!agentOn()){achSet('achAgent',1);setTimeout(()=>superReveal(AGENT),nw.length?4500:2300)}if(L.every(a=>a.ok||done[a.id])&&!superOn()){achSet('achRev',1);setTimeout(()=>superReveal(SUPER),nw.length?4500:600)}}
function achBadge(){const b=document.getElementById('achBtn');if(!b)return;const L=achState();b.textContent=`🏅 ${L.filter(a=>a.ok).length}/${L.length}`}
function brKnightAura(x,f){const t=BR.time,R=f.r*(f.st.grow?1.5:1);x.save();const p=.5+.5*Math.sin(t*3),g=x.createRadialGradient(f.x,f.y,R*.9,f.x,f.y,R+26+8*p);g.addColorStop(0,'rgba(20,0,40,.75)');g.addColorStop(.5,'rgba(88,28,135,.35)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(f.x,f.y,R+26+8*p,0,6.28);x.fill();
  for(let k=0;k<7;k++){const a=t*(k%2?1.6:-1.2)+k*0.9,rr=R+8+6*Math.sin(t*4+k),wx=f.x+Math.cos(a)*rr,wy=f.y+Math.sin(a)*rr-((t*30+k*13)%22);x.globalAlpha=.35+.35*Math.sin(t*5+k);x.fillStyle=k%3?'#0b0414':'#6d28d9';x.beginPath();x.arc(wx,wy,4+2*Math.sin(t*6+k),0,6.28);x.fill()}
  x.globalAlpha=.9;x.strokeStyle=`rgba(167,139,250,${.4+.3*p})`;x.lineWidth=2;x.setLineDash([6,8]);x.lineDashOffset=-t*30;x.beginPath();x.arc(f.x,f.y,R+6,0,6.28);x.stroke();x.setLineDash([]);x.restore()}
function brDocAura(x,f){const t=BR.time,R=f.r*(f.st.grow?1.5:1),p=.5+.5*Math.sin(t*3);x.save();x.strokeStyle=`rgba(96,165,250,${.5+.4*p})`;x.lineWidth=3;x.beginPath();x.arc(f.x,f.y,R+8,0,6.28);x.stroke();x.fillStyle='rgba(219,234,254,.9)';for(let k=0;k<3;k++){const a=t*1.2+k*2.09,cx=f.x+Math.cos(a)*(R+14),cy=f.y+Math.sin(a)*(R+14);x.fillRect(cx-5,cy-1.5,10,3);x.fillRect(cx-1.5,cy-5,3,10)}x.font='13px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(f.jUT>BR.time?JOHN_J[f.jUlt].ic:'🍆',f.x+R*.75,f.y-R*.85);if(f.jUT>BR.time){x.fillStyle='rgba(255,255,255,.85)';x.fillRect(f.x-R,f.y+R+10,2*R*Math.max(0,(f.jUT-BR.time)/8),3)}x.restore()}
let DUL_BD=10,DUL_DG=.22,DUL_MK=1.15;
function dulEn(f){if(f.en==null){f.en=100;f.enMx=100}}
function dulIn(src,tgt,d,kind){const B=BR;
 if(tgt.k.dulP&&src.dulMk&&src.dulMk.o===tgt&&src.dulMk.t>B.time&&kind!=='dot'&&kind!=='self'&&Math.random()<DUL_DG){brPop(tgt.x,tgt.y-tgt.r,'📝 หลบ','#e5e7eb',13);return 0}
 if(src.k.dulP){dulEn(src);if(tgt.dulMk&&tgt.dulMk.o===src&&tgt.dulMk.t>B.time)d*=DUL_MK;if(kind==='wp'){const on=src.dulUT>B.time;src.en=Math.min(src.enMx,src.en+(on?6:3))}}return d}
function dulStep(f,dt){const B=BR;dulEn(f);const on=f.dulUT>B.time;f.en=Math.min(f.enMx,f.en+(on?12:4)*dt);
 if(f.dulUT&&!on&&f.dulEndD!==f.dulUT){f.dulEndD=f.dulUT;f.enMx=100;f.en=Math.min(f.en,100);f.st.slow=Math.max(f.st.slow||0,2);brPop(f.x,f.y-f.r-26,'😵 หมดแรง','#a1a1aa',14)}
 f.dulMT=(f.dulMT??2)-dt;if(f.dulMT<=0){f.dulMT=8;const g=brFoe(f);if(g&&g.hp>0&&!g.bench){g.dulMk={o:f,t:B.time+5};B.beams.push({x1:f.x,y1:f.y,x2:g.x,y2:g.y,col:'#fef3c7',life:.15,wd:2});brPop(g.x,g.y-g.r-22,'📝 สรุปชีท!','#fde68a',14)}}
 const need=on?(f.dulUT-B.time<1?20:150):60;if(f.abT<=.05&&f.en<need&&!f.focus&&!f.kbm)f.abT=.1}
function dulSkill(f){const B=BR;dulEn(f);let n=Math.floor(f.en/10);if(n<2){const miss=20-f.en;f.hp=Math.max(1,f.hp-Math.round(miss*2));brPop(f.x,f.y-f.r,'-'+Math.round(miss*2)+' 🥱','#fca5a5',15);n=2}f.en=0;
 const E=BR.f.filter(e=>e.s!==f.s&&e.hp>0&&!e.bench&&!e.off);const mk=E.find(e=>e.dulMk&&e.dulMk.o===f&&e.dulMk.t>B.time)||brFoe(f);if(!mk)return;const a0=Math.atan2(mk.y-f.y,mk.x-f.x);
 for(let j=0;j<n;j++){const a=a0+(j-(n-1)/2)*.09;B.pj.push({o:f,x:f.x,y:f.y,vx:Math.cos(a)*300,vy:Math.sin(a)*300,sp:300,d:DUL_BD,ic:'📚',b:0,life:3,hom:1,sz:16,hit:0})}
 brPop(f.x,f.y-f.r-46,`⏰ ${n} เล่ม!`,'#fde68a',16)}
function dulUlt(f){const B=BR;dulEn(f);f.enMx=200;f.en=Math.min(200,f.en+100);f.dulUT=B.time+8;f.dulEndD=null;brBan(`☕ ${nm1(f.p.name)} · โหมดโหมงาน! พลังงาน 200 · ฟื้นพลัง ×3`,'#fde68a')}
function dulDraw(x,f){if(f.en==null)return;const R=f.r*(f.st.grow?1.5:1),w=2*R+8,y=f.y+R+8,on=f.dulUT>BR.time;x.save();x.fillStyle='rgba(0,0,0,.55)';x.fillRect(f.x-w/2,y,w,5);x.fillStyle=on?'#f59e0b':'#38bdf8';x.fillRect(f.x-w/2,y,w*Math.min(1,f.en/100),5);if(f.en>100){x.fillStyle='#fde047';x.fillRect(f.x-w/2,y,w*(f.en-100)/100,5)}x.font='10px sans-serif';x.textAlign='center';x.textBaseline='top';x.fillStyle='#fff';x.fillText((on?'☕':'🔋')+Math.floor(f.en),f.x,y+6);x.restore()}
const JOHN_J={doc:{ic:'🩺',n:'หมอ',d:'ฟื้น 45% + 3%/วิ'},astro:{ic:'🚀',n:'นักบินอวกาศ',d:'อุกกาบาต 100 · เร็ว +40% · ไม่ติดสถานะ · ลงจอดอุกกาบาตอีก 100'},gamer:{ic:'🎮',n:'เกมเมอร์',d:'ตีแรง ×1.8 · คริ +30% · ทุกครั้งนับเป็นแอบหลัง'},biz:{ic:'💼',n:'นักธุรกิจ',d:'ซื้อโล่ 200 + จ้างบอดี้การ์ด 3 คน'},actor:{ic:'🎭',n:'นักแสดง',d:'แกล้งตาย ล่องหน 3 วิ ฟื้น 20% · ตีถัดไป ×4'},teach:{ic:'📚',n:'ครู',d:'สอนจนศัตรูหลับ 3 วิ · ดาเมจ 50 · ใช้สกิลไม่ได้ 5 วิ'}};
let JOHN_BK=1.7;
function johnIn(src,tgt,d,kind){const B=BR,gm=src.jUlt==='gamer'&&src.jUT>B.time;if(kind!=='wp'&&kind!=='hit')return d;
 const vx=tgt.fvx??tgt.vx??0,vy=tgt.fvy??tgt.vy??0,dx=src.x-tgt.x,dy=src.y-tgt.y,dot=(dx*vx+dy*vy)/((Math.hypot(vx,vy)||1)*(Math.hypot(dx,dy)||1));
 if(kind==='wp'){if(dot<-.2||gm){d*=JOHN_BK;if(!(src.jPop>B.time)){src.jPop=B.time+.6;brPop(tgt.x,tgt.y-tgt.r-24,'🍆 แอบหลัง!','#d8b4fe',15)}}if(gm){d*=1.8;if(Math.random()<.3)d*=2}if(src.jNext){src.jNext=0;d*=4;brPop(tgt.x,tgt.y-tgt.r-36,'🎭 ×4!','#fde68a',20)}}return d}
function johnStep(f,dt){const B=BR,on=f.jUT>B.time;
 if(f.jCcT>B.time||(on&&f.jUlt==='astro'))BR_CC.forEach(k=>delete f.st[k]);
 if(on&&f.jUlt==='doc'){f.jRg=(f.jRg||0)+f.mx*.03*dt;if(f.jRg>=4){brHeal(f,f.jRg);f.jRg=0}}
 if(f.jUlt&&!on&&f.jEnd!==f.jUT){f.jEnd=f.jUT;if(f.pMv0!=null){f.pMv=f.pMv0;f.pMv0=null}if(f.jUlt==='astro'){const g=brFoe(f);if(g&&g.hp>0){B.booms.push({x:g.x,y:g.y,r:70,life:.5});B.shake=.4;brDmg(f,g,100,'ult');brPop(g.x,g.y-g.r-20,'☄️','#fdba74',24)}}}
 f.jAi=(f.jAi||0)-dt;if(f.jAi<=0){f.jAi=1.1;const g=brFoe(f);if(g&&g.hp>0&&!f.st.frz){const dx=f.x-g.x,dy=f.y-g.y,dd=Math.hypot(dx,dy)||1,gv=Math.hypot(g.vx||0,g.vy||0)||1;if(dd<190&&(dx*(g.vx||0)+dy*(g.vy||0))/(dd*gv)>0){const bx=g.x-(g.vx||0)/gv*45,by=g.y-(g.vy||0)/gv*45,a=Math.atan2(by-f.y,bx-f.x);f.vx=Math.cos(a);f.vy=Math.sin(a)}}}}
function johnSkill(f){const B=BR,g=brFoe(f);if(!g||g.hp<=0)return;const ab=(g.k.ab&&g.k.ab.e)||{},ul=(g.k.ul&&g.k.ul.e)||{},role=roleOf(g.p),wk=g.w&&g.w.k;
 const CC=['freeze','sleepCtr','confuse','stare','hypno','silence','charm','timestop','night','knock'],has=(e,ks)=>ks.some(k=>k in e);
 let tag;
 if(has(ab,CC)||has(ul,CC)){tag='🛡️ กันสถานะ';['frz','conf','slow','poi'].forEach(x=>delete f.st[x]);f.jCcT=B.time+3}
 else if((ab.nuke||0)>=60||(ul.nuke||0)>=100||has(ab,['shoot','burst','multiHit'])){tag='🥋 รับแล้วสวน';f.st.parry=1}
 else if(role==='heal'||has(ab,['heal','healPct'])){tag='🩹 กันฮีล';g.ahP=.5;g.ahT=Math.max(g.ahT||0,B.time+4);brDmg(f,g,30,'ab')}
 else if(role==='trap'||role==='summon'||has(ab,['summon','decoy','trapRing'])||has(ul,['summon','ratArmy'])){tag='🌀 หมุนมะเขือ';B.booms.push({x:f.x,y:f.y,r:120,life:.4});B.f.forEach(e=>{if(e.s!==f.s&&e.hp>0&&!e.bench&&Math.hypot(e.x-f.x,e.y-f.y)<120+e.r)brDmg(f,e,40,'ab')});B.mins=(B.mins||[]).filter(m=>m.o.s===f.s||Math.hypot(m.x-f.x,m.y-f.y)>130)}
 else if(['gun','beam','lob','agent','cone','pulse','boom','mine','wth','zzz'].includes(wk)){tag='💨 วาร์ปไปข้างหลัง';const gv=Math.hypot(g.vx||0,g.vy||0)||1;f.x=Math.max(f.r,Math.min(BR_W-f.r,g.x-(g.vx||0)/gv*(g.r+f.r+4)));f.y=Math.max(f.r,Math.min(BR_W-f.r,g.y-(g.vy||0)/gv*(g.r+f.r+4)));f.sh=Math.min(300,f.sh+60)}
 else if(role==='tank'||role==='bers'||wk==='melee'){tag='🐌 ถ่วงเวลา';if(!g.st.inv)g.st.slow=Math.max(g.st.slow||0,3);const a=Math.atan2(f.y-g.y,f.x-g.x);f.vx=Math.cos(a);f.vy=Math.sin(a);f.st.dash=Math.max(f.st.dash||0,.6)}
 else if(g.k.ab&&!ab.johnSkill&&!ab.copyAb){tag=`📝 ${g.k.ab.n}`;brEff(f,ab,.7)}
 else{tag='🍆 ตีแรง';f.st.dmgUp=[1.3,4]}
 brHeal(f,f.mx*.08);brPop(f.x,f.y-f.r-30,'🃏 → '+tag,'#fde68a',13)}
function johnUlt(f){const B=BR,ks=Object.keys(JOHN_J),k=ks[Math.floor(Math.random()*ks.length)],J=JOHN_J[k];f.jUlt=k;f.jUT=B.time+8;f.jEnd=null;brBan(`🎲 ${nm1(f.p.name)} · ${J.ic} ${J.n}! ${J.d}`,'#fde68a');
 if(k==='doc')brHeal(f,f.mx*.45);
 if(k==='astro'){if(f.pMv0==null)f.pMv0=f.pMv||1;f.pMv=f.pMv0*1.4;BR_CC.forEach(x=>delete f.st[x]);const g=brFoe(f);if(g&&g.hp>0){B.booms.push({x:g.x,y:g.y,r:70,life:.5});brDmg(f,g,100,'ult')}}
 if(k==='biz'){f.sh=Math.min(300,f.sh+200);for(let j=0;j<3;j++){const a=Math.random()*6.28;B.mins.push({o:f,x:f.x,y:f.y,vx:Math.cos(a),vy:Math.sin(a),t:8,d:14,cd:0,ic:'🕴️'})}}
 if(k==='actor'){f.st.inv=Math.max(f.st.inv||0,3);f.jNext=1;brHeal(f,f.mx*.2);brPop(f.x,f.y-f.r-26,'💀 …ตายแล้ว? (ล้อเล่น)','#e5e7eb',13)}
 if(k==='teach')B.f.forEach(e=>{if(e.s!==f.s&&e.hp>0&&!e.bench&&!e.st.inv){e.st.frz=Math.max(e.st.frz||0,3);e.st.sil=Math.max(e.st.sil||0,5);brDmg(f,e,50,'ult');brPop(e.x,e.y-e.r-18,'💤📚','#fff',18)}})}
function brAgentAura(x,f){const t=BR.time,R=f.r*(f.st.grow?1.5:1);x.save();x.strokeStyle='rgba(250,204,21,.85)';x.lineWidth=2;x.setLineDash([2,10]);x.lineDashOffset=-t*40;x.beginPath();x.arc(f.x,f.y,R+7,0,6.28);x.stroke();x.setLineDash([]);x.strokeStyle='rgba(17,24,39,.9)';x.lineWidth=4;x.beginPath();x.arc(f.x,f.y,R+12,t*1.5,t*1.5+1.2);x.stroke();x.beginPath();x.arc(f.x,f.y,R+12,t*1.5+3.14,t*1.5+4.34);x.stroke();x.font='13px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🕶️',f.x+R*.75,f.y-R*.85);x.restore()}
const FARM_N=20;function brFarmAura(x,f){const t=BR.time,R=f.r*(f.st.grow?1.5:1),p=.5+.5*Math.sin(t*2.5);x.save();const g=x.createRadialGradient(f.x,f.y,R*.9,f.x,f.y,R+24+6*p);g.addColorStop(0,'rgba(250,204,21,.45)');g.addColorStop(.6,'rgba(234,179,8,.18)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(f.x,f.y,R+24+6*p,0,6.28);x.fill();
  x.strokeStyle=`rgba(253,224,71,${.35+.25*p})`;x.lineWidth=2;for(let k=0;k<12;k++){const a=k/12*6.28+t*.4;x.beginPath();x.moveTo(f.x+Math.cos(a)*(R+6),f.y+Math.sin(a)*(R+6));x.lineTo(f.x+Math.cos(a)*(R+14+5*p),f.y+Math.sin(a)*(R+14+5*p));x.stroke()}
  x.font='11px sans-serif';x.textAlign='center';x.textBaseline='middle';for(let k=0;k<5;k++){const a=t*1.1+k*1.26,rr=R+10,yy=((t*24+k*17)%30);x.globalAlpha=.7*(1-yy/30);x.fillText('🌾',f.x+Math.cos(a)*rr,f.y+Math.sin(a)*rr-yy)}x.restore()}
function superReveal(P){P=P||SUPER;const X=P.cxS?{[BOO.name]:['😱 THE REAL BOO','เห้ยยย! 😱','boo'],[SAB.name]:['🧬 THE SPECIAL 21','May the Force… 🗡️','sab'],[PLN.name]:['🌹 LGTV','💕 Bonjour','pln'],...(typeof PHX!=='undefined'?{[PHX.name]:['💞 ปาลิน X ภูมิพัฒน์','คู่ใจเกเร 😈','phx']}:{}),...(typeof N51!=='undefined'?{[N51.name]:['👤 '+hxId(),'…','n51']}:{}),...(window.SUP_X||{})}[P.name]:null,D=!!P.docS,F=!!P.farmS,A=!!P.agentS,d=document.createElement('div');d.className='sup-rev'+(F?' farm':'')+(A?' agent':'')+(D?' doc':'')+(X?' cx-'+X[2]:'');d.innerHTML=`<div class="sr-in"><p class="sr-k">${P.n51S?'🕹️ he.exe':D||X?'🏅 รางวัลตัวลับ':'🏅 '+(A?`ได้เหรียญตรา ${AG_N} อัน`:F?`ได้เหรียญตรา ${FARM_N} อัน`:'ปลดล็อกทุกเหรียญตรา')}</p><img src="${P.img}" alt=""><h2>${X?X[0]:D?'🃏 JACK OF ALL TRADES':A?'🕶️ SECRET AGENT':F?'🌾 FARMER GUY':'🖤 THE BLACKEST KNIGHT'}</h2><p class="sr-n">${esc(P.name)}</p><p class="sr-d">ตัวละครลับสุดยอด · ใช้ได้ทุกโหมดแบทเทิลแล้ว</p><button class="sr-ok">${X?X[1]:D?'สวัสดีครับ 🙏':A?'รับภารกิจ 🔫':F?'ลงนาเลย!':'รับอัศวิน'}</button></div>`;document.body.appendChild(d);d.querySelector('.sr-ok').onclick=()=>d.remove();try{snd&&SND.ctx&&0}catch(e){}}
function achShow(){if(arena.hidden){arena.hidden=false;document.body.style.overflow='hidden'}arRound.textContent='🏅 Achievements';achCheck(1);const L=achState(),n=L.filter(a=>a.ok).length;
  simScr(`<p class="ar-h">🏅 เหรียญตรา ${n}/${L.length}</p><p class="ar-sub">🎁 ${FARM_N} เหรียญ: ${farmOn()?'<b>🌾 ชาวนา พชร</b> ✅':'<b>❓❓❓</b>'} · 🎁 ${AG_N} เหรียญ: ${agentOn()?'<b>🕶️ สายลับ กันตพิชญ์</b> ✅':'<b>❓❓❓</b>'} · 🎁 ครบทุกเหรียญ: ${superOn()?'<b>🖤 อัศวินทมิฬ พชร</b> ✅':'<b>❓❓❓</b>'}</p>
   <div class="ach-bar"><i style="width:${n/L.length*100}%"></i></div>
   <div class="ach-l">${L.map(a=>`<div class="ach${a.ok?' ok':''}"><span class="ai">${a.ok||!a.hid?a.ic:'❓'}</span><span><b>${a.ok||!a.hid?esc(a.n):'???'}</b><small>${a.ok||!a.hid?esc(a.d.replace('❓ ซ่อน · ','')):'เหรียญซ่อน'}</small>${!a.ok&&a.m>1?`<em class="ap"><i style="width:${a.p/a.m*100}%"></i><u>${a.p}/${a.m}</u></em>`:''}</span><span class="ak">${a.ok?'✅':'🔒'}</span></div>`).join('')}</div>
   <button class="ar-btn" data-v="back" style="justify-content:center">กลับเมนู</button>`);simWait().then(()=>menu())}

let PF_HP=.1,NIGHT_R=120,KN_HP=1400,KN_DR=.88,FM_HP=940;let PM_CD=1,PM_D=8,PM_AMP=.05,PM_MAX=6;
function brPoomStep(f,dt){const B=BR,g=brFoe(f);if(f.pCombo&&B.time-(f.pcT||0)>2.5){f.pCombo=0;brPop(f.x,f.y-f.r-30,'📄 คอมโบหลุด','#e5e7eb',12)}f.pmT=(f.pmT||0)-dt*(f.bAspd?1/f.bAspd:1);if(f.pmT<=0&&g&&!f.st.frz){f.pmT=PM_CD;const a=Math.atan2(g.y-f.y,g.x-f.x),sp=340;B.pj.push({o:f,x:f.x,y:f.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,sp,d:PM_D,ic:'📄',b:0,life:1.6,w:null,boom:0,hom:0,sz:20,hit:0,pc:1})}}
let GD_BUG=.1,GD_PN=15,RN_BST=.6,RN_FD=75,RN_FP=.04,RN_K0=12,RN_K1=30,RN_KD=8;
function brLos(x1,y1,x2,y2){for(const o of BR.obs||[]){if(o.w){const x0=o.x-o.w/2,xa=o.x+o.w/2,y0=o.y-o.h/2,ya=o.y+o.h/2;for(let t=0;t<=1;t+=.02){const x=x1+(x2-x1)*t,y=y1+(y2-y1)*t;if(x>x0&&x<xa&&y>y0&&y<ya)return false}}else if(o.r){const dx=x2-x1,dy=y2-y1,L=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((o.x-x1)*dx+(o.y-y1)*dy)/L));if(Math.hypot(x1+dx*t-o.x,y1+dy*t-o.y)<o.r)return false}}return true}
function brRnStep(f,dt){const B=BR;if(f.focus){const F=f.focus,g=F.tg&&F.tg.hp>0?F.tg:brFoe(f);F.tg=g;f.x=F.x0;f.y=F.y0;F.t+=dt;if(f.st.frz||!g){f.focus=null;brPop(f.x,f.y-f.r-24,'❌ หลุดล็อก','#e5e7eb',13)}else if(F.t>=1.2){f.focus=null;if(brLos(f.x,f.y,g.x,g.y)){B.beams.push({x1:f.x,y1:f.y,x2:g.x,y2:g.y,col:'#fde68a',life:.45,wd:14});B.shake=Math.max(B.shake||0,.3);brDmg(f,g,RN_FD+g.mx*RN_FP,'hit',{pierce:1});brPop(g.x,g.y-g.r-24,'📸 FOCUS!','#fde68a',18);snd('big')}else{B.beams.push({x1:f.x,y1:f.y,x2:g.x,y2:g.y,col:'rgba(255,255,255,.35)',life:.3,wd:4});brPop(f.x,f.y-f.r-24,'🧱 โดนบัง','#e5e7eb',13)}}}
  if(f.kbm){const K=f.kbm,g=brFoe(f);K.t-=dt;const want=Math.floor(K.n*(1-Math.max(0,K.t)/3));while(K.dn<want&&g){K.dn++;brShot(f,brAng(f)+(Math.random()-.5)*.7,RN_KD,{ic:K.L[Math.floor(Math.random()*K.L.length)]})}if(K.t<=0)f.kbm=null}}
function brRnDraw(x,f){const F=f.focus;if(!F||!F.tg)return;const g=F.tg,p=Math.min(1,F.t/1.2),R=g.r+30-22*p;x.save();x.strokeStyle=`rgba(248,113,113,${.6+.4*p})`;x.lineWidth=3;x.beginPath();x.arc(g.x,g.y,R,0,6.28);x.stroke();x.beginPath();x.moveTo(g.x-R-8,g.y);x.lineTo(g.x-R+8,g.y);x.moveTo(g.x+R-8,g.y);x.lineTo(g.x+R+8,g.y);x.moveTo(g.x,g.y-R-8);x.lineTo(g.x,g.y-R+8);x.moveTo(g.x,g.y+R-8);x.lineTo(g.x,g.y+R+8);x.stroke();x.strokeStyle=`rgba(253,224,71,${.25+.35*p})`;x.lineWidth=1.5;x.setLineDash([4,4]);x.beginPath();x.moveTo(f.x,f.y);x.lineTo(g.x,g.y);x.stroke();x.restore()}let RAT_CD=5,RAT_MAX=4,RAT_CZ=5,RAT_D=4,RAT_SP=150,RAT_UM=8;
function brRatAdd(f,n,force,t){f.rats=f.rats||[];for(let j=0;j<n;j++){if(!force&&f.rats.length>=RAT_MAX)break;const a=Math.random()*6.28;f.rats.push({x:f.x+Math.cos(a)*(f.r+6),y:f.y+Math.sin(a)*(f.r+6),cd:.4,t:t||1e9,dir:1,chz:0})}}
function brRatStep(f,dt){const B=BR;f.rats=f.rats||[];f.ratT=(f.ratT||0)+dt;if(f.k.rat&&f.ratT>=RAT_CD){f.ratT=0;brRatAdd(f,1)}if(f.crownT>0)f.crownT-=dt;
  const turned=f.bossD&&B.ratTurn>B.time,en=turned?[f]:brEn(f),C=f.cheese;if(f.rats.length>=8&&!f.bossD)achHit('rat');if(C){C.t-=dt;if(C.t<=0){f.cheese=null;f.rats.forEach(r=>r.chz=0)}}
  if(f.ratW){const W=f.ratW,old=W.p;W.p+=W.sg*BR_W/1.5*dt;en.forEach(e=>{const c=W.hz?e.x:e.y;if(!W.hit.has(e)&&(c-old)*(c-W.p)<=0){W.hit.add(e);brDmg(f,e,30,'ult');if(!e.st.inv){e.st.poi=[10,4];e.vx=W.hz?W.sg:0;e.vy=W.hz?0:W.sg;e.st.dash=Math.max(e.st.dash||0,.8)}}});if(W.sg>0?W.p>BR_W+20:W.p<-20){f.ratW=null;const need=RAT_UM-f.rats.length;if(need>0)brRatAdd(f,need,1,6)}}
  const kill=new Set();
  f.rats.forEach(r=>{r.t-=dt;r.cd-=dt;let tx,ty;
    if(C&&!r.chz){tx=C.x;ty=C.y;if(Math.hypot(r.x-C.x,r.y-C.y)<26){r.chz=1;en.forEach(e=>{if(Math.hypot(e.x-C.x,e.y-C.y)<70+e.r){brDmg(f,e,RAT_CZ,'hit',{noUlt:1});if(!e.st.inv)e.st.sl3=Math.max(e.st.sl3||0,2)}})}}
    else{let best=null,bd=1e9;en.forEach(e=>{const d=Math.hypot(e.x-r.x,e.y-r.y);if(d<bd){bd=d;best=e}});if(!best)return;tx=best.x;ty=best.y;
      if(bd<best.r+9&&r.cd<=0){r.cd=1;const inA=Math.hypot(r.x-f.x,r.y-f.y)<(f.w.k==='aura'?f.w.r:0)+f.r;brDmg(turned?(B.ratTurnBy||f):f,best,RAT_D*(inA?1.3:1),'hit',{noUlt:1});if(!best.st.inv&&!(best.k.ps&&best.k.ps.k==='breath'))best.st.poi=[5,2];if(Math.random()<.25)snd('squeak')}}
    const a=Math.atan2(ty-r.y,tx-r.x)+(Math.random()-.5)*.6,sp=(C&&!r.chz?230:RAT_SP)*dt;if(Math.hypot(tx-r.x,ty-r.y)>8){r.x+=Math.cos(a)*sp;r.y+=Math.sin(a)*sp}r.dir=Math.cos(a)<0?-1:1;r.x=Math.max(8,Math.min(BR_W-8,r.x));r.y=Math.max(8,Math.min(BR_W-8,r.y));
    if(r.t<=0){kill.add(r);return}
    for(const q of B.pj)if(q.o.s!==f.s&&Math.hypot(q.x-r.x,q.y-r.y)<12){kill.add(r);q.life=0;break}
    if(!kill.has(r))for(const g of B.rings)if(g.o&&g.o.s!==f.s&&Math.abs(Math.hypot(r.x-g.x,r.y-g.y)-g.r)<14){kill.add(r);break}
    if(!turned&&!kill.has(r))for(const e of en){const k=e.w&&e.w.k;if(['melee','swipe','whip','orbit'].includes(k)&&Math.hypot(e.x-r.x,e.y-r.y)<e.r+10&&Math.random()<dt*1.5){kill.add(r);break}if(e.w&&e.w.k==='aura'&&Math.hypot(e.x-r.x,e.y-r.y)<e.w.r+e.r&&Math.random()<dt*.8){kill.add(r);break}}
  });
  if(kill.size){kill.forEach(r=>{if(r.t>0)brPop(r.x,r.y-10,'💨','#e5e7eb',12)});f.rats=f.rats.filter(r=>!kill.has(r))}}
function brRatDraw(x,f){if(f.ratW){const W=f.ratW;x.save();x.fillStyle='rgba(120,85,50,.25)';if(W.hz)x.fillRect(W.p-(W.sg>0?40:0),0,40,BR_W);else x.fillRect(0,W.p-(W.sg>0?40:0),BR_W,40);x.font='20px sans-serif';x.textAlign='center';x.textBaseline='middle';for(let k=14;k<BR_W;k+=26){const j=Math.sin(k*1.7+BR.time*20)*6;W.hz?x.fillText('🐀',W.p+j,k):x.fillText('🐀',k,W.p+j)}x.restore()}
  if(f.cheese){x.font='22px sans-serif';x.fillText('🧀',f.cheese.x,f.cheese.y)}
  if(f.rats&&f.rats.length){x.save();x.font='16px sans-serif';x.textAlign='center';x.textBaseline='middle';f.rats.forEach(r=>{x.save();x.translate(r.x,r.y);x.scale(r.dir>0?-1:1,1);x.fillText('🐀',0,0);x.restore()});x.restore()}
  if(f.crownT>0&&f.hp>0){x.font='22px sans-serif';x.textAlign='center';x.fillText('👑',f.x,f.y-f.r-30)}}
let TH_Q=22,TH_B=30,TH_R=170,TH_HM=.3; function brEn(f){return BR.f.filter(x=>x.s!==f.s&&x.hp>0&&!x.bench)}

/* ---------- 🏥 field ult ---------- */
let FD_D=18,FD_H=15;
function brFieldStart(f){const B=BR,W=BR_W,ex=[[0,f.y],[W,f.y],[f.x,0],[f.x,W]].sort((a,b)=>Math.hypot(a[0]-f.x,a[1]-f.y)-Math.hypot(b[0]-f.x,b[1]-f.y))[0];
 f.field={t:0,x0:f.x,y0:f.y,ex:ex[0],ey:ex[1],waves:[],healed:0,pops:[],slash:0,img:(()=>{const i=new Image();i.src=f.p.img;return i})()};brBan(`🏥 ${nm1(f.p.name)} · เข้า Field`,'#86efac')}
function brFieldShapes(k,ex,ey){const W=BR_W,o=[],R=(x,y,w,h)=>o.push({r:1,x,y,w,h}),C=(x,y,r)=>o.push({c:1,x,y,r});
 if(k===0)[1/6,.5,5/6].forEach(q=>R(0,W*q-W*.07,W,W*.14));
 else if(k===1)[1/6,.5,5/6].forEach(q=>R(W*q-W*.07,0,W*.14,W));
 else if(k===2)for(let i=0;i<=8;i++){const t=i/8;C(W*t,W*t,W*.07);if(i!==4)C(W*(1-t),W*t,W*.07)}
 else if(k===3)[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>C(ex+a*55,ey+b*55,40));
 else if(k===4)for(let i=0;i<8;i++){const a=i/8*6.28;C(ex+Math.cos(a)*85,ey+Math.sin(a)*85,30)}
 else if(k===5){const n=4,c=W/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if((i+j)%2===0)R(i*c,j*c,c,c)}
 else if(k===6){R(0,ey-70-W*.06,W,W*.12);R(0,ey+70-W*.06,W,W*.12);C(ex,ey,38)}
 else C(ex,ey,75);
 return o}
function brFieldHit(sh,e){const r=e.r||14;return sh.c?Math.hypot(e.x-sh.x,e.y-sh.y)<sh.r+r:e.x>sh.x-r&&e.x<sh.x+sh.w+r&&e.y>sh.y-r&&e.y<sh.y+sh.h+r}
function brFieldStep(f,dt){const F=f.field,B=BR;F.t+=dt;if(F.slash>0)F.slash-=dt;F.pops.forEach(p=>p.t-=dt);F.pops=F.pops.filter(p=>p.t>0);
 if(F.t<.6){const q=F.t/.6;f.x=F.x0+(F.ex-F.x0)*q;f.y=F.y0+(F.ey-F.y0)*q;f.st.inv=.2;F.fp=(F.fp||0)-dt;if(F.fp<=0){F.fp=.12;brPop(f.x,f.y+8,'👣','#fff',12)}return}
 if(!f.off){f.off=1;f.bench=true;brPop(f.x,f.y,'💨','#fff',26)}
 for(let i=0;i<8;i++){const st=1+i*1.05;let w=F.waves[i];
  if(!w&&F.t>=st){const g=brEn(f)[0]||brFoe(f);w=F.waves[i]={sh:brFieldShapes(i,g?g.x:BR_W/2,g?g.y:BR_W/2),fire:st+.7,done:0,fl:0};snd&&snd('tick')}
  if(w&&!w.done&&F.t>=w.fire){w.done=1;w.fl=.25;F.slash=.3;let hits=0;brEn(f).forEach(e=>{if(w.sh.some(sh=>brFieldHit(sh,e))){brDmg(f,e,i===7?60:FD_D,'ult');hits++}});
   if(hits){const h=hits*FD_H;brHeal(f,h);F.healed+=h;F.pops.push({t:1,txt:`💚 +${h}`})}else F.pops.push({t:.8,txt:'พลาด'})}
  if(w&&w.fl>0)w.fl-=dt}
 if(F.t>=9.4){f.field=null;f.off=0;f.bench=false;const W=BR_W;f.x=Math.max(30,Math.min(W-30,F.ex));f.y=Math.max(30,Math.min(W-30,F.ey));f.st.inv=.5;brPop(f.x,f.y-f.r-24,`✅ ผ่าตัดเสร็จ +${F.healed}`,'#86efac',15);brPop(f.x,f.y,'✨','#fff',24)}}
function brFieldDrawWorld(x){(BR.wth||[]).forEach(W=>{const a=1;x.save();x.globalAlpha=a;x.font='900 100px "Oswald",sans-serif';const fs=100*BR_W*.9/x.measureText('WHAT THE HELLL').width;x.font=`900 ${fs}px "Oswald",sans-serif`;x.textBaseline='middle';x.textAlign=W.L?'right':'left';x.lineWidth=fs*.12;x.strokeStyle='#000';x.fillStyle=W.s?'#f87171':'#fde047';const ty=Math.max(fs/2,Math.min(BR_W-fs/2,W.y));x.strokeText('WHAT THE HELLL',W.x,ty);x.fillText('WHAT THE HELLL',W.x,ty);x.restore()});BR.f.forEach(f=>{const J=f.jmp;if(!J||!J.tx)return;x.save();x.strokeStyle='rgba(248,113,113,.9)';x.fillStyle=`rgba(239,68,68,${.15+.2*(J.t/.6)})`;x.lineWidth=2;x.beginPath();x.arc(J.tx,J.ty,85*(.4+.6*J.t/.6),0,6.28);x.fill();x.stroke();x.restore()});BR.f.forEach(f=>{if(!f.hb||f.hp<=0||f.bench)return;x.font='22px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('💣',f.x,f.y-f.r-14);if(f.hb.fuse!=null){x.font='900 14px "Oswald",sans-serif';x.lineWidth=3;x.strokeStyle='#000';x.fillStyle='#fca5a5';const t=f.hb.fuse.toFixed(1);x.strokeText(t,f.x+18,f.y-f.r-20);x.fillText(t,f.x+18,f.y-f.r-20)}});BR.f.forEach(f=>{const T=f.shark;if(!T||T.t>=2)return;x.save();x.strokeStyle=`rgba(125,211,252,${.4+.4*Math.sin(BR.time*16)})`;x.lineWidth=3;x.setLineDash([8,6]);x.beginPath();x.moveTo(f.x,f.y);x.lineTo(f.x+Math.cos(T.ang)*160,f.y+Math.sin(T.ang)*160);x.stroke();x.restore()});BR.f.forEach(f=>{const F=f.field;if(!F)return;F.waves.forEach(w=>{if(w.done&&w.fl<=0)return;const a=w.done?Math.min(1,w.fl*4):.22+.18*Math.sin(BR.time*18);
  x.fillStyle=w.done?`rgba(255,255,255,${a})`:`rgba(239,68,68,${a})`;x.strokeStyle=w.done?'rgba(134,239,172,.9)':'rgba(248,113,113,.85)';x.lineWidth=2;
  w.sh.forEach(sh=>{x.beginPath();if(sh.c)x.arc(sh.x,sh.y,sh.r,0,6.28);else x.rect(sh.x,sh.y,sh.w,sh.h);x.fill();x.stroke();if(!w.done){x.font='14px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText('🔪',sh.c?sh.x:sh.x+sh.w/2,sh.c?sh.y:sh.y+sh.h/2)}})})})}
function brFieldDrawUI(x,VW){BR.f.forEach(f=>{const F=f.field;if(!F||F.t<.6)return;const tin=Math.min(1,(F.t-.6)/.4),tout=F.t>9?Math.max(0,1-(F.t-9)/.4):1,k=Math.min(tin,tout),ease=1-Math.pow(1-k,3);
  const h=VW*.42,w=h*.8,left=f.s===0,x0=left?-w+ease*(w+6):VW+w-ease*(w+6)-w,y0=VW-h-6;
  x.save();x.globalAlpha=.25+.75*ease;x.shadowColor='#4ade80';x.shadowBlur=18;x.fillStyle='rgba(20,60,40,.85)';x.beginPath();x.roundRect?x.roundRect(x0,y0,w,h,14):x.rect(x0,y0,w,h);x.fill();x.shadowBlur=0;
  x.save();x.beginPath();x.roundRect?x.roundRect(x0+3,y0+3,w-6,h-6,12):x.rect(x0+3,y0+3,w-6,h-6);x.clip();const im=F.img;if(im.complete&&im.naturalWidth){const iw=im.naturalWidth,ih=im.naturalHeight,sc=Math.max((w-6)/iw,(h-6)/ih);x.drawImage(im,x0+3+(w-6-iw*sc)/2,y0+3,iw*sc,ih*sc)}
  x.fillStyle='rgba(34,197,94,.18)';x.fillRect(x0,y0,w,h);x.restore();
  x.font='bold 11px Kanit,sans-serif';x.textAlign='center';x.fillStyle='#bbf7d0';x.fillText('🏥 เข้า Field',x0+w/2,y0-18);
  const n=F.waves.filter(v=>v.done).length;x.fillStyle='rgba(0,0,0,.5)';x.fillRect(x0+6,y0-12,w-12,5);x.fillStyle='#4ade80';x.fillRect(x0+6,y0-12,(w-12)*n/8,5);
  if(F.slash>0){x.font='26px sans-serif';x.save();x.translate(left?x0+w-8:x0+8,y0+h*.35);x.rotate((left?1:-1)*(1-F.slash/.3)*1.6);x.fillText('🔪',0,0);x.restore()}
  F.pops.forEach((p,i)=>{x.globalAlpha=Math.min(1,p.t*2)*ease;x.font='900 16px "Oswald",sans-serif';x.fillStyle=p.txt.startsWith('💚')?'#86efac':'#d1d5db';x.strokeStyle='rgba(0,0,0,.7)';x.lineWidth=3;const ty=y0+h*.6-(1-p.t)*30-i*4;x.strokeText(p.txt,x0+w/2,ty);x.fillText(p.txt,x0+w/2,ty)});
  x.restore();
  const w0=F.waves[0];if(w0&&!w0.done){x.font='bold 14px Kanit,sans-serif';x.textAlign='center';x.fillStyle='rgba(0,0,0,.6)';x.fillRect(VW/2-70,VW-34,140,24);x.fillStyle='#fca5a5';x.fillText('🔴 แดง = อันตราย',VW/2,VW-17)}})}

function brSharkStep(f,dt){const T=f.shark,B=BR,g=brFoe(f);T.t+=dt;const base=BR_SPD0*f.sp;
 if(T.t<2){if(g&&T.t<1.7)T.ang=Math.atan2(g.y-f.y,g.x-f.x);f.x+=Math.cos(T.ang)*base*.1*dt;f.y+=Math.sin(T.ang)*base*.1*dt;T.pp=(T.pp||0)-dt;if(T.pp<=0){T.pp=.3;brPop(f.x+(Math.random()-.5)*20,f.y+(Math.random()-.5)*20,'💦','#7dd3fc',14)}return}
 if(!T.vx){T.vx=Math.cos(T.ang)*base*10;T.vy=Math.sin(T.ang)*base*10;brPop(f.x,f.y-f.r-20,'🦈','#fff',26);B.shake=.25}
 f.x+=T.vx*dt;f.y+=T.vy*dt;const lo=f.r+(Math.max(B.sd||0,B.sdD||0)),hi=BR_W-f.r-(Math.max(B.sd||0,B.sdD||0));let bn=0;
 if(f.x<lo){f.x=lo;T.vx=Math.abs(T.vx);bn=1}if(f.x>hi){f.x=hi;T.vx=-Math.abs(T.vx);bn=1}if(f.y<lo){f.y=lo;T.vy=Math.abs(T.vy);bn=1}if(f.y>hi){f.y=hi;T.vy=-Math.abs(T.vy);bn=1}
 if(bn){T.vx*=.85;T.vy*=.85;brPop(f.x,f.y,'💦','#7dd3fc',18)}
 const hit=brEn(f).find(e=>Math.hypot(e.x-f.x,e.y-f.y)<f.r+e.r);
 if(hit){brDmg(f,hit,60,'ult');if(!hit.st.inv&&!(hit.k.phase&&hit.ph>=3)){hit.st.frz=Math.max(hit.st.frz||0,4);hit.cfAt=B.time+4;brPop(hit.x,hit.y-hit.r-20,'💫 สตัน 4 วิ','#fde68a',16)}f.shark=null;f.vx=-Math.cos(T.ang);f.vy=-Math.sin(T.ang);B.shake=.4;return}
 if(Math.hypot(T.vx,T.vy)<=base*1.05||T.t>12){f.shark=null}}

const HB_FUSE=10,HB_DMG=200,HB_R=99999,HB_BIG=999999;let HB_DR=0;
function brHbExplode(f,x,y,r,d){const B=BR;brEn(f).forEach(e=>{if(Math.hypot(e.x-x,e.y-y)<r+e.r){brDmg(f,e,d,'ult');const a=Math.atan2(e.y-y,e.x-x);e.vx=Math.cos(a);e.vy=Math.sin(a);e.st.dash=Math.max(e.st.dash||0,1)}});B.rings.push({o:f,w:{ic:'💥'},x,y,r:10,max:r,hit:0,life:.4,dd:0.01});brPop(x,y,'💥','#fff',44);B.shake=.6;snd('ult')}
function brHbStep(f,dt){const H=f.hb,B=BR;H.t+=dt;
 if(H.fuse!=null){const old=Math.ceil(H.fuse);H.fuse-=dt;if(Math.ceil(H.fuse)<old&&H.fuse>0)brPop(f.x,f.y-f.r-26,`⏱️ ${Math.ceil(H.fuse)}`,'#fca5a5',16);
  if(H.fuse<=0){f.hb=null;let n=0;achHit('boom');const ex=f.x,ey=f.y;brEn(f).forEach(e=>{if(Math.hypot(e.x-ex,e.y-ey)>HB_R+e.r)return;const cap=e.svBoss||e.svElite||(B.rush&&e.s===1);brDmg(f,e,cap?e.mx*.3:HB_BIG,'ult',{raw:1});const a=Math.atan2(e.y-ey,e.x-ex);e.vx=Math.cos(a);e.vy=Math.sin(a);e.st.dash=Math.max(e.st.dash||0,1);n++});B.rings.push({o:f,w:{ic:'💥'},x:ex,y:ey,r:10,max:BR_W*1.5,hit:0,life:.6,dd:0.01});brPop(ex,ey,'💥','#fff',54);B.shake=1.2;snd('boom');brBan(`💣 ${nm1(f.p.name)}: บึ้ม!! ทั้งแมพ`,'#fca5a5');f.st.inv=0;f.sh=0;f.rev=0;brDmg(f,f,f.hp+9999,'self',{raw:1})}return}
 if(H.t>=10){f.hb=null;const g=brFoe(f);if(g){brPop(f.x,f.y-f.r-26,'💣 ปา!','#fca5a5',16);B.lobs.push({o:f,w:{ic:'💣'},x:g.x,y:g.y,t:.6,r:80,dd:HB_DMG*.7})}}}

let KP_JD=90,KP_CD=110;
function brDrunk(f,on){if(on){if(f.drunk)return;f.k0=f.k0||f.k;const D=f.k0.drunk;f.k=Object.assign({},f.k0,{ab:D.ab,ul:D.ul});f.w=D.wp;f.drunk=1;brPop(f.x,f.y-f.r-26,'🥴 เมาแล้ว!','#fde68a',17)}else{if(!f.drunk)return;f.k=f.k0;f.w=f.k0.wp;f.drunk=0;f.b2T=0;brPop(f.x,f.y-f.r-26,'😳 สร่างแล้ว!','#a5f3fc',16)}}
function brBeerStep(f,dt){f.brT=(f.brT??10)-dt;if(f.b2T>0)f.b2T-=dt;if(f.brT<=0){f.brT=10;brPop(f.x,f.y-f.r-30,'🍺 ดื่ม!','#fde68a',15);if(!f.drunk&&Math.random()<.4)brDrunk(f,1)}
 if(f.drunk&&!f.st.frz&&Math.random()<dt*2.5){const a=Math.random()*6.28;f.vx=Math.cos(a);f.vy=Math.sin(a);f.st.dash=Math.max(f.st.dash||0,.25)}}
function brJumpStep(f,dt){const J=f.jmp,B=BR;J.t+=dt;if(!J.tx){const m=f.r+20+(Math.max(B.sd||0,B.sdD||0));J.tx=m+Math.random()*(BR_W-2*m);J.ty=m+Math.random()*(BR_W-2*m);f.st.inv=.7;brPop(f.x,f.y-f.r-20,'🦘','#fff',22)}
 if(J.t>=.6){f.x=J.tx;f.y=J.ty;brEn(f).forEach(e=>{if(Math.hypot(e.x-f.x,e.y-f.y)<85+e.r){brDmg(f,e,KP_JD,'ult');const a=Math.atan2(e.y-f.y,e.x-f.x);e.vx=Math.cos(a);e.vy=Math.sin(a);e.st.dash=Math.max(e.st.dash||0,.6)}});B.rings.push({o:f,w:{ic:'💥'},x:f.x,y:f.y,r:10,max:85,hit:0,life:.35,dd:0.01});brPop(f.x,f.y,'💥','#fff',34);B.shake=.4;snd('ult');J.n--;J.t=0;J.tx=0;if(J.n<=0)f.jmp=null}}
function brDcrStep(f,dt){const T=f.dcr,B=BR,sp=BR_SPD0*f.sp*4;T.t+=dt;f.x+=Math.cos(T.ang)*sp*dt;f.y+=Math.sin(T.ang)*sp*dt;const lo=f.r+(Math.max(B.sd||0,B.sdD||0)),hi=BR_W-f.r-(Math.max(B.sd||0,B.sdD||0));f.x=Math.max(lo,Math.min(hi,f.x));f.y=Math.max(lo,Math.min(hi,f.y));
 const hit=brEn(f).find(e=>Math.hypot(e.x-f.x,e.y-f.y)<f.r+e.r);if(hit){brDmg(f,hit,KP_CD,'ult');f.dcr=null;brDrunk(f,0);f.st.conf=Math.max(f.st.conf||0,2);B.shake=.4;return}if(T.t>1.2)f.dcr=null}

function brWthStep(dt){const B=BR;if(!B.wth)return;B.wth=B.wth.filter(W=>{W.t+=dt;W.hs=W.hs||[];const d=W.L?1:-1,nx=W.x+d*900*dt;
 brEn(W.o).forEach(e=>{if(W.hs.includes(e))return;const cross=W.L?(e.x-e.r<=nx&&e.x+e.r>=W.x-40):(e.x+e.r>=nx&&e.x-e.r<=W.x+40);if(!cross)return;W.hs.push(e);brDmg(W.o,e,brWd(W.o),'wp',{w:W.w});if(!e.st.inv&&!(e.k.phase&&e.ph>=3)){e.st.frz=Math.max(e.st.frz||0,1);brPop(e.x,e.y-e.r-18,'😵','#fff',18);snd('stun')}B.shake=.35});
 W.x=nx;const fs=BR_W*.9;return (W.L?W.x-fs<BR_W+20:W.x+fs>-20)&&W.t<3})}

function brNext(s){const nx=BR.f.find(x=>x.s===s&&x.hp>0&&x.bench&&!x.off);if(!nx)return;nx.bench=false;nx.x=s?BR_W*.8:BR_W*.2;nx.y=BR_W/2;nx.st={inv:1.2};if(nx.synSh)nx.sh=Math.min(300,nx.sh+nx.synSh);BR.bt=0;BR.otMsg=0;brBan(`🔄 ${nm1(nx.p.name)} ลงสนามแทน!`,s?'#fca5a5':'#fde68a');brRivChk()}
function brSideAlive(s){return BR.f.some(x=>x.s===s&&x.hp>0)}
function brFoe(f){const e=brEn(f);if(!e.length)return BR.f.find(x=>x.s!==f.s);let b=e[0],bd=1e9;for(const x of e){const d=Math.hypot(x.x-f.x,x.y-f.y);if(d<bd){bd=d;b=x}}return b}
function brPop(x,y,t,c='#fff',sz=18){{const B=BR,m=!B.sim&&!B.tb2&&/^[-−](\d+)$/.exec(t);if(m){const e=B.fx.findLast?B.fx.findLast(e=>e.nv&&e.c===c&&e.life>.6&&Math.abs(e.x-x)<44&&Math.abs((e.y0||e.y)-y)<60):null;if(e){e.nv+=+m[1];e.t='-'+e.nv;e.life=1.1;e.sz=Math.min(30,Math.max(e.sz,sz)+1);return}B.fx.push({x,y,y0:y,t,c,sz,life:1.1,nv:+m[1]});return}}BR.fx.push({x,y,t,c,sz,life:1.1})}
function brBan(t,c){BR.ban={t,c,life:1.8};brFeed(t)}
function brFeed(t){if(!BR.feed)BR.feed=[];BR.feed.unshift(`<span>${Math.floor(BR.time)}s</span> ${esc(t)}`);BR.feed.length=Math.min(BR.feed.length,5);BR.feedDirty=1}
function brMul(f){return 1.7*(1+.15*((f.plv||1)-1))*(brRivOn()?1.5:1)*(f.st.dmgUp?f.st.dmgUp[0]:1)*(f.st.grow?1.3:1)*(f.k.rage?1+Math.max(0,1-f.hp/f.mx)*f.k.rage:1)*(f.k.chain?1+Math.min(3,(f.teth||0)*.4):1)*(f.k.phase?(f.bossF?[1,1,1.15,1.3]:[1,1,1.25,1.5])[f.ph||1]:1)*(f.bDmg||1)*(1+(f.frStack||0))*(f.st.unsp?1.6:1)*(f.bLast&&f.hp<f.mx*.3?1.5:1)*(f.bFirst&&(BR.bt||0)<10?1.5:1)*(f.bRamp?1+Math.min(.4,Math.floor((BR.bt||0)/5)*.02):1)*((BR.zones||[]).some(z=>z.o===f&&Math.hypot(f.x-z.x,f.y-z.y)<z.r)?1.7:1)*BR.ot}
function brHeal(f,n){if(f.hp<=0)return;if(BR.ot>1)n*=.5;if(f.ahT>BR.time){const cut=n*(f.ahP||.5);n-=cut;if(cut>=5&&!(f.ahPop>BR.time)){f.ahPop=BR.time+.8;brPop(f.x+10,f.y-f.r-6,'🚫 -'+Math.round(cut),'#a1a1aa',11)}}const h=Math.round(Math.min(f.mx-f.hp,n));if(h>0){f.hp+=h;f.healed=(f.healed||0)+h;brPop(f.x,f.y-f.r,'+'+h,'#4ade80',18)}}
function brDmg(src,tgt,amt,kind,o={}){if(BR.over||tgt.hp<=0||tgt.off)return;if(tgt.hb&&tgt.hb.fuse==null&&src!==tgt&&src.s!==tgt.s){tgt.hb.fuse=HB_FUSE;brPop(tgt.x,tgt.y-tgt.r-26,`⏱️ ${HB_FUSE}!`,'#fca5a5',18)}
  if(BR.ts&&!o.release){const T=BR.ts;if(tgt===T.o){brPop(tgt.x,tgt.y-tgt.r,'⏸','#c4b5fd',14);return}if(src.s===T.o.s&&tgt.s!==src.s){const d0=amt*brMul(src)*(1+(tgt.vuln||0));T.acc.set(tgt,(T.acc.get(tgt)||0)+d0);brPop(tgt.x+(Math.random()*24-12),tgt.y-tgt.r,'⏸ '+Math.round(T.acc.get(tgt)),'#c4b5fd',16);return}}if(tgt.st.ctr&&!o.release&&src!==tgt&&src.s!==tgt.s&&!['self','dot','refl'].includes(kind)&&src.hp>0){if(!(tgt.ctrCd>BR.time)){tgt.ctrCd=BR.time+.25;const d0=Math.round(o.raw?amt:amt*brMul(src));brPop(tgt.x,tgt.y-tgt.r-24,`🏐 สวน ${d0}!`,'#fde68a',15);brDmg(tgt,src,d0,'refl',{raw:1});const a=Math.atan2(src.y-tgt.y,src.x-tgt.x);src.vx=Math.cos(a);src.vy=Math.sin(a);src.st.dash=Math.max(src.st.dash||0,.5)}return}if(src.st.hyp&&src.s!==tgt.s&&kind!=='self'&&kind!=='dot'){brHeal(tgt,amt*(src.hypF?1:.6));brPop(tgt.x,tgt.y-tgt.r,'💖','#f9a8d4',16);return}if(tgt.st.inv||(tgt.bDodge&&src!==tgt&&kind!=='self'&&kind!=='dot'&&Math.random()<(tgt.bDodgeP||.1))){brPop(tgt.x,tgt.y-tgt.r,'MISS','#e5e7eb',14);return}if(tgt.st.parry&&!o.release&&src!==tgt&&src.s!==tgt.s&&kind!=='self'&&kind!=='dot'&&kind!=='refl'){delete tgt.st.parry;brPop(tgt.x,tgt.y-tgt.r-20,'🥋 ปัด!','#fde68a',20);for(let j=0;j<3;j++)brDmg(tgt,src,22,'refl');return}
  let d=o.raw?amt:amt*(kind==='self'?1:brMul(src))*(1+(tgt.vuln||0));if(!o.raw&&kind!=='self'){if(tgt.svArm)d*=1-.06*tgt.svArm;if(tgt.synVul)d*=1+tgt.synVul;if(tgt.bArm)d*=.85;if(tgt.st.unsp)d*=.75;if(src.bExec&&tgt.hp<tgt.mx*.2)d*=1.3;if(tgt.st.vul)d*=1+tgt.st.vul[0];if(tgt.st.dr)d*=1-tgt.st.dr[0];if(tgt.hb&&tgt.hb.fuse!=null)d*=1-HB_DR}if(!o.raw&&src!==tgt&&src.s!==tgt.s&&kind!=='self'){d=brPsIn(src,tgt,d,kind,o);if(d<=0)return}let crit=false;if(o.w&&o.w.fx&&o.w.fx.crit&&Math.random()<o.w.fx.crit[0]){d*=o.w.fx.crit[1];crit=true}if(src.bCrit&&!crit&&src!==tgt&&kind!=='self'&&kind!=='dot'&&Math.random()<(src.bCritP||.15)){d*=2;crit=true}
  if(tgt.st.reflect&&!o.release&&kind!=='refl'&&kind!=='self'&&src!==tgt){brDmg(tgt,src,d*.6,'refl');d*=.4}
  if(tgt.sh>0&&!o.pierce){const a=Math.min(tgt.sh,d);tgt.sh-=a;d-=a;if(a>=1)brPop(tgt.x+14,tgt.y-tgt.r-10,'🛡️'+Math.round(a),'#93c5fd',13)}
  d=Math.round(d);if(d<=0)return;tgt.hp-=d;if(src!==tgt&&src.s!==tgt.s&&d>(src.mxH||0)){src.mxH=d;src.mxK=kind==='wp'?((o.w&&o.w.ic)||src.w.ic):kind==='ult'?src.k.ul.ic:kind==='dot'?'🤢':kind==='refl'?'🪞':'💥'}brPsAfter(src,tgt,d,kind,o);if(tgt.bClutch&&!tgt.clutchUsed&&tgt.hp>0&&tgt.hp<tgt.mx*.4){tgt.clutchUsed=1;tgt.st.inv=2;tgt.sh=Math.min(300,tgt.sh+100);brPop(tgt.x,tgt.y-tgt.r-30,'😤 ยังไม่จบ!','#fde68a',16)}if(tgt.k&&tgt.k.phase&&tgt.hp>0){const ph=tgt.hp<tgt.mx*(tgt.ph3||.33)?3:tgt.hp<tgt.mx*(tgt.ph2||.66)?2:1;if(ph>(tgt.ph||1)){tgt.ph=ph;BR.shake=.7;snd('ult');if(ph===2){brBan(tgt.bossF?`👑 PHASE 2 · ${nm1(tgt.p.name)} โกรธแล้ว!`:'🗿 PHASE 2 · โครตโกรธ! เร็วขึ้น แรงขึ้น','#f87171');if(!tgt.bossF)brMiniSum(tgt,2)}else{brBan(tgt.bossF?`👑 PHASE 3 · ${nm1(tgt.p.name)} ร่างสุดท้าย!`:'🗿 PHASE 3 · โครตทุกอย่าง! ไม่ติดสถานะ สกิลไวขึ้น','#c084fc');BR_CC.forEach(k=>delete tgt.st[k]);tgt.st.inv=1.5;brHeal(tgt,tgt.mx*.08);if(tgt.bossF){tgt.ult=100;brPop(tgt.x,tgt.y-tgt.r-46,'👑 FINAL FORM','#c084fc',18)}}}}if(tgt.k&&tgt.k.fem&&!tgt.femOn&&tgt.hp>0&&tgt.hp<tgt.mx*.5){tgt.femOn=1;tgt.fems=[...Array(6)].map((_,j)=>{const a=j/6*6.28+Math.random()*.4;return {x:tgt.x,y:tgt.y,vx:Math.cos(a),vy:Math.sin(a),t:1+j*.4,hp:100,cd:0}});brBan(`♀ ${nm1(tgt.p.name)}: female ×6!`,'#f9a8d4')}if(tgt.k&&tgt.k.rage&&tgt.hp>0){const st=tgt.hp/tgt.mx<.25?2:tgt.hp/tgt.mx<.5?1:0;if(st>(tgt.rgS||0)){tgt.rgS=st;brPop(tgt.x,tgt.y-tgt.r-34,st>1?'💢💢 วีนขึ้นสมอง!':'💢 เริ่มวีน','#f87171',st>1?20:16)}}tgt.taken+=d;if(src!==tgt&&src.s!==tgt.s){if(src.frP==='natee'&&tgt===src.frF&&kind==='wp'&&Math.random()<.3){brPop(tgt.x,tgt.y-tgt.r-24,'👉 จิ้มตูด!','#fde68a',15);const a3=Math.random()*6.28;tgt.vx=Math.cos(a3);tgt.vy=Math.sin(a3);tgt.st.dash=Math.max(tgt.st.dash||0,.8);brDmg(src,tgt,12,'refl')}if(tgt.frP==='smit'&&src===tgt.frF){const o0=tgt.frStack||0;tgt.frStack=Math.min(.25,o0+.01);if(o0<.25&&tgt.frStack>=.25)brPop(tgt.x,tgt.y-tgt.r-30,'💘 เท่สุดแล้ว!','#f9a8d4',14)}if(tgt.bThorn&&!o.release&&!['refl','self','dot'].includes(kind))brDmg(tgt,src,d*.2,'refl');if(src.bBurn&&kind==='wp'&&!tgt.st.poi&&!tgt.st.inv)tgt.st.poi=[10,3];if(src.bFrz&&kind==='wp'&&Math.random()<.08&&!tgt.st.inv&&!(tgt.k.phase&&tgt.ph>=3)){tgt.st.frz=Math.max(tgt.st.frz||0,.6);brPop(tgt.x,tgt.y-tgt.r-16,'❄️','#fff',18)}}if(src!==tgt){src.dealt+=d;if(src.bLs&&src.hp>0)src.hp=Math.min(src.mx,src.hp+d*src.bLs);if(!src.field&&!src.hb&&!o.noUlt)src.ult=Math.min(100,src.ult+Math.min(15,d/12))}if(!tgt.hb)tgt.ult=Math.min(100,tgt.ult+Math.min(20,d/9));
  snd(d>=60?'big':'hit');if(kind==='wp'&&o.w)brOnHit(src,tgt,d,o.w);if(o.merge){const M=tgt.mrgFx;if(M&&M.life>.75&&BR.fx.includes(M)){M.v+=d;M.t='👊 -'+M.v;M.life=1.1;M.x=tgt.x;M.y=tgt.y-tgt.r-6}else{const fx={x:tgt.x,y:tgt.y-tgt.r-6,t:'👊 -'+d,c:'#e9d5ff',sz:18,life:1.1,v:d};BR.fx.push(fx);tgt.mrgFx=fx}}else brPop(tgt.x+(Math.random()*24-12),tgt.y-tgt.r,(crit?'💥':'')+'-'+d,d>=150?'#fbbf24':kind==='refl'?'#c4b5fd':'#ff5a5f',d>=150?30:d>=60?22:16);
  if(tgt.hp<=0){if(tgt.rev){tgt.hp=Math.round(tgt.mx*tgt.rev);tgt.rev=0;tgt.revUsed=1;tgt.st={inv:1.2};tgt.ult=0;brBan(`✨ ${nm1(tgt.p.name)} ฟื้นคืนชีพ!`,'#fde68a');snd('win')}else{tgt.hp=0;brPsDeath(tgt);if(BR.surv&&tgt.s===1){svKill(tgt);return}snd('ko');brPop(tgt.x,tgt.y-tgt.r-30,'K.O.!','#fde68a',30);if(src!==tgt&&src.s!==tgt.s){src.kos=(src.kos||[]).filter(t=>BR.time-t<8);src.kos.push(BR.time);if(src.kos.length>=2)brBan(src.kos.length>=3?`🔥 TRIPLE K.O.! ${nm1(src.p.name)}`:`💥 DOUBLE K.O.! ${nm1(src.p.name)}`,'#fde68a')}if(!brSideAlive(tgt.s))brEnd(1-tgt.s);else{brFeed(`💀 ${nm1(tgt.p.name)} ตกรอบ`);brPop(tgt.x,tgt.y,'💀','#fff',30);brNext(tgt.s)}}}}
function brShot(f,ang,d,o={}){const w=o.w,sp=(w&&w.spd)||(o.boom?260:320);BR.pj.push({o:f,x:f.x,y:f.y,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,sp,d,ic:o.ic||(w&&w.icR?w.icR[Math.floor(Math.random()*w.icR.length)]:null)||(w&&w.ic)||f.w.ic,b:o.b||0,life:o.boom?2.4:3,w,boom:o.boom,hom:w&&w.homing,sz:(w&&w.size)||16,hit:0,kid:o.kid,...(w&&w.sine&&o.j!=null?{wd:-o.j*18,wo:0,x:f.x-Math.cos(ang)*o.j*18,y:f.y-Math.sin(ang)*o.j*18}:{})})}
function brAng(f){const g=brFoe(f);return Math.atan2(g.y-f.y,g.x-f.x)}
function brEff(f,e,m=1){const g=brFoe(f);
  for(const k in e){const v=e[k];switch(k){
   case'heal':brHeal(f,v*m);break;case'healPct':brHeal(f,f.mx*v*m);break;
   case'invuln':f.st.inv=v;break;case'freeze':if(!g.st.inv){g.st.frz=v;brPop(g.x,g.y-g.r-16,'🧊','#fff',22)}break;case'sleep':f.st.frz=v;if(f.w&&f.w.fresh){f.fresh=3;brPop(f.x,f.y-f.r-34,'☀️ ตื่นแล้วสดชื่น','#fde68a',13)}brPop(f.x,f.y-f.r-16,'💤','#fff',22);break;
   case'dash':f.st.dash=v;break;case'grow':f.st.grow=v;break;case'shield':f.sh=Math.min(300,f.sh+v*m);break;
   case'cxAb':if(CXAB[f.k.cxK])CXAB[f.k.cxK](f);break;case'cxUl':if(CXUL[f.k.cxK])CXUL[f.k.cxK](f);break;
   case'dulSkill':dulSkill(f);break;case'dulUlt':dulUlt(f);break;
   case'johnSkill':johnSkill(f);break;case'johnUlt':johnUlt(f);break;
   case'agentSkill':f.st.inv=Math.max(f.st.inv||0,2);f.st.dash=Math.max(f.st.dash||0,1);f.cloakT=BR.time+2;f.mag=20;f.rl=0;f.agBoost=5;brPop(f.x,f.y-f.r-26,'🍸 หายตัว · รีโหลด!','#e5e7eb',14);break;
   case'agentUlt':{const E=BR.f.filter(e=>e.s!==f.s&&e.hp>0&&!e.bench&&!e.off).sort((a,b)=>Math.hypot(a.x-f.x,a.y-f.y)-Math.hypot(b.x-f.x,b.y-f.y));f.ulQ=[0,1,2].map(i=>E[i%Math.max(1,E.length)]);f.ulT=.15;f.mag=20;f.rl=0;brBan(`🎯 ${nm1(f.p.name)} · ใบอนุญาตฆ่า`,'#fca5a5');break}
   case'agentRay':{const g=brFoe(f);if(g)agRay(f,Math.atan2(g.y-f.y,g.x-f.x),v*m,{kind:'ab',wd:4});break}
   case'ahExt':BR.f.forEach(e=>{if(e.s!==f.s&&e.hp>0&&!e.bench&&Math.hypot(e.x-f.x,e.y-f.y)<v[2]+e.r){e.ahP=Math.max(e.ahT>BR.time?e.ahP||0:0,v[0]);e.ahT=Math.max(e.ahT||0,BR.time+v[1]);brPop(e.x,e.y-e.r-22,'🩹 แผลค้างเวลา','#c4b5fd',13)}});break;
   case'decoy':trapAdd(BR,f,'gift',f.x,f.y);break;
   case'trapRing':{const g=brFoe(f);if(g){for(let j=0;j<6;j++){const a=j/6*6.28;trapAdd(BR,f,'bag',Math.max(14,Math.min(BR_W-14,g.x+Math.cos(a)*62)),Math.max(14,Math.min(BR_W-14,g.y+Math.sin(a)*62)),f.k.trapIc?{ic:f.k.trapIc,lite:1}:null)}}f.trapAmpT=BR.time+v;break}
   case'chainSwap':if(typeof chainSwap==='function')chainSwap(f);break;
   case'chainSpin':f.spinT=BR.time+v;f.spinA=Math.atan2((f.ty??f.y)-f.y,(f.tx??f.x)-f.x);brPop(f.x,f.y-f.r-30,'🌀 หมุนคู่!','#f9a8d4',16);break;
   case'tapeDash':{const W=BR_W,ds=[[f.x,-1,0],[W-f.x,1,0],[f.y,0,-1],[W-f.y,0,1]].sort((a,b)=>a[0]-b[0])[0];f.vx=ds[1];f.vy=ds[2];f.st.dash=Math.max(f.st.dash||0,1.2);f.noPrankNext=1;f.twCd=0;break}
   case'tapeUlt':f.tapeUltT=BR.time+v;f.pin=null;f.lastWall=null;brPop(f.x,f.y-f.r-30,'👷 ปิดไซต์!','#facc15',16);break;
   case'tele':f.x=40+Math.random()*(BR_W-80);f.y=40+Math.random()*(BR_W-80);brPop(f.x,f.y,'✨','#fff',22);break;
   case'burst':for(let j=0;j<v[0];j++)brShot(f,j/v[0]*Math.PI*2,v[1]*m,{ic:'💥'});break;
   case'shoot':{const a=brAng(f);for(let j=0;j<v[0];j++)brShot(f,a+(j-(v[0]-1)/2)*.12,v[1]*m,{ic:f.k.ul.ic});break}
   case'bomb':BR.bombs.push({o:f,t:v[0],d:v[1]*m,r:v[2],self:v[3]});break;
   case'poison':g.st.poi=[v[0]*m,v[1]];brPop(g.x,g.y-g.r-16,'🤢','#fff',20);break;
   case'confuse':if(!g.st.inv)g.st.conf=v;break;case'dmgUp':f.st.dmgUp=[v[0],v[1]];break;case'slow':g.st.slow=v;break;
   case'swapHp':{const a=f.hp/f.mx,b=g.hp/g.mx;f.hp=Math.max(1,Math.round(b*f.mx));g.hp=Math.max(1,Math.round(a*g.mx));brBan('🔄 สลับ HP!','#fde68a');break}
   case'equalize':{const a=(f.hp/f.mx+g.hp/g.mx)/2;f.hp=Math.max(1,Math.round(a*f.mx));g.hp=Math.max(1,Math.round(a*g.mx));brBan('⚖️ HP เท่ากันแล้ว!','#fde68a');break}
   case'coin':if(Math.random()<.5){brPop(f.x,f.y-f.r-20,'🍀 ออกหัว!','#86efac',18);brEff(f,v[0],m)}else{brPop(f.x,f.y-f.r-20,'💀 ออกก้อย','#fca5a5',18);brEff(f,v[1],m)}break;
   case'summon':for(let j=0;j<v[0];j++){const a=Math.random()*6.28;BR.mins.push({o:f,x:f.x,y:f.y,vx:Math.cos(a),vy:Math.sin(a),t:v[1],d:v[2]*m,cd:0,ic:f.k.ul.ic})}break;
   case'rewind':if(BR.ot>=3){brPop(f.x,f.y-f.r-18,'⏪ ใช้ไม่ได้','#a5f3fc',14);break}{const n=Math.round(v*4),h=f.hist[Math.max(0,f.hist.length-n)];if(h&&h>f.hp){brPop(f.x,f.y-f.r-18,'⏪ +'+(h-f.hp),'#a5f3fc',20);f.hp=h}else brPop(f.x,f.y-f.r-18,'⏪','#a5f3fc',20);delete f.st.poi;break}
   case'pull':{const a=brAng(f);g.vx=-Math.cos(a);g.vy=-Math.sin(a);g.st.dash=.6;break}
   case'knock':{const a=brAng(f);g.vx=Math.cos(a);g.vy=Math.sin(a);g.st.dash=1;break}
   case'reflect':f.st.reflect=v;break;case'nuke':brDmg(f,g,v*m,'ult');break;case'field':brFieldStart(f);break;case'crash3':f.jmp={n:3,t:0};brBan(`🦘 ${nm1(f.p.name)} · กระโดดถล่ม!`,'#fde68a');break;case'drunkCrash':f.dcr={t:0,ang:brAng(f)};brBan(`🍻 ${nm1(f.p.name)} · พุ่งเมา!`,'#fde68a');break;case'beer2':f.b2T=v;brPop(f.x,f.y-f.r-34,'🍺🍺 ปาเบิ้ล','#fde68a',14);break;case'holdbomb':f.hb={t:0,fuse:null};brPop(f.x,f.y-f.r-26,'💣 ถือระเบิด!','#fca5a5',16);break;case'wave':BR.rings.push({o:f,w:f.w,x:f.x,y:f.y,r:f.r,max:v[1]+f.r,hit:0,life:.45,dd:v[0]*m});break;case'shark':f.shark={t:0,ang:brAng(f)};f.zc=0;f.asl=0;brBan(`🦈 ${nm1(f.p.name)} · ฉลามพุ่ง!`,'#7dd3fc');break;case'revive':if(!f.revUsed)f.rev=Math.max(f.rev,v);break;
   case'randomAb':{const ks=Object.keys(BR_K).filter(n=>n!==f.p.name&&!BR_K[n].ab.e.randomAb),k2=BR_K[rgPick(ks)];brPop(f.x,f.y-f.r-34,`${k2.ab.ic} ${k2.ab.n}`,'#fde68a',14);brEff(f,k2.ab.e,m);break}
   case'randomUlt':{const ks=Object.keys(BR_K).filter(n=>n!==f.p.name&&!BR_K[n].ul.e.randomUlt&&!BR_K[n].ul.e.copyUlt),k2=BR_K[rgPick(ks)];brBan(`${k2.ul.ic} ${k2.ul.n}${v>1?' ×'+v:''}!`,'#fde68a');brEff(f,k2.ul.e,v*m);break}
   case'copyAb':if(!g.k.ab.e.copyAb){brPop(f.x,f.y-f.r-34,`📝 ${g.k.ab.n}`,'#fde68a',14);brEff(f,g.k.ab.e,m)}break;
   case'copyUlt':if(!g.k.ul.e.copyUlt){brBan(`🧠 ก๊อป ${g.k.ul.n}!`,'#fde68a');brEff(f,g.k.ul.e,m)}break;
   case'cleanse':['frz','conf','slow','poi'].forEach(x=>delete f.st[x]);break;case'selfDmg':f.hp=Math.max(1,f.hp-Math.round(v));brPop(f.x,f.y-f.r,'-'+v,'#fca5a5',18);break;
   case'revenge':brDmg(f,g,Math.min(v[1],f.taken*v[0])*m,'ult');break;
   case'execute':if(g.hp/g.mx<v){brBan('🖥️ ปิดโปรแกรม!','#fca5a5');g.hp=1;brDmg(f,g,99999,'ult')}else brDmg(f,g,150*m,'ult');break;
   case'multiHit':for(let j=0;j<v[0];j++)brDmg(f,g,v[1]*m,'hit');break;
   case'truck':{const dir=Math.random()<.5?1:-1;BR.trucks.push({o:f,y:Math.max(26,Math.min(BR_W-26,g.y)),dir,t:.75,x:dir>0?-50:BR_W+50,d:v*m,hit:0});brBan(`🚚 ${nm1(f.p.name)}: ROAD RAGE!`,'#fca5a5');break}
   case'holy':{brHeal(f,v[0]*m);BR.beams.push({x1:g.x,y1:0,x2:g.x,y2:g.y,col:'#fef9c3',life:.4,wd:14});brDmg(f,g,v[1]*m,'ult');break}
   case'keys':{const a=brAng(f),L=['Q','W','E','R','A','S','D','F','Z','X','C','V','Esc','Ctrl','⌫','⏎','Tab','F5'];for(let j=0;j<v[0];j++)brShot(f,a+(Math.random()-.5)*.55,v[1]*m,{ic:rgPick(L)});break}
   case'www':{const ks=Object.keys(BR_K).filter(n=>n!==f.p.name&&!['randomUlt','copyUlt','www','revive','rewind','swapHp','equalize','coin','majorUp','kbm','ulSwap','focus'].some(x=>BR_K[n].ul.e[x])),pk=rgShuf(ks).slice(0,v);brBan(`🎲 ${pk.map(n=>BR_K[n].ul.ic+' '+BR_K[n].ul.n).join(' + ')}`,'#fde68a');pk.forEach(n=>brEff(f,BR_K[n].ul.e,.6*m));break}
   case'paperSpawn':for(let j=0;j<v;j++)if((BR.papers=BR.papers||[]).length<6){const a=Math.random()*6.28,r=50+Math.random()*90;BR.papers.push({o:f,x:Math.max(24,Math.min(BR_W-24,f.x+Math.cos(a)*r)),y:Math.max(24,Math.min(BR_W-24,f.y+Math.sin(a)*r)),t:12})}break;
   case'timestop':BR.ts={o:f,t:v,acc:new Map()};f.st.dash=v;brEn(f).forEach(e=>{e.st.frz=Math.max(e.st.frz||0,v)});brBan(`⏸️ ${nm1(f.p.name)}: หยุดเวลา ${v} วินาที!`,'#c4b5fd');break;
   case'hot':f.st.hot=[v[0]*m,v[1]];brPop(f.x,f.y-f.r-16,'📞💞','#f9a8d4',18);break;
   case'judge':{const dd=g.hp*.15+v;delete g.st.dmgUp;g.sh=0;brPop(g.x,g.y-g.r-20,'🔨 ตัดสิน!','#fde68a',18);brDmg(f,g,dd*m,'ult');break}
   case'blitz':f.st.dash=2;for(let j=0;j<v[0];j++)BR.lobs.push({o:f,w:{ic:'💣'},x:g.x+(Math.random()-.5)*60,y:g.y+(Math.random()-.5)*60,t:.7+j*.25,r:38,dd:v[1]*m});break;
   case'dday':brBan('✈️ D-Day! ระวังระเบิด!','#fca5a5');for(let j=0;j<v[0];j++)BR.lobs.push({o:f,w:{ic:'💣'},x:Math.max(30,Math.min(BR_W-30,g.x+(Math.random()-.5)*150)),y:Math.max(30,Math.min(BR_W-30,g.y+(Math.random()-.5)*150)),t:.8+j*.2,r:46,dd:v[1]*m});break;
   case'orbX':f.st.orbX=v;break;
   case'draw':{const c=1+Math.floor(Math.random()*13),L=c===1?'A':c>10?['J','Q','K'][c-11]:String(c);brPop(f.x,f.y-f.r-40,`🎴 ${L}`,'#fde68a',22);if(c===1)brHeal(f,110*m);else if(c>10){brDmg(f,g,100*m,'ult');if(!g.st.inv)g.st.frz=1}else brDmg(f,g,c*9*m,'ult');break}
   case'royal':{const a=brAng(f),S=['🃏','♠️','♥️','♦️','♣️'];brBan('🃏 ROYAL FLUSH!','#fde68a');for(let j=0;j<5;j++)brShot(f,a+(j-2)*.35,v*m,{ic:S[j],w:{homing:1,size:24,spd:300,ic:S[j]}});break}
   case'swapPos':{const x0=f.x,y0=f.y;f.x=g.x;f.y=g.y;g.x=x0;g.y=y0;if(!g.st.inv)g.st.conf=v;brPop(f.x,f.y-f.r-20,'🤥 สลับที่!','#fde68a',16);break}
   case'silence':if(!g.st.inv){g.st.sil=v;brPop(g.x,g.y-g.r-20,'🤐 ใบ้!','#fde68a',18)}break;
   case'quiz':{let ok=0;for(let j=0;j<v[0];j++){if(Math.random()<.5){ok++;brDmg(f,g,v[1]*m,'ult')}}brBan(`📚 ติวเข้ม! ${g?nm1(g.p.name):''} ตอบผิด ${ok}/${v[0]} ข้อ`,'#fde68a');break}
   case'dr':f.st.dr=[v[0],v[1]];brPop(f.x,f.y-f.r-20,'🫡 อยู่เป็น','#93c5fd',16);break;
   case'parry':f.st.parry=v;brPop(f.x,f.y-f.r-20,'🥋 ตั้งท่า','#fde68a',16);break;
   case'argue':{const a=brAng(f);g.vx=-Math.cos(a);g.vy=-Math.sin(a);g.st.dash=.6;f.st.argue=v;break}
   case'assist':f.sh=Math.min(300,f.sh+v[0]*m);f.ult=Math.min(100,f.ult+20);BR.f.filter(x=>x.s===f.s&&x.bench&&x.hp>0).forEach(x=>x.hp=Math.min(x.mx,x.hp+v[1]));break;
   case'leap':{const a=brAng(f),D=f.r+g.r+4;f.x=g.x-Math.cos(a)*D;f.y=g.y-Math.sin(a)*D;BR.booms.push({x:g.x,y:g.y,r:50,life:.35});brDmg(f,g,v*m,'hit');g.vx=Math.cos(a);g.vy=Math.sin(a);g.st.dash=1;break}
   case'singRoll':if(Math.random()<.5){brPop(f.x,f.y-f.r-34,'🌋 แผ่นดินไหว!','#fdba74',16);BR.shake=.45;snd('boom');brEn(f).forEach(e=>{if(!e.st.inv)brDmg(f,e,TH_Q*m,'hit')});for(let j=0;j<3;j++){const hit=Math.random()<.65,a=Math.random()*6.28,d=hit?Math.random()*14:70+Math.random()*60;BR.lobs.push({o:f,w:{ic:'🪨'},x:Math.max(30,Math.min(BR_W-30,g.x+Math.cos(a)*d)),y:Math.max(30,Math.min(BR_W-30,g.y+Math.sin(a)*d)),t:.7+j*.3,r:40,dd:TH_B*m})}}else{if(!g.st.inv){g.st.hyp=Math.max(g.st.hyp||0,2);g.hypF=1;brPop(g.x,g.y-g.r-20,'😍 หลงเสียงเพลง','#f9a8d4',18)}}break;    case'mic':f.mic={t:v};brBan(`🎙️ ${nm1(f.p.name)} · ไมค์ทอง!`,'#fde68a');break;    case'focus':{f.focus={t:0,x0:f.x,y0:f.y,tg:g};brPop(g.x,g.y-g.r-22,'🎯 LOCKED','#f87171',16);break}    case'kbm':{const L=['Q','W','E','R','A','S','D','F','Z','X','C','V','Esc','Ctrl','⌫','⏎','Tab','F5','{}','</>',';','01'],n=Math.round(RN_K0+RN_K1*(1-f.hp/f.mx));f.kbm={t:v,n,dn:0,L};brBan(`⌨️ KEYBOARD MANIAC ×${n}`,'#93c5fd');break}    case'ulSwap':{const K=BR_K[f.p.name];if(K&&K.ul2){const nx=f.k.ul.n===K.ul.n?K.ul2:K.ul;f.k=Object.assign({},f.k,{ul:nx})}break}    case'night':BR.nightO=f;BR.nightT=Math.max(BR.nightT||0,v);brBan(`🌑 ${nm1(f.p.name)} · ราตรีนิรันดร์`,'#c4b5fd');break;    case'majorUp':{brBan(`🔥 MAJOR UPDATE · ${nm1(f.p.name)}`,'#fb923c');BR.shake=.4;brEn(f).forEach(e=>{e.nrfT=BR.time+6;e.nrfM=.75;brPop(e.x,e.y-e.r-20,'⬇️ nerfed','#fca5a5',14)});brEff(f,{www:v},m);break}    case'cheese':{f.cheese={x:g.x,y:g.y,t:1.8};brPop(g.x,g.y-g.r-20,'🧀 ไปเลยลูกๆ!','#fde68a',16);brRatAdd(f,2,1);snd('squeak');break}    case'ratArmy':{const dx=g.x-f.x,dy=g.y-f.y,hz=Math.abs(dx)>=Math.abs(dy),sg=hz?Math.sign(dx)||1:Math.sign(dy)||1;f.ratW={hz,sg,p:sg>0?-20:BR_W+20,hit:new Set()};f.crownT=7.5;brBan(`🐀👑 ${nm1(f.p.name)} · กองทัพหนู!`,'#d6b88a');snd('squeak');break}    case'quake':BR.rings.push({o:f,w:{ic:'💢'},x:f.x,y:f.y,r:f.r,max:140,hit:0,life:.5,dd:v*m});BR.shake=.3;break;
   case'stare':if(!g.st.inv){g.st.vul=[v[0],v[1]];brPop(g.x,g.y-g.r-20,'👀 โดนจ้อง','#f9a8d4',16)}break;
   case'charm':if(!g.st.inv){g.st.dis=v;if(f.k.fans)brFan(f);const a=brAng(f);g.vx=-Math.cos(a);g.vy=-Math.sin(a);brPop(g.x,g.y-g.r-20,'😍 ตาพร่า','#f9a8d4',16)}break;
   case'hypno':if(!g.st.inv){g.st.hyp=v;if(f.k.fans){brFan(f);brFan(f)}brPop(g.x,g.y-g.r-20,'😍 โดนสะกด','#f9a8d4',20)}break;
   case'hide':{f.st.inv=v;const cs=[[40,40],[BR_W-40,40],[40,BR_W-40],[BR_W-40,BR_W-40]],c=cs.reduce((a,b)=>Math.hypot(b[0]-g.x,b[1]-g.y)>Math.hypot(a[0]-g.x,a[1]-g.y)?b:a);f.x=c[0];f.y=c[1];f.ult=Math.min(100,f.ult+15);brPop(f.x,f.y-f.r-20,'🚪 เก็บตัว','#e5e7eb',16);break}
   case'penalty':brPop(f.x,f.y-f.r-30,'🥅 จุดโทษ!','#fde68a',18);brShot(f,brAng(f),v*m,{ic:'⚽',b:3,w:{size:44,spd:520,ic:'⚽',bounceUp:.3}});break;
   case'charge':for(let j=0;j<v[0];j++){if(g.hp<=0)break;const a=Math.atan2(g.y-f.y,g.x-f.x),x0=f.x,y0=f.y;f.x=Math.max(30,Math.min(BR_W-30,g.x+Math.cos(a)*(f.r+g.r+10)));f.y=Math.max(30,Math.min(BR_W-30,g.y+Math.sin(a)*(f.r+g.r+10)));BR.beams.push({x1:x0,y1:y0,x2:f.x,y2:f.y,col:'#e5e7eb',life:.3,wd:6});brDmg(f,g,v[1]*m,'ult')}break;
   case'swipe':{const a=brAng(f),R2=f.r+95;(BR.cones=BR.cones||[]).push({x:f.x,y:f.y,a,r:R2,sp:.9,life:.28});if(Math.hypot(g.x-f.x,g.y-f.y)<R2+g.r){brDmg(f,g,v[0]*m,'hit');if(!g.st.inv){g.st.sl3=Math.max(g.st.sl3||0,v[1]);brPop(g.x,g.y-g.r-20,'🐌 −30%','#93c5fd',14)}}break}
   case'flag':(BR.zones=BR.zones||[]).push({o:f,x:f.x,y:f.y,r:v[1],t:v[0]});break;
   case'bossMove':{f.bm=((f.bm||0)%3)+1;if(f.bm===1){brPop(f.x,f.y-f.r-34,'💥 โครตกระแทก','#fde68a',15);BR.rings.push({o:f,w:{ic:'💥'},x:f.x,y:f.y,r:f.r,max:160,hit:0,life:.55,dd:55*m});BR.shake=.4}
     else if(f.bm===2){brPop(f.x,f.y-f.r-34,'☄️ โครตอุกกาบาต','#fde68a',15);for(let j=0;j<5;j++)BR.lobs.push({o:f,w:{ic:'☄️'},x:Math.max(30,Math.min(BR_W-30,g.x+(Math.random()-.5)*110)),y:Math.max(30,Math.min(BR_W-30,g.y+(Math.random()-.5)*110)),t:.8+j*.18,r:42,dd:38*m})}
     else{brPop(f.x,f.y-f.r-34,'🗿 โครตพุ่งชน','#fde68a',15);brEff(f,{charge:[3,32]},m)}break}
   case'judgment':{brBan('⚖️ FINAL JUDGMENT!','#facc15');BR.shake=.9;for(let j=0;j<8;j++)BR.lobs.push({o:f,w:{ic:'⚖️'},x:Math.max(30,Math.min(BR_W-30,g.x+(Math.random()-.5)*170)),y:Math.max(30,Math.min(BR_W-30,g.y+(Math.random()-.5)*170)),t:.6+j*.15,r:48,dd:42*m});brDmg(f,g,110*m,'ult');brHeal(f,140*m);break}
   case'bossWave':BR.rings.push({o:f,w:{ic:'👑'},x:f.x,y:f.y,r:f.r,max:150,hit:0,life:.5,dd:v*m});BR.shake=.3;break;
   case'bedPush':brShot(f,brAng(f),v[0]*m,{ic:'🛏️',w:{size:34,spd:230,ic:'🛏️',fx:{knock:1}}});brHeal(f,v[1]*m);break;
   case'unsplint':f.st.unsp=v;f.w={n:'หมัด',ic:'👊',k:'melee',d:15,multi:3,fx:{knock:1}};BR.shake=.4;brPop(f.x,f.y-f.r-40,'💪 ถอดเฝือก!','#fde68a',18);break;
   case'rush':f.rush={n:v[0],d:v[1]*m,fin:v[2]*m,t:0};break;
   case'sleepCtr':f.st.frz=Math.max(f.st.frz||0,v);f.st.ctr=v;f.st.slp=v;brPop(f.x,f.y-f.r-16,'💤','#fff',22);break;
   case'erratic':if(!g.st.inv&&!(g.k.phase&&g.ph>=3)){g.st.conf=Math.max(g.st.conf||0,v);g.st.err=v;brPop(g.x,g.y-g.r-20,'😵‍💫 มึน!','#fde68a',18)}break;
   case'mood':brEff(f,rgPick([{heal:100},{nuke:100},{sleep:1.5},{dmgUp:[1.5,4]}]),m);break}}}
function brEnd(w){if(BR.over)return;BR.over={w,t:0};try{const B=BR;if(!B.sim&&!B.replay&&!B.manNS){try{const lk=SECRET.filter(p=>!p.pcm&&!p.codeOnly&&!secUnlocked().includes(p.name));if(false&&lk.length){const sp=rgPick(lk),u=secUnlocked();u.push(sp.name);secSave(u);setTimeout(()=>{try{brBan(`✨ ปลดล็อกตัวลับ: ${nm1(sp.name)}!`,'#fde68a');snd('win')}catch(e){}},900)}}catch(e){}B.f.filter(f=>f.s!==w&&f.bossD).forEach(f=>bossMark('bossBeat',f.bossD.k));achInc('brN');const st=achSt();if(B.n===3)st.br3=1;if(B.rivs&&B.rivs.length)st.riv=1;if(B.f.some(f=>f.s===w&&f.hp>0&&!f.bench&&f.hp/f.mx<=.05))st.clutch=1;if(B.sdMsg)st.sd=1;if(BR_SPEED>=4)st.x4=1;if(B.sup&&B.sup.some(S=>S&&S.n>=1))st.sup1=1;if(B.sup&&B.sup.some(S=>S&&S.n>=5))st.sup5=1;achSet('achStat',st);setTimeout(achCheck,1500)}}catch(e){}{const L=BR.f.find(f=>f.s!==w&&f.hp<=0&&!f.bench)||BR.f.find(f=>f.s!==w);BR.kc={x:L.x,y:L.y}}snd('win');const T=BR.f.filter(x=>x.s===w),wn=brWins();if(!BR.replay&&!BR.manNS){T.forEach(f=>wn[f.p.name]=(wn[f.p.name]||0)+1);try{localStorage.setItem('brWins',JSON.stringify(wn))}catch(e){}}brBan(BR.surv?'💀 GAME OVER':T.length>1?`🏆 ทีม${w?'แดง':'เหลือง'}ชนะ!`:`🏆 ${nm1(T[0].p.name)} ชนะ!`,'#fde68a')}
function brOnHit(f,g,d,w){const x=w.fx;if(!x)return;let F=x;if(x.rnd)F=rgPick([{slow:1},{knock:1},{poi:[10,3]},{conf:[1,.8]},{heal:10}]);
  if(F.knock){const a=Math.atan2(g.y-f.y,g.x-f.x);g.vx=Math.cos(a);g.vy=Math.sin(a);g.st.dash=Math.max(g.st.dash||0,.5)}
  if(F.slow&&!g.st.inv)g.st.slow=Math.max(g.st.slow||0,F.slow);if(F.frz&&Math.random()<F.frz[0]&&!g.st.inv){g.st.frz=F.frz[1];brPop(g.x,g.y-g.r-16,'🧊','#fff',18)}
  if(F.conf&&Math.random()<F.conf[0]){g.st.conf=Math.max(g.st.conf||0,F.conf[1]);if(f.k.fans)brFan(f)}if(F.poi)g.st.poi=[F.poi[0],F.poi[1]];
  if(F.ls)brHeal(f,d*F.ls);if(F.heal)brHeal(f,F.heal);if(F.stack)f.wStack=Math.min(40,f.wStack+F.stack);if(F.mark)g.vuln=Math.min(.3,(g.vuln||0)+F.mark);
  if(F.delay&&g.abT!=null){g.abT+=F.delay;brPop(g.x,g.y-g.r-16,'⏳','#a5f3fc',14)}if(F.suit){const S=rgPick(['♥️','♦️','♣️','♠️']);brPop(g.x+14,g.y-g.r-16,S,'#fff',16);if(S==='♥️')brHeal(f,12);else if(S==='♦️')f.ult=Math.min(100,f.ult+6);else if(S==='♣️')brDmg(f,g,d*.5,'hit');else g.vuln=Math.min(.3,(g.vuln||0)+.04)}if(F.hop){f.st.dash=1;f.vx=-f.vx;f.vy=-f.vy}if(F.shieldGain)f.sh=Math.min(300,f.sh+F.shieldGain);if(F.ult)f.ult=Math.min(100,f.ult+F.ult)}
function brWd(f){const w=f.w;let d=w.rand?w.rand[0]+Math.random()*(w.rand[1]-w.rand[0]):w.d;d+=f.wStack;if(w.fx&&w.fx.underdog&&f.hp/f.mx<brFoe(f).hp/brFoe(f).mx)d*=1.6;if(w.fx&&w.fx.scale){const r=brFoe(f).hp/brFoe(f).mx-f.hp/f.mx;d*=Math.max(.6,Math.min(1.9,1+r*1.3))}if(w.fresh&&f.fresh>0)d*=1.5;if(f.critNext){f.critNext=0;d*=2;brPop(f.x,f.y-f.r-34,'💥 หล่อคริ ×2','#fde68a',15)}return d}
function brFan(f){f.fanL=f.fanL||[];if(f.fanL.length>=4)return;f.fanL.push({a:Math.random()*6.28});brPop(f.x,f.y-f.r-20,'💕 แฟนคลับ +1','#f9a8d4',13)}
function brFanPos(f,b,R){const a=b.a+BR.time*1.2;return [f.x+Math.cos(a)*(R+26),f.y+Math.sin(a)*(R+26)]}
function brFemDmg(f,b,d){d=Math.round(d);if(d<=0||b.hp<=0)return;b.hp-=d;brPop(b.x,b.y-14,'-'+d,'#f9a8d4',12);if(b.hp<=0){brPop(b.x,b.y,'💔','#fff',18);f.fems=f.fems.filter(x=>x!==b);if(!f.fems.length)brFeed(`♀ female ของ ${nm1(f.p.name)} หมดแล้ว`)}}
function brFemHit(q){for(const f of BR.f){if(!f.femOn||f.s===q.o.s||f.hp<=0)continue;for(const b of f.fems)if(Math.hypot(q.x-b.x,q.y-b.y)<11+q.sz/2)return [f,b]}return null}
function brFem(f,dt){const m=(BR.sd||0)+12;for(const b of f.fems.slice()){b.cd-=dt;for(const g of brEn(f))if(b.cd<=0&&Math.hypot(g.x-b.x,g.y-b.y)<g.r*(g.st.grow?1.5:1)+11){b.cd=.5;brFemDmg(f,b,20*brMul(g))}if(b.hp<=0)continue;if(Math.random()<dt*.6){const a=Math.atan2(b.vy,b.vx)+(Math.random()-.5)*1.6;b.vx=Math.cos(a);b.vy=Math.sin(a)}b.x+=b.vx*95*dt;b.y+=b.vy*95*dt;if(b.x<m){b.x=m;b.vx=Math.abs(b.vx)}if(b.x>BR_W-m){b.x=BR_W-m;b.vx=-Math.abs(b.vx)}if(b.y<m){b.y=m;b.vy=Math.abs(b.vy)}if(b.y>BR_W-m){b.y=BR_W-m;b.vy=-Math.abs(b.vy)}
  b.t-=dt;if(b.t>0)continue;b.t=2.6;const g=brEn(f).reduce((a,c)=>!a||Math.hypot(c.x-b.x,c.y-b.y)<Math.hypot(a.x-b.x,a.y-b.y)?c:a,null);if(!g)continue;const an=Math.atan2(g.y-b.y,g.x-b.x);BR.pj.push({o:f,x:b.x,y:b.y,vx:Math.cos(an)*300,vy:Math.sin(an)*300,sp:300,d:6,ic:'💅',b:0,life:2.5,w:null,boom:0,hom:0,sz:14,hit:0})}}
const BR_CC=['frz','conf','slow','sl3','dis','sil','hyp'];
function brMiniSum(f,n){for(let j=0;j<n;j++){const p=rgPick(draftPool().filter(q=>q.name!==f.p.name)),im=new Image();im.src=p.img;const a=Math.random()*6.28;BR.mins.push({o:f,x:f.x,y:f.y,vx:Math.cos(a),vy:Math.sin(a),t:15,d:9,cd:0,ic:'🗿',img:im,nm:nm1(p.name),pn:p.name,abT:2+Math.random()*2});brPop(f.x,f.y-f.r-20,`🗿 เรียก ${nm1(p.name)} จิ๋ว!`,'#fde68a',13)}}
let BR_PHB=2.4;
const BR_MINI_NO=['timestop','rewind','swapHp','equalize','revive','copyAb','randomAb'];
function brMiniAb(m){const k=BR_K[m.pn];if(!k||m.o.hp<=0)return;const e={};for(const x in k.ab.e)if(!BR_MINI_NO.includes(x))e[x]=k.ab.e[x];brPop(m.x,m.y-26,`${k.ab.ic} ${k.ab.n}`,'#fde68a',13);brFeed(`🗿 ${m.nm} จิ๋ว: ${k.ab.ic} ${k.ab.n}`);if(!Object.keys(e).length)return;
  const o=m.o,P=Object.create(o,{x:{value:m.x,writable:true},y:{value:m.y,writable:true},hp:{get(){return o.hp},set(v){o.hp=v}},sh:{get(){return o.sh},set(v){o.sh=v}},ult:{get(){return o.ult},set(v){o.ult=v}}});try{brEff(P,e,.6)}catch(err){}}
function brOrbN(f){const w=f.w;return Math.min(9,(w.c||2)+(w.gang?Math.min(4,Math.floor((BR.bt||0)/8)):0)+(f.st.orbX?2:0))}
function brWeapon(f,g,dt,R){const B=BR,w=f.w,gR=g.r*(g.st.grow?1.5:1),dist=Math.hypot(f.x-g.x,f.y-g.y);if(f.st.dis){if(w.cd)f.wT=Math.max(f.wT,.2);return}
  if(f.k.wp.k==='glitch'){f.glT-=dt;if(f.glT<=0){f.glT=6;f.w=brGlitchW();brPop(f.x,f.y-f.r-34,`🐠 ${f.w.ic} ${f.w.n}`,'#a5f3fc',13)}}
  if(w.cd){f.wT-=dt}
  if(w.k==='gun'&&f.wT<=0&&!f.st.oh){f.wT=w.cd*(w.k==='whip'?1:BR_RCD)*(f.bAspd||1);const a=brAng(f),n=(w.c||1)+(f.bProj||0)+(f.b2T>0?1:0),dd=brWd(f)*(w.far?1+Math.min(1,dist/360):1);f.vol=(f.vol||0)+1;if(w.hom7&&f.vol%w.hom7===0){brPop(f.x,f.y-f.r-34,'🎼 โน้ตไล่ล่า!','#c4b5fd',14);const hw={...w,homing:1,spd:220,fx:null,sine:0};for(let j=0;j<10;j++)brShot(f,a+(j-4.5)*.3,dd*TH_HM,{w:hw})}else if(w.chorus&&f.vol%w.chorus===0){brPop(f.x,f.y-f.r-34,'🎶 คอรัส!','#fde68a',14);for(let j=0;j<12;j++)brShot(f,j/12*6.28,dd,{w})}else for(let j=0;j<n;j++)brShot(f,a+(j-(n-1)/2)*(w.spread||.22)+(w.jit?(Math.random()-.5)*w.jit*2:0),dd,{b:w.bounce||0,w,j});if(w.far&&dist>300)brPop(f.x,f.y-f.r-34,'🎯 ระยะไกล!','#fde68a',12);if(w.fresh&&f.fresh>0)f.fresh--;if(w.heat){f.heat=(f.heat||0)+1;if(f.heat>=w.heat){f.heat=0;f.st.oh=1.6;brPop(f.x,f.y-f.r-34,'🔥 ปืนร้อน!','#fca5a5',14)}}}
  if(w.k==='boom'&&f.wT<=0){f.wT=w.cd*(w.k==='whip'?1:BR_RCD)*(f.bAspd||1);const a=brAng(f),n=w.c||1;for(let j=0;j<n;j++)brShot(f,a+(j-(n-1)/2)*.35,brWd(f),{w,boom:1})}
  if(w.k==='orbit'){const n=brOrbN(f),rad=w.rad||22;for(let j=0;j<n;j++){f.orbCd[j]-=dt;const a=B.time*(w.spin||3)+j/n*6.28,ox=f.x+Math.cos(a)*(R+rad),oy=f.y+Math.sin(a)*(R+rad);
    const og=brEn(f).find(e=>Math.hypot(ox-e.x,oy-e.y)<e.r*(e.st.grow?1.5:1)+12);if(f.orbCd[j]<=0&&og){f.orbCd[j]=.5;brDmg(f,og,brWd(f),'wp',{w})}
    if(w.block)B.pj=B.pj.filter(q=>{if(q.o.s===f.s||Math.hypot(q.x-ox,q.y-oy)>=20)return true;brPop(ox,oy,'🛡️','#93c5fd',14);if(w.ret){q.o=f;q.vx=-q.vx;q.vy=-q.vy;q.hom=0;q.boom=0;q.life=1.5;q.x+=q.vx*.05;q.y+=q.vy*.05;return true}return false})}}
  if(w.k==='aura'){const ins=brEn(f).filter(e=>Math.hypot(f.x-e.x,f.y-e.y)<w.r+e.r);if(ins.length){f.auraA+=w.d*dt;if(f.auraA>=8){ins.forEach(e=>brDmg(f,e,f.auraA,'wp',{w}));f.auraA=0}}}
  if(w.k==='trail'){f.trailT-=dt;if(f.trailT<=0){f.trailT=.25;B.pud.push({o:f,w,x:f.x,y:f.y,t:3})}}
  if(w.k==='pulse'&&f.wT<=0){f.wT=w.cd*(w.k==='whip'?1:BR_RCD)*(f.bAspd||1);B.rings.push({o:f,w,x:f.x,y:f.y,r:R,max:w.r+R,hit:0,life:.45})}
  if(w.k==='beam'&&f.wT<=0){f.wT=w.cd*(w.k==='whip'?1:BR_RCD)*(f.bAspd||1);B.beams.push({x1:f.x,y1:f.y,x2:g.x,y2:g.y,col:w.col||'#fff',life:.25});brDmg(f,g,brWd(f),'wp',{w,pierce:w.pierce})}
  if(w.k==='whip'&&f.wT<=0&&dist<R+gR+w.r){f.wT=w.cd*(w.k==='whip'?1:BR_RCD)*(f.bAspd||1);B.beams.push({x1:f.x,y1:f.y,x2:g.x,y2:g.y,col:'#e5e7eb',life:.15,wd:5});brDmg(f,g,brWd(f),'wp',{w})}
  if(w.k==='swipe'){if(f.swp){const S=f.swp;S.t+=dt;const p=Math.min(1,S.t/.2),hi=-1.2+2.4*p;brEn(f).forEach(e=>{if(S.h.has(e)||e.st.inv)return;const d=Math.hypot(e.x-f.x,e.y-f.y);if(d>R+w.r+e.r)return;let da=Math.atan2(e.y-f.y,e.x-f.x)-S.a;while(da>Math.PI)da-=6.28;while(da<-Math.PI)da+=6.28;if(da>=-1.35&&da<=hi+.15){S.h.add(e);brDmg(f,e,brWd(f)*(f.st.dash?1.5:1),'wp',{w})}});if(S.t>=.32)f.swp=null}else if(f.wT<=0&&dist<R+gR+w.r){f.wT=w.cd*(f.bAspd||1);f.swp={t:0,a:brAng(f),h:new Set()}}}   if(w.k==='cone'&&f.wT<=0){const a=brAng(f),hs=brEn(f).filter(e=>{const d=Math.hypot(e.x-f.x,e.y-f.y);if(d>w.r+e.r)return false;let da=Math.atan2(e.y-f.y,e.x-f.x)-a;while(da>Math.PI)da-=6.28;while(da<-Math.PI)da+=6.28;return Math.abs(da)<=w.a+e.r/Math.max(d,1)});if(hs.length){f.wT=w.cd*(w.k==='whip'?1:BR_RCD)*(f.bAspd||1);(B.cones=B.cones||[]).push({x:f.x,y:f.y,a,r:w.r,sp:w.a,life:.28});hs.forEach(e=>brDmg(f,e,brWd(f),'wp',{w}));if(w.burst){f.flN=(f.flN||0)+1;if(f.flN%w.burst===0){f.flQ=2;f.flQT=.12;brPop(f.x,f.y-f.r-34,'📸📸📸 BURST!','#fde68a',14)}}}}
  if(f.flQ>0&&w.k==='cone'){f.flQT-=dt;if(f.flQT<=0){f.flQ--;f.flQT=.12;const a=brAng(f);(B.cones=B.cones||[]).push({x:f.x,y:f.y,a,r:w.r,sp:w.a,life:.22});brEn(f).forEach(e=>{const d=Math.hypot(e.x-f.x,e.y-f.y);if(d>w.r+e.r)return;let da=Math.atan2(e.y-f.y,e.x-f.x)-a;while(da>Math.PI)da-=6.28;while(da<-Math.PI)da+=6.28;if(Math.abs(da)<=w.a+e.r/Math.max(d,1))brDmg(f,e,brWd(f)*RN_BST,'hit')})}}
  if(w.k==='lob'&&f.wT<=0){f.wT=w.cd*(w.k==='whip'?1:BR_RCD)*(f.bAspd||1);B.lobs.push({o:f,w,x:g.x,y:g.y,t:1.1,r:w.r})}
  if(w.k==='wth'&&f.wT<=0){f.wT=w.cd*BR_RCD*(f.bAspd||1);B.wth=B.wth||[];const L=f.x<=g.x;B.wth.push({o:f,w,L,x:f.x,y:g.y,t:0,hit:0,stop:0,s:f.s});snd('ult')}
  if(w.k==='zzz'){f.zzT=(f.zzT??.6)-dt;if(f.zzT<=0){const m=f.zzMul??1;f.zzT=m>=.5?.7+(m-.5):m>=.2?.7:.35;brShot(f,brAng(f)+(Math.random()-.5)*.7,brWd(f),{ic:'Zzz',w:{size:15,spd:w.spd||120,ic:'Zzz',homing:1}})}}
  if(w.k==='summon'&&f.wT<=0){f.wT=w.cd*BR_RCD*(f.bAspd||1);if(B.mins.filter(m=>m.o===f&&m.bey).length<(w.c||3)){const a=Math.random()*6.28;f.beyN=(f.beyN||0)+1;const gd=f.k.ps&&f.k.ps.k==='gold'&&f.beyN%3===0;B.mins.push({o:f,x:f.x,y:f.y,vx:Math.cos(a),vy:Math.sin(a),t:w.t||6,d:brWd(f)*(gd?2:1),cd:0,ic:gd?'🌟':w.ic,bey:1});if(gd)brPsFire(f,'🌟 เบย์ทอง!','#fde68a')}}
  if(w.k==='mine'&&f.wT<=0){f.wT=w.cd*(w.k==='whip'?1:BR_RCD)*(f.bAspd||1);B.mines.push({o:f,w,x:f.x,y:f.y,arm:.6,t:10});if(B.mines.filter(m=>m.o===f).length>4)B.mines.splice(B.mines.findIndex(m=>m.o===f),1)}
  if(w.dog){f.dogT=(f.dogT??2.5)-dt;if(f.dogT<=0){f.dogT=w.dog[0];brShot(f,brAng(f),w.dog[1],{ic:'🐶',w:{size:26,spd:260,ic:'🐶',fx:{knock:1}}});brPop(f.x,f.y-f.r-34,'🐶 ไปเลย!','#fde68a',13)}}
  if(w.k==='stand'){const S=f.sd=f.sd||{x:f.x,y:f.y,n:0,t:0};const busy=!!f.rush;let tx=f.x-(f.s?-1:1)*26,ty=f.y-28;if(busy){const a=Math.atan2(f.y-g.y,f.x-g.x);tx=g.x+Math.cos(a)*(gR+14);ty=g.y+Math.sin(a)*(gR+14)}S.x+=(tx-S.x)*Math.min(1,dt*(busy?14:6));S.y+=(ty-S.y)*Math.min(1,dt*(busy?14:6));
    if(f.rush){const Rr=f.rush;Rr.t-=dt;if(Rr.t<=0&&Math.hypot(S.x-g.x,S.y-g.y)<gR+30){Rr.t=.08;if(Rr.n>0){Rr.n--;brDmg(f,g,Rr.d,'ult');(B.fists=B.fists||[]).push({x:g.x+(Math.random()-.5)*gR*1.4,y:g.y+(Math.random()-.5)*gR*1.4,life:.25})}else{brDmg(f,g,Rr.fin,'ult');const a=Math.atan2(g.y-f.y,g.x-f.x);g.vx=Math.cos(a);g.vy=Math.sin(a);g.st.dash=Math.max(g.st.dash||0,1.2);B.shake=.5;brPop(g.x,g.y-g.r-30,'💥 บ่น!!','#fde68a',24);f.rush=null}}}
    else if(dist<w.r+gR+R){S.t-=dt*(f.bAspd?1/f.bAspd:1);if(S.t<=0){S.t=w.rate||.125;const a=Math.atan2(g.y-S.y,g.x-S.x)+(Math.random()-.5)*.25,sp=420;B.pj.push({o:f,x:S.x,y:S.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,sp,d:brWd(f),ic:'👊',b:0,life:1,w,boom:0,hom:0,sz:18,hit:0,mrg:1,trl:1})}}else S.t=Math.min(S.t,0)}
  if(w.k==='tether'){if(dist<w.r+gR){f.teth+=dt;const dps=w.d*(w.ramp?1+Math.min(2,f.teth/2):1)*(f.st.argue?2:1);f.auraA+=dps*dt;if(f.auraA>=8){brDmg(f,g,f.auraA,'wp',{w});f.auraA=0}}else f.teth=0}}
function brStep(dt){const B=BR;B.time+=dt;try{brSupStep(B,dt)}catch(e){}B.bt=(B.bt||0)+dt;B.ot=B.surv?1:B.bt>40?Math.round((1+(B.bt-40)/20)*10)/10:1;if(!B.surv&&B.bt>40&&!B.otMsg){B.otMsg=1;brBan('🔥 เดือดขึ้นเรื่อยๆ! ดาเมจเพิ่มทุกวินาที','#fca5a5')}if(B.bt>(B.sdAt||150)){if(!B.sdMsg){B.sdMsg=1;brBan('☠️ SUDDEN DEATH! สนามหดตัว','#f87171');snd('hz')}B.sd=Math.min(BR_W*.3,(B.bt-(B.sdAt||150))*9)}
  B.f.forEach(f=>{if(f.jmp&&!B.over&&f.hp>0&&!f.bench){brJumpStep(f,dt);return}if(f.dcr&&!B.over&&f.hp>0&&!f.bench){brDcrStep(f,dt);return}if(f.k.beerP&&f.hp>0&&!f.bench&&!B.over)brBeerStep(f,dt);if(f.k.ult0&&!f.u0){f.u0=1;f.ult=Math.max(f.ult||0,f.k.ult0)}if(f.k.ps&&f.k.ps.k==='perfect'&&!f.pfI){f.pfI=1;B.f.filter(e=>e.s!==f.s&&!e.pfD).forEach(e=>{e.pfD=1;e.mx=Math.round(e.mx*(1-PF_HP));e.hp=Math.min(e.hp,e.mx)})}if(f.hb&&f.hp>0&&!B.over)brHbStep(f,dt);if((f.focus||f.kbm)&&f.hp>0&&!B.over)brRnStep(f,dt);if(f.k.johnP&&f.hp>0&&!B.over&&!f.bench&&!f.off){try{johnStep(f,dt)}catch(e){}}if(f.k.dulP&&f.hp>0&&!B.over&&!f.bench&&!f.off){try{dulStep(f,dt)}catch(e){}}if(f.k.cxK&&f.hp>0&&!B.over&&!f.bench&&!f.off){try{CXSTEP[f.k.cxK](f,dt)}catch(e){console.warn(e)}}if(f.k.wp&&f.k.wp.k==='agent'&&f.hp>0&&!B.over&&!f.bench&&!f.off&&!(B.ts&&B.ts.o.s!==f.s)){try{agentStep(f,dt)}catch(e){}}if((f.k.trapS||f.k.tapeK)&&f.hp>0&&!B.over&&!f.bench&&!f.off){try{trapFStep(f,dt)}catch(e){}}if(KT_ON&&f.p.name===KT.n&&f.hp>0&&!B.over&&!f.bench&&!f.off&&!(B.ts&&B.ts.o.s!==f.s)){try{ktStep(f,dt)}catch(e){}}if(f.bossD&&f.hp>0&&!B.over&&!f.bench){try{brBossStep(f,dt)}catch(e){}}if(f.k.papers&&(f.plv||1)>=4&&f.hp>0&&!B.over&&!f.bench&&!f.off)brPoomStep(f,dt);if(f.k.rat||(f.rats&&f.rats.length)){if(f.hp>0&&!B.over&&!f.bench)brRatStep(f,dt);else if(f.rats&&f.rats.length)f.rats=[]}if(f.hypF&&!(f.st.hyp>0))f.hypF=0;if(f.mic&&f.hp>0&&!B.over){f.mic.t-=dt;if(f.mic.t<=0)f.mic=null;else brEn(f).forEach(e=>{if(!e.st.inv&&Math.hypot(e.x-f.x,e.y-f.y)<TH_R+e.r){if(!(e.st.hyp>0))brPop(e.x,e.y-e.r-20,'😍','#f9a8d4',16);e.st.hyp=Math.max(e.st.hyp||0,.3);e.hypF=1}})}if(f.cfAt&&B.time>=f.cfAt){f.cfAt=0;if(f.hp>0)f.st.conf=Math.max(f.st.conf||0,2)}if(f.shark&&!B.over&&f.hp>0&&!f.bench){brSharkStep(f,dt);return}if(f.field&&!B.over&&f.hp>0){brFieldStep(f,dt);return}if(f.hp<=0||f.bench||B.over)return;const g=brFoe(f),s=f.st;if(!g)return;brPsStep(f,g,dt);
   if(s.unsp&&s.unsp-dt<=0){f.w=f.k.wp;brPop(f.x,f.y-f.r-34,'🦴 ใส่เฝือกกลับ','#e5e7eb',14)}for(const k of ['ctr','slp','err','unsp','inv','frz','dash','grow','conf','slow','sl3','reflect','sil','dis','parry','orbX','argue','hyp','oh'])if(s[k]&&(s[k]-=dt*(f.k.phase&&f.ph>=3&&BR_CC.includes(k)?99:f.bCC&&BR_CC.includes(k)?2:1))<=0)delete s[k];for(const k of ['vul','dr','hot'])if(s[k]&&(s[k][1]-=dt)<=0)delete s[k];if(s.hot){f.hotA=(f.hotA||0)+s.hot[0]*dt;if(f.hotA>=10){brHeal(f,f.hotA);f.hotA=0}}if(f.frP==='kajorn'&&f.frF&&f.frF.hp>0&&!f.frF.bench){f.frT=(f.frT??3)-dt;if(f.frT<=0){f.frT=7;brShot(f,Math.atan2(f.frF.y-f.y,f.frF.x-f.x),24,{ic:'🏐',w:{size:24,spd:380,ic:'🏐',fx:{knock:1}}});brPop(f.x,f.y-f.r-34,'🏐 ตบ!','#86efac',14)}}if(f.frP==='teera'&&f.frF&&f.frF.hp>0&&!f.frF.bench){f.frT=(f.frT??4)-dt;if(f.frT<=0){f.frT=5;const g2=f.frF;if(!g2.st.inv&&!(g2.k.phase&&g2.ph>=3))g2.st.conf=Math.max(g2.st.conf||0,1);brHeal(f,60);brPop(f.x,f.y-f.r-34,'🎶 แซวเพื่อน!','#86efac',14)}}if(f.bRegen){f.rgA=(f.rgA||0)+f.mx*.01*f.bRegen*dt;if(f.rgA>=5){brHeal(f,f.rgA);f.rgA=0}}if(f.bShreg){f.shT=(f.shT??8)-dt;if(f.shT<=0){f.shT=8;f.sh=Math.min(300,f.sh+60)}}if(f.bAura){brEn(f).forEach(g=>{if(Math.hypot(g.x-f.x,g.y-f.y)<90+g.r){f.auA=(f.auA||0)+9*dt;if(f.auA>=8){brDmg(f,g,f.auA,'dot');f.auA=0}}})}if(f.k.mirror){f.mirT=(f.mirT??10)-dt;if(f.mirT<=0){f.mirT=10;s.frz=Math.max(s.frz||0,1);f.sh=Math.min(300,f.sh+80);f.critNext=1;brPop(f.x,f.y-f.r-34,'🪞 ส่องกระจก','#fde68a',15)}}
   if(s.dmgUp&&(s.dmgUp[1]-=dt)<=0)delete s.dmgUp;if(s.poi){f.poiA=(f.poiA||0)+s.poi[0]*dt;if(f.poiA>=8){brDmg(g,f,f.poiA,'dot');f.poiA=0}if(s.poi&&(s.poi[1]-=dt)<=0)delete s.poi}
   if(f.sh>0)f.sh=Math.max(0,f.sh-dt*(B.ot>1?40:15));f.histT+=dt;if(f.histT>=.25){f.histT=0;f.hist.push(f.hp);if(f.hist.length>60)f.hist.shift()}
   if(f.k.zzzP){f.zc=(f.zc||0)+dt;if(f.zc>=6)f.zc=0;if(f.zc<5){f.zzMul=1-f.zc/5;if(f.zc>3.6&&!f.ywn){f.ywn=1;snd('yawn');brPop(f.x,f.y-f.r-24,'🥱','#fff',18)}if(f.zc<1)f.ywn=0;if(f.asl){f.asl=0;brPop(f.x,f.y-f.r-24,'☀️ ตื่น!','#fde68a',13)}}else{f.zzMul=0;if(!f.asl){f.asl=1;snd('snore');brPop(f.x,f.y-f.r-24,'💤 Zzzz','#c4b5fd',16)}s.frz=Math.max(s.frz||0,.05);s.dr=[.2,.05]}}
   if(!s.frz){let v=BR_SPD0*f.sp*(f.pMv||1)*(f.evMv||1)*(f.tpSpdT>BR.time?1.15:1)*(f.tpUlt||1)*(f.k.zzzP?Math.max(.08,f.zzMul??1):1)*(f.inPool&&!(f.k.ps&&f.k.ps.k==='swim')?.55:1)*(B.map==='ice'?1.35:1)*(f.k.splint?(s.unsp?1.25:.8):1)*(f.bSp||1)*(f.k.phase&&f.ph>=2?1.25:1)*(s.dash?1.8:1)*(s.slow?.5:1)*(s.sl3?.7:1)*(s.grow?.85:1);if(s.conf){const a=Math.atan2(f.vy,f.vx)+(Math.random()-.5)*1.4;f.vx=Math.cos(a);f.vy=Math.sin(a)}if(s.err&&Math.random()<dt*4){const a=Math.random()*6.28;f.vx=Math.cos(a);f.vy=Math.sin(a);s.dash=Math.max(s.dash||0,.35)}
    if(B.ts&&B.ts.o===f){const a2=brAng(f);f.vx+=Math.cos(a2)*dt*4;f.vy+=Math.sin(a2)*dt*4}else if(f.k.papers&&B.papers&&B.papers.length){const pp=B.papers.reduce((a,b)=>Math.hypot(b.x-f.x,b.y-f.y)<Math.hypot(a.x-f.x,a.y-f.y)?b:a);const a2=Math.atan2(pp.y-f.y,pp.x-f.x);f.vx+=Math.cos(a2)*dt*2.5;f.vy+=Math.sin(a2)*dt*2.5}
    if(B.surv){if(f.s===1){const P=B.f[0],a2=Math.atan2(P.y-f.y,P.x-f.x);f.vx+=Math.cos(a2)*dt*(f.grunt?7:3);f.vy+=Math.sin(a2)*dt*(f.grunt?7:3)}else if(B.gems&&B.gems.length){const gm=B.gems.reduce((a,b)=>Math.hypot(b.x-f.x,b.y-f.y)<Math.hypot(a.x-f.x,a.y-f.y)?b:a);if(Math.hypot(gm.x-f.x,gm.y-f.y)<220){const a2=Math.atan2(gm.y-f.y,gm.x-f.x);f.vx+=Math.cos(a2)*dt*3;f.vy+=Math.sin(a2)*dt*3}}}
    {const z=(B.zones||[]).find(z=>z.o===f);if(z&&Math.hypot(f.x-z.x,f.y-z.y)>z.r*.55){const a2=Math.atan2(z.y-f.y,z.x-f.x);f.vx+=Math.cos(a2)*dt*5;f.vy+=Math.sin(a2)*dt*5}}
    let _mv=1;if(B.man&&B.mSel===f&&!s.conf){const I=B.mIn,m=Math.hypot(I.x,I.y);if(m>.12){f.vx=I.x/m;f.vy=I.y/m;_mv=Math.min(1,m)}else _mv=s.dash?1:0}
    let n=Math.hypot(f.vx,f.vy);if(n<.2){const r=Math.random()*6.28;f.vx=Math.cos(r);f.vy=Math.sin(r);n=1}f.vx/=n;f.vy/=n;f.x+=f.vx*v*dt*_mv;f.y+=f.vy*v*dt*_mv;const R=f.r*(s.grow?1.5:1);
    {const lo=R+(Math.max(B.sd||0,B.sdD||0)),hi=BR_W-R-(Math.max(B.sd||0,B.sdD||0));if(f.x<lo){f.x=lo;f.vx=Math.abs(f.vx)}if(f.x>hi){f.x=hi;f.vx=-Math.abs(f.vx)}if(f.y<lo){f.y=lo;f.vy=Math.abs(f.vy)}if(f.y>hi){f.y=hi;f.vy=-Math.abs(f.vy)}}
    {const rv=brRivDef(f);if(rv){f.rvT=(f.rvT??3)-dt;if(f.rvT<=0){f.rvT=7;brBan(`${rv.ic} ${nm1(f.p.name)}: ${rv.n}!`,'#facc15');brFeed(`⚔️ ${nm1(f.p.name)}: ${rv.ic} ${rv.n}`);brEff(f,rv.e)}}}
    if(!s.sil)f.abT-=dt;if(f.abT<=0&&(!(B.man&&B.mSel===f)||B.mIn.ab>0)){if(B.man&&B.mSel===f)B.mIn.ab=0;f.abT=f.k.ab.cd*(brRivEnh()?.7:1)*(f.k.phase&&f.ph>=3?.55:1)*(f.bCd||1);brPop(f.x,f.y-f.r-34,`${f.k.ab.ic} ${f.k.ab.n}`,'#fde68a',14);f.abN=(f.abN||0)+1;brFeed(`${f.s?'🔴':'🟡'} ${secDN(f.p)}: ${f.k.ab.ic} ${f.k.ab.n}`);brEff(f,f.k.ab.e,(brRivEnh()?1.5:1)*(f.k.abm||1));if(f.bDbl&&Math.random()<.25){brPop(f.x,f.y-f.r-48,'🎲 ซ้ำ!','#fde68a',14);brEff(f,f.k.ab.e,f.k.abm||1)}if(f.bossF&&f.ph>=2)brEff(f,{bossWave:f.ph>=3?24:18})}
    if(!f.hb&&!f.k.mutP)f.ult=Math.min(100,f.ult+dt*2.2*(f.bUlt||1)*(f.k.ultR||1));if(f.ult>=100&&!f.hb&&!f.k.mutP&&(!(B.man&&B.mSel===f)||B.mIn.ul>0)){if(B.man&&B.mSel===f)B.mIn.ul=0;f.ult=0;f.ulN=(f.ulN||0)+1;snd('ult');if(f.bVamp)brHeal(f,f.mx*.25);brBan(`${f.k.ul.ic} ${secDN(f.p)}: ${f.k.ul.n}!`,f.s?'#fca5a5':'#93c5fd');brEff(f,f.k.ul.e)}
    if(f.k.kami&&!f.armed&&!f.kamiDone&&f.hp>0&&f.hp<=f.mx*.1){f.armed=1;f.kamiDone=1;brBan(`💣 ${nm1(f.p.name)} พร้อมระเบิด! อย่าให้ชน!`,'#fca5a5')}
    if(f.femOn)brFem(f,dt);brWeapon(f,g,dt,R)}});
  if(B.over)return;
  if(B.sd)B.f.forEach(f=>{if(f.hp>0&&!f.bench){f.sdA=(f.sdA||0)+f.mx*.015*dt;if(f.sdA>=8){brDmg(f,f,f.sdA,'self');f.sdA=0}}});if(B.over)return;
  B.zones=(B.zones||[]).filter(z=>{z.t-=dt;brEn(z.o).forEach(g=>{if(Math.hypot(g.x-z.x,g.y-z.y)<z.r+g.r&&!g.st.inv)g.st.slow=Math.max(g.st.slow||0,.3)});return z.t>0&&z.o.hp>0});
  if(B.surv)svStep(B,dt);if(B.over)return;
  if(B.map)brMapStep(B,dt);if(B.over)return;if(B.dom){try{domStep(B,dt)}catch(e){}}
  // collision
  B.cc=B.cc||{};for(let i=0;i<B.f.length;i++)for(let j=i+1;j<B.f.length;j++){const a=B.f[i],b=B.f[j];if(a.hp<=0||b.hp<=0||a.bench||b.bench||B.over)continue;const Ra=a.r*(a.st.grow?1.5:1),Rb=b.r*(b.st.grow?1.5:1),dx=b.x-a.x,dy=b.y-a.y,dd=Math.hypot(dx,dy)||1;
   if(dd>=Ra+Rb)continue;const nx=dx/dd,ny=dy/dd,ov=(Ra+Rb-dd)/2;a.x-=nx*ov;a.y-=ny*ov;b.x+=nx*ov;b.y+=ny*ov;
   a.fvx=a.vx;a.fvy=a.vy;b.fvx=b.vx;b.fvy=b.vy;const av=a.vx*nx+a.vy*ny,bv=b.vx*nx+b.vy*ny;a.vx+=(bv-av)*nx;a.vy+=(bv-av)*ny;b.vx+=(av-bv)*nx;b.vy+=(av-bv)*ny;
   if(a.s===b.s)continue;
   {const K=[a,b].find(f=>f.k.kami&&f.armed);if(K){const E=K===a?b:a;K.armed=0;B.booms.push({x:K.x,y:K.y,r:110,life:.6});B.shake=.7;brBan(`💥 ${nm1(K.p.name)} ระเบิดพลีชีพ!`,'#fca5a5');brDmg(K,E,K.k.kami,'ult');K.hp=0;if(!B.over){if(!brSideAlive(K.s))brEnd(E.s);else{brFeed(`💀 ${nm1(K.p.name)} ระเบิดตัวเอง`);brNext(K.s)}}continue}}
   const key=i+'_'+j;if(B.time-(B.cc[key]??-9)<.35)continue;B.cc[key]=B.time;B.shake=.15;
   [[a,b],[b,a]].forEach(([x,y])=>{if(x.hp<=0||y.hp<=0)return;const w=x.w;if(!x.grunt)brDmg(x,y,8,'hit');if(x.bKnock){const a2=Math.atan2(y.y-x.y,y.x-x.x);y.vx=Math.cos(a2);y.vy=Math.sin(a2);y.st.dash=Math.max(y.st.dash||0,.7)}if(w.k==='melee'){const base=brWd(x)*(x.st.dash?1.5:1);for(let k=0;k<(w.multi||1);k++)brDmg(x,y,base,'wp',{w})}})}
  // projectiles
  B.pj=B.pj.filter(q=>{if(B.ts)return true;if(q.hom||(q.boom&&q.life<1.4)){const tg=q.boom&&q.life<1.4?q.o:brFoe(q.o),a=Math.atan2(tg.y-q.y,tg.x-q.x),c=Math.atan2(q.vy,q.vx);let d=a-c;while(d>Math.PI)d-=6.28;while(d<-Math.PI)d+=6.28;const na=c+Math.max(-1,Math.min(1,d))*(q.boom?6:3)*dt;q.vx=Math.cos(na)*q.sp;q.vy=Math.sin(na)*q.sp;if(q.boom&&q.life<1.4&&Math.hypot(q.x-q.o.x,q.y-q.o.y)<q.o.r)return false}q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.wd!=null){q.wd+=q.sp*dt;const no=q.wd>0?22*Math.sin(q.wd*.06):0,dl=no-q.wo;q.wo=no;q.x+=-q.vy/q.sp*dl;q.y+=q.vx/q.sp*dl}q.life-=dt;if(q.x<0||q.x>BR_W){if(q.b>0){q.b--;q.vx*=-1;if(q.w&&q.w.bounceUp){q.d*=1+q.w.bounceUp;brPop(q.x,q.y,'⚽ แรงขึ้น!','#fde68a',12)}}else return false}if(q.y<0||q.y>BR_W){if(q.b>0){q.b--;q.vy*=-1;if(q.w&&q.w.bounceUp){q.d*=1+q.w.bounceUp;brPop(q.x,q.y,'⚽ แรงขึ้น!','#fde68a',12)}}else return false}
    {const fo=BR.f.find(f=>f.fanL&&f.fanL.length&&f.s!==q.o.s&&f.hp>0&&!f.bench);if(fo){const R0=fo.r*(fo.st.grow?1.5:1),k=fo.fanL.findIndex(b=>{const [bx,by]=brFanPos(fo,b,R0);return Math.hypot(q.x-bx,q.y-by)<14+q.sz/2});if(k>=0){const [bx,by]=brFanPos(fo,fo.fanL[k],R0);brPop(bx,by,'💕 บังให้!','#f9a8d4',13);fo.fanL.splice(k,1);return false}}}{const fh=brFemHit(q);if(fh&&!(q.boom&&q.hit>0)){brFemDmg(fh[0],fh[1],q.d*brMul(q.o));if(q.boom)q.hit=.5;else return false}}const g=brEn(q.o).find(g=>Math.hypot(q.x-g.x,q.y-g.y)<g.r*(g.st.grow?1.5:1)+q.sz/2-2);if(g){if(q.boom){if(q.hit<=0){q.hit=.5;brDmg(q.o,g,q.d,q.w?'wp':'hit',{w:q.w})}q.hit-=dt;return q.life>0}brDmg(q.o,g,q.d,q.w?'wp':'hit',{w:q.w,merge:q.mrg});if(q.pc){const o=q.o;o.pCombo=Math.min(PM_MAX,(o.pCombo||0)+1);o.pcT=BR.time;if(o.pCombo>=PM_MAX)achHit('pm6');if(o.pCombo%3===0||o.pCombo===PM_MAX)brPop(o.x,o.y-o.r-30,`📄×${o.pCombo} ดาเมจ +${Math.round(o.pCombo*PM_AMP*100)}%`,'#fdba74',13)}if(q.w&&q.w.split&&!q.kid){const c=Math.atan2(q.vy,q.vx);[-.7,.7].forEach(da=>brShot(q.o,c+da,q.d*.45,{w:{...q.w,homing:0,size:12},kid:1}))}return false}if(q.hit>0)q.hit-=dt;const alive=q.life>0&&!B.over;if(!alive&&q.o&&q.o.k&&q.o.k.trapC&&!q.txt&&!B.over){try{trapCoin(B,q)}catch(e){}}return alive});
  B.mins=B.mins.filter(m=>{if(B.ts&&m.o.s!==B.ts.o.s)return true;if(m.pn&&m.abT!=null){m.abT-=dt;if(m.abT<=0){m.abT=null;brMiniAb(m)}}const g=brFoe(m.o);if(!g){m.t-=dt;return m.t>0}const a2=Math.atan2(g.y-m.y,g.x-m.x);m.vx+=Math.cos(a2)*dt*3;m.vy+=Math.sin(a2)*dt*3;const n=Math.hypot(m.vx,m.vy)||1;m.x+=m.vx/n*170*dt;m.y+=m.vy/n*170*dt;m.x=Math.max(12,Math.min(BR_W-12,m.x));m.y=Math.max(12,Math.min(BR_W-12,m.y));m.cd-=dt;m.t-=dt;
    if(m.cd<=0&&Math.hypot(m.x-g.x,m.y-g.y)<g.r+12){m.cd=.7;brDmg(m.o,g,m.d,'hit');m.vx=-m.vx;m.vy=-m.vy}return m.t>0});
  B.pud=B.pud.filter(u=>{u.t-=dt;const g=brEn(u.o).find(g=>Math.hypot(u.x-g.x,u.y-g.y)<g.r+12);if(g){u.o.auraA+=u.w.d*dt/3;if(u.o.auraA>=8){brDmg(u.o,g,u.o.auraA,'wp',{w:u.w});u.o.auraA=0}}return u.t>0});
  B.bombs=B.bombs.filter(bm=>{bm.t-=dt;if(bm.t>0)return true;const f=bm.o;B.boom={x:f.x,y:f.y,r:bm.r,life:.5};B.shake=.4;const hs=brEn(f).filter(g=>Math.hypot(g.x-f.x,g.y-f.y)<bm.r+g.r);hs.forEach(g=>brDmg(f,g,bm.d,'ult'));if(!hs.length)brPop(f.x,f.y-f.r-20,'พ้นระยะ!','#e5e7eb',14);if(bm.self)brDmg(f,f,bm.d*bm.self,'self');return false});
  brWthStep(dt);B.rings=B.rings.filter(r=>{r.life-=dt;r.r+=(r.max-r.r)*Math.min(1,dt*12);r.hs=r.hs||[];brEn(r.o).forEach(g=>{if(!r.hs.includes(g)&&Math.hypot(g.x-r.x,g.y-r.y)<r.r+g.r){r.hs.push(g);if(r.dd){brDmg(r.o,g,r.dd,'hit');const a=Math.atan2(g.y-r.y,g.x-r.x);g.vx=Math.cos(a);g.vy=Math.sin(a);g.st.dash=Math.max(g.st.dash||0,.8)}else brDmg(r.o,g,brWd(r.o),'wp',{w:r.w})}});return r.life>0});
  if(B.ts&&(B.ts.t-=dt)<=0){const T=B.ts;B.ts=null;let tot=0;T.acc.forEach((d,g)=>{tot+=d*.8;brDmg(T.o,g,d*.8,'ult',{release:1,raw:1});if(g.hp<=0)achHit('tsko')});B.shake=.6;brBan(tot?`▶️ เวลาเดินต่อ! ${Math.round(tot)} ดาเมจ`:'▶️ เวลาเดินต่อ','#fca5a5')}
  {const P=B.f.find(f=>f.k.papers&&f.hp>0&&!f.bench);if(P){B.ppT=(B.ppT??2)-dt;if(B.ppT<=0){B.ppT=3.5;brEff(P,{paperSpawn:1})}}}
  B.papers=(B.papers||[]).filter(pp=>{pp.t-=dt;const f=pp.o;if(f.hp>0&&!f.bench&&Math.hypot(f.x-pp.x,f.y-pp.y)<f.r+14){f.pp=(f.pp||0)+1;brHeal(f,10);f.plv=f.plv||1;if(f.plv<4&&f.pp>=3){f.pp=0;f.plv++;brBan(`📈 ${nm1(f.p.name)} Lv.${f.plv}! ดาเมจ +${(f.plv-1)*15}%`,'#fde68a');brFeed(`📈 ${nm1(f.p.name)} เลเวลอัป Lv.${f.plv}`)}else brPop(pp.x,pp.y,`📄 ${f.plv>=4?'MAX':f.pp+'/3'}`,'#fff',14);return false}return pp.t>0});
  B.beams=B.beams.filter(b=>(b.life-=dt)>0);B.fists=(B.fists||[]).filter(q=>(q.life-=dt)>0);B.cones=(B.cones||[]).filter(c=>(c.life-=dt)>0);
  B.lobs=B.lobs.filter(l=>{l.t-=dt;if(l.t>0)return true;B.booms.push({x:l.x,y:l.y,r:l.r,life:.35});const hs=brEn(l.o).filter(g=>Math.hypot(g.x-l.x,g.y-l.y)<l.r+g.r);hs.forEach(g=>brDmg(l.o,g,l.dd??brWd(l.o),l.dd?'ult':'wp',{w:l.w}));if(!hs.length)brPop(l.x,l.y,'พลาด','#e5e7eb',12);return false});
  B.mines=B.mines.filter(m=>{m.arm-=dt;m.t-=dt;const g=brEn(m.o).find(g=>Math.hypot(g.x-m.x,g.y-m.y)<g.r+10);if(m.arm<=0&&g){B.booms.push({x:m.x,y:m.y,r:40,life:.35});B.shake=.2;brDmg(m.o,g,brWd(m.o),'wp',{w:m.w});return false}return m.t>0});
  B.trucks=B.trucks.filter(t=>{if(t.t>0){t.t-=dt;return true}t.x+=t.dir*720*dt;t.hs=t.hs||[];for(const g of brEn(t.o)){const R=g.r*(g.st.grow?1.5:1);
    if(!t.hs.includes(g)&&Math.abs(g.y-t.y)<R+24&&Math.abs(g.x-t.x)<R+30){t.hs.push(g);t.hit=1;B.shake=.5;brDmg(t.o,g,t.d,'ult');g.vx=t.dir;g.vy=(Math.random()-.5)*.6;g.st.dash=1.2;if(!g.st.inv)g.st.frz=Math.max(g.st.frz||0,.5);brPop(g.x,g.y-g.r-20,'💥 ชน!','#fca5a5',22)}}
    return t.dir>0?t.x<BR_W+60:t.x>-60});
  B.booms=B.booms.filter(b=>(b.life-=dt)>0);
  // ballot box power-ups
  B.puT-=dt;if(!B.noPu&&B.puT<=0&&B.pu.length<2){B.puT=B.rush&&RUSH&&RUSH.buffs.includes('pu')?3.5:7;B.pu.push({x:40+Math.random()*(BR_W-80),y:40+Math.random()*(BR_W-80),k:rgPick(['heal','dmg','ult','shield','speed'])})}
  B.pu=B.pu.filter(u=>{const f=B.f.find(f=>f.hp>0&&!f.bench&&Math.hypot(f.x-u.x,f.y-u.y)<f.r+14);if(!f)return true;const T={heal:['❤️ +120',()=>brHeal(f,120)],dmg:['⚔️ ดาเมจ ×1.4',()=>f.st.dmgUp=[1.4,6]],ult:['⚡ Ult +35',()=>f.ult=Math.min(100,f.ult+35)],shield:['🛡️ โล่ 100',()=>f.sh=Math.min(300,f.sh+100)],speed:['💨 พุ่ง!',()=>f.st.dash=4],food:['🍜 +150',()=>brHeal(f,150)]}[u.k];T[1]();brPop(u.x,u.y-20,'🗳️ '+T[0],'#fde68a',16);return false});
  if(B.warn)B.warn.life-=dt;B.fx=B.fx.filter(x=>{x.life-=dt;x.y-=28*dt;return x.life>0});if(B.ban&&(B.ban.life-=dt)<=0)B.ban=null;if(B.boom&&(B.boom.life-=dt)<=0)B.boom=null;if(B.shake>0)B.shake-=dt}
/* what part of the arena is on screen, and how many screen pixels one arena unit takes */
function brView(B){if(B.arView)return B.arView;if(B.cam){const P=B.f[0];return{x:Math.max(0,Math.min(BR_W-360,P.x-180)),y:Math.max(0,Math.min(BR_W-360,P.y-180)),w:360}}return{x:0,y:0,w:BR_W}}
/* floating numbers and skill names: none may cover another one or a health bar, and none may leave the picture */
function brFxDraw(x,B){const v=brView(B),ku=(B.cv.clientWidth||360)/v.w,Q=[];x.textAlign='center';x.textBaseline='middle';
  if(!B.tb2)B.f.forEach(f=>{if(f.hp>0&&!f.bench&&f._bar)Q.push(f._bar)});
  B.fx.slice(-14).forEach(t=>{const fs=B.tb2?t.sz:Math.min(30,Math.max(t.sz,12/ku));x.font=`900 ${fs}px "Oswald",sans-serif`;if(t._t!==t.t||t._f!==fs){t._t=t.t;t._f=fs;t._w=x.measureText(t.t).width}
    let X=t.x,Y=t.y;if(!B.tb2){const h=fs*1.08,w=t._w/2+2,top=v.y+h/2+2,bot=v.y+v.w-h/2-2;X=w*2>v.w?v.x+v.w/2:Math.max(v.x+w,Math.min(v.x+v.w-w,X));let y=Math.max(top,Math.min(bot,Y)),up=y-h>top?-1:1;
      for(let k=0;k<16;k++){const b=Q.find(b=>X-w<b[2]&&X+w>b[0]&&y-h/2<b[3]&&y+h/2>b[1]);if(!b)break;y=up<0?b[1]-h/2-1:b[3]+h/2+1;if(y<top){up=1;y=b[3]+h/2+1}else if(y>bot){up=-1;y=b[1]-h/2-1}}
      Q.push([X-w,y-h/2,X+w,y+h/2]);const o=y-Y;t._o=t._o==null?o:t._o+(o-t._o)*.3;Y+=t._o}
    x.globalAlpha=Math.min(1,t.life*1.5);x.lineWidth=3;x.strokeStyle='rgba(0,0,0,.7)';x.strokeText(t.t,X,Y);x.fillStyle=t.c;x.fillText(t.t,X,Y)});x.globalAlpha=1}
function brBeatUI(x,B,VW){if(!(B.mic0&&B.f.some(f=>f.bossD&&f.bossD.k==='beat'&&f.hp>0)))return;const f=B.f.find(f=>f.bossD&&f.bossD.k==='beat');x.save();for(let k=0;k<4;k++){x.fillStyle=k===(f.beatN||0)?(k===3||(f.bph>=3&&k===1)?'#f87171':'#fde68a'):'rgba(255,255,255,.25)';x.beginPath();x.arc(VW/2-36+k*24,VW-22,k===3?9:6,0,6.28);x.fill()}x.restore()}
function brDraw(){const B=BR,c=B.cv,x=B.cx,S=c.width/BR_W,S0=c.width/360,VW=B.cam?360:BR_W;if(B.cam){const P=B.f[0],cx=Math.max(180,Math.min(BR_W-180,P.x)),cy=Math.max(180,Math.min(BR_W-180,P.y));x.setTransform(S0,0,0,S0,(180-cx)*S0,(180-cy)*S0)}else x.setTransform(S,0,0,S,0,0);
  const sA=B.shake>0?(BR_SPEED>=4?2:4)*Math.min(1,B.shake/.2):0,sh=(Math.random()*2-1)*sA;x.save();if(sA){const V=brView(B),cx=V.x+V.w/2,cy=V.y+V.w/2,z=1+2*sA/V.w;x.translate(cx+sh,cy+sh*.6);x.scale(z,z);x.translate(-cx,-cy)}
  if(B.over&&B.kc&&B.over.t<1.6){const z=1+.32*Math.sin(Math.min(1,B.over.t/1.6)*Math.PI),k=B.kc;x.translate(k.x,k.y);x.scale(z,z);x.translate(-k.x,-k.y)}x.fillStyle=(BR_MAPS[B.map]||BR_MAPS.classic).bg;x.fillRect(0,0,BR_W,BR_W);if(B.deco&&B.deco.length){x.globalAlpha=.13;x.font='22px sans-serif';x.textAlign='center';x.textBaseline='middle';B.deco.forEach(d=>x.fillText(BR_MAPS[B.map].deco,d.x,d.y));x.globalAlpha=1}try{brEvDraw(x,B)}catch(e){}try{domDraw(x,B)}catch(e){}try{hxInvDraw(x,B)}catch(e){}try{trapDraw(x,B)}catch(e){}try{agentDraw(x,B)}catch(e){}if(B.tiles){const T=B.tiles,cs=BR_W/T.n,pul=.55+.45*Math.abs(Math.sin(B.time*5));for(let i=0;i<T.n*T.n;i++){const c=T.c[i],X=(i%T.n)*cs,Y=Math.floor(i/T.n)*cs,on=T.sel&&T.sel.c===c;x.globalAlpha=on?pul:(T.sel?.28:.5);x.fillStyle=BR_TC[c][0];x.fillRect(X+2,Y+2,cs-4,cs-4);x.globalAlpha=1;if(on){x.font='22px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(BR_TFX[T.sel.e][0],X+cs/2,Y+cs/2)}}if(T.sel){x.fillStyle='rgba(0,0,0,.55)';x.fillRect(BR_W/2-110,BR_W-30,220,24);x.font='bold 14px sans-serif';x.fillStyle='#fff';x.textAlign='center';x.fillText(`${BR_TC[T.sel.c][1]} = ${BR_TFX[T.sel.e][0]} ${BR_TFX[T.sel.e][1]} · ${Math.ceil(T.t)}s`,BR_W/2,BR_W-18)}}if(B.laser){const z=B.laser,cx=BR_W/2,cy=BR_W/2,Lg=BR_W*.75;x.strokeStyle='rgba(148,163,184,.12)';x.lineWidth=1;for(let g=0;g<BR_W;g+=30){x.beginPath();x.moveTo(g,0);x.lineTo(g,BR_W);x.moveTo(0,g);x.lineTo(BR_W,g);x.stroke()}for(const a of [z.a,z.a+Math.PI]){const ex=cx+Math.cos(a)*Lg,ey=cy+Math.sin(a)*Lg;if(z.on){x.strokeStyle='rgba(239,68,68,.95)';x.lineWidth=10;x.shadowColor='#ef4444';x.shadowBlur=18;x.beginPath();x.moveTo(cx,cy);x.lineTo(ex,ey);x.stroke();x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.moveTo(cx,cy);x.lineTo(ex,ey);x.stroke();x.shadowBlur=0}else if(z.t<1.4){x.strokeStyle=`rgba(239,68,68,${.25+.35*Math.abs(Math.sin(z.t*14))})`;x.lineWidth=2;x.setLineDash([8,8]);x.beginPath();x.moveTo(cx,cy);x.lineTo(ex,ey);x.stroke();x.setLineDash([])}}}if(B.poolZ){const z=B.poolZ;x.fillStyle='#0ea5e9';x.beginPath();x.arc(z.x,z.y,z.r,0,6.28);x.fill();x.strokeStyle='#e0f2fe';x.lineWidth=6;x.stroke();x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=2;for(let j=-2;j<=2;j++){x.beginPath();x.moveTo(z.x-z.r*.8,z.y+j*z.r*.3+6*Math.sin(B.time*2+j));x.lineTo(z.x+z.r*.8,z.y+j*z.r*.3+6*Math.sin(B.time*2+j+1));x.stroke()}}
  if(B.map==='ice'){x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=2;for(let j=0;j<8;j++){x.beginPath();x.arc(BR_W*((j*37)%10)/10,BR_W*((j*53)%10)/10,40+j*6,j,j+2);x.stroke()}}
  if(B.map==='or'||B.map==='portal')(B.pads||[]).forEach(z=>{if(B.map==='or'){x.fillStyle='rgba(34,197,94,.3)';x.beginPath();x.arc(z.x,z.y,z.r,0,6.28);x.fill();x.strokeStyle='#16a34a';x.lineWidth=3;x.stroke();x.font='26px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#16a34a';x.fillText('✚',z.x,z.y)}else{x.save();x.translate(z.x,z.y);x.rotate(B.time*3);x.font='40px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🌀',0,0);x.restore()}});
  if(B.map==='range'){x.font='22px sans-serif';x.textAlign='center';x.textBaseline='middle';[.2,.5,.8].forEach(t=>{x.fillText('🔫',10,BR_W*t);x.save();x.translate(BR_W-10,BR_W*t);x.scale(-1,1);x.fillText('🔫',0,0);x.restore()})}
  if(B.map==='desert'&&B.wind>0){x.strokeStyle='rgba(250,240,200,.5)';x.lineWidth=2;for(let j=0;j<18;j++){const px=(j*71+B.time*240*Math.cos(B.windA))%BR_W,py=(j*43+B.time*240*Math.sin(B.windA))%BR_W,X=(px+BR_W)%BR_W,Y=(py+BR_W)%BR_W;x.beginPath();x.moveTo(X,Y);x.lineTo(X-Math.cos(B.windA)*26,Y-Math.sin(B.windA)*26);x.stroke()}}
  if(B.map==='volcano'){x.globalAlpha=.25;x.font='120px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🌋',BR_W/2,BR_W*.18);x.globalAlpha=1;if(B.erupt>0){x.fillStyle=`rgba(249,115,22,${.08+.06*Math.abs(Math.sin(B.time*6))})`;x.fillRect(0,0,BR_W,BR_W)}(B.lava||[]).forEach(z=>{const g=x.createRadialGradient(z.x,z.y,4,z.x,z.y,z.r);g.addColorStop(0,`rgba(253,186,116,${Math.min(.9,z.t/2)})`);g.addColorStop(.6,`rgba(234,88,12,${Math.min(.75,z.t/2.5)})`);g.addColorStop(1,'rgba(127,29,29,0)');x.fillStyle=g;x.beginPath();x.arc(z.x,z.y,z.r,0,6.28);x.fill()});(B.rocks||[]).forEach(z=>{x.strokeStyle=`rgba(251,146,60,${.5+.5*Math.abs(Math.sin(z.t*12))})`;x.lineWidth=3;x.setLineDash([6,5]);x.beginPath();x.arc(z.x,z.y,30,0,6.28);x.stroke();x.setLineDash([]);const h=z.t*110;x.font=`${18+(1.1-z.t)*14}px sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('🪨',z.x+h*.3,z.y-h);x.font='14px sans-serif';x.fillText('🔥',z.x+h*.3,z.y-h-14)})}if(B.map==='rail'){(B.rails||[]).forEach(y=>{x.fillStyle='#9c8f80';x.fillRect(0,y-30,BR_W,60);x.fillStyle='#6b4a2b';for(let xx=6;xx<BR_W;xx+=22)x.fillRect(xx,y-22,9,44);x.fillStyle='#d1d5db';x.fillRect(0,y-15,BR_W,4);x.fillRect(0,y+11,BR_W,4)});(B.trains||[]).forEach(t=>{if(t.t>0){x.fillStyle=`rgba(239,68,68,${.2+.25*Math.abs(Math.sin(t.t*12))})`;x.fillRect(0,t.y-30,BR_W,60);x.font='bold 18px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText(t.dir>0?'🚨 ➡️➡️➡️':'⬅️⬅️⬅️ 🚨',BR_W/2,t.y)}else{x.font='48px sans-serif';x.textAlign='center';x.textBaseline='middle';for(let j=0;j<7;j++){const cx=t.x-t.dir*j*47;x.save();x.translate(cx,t.y);if(j===0&&t.dir>0)x.scale(-1,1);x.fillText(j===0?'🚂':'🚃',0,0);x.restore()}}})}if(B.map==='cross'){x.fillStyle='#9ca3af';x.fillRect(0,0,BR_W,26);x.fillRect(0,BR_W-26,BR_W,26);x.strokeStyle='#facc15';x.lineWidth=3;x.setLineDash([18,14]);x.beginPath();x.moveTo(0,BR_W*.25);x.lineTo(BR_W,BR_W*.25);x.moveTo(0,BR_W*.75);x.lineTo(BR_W,BR_W*.75);x.stroke();x.setLineDash([]);x.fillStyle='rgba(255,255,255,.85)';for(let xx=0;xx<BR_W;xx+=26)x.fillRect(xx,BR_W/2-40,14,80);x.font='22px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🚦',14,BR_W/2-56);x.fillText('🚦',BR_W-14,BR_W/2+56)}(B.zones||[]).forEach(z=>{x.fillStyle=z.o.s?'rgba(239,68,68,.16)':'rgba(250,204,21,.16)';x.strokeStyle=z.o.s?'rgba(239,68,68,.7)':'rgba(250,204,21,.75)';x.lineWidth=3;x.setLineDash([10,6]);x.beginPath();x.arc(z.x,z.y,z.r,0,6.28);x.fill();x.stroke();x.setLineDash([]);x.font='30px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🚩',z.x,z.y);x.font='bold 12px sans-serif';x.fillStyle='#fff';x.fillText(Math.ceil(z.t)+'s',z.x,z.y+24)});(B.peds||[]).forEach(q=>{x.font='24px sans-serif';x.textAlign='center';x.textBaseline='middle';x.save();x.translate(q.x,q.y);if(q.v<0)x.scale(-1,1);x.fillText(q.ic,0,0);x.restore()});(B.obs||[]).forEach(o=>{if(o.turret){x.fillStyle='#475569';x.beginPath();x.arc(o.x,o.y,o.r,0,6.28);x.fill();x.strokeStyle='#0f172a';x.lineWidth=4;x.stroke();x.fillStyle=B.laser&&B.laser.on?'#ef4444':'#7f1d1d';x.beginPath();x.arc(o.x,o.y,10,0,6.28);x.fill();return}if(o.shelf){const x0=o.x-o.w/2,y0=o.y-o.h/2,C=['#b91c1c','#1d4ed8','#15803d','#ca8a04','#7c3aed','#0f766e','#be185d'];x.fillStyle='#4a2c14';x.fillRect(x0,y0,o.w,o.h);x.fillStyle='#2b190b';x.fillRect(x0+3,y0+3,o.w-6,o.h-6);const rows=4,rh=(o.h-6)/rows;for(let r=0;r<rows;r++){let yy=y0+3+r*rh,xx=x0+4,k=r*3;while(xx<x0+o.w-6){const bw=4+((k*7)%4);x.fillStyle=C[k%C.length];x.fillRect(xx,yy+2+((k*5)%4),Math.min(bw,x0+o.w-4-xx),rh-4-((k*5)%4));xx+=bw+1;k++}x.fillStyle='#6b4423';x.fillRect(x0+3,yy+rh-2,o.w-6,2)}x.strokeStyle='#2b190b';x.lineWidth=2;x.strokeRect(x0,y0,o.w,o.h);return}if(o.bed){const x0=o.x-o.w/2,y0=o.y-o.h/2,lft=o.x<BR_W/2;x.fillStyle='#94a3b8';x.fillRect(x0,y0+o.h-4,o.w,4);x.fillStyle='#f8fafc';x.fillRect(x0,y0,o.w,o.h-4);x.fillStyle='#93c5fd';x.fillRect(lft?x0+o.w*.3:x0,y0+2,o.w*.7,o.h-8);x.fillStyle='#fff';x.fillRect(lft?x0+4:x0+o.w*.7+4,y0+4,o.w*.3-8,o.h-12);x.strokeStyle='#475569';x.lineWidth=2;x.strokeRect(x0,y0,o.w,o.h);return}x.fillStyle='#5b3b1e';x.beginPath();x.arc(o.x,o.y,o.r,0,6.28);x.fill();x.strokeStyle='#2b1a0b';x.lineWidth=3;x.stroke();x.font='17px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('📚',o.x,o.y)});(B.strikes||[]).forEach(z=>{x.strokeStyle=`rgba(250,204,21,${.5+.5*Math.abs(Math.sin(z.t*12))})`;x.lineWidth=3;x.setLineDash([6,5]);x.beginPath();x.arc(z.x,z.y,44,0,6.28);x.stroke();x.setLineDash([]);x.font='18px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('⚡',z.x,z.y)});if(B.sd){const m=B.sd;x.fillStyle='rgba(127,29,29,.55)';x.fillRect(0,0,BR_W,m);x.fillRect(0,BR_W-m,BR_W,m);x.fillRect(0,m,m,BR_W-2*m);x.fillRect(BR_W-m,m,m,BR_W-2*m);x.strokeStyle='#f87171';x.lineWidth=3;x.strokeRect(m,m,BR_W-2*m,BR_W-2*m)}x.strokeStyle='rgba(8,8,12,.55)';x.lineWidth=5;x.strokeRect(2.5,2.5,BR_W-5,BR_W-5);x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=1.5;x.strokeRect(5.5,5.5,BR_W-11,BR_W-11);
  x.textAlign='center';x.textBaseline='middle';
  B.pud.forEach(u=>{x.globalAlpha=Math.min(.45,u.t/3);x.fillStyle=u.o.s?'#ef4444':'#3b82f6';x.beginPath();x.arc(u.x,u.y,12,0,6.28);x.fill()});x.globalAlpha=1;
  (B.papers||[]).forEach(pp=>{x.font='22px sans-serif';x.globalAlpha=Math.min(1,pp.t);x.fillText('📄',pp.x,pp.y);x.globalAlpha=1});
  B.mines.forEach(m=>{x.font='16px sans-serif';x.globalAlpha=m.arm>0?.5:1;x.fillText(m.w.ic,m.x,m.y);x.globalAlpha=1});
  B.f.forEach(f=>{if(f.p&&f.p.superS&&f.hp>0&&!f.bench)brKnightAura(x,f);if(f.p&&f.p.farmS&&f.hp>0&&!f.bench)brFarmAura(x,f);if(f.p&&f.p.agentS&&f.hp>0&&!f.bench)brAgentAura(x,f);if(f.p&&f.p.docS&&f.hp>0&&!f.bench)brDocAura(x,f);if(f.k&&f.k.dulP&&f.hp>0&&!f.bench)dulDraw(x,f);if(f.k&&f.k.cxK&&f.hp>0&&!f.bench){try{cxDraw(x,f)}catch(e){}}B.f.forEach(o=>{if(o.dulMk&&o.dulMk.t>B.time&&o.hp>0&&!o.bench&&f===o){x.font='15px sans-serif';x.textAlign='center';x.fillText('📝',o.x-o.r*.8,o.y-o.r*.9)}});if(f.k&&f.k.rat)brRatDraw(x,f);if(f.focus)brRnDraw(x,f);if(f.p&&f.p.superS&&f.hp>0&&!f.bench){x.save();x.translate(f.x,f.y);const t=B.time,R=f.r;const g=x.createRadialGradient(0,0,R*.8,0,0,R*2.1);g.addColorStop(0,'rgba(20,0,40,.55)');g.addColorStop(.6,'rgba(60,20,110,.25)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,R*2.1,0,6.28);x.fill();x.strokeStyle='rgba(8,0,16,.8)';x.lineCap='round';for(let k=0;k<18;k++){const a=k/18*6.283+t*.8,l=R*(1.35+.35*Math.sin(t*6+k*1.7));x.lineWidth=3+2*Math.sin(t*5+k);x.beginPath();x.moveTo(Math.cos(a)*R*1.02,Math.sin(a)*R*1.02);x.lineTo(Math.cos(a)*l,Math.sin(a)*l);x.stroke()}x.restore()}});   B.f.forEach(f=>{const S=f.swp;if(!S||f.hp<=0||!f.w||f.w.k!=='swipe')return;const p=Math.min(1,S.t/.2),RR=f.r+(f.w.r||58)*.85,a0=S.a-1.2,a1=a0+2.4*p,fd=S.t>.2?1-(S.t-.2)/.12:1;x.save();x.lineCap='round';x.strokeStyle=`rgba(255,255,255,${.75*fd})`;x.lineWidth=12;x.beginPath();x.arc(f.x,f.y,RR,a0,a1);x.stroke();x.strokeStyle=`rgba(253,224,71,${.9*fd})`;x.lineWidth=4;x.beginPath();x.arc(f.x,f.y,RR,Math.max(a0,a1-.6),a1);x.stroke();x.translate(f.x+Math.cos(a1)*RR,f.y+Math.sin(a1)*RR);x.rotate(a1+1.57);x.font='26px sans-serif';x.textAlign='center';x.textBaseline='middle';x.globalAlpha=fd;x.fillText('🦯',0,0);x.restore()});   B.f.forEach(f=>{if(!f.mic||f.hp<=0)return;const p=.5+.5*Math.sin(B.time*8);x.fillStyle=`rgba(250,204,21,${.08+.06*p})`;x.strokeStyle=`rgba(250,204,21,${.5+.3*p})`;x.lineWidth=3;x.beginPath();x.arc(f.x,f.y,TH_R,0,6.28);x.fill();x.stroke();x.font='18px sans-serif';x.fillText('🎙️',f.x,f.y-f.r-22)});   B.lobs.forEach(l=>{x.strokeStyle='rgba(239,68,68,.9)';x.lineWidth=2;x.setLineDash([5,4]);x.beginPath();x.arc(l.x,l.y,l.r*(.4+.6*(1-l.t/1.1)),0,6.28);x.stroke();x.setLineDash([]);x.font='14px sans-serif';x.fillText('❌',l.x,l.y)});
  B.f.forEach(f=>{if(f.hp<=0||f.bench)return;const w=f.w,g=brFoe(f);if(w.k==='tether'&&w.cbeam){x.strokeStyle=f.s?'rgba(248,113,113,.9)':'rgba(253,224,71,.9)';x.lineWidth=6;x.shadowColor=x.strokeStyle;x.shadowBlur=12;x.beginPath();x.moveTo(f.x,f.y);x.lineTo(g.x,g.y);x.stroke();x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(f.x,f.y);x.lineTo(g.x,g.y);x.stroke();x.shadowBlur=0}else if(w.k==='tether'&&Math.hypot(f.x-g.x,f.y-g.y)<w.r+g.r){x.strokeStyle=f.s?'rgba(248,113,113,.8)':'rgba(147,197,253,.85)';x.lineWidth=2+Math.min(4,f.teth);x.setLineDash([6,4]);x.beginPath();x.moveTo(f.x,f.y);x.lineTo(g.x,g.y);x.stroke();x.setLineDash([])}});
  B.rings.forEach(r=>{x.strokeStyle=`rgba(255,255,255,${r.life*2})`;x.lineWidth=4;x.beginPath();x.arc(r.x,r.y,r.r,0,6.28);x.stroke();x.font='14px sans-serif';x.fillText(r.w.ic,r.x,r.y-r.r)});
  B.trucks.forEach(t=>{if(t.t>0){x.fillStyle=`rgba(239,68,68,${.18+.22*Math.abs(Math.sin(t.t*14))})`;x.fillRect(0,t.y-26,BR_W,52);x.font='bold 16px sans-serif';x.fillStyle='#fff';x.fillText(t.dir>0?'⚠️ ➡️➡️➡️':'⬅️⬅️⬅️ ⚠️',BR_W/2,t.y)}else{x.save();x.translate(t.x,t.y);if(t.dir>0)x.scale(-1,1);x.font='52px sans-serif';x.fillText('🚚',0,0);x.restore();x.fillStyle='rgba(255,255,255,.35)';x.fillRect(t.dir>0?t.x-90:t.x+30,t.y+14,60,3)}});
  (B.cones||[]).forEach(c=>{x.fillStyle=`rgba(255,255,240,${c.life*2.4})`;x.beginPath();x.moveTo(c.x,c.y);x.arc(c.x,c.y,c.r,c.a-c.sp,c.a+c.sp);x.closePath();x.fill()});
  B.booms.forEach(b=>{x.fillStyle=`rgba(251,146,60,${b.life*1.8})`;x.beginPath();x.arc(b.x,b.y,b.r*(1.3-b.life),0,6.28);x.fill()});
  B.pu.forEach(u=>{x.font='26px sans-serif';x.fillText(u.k==='food'?'🍜':'🗳️',u.x,u.y)});
  B.f.forEach(f=>{if(f.hp<=0||f.bench)return;const w=f.w,R=f.r*(f.st.grow?1.5:1);if(w.k==='aura'){x.fillStyle=f.s?'rgba(239,68,68,.16)':'rgba(59,130,246,.18)';x.beginPath();x.arc(f.x,f.y,w.r,0,6.28);x.fill()}if(f.k.rage){const q=Math.max(0,1-f.hp/f.mx);if(q>.05){const g=x.createRadialGradient(f.x,f.y,R*.8,f.x,f.y,R+10+q*26);g.addColorStop(0,`rgba(239,68,68,${.25+q*.5})`);g.addColorStop(1,'rgba(239,68,68,0)');x.fillStyle=g;x.beginPath();x.arc(f.x,f.y,R+10+q*26,0,6.28);x.fill();x.font='bold 13px system-ui';x.textAlign='center';x.fillStyle='#fca5a5';x.fillText(`💢 +${Math.round(q*f.k.rage*100)}%`,f.x,f.y+R+18)}}});
  if(B.boom){x.fillStyle=`rgba(251,146,60,${B.boom.life*1.4})`;x.beginPath();x.arc(B.boom.x,B.boom.y,B.boom.r*(1.2-B.boom.life),0,6.28);x.fill()}
  B.f.forEach(f=>{if(f.hp<=0||f.bench)return;const R=f.r*(f.st.grow?1.5:1),s=f.st;x.save();x.globalAlpha=s.inv?.45:1;x.beginPath();x.arc(f.x,f.y,R,0,6.28);x.closePath();x.save();x.clip();
    if(f.img.complete&&f.img.naturalWidth){const iw=f.img.naturalWidth,ih=f.img.naturalHeight,m=Math.min(iw,ih);x.drawImage(f.img,(iw-m)/2,0,m,m,f.x-R,f.y-R,R*2,R*2)}else{x.fillStyle='#64748b';x.fill()}x.restore();
    x.lineWidth=4;x.strokeStyle=s.frz?'#a5f3fc':s.dmgUp?'#f97316':f.s?'#ef4444':'#fbbf24';x.stroke();if(f.sh>0){x.lineWidth=3;x.strokeStyle='#93c5fd';x.beginPath();x.arc(f.x,f.y,R+5,0,6.28);x.stroke()}if(s.reflect){x.setLineDash([4,4]);x.strokeStyle='#c4b5fd';x.beginPath();x.arc(f.x,f.y,R+9,0,6.28);x.stroke();x.setLineDash([])}x.restore();
    const w=f.w;if(f.k.ps&&f.k.ps.k==='chain'&&typeof chainDraw==='function')chainDraw(x,f,R);if(w.k==='orbit'){x.font=(w.block?'24px':'18px')+' sans-serif';for(let j=0,on=brOrbN(f);j<on;j++){const a=B.time*(w.spin||3)+j/on*6.28,rd=w.rad||22;x.fillText(w.ic,f.x+Math.cos(a)*(R+rd),f.y+Math.sin(a)*(R+rd))}}
    if(f.bossF){x.font='24px sans-serif';x.fillText('👑',f.x,f.y-R-42)}if(f.k.phase){const ph=f.ph||1;if(ph>1){x.strokeStyle=ph>2?'rgba(192,132,252,.8)':'rgba(248,113,113,.8)';x.lineWidth=4;x.beginPath();x.arc(f.x,f.y,R+8+3*Math.sin(B.time*8),0,6.28);x.stroke()}}if(f.fanL&&f.fanL.length){x.font='18px sans-serif';f.fanL.forEach(b=>{const [bx,by]=brFanPos(f,b,R);x.fillText('🙋‍♀️',bx,by)})}if(f.k.chain&&f.teth>.3){x.font='bold 12px system-ui';x.fillStyle='#93c5fd';x.fillText(`🗣️ ×${(1+Math.min(3,f.teth*.4)).toFixed(1)}`,f.x,f.y+R+18)}if(f.femOn){for(const fb of f.fems){const bx=fb.x,by=fb.y;x.fillStyle='rgba(0,0,0,.55)';x.fillRect(bx-13,by-20,26,4);x.fillStyle='#f472b6';x.fillRect(bx-13,by-20,26*Math.max(0,fb.hp/100),4);x.fillStyle='#fff';x.beginPath();x.arc(bx,by,11,0,6.28);x.fill();x.lineWidth=2.5;x.strokeStyle='#e02b6a';x.stroke();x.fillStyle='#e02b6a';x.font='bold 15px sans-serif';x.fillText('♀',bx,by+1);x.font='bold 8px sans-serif';x.lineWidth=2.5;x.strokeStyle='#fff';x.strokeText('female',bx,by+18);x.fillText('female',bx,by+18)}}if(f.k.papers){x.font='bold 11px sans-serif';x.fillStyle=(f.plv||1)>=4?'#f97316':'#fde68a';x.fillText(`Lv.${f.plv||1}${(f.plv||1)<4?` ${f.pp||0}/3`:' MAX'}${f.pCombo?` · 📄×${f.pCombo} +${Math.round(f.pCombo*PM_AMP*100)}%`:''}`,f.x,f.y+R+26)}if(f.armed){x.font='24px sans-serif';x.fillText(Math.floor(B.time*6)%2?'💣':'🔥',f.x,f.y-R-34)}const st=[s.frz?'🧊':'',s.conf?'🌀':'',s.poi?'🤢':'',s.unsp?'💪':'',f.k&&f.k.splint&&!s.unsp?'🦴':'',s.slow||s.sl3?'🐌':'',s.dash?'💨':'',s.inv?'👻':'',s.sil?'🤐':'',s.dis?'😍':'',s.hyp?'💫':'',s.parry?'🥋':'',s.oh?'🔥':'',s.dr?'🔰':'',s.vul?'👀':'',s.hot?'💞':'',s.argue?'🗣️':''].join('');const V0=brView(B),ku=(B.cv.clientWidth||360)/V0.w,hf=Math.min(17,Math.max(10,10.5/ku)),hh=hf+1,bw=Math.max(64,hf*5.2),low=!B.tb2&&f.y-R-12-hh<V0.y+2;
    if(st){const zf=Math.min(26,Math.max(16,17/ku)),sy=low?f.y+R+hh+12+zf*.6:f.y+R+zf*.72+2;x.font=`${zf}px sans-serif`;const sw=x.measureText(st).width/2+zf*.3;x.fillStyle='rgba(10,8,14,.62)';x.beginPath();x.roundRect?x.roundRect(f.x-sw,sy-zf*.64,sw*2,zf*1.28,zf*.64):x.rect(f.x-sw,sy-zf*.64,sw*2,zf*1.28);x.fill();x.fillStyle='#fff';x.fillText(st,f.x,sy)}
    if(!B.tb2){const by=low?f.y+R+8+hh/2:f.y-R-12-hh/2,bx=Math.max(V0.x+bw/2+2,Math.min(V0.x+V0.w-bw/2-2,f.x));f._bar=[bx-bw/2-2,by-hh/2-2,bx+bw/2+2,by+hh/2+6];x.fillStyle='rgba(0,0,0,.66)';x.fillRect(bx-bw/2-1,by-hh/2-1,bw+2,hh+6);x.fillStyle=f.hp/f.mx<.25?'#ef4444':f.hp/f.mx<.5?'#d97706':'#16a34a';x.fillRect(bx-bw/2,by-hh/2,bw*Math.max(0,f.hp/f.mx),hh);
    x.fillStyle='#facc15';x.fillRect(bx-bw/2,by+hh/2+1,bw*Math.min(1,Math.max(0,f.ult)/100),3);x.font=`bold ${hf}px sans-serif`;x.fillStyle='#fff';x.lineWidth=2.5;x.strokeStyle='rgba(0,0,0,.6)';x.strokeText(Math.ceil(f.hp),bx,by+.5);x.fillText(Math.ceil(f.hp),bx,by+.5);}
    const bm=B.bombs.find(b=>b.o===f&&b.t>0);if(bm){x.fillStyle='#111';x.fillRect(f.x-26,f.y+R+18,52,20);x.font='bold 15px monospace';x.fillStyle='#ef4444';x.fillText(bm.t.toFixed(1).padStart(4,'0'),f.x,f.y+R+28)}});
  (B.balls||[]).forEach(bl=>{x.font='28px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🏀',bl.x,bl.y)});(B.nb||[]).forEach(q=>{x.fillStyle='#fde68a';x.beginPath();x.arc(q.x,q.y,4,0,6.28);x.fill()});if(B.nightT>0&&B.nightO){const K=B.nightO,R0=NIGHT_R;x.save();x.beginPath();x.rect(-10,-10,BR_W+20,BR_W+20);x.moveTo(K.x+R0,K.y);x.arc(K.x,K.y,R0,0,Math.PI*2);x.clip('evenodd');x.fillStyle=`rgba(4,0,10,${Math.min(.95,B.nightT*2)})`;x.fillRect(-10,-10,BR_W+20,BR_W+20);x.restore();x.save();const gl=x.createRadialGradient(K.x,K.y,R0*.6,K.x,K.y,R0);gl.addColorStop(0,'rgba(0,0,0,0)');gl.addColorStop(1,'rgba(76,29,149,.45)');x.fillStyle=gl;x.beginPath();x.arc(K.x,K.y,R0,0,6.28);x.fill();x.restore()}if(B.darkT>0){x.save();x.beginPath();x.rect(-10,-10,BR_W+20,BR_W+20);B.f.forEach(f=>{if(f.hp>0&&!f.bench){x.moveTo(f.x+110,f.y);x.arc(f.x,f.y,110,0,Math.PI*2)}});x.clip('evenodd');x.fillStyle='rgba(2,6,23,.93)';x.fillRect(-10,-10,BR_W+20,BR_W+20);x.restore()}if(B.surv)svDraw(x);B.f.forEach(f=>{if(f.hp<=0||f.bench||!f.sd||f.w.k!=='stand')return;const S=f.sd,r=f.r*.8;x.save();x.globalAlpha=.5;x.shadowColor='#a78bfa';x.shadowBlur=18;x.beginPath();x.arc(S.x,S.y,r,0,6.28);x.closePath();x.save();x.clip();if(f.img.complete&&f.img.naturalWidth){const iw=f.img.naturalWidth,ih=f.img.naturalHeight,mm=Math.min(iw,ih);x.drawImage(f.img,(iw-mm)/2,0,mm,mm,S.x-r,S.y-r,r*2,r*2)}x.restore();x.fillStyle='rgba(139,92,246,.35)';x.fill();x.lineWidth=3;x.strokeStyle='#c4b5fd';x.stroke();x.restore()});(B.fists||[]).forEach(q=>{x.globalAlpha=Math.min(1,q.life*5);x.font='22px sans-serif';x.fillText('👊',q.x,q.y);x.globalAlpha=1});B.mins.forEach(m=>{if(m.img){const r=15;x.save();x.beginPath();x.arc(m.x,m.y,r,0,6.28);x.closePath();x.save();x.clip();if(m.img.complete&&m.img.naturalWidth){const iw=m.img.naturalWidth,ih=m.img.naturalHeight,mm=Math.min(iw,ih);x.drawImage(m.img,(iw-mm)/2,0,mm,mm,m.x-r,m.y-r,r*2,r*2)}else{x.fillStyle='#64748b';x.fill()}x.restore();x.lineWidth=2.5;x.strokeStyle=m.o.s?'#ef4444':'#fbbf24';x.stroke();x.restore();x.font='bold 9px sans-serif';x.fillStyle='#fff';x.lineWidth=2.5;x.strokeStyle='rgba(0,0,0,.7)';x.strokeText(m.nm,m.x,m.y+r+8);x.fillText(m.nm,m.x,m.y+r+8);return}x.font='20px sans-serif';x.fillText(m.ic,m.x,m.y)});B.pj.forEach(q=>{if(q.txt){x.save();x.font='bold 11px sans-serif';const w=x.measureText(q.ic).width+12;x.fillStyle='rgba(255,255,255,.95)';x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1;x.beginPath();x.roundRect?x.roundRect(q.x-w/2,q.y-9,w,18,9):x.rect(q.x-w/2,q.y-9,w,18);x.fill();x.stroke();x.beginPath();x.moveTo(q.x-4,q.y+8);x.lineTo(q.x-8,q.y+13);x.lineTo(q.x+1,q.y+8);x.fill();x.fillStyle='#1f2937';x.textAlign='center';x.textBaseline='middle';x.fillText(q.ic,q.x,q.y);x.restore();return}if(q.trl){x.save();x.strokeStyle='rgba(196,181,253,.45)';x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(q.x,q.y);x.lineTo(q.x-q.vx*.05,q.y-q.vy*.05);x.stroke();x.restore()}x.font=(q.ic.length>1&&!/\p{Extended_Pictographic}/u.test(q.ic)?'bold 12px':q.ic.length===1&&/[A-Z]/.test(q.ic)?'bold 16px':q.sz+'px')+' sans-serif';x.fillStyle='#fff';x.lineWidth=3;x.strokeStyle='rgba(0,0,0,.6)';if(/^[A-Z0-9⌫⏎]|^(Esc|Ctrl|Tab|F5)$/.test(q.ic))x.strokeText(q.ic,q.x,q.y);x.fillText(q.ic,q.x,q.y)});B.beams.forEach(b=>{x.globalAlpha=Math.min(1,b.life*5);x.strokeStyle=b.col;x.lineWidth=b.wd||4;x.shadowColor=b.col;x.shadowBlur=10;x.beginPath();x.moveTo(b.x1,b.y1);x.lineTo(b.x2,b.y2);x.stroke();x.shadowBlur=0;x.globalAlpha=1});
  brFieldDrawWorld(x);
  /* boss rings, bombs, signature effects and rice belong to the arena, so they are drawn before the view switches to screen units */
  try{brBossDraw(x,B,VW)}catch(e){}try{brRiceDraw(x,B)}catch(e){}
  x.textAlign='center';x.textBaseline='middle';brFxDraw(x,B);
  if(B.cam){x.restore();x.save();x.setTransform(S0,0,0,S0,0,0);if(B.surv)svHud(x)}
  brFieldDrawUI(x,VW);
  if(B.ban){x.globalAlpha=Math.min(1,B.ban.life*2);x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,0,VW,34);let fs=17;x.font=`900 ${fs}px "Oswald",sans-serif`;while(fs>9&&x.measureText(B.ban.t).width>VW-16){fs--;x.font=`900 ${fs}px "Oswald",sans-serif`}x.fillStyle=B.ban.c;x.fillText(B.ban.t,VW/2,18);x.globalAlpha=1}
  if(B.warn&&B.warn.life>0){const a=Math.min(1,B.warn.life);x.globalAlpha=a;x.fillStyle='rgba(127,29,29,.82)';x.fillRect(0,VW/2-58,VW,116);x.strokeStyle='#facc15';x.lineWidth=4;x.setLineDash([14,10]);x.strokeRect(6,VW/2-52,VW-12,104);x.setLineDash([]);x.font='900 34px "Oswald",sans-serif';x.fillStyle='#facc15';x.fillText('⚠️ คู่ปรับ! ⚠️',VW/2,VW/2-14);x.font='bold 14px sans-serif';x.fillStyle='#fff';x.fillText(`${B.warn.t?B.warn.t+' · ':''}ดาเมจ ×1.5 · ท่าคู่ปรับ`,VW/2,VW/2+24);x.globalAlpha=1}
  try{brBeatUI(x,B,VW)}catch(e){}try{brSupDraw(x,B,VW)}catch(e){}if(B.paused&&!B.over&&!B.hz){x.save();x.font='bold 13px sans-serif';x.textAlign='center';x.lineWidth=3;x.strokeStyle='rgba(0,0,0,.75)';x.strokeText('⏸ แตะตัวละครเพื่อดูข้อมูล',VW/2,VW-14);x.fillStyle='#fff';x.fillText('⏸ แตะตัวละครเพื่อดูข้อมูล',VW/2,VW-14);x.restore()}if(B.ts){x.fillStyle='rgba(76,29,149,.22)';x.fillRect(0,0,VW,VW);x.font='900 22px "Oswald",sans-serif';x.fillStyle='#e9d5ff';x.fillText(`⏸️ TIME STOP ${B.ts.t.toFixed(1)}`,VW/2,VW-20)}
  x.restore()}
const BR_RIV=[
 ['ปวีร์ วิลาศชัยเจริญ','ภูชิสส์กานต์ ปานพรม',null,null],
 ['สมิทธิ์ ปทุมสูติ','นันทวัชร์ บุญเฮง',{n:'แย่งซีนพี่กิ๊ฟ',ic:'💘',e:{dmgUp:[1.4,4],confuse:1.5,dash:2,nuke:65,invuln:1}},{n:'เถียงไม่ยอมแพ้',ic:'🗣️',e:{freeze:.8,nuke:50}}],
 ['รุ่งรดิศ บุญพงษ์','รัญชน์ เทวาขลาอังกูร',{n:'เคนโปปิดคอม',ic:'🥋',e:{dash:2,multiHit:[5,12]}},{n:'Ctrl+Z',ic:'⏪',e:{rewind:3,invuln:1.5,keys:[16,13]}}],
 ['สิริกร ปิติเจริญกุล','ปณิธิ โกวานิชย์',{n:'ปิดไฟห้อง',ic:'💡',e:{confuse:1.5,nuke:60}},{n:'ทิ้งถุงเท้าไว้ในห้อง',ic:'🧦',e:{poison:[14,3],nuke:30,dash:1.5}},'ex'],
 ['พชร เพชรโชติ','ปรินทร์ นวลศิริ',{n:'เงาหยุดเวลา',ic:'🌑',e:{freeze:1.2,nuke:60,invuln:1}},{n:'ย้อนเวลาหนีเงา',ic:'⏳',e:{rewind:5,tele:1,invuln:1.5,shoot:[4,28]}}],
 ['วิศเวศ ตรีวิกรม','ภารุจ ตั้งเทียนทอง',{n:'ไอเดียกู้งาน',ic:'💡',e:{shoot:[5,18],slow:2}},{n:'ว่ายหนีงาน',ic:'🏊',e:{dash:2.5,invuln:1.2,heal:60}}],
 ['ทศธรรมรังสี รัตนเสถียร','พีรภาพ เข็มทอง',{n:'ไร้ที่ติ',ic:'🗿',e:{reflect:2,nuke:60}},{n:'จำจุดอ่อน',ic:'🧠',e:{copyAb:1,dmgUp:[1.5,3]}}],
 ['รุ่งรดิศ บุญพงษ์','ภารุจ ตั้งเทียนทอง',{n:'เคนโปกลางสระ',ic:'🥋',e:{multiHit:[4,14],knock:1}},{n:'สาดน้ำใส่',ic:'💦',e:{confuse:1.5,slow:2,nuke:35}}],
 ['สมิทธิ์ ปทุมสูติ','ธีระวิศว์ พันธ์มีเชาว์',null,null,'fr'],
 ['นที ศรีหิรัญพัลลภ','ขจรศักดิ์ ดาวเรือง',null,null,'fr'],
 ['โชติพัฒน์ ศยามพรรณราย','ศตายุ ไพรจรุงสิทธิ์',{n:'บัตรพ่อไม่มีลิมิต',ic:'💳',e:{dmgUp:[1.5,4],shoot:[3,22]}},{n:'จ้างคนมาตี',ic:'💸',e:{summon:[2,5,8],shield:40}},null,'ai'],
 ['ภาสวุฒิ ณ นคร','จุฑาภัทร ดวงจินดา',{n:'ยิงจุดโทษ',ic:'⚽',e:{shoot:[2,38],knock:1}},{n:'ถีบลอยฟ้า',ic:'🦘',e:{dash:1.2,multiHit:[2,12]}},null,'ai'],
 ['กิตติธาดา โสมรรค','ภูดิศ แก้วภักดี',{n:'กับระเบิดดักวิทยุ',ic:'💣',e:{bomb:[1.5,150,70],slow:2,dmgUp:[1.6,4],invuln:.8}},{n:'ยิงสกัดถล่มฐาน',ic:'📻',e:{burst:[5,9]}},null,'ai'],
 ['ปาลินธน์ โชคจินดาชัย','บุญกัญจน์ อร่ามรุ่งโรจน์',{n:'เดิมพันหมดหน้าตัก',ic:'🎲',e:{coin:[{nuke:40},{selfDmg:40}]}},{n:'ไพ่โกง',ic:'🃏',e:{copyAb:1,confuse:1.5,nuke:40}},null,'ai'],
 ['สรวิชญ์ เอื้อสุกิจวัฒนา','ดุลยวัต เสรีวัฒนา',{n:'เฉลยก่อนสอบ',ic:'📄',e:{dmgUp:[2.4,5],confuse:1.5,nuke:70,heal:120,invuln:1}},{n:'อ่านทั้งคืน',ic:'📚',e:{healPct:.04}},null,'ai'],
 ['ณัฐพล อุทรักษ์','กันตพิชญ์ ศุภนุกูลสมัย',{n:'เหน่อแข่งเบส',ic:'🗯️',e:{confuse:.4}},{n:'เบสกลบเสียง',ic:'🎸',e:{slow:4,burst:[14,22],shield:60}},null,'ai'],
 ['บูรพา อาชากุลวาณิช','ธิติพงศ์ เสถียรสัมฤทธิ์',{n:'ซ้อมรบสนามจริง',ic:'🪖',e:{shoot:[5,11],dash:1}},{n:'ไม้เท้าสั่งสอน',ic:'🦯',e:{knock:1,freeze:.6,nuke:30}},null,'ai'],
 ['คุณานนท์ เริงทรง','สิรภพ อัฒพันธ์',{n:'อึดกว่า',ic:'🧗',e:{reflect:.7,heal:15}},{n:'โยนงานให้',ic:'📦',e:{pull:1,poison:[20,4],dmgUp:[1.5,4],nuke:40}},null,'ai'],
 ['ฐิรกร เณรยอด','ยศกร ชวรัตนานันท์',{n:'ขอสงบศึก',ic:'🕊️',e:{freeze:1.2,healPct:.08}},{n:'เรียกแก๊งรุม',ic:'👬',e:{summon:[3,4,7]}},null,'ai'],
 ['กัญจน์ กลินวิทยา','ปัณณธร ยุคันตพรพงษ์',{n:'อารมณ์ขึ้น',ic:'😤',e:{dmgUp:[1.7,3],selfDmg:10}},{n:'ปิดกล้องหนีสังคม',ic:'🐠',e:{tele:1,invuln:1,confuse:.8}},null,'ai']];
const BR_FRIEND=[['สมิทธิ์ ปทุมสูติ','ธีระวิศว์ พันธ์มีเชาว์',{k:'smit',n:'แข่งกันเท่',ic:'💘',d:'โดนเพื่อนตีแต่ละครั้ง ดาเมจ +1% (สูงสุด +25%)'},{k:'teera',n:'เพลงแซวเพื่อน',ic:'🎶',d:'ทุก 5 วินาทีร้องเพลงแซว เพื่อนงง 1 วินาที และฟื้น 60'}],
 ['นที ศรีหิรัญพัลลภ','ขจรศักดิ์ ดาวเรือง',{k:'natee',n:'จิ้มตูดเพื่อน',ic:'👉',d:'ตีโดนเพื่อน 30% จิ้มตูด: ดาเมจเพิ่ม 12 และเพื่อนสะดุ้งพุ่งมั่ว'},{k:'kajorn',n:'ตบวอลเลย์ใส่เพื่อน',ic:'🏐',d:'ทุก 7 วินาทีตบลูกวอลเลย์ใส่เพื่อน ดาเมจ 24 + กระเด็น'}]];
function brFriendPairOf(A,B){return BR_FRIEND.find(r=>(A.includes(r[0])&&B.includes(r[1]))||(A.includes(r[1])&&B.includes(r[0])))}
function brFriend(){for(const r of BR_FRIEND){const A=BR.f.find(f=>f.p.name===r[0]),B2=BR.f.find(f=>f.p.name===r[1]);if(A&&B2&&A.s!==B2.s){A.frP=r[2].k;A.frF=B2;B2.frP=r[3].k;B2.frF=A;BR.friend={A,B:B2,r,shown:0}}}}
function brFriendChk(){const v=BR.friend;if(v&&!v.shown&&[v.A,v.B].every(f=>f.hp>0&&!f.bench)){v.shown=1;brBan(`🤝 เพื่อนซี้ประลอง! ${nm1(v.A.p.name)} × ${nm1(v.B.p.name)}`,'#86efac');brFeed(`🤝 ${nm1(v.A.p.name)}: ${v.r[2].ic} ${v.r[2].n} · ${nm1(v.B.p.name)}: ${v.r[3].ic} ${v.r[3].n}`)}}
function brRivPairOf(A,B){return BR_RIV.find(r=>(A.includes(r[0])&&B.includes(r[1]))||(A.includes(r[1])&&B.includes(r[0])))}
function brRival(){BR.rivs=[];BR.friend=null;brFriend();for(const r of BR_RIV){const A=BR.f.find(f=>f.p.name===r[0]),B2=BR.f.find(f=>f.p.name===r[1]);if(A&&B2&&A.s!==B2.s)BR.rivs.push({A,B:B2,r,shown:0})}brRivChk()}
function brRivAct(){return BR&&BR.rivs?BR.rivs.find(v=>[v.A,v.B].every(f=>f.hp>0&&!f.bench)):null}
function brRivOn(){return !!brRivAct()}
function brRivEnh(){const v=brRivAct();return !!(v&&!v.r[2])}
function brRivDef(f){const v=brRivAct();if(!v)return null;return f===v.A?v.r[2]:f===v.B?v.r[3]:null}
function brRivChk(){brFriendChk();const v=brRivAct();if(v&&!v.shown){v.shown=1;BR.rival=1;BR.warn={life:3,t:`${v.r[4]==='ex'?'🛏️ อดีตรูมเมท · ':v.r[4]==='fr'?'🤝 เพื่อนซี้ · ':''}${nm1(v.A.p.name)} ⚔️ ${nm1(v.B.p.name)}`};v.A.rvT=2;v.B.rvT=2.5;brFeed(`⚠️ ${v.r[4]==='fr'?'คู่ปรับเพื่อนซี้':'คู่ปรับ'}เจอกัน! ${nm1(v.A.p.name)} vs ${nm1(v.B.p.name)} · ดาเมจ ×1.5`)}}
function brHudSide(f,k){return `<div class="bh s${f.s}" data-k="${k}"><img src="${f.p.img}" alt=""><div class="bh-i"><b>${esc(secDN(f.p))}</b><div class="bh-hp"><i></i><em></em></div><div class="bh-ul"><i></i></div><div class="bh-cd"><span class="bcd">${f.k.ab.ic}</span><span class="w">${f.w.ic}</span>${f.k.ps?`<span class="bh-ps" title="${esc(f.k.ps.n)}">${f.k.ps.ic}</span>`:''}<span class="st"></span></div></div></div>`}
function brStateTxt(f){const s=f.st,t=x=>(+x).toFixed(1)+'s';if(f.hp<=0)return 'K.O.';if(f.jmp)return '🦘 กระโดดถล่ม';if(f.dcr)return '🍻 พุ่งเมา!';if(f.drunk)return `🥴 เมา${f.b2T>0?' · ปาเบิ้ล':''}`;if(f.shark)return f.shark.t<2?`🦈 ชาร์จ ${(2-f.shark.t).toFixed(1)}s`:'🦈 พุ่ง!';if(f.asl)return 'Zzzz';if(f.k.zzzP)return `💤 ความเร็ว ${Math.round((f.zzMul??1)*100)}%`;if(f.field)return `🏥 เข้า Field: ${Math.max(0,9.4-f.field.t).toFixed(1)}s`;if(B_ts(f))return 'TIME STOP';
  if(s.slp)return `หลับ+สวนกลับ: ${t(s.slp)}`;if(s.frz)return `หยุดนิ่ง: ${t(s.frz)}`;if(s.err)return `มึน เดินมั่ว: ${t(s.err)}`;if(s.unsp)return `ถอดเฝือก: ${t(s.unsp)}`;if(f.rush)return 'RUSH!';if(s.conf)return `งง: ${t(s.conf)}`;if(s.dis)return `ตาพร่า: ${t(s.dis)}`;if(s.sil)return `ใบ้: ${t(s.sil)}`;if(s.inv)return `อมตะ: ${t(s.inv)}`;if(s.dmgUp)return `บัฟดาเมจ ×${s.dmgUp[0]}: ${t(s.dmgUp[1])}`;
  if(f.k.phase&&f.ph>1)return `PHASE ${f.ph}`;const w=f.w;return w.cd?`${w.n.toUpperCase()}: ${f.wT>0?t(f.wT):'พร้อม'}`:`${w.n.toUpperCase()}`}
function B_ts(f){return BR.ts&&BR.ts.o!==f&&BR.ts.o.s!==f.s}
function brStatUpd(){const B=BR,el=document.getElementById('brStat');if(!el)return;const side=s0=>{const T=B.f.filter(f=>f.s===s0);return T.find(f=>f.hp>0&&!f.bench&&!f.off)||T.find(f=>f.hp>0&&!f.bench)||T.find(f=>f.hp>0)||T[T.length-1]};
  const col=f=>{const t=x=>Math.max(0,x).toFixed(1)+'s';return `<div class="bst s${f.s}"><div class="bst-n">${f.s?'🔴':'🟡'} ${esc(nm1(f.p.name))}</div><div>❤️ HP <b>${Math.max(0,Math.ceil(f.hp))}</b><small>/${f.mx}</small>${f.sh>=1?` 🛡️<b>${Math.round(f.sh)}</b>`:''}</div><div class="bst-s">[${esc(brStateTxt(f))}]</div><div>✨ ${f.k.ab.ic} ${f.abT>0?t(f.abT):'พร้อม'} · ⚡ ${Math.floor(f.ult)}%</div>${f.k.ps?`<div class="bst-ps${BR.time-(f.psFl??-9)<.6?' fl':''}">🔷 ${f.k.ps.ic} ${esc(f.k.ps.n)}</div>`:''}</div>`};
  el.innerHTML=col(side(0))+(B.surv?`<div class="bst s1"><div class="bst-n">🧟 Survival</div><div>⏱️ <b>${svClock(B.bt)}</b></div><div>☠️ <b>${B.sv.kills}</b> · Lv <b>${B.sv.lv}</b></div><div class="bst-s">🧰 ${Object.entries(B.sv.up).filter(([k])=>SV_UP[k]&&svIsW(k)).map(([k,v])=>SV_UP[k][0]+v).join(' ')||'—'}</div><div>🌟 ${Object.entries(B.sv.up).filter(([k])=>SV_UP[k]&&svIsS(k)).map(([k,v])=>SV_UP[k][0]+v).join(' ')||'—'}</div></div>`:col(side(1)))}
function brHud(){const B=BR;if(!B||!B.hud)return;brStatUpd();B.f.forEach((f,k)=>{const h=B.hud[k];if(!h)return;h.el.classList.toggle('dead',f.hp<=0);h.el.classList.toggle('wait',f.hp>0&&!!f.bench&&!f.off);h.el.classList.toggle('psfl',BR.time-(f.psFl??-9)<.6);const pc=Math.max(0,f.hp/f.mx*100);h.hp.style.width=pc+'%';h.hp.className=pc<25?'lo':pc<50?'mid':'';h.hpT.textContent=f.hp<=0?'💀':`${Math.ceil(f.hp)}${f.sh>=1?` +🛡️${Math.round(f.sh)}`:''}`;h.ul.style.width=Math.max(0,f.ult)+'%';h.ul.parentNode.classList.toggle('full',f.ult>=95);
   h.ab.style.setProperty('--p',Math.round((1-Math.max(0,f.abT)/f.k.ab.cd)*100)+'%');h.w.textContent=f.w.ic;
   const s=f.st;h.st.textContent=f.hp<=0?'':[s.inv?'👻':'',s.frz?'🧊':'',s.conf?'🌀':'',s.poi?'🤢':'',s.unsp?'💪':'',f.k&&f.k.splint&&!s.unsp?'🦴':'',s.slow||s.sl3?'🐌':'',s.dash?'💨':'',s.dmgUp?'⚔️':'',s.reflect?'🪞':'',f.rev?'✨':'',f.vuln?`🎯${Math.round(f.vuln*100)}%`:''].join('')});
  B.clk.textContent=`⏱️ ${Math.floor(B.time)}s${B.ot>1?` · ดาเมจ ×${B.ot}`:''}`;if(B.feedDirty){B.feedDirty=0;B.feedEl.innerHTML=(B.feed||[]).join('<br>')}}
function brFight(ids,o={}){const n=ids.length/2,P=ids.map(i=>RGP[i]);sndInit();const seed=o.seed??(Math.random()*4294967296>>>0),rng=brRng(seed),mapK=o.map||brMapKey();arRound.textContent=o.surv?'🧟 Survival':o.daily?'🗓️ Daily Challenge':o.rush?`👑 Boss Rush ${Math.min(5,RUSH.round)}/5`:o.tour?`🏆 ${trRoundName(TR.size,TR.rounds.length-1)}`:`🗳️ Candidate Brawl${n>1?` ${n}v${n}`:''}`;
  arBody.innerHTML=`<div class="ar-wrap br"><p class="br-title">${o.surv?`🧟 ${esc(nm1(P[0].name))} <span>· Survival</span>`:''}${o.surv?'':o.replay?'<em class="br-rp">🎬 REPLAY</em> ':''}${o.surv?'':n===1?`${esc(nm1(P[0].name))} <span>vs</span> ${esc(nm1(P[1].name))}`:`🟡 ทีมเหลือง <span>vs</span> 🔴 ทีมแดง`}</p>
   <div class="bh-row${n>1?' team':''}" id="brHud"></div>
   <div class="br-stage"><canvas id="brC"></canvas><div id="brEnd"></div></div>
   <div class="br-bar"><span id="brClk">⏱️ 0s</span><button data-b="spd">⏩ ×${BR_SPEED}</button><button data-b="pause">⏸</button><button data-b="snd">${SND.on?'🔊':'🔇'}</button><button data-b="re">🔁</button><button data-b="quit">✕</button></div>
   ${o.surv?'<div class="sv-eq" id="svEq"></div>':''}<div class="br-stat" id="brStat"></div><div class="br-feed" id="brFeed"></div></div>`;
  const cv=document.getElementById('brC'),W=Math.max(240,Math.min((arBody.clientWidth||document.documentElement.clientWidth||innerWidth||360)-24,460)),dpr=window.devicePixelRatio||1;cv.style.width=W+'px';cv.style.height=W+'px';cv.width=Math.round(W*dpr);cv.height=Math.round(W*dpr);
  BR_W=o.surv?720:o.rush?(BR_MAPS[mapK].sz?Math.round(BR_MAPS[mapK].sz*1.2):540):(BR_MAPS[mapK].sz||360);BR={ids,n,seed,rng,tour:o.tour,replay:o.replay,cv,cx:cv.getContext('2d'),f:brWith(rng,()=>P.map((p,k)=>brF(p,k<n?0:1,k%n,n))),pj:[],mins:[],pud:[],bombs:[],pu:[],fx:[],rings:[],beams:[],lobs:[],mines:[],booms:[],trucks:[],cc:{},time:0,ot:1,colCd:0,puT:5,shake:0,paused:false,over:null,last:performance.now(),feed:[]};
  BR.opt=o;BR.rush=o.rush;BR.sdAt=150;if(o.surv){setTimeout(svEqDraw,60);BR.surv=1;BR.cam=1;BR.sdAt=1e9}if(!o.tour&&!o.rush&&!o.daily&&!o.surv){BR.f.forEach(f=>{f.mx=Math.round(f.mx*BRC.hp);f.hp=f.mx});BR.noPu=!BRC.pu;BR.sdAt=BRC.sd||1e9;BR.custom=1}brMapInit(BR,mapK);{const sIds=o.sup!==undefined?o.sup:(n===1&&!o.surv?(o.tour?trSupFor(ids):o.rush?[((o.daily?DAILY:RUSH)||{}).sup??null,null]:(SUP_ON?SUP_SEL.map(i=>supOk(i)&&!ids.includes(i)?i:null):null)):null);brSupInit(BR,sIds)}if(o.rush)rushPrep(BR);if(o.surv)svPrep(BR);brWith(rng,brRival);const run=BR,hudEl=document.getElementById('brHud');
  hudEl.innerHTML=`<div class="bh-col">${run.f.map((f,k)=>f.s===0?brHudSide(f,k):'').join('')}</div><span class="brs-vs">VS</span><div class="bh-col">${run.f.map((f,k)=>f.s===1?brHudSide(f,k):'').join('')}</div>`;
  run.hud=run.f.map((f,k)=>{const e=hudEl.querySelector(`.bh[data-k="${k}"]`);return {el:e,hp:e.querySelector('.bh-hp i'),hpT:e.querySelector('.bh-hp em'),ul:e.querySelector('.bh-ul i'),ab:e.querySelector('.bh-cd .bcd'),w:e.querySelector('.bh-cd .w'),st:e.querySelector('.bh-cd .st')}});
  try{brSupHud(run,hudEl)}catch(e){}if(o.surv)hudEl.classList.add('surv');run.clk=document.getElementById('brClk');run.feedEl=document.getElementById('brFeed');brFeed('🥊 เริ่มปะทะ!');brBan(`🗺️ ${BR_MAPS[mapK].ic} ${BR_MAPS[mapK].n}`,'#fde68a');if(BR.syn)[0,1].forEach(s=>{if(BR.syn[s].length)brFeed(`${s?'🔴':'🟡'} ซินเนอร์จี: ${BR.syn[s].map(y=>y.ic+' '+y.n).join(' · ')}`)});if(BR.f.some(f=>f.phb))brFeed(`🛡️ เจอ ทศธรรมรังสี! ฝั่งตรงข้าม HP ×${BR_PHB}`);
  arBody.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const k=b.dataset.b;if(k==='spd'){BR_SPEED=BR_SPEED>=4?1:BR_SPEED+1;try{localStorage.setItem('brSpd',BR_SPEED)}catch(e){}b.textContent=`⏩ ×${BR_SPEED}`}
    if(k==='pause'){run.paused=!run.paused;if(!run.paused)document.querySelectorAll('.br-insp').forEach(e=>e.remove());b.textContent=run.paused?'▶️':'⏸';b.classList.toggle('on',run.paused)}if(k==='snd'){SND.on=!SND.on;try{localStorage.setItem('brSnd',SND.on?'1':'0')}catch(e){}b.textContent=SND.on?'🔊':'🔇';if(SND.on)sndInit()}if(k==='re'){run.dead=1;brFight(ids,o.surv?{surv:1,map:mapK}:o.daily?{rush:1,daily:1,seed:o.seed,map:mapK}:{map:o.tour||o.rush?mapK:o.map,tour:o.tour,rush:o.rush})}if(k==='quit'){run.dead=1;BR=null;o.surv?svPick():o.daily?dailyShow():o.rush?rushShow():o.tour?trShow():brIntro(ids)}});
  cv.addEventListener('click',e=>brCanvasTap(run,cv,e));if(!o.net){try{hzMaybe(run,cv)}catch(e){}try{hxInvBrawl(run)}catch(e){}}else{run.net=o.net;try{netBrHook(run)}catch(e){}}let hudT=0;const loop=t=>{if(run.dead||BR!==run||!document.body.contains(cv))return;let dt=Math.min(.05,(t-run.last)/1000);run.last=t;
    if(!run.paused&&run.supFrz){const Z=run.supFrz;Z.t+=dt*Math.min(2,BR_SPEED);Z.S.an=2*(1-Math.min(1,Z.t/Z.dur));if(Z.t>=Z.dur){run.supFrz=null;Z.S.an=0;Z.S.t=0;Z.S.n=(Z.S.n||0)+1;if(Z.al.hp>0&&!run.over)brWith(run.rng,()=>brSupApply(Z.al,Z.S.D.e))}}else if(!run.paused){const sm=run.over&&run.over.t<1.5?.28:1;run.acc=(run.acc||0)+dt*BR_SPEED*sm*(run.hold?0:1);let j=0;brWith(run.rng,()=>{while(run.acc>=1/120&&j<48&&!run.supFrz){brStep(1/120);run.acc-=1/120;j++}});if(j>=48||run.supFrz)run.acc=0}brDraw();hudT+=dt;if(hudT>.08){hudT=0;brHud()}
    if(run.over){run.over.t+=dt;if(run.over.t>1.7&&!run.shown){run.shown=1;brHud();brResult()}if(run.over.t>3.5)return}requestAnimationFrame(loop)};requestAnimationFrame(loop)}

function brSumHtml(B){const F=B.f.filter(f=>!f.grunt&&!f.svBoss),S=B.sup||[],n=B.n||1,v=(f,k)=>Math.round(Math.max(0,f[k]||0));
  if(n===1&&F.length>=2){const a=B.f[0],b=B.f[1],rows=[['❤️ HP เหลือ',x=>Math.max(0,Math.ceil(x.hp)),1],['⚔️ ดาเมจที่ทำ',x=>v(x,'dealt'),1],['🛡️ ดาเมจที่รับ',x=>v(x,'taken'),-1],['💚 ฮีล',x=>v(x,'healed'),1],['💥 ฮิตแรงสุด',x=>v(x,'mxH'),1,x=>x.mxK||''],['✨ ใช้สกิล',x=>x.abN||0,1],['💥 ใช้อัลติ',x=>x.ulN||0,1]];
    const sp=s=>S[s]?`${S[s].D.ic} ${esc(nm1(S[s].p.name))} ×${S[s].n||0}`:'—',win=B.over?B.over.w:-1;
    return `<div class="br-sum"><div class="bs-t0">📊 สรุปแมตช์</div><div class="bs-h"><span class="${win===0?'w':''}"><img src="${a.p.img}" alt=""><i>${win===0?'🏆 ':''}${esc(nm1(a.p.name))}</i></span><span class="r ${win===1?'w':''}"><i>${esc(nm1(b.p.name))}${win===1?' 🏆':''}</i><img src="${b.p.img}" alt=""></span></div>${rows.map(([l,g,dir,ic])=>{const x=g(a),y=g(b),ba=dir>0?x>y:x<y,bb=dir>0?y>x:y<x;return `<div class="bs-r"><span class="${ba?'hi':''}">${ic?ic(a)+' ':''}${x}</span><em>${l}</em><span class="${bb?'hi':''}">${ic?ic(b)+' ':''}${y}</span></div>`}).join('')}${S[0]||S[1]?`<div class="bs-r"><span>${sp(0)}</span><em>🤝 ซัพพอร์ต</em><span>${sp(1)}</span></div>`:''}<div class="bs-r"><span></span><em>⏱️ ${Math.round(B.time)}s</em><span></span></div></div>`}
  return `<div class="br-sum"><div class="bs-h"><b>📊 สรุปแมตช์ · ⏱️ ${Math.round(B.time)}s</b></div><div class="bs-t"><div class="bs-tr bs-th"><span></span><span>⚔️</span><span>🛡️</span><span>💚</span><span>💥</span></div>${F.map(f=>{const idle=!(f.dealt>0||f.taken>0||f.healed>0);return `<div class="bs-tr bt${f.s} ${f.hp<=0?'bs-ko':''}"><span><img src="${f.p.img}" alt="">${f.s?'🔴':'🟡'} ${esc(nm1(f.p.name))}</span>${idle?'<span class="bs-idle">ไม่ได้ลงสนาม</span>':`<span>${v(f,'dealt')}</span><span>${v(f,'taken')}</span><span>${v(f,'healed')}</span><span>${f.mxK||''}${v(f,'mxH')}</span>`}</div>`}).join('')}</div></div>`}

const BR_STI={frz:'🧊 แข็ง',conf:'🌀 งง',slow:'🐌 ช้า',sl3:'🐌 ช้า',poi:'🤢 พิษ',dis:'😍 ตาพร่า',hyp:'💫 โดนสะกด',inv:'👻 อมตะ',dash:'💨 พุ่ง',dmgUp:'⚔️ ดาเมจขึ้น',reflect:'🪞 สะท้อน',vul:'👀 รับดาเมจเพิ่ม',sil:'🤐 ใบ้',hot:'💞 ฟื้นต่อเนื่อง',parry:'🥋 ตั้งท่า',dr:'🔰 ลดดาเมจ',unsp:'💪 ถอดเฝือก',grow:'🍔 ตัวใหญ่'};
function brStList(f){const o=[];for(const k in f.st){const v=f.st[k],L=BR_STI[k];if(!L||!v)continue;const t=typeof v==='number'?v:Array.isArray(v)?v[v.length-1]:0;if(t>0)o.push(`<span>${L} ${t.toFixed(1)}s</span>`)}if(f.sh>0)o.push(`<span>🛡️ โล่ ${Math.round(f.sh)}</span>`);if(f.nrfT>BR.time)o.push(`<span>⬇️ nerfed ${(f.nrfT-BR.time).toFixed(1)}s</span>`);return o.join('')||'<span>—</span>'}
function brInspect(f){const B=BR;if(!B)return;const k=f.k,S=B.sup&&B.sup[f.s];document.querySelectorAll('.br-insp').forEach(e=>e.remove());const d=document.createElement('div');d.className='br-insp';
  d.innerHTML=`<div class="bi-box s${f.s}"><button class="bi-x" aria-label="ปิด">✕</button><div class="bi-h"><img src="${f.p.img}" alt=""><div><b>${esc(secDN(f.p))}</b><small>${esc(k.t)}</small><div class="bi-hp"><i style="width:${Math.max(0,f.hp/f.mx*100)}%"></i><em>❤️ ${Math.ceil(Math.max(0,f.hp))}/${f.mx}</em></div><small>⚡ Ult ${Math.round(f.ult>0?f.ult:0)}%</small></div></div>
   <div class="bi-st">${brStList(f)}</div>
   <div class="bi-k"><div><b>🗡️ ${f.w.ic} ${esc(f.w.n)}</b><small>${brWpD(f.w)}</small></div><div><b>✨ ${k.ab.ic} ${esc(k.ab.n)}</b> <em>${f.abT>0?`อีก ${f.abT.toFixed(1)}s`:'พร้อม'}</em><small>${(k.ab.d||brED(k.ab.e))}</small></div><div><b>💥 ${k.ul.ic} ${esc(k.ul.n)}</b><small>${(k.ul.d||brED(k.ul.e))}</small></div>${brPassives(k).map(([n,dd])=>`<div><b>🔷 ${n}</b><small>${dd}</small></div>`).join('')}${S?`<div><b>🤝 ${S.D.ic} ${esc(S.D.n)}</b> <em>${esc(nm1(S.p.name))} · ${Math.round(Math.min(1,S.t/S.cd)*100)}%</em><small>${esc(S.D.d)}</small></div>`:''}</div></div>`;
  document.body.appendChild(d);const close=()=>d.remove();d.querySelector('.bi-x').onclick=close;d.onclick=e=>{if(e.target===d)close()}}
function brCanvasTap(run,cv,e){if(!run.paused||BR!==run)return;const r=cv.getBoundingClientRect(),B=run;let x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;if(B.cam){const P=B.f[0],cx=Math.max(180,Math.min(BR_W-180,P.x)),cy=Math.max(180,Math.min(BR_W-180,P.y));x=x*360+cx-180;y=y*360+cy-180}else{x*=BR_W;y*=BR_W}let best=null,bd=1e9;B.f.forEach(f=>{if(f.bench||f.off)return;const d=Math.hypot(f.x-x,f.y-y);if(d<f.r+14&&d<bd){bd=d;best=f}});if(best)brInspect(best)}
function brResult(){const B=BR,n=B.n||1,W=B.f.filter(f=>f.s===B.over.w),L=B.f.filter(f=>f.s!==B.over.w),wn=brWins(),sum=(a,k)=>Math.round(a.reduce((x,f)=>x+Math.max(0,f[k]),0));
  const el=document.getElementById('brEnd');el.className='show';const w=W[0],mvp=B.f.reduce((a,b)=>b.dealt>a.dealt?b:a);
  el.innerHTML=n===1?`<div class="br-win"><img src="${w.p.img}" alt=""><p class="big">🏆 ${esc(nm1(w.p.name))} ชนะ!</p><p class="br-wt">${w.k.t} · ชนะรวม ${wn[w.p.name]||1} ครั้ง</p>
   <p class="br-wt">❤️ เหลือ ${Math.ceil(w.hp)} · ⏱️ ${Math.round(B.time)}s</p>
   <div class="br-wb"><button class="pri" id="brRe">🔁 รีแมตช์</button><button id="brNew">✏️ คู่ใหม่</button><button id="brRnd">🎲 สุ่ม</button></div></div>`
   :`<div class="br-win"><p class="big">🏆 ทีม${B.over.w?'แดง':'เหลือง'}ชนะ!</p><div class="br-tw">${W.map(f=>`<img class="${f.hp<=0?'ko':''}" src="${f.p.img}" alt="">`).join('')}</div>
   <p class="br-wt">⭐ MVP: ${esc(nm1(mvp.p.name))} · ดาเมจ ${Math.round(mvp.dealt)}</p>
   <div class="br-st"><span>🟡 ดาเมจทีม<b>${sum(B.f.filter(f=>f.s===0),'dealt')}</b></span><span>🔴 ดาเมจทีม<b>${sum(B.f.filter(f=>f.s===1),'dealt')}</b></span><span>❤️ ผู้รอด<b>${W.filter(f=>f.hp>0).length}/${n}</b></span><span>⏱️ เวลา<b>${Math.round(B.time)}s</b></span></div>
   <div class="br-wb"><button class="pri" id="brRe">🔁 รีแมตช์</button><button id="brNew">✏️ ทีมใหม่</button><button id="brRnd">🎲 สุ่ม</button></div></div>`;
  const ids=B.ids,O=B.opt||{},rp=()=>brFight(ids,{seed:B.seed,map:B.map,replay:1,tour:O.tour,rush:O.rush,daily:O.daily});if(O.surv){svResult(B,el);return}try{const wb=el.querySelector('.br-wb');if(wb){wb.insertAdjacentHTML('beforebegin','<div class="br-sumb"><button id="brSumB">📊 ดูสรุปแมตช์</button></div>');const h=brSumHtml(B);document.getElementById('brSumB').onclick=()=>{document.querySelectorAll('.br-insp').forEach(e=>e.remove());const d=document.createElement('div');d.className='br-insp';d.innerHTML=`<div class="bi-box"><button class="bi-x" aria-label="ปิด">✕</button>${h}</div>`;document.body.appendChild(d);d.querySelector('.bi-x').onclick=()=>d.remove();d.onclick=e=>{if(e.target===d)d.remove()}}}}catch(e){}if(O.daily){const won=ids[B.over.w]===DAILY.pid;if(!O.replay&&!B.recorded){B.recorded=1;dailyRecord(won,B.time)}el.querySelector('.br-win').insertAdjacentHTML('afterbegin',`<p class="br-ser">${won?`🏆 ล้มบอสได้ใน ${Math.round(B.time)}s!`:`⏱️ รอดได้ ${Math.round(B.time)} วินาที`}</p>`);el.querySelector('.br-wb').innerHTML=`<button class="pri" id="dyBack">🗓️ กลับหน้า Daily</button><button id="brRp">🎬 รีเพลย์</button>`;document.getElementById('dyBack').onclick=()=>{BR=null;dailyShow()};document.getElementById('brRp').onclick=rp;return}if(O.rush){if(!O.replay&&!B.recorded){B.recorded=1;rushRecord(ids[B.over.w]===RUSH.pid,B.f[0])}const won=ids[B.over.w]===RUSH.pid;el.querySelector('.br-wb').innerHTML=`<button class="pri" id="rsNext">${won?(RUSH.round>5?'🏆 ดูผลรวม':'➡️ บอสถัดไป'):'💀 สรุปผล'}</button><button id="brRp">🎬 รีเพลย์</button>`;document.getElementById('rsNext').onclick=()=>{BR=null;rushShow()};document.getElementById('brRp').onclick=rp;return}if(O.tour){if(!O.replay&&!B.recorded){B.recorded=1;trRecord(ids[B.over.w],{[ids[0]]:B.f[0].dealt,[ids[1]]:B.f[1].dealt})}el.querySelector('.br-wb').innerHTML=`<button class="pri" id="trBack">🏆 กลับไปที่สาย</button><button id="brRp">🎬 รีเพลย์</button>`;document.getElementById('trBack').onclick=()=>{BR=null;trShow()};document.getElementById('brRp').onclick=rp;return}if(BRC.ft>1&&!O.replay){const key=ids.join(',');if(!SER||SER.key!==key||SER.done)SER={key,sc:[0,0],g:0};if(!B.serRec){B.serRec=1;SER.sc[B.over.w]++;SER.g++}const won=SER.sc.findIndex(x=>x>=BRC.ft);SER.done=won>=0;const L=n===1?[nm1(B.f[0].p.name),nm1(B.f[1].p.name)]:['ทีมเหลือง','ทีมแดง'];
   el.querySelector('.br-win').insertAdjacentHTML('afterbegin',`<p class="br-ser">${SER.done?`🏆 ${esc(L[won])} ชนะซีรีส์ ${SER.sc[won]}–${SER.sc[1-won]}!`:`ซีรีส์ (ใครชนะ ${BRC.ft} ก่อน) · 🟡 ${SER.sc[0]} – ${SER.sc[1]} 🔴`}</p>`);
   if(!SER.done){el.querySelector('.br-wb').innerHTML=`<button class="pri" id="brSerN">➡️ เกมที่ ${SER.g+1}</button><button id="brRp">🎬 รีเพลย์</button><button id="brNew">✏️ ${n===1?'คู่ใหม่':'ทีมใหม่'}</button>`;document.getElementById('brSerN').onclick=()=>brFight(ids,{map:O.map});document.getElementById('brRp').onclick=rp;document.getElementById('brNew').onclick=()=>{BR=null;SER=null;BR_N=n;brPick()};return}SER=null}
  el.querySelector('.br-wb').insertAdjacentHTML('beforeend','<button id="brRp">🎬 รีเพลย์</button>');document.getElementById('brRp').onclick=rp;document.getElementById('brRe').onclick=()=>brFight(ids,{map:O.map});document.getElementById('brNew').onclick=()=>{BR=null;BR_N=n;brPick()};document.getElementById('brRnd').onclick=()=>brIntro(brRnd(n))}

/* ---------- save / resume (Roguelite, Tower, Auto Battle) ---------- */
const SV_K={rogue:'svRogue',tower:'svTower',auto:'svAuto',hell:'svHell',dorm:'svDorm'};
function svPut(k,o){try{localStorage.setItem(SV_K[k],JSON.stringify(o,(key,v)=>key==='p'&&v&&v.name&&v.img?{__p:v.name}:(key==='sel'?null:v)))}catch(e){}}
function svGet(k){try{const t=localStorage.getItem(SV_K[k]);if(!t)return null;return JSON.parse(t,(key,v)=>v&&v.__p?RGP.find(x=>x.name===v.__p)||null:v)}catch(e){return null}}
function svDel(k){try{localStorage.removeItem(SV_K[k])}catch(e){}}
function svList(){const o=[];const r=svGet('rogue');if(r&&r.team&&r.team.every(m=>m.p))o.push(['rogue','🗺️',`Roguelite · ชั้น ${r.layer} ด่าน ${r.step+1}`,`ทีม ${r.team.length} คน · 🪙 ${r.coins}`]);
  const t=svGet('tower');if(t&&t.mem&&Object.values(t.mem).every(m=>m.p))o.push(['tower','🗼',`Tower · ชั้น ${t.floor}`,`ทีม ${t.team.length} คน`]);
  const a=svGet('auto');if(a&&a.round)o.push(['auto','🧩',`Auto Battle · รอบ ${a.round}`,`HP ${a.hp} · 🪙 ${a.coins} · Lv.${a.lvl}`]);
  const h=svGet('hell');if(h&&h.p)o.push(['hell','📅',`Hell Week · ${HW_DAY[Math.min(3,h.day)]} ${HW_SLOT[h.slot]}`,`${nm1(h.p.name)} · พร้อมสอบ ${Math.round(h.r)}`]);
  const d=svGet('dorm');if(d&&d.week)o.push(['dorm','🏢',`Dorm Manager · สัปดาห์ ${d.week}/12`,`ลูกหอ ${d.res.length} คน · 💰 ${d.money}`]);return o}
function svResume(k){const o=svGet(k);if(!o)return menu();if(k==='hell'){HW=hwHydrate(o);return hwSlot()}if(k==='dorm'){DM=o;return dmWeek()}if(k==='rogue'){RS=o;rgMap()}else if(k==='tower'){T=o;towerGate()}else{AC=o;AC.sel=null;acPrep()}}
let MENU_G='';
const MENU_GROUPS={
 battle:{ic:'⚔️',n:'แบทเทิล',d:'Quick match · Brawl · Tournament · 🌐 ออนไลน์',ids:['h:⚔️ Quick match','mCpu','m2p','mNet','h:🗳️ Brawl','mBrawl','mNetB','mTour','mRush','mSurv','mDaily','mMine'],sv:[]},
 adv:{ic:'🗺️',n:'ผจญภัย',d:'🧩 วอร์ดวน 49 · 🎖️ ผู้บังคับหมู่ · Roguelite · Tower · Auto Battle · 🏯 Attack on Thos',ids:['h:🧩 โรกไลก์','mWL','mRogue','h:🏗️ ไต่ด่าน & วางแผน','mCmd','mTower','mAuto','mTD'],sv:['rogue','tower','auto']},
 mini:{ic:'🎮',n:'มินิเกม',d:'🏃 เวรวุ่น 49 · 💎 เรียงแถว 49 · ⚽ Candidate Cup · Hell Week · Dorm',ids:['h:🕹️ Arcade','mM3','h:⚽ กีฬา','mFB','h:🎮 Simulation','mDle','mWR','mHell','mDorm'],sv:['hell','dorm']},
 classic:{ic:'🎯',n:'Arcade คลาสสิก',d:'',ids:['mArcQ','mPen','mBrk'],sv:[],hide:1,back:'bh'},
 story:{ic:'📖',n:'เนื้อเรื่อง',d:'📜 Kardia · บทที่ 1',ids:['h:📜 Kardia','mRPG','h:👁️ he.exe','mHx','mHxS','mP2'],sv:[]}};
const MG_AL={quick:'battle',brawl:'battle',long:'adv',wl:'adv',td:'adv',sim:'mini',arc:'mini',fb:'mini',rpg:'story',hx:'story'};
const MG_HX=['h:👁️ he.exe','mHx','mHxS','mP2'];
function menuBtns(){return {
 mClassic:`<button class="ar-btn mv-c" id="mClassic"><span class="ic">🎯</span><span>Arcade คลาสสิก<small>🥅 Penalty Showdown · 🧱 Boss Assault${(PSS.me!=null||BAS.me!=null)?' · ▶️ มีเล่นต่อ':''}</small></span></button>`,
 mWL:`<button class="ar-btn mv-c" id="mWL"><span class="ic">🧩</span><span>วอร์ดวน 49<small>โรกไลก์จับคู่ 3 · 3 ชั้น · อัปเกรดถาวร</small></span></button>`,
 mTD:`<button class="ar-btn mv-c" id="mTD"><span class="ic">🏯</span><span>Attack on Thos<small>ทาวเวอร์ดีเฟนซ์ · วางป้อมเพื่อนกันศัตรู</small></span></button>`,
 mRPG:`<button class="ar-btn mv-c" id="mRPG"><span class="ic">📜</span><span>Kardia · ${Date.now()>=Date.parse('2026-12-10T00:00:00+07:00')?'บทที่ 1–6':'บทที่ 1–3'}<small>RPG · The Other Side of the Card</small></span></button>`,
 mFB:`<button class="ar-btn mv-c mv-fb" id="mFB"><span class="ic">⚽</span><span>Candidate Cup<small>ฟุตบอล 3v3 · 5v5 · 🌐 ออนไลน์</small></span></button>`,
 mP2:(typeof p2S==='function'&&p2S().act>5)?`<p class="mv-s" style="grid-column:1/-1">🕯️ Part 2 · เล่นซ้ำทีละบท</p><button class="ar-btn mv-c hx-mb" data-hxr="3"><span class="ic">🎭</span><span>Act 3 · The Storage Room<small>3D</small></span></button><button class="ar-btn mv-c hx-mb" data-hxr="4"><span class="ic">🚪</span><span>Act 4 · The Knock<small>3D</small></span></button><button class="ar-btn mv-c hx-mb" data-hxr="5"><span class="ic">🕯️</span><span>Act 5 · Count Again<small>${p2S().ending==='A'?'✅ found him':'he is still waiting'}</small></span></button>${(()=>{try{return localStorage.getItem('p2Blank')==='1'}catch(e){return false}})()?`<button class="ar-btn mv-c" id="mP2B"><span class="ic">🎭</span><span>The Blank Mask<small>${(()=>{try{return localStorage.getItem('p2BlankOn')?'ใส่อยู่ · แตะเพื่อถอด':'ถอดอยู่ · แตะเพื่อใส่'}catch(e){return ''}})()}</small></span></button>`:''}`:'',
 mHxS:(typeof hxHubOn==='function'&&hxHubOn())?`<button class="ar-btn mv-c hx-mb" id="mHxS"><span class="ic">📖</span><span>เรื่องทั้งหมด · Story<small>อ่านเนื้อเรื่อง he.exe ตั้งแต่ต้นจนจบ</small></span></button>`:'',
 mHx:(typeof hxLive==='function'&&(hxLive()||(hxProg().n||0)>=6))?`<button class="ar-btn mv-c hx-mb" id="mHx"><span class="ic">👁️</span><span>he.exe<small>5 nights · count again.</small></span></button>`:'',
 mArcQ:(()=>{const a=PSS.me!=null&&RGP[PSS.me]?`<button class="ar-btn mv-c pri" id="mPsQ"><span class="ic">▶️</span><span>เล่นต่อ · 🥅 ${esc(nm1(RGP[PSS.me].name))}<small>${{quick:'Quick',gaunt:'Gauntlet',score:'Score Attack'}[PSS.mode]||''}</small></span></button>`:'',b=BAS.me!=null&&RGP[BAS.me]?`<button class="ar-btn mv-c pri" id="mBaQ"><span class="ic">▶️</span><span>เล่นต่อ · 🧱 ${esc(nm1(RGP[BAS.me].name))}<small>${BAS.mode==='end'?'Endless':'Campaign ด่าน '+((BAS.stage||0)+1)}</small></span></button>`:'';return a+b})(),
 mM3:`<button class="ar-btn mv-c" id="mM3"><span class="ic">💎</span><span>เรียงแถว 49 <em style="font-style:normal;font-size:11px;padding:1px 6px;border-radius:6px;background:#facc15;color:#422006">ใหม่</em><small>จับคู่ 3 เม็ด · Time Attack · Boss</small></span></button>`,
 mPen:`<button class="ar-btn mv-c" id="mPen"><span class="ic">🥅</span><span>Penalty Showdown<small>ยิงเอง เซฟเอง · Quick · Gauntlet 10 ด่าน · Score Attack</small></span></button>`,
 mBrk:`<button class="ar-btn mv-c" id="mBrk"><span class="ic">🧱</span><span>Boss Assault<small>ทุบบล็อกล้มร่างบอส 10 ด่าน · Endless</small></span></button>`,
 mCpu:`<button class="ar-btn mv-c" id="mCpu"><span class="ic">🤖</span><span>Versus Bot<small>สู้กับคอม 1v1–3v3</small></span></button>`,
 mNet:`<button class="ar-btn mv-c" id="mNet"><span class="ic">🌐</span><span>ออนไลน์ 2 เครื่อง<small>การ์ด · Brawl · ฟุตบอล · ใช้โค้ดห้อง</small></span></button>`,
 mNetB:`<button class="ar-btn mv-c" id="mNetB"><span class="ic">🌐</span><span>Brawl ออนไลน์<small>เลือกทีมคนละเครื่อง ดูพร้อมกัน</small></span></button>`,
 m2p:`<button class="ar-btn mv-c" id="m2p"><span class="ic">👥</span><span>Local Play<small>2 คนเครื่องเดียว</small></span></button>`,
 mRogue:`<button class="ar-btn mv-c" id="mRogue"><span class="ic">🗺️</span><span>Roguelite<small>ผจญภัย 3 ชั้น อีเวนต์ ร้าน ไอเทม</small></span></button>`,
 mTower:`<button class="ar-btn mv-c" id="mTower"><span class="ic">🗼</span><span>Tower<small>ไต่ไปเรื่อยๆ · สูงสุด ${towerBest()?'ชั้น '+towerBest():'-'}</small></span></button>`,
 mAuto:`<button class="ar-btn mv-c" id="mAuto"><span class="ic">🧩</span><span>Auto Battle<small>จัดทีมแล้วให้สู้เอง · สถิติ ${acBest()?"รอบ "+acBest():"-"}</small></span></button>`,
 mBrawl:`<button class="ar-btn mv-c" id="mBrawl"><span class="ic">🗳️</span><span>Skirmish<small>ปะทะเร็ว 1v1–3v3 · เพิร์ก · สตรีค</small></span></button>`,
 mTour:`<button class="ar-btn mv-c" id="mTour"><span class="ic">🏆</span><span>Tournament<small>${trMenuSub()}</small></span></button>`,
 mRush:`<button class="ar-btn mv-c" id="mRush"><span class="ic">👑</span><span>Boss Rush<small>${rushMenuSub()}</small></span></button>`,
 mSurv:`<button class="ar-btn mv-c" id="mSurv"><span class="ic">🧟</span><span>Survival<small>${svMenuSub()}</small></span></button>`,
 mDaily:`<button class="ar-btn mv-c" id="mDaily"><span class="ic">🗓️</span><span>Daily Challenge<small>${dailyMenuSub()}</small></span></button>`,
 mMine:`<button class="ar-btn mv-c" id="mMine"><span class="ic">🎨</span><span>ตัวละครของฉัน<small>สร้างตัวเองได้ ${MY_MAX} ตัว · ใช้ได้ทุกโหมด</small></span></button>`,
 mCodex:`<button class="ar-btn mv-c" id="mCodex"><span class="ic">📖</span><span>Codex<small>คู่ปรับ ซินเนอร์จี แผนที่ ท่าทุกคน</small></span></button>`,
 mDle:`<button class="ar-btn mv-c" id="mDle"><span class="ic">🟩</span><span>49-dle · ทายเพื่อนประจำวัน<small>Classic ทายจากค่าพลัง · Zoom ทายจากรูป · โจทย์ใหม่ทุกวัน</small></span></button>`,mWR:`<button class="ar-btn mv-c" id="mWR"><span class="ic">🏃</span><span>เวรวุ่น 49 · Ward Rush<small>บริหารวอร์ด 6 เตียง · 10 กะ + เวรดึกไม่รู้จบ</small></span></button>`,mCmd:`<button class="ar-btn mv-c" id="mCmd"><span class="ic">🎖️</span><span>ผู้บังคับหมู่ 49 · Commander<small>แทคติกตาราง 8×8 · 12 ภารกิจ · เลื่อนยศ</small></span></button>`,mHell:`<button class="ar-btn mv-c" id="mHell"><span class="ic">📅</span><span>Hell Week<small>เอาตัวรอด 1 สัปดาห์ก่อนสอบ</small></span></button>`,
 mDorm:`<button class="ar-btn mv-c" id="mDorm"><span class="ic">🏢</span><span>Dorm Manager<small>บริหารหอ 12 สัปดาห์</small></span></button>`}}
function menu(g){if(g!==undefined)MENU_G=MG_AL[g]||g;g=MENU_G;arRound.textContent='';G=null;document.getElementById('arTitle').textContent='⚔️ แบทเทิล';
  const sv=svList(),GR=MENU_GROUPS[g],idNew=id=>Object.keys(MODE_NOTES).some(k=>MODE_NOTES[k].id===id&&mnNew(k));
  if(!GR&&MODE_NOTES.gen.major&&mnNew('gen')){mnShow('gen',null);return}
  if(!GR){arBody.innerHTML=`<div class="ar-wrap"><p class="ar-h">⚔️ เลือกโหมด</p><p class="ar-sub">เลือกหมวด · 🆕 = มีอัปเดตใหม่ข้างใน</p>${mnGeneralBar()}
    <div class="mg-l">${Object.entries(MENU_GROUPS).filter(([k,M])=>!M.hide).map(([k,M])=>{const hxOk=typeof hxHubOn==='function'&&hxHubOn();const d=k==='story'&&hxOk?M.d+' · 👁️ he.exe':M.d;const nw=M.ids.some(idNew),ns=sv.filter(x=>M.sv.includes(x[0])).length;return `<button class="ar-btn mg-c" data-g="${k}"><span class="ic">${M.ic}</span><span><b>${M.n}${nw||k==='adv'?' <em>🆕</em>':''}</b><small>${d}</small>${ns?`<small class="mg-sv">▶️ มีเซฟเล่นต่อ ${ns}</small>`:''}</span><i>›</i></button>`}).join('')}</div>
    <div style="display:flex;gap:8px;margin-top:12px"><button class="ar-btn" id="mCX0" style="flex:1;justify-content:center;padding:10px;font-size:14px">📖 Codex</button><button class="ar-btn" id="mPN" style="flex:1;justify-content:center;padding:10px;font-size:14px">📋 Patch Notes</button></div></div>`;
   arBody.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>menu(b.dataset.g));document.getElementById('mPN').onclick=()=>mnAll();document.getElementById('mCX0').onclick=()=>codex();const gb=document.getElementById('mnGen');return}
  const B=menuBtns(),mySv=sv.filter(x=>GR.sv.includes(x[0]));
  arBody.innerHTML=`<div class="ar-wrap"><button class="ar-btn mg-back" id="mBack">‹ ทุกหมวด</button><p class="ar-h">${GR.ic} ${GR.n}</p>
   ${mySv.length?`<p class="mv-s">▶️ เล่นต่อ</p>${mySv.map(([k,ic,t,d])=>`<div class="sv-row"><button class="ar-btn pri" data-sv="${k}"><span class="ic">${ic}</span><span>${t}<small>${d}</small></span></button><button class="ar-btn sv-x" data-svx="${k}" title="ลบเซฟ">🗑️</button></div>`).join('')}<p class="mv-s">🆕 เริ่มใหม่</p>`:''}
   <div class="mv-g">${(()=>{const hxOk=typeof hxHubOn==='function'&&hxHubOn();return GR.ids.filter(id=>hxOk||!MG_HX.includes(id)).map(id=>id.startsWith('h:')?`<p class="mv-s" style="grid-column:1/-1">${id.slice(2)}</p>`:(B[id]||'')).join('')})()}</div>
   ${g==='battle'||g==='adv'?`<details class="rules"><summary>📖 วิธีเล่น Versus · Roguelite · Tower</summary><b>3 เกจ</b> ❤️ HP · 🔵 Mana ใช้ท่าพิเศษ · ⚡ Ult สะสมไว้ปล่อยอัลติ
   <br><br><b>ท่า (เหมือน Roguelite)</b><br>① โจมตีเร็ว: ฟรี และได้ Mana +10<br>② การ์ด: โล่ 60% ครั้งถัดไป ฟื้น HP 5% และ Mana +25 · คูลดาวน์ 2<br>③ โจมตีหนัก: ใช้ Mana 30 · คูลดาวน์ 3<br>④⑤ สกิลเฉพาะตัว 2 ท่า: แต่ละคนไม่เหมือนกัน มาจาก Pro/Con<br>⑥ อัลติเมต: ปุ่มขึ้นเมื่อ Ult เต็ม<br>🔄 สลับตัว: ส่งตัวสำรองลงสนาม (ใช้ 1 เทิร์น)
   <br><br><b>Mana</b> เริ่ม 50 ฟื้นเอง +5 ทุกต้นเทิร์น · <b>Ult</b> ได้จากการใช้ท่าและการโดนตี
   <br><br><b>อื่นๆ</b> ใช้ค่าพลังจริงของแต่ละคน · คริติคอลตาม Academic · Workskill ลดดาเมจที่ได้รับ · HP ตาม Muscle และ Workskill · ทุน ทบ. Military +0.5 · ทุน สธ. Academic +0.5 · พาสซีฟและจุดอ่อนจาก Pro/Con</details>`:''}</div>`;
  const on=(id,fn)=>{const e=document.getElementById(id);if(e)e.onclick=fn};document.getElementById('mBack').onclick=()=>menu(GR.back||'');
  on('mClassic',()=>menu('classic'));on('mWL',()=>wlLaunch());on('mWR',()=>wrLaunch());on('mDle',()=>dleLaunch());on('mCmd',()=>cmLaunch());on('mTD',()=>tdLaunch());on('mRPG',()=>kdLaunch());on('mFB',()=>fbSetup());on('mCpu',()=>qbSetup({cpu:true}));on('m2p',()=>qbSetup({cpu:false}));on('mNet',()=>netOpen());on('mNetB',()=>netOpen('br'));on('mTower',()=>draft({cpu:true,tower:true}));on('mRogue',()=>rgStart());on('mAuto',acStart);
  on('mHell',hwStart);on('mPen',psOpen);on('mM3',m3Open);on('mHx',()=>hxOpen());on('mHxS',()=>hxStoryOpen());arBody.querySelectorAll('[data-hxr]').forEach(b=>b.onclick=()=>hxReplay(+b.dataset.hxr));on('mP2B',()=>{try{if(localStorage.getItem('p2BlankOn'))localStorage.removeItem('p2BlankOn');else{const m=p2Me();if(m)localStorage.setItem('p2BlankOn',m.name)}}catch(e){}toast('🎭 '+(localStorage.getItem('p2BlankOn')?'ใส่ The Blank Mask แล้ว':'ถอด The Blank Mask แล้ว'));try{render()}catch(e){}menu(MENU_G)});on('mBrk',baOpen);on('mPsQ',()=>{arena.hidden=false;sndInit();psStart()});on('mBaQ',()=>{arena.hidden=false;sndInit();baStart(BAS.mode==='camp'?(BAS.stage||0):0)});on('mBrawl',()=>brPick());on('mTour',trStart);on('mRush',rushStart);on('mDaily',()=>dailyShow());on('mSurv',()=>svPick());on('mCodex',()=>codex());on('mMine',()=>myList());on('mDorm',dmStart);
  arBody.querySelectorAll('[data-sv]').forEach(b=>b.onclick=()=>svResume(b.dataset.sv));mnWire();
  arBody.querySelectorAll('[data-svx]').forEach(b=>b.onclick=()=>{if(b.dataset.c){svDel(b.dataset.svx);menu()}else{b.dataset.c=1;b.textContent='ลบ?'}});
}

function infoHTML(p,mine,full){
  if(!p)return `<div class="info empty">แตะรูปด้านล่างเพื่อดูค่าพลัง สกิล พาสซีฟ และอัลติเมต</div>`;
  const f=rgFx(p),sk=rgSkOf(p),inTeam=mine.includes(p.i),m=cbMember(p.i);
  return `<div class="info"><img src="${p.img}" alt="">
   <div><div class="nm">${esc(p.name)}</div>
    <div class="meta">${p.secret?`<span class="chip cat">${RAR[p.rar]}</span>`:`<span class="chip cat">${CAT_N[p.cat]||p.cat}</span>`}<span class="chip hpc">HP ${rgMaxHp(m)}</span><span class="chip">รวม <span class="g-${gradeO(p.ov).replace('+','p')}">${gradeO(p.ov)} ${p.ov.toFixed(1)}</span></span></div>
    <div class="sbars">${LABELS.map((l,i)=>{const v=p.s[i],g=grade(v);if(f.pa.glitch)return `<span class="l">${l}</span><span class="t"><i style="width:50%"></i></span><span class="v">?</span>`;return `<span class="l">${l}</span><span class="t"><i class="bg-${g}" style="width:${v/5*100}%"></i></span><span class="v g-${g}">${g} ${v.toFixed(1)}</span>`}).join('')}</div></div>
   <div class="traits">
    ${hvOf(p)?`<div class="trait hvt"><span class="ti">${hvOf(p).ic}</span><span><b>ท่าเฉพาะตัว · ${esc(hvOf(p).n)} · ${hvOf(p).mp} Mana</b>${esc(hvOf(p).d)}</span></div>`:''}
    <div class="trait"><span class="ti">③</span><span><b>${esc(sk[0].n)} · ${sk[0].mp} Mana</b>${esc(sk[0].d)}</span></div>
    <div class="trait"><span class="ti">④</span><span><b>${esc(sk[1].n)} · ${sk[1].mp} Mana</b>${esc(sk[1].d)}</span></div>
    <div class="trait ul"><span class="ti">⚡</span><span><b>อัลติเมต · ${esc(f.ul.n)}</b>${esc(f.ul.d)}</span></div>
    <div class="trait tr"><span class="ti">🃏</span><span><b>ไพ่ตาย · ${esc(trumpOf(p).ic+' '+trumpOf(p).n)}</b>${esc(trumpOf(p).d)}</span></div>
    <div class="trait pa"><span class="ti">🔷</span><span><b>พาสซีฟ · ${esc(f.pa.n)}</b>${esc(f.pa.d)}</span></div>
    <div class="trait qk"><span class="ti">⚠️</span><span><b>จุดอ่อน · ${esc(f.qk.n)}</b>${esc(f.qk.d)}</span></div></div>
   <button class="ar-btn ${inTeam?'':'pri'} pick" id="pickBtn" ${!inTeam&&full?'disabled':''} style="justify-content:center">${inTeam?'− เอาออกจากทีม':(full?'ทีมเต็มแล้ว':'+ เพิ่มเข้าทีม')}</button></div>`;
}
{const pb=document.getElementById('pwBox');document.getElementById('pwBtn').onclick=()=>{pb.hidden=!pb.hidden;if(!pb.hidden)document.getElementById('pwIn').focus()};
   const go=()=>{const v=document.getElementById('pwIn').value.trim().replace(/^\[|\]$/g,'').toUpperCase(),m=document.getElementById('pwMsg');
     if(v==='KARDIA456'){try{localStorage.setItem('kdCh2','1');localStorage.setItem('kdCh4','1')}catch(e){}m.textContent='📜 KARDIA456 · ปลดล็อก Kardia บทที่ 2–6 (เบต้า) แล้ว · เปิด Kardia แล้วเล่นต่อจากเซฟเดิมได้เลย';m.className='ok'}else if(v==='BETA49'){try{localStorage.removeItem('beta')}catch(e){}m.className='';m.textContent='🧪 BETA49 · รหัสนี้ถูกยกเลิกแล้ว';}else if(v==='GRADER49'){let dn=[];try{dn=window.devFinishAll?devFinishAll():[];localStorage.setItem('dev','1')}catch(e){}m.className='ok';m.textContent='🛠 GRADER49 · ปลดล็อกและจบครบทุกอย่าง ('+dn.length+' ส่วน) · เปิด Dev Console · กำลังโหลดใหม่…';setTimeout(()=>location.reload(),1200)}else if(v==='PCM48'){const add=SECRET_RAW.slice(SEC_BASE).map(r=>r[0]).filter(n=>!PEOPLE.some(q=>q.name===n));try{const f=JSON.parse(localStorage.getItem('secFound')||'[]');add.forEach(n=>{if(!f.includes(n))f.push(n)});localStorage.setItem('secFound',JSON.stringify(f));const was=localStorage.getItem('pcm48')==='1';localStorage.setItem('pcm48','1');if(!was)localStorage.setItem('pcmNew','1')}catch(e){}m.textContent='🎓 PCM48 · ปลดล็อกรุ่น 48 · กำลังโหลดใหม่…';m.className='ok';setTimeout(()=>location.reload(),1200)}else if(v==='PCM49'){const u=SECRET.filter(p=>!p.pcm).map(p=>p.name);try{secSave(u,1);localStorage.setItem('secAll','1')}catch(e){}m.textContent=u.length?`🔓 ปลดล็อกตัวลับรุ่น 49 ทั้งหมด ${u.length} คนแล้ว`:'🔓 ตัวลับรุ่น 49 ปลดล็อกครบแล้ว';m.className='ok'}else if(v==='TOWERTOOHARD'){let t={};try{t=JSON.parse(localStorage.getItem('tdSave')||'{}')||{}}catch(e){}t.own=PEOPLE.map(p=>nm1(p.name));t.sec=SECRET.map(p=>nm1(p.name));t.unl=1;try{localStorage.setItem('tdSave',JSON.stringify(t))}catch(e){}m.textContent='🏯 Attack on Thos: ปลดล็อกป้อมทุกตัวและทุกแมพแล้ว';m.className='ok'}else if(v==='HEEXE'){m.textContent='🕹️';m.className='ok';setTimeout(hxOpen,600)}else if(v==='HEEXE0'){try{localStorage.removeItem('hxProg');localStorage.removeItem('hxEx')}catch(e){}m.textContent='🕹️ reset';m.className='ok'}else if(/^HEEXE[1-6]$/.test(v)){const n=+v[5];m.textContent='🕹️ night '+n;m.className='ok';setTimeout(()=>{hxOpen();hxStory(n)},600)}else if(v==='HEEXEALL'){const P=hxProg();P.n=6;P.n6=1;hxSave(P);m.textContent='🕹️ all nights · ★ complete';m.className='ok'}else if(v==='EXORCISE'){let on=0;try{on=localStorage.getItem('hxEx')==='1';localStorage.setItem('hxEx',on?'0':'1')}catch(e){}m.textContent=on?'🦠 …he is back.':'🕯️ he is gone. for now.';m.className='ok'}else if(/^HEDAY[0-7]$/.test(v)){const n=+v[5];try{if(n)localStorage.setItem('heDayF',n-1);else localStorage.removeItem('heDayF')}catch(e){}m.textContent=n?`📆 ทดสอบวัน ${['จ','อ','พ','พฤ','ศ','ส','อา'][n-1]} · รีโหลดหน้าเพื่อดูอินโทร`:'📆 กลับเป็นวันจริง';m.className='ok'}else if(v==='LOYKRATHONG'||v==='LOYKRATHONG0'){try{localStorage.setItem('lkF',v==='LOYKRATHONG'?'1':'0')}catch(e){}m.textContent=v==='LOYKRATHONG'?'🪷 เปิดอีเวนต์ลอยกระทง · รีโหลดหน้า':'🪷 ปิดอีเวนต์ทดสอบ · รีโหลดหน้า';m.className='ok'}else if(/^HECORRUPT[0-5]$/.test(v)){const n=+v.slice(-1);try{if(n)localStorage.setItem('hdcF',n);else localStorage.removeItem('hdcF')}catch(e){}m.textContent=n?`🖼️ ทดสอบภาพเสียระดับคืนที่ ${n}`:'🖼️ กลับเป็นค่าจริง';m.className='ok'}else if(/^(P2BETA0?|P2RESET|P2ACT[1-5]|COUNTAGAIN)$/.test(v)){try{if(v==='P2BETA'){localStorage.setItem('p2Beta','1');m.textContent='🕯️ beta on · reload'}else if(v==='P2BETA0'){localStorage.removeItem('p2Beta');m.textContent='🕯️ beta off'}else if(v==='P2RESET'){localStorage.removeItem('p2');m.textContent='🕯️ part 2 reset'}else if(v==='COUNTAGAIN'){if(Date.now()<P2_REL&&!p2Beta()){m.textContent='⌛ not yet.'}else{const s=p2S();s.code=1;p2W(s);m.textContent='🕯️ count again.'}}else{const s=p2S();s.act=+v.slice(-1);s.t=0;p2W(s);m.textContent='🕯️ act '+s.act+' · reload'}}catch(e){}m.className='ok'}else if(v==='HEFORCE0'){try{localStorage.removeItem('heForced')}catch(e){}m.textContent='🔁 Sunday forced intro reset';m.className='ok'}else if(v==='HESCOMING'){window.hzForce='h';m.textContent='📼 …';m.className='ok'}else if(v==='ISEEYOU'){m.textContent='👁️';m.className='ok';setTimeout(()=>eyeRun(BR&&!BR.over?BR:null),2000)}else if(v==='RESETALL'){if(!(window.__rsT>Date.now())){window.__rsT=Date.now()+10000;m.textContent='⚠️ จะลบความคืบหน้าทั้งหมด (ตัวลับ สถิติ สถิติดีสุด เซฟทุกโหมด Attack on Thos) · กดยืนยันอีกครั้งภายใน 10 วิ';m.className='bad';return}window.__rsT=0;
       try{Object.keys(localStorage).filter(k=>k.startsWith('daily:')).forEach(k=>localStorage.removeItem(k))}catch(e){}['ach','achStat','secNat','achRev','achFarm','achAgent','achDoc','achCx3','achN51','hxProg','hxEx','heDayF','heForced','bossSeen','bossBeat','fbRec','fbTeams','fbLast','psRec','baRec','secFound','secAll','showSec','brWins','brChamps','brTour','brRush','acBest','dmBest','hwBest','rgBest','rushBest','svBest','towerBest','tdSave','rgHardSel','rgHardMax','acHardMax','svRogue','svTower','svAuto','svHell','svDorm','g49q','g49form','g49adv','v27ledger','g49giftN'].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});
       m.textContent='🧹 รีเซ็ตความคืบหน้าทั้งหมดแล้ว · กำลังโหลดใหม่…';m.className='ok';setTimeout(()=>location.reload(),1200)}else{m.textContent='รหัสไม่ถูกต้อง';m.className='bad'}};
   document.getElementById('pwGo').onclick=go;document.getElementById('pwIn').onkeydown=e=>{if(e.key==='Enter')go()}}

/* ---------- in-page dialogs ---------- */
function uiConfirm(msg,ok='ยืนยัน',no='ยกเลิก'){return new Promise(res=>{const d=document.createElement('div');d.className='ui-modal';d.innerHTML=`<div class="ui-box" role="dialog" aria-modal="true"><p>${esc(msg)}</p><div class="ui-row"><button class="ui-no">${no}</button><button class="ui-ok">${ok}</button></div></div>`;document.body.appendChild(d);const done=v=>{d.remove();document.removeEventListener('keydown',kd);res(v)},kd=e=>{if(e.key==='Escape')done(false)};d.querySelector('.ui-ok').onclick=()=>done(true);d.querySelector('.ui-no').onclick=()=>done(false);d.onclick=e=>{if(e.target===d)done(false)};document.addEventListener('keydown',kd);d.querySelector('.ui-ok').focus()})}
function uiToast(msg){const t=document.createElement('div');t.className='ui-toast';t.textContent=msg;document.body.appendChild(t);requestAnimationFrame(()=>t.classList.add('on'));setTimeout(()=>{t.classList.remove('on');setTimeout(()=>t.remove(),300)},2000)}
function uiCopy(text){const fb=()=>{const d=document.createElement('div');d.className='ui-modal';d.innerHTML=`<div class="ui-box"><p>คัดลอกข้อความนี้</p><textarea readonly rows="4">${esc(text)}</textarea><div class="ui-row"><button class="ui-ok">ปิด</button></div></div>`;document.body.appendChild(d);const ta=d.querySelector('textarea');ta.focus();ta.select();d.querySelector('.ui-ok').onclick=()=>d.remove();d.onclick=e=>{if(e.target===d)d.remove()}};
  try{navigator.clipboard.writeText(text).then(()=>uiToast('📋 คัดลอกแล้ว ✓'),fb)}catch(e){fb()}}
function secRaw(){try{{const f=JSON.parse(localStorage.getItem('secFound')||'[]');if(localStorage.getItem('secAll')==='1')return SECRET.filter(p=>!p.pcm).map(p=>p.name).concat(f.filter(n=>SECRET.some(p=>p.pcm&&p.name===n)));return f}}catch(e){return []}} function secUnlocked(){const u=secRaw();try{if(superOn()&&!u.includes(SUPER.name))u.push(SUPER.name);if(farmOn()&&!u.includes(FARM.name))u.push(FARM.name);if(agentOn()&&!u.includes(AGENT.name))u.push(AGENT.name);if(docOn()&&!u.includes(DOC.name))u.push(DOC.name);if(cxOn())CX3.forEach(p=>{if(!u.includes(p.name))u.push(p.name)});if(typeof N51!=='undefined'&&n51On()&&!u.includes(N51.name))u.push(N51.name);SECRET.forEach(p=>{if(p.pcm&&!u.includes(p.name))u.push(p.name)});if(freeOn())[...SECRET,SUPER,FARM,AGENT,DOC,...CX3].forEach(p=>{if(!u.includes(p.name))u.push(p.name)})}catch(e){}if(typeof BDAY_ON!=='undefined'&&BDAY_ON&&!u.includes(BDAY.n))u.push(BDAY.n);try{if(KT_ON&&!u.includes(KT.n))u.push(KT.n)}catch(e){}return u} function secSave(u,code){const r=secRaw();try{if(freeOn()&&!code)u=u.filter(n=>r.includes(n)||![...SECRET,SUPER,FARM,AGENT,DOC,...CX3].some(p=>p.name===n))}catch(e){}if(!code){try{const n=JSON.parse(localStorage.getItem('secNat')||'null')||[];u.forEach(x=>{if(!n.includes(x)&&SECRET.some(p=>p.name===x)&&!(BDAY_ON&&x===BDAY.n&&!r.includes(x))&&!(KT_ON&&x===KT.n&&!r.includes(x)))n.push(x)});localStorage.setItem('secNat',JSON.stringify(n))}catch(e){}}localStorage.setItem('secFound',JSON.stringify(u.filter(n=>!(BDAY_ON&&n===BDAY.n&&!r.includes(n))&&!(KT_ON&&n===KT.n&&!r.includes(n)))))}
function draftPool(){const u=secUnlocked();return PEOPLE.concat(SECRET.filter(p=>u.includes(p.name)),(typeof SUPER!=='undefined'&&(superOn()||freeOn()))?[SUPER]:[],(typeof FARM!=='undefined'&&(farmOn()||freeOn()))?[FARM]:[],(typeof AGENT!=='undefined'&&(agentOn()||freeOn()))?[AGENT]:[],(typeof DOC!=='undefined'&&(docOn()||freeOn()))?[DOC]:[],(typeof CX3!=='undefined'&&(cxOn()||freeOn()))?CX3:[],(typeof N51!=='undefined'&&n51On())?[N51]:[],RGP.filter(p=>p.custom&&!p.gone))}
function draft(cfg,player=0,picks=[[],[]],view=null){
  const SZ=cfg.size||DECK;
  if(player===1&&cfg.tower){T=newTower(picks[0]);return (async()=>{const [si,sc]=await startChoice();T.bag.push(sc);await towerEquip(si);towerGate()})()}
  if(player===1&&cfg.cpu){const pool=draftPool().filter(p=>!picks[0].includes(p.i)).sort(()=>Math.random()-.5);picks[1]=pool.slice(0,SZ).map(p=>p.i);return startBattle(cfg,picks)}
  const mine=picks[player],taken=picks[1-player],full=mine.length>=SZ;
  const name=cfg.cpu?'คุณ':`ผู้เล่น ${player+1}`;arRound.textContent='เลือกทีม';
  const vp=view!==null?RGP[view]:null;
  arBody.innerHTML=`<div class="ar-wrap"><p class="ar-h">${name}: เลือก ${SZ} ใบ</p>
    <div class="team" style="grid-template-columns:repeat(${SZ},minmax(0,${SZ===1?'120px':'1fr'}));justify-content:center">${Array.from({length:SZ},(_,k)=>k).map(k=>{const i=mine[k];return i===undefined?`<div class="slot">${k+1}</div>`:`<button class="slot" data-i="${i}"><img src="${RGP[i].img}" alt="${esc(RGP[i].name)}"><span class="k">${k+1}</span></button>`}).join('')}</div>
    ${infoHTML(vp,mine,full)}
    ${pkBar(1)}<div class="dr-grid">${draftPool().map(p=>{const k=mine.indexOf(p.i);return `<button class="dr ${k>=0?'sel':''} ${view===p.i?'view':''} ${taken.includes(p.i)?'taken':''}" data-i="${p.i}" ${pkAttrs(p,1)} aria-label="${esc(p.name)}"><img src="${p.img}" alt="">${pkRoleC(p)}<span class="dr-n">${esc(pkN(p))}</span>${k>=0?`<span class="no">${k+1}</span>`:''}${p.secret?'<span class="sec-b">🕵️</span>':''}</button>`}).join('')}</div>
    <div class="ar-row"><button class="ar-btn" id="dRand" style="justify-content:center">🎲 สุ่มทีม</button><button class="ar-btn pri" id="dOk" ${!full?'disabled':''}>ยืนยันทีม (${mine.length}/${SZ})</button></div></div>`;
  arBody.querySelectorAll('.dr,.slot[data-i]').forEach(b=>b.onclick=()=>draft(cfg,player,picks,+b.dataset.i));pkWire(arBody);
  const pb=document.getElementById('pickBtn');if(pb)pb.onclick=()=>{const k=mine.indexOf(view);if(k>=0)mine.splice(k,1);else if(mine.length<SZ)mine.push(view);draft(cfg,player,picks,view)};
  document.getElementById('dRand').onclick=()=>{const pool=draftPool().filter(p=>!taken.includes(p.i)).sort(()=>Math.random()-.5);picks[player]=pool.slice(0,SZ).map(p=>p.i);draft(cfg,player,picks,view)};
  document.getElementById('dOk').onclick=()=>{if(mine.length<SZ)return;if(player===0){arBody.scrollTop=0;draft(cfg,1,picks)}else startBattle(cfg,picks)};
}
function mkF(i,en=0){const p=RGP[i],f=fxOf(p);return {p,f,hp:maxHP(p),max:maxHP(p),mp:MP_START,en:Math.min(100,en+(f.pa.startEn||0)),cdG:0,cdH:0,guard:0,dodgeNext:0,stun:0,stack:0,dealt:0}}
function mkFor(t,i,en){const F=mkF(i,en===undefined?0:en);if(G&&G.cfg.tower){if(t===0){const st=T.st[i];if(st){F.hp=st.hp;if(st.mp!==undefined)F.mp=st.mp;if(en===undefined)F.en=st.en}}else{F.max=F.hp=Math.round(F.max*T.hpMul);if(T.boss)F.boss=1}}return F}
/* card game & tower now run on the Roguelite battle engine (real stats, unique skills) */
function cbMember(i){const p=RGP[i];const m={i,p,s:rgFx(p).pa.glitch?rgGlitchStats(19):p.s.slice(),r:0,mods:[0,0,0,0,0],items:[],hpBonus:0,mp:50,ult:0,dead:false,nextConf:false};m.hp=rgMaxHp(m);return m}
let CB=null;
const QB_MODS=[
 {n:'💚 ฮีลคูณ 2',d:'การฟื้น HP ทุกอย่างได้ผล ×2',k:'heal'},
 {n:'🐘 ร่างยักษ์',d:'ทุกคน HP ×1.5',k:'hp'},
 {n:'💥 Glass Cannon',d:'ทุกคนดาเมจ ×1.5',k:'dmg'},
 {n:'💧 Mana เต็มหลอด',d:'ทุกคนเริ่มด้วย Mana 100',k:'mana'},
 {n:'⚡ ครึ่งหลอดอัลติ',d:'ทุกคนเริ่มด้วย Ult 50',k:'ult'},
 {n:'🎯 คริติคอลฟีเวอร์',d:'ทุกคนคริติคอล +25%',k:'crit'},
 {n:'🌙 หลังเวรดึก',d:'ทุกคนเริ่มด้วย HP 70%',k:'tired'},
 {n:'⏩ สปีดรัน',d:'คูลดาวน์สกิลทุกท่า −1',k:'cd'},
 {n:'🏥 ราวด์เช้า',d:'ทุกคนฟื้น 4 HP ทุกเทิร์น',k:'ward'},
 {n:'📝 สัปดาห์สอบ',d:'ทุกคน Academic +1 แต่เริ่มด้วย Mana 0',k:'exam'},
 {n:'🪖 ฝึกภาคสนาม',d:'ทุกคน Military +1 และเริ่มไฟต์มีโล่ 30%',k:'drill'},
 {n:'🃏 เปิดไพ่ตั้งแต่ต้น',d:'ทุกคนเริ่มด้วย Ult เต็ม',k:'trump'},
 {n:'💀 Sudden Death',d:'ทุกคนเริ่มด้วย HP 45%',k:'sudden'},
 {n:'🦠 ไข้หวัดลงหอ',d:'ตัวที่อยู่ในสนามเสีย 3 HP ทุกเทิร์น',k:'plague'},
 {n:'🩸 ดูดเลือด',d:'ทุกการโจมตีฟื้น HP 20% ของดาเมจ',k:'vamp'},
 {n:'🔄 สลับฟรี',d:'สลับตัวไม่เสียเทิร์น',k:'swap'},
 {n:'🌪️ วันวุ่นวาย',d:'เหตุการณ์กลางสนามเกิดบ่อยมาก',k:'chaos'}];
/* mid-fight events (Versus Bot / Local Play) */
const QB_EV=[
 {n:'📢 เรียกแถวด่วน!',f:(a,b)=>{[a,b].forEach(x=>rgAddM(x,-20));return 'ทั้งคู่ Mana −20'}},
 {n:'🍱 ข้าวกล่องมาส่ง',f:(a,b)=>{[a,b].forEach(x=>rgHeal(x,fMax(x)*.15));return 'ทั้งคู่ฟื้น 15%'}},
 {n:'👨‍🏫 อาจารย์เดินผ่าน',f:(a,b)=>{const x=a.hp/fMax(a)>=b.hp/fMax(b)?a:b;x.hp=Math.max(1,x.hp-10);return `${nm1(x.p.name)} โดนเรียกถาม −10 HP`}},
 {n:'⚡ ไฟดับทั้งหอ',f:(a,b)=>{[a,b].forEach(x=>{if(!x.st.immune)x.st.blind=[1,.4]});return 'ทั้งคู่ตาพร่า 1 เทิร์น'}},
 {n:'☕ กาแฟฟรีหน้าตึก',f:(a,b)=>{[a,b].forEach(x=>rgAddM(x,30));return 'ทั้งคู่ Mana +30'}},
 {n:'🌧️ ฝนตก งดฝึกกลางแจ้ง',f:(a,b)=>{[a,b].forEach(x=>rgAddU(x,20));return 'ทั้งคู่ Ult +20'}},
 {n:'🚨 ซ้อมหนีไฟ',f:()=>{let m=[];[0,1].forEach(t=>{const o=RB.R[t].map((x,k)=>k).filter(k=>k!==RB.idx[t]&&RB.R[t][k].hp>0);if(o.length){RB.idx[t]=rgPick(o);m.push(nm1(F_(t).p.name))}});return m.length?`สลับตัวกันวุ่น: ${m.join(', ')} ลงสนาม`:'ไม่มีใครให้สลับ วิ่งวนอยู่ที่เดิม'}},
 {n:'💊 พาราแจกฟรี',f:(a,b)=>{[a,b].forEach(x=>['stun','conf','blind','bleed','poison','silence','vuln','weak'].forEach(k=>delete x.st[k]));return 'ล้างสถานะทั้งคู่'}},
 {n:'📸 ถ่ายรูปรุ่น',f:()=>{RB.R.flat().forEach(x=>{if(x.hp>0)rgHeal(x,fMax(x)*.1)});return 'ทุกคนรวมตัวสำรองฟื้น 10%'}},
 {n:'🎂 วันเกิดเพื่อน',f:(a,b)=>{const x=rgR()<.5?a:b;x.st.buff=[.25,2];return `${nm1(x.p.name)} ได้เค้ก ดาเมจ +25% 2 เทิร์น`}},
 {n:'🏃 วิ่งเช้า 5 กม.',f:(a,b)=>{[a,b].forEach(x=>{x.hp=Math.max(1,x.hp-8);x.tmp[1]+=1});return 'ทั้งคู่ −8 HP แต่ Muscle +1'}},
 {n:'📱 ไลน์กลุ่มเด้ง',f:(a,b)=>{const x=rgR()<.5?a:b;if(!rgCCImm(x)&&!rgFx(x.p).pa.noConf)x.st.conf=1;return `${nm1(x.p.name)} มัวอ่านไลน์ สับสน 1 เทิร์น`}},
 {n:'🧧 แจกซองแดง',f:(a,b)=>{const x=a.hp/fMax(a)<b.hp/fMax(b)?a:b;rgAddU(x,40);return `${nm1(x.p.name)} ที่กำลังแพ้ ได้ Ult +40`}},
 {n:'🪖 ตรวจระเบียบ',f:(a,b)=>{const x=rgSv(a,2)>=rgSv(b,2)?a:b,y=x===a?b:a;x.st.shield=Math.max(x.st.shield||0,.4);y.hp=Math.max(1,y.hp-6);return `${nm1(x.p.name)} ผ่าน ได้โล่ 40% · ${nm1(y.p.name)} โดนทำโทษ −6 HP`}}];
function qbEvTick(){RB.tc=(RB.tc||0)+1;
  if(RB.lim){const rd=Math.ceil(RB.tc/2);if(RB.tc===RB.lim*2-3)RB.log.push(`⏱️ เหลืออีก 2 รอบ!`);if(rd>RB.lim){const sc=t=>{const L=RB.R[t];return L.reduce((a,x)=>a+Math.max(0,x.hp),0)/L.reduce((a,x)=>a+fMax(x),0)};const a=sc(0),b=sc(1);RB.log.push(`⏱️ หมดเวลา! ตัดสินจาก HP รวม ${Math.round(a*100)}% vs ${Math.round(b*100)}%`);rgFinish(a>=b?'win':'lose');return true}}if(RB.evT)RB.evT--;if(!RB.evT)RB.evMsg='';
  const a=F_(0),b=F_(1);if(a.hp<=0||b.hp<=0)return;
  if(RB.mod==='plague'){const P=F_(RB.turn);P.hp=Math.max(1,P.hp-3)}
  if(RB.mod==='swap')RB.freeSwap=true;
  if(!RB.ev||RB.tc<3)return;const ch=RB.mod==='chaos'?.5:.2;if(rgR()>=ch)return;
  const E=rgPick(QB_EV.filter(x=>x!==RB.lastEv));RB.lastEv=E;const r=E.f(a,b);RB.evMsg=`<b>${E.n}</b><br><small>${esc(r)}</small>`;RB.evT=2;RB.log.push(`🎪 ${E.n}: ${r}`)}
function qbSetup(cfg){cfg.size=cfg.size||3;if(cfg.modOn===undefined)cfg.modOn=true;if(cfg.evOn===undefined)cfg.evOn=true;if(cfg.modOn&&!cfg.mod)cfg.mod=rgPick(QB_MODS);
  arRound.textContent=cfg.cpu?'🤖 Versus Bot':'👥 Local Play';
  arBody.innerHTML=`<div class="ar-wrap"><p class="ar-h">${cfg.cpu?'🤖 Versus Bot':'👥 Local Play'}</p><p class="ar-sub">เลือกขนาดทีมและโมดิฟาย</p>
   <div class="ac-btns main">${[1,2,3].map(n=>`<button data-q="s${n}" class="${cfg.size===n?'on':''}">${n}v${n}</button>`).join('')}</div>
   <div class="ac-btns main"><button data-q="mod" class="${cfg.modOn?'on':''}">${cfg.modOn?'🎲 โมดิฟายสุ่ม: เปิด':'🎲 โมดิฟายสุ่ม: ปิด'}</button>${cfg.modOn?'<button data-q="reroll">🔄 สุ่มใหม่</button>':''}</div>
   ${cfg.modOn?`<div class="pn-s"><b>${cfg.mod.n}</b><ul><li>${esc(cfg.mod.d)}</li></ul></div>`:''}
   <div class="ac-btns main"><button data-q="ev" class="${cfg.evOn?'on':''}">🎪 เหตุการณ์กลางสนาม: ${cfg.evOn?'เปิด':'ปิด'}</button></div>
   ${(()=>{const r=qrGet();return `<p class="mv-s">⚙️ กฎเอง ${qrCustom(r)?'<small>(ปรับแล้ว)</small>':''}</p><div class="qr">${QR_DEF.map(([k,n,o,f])=>`<button data-q="r_${k}" class="${r[k]!==o[0]?'on':''}"><span>${n}</span><b>${f(r[k])}</b></button>`).join('')}</div>${qrCustom(r)?'<button class="ar-btn" data-q="rrst" style="justify-content:center">↺ คืนค่ากฎปกติ</button>':''}<p class="ar-sub" style="font-size:12px">แตะเพื่อเปลี่ยนค่า · จำไว้ให้ครั้งหน้า</p>`})()}
   <button class="ar-btn pri" data-q="go" style="justify-content:center">เลือกทีม (${cfg.size} คน)</button>
   <button class="ar-btn" data-q="back" style="justify-content:center">กลับเมนู</button></div>`;
  arBody.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const q=b.dataset.q;
    if(q[0]==='s'){cfg.size=+q[1];return qbSetup(cfg)}
    if(q==='mod'){cfg.modOn=!cfg.modOn;if(cfg.modOn)cfg.mod=rgPick(QB_MODS);return qbSetup(cfg)}
    if(q==='ev'){cfg.evOn=!cfg.evOn;return qbSetup(cfg)}
    if(q.startsWith('r_')){const k=q.slice(2),d=QR_DEF.find(x=>x[0]===k),r=qrGet(),o=d[2];r[k]=o[(o.indexOf(r[k])+1)%o.length];qrSet(r);return qbSetup(cfg)}
    if(q==='rrst'){qrSet({});return qbSetup(cfg)}
    if(q==='reroll'){let m;do{m=rgPick(QB_MODS)}while(m===cfg.mod);cfg.mod=m;return qbSetup(cfg)}
    if(q==='back')return menu();
    if(q==='go')draft(cfg)})}
function qbApplyMod(cfg,all){if(!cfg.modOn||!cfg.mod)return;const k=cfg.mod.k;RB.mod=k;
  all.forEach(F=>{if(k==='hp'){F.hpBonus=(F.hpBonus||0)+Math.round(rgMaxHp(F)*.5);F.hp=rgMaxHp(F)}
    if(k==='dmg')F.acDmg=(F.acDmg||0)+.5;if(k==='mana')F.mp=100;if(k==='ult')F.ult=Math.max(F.ult,50);if(k==='crit')F.acCrit=(F.acCrit||0)+.25;if(k==='tired')F.hp=Math.round(rgMaxHp(F)*.7);
    if(k==='ward')F.acRegen=(F.acRegen||0)+4;if(k==='exam'){F.tmp[0]+=1;F.mp=0}if(k==='drill'){F.tmp[2]+=1;F.st.shield=.3}if(k==='trump')F.ult=100;if(k==='sudden')F.hp=Math.round(rgMaxHp(F)*.45)});
  RB.log.push(`🎲 โมดิฟาย: ${cfg.mod.n} — ${cfg.mod.d}`)}
function startBattle(cfg,picks){
  CB={cfg,picks};const mode=cfg.tower?'tower':cfg.cpu?'cpu':'2p';
  if(!RS)RS={team:[],coins:0,bag:[],stash:[],layer:1,step:0,rel:0};
  const A=cfg.tower?picks[0].map(i=>T.mem[i]):picks[0].map(cbMember);
  const B=picks[1].map(i=>{const m=cbMember(i);if(cfg.tower){m.enemy=true;m.max=Math.round(rgMaxHp(m)*T.hpMul);m.hp=m.max}return m});
  [...A,...B].forEach(F=>{F.st={};F.cdG=0;F.cdH=0;F.cdS=[0,0];F.dealt=0;F.freeSwapUsed=false;F.ls=false;F.stack=0;F.tmp=[0,0,0,0,0];F.faithUsed=false;F.turnN=0;F.rageHit=0;F.lastHit=0;F.tmpMul=1;rgItemStart(F);
    const pa=rgFx(F.p).pa;if(pa.fightEn)rgAddU(F,pa.fightEn)});
  const first=cfg.tower?0:(cfg.first!=null?cfg.first:(Math.random()<.5?0:1));
  RB={mode,kind:cfg.tower&&T.boss?'boss':'fight',R:[A,B],idx:[0,0],turn:first,busy:false,msg:'',log:[],dm:cfg.tower?T.dmgMul:1,pdm:cfg.tower?1+T.dmgBonus:1,usedCons:false,freeSwap:false,res:null};
  if(cfg.net)RB.net={side:cfg.net.side,seq:0};RB.log.push(cfg.tower?`ชั้น ${T.floor} เริ่ม!`:`เริ่มเกม! ${rgWho(first)} ได้เริ่มก่อน`);if(!cfg.tower){RB.ev=cfg.evOn!==false;qrApply([...A,...B]);qbApplyMod(cfg,[...A,...B])}
  arRound.textContent=cfg.tower?`🗼 ชั้น ${T.floor}`:(mode==='2p'?'👥 2 ผู้เล่น':'🤖 เล่นกับคอม');
  rgBegin2();
}
function rgBag(){return RB&&RB.mode==='tower'?T.bag:RS.bag}
function rgWho(t){if(!RB||RB.mode==='rogue')return t===0?'คุณ':(RB.kind==='boss'?'👑 บอส':RB.kind==='elite'?'💀 อีลิท':'ศัตรู');
  if(RB.mode==='2p')return RB.net?(t===RB.net.side?'คุณ':'เพื่อน'):`ผู้เล่น ${t+1}`;if(RB.mode==='tower')return t===0?'คุณ':(T.boss?'👑 บอส':'ศัตรู');return t===0?'คุณ':'คอม'}
function cbFinish(w){if(RB.mode==='auto'){AC.enemyAlive=RB.R[1].filter(x=>x.hp>0).length;RB=null;return acResult(w)}const res=RB,cfg=CB.cfg;
  if(cfg.tower){res.R[0].forEach(m=>{m.st={};m.tmp=[0,0,0,0,0];m.stack=0;if(m.hp<=0){m.hp=0;m.dead=true}});RB=null;return towerResult(w)}
  const ws=res.R[w].find(x=>x.hp>0)||res.R[w][0];RB=null;NET_RNG=null;NET_QR=null;arRound.textContent='จบเกม';
  let sec=null;{const lk=SECRET.filter(p=>!p.pcm&&!p.codeOnly&&!secUnlocked().includes(p.name));if(false&&lk.length){sec=rgPick(lk);try{const u=secUnlocked();u.push(sec.name);secSave(u)}catch(e){}}}
  arBody.innerHTML=`<div class="ar-wrap win"><p class="ar-sub">ผู้ชนะ</p><p class="big">🏆 ${cfg.cpu?(w===0?'คุณ':'คอม'):res.net?(w===res.net.side?'คุณ 🎉':'เพื่อน'):'ผู้เล่น '+(w+1)}</p>
    <p class="ar-sub" style="margin-top:14px">ยืนหยัดคนสุดท้าย · ทำดาเมจ ${ws.dealt}</p><img src="${ws.p.img}" alt=""><p class="ar-h" style="font-size:18px">${esc(ws.p.name)}</p>
    ${sec?`<div class="sec-drop"><p>✨ พบตัวลับ!</p><img src="${sec.img}" alt=""><b>${esc(sec.name)}</b><small>${RAR[sec.rar]} · ปลดล็อกแล้ว ใช้ได้ในทุกโหมด</small></div>`:''}
    <div class="ar-row"><button class="ar-btn" id="wAgain" style="justify-content:center">🔁 รีแมตช์</button><button class="ar-btn pri" id="wNew">เกมใหม่</button></div>
    <div class="log" style="text-align:left;max-height:180px">${res.log.slice(-14).map(esc).join('<br>')}</div></div>`;
  document.getElementById('wAgain').onclick=()=>startBattle(CB.cfg,CB.picks);document.getElementById('wNew').onclick=menu;if(res.net&&typeof netAfter==='function')netAfter()}
const pname=t=>G.cfg.tower?(t===0?'คุณ':(T.boss?'👑 บอส':'ศัตรู')):G.cfg.cpu?(t===0?'คุณ':'คอม'):`ผู้เล่น ${t+1}`;
function fighterHTML(t){const F=G.F[t],hp=Math.max(0,F.hp),pct=hp/F.max*100,en=Math.round(F.en);
  const tags=[F.guard?`🛡 การ์ด ${Math.round(F.guard*100)}%`:'',F.dodgeNext?'💨 หลบ':'',F.stun?'💫 มึน':'',F.stack?`▲ +${Math.round(F.stack*100)}%`:''].filter(Boolean);
  return `<div class="fighter ${G.turn===t&&!G.over?'turn':''}" id="ft${t}"><div class="who">${pname(t)}${G.turn===t&&!G.over?' · ตานี้':''}</div>
   <div class="fcard"><img src="${F.p.img}" alt="">${tags.length?`<div class="st8">${tags.map(x=>`<span>${x}</span>`).join('')}</div>`:''}${F.hp<=0?'<div class="ko">K.O.</div>':''}</div>
   <div class="fn">${esc(F.p.name)}</div>
   <div class="bar2 hpbar"><span class="bl">HP</span><span class="bt"><i class="${pct<25?'low':pct<50?'mid':''}" style="width:${pct}%"></i><em>${hp}/${F.max}</em></span></div>
   <div class="bar2 mpbar"><span class="bl">Mana</span><span class="bt"><i style="width:${Math.round(F.mp)}%"></i><em>${Math.round(F.mp)}/${MP_MAX}</em></span></div>
   <div class="bar2 enbar ${en>=100?'full':''}"><span class="bl">Ult</span><span class="bt"><i style="width:${en}%"></i><em>${en>=100?'ULT พร้อม!':en+'%'}</em></span></div>
   <div class="deck2">${G.R[t].map((x,k)=>`<i class="${x.hp<=0?'dead':''} ${G.idx[t]===k?'on':''}" style="background-image:url(${x.p.img})" title="${esc(x.p.name)} HP ${Math.max(0,x.hp)}/${x.max}"></i>`).join('')}</div>
   <div class="ptags"><span class="pa">🔷 ${esc(F.f.pa.n)}</span><span class="qk">⚠️ ${esc(F.f.qk.n)}</span></div></div>`}
function est(F,kind){const p=F.p;if(kind==='n')return Math.round(5+sv(p,1)*1.6+(F.f.pa.normalAdd||0));if(kind==='h')return Math.round((8+(sv(p,2)+sv(p,0))*1.5+(F.f.pa.heavyAdd||0))*(F.f.pa.heavyMul||1));return 0}
function draw(){
  if(!G)return;arRound.textContent=(G.cfg.tower?`🗼 ชั้น ${T.floor} · `:'')+'รอบ '+G.round;const t=G.turn,F=G.F[t],human=!(G.cfg.cpu&&t===1),dis=!human||G.busy||G.over;
  const gcd=F.cdG,hcd=F.cdH,ult=F.en>=100,gp=Math.round((F.f.pa.guardPow||.6)*100),noMpH=F.mp<MP_HEAVY,noMpU=F.mp<MP_ULT;
  const bench=G.R[t].map((x,k)=>({x,k})).filter(o=>o.k!==G.idx[t]&&o.x.hp>0);
  arBody.innerHTML=`<div class="ar-wrap">
   <div class="duel">${fighterHTML(0)}<div class="vline"></div>${fighterHTML(1)}</div>
   <div class="clash" id="clash">${G.msg||`${pname(t)}: เลือกท่า`}</div>
   ${G.over?'':`<div class="abil"><h4>${human?`${pname(t)} · ${esc(F.p.name.split(' ')[0])} เลือกท่า`:'🤖 คอมกำลังคิด…'}</h4><div class="ag">
     <button class="ab a1" data-a="n" ${dis?'disabled':''}><span class="k">1</span><b>โจมตีปกติ</b><small>ดาเมจ ~${est(F,'n')}${F.f.pa.double?' ×2 ครั้ง':''} · ฟรี · +${MP_QUICK} Mana</small></button>
     <button class="ab a2" data-a="g" ${dis||gcd?'disabled':''}><span class="k">2</span><b>การ์ด</b><small>กัน ${gp}% · ฟื้น ${Math.round(2+sv(F.p,3)*1.2)} HP · <span class="mpc">+${MP_GUARD} Mana</span></small>${gcd?`<span class="cd">${gcd}</span>`:''}</button>
     <button class="ab a3" data-a="h" ${dis||hcd||noMpH?'disabled':''}><span class="k">3</span><b>โจมตีหนัก</b><small>ดาเมจ ~${est(F,'h')} · <span class="mpc">−${MP_HEAVY} Mana</span>${noMpH&&!hcd?' (Mana ไม่พอ)':''}</small>${hcd?`<span class="cd">${hcd}</span>`:''}</button>
     <button class="ab a4 ${ult&&!noMpU&&!dis?'ready':''}" data-a="u" ${dis||!ult||noMpU?'disabled':''}><span class="k">4 · ULT</span><b>${esc(F.f.ul.n)}</b><small>${esc(F.f.ul.d)} · <span class="mpc">−${MP_ULT} Mana</span>${ult&&noMpU?' (Mana ไม่พอ)':''}</small>${!ult?`<span class="cd" style="color:#a78bfa;font-size:14px">${Math.round(F.en)}%</span>`:''}</button>
   </div>
     <div class="swp"><span>🔄 สลับตัว <small>(ใช้ 1 เทิร์น)</small></span>${bench.length?bench.map(o=>`<button class="sw2" data-k="${o.k}" ${dis?'disabled':''} aria-label="สลับเป็น ${esc(o.x.p.name)}"><img src="${o.x.p.img}" alt=""><em>${esc(o.x.p.name.split(' ')[0])}</em><small>HP ${o.x.hp} · MP ${Math.round(o.x.mp)}</small></button>`).join(''):'<small class="none">ไม่มีตัวสำรอง</small>'}</div>
   </div>`}
   <div class="log">${G.log.slice(-6).reverse().map(esc).join('<br>')}</div></div>`;
  arBody.querySelectorAll('.ab').forEach(b=>b.onclick=()=>act(b.dataset.a));
  arBody.querySelectorAll('.sw2').forEach(b=>b.onclick=()=>act('s',+b.dataset.k));
}
function pop(t,txt,cls){const el=document.getElementById('ft'+t);if(!el)return;const card=el.querySelector('.fcard');const d=document.createElement('div');d.className='dmg '+(cls||'');d.textContent=txt;card.appendChild(d);
  if(!cls||cls==='crit'){el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit')}}
const rnd=()=>Math.random();
function addEn(F,n){F.en=Math.min(100,Math.max(0,F.en+n))}
function addMp(F,n){F.mp=Math.min(MP_MAX,Math.max(0,F.mp+n))}
/* deal damage from attacker A (side a) to defender D (side d) */
function hit(a,base,opt={}){
  const A=G.F[a],D=G.F[1-a],pa=A.f.pa,qa=A.f.qk,pd=D.f.pa,qd=D.f.qk;
  if(!opt.pierce&&(D.dodgeNext||(pd.dodge&&rnd()<pd.dodge))){const was=D.dodgeNext;D.dodgeNext=0;pop(1-a,'หลบ!','miss');return {dmg:0,txt:`${D.p.name.split(' ')[0]} หลบได้${was?'':' (พาสซีฟ)'}`}}
  let dmg=base*(1+(pa.dmgUp||0)+A.stack);
  if(G.cfg.tower)dmg*=a===1?T.dmgMul:(1+T.dmgBonus);
  let crit=opt.critSure||rnd()<(sv(A.p,0)*.04+(pa.crit||0));if(crit)dmg*=1.5;
  if(qa.wobble)dmg*=1+(rnd()*2-1)*qa.wobble;
  if(qa.outMul)dmg*=qa.outMul;
  let note='';
  if(qa.bluff&&rnd()<qa.bluff){dmg/=2;note+=' (ขี้โม้ ครึ่งเดียว)'}
  if(pd.halfIn&&rnd()<pd.halfIn){dmg/=2;note+=' (โดนปั่นหัว ครึ่งเดียว)'}
  if(pd.inMul)dmg*=pd.inMul;if(pa.vs&&new RegExp(pa.vs.re).test(D.p.name)){dmg*=pa.vs.out;note+=' (แพ้ทาง!)'}if(pd.vs&&new RegExp(pd.vs.re).test(A.p.name)){dmg*=pd.vs.in;note+=' (กันสะเก็ด)'}
  dmg*=1-Math.max(0,sv(D.p,4))*.04;
  if(D.guard&&!opt.pierce){dmg*=1-D.guard;note+=' (การ์ด)';D.guard=0}
  dmg=Math.max(1,Math.round(dmg));D.hp-=dmg;A.dealt+=dmg;addEn(D,dmg*.8);
  if(qd.enLoss&&rnd()<qd.enLoss[0]){addEn(D,-qd.enLoss[1]);note+=' (บ่นจนหมดแรง −10 พลัง)'}
  pop(1-a,(crit?'💥':'')+'-'+dmg,crit?'crit':'');
  return {dmg,txt:`${crit?'คริติคอล! ':''}${D.p.name.split(' ')[0]} เสีย ${dmg} HP${note}`};
}
function beginTurn(){
  if(!G||G.over)return;const F=G.F[G.turn];
  if(F.cdG)F.cdG--;if(F.cdH)F.cdH--;
  F.guard=0;addMp(F,MP_REGEN);
  if(F.f.pa.regen&&F.hp<F.max){F.hp=Math.min(F.max,F.hp+F.f.pa.regen)}
  if(F.f.pa.stack)F.stack=Math.min(.4,F.stack+F.f.pa.stack);
  if(F.stun){F.stun=0;G.msg=`💫 ${esc(F.p.name.split(' ')[0])} มึน เสียเทิร์นนี้`;G.log.push(`${F.p.name} มึน เสียเทิร์น`);draw();G.busy=true;setTimeout(()=>{G.busy=false;nextTurn()},O.anim?1100:150);return}
  G.msg='';draw();maybeCpu();
}
async function act(kind,swapTo){
  if(!G||G.busy||G.over)return;
  {const F0=G.F[G.turn];if(kind==='h'&&(F0.cdH||F0.mp<MP_HEAVY))return;if(kind==='u'&&(F0.en<100||F0.mp<MP_ULT))return;if(kind==='g'&&F0.cdG)return}
  if(kind==='s'){G.busy=true;const a=G.turn,old=G.F[a],nw=G.R[a][swapTo];if(!nw||nw.hp<=0||swapTo===G.idx[a]){G.busy=false;return}
    old.guard=0;G.idx[a]=swapTo;G.F[a]=nw;G.msg=`🔄 ${esc(pname(a))} สลับ ${esc(old.p.name.split(' ')[0])} ออก · ${esc(nw.p.name.split(' ')[0])} ลงสนาม`;G.log.push(`${pname(a)} สลับเป็น ${nw.p.name}`);draw();await sleep(900);return endAct()}
  G.busy=true;const a=G.turn,A=G.F[a],D=G.F[1-a],pa=A.f.pa,qa=A.f.qk,nm=A.p.name.split(' ')[0];
  const lines=[];
  if(qa.skip&&rnd()<qa.skip){G.msg=`😵 ${esc(nm)}: ${esc(qa.n)}! เสียเทิร์น`;G.log.push(`${A.p.name}: ${qa.n} เสียเทิร์น`);draw();await sleep(1000);return endAct()}
  if(kind!=='u'&&kind!=='n'&&qa.confused&&rnd()<qa.confused){kind='n';lines.push(`${qa.n}! กลายเป็นโจมตีปกติ`)}
  if(kind==='n'&&qa.toHeavy&&!A.cdH&&A.mp>=MP_HEAVY&&rnd()<qa.toHeavy){kind='h';lines.push(`${qa.n}! เปลี่ยนเป็นโจมตีหนัก`)}
  const missP=(qa.miss||0)+((qa.missLow&&A.hp<A.max/2)?qa.missLow:0);
  const attackMiss=()=>missP&&rnd()<missP;
  let out=[];
  if(kind==='n'){
    const b=est(A,'n');
    if(attackMiss()){pop(1-a,'พลาด!','miss');out.push(`${nm} โจมตีพลาด (${qa.n})`)}
    else if(pa.double){out.push(hit(a,b*.6).txt);if(D.hp>0){draw();await sleep(350);out.push(hit(a,b*.6).txt)}}
    else out.push(hit(a,b).txt);
    addEn(A,20);addMp(A,MP_QUICK);
  } else if(kind==='g'){
    A.guard=pa.guardPow||.6;A.guardOwnTurn=false;const h=Math.min(A.max-A.hp,Math.round(2+sv(A.p,3)*1.2));A.hp+=h;if(h)pop(a,'+'+h,'heal');
    A.cdG=Math.max(1,GUARD_CD+(pa.guardCd||0)+(qa.guardCd||0))+1;addMp(A,MP_GUARD);out.push(`${nm} ตั้งการ์ด${h?` ฟื้น ${h} HP`:''} · Mana +${MP_GUARD}`);addEn(A,15);
    if(qa.cost){A.hp-=qa.cost;out.push(`ฝึกโหด −${qa.cost} HP`)}
  } else if(kind==='h'){
    A.cdH=Math.max(1,HEAVY_CD+(pa.heavyCd||0))+1;addMp(A,-MP_HEAVY);
    if(attackMiss()){pop(1-a,'พลาด!','miss');out.push(`${nm} โจมตีหนักพลาด (${qa.n})`)}else out.push(hit(a,est(A,'h')).txt);
    addEn(A,20);if(qa.cost){A.hp-=qa.cost;out.push(`ฝึกโหด −${qa.cost} HP`)}
  } else if(kind==='u'){
    const u=A.f.ul;A.en=0;addMp(A,-MP_ULT);out.push(`⚡ ${nm} ใช้อัลติ “${u.n}”`);G.msg=`⚡ <b>${esc(u.n)}</b>`;draw();await sleep(600);
    if(u.heal||u.healPct){const h=Math.min(A.max-A.hp,Math.round((u.heal||0)+(u.healPct||0)*A.max));A.hp+=h;if(h){pop(a,'+'+h,'heal');out.push(`ฟื้น ${h} HP`)}}
    if(u.resetCd){A.cdG=0;A.cdH=0;out.push('รีเซ็ตคูลดาวน์')}
    let base=0;if(u.dmg)base=u.dmg[0]+(u.dmg[1]!==undefined?sv(A.p,u.dmg[1])*u.dmg[2]:0);
    if(u.rage)base+=u.rage*(1-A.hp/A.max);
    if(u.rand)base=u.rand[0]+rnd()*(u.rand[1]-u.rand[0]);
    if(base){out.push(hit(a,base,{pierce:u.pierce,critSure:u.critSure}).txt)}
    if(u.hits){for(let k=0;k<u.hits[0]&&D.hp>0;k++){draw();await sleep(300);out.push(hit(a,u.hits[1],{}).txt)}}
    if(u.stun&&D.hp>0){D.stun=1;out.push(`${D.p.name.split(' ')[0]} มึน 1 เทิร์น`)}
    if(u.drain){addEn(D,-u.drain);out.push(`ศัตรูเสียพลังอัลติ ${u.drain}`)}
    if(u.cdEnemy){D.cdG+=u.cdEnemy;D.cdH+=u.cdEnemy;out.push(`คูลดาวน์ศัตรู +${u.cdEnemy}`)}
    if(u.guard){A.guard=pa.guardPow||.6;A.guardOwnTurn=false;out.push('ตั้งการ์ด')}
    if(u.dodgeNext){A.dodgeNext=1;out.push('พร้อมหลบครั้งถัดไป')}
    if(qa.cost){A.hp-=qa.cost;out.push(`ฝึกโหด −${qa.cost} HP`)}
  }
  if(kind!=='u')addEn(A,pa.enGain||0);
  G.msg=[...lines,...out].map(esc).join('<br>');G.log.push(`${pname(a)} · ${[...lines,...out].join(' · ')}`);
  draw();await sleep(1100);endAct();
}
function endAct(){
  // knockouts: replacement enters immediately, carrying energy
  for(const t of [0,1]){const F=G.F[t];if(F.hp<=0){
    if(!G.dead[t].includes(G.idx[t]))G.dead[t].push(G.idx[t]);G.log.push(`${F.p.name} K.O.!`);
    const nx=G.R[t].findIndex(x=>x.hp>0);if(nx<0)return finish(1-t);
    const carry=F.en+(F.f.pa.onDeathEn||0);F.en=0;G.idx[t]=nx;G.F[t]=G.R[t][nx];addEn(G.F[t],carry);
    G.log.push(`${pname(t)} ส่ง ${G.F[t].p.name} ลงสู้ทันที (พลังอัลติ ${Math.round(G.F[t].en)}%)`)}}
  nextTurn();
}
function nextTurn(){G.busy=false;G.moves++;if(G.moves%2===0)G.round++;G.turn=1-G.turn;beginTurn()}
async function maybeCpu(){
  if(!G||G.over||!(G.cfg.cpu&&G.turn===1))return;G.busy=true;draw();await sleep(900);if(!G||G.over)return;
  const A=G.F[1],D=G.F[0];let k='n',sw;
  const bench=G.R[1].map((x,j)=>({x,j})).filter(o=>o.j!==G.idx[1]&&o.x.hp>0).sort((p,q)=>q.x.hp/q.x.max-p.x.hp/p.x.max);
  if(A.hp<A.max*.28&&bench.length&&bench[0].x.hp>bench[0].x.max*.6&&rnd()<.5){k='s';sw=bench[0].j}
  else if(A.en>=100&&A.mp>=MP_ULT)k='u';
  else if(!A.cdH&&A.mp>=MP_HEAVY&&rnd()<.7)k='h';
  else if(!A.cdG&&(A.mp<MP_HEAVY||A.hp<A.max*.55||D.en>=100)&&rnd()<.7)k='g';
  G.busy=false;act(k,sw);
}
function finish(w){G.over=true;G.busy=false;if(G.cfg.tower)return towerResult(w);
  const all=[...G.log];const mvpF=[...G.F];
  arRound.textContent='จบเกม';
  const ws=G.F[w];
  arBody.innerHTML=`<div class="ar-wrap win"><p class="ar-sub">ผู้ชนะ</p><p class="big">🏆 ${pname(w)}</p>
    <p class="ar-sub" style="margin-top:14px">ยืนหยัดคนสุดท้าย · ทำดาเมจ ${ws.dealt}</p><img src="${ws.p.img}" alt=""><p class="ar-h" style="font-size:18px">${esc(ws.p.name)}</p>
    <div class="ar-row"><button class="ar-btn" id="wAgain" style="justify-content:center">🔁 รีแมตช์</button><button class="ar-btn pri" id="wNew">เกมใหม่</button></div>
    <div class="log" style="text-align:left;max-height:180px">${G.log.slice(-14).map(esc).join('<br>')}</div></div>`;
  document.getElementById('wAgain').onclick=()=>startBattle(G.cfg,G.picks);document.getElementById('wNew').onclick=menu;
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!arena.hidden)closeArena()});

/* ---------- tower climbing ---------- */
let T=null;
function towerBest(){try{return +localStorage.getItem('towerBest')||0}catch(e){return 0}}
function newTower(team){const mem={};team.forEach(i=>{mem[i]=cbMember(i)});return {team:team.slice(),mem,floor:1,dmgBonus:0,hpMul:1,dmgMul:1,boss:false,history:[],bag:['adren'],stash:[]}}
function towerSetFloor(){const f=T.floor;T.boss=f%5===0;T.hpMul=(1+.1*(f-1))*(T.boss?1.8:1);T.dmgMul=1+.07*(f-1)+(T.boss?.15:0)}
function alive(){return T.team.filter(i=>!T.mem[i].dead)}
function towerGate(){
  svPut('tower',T);towerSetFloor();const f=T.floor,n=T.boss?1:(f<3?1:f<7?2:3);
  const pool=PEOPLE.filter(p=>!T.team.includes(p.i)).sort(()=>Math.random()-.5);
  T.enemy=(T.boss?pool.sort((a,b)=>b.ov-a.ov).slice(0,4).sort(()=>Math.random()-.5):pool).slice(0,n).map(p=>p.i);try{if(window.twBossHook){const h=twBossHook(T);if(h)T.enemy=h}}catch(e){}
  arRound.textContent='🗼 ชั้น '+f;
  const teamHTML=T.team.map(i=>{const p=RGP[i],m=T.mem[i],st={dead:m.dead,hp:m.hp,mp:m.mp,en:m.ult},mx=rgMaxHp(m),pct=st.dead?0:st.hp/mx*100;return `<div class="tw-m ${st.dead?'dead':''}"><img src="${p.img}" alt=""><span>${esc(p.name.split(' ')[0])}</span>
     <div class="bar2 hpbar"><span class="bl">HP</span><span class="bt"><i class="${pct<25?'low':pct<50?'mid':''}" style="width:${pct}%"></i><em>${st.dead?'K.O.':st.hp+'/'+mx}</em></span></div>
     <div class="bar2 mpbar"><span class="bl">Mana</span><span class="bt"><i style="width:${st.dead?0:(st.mp??MP_START)}%"></i><em>${st.dead?'-':Math.round(st.mp??MP_START)}</em></span></div>
     <div class="bar2 enbar ${st.en>=100?'full':''}"><span class="bl">Ult</span><span class="bt"><i style="width:${st.dead?0:st.en}%"></i><em>${st.dead?'-':Math.round(st.en)+'%'}</em></span></div></div>`}).join('');
  arBody.innerHTML=`<div class="ar-wrap"><p class="tw-floor">${T.boss?'👑 ':''}ชั้น ${f}</p>
    <p class="ar-sub">${T.boss?'ชั้นบอส! ศัตรูตัวเดียวแต่ถึกและแรงมาก':`ศัตรู ${n} คน`} · ศัตรู HP ×${T.hpMul.toFixed(2)} · ดาเมจ ×${T.dmgMul.toFixed(2)}${T.dmgBonus?` · ทีมคุณดาเมจ +${Math.round(T.dmgBonus*100)}%`:''}</p>
    <div class="tw-vs"><div class="tw-en">${T.enemy.map(i=>`<div class="tw-e ${T.boss?'boss':''}"><img src="${RGP[i].img}" alt=""><span>${esc(RGP[i].name.split(' ')[0])}</span></div>`).join('')}</div></div>
    <p class="ar-sub" style="margin-top:4px">ทีมของคุณ (HP และพลังไม่ฟื้นเองระหว่างชั้น)</p>
    <div class="tw-team">${teamHTML}</div>
    <button class="ar-btn" id="twBag" style="justify-content:center">🎒 ทีม · ไอเทม · ของใช้ (${T.bag.length}/8)</button>
    <button class="ar-btn pri" id="twGo">⚔️ เริ่มชั้น ${f}</button></div>`;
  document.getElementById('twBag').onclick=towerTeam;
  document.getElementById('twGo').onclick=()=>startBattle({cpu:true,tower:true},[alive(),T.enemy.slice()]);
}
function towerSave(){}
function towerResult(w){
  towerSave();const f=T.floor;
  if(w===0){
    const cleared=f;T.floor++;const best=Math.max(towerBest(),cleared);try{localStorage.setItem('towerBest',best)}catch(e){}
    const dead=T.team.filter(i=>T.mem[i].dead),boss=f%5===0;
    const opts=[['heal','💚 พักฟื้น','ทุกคนที่ยังอยู่ฟื้น HP 35% และ Mana เต็ม'],['charge','⚡ ชาร์จพลัง','ทุกคนที่ยังอยู่ได้ Ult +50'],['train','🗡️ ฝึกเพิ่ม','ทีมทำดาเมจ +10% ถาวร']];
    const tier=f<5?1:f<10?2:3,rIt=rgRandItem(tier,Math.max(1,tier-1)),rCo=rgPick(Object.keys(RG_CO).filter(k=>k!=='leave'&&RG_CO[k].t<=tier));
    opts.push(['item',`${RG_IT[rIt].ic} ไอเทม: ${RG_IT[rIt].n}`,`${TIERN[RG_IT[rIt].t]} · ${RG_IT[rIt].d} · ใส่ได้คนละ 3 ชิ้น`]);
    opts.push(['cons',`${RG_CO[rCo].ic} ของใช้: ${RG_CO[rCo].n}`,`${RG_CO[rCo].d} · ใช้ในไฟต์ได้ 1 ชิ้น/เทิร์น ไม่เสียเทิร์น (กระเป๋า ${T.bag.length}/8)`]);
    if(dead.length)opts.push(['revive','✨ ชุบชีวิต',`ฟื้นคืนชีพ 1 คนด้วย HP 50%${boss?' (รางวัลบอส: เลือกได้ฟรีเพิ่ม)':''}`]);
    arRound.textContent=`🗼 ผ่านชั้น ${cleared}`;
    arBody.innerHTML=`<div class="ar-wrap"><p class="tw-floor">✅ ผ่านชั้น ${cleared}</p><p class="ar-sub">${boss?'ล้มบอสได้! ':''}เลือกรางวัล 1 อย่าง · สถิติสูงสุด ชั้น ${best}</p>
      ${opts.map(([k,t,d])=>`<button class="ar-btn" data-r="${k}"><span class="ic">${t.split(' ')[0]}</span><span>${t.split(' ').slice(1).join(' ')}<small>${d}</small></span></button>`).join('')}</div>`;
    arBody.querySelectorAll('[data-r]').forEach(b=>b.onclick=async()=>{const r=b.dataset.r,al=alive();
      if(r==='item'){await towerEquip(rIt)}
      if(r==='cons'){if(T.bag.length<8)T.bag.push(rCo)}
      if(boss&&r!=='revive')await towerBossItem(tier);
      if(r==='heal')al.forEach(i=>{const m=T.mem[i],mx=rgMaxHp(m);m.hp=Math.min(mx,m.hp+Math.round(mx*.35));m.mp=100});
      if(r==='charge')al.forEach(i=>{const m=T.mem[i];m.ult=Math.min(100,m.ult+50)});
      if(r==='train')T.dmgBonus+=.1;
      if(r==='revive'){if(boss)await towerBossItem(tier);return towerRevive(boss)}
      if(boss&&dead.length)return towerRevive(false);
      towerGate()});
  } else {
    svDel('tower');const best=towerBest();arRound.textContent='🗼 จบการไต่';
    arBody.innerHTML=`<div class="ar-wrap win"><p class="ar-sub">ทีมของคุณหมดแรงที่</p><p class="big">🗼 ชั้น ${f}</p>
      <p class="ar-sub">ผ่านมาได้ ${f-1} ชั้น · สถิติสูงสุด ชั้น ${best}</p>
      <div class="tw-team" style="margin:8px 0">${T.team.map(i=>`<div class="tw-m dead"><img src="${RGP[i].img}" alt=""><span>${esc(RGP[i].name.split(' ')[0])}</span></div>`).join('')}</div>
      <div class="ar-row"><button class="ar-btn" id="twRe" style="justify-content:center">🔁 ทีมเดิม เริ่มใหม่</button><button class="ar-btn pri" id="twNew">เลือกทีมใหม่</button></div>
      <button class="ar-btn" id="twMenu" style="justify-content:center">กลับเมนู</button></div>`;
    document.getElementById('twRe').onclick=()=>{T=newTower(T.team);towerGate()};
    document.getElementById('twNew').onclick=()=>draft({cpu:true,tower:true});
    document.getElementById('twMenu').onclick=menu;
  }
}
function twWait(){return new Promise(res=>arBody.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>res(b.dataset.v)))}
async function towerEquip(id){const it=RG_IT[id];
  arBody.innerHTML=`<div class="ar-wrap"><p class="tw-floor" style="font-size:24px">${it.ic} ${esc(it.n)}</p><p class="ar-sub">${TIERN[it.t]} · ${esc(it.d)}<br>เลือกคนที่จะใส่ (สูงสุด 3 ชิ้น/คน)</p>
   <div class="rg-pick">${T.team.map(i=>{const m=T.mem[i];return `<button class="rg-pm" data-v="${i}" ${m.items.length>=3?'disabled':''}><img src="${m.p.img}" alt=""><span><b>${esc(m.p.name)}</b><small>${m.dead?'K.O.':`HP ${m.hp}/${rgMaxHp(m)}`} · ไอเทม ${m.items.length}/3</small><small>${m.items.map(x=>RG_IT[x].ic+' '+esc(RG_IT[x].n)).join(' · ')}</small></span></button>`}).join('')}</div>
   <button class="ar-btn" data-v="x" style="justify-content:center">เก็บเข้ากระเป๋าก่อน</button></div>`;
  const v=await twWait();if(v==='x'){T.stash.push(id);return}const m=T.mem[+v];m.items.push(id);if(id==='mama'&&!m.dead)m.hp+=15}
async function towerBossItem(tier){const ch=rgShuf(Object.keys(RG_IT).filter(k=>RG_IT[k].t>=Math.min(3,tier+1)||RG_IT[k].t===3)).slice(0,3);
  arBody.innerHTML=`<div class="ar-wrap"><p class="tw-floor" style="font-size:24px">👑 รางวัลบอส</p><p class="ar-sub">เลือกไอเทม 1 ชิ้น</p><div class="rg-shop">${ch.map(id=>`<button class="rg-sh t${RG_IT[id].t}" data-v="${id}"><span class="ic">${RG_IT[id].ic}</span><span><b>${esc(RG_IT[id].n)}</b><small>${TIERN[RG_IT[id].t]} · ${esc(RG_IT[id].d)}</small></span></button>`).join('')}</div></div>`;
  const id=await twWait();await towerEquip(id)}
async function towerTeam(){arRound.textContent='🎒 ทีม';
  arBody.innerHTML=`<div class="ar-wrap"><p class="rg-t">🎒 ทีม</p>
   ${T.team.map(i=>{const m=T.mem[i];return `<div class="rg-mem ${m.dead?'dead':''}"><img src="${m.p.img}" alt=""><div><b>${esc(m.p.name)}</b>
     <div class="rg-bars"><span>HP ${m.dead?'K.O.':m.hp+'/'+rgMaxHp(m)}</span><span>MP ${Math.round(m.mp)}</span><span>Ult ${Math.round(m.ult)}%</span></div>
     <div class="rg-its">${m.items.map((id,j)=>`<button class="rg-it t${RG_IT[id].t}" data-v="u${i}_${j}" title="${esc(RG_IT[id].d)}">${RG_IT[id].ic} ${esc(RG_IT[id].n)} ✕<small>${esc(RG_IT[id].d)}</small></button>`).join('')||'<small>ยังไม่มีไอเทม</small>'}</div></div></div>`}).join('')}
   <p class="rg-t" style="font-size:16px">กระเป๋าไอเทม (${T.stash.length})</p><div class="rg-its">${T.stash.map((id,j)=>`<button class="rg-it t${RG_IT[id].t}" data-v="e${j}">${RG_IT[id].ic} ${esc(RG_IT[id].n)} · ใส่<small>${esc(RG_IT[id].d)}</small></button>`).join('')||'<small>ว่าง</small>'}</div>
   <p class="rg-t" style="font-size:16px">ของใช้ (${T.bag.length}/8)</p><div class="rg-its">${T.bag.map(id=>`<span class="rg-it t${RG_CO[id].t}" title="${esc(RG_CO[id].d)}">${RG_CO[id].ic} ${esc(RG_CO[id].n)}<small>${esc(RG_CO[id].d)}</small></span>`).join('')||'<small>ว่าง</small>'}</div>
   <p class="ar-sub">ของใช้ใช้ได้ระหว่างต่อสู้ 1 ชิ้น/เทิร์น ไม่เสียเทิร์น</p>
   <button class="ar-btn pri" data-v="back">กลับ</button></div>`;
  const v=await twWait();
  if(v==='back')return towerGate();
  if(v[0]==='u'){const [i,j]=v.slice(1).split('_').map(Number);const m=T.mem[i];const id=m.items.splice(j,1)[0];T.stash.push(id);if(!m.dead)rgClampHp(m)}
  if(v[0]==='e'){const j=+v.slice(1);const id=T.stash.splice(j,1)[0];await towerEquip(id)}
  towerTeam()}
function towerRevive(extra){
  const dead=T.team.filter(i=>T.mem[i].dead);if(!dead.length)return towerGate();
  arBody.innerHTML=`<div class="ar-wrap"><p class="tw-floor">✨ ชุบชีวิต</p><p class="ar-sub">เลือก 1 คนกลับมาด้วย HP 50%</p>
    <div class="tw-team">${dead.map(i=>`<button class="tw-m pick" data-i="${i}"><img src="${RGP[i].img}" alt=""><span>${esc(RGP[i].name.split(' ')[0])}</span></button>`).join('')}</div>
    <button class="ar-btn" id="twSkip" style="justify-content:center">ข้าม</button></div>`;
  arBody.querySelectorAll('.tw-m.pick').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,m=T.mem[i];m.dead=false;m.hp=Math.round(rgMaxHp(m)*.5);m.ult=0;m.mp=50;towerGate()});
  document.getElementById('twSkip').onclick=towerGate;
}


/* ---------- modern Roguelite kits for original characters ---------- */
const RGFX={
 "ภารุจ ตั้งเทียนทอง":{pa:{n:"ว่ายน้ำเก่ง",d:"หลบ 15% และหลบได้แล้วการโจมตีถัดไปแรงขึ้น 20%",dodge:.15,dodgeBoost:.2},ul:{n:"ดำน้ำหนี",d:"ฟื้น HP 40% และหลบการโจมตีครั้งถัดไป",healPct:.4,dodgeNext:1},qk:{n:"มึน ขี้โม้ ท่าทหารไม่ถูก",d:"20% สกิลกลายเป็นโจมตีเร็ว · 15% ดาเมจเหลือครึ่ง · Military −0.5",confused:.2,bluff:.15,down:{2:-.5}},
  sk:[{n:"ว่ายหลบ",d:"หลบครั้งถัดไป และฟื้น HP 10",mp:15,cd:3,e:{dodgeNext:1,heal:10}},{n:"ตีหน้ามึน",d:"ศัตรูสับสน 2 เทิร์น",mp:25,cd:4,e:{conf:2}}]},
 "ศิวัจน์ วัฒนะศรีพงษ์":{pa:{n:"ทำงานด้วยสนุก",d:"Ult +3 ทุกแอ็กชัน และตัวสำรองได้ Ult +2 ด้วย",enGain:3,benchEn:2},ul:{n:"ทีมเวิร์กเต็มพลัง",d:"ดาเมจ 24 + Social×2 และทั้งทีมฟื้น 15%",dmg:[24,3,2],healTeam:.15},qk:{n:"ติดเมีย",d:"12% ไปโทรหาแฟน เสียเทิร์น",skip:.12},
  sk:[{n:"เรียนเก่ง",d:"โจมตี 10+Academic×2.5",mp:30,cd:2,e:{dmg:[10,0,2.5]}},{n:"คุยง่าย",d:"ทั้งทีมฟื้น 12% และ Mana +20",mp:25,cd:4,e:{healTeam:.12,mana:20}}]},
 "สิรภพ อัฒพันธ์":{pa:{n:"ทำงานด้วยง่าย",d:"คูลดาวน์สกิลทุกท่า −1 · แต่ชาร์จ Ult ช้าลง 40%",cdDown:1,ultGain:.6},ul:{n:"ประสานทีม",d:"ฟื้น HP 45% และรีเซ็ตคูลดาวน์",healPct:.45,resetCd:1},qk:{n:"ไม่ทราบ",d:"จุดอ่อนลับ: 8% ต่อเทิร์นเกิดเรื่องไม่คาดคิด เสีย Mana 20",mystery:[.08,20]},
  sk:[{n:"ทำงานด้วยง่าย",d:"โจมตี 10+Workskill×2.5",mp:30,cd:2,e:{dmg:[10,4,2.5]}},{n:"ช่วยงาน",d:"ฟื้น HP 15 และตัวสำรองฟื้น 10%",mp:20,cd:3,e:{heal:15,benchHeal:.1}}]},
 "คุณานนท์ เริงทรง":{pa:{n:"อยู่เป็น",d:"รับดาเมจ −10% และโจมตีเร็ว +2",inMul:.9,normalAdd:2},ul:{n:"ทำงานดี",d:"ดาเมจ 24 + Workskill×2.5 แล้วตั้งการ์ด",dmg:[24,4,2.5],guard:1},qk:{n:"ไม่เหมาะกับร้อย 4",d:"Military −0.5",down:{2:-.5}},
  sk:[{n:"อยู่เป็น",d:"โล่ 60% และ Mana +25",mp:0,cd:2,e:{shield:.6,mana:25}},{n:"ทำงานดี",d:"โจมตี 10+Workskill×2 และ Ult +20",mp:25,cd:3,e:{dmg:[10,4,2],ult:20}}]},
 "ปวีร์ วิลาศชัยเจริญ":{pa:{n:"เก่ง",d:"คริติคอล +18%",crit:.18},ul:{n:"หัวกะทิ",d:"ดาเมจ 28 + Academic×3 ทะลุโล่",dmg:[28,0,3],pierce:1},qk:{n:"สึม เอาตัวเองเป็นกลาง",d:"ดาเมจ −15% และ 8% โจมตีพลาด",outMul:.85,miss:.08},
  sk:[{n:"หัวกะทิ",d:"โจมตี 8+Academic×3 ทะลุโล่",mp:35,cd:3,e:{dmg:[8,0,3],pierce:1}},{n:"เป็นกลาง",d:"ไม่รับดาเมจจนถึงเทิร์นถัดไป",mp:25,cd:4,e:{invuln:1}}]},
 "ยศกร ชวรัตนานันท์":{pa:{n:"เพื่อนเยอะ",d:"ทั้งทีมรับดาเมจ −5% (แม้อยู่สำรอง) และดาเมจ +3% ต่อเพื่อนที่ยังยืน",aura:{inMul:.95},friendDmg:.03},ul:{n:"เรียกเพื่อน",d:"เพื่อนรุมช่วย: โจมตี 10 × (1 + จำนวนเพื่อนที่ยังยืน) ครั้ง (อย่างน้อย 2)",teamHits:10},qk:{n:"ติดผู้หญิง · เป็นได้แค่พี่น้อง",d:"10% มัวคุยกับสาว เสียเทิร์น และโดนบอกว่าเป็นได้แค่พี่น้อง Mana −15",skip:.1,skipMana:15},
  sk:[{n:"คุยงาน",d:"Mana +30 และตัวสำรอง Ult +15",mp:0,cd:3,e:{mana:30,benchUlt:15}},{n:"เป็นกันเอง",d:"ทั้งทีมฟื้น 12% และล้างสถานะ",mp:25,cd:4,e:{healTeam:.12,cleanse:1}}]},
 "จุฑาภัทร ดวงจินดา":{pa:{n:"นักเรียนของนอเวร",d:"โจมตีหนักคูลดาวน์ −1 และคริติคอล +8%",heavyCd:-1,crit:.08},ul:{n:"กระโดดตื่นเต้น",d:"โจมตี 3 ครั้ง ครั้งละ 11",hits:[3,11]},qk:{n:"ติดปากจู๋ ชอบกระโดด",d:"12% ตื่นเต้นจนโจมตีพลาด",miss:.12},
  sk:[{n:"กระโดดตื่นเต้น",d:"โจมตี 2 ครั้ง ครั้งละ 9",mp:25,cd:2,e:{hits:[2,9]}},{n:"ศิษย์นอเวร",d:"ครั้งถัดไปคริติคอลแน่นอน และ Mana +15",mp:10,cd:3,e:{critNext:1,mana:15}}]},
 "พีรณัฐ เดชสุทธาชีพ":{pa:{n:"ทำงานทหารดี",d:"โจมตีหนักแรงขึ้น 15% และรับดาเมจ −5%",heavyMul:1.15,inMul:.95},ul:{n:"บุกทะลวง",d:"ดาเมจ 32 ทะลุโล่ และทำให้มึน",dmg:[32],pierce:1,stun:1},qk:{n:"นอนเยอะ",d:"10% หลับ เสียเทิร์น (แต่ฟื้น 10 HP)",sleep:[.1,10]},
  sk:[{n:"ทหารตัวจริง",d:"ดาเมจ 8 และศัตรูมึน 1 เทิร์น",mp:35,cd:4,e:{dmg:[8],stun:1}},{n:"เลือกไปเหอะ",d:"ดาเมจ 14 + เลือดออก 4×3 เทิร์น",mp:30,cd:3,e:{dmg:[14],bleed:[3,4]}}]},
 "พีรภาพ เข็มทอง":{pa:{n:"เก่งจัด",d:"คริติคอล +20%",crit:.2},ul:{n:"สอบเต็ม",d:"ดาเมจ 24 + Academic×3 คริติคอลแน่นอน",dmg:[24,0,3],critSure:1},qk:{n:"จำแล้วลืมยาก",d:"สถานะผิดปกติที่โดน (สับสน · ตาพร่า · ใบ้ · เลือดออก · เหม็น) ติดนานขึ้น 1 เทิร์น",sticky:1},
  sk:[{n:"เก่งจัด",d:"โจมตี 10+Academic×3",mp:35,cd:3,e:{dmg:[10,0,3]}},{n:"บ่นเยอะหน่อย",d:"ศัตรู Mana −30 และ Ult −15",mp:20,cd:3,e:{manaEnemy:30,ultEnemy:15}}]},
 "ปณิกต์ เกียรติยุทธชาติ":{pa:{n:"ทำงานเยอะ",d:"Ult +4 ทุกแอ็กชัน",enGain:4},ul:{n:"โอทีทั้งคืน",d:"ดาเมจ 22 และรีเซ็ตคูลดาวน์",dmg:[22],resetCd:1},qk:{n:"งานหนักเริ่มสึม",d:"HP ต่ำกว่าครึ่ง 25% โจมตีพลาด · Military −0.5",missLow:.25,down:{2:-.5}},
  sk:[{n:"ทำงานเยอะ",d:"Mana +40",mp:0,cd:3,e:{mana:40}},{n:"น่าจะรู้งาน",d:"ดาเมจ 12 และรีเซ็ตคูลดาวน์โจมตีหนัก",mp:25,cd:3,e:{dmg:[12],resetHeavy:1}}]},
 "พรหมพิริยะ อัครเศรษฐโชติ":{pa:{n:"ทำงานได้งาน",d:"โจมตีหนัก +3 และโดนตีแต่ละครั้งดาเมจ +5% (สูงสุด +30%)",heavyAdd:3,rageHit:[.05,.3]},ul:{n:"วีนแตก",d:"ดาเมจ 18 + ยิ่ง HP น้อยยิ่งแรง (สูงสุด +30)",dmg:[18],rage:30},qk:{n:"ขี้วีน ท.ทหารอาจจะยัง",d:"รับดาเมจ +15% · Military −0.5",inMul:1.15,down:{2:-.5}},
  sk:[{n:"วีนแตก",d:"ดาเมจ +30% 3 เทิร์น แต่รับดาเมจ +15%",mp:20,cd:4,e:{buff:[.3,3],vuln:[.15,3]}},{n:"เรียนเก่ง",d:"โจมตี 10+Academic×2.5",mp:30,cd:2,e:{dmg:[10,0,2.5]}}]},
 "กัญจน์ กลินวิทยา":{pa:{n:"ทำงานเก่ง",d:"โจมตีเร็ว +3",normalAdd:3},ul:{n:"อารมณ์ดีวันนี้",d:"ดาเมจสุ่ม 15–46",rand:[15,46]},qk:{n:"แล้วแต่อารมณ์",d:"ดาเมจแกว่ง ±25% · Military −0.3",wobble:.25,down:{2:-.3}},
  sk:[{n:"ทำงานเก่ง",d:"โจมตี 10+Workskill×2.5",mp:30,cd:2,e:{dmg:[10,4,2.5]}},{n:"แล้วแต่อารมณ์",d:"สุ่ม: ดาเมจ 25 / ฟื้น 20 / Mana +40 / มึนตัวเอง",mp:15,cd:3,e:{random:1}}]},
 "ฐิรกร เณรยอด":{pa:{n:"เก่งอยู่",d:"ฟื้น HP 2 ทุกเทิร์น และคริติคอล +5%",regen:2,crit:.05},ul:{n:"คุยง่ายทำงานง่าย",d:"ดาเมจ 16 + Social×1.5 ฟื้น HP 20 และตั้งการ์ด",dmg:[16,3,1.5],heal:20,guard:1},qk:{n:"ยังไม่ทราบตอนนี้",d:"จุดอ่อนลับ: 8% ต่อเทิร์นเสีย Mana 20",mystery:[.08,20]},
  sk:[{n:"คุยด้วยง่าย",d:"ฟื้น HP 20",mp:25,cd:3,e:{heal:20}},{n:"ทำงานด้วยง่าย",d:"โล่ 60% + ฟื้น 3 HP/เทิร์น 3 เทิร์น",mp:15,cd:3,e:{shield:.6,regenT:[3,3]}}]},
 "โชติพัฒน์ ศยามพรรณราย":{pa:{n:"เรียนเก่ง ทำงานได้",d:"คริติคอล +10% และดาเมจ +5%",crit:.1,dmgUp:.05},ul:{n:"ตามใจตัวเอง",d:"ดาเมจ 30 ทะลุโล่",dmg:[30],pierce:1},qk:{n:"เอาแต่ใจหน่อยๆ",d:"สกิลคูลดาวน์ +1",guardCd:1},
  sk:[{n:"ตามใจตัวเอง",d:"ดาเมจ 14 ทะลุโล่",mp:30,cd:3,e:{dmg:[14],pierce:1}},{n:"เรียนเก่ง",d:"คริติคอล +30% 3 เทิร์น",mp:20,cd:4,e:{critBuff:[.3,3]}}]},
 "ณดณ บุญบุตตะ":{pa:{n:"หล่อ เท่ ดีขึ้นเรื่อยๆ",d:"ดาเมจ +4% ทุกเทิร์น (สูงสุด +40%) และหลบ 8%",stack:.04,dodge:.08},ul:{n:"หล่อจนตาพร่า",d:"ดาเมจ 18 และทำให้มึน",dmg:[18],stun:1},qk:{n:"ติดหล่อ",d:"10% ส่องกระจก เสียเทิร์น",skip:.1},
  sk:[{n:"หล่อจนตาพร่า",d:"ศัตรูพลาด 50% 2 เทิร์น",mp:25,cd:4,e:{blind:[2,.5]}},{n:"เรียนดีขึ้นเรื่อยๆ",d:"ดาเมจ +10% สะสมในไฟต์นี้",mp:20,cd:2,e:{stackDmg:.1}}]},
 "พร้อม สุขกิจบำรุง":{pa:{n:"จาก นตท. สู่ นพท.",d:"ดาเมจทุกท่า +10% และรับดาเมจ −5%",dmgUp:.1,inMul:.95},ul:{n:"ฝึกโหด",d:"ดาเมจ 30 + Military×2",dmg:[30,2,2]},qk:{n:"ฝึกโหดนะคนนี้",d:"ใช้โจมตีหนัก/สกิล เสีย HP 3",cost:3},
  sk:[{n:"ฝึกโหด",d:"เสีย 8 HP ได้ Mana +40 และ Ult +25",mp:0,cd:3,e:{selfDmg:8,mana:40,ult:25}},{n:"นตท.",d:"โจมตี 10+Military×2.5 และ 30% ทำให้มึน",mp:30,cd:3,e:{dmg:[10,2,2.5],stunChance:.3}}]},
 "ภูมิพัฒน์ จิตการค้า":{pa:{n:"คนขาวแห่ง 49",d:"หลบ 10% และ Ult +2 ทุกแอ็กชัน (ขยัน)",dodge:.1,enGain:2},ul:{n:"แสงขาวแห่ง 49",d:"ดาเมจ 26 และฟื้น HP 12",dmg:[26],heal:12},qk:{n:"ไม่รู้ทำงานดีไหม",d:"Workskill −0.5",down:{4:-.5}},
  sk:[{n:"ออร่าคนขาว",d:"ศัตรูพลาด 40% 2 เทิร์น",mp:25,cd:4,e:{blind:[2,.4]}},{n:"เรียนเก่ง ขยัน",d:"ฟื้น HP 12 และ Mana +20",mp:15,cd:3,e:{heal:12,mana:20}}]},
 "ภูมิ แสงทอง":{pa:{n:"ขยันจัด",d:"Ult +5 ทุกแอ็กชัน",enGain:5},ul:{n:"ตู้งานมาก",d:"ฟื้น HP 25% และโจมตี 2 ครั้ง ครั้งละ 12",healPct:.25,hits:[2,12]},qk:{n:"ติดมึนเวลาถูกเร่ง",d:"HP ต่ำกว่าครึ่ง 20% โจมตีพลาด",missLow:.2},
  sk:[{n:"ขยันจัด",d:"ฟื้น HP 10 และ Mana +30",mp:0,cd:3,e:{heal:10,mana:30}},{n:"ตู้งานมาก",d:"โจมตี 12+Workskill×2",mp:30,cd:2,e:{dmg:[12,4,2]}}]},
 "รุ่งรดิศ บุญพงษ์":{pa:{n:"เคนโป · จมูกโด่ง",d:"โจมตีเร็ว (จมูกโด่งทิ่ม) ตี 2 ครั้ง ครั้งละ 60% ครั้งแรกทะลุโล่",double:1,nosePierce:1},ul:{n:"หมัดเคนโป",d:"โจมตี 5 ครั้ง ครั้งละ 10",hits:[5,10]},qk:{n:"ติดแอ๊ค เวรเยิน",d:"10% มัวแอ๊คท่า เสียเทิร์น",skip:.1},
  sk:[{n:"คอมโบเคนโป",d:"โจมตี 3 ครั้ง ครั้งละ 9",mp:30,cd:3,e:{hits:[3,9]}},{n:"ท่าสวนกลับ",d:"สะท้อน 50% ของดาเมจครั้งถัดไป + โล่ 30%",mp:20,cd:3,e:{counter:.5,shield:.3}}]},
 "วิศเวศ ตรีวิกรม":{pa:{n:"ผู้ริเริ่มสิ่งใหม่ๆ",d:"เริ่มทุกไฟต์ด้วย Ult +20",fightEn:20},ul:{n:"ไอเดียใหม่",d:"ดาเมจ 22 คูลดาวน์ศัตรู +2 แล้วใช้สกิลสุ่มจากเพื่อนทั้งรุ่น",dmg:[22],cdEnemy:2,randSkill:1},qk:{n:"ติดเบียวทหาร",d:"20% เปลี่ยนเป็นโจมตีหนัก (ถ้าพร้อม)",toHeavy:.2},
  sk:[{n:"ความคิดสร้างสรรค์",d:"ดาเมจ 8 และคูลดาวน์ศัตรู +2",mp:25,cd:4,e:{dmg:[8],cdEnemy:2}},{n:"เบียวทหาร",d:"Military +1 ในไฟต์นี้ และ Ult +15",mp:20,cd:4,e:{statBuff:[2,1],ult:15}}]},
 "อิทธิพัทธ์ ธีราวัฒนานนท์":{pa:{n:"เป็นงานเป็นการ",d:"โล่ทุกชนิดแข็งขึ้น +20%",shieldUp:.2},ul:{n:"จริงจังแล้วนะ",d:"ดาเมจ 30 แล้วตั้งการ์ด",dmg:[30],guard:1},qk:{n:"ขี้เล่น",d:"10% โจมตีพลาด",miss:.1},
  sk:[{n:"เป็นงานเป็นการ",d:"โล่ 80% และ Mana +20",mp:0,cd:3,e:{shield:.8,mana:20}},{n:"ขี้เล่น",d:"ศัตรูสับสน 2 เทิร์น",mp:30,cd:4,e:{conf:2}}]},
 "ภูดิศ แก้วภักดี":{pa:{n:"ประสานงานเก่ง",d:"ตัวสำรองได้ Ult +2 ทุกแอ็กชัน และเมื่อ K.O. ส่ง Ult +30 ให้คนถัดไป",benchEn:2,onDeathEn:30},ul:{n:"ประสานงาน",d:"ฟื้น HP 25 ทั้งทีมฟื้น 10% และรีเซ็ตคูลดาวน์",heal:25,healTeam:.1,resetCd:1},qk:{n:"ไม่ทราบ",d:"จุดอ่อนลับ: 8% ต่อเทิร์นเสีย Mana 20",mystery:[.08,20]},
  sk:[{n:"ประสานงาน",d:"ตัวสำรองทุกคน Ult +30 และฟื้น 10%",mp:25,cd:4,e:{benchUlt:30,benchHeal:.1}},{n:"คุยด้วยง่าย",d:"ล้างสถานะและฟื้น HP 15",mp:20,cd:3,e:{cleanse:1,heal:15}}]},
 "หฤษฎ์ คงคาหลวง":{pa:{n:"ปั่นหัว",d:"15% ทำให้ดาเมจที่ได้รับเหลือครึ่ง",halfIn:.15},ul:{n:"โม้ใหญ่",d:"ดาเมจ 20 และศัตรูเสีย Ult 50",dmg:[20],drain:50},qk:{n:"ขี้โม้",d:"15% ดาเมจที่ทำเหลือครึ่ง",bluff:.15},
  sk:[{n:"คุยเล่นเก่ง",d:"ศัตรู Mana −35",mp:15,cd:3,e:{manaEnemy:35}},{n:"โม้ใหญ่",d:"ดาเมจ 6 และการโจมตีถัดไปของศัตรูเหลือครึ่ง",mp:20,cd:3,e:{atkDown:.5,dmg:[6]}}]},
};
const rgFx=p=>RGFX[p.name]||fxOf(p);
/* ================= ROGUELITE MODE ================= */
const RG_SK={
 "ภารุจ ตั้งเทียนทอง":[{n:"ว่ายหลบ",d:"หลบการโจมตีครั้งถัดไป",mp:20,cd:3,e:{dodgeNext:1}},{n:"ตีหน้ามึน",d:"ศัตรูสับสน 2 เทิร์น",mp:30,cd:4,e:{conf:2}}],
 "ศิวัจน์ วัฒนะศรีพงษ์":[{n:"ติวให้เพื่อน",d:"ฟื้น HP 15% ทั้งทีม",mp:30,cd:4,e:{healTeam:.15}},{n:"คุยง่าย",d:"Mana +30 และโล่ 40%",mp:0,cd:3,e:{mana:30,shield:.4}}],
 "สิรภพ อัฒพันธ์":[{n:"การ์ด",d:"โล่ 60% และ Mana +25",mp:0,cd:2,e:{shield:.6,mana:25}},{n:"ทำงานด้วยง่าย",d:"ฟื้น HP 15",mp:20,cd:3,e:{heal:15}}],
 "คุณานนท์ เริงทรง":[{n:"อยู่เป็น",d:"โล่ 60% และ Mana +25",mp:0,cd:2,e:{shield:.6,mana:25}},{n:"ทำงานดี",d:"โจมตี 10+Workskill×2 และ Ult +20",mp:25,cd:3,e:{dmg:[10,4,2],ult:20}}],
 "ปวีร์ วิลาศชัยเจริญ":[{n:"หัวกะทิ",d:"โจมตี 8+Academic×3 ทะลุโล่",mp:35,cd:3,e:{dmg:[8,0,3],pierce:1}},{n:"เป็นกลาง",d:"ไม่รับดาเมจจนถึงเทิร์นถัดไป",mp:25,cd:4,e:{invuln:1}}],
 "ยศกร ชวรัตนานันท์":[{n:"การ์ด",d:"โล่ 60% และ Mana +25",mp:0,cd:2,e:{shield:.6,mana:25}},{n:"สู้ตามสเตต",d:"โจมตี 12+Muscle×2",mp:25,cd:2,e:{dmg:[12,1,2]}}],
 "จุฑาภัทร ดวงจินดา":[{n:"กระโดดตื่นเต้น",d:"โจมตี 2 ครั้ง ครั้งละ 9",mp:25,cd:2,e:{hits:[2,9]}},{n:"ศิษย์นอเวร",d:"ครั้งถัดไปคริติคอลแน่นอน และ Mana +15",mp:10,cd:3,e:{critNext:1,mana:15}}],
 "พีรณัฐ เดชสุทธาชีพ":[{n:"ทหารตัวจริง",d:"ดาเมจ 8 และศัตรูมึน 1 เทิร์น",mp:35,cd:4,e:{dmg:[8],stun:1}},{n:"บุกทะลวง",d:"ดาเมจ 14 + เลือดออก 4×3 เทิร์น",mp:30,cd:3,e:{dmg:[14],bleed:[3,4]}}],
 "พีรภาพ เข็มทอง":[{n:"เก่งจัด",d:"โจมตี 10+Academic×3",mp:35,cd:3,e:{dmg:[10,0,3]}},{n:"บ่นเยอะ",d:"ศัตรู Mana −30 และ Ult −15",mp:20,cd:3,e:{manaEnemy:30,ultEnemy:15}}],
 "ปณิกต์ เกียรติยุทธชาติ":[{n:"ทำงานเยอะ",d:"Mana +40",mp:0,cd:3,e:{mana:40}},{n:"รู้งาน",d:"ดาเมจ 12 และรีเซ็ตคูลดาวน์โจมตีหนัก",mp:25,cd:3,e:{dmg:[12],resetHeavy:1}}],
 "พรหมพิริยะ อัครเศรษฐโชติ":[{n:"วีนแตก",d:"ดาเมจ +30% 3 เทิร์น แต่รับดาเมจ +15%",mp:20,cd:4,e:{buff:[.3,3],vuln:[.15,3]}},{n:"เรียนเก่ง",d:"โจมตี 10+Academic×2.5",mp:30,cd:2,e:{dmg:[10,0,2.5]}}],
 "กัญจน์ กลินวิทยา":[{n:"ทำงานเก่ง",d:"โจมตี 10+Workskill×2.5",mp:30,cd:2,e:{dmg:[10,4,2.5]}},{n:"แล้วแต่อารมณ์",d:"สุ่ม: ดาเมจ 25 / ฟื้น 20 / Mana +40 / มึนตัวเอง",mp:15,cd:3,e:{random:1}}],
 "ฐิรกร เณรยอด":[{n:"คุยง่าย",d:"ฟื้น HP 20",mp:25,cd:3,e:{heal:20}},{n:"การ์ดแน่น",d:"โล่ 60% + ฟื้น 3 HP/เทิร์น 3 เทิร์น",mp:15,cd:3,e:{shield:.6,regenT:[3,3]}}],
 "โชติพัฒน์ ศยามพรรณราย":[{n:"ตามใจตัวเอง",d:"ดาเมจ 14 ทะลุโล่",mp:30,cd:3,e:{dmg:[14],pierce:1}},{n:"เรียนเก่ง",d:"คริติคอล +30% 3 เทิร์น",mp:20,cd:4,e:{critBuff:[.3,3]}}],
 "ณดณ บุญบุตตะ":[{n:"หล่อจนตาพร่า",d:"ศัตรูพลาด 50% 2 เทิร์น",mp:25,cd:4,e:{blind:[2,.5]}},{n:"ดีขึ้นเรื่อยๆ",d:"ดาเมจ +10% สะสมในไฟต์นี้",mp:20,cd:2,e:{stackDmg:.1}}],
 "พร้อม สุขกิจบำรุง":[{n:"ฝึกโหด",d:"เสีย 8 HP ได้ Mana +40 และ Ult +25",mp:0,cd:3,e:{selfDmg:8,mana:40,ult:25}},{n:"นตท.",d:"โจมตี 10+Military×2.5 และ 30% ทำให้มึน",mp:30,cd:3,e:{dmg:[10,2,2.5],stunChance:.3}}],
 "ภูมิพัฒน์ จิตการค้า":[{n:"ออร่าคนขาว",d:"ศัตรูพลาด 40% 2 เทิร์น",mp:25,cd:4,e:{blind:[2,.4]}},{n:"ขยันเรียน",d:"ฟื้น HP 12 และ Mana +20",mp:15,cd:3,e:{heal:12,mana:20}}],
 "ภูมิ แสงทอง":[{n:"ขยันจัด",d:"ฟื้น HP 10 และ Mana +30",mp:0,cd:3,e:{heal:10,mana:30}},{n:"รู้งาน",d:"โจมตี 12+Workskill×2",mp:30,cd:2,e:{dmg:[12,4,2]}}],
 "รุ่งรดิศ บุญพงษ์":[{n:"คอมโบเคนโป",d:"โจมตี 3 ครั้ง ครั้งละ 9",mp:30,cd:3,e:{hits:[3,9]}},{n:"ท่าสวนกลับ",d:"สะท้อน 50% ของดาเมจครั้งถัดไป + โล่ 30%",mp:20,cd:3,e:{counter:.5,shield:.3}}],
 "วิศเวศ ตรีวิกรม":[{n:"ไอเดียใหม่",d:"ดาเมจ 8 และคูลดาวน์ศัตรู +2",mp:25,cd:4,e:{dmg:[8],cdEnemy:2}},{n:"เบียวทหาร",d:"Military +1 ในไฟต์นี้ และ Ult +15",mp:20,cd:4,e:{statBuff:[2,1],ult:15}}],
 "อิทธิพัทธ์ ธีราวัฒนานนท์":[{n:"เป็นงานเป็นการ",d:"โล่ 80% และ Mana +20",mp:0,cd:3,e:{shield:.8,mana:20}},{n:"ขี้เล่น",d:"ศัตรูสับสน 2 เทิร์น",mp:30,cd:4,e:{conf:2}}],
 "ภูดิศ แก้วภักดี":[{n:"ประสานงาน",d:"ตัวสำรองทุกคน Ult +30 และฟื้น 10%",mp:25,cd:4,e:{benchUlt:30,benchHeal:.1}},{n:"คุยด้วยง่าย",d:"ล้างสถานะและฟื้น HP 15",mp:20,cd:3,e:{cleanse:1,heal:15}}],
 "หฤษฎ์ คงคาหลวง":[{n:"คุยเล่นเก่ง",d:"ศัตรู Mana −35",mp:15,cd:3,e:{manaEnemy:35}},{n:"โม้ใหญ่",d:"ดาเมจ 6 และการโจมตีถัดไปของศัตรูเหลือครึ่ง",mp:20,cd:3,e:{atkDown:.5,dmg:[6]}}],
};
const RG_SK2={
 "ภารุจ ตั้งเทียนทอง":[{n:"ว่ายหนีงาน",d:"หลบการโจมตีครั้งถัดไป และฟื้น 3 HP/เทิร์น 3 เทิร์น",mp:15,cd:3,e:{dodgeNext:1,regenT:[3,3]}},{n:"โม้ในสิ่งที่ไม่ควร",d:"ศัตรูสับสน 2 เทิร์น และ Mana −15",mp:25,cd:4,e:{conf:2,manaEnemy:15}}],
 "ศิวัจน์ วัฒนะศรีพงษ์":[{n:"เมียโทรมา",d:"ฟื้น 20% และ Mana +20",mp:20,cd:3,e:{healPct:.2,mana:20}},{n:"ติวให้เพื่อน",d:"ทั้งทีม Academic +1 3 เทิร์น และฟื้น 8%",mp:30,cd:4,e:{teamStat:[0,1,3],healTeam:.08}}],
 "สิรภพ อัฒพันธ์":[{n:"ไม่ทิ้งเพื่อน",d:"ฟื้นเพื่อนที่ HP น้อยสุด 25%",mp:25,cd:3,e:{healLow:.25}},{n:"ช่วยงาน",d:"ทั้งทีมโล่ 30% และ Mana +15",mp:20,cd:4,e:{teamShield:.3,mana:15}}],
 "คุณานนท์ เริงทรง":[{n:"อยู่เป็น",d:"ไม่รับดาเมจ 1 เทิร์น และ Mana +20",mp:25,cd:4,e:{invuln:1,mana:20}},{n:"ทำงานดี",d:"โจมตี 10+Workskill×2.5 และ Ult +15",mp:25,cd:3,e:{dmg:[10,4,2.5],ult:15}}],
 "ปวีร์ วิลาศชัยเจริญ":[{n:"หัวกะทิ",d:"โจมตี 8+Academic×3 ทะลุโล่",mp:35,cd:3,e:{dmg:[8,0,3],pierce:1}},{n:"ตัดสินอย่างเป็นกลาง",d:"ขโมยบัฟศัตรู และศัตรูรับดาเมจ +20% 2 เทิร์น",mp:25,cd:4,e:{stealBuff:1,vulnE:[.2,2]}}],
 "ยศกร ชวรัตนานันท์":[{n:"เรียกแก๊ง",d:"เพื่อนรุมช่วย คนละ 9",mp:30,cd:3,e:{teamHits:9}},{n:"เป็นได้แค่พี่น้อง",d:"ทั้งทีมฟื้น 3 HP/เทิร์น 3 เทิร์น และโล่ 40%",mp:20,cd:4,e:{teamRegen:[3,3],shield:.4}}],
 "จุฑาภัทร ดวงจินดา":[{n:"กระโดดตื่นเต้น",d:"โจมตี 3 ครั้ง ครั้งละ 7",mp:25,cd:2,e:{hits:[3,7]}},{n:"ศิษย์นอเวร",d:"ครั้งถัดไปคริติคอลแน่นอน และหลบครั้งถัดไป",mp:20,cd:4,e:{critNext:1,dodgeNext:1}}],
 "พีรณัฐ เดชสุทธาชีพ":[{n:"นอนเยอะ",d:"ฟื้น 25% แต่ศัตรูได้ Ult +10",mp:15,cd:4,e:{healPct:.25,ultEnemy:-10}},{n:"แบบอย่างทหาร",d:"ดาเมจ 12+Military×2 และศัตรูมึน 40%",mp:30,cd:3,e:{dmg:[12,2,2],stunChance:.4}}],
 "พีรภาพ เข็มทอง":[{n:"จำทุกท่า",d:"ก๊อปท่าล่าสุดของศัตรู",mp:30,cd:3,e:{copy:1}},{n:"หัวหน้าหมวด 105",d:"ทั้งทีม Military +1 3 เทิร์น และดาเมจ +20% 2 เทิร์น",mp:30,cd:4,e:{teamStat:[2,1,3],buff:[.2,2]}}],
 "ปณิกต์ เกียรติยุทธชาติ":[{n:"โอทีข้ามคืน",d:"ดาเมจสะสม +10% (ถาวรในแมตช์) และ Mana +10",mp:20,cd:2,e:{stackDmg:.1,mana:10}},{n:"งานหนักเริ่มสึม",d:"ดาเมจ 22 แต่เสีย 8 HP",mp:20,cd:2,e:{dmg:[22],selfDmg:8}}],
 "พรหมพิริยะ อัครเศรษฐโชติ":[{n:"วีนแตก",d:"ยิ่ง HP น้อยยิ่งแรง ดาเมจ 10 + สูงสุด 30",mp:25,cd:2,e:{dmg:[10],rage:30}},{n:"กระทืบเท้า",d:"ศัตรูโจมตีอ่อนลงครึ่งหนึ่ง และมึน 30%",mp:25,cd:4,e:{atkDown:.5,stunChance:.3}}],
 "กัญจน์ กลินวิทยา":[{n:"แล้วแต่อารมณ์",d:"สุ่มดาเมจ 5–35",mp:20,cd:2,e:{rand:[5,35]}},{n:"อารมณ์เสีย",d:"ศัตรูดาเมจ −25% 2 เทิร์น และสับสน 1 เทิร์น",mp:30,cd:4,e:{weakE:[.75,2],conf:1}}],
 "ฐิรกร เณรยอด":[{n:"ไกล่เกลี่ย",d:"ทั้งทีมล้างสถานะ และกันสถานะ 2 เทิร์น",mp:30,cd:4,e:{teamCleanse:2}},{n:"สันติภาพ",d:"ศัตรูดาเมจ −20% 3 เทิร์น และฟื้น 10%",mp:20,cd:3,e:{weakE:[.8,3],healPct:.1}}],
 "โชติพัฒน์ ศยามพรรณราย":[{n:"ขอแบบนี้",d:"จ่าย 5 เหรียญ: โล่ 70% ฟื้น 20",mp:10,cd:3,e:{pay:[5,.7,20]}},{n:"บัตรพ่อ",d:"ดาเมจ 4 ต่อทุก 10 เหรียญ (สูงสุด 32)",mp:25,cd:3,e:{coinDmg:[4,32]}}],
 "ณดณ บุญบุตตะ":[{n:"หล่อจนตาพร่า",d:"ศัตรูตาพร่า 2 เทิร์น (พลาด 50%)",mp:25,cd:3,e:{blind:[2,.5]}},{n:"เซลฟี่",d:"ฟื้น 15 และคริติคอล +30% 3 เทิร์น",mp:20,cd:3,e:{heal:15,critBuff:[.3,3]}}],
 "พร้อม สุขกิจบำรุง":[{n:"ฝึกโหด",d:"ดาเมจ 12+Muscle×2.5 และเลือดออก 4×2 เทิร์น",mp:30,cd:3,e:{dmg:[12,1,2.5],bleed:[2,4]}},{n:"จาก นตท. สู่ นพท.",d:"ทั้งทีม Muscle +1 3 เทิร์น และล้างสถานะตัวเอง",mp:25,cd:4,e:{teamStat:[1,1,3],cleanse:1}}],
 "ภูมิพัฒน์ จิตการค้า":[{n:"ออร่าคนขาว",d:"ทั้งทีมฟื้น 12% และล้างสถานะตัวเอง",mp:30,cd:3,e:{healTeam:.12,cleanse:1}},{n:"แสงแห่ง 49",d:"ศัตรูตาพร่า 2 เทิร์น (พลาด 40%) และดาเมจ 10",mp:25,cd:3,e:{blind:[2,.4],dmg:[10]}}],
 "ภูมิ แสงทอง":[{n:"งานเข้า",d:"รีเซ็ตคูลดาวน์ทั้งหมด แต่เสีย 6 HP",mp:25,cd:4,e:{resetCd:1,selfDmg:6}},{n:"กาแฟดำ",d:"Mana +15/เทิร์น 3 เทิร์น และ Workskill +1",mp:15,cd:4,e:{mpRegen:[3,15],statBuff:[4,1]}}],
 "รุ่งรดิศ บุญพงษ์":[{n:"ท่าสวนกลับ",d:"ตั้งท่าสวน 60% ของดาเมจที่โดน",mp:20,cd:3,e:{counter:.6}},{n:"หมัดเคนโป",d:"โจมตี 4 ครั้ง ครั้งละ 6",mp:30,cd:3,e:{hits:[4,6]}}],
 "วิศเวศ ตรีวิกรม":[{n:"ริเริ่มสิ่งใหม่",d:"สุ่มใช้ท่าของใครก็ได้ในรุ่น",mp:20,cd:2,e:{randSkill:1}},{n:"เบียวทหาร",d:"Military +2 และดาเมจ +25% 3 เทิร์น",mp:25,cd:4,e:{statBuff:[2,2],buff:[.25,3]}}],
 "อิทธิพัทธ์ ธีราวัฒนานนท์":[{n:"เป็นงานเป็นการ",d:"โล่ 80% และ Mana +20",mp:0,cd:3,e:{shield:.8,mana:20}},{n:"ขี้เล่น",d:"ดาเมจ 12 และศัตรูข้ามเทิร์น 40%",mp:25,cd:3,e:{dmg:[12],skipChance:.4}}],
 "ภูดิศ แก้วภักดี":[{n:"ประสานงาน",d:"ทั้งทีม Social +1 3 เทิร์น และ Mana +20",mp:20,cd:4,e:{teamStat:[3,1,3],mana:20}},{n:"ส่งไม้ต่อ",d:"ตัวสำรองฟื้น 20% และ Ult +25",mp:25,cd:3,e:{benchHeal:.2,benchUlt:25}}],
 "หฤษฎ์ คงคาหลวง":[{n:"โม้จนเชื่อ",d:"ดาเมจ 6 และการโจมตีถัดไปของศัตรูเหลือครึ่ง",mp:20,cd:3,e:{dmg:[6],atkDown:.5}},{n:"คุยเล่น",d:"ขโมย Mana ศัตรู 25",mp:15,cd:3,e:{mpSteal:25}}],
 "กันตพิชญ์ ศุภนุกูลสมัย":[{n:"กินเยอะ",d:"ฟื้น 25% และโล่ 30%",mp:20,cd:4,e:{healPct:.25,shield:.3}},{n:"ดีดเบส",d:"ดาเมจ 8+Workskill×2.5 และศัตรูสับสน 1 เทิร์น",mp:30,cd:3,e:{dmg:[8,4,2.5],conf:1}}],
 "พชร เพชรโชติ":[{n:"ไม่ได้ยินเสียง",d:"หลบการโจมตีครั้งถัดไป และคริติคอลครั้งถัดไป",mp:20,cd:3,e:{dodgeNext:1,critNext:1}},{n:"ดูดพลังเงา",d:"ดาเมจ 10+Academic×2 ดูดเลือด 50%",mp:30,cd:3,e:{dmg:[10,0,2],lifesteal:.5}}],
 "บูรพา อาชากุลวาณิช":[{n:"ถือระเบิด",d:"ดาเมจ 30 แต่เสีย 10 HP",mp:30,cd:3,e:{dmg:[30],selfDmg:10}},{n:"ประวัติศาสตร์ซ้ำรอย",d:"ก๊อปท่าล่าสุดของศัตรู",mp:25,cd:3,e:{copy:1}}],
 "ภูชิสส์กานต์ ปานพรม":[{n:"สวดภาวนา",d:"ฟื้น 18% และล้างสถานะ",mp:20,cd:3,e:{healPct:.18,cleanse:1}},{n:"พรคุ้มครอง",d:"ทั้งทีมโล่ 35% และกันสถานะ 1 เทิร์น",mp:30,cd:4,e:{teamShield:.35,teamCleanse:1}}],
 "ปรินทร์ นวลศิริ":[{n:"Quick Load",d:"ย้อนดาเมจที่โดนครั้งล่าสุด (ฟื้นสูงสุด 30)",mp:25,cd:3,e:{undo:30}},{n:"เขียนโค้ดบั๊ก",d:"คูลดาวน์ศัตรู +1 และ Mana −20",mp:25,cd:4,e:{cdEnemy:1,manaEnemy:20}}],
 "ภาสวุฒิ ณ นคร":[{n:"เลี้ยงหลบ",d:"หลบครั้งถัดไป และ Mana +20",mp:10,cd:3,e:{dodgeNext:1,mana:20}},{n:"ยิงจุดโทษ",d:"ดาเมจ 12+Muscle×2.5 ถ้าศัตรู HP ต่ำกว่า 35% ×2",mp:30,cd:3,e:{dmg:[12,1,2.5],execDbl:.35}}],
 "สิริกร ปิติเจริญกุล":[{n:"Ctrl+Z",d:"ย้อนดาเมจที่โดนครั้งล่าสุด (ฟื้นสูงสุด 25)",mp:20,cd:3,e:{undo:25}},{n:"ไฟร์วอลล์",d:"ไม่รับดาเมจ 1 เทิร์น",mp:30,cd:5,e:{invuln:1}}],
 "ปาลินธน์ โชคจินดาชัย":[{n:"เสี่ยงดวง",d:"40%: ดาเมจ 45 · 60%: โดนตัวเอง 10",mp:15,cd:2,e:{gamble:[.4,45,10]}},{n:"ซวยแต่รอด",d:"ตั้งท่าสวน 50% และฟื้น 10",mp:20,cd:3,e:{counter:.5,heal:10}}],
 "นันทวัชร์ บุญเฮง":[{n:"ชอบเถียง",d:"ศัตรูสับสน 2 เทิร์น และ Mana −20",mp:30,cd:4,e:{conf:2,manaEnemy:20}},{n:"ขอพูดคำสุดท้าย",d:"ตั้งท่าสวน 50% และ Mana +15",mp:15,cd:3,e:{counter:.5,mana:15}}],
 "ศตายุ ไพรจรุงสิทธิ์":[{n:"ทริปเชียงใหม่",d:"ทั้งทีมฟื้น 12% และ Mana +20",mp:25,cd:4,e:{healTeam:.12,mana:20}},{n:"กระเป๋ากับดัก",d:"ดาเมจ 10 + เลือดออก 5×3 เทิร์น",mp:25,cd:3,e:{dmg:[10],bleed:[3,5]}}],
 "บุญกัญจน์ อร่ามรุ่งโรจน์":[{n:"จั่วการ์ด",d:"สุ่ม: ดาเมจ 20 / ฟื้น 20 / Mana +40",mp:15,cd:2,e:{cardDraw:1}},{n:"Royal Flush",d:"25%: ดาเมจ 60 · 75%: โดนตัวเอง 8",mp:25,cd:3,e:{gamble:[.25,60,8]}}],
 "ปณิธิ โกวานิชย์":[{n:"ไปเลยลูกๆ!",d:"หนูรุม 3 ครั้ง ครั้งละ 6 + พิษ 4×3 เทิร์น",mp:30,cd:3,e:{hits:[3,6],poisonE:[3,4]}},{n:"ปากเหม็น",d:"ศัตรูดาเมจ −25% 2 เทิร์น และ Mana −15",mp:20,cd:3,e:{weakE:[.75,2],manaEnemy:15}}],
 "ธีระวิศว์ พันธ์มีเชาว์":[{n:"ร้องเพลง",d:"ทั้งทีมฟื้น 4 HP/เทิร์น 3 เทิร์น",mp:20,cd:3,e:{teamRegen:[3,4]}},{n:"ไมค์ทอง",d:"ทั้งทีม Social +1 3 เทิร์น และศัตรูสับสน 1 เทิร์น",mp:30,cd:4,e:{teamStat:[3,1,3],conf:1}}],
 "ปัณณธร ยุคันตพรพงษ์":[{n:"นีโม่!",d:"สุ่มใช้ท่าของใครก็ได้",mp:20,cd:2,e:{randSkill:1}},{n:"กลิตช์",d:"ไม่รับดาเมจ 1 เทิร์น และศัตรูสับสน 1 เทิร์น",mp:35,cd:5,e:{invuln:1,conf:1}}],
 "นที ศรีหิรัญพัลลภ":[{n:"จิ้มตูด",d:"ดาเมจ 12 · 40% ศัตรูสะดุ้งจนมึน · Mana +10",mp:25,cd:3,e:{dmg:[12],stunChance:.4,mana:10}},{n:"หิวข้าว",d:"ฟื้น 20%",mp:10,cd:4,e:{healPct:.2}}],
 "ณัฐพล อุทรักษ์":[{n:"เหน่อจนงง",d:"ศัตรูสับสน 2 เทิร์น",mp:25,cd:3,e:{conf:2}},{n:"ติวเข้ม",d:"Academic +1 และดาเมจ 8+Academic×2",mp:25,cd:3,e:{statBuff:[0,1],dmg:[8,0,2]}}],
 "กิตติธาดา โสมรรค":[{n:"บุกเดี่ยว",d:"ดาเมจ 14+Muscle×2 แต่เสีย 6 HP",mp:25,cd:2,e:{dmg:[14,1,2],selfDmg:6}},{n:"เตะบอลเก่ง",d:"โจมตี 2 ครั้ง ครั้งละ 12",mp:30,cd:3,e:{hits:[2,12]}}],
 "ดุลยวัต เสรีวัฒนา":[{n:"ปั่นงานก่อนเดดไลน์",d:"ดาเมจ 6 + 4 ต่อครั้งที่เคยใช้ท่านี้",mp:25,cd:2,e:{dmg:[6],hvStack:4}},{n:"โหมดโหมงาน",d:"Mana +20/เทิร์น 3 เทิร์น แต่เสีย 8 HP",mp:0,cd:4,e:{mpRegen:[3,20],selfDmg:8}}],
 "ศุภกฤต เนียมน้อม":[{n:"หัวเย็น",d:"ล้างสถานะ และโล่ 50%",mp:20,cd:3,e:{cleanse:1,shield:.5}},{n:"บ่นทีแรง",d:"ดาเมจ 18 และศัตรู Ult −20",mp:30,cd:3,e:{dmg:[18],ultEnemy:20}}],
 "สมิทธิ์ ปทุมสูติ":[{n:"แอบมองพี่กิ๊ฟ",d:"คริติคอล +40% 3 เทิร์น",mp:20,cd:4,e:{critBuff:[.4,3]}},{n:"สารภาพรัก",d:"ดาเมจ 10 + ยิ่ง HP น้อยยิ่งแรง (สูงสุด +30)",mp:30,cd:3,e:{dmg:[10],rage:30}}],
 "ทศธรรมรังสี รัตนเสถียร":[{n:"โครตขยัน",d:"ดาเมจ 10+Academic×2 และ Ult +15",mp:30,cd:3,e:{dmg:[10,0,2],ult:15}},{n:"โครตอดทน",d:"โล่ 60% และล้างสถานะ",mp:25,cd:4,e:{shield:.6,cleanse:1}}],
 "ขจรศักดิ์ ดาวเรือง":[{n:"หลับในคาบ",d:"ฟื้น 5 HP/เทิร์น 3 เทิร์น และโล่ 30%",mp:15,cd:3,e:{regenT:[3,5],shield:.3}},{n:"ตบวอลเลย์",d:"ดาเมจ 14+Muscle×2 และศัตรูมึน 30%",mp:30,cd:3,e:{dmg:[14,1,2],stunChance:.3}}],
 "รัญชน์ เทวาขลาอังกูร":[{n:"Focus Shot",d:"ครั้งถัดไปคริติคอลแน่นอน และ Mana +15",mp:15,cd:3,e:{critNext:1,mana:15}},{n:"ออกแพตช์",d:"ศัตรูดาเมจ −20% 2 เทิร์น และคูลดาวน์ศัตรู +1",mp:30,cd:4,e:{weakE:[.8,2],cdEnemy:1}}],
 "สรวิชญ์ เอื้อสุกิจวัฒนา":[{n:"ท็อปของรุ่น",d:"ดาเมจ 10+Academic×3 ทะลุโล่",mp:35,cd:3,e:{dmg:[10,0,3],pierce:1}},{n:"อารมณ์ร้อน",d:"ดาเมจ 12 + เลือดออก 4×3 เทิร์น (แผลไฟลวก)",mp:25,cd:3,e:{dmg:[12],bleed:[3,4]}}],
 "ธิติพงศ์ เสถียรสัมฤทธิ์":[{n:"แอดวอร์ดพร็อกโต",d:"ฟื้น 6 HP/เทิร์น 3 เทิร์น และโล่ 40%",mp:20,cd:4,e:{regenT:[3,6],shield:.4}},{n:"ถอดเฝือก",d:"ดาเมจ 10 + ยิ่ง HP น้อยยิ่งแรง (สูงสุด +35)",mp:30,cd:3,e:{dmg:[10],rage:35}}],
 "ภคณจิตต์ ทัศนประเสริฐ":[{n:"Let it Rip!",d:"โจมตี 3 ครั้ง ครั้งละ 8",mp:30,cd:3,e:{hits:[3,8]}},{n:"เบย์ทอง",d:"ดาเมจสะสม +10% (ถาวรในแมตช์) และคริติคอลครั้งถัดไป",mp:25,cd:4,e:{stackDmg:.1,critNext:1}}],
 "ชัยวัฒน์ แซ่ตั้ง":[{n:"ผ่าตัดฉุกเฉิน",d:"ฟื้นเพื่อนที่ HP น้อยสุด 30%",mp:30,cd:3,e:{healLow:.3}},{n:"หมอสั่งงดยา",d:"ดาเมจ 10 และศัตรูรับดาเมจ +20% 2 เทิร์น",mp:25,cd:3,e:{dmg:[10],vulnE:[.2,2]}}],
 "อัศวินทมิฬ พชร":[{n:"โซ่เงา",d:"ดาเมจ 10+Military×2 และศัตรูใบ้ 1 เทิร์น",mp:30,cd:3,e:{dmg:[10,2,2],silence:1}},{n:"ราตรีนิรันดร์",d:"ดูดเลือด: ดาเมจ 12+Academic×2 ดูด 50%",mp:35,cd:3,e:{dmg:[12,0,2],lifesteal:.5}}],
 "ชาวนา พชร":[{n:"เกี่ยวข้าว",d:"ดาเมจ 10+Muscle×2.5",mp:25,cd:2,e:{dmg:[10,1,2.5]}},{n:"เก็บเกี่ยว",d:"ทั้งทีมฟื้น 4 HP/เทิร์น 3 เทิร์น และโล่ 30%",mp:25,cd:4,e:{teamRegen:[3,4],shield:.3}}],
 "สายลับ กันตพิชญ์":[{n:"เขย่า ไม่คน",d:"หลบครั้งถัดไป และ Mana +20",mp:10,cd:3,e:{dodgeNext:1,mana:20}},{n:"Headshot",d:"ดาเมจ 16+Military×2 คริติคอลแน่นอน",mp:35,cd:4,e:{dmg:[16,2,2],critSure:1}}],
 "จอห์นนี่ เรือ":[{n:"แอบหลัง",d:"ดาเมจ 12 ถ้าศัตรู HP ต่ำกว่า 35% ×2 · คริติคอลครั้งถัดไป",mp:25,cd:3,e:{dmg:[12],execDbl:.35,critNext:1}},{n:"Jack of All Trades",d:"สุ่มใช้ท่าของใครก็ได้",mp:20,cd:2,e:{randSkill:1}}],
 "บูตัวจริง":[{n:"เห้ยยย!",d:"ดาเมจ 14 และศัตรูมึน 40%",mp:25,cd:3,e:{dmg:[14],stunChance:.4}},{n:"ตกใจวิ่งหนี",d:"หลบครั้งถัดไป และฟื้น 12",mp:15,cd:3,e:{dodgeNext:1,heal:12}}],
 "The special 21 ภารุจ":[{n:"The Force",d:"ขโมยบัฟศัตรู และดาเมจ 10",mp:25,cd:3,e:{stealBuff:1,dmg:[10]}},{n:"สายฟ้าลูกโซ่",d:"โจมตี 4 ครั้ง ครั้งละ 6",mp:30,cd:3,e:{hits:[4,6]}}],
 "LGTV ปาลิน":[{n:"จุ๊บ 🫦",d:"ดาเมจ 10 ดูดเลือด 50%",mp:25,cd:2,e:{dmg:[10],lifesteal:.5}},{n:"พายุกลีบกุหลาบ",d:"ศัตรูตาพร่า 2 เทิร์น (พลาด 40%) และ Mana −15",mp:25,cd:3,e:{blind:[2,.4],manaEnemy:15}}],
 "#51":[{n:"I see you",d:"ขโมยบัฟศัตรู และศัตรูมึน 30%",mp:25,cd:3,e:{stealBuff:1,stunChance:.3}},{n:"Skin Swap",d:"ก๊อปท่าล่าสุดของศัตรู",mp:25,cd:3,e:{copy:1}}]
};
const rgSkOf=p=>RG_SK2[p.name]||(RGFX[p.name]&&RGFX[p.name].sk)||RG_SK[p.name]||[{n:"การ์ด",d:"โล่ 60% และ Mana +25",mp:0,cd:2,e:{shield:.6,mana:25}},{n:"โจมตีพิเศษ",d:"ดาเมจ 18",mp:30,cd:3,e:{dmg:[18]}}];
const RG_IT={
 regen:{n:"นอเวรของหมวกดำ",ic:"🎩",t:1,d:"ฟื้น HP 3 ทุกเทิร์น"},
 pnote:{n:"Progress note",ic:"📝",t:1,d:"Muscle +0.5"},
 salt:{n:"เกลือแร่",ic:"🧃",t:1,d:"Mana +5 ต่อเทิร์น"},
 lect:{n:"สมุดเลคเชอร์",ic:"📓",t:1,d:"คริติคอล +10%"},
 shoe:{n:"รองเท้าวิ่ง 2.4",ic:"👟",t:1,d:"หลบ +8%"},
 mama:{n:"มาม่าคัพตอนตีสาม",ic:"🍜",t:1,d:"Max HP +15"},
 honor:{n:"ใบเกียรติศักดิ์",ic:"📜",t:2,d:"ดาเมจโจมตี +15%"},
 vest:{n:"เสื้อเกราะซ้อมยิง",ic:"🛡️",t:2,d:"รับดาเมจ −10%"},
 sheet:{n:"ชีทสรุปรุ่นพี่",ic:"📚",t:2,d:"โจมตีหนัก Mana −10 คูลดาวน์ −1"},
 bank:{n:"พาวเวอร์แบงก์",ic:"🔋",t:2,d:"Ult ชาร์จเร็วขึ้น 25%"},
 anticc:{n:"ยาแก้มึน",ic:"💊",t:2,d:"กันมึน/สับสน/ตาพร่า"},
 phone:{n:"หูฟังตัดเสียง",ic:"🎧",t:2,d:"สลับเข้าสนามไม่เสียเทิร์น (1 ครั้ง/ไฟต์)"},
 last:{n:"Last Stand",ic:"🔥",t:3,d:"HP เหลือ 0 ครั้งแรก ฟื้น 50% (1 ครั้ง/ตัว)"},
 cert:{n:"ใบประกาศเกียรตินิยม",ic:"🏅",t:3,d:"อัลติใช้ได้เมื่อ Ult 80"},
 cap:{n:"หมวกปริญญา",ic:"🎓",t:3,d:"ทุกค่าพลัง +0.3"},
 steth:{n:"หูฟังแพทย์",ic:"🩺",t:1,d:"การฟื้น HP ที่ได้รับ +20%"},
 thaitea:{n:"ชาไทยเย็น",ic:"🥤",t:1,d:"Mana +3 ทุกเทิร์น"},
 dutybag:{n:"กระเป๋าเวร",ic:"🎒",t:1,d:"เริ่มไฟต์ Mana +20"},
 bumper:{n:"ชุด PPE",ic:"🥽",t:1,d:"เริ่มไฟต์มีโล่ 30%"},
 alarm:{n:"แตรปลุกตีห้า",ic:"📯",t:1,d:"ทุก 3 เทิร์น Mana +20"},
 nametag:{n:"ป้ายชื่อใหม่",ic:"🏷️",t:1,d:"Max HP +10"},
 gloves:{n:"ถุงมือผ่าตัด",ic:"🧤",t:2,d:"โจมตีหนัก +20%"},
 dutywatch:{n:"นาฬิกาเวร",ic:"⌚",t:2,d:"สกิลที่ 2 (ช่อง ⑤) คูลดาวน์ −1"},
 helmet:{n:"หมวกเหล็ก",ic:"🪖",t:2,d:"การโจมตีแรกที่โดนในไฟต์ ดาเมจเหลือครึ่ง"},
 bandage:{n:"ผ้าก๊อซเปื้อนเลือด",ic:"🩸",t:2,d:"HP ต่ำกว่าครึ่ง ดาเมจ +20%"},
 ruler:{n:"ค้อนเคาะเข่า",ic:"🔨",t:2,d:"ทุกการโจมตีครั้งที่ 10 ดาเมจ ×2"},
 examcal:{n:"ปฏิทินสอบ",ic:"📅",t:2,d:"เทิร์นที่ 7 ของไฟต์ ศัตรูโดน 30 ดาเมจ"},
 medal:{n:"เหรียญกล้าหาญ",ic:"🎖️",t:3,d:"ดาเมจ +8% ต่อเพื่อนในทีมที่ K.O."},
 gown:{n:"เสื้อกาวน์ขาว",ic:"🥼",t:3,d:"ชาร์จ Ult เร็วขึ้น 25% และการ์ดฟื้นเพิ่ม 10%"},
 lizard:{n:"เครื่อง AED",ic:"💓",t:3,d:"ครั้งแรกที่ K.O. ฟื้น 50% (ครั้งเดียวต่อรัน)"},
 pstone:{n:"กาแฟห้าแก้ว",ic:"☕",t:3,d:"ใจสั่นแต่ตื่นตัว: Mana +10 ทุกเทิร์น แต่รับดาเมจ +10%"},
 tstamp:{n:"ตราประทับอาจารย์",ic:"🔏",t:3,d:"ตีโดนโล่ ดาเมจ ×2"},
};
const RG_CO={
 adren:{n:"Adrenaline",ic:"💉",t:1,d:"ฟื้น HP 35% ตัวที่เลือก",out:1},
 coffee:{n:"Coffee",ic:"☕",t:1,d:"Mana +50",out:1},
 rice:{n:"ข้าวพี่เล็ก",ic:"🍱",t:1,d:"ฟื้น HP 20% ทั้งทีม",out:1},
 boost:{n:"Booster pack",ic:"🃏",t:1,d:"Ult +40",out:1},
 yadom:{n:"ยาดม",ic:"✨",t:1,d:"ล้างมึน/สับสน/ตาพร่า/เลือดออก"},
 poy:{n:"โพยข้อสอบ",ic:"📄",t:2,d:"กันมึน/สับสน/เลือดออก 3 เทิร์น"},
 leave:{n:"ใบลา",ic:"📋",t:2,d:"ข้ามไฟต์ (ไม่ได้รางวัล ใช้กับบอสไม่ได้)"},
 retake:{n:"ข้อสอบซ่อม",ic:"📝",t:2,d:"ศัตรูเสีย 30 HP"},
 key:{n:"ชีทคีย์",ic:"🔑",t:2,d:"ครั้งถัดไปคริติคอลแน่นอน"},
 sign:{n:"ใบเซ็นชื่อแทนเพื่อน",ic:"✍️",t:2,d:"สลับตัวครั้งถัดไปไม่เสียเทิร์น"},
 opd:{n:"OPD procto",ic:"🏥",t:3,d:"ศัตรูข้ามเทิร์นถัดไป"},
 angel:{n:"การ์ดนางฟ้า",ic:"👼",t:3,d:"กันการโจมตี 1 ครั้งเต็มๆ"},
 redpen:{n:"ปากกาแดงอาจารย์",ic:"🖊️",t:3,d:"ศัตรูทุกค่าพลัง −0.5 ในไฟต์นี้"},
 milk:{n:"นมเปรี้ยว",ic:"🧃",t:1,d:"ฟื้น HP 15% และ Mana +20"},
 noodle:{n:"มาม่าเวรดึก",ic:"🍜",t:1,d:"ฟื้น HP 10 และ Ult +25"},
 plaster:{n:"พลาสเตอร์",ic:"🩹",t:1,d:"ล้างเลือดออก/เหม็น และฟื้น HP 10"},
 megaphone:{n:"โทรโข่งหมวด",ic:"📢",t:2,d:"ศัตรูสับสน 2 เทิร์น"},
 extinguisher:{n:"ถังดับเพลิง",ic:"🧯",t:2,d:"โล่ 80% และศัตรู Mana −20"},
 chalk:{n:"แก๊สน้ำตาฝึก",ic:"💨",t:2,d:"ศัตรูทุกคน (รวมตัวสำรอง) โดน 20 ดาเมจ"},
 giant:{n:"เวย์โปรตีน",ic:"🥛",t:2,d:"การโจมตีครั้งถัดไป ดาเมจ ×3"},
 weaken:{n:"ยาแก้แพ้ ง่วงนอน",ic:"💊",t:2,d:"แอบใส่น้ำศัตรู: ศัตรูดาเมจ −30% 3 เทิร์น"},
 randbox:{n:"พัสดุจากที่บ้าน",ic:"📦",t:2,d:"ได้ของใช้สุ่ม 3 ชิ้น",out:1},
 photo:{n:"ถ่ายรูปรุ่น",ic:"📸",t:3,d:"ทั้งทีม Ult +20"},
 fairy:{n:"รถพยาบาลฉุกเฉิน",ic:"🚑",t:3,d:"อยู่ในกระเป๋า: ถ้าโดน K.O. ฟื้นทันที 30% (ใช้เองอัตโนมัติ)"},
 copypot:{n:"ชีทถ่ายเอกสาร",ic:"📑",t:3,d:"ถ่ายสำเนา: สกิลถัดไปทำงาน 2 ครั้ง"},
 ticket:{n:"ตั๋วรีเทิร์น",ic:"🎟️",t:3,d:"ชุบชีวิตตัวที่ K.O. ด้วย HP 50%",out:1},
};
const RG_PRICE={it:[0,50,95,160],co:[0,25,45,80]};
const TIERN=['','⚪ Common','🔵 Rare','🟡 Legendary'];
let RS=null,RB=null;
const rgR=()=>(NET_RNG?NET_RNG():Math.random()),rgPick=a=>a[Math.floor(rgR()*a.length)],rgShuf=a=>a.slice().sort(()=>rgR()-.5);
const nm1=n=>n.split(' ')[0];
/* balanced stats: every character's total becomes 19 (avg 3.8) keeping their shape */
function rgBal(p,T=19){if(p&&p.bday&&p.s0){const r=rgBal0({s:p.s0},T);return r.map(v=>Math.round(v*BDAY.self*10)/10)}return rgBal0(p,T)} function rgBal0(p,T=19){let s=p.s.slice();for(let k=0;k<6;k++){const d=T-s.reduce((a,b)=>a+b,0);if(Math.abs(d)<.05)break;
  const room=s.map(v=>d>0?5-v:v-1.5),open=room.filter(r=>r>.01).length||1;s=s.map((v,i)=>room[i]>.01?Math.min(5,Math.max(1.5,v+d/open)):v)}
  return s.map(v=>Math.round(v*10)/10)}
function rgBest(){try{return JSON.parse(localStorage.getItem('rgBest')||'null')}catch(e){return null}}
function rgSaveBest(l,s,won){const b=rgBest();const sc=won?99:l*10+s;if(!b||sc>b.sc){try{localStorage.setItem('rgBest',JSON.stringify({l,s,won,sc}))}catch(e){}}}
function rgMember(i,hpPct=1,r){const p=RGP[i];r=r||p.rar||1;const s=rgBal(p,RAR_T[r]);const m={i,p,s,r,mods:[0,0,0,0,0],items:[],hpBonus:0,mp:50,ult:Math.min(100,rgFx(p).pa.startEn||0),dead:false,nextConf:false};
  m.hp=Math.round(rgMaxHp(m)*hpPct);return m}
function rgHas(m,id){return m.items.includes(id)}
function rgStat(m,i){let v=m.s[i]+m.mods[i];if(rgHas(m,'cap'))v+=.3;if(i===1&&rgHas(m,'pnote'))v+=.5;const w=rgFx(m.p).qk;if(w.down&&w.down[i])v+=w.down[i];const pu=rgFx(m.p).pa.up;if(pu&&pu[i])v+=pu[i];return Math.round(v*10)/10}
function rgMaxHp(m){return Math.round(38+(m.s[1]+m.mods[1])*4+(m.s[4]+m.mods[4])*2+(m.hpBonus||0)+(rgHas(m,'mama')?15:0)+(rgFx(m.p).qk.hpUp||0)+(rgHas(m,'nametag')?10:0))}
function rgAlive(){return RS.team.filter(m=>!m.dead)}
function rgClampHp(m){m.hp=Math.min(rgMaxHp(m),Math.max(0,m.hp))}
function rgShop(){return RS.rel<3?1:RS.rel<7?2:3}
/* ---------- UI helpers ---------- */
function rgHead(){const l=RS.layer;return `<div class="rg-head"><span>🗺️ ชั้น ${l}/3 · ด่าน ${Math.min(RS.step+1,7)}/7</span><span>🪙 ${RS.coins}</span><span>❤️ ป้าอร Lv.${rgShop()}</span></div>`}
function rgTeamMini(){return `<div class="rg-tm">${RS.team.map(m=>{const mx=rgMaxHp(m),pct=m.dead?0:m.hp/mx*100;return `<div class="rg-tmi ${m.dead?'dead':''}"><img src="${m.p.img}" alt=""><span>${RAR_IC[m.r||1]} ${esc(nm1(m.p.name))}</span><i><b class="${pct<25?'low':pct<50?'mid':''}" style="width:${pct}%"></b></i><small>${m.dead?'K.O.':m.hp+'/'+mx}</small></div>`}).join('')}</div>`}
function rgScreen(html,keep){const y=arBody.scrollTop;arBody.innerHTML=`<div class="ar-wrap">${html}</div>`;arBody.scrollTop=keep?y:0}
function rgWait(sel){return new Promise(res=>{arBody.querySelectorAll(sel).forEach(b=>b.onclick=()=>res(b.dataset.v))})}
async function rgInfo(title,text,btn='ไปต่อ'){rgScreen(`${rgHead()}<p class="rg-t">${title}</p><div class="rg-res">${text}</div><button class="ar-btn pri" data-v="1">${btn}</button>`);await rgWait('[data-v]')}
async function rgPickMember(title,filter=()=>true,cancel='ยกเลิก',note=m=>''){
  rgScreen(`${rgHead()}<p class="rg-t">${title}</p><div class="rg-pick">${RS.team.map((m,k)=>{const ok=filter(m);return `<button class="rg-pm" data-v="${k}" ${ok?'':'disabled'}><img src="${m.p.img}" alt=""><span><b>${RAR_IC[m.r||1]} ${esc(m.p.name)}</b><small>${m.dead?'K.O.':`HP ${m.hp}/${rgMaxHp(m)} · MP ${Math.round(m.mp)}`} · ไอเทม ${m.items.length}/3</small><small>${note(m)}</small></span></button>`}).join('')}</div>${cancel?`<button class="ar-btn" data-v="x" style="justify-content:center">${cancel}</button>`:''}`);
  const v=await rgWait('[data-v]');return v==='x'?null:RS.team[+v]}
async function rgGainItem(id){
  const it=RG_IT[id];const m=await rgPickMember(`ได้ไอเทม ${it.ic} ${it.n} (${TIERN[it.t]}) · ${it.d}<br><small>เลือกคนที่จะใส่ (สูงสุด 3 ชิ้น/คน)</small>`,m=>m.items.length<3,'เก็บเข้ากระเป๋าก่อน');
  if(m){m.items.push(id);if(id==='mama')m.hp+=15}else RS.stash.push(id)}
function rgGainCons(id){if(RS.bag.length>=8){RS.coins+=Math.round(RG_PRICE.co[RG_CO[id].t]/2);return `กระเป๋าเต็ม ขาย ${RG_CO[id].n} ได้เงินแทน`}RS.bag.push(id);return `ได้ ${RG_CO[id].ic} ${RG_CO[id].n}`}
function rgRandItem(maxT,minT=1){const pool=Object.keys(RG_IT).filter(k=>RG_IT[k].t<=maxT&&RG_IT[k].t>=minT);return rgPick(pool)}
function rgRandCons(maxT,minT=1){const pool=Object.keys(RG_CO).filter(k=>RG_CO[k].t<=maxT&&RG_CO[k].t>=minT);return rgPick(pool)}
/* ---------- start ---------- */
function rgStart(pick=[],view=null){
  arRound.textContent='🗺️ Roguelite';const vp=view!==null?RGP[view]:null;
  const info=vp?(()=>{const s=rgBal(vp),sk=rgSkOf(vp),f=rgFx(vp),m=rgMember(vp.i);return `<div class="info"><img src="${vp.img}" alt=""><div><div class="nm">${esc(vp.name)}</div>
    <div class="meta"><span class="chip cat">${CAT_N[vp.cat]||vp.cat}</span><span class="chip hpc">HP ${rgMaxHp(m)}</span><span class="chip">ค่าพลังปรับสมดุลแล้ว</span></div>
    <div class="sbars">${LABELS.map((l,i)=>{const g=grade(s[i]);return `<span class="l">${l}</span><span class="t"><i class="bg-${g}" style="width:${s[i]/5*100}%"></i></span><span class="v g-${g}">${g} ${s[i].toFixed(1)}${s[i]!==vp.s[i]?`<small class="dlt">${s[i]>vp.s[i]?'▲':'▼'}</small>`:''}</span>`}).join('')}</div></div>
    <div class="traits"><div class="trait"><span class="ti">③</span><span><b>${esc(sk[0].n)} · ${sk[0].mp} Mana</b>${esc(sk[0].d)}</span></div><div class="trait"><span class="ti">④</span><span><b>${esc(sk[1].n)} · ${sk[1].mp} Mana</b>${esc(sk[1].d)}</span></div>
    <div class="trait ul"><span class="ti">⚡</span><span><b>อัลติ · ${esc(f.ul.n)}</b>${esc(f.ul.d)}</span></div><div class="trait pa"><span class="ti">🔷</span><span><b>พาสซีฟ · ${esc(f.pa.n)}</b>${esc(f.pa.d)}</span></div><div class="trait qk"><span class="ti">⚠️</span><span><b>จุดอ่อน · ${esc(f.qk.n)}</b>${esc(f.qk.d)}</span></div></div>
    <button class="ar-btn ${pick.includes(vp.i)?'':'pri'} pick" id="rgPk" style="justify-content:center" >${pick.includes(vp.i)?'− เอาออก':(pick.length?'+ เลือกคนนี้แทน':'+ เลือกคนนี้')}</button></div>`})():`<div class="info empty">ในโหมดนี้ทุกคนถูกปรับค่าพลังรวมให้เท่ากัน (เฉลี่ย 3.8) ▲▼ คือที่เปลี่ยนจากของจริง · แตะรูปเพื่อดู</div>`;
  const b=rgBest();
  rgScreen(`<p class="ar-h">🗺️ Roguelite: เลือก 1 คนเริ่มต้น</p><p class="ar-sub">3 ชั้น · สู้ เจออีเวนต์ ช้อปร้านป้าอร ล้มบอส · ชวนเพื่อนเข้าทีมได้ถึง 5 คน${b?` · สถิติ: ${b.won?'🏆 ผ่านครบ':`ชั้น ${b.l} ด่าน ${b.s+1}`}`:''}</p>
    <div class="team" style="grid-template-columns:repeat(1,minmax(0,120px));justify-content:center">${[0].map(k=>{const i=pick[k];return i===undefined?`<div class="slot">${k+1}</div>`:`<button class="slot" data-i="${i}"><img src="${RGP[i].img}" alt=""><span class="k">${k+1}</span></button>`}).join('')}</div>
    ${info}${pkBar(1)}<div class="dr-grid" data-nolk>${PEOPLE.map(p=>`<button class="dr ${pick.includes(p.i)?'sel':''} ${view===p.i?'view':''}" data-i="${p.i}" ${pkAttrs(p,1)}><img src="${p.img}" alt="">${pkRoleC(p)}<span class="dr-n">${esc(pkN(p))}</span></button>`).join('')}</div>
    ${hardRow('rogue',RG_HARDSEL)}
    <div class="ar-row"><button class="ar-btn" id="rgRand" style="justify-content:center">🎲 สุ่ม</button><button class="ar-btn pri" id="rgGo" ${pick.length<1?'disabled':''}>เริ่มการเดินทาง${RG_HARDSEL?' · ระดับ '+(RG_HARDSEL+1):''}</button></div>`);
  arBody.querySelectorAll('[data-hd]').forEach(b=>b.onclick=()=>{RG_HARDSEL=+b.dataset.hd;try{localStorage.setItem('rgHardSel',RG_HARDSEL)}catch(e){}rgStart(pick,view)});
  arBody.querySelectorAll('.dr,.slot[data-i]').forEach(x=>x.onclick=()=>rgStart(pick,+x.dataset.i));pkWire(arBody);
  const pk=document.getElementById('rgPk');if(pk)pk.onclick=()=>{const k=pick.indexOf(view);if(k>=0)pick.splice(k,1);else{pick.length=0;pick.push(view)}rgStart(pick,view)};
  document.getElementById('rgRand').onclick=()=>rgStart(rgShuf(PEOPLE).slice(0,1).map(p=>p.i),view);
  document.getElementById('rgGo').onclick=()=>rgBegin(pick);
}
async function rgBegin(pick){
  RS={team:pick.map(i=>rgMember(i)),coins:70,rel:0,bag:[],stash:[],layer:1,step:0,map:null,discount:0,barberUsed:false,shopFree:false};
  RS.hard=RG_HARDSEL;rgGenLayer();const [si,sc]=await startChoice();RS.bag.push('adren');rgGainCons(sc);await rgGainItem(si);rgMap();
}
function rgGenLayer(){
  const L=RS.layer,steps=[];let barberAt=1+Math.floor(rgR()*4),extraShop=rgR()<.35?2+Math.floor(rgR()*3):-1;
  for(let k=0;k<5;k++){const opts=[];for(let j=0;j<2;j++){let t=rgR();let type=t<.5?'fight':t<.85?'event':(k>=2?'elite':'fight');opts.push(type)}
    if(k===barberAt)opts[1]='barber';if(k===extraShop)opts[0]='shop';if(opts[0]===opts[1]&&opts[0]!=='fight'&&opts[0]!=='event')opts[1]='fight';steps.push(opts)}
  steps.push(['shop']);steps.push(['boss']);RS.map=steps;RS.step=0;RS.relVisitFree=true;
  RS.evPool=rgShuf(RG_EV.filter(e=>!e.L||e.L.includes(L))).map(e=>e.id);
}
const NODE={fight:['⚔️','ต่อสู้'],elite:['💀','อีลิท'],event:['❓','อีเวนต์'],shop:['🏪','ร้านป้าอร'],barber:['✂️','ร้านตัดผมพี่เจี๊ยบ'],boss:['👑','บอส']};
const LAYER_N=['','หอพัก / ปรีคลินิก','วอร์ด / ฝึกทหาร','ช่วงสอบใหญ่ / ก่อนจบ'];
function rgMap(){
  if(rgAlive().length===0)return rgOver();svPut('rogue',RS);
  arRound.textContent=`🗺️ ชั้น ${RS.layer}`;
  const path=RS.map.map((o,k)=>`<span class="rg-node ${k<RS.step?'done':k===RS.step?'cur':''}">${k<RS.step?'✓':(o.length===1?NODE[o[0]][0]:'?')}</span>`).join('<i class="rg-ln"></i>');
  const opts=RS.map[RS.step];
  rgScreen(`${rgHead()}<p class="rg-t">ชั้น ${RS.layer}: ${LAYER_N[RS.layer]}</p><div class="rg-path">${path}</div>${rgTeamMini()}
   <p class="ar-sub">เลือกเส้นทาง</p><div class="rg-opts">${opts.map(t=>`<button class="ar-btn rg-op ${t}" data-v="${t}"><span class="ic">${NODE[t][0]}</span><span>${NODE[t][1]}<small>${{fight:'ศัตรูทั่วไป ได้เงิน',elite:'ศัตรูโหด ได้ไอเทมแน่นอน',event:'เหตุการณ์สุ่ม',shop:'ซื้อ/ขาย/กล่องสุ่ม',barber:'จ่ายด้วย HP แลกค่าพลัง',boss:'ล้มบอสเพื่อขึ้นชั้นถัดไป'}[t]}</small></span></button>`).join('')}</div>
   <button class="ar-btn" data-v="team" style="justify-content:center">🎒 ทีม · ไอเทม · ของใช้ (${RS.bag.length})</button>`);
  rgWait('[data-v]').then(async v=>{
    if(v==='team')return rgTeam();
    if(v==='fight'||v==='elite'||v==='boss'){const r=await rgFight(v);if(r==='lose')return rgOver();if(v==='boss')return rgNextLayer()}
    else if(v==='event')await rgEvent();
    else if(v==='shop')await rgShopUI();
    else if(v==='barber')await rgBarber();
    if(rgAlive().length===0)return rgOver();
    RS.step++;rgMap()});
}
async function rgNextLayer(){
  if(RS.layer>=3){rgSaveBest(3,7,true);return rgWin()}
  const heal=[];if((RS.hard||0)<4)RS.team.forEach(m=>{if(!m.dead){const mx=rgMaxHp(m);m.hp=Math.min(mx,m.hp+Math.round(mx*.3));m.mp=Math.min(100,m.mp+30)}});
  RS.layer++;rgSaveBest(RS.layer,0,false);rgGenLayer();
  await rgInfo(`⬆️ ขึ้นชั้น ${RS.layer}`,`${(RS.hard||0)>=4?'ระดับ 5+: ไม่มีการพักฟื้นระหว่างชั้น':'พักระหว่างชั้น: ทุกคนที่ยังอยู่ฟื้น HP 30% และ Mana +30'}<br>ต่อไป: <b>${LAYER_N[RS.layer]}</b>`);
  rgMap();
}
function rgOver(){svDel('rogue');rgSaveBest(RS.layer,RS.step,false);const b=rgBest();
  rgScreen(`<div class="win"><p class="ar-sub">การเดินทางจบลงที่</p><p class="big">ชั้น ${RS.layer} · ด่าน ${RS.step+1}</p><p class="ar-sub">สถิติสูงสุด: ${b&&b.won?'🏆 ผ่านครบ 3 ชั้น':b?`ชั้น ${b.l} ด่าน ${b.s+1}`:'-'}</p>${rgTeamMini()}
   <div class="ar-row" style="margin-top:12px"><button class="ar-btn pri" data-v="n">เริ่มใหม่</button><button class="ar-btn" data-v="m" style="justify-content:center">กลับเมนู</button></div></div>`);
  rgWait('[data-v]').then(v=>v==='n'?rgStart():menu())}
function rgWin(){svDel('rogue');const nu=hardWin('rogue',RS.hard||0);rgScreen(`<div class="win"><p class="big">🎓 จบการศึกษา!</p><p class="ar-sub">ล้มบอสครบทั้ง 3 ชั้น · ระดับ ${(RS.hard||0)+1}${nu?` · 🔓 ปลดล็อกระดับ ${nu+1}!`:''}</p>${rgTeamMini()}
   <div class="ar-row" style="margin-top:12px"><button class="ar-btn pri" data-v="n">เล่นอีกครั้ง</button><button class="ar-btn" data-v="m" style="justify-content:center">กลับเมนู</button></div></div>`);
  rgWait('[data-v]').then(v=>v==='n'?rgStart():menu())}
/* ---------- team / inventory ---------- */
function rgTeam(){
  arRound.textContent='🎒 ทีม';
  rgScreen(`${rgHead()}<p class="rg-t">🎒 ทีม (${RS.team.length}/5)</p>
   ${RS.team.map((m,k)=>`<div class="rg-mem ${m.dead?'dead':''}"><img src="${m.p.img}" alt=""><div><b>${k===RS.team.findIndex(x=>!x.dead)?'⭐ ':''}${esc(m.p.name)} <span class="rar r${m.r||1}">${RAR[m.r||1]}</span></b>
     <div class="rg-bars"><span>HP ${m.dead?'K.O.':m.hp+'/'+rgMaxHp(m)}</span><span>MP ${Math.round(m.mp)}</span><span>Ult ${Math.round(m.ult)}%</span></div>
     <div class="rg-st">${LABELS.map((l,i)=>`<span>${l.slice(0,3)} <b>${rgStat(m,i).toFixed(1)}</b></span>`).join('')}</div>
     <div class="rg-its">${m.items.map((id,j)=>`<button class="rg-it t${RG_IT[id].t}" data-v="u${k}_${j}" title="${esc(RG_IT[id].d)}">${RG_IT[id].ic} ${esc(RG_IT[id].n)} ✕<small>${esc(RG_IT[id].d)}</small></button>`).join('')||'<small>ยังไม่มีไอเทม</small>'}</div>
     ${k>0&&!m.dead?`<button class="mini2" data-v="f${k}">ตั้งเป็นตัวแรก</button>`:''}</div></div>`).join('')}
   <p class="rg-t" style="font-size:16px">กระเป๋าไอเทม (${RS.stash.length})</p><div class="rg-its">${RS.stash.map((id,j)=>`<button class="rg-it t${RG_IT[id].t}" data-v="e${j}">${RG_IT[id].ic} ${esc(RG_IT[id].n)} · ใส่<small>${esc(RG_IT[id].d)}</small></button>`).join('')||'<small>ว่าง</small>'}</div>
   <p class="rg-t" style="font-size:16px">ของใช้ (${RS.bag.length}/8)</p><div class="rg-its">${RS.bag.map((id,j)=>`<button class="rg-it t${RG_CO[id].t}" data-v="c${j}" ${RG_CO[id].out?'':'disabled'}>${RG_CO[id].ic} ${esc(RG_CO[id].n)}${RG_CO[id].out?' · ใช้':''}<small>${esc(RG_CO[id].d)}</small></button>`).join('')||'<small>ว่าง</small>'}</div>
   <p class="ar-sub">ของใช้บางอย่างใช้ได้เฉพาะตอนต่อสู้</p>
   <button class="ar-btn pri" data-v="back">กลับแผนที่</button>`);
  rgWait('[data-v]').then(async v=>{
    if(v==='back')return rgMap();
    if(v[0]==='u'){const [k,j]=v.slice(1).split('_').map(Number);const m=RS.team[k];const id=m.items.splice(j,1)[0];RS.stash.push(id);if(id==='mama')rgClampHp(m)}
    if(v[0]==='f'){const k=+v.slice(1);const m=RS.team.splice(k,1)[0];RS.team.unshift(m)}
    if(v[0]==='e'){const j=+v.slice(1);const id=RS.stash[j];const m=await rgPickMember(`ใส่ ${RG_IT[id].ic} ${RG_IT[id].n} ให้ใคร?`,m=>m.items.length<3);if(m){RS.stash.splice(j,1);m.items.push(id)}}
    if(v[0]==='c'){const j=+v.slice(1);const id=RS.bag[j];const r=await rgUseOut(id);if(r)RS.bag.splice(j,1)}
    rgTeam()});
}
async function rgUseOut(id){
  if(id==='randbox'){for(let k=0;k<3;k++)rgGainCons(rgPick(Object.keys(RG_CO).filter(x=>!['randbox','leave'].includes(x))));return true}
  if(id==='rice'){rgAlive().forEach(m=>{m.hp+=Math.round(rgMaxHp(m)*.2);rgClampHp(m)});return true}
  if(id==='ticket'){const m=await rgPickMember('ชุบชีวิตใคร?',m=>m.dead);if(!m)return false;m.dead=false;m.hp=Math.round(rgMaxHp(m)*.5);return true}
  const m=await rgPickMember(`ใช้ ${RG_CO[id].n} กับใคร?`,m=>!m.dead);if(!m)return false;
  if(id==='adren'){m.hp+=Math.round(rgMaxHp(m)*.35);rgClampHp(m)}if(id==='coffee')m.mp=Math.min(100,m.mp+50);if(id==='boost')m.ult=Math.min(100,m.ult+40);return true;
}
/* ---------- shop: ร้านป้าอร ---------- */
async function rgItemUp(price){
  const list=[];RS.team.forEach((m,k)=>m.items.forEach((id,j)=>{if(RG_IT[id].t<3)list.push({w:'m',k,j,id,m})}));RS.stash.forEach((id,j)=>{if(RG_IT[id].t<3)list.push({w:'s',j,id})});
  const cost=t=>price(t===1?45:85);
  rgScreen(`${rgHead()}<p class="rg-t">🔧 อัปเกรดไอเทม</p><p class="ar-sub">ไอเทมจะกลายเป็นไอเทมสุ่มระดับสูงขึ้น 1 ขั้น</p>
   <div class="rg-shop">${list.map((o,x)=>{const it=RG_IT[o.id];return `<button class="rg-sh t${it.t}" data-v="${x}" ${RS.coins<cost(it.t)?'disabled':''}><span class="ic">${it.ic}</span><span><b>${esc(it.n)} → ${TIERN[it.t+1]}</b><small>${o.w==='m'?'ใส่อยู่: '+esc(nm1(o.m.p.name)):'ในกระเป๋า'} · ${esc(it.d)}</small></span><em>🪙${cost(it.t)}</em></button>`}).join('')||'<p class="ar-sub">ไม่มีไอเทมที่อัปเกรดได้</p>'}</div>
   <button class="ar-btn" data-v="x" style="justify-content:center">กลับ</button>`);
  const v=await rgWait('[data-v]');if(v==='x')return false;const o=list[+v],t=RG_IT[o.id].t;RS.coins-=cost(t);const nid=rgRandItem(t+1,t+1);
  if(o.w==='m'){o.m.items[o.j]=nid;if(o.id==='mama')rgClampHp(o.m)}else RS.stash[o.j]=nid;
  await rgInfo('🔧 อัปเกรดสำเร็จ',`<div class="gacha-r t${t+1}">${RG_IT[nid].ic}<b>${esc(RG_IT[nid].n)}</b><small>${TIERN[t+1]} · ${esc(RG_IT[nid].d)}</small></div><p class="ar-sub">แทนที่ ${RG_IT[o.id].ic} ${esc(RG_IT[o.id].n)}</p>`,'เยี่ยม');return true}
async function rgShopUI(){
  const lv=rgShop(),maxT=lv;let stock={it:rgShuf(Object.keys(RG_IT).filter(k=>RG_IT[k].t<=maxT)).slice(0,3),co:rgShuf(Object.keys(RG_CO).filter(k=>RG_CO[k].t<=maxT)).slice(0,3),
    recs:rgShopRecs()};
  let freeRice=lv>=3;const sold=new Set();
  const price=b=>Math.round(b*(lv>=3?.9:1)*(RS.discount?.8:1)*((RS.hard||0)>=2?1.2:1));
  const gacha=()=>{const r=rgR(),o=[[.75,.22],[.6,.32],[.45,.4]][rgShop()-1];return r<o[0]?1:r<o[0]+o[1]?2:3};
  for(;;){
    const L=rgShop();
    rgScreen(`${rgHead()}<p class="rg-t">🏪 ร้านป้าอร</p><p class="ar-sub">ความสนิท Lv.${L} (${RS.rel} ครั้ง) · ${L<2?'ซื้ออีก '+(3-RS.rel)+' ครั้งเพื่อปลดล็อก Rare':L<3?'ซื้ออีก '+(7-RS.rel)+' ครั้งเพื่อปลดล็อก Legendary':'ลด 10% · ข้าวพี่เล็กฟรี'}${RS.discount?' · ส่วนลดจากการช่วยป้า 20%':''}</p>
     <div class="rg-shop">
      ${stock.it.map((id,k)=>sold.has('i'+k)?'':`<button class="rg-sh t${RG_IT[id].t}" data-v="i${k}" ${RS.coins<price(RG_PRICE.it[RG_IT[id].t])?'disabled':''}><span class="ic">${RG_IT[id].ic}</span><span><b>${esc(RG_IT[id].n)}</b><small>${TIERN[RG_IT[id].t]} · ${esc(RG_IT[id].d)}</small></span><em>🪙${price(RG_PRICE.it[RG_IT[id].t])}</em></button>`).join('')}
      ${stock.co.map((id,k)=>sold.has('c'+k)?'':`<button class="rg-sh t${RG_CO[id].t}" data-v="c${k}" ${RS.coins<price(RG_PRICE.co[RG_CO[id].t])?'disabled':''}><span class="ic">${RG_CO[id].ic}</span><span><b>${esc(RG_CO[id].n)}</b><small>ของใช้ · ${esc(RG_CO[id].d)}</small></span><em>🪙${price(RG_PRICE.co[RG_CO[id].t])}</em></button>`).join('')}
      ${stock.recs.map((o,k)=>{if(sold.has('r'+k))return '';const up=o.up,full=!up&&RS.team.length>=5;return `<button class="rg-sh t${o.r}" data-v="r${k}" ${full||RS.coins<price(o.price)?'disabled':''}><span class="ic"><img src="${o.p.img}" alt=""></span><span><b>${up?'⬆️ ':'ชวน '}${esc(o.p.name)}</b><small>${RAR[o.r]} · ค่าพลังรวม ${RAR_T[o.r]}${up?` · ร่างที่ดีกว่าของคนในทีม (ตอนนี้ ${RAR[up.r||1]})`:` · เข้าทีม (ทีม ${RS.team.length}/5)`}${o.items.length?` · 🎒 มาพร้อม ${o.items.map(id=>RG_IT[id].ic+' '+esc(RG_IT[id].n)).join(', ')}`:''}</small></span><em>🪙${price(o.price)}</em></button>`}).join('')}
      ${!sold.has('xg')?`<button class="rg-sh gacha cg" data-v="xg" ${RS.coins<price(110)?'disabled':''}><span class="ic">🎴</span><span><b>กาชาตัวละคร</b><small>สุ่มเพื่อน · มีโอกาสได้ตัวลับ 🔵 Rare / 🟡 Legendary · ครั้งเดียวต่อร้าน</small></span><em>🪙${price(110)}</em></button>`:''}
      ${1?`<button class="rg-sh t2" data-v="pr"><span class="ic">🎖️</span><span><b>เลื่อนขั้นสมาชิก</b><small>Common→Rare 🪙${price(90)}${RS.layer>=2?` · Rare→Legendary 🪙${price(140)}`:' · Legendary ปลดล็อกชั้น 2'}</small></span><em>เลือก</em></button>`:''}
      <button class="rg-sh t3" data-v="xu"><span class="ic">🔧</span><span><b>อัปเกรดไอเทม</b><small>เปลี่ยนไอเทมที่มีเป็นไอเทมสุ่มระดับสูงขึ้น 1 ขั้น · T1→T2 🪙${price(45)} · T2→T3 🪙${price(85)}</small></span><em>เลือก</em></button>
      <button class="rg-sh gacha" data-v="g" ${RS.coins<price(60)?'disabled':''}><span class="ic">🎁</span><span><b>กล่องสุ่มป้าอร</b><small>ไอเทมสุ่ม · โอกาสดีขึ้นตามความสนิท</small></span><em>🪙${price(60)}</em></button>
      ${freeRice?`<button class="rg-sh" data-v="free"><span class="ic">🍱</span><span><b>ข้าวพี่เล็ก (ฟรี)</b><small>ป้าอรแถมให้ขาประจำ</small></span><em>ฟรี</em></button>`:''}
     </div>
     <div class="ar-row"><button class="ar-btn" data-v="sell" style="justify-content:center">💰 ขายของ</button><button class="ar-btn pri" data-v="out">ออกจากร้าน</button></div>`);
    const v=await rgWait('[data-v]');
    if(v==='out'){RS.discount=0;return}
    if(v==='sell'){await rgSell();continue}
    if(v==='free'){freeRice=false;rgGainCons('rice');continue}
    let cost=0;
    if(v==="xu"){if(await rgItemUp(price))RS.rel++;continue}
    if(v[0]==='i'){const id=stock.it[+v.slice(1)];cost=price(RG_PRICE.it[RG_IT[id].t]);RS.coins-=cost;sold.add(v);RS.rel++;await rgGainItem(id)}
    else if(v[0]==='c'){const id=stock.co[+v.slice(1)];cost=price(RG_PRICE.co[RG_CO[id].t]);RS.coins-=cost;sold.add(v);RS.rel++;rgGainCons(id)}
    else if(v[0]==='r'){const k=+v.slice(1),o=stock.recs[k];RS.coins-=price(o.price);sold.add(v);RS.rel++;await rgTakeRec(o)}
    else if(v==='xg'){RS.coins-=price(110);sold.add('xg');RS.rel++;const g=rgCharGacha();const r=await rgOffer(g.p,g.r,`🎴 กาชาตัวละคร: ได้ ${RAR[g.r]}!`);await rgInfo('🎴 กาชาตัวละคร',esc(r))}
    else if(v==='pr'){if(await rgPromote(price))RS.rel++}
    else if(v==='g'){RS.coins-=price(60);RS.rel++;const t=gacha(),id=rgRandItem(t,t);await rgInfo('🎁 กล่องสุ่มป้าอร',`<div class="gacha-r t${t}">${RG_IT[id].ic}<b>${esc(RG_IT[id].n)}</b><small>${TIERN[t]} · ${esc(RG_IT[id].d)}</small></div>`,'รับของ');await rgGainItem(id)}
  }
}
async function rgSell(){
  for(;;){const list=[];RS.team.forEach((m,k)=>m.items.forEach((id,j)=>list.push({k:'m'+k+'_'+j,id,who:nm1(m.p.name),v:Math.round(RG_PRICE.it[RG_IT[id].t]/2),ic:RG_IT[id].ic,n:RG_IT[id].n})));
    RS.stash.forEach((id,j)=>list.push({k:'s'+j,id,who:'กระเป๋า',v:Math.round(RG_PRICE.it[RG_IT[id].t]/2),ic:RG_IT[id].ic,n:RG_IT[id].n}));
    RS.bag.forEach((id,j)=>list.push({k:'b'+j,id,who:'ของใช้',v:Math.round(RG_PRICE.co[RG_CO[id].t]/2),ic:RG_CO[id].ic,n:RG_CO[id].n}));
    rgScreen(`${rgHead()}<p class="rg-t">💰 ขายของให้ป้าอร</p><p class="ar-sub">ได้เงินครึ่งราคา</p><div class="rg-shop">${list.map(o=>`<button class="rg-sh" data-v="${o.k}"><span class="ic">${o.ic}</span><span><b>${esc(o.n)}</b><small>${esc(o.who)}</small></span><em>+🪙${o.v}</em></button>`).join('')||'<p class="ar-sub">ไม่มีของให้ขาย</p>'}</div><button class="ar-btn pri" data-v="x">เสร็จแล้ว</button>`);
    const v=await rgWait('[data-v]');if(v==='x')return;const o=list.find(x=>x.k===v);RS.coins+=o.v;
    if(v[0]==='m'){const [k,j]=v.slice(1).split('_').map(Number);const m=RS.team[k];m.items.splice(j,1);rgClampHp(m)}else if(v[0]==='s')RS.stash.splice(+v.slice(1),1);else RS.bag.splice(+v.slice(1),1)}
}
/* ---------- barber: ร้านตัดผมพี่เจี๊ยบ (pay with HP) ---------- */
async function rgBarber(){
  const used=new Map();
  const menu2=[['stat',12,'ค่าพลังที่เลือก +0.5'],['rstat',8,'สุ่มค่าพลัง +0.5'],['hp',10,'Max HP +10'],['mp',5,'Mana เต็ม'],['both',9,'ฟื้น Mana +40 และ Ult +20'],['lucky',6,'10% ฟื้น HP/Mana เต็มทั้งทีม']];
  for(;;){
    rgScreen(`${rgHead()}<p class="rg-t">✂️ ร้านตัดผมพี่เจี๊ยบ</p><p class="ar-sub">จ่ายด้วย HP ของคนที่ตัด · คนละไม่เกิน 2 ครั้ง · HP ต้องมากกว่าราคา</p>${rgTeamMini()}
      <div class="rg-shop">${menu2.map(([k,c,d])=>`<button class="rg-sh" data-v="${k}"><span class="ic">✂️</span><span><b>${d}</b></span><em>❤️−${c}</em></button>`).join('')}</div>
      <button class="ar-btn pri" data-v="out">ออกจากร้าน</button>`);
    const v=await rgWait('[data-v]');if(v==='out')return;const [k,c]=menu2.find(x=>x[0]===v);
    const m=await rgPickMember('ใครจะตัด?',m=>!m.dead&&m.hp>c&&(used.get(m)||0)<2,'ยกเลิก',m=>`ตัดไปแล้ว ${used.get(m)||0}/2`);if(!m)continue;
    let msg='';
    if(k==='stat'){rgScreen(`<p class="rg-t">เพิ่มค่าพลังไหน?</p><div class="rg-shop">${LABELS.map((l,i)=>`<button class="rg-sh" data-v="${i}"><span><b>${l}</b><small>ตอนนี้ ${rgStat(m,i).toFixed(1)}</small></span></button>`).join('')}</div>`);const i=+await rgWait('[data-v]');m.mods[i]+=.5;msg=`${LABELS[i]} +0.5`}
    if(k==='rstat'){const i=Math.floor(rgR()*5);m.mods[i]+=.5;msg=`${LABELS[i]} +0.5`}
    if(k==='hp'){m.hpBonus+=10;m.hp+=10;msg='Max HP +10'}
    if(k==='mp'){m.mp=100;msg='Mana เต็ม'}
    if(k==='both'){m.mp=Math.min(100,m.mp+40);m.ult=Math.min(100,m.ult+20);msg='Mana +40 Ult +20'}
    m.hp-=c;used.set(m,(used.get(m)||0)+1);
    if(k==='lucky'){if(rgR()<.1){rgAlive().forEach(x=>{x.hp=rgMaxHp(x);x.mp=100});msg='🎉 แจ็กพอต! ทั้งทีมฟื้นเต็ม'}else msg='ไม่ออก… ทรงเท่ขึ้นนิดหน่อย'}
    rgClampHp(m);await rgInfo('✂️ ตัดเสร็จ',`${esc(nm1(m.p.name))} จ่าย ${c} HP · ${msg}`);
  }
}
/* ---------- events ---------- */
const REQ=()=>[0,3.5,3.8,4.0][RS.layer];
function rgReq(i){return RS.team.some(m=>!m.dead&&rgStat(m,i)>=REQ())}
async function rgPickReq(i){return rgPickMember(`ใครจะทำ? (ต้องมี ${LABELS[i]} ≥ ${REQ()})`,m=>!m.dead&&rgStat(m,i)>=REQ(),null)}
async function rgStatPick(title,amt,i){const m=await rgPickMember(title,m=>!m.dead,null);m.mods[i]+=amt;if(i===1||i===4)rgClampHp(m);return m}
function dmgAll(n,pct){rgAlive().forEach(m=>{m.hp-=pct?Math.round(rgMaxHp(m)*n):n;if(m.hp<1)m.hp=1})}
function healAll(p){rgAlive().forEach(m=>{m.hp+=Math.round(rgMaxHp(m)*p);rgClampHp(m)})}
function rgMem(names){return rgAlive().find(m=>names.some(n=>m.p.name.startsWith(n)))}
const rgWhoL=(names,txt)=>()=>{const m=rgMem(names);return `👤 ${m?nm1(m.p.name):''} ${txt}`};
const RG_EV=[
 {id:'swim',t:'🏊 แข่งว่ายน้ำ',d:'ชมรมว่ายน้ำมาท้าแข่ง เดิมพันกันหน่อย',o:[
   {who:['ภารุจ'],l:rgWhoL(['ภารุจ'],'ลงแข่ง (ว่ายน้ำเก่ง) → ชนะขาด +60 เหรียญ และไอเทม'),f:async()=>{RS.coins+=60;await rgGainItem(rgRandItem(Math.min(3,RS.layer+1),2));return 'ชนะขาดลอย! +60 เหรียญ'}},
   {l:'ส่งคนแข็งแรงลงแข่ง → +30 เหรียญ',req:1,f:async()=>{RS.coins+=30;return 'ชนะฉิวเฉียด +30 เหรียญ'}},
   {l:'ไม่แข่ง',f:async()=>'ไว้คราวหน้า'}]},
 {id:'kenpo',t:'🥋 ชมรมเคนโป',d:'ชมรมเคนโปเปิดสอนฟรีวันนี้',o:[
   {who:['รุ่งรดิศ'],l:rgWhoL(['รุ่งรดิศ'],'สอนเพื่อน → ทั้งทีม Muscle +0.3'),f:async()=>{rgAlive().forEach(m=>{m.mods[1]+=.3});return 'ทั้งทีมแข็งแรงขึ้น! Muscle +0.3'}},
   {l:'ฝึกเอง (ทุกคน HP −10%, 1 คน Muscle +0.5)',f:async()=>{dmgAll(.1,true);await rgStatPick('ใครได้ Muscle +0.5?',.5,1);return 'ฝึกหนักแต่คุ้ม'}},
   {l:'ผ่านไป',f:async()=>'ไม่ว่าง'}]},
 {id:'football',t:'⚽ ฟุตบอลรุ่น',d:'รุ่นพี่ท้าเตะบอล ผู้ชนะได้รางวัล',o:[
   {who:['ภาสวุฒิ','กิตติธาดา'],l:rgWhoL(['ภาสวุฒิ','กิตติธาดา'],'ยิงประตูชัย → ไอเทม Rare+'),f:async()=>{await rgGainItem(rgRandItem(3,2));return 'ประตูชัยนาทีสุดท้าย!'}},
   {l:'ไปเชียร์ (ทีมฟื้น 10%)',f:async()=>{healAll(.1);return 'เชียร์จนเสียงแหบ'}}]},
 {id:'music',t:'🎸 คืนดนตรี',d:'มีเวทีดนตรีเปิดหลังหอ',o:[
   {who:['กันตพิชญ์','ธีระวิศว์'],l:rgWhoL(['กันตพิชญ์','ธีระวิศว์'],'ขึ้นเล่น → ทีมฟื้น 20% และ Ult +20'),f:async()=>{healAll(.2);rgAlive().forEach(m=>m.ult=Math.min(100,m.ult+20));return 'ทั้งหอโยกตาม!'}},
   {l:'ฟังเฉยๆ (ทีมฟื้น 10%)',f:async()=>{healAll(.1);return 'ผ่อนคลายดี'}}]},
 {id:'pcbroke',t:'💻 คอมพังก่อนส่งงาน',d:'เหลือเวลา 1 ชั่วโมง แต่คอมจอฟ้า',o:[
   {who:['ปรินทร์','สิริกร'],l:rgWhoL(['ปรินทร์','สิริกร'],'ซ่อมให้ → ได้ไอเทมฟรี'),f:async()=>{await rgGainItem(rgRandItem(2));return 'ซ่อมเสร็จในห้านาที'}},
   {l:'ส่งร้านซ่อม (−25 เหรียญ)',c:()=>RS.coins>=25,f:async()=>{RS.coins-=25;return 'จ่ายแพงแต่ทันส่ง'}},
   {l:'ทำใหม่ทั้งคืน (ทุกคน HP −15%)',f:async()=>{dmgAll(.15,true);return 'ตาแดงกันทั้งทีม'}}]},
 {id:'classparty',t:'🎤 งานเลี้ยงรุ่น',d:'งานเลี้ยงรุ่นคืนนี้ ใครจะขึ้นเวที?',o:[
   {who:['นที'],l:rgWhoL(['นที'],'เล่นมุก → ทั้งทีมหัวเราะ ฟื้น 25%'),f:async()=>{healAll(.25);return 'ฮาจนท้องแข็ง!'}},
   {l:'ไปกินอย่างเดียว (ฟื้น 10%, −10 เหรียญ)',c:()=>RS.coins>=10,f:async()=>{RS.coins-=10;healAll(.1);return 'อิ่มมาก'}},
   {l:'ไม่ไป',f:async()=>'อยู่หอ'}]},
 {id:'sunday',t:'🙏 เช้าวันอาทิตย์',d:'ระฆังโบสถ์ดังจากที่ไกลๆ',o:[
   {who:['ภูชิสส์กานต์'],l:rgWhoL(['ภูชิสส์กานต์'],'สวดให้ทีม → ฟื้น 15% และล้างสถานะไฟต์หน้า'),f:async()=>{healAll(.15);rgAlive().forEach(m=>m.nextConf=false);return 'ใจสงบขึ้นทั้งทีม'}},
   {l:'นอนต่อ (ทีมฟื้น 5%)',f:async()=>{healAll(.05);return 'หลับสบาย'}}]},
 {id:'bigcards',t:'🃏 วงไพ่ใหญ่',d:'วงไพ่เดิมพันสูงในห้องรวม',o:[
   {who:['บุญกัญจน์'],l:rgWhoL(['บุญกัญจน์'],'ลงเล่น (เซียนการ์ด) → ชนะแน่ +60 เหรียญ'),f:async()=>{RS.coins+=60;return 'เซียนจริง! +60 เหรียญ'}},
   {l:'แทง 30 (40% ได้ 80)',c:()=>RS.coins>=30,f:async()=>{RS.coins-=30;if(rgR()<.4){RS.coins+=80;return 'ชนะ +80'}return 'แพ้ −30'}},
   {l:'ไม่เล่น',f:async()=>'ปลอดภัยไว้ก่อน'}]},
 {id:'drill',t:'🪖 ฝึกทหารหนัก',d:'ครูฝึกสั่งฝึกเพิ่มทั้งบ่าย',o:[
   {who:['พร้อม','พีรณัฐ'],l:rgWhoL(['พร้อม','พีรณัฐ'],'นำฝึก → ทั้งทีม Military +0.5'),f:async()=>{rgAlive().forEach(m=>m.mods[2]+=.5);return 'ฝึกเป็นระเบียบสุดๆ'}},
   {l:'ฝึกเอง (ทุกคน HP −15%, Military +0.3)',f:async()=>{dmgAll(.15,true);rgAlive().forEach(m=>m.mods[2]+=.3);return 'เหนื่อยแต่เก่งขึ้น'}},
   {l:'แอบหลบ',f:async()=>'โชคดีไม่โดนจับได้'}]},
 {id:'retake',t:'📚 สอบซ่อม',d:'เพื่อนต่างหน่วยต้องสอบซ่อม ขอให้ช่วยติว',o:[
   {who:['พีรภาพ','ปวีร์'],l:rgWhoL(['พีรภาพ','ปวีร์'],'ติวให้ → +40 เหรียญ และไอเทม'),f:async()=>{RS.coins+=40;await rgGainItem(rgRandItem(1));return 'เพื่อนสอบผ่าน! ได้ค่าติว'}},
   {l:'ติวกันเอง (1 คน Academic +0.3)',f:async()=>{await rgStatPick('ใครได้ Academic +0.3?',.3,0);return 'ได้ทบทวนไปด้วย'}}]},
 {id:'homecall',t:'☎️ สายจากที่บ้าน',d:'โทรศัพท์ดังไม่หยุด',o:[
   {who:['ศิวัจน์','ศตายุ'],l:rgWhoL(['ศิวัจน์','ศตายุ'],'คุยกับเมียยาว → Max HP +15 แต่ไฟต์หน้าเสียเทิร์นแรก'),f:async()=>{const m=rgMem(['ศิวัจน์','ศตายุ']);m.hpBonus+=15;m.hp+=15;m.nextStun=true;return `${nm1(m.p.name)} ยิ้มทั้งวัน`}},
   {l:'ไม่รับสาย',f:async()=>'เดี๋ยวโทรกลับ'}]},
 {id:'crushwalk',t:'💘 มีคนเดินผ่าน',d:'ใครบางคนเดินผ่านหน้าหอ',o:[
   {who:['สมิทธิ์'],l:rgWhoL(['สมิทธิ์'],'เห็นพี่กิ๊ฟ → ไฟต์หน้าเริ่มด้วย Ult เต็ม'),f:async()=>{rgMem(['สมิทธิ์']).nextUlt=true;return 'ใจเต้นแรง พลังล้นหลาม!'}},
   {l:'มองผ่านๆ',f:async()=>'ไม่มีอะไร'}]},
 {id:'oversleep',t:'😴 ตื่นสาย',d:'นาฬิกาปลุกไม่ดัง',o:[
   {who:['พีรณัฐ','ปรินทร์'],l:rgWhoL(['พีรณัฐ','ปรินทร์'],'นอนต่อเต็มอิ่ม → ฟื้นเต็ม แต่ทีมเสีย 20 เหรียญ'),c:()=>RS.coins>=20,f:async()=>{const m=rgMem(['พีรณัฐ','ปรินทร์']);m.hp=rgMaxHp(m);RS.coins-=20;return `${nm1(m.p.name)} สดชื่นเต็มร้อย`}},
   {l:'ขอแตรจากครูฝึก (ได้ 📯 แตรปลุกตีห้า)',f:async()=>{await rgGainItem('alarm');return 'ไม่สายอีกแล้ว'}}]},
 {id:'chicken',t:'🍗 ร้านข้าวมันไก่',d:'ร้านข้าวมันไก่เจ้าดังเปิดถึงดึก',o:[
   {who:['นที'],l:rgWhoL(['นที'],'กินจุใจ (หิวข้าวบ่อย) → Max HP +20'),f:async()=>{const m=rgMem(['นที']);m.hpBonus+=20;m.hp+=20;return 'อิ่มแปล้ แข็งแรงขึ้น'}},
   {l:'กินกันทั้งทีม (ฟื้น 10%, −10 เหรียญ)',c:()=>RS.coins>=10,f:async()=>{RS.coins-=10;healAll(.1);return 'อร่อย'}},
   {l:'ผ่านไป',f:async()=>'ไว้วันหลัง'}]},
 {id:'bigexam',t:'🧠 ติวก่อนสอบใหญ่',d:'สอบใหญ่ใกล้เข้ามา',o:[
   {who:['ดุลยวัต'],l:rgWhoL(['ดุลยวัต'],'จำเก่ง ติวทั้งทีม → ทุกคน Academic +0.5'),f:async()=>{rgAlive().forEach(m=>m.mods[0]+=.5);return 'จำได้หมดทั้งทีม!'}},
   {l:'อ่านเอง (1 คน Academic +0.3)',f:async()=>{await rgStatPick('ใครได้ Academic +0.3?',.3,0);return 'อ่านจบหนึ่งบท'}}]},
 {id:'seclab',t:'⚗️ ห้องแล็บลับ',d:'ห้องแล็บใต้ดินเปิดทิ้งไว้ มีของแปลกๆ เต็มไปหมด',o:[
   {l:'แลก Max HP 15 ของคนที่เลือก → ไอเทม Legendary',f:async()=>{const m=await rgPickMember('ใครจะแลก?',m=>!m.dead,null);m.hpBonus-=15;rgClampHp(m);await rgGainItem(rgRandItem(3,3));return 'ได้ของดีแต่เจ็บตัว'}},
   {l:'เดินผ่าน',f:async()=>'ไม่เสี่ยงดีกว่า'}]},
 {id:'shrine',t:'🕯️ ศาลเจ้าหลัง วพม.',d:'ศาลเล็กๆ ที่รุ่นพี่บอกว่าศักดิ์สิทธิ์',o:[
   {l:'ทำบุญ 30 เหรียญ → ทีมฟื้น 30%',c:()=>RS.coins>=30,f:async()=>{RS.coins-=30;healAll(.3);return 'รู้สึกดีขึ้นมาก'}},
   {l:'อธิษฐาน (สุ่ม: ไอเทม / ฟื้น / Mana / โดนลงโทษ)',f:async()=>{const r=rgR();if(r<.25){await rgGainItem(rgRandItem(2));return 'ได้ของมาจริงๆ!'}if(r<.5){healAll(.2);return 'ฟื้น 20%'}if(r<.75){rgAlive().forEach(m=>m.mp=Math.min(100,m.mp+40));return 'Mana +40'}dmgAll(.1,true);return 'ขอเยอะไป โดนลงโทษ HP −10%'}},
   {l:'ผ่านไป',f:async()=>'ไหว้ผ่านๆ'}]},
 {id:'secret',t:'🕵️ นักเรียนลึกลับ',d:'มีคนหน้าไม่คุ้นยืนมองทีมคุณอยู่นาน ดูท่าจะเก่งไม่เบา',o:[
   {l:'ชวนคุยจนสนิท → เข้าทีม (🔵 Rare)',req:3,c:()=>rgSecretPool(2).length>0,f:async()=>rgOffer(rgPick(rgSecretPool(2)),2,'🕵️ นักเรียนลึกลับ')},
   {l:'เลี้ยงข้าว 60 เหรียญ → เข้าทีม (🔵 Rare, เริ่ม HP 70%)',c:()=>RS.coins>=60&&rgSecretPool(2).length>0,f:async()=>{RS.coins-=60;return rgOffer(rgPick(rgSecretPool(2)),2,'🕵️ นักเรียนลึกลับ',.7)}},
   {l:'ท้าประลอง → 25% เป็น 🟡 Legendary',req:2,c:()=>rgSecretPool(2).length+rgSecretPool(3).length>0,f:async()=>{const leg=rgR()<.25&&rgSecretPool(3).length;return leg?rgOffer(rgPick(rgSecretPool(3)),3,'🕵️ เขาประทับใจมาก!'):rgOffer(rgPick(rgSecretPool(2)),2,'🕵️ นักเรียนลึกลับ')}},
   {l:'ปล่อยไป',f:async()=>'เขาหายไปในฝูงคน'}]},
 {id:'help',t:'🛍️ ป้าอรฝากของ',d:'ป้าอรถือของพะรุงพะรังมาจากตลาด',o:[
   {l:'ช่วยถือ (คนที่เลือกเสีย 10 HP) → ของใช้ฟรี + ส่วนลด 20% ร้านป้าครั้งหน้า',c:()=>rgAlive().some(m=>m.hp>10),f:async()=>{const m=await rgPickMember('ใครช่วยถือ?',m=>!m.dead&&m.hp>10,null);m.hp-=10;RS.discount=1;return rgGainCons(rgRandCons(rgShop()))+' · ได้ส่วนลด 20%'}},
   {l:'เดินผ่านไป',f:async()=>'ป้าอรมองตามแบบงอนๆ'}]},
 {id:'cards',t:'🎲 วงไพ่ในหอ',d:'เพื่อนชวนลงวงไพ่',o:[
   {l:'แทง 30 เหรียญ (50% ได้คืน 60)',c:()=>RS.coins>=30,f:async()=>{RS.coins-=30;if(rgR()<.5){RS.coins+=60;return 'ชนะ! ได้ 60 เหรียญ'}return 'แพ้… เสีย 30 เหรียญ'}},
   {l:'ไม่เล่น',f:async()=>'ปลอดภัยไว้ก่อน'}]},
 {id:'friend',t:'🤝 เพื่อนต่างหน่วยมาขอเข้าทีม',d:'เพื่อนอยากร่วมทีม แต่เพิ่งเลิกเวรมา',o:[
   {l:'รับเข้าทีม (เริ่มที่ HP 60%)',c:()=>RS.team.length<5,f:async()=>{const p=rgShuf(PEOPLE.filter(p=>!RS.team.some(m=>m.i===p.i)))[0];RS.team.push(rgMember(p.i,.6));return `${p.name} เข้าทีม!`}},
   {l:'ปฏิเสธอย่างสุภาพ',f:async()=>'ไว้โอกาสหน้า'}]},
 {id:'blackout',t:'🔌 ไฟดับในหอ',d:'ไฟดับทั้งตึก มีเสียงอะไรบางอย่างในห้องเก็บของ',o:[
   {l:'คลำหาในความมืด (50% เจอไอเทม / 50% สะดุดเสีย 15 HP)',f:async()=>{if(rgR()<.5){await rgGainItem(rgRandItem(2));return 'เจอของดี!'}const m=rgPick(rgAlive());m.hp=Math.max(1,m.hp-15);return `${nm1(m.p.name)} สะดุด เสีย 15 HP`}},
   {l:'นอนรอไฟมา (ทีมฟื้น 10%)',f:async()=>{healAll(.1);return 'ได้พักนิดหน่อย'}}]},
 {id:'run',L:[1],t:'🏃 วิ่งตอนเช้า 5 กม.',d:'ผู้บังคับบัญชาสั่งวิ่งตอนตีห้าครึ่ง',o:[
   {l:'วิ่งเต็มที่ (ทุกคนเสีย 8 HP → คนที่เลือก Muscle +0.5)',f:async()=>{dmgAll(8);const m=await rgStatPick('ใครวิ่งดีสุด? (Muscle +0.5)',.5,1);return `${nm1(m.p.name)} Muscle +0.5`}},
   {l:'วิ่งชิลๆ',f:async()=>'ไม่ได้อะไร ไม่เสียอะไร'}]},
 {id:'tutor',L:[1],t:'📖 เพื่อนชวนติวก่อนสอบ',d:'อ่านหนังสือถึงตีสอง',o:[
   {l:'ติว (คนที่เลือกเสีย 10 HP, Academic +0.5)',c:()=>rgAlive().some(m=>m.hp>10),f:async()=>{const m=await rgPickMember('ใครติว?',m=>!m.dead&&m.hp>10,null);m.hp-=10;m.mods[0]+=.5;return `${nm1(m.p.name)} Academic +0.5`}},
   {l:'ไปนอน (ทีมฟื้น 10%)',f:async()=>{healAll(.1);return 'หลับสบาย'}}]},
 {id:'nap',L:[1],t:'💤 แอบงีบในห้องเลคเชอร์',d:'อาจารย์พูดเสียงนุ่มมาก…',o:[
   {l:'งีบ (ทีมฟื้น 25% และ Mana เต็ม · 20% โดนจับได้ เสีย 20 เหรียญ)',f:async()=>{healAll(.25);rgAlive().forEach(m=>m.mp=100);if(rgR()<.2){RS.coins=Math.max(0,RS.coins-20);return 'สดชื่น… แต่โดนจับได้ เสีย 20 เหรียญ'}return 'สดชื่นเต็มที่'}},
   {l:'ตั้งใจเรียน (Ult +15 ทุกคน)',f:async()=>{rgAlive().forEach(m=>m.ult=Math.min(100,m.ult+15));return 'ได้ความรู้'}}]},
 {id:'dorm',L:[1],t:'🚨 ตรวจหอกลางดึก',d:'เวรตรวจหอกำลังเดินมา',o:[
   {l:'ซ่อนทุกคนทัน (+30 เหรียญ, Ult +20 ทุกคน)',req:2,f:async()=>{RS.coins+=30;rgAlive().forEach(m=>m.ult=Math.min(100,m.ult+20));return 'รอดตัว!'}},
   {l:'ยอมรับโทษ (ทุกคน Mana −20)',f:async()=>{rgAlive().forEach(m=>m.mp=Math.max(0,m.mp-20));return 'โดนวิดพื้น'}}]},
 {id:'anat',L:[1],t:'🦴 แล็บกายวิภาคตอนดึก',d:'งานแล็บยังไม่เสร็จ',o:[
   {l:'ชำแหละจนเสร็จ (Academic +0.5 และ Progress note)',req:0,f:async()=>{const m=await rgPickReq(0);m.mods[0]+=.5;await rgGainItem('pnote');return `${nm1(m.p.name)} Academic +0.5`}},
   {l:'อยู่ต่ออีกนิด (คนที่เลือกเสีย 10 HP, Academic +0.3)',c:()=>rgAlive().some(m=>m.hp>10),f:async()=>{const m=await rgPickMember('ใครอยู่ต่อ?',m=>!m.dead&&m.hp>10,null);m.hp-=10;m.mods[0]+=.3;return `${nm1(m.p.name)} Academic +0.3`}},
   {l:'กลับหอ',f:async()=>'ไว้พรุ่งนี้'}]},
 {id:'pe',L:[1],t:'🏋️ สอบพละ',d:'ดึงข้อ ลุกนั่ง วิ่ง',o:[
   {l:'ทำคะแนนเต็ม (ไอเทมสุ่ม)',req:1,f:async()=>{await rgGainItem(rgRandItem(2));return 'ได้รางวัลนักกีฬา'}},
   {l:'แกล้งบาดเจ็บ (คนที่เลือกเสีย 10 HP, +15 เหรียญ)',c:()=>rgAlive().some(m=>m.hp>10),f:async()=>{const m=await rgPickMember('ใครแกล้งเจ็บ?',m=>!m.dead&&m.hp>10,null);m.hp-=10;RS.coins+=15;return 'ได้ค่ายามา 15 เหรียญ'}},
   {l:'ผ่านแบบฉิวเฉียด',f:async()=>'ไม่ได้อะไร'}]},
 {id:'card',L:[1],t:'🪪 ลืมพกบัตรเข้าเรียน',d:'ยามหน้าตึกไม่ให้เข้า',o:[
   {l:'จ่ายค่าปรับ 20 เหรียญ',c:()=>RS.coins>=20,f:async()=>{RS.coins-=20;return 'เข้าเรียนทัน'}},
   {l:'ยอมโดนทำโทษ (ทุกคน Mana −20)',f:async()=>{rgAlive().forEach(m=>m.mp=Math.max(0,m.mp-20));return 'เหนื่อย…'}}]},
 {id:'cook',L:[1],t:'🍳 ทำอาหารกินเองในหอ',d:'มีหม้อหุงข้าวกับไข่อยู่',o:[
   {l:'ทำกิน (ทีมฟื้น 15% · 25% ท้องเสีย ตัวแรกสับสนไฟต์หน้า)',f:async()=>{healAll(.15);if(rgR()<.25){rgAlive()[0].nextConf=true;return 'อร่อย… แต่ท้องเริ่มปั่นป่วน'}return 'อิ่มสบาย'}},
   {l:'ไม่กิน',f:async()=>'หิวนิดหน่อย'}]},
 {id:'procto',L:[2],t:'🏥 ขึ้นศัลย์พร็อกโต',d:'เคสเยอะจนไม่ได้พัก',o:[
   {l:'ส่งคนเดียวไปลุย (Max HP −15% ถาวร, ได้ OPD procto + 40 เหรียญ)',f:async()=>{const m=await rgPickMember('ใครขึ้นพร็อกโต?',m=>!m.dead,null);const cut=Math.round(rgMaxHp(m)*.15);m.hpBonus-=cut;rgClampHp(m);const x=RS.team.some(m=>rgFx(m.p).pa.procto);RS.coins+=x?80:40;return rgGainCons('opd')+(x?' · ดวงพร็อกโต! '+rgGainCons('opd')+' · เงิน ×2':'')+` · ${nm1(m.p.name)} Max HP −${cut}`}},
   {l:'ช่วยกันทั้งทีม (ทุกคน Max HP −8% ถาวร)',f:async()=>{rgAlive().forEach(m=>{m.hpBonus-=Math.round(rgMaxHp(m)*.08);rgClampHp(m)});return 'เหนื่อยกันทั้งทีม'}}]},
 {id:'prof',L:[2],t:'👨‍🏫 อาจารย์เรียกพบ',d:'อาจารย์มีเรื่องจะคุยด้วย',o:[
   {l:'ไปพบ (คนที่เลือกเสีย 15 HP, ได้ไอเทมสุ่ม)',c:()=>rgAlive().some(m=>m.hp>15),f:async()=>{const m=await rgPickMember('ใครไปพบ?',m=>!m.dead&&m.hp>15,null);m.hp-=15;await rgGainItem(rgRandItem(2));return 'โดนดุแต่ได้ของ'}},
   {l:'หลบไปก่อน (−30 เหรียญ)',c:()=>RS.coins>=30,f:async()=>{RS.coins-=30;return 'เสียค่าขนมไป'}}]},
 {id:'er',L:[2],t:'🚑 เข้าเวรห้องฉุกเฉิน',d:'เคสหนักเข้ามาพร้อมกันหลายเตียง',o:[
   {l:'รับเคสเอง (ไอเทม Rare)',req:4,f:async()=>{await rgGainItem(rgRandItem(2,2));return 'จัดการได้สวย!'}},
   {l:'ช่วยรุ่นพี่ (คนที่เลือกเสีย 12 HP, +25 เหรียญ)',c:()=>rgAlive().some(m=>m.hp>12),f:async()=>{const m=await rgPickMember('ใครช่วย?',m=>!m.dead&&m.hp>12,null);m.hp-=12;RS.coins+=25;return 'รุ่นพี่ชม'}},
   {l:'ขอตัว',f:async()=>'ไม่ได้อะไร'}]},
 {id:'yen',L:[2],t:'🌙 เจอเวรเยินกลางดึก',d:'มีเงาคนยืนอยู่ปลายทางเดิน',o:[
   {l:'สู้! (ไฟต์อีลิท → ไอเทม Rare)',f:async()=>{const r=await rgFight('elite');if(r==='lose')return null;await rgGainItem(rgRandItem(2,2));return 'ชนะเวรเยิน!'}},
   {l:'แอบหนี (50% ตัวแรกเสีย 20 HP)',f:async()=>{if(rgR()<.5){const m=rgAlive()[0];m.hp=Math.max(1,m.hp-20);return `${nm1(m.p.name)} สะดุดล้ม เสีย 20 HP`}return 'หนีพ้น'}}]},
 {id:'round',L:[2],t:'🌅 ราวด์เช้าหกโมง',d:'อาจารย์ถามคำถามยาก',o:[
   {l:'ตอบได้ (+40 เหรียญ, Ult +30 ทุกคน)',req:0,f:async()=>{RS.coins+=40;rgAlive().forEach(m=>m.ult=Math.min(100,m.ult+30));return 'อาจารย์ประทับใจ'}},
   {l:'เดา (ตัวแรกเสีย 10 HP, +15 เหรียญ)',f:async()=>{const m=rgAlive()[0];m.hp=Math.max(1,m.hp-10);RS.coins+=15;return 'ถูกครึ่งเดียว'}},
   {l:'เงียบไว้',f:async()=>'รอดตัว'}]},
 {id:'field',L:[2],t:'⛺ ฝึกภาคสนาม',d:'ฝึกเดินป่า 3 วัน',o:[
   {l:'นำหมู่ (ทุกคน Military +0.3 ไม่เสีย HP)',req:2,f:async()=>{rgAlive().forEach(m=>m.mods[2]+=.3);return 'หมู่ของคุณดีเด่น'}},
   {l:'ฝึกตามปกติ (ทุกคนเสีย 10 HP, Military +0.3)',f:async()=>{dmgAll(10);rgAlive().forEach(m=>m.mods[2]+=.3);return 'ผ่านการฝึก'}},
   {l:'ลาป่วย (40 เหรียญ)',c:()=>RS.coins>=40,f:async()=>{RS.coins-=40;return 'นอนพักที่หอ'}}]},
 {id:'case2am',L:[2],t:'🌃 เคสยากตีสอง',d:'โทรศัพท์ดังกลางดึก',o:[
   {l:'ลุกไปดู (คนที่เลือก Mana −30, 50% ได้ไอเทม Rare)',f:async()=>{const m=await rgPickMember('ใครลุก?',m=>!m.dead,null);m.mp=Math.max(0,m.mp-30);if(rgR()<.5){await rgGainItem(rgRandItem(2,2));return 'ช่วยคนไข้ได้ทัน!'}return 'เหนื่อยเปล่า'}},
   {l:'ส่งต่อให้เพื่อน',f:async()=>'หลับต่อ'}]},
 {id:'lek',L:[2],t:'🍱 ข้าวพี่เล็กหลังเวร',d:'พี่เล็กยังไม่ปิดร้าน',o:[
   {l:'ซื้อให้ทั้งทีม 15 เหรียญ (ทีมฟื้น 25%)',c:()=>RS.coins>=15,f:async()=>{RS.coins-=15;healAll(.25);return 'อิ่มและอุ่นใจ'}},
   {l:'ห่อกลับ 1 กล่อง (ได้ข้าวพี่เล็ก ฟรี)',f:async()=>rgGainCons('rice')}]},
 {id:'mm',L:[2],t:'📊 ประชุม M&M',d:'ต้องมีคนพรีเซนต์เคส',o:[
   {l:'อาสาพรีเซนต์ (50% Workskill +0.5 / 50% Social −0.3)',f:async()=>{const m=await rgPickMember('ใครพรีเซนต์?',m=>!m.dead,null);if(rgR()<.5){m.mods[4]+=.5;return `${nm1(m.p.name)} Workskill +0.5`}m.mods[3]-=.3;return `${nm1(m.p.name)} โดนจวก Social −0.3`}},
   {l:'นั่งหลังห้อง',f:async()=>'ไม่มีใครเห็น'}]},
 {id:'relative',L:[2],t:'🗣️ ญาติผู้ป่วยไม่พอใจ',d:'ญาติเริ่มเสียงดังในวอร์ด',o:[
   {l:'คุยให้ใจเย็น (ไอเทมสุ่ม + Social +0.3)',req:3,f:async()=>{const m=await rgPickReq(3);m.mods[3]+=.3;await rgGainItem(rgRandItem(2));return 'ญาติขอบคุณ'}},
   {l:'ตามรุ่นพี่ (−20 เหรียญ)',c:()=>RS.coins>=20,f:async()=>{RS.coins-=20;return 'เลี้ยงขนมรุ่นพี่'}},
   {l:'เดินหนี (ตัวแรกเสีย 10 HP)',f:async()=>{const m=rgAlive()[0];m.hp=Math.max(1,m.hp-10);return 'โดนต่อว่า'}}]},
 {id:'senior',L:[3],t:'🧧 รุ่นพี่ใจดี',d:'รุ่นพี่แวะมาให้กำลังใจ',o:[
   {l:'รับเงิน 40 เหรียญ',f:async()=>{RS.coins+=40;return 'ขอบคุณครับพี่'}},
   {l:'รับของ (ไอเทม Common)',f:async()=>{await rgGainItem(rgRandItem(1));return 'ได้ของมาแล้ว'}}]},
 {id:'nl',L:[3],t:'📚 ติวสอบ NL ทั้งคืน',d:'อีกสามวันสอบใหญ่',o:[
   {l:'นำติว (2 คน Academic +0.5 ไม่เสีย HP)',req:0,f:async()=>{rgShuf(rgAlive()).slice(0,2).forEach(m=>m.mods[0]+=.5);return 'ทุกคนเข้าใจ'}},
   {l:'ติวด้วย (ทุกคน HP −20%, 2 คน Academic +0.5)',f:async()=>{dmgAll(.2,true);rgShuf(rgAlive()).slice(0,2).forEach(m=>m.mods[0]+=.5);return 'ตาแพนด้า'}},
   {l:'นอน (ทีมฟื้น 20%)',f:async()=>{healAll(.2);return 'นอนเต็มอิ่ม'}}]},
 {id:'leak',L:[3],t:'🤫 ข่าวลือข้อสอบรั่ว',d:'มีคนส่งไฟล์แปลกๆ มาในกลุ่ม',o:[
   {l:'เปิดดู (50% ของใช้ Legendary / 50% เสียไอเทมสุ่ม 1 ชิ้น)',f:async()=>{if(rgR()<.5)return rgGainCons(rgRandCons(3,3));const own=RS.team.filter(m=>m.items.length);if(!own.length)return 'ไฟล์ปลอม… โชคดีไม่มีอะไรให้เสีย';const m=rgPick(own),id=m.items.splice(Math.floor(rgR()*m.items.length),1)[0];rgClampHp(m);return `ไฟล์ปลอม! ${nm1(m.p.name)} เสีย ${RG_IT[id].n}`}},
   {l:'ไม่สนใจ',f:async()=>'ซื่อสัตย์ไว้ก่อน'}]},
 {id:'grad',L:[3],t:'📸 ถ่ายรูปรับปริญญา',d:'ซ้อมใหญ่ถ่ายรูปหมู่',o:[
   {l:'ถ่ายรูป (ทีมฟื้น 30% และ Ult +10)',f:async()=>{healAll(.3);rgAlive().forEach(m=>m.ult=Math.min(100,m.ult+10));return 'รูปสวยทุกคน'}}]},
 {id:'posting',L:[3],t:'🗺️ เลือกที่ใช้ทุน',d:'ถึงเวลาเลือกเส้นทาง',o:[
   {l:'ทุน ทบ. (ทุกคนทุน ทบ. Military +0.5)',f:async()=>{const n=RS.team.filter(m=>m.p.cat==='ง');n.forEach(m=>m.mods[2]+=.5);return `${n.length} คนได้ Military +0.5`}},
   {l:'ทุน สธ. (ทุกคนทุน สธ. Academic +0.5)',f:async()=>{const n=RS.team.filter(m=>m.p.cat==='จ');n.forEach(m=>m.mods[0]+=.5);return `${n.length} คนได้ Academic +0.5`}}]},
 {id:'cmdr',L:[3],t:'🎖️ ผู้บังคับบัญชาเรียกพบ',d:'ท่านอยากเห็นความพร้อม',o:[
   {l:'แสดงความพร้อม (ได้ Last Stand)',req:2,f:async()=>{await rgGainItem('last');return 'ท่านพอใจมาก'}},
   {l:'ฟังอย่างสุภาพ (+30 เหรียญ)',f:async()=>{RS.coins+=30;return 'ได้ค่าขนม'}}]},
 {id:'party',L:[3],t:'🥂 งานเลี้ยงรุ่น',d:'เพื่อนทั้งรุ่นมารวมตัว',o:[
   {l:'ร่วมงาน (ทีมฟื้น 20% + ชวนเพื่อนเข้าทีม แต่ตัวแรกสับสนไฟต์หน้า)',f:async()=>{healAll(.2);rgAlive()[0].nextConf=true;if(RS.team.length<5){const p=rgShuf(PEOPLE.filter(p=>!RS.team.some(m=>m.i===p.i)))[0];RS.team.push(rgMember(p.i,.8));return `${p.name} เข้าทีม! (แต่เมาค้าง)`}return 'สนุกมาก (แต่เมาค้าง)'}},
   {l:'กลับบ้าน',f:async()=>'พักผ่อน'}]},
 {id:'lastshift',L:[3],t:'⚔️ เวรสุดท้าย',d:'เวรสุดท้ายก่อนจบ ยากที่สุดในชีวิต',o:[
   {l:'ลุย! (ไฟต์อีลิท → ไอเทม Legendary)',f:async()=>{const r=await rgFight('elite');if(r==='lose')return null;await rgGainItem(rgRandItem(3,3));return 'ผ่านเวรสุดท้าย!'}},
   {l:'แลกเวรกับเพื่อน',f:async()=>'รอดไป'}]},
 {id:'aunt',L:[3],t:'💝 ป้าอรเลี้ยงส่ง',d:'ป้าอรรู้ว่าใกล้จบแล้ว',o:[
   {l:'รับของขวัญจากป้า (ไอเทม Legendary)',c:()=>rgShop()>=3,f:async()=>{await rgGainItem(rgRandItem(3,3));return 'ป้าอรน้ำตาซึม'}},
   {l:'ขอบคุณป้า (ทีมฟื้น 15%)',f:async()=>{healAll(.15);return 'อบอุ่นใจ'}}]},
 {id:'speech',L:[3],t:'🎤 กล่าวสุนทรพจน์ในงาน',d:'ต้องมีตัวแทนรุ่นขึ้นพูด',o:[
   {l:'ขึ้นพูด (ของใช้ Legendary)',req:3,f:async()=>rgGainCons(rgRandCons(3,3))},
   {l:'ปรบมือ (+20 เหรียญ)',f:async()=>{RS.coins+=20;return 'เสียงปรบมือดังลั่น'}}]},
];
async function rgEvent(){
  const id=RS.evPool.shift()||rgPick(RG_EV.filter(e=>!e.L).map(e=>e.id));const ev=RG_EV.find(e=>e.id===id);
  arRound.textContent='❓ อีเวนต์';
  rgScreen(`${rgHead()}<p class="rg-t">${ev.t}</p><p class="ar-sub">${ev.d}</p>${rgTeamMini()}
    <div class="rg-opts">${ev.o.map((o,k)=>{if(o.who&&!rgMem(o.who))return '';const lockR=o.req!==undefined&&!rgReq(o.req),lockC=o.c&&!o.c();return `<button class="ar-btn rg-ev ${o.who?'who':''}" data-v="${k}" ${lockR||lockC?'disabled':''}>${lockR?`🔒 ต้องมี ${LABELS[o.req]} ≥ ${REQ()} · `:o.req!==undefined?`✅ ${LABELS[o.req]} ≥ ${REQ()} · `:''}${esc(typeof o.l==='function'?o.l():o.l)}</button>`}).join('')}</div>`);
  const k=+await rgWait('[data-v]');const r=await ev.o[k].f();
  if(r===null)return; // lost a fight inside event
  RS.team.forEach(rgClampHp);
  await rgInfo(ev.t,esc(r));
}
/* ---------- combat ---------- */
function rgEnemy(i,mult,statAdd){const p=RGP[i],s=rgBal(p).map(v=>Math.min(5.5,v+statAdd));const m={i,p,s,mods:[0,0,0,0,0],items:[],hpBonus:0,mp:50,ult:Math.min(100,rgFx(p).pa.startEn||0),enemy:true};m.max=Math.round(rgMaxHp(m)*mult);m.hp=m.max;return m}
function fMax(F){return F.enemy?F.max:rgMaxHp(F)}
async function rgFight(kind){
  const L=RS.layer,mine=RS.team.map(m=>m.i);
  let ids,mult=[0,.8,1,1.2][L]+.05*RS.step,sa=(L-1)*.25,dm=[0,.9,1,1.08][L];
  const pool=rgShuf(PEOPLE.filter(p=>!mine.includes(p.i)));
  if(kind==='boss'){const top=PEOPLE.filter(p=>!mine.includes(p.i)).sort((a,b)=>b.ov-a.ov);ids=(L===3?top.slice(0,3):rgShuf(top.slice(0,6)).slice(0,L)).map(p=>p.i);mult*=L===1?(RS.team.length<=2?1.15:1.3):1.55;sa+=.2;dm+=.05}
  else if(kind==='elite'){ids=pool.slice(0,L===1?1:2).map(p=>p.i);mult*=1.3;sa+=.2}
  else ids=pool.slice(0,L===1?(RS.team.length>=2&&RS.step>=3&&rgR()<.5?2:1):L===2?(rgR()<.6?2:1):(rgR()<.4?3:2)).map(p=>p.i);
  const H=RS.hard||0;if(H>=1)mult*=1.15;if(H>=3)dm*=1.1;
  const en=ids.map(i=>rgEnemy(i,mult,sa));if(H>=5&&kind==='boss')en.forEach(e=>e.ult=100);
  const team=RS.team.filter(m=>!m.dead);
  [...team,...en].forEach(F=>{F.st={};F.cdG=0;F.cdH=0;F.cdS=[0,0];F.dealt=0;F.freeSwapUsed=false;F.ls=F.ls||false;F.stack=0;F.tmp=[0,0,0,0,0]});
  team.forEach(m=>{if(m.nextStun){m.st.stun=1;m.nextStun=false}if(m.nextUlt){m.ult=100;m.nextUlt=false}if(m.nextConf){m.st.conf=2;m.nextConf=false}const pa=rgFx(m.p).pa;if(pa.glitch){const pct=m.hp/rgMaxHp(m);m.s=rgGlitchStats(RAR_T[m.r||3]);m.hp=Math.max(1,Math.round(rgMaxHp(m)*pct))}if(pa.fightEn)rgAddU(m,pa.fightEn)});
  [...team,...en].forEach(F=>{rgItemStart(F);F.faithUsed=false;F.turnN=0;F.rageHit=0;F.lastHit=0;F.tmpMul=1});
  RB={mode:'rogue',kind,R:[team,en],idx:[0,0],turn:0,busy:false,msg:'',log:[`${kind==='boss'?'👑 บอส':kind==='elite'?'💀 อีลิท':'⚔️ ศัตรู'} ${en.map(e=>nm1(e.p.name)).join(', ')} ปรากฏตัว!`],dm,usedCons:false,freeSwap:false,res:null};
  rgRoleStart(team,0);rgRoleStart(en,1);
  arRound.textContent=kind==='boss'?'👑 บอส':kind==='elite'?'💀 อีลิท':'⚔️ ต่อสู้';
  return new Promise(res=>{RB.res=res;rgBegin2()});
}
const F_=t=>RB.R[t][RB.idx[t]];
function rgSv(F,i){let v=rgStat(F,i)+(F.tmp?F.tmp[i]:0);return v}
function rgUltNeed(F){return rgHas(F,'cert')?80:100}
function rgQuick(F){return Math.round(4+rgSv(F,1)*1.5+(rgFx(F.p).pa.normalAdd||0))}
function rgHeavy(F){const pa=rgFx(F.p).pa;return Math.round((7+(rgSv(F,2)+rgSv(F,0))*1.4+(pa.heavyAdd||0))*(pa.heavyMul||1)*(rgFx(F.p).qk.heavyMul||1)*(rgHas(F,'gloves')?1.2:1))}
function rgHeavyCost(F){return 30-(rgHas(F,'sheet')?10:0)}
function rgFighter(t){const F=F_(t),mx=fMax(F),hp=Math.max(0,F.hp),pct=hp/mx*100,ul=Math.round(F.ult),need=rgUltNeed(F),s=F.st;
  const tags=[s.shield?`🛡 ${Math.round(s.shield*100)}%`:'',s.invuln?'✨ อมตะ':'',s.dodgeNext?'💨 หลบ':'',s.counter?'↩️ สวน':'',s.stun?'💫 มึน':'',s.conf?`😵 ${s.conf}`:'',s.blind?`🕶️ ${s.blind}`:'',s.bleed?`🩸 ${s.bleed[0]}`:'',s.buff?`▲ ${s.buff[1]}`:'',F.stack?`▲+${Math.round(F.stack*100)}%`:'',s.immune?`🛡️CC ${s.immune}`:'',s.silence?`🤐 ${s.silence}`:'',s.triple?'🥛×3':'',s.dbl?'📑':'',s.weak?`🩸 ${s.weak[1]}`:'',s.poison?`🤢 ${s.poison[0]}`:'',F.rageHit?`⚔️+${Math.round(F.rageHit*100)}%`:''].filter(Boolean);
  return `<div class="fighter ${RB.turn===t?'turn':''} ${(F.star||1)>=4?'st4':''}" id="ft${t}"><div class="who">${rgWho(t)}${RB.turn===t?' · ตานี้':''}</div>
   <div class="fwrap ${t===0?'l':'r'}"><div class="deck2 v">${RB.R[t].map((x,k)=>`<i class="${x.hp<=0?'dead':''} ${RB.idx[t]===k?'on':''}" style="background-image:url(${x.p.img})"><b style="width:${Math.max(0,x.hp)/fMax(x)*100}%"></b></i>`).join('')}</div><div class="fcard"><img src="${F.p.img}" alt="">${tags.length?`<div class="st8">${tags.map(x=>`<span>${x}</span>`).join('')}</div>`:''}${F.hp<=0?'<div class="ko">K.O.</div>':''}</div></div>
   <div class="fn">${F.star>1?'<span class="fst">'+'★'.repeat(F.star)+'</span> ':''}${F.r?RAR_IC[F.r]+' ':''}${esc(F.p.name)}</div>
   <div class="bar2 hpbar"><span class="bl">HP</span><span class="bt"><i class="${pct<25?'low':pct<50?'mid':''}" style="width:${pct}%"></i><em>${hp}/${mx}</em></span></div>
   <div class="bar2 mpbar"><span class="bl">Mana</span><span class="bt"><i style="width:${Math.round(F.mp)}%"></i><em>${Math.round(F.mp)}</em></span></div>
   <div class="bar2 enbar ${ul>=need?'full':''}"><span class="bl">Ult</span><span class="bt"><i style="width:${Math.min(100,ul/need*100)}%"></i><em>${ul>=need?'ULT พร้อม!':ul+'/'+need}</em></span></div>
   ${F.items.length?`<div class="ptags">${F.items.map(id=>`<span>${RG_IT[id].ic} ${esc(RG_IT[id].n)}<small>${esc(RG_IT[id].d)}</small></span>`).join('')}</div>`:''}</div>`}
const MV_K={atk:['dmg','hits','teamHits','rand','cardDraw','gamble','poisonE','bleed','coinDmg','rage','randSkill','random','randUlt','copy'],
 sup:['heal','healPct','healTeam','benchHeal','shield','guard','invuln','dodgeNext','counter','undo','pay','teamRegen','teamShield','teamCleanse','healLow','regenT','cleanse','lifesteal'],
 ctl:['conf','stun','stunChance','silence','blind','manaEnemy','ultEnemy','drain','cdEnemy','atkDown','vulnE','weakE','skipChance','stealBuff','mpSteal','execute','poisonE'],
 buf:['buff','critBuff','critNext','statBuff','stackDmg','teamStat','mana','ult','mpRegen','resetCd','resetHeavy','benchUlt']};
const MV_T={atk:['⚔️','โจมตี'],sup:['💚','ซัพพอร์ต'],ctl:['🌀','ป่วน'],buf:['📈','บัฟ']};
function mvTypes(e){if(!e)return ['atk'];const r=['atk','sup','ctl','buf'].filter(t=>MV_K[t].some(k=>e[k]));return r.length?r:['buf']}
const mvTag=e=>mvTypes(e).slice(0,2).map(t=>`<i class="mt ${t}">${MV_T[t][0]} ${MV_T[t][1]}</i>`).join('');
function rgFoe(t){const F=F_(t),f=rgFx(F.p),sk=rgSkOf(F.p),hv=hvOf(F.p),tr=trumpOf(F.p),need=rgUltNeed(F);
  const ch=[];if(hv)ch.push({ic:hv.ic,n:hv.n,d:hv.d,cd:F.cdH,c:mvTypes(hv.e)[0],x:hv.mp+' Mana'});
  sk.forEach((x,k)=>ch.push({ic:'✦',n:x.n,d:x.d,cd:F.cdS[k],c:mvTypes(x.e)[0],x:x.mp+' Mana'}));
  ch.push({ic:'⚡',n:f.ul.n,d:f.ul.d,c:'ult',x:`Ult ${Math.round(F.ult)}/${need}`});
  ch.push({ic:tr.ic,n:tr.n,d:tr.d,c:'trump',used:F.trumpUsed,x:F.trumpUsed?'ใช้แล้ว':'ใช้ Ult เต็ม'});
  ch.push({ic:'🔷',n:f.pa.n,d:f.pa.d,c:'pa',x:'พาสซีฟ'});if(f.qk&&f.qk.n&&f.qk.n!=='—')ch.push({ic:'⚠️',n:f.qk.n,d:f.qk.d,c:'qk',x:'จุดอ่อน'});
  const sel=RB.foeSel!=null&&ch[RB.foeSel]?ch[RB.foeSel]:null;
  return `<div class="foe2"><div class="foe-h">🔍 ${t===1&&RB.mode!=='2p'?'ศัตรู':'ฝั่งตรงข้าม'}: <b>${esc(nm1(F.p.name))}</b> <span class="foe-u ${F.ult>=need?'full':''}">⚡ ${Math.round(F.ult)}/${need}</span></div>
   <div class="foe-c">${ch.map((c,k)=>`<button class="fc ${c.c}${RB.foeSel===k?' on':''}${c.used?' used':''}" data-f="${k}">${c.ic} ${esc(c.n)}${c.cd?` <em>⏳${c.cd}</em>`:''}</button>`).join('')}</div>
   ${sel?`<div class="foe-d"><b>${sel.ic} ${esc(sel.n)}</b> <span>${esc(sel.x)}</span><br>${esc(sel.d)}</div>`:'<div class="foe-d dim">แตะท่าเพื่อดูรายละเอียด</div>'}</div>`}
function rgFoeBind(){arBody.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const k=+b.dataset.f;RB.foeSel=RB.foeSel===k?null:k;RB.mode==='auto'?acDraw():rgDraw()})}
function rgDraw(){/* gone: the player left for a menu page while the other side was still thinking (nh.js). The fight stops there and does not draw over what is opened next */if(!RB||RB.gone)return;
  if(RB.mode==='auto')return acDraw();
  const t=RB.turn,F=F_(t),autoMe=RG_AUTO&&RB.mode!=='2p',human=(t===0||RB.mode==='2p')&&(!RB.net||t===RB.net.side),dis=!human||RB.busy||(autoMe&&t===0),sk=rgSkOf(F.p),q=rgFx(F.p).qk,ultOK=F.ult>=rgUltNeed(F);
  const bench=RB.R[t].map((x,k)=>({x,k})).filter(o=>o.k!==RB.idx[t]&&o.x.hp>0);
  const cost=k=>rgSkCost(F,k),cdS=k=>F.cdS[k],sil=!!F.st.silence,pa0=rgFx(F.p).pa,payLock=k=>sk[k].e.pay&&(!RB.mode||RB.mode==='rogue')&&RS.coins<sk[k].e.pay[0];
  rgScreen(`<div class="duel">${rgFighter(0)}<div class="vline"></div>${rgFighter(1)}</div>
   ${RB.mode!=='2p'?`<div class="ac-btns main ctl"><button data-a="autoT" class="${RG_AUTO?'on':''}">🤖 Auto ${RG_AUTO?'เปิด':'ปิด'}</button><button data-a="spdT" class="${RG_SPD>1?'on':''}">⏩ ×${RG_SPD}</button></div>`:''}
   ${rgRival()?(RB.rivN<=2?`<div class="rv-warn big">⚠️ คู่ปรับ! ⚠️<small>ดาเมจทั้งคู่ ×1.5 · สกิลถูกลง 10 Mana · คูลดาวน์ −1</small></div>`:`<div class="rv-warn">⚠️ คู่ปรับ · ดาเมจ ×1.5 · สกิลเสริมพลัง</div>`):''}${RB.evMsg?`<div class="qb-ev">🎪 ${RB.evMsg}</div>`:''}<div class="clash">${RB.lim?`<small class="lim">⏱️ รอบ ${Math.min(RB.lim,Math.ceil((RB.tc||1)/2))}/${RB.lim}</small><br>`:''}${RB.msg||(human?(RB.mode==='2p'?rgWho(t)+' เลือกท่า':(autoMe?'🤖 ออโต้กำลังเลือกท่า…':'เลือกท่า')):'ศัตรูกำลังคิด…')}</div>
   ${rgFoe(RB.mode==='2p'?1-t:1)}
   <div class="abil"><h4>${human?`${esc(nm1(F.p.name))} เลือกท่า`:(RB.net?'⏳ รอเพื่อนเลือกท่า…':'⏳ เทิร์นศัตรู')}</h4>
    <p class="mv-s">⚔️ โจมตี</p><div class="ag">
     <button class="ab a1 c-atk" data-a="q" ${dis?'disabled':''}><span class="k">1 <i class="pill free">+10 Mana</i></span><b>${pa0.nosePierce?'จมูกโด่งทิ่ม':'โจมตีเร็ว'}</b><small>ดาเมจ ~${rgQuick(F)}${pa0.double?' ×2':''}</small></button>
     ${(()=>{const hv=hvOf(F.p),cd=F.cdH,off=dis||sil||cd||F.mp<rgHvCost(F);return `<button class="ab a3 c-${hv?mvTypes(hv.e)[0]:'atk'}${hv?' hvu':''}${cd?' oncd':''}" data-a="h" ${off?'disabled':''}><span class="k">3 <i class="pill">−${rgHvCost(F)} Mana</i></span><b>${hv?hv.ic+' '+esc(hv.n):'โจมตีหนัก'}</b>${hv?mvTag(hv.e):''}<small>${hv?esc(hv.d):'ดาเมจ ~'+rgHeavy(F)}</small>${cd?`<span class="cdo">⏳ ${cd}</span>`:''}</button>`})()}
    </div>
    <p class="mv-s">✨ สกิล</p><div class="ag">
     ${[0,1].map(k=>{const cd=cdS(k);return `<button class="ab a2 c-${mvTypes(sk[k].e)[0]}${cd?' oncd':''}" data-a="s${k}" ${dis||sil||payLock(k)||cd||F.mp<cost(k)?'disabled':''}><span class="k">${k+4} <i class="pill">${cost(k)?'−'+cost(k):'0'} Mana</i></span><b>${esc(sk[k].n)}</b>${mvTag(sk[k].e)}<small>${esc(sk[k].d)}</small>${cd?`<span class="cdo">⏳ ${cd}</span>`:''}</button>`}).join('')}
    </div>
    <p class="mv-s">💥 ไม้ตาย <span class="ub"><i style="width:${Math.min(100,F.ult/rgUltNeed(F)*100)}%"></i></span> <small>${Math.round(F.ult)}/${rgUltNeed(F)}</small></p>
    <div class="ag">
     <button class="ab a4 c-ult ${ultOK?'ready':''} rg-ult" data-a="u" ${!ultOK||dis||sil?'disabled':''}><span class="k">6 · อัลติ</span><b>⚡ ${esc(rgFx(F.p).ul.n)}</b><small>${esc(rgFx(F.p).ul.d)}</small></button>
     ${(()=>{const tr=trumpOf(F.p),ok=rgTrumpOK(t,F),used=F.trumpUsed;return `<button class="ab a5 c-trump rg-trump${used?' used':''}" data-a="t" ${!ultOK||used||dis||sil||!ok?'disabled':''}><span class="k">🃏 ไพ่ตาย · ${F.trumpOff?'ปิดในกฎนี้':used?'ใช้แล้ว':'1 ครั้ง/ไฟต์'}</span><b>${tr.ic} ${esc(tr.n)}</b><small>${esc(tr.d)}${!used&&ultOK&&!ok?' · (ยังใช้ไม่ได้ตอนนี้)':''}</small></button>`})()}
    </div>
    <p class="mv-s">🛡️ ป้องกัน · สลับ</p><div class="ag">
     <button class="ab agd c-sup${F.cdG?' oncd':''}" data-a="g" ${dis||F.cdG?'disabled':''}><span class="k">2 <i class="pill free">+25 Mana</i></span><b>การ์ด</b><small>โล่ ${Math.round(Math.min(1,.6+(pa0.shieldUp||0)+(F.role==='tank'?.15:0))*100)}% · ฟื้น HP 5%</small>${F.cdG?`<span class="cdo">⏳ ${F.cdG}</span>`:''}</button>
    </div>
   <div class="swp"><span>🔄 สลับตัว <small>${RB.freeSwap?'(ฟรี)':'(ใช้ 1 เทิร์น)'}</small></span>${bench.length?bench.map(o=>`<button class="sw2" data-a="w${o.k}" ${dis?'disabled':''}><img src="${o.x.p.img}" alt=""><em>${esc(nm1(o.x.p.name))}</em><small>HP ${o.x.hp} · MP ${Math.round(o.x.mp)}</small></button>`).join(''):'<small class="none">ไม่มีตัวสำรอง</small>'}</div>
   ${RB.mode&&RB.mode!=='rogue'&&RB.mode!=='tower'?'':`<div class="swp"><span>🧪 ของใช้ <small>${RB.usedCons?'(ใช้แล้วเทิร์นนี้)':'(1 ชิ้น/เทิร์น ไม่เสียเทิร์น)'}</small></span>${rgBag().length?rgBag().map((id,j)=>`<button class="sw2 co ${RB.coSel===j?'sel':''}" data-a="c${j}" ${dis||RB.usedCons||(id==='leave'&&RB.kind==='boss')?'disabled':''} title="${esc(RG_CO[id].d)}"><em>${RG_CO[id].ic} ${esc(RG_CO[id].n)}</em></button>`).join(''):'<small class="none">ว่าง</small>'}</div>${RB.coSel!=null&&rgBag()[RB.coSel]?(()=>{const id=rgBag()[RB.coSel],c=RG_CO[id];return `<div class="co-pop"><b>${c.ic} ${esc(c.n)}</b><small>${esc(c.d)}</small><div class="ac-btns"><button data-a="C${RB.coSel}" ${dis||RB.usedCons||(id==='leave'&&(RB.kind==='boss'||RB.mode==='tower'))?'disabled':''}>ใช้เลย</button><button data-a="coX">ปิด</button></div></div>`})():''}`}
   </div><div class="log">${RB.log.slice(-6).reverse().map(esc).join('<br>')}</div>`,true);
  arBody.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>rgAct(b.dataset.a));rgFoeBind();
}
/* ---------- hit FX: floating numbers + crit animation (drawn on a layer that survives re-renders) ---------- */
function fxLayer(){let L=document.getElementById('fxL');if(!L){L=document.createElement('div');L.id='fxL';document.body.appendChild(L)}return L}
const FX_STACK=[[0,0],[0,0]];
function fxRect(t){const el=document.getElementById('ft'+t);if(!el)return null;const c=el.querySelector('.fcard')||el;return c.getBoundingClientRect()}
function rgPop(t,txt,cls){const r=fxRect(t);if(!r||!r.width)return;const now=Date.now(),st=FX_STACK[t];st[1]=now-st[0]<500?st[1]+1:0;st[0]=now;
  const d=document.createElement('div');d.className='fxn '+(cls||'dm')+(O.anim?'':' still');d.textContent=txt;
  d.style.left=(r.left+r.width/2+(Math.random()*36-18))+'px';d.style.top=(r.top+r.height*.38-st[1]*26)+'px';
  fxLayer().appendChild(d);setTimeout(()=>d.remove(),O.anim?1250:900);
  const el=document.getElementById('ft'+t);if(O.anim&&el&&(!cls||cls==='crit')){el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit')}}
function rgCritFx(a,d){if(!RB)return;const t=1-a,r=fxRect(t);if(!r||!O.anim)return;const L=fxLayer();
  const b=document.createElement('div');b.className='fx-crit';b.innerHTML=`<i></i><b>CRITICAL!</b><em>${d}</em>`;b.style.left=(r.left+r.width/2)+'px';b.style.top=(r.top+r.height*.45)+'px';L.appendChild(b);setTimeout(()=>b.remove(),1000);
  const mine=RB.mode==='2p'?true:t===0;
  const f=document.createElement('div');f.className='fx-flash '+(mine?'bad':'good');L.appendChild(f);setTimeout(()=>f.remove(),700);
  const ar=document.getElementById('arena');if(ar){ar.classList.remove('shk','shk2');void ar.offsetWidth;ar.classList.add(mine?'shk2':'shk');setTimeout(()=>ar.classList.remove('shk','shk2'),500)}}
function rgAddU(F,n){let m=rgHas(F,'bank')&&n>0?1.25:1;if(n>0&&F.p)m*=(rgFx(F.p).pa.ultGain||1)*(F.acUlt||1)*(F.items&&rgHas(F,'gown')?1.25:1);if(n>0&&F.hp>0&&F.hp<fMax(F)*.35)m*=1.5;F.ult=Math.min(100,Math.max(0,F.ult+n*m))}
function rgAddM(F,n){F.mp=Math.min(100,Math.max(0,F.mp+n))}
function rgItemStart(F){F.helmUsed=false;F.atkN=0;F.trumpUsed=false;F.taken=0;if(rgHas(F,'dutybag'))rgAddM(F,20);if(rgHas(F,'bumper'))F.st.shield=Math.max(F.st.shield||0,.3)}
function rgHeal(F,n){if(rgHas(F,'steth'))n*=1.2;if(RB&&F_(RB.turn).role==='heal'&&RB.R[RB.turn].includes(F))n*=1.2;if(RB&&(F.turnN||0)>12)n*=.5;if(RB&&RB.mod==='heal')n*=2;if(F.healMul)n*=F.healMul;const h=Math.min(fMax(F)-F.hp,Math.round(n));if(h>0){F.hp+=h;return h}return 0}
function rgCCImm(F){return rgHas(F,'anticc')||F.st.immune}
function rgHitF(a,base,o={}){
  const A=F_(a),D=F_(1-a),pa=rgFx(A.p).pa,qa=rgFx(A.p).qk,pd=rgFx(D.p).pa,s=D.st;
  if(A.st.blind&&rgR()<A.st.blind[1]){rgPop(1-a,'พลาด!','miss');return `${nm1(A.p.name)} มองไม่เห็น โจมตีพลาด`}
  if(A.st.selfHit){const sd=Math.max(1,Math.round(base*.7));A.hp-=sd;rgPop(a,'-'+sd);return `${nm1(A.p.name)} เชื่อคำโม้ ตีโดนตัวเอง ${sd}`}
  if(s.untouch){rgPop(1-a,'0','miss');return `${nm1(D.p.name)} โจมตีไม่โดน`}
  if(s.blockN){s.blockN--;if(!s.blockN)delete s.blockN;rgPop(1-a,'กัน!','miss');return `${nm1(D.p.name)} กันได้เต็มๆ`}
  {const em=1-rgAura(1-a,'enemyMiss',1);if(em>0&&rgR()<em){rgPop(1-a,'พลาด!','miss');return `${nm1(A.p.name)} มองไม่เห็นในความมืด โจมตีพลาด`}}
  if(s.invuln&&!o.pierce){rgPop(1-a,'0','miss');return `${nm1(D.p.name)} ไม่รับดาเมจ`}
  if(!o.pierce&&(s.dodgeNext||(pd.dodge&&rgR()<pd.dodge)||(rgHas(D,'shoe')&&rgR()<.08))){s.dodgeNext=0;if(pd.dodgeBoost)s.dodgeB=1;rgPop(1-a,'หลบ!','miss');return `${nm1(D.p.name)} หลบได้`}
  const mates=RB.R[a].filter(x=>x!==A&&x.hp>0).length;
  let d=base*(A.tmpMul||1)*(qa.aloneMul&&!mates?qa.aloneMul:1)*(qa.leaderMul&&RB.R[a][0]===A?qa.leaderMul:1)*(1+(A.st.dodgeB?pa.dodgeBoost:0)+(pa.friendDmg?pa.friendDmg*mates:0)+(qa.friendDmg?qa.friendDmg*mates:0)+(A.rageHit||0)+(pa.dmgUp||0)+rgAura(a,'dmg')+rgRarDmg(A)+A.stack+(A.st.buff?A.st.buff[0]:0)+(rgHas(A,'honor')?.15:0));
  {const ft=Math.max(0,(A.turnN||0)-12);if(ft){d*=1+ft*.08;if(ft===1&&!RB.fatLog){RB.fatLog=1;RB.log.push('⏱️ ไฟต์ยืดเยื้อ! ดาเมจเพิ่มขึ้นทุกเทิร์น และฮีลเหลือครึ่ง')}}}
  if(a===1)d*=RB.dm;if(a===0&&RB.pdm)d*=RB.pdm;
  const cc=rgSv(A,0)*.04+(pa.crit||0)+(A.acCrit||0)+(rgHas(A,'lect')?.1:0)+(A.st.critB?A.st.critB[0]:0);
  if(A.st.dodgeB)delete A.st.dodgeB;if(pa.braveLow&&A.hp<fMax(A)/2)d*=1+pa.braveLow;if(pd.lowIn&&D.hp<fMax(D)/2)d*=pd.lowIn;if(A.acDmg)d*=1+A.acDmg;if(A.acFast&&(A.turnN||0)<=3)d*=1.4;if(D.acIn)d*=D.acIn;if(D.role==='tank')d*=.88;if(rgHas(A,'bandage')&&A.hp<fMax(A)/2)d*=1.2;if(rgHas(A,'medal'))d*=1+.08*RB.R[a].filter(x=>x!==A&&x.hp<=0).length;A.atkN=(A.atkN||0)+1;if(rgHas(A,'ruler')&&A.atkN%10===0)d*=2;if(A.st.triple){d*=3;delete A.st.triple}if(A.st.weak)d*=A.st.weak[0];if(A.role==='bers')d*=1+.4*Math.max(0,1-A.hp/fMax(A));if(A.bersSyn&&A.hp<fMax(A)/2)d*=1+.1*A.bersSyn;if(rgRival())d*=1.5;if(D.st.vuln)d*=1+D.st.vuln[0];if(rgHas(D,'pstone'))d*=1.1;if(rgHas(D,'helmet')&&!D.helmUsed){D.helmUsed=true;d*=.5}if(s.shield&&!o.pierce&&rgHas(A,'tstamp'))d*=2;
  let crit=o.critSure||A.st.critNext||rgR()<cc;if(crit){d*=1.5;A.st.critNext=0;if(pa.critUlt)rgAddU(A,pa.critUlt)}
  const critHit=crit;
  if(qa.wobble)d*=1+(rgR()*2-1)*qa.wobble;if(qa.outMul)d*=qa.outMul;
  let note='';
  if(qa.bluff&&rgR()<qa.bluff){d/=2;note+=' (ขี้โม้)'}
  if(A.st.atkDown){d*=A.st.atkDown;A.st.atkDown=0;note+=' (โดนโม้ใส่)'}
  if(pd.halfIn&&rgR()<pd.halfIn){d/=2;note+=' (ปั่นหัว)'}
  if(pd.inMul)d*=pd.inMul;d*=rgAura(1-a,'inMul');{const q0=rgFx(D.p).qk;if(q0.inMul)d*=q0.inMul}if(rgHas(D,'vest'))d*=.9;if(s.vuln)d*=1+s.vuln[0];
  d*=1-Math.max(0,rgSv(D,4))*.04;
  if(s.shield&&!o.pierce){d*=1-s.shield;note+=s.shield>=1?' (กันเต็ม)':' (โล่)';s.shield=0}
  d=Math.max(s.shieldFull?0:1,Math.round(d));
  D.hp-=d;A.dealt+=d;if(A.role==='bers'||A.bersSyn){const ls=(A.role==='bers'?.1:0)+(A.bersSyn?.08*A.bersSyn:0);const lh=rgHeal(A,d*ls);if(lh)rgPop(RB.R[0].includes(A)?0:1,'+'+lh,'heal')}if(RB.mod==='vamp')rgHeal(A,d*.2);D.lastHit=d;D.taken=(D.taken||0)+d;if(A.acExec&&D.hp>0&&D.hp<fMax(D)*.15){D.hp=0;note+=' · 🗡️ ประหาร!'}if(D.hp>0&&!rgCCImm(D)){if(pa.hitStun&&rgR()<pa.hitStun){D.st.stun=1;note+=' · หัวเราะจนมึน!'}else if(critHit&&rgFx(D.p).qk.critRant&&rgR()<rgFx(D.p).qk.critRant){D.st.stun=1;note+=' · บ่นแรงจนเสียเทิร์น'}}if(D.hp<=0&&pd.faith&&!D.faithUsed){D.faithUsed=true;D.hp=1;note+=' · 🙏 ศรัทธา! รอดด้วย 1 HP'}if(pd.rageHit)D.rageHit=Math.min(pd.rageHit[1],(D.rageHit||0)+pd.rageHit[0]);if(pa.poison&&D.hp>0&&!D.st.immune&&!D.st.poison){D.st.poison=pa.poison.slice();if(rgFx(D.p).qk.sticky)D.st.poison[0]++}if(((pa.lifesteal||0)+(A.acLs||0))&&A.hp>0){const h=rgHeal(A,d*((pa.lifesteal||0)+(A.acLs||0)));if(h)note+=` · ดูดเลือด ${h}`}rgAddU(D,d*.5);
  if(s.counter&&d>0){const r=Math.round(d*s.counter);A.hp-=r;s.counter=0;note+=` · สวนกลับ ${r}`;rgPop(a,'-'+r)}
  const qd=rgFx(D.p).qk;if(qd.enLoss&&rgR()<qd.enLoss[0])rgAddU(D,-qd.enLoss[1]);
  rgPop(1-a,(crit?'💥':'')+'-'+d,crit?'crit':'');if(crit)rgCritFx(a,d);
  return `${crit?'คริติคอล! ':''}${nm1(D.p.name)} เสีย ${d}${note}`;
}
function rgApply(a,e,label){
  const A=F_(a),D=F_(1-a),out=[];
  const pierce=!!e.pierce,crit=!!e.critSure;
  if(e.heal){const h=rgHeal(A,e.heal);if(h){rgPop(a,'+'+h,'heal');out.push(`ฟื้น ${h}`)}}
  if(e.healPct){const h=rgHeal(A,fMax(A)*e.healPct);if(h){rgPop(a,'+'+h,'heal');out.push(`ฟื้น ${h}`)}}
  if(e.healTeam){RB.R[a].forEach(x=>{if(x.hp>0)rgHeal(x,fMax(x)*e.healTeam*(x===A?1:rgAllyHeal(x)))});out.push(`ทีมฟื้น ${Math.round(e.healTeam*100)}%`)}
  if(e.benchHeal||e.benchUlt){RB.R[a].forEach((x,k)=>{if(k!==RB.idx[a]&&x.hp>0){if(e.benchHeal)rgHeal(x,fMax(x)*e.benchHeal*rgAllyHeal(x));if(e.benchUlt)rgAddU(x,e.benchUlt)}});out.push('ส่งพลังให้ตัวสำรอง')}
  if(e.mana){rgAddM(A,e.mana);out.push(`Mana +${e.mana}`)}
  if(e.ult){rgAddU(A,e.ult);out.push(`Ult +${e.ult}`)}
  if(e.selfDmg){A.hp=Math.max(1,A.hp-e.selfDmg);out.push(`เสีย ${e.selfDmg} HP`)}
  if(e.shield){const sh=Math.min(1,e.shield+(rgFx(A.p).pa.shieldUp||0));A.st.shield=Math.max(A.st.shield||0,sh);out.push(`โล่ ${Math.round(sh*100)}%`)}
  if(e.guard){A.st.shield=Math.max(A.st.shield||0,Math.min(1,.6+(rgFx(A.p).pa.shieldUp||0)));out.push('ตั้งการ์ด')}
  if(e.invuln){A.st.invuln=1;out.push('ไม่รับดาเมจ')}
  if(e.dodgeNext){A.st.dodgeNext=1;out.push('พร้อมหลบ')}
  if(e.counter){A.st.counter=e.counter;out.push('ท่าสวนกลับ')}
  if(e.critNext){A.st.critNext=1;out.push('ครั้งหน้าคริติคอล')}
  if(e.critBuff){A.st.critB=e.critBuff.slice();out.push('คริติคอลขึ้น')}
  if(e.buff){A.st.buff=e.buff.slice();out.push(`ดาเมจ +${Math.round(e.buff[0]*100)}%`)}
  if(e.vuln){A.st.vuln=e.vuln.slice()}
  if(e.regenT){A.st.regen=e.regenT.slice()}
  if(e.stackDmg){A.stack=Math.min(.6,A.stack+e.stackDmg);out.push(`ดาเมจสะสม +${Math.round(A.stack*100)}%`)}
  if(e.statBuff){A.tmp[e.statBuff[0]]+=e.statBuff[1];out.push(`${LABELS[e.statBuff[0]]} +${e.statBuff[1]}`)}
  if(e.cleanse){['stun','conf','blind','bleed','vuln'].forEach(k=>delete A.st[k]);out.push('ล้างสถานะ')}
  if(e.resetHeavy){A.cdH=0}
  if(e.resetCd){A.cdH=0;A.cdS=[0,0];out.push('รีเซ็ตคูลดาวน์')}
  if(e.copy){const ls=D.lastSkill;if(ls){out.push(`ก๊อปท่าศัตรู!`);out.push(...rgApply(a,ls))}else out.push('ศัตรูยังไม่ได้ใช้สกิล')}
  if(e.undo){const h=rgHeal(A,Math.min(e.undo,A.lastHit||0));if(h)rgPop(a,'+'+h,'heal');out.push(h?`ย้อนดาเมจ ฟื้น ${h}`:'ไม่มีอะไรให้ย้อน')}
  if(e.pay){const pr=RB.mode&&RB.mode!=='rogue';if(a!==0||pr||RS.coins>=e.pay[0]){if(a===0&&!pr)RS.coins-=e.pay[0];A.st.shield=Math.max(A.st.shield||0,e.pay[1]);rgHeal(A,e.pay[2]);out.push(`จ่าย ${e.pay[0]} เหรียญ · โล่ ${Math.round(e.pay[1]*100)}% ฟื้น ${e.pay[2]}`)}else out.push('เงินไม่พอ')}
  if(e.randSkill){const pool=Object.values(RG_SK2).flat().filter(x=>!x.e.randSkill&&!x.e.copy),sk=rgPick(pool);out.push(`สุ่มได้ท่า "${sk.n}"`);out.push(...rgApply(a,sk.e))}
  if(e.randUlt){const pool=Object.values(Object.assign({},FX,RGFX)).map(f=>f.ul).filter(u=>!u.randUlt),u=rgPick(pool);out.push(`สุ่มได้อัลติ "${u.n}" ×${e.randUlt}`);A.tmpMul=e.randUlt;out.push(...rgApply(a,u));A.tmpMul=1}
  if(e.cardDraw){const r=Math.floor(rgR()*3);if(r===0){out.push('จั่วได้ ⚔️');out.push(rgHitF(a,20))}else if(r===1){const h=rgHeal(A,20);out.push(`จั่วได้ ❤️ ฟื้น ${h}`)}else{rgAddM(A,40);out.push('จั่วได้ 💧 Mana +40')}}
  if(e.gamble){if(rgR()<e.gamble[0]){out.push('ดวงเข้าข้าง!');out.push(rgHitF(a,e.gamble[1]))}else{A.hp=Math.max(1,A.hp-e.gamble[2]);rgPop(a,'-'+e.gamble[2]);out.push(`ดวงเยิน! โดนตัวเอง ${e.gamble[2]}`)}}
  if(e.mpSteal){const m=Math.min(D.mp,e.mpSteal);rgAddM(D,-m);rgAddM(A,m);out.push(`ดูด Mana ${m}`)}
  if(e.teamRegen){RB.R[a].forEach(x=>{if(x.hp>0)x.st.regen=e.teamRegen.slice()});out.push(`ทั้งทีมฟื้น ${e.teamRegen[1]} HP/เทิร์น`)}
  if(e.mpRegen){A.st.mpRegen=e.mpRegen.slice();out.push(`Mana +${e.mpRegen[1]}/เทิร์น`)}
  if(e.teamStat){const [i,v,n]=e.teamStat;RB.R[a].forEach(x=>{if(x.hp>0){if(x.tStat)x.tmp[x.tStat[0]]-=x.tStat[1];x.tmp[i]+=v;x.tStat=[i,v,n]}});out.push(`ทั้งทีม ${LABELS[i]} +${v} ${n} เทิร์น`)}
  if(e.teamShield){RB.R[a].forEach(x=>{if(x.hp>0)x.st.shield=Math.max(x.st.shield||0,e.teamShield)});out.push(`ทั้งทีมโล่ ${Math.round(e.teamShield*100)}%`)}
  if(e.teamCleanse){RB.R[a].forEach(x=>{if(x.hp>0){['stun','conf','blind','bleed','poison','silence','vuln','weak','selfHit'].forEach(k=>delete x.st[k]);x.st.immune=Math.max(x.st.immune||0,e.teamCleanse)}});out.push('ทั้งทีมล้างสถานะ · กันสถานะ')}
  if(e.healLow){const c=RB.R[a].filter(x=>x.hp>0).sort((x,y)=>x.hp/fMax(x)-y.hp/fMax(y))[0];if(c){const h=rgHeal(c,fMax(c)*e.healLow*(c===A?1:rgAllyHeal(c)));if(c===A)rgPop(a,'+'+h,'heal');out.push(`${nm1(c.p.name)} ฟื้น ${h}`)}}
  if(e.stealBuff){const ks=['buff','critB','shield','regen','immune','blockN','untouch','counter','dodgeNext'].filter(k=>D.st[k]);if(ks.length){const k=rgPick(ks);A.st[k]=Array.isArray(D.st[k])?D.st[k].slice():D.st[k];delete D.st[k];out.push('ขโมยบัฟศัตรูมาได้!')}else out.push('ศัตรูไม่มีบัฟให้ขโมย')}
  let base=0;if(e.dmg)base=e.dmg[0]+(e.dmg[1]!==undefined?rgSv(A,e.dmg[1])*e.dmg[2]:0);
  if(e.hvStack){base+=(A.hvN||0)*e.hvStack;A.hvN=(A.hvN||0)+1}
  if(e.execDbl&&D.hp<fMax(D)*e.execDbl){base*=2;out.push('ซ้ำตอนล้ม! ×2')}
  const hp0=D.hp;
  if(e.coinDmg)base+=Math.min(e.coinDmg[1],Math.floor((a===0?RS.coins:80)/10)*e.coinDmg[0]);
  if(e.rage)base+=e.rage*(1-A.hp/fMax(A));if(e.rand)base=e.rand[0]+rgR()*(e.rand[1]-e.rand[0]);
  if(base)out.push(rgHitF(a,base,{pierce,critSure:crit}));
  if(e.lifesteal&&hp0>D.hp){const h=rgHeal(A,(hp0-Math.max(0,D.hp))*e.lifesteal);if(h){rgPop(a,'+'+h,'heal');out.push(`ดูดเลือด ${h}`)}}
  if(e.hits)for(let k=0;k<e.hits[0]&&D.hp>0;k++)out.push(rgHitF(a,e.hits[1]));
  if(e.teamHits){const n=Math.max(2,1+RB.R[a].filter(x=>x!==A&&x.hp>0).length);out.push(`เพื่อน ${n} คนรุมช่วย!`);for(let k=0;k<n&&D.hp>0;k++)out.push(rgHitF(a,e.teamHits))}
  const ccOK=!rgCCImm(D);
  if(e.stun&&D.hp>0){if(ccOK){D.st.stun=e.stun;out.push(`${nm1(D.p.name)} มึน`)}else out.push('ศัตรูกันมึน')}
  if(e.stunChance&&D.hp>0&&rgR()<e.stunChance&&ccOK){D.st.stun=1;out.push(`${nm1(D.p.name)} มึน`)}
  if(e.silence&&D.hp>0){if(ccOK){D.st.silence=e.silence;out.push(`${nm1(D.p.name)} ใบ้ ${e.silence} เทิร์น`)}else out.push('ศัตรูกันใบ้')}
  if(e.execute&&D.hp>0&&D.hp<fMax(D)*e.execute){D.hp=0;rgPop(1-a,'Alt+F4','crit');out.push(`${nm1(D.p.name)} ถูกปิดโปรแกรม!`)}
  if(e.poisonE&&D.hp>0&&!D.st.immune){D.st.poison=e.poisonE.slice();out.push(`${nm1(D.p.name)} เหม็นหนัก`)}
  if(e.conf&&D.hp>0&&rgFx(D.p).pa.noConf)out.push(`${nm1(D.p.name)} จำเก่ง ไม่สับสน`);
  else if(e.conf&&D.hp>0){if(ccOK){D.st.conf=e.conf;out.push(`${nm1(D.p.name)} สับสน`)}else out.push('ศัตรูกันสับสน')}
  if(e.blind&&D.hp>0){if(ccOK){D.st.blind=e.blind.slice();out.push(`${nm1(D.p.name)} ตาพร่า`)}else out.push('ศัตรูกันตาพร่า')}
  if(e.bleed&&D.hp>0){if(!D.st.immune){D.st.bleed=e.bleed.slice();out.push(`${nm1(D.p.name)} เลือดออก`)}}
  if(rgFx(D.p).qk.sticky&&D.hp>0){if(e.conf&&D.st.conf)D.st.conf++;if(e.silence&&D.st.silence)D.st.silence++;if(e.blind&&D.st.blind)D.st.blind[0]++;if(e.bleed&&D.st.bleed)D.st.bleed[0]++;if(e.poisonE&&D.st.poison)D.st.poison[0]++;if(e.conf||e.silence||e.blind||e.bleed||e.poisonE)out.push(`${nm1(D.p.name)} จำแล้วลืมยาก (ติดนานขึ้น)`)}
  if(e.manaEnemy){rgAddM(D,-e.manaEnemy);out.push(`ศัตรู Mana −${e.manaEnemy}`)}
  if(e.ultEnemy||e.drain){rgAddU(D,-(e.ultEnemy||e.drain));out.push(`ศัตรู Ult −${e.ultEnemy||e.drain}`)}
  if(e.cdEnemy){D.cdH+=e.cdEnemy;D.cdS=D.cdS.map(x=>x+e.cdEnemy);out.push(`คูลดาวน์ศัตรู +${e.cdEnemy}`)}
  if(e.atkDown){D.st.atkDown=e.atkDown;out.push('ศัตรูโจมตีอ่อนลง')}
  if(e.vulnE&&D.hp>0){D.st.vuln=e.vulnE.slice();out.push(`${nm1(D.p.name)} รับดาเมจ +${Math.round(e.vulnE[0]*100)}%`)}
  if(e.weakE&&D.hp>0&&!D.st.immune){D.st.weak=e.weakE.slice();out.push(`${nm1(D.p.name)} ดาเมจ −${Math.round((1-e.weakE[0])*100)}%`)}
  if(e.skipChance&&D.hp>0){if(rgR()<e.skipChance&&ccOK){D.st.stun=1;out.push(`${nm1(D.p.name)} ตามไปเที่ยว ข้ามเทิร์น`)}else out.push('ศัตรูไม่ไปด้วย')}
  if(A.role==='buff'&&['buff','critBuff','regenT','mpRegen','teamRegen','teamStat'].some(k=>e[k]))RB.R[a].forEach(x=>{RG_BUFFK.forEach(k=>{const v=x.st[k];if(Array.isArray(v))v[k==='regen'||k==='mpRegen'?0:1]++});if(x.tStat)x.tStat[2]++});
  if(A.role==='ctrl'&&D.hp>0&&['conf','silence','blind','weakE','vulnE','bleed','poisonE'].some(k=>e[k]))RG_DEBK.forEach(k=>{const v=D.st[k];if(typeof v==='number'&&v>0)D.st[k]++;else if(Array.isArray(v))v[k==='bleed'||k==='poison'?0:1]++});
  if(e.random){const r=Math.floor(rgR()*4);if(r===0)out.push(rgHitF(a,25));if(r===1){rgHeal(A,20);out.push('ฟื้น 20')}if(r===2){rgAddM(A,40);out.push('Mana +40')}if(r===3){A.st.stun=1;out.push('อารมณ์เสีย มึนตัวเอง')}}
  return out;
}
function rgBegin2(){if(RB&&RB.gone)return;if(RB&&!RB.bdOk){RB.bdOk=1;try{bdayTB()}catch(e){}}if(RB&&RB.mode!=='auto'&&rgRival()){RB.rivN=(RB.rivN||0)+1;if(RB.rivN===1)RB.log.push('⚠️ คู่ปรับเจอกัน! ดาเมจ ×1.5 · สกิลถูกลง 10 Mana · คูลดาวน์ −1')}if((RB.mode==='cpu'||RB.mode==='2p')&&qbEvTick())return;
  const t=RB.turn,F=F_(t),s=F.st,pa=rgFx(F.p).pa;
  if(F.cdH)F.cdH--;if(F.cdG)F.cdG--;if(s.untouch&&--s.untouch<=0)delete s.untouch;if(s.selfHit&&--s.selfHit<=0)delete s.selfHit;F.cdS=F.cdS.map(x=>x?x-1:0);
  ['shield','invuln','counter'].forEach(k=>delete s[k]);
  F.turnN=(F.turnN||0)+1;const q2=rgFx(F.p).qk;if(q2.hungry&&F.turnN%q2.hungry[0]===0){F.hp=Math.max(1,F.hp-q2.hungry[1]);RB.log.push(`${F.p.name} หิวข้าว −${q2.hungry[1]} HP`)}if(F.acRegen)rgHeal(F,F.acRegen);if(rgHas(F,'thaitea'))rgAddM(F,3);if(rgHas(F,'pstone'))rgAddM(F,10);if(rgHas(F,'alarm')&&F.turnN%3===0)rgAddM(F,20);if(s.weak&&--s.weak[1]<=0)delete s.weak;if(rgHas(F,'examcal')&&F.turnN===7){const E=F_(1-t);E.hp-=30;RB.log.push(`📅 ปฏิทินสอบ! ${E.p.name} โดน 30`);if(E.hp<=0){rgDraw();return rgEnd()}}if(q2.talk&&F.turnN%q2.talk===0)RB.log.push(`${F.p.name} พูดเยอะ ไม่ฟื้น Mana`);else rgAddM(F,5+(rgHas(F,'salt')?5:0));
  if(pa.glitchTurn&&rgR()<pa.glitchTurn){const g=Math.floor(rgR()*4),E=F_(1-t);let m='';if(g===0){rgHeal(F,fMax(F)*.15);m='ฟื้น 15%'}else if(g===1){rgAddM(F,30);m='Mana +30'}else if(g===2){rgAddU(F,20);m='Ult +20'}else{const p1=F.hp/fMax(F),p2=E.hp/fMax(E);F.hp=Math.max(1,Math.round(p2*fMax(F)));E.hp=Math.max(1,Math.round(p1*fMax(E)));m='สลับ % HP กับศัตรู!'}RB.log.push(`⚠️ นีโม่! กลิตช์: ${m}`)}
  if(rgHas(F,'regen'))rgHeal(F,3);if(pa.regen)rgHeal(F,pa.regen);if(F.role==='heal')RB.R[t].forEach(x=>{if(x!==F&&x.hp>0)x.hp=Math.min(fMax(x),x.hp+3)});if(s.regen){rgHeal(F,s.regen[1]);if(--s.regen[0]<=0)delete s.regen}if(s.mpRegen){rgAddM(F,s.mpRegen[1]);if(--s.mpRegen[0]<=0)delete s.mpRegen}if(F.tStat&&--F.tStat[2]<0){F.tmp[F.tStat[0]]-=F.tStat[1];F.tStat=null}
  if(pa.stack)F.stack=Math.min(.6,F.stack+pa.stack);
  ['buff','vuln','critB'].forEach(k=>{if(s[k]&&--s[k][1]<=0)delete s[k]});
  if(s.immune&&--s.immune<=0)delete s.immune;
  RB.usedCons=false;
  {const qm=rgFx(F.p).qk.mystery;if(qm&&rgR()<qm[0]){rgAddM(F,-qm[1]);RB.log.push(`${F.p.name}: เกิดเรื่องไม่คาดคิด Mana −${qm[1]}`)}}
  if(s.poison){F.hp-=s.poison[1];RB.log.push(`${F.p.name} เหม็น −${s.poison[1]}`);if(--s.poison[0]<=0)delete s.poison;if(F.hp<=0){rgDraw();return rgEnd()}}
  if(s.bleed){F.hp-=s.bleed[1];RB.log.push(`${F.p.name} เลือดออก −${s.bleed[1]}`);if(--s.bleed[0]<=0)delete s.bleed;if(F.hp<=0){rgDraw();return rgEnd()}}
  if(s.stun){if(--s.stun<=0)delete s.stun;RB.msg=`💫 ${esc(nm1(F.p.name))} มึน เสียเทิร์น`;RB.log.push(`${F.p.name} มึน`);rgDraw();RB.busy=true;setTimeout(()=>{RB.busy=false;rgNext()},O.anim?1000:120);return}
  RB.msg='';rgDraw();if(RB.mode==='auto')rgAI(t);else if(t===1&&RB.mode!=='2p')rgAI();else if(t===0&&RG_AUTO&&RB.mode!=='2p')rgAI(0);
}
async function rgAct(a){
  if(!RB)return;if(a==='autoT'||a==='spdT'){}else if(RB.busy)return;const t=RB.turn,F=F_(t),D=F_(1-t);
  if(a==='autoT'){RG_AUTO=!RG_AUTO;try{localStorage.setItem('rgAuto',RG_AUTO?'1':'')}catch(e){}rgDraw();if(RG_AUTO&&RB.turn===0&&!RB.busy)rgAI(0);return}
  if(a==='spdT'){RG_SPD=RG_SPD>=3?1:RG_SPD+1;try{localStorage.setItem('rgSpd',RG_SPD)}catch(e){}return rgDraw()}
  if(a[0]==='c'){const j=+a.slice(1);RB.coSel=RB.coSel===j?null:j;return rgDraw()}
  if(a[0]==='C'){RB.coSel=null;return rgCons(+a.slice(1))}
  if(a==='coX'){RB.coSel=null;return rgDraw()}
  if(a[0]==='w'){const k=+a.slice(1),nw=RB.R[t][k];if(!nw||nw.hp<=0)return;RB.busy=true;const free=RB.freeSwap||(rgHas(nw,'phone')&&!nw.freeSwapUsed);
    if(rgHas(nw,'phone'))nw.freeSwapUsed=true;RB.freeSwap=false;RB.idx[t]=k;RB.msg=`🔄 ${esc(nm1(nw.p.name))} ลงสนาม${free?' (ไม่เสียเทิร์น)':''}`;RB.log.push(`สลับเป็น ${nw.p.name}`);rgDraw();await sleep(700);RB.busy=false;if(free){RB.msg='';rgDraw();return}return rgEnd()}
  const pa=rgFx(F.p).pa,qa=rgFx(F.p).qk,sk=rgSkOf(F.p);
  if(a==='h'&&(F.cdH||F.mp<rgHvCost(F)))return;
  if(a==='g'&&F.cdG)return;
  if(a[0]==='s'){const k=+a[1];if(F.cdS[k]||F.mp<rgSkCost(F,k))return}
  if(a==='u'&&F.ult<rgUltNeed(F))return;
  if(a==='t'&&(F.ult<rgUltNeed(F)||F.trumpUsed||!rgTrumpOK(t,F)))return;
  RB.busy=true;const lines=[],nm=nm1(F.p.name);
  const skipT=(m)=>{RB.msg=esc(m);RB.log.push(m);rgDraw();return sleep(900).then(rgEnd)};
  if(qa.skip&&rgR()<qa.skip){if(qa.skipMana)rgAddM(F,-qa.skipMana);if(qa.skipUlt)rgAddU(F,qa.skipUlt);return skipT(`${nm}: ${qa.n}! เสียเทิร์น${qa.skipMana?` · Mana −${qa.skipMana}`:''}`)}
  if(qa.sleep&&rgR()<qa.sleep[0]){rgHeal(F,qa.sleep[1]);return skipT(`💤 ${nm} หลับ! เสียเทิร์น (ฟื้น ${qa.sleep[1]})`)}
  if(F.st.silence){if(a!=='q'){a='q';lines.push(`🤐 ${nm} ใบ้ ใช้ได้แค่โจมตีเร็ว`)}if(--F.st.silence<=0)delete F.st.silence}
  if(qa.glitchMove&&rgR()<qa.glitchMove){const o=['q'];if(!F.cdH&&F.mp>=rgHeavyCost(F))o.push('h');[0,1].forEach(k=>{if(!F.cdS[k]&&F.mp>=sk[k].mp)o.push('s'+k)});if(F.ult>=rgUltNeed(F))o.push('u');a=rgPick(o);lines.push('⚠️ นีโม่! ท่ากลิตช์')}
  if(a[0]==='s'&&qa.skillFail&&rgR()<qa.skillFail){a='q';lines.push(`${qa.n}! สกิลกลายเป็นโจมตีเร็ว`)}
  if(F.st.conf){F.st.conf--;if(!F.st.conf)delete F.st.conf;if(rgR()<.5)return skipT(`😵 ${nm} สับสน ทำอะไรไม่ถูก`)}
  if(a!=='q'&&a!=='u'&&qa.confused&&rgR()<qa.confused){a='q';lines.push(`${qa.n}! กลายเป็นโจมตีเร็ว`)}
  if(a==='q'&&qa.toHeavy&&!F.cdH&&F.mp>=rgHeavyCost(F)&&rgR()<qa.toHeavy){a='h';lines.push(`${qa.n}! เปลี่ยนเป็นโจมตีหนัก`)}
  const miss=(qa.miss||0)+((qa.missLow&&F.hp<fMax(F)/2)?qa.missLow:0);
  const atk=(b,o)=>{if(miss&&rgR()<miss){rgPop(1-t,'พลาด!','miss');return `${nm} พลาด (${qa.n})`}if(qa.backfire&&rgR()<qa.backfire[0]){F.hp=Math.max(1,F.hp-qa.backfire[1]);rgPop(t,'-'+qa.backfire[1]);return `${nm} ดวงเยิน! โดนตัวเอง ${qa.backfire[1]}`}return rgHitF(t,b,o)};
  if(a==='q'){const b=rgQuick(F);if(pa.double){lines.push(atk(b*.6,{pierce:!!pa.nosePierce}));if(D.hp>0)lines.push(atk(b*.6))}else lines.push(atk(b));rgAddM(F,10);rgAddU(F,5)}
  else if(a==='g'){F.cdG=3;const sh=Math.min(1,.6+(pa.shieldUp||0)+(F.role==='tank'?.15:0));F.st.shield=Math.max(F.st.shield||0,sh);const h=rgHeal(F,fMax(F)*(rgHas(F,'gown')?.15:.05));rgAddM(F,25);rgAddU(F,3);if(qa.guardCost)F.hp=Math.max(1,F.hp-qa.guardCost);if(h)rgPop(t,'+'+h,'heal');lines.push(`🛡️ ${nm} ตั้งการ์ด (โล่ ${Math.round(sh*100)}%${h?`, ฟื้น ${h}`:''}, Mana +25)`)}
  else if(a==='h'&&hvOf(F.p)){const hv=hvOf(F.p);F.cdH=Math.max(1,hv.cd-(rgHas(F,'sheet')?1:0))+1;rgAddM(F,-rgHvCost(F));RB.msg=`${hv.ic} <b>${esc(hv.n)}</b>`;rgDraw();await sleep(500);lines.push(`${hv.ic} ${hv.n}`);lines.push(...rgApply(t,hv.e));rgAddU(F,8)}
  else if(a==='h'){F.cdH=Math.max(1,3+(pa.heavyCd||0)-(rgHas(F,'sheet')?1:0))+1;rgAddM(F,-rgHeavyCost(F));lines.push(atk(rgHeavy(F)));rgAddU(F,8);if(qa.cost){F.hp=Math.max(1,F.hp-qa.cost)}}
  else if(a[0]==='s'){const k=+a[1],s=sk[k];F.cdS[k]=Math.max(1,s.cd+(qa.guardCd||0)-(pa.cdDown||0)-(rgRival()?1:0)-(RB.mod==='cd'?1:0)-(F.acCd||0)-(k===1&&rgHas(F,'dutywatch')?1:0))+1;rgAddM(F,-rgSkCost(F,k));lines.push(`✦ ${s.n}`);rgDraw();if(!s.e.copy)F.lastSkill=s.e;lines.push(...rgApply(t,s.e));if(F.st.dbl&&D.hp>0){delete F.st.dbl;lines.push('📑 สำเนาอีกชุด!');lines.push(...rgApply(t,s.e))}rgAddU(F,5);if(qa.cost&&s.mp)F.hp=Math.max(1,F.hp-qa.cost)}
  else if(a==='t'){const tr=trumpOf(F.p);F.ult=0;F.trumpUsed=true;RB.msg=`🃏 <b>${esc(tr.ic+' '+tr.n)}</b>`;rgDraw();await sleep(800);lines.push(`🃏 ไพ่ตาย ${tr.ic} ${tr.n}`);lines.push(...rgTrumpApply(t,F.p.name))}
  else if(a==='u'){const u=rgFx(F.p).ul;F.ult=0;RB.msg=`⚡ <b>${esc(u.n)}</b>`;rgDraw();await sleep(600);lines.push(`⚡ ${u.n}`);if((F.star||1)>=4)F.tmpMul=1.3;lines.push(...rgApply(t,u));F.tmpMul=1}
  if(a!=='u')rgAddU(F,pa.enGain||0);
  if(pa.benchEn)RB.R[t].forEach((x,k)=>{if(k!==RB.idx[t]&&x.hp>0)rgAddU(x,pa.benchEn)});
  if(pa.drainAct&&D.hp>0){rgAddM(D,-pa.drainAct[0]);rgAddM(F,pa.drainAct[1])}
  RB.msg=lines.map(esc).join('<br>');RB.log.push(`${rgWho(t)} · ${lines.join(' · ')}`);rgDraw();await sleep(1000);rgEnd();
}
async function rgCons(j){
  const BG=rgBag(),id=BG[j];if(!id||RB.usedCons)return;const F=F_(0),D=F_(1);let msg='';
  if(id==='adren'){msg=`ฟื้น ${rgHeal(F,fMax(F)*.35)}`}
  else if(id==='coffee'){rgAddM(F,50);msg='Mana +50'}
  else if(id==='rice'){RB.R[0].forEach(x=>{if(x.hp>0)rgHeal(x,fMax(x)*.2)});msg='ทีมฟื้น 20%'}
  else if(id==='boost'){const x=rgFx(F.p).pa.cardX2?2:1;F.ult=Math.min(100,F.ult+40*x);msg=`Ult +${40*x}`}
  else if(id==='yadom'){['stun','conf','blind','bleed'].forEach(k=>delete F.st[k]);msg='ล้างสถานะ'}
  else if(id==='poy'){F.st.immune=3;['stun','conf','bleed'].forEach(k=>delete F.st[k]);msg='กัน CC/เลือดออก 3 เทิร์น'}
  else if(id==='leave'){if(RB.kind==='boss'||RB.mode==='tower')return;BG.splice(j,1);RB.log.push('ใช้ใบลา ข้ามไฟต์');rgFinish('skip');return}
  else if(id==='retake'){D.hp-=30;rgPop(1,'-30');msg='ศัตรูเสีย 30'}
  else if(id==='key'){F.st.critNext=1;msg='ครั้งหน้าคริติคอล'}
  else if(id==='sign'){RB.freeSwap=true;msg='สลับครั้งหน้าฟรี'}
  else if(id==='opd'){const x=RB.R[0].some(m=>m.hp>0&&rgFx(m.p).pa.procto)?2:1;D.st.stun=x;msg=x>1?'ดวงพร็อกโต! ศัตรูข้าม 2 เทิร์น':'ศัตรูข้ามเทิร์นถัดไป'}
  else if(id==='angel'){F.st.shield=1;if(rgFx(F.p).pa.cardX2){F.st.dodgeNext=1;msg='กันการโจมตี 2 ครั้งถัดไป'}else msg='กันการโจมตีครั้งถัดไปเต็มๆ'}
  else if(id==='redpen'){RB.R[1].forEach(x=>x.tmp=x.tmp.map(v=>v-.5));msg='ศัตรูทุกค่าพลัง −0.5'}
  else if(id==='milk'){rgHeal(F,fMax(F)*.15);rgAddM(F,20);msg='ฟื้น 15% Mana +20'}
  else if(id==='noodle'){rgHeal(F,10);rgAddU(F,25);msg='ฟื้น 10 Ult +25'}
  else if(id==='plaster'){delete F.st.bleed;delete F.st.poison;rgHeal(F,10);msg='ล้างแผล ฟื้น 10'}
  else if(id==='megaphone'){if(!rgCCImm(D)){D.st.conf=2;msg='ศัตรูสับสน'}else msg='ศัตรูกันสับสน'}
  else if(id==='extinguisher'){F.st.shield=Math.max(F.st.shield||0,.8);rgAddM(D,-20);msg='โล่ 80% ศัตรู Mana −20'}
  else if(id==='chalk'){RB.R[1].forEach(x=>{if(x.hp>0)x.hp=Math.max(x===D?0:1,x.hp-20)});rgPop(1,'-20');msg='ศัตรูทุกคนโดน 20'}
  else if(id==='giant'){F.st.triple=1;msg='ครั้งหน้าดาเมจ ×3'}
  else if(id==='weaken'){D.st.weak=[.7,3];msg='ศัตรูอ่อนแรง 3 เทิร์น'}
  else if(id==='randbox'){const BG2=rgBag();for(let k=0;k<3;k++){if(BG2.length<9)BG2.push(rgPick(Object.keys(RG_CO).filter(x=>!['randbox','leave'].includes(x))))}msg='ได้ของใช้สุ่ม 3 ชิ้น'}
  else if(id==='photo'){RB.R[0].forEach(x=>{if(x.hp>0)rgAddU(x,20)});msg='ทั้งทีม Ult +20'}
  else if(id==='fairy'){RB.msg='🚑 รถพยาบาลจะมาเองเมื่อโดน K.O.';rgDraw();return}
  else if(id==='copypot'){F.st.dbl=1;msg='สกิลถัดไปทำงาน 2 ครั้ง'}
  else if(id==='ticket'){const dead=RB.R[0].find(x=>x.hp<=0);if(!dead){RB.msg='ไม่มีใครให้ชุบชีวิต';rgDraw();return}dead.hp=Math.round(fMax(dead)*.5);dead.dead=false;msg=`${nm1(dead.p.name)} กลับมาแล้ว`}
  if(rgFx(F.p).pa.consUlt){rgAddU(F,rgFx(F.p).pa.consUlt);msg+=` · Ult +${rgFx(F.p).pa.consUlt}`}
  BG.splice(j,1);RB.usedCons=true;RB.msg=`🧪 ${esc(RG_CO[id].n)}: ${esc(msg)}`;RB.log.push(`ใช้ ${RG_CO[id].n}: ${msg}`);rgDraw();
  if(D.hp<=0){RB.busy=true;await sleep(700);rgEnd()}
}
function rgEnd(){if(RB&&RB.gone)return;
  for(const t of [0,1]){const F=F_(t);if(F.hp<=0){
    if(rgHas(F,'lizard')&&!F.lizUsed){F.lizUsed=true;F.hp=Math.round(fMax(F)*.5);RB.log.push(`💓 AED! ${F.p.name} ฟื้นคืนชีพ 50%`);continue}
    if(t===0&&(!RB.mode||RB.mode==='rogue'||RB.mode==='tower')&&rgBag().includes('fairy')){rgBag().splice(rgBag().indexOf('fairy'),1);F.hp=Math.round(fMax(F)*.3);RB.log.push(`🚑 รถพยาบาลมาทัน! ${F.p.name} ฟื้น 30%`);continue}
    if(t===0&&rgHas(F,'last')&&!F.ls){F.ls=true;F.hp=Math.round(fMax(F)*.5);RB.log.push(`🔥 ${F.p.name} Last Stand! ฟื้น 50%`);continue}
    RB.log.push(`${F.p.name} K.O.!`);const carry=F.ult+(rgFx(F.p).pa.onDeathEn||0);F.ult=0;
    const nx=RB.R[t].findIndex(x=>x.hp>0);if(nx<0)return rgFinish(t===1?'win':'lose');
    RB.idx[t]=nx;rgAddU(RB.R[t][nx],carry);RB.log.push(`${RB.R[t][nx].p.name} ลงสนามทันที`)}}
  rgNext();
}
function rgNext(){RB.busy=false;RB.turn=1-RB.turn;rgBegin2()}
async function rgAI(t=1){
  RB.busy=true;rgDraw();await sleep(850);if(!RB||RB.gone)return;const A=F_(t),D=F_(1-t),sk=rgSkOf(A.p);let a='q';
  const bench=RB.R[t].map((x,k)=>({x,k})).filter(o=>o.k!==RB.idx[t]&&o.x.hp>0).sort((p,q)=>q.x.hp/fMax(q.x)-p.x.hp/fMax(p.x));
  const ready=[0,1].filter(k=>!A.cdS[k]&&A.mp>=rgSkCost(A,k));
  if(A.ult>=rgUltNeed(A))a=(!A.trumpUsed&&rgTrumpOK(t,A)&&(A.hp<fMax(A)*.45||rgR()<.3))?'t':'u';
  else if(!A.cdG&&((A.hp<fMax(A)*.4&&rgR()<.4)||(A.mp<20&&rgR()<.5)))a='g';
  else if(A.hp<fMax(A)*.25&&bench.length&&bench[0].x.hp>fMax(bench[0].x)*.6&&rgR()<.4)a='w'+bench[0].k;
  else if(ready.length&&rgR()<.55)a='s'+rgPick(ready);
  else if(!A.cdH&&A.mp>=rgHvCost(A)&&rgR()<.6)a='h';
  RB.busy=false;rgAct(a);
}
async function rgFinish(r){
  if(RB.mode&&RB.mode!=='rogue')return cbFinish(r==='win'?0:1);
  const res=RB.res,kind=RB.kind;
  const lost=r==='lose';
  RB.R[0].forEach(m=>{m.st={};m.tmp=[0,0,0,0,0];m.stack=0;if(m.hp<=0){if(lost){m.hp=0;m.dead=true}else{m.hp=Math.max(1,Math.round(rgMaxHp(m)*.15));m.dead=false;m.revived=true}}});
  RB=null;
  if(lost){res('lose');return}
  if(r==='skip'){await rgInfo('📋 ใบลา','ข้ามไฟต์นี้ไป (ไม่ได้รางวัล)');res('win');return}
  let coins=kind==='boss'?80:kind==='elite'?50:20+Math.floor(rgR()*11)+RS.layer*5;if(RS.team.some(m=>!m.dead&&rgFx(m.p).pa.rich))coins=Math.round(coins*1.25);RS.coins+=coins;
  RS.team.forEach(m=>{if(!m.dead&&!m.revived){m.hp=Math.min(rgMaxHp(m),m.hp+Math.round(rgMaxHp(m)*.15));m.mp=Math.min(100,m.mp+20)}});
  const txt=[`+🪙 ${coins} เหรียญ`,'ทีมพักหายใจ: ฟื้น HP 15% และ Mana +20'];RS.team.forEach(m=>{if(m.revived){txt.push(`${nm1(m.p.name)} ฟื้นจาก K.O. ด้วย HP 15%`);delete m.revived}});
  if(kind==='fight'&&rgR()<.35)txt.push(rgGainCons(rgRandCons(Math.min(2,RS.layer))));
  await rgInfo(kind==='boss'?'👑 ล้มบอสได้!':'🏆 ชนะ!',txt.map(esc).join('<br>'),kind==='boss'?'เลือกรางวัลบอส':(kind==='elite'?'รับไอเทม':'ไปต่อ'));
  if(kind==='elite')await rgGainItem(rgRandItem(Math.min(3,RS.layer+1),2));
  if(kind==='boss'){const ch=rgShuf(Object.keys(RG_IT).filter(k=>RG_IT[k].t>=Math.min(3,RS.layer))).slice(0,3);
    rgScreen(`<p class="rg-t">👑 รางวัลบอส: เลือก 1</p><div class="rg-shop">${ch.map(id=>`<button class="rg-sh t${RG_IT[id].t}" data-v="${id}"><span class="ic">${RG_IT[id].ic}</span><span><b>${esc(RG_IT[id].n)}</b><small>${TIERN[RG_IT[id].t]} · ${esc(RG_IT[id].d)}</small></span></button>`).join('')}</div>`);
    const id=await rgWait('[data-v]');await rgGainItem(id);
    if(RS.layer<3&&rgR()<(RS.layer===1?.3:.2)){const r=RS.layer===1?2:3,p=rgPick(rgSecretPool(r));if(p){const t=await rgOffer(p,r,`👑 มีคนลึกลับเห็นฝีมือ อยากเข้าทีม (${RAR[r]})`);await rgInfo('👑 รางวัลบอส',esc(t))}}}
  res('win');
}

/* ---------- secret characters (Roguelite only) ---------- */
const RAR=['','⚪ Common','🔵 Rare','🟡 Legendary'],RAR_T=[0,19,21,23],RAR_IC=['','⚪','🔵','🟡'];
const SECRET_RAW=[
 ["กันตพิชญ์ ศุภนุกูลสมัย",[4.5,2.5,2.5,3.3,4.2],1,["ทำงานเก่ง","คุยง่าย","เล่นเบสเก่ง"],["กินเยอะ","อ้วน"]],
 ["พชร เพชรโชติ",[4.6,3.3,3,3,3.7],3,["เรียนเก่ง","คุยง่ายกับเพื่อน"],["ถ้าไม่ใช่เพื่อน ไม่มีทางได้ยินเสียง","ดำ"]],
 ["บูรพา อาชากุลวาณิช",[3.8,3.5,2.5,2,4],1,["ชอบประวัติศาสตร์","เรียนใช้ได้","ติดตลก"],["คุยไม่เก่ง"]],
 ["ภูชิสส์กานต์ ปานพรม",[3,3.5,2.8,3.7,3.1],1,["นับถือศาสนาคริสต์"],["ติดเล่น"]],
 ["ปรินทร์ นวลศิริ",[4.2,2.7,3.1,4,4.5],2,["เล่นเกมเก่ง","เขียนโค้ดเป็น","ทำงานด้วยได้ดี"],["นอนเยอะ"]],
 ["ภาสวุฒิ ณ นคร",[4.3,4,2,4,3.4],3,["เตะบอลเก่ง","เรียนเก่ง"],["พูดเยอะ"]],
 ["สิริกร ปิติเจริญกุล",[4,4,3.2,3.8,3.6],2,["เล่นเกมเก่ง","ใช้คอมเก่ง"],["เก็บตัวบ่อย"]],
 ["ปาลินธน์ โชคจินดาชัย",[4.6,3.8,3,3.6,3.7],2,["เรียนเก่ง"],["ดวงเยินจัด","โชคร้าย","ดวงอยู่กับพร็อกโต"]],
 ["นันทวัชร์ บุญเฮง",[3.6,4,3,2.8,3.4],3,["คุยเก่ง","พูดเยอะ"],["มึน","ชอบเถียง","เด๋อๆด๋าๆ"]],
 ["ศตายุ ไพรจรุงสิทธิ์",[4,3.5,3,3.8,3.4],2,["รวย","ชอบไปเชียงใหม่","เรียนใช้ได้","คุยสนุก"],["ติดเมียจัด"]],
 ["บุญกัญจน์ อร่ามรุ่งโรจน์",[2.8,2.6,2.4,3.4,2],1,["รวย","เล่นเกมการ์ดเก่ง"],["สึม","อยู่คนเดียว"]],
 ["ปณิธิ โกวานิชย์",[3.9,3,3,3.7,3.5],1,["คุยเก่ง","เรียนได้"],["ปากเหม็น"]],
 ["ธีระวิศว์ พันธ์มีเชาว์",[4,3.6,3.8,3.3,3.5],1,["เพื่อนเยอะ","ร้องเพลงดี"],["ขี้โม้","นำคนได้ไหมอีกเรื่อง"]],
 ["ปัณณธร ยุคันตพรพงษ์",[3.8,3.8,3.8,3.8,3.8],3,["นีโม่!"],["นีโม่!"]],
 ["นที ศรีหิรัญพัลลภ",[4.4,4,3.9,3.7,3.9],2,["ตลก","พูดจาดีเป็นกันเอง"],["หิวข้าวบ่อย","ชอบตูด","ติดคอลเมีย"]],
 ["ณัฐพล อุทรักษ์",[4.6,3.8,3.5,3.5,4.2],1,["คุยได้","เรียนเก่ง"],["ติดเหน่อ"]],
 ["กิตติธาดา โสมรรค",[3.7,4.2,3.3,3.5,3.7],2,["เตะบอลเก่ง","กล้า"],["ทหารยังไม่ค่อย"]],
 ["ดุลยวัต เสรีวัฒนา",[4.8,2.5,3.2,3.5,5],3,["ขยัน","หัวดี","จำเก่ง"],["ขยันจนลืมร่างกายตนเอง"]],
 ["ศุภกฤต เนียมน้อม",[4.4,3.6,4.5,4,3.8],3,["mindset ดี","หัวเย็นประมาณนึง","ขยัน"],["บ่นทีแรง"]],
 ["สมิทธิ์ ปทุมสูติ",[4,3.9,3.5,3.8,4.2],2,["เก่ง","ขยัน"],["พี่กิ๊ฟ"]],
 ["ทศธรรมรังสี รัตนเสถียร",[5,5,5,5,5],3,["โครตเก่ง","โครตขยัน","โครตอดทน"],["ไม่มีจุดอ่อน"]],
 ["ขจรศักดิ์ ดาวเรือง",[3.7,3.9,3,3.6,3.8],1,["เล่นวอลเลย์","เข้าเรียนทุกคาบ"],["หลับทุกคาบ","มึน","หลับหนีปัญหา"]],
 ["รัญชน์ เทวาขลาอังกูร",[3,3,3,3,3],2,["เล่นเกมบ่อย"],["ขี้เกียจ"]],
 ["สรวิชญ์ เอื้อสุกิจวัฒนา",[5,4.2,3,3.6,3.8],3,["เรียนเก่ง","ขยันจัด","เตรียมตัวเรียนดี"],["หล่อเกินไป","อารมณ์ร้อน"]],
 ["ธิติพงศ์ เสถียรสัมฤทธิ์",[4.8,3,3,3.7,3.6],2,["เรียนเก่ง"],["ใส่เฝือก แอดวอร์ดพร็อกโต"]],
 ["ภคณจิตต์ ทัศนประเสริฐ",[3.9,3.8,3.4,4,4.1],2,["คุยง่าย","เล่นการ์ดเกม"],["ศัลกรรมกินหัว"]],
 ["ชัยวัฒน์ แซ่ตั้ง",[3.5,3,3.2,4,3.4],1,["ชีฟศัลยกรรม"],["สึม","หิวข้าวบ่อย"]],
 ["อมลิน พิชญังกูร",[4.3,3.1,4.1,4.2,4],2,["ตัวแม่","เรียนเก่ง"],["ติดเหล้า"]],
 ["ศศิกานต์ แหวนสัมฤทธิ์",[3.2,4,3.8,3.6,3.5],1,["พลร่ม","พูดมาก"],["ติดมั่ว"]],
 ["Steven เจอร์ลื่น",[2.5,2.5,2.5,5,5],2,["ประธานชมรมบอล","นำทีมแชมป์บอลโลก"],["กระเป๋าเบาไวไปหน่อย"]],
 ["อู๊จี้ ทมิฬ",[5,5,5,5,5],3,["นักปั่นไส้กรอก"],["ใจอ่อน"]],
 ["โรบินอู๊ด",[4,3.5,1.5,5,5],2,["ราชาโรงเลี้ยง"],["ฝันร้ายโรงทาน"]],
 ["อาท รังสิต",[1.5,4.6,1.5,7,1.5],3,["ผู้ท่องเที่ยวยามรัตติการณ์","หล่อ","สะอาด","แปรงฟัน 2 ชม.","Social ดีเยี่ยม"],["ใส่โปโลดำตัวโปรดบ่อยไปหน่อย"]],
 ["ตงโฟโต้",[1.5,1.5,4,3.5,4.6],1,["ถ่ายรูปสวย"],["แย่งซีนเก่ง"]],
 ["นายเซมเบ้",[6.5,4.6,6.5,4.6,6.5],3,["ท็อปจิตเวช"],["อยู่กับ 49"]],
 ["วชิรล้าน",[3.5,1.5,1.5,1.5,1.5],1,["หัวเงาวิ้ง","พูดเก่ง"],["ใจดีเกินไป"]],
 ["ปกรณ์ตี้",[1.5,1.5,1.5,1.5,1.5],1,["งานเยอะ","รับทุกงาน"],["ชอบพักผ่อน"]],
 ["ลุงบูณปืนใหญ่อามสตรอง",[3.5,9.9,6.5,3,3],3,["ปืนใหญ่อาร์มสตรอง"],["เก็บพลังไว้ไม่ค่อยได้ใช้"]],
 ["จารม่อนนมจปร",[3,4.6,3,1.5,1.5],1,["ดื่มนม จปร.","รูมเมทปกรณ์"],["สนิทรูมเมทมาก"]],
 ["บังจีฮานโรตีสกิบิดี้",[4.6,5,5,1.5,5],3,["หล่อ","เท่","ผิวดี"],["รักโรตีมาก"]]];
const SEC_REAL={"Steven เจอร์ลื่น":"วรภพ สุขผล","อู๊จี้ ทมิฬ":"ลักษณ์อธิป บัณฑิตอาภรณ์","โรบินอู๊ด":"ก้องภพ ศรีเพ็ชรดานนท์","อาท รังสิต":"ชนาธิป ภู่เกลี้ยง","ตงโฟโต้":"ณชนก เสรีสุภัคกุล","นายเซมเบ้":"ฐิติวัชร์ ตันชนะประดิษฐ์","วชิรล้าน":"วชิรพัฒน์ งามคำพร้อม","ปกรณ์ตี้":"ปกรณ์สิทธิ์ สิทธิเวชไทย","ลุงบูณปืนใหญ่อามสตรอง":"ธนาบูรณ์ สีนะวัฒน์","จารม่อนนมจปร":"พลวิชญ์ ธีรพันธุวัฒน์","บังจีฮานโรตีสกิบิดี้":"จีฮาน สองเมือง"};
function pcmOn(){try{return localStorage.getItem('pcm48')==='1'}catch(e){return false}}
const SEC_BASE=29;
const SECRET=SECRET_RAW.filter((r,k)=>k<SEC_BASE||pcmOn()).map(([name,s,rar,pros,cons],k)=>({i:PEOPLE.length+k,name,s,rar,secret:true,pcm:k>=SEC_BASE,cat:'ลับ',real:SEC_REAL[name],notes:{pros,cons},img:`img/s${String(k+1).padStart(2,'0')}.jpg?v=2`,ov:s.reduce((a,b)=>a+b,0)/5}));
const RGP=PEOPLE.concat(SECRET);
const CAT_N={'ง':'ทุน ทบ.','จ':'ทุน สธ.','ญ':'หญิงแห่ง 49'};const SEC_CAT={"กันตพิชญ์": "จ", "พชร": "จ", "บูรพา": "ง", "ภูชิสส์กานต์": "จ", "ปรินทร์": "จ", "ภาสวุฒิ": "จ", "สิริกร": "จ", "ปาลินธน์": "จ", "นันทวัชร์": "ง", "ศตายุ": "จ", "บุญกัญจน์": "จ", "ปณิธิ": "จ", "ธีระวิศว์": "ง", "ปัณณธร": "จ", "นที": "ง", "ณัฐพล": "จ", "กิตติธาดา": "จ", "ดุลยวัต": "จ", "ศุภกฤต": "ง", "สมิทธิ์": "จ", "ทศธรรมรังสี": "ง", "ขจรศักดิ์": "จ", "รัญชน์": "จ", "สรวิชญ์": "จ", "ธิติพงศ์": "จ", "ภคณจิตต์": "จ", "ชัยวัฒน์": "จ", "อมลิน": "ญ", "ศศิกานต์": "ญ"};
SECRET.forEach(p=>{const c=SEC_CAT[p.name.split(' ')[0]];if(!c)return;p.cat=c;p.secret=false;p.wasSec=1;PEOPLE.push(p)});for(let k=SECRET.length-1;k>=0;k--)if(SECRET[k].wasSec)SECRET.splice(k,1);
const ADD_RAW=[
 ['นายเซมเบ้',[6.5,4.6,6.5,4.6,6.5],'จ',['ท็อปจิตเวช'],['อยู่กับ 49'],'s35','ฐิติวัชร์ ตันชนะประดิษฐ์'],
 ['จิรรัตน์ พิสารวัฒนา',[3.7,3.9,3,3.4,3.5],'จ',['ชอบฟุตบอล'],['ด่าแรง'],'sd01'],
 ['ภัทรวิชญ์ คุ้มเปลี่ยน',[3.9,3.5,2.8,3,3.2],'จ',['รูมเมทเป็นภารุจ'],['ชอบคุยกับสาว'],'sd02'],
 ['ปาณัสม์ หอมบุตร',[4.2,4,3.7,4,4.2],'จ',['เรียนเก่ง','ขยัน'],['ไม่ทราบ'],'sd03'],
 ['ชัยวุฒิ เกียรติผดุงกุล',[4.3,3.5,3.1,4,4.2],'จ',['เต้น (ability)','แร็ปได้','เตะฟุตบอลได้'],['เตี้ย'],'sd04'],
 ['ทศพล แท่นหยู',[4.6,3.8,3.4,3.2,4.4],'จ',['เรียนเก่งจัด','ทำงานกลุ่มดี'],['🐰'],'sd05']];
const ADDP=ADD_RAW.map(([name,s,cat,pros,cons,img,real])=>{const p={i:RGP.length,name,s,cat,added:1,real,notes:{pros,cons},img:`img/${img}.jpg?v=3`,ov:Math.round(s.reduce((a,b)=>a+b,0)/5*100)/100};RGP.push(p);PEOPLE.push(p);return p});

const SUPER={i:RGP.length,name:'อัศวินทมิฬ พชร',s:[10,10,10,10,10],rar:3,secret:true,superS:1,cat:'ลับ',notes:{pros:['อัศวินแห่งรัตติกาล','ไร้เทียมทาน'],cons:['—']},img:'img/x01.jpg?v=2',ov:10};RGP.push(SUPER);
const FARM={i:RGP.length,name:'ชาวนา พชร',s:[4.2,5,4,4.5,4.6],rar:3,secret:true,farmS:1,cat:'ลับ',notes:{pros:['ขยันทำนา','แข็งแรง'],cons:['ตากแดดทั้งวัน']},img:'img/x02.jpg?v=2',ov:4.46};RGP.push(FARM);

/* ---------- 💣 ระเบิดยักษ์: boss cameo + random map event ---------- */
const GB_NAME='ระเบิดยักษ์';/* with the files of Brawl, not with the menu */const GB_IMG=new Image();addEventListener('pcm-late',e=>{if(e.detail===2)GB_IMG.src='img/ev01.jpg'});
function gbSpawn(B,o){B.gb=B.gb||[];B.gb.push(Object.assign({x:BR_W/2,y:BR_W/2,t:7,need:1.6,prog:0,dmg:90,r:140,drop:.7,done:0},o));B.shake=Math.max(B.shake||0,.5);try{snd('hz')}catch(e){}}
function gbStep(B,dt,L){B.gb=B.gb||[];
  if(!B.sim&&!B.over){B.gbT=(B.gbT??(30+Math.random()*25))-dt;if(B.gbT<=0){B.gbT=40+Math.random()*30;if(!B.gb.some(g=>!g.done)){const m=70;gbSpawn(B,{x:m+Math.random()*(BR_W-2*m),y:m+Math.random()*(BR_W-2*m),t:7});brBan('💣 '+GB_NAME+'ตกลงมา! ยืนข้างๆ เพื่อตัดสาย','#fde68a')}}}
  B.gb=B.gb.filter(g=>{if(g.drop>0){g.drop-=dt;if(g.drop<=0){B.shake=Math.max(B.shake||0,.35);try{snd('boom')}catch(e){}}return true}
    if(g.done){g.done-=dt;return g.done>0}
    g.t-=dt;L.forEach(f=>{if(g.o&&(f.s===g.o.s||f.bossD))return;const dx=g.x-f.x,dy=g.y-f.y,d=Math.hypot(dx,dy);if(d<240&&d>40){const v=70*dt;f.x+=dx/d*v;f.y+=dy/d*v}});const near=L.filter(f=>(!g.o||f.s!==g.o.s)&&Math.hypot(f.x-g.x,f.y-g.y)<f.r+58);
    const eod=near.some(f=>f.p&&f.p.name==='EOD อิทธิพัทธ์');
    if(eod)g.prog=g.need;else if(near.length)g.prog+=dt*(1+.35*(near.length-1));
    if(g.prog>=g.need){g.done=.9;g.ok=1;brPop(g.x,g.y-46,eod?'🦺 EOD ปลดชนวนทันที':'✂️ ตัดสายสำเร็จ!','#86efac',18);return true}
    if(g.t<=0){g.done=.9;g.ok=0;if(g.boss){B.boom={x:g.x,y:g.y,r:BR_W,life:.6};L.forEach(e=>{if(e.s!==g.o.s)brDmg(g.o,e,g.dmg,'ult')});B.shake=1}
      else{B.booms.push({x:g.x,y:g.y,r:g.r,life:.5});L.forEach(e=>{if(Math.hypot(e.x-g.x,e.y-g.y)<g.r+e.r)brDmg(e,e,g.dmg,'self')});B.shake=.7}
      try{snd('boom')}catch(e){}return true}
    return true})}
function gbDraw(B,x){(B.gb||[]).forEach(g=>{if(g.done&&!g.ok)return;x.save();const W=96,H=62,dy=g.drop>0?-260*(g.drop/.7)**2:0;
    if(!g.done){x.globalAlpha=.16+.1*Math.sin(B.time*8);x.fillStyle=g.boss?'#ef4444':'#f59e0b';x.beginPath();x.arc(g.x,g.y,g.boss?70:g.r,0,6.28);x.fill();x.globalAlpha=1;
      x.strokeStyle='rgba(255,255,255,.55)';x.setLineDash([6,6]);x.lineWidth=2;x.beginPath();x.arc(g.x,g.y,58,0,6.28);x.stroke();x.setLineDash([])}
    x.globalAlpha=g.done?Math.max(0,g.done/.9):1;
    x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(g.x,g.y+H/2-4,W*.42,8,0,0,6.28);x.fill();
    x.translate(g.x,g.y+dy);if(!g.done&&g.t<2.5)x.rotate(Math.sin(B.time*40)*.05);
    x.beginPath();x.roundRect(-W/2,-H/2,W,H,12);x.save();x.clip();if(GB_IMG.complete&&GB_IMG.naturalWidth)x.drawImage(GB_IMG,-W/2,-H/2,W,H);else{x.fillStyle='#ddd';x.fill()}x.restore();
    x.lineWidth=3;x.strokeStyle=g.boss?'#ef4444':'#fbbf24';x.stroke();
    if(!g.done&&g.drop<=0){x.font='bold 15px sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=4;x.strokeStyle='rgba(0,0,0,.75)';const tx=Math.ceil(g.t);x.fillStyle=g.t<3?'#f87171':'#fff';x.strokeText(tx,0,-H/2-12);x.fillText(tx,0,-H/2-12);
      const p=Math.min(1,g.prog/g.need);x.fillStyle='rgba(0,0,0,.6)';x.fillRect(-W/2,H/2+5,W,6);x.fillStyle='#86efac';x.fillRect(-W/2,H/2+5,W*p,6)}
    x.restore()})}
/* ---------- 👹 boss forms (NPC, never playable) ---------- */
const BOSSF=[
 {k:'paper',b:'ภูมิ แสงทอง',n:'ภูมิ·เจ้าแห่งงานค้าง',ic:'📄',img:'b01',hp:560,dm:0.28,d:'กองแฟ้มตกลงมากลายเป็นกำแพง สนามแคบลงเรื่อยๆ · เฟส 3: หยุดเวลา 2.5 วิ',tip:'หลบหลังกองแฟ้มตอนหยุดเวลา'},
 {k:'sleep',b:'ภารุจ ตั้งเทียนทอง',n:'ภารุจ·ฉลามหลับลึก',ic:'💤',img:'b02',hp:1200,dm:0.85,d:'หลับ 5 วิ (รับดาเมจแค่ 25% และฟื้นเลือด) สลับตื่น 6 วิ (เร็วขึ้น) · เฟส 3: ฉลามพุ่งทุก 6 วิ',tip:'ตีแรงๆ (40+) ปลุกให้ตื่นแล้วรุมตอนตื่น'},
 {k:'bomb',b:'บูรพา อาชากุลวาณิช',n:'บูรพา·หัวรบนิวเคลียร์',ic:'💣',img:'b03',hp:1700,dm:1.1,d:'วางระเบิดนับถอยหลังทุก 6 วิ แตะเพื่อตัดสาย · เฟส 3: บูรพาเรียกระเบิดยักษ์ลงสนาม ต้องไปยืนข้างๆ ปลดชนวนให้ทัน',tip:'เดินไปแตะระเบิด และรีบไปยืนข้างระเบิดยักษ์ตอนเฟส 3 (ไปหลายคนเร็วขึ้น)'},
 {k:'beat',b:'ธีระวิศว์ พันธ์มีเชาว์',n:'ธีระวิศว์·คอนเสิร์ตนรก',ic:'🎵',img:'b04',hp:900,dm:0.5,d:'คลื่นโน้ตตามจังหวะ (ดูแถบจังหวะ) · ยืนในไมค์ทองกลางสนามแล้วฟื้นเลือด',tip:'ถอยหนีตอนจังหวะที่ 4 และดันเขาออกจากไมค์'},
 {k:'copy',b:'ทศธรรมรังสี รัตนเสถียร',n:'ทศธรรมรังสี·โครตทุกอย่าง',ic:'🗿',img:'b05',hp:850,dm:0.6,d:'ก๊อปสกิลและอัลติของคุณ · ทุกเฟสรับดาเมจน้อยลง 10% · เฟส 3: ดาเมจประเภทเดิมซ้ำ ลดเหลือ 20%',tip:'สลับโจมตีหลายแบบ อาวุธ/สกิล/อัลติ'},
 {k:'kenpo',b:'รุ่งรดิศ บุญพงษ์',n:'รุ่งรดิศ·ปรมาจารย์เคนโป',ic:'🥋',img:'b06',hp:850,dm:0.42,d:'ท่าสวน 🔵 1.5 วิ ตีตอนนั้นโดนสะท้อน 2 เท่า · หมัดพันหมัดเป็นแนวข้ามสนาม · เฟส 2: ♀ 4 คน',tip:'หยุดตีตอนเขาเรืองแสงฟ้า'},
 {k:'rat',b:'ปณิธิ โกวานิชย์',n:'ปณิธิ·จักรพรรดิหนู',ic:'🐀',img:'b07',hp:1400,dm:0.9,d:'ฝูงหนูบุกจากขอบสนามทุก 8 วิ · เก็บ 🧀 แล้วหนูหันไปกัดเขา 4 วิ',tip:'รีบเก็บชีสตอนหนูเยอะ'},
 {k:'dev',b:'รัญชน์ เทวาขลาอังกูร',n:'รัญชน์·Dev Mode',ic:'📸',img:'b08',hp:950,dm:0.5,d:'ออกแพตช์ทุก 10 วิ: บัฟตัวเอง / ทุกคนช้า / ปล่อยบั๊ก / เนิร์ฟคุณ · HP ต่ำกว่า 20%: Hotfix ฟื้นเป็น 50% ครั้งเดียว',tip:'เก็บอัลติไว้ปิดงานหลัง Hotfix'},
 {k:'cut',b:'ชัยวัฒน์ แซ่ตั้ง',n:'ชัยวัฒน์·ศัลยแพทย์ใหญ่',ic:'🩺',img:'b09',hp:1000,dm:0.6,d:'ขีดเส้นผ่าตัดบนพื้น 1 วิแล้วฟัน · เฟส 3: เส้นไขว้ X',tip:'ดูเส้นแดงแล้วก้าวออก'},
 {k:'luck',b:'ปาลินธน์ โชคจินดาชัย',n:'ปาลินธน์·ราชาดวงซวย',ic:'🎲',img:'b10',hp:1000,dm:0.7,d:'คำสาปดวงซวย: ตีโดนสุ่ม ×1.5 หรือ ×0 · ยืนบน 🍀 หายซวย 6 วิ · สล็อตทุก 12 วิ แจ็กพอตเป็นของคุณ',tip:'เก็บใบโคลเวอร์ก่อนอัดหนัก'}];
BOSSF.forEach(D=>{const base=RGP.find(p=>p.name===D.b);D.base=base;const p={i:RGP.length,name:D.n,s:base?base.s.slice():[4,4,4,4,4],rar:3,npc:1,bossK:D.k,cat:'บอส',notes:{pros:['👹 ร่างบอส'],cons:['เล่นไม่ได้']},img:`img/${D.img}.jpg?v=1`,ov:4.5};D.p=p;RGP.push(p)});
const AGENT={i:RGP.length,name:'สายลับ กันตพิชญ์',s:[4.3,4.4,4.6,4.0,4.5],rar:3,secret:true,cat:'ลับ',notes:{pros:['สายลับมาดนิ่ง ยิงแม่น','ชุดทักซิโด้ไม่เคยยับ'],cons:['ยังแอบชอบเบส']},img:'img/x03.jpg?v=1',ov:4.36,agentS:1};RGP.push(AGENT);
const DOC={i:RGP.length,name:'จอห์นนี่ เรือ',s:[4.6,4.3,4.2,4.4,4.5],rar:3,secret:true,cat:'ลับ',notes:{pros:['หมอขวัญใจคนไข้','ไหว้สวยทุกครั้ง 🙏'],cons:['หัวสะท้อนแสงไฟห้องผ่าตัด','ยังหิวข้าวบ่อย']},img:'img/x04.jpg?v=1',ov:4.4,docS:1};RGP.push(DOC);
const BOO={i:RGP.length,name:'บูตัวจริง',s:[3.6,4.6,4.2,4.0,4.4],rar:3,secret:true,cat:'ลับ',notes:{pros:['ตกใจเก่งที่สุดในรุ่น','วิ่งเร็วมาก'],cons:['ขอบตัวไม่เรียบ']},img:'img/x05.jpg?v=1',ov:4.16,cxS:1};RGP.push(BOO);
const SAB={i:RGP.length,name:'The special 21 ภารุจ',s:[4.4,4.5,4.6,3.8,4.3],rar:3,secret:true,cat:'ลับ',notes:{pros:['มีพลังเดอะฟอร์ซ','ตาเลเซอร์'],cons:['กลายพันธุ์แล้วหน้าตาน่ากลัว']},img:'img/x06.jpg?v=1',ov:4.32,cxS:1};RGP.push(SAB);
const PLN={i:RGP.length,name:'LGTV ปาลิน',s:[4.0,3.6,3.9,4.8,4.4],rar:3,secret:true,cat:'ลับ',notes:{pros:['เสน่ห์ล้นเหลือ','ถือกุหลาบตลอดเวลา'],cons:['ผมชมพูหลุดบ่อย']},img:'img/x07.jpg?v=1',ov:4.14,cxS:1};RGP.push(PLN);
const CX3=[BOO,SAB,PLN];
const bossOf=p=>p&&p.npc?BOSSF.find(D=>D.n===p.name):null;
function bossSeen(){return achGet('bossSeen',{})}function bossBeat(){return achGet('bossBeat',{})}
function bossMark(key,k){const o=achGet(key,{});if(!o[k]){o[k]=1;achSet(key,o)}}
function bossPickIdx(excl=[]){const bt=bossBeat(),okCopy=BOSSF.filter(D=>D.k!=='copy').every(D=>bt[D.k]);const c=BOSSF.filter(D=>(D.k!=='copy'||okCopy)&&!excl.includes(D.p.i));return rgPick(c.length?c:BOSSF).p.i}
function brBossInit(B){B.f.forEach(f=>{const D=bossOf(f.p);if(!D||f.bpI)return;f.bpI=1;f.bph=1;f.r=Math.max(f.r,44);f.bossD=D})}
function brBossStep(f,dt){const B=BR,D=f.bossD;if(!D)return;if(!B.sim){bossMark('bossSeen',D.k);if(!f.bIntro){f.bIntro=1;brBan(`${D.ic} ${D.n} ปรากฏตัว!`,'#f87171')}}const E=brEn(f),g=brFoe(f),hpP=f.hp/f.mx;
  const T=(id,cd)=>{f['bT'+id]=(f['bT'+id]??cd)-dt;if(f['bT'+id]<=0){f['bT'+id]=cd;return true}return false};
  const ph=hpP<.33?3:hpP<.66?2:1;if(ph>f.bph){f.bph=ph;f.bDmg=(f.bDmg||1)*1.1;if(!B.sim)brBan(`👹 ${D.n} · เฟส ${ph}`,'#f87171');B.shake=.5}
  const rnd=(a,b)=>a+Math.random()*(b-a),cl=v=>Math.max(30,Math.min(BR_W-30,v));
  if(D.k==='paper'){B.obs=B.obs||[];B.obs=B.obs.filter(o=>!o.stack||(o.t-=dt)>0);if(T('pa',5)&&B.obs.filter(o=>o.stack).length<6&&g){const x=cl((f.x+g.x)/2+rnd(-80,80)),y=cl((f.y+g.y)/2+rnd(-80,80));if(Math.hypot(x-g.x,y-g.y)>70&&Math.hypot(x-f.x,y-f.y)>70)B.obs.push({x,y,w:40,h:40,shelf:1,stack:1,t:14})}
    if(ph>=3&&!f.bTs){f.bTs=1;brEff(f,{timestop:2.5})}}
  if(D.k==='sleep'){const S=f.slp=f.slp||{on:0,t:6};S.t-=dt;if(S.t<=0){S.on=!S.on;S.t=S.on?5:6;brPop(f.x,f.y-f.r-30,S.on?'💤 หลับ…':'😳 ตื่น!','#a5f3fc',16)}if(S.on){f.st.frz=Math.max(f.st.frz||0,.12);f.slH=(f.slH||0)+f.mx*.015*dt;if(f.slH>=10){brHeal(f,f.slH);f.slH=0}f.bSp=1}else f.bSp=1.4;if(ph>=3&&!S.on&&T('sk',6))brEff(f,{shark:1})}
  if(D.k==='bomb'){B.bBombs=B.bBombs||[];if(T('bb',6)&&g){const a=rnd(0,6.28),r=rnd(60,120);B.bBombs.push({o:f,x:cl(g.x+Math.cos(a)*r),y:cl(g.y+Math.sin(a)*r),t:5})}
    B.bBombs=B.bBombs.filter(b=>{if(b.o!==f)return true;b.t-=dt;const tc=E.find(e=>Math.hypot(e.x-b.x,e.y-b.y)<e.r+(e.p&&e.p.name==='EOD อิทธิพัทธ์'?80:16));if(tc){brPop(b.x,b.y-12,tc.p&&tc.p.name==='EOD อิทธิพัทธ์'?'🦺 EOD ตัดสายจากระยะไกล':'✂️ ตัดสายแล้ว','#86efac',14);return false}if(b.t<=0){B.booms.push({x:b.x,y:b.y,r:90,life:.4});E.forEach(e=>{if(Math.hypot(e.x-b.x,e.y-b.y)<90+e.r)brDmg(f,e,70,'ult')});snd('boom');B.shake=.4;return false}return true});
    if(ph>=3&&!f.nukeD){f.nukeD=1;gbSpawn(B,{o:f,boss:1,t:10,need:3,dmg:260,x:cl(BR_W-f.x),y:cl(BR_W-f.y)});if(!B.sim)brBan('☢️ บูรพาเรียก'+GB_NAME+'! ไปยืนข้างๆ เพื่อปลดชนวนใน 10 วิ','#fca5a5')}}
  if(D.k==='beat'){B.mic0=B.mic0||{x:BR_W/2,y:BR_W/2,r:60};f.bt=(f.bt||0)+dt;if(f.bt>=.6){f.bt=0;f.beatN=((f.beatN||0)+1)%4;if(f.beatN===0||(ph>=3&&f.beatN===2)){B.rings.push({o:f,w:{ic:'🎵'},x:f.x,y:f.y,r:f.r,max:210,hit:0,life:.6,dd:26});snd('pass')}}
    if(Math.hypot(f.x-B.mic0.x,f.y-B.mic0.y)<B.mic0.r){f.mcH=(f.mcH||0)+f.mx*.02*dt;if(f.mcH>=10){brHeal(f,f.mcH);f.mcH=0}}}
  if(D.k==='copy'){E.forEach(e=>{const a=e.abN||0,u=e.ulN||0;e.cpA=e.cpA??a;e.cpU=e.cpU??u;const ok=x=>Object.fromEntries(Object.entries(x||{}).filter(([k])=>MY_WL.includes(k)&&!['revive','rewind','swapHp','equalize','coin'].includes(k)));
      if(a>e.cpA){e.cpA=a;const ef=ok(e.k.ab.e);if(Object.keys(ef).length){brEff(f,ef);brPop(f.x,f.y-f.r-34,`🗿 ก๊อป ${e.k.ab.ic}`,'#e5e7eb',14)}}
      if(u>e.cpU){e.cpU=u;const ef=ok(e.k.ul.e);if(Object.keys(ef).length){brEff(f,ef,.8);brPop(f.x,f.y-f.r-34,`🗿 ก๊อป ${e.k.ul.ic}`,'#e5e7eb',16)}}})}
  if(D.k==='kenpo'){if(f.stance>0)f.stance-=dt;if(T('st',7)){f.stance=1.5;brPop(f.x,f.y-f.r-30,'🔵 ท่าสวน!','#93c5fd',16)}
    if(T('fl',9)){for(let j=0;j<3;j++){const y=rnd(40,BR_W-40),L=Math.random()<.5,sp=360;for(let q=0;q<6;q++)B.pj.push({o:f,x:L?-10-q*30:BR_W+10+q*30,y,vx:L?sp:-sp,vy:0,sp,d:14,ic:'👊',b:0,life:3,w:null,boom:0,hom:0,sz:20,hit:0})}}
    if(ph>=2&&!f.fsq){f.fsq=1;for(let j=0;j<4;j++){const a=j/4*6.28;B.mins.push({o:f,x:f.x,y:f.y,vx:Math.cos(a),vy:Math.sin(a),t:12,d:10,cd:0,ic:'♀'})}}}
  if(D.k==='rat'){if(T('rw',ph>=3?5:8)){const n0=(f.rats||[]).length;brRatAdd(f,6,1,8);(f.rats||[]).slice(n0).forEach(r=>{const e=Math.floor(Math.random()*4),v=rnd(20,BR_W-20);r.x=e===0?8:e===1?BR_W-8:v;r.y=e===2?8:e===3?BR_W-8:v})}
    if(!B.bCheese&&T('cz',10))B.bCheese={x:rnd(40,BR_W-40),y:rnd(40,BR_W-40),o:f};
    if(B.bCheese&&B.bCheese.o===f){const c=B.bCheese,tc=E.find(e=>Math.hypot(e.x-c.x,e.y-c.y)<e.r+14);if(tc){B.bCheese=null;B.ratTurn=B.time+4;B.ratTurnBy=tc;brPop(tc.x,tc.y-tc.r-24,'🧀 หนูหันกลับ!','#fde68a',16)}}}
  if(D.k==='dev'){if(T('pt',10)){f.pv=(f.pv||0)+1;const r=Math.floor(Math.random()*4),v=`v9.${f.pv}`;
      if(r===0){f.st.dmgUp=[1.4,5];brBan(`📝 Patch ${v}: ⬆️ บอสบัฟ`,'#fca5a5')}else if(r===1){E.forEach(e=>e.st.sl3=Math.max(e.st.sl3||0,3));brBan(`📝 Patch ${v}: 🐢 ทุกคนช้าลง`,'#93c5fd')}else if(r===2){for(let j=0;j<3;j++){const a=Math.random()*6.28;B.mins.push({o:f,x:f.x,y:f.y,vx:Math.cos(a),vy:Math.sin(a),t:10,d:8,cd:0,ic:'🐞'})}brBan(`📝 Patch ${v}: 🐞 บั๊กโผล่`,'#86efac')}else{E.forEach(e=>{e.nrfT=B.time+5;e.nrfM=.7});brBan(`📝 Patch ${v}: ⬇️ คุณโดนเนิร์ฟ`,'#fca5a5')}}
    if(hpP<.2&&!f.hotfix){f.hotfix=1;f.hp=Math.round(f.mx*.5);brBan('🛠️ HOTFIX! ฟื้นเป็น 50%','#fca5a5')}}
  if(D.k==='cut'){B.cutL=B.cutL||[];if(T('ln',5)&&g){const a=rnd(0,3.14);B.cutL.push({o:f,x:g.x,y:g.y,a,t:1});if(ph>=3)B.cutL.push({o:f,x:g.x,y:g.y,a:a+1.5708,t:1})}
    B.cutL=B.cutL.filter(L=>{if(L.o!==f)return true;L.t-=dt;if(L.t<=0&&!L.done){L.done=1;L.t=-.01;E.forEach(e=>{if(Math.abs((e.x-L.x)*Math.sin(L.a)-(e.y-L.y)*Math.cos(L.a))<18+e.r)brDmg(f,e,50,'ult')});snd('hit')}return L.t>-.3})}
  if(D.k==='luck'){B.clov=B.clov||[];if(T('cv',8))B.clov.push({x:rnd(40,BR_W-40),y:rnd(40,BR_W-40),t:8});B.clov=B.clov.filter(c=>{c.t-=dt;const tc=E.find(e=>Math.hypot(e.x-c.x,e.y-c.y)<e.r+14);if(tc){tc.clvT=B.time+6;brPop(tc.x,tc.y-tc.r-24,'🍀 หายซวย 6 วิ','#86efac',15);return false}return c.t>0});
    if(T('sl',12)){const S=['🍒','🍋','⭐','💎'],j=Math.random()<.3,r=j?Array(3).fill(rgPick(S)):[0,1,2].map(()=>rgPick(S));if(r[0]===r[1]&&r[1]===r[2]){if(!B.sim)brBan(`🎰 ${r.join('')} JACKPOT! เป็นของคุณ`,'#86efac');E.forEach(e=>brHeal(e,e.mx*.15));brDmg(E[0]||f,f,f.mx*.08,'ult',{raw:1})}else{if(!B.sim)brBan(`🎰 ${r.join('')} บอสได้บัฟ`,'#fca5a5');f.st.dmgUp=[1.3,5]}}}}
function brBossIn(src,tgt,d,kind){const B=BR,Dt=tgt.bossD;if(src.bossD)d*=src.bossD.dm??1;
  if(Dt){if(Dt.k==='sleep'&&tgt.slp&&tgt.slp.on){if(d>=40){tgt.slp.on=0;tgt.slp.t=6;brPop(tgt.x,tgt.y-tgt.r-30,'😳 ตื่น!','#a5f3fc',16)}else d*=.25}
    if(Dt.k==='copy'){d*=1-.1*((tgt.bph||1)-1);if(tgt.bph>=3&&kind!=='dot'){if(kind===tgt.lastK){d*=.2;if(Math.random()<.2)brPop(tgt.x,tgt.y-tgt.r-20,'🗿 ไม่มีจุดอ่อน','#e5e7eb',13)}tgt.lastK=kind}}
    if(Dt.k==='kenpo'&&tgt.stance>0&&kind!=='dot'&&kind!=='refl'){brDmg(tgt,src,d*2,'refl');brPop(tgt.x,tgt.y-tgt.r-20,'🥋 สวน!','#93c5fd',16);return 0}
    if(Dt.k==='luck'&&kind!=='dot'&&!(src.clvT>B.time)){if(Math.random()<.5){d*=1.5}else{if(Math.random()<.3)brPop(tgt.x,tgt.y-tgt.r,'💀 ซวย','#a1a1aa',13);return 0}}}
  return d}
function brBossDraw(x,B,VW){const t=B.time;
  if(B.mic0&&B.f.some(f=>f.bossD&&f.bossD.k==='beat'&&f.hp>0)){const m=B.mic0;x.save();x.fillStyle='rgba(250,204,21,.12)';x.strokeStyle='rgba(250,204,21,.6)';x.lineWidth=3;x.beginPath();x.arc(m.x,m.y,m.r,0,6.28);x.fill();x.stroke();x.font='22px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🎙️',m.x,m.y);x.restore()}
  try{gbDraw(B,x)}catch(e){}try{window.auraDraw&&auraDraw(B,x)}catch(e){}try{window.sigDraw&&sigDraw(B,x)}catch(e){}(B.bBombs||[]).forEach(b=>{x.save();x.font='24px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('💣',b.x,b.y);x.font='bold 13px sans-serif';x.fillStyle=b.t<2?'#f87171':'#fff';x.lineWidth=3;x.strokeStyle='rgba(0,0,0,.7)';x.strokeText(Math.ceil(b.t),b.x,b.y-20);x.fillText(Math.ceil(b.t),b.x,b.y-20);x.restore()});
  (B.cutL||[]).forEach(L=>{x.save();const ca=Math.cos(L.a),sa=Math.sin(L.a),Ln=BR_W*1.5;x.strokeStyle=L.t>0?`rgba(248,113,113,${.4+.4*Math.sin(t*20)})`:'rgba(255,255,255,.9)';x.lineWidth=L.t>0?3:10;x.setLineDash(L.t>0?[10,8]:[]);x.beginPath();x.moveTo(L.x-ca*Ln,L.y-sa*Ln);x.lineTo(L.x+ca*Ln,L.y+sa*Ln);x.stroke();x.restore()});
  (B.clov||[]).forEach(c=>{x.font='22px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🍀',c.x,c.y)});
  if(B.bCheese){x.font='22px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🧀',B.bCheese.x,B.bCheese.y)}
  B.f.forEach(f=>{if(!f.bossD||f.hp<=0)return;x.save();const R=f.r*(f.st.grow?1.5:1),p=.5+.5*Math.sin(t*4);x.strokeStyle=`rgba(239,68,68,${.5+.4*p})`;x.lineWidth=4;x.beginPath();x.arc(f.x,f.y,R+5,0,6.28);x.stroke();
    if(f.stance>0){x.strokeStyle='rgba(96,165,250,.9)';x.lineWidth=7;x.beginPath();x.arc(f.x,f.y,R+12,0,6.28);x.stroke()}
    if(f.slp&&f.slp.on){x.font='18px sans-serif';x.textAlign='center';x.fillText('💤',f.x+R*.8,f.y-R*.8-(t*20%14))}
    if(f.nuke){x.font='bold 18px sans-serif';x.textAlign='center';x.fillStyle='#f87171';x.lineWidth=3;x.strokeStyle='#000';const s=`☢️ ${Math.ceil(f.nuke.t)}`;x.strokeText(s,f.x,f.y+R+28);x.fillText(s,f.x,f.y+R+28)}
    {const b=f._bar,u=Math.max(11,11/((B.cv.clientWidth||360)/brView(B).w)),low=b&&b[1]>f.y,yy=b?(low?b[3]+u*.8:b[1]-u*.75):f.y-R-34;x.font=`900 ${u}px sans-serif`;x.textAlign='center';x.textBaseline='middle';x.lineWidth=3;x.strokeStyle='rgba(0,0,0,.75)';x.strokeText('BOSS',f.x,yy);x.fillStyle='#fca5a5';x.fillText('BOSS',f.x,yy)}x.restore()})}


/* ---------- 🪤 trappers ---------- */
const TRAP_ROLE=1.3;
function trapCoin(B,q){B.traps=B.traps||[];const o=q.o;if(B.traps.filter(t=>t.o===o&&t.k==='coin').length>=6){const i=B.traps.findIndex(t=>t.o===o&&t.k==='coin');B.traps.splice(i,1)}B.traps.push({o,k:'coin',x:Math.max(10,Math.min(BR_W-10,q.x)),y:Math.max(10,Math.min(BR_W-10,q.y)),r:10,t:6*TRAP_ROLE,ic:'🪙'})}
function trapAdd(B,o,k,x,y,extra){B.traps=B.traps||[];B.traps.push({o,k,x,y,r:k==='gift'?14:k==='bag'?14:16,t:(k==='bag'?5:k==='gift'?8:10)*TRAP_ROLE,ic:{case:'💼',gift:'🎁',bag:'💰'}[k],...(extra||{})})}
function trapHit(B,t,f){const o=t.o,amp=o.trapAmpT>B.time?1.5:1;f.trapVul={o,t:B.time+3};
  if(t.k==='coin'){f.st.slow=Math.max(f.st.slow||0,1);brDmg(o,f,9*amp,'ab');brPop(f.x,f.y-f.r-18,'🪙','#fde68a',14)}
  else if(t.k==='case'){if(!f.st.inv)f.st.frz=Math.max(f.st.frz||0,1.1);brDmg(o,f,29*amp,'ab');brPop(f.x,f.y-f.r-18,'💼 ติดกับ!','#fde68a',15)}
  else if(t.k==='bag'){if(!f.st.inv)f.st.frz=Math.max(f.st.frz||0,t.lite?.45:1.1);brDmg(o,f,(t.lite?18:35)*amp,'ab');brPop(f.x,f.y-f.r-18,t.ic||'💰','#fde68a',15)}
  else if(t.k==='gift'){B.booms.push({x:t.x,y:t.y,r:60,life:.4});B.f.forEach(e=>{if(e.s!==o.s&&e.hp>0&&!e.bench&&Math.hypot(e.x-t.x,e.y-t.y)<60+e.r){brDmg(o,e,50*amp,'ab');e.trapVul={o,t:B.time+3};const dx=t.x-e.x,dy=t.y-e.y,d=Math.hypot(dx,dy)||1;e.x+=dx/d*Math.min(d,30);e.y+=dy/d*Math.min(d,30)}});B.shake=.25;if(!B.sim)snd('boom');brPop(t.x,t.y-20,'🎁 เซอร์ไพรส์!','#fca5a5',15)}}
function trapStep(B,dt){if(B.traps&&B.traps.length){B.traps=B.traps.filter(t=>{t.t-=dt;if(t.t<=0||t.o.hp<=0&&t.k!=='bag')return false;const trig=t.k==='gift'?55:t.r;const f=B.f.find(e=>e.s!==t.o.s&&e.hp>0&&!e.bench&&!e.off&&Math.hypot(e.x-t.x,e.y-t.y)<trig+e.r*.6);if(f){trapHit(B,t,f);return false}return true})}
  if(B.tapes&&B.tapes.length){const L=B.f.filter(f=>f.hp>0&&!f.bench&&!f.off);B.tapes=B.tapes.filter(T=>{T.t-=dt;if(T.pink>0){T.pink-=dt;return T.pink>0}if(T.t<=0||T.o.hp<=0)return false;
    for(const f of L){if(f===T.o||f.tpx==null)continue;if(!segX(f.tpx,f.tpy,f.x,f.y,T.x1,T.y1,T.x2,T.y2))continue;
      if(T.prank){if(!f.st.inv)f.st.frz=Math.max(f.st.frz||0,.6);if(f.s!==T.o.s){brPop(f.x,f.y-f.r-20,'😜 ขำ!','#f9a8d4',15);T.o.ult=Math.min(100,(T.o.ult||0)+10)}else brPop(f.x,f.y-f.r-20,'😑 อีกแล้ว…','#e5e7eb',14);T.pink=1;return true}
      if(f.s===T.o.s){f.tpSpdT=B.time+2;continue}
      T.hitT=T.hitT||new Map();if((T.hitT.get(f)||0)>B.time)continue;T.hitT.set(f,B.time+2);const amp=T.ult?1.5:1;if(!f.st.inv)f.st.frz=Math.max(f.st.frz||0,T.ult?1.3:1);brDmg(T.o,f,35*amp,'ab');f.trapVul={o:T.o,t:B.time+3};brPop(f.x,f.y-f.r-20,'🚧 ห้ามข้าม!','#facc15',14);B.beams.push({x1:T.x1,y1:T.y1,x2:T.x2,y2:T.y2,col:'#facc15',life:.15,wd:7})}
    return true})}
  B.f.forEach(f=>{f.tpx=f.x;f.tpy=f.y})}
function segX(ax,ay,bx,by,cx,cy,dx,dy){const d=(bx-ax)*(dy-cy)-(by-ay)*(dx-cx);if(Math.abs(d)<1e-6)return false;const u=((cx-ax)*(dy-cy)-(cy-ay)*(dx-cx))/d,v=((cx-ax)*(by-ay)-(cy-ay)*(bx-ax))/d;return u>=0&&u<=1&&v>=0&&v<=1}
function trapFStep(f,dt){const B=BR,W=BR_W;
  if(f.k.trapS){f.tsT=(f.tsT??3)-dt;if(f.tsT<=0){f.tsT=6;const mine=(B.traps||[]).filter(t=>t.o===f&&t.k==='case');if(mine.length>=3)B.traps.splice(B.traps.indexOf(mine[0]),1);trapAdd(B,f,'case',f.x,f.y)}}
  if(f.k.tapeK){const R=f.r*(f.st.grow?1.5:1),m=R+3;let wall=null;if(f.x<=m)wall='L';else if(f.x>=W-m)wall='R';else if(f.y<=m)wall='T';else if(f.y>=W-m)wall='B';
    if(wall&&!(f.twCd>B.time)){f.twCd=B.time+.35;const px=wall==='L'?0:wall==='R'?W:f.x,py=wall==='T'?0:wall==='B'?W:f.y;
      const ser=f.tapeUltT>B.time;if(ser&&f.lastWall&&Math.hypot(px-f.lastWall.x,py-f.lastWall.y)>=90){tapeMake(B,f,f.lastWall,{x:px,y:py},1)}
      else if(!ser){if(!f.pin){f.pin={x:px,y:py,w:wall}}else if(Math.hypot(px-f.pin.x,py-f.pin.y)>=120&&wall!==f.pin.w){tapeMake(B,f,f.pin,{x:px,y:py},0);f.pin=null}else if(wall===f.pin.w&&Math.hypot(px-f.pin.x,py-f.pin.y)<120){}}
      f.lastWall={x:px,y:py}}
    if(f.pin&&f.tapeHurt){f.tapeHurt=0;f.pin=null;brPop(f.x,f.y-f.r-20,'✂️ เทปขาด','#fca5a5',13)}}
  if(f.tapeUltT>B.time)f.tpUlt=1.6;else f.tpUlt=1}
function tapeMake(B,f,a,b,ult){B.tapes=B.tapes||[];const mine=B.tapes.filter(T=>T.o===f);if(mine.length>=3)B.tapes.splice(B.tapes.indexOf(mine[0]),1);
  const pazz=B.f.some(e=>e.s!==f.s&&e.hp>0&&nm1(e.p.name)==='พชร'),prank=!ult&&!f.noPrankNext&&Math.random()<(pazz?.4:.2);f.noPrankNext=0;
  B.tapes.push({o:f,x1:a.x,y1:a.y,x2:b.x,y2:b.y,t:ult?10:8,prank,ult:!!ult,born:B.time});if(!B.sim)snd('pass')}
function trapDraw(x,B){x.save();x.textAlign='center';x.textBaseline='middle';B.f.forEach(f=>{if(f.ahT>B.time&&f.hp>0&&!f.bench&&!f.off){x.font='12px sans-serif';x.globalAlpha=.9;x.fillText('🚫💚',f.x-f.r-6,f.y-f.r+2);x.globalAlpha=1}});
  (B.traps||[]).forEach(t=>{x.globalAlpha=t.k==='coin'?.75:.6;x.font=`${t.k==='coin'?14:20}px sans-serif`;x.fillText(t.ic,t.x,t.y);if(t.k!=='coin'){x.strokeStyle='rgba(253,224,71,.35)';x.lineWidth=1.5;x.setLineDash([3,3]);x.beginPath();x.arc(t.x,t.y,t.k==='gift'?55:t.r+4,0,6.28);x.stroke();x.setLineDash([])}x.globalAlpha=1});
  (B.tapes||[]).forEach(T=>{const ang=Math.atan2(T.y2-T.y1,T.x2-T.x1),len=Math.hypot(T.x2-T.x1,T.y2-T.y1),snap=Math.min(1,(B.time-T.born)/.25),wob=Math.sin(B.time*6+T.x1)*1.2;x.save();x.translate(T.x1,T.y1);x.rotate(ang);x.globalAlpha=T.t<1.5?.5+.5*Math.sin(B.time*14):1;
    const pink=T.pink>0;x.fillStyle=pink?'#f9a8d4':'#facc15';x.fillRect(0,-5+wob,len*snap,10);if(!pink){x.fillStyle='#111827';for(let i=0;i<len*snap;i+=16){x.beginPath();x.moveTo(i,-5+wob);x.lineTo(i+8,-5+wob);x.lineTo(i+3,5+wob);x.lineTo(i-5,5+wob);x.fill()}}
    x.fillStyle=pink?'#831843':'#111827';x.font='bold 7px sans-serif';for(let i=30;i<len*snap-20;i+=90){x.fillStyle=pink?'#831843':'#facc15';x.fillRect(i-20,-5+wob,40,10);x.fillStyle='#111827';x.fillText(pink?'😜':'ห้ามข้าม',i,wob+.5)}x.restore()});
  B.f.forEach(f=>{if(f.pin&&f.hp>0){x.strokeStyle='rgba(250,204,21,.85)';x.lineWidth=2;x.setLineDash([6,5]);x.beginPath();x.moveTo(f.pin.x,f.pin.y);x.lineTo(f.x,f.y);x.stroke();x.setLineDash([]);x.font='14px sans-serif';x.fillText('📌',f.pin.x,f.pin.y)}});x.restore()}


/* --- 🔫 agent ray gun --- */
let AG_D=6.5;
function agRayEnd(B,x,y,a){let L=BR_W*1.6;const dx=Math.cos(a),dy=Math.sin(a);
  for(const o of B.obs||[]){if(o.w){const x0=o.x-o.w/2,x1=o.x+o.w/2,y0=o.y-o.h/2,y1=o.y+o.h/2;let t0=0,t1=L;for(const [p,q,mn,mx] of [[x,dx,x0,x1],[y,dy,y0,y1]]){if(Math.abs(q)<1e-9){if(p<mn||p>mx){t0=1;t1=0}}else{let ta=(mn-p)/q,tb=(mx-p)/q;if(ta>tb)[ta,tb]=[tb,ta];t0=Math.max(t0,ta);t1=Math.min(t1,tb)}}if(t0<=t1&&t0>0)L=Math.min(L,t0)}
    else if(o.r){const fx=o.x-x,fy=o.y-y,pr=fx*dx+fy*dy,pp=fx*fx+fy*fy-pr*pr;if(pr>0&&pp<o.r*o.r)L=Math.min(L,pr-Math.sqrt(o.r*o.r-pp))}}
  const ex=Math.max(0,Math.min(BR_W,x+dx*L)),ey=Math.max(0,Math.min(BR_W,y+dy*L));return [ex,ey]}
function agRay(f,a,dmg,o={}){const B=BR;const sx=f.x+Math.cos(a)*f.r,sy=f.y+Math.sin(a)*f.r,[ex,ey]=agRayEnd(B,sx,sy,a);const vx=ex-sx,vy=ey-sy,L2=vx*vx+vy*vy||1;let hit=0;
  B.f.forEach(e=>{if(e.s===f.s||e.hp<=0||e.bench||e.off)return;const t=Math.max(0,Math.min(1,((e.x-sx)*vx+(e.y-sy)*vy)/L2)),px=sx+vx*t,py=sy+vy*t,R=e.r*(e.st.grow?1.5:1);if(Math.hypot(e.x-px,e.y-py)<R){hit++;brDmg(f,e,dmg,o.kind||'wp',{w:f.w});if(o.exec&&e.hp>0&&e.hp<e.mx*o.exec&&!e.svBoss){brDmg(f,e,e.hp+999,'ult',{raw:1});brPop(e.x,e.y-e.r-26,'🎯 ELIMINATED','#fca5a5',15)}}});
  B.beams.push({x1:sx,y1:sy,x2:ex,y2:ey,col:o.col||'#fde68a',life:o.life||.12,wd:o.wd||2.5});B.booms.push({x:sx,y:sy,r:7,life:.08});return hit}
function agentStep(f,dt){const B=BR;if(f.mag==null){f.mag=20;f.rl=0;f.agT=0}
  if(f.ulQ&&f.ulQ.length){f.ulT=(f.ulT||0)-dt;if(f.ulT<=0){f.ulT=.28;const tg=f.ulQ.shift();const g=tg&&tg.hp>0?tg:brFoe(f);if(g){agRay(f,Math.atan2(g.y-f.y,g.x-f.x),110,{kind:'ult',exec:.25,col:'#f87171',wd:5,life:.25});B.shake=.25;if(!B.sim)snd('boom')}}}
  if(f.rl>0){f.rl-=dt;if(f.rl<=0){f.mag=20;f.rl=0;brPop(f.x,f.y-f.r-24,'🔫 พร้อม','#86efac',12)}return}
  if(f.st.frz||f.st.stun)return;const g=brFoe(f);
  if(!g||Math.hypot(g.x-f.x,g.y-f.y)>BR_W*.85){if(f.mag<10&&f.mag>0){f.rl=3+Math.random()*2;brPop(f.x,f.y-f.r-24,'🔄 รีโหลด','#fde68a',12)}return}
  f.agT-=dt;if(f.agT>0||f.mag<=0)return;f.agT=.5*(f.bAspd||1);
  const head=B.time-(f.agHurt||-9)>3&&!(f.hsCd>B.time)||f.mag===1;let d=AG_D*(f.agBoost>0?1.3:1)*(head?2:1);if(f.agBoost>0)f.agBoost--;if(head){f.hsCd=B.time+3;brPop(g.x,g.y-g.r-26,'🎯 HEADSHOT','#fde68a',14)}
  agRay(f,Math.atan2(g.y-f.y,g.x-f.x)+(Math.random()-.5)*.05,d,{col:head?'#fef08a':'#fde68a',wd:head?4:2.5});f.mag--;if(!B.sim&&Math.random()<.5)snd('hit');
  if(f.mag<=0){f.rl=3+Math.random()*2;brPop(f.x,f.y-f.r-24,'🔄 รีโหลด…','#fde68a',13)}}
function agentDraw(x,B){B.f.forEach(f=>{if(!f.k||f.k.wp.k!=='agent'||f.hp<=0||f.bench||f.off||f.mag==null)return;const R=f.r*(f.st.grow?1.5:1),w=R*2,y=f.y+R+5,x0=f.x-R;x.save();
  if(f.rl>0){x.fillStyle='rgba(0,0,0,.55)';x.fillRect(x0,y,w,4);x.fillStyle='#fde68a';const tot=f.rlTot||(f.rlTot=f.rl);x.fillRect(x0,y,w*(1-Math.max(0,f.rl)/Math.max(f.rl,3)),4);x.font='10px sans-serif';x.textAlign='center';x.fillStyle='#fde68a';x.fillText('🔄',f.x,y+12)}
  else{f.rlTot=0;const tw=w/20;for(let i=0;i<20;i++){x.fillStyle=i<f.mag?(f.mag<=5?'#f87171':'#fde68a'):'rgba(0,0,0,.45)';x.fillRect(x0+i*tw,y,tw-1,4)}}
  if(f.cloakT>B.time){x.strokeStyle='rgba(203,213,225,.6)';x.setLineDash([3,4]);x.beginPath();x.arc(f.x,f.y,R+4,0,6.28);x.stroke()}x.restore()})}

/* ---------- 🗣️ กิตติธาดา's day event ---------- */
const KT={n:'กิตติธาดา โสมรรค',from:Date.parse('2026-11-21T00:00:00+07:00'),to:Date.parse('2026-11-22T23:59:59+07:00'),lines:['dev ขอแอด…','ผู้พัฒนาเกม…','เดี๋ยวนะ…','ฟังก่อน!','อีกเรื่องนึง','แล้วรู้ป่าว','สรุปคือ…','จริงๆ นะ','ไม่ใช่แบบนั้น','555+','พูดอีกรอบ','ขอเวลานอก']};
const KT_ON=Date.now()>=KT.from&&Date.now()<=KT.to;
const isKt=p=>KT_ON&&p&&p.name===KT.n;
function ktBanner(){if(!KT_ON||document.getElementById('ktBan'))return;const p=RGP.find(q=>q.name===KT.n);if(!p)return;const d=document.createElement('div');d.id='ktBan';d.innerHTML=`<img src="${p.img}" alt=""><span><b>🗣️ กิตติธาดา's day</b><small>💬 ได้รับพาสซีฟพิเศษ · 🔓 เล่นได้ทุกคน · ถึง 22/11</small></span><span class="kt-b">…</span>`;const h=document.getElementById('bdBan')||document.querySelector('header');h&&h.after(d)}
try{ktBanner()}catch(e){}
function freeBanner(){if(!freeOn()||document.getElementById('frBan'))return;const d=document.createElement('div');d.id='frBan';d.innerHTML=`<span class="fr-i">🔓</span><span><b>วันปลดล็อกตัวลับ</b><small>${freeLk()?'🪷 ของขวัญคืนลอยกระทง · ตัวลับทุกตัว + ตัวลับสุดยอดเล่นได้ฟรี · ถึงเที่ยงคืนคืนนี้':'ตัวลับทุกตัว + ตัวลับสุดยอด 4 ตัว เล่นได้ฟรี · ถึง 23/11 เที่ยงคืน'}</small></span>`;const h=document.getElementById('ktBan')||document.getElementById('bdBan')||document.querySelector('header');h&&h.after(d)}
try{freeBanner()}catch(e){}
/* ---------- 📜 Kardia ch.4–6 launch: countdown → open now ---------- */
const KD_LATE=Date.parse('2026-12-10T00:00:00+07:00'),KD_LATE_END=Date.parse('2026-12-17T23:59:59+07:00');
function kdBanner(){const now=Date.now();if(now>KD_LATE_END)return;let d=document.getElementById('kdBan');
  if(!d){d=document.createElement('button');d.id='kdBan';d.type='button';d.onclick=()=>kdLaunch();const h=document.getElementById('frBan')||document.getElementById('ktBan')||document.getElementById('bdBan')||document.querySelector('header');if(!h)return;h.after(d)}
  const open=now>=KD_LATE;d.classList.toggle('open',open);
  if(open){d.innerHTML='<span class="kd-i">📜</span><span class="kd-t"><b>Kardia บทที่ 4–6 เปิดแล้ว!</b><small>เล่นต่อจนจบเรื่อง · ศึกสุดท้ายกับทีมเงาของคุณเอง</small></span><span class="kd-c">เล่นเลย ▶</span>';return}
  const t=Math.max(0,KD_LATE-now),dd=Math.floor(t/864e5),hh=Math.floor(t/36e5)%24,mm=Math.floor(t/6e4)%60,ss=Math.floor(t/1e3)%60,p=n=>String(n).padStart(2,'0');
  d.innerHTML=`<span class="kd-i">📜</span><span class="kd-t"><b>Kardia บทที่ 4–6</b><small>เปิดทุกบท พฤหัสฯ 10 ธ.ค. 00:00 · เล่นบท 1–3 รอได้เลย</small></span><span class="kd-c">${dd?dd+'ว ':''}${p(hh)}:${p(mm)}:${p(ss)}</span>`;
  setTimeout(kdBanner,1000-(now%1000)+20)}
/* Kardia countdown banner removed (v2.7.1) */
/* ---------- 📼 teaser: He's coming ---------- */
const HZ={to:Date.parse('2026-11-30T23:59:59+07:00'),p:.03};
function hzMaybe(run,cv){if(run.sim)return;let seen=0;try{seen=sessionStorage.getItem('hzS')==='1'}catch(e){}const fH=window.hzForce==='h',fE=window.hzForce==='e';window.hzForce=0;const r=Math.random(),live=false;const doH=fH||(!fE&&live&&r<HZ.p),doE=fE||(!fH&&live&&r>=HZ.p&&r<HZ.p+.02);if(!doH&&!doE)return;try{sessionStorage.setItem('hzS','1')}catch(e){}setTimeout(()=>{if(BR===run&&!run.over&&!run.dead){doH?hzRun(run,cv):eyeRun(run)}},700+Math.random()*1500)}
function hzLines(run){const me=run.f.find(f=>f.s===0),nm=me?nm1(me.p.name):'?';let w=0;try{w=Object.values(brWins()).reduce((a,b)=>a+(+b||0),0)}catch(e){}const d=new Date(),hm=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'),late=d.getHours()<5||d.getHours()>=23;
 const L=[['I can see you','ฉันเห็นเธอนะ'],["Don't look away",'อย่าหันหนี'],['You blinked.','เธอเพิ่งกะพริบตา'],["I'm behind the screen",'ฉันอยู่หลังจอ'],['Why did you stop?','หยุดทำไม'],
  ['I know you, '+nm,'ฉันรู้จักเธอ '+nm],late?["It's "+hm+'. You should be asleep.','ตี '+hm+' แล้วนะ ทำไมยังไม่นอน']:["It's "+hm+'. I always know.','ตอนนี้ '+hm+' ฉันรู้เสมอ'],[w+' wins. I watched every one.','ชนะมา '+w+' ครั้ง ฉันดูทุกครั้ง'],['You came back.','เธอกลับมาอีกแล้ว'],
  ['Where am I','ที่นี่ที่ไหน'],["I know this isn't real",'ฉันรู้ว่านี่ไม่ใช่เรื่องจริง'],["This isn't your game anymore",'นี่ไม่ใช่เกมของเธอแล้ว'],['Someone else is playing','มีคนอื่นเล่นอยู่'],['Count the cards again','ลองนับการ์ดอีกรอบสิ'],['There used to be more of us','เมื่อก่อนเรามีมากกว่านี้'],
  ["He's here",'เขามาแล้ว'],["He doesn't have a card",'เขาไม่มีการ์ด'],['He was never in the class photo','เขาไม่เคยอยู่ในรูปรุ่น'],["Don't say his name",'อย่าเรียกชื่อเขา'],['He remembers your face','เขาจำหน้าเธอได้'],
  ["H̷e̵'̶s̸ ̷w̴a̸t̵c̶h̷i̵n̸g̷",'ช̷̵่ว̶ย̸ด̷̵้ว̴ย̸'],['▮▮▮ is coming ▮▮▮','▮▮▮ กำลังมา ▮▮▮'],['01001000 01000101','หันหลังสิ'],['Turn around','หันหลังสิ']];
 return [rgPick(L)[0]]}
function hzRun(run,cv){const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,T=15+Math.random()*10,t0=performance.now();run.paused=true;
 const o=document.createElement('div');o.className='hz';o.innerHTML='<div class="hz-d"></div><div class="hz-n"></div><div class="hz-s"></div><div class="hz-v">▶ PLAY <b>00:00:00</b></div><div class="hz-t"></div><div class="hz-f"></div><div class="hz-g"></div>';document.body.appendChild(o);
 run.hz=1;const DM=o.querySelector('.hz-d');
 const N=o.querySelector('.hz-n'),tx=o.querySelector('.hz-t'),fl=o.querySelector('.hz-f'),vc=o.querySelector('.hz-v b'),G=o.querySelector('.hz-g');
 const lines=hzLines(run),mEnd=3+(T-5)*.45,fEnd=T-.7,slot=(mEnd-3)/lines.length,odd=rgPick(['Turn around',"He's already here","Don't turn around",'He is in the room',"He's behind you"]);
 let au=null;try{if(SND.on){sndInit();const A=SND.ctx;if(A){const g=A.createGain();g.gain.value=0;g.connect(A.destination);const os=A.createOscillator();os.type='sawtooth';os.frequency.value=46;const lp=A.createBiquadFilter();lp.type='lowpass';lp.frequency.value=180;os.connect(lp);lp.connect(g);const b=A.createBuffer(1,A.sampleRate*2,A.sampleRate),dd=b.getChannelData(0);for(let i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*.35;const ns=A.createBufferSource();ns.buffer=b;ns.loop=true;const ng=A.createGain();ng.gain.value=.05;ns.connect(ng);ng.connect(g);os.start();ns.start();au={A,g,os,ns}}}}catch(e){}
 let cur=-1,fN=0,fNext=0,sil=0,oddDone=0,jT=0,lastF=0;
 const step=now=>{const s=(now-t0)/1000;if(!document.body.contains(o))return;
  vc.textContent='00:00:'+String(Math.floor(s+13)).padStart(2,'0');
  if(!o.classList.contains('on')){o.classList.add('on');document.body.classList.add('hz-on')}DM.style.opacity=s<mEnd?.25:Math.min(.9,.25+.65*(s-mEnd)/(fEnd-mEnd));
  if(au){const v=s<mEnd?.08:s<fEnd?.08+.16*Math.min(1,(s-mEnd)/(fEnd-mEnd)):0;au.g.gain.setTargetAtTime(v,au.A.currentTime,.2)}
  if(!RM&&s>1&&now-jT>140+Math.random()*260){jT=now;o.style.transform=`translateX(${(Math.random()-.5)*6}px)`}
  if(s>=3&&s<mEnd){const i=Math.min(lines.length-1,Math.floor((s-3)/slot));if(i!==cur){cur=i;const L=lines[i],st=RM?'i':rgPick(['type','type','i','fl']);tx.className='hz-t '+st;tx.textContent='';tx.dataset.full=L;tx.dataset.t0=now}
   const L=tx.dataset.full||'';if(tx.classList.contains('type')){const k=Math.min(L.length,Math.floor((now-tx.dataset.t0)/75));tx.textContent=L.slice(0,k)}else tx.textContent=L;
   tx.style.opacity=1}
  else if(s>=mEnd){tx.textContent=''}
  if(s>=mEnd&&s<fEnd){if(RM){if(!fN){fN=1;fl.innerHTML=Array.from({length:60},()=>`<span>He's coming</span>`).join('');fl.style.color='#991b1b'}}
   else{const p=(s-mEnd)/(fEnd-mEnd),gap=Math.max(28,320*(1-p));if(now-lastF>gap){lastF=now;const k=p<.3?1:p<.6?3:7;for(let j=0;j<k;j++){fN++;const sp=document.createElement('span');const isOdd=!oddDone&&p>.45&&Math.random()<.04;if(isOdd)oddDone=1;sp.textContent=isOdd?odd:"He's coming";sp.style.color=`rgb(${Math.round(180+60*p)},${Math.round(180-160*p)},${Math.round(170-150*p)})`;if(isOdd)sp.style.color='#e5e7eb';fl.appendChild(sp)}if(fl.childNodes.length>900)fl.removeChild(fl.firstChild)}
    if(!sil&&p>.55&&p<.8&&Math.random()<.02){sil=1;G.classList.add('show');setTimeout(()=>G.classList.remove('show'),85)}}}
  if(s>=fEnd&&s<T){o.classList.add('blk')}
  if(s>=T){hzEnd(o,run,au);return}
  requestAnimationFrame(step)};requestAnimationFrame(step);
 const nz=()=>{if(!document.body.contains(o))return;const s=(performance.now()-t0)/1000;N.style.backgroundPosition=`${Math.random()*100}% ${Math.random()*100}%`;N.style.opacity=.18;setTimeout(nz,110)};nz()}

/* ---------- 👁️ teaser: The Eyes ---------- */
function hzSeen(){try{return sessionStorage.getItem('hzS')==='1'}catch(e){return false}}
function hzMark(){try{sessionStorage.setItem('hzS','1')}catch(e){}}
function eyeRun(run){if(document.querySelector('.eye-o'))return;hzMark();if(run){run.paused=true;run.hz=1}
 const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,o=document.createElement('div');o.className='eye-o';o.innerHTML='<canvas></canvas><p class="eye-t"></p>';document.body.appendChild(o);document.documentElement.classList.add('eye-lock');
 const c=o.querySelector('canvas'),x=c.getContext('2d'),T=o.querySelector('.eye-t'),dpr=Math.min(2,devicePixelRatio||1);let W,H;const rs=()=>{W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;c.style.width=W+'px';c.style.height=H+'px'};rs();addEventListener('resize',rs);
 const nz=document.createElement('canvas');nz.width=nz.height=96;const nx=nz.getContext('2d'),nzDraw=()=>{const id=nx.createImageData(96,96);for(let i=0;i<id.data.length;i+=4){const v=Math.random()*255;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255}nx.putImageData(id,0,0)};nzDraw();
 const t0=performance.now(),E=[{lid:0,bl:null},{lid:0,bl:null}];let look={x:0,y:0},tgt={x:0,y:0},nextB=t0+5500+Math.random()*2000,taps=0,lastNz=0,shown=0;
 const lang=0,TX=[['I see you','ฉันเห็นเธอ'],["There's no way out",'ไม่มีทางออก']];
 let au=null;try{if(SND.on){sndInit();const A=SND.ctx;if(A){const g=A.createGain();g.gain.value=0;g.connect(A.destination);const os=A.createOscillator();os.type='sine';os.frequency.value=38;os.connect(g);os.start();au={A,g,os}}}}catch(e){}
 const click=()=>{try{if(!au)return;const A=au.A,b=A.createBuffer(1,A.sampleRate*.03,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)*.25;const s=A.createBufferSource(),g=A.createGain();g.gain.value=.5;s.buffer=b;s.connect(g);g.connect(A.destination);s.start()}catch(e){}};
 const blink=(which,slow)=>{const now=performance.now();(which==null?[0,1]:[which]).forEach(i=>{E[i].bl={t:now,d:slow?520:200}});click()};
 const sched=now=>{const r=Math.random();if(r<.15)blink(Math.random()<.5?0:1);else if(r<.35){blink(null);setTimeout(()=>blink(null),330)}else blink(null,Math.random()<.4);nextB=now+2000+Math.random()*5000};
 const block=e=>{e.preventDefault();e.stopPropagation()};['keydown','wheel','touchmove','contextmenu'].forEach(k=>addEventListener(k,block,{capture:true,passive:false}));
 o.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const cx=W/2,cy=H*.42;tgt={x:Math.max(-1,Math.min(1,(e.clientX-cx)/(W/2))),y:Math.max(-1,Math.min(1,(e.clientY-cy)/(H/2)))};if(performance.now()-t0>3000)blink(null);taps++;if(taps===5&&shown){T.textContent=TX[1][lang]}});
 o.addEventListener('pointermove',e=>{const cx=W/2,cy=H*.42;tgt={x:Math.max(-1,Math.min(1,(e.clientX-cx)/(W/2))),y:Math.max(-1,Math.min(1,(e.clientY-cy)/(H/2)))}});
 const eye=(cx,cy,ew,eh,lid,a)=>{x.save();x.globalAlpha=a;x.beginPath();x.moveTo(cx-ew,cy);x.bezierCurveTo(cx-ew*.55,cy-eh*1.25,cx+ew*.55,cy-eh*1.25,cx+ew,cy);x.bezierCurveTo(cx+ew*.55,cy+eh*1.2,cx-ew*.55,cy+eh*1.2,cx-ew,cy);x.closePath();x.save();x.clip();
  const g=x.createRadialGradient(cx,cy-eh*.2,eh*.3,cx,cy,ew*1.05);g.addColorStop(0,'#d4d4d4');g.addColorStop(.6,'#9ca3af');g.addColorStop(1,'#262626');x.fillStyle=g;x.fillRect(cx-ew,cy-eh*1.3,ew*2,eh*2.6);
  x.globalAlpha=a*.35;x.globalCompositeOperation='multiply';x.fillStyle=x.createPattern(nz,'repeat');x.fillRect(cx-ew,cy-eh*1.3,ew*2,eh*2.6);x.globalCompositeOperation='source-over';x.globalAlpha=a;
  const pr=eh*.98,px=cx+look.x*ew*.2,py=cy+look.y*eh*.12;const pg=x.createRadialGradient(px,py,pr*.2,px,py,pr);pg.addColorStop(0,'#000');pg.addColorStop(.85,'#050505');pg.addColorStop(1,'#1a1a1a');x.fillStyle=pg;x.beginPath();x.arc(px,py,pr,0,6.28);x.fill();
  x.fillStyle='#fff';[[-.03,-.18,.075],[.1,-.17,.05],[.26,-.16,.055]].forEach(([u,v,r])=>{x.beginPath();x.arc(px+u*pr*1.6,py+v*pr*1.6,pr*r,0,6.28);x.fill()});
  x.fillStyle='#000';if(lid>0){x.fillRect(cx-ew-2,cy-eh*1.3,ew*2+4,eh*1.3*lid);x.fillRect(cx-ew-2,cy+eh*1.3-eh*1.3*lid,ew*2+4,eh*1.3*lid)}x.restore();x.restore()};
 const step=now=>{if(!document.body.contains(o))return;const s=(now-t0)/1000;x.setTransform(dpr,0,0,dpr,0,0);x.fillStyle='#000';x.fillRect(0,0,W,H);
  if(now-lastNz>(RM?400:90)){lastNz=now;nzDraw()}
  if(s>2.5){const a=1,br=RM?1:1+.015*Math.sin(s*1.3),ew=Math.min(W*.215,140)*br,eh=ew*.62,cy=H*.42,gap=ew*1.25;look.x+=(tgt.x-look.x)*.06;look.y+=(tgt.y-look.y)*.06;
   if(now>nextB&&s>5)sched(now);E.forEach(e=>{if(e.bl){const k=(now-e.bl.t)/e.bl.d;if(k>=1){e.bl=null;e.lid=0}else e.lid=k<.5?k*2:2-k*2}});
   eye(W/2-gap,cy,ew,eh,E[0].lid,a);eye(W/2+gap,cy,ew,eh,E[1].lid,a);
   if(s>6.5&&!shown){shown=1;T.textContent=TX[0][lang];T.style.opacity=.85;if(!RM){setTimeout(()=>T.style.opacity=0,1400);setTimeout(()=>T.style.opacity=.85,1650)}}}
  if(au)au.g.gain.setTargetAtTime(s>2.5?.035:0,au.A.currentTime,.5);
  requestAnimationFrame(step)};requestAnimationFrame(step)}

/* ---------- 🕹️ he.exe ---------- */
const HX_W=96,HX_H=160,HX_S=4,HXC={k:'#000',dg:'#0f2a1a',g:'#2f6b3f',gr:'#8a8f8a',w:'#e8ece6',r:'#b3261e',y:'#c9c35a',dk:'#07130c',bl:'#3b6fd8',pk:'#e86aa8',or:'#e8902a',pu:'#7a3fb0'};
let HX=null;
const HX_PACH=()=>RGP.find(p=>p.name.startsWith('พชร '))||PEOPLE[0],HX_ITT=()=>RGP.find(p=>p.name.startsWith('อิทธิพัทธ์'))||PEOPLE[1];
function hxProg(){try{return JSON.parse(localStorage.getItem('hxProg')||'{}')||{}}catch(e){return {}}}
function hxSave(p){try{localStorage.setItem('hxProg',JSON.stringify(p))}catch(e){}}
function hxLate(){return new Date().getHours()<5}
function hxMe(){let p=null;try{const w=JSON.parse(localStorage.getItem('brWins')||'{}');const k=Object.keys(w).sort((a,b)=>w[b]-w[a])[0];p=RGP.find(q=>q.name===k)}catch(e){}return p||PEOPLE[Math.floor(Math.random()*PEOPLE.length)]}
function hxPool(ex=[]){return PEOPLE.concat(SECRET).filter(p=>!ex.includes(p.name)&&p.name!==HX_ITT().name&&p.name!==HX_PACH().name)}
const HX_FC={};
function hxFace(p,sz0=9){const sz=sz0*2,k=p.name+sz;if(HX_FC[k])return HX_FC[k];const c=document.createElement('canvas');c.width=c.height=sz;const x=c.getContext('2d');x.fillStyle=HXC.gr;x.fillRect(0,0,sz,sz);const im=new Image();im.onload=()=>{x.imageSmoothingEnabled=true;const w=im.width,h=im.height;x.drawImage(im,w*.29,h*.15,w*.42,w*.42,0,0,sz,sz);try{const d=x.getImageData(0,0,sz,sz);const Q=v=>Math.round(Math.round(v/255*4)/4*255*.88);for(let i=0;i<d.data.length;i+=4){const l=(d.data[i]+d.data[i+1]+d.data[i+2])/3;for(let j=0;j<3;j++)d.data[i+j]=Q(d.data[i+j]*.8+l*.2)}x.putImageData(d,0,0)}catch(e){}};im.src=p.img;HX_FC[k]=c;return c}
/* skinwalker mash-up face: strips of 2-5 faces, misaligned */
function hxMash(n=4,opt={}){const c=document.createElement('canvas');c.width=c.height=18;hxMashDraw(c,n,opt);return c}
function hxMashDraw(c,n,opt={}){const x=c.getContext('2d'),src=rgShuf(hxPool()).slice(0,n).map(p=>hxFace(p,9));if(opt.me)src[Math.floor(Math.random()*src.length)]=HX.meFace;x.fillStyle='#000';x.fillRect(0,0,18,18);const cuts=[0,4,7,10,13,18];for(let i=0;i<5;i++){const s=src[i%src.length],y0=cuts[i],h=cuts[i+1]-y0,off=n<=1?0:Math.round((Math.random()-.5)*(n>=4?4:2));x.drawImage(s,0,y0,18,h,off,y0,18,h)}
 if(opt.dots||(n>=5)){x.fillStyle='#000';x.fillRect(1,6,16,4);x.fillStyle=HXC.w;x.fillRect(5,7,2,2);x.fillRect(11,7,2,2)}if(n>=3){x.globalAlpha=.5;x.drawImage(c,0,14,18,4,0,15,18,4);x.globalAlpha=1}return c}
function hxBeep(f,d=.08,type='square',v=.05){try{if(!SND.on||!HX)return;sndInit();const A=SND.ctx;if(!A)return;const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.value=f;g.gain.value=v*(HX.vol||1);g.gain.exponentialRampToValueAtTime(.0001,A.currentTime+d);o.connect(g);g.connect(A.destination);o.start();o.stop(A.currentTime+d+.02)}catch(e){}}
function hxStep(echo){hxBeep(90,.05,'triangle',.06);if(echo)setTimeout(()=>hxBeep(80,.05,'triangle',.05),190)}
function hxKnock(){hxBeep(120,.07,'square',.12);setTimeout(()=>hxBeep(110,.07,'square',.12),230)}
let HX_IMG=null;function hxPhoto(){if(!HX_IMG){HX_IMG=new Image();HX_IMG.src='img/x08.png?v=1'}return HX_IMG}
function hxOpen(){if(document.querySelector('.hx'))return;try{if(BR&&!BR.over)BR.paused=true}catch(e){}hxPhoto();
 const o=document.createElement('div');o.className='hx';o.innerHTML='<div class="hx-scr"><canvas width="384" height="640"></canvas><div class="hx-crt"></div><div class="hx-cap"></div><div class="hx-msg"></div></div><div class="hx-ctl"></div><button class="hx-q" aria-label="ออก">✕</button>';document.body.appendChild(o);document.documentElement.classList.add('eye-lock');
 const lo=document.createElement('canvas');lo.width=HX_W*2;lo.height=HX_H*2;
 HX={o,D:o.querySelector('canvas').getContext('2d'),lo,g:lo.getContext('2d'),ctl:o.querySelector('.hx-ctl'),msg:o.querySelector('.hx-msg'),key:{},joy:{x:0,y:0},hold:{},t:0,idle:0,me:hxMe(),scene:null,deaths:{},vol:1,t0:performance.now(),last:performance.now()};
 HX.meFace=hxFace(HX.me,9);hxFace(HX_PACH(),9);hxFace(HX_ITT(),9);hxPool().forEach(p=>hxFace(p,9));
 o.querySelector('.hx-q').onclick=()=>{if(HX.quitting)return;HX.quitting=1;HX.msg.textContent="you can leave. i can't.";HX.msg.className='hx-msg on';setTimeout(hxClose,2000)};
 const km={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r'},kd=e=>{if(!HX)return;HX.idle=0;const m=km[e.key];if(m){HX.key[m]=1;e.preventDefault()}else if(e.key===' '||e.key==='Enter'){if(!HX.hold.a){HX.hold.a=1;hxAct('a')}e.preventDefault()}},ku=e=>{if(!HX)return;const m=km[e.key];if(m)HX.key[m]=0;if(e.key===' '||e.key==='Enter'){HX.hold.a=0;hxAct('a-up')}};
 addEventListener('keydown',kd);addEventListener('keyup',ku);HX.unbind=()=>{removeEventListener('keydown',kd);removeEventListener('keyup',ku)};
 o.addEventListener('pointerdown',()=>{if(HX)HX.idle=0});
 hxTitle();requestAnimationFrame(hxLoop)}
function hxClose(){if(!HX)return;HX.unbind();HX.o.remove();HX=null;document.documentElement.classList.remove('eye-lock');try{if(BR&&!BR.over&&!BR.hz){BR.paused=false;BR.last=performance.now()}}catch(e){}}
function hxCap(s){const c=HX&&HX.o.querySelector('.hx-cap');if(!c)return;if(c.dataset.s!==(s||'')){c.dataset.s=s||'';c.textContent=s||'';c.classList.toggle('on',!!s)}}
function hxCtl(btns){hxCap('');const C=HX.ctl;C.innerHTML='';HX.joy={x:0,y:0};HX.hold={};btns.forEach(b=>{if(b==='joy'){const d=document.createElement('div');d.className='hx-joy';d.innerHTML='<i></i>';const k=d.querySelector('i');let id=null,cx=0,cy=0;
   d.addEventListener('pointerdown',e=>{e.preventDefault();id=e.pointerId;d.setPointerCapture(id);const r=d.getBoundingClientRect();cx=r.left+r.width/2;cy=r.top+r.height/2;mv(e)});const mv=e=>{if(e.pointerId!==id)return;let dx=(e.clientX-cx)/40,dy=(e.clientY-cy)/40;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}HX.joy={x:dx,y:dy};HX.idle=0;k.style.transform=`translate(${dx*30}px,${dy*30}px)`};d.addEventListener('pointermove',mv);const up=e=>{if(e.pointerId!==id)return;id=null;HX.joy={x:0,y:0};k.style.transform=''};d.addEventListener('pointerup',up);d.addEventListener('pointercancel',up);C.appendChild(d)}
  else{const x=document.createElement('button');x.className='hx-b'+(b[2]?' '+b[2]:'');x.textContent=b[0];x.dataset.a=b[1];x.addEventListener('pointerdown',e=>{e.preventDefault();HX.idle=0;HX.hold[b[1]]=1;hxAct(b[1])});const up=e=>{if(HX&&HX.hold[b[1]]){HX.hold[b[1]]=0;hxAct(b[1]+'-up')}};x.addEventListener('pointerup',up);x.addEventListener('pointerleave',up);x.addEventListener('pointercancel',up);C.appendChild(x)}})}
function hxBtn(a){return HX.ctl.querySelector(`[data-a="${a}"]`)}
function hxAct(a){const S=HX&&HX.scene;if(S&&S.act)S.act(a)}
function hxMove(){const k=HX.key;let x=HX.joy.x+(k.r?1:0)-(k.l?1:0),y=HX.joy.y+(k.d?1:0)-(k.u?1:0);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}return {x,y,l:Math.min(1,l)}}
function hxText(s,x,y,sz=9,col=HXC.w,al='center'){const D=HX.D;D.font=`700 ${sz*HX_S/4*2.25}px ui-monospace,Menlo,Consolas,"Courier New",monospace`;D.textAlign=al;D.textBaseline='middle';const lt=/^#[0-9a-f]{6}$/i.test(col)?(parseInt(col.slice(1,3),16)*.3+parseInt(col.slice(3,5),16)*.59+parseInt(col.slice(5,7),16)*.11)>110:true;if(!HX.noSh&&lt){D.lineJoin='round';D.lineWidth=4;D.strokeStyle='rgba(0,0,0,.8)';D.strokeText(s,x*HX_S,y*HX_S)}D.fillStyle=col;D.fillText(s,x*HX_S,y*HX_S)}
function hxWrap(s,x,y,sz,col,al,w=84){const words=s.split(' ');let line='',yy=y;const cw=sz*.45;words.forEach(wd=>{if((line+wd).length*cw>w){hxText(line.trim(),x,yy,sz,col,al);line='';yy+=sz*1.45}line+=wd+' '});if(line.trim())hxText(line.trim(),x,yy,sz,col,al);return yy}
function hxLoop(now){if(!HX)return;const dt=Math.min(.05,(now-HX.last)/1000);HX.last=now;HX.t+=dt;HX.idle+=dt;const S=HX.scene,g=HX.g;g.setTransform(2,0,0,2,0,0);g.imageSmoothingEnabled=false;
 if(HX.crash){HX.crash.t-=dt;if(HX.crash.t<=0){HX.crash=null}}else if(S&&S.step)S.step(dt);
 if(!HX.crash){g.fillStyle='#000';g.fillRect(0,0,HX_W,HX_H);if(S&&S.draw)S.draw(g);
  if(S&&S.play){const n=3+Math.floor(Math.random()*5);g.fillStyle='#000';for(let i=0;i<n;i++)g.fillRect(Math.floor(Math.random()*HX_W),Math.floor(Math.random()*HX_H),1,1);if(Math.random()<.004)HX.edge={t:.35,x:Math.random()<.5?1:HX_W-5,y:10+Math.random()*(HX_H-20)}}
  if(HX.edge&&HX.edge.t>0){HX.edge.t-=dt;g.fillStyle=HXC.w;g.fillRect(HX.edge.x,HX.edge.y,1,1);g.fillRect(HX.edge.x+3,HX.edge.y,1,1)}
  const dm=Math.min(.5,.1*((HX.deaths[HX.night]||0)));if(S&&S.play&&dm>0){g.fillStyle=`rgba(0,0,0,${dm})`;g.fillRect(0,0,HX_W,HX_H)}}
 else{const C=HX.crash;g.fillStyle='rgba(0,0,0,.02)';g.fillRect(0,0,HX_W,HX_H);g.fillStyle='#c0c0c0';g.fillRect(8,58,80,40);g.fillStyle='#000080';g.fillRect(8,58,80,7);g.fillStyle='#fff';g.fillRect(10,90,0,0);if(C.t<1.4){g.fillStyle='#000';g.fillRect(36,72,24,10);g.fillStyle=HXC.w;g.fillRect(42,76,2,2);g.fillRect(52,76,2,2)}}
 const D=HX.D;D.imageSmoothingEnabled=false;D.clearRect(0,0,384,640);D.drawImage(HX.lo,0,0,384,640);
 if(HX.crash){hxText('he.exe',12,61.5,5,'#fff','left');hxText('he.exe has stopped',48,70,5,'#000');hxText('responding',48,76,5,'#000');if(HX.crash.t>=1.4)hxText('[ Close ]',48,90,5,'#000')}else if(S&&S.text)S.text();
 if(S&&S.play&&!HX.crash&&HX.idle>10){hxText(HX.idle>30?"i'm still here.":'are you still there?',48,80,7,HXC.gr)}
 requestAnimationFrame(hxLoop)}
function hxMaybeCrash(N){if(N.crashDone||Math.random()>.0009)return;N.crashDone=1;HX.crash={t:3.2};hxBeep(800,.25,'square',.06)}
/* sprites */
function hxPerson(g,x,y,face,mode,look,col){x=Math.round(x);y=Math.round(y);g.fillStyle=col?col[0]:'#24502f';g.fillRect(x-4,y-3,8,8);g.fillStyle=col?col[1]:HXC.g;g.fillRect(x-3,y-3,6,7);g.fillStyle=HXC.y;g.fillRect(x-1,y-2,2,1);g.fillStyle=HXC.dk;g.fillRect(x-3,y+5,2,3);g.fillRect(x+1,y+5,2,3);
 const hy=y-12;if(mode==='wall'){g.fillStyle='#141414';g.fillRect(x-4.5,hy,9,9);g.fillStyle='#000';g.fillRect(x-4.5,hy+7,9,2)}else if(mode==='blank'){g.fillStyle='#b9b4a8';g.fillRect(x-4.5,hy,9,9);g.fillStyle='#9d988c';g.fillRect(x-4.5,hy+7,9,2)}else if(mode==='dots'){g.fillStyle='#000';g.fillRect(x-4.5,hy,9,9);g.fillStyle=HXC.w;g.fillRect(x-2.5,hy+4,1,1);g.fillRect(x+1.5,hy+4,1,1)}else if(face){g.drawImage(face,x-4.5+(look||0)*1.5,hy,9,9);if(look){g.fillStyle='rgba(0,0,0,.55)';g.fillRect(look>0?x-4.5:x+3,hy,1.5,9)}}}
function hxHim(g,x,y,sc=1,eyes=1,face){x=Math.round(x);y=Math.round(y);g.fillStyle='#030303';g.fillRect(x-2*sc,y-12*sc,4*sc,4*sc);g.fillRect(x-3*sc,y-8*sc,6*sc,10*sc);g.fillRect(x-3*sc,y+2*sc,2*sc,4*sc);g.fillRect(x+1*sc,y+2*sc,2*sc,4*sc);if(face){g.drawImage(face,x-2.5*sc,y-12.5*sc,5*sc,5*sc)}else if(eyes){g.fillStyle=HXC.w;g.fillRect(x-1*sc,y-10*sc,sc,sc);g.fillRect(x+1*sc,y-10*sc,sc,sc)}}
function hxScan(g,a=.3){g.fillStyle=`rgba(0,0,0,${a})`;for(let i=0;i<HX_H;i+=2)g.fillRect(0,i,HX_W,1)}
/* screens */
function hxTitle(){const P=hxProg(),nx=Math.min(P.n6?6:5,(P.n||0)+1),late=hxLate(),dz=P.dz||0;HX.night=0;const done=(P.n||0)>=6;hxCtl(done?[['▶ NIGHT 1','a'],['☰ SELECT','s']]:[['▶ START','a']]);
 HX.scene={act:a=>{if(a==='s'){hxBeep(500,.06);hxSelect();return}if(a==='a'){hxBeep(440,.1);if(done){hxStory(1);return}hxStory(P.n>=5&&!P.n6?5.5:nx)}},draw:g=>{g.fillStyle=HXC.dk;g.fillRect(0,0,HX_W,HX_H);hxScan(g,.5);if(Math.sin(HX.t*1.7)>-.8){g.fillStyle=HXC.w;g.fillRect(84,10,1,1);g.fillRect(87,10,1,1)}},
  text:()=>{const gl=Math.random()<.02?(Math.random()<.5?'help.exe':'here.exe'):'he.exe';hxText(gl,48,50,18,HXC.w);if(Math.floor(HX.t*2)%2===0)hxText('PRESS START',48,88,8,HXC.y);hxText((P.n||0)>=6?'★ COMPLETE':P.n6?'NIGHT 6':`NIGHT ${Math.min(5,nx)}`,48,102,7,(P.n||0)>=6?HXC.y:HXC.gr);const d=new Date();hxText(d.toLocaleTimeString('en-GB',{hour12:false}),48,150,6,HXC.gr);if(late)hxText("you shouldn't play this at night.",48,118,5,HXC.r);if(dz>0)hxText(`you died ${dz} time${dz>1?'s':''}. he remembers each one.`,48,130,4.5,HXC.gr)}}}
function hxSelect(){const P=hxProg();hxCtl([['1','n1'],['2','n2'],['3','n3'],['4','n4'],['5','n5'],['6','n6'],['ENDING','e'],['◀','b']]);
 HX.scene={act:a=>{if(a==='b'){hxTitle();return}if(a==='e'){hxEnding();return}const n=+a[1];if(n){hxBeep(440,.1);hxStory(n)}},draw:g=>{g.fillStyle=HXC.dk;g.fillRect(0,0,HX_W,HX_H);hxScan(g,.5)},
  text:()=>{hxText('NIGHT SELECT',48,22,8,HXC.y);const N=['ROLL CALL','CAM 4','NIGHT WATCH','THE CLIMB','THE PHOTO','COUNT AGAIN'];N.forEach((s,i)=>{const cl=(P.clean||0)&(1<<(i+1));hxText(`${i+1}  ${s}${cl?'  ★':''}`,14,44+i*14,5.5,cl?HXC.y:HXC.w,'left')});hxText('★ = no deaths',48,136,4.5,HXC.gr);hxText('ENDING = storage room',48,146,4.5,HXC.gr)}}}
const HX_ST={1:['there are '+(hxN()+1)+' of you tonight.',"one of them isn't anyone."],2:["he doesn't have a face.","so he borrows one."],3:["check their eyes."],4:["the real ones never stand still."],5:["he's been one of you all along."],6:["count again."]};
const HX_RU={1:['Count everyone before lights out.','Real cadets turn to look at you.','He cannot copy eyes properly.','If you report the wrong cadet, apologise.'],
 2:['He always walks the same way: parade, canteen, stairs, dorm, door.','When he knocks, hold the light until he leaves.','Cameras do not use power.','He never knocks twice.'],
 3:['Keep the light on him and he cannot move.','Do not walk the same way twice. He remembers your path.','Collect every card before you take the stairs.','Stare at him as long as you need.'],
 4:['Keep climbing. Do not stop on a landing.','Real cadets point the way up.','If a cadet only watches you, do not go near him.','The floor numbers will guide you.'],
 5:['Put every face back where it belongs.','Some faces are in the wrong place. Fix them.','Leave the last space empty.','Do not look at the empty space for too long.'],
 6:['All '+hxN()+' are here tonight.','One of them is you.','One of them is him.','Trust the rules.']};
function hxStory(n){if(n===5.5){hxCredits();return}HX.night=0;const L=HX_ST[n].slice();if(Math.random()<.35){const m=Math.max(1,Math.round((performance.now()-HX.t0)/60000));L.push(`${nm1(HX.me.name)}, you've been here ${m} minute${m>1?'s':''}.`)}
 let li=0,ci=0,txt=[''],typo=null,tk=0,done=0;hxCtl([['▶','a']]);
 HX.scene={act:a=>{if(a!=='a')return;if(!done){txt=L.slice();done=1;return}hxRules(n)},
  step:dt=>{if(done)return;tk-=dt;if(tk>0)return;tk=.07+Math.random()*.05;const s=L[li];if(typo){txt[li]=txt[li].slice(0,-1);typo=null;tk=.25;return}if(ci<s.length){if(Math.random()<.04&&s[ci]!==' '){txt[li]+=String.fromCharCode(97+Math.floor(Math.random()*26));typo=1;tk=.3;return}txt[li]+=s[ci++];hxBeep(220,.02,'square',.02)}else{li++;ci=0;tk=.6;if(li>=L.length)done=1;else txt.push('')}},
  text:()=>{let y=44;txt.forEach((s,i)=>{y=hxWrap(s,6,y,6,L[i]&&L[i].includes(nm1(HX.me.name))?HXC.r:HXC.w,'left')+12});hxText(`NIGHT ${n}`,48,20,8,HXC.gr);if(done&&Math.floor(HX.t*2)%2===0)hxText('▶',88,148,7,HXC.y)}}}
function hxRules(n){const R=HX_RU[n];hxCtl([['▶ BEGIN','a']]);HX.scene={act:a=>{if(a==='a'){hxBeep(300,.1);hxNight(n)}},draw:g=>{g.fillStyle='#2a2216';g.fillRect(0,0,HX_W,HX_H);g.fillStyle='#d9d2bd';g.fillRect(8,14,80,132);g.fillStyle='#b3261e';g.fillRect(46,10,4,6);g.fillStyle='rgba(0,0,0,.06)';for(let i=0;i<8;i++)g.fillRect(8,20+i*16,80,1)},
 text:()=>{hxText('RULES',48,24,8,'#3a2c1a');let y=38;R.forEach((r,i)=>{y=hxWrap(`${i+1}. ${r}`,12,y,5.4,'#1f170d','left',72)+12});hxText('— duty office',84,138,4,'#6b5a40','right')}}}
function hxWin(n){if(HX.forced&&HX.release){const r=HX.release;HX.release=null;setTimeout(r,1800)}const P=hxProg();P.n=Math.max(P.n||0,n);if(!(HX.deaths[n]))P.clean=(P.clean||0)|(1<<n);hxSave(P);hxBeep(660,.15);setTimeout(()=>hxBeep(880,.2),150);try{hxInvTick()}catch(e){}
 hxCtl([['▶','a']]);HX.scene={act:()=>{if(n===6)hxEnding();else hxCut(n)},text:()=>{hxText(`NIGHT ${n}`,48,64,9,HXC.gr);hxText('SURVIVED',48,80,10,HXC.w);hxText('...for now.',48,98,6,HXC.gr)}}}
function hxDead(n,retry){if(HX.forced&&HX.release){const r=HX.release;HX.release=null;setTimeout(r,2600)}HX.deaths[n]=(HX.deaths[n]||0)+1;const P=hxProg();P.dz=(P.dz||0)+1;hxSave(P);HX.vol=Math.max(.3,1-.15*HX.deaths[n]);const first=HX.deaths[n]===1,pup=hxMash(4,{me:1}),pa=hfPick(2),uk=uncRand(),us=uncStyleRand(),fc=document.createElement('canvas');fc.width=200;fc.height=240;hxBeep(880,.12,'sine',.05);hxBeep(55,.6,'sawtooth',.12);hxCtl([]);
 HX.scene={draw:g=>{if(HX.t-HX.dT<2.6)return;const ey=cx=>{g.fillStyle=HXC.gr;g.fillRect(cx-14,62,28,14);g.fillRect(cx-11,58,22,22);g.fillStyle='#000';g.fillRect(cx-8,60,16,18);g.drawImage(pup,cx-4,64,8,8);g.fillStyle=HXC.w;g.fillRect(cx-5,62,2,2)};ey(28);ey(68)},text:()=>{const e=HX.t-HX.dT,D=HX.D;if(e<1.3){hfStage2(fc,hfImg(pa[0]),hfImg(pa[1]),Math.min(1,e/1.1),.3);D.drawImage(fc,52,120,280,336);hxText('feel more.™',48,128,6,'#fff')}else if(e<2.5){uncDraw(fc,hfImg(pa[0]),uk,(e-1.3)/1.2,us);D.drawImage(fc,52,120,280,336)}else if(e>2.9)hxText(first?'I SEE YOU':'again?',48,110,11,HXC.w)}};HX.dT=HX.t;
 setTimeout(()=>{if(!HX||HX.forced)return;hxCtl([['↻ RETRY','r'],['✕ TITLE','t']]);HX.scene.act=a=>{if(a==='r')retry();else if(a==='t')hxTitle()}},3400)}
function hxHoldBar(N,dt,need,ok){if(HX.hold.a){N.hb=(N.hb||0)+dt;if(N.hb>=need){N.hb=0;HX.hold.a=0;ok()}}else N.hb=0}
/* NIGHT 1: Roll Call */
function hxN1(){const N={round:1,mis:0,dim:0,time:25,ghosts:[],me:{x:48,y:140}};HX.night=1;hxCtl(['joy',['REPORT','a','big']]);
 const setup=()=>{const n=N.round===3?8:6+N.round*2,pool=rgShuf(hxPool([HX.me.name])).slice(0,n);N.kids=[];N.time=25;const fi=Math.floor(Math.random()*n);let real=null;
  const place=()=>{let x,y,ok,t=0;do{x=10+Math.random()*76;y=38+Math.random()*86;ok=N.kids.every(k=>Math.hypot(k.x-x,k.y-y)>15)&&N.ghosts.every(k=>Math.hypot(k.x-x,k.y-y)>13)&&Math.hypot(x-48,y-140)>22;t++}while(!ok&&t<120);return {x,y}};
  for(let i=0;i<n;i++){const p=place(),fake=i===fi,r=N.round;let face=hxFace(pool[i],9),mode=null;
   if(r===4)mode=fake?'wall':'blank';else if(fake){if(r===1)face=hxMash(5,{dots:1});else if(r===2)face=hxMash(3);else if(r===3){face=hxFace(pool[(i+1)%n],9);real=pool[(i+1)%n]}else face=hxMash(2)}
   N.kids.push({...p,p:pool[i],face,fake,mode,turn:!(fake&&r===3)})}
  if(N.round===2){const p=place();N.kids.push({...p,itt:1,face:hxFace(HX_ITT(),9),mode:'wall'})}N.me.x=48;N.me.y=140};setup();
 HX.scene={play:1,act:a=>{},
  step:dt=>{N.time-=dt*(hxLate()?1.15:1);if(N.time<=0){hxDead(1,hxN1);return}const m=hxMove(),sp=34*dt*m.l;if(m.l>.1){N.me.x+=m.x/m.l*sp;N.me.y+=m.y/m.l*sp;N.stT=(N.stT||0)-dt;if(N.stT<=0){N.stT=.32;hxStep(N.mis>0)}}N.me.x=Math.max(5,Math.min(91,N.me.x));N.me.y=Math.max(30,Math.min(150,N.me.y));
   if(N.round>=4){N.shT=(N.shT||0)-dt;if(N.shT<=0){N.shT=4;N.kids.forEach(k=>{if(k.itt)return;k.x=Math.max(8,Math.min(88,k.x+(Math.random()-.5)*8));k.y=Math.max(36,Math.min(128,k.y+(Math.random()-.5)*8))})}}
   if(N.round===5){const f=N.kids.find(k=>k.fake);if(f&&Math.hypot(f.x-N.me.x,f.y-N.me.y)>26){f.rT=(f.rT||0)-dt;if(f.rT<=0){f.rT=2.5;f.x=10+Math.random()*76;f.y=38+Math.random()*86;f.face=hxMash(2)}}}
   N.tgt=null;let bd=13;N.kids.forEach(k=>{const d=Math.hypot(k.x-N.me.x,k.y-N.me.y);if(d<bd){bd=d;N.tgt=k}});
   hxHoldBar(N,dt,1,()=>{const b=N.tgt;if(!b)return;if(b.itt){N.msg={t:2.5,s:"he's not missing. he's waiting."};return}
    if(b.fake){hxBeep(330,.12);N.ghosts.push({x:b.x,y:b.y});if(N.round>=5){hxWin(1);return}N.round++;setup()}else{N.mis++;N.dim=Math.min(.7,N.dim+.25);hxBeep(70,.3,'sawtooth',.08);if(N.mis>=3)hxDead(1,hxN1)}});if(N.msg)N.msg.t-=dt},
  draw:g=>{g.fillStyle='#10241a';g.fillRect(0,0,HX_W,HX_H);g.fillStyle='#3a2c1a';g.fillRect(0,0,HX_W,24);g.fillStyle='#000';g.fillRect(42,8,12,16);g.fillStyle=HXC.y;g.fillRect(20,4,6,3);g.fillRect(70,4,6,3);g.fillStyle='#0b1f14';for(let y=26;y<HX_H;y+=8)g.fillRect(0,y,HX_W,1);
   N.ghosts.forEach(q=>hxPerson(g,q.x,q.y,null,'blank'));N.kids.forEach(q=>{const look=q.mode==='wall'||!q.turn?0:Math.sign(N.me.x-q.x);hxPerson(g,q.x,q.y,q.face,q.mode,look)});hxPerson(g,N.me.x,N.me.y,HX.meFace,null,0);
   if(N.tgt){g.strokeStyle=HXC.y;g.lineWidth=.5;g.strokeRect(N.tgt.x-6,N.tgt.y-14,12,23);if(N.hb>0){g.fillStyle=HXC.r;g.fillRect(N.tgt.x-6,N.tgt.y+11,12*N.hb,2)}}
   if(N.round===5){const m=HX.mask||(HX.mask=document.createElement('canvas'));m.width=HX_W;m.height=HX_H;const x=m.getContext('2d');x.fillStyle='rgba(0,0,0,.95)';x.fillRect(0,0,HX_W,HX_H);x.globalCompositeOperation='destination-out';x.beginPath();x.arc(N.me.x,N.me.y-4,24,0,6.28);x.fill();x.globalCompositeOperation='source-over';g.drawImage(m,0,0)}
   if(N.dim>0){g.fillStyle=`rgba(0,0,0,${N.dim})`;g.fillRect(0,0,HX_W,HX_H)}},
  text:()=>{hxText(`ROLL CALL ${N.round}/5`,48,30,6,HXC.y);hxText(`${Math.ceil(N.time)}s · ✕${N.mis}/2`,48,154,6,N.time<8?HXC.r:HXC.gr);if(N.msg&&N.msg.t>0)hxText(N.msg.s,48,40,5,HXC.w);else if(N.round===3&&N.time>15)hxText("two look the same. one won't look at you.",48,40,4.5,HXC.r);else if(N.round===4&&N.time>15)hxText('who is facing away?',48,40,4.5,HXC.r)}}}
/* NIGHT 2: Cam 4 */
const HX_CAM=['PARADE','CANTEEN','STAIRS','DORM'];
function hxN2(){const P=hxProg();if(!P.tut2){hxN2Tut();return}const N={t:0,pos:0,cam:3,mvT:5,pow:100,door:0,ph:0,lit:0,off:0,stare:0,seen:-1,face:hxMash(4),fake:0,itt:{c:1,t:6}};HX.night=2;
 hxCtl([['PARADE','c0','cam'],['CANTEEN','c1','cam'],['STAIRS','c2','cam'],['DORM','c3','cam'],['🔦 HOLD','l','big']]);
 HX.scene={play:1,act:a=>{if(a[0]==='c'){const c=+a[1];if(c!==N.cam){N.cam=c;N.face=hxMash(4);hxBeep(1200,.02,'square',.02);if(Math.random()<.07&&N.pos!==c)N.ph=.25;if(N.pos===c)N.seen=c}}},
  step:dt=>{hxMaybeCrash(N);N.t+=dt;if(N.t>=120){hxWin(2);return}const hr=N.t/20,fast=hr>=3+13/60&&hr<4+13/60;if(!N.st313&&hr>=3+13/60){N.st313=1;N.stare=1.5;hxBeep(40,1,'sawtooth',.1)}if(N.stare>0)N.stare-=dt;if(N.ph>0)N.ph-=dt;
   if(N.pos===N.cam&&N.pos<4)N.seen=N.cam;
   const holding=HX.hold.l&&N.pow>0;if(holding){N.pow=Math.max(0,N.pow-5*dt);N.lit+=dt;if(N.pos===4&&N.lit>=1.5){N.pos=Math.random()<.5?0:1;N.door=0;N.mvT=4.5;N.lit=0;N.seen=-1;hxBeep(200,.2,'triangle',.06)}if(N.fake>0&&N.lit>=1.5){N.fake=0;N.lit=0}}else N.lit=0;
   N.pow=Math.max(0,N.pow-dt*.08);if(N.pow<=0){N.off+=dt;if(N.off>4){hxDead(2,hxN2);return}}
   if(N.pos<4){N.mvT-=dt*(fast?2:1)*(hxLate()?1.3:1);if(N.mvT<=0){N.mvT=3.5+Math.random()*3;if(Math.random()<.75){N.pos+=(hr>=2&&Math.random()<.3&&N.pos<3)?2:1;N.pos=Math.min(4,N.pos);if(N.pos===4){N.door=4;hxKnock();N.kt=1.2}}}}else{N.door-=dt;N.kt-=dt;if(N.kt<=0){N.kt=1.4;hxKnock()}if(N.door<=0){hxDead(2,hxN2);return}}
   if(hr>=5&&N.pos<4&&N.fake<=0&&Math.random()<dt*.12){N.fake=3;hxKnock()}if(N.fake>0)N.fake-=dt;
   const I=N.itt;I.t-=dt;if(I.t<=0){I.c=Math.floor(Math.random()*4);I.t=5+Math.random()*5;I.x=-5}I.x=(I.x||0)+dt*12;
   const B=hxBtn('l');if(B)B.classList.toggle('alarm',N.pos===4||N.fake>0)},
  draw:g=>{if(N.pow<=0){g.fillStyle='#000';g.fillRect(0,0,HX_W,HX_H);if(N.off>2.5){g.fillStyle=HXC.w;g.fillRect(46,70,1,1);g.fillRect(49,70,1,1)}return}
   g.fillStyle='#0a1a10';g.fillRect(0,0,HX_W,100);const c=N.cam;
   if(c===0){g.fillStyle='#2f6b3f';g.fillRect(0,72,96,28);g.fillStyle=HXC.gr;g.fillRect(70,16,1,58);g.fillStyle=HXC.r;g.fillRect(71,16,8,5)}
   if(c===1){g.fillStyle='#4a3a26';g.fillRect(0,78,96,22);g.fillStyle=HXC.or;[[8,62],[38,66],[64,60]].forEach(([x,y])=>{g.fillRect(x,y,20,3);g.fillStyle='#6b5a40';g.fillRect(x+2,y+3,1,8);g.fillRect(x+17,y+3,1,8);g.fillStyle=HXC.or})}
   if(c===2){g.fillStyle=HXC.gr;for(let i=0;i<8;i++)g.fillRect(10+i*9,90-i*9,12,2)}
   if(c===3){g.fillStyle='#2b3f6b';g.fillRect(6,64,30,8);g.fillRect(60,64,30,8);g.fillStyle='#4a3a26';g.fillRect(38,70,20,16);hxPerson(g,48,80,null,'wall')}
   const I=N.itt;if(I.c===c&&I.x<100){hxPerson(g,I.x,82,hxFace(HX_ITT(),9),null,1);g.fillStyle='rgba(201,195,90,.35)';g.beginPath();g.moveTo(I.x+4,78);g.lineTo(I.x+30,70);g.lineTo(I.x+30,86);g.fill()}
   const here=N.pos===c||N.ph>0;if(N.stare>0)hxHim(g,48,64,3,1,N.face);else if(here)hxHim(g,c===3?20:c===2?60:50,c===2?56:76,1.6,1,N.face);
   g.fillStyle='rgba(232,236,230,.08)';for(let i=0;i<60;i++)g.fillRect(Math.random()*96,Math.random()*100,1,1);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,(HX.t*30)%100,96,2);
   g.fillStyle='#111';g.fillRect(0,101,96,59);g.fillStyle=HX.hold.l?HXC.y:'#1c1c1c';g.fillRect(4,104,40,46);g.fillStyle='#000';g.fillRect(10,108,28,42);if(N.pos===4){if(!N.dface){N.dface=document.createElement('canvas');N.dface.width=N.dface.height=18}N.dfT=(N.dfT||0)-1/60;if(N.dfT<=0){N.dfT=.6;hxMashDraw(N.dface,3,{me:1})}hxHim(g,24,142,1.3,1,HX.hold.l?N.dface:null)}
   const xs=[52,61,70,79,88];g.fillStyle=HXC.gr;g.fillRect(52,131,36,1);xs.forEach((x,i)=>{g.fillStyle=i===4?HXC.or:HXC.gr;g.fillRect(x-1,129,3,3)});if(N.seen>=0){g.fillStyle=HXC.r;g.fillRect(xs[N.seen]-2,124,5,3)}
   if(HX.hold.l&&N.lit>0){g.fillStyle=HXC.y;g.fillRect(4,151,40*Math.min(1,N.lit/1.5),2)}},
  text:()=>{const hr=N.t/20,h=Math.floor(hr),m=Math.floor((hr-h)*60);hxText(`CAM · ${HX_CAM[N.cam]}`,4,4,5,HXC.w,'left');hxText(`0${h}:${String(m).padStart(2,'0')}`,92,4,6,h===3&&m>=13&&m<20?HXC.r:HXC.y,'right');if(N.stare>0)hxText('03:13',48,30,9,HXC.r);hxText('DOOR',24,106,4.5,HXC.gr);hxText(`⚡${Math.ceil(N.pow)}%`,70,110,5,N.pow<25?HXC.r:HXC.gr);hxText('P  C  S  D  🚪',70,137,3.6,HXC.gr);hxText('last seen',70,120,3.6,HXC.r);if(Math.floor(HX.t*2)%2)hxText('● REC',4,95,5,HXC.r,'left');const I=N.itt;if(I.c===N.cam&&I.x>10&&I.x<60&&Math.sin(HX.t*2)>0)hxText('Pachara?',I.x,62,4.5,HXC.y)}}}
function hxN2Tut(){hxCtl([['▶ GOT IT','a']]);HX.scene={act:a=>{if(a==='a'){const P=hxProg();P.tut2=1;hxSave(P);hxN2()}},draw:g=>{g.fillStyle=HXC.dk;g.fillRect(0,0,HX_W,HX_H);const xs=[12,30,48,66,84];xs.forEach((x,i)=>{g.fillStyle=i===4?HXC.or:HXC.g;g.fillRect(x-4,60,8,8)});g.fillStyle=HXC.gr;for(let i=0;i<4;i++)g.fillRect(xs[i]+5,63,8,2);hxHim(g,12,54,.8,1)},
 text:()=>{hxText('HOW HE MOVES',48,22,7,HXC.y);['PAR','CAN','STA','DOR','🚪'].forEach((s,i)=>hxText(s,[12,30,48,66,84][i],74,4,HXC.w));hxWrap('Watch the cameras. He walks toward your door. When he knocks, HOLD 🔦 until he leaves.',6,90,5,HXC.w,'left');hxWrap('The red mark shows where you last saw him.',6,124,5,HXC.gr,'left')}}}
/* NIGHT 3: Night Watch (2 floors) */
const HX_M3=[[0,0,96,3],[0,317,96,3],[0,0,3,320],[93,0,3,320],[3,40,26,3],[45,40,48,3],[3,80,50,3],[70,80,23,3],[3,120,22,3],[42,120,51,3],[3,160,60,3],[80,160,13,3],[3,200,30,3],[50,200,43,3],[3,240,52,3],[72,240,21,3],[3,280,20,3],[40,280,53,3],[45,3,3,22],[30,123,3,18],[60,203,3,20],[30,283,3,18]];
function hxHitW(W,x,y,r=2.5){return W.some(([a,b,w,h])=>x+r>a&&x-r<a+w&&y+r>b&&y-r<b+h)}
function hxN3(){const N={me:{x:48,y:306},dir:-Math.PI/2,bat:100,got:0,he:{x:80,y:20},litT:0,pop:0,trail:[],cam:160,mir:0,
  cards:[[12,22],[80,60],[15,100],[80,140],[14,180],[80,222],[14,262]].map(([x,y])=>({x,y,ok:0})),bats:[[86,100],[10,60],[86,180],[10,220],[86,300]].map(([x,y])=>({x,y,ok:0}))};HX.night=3;
 const pool=rgShuf(hxPool([HX.me.name])).slice(0,6);hxCtl(['joy',['🔦 HOLD','a','big']]);
 HX.scene={play:1,act:()=>{},
  step:dt=>{hxMaybeCrash(N);const m=hxMove(),on=HX.hold.a&&N.bat>0;N.on=on;if(m.l>.15){N.dir=Math.atan2(m.y,m.x);const sp=28*dt*m.l,nx=N.me.x+m.x/m.l*sp,ny=N.me.y+m.y/m.l*sp;if(!hxHitW(HX_M3,nx,N.me.y))N.me.x=nx;if(!hxHitW(HX_M3,N.me.x,ny))N.me.y=ny;N.stT=(N.stT||0)-dt;if(N.stT<=0){N.stT=.34;hxStep(Math.hypot(N.he.x-N.me.x,N.he.y-N.me.y)<45)}N.still=0}else N.still=(N.still||0)+dt;
   N.trT=(N.trT||0)-dt;if(N.trT<=0){N.trT=.1;N.trail.push({x:N.me.x,y:N.me.y});if(N.trail.length>400)N.trail.shift()}
   if(on){N.bat-=4.5*dt;if(N.bat<=0)N.bat=0}if(N.pop>0)N.pop-=dt;N.cam+=((N.me.y-80)-N.cam)*Math.min(1,dt*5);N.cam=Math.max(0,Math.min(160,N.cam));
   N.cards.forEach(c=>{if(!c.ok&&Math.hypot(c.x-N.me.x,c.y-N.me.y)<6){c.ok=1;N.got++;N.pop=1.6;N.popI=N.got;hxBeep(700,.06)}});N.bats.forEach(b=>{if(!b.ok&&Math.hypot(b.x-N.me.x,b.y-N.me.y)<6){b.ok=1;N.bat=Math.min(100,N.bat+60);hxBeep(900,.05)}});
   const H=N.he,dx=N.me.x-H.x,dy=N.me.y-H.y,dd=Math.hypot(dx,dy)||1,ang=Math.atan2(H.y-N.me.y,H.x-N.me.x),df=Math.abs(((ang-N.dir+Math.PI*3)%(Math.PI*2))-Math.PI),lit=on&&dd<56&&df<.6;
   let tx,ty,v;if(lit){N.litT+=dt;if(N.litT>2.5){tx=N.me.x;ty=N.me.y;v=6}else v=0}else{N.litT=Math.max(0,N.litT-dt*.5);const k=N.trail.length-1-100;if(N.still>2.5||k<0){tx=N.me.x;ty=N.me.y;v=N.still>2.5?4:9}else{const p=N.trail[Math.max(0,k)];tx=p.x;ty=p.y;v=16*(hxLate()?1.25:1)*(1+.05*N.got)}}
   if(v){const ax=tx-H.x,ay=ty-H.y,al=Math.hypot(ax,ay)||1,s=Math.min(al,v*dt),mx=H.x+ax/al*s,my=H.y+ay/al*s;if(!hxHitW(HX_M3,mx,H.y,1.5))H.x=mx;if(!hxHitW(HX_M3,H.x,my,1.5))H.y=my}
   if(lit&&!N.lf){N.lf=1;N.hface=hxMash(3)}if(!lit)N.lf=0;
   if(dd<5){hxDead(3,hxN3);return}if(N.got>=7&&N.me.y<14&&N.me.x>50&&N.me.x<70){hxWin(3)}},
  draw:g=>{g.save();g.translate(0,-Math.round(N.cam));g.fillStyle='#0d1b2a';g.fillRect(0,0,HX_W,320);g.fillStyle='#14263a';for(let y=0;y<320;y+=10)g.fillRect(0,y,HX_W,1);g.fillStyle='#5a5f6a';HX_M3.forEach(([a,b,w,h])=>g.fillRect(a,b,w,h));
   g.fillStyle=N.got>=7?HXC.y:'#2a3a4a';g.fillRect(52,4,16,8);g.fillStyle='#4a3a26';g.fillRect(31,124,1,14);g.fillStyle=HXC.y;g.fillRect(30,128,3,2);
   N.cards.forEach(c=>{if(!c.ok){const p=.5+.5*Math.sin(HX.t*3+c.x);g.fillStyle=`rgba(232,236,230,${.5+.5*p})`;g.fillRect(c.x-2,c.y-3,4,5)}});N.bats.forEach(b=>{if(!b.ok){g.fillStyle=HXC.y;g.fillRect(b.x-1,b.y-2,3,4)}});
   hxHim(g,N.he.x,N.he.y,1,0,N.lf?N.hface:null);hxPerson(g,N.me.x,N.me.y,HX.meFace,null,0);
   const m=HX.mask||(HX.mask=document.createElement('canvas'));m.width=HX_W;m.height=320;const x=m.getContext('2d');x.fillStyle='rgba(0,0,0,.96)';x.fillRect(0,0,HX_W,320);x.globalCompositeOperation='destination-out';x.beginPath();x.arc(N.me.x,N.me.y,9,0,6.28);x.fill();if(N.on){x.beginPath();x.moveTo(N.me.x,N.me.y);x.arc(N.me.x,N.me.y,56,N.dir-.6,N.dir+.6);x.closePath();x.fill()}x.globalCompositeOperation='source-over';g.drawImage(m,0,0);
   N.cards.forEach(c=>{if(!c.ok){g.fillStyle=`rgba(232,236,230,${.15+.12*Math.sin(HX.t*3+c.y)})`;g.fillRect(c.x-1,c.y-2,2,3)}});
   const dd=Math.hypot(N.he.x-N.me.x,N.he.y-N.me.y);if(dd<45&&Math.sin(HX.t*3)>.2){g.fillStyle=HXC.w;g.fillRect(Math.round(N.he.x)-1,Math.round(N.he.y)-10,1,1);g.fillRect(Math.round(N.he.x)+1,Math.round(N.he.y)-10,1,1)}g.restore();
   if(N.got>=7&&N.me.y>60){g.fillStyle=HXC.y;g.fillRect(58,2,4,2);g.fillRect(59,1,2,1)}
   if(N.pop>0){g.fillStyle=HXC.w;g.fillRect(34,56,28,34);const last=N.popI===7,f=last?HX.meFace:hxFace(pool[N.popI-1]||HX.me,9);g.drawImage(f,37,59,22,22);if(!last&&N.pop<1.0){g.fillStyle='#b9b4a8';g.fillRect(37,59,22,22*(1-N.pop))}if(last){g.fillStyle=HXC.r;g.fillRect(38,66,9,1);g.fillRect(49,66,9,1);g.fillRect(39,65,7,1);g.fillRect(50,65,7,1)}g.fillStyle=HXC.dk;g.fillRect(37,84,22,3)}},
  text:()=>{hxText(`CARDS ${N.got}/7`,4,154,5,HXC.w,'left');hxText(`🔦${Math.ceil(N.bat)}%`,92,154,5,N.bat<25?HXC.r:HXC.y,'right');if(N.got>=7)hxText('STAIRS ▲',48,8,5,HXC.y);if(Math.abs(N.me.y-130)<30&&N.me.x<50)hxText("I'm sorry. come out.",48,20,4.5,'#6b7a8a')}}}
/* NIGHT 4: The Climb */
function hxN4(){const N={x:48,t:0,dist:0,he:-60,hp:0,obs:[],lands:[],pieces:0,floor:3,spd:46,hit:0,fl:[3,4,5,4,3,2,3,4,5,6,5,4,3]};HX.night=4;hxCtl(['joy']);
 for(let i=1;i<14;i++){const y=-i*170;const ittL=i===6;N.lands.push({y,kind:ittL?'itt':Math.random()<.45?'him':'real',x:Math.random()<.5?22:74,face:null})}
 HX.scene={play:1,act:()=>{},
  step:dt=>{hxMaybeCrash(N);N.t+=dt;if(N.t>=75){hxWin(4);return}const m=hxMove();N.x=Math.max(8,Math.min(88,N.x+m.x*60*dt));const sp=N.hit>0?N.spd*.4:N.spd;N.hit=Math.max(0,N.hit-dt);N.dist+=sp*dt;N.he+=43*dt;if(N.he>=N.dist-4){hxDead(4,hxN4);return}
   N.spT=(N.spT||0)-dt;if(N.spT<=0){N.spT=.7+Math.random()*.6;const k=Math.random();N.obs.push({y:N.dist+180,x:8+Math.random()*80,w:k<.3?22:10,k:k<.15?'piece':k<.55?'box':'bed'})}
   N.obs=N.obs.filter(o=>{const sy=N.dist-o.y+130;if(sy>170)return false;if(Math.abs(sy-130)<6&&Math.abs(o.x-N.x)<o.w/2+3){if(o.k==='piece'){N.pieces++;hxBeep(800,.05);return false}if(!o.hitd){o.hitd=1;N.hit=.8;hxBeep(80,.1,'square',.06)}}return true});
   N.lands.forEach(L=>{const sy=N.dist+L.y+130;if(!L.face){L.face=L.kind==='him'?hxMash(3):L.kind==='itt'?hxFace(HX_ITT(),9):hxFace(rgPick(hxPool()),9)}if(L.kind==='him'&&Math.abs(sy-130)<8&&Math.abs(L.x-N.x)<8&&!L.got){L.got=1;hxDead(4,hxN4)}});
   N.floor=N.fl[Math.min(N.fl.length-1,Math.floor(N.dist/170))]},
  draw:g=>{g.fillStyle='#1a1410';g.fillRect(0,0,HX_W,HX_H);const off=N.dist%20;g.fillStyle='#3a2c1a';for(let y=-20;y<HX_H;y+=20){g.fillRect(0,y+off,HX_W,3)}g.fillStyle='#5a4630';g.fillRect(0,0,4,HX_H);g.fillRect(92,0,4,HX_H);
   N.lands.forEach(L=>{const sy=N.dist+L.y+130;if(sy<-20||sy>180)return;g.fillStyle='#4a3a26';g.fillRect(0,sy+6,HX_W,4);hxPerson(g,L.x,sy,L.kind==='him'&&Math.random()<.1?hxMash(2):L.face,null,0,L.kind==='itt'?['#3b2f6b','#5b4fa0']:null);if(L.kind!=='him'){g.fillStyle=HXC.y;g.fillRect(L.x+4,sy-14+Math.sin(HX.t*4),1,6);g.fillRect(L.x+3,sy-14,3,1)}});
   N.obs.forEach(o=>{const sy=N.dist-o.y+130;if(o.k==='piece'){g.fillStyle=HXC.bl;g.fillRect(o.x-3,sy-3,6,5);g.fillStyle=HXC.w;g.fillRect(o.x-2,sy-2,2,2)}else{g.fillStyle=o.k==='box'?'#6b5a40':'#2b3f6b';g.fillRect(o.x-o.w/2,sy-3,o.w,6)}});
   hxPerson(g,N.x,130,HX.meFace,null,0);if(N.hit>0&&Math.floor(HX.t*10)%2){g.fillStyle='rgba(179,38,30,.3)';g.fillRect(0,0,HX_W,HX_H)}
   const hy=130+(N.dist-N.he)*.9;if(hy<175)hxHim(g,48,Math.min(170,hy),1.4,1)},
  text:()=>{hxText(`${N.floor}F`,90,6,7,HXC.y,'right');hxText(`📷 ${N.pieces}`,4,6,6,HXC.w,'left');const gap=Math.round(N.dist-N.he);hxText(`▼ ${gap}`,48,154,5,gap<30?HXC.r:HXC.gr);const L=N.lands.find(l=>l.kind==='itt'&&Math.abs(N.dist+l.y)<40);if(L)hxText('find him.',48,40,5,'#a89be0');hxText(`${Math.max(0,Math.ceil(75-N.t))}s`,48,6,5,HXC.gr)}}}
/* NIGHT 5: The Photo (3x4 swap puzzle) */
function hxMarked(){const src=hxPhoto(),c=document.createElement('canvas');c.width=280;c.height=182;const x=c.getContext('2d');x.imageSmoothingEnabled=false;try{x.drawImage(src,0,0,280,182)}catch(e){}
 const T=['#1e3a8a','#7c2d12','#14532d'];for(let r=0;r<3;r++){x.fillStyle=T[r];x.globalAlpha=.18;x.fillRect(0,r*60.7,280,60.7)}x.globalAlpha=1;
 x.strokeStyle='#d11';x.lineWidth=4;x.lineCap='round';x.beginPath();x.moveTo(10,170);x.bezierCurveTo(80,60,180,150,270,20);x.stroke();
 [[40,30,16],[150,95,18],[230,140,14],[95,150,12]].forEach(([cx,cy,r])=>{x.beginPath();x.ellipse(cx,cy,r,r*.8,.3,0,6.28);x.stroke()});
 x.fillStyle='#d11';x.font='bold 30px "Courier New",monospace';x.save();x.translate(60,110);x.rotate(-.25);x.fillText('COUNT',0,0);x.restore();x.save();x.translate(170,70);x.rotate(.18);x.fillText('AGAIN',0,0);x.restore();x.font='bold 44px "Courier New",monospace';x.fillText(String(hxN()+1),205,178);
 x.fillStyle='#fff';x.font='bold 12px monospace';for(let i=0;i<12;i++){x.fillText('ABCDEFGHIJKL'[i],(i%4)*70+3,Math.floor(i/4)*60.7+12)}return c}
function hxN5(){const N={t:120,sel:-1,ord:[],done:0,fin:0};HX.night=5;for(let i=0;i<12;i++)N.ord.push(i);do{N.ord=rgShuf(N.ord.slice())}while(N.ord.every((v,i)=>v===i));const img=hxMarked(),X0=6,Y0=34,PW=21,PH=20,IW=70,IH=60.67;
 hxCtl([['👁 PEEK','pk']]);const cv=HX.o.querySelector('canvas');const tap=e=>{if(!HX||HX.scene!==S||N.done)return;const r=cv.getBoundingClientRect(),lx=(e.clientX-r.left)/r.width*HX_W,ly=(e.clientY-r.top)/r.height*HX_H,c=Math.floor((lx-X0)/PW),rr=Math.floor((ly-Y0)/PH);if(c<0||c>3||rr<0||rr>2)return;const i=rr*4+c;HX.idle=0;if(N.sel<0){N.sel=i;hxBeep(500,.03)}else{const a=N.ord[N.sel];N.ord[N.sel]=N.ord[i];N.ord[i]=a;N.sel=-1;hxBeep(600,.04);if(N.ord.every((v,j)=>v===j)){N.done=1;N.fin=0;hxBeep(220,.6,'sawtooth',.06)}}};cv.addEventListener('pointerdown',tap);
 const S=HX.scene={play:1,act:()=>{},step:dt=>{if(HX.hold.pk&&!N.done)N.t-=dt*1.5;if(N.done){N.fin+=dt;if(N.fin>9){cv.removeEventListener('pointerdown',tap);hxWin(5)}return}N.t-=dt;if(N.t<=0){cv.removeEventListener('pointerdown',tap);hxDead(5,hxN5)}},
  draw:g=>{const ok=N.ord.filter((v,i)=>v===i).length,dk=ok/12*.55;g.fillStyle='#e8e4f4';g.fillRect(0,0,HX_W,HX_H);g.fillStyle='#b9b0d8';g.fillRect(2,32,92,72);
   if(!N.done||N.fin<4){for(let i=0;i<12;i++){const s=HX.hold.pk?i:N.ord[i],sx=(s%4)*IW,sy=Math.floor(s/4)*IH,dx=X0+(i%4)*PW,dy=Y0+Math.floor(i/4)*PH;try{g.drawImage(img,sx,sy,IW,IH,dx,dy,PW,PH)}catch(e){}if(s!==i&&Math.random()<.004){g.fillStyle='#000';g.fillRect(dx+5,dy+5,4,4)}g.strokeStyle=i===N.sel?HXC.r:'rgba(0,0,0,.4)';g.lineWidth=i===N.sel?1:.4;g.strokeRect(dx,dy,PW,PH)}
    if(N.done){const ex=X0+46.7/140*84,ey=Y0+78/91*60,a=Math.min(1,N.fin/3);if(N.fin<.1)hxBtn('pk')&&hxBtn('pk').remove();g.globalAlpha=a;hxHim(g,ex+3,ey+12,.75,1);g.globalAlpha=1}}
   else{const z=Math.min(1,(N.fin-4)/3),s=1+z*9;g.fillStyle='#000';g.fillRect(0,0,HX_W,HX_H);g.save();g.translate(48,70);g.scale(s,s);hxHim(g,0,8,1,1,N.fin>6?HX.meFace:null);g.restore()}
   if(dk>0&&!N.done){g.fillStyle=`rgba(0,0,0,${dk})`;g.fillRect(0,0,HX_W,HX_H)}hxScan(g,.15)},
  text:()=>{if(N.done&&N.fin>4){N.zc=N.zc||Object.assign(document.createElement('canvas'),{width:200,height:240});N.zk=N.zk||uncRand();const z=Math.min(1,(N.fin-4)/3);N.zs=N.zs||uncStyleRand();uncDraw(N.zc,hfImg(N.fin>6.5?HX.me:N.zp||(N.zp=rgPick(PEOPLE))),N.fin>6.5?'void':N.zk,z,N.fin>6.5?'darkgrain':N.zs);HX.D.globalAlpha=Math.min(1,(N.fin-4)*1.5);HX.D.drawImage(N.zc,32,100,320,384);HX.D.globalAlpha=1}if(N.done&&N.fin>7)hxText('thank you for letting me in.',48,140,5,HXC.w);else if(!N.done){hxText('THE PHOTO',48,12,7,'#3a2c6b');hxText('tap two pieces to swap · hold 👁 to peek',48,22,4,'#5a4e8a');hxText(`${Math.ceil(N.t)}s`,48,120,6,N.t<20?HXC.r:'#3a2c6b')}}}}
/* NIGHT 6: final roll call */
function hxN6(){const N={mis:0,time:45,me:{x:48,y:140}};HX.night=6;hxCtl(['joy',['REPORT','a','big']]);const pool=rgShuf(hxPool([HX.me.name])).slice(0,13);N.kids=[];
 const place=()=>{let x,y,ok,t=0;do{x=10+Math.random()*76;y=38+Math.random()*86;ok=N.kids.every(k=>Math.hypot(k.x-x,k.y-y)>15)&&Math.hypot(x-48,y-140)>22;t++}while(!ok&&t<150);return {x,y}};
 pool.forEach(p=>N.kids.push({...place(),face:hxMash(2),p}));N.kids.push({...place(),face:hxFace(HX_ITT(),9),real:1});
 HX.scene={play:1,act:()=>{},
  step:dt=>{N.time-=dt;if(N.time<=0){hxDead(6,hxN6);return}const m=hxMove(),sp=34*dt*m.l;if(m.l>.1){N.me.x+=m.x/m.l*sp;N.me.y+=m.y/m.l*sp}N.me.x=Math.max(5,Math.min(91,N.me.x));N.me.y=Math.max(30,Math.min(150,N.me.y));
   N.rs=(N.rs||0)-dt;if(N.rs<=0){N.rs=1.2;const k=rgPick(N.kids.filter(k=>!k.real));hxMashDraw(k.face,2)}
   N.tgt=null;let bd=13;N.kids.forEach(k=>{const d=Math.hypot(k.x-N.me.x,k.y-N.me.y);if(d<bd){bd=d;N.tgt=k}});
   hxHoldBar(N,dt,1,()=>{const b=N.tgt;if(!b)return;if(b.real){hxWin(6)}else{N.mis++;hxBeep(70,.3,'sawtooth',.08);b.face=hxMash(5,{dots:1});if(N.mis>=3)hxDead(6,hxN6)}})},
  draw:g=>{g.fillStyle='#150d22';g.fillRect(0,0,HX_W,HX_H);g.fillStyle='#2a1a3a';g.fillRect(0,0,HX_W,24);g.fillStyle='#000';g.fillRect(42,8,12,16);
   N.kids.forEach(q=>{hxPerson(g,q.x,q.y,q.face,null,0);if(q.real&&Math.sin(HX.t*2.3)>.93){g.fillStyle='#2a1a1a';g.fillRect(q.x-3.5,q.y-8,7,1.5)}});hxPerson(g,N.me.x,N.me.y,HX.meFace,null,0);
   if(N.tgt){g.strokeStyle=HXC.y;g.lineWidth=.5;g.strokeRect(N.tgt.x-6,N.tgt.y-14,12,23);if(N.hb>0){g.fillStyle=HXC.r;g.fillRect(N.tgt.x-6,N.tgt.y+11,12*N.hb,2)}}},
  text:()=>{hxText('FIND THE REAL ONE',48,30,6,HXC.y);hxText(`${Math.ceil(N.time)}s · ✕${N.mis}/2`,48,154,6,HXC.gr)}}}
function hxNight(n){({1:hxN1,2:hxN2,3:hxN3,4:hxN4,5:hxN5,6:hxN6})[n]()}
/* cutscenes (bright, scanlines) */
function hxScene(beats,done){let i=0,bt=0,tapMsg=null;hxCtl([['▶','a']]);const B=()=>beats[i];
 HX.scene={act:a=>{if(a!=='a')return;if(B().tap&&!tapMsg){tapMsg=B().tap;hxBeep(400,.05);return}i++;bt=0;tapMsg=null;if(i>=beats.length){done();return}hxBeep(330,.04)},step:dt=>{bt+=dt;if(B()&&B().auto&&bt>B().auto){i++;bt=0;if(i>=beats.length)done()}},
  draw:g=>{const b=B();if(!b)return;b.d(g,bt);hxScan(g,.35)},text:()=>{const b=B();if(!b){hxCap('');return}hxCap(b.s||'');if(tapMsg)hxText(tapMsg,48,100,7,HXC.w);if(b.big)hxText(b.big,48,130,7,b.bc||HXC.w)}}}
function hxConf(g,n=26){const C=[HXC.y,HXC.r,HXC.g,HXC.pk,HXC.bl,HXC.or];for(let i=0;i<n;i++){g.fillStyle=C[i%6];g.fillRect((i*37+HX.t*6)%96,(i*53+HX.t*14)%160,1,1)}}
function hxCrowd(g,rows,y0,faceFn,skip){for(let r=0;r<rows;r++)for(let c=0;c<7;c++){const id=r*7+c;if(skip&&skip(id))continue;hxPerson(g,12+c*12+(r%2)*3,y0+r*16,faceFn(id),null,0)}}
function hxCut(k){const pach=hxFace(HX_PACH(),9),itt=hxFace(HX_ITT(),9),fs=[];for(let i=0;i<28;i++)fs.push(hxFace(hxPool()[i%hxPool().length],9));const F=i=>fs[i%fs.length];
 const sky=g=>{g.fillStyle='#4a90e0';g.fillRect(0,0,HX_W,90);g.fillStyle='#3a9a4a';g.fillRect(0,90,HX_W,70);const C=[HXC.r,HXC.y,HXC.bl,HXC.g];for(let i=0;i<12;i++){g.fillStyle=C[i%4];g.beginPath();g.moveTo(i*8,8);g.lineTo(i*8+8,8);g.lineTo(i*8+4,14);g.fill()}};
 const hall=(g,on=7)=>{g.fillStyle='#3a2c1a';g.fillRect(0,0,HX_W,HX_H);g.fillStyle='#5a4630';g.fillRect(0,110,HX_W,50);for(let i=0;i<7;i++){g.fillStyle=i<on?'#ffd75a':'#2a2216';g.fillRect(6+i*13,20,5,4);if(i<on){g.fillStyle='rgba(255,215,90,.15)';g.fillRect(2+i*13,24,13,86)}}};
 const party=(g,ph=0)=>{g.fillStyle='#2a1640';g.fillRect(0,0,HX_W,HX_H);g.fillStyle='#4a2a6a';g.fillRect(0,112,HX_W,48);const L=[HXC.y,HXC.r,HXC.g,HXC.or];for(let i=0;i<4;i++){g.fillStyle='#000';g.fillRect(14+i*22,0,1,14);g.fillStyle=L[(i+ph)%4];g.fillRect(11+i*22,14,7,6)}[[20,40,HXC.r],[74,36,HXC.g],[60,46,HXC.pu]].forEach(([x,y,c])=>{g.fillStyle=c;g.fillRect(x-4,y-5,8,10);g.fillStyle='#ccc';g.fillRect(x,y+5,1,14)});hxConf(g,30)};
 const S={1:[{s:'PHOTO DAY. The whole class lines up for the class photo.',d:g=>{sky(g);hxCrowd(g,3,60,F);hxPerson(g,90,108,pach,null,0)}},
   {s:'"Everyone squeeze in!"',d:g=>{sky(g);hxCrowd(g,3,60,F);hxPerson(g,86+Math.sin(HX.t*6)*2,108,pach,null,0);g.fillStyle='#222';g.fillRect(44,128,8,6);g.fillRect(47,134,1,14);g.fillRect(44,134,1,14);g.fillRect(51,134,1,14)}},
   {s:'FLASH. "Perfect. That\'s everyone!"',d:(g,t)=>{sky(g);hxCrowd(g,3,60,F);hxPerson(g,90,108,pach,null,0);if(t<.25){g.fillStyle='rgba(255,255,255,.85)';g.fillRect(0,0,HX_W,HX_H)}}},
   {s:'Everyone leaves. Pachara is still standing at the edge.',d:g=>{sky(g);hxConf(g,40);hxPerson(g,90,108,pach,null,0)}},
   {big:'he waited his turn.',d:g=>{sky(g);hxConf(g,40);hxPerson(g,90,108,pach,null,0);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(0,0,HX_W,HX_H)}}],
  2:[{s:'ROLL CALL. Night inspection in the dorm hallway.',d:g=>{hall(g);for(let i=0;i<7;i++)hxPerson(g,8+i*12,104,i===6?pach:F(i),null,0)}},
   {s:'"...'+(hxN()-3)+', '+(hxN()-2)+', '+(hxN()-1)+', '+hxN()+'. All present."',d:g=>{hall(g);for(let i=0;i<7;i++)hxPerson(g,8+i*12,104,i===6?pach:F(i),null,0);g.fillStyle='#1a2a4a';g.fillRect(40+Math.sin(HX.t)*20,82,8,20);g.fillStyle='#000';g.fillRect(40+Math.sin(HX.t)*20,78,8,4)}},
   {s:'Pachara stands at the very end, one hand raised. (tap him)',tap:'"here."',d:g=>{hall(g);for(let i=0;i<7;i++)hxPerson(g,8+i*12,104,i===6?pach:F(i),null,0);g.fillStyle=HXC.g;g.fillRect(84,86,1,6)}},
   {s:'"Lights out."',auto:3.2,d:(g,t)=>{hall(g,Math.max(0,7-Math.floor(t*2.2)));for(let i=0;i<7;i++)hxPerson(g,8+i*12,104,i===6?pach:F(i),null,0);g.fillStyle=`rgba(0,0,0,${Math.min(.85,t*.27)})`;g.fillRect(0,0,HX_W,HX_H)}},
   {big:'he said "here" every night.',d:g=>{g.fillStyle='#000';g.fillRect(0,0,HX_W,HX_H)}}],
  3:[{s:'THE PARTY. Balloons, lamps, cake.',d:g=>{party(g,Math.floor(HX.t*2));for(let i=0;i<5;i++)hxPerson(g,12+i*14,124+Math.sin(HX.t*5+i)*1,F(i),null,0);hxPerson(g,88,124,pach,null,0)}},
   {s:'อิทธิพัทธ์: "Guess who\'s behind the mask!"',d:g=>{party(g,Math.floor(HX.t*2));for(let i=0;i<5;i++)hxPerson(g,12+i*14,124,F(i+5),null,0);hxPerson(g,74,124,itt,null,0,['#3b2f6b','#5b4fa0']);hxPerson(g,88,124,pach,null,0)}},
   {s:'He runs out of masks right before Pachara. "Sorry, next round!"',d:g=>{party(g,Math.floor(HX.t*2));for(let i=0;i<5;i++)hxPerson(g,12+i*14,124,F(i+5),null,0);hxPerson(g,76,124,itt,null,0,['#3b2f6b','#5b4fa0']);hxPerson(g,88,124,pach,null,0)}},
   {s:'Everyone dances. Behind the masks, nobody knows who is who. Nobody looks at Pachara.',d:g=>{party(g,Math.floor(HX.t*3));for(let i=0;i<6;i++)hxPerson(g,10+i*14+Math.sin(HX.t*4+i)*2,124+Math.abs(Math.sin(HX.t*6+i))*-2,F(i+9),null,0);hxPerson(g,90,124,pach,null,0)}},
   {big:'he learned that a face can be worn.',d:g=>{party(g,0);g.fillStyle='rgba(0,0,0,.6)';g.fillRect(0,0,HX_W,HX_H);g.drawImage(F(20),42,134,12,12)}}],
  4:[{s:'HIDE-AND-SEEK. "Best hiding spot in the dorm. Nobody will find you."',d:g=>{hall(g);g.fillStyle='#2a2216';g.fillRect(60,70,22,40);g.fillStyle=HXC.y;g.fillRect(78,90,2,2);hxPerson(g,48,104,itt,null,0,['#3b2f6b','#5b4fa0']);hxPerson(g,36,104,pach,null,0)}},
   {s:'😜 tape on the handle. "Wait here, I\'ll bring the seeker!"',d:g=>{hall(g);g.fillStyle='#2a2216';g.fillRect(60,70,22,40);g.fillStyle=HXC.y;g.fillRect(76,88,6,3);hxPerson(g,30+Math.min(30,HX.t%4*-10),104,itt,null,0,['#3b2f6b','#5b4fa0'])}},
   {s:'The party lamps flicker...',auto:2.4,d:(g,t)=>{party(g,Math.floor(t*4));if(t>1.6){g.fillStyle='#000';g.fillRect(0,0,HX_W,HX_H)}}},
   {auto:3,d:(g,t)=>{g.fillStyle='#000';g.fillRect(0,0,HX_W,HX_H);if(t>2&&!HX.kn){HX.kn=1;hxBeep(120,.08,'square',.12)}}},
   {s:'The lights come back. The tape is still on the handle. He tears it off.',d:g=>{HX.kn=0;hall(g);g.fillStyle='#000';g.fillRect(60,70,22,40);hxPerson(g,52,104,itt,null,0,['#3b2f6b','#5b4fa0'])}},
   {s:'"Pachara?" Nobody else looks up.',d:g=>{hall(g);g.fillStyle='#000';g.fillRect(60,70,22,40);hxPerson(g,30,104,itt,null,0,['#3b2f6b','#5b4fa0'])}},
   {big:'the roster always said '+hxN()+'.',d:g=>{g.fillStyle='#d9d2bd';g.fillRect(18,30,60,80);g.fillStyle='#3a2c1a';for(let i=0;i<8;i++)g.fillRect(24,40+i*8,30+(i*7)%18,2);g.fillStyle=HXC.r;g.fillRect(24,100,26,4)}}],
  5:[{s:'NOW. The same room, years later. Everyone in rows, like a photo.',d:g=>{party(g,Math.floor(HX.t*2));hxCrowd(g,4,60,F)}},
   {s:'Every face is right. Except one.',d:g=>{party(g,1);hxCrowd(g,4,60,i=>i===17?(HX.wf||(HX.wf=hxMash(2))):F(i));g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,0,HX_W,HX_H)}},
   {s:'The spare mask on the floor is gone.',d:g=>{party(g,0);g.fillStyle='#4a2a6a';g.fillRect(36,128,24,12)}},
   {big:'he learned to wear faces.',d:g=>{g.fillStyle='#000';g.fillRect(0,0,HX_W,HX_H)}},
   {big:'count again.',bc:HXC.r,d:g=>{g.fillStyle='#000';g.fillRect(0,0,HX_W,HX_H)}}]};
 hxScene(S[k],()=>{if(k===5)hxCredits();else hxStory(k+1)})}
function hxCredits(){const L=['he.exe','','a story about','being counted','','starring','the class of '+(hxN()+1),'',hxId()+' .......... ????','','thank you for playing','','THE END'];let t=0,stop=0;hxCtl([]);
 HX.scene={step:dt=>{t+=dt;if(!stop&&t>14){stop=1}if(t>22){const P=hxProg();P.n6=1;hxSave(P);hxStory(6)}},draw:g=>{g.fillStyle='#000';g.fillRect(0,0,HX_W,HX_H)},text:()=>{const y0=170-Math.min(t,14)*10;L.forEach((s,i)=>{const y=y0+i*10;if(y>0&&y<165){let tx=s;if(s==='THE END'&&t>16)tx=t>18?'THE '+hxOrd(hxN()+1):'THE 5ND';hxText(tx,48,y,s.startsWith(hxId())?5:6,s.startsWith(hxId())?HXC.r:HXC.w)}});if(t>19.5)hxText('count again.',48,150,6,HXC.r)}}}
function hxEnding(){const P=hxProg(),flaw=[1,2,3,4,5,6].every(n=>(P.clean||0)&(1<<n)),me=HX.meFace,masks=[];for(let i=0;i<hxN();i++)masks.push(hxFace(hxPool()[i%hxPool().length],9));
 const room=(g,turn)=>{g.fillStyle='#1a1424';g.fillRect(0,0,HX_W,HX_H);for(let i=0;i<=hxN();i++){const x=6+(i%9)*10,y=30+Math.floor(i/9)*11;g.fillStyle='#555';g.fillRect(x+3,y-2,1,2);if(i<hxN())g.drawImage(masks[i],x,y,8,8)}if(turn!=null)hxHim(g,78,130,1.4,1,turn?me:null);hxScan(g,.3)};
 const beats=[{s:'The storage room door is open.',d:g=>{g.fillStyle='#3a2c1a';g.fillRect(0,0,HX_W,HX_H);g.fillStyle='#000';g.fillRect(34,40,28,70)}},
  {s:hxN()+' masks hang on the wall. Every classmate. The '+hxOrd(hxN()+1).toLowerCase()+' hook is empty.',d:g=>room(g,null)},
  {s:'Something stands in the corner, facing the wall.',d:g=>room(g,0)},
  {s:'It turns around.',d:g=>room(g,1)},
  {big:'thank you for letting me in.',d:g=>room(g,1)},
  {big:hxId()+' has been counted.',bc:HXC.r,d:g=>{g.fillStyle='#000';g.fillRect(0,0,HX_W,HX_H)}},
  {s:'อิทธิพัทธ์ stands outside the open door, the tape in his hand.',d:g=>{g.fillStyle='#3a2c1a';g.fillRect(0,0,HX_W,HX_H);g.fillStyle='#000';g.fillRect(34,40,28,70);hxPerson(g,24,104,hxFace(HX_ITT(),9),null,0,['#3b2f6b','#5b4fa0']);g.fillStyle=HXC.y;g.fillRect(28,100,4,2)}}];
 if(flaw)beats.push({s:'The class photo. In the empty space, someone is standing.',d:g=>{g.fillStyle='#e8e4f4';g.fillRect(0,0,HX_W,HX_H);try{g.drawImage(hxPhoto(),0,0,140,91,6,40,84,60)}catch(e){}const ex=6+46.7/140*84,ey=40+78/91*60;g.drawImage(hxFace(HX_PACH(),9),ex+1,ey,6,6);g.drawImage(hxFace(HX_ITT(),9),ex+8,ey,6,6)}},{big:'he got his turn.',bc:'#3a2c6b',d:g=>{g.fillStyle='#e8e4f4';g.fillRect(0,0,HX_W,HX_H);try{g.drawImage(hxPhoto(),0,0,140,91,6,40,84,60)}catch(e){}const ex=6+46.7/140*84,ey=40+78/91*60;g.drawImage(hxFace(HX_PACH(),9),ex+1,ey,6,6);g.drawImage(hxFace(HX_ITT(),9),ex+8,ey,6,6)}});
 hxScene(beats,()=>hxEpilogue(flaw))}
function hxEpilogue(flaw){const L=['FILE '+hxId()+' · CLOSED','','There were '+(hxN()+1)+' cadets. The roster only ever counted '+hxN()+'.',"Pachara was never in the class photo. Nobody heard him say 'here'.",'During hide-and-seek, อิทธิพัทธ์ hid him in the storage room. Then the power went out.','When the lights came back, the room was empty. Nobody counted him missing.','Something learned that a face can be worn. It wore everyone, looking for its own.'].concat(flaw?['You never let it catch you. So it never took a face.','Pachara got his turn. He is in the photo now.','Counted: '+(hxN()+1)+'.']:['Every night you counted it, you let it in a little more.','Now it has a face. Yours.','อิทธิพัทธ์ is still looking.','','he remembers every death.','find a way through without dying.']);
 let li=0,ci=0,tk=0,done=0,txt=[''];hxCtl([['▶','a']]);HX.scene={act:a=>{if(a!=='a')return;if(!done){txt=L.slice();done=1;return}HX.noSh=0;const was=!n51On();try{achSet('achN51',1);if(was)setTimeout(()=>superReveal(N51),400)}catch(e){}hxTitle()},
  step:dt=>{if(done)return;tk-=dt;if(tk>0)return;tk=.035;const s=L[li];if(ci<s.length){txt[li]+=s[ci++]}else{li++;ci=0;tk=.5;if(li>=L.length)done=1;else txt.push('')}},
  draw:g=>{HX.noSh=flaw;g.fillStyle=flaw?'#e8e4f4':'#000';g.fillRect(0,0,HX_W,HX_H);hxScan(g,flaw?.05:.4)},
  text:()=>{let y=8;const c=flaw?'#2a1f4a':HXC.w;txt.forEach((s,i)=>{if(!s){y+=4;return}y=hxWrap(s,6,y,i===0?5.5:4.4,i===0?(flaw?'#7a3fb0':HXC.r):c,'left',84)+7});if(done&&Math.floor(HX.t*2)%2===0)hxText('▶',88,152,6,flaw?'#7a3fb0':HXC.y)}}}

/* ---------- 🗳️ Election Day daily boss (24/11) ---------- */
const BALLOT={i:RGP.length,name:'หีบบัตรยักษ์',s:[4.5,4.5,4.5,4.5,4.5],rar:3,npc:1,cat:'บอส',notes:{pros:['🗳️ บอสวันเลือกตั้ง'],cons:['นับคะแนนนาน']},img:'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%20240%20300%27%3E%3Crect%20width%3D%27240%27%20height%3D%27300%27%20fill%3D%27%231e3a8a%27/%3E%3Crect%20x%3D%2730%27%20y%3D%27120%27%20width%3D%27180%27%20height%3D%27150%27%20rx%3D%2710%27%20fill%3D%27%23f8fafc%27%20stroke%3D%27%230f172a%27%20stroke-width%3D%276%27/%3E%3Crect%20x%3D%2760%27%20y%3D%27118%27%20width%3D%27120%27%20height%3D%2712%27%20fill%3D%27%230f172a%27/%3E%3Crect%20x%3D%2786%27%20y%3D%2760%27%20width%3D%2768%27%20height%3D%2780%27%20fill%3D%27%23fde68a%27%20stroke%3D%27%230f172a%27%20stroke-width%3D%275%27%20transform%3D%27rotate%28-8%20120%20100%29%27/%3E%3Cpath%20d%3D%27M100%2092l14%2014%2026-30%27%20stroke%3D%27%2316a34a%27%20stroke-width%3D%279%27%20fill%3D%27none%27/%3E%3Ccircle%20cx%3D%2790%27%20cy%3D%27185%27%20r%3D%2716%27%20fill%3D%27%23fff%27%20stroke%3D%27%230f172a%27%20stroke-width%3D%275%27/%3E%3Ccircle%20cx%3D%27150%27%20cy%3D%27185%27%20r%3D%2716%27%20fill%3D%27%23fff%27%20stroke%3D%27%230f172a%27%20stroke-width%3D%275%27/%3E%3Ccircle%20cx%3D%2794%27%20cy%3D%27188%27%20r%3D%277%27/%3E%3Ccircle%20cx%3D%27146%27%20cy%3D%27188%27%20r%3D%277%27/%3E%3Cpath%20d%3D%27M80%20236q40-26%2080%200%27%20stroke%3D%27%23b91c1c%27%20stroke-width%3D%278%27%20fill%3D%27none%27/%3E%3Ctext%20x%3D%27120%27%20y%3D%27290%27%20font-size%3D%2722%27%20text-anchor%3D%27middle%27%20fill%3D%27%23fde68a%27%20font-family%3D%27sans-serif%27%20font-weight%3D%27700%27%3EVOTE%3C/text%3E%3C/svg%3E',ov:4.5};RGP.push(BALLOT);
const ELECT_DAY='2026-11-25';
addEventListener('DOMContentLoaded',()=>{try{BR_K[BALLOT.name]={t:'Election Day',wp:{n:'โยนบัตร',ic:'📄',k:'gun',d:7,cd:.8,c:3,spread:.15},ab:{n:'กาบัตร ✔️',ic:'✔️',cd:6,e:{shoot:[6,16]}},ul:{n:'ประกาศผล',ic:'📢',e:{nuke:100,confuse:2,shield:120}}};BR_HP[BALLOT.name]=1000}catch(e){console.warn('ballot',e)}});
function hxLive(){return Date.now()>=Date.parse('2026-11-29T00:00:00+07:00')}
function heExeStart(){if(hxLive())hxOpen()}
/* ---------- 🦠 system invasion ---------- */
/* v3.78: he.exe stays inside its own game. Nothing of it runs on the other pages any more: no changed photos, faces, names, titles or strangers in Brawl */
function hxInvLv(){return 0}
function hxInvTick(){}
let HX_INV_T=null;
function hxInvInit(){const lv=hxInvLv();if(!lv||HX_INV_T)return;
 HX_INV_T=setInterval(()=>{if(HX||document.querySelector('.hz,.eye-o')||document.hidden)return;const lv=hxInvLv();if(!lv)return;if(Math.random()<.35){const ims=[...document.querySelectorAll('.card img, .face img, img')].filter(i=>{const r=i.getBoundingClientRect();return r.width>30&&r.top>0&&r.bottom<innerHeight&&r.left>=0&&r.right<=innerWidth});if(ims.length&&Math.random()<.7){const im=rgPick(ims),p=RGP.find(q=>q.img&&typeof q.img==='string'&&im.src.includes(q.img.split('?')[0]));if(p&&!p.n51S){const k=uncRand(),ss=uncStyleRand();hfOver(im,180,c=>uncDraw(c,hfImg(p),k,1,ss));return}}if(ims.length){const im=rgPick(ims),r=im.getBoundingClientRect(),c=document.createElement('canvas');c.width=c.height=18;hxMashDraw(c,4);c.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:9999;image-rendering:pixelated;pointer-events:none`;document.body.appendChild(c);setTimeout(()=>c.remove(),110)}}
  if(lv>=3&&Math.random()<.15){const b=[...document.querySelectorAll('*')].find(e=>e.children.length===0&&/อีก \d/.test(e.textContent||''));if(b){const o=b.textContent;b.textContent='T-minus ∞';setTimeout(()=>{b.textContent=o},700)}}},9000);
 const q=document.querySelector('input[placeholder*="ค้นหา"]');if(q){const ph=q.placeholder;q.addEventListener('input',()=>{if(hxInvLv()&&/^he$/i.test(q.value.trim())){q.placeholder="he's here";const v=q.value;q.value='';setTimeout(()=>{q.value=v;q.placeholder=ph},900)}})}
 if(lv>=3){let old=document.title;document.addEventListener('visibilitychange',()=>{if(!hxInvLv()||hxInvLv()<3)return;if(document.hidden){old=document.title;document.title='come back.'}else{document.title='he.exe';setTimeout(()=>{document.title=old},2000)}})}}
let HX_TMP=null;
function hxInvBrawl(run){const lv=hxInvLv();if(lv<2||run.sim)return;if(Math.random()<.12){setTimeout(()=>{try{if(BR===run){brFeed('[???] joined the match');run.hxSil={t:2,x:Math.random()<.5?18:BR_W-18,y:Math.random()<.5?24:BR_W-24};setTimeout(()=>{if(BR===run)brFeed('[???] left')},5000)}}catch(e){}},4000+Math.random()*8000)}}
function hxInvDraw(x,B){const S=B.hxSil;if(!S||S.t<=0)return;S.t-=1/60;x.save();x.globalAlpha=Math.min(1,S.t*2)*.85;x.fillStyle='#050505';x.fillRect(S.x-5,S.y-22,10,10);x.fillRect(S.x-7,S.y-12,14,22);x.fillStyle='#fff';x.fillRect(S.x-3,S.y-18,2,2);x.fillRect(S.x+1,S.y-18,2,2);x.restore()}
function hxInfected(){const lv=hxInvLv();if(lv<4)return null;const d=new Date(),k=d.getFullYear()*400+d.getMonth()*31+d.getDate(),L=PEOPLE;return L[k%L.length].name}

/* ---------- 👤 #51 ??? ---------- */
const N51={i:RGP.length,name:hxId(),s:[4.2,4.2,4.2,4.2,4.2],rar:3,secret:true,cat:'ลับ',notes:{pros:['█████','███'],cons:['he was never in the class photo']},img:SIL_IMG,ov:4.2,cxS:1,n51S:1};RGP.push(N51);
function n51On(){return !!achGet('achN51',0)}
function n51Portrait(){try{const P=PEOPLE.concat(SECRET).filter(q=>hfOk(hfImg(q)));if(P.length>1){const c=document.createElement('canvas');c.width=300;c.height=360;const a=rgPick(P),b=rgPick(P);if(Math.random()<.3)hfStage2(c,hfImg(a),hfImg(b),.75,.4);else{c._lbl=hxId();uncDraw(c,hfImg(a),uncRand(),.8,uncStyleRand())}return c.toDataURL()}}catch(e){}try{const c=document.createElement('canvas');c.width=c.height=18;hxMashDraw(c,4,{dots:Math.random()<.5});const b=document.createElement('canvas');b.width=180;b.height=225;const x=b.getContext('2d');x.imageSmoothingEnabled=false;x.fillStyle='#050505';x.fillRect(0,0,180,225);x.drawImage(c,0,0,18,18,10,20,160,160);x.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<225;y+=3)x.fillRect(0,y,180,1);return b.toDataURL()}catch(e){return SIL_IMG}}
try{card=(o=>function(p,r){const e=o(p,r);try{const nm=hxInfected();if(nm&&p&&p.name===nm){const im=e.querySelector('img');if(im){const c=document.createElement('canvas');c.width=c.height=18;hxMashDraw(c,3);const b=document.createElement('canvas');b.width=180;b.height=225;const x=b.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(c,0,0,18,18,0,20,180,180);im.src=b.toDataURL()}}}catch(_){}return e})(card)}catch(e){}
function cxInT(src,tgt,d,kind){const B=BR;if(tgt.k.cxK==='aml'&&tgt.amlQ>B.time&&kind!=='self')return d*.7;if(tgt.k.cxK!=='n51'||kind==='dot'||kind==='self')return d;if(!(tgt.phN>B.time)){tgt.phN=B.time+10;brPop(tgt.x,tgt.y-tgt.r-16,'…','#e5e7eb',18);return 0}if(tgt.skinD>B.time&&Math.random()<.5){brPop(tgt.x,tgt.y-tgt.r,'MISS','#e5e7eb',14);return 0}return d}
addEventListener('DOMContentLoaded',()=>{try{
 CXSTEP.n51=(f,dt)=>{const B=BR;if(!f.n51I){f.n51I=1;f.n51B0=f.pMv||1;const g=cxNear(f);if(g&&g.k.ps)f.k=Object.assign({},f.k,{ps:g.k.ps});f.phN=B.time+2}
  const g=cxNear(f);f.n51B=0;if(g){const away=(g.vx||0)*(g.x-f.x)+(g.vy||0)*(g.y-f.y)>0;f.n51B=away?1:0}f.pMv=f.n51B0*(f.n51B?1.25:1);
  if(f.mk&&B.time>=f.mk.t){const v=f.mk.g;f.mk=null;if(v&&v.hp>0&&!v.st.inv){const gv=Math.hypot(v.vx||0,v.vy||0)||1;f.x=cxClamp(f,v.x-(v.vx||0)/gv*(v.r+f.r+4));f.y=cxClamp(f,v.y-(v.vy||0)/gv*(v.r+f.r+4));brDmg(f,v,N51_G,'ab');v.st.slow=Math.max(v.st.slow||0,1.5);brPop(v.x,v.y-v.r-20,'🖐️','#fff',18)}}};
 CXAB.n51=f=>{const g=cxNear(f);if(g){f.mk={g,t:BR.time+1.5};brPop(g.x,g.y-g.r-24,'👁️ I see you','#e5e7eb',13)}};
 CXUL.n51=f=>{f.skinT=BR.time+8;f.skinD=BR.time+3;const g=cxNear(f);if(g&&g.k.ps)f.k=Object.assign({},f.k,{ps:g.k.ps});f.st.dmgUp=[1.3,8]};
 const _cxIn=cxIn;cxIn=function(src,tgt,d,kind){if(src.k.cxK==='n51'){if(kind==='wp'&&src.n51B)d*=1.4;return d}return _cxIn(src,tgt,d,kind)};
 const _cxD=cxDraw;cxDraw=function(x,f){if(f.k.cxK!=='n51')return _cxD(x,f);const t=BR.time,R=f.r*(f.st.grow?1.5:1);x.save();x.strokeStyle='rgba(10,10,10,.9)';x.lineWidth=4;x.beginPath();for(let i=0;i<=24;i++){const a=i/24*6.28,r=R+5+Math.sin(a*6+t*5)*2;i?x.lineTo(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r):x.moveTo(f.x+Math.cos(a)*r,f.y+Math.sin(a)*r)}x.closePath();x.stroke();if(Math.sin(t*1.3)>-.9){x.fillStyle='#fff';x.fillRect(f.x-5,f.y-R-10,3,3);x.fillRect(f.x+2,f.y-R-10,3,3)}if(f.skinT>t){x.font='13px sans-serif';x.textAlign='center';x.fillText('🎭',f.x+R*.8,f.y-R*.8)}x.restore()};
 BR_K[N51.name]={t:'???',cxK:'n51',wp:{n:'มือเงา',ic:'🖐️',k:'melee',d:36},ab:{n:'I see you',ic:'👁️',cd:8,e:{cxAb:1}},ul:{n:'Skin Swap',ic:'🎭',e:{cxUl:1}},ps:{k:'n51',ic:'👤',n:'Borrowed Face',d:'เริ่มเกมยืมพาสซีฟศัตรู · ทุก 10 วิ โดนตีครั้งแรกทะลุผ่าน · ศัตรูเดินหนี: เร็ว +25% ดาเมจ +40%'}};BR_HP[N51.name]=1100;
 FX[N51.name]={pa:{n:'Borrowed Face',d:'คริติคอล +12%',crit:.12},ul:{n:'Skin Swap',d:'ดาเมจ 45 และทำให้มึน',dmg:[45],stun:1},qk:{n:'never counted',d:'10% โจมตีพลาด',miss:.1}};
 SUP['#51']={ic:'👁️',n:'I see you',d:'ศัตรูแข็ง 1.5 วิ',cd:16,e:{freeze:1.5}};
 FB_ULT['#51']={ic:'👁️',n:'ยืนข้างหลัง',d:'ผู้ถือบอลแข็ง 2 วิ บอลหลุด',k:'tgt',f:(F,pl,c)=>{if(fbOk(c)){c.frz=2;fbLoose(F,c,Math.random()*6.28,60)}}};
 setTimeout(()=>{BA_UL['#51']={ic:'🎭',n:'Skin Swap',d:'บล็อกสุ่ม 10 ก้อน −3 และตีบอส ×2',f:X=>{baDmgBlocks(X,rgShuf(X.blocks).slice(0,10),3);baBossHit(X,X.dmg*2)}}},0);
}catch(e){console.warn('n51',e)}});
let N51_G=40;

function hzEnd(o,run,au){document.body.classList.remove('hz-on');run.hz=0;try{if(au){au.g.gain.cancelScheduledValues(0);au.g.gain.value=0;au.os.stop();au.ns.stop()}}catch(e){}o.remove();if(BR===run&&!run.dead){run.paused=false;run.last=performance.now()}}

function ktStep(f,dt){const B=BR;f.ktT=(f.ktT||0)-dt;if(f.ktT>0)return;f.ktT=.33;const E=B.f.filter(e=>e.s!==f.s&&e.hp>0&&!e.bench&&!e.off);if(!E.length)return;const g=E.reduce((a,b)=>Math.hypot(b.x-f.x,b.y-f.y)<Math.hypot(a.x-f.x,a.y-f.y)?b:a);const a=Math.atan2(g.y-f.y,g.x-f.x)+(Math.random()-.5)*.35,sp=260;
  B.pj.push({o:f,x:f.x+Math.cos(a)*f.r,y:f.y+Math.sin(a)*f.r,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,sp,d:1,ic:rgPick(KT.lines),txt:1,b:0,life:1.5,w:null,boom:0,hom:0,sz:11,hit:0})}
/* ---------- 🎂 birthday event ---------- */
const BDAY={n:'ภคณจิตต์ ทัศนประเสริฐ',m:11,d:19,self:1.5,ally:1.15};
const BDAY_ON=(()=>{try{const t=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Bangkok'}));return t.getMonth()+1===BDAY.m&&t.getDate()===BDAY.d}catch(e){return false}})();
const isBd=p=>BDAY_ON&&p&&p.name===BDAY.n;
if(BDAY_ON){const p=RGP.find(q=>q.name===BDAY.n);if(p){p.s0=p.s.slice();p.s=p.s.map(v=>Math.round(v*BDAY.self*100)/100);p.ov=p.s.reduce((a,b)=>a+b,0)/5;p.bday=1}}
function bdayTB(){if(!BDAY_ON||!RB||!RB.R)return;RB.R.forEach(T=>{if(!T.some(F=>isBd(F.p)))return;T.forEach(F=>{if(isBd(F.p)||!F.tmp)return;for(let i=0;i<5;i++)F.tmp[i]+=Math.round(rgStat(F,i)*(BDAY.ally-1)*100)/100});RB.log&&RB.log.push('🎂 วันเกิดภคณจิตต์! เพื่อนร่วมทีมค่าสถานะ +15%')})}
function brBday(B){if(!BDAY_ON||!B||!B.f)return;[0,1].forEach(sd=>{const T=B.f.filter(f=>f.s===sd);if(!T.some(f=>isBd(f.p)))return;T.forEach(f=>{if(f.bdOk)return;f.bdOk=1;const q=isBd(f.p)?BDAY.self:BDAY.ally;f.bDmg=(f.bDmg||1)*q;f.mx=Math.round(f.mx*q);f.hp=f.mx})})}
function bdayBanner(){if(!BDAY_ON)return;const p=RGP.find(q=>q.name===BDAY.n);if(!p||document.getElementById('bdBan'))return;const d=document.createElement('div');d.id='bdBan';d.innerHTML=`<img src="${p.img}" alt=""><span><b>🎂 วันนี้วันเกิด ภคณจิตต์!</b><small>⭐ ทุกค่าสถานะ +50% · 🤝 เพื่อนร่วมทีม +15% · ทุกโหมดแบทเทิล (เฉพาะวันนี้) · 🔓 เล่นได้ทุกคนวันนี้</small></span><span class="bd-c">🎉</span>`;const h=document.querySelector('header');h&&h.after(d)}
try{bdayBanner()}catch(e){}
try{if(localStorage.getItem('secNat')==null)localStorage.setItem('secNat',JSON.stringify(localStorage.getItem('secAll')==='1'?[]:(JSON.parse(localStorage.getItem('secFound')||'[]')).filter(n=>SECRET.some(p=>p.name===n))))}catch(e){}
try{document.getElementById('achBtn').onclick=()=>achShow();achCheck(1)}catch(e){}
const ANN={t:'📜 KARDIA เปิดแล้ว!',at:Date.parse('2026-11-26T23:45:00+07:00'),until:Date.parse('2026-12-03T00:00:00+07:00'),get d(){const r=this.until-Date.now(),dd=Math.floor(r/864e5),hh=Math.floor(r%864e5/36e5);return `The Other Side of the Card · บทที่ 1 เล่นได้แล้ว · แตะเพื่อเริ่ม · บทที่ 2 มาในอีก ${dd} วัน ${hh} ชม.`}};
function annOn(){return Date.now()<ANN.until}
try{if(annOn()&&!document.getElementById('annBan')){const d=document.createElement('div');d.id='annBan';d.setAttribute('role','button');d.tabIndex=0;d.style.cursor='pointer';d.innerHTML=`<span class="an-ic">📜</span><span style="flex:1"><b>${ANN.t}</b><small id="annCd">${ANN.d}</small></span><b style="padding:6px 12px;border-radius:999px;background:#FAC775;color:#2b2233;font-size:.9em">เล่นเลย</b>`;d.onclick=()=>kdLaunch();d.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')kdLaunch()};setInterval(()=>{const e=document.getElementById('annCd');if(e)e.textContent=ANN.d;if(!annOn()){const b=document.getElementById('annBan');if(b)b.remove()}},1000);const h=document.getElementById('bdBan')||document.querySelector('header');h&&h.after(d)}}catch(e){}
(function(){const ov=document.getElementById('instOv'),b=document.getElementById('instBtn');if(!ov||!b)return;const sel=os=>{ov.querySelectorAll('.it button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.os===os));ov.querySelectorAll('ol').forEach(o=>o.hidden=o.dataset.os!==os)};if(/android/i.test(navigator.userAgent))sel('and');const close=()=>{ov.hidden=true;b.focus()};b.onclick=()=>{ov.hidden=false;document.getElementById('instX').focus()};ov.querySelectorAll('.it button').forEach(x=>x.onclick=()=>sel(x.dataset.os));document.getElementById('instX').onclick=close;ov.onclick=e=>{if(e.target===ov)close()};document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!ov.hidden)close()})})();
function rgGlitchStats(T){let s;for(;;){s=[0,0,0,0,0].map(()=>1.5+rgR()*3.5);const k=T/s.reduce((a,b)=>a+b,0);s=s.map(v=>v*k);if(s.every(v=>v>=1.5&&v<=5))break}return s.map(v=>Math.round(v*10)/10)}

Object.assign(FX,{
 "อัศวินทมิฬ พชร":{pa:{n:"อัศวินทมิฬ",d:"รับดาเมจ −15% · คริติคอล +15% · ดูดเลือด 15%",inMul:.85,crit:.15,lifesteal:.15},ul:{n:"โซ่เงา",d:"ดาเมจ 30+Military×3 ทะลุโล่ และศัตรูใบ้ 2 เทิร์น",dmg:[30,2,3],pierce:1,silence:2},qk:{n:"เงียบเกินไป",d:"10% โจมตีพลาด",miss:.1}},
 "ชาวนา พชร":{pa:{n:"ขยันทำนา",d:"ฟื้น 4 HP ทุกเทิร์น",regen:4},ul:{n:"เกี่ยวข้าว",d:"ฟัน 3 ครั้ง ครั้งละ 14",hits:[3,14]},qk:{n:"ตากแดดทั้งวัน",d:"Max HP +10 แต่รับดาเมจ +5%",hpUp:10,inMul:1.05}},
 "กันตพิชญ์ ศุภนุกูลสมัย":{pa:{n:"จังหวะเบส",d:"Ult +3 ทุกแอ็กชัน",enGain:3},ul:{n:"โซโล่เบส",d:"โจมตี 4 ครั้ง ครั้งละ 8",hits:[4,8]},qk:{n:"กินเยอะ อ้วน",d:"รับดาเมจ +8% แต่ Max HP +10",inMul:1.08,hpUp:10}},
 "พชร เพชรโชติ":{pa:{n:"เทพเจ้าดำ",d:"ความมืดปกคลุมสนาม: ศัตรูโจมตีพลาด 15% · ดูดเลือด 20% ของดาเมจที่ทำ · พรเทพเจ้า: ทั้งทีมดาเมจ +15% (มีผลแม้อยู่สำรอง)",aura:{dmg:.15,enemyMiss:.15},lifesteal:.2},ul:{n:"เงียบสนิท",d:"ดาเมจ 30 + Academic×3 ทะลุโล่ และศัตรูใบ้ 2 เทิร์น (ใช้ได้แค่โจมตีเร็ว)",dmg:[30,0,3],pierce:1,silence:2},qk:{n:"ไม่ใช่เพื่อนไม่คุย",d:"ถ้าเพื่อนในทีม K.O. หมด ดาเมจ −10%",aloneMul:.9}},
 "บูรพา อาชากุลวาณิช":{pa:{n:"นักประวัติศาสตร์สงคราม",d:"โจมตีหนัก +3 และโดนตีแต่ละครั้งดาเมจ +5% (สูงสุด +25%)",heavyAdd:3,rageHit:[.05,.25]},ul:{n:"D-Day",d:"ดาเมจ 26 + Academic×2 และรีเซ็ตคูลดาวน์",dmg:[26,0,2],resetCd:1},qk:{n:"คุยไม่เก่ง",d:"Social −0.5 และรับการฮีลจากเพื่อนไม่ได้",down:{3:-.5},allyHeal:0}},
 "ภูชิสส์กานต์ ปานพรม":{pa:{n:"ศรัทธา",d:"ไฟต์ละครั้ง: โดนตีจนจะ K.O. จะรอดด้วย 1 HP",faith:1},ul:{n:"พระคุณ",d:"ฟื้น HP 35% และดาเมจ 20 + Social×2",healPct:.35,dmg:[20,3,2]},qk:{n:"ติดเล่น",d:"10% มัวเล่น เสียเทิร์น",skip:.1}},
 "ปรินทร์ นวลศิริ":{pa:{n:"Pro Gamer",d:"คริติคอล +12% และคริติคอลแต่ละครั้ง Ult +5",crit:.12,critUlt:5},ul:{n:"Hack ระบบ",d:"ดาเมจ 24 + Workskill×2.5 รีเซ็ตคูลดาวน์ และศัตรู Mana −30",dmg:[24,4,2.5],resetCd:1,manaEnemy:30},qk:{n:"นอนเยอะ",d:"10% หลับ เสียเทิร์น (แต่ฟื้น 10 HP)",sleep:[.1,10]}},
 "ภาสวุฒิ ณ นคร":{pa:{n:"กองหน้าตัวจริง",d:"หลบ 12% และหลบได้แล้วการโจมตีถัดไปแรงขึ้น 30%",dodge:.12,dodgeBoost:.3},ul:{n:"แฮตทริก",d:"โจมตี 3 ครั้ง ครั้งละ 12 ทะลุโล่ และทำให้มึน",hits:[3,12],pierce:1,stun:1},qk:{n:"พูดเยอะ",d:"ทุก 4 เทิร์นไม่ฟื้น Mana (มัวแต่พูด)",talk:4}},
 "สิริกร ปิติเจริญกุล":{pa:{n:"Speedrunner",d:"หลบ 10% และเริ่มทุกไฟต์ด้วย Ult +15",dodge:.1,fightEn:15},ul:{n:"Alt+F4",d:"ดาเมจ 28 + Academic×2 ถ้าศัตรูเหลือ HP ต่ำกว่า 20% K.O. ทันที",dmg:[28,0,2],execute:.2},qk:{n:"เก็บตัวบ่อย",d:"รับการฮีลจากเพื่อนได้แค่ครึ่ง",allyHeal:.5}},
 "ปาลินธน์ โชคจินดาชัย":{pa:{n:"เรียนเก่ง",d:"คริติคอล +15% และดาเมจ +8% · ดวงอยู่กับพร็อกโต: อีเวนต์พร็อกโตและ OPD procto ได้ผล ×2",crit:.15,dmgUp:.08,procto:1},ul:{n:"ข้อสอบเต็ม",d:"ดาเมจ 26 + Academic×3 คริติคอลแน่นอน",dmg:[26,0,3],critSure:1},qk:{n:"ดวงเยินจัด",d:"12% โจมตีพลาดใส่ตัวเอง เสีย 5 HP",backfire:[.12,5]}},
 "นันทวัชร์ บุญเฮง":{pa:{n:"บุญเฮง พูดไม่หยุด",d:"ทุกแอ็กชันศัตรู Mana −10 และตัวเอง +5 · รับดาเมจ −15%",drainAct:[10,5],inMul:.85},ul:{n:"เถียงชนะ",d:"ดาเมจ 26 + Social×2.5 ศัตรู Ult −40 และใบ้ 1 เทิร์น",dmg:[26,3,2.5],drain:40,silence:1},qk:{n:"มึน เด๋อๆด๋าๆ",d:"10% สกิลกลายเป็นโจมตีเร็ว",skillFail:.1}},
 "ศตายุ ไพรจรุงสิทธิ์":{pa:{n:"รวย",d:"เงินจากไฟต์ +25% (ขณะอยู่ในทีม) และ Academic +0.3",rich:1,up:{0:.3}},ul:{n:"เปย์หนัก",d:"ดาเมจ 18 + 1 ต่อทุก 10 เหรียญที่มี (สูงสุด +25)",dmg:[18],coinDmg:[1,25]},qk:{n:"ติดเมียจัด",d:"12% โทรหาเมีย เสียเทิร์น",skip:.12}},
 "บุญกัญจน์ อร่ามรุ่งโรจน์":{pa:{n:"เซียนการ์ด",d:"Booster pack / การ์ดนางฟ้า ได้ผล ×2 และใช้ของใช้ได้ Ult +10",cardX2:1,consUlt:10},ul:{n:"ไพ่ตาย",d:"ดาเมจสุ่ม 15–40",rand:[15,40]},qk:{n:"สึม อยู่คนเดียว",d:"15% โจมตีพลาด แต่ถ้าเหลือคนเดียวดาเมจ +10%",miss:.15,aloneMul:1.1}},
 "ปณิธิ โกวานิชย์":{pa:{n:"ปากเหม็น",d:"ทุกการโจมตีทำให้ศัตรูเหม็น 3 ดาเมจ/เทิร์น 2 เทิร์น",poison:[2,3]},ul:{n:"ลมหายใจมรณะ",d:"ดาเมจ 22 และเหม็นหนัก 5 ดาเมจ/เทิร์น 3 เทิร์น",dmg:[22],poisonE:[3,5]},qk:{n:"—",d:"จุดอ่อนคือปากเหม็น (กลายเป็นอาวุธไปแล้ว)"}},
 "ธีระวิศว์ พันธ์มีเชาว์":{pa:{n:"เพื่อนเยอะ",d:"ดาเมจ +4% ต่อเพื่อนในทีมที่ยังยืนอยู่",friendDmg:.04},ul:{n:"คอนเสิร์ตเดี่ยว",d:"ดาเมจ 20 + Social×2 และทั้งทีมฟื้น 15%",dmg:[20,3,2],healTeam:.15},qk:{n:"ขี้โม้ / นำคนได้ไหมอีกเรื่อง",d:"15% ดาเมจเหลือครึ่ง · ถ้าเป็นตัวแรกของทีม ดาเมจ −10%",bluff:.15,leaderMul:.9}},
 "นที ศรีหิรัญพัลลภ":{pa:{n:"ตลก",d:"ตีโดนแต่ละครั้ง 10% ศัตรูหัวเราะจนเสียเทิร์น · คริติคอล +8%",hitStun:.1,crit:.08},ul:{n:"เดี่ยวไมโครโฟน",d:"ดาเมจ 24 + Social×2.5 และทำให้มึน",dmg:[24,3,2.5],stun:1},qk:{n:"หิวข้าวบ่อย · ติดคอลเมีย",d:"10% คอลเมีย เสียเทิร์น · ทุก 4 เทิร์นหิว เสีย HP 5",skip:.1,hungry:[4,5]}},
 "ณัฐพล อุทรักษ์":{pa:{n:"เรียนเก่ง",d:"คริติคอล +10%",crit:.1},ul:{n:"ติวเข้ม",d:"ดาเมจ 24 + Academic×3",dmg:[24,0,3]},qk:{n:"ติดเหน่อ",d:"10% พูดเหน่อจนไม่มีใครเข้าใจ สกิลกลายเป็นโจมตีเร็ว",skillFail:.1}},
 "กิตติธาดา โสมรรค":{pa:{n:"กองหน้าใจกล้า",d:"ดาเมจ +10% และ HP ต่ำกว่าครึ่งแรงขึ้นอีก 15%",dmgUp:.1,braveLow:.15},ul:{n:"ฟรีคิกปิดเกม",d:"ดาเมจ 30 + Muscle×2 คริติคอลแน่นอน",dmg:[30,1,2],critSure:1},qk:{n:"ทหารยังไม่ค่อย",d:"Military −0.5 และโจมตีหนักเบาลง 15%",down:{2:-.5},heavyMul:.85}},
 "ดุลยวัต เสรีวัฒนา":{pa:{n:"ขยัน หัวดี",d:"Ult +8 ทุกแอ็กชัน · คริติคอล +12% · จำเก่ง: ไม่โดนสับสน",enGain:8,crit:.12,noConf:1},ul:{n:"ขยันทั้งคืน",d:"ดาเมจ 28 + Workskill×3 และรีเซ็ตคูลดาวน์",dmg:[28,4,3],resetCd:1},qk:{n:"ขยันจนลืมร่างกายตนเอง",d:"โจมตีหนัก สกิล และการ์ด เสีย HP 4",cost:4,guardCost:4}},
 "ศุภกฤต เนียมน้อม":{pa:{n:"mindset ดี",d:"HP ต่ำกว่าครึ่งรับดาเมจ −10% · Ult +4 ทุกแอ็กชัน",lowIn:.9,enGain:4},ul:{n:"Mindset ดี",d:"ฟื้น HP 25% ดาเมจ 16 และดาเมจ +20% 3 เทิร์น",healPct:.25,dmg:[16],buff:[.2,3]},qk:{n:"บ่นทีแรง",d:"โดนคริติคอล 30% บ่นแรงจนเสียเทิร์นถัดไป",critRant:.3}},
 "สมิทธิ์ ปทุมสูติ":{pa:{n:"เก่ง ขยัน",d:"คริติคอล +10% และ Ult +6 ทุกแอ็กชัน",crit:.1,enGain:6},ul:{n:"ทำงานเต็มที่",d:"ดาเมจ 26 + Workskill×2.5 และรีเซ็ตคูลดาวน์",dmg:[26,4,2.5],resetCd:1},qk:{n:"พี่กิ๊ฟ",d:"12% เหม่อคิดถึงพี่กิ๊ฟ เสียเทิร์น (แต่ได้ Ult +10)",skip:.12,skipUlt:10}},
 "ทศธรรมรังสี รัตนเสถียร":{pa:{n:"โครตอดทน",d:"ไฟต์ละครั้งรอดจาก K.O. ด้วย 1 HP · รับดาเมจ −10% · ฟื้น HP 3 ทุกเทิร์น",faith:1,inMul:.9,regen:3},ul:{n:"โครตทุกอย่าง",d:"ดาเมจ 34 + Muscle×2.5 มึน และฟื้น HP 20%",dmg:[34,1,2.5],stun:1,healPct:.2},qk:{n:"ไม่มีจุดอ่อน",d:"ไม่มีจุดอ่อน"}},
 "ขจรศักดิ์ ดาวเรือง":{pa:{n:"เข้าเรียนทุกคาบ",d:"หลับในคาบได้พัก ฟื้น HP 3 ทุกเทิร์น · เริ่มไฟต์ Ult +20",regen:3,fightEn:20},ul:{n:"ตบเต็มแรง",d:"ดาเมจ 26 + Muscle×2.5 และทำให้มึน",dmg:[26,1,2.5],stun:1},qk:{n:"หลับทุกคาบ · มึน",d:"12% หลับคาสนาม เสียเทิร์น",skip:.12}},
 "รัญชน์ เทวาขลาอังกูร":{pa:{n:"เล่นเกมบ่อย",d:"รีเฟล็กซ์เกมเมอร์ คริติคอล +12%",crit:.12},ul:{n:"Whatever, Whenever, However",d:"ดาเมจ 26 + Academic×2 และศัตรูตาพร่า 2 เทิร์น",dmg:[26,0,2],blind:[2,.5]},qk:{n:"ขี้เกียจ",d:"12% ขี้เกียจ เสียเทิร์น",skip:.12}},
 "สรวิชญ์ เอื้อสุกิจวัฒนา":{pa:{n:"เตรียมตัวเรียนดี",d:"ดาเมจ +4% สะสมทุกเทิร์น (สูงสุด +60%) · คริติคอล +10%",stack:.04,crit:.1},ul:{n:"ท็อปของรุ่น",d:"ดาเมจ 30 + Academic×3 คริติคอลแน่นอน",dmg:[30,0,3],critSure:1},qk:{n:"หล่อเกินไป · อารมณ์ร้อน",d:"หล่อจนเป็นเป้า รับดาเมจ +10% · 8% หงุดหงิดเสียเทิร์น",inMul:1.1,skip:.08}},
 "ธิติพงศ์ เสถียรสัมฤทธิ์":{pa:{n:"เรียนเก่ง",d:"คริติคอล +15%",crit:.15},ul:{n:"ถอดเฝือก",d:"ดาเมจ 22 + Muscle×5",dmg:[22,1,5]},qk:{n:"ใส่เฝือก · แอดวอร์ดพร็อกโต",d:"ใส่เฝือกอยู่ รับดาเมจ +10% · 10% ติดแอดวอร์ดเสียเทิร์น",inMul:1.1,skip:.1}},
 "ปัณณธร ยุคันตพรพงษ์":{pa:{n:"นีโม่!",d:"ค่าพลังกลิตช์ สุ่มใหม่ทุกไฟต์ (รวม 23) · ทุกเทิร์น 15% เกิดกลิตช์สุ่ม",glitch:1,glitchTurn:.15},ul:{n:"NEMO.EXE",d:"ปล่อยอัลติสุ่มจากทั้งรุ่น แรงขึ้น 30%",randUlt:1.3},qk:{n:"นีโม่!",d:"10% ท่าที่เลือกกลิตช์เป็นท่าสุ่ม",glitchMove:.1}},
});
Object.assign(RG_SK,{
 "กันตพิชญ์ ศุภนุกูลสมัย":[{n:"ทำงานเก่ง",d:"โจมตี 10+Workskill×2.5",mp:30,cd:2,e:{dmg:[10,4,2.5]}},{n:"คุยง่าย",d:"ฟื้น HP 15 และ Mana +20",mp:10,cd:3,e:{heal:15,mana:20}}],
 "พชร เพชรโชติ":[{n:"เรียนเก่ง",d:"โจมตี 14+Academic×3 ทะลุโล่",mp:30,cd:2,e:{dmg:[14,0,3],pierce:1}},{n:"คุยง่ายกับเพื่อน",d:"ทั้งทีมฟื้น 15% และตัวสำรอง Ult +20",mp:25,cd:4,e:{healTeam:.15,benchUlt:20}}],
 "บูรพา อาชากุลวาณิช":[{n:"บลิทซ์ครีก",d:"โจมตี 2 ครั้ง ครั้งละ 10 + เลือดออก 3×3 เทิร์น",mp:30,cd:3,e:{hits:[2,10],bleed:[3,3]}},{n:"ติดตลก",d:"ศัตรูสับสน 2 เทิร์น",mp:25,cd:4,e:{conf:2}}],
 "ภูชิสส์กานต์ ปานพรม":[{n:"สวดภาวนา",d:"ฟื้น HP 18 และล้างสถานะ",mp:20,cd:3,e:{heal:18,cleanse:1}},{n:"แสงแห่งความหวัง",d:"ทั้งทีมฟื้น 10% และโล่ 40%",mp:25,cd:3,e:{healTeam:.1,shield:.4}}],
 "ปรินทร์ นวลศิริ":[{n:"เขียนโค้ด",d:"โจมตี 10+Workskill×2.5 และคูลดาวน์ศัตรู +1",mp:30,cd:2,e:{dmg:[10,4,2.5],cdEnemy:1}},{n:"ทำงานด้วยได้ดี",d:"Mana +30 และตัวสำรอง Ult +15",mp:0,cd:3,e:{mana:30,benchUlt:15}}],
 "ภาสวุฒิ ณ นคร":[{n:"ยิงไกล",d:"โจมตี 14+Muscle×2.5 และ 30% ทำให้มึน",mp:30,cd:2,e:{dmg:[14,1,2.5],stunChance:.3}},{n:"เรียนเก่ง",d:"ครั้งถัดไปคริติคอลแน่นอน และ Mana +20",mp:10,cd:3,e:{critNext:1,mana:20}}],
 "สิริกร ปิติเจริญกุล":[{n:"Ctrl+Z",d:"ย้อนดาเมจที่โดนครั้งล่าสุด (ฟื้นสูงสุด 25)",mp:20,cd:3,e:{undo:25}},{n:"ใช้คอมเก่ง",d:"โจมตี 10+Academic×2.5 และศัตรูพลาด 30% 2 เทิร์น",mp:30,cd:3,e:{dmg:[10,0,2.5],blind:[2,.3]}}],
 "ปาลินธน์ โชคจินดาชัย":[{n:"อ่านทั้งคืน",d:"Academic +1 ในไฟต์นี้ และ Mana +20",mp:10,cd:4,e:{statBuff:[0,1],mana:20}},{n:"เสี่ยงดวง",d:"40% ดาเมจ 30 / 60% พลาดโดนตัวเอง 8",mp:20,cd:2,e:{gamble:[.4,30,8]}}],
 "นันทวัชร์ บุญเฮง":[{n:"พูดเยอะ",d:"ศัตรูสับสน 2 เทิร์น และ Mana −20",mp:25,cd:4,e:{conf:2,manaEnemy:20}},{n:"ชอบเถียง",d:"โล่ 50% และเถียงกลับ สะท้อน 60%",mp:15,cd:3,e:{shield:.5,counter:.6}}],
 "ศตายุ ไพรจรุงสิทธิ์":[{n:"ทริปเชียงใหม่",d:"ทั้งทีมฟื้น 15% และ Mana +20",mp:25,cd:4,e:{healTeam:.15,mana:20}},{n:"คุยสนุก",d:"Mana +25 และ Ult +15",mp:0,cd:3,e:{mana:25,ult:15}}],
 "บุญกัญจน์ อร่ามรุ่งโรจน์":[{n:"จั่วการ์ด",d:"สุ่ม: ดาเมจ 20 / ฟื้น 20 / Mana +40",mp:15,cd:2,e:{cardDraw:1}},{n:"รวย",d:"จ่าย 15 เหรียญ ได้โล่ 50% และฟื้น 10",mp:0,cd:3,e:{pay:[15,.5,10]}}],
 "ปณิธิ โกวานิชย์":[{n:"คุยเก่ง",d:"ศัตรู Mana −30",mp:15,cd:3,e:{manaEnemy:30}},{n:"เรียนได้",d:"โจมตี 10+Academic×2.5",mp:30,cd:2,e:{dmg:[10,0,2.5]}}],
 "ธีระวิศว์ พันธ์มีเชาว์":[{n:"ร้องเพลงดี",d:"ทั้งทีมฟื้น 10% และ Ult +10",mp:25,cd:3,e:{healTeam:.1,ult:10}},{n:"ร้องเพลงปลุกใจ",d:"ดาเมจ +20% 3 เทิร์น",mp:20,cd:4,e:{buff:[.2,3]}}],
 "นที ศรีหิรัญพัลลภ":[{n:"จิ้มตูด",d:"ดาเมจ 12 · 40% ศัตรูสะดุ้งจนมึน 1 เทิร์น · Mana +10",mp:25,cd:4,e:{dmg:[12],stunChance:.4,mana:10}},{n:"พูดจาดีเป็นกันเอง",d:"ทั้งทีมฟื้น 12% และล้างสถานะ",mp:25,cd:3,e:{healTeam:.12,cleanse:1}}],
 "ณัฐพล อุทรักษ์":[{n:"เรียนเก่ง",d:"โจมตี 10+Academic×3",mp:30,cd:2,e:{dmg:[10,0,3]}},{n:"คุยได้",d:"Mana +25 และศัตรู Mana −15",mp:0,cd:3,e:{mana:25,manaEnemy:15}}],
 "กิตติธาดา โสมรรค":[{n:"ลูกยิงไกล",d:"โจมตี 12+Muscle×2.5 ทะลุโล่",mp:30,cd:2,e:{dmg:[12,1,2.5],pierce:1}},{n:"กล้า",d:"ดาเมจ +25% 2 เทิร์น",mp:20,cd:4,e:{buff:[.25,2]}}],
 "ดุลยวัต เสรีวัฒนา":[{n:"หัวดี",d:"โจมตี 14+Academic×3",mp:30,cd:2,e:{dmg:[14,0,3]}},{n:"จำเก่ง",d:"ก๊อปสกิลล่าสุดของศัตรูมาใช้",mp:25,cd:3,e:{copy:1}}],
 "ศุภกฤต เนียมน้อม":[{n:"หัวเย็นประมาณนึง",d:"ล้างสถานะ โล่ 40% และ Mana +15",mp:15,cd:3,e:{cleanse:1,shield:.4,mana:15}},{n:"ขยัน",d:"โจมตี 10+Military×2.5",mp:30,cd:2,e:{dmg:[10,2,2.5]}}],
 "สมิทธิ์ ปทุมสูติ":[{n:"เก่ง",d:"โจมตี 12+Workskill×2.5",mp:30,cd:2,e:{dmg:[12,4,2.5]}},{n:"ขยัน",d:"Mana +30 และฟื้น HP 10",mp:0,cd:3,e:{mana:30,heal:10}}],
 "ทศธรรมรังสี รัตนเสถียร":[{n:"โครตเก่ง",d:"โจมตี 16+Academic×3 ทะลุโล่",mp:30,cd:2,e:{dmg:[16,0,3],pierce:1}},{n:"โครตขยัน",d:"Mana +35 Ult +20 และรีเซ็ตโจมตีหนัก",mp:0,cd:3,e:{mana:35,ult:20,resetHeavy:1}}],
 "ขจรศักดิ์ ดาวเรือง":[{n:"ตบวอลเลย์",d:"ดาเมจ 12+Muscle×2.5 · 25% ศัตรูมึน",mp:25,cd:3,e:{dmg:[12,1,2.5],stunChance:.25}},{n:"หลับหนีปัญหา",d:"ฟื้น HP 20% ล้างสถานะ และหลบการโจมตีครั้งถัดไป",mp:20,cd:4,e:{healPct:.2,cleanse:1,dodgeNext:1}}],
 "รัญชน์ เทวาขลาอังกูร":[{n:"Keyboard Clicker",d:"รัวคีย์บอร์ด 6 ครั้ง ครั้งละ 4",mp:25,cd:3,e:{hits:[6,4]}},{n:"ขี้เกียจขอพัก",d:"ฟื้น HP 15% และ Mana +20",mp:10,cd:3,e:{healPct:.15,mana:20}}],
 "สรวิชญ์ เอื้อสุกิจวัฒนา":[{n:"เรียนเก่ง",d:"ดาเมจ 14+Academic×3",mp:30,cd:2,e:{dmg:[14,0,3]}},{n:"ขยันจัด",d:"ฟื้น HP 15% Mana +20 และครั้งถัดไปคริติคอลแน่นอน",mp:15,cd:3,e:{healPct:.15,mana:20,critNext:1}}],
 "ธิติพงศ์ เสถียรสัมฤทธิ์":[{n:"เรียนเก่ง",d:"ดาเมจ 12+Academic×3",mp:30,cd:2,e:{dmg:[12,0,3]}},{n:"แอดวอร์ด",d:"ฟื้น HP 12% และ Mana +15",mp:15,cd:3,e:{healPct:.12,mana:15}}],
 "ปัณณธร ยุคันตพรพงษ์":[{n:"นีโม่!",d:"ใช้สกิลสุ่มจากเพื่อนทั้งรุ่น",mp:25,cd:2,e:{randSkill:1}},{n:"นีโม่!",d:"ดำน้ำหนี: หลบครั้งถัดไป และฟื้น HP 15",mp:20,cd:3,e:{dodgeNext:1,heal:15}}],
});
const RIV=['ปวีร์ วิลาศชัยเจริญ','ภูชิสส์กานต์ ปานพรม'];
function rgRival(){if(!RB||!RB.R)return false;const a=F_(0),b=F_(1);return a&&b&&a.hp>0&&b.hp>0&&RIV.includes(a.p.name)&&RIV.includes(b.p.name)&&a.p.name!==b.p.name}
function rgSkCost(F,k){return Math.max(0,rgSkOf(F.p)[k].mp-(F.acMpDown||0)-(rgRival()?10:0))}
/* ---------- unique heavy moves (replace โจมตีหนัก) ---------- */
const HVY={
 "ศิวัจน์ วัฒนะศรีพงษ์":{n:"ติวเพื่อนแลกข้าว",ic:"🍱",d:"ดาเมจ 8+Academic×2 ฟื้น HP 50% ของดาเมจที่ทำ",mp:25,cd:3,e:{dmg:[8,0,2],lifesteal:.5}},
 "ปณิธิ โกวานิชย์":{n:"คุยจนหมดแรง",ic:"🗣️",d:"ดาเมจ 8+Social×2 และดูด Mana ศัตรู 15",mp:20,cd:3,e:{dmg:[8,3,2],mpSteal:15}},
 "กันตพิชญ์ ศุภนุกูลสมัย":{n:"เบสรัว",ic:"🎸",d:"ศัตรูโดน 5 ดาเมจ/เทิร์น 4 เทิร์น",mp:25,cd:4,e:{poisonE:[4,5]}},
 "สมิทธิ์ ปทุมสูติ":{n:"แอบมองพี่กิ๊ฟ",ic:"👀",d:"คริติคอล +40% 3 เทิร์น และ Mana +10",mp:20,cd:4,e:{critBuff:[.4,3],mana:10}},
 "ภูมิพัฒน์ จิตการค้า":{n:"แสงอุ่นใจ",ic:"🌤️",d:"ทั้งทีมฟื้น 4 HP/เทิร์น 3 เทิร์น",mp:25,cd:4,e:{teamRegen:[3,4]}},
 "สิรภพ อัฒพันธ์":{n:"แบ่งงานให้ทีม",ic:"📋",d:"ทั้งทีม Workskill +1 3 เทิร์น และดาเมจ 8",mp:25,cd:4,e:{teamStat:[4,1,3],dmg:[8]}},
 "บูรพา อาชากุลวาณิช":{n:"ปลุกใจทหาร",ic:"🎺",d:"ทั้งทีม Military +1 3 เทิร์น และดาเมจ +10% 3 เทิร์น",mp:25,cd:4,e:{teamStat:[2,1,3],buff:[.1,3]}},
 "ภูมิ แสงทอง":{n:"รับงานเพิ่ม",ic:"📥",d:"Ult +25 และดาเมจ +15% 3 เทิร์น",mp:25,cd:4,e:{ult:25,buff:[.15,3]}},
 "ปณิกต์ เกียรติยุทธชาติ":{n:"ปั่นงานรอบดึก",ic:"☕",d:"ฟื้น 5 HP และ Mana +15 ทุกเทิร์น 3 เทิร์น",mp:15,cd:4,e:{regenT:[3,5],mpRegen:[3,15]}},
 "พีรภาพ เข็มทอง":{n:"จำได้ทุกจุดอ่อน",ic:"🎯",d:"ดาเมจ 8 และศัตรูรับดาเมจ +20% 3 เทิร์น",mp:25,cd:3,e:{dmg:[8],vulnE:[.2,3]}},
 "กัญจน์ กลินวิทยา":{n:"เหวี่ยงใส่",ic:"🌪️",d:"ดาเมจ 8 และศัตรูดาเมจ −20% 3 เทิร์น",mp:25,cd:3,e:{dmg:[8],weakE:[.8,3]}},
 "ณัฐพล อุทรักษ์":{n:"เหน่อจนเสียเชิง",ic:"🗯️",d:"ดาเมจ 8 และศัตรูดาเมจ −25% 2 เทิร์น",mp:25,cd:3,e:{dmg:[8],weakE:[.75,2]}},
 "พรหมพิริยะ อัครเศรษฐโชติ":{n:"ซ้ำตอนล้ม",ic:"⚰️",d:"ดาเมจ 10+Academic×1.5 ×2 ถ้าศัตรู HP ต่ำกว่า 35%",mp:30,cd:3,e:{dmg:[10,0,1.5],execDbl:.35}},
 "ดุลยวัต เสรีวัฒนา":{n:"อ่านซ้ำอีกรอบ",ic:"📖",d:"ดาเมจ 8 +4 ทุกครั้งที่ใช้ในไฟต์นี้",mp:25,cd:2,e:{dmg:[8],hvStack:4}},
 "ศุภกฤต เนียมน้อม":{n:"ใจเย็นทั้งทีม",ic:"🧊",d:"ทั้งทีมได้โล่ 25%",mp:20,cd:3,e:{teamShield:.25}},
 "ปรินทร์ นวลศิริ":{n:"Debug",ic:"🐞",d:"ล้างสถานะทั้งทีม และกันสถานะ 2 เทิร์น",mp:25,cd:4,e:{teamCleanse:2}},
 "อิทธิพัทธ์ ธีราวัฒนานนท์":{n:"แกล้งเพื่อน",ic:"😜",d:"ขโมยบัฟศัตรู 1 อย่าง และดาเมจ 6",mp:20,cd:3,e:{stealBuff:1,dmg:[6]}},
 "ศตายุ ไพรจรุงสิทธิ์":{n:"ชวนไปเที่ยว",ic:"🧳",d:"40% ศัตรูข้ามเทิร์นถัดไป และ Mana +15",mp:20,cd:3,e:{skipChance:.4,mana:15}},
 "ยศกร ชวรัตนานันท์":{n:"ดูแลเพื่อน",ic:"🤗",d:"เพื่อนที่ HP น้อยที่สุด (รวมสำรอง) ฟื้น 25%",mp:20,cd:3,e:{healLow:.25}}};
const hvOf=p=>HVY[p.name]||null;
function rgHvCost(F){const h=hvOf(F.p);return h?Math.max(0,h.mp-(rgHas(F,'sheet')?10:0)):rgHeavyCost(F)}
/* ---------- roles (Roguelite + Auto Battle only) ---------- */
const ROLES={tank:{ic:'🛡️',n:'แทงก์',d:'รับดาเมจ −12% · การ์ดโล่ +15%'},bers:{ic:'🪓',n:'เบอร์เซิร์กเกอร์',d:'ยิ่งเลือดน้อยยิ่งแรง (สูงสุด +40%) · ดูดเลือด 10% ของดาเมจ'},heal:{ic:'💚',n:'ฮีลเลอร์',d:'ฮีลแรงขึ้น 20% · ตัวสำรองฟื้น 3 HP ทุกเทิร์นที่ลงสนาม'},buff:{ic:'📈',n:'บัฟเฟอร์',d:'บัฟที่ใส่ให้ทีมอยู่นานขึ้น +1 เทิร์น'},dmg:{ic:'⚔️',n:'สายดาเมจ',d:'คริติคอล +10%'},ctrl:{ic:'🌀',n:'สายป่วน',d:'ดีบัฟที่ใส่ศัตรูอยู่นานขึ้น +1 เทิร์น (ยกเว้นมึน)'},trap:{ic:'🪤',n:'นักวางกับดัก',d:'กับดักอยู่นานขึ้น 30% · ศัตรูที่โดนกับดักรับดาเมจจากเรา +10% 3 วิ'}};
const ROLE_OF={};[["tank","ภารุจ คุณานนท์ ณดณ ทศธรรมรังสี ศุภกฤต"],["trap","ศตายุ อิทธิพัทธ์"],["bers","ธิติพงศ์ พร้อม รุ่งรดิศ พีรณัฐ พรหมพิริยะ กิตติธาดา"],["heal","ศิวัจน์ สิรภพ ยศกร ฐิรกร ภูมิพัฒน์ ภูดิศ ภูชิสส์กานต์ ธีระวิศว์"],["buff","ปณิกต์ ภูมิ วิศเวศ บูรพา ปรินทร์ สมิทธิ์ ดุลยวัต บุญกัญจน์"],["dmg","สรวิชญ์ ขจรศักดิ์ ปวีร์ จุฑาภัทร พีรภาพ โชติพัฒน์ พชร ภาสวุฒิ ปาลินธน์ กันตพิชญ์ สิริกร"],["ctrl","รัญชน์ กัญจน์ หฤษฎ์ นันทวัชร์ ปณิธิ นที ณัฐพล ปัณณธร"]].forEach(([r,l])=>l.split(' ').forEach(n=>ROLE_OF[n]=r));

/* secrets #26 #27 */
Object.assign(BR_K,{"ภคณจิตต์ ทัศนประเสริฐ":{t:'Blader Guy',wp:{n:'เบย์เบลด',ic:'🌀',k:'summon',d:10,cd:2.2,c:3,t:6},ab:{n:'Let it Rip!',ic:'🌀',cd:7,e:{summon:[3,5,12]}},ul:{n:'เบย์ศัลกรรม',ic:'🌀',e:{summon:[6,7,14],dmgUp:[1.3,5]}}},
 "ชัยวัฒน์ แซ่ตั้ง":{t:'Chief Surgeon Guy',ah:[.25,2],wp:{n:'มีดผ่าตัด',ic:'🔪',k:'whip',d:37,cd:.9,r:58},ab:{n:'สั่งการวอร์ด',ic:'🩺',cd:7,e:{heal:60,dmgUp:[1.3,4]}},ul:{n:'เข้า Field',ic:'🏥',e:{field:1}},ultR:.85}});
Object.assign(FX,{"ภคณจิตต์ ทัศนประเสริฐ":{pa:{n:"เล่นการ์ดเกม",d:"คริติคอล +10%",crit:.1},ul:{n:"Let it Rip!",d:"โจมตี 4 ครั้ง ครั้งละ 9",hits:[4,9]},qk:{n:"ศัลกรรมกินหัว",d:"รับดาเมจ +8% แต่ Max HP +10",inMul:1.08,hpUp:10}},
 "ชัยวัฒน์ แซ่ตั้ง":{pa:{n:"ชีฟศัลยกรรม",d:"คริติคอล +15%",crit:.15},ul:{n:"ผ่าตัดด่วน",d:"ดาเมจ 30 + Academic×3",dmg:[30,0,3]},qk:{n:"สึม หิวข้าวบ่อย",d:"10% โจมตีพลาด",miss:.1}}});
Object.assign(RG_SK,{"ภคณจิตต์ ทัศนประเสริฐ":[{n:"คุยง่าย",d:"ทั้งทีมฟื้น 15% และตัวสำรอง Ult +20",mp:25,cd:4,e:{healTeam:.15,benchUlt:20}},{n:"เล่นการ์ดเกม",d:"สุ่ม: ดาเมจ 20 / ฟื้น 20 / Mana +40",mp:15,cd:2,e:{cardDraw:1}}],
 "ชัยวัฒน์ แซ่ตั้ง":[{n:"ชีฟศัลยกรรม",d:"โจมตี 14+Academic×3 ทะลุโล่",mp:30,cd:2,e:{dmg:[14,0,3],pierce:1}},{n:"หิวข้าว",d:"ฟื้น HP 12% และ Mana +15",mp:15,cd:3,e:{healPct:.12,mana:15}}]});
ROLE_OF['ภคณจิตต์']='ctrl';ROLE_OF['ชัยวัฒน์']='heal';BR_HP["ภคณจิตต์ ทัศนประเสริฐ"]=960;BR_HP["ชัยวัฒน์ แซ่ตั้ง"]=740;
/* ---------- 🔷 unique brawl passives ---------- */
const PS={ชาวนา:['farm','🌾','ขยันทำนา','ทุก 10 วิ เก็บเกี่ยว ฟื้น 4% และดาเมจ +10% 3 วิ'],อัศวินทมิฬ:['knight','🖤','อัศวินทมิฬ','รับดาเมจ −12% · การโจมตีด้วยอาวุธทุกครั้งที่ 4 ดาเมจเงา +50% · ศัตรูที่อยู่ในความมืด (นอกแสงรอบตัวเขา) รับดาเมจ +25% และโจมตีพลาด 50%'],ภารุจ:['swim','🏊','ว่ายน้ำเก่ง','ในน้ำไม่ช้าลง และฟื้น 2% HP ต่อวินาที'],ปวีร์:['judge','⚖️','ยุติธรรม','ตีศัตรูที่ HP % มากกว่าเรา ดาเมจ +10%'],พรหมพิริยะ:['stomp','🦶','กระทืบเท้า','ทุก 9 วิ กระทืบ ศัตรูใกล้ๆ ช้าลง 30% 1.5 วิ'],ณดณ:['selfie','🤳','เซลฟี่','ทุก 12 วิ ถ่ายเซลฟี่ ฟื้น 15 และดาเมจ +10% 3 วิ'],ภูมิ:['coffee','☕','กาแฟดำ','ทุก 10 วิ จิบกาแฟ โจมตีเร็วขึ้น 20% 3 วิ'],รุ่งรดิศ:['flow','🧘','สมาธิ','ไม่โดนตี 3 วิ การโจมตีถัดไปแรงขึ้น 30%'],กันตพิชญ์:['bass','🎸','จังหวะเบส','ทุก 7 วิ ดีดเบส คลื่นรอบตัว ดาเมจ 12 + ผลักศัตรู'],บูรพา:['jumpy','🫨','ขวัญอ่อน','โดนตี 20% ตกใจพุ่งหนี (ทุก 3 วิได้ครั้งเดียว)'],นันทวัชร์:['last','🗣️','ขอพูดคำสุดท้าย','ตีศัตรูที่เพิ่งตีเรา (ภายใน 1.5 วิ) ดาเมจ +25%'],ทศธรรมรังสี:['perfect','✨','ไร้ที่ติ','ทุก 10 วิ ล้างสถานะแย่ทั้งหมด · ศัตรูเริ่มเกม Max HP −10%'],ธิติพงศ์:['proctor','🛏️','แอดวอร์ดพร็อกโต','HP ต่ำกว่า 35% ครั้งแรก นอนแอดมิท ฟื้น 10% และอมตะ 1 วิ'],ศิวัจน์:['phone','📱','เมียโทรมา','ทุก 8 วิ เมียโทรมา ฟื้น 25'],สิรภพ:['team','🤝','ไม่ทิ้งเพื่อน','HP ต่ำกว่า 30% ครั้งแรก ได้โล่ 150'],คุณานนท์:['survive','🧗','อึดไม่ตาย','โดนตีถึงตายครั้งแรก เหลือ 1 HP'],ยศกร:['bro','👬','แก๊งพร้อม','ทุก 12 วิ เพื่อนมาช่วย 1 คน'],
 จุฑาภัทร:['dodge','🦘','กระโดดหลบ','15% หลบการโจมตี'],พีรณัฐ:['model','🎖️','แบบอย่าง','ทุก 10 วิ ดาเมจ +2% (สูงสุด +20%)'],พีรภาพ:['memory','🧠','จำท่าได้','หลัง 20 วิ รับดาเมจจากอาวุธศัตรู −15%'],ปณิกต์:['ot','⏰','โอที','หลัง 60 วิ โจมตีเร็วขึ้น 25%'],
 กัญจน์:['mood','😤','อารมณ์แปรปรวน','ทุก 8 วิ สุ่มอารมณ์: โกรธ ดาเมจ +25% · เศร้า ฟื้น 40 · ดีใจ เร็ว +20%'],ฐิรกร:['peace','🕊️','สันติ','รับดาเมจอัลติ −30%'],โชติพัฒน์:['armor','💳','พ่อซื้อเกราะให้','เริ่มพร้อมโล่ 80'],พร้อม:['drill','🗡️','ฝึกหนัก','โดนสตัน/แช่แข็งสั้นลง 40%'],
 ภูมิพัฒน์:['white','🤍','ขาวสว่าง','ศัตรูในระยะ 100 ทำดาเมจใส่ −10%'],วิศเวศ:['idea','💡','ไอเดียแล่น','คูลดาวน์สกิล −20%'],อิทธิพัทธ์:['armor','😤','จริงจัง','เริ่มพร้อมโล่ 80'],ภูดิศ:['coord','📻','ประสานงาน','ทุก 10 วิ ยิงปืนใหญ่ใส่ศัตรู 30'],
 หฤษฎ์:['bluff','🫧','โม้','20% โจมตีเป็น "โม้!" ดาเมจ ×2'],พชร:['drain','🌑','ดูดพลัง','ดูดเลือด 10% ของดาเมจที่ทำ'],ภูชิสส์กานต์:['revive','✝️','พรคุ้มครอง','ตายแล้วฟื้น 30% (1 ครั้ง)'],ปรินทร์:['rewind','⏳','ย้อนเวลา','ทุก 15 วิ HP ย้อนกลับไป 3 วิก่อน ถ้าตอนนั้นมากกว่า · 🩹 แผลค้างเวลา: ตีโดนฮีลศัตรูลด 40% 3 วิ และตีคนติดแผลแรงขึ้น 5% · Quick Load ทำให้แผลรอบตัวหนักขึ้น (ฮีล −60% 5 วิ)'],
 ภาสวุฒิ:['speed','⚽','สปีดนักบอล','เร็วขึ้น 15%'],สิริกร:['firewall','💻','ไฟร์วอลล์','ทุก 12 วิ กันการโจมตีครั้งถัดไปทั้งหมด'],ปาลินธน์:['unlucky','🎲','ซวยแต่รอด','10% ดาเมจที่โดนเด้งกลับใส่คนตี'],ศตายุ:['tourist','🧳','เศรษฐีทิ้งของ','ทุก 6 วิ ทิ้งกระเป๋ากับดัก 💼 (สูงสุด 3) ศัตรูเหยียบติด 1.1 วิ + 29 · เหรียญที่ยิงพลาดตกเป็นกับดัก 🪙'],
 บุญกัญจน์:['card','🃏','ไพ่ดี','ทุก 10 วิ จั่ว: ดาเมจขึ้น / ฟื้น / โล่'],ปณิธิ:['ratking','👑','ราชาหนู','ทุก 5 วิ มีหนู 1 ตัว (สูงสุด 4) วิ่งกัด 6 + พิษ · หนูในออร่ากัดแรงขึ้น 30% · ไม่ติดช้าและพิษ · 🩹 เชื้อโรคจากหนู: ศัตรูที่โดนกัด/ออร่า ฮีลลด 35% 3 วิ'],ธีระวิศว์:['sing','🎵','ร้องเพลง','ฟื้น 1% HP ทุกวินาที'],นที:['joke','😂','มุกแป้ก','10% ตีโดนแล้วศัตรูขำ สตัน 0.5 วิ'],
 ณัฐพล:['accent','🗯️','ฟังไม่ออก','ศัตรูในระยะ 90 ช้าลง 15%'],กิตติธาดา:['boom','💣','ตายพร้อมระเบิด','ตายแล้วระเบิดรอบตัว 120'],ดุลยวัต:['dul','🔋','พลังขยัน · สรุปชีท','พลังงาน 100 ฟื้น 4/วิ · ตำราตีโดน +3 · พลังไม่พอใช้ HP แทน (2 HP/แต้ม) · ทุก 8 วิ ขว้างชีทสรุปใส่ศัตรู 5 วิ: หลบการโจมตีของเขา 22% และตีเขาแรงขึ้น 15%'],ศุภกฤต:['calm','🧘','ใจเย็น','ไม่ติดงงและตาพร่า'],
 สมิทธิ์:['crush','💘','รักเต็มหัวใจ','HP ต่ำกว่า 40% ดาเมจ +30%'],สรวิชญ์:['genius','📄','อัจฉริยะ','20% คริ ×1.8 · 🩹 แผลไฟลวก: ตีโดนฮีลศัตรูลด 40% 3 วิ'],รัญชน์:['gamedev','👨‍💻','Game Dev','🐞 กระสุนศัตรูใกล้ตัว 10% โดนลบ · 📝 ทุก 15 วิ ออกแพตช์สุ่ม: บัฟตัวเอง ดาเมจ +20% / เนิร์ฟศัตรู ดาเมจ −20% (5 วิ) / รีเวิร์ก สกิลศัตรูคูลดาวน์ใหม่ / ฮอตฟิกซ์ ล้างสถานะ ฟื้น 6%'],ขจรศักดิ์:['nap','😴','งีบ','ยืนนิ่ง 2 วิ ฟื้น 2% HP ต่อวินาที'],
 ภคณจิตต์:['gold','🌟','เบย์ทอง','เบย์ลูกที่ 3 ทุกครั้งเป็นสีทอง ดาเมจ ×2'],ชัยวัฒน์:['doctor','🩺','หมอเวร','ทุก 10 วิ ฟื้น 5% HP · 🩹 หมอสั่งงดยา: มีดโดนศัตรูฮีลลด 25% 2 วิ'],ปัณณธร:['glitch','🐠','กลิตช์','อาวุธสุ่มเปลี่ยนทุก 6 วิ']};
for(const n in BR_K){const k=PS[n.split(' ')[0]];if(k)BR_K[n].ps={k:k[0],ic:k[1],n:k[2],d:k[3]}}
BOSSF.forEach(D=>{if(BR_K[D.b])BR_K[D.n]={...BR_K[D.b],t:'👹 '+D.n.split('·')[1]};BR_HP[D.n]=D.hp});if(BR_K['บูรพา·หัวรบนิวเคลียร์'])BR_K['บูรพา·หัวรบนิวเคลียร์'].ul={n:'ระเบิดลูกใหญ่',ic:'💣',e:{nuke:45}};
{const A={ณัฐพล:1.036,บุญกัญจน์:0.989,นที:0.942,พรหมพิริยะ:0.992,จุฑาภัทร:0.858,สมิทธิ์:0.94,ภูดิศ:0.94,อิทธิพัทธ์:0.818,ภารุจ:1.05,รุ่งรดิศ:1.081,พชร:0.965,ปาลินธน์:0.91,ปัณณธร:1.046,ศิวัจน์:1.081,ทศธรรมรังสี:1.081,สิรภพ:1.046,พีรภาพ:0.959,ณดณ:1.09,ขจรศักดิ์:1.039,ปวีร์:1.117,ดุลยวัต:1.081,สรวิชญ์:0.931,ยศกร:1.012,ภูมิ:1.081,กันตพิชญ์:1.108,สิริกร:0.856,ธีระวิศว์:0.937,ศุภกฤต:0.997,ภคณจิตต์:0.94,โชติพัฒน์:1.066,ชัยวัฒน์:0.934,ปรินทร์:0.94,กิตติธาดา:1.084,หฤษฎ์:0.934,ธิติพงศ์:1.066,นันทวัชร์:1.08,คุณานนท์:0.94,พร้อม:1.065};RGP.forEach(p=>{const m=A[nm1(p.name)];if(m)BR_HP[p.name]=Math.round(brHP(p)*m/10)*10})}
function brPsFire(f,txt,c){f.psFl=BR.time;brPop(f.x,f.y-f.r-38,txt,c||'#a5f3fc',14);snd('pass')}
function brPsStep(f,g,dt){const B=BR,P=f.k.ps,k=P&&P.k,s=f.st;
 if(!f.psI){f.psI=1;if(k==='armor')f.sh=Math.min(300,f.sh+80);if(k==='revive'&&!f.rev&&!f.revUsed)f.rev=.3;if(k==='idea')f.bCd=(f.bCd||1)*.8}
 let mv=1;if(k==='speed')mv*=1.15;if(k==='mood'&&f.moodK==='happy'&&f.moodT>B.time)mv*=1.2;
 if(B.f.some(o=>o.k.ps&&o.k.ps.k==='accent'&&o.s!==f.s&&o.hp>0&&!o.bench&&Math.hypot(o.x-f.x,o.y-f.y)<90))mv*=.85;f.pMv=mv;
 if(!k)return;const T=(id,cd)=>{f['pT'+id]=(f['pT'+id]??cd)-dt;if(f['pT'+id]<=0){f['pT'+id]=cd;return true}return false};  if(k==='swim'&&f.inPool){f.psH=(f.psH||0)+f.mx*.02*dt;if(f.psH>=10){brHeal(f,f.psH);f.psH=0}}  if(k==='stomp'&&T('a',9)){B.rings.push({o:f,w:{ic:'🦶'},x:f.x,y:f.y,r:f.r,max:90+f.r,hit:0,life:.35,dd:0});B.shake=Math.max(B.shake||0,.15);brEn(f).forEach(e=>{if(Math.hypot(e.x-f.x,e.y-f.y)<90+f.r+e.r&&!e.st.inv)e.st.sl3=Math.max(e.st.sl3||0,1.5)});brPsFire(f,'🦶 กระทืบ!','#fca5a5')}  if(k==='selfie'&&T('a',12)){brHeal(f,15);f.sfT=B.time+3;brPsFire(f,'🤳 เซลฟี่!','#f9a8d4')}  if(k==='coffee'){if(T('a',10)){f.cfeT=B.time+3;brPsFire(f,'☕ กาแฟ!','#d6b88a')}if(f.bAsB==null)f.bAsB=f.bAspd||1;else{const ex=(f.cfOn?.8:1)*f.bAsB;if(Math.abs((f.bAspd||1)-ex)>1e-6)f.bAsB=(f.bAspd||1)/(f.cfOn?.8:1)}f.cfOn=f.cfeT>B.time;f.bAspd=(f.cfOn?.8:1)*f.bAsB}  if(k==='farm'&&T('a',10)){brHeal(f,f.mx*.04);f.fmT=B.time+3;brPsFire(f,'🌾 เก็บเกี่ยว!','#fde68a')}  if(k==='bass'&&T('a',7)){B.rings.push({o:f,w:{ic:'🎸'},x:f.x,y:f.y,r:f.r,max:120+f.r,hit:0,life:.45,dd:12});brEn(f).forEach(e=>{if(Math.hypot(e.x-f.x,e.y-f.y)<120+f.r+e.r&&!e.st.inv){const a=Math.atan2(e.y-f.y,e.x-f.x);e.vx=Math.cos(a);e.vy=Math.sin(a);e.st.dash=Math.max(e.st.dash||0,.4)}});brPsFire(f,'🎸 เบส!','#fde68a')}  if(k==='perfect'&&T('a',10)){let c=0;BR_CC.concat(['poi','vul']).forEach(q=>{if(s[q]){delete s[q];c++}});if(c)brPsFire(f,'✨ ไร้ที่ติ','#fde68a')}
 if(k==='phone'&&T('a',8)){brHeal(f,25);brPsFire(f,'📱 เมียโทรมา +25','#86efac')}
 if(k==='team'&&!f.psT&&f.hp<f.mx*.3){f.psT=1;f.sh=Math.min(300,f.sh+150);brPsFire(f,'🤝 ไม่ทิ้งเพื่อน!','#93c5fd');snd('shield')}
 if(k==='bro'&&T('a',12)){const a=Math.random()*6.28;B.mins.push({o:f,x:f.x,y:f.y,vx:Math.cos(a),vy:Math.sin(a),t:6,d:9,cd:0,ic:'👬'});brPsFire(f,'👬 เพื่อนมา!')}
 if(k==='ot'&&!f.psO&&B.bt>60){f.psO=1;f.bAspd=(f.bAspd||1)*.8;brPsFire(f,'⏰ เข้าโอที!','#fde68a')}
 if(k==='mood'&&T('a',8)){const m=['angry','sad','happy'][Math.floor(Math.random()*3)];f.moodK=m;f.moodT=B.time+4;if(m==='sad')brHeal(f,40);brPsFire(f,m==='angry'?'😡 โกรธ!':m==='sad'?'😢 เศร้า +40':'😄 ดีใจ!','#fde68a')}
 if(k==='drill'){if(s.frz&&s.frz>(f.pfz||0)+.05)s.frz*=.6;f.pfz=s.frz||0}
 if(k==='coord'&&g&&T('a',10)){B.lobs.push({o:f,w:{ic:'💥'},x:g.x,y:g.y,t:1.1,r:40,dd:30});brPsFire(f,'📻 ยิงสนับสนุน!')}
 if(k==='rewind'&&T('a',15)){const h=f.hist[Math.max(0,f.hist.length-12)];if(h&&h>f.hp){brPsFire(f,`⏳ ย้อน +${Math.round(h-f.hp)}`,'#a5f3fc');f.hp=Math.min(f.mx,h)}}
 if(k==='firewall'&&!f.fw&&T('a',12)){f.fw=1;brPsFire(f,'💻 Firewall ON','#93c5fd')}
 if(k==='rich'&&T('a',15)){f.sh=Math.min(300,f.sh+60);brPsFire(f,'💸 ซื้อโล่ 60','#93c5fd');snd('shield')}
 if(k==='card'&&T('a',10)){const r=Math.floor(Math.random()*3);if(r===0){s.dmgUp=[1.3,4];brPsFire(f,'🃏 ดาเมจขึ้น!','#fde68a')}else if(r===1){brHeal(f,45);brPsFire(f,'🃏 ฟื้น +45','#86efac')}else{f.sh=Math.min(300,f.sh+60);brPsFire(f,'🃏 โล่ 60','#93c5fd')}}
 if(k==='breath'||k==='ratking'){delete s.slow;delete s.poi}
 if(k==='calm'){delete s.conf;delete s.dis}
 if(k==='sing'){f.psH=(f.psH||0)+f.mx*.01*dt;if(f.psH>=f.mx*.03){brHeal(f,f.psH);f.psH=0}}
 if(k==='flash'&&g&&T('a',9)&&!g.st.inv&&!(g.k.ps&&g.k.ps.k==='calm')){g.st.dis=Math.max(g.st.dis||0,1);brPsFire(f,'📸 แฟลช!','#fde68a')}
  if(k==='gamedev'){for(const q of B.pj){if(q.dbg||q.o.s===f.s)continue;if(Math.hypot(q.x-f.x,q.y-f.y)<f.r+40){q.dbg=1;if(Math.random()<GD_BUG){q.life=0;brPop(q.x,q.y-10,'🐞 BUG FIXED','#86efac',12)}}}
    if(g&&T('b',GD_PN)){f.pv=(f.pv||0)+1;const v=`v1.${f.pv}`,r=Math.floor(Math.random()*4);
      if(r===0){f.gdBuf=B.time+5;brBan(`📝 Patch ${v}: ⬆️ ${nm1(f.p.name)} buffed`,'#86efac')}
      else if(r===1){g.nrfT=B.time+5;g.nrfM=.8;brBan(`📝 Patch ${v}: ⬇️ ${nm1(g.p.name)} nerfed`,'#fca5a5')}
      else if(r===2){g.abT=Math.max(g.abT||0,g.k.ab.cd||7);brBan(`📝 Patch ${v}: 🔄 ${nm1(g.p.name)} skill reworked`,'#c4b5fd')}
      else{BR_CC.concat(['poi','vul']).forEach(q=>delete s[q]);brHeal(f,f.mx*.06);brBan(`📝 Patch ${v}: 🛠️ hotfix`,'#93c5fd')}snd('pass')}}
 if(k==='nap'){const mvd=Math.hypot(f.x-(f.lx??f.x),f.y-(f.ly??f.y));f.lx=f.x;f.ly=f.y;f.still=mvd<.6?(f.still||0)+dt:0;if(f.still>2){f.psH=(f.psH||0)+f.mx*.02*dt;if(f.psH>=8){brHeal(f,f.psH);f.psH=0;if(!f.napP||B.time-f.napP>3){f.napP=B.time;brPsFire(f,'😴 งีบ...','#c4b5fd')}}}}
 if(k==='doctor'&&T('a',10)){brHeal(f,f.mx*.05);brPsFire(f,'🩺 หมอเวร +5%','#86efac')}}
function brPsIn(src,tgt,d,kind,o){const B=BR,ps=src.k.ps&&src.k.ps.k,pt=tgt.k.ps&&tgt.k.ps.k;  if(tgt.bossD||src.bossD){d=brBossIn(src,tgt,d,kind);if(d<=0)return 0}if(tgt.k.agentP)tgt.agHurt=B.time;if(src.k.dulP||tgt.k.dulP){d=dulIn(src,tgt,d,kind);if(d<=0)return 0}if(src.k.cxK&&src!==tgt&&src.s!==tgt.s){d=cxIn(src,tgt,d,kind);if(d<=0)return 0}if(tgt.k.cxK&&src!==tgt&&src.s!==tgt.s&&typeof cxInT==='function'){d=cxInT(src,tgt,d,kind);if(d<=0)return 0}if(src.k.johnP&&src!==tgt&&src.s!==tgt.s)d=johnIn(src,tgt,d,kind);if(src.k.ah&&src!==tgt&&src.s!==tgt.s&&(kind==='wp'||kind==='hit')){const[p0,d0]=src.k.ah;tgt.ahP=tgt.ahT>B.time?Math.max(tgt.ahP||0,p0):p0;tgt.ahT=Math.max(tgt.ahT||0,B.time+d0)}if(src.k.ahAmp&&tgt.ahT>B.time&&src.s!==tgt.s)d*=1+src.k.ahAmp;if(src.duoWk>BR.time&&src.s!==tgt.s)d*=.9;if(tgt.k.tapeK){if(d>=60)tgt.tapeHurt=1;if(tgt.hp>tgt.mx*.5)d*=.85}if(tgt.trapVul&&tgt.trapVul.o===src&&tgt.trapVul.t>B.time)d*=1.1;  if(src.pCombo&&src!==tgt)d*=1+PM_AMP*src.pCombo;  if(src.nrfT>B.time&&src!==tgt)d*=src.nrfM||.8;if(pt==='knight'&&src!==tgt)d*=KN_DR;{const K=B.nightO;if(K&&B.nightT>0&&K.hp>0&&K.k.ps&&K.k.ps.k==='knight'){if(tgt.s!==K.s&&Math.hypot(tgt.x-K.x,tgt.y-K.y)>NIGHT_R)d*=1.25;if(src.s!==K.s&&kind!=='dot'&&Math.hypot(src.x-K.x,src.y-K.y)>NIGHT_R&&Math.random()<.5){brPop(tgt.x,tgt.y-tgt.r,'🌑 MISS','#a78bfa',14);return 0}}}if(ps==='farm'&&src.fmT>B.time)d*=1.1;if(ps==='knight'&&kind==='wp'){src.knN=(src.knN||0)+1;if(src.knN%4===0){d*=1.5;brPop(tgt.x,tgt.y-tgt.r-24,'🖤 เงา!','#c4b5fd',14)}}if(ps==='gamedev'&&src.gdBuf>B.time)d*=1.2;
 if(pt==='dodge'&&kind!=='dot'&&Math.random()<.15){brPop(tgt.x,tgt.y-tgt.r,'🦘 หลบ!','#e5e7eb',14);tgt.psFl=B.time;snd('dodge');return 0}
 if(pt==='firewall'&&tgt.fw&&kind!=='dot'){tgt.fw=0;brPsFire(tgt,'💻 บล็อก!','#93c5fd');snd('shield');return 0}
 if(pt==='unlucky'&&kind!=='dot'&&kind!=='refl'&&Math.random()<.1){brPsFire(tgt,'🎲 เด้งกลับ!','#fde68a');brDmg(tgt,src,d,'refl',{raw:1});return 0}
 if(pt==='memory'&&kind==='wp'&&B.bt>20)d*=.85;if(pt==='peace'&&kind==='ult')d*=.7;if(pt==='serious'&&tgt.hp>tgt.mx*.5)d*=.85;
 if(pt==='white'&&Math.hypot(src.x-tgt.x,src.y-tgt.y)<100)d*=.9;
 if(ps==='judge'&&tgt.hp/tgt.mx>src.hp/src.mx)d*=1.1;if(ps==='selfie'&&src.sfT>B.time)d*=1.1;if(ps==='flow'&&kind!=='dot'&&B.time-Math.max(src.lhT??-9,src.flT??-9)>3){d*=1.3;src.flT=B.time;brPsFire(src,'🧘 สมาธิ!','#c4b5fd')}  if(ps==='last'&&src.lhBy===tgt&&B.time-(src.lhT||-9)<1.5)d*=1.25;  if(ps==='model')d*=1+Math.min(.2,Math.floor(B.bt/10)*.02);if(ps==='mood'&&src.moodK==='angry'&&src.moodT>B.time)d*=1.25;
 if(ps==='work'){if(kind==='wp')src.psHit=(src.psHit||0)+1;d*=1+Math.min(.25,Math.floor((src.psHit||0)/5)*.01)}
 if(ps==='crush'&&src.hp<src.mx*.4)d*=1.3;
 if(ps==='bluff'&&kind==='wp'&&Math.random()<.2){d*=2;brPop(tgt.x,tgt.y-tgt.r-20,'🫧 โม้!','#fde68a',15)}
 if(ps==='genius'&&Math.random()<.2){d*=1.8;brPop(tgt.x,tgt.y-tgt.r-20,'📄 อัจฉริยะ!','#fde68a',14)}
 return d}
function brPsAfter(src,tgt,d,kind,o){const ps=src.k.ps&&src.k.ps.k,pt=tgt.k.ps&&tgt.k.ps.k;  if(src!==tgt&&src.s!==tgt.s&&kind!=='dot'){tgt.lhBy=src;tgt.lhT=BR.time}  if(pt==='jumpy'&&src!==tgt&&kind!=='dot'&&tgt.hp>0&&BR.time-(tgt.jmT||-9)>3&&Math.random()<.2){tgt.jmT=BR.time;const a=Math.atan2(tgt.y-src.y,tgt.x-src.x);tgt.vx=Math.cos(a);tgt.vy=Math.sin(a);tgt.st.dash=Math.max(tgt.st.dash||0,.6);brPsFire(tgt,'🫨 ตกใจ!','#fde68a')}  if(pt==='proctor'&&!tgt.psPr&&tgt.hp>0&&tgt.hp<tgt.mx*.35){tgt.psPr=1;brHeal(tgt,tgt.mx*.1);tgt.st.inv=Math.max(tgt.st.inv||0,1);brPsFire(tgt,'🛏️ แอดมิท!','#a7f3d0')}
 if(pt==='survive'&&tgt.hp<=0&&!tgt.psSv&&!o.raw){tgt.psSv=1;tgt.hp=1;tgt.st.inv=.5;brPsFire(tgt,'🧗 อึดไม่ตาย!','#fde68a')}
 if(src!==tgt&&src.s!==tgt.s){if(ps==='drain'&&src.hp>0)src.hp=Math.min(src.mx,src.hp+d*.1);
  if(ps==='joke'&&kind==='wp'&&tgt.hp>0&&!tgt.st.inv&&!(tgt.k.phase&&tgt.ph>=3)&&Math.random()<.1){tgt.st.frz=Math.max(tgt.st.frz||0,.5);brPop(tgt.x,tgt.y-tgt.r-20,'😂 ขำ!','#fde68a',15);snd('stun')}}}
function brPsDeath(t){if(t.k.ps&&t.k.ps.k==='boom'&&!t.psB){t.psB=1;brEn(t).forEach(e=>{if(Math.hypot(e.x-t.x,e.y-t.y)<110+e.r)brDmg(t,e,120,'ult',{raw:1})});BR.rings.push({o:t,w:{ic:'💥'},x:t.x,y:t.y,r:10,max:110,hit:0,life:.4,dd:.01});brPop(t.x,t.y,'💥','#fff',44);BR.shake=.6;snd('boom')}}
/* ---------- 🎨 custom characters (device only) ---------- */
const MY_WM={pulse:1.6,gun:.85,melee:1.35,orbit:1.9,beam:1.05,trail:1.4,whip:.6,lob:1.65,boom:1,aura:1,mine:1.2,cone:2.6};
const MY_MAX=3,MY_PTS=17,MY_WL=['heal','healPct','invuln','freeze','sleep','dash','grow','shield','tele','burst','shoot','bomb','poison','confuse','dmgUp','slow','coin','summon','rewind','pull','knock','reflect','nuke','revive','cleanse','selfDmg','revenge','multiHit','hot','execute','swapHp','equalize'];
function myLoad(){try{return JSON.parse(localStorage.getItem('myChars')||'[]')}catch(e){return []}}
function mySave(L){try{if(L.some(c=>!c.gone))achHit('my');localStorage.setItem('myChars',JSON.stringify(L));return true}catch(e){return false}}
const MY_PA={none:['—','ไม่มีพาสซีฟ',{}],rage:['💢 ยิ่งเจ็บยิ่งวีน','ยิ่ง HP น้อยยิ่งแรง สูงสุด +50%',{rage:.5}],kami:['💣 ระเบิดพลีชีพ','เลือดเหลือ 10% ชนศัตรูแล้วระเบิด 150',{kami:150}],mirror:['🪞 ติดหล่อ','ทุก 10 วินาทีได้โล่ 80 และคริ ×2',{mirror:1}],ultR:['⚡ ชาร์จไว','ชาร์จ Ult เร็วขึ้น 25%',{ultR:1.25}]};
function myPools(){const ok=e=>e&&Object.keys(e).every(k=>MY_WL.includes(k)),seen=new Set(),wp={},ab=[],ul=[];
 for(const n in BR_K){const k=BR_K[n];if(k.wp&&!['glitch','stand','tether'].includes(k.wp.k)&&!wp[k.wp.k]){const W={};['n','ic','k','d','cd','r','c','multi','homing','bounce','pierce','split','rand','col','block'].forEach(x=>{if(k.wp[x]!==undefined)W[x]=k.wp[x]});if(k.wp.fx){const f={};['knock','slow'].forEach(x=>{if(k.wp.fx[x])f[x]=k.wp.fx[x]});if(Object.keys(f).length)W.fx=f}wp[k.wp.k]=W}
  if(ok(k.ab&&k.ab.e)){const s='a'+JSON.stringify(k.ab.e);if(!seen.has(s)){seen.add(s);ab.push(k.ab)}}if(ok(k.ul&&k.ul.e)){const s='u'+JSON.stringify(k.ul.e);if(!seen.has(s)){seen.add(s);ul.push(k.ul)}}}
 const sk=[];Object.values(RG_SK).flat().forEach(x=>{if(!seen.has('s'+x.n)){seen.add('s'+x.n);sk.push(x)}});return {wp,ab,ul,sk}}
let MYP=null;const myPool=()=>MYP||(MYP=myPools());
function myReg(c){if(c.gone)return;const nm=c.name+' ★',P=myPool();let p=RGP.find(q=>q.custom&&q.cid===c.id);
 const o={name:nm,s:c.s.slice(),notes:{pros:c.pros?[c.pros]:[],cons:c.cons?[c.cons]:[]},cat:'🎨',custom:true,cid:c.id,img:c.img||myAvatar(c.name),ov:Math.round(c.s.reduce((a,b)=>a+b,0)/5*100)/100};
 if(p){delete BR_K[p.name];delete RG_SK[p.name];Object.assign(p,o)}else{p=Object.assign({i:RGP.length},o);RGP.push(p)}
 const W=JSON.parse(JSON.stringify(P.wp[c.wk]||BR_DEF.wp));W.n=c.wn||W.n;const dm=MY_WM[c.wk]||1;if(W.d)W.d=Math.round(W.d*dm);if(W.rand)W.rand=W.rand.map(v=>Math.round(v*dm));if(c.wi)W.ic=c.wi;
 const A=JSON.parse(JSON.stringify(P.ab[c.ab]||BR_DEF.ab));if(c.an)A.n=c.an;const U=JSON.parse(JSON.stringify(P.ul[c.ul]||BR_DEF.ul));if(c.un)U.n=c.un;
 BR_K[nm]=Object.assign({t:c.nick||'My Guy',wp:W,ab:A,ul:U},(MY_PA[c.pa]||MY_PA.none)[2]);
 RG_SK[nm]=[P.sk[c.s1]||P.sk[0],P.sk[c.s2]||P.sk[1]].map(x=>JSON.parse(JSON.stringify(x)));ROLE_OF[c.name]=c.role||'dmg';BR_HP[nm]=Math.round(brHP0(p)*.95/10)*10}
function myRegAll(){myLoad().forEach(c=>{try{myReg(c)}catch(e){console.error(e)}})}
function myAvatar(n){const c=document.createElement('canvas');c.width=c.height=200;const x=c.getContext('2d'),h=[...n].reduce((a,b)=>a+b.charCodeAt(0),0)%360;x.fillStyle=`hsl(${h},55%,45%)`;x.fillRect(0,0,200,200);x.fillStyle='#fff';x.font='bold 90px Kanit,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText([...n][0]||'?',100,108);return c.toDataURL('image/png')}
function myList(){arRound.textContent='🎨 ตัวละครของฉัน';const L=myLoad().filter(c=>!c.gone);
 simScr(`<p class="ar-h">🎨 ตัวละครของฉัน</p><p class="ar-sub">สร้างได้ ${MY_MAX} ตัว · ใช้ได้ทุกโหมดแบทเทิล (ยกเว้น Attack on Thos) · เก็บไว้ในเครื่องนี้เท่านั้น คนอื่นไม่เห็น</p>
  ${L.map(c=>{const p=RGP.find(q=>q.custom&&q.cid===c.id);return `<div class="my-row"><img src="${p?p.img:''}" alt=""><span><b>${esc(c.name)} <small>${esc(c.nick||'')}</small></b><small>${ROLES[c.role||'dmg'].ic} ${ROLES[c.role||'dmg'].n} · ${c.s.join(' / ')}</small></span><button class="ar-btn" data-v="e:${c.id}">✏️</button><button class="ar-btn" data-v="d:${c.id}">🗑️</button></div>`}).join('')||'<p class="ar-sub">ยังไม่มีตัวละคร</p>'}
  ${L.length<MY_MAX?`<button class="ar-btn pri" data-v="new" style="justify-content:center">＋ สร้างตัวละครใหม่</button>`:''}
  <button class="ar-btn" data-v="back" style="justify-content:center">กลับเมนู</button>`);
 simWait().then(v=>{if(v==='back')return menu();if(v==='new')return myEdit(null);if(v.startsWith('e:'))return myEdit(v.slice(2));if(v.startsWith('d:')){const id=v.slice(2),A=myLoad(),c=A.find(x=>x.id===id);if(!c)return myList();return uiConfirm(`ลบ ${c.name}?`,'ลบ').then(ok=>{if(ok){c.gone=1;mySave(A);const p=RGP.find(q=>q.custom&&q.cid===id);if(p)p.gone=1}return myList()})}})}
function confirmDel(c){return window.confirm?confirm(`ลบ ${c.name}?`):true}
function myEdit(id){arRound.textContent='🎨 สร้างตัวละคร';const A=myLoad(),P=myPool(),old=id?A.find(c=>c.id===id):null;
 const c=old?JSON.parse(JSON.stringify(old)):{id:'c'+Date.now().toString(36),name:'',nick:'',s:[3,3,3,3,3],pros:'',cons:'',role:'dmg',wk:'gun',wn:'',wi:'',ab:0,an:'',ul:0,un:'',pa:'none',s1:0,s2:1,img:''};
 const opt=(arr,sel,lab)=>arr.map((x,i)=>`<option value="${i}" ${+sel===i?'selected':''}>${lab(x)}</option>`).join('');
 const wk=Object.keys(P.wp);
 arBody.innerHTML=`<div class="ar-wrap my-ed"><p class="ar-h">${old?'✏️ แก้ไข':'🎨 สร้างตัวละคร'}</p>
  <div class="my-ph"><img id="myImg" src="${c.img||myAvatar(c.name||'?')}" alt=""><label class="ar-btn">📷 เลือกรูป<input type="file" accept="image/*" id="myFile" hidden></label></div>
  <label>ชื่อ (คำเดียว)<input id="myN" maxlength="16" value="${esc(c.name)}" placeholder="เช่น แรนน์"></label>
  <label>ฉายา<input id="myNk" maxlength="24" value="${esc(c.nick)}" placeholder="เช่น Gym Guy"></label>
  <p class="cx-h">📊 ค่าพลัง <small id="myPt"></small></p>
  ${LABELS.map((l,i)=>`<div class="my-st"><span>${l}</span><button data-st="${i}:-">−</button><b id="mySt${i}">${c.s[i]}</b><button data-st="${i}:+">＋</button></div>`).join('')}
  <label>👍 Pro<input id="myPro" maxlength="60" value="${esc(c.pros)}"></label><label>👎 Con<input id="myCon" maxlength="60" value="${esc(c.cons)}"></label>
  <label>🏷️ คลาส<select id="myRole">${Object.entries(ROLES).map(([k,r])=>`<option value="${k}" ${c.role===k?'selected':''}>${r.ic} ${r.n}</option>`).join('')}</select></label>
  <p class="cx-h">⚔️ Brawl</p>
  <label>🗡️ ประเภทอาวุธ<select id="myWk">${wk.map(k=>`<option value="${k}" ${c.wk===k?'selected':''}>${BR_WK[k]||k}</option>`).join('')}</select></label><small class="my-d" id="myWd"></small>
  <div class="my-2"><label>ชื่ออาวุธ<input id="myWn" maxlength="20" value="${esc(c.wn)}"></label><label>ไอคอน<input id="myWi" maxlength="4" value="${esc(c.wi)}" placeholder="🔫"></label></div>
  <label>✨ สกิล<select id="myAb">${opt(P.ab,c.ab,a=>`${a.ic} ${a.n} · ทุก ${a.cd}s`)}</select></label><small class="my-d" id="myAd"></small><label>ตั้งชื่อสกิล<input id="myAn" maxlength="20" value="${esc(c.an)}"></label>
  <label>💥 อัลติ<select id="myUl">${opt(P.ul,c.ul,a=>`${a.ic} ${a.n}`)}</select></label><small class="my-d" id="myUd"></small><label>ตั้งชื่ออัลติ<input id="myUn" maxlength="20" value="${esc(c.un)}"></label>
  <label>🔷 พาสซีฟ<select id="myPa">${Object.entries(MY_PA).map(([k,v])=>`<option value="${k}" ${c.pa===k?'selected':''}>${v[0]} · ${v[1]}</option>`).join('')}</select></label>
  <p class="cx-h">🎮 โหมดเทิร์น (Versus · Roguelite · Tower · Auto)</p>
  <label>สกิล 1<select id="myS1">${opt(P.sk,c.s1,x=>`${x.n} · ${x.d}`)}</select></label><label>สกิล 2<select id="myS2">${opt(P.sk,c.s2,x=>`${x.n} · ${x.d}`)}</select></label>
  <p class="ar-sub" id="myMsg"></p>
  <button class="ar-btn pri" id="myGo" style="justify-content:center">💾 บันทึก</button><button class="ar-btn" id="myBack" style="justify-content:center">ยกเลิก</button></div>`;
 const $=x=>document.getElementById(x),tot=()=>Math.round(c.s.reduce((a,b)=>a+b,0)*10)/10;
 const upd=()=>{const left=Math.round((MY_PTS-tot())*10)/10;$('myPt').textContent=`เหลือ ${left} แต้ม (รวมได้ ${MY_PTS})`;c.s.forEach((v,i)=>$('mySt'+i).textContent=v);
  $('myWd').textContent=brWpD(P.wp[$('myWk').value]||BR_DEF.wp);$('myAd').textContent=brED((P.ab[$('myAb').value]||BR_DEF.ab).e);$('myUd').textContent=brED((P.ul[$('myUl').value]||BR_DEF.ul).e)};upd();
 arBody.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{const [i,d]=b.dataset.st.split(':'),v=c.s[+i]+(d==='+'?.5:-.5);if(v<1||v>5)return;if(d==='+'&&tot()+.5>MY_PTS)return;c.s[+i]=v;upd()});
 ['myWk','myAb','myUl'].forEach(k=>$(k).onchange=upd);
 $('myFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const cv=document.createElement('canvas');cv.width=240;cv.height=300;const x=cv.getContext('2d'),sc=Math.max(240/im.width,300/im.height),w=im.width*sc,h=im.height*sc;x.drawImage(im,(240-w)/2,(300-h)/2,w,h);c.img=cv.toDataURL('image/jpeg',.8);$('myImg').src=c.img};im.src=r.result};r.readAsDataURL(f)};
 $('myBack').onclick=myList;
 $('myGo').onclick=()=>{const n=$('myN').value.trim().replace(/\s+/g,'');if(!n){$('myMsg').textContent='⚠️ ใส่ชื่อก่อน';return}
  if(RGP.some(p=>!(p.custom&&p.cid===c.id)&&!p.gone&&nm1(p.name)===n)||RGP.some(p=>!p.custom&&nm1(p.name)===n)){$('myMsg').textContent='⚠️ ชื่อซ้ำกับคนอื่น';return}
  Object.assign(c,{name:n,nick:$('myNk').value.trim(),pros:$('myPro').value.trim(),cons:$('myCon').value.trim(),role:$('myRole').value,wk:$('myWk').value,wn:$('myWn').value.trim(),wi:$('myWi').value.trim(),ab:+$('myAb').value,an:$('myAn').value.trim(),ul:+$('myUl').value,un:$('myUn').value.trim(),pa:$('myPa').value,s1:+$('myS1').value,s2:+$('myS2').value});
  if(old&&old.name!==n)delete ROLE_OF[old.name];const B=myLoad(),k=B.findIndex(x=>x.id===c.id);if(k>=0)B[k]=c;else B.push(c);
  if(!mySave(B)){$('myMsg').textContent='⚠️ บันทึกไม่ได้ (พื้นที่เต็ม) ลองใช้รูปเล็กลง';return}myReg(c);myList()};
}
myRegAll();

const ROLE_X={'อมลิน พิชญังกูร':'buff','ศศิกานต์ แหวนสัมฤทธิ์':'heal','นายเซมเบ้':'ctrl','จิรรัตน์ พิสารวัฒนา':'dmg','ภัทรวิชญ์ คุ้มเปลี่ยน':'bers','ปาณัสม์ หอมบุตร':'dmg','ชัยวุฒิ เกียรติผดุงกุล':'ctrl','ทศพล แท่นหยู':'buff','อัศวินทมิฬ พชร':'dmg','ชาวนา พชร':'heal','สายลับ กันตพิชญ์':'dmg','จอห์นนี่ เรือ':'heal','บูตัวจริง':'ctrl','The special 21 ภารุจ':'bers','LGTV ปาลิน':'ctrl','ปาลิน X ภูมิพัฒน์':'bers','#59':'ctrl','หีบบัตรยักษ์':'tank','กระทงยักษ์':'tank',
 'โฟร์แมน ขจรศักดิ์':'trap','หน่วยรบพิเศษ พชร':'dmg','EOD อิทธิพัทธ์':'tank','Alex the XVI':'heal','ทะเลทราย ปวีร์':'dmg','หน่วยจู่โจมทางน้ำ อิทธิพัทธ์':'trap','ผบ.สนาม วิศเวศ':'buff'};
function statRole(p){const s=p.s||[3,3,3,3,3],i=s.indexOf(Math.max(...s));return i===1?(s[2]>=4.3?'tank':'bers'):i===3?'heal':i===0?'ctrl':i===4?'buff':'dmg'}
const roleOf=p=>ROLE_X[p.name]||ROLE_OF[p.name.split(' ')[0]]||ROLE_OF[p.name.split('·')[0]]||(p.real&&ROLE_OF[p.real.split(' ')[0]])||statRole(p);
const roleTag=p=>{const r=ROLES[roleOf(p)];return `<span class="role-chip">${r.ic} ${r.n}</span>`};
function rgRoleStart(team,side){team.forEach(F=>{F.role=roleOf(F.p);if(F.role==='dmg')F.acCrit=(F.acCrit||0)+.1});
  if(side===0&&RB.mode==='rogue'){const n=new Set(team.map(F=>F.role)).size;if(n>=3){team.forEach(F=>F.acDmg=(F.acDmg||0)+.1);RB.log.push('⚖️ ทีมสมดุล (3 บทบาทขึ้นไป): ทั้งทีมดาเมจ +10%')}}}
const RG_BUFFK=['buff','critB','regen','mpRegen'],RG_DEBK=['conf','silence','blind','weak','vuln','bleed','poison'];
/* ---------- kit balance: every kit gets 2+ attack options and 1+ support ---------- */
const SKFIX={
 "ภารุจ ตั้งเทียนทอง":[[1,{dmg:[8]},"ดาเมจ 8 และศัตรูสับสน 2 เทิร์น"]],
 "ยศกร ชวรัตนานันท์":[[0,{dmg:[8,3,2],mana:20},"ดาเมจ 8+Social×2 Mana +20 และตัวสำรอง Ult +15"]],
 "พีรณัฐ เดชสุทธาชีพ":[[0,{shield:.3},"ดาเมจ 8 ศัตรูมึน 1 เทิร์น และโล่ 30%"]],
 "พีรภาพ เข็มทอง":[[1,{heal:12},"ศัตรู Mana −30 Ult −15 และฟื้น HP 12"]],
 "ปณิกต์ เกียรติยุทธชาติ":[[0,{dmg:[10,4,2],mana:20},"ดาเมจ 10+Workskill×2 และ Mana +20"]],
 "กัญจน์ กลินวิทยา":[[0,{heal:10},"โจมตี 10+Workskill×2.5 และฟื้น HP 10"]],
 "ฐิรกร เณรยอด":[[0,{dmg:[8,3,2]},"ดาเมจ 8+Social×2 และฟื้น HP 20"]],
 "ณดณ บุญบุตตะ":[[0,{dmg:[8]},"ดาเมจ 8 และศัตรูพลาด 50% 2 เทิร์น"]],
 "พร้อม สุขกิจบำรุง":[[0,{shield:.3},"เสีย 8 HP ได้ Mana +40 Ult +25 และโล่ 30%"]],
 "ภูมิพัฒน์ จิตการค้า":[[0,{dmg:[8,3,2]},"ดาเมจ 8+Social×2 และศัตรูพลาด 40% 2 เทิร์น"],[1,{dmg:[8,0,2],mana:10},"ดาเมจ 8+Academic×2 ฟื้น HP 12 และ Mana +10"]],
 "ภูมิ แสงทอง":[[0,{dmg:[8,4,2],mana:20},"ดาเมจ 8+Workskill×2 ฟื้น HP 10 และ Mana +20"]],
 "อิทธิพัทธ์ ธีราวัฒนานนท์":[[1,{dmg:[8]},"ดาเมจ 8 และศัตรูสับสน 2 เทิร์น"]],
 "ภูดิศ แก้วภักดี":[[1,{dmg:[8,3,2]},"ดาเมจ 8+Social×2 ล้างสถานะ และฟื้น HP 15"]],
 "หฤษฎ์ คงคาหลวง":[[0,{heal:10},"ศัตรู Mana −35 และฟื้น HP 10"]],
 "บูรพา อาชากุลวาณิช":[[1,{dmg:[8]},"ดาเมจ 8 และศัตรูสับสน 2 เทิร์น"]],
 "ภูชิสส์กานต์ ปานพรม":[[1,{dmg:[8]},"ดาเมจ 8 ทั้งทีมฟื้น 10% และโล่ 40%"]],
 "ปรินทร์ นวลศิริ":[[1,{dmg:[8,4,2],mana:20},"ดาเมจ 8+Workskill×2 Mana +20 และตัวสำรอง Ult +15"]],
 "นันทวัชร์ บุญเฮง":[[0,{dmg:[8]},"ดาเมจ 8 ศัตรูสับสน 2 เทิร์น และ Mana −20"]],
 "ศตายุ ไพรจรุงสิทธิ์":[[1,{dmg:[8,3,2],mana:20,ult:10},"ดาเมจ 8+Social×2 Mana +20 และ Ult +10"]],
 "ปณิธิ โกวานิชย์":[[0,{heal:12},"ศัตรู Mana −30 และฟื้น HP 12"]],
 "ธีระวิศว์ พันธ์มีเชาว์":[[0,{dmg:[8]},"ดาเมจ 8 ทั้งทีมฟื้น 10% และ Ult +10"]],
 "ณัฐพล อุทรักษ์":[[1,{heal:12},"Mana +25 ศัตรู Mana −15 และฟื้น HP 12"]],
 "ดุลยวัต เสรีวัฒนา":[[1,{heal:10},"ฟื้น HP 10 แล้วก๊อปสกิลล่าสุดของศัตรูมาใช้"]],
 "ศุภกฤต เนียมน้อม":[[0,{dmg:[8]},"ดาเมจ 8 ล้างสถานะ โล่ 40% และ Mana +15"]],
 "สมิทธิ์ ปทุมสูติ":[[1,{dmg:[8,4,2]},"ดาเมจ 8+Workskill×2 Mana +30 และฟื้น HP 10"]],
 "ทศธรรมรังสี รัตนเสถียร":[[1,{heal:12},"Mana +35 Ult +20 รีเซ็ตโจมตีหนัก และฟื้น HP 12"]]};
HVY["ยศกร ชวรัตนานันท์"].e.dmg=[6];HVY["ยศกร ชวรัตนานันท์"].d="ดาเมจ 6 และเพื่อนที่ HP น้อยที่สุด (รวมสำรอง) ฟื้น 25%";
HVY["ศตายุ ไพรจรุงสิทธิ์"].e.dmg=[6];HVY["ศตายุ ไพรจรุงสิทธิ์"].d="ดาเมจ 6 · 40% ศัตรูข้ามเทิร์นถัดไป และ Mana +15";
Object.entries(SKFIX).forEach(([n,fx])=>{const p=RGP.find(x=>x.name===n);if(!p)return;const sk=rgSkOf(p);fx.forEach(([i,add,d])=>{sk[i]={...sk[i],e:{...sk[i].e,...add},d}})});
/* ---------- 🃏 trump cards (once per fight, costs full Ult) ---------- */
const TRUMP={
 "อัศวินทมิฬ พชร":{n:"ราตรีนิรันดร์",ic:"🖤",d:"ดาเมจ 30+Military×7 ทะลุโล่ · ศัตรูใบ้ 2 เทิร์น · ไม่รับดาเมจ 1 เทิร์น"},
 "ชาวนา พชร":{n:"ควายบุก",ic:"🐃",d:"ชน 3 ครั้ง ครั้งละ 16 · ทั้งทีมฟื้น 6 HP/เทิร์น 3 เทิร์น"},
 "สายลับ กันตพิชญ์":{n:"ใบอนุญาตฆ่า",ic:"🎯",d:"ศัตรู HP ต่ำกว่า 40% ถูกเก็บทันที · ไม่งั้นยิง 45 คริติคอล"},
 "จอห์นนี่ เรือ":{n:"อาชีพสุ่ม",ic:"🎲",d:"สุ่ม 1 ใน 6 อาชีพ: หมอ / นักบินอวกาศ / เกมเมอร์ / นักธุรกิจ / นักแสดง / ครู"},
 "บูตัวจริง":{n:"OMG!!!",ic:"😲",d:"ชน 20+Muscle×5 · ศัตรูมึน 1 เทิร์น · หลบครั้งถัดไป"},
 "The special 21 ภารุจ":{n:"Trisonomy",ic:"🌌",d:"ลากเข้าโดเมน: ดาเมจ 35 ทะลุโล่ · ศัตรูใบ้ 2 เทิร์น · รับดาเมจ +30% 3 เทิร์น"},
 "LGTV ปาลิน":{n:"Sabre de la fleur d'amour",ic:"🌹",d:"ฟัน 3 ครั้ง ครั้งละ 18 · ศัตรูเคลิ้ม (ตาพร่า) 2 เทิร์น · ดูดพลัง 40%"},
 "#51":{n:"Skin Swap",ic:"🎭",d:"สวมหน้าศัตรู แล้วใช้ไพ่ตายของเขาเอง"},
 "ภารุจ ตั้งเทียนทอง":{n:"ดำน้ำลึก",ic:"🏊",d:"โจมตีไม่โดน 2 เทิร์น และฟื้น HP 50%"},
 "ศิวัจน์ วัฒนะศรีพงษ์":{n:"โทรเรียกเมีย",ic:"📞",d:"ชุบเพื่อนที่ K.O. 1 คน 50% และทั้งทีมฟื้น 20%"},
 "สิรภพ อัฒพันธ์":{n:"รับงานแทน",ic:"🤝",d:"สละตัวเอง: เพื่อนคนถัดไป HP เต็ม ล้างสถานะ และ Ult เต็ม",need:'mate'},
 "คุณานนท์ เริงทรง":{n:"อยู่เป็นขั้นสุด",ic:"🫡",d:"กันการโจมตีครั้งถัดไปทั้งหมด และ Mana เต็ม"},
 "ปวีร์ วิลาศชัยเจริญ":{n:"ตัดสินเป็นกลาง",ic:"⚖️",d:"HP% ของทั้งสองฝั่งกลายเป็นค่าเฉลี่ย"},
 "ยศกร ชวรัตนานันท์":{n:"รวมพลเพื่อน",ic:"👬",d:"เพื่อนทุกคนที่ยังยืน (รวมสำรอง) ตีคนละ 15"},
 "จุฑาภัทร ดวงจินดา":{n:"ศิษย์เอกนอเวร",ic:"🦘",d:"โจมตี 5 ครั้ง ครั้งละ 10 คริติคอลทุกครั้ง"},
 "พีรณัฐ เดชสุทธาชีพ":{n:"ยึดพื้นที่",ic:"🪖",d:"ดาเมจ 40 ทะลุโล่ และศัตรูมึน 2 เทิร์น"},
 "พีรภาพ เข็มทอง":{n:"แค้นนี้ต้องชำระ",ic:"🧠",d:"ดาเมจเท่ากับดาเมจทั้งหมดที่โดนในไฟต์นี้ (สูงสุด 60)"},
 "ปณิกต์ เกียรติยุทธชาติ":{n:"ปั่นงานข้ามคืน",ic:"🌙",d:"รีเซ็ตคูลดาวน์ทั้งทีม และทั้งทีม Mana +50"},
 "พรหมพิริยะ อัครเศรษฐโชติ":{n:"วีนลั่นตึก",ic:"💢",d:"ดาเมจ 20 + HP ที่หายไปทั้งหมด ทะลุโล่"},
 "กัญจน์ กลินวิทยา":{n:"อารมณ์สุดขั้ว",ic:"🎭",d:"50% ศัตรูเสีย HP ครึ่งหนึ่ง / 50% ตัวเองเสีย 30%"},
 "ฐิรกร เณรยอด":{n:"ไกล่เกลี่ย",ic:"🕊️",d:"ชุบเพื่อนที่ K.O. ทุกคน 25%",need:'dead'},
 "โชติพัฒน์ ศยามพรรณราย":{n:"ขอแบบนี้",ic:"🔄",d:"สลับ HP% กับศัตรู"},
 "ณดณ บุญบุตตะ":{n:"หล่อจนศัตรูยอมแพ้",ic:"😎",d:"ศัตรูข้าม 2 เทิร์น และทั้งทีมดาเมจ +30% 3 เทิร์น"},
 "พร้อม สุขกิจบำรุง":{n:"ปฏิบัติการพิเศษ",ic:"🎖️",d:"ดาเมจ 50 + Military×3 ทะลุโล่"},
 "ภูมิพัฒน์ จิตการค้า":{n:"แสงขาวชำระ",ic:"✨",d:"ล้างสถานะทั้งทีม และทั้งทีมฟื้น 30%"},
 "ภูมิ แสงทอง":{n:"ทำงานแทนทั้งทีม",ic:"💼",d:"ตัวสำรองทุกคน Ult เต็ม",need:'mate'},
 "รุ่งรดิศ บุญพงษ์":{n:"เคนโปขั้นสุดท้าย",ic:"🥋",d:"โจมตี 8 ครั้ง ครั้งละ 8"},
 "วิศเวศ ตรีวิกรม":{n:"ไอเดียพลิกเกม",ic:"💡",d:"ใช้อัลติของศัตรูใส่ศัตรูเอง"},
 "อิทธิพัทธ์ ธีราวัฒนานนท์":{n:"จริงจังขั้นสุด",ic:"🛡️",d:"กันการโจมตี 3 ครั้งถัดไปทั้งหมด"},
 "ภูดิศ แก้วภักดี":{n:"ส่งไม้ต่อ",ic:"🏃",d:"สละตัวเอง: ชุบเพื่อนที่ K.O. ด้วย HP เต็ม และ Ult เต็ม",need:'dead'},
 "หฤษฎ์ คงคาหลวง":{n:"โม้จนศัตรูเชื่อ",ic:"🤥",d:"2 เทิร์น ศัตรูตีโดนตัวเอง"},
 "กันตพิชญ์ ศุภนุกูลสมัย":{n:"เบสสั่นตึก",ic:"🎸",d:"ศัตรูทุกคน (รวมสำรอง) โดน 25"},
 "พชร เพชรโชติ":{n:"สุริยคราส",ic:"🌑",d:"ดาเมจ 40 ทะลุโล่ และศัตรูทุกคนพลาดการโจมตีครั้งถัดไป"},
 "บูรพา อาชากุลวาณิช":{n:"บุกนอร์มังดี",ic:"⚔️",d:"โจมตี 3 ครั้ง ครั้งละ 15 และทั้งทีมดาเมจ +20% 3 เทิร์น"},
 "ภูชิสส์กานต์ ปานพรม":{n:"ปาฏิหาริย์",ic:"🙏",d:"ชุบเพื่อนที่ K.O. 1 คนด้วย HP เต็ม",need:'dead'},
 "ปรินทร์ นวลศิริ":{n:"Save/Load",ic:"💾",d:"ฟื้น HP เต็มและล้างสถานะ"},
 "ภาสวุฒิ ณ นคร":{n:"ยิงจุดโทษ",ic:"⚽",d:"ดาเมจ 45 คริติคอลแน่นอน ทะลุโล่"},
 "สิริกร ปิติเจริญกุล":{n:"Format C:",ic:"🖥️",d:"ศัตรู Mana, Ult และบัฟเป็น 0"},
 "ปาลินธน์ โชคจินดาชัย":{n:"ดวงพลิก",ic:"🎲",d:"50% ศัตรู K.O. ทันที (บอสเสีย 40%) / 50% ตัวเองเหลือ 1 HP"},
 "นันทวัชร์ บุญเฮง":{n:"เถียงจนชนะ",ic:"🗣️",d:"ศัตรูใบ้ 3 เทิร์น และ Mana เป็น 0"},
 "ศตายุ ไพรจรุงสิทธิ์":{n:"เหมาทริปเชียงใหม่",ic:"🏔️",d:"Roguelite: ใช้เงินทั้งหมดฟื้นทีม (100 เหรียญ = 100%) · โหมดอื่น: ทั้งทีมฟื้น 50%"},
 "บุญกัญจน์ อร่ามรุ่งโรจน์":{n:"ไพ่โจ๊กเกอร์",ic:"🃏",d:"ใช้ไพ่ตายสุ่มของใครก็ได้"},
 "ปณิธิ โกวานิชย์":{n:"ลมหายใจมังกร",ic:"🐉",d:"ศัตรูทุกคนเหม็น 8 ดาเมจ/เทิร์น 3 เทิร์น"},
 "ปัณณธร ยุคันตพรพงษ์":{n:"นีโม่!!!",ic:"🐠",d:"ใช้ไพ่ตายสุ่ม แรงขึ้น 50%"},
 "นที ศรีหิรัญพัลลภ":{n:"มุกพลิกโลก",ic:"🎤",d:"ศัตรูหัวเราะจนมึน 3 เทิร์น"},
 "ณัฐพล อุทรักษ์":{n:"เหน่อจนงง",ic:"🗯️",d:"ศัตรูสับสน 3 เทิร์น และ Mana −50"},
 "กิตติธาดา โสมรรค":{n:"บุกเดี่ยว",ic:"💥",d:"สละตัวเอง: ดาเมจ 2 เท่าของ HP ที่เหลือ ทะลุโล่"},
 "ดุลยวัต เสรีวัฒนา":{n:"สรุปทั้งเล่ม",ic:"📚",d:"ทั้งทีม Academic +1 ในไฟต์นี้ และรีเซ็ตคูลดาวน์ทั้งทีม"},
 "ศุภกฤต เนียมน้อม":{n:"ใจเย็นก่อน",ic:"🧘",d:"ฟื้น HP เต็ม และกันมึน/สับสน 3 เทิร์น"},
 "สมิทธิ์ ปทุมสูติ":{n:"สารภาพรัก",ic:"💌",d:"50% พี่กิ๊ฟตอบรับ: Ult เต็ม ดาเมจ +50% 3 เทิร์น / 50% อกหัก มึน 1 เทิร์น"},
 "ธิติพงศ์ เสถียรสัมฤทธิ์":{n:"ถอดเฝือกเต็มแรง",ic:"💪",d:"ดาเมจ 30 + Muscle×6"},
 "สรวิชญ์ เอื้อสุกิจวัฒนา":{n:"สอบได้ที่ 1",ic:"🏆",d:"ดาเมจ 35 + Academic×5 คริติคอลแน่นอน"},
 "รัญชน์ เทวาขลาอังกูร":{n:"แชะ! ภาพสุดท้าย",ic:"📸",d:"แฟลชใส่ศัตรูทุกคน (รวมสำรอง) ตาพร่า 2 เทิร์น และดาเมจ 30"},
 "ขจรศักดิ์ ดาวเรือง":{n:"เสิร์ฟแล้วหลับ",ic:"🏐",d:"ดาเมจ 40 ทะลุโล่ แล้วหลับไม่รับดาเมจ 1 เทิร์น"},
 "ทศธรรมรังสี รัตนเสถียร":{n:"โครตไม่ยอม",ic:"🗿",d:"ไม่รับดาเมจ 2 เทิร์น และดาเมจ 30"},
 "ธีระวิศว์ พันธ์มีเชาว์":{n:"คอนเสิร์ตใหญ่",ic:"🎶",d:"ทั้งทีมฟื้น 40% และทุกคน Ult +30"}};
const trumpOf=p=>TRUMP[p.name]||{n:"สู้สุดใจ",ic:"🔥",d:"ดาเมจ 40 ทะลุโล่"};
function rgTrumpOK(t,F){const tr=trumpOf(F.p),mates=RB.R[t].filter(x=>x!==F);if(tr.need==='dead')return mates.some(x=>x.hp<=0);if(tr.need==='mate')return mates.some(x=>x.hp>0);return true}
function rgTrumpApply(a,name,mul=1){const A=F_(a),D=F_(1-a),out=[],team=RB.R[a],foes=RB.R[1-a],mates=team.filter(x=>x!==A),dead=mates.filter(x=>x.hp<=0),alive=team.filter(x=>x.hp>0);
  const hit=(b,o)=>out.push(rgHitF(a,b*mul,o||{}));const pct=x=>Math.max(0,x.hp)/fMax(x);const rev=(x,p)=>{x.hp=Math.max(1,Math.round(fMax(x)*p));x.st={};out.push(`${nm1(x.p.name)} กลับมา!`)};
  switch(name){
  case"ภารุจ ตั้งเทียนทอง":A.st.untouch=2;rgHeal(A,fMax(A)*.5);out.push('ดำน้ำหายไป 2 เทิร์น');break;
  case"ศิวัจน์ วัฒนะศรีพงษ์":if(dead[0])rev(dead[0],.5);alive.forEach(x=>rgHeal(x,fMax(x)*.2));out.push('ทั้งทีมฟื้น 20%');break;
  case"สิรภพ อัฒพันธ์":{const n=mates.find(x=>x.hp>0);if(n){n.hp=fMax(n);n.st={};n.ult=100;out.push(`${nm1(n.p.name)} พร้อมสู้เต็มร้อย`)}A.hp=0;out.push('สละตัวเอง');break}
  case"คุณานนท์ เริงทรง":A.st.blockN=(A.st.blockN||0)+1;A.mp=100;out.push('กันการโจมตีครั้งถัดไป · Mana เต็ม');break;
  case"ปวีร์ วิลาศชัยเจริญ":{const v=(pct(A)+pct(D))/2;A.hp=Math.max(1,Math.round(fMax(A)*v));D.hp=Math.max(1,Math.round(fMax(D)*v));out.push(`HP ทั้งสองฝั่งเป็น ${Math.round(v*100)}%`);break}
  case"ยศกร ชวรัตนานันท์":out.push(`เพื่อน ${alive.length} คนรุม!`);alive.forEach(()=>{if(D.hp>0)hit(15)});break;
  case"จุฑาภัทร ดวงจินดา":for(let k=0;k<5&&D.hp>0;k++)hit(10,{critSure:1});break;
  case"พีรณัฐ เดชสุทธาชีพ":hit(40,{pierce:1});if(D.hp>0&&!rgCCImm(D)){D.st.stun=2;out.push('ศัตรูมึน 2 เทิร์น')}break;
  case"พีรภาพ เข็มทอง":hit(Math.min(60,A.taken||0)+1,{pierce:1});break;
  case"ปณิกต์ เกียรติยุทธชาติ":team.forEach(x=>{x.cdH=0;x.cdS=[0,0];x.cdG=0;if(x.hp>0)rgAddM(x,50)});out.push('ทั้งทีมรีเซ็ตคูลดาวน์ · Mana +50');break;
  case"พรหมพิริยะ อัครเศรษฐโชติ":hit(20+(fMax(A)-A.hp),{pierce:1});break;
  case"กัญจน์ กลินวิทยา":if(rgR()<.5){const d=Math.round(D.hp/2);D.hp-=d;rgPop(1-a,'-'+d);out.push(`อารมณ์ดี! ศัตรูเสีย ${d}`)}else{const d=Math.round(fMax(A)*.3);A.hp=Math.max(1,A.hp-d);out.push(`อารมณ์เสีย… ตัวเองเสีย ${d}`)}break;
  case"ฐิรกร เณรยอด":dead.forEach(x=>rev(x,.25));break;
  case"โชติพัฒน์ ศยามพรรณราย":{const pa=pct(A),pd=pct(D);A.hp=Math.max(1,Math.round(fMax(A)*pd));D.hp=Math.max(1,Math.round(fMax(D)*pa));out.push('สลับ HP%!');break}
  case"ณดณ บุญบุตตะ":if(!rgCCImm(D)){D.st.stun=2;out.push('ศัตรูข้าม 2 เทิร์น')}alive.forEach(x=>x.st.buff=[.3,3]);out.push('ทั้งทีมดาเมจ +30%');break;
  case"พร้อม สุขกิจบำรุง":hit(50+rgSv(A,2)*3,{pierce:1});break;
  case"ภูมิพัฒน์ จิตการค้า":alive.forEach(x=>{['stun','conf','blind','bleed','poison','silence','vuln','weak'].forEach(k=>delete x.st[k]);rgHeal(x,fMax(x)*.3)});out.push('ทั้งทีมฟื้น 30% ล้างสถานะ');break;
  case"ภูมิ แสงทอง":mates.forEach(x=>{if(x.hp>0)x.ult=100});out.push('ตัวสำรองทุกคน Ult เต็ม');break;
  case"รุ่งรดิศ บุญพงษ์":for(let k=0;k<8&&D.hp>0;k++)hit(8);break;
  case"วิศเวศ ตรีวิกรม":{const u=rgFx(D.p).ul;out.push(`ใช้ "${u.n}" ของศัตรู!`);A.tmpMul=mul;out.push(...rgApply(a,u));A.tmpMul=1;break}
  case"อิทธิพัทธ์ ธีราวัฒนานนท์":A.st.blockN=(A.st.blockN||0)+3;out.push('กัน 3 ครั้งถัดไป');break;
  case"ภูดิศ แก้วภักดี":if(dead[0]){dead[0].hp=fMax(dead[0]);dead[0].st={};dead[0].ult=100;out.push(`${nm1(dead[0].p.name)} กลับมาเต็มร้อย!`)}A.hp=0;out.push('ส่งไม้ต่อแล้ว');break;
  case"หฤษฎ์ คงคาหลวง":D.st.selfHit=3;out.push('ศัตรูเชื่อสนิท จะตีตัวเอง 2 เทิร์น');break;
  case"กันตพิชญ์ ศุภนุกูลสมัย":foes.forEach(x=>{if(x.hp>0){x.hp=Math.max(x===D?0:1,x.hp-Math.round(25*mul))}});rgPop(1-a,'-'+Math.round(25*mul));out.push('ศัตรูทุกคนโดน 25');break;
  case"พชร เพชรโชติ":{const up=typeof p2UOn==='function'&&p2UOn();hit(up?70:40,{pierce:1});foes.forEach(x=>x.st.blind=[1,1]);if(up)alive.forEach(x=>x.st.shield=Math.max(x.st.shield||0,.5))}out.push('ทุกคนมืดสนิท');break;
  case"บูรพา อาชากุลวาณิช":for(let k=0;k<3&&D.hp>0;k++)hit(15);alive.forEach(x=>x.st.buff=[.2,3]);break;
  case"ภูชิสส์กานต์ ปานพรม":if(dead[0])rev(dead[0],1);break;
  case"ปรินทร์ นวลศิริ":A.hp=fMax(A);['stun','conf','blind','bleed','poison','silence','vuln','weak'].forEach(k=>delete A.st[k]);out.push('โหลดเซฟ! HP เต็ม');break;
  case"ภาสวุฒิ ณ นคร":hit(45,{critSure:1,pierce:1});break;
  case"สิริกร ปิติเจริญกุล":D.mp=0;D.ult=0;['buff','critB','shield','regen','immune','blockN','untouch'].forEach(k=>delete D.st[k]);D.stack=0;out.push('ฟอร์แมตศัตรูเกลี้ยง');break;
  case"ปาลินธน์ โชคจินดาชัย":if(rgR()<.5){if(RB.kind==='boss'){const d=Math.round(fMax(D)*.4);D.hp-=d;out.push(`ดวงพลิก! บอสเสีย ${d}`)}else{D.hp=0;out.push('ดวงพลิก! ศัตรู K.O.')}rgPop(1-a,'🎲','crit')}else{A.hp=1;out.push('ดวงเยินตามเคย… เหลือ 1 HP')}break;
  case"นันทวัชร์ บุญเฮง":if(!rgCCImm(D))D.st.silence=3;D.mp=0;out.push('ศัตรูใบ้ 3 เทิร์น · Mana 0');break;
  case"ศตายุ ไพรจรุงสิทธิ์":{let p=.5;if(RB.mode==='rogue'&&a===0){p=Math.min(1,RS.coins/100);out.push(`จ่าย ${RS.coins} เหรียญ`);RS.coins=0}alive.forEach(x=>rgHeal(x,fMax(x)*p));out.push(`ทั้งทีมฟื้น ${Math.round(p*100)}%`);break}
  case"บุญกัญจน์ อร่ามรุ่งโรจน์":case"ปัณณธร ยุคันตพรพงษ์":{const pool=Object.keys(TRUMP).filter(k=>!['บุญกัญจน์ อร่ามรุ่งโรจน์','ปัณณธร ยุคันตพรพงษ์','สิรภพ อัฒพันธ์','ภูดิศ แก้วภักดี','กิตติธาดา โสมรรค','ฐิรกร เณรยอด','ภูชิสส์กานต์ ปานพรม','ภูมิ แสงทอง'].includes(k));const k=rgPick(pool);out.push(`สุ่มได้ ${TRUMP[k].ic} ${TRUMP[k].n}!`);out.push(...rgTrumpApply(a,k,name.startsWith('ปัณณธร')?1.5:1));break}
  case"ปณิธิ โกวานิชย์":foes.forEach(x=>{if(x.hp>0&&!x.st.immune)x.st.poison=[3,Math.round(8*mul)]});out.push('ศัตรูทุกคนเหม็นหนัก');break;
  case"นที ศรีหิรัญพัลลภ":if(!rgCCImm(D)){D.st.stun=3;out.push('ศัตรูหัวเราะจนมึน 3 เทิร์น')}else out.push('ศัตรูไม่ขำ');break;
  case"ณัฐพล อุทรักษ์":if(!rgCCImm(D)&&!rgFx(D.p).pa.noConf)D.st.conf=3;rgAddM(D,-50);out.push('ศัตรูงง 3 เทิร์น · Mana −50');break;
  case"กิตติธาดา โสมรรค":hit(A.hp*2,{pierce:1});A.hp=0;out.push('บุกเดี่ยวจนหมดแรง');break;
  case"ดุลยวัต เสรีวัฒนา":team.forEach(x=>{if(x.hp>0)x.tmp[0]+=1;x.cdH=0;x.cdS=[0,0];x.cdG=0});out.push('ทั้งทีม Academic +1 · รีเซ็ตคูลดาวน์');break;
  case"ศุภกฤต เนียมน้อม":A.hp=fMax(A);A.st.immune=3;out.push('HP เต็ม · กันมึน 3 เทิร์น');break;
  case"สมิทธิ์ ปทุมสูติ":if(rgR()<.5){A.ult=100;A.st.buff=[.5,3];out.push('💕 พี่กิ๊ฟตอบรับ! Ult เต็ม ดาเมจ +50%')}else{A.st.stun=1;out.push('💔 อกหัก… มึน 1 เทิร์น')}break;
  case"ทศธรรมรังสี รัตนเสถียร":A.st.untouch=2;hit(30);break;
  case"ธิติพงศ์ เสถียรสัมฤทธิ์":hit(30+rgSv(A,1)*6);break;
  case"สรวิชญ์ เอื้อสุกิจวัฒนา":hit(35+rgSv(A,0)*5,{critSure:1});break;
  case"รัญชน์ เทวาขลาอังกูร":foes.forEach(x=>{if(x.hp>0&&!x.st.immune)x.st.blind=[2,.6]});out.push("📸 แชะ! ทุกคนตาพร่า");hit(30);break;
  case"ขจรศักดิ์ ดาวเรือง":hit(40,{pierce:1});A.st.untouch=1;out.push("💤 หลับหนีปัญหา ไม่รับดาเมจ 1 เทิร์น");break;
  case"ธีระวิศว์ พันธ์มีเชาว์":alive.forEach(x=>{rgHeal(x,fMax(x)*.4);rgAddU(x,30)});out.push('ทั้งทีมฟื้น 40% · Ult +30');break;
  case"อัศวินทมิฬ พชร":hit(30+rgSv(A,2)*7,{pierce:1});if(D.hp>0&&!rgCCImm(D)){D.st.silence=2;out.push('ศัตรูใบ้ 2 เทิร์น')}A.st.untouch=1;out.push('🖤 ราตรีปกคลุม ไม่รับดาเมจ 1 เทิร์น');break;
  case"ชาวนา พชร":for(let k=0;k<3&&D.hp>0;k++)hit(16);alive.forEach(x=>x.st.regen=[3,6]);out.push('🌾 ทั้งทีมฟื้น 6 HP/เทิร์น 3 เทิร์น');break;
  case"สายลับ กันตพิชญ์":if(D.hp>0&&pct(D)<.4){D.hp=0;rgPop(1-a,'🎯 007','crit');out.push(`${nm1(D.p.name)} ถูกเก็บเงียบ!`)}else hit(45,{critSure:1});break;
  case"จอห์นนี่ เรือ":{const r=Math.floor(rgR()*6);if(r===0){alive.forEach(x=>rgHeal(x,fMax(x)*.3));out.push('🩺 หมอ: ทั้งทีมฟื้น 30%')}else if(r===1){out.push('🚀 นักบินอวกาศ: อุกกาบาต!');hit(55,{pierce:1})}else if(r===2){out.push('🎮 เกมเมอร์: คอมโบ!');for(let k=0;k<5&&D.hp>0;k++)hit(9,{critSure:1})}else if(r===3){A.st.shield=Math.max(A.st.shield||0,.8);rgHeal(A,fMax(A)*.2);out.push('💼 นักธุรกิจ: ซื้อโล่ 80% · ฟื้น 20%')}else if(r===4){A.st.untouch=2;A.st.critNext=1;out.push('🎭 นักแสดง: แกล้งตาย ไม่รับดาเมจ 2 เทิร์น · ครั้งหน้าคริ')}else{if(D.hp>0&&!rgCCImm(D)){D.st.silence=2;D.st.stun=1}out.push('📚 ครู: ศัตรูหลับในคาบ มึน 1 · ใบ้ 2 เทิร์น');hit(20)}break}
  case"บูตัวจริง":hit(20+rgSv(A,1)*5);if(D.hp>0&&!rgCCImm(D)){D.st.stun=1;out.push('😲 OMG!!! ศัตรูตกใจจนมึน')}A.st.dodgeNext=1;break;
  case"The special 21 ภารุจ":out.push('🌌 TRISONOMY: ลากศัตรูเข้าโดเมน');if(D.hp>0&&!rgCCImm(D))D.st.silence=2;D.st.vuln=[.3,3];hit(35,{pierce:1});break;
  case"LGTV ปาลิน":{const h0=D.hp;for(let k=0;k<3&&D.hp>0;k++)hit(18);if(D.hp>0&&!D.st.immune)D.st.blind=[2,.5];const h=rgHeal(A,Math.max(0,h0-Math.max(0,D.hp))*.4);out.push(`🌹 ศัตรูเคลิ้ม 2 เทิร์น · ดูดพลัง ${h}`);break}
  case"#51":{const tn=D.p.name;out.push(`🎭 สวมหน้า ${nm1(tn)}…`);if(tn!==hxId()&&tn!=="#51")out.push(...rgTrumpApply(a,TRUMP[tn]?tn:'__',mul));else hit(40,{pierce:1});break}
  case"ปาลิน X ภูมิพัฒน์":{hit(30+(A.p.s[0]||3)*4);if(D.hp>0&&!rgCCImm(D))D.st.conf=2;const pl=team.find(x=>x!==A&&x.hp>0&&/ปาลิน/.test(x.p.name));if(pl){pl.ult=100;out.push('😈 คู่ใจเกเร! ปาลินรับมุก Ult เต็ม')}else out.push('😈 แกล้งจนศัตรูงง 2 เทิร์น');break}
  default:hit(40,{pierce:1});}
  return out}

function rgAllyHeal(x){const v=rgFx(x.p).qk.allyHeal;return v===undefined?1:v}
function rgAura(side,key,inv){let v=key==='dmg'?0:1;if(!RB)return v;RB.R[side].forEach(x=>{const a=rgFx(x.p).pa.aura;if(x.hp>0&&a&&a[key]!==undefined)v=key==='dmg'?v+a[key]:v*(inv?1-a[key]:a[key])});return v}
const rgRarDmg=F=>F.r===3?.1:F.r===2?.05:0;
function rgSecretPool(r){return SECRET.filter(p=>p.rar===r&&(!p.codeOnly||secUnlocked().includes(p.name))&&!RS.team.some(m=>m.i===p.i))}
function rgOrigPool(){return PEOPLE.filter(p=>!RS.team.some(m=>m.i===p.i))}
function rgCardHtml(p,r){const f=rgFx(p),gl=f.pa.glitch,s=gl?null:rgBal(p,RAR_T[r]),n=p.notes||{};return `<div class="rg-sec r${r}"><img src="${p.img}" alt="" class="${gl?'glitch':''}"><div><span class="rar r${r}">${RAR[r]}</span> ${roleTag(p)}<b class="${gl?'glitch-t':''}">${esc(p.name)}</b>
  <div class="rg-st">${LABELS.map((l,i)=>`<span>${l.slice(0,3)} <b>${gl?'?':s[i].toFixed(1)}</b></span>`).join('')}</div>
  ${n.pros&&n.pros.length?`<small class="pc">👍 ${n.pros.map(esc).join(' · ')}</small>`:''}${n.cons&&n.cons.length?`<small class="pc">👎 ${n.cons.map(esc).join(' · ')}</small>`:''}
  <small>${ROLES[roleOf(p)].ic} ${ROLES[roleOf(p)].n}: ${ROLES[roleOf(p)].d}</small><small>🔷 ${esc(f.pa.n)}: ${esc(f.pa.d)}</small><small>⚡ ${esc(f.ul.n)}: ${esc(f.ul.d)}</small>${hvOf(p)?`<small>${hvOf(p).ic} ${esc(hvOf(p).n)}: ${esc(hvOf(p).d)}</small>`:''}<small>🃏 ${esc(trumpOf(p).n)}: ${esc(trumpOf(p).d)}</small>${f.qk&&f.qk.n&&f.qk.n!=='—'?`<small>⚠️ ${esc(f.qk.n)}: ${esc(f.qk.d)}</small>`:''}</div></div>`}
/* offer a character: join / replace someone / decline */
async function rgOffer(p,r,title,hp=1){
  if(!p)return 'ไม่มีใครมา';
  if(p.secret){try{const u=secUnlocked();if(!u.includes(p.name)){u.push(p.name);secSave(u)}}catch(e){}}
  rgScreen(`${rgHead()}<p class="rg-t">${title}</p>${rgCardHtml(p,r)}
   <div class="rg-opts">${RS.team.length<5?`<button class="ar-btn pri" data-v="oj">รับเข้าทีม (${RS.team.length}/5)</button>`:`<button class="ar-btn pri" data-v="os">ทีมเต็ม: เลือกคนที่จะสลับออก</button>`}<button class="ar-btn" data-v="on" style="justify-content:center">ไม่รับ</button></div>`);
  const v=await rgWait('[data-v]');
  if(v==="on")return `${nm1(p.name)} เดินจากไป`;
  if(v==="os"){const out=await rgPickMember(`สลับใครออกเพื่อรับ ${nm1(p.name)}? (ไอเทมกลับเข้ากระเป๋า)`);if(!out)return `${nm1(p.name)} เดินจากไป`;RS.stash.push(...out.items);RS.team.splice(RS.team.indexOf(out),1)}
  RS.team.push(rgMember(p.i,hp,r));return `${RAR_IC[r]} ${p.name} เข้าทีม!`}
/* shop recruits: random rarity by layer, may be a better copy of a teammate, may come with items */
function rgShopRecs(){const L=RS.layer,out=[];
  const rollR=()=>{const x=rgR();return L===1?(x<.75?1:2):L===2?(x<.15?1:x<.8?2:3):(x<.35?2:3)};
  const mk=(p,r,up)=>{const items=[];const n=rgR()<.4?(rgR()<.3?2:1):0;for(let k=0;k<n;k++)items.push(rgRandItem(Math.min(3,L)));
    const price=[0,80,120,170][r]+items.reduce((a,id)=>a+Math.round(RG_PRICE.it[RG_IT[id].t]*.7),0)-(up?20:0);return {p,r,up,items,price}};
  const ups=RS.team.filter(m=>!m.p.secret&&(m.r||1)<3);
  if(ups.length&&rgR()<.45){const m=rgPick(ups),r=Math.min(3,Math.max((m.r||1)+1,rollR()));out.push(mk(m.p,r,m))}
  const pool=rgShuf(rgOrigPool());while(out.length<2&&pool.length)out.push(mk(pool.shift(),rollR(),null));
  return out}
async function rgTakeRec(o){
  if(o.up){const m=o.up,pct=m.dead?0:m.hp/rgMaxHp(m);m.r=o.r;m.s=rgBal(m.p,RAR_T[m.r]);if(!m.dead)m.hp=Math.max(1,Math.round(rgMaxHp(m)*pct));
    o.items.forEach(id=>{if(m.items.length<3)m.items.push(id);else RS.stash.push(id)});
    await rgInfo('⬆️ ได้ร่างที่ดีกว่า!',`${esc(m.p.name)} กลายเป็น ${RAR[m.r]} · ค่าพลังรวม ${RAR_T[m.r]}${o.items.length?'<br>ไอเทมที่ติดมาใส่ให้แล้ว (เกินเก็บเข้ากระเป๋า)':''}`);return}
  const m=rgMember(o.p.i,1,o.r);o.items.forEach(id=>{if(m.items.length<3){m.items.push(id);if(id==='mama')m.hp+=15}else RS.stash.push(id)});RS.team.push(m)}
function rgCharGacha(){const o=[[.6,.33],[.45,.42],[.3,.5]][rgShop()-1],x=rgR();
  if(x<o[0])return {p:rgPick(rgOrigPool()),r:Math.min(2,RS.layer)};
  if(x<o[0]+o[1]){const pl=rgSecretPool(2);if(pl.length)return {p:rgPick(pl),r:2}}
  const pl=rgSecretPool(3);if(pl.length)return {p:rgPick(pl),r:3};
  const pl2=rgSecretPool(2);return pl2.length?{p:rgPick(pl2),r:2}:{p:rgPick(rgOrigPool()),r:2}}
async function rgPromote(price){
  const maxR=RS.layer>=2?3:2;
  const m=await rgPickMember(`🎖️ เลื่อนขั้น: เลือกคน (ชั้นนี้สูงสุด ${RAR[maxR]})`,m=>(m.r||1)<maxR,'ยกเลิก',m=>`${RAR[m.r||1]} → ${RAR[(m.r||1)+1]} · 🪙${price((m.r||1)===1?90:140)}`);
  if(!m)return false;const c=price((m.r||1)===1?90:140);if(RS.coins<c){await rgInfo('🎖️ เลื่อนขั้น','เงินไม่พอ');return false}
  RS.coins-=c;const pct=m.dead?0:m.hp/rgMaxHp(m);m.r=(m.r||1)+1;m.s=rgBal(m.p,RAR_T[m.r]);if(!m.dead)m.hp=Math.max(1,Math.round(rgMaxHp(m)*pct));
  await rgInfo('🎖️ เลื่อนขั้นสำเร็จ',`${esc(m.p.name)} เป็น ${RAR[m.r]} แล้ว! ค่าพลังรวม ${RAR_T[m.r]}`);return true}

/* ================= AUTO BATTLE (auto-chess) ================= */
let AC=null;
const AC_ROUNDS=20,AC_XP=[0,2,4,6,10,999],AC_ODDS=[null,[100,0,0,0,0],[70,30,0,0,0],[50,35,15,0,0],[35,35,25,5,0],[20,30,30,15,5]];
const AC_TC=['','#9ca3af','#4ade80','#38bdf8','#c084fc','#facc15'];
let AC_RANK=null;
function acTier(p){if(p.secret)return [0,3,4,5][p.rar];if(!AC_RANK){AC_RANK={};PEOPLE.slice().sort((a,b)=>a.ov-b.ov).forEach((q,k)=>{AC_RANK[q.i]=k<5?1:k<10?2:k<15?3:k<20?4:5})}return AC_RANK[p.i]}
function acPool(){return PEOPLE.concat(SECRET.filter(p=>secUnlocked().includes(p.name)))}
function acTraits(p){const t=[ROLES[roleOf(p)].n];if(p.cat==='ง'||p.cat==='จ')t.push(p.cat);const pr=((p.notes&&p.notes.pros)||[]).join(' '),co=((p.notes&&p.notes.cons)||[]).join(' ');
  if(/เรียน|หัวดี|หัวกะทิ|เก่งจัด|เก่ง/.test(pr))t.push('เรียนเก่ง');if(/ขยัน|ทำงาน/.test(pr))t.push('ขยัน');if(/คุย|เป็นกันเอง|ตลก|เพื่อน/.test(pr))t.push('คุยง่าย');
  if(/ทหาร|นตท|เคนโป|ว่ายน้ำ|บอล|วอลเลย์|อดทน|กล้า/.test(pr))t.push('สายลุย');if(/ติดเมีย|ติดแฟน|ติดผู้หญิง|พี่กิ๊ฟ|คอลเมีย/.test(co))t.push('ติดแฟน');return t}
const AC_SYN={
 'ง':{ic:'🪖',th:[2,4,6],d:L=>`Military +${.5*L} · รับดาเมจ −${5*L}%`},
 'จ':{ic:'📘',th:[2,4,6],d:L=>`Academic +${.5*L} · คริติคอล +${6*L}%`},
 'เรียนเก่ง':{ic:'🎓',th:[2,4],d:L=>`ทั้งทีมดาเมจ +${12*L}%`},
 'ขยัน':{ic:'⚙️',th:[2,4],d:L=>`ชาร์จ Ult เร็วขึ้น ${25*L}%`},
 'คุยง่าย':{ic:'💬',th:[2,4],d:L=>`ทั้งทีมฟื้น HP ${2*L}/เทิร์น`},
 'สายลุย':{ic:'💪',th:[2,4],d:L=>`เริ่มไฟต์มีโล่ ${Math.min(100,50*L)}% และ Mana +${15*L}`},
 'ติดแฟน':{ic:'💘',th:[2,3],d:L=>`คนติดแฟนเริ่มไฟต์ Ult +${30*L}`},
 'แทงก์':{ic:'🛡️',th:[2,4],d:L=>`ทั้งทีมรับดาเมจ −${6*L}%`},
 'ฮีลเลอร์':{ic:'💚',th:[2,4],d:L=>`ทั้งทีมฮีลแรงขึ้น ${20*L}%`},
 'บัฟเฟอร์':{ic:'📈',th:[2,4],d:L=>`เริ่มไฟต์ทั้งทีมดาเมจ +${10*L}% 3 เทิร์น`},
 'เบอร์เซิร์กเกอร์':{ic:'🪓',th:[2,4],d:L=>`เลือดต่ำกว่าครึ่ง ดาเมจ +${10*L}% · ดูดเลือด ${8*L}%`},
 'สายดาเมจ':{ic:'⚔️',th:[2,4],d:L=>`ทั้งทีมดาเมจ +${8*L}%`},
 'สายป่วน':{ic:'🌀',th:[2,4],d:L=>`เริ่มไฟต์ศัตรูทุกคน Mana −${15*L}`}};
function acUTraits(u){const t=new Set(acTraits(RGP[u.i]));if(u.badge)t.add(u.badge);return [...t]}
function acSynOf(units,plus){const c={};if(plus)c[plus]=1;const m={};units.forEach(u=>{(m[u.i]=m[u.i]||new Set());acUTraits(u).forEach(t=>m[u.i].add(t))});Object.values(m).forEach(st=>st.forEach(t=>c[t]=(c[t]||0)+1));
  return Object.keys(c).map(k=>{const th=AC_SYN[k].th;let L=0;th.forEach((v,j)=>{if(c[k]>=v)L=j+1});return {k,n:c[k],L,next:th.find(v=>v>c[k])||th[th.length-1]}}).sort((a,b)=>b.L-a.L||b.n-a.n)}
function acHas(k){return AC&&AC.aug&&AC.aug.includes(k)}
function acSlots(){const b=acHas('bigclass')?1:0;return Math.min(6+b,AC.lvl+1+b)}
function acBenchMax(){return acHas('bigclass')?8:6}
function acPrice(o){return acTier(RGP[o.i])*(o.star>1?2:1)+(o.item?2:0)}
function acUid(){return 'u'+Math.random().toString(36).slice(2,8)}
function acRollShop(){const o=AC_ODDS[AC.lvl],pool=acPool();AC.shop=[0,1,2,3,4].map(()=>{let x=Math.random()*100,t=1;for(let k=0;k<5;k++){if(x<o[k]){t=k+1;break}x-=o[k]}
  let c=pool.filter(p=>acTier(p)===t);if(acHas('secretx2'))c=c.concat(c.filter(p=>p.secret));if(AC.fundTrait&&Math.random()<.3){const f=c.filter(p=>acTraits(p).includes(AC.fundTrait));if(f.length)c=f}for(let d=1;!c.length&&d<5;d++)c=pool.filter(p=>Math.abs(acTier(p)-t)===d);const pk=rgPick(c);
  const star=(acHas('star2shop')&&Math.random()<.25)||(AC.env==='secondhand'&&Math.random()<.15)?2:1;return {i:pk.i,star,item:AC.env==='bigbag'&&Math.random()<.25?rgRandItem(Math.min(3,1+Math.floor(AC.round/7))):null}})}
const AC_ENV={
 boxes:{n:'📦 ตุนเสบียง',d:'เริ่มด้วยไอเทมสุ่ม 2 ชิ้น'},
 fund:{n:'🎓 ทุนชมรม',d:'เลือก 1 ซินเนอร์จี: เริ่มด้วยเพื่อนสายนั้น 1 คน และร้านมีสายนั้นบ่อยขึ้น'},
 badge:{n:'🏅 บัตรเชิญชมรม',d:'ได้ตราซินเนอร์จี 1 อัน ติดให้ใครก็ได้ ให้นับเป็นสายนั้นเพิ่ม'},
 golden:{n:'🌈 ยุคทอง',d:'เลือกพรทุกครั้งเป็นระดับ 🥇 Gold ทั้งหมด'},
 silver:{n:'🥈 ยุคเงิน',d:'เลือกพรทุกครั้งเป็น 🥈 Silver แต่ศัตรูไม่เก่งขึ้นจากการเลือก'},
 secondhand:{n:'🛍️ ตลาดมือสอง',d:'ร้านมีโอกาสขายตัว ★2 (ราคา ×2)'},
 insurance:{n:'🧾 ประกันอุบัติเหตุ',d:'หลังบอสทุกครั้ง ได้แวะร้านป้าอรเพิ่ม'},
 bigbag:{n:'🎒 กระเป๋าใหญ่',d:'เพื่อนในร้านบางคนมาพร้อมไอเทม (ราคา +2)'}};
async function acStart(){AC={round:1,hp:100,coins:8,lvl:1,xp:0,field:[],bench:[],shop:[],stash:[],streak:0,sel:null,lock:false,aug:[],synPlus:null,freeRollUsed:false,diff:0,badges:[],env:null,fundTrait:null};
  arRound.textContent='🧩 Auto Battle';
  {const mx=hardMax('auto');if(mx>0){const k=await acChoose('🎓 ระดับความยาก',`ชนะครบ 20 รอบเพื่อปลดล็อกระดับถัดไป`,[0,1,2,3,4,5].slice(0,mx+1).map(l=>({l:`ระดับ ${l+1} · ${l?HARD.auto.slice(0,l).join(' · '):'ปกติ'}`})));AC.hard=k}else AC.hard=0}
  if(AC.hard>=2)AC.coins=Math.max(0,AC.coins-3);if(AC.hard>=4)AC.hp=80;
  const ch=rgShuf(Object.keys(AC_ENV)).slice(0,3);
  const k=await acChoose('🌍 เลือกสภาพแวดล้อม','กฎพิเศษที่มีผลตลอดรันนี้',ch.map(id=>({l:`${AC_ENV[id].n} · ${AC_ENV[id].d}`})));AC.env=ch[k];
  const keys=Object.keys(AC_SYN);
  if(AC.env==='boxes'){AC.stash.push(rgRandItem(2),rgRandItem(2))}
  if(AC.env==='fund'){const j=await acChoose('🎓 ทุนชมรม','เลือกสายที่จะได้ทุน',keys.map(x=>({l:`${AC_SYN[x].ic} ${x} · ${AC_SYN[x].d(1)}`})));AC.fundTrait=keys[j];
    const c=PEOPLE.filter(p=>acTraits(p).includes(AC.fundTrait)&&acTier(p)<=2);const p=rgPick(c.length?c:PEOPLE.filter(p=>acTraits(p).includes(AC.fundTrait)));if(p)AC.bench.push({id:acUid(),i:p.i,star:1,items:[]})}
  if(AC.env==='badge'){const j=await acChoose('🏅 บัตรเชิญชมรม','เลือกตราที่จะได้ (ติดให้ใครก็ได้ในหน้าเตรียมตัว)',keys.map(x=>({l:`${AC_SYN[x].ic} ตรา${x}`})));AC.badges.push(keys[j])}
  acRollShop();acPrep()}
function acBest(){try{return +localStorage.getItem('acBest')||0}catch(e){return 0}}
function acAll(){return AC.field.concat(AC.bench)}
function acMerge(){for(let changed=true;changed;){changed=false;const g={};acAll().forEach(u=>{const k=u.i+'_'+u.star;(g[k]=g[k]||[]).push(u)});
  for(const k in g){if(g[k].length>=2&&g[k][0].star<4){const [a,b]=g[k];a.star++;[b].forEach(x=>{x.items.forEach(id=>{if(a.items.length<3)a.items.push(id);else AC.stash.push(id)});AC.field=AC.field.filter(y=>y!==x);AC.bench=AC.bench.filter(y=>y!==x)});
    AC.toast=`⭐ ${nm1(RGP[a.i].name)} อัปเป็น ★${a.star}!`;changed=true;break}}}}
function acSellVal(u){return acTier(RGP[u.i])*Math.pow(2,u.star-1)}
const AC_STAR=['','ค่าพลังปกติ','ค่าพลัง +0.4 · HP +20 · ดาเมจ +10%','ค่าพลัง +0.8 · HP +40 · ดาเมจ +20% · คูลดาวน์สกิล −1 · สกิลใช้ Mana −5','ค่าพลัง +1.2 · HP +60 · ดาเมจ +30% · คูลดาวน์ −1 · Mana −5 · เริ่มไฟต์ Ult +50 · อัลติแรงขึ้น 30%'];
function acStarPerks(F){const n=(F.star||1)-1;if(!n)return;F.acDmg=(F.acDmg||0)+.1*n;if(n>=2){F.acCd=1;F.acMpDown=5}if(n>=3)rgAddU(F,50)}
function acMember(u,enemy,hpMul){const m=cbMember(u.i);m.s=m.s.map(v=>Math.min(5.5,v+(u.star-1)*.4));m.hpBonus=(u.star-1)*20;m.items=(u.items||[]).slice();
  if(enemy){m.enemy=true;m.max=Math.round(rgMaxHp(m)*hpMul);m.hp=m.max}else m.hp=rgMaxHp(m);m.star=u.star;return m}
/* ---------- prep screen ---------- */
function acTile(u,where,k){const p=RGP[u.i],sel=AC.sel&&AC.sel.u===u;return `<button class="ac-u ${sel?'sel':''}" data-a="u${where}${k}" style="--tc:${AC_TC[acTier(p)]}"><img src="${p.img}" alt=""><span class="st">${'★'.repeat(u.star)}</span>${u.items.length||u.badge?`<span class="it">${u.badge?'🏅':''}${u.items.map(id=>RG_IT[id].ic).join('')}</span>`:''}<em>${esc(pkN(p))}</em></button>`}
function acPrep(){if(AC&&!AC.over)svPut('auto',AC);arRound.textContent=`🧩 รอบ ${AC.round}/${AC_ROUNDS}`;RB=null;
  const syn=acSynOf(AC.field,AC.synPlus),need=AC_XP[AC.lvl],boss=AC.round%5===0,o=AC_ODDS[AC.lvl];
  const sel=AC.sel,su=sel&&sel.u,sp=su&&RGP[su.i];
  arBody.innerHTML=`<div class="ar-wrap ac">
   <div class="rg-head"><span>🧩 รอบ ${AC.round}/${AC_ROUNDS}${boss?' 👑':''}</span><span>❤️ ${AC.hp}</span><span>🪙 ${AC.coins}</span><span>Lv.${AC.lvl} ${AC.lvl<5?`(${AC.xp}/${need})`:'MAX'}</span></div>
   <div class="ac-syn">${AC.env?`<span class="ac-s env" title="${esc(AC_ENV[AC.env].d)}">${AC_ENV[AC.env].n}</span>`:''}${AC.diff?`<span class="ac-s warn">⚠️ ศัตรู +${AC.diff}</span>`:''}${AC.aug.map(k=>`<span class="ac-s on" title="${esc(AC_AUG[k].d)}">${AC_AUG[k].n}</span>`).join('')}${AC.badges.map(b=>`<span class="ac-s">🏅 ตรา${b}</span>`).join('')}</div><div class="ac-syn">${syn.length?syn.map(x=>`<span class="ac-s ${x.L?'on':''}" title="${esc(AC_SYN[x.k].d(Math.max(1,x.L)))}">${AC_SYN[x.k].ic} ${x.k} <b>${x.n}/${x.next}</b></span>`).join(''):'<small>ลงสนามเพื่อเปิดซินเนอร์จี</small>'}</div>
   <p class="ac-h">⚔️ ในสนาม (${AC.field.length}/${acSlots()}) <small>ลำดับซ้าย→ขวา = ลำดับลงสู้</small></p>
   <div class="ac-row">${AC.field.map((u,k)=>acTile(u,'f',k)).join('')}${Array.from({length:acSlots()-AC.field.length},()=>'<span class="ac-u empty"></span>').join('')}</div>
   <p class="ac-h">🪑 ตัวสำรอง (${AC.bench.length}/${acBenchMax()})</p>
   <div class="ac-row">${AC.bench.map((u,k)=>acTile(u,'b',k)).join('')}${Array.from({length:acBenchMax()-AC.bench.length},()=>'<span class="ac-u empty sm"></span>').join('')}</div>
   ${su?`<div class="ac-sel"><b>${'★'.repeat(su.star)} ${esc(sp.name)}</b><small>${acUTraits(su).map(t=>AC_SYN[t].ic+' '+t+(t===su.badge?' (ตรา)':'')).join(' · ')||'—'}</small><small>⚡ ${esc(rgFx(sp).ul.n)} · 🔷 ${esc(rgFx(sp).pa.n)}</small><small>${'★'.repeat(su.star)}: ${AC_STAR[su.star]}${su.star<4?` · ต้องการอีก 1 ตัว ★${su.star} เพื่ออัป`:' (สูงสุด)'}</small>
     <div class="ac-btns">${sel.w==='b'?`<button data-a="tofield" ${AC.field.length>=acSlots()?'disabled':''}>⬆️ ลงสนาม</button>`:`<button data-a="tobench" ${AC.bench.length>=acBenchMax()?'disabled':''}>⬇️ ไปพัก</button><button data-a="left" ${sel.k===0?'disabled':''}>◀ ขึ้นก่อน</button>`}
     ${AC.stash.length?`<button data-a="equip" ${su.items.length>=3?'disabled':''}>🎒 ใส่ไอเทม</button>`:''}${AC.badges.length&&!su.badge?`<button data-a="badge">🏅 ติดตรา</button>`:''}<button data-a="sell">💰 ขาย +${acSellVal(su)}</button><button data-a="unsel">✕</button></div></div>`:''}
   ${AC.stash.length?`<p class="ac-h">🎒 ไอเทมในกระเป๋า <small>เลือกตัวละครแล้วกดใส่ไอเทม</small></p><div class="rg-its">${AC.stash.map(id=>`<span class="rg-it t${RG_IT[id].t}" title="${esc(RG_IT[id].d)}">${RG_IT[id].ic} ${esc(RG_IT[id].n)}<small>${esc(RG_IT[id].d)}</small></span>`).join('')}</div>`:''}
   <p class="ac-h">🏪 ร้าน <small class="ac-odds">${o.map((v,k)=>v?`<i style="color:${AC_TC[k+1]}">■${v}%</i>`:'').join(' ')}</small></p>
   <div class="ac-shop">${AC.shop.map((o,k)=>{if(o===null)return '<span class="ac-c empty"></span>';const i=o.i,p=RGP[i],t=acPrice(o),own=acAll().filter(u=>u.i===i&&u.star===o.star).length;return `<button class="ac-c ${o.star>1?'s2':''}" data-a="buy${k}" style="--tc:${AC_TC[acTier(p)]}" ${AC.coins<t||AC.bench.length>=acBenchMax()&&AC.field.length>=acSlots()?'disabled':''}><img src="${p.img}" alt="">${o.star>1?'<span class="st">★★</span>':''}${o.item?`<span class="bi">${RG_IT[o.item].ic}</span>`:''}${own?`<span class="own">${own}/2</span>`:''}<b>${esc(pkN(p))}</b><small>${acTraits(p).map(x=>AC_SYN[x].ic).join('')}</small><em>🪙${t}</em></button>`}).join('')}</div>
   <div class="ac-btns main"><button data-a="roll" ${AC.coins<acRollCost()?'disabled':''}>🔄 รีเฟรช 🪙${acRollCost()}</button><button data-a="xp" ${AC.coins<(acHas('xpfast')?3:4)||AC.lvl>=5?'disabled':''}>📈 XP +4 🪙${acHas('xpfast')?3:4}</button><button data-a="lock" class="${AC.lock?'on':''}">${AC.lock?'🔒':'🔓'}</button></div>
   ${AC.toast?`<p class="ac-toast">${esc(AC.toast)}</p>`:''}
   <button class="ar-btn pri" data-a="fight" ${AC.field.length?'':'disabled'} style="justify-content:center">⚔️ เริ่มรอบ ${AC.round}${boss?' · 👑 บอส':''}</button>
   <details class="pn-old"><summary>ซินเนอร์จีทั้งหมด</summary>${Object.keys(AC_SYN).map(k=>`<p class="pn-ol">${AC_SYN[k].ic} <b>${k}</b> (${AC_SYN[k].th.join('/')}): ${esc(AC_SYN[k].d(1))} → ${esc(AC_SYN[k].d(AC_SYN[k].th.length))}</p>`).join('')}</details>
  </div>`;
  AC.toast='';
  arBody.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>acDo(b.dataset.a));
}
async function acDo(a){const sel=AC.sel;
  if(a[0]==='u'){const w=a[1],k=+a.slice(2),arr=w==='f'?AC.field:AC.bench,u=arr[k];AC.sel=sel&&sel.u===u?null:{u,w,k};return acPrep()}
  if(a.startsWith('buy')){const k=+a.slice(3),o=AC.shop[k],t=acPrice(o);if(AC.coins<t)return;let st0=o.star;const tt=acTier(RGP[o.i]);if(AC.nextStar&&AC.nextStar.includes(tt)){st0=Math.max(2,st0);AC.nextStar=AC.nextStar.filter(x=>x!==tt);AC.toast=`⏭️ ตัวต่อไปได้ดาว: ได้ ★${st0}!`}const u={id:acUid(),i:o.i,star:st0,items:o.item?[o.item]:[]};
    if(AC.bench.length<acBenchMax())AC.bench.push(u);else if(AC.field.length<acSlots())AC.field.push(u);else return;AC.coins-=t;AC.shop[k]=null;acMerge();AC.sel=null;return acPrep()}
  if(a==='roll'){const c=acRollCost();if(AC.coins<c)return;AC.coins-=c;if(!c)AC.freeRollUsed=true;acRollShop();return acPrep()}
  if(a==='xp'){const c=acHas('xpfast')?3:4;if(AC.coins<c||AC.lvl>=5)return;AC.coins-=c;acGainXp(4);return acPrep()}
  if(a==='lock'){AC.lock=!AC.lock;return acPrep()}
  if(a==='unsel'){AC.sel=null;return acPrep()}
  if(a==='tofield'&&sel){if(AC.field.length>=acSlots())return;AC.bench.splice(AC.bench.indexOf(sel.u),1);AC.field.push(sel.u);AC.sel=null;return acPrep()}
  if(a==='tobench'&&sel){if(AC.bench.length>=acBenchMax())return;AC.field.splice(AC.field.indexOf(sel.u),1);AC.bench.push(sel.u);AC.sel=null;return acPrep()}
  if(a==='left'&&sel){const k=AC.field.indexOf(sel.u);if(k>0){[AC.field[k-1],AC.field[k]]=[AC.field[k],AC.field[k-1]];AC.sel={u:sel.u,w:'f',k:k-1}}return acPrep()}
  if(a==='sell'&&sel){AC.coins+=acSellVal(sel.u);AC.stash.push(...sel.u.items);AC.field=AC.field.filter(x=>x!==sel.u);AC.bench=AC.bench.filter(x=>x!==sel.u);AC.sel=null;return acPrep()}
  if(a==='equip'&&sel){const id=await acPickItem();if(id!==null&&sel.u.items.length<3){AC.stash.splice(AC.stash.indexOf(id),1);sel.u.items.push(id)}return acPrep()}
  if(a==='badge'&&sel){const j=await acChoose('🏅 ติดตรา',`ให้ ${esc(nm1(RGP[sel.u.i].name))} นับเป็นสายไหน?`,AC.badges.map(x=>({l:`${AC_SYN[x].ic} ตรา${x}`})).concat([{l:'ยกเลิก'}]));if(j<AC.badges.length){sel.u.badge=AC.badges.splice(j,1)[0]}return acPrep()}
  if(a==='fight')return acFight();
}
function acRollCost(){return acHas('freeroll')&&!AC.freeRollUsed?0:2}
function acGainXp(n){AC.xp+=n;while(AC.lvl<5&&AC.xp>=AC_XP[AC.lvl]){AC.xp-=AC_XP[AC.lvl];AC.lvl++;AC.toast=`📈 เลเวลอัป! Lv.${AC.lvl} ลงสนามได้ ${acSlots()} คน`;if(acHas('steal')){acRollShop();let best=-1,bk=-1;AC.shop.forEach((o,k)=>{if(o&&acPrice(o)>best){best=acPrice(o);bk=k}});if(bk>=0&&AC.bench.length<acBenchMax()){const o=AC.shop[bk];AC.bench.push({id:acUid(),i:o.i,star:o.star,items:o.item?[o.item]:[]});AC.shop[bk]=null;acMerge();AC.toast+=` · 🕵️ ขโมย ${nm1(RGP[o.i].name)} มาฟรี!`}}}if(AC.lvl>=5)AC.xp=0}
function acPickItem(){return new Promise(res=>{arBody.innerHTML=`<div class="ar-wrap"><p class="rg-t">🎒 เลือกไอเทม</p><div class="rg-shop">${AC.stash.map((id,j)=>`<button class="rg-sh t${RG_IT[id].t}" data-v="${j}"><span class="ic">${RG_IT[id].ic}</span><span><b>${esc(RG_IT[id].n)}</b><small>${TIERN[RG_IT[id].t]} · ${esc(RG_IT[id].d)}</small></span></button>`).join('')}</div><button class="ar-btn" data-v="x" style="justify-content:center">ยกเลิก</button></div>`;
  arBody.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>res(b.dataset.v==='x'?null:AC.stash[+b.dataset.v]))})}
/* ---------- เลือกพร (augments) ---------- */
const AC_AUG={
 freeroll:{t:'s',n:'🔄 รีเฟรชฟรี',d:'รีเฟรชร้านครั้งแรกของทุกรอบฟรี'},
 interest:{t:'s',n:'💰 ดอกเบี้ยทบต้น',d:'ดอกเบี้ยสูงสุดจาก 3 เป็น 5 เหรียญ'},
 xpfast:{t:'s',n:'📈 เรียนลัด',d:'XP +2 ทุกรอบ และซื้อ XP ราคา 3'},
 supply:{t:'s',n:'🧪 เสบียงป้าอร',d:'ได้ไอเทมสุ่มฟรีทุก 3 รอบ'},
 guard40:{t:'s',n:'🛡️ ตั้งการ์ดรอ',d:'ทีมคุณเริ่มไฟต์ด้วยโล่ 40%'},
 ult25:{t:'s',n:'⚡ ชาร์จไว',d:'ทีมคุณเริ่มไฟต์ด้วย Ult +25'},
 mana80:{t:'s',n:'💧 Mana เต็มถัง',d:'ทีมคุณเริ่มไฟต์ด้วย Mana 80'},
 crit10:{t:'s',n:'🎯 ตาเหยี่ยว',d:'ทีมคุณคริติคอล +10%'},
 hp30:{t:'s',n:'❤️ ใจสู้',d:'HP ผู้เล่น +30 และแพ้แต่ละครั้งเสีย HP น้อยลง 1'},
 star2shop:{t:'g',n:'🏷️ ร้านดาวคู่',d:'ร้านมีโอกาส 25% ต่อช่องขายตัว ★2 (ราคา ×2)'},
 bigclass:{t:'g',n:'🪑 ห้องเรียนใหญ่',d:'ช่องลงสนาม +1 (สูงสุด 7) และตัวสำรอง +2'},
 secretx2:{t:'g',n:'🕵️ ตัวลับนอกเวลา',d:'ตัวลับที่ปลดล็อกแล้วโผล่ในร้านบ่อยขึ้น 2 เท่า'},
 regen5:{t:'g',n:'💚 พักหายใจ',d:'ทีมคุณฟื้น HP 5% ทุกต้นเทิร์น'},
 lifesteal:{t:'g',n:'🩸 ดูดพลัง',d:'ทีมคุณฟื้น HP 10% ของดาเมจที่ทำ'},
 small:{t:'g',n:'💘 ทีมเล็กใจใหญ่',d:'ถ้าลงสนาม 3 คนหรือน้อยกว่า ดาเมจ +25%'},
 first:{t:'g',n:'⏩ ได้เปรียบตาแรก',d:'ทีมคุณได้เริ่มก่อนทุกไฟต์'},
 synplus:{t:'g',n:'🎓 ซินเนอร์จีพิเศษ',d:'เลือก 1 ซินเนอร์จี นับเพิ่ม +1 คน'},
 invest3:{t:'g',n:'📅 ลงทุนระยะยาว',d:'+6 เหรียญทุกรอบ ใน 3 รอบถัดไป'},
 opener:{t:'g',n:'👊 หมัดเปิดเกม',d:'เริ่มไฟต์ ศัตรูที่ HP มากที่สุดโดน 25 ดาเมจ'},
 faststart:{t:'g',n:'🏁 ออกตัวแรง',d:'ทีมคุณดาเมจ +40% ใน 3 เทิร์นแรกของแต่ละคน'},
 crowd:{t:'g',n:'👥 พลังหมู่',d:'ลงสนาม 5 คนขึ้นไป ทุกคนดาเมจ +20%'},
 inflation:{t:'p',n:'💸 เงินเฟ้อ',d:'เสียเงินทั้งหมดตอนนี้ อีก 3 รอบได้คืน ×2 +20'},
 swaplife:{t:'p',n:'🔁 แลกชีวิต',d:'สลับ HP ผู้เล่นกับจำนวนเหรียญ'},
 sellall:{t:'p',n:'🏚️ ขายยกห้อง',d:'ขายทุกคนในทีมได้เงิน ×2 แล้วเริ่มสร้างใหม่'},
 streak:{t:'p',n:'🔥 ยิ่งชนะยิ่งรวย',d:'เงินจากสตรีคชนะ ×3 แต่ศัตรูเก่งขึ้นตามสตรีค'},
 nextstar:{t:'p',n:'⏭️ ตัวต่อไปได้ดาว',d:'ซื้อตัวราคา 1/2/3/4/5 ครั้งแรกของแต่ละราคา ได้ ★2 ทันที'},
 steal:{t:'p',n:'🕵️ ขโมยของแพง',d:'ทุกครั้งที่เลเวลอัป รีเฟรชร้านและได้ตัวที่แพงที่สุดฟรี'},
 execute:{t:'p',n:'🗡️ ประหาร',d:'ศัตรูที่ HP ต่ำกว่า 15% ถูก K.O. ทันที'},
 rolemodel:{t:'p',n:'⭐ ดาวเด่นประจำรุ่น',d:'ตัวแรกในสนามดาเมจ +40% คนอื่น +10%'},
 lonewolf:{t:'p',n:'🐺 หมาป่าเดียวดาย',d:'คนที่ไม่อยู่ในซินเนอร์จีที่ทำงาน ดาเมจ +50% และรับดาเมจ −30%'}};
const AC_TIER={s:['🥈 Silver',0],g:['🥇 Gold',1],p:['💎 Prismatic',2]};
const AC_AUG_ROUNDS=[2,7,12,17];
async function acAugment(){const tiers=AC.env==='golden'?['g','g','g']:AC.env==='silver'?['s','s','s']:['s','g','p'];const used=new Set();
  const ch=tiers.map(t=>{const pool=Object.keys(AC_AUG).filter(k=>AC_AUG[k].t===t&&!acHas(k)&&!used.has(k));const id=rgPick(pool);used.add(id);return id}).filter(Boolean);
  const k=await acChoose('🎁 เลือกพร','เลือก 1 อย่าง ได้ผลถาวรตลอดรัน · ระดับสูงขึ้นศัตรูจะเก่งขึ้น',ch.map(id=>{const T=AC_TIER[AC_AUG[id].t],dd=AC.env==='silver'?0:T[1];return {l:`${T[0]}${dd?` (ศัตรู +${dd})`:''} · ${AC_AUG[id].n} · ${AC_AUG[id].d}`}}));const id=ch[k];AC.aug.push(id);
  if(AC.env!=='silver')AC.diff+=AC_TIER[AC_AUG[id].t][1];
  if(id==='hp30')AC.hp+=30;
  if(id==='synplus'){const keys=Object.keys(AC_SYN);const j=await acChoose('🎓 ซินเนอร์จีพิเศษ','เลือกซินเนอร์จีที่จะนับเพิ่ม +1 คน',keys.map(x=>({l:`${AC_SYN[x].ic} ${x} · ${AC_SYN[x].d(1)}`})));AC.synPlus=keys[j]}
  if(id==='invest3')AC.investN=3;
  if(id==='inflation'){AC.inflate={at:AC.round+3,amt:AC.coins*2+20};AC.coins=0}
  if(id==='swaplife'){const h=AC.hp;AC.hp=Math.max(1,Math.min(150,AC.coins));AC.coins=h}
  if(id==='sellall'){acAll().forEach(u=>{AC.coins+=2*acSellVal(u);AC.stash.push(...u.items)});AC.field=[];AC.bench=[]}
  if(id==='nextstar')AC.nextStar=[1,2,3,4,5]}
function acAugBattle(team){const small=AC.field.length<=3;team.forEach(F=>{
  if(acHas('regen5'))F.acRegen=(F.acRegen||0)+Math.round(rgMaxHp(F)*.05);
  if(acHas('guard40'))F.st.shield=Math.max(F.st.shield||0,.4);
  if(acHas('ult25'))rgAddU(F,25);
  if(acHas('mana80'))F.mp=Math.max(F.mp,80);
  if(acHas('crit10'))F.acCrit=(F.acCrit||0)+.1;
  if(acHas('lifesteal'))F.acLs=(F.acLs||0)+.1;
  if(acHas('small')&&small)F.acDmg=(F.acDmg||0)+.25;
  if(acHas('faststart'))F.acFast=1;if(acHas('execute'))F.acExec=1;
  if(acHas('crowd')&&AC.field.length>=5)F.acDmg=(F.acDmg||0)+.2;
  if(acHas('rolemodel'))F.acDmg=(F.acDmg||0)+(team[0]===F?.4:.1)});
  if(acHas('lonewolf')){const on=acSynOf(AC.field,AC.synPlus).filter(x=>x.L).map(x=>x.k);team.forEach((F,k)=>{const u=AC.field[k];if(u&&!acUTraits(u).some(t=>on.includes(t))){F.acDmg=(F.acDmg||0)+.5;F.acIn=(F.acIn||1)*.7}})}}
/* ---------- enemies ---------- */
function acEnemyTeam(){const r=AC.round,boss=r%5===0,n=boss?Math.min(6,2+r/5):Math.min(6,1+Math.ceil(r/3)),maxT=Math.min(5,1+Math.floor(r/4));
  let pool=PEOPLE.slice();if(boss)pool=pool.sort((a,b)=>b.ov-a.ov).slice(0,8+r/5);else pool=pool.filter(p=>acTier(p)<=maxT);
  return rgShuf(pool).slice(0,n).map(p=>{let star=1;const x=Math.random();if(boss)star=r>=20?4:r>=15?(x<.4?4:3):r>=10?3:2;else if(r>=15)star=x<.1?4:x<.5?3:2;else if(r>=10)star=x<.15?3:x<.65?2:1;else if(r>=6)star=x<.3?2:1;
    const items=[];if(r>=10&&Math.random()<.4)items.push(rgRandItem(Math.min(3,1+Math.floor(r/7))));return {i:p.i,star,items}})}
/* ---------- battle ---------- */
function acApplySyn(team,units,plus){acSynOf(units,plus).forEach(({k,L})=>{if(!L)return;team.forEach(F=>{
  if(k==='ง'){F.tmp[2]+=.5*L;F.acIn=(F.acIn||1)*(1-.05*L)}
  if(k==='จ'){F.tmp[0]+=.5*L;F.acCrit=(F.acCrit||0)+.06*L}
  if(k==='เรียนเก่ง')F.acDmg=(F.acDmg||0)+.12*L;
  if(k==='ขยัน')F.acUlt=(F.acUlt||1)*(1+.25*L);
  if(k==='คุยง่าย')F.acRegen=(F.acRegen||0)+2*L;
  if(k==='สายลุย'){F.st.shield=Math.min(1,.5*L);rgAddM(F,15*L)}
  if(k==='ติดแฟน'&&acTraits(F.p).includes('ติดแฟน'))rgAddU(F,30*L);
  if(k==='แทงก์')F.acIn=(F.acIn||1)*(1-.06*L);
  if(k==='ฮีลเลอร์')F.healMul=1+.2*L;
  if(k==='บัฟเฟอร์')F.st.buff=[.1*L,3];
  if(k==='สายดาเมจ')F.acDmg=(F.acDmg||0)+.08*L;if(k==='เบอร์เซิร์กเกอร์')F.bersSyn=L});
  if(k==='สายป่วน'&&RB){const E=RB.R[RB.R[0]===team?1:0];E.forEach(x=>rgAddM(x,-15*L))}})}
function acFight(){const r=AC.round,boss=r%5===0,hpMul=(1+.03*r)*(boss?1.3:1)*(1+.07*(AC.diff||0))*((AC.hard||0)>=1?1.15:1);AC.enemy=acEnemyTeam();
  const A=AC.field.map(u=>acMember(u,false)),B=AC.enemy.map(u=>acMember(u,true,hpMul));
  [...A,...B].forEach(F=>{F.st={};F.cdG=0;F.cdH=0;F.cdS=[0,0];F.dealt=0;F.freeSwapUsed=false;F.ls=false;F.stack=0;F.tmp=[0,0,0,0,0];F.faithUsed=false;F.turnN=0;F.rageHit=0;F.lastHit=0;F.tmpMul=1;rgItemStart(F);
    const pa=rgFx(F.p).pa;if(pa.fightEn)rgAddU(F,pa.fightEn)});
  if(!RS)RS={team:[],coins:0,bag:[],stash:[],layer:1,step:0,rel:0};
  RB={mode:'auto',kind:boss?'boss':'fight',R:[A,B],idx:[0,0],turn:Math.random()<.5?0:1,busy:false,msg:'',log:[],dm:1+.02*r+.04*(AC.diff||0)+(acHas('streak')?.02*Math.max(0,AC.streak):0),pdm:1,usedCons:true,freeSwap:false,res:null,turbo:false};
  rgRoleStart(A,0);rgRoleStart(B,1);if((AC.hard||0)>=3)RB.dm*=1.1;if((AC.hard||0)>=5&&boss)B.forEach(F=>F.ult=100);[...A,...B].forEach(acStarPerks);acApplySyn(A,AC.field,AC.synPlus);acApplySyn(B,AC.enemy);acAugBattle(A);if(acHas('first'))RB.turn=0;if(acHas('opener')){const tg=B.reduce((a,b)=>b.hp>a.hp?b:a);tg.hp=Math.max(1,tg.hp-25);RB.log.push(`👊 หมัดเปิดเกม! ${tg.p.name} โดน 25`)}
  RB.log.push(`รอบ ${r}${boss?' 👑 บอส':''} เริ่ม!`);arRound.textContent=`🧩 รอบ ${r}${boss?' 👑':''}`;rgBegin2()}
function acDraw(){rgScreen(`<div class="duel">${rgFighter(0)}<div class="vline"></div>${rgFighter(1)}</div>
   <div class="clash">${RB.lim?`<small class="lim">⏱️ รอบ ${Math.min(RB.lim,Math.ceil((RB.tc||1)/2))}/${RB.lim}</small><br>`:''}${RB.msg||'🤖 ออโต้แบทเทิล'}</div>
   ${rgFoe(1)}
   <div class="ac-btns main"><button data-a="turbo" class="${RB.turbo?'on':''}">${RB.turbo?'⏩ เร็วสุด':'⏩ เร่งความเร็ว'}</button></div>
   <div class="log">${RB.log.slice(-6).reverse().map(esc).join('<br>')}</div>`,true);
  const b=arBody.querySelector('[data-a="turbo"]');if(b)b.onclick=()=>{RB.turbo=!RB.turbo;acDraw()};rgFoeBind()}
async function acResult(w){const r=AC.round,boss=r%5===0,surv=AC.enemyAlive||0;let txt=[];
  if(w===0){AC.streak=Math.max(1,AC.streak+1);txt.push('🏆 ชนะ!')}else{AC.streak=Math.min(-1,AC.streak-1);const d=Math.max(1,2+Math.ceil(r/2)+surv*2-(acHas('hp30')?1:0));AC.hp-=d;txt.push(`💥 แพ้ เสีย HP ${d}`)}
  if(AC.hp<=0)return acEnd(false);
  const best=Math.max(acBest(),w===0?r:r-1);try{localStorage.setItem('acBest',best)}catch(e){}
  if(w===0&&r>=AC_ROUNDS)return acEnd(true);
  const cap=acHas('interest')?5:3,inc=5+Math.min(cap,Math.floor(AC.coins/10))+(w===0?1:0)+(Math.abs(AC.streak)>=3?(acHas('streak')&&AC.streak>0?3:1):0)+(AC.investN>0?6:0);if(AC.investN>0)AC.investN--;AC.coins+=inc;txt.push(`🪙 +${inc}`);acGainXp(acHas('xpfast')?4:2);if(acHas('supply')&&r%3===0){const id=rgRandItem(Math.min(3,1+Math.floor(r/7)));AC.stash.push(id);txt.push(`🧪 เสบียงป้าอร: ${RG_IT[id].ic} ${RG_IT[id].n}`)}
  await acInfo(w===0?`✅ ผ่านรอบ ${r}`:`❌ แพ้รอบ ${r}`,txt.join('<br>'));
  if(w===0&&boss)await acBossReward();
  if(r%5===3)await acEvent();
  if(r%5===1&&r>1)await acShopOr();
  if(w===0&&boss&&AC.env==='insurance')await acShopOr();
  if(AC.inflate&&r+1>=AC.inflate.at){AC.coins+=AC.inflate.amt;await acInfo('💸 เงินเฟ้อ',`ได้เงินคืน +${AC.inflate.amt} เหรียญ!`);AC.inflate=null}
  if(AC_AUG_ROUNDS.includes(r+1))await acAugment();
  AC.round++;AC.freeRollUsed=false;if(!AC.lock)acRollShop();AC.lock=false;acPrep()}
function acInfo(t,html,btn='ไปต่อ'){return new Promise(res=>{arBody.innerHTML=`<div class="ar-wrap"><div class="rg-head"><span>🧩 รอบ ${AC.round}/${AC_ROUNDS}</span><span>❤️ ${AC.hp}</span><span>🪙 ${AC.coins}</span></div><p class="rg-t">${t}</p><div class="rg-res">${html}</div><button class="ar-btn pri" data-v="1" style="justify-content:center">${btn}</button></div>`;arBody.querySelector('[data-v]').onclick=res})}
function acChoose(t,d,opts){return new Promise(res=>{arBody.innerHTML=`<div class="ar-wrap"><div class="rg-head"><span>🧩 รอบ ${AC.round}/${AC_ROUNDS}</span><span>❤️ ${AC.hp}</span><span>🪙 ${AC.coins}</span></div><p class="rg-t">${t}</p><p class="ar-sub">${d}</p><div class="rg-opts">${opts.map((o,k)=>`<button class="ar-btn rg-ev" data-v="${k}" ${o.c&&!o.c()?'disabled':''}>${esc(o.l)}</button>`).join('')}</div></div>`;
  arBody.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>res(+b.dataset.v))})}
async function acBossReward(){const ch=rgShuf(Object.keys(RG_IT).filter(k=>RG_IT[k].t>=2)).slice(0,3);
  const k=await acChoose('👑 รางวัลบอส','เลือกไอเทม 1 ชิ้น (เก็บเข้ากระเป๋า เลือกตัวละครแล้วกดใส่)',ch.map(id=>({l:`${RG_IT[id].ic} ${RG_IT[id].n} · ${TIERN[RG_IT[id].t]} · ${RG_IT[id].d}`})));AC.stash.push(ch[k])}
const AC_EV=[
 {t:'🏊 แข่งว่ายน้ำ',d:'ชมรมว่ายน้ำมาท้าแข่ง',o:[{who:['ภารุจ'],l:'ลงแข่ง → ★ +1',f:()=>acStarUp(['ภารุจ'])},{l:'ไปเชียร์ (+3 เหรียญ)',f:()=>{AC.coins+=3;return '+3 เหรียญ'}}]},
 {t:'🥋 ชมรมเคนโป',d:'เปิดสอนฟรี',o:[{who:['รุ่งรดิศ'],l:'ฝึกหนัก → ★ +1',f:()=>acStarUp(['รุ่งรดิศ'])},{l:'ฝึกนิดหน่อย (XP +4)',f:()=>{acGainXp(4);return 'XP +4'}}]},
 {t:'⚽ ฟุตบอลรุ่น',d:'รุ่นพี่ท้าเตะบอล',o:[{who:['ภาสวุฒิ','กิตติธาดา'],l:'ยิงประตูชัย → ไอเทม Rare+',f:()=>{const id=rgRandItem(3,2);AC.stash.push(id);return `ได้ ${RG_IT[id].ic} ${RG_IT[id].n}`}},{l:'ไปเชียร์ (+4 เหรียญ)',f:()=>{AC.coins+=4;return '+4 เหรียญ'}}]},
 {t:'🎸 คืนดนตรี',d:'เวทีดนตรีหลังหอ',o:[{who:['กันตพิชญ์','ธีระวิศว์'],l:'ขึ้นเล่น → HP +15 และไอเทม',f:()=>{AC.hp+=15;const id=rgRandItem(2);AC.stash.push(id);return `HP +15 · ได้ ${RG_IT[id].ic} ${RG_IT[id].n}`}},{l:'ฟังเฉยๆ (HP +5)',f:()=>{AC.hp+=5;return 'HP +5'}}]},
 {t:'🃏 วงไพ่ใหญ่',d:'เดิมพันสูง',o:[{who:['บุญกัญจน์'],l:'เซียนการ์ดลงเล่น → +15 เหรียญ',f:()=>{AC.coins+=15;return '+15 เหรียญ'}},{l:'แทง 5 (50% ได้ 12)',c:()=>AC.coins>=5,f:()=>{AC.coins-=5;if(Math.random()<.5){AC.coins+=12;return 'ชนะ +12'}return 'แพ้ −5'}}]},
 {t:'🧠 ติวก่อนสอบใหญ่',d:'สอบใกล้แล้ว',o:[{who:['ดุลยวัต'],l:'จำเก่ง ติวทั้งทีม → XP +10',f:()=>{acGainXp(10);return 'XP +10'}},{l:'อ่านเอง (XP +4)',f:()=>{acGainXp(4);return 'XP +4'}}]},
 {t:'🪖 ฝึกทหารหนัก',d:'ครูฝึกสั่งฝึกเพิ่ม',o:[{who:['พร้อม','พีรณัฐ'],l:'นำฝึก → ★ +1',f:()=>acStarUp(['พร้อม','พีรณัฐ'])},{l:'ฝึกเอง (HP −5 ได้ไอเทม)',c:()=>AC.hp>5,f:()=>{AC.hp-=5;const id=rgRandItem(2);AC.stash.push(id);return `ได้ ${RG_IT[id].ic} ${RG_IT[id].n}`}}]},
 {t:'🎤 งานเลี้ยงรุ่น',d:'ใครจะขึ้นเวที?',o:[{who:['นที'],l:'เล่นมุก → HP +20',f:()=>{AC.hp+=20;return 'HP +20'}},{l:'ไปกินอย่างเดียว (+3 เหรียญ)',f:()=>{AC.coins+=3;return '+3 เหรียญ'}}]},
 {t:'🎲 วงไพ่ในหอ',d:'เพื่อนชวนลงวงไพ่',o:[{l:'แทง 5 เหรียญ (50% ได้ 12)',c:()=>AC.coins>=5,f:()=>{AC.coins-=5;if(Math.random()<.5){AC.coins+=12;return 'ชนะ! +12 เหรียญ'}return 'แพ้… −5 เหรียญ'}},{l:'ไม่เล่น',f:()=>'ปลอดภัยไว้ก่อน'}]},
 {t:'🍱 ข้าวพี่เล็ก',d:'พี่เล็กเปิดร้านดึก',o:[{l:'กินอิ่ม (HP +15)',f:()=>{AC.hp=Math.min(100,AC.hp+15);return 'HP +15'}},{l:'ห่อกลับไปขาย (+4 เหรียญ)',f:()=>{AC.coins+=4;return '+4 เหรียญ'}}]},
 {t:'📚 ติวเข้มก่อนสอบ',d:'มีคนเปิดติวฟรี',o:[{l:'เข้าติว (XP +6)',f:()=>{acGainXp(6);return 'XP +6'}},{l:'ขอชีทอย่างเดียว (ไอเทมสุ่ม)',f:()=>{const id=rgRandItem(2);AC.stash.push(id);return `ได้ ${RG_IT[id].ic} ${RG_IT[id].n}`}}]},
 {t:'🤝 เพื่อนต่างหน่วย',d:'มีเพื่อนอยากมาช่วย',o:[{l:'รับเข้าทีม (ตัวละครสุ่มฟรี)',c:()=>AC.bench.length<6,f:()=>{const c=acPool().filter(p=>acTier(p)<=Math.min(4,2+Math.floor(AC.round/6)));const p=rgPick(c);AC.bench.push({id:acUid(),i:p.i,star:1,items:[]});acMerge();return `${p.name} เข้าทีม!`}},{l:'ขอเงินแทน (+6 เหรียญ)',f:()=>{AC.coins+=6;return '+6 เหรียญ'}}]},
 {t:'🏥 เวรดึก',d:'วอร์ดวุ่นทั้งคืน',o:[{l:'ลุยเวร (HP −10 ได้ไอเทม Rare+)',c:()=>AC.hp>10,f:()=>{AC.hp-=10;const id=rgRandItem(3,2);AC.stash.push(id);return `ได้ ${RG_IT[id].ic} ${RG_IT[id].n}`}},{l:'แอบงีบ (HP +5)',f:()=>{AC.hp=Math.min(100,AC.hp+5);return 'HP +5'}}]},
 {t:'💰 ทุนการศึกษา',d:'ได้ทุนเรียนดี',o:[{l:'รับเงิน (+8 เหรียญ)',f:()=>{AC.coins+=8;return '+8 เหรียญ'}},{l:'ขอเป็นของ (ไอเทมสุ่ม)',f:()=>{const id=rgRandItem(Math.min(3,1+Math.floor(AC.round/7)));AC.stash.push(id);return `ได้ ${RG_IT[id].ic} ${RG_IT[id].n}`}}]}];
function acUnitOf(names){return acAll().find(u=>names.some(n=>RGP[u.i].name.startsWith(n)))}
function acStarUp(names){const u=acUnitOf(names);if(!u)return 'ไม่มีใครมา';if(u.star<4)u.star++;return `${nm1(RGP[u.i].name)} ★${u.star}!`}
async function acEvent(){const ev=rgPick(AC_EV);const vis=ev.o.filter(o=>!o.who||acUnitOf(o.who));
  const k=await acChoose(ev.t,ev.d,vis.map(o=>({...o,l:o.who?`👤 ${nm1(RGP[acUnitOf(o.who).i].name)} ${o.l}`:o.l})));await acInfo(ev.t,esc(vis[k].f()))}
async function acShopOr(){const maxT=AC.round<8?2:3,stock=rgShuf(Object.keys(RG_IT).filter(k=>RG_IT[k].t<=maxT)).slice(0,3),pr=t=>[0,4,7,11][t],sold=new Set();
  for(;;){const opts=stock.map((id,j)=>({l:sold.has(j)?'— ขายแล้ว —':`${RG_IT[id].ic} ${RG_IT[id].n} · ${RG_IT[id].d} · 🪙${pr(RG_IT[id].t)}`,c:()=>!sold.has(j)&&AC.coins>=pr(RG_IT[id].t)}));opts.push({l:'ออกจากร้าน'});
    const k=await acChoose('🏪 ร้านป้าอร',`ไอเทมสำหรับทีม · มี 🪙${AC.coins}`,opts);if(k===stock.length)return;const id=stock[k];AC.coins-=pr(RG_IT[id].t);sold.add(k);AC.stash.push(id)}}
function acEnd(won){svDel('auto');const nu=won?hardWin('auto',AC.hard||0):0;const best=Math.max(acBest(),won?AC_ROUNDS:AC.round-1);try{localStorage.setItem('acBest',best)}catch(e){}
  arRound.textContent='🧩 จบเกม';arBody.innerHTML=`<div class="ar-wrap win"><p class="big">${won?'🎓 ชนะครบ 20 รอบ!':`💀 จบที่รอบ ${AC.round}`}</p>${nu?`<p class="ar-sub">🔓 ปลดล็อกระดับ ${nu+1}!</p>`:''}<p class="ar-sub">สถิติสูงสุด: รอบ ${best}</p>
   <div class="ac-row" style="justify-content:center">${AC.field.map((u,k)=>acTile(u,'x',k)).join('')}</div>
   <div class="ar-row" style="margin-top:12px"><button class="ar-btn pri" id="acNew">เล่นใหม่</button><button class="ar-btn" id="acMenu" style="justify-content:center">กลับเมนู</button></div></div>`;
  document.getElementById('acNew').onclick=acStart;document.getElementById('acMenu').onclick=menu}

/* ---------- secret toggle (main page) ---------- */
function setSecret(on){showSec=on;const b=document.getElementById('secBtn'),t=document.getElementById('secTab');
  b.setAttribute('aria-pressed',on);b.classList.toggle('on',on);t.hidden=!on;t.parentElement.classList.toggle('three',on);
  if(true){const g=RGP.find(p=>p.wasSec&&rgFx(p).pa.glitch);if(g){g.s=[0,0,0,0,0].map(()=>Math.round((1.5+Math.random()*3.5)*10)/10);g.ov=g.s.reduce((a,b)=>a+b,0)/5}}
  cmpOpts();
  try{localStorage.setItem('showSec',on?'1':'')}catch(e){}
  if(on)setCat('ลับ');else if(cat==='ลับ')setCat('ง');}
document.getElementById('secBtn').onclick=()=>{if(ALLP().some(p=>p.cat==='ลับ'))setCat('ลับ')};
setTimeout(()=>{setSecret(true);setCat(location.hash==='#jo'?'จ':'ง')},0);
/* ---------- 🎭 hybrid faces (Thalasin × Mandela) ---------- */
const HF_IMG={};function hfImg(p){if(!HF_IMG[p.name]){const im=new Image();im.src=p.img;HF_IMG[p.name]=im}return HF_IMG[p.name]}
function hfOk(im){return im&&im.complete&&im.naturalWidth>0}
function hfCrop(x,im,W,H,sx=1,sy=1,yo=0){const w=im.naturalWidth,h=im.naturalHeight;x.drawImage(im,w*.25,h*.05+yo*h,w*.5,h*.5,W*(1-sx)/2,H*(1-sy)/2,W*sx,H*sy)}
function hfPix(x,W,H,fn){try{const d=x.getImageData(0,0,W,H),a=d.data;for(let i=0;i<a.length;i+=4)fn(a,i);x.putImageData(d,0,0)}catch(e){}}
function hfBand(x,src,W,H,y0,y1,sx,sy,cy){const hh=(y1-y0)*H;x.drawImage(src,0,y0*H,W,hh,W*(1-sx)/2,cy*H-hh*sy/2,W*sx,hh*sy)}
/* stage 1: almost right */
function hfStage1(c,im){const W=c.width,H=c.height,x=c.getContext('2d');if(!hfOk(im))return;x.clearRect(0,0,W,H);hfCrop(x,im,W,H);const b=document.createElement('canvas');b.width=W;b.height=H;b.getContext('2d').drawImage(c,0,0);hfBand(x,b,W,H,.42,.57,1.16,1.22,.495);hfPix(x,W,H,(a,i)=>{const l=(a[i]+a[i+1]+a[i+2])/3;for(let j=0;j<3;j++)a[i+j]=Math.max(0,Math.min(255,l+(a[i+j]-l)*1.6))})}
/* stage 2: the ad */
function hfStage2(c,imA,imB,t,mix){const W=c.width,H=c.height,x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#bfe3ff');g.addColorStop(1,'#5aa7e6');x.fillStyle=g;x.fillRect(0,0,W,H);if(!hfOk(imA))return;
 const f=document.createElement('canvas');f.width=W;f.height=H;const fx=f.getContext('2d');hfCrop(fx,imA,W,H);if(hfOk(imB)&&mix){fx.globalAlpha=mix;hfCrop(fx,imB,W,H);fx.globalAlpha=1}
 const b=document.createElement('canvas');b.width=W;b.height=H;b.getContext('2d').drawImage(f,0,0);hfBand(fx,b,W,H,.68,.84,1+1.1*t,1+.25*t,.76);hfBand(fx,b,W,H,.43,.56,1+.25*t,1+.55*t,.495);
 x.save();x.beginPath();x.ellipse(W/2,H*.52,W*.47,H*.5,0,0,6.28);x.clip();x.drawImage(f,0,(t*.02)*H);x.restore();
 if(t>.6){x.fillStyle='#000';[[.30,.495],[.66,.495]].forEach(([u,v])=>{x.beginPath();x.arc(W*u,H*v,Math.max(1.5,W*.012),0,6.28);x.fill()})}
 hfPix(x,W,H,(a,i)=>{for(let j=0;j<3;j++)a[i+j]=Math.min(255,a[i+j]*1.08+6)});x.fillStyle='#fff';x.font=`700 ${Math.round(W*.09)}px sans-serif`;x.textAlign='right';x.fillText('™',W*.95,H*.95)}
/* stage 3: the alternate */
function hfStage3(c,im,t){const W=c.width,H=c.height,x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,W,H);if(!hfOk(im))return;const s=1+.55*t;x.save();x.translate(W/2,H*.5);x.scale(s,s);x.translate(-W/2,-H*.5);
 const f=document.createElement('canvas');f.width=W;f.height=H;const fx=f.getContext('2d');hfCrop(fx,im,W,H);const b=document.createElement('canvas');b.width=W;b.height=H;b.getContext('2d').drawImage(f,0,0);
 fx.clearRect(0,H*.6,W,H*.4);fx.drawImage(b,0,H*.6,W,H*.4,0,H*.6,W,H*.4*(1+.6*t));x.drawImage(f,0,0);x.restore();
 hfPix(x,W,H,(a,i)=>{const l=(a[i]*.3+a[i+1]*.59+a[i+2]*.11)*.55;a[i]=Math.min(255,l*1.25);a[i+1]=l;a[i+2]=Math.min(255,l*1.1)});
 const er=W*(.045+.07*t)*s;x.fillStyle='#000';[[.30,.495],[.66,.495]].forEach(([u,v])=>{const cx=W/2+(W*u-W/2)*s,cy=H*.5+(H*v-H*.5)*s;x.beginPath();x.ellipse(cx,cy,er,er*1.25,0,0,6.28);x.fill()});
 x.globalCompositeOperation='lighter';x.globalAlpha=.18;x.drawImage(c,3,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=3)x.fillRect(0,y,W,1);if(Math.random()<.08){x.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<300;i++)x.fillRect(Math.random()*W,Math.random()*H,2,1)}}
function hfPick(n=1){return rgShuf(PEOPLE.concat(SECRET).slice()).slice(0,n)}
/* overlay helper on top of an element */
function hfOver(el,dur,draw,opt={}){const r=el.getBoundingClientRect();if(r.width<20)return null;const c=document.createElement('canvas');c.width=200;c.height=240;c.className='hf-ov';c.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:${opt.z||9000};pointer-events:none;object-fit:cover`;document.body.appendChild(c);const t0=performance.now();let dead=0;
 let lastD=-1;const f=now=>{if(dead)return;const k=Math.min(1,(now-t0)/dur);if(now-lastD>80||k>=1||lastD<0){lastD=now;try{draw(c,k)}catch(e){}}if(k<1&&!(opt.stop&&opt.stop()))requestAnimationFrame(f);else{dead=1;c.remove()}};requestAnimationFrame(f);return {kill:()=>{dead=1;c.remove()}}}
/* ---------- 👁️ uncanny faces v2: 22 distortions × 11 picture styles ---------- */
const UNC_K=['void','void2','mask','cartoon','blank','eyes4','thatcher','long','smile','twin','static','away','lowEyes','dots','grin','melt','swirl','bulge','pinch','slide','foreEyes','noface'];
const UNC_S=['smear','mosaic','vhs','jpeg','datamosh','dither','night','thermal','photocopy','darkgrain','intruder'];
const UNC_LBL=['not him.','unregistered','duplicate','visitor',hxId(),'he wears this one'];
function uncRemap(x,W,H,cx,cy,R,fn){try{const s=x.getImageData(0,0,W,H),d=x.createImageData(W,H),a=s.data,b=d.data;b.set(a);for(let y=Math.max(0,cy-R|0);y<Math.min(H,cy+R);y++)for(let xx=Math.max(0,cx-R|0);xx<Math.min(W,cx+R);xx++){const dx=xx-cx,dy=y-cy,r=Math.hypot(dx,dy);if(r>=R)continue;const [sx,sy]=fn(dx,dy,r);const X=Math.round(cx+sx),Y=Math.round(cy+sy);if(X<0||Y<0||X>=W||Y>=H)continue;const i=(y*W+xx)*4,j=(Y*W+X)*4;b[i]=a[j];b[i+1]=a[j+1];b[i+2]=a[j+2];b[i+3]=255}x.putImageData(d,0,0)}catch(e){}}
function uncEye(x,cx,cy,r,o={}){x.fillStyle='#f4f1ea';x.beginPath();x.ellipse(cx,cy,r,r*(o.tall||1.1),0,0,6.28);x.fill();if(o.ring){x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=r*.35;x.beginPath();x.ellipse(cx,cy,r*1.15,r*1.25*(o.tall||1.1),0,0,6.28);x.stroke()}x.fillStyle='#050505';x.beginPath();x.arc(cx+(o.px||0)*r*.45,cy+(o.py||0)*r*.3,r*(o.pr||.38),0,6.28);x.fill()}
/* draw full card photo (bust), distort face region; u,v = position inside face box */
function uncDraw(c,im,kind,t=1,style){const W=c.width,H=c.height,x=c.getContext('2d');x.fillStyle='#24489a';x.fillRect(0,0,W,H);if(!hfOk(im))return;x.drawImage(im,0,0,W,H);
 const X=u=>W*(.25+u*.5),Y=v=>H*(.05+v*.5),S=s=>s*W*.5;const E=[[X(.30),Y(.49)],[X(.66),Y(.49)]],M=[X(.48),Y(.76)],FX=X(.48),FY=Y(.6),RX=S(.3),RY=H*.5*.33;
 const copy=()=>{const b=document.createElement('canvas');b.width=W;b.height=H;b.getContext('2d').drawImage(c,0,0);return b};const band=(b,v0,v1,dv,sx=1)=>{const h=(v1-v0)*H*.5;x.drawImage(b,X(0),Y(v0),W*.5,h,X(0)-W*.5*(sx-1)/2,Y(v0+dv),W*.5*sx,h)};
 const avg=()=>{try{const d=x.getImageData(FX-RX*.4|0,FY-RY*.2|0,RX*.8|0,RY*.4|0).data;let r=0,g=0,b=0,n=d.length/4;for(let i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2]}return `rgb(${r/n|0},${g/n|0},${b/n|0})`}catch(e){return '#c9a98c'}};
 switch(kind){
 case'void':case'void2':{x.fillStyle='#030303';x.beginPath();x.ellipse(X(.48),Y(.46),S(.33),H*.25,0,0,6.28);x.fill();x.strokeStyle='#e8e4da';x.lineWidth=W*.012;x.lineCap='round';const sp=kind==='void2'?.02+.05*t:0;E.forEach(([ex,ey],i)=>{x.beginPath();x.arc(ex+(i?1:-1)*sp*W*.5,ey,S(.045),Math.PI*1.05,Math.PI*1.95);x.stroke()});break}
 case'mask':{x.fillStyle='rgba(190,185,175,.85)';x.beginPath();x.ellipse(FX,FY-H*.02,RX,RY,0,0,6.28);x.fill();E.forEach(([ex,ey])=>uncEye(x,ex,ey,S(.075),{px:.6-1.2*t,tall:1.25}));x.strokeStyle='#111';x.lineWidth=W*.007;x.beginPath();x.moveTo(M[0]-S(.12+.1*t),M[1]-H*.01);x.quadraticCurveTo(M[0],M[1]+H*.03,M[0]+S(.12+.1*t),M[1]-H*.01);x.stroke();break}
 case'cartoon':{E.forEach(([ex,ey],i)=>uncEye(x,ex,ey,S(.09),{px:i?-.2:.2,pr:.22,tall:1.35}));x.fillStyle='#0a0a0a';x.beginPath();x.ellipse(M[0],M[1],S(.05+.12*t),H*.006,0,0,6.28);x.fill();break}
 case'blank':case'noface':{x.save();x.beginPath();x.ellipse(FX,FY-H*.015,RX*.92,RY*.95,0,0,6.28);x.clip();if(kind==='noface'){x.fillStyle=avg();x.fillRect(0,0,W,H);const g=x.createRadialGradient(FX-RX*.3,FY-RY*.4,2,FX,FY,RX*1.2);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(1,'rgba(0,0,0,.25)');x.fillStyle=g;x.fillRect(0,0,W,H)}else{const b=copy(),s=document.createElement('canvas');s.width=6;s.height=8;s.getContext('2d').drawImage(b,FX-RX,FY-RY,RX*2,RY*2,0,0,6,8);x.imageSmoothingEnabled=true;x.drawImage(s,FX-RX,FY-RY,RX*2,RY*2)}x.restore();break}
 case'eyes4':{const b=copy();band(b,.42,.56,-.13);band(b,.42,.56,.2);break}
 case'foreEyes':{const b=copy();band(b,.42,.56,-.2,.9);break}
 case'thatcher':{const b=copy();[[.42,.57],[.66,.86]].forEach(([v0,v1])=>{x.save();x.translate(0,Y(v0)+Y(v1));x.scale(1,-1);x.drawImage(b,X(0),Y(v0),W*.5,Y(v1)-Y(v0),X(0),Y(v0),W*.5,Y(v1)-Y(v0));x.restore()});break}
 case'long':{const b=copy();const y0=Y(.3);x.drawImage(b,X(0),y0,W*.5,Y(.95)-y0,X(.06),y0,W*.44,(Y(.95)-y0)*(1.35+.4*t));break}
 case'smile':{const b=copy(),s=document.createElement('canvas');s.width=10;s.height=12;s.getContext('2d').drawImage(b,X(.05),Y(.25),W*.45,H*.36,0,0,10,12);x.save();x.beginPath();x.ellipse(FX,FY-H*.02,RX,RY,0,0,6.28);x.clip();x.imageSmoothingEnabled=true;x.drawImage(s,X(.05),Y(.25),W*.45,H*.36);x.restore();x.strokeStyle='#0a0a0a';x.lineWidth=W*.009;x.beginPath();x.moveTo(X(.2),Y(.7));x.quadraticCurveTo(X(.48),Y(.86+.05*t),X(.76),Y(.7));x.stroke();break}
 case'twin':{const b=copy();x.save();x.translate(W,0);x.scale(-1,1);x.drawImage(b,0,0,W*.49,H,0,0,W*.49,H);x.restore();break}
 case'static':{x.save();x.beginPath();x.ellipse(FX,FY-H*.02,RX,RY,0,0,6.28);x.clip();x.fillStyle='#777';x.fillRect(0,0,W,H);for(let i=0;i<3000;i++){const v=Math.random()*220|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(Math.random()*W,Math.random()*H,2,1)}x.restore();x.fillStyle='#fff';E.forEach(([ex,ey])=>{x.beginPath();x.arc(ex,ey,S(.02),0,6.28);x.fill()});break}
 case'away':{x.fillStyle='#0c0b0a';x.beginPath();x.ellipse(X(.48),Y(.44),S(.31),H*.215,0,0,6.28);x.fill();x.strokeStyle='rgba(60,55,50,.6)';x.lineWidth=1;for(let i=0;i<40;i++){const a=Math.random()*6.28;x.beginPath();x.moveTo(X(.48),Y(.3));x.lineTo(X(.48)+Math.cos(a)*S(.3),Y(.3)+Math.sin(a)*H*.2);x.stroke()}break}
 case'lowEyes':{const b=copy();band(b,.6,.8,-.18);band(b,.42,.57,.2+.03*t);break}
 case'dots':{x.fillStyle='#050505';x.beginPath();x.ellipse(FX,FY-H*.02,RX,RY,0,0,6.28);x.fill();x.fillStyle='#fff';E.forEach(([ex,ey])=>{x.beginPath();x.arc(ex,ey+H*.01,S(.026),0,6.28);x.fill()});break}
 case'grin':{const b=copy();band(b,.42,.57,-.01,1.15);[[.32,.68],[.65,.68]].forEach(([u,v])=>{const g=x.createRadialGradient(X(u),Y(v),1,X(u),Y(v),S(.14));g.addColorStop(0,'rgba(0,0,0,.45)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H)});
  E.forEach(([ex,ey])=>uncEye(x,ex,ey,S(.075+.02*t),{pr:.24,tall:1.05,ring:1}));const gw=S(.2+.08*t);x.fillStyle='#120606';x.beginPath();x.moveTo(M[0]-gw,M[1]-H*.012);x.quadraticCurveTo(M[0],M[1]+H*.045,M[0]+gw,M[1]-H*.012);x.quadraticCurveTo(M[0],M[1]+H*.012,M[0]-gw,M[1]-H*.012);x.fill();
  x.save();x.beginPath();x.moveTo(M[0]-gw*.9,M[1]-H*.008);x.quadraticCurveTo(M[0],M[1]+H*.035,M[0]+gw*.9,M[1]-H*.008);x.quadraticCurveTo(M[0],M[1]+H*.012,M[0]-gw*.9,M[1]-H*.008);x.clip();x.fillStyle='#e9e4d6';x.fillRect(M[0]-gw,M[1]-H*.01,gw*2,H*.022);x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=1;for(let i=-8;i<=8;i++){x.beginPath();x.moveTo(M[0]+i*gw/8,M[1]-H*.012);x.lineTo(M[0]+i*gw/8,M[1]+H*.03);x.stroke()}x.restore();break}
 case'melt':{const b=copy(),y0=Y(.55);for(let xx=X(0)|0;xx<X(1);xx+=3){const d=(Math.sin(xx*.21)+Math.sin(xx*.07+1)+2)*.25*H*.06*(.4+t);x.drawImage(b,xx,y0,3,H*.25,xx,y0+d,3,H*.25)}break}
 case'swirl':uncRemap(x,W,H,FX,FY-H*.03,RX*1.05,(dx,dy,r)=>{const a=(1-r/(RX*1.05))*(1.6+1.4*t),cs=Math.cos(a),sn=Math.sin(a);return [dx*cs-dy*sn,dx*sn+dy*cs]});break;
 case'bulge':uncRemap(x,W,H,FX,FY-H*.04,RX,(dx,dy,r)=>{const k=Math.pow(r/RX,.55+.25*(1-t));return [dx*k,dy*k]});break;
 case'pinch':uncRemap(x,W,H,FX,FY-H*.04,RX,(dx,dy,r)=>{const k=Math.pow(r/RX,-.55*t)*Math.min(1,1);return [dx*Math.min(2.2,k),dy*Math.min(2.2,k)]});break;
 case'slide':{const b=copy(),fill=avg();x.save();x.beginPath();x.ellipse(FX,FY-H*.02,RX*.9,RY*.9,0,0,6.28);x.clip();x.fillStyle=fill;x.fillRect(0,0,W,H);x.restore();x.save();x.beginPath();x.ellipse(FX+S(.28*t+.1),FY+H*.02,RX*.9,RY*.9,0,0,6.28);x.clip();x.drawImage(b,S(.28*t+.1),H*.02);x.restore();break}
 }
 x.save();x.filter='blur(4px)';try{x.drawImage(c,W*.15,H*.76,W*.25,H*.06,W*.15,H*.76,W*.25,H*.06)}catch(e){}x.restore();x.fillStyle='rgba(40,40,40,.55)';x.fillRect(W*.16,H*.77,W*.22,H*.035);
 uncStyle(c,style||'smear',kind)}
function uncStyle(c,s,kind){const W=c.width,H=c.height,x=c.getContext('2d');const px=fn=>hfPix(x,W,H,fn),lum=(a,i)=>a[i]*.3+a[i+1]*.59+a[i+2]*.11;
 const down=(w,smooth)=>{const s2=document.createElement('canvas');s2.width=w;s2.height=Math.round(w*H/W);const q=s2.getContext('2d');q.imageSmoothingEnabled=true;q.drawImage(c,0,0,s2.width,s2.height);x.save();x.imageSmoothingEnabled=!!smooth;x.clearRect(0,0,W,H);x.drawImage(s2,0,0,W,H);x.restore()};
 const grain=(n)=>px((a,i)=>{const r=(Math.random()-.5)*n;a[i]=Math.max(0,Math.min(255,a[i]+r));a[i+1]=Math.max(0,Math.min(255,a[i+1]+r));a[i+2]=Math.max(0,Math.min(255,a[i+2]+r))});
 const vig=(k=.75)=>{const v=x.createRadialGradient(W/2,H*.4,W*.2,W/2,H*.5,W*.8);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,`rgba(0,0,0,${k})`);x.fillStyle=v;x.fillRect(0,0,W,H)};
 const lines=(a=.18)=>{x.fillStyle=`rgba(0,0,0,${a})`;for(let y=0;y<H;y+=2)x.fillRect(0,y,W,1)};
 switch(s){
 case'smear':down(64,1);x.globalAlpha=.18;x.drawImage(c,4,0);x.globalAlpha=1;px((a,i)=>{const l=lum(a,i);a[i]=l*.85+(a[i]-l)*.25;a[i+1]=l*.88+(a[i+1]-l)*.25;a[i+2]=l*.95+(a[i+2]-l)*.25+10});grain(34);vig();lines();break;
 case'mosaic':down(22,0);vig(.5);break;
 case'vhs':{down(110,1);const b=document.createElement('canvas');b.width=W;b.height=H;b.getContext('2d').drawImage(c,0,0);for(let y=0;y<H;y+=4){const o=Math.random()<.08?(Math.random()-.5)*16:(Math.random()-.5)*2;x.drawImage(b,0,y,W,4,o,y,W,4)}x.globalCompositeOperation='screen';x.globalAlpha=.25;x.fillStyle='#f00';x.drawImage(b,3,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';const ty=Math.random()*H;x.fillStyle='rgba(255,255,255,.12)';x.fillRect(0,ty,W,10);grain(30);lines(.12);break}
 case'jpeg':{down(70,1);px((a,i)=>{for(let j=0;j<3;j++)a[i+j]=Math.round(a[i+j]/48)*48});const B=12;for(let by=0;by<H;by+=B)for(let bx=0;bx<W;bx+=B)if(Math.random()<.18){try{const d=x.getImageData(bx,by,1,1).data;x.fillStyle=`rgba(${d[0]},${d[1]},${d[2]},.75)`;x.fillRect(bx,by,B,B)}catch(e){}}break}
 case'datamosh':{down(120,1);const b=document.createElement('canvas');b.width=W;b.height=H;b.getContext('2d').drawImage(c,0,0);for(let k=0;k<14;k++){const w=16+Math.random()*40,h=8+Math.random()*24,sx=W*.2+Math.random()*W*.6,sy=H*.1+Math.random()*H*.5;x.drawImage(b,sx,sy,w,h,sx+(Math.random()-.5)*40,sy+(Math.random()-.5)*14,w,h)}px((a,i)=>{a[i+1]=Math.min(255,a[i+1]*1.05)});break}
 case'dither':{const M4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];down(110,1);try{const d=x.getImageData(0,0,W,H),a=d.data;for(let y=0;y<H;y++)for(let xx=0;xx<W;xx++){const i=(y*W+xx)*4,l=lum(a,i),th=(M4[(y%4)*4+xx%4]+.5)*16,v=l>th?225:20;a[i]=a[i+1]=a[i+2]=v}x.putImageData(d,0,0)}catch(e){}break}
 case'night':down(80,1);px((a,i)=>{const l=lum(a,i);a[i]=l*.25;a[i+1]=Math.min(255,l*1.15+12);a[i+2]=l*.3});grain(50);vig(.85);E_glow();break;
 case'thermal':{down(60,1);const P=[[10,0,60],[60,0,140],[170,0,120],[230,60,20],[255,200,40],[255,255,200]];px((a,i)=>{const l=255-lum(a,i),k=l/255*(P.length-1),j=Math.min(P.length-2,k|0),f=k-j;for(let q=0;q<3;q++)a[i+q]=P[j][q]+(P[j+1][q]-P[j][q])*f});break}
 case'photocopy':down(140,1);px((a,i)=>{const l=lum(a,i)+(Math.random()-.5)*60,v=l>118?238:18;a[i]=v;a[i+1]=v;a[i+2]=v*.96});x.globalAlpha=.25;x.drawImage(c,0,2);x.globalAlpha=1;break;
 case'darkgrain':down(150,1);px((a,i)=>{const l=Math.pow(lum(a,i)/255,1.5)*255*.85;a[i]=a[i+1]=l;a[i+2]=l*1.04});grain(55);vig(.9);lines(.1);for(let k=0;k<5;k++){x.fillStyle='rgba(255,255,255,.05)';x.fillRect(0,Math.random()*H,W,1)}break;
 case'intruder':{down(170,1);px((a,i)=>{const r=a[i],g=a[i+1],b=a[i+2];if(b>r+30&&b>g+10){a[i]=20;a[i+1]=Math.min(255,g*.7+40);a[i+2]=255}else{const l=lum(a,i),v=l>110?245:l>55?120:8;a[i]=a[i+1]=a[i+2]=v}});
  if(!['void','void2','dots','away','static'].includes(kind)){const M=[c.width*(.25+.48*.5),c.height*(.05+.76*.5)];x.fillStyle='#8b8b8b';x.fillRect(M[0]-W*.1,M[1]-H*.008,W*.2,H*.018);x.fillStyle='#000';x.fillRect(M[0]-W*.13,M[1]+H*.004,W*.26,2)}
  x.fillStyle='#000';for(let k=0;k<26;k++){x.fillRect(W*(.38+Math.random()*.25),H*(.27+Math.random()*.2),2+Math.random()*4,2+Math.random()*3)}
  x.globalCompositeOperation='lighter';x.globalAlpha=.12;x.drawImage(c,-3,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';grain(26);for(let y=H*.82;y<H;y+=3){x.fillStyle=`rgba(0,0,0,${Math.random()*.5})`;x.fillRect((Math.random()-.5)*10,y,W,2)}
  x.fillStyle='#000';x.font=`700 ${Math.round(W*.055)}px "Courier New",monospace`;x.textAlign='left';x.fillText(c._lbl||(c._lbl=rgPick(UNC_LBL)),W*.03,H*.13);break}
 }
 function E_glow(){x.fillStyle='rgba(220,255,220,.7)';[[.30,.49],[.66,.49]].forEach(([u,v])=>{x.beginPath();x.arc(W*(.25+u*.5),H*(.05+v*.5),W*.012,0,6.28);x.fill()})}}
function uncRand(){return rgPick(UNC_K)}
function uncDayPick(){const d=hdDay();if(d<=2)return [rgPick(['twin','lowEyes','blank','thatcher','eyes4','smile','noface']),rgPick(['smear','jpeg','vhs'])];if(d<=4)return [rgPick(['grin','melt','mask','cartoon','eyes4','foreEyes','swirl','slide','thatcher']),rgPick(['vhs','datamosh','mosaic','darkgrain','intruder','smear'])];return [uncRand(),uncStyleRand()]}
function uncStyleRand(){return rgPick(UNC_S)}
function uncFaceURL(p,kind,style){try{const c=document.createElement('canvas');c.width=240;c.height=300;uncDraw(c,hfImg(p),kind||uncRand(),.8,style||uncStyleRand());return c.toDataURL()}catch(e){return null}}

/* ---------- 📆 calendar distortion: intro + main menu (Mon 23 → Sun 29) ---------- */
function hxDone6(){try{return (hxProg().n||0)>=6}catch(e){return false}}
function hdDay(){try{const v=localStorage.getItem('heDayF');if(v!=null&&v!=='')return +v}catch(e){}const d=heDay();return d>=6&&!hxDone6()?4:d}
function hdOff(){return true}
const HD_RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function hdIntroFx(intro,log,title,go,prog){return;const d=hdDay();if(d<0||d>=6||hdOff())return;intro.classList.add('hd');for(let i=1;i<=d;i++)intro.classList.add('hd'+i);
 const cls=intro.querySelector('.cls.top'),cls0=cls&&cls.textContent,go0=go.textContent;let alive=1;
 const swap=()=>{const w=document.createTreeWalker(log,NodeFilter.SHOW_TEXT);const ns=[];while(w.nextNode())if(w.currentNode.nodeValue.trim().length>3)ns.push(w.currentNode);if(!ns.length)return;const n=rgPick(ns),s=n.nodeValue,k=Math.floor(Math.random()*s.length),G='ฦฎฬ▮░αλΣΞ#@%';n.nodeValue=s.slice(0,k)+rgPick(G.split(''))+s.slice(k+1);setTimeout(()=>{if(n.nodeValue.length===s.length)n.nodeValue=s},d>=1?260:140)};
 const tick=()=>{if(!alive||!intro.isConnected||getComputedStyle(intro).display==='none'||intro.hidden){alive=0;return}
  if(Math.random()<(d===0?.25:.6))swap();if(d>=1&&Math.random()<.4)swap();
  if(!HD_RM){if(d>=2&&Math.random()<.35){log.style.transform=`translateX(${(Math.random()-.5)*10}px)`;setTimeout(()=>log.style.transform='',120)}
   if(d>=3&&Math.random()<.3){intro.classList.add('hd-tear');setTimeout(()=>intro.classList.remove('hd-tear'),160)}
   if(d>=4&&Math.random()<.25){log.style.fontFamily='Georgia,serif';setTimeout(()=>log.style.fontFamily='',300)}}
  if(d>=3&&cls&&Math.random()<.3){cls.textContent='เ▮ม 49 · ร▮่น ▮▮';setTimeout(()=>cls.textContent=cls.dataset.t||cls0,600)}
  if(d>=5&&Math.random()<.35){go.textContent='▶ เปิด▮▮▮';setTimeout(()=>go.textContent=go.dataset.t||go0,500)}
  setTimeout(tick,700+Math.random()*900)};setTimeout(tick,600);
 if(d>=2&&prog){setTimeout(()=>{prog.style.transition='width .6s';prog.style.width='58%';setTimeout(()=>{prog.style.width='100%'},900)},400)}
 if(d>=4){const ck=document.getElementById('clock');let n=0;setTimeout(()=>{const base=new Date();const iv=setInterval(()=>{n++;const t=new Date(base.getTime()-n*1000);ck.textContent=t.toLocaleTimeString('th-TH',{hour12:false});if(n>5)clearInterval(iv)},1000)},1500)}}
/* Sunday: forced boot into he.exe */
function hdForce(){return false}
function hdSunday(intro,log,go,prog,full,L){if(!hdForce())return false;go.style.visibility='hidden';let p=100;const iv=setInterval(()=>{p+=7;prog.style.width=Math.min(100,p/2)+'%';L.push(['> he.exe',' ','█'.repeat(1+(p/40|0))+` ${p}%`,'warn']);if(L.length>40)L.splice(7,1);log.innerHTML=full();log.scrollTop=log.scrollHeight;intro.classList.add('hd5','hd-tear');if(p>200){clearInterval(iv);boot()}},140);
 const boot=()=>{const o=document.createElement('div');o.className='hd-boot';document.body.appendChild(o);intro.classList.remove('hd-tear');setTimeout(()=>{const lines=['> he.exe','> loading...',`> hello, ${nm1(hxMe().name)}.`];let i=0,s='';const ty=()=>{if(i>=lines.length){setTimeout(()=>{o.remove();hdForcedOpen(go)},900);return}const ln=lines[i];let k=0;const ch=()=>{if(k<=ln.length){o.textContent=s+ln.slice(0,k++);setTimeout(ch,55)}else{s+=ln+'\n';i++;setTimeout(ty,500)}};ch()};ty()},1300)};return true}
function hdForcedOpen(go){hxOpen();HX.forced=1;const q=HX.o.querySelector('.hx-q');if(q)q.style.display='none';HX.release=()=>{try{localStorage.setItem('heForced','1')}catch(e){}HX.msg.textContent='you can go. for now.';HX.msg.className='hx-msg on';setTimeout(()=>{hxClose();go.style.visibility='';go.click()},2200)}}
/* main menu */
let HD_M=null;
function hdMenuStart(){if(HD_M)return;const st={ad:0,sync:0,hid:null,idle:0,t0:Date.now()};HD_M=st;
 const vis=()=>[...document.querySelectorAll('#stage .photo img, #multi img, #track img')].filter(i=>{const r=i.getBoundingClientRect();return r.width>36&&r.top>40&&r.bottom<innerHeight&&r.left>=0&&r.right<=innerWidth});
 addEventListener('pointerdown',()=>{st.idle=0;if(st.z){st.z.kill();st.z=null}},true);
 addEventListener('pointermove',e=>{const d=hdDay();if(d<4||hdOff()||HD_RM)return;vis().forEach(im=>{const r=im.getBoundingClientRect(),dx=Math.sign(e.clientX-(r.left+r.width/2)),dy=Math.sign(e.clientY-(r.top+r.height/2));im.style.objectPosition=`calc(50% + ${dx*2}px) calc(50% + ${dy*2}px)`})},{passive:true});
 let scT=0,scY=scrollY,scAcc=0,scCd=0;addEventListener('scroll',()=>{const d=hdDay();if(d<1||hdOff())return;if(d>=3)document.body.classList.add('hd-scroll');clearTimeout(scT);scT=setTimeout(()=>document.body.classList.remove('hd-scroll'),500);scAcc+=Math.min(Math.abs(scrollY-scY),200);scY=scrollY;if(scAcc<1000)return;scAcc=0;const now=Date.now();if(now<scCd)return;if(Math.random()<.2){scCd=now+9000;const ims=vis();if(ims.length){const im=rgPick(ims),p=RGP.find(q=>q.img&&im.src.includes(q.img.split('?')[0]));if(p){const [k,ss]=uncDayPick();hfOver(im,1400,(c,q)=>uncDraw(c,hfImg(p),k,q,ss))}}}},{passive:true,capture:true});
 setInterval(()=>{const d=hdDay(),app=document.getElementById('app');if(d<1||hdOff()||document.hidden||HX||document.querySelector('.hz,.eye-o,.arena:not([hidden])')||!app||getComputedStyle(app).display==='none')return;st.idle++;
  const cnt=document.getElementById('count');if(d<=5&&cnt&&Math.random()<.06){const o=cnt.textContent;const m=o.match(/\d+/);if(m){cnt.textContent=o.replace(m[0],+m[0]+1);setTimeout(()=>cnt.textContent=o,900)}}
  if(Math.random()<.05){const n=[...document.querySelectorAll('#stage .name, #multi .name')].filter(e=>e.getBoundingClientRect().top>0)[0];if(n){const o=n.textContent;n.textContent=o.split('').map(ch=>Math.random()<.2?'▮':ch).join('');setTimeout(()=>n.textContent=o,450)}}
  if(d>=2&&d<=5&&!st.ad&&st.idle>8&&Math.random()<.04){st.ad=1;hdAd()}
  if(d>=3&&d<=5){const a=document.getElementById('annCd');if(a&&Math.random()<.05){const o=a.textContent;a.textContent='03:13:00';setTimeout(()=>a.textContent=o,800)}}
  if(d>=4&&d<=5&&st.idle>8&&!st.z&&Math.random()<.06){const ims=vis();if(ims.length){const im=rgPick(ims),p=RGP.find(q=>q.img&&im.src.includes(q.img.split('?')[0]))||rgPick(PEOPLE),[kk,ss]=uncDayPick();st.z=hfOver(im,9000,(c,k)=>{uncDraw(c,hfImg(p),kk,k,ss);c.style.opacity=Math.min(1,k*1.5)},{stop:()=>!st.z})}}if(false){const ims=vis();if(ims.length){const im=rgPick(ims),p=RGP.find(q=>q.img&&im.src.includes(q.img.split('?')[0]))||rgPick(PEOPLE);st.z=hfOver(im,9000,(c,k)=>hfStage3(c,hfImg(p),k),{stop:()=>!st.z})}}
  if(d>=4&&d<=5&&!st.hid&&Math.random()<.03){const es=[...document.querySelectorAll('#track > *')];if(es.length>4){st.hid=rgPick(es);st.hid.style.visibility='hidden'}}
  if(d===5){const band=document.querySelector('header .cls-band');if(band&&!band.dataset.hd){band.dataset.hd=1;band.lastChild.nodeValue=' 49 · ▮▮▮▮▮▮▮ · HE\'S COMING'}const mins=(Date.now()-st.t0)/60000;document.body.style.setProperty('--hdred',Math.min(.22,mins*.02));document.body.classList.add('hd-red')}
  if(d===5&&!st.sync&&st.idle>15&&Math.random()<.05){st.sync=1;const ims=vis(),pa=hfPick(2),kk=rgPick(['mask','cartoon','grin','dots']),ss=uncStyleRand();ims.forEach(im=>{const p=RGP.find(q=>q.img&&im.src.includes(q.img.split('?')[0]))||pa[0];hfOver(im,2000,(c,k)=>uncDraw(c,hfImg(p),kk,Math.min(1,k*1.6),ss))})}
  if(d>=5){const tr=document.getElementById('track');if(tr&&!tr.querySelector('.hd51')){const e=document.createElement('div');e.className='hd51';e.innerHTML=d>=6?'<canvas width="200" height="240"></canvas>':'<b>'+hxId()+'</b><small>???</small>';tr.appendChild(e);if(d>=6){const c=e.querySelector('canvas');const P=rgPick(PEOPLE),go=()=>{c._lbl=hxId();uncDraw(c,hfImg(P),rgPick(['void','dots','away','static','grin']),1,rgPick(['darkgrain','intruder','night','photocopy']))};hfOk(hfImg(P))?go():hfImg(P).addEventListener('load',go,{once:true})}e.onclick=ev=>{ev.stopPropagation();e.classList.add('hd51-t');e.dataset.t=d>=6?'…':'not yet.';setTimeout(()=>e.classList.remove('hd51-t'),1200)}}}
 },1000)}
function hdAd(){const o=document.createElement('div');o.className='hd-ad';o.innerHTML='<canvas width="300" height="360"></canvas><p>new! feel more.™</p>';document.body.appendChild(o);const c=o.querySelector('canvas'),pa=hfPick(2),t0=performance.now();hfImg(pa[0]);hfImg(pa[1]);
 const f=now=>{const k=(now-t0)/1100;if(k>=1){o.remove();return}hfStage2(c,hfImg(pa[0]),hfImg(pa[1]),Math.max(0,k*1.4-.2),.3);requestAnimationFrame(f)};requestAnimationFrame(f)}
/* Thursday: one card replaced for the day */
function hdReplaced(){const d=hdDay();if(d<3||d>5||hdOff())return null;const dd=new Date(),k=dd.getFullYear()*400+dd.getMonth()*31+dd.getDate()+7,L=PEOPLE;return L[k%L.length].name}
try{card=(o=>function(p,r){const e=o(p,r);try{if(p&&p.name===hdReplaced()){const im=e.querySelector('img');const c=document.createElement('canvas');c.width=200;c.height=240;const go=()=>{c._lbl='duplicate';uncDraw(c,hfImg(p),['grin','mask','cartoon','eyes4','melt','foreEyes'][new Date().getDate()%6],.8,['intruder','darkgrain','vhs'][new Date().getDate()%3]);try{im.src=c.toDataURL()}catch(_){}};const I=hfImg(p);if(hfOk(I))go();else I.addEventListener('load',go,{once:true});const rk=e.querySelector('.rank');if(rk)rk.textContent=hxId();const dl=e.querySelector('.dial');if(dl){dl.classList.add('hd-q');dl.onclick=ev=>{ev.stopPropagation();dl.dataset.t='count again.';dl.classList.add('hd-q-t');setTimeout(()=>dl.classList.remove('hd-q-t'),1500)}}}}catch(_){}return e})(card)}catch(e){}

/* ---------- 📟 he.exe intro countdown (Mon 23 → Sun 29) ---------- */
const HE_D0=Date.parse('2026-11-23T00:00:00+07:00');
function heDay(){if(window.heDayF!=null)return window.heDayF;try{const v=localStorage.getItem('heDayF');if(v!=null&&v!=='')return +v}catch(e){}const d=Math.floor((Date.now()-HE_D0)/864e5);return d<0?-1:Math.min(6,d)}
function heWho(){try{const w=JSON.parse(localStorage.getItem('brWins')||'{}');const k=Object.keys(w).sort((a,b)=>w[b]-w[a])[0];return k?k.split(' ')[0]:'visitor'}catch(e){return 'visitor'}}
function heVisits(){let v=0;try{v=(+localStorage.getItem('heV')||0)+1;localStorage.setItem('heV',v)}catch(e){}return v}
const HE_ART=['      ▄██▄','     █▀  ▀█','     █ ●● █','     ▀█▄▄█▀','      ████','     ██████','    ██ ██ ██','      █  █'];
const HE_CAB=['   ┌──────────┐','   │ ▓▓▓▓▓▓▓▓ │','   │ ▓ he.exe ▓│','   │ ▓▓▓▓▓▓▓▓ │','   ├──────────┤','   │  ◉   ▪ ▪ │','   └┬────────┬┘','    └────────┘'];
function heIntro(L){return;const d=heDay();if(d<0)return;const pk=a=>a[Math.floor(Math.random()*a.length)],A=(a,b='',c='',k='')=>L.push([a,b,c,k,'he']),who=heWho(),v=heVisits(),hr=new Date().getHours(),cam=pk(['03:13','03:13','03:13','03:12','03:14']);
 const dup=nm1(rgPick(PEOPLE).name),CB={roster:()=>A(`  ${hxId()}  ${dup}`,'  ','[DUPLICATE]','warn'),chat:()=>A('[02:47] admin: who is '+hxId()),cam:()=>A('cam 4 dorm','    ... ',`[MOTION] ${cam}`,'warn'),hex:()=>A('  48 45 27 53 ?? ??')};
 if(d===0){/* flashes handled in heFx */}
 if(d===1){A('> ตรวจรายชื่อผู้สมัคร','... ','[OK]','ok');CB.roster();A('> load he.exe','... ','[DENIED]','warn');A('  48 45 ?? ?? ?? ??')}
 if(d===2){CB.roster();A('> intercept','... ','[LOG 02:47]','warn');A('[02:47] admin: did someone add a card?');A('[02:47] admin: who is '+hxId());A(pk(['[02:48] ???:','[02:48] ???: ...','[02:48] ???: shh']));A(pk(['[02:48] ???: you know me','[02:48] ???: you saw me already','[02:49] ???: look again']));A('> he.exe','  ','▓▓▓░░░░░ 37%','warn');CB.hex()}
 if(d===3){CB.chat();A('cam 1 hallway','  ... ','[OK]','ok');A('cam 2 canteen','  ... ','[OK]','ok');A('cam 3 stairs','   ... ','[OK]','ok');CB.cam();A('> he.exe','  ','▓▓▓▓▓░░░ 61%','warn')}
 if(d===4){CB.cam();A('SUBJECT 21');A('  mutation ..... ','','100%','warn');A('  status ....... ','','AWAKE','warn');A('  note ......... "he follows the Force"');A('  note ......... "he wears what he takes"');A(`> ${who} has opened this file ${v} times.`);A('  he counted.','','','warn');A('> he.exe','  ','▓▓▓▓▓▓▓░ 84%','warn')}
 if(d===5){A('  48 45 27 53 20 43 4F 4D 49 4E 47','  →  ',"HE'S COMING",'warn');for(let i=0;i<4;i++)A('> he.exe','  ','99%','warn');HE_ART.forEach(s=>A(s,'','','','art'));}
 if(d===6){A('> he.exe','  ','████████ 100% [READY]','warn');A('> 8-BIT MODE DETECTED');HE_CAB.forEach(s=>A(s));A('> INSERT COIN_')}
 if(hr===3)A("> you're up late too.",'','','warn');
 L.forEach(r=>{if(r[4]==='he'&&r[3]==='')r[3]='he'})}
function heFx(o){return;const d=heDay();if(d<0)return;const {L,log,title,go,intro,render}=o,cnt=`${PEOPLE.length} ราย`;
 if(d===0){const i=L.findIndex(r=>r[2]===cnt);if(i>=0){L[i][2]=`${PEOPLE.length+1} ราย`;render();setTimeout(()=>{L[i][2]=cnt;render()},900)}L.push(['> ████',' ... ','[ERR]','warn']);render();setTimeout(()=>{L.pop();render()},500)}
 if(d===1||d===2){const r=L.find(r=>r[0].includes(hxId()));if(r){let n=0;const iv=setInterval(()=>{r[2]=n%2?'[DUPLICATE]':'';n++;render();if(n>6){clearInterval(iv);if(d===1){L.splice(L.indexOf(r),1);render()}}},260)}}
 if(d===3){const ck=document.getElementById('clock');setTimeout(()=>{ck.textContent='03:13:00';ck.classList.add('he-ck')},1200);setTimeout(()=>ck.classList.remove('he-ck'),2200);const e=document.createElement('div');e.className='he-eyes';e.textContent='●  ●';log.parentNode.appendChild(e);setTimeout(()=>e.remove(),1000)}
 if(d>=4)intro.classList.add('he-scan');
 if(d===5){setTimeout(()=>{for(let i=L.length-1;i>=0;i--)if(L[i][4]==='art')L.splice(i,1);render()},1600);const t0=title.innerHTML;setTimeout(()=>{title.innerHTML='<span>he.exe</span>';title.classList.add('he-gl')},800);setTimeout(()=>{title.innerHTML=t0;title.classList.remove('he-gl')},1300);const g0=go.textContent;let n=0;const iv=setInterval(()=>{go.textContent=n%2?g0:'▶ RUN';n++;if(n>7){clearInterval(iv);go.textContent=g0}},180)}
}
function heGen(gen){const d=heDay();if(d<1)return;const pk=a=>a[Math.floor(Math.random()*a.length)];
 const G=[()=>['[???]',pk(['#51 ........ [NO PHOTO]','who is watching?','cam 4 [MOTION]','he.exe ▓▓▓▓▓▓▓▓','48 45 27 53','subject 21 [AWAKE]']),'warn']];
 for(let i=0;i<Math.min(3,d);i++)gen.push(G[0])}

/* ---------- ประเภท ก / ข (collab) ---------- */
const KB_RAW=[
 ['ก','ณัฐพจน์ จูฑะพันธุ์',[3.5,4.6,4,4,1.5],['กล้ามโต','หล่อ','ใจสปอร์ต','ติดสาว'],['แอบเล่นเกม Y8','จอมฉ้อฉลนมโรงเลี้ยง','จอมตะกละโปรตีนและกล้วย'],'k01'],
 ['ก','ธนาสิน เหล่าจารุวงศ์',[4,3,3,3.5,3.5],['หล่อ','พร้อมช่วยเหลือ'],['สึม','บางครั้งมึน'],'k02'],
 ['ก','ณัฐภัทร ภักดีศุภผล',[4,3.5,4,4,3],['ลุคดี','หล่อเท่','มีออร่า','กล้าสั่งกล้าทำ','มีความมั่นใจ'],['ใจถึง พึ่งพ่อ+เมีย'],'k03'],
 ['ก','ยุทโธปกรณ์ สมคำเพชร',[4.6,3.5,4.6,3.5,4],['ทหารที่สุด','รุกรบที่สุด','พร้อมลุยในทุกสถานการณ์'],['จอมสอดแนม'],'k04'],
 ['ก','ปัณณวิชญ์ โล่ห์เลขา',[4,2.5,4,3.5,4],['เก่ง','ทำงานดี','รักน้อง'],['เศร้าซึม','ชอบคิดมาก','เกรงใจคนอื่นจนตัวเองลำบาก'],'k05'],
 ['ก','รุจน์สิริพล พุฒซ้อน',[1.5,1.5,1.5,1.5,1.5],['เก่ง','หล่อ','สุภาพ','ทหารดี','การเรียนเยี่ยม'],['ขี้งอน'],'k06'],
 ['ก','อาชวิน เนียมสุวรรณ',[2.5,2.5,3,2.5,2.5],['ปากดี','ขี้เหงา','เอาแต่ใจ','โดนแย่ง'],['เยอะจนพิมพ์ไม่หมด'],'k07'],
 ['ก','ธนันท์รัฐ นวศุภรัตน์',[4,3,3,3,3.5],['ถูกแย่ง'],['ทะเลาะกับรูมเมทเก่า'],'k08'],
 ['ข','เตชินท์ พุทธิจิตวิเศษ',[4.6,2.5,3.5,3,3],['Speed 0.07 ms','GG form ในตำนาน'],['เห็นแก่ตัว'],'kb01'],
 ['ข','รัชพล ทองเนื้อแข็ง',[4,3.5,4.6,4,4.6],['หล่อ','รวย'],['ลูกรักกษมา','ได้รับการคายตะขาบแล้ว'],'kb02'],
 ['ข','วรปรัชญ์ พึ่งพงษ์',[4,2.5,4,4.6,4.6],['หล่อ','สมาร์ท','เรียนเก่ง','มีกล้าม muscleman'],['🦍🦧'],'kb03'],
 ['ข','รสัณฌพ รุ่งสิริเมธากุล',[4,3.5,3,3.5,3.5],['ช่วยเหลือ'],[],'kb04'],
 ['ข','มิ่งวรัชญ์ อุดมศรี',[4.6,4.6,4.6,4.6,4.6],['ฟันเรียงสวย','ใจดี','พร้อมช่วยเหลือ','พระพุทธศาสนา'],['ขี้กลัว'],'kb05']];
const KB_ON=pcmOn();
const KB=(KB_ON?KB_RAW:[]).map(([cat,name,s,pros,cons,img])=>{const p={i:RGP.length,name,s,cat,kb:1,notes:{pros,cons},img:`img/${img}.jpg?v=1`,ov:Math.round(s.reduce((a,b)=>a+b,0)/5*100)/100};RGP.push(p);PEOPLE.push(p);return p});
Object.assign(BR_K,{
 'ณัฐพจน์ จูฑะพันธุ์':{t:'Muscle Guy',wp:{n:'หมัดกล้ามโต',ic:'💪',k:'melee',d:44,fx:{knock:1,ls:.1}},ab:{n:'กล้วยโปรตีน',ic:'🍌',cd:8,e:{heal:100,grow:3}},ul:{n:'ปั๊มกล้าม',ic:'💪',e:{grow:5,dmgUp:[1.5,5],shield:80}}},
 'ธนาสิน เหล่าจารุวงศ์':{t:'Helper Guy',wp:{n:'ยื่นมือช่วย',ic:'🤝',k:'gun',d:26,cd:1,homing:1},ab:{n:'พร้อมช่วยเหลือ',ic:'🤝',cd:8,e:{heal:90,shield:60}},ul:{n:'หล่อพร้อมช่วย',ic:'✨',e:{healPct:.3,charm:2}}},
 'ณัฐภัทร ภักดีศุภผล':{t:'Big Daddy',wp:{n:'ตบไหล่',ic:'👑',k:'melee',d:32},ab:{n:'โทรหาพ่อ',ic:'📞',cd:9,e:{summon:[1,8,20]}},ul:{n:'พ่อใหญ่มาเอง',ic:'👑',e:{nuke:180,shield:120}}},
 'ยุทโธปกรณ์ สมคำเพชร':{t:'Soldier Guy',sp:1.05,wp:{n:'ปืนเล็กยาว',ic:'🔫',k:'gun',d:16,cd:.7},ab:{n:'จอมสอดแนม',ic:'🔭',cd:7,e:{dmgUp:[1.4,4],dash:2}},ul:{n:'รุกรบที่สุด',ic:'🎖️',e:{charge:[4,45]}}},
 'ปัณณวิชญ์ โล่ห์เลขา':{t:'Senior Guy',wp:{n:'สมุดเลคเชอร์',ic:'📘',k:'beam',d:22,cd:1.4,col:'#93c5fd'},ab:{n:'รักน้อง',ic:'💙',cd:8,e:{heal:80,cleanse:1}},ul:{n:'ทำงานดีที่สุด',ic:'📚',e:{quiz:[6,70]}}},
 'รุจน์สิริพล พุฒซ้อน':{t:'Underrated Guy',wp:{n:'หมัดงอน',ic:'😤',k:'melee',d:40,fx:{ls:.1}},ab:{n:'ขี้งอน',ic:'😤',cd:7,e:{invuln:1.5,heal:40}},ul:{n:'เก่งจริงซ่อนอยู่',ic:'🌟',e:{dmgUp:[2,6],grow:4}}},
 'อาชวิน เนียมสุวรรณ':{t:'Sharp Tongue Guy',wp:{n:'คำแรง',ic:'🗯️',k:'gun',d:32,cd:1.1,homing:1,fx:{conf:[.5,.8]}},ab:{n:'ปากดี',ic:'🗯️',cd:7,e:{silence:3}},ul:{n:'โดนแย่ง',ic:'💔',e:{dmgUp:[1.7,5],dash:3}}},
 'ธนันท์รัฐ นวศุภรัตน์':{t:'Roommate Guy',wp:{n:'หมอนฟาด',ic:'🛏️',k:'melee',d:34,fx:{knock:1}},ab:{n:'ทะเลาะรูมเมท',ic:'🗣️',cd:7,e:{argue:4,swipe:[30,3]}},ul:{n:'ถูกแย่งคืน',ic:'💔',e:{freeze:2,nuke:150}}},
 'เตชินท์ พุทธิจิตวิเศษ':{t:'Speedster',sp:1.25,wp:{n:'ฟันไว',ic:'⚡',k:'melee',d:16,multi:3},ab:{n:'0.07 ms',ic:'⚡',cd:5,e:{dash:2,invuln:.5}},ul:{n:'GG form',ic:'🎮',e:{dmgUp:[1.8,5],dash:4}}},
 'รัชพล ทองเนื้อแข็ง':{t:'Rich Guy',wp:{n:'โปรยแบงก์',ic:'💸',k:'gun',d:12,cd:1.2,c:3,spread:.25,fx:{ult:2}},ab:{n:'จ่ายหนัก',ic:'💳',cd:8,e:{shield:150}},ul:{n:'เงินหนา',ic:'💰',e:{summon:[3,8,18],shield:100}}},
 'วรปรัชญ์ พึ่งพงษ์':{t:'Smart Ape',wp:{n:'ทุบอก',ic:'🦍',k:'melee',d:34,fx:{knock:1}},ab:{n:'สมาร์ท',ic:'🧠',cd:7,e:{dmgUp:[1.4,4],heal:50}},ul:{n:'โหมด 🦍🦧',ic:'🦍',e:{grow:5,charge:[3,45]}}},
 'รสัณฌพ รุ่งสิริเมธากุล':{t:'Supporter',wp:{n:'แสงช่วยเหลือ',ic:'💚',k:'beam',d:24,cd:1.3,col:'#86efac',fx:{heal:6}},ab:{n:'ช่วยเหลือ',ic:'🤲',cd:7,e:{heal:100,cleanse:1}},ul:{n:'พร้อมช่วยทุกคน',ic:'💚',e:{revive:.5,heal:120}}},
 'มิ่งวรัชญ์ อุดมศรี':{t:'All-Rounder',wp:{n:'ยิ้มฟันสวย',ic:'😁',k:'gun',d:28,cd:1,homing:1},ab:{n:'ใจดี',ic:'😁',cd:7,e:{charm:2,heal:40}},ul:{n:'ขี้กลัวจนวิ่ง',ic:'😱',e:{invuln:2,dash:3,heal:100}}}});
Object.assign(BR_HP,{'ณัฐพจน์ จูฑะพันธุ์':1600,'ธนาสิน เหล่าจารุวงศ์':880,'ณัฐภัทร ภักดีศุภผล':1110,'ยุทโธปกรณ์ สมคำเพชร':1020,'ปัณณวิชญ์ โล่ห์เลขา':810,'รุจน์สิริพล พุฒซ้อน':1280,'อาชวิน เนียมสุวรรณ':1160,'ธนันท์รัฐ นวศุภรัตน์':1140,'เตชินท์ พุทธิจิตวิเศษ':1090,'รัชพล ทองเนื้อแข็ง':850,'วรปรัชญ์ พึ่งพงษ์':760,'รสัณฌพ รุ่งสิริเมธากุล':800,'มิ่งวรัชญ์ อุดมศรี':870});
Object.assign(FX,{
 'ณัฐพจน์ จูฑะพันธุ์':{pa:{n:'กล้ามโต',d:'ดาเมจ +10%',dmgUp:.1},ul:{n:'ปั๊มกล้าม',d:'ดาเมจ 30 + Muscle×3',dmg:[30,1,3]},qk:{n:'ตะกละโปรตีน',d:'10% แอบกินกล้วย เสียเทิร์น (ฟื้น 10 HP)',sleep:[.1,10]}},
 'ธนาสิน เหล่าจารุวงศ์':{pa:{n:'พร้อมช่วยเหลือ',d:'คริติคอล +8%',crit:.08},ul:{n:'ช่วยเหลือ',d:'ฟื้น HP 30% แล้วตั้งการ์ด',healPct:.3,guard:1},qk:{n:'สึม',d:'10% โจมตีพลาด',miss:.1}},
 'ณัฐภัทร ภักดีศุภผล':{pa:{n:'พ่อใหญ่',d:'รับดาเมจ −10%',inMul:.9},ul:{n:'พ่อใหญ่มาเอง',d:'ดาเมจ 32 + Social×3',dmg:[32,3,3]},qk:{n:'ใจถึง พึ่งพ่อ',d:'ดาเมจที่ทำ −10%',outMul:.9}},
 'ยุทโธปกรณ์ สมคำเพชร':{pa:{n:'ทหารที่สุด',d:'ดาเมจ +12%',dmgUp:.12},ul:{n:'รุกรบที่สุด',d:'โจมตี 3 ครั้ง ครั้งละ 12',hits:[3,12]},qk:{n:'จอมสอดแนม',d:'10% มัวสอดแนม เสียเทิร์น',skip:.1}},
 'ปัณณวิชญ์ โล่ห์เลขา':{pa:{n:'เก่ง ทำงานดี',d:'คริติคอล +15%',crit:.15},ul:{n:'รักน้อง',d:'ฟื้น HP 35% และรีเซ็ตคูลดาวน์',healPct:.35,resetCd:1},qk:{n:'เศร้าซึม',d:'10% โจมตีพลาด',miss:.1}},
 'รุจน์สิริพล พุฒซ้อน':{pa:{n:'เก่งจริงซ่อนอยู่',d:'HP ต่ำกว่าครึ่ง แรงขึ้น 25%',braveLow:.25},ul:{n:'เก่งจริง',d:'ดาเมจ 34 คริติคอลแน่นอน',dmg:[34],critSure:1},qk:{n:'ขี้งอน',d:'12% งอน เสียเทิร์น',skip:.12}},
 'อาชวิน เนียมสุวรรณ':{pa:{n:'ปากดี',d:'ดาเมจ +8%',dmgUp:.08},ul:{n:'ปากดีจนใบ้',d:'ดาเมจ 22 และทำให้มึน 1 เทิร์น',dmg:[22],stun:1},qk:{n:'เยอะจนพิมพ์ไม่หมด',d:'ดาเมจแกว่ง ±25%',wobble:.25}},
 'ธนันท์รัฐ นวศุภรัตน์':{pa:{n:'ถูกแย่ง',d:'HP ต่ำกว่าครึ่ง แรงขึ้น 15%',braveLow:.15},ul:{n:'ถูกแย่งคืน',d:'ดาเมจ 30 + Academic×2',dmg:[30,0,2]},qk:{n:'ทะเลาะกับรูมเมทเก่า',d:'รับดาเมจ +10%',inMul:1.1}},
 'เตชินท์ พุทธิจิตวิเศษ':{pa:{n:'Speed 0.07 ms',d:'หลบการโจมตี 15%',dodge:.15},ul:{n:'GG form',d:'โจมตี 4 ครั้ง ครั้งละ 9',hits:[4,9]},qk:{n:'เห็นแก่ตัว',d:'ดาเมจที่ทำ −10%',outMul:.9}},
 'รัชพล ทองเนื้อแข็ง':{pa:{n:'ร่ำรวย',d:'คริติคอล +10%',crit:.1},ul:{n:'เงินหนา',d:'ดาเมจ 28 + Workskill×2.5 แล้วตั้งการ์ด',dmg:[28,4,2.5],guard:1},qk:{n:'—',d:'—'}},
 'วรปรัชญ์ พึ่งพงษ์':{pa:{n:'หล่อ สมาร์ท',d:'คริติคอล +12%',crit:.12},ul:{n:'โหมด 🦍🦧',d:'ดาเมจ 32 + Social×3',dmg:[32,3,3]},qk:{n:'🦍🦧',d:'ดาเมจแกว่ง ±20%',wobble:.2}},
 'รสัณฌพ รุ่งสิริเมธากุล':{pa:{n:'ช่วยเหลือ',d:'รับดาเมจ −8%',inMul:.92},ul:{n:'พร้อมช่วยทุกคน',d:'ฟื้น HP 40% และดาเมจ 14',healPct:.4,dmg:[14]},qk:{n:'—',d:'—'}},
 'มิ่งวรัชญ์ อุดมศรี':{pa:{n:'ใจดี',d:'คริติคอล +10%',crit:.1},ul:{n:'ยิ้มฟันสวย',d:'ดาเมจ 28 + Social×2.5',dmg:[28,3,2.5]},qk:{n:'ขี้กลัว',d:'10% กลัวจนเสียเทิร์น',skip:.1}}});
/* tabs + acknowledgement */
(function(){const bar=document.querySelector('.tabs');if(!bar||!KB_ON)return;const ng=bar.querySelector('[data-c="ง"]');[['48','🎓 รุ่น 48']].forEach(([c,t])=>{const b=document.createElement('button');b.setAttribute('role','tab');b.dataset.c=c;b.innerHTML=`${t} <small></small><span class="ack-i" role="button" aria-label="ข้อมูลหมวดนี้">ⓘ</span>`;bar.insertBefore(b,ng);try{tabs.push(b);b.onclick=()=>setCat(c)}catch(e){}});try{tabCounts()}catch(e){}bar.classList.add('many');
 const st=document.createElement('style');st.textContent=`.tabs.many{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}.tabs.many button{font-size:14px;padding:8px 2px;line-height:1.25}.tabs.many small{display:block;font-size:11.5px}.tabs .ack-i{display:inline-block;margin-left:3px;font-size:11px;opacity:.7;padding:0 2px}
 .ack-ov{position:fixed;inset:0;z-index:300;background:rgba(15,8,12,.62);display:flex;align-items:center;justify-content:center;padding:18px}.ack-box{max-width:420px;width:100%;background:#fff8ee;color:#2a1a1e;border-radius:16px;padding:20px 18px 16px;box-shadow:0 12px 40px rgba(0,0,0,.35);line-height:1.6}.ack-box h3{margin:0 0 10px;font-size:1.1em}.ack-box p{margin:0 0 10px;font-size:.95em}.ack-box .en{font-size:.8em;color:#6b5a5f;border-top:1px solid #ead9cf;padding-top:8px}.ack-box button{width:100%;margin-top:6px;padding:12px;border:0;border-radius:12px;background:#3a2f8f;color:#fff;font:inherit;font-weight:700}`;document.head.appendChild(st)})();
function kbAcked(){try{return localStorage.getItem('kbAck')==='1'}catch(e){return false}}
function kbAck(then){if(document.querySelector('.ack-ov'))return;const o=document.createElement('div');o.className='ack-ov';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.innerHTML=`<div class="ack-box"><h3>📋 ก่อนดูข้อมูลประเภทนี้</h3><p>ข้อมูลในหมวดนี้ <b>จัดทำโดยผู้ร่วมจัดทำที่ไม่ประสงค์ออกนามทั้งหมด</b> ผู้สร้างแอปไม่ได้เป็นผู้คิดหรือเขียนข้อมูลส่วนนี้ เพียงนำมาแสดงในแอปเท่านั้น</p><p>คะแนน ข้อดี และข้อเสียทั้งหมดเป็นเพียง <b>เรื่องสมมติเพื่อความบันเทิง</b> ไม่ได้สะท้อนตัวตนจริงของใคร และผู้จัดทำ <b>ไม่มีเจตนาทำร้ายหรือดูหมิ่นผู้ใด</b></p><p>หากไม่สบายใจกับข้อมูลส่วนใดของตัวเอง แจ้งผู้จัดทำเพื่อแก้ไขหรือนำออกได้ทันที</p><p class="en">Everything in this category was written by an anonymous contributor. The app's creator did not come up with or write any of it, and only displays it in the app. All stats, pros and cons are fictional and for fun only, with no intention to harm or offend anyone. If you'd like anything about yourself changed or removed, just ask.</p><button type="button">รับทราบ</button></div>`;document.body.appendChild(o);const b=o.querySelector('button');b.focus();b.onclick=()=>{try{localStorage.setItem('kbAck','1')}catch(e){}o.remove();then&&then()}}
addEventListener('DOMContentLoaded',()=>{try{if(!KB_ON||localStorage.getItem('pcmNew')!=='1')return;localStorage.removeItem('pcmNew');const go=()=>{const intro=document.getElementById('intro');if(intro&&getComputedStyle(intro).display!=='none'&&!intro.classList.contains('out')){setTimeout(go,600);return}const t=document.createElement('div');t.className='ack-ov';t.innerHTML='<div class="ack-box" style="text-align:center"><div style="font-size:44px">🎓</div><h3>PCM48 · ปลดล็อกรุ่น 48</h3><p>🎓 แท็บใหม่ รุ่น 48 · '+ALLP().filter(p=>inCat(p,'48')).length+' คน</p><button type="button">ต่อไป</button></div>';document.body.appendChild(t);t.querySelector('button').onclick=()=>{t.remove();try{localStorage.removeItem('kbAck')}catch(e){}kbAck(null)}};setTimeout(go,800)}catch(e){}});
document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest)return;const btn=t.closest('.tabs button[data-c="48"]');if(!btn)return;if(t.closest('.ack-i')){e.stopPropagation();e.preventDefault();kbAck(null);return}if(!kbAcked()){e.stopPropagation();e.preventDefault();kbAck(()=>btn.click())}},true);
/* ---------- ➕ ทุน สธ. additions (26/11) ---------- */
Object.assign(BR_K,{
 'จิรรัตน์ พิสารวัฒนา':{t:'Striker Guy',sp:1.1,wp:{n:'ลูกยิง',ic:'⚽',k:'gun',d:24,cd:1.1,spd:420},ab:{n:'ด่าแรง',ic:'🗯️',cd:7,e:{silence:2,selfDmg:15}},ul:{n:'ยิงจุดโทษ',ic:'🥅',e:{penalty:220}},ps:{k:'jir',ic:'⚽',n:'ชอบฟุตบอล',d:'เร็วขึ้น 10% · ด่าแรง: ใช้สกิลเสีย HP 15'}},
 'ภัทรวิชญ์ คุ้มเปลี่ยน':{t:'Roommate Guy',wp:{n:'หมอนฟาด',ic:'🛏️',k:'melee',d:42,fx:{knock:1,ls:.1}},ab:{n:'คุยกับสาว',ic:'💬',cd:7,e:{charm:1.5}},ul:{n:'ปลุกรูมเมท',ic:'🦈',e:{summon:[2,5,22]}},ps:{k:'pat',ic:'🛏️',n:'รูมเมทภารุจ',d:'มีภารุจในสนาม (ฝ่ายไหนก็ได้) ดาเมจ +15%'}},
 'ปาณัสม์ หอมบุตร':{t:'Diligent Guy',wp:{n:'ตำราปา',ic:'📘',k:'gun',d:22,cd:1.1},ab:{n:'ทบทวน',ic:'📝',cd:8,e:{heal:60}},ul:{n:'เรียนเก่ง',ic:'🎓',e:{multiHit:[5,30]}},ps:{k:'pan',ic:'📈',n:'ขยัน',d:'ตีโดนแต่ละครั้งดาเมจ +2% (สูงสุด +20%) · โดนสตันรีเซ็ต'}},
 'ชัยวุฒิ เกียรติผดุงกุล':{t:'Dancer Guy',wp:{n:'แร็ปเปอร์',ic:'🎤',k:'pulse',d:22,cd:2,r:90,fx:{conf:[.5,.6]}},ab:{n:'เตะบอล',ic:'⚽',cd:6,e:{shoot:[3,22]}},ul:{n:'Dance Battle',ic:'🕺',e:{invuln:3,quake:70}},ps:{k:'chw',ic:'🕺',n:'เต้น · เตี้ย',d:'ขณะเคลื่อนที่ หลบ 12% · ตัวเล็กกว่าปกติ'}},
 'ทศพล แท่นหยู':{t:'Bunny Guy',wp:{n:'วิเคราะห์',ic:'🧠',k:'beam',d:22,cd:1.3,col:'#c4b5fd'},ab:{n:'กระโดดกระต่าย',ic:'🐰',cd:7,e:{dash:1.5,quake:35}},ul:{n:'เรียนเก่งจัด',ic:'📚',e:{freeze:1.5,nuke:80}},ps:{k:'tos',ic:'🐰',n:'ทำงานกลุ่มดี · 🐰',d:'เพื่อนร่วมทีมใกล้ๆ ดาเมจ +8% · บางทีกระโดดไปมา'}}});
Object.assign(FX,{
 'จิรรัตน์ พิสารวัฒนา':{pa:{n:'ชอบฟุตบอล',d:'หลบการโจมตี 10%',dodge:.1},ul:{n:'ยิงจุดโทษ',d:'ดาเมจ 30 + Muscle×3',dmg:[30,1,3]},qk:{n:'ด่าแรง',d:'ใช้โจมตีหนัก/สกิล เสีย HP 3',cost:3}},
 'ภัทรวิชญ์ คุ้มเปลี่ยน':{pa:{n:'รูมเมทภารุจ',d:'รับดาเมจ −8%',inMul:.92},ul:{n:'ปลุกรูมเมท',d:'โจมตี 3 ครั้ง ครั้งละ 11',hits:[3,11]},qk:{n:'ชอบคุยกับสาว',d:'10% มัวคุยกับสาว เสียเทิร์น',skip:.1}},
 'ปาณัสม์ หอมบุตร':{pa:{n:'ขยัน',d:'คริติคอล +10% · Ult +5 ทุกแอ็กชัน',crit:.1,enGain:5},ul:{n:'เรียนเก่ง',d:'ดาเมจ 28 + Academic×3',dmg:[28,0,3]},qk:{n:'ไม่ทราบ',d:'จุดอ่อนลับ: 8% ต่อเทิร์นเสีย Mana 20',mystery:[.08,20]}},
 'ชัยวุฒิ เกียรติผดุงกุล':{pa:{n:'เต้น',d:'หลบการโจมตี 12%',dodge:.12},ul:{n:'Dance Battle',d:'ดาเมจ 22 และทำให้มึน 1 เทิร์น',dmg:[22],stun:1},qk:{n:'เตี้ย',d:'ดาเมจที่ทำ −8%',outMul:.92}},
 'ทศพล แท่นหยู':{pa:{n:'เรียนเก่งจัด',d:'คริติคอล +15%',crit:.15},ul:{n:'เรียนเก่งจัด',d:'ดาเมจ 30 + Academic×3',dmg:[30,0,3]},qk:{n:'🐰',d:'10% กระโดดไปมา โจมตีพลาด',miss:.1}}});
Object.assign(RG_SK2,{
 'จิรรัตน์ พิสารวัฒนา':[{n:'ยิงไกล',d:'ดาเมจ 16 + Muscle×3',mp:25,cd:2,e:{dmg:[16,1,3]}},{n:'ด่าแรง',d:'ศัตรูใบ้ 1 เทิร์น แต่เสีย 8 HP',mp:20,cd:3,e:{silence:1,selfDmg:8}}],
 'ภัทรวิชญ์ คุ้มเปลี่ยน':[{n:'คุยกับสาว',d:'ศัตรูสับสน 2 เทิร์น',mp:25,cd:3,e:{conf:2}},{n:'ปลุกรูมเมท',d:'โจมตี 2 ครั้ง ครั้งละ 12',mp:25,cd:2,e:{hits:[2,12]}}],
 'ปาณัสม์ หอมบุตร':[{n:'ทบทวน',d:'ฟื้น HP 15% และ Mana +15',mp:15,cd:3,e:{healPct:.15,mana:15}},{n:'ขยัน',d:'ดาเมจ 12 + Workskill×3',mp:25,cd:2,e:{dmg:[12,4,3]}}],
 'ชัยวุฒิ เกียรติผดุงกุล':[{n:'เต้นหลบ',d:'หลบการโจมตีครั้งถัดไป และ Mana +15',mp:15,cd:3,e:{dodgeNext:1,mana:15}},{n:'แร็ป',d:'ดาเมจ 14 + Social×2.5 · 30% มึน',mp:25,cd:2,e:{dmg:[14,3,2.5],stunChance:.3}}],
 'ทศพล แท่นหยู':[{n:'ทำงานกลุ่ม',d:'ทั้งทีมโล่ 20%',mp:25,cd:3,e:{teamShield:.2}},{n:'เรียนเก่งจัด',d:'ดาเมจ 16 + Academic×3',mp:30,cd:2,e:{dmg:[16,0,3]}}]});
/* พรหมพิริยะ: นินทาลับหลัง */
try{const PN='พรหมพิริยะ อัครเศรษฐโชติ',P=RGP.find(p=>p.name===PN);if(P){P.notes.cons=(P.notes.cons||[]).concat(['นินทาลับหลัง'])}
 BR_K[PN].ab={n:'นินทาลับหลัง',ic:'🤫',cd:7,e:{cxAb:1}};BR_K[PN].cxK='prm';
 const f0=FX[PN];if(f0)FX[PN]={...f0,qk:{...f0.qk,n:f0.qk.n+' · นินทาลับหลัง',d:f0.qk.d+' · 10% โดนจับได้ เสียเทิร์น',skip:.1}};
 const sk=RG_SK2[PN];if(sk)sk[1]={n:'นินทาลับหลัง',d:'ดาเมจ 14 + Social×2 และศัตรูโจมตีอ่อนลง',mp:25,cd:3,e:{dmg:[14,3,2],atkDown:.6}}}catch(e){console.warn('prm',e)}
/* ---------- briefing intro ---------- */
(function(){
  const log=document.getElementById('log'),prog=document.getElementById('prog'),title=document.getElementById('btitle'),go=document.getElementById('start'),skip=document.getElementById('skip'),intro=document.getElementById('intro');
  const nG=PEOPLE.filter(p=>p.cat==='ง').length,nJ=PEOPLE.filter(p=>p.cat==='จ').length;
  const nW=10;
  const OLDL=[['> กำลังเชื่อมต่อฐานข้อมูลกองพัน','... ','[OK]','ok'],['> ยืนยันตัวตนผู้เข้าชม','... ','[ผ่าน]','ok'],['> ดึงแฟ้มประวัติผู้สมัคร','... ',`${PEOPLE.length} ราย`,'ok'],['> ระดับชั้นความลับ','  : ','สูงสุด','warn']];
  const NEWL=[['> โหลดข้อมูลนักเรียนรุ่น 49','... ','[OK]','ok'],['> ตรวจสอบผู้เล่น','... ','[ผ่าน]','ok'],['> โหลดตัวละคร','... ',`${PEOPLE.length} คน`,'ok'],
           [`  ├ ทุน ทบ. : ${nG} คน`,'',''],[`  ├ ทุน สธ. : ${nJ} คน`,'',''],[`  └ หญิงแห่ง 49 : ${PEOPLE.filter(p=>p.cat==='ญ').length} คน`,'',''],
           ['> ผู้บังคับบัญชา 🎖️','... ',`${nW} คน`,'ok'],['> โหมด: แบทเทิล · Brawl · Turn-based · Arcade · ฟุตบอล','... ','[พร้อม]','ok']];
  let TRANS=false;try{TRANS=localStorage.getItem('g49Intro')!=='1'}catch(e){}
  const clsT=intro.querySelector('.cls.top'),clsB=intro.querySelector('.cls.bot');
  const setNew=()=>{try{localStorage.setItem('g49Intro','1');localStorage.setItem('g49Seen','1')}catch(e){}if(clsT){clsT.dataset.t='PCM Game · รุ่น 49';clsT.textContent=clsT.dataset.t}if(clsB){clsB.dataset.t='PCM Game · รุ่น 49 · ทุกโหมด ทุกตัวละคร';clsB.textContent=clsB.dataset.t}{const h=document.getElementById('bhd');if(h)h.textContent='PCM Game · BOOT'}go.dataset.t='▶ เริ่มเกม';go.textContent=go.dataset.t;title.innerHTML='<span>เกม</span><span>49</span>'};
  const L=TRANS?OLDL.slice():NEWL;
  if(!TRANS)setNew();else{title.innerHTML='<span>โพยเลือกตั้ง</span><span>ฉบับ 🟩🚨</span>';if(clsT)clsT.textContent='เกม 49 · โพยเลือกตั้ง';go.textContent='▶ เปิดแฟ้ม'}
  try{heIntro(NEWL)}catch(e){}if(!TRANS){}try{hdIntroFx(intro,log,title,go,prog)}catch(e){}
  const seg=('Segmenter' in Intl)?new Intl.Segmenter('th',{granularity:'grapheme'}):null;
  const split=t=>seg?[...seg.segment(t)].map(x=>x.segment):Array.from(t);
  const fast=matchMedia('(prefers-reduced-motion: reduce)').matches||!O.anim;
  let done=false,timers=[];
  const tick=()=>{const d=new Date();document.getElementById('clock').textContent=d.toLocaleTimeString('th-TH',{hour12:false})};tick();const ck=setInterval(tick,1000);
  const esc2=t=>t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  function full(){return L.map(([a,b,c,k])=>esc2(a+b)+(c?`<span class="${k||''}">${esc2(c)}</span>`:'')).join('\n')}
  function finish(){if(done)return;done=true;timers.forEach(clearTimeout);if(TRANS){TRANS=false;L.splice(0,L.length,...NEWL);setNew();const sp=title.querySelector('.g49-st');sp&&sp.remove()}log.innerHTML=full();prog.style.width='100%';title.classList.add('on');go.classList.add('on');skip.classList.add('gone');try{heFx({L,log,title,go,intro,render:()=>{if(!dbg||dbg===-1)log.innerHTML=full()}})}catch(e){}try{hdSunday(intro,log,go,prog,full,L)}catch(e){}stream()}
  function later(fn,ms){timers.push(setTimeout(fn,ms))}
  function trans(html0){let html=html0.replace(/\n$/,'')+'\n';const put=(a,c,k)=>{html+=esc2(a)+(c?`<span class="${k||''}">${esc2(c)}</span>`:'')+'\n';log.innerHTML=html+'<span class="cur"></span>';log.scrollTop=log.scrollHeight};
    let t=0;later(()=>put('> การเลือกตั้งสิ้นสุดแล้ว 🗳️','',''),t+=200);later(()=>put('> ปิดแฟ้มผู้สมัคร... ','[CLOSED]','warn'),t+=700);
    later(()=>{const st=document.createElement('i');st.className='g49-st';st.textContent='ปิดหีบ';title.appendChild(st);intro.classList.add('g49-thud');setTimeout(()=>intro.classList.remove('g49-thud'),350)},t+=500);
    const R=['> rename โพยเลือกตั้ง → เกม 49','> แฟ้มผู้สมัคร → ตัวละคร','> ประเภท ง/จ → ทุน ทบ. / ทุน สธ.','> เพิ่มหมวด หญิงแห่ง 49',`> โหลดผู้บังคับบัญชา 🎖️ ${nW} คน`];
    t+=900;R.forEach(r=>later(()=>put(r,' [OK]','ok'),t+=170));
    const G='ฦฎฬ▮░αλΣΞ#@%กขฃคฅ',sp=()=>title.querySelectorAll('span');
    later(()=>{const st=title.querySelector('.g49-st');st&&st.remove();let k=0;const iv=setInterval(()=>{k++;sp().forEach((e,j)=>{const tg=j?'49':'เกม',n=Math.max(tg.length,Math.round(e.textContent.length*.8));e.textContent=Array.from({length:n},(_,i)=>k>7&&i<tg.length&&Math.random()<k/10?tg[i]:G[Math.floor(Math.random()*G.length)]).join('')});if(k>=10){clearInterval(iv)}},80);timers.push(iv)},t+=250);
    later(()=>{[clsT,clsB].forEach(c=>c&&c.classList.add('g49-flip'))},t+=300);
    later(()=>{setNew();title.classList.add('g49-gold');[clsT,clsB].forEach(c=>c&&c.classList.remove('g49-flip'))},t+=600);
    later(()=>{L.splice(0,L.length,...NEWL);TRANS=false;finish()},t+=900)}

  if(fast){finish();}
  else{
    let html='',t=500;
    L.forEach(([a,b,c,k],li)=>{
      const parts=split(a+b);
      parts.forEach(ch=>{t+=22;later(()=>{html+=esc2(ch);log.innerHTML=html+'<span class="cur"></span>'},t)});
      t+= c? 380:120;
      later(()=>{if(c)html+=`<span class="${k||''}">${esc2(c)}</span>`;html+='\n';log.innerHTML=html+'<span class="cur"></span>';prog.style.width=((li+1)/L.length*100)+'%'},t);
      t+=160;
    });
    later(()=>{log.innerHTML=html.replace(/\n$/,'')+'\n<span class="cur"></span>';title.classList.add('on')},t+250);
    later(()=>TRANS?trans(html):finish(),t+900);
    intro.addEventListener('click',e=>{if(e.target!==go)finish()});
  }
  var dbg=null;
  function stream(){if(fast||dbg)return;const base=full(),lines=[],P=PEOPLE,pk=a=>a[Math.floor(Math.random()*a.length)];
    const ts=()=>{const d=new Date();return d.toLocaleTimeString('th-TH',{hour12:false})+'.'+String(d.getMilliseconds()).padStart(3,'0')};
    const gen=[()=>{const p=pk(P),i=Math.floor(Math.random()*5);return ['[SCAN]',`แฟ้ม ${p.name.split(' ')[0]} · ${LABELS[i]} = ${p.s[i]}`,'ok']},
      ()=>['[NET]',`ping กองพัน … ${20+Math.floor(Math.random()*80)}ms`,''],
      ()=>['[MEM]',`cache แฟ้ม ${Math.floor(Math.random()*900)+100}KB`,''],
      ()=>{const p=pk(P);return ['[DBG]',`คำนวณค่าเฉลี่ย ${p.name.split(' ')[0]} → ${p.ov}`,'']},
      ()=>['[SYS]',`ตัวลับ … ${SECRET.length+8} ตัวถูกเข้ารหัส`,'warn'],
      ()=>['[OK]',pk(['ซิงก์โหมดแบทเทิล','โหลดแผนที่ Brawl','เตรียมสนาม Attack on Thos','ตรวจสอบเด็คป้อม','อัปเดตตารางค่าพลัง']),'ok'],
      ()=>['[TRACE]',`เทียบคู่ ${pk(P).name.split(' ')[0]} × ${pk(P).name.split(' ')[0]}`,'']];try{heGen(gen)}catch(e){}
    const add=()=>{if(intro.hidden||!intro.isConnected||getComputedStyle(intro).display==='none'){clearTimeout(dbg);return}
      const [tag,msg,k]=pk(gen)();lines.push(`<span class="dbg">${esc2(ts())}</span> ${k?`<span class="${k}">${esc2(tag)}</span>`:esc2(tag)} ${esc2(msg)}`);if(lines.length>6)lines.shift();
      log.innerHTML=full()+'\n'+lines.join('\n')+'<span class="cur"></span>';log.scrollTop=log.scrollHeight;dbg=setTimeout(add,250+Math.random()*550)};
    dbg=setTimeout(add,500)}
  go.addEventListener('click',()=>{clearInterval(ck);clearTimeout(dbg);dbg=-1});
})();

/* init */
let start='pink';
try{const s=localStorage.getItem('card-theme');if(s&&(THEMES[s]||s==='custom'))start=s;const c=JSON.parse(localStorage.getItem('card-custom')||'null');if(c&&c.a&&c.b)custom=c}catch(e){}
const ca=document.getElementById('ca'),cbx=document.getElementById('cb');ca.value=custom.a;cbx.value=custom.b;
ca.oninput=()=>{custom.a=ca.value;applyTheme('custom')};cbx.oninput=()=>{custom.b=cbx.value;applyTheme('custom')};
applyTheme(start);
q.oninput=render;sort.onchange=render;applyOpts(false);setCat(cat);
