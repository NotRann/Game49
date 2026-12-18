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
const wlv=nm=>Math.min(30,1+Math.floor(Math.sqrt((S.wxp[nm]||0)/60)));
const wNext=nm=>{const l=wlv(nm);return l>=30?null:60*l*l};
const camoOK=(nm,i)=>{const k=S.ko[nm]||0,C=D.CAMO;if(i<4)return k>=C[i][4];if(i===4)return k>=C[3][4];const g=Object.keys(S.ko).filter(n=>(S.ko[n]||0)>=C[3][4]).length;return g>=10};
/* ---------- fighters ---------- */
const isBeta=p=>!!p&&(p.betaS||['β','50m','50f'].includes(p.cat));
const okP=p=>p&&p.s&&p.img&&!p.npc&&!isBeta(p);
const kitOf=p=>{try{return brKit(p)}catch(e){return null}};
function wclass(p){const k=kitOf(p);if(!k)return null;const w=k.wp||{};
 if(w.k==='gun')return w.split?'sg':(w.cd||1)<=0.9?'smg':(w.cd||1)<=1.4?'ar':'mk';
 if(w.k==='beam')return 'sn';if(w.k==='lob')return 'lmg';if(w.k==='boom')return 'sg';return null}
const ammoK=p=>{const k=kitOf(p);return !!k&&['gun','lob','boom'].includes(k.wp.k)};
const nvOf=p=>D.NV.some(t=>String(p.name).includes(t));
function ld(p){const nm=p.name,c=wclass(p),L=S.ld[nm]=S.ld[nm]||{};L.wi=Math.min(L.wi||0,c?D.W[c].length-1:0);L.att=L.att||{};L.le=L.le||'frag';L.ta=L.ta||(nvOf(p)?'flash':'flash');L.fu=L.fu||'medkit';if(L.camo==null)L.camo=-1;return L}
function mods(p,L){const m={};Object.entries(L.att||{}).forEach(([s,i])=>{const a=(D.A[s]||[])[i];if(a)Object.entries(a[3]).forEach(([k,v])=>m[k]=(m[k]||0)+v)});return m}
function wstats(p,L){const c=wclass(p);if(!c)return null;const w=D.W[c][L.wi]||D.W[c][0],m=mods(p,L);
 return {c,w,name:w[0],mag:Math.max(3,Math.round(w[4]/3.5*(1+(m.mag||0)/100))),rl:Math.max(0.8,Math.min(4,(w[7]||2.2)*0.9)*(1-(m.rl||0)/100)),
  r:m.r||0,sp:m.sp||0,rof:m.rof||0,acc:m.acc||0,dmg:m.dmg||0,vel:m.vel||0,sil:!!m.sil,th:!!m.th,pen:!!m.pen,loud:!!m.loud,nade:!!m.nade}}
const gearOK=(g,k)=>{const it=D.G[g].find(x=>x[0]===k);return it&&rankOf(S.xp).r>=it[4]};

