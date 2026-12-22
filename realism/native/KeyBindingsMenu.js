/* Realism native simulation. Key binding screen (page) and its save (localStorage rlm_kb). The bindings themselves are in InputSystem. */
import { MS } from './state.js';
import { kbBuild, rebind, resetBindings, setBindings } from './InputSystem.js';
import { KACT } from './data.js';
import { on } from './events.js';
import { $ } from './util.js';

export const kname=c=>c.replace(/^Key/,'').replace(/^Digit/,'').replace('Arrow','');
export function kbUI(){const e=$('kbL');if(!e)return;e.innerHTML=KACT.map(a=>{const c=MS.KB[a[0]]||a[2];return '<button class="kbr'+(MS.kbWait===a[0]?' on':'')+(MS.KB[a[0]]?' ch':'')+'" data-a="'+a[0]+'"><span>'+a[1]+'</span><b>'+(MS.kbWait===a[0]?'กดปุ่ม…':kname(c))+'</b></button>'}).join('');
 e.querySelectorAll('[data-a]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();MS.kbWait=b.dataset.a;kbUI()})}
export function kbOpen(){MS.kbWait=null;kbUI();$('sKb').classList.add('on')}
export function kbClose(){MS.kbWait=null;$('sKb').classList.remove('on')}
try{setBindings(JSON.parse(localStorage.getItem('rlm_kb')||'{}'))}catch(_){kbBuild()}
on('bindings:changed',()=>{try{localStorage.setItem('rlm_kb',JSON.stringify(MS.KB))}catch(_){}kbUI()});
addEventListener('keydown',e=>{if(!MS.kbWait)return;e.preventDefault();e.stopPropagation();const act=MS.kbWait;MS.kbWait=null;if(e.code==='Escape')kbUI();else rebind(act,e.code)},true);
$('pKb').onclick=kbOpen;
$('kbOk').onclick=kbClose;
$('kbRs').onclick=resetBindings;
if($('oKb'))$('oKb').onclick=kbOpen;
