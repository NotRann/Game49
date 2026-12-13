/* เกม 49 · "Ops" theme — dark military look for the character screen + team select (reskin only, all features kept) */
(function(){'use strict';
const G=n=>{try{return(0,eval)(n)}catch(e){}};const T=G('THEMES'),apply=G('applyTheme');if(!T||!apply)return;
T.ops={name:'Ops · มืด',c:['#2b3440','#3b4654','#59636f','#f2a93b','#12161c'],ink:'#e8ecef',ring:'#e8ecef',accent:'#f2a93b',fill:'rgba(242,169,59,.42)',fs:'#f2a93b',page:'#0b0d10',frame:'#1a1f26',nameInk:'#fff',panel:'rgba(20,24,30,.72)'};
try{const tw=document.getElementById('themes');if(tw&&!tw.querySelector('[data-k=ops]')){const b=document.createElement('button');b.className='sw';b.dataset.k='ops';b.title='Ops';b.setAttribute('aria-label','ธีม Ops');b.style.background='linear-gradient(135deg,#12161c 55%,#f2a93b 55%)';b.onclick=()=>wrap('ops');tw.insertBefore(b,tw.firstChild)}}catch(e){}
const L=k=>{try{return localStorage.getItem(k)}catch(e){return null}},W=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const wrap=function(k){W('opsOn',k==='ops'?'1':'0');return apply.apply(this,arguments)};try{window.applyTheme=wrap;applyTheme=wrap}catch(e){}
if(L('opsMig')!=='1'){W('opsMig','1');W('opsOn','1')}
if(L('opsOn')==='1')apply('ops');
const A='#f2a93b',BG='#0b0d10',P1='#15181c',P2='#1c2026',LN='#ffffff1c',TX='#e8ecef',MU='#9aa3ad';
const s=document.createElement('style');s.id='opsCss';s.textContent=`
body.t-ops{background:${BG};color:${TX}}
body.t-ops header{background:color-mix(in srgb,${BG} 92%,transparent);border-bottom:1px solid ${LN}}
body.t-ops .bar h1{color:#fff;font-family:"Oswald","Kanit",sans-serif;letter-spacing:.04em}
body.t-ops .bar h1 small,body.t-ops .themes span{color:${MU}}
body.t-ops .bar input,body.t-ops .bar select{background:${P1};color:${TX};border:1px solid ${LN};border-radius:4px}
body.t-ops .bar input::placeholder{color:#6b7480}
body.t-ops .gear,body.t-ops .gear.on{background:${P1};color:${TX};border:1px solid ${LN};border-radius:4px;box-shadow:none}
body.t-ops .gear:hover{border-color:${A}88}
body.t-ops #instBtn{background:${P2};color:${MU};border-color:${LN}}
/* tabs + view switch */
body.t-ops .tabs{background:${P1};border:1px solid ${LN};border-radius:4px;padding:4px}
body.t-ops .tabs button{color:${MU};border-radius:3px}
body.t-ops .tabs button[aria-selected="true"],body.t-ops .tabs button.on,body.t-ops .tabs button[aria-pressed="true"]{background:${P2};color:#fff;box-shadow:inset 0 -2px 0 ${A}}
body.t-ops .tabs button small{color:inherit;opacity:.75}
body.t-ops .vsw button,body.t-ops .seg{background:${P1};color:${MU};border:1px solid ${LN};border-radius:4px;box-shadow:none}
body.t-ops .vsw button[aria-pressed="true"],body.t-ops .seg button[aria-pressed="true"]{background:${A};color:#111;border-color:${A}}
body.t-ops .vsw .cmpq{background:${P2};color:${A};border-color:${A}66}
/* belt + thumbs */
body.t-ops .thumb .ti{border-radius:4px;box-shadow:0 0 0 1px ${LN}}
body.t-ops .thumb.sel .ti{box-shadow:0 0 0 2px ${A},0 0 14px ${A}66}
body.t-ops .thumb .tn{color:${MU}}body.t-ops .thumb.sel .tn{color:#fff}
body.t-ops .fam-n{background:${A};color:#111}
/* card actions + explain + misc panels */
body.t-ops .acts button{background:${P1};color:${TX};border:1px solid ${LN};border-radius:4px;box-shadow:none}
body.t-ops .acts button[aria-pressed="true"]{background:${A};color:#111}
body.t-ops .nav button{background:${P1};color:#fff;border:1px solid ${LN};box-shadow:none}
body.t-ops .explain,body.t-ops .lt-wrap,body.t-ops .opts,body.t-ops .mini,body.t-ops #instBox,body.t-ops .fam-c{background:${P1};color:${TX};border:1px solid ${LN};box-shadow:none}
body.t-ops .explain td,body.t-ops .explain span,body.t-ops .explain dd{color:#cbd5e1}
body.t-ops .explain b,body.t-ops .explain h3,body.t-ops .explain h4{color:${A}}
body.t-ops .fam-bar button{background:${P1};color:${MU};border:1px solid ${LN}}body.t-ops .fam-bar button[aria-selected="true"]{background:${A};color:#111}
/* list view table */
body.t-ops .lt th{background:${P2};color:${MU};border-color:${LN}}
body.t-ops .lt td{border-color:${LN};color:${TX}}
body.t-ops .lt tbody tr:hover{background:${P2}}
body.t-ops .lt td.tot{background:${P2};color:${A}}
/* options + compare sheets */
body.t-ops .opts-h .x,body.t-ops .opts-f button{background:${P2};color:${TX};border:1px solid ${LN}}
body.t-ops .opts h2,body.t-ops .opts h3,body.t-ops .opts b{color:#fff}
body.t-ops .opts small,body.t-ops .opts p{color:${MU}}
body.t-ops .cmp-pick select{background:${P2};color:${TX};border-color:${LN}}
body.t-ops .cmp-pick select option,body.t-ops .cmp-pick select optgroup{background:${P1};color:${TX}}
body.t-ops .cmp-t td,body.t-ops .cmp-t th{border-color:${LN};color:${TX}}body.t-ops .cmp-t td.win{background:${A}22;color:#fff}
body.t-ops .opts svg text,body.t-ops .cmp svg text{fill:#cbd5e1}
body.t-ops #hmSheet{background:${P1};border-top:1px solid ${LN}}body.t-ops .hs-x{background:${P2};color:${TX}}
body.t-ops .pn-chips button.on{background:${A};color:#111}
body.t-ops .ack-box,body.t-ops .code-ov .ack-box{background:${P1};color:${TX}}
body.t-ops .ui-row .ui-ok,body.t-ops .b49-opt button,body.t-ops .lk-go{background:${A};color:#111}
/* stage card: squarer, darker frame */
body.t-ops .card{border-radius:6px}
body.t-ops #winBan,body.t-ops #xmBan,body.t-ops #ktBan,body.t-ops #lkBan,body.t-ops #nxtBan{border-radius:4px}
/* ── team select / pick screen (arena) ── */
#arena.nh-on,body.t-ops #arena{background:${BG}}
body.t-ops #arena .ar-top,body.t-ops #arena header{background:${P1};border-bottom:1px solid ${LN}}
body.t-ops #arena .ar-x,body.t-ops #arX,body.t-ops #pwBtn{border-radius:4px;background:${P2};border:1px solid ${LN};color:${TX}}
body.t-ops #arBody .slot{border-radius:4px;border:1px dashed #ffffff33;background:${P1};color:${MU}}
body.t-ops #arBody .slot.on,body.t-ops #arBody .slot.full,body.t-ops #arBody .slot:not(:empty) img{border-color:${A}}
body.t-ops #arBody .slot .k{background:${A};color:#111}
body.t-ops #arBody .sim-pick input,body.t-ops #arBody .sim-pick select,body.t-ops #arBody input[type=search],body.t-ops #arBody .pk-q{background:${P1};color:${TX};border:1px solid ${LN};border-radius:4px}
body.t-ops #arBody .dr .no{background:${P2};color:${MU}}
body.t-ops #arBody .ar-btn{border-radius:4px}
body.t-ops #arBody .ar-btn.pri,body.t-ops #arBody .br-wb .pri{background:${A};color:#111;border-color:${A}}
/*x*/body.t-ops .ops-team-x{position:sticky;bottom:0;z-index:5;margin:10px -4px 0;padding:10px;background:${P1}f2;border-top:1px solid ${A}55;display:flex;gap:8px;align-items:center;font-size:12.5px;color:${MU}}
body.t-ops .ops-team b{color:#fff}body.t-ops .ops-team .w{color:#fca5a5}
`;document.head.appendChild(s);
})();
