/* online/account.js — the player's account: one state for the whole game, his record, and the copy of his saves on the server.
   window.PCM_ONLINE is the door for everything else. The game never waits for it and never depends on it: without a connection, without an account or with the service switched off, everything plays as before.
   Rules of ownership (docs/ONLINE_ARCHITECTURE.md): the device's save is the player's until he registers; a save is sent on its own only if it follows from what the server has; anything else is a question to the player, never a decision of this file; before something is replaced, a copy is kept. */
import {LOCAL_OFF,ENV} from './config.js';
import * as A from './auth.js';
import {rest,rested} from './rest.js';
import * as D from './db.js';
import * as S from './saves.js';
const LS=k=>{try{return localStorage.getItem(k)}catch(e){return null}},SV=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}},J=(k,d)=>{try{const v=JSON.parse(LS(k)||'null');return v==null?d:v}catch(e){return d}};
/* pcmOnLink: who this device belongs to online {pid,name,handle,base:{shelf:{rev, hash of the save here at that moment}},bk:{shelf:day},at}. pcmOnOwner: whose progress the save here is, kept after signing out. pcmOnDev: a random name for this device. pcmOnOpen: the service was open when last asked */
let link=J('pcmOnLink',null);const keep=()=>SV('pcmOnLink',link?JSON.stringify(link):null);
const rnd=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(b=>'abcdefghijklmnopqrstuvwxyz0123456789'[b%36]).join('');
const dev=()=>{let d=LS('pcmOnDev');if(!d){d=(/iPhone|iPad|Android/.exec(navigator.userAgent)||['PC'])[0]+'-'+rnd(6);SV('pcmOnDev',d)}return d};
/* st: loading · closed (the service is not switched on) · guest · authed · setup (signed in, no player yet) · expired · failed · offline · interrupted */
const X={st:'loading',me:link?{pid:link.pid,name:link.name,handle:link.handle}:null,email:'',verified:false,suspended:false,sync:{st:'idle',at:link&&link.at||0,ask:null},err:''};
const H=[];const say=()=>{const s=state();H.forEach(f=>{try{f(s)}catch(e){console.warn('online',e)}});window.dispatchEvent(new CustomEvent('pcm-online',{detail:s}))};
const state=()=>({...X,sync:{...X.sync},me:X.me&&{...X.me}}),to=(st,o)=>{Object.assign(X,{st,err:''},o||{});say()};
const NAME=/^[^<>"\/\\@]{2,20}$/,HANDLE=/^[a-z0-9_]{3,16}$/;
const tidy=s=>String(s||'').normalize('NFC').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2060\ufeff]/g,'').replace(/\s+/g,' ').trim();

/* ---------- connection ---------- */
let tries=0,tm=0;const WAIT=[4,10,30,60,180];
function lost(e){/* a request failed. Tell apart: no network at all, the network without the service, a login that is no longer good */
 if(e.k==='expired'||e.k==='disabled'){to('expired',{err:e.k});return}
 if(e.k==='net'||e.k==='busy'){if(X.st!=='guest'||link)to(navigator.onLine?'interrupted':'offline');clearTimeout(tm);tm=setTimeout(boot,WAIT[Math.min(tries++,WAIT.length-1)]*1000);return}
 to('failed',{err:e.k||'other'})}
addEventListener('online',()=>{tries=0;clearTimeout(tm);tm=setTimeout(boot,600)});
addEventListener('offline',()=>{if(X.st!=='closed'&&X.st!=='loading')to('offline')});

let again9=0,busy=null;const boot=()=>busy||(busy=go().finally(()=>{busy=null}));
async function go(){if(LOCAL_OFF)return to('closed');if(!navigator.onLine)return link||LS('pcmOnOpen')==='1'?to('offline'):to('closed');
 try{let open=false;try{open=await D.get('meta/open',{open:1})===true}catch(e){if(e.k!=='denied')throw e}SV('pcmOnOpen',open?'1':null);if(!open)return to('closed');
  /* never had an account here: nothing to look up before the page is at rest. Then once more, in case there is a login that was not finished */if(!link&&!rested()){if(!again9){again9=1;rest.then(()=>{if(X.st==='guest'&&!link)boot()})}return to('guest',{me:null})}
  const u=await A.user();if(!u||u.guest){if(link)return to('expired');return to('guest',{me:null})}
  await enter(u);tries=0}catch(e){if(!link&&(e.k==='net'||e.k==='busy')&&LS('pcmOnOpen')!=='1')return to('closed');lost(e)}}
