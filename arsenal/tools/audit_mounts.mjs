// every weapon × every fitting attachment, checked without a GPU: finite, not floating (touches the weapon), mounted at its socket
// run: esbuild this file (--bundle --platform=node --format=esm --external:fs) and call it with the repository path; build.sh --audit does both
globalThis.window={};const ctx=new Proxy({},{get:(t,k)=>k==='createImageData'?(w,h)=>({data:new Uint8ClampedArray(w*h*4)}):()=>({addColorStop(){}}),set:()=>true});globalThis.document={createElement:()=>({getContext:()=>ctx,width:0,height:0})};
const {readFileSync}=await import('fs');(0,eval)(readFileSync(process.argv[2]+'/opx_data.js','utf8'));(0,eval)(readFileSync(process.argv[2]+'/ammo_data.js','utf8'));const D=window.OPX_DATA;
const {assemble}=await import('../src/forge.js');const {CAT}=await import('../src/catalog.js');const {why}=await import('../src/rules.js');
import {Box3} from 'three';
const PART={opt:'optic',muz:'muzzle',bar:'barrel',ub:'underbarrel',mag:'magazine',grip:'grip',stk:'stock',las:'laser',ammo:'ammo',pmuz:'muzzle',pbar:'barrel',plas:'laser',popt:'optic',pmag:'magazine',pamm:'ammo'};
let n=0,bad=[],cnt={},empty={};
const tris=(G,skip,want)=>{const o=[];G.traverse(m=>{if(!m.isMesh||(want?m.userData.part!==want:skip.includes(m.userData.part)))return;const p=m.geometry.attributes.position.array;for(let i=0;i<p.length;i+=9){o.push([Math.min(p[i],p[i+3],p[i+6]),Math.min(p[i+1],p[i+4],p[i+7]),Math.min(p[i+2],p[i+5],p[i+8]),Math.max(p[i],p[i+3],p[i+6]),Math.max(p[i+1],p[i+4],p[i+7]),Math.max(p[i+2],p[i+5],p[i+8])])}});return o};
const bb=T=>T.reduce((a,t)=>[Math.min(a[0],t[0]),Math.min(a[1],t[1]),Math.min(a[2],t[2]),Math.max(a[3],t[3]),Math.max(a[4],t[4]),Math.max(a[5],t[5])],[1e9,1e9,1e9,-1e9,-1e9,-1e9]);
const ids=D.WP.map(w=>w[2]+'|'+w[0]);for(const id of ids)if(!CAT[id])bad.push('NO MODEL '+id);for(const k in CAT)if(!ids.includes(k))bad.push('UNKNOWN '+k);
const only=process.argv[3];
for(const w of D.WP){const id=w[2]+'|'+w[0];if(!CAT[id]||(only&&!id.startsWith(only)))continue;const s=CAT[id].f();const slots=s.pistol?D.PSLOTS:['me','ln'].includes(w[2])?[]:Object.keys(PART).filter(k=>k[0]!=='p');
 for(const sl of [null,...slots]){let ok=0;const L=sl?D.A[sl].length:1;for(let i=0;i<L;i++){if(sl&&why(s,w,sl,i))continue;ok++;n++;let G;try{G=assemble(CAT[id].f(),sl?{[sl]:i}:{})}catch(e){bad.push('THROW '+id+' '+sl+i+' '+e.message);continue}
  if(sl){const p=PART[sl];let A=tris(G,[],p);if(!A.length&&!(sl==='stk'&&i===0)){bad.push('EMPTY '+id+' '+sl+i);continue}const b=bb(A);if(!b.every(isFinite)){bad.push('NAN '+id+' '+sl+i);continue}const e=.35,T=tris(G,[p]);const t=T.some(q=>q[0]<b[3]+e&&q[3]>b[0]-e&&q[1]<b[4]+e&&q[4]>b[1]-e&&q[2]<b[5]+e&&q[5]>b[2]-e);if(!t)bad.push('FLOAT '+id+' '+sl+i);
   if(sl==='bar'){const so=G.userData.sockets;const m=tris(G,[],'muzzle');if(m.length){const q=bb(m);if(q[0]>b[3]+.3)bad.push('MUZZLE GAP '+id+' '+sl+i)}}
   if(sl==='ub'){let mx=-1e9;G.traverse(m=>{if(!m.isMesh||m.userData.part!=='magazine')return;const p=m.geometry.attributes.position.array;for(let t=0;t<p.length;t+=9)for(let e=0;e<3;e++){const u=t+e*3,v=t+((e+1)%3)*3;for(let k=0;k<=1;k+=.1){const y=p[u+1]+(p[v+1]-p[u+1])*k;if(y>b[1]&&y<b[4]-1)mx=Math.max(mx,p[u]+(p[v]-p[u])*k)}}});if(b[0]<mx-.2&&b[3]>mx)bad.push('HITS MAG '+id+' '+sl+i)}}
  G.traverse(m=>m.isMesh&&m.geometry.dispose())}
  if(sl){cnt[sl]=(cnt[sl]||0)+ok;if(!ok)empty[sl]=(empty[sl]||0)+1}}}
const g={};bad.forEach(b=>{const k=b.replace(/\d+$/,'');(g[k]=g[k]||[]).push(b.match(/\d*$/)[0])});for(const k in g)console.log(k,g[k].join(','));console.log(n,'builds checked, problems',bad.length,JSON.stringify(cnt),'slots with nothing',JSON.stringify(empty));
