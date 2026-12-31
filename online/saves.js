/* online/saves.js — what of the game's own saves belongs to a player, and on which shelf. It reads and writes localStorage and nothing else; it knows no server.
   The game goes on saving where it always did. Five shelves, so that two devices can disagree about one of them without the others being touched.
   A key nobody has thought of goes to `shared`: better kept once too often than lost. What belongs to the device (sound, graphics, controls, language, what was dismissed) never leaves it. */
const DEVICE=[/^pcmOn/,/^firebase/,/^a49/,/^g49(mock|_shared|name$|chatSeen|hide|daily_|intro$|Intro$|Seen$|hap$|snow$|homeDay|vsOff|man$|fx$|xpOff|gen)/,/^pcm(Lang|Home|HqSeen|Last$|New$|Nv$|GsAudio|GsLight|GsNum|FpKeys|DzSnd|ArsLast|Ins$|Peer)/,/^rlm(_fxq|_hud|_kb|Runtime|Body)/,/^(perf|dev|devFlags|devTimeOff|modeSeen|patchSeen|csel|g49set.*|lite|dzOff|winBanX|showSec|brSnd|brSpd|smMute|card-theme|kdLang|kdHD|g49form|_.*)$/,/_bak$/,/^(xm|kt|lk|nxt)Ban/,
 /* may hold somebody's photograph or full name: not sent anywhere */ /^(myChars|card-custom|g49me)$/];
const SHELF=[
 ['fps',/^(pcm(Arena|Gs|Range|CamoRgb|CamoLog)|g49gs|g49ops|rlm|opOpt|op49|opx|brTact)/],
 ['story',/^(kd|g49_|hx|he[DFV]|heForced|p2|seam49|arg$|pcmStory)/],
 ['brawl',/^(br[A-Zq:]|brsig|pcmBrawl|sup[OS]|tr(Sz|Tag)|tbN|smCfg|smObs|g49q|g49adv|g49wheel|v27|sec(Found|All|Nat)|dz|pcmDz|hwBest|svBest|baLast|baRec|psLast|psRec|xmGifts)/],
 ['more',/^(td|rg|sv[A-Z]|ac[BH]|dle$|ward|rush|cmd|fb|dmBest|hzS|tower|g49lane|g49dungeon|lk|hdcF|mdr1|nhRecent|qbRules|daily:)/]];
export const DOMS=['fps','brawl','story','more','shared'];
export const isDevice=k=>DEVICE.some(r=>r.test(k));
export const shelf=k=>{if(isDevice(k))return null;const s=SHELF.find(s=>s[1].test(k));return s?s[0]:'shared'};
/* settings inside a save: they stay with the device too */
const INNER={pcmArena:['opt',['sens','adsS','ret','fov','inv','q','auto','hud','huM','huJ','huB','huR','huI','huP','huF','huV','huA','adsM','dblW','pickH','perf','col']]};
const J=s=>{try{return JSON.parse(s)}catch(e){return null}};
const strip=(k,v)=>{const I=INNER[k],o=I&&J(v);if(!o||!o[I[0]])return v;o[I[0]]={...o[I[0]]};I[1].forEach(f=>delete o[I[0]][f]);return JSON.stringify(o)};
const refit=(k,v,was)=>{const I=INNER[k],o=I&&J(v),w=I&&was&&J(was);if(!o||!w||!w[I[0]])return v;o[I[0]]=o[I[0]]||{};I[1].forEach(f=>{if(f in w[I[0]])o[I[0]][f]=w[I[0]][f]});return JSON.stringify(o)};