/* ---------- UI ---------- */
let SEL=0,TAB='w',OPEN=null;
function css(){if(document.getElementById('opxCss'))return;const s=document.createElement('style');s.id='opxCss';s.textContent=`
.opx{--ac:#f2a93b;--ln:rgba(255,255,255,.09);--s1:#13171f;--s2:#1a1f29;--mu:#8f9aad;color:#eceff4;display:flex;flex-direction:column;gap:12px;width:min(760px,100%)}
.opx-hd{display:flex;align-items:center;gap:12px}.opx-hd h2{margin:0;font:700 22px "Oswald","Kanit",sans-serif;letter-spacing:.02em}.opx-hd small{display:block;color:var(--mu);font-size:12px}
.opx-rk{margin-left:auto;text-align:right;min-width:130px}.opx-rk b{font:700 18px "Oswald",sans-serif;color:var(--ac)}.opx-bar{height:6px;border-radius:3px;background:#ffffff14;overflow:hidden;margin-top:4px}.opx-bar i{display:block;height:100%;background:var(--ac)}
.opx-seg{display:flex;gap:6px}.opx-seg button{flex:1;padding:9px;border-radius:10px;border:1px solid var(--ln);background:var(--s1);color:#eceff4;font:inherit;cursor:pointer}.opx-seg button.on{border-color:var(--ac);color:var(--ac)}
.opx-team{display:flex;gap:8px}.opx-sl{flex:1;min-width:0;border:1px solid var(--ln);background:var(--s1);border-radius:12px;padding:6px;color:#eceff4;font:inherit;cursor:pointer;display:flex;gap:8px;align-items:center;text-align:left}
.opx-sl.on{border-color:var(--ac);box-shadow:inset 0 0 0 1px var(--ac)}.opx-sl img{width:40px;height:50px;object-fit:cover;object-position:50% 15%;border-radius:6px}.opx-sl b{display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.opx-sl small{color:var(--mu);font-size:11px}
.opx-sl.em{justify-content:center;color:var(--mu);min-height:62px}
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
.opx-op.on{border-color:var(--ac);background:#1b1810}.opx-op.lk{opacity:.45;cursor:default}.opx-op b{font-weight:500;font-size:13px}.opx-op small{display:block;font-size:11px;color:var(--mu)}.opx-op em{font-style:normal;font-size:11px;white-space:nowrap}
.opx-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}.opx-gh{color:var(--mu);font-size:12px;margin:10px 0 6px}
.opx-cm{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:6px}.opx-cm button{border:1px solid var(--ln);background:var(--s2);border-radius:10px;padding:8px;color:#eceff4;font:inherit;text-align:left;cursor:pointer}.opx-cm button.on{border-color:var(--ac)}.opx-cm button.lk{opacity:.45}.opx-cm u{display:block;height:24px;border-radius:6px;margin-bottom:6px}.opx-cm small{display:block;color:var(--mu);font-size:11px}
.opx-go{width:100%;padding:13px;border:0;border-radius:12px;background:var(--ac);color:#1a1206;font:700 16px "Kanit",sans-serif;cursor:pointer}.opx-go:disabled{opacity:.45}
.opx-note{color:var(--mu);font-size:12px;margin:0}
.opx-gb{display:grid;grid-template-columns:1.25fr 1fr 1fr 1fr;gap:6px;margin:6px 0}.opx-gb button{position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:58px;padding:5px 4px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:#13171f;color:#eceff4;font:inherit;cursor:pointer}
.opx-gb button i{font-style:normal;font-size:20px;line-height:1}.opx-gb button b{font-size:10.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.opx-gb button em{font-style:normal;font-size:10.5px;color:#f2a93b}
.opx-gb button.off{opacity:.45}.opx-gb button[data-g=fu]::before{content:'';position:absolute;left:0;bottom:0;height:3px;width:var(--c,0%);background:#f2a93b}.opx-gb button.rdy{border-color:#f2a93b;box-shadow:inset 0 0 0 1px #f2a93b}
.opx-gb .ogb-me{flex-direction:row;gap:6px;justify-content:flex-start;text-align:left}.opx-gb .ogb-me img{width:30px;height:38px;object-fit:cover;object-position:50% 15%;border-radius:6px}.opx-gb .ogb-me span{font-size:12px;min-width:0}.opx-gb .ogb-me small{display:block;font-size:10.5px;color:#8f9aad}
.opx-res{margin-top:12px;padding:10px 12px;border-radius:12px;background:#13171f;border:1px solid rgba(242,169,59,.35);color:#eceff4;text-align:left;font-size:13px}.opx-res b{color:#f2a93b}`;document.head.appendChild(s)}
const roster=()=>RGP.map((p,i)=>[p,i]).filter(([p])=>okP(p));
function statRow(lab,base,val,max=100,suf=''){const a=Math.min(base,val)/max*100,b=Math.max(base,val)/max*100,d=Math.round(val-base);return `<div class="opx-st"><span>${lab}</span><u><i style="width:${a}%"></i>${d?`<s style="left:${a}%;width:${b-a}%;background:${d>0?'#3fb950':'#ef4444'}"></s>`:''}</u><span class="${d>0?'up':d<0?'dn':''}" style="text-align:right">${d?(d>0?'+':'')+d+suf:'—'}</span></div>`}
function open(){css();window.OPS_ON=1;S.n=[1,2,3].includes(S.n)?S.n:1;const pool=roster();
 S.team=(S.team||[]).filter(i=>RGP[i]&&okP(RGP[i])).slice(0,S.n);if(SEL>=S.n)SEL=0;draw()}
