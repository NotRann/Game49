/* opx.js — ปฏิบัติการ 49 (Operations): single-player Brawl with Gunsmith, gear, camo grind, ammo/reload,
   destructible cover, team combos, night vision, bigger 2v2/3v3 maps + minimap. Weapon XP also comes from Skirmish. */
(function(){
const D=window.OPX_DATA;if(!D)return;
const LK='g49ops',E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let S=(()=>{try{return JSON.parse(localStorage.getItem(LK)||'{}')}catch(e){return {}}})();S.xp=S.xp||0;S.wxp=S.wxp||{};S.ld=S.ld||{};S.ko=S.ko||{};S.n=S.n||1;S.team=S.team||[];
const save=()=>{try{localStorage.setItem(LK,JSON.stringify(S))}catch(e){}};
const hyp=Math.hypot,R=(a,b)=>a+Math.random()*(b-a),PICK=a=>a[Math.floor(Math.random()*a.length)];
/* ---------- progression ---------- */
const rankOf=xp=>{let r=1,need=300;while(xp>=need&&r<55){xp-=need;r++;need=300+r*60}return {r,cur:xp,need}};
/* dev console switch "unlock all": opens every gate while it is on. Real XP, ranks and K.O. counts are never written. */
const devAll=()=>!!(window.DEV&&DEV.on&&DEV.flags&&DEV.flags.rlAll);
/* level 30 is the highest there is: nothing may ask for more */for(const s in D.A)for(const a of D.A[s])if(a[4]>30)a[4]=30;
/* attachments: once one is unlocked it is unlocked for everybody and on every weapon it fits. The best level any fighter has reached counts */
const plv=()=>{if(devAll())return 30;let x=0;for(const k in S.wxp)if(+S.wxp[k]>x)x=+S.wxp[k];return Math.min(30,1+Math.floor(Math.sqrt(x/60)))};
const wlv=nm=>devAll()?30:Math.min(30,1+Math.floor(Math.sqrt((S.wxp[nm]||0)/60)));
const wNext=nm=>{const l=wlv(nm);return l>=30?null:60*l*l};
const camoOK=(nm,i)=>{if(devAll())return true;const k=S.ko[nm]||0,C=D.CAMO;if(i<4)return k>=C[i][4];if(i===4)return k>=C[3][4];const g=Object.keys(S.ko).filter(n=>(S.ko[n]||0)>=C[3][4]).length;return g>=10};
/* ---------- fighters ---------- */
const isBeta=p=>!!p&&(p.betaS||['β','50m','50f'].includes(p.cat));
const okP=p=>p&&p.s&&p.img&&!p.npc&&!isBeta(p);
const kitOf=p=>{try{return brKit(p)}catch(e){return null}};
function wclass(p){const k=kitOf(p);if(!k)return null;const w=k.wp||{};
 if(w.k==='gun')return w.split?'sg':(w.cd||1)<=0.9?'smg':(w.cd||1)<=1.4?'ar':'mk';
 if(w.k==='beam')return 'sn';if(w.k==='lob')return 'lmg';if(w.k==='boom')return 'sg';return null}
const ammoK=p=>{const k=kitOf(p);return !!k&&['gun','lob','boom'].includes(k.wp.k)};
const nvOf=p=>D.NV.some(t=>String(p.name).includes(t));
/* ---------- armory ---------- */
const WP=D.WP,WBY={};WP.forEach(w=>WBY[w[2]+'|'+w[0]]=w);
const K=w=>w?w[2]+'|'+w[0]:'',wOf=k=>k?WBY[k]||null:null,SUBof=w=>D.SUBS[w[2]][w[3]];
const wlist=(c,sub,own)=>WP.filter(w=>w[2]===c&&!(D.FI||{})[K(w)]&&(!sub||w[3]===sub)&&(!(D.CV||{})[K(w)]||K(w)===own));
const firstFree=(c,sub)=>{const L=wlist(c,sub);return L.find(w=>w[9]<=1)||L[0]};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const isRanged=p=>!!wclass(p);
function ld(p){const nm=p.name,c=wclass(p)||'ar',L=S.ld[nm]=S.ld[nm]||{};['p','s','m'].forEach(k=>{if(L[k]&&D.WREN&&D.WREN[L[k]])L[k]=D.WREN[L[k]]});const P=wOf(L.p);
 if(c){if(!P||P[2]==='me'||['hg','ln'].includes(P[2])){if(P&&P[2]==='me'&&!wOf(L.m))L.m=L.p;L.p=K(firstFree(c))}if(L.s==null||(L.s&&!wOf(L.s)))L.s=K(firstFree('hg'));if(!wOf(L.m))L.m=K(firstFree('me','kn'))}
 else{if(!P||P[2]!=='me')L.p=K(firstFree('me','kn'));if(L.s==null||(L.s&&!wOf(L.s))||(L.s&&wOf(L.s)[2]!=='hg'))L.s=K(firstFree('hg'));L.m=''}
 delete L.wi;L.att=L.att||{};L.satt=L.satt||{};if(D.AMAP&&L.av!==D.AV){for(const k in L.att){const m=D.AMAP[k];if(m&&m[L.att[k]]!=null)L.att[k]=m[L.att[k]]}L.av=D.AV}L.le=L.le||'frag';L.ta=L.ta||'flash';L.fu=L.fu||'medkit';if(L.camo==null)L.camo=-1;return L}
function mods(p,L){const m={};Object.entries(L.att||{}).forEach(([s,i])=>{const a=(D.A[s]||[])[i];if(a)Object.entries(a[3]).forEach(([k,v])=>m[k]=(m[k]||0)+v)});return m}
/* a gun's sheet stats become multipliers on the fighter's own attack */
function prof(w,m){m=m||{};const c=w[2],C=D.CL2[c],X=SUBof(w)[2];
 const acc=(X.acc||0)+(m.acc||0);
 return {w,c,sub:w[3],X,name:w[0],
  cd:clamp(Math.sqrt(720/w[5]),.55,2.6)/(1+(m.rof||0)/100),
  dm:clamp(Math.sqrt(w[4]/30),.8,2.6)*C.b*(1+((X.dmg||0)+(m.dmg||0))/100),
  rng:clamp(110+w[7]*7.5,160,900)*(1+((X.rng||0)+(m.r||0))/100),
  mag:Math.max(1,Math.round(AMMO.capM(K(w),m)/3.5)),cap:AMMO.capM(K(w),m),magT:AMMO.capM(K(w),m)/w[5]*60,
  rl:clamp(w[8]*.9,.8,4.5)*(1+((X.rl||0)-(m.rl||0))/100),
  mv:C.mv*(1+((X.sp||0)+(m.sp||0))/100),spr:C.sp*clamp(1-acc/40,.25,1.8),v:C.v*(1+(m.vel||0)/100),
  sil:!!(X.sil||m.sil),th:!!m.th,pen:!!(X.pen||m.pen),amr:!!X.amr,burst:X.burst||0,spin:!!X.spin,kb:!!X.kb,stag:X.stag||0,crit:X.crit||0,cov:X.cov||1}}
function wstats(p,L){const w=wOf(L.p);return w&&!['me','hg','ln'].includes(w[2])?prof(w,mods(p,L)):null}
const wName=p=>{const w=wOf(ld(p).p);return w?w[0]:'—'};
const gearOK=(g,k)=>{const it=D.G[g].find(x=>x[0]===k);return it&&(devAll()||rankOf(S.xp).r>=it[4])};

/* ---------- UI ---------- */
let SEL=0,TAB='w',OPEN=null,TACT=null; /* TACT = loadout step launched from Brawl's Tactical switch */
function css(){if(document.getElementById('opxCss'))return;const s=document.createElement('style');s.id='opxCss';s.textContent=`
.opx{--ac:#f2a93b;--ln:rgba(255,255,255,.09);--s1:#13171f;--s2:#1a1f29;--mu:#8f9aad;color:#eceff4;display:flex;flex-direction:column;gap:12px;width:min(760px,100%)}
.opx-hd{display:flex;align-items:center;gap:12px}.opx-hd h2{margin:0;font:700 22px "Oswald","Kanit",sans-serif;letter-spacing:.02em}.opx-hd small{display:block;color:var(--mu);font-size:12px}
.opx-rk{margin-left:auto;text-align:right;min-width:130px}.opx-rk b{font:700 18px "Oswald",sans-serif;color:var(--ac)}.opx-bar{height:6px;border-radius:3px;background:#ffffff14;overflow:hidden;margin-top:4px}.opx-bar i{display:block;height:100%;background:var(--ac)}
.opx-seg{display:flex;gap:6px}.opx-seg button{flex:1;padding:9px;border-radius:10px;border:1px solid var(--ln);background:var(--s1);color:#eceff4;font:inherit;cursor:pointer}.opx-seg button.on{border-color:var(--ac);color:var(--ac)}
.opx-team{display:flex;gap:8px}.opx-sl{flex:1;min-width:0;border:1px solid var(--ln);background:var(--s1);border-radius:12px;padding:6px;color:#eceff4;font:inherit;cursor:pointer;display:flex;gap:8px;align-items:center;text-align:left}
.opx-sl.on{border-color:var(--ac);box-shadow:inset 0 0 0 1px var(--ac)}.opx-sl img{width:40px;height:50px;object-fit:cover;object-position:50% 15%;border-radius:6px}.opx-sl b{display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.opx-sl small{color:var(--mu);font-size:11px}
.opx-sl.em{justify-content:center;color:var(--mu);min-height:62px}
.opx-bk{align-self:flex-start;background:var(--s1);border:1px solid var(--ln);color:#eceff4;border-radius:8px;min-height:38px;padding:0 12px;font:inherit;font-size:13px;cursor:pointer;margin-bottom:8px}
.opx-pick{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:6px;max-height:230px;overflow:auto;padding:2px}
.opx-pick button{border:1px solid var(--ln);background:var(--s1);border-radius:8px;padding:2px;cursor:pointer;position:relative}.opx-pick button.on{border-color:var(--ac)}.opx-pick button.tk{opacity:.35}
.opx-pick img{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 15%;border-radius:6px;display:block}.opx-pick i{position:absolute;right:3px;top:3px;font-style:normal;font-size:12px}
.opx-card{background:var(--s1);border:1px solid var(--ln);border-radius:14px;padding:12px}
.opx-tabs{display:flex;border-bottom:1px solid var(--ln);margin:-2px 0 10px}.opx-tabs button{flex:1;background:none;border:0;color:var(--mu);padding:9px 0;font:inherit;cursor:pointer}.opx-tabs button.on{color:var(--ac);box-shadow:inset 0 -2px 0 var(--ac)}
.opx-w{display:flex;gap:6px;overflow-x:auto;padding-bottom:4px}.opx-w button{flex:none;border:1px solid var(--ln);background:var(--s2);color:#eceff4;border-radius:9px;padding:7px 10px;font:inherit;font-size:12.5px;cursor:pointer}.opx-w button.on{border-color:var(--ac);color:var(--ac)}
.opx-wn{display:flex;justify-content:space-between;align-items:baseline;margin:8px 0}.opx-wn b{font:700 20px "Oswald",sans-serif}.opx-wn small{color:var(--mu)}
.opx-st{display:grid;grid-template-columns:72px 1fr 40px;gap:6px;align-items:center;font-size:12px;margin:3px 0}.opx-st u{height:6px;background:#ffffff12;border-radius:3px;position:relative;overflow:hidden}.opx-st u i{position:absolute;top:0;bottom:0;left:0;background:#cfd6e0}.opx-st u s{position:absolute;top:0;bottom:0}.up{color:#3fb950}.dn{color:#ef4444}
.opx-slots{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;margin-top:10px}
.opx-slt{border:1px solid var(--ln);background:var(--s2);border-radius:10px;padding:7px 9px;text-align:left;color:#eceff4;font:inherit;cursor:pointer}.opx-slt.on{border-color:var(--ac)}.opx-slt small{display:block;color:var(--mu);font-size:11px}.opx-slt b{display:block;font-size:12.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.opx-slt.eq b{color:var(--ac)}
.opx-opts{display:flex;flex-direction:column;gap:5px;margin-top:8px}.opx-op{display:flex;justify-content:space-between;gap:10px;align-items:center;border:1px solid var(--ln);background:#11141b;border-radius:10px;padding:8px 10px;color:#eceff4;font:inherit;text-align:left;cursor:pointer}
.opx-chips{display:flex;flex-wrap:wrap;gap:4px;margin:3px 0}.opx-chips i{font-style:normal;font-size:11px;font-weight:700;padding:1px 7px;border-radius:999px;border:1px solid #fff2;background:#ffffff0d;white-space:nowrap}.opx-chips i.up{color:#4ade80;border-color:#4ade8066;background:#4ade8014}.opx-chips i.dn{color:#f87171;border-color:#f8717166;background:#f8717114}.opx-chips i.fl{color:#fbbf24;border-color:#fbbf2466}.opx-op.on{border-color:var(--ac);background:#1b1810}.opx-op.lk{opacity:.45;cursor:default}.opx-op b{font-weight:500;font-size:13px}.opx-op small{display:block;font-size:11px;color:var(--mu)}.opx-op small.fx{color:#8fb3d1;font-size:10.5px;margin-top:3px;line-height:1.35}.opx-fx{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0 2px}.opx-fx i{font-style:normal;font-size:11px;border:1px solid var(--ln);background:#11141b;border-radius:99px;padding:2px 8px;color:#cfd8e3}.opx-op em{font-style:normal;font-size:11px;white-space:nowrap}
.opx-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}.opx-gh{color:var(--mu);font-size:12px;margin:10px 0 6px}
.opx-cm{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:6px}.opx-cm button{border:1px solid var(--ln);background:var(--s2);border-radius:10px;padding:8px;color:#eceff4;font:inherit;text-align:left;cursor:pointer}.opx-cm button.on{border-color:var(--ac)}.opx-cm button.lk{opacity:.45}.opx-cm u{display:block;height:24px;border-radius:6px;margin-bottom:6px}.opx-cm small{display:block;color:var(--mu);font-size:11px}
.opx-go{width:100%;padding:13px;border:0;border-radius:12px;background:var(--ac);color:#1a1206;font:700 16px "Kanit",sans-serif;cursor:pointer}.opx-go:disabled{opacity:.45}
.opx-note{color:var(--mu);font-size:12px;margin:0}
.opx-gb{display:grid;grid-template-columns:1.25fr 1fr 1fr 1fr;gap:6px;margin:6px 0}.opx-gb button{position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:58px;padding:5px 4px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:#13171f;color:#eceff4;font:inherit;cursor:pointer}
.opx-gb button i{font-style:normal;font-size:20px;line-height:1}.opx-gb button b{font-size:10.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.opx-gb button em{font-style:normal;font-size:10.5px;color:#f2a93b}
.opx-gb button.off{opacity:.45}.opx-gb button[data-g=fu]::before{content:'';position:absolute;left:0;bottom:0;height:3px;width:var(--c,0%);background:#f2a93b}.opx-gb button.rdy{border-color:#f2a93b;box-shadow:inset 0 0 0 1px #f2a93b}
.opx-gb .ogb-me{flex-direction:row;gap:6px;justify-content:flex-start;text-align:left}.opx-gb .ogb-me img{width:30px;height:38px;object-fit:cover;object-position:50% 15%;border-radius:6px}.opx-gb .ogb-me span{font-size:12px;min-width:0}.opx-gb .ogb-me small{display:block;font-size:10.5px;color:#8f9aad}
.opx-as{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));gap:6px;margin-bottom:8px}.opx-as button{text-align:left;background:var(--s2);border:1px solid var(--ln);border-radius:10px;padding:7px 9px;color:#eceff4;font:inherit;cursor:pointer;min-width:0}.opx-as button.on{border-color:var(--ac);box-shadow:inset 0 -2px 0 var(--ac)}.opx-as small{display:block;font-size:10.5px;color:var(--mu)}.opx-as b{display:block;font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.opx-w.sub{margin-top:4px}.opx-w.sub button{font-size:11.5px;padding:5px 9px;background:transparent}.opx-w button.on{background:rgba(242,169,59,.12)}
.opx-hero{margin:8px 0;padding:12px;border-radius:12px;background:linear-gradient(135deg,#171c26,#10141b);border:1px solid var(--ln)}.opx-hero>small{color:var(--mu);font-size:11.5px}.opx-hero>b{display:block;font:700 24px "Oswald","Kanit",sans-serif;line-height:1.15;margin:2px 0}.opx-hero>b+small{display:block;margin:-2px 0 3px;font-size:11px}.opx-hero>p{margin:0;color:#cbd2dc;font-size:12.5px}
.opx-n{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-top:10px}.opx-n.m{grid-template-columns:repeat(3,1fr)}.opx-n div{background:#0b0e13;border-radius:8px;padding:6px 4px;text-align:center}.opx-n b{display:block;font:600 15px "Oswald",sans-serif}.opx-n small{font-size:10px;color:var(--mu)}.opx-n i{display:block;font-style:normal;font-size:10.5px;min-height:13px;color:var(--mu)}.opx-n i.up{color:#3fb950}.opx-n i.dn{color:#ef4444}
.opx-ha{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:12px;color:var(--mu)}.opx-ha span{flex:1}.opx-ha .am,.opx-ls .am{color:var(--ac)}.opx-ha button{border:1px solid var(--ln);background:var(--s2);color:#eceff4;border-radius:9px;padding:8px 12px;font:inherit;cursor:pointer}.opx-ha button.on{border-color:var(--ac);color:var(--ac)}.opx-ha button.pri{background:var(--ac);color:#1a1206;border-color:var(--ac);font-weight:600}
.opx-tl{display:flex;gap:6px;margin:4px 0 6px}.opx-tl input{flex:1;min-width:0;background:var(--s2);border:1px solid var(--ln);border-radius:9px;color:#eceff4;padding:8px 10px;font:inherit;font-size:13px}.opx-tl select{background:var(--s2);border:1px solid var(--ln);border-radius:9px;color:#eceff4;padding:0 8px;font:inherit;font-size:12.5px}
.opx-ls{max-height:300px;overflow-y:auto;display:flex;flex-direction:column;gap:3px;padding-right:2px}.opx-ls button{display:flex;align-items:center;gap:8px;text-align:left;background:#11151c;border:1px solid rgba(255,255,255,.05);border-radius:9px;padding:7px 10px;color:#eceff4;font:inherit;cursor:pointer}.opx-ls button span{flex:1;min-width:0}.opx-ls button b{display:block;font-size:13px;font-weight:600}.opx-ls button small{display:block;font-size:11px;color:var(--mu)}.opx-ls button em{font-style:normal;font-size:11.5px;color:var(--mu)}.opx-ls button.on{border-color:rgba(242,169,59,.55);background:#1a1710}.opx-ls button.lk{opacity:.45}
.opx-gh2{display:flex;justify-content:space-between;font-size:11px;color:var(--ac);padding:6px 2px 2px;position:sticky;top:0;background:var(--s1);z-index:1}.opx-gh2 span+span{color:var(--mu)}
.opx-res{margin-top:12px;padding:10px 12px;border-radius:12px;background:#13171f;border:1px solid rgba(242,169,59,.35);color:#eceff4;text-align:left;font-size:13px}.opx-res b{color:#f2a93b}`;document.head.appendChild(s)}
/* REALISM shows soldiers of its own (js/rlm_ident.js), never people of class 49 */const IDN=p=>window.RLMID?{name:RLMID.of(p).call,img:RLMID.of(p).img}:{name:'SOLDIER',img:''},SHOWN=p=>TACT||window.__OPM?IDN(p):{name:p.name.split(' ')[0],img:p.img};
const roster=()=>RGP.map((p,i)=>[p,i]).filter(([p])=>okP(p));
function statRow(lab,base,val,max=100,suf=''){const a=Math.min(base,val)/max*100,b=Math.max(base,val)/max*100,d=Math.round(val-base);return `<div class="opx-st"><span>${lab}</span><u><i style="width:${a}%"></i>${d?`<s style="left:${a}%;width:${b-a}%;background:${d>0?'#3fb950':'#ef4444'}"></s>`:''}</u><span class="${d>0?'up':d<0?'dn':''}" style="text-align:right">${d?(d>0?'+':'')+d+suf:'—'}</span></div>`}
/* armory: slots → class rail → subtype chips → hero → sorted, searchable list */
let AS='p',AC=null,ASB='',ASEL=null,AQ='',ASO='g',GS=0;
const MECL=['kn','hv','du','sh','sp'];
function slotsOf(me){return [['p','หลัก',['ar','br','smg','lmg','mk','sn','sg']],['s','รอง',['hg','ln']],['m','ประชิด',['me']]]}
const fmOf=w=>{if(!w||w[2]==='me')return '';const X=((D.SUBS[w[2]]||{})[w[3]]||[0,0,{}])[2]||{},b=X.burst||0;if(X.hyper)return 'HYPERBURST×'+b+' / AUTO / SEMI';if(b)return 'BURST×'+b+' / SEMI';if(w[2]==='br'||['ar','smg','lmg'].includes(w[2])||(w[2]==='hg'&&w[3]==='au'))return 'AUTO / SEMI';return 'SEMI'};
function stat5(w,b){const me=w[2]==='me',f=me?[['ดาเมจ',0],['ความเร็ว',1],['ระยะ',2]]:[['ดาเมจ',4],['RPM',5],['ระยะ',7],['แม็ก',6],['รีโหลด',8,1]];
 const val=(x,k)=>x[2]==='me'?D.MEL[x[3]][k]:x[k];
 return `<div class="opx-n${me?' m':''}">${f.map(([l,k,inv])=>{const v=val(w,k),bv=b&&b[2]===w[2]||b&&(b[2]==='me')===me?val(b,k):v,d=+(v-bv).toFixed(1),g=inv?d<0:d>0;return `<div><b>${v}</b><small>${l}</small><i class="${d?(g?'up':'dn'):''}">${d?(d>0?'+':'')+d:'—'}</i></div>`}).join('')}${fmOf(w)?`<div><b>${fmOf(w)}</b><small>โหมดยิง</small><i></i></div>`:''}</div>`}
function armory(me,L,lv,nx){const SL=slotsOf(me);if(!SL.find(s=>s[0]===AS))AS='p';const cur=SL.find(s=>s[0]===AS),eqk=L[AS],eqw=wOf(eqk);
 if(!AC||!cur[2].includes(AC)){AC=eqw?eqw[2]:cur[2][0];if(!cur[2].includes(AC))AC=cur[2][0];ASB=eqw&&eqw[2]===AC?(AC==='me'?eqw[3]:''):'';ASEL=eqk}
 const subs=Object.keys(D.SUBS[AC]),L0=wlist(AC,ASB||null,eqw?K(eqw):''),sel=wOf(ASEL)&&L0.includes(wOf(ASEL))?wOf(ASEL):(eqw&&L0.includes(eqw)?eqw:L0[0]);
 const GOi=g=>{const i=D.GO.indexOf(g);return i<0?9:i};
 const SO={g:(a,b)=>GOi(a[1])-GOi(b[1])||a[9]-b[9],u:(a,b)=>a[9]-b[9]||a[0].localeCompare(b[0]),n:(a,b)=>a[0].localeCompare(b[0]),d:(a,b)=>b[4]-a[4],f:(a,b)=>b[5]-a[5],r:(a,b)=>b[7]-a[7]};
 const q=AQ.trim().toLowerCase(),R=L0.filter(w=>!q||w[0].toLowerCase().includes(q)||(w[10]||'').toLowerCase().includes(q)).sort(SO[AC==='me'&&'dfr'.includes(ASO)?'g':ASO]);
 let h=`<div class="opx-as">${SL.map(([k,n])=>{const w=wOf(L[k]);return `<button data-v="as:${k}" class="${k===AS?'on':''}"><small>${n}</small><b>${w?E(w[0]):'ไม่ใช้'}</b><small>${w?E(w[2]==='me'?D.SUBS.me[w[3]][0]:D.CL2[w[2]].s):'—'}</small></button>`}).join('')}</div>
 <div class="opx-w">${cur[2].map(c=>`<button data-v="ac:${c}" class="${c===AC?'on':''}">${E(D.CL2[c].s)} <span style="opacity:.6">${wlist(c).length}</span></button>`).join('')}${AS==='s'?`<button data-v="sx" class="${!L.s?'on':''}">ไม่ใช้</button>`:''}</div>
 <div class="opx-w sub"><button data-v="sb:" class="${!ASB?'on':''}">ทั้งหมด</button>${subs.map(k=>`<button data-v="sb:${k}" class="${ASB===k?'on':''}">${E(D.SUBS[AC][k][0])}</button>`).join('')}</div>`;
 if(sel){const sb=SUBof(sel),lk=sel[9]>lv,isEq=K(sel)===eqk;
  h+=`<div class="opx-hero"><small>${E(D.CL2[sel[2]].n)} · ${E(sb[0])} · ${E(D.GAME[sel[1]]||sel[1])}</small><b>${E(sel[0])}</b>${sel[10]&&sel[10]!==sel[0]?`<small>ในเกม CoD: ${E(sel[10])}</small>`:''}<p>${E(sb[1])}</p>${stat5(sel,eqw)}
   <div class="opx-ha">${isEq?'<span class="am">● ติดตั้งอยู่</span>':lk?`<span>🔒 ปลดที่เลเวลอาวุธ ${sel[9]} (ตอนนี้ ${lv})</span>`:`<span>เทียบกับ ${eqw?E(eqw[0]):'ไม่ใช้'}</span>`}
   ${((AS==='p'&&isEq&&!['me'].includes(sel[2]))||(AS==='s'&&isEq&&sel[2]==='hg'&&D.PSLOTS))?`<button data-v="gs" class="${GS?'on':''}">🔧 Gunsmith</button>${window.GSM?'<button data-v="g3">แต่งแบบ 3D</button>':''}`:''}${!isEq&&!lk?`<button class="pri" data-v="eq">ติดตั้ง</button>`:''}</div></div>`}
 if(GS&&((AS==='p'&&sel&&K(sel)===eqk&&sel[2]!=='me')||(AS==='s'&&sel&&K(sel)===eqk&&sel[2]==='hg')))h+=gunsmith(me,L,lv);
 else{h+=`<div class="opx-tl"><input id="opxQ" placeholder="ค้นหาอาวุธ…" value="${E(AQ)}"><select id="opxSo">${[['g','ตามเกม'],['u','ปลดล็อกก่อน'],['n','ชื่อ A–Z']].concat(AC==='me'?[]:[['d','ดาเมจ'],['f','ยิงเร็ว'],['r','ระยะ']]).map(([k,t])=>`<option value="${k}"${ASO===k?' selected':''}>${t}</option>`).join('')}</select></div><div class="opx-ls">`;
  let lg='';R.forEach(w=>{if(ASO==='g'&&w[1]!==lg){lg=w[1];h+=`<div class="opx-gh2"><span>${E(D.GAME[w[1]]||w[1])}</span><span>${R.filter(x=>x[1]===lg).length}</span></div>`}
   const lk=w[9]>lv,on=K(w)===eqk,sb=SUBof(w);h+=`<button data-v="pw:${E(K(w))}" class="${w===sel?'on':''}${lk?' lk':''}"><span><b>${E(w[0])}</b><small>${ASO==='g'?'':E(w[1])+' · '}${E(sb[0])}${w[2]==='me'?'':` · ${fmOf(w)} · ดาเมจ ${w[4]} · ${w[5]} RPM`}</small></span><em class="${on?'am':''}">${lk?'🔒 Lv '+w[9]:on?'✓':''}</em></button>`});
  h+=(R.length?'':'<p class="opx-note" style="text-align:center;padding:10px">ไม่พบอาวุธ</p>')+'</div>'}
 return h+`<p class="opx-note" style="margin-top:6px">เลเวลอาวุธของ ${E(SHOWN(me).name)}: ${lv}${nx?` · ${S.wxp[me.name]||0}/${nx} XP`:' · MAX'} · ใช้ปลดปืนและอุปกรณ์เสริม</p>`}
const CH=[['dmg','ดาเมจ'],['acc','ความแม่น'],['r','ระยะ'],['rof','ความเร็วยิง'],['vel','ความเร็วกระสุน'],['sp','ความเร็วเดิน'],['mag','แม็ก'],['rl','รีโหลดเร็ว']],CF=[['sil','🔇 เงียบ'],['th','🌡️ Thermal'],['pen','🔩 เจาะ'],['fl','💥 สะดุด'],['nade','💣 ระเบิด'],['auto','🔫 ออโต้'],['loud','📡 ถูกเห็น']];
function chips(m){m=m||{};const o=CH.filter(([k])=>m[k]).map(([k,l])=>`<i class="${m[k]>0?'up':'dn'}">${l} ${m[k]>0?'+':'−'}${Math.abs(m[k])}%</i>`);CF.forEach(([k,l])=>{if(m[k])o.push(`<i class="fl${k==='loud'?' dn':''}">${l}${k==='nade'?' +'+m[k]:''}</i>`)});return o.join('')||'<i>—</i>'}
function fxTxt(s,a){const m=a[3]||{},t=[];
 if(s==='opt'){const mm=/(\d+(?:\.\d+)?)\s*x/i.exec(a[0]+' '+(a[1]||'')),z=mm?parseFloat(mm[1]):1;t.push(z>1?'🔭 ซูม '+z+'x · มุมมองแคบลง เห็นไกลขึ้น':'👁️ มุมมองกว้างปกติ')}
 if(m.sil)t.push('🔇 ยิงแล้วไม่ขึ้นแผนที่ · แสงปากกระบอกน้อย');if(m.loud)t.push('📡 ศัตรูเห็นลำเลเซอร์ของคุณ');if(m.pen)t.push('🔩 เจาะผนังบางและที่กำบังได้');if(m.fl)t.push('💥 ทำให้เป้าหมายสะดุด');if(m.th)t.push('🌡️ มองทะลุควัน');
 if(m.mag)t.push(m.mag>0?'📦 จุกระสุนเพิ่ม':'📦 จุกระสุนน้อยลง');if(m.vel)t.push('➡️ กระสุนเร็วขึ้น');if(m.sp<0)t.push('🐢 เดินช้าลง');else if(m.sp>0)t.push('👟 ปรับตัวไวขึ้น');if(m.nade)t.push('💣 ระเบิดมือ +'+m.nade);if(m.auto)t.push('🔫 ปืนยิงรัวเปลี่ยนเป็นยิงอัตโนมัติเต็มรูปแบบ (ใช้ได้กับปืนโหมด BURST เท่านั้น)');
 t.push('⚖️ น้ำหนัก −1.2% ความเร็ว');return t.join(' · ')}
function fxSum(L){const att=L.att||{},t=[];let n=0,z=1,las=0,sil=0,pen=0;for(const s in att){const a=(D.A[s]||[])[att[s]];if(!a)continue;n++;const m=a[3]||{};if(s==='opt'){const mm=/(\d+(?:\.\d+)?)\s*x/i.exec(a[0]+' '+(a[1]||''));if(mm)z=Math.max(z,+mm[1])}if(m.loud)las=1;if(m.sil)sil=1;if(m.pen)pen=1}
 if(z>1)t.push('🔭 ซูม '+z+'x');if(las)t.push('📡 เลเซอร์ (ศัตรูเห็น)');if(sil)t.push('🔇 ชุดเงียบ');if(pen)t.push('🔩 เจาะที่กำบัง');if(n)t.push('⚖️ ความเร็ว −'+(n*1.2).toFixed(1)+'%');return t}
function gunsmith(me,L0,lv){const PS=AS==='s',L=PS?{p:L0.s,att:L0.satt||{}}:L0,MX=PS?D.PMAX:D.MAXATT,SK=PS?D.PSLOTS:Object.keys(D.SLOTN).filter(s=>s!=='trg'||/^BURST×[3-9]/.test(fmOf(wOf(L.p)))),SN=s=>D.SLOTN[s]||(D.PSLOTN||{})[s]||s;const ws=PS?(wOf(L.p)?prof(wOf(L.p),mods(me,L)):null):wstats(me,L);if(!ws)return '';const used=Object.keys(L.att).length,b=prof(ws.w,{});
 let h=`${statRow('ระยะ',b.rng/9,ws.rng/9)}${statRow('ความคล่อง',b.mv*50,ws.mv*50)}${statRow('อัตรายิง',100/b.cd/2,100/ws.cd/2)}${statRow('ความนิ่ง',60-b.spr*300,60-ws.spr*300)}${statRow('กระสุน',b.cap,ws.cap,100)}${statRow('รีโหลด',100-b.rl*15,100-ws.rl*15)}
  <div class="opx-fx">${fxSum(L).map(x=>`<i>${E(x)}</i>`).join('')}</div><p class="opx-note" style="margin-top:6px">ติดตั้ง ${used}/${MX} ชิ้น${L.att.trg!=null&&/^BURST×[3-9]/.test(fmOf(wOf(L.p)))?' · 🔫 AUTO (ดัดแปลงแล้ว)':''}${ws.sil?' · 🔇 เงียบ':''}${ws.th?' · 🌡️ Thermal':''}${ws.pen?' · 🔩 เจาะที่กำบัง':''}</p>
  <div class="opx-slots">${SK.map(s=>{const i=L.att[s],a=i!=null?D.A[s][i]:null;return `<button class="opx-slt${OPEN===s?' on':''}${a?' eq':''}" data-v="sl:${s}"><small>${E(SN(s))}</small><b>${a?E(a[0].split(' / ')[0]):'—'}</b></button>`}).join('')}</div>`;
 if(OPEN&&D.A[OPEN])h+=`<div class="opx-opts"><button class="opx-op${L.att[OPEN]==null?' on':''}" data-v="at:${OPEN}:-1"><span><b>ไม่ติดตั้ง</b></span></button>${D.A[OPEN].map((a,i)=>{const lk=plv()<a[4],full=L.att[OPEN]==null&&used>=MX,no=window.GSM?GSM.why(L.p,OPEN,i):'',MGS=OPEN==='mag'||OPEN==='pmag';if(MGS&&no&&L.att[OPEN]!==i)return '';const NR=MGS&&window.AMMO?AMMO.cap(L.p,{[OPEN]:i}):0;return `<button class="opx-op${L.att[OPEN]===i?' on':''}${lk||full||no?' lk':''}" data-v="${lk||full||no?'x':`at:${OPEN}:${i}`}"><span><b>${E(a[0])}${NR?' · '+NR+' นัด':''}</b><span class="opx-chips">${chips(a[3])}</span><small><span class="up">${E(a[1]||'')}</span>${a[2]?` · <span class="dn">${E(a[2])}</span>`:''}</small><small class="fx">${E(PS?'':fxTxt(OPEN,a))}</small>${no?`<small class="dn">${E(no)}</small>`:''}</span><em>${no?'ใส่ไม่ได้':lk?'🔒 Lv '+a[4]:full?'เต็ม '+MX+'/'+MX:''}</em></button>`}).join('')}</div>`;
 return h}
function open(){css();S.n=[1,2,3].includes(S.n)?S.n:1;const pool=roster();
 S.team=(S.team||[]).filter(i=>RGP[i]&&okP(RGP[i])).slice(0,S.n);if(SEL>=S.n)SEL=0;draw()}
function draw(){const pool=roster(),rk=rankOf(S.xp),n=TACT?TACT.n:S.n,team=TACT?TACT.ids:S.team,me=RGP[team[SEL]];
 /* keep scroll positions across re-draws (picking a fighter / weapon / attachment re-renders the whole screen) */
 const KS=(()=>{const q=x=>arBody.querySelector(x);return q('.opx')?{y:arBody.scrollTop,pk:(q('.opx-pick')||{}).scrollTop||0,ls:(q('.opx-ls')||{}).scrollTop||0,w:(q('.opx-w')||{}).scrollLeft||0}:null})();
 try{arRound.textContent=TACT?'🎯 Operation · ชุดอาวุธ':'🎖️ ปฏิบัติการ 49'}catch(e){}
 let body='';
 if(me){const L=ld(me),ws=wstats(me,L),lv=wlv(me.name),nx=wNext(me.name);
  const tabs=[['w','อาวุธ'],['g','อุปกรณ์'],['c','คาโม']];
  body=`<div class="opx-card"><div class="opx-tabs">${tabs.map(([k,t])=>`<button data-v="tab:${k}" class="${TAB===k?'on':''}">${t}</button>`).join('')}</div>`;
  if(TAB==='w'){body+=armory(me,L,lv,nx)
  }else if(TAB==='g'){const grp=(g,t,key)=>`<p class="opx-gh">${t}</p><div class="opx-g">${D.G[g].map(it=>{const ok=gearOK(g,it[0]);return `<button class="opx-op${L[key]===it[0]?' on':''}${ok?'':' lk'}" data-v="${ok?`gr:${key}:${it[0]}`:'x'}"><span><b>${it[1]} ${E(it[2])}</b><small>${E(it[3])}</small></span><em>${ok?'':'🔒 Rank '+it[4]}</em></button>`}).join('')}</div>`;
   body+=grp('le','อาวุธร้ายแรง','le')+grp('ta','อุปกรณ์ยุทธวิธี','ta')+grp('fu','Field Upgrade · ชาร์จระหว่างเกม','fu')+(nvOf(me)?`<p class="opx-note" style="margin-top:8px">🥽 ตัวแปรนี้มีกล้อง NV ในตัว · ช่องยุทธวิธีจึงใส่อย่างอื่นได้</p>`:'');
  }else{const k=S.ko[me.name]||0;body+=`<p class="opx-note">K.O. กับ ${E(SHOWN(me).name)} ใน Operations: ${k}</p><div class="opx-cm" style="margin-top:8px"><button class="${L.camo<0?'on':''}" data-v="cm:-1"><u style="background:#1f2633"></u><b>ไม่ใช้</b></button>${D.CAMO.map((c,i)=>{const ok=camoOK(me.name,i);return `<button class="${L.camo===i?'on':''}${ok?'':' lk'}" data-v="${ok?'cm:'+i:'x'}"><u style="background:${c[2]}"></u><b>${E(c[1])}</b><small>${ok?'ปลดแล้ว':E(c[3])}</small></button>`}).join('')}</div>`}
  body+='</div>'}
 simScr(`<div class="opx">${TACT?'<button type="button" class="opx-bk" data-v="tback">‹ กลับไปเลือกกำลังพล</button>':''}<div class="opx-hd"><div><h2>${TACT?'Operation · ชุดอาวุธ':'ปฏิบัติการ 49'}</h2><small>${TACT?'OPERATION · เลือกอาวุธ อุปกรณ์ และคาโมให้ทีมของคุณ':'OPERATIONS · เล่นคนเดียว · ศัตรูอาจเป็นตัว BETA'}</small></div><div class="opx-rk"><small>OPS RANK</small><b>${rk.r}</b><div class="opx-bar"><i style="width:${rk.cur/rk.need*100}%"></i></div></div></div>
  ${TACT?'':`<div class="opx-seg">${[1,2,3].map(k=>`<button data-v="n:${k}" class="${n===k?'on':''}">${k}v${k} · แมพ ×${MAPX(k*2)}</button>`).join('')}</div>`}
  <div class="opx-team">${[...Array(n)].map((_,j)=>{const p=RGP[team[j]];return p?`<button class="opx-sl${j===SEL?' on':''}" data-v="sel:${j}"><img src="${E(SHOWN(p).img)}" alt=""><span style="min-width:0"><b>${E(SHOWN(p).name)}</b><small>${E(wName(p))}${nvOf(p)?' · 🥽':''}</small></span></button>`:`<button class="opx-sl em${j===SEL?' on':''}" data-v="sel:${j}">+ เลือกนักสู้</button>`}).join('')}</div>
  ${TACT?'':`<div class="opx-pick">${pool.map(([p,i])=>{const t=team.indexOf(i);return `<button data-v="pk:${i}" class="${team[SEL]===i?'on':''}${t>=0&&t!==SEL?' tk':''}" aria-label="${E(p.name)}"><img src="${E(p.img)}" alt="" loading="lazy">${nvOf(p)?'<i>🥽</i>':''}</button>`}).join('')}</div>`}
  ${body}
  <button class="opx-go" data-v="go" ${team.filter(i=>i!=null).length<n?'disabled':''}>${TACT?'ต่อไป · เลือกเพิร์ก':'ถัดไป · เพิร์กและโหมด'}</button>
  <p class="opx-note">ตัว BETA ที่ไม่มีค่าพลังเลือกเล่นไม่ได้ แต่จะเจอเป็นศัตรูได้ · XP อาวุธได้จากทั้ง Skirmish และ Operations</p></div>`);
 if(KS){const q=x=>arBody.querySelector(x);try{arBody.scrollTop=KS.y;const p=q('.opx-pick');if(p)p.scrollTop=KS.pk;const l=q('.opx-ls');if(l)l.scrollTop=KS.ls;const w=q('.opx-w');if(w)w.scrollLeft=KS.w}catch(e){}}
 arBody.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>act(b.dataset.v));
 const qi=arBody.querySelector('#opxQ');if(qi){qi.oninput=()=>{AQ=qi.value;const p=qi.selectionStart;draw();const n=arBody.querySelector('#opxQ');if(n){n.focus();try{n.setSelectionRange(p,p)}catch(e){}}}}
 const so=arBody.querySelector('#opxSo');if(so)so.onchange=()=>{ASO=so.value;draw()}}
function act(v){const [a,b,c]=v.split(':');const me=RGP[(TACT?TACT.ids:S.team)[SEL]];
 if(a==='tback'){const t=TACT;TACT=null;SEL=0;OPEN=null;GS=0;if(t&&t.back)t.back();return}
 if(TACT&&(a==='n'||a==='pk'))return;
 if(a==='x')return;
 if(a==='n'){S.n=+b;S.team=S.team.slice(0,S.n);if(SEL>=S.n)SEL=0}
 else if(a==='sel'){SEL=+b;OPEN=null;AC=null;GS=0}
 else if(a==='pk'){const i=+b,o=S.team.indexOf(i);if(o>=0&&o!==SEL)S.team[o]=S.team[SEL];S.team[SEL]=i;S.team=S.team.slice(0,S.n);OPEN=null;AC=null;GS=0;const nx=[...Array(S.n)].findIndex((_,j)=>S.team[j]==null);if(nx>=0)SEL=nx}
 else if(a==='tab'){TAB=b;OPEN=null}
 else if(me){const L=ld(me);
  if(a==='as'){AS=b;AC=null;GS=0;OPEN=null}
  else if(a==='ac'){AC=b;ASB='';ASEL=null;GS=0}
  else if(a==='sb'){ASB=b;ASEL=null}
  else if(a==='pw'){ASEL=v.slice(3);GS=0}
  else if(a==='eq'){const w=wOf(ASEL)||wlist(AC,ASB||null)[0];if(w&&w[9]<=wlv(me.name)){const ch=(AS==='p'&&K(w)!==L.p)||(AS==='s'&&K(w)!==L.s);if(ch&&window.GSM)GSM.swap(me,K(w),AS);else if(ch)L[AS==='s'?'satt':'att']={};L[AS]=K(w)}}
  else if(a==='sx'){L.s='';L.satt={}}
  else if(a==='gs'){GS=!GS;OPEN=null}
  else if(a==='sl'){OPEN=OPEN===b?null:b}
  else if(a==='at'){const T=AS==='s'?(L.satt=L.satt||{}):L.att;if(+c<0)delete T[b];else if(!window.GSM||!GSM.why(L[AS],b,+c))T[b]=+c}
  else if(a==='g3'){save();if(window.GSM)GSM.open(L[AS],(TACT?TACT.ids:S.team)[SEL],()=>draw()).catch(e=>console.warn('gunsmith 3d',e));return}
  else if(a==='gr'){L[b]=c}
  else if(a==='cm'){L.camo=+b}}
 if(a==='go'){save();return TACT?goTact():launch()}
 save();draw()}
/* Brawl → Tactical switch: loadout step for the player's own team, then back into Brawl's perk screen with the ops layer on */
function tactical(ids,n,done,back){try{css()}catch(e){}TACT={ids:ids.slice(0,n),all:ids.slice(),n,done,back};SEL=0;TAB='w';OPEN=null;AC=null;GS=0;draw()}
function goTact(){const t=TACT;TACT=null;SEL=0;OPEN=null;if(!t)return;BR_N=t.n;window.OPS_ON=1;OPS_IDS=t.all.slice().sort((a,b)=>a-b).join(',');try{t.done&&t.done()}catch(e){console.warn('tactical go',e)}}
function launch(){const n=S.n,mine=S.team.slice(0,n);if(mine.some(i=>i==null))return;
 const pool=RGP.map((p,i)=>[p,i]).filter(([p,i])=>p&&p.img&&!p.npc&&!mine.includes(i)&&(p.s||isBeta(p))&&!p.codeOnly);
 const foes=[];while(foes.length<n&&pool.length){const k=Math.floor(Math.random()*pool.length);foes.push(pool.splice(k,1)[0][1])}
 BR_N=n;window.OPS_ON=1;OPS_IDS=mine.concat(foes).slice().sort((a,b)=>a-b).join(',');try{brIntro(mine.concat(foes))}catch(e){console.warn('ops intro',e)}}

/* ---------- match setup ---------- */
function aiLoad(p,rk){const c=wclass(p)||'ar',cap=Math.max(3,Math.min(28,rk+2)),pool=cl=>WP.filter(w=>(Array.isArray(cl)?cl.includes(w[2]):w[2]===cl)&&w[9]<=cap&&!(D.FI||{})[K(w)]);
 const L={att:{},le:PICK(D.G.le.filter(g=>g[4]<=Math.max(6,rk+4)))[0],ta:PICK(D.G.ta.filter(g=>g[4]<=Math.max(6,rk+4)&&g[0]!=='nvg'))[0],fu:PICK(D.G.fu.filter(g=>g[4]<=Math.max(5,rk+3)))[0],camo:-1};
 if(c){L.p=K(PICK(Math.random()<.5?pool(c):pool(['ar','br','smg','lmg','mk','sn','sg'])));const r=Math.random();L.s=r<.55?K(PICK(pool('hg'))):r<.7?K(PICK(pool('ln'))):'';L.m=K(PICK(pool('me')));L.satt={};if(L.s&&(wOf(L.s)||[])[2]==='hg'&&D.PSLOTS){const np=Math.min(D.PMAX,Math.floor(rk/8));for(let k=0;k<np;k++){const q=PICK(D.PSLOTS);L.satt[q]=Math.floor(Math.random()*D.A[q].length)}}
  const sl=Object.keys(D.SLOTN).filter(s=>s!=='trg'||/^BURST×[3-9]/.test(fmOf(wOf(L.p)))),na=Math.min(5,Math.floor(rk/6)+1);for(let k=0;k<na;k++){const s=PICK(sl);L.att[s]=Math.floor(Math.random()*D.A[s].length)}}
 else{L.p=K(PICK(pool('me')));L.s=Math.random()<.6?K(PICK(pool('hg'))):''}
 return L}
/* cover: three zones (open lanes, dense middle, mixed flanks) with materials */
function genCover(B){const W=BR_W;if(W<480)return;const out=[],N=Math.max(10,Math.min(52,Math.round((W/360)**2*6))),g=Math.ceil(Math.sqrt(N*1.9)),cell=W/g;
 const sp=B.f.map(f=>[f.x,f.y]),SH={wood:()=>Math.random()<.5?{w:30,h:30}:{w:56,h:18},sand:()=>Math.random()<.5?{w:64,h:18}:{w:18,h:64},conc:()=>{const r=Math.random();return r<.4?{w:74,h:22}:r<.8?{w:22,h:74}:{w:44,h:44}},metal:()=>Math.random()<.5?{w:60,h:10}:{w:10,h:60},glass:()=>Math.random()<.5?{w:62,h:8}:{w:8,h:62},barrel:()=>({r:12})};
 for(let gy=0;gy<g;gy++)for(let gx=0;gx<g;gx++){if(out.length>=N)break;const cx=(gx+.5)*cell+R(-.25,.25)*cell,cy=(gy+.5)*cell+R(-.25,.25)*cell;
  if(cx<40||cy<40||cx>W-40||cy>W-40)continue;const dc=hyp(cx-W/2,cy-W/2)/(W/2);
  if(Math.random()<(dc<.35?.25:.45))continue;
  if((Math.abs(cy-W/2)<cell*.5||Math.abs(cx-W/2)<cell*.5)&&dc>.3)continue; /* long lanes for snipers */
  if(sp.some(([x,y])=>hyp(x-cx,y-cy)<95))continue;
  const mat=PICK(dc<.35?['wood','wood','glass','barrel','sand']:dc>.75?['conc','conc','metal','sand']:['sand','wood','metal','conc','barrel']);
  const o=Object.assign({x:cx,y:cy,mat},SH[mat]());if(D.MAT[mat].hp){o.xhp=o.xmx=D.MAT[mat].hp}out.push(o)}
 B.obs=(B.obs||[]).concat(out);B.nav=null}
function setup(B){const rk=rankOf(S.xp).r;B.ops={fx:[],mn:[],cb:0,seen:new WeakSet(),prev:[],t:0,rk,deb:[],bx:[]};
 B.f.forEach(f=>{const p=f.p,L=(B.xload&&B.xload[f.s])||(f.s===0?ld(p):aiLoad(p,rk));
  const W=wOf(L.p),ws=wstats(p,L);f.xo={L,ws};
  if(ws){f.xg=ws;f.bAspd=(f.bAspd||1)*ws.cd;f.bDmg=(f.bDmg||1)*ws.dm;f.sp*=ws.mv;f.xsil=ws.sil;f.xth=ws.th;f.xpen=ws.pen;f.xamr=ws.amr;f.xcov=ws.cov;
   {const fi=((f.w&&f.w.cd)||1)*(typeof BR_RCD!=='undefined'?BR_RCD:1)*f.bAspd;f.xmag=clamp(Math.round(2.4*ws.magT/fi),3,60)}f.xam=f.xmag;f.xrlT=ws.rl;f.xrl=0}
  else if(W&&W[2]==='me'){const X=SUBof(W)[2];f.xme=Object.assign({sub:W[3]},X);f.bAspd=(f.bAspd||1)*(1+(X.aspd||0)/100);f.bDmg=(f.bDmg||1)*(1+(X.dmg||0)/100);f.sp*=1+(X.sp||0)/100;f.xcov=X.cov||1}
  const SW=wOf(L.s);if(SW)f.xsec={w:SW,t:R(1,3)};
  const MW=ws?wOf(L.m):null;if(MW)f.xqm=Object.assign({sub:MW[3],t:0},SUBof(MW)[2]);
  f.xle={k:L.le,n:1};f.xta={k:L.ta,n:1};f.xfu={k:L.fu,c:Math.random()*20};f.xcd=R(1.5,4);
  f.xnv=nvOf(p)||L.ta==='nvg';if(f.s===0&&L.camo>=0)f.xcamo=D.CAMO[L.camo][2]});
 (B.obs||[]).forEach(o=>{const a=o.r?Math.PI*o.r*o.r:o.w*o.h;o.xmx=o.xhp=Math.max(260,Math.min(1600,a*0.09))});
 try{genCover(B)}catch(e){console.warn('cover',e)}
 if(B.big){const me=B.f.find(f=>f.s===0&&!f.bench);if(me){B.cam=1;B.camF=me}}
 try{brFeed(`🎖️ ปฏิบัติการ 49 · Rank ${rk}${B.big?` · แมพ ×${MAPX(B.f.length)}`:''}`)}catch(e){}}
const MAPX=n=>n>=6?3:n>=4?2.2:1.6;
/* ---------- gear ---------- */
const foesOf=(B,f)=>B.f.filter(e=>e.s!==f.s&&e.hp>0&&!e.bench&&!e.off);
const allyOf=(B,f)=>B.f.filter(e=>e.s===f.s&&e.hp>0&&!e.bench&&!e.off);
const near=(B,f,r)=>{let b=null,bd=r;foesOf(B,f).forEach(e=>{const d=hyp(e.x-f.x,e.y-f.y);if(d<bd){bd=d;b=e}});return b};
const rev=(B,e,s,t)=>{if(e.pkSix||e.xghost||e.xds>B.time||e.hp<=0)return;e.wk=Math.max(e.wk||0,B.time+t);e.wkS=s};
function boom(B,o,x,y,r,amt,cov=1){B.ops.fx.push({k:'ex',x,y,r,t:.45,T:.45});B.shake=Math.max(B.shake||0,.25);
 foesOf(B,o).forEach(e=>{const d=hyp(e.x-x,e.y-y);if(d<r+e.r*.5)brDmg(o,e,Math.round(amt*(d<r*.4?1:.65)),'hit',{raw:1})});
 coverHit(B,x,y,r,amt*cov*(o.pkDemo?2:1),'x',o)}
function trophy(B,o,x,y){const t=foesOf(B,o).find(e=>e.xtro>0&&hyp(e.x-x,e.y-y)<130);if(!t)return false;t.xtro--;B.ops.fx.push({k:'zap',x:t.x,y:t.y,tx:x,ty:y,t:.3,T:.3});try{brPop(t.x,t.y-t.r-26,'🛡️ Trophy!','#93c5fd',13)}catch(e){}return true}
function useLe(B,f,t){const k=f.xle.k,x=t.x+R(-8,8),y=t.y+R(-8,8);f.xle.n--;try{brPop(f.x,f.y-f.r-24,(D.G.le.find(g=>g[0]===k)||['','💣'])[1],'#fff',18)}catch(e){}
 if(k==='claymore'||k==='prox'){B.ops.mn.push({o:f,s:f.s,x:f.x+R(-20,20),y:f.y+R(-20,20),k,arm:1});return}
 if(k==='knife'){if(trophy(B,f,t.x,t.y))return;brDmg(f,t,t.hp<t.mx*.35?90:50,'hit',{raw:1});return}
 B.ops.fx.push({k:'nade',g:k,o:f,sx:f.x,sy:f.y,x,y,t:k==='semtex'?.6:.9,T:k==='semtex'?.6:.9,tgt:k==='semtex'?t:null})}
function useTa(B,f,t){const k=f.xta.k;f.xta.n--;const x=t?t.x:f.x,y=t?t.y:f.y;try{brPop(f.x,f.y-f.r-24,(D.G.ta.find(g=>g[0]===k)||['','🎯'])[1],'#fff',18)}catch(e){}
 const zone=(r,fn)=>foesOf(B,f).forEach(e=>{if(hyp(e.x-x,e.y-y)<r)fn(e)});
 switch(k){case'flash':B.ops.fx.push({k:'fl',x,y,t:.35,T:.35});zone(95,e=>{e.st.dis=Math.max(e.st.dis||0,2.5*(e.pkHard?.4:1));if(e.xnv)e.xwh=B.time+2.2;mark(B,e,f)});break;
  case'stun':zone(90,e=>{e.st.slow=Math.max(e.st.slow||0,2*(e.pkHard?.4:1));e.st.conf=Math.max(e.st.conf||0,1.2*(e.pkHard?.4:1));mark(B,e,f)});B.ops.fx.push({k:'fl',x,y,t:.3,T:.3,c:'#93c5fd'});break;
  case'smoke':B.ops.fx.push({k:'smk',s:f.s,x:f.x,y:f.y,r:85,t:6,T:6});break;
  case'snap':zone(160,e=>rev(B,e,f.s,3));B.ops.fx.push({k:'ring',x,y,r:160,t:.6,T:.6,c:'#f2a93b'});break;
  case'hb':f.xhb=B.time+12;break;
  case'decoy':zone(160,e=>{e.st.err=Math.max(e.st.err||0,1)});B.ops.fx.push({k:'ring',x,y,r:120,t:.6,T:.6,c:'#e5e7eb'});break;
  case'gas':B.ops.fx.push({k:'gas',s:f.s,o:f,x,y,r:80,t:5,T:5});break;
  case'stim':brHeal(f,f.mx*.25);f.xstim=B.time+3;f.sp*=1.2;break;
  case'nvg':f.xnv=1;break}}
function useFu(B,f){const k=f.xfu.k;f.xfu.c=0;try{brPop(f.x,f.y-f.r-28,(D.G.fu.find(g=>g[0]===k)||['','⚡'])[1]+' '+((D.G.fu.find(g=>g[0]===k)||[])[2]||''),'#f2a93b',13)}catch(e){}
 const A=allyOf(B,f);
 switch(k){case'medkit':A.forEach(a=>{if(hyp(a.x-f.x,a.y-f.y)<110)brHeal(a,a.mx*.3)});B.ops.fx.push({k:'ring',x:f.x,y:f.y,r:110,t:.8,T:.8,c:'#3fb950'});break;
  case'ammo':A.forEach(a=>{if(hyp(a.x-f.x,a.y-f.y)<130){if(a.xmag){a.xam=a.xmag;a.xrl=0}a.xle.n=Math.max(a.xle.n,1);a.xta.n=Math.max(a.xta.n,1)}});B.ops.fx.push({k:'ring',x:f.x,y:f.y,r:130,t:.8,T:.8,c:'#f2a93b'});break;
  case'cover':{const e=near(B,f,600),a=e?Math.atan2(e.y-f.y,e.x-f.x):0,cx=f.x+Math.cos(a)*36,cy=f.y+Math.sin(a)*36,hz=Math.abs(Math.cos(a))<.7;B.obs=B.obs||[];B.obs.push({x:cx,y:cy,w:hz?66:16,h:hz?16:66,xhp:520,xmx:520,xdep:1,mat:'sand',ic:''});B.nav=null;break}
  case'trophy':f.xtro=2;break;
  case'silence':f.xds=B.time+8;break;
  case'drone':foesOf(B,f).forEach(e=>rev(B,e,f.s,4));B.ops.fx.push({k:'ring',x:f.x,y:f.y,r:BR_W,t:1,T:1,c:'#67e8f9'});break;
  case'radar':f.xrad=B.time+8;break;
  case'rage':brHeal(f,f.mx*.2);f.xrage=B.time+5;break}}
function ctl(B){let f=B.ops.ctl;if(!f||f.hp<=0||f.bench||f.off){f=(B.camF&&B.camF.s===0&&B.camF.hp>0)?B.camF:B.f.find(q=>q.s===0&&q.hp>0&&!q.bench&&!q.off);B.ops.ctl=f}return f}
const G_=(g,k)=>D.G[g].find(x=>x[0]===k)||['','❔',''];
function gearBar(B){const O=B.ops;if(!O.bar){const wrap=document.querySelector('.ar-wrap.br');if(!wrap)return;const host=B.pnl||wrap.querySelector('.br-bar');if(!host)return;
  const d=document.createElement('div');d.className='opx-gb';if(B.pnl)B.pnl.before(d);else host.after(d);O.bar=d;
  d.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b||B.over)return;e.stopPropagation();const f=ctl(B);if(!f)return;const g=b.dataset.g;
   if(g==='sw'){const L=B.f.filter(q=>q.s===0&&q.hp>0&&!q.bench&&!q.off);const i=L.indexOf(f);O.ctl=L[(i+1)%L.length];if(B.big){B.cam=1;B.camF=O.ctl}O.k='';return}
   const e2=near(B,f,300),self=['stim','nvg','hb','smoke'].includes(g==='ta'?f.xta.k:'')||(g==='le'&&['claymore','prox'].includes(f.xle.k));
   if(g==='le'){if(f.xle.n<=0)return;if(!e2&&!self){try{brPop(f.x,f.y-f.r-20,'ไม่มีเป้าในระยะ','#e5e7eb',12)}catch(_){}return}useLe(B,f,e2||f)}
   else if(g==='ta'){if(f.xta.n<=0)return;if(!e2&&!self){try{brPop(f.x,f.y-f.r-20,'ไม่มีเป้าในระยะ','#e5e7eb',12)}catch(_){}return}useTa(B,f,e2)}
   else if(g==='fu'){if(f.xfu.c<100)return;useFu(B,f)}O.k=''},true)}
 const f=ctl(B),d=O.bar;if(!f){d.innerHTML='';return}const le=G_('le',f.xle.k),ta=G_('ta',f.xta.k),fu=G_('fu',f.xfu.k),fc=Math.floor(f.xfu.c);
 const k=[f.p.name,f.xle.n,f.xta.n,fc>=100?100:Math.floor(fc/5),f.xam,f.xrl>0].join('|');if(k===O.k)return;O.k=k;
 d.innerHTML=`<button class="ogb-me" data-g="sw" aria-label="สลับนักสู้"><img src="${E(f.p.img)}" alt=""><span>${E(f.p.name.split(' ')[0])}<small>${f.xmag?(f.xrl>0?'🔄 รีโหลด':`🔫 ${f.xam}/${f.xmag}`):'ประชิด'}</small></span></button>
 <button data-g="le" class="${f.xle.n>0?'':'off'}"><i>${le[1]}</i><b>${E(le[2])}</b><em>×${f.xle.n}</em></button>
 <button data-g="ta" class="${f.xta.n>0?'':'off'}"><i>${ta[1]}</i><b>${E(ta[2])}</b><em>×${f.xta.n}</em></button>
 <button data-g="fu" class="${fc>=100?'rdy':'off'}" style="--c:${fc}%"><i>${fu[1]}</i><b>${E(fu[2])}</b><em>${fc>=100?'พร้อม':fc+'%'}</em></button>`}
