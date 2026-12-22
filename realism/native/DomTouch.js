/* Realism native simulation. The old page buttons, a fallback for the Phaser touch controls (?tc=dom). */
import { COMMANDS, command } from './InputSystem.js';
import { TOUCH, hyp } from './data.js';
import { on } from './events.js';
import { $ } from './util.js';

(()=>{const zl=$('zl'),fs=$('fs'),kn=fs.firstChild;let mid=null,ox=0,oy=0;
 zl.addEventListener('pointerdown',e=>{if(mid!==null)return;mid=e.pointerId;zl.setPointerCapture(mid);ox=e.clientX;oy=e.clientY;fs.style.display='block';fs.style.left=ox+'px';fs.style.top=oy+'px';kn.style.transform='';TOUCH.on=1;e.preventDefault()});
 zl.addEventListener('pointermove',e=>{if(e.pointerId!==mid)return;let dx=(e.clientX-ox)/52,dy=(e.clientY-oy)/52;const l=hyp(dx,dy);if(l>1){dx/=l;dy/=l;ox=e.clientX-dx*52;oy=e.clientY-dy*52;fs.style.left=ox+'px';fs.style.top=oy+'px'}TOUCH.mx=dx;TOUCH.my=dy;kn.style.transform='translate('+dx*38+'px,'+dy*38+'px)'});
 const up=e=>{if(e.pointerId!==mid)return;mid=null;TOUCH.mx=TOUCH.my=0;fs.style.display='none'};zl.addEventListener('pointerup',up);zl.addEventListener('pointercancel',up);
 const fb=$('fb');let fid=null;fb.addEventListener('pointerdown',e=>{fid=e.pointerId;fb.setPointerCapture(fid);TOUCH.fire=1;TOUCH.on=1;fb.classList.add('on');e.preventDefault()});
 fb.addEventListener('pointermove',e=>{if(e.pointerId!==fid)return;const r=fb.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=hyp(dx,dy);if(d>30){TOUCH.drag=1;TOUCH.ax=dx/d;TOUCH.ay=dy/d}else TOUCH.drag=0});
 const fu=e=>{if(e.pointerId!==fid)return;fid=null;TOUCH.fire=0;TOUCH.drag=0;fb.classList.remove('on')};fb.addEventListener('pointerup',fu);fb.addEventListener('pointercancel',fu);
 on('input:reset',()=>{mid=fid=null;fs.style.display='none';fb.classList.remove('on')});
 const B=(id,c)=>{$(id).onpointerdown=e=>{e.preventDefault();command(c)}};
 B('tR','reload');B('tS','next');B('tE','pick');B('tM','meds');B('tK','ks');B('tL','lethal');B('tT','tac');B('tF','field');B('tN','sonar');
 $('tZ').onpointerdown=e=>{e.preventDefault();COMMANDS.zoom();$('tZ').classList.toggle('on',TOUCH.zoom)}})();
