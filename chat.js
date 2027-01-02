/* PCM Game · world chat widget + name picker (needs g49net.js) */
import ready from "./g49net.js";
import {wake} from "./online/rest.js";
const css=`
#g49chatBtn{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:9000;width:52px;height:52px;border-radius:50%;border:0;background:#ffd75e;color:#1a1206;font-size:24px;box-shadow:0 4px 14px rgba(0,0,0,.35);cursor:pointer}
#g49chatBtn i{position:absolute;top:-2px;right:-2px;min-width:18px;height:18px;border-radius:9px;background:#ef4444;color:#fff;font:700 11px/18px system-ui;font-style:normal;padding:0 4px;display:none}
#g49chat{position:fixed;right:12px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:9001;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100vh - 110px));background:#151022;color:#f2ecff;border:1px solid #3a2f5c;border-radius:16px;box-shadow:0 10px 40px rgba(0,0,0,.5);display:none;flex-direction:column;font:14px/1.45 system-ui,"Noto Sans Thai",sans-serif;overflow:hidden}
#g49chat.on{display:flex}
#g49chat header{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid #2a2140;background:#1c1530}
#g49chat header b{flex:1;font-size:15px}#g49chat header small{color:#8f84b5;font-size:11px}
#g49chat header button{border:0;background:none;color:#b9aede;font-size:18px;cursor:pointer}
#g49log{flex:1;overflow-y:auto;padding:8px 10px;display:flex;flex-direction:column;gap:8px}
.g49m{display:flex;gap:8px;align-items:flex-start}.g49m img,.g49m .av{width:30px;height:30px;border-radius:50%;object-fit:cover;flex:none;background:#2a2140;display:flex;align-items:center;justify-content:center;font-size:15px}
.g49m .bd{min-width:0;flex:1}.g49m .nm{font-size:12px;color:#ffd75e;font-weight:700}.g49m .nm span{color:#7d719f;font-weight:400;margin-left:6px}
.g49m .tx{word-wrap:break-word;white-space:pre-wrap}.g49m.mine .nm{color:#41e8ff}
.g49m .x{border:0;background:none;color:#7d719f;cursor:pointer;font-size:12px;padding:0 2px}
#g49form{display:flex;gap:6px;padding:8px;border-top:1px solid #2a2140;background:#1c1530}
#g49form input{flex:1;min-width:0;border:1px solid #3a2f5c;background:#0d0a17;color:#f2ecff;border-radius:10px;padding:9px 10px;font:inherit}
#g49form button{border:0;border-radius:10px;background:#ffd75e;color:#1a1206;font-weight:800;padding:0 14px;font:inherit;font-weight:800;cursor:pointer}
#g49who{padding:5px 12px;font-size:12px;color:#8f84b5;border-top:1px solid #2a2140;background:#1c1530;display:flex;gap:6px;align-items:center}
#g49who button{border:0;background:none;color:#ffd75e;font:inherit;font-size:12px;cursor:pointer;text-decoration:underline}
#g49pick{position:fixed;inset:0;z-index:9100;background:rgba(8,6,15,.9);display:none;align-items:center;justify-content:center;font:14px system-ui,"Noto Sans Thai",sans-serif;color:#f2ecff}
#g49pick.on{display:flex}#g49pick .bx{width:min(440px,94vw);max-height:86vh;background:#151022;border:1px solid #3a2f5c;border-radius:16px;display:flex;flex-direction:column;overflow:hidden}
#g49pick h3{margin:0;padding:14px 14px 4px;font-size:16px}#g49pick p{margin:0 14px 8px;color:#8f84b5;font-size:12px}
#g49pick input{margin:0 14px 8px;border:1px solid #3a2f5c;background:#0d0a17;color:#f2ecff;border-radius:10px;padding:9px 10px;font:inherit}
#g49pick .ls{overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:6px;padding:4px 14px 14px}
#g49pick .ls button{border:1px solid #3a2f5c;background:#1c1530;color:#f2ecff;border-radius:10px;padding:6px 4px;font:inherit;font-size:11px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px}
#g49pick .ls img{width:44px;height:44px;border-radius:50%;object-fit:cover}
#g49pick .ft{display:flex;gap:8px;padding:10px 14px;border-top:1px solid #2a2140}#g49pick .ft button{flex:1;border:1px solid #3a2f5c;background:#1c1530;color:#f2ecff;border-radius:10px;padding:9px;font:inherit;cursor:pointer}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ago=t=>{const s=Math.max(1,(Date.now()-t)/1000|0);return s<60?s+"s":s<3600?(s/60|0)+"m":s<86400?(s/3600|0)+"h":(s/86400|0)+"d"};
const IMGBASE=(document.querySelector('meta[name="g49img"]')||{}).content||"img/t/";
/* ---------- name picker (shared with the tree page) ---------- */
const pk=document.createElement("div");pk.id="g49pick";pk.innerHTML=`<div class="bx"><h3>คุณคือใคร?</h3><p>เลือกชื่อครั้งเดียว เครื่องนี้จะจำไว้ · โพสต์แบบไม่ระบุชื่อก็ได้</p><input type="search" placeholder="ค้นหาชื่อ…"><div class="ls"></div><div class="ft"><button data-a="anon">🎭 ไม่ระบุชื่อ</button><button data-a="x">ยกเลิก</button></div></div>`;document.body.appendChild(pk);
let pickRes=null;
export function pickName(api){return new Promise(res=>{pickRes=res;const ls=pk.querySelector(".ls"),q=pk.querySelector("input");
 const draw=()=>{const v=q.value.trim();ls.innerHTML=api.roster.filter(([n])=>!v||n.includes(v)).map(([n,i])=>`<button data-n="${esc(n)}"><img src="${IMGBASE+i}" alt="" loading="lazy">${esc(n.split(" ")[0])}</button>`).join("");};
 q.value="";q.oninput=draw;draw();pk.classList.add("on");
 ls.onclick=e=>{const b=e.target.closest("button");if(!b)return;const v={name:b.dataset.n,anon:false};api.me.set(v);pk.classList.remove("on");res(v)};
 pk.querySelector('[data-a="anon"]').onclick=()=>{const v={name:"",anon:true};api.me.set(v);pk.classList.remove("on");res(v)};
 pk.querySelector('[data-a="x"]').onclick=()=>{pk.classList.remove("on");res(null)};});}
window.G49PICK=pickName;
/* ---------- chat ---------- */
const btn=document.createElement("button");btn.id="g49chatBtn";btn.type="button";btn.setAttribute("aria-label","เปิดแชทโลก");btn.innerHTML="💬<i></i>";document.body.appendChild(btn);
const box=document.createElement("div");box.id="g49chat";box.setAttribute("role","dialog");box.setAttribute("aria-label","แชทโลก");
box.innerHTML=`<header><b>💬 แชทโลก · PCM Game</b><small id="g49st">กำลังเชื่อมต่อ…</small><button type="button" aria-label="ปิด">✕</button></header><div id="g49log"></div><div id="g49who"></div><form id="g49form"><input maxlength="200" placeholder="พิมพ์ข้อความ…" aria-label="ข้อความ"><button>ส่ง</button></form>`;
document.body.appendChild(box);
const log=box.querySelector("#g49log"),stat=box.querySelector("#g49st"),inp=box.querySelector("input"),who=box.querySelector("#g49who");
let open=false,seen=+localStorage.getItem("g49chatSeen")||0,msgs=[],gifters=new Set();
const hidden=new Set(JSON.parse(localStorage.getItem("g49hide")||"[]"));
btn.addEventListener('pointerdown',wake);btn.onclick=()=>{wake();open=!open;box.classList.toggle("on",open);if(open){seen=Date.now();localStorage.setItem("g49chatSeen",seen);badge();log.scrollTop=1e9;inp.focus();}};
box.querySelector("header button").onclick=()=>btn.onclick();
function badge(){const n=msgs.filter(m=>m.at>seen&&!hidden.has(m.id)).length;const i=btn.querySelector("i");i.style.display=n&&!open?"block":"none";i.textContent=n>99?"99+":n;}
ready.then(api=>{
 if(api.offline){stat.textContent="ออฟไลน์";log.innerHTML=`<p style="color:#8f84b5;font-size:13px">เชื่อมต่อแชทไม่ได้ในหน้านี้ ลองเปิดเวอร์ชัน GitHub</p>`;box.querySelector("#g49form").style.display="none";return;}
 stat.textContent=(api.mode==="mock"?"โหมดทดสอบ":"ออนไลน์")+" · ล้างแชททุกวัน 00:00";
 const drawWho=()=>{const v=api.me.get();who.innerHTML=v?`ส่งในชื่อ <b>${v.anon?"🎭 ไม่ระบุชื่อ":esc(v.name)}</b> <button type="button">เปลี่ยน</button>`:`ยังไม่ได้เลือกชื่อ <button type="button">เลือกชื่อ</button>`;who.querySelector("button").onclick=()=>pickName(api).then(drawWho);};drawWho();
 const draw=()=>{const near=log.scrollHeight-log.scrollTop-log.clientHeight<60;log.innerHTML=msgs.filter(m=>!hidden.has(m.id)).map(m=>{const im=!m.anon&&api.img[m.name];
  return`<div class="g49m${m.uid===api.uid?" mine":""}">${im?`<img src="${IMGBASE+im}" alt="">`:`<div class="av">${m.anon?"🎭":"👤"}</div>`}<div class="bd"><div class="nm">${m.anon?"ไม่ระบุชื่อ":esc(m.name.split(" ")[0])}${gifters.has(m.uid)?" 🎄":""}<span>${ago(m.at)}</span> <button class="x" data-h="${m.id}" title="ซ่อนสำหรับฉัน">ซ่อน</button>${api.admin?` <button class="x" data-d="${m.id}">ลบ</button>`:""}</div><div class="tx">${esc(m.msg)}</div></div></div>`}).join("")||`<p style="color:#8f84b5;font-size:13px">ยังไม่มีข้อความ ทักทายเป็นคนแรกเลย 👋</p>`;
  if(near)log.scrollTop=1e9;badge();};
 log.onclick=e=>{const h=e.target.dataset.h,d=e.target.dataset.d;if(h){hidden.add(h);localStorage.setItem("g49hide",JSON.stringify([...hidden]));draw();}if(d&&confirm("ลบข้อความนี้?"))api.del("chat",d);};
 api.watchChat(a=>{msgs=a;draw();});api.watchGifts(a=>{gifters=new Set(a.map(g=>g.uid));draw();});
 box.querySelector("#g49form").onsubmit=async e=>{e.preventDefault();let v=api.me.get();if(!v){v=await pickName(api);drawWho();if(!v)return;}
  const t=inp.value;if(!t.trim())return;try{await api.postChat({msg:t,name:v.name,anon:v.anon});inp.value="";}catch(err){stat.textContent="⚠ "+err.message;setTimeout(()=>stat.textContent=(api.mode==="mock"?"โหมดทดสอบ":"ออนไลน์")+" · ล้างแชททุกวัน 00:00",3000);}};
 setInterval(()=>{if(open)draw()},30000);
});
