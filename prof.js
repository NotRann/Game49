/* ===== 🪪 บัตร นพท. 49 · shared profile + 🗂️ แฟ้มลับ ===== */
(function(){
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const J=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}};
const SN=['Academic','Muscle','Military','Social','Workskill'];
const TITLES=[[1,'นักเรียนใหม่'],[5,'เวรประจำ'],[10,'หัวหน้าหมู่'],[15,'ผู้ช่วยครูฝึก'],[20,'ผู้ถือธง'],[30,'รุ่นพี่ในตำนาน'],[40,'ตัวจริงประจำรุ่น'],[49,'49 ของแท้']];
function stats(){const bw=J('brWins',{}),ach=J('ach',{}),as=J('achStat',{}),wm=J('wardMeta',{}),rm=J('rushMeta',{}),cm=J('cmdMeta',{}),kd=J('kd1',null),md=J('mdDaily',{}),sec=J('secFound',[]),arg=J('arg',{});
 const brW=Object.values(bw).reduce((a,b)=>a+(+b||0),0),brN=+(localStorage.getItem('brN')||as.brN||0)||0;
 const rSt=(rm.st||[]).reduce((a,b)=>a+(b||0),0),cSt=(cm.st||[]).reduce((a,b)=>a+(b||0),0);
 const f=(kd&&kd.flags)||{},ch=(f.done?1:0)+(f.c2_done?1:0)+(f.c3_done?1:0),codex=kd&&kd.codex?Object.keys(kd.codex).length:0,kdLv=kd&&kd.party&&kd.party[0]?kd.party[0].lv:0;
 const days=Object.values(md.d||{}).filter(d=>d&&d.done).length,streak=md.best||md.streak||0;
 const achN=Object.keys(ach).length,argN=[1,2,3,4,5,6,7].filter(i=>arg[i]).length;
 const dl=J('dle',{}),dst=dl.st||{},dW=(dst.classic&&dst.classic.wins||0)+(dst.zoom&&dst.zoom.wins||0),dB=Math.max(dst.classic&&dst.classic.best||0,dst.zoom&&dst.zoom.best||0);
 return {dW,dB,brW,brN,rSt,rBest:rm.best||0,cSt,sk:cm.sk||0,wRuns:wm.runs||0,wWins:wm.wins||0,wBest:wm.best||0,ch,codex,kdLv,days,streak,achN,sec:sec.length,argN,tower:+(localStorage.getItem('towerBest')||0)||0}}
