/* Realism native simulation. Match lifecycle and the frame loop. */
import { decorMap } from './DecalPainter.js';
import { modeHud } from './ObjectiveHud.js';
import { MS } from './state.js';
import { roleAssign } from './AISystem.js';
import { hurt } from './CombatSystem.js';
import { tempCoverTick } from './DestructionSystem.js';
import { crateTick, decoyTick, dropCrate, foes, intelTick, pickKS, scheduleTick, turretTick, useStreak } from './EquipmentSystem.js';
import { feed, hud, showPerks } from './HudSystem.js';
import { controlTick } from './InputSystem.js';
import { buyStart, modeInit, objTick } from './ObjectiveSystem.js';
import { actorTick, equip, mkActor, spawnPos, updCam } from './PlayerSystem.js';
import { endMatch } from './ProgressionSystem.js';
import { bulletTick, grenadeTick, hazardTick, mineTick } from './ProjectileSystem.js';
import { snd } from './SoundSystem.js';
import { casClear, casTick, gun } from './WeaponSystem.js';
import { effectTick, envStart, loadMap, nightStep, traceTick } from './WorldSystem.js';
import { DEVON, ENV, H, KS, VAR, W, WH, cam, cv, dark, dctx, fogC, opt } from './data.js';
import { $, K, PICK, clamp, firstWp, rnd } from './util.js';

export function readDF(){if(!DEVON)return;try{MS.DF=JSON.parse(localStorage.getItem('devFlags')||'{}')||{}}catch(e){MS.DF={}}}
export function demoCfg(n){const mk=(nm,cls)=>({name:nm,img:'',kit:{p:K(firstWp(cls)),s:K(firstWp('hg')),m:K(firstWp('me','kn')),mods:{},le:PICK(['frag','semtex','claymore','molotov','knife']),ta:PICK(['flash','smoke','stun','snap']),fu:PICK(['medkit','ammo','cover','rage','radar'])}});
 const cl=['ar','smg','sg','sn','lmg','mk'];const A=[],B=[];for(let i=0;i<n;i++){A.push(mk('A'+(i+1),PICK(cl)));B.push(mk('B'+(i+1),PICK(cl)))}A[0].kit.p=K(firstWp('ar'));const q=new URLSearchParams(location.search);return{n,A,B,demo:1,col:q.get('col')==='1',ev:q.get('ev')==='1',mode:q.get('mode')||'tdm',map:q.get('map')||'yard'}}
export function newGame(){loadMap(MS.CFG.map);dctx.clearRect(0,0,W,H);decorMap();ENV.ground(dctx,MS.MAPD);casClear();
 MS.G={t:0,A:0,B:0,bul:[],gren:[],mines:[],smoke:[],fire:[],fx:[],blood:[],crates:[],drops:[],flashes:[],pings:[],prints:[],feedL:[],acts:[],sched:[],marks:[],turrets:[],jam:Array(12).fill(0),revMode:Array(12).fill(0),winks:[],cr:rnd(9,14),over:0,shake:0,lim:MS.CFG.n*10,rev:Array(12).fill(0),intel:rnd(8,14),T:{}};
 MS.CFG.A.forEach((d,i)=>{const a=mkActor(d,0,i,i===0);MS.G.acts.push(a)});MS.CFG.B.forEach((d,i)=>MS.G.acts.push(mkActor(d,1,i,false)));
 MS.G.p=MS.G.acts[0];modeInit();envStart();MS.G.acts.forEach(a=>{equip(a);spawnPos(a)});roleAssign();buyStart(1);cam.x=clamp(MS.G.p.x-MS.VW/2,0,W-MS.VW);cam.y=clamp(MS.G.p.y-MS.VH/2,0,H-MS.VH);
 $('feed').innerHTML='';modeHud();feed('เริ่มแมตช์ · '+gun(MS.G.p).s.n);if(VAR.txt)feed('แผนที่สุ่ม · '+VAR.txt);MS.G.mmCache=null}
export function devTick(p){if(!DEVON||p.dead)return;
 if(MS.DF.rlGod){p.hp=p.mhp;p.st.lb=p.st.hb=p.st.fx=0;p.st.pn=0}
 if(MS.DF.rlAmmo)p.slots.forEach(g=>{if(g&&!g.melee){g.mag=g.s.mag;g.res=g.max}});
 if(MS.DF.rlCool){p.gr.le.n=Math.max(p.gr.le.n,3);p.gr.ta.n=Math.max(p.gr.ta.n,3);p.gr.fu.cd=0;p.gr.fu.ch=Math.max(p.gr.fu.ch,3)}
 if(MS.DF.rlKs&&p.ksq.length<1)p.ksq.push(pickKS());
 if(MS.DF.rlNoRec)p.rec=0;
 if(MS.DF.rlMeds)for(const k in p.med)p.med[k]=Math.max(p.med[k],3)}
