/* Realism native simulation. NavSystem: walkable grid, distance fields, next step around cover. Rebuilt when cover changes. No page access. */
import { MS } from './state.js';
import { coverAt } from './WorldSystem.js';
import { ENV, NC, NF, NX, NY } from './data.js';
import { clamp } from './util.js';

export function navBuild(){MS.NAV=new Uint8Array(NX*NY);for(let j=0;j<NY;j++)for(let i=0;i<NX;i++)MS.NAV[j*NX+i]=coverAt(i*NC+NC/2,j*NC+NC/2,14)||ENV.burning(i*NC+NC/2,j*NC+NC/2,14)?1:0;MS.NAVv=MS.CV;MS.NAVn=MS.cover.length;NF.clear()}
export function navField(tx,ty){const ti=clamp(Math.floor(tx/NC),0,NX-1),tj=clamp(Math.floor(ty/NC),0,NY-1),key=ti+','+tj;let f=NF.get(key);if(f)return f;
 let s=tj*NX+ti;if(MS.NAV[s]){let best=-1,bd=1e9;for(let j=Math.max(0,tj-4);j<=Math.min(NY-1,tj+4);j++)for(let i=Math.max(0,ti-4);i<=Math.min(NX-1,ti+4);i++)if(!MS.NAV[j*NX+i]){const d=(i-ti)*(i-ti)+(j-tj)*(j-tj);if(d<bd){bd=d;best=j*NX+i}}if(best<0)return null;s=best}
 f=new Int16Array(NX*NY).fill(-1);const q=new Int32Array(NX*NY);let h=0,t=0;f[s]=0;q[t++]=s;
 while(h<t){const c=q[h++],ci=c%NX,cj=(c/NX)|0,d=f[c]+1;for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){if(!di&&!dj)continue;const ni=ci+di,nj=cj+dj;if(ni<0||nj<0||ni>=NX||nj>=NY)continue;const n=nj*NX+ni;if(f[n]>=0||MS.NAV[n])continue;if(di&&dj&&(MS.NAV[cj*NX+ni]||MS.NAV[nj*NX+ci]))continue;f[n]=d;q[t++]=n}}
 if(NF.size>40)NF.clear();NF.set(key,f);return f}
export function navStep(a,tx,ty){if(!MS.NAV||MS.NAVv!==MS.CV||(MS.NAVn!==MS.cover.length&&MS.G.t-MS.NAVt>.7)){navBuild();MS.NAVt=MS.G.t}const f=navField(tx,ty);if(!f)return[tx,ty];
 const ci=clamp(Math.floor(a.x/NC),0,NX-1),cj=clamp(Math.floor(a.y/NC),0,NY-1);let bv=f[cj*NX+ci],bi=ci,bj=cj;if(bv<0)bv=1e9;
 for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){const ni=ci+di,nj=cj+dj;if(ni<0||nj<0||ni>=NX||nj>=NY)continue;const v=f[nj*NX+ni];if(v>=0&&v<bv){bv=v;bi=ni;bj=nj}}
 if(bi===ci&&bj===cj)return[tx,ty];return[bi*NC+NC/2,bj*NC+NC/2]}
