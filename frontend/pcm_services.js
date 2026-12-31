/* PCM frontend · shared services (read-only adapters over the systems that already exist).
   Nothing here owns a save. Every value is read from the module that owns it; every write goes through that module's API.
   New localStorage keys introduced by the frontend: pcmHome (opt-out), pcmHqSeen (first-visit stamp), pcmLast (last launched experience). */
(function(){'use strict';
const PCM=window.PCM=window.PCM||{};
const LS=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const SS=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const J=(k,d)=>{try{const v=JSON.parse(LS(k)||'null');return v==null?d:v}catch(e){return d}};
const safe=(f,d)=>{try{const v=f();return v==null?d:v}catch(e){return d}};

/* ---- profile: identity from g49me, season from TCG/pass, Operations rank from OPS (all read-only) ---- */
const profile=()=>{
 const me=J('g49me',null),t=safe(()=>TCG.home()||{},{}),bp=safe(()=>G49BP.strip(),null);
 const ops=safe(()=>{const S=OPS.state(),r=OPS.rankOf(S.xp||0);return{rank:r.r,pct:r.need?Math.round(100*r.cur/r.need):0}},null);
 return{name:safe(()=>window.PCM_ONLINE.name(),'')||(me&&!me.anon&&me.name?me.name.split(' ')[0]:(LS('netNick')||'')),
  tier:bp?bp.tier:(t.tier||0),tierMax:bp?bp.max:(t.max||0),tierPct:bp?bp.pct:0,season:bp?(bp.th||bp.en):(t.name||''),
  dust:t.dust||0,ops,dot:!!t.dot,free:t.free||0}};

/* ---- audio: adapter over A49 (music + sfx controller). No second music element, no second preference store ---- */
const audio={
 state:()=>safe(()=>A49.st,{mv:.32,sv:.55,sfx:true,muted:false}),
 unlocked:()=>!!safe(()=>A49.ok,false),
 sfx:k=>{try{A49.sfx&&A49.sfx(k)}catch(e){}},
 /* quiet room tone for the opening. Starts only after a user gesture (autoplay policy); volume follows the player's SFX volume and mute state */
 ambience(on){
  if(!on){if(audio._amb){const a=audio._amb;audio._amb=null;try{a.g.gain.setTargetAtTime(0,a.ctx.currentTime,.25);setTimeout(()=>{try{a.src.stop();a.ctx.close()}catch(e){}},900)}catch(e){}}return}
  if(audio._amb)return;const st=audio.state();if(st.muted||st.sfx===false)return;
  try{const X=window.AudioContext||window.webkitAudioContext;if(!X)return;const ctx=new X(),n=ctx.sampleRate*2,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);
   let l=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;l=(l+.02*w)/1.02;d[i]=l*3.2}
   const src=ctx.createBufferSource();src.buffer=b;src.loop=true;const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=420;
   const g=ctx.createGain();g.gain.value=0;src.connect(lp).connect(g).connect(ctx.destination);src.start();
   g.gain.setTargetAtTime(Math.min(.5,st.sv*.55),ctx.currentTime,.8);audio._amb={ctx,src,g}}catch(e){}}
};

/* ---- graphics: reduced motion = OS preference OR the existing PERFORMANCE MODE setting (perf) ---- */
const gfx={reduced:()=>matchMedia('(prefers-reduced-motion: reduce)').matches||LS('perf')==='1'||document.body.classList.contains('perf'),
 touch:()=>matchMedia('(pointer:coarse)').matches,portrait:()=>innerHeight>innerWidth*1.05};

/* ---- navigation: tiny event bus + current screen name (the HQ owns the screens) ---- */
const nav={cur:'boot',_h:{},on(e,f){(nav._h[e]=nav._h[e]||[]).push(f)},emit(e,a){(nav._h[e]||[]).forEach(f=>{try{f(a)}catch(x){console.warn('pcm nav',x)}})},go(s){const p=nav.cur;nav.cur=s;nav.emit('screen',{from:p,to:s})}};

/* ---- notifications: aggregate the red dots other modules already compute ---- */
const notify=()=>{const p=profile();const n=[];if(p.dot)n.push({k:'tcg',t:p.free?`ซองฟรี ${p.free} ซอง`:'มีของรอรับ'});return n};

/* ---- saves: read-only inventory of the storage keys each owner uses (diagnostics + tests; never writes) ---- */
const OWN={profile:['g49me','netNick'],audio:['a49vol','a49sfxv','a49mute','a49pause','a49sfx','a49off','a49lock','a49bg'],settings:['g49intro','g49hap','g49snow','g49vsOff','perf','opts'],
 tcg:['g49tcg','g49tcgBest'],brawl:['brWins','brSpd','brMap','brRules','brPerkOn','brLong','brFair','brCmd','brVar:ward'],operations:['g49ops','rlmPerks','rlm_hud','rlm_kb','brTact','rlm_fxq','rlmNightVar'],
 campaign:['g49_q6','g49_q5','g49_lt','hxProg','kdEndings'],frontend:['pcmHome','pcmHqSeen','pcmLast']};
const saves={owners:OWN,present:()=>{const o={};for(const k in OWN)o[k]=OWN[k].filter(x=>LS(x)!=null);return o}};

PCM.svc={LS,SS,J,safe,profile,audio,gfx,nav,notify,saves};
})();
