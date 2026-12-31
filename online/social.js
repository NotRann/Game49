/* online/social.js — friends, presence, party, messages: one of each for the whole of PCM Game, whatever is being played. window.PCM_SOCIAL is the door.
   It holds no truth: every list is what the server says (live.js), every action is a request that the rules allow or refuse (online/server/build_rules.mjs). Nothing here is ever made up: no players, no numbers, no messages.
   It starts when a player with an account is signed in, and stops when he is not. Map: docs/ONLINE_SOCIAL.md */
import {PARTY} from './config.js';
import {fail} from './auth.js';
import * as D from './db.js';
import * as L from './live.js';
const NOW=D.NOW,HOUR=36e5,MAX={req:20,inv:40,rep:5},rnd=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(b=>'abcdefghijklmnopqrstuvwxyz0123456789'[b%36]).join('');
const O=()=>window.PCM_ONLINE,LS=k=>{try{return localStorage.getItem(k)}catch(e){return null}},no=k=>{throw fail(k)};
let me='',offs=[],up=false,first=0;const cid='c'+rnd(10);
const Z=()=>({on:false,line:false,friends:{},in:{},out:{},blocks:{},prefs:{},notes:{},invites:{},recent:{},party:null,pid:'',pres:{}});let X=Z();
const H=[];let q=0;const say=()=>{if(q)return;q=setTimeout(()=>{q=0;H.forEach(f=>{try{f()}catch(e){console.warn('social',e)}});window.dispatchEvent(new CustomEvent('pcm-social'))},30)};

/* ---------- who somebody is: the public card, kept ten minutes ---------- */
const C=new Map();
const card=p=>{const c=C.get(p);if(!c||Date.now()-c.t>6e5){C.set(p,{...(c||{name:'',handle:''}),t:Date.now()});D.get('public/'+p).then(v=>{C.set(p,v?{name:v.name,handle:v.handle,since:v.since,t:Date.now()}:{name:'',handle:'',lost:1,t:Date.now()});say()},()=>{const x=C.get(p);if(x)x.t=0})}return C.get(p)};

/* ---------- presence ---------- */
/* what this page is doing, from what is on the screen; pages of their own say it themselves (online/page.js) */
function doing(){const w=window.PCM_PAGE;if(w)return['game',w];const a=document.getElementById('pcmAF');if(a)return[a.dataset.play==='1'?'match':'game','fps'];const v=s=>{const e=document.querySelector(s);return e&&!e.hidden&&e.getClientRects().length>0};
 const G=n=>{try{return(0,eval)(n)}catch(e){}},b=G('BR'),f=G('FB');if(document.getElementById('rlm-fr'))return['match','fps'];if(document.getElementById('oph'))return['game','fps'];if((b&&!b.over&&!b.dead||f&&!f.over)&&document.querySelector('#arena:not([hidden]) canvas'))return['match',f&&!f.over?'more':'brawl'];
 if(document.querySelector('#tbRoot,#smRoot'))return['game','brawl'];if(document.getElementById('pcmHQ'))return['on',''];if(v('#arena'))return['game',document.querySelector('#arena .nh-story')?'story':document.querySelector('#arena .tw,#arena .cb')?'cards':'brawl'];return['on','']}
let mineP='',beat=0;const busyP=()=>LS('pcmSoBusy')==='1';
async function show(force){if(!X.on||!X.line||X.end)return;const hid=X.prefs.pres==='none',[st,where]=doing(),v=hid?'-':(busyP()?'busy':st)+'|'+where;if(v===mineP&&!force&&Date.now()-beat<3e5)return;mineP=v;beat=Date.now();const p=`social/presence/${me}/${cid}`;
 try{if(hid){await L.put({[p]:null});return}await L.gone(p,null);await L.put({[p]:{st:v.split('|')[0],at:NOW,...(where?{in:where}:{})}})}catch(e){mineP=''}}