export function hash(s){let a=0xdeadbeef,b=0x41c6ce57;for(let i=0,c;i<s.length;i++){c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(b>>>0).toString(36)+'-'+(a>>>0).toString(36)}
const keys=()=>{const L=[];for(let i=0;i<localStorage.length;i++)L.push(localStorage.key(i));return L.sort()};
/* everything of this device, by shelf: {fps:{key:value…}…} */
export function collect(){const o={};DOMS.forEach(d=>o[d]={});keys().forEach(k=>{const d=shelf(k);if(d)o[d][k]=strip(k,localStorage.getItem(k))});return o}
/* plain ASCII, so that one character is one character wherever its length is counted */
export const pack=o=>JSON.stringify(o).replace(/[\u007f-\uffff]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0'));
export function unpack(s){const o=J(s);if(!o||typeof o!=='object'||Array.isArray(o)||Object.values(o).some(v=>typeof v!=='string'))throw new Error('not a save');return o}
/* how far one is, for a person who has to choose between two saves. Counts only, no names */
export function sum(d,o){const n=x=>+x||0,t=(k)=>J(o[k])||{};let r={};
 if(d==='fps'){const a=t('pcmArena'),p=t('g49ops');r={m:n(a.n),w:n(a.w),x:n(p.xp)}}
 if(d==='brawl')r={w:Object.values(t('brWins')).reduce((a,b)=>a+n(b),0),s:(J(o.secFound)||[]).length||0};
 if(d==='story'){const k=t('kd1'),l=t('g49_lt'),q=t('g49_q6');r={c:n(k.ch),h:n(t('hxProg').n),r:n(l.reunion),m:Object.values(q.progress&&q.progress.missions||{}).filter(x=>x&&x.done).length}}
 if(d==='more')r={t:n(o.towerBest),d:Object.keys(t('rushMeta')).length?1:0,k:n(t('wardMeta').runs)};
 if(d==='shared'){const c=t('g49tcg');r={d:n(c.dust!=null?c.dust:c.d),a:Object.keys(t('ach')).length}}
 return Object.fromEntries(Object.entries(r).filter(e=>e[1]))}
export function look(){const c=collect(),o={};DOMS.forEach(d=>{const s=pack(c[d]);o[d]={data:s,hash:hash(s),n:Object.keys(c[d]).length,sum:sum(d,c[d])}});return o}

/* ---- a full copy before anything is replaced. In IndexedDB: localStorage has no room for two. The last five are kept ---- */
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('pcm-online',1);r.onupgradeneeded=()=>r.result.createObjectStore('snap',{keyPath:'id',autoIncrement:true});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=async(m,f)=>{const db=await idb();try{return await new Promise((ok,no)=>{const t=db.transaction('snap',m),q=f(t.objectStore('snap'));t.oncomplete=()=>ok(q&&q.result);t.onerror=t.onabort=()=>no(t.error)})}finally{db.close()}};
export async function snap(why){const all={};keys().forEach(k=>{if(!isDevice(k))all[k]=localStorage.getItem(k)});await tx('readwrite',s=>s.add({at:Date.now(),why,all}));const L=await tx('readonly',s=>s.getAllKeys());for(const id of L.slice(0,Math.max(0,L.length-5)))await tx('readwrite',s=>s.delete(id))}
export const snaps=async()=>((await tx('readonly',s=>s.getAll()))||[]).map(x=>({id:x.id,at:x.at,why:x.why,n:Object.keys(x.all).length})).reverse();

/* put shelves in place: {fps:{…}}. Only the shelves named are touched. If there is no room, everything is put back and it throws */
export function apply(D){const was=[];const set=(k,v)=>{was.push([k,localStorage.getItem(k)]);v==null?localStorage.removeItem(k):localStorage.setItem(k,v)};
 try{const now=keys();for(const d of Object.keys(D)){now.filter(k=>shelf(k)===d&&!(k in D[d])).forEach(k=>set(k,null));Object.entries(D[d]).forEach(([k,v])=>{if(shelf(k)===d)set(k,refit(k,v,localStorage.getItem(k)))})}}
 catch(e){was.reverse().forEach(([k,v])=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(x){}});throw e}}
export async function back(id){const x=await tx('readonly',s=>s.get(id));if(!x)throw new Error('gone');const D={};DOMS.forEach(d=>D[d]={});Object.entries(x.all).forEach(([k,v])=>{const d=shelf(k);if(d)D[d][k]=v});await snap('before-back');apply(D)}
/* the game still has the old save in its head and would write it back while the page closes: from here on nothing is written until the page is loaded anew */
export function freeze(){const p=Storage.prototype;p.setItem=p.removeItem=p.clear=function(){}}