function mark(B,e,f){e.xstBy=f;e.xstT=B.time}
function coverHit(B,x,y,r,amt,kind,src){if(!B.obs)return 0;kind=kind||'x';let ch=0,touch=0;const keep=[];
 for(const o of B.obs){if(o.xhp==null&&!o.mat){keep.push(o);continue}
  const d=o.r?Math.max(0,hyp(o.x-x,o.y-y)-o.r):Math.hypot(Math.max(0,Math.abs(x-o.x)-o.w/2),Math.max(0,Math.abs(y-o.y)-o.h/2));
  if(d>r){keep.push(o);continue}touch=1;o.xhit=B.time;
  if(o.mat==='metal'||o.xhp==null){keep.push(o);continue}
  const M=D.MAT[o.mat]||{b:1,x:1};let a=amt*(kind==='b'?M.b:M.x);
  if(src){if(src.xamr)a*=o.mat==='conc'?12:3;else if((src.xcov||1)>1&&(o.mat==='wood'||o.mat==='sand'||!o.mat))a*=src.xcov}
  o.xhp-=a;if(src)o.xby=src;if(o.xhp>0){keep.push(o);continue}
  ch=1;for(let k=0;k<12;k++)B.ops.fx.push({k:'deb',x:o.x+R(-20,20),y:o.y+R(-20,20),vx:R(-90,90),vy:R(-90,90),t:.8,T:.8,c:o.mat});
  if(o.mat==='barrel')B.ops.bx.push({x:o.x,y:o.y,o:o.xby||src});
  else if(o.mat!=='glass'&&B.ops.deb.length<30)B.ops.deb.push({x:o.x,y:o.y,r:(o.r||Math.max(o.w,o.h)/2)+8});
  try{brFeed(o.mat==='barrel'?'💥 ถังระเบิด!':`💥 ${(D.MAT[o.mat]||{n:'ที่กำบัง'}).n}พัง!`)}catch(e){}}
 B.obs=keep;if(ch)B.nav=null;return touch}