function xpOf(S){const parts=[['⚔️ Brawl',Math.min(2500,S.brN*6+S.brW*4)],['🧩 วอร์ดวน',S.wRuns*25+S.wWins*200+S.wBest*4],['🏃 เวรวุ่น',S.rSt*45+Math.min(600,Math.floor(S.rBest/20))],['🎖️ ผู้บังคับหมู่',S.cSt*45+S.sk*40],['📜 Kardia',S.ch*450+S.codex*40+S.kdLv*15],['🗳️ โพยรายวัน',S.days*40+S.streak*25],['🏅 เหรียญตรา',S.achN*35],['🔓 ตัวลับ',S.sec*12],['🗂️ แฟ้มลับ',S.argN*60],['🏗️ Tower',Math.min(800,S.tower*10)],['🟩 49-dle',S.dW*30+S.dB*20],['🎟️ ซีซันพาส',window.COS?COS.pxp():0]];return {parts,xp:parts.reduce((a,b)=>a+b[1],0)}}
const need=L=>Math.round(40*Math.pow(L-1,1.55));
function lvOf(xp){let L=1;while(L<49&&xp>=need(L+1))L++;return L}
function radar(S){const c=v=>Math.max(1,Math.min(5,1+v));return [c(Math.log2(1+S.days*2+S.codex*2+S.ch*3)/1.3),c(Math.log2(1+S.brN+S.brW)/1.9),c(Math.log2(1+S.cSt*2+S.sk*3)/1.2),c(Math.log2(1+S.achN+S.sec)/1.4),c(Math.log2(1+S.rSt*2+S.wRuns+S.wWins*4)/1.3)]}
const BADGES=[['br1','⚔️','ดู Brawl ครั้งแรก',S=>S.brN>=1],['br100','🗳️','ดู Brawl 100 แมตช์',S=>S.brN>=100],['bw49','🏆','ชนะ Brawl 49 ครั้ง',S=>S.brW>=49],
 ['w1','🧩','วอร์ดวน: ลงรันแรก',S=>S.wRuns>=1],['w2','🎓','วอร์ดวน: จบทั้ง 3 ชั้น',S=>S.wWins>=1],['w5','🏫','วอร์ดวน: ชนะ 5 รัน',S=>S.wWins>=5],
 ['r1','🏃','เวรวุ่น: ผ่านกะแรก',S=>S.rSt>=1],['r15','🩺','เวรวุ่น: 15 ดาว',S=>S.rSt>=15],['r30','🚑','เวรวุ่น: 30 ดาวเต็ม',S=>S.rSt>=30],
 ['c1','🎖️','ผู้บังคับหมู่: ภารกิจแรก',S=>S.cSt>=1],['c18','🪖','ผู้บังคับหมู่: ยศสิบเอก',S=>S.cSt>=18],['c30','⭐','ผู้บังคับหมู่: ร้อยตรี',S=>S.cSt>=30],
 ['k1','📜','Kardia: จบบทที่ 1',S=>S.ch>=1],['k2','⚓','Kardia: จบบทที่ 2',S=>S.ch>=2],['k3','🏛️','Kardia: จบบทที่ 3',S=>S.ch>=3],['kc','📖','Codex 6 หน้า',S=>S.codex>=6],
 ['d1','🗳️','โพยรายวันวันแรก',S=>S.days>=1],['d7','🔥','โพยรายวันครบ 7 วัน',S=>S.days>=7],['ds','📅','streak 14 วัน',S=>S.streak>=14],
 ['a10','🏅','เหรียญตรา 10 อัน',S=>S.achN>=10],['s5','🔓','พบตัวลับ 5 ตัว',S=>S.sec>=5],['g1','🩸','พบหมึกแรก',S=>S.argN>=1],['g7','👁️','Witness',S=>S.argN>=7],['dl1','🟩','49-dle: ทายถูกครั้งแรก',S=>S.dW>=1],['dl7','🔥','49-dle: สตรีค 7 วัน',S=>S.dB>=7],['lv49','💯','เลเวล 49',S=>lvOf(xpOf(S).xp)>=49]];
