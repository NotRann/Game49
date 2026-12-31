/* archive_data.js — the index of the DOSSIER archive. Universe: PCM_ORIGINAL.
   It holds no text about anybody and no rule of its own. People come from ALLP() (who may be seen now), callsigns and units from dossier.js (DZ),
   the count of sealed lines from dz_folder2.js (DZ2.needs), the events from the recaps of the stories (V27.story), which tell only what was played, pairs from the registers of the game (V27.SYN / V27.RIV, BR_TEAM, BR_RIV).
   Whoever is not in ALLP() has no record here: no name, no picture, no count. A paper that is locked is listed by its kind, with what opens it, never with a word of what it says.
   A new person, pair or unit needs no entry in this file. A new kind of paper is one line in KIND. */
(function(){'use strict';
const G=n=>{try{return(0,eval)(n)}catch(e){}},T=(f,d)=>{try{const v=f();return v==null?d:v}catch(e){return d}};
/* the papers of a folder, in their order. code: the end of the file number */
const KIND={
 id:{code:'ID',en:'IDENTITY',th:'ประจำตัว'},bio:{code:'BIO',en:'BIOGRAPHY',th:'ชีวประวัติ'},eval:{code:'EVAL',en:'ASSESSMENT',th:'ผลประเมิน'},
 kit:{code:'EQP',en:'EQUIPMENT',th:'อุปกรณ์'},field:{code:'FLD',en:'FIELD RECORDS',th:'บันทึกภาคสนาม'},forms:{code:'VAR',en:'VARIANTS',th:'ร่าง'}};
const OPEN=Object.keys(KIND);

const base=p=>(G('FAM_OF')||{})[p.name]||p.name;
const real=p=>p.pcm&&p.real?p.real:p.name;
const cats=()=>[...document.querySelectorAll('.tabs button[data-c]')].filter(b=>!b.hidden).map(b=>{const n=[...b.childNodes].filter(x=>x.nodeType===3).map(x=>x.textContent).join(' ').trim();return{c:b.dataset.c,n:/^50/.test(b.dataset.c)?'PCM50 '+n:n}});
const gen=c=>c==='48'?'48':/^50/.test(c)?'50':'49';

let C=null,at=0;
/* everybody who may be seen, once. Read again when something may have changed (every opening of a page) */
function all(fresh){if(C&&!fresh&&Date.now()-at<4000)return C;at=Date.now();
 const L=T(()=>window.ALLP(),[])||[],CT=cats(),inCat=G('inCat'),un=new Set(T(()=>G('secUnlocked')(),[])),Wm=T(()=>G('brWins')(),{})||{},WIN=G('WIN')||{},winOf=G('winOf'),O=G('O')||{},R=[],by=new Map();
 L.forEach(p=>{const c=CT.find(x=>T(()=>inCat(p,x.c),false));if(!c)return;/* a variant: it hangs on the one it belongs to */
  const u=T(()=>DZ.sq(p),null),w=T(()=>winOf(p),null),r={p,i:p.i,name:p.name,real:real(p),call:T(()=>DZ.call(p),''),cat:c.c,catN:c.n,gen:gen(c.c),no:DZ.no(p),beta:!!p.betaS,dev:T(()=>DZ.dev(p),false),uniq:!!p.uniq,cls:T(()=>G('brClassOf')(p),''),kit:p.betaS?'':T(()=>DZ.kit(p),''),
   unit:T(()=>DZ.unit(p),''),sq:u?u.w:/* his own unit has nobody else */T(()=>DZ.dev(p),false)?'Zulu':'',team:u?u.t:0,role:u?u.role:'',lead:u&&u.plt?u.plt.name:'',cmd:w?w[1]:0,hid:(O.hidden||[]).includes(p.i),fav:(O.favs||[]).includes(p.i),th:p.th||T(()=>G('thumbSrc')(p),p.img),img:p.img,forms:[],nf:0};
  R.push(r);by.set(p.name,r)});
 const F=G('FAM_OF')||{},RGP=G('RGP')||[];
 Object.entries(F).forEach(([f,b])=>{if(f===b)return;const r=by.get(b);if(!r||!RGP.some(q=>q.name===f))return;r.nf++;if(un.has(f)||L.some(q=>q.name===f)){const q=RGP.find(x=>x.name===f);if(q)r.forms.push({name:f,i:q.i,p:q,img:q.img,th:T(()=>G('thumbSrc')(q),q.img),un:un.has(f)})}});
 C={R,by,Wm,cats:CT,form:n=>{for(const r of R){const f=r.forms.find(x=>x.name===n);if(f)return[r,f]}return null}};return C}
const rec=n=>all().by.get(n)||null;

/* the sealed lines of a biography: from how many wins each opens. Read once for each person; the wins are read every time */
const NEED=new Map(),full=()=>!!(window.DZ2&&DZ2.all());
function lines(r){if(r.beta||!window.DZ2)return{open:0,all:0,next:0,left:0,w:0};let n=NEED.get(r.name);if(!n){n=T(()=>DZ2.needs(r.p,DZ.paras(r.p)),[]);NEED.set(r.name,n)}
 const w=all().Wm[r.name]||0,o=full()?n.length:n.filter(x=>w>=x).length,nx=n[o]||0;return{open:o,all:n.length,next:nx,left:nx?nx-w:0,w}}
/* the papers in the folder of one person. part: how much of it can be read: lines of the biography, variants that were found */
function docs(r){if(r._d)return r._d;const K=(r.beta?['id','kit']:['id','bio','eval','kit','field']).concat(r.nf?['forms']:[]),l=lines(r);
 return r._d=K.map(k=>{const p=k==='bio'?[l.open,l.all]:k==='forms'?[r.forms.length,r.nf]:null;return{k,r,no:r.no+'/'+KIND[k].code,part:p&&p[1]?p:null,full:!p||p[0]>=p[1],next:k==='bio'?l.next:0,left:k==='bio'?l.left:0}})}
const doc=(r,k)=>docs(r).find(d=>d.k===k);

/* pairs. The two registers of the dossier first, then what the Codex of the game shows about the same people */
const RIVN={ex:'อดีตรูมเมท',fr:'คู่ปรับเพื่อนซี้'};let P=null,Pof=null;
function pairs(){const A=all();if(P&&Pof===A)return P;Pof=A;const M=new Map(),S=T(()=>V27.SYN,{}),V=T(()=>V27.RIV,{});
 const put=(k,a,b)=>{const x=A.by.get(a),y=A.by.get(b);if(!x||!y||x===y)return null;/* one of them has not been found: no record, not even an empty one */
  const key=k+'|'+[a,b].sort().join('|');let o=M.get(key);if(!o){o={k,id:key,a:x,b:y,ab:false,ba:false,n:'',ic:'',d:'',tag:'',ma:'',mb:'',beta:x.beta||y.beta};M.set(key,o)}return o};
 const dir=(k,m)=>Object.entries(m).forEach(([a,b])=>{const o=put(k,a,b);if(o){if(o.a.name===a)o.ab=true;else o.ba=true}});
 dir('SYN',S);dir('RIV',V);
 (G('BR_TEAM')||[]).forEach(t=>{if(t.mem.length!==2)return;const o=put('SYN',t.mem[0],t.mem[1]);if(o&&!o.n){o.n=t.n;o.ic=t.ic;o.d=t.d}});
 (G('BR_RIV')||[]).forEach(r=>{const o=put('RIV',r[0],r[1]);if(!o||o.src)return;o.src=1;const nm=x=>x&&typeof x==='object'?x.n:typeof x==='string'?x:'',sw=o.a.name!==r[0];if(r[5]==='beta'){o.d=nm(r[3]);return}o.tag=RIVN[r[4]]||(r[5]==='ai'?'AI generated':'');o.ma=nm(sw?r[3]:r[2]);o.mb=nm(sw?r[2]:r[3])});
 P=[...M.values()];P.forEach((o,i)=>{o.no=o.k+'-'+String(i+1).padStart(3,'0');o.reg=o.ab||o.ba});return P}
const pairsOf=n=>pairs().filter(o=>o.a.name===n||o.b.name===n);

/* units: platoon → teams, as squad and dossier have them */
function units(){const m=new Map();all().R.forEach(r=>{if(!r.sq)return;let u=m.get(r.sq);if(!u){u={w:r.sq,L:[],T:new Map()};m.set(r.sq,u)}u.L.push(r);const t=u.T.get(r.team)||[];t.push(r);u.T.set(r.team,t);if(r.role==='plt')u.lead=r});
 return[...m.values()].sort((a,b)=>a.w<b.w?-1:1)}

const LSj=(k,d)=>T(()=>JSON.parse(localStorage.getItem(k)),d);

/* ---- events: what the stories of the campaign have told so far. The text is the game's own recap; a chapter that was not played is not in it, so it cannot be here either.
   when: where it stands in the story, in the words of the story. Real dates belong to the log below and never mix with it */
const STORY=[{k:'hx',no:'Q2',t:'he.exe',im:'b_hexe',when:'เรื่องคู่ขนาน ไม่ระบุเวลา'},{k:'kd',no:'Q3',t:'Kardia',im:'b_kardia',when:'คืนหลังวันเลือกตั้ง'},{k:'lt',no:'Q4',t:'ด้ายสุดท้าย',im:'b_lt',when:'สิบสองปีหลังจาก Kardia'},{k:'q5',no:'Q5',t:'หมึกสุดท้าย',im:'b_li',when:'หลังด้ายสุดท้าย'},{k:'q6',no:'Q6',t:'THE DEAD FREQUENCY',im:'b_q6',when:'ยังไม่ทราบตำแหน่งในลำดับเวลา'}];
const Q6T=['FIRST RING','THE INSPECTOR','NO VACANCY','AFTER HOURS','MISSING FRAMES','PLAYBACK','THE HOST','FALSE ADDRESS'];
let Ev=null;
function events(){if(Ev)return Ev;return Ev=STORY.map(s=>{const o=Object.assign({pages:[],now:'',next:''},s);
  if(s.k==='q6'){const d=LSj('g49_q6',null)||{},m=(d.progress&&d.progress.missions)||{};Object.keys(m).sort().forEach(i=>{const n=+i.slice(1);if(m[i]&&m[i].done)o.pages.push({t:'Mission '+String(n).padStart(2,'0')+(Q6T[n-1]?' · '+Q6T[n-1]:''),x:'ผ่านแล้ว'+(m[i].rank?' อันดับ '+m[i].rank:'')})});if(o.pages.length&&(d.tapes||[]).length)o.now='เทปที่เก็บได้ '+d.tapes.length+' ม้วน'}
  else{const b=document.createElement('template');b.innerHTML=T(()=>V27.story.recap(s.k),'');[...b.content.querySelectorAll('h4')].forEach(h=>{const q=h.nextElementSibling,t=h.textContent.trim();if(!q)return;q.querySelectorAll('br').forEach(e=>e.replaceWith('\n'));const x=q.textContent.trim();if(t==='ตอนนี้')o.now=x;else o.pages.push({t,x})});
   if(o.pages.length)o.next=[...b.content.querySelectorAll('.rc-l')].map(e=>e.textContent.replace(/^🔒\s*/,'').trim())[0]||''}
  return o}).filter(o=>o.pages.length)}
const event=k=>events().find(o=>o.k===k)||null;

/* who is named in a text: first names of people who have a file. Longest first, so ภูมิ is not found inside ภูมิพัฒน์; names that are also everyday words count only when they stand alone */
const WORD=['พร้อม','นที','ภูมิ','บูรพา'],ALIAS={'แทลลี่':'Tally'};let Nm=null,NmOf=null;
function named(x,not){const A=all();if(NmOf!==A){NmOf=A;const m=new Map();A.R.forEach(r=>{if(r.beta||r.gen!=='49'&&!r.uniq)return;const f=r.real.split(' ')[0];if(f.length>2&&!m.has(f))m.set(f,r)});Object.entries(ALIAS).forEach(([a,n])=>{const r=A.by.get(n);if(r)m.set(a,r)});
  const L=[...m.keys()].sort((a,b)=>b.length-a.length),q=t=>t.replace(/[.*+?^${}()|[\]\\#]/g,'\\$&');Nm={m,re:L.length?new RegExp('(?<![เแโใไ])(?:'+L.map(f=>WORD.includes(f)?'(?<![\\u0e00-\\u0e7f])'+q(f)+'(?![\\u0e00-\\u0e7f])':q(f)).join('|')+')','g'):null}}
 const o=[];if(Nm.re)for(const f of String(x).match(Nm.re)||[]){const r=Nm.m.get(f);if(r&&r!==not&&!r.hid&&!o.includes(r))o.push(r)}return o}
const eventNames=o=>named(o.pages.map(p=>p.x).join('\n')+'\n'+o.now);
const eventsOf=r=>events().filter(o=>eventNames(o).includes(r));

/* ---- the log: when this player came to know something. New since the archive learned to write dates; what was known before is kept as known, without a date.
   pcmDzLog {v, base: how much was known at the start, b:{name: lines open}, f:[variants], p:[people], s:[story pages], L:[[key, time, read]]}. Only added to, never needed for anything else */
const LK='pcmDzLog';let Lg=null;
function known(){const A=all(),o={b:{},f:[],p:[],s:[]};A.R.forEach(r=>{if(!r.beta){const l=lines(r),n=full()?(NEED.get(r.name)||[]).filter(x=>l.w>=x).length:l.open;if(n)o.b[r.name]=n}r.forms.forEach(f=>f.un&&o.f.push(f.name));if(r.uniq)o.p.push(r.name)});events().forEach(e=>e.pages.forEach(p=>o.s.push(e.k+'|'+p.t)));return o}
function log(){if(!Lg){Lg=LSj(LK,null);if(!Lg||Lg.v!==1||!Array.isArray(Lg.L))Lg=null}return Lg}
const save=()=>{try{localStorage.setItem(LK,JSON.stringify(Lg))}catch(e){}};
function sync(){const k=known();if(!log()){Lg={v:1,base:Object.values(k.b).reduce((a,b)=>a+b,0)+k.f.length+k.p.length+k.s.length,...k,L:[]};save();return 0}
 const t=Date.now(),N=[];Object.entries(k.b).forEach(([n,c])=>{for(let i=(Lg.b[n]||0)+1;i<=c;i++)N.push('b|'+n+'|'+i);if(c>(Lg.b[n]||0))Lg.b[n]=c});
 for(const x of['f','p','s']){const S=new Set(Lg[x]||(Lg[x]=[]));k[x].forEach(n=>{if(!S.has(n)){N.push(x+'|'+n);Lg[x].push(n)}})}
 if(N.length){Lg.L=N.map(n=>[n,t,0]).concat(Lg.L).slice(0,200);save()}return N.length}
/* one entry as something to show and to open; null when whoever it is about cannot be shown */
function entry(e){const[k,t,rd]=e,i=k.indexOf('|'),x=k[0],v=k.slice(i+1);
 if(x==='b'){const j=v.lastIndexOf('|'),r=rec(v.slice(0,j));return r&&!r.hid?{r,k:'bio',t:'ชีวประวัติ บรรทัดปิดผนึกที่ '+v.slice(j+1),at:t,rd}:null}
 if(x==='f'){const f=all().form(v);return f&&!f[0].hid?{r:f[0],k:'forms',t:'ร่างใหม่',x:v,at:t,rd}:null}
 if(x==='p'){const r=rec(v);return r&&!r.hid?{r,k:'id',t:'แฟ้มใหม่',at:t,rd}:null}
 const j=v.indexOf('|'),o=event(v.slice(0,j)),n=o?o.pages.findIndex(p=>p.t===v.slice(j+1)):-1;return n>=0?{ev:o,pg:n,t:v.slice(j+1),at:t,rd}:null}
const entries=()=>(log()?Lg.L:[]).map(entry).filter(Boolean),fresh=()=>entries().filter(e=>!e.rd);
/* read: a paper of a person, or one page of an event */
function seen(f){let c=0;if(log())Lg.L.forEach(e=>{if(!e[2]){const x=entry(e);if(x&&f(x)){e[2]=1;c=1}}});if(c)save();return c}
const isNew=(r,k)=>fresh().some(e=>e.r===r&&(!k||e.k===k));

/* what is not complete yet, the closest first: among those one has begun to play */
function open_(n){return all().R.filter(r=>!r.beta&&!r.hid).map(r=>({r,l:lines(r)})).filter(x=>x.l.next&&x.l.w>0).sort((a,b)=>a.l.left-b.l.left||b.l.w-a.l.w).slice(0,n)}
const RK='pcmDzRecent';
function recent(){return(LSj(RK,[])||[]).map(x=>({r:rec(x.n),k:x.k})).filter(x=>x.r)}
function read(n,k){try{const L=(LSj(RK,[])||[]).filter(x=>x.n!==n);L.unshift({n,k});localStorage.setItem(RK,JSON.stringify(L.slice(0,12)))}catch(e){}const r=rec(n);if(r&&k)seen(e=>e.r===r&&e.k===k)}
function count(){let o=0,t=0;all().R.forEach(r=>{const l=lines(r);o+=l.open;t+=l.all});return{open:o,all:t,full:full()}}

/* evidence: photographs of everybody who was found, and the pictures of the stories that were begun */
function photos(){const o=[];all().R.forEach(r=>{if(r.hid)return;o.push({r,img:r.img,th:r.th,t:r.real,no:r.no+'/PH-01'});r.forms.forEach((f,i)=>f.un&&o.push({r,f,img:f.img,th:f.th,t:f.name,no:r.no+'/PH-'+String(i+2).padStart(2,'0')}))});return o}
const album=r=>photos().filter(x=>x.r===r),scenes=()=>events().map(e=>({ev:e,img:`img/menu/${e.im}.jpg`,th:`img/menu/${e.im}.jpg`,t:e.t,no:e.no+'/IMG-01'}));

/* search. Only what a reader may see anyway: names, callsigns, numbers, units, kinds of papers. Nothing is taken out of a paper */
const norm=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
const hay=r=>r._h||(r._h=norm([r.real,r.name,r.call,r.kit,r.no,r.unit,r.sq,r.catN,'pcm'+r.gen,r.beta?'beta':'',r.cmd?'ผู้บังคับบัญชา':'',(T(()=>G('BR_CLS')[r.cls].n,'')),...r.forms.map(f=>f.name)].join(' · ')));
const match=(h,q)=>q.split(' ').every(w=>h.includes(w));
function search(q){q=norm(q);if(!q)return null;const R=all().R.filter(r=>!r.hid),ppl=R.filter(r=>match(hay(r),q)),pr=pairs().filter(o=>!o.a.hid&&!o.b.hid&&match(norm([o.no,o.k,o.n,o.tag,o.a.call,o.b.call,o.a.real,o.b.real].join(' ')),q)),un=units().filter(u=>match(norm([u.w,u.lead?u.lead.call:'',(G('UNIT_LORE')||{})[u.w]?[G('UNIT_LORE')[u.w].sp,G('UNIT_LORE')[u.w].en].join(' '):''].join(' ')),q));
 /* a paper answers to its kind, its number, or to the kind together with a name */
 const W=q.split(' '),kd=Object.keys(KIND).map(k=>[k,norm(KIND[k].en+' '+KIND[k].th+' '+KIND[k].code)]),dc=[];
 for(const r of R)for(const[k,h]of kd){const d=doc(r,k);if(!d)continue;const hs=h+' '+norm(d.no)+' '+(d.part?d.full?'ครบแล้ว':'ยังไม่ครบ':''),kw=W.filter(w=>hs.includes(w)&&!hay(r).includes(w));if(kw.length&&W.every(w=>hs.includes(w)||hay(r).includes(w)))dc.push(d)}
 return{ppl,pr,un,dc,ev:events().filter(o=>match(norm([o.no,o.t,...o.pages.map(p=>p.t)].join(' ')),q))}}
window.ARCD={KIND,OPEN,all(f){if(f)Ev=null;return all(f)},rec,docs,doc,lines,pairs,pairsOf,units,events,event,eventNames,eventsOf,named,log,sync,entries,fresh,seen,isNew,open:open_,recent,read,count,photos,album,scenes,search,norm,hay,match,base,T,G,reset(){C=null;P=null;Ev=null}};
/* the log is written when something may have changed: the archive opens (archive.js), or the saves that count look different, asked every 20 seconds and only in a quiet moment */
const SAVES=['brWins','kd1','kdEndings','g49_lt','g49_lt2','g49_q5','g49_q6','hxProg','secFound','secAll','g49q','xmGifts'];let fp='';
const look=()=>{const f=SAVES.map(k=>{const v=T(()=>localStorage.getItem(k),'');return v?v.length+v.slice(-40):''}).join('|');if(f===fp)return;const go=()=>{fp=f;T(()=>{C=null;P=null;Ev=null;sync()})};window.requestIdleCallback?requestIdleCallback(go,{timeout:8000}):setTimeout(go,50)};
/* before that the rest of the game is not there yet, and what is known would be read too small */let up=0;ARCD.ready=()=>up;
addEventListener('load',()=>setTimeout(()=>{up=1;look();setInterval(()=>{if(!document.hidden)look()},20000)},2500));
})();