setInterval(()=>{if(X.on)show()},4000);
const RANK={match:3,game:2,on:1};
/* one status out of all open pages of a friend. An entry nobody has renewed for 12 minutes does not count */
const statusOf=p=>{const v=Object.values(X.pres[p]&&X.pres[p].v||{}).filter(x=>x&&L.clock()-x.at<72e4);if(!v.length)return{st:'off'};const b=v.find(x=>x.st==='busy'),t=v.sort((a,c)=>(RANK[c.st]||0)-(RANK[a.st]||0))[0];return{st:b?'busy':t.st,in:t.in||''}};
function follow(){const F=X.friends;for(const p in X.pres)if(!F[p]){X.pres[p].off();delete X.pres[p]}
 for(const p in F)if(!X.pres[p]||X.pres[p].no&&Date.now()-X.pres[p].no>3e5){const o=X.pres[p]={v:null,no:0};o.off=L.watch('social/presence/'+p,v=>{o.v=v;say()},()=>{/* hidden, or no friend any more. Asked again in five minutes */o.v=null;o.no=Date.now();say()})}}

/* ---------- start and stop ---------- */
function start(id){me=id;X=Z();X.on=true;first=Date.now();const w=(p,k,f)=>offs.push(L.watch(`social/${p}/${me}`,v=>{const was=X[k];X[k]=v||{};f&&f(was);say()},()=>{X[k]={}}));
 offs.push(L.line(v=>{X.line=v;if(v){mineP='';show(true);if(X.pid)hold()}say()}));
 w('friends','friends',follow);w('requests','in',was=>news(was,X.in,(p)=>({k:'req',from:p})));w('sent','out');w('blocks','blocks');w('prefs','prefs',()=>{mineP='';show()});w('recent','recent');
 w('notes','notes',was=>{news(was,X.notes,(n,v)=>v);old(X.notes,v=>v.at,14*24*HOUR,n=>`social/notes/${me}/${n}`)});
 w('invites','invites',was=>{news(was,X.invites,(id,v)=>({k:'inv',from:v.from,x:id}));old(X.invites,v=>v.at,9e5,n=>`social/invites/${me}/${n}`)});
 offs.push(L.watch('social/memberOf/'+me,id=>{if((id||'')!==X.pid)enter(id||'')},()=>{}));say()}
function stop(){if(!X.on)return;const p=`social/presence/${me}/${cid}`;L.put({[p]:null}).catch(()=>{});L.ungone(p).catch(()=>{});if(X.pid)L.ungone(offP()).catch(()=>{});offs.forEach(f=>f());offs=[];Object.values(X.pres).forEach(o=>o.off());offParty&&offParty();offParty=null;X=Z();me='';mineP='';say()}
const old=(o,t,ms,path)=>{const d={};Object.entries(o).forEach(([k,v])=>{if(v&&L.clock()-t(v)>ms)d[path(k)]=null});if(Object.keys(d).length)D.patch(d).catch(()=>{})};
/* a sign on the screen for what came in while the page is open; what was there before is only counted */
function news(was,is,f){if(Date.now()-first<4000)return;for(const k in is)if(!was||!was[k]||was[k].at!==is[k].at){const n=f(k,is[k]);card(n.from);tell(n)}}
const tell=n=>{if(!busyP()&&!X.blocks[n.from])window.dispatchEvent(new CustomEvent('pcm-social-news',{detail:n}))};