/* ---- ARG ---- */
const ARGW=['WHO','FOLDED','TALLY?','LOOK','AT','YOUR','HANDS.'];
const ARGH=['บันทึกการเปลี่ยนแปลง มีตัวเลขหนึ่งตัวเปื้อนหมึก','เวรดึก มีคนไข้ที่ไม่มีใครถามชื่อ','ผู้บังคับที่ไร้ที่ติ จะเห็นปากกาบนสนามสุดท้าย','สี่สิบเก้าชัยชนะ','มองภาพบนผนังประภาคารอีกครั้ง ผ่านเลนส์','ตีสาม ชื่อของเกมจะเพี้ยน แตะมันก่อนมันหาย','กล่องข้าวที่มีคนลืมไว้ในโรงเรียนเก่า'];
/* ---- UI ---- */
function css(){if(document.getElementById('pfCss'))return;const st=document.createElement('style');st.id='pfCss';st.textContent=`
#pf{position:fixed;inset:0;z-index:9600;background:rgba(18,16,30,.55);display:flex;align-items:flex-end;justify-content:center}
#pf .pf-s{width:100%;max-width:500px;max-height:92vh;overflow:auto;background:#f6f3ec;border-radius:22px 22px 0 0;padding:14px 14px 26px;color:#221d16}
#pf .pf-card{display:flex;gap:12px;align-items:center;background:#22324a;color:#f6f3ec;border-radius:16px;padding:12px;position:relative;overflow:hidden}
#pf .pf-card.wit{box-shadow:inset 0 0 0 3px #9b1c1c}
#pf .pf-av{width:78px;aspect-ratio:4/5;border-radius:10px;object-fit:cover;object-position:50% 15%;border:2px solid #FAC775;background:#334}
#pf .pf-lv{font-size:30px;font-weight:800;line-height:1}#pf .pf-t{font-size:13px;color:#FAC775}
#pf .pf-xp{height:8px;border-radius:4px;background:rgba(255,255,255,.18);margin-top:6px;overflow:hidden}#pf .pf-xp i{display:block;height:100%;background:#FAC775}
#pf h4{margin:14px 0 6px;font-size:13.5px}
#pf .pf-row{display:flex;justify-content:space-between;font-size:12.5px;padding:4px 0;border-bottom:1px dashed #ddd5c4}
#pf .pf-bd{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
#pf .pf-bd div{background:#fff;border-radius:10px;padding:6px 4px;text-align:center;font-size:10.5px;border:1px solid #e5dccb}
#pf .pf-bd div.off{opacity:.35;filter:grayscale(1)}#pf .pf-bd b{display:block;font-size:20px}
#pf .pf-btn{display:block;width:100%;padding:11px;margin:8px 0 0;border-radius:12px;border:1px solid #cfc4ad;background:#fff;font:inherit;font-size:14px}
#pf .pf-btn.pri{background:#22324a;color:#f6f3ec;border-color:#22324a}
#pf .pf-arg{background:#efe6d2;border-radius:14px;padding:10px;border:1px solid #d8c9a8}
#pf .pf-ink{display:flex;gap:8px;align-items:flex-start;font-size:12px;padding:5px 0;border-bottom:1px dotted #cdbb95}
#pf .pf-ink b{min-width:74px;font-family:Georgia,serif;letter-spacing:.06em;color:#9b1c1c}
#pf .pf-ink b.no{color:#a89a7c}
#pf .pf-pick{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;max-height:260px;overflow:auto}
#pf .pf-pick button{padding:2px;border-radius:8px;border:2px solid transparent;background:#fff}
#pf .pf-pick button.on{border-color:#22324a}#pf .pf-pick img{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 15%;border-radius:6px;display:block}
`;document.head.appendChild(st)}
function prof(){return J('profile',{})}
function setProf(p){try{localStorage.setItem('profile',JSON.stringify(p))}catch(e){}}
function avatar(p){const pool=PEOPLE.filter(x=>!x.npc&&x.img);return pool.find(x=>x.name===p.av)||pool[0]}
function open(view){css();document.querySelectorAll('#pf').forEach(x=>x.remove());const o=document.createElement('div');o.id='pf';document.body.appendChild(o);o.onclick=e=>{if(e.target===o)o.remove()};
 const S=stats(),X=xpOf(S),L=lvOf(X.xp),p=prof(),av=avatar(p),rd=radar(S),wit=S.argN>=7;
 const titles=TITLES.filter(t=>L>=t[0]).map(t=>t[1]).concat(wit?['👁️ Witness']:[]).concat(window.COS?COS.titles():[]),title=titles.includes(p.title)?p.title:titles[titles.length-1];
 const cur=need(L),nxt=L>=49?cur:need(L+1),pct=L>=49?100:Math.round((X.xp-cur)/(nxt-cur)*100);
 const pts=rd.map((v,i)=>{const a=-Math.PI/2+i*2*Math.PI/5,r=v/5*62;return [80+Math.cos(a)*r,78+Math.sin(a)*r]});
 const ax=[0,1,2,3,4].map(i=>{const a=-Math.PI/2+i*2*Math.PI/5;return [80+Math.cos(a)*62,78+Math.sin(a)*62,80+Math.cos(a)*76,78+Math.sin(a)*76]});
 const svg=`<svg viewBox="-24 -4 208 168" width="180" height="146" aria-label="ค่าพลัง">${[1,2,3,4,5].map(k=>`<polygon points="${[0,1,2,3,4].map(i=>{const a=-Math.PI/2+i*2*Math.PI/5;return (80+Math.cos(a)*k/5*62)+','+(78+Math.sin(a)*k/5*62)}).join(' ')}" fill="none" stroke="#d8cdb6" stroke-width=".7"/>`).join('')}<polygon points="${pts.map(q=>q.join(',')).join(' ')}" fill="rgba(34,50,74,.35)" stroke="#22324a" stroke-width="1.5"/>${ax.map((q,i)=>`<text x="${q[2]}" y="${q[3]+3}" font-size="8.5" text-anchor="middle" fill="#5c5140">${SN[i].slice(0,4)} ${rd[i].toFixed(1)}</text>`).join('')}</svg>`;
 const arg=J('arg',{});
 if(view==='pick'){let q='';const draw=()=>{const L2=PEOPLE.filter(x=>!x.npc&&x.img&&(!q||x.name.includes(q)));o.innerHTML=`<div class="pf-s"><b>เลือกรูปบัตร</b><input id="pfQ" placeholder="🔍 ค้นหาชื่อ" value="${esc(q)}" style="width:100%;box-sizing:border-box;margin:8px 0;padding:9px 12px;border-radius:10px;border:1px solid #cfc4ad;font:inherit"><div class="pf-pick">${L2.map(x=>`<button data-n="${esc(x.name)}" class="${x.name===av.name?'on':''}"><img src="${esc(x.img)}" loading="lazy" alt="${esc(x.name)}"></button>`).join('')}</div><button class="pf-btn" id="pfB">← กลับ</button></div>`;
  const i=o.querySelector('#pfQ');i.oninput=()=>{q=i.value.trim();draw();const j=document.getElementById('pfQ');j.focus();j.setSelectionRange(q.length,q.length)};o.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const pp=prof();pp.av=b.dataset.n;setProf(pp);open()});o.querySelector('#pfB').onclick=()=>open()};draw();return}
 o.innerHTML=`<div class="pf-s"><div style="display:flex;align-items:center;margin-bottom:10px"><b style="font-size:16px">🪪 บัตร นพท. 49</b><button class="pf-x" id="pfX" style="margin-left:auto;border:1px solid #cfc4ad;background:#fff;border-radius:10px;padding:5px 10px;font:inherit">✕</button></div>
  <div class="pf-card${wit?' wit':''}"><button id="pfAv" style="border:0;background:none;padding:0" aria-label="เปลี่ยนรูปบัตร"><img class="pf-av" src="${esc(av.img)}" alt=""></button><div style="flex:1"><div class="pf-lv">Lv ${L}</div><div class="pf-t">${esc(title)}</div><div style="font-size:11.5px;opacity:.8;margin-top:2px">${esc(av.name)}</div><div class="pf-xp"><i style="width:${pct}%"></i></div><div style="font-size:11px;opacity:.75;margin-top:3px">${X.xp.toLocaleString()} XP${L<49?` · อีก ${(nxt-X.xp).toLocaleString()} ถึง Lv ${L+1}`:' · MAX'}</div></div></div>
  ${titles.length>1?`<select id="pfT" style="width:100%;margin-top:8px;padding:8px;border-radius:10px;border:1px solid #cfc4ad;font:inherit">${titles.map(t=>`<option ${t===title?'selected':''}>${esc(t)}</option>`).join('')}</select>`:''}
  <div style="display:flex;gap:10px;align-items:center;margin-top:8px"><div>${svg}</div><div style="flex:1;font-size:12px;color:#5c5140">ค่าพลังของคุณเอง คิดจากวิธีเล่น<br>📖 Academic ← ทบทวน, Codex, Kardia<br>💪 Muscle ← Brawl<br>🎖️ Military ← ผู้บังคับหมู่<br>💬 Social ← เหรียญตรา, ตัวลับ<br>🛠️ Workskill ← เวรวุ่น, วอร์ดวน</div></div>
  <h4>XP จากแต่ละโหมด</h4>${X.parts.map(([n,v])=>`<div class="pf-row"><span>${n}</span><b>${v.toLocaleString()}</b></div>`).join('')}
  <h4>เหรียญบัตร (${BADGES.filter(b=>b[3](S)).length}/${BADGES.length})</h4><div class="pf-bd">${BADGES.map(b=>`<div class="${b[3](S)?'':'off'}"><b>${b[1]}</b>${esc(b[2])}</div>`).join('')}</div>
  <h4>🗂️ แฟ้มลับ ${S.argN}/7</h4><div class="pf-arg">${S.argN===0?'<p style="font-size:12px;margin:0 0 6px;color:#6b5d40">มีหมึกแดง 7 หยดซ่อนอยู่ทั่วPCM Game · ใครเจอครบจะรู้อะไรบางอย่าง</p>':''}${ARGW.map((w,i)=>`<div class="pf-ink"><b class="${arg[i+1]?'':'no'}">${arg[i+1]?w:'▮'.repeat(w.length)}</b><span>${arg[i+1]?'✓':esc(ARGH[i])}</span></div>`).join('')}${wit?'<p style="font-family:Georgia,serif;font-size:14px;margin:8px 0 0;color:#9b1c1c;text-align:center">WHO FOLDED TALLY? LOOK AT YOUR HANDS.</p><p style="font-size:11.5px;text-align:center;margin:4px 0 0;color:#6b5d40">ได้รับฉายา 👁️ Witness และกรอบหมึกแดง</p>':''}</div>
  <button class="pf-btn pri" id="pfS">📸 แชร์บัตรเป็นรูป</button><p style="font-size:11px;color:#8a7d62;margin:8px 0 0;text-align:center">ข้อมูลทั้งหมดเก็บในเครื่องนี้เท่านั้น ไม่ได้ส่งไปที่ไหน</p></div>`;
 o.querySelector('#pfX').onclick=()=>o.remove();o.querySelector('#pfAv').onclick=()=>open('pick');const ts=o.querySelector('#pfT');if(ts)ts.onchange=()=>{const pp=prof();pp.title=ts.value;setProf(pp);open()};
 o.querySelector('#pfS').onclick=()=>share({L,title,av,X,rd,wit,S})}