function draw(){const pool=roster(),rk=rankOf(S.xp),n=S.n,team=S.team,me=RGP[team[SEL]];
 try{arRound.textContent='🎖️ ปฏิบัติการ 49'}catch(e){}
 let body='';
 if(me){const L=ld(me),ws=wstats(me,L),lv=wlv(me.name),nx=wNext(me.name);
  const tabs=[['w','อาวุธ'],['g','อุปกรณ์'],['c','คาโม']];
  body=`<div class="opx-card"><div class="opx-tabs">${tabs.map(([k,t])=>`<button data-v="tab:${k}" class="${TAB===k?'on':''}">${t}</button>`).join('')}</div>`;
  if(TAB==='w'){
   if(!ws)body+=`<p class="opx-note">${E(me.name.split(' ')[0])} ใช้อาวุธประชิดหรืออาวุธพิเศษ · ไม่มี Gunsmith แต่ยังใช้อุปกรณ์และคาโมได้</p>`;
   else{const used=Object.keys(L.att).length,all=D.W[ws.c],m=mods(me,L);
    body+=`<div class="opx-w">${all.map((w,i)=>`<button data-v="w:${i}" class="${i===L.wi?'on':''}">${E(w[0])}</button>`).join('')}</div>
    <div class="opx-wn"><b>${E(ws.name)}</b><small>${E(D.CLN[ws.c])} · ${E(ws.w[1])} · Lv ${lv}${nx?` · ${S.wxp[me.name]||0}/${nx} XP`:' · MAX'}</small></div>
    ${statRow('ระยะ',50,50+ws.r)}${statRow('ความคล่อง',50,50+ws.sp)}${statRow('อัตรายิง',50,50+ws.rof)}${statRow('ความนิ่ง',50,50+ws.acc)}${statRow('กระสุน',Math.max(3,Math.round(ws.w[4]/3.5)),ws.mag,40)}${statRow('รีโหลด',50,50+(m.rl||0))}
    <p class="opx-note" style="margin-top:6px">ติดตั้ง ${used}/${D.MAXATT} ชิ้น${ws.sil?' · 🔇 เงียบ':''}${ws.th?' · 🌡️ Thermal':''}${ws.pen?' · 🔩 เจาะที่กำบัง':''}</p>
    <div class="opx-slots">${Object.keys(D.SLOTN).map(s=>{const i=L.att[s],a=i!=null?D.A[s][i]:null;return `<button class="opx-slt${OPEN===s?' on':''}${a?' eq':''}" data-v="sl:${s}"><small>${E(D.SLOTN[s])}</small><b>${a?E(a[0].split(' / ')[0]):'—'}</b></button>`}).join('')}</div>`;
    if(OPEN&&D.A[OPEN]){body+=`<div class="opx-opts"><button class="opx-op${L.att[OPEN]==null?' on':''}" data-v="at:${OPEN}:-1"><span><b>ไม่ติดตั้ง</b></span></button>${D.A[OPEN].map((a,i)=>{const lk=lv<a[4],full=L.att[OPEN]==null&&used>=D.MAXATT;return `<button class="opx-op${L.att[OPEN]===i?' on':''}${lk||full?' lk':''}" data-v="${lk||full?'x':`at:${OPEN}:${i}`}"><span><b>${E(a[0])}</b><small><span class="up">${E(a[1]||'')}</span>${a[2]?` · <span class="dn">${E(a[2])}</span>`:''}</small></span><em>${lk?'🔒 Lv '+a[4]:full?'เต็ม 5/5':''}</em></button>`}).join('')}</div>`}}
  }else if(TAB==='g'){const grp=(g,t,key)=>`<p class="opx-gh">${t}</p><div class="opx-g">${D.G[g].map(it=>{const ok=gearOK(g,it[0]);return `<button class="opx-op${L[key]===it[0]?' on':''}${ok?'':' lk'}" data-v="${ok?`gr:${key}:${it[0]}`:'x'}"><span><b>${it[1]} ${E(it[2])}</b><small>${E(it[3])}</small></span><em>${ok?'':'🔒 Rank '+it[4]}</em></button>`}).join('')}</div>`;
   body+=grp('le','อาวุธร้ายแรง','le')+grp('ta','อุปกรณ์ยุทธวิธี','ta')+grp('fu','Field Upgrade · ชาร์จระหว่างเกม','fu')+(nvOf(me)?`<p class="opx-note" style="margin-top:8px">🥽 ตัวแปรนี้มีกล้อง NV ในตัว · ช่องยุทธวิธีจึงใส่อย่างอื่นได้</p>`:'');
  }else{const k=S.ko[me.name]||0;body+=`<p class="opx-note">K.O. กับ ${E(me.name.split(' ')[0])} ใน Operations: ${k}</p><div class="opx-cm" style="margin-top:8px"><button class="${L.camo<0?'on':''}" data-v="cm:-1"><u style="background:#1f2633"></u><b>ไม่ใช้</b></button>${D.CAMO.map((c,i)=>{const ok=camoOK(me.name,i);return `<button class="${L.camo===i?'on':''}${ok?'':' lk'}" data-v="${ok?'cm:'+i:'x'}"><u style="background:${c[2]}"></u><b>${E(c[1])}</b><small>${ok?'ปลดแล้ว':E(c[3])}</small></button>`}).join('')}</div>`}
  body+='</div>'}
 simScr(`<div class="opx"><div class="opx-hd"><div><h2>ปฏิบัติการ 49</h2><small>OPERATIONS · เล่นคนเดียว · ศัตรูอาจเป็นตัว BETA</small></div><div class="opx-rk"><small>OPS RANK</small><b>${rk.r}</b><div class="opx-bar"><i style="width:${rk.cur/rk.need*100}%"></i></div></div></div>
  <div class="opx-seg">${[1,2,3].map(k=>`<button data-v="n:${k}" class="${n===k?'on':''}">${k}v${k}${k>1?` · แมพ ×${k===2?'1.8':'2.5'}`:''}</button>`).join('')}</div>
  <div class="opx-team">${[...Array(n)].map((_,j)=>{const p=RGP[team[j]];return p?`<button class="opx-sl${j===SEL?' on':''}" data-v="sel:${j}"><img src="${E(p.img)}" alt=""><span style="min-width:0"><b>${E(p.name.split(' ')[0])}</b><small>${E((wstats(p,ld(p))||{}).name||'ประชิด')}${nvOf(p)?' · 🥽':''}</small></span></button>`:`<button class="opx-sl em${j===SEL?' on':''}" data-v="sel:${j}">+ เลือกนักสู้</button>`}).join('')}</div>
  <div class="opx-pick">${pool.map(([p,i])=>{const t=team.indexOf(i);return `<button data-v="pk:${i}" class="${team[SEL]===i?'on':''}${t>=0&&t!==SEL?' tk':''}" aria-label="${E(p.name)}"><img src="${E(p.img)}" alt="" loading="lazy">${nvOf(p)?'<i>🥽</i>':''}</button>`}).join('')}</div>
  ${body}
  <button class="opx-go" data-v="go" ${team.filter(i=>i!=null).length<n?'disabled':''}>ถัดไป · เพิร์กและโหมด</button>
  <p class="opx-note">ตัว BETA ที่ไม่มีค่าพลังเลือกเล่นไม่ได้ แต่จะเจอเป็นศัตรูได้ · XP อาวุธได้จากทั้ง Skirmish และ Operations</p></div>`);
 arBody.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>act(b.dataset.v))}
