/* PCM frontend · intel layer — the "intelligence division" presentation of the HQ.
   Presentation only; every value comes from existing read-only sources (PCM.svc profile, PCM.engines summaries, g49_q6 save).
   Nothing here is invented gameplay data: redaction bars are drawn over *incomplete* Q6 missions, never over story text.
   Animation is limited to one 1 Hz clock and one slow image cross-fade, both stopped when hidden / reduced-motion / Performance Mode. */
(function(){'use strict';
const PCM=window.PCM,S=PCM&&PCM.svc;if(!S)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const FEEDS=['img/menu/b_ops.jpg','img/menu/map_night.png','img/menu/b_brawl.jpg','img/menu/op_sd.jpg','img/menu/b_cmd.jpg'];
const LABEL=['HQ-ANNEX','PERIMETER N','ARENA 49','BREACH LANE','COMMAND'];
let tm=null,fd=null,idx=0,root=null;

const q6=()=>{const d=S.J('g49_q6',{}),m=(d.progress&&d.progress.missions)||{},out=[];for(let i=1;i<=15;i++){const k='m'+(i<10?'0':'')+i;out.push(!!(m[k]&&m[k].done))}return out};
const stamp=()=>{const d=new Date(Date.now()+7*36e5),p=n=>String(n).padStart(2,'0');return d.getUTCFullYear()+'-'+p(d.getUTCMonth()+1)+'-'+p(d.getUTCDate())+' '+p(d.getUTCHours())+':'+p(d.getUTCMinutes())+':'+p(d.getUTCSeconds())};

function css(){if(document.getElementById('pcmIntelCss'))return;const s=document.createElement('style');s.id='pcmIntelCss';s.textContent=`
.hq-intel{z-index:2;position:absolute;right:max(24px,4.5vw);top:calc(84px + env(safe-area-inset-top));width:min(400px,32vw);display:none;flex-direction:column;gap:10px;pointer-events:none}
@media (min-width:1000px) and (min-height:680px) and (min-aspect-ratio:11/10){.hq-intel{display:flex}}
.hq-mon{position:relative;aspect-ratio:16/9;border:1px solid var(--line);background:#050607 center/cover;overflow:hidden}
.hq-mon .f{position:absolute;inset:0;background:center/cover;filter:grayscale(.85) contrast(1.05) brightness(.55) sepia(.25);opacity:0;transition:opacity 1.4s}.hq-mon .f.on{opacity:1}
.hq-mon::after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(0deg,#0000 0 2px,#0000003d 2px 3px);pointer-events:none}
.hq-mon .t{position:absolute;left:8px;right:8px;display:flex;justify-content:space-between;font:500 10px "Oswald",monospace;letter-spacing:.16em;color:#d7dccf;text-shadow:0 1px 2px #000;z-index:1}.hq-mon .t.a{top:6px}.hq-mon .t.b{bottom:6px;color:#aab2a4}
.hq-mon .rec{display:inline-block;width:7px;height:7px;border-radius:50%;background:#c0584d;margin-right:6px;vertical-align:middle}body:not(.perf) .hq-mon .rec{animation:hqRec 2s steps(2) infinite}@keyframes hqRec{50%{opacity:.15}}
.hq-case{background:#07080ccc;border:1px solid var(--line);border-top:3px solid var(--ac);padding:10px 14px 12px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.hq-case header{display:flex;justify-content:space-between;font:600 10.5px "Oswald";letter-spacing:.24em;color:var(--ac);margin-bottom:8px}.hq-case header em{font-style:normal;color:#c0584d;border:1px solid #c0584d88;padding:0 6px;letter-spacing:.2em}
.hq-case dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:5px 14px;font-size:12px}.hq-case dt{color:var(--mut);font:500 10.5px "Oswald";letter-spacing:.16em;padding-top:1px}.hq-case dd{margin:0;color:#e3e7ea;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hq-q6{display:grid;grid-template-columns:repeat(15,1fr);gap:2px;margin:9px 0 2px}.hq-q6 i{height:9px;background:var(--ac)}.hq-q6 i.x{background:#000;box-shadow:inset 0 0 0 1px #ffffff1c}
.hq-q6c{font-size:10.5px;color:var(--mut);display:flex;justify-content:space-between}
@media (prefers-reduced-motion:reduce){.hq-mon .f{transition:none}.hq-mon .rec{animation:none!important}}
`;document.head.appendChild(s)}

function caseHTML(){const p=S.profile(),m=q6(),n=m.filter(Boolean).length,last=S.LS('pcmLast'),e=last&&PCM.engines&&PCM.engines.get(last);
 const rows=[['SEASON',p.season?esc(p.season):'—'],['OPS RANK',p.ops?esc(p.ops.rank)+' · '+p.ops.pct+'%':'—'],['LAST DEPLOY',e?esc(e.displayName):'—'],['BUILD',S.safe(()=>'v'+PN_LIST[0].v,'—')]];
 return `<header><span>CASE FILE · PCM-49</span><em>RESTRICTED</em></header><dl>${rows.map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl>
 <div class="hq-q6" role="img" aria-label="Q6 file ${n} of 15 missions complete">${m.map(d=>`<i class="${d?'':'x'}"></i>`).join('')}</div><div class="hq-q6c"><span>Q6 FILE</span><span>${n}/15 ${n<15?'· REDACTED':''}</span></div>`}

function monHTML(){return `<div class="f on" style="background-image:url('${FEEDS[0]}')"></div><div class="f"></div><div class="t a"><span><i class="rec"></i>CAM 01</span><span class="mlb">${LABEL[0]}</span></div><div class="t b"><span class="ts">${stamp()}</span><span>PCM-NET</span></div>`}

const motion=()=>!S.gfx.reduced();
function start(){stop();if(!root)return;const ts=root.querySelector('.ts');if(!motion()){return}
 tm=setInterval(()=>{if(!document.body.contains(root)||document.hidden)return;if(ts)ts.textContent=stamp()},1000);
 fd=setInterval(()=>{if(!document.body.contains(root)||document.hidden)return;const f=root.querySelectorAll('.hq-mon .f');if(f.length<2)return;idx=(idx+1)%FEEDS.length;
  const nxt=[...f].find(x=>!x.classList.contains('on'));nxt.style.backgroundImage=`url('${FEEDS[idx]}')`;requestAnimationFrame(()=>{f.forEach(x=>x.classList.toggle('on',x===nxt));const c=root.querySelector('.hq-mon .t.a');if(c){c.firstChild.lastChild.nodeValue='CAM 0'+(idx+1);c.querySelector('.mlb').textContent=LABEL[idx]}})},9000)}
function stop(){clearInterval(tm);clearInterval(fd);tm=fd=null}

/* mount(container) -> element; unmount() stops timers. Rendering is skipped for narrow/portrait via CSS (display:none), timers are then idle-cheap. */
function mount(parent){css();unmount();root=document.createElement('aside');root.className='hq-intel hq-ui';root.setAttribute('aria-label','Intelligence');
 root.innerHTML=`<div class="hq-mon" role="img" aria-label="Monitor feed (decorative)">${monHTML()}</div><div class="hq-case">${caseHTML()}</div>`;parent.appendChild(root);start();return root}
function refresh(){if(!root)return;const c=root.querySelector('.hq-case');if(c)c.innerHTML=caseHTML()}
function unmount(){stop();if(root){root.remove();root=null}}
PCM.intel={mount,unmount,refresh,_q6:q6};
})();