async function share(d){const W=600,H=820,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 g.fillStyle='#22324a';g.fillRect(0,0,W,H);if(d.wit){g.strokeStyle='#9b1c1c';g.lineWidth=14;g.strokeRect(7,7,W-14,H-14)}g.fillStyle='#FAC775';g.font='600 26px sans-serif';g.textAlign='center';g.fillText('บัตร นพท. 49 · PCM Game',W/2,58);
 await new Promise(res=>{const im=new Image();im.onload=()=>{const w=260,h=325,x=(W-w)/2,y=86;g.save();g.beginPath();g.roundRect?g.roundRect(x,y,w,h,18):g.rect(x,y,w,h);g.clip();const sc=Math.max(w/im.width,h/im.height),iw=im.width*sc,ih=im.height*sc;g.drawImage(im,x+(w-iw)/2,y+(h-ih)*.15,iw,ih);g.restore();g.strokeStyle='#FAC775';g.lineWidth=4;g.strokeRect(x,y,w,h);res()};im.onerror=res;im.src=d.av.img});
 g.fillStyle='#f6f3ec';g.font='800 64px sans-serif';g.fillText('Lv '+d.L,W/2,488);g.fillStyle='#FAC775';g.font='600 28px sans-serif';g.fillText(d.title,W/2,530);g.fillStyle='rgba(246,243,236,.8)';g.font='22px sans-serif';g.fillText(d.av.name,W/2,566);
 const cx=W/2,cy=690,R=88;g.strokeStyle='rgba(246,243,236,.25)';g.lineWidth=1;for(let k=1;k<=5;k++){g.beginPath();for(let i=0;i<5;i++){const a=-Math.PI/2+i*2*Math.PI/5;g[i?'lineTo':'moveTo'](cx+Math.cos(a)*R*k/5,cy+Math.sin(a)*R*k/5)}g.closePath();g.stroke()}
 g.fillStyle='rgba(250,199,117,.45)';g.strokeStyle='#FAC775';g.lineWidth=3;g.beginPath();d.rd.forEach((v,i)=>{const a=-Math.PI/2+i*2*Math.PI/5;g[i?'lineTo':'moveTo'](cx+Math.cos(a)*R*v/5,cy+Math.sin(a)*R*v/5)});g.closePath();g.fill();g.stroke();
 g.fillStyle='#f6f3ec';g.font='17px sans-serif';d.rd.forEach((v,i)=>{const a=-Math.PI/2+i*2*Math.PI/5;g.fillText(SN[i],cx+Math.cos(a)*(R+34),cy+Math.sin(a)*(R+26)+6)});
 g.fillStyle='rgba(246,243,236,.6)';g.font='16px sans-serif';g.fillText(d.X.xp.toLocaleString()+' XP',W/2,H-22);
 c.toBlob(async b=>{if(!b)return;const file=new File([b],'game49-card.png',{type:'image/png'});try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'บัตร นพท. 49'});return}}catch(e){}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='game49-card.png';document.body.appendChild(a);a.click();a.remove()},'image/png')}
window.profOpen=()=>open();window.PROF_DBG={stats,xpOf,lvOf};
/* the same card in numbers, for other screens (frontend/pcm_career.js). Reading changes nothing; title() is what the select on the card does */
window.PROF={read(){const S=stats(),X=xpOf(S),L=lvOf(X.xp),p=prof(),wit=S.argN>=7,titles=TITLES.filter(t=>L>=t[0]).map(t=>t[1]).concat(wit?['👁️ Witness']:[]).concat(window.COS?COS.titles():[]),cur=need(L),nxt=L>=49?cur:need(L+1);return{L,max:49,xp:X.xp,from:cur,to:nxt,pct:L>=49?100:Math.round((X.xp-cur)/(nxt-cur)*100),title:titles.includes(p.title)?p.title:titles[titles.length-1],titles,next:TITLES.find(t=>t[0]>L)||null,parts:X.parts,badges:BADGES.map(b=>({ic:b[1],n:b[2],ok:!!b[3](S)}))}},title(t){const p=prof();p.title=t;setProf(p)}};
})();
