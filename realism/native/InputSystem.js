/* Realism native simulation. InputSystem. */
import { MS } from './state.js';
import { KACT, KDEF, TOUCH, keys, mouse } from './data.js';
import { size } from './loop.js';
import { cv } from './surface.js';
import { $ } from './util.js';

/* ================= input ================= */
export const toW=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*MS.VW,y:(e.clientY-r.top)/r.height*MS.VH}};
export function kbBuild(){MS.REV={};KACT.forEach(a=>{const c=MS.KB[a[0]]||a[2];MS.REV[c]=a[2]})}
export function kc(e){const c=e.code;if(MS.REV[c])return MS.REV[c];return KDEF.has(c)?'~'+c:c}
export const kname=c=>c.replace(/^Key/,'').replace(/^Digit/,'').replace('Arrow','');
export function kbSave(){try{localStorage.setItem('rlm_kb',JSON.stringify(MS.KB))}catch(_){}kbBuild()}
export function kbUI(){const e=$('kbL');if(!e)return;e.innerHTML=KACT.map(a=>{const c=MS.KB[a[0]]||a[2];return '<button class="kbr'+(MS.kbWait===a[0]?' on':'')+(MS.KB[a[0]]?' ch':'')+'" data-a="'+a[0]+'"><span>'+a[1]+'</span><b>'+(MS.kbWait===a[0]?'กดปุ่ม…':kname(c))+'</b></button>'}).join('');
 e.querySelectorAll('[data-a]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();MS.kbWait=b.dataset.a;kbUI()})}
export function kbOpen(){MS.kbWait=null;kbUI();$('sKb').classList.add('on')}
export function kbClose(){MS.kbWait=null;$('sKb').classList.remove('on')}
/* one place that lets go of everything held: fingers, mouse, keys. Used on blur, app switch, rotation and input-mode change. */
export function inputReset(){for(const k in keys)keys[k]=0;mouse.down=0;mouse.rmb=0;TOUCH.mx=TOUCH.my=0;TOUCH.fire=0;TOUCH.drag=0;TOUCH.resets=(TOUCH.resets||0)+1;if(TOUCH.domReset)TOUCH.domReset();dispatchEvent(new Event('rlm-inputreset'))}
export function setTouch(v){v=!!v;if(v===MS.touch)return;inputReset();MS.touch=v;document.body.classList.toggle('touch',v);const h=$('kh');if(h&&v)h.style.display='none';size();dispatchEvent(new Event('rlm-touchmode'))}
