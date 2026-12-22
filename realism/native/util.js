/* Realism native simulation. Small helpers. */
import { D, IC, IMG, MAT, RLMD, WBY, opt } from './data.js';

export const $=id=>document.getElementById(id);
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const rnd=(a,b)=>a+Math.random()*(b-a);
export const PICK=a=>a[Math.floor(Math.random()*a.length)];
export const angd=(a,b)=>{let d=a-b;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return d};
/* touch capability: primary pointer coarse, or a touchscreen with no mouse at all, or the launcher saw a finger (?touch=1). It is live: a finger switches touch on, a real mouse switches it off again on hybrid devices. */
export const mqOK=q=>{try{return matchMedia(q).matches}catch(e){return false}};
export const subX=(c,s)=>{try{return (D.SUBS[c][s]||[0,0,{}])[2]||{}}catch(e){return{}}};
export function pico(k,sz,st,o){return window.PIN?PIN.rlm(k,sz,st===true?'selected':st||'default',o):''}
export function svgi(k,sz,cls){return '<svg class="ic'+(cls?' '+cls:'')+'" viewBox="0 0 40 40" width="'+sz+'" height="'+sz+'" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(IC[k]||'')+'</svg>'}
export function R(L,x,y,w,h,m){m=m||'c';const hp=MAT[m].hp,long=Math.max(w,h);
 if(long>110&&m!=='x'&&m!=='b'){const hor=w>=h,n=Math.ceil(long/64),sz=long/n;for(let i=0;i<n;i++)L.push(hor?{x:x+i*sz,y,w:sz+.5,h,mat:m,hp,mhp:hp}:{x,y:y+i*sz,w,h:sz+.5,mat:m,hp,mhp:hp})}
 else L.push({x,y,w,h,mat:m,hp,mhp:hp})}
export function seg(L,hor,fixed,a,b,t,m,gaps){let cur=a;const gs=(gaps||[]).slice().sort((p,q)=>p[0]-q[0]);
 for(const g of gs){const g0=g[0]-g[1]/2,g1=g[0]+g[1]/2;if(g0>cur)hor?R(L,cur,fixed,g0-cur,t,m):R(L,fixed,cur,t,g0-cur,m);cur=Math.max(cur,g1)}
 if(b>cur)hor?R(L,cur,fixed,b-cur,t,m):R(L,fixed,cur,t,b-cur,m)}
export function ring(L,x,y,w,h,t,m,g){g=g||{};seg(L,1,y,x,x+w,t,m,g.t);seg(L,1,y+h-t,x,x+w,t,m,g.b);seg(L,0,x,y+t,y+h-t,t,m,g.l);seg(L,0,x+w-t,y+t,y+h-t,t,m,g.r)}
export const vib=n=>{if(opt.hap&&navigator.vibrate)try{navigator.vibrate(n)}catch(e){}};
export const _wrap=(c,k)=>{for(const m of ['fill','stroke','fillRect','strokeRect','clearRect','drawImage','fillText']){const f=c[m];c[m]=function(){RLMD[k]=1;return f.apply(this,arguments)}}};
export const img=src=>{if(!src)return null;if(IMG[src])return IMG[src];const i=new Image();i.src=src;IMG[src]=i;return i};
/* ================= config ================= */
export const isMe=k=>{const w=WBY[k];return w&&w[2]==='me'};
export const firstWp=(c,sub)=>D.WP.find(w=>w[2]===c&&(!sub||w[3]===sub)&&w[9]<=1)||D.WP.find(w=>w[2]===c);
export const K=w=>w?w[2]+'|'+w[0]:'';