/* a shot left the barrel: ammo, burst cadence, belt spin-up */
function shot(B,f){const G=f.xg;
 if(G&&G.spin&&B.time-(f.xlastS==null?-9:f.xlastS)>1.2){f.wT+=.45;try{brPop(f.x,f.y-f.r-20,'⚙️','#e5e7eb',12)}catch(e){}}
 f.xlastS=B.time;
 if(G&&G.burst){f.xbn=(f.xbn||0)+1;if(f.xbn%G.burst){f.xbc=f.wT;f.wT=Math.min(f.wT,.085)}else f.wT=Math.max(f.wT,(f.xbc||f.wT)*G.burst*.92-(G.burst-1)*.085)}
 if(f.xmag&&f.xam>0){f.xam--;if(f.xam<=0){f.xrl=f.xrlT*(f.pkRl?0.85:1);f.xbn=0;try{brPop(f.x,f.y-f.r-20,f.xsec&&f.xsec.w[2]==='hg'?'🔄 สลับปืนพก':'🔄 รีโหลด','#e5e7eb',12)}catch(e){}}}}
/* sidearm, launcher, quick melee, bleed */
function arms(B,f,dt){const S2=f.xsec,e=near(B,f,BR_W);
 if(f.xbl&&f.xbl.t>0){f.xbl.t-=dt;f.xbl.k=(f.xbl.k||0)+dt;if(f.xbl.k>=.5){f.xbl.k=0;if(f.xbl.o&&f.xbl.o.hp>0)brDmg(f.xbl.o,f,f.xbl.d,'dot',{raw:1})}}
 if(!e||(B.emp&&B.emp[f.s]>0&&S2&&S2.w[2]==='ln'))return;const d=hyp(e.x-f.x,e.y-f.y),a=Math.atan2(e.y-f.y,e.x-f.x);
 if(S2){S2.t-=dt;const w=S2.w;
  if(w[2]==='hg'){const reach=(f.w&&f.w.r||40)+f.r+e.r+30,want=f.xg?f.xrl>0:d>reach;
   if(want&&S2.t<=0&&d<320){S2.t=clamp(60/w[5]*1.8,.25,1.2);brShot(f,a+(Math.random()-.5)*.12,Math.max(2,Math.round(6.5*Math.sqrt(w[4]/28)*(f.bDmg||1))),{w:{spd:340,ic:'•',size:12}})}}
  else if(w[2]==='ln'&&S2.t<=0&&d>110&&d<440){const gl=w[3]==='gl';S2.t=w[3]==='lk'?18:gl?9:14;
   B.ops.fx.push({k:'rkt',o:f,sx:f.x,sy:f.y,x:e.x+R(-10,10),y:e.y+R(-10,10),tgt:w[3]==='lk'?e:null,t:gl?.9:.6,T:gl?.9:.6,r:gl?55:75,amt:Math.round((gl?60:100)*(f.bDmg||1)),gl});try{brPop(f.x,f.y-f.r-24,gl?'💣':'🚀','#fff',16)}catch(_){}}}
 const Q=f.xqm;if(Q){Q.t-=dt;if(Q.t<=0&&d<f.r+e.r+14){Q.t=1.2*(1+(Q.aspd||0)/100);const dm=Math.round(18*(1+(Q.dmg||0)/100)*(f.bDmg||1));brDmg(f,e,dm,'hit');if(Q.dbl)brDmg(f,e,Math.round(dm*.6),'hit');if(Q.stag&&e.st)e.st.slow=Math.max(e.st.slow||0,.6);try{brPop(f.x,f.y-f.r-20,'🔪','#fff',14)}catch(_){}}}
 /* AI: step off cover that is about to break */
 if(f.s!==0||f!==ctl(B))for(const o of B.obs||[]){if(o.xhp==null||!o.mat||o.xhp>o.xmx*.2)continue;const dx=f.x-o.x,dy=f.y-o.y,dd=hyp(dx,dy)||1;if(dd<(o.r||Math.max(o.w,o.h)/2)+f.r+18){f.vx=(f.vx||0)+dx/dd*40*dt*10;f.vy=(f.vy||0)+dy/dd*40*dt*10;break}}}