/* ---------- actions. Everything is one write: all of it or nothing ---------- */
const S=(...a)=>'social/'+a.join('/');
async function count(k){const v=await D.get(S('limits',me,k)),t=L.clock(),same=v&&t-v.t<HOUR-3000;if(same&&v.n>=MAX[k])no('many');return{[S('limits',me,k)]:same?{t:v.t,n:v.n+1,l:NOW}:{t:NOW,n:1,l:NOW}}}
const need=()=>{if(!X.on)no('login')},send=async(o,k)=>{try{await D.patch(o)}catch(e){if(e.k==='denied'&&k)no(k);throw e}},drop=(a,b)=>({[S('requests',b,a)]:null,[S('sent',a,b)]:null});
const rel=p=>p===me?'me':X.blocks[p]?'blocked':X.friends[p]?'friend':X.in[p]?'in':X.out[p]?'out':'';
/* by user name or player id, exactly: there is no list of players to leaf through */
async function find(t){need();t=String(t||'').trim().replace(/^@/,'');let p='';if(/^p[a-z0-9]{20}$/.test(t))p=t;else{t=t.toLowerCase();if(!/^[a-z0-9_]{3,16}$/.test(t))no('handle');p=await D.get('names/'+t)}const v=p&&await D.get('public/'+p);if(!v)return null;C.set(p,{name:v.name,handle:v.handle,since:v.since,t:Date.now()});return p}
async function ask(p){need();const r=rel(p);if(r==='me')no('self');if(r==='friend')no('already');if(r==='out')no('pending');if(r==='blocked')no('blockedByMe');if(r==='in')return accept(p);await send({[S('requests',p,me)]:NOW,[S('sent',me,p)]:NOW,...await count('req')},'cant')}
async function accept(p){need();await send({[S('friends',me,p)]:NOW,[S('friends',p,me)]:NOW,...drop(p,me),...(X.out[p]?drop(me,p):{}),[S('notes',p,'acc_'+me)]:{k:'acc',from:me,at:NOW}},'gone')}
const decline=p=>{need();return send(drop(p,me))},cancel=p=>{need();return send(drop(me,p))},unfriend=p=>{need();return send({[S('friends',me,p)]:null,[S('friends',p,me)]:null})};
const block=p=>{need();return send({[S('blocks',me,p)]:NOW,[S('friends',me,p)]:null,[S('friends',p,me)]:null,...drop(p,me),...drop(me,p)})},unblock=p=>{need();return send({[S('blocks',me,p)]:null})};
async function report(p,cat,text){need();await send({[S('reports',p,me)]:{cat,at:NOW,...(text?{text:String(text).slice(0,300)}:{})},...await count('rep')},'reported')}
const pref=(k,v)=>{need();return send({[S('prefs',me,k)]:v})},busy=v=>{try{v?localStorage.setItem('pcmSoBusy','1'):localStorage.removeItem('pcmSoBusy')}catch(e){}mineP='';show();say()};
const seen=()=>X.on?send({[S('prefs',me,'seen')]:NOW}):0,forget=()=>{need();return send(Object.fromEntries(Object.keys(X.notes).map(n=>[S('notes',me,n),null])))},unrecent=p=>{need();return send({[S('recent',me,p)]:null})};

/* ---------- party ---------- */
let offParty=null;const offP=()=>S('parties',X.pid,'members',me,'off');
async function hold(){/* if the line breaks the server writes the time. Back again: it is taken away */try{await L.gone(offP(),NOW);const m=X.party&&X.party.members[me];if(m&&m.off)await L.put({[offP()]:null})}catch(e){}}
function enter(id){if(offParty)offParty();offParty=null;X.pid=id;const had=X.party;X.party=null;if(!id){if(had)say();return}
 offParty=L.watch(S('parties',id),v=>{const was=X.party;if(!v||!v.members||!v.members[me])return out();X.party=v;const m=v.members[me];if(m.off&&X.line)hold();if(!was)hold();
   if(was&&v.last.at!==was.last.at&&v.last.by!==me)tell({k:'p_'+v.last.op,from:v.last.who,by:v.last.by});
   for(const p in v.members)if(p!==me&&!(X.recent[p]&&X.recent[p].x===id)&&!met.has(p+id)){met.add(p+id);send({[S('recent',me,p)]:{at:NOW,k:'party',x:id}}).catch(()=>{})}
   say()},out)}
