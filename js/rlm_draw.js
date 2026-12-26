/* rlm_draw.js — draws the operators of REALISM. Universe: PCM_REALISM_ARENA.
   One figure, standing, 200 x 470. The portrait is a piece of the same figure, so face, helmet and vest are the same in both. Everything is put together from parts named in rlm_factions_data.js:
   v = { g, sk, hr, hc, br, ag, bd | cov, ey, hd | cm, c, top, leg | ves, vc, po, bag, rad, gl, bt, kn, ex | pt }.  RLMDRAW.svg(v, 'face' | 'bust' (wider, for the large picture) | 'body', F) → data address. Nothing here is after a photo, a unit or anybody else's figure. */
(function(){'use strict';
const SK=['#efc9ab','#d9a883','#c08a62','#9a6a47','#6f4a32','#4d3325'],HC=['#1d1916','#3a2a1f','#5e432c','#8b6a42','#b99a68','#7b7a78','#8c4a2b','#c9c6c0'];
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join(''),dk=(c,t=.3)=>mix(c,'#0a0c0d',t),lt=(c,t=.2)=>mix(c,'#ffffff',t);
/* a small generator with a fixed start, so that a pattern is always the same */
const rnd=s=>()=>{s=Math.imul(s^s>>>15,1|s);s^=s+Math.imul(s^s>>>7,61|s);return((s^s>>>14)>>>0)/4294967296};
/* cloth. c = colours, ground first */
const CAM={
 plain:()=>'',
 multi:(c,r)=>{let o='';for(let i=0;i<26;i++){const x=r()*60,y=r()*60,w=5+r()*12,h=2.5+r()*5;o+=`<path d="M${x} ${y}q${w/2} ${-h} ${w} 0q${w*.3} ${h} ${-w*.2} ${h*1.2}q${-w*.5} ${h*.5} ${-w*.8} ${-h*1.2}z" fill="${c[1+i%(c.length-1)]}" fill-opacity="${.55+r()*.4}"/>`}return o},
 wood:(c,r)=>{let o='';for(let i=0;i<15;i++){const x=r()*60,y=r()*60,w=9+r()*14;o+=`<path d="M${x} ${y}c${w*.3} ${-w*.6} ${w*.9} ${-w*.1} ${w} ${w*.2}c${w*.1} ${w*.4} ${-w*.4} ${w*.3} ${-w*.5} ${w*.6}c${-w*.4} ${w*.1} ${-w*.7} ${-w*.4} ${-w*.5} ${-w*.8}z" fill="${c[1+i%(c.length-1)]}"/>`}return o},
 digi:(c,r)=>{let o='';for(let i=0;i<120;i++){const x=Math.floor(r()*20)*3,y=Math.floor(r()*20)*3,w=3*(1+Math.floor(r()*3)),h=3*(1+Math.floor(r()*2));o+=`<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="${c[1+i%(c.length-1)]}"/>`}return o},
 splint:(c,r)=>{let o='';for(let i=0;i<18;i++){const x=r()*60,y=r()*60,a=8+r()*16,b=r()*14-7;o+=`<path d="M${x} ${y}l${a} ${b}l${-a*.4} ${7+r()*7}z" fill="${c[1+i%(c.length-1)]}"/>`}return o},
 tiger:(c,r)=>{let o='';for(let i=0;i<14;i++){const y=i*4.4+r()*2,x=r()*30-6;o+=`<path d="M${x} ${y}q14 -5 ${24+r()*22} 1q-16 -1 ${-(24+r()*14)} 2.4z" fill="${c[1+i%(c.length-1)]}"/>`}return o},
 rip:(c)=>{let o='';for(let i=0;i<60;i+=5)o+=`<path d="M0 ${i}h60M${i} 0v60" stroke="${c[1]||'#000'}" stroke-width=".5" stroke-opacity=".5"/>`;return o},
 plaid:(c)=>{let o='';for(let i=0;i<60;i+=12)o+=`<path d="M0 ${i}h60M${i} 0v60" stroke="${c[1]}" stroke-width="4" stroke-opacity=".55"/><path d="M0 ${i+6}h60M${i+6} 0v60" stroke="${c[2]||c[1]}" stroke-width="1" stroke-opacity=".7"/>`;return o}};
/* ---- parts. K = what they need: v, S (cloth of the shirt), T (cloth of the trousers), V (vest), A (second vest colour), M (metal/strap), sk, F (faction: mark, col) ---- */
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,L=(d,s,w=1.4,x='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" ${x}/>`,R=(x,y,w,h,f,r=1.5,z='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${z}/>`,SH='#000';
const both=(f)=>f+`<g transform="matrix(-1 0 0 1 200 0)">${f}</g>`;
const LEGS={
 fatigue:K=>both(P('M99 232L64 230C60 285 64 330 67 392L93 392C95 335 98 290 100 252z',K.T)+P('M64 230C60 285 64 330 67 392L74 392C71 330 70 285 74 231z',SH,'fill-opacity=".22"')+R(60,280,15,30,K.T,2,'stroke="#0006" stroke-width="1"')+L('M60 287h15','#0006',1))+L('M100 236v22','#0007'),
 slim:K=>both(P('M99 232L67 230C65 290 70 335 72 394L91 394C93 335 97 290 100 250z',K.T)+P('M67 230C65 290 70 335 72 394L78 394C75 330 74 285 76 231z',SH,'fill-opacity=".22"'))+L('M76 252l12 4M124 252l-12 4','#0006'),
 cargo:K=>both(P('M99 232L62 230C56 285 58 330 62 390Q79 398 95 390C96 335 98 290 100 252z',K.T)+P('M62 230C56 285 58 330 62 390l8 3C66 330 66 285 73 231z',SH,'fill-opacity=".22"')+R(55,272,18,36,K.T,2,'stroke="#0007" stroke-width="1.2"')+P('M55 272h18v9l-9 3-9-3z',SH,'fill-opacity=".25"')+L('M66 372q14 6 27 0','#0005')),
 armor:K=>both(P('M99 232L63 230C59 285 63 330 66 392L94 392C96 335 98 290 100 252z',K.T)+P('M66 246q15-6 27 1l-3 48q-11 5-21 0z',K.V,'stroke="#0007"')+L('M68 262h23M68 278h22','#0007',1.2)+P('M69 334q11-5 21 0l-2 46q-9 4-17 0z',K.V,'stroke="#0007"')),
 jean:K=>both(P('M99 232L66 230C64 290 68 335 70 396L92 396C94 335 97 290 100 250z',K.T)+L('M70 240q8 8 18 6','#0006')+L('M71 236v158','#ffffff22',.8)+L('M70 390h22','#0005',2))};
const BOOT={low:(K,c)=>both(P('M69 390h25v22q3 14-2 16H64q-8-1-3-12l8-10z',c)+P('M59 424h36v5H60z',SH,'fill-opacity=".5"')+L('M72 398h18M72 404h18M71 410h19',lt(c,.25),1)),
 high:(K,c)=>both(P('M67 368h27v44q3 14-2 16H63q-8-1-3-12l7-10z',c)+P('M58 424h37v5H59z',SH,'fill-opacity=".5"')+L('M71 376h19M71 384h19M71 392h19M71 400h19M70 408h20',lt(c,.22),1)),
 shoe:(K,c)=>both(P('M70 398h23v14q3 14-2 16H64q-8-1-3-11l9-9z',c)+P('M60 423h35v6H61z','#cfcac0')+L('M74 406l14 3M74 411l14 2','#eee',1)),
 over:(K,c)=>both(P('M65 374h30v38q4 15-1 17H60q-9-1-4-13l9-10z',c)+P('M56 423h40v7H57z',SH,'fill-opacity=".55"')+L('M67 382h26M66 396h28',lt(c,.18),2.5))};
const KNEE={no:()=>'',pad:K=>both(P('M65 312q14-7 28 0l-2 22q-12 7-24 0z',K.M)+P('M69 316q10-4 20 0l-2 13q-8 4-16 0z',lt(K.M,.14))),shell:K=>both(P('M64 308q15-8 30 0v14q-3 15-15 17-12-2-15-17z',dk(K.V,.2),'stroke="#0008"')+L('M68 318h22',lt(K.V,.15)) ),one:K=>P('M65 312q14-7 28 0l-2 22q-12 7-24 0z',K.M)};
/* body: shirt and arms */
const w9=(v)=>v.bd===2?6:v.bd===0?-5:0;
const TOP={
 combat:K=>{const w=w9(K.v);return both(P(`M${60-w} 112C${48-w} 122 ${44-w} 160 ${44-w} 186L${40-w} 232L${56-w} 236L${64-w} 190L70 150z`,K.S)+P(`M${60-w} 112C${48-w} 122 ${44-w} 160 ${44-w} 186L${40-w} 232l5 1L${52-w} 186C${52-w} 160 ${54-w} 130 ${66-w} 116z`,SH,'fill-opacity=".22"')+L(`M${44-w} 184q10 6 20 4`,'#0006')+R(48-w,132,14,18,K.S,1,'stroke="#0005"'))+P(`M${60-w} 112Q80 100 86 98h28q6 2 ${26+w} 14l-6 122q-34 8-68 0z`,K.S2||K.S)},
 rolled:K=>{const w=w9(K.v);return both(P(`M${44-w} 178L${40-w} 230L${54-w} 234L${63-w} 184z`,K.sk)+P(`M${44-w} 178L${40-w} 230l5 1L${51-w} 182z`,SH,'fill-opacity=".2"')+P(`M${60-w} 112C${48-w} 122 ${43-w} 156 ${42-w} 182q12 6 23 3L70 150z`,K.S)+R(41-w,175,24,10,lt(K.S0,.08),3,'stroke="#0004"'))+P(`M${60-w} 112Q80 100 86 98h28q6 2 ${26+w} 14l-6 122q-34 8-68 0z`,K.S)},
 tee:K=>{const w=w9(K.v);return both(P(`M${46-w} 150L${40-w} 230L${54-w} 234L${65-w} 160z`,K.sk)+P(`M${46-w} 150L${40-w} 230l5 1L${53-w} 154z`,SH,'fill-opacity=".2"')+P(`M${60-w} 112C${49-w} 120 ${45-w} 140 ${44-w} 158q12 6 23 3L71 140z`,K.S))+P(`M${60-w} 112Q80 100 86 98h28q6 2 ${26+w} 14l-6 122q-34 8-68 0z`,K.S)+(K.v.sk<5&&K.v.ex==='ink'?L(`M${48-w} 170l9 5l-7 7l8 6l-8 8`,'#2b3a44',2.4):'')},
 jacket:K=>{const w=w9(K.v)+3;return both(P(`M${60-w} 110C${46-w} 122 ${42-w} 160 ${42-w} 186L${39-w} 232L${57-w} 236L${66-w} 190L70 150z`,K.S)+P(`M${60-w} 110C${46-w} 122 ${42-w} 160 ${42-w} 186L${39-w} 232l6 1L${51-w} 186C${51-w} 160 ${54-w} 130 ${66-w} 116z`,SH,'fill-opacity=".25"')+R(39-w,222,19,10,dk(K.S0,.25),3))+P(`M${60-w} 110Q80 98 86 95h28q6 3 ${26+w} 15l-5 138q-35 8-70 0z`,K.S)+L('M100 100v148','#0008',2)+P('M84 94l16 14 16-14 5 12-15 18-6-10-6 10-15-18z',lt(K.S0,.07),'stroke="#0005"')},
 smock:K=>{const w=w9(K.v)+4;return both(P(`M${60-w} 110C${46-w} 122 ${42-w} 160 ${42-w} 186L${39-w} 230L${57-w} 236L${66-w} 190L70 150z`,K.S)+P(`M${60-w} 110C${46-w} 122 ${42-w} 160 ${42-w} 186L${39-w} 230l6 1L${51-w} 186C${51-w} 160 ${54-w} 130 ${66-w} 116z`,SH,'fill-opacity=".22"')+L(`M${42-w} 186q12 7 23 4`,'#0006'))+P(`M${60-w} 110Q80 98 86 96h28q6 2 ${26+w} 14l4 156q-44 12-88 0z`,K.S)+L('M100 104v164','#0006',2)+both(R(62,238,26,22,K.S,2,'stroke="#0006"')+P('M62 238h26v7H62z',SH,'fill-opacity=".2"'))},
 hood:K=>TOP.jacket(K)+P('M66 104C72 88 80 84 100 84s28 4 34 20c-8 12-18 16-34 16s-26-4-34-16z',dk(K.S0,.18),'stroke="#0006"')};
const VEST={none:()=>'',
 plate:K=>P('M72 108l8-4v14h40v-14l8 4 4 26v62H68v-62z',K.V,'stroke="#0008"')+both(P('M72 108l8-6 6 2v20l-14 4z',dk(K.V,.12)))+P('M76 122h48v24H76z',lt(K.V,.06),'stroke="#0005"')+L('M76 130h48M76 138h48','#0005',1.2),
 heavy:K=>P('M64 106l16-8v18h40v-18l16 8 5 30v72H59v-72z',K.V,'stroke="#0009"')+both(P('M56 112q-9 8-9 28l16 6 6-30z',dk(K.V,.08),'stroke="#0008"'))+P('M84 100h32l4 10q-20 10-40 0z',dk(K.V,.16),'stroke="#0008"')+P('M76 206h48l-5 34q-19 8-38 0z',dk(K.V,.08),'stroke="#0008"')+L('M70 124h60M70 132h60','#0005',1.3),
 rig:K=>both(P('M72 104l9-4 5 44h-9z',K.V))+P('M66 144h68v44q-34 6-68 0z',K.V,'stroke="#0008"')+L('M66 152h68','#0006'),
 low:K=>P('M76 108l8-4 4 14h24l4-14 8 4 2 28v50q-26 6-52 0v-50z',K.V,'stroke="#0008"')+L('M76 136h48','#0005')+both(P('M74 150h5v24h-5z',dk(K.V,.25))),
 bib:K=>both(L('M80 102L78 176',K.V,6)+L('M66 168h34',K.V,7))+R(64,166,72,12,K.V,2,'stroke="#0007"'),
 soft:K=>P('M70 108q14 4 16-6h28q2 10 16 6l3 28v62q-33 8-66 0v-62z',K.V,'stroke="#0008"')+L('M100 118v80','#0006',1.5)+both(R(74,126,18,14,lt(K.V,.06),2,'stroke="#0005"')),
 cover:K=>P('M78 112h44l3 72q-25 5-50 0z',dk(K.S0,.32),'fill-opacity=".75"')+both(L('M80 112l-2-10',dk(K.S0,.4),6))};
const mag=(x,y,c,h=22)=>R(x,y,12,h,c,1.5,'stroke="#0008"')+R(x+1.5,y-4,9,6,'#1b1e20',1)+L(`M${x} ${y+7}h12`,'#0006',1.2);
const POU={none:()=>'',
 three:K=>[79,94,109].map(x=>mag(x,158,K.A)).join(''),
 four:K=>[70,85.5,101,116.5].map(x=>mag(x,158,K.A)).join(''),
 dbl:K=>[79,94,109].map(x=>mag(x,154,K.A,16)+mag(x,176,dk(K.A,.12),16)).join(''),
 util:K=>R(72,154,22,24,K.A,2,'stroke="#0008"')+P('M72 154h22v8H72z',SH,'fill-opacity=".22"')+mag(100,158,K.A)+mag(115,158,K.A),
 saw:K=>both(R(68,154,28,30,K.A,3,'stroke="#0008"')+P('M68 154h28v11l-14 4-14-4z',SH,'fill-opacity=".25"')),
 med:K=>R(74,152,30,28,K.A,2,'stroke="#0008"')+R(86,157,6,18,'#c9c3b4',.5)+R(80,163,18,6,'#c9c3b4',.5)+mag(110,158,K.A),
 grens:K=>[70,82,94,106,118].map(x=>R(x,156,10,17,K.A,3,'stroke="#0008"')+R(x+2,152,6,6,'#8d7a3c',2)).join(''),
 pist:K=>[82,92,102,112].map(x=>R(x,164,8,16,K.A,1.2,'stroke="#0008"')).join(''),
 tab:K=>R(76,152,34,24,'#15191b',2,'stroke="#0009"')+R(79,155,28,18,'#22424a',1)+L('M82 160l7 6 6-3 8 5','#7fd0c0',1.2)+mag(114,158,K.A)};
const BAG={none:()=>'',
 assault:K=>P('M62 104q38-22 76 0l8 78H54z',dk(K.V,.28)),
 ruck:K=>P('M50 82q50-24 100 0l10 128H40z',dk(K.V,.3))+R(44,72,112,20,dk(K.V,.2),9,'stroke="#0007"')+L('M66 72v20M134 72v20','#0008',3),
 radio:K=>P('M60 98q40-20 80 0l6 84H54z',dk(K.V,.3))+L('M136 104L150 14','#15181a',2.4)+L('M62 104L56 42','#15181a',1.8),
 tube:K=>P('M62 104q38-22 76 0l8 78H54z',dk(K.V,.28))+`<g transform="rotate(24 140 90)">${R(132,24,15,120,'#3c4238',4,'stroke="#0008"')}${R(131,24,17,9,'#23282a',2)}</g>`,
 sling:K=>P('M120 120l34 10-4 62-34-6z',dk(K.V,.2),'stroke="#0007"'),
 roll:K=>P('M62 104q38-22 76 0l8 78H54z',dk(K.V,.28))+R(56,76,88,17,K.A,8,'stroke="#0007"')+L('M74 76v17M126 76v17','#0008',2.5),
 water:K=>P('M70 96q30-14 60 0l4 80H66z',dk(K.V,.26))+L('M124 104q10 22-8 34','#1a1d1f',3)};
const strapL=K=>K.v.ves==='none'||K.v.ves==='cover'?both(L('M74 104q-6 30 -2 62',dk(K.V,.2),6)):'';
const RAD={none:()=>'',l:K=>R(126,126,12,24,'#1b1f21',2,'stroke="#0009"')+L('M129 126V84','#1b1f21',2)+L('M128 130h8','#5d6a6c',1),r:K=>R(62,126,12,24,'#1b1f21',2,'stroke="#0009"')+L('M71 126V92','#1b1f21',2),mic:K=>L('M120 122q12 -6 6 -34','#15181a',1.6)+R(112,116,11,13,'#1b1f21',2),two:K=>RAD.l(K)+RAD.r(K),ear:()=>L('M80 70q-5 14 4 32','#c9c2b0',1)};
const HANDS=(K,k)=>{const w=w9(K.v),c={no:K.sk,tan:'#8d7756',blk:'#1f2325',grn:'#4b5341',half:'#23272a',hard:'#2b2f31',gry:'#5a6063'}[k]||K.sk;return both(P(`M${39-w} 229q8 4 18 3l1 14q-1 16-9 18-9-1-10-12-3-12 0-23z`,k==='half'?K.sk:c,'stroke="#0005"')+(k==='half'?P(`M${39-w} 229q8 4 18 3l1 11q-10 3-20 0z`,c):'')+(k==='hard'?P(`M${41-w} 236h13v7h-13z`,lt(c,.2)):'')+L(`M${46-w} 246v13M${51-w} 246v12`,'#0005',1))};
const BELT=(K)=>P('M66 226q34 8 68 0v11q-34 8-68 0z',K.M)+R(93,229,14,9,lt(K.M,.2),1.5);
const EX={none:()=>'',ink:()=>'',
 hol:K=>P('M132 238l14 2-2 36-12-1z','#1c2022','stroke="#0009"')+P('M134 228l10 2v14l-10-2z','#101314')+L('M126 262h20',K.M,3),
 leg:K=>R(54,250,20,30,K.A,2,'stroke="#0008"')+L('M56 260h16','#0006')+L('M58 286h34M58 246h34',K.M,2.4),
 med:K=>R(126,240,24,26,K.A,3,'stroke="#0008"')+R(135,245,6,16,'#d8d2c2',.5)+R(130,250,16,6,'#d8d2c2',.5),
 ram:K=>R(134,232,10,56,'#2d3235',3,'stroke="#0009"')+R(129,226,20,10,'#4a5053',2),
 cut:K=>L('M136 236l8 54M146 236l-10 54','#7d3a2a',4)+P('M134 230l6-14 6 14z','#3b4042'),
 cable:K=>`<circle cx="143" cy="256" r="13" fill="none" stroke="#33383a" stroke-width="5"/><circle cx="143" cy="256" r="8" fill="none" stroke="#4d5456" stroke-width="2"/>`,
 rope:K=>`<g fill="none" stroke="#7a6b4d" stroke-width="3"><ellipse cx="142" cy="258" rx="10" ry="16"/><ellipse cx="144" cy="258" rx="7" ry="13"/></g>`,
 spot:K=>L('M86 104q-6 40 4 46M114 104q6 40-4 46','#1b1e20',2)+R(86,146,13,17,'#23282a',3)+R(101,146,13,17,'#23282a',3)+R(96,148,8,8,'#2f3537',1),
 drone:K=>R(126,238,28,18,'#2a3033',4,'stroke="#0009"')+L('M126 238l-6-6M154 238l6-6','#2a3033',3)+`<circle cx="140" cy="248" r="4" fill="#6fa3b0"/>`,
 lamp:K=>R(116,106,8,20,'#24292b',2,'stroke="#0009"')+R(116,104,8,5,'#c9c08a',1),
 knife:K=>R(70,112,6,26,'#181b1c',1.5,'stroke="#000"')+R(70,136,6,10,'#4d463a',1),
 belt:K=>`<g>${[...Array(17)].map((_,i)=>{const t=i/16,x=72+t*62,y=112+t*74;return `<rect x="${x-4}" y="${y-2.6}" width="12" height="4" rx="1.6" transform="rotate(-42 ${x} ${y})" fill="#a68a3d" stroke="#5b4a1e" stroke-width=".7"/>`}).join('')}</g>`,
 shell:K=>[0,1,2,3,4,5].map(i=>R(70+i*6,186,5,14,i%2?'#8b2d25':'#a03a2f',1.4)+R(70+i*6,196,5,4,'#b99a4a',1)).join(''),
 poncho:K=>P('M50 118q50-26 100 0l10 74q-30 12-60 2-34 12-62-2z',K.S,'stroke="#0006"')+L('M100 104v90','#0005'),
 scarf:K=>P('M76 92q24 14 48 0l6 16q-14 14-30 14t-30-14z',K.A,'stroke="#0005"')+L('M78 100q22 12 44 0M80 110q20 10 40 0','#0004',1.6),
 cape:K=>P('M52 112q48-24 96 0l8 40-10-6-6 14-10-10-8 14-10-12-12 12-10-12-10 14-8-12-10 12-6-14-14 6z',K.A,'stroke="#0005"'),
 map:K=>R(62,244,22,28,'#2f3532',2,'stroke="#0009"')+R(64.5,247,17,21,'#a9a27e',.5)+L('M66 254l7 5 6-7M66 262l12 2','#5c6b46',1.2),
 mask:K=>R(52,248,22,26,K.A,9,'stroke="#0008"')+L('M56 256h14','#0006')};
/* ---- head: centre 100, 66; chin at 92 ---- */
const HEAD=(K)=>{const v=K.v,s=K.sk,f=v.g==='f',a=v.fs||0,jw=[21,23,19.5,22][a%4]-(f?2:0),ch=[92,93,94,91][a%4]-(f?1:0);return P('M88 84h24v18q-12 9-24 0z',dk(s,.22))+both(P('M78 62q-6-2-5 6 1 8 7 8z',dk(s,.1)))+P(`M${100-jw} 60C${100-jw} 34 ${100+jw} 34 ${100+jw} 60C${100+jw} 72 ${100+jw-4} 82 ${108} ${ch-2}Q100 ${ch+3} 92 ${ch-2}C${100-jw+4} 82 ${100-jw} 72 ${100-jw} 60z`,s)+P(`M${100+jw} 60C${100+jw} 72 ${100+jw-4} 82 108 ${ch-2}Q104 ${ch+1} 100 ${ch+.5}C108 82 110 72 109 58z`,SH,'fill-opacity=".09"')};
const FACE=(K)=>{const v=K.v,s=K.sk,f=v.g==='f',a=v.fs||0,by=[57,56,58,56.5][a%4],bw=f?1.6:2.6,bc=v.hc===7||v.hc===4?dk(K.hc,.25):K.hc,ey=['#4a3424','#3f5a4a','#4b6272','#2a211b'][(v.sk+a)%4],nz=[0,1.2,-1,2][a%4],mw=[6,7,5.4,6.6][a%4];
 return both(L(`M84 ${by}q5-3 11 ${f?-.4:.4}`,bc,bw,'stroke-linecap="round"')+P(`M84.5 63q5-4 10.5 0-5 3-10.5 0z`,'#f3efe8')+`<circle cx="90" cy="62.6" r="1.9" fill="${ey}"/><circle cx="90" cy="62.6" r=".9" fill="#0b0b0b"/>`+L(`M84 62.6q5-4 11 .2`,'#1c1512',f?1.5:1.1)+L('M85.5 66.4q4 1.6 8 .3',dk(s,.28),.8)+(v.ag>1?L('M82 65l-3 1.6M86 69q4 2 8 0',dk(s,.35),.8):''))
  +L(`M98.6 62q-1.6 7-${2.4+nz*.3} 10.4q2.6 2.4 7.2 0`,dk(s,.34),1.1)+L(`M${100-mw} 81q${mw} ${a%2?1.6:.4} ${mw*2} 0`,dk(s,.52),1.3)+P(`M${100-mw+1} 81.4q${mw-1} ${f?4.4:3} ${mw*2-2} 0z`,f?mix(s,'#8d3b34',.42):mix(s,'#7a3d34',.24))+(v.ag>1?L(`M90 73q-3 4-3 8M110 73q3 4 3 8`,dk(s,.3),.9)+L('M90 48q10-2 20 0M91 51.6q9-1.6 18 0',dk(s,.26),.8):'')+(v.sc?[L('M111 52l-4 17',mix(s,'#fff',.35),1.3),L('M86 70l9 7',mix(s,'#fff',.35),1.3),L('M104 79l7 9',mix(s,'#fff',.35),1.3)][v.sc-1]:'')+(v.fk?`<g fill="${dk(s,.3)}" fill-opacity=".5"><circle cx="88" cy="71" r=".7"/><circle cx="92" cy="73" r=".7"/><circle cx="108" cy="73" r=".7"/><circle cx="112" cy="71" r=".7"/><circle cx="96" cy="70" r=".6"/></g>`:'')};
const BEARD={no:()=>'',stub:K=>P('M79.5 70q2 16 12 22 8.500 4 17 0 10-6 12-22-3 6-8 6-6-3-12.500-3T87 76q-5 0-7.500-6z',K.hc,'fill-opacity=".28"'),full:K=>P('M78.500 64q0 22 11 30 10.500 6 21 0 11-8 11-30-2 10-8 11-6-3-13.500-3T86.500 75q-6-1-8-11z',K.hc)+L('M94 81.500q6 1.400 12 0',dk(K.hc,.5),1.4),must:K=>P('M91 79q4-5 9-3 5-2 9 3-4 1-9 0-5 1-9 0z',K.hc),goat:K=>P('M90.500 79q9.500-6 19 0 1.500 7-1.500 12-8 6-16 0-3-5-1.500-12zM94 80.500q-.5 3 1.500 4.600 4.500 1.600 9 0 2-1.600 1.500-4.600-6-2.600-12 0z',K.hc,'fill-rule="evenodd"'),long:K=>P('M78.500 64q-1 24 10 34 11.500 12 23 0 11-10 10-34-2 10-8 11-6-3-13.500-3T86.500 75q-6-1-8-11z',K.hc)+L('M94 81.500q6 1.400 12 0M96 90l1 9M104 90l-1 9',dk(K.hc,.4),1.2)};
const HAIR={bald:()=>'',buzz:K=>P('M78.500 58C76 34 88 32 100 32s24 2 21.500 26q-2-12-6-15-15-4-31 0-4 3-6 15z',K.hc,'fill-opacity=".72"'),crop:K=>P('M77.500 60C74 32 86 28 101 28s25 5 21.500 32q-2-10-5-14-17-6-34 0-4 4-6 14z',K.hc),side:K=>P('M77.500 60C73 30 86 25 102 26s24 8 20.500 34q-2-11-5-15-18 2-30-6-5 6-10 21z',K.hc),curl:K=>P('M77 62q-6-6-2-12-3-9 5-13 3-9 12-8 9-6 16 0 9-1 11 8 7 4 4 13 4 6-1 12-1-12-6-16-16-5-32 0-5 4-7 16z',K.hc),bun:K=>`<circle cx="100" cy="26" r="8" fill="${dk(K.hc,.15)}"/>`+P('M77.500 60C74 32 86 29 100 29s26 3 22.500 31q-2-12-8-15-6-6-14.500-6t-14.500 6q-6 3-8 15z',K.hc),pony:K=>P('M116 50q16 6 10 44-4 8-8 2 6-24-6-40z',dk(K.hc,.15))+HAIR.side(K),bob:K=>P('M76 84C68 36 82 27 100 27s32 9 24 57q-6 2-7-2 3-22-3-34-14 0-24-6-6 6-8 18-1 12 1 22-1 4-7 2z',K.hc),braid:K=>P('M80 82q-8 20-2 34 6 2 6-4-4-14 2-28z',dk(K.hc,.1))+L('M78 92l6 4M76 100l7 4M77 108l6 3','#0006')+HAIR.crop(K),tail:K=>P('M84 40q-14 20-8 56 6 4 7-2-2-24 5-40zM116 40q14 20 8 56-6 4-7-2 2-24-5-40z',dk(K.hc,.12))+HAIR.bun(K),hawk:K=>HAIR.buzz(K)+P('M93 42q-2-20 7-20t7 20q-7-3-14 0z',K.hc),dread:K=>[74,79,117,122].map(x=>L(`M${x+2} 50q-3 26 0 44`,K.hc,4.6,'stroke-linecap="round"')).join('')+HAIR.curl(K)};
/* what is over the face */
const COV={no:()=>'',
 bala:K=>P('M78 58q-3 26 10 37 12 8 24 0 13-11 10-37-10-4-22-4t-22 4z',K.B)+P('M82 58q18-6 36 0l-1 9q-17 5-34 0z',K.sk)+L('M90 78q10 3 20 0','#0005',1),
 half:K=>P('M79 68q21 6 42 0 1 18-10 27-11 7-22 0-11-9-10-27z',K.B)+L('M84 76q16 5 32 0M87 84q13 4 26 0','#0005',1),
 shem:K=>P('M76 70q24-8 48 0 4 16-4 28-2 12-20 16-18-4-20-16-8-12-4-28z',K.A)+L('M78 78q22 9 44 0M80 88q20 9 40 0M84 98q16 7 32 0','#0005',1.4)+L('M80 74l8 24M120 74l-8 24','#ffffff22',1.2),
 resp:K=>P('M86 70q14-5 28 0l4 12q-4 13-18 14-14-1-18-14z','#2b3033','stroke="#0008"')+both(`<circle cx="84" cy="86" r="7.500" fill="#1b1f21"/><circle cx="84" cy="86" r="4" fill="#454d50"/>`)+R(95,77,10,10,'#161a1b',2)+both(L('M84 74L77 62','#1b1f21',2)),
 gas:K=>P('M78 52q22-9 44 0 3 28-10 40-12 9-24 0-13-12-10-40z','#24292b','stroke="#0009"')+both(P('M82 56q9-4 15 1-1 14-9 14-7-1-6-15z',K.lens)+P('M84 58q4-2 6-1l-4 9q-3-2-2-8z','#ffffff','fill-opacity=".25"'))+`<circle cx="100" cy="85" r="8" fill="#15191a"/><circle cx="100" cy="85" r="5" fill="#3b4245"/>`+`<circle cx="116" cy="84" r="7" fill="#1b1f21"/>`,
 mesh:K=>P('M80 66q20-5 40 0 1 20-10 28-10 6-20 0-11-8-10-28z','#1d2224','stroke="#0009"')+L('M82 72h36M83 78h34M85 84h30M89 90h22M90 66v26M100 65v31M110 66v26',lt('#1d2224',.22),.8),
 plate:K=>P('M79 60q21-7 42 0l1 14q-3 18-14 23h-16q-11-5-14-23z',dk(K.V,.12),'stroke="#0009"')+P('M83 62q17-4 34 0v7q-17 4-34 0z','#0c0f10')+L('M100 72v24M88 80l-3 9M112 80l3 9','#0007',1.2)+both(`<circle cx="91" cy="84" r="1.200" fill="#0009"/><circle cx="91" cy="88" r="1.200" fill="#0009"/>`),
 paint:K=>P('M80 58l40 2v5l-40-1zM82 72l38 4-2 5-35-4zM86 86l26 2-3 4-20-1z',dk(K.V,.35),'fill-opacity=".55"'),
 neck:K=>P('M83 84q17 9 34 0l4 16q-21 13-42 0z',K.B)+L('M84 92q16 7 32 0','#0004',1.2)};
const EYE={no:()=>'',
 gog:K=>P('M79 55q21-5 42 0 3 14-8 16-7 1-10-4h-6q-3 5-10 4-11-2-8-16z','#1a1e20')+both(P('M82 58q8-2 15 0-1 10-9 10t-6-10z',K.lens)+P('M84 59h6l-4 7q-3-2-2-7z','#fff','fill-opacity=".28"'))+L('M79 60l-3-2M121 60l3-2','#1a1e20',4),
 wrap:K=>P('M80 57q20-4 40 0 0 11-10 12-6 0-10-6-4 6-10 6-10-1-10-12z',K.lens)+P('M83 59h9l-5 7q-4-2-4-7z','#fff','fill-opacity=".25"')+L('M80 58l-3 1M120 58l3 1','#111',2.4),
 clear:K=>P('M81 57q19-4 38 0 0 11-9 12-6 0-10-6-4 6-10 6-9-1-9-12z','#cfe3e6','fill-opacity=".28" stroke="#22282a" stroke-width="1.600"')+L('M84 59l5 6','#fff',1.4,'stroke-opacity=".7"'),
 glass:K=>both(R(82.500,57,14.500,11,'#dfeef0',4,'fill-opacity=".2" stroke="#20201e" stroke-width="1.500"')+L('M82.500 60l-5-1','#20201e',1.3))+L('M97 61q3-2 6 0','#20201e',1.4),
 avi:K=>both(P('M83 57h14q0 12-7.500 12T83 57z',K.lens,'stroke="#8b8570" stroke-width="1"'))+L('M97 58.500h6','#8b8570',1.4),
 round:K=>both(`<circle cx="90" cy="62.500" r="7.500" fill="${K.lens}" stroke="#15181a" stroke-width="2"/>`)+L('M97 61q3-1.500 6 0','#15181a',1.6),
 patch:K=>P('M82 56q9-3 15 1-1 12-8 13-7-2-7-14z','#15181a')+L('M97 57l24-9M82 57l-4-3','#15181a',1.6),
 mono:K=>L('M100 48v8','#1b1f21',4)+R(103,55,13,13,'#1b1f21',3)+`<circle cx="109.500" cy="62" r="4.500" fill="#2f5b4e"/>`};
const shellH=(K,c,ear)=>P(ear?'M76 62C70 24 86 20 100 20s30 4 24 42l-7 2q-1-12-5-15-12-5-24 0-4 3-5 15z':'M75 60C69 24 84 19 100 19s31 5 25 41q-4-9-8-11-17-6-34 0-4 2-8 11z',c,'stroke="#0008"')+P('M76 60C71 26 84 20 100 20 84 24 80 36 82 50z','#ffffff','fill-opacity=".1"');
const CAP=(K,c)=>P('M77 52C76 30 86 24 100 24s24 6 23 28q-23-8-46 0z',c,'stroke="#0007"')+P('M74 53q26-13 52 0 3 5-2 6-24-9-48 0-5-1-2-6z',dk(c,.22),'stroke="#0007"')+L('M100 25v18','#0004');
const HS=K=>both(R(71,56,8,19,'#23282a',4,'stroke="#0009"')+R(72.500,60,4,10,'#3f474a',2));
const HD={none:()=>'',
 fast:K=>shellH(K,K.H,1)+R(92,30,16,11,'#1b1f21',2)+both(L('M80 46l-4 14','#1b1f21',4))+HS(K)+L('M80 74q4 16 14 20M120 74q-4 16-14 20','#1b1f21',1.8),
 nvg:K=>HD.fast(K)+P('M90 24h20l3 11H87z','#23282a','stroke="#0009"')+both(R(86,12,11,15,'#15191a',4,'stroke="#0009"')+`<circle cx="91.500" cy="15" r="3.600" fill="#31564a"/>`),
 quad:K=>HD.fast(K)+P('M86 24h28l3 11H83z','#23282a','stroke="#0009"')+both(R(76,13,10,14,'#15191a',4)+R(88,11,10,16,'#15191a',4)+`<circle cx="81" cy="16" r="3" fill="#31564a"/><circle cx="93" cy="14" r="3" fill="#31564a"/>`),
 cover:K=>shellH(K,K.Hc,0)+L('M76 53q24-10 48 0',dk(K.V,.3),4)+L('M80 70q4 18 14 22M120 70q-4 18-14 22','#1b1f21',1.8),
 scrim:K=>shellH(K,K.Hc,0)+[80,86,92,98,104,110,116].map((x,i)=>P(`M${x} ${30+(i*7)%12}l5 9-7 3-3-9zM${x-2} ${46-(i*5)%8}l6 4-3 7-6-3z`,i%2?K.A:dk(K.A,.25))).join(''),
 east:K=>P('M74 62C66 22 84 17 100 17s34 5 26 45q-8-10-26-10t-26 10z',K.Hc,'stroke="#0009"')+P('M74 62q8-10 26-10t26 10l1 5q-9-9-27-9t-27 9z',dk(K.H,.25))+R(96,18,8,9,dk(K.H,.2),1)+L('M80 70q4 18 14 22M120 70q-4 18-14 22','#2a2a22',2),
 visor:K=>HD.east(K)+P('M78 40q22-8 44 0l-2-14q-20-8-40 0z','#7f9698','fill-opacity=".55" stroke="#1b1f21" stroke-width="1.500"'),
 shield:K=>shellH(K,K.H,1)+P('M75 50q25-8 50 0l1 26q-6 20-14 24h-24q-8-4-14-24z','#8fa9ad','fill-opacity=".26" stroke="#15191a" stroke-width="1.800"')+P('M82 54l12-2-8 40-4-6z','#fff','fill-opacity=".16"'),
 cap:K=>CAP(K,K.Hc),capset:K=>CAP(K,K.H)+HS(K)+L('M76 58C76 18 124 18 124 58','#23282a',3.4)+L('M78 72q4 10 14 10','#23282a',1.6),
 back:K=>P('M77 54C76 30 86 24 100 24s24 6 23 30q-23-10-46 0z',K.H,'stroke="#0007"')+L('M80 50q20-8 40 0',dk(K.H,.3),2.4),
 boonie:K=>P('M80 46q-1-20 20-20t20 20z',K.Hc,'stroke="#0007"')+P('M62 50q38-14 76 0 3 6-3 7-35-12-70 0-6-1-3-7z',K.Hc,'stroke="#0007"')+L('M81 44q19-6 38 0',dk(K.V,.3),3),
 beret:K=>P('M76 50q-4-18 14-24 26-6 38 10 6 8-2 12-8-2-12 0-20-6-38 2z',K.Hb,'stroke="#0007"')+P('M76 49q22-9 38-2l-1 4q-18-6-37 2z',dk(K.Hb,.35))+R(84,38,8,8,K.F.col,2),
 beanie:K=>P('M77 54C74 26 86 22 100 22s26 4 23 32q-23-8-46 0z',K.H,'stroke="#0007"')+P('M76 47q24-9 48 0l1 9q-25-9-50 0z',lt(K.H,.09),'stroke="#0005"')+L('M84 46v8M92 44v8M100 43v8M108 44v8M116 46v8','#0004',1),
 hood:K=>P('M66 96C58 34 76 18 100 18s42 16 34 78q-6 6-10 4 6-50-24-54-30 4-24 54-4 2-10-4z',K.S,'stroke="#0007"')+P('M72 94C66 46 82 34 100 34s34 12 28 60',"none",'stroke="#0005" stroke-width="2"'),
 set:K=>HS(K)+L('M76 58C76 22 124 22 124 58','#23282a',3.6)+L('M78 72q4 10 14 10','#23282a',1.6)+R(90,80,6,4,'#15181a',2),
 ush:K=>P('M75 60C70 26 84 20 100 20s30 6 25 40q-5-12-9-14-16-4-32 0-4 2-9 14z','#4d463c','stroke="#0008"')+P('M76 46q24-12 48 0v10q-24-11-48 0z','#6d6354','stroke="#0006"')+both(P('M74 48q-6 14 0 26l7 1q-3-14 1-26z','#6d6354','stroke="#0006"')),
 crew:K=>P('M73 72C64 24 84 18 100 18s36 6 27 54l-9 3q2-20-4-26-14-5-28 0-6 6-4 26z','#26292a','stroke="#0009"')+L('M88 20q-3 14-2 28M100 18v29M112 20q3 14 2 28','#44494a',4)+HS(K),
 band:K=>P('M77 50q23-9 46 0v6q-23-9-46 0z',K.A,'stroke="#0005"')};
const LENS={d:'#1d2529',a:'#9a6b22',b:'#27506a',s:'#6b7f86',r:'#6e2a24',g:'#2c5340'};
const PATCH=(F,x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="${F.sh}" fill="${c?mix(F.dark,'#ffffff',.05):F.dark}" stroke="${c?mix(F.col,F.dark,.55):F.col}" stroke-width="1.400"/><g fill="${c?mix(F.col,F.dark,.45):F.col}" stroke="none">${F.em}</g></g>`;
const cache=new Map();
/* the marks of the five sides, in a square of -10…10 */
function mark(F,size=96){return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 24 24" width="${size}" height="${size}">${PATCH(F,0,0,1)}</svg>`)}
function svg(v,k,F){const id=k+F.id+JSON.stringify(v);if(cache.has(id))return cache.get(id);
 const seed=[...id].reduce((a,c)=>Math.imul(a^c.charCodeAt(0),16777619)>>>0,2166136261),u='f'+seed.toString(36),c=v.c,t=v.t||c,mk=(n,cm,cs)=>`<pattern id="${u}${n}" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="${cs[0]}"/>${(CAM[cm]||CAM.plain)(cs,rnd(seed%9973+n.charCodeAt(0)))}</pattern>`,V=v.vc,A=v.va||lt(V,.07);
 const K={v,F,S:`url(#${u}s)`,S0:c[0],T:`url(#${u}t)`,V,A,M:v.st||dk(V,.35),sk:SK[v.sk],hc:HC[v.hc],B:v.bc||'#23282a',H:v.hh||dk(V,.1),Hc:v.hx?v.hh||c[0]:`url(#${u}s)`,Hb:v.hh||'#3b2b2b',lens:LENS[v.ln||'d']};if(v.S2)K.S2=v.S2;const hid=v.cov==='bala'||v.cov==='gas'||v.cov==='plate',cap9=!['none','band','set','beret','back'].includes(v.hd);
 const bald=cap9||v.hd==='back'||v.hd==='hood',long=['bob','pony','braid','tail','dread'].includes(v.hr);
 const hair=v.cov==='bala'||v.cov==='gas'?'':bald?(long&&v.hd!=='hood'?`<g clip-path="url(#${u}h)">${HAIR[v.hr](K)}</g>`:v.hr==='bald'||v.hd==='hood'?'':both(P('M78 56q-2 8 1 13l3-12z',K.hc,'fill-opacity=".8"'))):(HAIR[v.hr]||HAIR.crop)(K);
 const body=[(BAG[v.bag]||BAG.none)(K),LEGS[v.leg](K),(BOOT[v.bt]||BOOT.low)(K,v.bk||'#3a332b'),(KNEE[v.kn]||KNEE.no)(K),TOP[v.top](K),HANDS(K,v.gl),BELT(K),v.bag!=='none'&&v.bag!=='sling'?strapL(K):'',v.ex==='poncho'?EX.poncho(K):'',(VEST[v.ves]||VEST.none)(K),(POU[v.po]||POU.none)(K),(RAD[v.rad]||RAD.none)(K),v.bag==='sling'?L('M76 104L138 150',K.M,5):'',v.ex!=='poncho'&&v.ex!=='scarf'?(EX[v.ex]||EX.none)(K):'',PATCH(F,v.ves==='none'||v.ves==='bib'||v.ves==='rig'?117:100,v.ves==='none'||v.ves==='bib'||v.ves==='rig'?128:v.ves==='heavy'?122:128,v.ves==='none'||v.ves==='bib'||v.ves==='rig'?.62:.68,v.low),PATCH(F,53-w9(v),142,.62,v.low)].join('');
 const head=[HEAD(K),v.cov==='gas'?'':FACE(K),hid?'':(BEARD[v.br]||BEARD.no)(K),hair,(COV[v.cov]||COV.no)(K),v.cov==='gas'||v.cov==='plate'?'':(EYE[v.ey]||EYE.no)(K),(HD[v.hd]||HD.none)(K),v.ex==='scarf'?EX.scarf(K):''].join('');
 const g=v.gh?`<g transform="translate(100 430) scale(${v.gh} ${v.gh}) translate(-100 -430)">`:'<g>',box=k==='face'?'44 4 112 140':k==='bust'?'14 -6 172 168':'20 0 160 440',[W,H]=k==='face'?[360,450]:k==='bust'?[688,672]:[400,1100],[bx,by,bw,bh]=box.split(' ').map(Number);
 const o='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="${W}" height="${H}"><defs>${mk('s',v.cm,c)}${mk('t',v.tm||v.cm,t)}<linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${F.bg[0]}"/><stop offset="1" stop-color="${F.bg[1]}"/></linearGradient><linearGradient id="${u}l" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#fff" stop-opacity=".10"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient><clipPath id="${u}h"><path d="M40 56h120v80H40z"/></clipPath></defs>${k!=='body'?`<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="url(#${u}b)"/><g opacity=".1">${PATCH(F,100,62,5.4)}</g>`:'<ellipse cx="100" cy="428" rx="58" ry="8" fill="#000" fill-opacity=".38"/>'}${g}${body}${head}</g>${k!=='body'?`<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="url(#${u}l)"/>`:''}</svg>`);cache.set(id,o);return o}
window.RLMDRAW={svg,mark,PARTS:{hd:Object.keys(HD),cov:Object.keys(COV),ey:Object.keys(EYE),hr:Object.keys(HAIR),br:Object.keys(BEARD),ves:Object.keys(VEST),po:Object.keys(POU),bag:Object.keys(BAG),top:Object.keys(TOP),leg:Object.keys(LEGS),bt:Object.keys(BOOT),kn:Object.keys(KNEE),ex:Object.keys(EX),rad:Object.keys(RAD),cm:Object.keys(CAM)}};
})();