/* ---------- per-frame ---------- */
function step(B,dt){const O=B.ops;O.t+=dt;O.bt=(O.bt||0)-dt;if(O.bt<=0){O.bt=.2;try{gearBar(B)}catch(e){}}
 /* ammo: count new rounds, reload when empty */
 for(const p of B.pj||[]){if(O.seen.has(p))continue;O.seen.add(p);const f=p.o,G=f&&f.xg;if(!G||p.w!==f.w)continue;
  const a=Math.atan2(p.vy,p.vx)+(Math.random()-.5)*2*G.spr;p.sp=G.v;p.vx=Math.cos(a)*G.v;p.vy=Math.sin(a)*G.v;p.life=Math.min(p.life||3,G.rng/G.v);p.xg=1}
 /* rounds that ended this frame near cover chip it */
 const cur=new Set(B.pj||[]);O.prev.forEach(p=>{if(cur.has(p)||!p.o)return;const f=p.o;const t=coverHit(B,p.x,p.y,8,(p.d||16)*(f.pkDemo?2:1)*0.5,'b',f);
  if(t&&(f.xpen||f.xamr)&&!p.hit){const sp=hyp(p.vx,p.vy)||1,ux=p.vx/sp,uy=p.vy/sp;const e=foesOf(B,f).find(e=>{const dx=e.x-p.x,dy=e.y-p.y,al=dx*ux+dy*uy;return al>0&&al<(f.xamr?320:180)&&Math.abs(dx*uy-dy*ux)<e.r+6});
   if(e){brDmg(f,e,Math.round((p.d||16)*(f.xamr?.85:.5)),'wp');O.fx.push({k:'zap',x:p.x,y:p.y,tx:e.x,ty:e.y,t:.18,T:.18});try{brPop(e.x,e.y-e.r-18,'🔩 ทะลุ!','#fde68a',12)}catch(_){}}}});O.prev=[...(B.pj||[])];
 if(O.dq&&O.dq.length){O.dq=O.dq.filter(q=>{q.t-=dt;if(q.t>0)return true;if(q.g.hp>0&&q.s.hp>0&&!B.over)brDmg(q.s,q.g,q.a,'hit');return false})}
 /* exploding barrels, debris slow */
 if(O.bx.length){const L=O.bx;O.bx=[];L.forEach(b=>{const o=b.o||B.f.find(q=>q.s===0)||B.f[0];O.fx.push({k:'ex',x:b.x,y:b.y,r:80,t:.5,T:.5});B.shake=Math.max(B.shake||0,.35);
  B.f.forEach(e=>{if(e.hp<=0||e.bench||e.off)return;const d=hyp(e.x-b.x,e.y-b.y);if(d<80+e.r*.5)brDmg(e.s===o.s?e:o,e,Math.round(e.s===o.s?45:110*(d<35?1:.7)),e.s===o.s?'self':'hit',{raw:1})});coverHit(B,b.x,b.y,80,180,'x',o)})}
 if(O.deb.length)B.f.forEach(f=>{if(f.hp>0&&f.st&&O.deb.some(d=>hyp(d.x-f.x,d.y-f.y)<d.r))f.st.slow=Math.max(f.st.slow||0,.12)});
 B.f.forEach(f=>{if(f.hp<=0||f.bench||f.off||!f.xle)return;
  if(f.xwP!=null&&f.wT>f.xwP+.004&&!(f.xrl>0))shot(B,f);
  if(f.xrl>0){f.xrl-=dt;f.wT=Math.max(f.wT||0,Math.min(f.xrl,.3)+.05);if(f.xrl<=0){f.xrl=0;f.xam=f.xmag}}
  f.xwP=f.wT;
  if(B.emp&&B.emp[f.s]>0){f.xnvOff=1}else f.xnvOff=0;
  arms(B,f,dt);
  if(f.xstim&&B.time>f.xstim){f.xstim=0;f.sp/=1.2}
  if(f.xrage>B.time&&f.st){['stun','frz','sil','err','conf','dis','slow'].forEach(k=>{if(f.st[k]>0)f.st[k]=0})}
  if(f.xhb>B.time&&Math.floor(B.time/3)!==Math.floor((B.time-dt)/3)){foesOf(B,f).sort((a,b)=>hyp(a.x-f.x,a.y-f.y)-hyp(b.x-f.x,b.y-f.y)).slice(0,2).forEach(e=>{if(!e.pkSix&&!e.xghost)rev(B,e,f.s,1.2)})}
  if(f.xrad>B.time)foesOf(B,f).forEach(e=>{if(hyp(e.x-f.x,e.y-f.y)<260&&!e.xghost)rev(B,e,f.s,.3)});
  /* field upgrade charge */
  if(f.xfu.c<100)f.xfu.c=Math.min(100,f.xfu.c+dt*100/40);
  /* AI gear decisions (not for the fighter you control) */
  if(f.s===0&&f===ctl(B))return;
  if(B.emp&&B.emp[f.s]>0)return;
  f.xcd-=dt;if(f.xcd>0)return;f.xcd=R(.5,1.1);
  const e=near(B,f,240),hpLow=f.hp<f.mx*.5;
  if(f.xle.n>0&&e){const d=hyp(e.x-f.x,e.y-f.y),k=f.xle.k;if(((k==='claymore'||k==='prox')&&d<240)||(k==='knife'&&d<200&&e.hp<e.mx*.4)||(d>60&&d<230&&!['claymore','prox','knife'].includes(k)&&Math.random()<.45)){useLe(B,f,e);return}}
  if(f.xta.n>0){const k=f.xta.k;if((k==='stim'&&hpLow)||(k==='smoke'&&hpLow&&e)||(['flash','stun','gas','decoy'].includes(k)&&e&&Math.random()<.4)||((k==='snap'||k==='hb')&&O.t>3&&!e)){useTa(B,f,e);return}}
  if(f.xfu.c>=100){const k=f.xfu.k,A=allyOf(B,f);
   if((k==='medkit'&&A.some(a=>a.hp<a.mx*.6))||(k==='ammo'&&A.some(a=>a.xmag&&a.xam<a.xmag*.4))||(['cover','trophy','silence','rage'].includes(k)&&e)||(['drone','radar'].includes(k)&&!e))useFu(B,f)}});
 /* projectiles, zones, mines */
 O.fx=O.fx.filter(z=>{z.t-=dt;
  if(z.k==='nade'&&z.t<=0){if(z.tgt&&z.tgt.hp>0){z.x=z.tgt.x;z.y=z.tgt.y}if(trophy(B,z.o,z.x,z.y))return false;const g=z.g;
   if(g==='frag')boom(B,z.o,z.x,z.y,70,120);else if(g==='semtex')boom(B,z.o,z.x,z.y,55,130);else if(g==='c4')boom(B,z.o,z.x,z.y,90,160,3);
   else if(g==='thermite')B.ops.fx.push({k:'fire',o:z.o,x:z.x,y:z.y,r:50,t:5,T:5,dps:16,cov:60});else if(g==='molotov')B.ops.fx.push({k:'fire',o:z.o,x:z.x,y:z.y,r:70,t:5,T:5,dps:14,cov:10});return false}
  if(z.k==='rkt'&&z.t<=0){if(z.tgt&&z.tgt.hp>0){z.x=z.tgt.x;z.y=z.tgt.y}if(!trophy(B,z.o,z.x,z.y))boom(B,z.o,z.x,z.y,z.r,z.amt,3);return false}
  if(z.k==='fire'){if(Math.floor(z.t*2)!==Math.floor((z.t+dt)*2)){foesOf(B,z.o).forEach(e=>{if(hyp(e.x-z.x,e.y-z.y)<z.r)brDmg(z.o,e,Math.round(z.dps/2),'hit',{raw:1})});coverHit(B,z.x,z.y,z.r,z.cov,'x',z.o)}}
  if(z.k==='deb'){z.x+=z.vx*dt;z.y+=z.vy*dt;z.vx*=.94;z.vy*=.94}
  return z.t>0});
 O.mn=O.mn.filter(m=>{if(m.arm>0){m.arm-=dt;return true}const r=m.k==='claymore'?55:42;const e=foesOf(B,m.o).find(e=>hyp(e.x-m.x,e.y-m.y)<r);if(!e)return true;boom(B,m.o,m.x,m.y,r+10,m.k==='claymore'?150:120);return false})}

