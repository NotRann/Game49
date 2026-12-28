#!/bin/sh
# openings and handles of every firearm, written into ARENA_FPS_PORTS.md
NM=${NM:-/tmp/esb}; cd "$(dirname "$0")" || exit 1; export NODE_PATH=$NM/node_modules; F=ports_table; cat > /tmp/$F.dom.mjs <<'D'
const f=()=>{};const C=new Proxy({},{get:(o,k)=>k==='measureText'?()=>({width:10}):/ImageData$/.test(k)&&k!=='putImageData'?(...a)=>{const w=a.length>2?a[2]:a[0],h=a.length>2?a[3]:a[1];return{data:new Uint8ClampedArray(w*h*4),width:w,height:h}}:/Gradient$/.test(k)?()=>({addColorStop:f}):f,set:()=>true});globalThis.document={createElement:()=>({getContext:()=>C,width:1,height:1,style:{}})};
D
$NM/node_modules/.bin/esbuild $F.mjs --inject:/tmp/$F.dom.mjs --bundle --format=esm --platform=node --target=node18 --external:fs --outfile=/tmp/$F.bundle.mjs --log-level=error && node /tmp/$F.bundle.mjs "$(cd ../.. && pwd)"