function act(v){const [a,b,c]=v.split(':');const me=RGP[S.team[SEL]];
 if(a==='x')return;
 if(a==='n'){S.n=+b;S.team=S.team.slice(0,S.n);if(SEL>=S.n)SEL=0}
 else if(a==='sel'){SEL=+b;OPEN=null}
 else if(a==='pk'){const i=+b,o=S.team.indexOf(i);if(o>=0&&o!==SEL)S.team[o]=S.team[SEL];S.team[SEL]=i;S.team=S.team.slice(0,S.n);OPEN=null;const nx=[...Array(S.n)].findIndex((_,j)=>S.team[j]==null);if(nx>=0)SEL=nx}
 else if(a==='tab'){TAB=b;OPEN=null}
 else if(me){const L=ld(me);
  if(a==='w'){L.wi=+b}
  else if(a==='sl'){OPEN=OPEN===b?null:b}
  else if(a==='at'){if(+c<0)delete L.att[b];else L.att[b]=+c}
  else if(a==='gr'){L[b]=c}
  else if(a==='cm'){L.camo=+b}}
 if(a==='go'){save();return launch()}
 save();draw()}
function launch(){const n=S.n,mine=S.team.slice(0,n);if(mine.some(i=>i==null))return;
 const pool=RGP.map((p,i)=>[p,i]).filter(([p,i])=>p&&p.img&&!p.npc&&!mine.includes(i)&&(p.s||isBeta(p))&&!p.codeOnly);
 const foes=[];while(foes.length<n&&pool.length){const k=Math.floor(Math.random()*pool.length);foes.push(pool.splice(k,1)[0][1])}
 BR_N=n;window.OPS_ON=1;try{brIntro(mine.concat(foes))}catch(e){console.warn('ops intro',e)}}