/* ---------- hooks ---------- */
let OPS_IDS='';const _fight=brFight;brFight=function(ids,o){/* Ops only for the exact lineup launched from Operations; any other match turns it off */
 if(window.OPS_ON&&(!Array.isArray(ids)||ids.slice().sort((a,b)=>a-b).join(',')!==OPS_IDS||(o&&(o.tour||o.rush||o.surv||o.daily||o.net))))window.OPS_ON=0;
 const r=_fight.apply(this,arguments);setTimeout(fieldCheck,4500);setTimeout(fieldCheck,9000);try{const B=BR;if(window.OPS_ON&&B&&!B.sim&&!B.replay&&!B.ops)setup(B)}catch(e){console.warn('ops setup',e)}return r};
const _step=brStep;brStep=function(dt){const r=_step.apply(this,arguments);try{const B=BR;if(B&&B.ops&&!B.over)step(B,dt)}catch(e){console.warn('ops step',e)}return r};
const _dmg=brDmg;brDmg=function(src,tgt,amt,kind,o={}){const B=BR;
 if(B&&B.ops&&src&&tgt&&src!==tgt&&src.s!==tgt.s&&tgt.hp>0&&kind!=='self'){
  if(kind==='wp'){if(src.xwh>B.time&&Math.random()<.5){try{brPop(tgt.x,tgt.y-tgt.r-10,'⚪ พลาด','#e5e7eb',12)}catch(e){}return}
   const gas=B.ops.fx.find(z=>z.k==='gas'&&z.s!==src.s&&hyp(src.x-z.x,src.y-z.y)<z.r);if(gas&&Math.random()<.4)return;
   const smk=B.ops.fx.find(z=>z.k==='smk'&&z.s===tgt.s&&hyp(tgt.x-z.x,tgt.y-z.y)<z.r);if(smk&&!src.xth&&Math.random()<.3)return;
   if(B.map==='dark'&&!src.xsil&&!src.pkQuiet&&!src.xds)src.wk=Math.max(src.wk||0,B.time+.5),src.wkS=tgt.s}
  if(tgt.xstBy&&tgt.xstBy!==src&&tgt.xstBy.s===src.s&&B.time-tgt.xstT<2.5&&kind!=='dot'){amt*=1.3;B.ops.cb++;if(!tgt.xcbT||B.time-tgt.xcbT>1){tgt.xcbT=B.time;try{brPop(tgt.x,tgt.y-tgt.r-30,'🔗 คอมโบ!','#f2a93b',15)}catch(e){}}}
  if(kind!=='dot'&&kind!=='refl'&&tgt.st&&(tgt.st.frz>0||tgt.st.stun>0||tgt.st.slow>0)&&!tgt.xstBy)mark(B,tgt,src)
  /* shield: frontal block */
  if(tgt.xme&&tgt.xme.shield&&(kind==='wp'||kind==='hit')){let fa;try{const g=brFoe(tgt);fa=Math.atan2(g.y-tgt.y,g.x-tgt.x)}catch(e){}if(fa!=null){let da=Math.atan2(src.y-tgt.y,src.x-tgt.x)-fa;while(da>Math.PI)da-=6.28;while(da<-Math.PI)da+=6.28;if(Math.abs(da)<1.05){amt*=1-tgt.xme.shield;if(!tgt.xshT||B.time-tgt.xshT>.6){tgt.xshT=B.time;try{brPop(tgt.x,tgt.y-tgt.r-14,'🛡️','#93c5fd',13)}catch(e){}}}}}
  if(kind==='wp'){const G=src.xg,M=src.xme;
   if(G){if(G.crit&&Math.random()<G.crit){amt*=1.7;try{brPop(tgt.x,tgt.y-tgt.r-26,'💥 จุดตาย','#fca5a5',14)}catch(e){}}
    if(G.kb){const dx=tgt.x-src.x,dy=tgt.y-src.y,d=hyp(dx,dy)||1;tgt.x=clamp(tgt.x+dx/d*6,tgt.r,BR_W-tgt.r);tgt.y=clamp(tgt.y+dy/d*6,tgt.r,BR_W-tgt.r)}
    if(G.stag&&Math.random()<G.stag&&tgt.st)tgt.st.slow=Math.max(tgt.st.slow||0,.45)}
   if(M){if(M.stag&&Math.random()<M.stag&&tgt.st){tgt.st.slow=Math.max(tgt.st.slow||0,.6);try{brPop(tgt.x,tgt.y-tgt.r-14,'💫','#fde68a',13)}catch(e){}}
    if(M.dot)tgt.xbl={o:src,t:2,d:Math.max(2,Math.round(amt*.1)),k:0};
    if(M.dbl&&B.ops){(B.ops.dq=B.ops.dq||[]).push({t:.12,s:src,g:tgt,a:Math.round(amt*.6)})}}}}
 return _dmg.call(this,src,tgt,amt,kind,o)};
