/* put into the page before anything else: counts what runs. Changes nothing that the game can see */
(()=>{const P=window.__S={raf:0,tick:0,to:0,LT:[],cls:0,lcp:0,inp:0,mut:0,ivs:new Map(),ls:0};
const R=window.requestAnimationFrame;window.requestAnimationFrame=function(f){return R.call(window,function(t){P.raf++;return f(t)})};
const I=window.setInterval,C=window.clearInterval;window.setInterval=function(f,ms,...a){const id=I.call(window,function(){P.tick++;return typeof f==='function'?f.apply(this,arguments):(0,eval)(f)},ms,...a);P.ivs.set(id,ms);return id};window.clearInterval=function(id){P.ivs.delete(id);return C.call(window,id)};
const G=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){P.ls++;return G.call(this,k,v)};
const ob=(t,f,o)=>{try{new PerformanceObserver(l=>l.getEntries().forEach(f)).observe({type:t,buffered:true,...o})}catch(e){}};
ob('longtask',e=>P.LT.push([Math.round(e.startTime),Math.round(e.duration)]));ob('layout-shift',e=>{if(!e.hadRecentInput)P.cls+=e.value});ob('largest-contentful-paint',e=>{P.lcp=e.startTime;P.le=(e.element&&(e.element.className||e.element.tagName)||'')+''});ob('event',e=>{if(e.interactionId&&e.duration>P.inp){P.inp=e.duration;P.in=e.name}},{durationThreshold:16})})();