async function enter(u){X.email=u.email;X.verified=u.verified;const pid=await D.get('identity/'+u.id);if(!pid)return to('setup',{me:null});
 const[p,q]=await Promise.all([D.get('players/'+pid),D.get('public/'+pid)]);if(!p||!q)throw A.fail('other');
 if(!link||link.pid!==pid)link={pid,base:{},bk:{}};Object.assign(link,{name:q.name,handle:q.handle});keep();if(!LS('netNick'))SV('netNick',q.name.slice(0,16));
 X.suspended=p.status!=='active';to('authed',{me:{pid,name:q.name,handle:q.handle,since:q.since,status:p.status}});if(!X.suspended)await sync()}

/* ---------- the record ---------- */
const need=(k)=>{throw A.fail(k)};
async function create(handle,name){handle=String(handle||'').trim().toLowerCase();name=tidy(name);if(!HANDLE.test(handle))need('handle');if(!NAME.test(name))need('name');
 const u=await A.user(),pid='p'+rnd(20);if(!u||u.guest)need('expired');
 try{await D.patch({['identity/'+u.id]:pid,['players/'+pid]:{uid:u.id,handle,created:D.NOW,status:'active',schema:1},['names/'+handle]:pid,['public/'+pid]:{name,handle,since:D.NOW,changed:D.NOW}})}
 catch(e){if(e.k==='denied')need('handleTaken');throw e}
 /* the progress on this device becomes his, unless it is known to be somebody else's */if(!LS('pcmOnOwner'))SV('pcmOnOwner',pid);
 await enter(u)}
/* true: free. Asked before anything is created, so that a taken name costs nobody an account without a player */
async function free(handle){handle=String(handle||'').trim().toLowerCase();if(!HANDLE.test(handle)||/^(admin|administrator|moderator|pcm|pcmgame|system|support|official|bot|null|undefined)$/.test(handle))return false;await A.guest().catch(e=>{throw A.fail(/network/.test(e.code)?'net':'closed',e)});return await D.get('names/'+handle)==null}
async function register(o){if(!NAME.test(tidy(o.name)))need('name');if(!HANDLE.test(String(o.handle).trim().toLowerCase()))need('handle');if(String(o.pw).length<8)need('weak');if(!await free(o.handle))need('handleTaken');
 const was=await A.user();let old=0;/* the login was made, but the answer got lost, or he pressed twice: with the right password he simply comes in */const u=await A.register(o.email.trim(),o.pw,o.keep).catch(async e=>{if(e.k!=='taken')throw e;old=1;try{return await A.login(o.email.trim(),o.pw,o.keep)}catch(x){throw x.k==='net'?x:e}});if(old&&await D.get('identity/'+u.id)){await enter(u);if(!was||was.id!==u.id)again();return}A.verify().catch(()=>{});X.email=u.email;to('setup',{me:null});await create(o.handle,o.name);if(!was||was.id!==u.id)again()}
/* another login id: the chat and the card market of this page still speak as the guest before, so the page is loaded anew */
const again=()=>{setTimeout(()=>location.reload(),900)};
async function login(o){const was=await A.user(),u=await A.login(o.email.trim(),o.pw,o.keep);await enter(u);if(!was||was.id!==u.id){if(!X.sync.ask)again();else X.reload=1}}
async function logout(){if(X.st==='authed'&&!X.sync.ask)await sync().catch(()=>{});await A.logout();link=null;keep();to('guest',{me:null,email:''});again()}
async function rename(name){name=tidy(name);if(!NAME.test(name))need('name');const m=X.me;try{await D.patch({['public/'+m.pid]:{name,handle:m.handle,since:m.since,changed:D.NOW}})}catch(e){if(e.k==='denied')need('soon');throw e}link.name=name;keep();to('authed',{me:{...m,name}})}
/* the account goes, the save on this device stays */
async function erase(pw){await A.again(pw);const u=await A.user(),p=X.me.pid,o={['identity/'+u.id]:null,['players/'+p]:null,['names/'+X.me.handle]:null,['public/'+p]:null};S.DOMS.forEach(d=>['savemeta','savedata','backups'].forEach(k=>o[`${k}/${p}/${d}`]=null));
 /* somebody may answer a request in the very moment: once more with what the lists say then */for(let i=0;;i++)try{if(window.PCM_SOCIAL)Object.assign(o,await PCM_SOCIAL.wipe());await D.patch(o);break}catch(e){if(e.k!=='denied'||i)throw e;console.warn('online erase, second try');await new Promise(r=>setTimeout(r,900))}link=null;keep();if(LS('pcmOnOwner')===p)SV('pcmOnOwner',null);await A.remove();to('guest',{me:null,email:''});again()}