/* statuses applied by allies → mark for combos */
/* field diagnostics: if the arena can't draw, say why on screen (screenshot-able) instead of staying blank */
let DIAG_T=0;function diag(msg){if(DIAG_T&&Date.now()-DIAG_T<4000)return;DIAG_T=Date.now();try{let d=document.getElementById('g49diag');if(!d){d=document.createElement('div');d.id='g49diag';d.style.cssText='position:fixed;left:8px;right:8px;top:calc(env(safe-area-inset-top) + 64px);z-index:99999;background:#7f1d1d;color:#fff;font:12px/1.4 ui-monospace,Menlo,monospace;padding:8px 10px;border-radius:8px;white-space:pre-wrap;word-break:break-all;pointer-events:auto';d.onclick=()=>d.remove();document.body.appendChild(d)}d.textContent='⚠ แจ้ง Rann (แคปจอนี้): '+msg+'\n'+navigator.userAgent.replace(/^Mozilla\/5.0 /,'').slice(0,90)}catch(e){}}
window.G49DIAG=diag;
function fieldCheck(){const B=BR;if(!B||B.over)return;const c=document.getElementById('brC');/* the player left the match before this check ran: nothing is wrong */if(!c&&!document.querySelector('#arBody .ar-wrap.br'))return;const r=c&&c.getBoundingClientRect();const bad=[];
 if(!c)bad.push('no #brC');else{if(!c.isConnected)bad.push('canvas detached');if(r.width<20||r.height<20)bad.push(`size ${Math.round(r.width)}x${Math.round(r.height)}`);if(!c.width||!c.height)bad.push(`buffer ${c.width}x${c.height}`);const cs=getComputedStyle(c);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)bad.push(`css ${cs.display}/${cs.visibility}/${cs.opacity}`)}
 if(!B.cx)bad.push('no 2d context (canvas memory?)');else if(B.cv&&B.cv!==c)bad.push('drawing to another canvas');
 if(B.cx&&B.cv){try{const p=B.cx.getImageData(Math.floor(B.cv.width/2),Math.floor(B.cv.height/2),1,1).data;if(p[3]===0)bad.push('canvas empty after draw')}catch(e){}}
 if(bad.length)diag('field: '+bad.join(' · ')+` · W=${BR_W} map=${B.map} mode=${B.mode||'-'} ops=${window.OPS_ON?1:0}`)}
