/* dz_term.js — the dossier as a personnel database terminal. Loads after dossier.js, dz_folder2.js and dz_extra.js.
   It writes no text about anybody: every page, gate, chart and link stays the element those files made. This file gives them another
   frame (index on top, identity on the left, document in the middle, access on the right) and another surface.
   Also here: the notice bars of the character page move into the main menu; the same elements, with their own buttons. */
(function(){'use strict';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const G=n=>{try{return(0,eval)(n)}catch(e){}};
const EN={id:'IDENTITY',bio:'BIOGRAPHY',eval:'ASSESSMENT',kit:'EQUIPMENT',field:'FIELD RECORDS',forms:'VARIANTS',case:'UNRESOLVED CASE',net:'ASSOCIATES',psy:'OBSERVER FILE'},TAG={CASE:'case',NET:'net',OBS:'psy'},ROW={case:'CASE BOARD',net:'ASSOCIATES',psy:'OBSERVER LOG'};
/* which document a page is: by what is on it, not by its heading, which may stand in English */
function kinds(el,arts){const tags=[...el.querySelectorAll('.dz2-tray .dz2-stamp2')].map(x=>TAG[x.textContent.trim()]);let k=0;return arts.map((a,i)=>a.classList.contains('dz2-tray')?'tray':a.querySelector('.dz-h .dz2-bk')?tags[k++]||'case':i===0?'id':i===1?'bio':a.querySelector('.dz-forms')?'forms':a.querySelector('.dz-rec')?'field':a.querySelector('.dz-ld')||a.querySelector('.dzx-ids')?'kit':i===2?'eval':'kit')}
const name=a=>{const s=a.querySelector('.dz-h span');return s?s.textContent.trim():''};
const PLACE=new Map(); /* where each reader was: "person|page" → scroll */
function build(el){
 if(el.dataset.tm||!el.classList.contains('dz2')||!el.querySelector('.dz2-tray'))return false;el.dataset.tm='1';
 const cur=G('cur'),p=(G('view')||[]).find(v=>v.i===cur)||{};
 el.classList.add('dzt');document.body.classList.add('dz-term');
 const arts=[...el.querySelectorAll('.dz-p')],nav=el.querySelector('.dz-tabs'),btns=[...nav.querySelectorAll('button')],fold=el.querySelector('.dz-fold'),stack=el.querySelector('.dz-stack');
 const file=((arts[0].querySelector('.dz-h small')||{}).textContent||'').replace(/\s*·.*$/,'').replace('แฟ้ม ','');
 /* the index: every open document by its whole name */
 const KD=kinds(el,arts);arts.forEach((a,i)=>{a.dataset.kind=KD[i]});
 btns.forEach((b,i)=>{const a=arts[i];if(!a)return;if(b.classList.contains('dz2-intel')){const c=b.querySelector('i');b.innerHTML='<small>INTEL</small><span>เอกสารลับ'+(c?' <i>'+esc(c.textContent)+'</i>':'')+'</span>'}
  else if(EN[KD[i]])b.innerHTML='<small>'+EN[KD[i]]+'</small><span>'+esc(name(a))+'</span>'});
 /* left: who this is. The photograph itself moves here, so whatever happens to it (59, the grader) still happens */
 const L=document.createElement('aside');L.className='t-l';const dl=arts[0].querySelector('.dz-id dl'),row={};
 if(dl)dl.querySelectorAll('dt').forEach(dt=>{if(dt.nextElementSibling)row[dt.textContent.trim()]=dt.nextElementSibling});
 const un=row.CALLSIGN&&row.CALLSIGN.querySelector('.dz-un'),tab=el.querySelector('.dz-tab');
 L.innerHTML='<div class="t-ref"><span>PERSONNEL FILE</span><b>'+esc(file)+'</b></div><div class="t-ph"></div><div class="t-who"><div class="t-cs">'+(tab?tab.innerHTML:'')+'</div><div class="t-nm">'+esc(p.pcm&&p.real?p.real:p.name||'')+'</div>'+(un?'<div class="t-un">'+esc(un.textContent.replace(/[()]/g,''))+'</div>':'')+'</div><dl class="t-dl">'+
  ['รุ่น','สังกัด','สายงาน','ความชำนาญ'].filter(k=>row[k]).map(k=>'<dt>'+k+'</dt><dd>'+row[k].innerHTML+'</dd>').join('')+'</dl>';
 { /* the longest word of the callsign stays on one line beside the badge */ const c=L.querySelector('.t-cs'),n=Math.max(...(c.textContent.trim().split(/\s+/).map(w=>[...w].length)),1);c.style.setProperty('--cs',Math.max(14,Math.min(23,Math.floor(162/(n*.655))))+'px')}
 const ph=arts[0].querySelector('.dz-ph'),sq=arts[0].querySelector('.dz-sqA');if(ph)L.querySelector('.t-ph').appendChild(ph);if(sq)L.querySelector('.t-who').appendChild(sq);
 /* right: what may be read */
 const R=document.createElement('aside');R.className='t-r';const rows=[...el.querySelectorAll('.dz2-tray .dz2-row')],open=rows.filter(r=>r.classList.contains('open')).length;
 R.innerHTML='<h6>CLEARANCE</h6><div class="t-lv"><b>LEVEL '+open+'</b><span>'+rows.map((r,i)=>'<i class="'+(i<open?'on':'')+'"></i>').join('')+'</span></div><h6>เอกสารลับ</h6>'+
  rows.map((r,i)=>{const w=r.querySelector('.dz2-prog i'),ok=r.classList.contains('open'),em=(r.querySelector('em')||{}).textContent||'';return '<button type="button" class="t-doc'+(ok?' ok':'')+'" data-n="'+i+'"><b>'+esc(r.querySelector('b').textContent)+'</b><small>'+esc(r.querySelector('small').textContent)+'</small>'+(ok?'':'<u><i style="width:'+(w?w.style.width:0)+'"></i></u>')+'<em>'+esc(ok?'เปิดอ่านได้':em.replace(/^LOCKED · /,'ล็อก '))+'</em></button>'}).join('')+
  '<button type="button" class="t-code">ใส่รหัสลับ</button>';
 const doc=(el.querySelector('.dz2-docn')||{}).textContent,box=el.querySelector('.dz2-ft .box');
 if(box){const s=box.querySelector('small');R.insertAdjacentHTML('beforeend','<h6>ชีวประวัติ</h6><p class="t-st"><b>'+esc(box.childNodes[0].textContent)+'</b>'+esc(s?s.textContent.replace(' · By R.',''):'')+(doc?'<br>'+esc(doc):'')+'</p>')}
 const md=el.querySelector('.dz2-medals');if(md&&!md.querySelector('.e'))R.insertAdjacentHTML('beforeend','<h6>เหรียญ</h6>'+md.outerHTML);
 R.querySelectorAll('.t-doc').forEach(b=>b.addEventListener('click',()=>rows[+b.dataset.n].click()));
 R.querySelector('.t-code').addEventListener('click',()=>{const b=nav.querySelector('.dz2-intel');b&&b.click();setTimeout(()=>{const i=el.querySelector('.dz2-code input');i&&i.focus()},60)});
 const M=document.createElement('div');M.className='t-m';stack.parentNode.insertBefore(M,stack);M.appendChild(L);M.appendChild(stack);M.appendChild(R);
 /* the five measures of the observer file as a figure, from the same five bars */
 el.querySelectorAll('.dz2-mts').forEach(m=>{const V=[...m.querySelectorAll('.dz2-mt')].map(r=>[r.querySelector('span').textContent,parseFloat(r.querySelector('u i').style.width)||0,r.classList.contains('top')?'top':r.classList.contains('low')?'low':'']);if(V.length!==5)return;
  const P=(i,r)=>{const t=(i*72-90)*Math.PI/180;return [(110+Math.cos(t)*r).toFixed(1),(92+Math.sin(t)*r).toFixed(1)]},ring=r=>'<polygon class="g" points="'+V.map((_,i)=>P(i,r)).join(' ')+'"/>';
  const w=document.createElement('div');w.className='t-rad';w.innerHTML='<svg viewBox="0 0 220 186" role="img" aria-label="'+esc(V.map(v=>v[0]+' '+Math.round(v[1])+'%').join(' · '))+'">'+[17,34,51,68].map(ring).join('')+V.map((_,i)=>'<line class="g" x1="110" y1="92" x2="'+P(i,68)[0]+'" y2="'+P(i,68)[1]+'"/>').join('')+'<polygon class="v" points="'+V.map((v,i)=>P(i,v[1]*.68)).join(' ')+'"/>'+V.map((v,i)=>{const q=P(i,v[1]*.68),l=P(i,81);return '<circle class="'+v[2]+'" cx="'+q[0]+'" cy="'+q[1]+'" r="2.8"/><text x="'+l[0]+'" y="'+(+l[1]+3)+'" text-anchor="'+(i===0?'middle':i<3?'start':'end')+'">'+esc(v[0])+'</text>'}).join('')+'</svg>';
  m.parentNode.insertBefore(w,m);w.appendChild(m)});
 const bar=document.createElement('div');bar.className='t-bar';bar.innerHTML='<b>PCM ARCHIVE</b><span>FILE '+esc(file)+'</span><span class="t-pg"></span>';fold.insertBefore(bar,fold.firstChild);
 const acts=el.querySelector('.dz-acts');if(acts)fold.appendChild(acts);
 /* the place in each document is kept, also after looking at somebody else */
 const key=()=>{const a=arts.find(x=>x.hasAttribute('data-on'));return a?(p.name+'|'+a.dataset.i):''};let was='';
 const mark=()=>{const k=key();if(k===was)return;was=k;const a=arts.find(x=>x.hasAttribute('data-on'));if(!a)return;const n=a.dataset.kind;bar.querySelector('.t-pg').textContent=EN[n]||'INTEL';stack.scrollTop=PLACE.get(k)||0;
  R.querySelectorAll('.t-doc').forEach(b=>b.classList.toggle('on',!!ROW[n]&&b.querySelector('b').textContent===ROW[n]));const b=nav.querySelector('button.on');if(b&&nav.scrollWidth>nav.clientWidth)nav.scrollTo({left:b.offsetLeft-nav.clientWidth/2+b.offsetWidth/2})};
 stack.addEventListener('scroll',()=>{if(was)PLACE.set(was,stack.scrollTop)},{passive:true});
 new MutationObserver(mark).observe(stack,{subtree:true,attributes:true,attributeFilter:['data-on']});mark();return true}
const stage=document.getElementById('stage');
const look=()=>{const el=stage&&stage.querySelector('.dz');document.body.classList.toggle('dz-term',!!el);if(el&&!el.dataset.tm){let k=0;const t=()=>{if(!build(el)&&k++<40&&el.isConnected)setTimeout(t,25)};t()}};
if(stage){new MutationObserver(look).observe(stage,{childList:true});look()}

/* ---------- notices: from the character page into the main menu ---------- */
const BARS=['winBan','xmBan','ktBan','lkBan','nxtBan','kdBan'];
let box=null;
function notices(){const hq=document.getElementById('pcmHQ'),L=BARS.map(i=>document.getElementById(i)).filter(b=>b&&b.parentNode!==box);
 if(L.length&&!box){box=document.createElement('section');box.id='hqNews';box.setAttribute('aria-label','ประกาศ')}if(!box)return;
 L.forEach(b=>box.appendChild(b));
 /* the menu is built anew each time it opens; in between the bars wait unseen, so nothing puts up a second set */
 if(hq&&hq.classList.contains('ui')){if(box.parentNode!==hq)hq.appendChild(box);box.hidden=!box.childElementCount}else if(box.parentNode!==document.body){box.hidden=true;document.body.appendChild(box)}}
notices();setInterval(notices,400);

const s=document.createElement('style');s.id='dzTm';s.textContent=`
#pcmHQ:has(.hq-play.on) #hqNews{visibility:hidden}#hqNews{position:absolute;z-index:2;left:58px;top:92px;width:min(440px,calc(100vw - 48px));display:grid;gap:8px}#hqNews[hidden]{display:none}
#pcmHQ #hqNews>*{margin:0!important;width:100%!important;max-width:none;box-sizing:border-box;border-radius:0!important;border:1px solid #ffffff24!important;border-left:3px solid #f2a93b!important;background:#0a0d11e0!important;box-shadow:none!important;padding:9px 12px!important;color:#eef1f3!important;min-height:52px;font-size:13px}
#pcmHQ #hqNews #xmBan{border-left-color:#3fa45c!important}
#pcmHQ #hqNews b{font-size:14.5px;color:#fff}#pcmHQ #hqNews small{color:#b6bfc6;font-size:12px}#pcmHQ #hqNews .i{font-size:22px}
@media(max-width:760px),(orientation:portrait){#hqNews{left:32px;top:126px;width:min(560px,calc(100vw - 64px))}}@media(max-width:560px){#hqNews{left:24px;width:calc(100vw - 48px)}}
@media(max-height:560px) and (orientation:landscape){#hqNews{left:auto;right:38px;top:60px;width:min(304px,38vw);gap:6px}#pcmHQ #hqNews>*{min-height:44px;padding:5px 9px!important;gap:8px!important}#pcmHQ #hqNews b{font-size:13px;line-height:1.35}#pcmHQ #hqNews small{display:none}#pcmHQ #hqNews .i{font-size:18px}}

body.dz-term{--t0:#0a0e12;--t1:#0f151a;--t2:#151d24;--t3:#1c2730;--ln:#2b3a45;--cy:#6fd3e8;--cy2:#6fd3e826;--tx:#d6e0e5;--dm:#8c9ca6;--am:#eaa83c;--rd:#ff7367;--gn:#79d49f;--mo:"IBM Plex Mono",ui-monospace,"SF Mono",Consolas,"Sarabun",monospace;--hd:"Chakra Petch","Sarabun",sans-serif}
body.dz-term #xmSnow{opacity:.12}
.dz.dzt.dz2{--mn:var(--t0);--mn2:var(--t0);--pp:var(--t1);--ink:var(--tx);--red:var(--rd);max-width:none!important;color:var(--tx);perspective:none;font-family:"Sarabun",sans-serif}
.dz.dzt.dz2 .dz-fold{background:var(--t0);border:1px solid var(--ln);border-radius:0;padding:0;box-shadow:0 20px 60px #000a;overflow:hidden}
.dz.dzt.dz2 .dz-back,.dz.dzt.dz2 .dz-tab,.dz.dzt.dz2 .dz-clip,.dz.dzt.dz2 .dzx-tape,.dz.dzt.dz2 .dzx-staple,.dz.dzt.dz2 .dzx-ring,.dz.dzt.dz2 .dz-dvs,.dz.dzt.dz2.dz-t-tally .dz-fold::after{display:none!important}
.dz.dzt.dz2 .t-bar{order:-3;display:flex;gap:18px;align-items:center;padding:9px 16px;border-bottom:1px solid var(--ln);font:500 12px var(--mo);color:var(--dm);background:#0c1116}
.dz.dzt.dz2 .t-bar b{color:var(--cy);font-weight:600;letter-spacing:.06em}.dz.dzt.dz2 .t-bar .t-pg{margin-left:auto;color:var(--tx)}
/* index */
.dz.dzt.dz2 .dz-tabs{order:-2;margin:0;gap:0;background:#0c1116;border-bottom:1px solid var(--ln);position:static}
.dz.dzt.dz2 .dz-tabs button,.dz.dzt.dz2 .dz-tabs button.dz2-intel{flex:1 0 auto;border-radius:0;background:none;box-shadow:none;color:var(--dm);padding:9px 14px 10px;min-height:54px;text-align:left;display:flex;flex-direction:column;justify-content:center;gap:1px;border-right:1px solid #1a242c;position:relative;letter-spacing:0;font-family:var(--hd)}
.dz.dzt.dz2 .dz-tabs button.dz2-hid{display:none}
.dz.dzt.dz2 .dz-tabs button small{font:500 10.5px var(--mo);color:#6f808b;letter-spacing:.02em}.dz.dzt.dz2 .dz-tabs button span{font:600 14.5px var(--hd)}
.dz.dzt.dz2 .dz-tabs button:hover{background:var(--t1);color:var(--tx)}
.dz.dzt.dz2 .dz-tabs button.on,.dz.dzt.dz2 .dz-tabs button.dz2-intel.on{background:var(--t1);color:#fff;transform:none}
.dz.dzt.dz2 .dz-tabs button.on::after{content:"";position:absolute;left:0;right:0;top:0;height:2px;background:var(--cy);animation:tIn .28s ease-out}@keyframes tIn{from{transform:scaleX(0)}}
.dz.dzt.dz2 .dz-tabs button.on small{color:var(--cy)}.dz.dzt.dz2 .dz-tabs button.dz2-intel small{color:var(--rd)}.dz.dzt.dz2 .dz-tabs button.dz2-intel i{color:var(--am);font-style:normal}
.dz.dzt.dz2 .dz-tabs button:focus-visible,.dz.dzt.dz2 .t-r button:focus-visible{outline:2px solid var(--cy);outline-offset:-3px}
/* frame */
.dz.dzt.dz2 .t-m{display:grid;grid-template-columns:248px minmax(0,1fr) 216px;background:var(--t1);min-width:0}
.dz.dzt.dz2 .dz-stack{height:min(720px,calc(100vh - 340px));min-height:440px;overflow-y:auto;overscroll-behavior:auto;scrollbar-width:thin;scrollbar-color:var(--ln) transparent;background:var(--t1)}
.dz.dzt.dz2 .t-l{border-right:1px solid var(--ln);background:var(--t0);padding:14px;display:flex;flex-direction:column;gap:12px;min-width:0}
.dz.dzt.dz2 .t-ref{display:flex;justify-content:space-between;gap:8px;font:500 11px var(--mo);color:var(--dm)}.dz.dzt.dz2 .t-ref b{color:var(--cy);font-weight:500}
.dz.dzt.dz2 .t-ph{position:relative;padding:7px}
.dz.dzt.dz2 .t-ph::before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(var(--cy),var(--cy)) 0 0/16px 1px,linear-gradient(var(--cy),var(--cy)) 0 0/1px 16px,linear-gradient(var(--cy),var(--cy)) 100% 0/16px 1px,linear-gradient(var(--cy),var(--cy)) 100% 0/1px 16px,linear-gradient(var(--cy),var(--cy)) 0 100%/16px 1px,linear-gradient(var(--cy),var(--cy)) 0 100%/1px 16px,linear-gradient(var(--cy),var(--cy)) 100% 100%/16px 1px,linear-gradient(var(--cy),var(--cy)) 100% 100%/1px 16px;background-repeat:no-repeat}
.dz.dzt.dz2 .t-ph::after{content:"";position:absolute;left:7px;right:7px;top:7px;height:34%;pointer-events:none;background:linear-gradient(transparent,#6fd3e81c 92%,#6fd3e8b0);animation:tScan 1.5s cubic-bezier(.4,.1,.5,1) 1 both}@keyframes tScan{from{transform:translateY(-100%);opacity:1}to{transform:translateY(200%);opacity:0}}
.dz.dzt.dz2 .dz-ph{transform:none;background:none;padding:0;box-shadow:none;overflow:hidden}.dz.dzt.dz2 .dz-ph img{filter:saturate(.82) contrast(1.05);aspect-ratio:4/5}
.dz.dzt.dz2 .t-who{position:relative;padding-right:56px}.dz.dzt.dz2 .t-who .dz-sqA{position:absolute;right:0;top:0;width:50px!important;height:50px!important;font-size:24px!important;opacity:1;margin:0;transform:none}
.dz.dzt.dz2 .t-cs{font:700 var(--cs,23px)/1.15 var(--hd);color:#fff;overflow-wrap:anywhere}.dz.dzt.dz2 .t-nm{font:600 14.5px/1.4 "Sarabun",sans-serif;margin-top:4px}.dz.dzt.dz2 .t-un{font:500 12px var(--mo);color:var(--cy);margin-top:3px}
.dz.dzt.dz2 .t-dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:5px 12px;font-size:13px;border-top:1px solid var(--ln);padding-top:10px}.dz.dzt.dz2 .t-dl dt{color:var(--dm);font-size:12px}.dz.dzt.dz2 .t-dl dd{margin:0;font-weight:600;text-align:right}
.dz.dzt.dz2 .t-r{border-left:1px solid var(--ln);background:var(--t0);padding:14px;min-width:0}
.dz.dzt.dz2 .t-r h6{margin:0 0 8px;font:600 12px var(--hd);color:var(--dm)}.dz.dzt.dz2 .t-r h6:not(:first-child){margin-top:20px}
.dz.dzt.dz2 .t-lv b{font:700 25px/1 var(--hd);color:#fff}.dz.dzt.dz2 .t-lv span{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:8px}.dz.dzt.dz2 .t-lv i{height:5px;background:var(--t3)}.dz.dzt.dz2 .t-lv i.on{background:var(--gn)}
.dz.dzt.dz2 .t-doc{display:block;width:100%;text-align:left;border:0;border-left:2px solid var(--rd);background:var(--t1);color:var(--tx);padding:8px 10px;margin:0 0 6px;cursor:pointer;font:inherit;min-height:44px}.dz.dzt.dz2 .t-doc:hover{background:var(--t2)}.dz.dzt.dz2 .t-doc.ok{border-color:var(--gn)}.dz.dzt.dz2 .t-doc.on{background:var(--t3)}
.dz.dzt.dz2 .t-doc b{display:block;font:600 13px var(--hd)}.dz.dzt.dz2 .t-doc small{display:block;font-size:12px;color:var(--dm)}.dz.dzt.dz2 .t-doc em{display:block;font:normal 11.5px/1.45 "Sarabun",sans-serif;color:var(--rd);margin-top:3px}.dz.dzt.dz2 .t-doc.ok em{color:var(--gn)}
.dz.dzt.dz2 .t-doc u{display:block;height:3px;background:var(--t3);margin-top:6px}.dz.dzt.dz2 .t-doc u i{display:block;height:100%;background:var(--am)}
.dz.dzt.dz2 .t-code{width:100%;min-height:40px;border:1px solid var(--ln);background:none;color:var(--dm);font:500 12.5px "Sarabun",sans-serif;cursor:pointer}.dz.dzt.dz2 .t-code:hover{color:var(--tx);border-color:var(--cy)}
.dz.dzt.dz2 .t-st{margin:0;font-size:12.5px;line-height:1.6;color:var(--dm)}.dz.dzt.dz2 .t-st b{display:block;color:var(--am);font:600 12.5px var(--hd)}
/* documents */
.dz.dzt.dz2 .dz-p,.dz.dzt.dz2 .dz-p{background:var(--t1);box-shadow:none;border:0!important;border-radius:0;padding:18px 24px 30px;transform:none!important;min-height:100%;box-sizing:border-box}
.dz.dzt.dz2 .dz-p[data-on]{animation:tDoc .34s cubic-bezier(.2,.75,.3,1)}@keyframes tDoc{from{opacity:0;clip-path:inset(0 0 72% 0);transform:translateY(8px)}to{opacity:1;clip-path:inset(0)}}
.dz.dzt.dz2 .dz-h{border-bottom:1px solid var(--ln);padding-bottom:10px;margin-bottom:16px}.dz.dzt.dz2 .dz-h span{font:700 20px var(--hd);letter-spacing:0;color:#fff}.dz.dzt.dz2 .dz-h small{font:500 11.5px var(--mo);color:var(--dm);opacity:1}
.dz.dzt.dz2 .dz-id{display:block}.dz.dzt.dz2 .dz-id dl{grid-template-columns:120px 1fr;gap:0;font-size:14.5px}.dz.dzt.dz2 .dz-id dt,.dz.dzt.dz2 .dz-id dd{padding:7px 0;border-bottom:1px solid #1d2830}.dz.dzt.dz2 .dz-id dt{font:500 12.5px "Sarabun",sans-serif;opacity:1;color:var(--dm);align-self:stretch}
.dz.dzt.dz2 .dz-cs{font-family:var(--hd);letter-spacing:.02em}.dz.dzt.dz2 .dz-un{display:inline;font:500 12px var(--mo);color:var(--cy);opacity:1;margin-left:8px}.dz.dzt.dz2 .dz-sqW{opacity:.05!important;filter:grayscale(1)}
.dz.dzt.dz2 :is(.dz-type,.dz2-par,.dz-ld p,.dz2-an p,.dz2-vd p,.dz2-log){color:var(--tx)}.dz.dzt.dz2 .dz-type{font:15px/1.85 "Sarabun",sans-serif}
.dz.dzt.dz2 :is(.dz-sq,.dz-ld,.dz-memo,.dz-intel,.dzx-ev,.dz-network,.dz-psy-layout,.dz-psy-readout>div,.dz-psy-anomaly,.dz-psy-file,.dz-psy-transcript,.dz2-an,.dz2-vd,.dz2-art,.dz2-row,.dz-net-node,.dz-net-center,.dz-net-analysis,.dz-network-count span,.dz2-cnt span,.dz-mini,.dz-form,.dz-vx){background:var(--t2)!important;color:var(--tx)!important;border-color:var(--ln)!important;box-shadow:none!important;border-radius:0!important;transform:none!important}
.dz.dzt.dz2 :is(.dz2-fm,.dz2-cmp,.dz2-peel,.dz2-code button,.dz2-code input){background:var(--t0);color:var(--tx);border:1px solid var(--ln);border-radius:0;font-family:"Sarabun",sans-serif}
.dz.dzt.dz2 :is(.dz2-fm,.dz2-cmp,.dz2-peel,.dz-mini,.dz-form,.dz-sqr,.dz2-row):hover{border-color:var(--cy)!important}
.dz.dzt.dz2 .dz-sq{border-style:solid}.dz.dzt.dz2 .dz-sqh{opacity:1;color:var(--dm);letter-spacing:0;font-size:13px}.dz.dzt.dz2 .dz-sqr{color:var(--tx)!important}.dz.dzt.dz2 .dz-sqr.me{background:var(--cy2)!important}.dz.dzt.dz2 .dz-sqr small{color:var(--dm)}
.dz.dzt.dz2 :is(.dz-hand,.dz-sig,.dzx-fn li,.dzx-fn h5,.dzx-fsig,.dz2-art-s,.dz2-cls i,.dz2-mh i){color:#a9d8e4!important}.dz.dzt.dz2 .dz-sig.r,.dz.dzt.dz2 .dzx-mg{color:var(--rd)!important;background:none}
.dz.dzt.dz2 .dz-hand{background:none!important}.dz.dzt.dz2 .dz-tally{color:var(--dm)}
.dz.dzt.dz2 .dz-memo{border-left:2px solid var(--cy)!important;padding:16px 18px}.dz.dzt.dz2 .dz-memo.r{border-left-color:var(--rd)!important}
.dz.dzt.dz2 :is(.dz-p ul.w li,.dzx-two ul.w li,.dzx-fn ul.w li,.dz-red){color:#f0a79f!important}
.dz.dzt.dz2 .dzx-h{font:600 14px var(--hd);letter-spacing:0;color:#fff;margin:24px 0 10px}.dz.dzt.dz2 .dzx-h:after{border-top:1px solid var(--ln)}
.dz.dzt.dz2 .dz-p h5{font-family:var(--hd);color:#fff}
/* identity */
.dz.dzt.dz2 .dz-row{margin-top:18px}.dz.dzt.dz2 .dz-patch{border-radius:0;transform:none;border:1px solid var(--ln);background:var(--t2);box-shadow:none}
.dz.dzt.dz2 .dz-grade{transform:none!important;border:1px solid var(--rd);color:var(--rd);font-family:var(--hd);opacity:1;padding:8px 14px}.dz.dzt.dz2 .dz-grade small{letter-spacing:.04em;font-size:11px}
.dz.dzt.dz2 .dzx-reg .recv{mix-blend-mode:normal;color:var(--cy);border:1px solid var(--cy);transform:none;font-family:var(--mo);letter-spacing:0;opacity:.85}.dz.dzt.dz2 .dzx-bcs{fill:#9fb1bb}.dz.dzt.dz2 .dzx-reg .bc small{font-family:var(--mo);letter-spacing:.06em}
.dz.dzt.dz2 .dzx-tl{border-left:1px solid var(--ln)}.dz.dzt.dz2 .dzx-tl li:before{border-radius:0;border-color:var(--cy);background:var(--t1);left:-23px}.dz.dzt.dz2 .dzx-tl time{font:500 12px var(--mo);color:var(--cy);opacity:1}
.dz.dzt.dz2 .dzx-rd,.dz.dzt.dz2 .dz-redact,.dz.dzt.dz2 .dz2-bar,.dz.dzt.dz2 .dz2-log .bk,.dz.dzt.dz2 .bk{background:#04070a!important;color:#04070a;box-shadow:inset 0 0 0 1px #26343e;border-radius:0}
.dz.dzt.dz2 .dzx-mk .bb i{background:#04070a;box-shadow:0 0 0 1px #26343e}.dz.dzt.dz2 .dzx-mk .tx{color:var(--rd)}
/* charts */
.dz.dzt.dz2 .dz-dialS .s-lbl,.dz.dzt.dz2 .dz-dial .s-lbl{fill:#c3d2da!important}.dz.dzt.dz2 .dz-dialS .s-scale,.dz.dzt.dz2 .dz-dial .s-scale{fill:#7b8f9b!important}.dz.dzt.dz2 .dz-dialS .s-grd,.dz.dzt.dz2 .dz-dial .s-grd{fill:#fff!important}
.dz.dzt.dz2 .dz-dial{background:none;border:0;box-shadow:none;transform:none;max-width:340px}
.dz.dzt.dz2 .dial svg :is(circle,path,polygon)[fill="var(--a1)"]{fill:var(--cy2)}
.dz.dzt.dz2 .dz-st td{border-bottom:1px solid #1d2830}.dz.dzt.dz2 .dz-st td:first-child{font:500 11.5px var(--mo);color:var(--dm);width:98px}.dz.dzt.dz2 .dz-st u,.dz.dzt.dz2 .dz2-mt u,.dz.dzt.dz2 .dz2-meter u,.dz.dzt.dz2 .dz2-prog,.dz.dzt.dz2 .dz-psy-bar>div{background:var(--t3);border:0}.dz.dzt.dz2 .dz-st u i,.dz.dzt.dz2 .dz2-mt u i,.dz.dzt.dz2 .dz2-meter u i,.dz.dzt.dz2 .dz-psy-bar i{background:var(--cy);animation:tBar .7s cubic-bezier(.2,.8,.3,1) both;transform-origin:0 0}@keyframes tBar{from{transform:scaleX(0)}}
.dz.dzt.dz2 .dz2-mt.top u i{background:var(--gn)}.dz.dzt.dz2 .dz2-mt.low u i{background:var(--rd)}.dz.dzt.dz2 .dz2-mt em{font:500 12px "Sarabun",sans-serif;color:var(--dm)}.dz.dzt.dz2 .dz-hg{font-family:var(--hd);color:var(--am)}
.dz.dzt.dz2 .dz-radar-shape{fill:#6fd3e833;stroke:var(--cy)}.dz.dzt.dz2 .dz-radar-dot{fill:var(--am)}.dz.dzt.dz2 .dz-psy-visual svg text{fill:#b7c6ce;font-family:"Sarabun",sans-serif}.dz.dzt.dz2 .dz-radar-grid,.dz.dzt.dz2 .dz-radar-axis{stroke:#3a4b57}
/* biography: a page to read */
.dz.dzt.dz2 .dz-p[data-kind=bio]{padding-left:clamp(20px,5%,52px);padding-right:clamp(20px,5%,52px)}
.dz.dzt.dz2 .dz2-memo{font-family:"Sarabun",sans-serif;max-width:680px;margin:0 auto 20px}.dz.dzt.dz2 .dz-p[data-kind=bio] .dz-memo{max-width:680px;margin:0 auto;box-sizing:border-box}
.dz.dzt.dz2 .dz2-mh{border-color:var(--ln);color:var(--dm);font-size:12px}.dz.dzt.dz2 .dz2-mh b{color:var(--tx);font:600 13px var(--hd);letter-spacing:0}.dz.dzt.dz2 .dz2-mh small{font:11.5px var(--mo)}
.dz.dzt.dz2 .dz2-cls{padding:7px 12px;background:#ff73671a;border:1px solid #ff736755;margin:12px 0}.dz.dzt.dz2 .dz2-cls s{color:var(--rd);font-family:var(--hd)}
.dz.dzt.dz2 .dz2-memo h4{font:600 15px var(--hd);color:#fff;letter-spacing:0}.dz.dzt.dz2 .dz2-memo .re{font-size:14.5px}.dz.dzt.dz2 .dz2-date{color:var(--dm);font-size:13px}
.dz.dzt.dz2 .dz2-par{font:16px/2.05 "Sarabun",sans-serif;margin-bottom:18px;color:#dfe8ec}.dz.dzt.dz2 .dz2-v.hl{background:none;box-shadow:inset 0 -1px 0 #eaa83c88}
.dz.dzt.dz2 .dz2-bar.need::after{color:var(--am);font:600 10.5px "Sarabun",sans-serif;letter-spacing:0}.dz.dzt.dz2 .dz2-bar.need{box-shadow:inset 0 0 0 1px #5a4522!important}.dz.dzt.dz2 .dz2-prev .dz2-bar.need{background:#eaa83c14!important;color:var(--tx);border-bottom:1px solid var(--am);box-shadow:none!important}.dz.dzt.dz2 .dz2-prev .dz2-bar.need::after{content:""}
.dz.dzt.dz2 .dz2-rev{color:#fff}.dz.dzt.dz2 .dz2-ft{border-top:1px solid var(--ln);padding-top:12px;font-size:12px;color:var(--dm)}.dz.dzt.dz2 .dz2-ft .box{border:1px solid var(--am);color:var(--am);font-family:var(--hd);transform:none}.dz.dzt.dz2 .dz2-ft .box.ok{color:var(--gn);border-color:var(--gn)}.dz.dzt.dz2 .dz2-ft .box small{font:11.5px "Sarabun",sans-serif}
/* assessment, intelligence */
.dz.dzt.dz2 .dz-intel{font-family:"Sarabun",sans-serif;padding:14px 16px;border-top:2px solid var(--rd)!important;margin-bottom:16px}.dz.dzt.dz2 .dz-intel-top{border-color:var(--ln);font-size:13px;letter-spacing:0}.dz.dzt.dz2 .dz-intel-top b{color:var(--rd);font-family:var(--hd);font-size:15px}.dz.dzt.dz2 .dz-intel-top span{font-size:12px;color:var(--dm)}
.dz.dzt.dz2 .dz-intel-row{border-color:#24313a}.dz.dzt.dz2 .dz-intel-row small{font-size:12px;opacity:1;color:var(--dm)}.dz.dzt.dz2 .dz-intel-row b{font-size:14px}.dz.dzt.dz2 .dz-intel-code{font-size:11.5px!important;letter-spacing:0;color:var(--dm)}.dz.dzt.dz2 .dz-intel-warning,.dz.dzt.dz2 .dz-psy-warning{border:1px solid #ff736766!important;color:#ffb0a8!important;font-size:12.5px;background:#ff73670f!important}
.dz.dzt.dz2 .dz-classified-stamp{color:var(--rd)!important;border-color:var(--rd)!important;opacity:.8}
.dz.dzt.dz2 .dz-intel-annex,.dz.dzt.dz2 .dz-intel-annex *{border-color:var(--ln)!important}
.dz.dzt.dz2 .dzx-ev :is(th,td){border-color:var(--ln)}.dz.dzt.dz2 .dzx-ev h4{font:600 14px var(--hd);letter-spacing:0;border-color:var(--ln)}.dz.dzt.dz2 .dzx-ev thead th{background:var(--t1);font-family:var(--mo)}.dz.dzt.dz2 .dzx-ev .meta{font:12px var(--mo)}.dz.dzt.dz2 .dzx-ev .bx{border:1px solid #4a5d69}.dz.dzt.dz2 .dzx-ev .bx.on{background:var(--cy)}.dz.dzt.dz2 .dzx-ev .rem p{background:none!important;border-color:var(--ln)}.dz.dzt.dz2 .dzx-ev .ln{border-color:var(--ln)}.dz.dzt.dz2 .dzx-sg path{stroke:#a9d8e4}
.dz.dzt.dz2 .dz-key,.dz.dzt.dz2 .dz-key :is(summary,.legend,.explain,.explain *,.legend *){color:var(--dm)!important}.dz.dzt.dz2 .dz-key .explain b{color:var(--tx)!important}
/* equipment */
.dz.dzt.dz2 .dz-ld{border-left:2px solid var(--cy)!important}.dz.dzt.dz2 .dz-lh>span{background:var(--t0)}.dz.dzt.dz2 .dz-lh b{font-family:var(--hd);color:#fff}.dz.dzt.dz2 .dz-lh small{opacity:1;color:var(--dm)}.dz.dzt.dz2 .dz-ls{background:var(--t0);border-left:0;color:var(--am);font-size:13.5px}
.dz.dzt.dz2 .dzx-idc{background:var(--t2);border:1px solid var(--ln);box-shadow:none;border-radius:4px;transform:none}.dz.dzt.dz2 .dzx-idc .hd{background:#173640;color:#e9f6f9}.dz.dzt.dz2 .dzx-idc img{border:1px solid var(--ln)}.dz.dzt.dz2 .dzx-tag{transform:none}
/* field */
.dz.dzt.dz2 .dz-p[data-kind=field] h5{color:#fff!important}.dz.dzt.dz2 .dzx-fn h5:after{display:none}.dz.dzt.dz2 .dzx-fn li{transform:none!important}.dz.dzt.dz2 .dz-rec dt{opacity:1;color:var(--dm)}
/* secret papers */
.dz.dzt.dz2 .dz2-row b{font:700 16px var(--hd);letter-spacing:0;color:#fff}.dz.dzt.dz2 .dz2-row small{opacity:1;color:var(--dm);font-size:13px}.dz.dzt.dz2 .dz2-row em{font:500 12.5px "Sarabun",sans-serif;letter-spacing:0;color:var(--rd)}.dz.dzt.dz2 .dz2-row.open em{color:var(--gn)}.dz.dzt.dz2 .dz2-prog i{background:var(--am)}
.dz.dzt.dz2 .dz2-stamp2{transform:none;font:700 13px var(--hd);letter-spacing:0;border:1px solid var(--rd);color:var(--rd);opacity:1}.dz.dzt.dz2 .dz2-row.open .dz2-stamp2{color:var(--gn);border-color:var(--gn)}.dz.dzt.dz2 .dz2-hint{opacity:1;color:var(--dm);font-size:13px}.dz.dzt.dz2 .dz2-bk{color:var(--cy);font-family:var(--hd)}
.dz.dzt.dz2 .dz2-board{background:var(--t0);background-image:linear-gradient(#6fd3e80d 1px,transparent 1px),linear-gradient(90deg,#6fd3e80d 1px,transparent 1px);background-size:22px 22px;border:1px solid var(--ln);box-shadow:none;border-radius:0}.dz.dzt.dz2 .dz2-card{background:var(--t2);color:var(--tx);transform:none;box-shadow:none;border:1px solid var(--ln);font-size:13px}.dz.dzt.dz2 .dz2-card::before{border-radius:0;transform:rotate(45deg);background:var(--rd)}.dz.dzt.dz2 .dz2-card small{font:11.5px var(--mo);opacity:1;color:var(--rd)}
.dz.dzt.dz2 .dz2-links{min-height:340px;background:radial-gradient(circle at 50% 50%,#6fd3e814,transparent 58%)}.dz.dzt.dz2 .dz2-ln{background:var(--t2);color:var(--tx);border:1px solid var(--ln);width:112px;padding:8px 6px;font-size:13px}.dz.dzt.dz2 .dz2-ln.syn{border-color:var(--gn)}.dz.dzt.dz2 .dz2-ln.riv{border-color:var(--rd)}.dz.dzt.dz2 .dz2-ln.both{border-color:var(--gn);border-bottom-color:var(--rd)}.dz.dzt.dz2 .dz2-ln.me{background:#173640;border-color:var(--cy);color:#fff}.dz.dzt.dz2 .dz2-ln.un{background:#04070a;color:#53646f}.dz.dzt.dz2 .dz2-ln small{font:11px var(--mo);opacity:1;color:var(--dm)}.dz.dzt.dz2 .dz2-ln em{color:var(--am)}
.dz.dzt.dz2 .dz2-links line[stroke="#2f6b3a"]{stroke:var(--gn)}.dz.dzt.dz2 .dz2-links line[stroke="#9b211c"]{stroke:var(--rd)}.dz.dzt.dz2 .dz2-links line[stroke="#2a2620"]{stroke:#4a5d69}.dz.dzt.dz2 .dz2-links line{stroke-width:1.4;animation:tLine .7s ease-out both}@keyframes tLine{from{opacity:0}}
.dz.dzt.dz2 .dz2-an{border-left:2px solid var(--ln)!important}.dz.dzt.dz2 .dz2-an.syn{border-left-color:var(--gn)!important}.dz.dzt.dz2 .dz2-an.riv{border-left-color:var(--rd)!important}.dz.dzt.dz2 .dz2-an.both{border-image:linear-gradient(var(--gn) 50%,var(--rd) 50%) 1}.dz.dzt.dz2 .dz2-an b,.dz.dzt.dz2 .dz2-cnt b{font-family:var(--hd);letter-spacing:0}.dz.dzt.dz2 .dz2-an p{font-size:14px}.dz.dzt.dz2 .dz2-an small{opacity:1;color:var(--dm);font:12px "Sarabun",sans-serif}
.dz.dzt.dz2 .dz2-oh{border-color:var(--ln)}.dz.dzt.dz2 .dz2-oh b,.dz.dzt.dz2 .dz2-vd b{font-family:var(--hd);color:#fff}.dz.dzt.dz2 .dz2-oh small,.dz.dzt.dz2 .dz2-vd small{opacity:1;color:var(--dm);font:11.5px var(--mo)}.dz.dzt.dz2 .dz2-vd em{color:var(--am);font:500 13px "Sarabun",sans-serif}.dz.dzt.dz2 .dz2-obs h6{font:600 13px var(--hd);letter-spacing:0;opacity:1;color:var(--dm)}.dz.dzt.dz2 .dz2-log{border-left:1px solid var(--ln)}.dz.dzt.dz2 .dz2-log time{font:500 12px var(--mo);color:var(--cy)}.dz.dzt.dz2 .dz2-log div::before{background:var(--cy)}
.dz.dzt.dz2 .dz2-art-s{background:var(--t2)}.dz.dzt.dz2 .dz2-art-h small{color:var(--rd);font-family:var(--mo)}.dz.dzt.dz2 .dz2-toast{background:#04070a;border:1px solid var(--ln);border-left:3px solid var(--am);position:sticky;bottom:10px;left:auto;right:auto;margin:0 14px}
.dz.dzt.dz2 .dz-cover{display:none}
.dz.dzt.dz2 .dz2-medal{background:var(--t3);border:1px solid var(--am);color:var(--am);border-radius:0;transform:none!important}.dz.dzt.dz2 .dz2-medal.e{border:1px solid var(--ln);color:var(--dm)}
.dz.dzt.dz2 .dz-form.lk{color:var(--dm)}
/* foot */
.dz.dzt.dz2 .dz-acts{order:9;margin:0;padding:10px 14px;gap:8px;border-top:1px solid var(--ln);background:#0c1116;justify-content:flex-start}.dz.dzt.dz2 .dz-acts button,.dz.dzt.dz2 .dz-acts button:nth-child(even){background:none;border:1px solid var(--ln);color:var(--tx);border-radius:0;transform:none;font-weight:500;font-size:13.5px;padding:7px 14px}.dz.dzt.dz2 .dz-acts button:hover{border-color:var(--cy);color:#fff}
.dz.dzt.dz2 .t-rad{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:8px 40px;align-items:center}.dz.dzt.dz2 .t-rad svg{width:100%;height:auto;overflow:visible}.dz.dzt.dz2 .t-rad .g{fill:none;stroke:#33444f;stroke-width:.7}.dz.dzt.dz2 .t-rad .v{fill:#6fd3e82e;stroke:var(--cy);stroke-width:1.5;transform-origin:110px 92px;animation:tRad .7s cubic-bezier(.2,.8,.3,1) both}@keyframes tRad{from{transform:scale(0)}}.dz.dzt.dz2 .t-rad circle{fill:var(--cy)}.dz.dzt.dz2 .t-rad circle.top{fill:var(--gn)}.dz.dzt.dz2 .t-rad circle.low{fill:var(--rd)}.dz.dzt.dz2 .t-rad text{font:500 10px "Sarabun",sans-serif;fill:#c3d2da}
.dz.dzt.dz2 .t-rad .dz2-mt{grid-template-columns:78px 1fr;gap:2px 8px}.dz.dzt.dz2 .t-rad .dz2-mt em{grid-column:2;line-height:1.2}.dz.dzt.dz2 .t-rad .dz2-mts{gap:9px}@media(max-width:760px){.dz.dzt.dz2 .t-rad{grid-template-columns:1fr}}
/* those who are not like the others */
.dz.dzt.dz2-r-sth{--cy:#8fd6b1;--cy2:#8fd6b120}.dz.dzt.dz2-r-fem{--cy:#d8a9d0;--cy2:#d8a9d020}.dz.dzt.dz2-r-sec{--cy:#b9a6ea;--cy2:#b9a6ea20}.dz.dzt.dz2-59{--cy:#c9ced1;--cy2:#c9ced11c}.dz.dzt.dz2-59 .t-m{background:#0d0f10}.dz.dzt.dz2-tally{--cy:#d9c48e;--cy2:#d9c48e20}.dz.dzt.dz2-grader{--cy:#ff8f86;--cy2:#ff8f8620}.dz.dzt.dz2 .t-cs .dzx-mk{display:block;letter-spacing:0}.dz.dzt.dz2 .t-cs .dzx-mk .bb{display:block;margin-bottom:4px}.dz.dzt.dz2 .t-cs .dzx-mk .tx{white-space:nowrap;letter-spacing:.02em}.dz.dzt.dz2 .dz-classified-stamp{position:static!important;float:right;transform:none!important;margin:2px 0 10px 16px;background:none!important;mix-blend-mode:normal;box-shadow:none}
.dz.dzt.dz2 .dz2-tl path{stroke:var(--tx)}
@media(max-width:1180px){.dz.dzt.dz2 .t-m{grid-template-columns:220px minmax(0,1fr)}.dz.dzt.dz2 .t-cs{font-size:calc(var(--cs,23px)*.82)}.dz.dzt.dz2 .t-r{grid-column:1/-1;border-left:0;border-top:1px solid var(--ln);display:grid;grid-template-columns:repeat(3,1fr);gap:0 8px;align-items:start}.dz.dzt.dz2 .t-r h6,.dz.dzt.dz2 .t-lv,.dz.dzt.dz2 .t-code,.dz.dzt.dz2 .t-st{grid-column:1/-1}}
@media(max-width:760px){.dz.dzt.dz2 .t-m{display:block}.dz.dzt.dz2 .dz-stack{height:auto;min-height:0;overflow:visible}.dz.dzt.dz2 .t-l{border-right:0;border-bottom:1px solid var(--ln);display:grid;grid-template-columns:124px minmax(0,1fr);gap:10px 14px}.dz.dzt.dz2 .t-ref{grid-column:1/-1}.dz.dzt.dz2 .t-ph{grid-row:2/4}.dz.dzt.dz2 .t-who{padding-right:0}.dz.dzt.dz2 .t-who .dz-sqA{position:static;margin-top:8px;width:38px!important;height:38px!important}.dz.dzt.dz2 .t-cs{font-size:20px}.dz.dzt.dz2 .t-dl{grid-column:1/-1}.dz.dzt.dz2 .dz-p,.dz.dzt.dz2 .dz-p{padding:16px 14px 24px}.dz.dzt.dz2 .dz-tabs button,.dz.dzt.dz2 .dz-tabs button.dz2-intel{flex:0 0 auto;padding:8px 13px}.dz.dzt.dz2 .t-r{display:block}.dz.dzt.dz2 .dz2-ln{width:88px;font-size:12px}.dz.dzt.dz2 .dz-id dl{grid-template-columns:92px 1fr}.dz.dzt.dz2 .dz2-par{font-size:16px;line-height:1.95}.dz.dzt.dz2 .dz-acts button{flex:1 1 40%}}
@media(prefers-reduced-motion:reduce){.dz.dzt.dz2 *,.dz.dzt.dz2 *::before,.dz.dzt.dz2 *::after{animation:none!important}}body.perf .dz.dzt.dz2 *,body.perf .dz.dzt.dz2 *::after{animation:none!important}
`;document.head.appendChild(s);
})();