const met=new Set();
/* the party is gone, or he is no longer in it */
function out(){const id=X.pid;if(!id)return;L.ungone(offP()).catch(()=>{});if(offParty)offParty();offParty=null;X.pid='';X.party=null;D.patch({[S('memberOf',me)]:null}).catch(()=>{});say()}
const last=(op,who)=>({op,who,by:me,at:NOW}),PP=k=>S('parties',X.pid,k),lead=()=>X.party&&X.party.leader===me;
/* the party one has just made or entered has not arrived yet: a moment */const known=async()=>{for(let i=0;X.pid&&!X.party&&i<60;i++)await new Promise(r=>setTimeout(r,60));if(!X.party)no('partyGone')};
async function make(mode){need();if(X.pid)no('inparty');const id='y'+rnd(14);await send({[S('parties',id)]:{leader:me,n:1,cap:PARTY.def,created:NOW,mode:mode||'fps',members:{[me]:{at:NOW}},last:last('new',me)},[S('memberOf',me)]:id},'inparty')}
async function invite(p){need();if(!X.pid)await make();await known();if(X.party.members[p])no('already');if(X.party.n>=X.party.cap)no('full');await send({[S('invites',p,X.pid)]:{from:me,at:NOW},...await count('inv')},'cantInvite')}
async function join(id){need();if(X.pid===id)return;let v;try{v=await D.get(S('parties',id))}catch(e){if(e.k!=='denied')throw e}if(!v){await send({[S('invites',me,id)]:null}).catch(()=>{});no('partyGone')}if(v.n>=v.cap)no('full');if(X.pid)await leave();
 for(let i=0;;i++){try{await D.patch({[S('parties',id,'members',me)]:{at:NOW},[S('parties',id,'n')]:v.n+1,[S('parties',id,'last')]:last('join',me),[S('memberOf',me)]:id,[S('invites',me,id)]:null});return}catch(e){/* somebody else joined in the same moment */if(e.k!=='denied'||i>1)no(e.k==='denied'?'partyGone':e.k);v=await D.get(S('parties',id)).catch(()=>null);if(!v)no('partyGone');if(v.n>=v.cap)no('full')}}}
const declineInv=id=>{need();return send({[S('invites',me,id)]:null})};
/* the next leader: who is here, longest in the party first */
const heirs=(P,not)=>Object.entries(P.members).filter(([p])=>p!==not).sort((a,b)=>(a[1].off?1:0)-(b[1].off?1:0)||a[1].at-b[1].at).map(x=>x[0]);
async function leave(){need();if(!X.pid)return;await known();const P=X.party,id=X.pid;await L.ungone(offP()).catch(()=>{});const o={[S('memberOf',me)]:null};
 if(P.n<=1)o[S('parties',id)]=null;else{o[PP('members/'+me)]=null;o[PP('n')]=P.n-1;o[PP('last')]=last('leave',me);if(lead()){const h=heirs(P,me)[0];o[PP('leader')]=h;o[S('notes',h,'lead_'+me)]={k:'lead',from:me,at:NOW,x:id}}}await send(o,'moved')}
async function kick(p,op){need();await known();const P=X.party;if(!lead())no('notLeader');await send({[PP('members/'+p)]:null,[PP('n')]:P.n-1,[PP('last')]:last(op||'kick',p),...(op?{}:{[S('notes',p,'kick_'+me)]:{k:'kick',from:me,at:NOW,x:X.pid}})},'moved')}
const giveLead=async p=>{need();await known();if(!lead())no('notLeader');return send({[PP('leader')]:p,[PP('last')]:last('lead',p),[S('notes',p,'lead_'+me)]:{k:'lead',from:me,at:NOW,x:X.pid}},'moved')};
const disband=async ()=>{need();await known();if(!lead())no('notLeader');L.ungone(offP()).catch(()=>{});return send({[S('parties',X.pid)]:null,[S('memberOf',me)]:null})};
const setMode=async m=>{need();await known();if(!lead())no('notLeader');return send({[PP('mode')]:m})},setCap=async n=>{need();await known();if(!lead())no('notLeader');return send({[PP('cap')]:Math.max(X.party.n,PARTY.min,Math.min(PARTY.max,n))})},ready=async v=>{need();await known();return send({[PP('members/'+me+'/ready')]:v?X.party.mode:null})};
/* the leader's line has been broken for a minute: the longest present member takes over (the next one ten seconds later, if that one does not). The leader clears away who has been gone for ten minutes */
let tend=false;setInterval(async()=>{const P=X.party;if(!P||!X.line||tend)return;tend=true;try{const L0=P.members[P.leader],t=L.clock();if(P.leader!==me&&L0&&L0.off){const i=heirs(P,P.leader).filter(p=>!P.members[p].off).indexOf(me);if(i>=0&&t-L0.off>62000+i*10000)await D.patch({[PP('leader')]:me,[PP('last')]:last('lead',me)})}
 else if(P.leader===me){const s=Object.keys(P.members).find(p=>p!==me&&P.members[p].off&&t-P.members[p].off>605000);if(s)await kick(s,'stale')}}catch(e){}tend=false},5000);