const _draw=brDraw;brDraw=function(){const B0=BR;let keep=null;if(B0&&B0.ops&&B0.obs){keep=B0.obs;B0.obs=keep.filter(o=>!o.mat&&!o.xdep)}let r;try{r=_draw.apply(this,arguments)}catch(e){diag('draw: '+(e&&e.message||e)+' @ '+String(e&&e.stack||'').split('\n').slice(0,2).join(' | '))}finally{if(keep)B0.obs=keep}try{const B=BR;if(B&&B.ops&&B.cx)draw2(B)}catch(e){}return r};
function matDraw(x,o,B){const m=o.mat;x.save();
 if(o.r){/* barrel */x.fillStyle='#b91c1c';x.beginPath();x.arc(o.x,o.y,o.r,0,6.3);x.fill();x.strokeStyle='#7f1d1d';x.lineWidth=2;x.stroke();x.beginPath();x.arc(o.x,o.y,o.r*.55,0,6.3);x.stroke();x.fillStyle='#fde68a';x.font='9px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('⚠',o.x,o.y);x.restore();return}
 const x0=o.x-o.w/2,y0=o.y-o.h/2;
 if(m==='wood'){x.fillStyle='#8b5a2b';x.fillRect(x0,y0,o.w,o.h);x.strokeStyle='#5b3a1a';x.lineWidth=2;x.strokeRect(x0+1,y0+1,o.w-2,o.h-2);x.beginPath();x.moveTo(x0+2,y0+2);x.lineTo(x0+o.w-2,y0+o.h-2);x.moveTo(x0+o.w-2,y0+2);x.lineTo(x0+2,y0+o.h-2);x.stroke()}
 else if(m==='sand'){x.fillStyle='#b8a074';const hz=o.w>o.h,n=Math.max(2,Math.round((hz?o.w:o.h)/16));for(let i=0;i<n;i++){const bx=hz?x0+i*o.w/n:x0,by=hz?y0:y0+i*o.h/n,bw=hz?o.w/n:o.w,bh=hz?o.h:o.h/n;x.beginPath();x.roundRect?x.roundRect(bx+.5,by+.5,bw-1,bh-1,4):x.rect(bx,by,bw,bh);x.fill();x.strokeStyle='#8a7550';x.lineWidth=1;x.stroke()}}
 else if(m==='conc'){x.fillStyle='#6b7280';x.fillRect(x0,y0,o.w,o.h);x.fillStyle='#9ca3af';x.fillRect(x0+3,y0+3,o.w-6,o.h-6);x.strokeStyle='#4b5563';x.lineWidth=2;x.strokeRect(x0,y0,o.w,o.h)}
 else if(m==='metal'){const g=x.createLinearGradient(x0,y0,x0+o.w,y0+o.h);g.addColorStop(0,'#64748b');g.addColorStop(.5,'#94a3b8');g.addColorStop(1,'#475569');x.fillStyle=g;x.fillRect(x0,y0,o.w,o.h);x.fillStyle='#1e293b';const hz=o.w>o.h;for(let i=1;i<4;i++){const px=hz?x0+o.w*i/4:o.x,py=hz?o.y:y0+o.h*i/4;x.beginPath();x.arc(px,py,1.4,0,6.3);x.fill()}if(o.xhit&&B.time-o.xhit<.08){x.fillStyle='rgba(253,230,138,.8)';x.beginPath();x.arc(o.x,o.y,3,0,6.3);x.fill()}}
 else if(m==='glass'){x.fillStyle='rgba(186,230,253,.35)';x.fillRect(x0,y0,o.w,o.h);x.strokeStyle='rgba(224,242,254,.85)';x.lineWidth=1;x.strokeRect(x0,y0,o.w,o.h)}
 x.restore()}
function draw2(B){const x=B.cx,c=B.cv,O=B.ops;x.save();
 if(B.cam){const P=B.camF||B.f[0],S0=c.width/360,cx=Math.max(180,Math.min(BR_W-180,P.x)),cy=Math.max(180,Math.min(BR_W-180,P.y));x.setTransform(S0,0,0,S0,(180-cx)*S0,(180-cy)*S0)}else{const S=c.width/BR_W;x.setTransform(S,0,0,S,0,0)}
 O.deb.forEach(d=>{x.fillStyle='rgba(120,113,108,.35)';for(let i=0;i<7;i++){const a=i*2.4+d.x,rr=d.r*(.3+.6*((i*37%10)/10));x.fillRect(d.x+Math.cos(a)*rr-2,d.y+Math.sin(a)*rr-2,4,4)}});
 (B.obs||[]).forEach(o=>{if(o.mat)matDraw(x,o,B)});
 (B.obs||[]).forEach(o=>{if(o.xhp==null)return;const k=1-o.xhp/o.xmx;
  if(k>.05){x.strokeStyle=`rgba(0,0,0,${.25+.5*k})`;x.lineWidth=1.5;const n=Math.ceil(k*6);for(let i=0;i<n;i++){const a=i*2.1+o.x,ox=o.x+Math.cos(a)*(o.r||o.w/3)*.5,oy=o.y+Math.sin(a)*(o.r||o.h/3)*.5;x.beginPath();x.moveTo(o.x,o.y);x.lineTo(ox,oy);x.lineTo(ox+Math.cos(a+1)*8,oy+Math.sin(a+1)*8);x.stroke()}}
  if(o.xhit&&B.time-o.xhit<.12){x.fillStyle='rgba(255,255,255,.25)';if(o.r){x.beginPath();x.arc(o.x,o.y,o.r,0,6.3);x.fill()}else x.fillRect(o.x-o.w/2,o.y-o.h/2,o.w,o.h)}});
 O.fx.forEach(z=>{const a=z.t/z.T;
  if(z.k==='nade'){const k=1-a,px=z.sx+(z.x-z.sx)*Math.min(1,k*1.6),py=z.sy+(z.y-z.sy)*Math.min(1,k*1.6)-Math.sin(Math.min(1,k*1.6)*Math.PI)*30;x.fillStyle='#1f2937';x.beginPath();x.arc(px,py,4,0,6.3);x.fill();if(k>.6){x.strokeStyle='rgba(239,68,68,.6)';x.beginPath();x.arc(z.x,z.y,8+12*k,0,6.3);x.stroke()}}
  if(z.k==='ex'){x.fillStyle=`rgba(255,180,90,${.5*a})`;x.beginPath();x.arc(z.x,z.y,z.r*(1.1-a*.4),0,6.3);x.fill();x.strokeStyle=`rgba(255,230,180,${a})`;x.lineWidth=3;x.beginPath();x.arc(z.x,z.y,z.r*(1.3-a*.5),0,6.3);x.stroke()}
  if(z.k==='fire'){x.fillStyle=`rgba(249,115,22,${.18+.08*Math.sin(B.time*12)})`;x.beginPath();x.arc(z.x,z.y,z.r,0,6.3);x.fill()}
  if(z.k==='gas'){x.fillStyle='rgba(163,190,140,.22)';x.beginPath();x.arc(z.x,z.y,z.r,0,6.3);x.fill()}
  if(z.k==='smk'){x.fillStyle='rgba(203,213,225,.3)';x.beginPath();x.arc(z.x,z.y,z.r,0,6.3);x.fill()}
  if(z.k==='fl'){x.fillStyle=z.c?`rgba(147,197,253,${.5*a})`:`rgba(255,255,255,${.7*a})`;x.beginPath();x.arc(z.x,z.y,95,0,6.3);x.fill()}
  if(z.k==='ring'){x.strokeStyle=z.c;x.globalAlpha=a;x.lineWidth=3;x.beginPath();x.arc(z.x,z.y,z.r*(1-a*.6),0,6.3);x.stroke();x.globalAlpha=1}
  if(z.k==='zap'){x.strokeStyle='#93c5fd';x.lineWidth=2;x.beginPath();x.moveTo(z.x,z.y);x.lineTo(z.tx,z.ty);x.stroke()}
  if(z.k==='deb'){x.fillStyle=z.c==='glass'?`rgba(186,230,253,${a})`:z.c==='wood'?`rgba(146,94,48,${a})`:z.c==='barrel'?`rgba(239,68,68,${a})`:`rgba(120,113,108,${a})`;x.fillRect(z.x,z.y,4,4)}
  if(z.k==='rkt'){const k=1-a,px=z.sx+(z.x-z.sx)*k,py=z.sy+(z.y-z.sy)*k-(z.gl?Math.sin(k*Math.PI)*40:0);x.strokeStyle='rgba(229,231,235,.35)';x.lineWidth=2;x.beginPath();x.moveTo(z.sx,z.sy);x.lineTo(px,py);x.stroke();x.fillStyle=z.gl?'#374151':'#f97316';x.beginPath();x.arc(px,py,z.gl?4:3.5,0,6.3);x.fill();x.strokeStyle='rgba(239,68,68,.6)';x.beginPath();x.arc(z.x,z.y,6+10*k,0,6.3);x.stroke()}});
 O.mn.forEach(m=>{if(m.s!==0)return;x.fillStyle=m.s===0?'#60a5fa':'#ef4444';x.beginPath();x.arc(m.x,m.y,4,0,6.3);x.fill()});
 const dark=B.map==='dark'||(B.emp&&(B.emp[0]>0||B.emp[1]>0));
 B.f.forEach(f=>{if(f.hp<=0||f.bench||f.off)return;
  if(f.xcamo){x.strokeStyle=f.xcamo;x.lineWidth=3;x.beginPath();x.arc(f.x,f.y,f.r+3,0,6.3);x.stroke()}
  if(f.s===0&&f.xmag){const k=f.xrl>0?1-f.xrl/f.xrlT:f.xam/f.xmag;x.strokeStyle=f.xrl>0?'#e5e7eb':'#f2a93b';x.lineWidth=3;x.beginPath();x.arc(f.x,f.y,f.r+8,Math.PI*.65,Math.PI*.65+Math.PI*1.7*k);x.stroke()}
  if(f.xnv&&dark&&f.s===1){x.fillStyle=`rgba(134,239,172,${.6+.3*Math.sin(B.time*6)})`;x.beginPath();x.arc(f.x-5,f.y-f.r*.35,2.6,0,6.3);x.arc(f.x+5,f.y-f.r*.35,2.6,0,6.3);x.fill()}});
 x.restore();
 if(BR_W>500&&!(B.emp&&B.emp[0]>0)){const sz=Math.round(c.width*.24),pad=Math.round(c.width*.02),ox=c.width-sz-pad,oy=pad,k=sz/BR_W;x.save();x.setTransform(1,0,0,1,0,0);x.fillStyle='rgba(8,10,14,.72)';x.fillRect(ox,oy,sz,sz);x.strokeStyle='rgba(242,169,59,.7)';x.lineWidth=1.5;x.strokeRect(ox,oy,sz,sz);
  x.fillStyle='rgba(148,163,184,.5)';(B.obs||[]).forEach(o=>{if(o.r){x.beginPath();x.arc(ox+o.x*k,oy+o.y*k,Math.max(1,o.r*k),0,6.3);x.fill()}else x.fillRect(ox+(o.x-o.w/2)*k,oy+(o.y-o.h/2)*k,Math.max(1,o.w*k),Math.max(1,o.h*k))});
  (B.pts||[]).forEach(p=>{x.strokeStyle='#f2a93b';x.beginPath();x.arc(ox+p.x*k,oy+p.y*k,3,0,6.3);x.stroke()});
  const mine=B.f.filter(f=>f.s===0&&f.hp>0&&!f.bench);
  B.f.forEach(f=>{if(f.hp<=0||f.bench||f.off)return;const seen=f.s===0||(f.wk>B.time&&f.wkS===0)||mine.some(m=>hyp(m.x-f.x,m.y-f.y)<220);if(!seen)return;x.fillStyle=f.s===0?(f===B.camF?'#fde68a':'#60a5fa'):'#ef4444';x.beginPath();x.arc(ox+f.x*k,oy+f.y*k,Math.max(2.5,sz/60),0,6.3);x.fill()});
  if(B.cam){const P=B.camF||B.f[0],cx=Math.max(180,Math.min(BR_W-180,P.x)),cy=Math.max(180,Math.min(BR_W-180,P.y));x.strokeStyle='rgba(255,255,255,.5)';x.strokeRect(ox+(cx-180)*k,oy+(cy-180)*k,360*k,360*k)}
  x.restore()}}
/* rewards: Ops rank + weapon XP + camo K.O.s; Skirmish also gives weapon XP */
const _res=brResult;brResult=function(){const r=_res.apply(this,arguments);try{const B=BR;if(!B||B.sim||B.replay||B.xpaid||!B.over)return r;B.xpaid=1;const won=B.over.w===0;
 const mine=B.f.filter(f=>f.s===0);let wx=0;mine.forEach(f=>{const g=Math.round((f.dealt||0)/12+((f.kos||[]).length)*30+(won?40:15));S.wxp[f.p.name]=(S.wxp[f.p.name]||0)+g;wx+=g;if(B.ops)S.ko[f.p.name]=(S.ko[f.p.name]||0)+((f.kos||[]).length)});
 let ox=0,r0=rankOf(S.xp).r;if(B.ops){ox=100+(won?60:0)+mine.reduce((a,f)=>a+(f.kos||[]).length*12,0)+B.ops.cb*4;S.xp+=ox}save();const r1=rankOf(S.xp).r;
 const el=document.getElementById('brEnd');if(el){const d=document.createElement('div');d.className='opx-res';css();d.innerHTML=B.ops?`🎖️ <b>Operations</b> +${ox} XP · Rank ${r1}${r1>r0?' · <b>เลื่อนยศ!</b>':''} · คอมโบ ${B.ops.cb} · 🔫 XP อาวุธ +${wx}`:`🔫 XP อาวุธ +${wx} <span style="opacity:.7">(ใช้ปลดอุปกรณ์เสริมใน Operations)</span>`;(el.querySelector('.br-win,.br-card,div')||el).appendChild(d)}}catch(e){console.warn('ops res',e)}return r};
/* leave Operations when going back to menus */
const _menu=window.menu;if(typeof _menu==='function')window.menu=function(){window.OPS_ON=0;return _menu.apply(this,arguments)};
/* headless balance sim (dev): mirror or mixed 1v1 with fixed loadouts */
function simOps(ia,ib,La,Lb,map){const s=[ia,ib];BR_W=Math.round((BR_MAPS[map].tb||BR_MAPS[map].sz||360)*1.6);BR={ids:s,n:1,sim:1,cc:{},f:[brF(RGP[ia],0),brF(RGP[ib],1)],pj:[],mins:[],pud:[],bombs:[],pu:[],fx:[],rings:[],beams:[],lobs:[],mines:[],booms:[],trucks:[],time:0,ot:1,colCd:0,puT:5,shake:0,over:null,feed:[],xload:[La,Lb]};
 const B=BR;try{brMapInit(B,map)}catch(e){}B.f[0].x=BR_W*.2;B.f[0].y=BR_W*.5;B.f[1].x=BR_W*.8;B.f[1].y=BR_W*.5;window.OPS_ON=1;setup(B);let n=0;while(!B.over&&n<60*240){brStep(1/60);n++}window.OPS_ON=0;
 const F=B.f,w=B.over?B.over.w:(F[0].hp/F[0].mx>=F[1].hp/F[1].mx?0:1);BR=null;return {w,t:n/60,to:!B.over}}
function kit(i,ai){const p=RGP[i];if(!p)return null;const rk=rankOf(S.xp).r,L=ai?aiLoad(p,rk):ld(p);return{name:IDN(p).name,img:IDN(p).img,kit:{p:L.p,s:L.s,m:L.m,mods:mods(p,L),smods:mods(p,{att:L.satt||{}}),att:Object.assign({},L.att),le:L.le,ta:L.ta,fu:L.fu,camo:L.camo,uni:window.RLMID&&RLMID.uni?RLMID.uni(p):undefined,cam:ai||!window.GSM||!GSM.camoTint?undefined:GSM.camoTint(p,[L.p,L.s]),nv:nvOf(p)}}}
function reward(res){if(!res)return;const xp=40+(res.win?80:res.draw?30:0)+res.k*10+(res.heads||0)*5;S.xp+=xp;if(res.wep){S.wxp[res.wep]=(S.wxp[res.wep]||0)+res.k*20+(res.win?30:10)}/* per weapon, for camouflage challenges: only what the match really counted for that weapon */
 const WS=S.ws=S.ws||{},of=id=>WS[id]||(WS[id]={k:0,h:0,m:0,w:0});for(const id in res.wk||{})if(wOf(id)){const q=of(id);q.k+=res.wk[id].k|0;q.h+=res.wk[id].h|0;const X=res.wk[id].x;if(X){q.x=q.x||{};for(const c in X)if(/^[a-z]{2}$/.test(c))q.x[c]=(q.x[c]|0)+(X[c]|0)}}if(res.wep&&wOf(res.wep)){const q=of(res.wep);q.m++;if(res.win)q.w++}
 save();return xp}
window.OPS={_gs:{devAll,ld,prof,mods,wOf,save,isRanged,fmOf,chips,fxTxt,roster:()=>roster()},open,tactical,kit,reward,state:()=>S,rankOf,wlv,plv,wclass,_sim:simOps,_K:K,_WP:WP};
})();

