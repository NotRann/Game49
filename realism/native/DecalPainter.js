/* Realism native simulation. Paints permanent marks (ground pattern, rubble, blood) on the decal canvas. */
import { MS } from './state.js';
import { sr, sri } from './WorldSystem.js';
import { ENV, H, MAT, W, opt } from './data.js';
import { cctx, dctx } from './surface.js';
import { rnd } from './util.js';

export function decorMap(){if(!MS.DECOR)return;const sv=MS.SEED;MS.SEED=MS.DECOR.seed;const k=MS.DECOR.k,d=dctx;d.save();
 const blob=(x,y,r,col)=>{d.fillStyle=col;d.beginPath();d.ellipse(x,y,r,r*sri(.5,1),sr()*3,0,7);d.fill()};
 const N=k==='roof'?60:80;for(let i=0;i<N;i++){const x=sri(30,W-30),y=sri(30,H-30);
  if(k==='yard'){const t=sr();if(t<.35)blob(x,y,sri(14,40),'rgba(0,0,0,.22)');else if(t<.6){d.strokeStyle='rgba(230,230,230,.07)';d.lineWidth=3;d.beginPath();d.moveTo(x,y);d.lineTo(x+sri(-90,90),y+sri(-30,30));d.stroke()}else for(let j=0;j<6;j++)blob(x+sri(-14,14),y+sri(-14,14),sri(2,5),'rgba(70,120,60,.22)')}
  else if(k==='ware'){const t=sr();if(t<.4){d.strokeStyle='rgba(250,204,21,.10)';d.lineWidth=5;d.beginPath();d.moveTo(x,y);d.lineTo(x+sri(-110,110),y+(sr()<.5?0:sri(-110,110)));d.stroke()}else if(t<.75)blob(x,y,sri(12,34),'rgba(0,0,0,.2)');else{d.fillStyle='rgba(120,90,60,.12)';d.fillRect(x,y,sri(24,60),sri(24,60))}}
  else if(k==='roof'){const t=sr();if(t<.5)for(let j=0;j<10;j++){d.fillStyle='rgba(200,200,200,.10)';d.fillRect(x+sri(-30,30),y+sri(-30,30),2,2)}else if(t<.8)blob(x,y,sri(20,50),'rgba(0,0,0,.16)');else{d.strokeStyle='rgba(120,160,200,.10)';d.lineWidth=2;d.strokeRect(x,y,sri(30,70),sri(20,40))}}
  else{const t=sr();if(t<.4)blob(x,y,sri(20,50),'rgba(110,80,40,.16)');else if(t<.7)for(let j=0;j<7;j++)blob(x+sri(-18,18),y+sri(-18,18),sri(2,6),'rgba(80,130,60,.24)');else blob(x,y,sri(10,26),'rgba(70,110,150,.12)')}}
 d.restore();MS.SEED=sv}
export function paintRubble(c){const M=MAT[c.mat]||MAT.t;dctx.fillStyle='rgba(16,18,22,.6)';dctx.fillRect(c.x,c.y,c.w,c.h);
 const n=Math.min(10,2+Math.round(c.w*c.h/700));for(let i=0;i<n;i++){dctx.fillStyle=i%2?M.c:M.c2;const s=rnd(3,8);dctx.fillRect(c.x+rnd(0,c.w)-s/2,c.y+rnd(0,c.h)-s/2,s,s*rnd(.5,1.3))}}
/* permanent marks on the ground canvas. Fired by events; decides nothing. */
export function repaintMap(){dctx.clearRect(0,0,W,H);decorMap();ENV.ground(dctx,MS.MAPD)}
export function paintBlood(b){if(opt.blood){dctx.fillStyle='rgba(110,8,10,.5)';dctx.beginPath();dctx.arc(b.x,b.y,b.r,0,7);dctx.fill()}}
export function casDraw(c){cctx.save();cctx.translate(c.x,c.y);cctx.rotate(c.r);cctx.fillStyle='rgba(0,0,0,.35)';cctx.fillRect(-c.l/2+.8,-c.w/2+.8,c.l,c.w);cctx.fillStyle=c.col;cctx.fillRect(-c.l/2,-c.w/2,c.l,c.w);cctx.fillStyle='rgba(255,255,255,.35)';cctx.fillRect(-c.l/2,-c.w/2,c.l,Math.max(.6,c.w*.28));cctx.restore()}
export function clearCasings(){cctx.clearRect(0,0,W,H)}
export function paintDrip(a){if(opt.blood){dctx.fillStyle='rgba(120,10,12,.5)';dctx.beginPath();dctx.arc(a.x,a.y,rnd(1.5,3),0,7);dctx.fill()}}
export function paintPool(o){if(opt.blood)for(let i=0;i<22;i++){dctx.fillStyle='rgba(120,10,12,.55)';dctx.beginPath();dctx.arc(o.x+rnd(-16,16),o.y+rnd(-16,16),rnd(2,6),0,7);dctx.fill()}}
