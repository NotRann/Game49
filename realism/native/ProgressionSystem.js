/* Realism native simulation. ProgressionSystem. */
import { MS } from './state.js';
import { $ } from './util.js';

/* ================= end ================= */
export function endMatch(){if(MS.G.over)return;MS.G.over=1;const p=MS.G.p,win=MS.G.mode==='ls'?MS.G.p.k>=10:MS.G.A>MS.G.B||MS.G.A>=MS.G.lim&&MS.G.A>=MS.G.B,draw=MS.G.mode==='ls'?false:MS.G.A===MS.G.B&&MS.G.A<MS.G.lim;
 setTimeout(()=>{$('eT').textContent=MS.G.mode==='ls'?'จบการยืนหยัด · ฆ่าได้ '+p.k+' คน':MS.G.ffa?(win?'ชนะ':'แพ้')+' · อันดับ '+([...MS.G.acts].sort((x,y)=>(MS.G.mode==='gg'?(y.ggi||0)-(x.ggi||0):y.k-x.k)).indexOf(p)+1)+'/'+MS.G.acts.length:draw?'เสมอ':win?'ชนะ · '+MS.G.A+' : '+MS.G.B:'แพ้ · '+MS.G.A+' : '+MS.G.B;const acc=p.shots?Math.round(p.hits/p.shots*100):0;
  $('eR').innerHTML=[['คิล',p.k],['ตาย',p.d],['ดาเมจ',Math.round(p.dmg)],['แม่นยำ',acc+'%'],['ยิงหัว',p.heads],['กล่องที่เก็บ',p.nCrate||0]].map(([a,b])=>'<div><b>'+b+'</b><small>'+a+'</small></div>').join('');
  $('eP').textContent=MS.CFG.demo?'':'ผลถูกส่งเข้าสู่ยศและค่าประสบการณ์ของเกม';$('sEnd').classList.add('on');
  try{parent.postMessage({rlm:'end',res:{win:win&&!draw,draw,k:p.k,d:p.d,dmg:Math.round(p.dmg),heads:p.heads,A:MS.G.A,B:MS.G.B,wep:p.kit.p}},'*')}catch(e){}},900)}