/* combat text: merge hit numbers per target, hide MISS, rate-limit small emoji pops, cap clutter (all Brawl modes) */
(function(){if(typeof brPop!=='function')return;const _pop=brPop,NUM=/^(💥)?-(\d+)$/,WORD=/[0-9A-Za-z\u0E00-\u0E7F]/;
 brPop=function(x,y,t,c,sz){const B=BR;if(!B||!B.fx)return _pop.apply(this,arguments);const s=String(t),now=B.time||0;sz=sz==null?18:sz;
  if(s==='MISS')return;
  const m=NUM.exec(s);
  if(m){const d=+m[2],p=B.fx.find(q=>q.dmg!=null&&now-q.t0<.5&&Math.abs(q.x0-x)<34&&Math.abs(q.y0-y)<26);
   if(p){p.dmg+=d;p.crit=p.crit||!!m[1];p.t=(p.crit?'💥':'')+'-'+p.dmg;p.life=Math.max(p.life,.95);p.sz=Math.min(30,Math.max(p.sz,13+Math.log2(1+p.dmg/15)*3));if(p.dmg>=150)p.c='#fbbf24';return}
   _pop.call(this,x,y,t,c,sz);const q=B.fx[B.fx.length-1];if(q&&q.t===t){q.dmg=d;q.t0=now;q.x0=x;q.y0=y;q.crit=!!m[1]}return}
  if(!WORD.test(s)&&s.length<=4&&sz<=18){B._pk=B._pk||{};const k=Math.round(x/48)+':'+Math.round(y/48);if(now-(B._pk[k]||-9)<.8)return;B._pk[k]=now}
  _pop.call(this,x,y,t,c,sz);
  const txt=B.fx.filter(q=>typeof q.t==='string'&&q.life>0);if(txt.length>16){const drop=txt.filter(q=>(q.sz||18)<=16).slice(0,txt.length-16);drop.forEach(q=>q.life=0)}};
})();