/* one simulation frame. The order is part of the rules: keep it. */
export function update(dt){const p=MS.G.p;MS.G.t+=dt;if(MS.G.night)nightStep(dt);devTick(p);updCam(dt);
 controlTick(p,dt);
 for(const a of MS.G.acts)actorTick(a,dt);
 scheduleTick(dt);turretTick(dt);bulletTick(p,dt);grenadeTick(dt);mineTick(dt);hazardTick(dt);tempCoverTick(dt);decoyTick(dt);traceTick(dt);casTick(dt);effectTick(dt);crateTick(dt);intelTick(dt);
 if(!p.dead&&(p.hp<35||p.st.hb)){p.hbT=(p.hbT||0)-dt;if(p.hbT<=0){p.hbT=p.hp<20?.55:.85;snd('hb',1)}}
 $('fl').style.opacity=Math.max(0,(+$('fl').style.opacity||0)-dt*.5);
 objTick(dt);MS.G.shake*=.88;if(MS.G.t>=MS.G.cap&&!MS.G.over)endMatch();hud()}
export const play=()=>MS.G&&!MS.G.over&&$('sPk').className.indexOf('on')<0&&$('sEnd').className.indexOf('on')<0&&$('sPs').className.indexOf('on')<0;
export function start(cfg){MS.CFG=cfg;$('sEnd').classList.remove('on');showPerks()}
export function size(){const r=$('stage').getBoundingClientRect(),w=r.width||innerWidth,h=r.height||innerHeight,A=620000,d=Math.min(2,devicePixelRatio||1);MS.VW=clamp(Math.round(Math.sqrt(A*w/h)),420,W);MS.VH=clamp(Math.round(Math.sqrt(A*h/w)),420,H);cv.width=Math.round(w*d);cv.height=Math.round(h*d);dark.width=MS.VW;dark.height=MS.VH;fogC.width=MS.VW;fogC.height=MS.VH;document.body.classList.toggle('portrait',h>w)}
export function step(ms){const dt=Math.min(.05,ms/1000||0);if(MS.G&&play()){MS.fa+=dt;MS.fn++;if(MS.fn>=120){if(MS.fa/MS.fn>1/36&&opt.light){opt.light=0;feed('เครื่องช้า · ปิดแสงแฟลชอัตโนมัติ')}MS.fa=MS.fn=0}update(dt*(WH.on?.3:1))}}
/* ================= boot / messaging ================= */
export function devCmd(c,arg){if(!DEVON||!MS.G)return;const p=MS.G.p;switch(c){
 case 'ks':if(KS[arg]){if(p.ksq.length>=2)p.ksq.shift();p.ksq.push(arg)}break;
 case 'ksUse':useStreak(p);break;
 case 'crate':dropCrate(p.x+rnd(-80,80),p.y+rnd(-80,80),false);break;
 case 'crateKs':dropCrate(p.x+rnd(-80,80),p.y+rnd(-80,80),true);break;
 case 'refill':p.slots.forEach(g=>{if(g&&!g.melee){g.mag=g.s.mag;g.res=g.max}});p.gr.le.n+=2;p.gr.ta.n+=2;p.gr.fu.cd=0;p.gr.fu.ch+=1;for(const k in p.med)p.med[k]+=2;break;
 case 'heal':p.hp=p.mhp;p.st.lb=p.st.hb=p.st.fx=0;p.st.pn=0;p.blind=p.stun=0;break;
 case 'bleed':p.st.hb=1;break;case 'fx':p.st.fx=1;break;case 'pain':p.st.pn=30;p.st.pnI=0;break;
 case 'kill':for(const o of foes(p))hurt(o,p,9999,'body',0,'ex');break;
 case 'win':MS.G.A=MS.G.lim;endMatch();break;case 'lose':MS.G.B=MS.G.lim;endMatch();break;
 case 'time':MS.G.t+=60;break;case 'shield':p.ov=120;p.ovT=60;break;
 case 'enemyStrike':{const e=MS.G.acts.find(x=>x.team!==p.team&&!x.dead);if(e){e.ksq.unshift('airstrike');e.ai.lastT=p;useStreak(e)}break}
 }}