/* ---------- match setup ---------- */
function setup(B){const rk=rankOf(S.xp).r;B.ops={fx:[],mn:[],cb:0,seen:new WeakSet(),prev:[],t:0,rk};
 B.f.forEach(f=>{const p=f.p;let L;
  if(f.s===0)L=ld(p);else{const c=wclass(p);L={wi:c?Math.floor(Math.random()*D.W[c].length):0,att:{},le:PICK(D.G.le.filter(g=>g[4]<=Math.max(6,rk+4)))[0],ta:PICK(D.G.ta.filter(g=>g[4]<=Math.max(6,rk+4)&&g[0]!=='nvg'))[0],fu:PICK(D.G.fu.filter(g=>g[4]<=Math.max(5,rk+3)))[0],camo:-1};
   const sl=Object.keys(D.SLOTN),na=Math.min(5,Math.floor(rk/6)+1);for(let k=0;k<na;k++){const s=PICK(sl);L.att[s]=Math.floor(Math.random()*D.A[s].length)}}
  const ws=wstats(p,L),ov=(L.le&&S&&f.pkOver)?2:1;f.xo={L,ws};
  if(ws){if(f.w&&f.w.r)f.w=Object.assign({},f.w,{r:f.w.r*(1+ws.r/100)});if(f.w&&f.w.spd)f.w=Object.assign({},f.w,{spd:f.w.spd*(1+ws.vel/100)});
   f.bAspd=(f.bAspd||1)/(1+ws.rof/100);f.sp*=(1+ws.sp/100);f.bDmg=(f.bDmg||1)*(1+ws.dmg/100);f.xacc=ws.acc;f.xsil=ws.sil;f.xth=ws.th;f.xpen=ws.pen;
   if(ammoK(p)){f.xmag=ws.mag;f.xam=ws.mag;f.xrlT=ws.rl;f.xrl=0}}
  const pk=(f.pkLog||[]);f.xle={k:L.le,n:1};f.xta={k:L.ta,n:1};f.xfu={k:L.fu,c:Math.random()*20};f.xcd=R(1.5,4);
  f.xnv=nvOf(p)||L.ta==='nvg';if(f.s===0&&L.camo>=0)f.xcamo=D.CAMO[L.camo][2]});
 (B.obs||[]).forEach(o=>{const a=o.r?Math.PI*o.r*o.r:o.w*o.h;o.xmx=o.xhp=Math.max(260,Math.min(1600,a*0.09))});
 if(B.big){const me=B.f.find(f=>f.s===0&&!f.bench);if(me){B.cam=1;B.camF=me}}
 try{brFeed(`🎖️ ปฏิบัติการ 49 · Rank ${rk}${B.big?` · แมพ ×${B.f.length>=6?'2.5':'1.8'}`:''}`)}catch(e){}}

