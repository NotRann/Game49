/* online/live.js — the held line to the database: news as it happens, and "when I am gone" (the server does it when the line breaks, whatever happened to the browser).
   One line for the whole page: the chat, the gifts and the card market (g49net.js) use the same database() object. The free plan allows 100 lines at once. */
import {SDK,ENV} from './config.js';
import {firebase} from './auth.js';
let P=null;
export const database=()=>P||(P=(async()=>{const[{app},rt]=await Promise.all([firebase(),import(SDK+'firebase-database.js')]),db=rt.getDatabase(app);if(ENV){const u=new URL(ENV.db);try{rt.connectDatabaseEmulator(db,u.hostname,+u.port)}catch(e){}}return{rt,db}})().catch(e=>{P=null;throw e}));
const at=({rt,db},p)=>rt.ref(db,'pcm/'+p);
/* tells cb the value now and at every change; err when it may not (any more) be read. Returns what ends it */
export function watch(path,cb,err){let off=null,dead=false;database().then(x=>{if(!dead)off=x.rt.onValue(at(x,path),s=>cb(s.val()),e=>{off=null;err&&err(e)})}).catch(e=>err&&err(e));return()=>{dead=true;off&&off();off=null}}
export const put=async o=>{const x=await database();await x.rt.update(x.rt.ref(x.db,'pcm'),o)};
export const gone=async(path,v)=>{const x=await database();await x.rt.onDisconnect(at(x,path)).set(v)};
export const ungone=async path=>{const x=await database();await x.rt.onDisconnect(at(x,path)).cancel()};
export function line(cb){let off=null,dead=false;database().then(x=>{if(!dead)off=x.rt.onValue(x.rt.ref(x.db,'.info/connected'),s=>cb(s.val()===true))}).catch(()=>{});return()=>{dead=true;off&&off()}}
let skew=0;database().then(x=>x.rt.onValue(x.rt.ref(x.db,'.info/serverTimeOffset'),s=>{skew=s.val()||0})).catch(()=>{});
/* the time as the server has it */export const clock=()=>Date.now()+skew;
