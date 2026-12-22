/* Realism native simulation. Hit feedback and the result screen (page elements). The rules are in CombatSystem and ProgressionSystem. */
import { MS } from './state.js';
import { $ } from './util.js';

/* end screen, then the result goes to the parent page (rewards, rank) */
export function showResult(win,draw){const p=MS.G.p;
 setTimeout(()=>{$('eT').textContent=MS.G.mode==='ls'?'จบการยืนหยัด · ฆ่าได้ '+p.k+' คน':MS.G.ffa?(win?'ชนะ':'แพ้')+' · อันดับ '+([...MS.G.acts].sort((x,y)=>(MS.G.mode==='gg'?(y.ggi||0)-(x.ggi||0):y.k-x.k)).indexOf(p)+1)+'/'+MS.G.acts.length:draw?'เสมอ':win?'ชนะ · '+MS.G.A+' : '+MS.G.B:'แพ้ · '+MS.G.A+' : '+MS.G.B;const acc=p.shots?Math.round(p.hits/p.shots*100):0;
  $('eR').innerHTML=[['คิล',p.k],['ตาย',p.d],['ดาเมจ',Math.round(p.dmg)],['แม่นยำ',acc+'%'],['ยิงหัว',p.heads],['กล่องที่เก็บ',p.nCrate||0]].map(([a,b])=>'<div><b>'+b+'</b><small>'+a+'</small></div>').join('');
  $('eP').textContent=MS.CFG.demo?'':'ผลถูกส่งเข้าสู่ยศและค่าประสบการณ์ของเกม';$('sEnd').classList.add('on');
  try{parent.postMessage({rlm:'end',res:{win:win&&!draw,draw,k:p.k,d:p.d,dmg:Math.round(p.dmg),heads:p.heads,A:MS.G.A,B:MS.G.B,wep:p.kit.p}},'*')}catch(e){}},900)}
/* damage number in the middle of the screen, red edge when hit, white flash */
export function hitMarker(d,zone){const h=$('hit');h.textContent=zone==='head'?'HEADSHOT -'+d:'-'+d;h.style.color=zone==='head'?'#f2a93b':'#fff';h.style.opacity=1;h.style.transition='none';requestAnimationFrame(()=>{h.style.transition='opacity .7s .15s';h.style.opacity=0})}
export function vignette(){$('vig').style.opacity=.9;setTimeout(()=>$('vig').style.opacity=0,160)}
export function flash(v){$('fl').style.opacity=v}
export function fadeFlash(dt){$('fl').style.opacity=Math.max(0,(+$('fl').style.opacity||0)-dt*.5)}