/* ---------- gear ---------- */
const foesOf=(B,f)=>B.f.filter(e=>e.s!==f.s&&e.hp>0&&!e.bench&&!e.off);
const allyOf=(B,f)=>B.f.filter(e=>e.s===f.s&&e.hp>0&&!e.bench&&!e.off);
const near=(B,f,r)=>{let b=null,bd=r;foesOf(B,f).forEach(e=>{const d=hyp(e.x-f.x,e.y-f.y);if(d<bd){bd=d;b=e}});return b};
const rev=(B,e,s,t)=>{if(e.pkSix||e.xghost||e.xds>B.time||e.hp<=0)return;e.wk=Math.max(e.wk||0,B.time+t);e.wkS=s};
function boom(B,o,x,y,r,amt,cov=1){B.ops.fx.push({k:'ex',x,y,r,t:.45,T:.45});B.shake=Math.max(B.shake||0,.25);
 foesOf(B,o).forEach(e=>{const d=hyp(e.x-x,e.y-y);if(d<r+e.r*.5)brDmg(o,e,Math.round(amt*(d<r*.4?1:.65)),'hit',{raw:1})});
 coverHit(B,x,y,r,amt*cov*(o.pkDemo?2:1))}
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
  case'cover':{const e=near(B,f,600),a=e?Math.atan2(e.y-f.y,e.x-f.x):0,cx=f.x+Math.cos(a)*36,cy=f.y+Math.sin(a)*36,hz=Math.abs(Math.cos(a))<.7;B.obs=B.obs||[];B.obs.push({x:cx,y:cy,w:hz?66:16,h:hz?16:66,xhp:520,xmx:520,xdep:1,ic:''});B.nav=null;break}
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
function coverHit(B,x,y,r,amt){if(!B.obs)return;let ch=0;B.obs=B.obs.filter(o=>{if(o.xhp==null)return true;const d=o.r?Math.max(0,hyp(o.x-x,o.y-y)-o.r):Math.hypot(Math.max(0,Math.abs(x-o.x)-o.w/2),Math.max(0,Math.abs(y-o.y)-o.h/2));
 if(d>r)return true;o.xhp-=amt;o.xhit=B.time;if(o.xhp>0)return true;ch=1;for(let i=0;i<14;i++)B.ops.fx.push({k:'deb',x:o.x+R(-20,20),y:o.y+R(-20,20),vx:R(-90,90),vy:R(-90,90),t:.8,T:.8});try{brFeed('💥 ที่กำบังพัง!')}catch(e){}return false});if(ch)B.nav=null}

