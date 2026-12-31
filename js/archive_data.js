/* archive_data.js — the index of the DOSSIER archive. Universe: PCM_ORIGINAL.
   It holds no text about anybody and no rule of its own. People come from ALLP() (who may be seen now), callsigns and units from dossier.js (DZ),
   clearances from dz_folder2.js (DZ2.gate), pairs from the registers of the game (V27.SYN / V27.RIV, BR_TEAM, BR_RIV).
   Whoever is not in ALLP() has no record here: no name, no picture, no count. A paper that is locked is listed by its kind, with what opens it, never with a word of what it says.
   A new person, pair or unit needs no entry in this file. A new kind of paper is one line in KIND. */
(function(){'use strict';
const G=n=>{try{return(0,eval)(n)}catch(e){}},T=(f,d)=>{try{const v=f();return v==null?d:v}catch(e){return d}};
/* the papers of a folder, in their order. code: the end of the file number. gate: the key DZ2 decides about */
const KIND={
 id:{code:'ID',en:'IDENTITY',th:'ประจำตัว'},bio:{code:'BIO',en:'BIOGRAPHY',th:'ชีวประวัติ'},eval:{code:'EVAL',en:'ASSESSMENT',th:'ผลประเมิน'},
 kit:{code:'EQP',en:'EQUIPMENT',th:'อุปกรณ์'},field:{code:'FLD',en:'FIELD RECORDS',th:'บันทึกภาคสนาม'},forms:{code:'VAR',en:'VARIANTS',th:'ร่าง'},
 case:{code:'CASE',en:'UNRESOLVED CASE',th:'แฟ้มคดีค้าง',gate:'case'},net:{code:'NET',en:'ASSOCIATES',th:'ข่าวกรองความสัมพันธ์',gate:'relationship'},psy:{code:'OBS',en:'OBSERVER FILE',th:'ประวัติทางจิตวิทยา',gate:'psych'}};
const SECRET=['case','net','psy'],OPEN=['id','bio','eval','kit','field','forms'];
/* what the unlock ledger of the dossier calls them */
const byGate=g=>SECRET.find(k=>KIND[k].gate===g);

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

/* the papers in the folder of one person, with their clearance */
function docs(r){if(r._d)return r._d;const K=(r.beta?['id','bio','eval','kit']:['id','bio','eval','kit','field']).concat(r.nf?['forms']:[],SECRET),x=T(()=>DZ.ctx(r.p,all().Wm),null);
 return r._d=K.map(k=>{const g=KIND[k].gate,s=g&&x?DZ2.gate(g,x):null,I=g&&DZ2.intel.find(i=>i.key===g);return{k,r,no:r.no+'/'+KIND[k].code,open:!g||!!(s&&s.open),secret:!!g,have:s?s.have:0,need:s?s.need:0,what:I?I.what:'',raw:s&&s.raw||0}})}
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
/* the ledger of the dossier, newest first: which seals were broken, in the order it happened */
function found(n){const out=[];if(!window.DZ2)return out;const A=all();for(const k of Object.keys(DZ2.paid()||{}).reverse()){const[t,nm,x]=k.split('|');const f=A.by.get(nm);if(!f)continue;if(t==='intel'){const d=byGate(x);d&&out.push({r:f,k:d,t:KIND[d].th})}else if(t==='bio')out.push({r:f,k:'bio',t:'บรรทัดในชีวประวัติ'});else if(t==='psy')out.push({r:f,k:'psy',t:'ผนึกในประวัติทางจิตวิทยา'});if(out.length>=n)break}return out}
/* cleared, but never opened */
function fresh(n){const out=[];if(!window.DZ2||DZ2.all())return out;const pd=DZ2.paid()||{};for(const r of all().R){if(r.beta||r.uniq||r.dev||r.hid)continue;for(const d of docs(r))if(d.secret&&d.open&&!pd['intel|'+r.name+'|'+KIND[d.k].gate]){out.push(d);if(out.length>=n)return out}}return out}
/* the locked paper that is closest to being cleared */
function nearest(){let b=null,s=0;for(const r of all().R){if(r.beta||r.uniq||r.hid)continue;for(const d of docs(r))if(d.secret&&!d.open&&d.have/d.need>s){s=d.have/d.need;b=d}}return b}
const RK='pcmDzRecent';
function recent(){return(LSj(RK,[])||[]).map(x=>({r:rec(x.n),k:x.k})).filter(x=>x.r)}
function read(n,k){try{const L=(LSj(RK,[])||[]).filter(x=>x.n!==n);L.unshift({n,k});localStorage.setItem(RK,JSON.stringify(L.slice(0,12)))}catch(e){}}
function count(){let o=0,t=0;all().R.forEach(r=>r.beta||docs(r).forEach(d=>{if(d.secret){t++;d.open&&o++}}));return{open:o,all:t,full:!!(window.DZ2&&DZ2.all())}}

/* evidence: photographs of everybody who was found, and the sealed addenda. What is under a seal is named only when it has been broken or can be */
function photos(){const o=[];all().R.forEach(r=>{if(r.hid)return;o.push({r,img:r.img,th:r.th,t:r.real,no:r.no+'/PH-01'});r.forms.forEach((f,i)=>f.un&&o.push({r,f,img:f.img,th:f.th,t:f.name,no:r.no+'/PH-'+String(i+2).padStart(2,'0')}))});return o}
function seals(){const S=T(()=>DZ2.seals(),[]),o={done:[],ready:[],shut:0};all().R.forEach(r=>{if(r.beta||r.hid)return;const d=doc(r,'psy');if(S.includes(r.name))o.done.push(r);else if(d&&d.open&&(DZ2.all()||d.raw>=14||r.uniq||r.dev))o.ready.push(r);else o.shut++});return o}
const artOf=r=>{const s=r.p.s||[];let t=0;s.forEach((v,i)=>{if(v>s[t])t=i});return(window.DZ2&&DZ2.art[t])||{en:'',th:''}};

/* search. Only what a reader may see anyway: names, callsigns, numbers, units, kinds of papers. Nothing is taken out of a paper */
const norm=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim();
const hay=r=>r._h||(r._h=norm([r.real,r.name,r.call,r.kit,r.no,r.unit,r.sq,r.catN,'pcm'+r.gen,r.beta?'beta':'',r.cmd?'ผู้บังคับบัญชา':'',(T(()=>G('BR_CLS')[r.cls].n,'')),...r.forms.map(f=>f.name)].join(' · ')));
const match=(h,q)=>q.split(' ').every(w=>h.includes(w));
function search(q){q=norm(q);if(!q)return null;const R=all().R.filter(r=>!r.hid),ppl=R.filter(r=>match(hay(r),q)),pr=pairs().filter(o=>!o.a.hid&&!o.b.hid&&match(norm([o.no,o.k,o.n,o.tag,o.a.call,o.b.call,o.a.real,o.b.real].join(' ')),q)),un=units().filter(u=>match(norm(u.w+' '+(u.lead?u.lead.call:'')),q));
 /* a paper answers to its kind, its number, or to the kind together with a name */
 const W=q.split(' '),kd=Object.keys(KIND).map(k=>[k,norm(KIND[k].en+' '+KIND[k].th+' '+KIND[k].code+(KIND[k].gate?' classified ลับ':''))]),dc=[];
 for(const r of R)for(const[k,h]of kd){const d=doc(r,k);if(!d)continue;const hs=h+' '+norm(d.no)+' '+(d.secret?d.open?'เปิดแล้ว':'ล็อก':''),kw=W.filter(w=>hs.includes(w)&&!hay(r).includes(w));if(kw.length&&W.every(w=>hs.includes(w)||hay(r).includes(w)))dc.push(d)}
 return{ppl,pr,un,dc}}
window.ARCD={KIND,SECRET,OPEN,all,rec,docs,doc,pairs,pairsOf,units,found,fresh,nearest,recent,read,count,photos,seals,artOf,search,norm,hay,match,base,T,G,reset(){C=null;P=null}};
})();