/* for account.js, when the account is deleted: first what stands in the lists of others, then (in the same write as the account) his own */
async function wipe(){if(!X.on)return{};X.end=1;if(X.pid)await leave().catch(()=>{});const o={};Object.keys(X.friends).forEach(p=>{o[S('friends',me,p)]=null;o[S('friends',p,me)]=null});Object.keys(X.in).forEach(p=>Object.assign(o,drop(p,me)));Object.keys(X.out).forEach(p=>Object.assign(o,drop(me,p)));
 Object.keys(X.blocks).forEach(p=>o[S('blocks',me,p)]=null);Object.keys(X.notes).forEach(n=>o[S('notes',me,n)]=null);Object.keys(X.invites).forEach(n=>o[S('invites',me,n)]=null);Object.keys(X.recent).forEach(n=>o[S('recent',me,n)]=null);if(Object.keys(X.prefs).length)o[S('prefs',me)]=null;o[S('presence',me,cid)]=null;
 await D.patch(o);const l=await D.get(S('limits',me))||{};return Object.fromEntries(Object.keys(l).map(k=>[S('limits',me,k),null]))}

/* ---------- what the rest of the game sees ---------- */
const who=p=>{const c=card(p);return{pid:p,name:c.name,handle:c.handle,lost:!!c.lost,...(p===me?{st:!X.line?'off':busyP()?'busy':doing()[0],in:''}:statusOf(p))}};
const live=()=>Object.entries(X.invites).filter(([,v])=>L.clock()-v.at<9e5&&!X.blocks[v.from]);
const state=()=>({on:X.on,line:X.line,me,busy:busyP(),prefs:{req:'all',inv:'friends',pres:'friends',...X.prefs},friends:Object.keys(X.friends).map(who).sort((a,b)=>(a.st==='off')-(b.st==='off')||a.name.localeCompare(b.name,'th')),in:Object.entries(X.in).map(([p,at])=>({...who(p),at})).sort((a,b)=>b.at-a.at),out:Object.entries(X.out).map(([p,at])=>({...who(p),at})),blocks:Object.keys(X.blocks).map(who),
 invites:live().map(([id,v])=>({id,at:v.at,from:who(v.from)})),notes:Object.entries(X.notes).map(([id,v])=>({id,...v,who:who(v.from)})).sort((a,b)=>b.at-a.at),recent:Object.entries(X.recent).filter(([p])=>!X.blocks[p]).map(([p,v])=>({...who(p),at:v.at,k:v.k,rel:rel(p)})).sort((a,b)=>b.at-a.at).slice(0,30),
 party:X.party&&{id:X.pid,leader:X.party.leader,mine:X.party.leader===me,n:X.party.n,cap:X.party.cap,mode:X.party.mode,members:Object.entries(X.party.members).sort((a,b)=>a[1].at-b[1].at).map(([p,m])=>({...who(p),me:p===me,lead:p===X.party.leader,ready:m.ready===X.party.mode,gone:!!m.off}))},
 unread:Object.keys(X.in).filter(p=>!X.blocks[p]).length+live().length+Object.values(X.notes).filter(v=>v.at>(X.prefs.seen||0)).length});
const guard=f=>async(...a)=>{try{return await f(...a)}catch(e){throw e&&e.k?e:fail('other',e)}};
window.PCM_SOCIAL={state,rel,who,on(f){H.push(f);return()=>{const i=H.indexOf(f);if(i>=0)H.splice(i,1)}},open:v=>import('./social_ui.js').then(m=>m.open(v)).catch(e=>console.warn('social ui',e)),wipe,PARTY,
 ...Object.fromEntries(Object.entries({find,ask,accept,decline,cancel,unfriend,block,unblock,report,pref,seen,forget,unrecent,make,invite,join,declineInv,leave,kick,giveLead,disband,setMode,setCap,ready}).map(([k,f])=>[k,guard(f)])),busy};
/* a small notice at the edge for what comes in; loaded when the first one comes */
window.addEventListener('pcm-social-news',e=>import('./social_ui.js').then(m=>m.notice(e.detail)).catch(()=>{}));
const look=()=>{const s=O()&&O().state(),id=s&&s.me&&!s.suspended&&(s.st==='authed'||(X.on&&['interrupted','offline'].includes(s.st)))?s.me.pid:'';if(id!==me||!!id!==X.on){stop();if(id)start(id)}};
window.addEventListener('pcm-online',look);look();