/* ---------- saves ---------- */
const today=()=>new Date().toISOString().slice(0,10);
let run=null,last=0,soon=0;const sent={};/* the server takes a shelf at most every ten seconds; what comes sooner waits its turn */const later=()=>{clearTimeout(soon);soon=setTimeout(()=>{if(X.st==='authed')sync()},12000)};
const sync=()=>run||(run=pass().catch(e=>{X.sync.st='error';if(e.k==='net'||e.k==='busy'||e.k==='expired'||e.k==='disabled')lost(e);else{if(e.k==='moved')later();X.sync.err=e.k||'other';say()}}).finally(()=>{run=null}));
/* what is to be done with each shelf. up: goes to the server by itself. ask: the player decides {d,here,there,why} */
function plan(L,M){const own=LS('pcmOnOwner'),mine=!own||own===link.pid,up=[],ask=[];for(const d of S.DOMS){const l=L[d],m=M[d],b=link.base[d],some=Object.keys(l.sum).length>0||l.n>0;
  if(m&&m.hash===l.hash){link.base[d]={rev:m.rev,hash:m.hash};continue}
  if(!m){if(!some)continue;mine?up.push(d):ask.push({d,here:l,there:null,why:'owner'});continue}
  /* the server still has what this device last sent or took: whatever changed since, changed here */if(mine&&b&&b.rev===m.rev){if(b.hash!==l.hash)up.push(d);continue}
  ask.push({d,here:l,there:m,why:!mine?'owner':b&&l.hash===b.hash?'newer':'both'})}
 return{up,ask}}
async function send(ds,L,M){const p=link.pid;for(const d of ds){const l=L[d],m=M[d],o={[`savemeta/${p}/${d}`]:{rev:m?m.rev+1:1,at:D.NOW,dev:dev(),hash:l.hash,size:l.data.length,sum:JSON.stringify(l.sum)},[`savedata/${p}/${d}`]:l.data};if(l.data.length>1500000)need('big');
  /* once a day, and whenever the save of another device is replaced: what the server has is kept beside it. The server checks that it is a true copy */
  if(m&&(link.bk[d]!==today()||(link.base[d]||{}).rev!==m.rev)){o[`backups/${p}/${d}`]={rev:m.rev,at:m.at,data:await D.get(`savedata/${p}/${d}`)};link.bk[d]=today()}
  try{await D.patch(o)}catch(e){if(e.k==='denied')need('moved');throw e}link.base[d]={rev:o[`savemeta/${p}/${d}`].rev,hash:l.hash};sent[d]=Date.now();keep()}}
async function pass(){if(X.st!=='authed'||X.suspended||frozen)return;let now;X.sync.st='busy';say();for(let i=0;;i++){const M=await D.get('savemeta/'+link.pid)||{},L=S.look(),P=plan(L,M);
  now=P.up.filter(d=>!(Date.now()-sent[d]<11000));if(now.length<P.up.length)later();
  try{await send(now,L,M)}catch(e){/* another device was faster: look again, once */if(e.k==='moved'&&!i){await new Promise(r=>setTimeout(r,800));continue}throw e}
  X.sync.ask=P.ask.length?P.ask.map(a=>({d:a.d,why:a.why,here:{sum:a.here.sum,size:a.here.data.length},there:a.there&&{sum:JSON.parse(a.there.sum||'{}'),size:a.there.size,at:a.there.at,dev:a.there.dev}})):null;
  if(!P.ask.length)SV('pcmOnOwner',link.pid);link.at=Date.now();keep();last=Date.now();X.sync.at=link.at;X.sync.st=P.ask.length?'ask':now.length<P.up.length?'wait':'done';X.sync.err='';say();return}}
/* the answer {shelf:'here'|'online'}. Everything from the server is fetched first, then a full copy of this device is kept, then it is put in place and the page starts anew */
async function choose(W){const p=link.pid,M=await D.get('savemeta/'+p)||{},L=S.look(),on=S.DOMS.filter(d=>W[d]==='online'&&M[d]),here=S.DOMS.filter(d=>W[d]==='here');const got={};for(const d of on){got[d]=S.unpack(await D.get(`savedata/${p}/${d}`))}
 await send(here.filter(d=>!M[d]||M[d].hash!==L[d].hash),L,M);
 /* belongs to somebody else and is not wanted: an empty shelf, after the copy */for(const d of S.DOMS)if(W[d]==='online'&&!M[d])got[d]={};
 SV('pcmOnOwner',p);if(!Object.keys(got).length){X.sync.ask=null;await sync();if(X.reload)again();return}
 await S.snap('before-online');S.apply(got);const N=S.look();for(const d of on)link.base[d]={rev:M[d].rev,hash:N[d].hash};link.at=Date.now();keep();leave()}
