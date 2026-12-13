/* เกม 49 · shared online layer (Firebase): Christmas tree gifts + world chat
   Exposes window.G49NET once ready. Add ?mock=1 to a page URL to test without Firebase. */
const CFG={apiKey:"AIzaSyAxaveLQl6qteCKCVlnABAFf9JYBxw2s6M",authDomain:"game49-b9e97.firebaseapp.com",databaseURL:"https://game49-b9e97-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:"game49-b9e97",storageBucket:"game49-b9e97.firebasestorage.app",messagingSenderId:"1011950925820",appId:"1:1011950925820:web:daa83205692859bc0f2479"};
const V="10.12.2",CDN="https://www.gstatic.com/firebasejs/"+V+"/";
const ROSTER=[["ภารุจ ตั้งเทียนทอง","p01.jpg"],["ศิวัจน์ วัฒนะศรีพงษ์","p02.jpg"],["สิรภพ อัฒพันธ์","p03.jpg"],["คุณานนท์ เริงทรง","p04.jpg"],["ปวีร์ วิลาศชัยเจริญ","p05.jpg"],["ยศกร ชวรัตนานันท์","p06.jpg"],["จุฑาภัทร ดวงจินดา","p07.jpg"],["พีรณัฐ เดชสุทธาชีพ","p08.jpg"],["พีรภาพ เข็มทอง","p09.jpg"],["ปณิกต์ เกียรติยุทธชาติ","p10.jpg"],["พรหมพิริยะ อัครเศรษฐโชติ","p11.jpg"],["กัญจน์ กลินวิทยา","p12.jpg"],["ฐิรกร เณรยอด","p13.jpg"],["โชติพัฒน์ ศยามพรรณราย","p14.jpg"],["ณดณ บุญบุตตะ","p15.jpg"],["พร้อม สุขกิจบำรุง","p16.jpg"],["ภูมิพัฒน์ จิตการค้า","p17.jpg"],["ภูมิ แสงทอง","p18.jpg"],["รุ่งรดิศ บุญพงษ์","p19.jpg"],["วิศเวศ ตรีวิกรม","p20.jpg"],["อิทธิพัทธ์ ธีราวัฒนานนท์","p21.jpg"],["ภูดิศ แก้วภักดี","p22.jpg"],["หฤษฎ์ คงคาหลวง","p23.jpg"],["กันตพิชญ์ ศุภนุกูลสมัย","s01.jpg"],["พชร เพชรโชติ","s02.jpg"],["บูรพา อาชากุลวาณิช","s03.jpg"],["ภูชิสส์กานต์ ปานพรม","s04.jpg"],["ปรินทร์ นวลศิริ","s05.jpg"],["ภาสวุฒิ ณ นคร","s06.jpg"],["สิริกร ปิติเจริญกุล","s07.jpg"],["ปาลินธน์ โชคจินดาชัย","s08.jpg"],["นันทวัชร์ บุญเฮง","s09.jpg"],["ศตายุ ไพรจรุงสิทธิ์","s10.jpg"],["บุญกัญจน์ อร่ามรุ่งโรจน์","s11.jpg"],["ปณิธิ โกวานิชย์","s12.jpg"],["ธีระวิศว์ พันธ์มีเชาว์","s13.jpg"],["ปัณณธร ยุคันตพรพงษ์","s14.jpg"],["นที ศรีหิรัญพัลลภ","s15.jpg"],["ณัฐพล อุทรักษ์","s16.jpg"],["กิตติธาดา โสมรรค","s17.jpg"],["ดุลยวัต เสรีวัฒนา","s18.jpg"],["ศุภกฤต เนียมน้อม","s19.jpg"],["สมิทธิ์ ปทุมสูติ","s20.jpg"],["ทศธรรมรังสี รัตนเสถียร","s21.jpg"],["ขจรศักดิ์ ดาวเรือง","s22.jpg"],["รัญชน์ เทวาขลาอังกูร","s23.jpg"],["สรวิชญ์ เอื้อสุกิจวัฒนา","s24.jpg"],["ธิติพงศ์ เสถียรสัมฤทธิ์","s25.jpg"],["ภคณจิตต์ ทัศนประเสริฐ","s26.jpg"],["ชัยวัฒน์ แซ่ตั้ง","s27.jpg"],["อมลิน พิชญังกูร","s28.jpg"],["ศศิกานต์ แหวนสัมฤทธิ์","s29.jpg"],["นายเซมเบ้","s35.jpg"],["จิรรัตน์ พิสารวัฒนา","sd01.jpg"],["ภัทรวิชญ์ คุ้มเปลี่ยน","sd02.jpg"],["ปาณัสม์ หอมบุตร","sd03.jpg"],["ชัยวุฒิ เกียรติผดุงกุล","sd04.jpg"],["ทศพล แท่นหยู","sd05.jpg"],["ณัฐพจน์ จูฑะพันธุ์","k01.jpg"],["ธนาสิน เหล่าจารุวงศ์","k02.jpg"],["ณัฐภัทร ภักดีศุภผล","k03.jpg"],["ยุทโธปกรณ์ สมคำเพชร","k04.jpg"],["ปัณณวิชญ์ โล่ห์เลขา","k05.jpg"],["รุจน์สิริพล พุฒซ้อน","k06.jpg"],["อาชวิน เนียมสุวรรณ","k07.jpg"],["ธนันท์รัฐ นวศุภรัตน์","k08.jpg"],["เตชินท์ พุทธิจิตวิเศษ","kb01.jpg"],["รัชพล ทองเนื้อแข็ง","kb02.jpg"],["วรปรัชญ์ พึ่งพงษ์","kb03.jpg"],["รสัณฌพ รุ่งสิริเมธากุล","kb04.jpg"],["มิ่งวรัชญ์ อุดมศรี","kb05.jpg"]];
const IMG={};ROSTER.forEach(([n,i])=>IMG[n]=i);
const KEY="g49name";
const me={get:()=>{try{return JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){return null}},set:v=>{try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}};
const BAD=/(https?:\/\/|www\.|\.com\b|\.net\b|\.co\b)/i;
function clean(s,max){s=String(s||"").replace(/\s+/g," ").trim();if(!s)throw new Error("empty");if(s.length>max)throw new Error("too long");if(BAD.test(s))throw new Error("links are not allowed");return s;}
function dayKey(){const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
function dailyCount(kind){try{const o=JSON.parse(localStorage.getItem("g49daily_"+kind)||"{}");return o.d===dayKey()?o.n:0}catch(e){return 0}}
function bumpDaily(kind){try{localStorage.setItem("g49daily_"+kind,JSON.stringify({d:dayKey(),n:dailyCount(kind)+1}))}catch(e){}}

/* ---------- mock adapter (local only, for testing) ---------- */
/* chat resets every day at 00:00 Bangkok time */
const DAY=864e5,TZ=7*36e5;function dayStart(t){t=t||Date.now();return t-((t+TZ)%DAY)}
function mockAdapter(){const bc=("BroadcastChannel" in self)?new BroadcastChannel("g49mock"):null,subs={gifts:[],chat:[]};
 const rd=c=>{try{return JSON.parse(localStorage.getItem("g49mock_"+c)||"[]")}catch(e){return[]}};
 const wr=(c,a)=>{localStorage.setItem("g49mock_"+c,JSON.stringify(a));subs[c].forEach(f=>f(rd(c)));bc&&bc.postMessage(c);};
 bc&&(bc.onmessage=e=>subs[e.data]&&subs[e.data].forEach(f=>f(rd(e.data))));
 let uid=localStorage.getItem("g49mock_uid");if(!uid){uid="mock-"+Math.random().toString(36).slice(2,10);localStorage.setItem("g49mock_uid",uid);}
 const last={};
 return{uid,admin:location.search.includes("admin=1"),
  watch:(c,cb)=>{subs[c].push(cb);cb(rd(c));return()=>{subs[c]=subs[c].filter(f=>f!==cb)}},
  add:async(c,o,gap)=>{const k=c[0];if(last[k]&&Date.now()-last[k]<gap*1000)throw new Error("wait "+gap+"s between posts");last[k]=Date.now();const a=rd(c);a.push(Object.assign({id:Math.random().toString(36).slice(2),uid,at:Date.now()},o));wr(c,a);},
  del:async(c,id)=>wr(c,rd(c).filter(x=>x.id!==id)),
  sweep:async()=>{const a=rd("chat"),d0=dayStart(),k=a.filter(x=>!(x.at<d0));if(k.length<a.length)wr("chat",k)},
  kv:(()=>{const K="g49mock_kv",ld=()=>{try{return JSON.parse(localStorage.getItem(K)||"{}")}catch(e){return{}}},W=[],
   gp=(o,p)=>p.split("/").filter(Boolean).reduce((x,k)=>x==null?x:x[k],o),
   sp=(o,p,v)=>{const ks=p.split("/").filter(Boolean);let x=o;ks.slice(0,-1).forEach(k=>{if(typeof x[k]!=="object"||!x[k])x[k]={};x=x[k]});if(v==null)delete x[ks[ks.length-1]];else x[ks[ks.length-1]]=v},
   fire=()=>{const o=ld();W.forEach(w=>w.cb(gp(o,w.p)??null))},
   save=o=>{localStorage.setItem(K,JSON.stringify(o));fire();bc&&bc.postMessage("__kv")};
   bc&&bc.addEventListener("message",e=>{if(e.data==="__kv")fire()});
   return{get:async p=>gp(ld(),p)??null,set:async(p,v)=>{const o=ld();sp(o,p,v);save(o)},
    push:async(p,v)=>{const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);const o=ld();sp(o,p+"/"+id,Object.assign({},v,{at:Date.now(),uid}));save(o);return id},
    remove:async p=>{const o=ld();sp(o,p,null);save(o)},
    tx:async(p,fn)=>{const o=ld();const v=fn(gp(o,p)??null);if(v===undefined)return false;sp(o,p,v);save(o);return true},
    watch:(p,cb)=>{const w={p,cb};W.push(w);cb(gp(ld(),p)??null);return()=>{const i=W.indexOf(w);if(i>=0)W.splice(i,1)}}}})()};}

/* ---------- Firebase adapter (Realtime Database) ---------- */
async function fbAdapter(){
 const [{initializeApp},{getAuth,signInAnonymously,onAuthStateChanged},rt]=await Promise.all([import(CDN+"firebase-app.js"),import(CDN+"firebase-auth.js"),import(CDN+"firebase-database.js")]);
 const app=initializeApp(CFG),auth=getAuth(app),db=rt.getDatabase(app);
 const user=await new Promise((res,rej)=>{const off=onAuthStateChanged(auth,u=>{if(u){off();res(u)}});signInAnonymously(auth).catch(rej);});
 let admin=false;try{admin=(await rt.get(rt.ref(db,"config/admins/"+user.uid))).exists();}catch(e){}
 return{uid:user.uid,admin,raw:{set:(p,v)=>rt.set(rt.ref(db,p),v),remove:p=>rt.remove(rt.ref(db,p)),get:async p=>(await rt.get(rt.ref(db,p))).val()},
  watch:(c,cb,n)=>rt.onValue(rt.query(rt.ref(db,c),rt.orderByChild("at"),rt.limitToLast(n||300)),snap=>{const out=[];snap.forEach(ch=>{out.push(Object.assign({id:ch.key},ch.val()))});cb(out);},e=>console.warn("g49net",c,e)),
  add:async(c,o,gap)=>{const f=c==="gifts"?"g":"c",key=rt.push(rt.ref(db,c)).key,up={};
   up[c+"/"+key]=Object.assign({},o,{uid:user.uid,at:rt.serverTimestamp()});up["limits/"+user.uid+"/"+f]=rt.serverTimestamp();
   try{await rt.update(rt.ref(db),up)}catch(e){throw new Error(/permission/i.test(e.message)?"please wait "+gap+"s between posts (or you are blocked)":e.message)}},
  del:(c,id)=>rt.remove(rt.ref(db,c+"/"+id)),
  kv:{get:async p=>(await rt.get(rt.ref(db,"tcg/"+p))).val(),set:(p,v)=>rt.set(rt.ref(db,"tcg/"+p),v),
   push:async(p,v)=>{const r=rt.push(rt.ref(db,"tcg/"+p));await rt.set(r,Object.assign({},v,{at:rt.serverTimestamp(),uid:user.uid}));return r.key},
   remove:p=>rt.remove(rt.ref(db,"tcg/"+p)),
   tx:async(p,fn)=>{const r=await rt.runTransaction(rt.ref(db,"tcg/"+p),fn);return r.committed},
   watch:(p,cb)=>rt.onValue(rt.ref(db,"tcg/"+p),sn=>cb(sn.val()),e=>console.warn("tcg",p,e))},
  sweep:async()=>{try{const sn=await rt.get(rt.query(rt.ref(db,"chat"),rt.orderByChild("at"),rt.endBefore(dayStart()),rt.limitToFirst(50)));const up={};sn.forEach(ch=>{up["chat/"+ch.key]=null});if(Object.keys(up).length)await rt.update(rt.ref(db),up)}catch(e){console.warn("g49net sweep",e)}}};}

/* ---------- public API ---------- */
const ready=(async()=>{let a,mode="firebase";
 if(location.search.includes("mock=1")){a=mockAdapter();mode="mock";}
 else{try{a=await fbAdapter();}catch(e){console.warn("g49net offline",e);return{offline:true,error:String(e&&e.message||e),roster:ROSTER,img:IMG,me};}}
 const api={mode,roster:ROSTER,img:IMG,me,uid:a.uid,admin:a.admin,
  watchGifts:cb=>a.watch("gifts",cb,400),watchChat:cb=>{let last=[],tm=0;const f=()=>{clearTimeout(tm);const d0=dayStart();cb(last.filter(m=>typeof m.at!=="number"||m.at>=d0));tm=setTimeout(()=>{f();a.sweep&&a.sweep()},d0+DAY-Date.now()+1500)};const off=a.watch("chat",l=>{last=l;f()},100);a.sweep&&a.sweep();return()=>{clearTimeout(tm);off&&off()}},
  postGift:async o=>{if(new Date()>=new Date(2027,0,1))throw new Error("the tree is closed");if(dailyCount("g")>=5)throw new Error("5 gifts a day max");
   const an=!!o.anon||!o.from;const g={msg:clean(o.msg,120),to:String(o.to||"all").slice(0,60),from:an?"anon":String(o.from).slice(0,60),anon:an,box:["red","green","gold","blue"].includes(o.box)?o.box:"red",ribbon:["gold","silver","red","white"].includes(o.ribbon)?o.ribbon:"gold"};
   await a.add("gifts",g,30);try{localStorage.setItem("g49giftN",String((+localStorage.getItem("g49giftN")||0)+1))}catch(e){}bumpDaily("g");},
  postChat:async o=>{const an=!!o.anon||!o.name;const m={msg:clean(o.msg,200),name:an?"anon":String(o.name).slice(0,60),anon:an};if(api._lastChat===m.msg)throw new Error("same message twice");await a.add("chat",m,5);api._lastChat=m.msg;},
  del:(c,id)=>a.del(c,id),kv:a.kv||null,raw:a.raw||null};
 return api;})();
window.G49NET_READY=ready;ready.then(api=>{window.G49NET=api;window.dispatchEvent(new CustomEvent("g49net",{detail:api}));});
export default ready;
