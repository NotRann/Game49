/* Realism native simulation. The two canvases that hold permanent marks (blood and rubble, casings). Phaser shows them as textures. Rule modules never import this. */
import { H, W, readDF } from './data.js';
export const RLMD={dec:1,cdec:1};   /* 1 = drawn into since the last upload */
const _wrap=(c,k)=>{for(const m of ['fill','stroke','fillRect','strokeRect','clearRect','drawImage','fillText']){const f=c[m];c[m]=function(){RLMD[k]=1;return f.apply(this,arguments)}}};
const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
export const dec=mk(),dctx=dec.getContext('2d'),cdec=mk(),cctx=cdec.getContext('2d');
_wrap(dctx,'dec');_wrap(cctx,'cdec');
setInterval(readDF,400);