let frozen=false;const bc=('BroadcastChannel'in window)?new BroadcastChannel('pcm-online'):null;
function leave(quiet){frozen=true;S.freeze();if(!quiet&&bc)bc.postMessage('reload');setTimeout(()=>location.reload(),150)}
/* another page of the game on this device replaced the save: this one must not write its old one over it */
if(bc)bc.onmessage=e=>{if(e.data==='reload')leave(true)};
/* the copies: of this device (made before every replacement) and of the server (one per shelf and day) */
async function restore(id){await S.back(id);leave()}
const backups=async()=>{const b=await D.get('backups/'+link.pid)||{};return S.DOMS.filter(d=>b[d]).map(d=>({d,at:b[d].at,size:b[d].data.length,sum:S.sum(d,S.unpack(b[d].data))}))};
async function restoreOnline(d){const b=await D.get(`backups/${link.pid}/${d}`);const o=S.unpack(b.data);await S.snap('before-backup');S.apply({[d]:o});leave()}

const idle=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:5000}):setTimeout(f,50);
/* now and then, and when the game is put away. Nothing is sent if nothing changed */
setInterval(()=>{if(X.st==='authed'&&!document.hidden&&Date.now()-last>85000&&!X.sync.ask)idle(sync)},30000);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&X.st==='authed'&&!X.sync.ask&&Date.now()-last>12000)sync()});

const guard=f=>async(...a)=>{try{return await f(...a)}catch(e){const x=e&&e.k?e:A.fail('other',e);if(x.k==='other')console.warn('online',x.cause||x);if((x.k==='net'||x.k==='expired')&&X.st==='authed')lost(x);throw x}};
const ui=()=>import('./ui.js');/* a player with an account gets the window beforehand: without a connection it could not be fetched when it is needed to explain just that */if(link)addEventListener('load',()=>setTimeout(()=>idle(()=>ui().catch(()=>{})),6000));
window.PCM_ONLINE={state,on(f){H.push(f);return()=>{const i=H.indexOf(f);if(i>=0)H.splice(i,1)}},ready:boot,
 /* for the rest of the game */id:()=>X.me&&X.me.pid||'',name:()=>X.me&&X.me.name||'',open:v=>ui().then(m=>m.open(v)).catch(e=>console.warn('online ui',e)),
 /* for our own servers: a signed proof of who this is (docs/ONLINE_ARCHITECTURE.md, "Phase 2") */token:()=>A.token(),/* the same for somebody without an account: his guest login, made if there is none yet */pass:async()=>{if(!await A.user())await A.guest();return A.token()},/* where the match server is (pcm/meta/match in the database). '' as long as there is none */match:async()=>{const u=ENV&&ENV.match||await D.get('meta/match',{open:1}).catch(()=>'');return/^wss:\/\/[a-z0-9.-]+$/i.test(u||'')||ENV&&/^ws:\/\/(127\.0\.0\.1|localhost):\d+$/.test(u||'')?u:''},
 register:guard(register),login:guard(login),logout:guard(logout),create:guard(create),free:guard(free),rename:guard(rename),erase:guard(erase),reset:guard(m=>A.reset(m.trim())),verify:guard(()=>A.verify()),
 password:guard(async(a,b)=>{if(String(b).length<8)need('weak');await A.again(a);await A.password(b)}),check:guard(async()=>{const u=await A.refresh();if(u){X.verified=u.verified;say()}return X.verified}),
 sync:guard(async()=>{await sync()}),choose:guard(choose),snaps:guard(()=>S.snaps()),restore:guard(restore),backups:guard(backups),restoreOnline:guard(restoreOnline)};
import('./social.js').catch(e=>console.warn('social',e));
say();const start=()=>setTimeout(boot,1200);document.readyState==='complete'?start():addEventListener('load',start);
/* a login that ends while the page is open (password changed elsewhere, account closed) */
const held=()=>A.watch(u=>{if(X.st==='authed'&&(!u||u.guest)&&link&&!busy)to('expired')}).catch(()=>{});link?held():rest.then(held);