/* ---------- per-frame ---------- */
function step(B,dt){const O=B.ops;O.t+=dt;O.bt=(O.bt||0)-dt;if(O.bt<=0){O.bt=.2;try{gearBar(B)}catch(e){}}
 /* ammo: count new rounds, reload when empty */
 for(const p of B.pj||[]){if(O.seen.has(p))continue;O.seen.add(p);const f=p.o;if(f&&f.xmag&&f.xam>0){f.xam--;if(f.xam<=0){f.xrl=f.xrlT*(f.pkRl?0.85:1);try{brPop(f.x,f.y-f.r-20,'🔄 รีโหลด','#e5e7eb',12)}catch(e){}}}}
 /* rounds that ended this frame near cover chip it */
 const cur=new Set(B.pj||[]);O.prev.forEach(p=>{if(cur.has(p)||!p.o)return;const f=p.o;coverHit(B,p.x,p.y,8,(p.d||16)*(f.xpen?1.6:1)*(f.pkDemo?2:1)*0.5)});O.prev=[...(B.pj||[])];
 B.f.forEach(f=>{if(f.hp<=0||f.bench||f.off||!f.xle)return;
  if(f.xrl>0){f.xrl-=dt;f.wT=Math.max(f.wT||0,Math.min(f.xrl,.3)+.05);if(f.xrl<=0){f.xrl=0;f.xam=f.xmag}}
  if(f.xstim&&B.time>f.xstim){f.xstim=0;f.sp/=1.2}
  if(f.xrage>B.time&&f.st){['stun','frz','sil','err','conf','dis','slow'].forEach(k=>{if(f.st[k]>0)f.st[k]=0})}
  if(f.xhb>B.time&&Math.floor(B.time/3)!==Math.floor((B.time-dt)/3)){foesOf(B,f).sort((a,b)=>hyp(a.x-f.x,a.y-f.y)-hyp(b.x-f.x,b.y-f.y)).slice(0,2).forEach(e=>{if(!e.pkSix&&!e.xghost)rev(B,e,f.s,1.2)})}
  if(f.xrad>B.time)foesOf(B,f).forEach(e=>{if(hyp(e.x-f.x,e.y-f.y)<260&&!e.xghost)rev(B,e,f.s,.3)});
  /* field upgrade charge */
  if(f.xfu.c<100)f.xfu.c=Math.min(100,f.xfu.c+dt*100/40);
  /* AI gear decisions (not for the fighter you control) */
  if(f.s===0&&f===ctl(B))return;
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
  if(z.k==='fire'){if(Math.floor(z.t*2)!==Math.floor((z.t+dt)*2)){foesOf(B,z.o).forEach(e=>{if(hyp(e.x-z.x,e.y-z.y)<z.r)brDmg(z.o,e,Math.round(z.dps/2),'hit',{raw:1})});coverHit(B,z.x,z.y,z.r,z.cov)}}
  if(z.k==='deb'){z.x+=z.vx*dt;z.y+=z.vy*dt;z.vx*=.94;z.vy*=.94}
  return z.t>0});
 O.mn=O.mn.filter(m=>{if(m.arm>0){m.arm-=dt;return true}const r=m.k==='claymore'?55:42;const e=foesOf(B,m.o).find(e=>hyp(e.x-m.x,e.y-m.y)<r);if(!e)return true;boom(B,m.o,m.x,m.y,r+10,m.k==='claymore'?150:120);return false})}

/* ---------- hooks ---------- */
const _fight=brFight;brFight=function(ids,o){const r=_fight.apply(this,arguments);try{const B=BR;if(window.OPS_ON&&B&&!B.sim&&!B.replay&&!B.ops)setup(B)}catch(e){console.warn('ops setup',e)}return r};
const _step=brStep;brStep=function(dt){const r=_step.apply(this,arguments);try{const B=BR;if(B&&B.ops&&!B.over)step(B,dt)}catch(e){console.warn('ops step',e)}return r};
const _dmg=brDmg;brDmg=function(src,tgt,amt,kind,o={}){const B=BR;
 if(B&&B.ops&&src&&tgt&&src!==tgt&&src.s!==tgt.s&&tgt.hp>0&&kind!=='self'){
  if(kind==='wp'){if(src.xwh>B.time&&Math.random()<.5){try{brPop(tgt.x,tgt.y-tgt.r-10,'⚪ พลาด','#e5e7eb',12)}catch(e){}return}
   const gas=B.ops.fx.find(z=>z.k==='gas'&&z.s!==src.s&&hyp(src.x-z.x,src.y-z.y)<z.r);if(gas&&Math.random()<.4)return;
   const smk=B.ops.fx.find(z=>z.k==='smk'&&z.s===tgt.s&&hyp(tgt.x-z.x,tgt.y-z.y)<z.r);if(smk&&!src.xth&&Math.random()<.3)return;
   if(B.map==='dark'&&!src.xsil&&!src.pkQuiet&&!src.xds)src.wk=Math.max(src.wk||0,B.time+.5),src.wkS=tgt.s}
  if(tgt.xstBy&&tgt.xstBy!==src&&tgt.xstBy.s===src.s&&B.time-tgt.xstT<2.5&&kind!=='dot'){amt*=1.3;B.ops.cb++;if(!tgt.xcbT||B.time-tgt.xcbT>1){tgt.xcbT=B.time;try{brPop(tgt.x,tgt.y-tgt.r-30,'🔗 คอมโบ!','#f2a93b',15)}catch(e){}}}
  if(kind!=='dot'&&kind!=='refl'&&tgt.st&&(tgt.st.frz>0||tgt.st.stun>0||tgt.st.slow>0)&&!tgt.xstBy)mark(B,tgt,src)}
 return _dmg.call(this,src,tgt,amt,kind,o)};
