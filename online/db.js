/* online/db.js — the records of the service, under /pcm of the Realtime Database, over plain HTTPS requests. The only file that knows how they are reached; another database means another file with get() and patch().
   A request, not a held line: the free plan allows 100 held lines at once, and the chat needs those. Every request carries the login token; what is allowed is decided on the server (online/server/database.rules.pcm.json). */
import {DB} from './config.js';
import {token,fail} from './auth.js';
export const NOW={'.sv':'timestamp'};
async function ask(m,path,body,o){o=o||{};for(let i=0;;i++){const t=o.open?'':await token(i>0),c=new AbortController(),tm=setTimeout(()=>c.abort(),o.ms||15000);let r;
  try{r=await fetch(`${DB}/pcm${path?'/'+path:''}.json${t?'?auth='+encodeURIComponent(t):''}`,{method:m,body:body===undefined?undefined:JSON.stringify(body),signal:c.signal,cache:'no-store',referrerPolicy:'no-referrer'})}catch(e){throw fail('net',e)}finally{clearTimeout(tm)}
  if(r.ok)return m==='GET'?r.json():true;
  const x=await r.json().catch(()=>({})),old=r.status===401&&/expired|parse|credential/i.test(x.error||'');if(old&&!i&&t)continue;
  throw fail(old?'expired':r.status===401||r.status===403?'denied':r.status===402||r.status===429||r.status===503?'busy':'other',new Error(r.status+' '+(x.error||'')))}}
export const get=(path,o)=>ask('GET',path,undefined,o);
/* several records at once: all of it is written or nothing */
export const patch=(o,x)=>ask('PATCH','',o,x);