/* statuses applied by allies → mark for combos */
const _draw=brDraw;brDraw=function(){const r=_draw.apply(this,arguments);try{const B=BR;if(B&&B.ops&&B.cx)draw2(B)}catch(e){}return r};
function draw2(B){const x=B.cx,c=B.cv,O=B.ops;x.save();
 if(B.cam){const P=B.camF||B.f[0],S0=c.width/360,cx=Math.max(180,Math.min(BR_W-180,P.x)),cy=Math.max(180,Math.min(BR_W-180,P.y));x.setTransform(S0,0,0,S0,(180-cx)*S0,(180-cy)*S0)}else{const S=c.width/BR_W;x.setTransform(S,0,0,S,0,0)}
 (B.obs||[]).forEach(o=>{if(o.xhp==null)return;const k=1-o.xhp/o.xmx;if(o.xdep){x.fillStyle='#4b5563';if(o.r){x.beginPath();x.arc(o.x,o.y,o.r,0,6.3);x.fill()}else x.fillRect(o.x-o.w/2,o.y-o.h/2,o.w,o.h)}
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
  if(z.k==='deb'){x.fillStyle=`rgba(120,113,108,${a})`;x.fillRect(z.x,z.y,4,4)}});
 O.mn.forEach(m=>{if(m.s!==0)return;x.fillStyle=m.s===0?'#60a5fa':'#ef4444';x.beginPath();x.arc(m.x,m.y,4,0,6.3);x.fill()});
 const dark=B.map==='dark'||(B.emp&&(B.emp[0]>0||B.emp[1]>0));
 B.f.forEach(f=>{if(f.hp<=0||f.bench||f.off)return;
  if(f.xcamo){x.strokeStyle=f.xcamo;x.lineWidth=3;x.beginPath();x.arc(f.x,f.y,f.r+3,0,6.3);x.stroke()}
  if(f.s===0&&f.xmag){const k=f.xrl>0?1-f.xrl/f.xrlT:f.xam/f.xmag;x.strokeStyle=f.xrl>0?'#e5e7eb':'#f2a93b';x.lineWidth=3;x.beginPath();x.arc(f.x,f.y,f.r+8,Math.PI*.65,Math.PI*.65+Math.PI*1.7*k);x.stroke()}
  if(f.xnv&&dark&&f.s===1){x.fillStyle=`rgba(134,239,172,${.6+.3*Math.sin(B.time*6)})`;x.beginPath();x.arc(f.x-5,f.y-f.r*.35,2.6,0,6.3);x.arc(f.x+5,f.y-f.r*.35,2.6,0,6.3);x.fill()}});
 x.restore();
 if(BR_W>500){const sz=Math.round(c.width*.24),pad=Math.round(c.width*.02),ox=c.width-sz-pad,oy=pad,k=sz/BR_W;x.save();x.setTransform(1,0,0,1,0,0);x.fillStyle='rgba(8,10,14,.72)';x.fillRect(ox,oy,sz,sz);x.strokeStyle='rgba(242,169,59,.7)';x.lineWidth=1.5;x.strokeRect(ox,oy,sz,sz);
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
window.OPS={open,state:()=>S,rankOf,wlv,wclass};
})();
