/* เกม 49 · 📁 character dossier — the single-card view opens as a classified folder.
   Papers: ประจำตัว · ชีวประวัติ (+ memo from a classmate) · ผลประเมิน (original pentagon) · บันทึกภาคสนาม · ร่าง.
   All text is composed from data already in the game (stats, class, kit, pros/cons, rival/synergy). */
(function(){'use strict';
const G=n=>{try{return(0,eval)(n)}catch(e){}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const h32=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const pk=(arr,seed,k)=>arr[(h32(seed+'|'+(k||''))%arr.length)];
const LSj=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d}catch(e){return d}};
const ST=['วิชาการ','กำลังกาย','ความเป็นทหาร','สังคม','การทำงาน'];
const STE=['ACADEMIC','MUSCLE','MILITARY','SOCIAL','WORKSKILL'];
const TOP=[
 ['ผลการเรียนอยู่ในกลุ่มหัวแถวของรุ่น และมักเป็นคนที่เพื่อนมาขอชีทก่อนสอบ','บันทึกการเรียนสม่ำเสมอ อาจารย์หลายท่านจำชื่อได้จากคำถามในห้อง','อ่านทันก่อนสอบเสมอ และอธิบายให้เพื่อนเข้าใจได้ในประโยคเดียว'],
 ['สมรรถภาพร่างกายเป็นจุดเด่น ผ่านการทดสอบภาคสนามโดยไม่ต้องลุ้น','ถูกเรียกใช้ทุกครั้งที่มีงานต้องยก แบก หรือวิ่ง','ยังเหลือแรงเมื่อคนอื่นนั่งพักกันหมดแล้ว'],
 ['ระเบียบวินัยและท่าทางทหารอยู่ในระดับที่ครูฝึกหยิบมาเป็นตัวอย่าง','ยืนแถวตรง ขานรับชัด และแทบไม่เคยถูกเรียกชื่อซ้ำ','เครื่องแบบเรียบร้อยแม้ในวันที่ทั้งรุ่นอดนอน'],
 ['เป็นศูนย์กลางของวงคุย ประสานงานได้ทั้งเพื่อนและผู้บังคับบัญชา','รู้จักคนแทบทุกหน่วย และมักเป็นคนแรกที่รู้ข่าว','ทำให้ห้องที่เงียบที่สุดกลับมาคุยกันได้'],
 ['งานที่ได้รับมอบหมายเสร็จตรงเวลาเกือบทุกครั้ง','ในวอร์ดเป็นคนที่พี่ ๆ ไว้ใจให้ถือเคสต่อ','ทำงานเงียบ ๆ แต่ผลงานพูดแทนได้เสมอ']];
const LOW=['ด้านวิชาการยังมีช่องให้เติบโต','กำลังกายยังต้องฝึกเพิ่มอีกนิด','ท่าทางทหารยังต้องเก็บรายละเอียด','ยังเงียบในวงที่ไม่คุ้นเคย','ยังต้องจัดลำดับงานให้คมขึ้น'];
const COMP=['หัวไวกว่าที่หน้าตาบอก','แรงเยอะกว่าที่ใครคาด','ยืนแถวได้นิ่งจนน่าหงุดหงิด','คุยกับใครก็ได้ภายในห้านาที','ทำงานเสร็จก่อนผมทุกครั้ง'];
const SOFT=[[/ติดเมีย|ติดแฟน|เมีย|แฟน|กิ๊ฟ/,'สมาธิหลุดเมื่อมีสายเข้า 📱'],[/นอน|หลับ|ตื่นสาย|ง่วง/,'แบตหมดเร็วหลังเที่ยงคืน 😴'],[/ขี้เกียจ|ไม่ทำงาน|ไม่สนใจ|เท|ไม่รับผิดชอบ/,'ต้องมีคนกระตุ้นนิดหน่อยถึงจะเข้าเกียร์'],
 [/พูดไม่รู้เรื่อง|สื่อสาร|คุยกับอาจารย์/,'การสื่อสารยังต้องฝึกให้ชัดขึ้น'],[/โม้/,'เล่าเรื่องเก่ง บางทีเก่งเกินไป'],[/ท่าทหาร|ซึม|สึม|ฝึก/,'ท่าทหารยังต้องเก็บรายละเอียด'],[/ร้อย ?4/,'ไม่ใช่สายเดินทางไกล'],
 [/หิว|กินเยอะ|กินจุ/,'ประสิทธิภาพลดลงเมื่อหิว 🍜'],[/มาสาย|สาย/,'นาฬิกาชีวิตเดินช้ากว่าคนอื่นนิดหน่อย ⏰'],[/ใจร้อน|อารมณ์/,'ใจร้อนเมื่อแผนไม่เป็นไปตามที่คิด'],[/เงียบ|ขี้อาย/,'ต้องใช้เวลาอุ่นเครื่องในกลุ่มใหม่']];
const DEP={'แนวหน้า':'แนวหน้าที่ต้องรับแรงกดดัน','ซัพพอร์ต':'ตำแหน่งสนับสนุนกลางทีม','นักอัญเชิญ':'ตำแหน่งที่ใช้ความคิดสร้างสรรค์','มือปืน':'ระยะไกลที่ต้องการความแม่นยำ','นักลอบสังหาร':'งานเจาะจุดที่ต้องการความเร็ว','แทงก์':'แนวหน้าที่ต้องรับความเสียหายแทนทีม','ฮีลเลอร์':'ตำแหน่งดูแลทีม','เบอร์เซิร์กเกอร์':'จุดปะทะที่ต้องการแรงกระแทก'};
/* ── data helpers ── */
const RGP=()=>G('RGP')||[],FAM=()=>G('FAM_OF')||{};
const byName=n=>RGP().find(p=>p.name===n);
const baseOf=p=>FAM()[p.name]||p.name;
const grade=v=>{try{return G('gradeO')(+v)}catch(e){return ''}};
const nick=p=>{const n=p.pcm&&p.real?p.real:p.name;return String(n).split(' ')[0]};
function callOf(p){if(/^รัญชน์ เทวา/.test(p.name))return 'REDACTED';try{const P=window.TCG&&TCG.pool&&TCG.pool();if(P){const b=baseOf(p);const e=Object.values(P).find(x=>x.who===p.name&&x.set!=='FS')||Object.values(P).find(x=>x.who===b&&x.set==='B49')||Object.values(P).find(x=>x.n===p.name);if(e)return e.call.split(' · ')[0]}}catch(e){}return nick(p).toUpperCase()}
const cls=p=>{try{return(G('BR_CLS')||{})[G('brClassOf')(p)]||{}}catch(e){return{}}};
const kit=p=>{try{return(G('brKit')(p)||{}).t||''}catch(e){return''}};
const is48=p=>!!(p.pcm||p.cat==='ก'||p.cat==='ข'||p.name==='นายเซมเบ้');
const isDev=p=>p&&/^รัญชน์ เทวา/.test(p.name);
const DEVBIO=`รัญชน์ เข้าประจำการรุ่น 49 ในฐานะช่างภาพประจำรุ่น ภาพเกือบทุกใบที่รุ่นใช้เป็นความทรงจำมาจากกล้องของเขา และในช่วงหลัง ทุกบรรทัดของเกมนี้ก็ผ่านมือเขามาเช่นกัน เขามักอยู่หลังกล้องหรือหลังหน้าจอ จึงแทบไม่มีภาพของตัวเองในอัลบั้มรุ่น</p><p class="dz-type">แฟ้มทุกเล่มในตู้นี้ถูกเขียน ถูกให้คะแนน และถูกจัดเรียงโดยใครสักคน ไม่มีใครในรุ่นจำได้ว่าใครอาสา เมื่อถามเขา เขาตอบเพียงว่า “มีคนต้องทำ” แล้วกลับไปทำงานต่อ งานของตัวเองยังค้างอยู่เหมือนเดิม</p><p class="dz-type"><s class="dz-red">ผู้ประเมิน: ร.</s> ในสนาม เขาเล็งด้วยสายตาช่างภาพ คือรอจังหวะที่ใช่แล้วกดครั้งเดียว ผู้ตรวจแฟ้มบันทึกไว้ว่าลายมือในช่องผลประเมินของทุกแฟ้ม <u>คล้ายกับลายมือในแฟ้มนี้อย่างน่าประหลาด</u> และแฟ้มนี้เป็นแฟ้มเดียวที่ช่องผู้ประเมินว่างเปล่า`;
let SQ=null,SQn=-1;
function SQB(p,s,c){try{if(!window.SQ)return '';const x=p._sq||(/^รัญชน์ เทวา/.test(p.name)?'Zulu':(sqBuild()[p.name]||{}).w);const h=x?window.SQ.logo(x,s,c):'';return c?h:h?h+' ':''}catch(e){return ''}}
function sqBuild(){const A=((G('ALLP')?G('ALLP')():G('PEOPLE'))||[]).filter(q=>!/[·]/.test(q.name));if(SQ&&SQn===A.length)return SQ;SQn=A.length;SQ={};
 const WIN=G('WIN')||{},OV=window.DZ_LEAD||{},er=q=>{const w=WIN[q.name.split(' ')[0]];return w&&!q.secret&&!q.npc?w[1]:0};
 const gk=q=>isDev(q)?null:q.cat==='ง'?'A':q.cat==='จ'?'B':q.cat==='β'?'D':q.cat==='50m'?'F':q.cat==='50f'?'K':q.cat==='ญ'?'J':q.cat==='ก'?'M':(q.cat==='ข'||q.pcm)?'N':q.cat==='ลับ'?'S':null;
 const GR={A:[['Alpha'],3],B:[['Bravo','Charlie'],4],D:[['Delta','Echo'],4],F:[['Foxtrot','Golf','Hotel','India'],4],K:[['Kilo','Lima'],4],J:[['Juliet'],4],M:[['Mike'],4],N:[['November'],4],S:[['Sierra'],4]};
 const by={};A.forEach(q=>{const g=gk(q);if(g)(by[g]=by[g]||[]).push(q)});
 Object.keys(by).forEach(g=>{const [W,size]=GR[g],L=by[g].sort((a,b)=>a.i-b.i),stat=!L.some(q=>q.betaS),np=W.length;
  const pl=W.map(()=>[]);const base=Math.floor(L.length/np),ex=L.length%np;let k=0;W.forEach((_,x)=>{const n=base+(x<ex?1:0);pl[x]=L.slice(k,k+n);k+=n});
  const el=L.filter(er).sort((a,b)=>er(a)-er(b));
  el.forEach((q,r)=>{const want=r<np?r:0,cur=pl.findIndex(P=>P.includes(q));if(cur===want)return;const P=pl[want],sw=P.find(x=>!er(x));if(!sw)return;P[P.indexOf(sw)]=q;pl[cur][pl[cur].indexOf(q)]=sw});
  pl.forEach((P,x)=>{if(!P.length)return;const rank=q=>er(q)?1000-er(q):OV[q.name]==='หมวด'?500:OV[q.name]==='หน่วย'?400:stat?(+q.ov||0):-P.indexOf(q)/1000;
   const ord=P.slice().sort((a,b)=>rank(b)-rank(a)),nt=Math.ceil(P.length/size),leaders=stat?ord.slice(0,nt):Array.from({length:nt},(_,t)=>P[Math.round(t*P.length/nt)]),rest=P.filter(q=>!leaders.includes(q));
   const tb=Math.floor(P.length/nt),tx=P.length%nt;let r=0;
   leaders.forEach((ld,t)=>{const n=tb+(t<tx?1:0),mem=[ld].concat(rest.slice(r,r+n-1));r+=n-1;
    mem.forEach((q,pos)=>{SQ[q.name]={w:W[x],t:t+1,pos,role:t===0&&pos===0?'plt':pos===0?'tl':'mem',team:mem,plt:leaders[0]}})})})});
 return SQ}
const DZU=p=>{try{if(isDev(p))return 'Zulu 0-0';const s=sqBuild()[p.name];return s?`${s.w} ${s.t}-${s.pos}`:''}catch(e){return ''}};
const DZSQ=p=>{try{if(isDev(p))return '';const s=sqBuild()[p.name];if(!s)return '';const cs=q=>{try{return callOf(q)}catch(e){return nick(q)}};
 const row=(q,lab,star)=>{const t=sqBuild()[q.name];return `<button class="dz-sqr${q.name===p.name?' me':''}" data-go="${esc(q.name)}"><img src="${q.img}" alt=""><span class="dz-sqc">${star}${t?` ${t.t}-${t.pos}`:''}</span><b>${esc(cs(q))}</b><small>${lab}</small></button>`};
 const lab=q=>{const t=sqBuild()[q.name];return t.role==='plt'?'หัวหน้าหมวด':t.role==='tl'?'หัวหน้าหน่วย':'ลูกทีม'},st=q=>{const t=sqBuild()[q.name];return t.role==='plt'?'★★':t.role==='tl'?'★':'·'};
 const team=s.team.filter(q=>!(s.t===1&&q===s.plt));
 return `<div class="dz-sq"><div class="dz-sqh">${SQB({name:'',_sq:s.w},34,'dz-sqC')}หน่วย ${esc(s.w.toUpperCase())}${s.role!=='mem'?` · <b>${s.role==='plt'?'★★ หัวหน้าหมวด':'★ หัวหน้าหน่วย'}</b>`:''}</div>${row(s.plt,'หัวหน้าหมวด','★★')}<div class="dz-sqt">ทีม ${s.t}</div>${team.map(q=>row(q,lab(q),st(q))).join('')}</div>`}catch(e){return ''}};
const DZ_LO=p=>{let k;try{k=G('brKit')(p)}catch(e){}if(!k)return '<p class="dz-type">ไม่มีข้อมูลอุปกรณ์</p>';
 const K=window.DZ_KIT||{},tp=K[p.name]||K[p.name.split(' ')[0]]||[],WK=G('BR_WK')||{},C=(G('BR_CLS')||{})[G('brClassOf')(p)]||{},cs=(()=>{try{return nick(p)}catch(e){return p.name}})();
 const D=(f,a)=>{try{return f(a)}catch(e){return ''}},wpD=D(G('brWpD'),k.wp),abD=k.ab.d||D(G('brED'),k.ab.e),ulD=k.ul.d||D(G('brED'),k.ul.e);
 const gen=[`${esc(k.wp.n)} คืออาวุธประจำตัวของ ${esc(cs)} ทำงานแบบ${esc(WK[k.wp.k]||'เฉพาะตัว')} และใช้ได้ตลอดทั้งเกมโดยไม่ต้องรอ ในฐานะ${esc(C.n||'')} หน้าที่หลักของอาวุธนี้คือ${esc(C.d||'สร้างแรงกดดัน')} ให้สอดคล้องกับบทบาทของทีม`,
  `${esc(k.ab.n)} ใช้ได้ทุก ${k.ab.cd||'?'} วินาที จึงเป็นเครื่องมือที่ต้องเลือกจังหวะมากกว่ากดทันทีที่พร้อม การใช้ทักษะให้ตรงเวลาคือสิ่งที่แยกผู้เล่นทั่วไปออกจากผู้เล่นที่เข้าใจ ${esc(cs)} จริง ๆ`,
  `${esc(k.ul.n)} คืออัลติเมตที่ต้องชาร์จจากการต่อสู้ ใช้ได้ไม่บ่อยและมักเป็นตัวตัดสินช่วงสำคัญของเกม ผู้เล่นที่เก็บไว้ใช้ในจังหวะที่ถูกต้องจะได้ผลมากกว่าการใช้ทันทีหลายเท่า`];
 const slot=(lab,o,d,g,t)=>{const [u,a]=(t||'').split('|');return `<div class="dz-ld"><div class="dz-lh"><span>${o.ic||'•'}</span><div><small>${lab}</small><b>${esc(o.n)}</b></div></div><div class="dz-ls">${d||''}</div><p>${g}</p>${u?`<p><b>ใช้เมื่อ</b> ${esc(u)}</p>`:''}${a?`<p><b>ระวัง</b> ${esc(a)}</p>`:''}</div>`};
 return `<div class="dz-lc">${esc((C.ic||'')+' '+(C.n||''))} · <b>${esc(k.t||'')}</b>${C.syn?` · โบนัสคลาส ${esc(C.syn[0])} / ${esc(C.syn[1])}`:''}</div>`+slot('อาวุธหลัก',k.wp,wpD,gen[0],tp[0])+slot('ทักษะ · ทุก '+(k.ab.cd||'?')+' วิ',k.ab,abD,gen[1],tp[1])+slot('อัลติเมต',k.ul,ulD,gen[2],tp[2])};
const DZA={'LGTV ปาลิน':'ปาลินธน์','ปาลิน X ภูมิพัฒน์':'ปาลินธน์'};
const dzSeen=()=>{try{return JSON.parse(localStorage.getItem('dzSeen')||'[]')}catch(e){return[]}};
const vxOf=fn=>{const V=window.DZ_VAR||{},F=G('FAM_OF')||{};return Object.keys(V).filter(k=>{const b=F[k]&&F[k]!==k?F[k].split(' ')[0]:DZA[k]||k.split(/[ ·]/).find(w=>w===fn);return b===fn})};
const bx=p=>{const V=window.DZ_VAR||{},B=window.DZ_BIO||{},B3=window.DZ_B3||{},fn=p.name.split(' ')[0];
 if(V[p.name]){try{const S=dzSeen();if(!S.includes(p.name)){S.push(p.name);localStorage.setItem('dzSeen',JSON.stringify(S))}}catch(e){}return `</p><p class="dz-type"><b>คำแถลง</b> — ${esc(V[p.name])}`}
 const k=B[p.name]?p.name:fn,t=B[k],t3=(B3[k]||[])[0];const hasL=!V[p.name]&&!!((window.DZ_LONG||{})[p.name]||(window.DZ_LONG||{})[fn]);let o=(isDev(p)||hasL)?'':(t?`</p><p class="dz-type">${esc(t)}`:'')+(t3?`</p><p class="dz-type">${esc(t3)}`:'');
 const L=B[p.name]&&p.name!==fn?[]:vxOf(fn);if(L.length){let op=new Set;try{G('famOpen')().forEach(x=>op.add(x))}catch(e){}try{(G('secUnlocked')()||[]).forEach(x=>op.add(x))}catch(e){}const S=dzSeen(),F=G('FAM_OF')||{};
  o+=`</p><div class="dz-vx"><div class="dz-vh">แฟ้มร่างอื่น · ${L.filter(n=>op.has(n)||S.includes(n)).length}/${L.length}</div>${L.map(n=>op.has(n)||S.includes(n)?`<p><b>${esc(n)}</b> — ${esc(V[n])}</p>`:`<p class="lk">🔒 ${F[n]||/Dev Mode/.test(n)?esc(n):'ร่างที่ยังไม่พบ'} — พบร่างนี้เพื่อปลดล็อกบันทึก</p>`).join('')}</div><p class="dz-type" style="display:none">`}
 return o};
const mx=p=>{const B3=window.DZ_B3||{},k=B3[p.name]?p.name:p.name.split(' ')[0];return (window.DZ_VAR||{})[p.name]?null:(B3[k]||[])[1]};
const roster=p=>is48(p)?['PCM48','รุ่นพี่ PCM48 ที่กลับมาช่วยรุ่นน้อง','p48']:p.secret&&baseOf(p)===p.name?['แฟ้มลับ','แฟ้มที่ไม่อยู่ในทะเบียนปกติ','sec']:p.cat==='จ'?['ทุน สธ.','นักเรียนทุนกระทรวงสาธารณสุข','sth']:p.cat==='ญ'?['หญิงแห่ง 49','หนึ่งในหญิงแห่งรุ่น 49','fem']:['ทุน ทบ.','นักเรียนทุนกองทัพบก','army'];
const classifiedAssessment=p=>{
  const special=isDev(p),is59=p.name==='#59',isTally=p.name==='Tally';
  const [t,l]=idx(p.s||[]),r=roster(p),cl=cls(p),pr=pros(p),w=weak(p),sy=relOf(p,'SYN'),rv=relOf(p,'RIV'),has=!!(p.s&&p.s.length);
  const top=has?ST[t]:'ข้อมูลสมรรถนะยังไม่ครบ',low=has?ST[l]:'รอการประเมินเพิ่มเติม',role=cl.n||r[1];
  const redact=(n)=>'<span class="dz-redact '+(n>1?'long':'')+'" style="display:inline-block;width:'+n+'px;height:11px;transform:scaleX(1);vertical-align:middle"></span>';
  const row=(a,b,c,i)=>'<div class="dz-intel-row"><div><small>'+a+'</small><b>'+b+'</b></div>'+redact(i===undefined?90:i)+'<small class="dz-intel-code">'+c+'</small></div>';
  if(is59){
    const body='<p class="dz-type">ไม่พบข้อมูลยืนยันตัวตนของรหัส <b>#59</b> ในทะเบียนกำลังพลปกติ ไม่มีวันรายงานตัว ไม่มีประวัติการเข้าเวร และไม่พบเอกสารต้นฉบับที่ระบุผู้อนุมัติการเพิ่มชื่อ</p><p class="dz-type">อย่างไรก็ตาม ทุกครั้งที่มีการตรวจนับรายชื่อ จะพบรหัสนี้ปรากฏอยู่ในบัญชีเสมอ แม้จำนวนรายชื่อในทะเบียนหลักจะไม่ตรงกันก็ตาม</p><p class="dz-type"><b>ข้อสังเกต:</b> บันทึกที่หลงเหลือไม่ชี้ว่า #59 เป็นบุคคลที่ถูกลืม แต่กลับให้ภาพของรายการที่ไม่ควรมีอยู่ตั้งแต่แรก</p>'+row('ความผิดปกติของทะเบียน','รายการที่เพิ่มกลับมาเอง','บัญชีรายชื่อ · ฉบับปิดผนึก',112)+row('หลักฐานอ้างอิง','บรรทัดที่ไม่มีผู้ลงชื่อ','ต้นฉบับถูกระงับ',98)+'<p class="dz-intel-code"><b>สถานะ:</b> ยังตรวจสอบไม่ได้ · <b>คำสั่ง:</b> ห้ามลบชื่อออกจากบัญชีจนกว่าจะทราบที่มา</p>';
    return '<section class="dz-intel root anomaly-59"><div class="dz-classified-stamp">ลับสูงสุด<br><small>ห้ามเปิดเผย · ๐๕๙</small></div><div class="dz-intel-top"><b>แฟ้มความผิดปกติ · หมายเลข ๕๙</b><span>ระดับสิทธิ์: ปกปิดถาวร</span></div>'+body+'<div class="dz-intel-warning">คำเตือน: หากตรวจนับแล้วพบชื่อ #59 อีกครั้ง ให้บันทึกจำนวนเดิมไว้ ห้ามแก้ไขย้อนหลัง และห้ามลบชื่อออกจากทะเบียน</div></section>';
  }
  if(isTally){
    const body='<p class="dz-type">แทลลี่ไม่ได้ถูกบันทึกในฐานะกำลังพลหรือผู้เข้ารับการฝึก แต่ปรากฏอยู่ในบันทึกประกอบการนับรายชื่อและความทรงจำของหน่วย ลักษณะการทำงานคล้ายผู้ดูแลบัญชีที่ไม่ยอมให้ชื่อใดหายไปจากทะเบียน</p><p class="dz-type">ข้อมูลที่ตรวจสอบได้เชื่อมโยงแทลลี่กับสมุดบันทึก รายชื่อทั้ง 49 คน และเหตุการณ์ที่มีชื่อหนึ่งหายไปจากบรรทัดถัดไป บทบาทของแทลลี่จึงไม่ใช่การประเมินกำลังรบ แต่เป็นการรักษาความต่อเนื่องของรายชื่อ</p>'+row('หน้าที่ที่พบ','ผู้ดูแลบัญชีรายชื่อ','สมุดบันทึก · ฉบับส่วนตัว',100)+row('รูปแบบการปฏิบัติ','นับซ้ำเพื่อยืนยันว่าทุกคนยังอยู่','บันทึกต่อเนื่อง',108)+row('ประเด็นที่ต้องติดตาม','รายชื่อที่หายไปจากบรรทัดถัดไป','เหตุการณ์ยังไม่คลี่คลาย',96)+'<p class="dz-intel-code"><b>สถานะ:</b> ผู้ดูแลบันทึก · <b>ข้อกำชับ:</b> อย่าปิดสมุดก่อนตรวจนับครบทุกชื่อ</p>';
    return '<section class="dz-intel anomaly-tally"><div class="dz-classified-stamp">เอกสารลับ<br><small>ห้ามปิดแฟ้ม · ๔๙/๔๙</small></div><div class="dz-intel-top"><b>บันทึกเฝ้าระวัง · แทลลี่</b><span>ระดับสิทธิ์: จำกัดพิเศษ</span></div>'+body+'<div class="dz-intel-warning">บันทึกเตือน: การนับยังไม่สิ้นสุด ตราบใดที่ยังมีชื่อหนึ่งชื่อไม่ถูกเรียก หากสมุดปิดเอง ให้เริ่มนับใหม่ตั้งแต่หน้าแรก</div></section>';
  }
  const missionMode=h32(p.name+'|operational-assessment')%6;
  const missionTypes=['การควบคุมพื้นที่และรักษาแนว','การเข้าตรวจสอบพื้นที่เสี่ยง','การสนับสนุนกำลังหลัก','การเฝ้าตรวจและรวบรวมข่าวสาร','การถอนกำลังและคุ้มกันหน่วย','การตอบสนองต่อเหตุฉุกเฉิน'];
  const missionRisks=['การสื่อสารขาดช่วงระหว่างเปลี่ยนแนว','การเปิดเผยตำแหน่งจากการเคลื่อนที่ซ้ำ','การใช้ทรัพยากรเกินแผนเมื่อสถานการณ์ยืดเยื้อ','การประเมินภัยคุกคามจากข้อมูลไม่ครบ','การประสานงานกับหน่วยข้างเคียงล่าช้า','การตัดสินใจภายใต้แรงกดดันสูง'];
  const missionOrders=['ยืนยันพิกัดและช่องทางสื่อสารก่อนเริ่มปฏิบัติ','กำหนดจุดรายงานตัวสำรองและเวลาตรวจสอบกำลังพล','รักษาทรัพยากรสำรองสำหรับภารกิจต่อเนื่อง','ห้ามขยายขอบเขตภารกิจโดยไม่มีคำสั่งยืนยัน','จัดผู้รับช่วงหน้าที่ให้ชัดเจนก่อนถอนกำลัง','รายงานความผิดปกติผ่านสายบังคับบัญชาทันที'];
  const mission=missionTypes[missionMode],risk=missionRisks[(missionMode+h32(p.name+'risk'))%6],order=missionOrders[(missionMode+h32(p.name+'order'))%6];
  const rows=special?[
    ['สถานะการเข้าถึงคลังข้อมูล','ตรวจพบสิทธิ์เรียกดูนอกเหนือรายการปกติ','บันทึกการเข้าถึง: ปิดผนึก'],
    ['ความสมบูรณ์ของหลักฐาน','ลำดับเอกสารบางชุดไม่ต่อเนื่อง','หมายเลขอ้างอิง: ปกปิด'],
    ['การควบคุมสำเนา','ไม่สามารถยืนยันผู้ถือครองทุกฉบับ','บัญชีผู้รับมอบ: ปกปิด'],
    ['ข้อยกเว้นด้านคำสั่ง','พบการอนุมัติที่ไม่ปรากฏในสายงานปกติ','ผู้มีอำนาจ: ปกปิด'],
    ['คำสั่งปฏิบัติ','ระงับการทำสำเนาและการเคลื่อนย้ายเอกสาร','คำสั่งต้นฉบับ: ปิดผนึก']
  ]:[
    ['ภารกิจที่ใช้ประเมิน',mission,'บันทึกภารกิจ: จำกัด'],
    ['ขีดความสามารถเด่น',has?'สมรรถนะสูงสุด: '+top:'ยังไม่มีข้อมูลสมรรถนะครบถ้วน','ผลทดสอบ: บางส่วน'],
    ['ข้อจำกัดเชิงปฏิบัติการ',has?'สมรรถนะที่ต้องเฝ้าระวัง: '+low:'ต้องเก็บข้อมูลเพิ่มเติม','บันทึกผู้ควบคุม: ปิดผนึก'],
    ['ความเสี่ยงประจำภารกิจ',risk,'การประเมินความเสี่ยง: จำกัด'],
    ['คำสั่งสำหรับรอบถัดไป',order,'เผยแพร่เฉพาะผู้บังคับบัญชา']
  ];
  const intro=special?'เอกสารฉบับนี้เป็นรายงานตรวจสอบความมั่นคงของระบบจัดเก็บหลักฐาน ไม่ใช่การประเมินประวัติบุคคล พบความคลาดเคลื่อนของสิทธิ์เข้าถึงและสายการครอบครองเอกสาร ซึ่งยังไม่สามารถระบุผู้อนุมัติหรือช่วงเวลาที่เริ่มเกิดเหตุได้':'รายงานนี้จัดทำเพื่อประเมินความพร้อมใช้งานในภารกิจ โดยพิจารณาขีดความสามารถ ข้อจำกัด ความเสี่ยง และมาตรการควบคุม ไม่ใช้ข้อความจากประวัติส่วนบุคคลเป็นหลักฐานยืนยันผลการปฏิบัติ';
  const detail=special?'ให้ถือว่าคลังข้อมูลดังกล่าวเป็นพื้นที่ควบคุมพิเศษ ห้ามแก้ไขต้นฉบับ ห้ามสร้างสำเนาเพิ่มเติม และต้องบันทึกผู้เข้าถึงทุกครั้ง':'ผลประเมินเบื้องต้น: '+(has?'ขีดความสามารถเด่นด้าน'+top+'; จุดที่ต้องติดตามด้าน'+low:'ข้อมูลไม่เพียงพอสำหรับรับรองความพร้อมเต็มรูปแบบ')+' · หน่วยรับผิดชอบ: '+esc(role||r[1])+' · รูปแบบภารกิจที่ใช้เทียบ: '+mission;
  const html=rows.map((x,i)=>row(x[0],x[1],x[2],special?118:82)).join('');
  const supplemental=(()=>{
    const load=(()=>{try{return G('brKit')(p)||{}}catch(e){return {}}})();
    const weapon=esc(load.wp&&load.wp.n||'อุปกรณ์ประจำตำแหน่ง'),ability=esc(load.ab&&load.ab.n||'ทักษะประจำตำแหน่ง'),ultimate=esc(load.ul&&load.ul.n||'ขีดความสามารถสนับสนุน');
    const mode=h32(p.name+'|supp-case')%6;
    const incidents=['รายงานหลังภารกิจระบุว่าการตอบสนองต่อคำสั่งเปลี่ยนไปเมื่อช่องทางหลักขัดข้อง','พบความต่างระหว่างบันทึกการใช้อุปกรณ์กับเวลารายงานผล','การประสานงานระหว่างจุดควบคุมมีช่วงเวลาที่ไม่สามารถยืนยันได้','ผลการฝึกจำลองแสดงข้อจำกัดเมื่อภารกิจยืดเยื้อเกินแผน','พบการตัดสินใจนอกลำดับขั้นที่ต้องตรวจสอบคำสั่งต้นทาง','รายงานผู้ควบคุมระบุว่าต้องทดสอบความพร้อมภายใต้เงื่อนไขกดดันเพิ่มเติม'];
    const findings=['ยังไม่พบหลักฐานว่าความคลาดเคลื่อนดังกล่าวกระทบความสำเร็จของภารกิจ แต่ต้องตรวจสอบซ้ำ','อุปกรณ์ที่ระบุสอดคล้องกับภารกิจ อย่างไรก็ตามยังขาดบันทึกยืนยันการตรวจสภาพก่อนใช้งาน','ควรแยกผลการทดสอบออกจากผลการปฏิบัติจริงก่อนอนุมัติระดับความพร้อม','ความเสี่ยงหลักอยู่ที่การส่งต่อข้อมูล ไม่ใช่ขีดความสามารถเฉพาะบุคคล','ยังไม่สามารถสรุปสาเหตุได้จนกว่าจะได้รับบันทึกจากผู้ควบคุมครบทุกจุด','ให้คงสถานะพร้อมปฏิบัติแบบมีเงื่อนไข และประเมินซ้ำหลังการฝึกครั้งถัดไป'];
    const actions=['จัดทำบันทึกหลังภารกิจและเทียบเวลาจากทุกช่องทาง','ตรวจสภาพอุปกรณ์และลงนามรับ-ส่งก่อนเริ่มงาน','ทดสอบแผนสื่อสารสำรองภายใต้สภาวะจำกัด','กำหนดผู้มีอำนาจอนุมัติการเปลี่ยนแผนให้ชัดเจน','เพิ่มผู้สังเกตการณ์อิสระในการฝึกครั้งถัดไป','ระงับการสรุปผลจนกว่าหลักฐานต้นฉบับจะครบถ้วน'];
    const title=['รายงานประเมินความพร้อม','บันทึกความคลาดเคลื่อน','ผลตรวจสอบการใช้อุปกรณ์','รายงานการประสานงาน','บันทึกการตัดสินใจ','ข้อเสนอแนะหลังการฝึก'];
    if(special)return '<div class="dz-intel-annex"><div class="dz-intel-top"><b>ภาคผนวกข่าวกรอง — การควบคุมหลักฐาน</b><span>ระดับสิทธิ์: '+redact(86)+'</span></div><p class="dz-type"><b>เรื่อง:</b> ความไม่สอดคล้องของสายการครอบครองเอกสารภาพและทะเบียนจัดเก็บ พบชุดข้อมูลที่ถูกเรียกดูโดยไม่มีรายการเบิกจ่ายตรงกัน และมีเอกสารบางส่วนที่ไม่ปรากฏในดัชนีค้นคืนมาตรฐาน</p><p class="dz-type"><b>ข้อค้นพบ:</b> '+incidents[mode]+' มีร่องรอยการเข้าถึงจากบัญชีที่ไม่สามารถผูกกับคำสั่งมอบหมายได้อย่างสมบูรณ์</p><p class="dz-type"><b>มาตรการควบคุม:</b> แยกต้นฉบับออกจากสำเนา จัดทำค่าอ้างอิงของเอกสารทุกชุด และเก็บบันทึกการเข้าถึงแบบอ่านอย่างเดียว ห้ามลบหรือเขียนทับรายการเดิม</p><p class="dz-type"><b>ข้อประเมิน:</b> ความเสี่ยงอยู่ที่ความสมบูรณ์ของหลักฐานและการกำกับสิทธิ์ ไม่ใช่เนื้อหาของภาพเพียงอย่างเดียว ยังไม่ควรระบุผู้รับผิดชอบจนกว่าจะตรวจสอบสายการอนุมัติครบถ้วน</p><p class="dz-intel-code"><b>คำสั่ง:</b> '+actions[mode]+'<br><b>สถานะ:</b> อยู่ระหว่างตรวจสอบ · ห้ามเผยแพร่ภายนอก</p></div>';
    return '<div class="dz-intel-annex"><div class="dz-intel-top"><b>ภาคผนวกข่าวกรอง — รายงานหลังภารกิจ</b><span>ระดับสิทธิ์: '+redact(86)+'</span></div><p class="dz-type"><b>ประเภทเอกสาร:</b> '+title[mode]+' · <b>หน่วย:</b> '+esc(r[0])+' · <b>หน้าที่ประเมิน:</b> '+esc(role||r[1])+'</p><p class="dz-type"><b>เหตุที่ต้องทบทวน:</b> '+incidents[mode]+'</p><p class="dz-type"><b>การตรวจเทียบอุปกรณ์:</b> '+weapon+' · <b>ทักษะที่เกี่ยวข้อง:</b> '+ability+' · <b>ขีดความสามารถสนับสนุน:</b> '+ultimate+'. ให้ยืนยันการใช้งานจากบันทึกการฝึกและผู้ควบคุมภารกิจ ไม่ใช้ข้อมูลในแฟ้มประวัติแทนหลักฐาน</p><p class="dz-type"><b>ข้อวิเคราะห์:</b> '+findings[mode]+' จุดที่ต้องติดตามคือ '+esc(w[0]||low)+'.</p><p class="dz-type"><b>ข้อสั่งการ:</b> '+actions[(mode+h32(p.name+'action'))%6]+'</p><p class="dz-intel-code"><b>ผลประเมิน:</b> '+(has?'พร้อมปฏิบัติภายใต้ข้อจำกัดที่ระบุ':'รอข้อมูลยืนยันก่อนรับรองความพร้อม')+'<br><b>การเผยแพร่:</b> เฉพาะผู้บังคับบัญชาและผู้ประเมินที่ได้รับมอบหมาย</p></div>';
  })();
  const link=special?'':(sy?'บันทึกคู่หู: '+esc(nick(sy)):(rv?'บันทึกคู่ปรับ: '+esc(nick(rv)):'ความสัมพันธ์: ยังไม่มีข้อมูลยืนยัน'));
  return '<section class="dz-intel '+(special?'root':'')+'"><div class="dz-intel-top"><b>'+(special?'การประเมินระดับสิทธิ์สูงสุด':'การประเมินลับ')+'</b><span>'+(special?'ระดับสิทธิ์: สูงสุด':'ระดับสิทธิ์: ระดับ ๒ · เฉพาะผู้ได้รับอนุญาต')+'</span></div><p class="dz-type">'+intro+'</p><p class="dz-type">'+esc(detail)+'</p>'+supplemental+(link?'<p class="dz-intel-code">'+link+'</p>':'')+html+(special?'<div class="dz-intel-warning">คำเตือน: การเข้าถึงถูกจำกัดตามคำสั่งระดับสิทธิ์สูงสุด เอกสารบางส่วนยังคงปิดผนึก</div>':'<div class="dz-intel-warning">สถานะการประเมิน: เบื้องต้น · เปิดเผยข้อมูลเพียงบางส่วน · โปรดตรวจสอบกับบันทึกภาคสนาม</div>')+'</section>';
};
const pron=p=>p.cat==='ญ'?'เธอ':'เขา';
const self=p=>p&&p.cat==='ญ'?'ฉัน':'ผม';
const idx=s=>{let t=0,l=0;(s||[]).forEach((v,i)=>{if(v>s[t])t=i;if(v<s[l])l=i});return[t,l]};
const pros=p=>(p.notes&&p.notes.pros||[]).join(' ').split(/[\s,·]+/).filter(x=>x.length>1&&x.length<40).slice(0,3);
function weak(p){const DL=(window.DZ_LINES||{})[p.name.split(' ')[0]];if(DL&&DL[1]&&!p.secret)return[DL[1]].concat((()=>{const[,l]=idx(p.s);return p.s&&p.s[l]<3?[LOW[l]]:[]})()).slice(0,2);const raw=(p.notes&&p.notes.cons||[]).join(' ');const out=[];if(raw&&!/^\s*(ไม่ทราบ|-|—)\s*$/.test(raw))SOFT.forEach(([r,t])=>{if(r.test(raw)&&!out.includes(t))out.push(t)});
 const[,l]=idx(p.s);if(out.length<2&&p.s&&p.s[l]<3.5&&!out.includes(LOW[l]))out.push(LOW[l]);return out.slice(0,2)}
const relOf=(p,k)=>{try{const m=(window.V27&&V27[k])||{};const n=m[baseOf(p)];return n?byName(n)||RGP().find(x=>x.name.split(' ')[0]===String(n).split(' ')[0]):null}catch(e){return null}};
const isSpecial=p=>p.secret&&!p.pcm;
/* ── writing ── */
function bio(p){if(isDev(p))return DEVBIO;if(p.betaS)return `${esc(nick(p))} เข้าร่วมทีม Beta รุ่น ${p.beta50?'PCM50':'PCM49'} ในฐานะตัวละครทดลองเล่น ขณะนี้อยู่ในช่วงประเมินผล เพื่อทดสอบความสมดุลของตัวละครและระบบความสัมพันธ์ในเกม`;{const L=window.DZ_LONG||{},t=(window.DZ_VAR||{})[p.name]?null:(L[p.name]||L[p.name.split(' ')[0]]);if(t)return t.map(esc).join('</p><p class="dz-type">')}const[t]=idx(p.s),r=roster(p),c=cls(p),k=kit(p),pr=pros(p),n=nick(p),DL=(window.DZ_LINES||{})[p.name.split(' ')[0]];
 if(isSpecial(p)){const b=baseOf(p)!==p.name?byName(baseOf(p)):null;return `${b?`แฟ้มนี้แนบอยู่ท้ายแฟ้มของ ${esc(nick(b))} — `:''}ไม่มีวันที่เข้าประจำการ ไม่มีเลขทะเบียนที่ตรวจสอบได้ ผู้ที่เคยพบ${pron(p)}ในสนามจำได้เพียงชื่อเรียก “${esc(k||n)}” ${esc(pk(TOP[t],p.name))}`}
 return `${DL?esc(n)+' — '+esc(DL[0])+' '+(p.cat==='ญ'?'เธอ':'เขา'):esc(n)} เข้าประจำการรุ่น ${is48(p)?'48':'49'} ในฐานะ${r[1]}${c.n?` สายงาน${esc(c.n)}`:''} ${esc(pk(TOP[t],p.name))}${k?` ในสนามรู้จักกันในชื่อ “${esc(k)}”`:''}${pr.length&&!DL?` · เพื่อนร่วมรุ่นบันทึกไว้ว่า “${esc(pr.join(' '))}”`:''}`}
function memo(p){if(isDev(p))return{by:'R.',grader:1,txt:['แฟ้มนี้ไม่มีใครเขียนให้ เลยต้องเขียนเอง','','ถ้าคะแนนของใครดูไม่ยุติธรรม __อย่าโทษคนเขียนเกม__ เขาแค่บันทึกสิ่งที่เห็น']};const[t,l]=idx(p.s),n=nick(p),he=pron(p),pr=pros(p),w=weak(p);
 if(isSpecial(p))return{by:'R.',grader:1,txt:[`แฟ้มนี้ไม่ควรถูกเปิด`,`${esc(n)} __ไม่ได้อยู่ในรายชื่อเดิม__ แต่ทุกครั้งที่ฉันนับใหม่ ชื่อนี้กลับมาอยู่ในบรรทัดเดิมเสมอ`,`${ST[t]}อยู่ในเกณฑ์ที่ __ไม่ควรเป็นไปได้__ สำหรับคนที่ไม่มีวันเกิด`,`ให้เกรดไว้ก่อน แล้วค่อยถามว่าใครเป็นคนเขียน`]};
 let a=relOf(p,'SYN'),kind='syn';if(!a||a.name===p.name){a=relOf(p,'RIV');kind='riv'}
 if(!a||a.name===p.name){const L=(G('PEOPLE')||[]).filter(x=>x.name!==p.name);a=L.length?L[h32(p.name)%L.length]:null;kind='peer'}
 const I=self(a),pro=pr[0]||'';
 const S={syn:[`ถ้าต้องเลือกคู่ขึ้นวอร์ดตอนตีสาม ${I}เลือก${esc(n)} เพราะ${he} __${COMP[t].replace('ผม',I)}__`,`${ST[l]}อาจยังไม่ใช่จุดเด่นของ${he}ก็จริง แต่เวลาทุกอย่างพัง ${he}คือคนที่ __ยังยืนอยู่ข้าง ๆ__`,`${ST[t]}ของ${he}ทำให้งานของทั้งทีมเบาลงครึ่งหนึ่ง`,`อย่าบอก${he}ว่า${I}เขียนแบบนี้`],
  riv:[`ยอมรับก็ได้ว่า${esc(n)} ${COMP[t].replace('ผม',I)} — แต่ __อย่าเอาไปบอก${he}__`,`เวลาเจอกันในสนาม ${I}รู้ว่าต้องระวัง${ST[t]}ของ${he}`,`ส่วน${ST[l]}... ${I}__เก็บไว้เป็นไพ่ใบสุดท้าย__`,w[0]?`ข้อมูลภาคสนาม: ${esc(w[0])} ${I}จดไว้แล้ว`:`รอบหน้า${I}ไม่แพ้แน่`],
  peer:[`${I}ไม่ได้สนิทกับ${esc(n)}มาก แต่ทุกคนในรุ่นรู้ว่า${he} __${COMP[t].replace('ผม',I)}__`,`${ST[t]}คือสิ่งที่${I}จะยืมจาก${he}ถ้ายืมได้`,w[0]?`${esc(w[0])} — แต่ใครบ้างล่ะไม่มี`:`${he}ทำให้รุ่นนี้ดูดีขึ้นกว่าที่ควรเป็น`]};
 return{by:a?callOf(a):'—',byP:a,kind,txt:S[kind]}}
function assess(p){const[t,l]=idx(p.s),c=cls(p),s=p.s||[];const g=i=>`${grade(s[i])} · ${(+s[i]).toFixed(1)}`;
 return `ผลรวม ${grade(p.ov)} (${(+p.ov).toFixed(1)}) จุดแข็งหลักคือ${ST[t]} (${g(t)})${s[l]<s[t]?` จุดที่ต้องพัฒนาคือ${ST[l]} (${g(l)})`:''} แนะนำให้วางใน${DEP[c.n]||'ตำแหน่งที่ใช้จุดแข็งนี้ได้เต็มที่'}`}
const ink=t=>esc(t).replace(/__(.+?)__/g,'<u>$1</u>');
/* ── build ── */
function folder(p,orig){const r=roster(p),c=cls(p),k=kit(p),cs=callOf(p),g=grade(p.ov),m=memo(p),w=weak(p),pr=pros(p),special=isDev(p)||isSpecial(p),is59=p.name==='#59',isTally=p.name==='Tally';{const x=mx(p);if(x&&!m.grader)m.txt=m.txt.concat(['',x])}
 const type=p.name==='Grader รัญชน์'?'grader':p.name==='Tally'?'tally':is48(p)?'p48':isSpecial(p)?'sec':'std';
 const fileNo=`049-${String((h32(p.name)%900)+100)}`;
 const cmd=(()=>{const t=orig&&orig.querySelector('.cmdb, .rk, [class*=win]');const tx=orig?orig.textContent:'';const mm=/ผู้บังคับบัญชา[^\n]{0,30}?อันดับ\s*\d{1,2}(?!\d)/.exec(tx);return mm?mm[0].replace(/\s+/g,' '):''})();
 const fam=Object.entries(FAM()).filter(([f,b])=>b===baseOf(p)&&f!==baseOf(p)).map(([f])=>byName(f)).filter(Boolean);
 let un=[];try{un=G('secUnlocked')()||[]}catch(e){}
 const W=(()=>{try{return(G('brWins')()||{})[p.name]||0}catch(e){return 0}})(),st=(()=>{try{return V27.stars(p.name)}catch(e){return 0}})(),tb=LSj('g49tcgBest',{})[p.name]||0;
 const q5=LSj('g49_q5',{}).end;
 const rv=relOf(p,'RIV'),sy=relOf(p,'SYN');
 const Wm=(()=>{try{return G('brWins')()||{}}catch(e){return{}}})();
 const dz2c={p,W,Wm,st,tb,rv,sy,q5,special:!!(special||is59||isTally)};
 const mini=(x,l)=>x?`<button class="dz-mini" data-go="${esc(x.name)}"><img src="${x.img}" alt=""><span>${l}<b>${esc(nick(x))}</b></span></button>`:'';
 const tallyNote=q5&&h32(p.name+'t')%3===0?`<i class="dz-tally">${esc(pk(['นับแล้ว · ยังอยู่','ชื่อนี้ไม่ได้หายไปไหน','อย่าลืมคนนี้นะ R.','ฉันเก็บไว้ในสมุดแล้ว'],p.name))} 🦊</i>`:'';
 const papers=[
  ['ประจำตัว',`<div class="dz-id">${isDev(p)?'<i class="dz-dvs">ผู้ประเมิน / ผู้ถูกประเมิน</i>':''}<div class="dz-ph"><i class="dz-clip"></i><img src="${p.img}" alt=""></div>${SQB(p,84,'dz-sqA')}${SQB(p,300,'dz-sqW')}<dl>
    <dt>CALLSIGN</dt><dd class="dz-cs">${esc(cs)}${DZU(p)?` <small class="dz-un">(${DZU(p)})</small>`:''}</dd><dt>ชื่อ</dt><dd>${esc(p.pcm&&p.real?p.real:p.name)}</dd><dt>สังกัด</dt><dd>${r[0]}</dd>
    <dt>สายงาน</dt><dd>${esc((c.ic||'')+' '+(c.n||'—'))}</dd>${k?`<dt>ความชำนาญ</dt><dd>${esc(k)}</dd>`:''}<dt>สถานะ</dt><dd>${cmd?esc(cmd):isSpecial(p)?'ไม่ทราบ':'ประจำการ'}</dd></dl></div>${DZSQ(p)}
    <div class="dz-row"><div class="dz-patch dz-${r[2]}"><span>${esc(c.ic||'★')}</span><small>${r[0]}</small></div><div class="dz-dialS"></div><div class="dz-grade"><small>OVERALL</small><b>${esc(g)}</b><span>${(+p.ov).toFixed(1)}</span></div></div>`],
  ['ชีวประวัติ',`<p class="dz-type">${bio(p)}${bx(p)}</p>${tallyNote}<div class="dz-memo${m.grader?' r':''}"><i class="dz-clip"></i><p class="dz-hand">${m.txt.map(ink).join('<br>')}</p><div class="dz-sig">— ${esc(m.by)}${m.byP?` <button class="dz-mini sm" data-go="${esc(m.byP.name)}"><img src="${m.byP.img}" alt=""></button>`:''}</div></div>`],
  ['ผลประเมิน',`${classifiedAssessment(p)}<div class="dz-dial"></div><table class="dz-st">${(p.s||[]).map((v,i)=>`<tr><td>${STE[i]}</td><td><u><i style="width:${Math.max(0,Math.min(100,v/5*100))}%"></i></u></td><td class="dz-hg">${esc(grade(v))}</td><td>${(+v).toFixed(1)}</td></tr>`).join('')}</table><p class="dz-type">${esc(assess(p))}</p><div class="dz-sig r">ผู้ประเมิน: ${isDev(p)?'—':'R.'}</div>`],
  ['อุปกรณ์',DZ_LO(p)],
  ['บันทึกภาคสนาม',`${pr.length?`<h5>▸ จุดแข็ง</h5><ul>${pr.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${w.length?`<h5>▾ ข้อสังเกต</h5><ul class="w">${w.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
   <div class="dz-rel">${mini(rv,'⚔️ คู่ปรับ')}${mini(sy,'♥ คู่หู')}</div>
   <h5>📊 บันทึกการรบ</h5><dl class="dz-rec"><dt>ชนะ Brawl</dt><dd>${W}</dd><dt>มาสเตอรี</dt><dd>${'⭐'.repeat(st)||'—'}</dd><dt>การ์ด 49 เกรดสูงสุด</dt><dd>${tb||'—'}</dd></dl>`],
  ...(fam.length?[['ร่าง',`<div class="dz-forms">${fam.map(f=>{const ok=un.includes(f.name);return ok?`<button class="dz-form" data-go="${esc(f.name)}"><img src="${f.img}" alt=""><b>${esc(f.name.replace(/^[^ ]+ /,''))||esc(f.name)}</b><small>${'⭐'.repeat((()=>{try{return V27.stars(f.name)}catch(e){return 0}})())}</small></button>`:`<div class="dz-form lk"><i>?</i><small>ยังไม่ปลดล็อก</small></div>`}).join('')}</div>`]]:[])];
 const draftPaper=papers.find(x=>x[0]==='ร่าง');
 if(p.betaS){papers.splice(0,papers.length,
 ['ประจำตัว',`<div class="dz-id"><div class="dz-ph"><i class="dz-clip"></i><img src="${p.img}" alt=""></div>${SQB(p,84,'dz-sqA')}${SQB(p,300,'dz-sqW')}<dl><dt>CALLSIGN</dt><dd class="dz-cs">${esc(cs)}</dd><dt>ชื่อ</dt><dd>${esc(p.name)}</dd><dt>รุ่น</dt><dd>${p.beta50?'PCM50':'PCM49'}</dd><dt>สายงาน</dt><dd>${esc((c.ic||'')+' '+(c.n||'—'))}</dd><dt>CODE</dt><dd>${esc(DZU(p))}</dd><dt>สถานะ</dt><dd>🧪 BETA · อยู่ระหว่างประเมิน</dd></dl></div>${DZSQ(p)}<p class="dz-type" style="margin-top:14px;opacity:.75">ตัวละคร Beta อยู่ในช่วงประเมินผล · ข้อมูลชีวประวัติและผลประเมินฉบับเต็มจะเพิ่มเติมภายหลัง</p>`],
 ['ชีวประวัติ',`<p class="dz-type">${bio(p)}${bx(p)}</p><div class="dz-memo${m.grader?' r':''}"><i class="dz-clip"></i><p class="dz-hand">${m.txt.map(ink).join('<br>')}</p><div class="dz-sig">— ${esc(m.by)}${m.byP?` <button class="dz-mini sm" data-go="${esc(m.byP.name)}"><img src="${m.byP.img}" alt=""></button>`:''}</div></div>`],
 ['ผลประเมิน',`${classifiedAssessment(p)}<p class="dz-type">ผลประเมินเบื้องต้น · ${esc(assess(p))}</p><div class="dz-sig r">ผู้ประเมิน: R. · ตรวจสอบรุ่นทดลอง</div>`],
  ['อุปกรณ์',DZ_LO(p)])}
  if(p.betaS&&draftPaper)papers.push(draftPaper);


 /* Supplemental intelligence papers use a stable per-character roll:
    the mix varies across the roster, but does not reroll on refresh. */
 const intelRoll=(key)=>h32(p.name+'|'+key)%100;
 const intelGate=(key)=>{try{const g=window.DZ2&&DZ2.gate&&DZ2.gate(key,dz2c);if(g)return g}catch(e){}const n=intelRoll(key);return n<57?{open:true,level:'OPEN / ROUTINE'}:n<82?{open:false,level:'LEVEL II'}:{open:false,level:'LEVEL III'}};
 const lockedPaper=(name,gate,code)=>`<section class="dz-intel sealed"><div class="dz-intel-top"><b>ACCESS DENIED</b><span>CLEARANCE: ${gate.level}</span></div><p class="dz-type">เอกสารนี้มีอยู่ในทะเบียน แต่สิทธิ์ของผู้เปิดแฟ้มปัจจุบันไม่ครอบคลุมข้อมูลชุดนี้</p><div class="dz-intel-row"><div><small>RECORD ${code}</small><b>CONTENT WITHHELD</b></div><span class="dz-redact long"></span><small class="dz-intel-code">AUTHORIZATION REQUIRED · ${gate.level}</small></div><div class="dz-intel-warning">NOTICE: REQUEST ROUTED TO PERSONNEL SECURITY. UNAUTHORIZED COPYING PROHIBITED.</div></section>`;
 const psychGate=intelGate('psych'),relGate=intelGate('relationship'),caseGate=intelGate('casefile');
 const psychText=()=>{
  if(p.betaS)return '<p class="dz-type"><b>รูปแบบการตัดสินใจ:</b> อยู่ระหว่างเก็บข้อมูลเพื่อประเมินรูปแบบการตัดสินใจและการตอบสนองต่อแรงกดดัน</p><div class="dz-intel-row"><div><small>สถานะข้อมูล</small><b>PROVISIONAL · BETA PERSONNEL</b></div></div><p class="dz-intel-code">ยังไม่มีการรับรองผลวิเคราะห์รายบุคคล</p>';
  const seed=h32(p.name+'|observer-file'),choose=(arr,key)=>arr[h32(seed+'|'+key)%arr.length];
  const patterns=[
   ['เว้นช่วงก่อนตอบ','เมื่อได้รับคำถามที่มีผลต่อผู้อื่น มักเว้นจังหวะก่อนแสดงท่าที','การเงียบอาจเป็นการประมวลผล ไม่ควรตีความว่าเห็นด้วย'],
   ['ตอบสนองทันที','มักแสดงปฏิกิริยาในระยะแรกอย่างชัดเจน ก่อนปรับท่าทีเมื่อมีข้อมูลเพิ่ม','ควรแยกปฏิกิริยาแรกออกจากข้อสรุปสุดท้าย'],
   ['ตรวจสอบคนรอบข้าง','ท่าทีเปลี่ยนตามปฏิกิริยาของบุคคลที่อยู่ร่วมเหตุการณ์','การอ่านบรรยากาศอาจมีอิทธิพลต่อการตัดสินใจมากกว่าคำสั่ง'],
   ['ยึดรายละเอียด','ให้ความสำคัญกับถ้อยคำ ลำดับ และสิ่งที่ขาดหายจากบทสนทนา','รายละเอียดเล็กน้อยอาจมีน้ำหนักต่อการตีความเกินสัดส่วน'],
   ['รักษาระยะห่าง','มักแยกตัวออกจากศูนย์กลางของเหตุการณ์ก่อนประเมินสถานการณ์','ระยะห่างช่วยให้สังเกตได้ แต่ลดโอกาสรับรู้ข้อมูลโดยตรง']
  ];
  const shifts=[
   ['คำพูด / การกระทำ','คำอธิบายที่ให้ไว้ไม่สอดคล้องกับลำดับการกระทำในบันทึก','ยังไม่มีหลักฐานเพียงพอที่จะสรุปว่าเป็นการปกปิด'],
   ['ความมั่นใจ / ความลังเล','แสดงความมั่นใจต่อหน้ากลุ่ม แต่มีการทบทวนการตัดสินใจภายหลัง','อาจเป็นการปรับตัวตามบริบท ไม่ใช่ความขัดแย้งถาวร'],
   ['ความทรงจำ / บันทึก','รายละเอียดที่เจ้าตัวจดจำแตกต่างจากสำเนาบันทึกอีกชุด','ต้องตรวจสอบเวลาและผู้บันทึกก่อนให้น้ำหนัก'],
   ['การอยู่ร่วม / การถอยห่าง','มีส่วนร่วมในช่วงเริ่มต้น แต่ลดการแสดงตัวเมื่อสถานการณ์ยืดเยื้อ','ยังไม่ทราบว่าเกิดจากความเหนื่อยล้าหรือการเลือกเว้นระยะ'],
   ['การรับรู้ / การตอบสนอง','รับรู้สัญญาณบางอย่างได้เร็ว แต่ไม่ตอบสนองทันที','ความล่าช้าอาจเป็นการเลือก ไม่ใช่การไม่รับรู้']
  ];
  const questions=['เมื่อไม่มีผู้ใดเป็นผู้ตัดสินใจ เจ้าตัวจะเลือกยึดหลักใด?','พฤติกรรมนี้ยังคงเดิมหรือไม่เมื่อไม่มีผู้สังเกตการณ์?','ข้อมูลส่วนใดที่เจ้าตัวเลือกจะไม่กล่าวถึง และเพราะเหตุใด?','การเปลี่ยนท่าทีเกิดจากข้อมูลใหม่หรือจากบุคคลที่เข้ามา?','หากบันทึกสองชุดขัดแย้งกัน เจ้าตัวเชื่อถือแหล่งใดเป็นอันดับแรก?'];
  const notes=['อย่าใช้ความเงียบแทนคำยืนยัน','บันทึกปฏิกิริยาแรกแยกจากการตัดสินใจสุดท้าย','ตรวจสอบผู้เห็นเหตุการณ์ก่อนสรุปเจตนา','อย่าตีความการไม่ตอบว่าเป็นการปฏิเสธ','เก็บต้นฉบับก่อนเรียบเรียงคำให้การ'];
  const p1=choose(patterns,'pattern'),p2=choose(shifts,'shift'),question=choose(questions,'question'),note=choose(notes,'note'),id='OBS-'+String(seed%9000+1000);
  let exception='';
  if(is59)exception='<div class="dz-psy-file anomaly"><div class="dz-psy-red">SUBJECT ATTRIBUTION: WITHHELD</div><div class="dz-psy-marginalia">ลายมือไม่ใช่หลักฐานยืนยันผู้เขียน</div><div class="dz-psy-transcript"><small>TRANSCRIPT / FRAGMENT 059</small><p>ผู้ให้ข้อมูล: <span class="dz-redact long"></span></p><p>คำตอบ: “<span class="dz-redact"></span>”</p><p>ผู้ถอดความ: <span class="dz-redact"></span></p></div><p class="dz-type">ไม่สามารถผูกคำให้การเข้ากับบุคคลเดียวได้ เอกสารที่ใช้ใบหน้า เสียง หรือลายมือเป็นตัวระบุ ต้องแยกเก็บและห้ามนำมารวมเป็นประวัติของ #59</p><div class="dz-psy-warning">ห้ามสร้างข้อสรุปเชิงบุคลิกภาพจากข้อมูลที่ไม่สามารถยืนยันเจ้าของได้</div></div>';
  else if(isTally)exception='<div class="dz-psy-file tally"><div class="dz-psy-red">REPEATED MARGIN NOTE</div><div class="dz-psy-count">๑ · ๒ · ๓ · ๔ · ๕ · ๖ · ๗ · ๘ · ๙ · ๑๐</div><div class="dz-psy-transcript"><small>TRANSCRIPT / REPEATED ENTRY</small><p>ผู้สัมภาษณ์: “จำได้ไหมว่าเริ่มนับตั้งแต่เมื่อไร”</p><p>คำตอบ: <span class="dz-redact"></span></p><p>หมายเหตุ: คำถามเดิมปรากฏซ้ำในสำเนาสามชุด</p></div><p class="dz-type">ไม่พบจุดเริ่มต้นที่ยืนยันได้ของลำดับการนับ ทุกฉบับต้องเก็บตามลำดับที่พบ ห้ามลบรายการซ้ำหรือรวมยอดเพื่อให้เอกสารดูสมบูรณ์</p><div class="dz-psy-warning">หากจำนวนเปลี่ยน ให้เก็บทั้งยอดเดิมและยอดใหม่ไว้พร้อมเวลา</div></div>';
  else if(isDev(p))exception='<div class="dz-psy-file archive"><div class="dz-psy-red">OBSERVER / SUBJECT COLLISION</div><div class="dz-psy-photo-grid"><span>ภาพที่มีผู้ถูกบันทึก</span><b>████████</b><span>ภาพที่มีผู้บันทึก</span><b>NOT LOCATED</b></div><p class="dz-type">บันทึกส่วนใหญ่มีมุมมองจากหลังกล้อง แต่ไม่พบหลักฐานภาพที่ยืนยันตำแหน่งของผู้บันทึกในเหตุการณ์เดียวกัน ความไม่สมบูรณ์นี้อาจเกิดจากหน้าที่ ไม่ใช่เจตนาหลีกเลี่ยงการปรากฏตัว</p><div class="dz-psy-warning">ห้ามใช้ภาพที่ไม่มีผู้บันทึกเป็นหลักฐานว่าเจ้าตัวไม่ได้อยู่ในสถานที่</div></div>';
  return '<div class="dz-psy-file"><div class="dz-psy-filehead"><div><small>PERSONNEL OBSERVATION / PRIVATE WORKING COPY</small><b>บันทึกพฤติกรรมรายบุคคล</b></div><span>'+id+'</span></div><div class="dz-psy-stamp">NOT A DIAGNOSIS</div>'+
   '<div class="dz-psy-observation"><small>OBSERVATION 01 / รูปแบบที่พบ</small><b>'+p1[0]+'</b><p>'+p1[1]+'</p><em>ข้อควรระวัง: '+p1[2]+'</em></div>'+
   '<div class="dz-psy-columns"><div class="dz-psy-slip"><small>OBSERVATION 02 / ความไม่สอดคล้อง</small><b>'+p2[0]+'</b><p>'+p2[1]+'</p><em>'+p2[2]+'</em></div><div class="dz-psy-slip note"><small>ANALYST MARGIN</small><b>“'+note+'”</b><p>บันทึกไว้เป็นข้อสังเกต ไม่ใช่ข้อสรุปเกี่ยวกับเจตนา</p></div></div>'+
   '<div class="dz-psy-transcript"><small>INTERVIEW LOG / คำถามที่ยังไม่มีข้อยุติ</small><p class="dz-psy-question">'+question+'</p><p>คำตอบในสำเนาที่ตรวจสอบได้: <span class="dz-redact long"></span></p><p>ผู้บันทึก: <span class="dz-redact"></span>　วันที่: <span class="dz-redact"></span></p></div>'+
   '<div class="dz-psy-timeline"><small>REVIEW SEQUENCE</small><div><i></i><span>พบรูปแบบ</span><i></i><span>ตรวจสอบซ้ำ</span><i></i><span>ยังไม่ยุติ</span></div></div>'+exception+
   '<div class="dz-psy-warning">ขอบเขตเอกสาร: เป็นบันทึกสังเกตการณ์สมมติภายในโลกของเกม ไม่ใช่การวินิจฉัยทางการแพทย์ ไม่ใช่ผลทดสอบบุคลิกภาพ และไม่ควรใช้แทนคำให้การหรือหลักฐานต้นฉบับ</div></div>';
 };
 const relationshipText=()=>{
  /* Beta dossiers keep the existing shared provisional relationship sheet. */
  if(p.betaS)return '<p class="dz-type">เครือข่ายความสัมพันธ์อยู่ระหว่างรวบรวมข้อมูลสำหรับตัวละคร Beta โดยจะยังไม่สรุปความเชื่อมโยงจนกว่าจะยืนยันข้อมูลรุ่นทดลองครบถ้วน</p><div class="dz-intel-row"><div><small>NETWORK STATUS</small><b>PROVISIONAL · BETA GROUP</b></div></div>';
  const nodes=[],seen=new Set();
  const add=(other,kind,direction)=>{
   if(!other||other.name===p.name)return;
   if(kind==='SYN'){
    /* A single personnel identity may have several roster variants.
       Keep one SYN entry when either its canonical character or callsign matches. */
    const identity=String(baseOf(other)||other.name).trim().toLocaleLowerCase();
    const callsign=String(callOf(other)||'').trim().toLocaleLowerCase().replace(/\\s+/g,' ');
    const duplicate=nodes.some(x=>{
     if(x.kind!=='SYN')return false;
     const priorIdentity=String(baseOf(x.other)||x.other.name).trim().toLocaleLowerCase();
     const priorCallsign=String(callOf(x.other)||'').trim().toLocaleLowerCase().replace(/\\s+/g,' ');
     return identity===priorIdentity||(callsign&&priorCallsign&&callsign===priorCallsign);
    });
    if(duplicate)return;
   }
   const key=other.name+'|'+kind+'|'+direction;if(seen.has(key))return;seen.add(key);
   nodes.push({other,kind,direction});
  };
  if(sy)add(sy,'SYN','OUT');
  if(rv)add(rv,'RIV','OUT');
  RGP().forEach(q=>{if(!q||q.name===p.name)return;const a=relOf(q,'SYN'),b=relOf(q,'RIV');if(a&&a.name===p.name)add(q,'SYN','IN');if(b&&b.name===p.name)add(q,'RIV','IN')});
  const syn=nodes.filter(x=>x.kind==='SYN'),riv=nodes.filter(x=>x.kind==='RIV');
  const card=x=>'<button class="dz-net-node '+(x.kind==='SYN'?'syn':'riv')+'" data-go="'+esc(x.other.name)+'"><span class="dz-net-code">'+(x.kind==='SYN'?'SYN':'RIV')+' · '+(x.direction==='OUT'?'OUTBOUND':'INBOUND')+'</span><b>'+esc(callOf(x.other))+'</b><small>'+esc(x.other.name)+'</small><em>'+(x.kind==='SYN'?'ประสานงาน / สนับสนุน':'แข่งขัน / แรงเสียดทาน')+'</em></button>';
  const center='<div class="dz-net-center"><small>SUBJECT PERSONNEL</small><b>'+esc(cs)+'</b><span>'+esc(p.name)+'</span></div>';
  const graph='<div class="dz-network"><div class="dz-network-count"><span><b>'+syn.length+'</b> SYN LINKS</span><span><b>'+riv.length+'</b> RIV LINKS</span><span><b>'+nodes.length+'</b> TOTAL RECORDS</span></div>'+center+'<div class="dz-network-groups"><section><h5>＋ COORDINATION / SYN</h5>'+(syn.length?syn.map(card).join(''):'<p class="dz-net-empty">ไม่มีคู่ประสานที่ลงทะเบียน</p>')+'</section><section><h5>× FRICTION / RIV</h5>'+(riv.length?riv.map(card).join(''):'<p class="dz-net-empty">ไม่มีคู่ขัดแย้งที่ลงทะเบียน</p>')+'</section></div></div>';
  const observations=nodes.map(x=>'<div class="dz-net-analysis '+(x.kind==='SYN'?'syn':'riv')+'"><b>'+esc(callOf(x.other))+'</b><small>'+x.kind+' / '+(x.direction==='OUT'?'ระบุโดยบุคลากรเป้าหมาย':'บุคลากรอื่นระบุเป้าหมาย')+'</small><p>'+(x.kind==='SYN'?'ตรวจสอบการแบ่งหน้าที่และการส่งต่อข้อมูลร่วมกัน ความสัมพันธ์นี้เป็นข้อมูลการประสานงาน ไม่ใช่หลักฐานยืนยันความภักดี':'ตรวจสอบจุดที่อาจเกิดความเห็นต่างและกำหนดขอบเขตอำนาจให้ชัดเจน ความขัดแย้งไม่ใช่หลักฐานการไม่ปฏิบัติตามคำสั่ง')+'</p></div>').join('');
  const conclusion=nodes.length?'เครือข่ายที่ตรวจพบมี '+syn.length+' รายการประสานงาน และ '+riv.length+' รายการขัดแย้ง ให้ใช้รายชื่อที่แสดงเป็นจุดเริ่มต้นในการตรวจสอบ ไม่ใช่คำสั่งจัดกำลัง':'ไม่พบคู่สัมพันธ์ SYN/RIV ที่ยืนยันได้ในทะเบียนปัจจุบัน จึงไม่สร้างรายชื่อหรือความเชื่อมโยงทดแทน';
  const specialNote=is59?'<div class="dz-intel-warning">ANOMALY 059: ความเชื่อมโยงที่ปรากฏไม่สามารถใช้ยืนยันตัวตนหรือจำนวนสมาชิกในทะเบียนได้</div>':isTally?'<div class="dz-intel-warning">TALLY EXCEPTION: การบันทึกจำนวนไม่ถือเป็นความสัมพันธ์ระหว่างกำลังพล และไม่เพิ่มชื่อที่ไม่มีในทะเบียน</div>':isDev(p)?'<div class="dz-intel-warning">ARCHIVE EXCEPTION: การเข้าถึงภาพและเอกสารต้องตรวจสอบตามสายการครอบครอง ไม่ถือเป็นความสัมพันธ์ส่วนบุคคล</div>':'';
  return '<p class="dz-type">แผนผังนี้สร้างจากทะเบียน SYN/RIV ที่เชื่อมโยงกับบุคลากรเป้าหมายโดยตรง รวมทั้งรายการที่บุคลากรอื่นระบุถึงเป้าหมาย แสดงเฉพาะความสัมพันธ์ที่มีข้อมูลลงทะเบียน</p>'+graph+'<h5>NETWORK INTERPRETATION / รายงานรายบุคคล</h5>'+(observations||'<p class="dz-net-empty">ไม่มีรายการเชื่อมโยงให้วิเคราะห์</p>')+'<div class="dz-intel-warning">'+conclusion+'</div>'+specialNote;
 };
 const caseText=()=>{
  const mode=h32(p.name+'|case-detail')%6;
  const titles=['บันทึกหลังภารกิจที่ไม่แนบเข้าระบบ','รายการปฏิบัติหน้าที่คลาดเคลื่อน','ข้อยกเว้นในทะเบียนอุปกรณ์','คำให้การผู้สังเกตการณ์','เอกสารอ้างอิงที่ไม่ตรงสารบัญ','ภาคผนวกที่ถูกระงับ'];
  const leads=['สรุปภารกิจไม่สอดคล้องกับเวลารายงานตัวของกำลังพล','พบรายการปฏิบัติหน้าที่ซ้ำในช่วงเวลาเดียวกัน','ข้อมูลการตรวจรับอุปกรณ์ไม่ตรงกับสำเนาที่ส่งขึ้นหน่วย','คำให้การระบุการเปลี่ยนแผนที่ไม่มีในรายงานหลัก','พบรหัสประจำตัวในภาคผนวกซึ่งไม่ปรากฏในสารบัญกลาง','เอกสารฉบับแก้ไขอ้างถึงคำสั่งที่ยังตรวจสอบต้นทางไม่ได้'];
  const actions=['เทียบเวลาจากสมุดเวรและบันทึกผู้ควบคุม','ตรวจสอบลายมือชื่อผู้รับ-ส่งกับต้นฉบับ','แยกคำให้การออกจากข้อเท็จจริงที่ยืนยันแล้ว','เรียกคืนสำเนาฉบับก่อนแก้ไขเพื่อเปรียบเทียบ','ตรวจสอบหมายเลขเอกสารกับทะเบียนกลาง','คงสถานะคดีไว้จนกว่าจะมีหลักฐานอิสระ'];
  const load=(()=>{try{return G('brKit')(p)||{}}catch(e){return {}}})();
  const weapon=load.wp&&load.wp.n||k||'อุปกรณ์ประจำตำแหน่ง',ability=load.ab&&load.ab.n||'ทักษะประจำตัว';
  if(is59)return '<div class="dz-intel-row"><div><small>รหัสคดี</small><b>Q2 / STORAGE ROOM — UNCOUNTED</b></div></div><p class="dz-type">บันทึกการตรวจนับหลังเหตุการณ์ในห้องเก็บของไม่สามารถยืนยันได้ว่ามีการแจ้งบุคคลสูญหาย ณ เวลาที่เกิดเหตุ รายชื่อ #59 ปรากฏในสำเนาบางฉบับ แต่ไม่ปรากฏในทะเบียนหลัก</p><p class="dz-type"><b>แนวทางตรวจสอบ:</b> รักษาสำเนาทุกฉบับ ห้ามเติมชื่อหรือลบชื่อย้อนหลัง และเทียบจำนวนรายชื่อกับคำให้การโดยไม่สรุปว่ารหัสนี้เป็นบุคคลหรือสิ่งผิดปกติ</p><div class="dz-intel-warning">สถานะคดี: เปิดค้าง · ห้ามปิดยอดด้วยการตัดรายการที่ไม่สามารถอธิบายได้</div>';
  if(isTally)return '<div class="dz-intel-row"><div><small>รหัสคดี</small><b>Q3 / SHEET 0001 — FIRST MARK</b></div></div><p class="dz-type">พบการอ้างอิงถึงการนับรายชื่อก่อนเริ่มใช้ทะเบียนประเมินอย่างเป็นทางการ สมุดบันทึกที่เกี่ยวข้องมีร่องรอยการตรวจนับซ้ำ แต่ไม่พบผู้รับรองฉบับแรก</p><p class="dz-type"><b>แนวทางตรวจสอบ:</b> เก็บต้นฉบับตามลำดับหน้า ห้ามเขียนทับรอยเดิม และตรวจสอบความต่อเนื่องของรายชื่อก่อนสรุปยอด</p><div class="dz-intel-warning">สถานะคดี: เก็บรักษาหลักฐาน · การนับจะถือว่าสิ้นสุดเมื่อยืนยันครบทุกชื่อเท่านั้น</div>';
  if(special)return '<div class="dz-intel-row"><div><small>รหัสคดี</small><b>ARCHIVE / CHAIN-OF-CUSTODY EXCEPTION</b></div></div><p class="dz-type">พบเอกสารภาพและรายการเข้าถึงคลังที่ไม่สามารถจับคู่กับใบเบิกหรือผู้รับมอบได้ครบถ้วน ข้อมูลต้นฉบับบางส่วนไม่ปรากฏในดัชนีค้นคืนมาตรฐาน</p><p class="dz-type"><b>แนวทางตรวจสอบ:</b> แยกต้นฉบับออกจากสำเนา สร้างบัญชีค่าอ้างอิง และตรวจสอบผู้เข้าถึงตามลำดับเวลา ห้ามระบุผู้รับผิดชอบก่อนตรวจสอบสายอนุมัติครบถ้วน</p><div class="dz-intel-warning">สถานะคดี: จำกัดสิทธิ์ · ห้ามทำสำเนาหรือแก้ไขต้นฉบับ</div>';
  const story=['พบรายการตรวจนับที่ไม่ตรงกับทะเบียนประจำวัน ต้องยืนยันจำนวนจากผู้ควบคุมอีกครั้ง','รายงานเหตุการณ์มีการอ้างถึงบุคคลที่ไม่มีชื่อในบัญชีฉบับส่งมอบ','มีบันทึกการเปลี่ยนแปลงเกรดซึ่งไม่พบผู้อนุมัติในสายบังคับบัญชา','พบร่องรอยการเรียกใช้ callsign ที่ไม่ตรงกับชื่อในทะเบียนฟื้นฟู','มีคำให้การว่าบุคคลดังกล่าวยังอยู่ในพื้นที่ แม้รายงานหลักระบุว่าถอนกำลังแล้ว','พบข้อมูลการส่งต่อหน้าที่ที่ไม่ระบุผู้รับช่วงอย่างชัดเจน'];
  return '<div class="dz-intel-row"><div><small>CASE DESIGNATION</small><b>'+esc(titles[mode])+'</b></div></div><p class="dz-type"><b>ประเด็นตรวจสอบ:</b> '+story[(mode+h32(p.name+'|story-lead'))%story.length]+'</p><p class="dz-type">'+esc(leads[mode])+'. รายการอ้างอิงที่ต้องตรวจเทียบ: <b>'+esc(weapon)+'</b> และ <b>'+esc(ability)+'</b> โดยยังไม่ถือเป็นหลักฐานว่ามีการกระทำผิดหรือความบกพร่อง</p><div class="dz-intel-row"><div><small>แนวทางดำเนินการ</small><b>'+esc(actions[(mode+h32(p.name+'|next-action'))%actions.length])+'</b></div></div><div class="dz-intel-warning">สถานะคดี: เปิดตรวจสอบ · บันทึกสมมติภายในจักรวาลเกม · ยังไม่มีการระบุผู้รับผิด</div>';
 };
 const addIntel=(label,key,gate,code,body)=>{
  let content='';
  if(gate.open){
   try{content=body()}catch(err){
    console.warn('[Game49 dossier] supplemental page failed:',label,p.name,err);
    content='<div class="dz-intel-warning">เอกสารฉบับนี้ไม่สามารถแสดงผลได้ในขณะนี้ · แฟ้มบุคลากรหลักยังใช้งานได้ · กรุณาตรวจสอบบันทึกข้อผิดพลาด</div>';
   }
  }
  papers.push([label,gate.open?`<section class="dz-intel"><div class="dz-intel-top"><b>${code}</b><span>CLEARANCE: ${gate.level}</span></div>${content}</section>`:lockedPaper(label,gate,code)]);
 };
 addIntel('แฟ้มคดีค้าง', 'case',caseGate,'UNRESOLVED CASE FILE',caseText);
 addIntel('ข่าวกรองความสัมพันธ์','relationship',relGate,'RELATIONSHIP INTELLIGENCE',relationshipText);
 addIntel('ประวัติทางจิตวิทยา','psych',psychGate,'PSYCHOLOGICAL PROFILE',psychText);
  const draftIndex=papers.findIndex(([label])=>label==='ร่าง');
  if(draftIndex>=0){const [draft]=papers.splice(draftIndex,1);papers.push(draft)}

 const el=document.createElement('section');el.className='dz dz-t-'+type;el.setAttribute('aria-label','แฟ้มของ '+(p.pcm&&p.real?p.real:p.name));
 el.innerHTML=`<div class="dz-fold"><div class="dz-tab">${esc(cs)}</div><div class="dz-back"></div>
  <div class="dz-stack">${papers.map(([t,h],i)=>`<article class="dz-p" data-i="${i}" ${i?'':'data-on'}><div class="dz-h"><span>${t}</span><small>แฟ้ม ${fileNo} · ${i+1}/${papers.length}</small></div>${h}</article>`).join('')}</div>
  <nav class="dz-tabs">${papers.map(([t],i)=>`<button data-p="${i}" class="${i?'':'on'}">${t}</button>`).join('')}</nav>
  <div class="dz-cover"><b>ลับ</b><small>${p.betaS?(p.beta50?'PCM50':'PCM49'):is48(p)?'PCM48':(p.cat==='50m'||p.cat==='50f')?'PCM50':'PCM49'} · ${esc(cs)}</small><span class="dz-stamp">CLASSIFIED</span></div></div>
  <div class="dz-acts"><button data-a="foil">✨ ฟอยล์</button><button data-a="cmp">🆚 เทียบ</button><button data-a="duel">⚔️ ท้าดวล</button><button data-a="fav">☆ ปักหมุด</button><button data-a="hide">ซ่อน</button></div>`;
 /* pentagon: the original dial, cloned */
 const d=orig&&orig.querySelector('.dial');if(d&&!p.betaS){const a=el.querySelector('.dz-dial');a&&a.appendChild(d.cloneNode(true));const b=el.querySelector('.dz-dialS');b&&b.appendChild(d.cloneNode(true))}
 try{const ex=document.querySelector('#app .explain'),lg=document.querySelector('#app .legend');if(ex||lg){const det=document.createElement('details');det.className='dz-key';det.innerHTML='<summary>ⓘ เกณฑ์การประเมิน</summary>';if(lg)det.appendChild(lg.cloneNode(true));if(ex)det.appendChild(ex.cloneNode(true));const pa=el.querySelector('.dz-p[data-i="2"]');pa&&pa.appendChild(det)}}catch(e){}
 try{window.DZ2&&DZ2.enhance(el,p,Object.assign({},dz2c,{t:idx(p.s||[])[0],l:idx(p.s||[])[1],r,cs,type,fileNo,is59,isTally,pr,w,k}))}catch(e2){console.warn('[Game49 dossier] folder v2 layer failed; classic folder kept',e2)}
 return el}
function wire(el,p){const go=i=>{el.querySelectorAll('.dz-p').forEach(x=>x.toggleAttribute('data-on',+x.dataset.i===i));el.querySelectorAll('.dz-tabs button').forEach(b=>b.classList.toggle('on',+b.dataset.p===i));try{window.DZ2&&DZ2.onGo(el,i)}catch(e){}snd()};
 el.querySelectorAll('.dz-tabs button').forEach(b=>b.onclick=()=>go(+b.dataset.p));
 const N=el.querySelectorAll('.dz-p').length;let cur=0;el.querySelectorAll('.dz-tabs button').forEach(b=>b.addEventListener('click',()=>cur=+b.dataset.p));
 el.querySelectorAll('[data-go]').forEach(b=>b.onclick=e=>{e.stopPropagation();const x=byName(b.dataset.go);if(!x)return;const show=G('show'),view=G('view')||[];if(view.some(v=>v.i===x.i))show(x.i);else{try{G('foilOpen')}catch(_){}window.V27&&V27.foil?V27.foil(x):0}});
 let sx=null,sy=0;const fo=el.querySelector('.dz-stack');
 let st0=0,spt='';fo.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;st0=performance.now();spt=e.pointerType});fo.addEventListener('pointercancel',()=>{sx=null});fo.addEventListener('pointerup',e=>{if(sx==null)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=null;
  {const sl=window.getSelection&&String(getSelection());if(document.documentElement.classList.contains('g-noswipe')||spt==='mouse'||performance.now()-st0>600||(sl&&sl.trim()))return}
  if(Math.abs(dx)>80&&Math.abs(dx)>Math.abs(dy)*2&&Math.abs(dy)<40){try{G('step')(dx<0?1:-1)}catch(_){}return}});
 const clk=s=>{const b=document.querySelector(s);b&&b.click()};
 el.querySelectorAll('.dz-acts button').forEach(b=>b.onclick=()=>{const a=b.dataset.a;stamp(b);
  if(a==='foil'){if(window.V27&&V27.foil)V27.foil(p);else clk('#foilBtn')}
  else if(a==='cmp')clk('#cmpBtn');
  else if(a==='fav')clk('#favBtn');
  else if(a==='hide'){const h=[...document.querySelectorAll('.acts button')].find(x=>/ซ่อน/.test(x.textContent));h&&h.click()}
  else if(a==='duel'){try{(0,eval)('BR_FOC='+p.i)}catch(_){}try{if(window.NH){NH.brawl();setTimeout(()=>{const t=document.querySelector('#arBody [data-k=skirm]');t&&t.click()},60)}else clk('#battleBtn')}catch(_){}}});
 syncFav(el)}
function syncFav(el){const f=document.getElementById('favBtn');const b=el.querySelector('[data-a=fav]');if(f&&b)b.textContent=f.getAttribute('aria-pressed')==='true'?'★ ปักแล้ว':'☆ ปักหมุด'}
function stamp(b){b.classList.remove('thud');void b.offsetWidth;b.classList.add('thud')}
let AC=null;function snd(){try{if(document.body.classList.contains('perf'))return;AC=AC||new(window.AudioContext||window.webkitAudioContext)();const n=AC.createBufferSource(),b=AC.createBuffer(1,AC.sampleRate*.08,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3)*.25;n.buffer=b;const f=AC.createBiquadFilter();f.type='highpass';f.frequency.value=1800;n.connect(f);f.connect(AC.destination);n.start()}catch(e){}}
/* ── hook into the single view ── */
const _show=window.show||G('show');if(typeof _show!=='function'){console.error('[Game49 dossier] show() was unavailable when dossier.js initialized; folder hook skipped');return;}
/* js/archive.js says when a folder is wanted. While the page is still loading nobody asks for one; if that file is missing, the folder shows as before (see 'load' below) */
const single=()=>{if(window.ARC)return ARC.wants();if(document.readyState!=='complete')return false;const O=G('O')||{};return !O.view||O.view==='single'};addEventListener('load',()=>setTimeout(()=>{if(!window.ARC)try{window.show(G('cur'),false)}catch(e){}},0));
let lastName='';
const ns=function(i){const y0=window.scrollY,stH=(document.getElementById('stage')||{}).offsetHeight||0,st0=document.getElementById('stage');if(st0&&stH)st0.style.minHeight=stH+'px';const r=_show.apply(this,arguments);requestAnimationFrame(()=>{if(st0)st0.style.minHeight='';if(Math.abs(window.scrollY-y0)>2)window.scrollTo(0,y0)});try{if(!single())return r;try{localStorage.removeItem('dzOff')}catch(e){}const stage=document.getElementById('stage'),view=G('view')||[],p=view.find(v=>v.i===i);if(!stage||!p)return r;
 const e=stage.querySelector('.entry');if(e)e.classList.add('dz-orig');let el;
 try{el=folder(p,e)}catch(folderErr){
  console.error('[Game49 dossier] full folder renderer failed; using recovery folder:',p&&p.name,folderErr);
  const safe=(v)=>String(v==null?'—':v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  el=document.createElement('section');el.className='dz dz-recovery';el.setAttribute('aria-label','แฟ้มของ '+safe(p&&p.name));
  const recoveryPages=[
   ['ประจำตัว','<div class="dz-id"><div class="dz-ph"><img src="'+safe(p&&p.img||'')+'" alt=""></div><dl><dt>PERSONNEL</dt><dd>'+safe(p&&p.name)+'</dd><dt>CALLSIGN</dt><dd>'+safe(p?callOf(p):'—')+'</dd><dt>STATUS</dt><dd>RECOVERY MODE</dd></dl></div>'],
   ['สถานะระบบ','<div class="dz-intel"><div class="dz-intel-top"><b>DOSSIER RECOVERY</b><span>LOCAL FALLBACK</span></div><p class="dz-type">ระบบแสดงผลแฟ้มฉบับสำรอง เนื่องจากมีข้อผิดพลาดในตัวสร้างเอกสารฉบับเต็ม ข้อมูลตัวละครหลักยังคงอยู่</p><div class="dz-intel-warning">โปรดเปิด Console เพื่อตรวจสอบข้อผิดพลาดที่บันทึกไว้</div></div>']
  ];
  el.innerHTML='<div class="dz-fold"><div class="dz-tab">'+safe(p?callOf(p):'PERSONNEL')+'</div><div class="dz-stack">'+recoveryPages.map((x,i)=>'<article class="dz-p" data-i="'+i+'" '+(!i?'data-on':'')+'><div class="dz-h"><span>'+x[0]+'</span><small>RECOVERY · '+(i+1)+'/2</small></div>'+x[1]+'</article>').join('')+'</div><nav class="dz-tabs">'+recoveryPages.map((x,i)=>'<button data-p="'+i+'" class="'+(!i?'on':'')+'">'+x[0]+'</button>').join('')+'</nav><div class="dz-cover"><b>ลับ</b><small>RECOVERY MODE</small><span class="dz-stamp">CLASSIFIED</span></div></div>';
 }
 stage.insertBefore(el,stage.firstChild);
 if(p.name===lastName||document.body.classList.contains('perf')||matchMedia('(prefers-reduced-motion: reduce)').matches)el.classList.add('open','now');else requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('open')));
 lastName=p.name;try{wire(el,p)}catch(wireErr){console.error('[Game49 dossier] folder interaction wiring failed:',p&&p.name,wireErr)}document.body.classList.add('dz-on')}catch(err){console.warn('dossier',err)}return r};
try{window.show=ns;show=ns}catch(e){}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#favBtn')){const el=document.querySelector('#stage .dz');el&&setTimeout(()=>syncFav(el),30)}},true);
window.DZ={off:v=>{try{localStorage.setItem('dzOff',v?'1':'0')}catch(e){}location.reload()}};try{DZ.call=callOf;DZ.unit=DZU;DZ.nick=nick;DZ.cls=cls;DZ.kit=kit;DZ.group=roster;DZ.dev=isDev;DZ.no=p=>`049-${String((h32(p.name)%900)+100)}`;
 /* what a clearance is counted from: the same figures folder() hands to DZ2.gate. Wm: all wins, read once for many people */
 DZ.ctx=(p,Wm)=>{let W=Wm;if(!W)try{W=G('brWins')()||{}}catch(e){W={}}let st=0;try{st=V27.stars(p.name)}catch(e){}return{p,W:W[p.name]||0,Wm:W,st,rv:relOf(p,'RIV'),sy:relOf(p,'SYN'),q5:LSj('g49_q5',{}).end,special:!!(isDev(p)||isSpecial(p)||p.name==='#59'||p.name==='Tally')}};DZ.sq=p=>{try{return sqBuild()[p.name]||null}catch(e){return null}}}catch(e){};
/* fonts + styles */
try{if(!document.getElementById('dzF')){const l=document.createElement('link');l.id='dzF';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Sarabun:wght@400;600&family=Mali:wght@500&family=Special+Elite&family=IBM+Plex+Mono:wght@500;600&display=swap';document.head.appendChild(l)}}catch(e){}
const s=document.createElement('style');s.textContent=`
#stage .dz-orig{display:none!important}
body.dz-on .acts,body.dz-on #app>.explain,body.dz-on #app .legend:not(.dz-key .legend),body.dz-on #app>.explain{display:none!important}
.dz-key{margin-top:10px;border-top:1px dashed #0003;padding-top:6px;font-size:12.5px}.dz-key summary{cursor:pointer;font-weight:600;color:#5a4a30;padding:4px 0;min-height:32px}.dz-key .legend{display:flex!important;flex-wrap:wrap;gap:4px 10px;margin:6px 0;color:#2a2620}.dz-key .legend *{color:inherit}.dz-key .explain{display:block!important;background:none!important;border:0!important;padding:0!important;color:#2a2620!important;box-shadow:none!important}.dz-key .explain *{color:#2a2620!important}.dz-key .explain b{color:#7a2a20!important}
.dz-dial{--ink:#e8ecef}.dz-dial .s-lbl{fill:#cbd5e1!important}.dz-dial .s-grd{fill:#fff!important}.dz-dial .s-scale{fill:#7b8590!important}.dz-dialS .s-lbl,.dz-dialS .s-scale{fill:#2a2620!important}
.dz{--mn:#c9a96e;--mn2:#b8955a;--pp:#f3ecdc;--ink:#2a2620;--red:#b3261e;display:block;position:relative;width:100%;max-width:520px;min-width:0;box-sizing:border-box;margin:0 auto 10px;font-family:"Sarabun","Kanit",sans-serif;color:var(--ink);perspective:1400px}.dz-fold{width:100%;min-width:0;box-sizing:border-box}.dz-stack{width:100%;min-width:0;box-sizing:border-box}
.dz-fold{position:relative;padding:22px 34px 14px 12px;background:linear-gradient(170deg,var(--mn),var(--mn2));border-radius:3px 10px 6px 6px;box-shadow:0 14px 40px #0008,inset 0 0 0 1px #0002}
.dz-tab{position:absolute;top:-18px;left:16px;padding:4px 16px 6px;background:var(--mn);border-radius:8px 8px 0 0;font-family:"Special Elite","Sarabun",monospace;font-size:13px;letter-spacing:.12em;color:#3b2e1a;box-shadow:inset 0 1px 0 #fff3}
.dz-back{position:absolute;inset:8px 30px 8px 8px;background:var(--mn2);border-radius:3px;filter:brightness(.92)}
.dz-stack{position:relative;min-height:300px;touch-action:pan-y}
.dz-p{position:relative;display:none;background:var(--pp);background-image:repeating-linear-gradient(0deg,transparent 0 27px,#0000000c 27px 28px);padding:14px 14px 16px;border-radius:2px;box-shadow:0 2px 6px #0003;transform:rotate(calc((var(--r,0)) * 1deg)) translateY(6px);opacity:0;pointer-events:none;overflow:visible}
.dz-p:nth-child(2){--r:-.8}.dz-p:nth-child(3){--r:.6}.dz-p:nth-child(4){--r:-.4}.dz-p:nth-child(5){--r:.9}
.dz-p[data-on]{display:block;opacity:1;pointer-events:auto;transform:rotate(calc(var(--r,0) * .4deg));z-index:2}
.dz-h{display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid var(--ink);padding-bottom:4px;margin-bottom:10px}.dz-h span{font-weight:600;font-size:16px;letter-spacing:.06em}.dz-h small{font-family:"Special Elite",monospace;font-size:10.5px;opacity:.65}
.dz-tabs{position:absolute;right:-1px;top:30px;display:flex;flex-direction:column;gap:4px;z-index:3}
.dz-tabs button{writing-mode:vertical-rl;padding:10px 5px;border:0;border-radius:0 6px 6px 0;background:#e9dcc0;color:#5a4a30;font:600 11.5px "Sarabun",sans-serif;cursor:pointer;min-width:28px;box-shadow:inset 3px 0 4px #0002}
.dz-tabs button.on{background:var(--pp);color:var(--ink);box-shadow:none;transform:translateX(2px)}
.dz-cover{position:absolute;inset:0;z-index:5;background:linear-gradient(170deg,#d4b67c,#bf9e62);border-radius:3px 10px 6px 6px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;transform-origin:left center;transition:transform .55s cubic-bezier(.5,.1,.3,1),opacity .2s .4s;backface-visibility:hidden;box-shadow:inset 0 0 0 1px #0002}
.dz-cover b{font-size:44px;color:var(--red);border:4px solid var(--red);padding:0 18px;transform:rotate(-6deg);opacity:.85;letter-spacing:.1em}.dz-cover small{font-family:"Special Elite",monospace;color:#4a3a20}
.dz-stamp{position:absolute;bottom:22px;right:22px;font-family:"Special Elite",monospace;color:var(--red);border:2px solid var(--red);padding:2px 8px;transform:rotate(8deg);opacity:.7;font-size:12px}
.dz.open .dz-cover{transform:rotateY(-165deg);opacity:0;pointer-events:none}.dz.now .dz-cover{transition:none}
.dz-clip{position:absolute;top:-8px;left:18px;width:14px;height:38px;border:3px solid #8c9299;border-radius:8px;z-index:3;box-shadow:1px 1px 2px #0004}
.dz-id{display:grid;grid-template-columns:118px 1fr;gap:12px}
.dz-ph{position:relative;transform:rotate(-2.5deg);background:#fff;padding:5px 5px 14px;box-shadow:0 3px 8px #0004}.dz-ph img{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 20%;display:block;filter:sepia(.12) contrast(1.05)}
.dz-id dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:3px 10px;align-items:baseline;font-size:13px}.dz-id dt{font-family:"Special Elite",monospace;font-size:10.5px;opacity:.6}.dz-id dd{margin:0;font-weight:600}.dz-cs{font-family:"Special Elite",monospace;letter-spacing:.08em}
.dz-row{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;margin-top:12px}
.dz-patch{width:74px;height:86px;border-radius:12px 12px 36px 36px;border:3px dashed #ffffff55;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;box-shadow:0 2px 6px #0005;transform:rotate(-4deg)}.dz-patch span{font-size:26px}.dz-patch small{font-size:10px;font-weight:600}
.dz-army{background:#3f5a2e}.dz-sth{background:#1f4f7a}.dz-p48{background:#4b5563}.dz-fem{background:#7a2f55}.dz-sec{background:#1f1f24}.dz-red{color:#b3261e}.dz-id{position:relative}.dz-dvs{position:absolute;right:6px;top:40%;transform:rotate(-12deg);border:2px solid #b3261e;color:#b3261e;font:700 12px/1.2 sans-serif;padding:3px 6px;opacity:.07;transition:opacity .4s;pointer-events:none;z-index:3}.dz-id:hover .dz-dvs,.dz-id:active .dz-dvs{opacity:.55}.dz-un{display:block;margin-top:2px;font-size:.62em;letter-spacing:.06em;opacity:.65;font-weight:600}.dz-lc{font-size:13px;opacity:.8;margin:0 0 10px}.dz-ld{border:1px solid #0000001f;background:#00000008;border-radius:4px;padding:10px 12px;margin:0 0 12px}.dz-lh{display:flex;gap:10px;align-items:center;margin-bottom:6px}.dz-lh>span{font-size:26px;width:40px;height:40px;display:grid;place-items:center;background:#0000000f;border-radius:4px}.dz-lh small{display:block;font-size:11px;opacity:.65;letter-spacing:.04em}.dz-lh b{font-size:16px}.dz-ls{font-size:12.5px;padding:6px 8px;background:#1f2a1f0d;border-left:3px solid #8a6d3b;margin:0 0 8px}.dz-ld p{margin:6px 0;font-size:14px;line-height:1.6}.dz-sq{margin:12px 0 4px;padding:8px 10px;border:1px dashed #0000003a;border-radius:4px;background:#0000000a}.dz-sqh{font-size:12px;letter-spacing:.06em;opacity:.8;margin-bottom:6px}.dz-sqt{font-size:11px;opacity:.6;margin:6px 0 2px}.dz-sqr{display:grid;grid-template-columns:28px 54px 1fr auto;gap:8px;align-items:center;width:100%;text-align:left;font:inherit;background:none;border:0;border-radius:4px;padding:3px 4px;cursor:pointer;color:inherit}.dz-sqr:hover{background:#0000000d}.dz-sqr.me{background:#f59e0b26}.dz-sqr img{width:28px;height:28px;object-fit:cover;border-radius:3px}.dz-sqc{font-size:11.5px;font-weight:700;white-space:nowrap}.dz-sqr b{font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dz-sqr small{font-size:11px;opacity:.65}.dz-vx{margin:10px 0;padding:8px 10px;border-left:3px solid #8a6d3b;background:#0000000d}.dz-vh{font-size:11px;letter-spacing:.05em;opacity:.7;margin-bottom:4px}.dz-vx p{margin:6px 0;font-size:13px;line-height:1.55}.dz-vx .lk{opacity:.5;font-style:italic}
.dz-dialS{max-width:150px;margin:auto;transform:scale(.9)}
.dz-grade{text-align:center;color:var(--red);border:3px double var(--red);padding:4px 10px;transform:rotate(7deg);font-family:"Special Elite",monospace}.dz-grade small{display:block;font-size:9px;letter-spacing:.2em}.dz-grade b{font-size:34px;line-height:1}.dz-grade span{display:block;font-size:12px}

.dz-network{margin:12px 0;padding:10px;border:1px solid #343b3d;background:linear-gradient(145deg,#e4e0d4,#f2ecdd);font-family:"Special Elite","Sarabun",monospace}
.dz-network-count{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:10px}
.dz-network-count span{padding:6px 3px;text-align:center;border:1px solid #0002;background:#00000008;font-size:9px;color:#56534b}
.dz-network-count b{display:block;font-size:19px;color:#292d2e}
.dz-net-center{width:max-content;max-width:100%;margin:0 auto 12px;padding:9px 18px;text-align:center;border:2px solid #343b3d;background:#d2c8ad;box-shadow:3px 3px 0 #343b3d}
.dz-net-center small,.dz-net-center span{display:block;font-size:9px;opacity:.7}
.dz-net-center b{display:block;font-size:16px}
.dz-network-groups{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.dz-network-groups section{min-width:0;border-top:3px solid #607d52;padding-top:6px}
.dz-network-groups section+section{border-color:#a33b32}
.dz-network-groups h5{font-size:10px;letter-spacing:.04em;margin:2px 0 7px}
.dz-net-node{display:flex;flex-direction:column;width:100%;margin:0 0 6px;padding:7px;text-align:left;border:1px solid #607d52;border-left:4px solid #607d52;background:#f6f1e5;color:#262626;font:inherit;cursor:pointer}
.dz-net-node.riv{border-color:#a33b32}
.dz-net-node b{font-size:13px}.dz-net-node small{font:10px "Sarabun",sans-serif;opacity:.72;overflow-wrap:anywhere}
.dz-net-node em{font:10px "Sarabun",sans-serif;font-style:normal;margin-top:3px}
.dz-net-code{font-size:8px;letter-spacing:.08em;opacity:.7}
.dz-net-empty{padding:9px;border:1px dashed #7778;font:12px "Sarabun",sans-serif;opacity:.7}
.dz-net-analysis{margin:7px 0;padding:8px 10px;border-left:4px solid #607d52;background:#607d5210}
.dz-net-analysis.riv{border-color:#a33b32;background:#a33b320c}
.dz-net-analysis b{font-size:13px}.dz-net-analysis small{float:right;font-size:9px;opacity:.65}
.dz-net-analysis p{font:12px/1.55 "Sarabun",sans-serif;margin:5px 0 0}
.dz-psy-layout{margin:10px 0;padding:10px;border:1px solid #333;background:#e3e0d6}
.dz-psy-visual{display:grid;grid-template-columns:180px 1fr;gap:8px;align-items:center}
.dz-psy-heading{grid-column:1/-1;display:flex;justify-content:space-between;gap:8px;border-bottom:2px solid #343b3d;padding-bottom:5px}
.dz-psy-heading b{font:12px "Special Elite",monospace;letter-spacing:.06em}.dz-psy-heading small{font:9px "Special Elite",monospace;opacity:.6}
.dz-psy-visual svg{width:100%;max-width:190px;overflow:visible}
.dz-radar-grid{fill:none;stroke:#7778;stroke-width:.8}.dz-radar-axis{stroke:#7779;stroke-width:.8}
.dz-psy-visual svg text{font:7px "Special Elite",monospace;fill:#555}
.dz-radar-shape{fill:#71845b44;stroke:#405b35;stroke-width:2}.dz-radar-dot{fill:#a33b32}
.dz-psy-bars{display:grid;gap:6px}
.dz-psy-bar{display:grid;grid-template-columns:55px 1fr 25px;gap:5px;align-items:center;font:10px "Sarabun",sans-serif}
.dz-psy-bar>div{height:8px;background:#0002;border:1px solid #0001}.dz-psy-bar i{display:block;height:100%;background:#657b50}
.dz-psy-bar b{text-align:right;font:10px "Special Elite",monospace}
.dz-psy-readout{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:8px}
.dz-psy-readout>div{padding:7px;border:1px solid #0003;background:#00000008}
.dz-psy-readout small,.dz-psy-readout b,.dz-psy-readout span{display:block}
.dz-psy-readout small{font:9px "Special Elite",monospace;opacity:.65}.dz-psy-readout b{font-size:13px}.dz-psy-readout span{font:10px "Special Elite",monospace}
.dz-psy-anomaly{margin:10px 0;padding:10px;border:2px dashed #6b493b;background:#d8cdb8;font:12px "Special Elite","Sarabun",monospace}
.dz-psy-anomaly b{display:block;color:#8d211b;letter-spacing:.08em}
.dz-psy-anomaly p{font:12px/1.6 "Sarabun",sans-serif;margin:8px 0 0}
.dz-psy-anomaly.archive{border-style:double}.dz-psy-anomaly.tally{background:repeating-linear-gradient(0deg,#e8dfcb 0 18px,#6b493b12 18px 19px)}
.dz-countline{display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:1px dotted #0005;font-size:10px}
.dz-countline span{font-weight:bold}
@media(max-width:420px){.dz-network-groups{grid-template-columns:1fr}.dz-psy-visual{grid-template-columns:140px 1fr}.dz-psy-visual svg{max-width:145px}.dz-psy-bar{grid-template-columns:45px 1fr 22px}}
.dz-intel{border:1px solid #242424;padding:10px;background:repeating-linear-gradient(0deg,#e8e1d2 0 25px,#0000000a 25px 26px);font-family:"Special Elite","Sarabun",monospace}.dz-intel-top{display:flex;justify-content:space-between;gap:8px;align-items:center;border-bottom:2px solid #242424;padding-bottom:7px;margin-bottom:10px;font-size:12px;letter-spacing:.06em}.dz-intel-top b{color:#9b211c}.dz-intel-top span{font-size:10px}.dz-intel-row{padding:9px 2px;border-bottom:1px dashed #0004;display:grid;grid-template-columns:1fr;gap:6px}.dz-intel-row>div{display:flex;justify-content:space-between;gap:8px;align-items:baseline}.dz-intel-row small{font-size:10px;opacity:.72}.dz-intel-row b{font-size:11px;text-align:right}.dz-redact{display:block;width:var(--bar,68%);height:13px;background:#171717;border-radius:1px;transform:scaleX(0);transform-origin:left center;opacity:.95}.dz-redact.long{width:96%;height:15px}.dz-intel-code{font-size:9px;letter-spacing:.06em}.dz-intel-warning{margin-top:12px;padding:7px;border:1px solid #9b211c;color:#8e211b;font-size:10px;line-height:1.6}.dz-intel.root{border:2px solid #242424;box-shadow:inset 0 0 0 4px #24242418}.dz-intel.root .dz-intel-top{font-size:13px}.dz-intel.root .dz-intel-top b{font-size:15px}.dz.open .dz-p[data-i="2"][data-on] .dz-redact{animation:dzRedact .48s cubic-bezier(.2,.8,.2,1) var(--delay,0s) forwards}@keyframes dzRedact{0%{transform:scaleX(0)}100%{transform:scaleX(1)}}.dz.now .dz-redact{transform:scaleX(1)}.dz-intel{position:relative;overflow:hidden}.dz-classified-stamp{position:absolute;z-index:3;top:43px;right:10px;transform:rotate(-11deg);border:5px double #9b211c;color:#9b211c;background:#e8e1d2e8;padding:8px 13px 6px;text-align:center;font-family:"Special Elite","Sarabun",monospace;font-size:25px;font-weight:900;line-height:1.05;letter-spacing:.08em;box-shadow:0 1px 0 #9b211c,0 0 0 2px #9b211c55;pointer-events:none}.dz-classified-stamp small{font-size:9px;letter-spacing:.12em}.dz-intel.anomaly-59{border:3px double #171717;background:repeating-linear-gradient(0deg,#e8e1d2 0 23px,#8d211b12 23px 24px);box-shadow:inset 0 0 0 5px #17171722,0 0 0 1px #9b211c}.dz-intel.anomaly-59:after{content:"59";position:absolute;right:10px;bottom:12px;font:900 76px/1 "Special Elite",monospace;color:#9b211c;opacity:.07;transform:rotate(-90deg);pointer-events:none}.dz-intel.anomaly-tally{border:2px dashed #66543c;background:repeating-linear-gradient(0deg,#eee5d1 0 24px,#66543c12 24px 25px);box-shadow:inset 0 0 0 5px #66543c18}.dz-intel.anomaly-tally:after{content:"นับอีกครั้ง  นับอีกครั้ง  นับอีกครั้ง";position:absolute;left:-18px;bottom:18px;white-space:nowrap;font:italic 15px "Mali","Sarabun",cursive;color:#66543c;opacity:.13;transform:rotate(-5deg);pointer-events:none}.dz-intel.root .dz-redact{background:#090909}.dz-type{font-size:14px;line-height:1.75;margin:0 0 12px}
.dz-memo{position:relative;margin:14px 2px 0;padding:16px 14px 10px;background:#fffbea;box-shadow:0 3px 10px #0003;transform:rotate(-1deg)}.dz-memo.r{background:#fff4f2;border-left:4px solid var(--red)}
.dz-hand{font-family:"Mali","Sarabun",cursive;font-size:14px;line-height:1.8;margin:0;color:#1e2a44}
.dz-hand u{text-decoration:none;background-image:linear-gradient(var(--red),var(--red));background-size:0 2px;background-repeat:no-repeat;background-position:0 100%;transition:background-size .7s .3s}
.dz-p[data-on] .dz-hand u{background-size:100% 2px}
.dz-sig{text-align:right;font-family:"Mali",cursive;font-size:13px;margin-top:6px;display:flex;justify-content:flex-end;align-items:center;gap:6px}.dz-sig.r{color:var(--red);font-size:15px}
.dz-tally{display:block;font-family:"Mali",cursive;font-size:12px;color:#6b5a3a;transform:rotate(-3deg);margin:-4px 0 6px 40%;opacity:.8}
.dz-dial{max-width:250px;margin:0 auto 6px;background:#1a1f26;padding:8px;border:5px solid #fff;box-shadow:0 3px 8px #0004;transform:rotate(1.5deg)}
.dz-st{width:100%;border-collapse:collapse;font-size:12.5px;margin-bottom:10px}.dz-st td{padding:3px 4px;border-bottom:1px dashed #0002}.dz-st td:first-child{font-family:"Special Elite",monospace;font-size:10.5px;width:84px}
.dz-st u{display:block;height:6px;background:#0001}.dz-st u i{display:block;height:100%;background:#3b4a2e}
.dz-hg{font-family:"Mali",cursive;color:var(--red);font-size:16px;width:28px;text-align:center}
.dz-p h5{margin:8px 0 4px;font-size:13px}.dz-p ul{margin:0 0 6px;padding-left:18px;font-size:13.5px;line-height:1.7}.dz-p ul.w li{color:#7a2a20}
.dz-rel{display:flex;gap:8px;margin:10px 0}
.dz-mini{display:flex;align-items:center;gap:6px;border:0;background:#fff;padding:4px 8px 4px 4px;box-shadow:0 2px 5px #0003;font:inherit;font-size:11.5px;color:var(--ink);cursor:pointer;transform:rotate(-1.5deg)}.dz-mini img{width:34px;height:42px;object-fit:cover;object-position:50% 20%}.dz-mini span{display:flex;flex-direction:column;text-align:left}.dz-mini.sm{padding:2px}.dz-mini.sm img{width:24px;height:30px}
.dz-rec{display:grid;grid-template-columns:auto 1fr;gap:2px 12px;font-size:13px;margin:0}.dz-rec dt{opacity:.7}.dz-rec dd{margin:0;font-weight:600}
.dz-forms{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.dz-form{border:0;background:#fff;padding:4px 4px 6px;box-shadow:0 2px 6px #0003;font:inherit;font-size:11px;color:var(--ink);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px}.dz-form:nth-child(odd){transform:rotate(-2deg)}.dz-form:nth-child(even){transform:rotate(2deg)}
.dz-form img{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 20%}.dz-form b{font-weight:600;text-align:center}.dz-form.lk{background:#d8ccb2;aspect-ratio:4/5.6;justify-content:center;cursor:default}.dz-form.lk i{font-style:normal;font-size:28px;color:#7a6a4a}
.dz-acts{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:12px}
.dz-acts button{font:600 12.5px "Sarabun",sans-serif;color:var(--red,#b3261e);background:#f3ecdc;border:2px solid #b3261e;padding:7px 10px;border-radius:3px;cursor:pointer;min-height:40px;transform:rotate(-1deg)}.dz-acts button:nth-child(even){transform:rotate(1deg)}
.dz-acts button.thud{animation:dzT .22s}@keyframes dzT{40%{transform:scale(.88) rotate(-2deg)}}
.dz-t-sec .dz-fold,.dz-t-sec .dz-cover{background:linear-gradient(170deg,#3a3d44,#23252b)}.dz-t-sec .dz-tab{background:#3a3d44;color:#ddd}.dz-t-sec .dz-cover small{color:#bbb}.dz-t-sec .dz-back{background:#2b2d33}
.dz-t-grader .dz-fold{box-shadow:0 14px 40px #0008,inset 0 0 0 3px #b3261e}.dz-t-grader .dz-p{border:1px solid #b3261e55}
.dz-t-tally .dz-fold::after{content:'';position:absolute;right:-6px;bottom:-6px;width:46px;height:46px;background:linear-gradient(135deg,transparent 50%,#f7f3ea 50%);filter:drop-shadow(-2px -2px 2px #0003)}
.dz-t-p48 .dz-tab{background:#7aa0c8;color:#0f2a44}
@media(min-width:760px){.dz{max-width:640px}.dz-stack{min-height:520px}}@media(min-width:1000px){#app:not(.arc):has(#stage .dz){display:grid;grid-template-columns:minmax(0,1fr) 112px minmax(0,1060px) minmax(0,1fr);column-gap:18px;align-items:start}#app:not(.arc):has(#stage .dz)>*{grid-column:1/-1}#app:not(.arc):has(#stage .dz)>#belt{grid-column:2;position:sticky;top:var(--hd,180px);max-height:calc(100vh - var(--hd,180px) - 10px);overflow:hidden;height:calc(100vh - var(--hd,180px) - 10px);-webkit-mask-image:linear-gradient(transparent,#000 18%,#000 82%,transparent);mask-image:linear-gradient(transparent,#000 18%,#000 82%,transparent);padding:0}#app:not(.arc):has(#stage .dz)>#stage{grid-column:3;max-width:none;width:100%;position:sticky;top:var(--hd,180px);max-height:calc(100vh - var(--hd,180px) - 10px);overflow-y:auto;overflow-x:hidden;scrollbar-width:thin}#app:not(.arc):has(#stage .dz) .dz-stack{min-height:calc(100vh - var(--hd,180px) - 150px)}#app:not(.arc):has(#stage .dz) #track{flex-direction:column;width:auto!important;transform:translateY(var(--vy,0px))!important;align-items:center;margin:0}#app:not(.arc):has(#stage .dz) #track .thumb{margin:0 0 10px;width:80px}#app:not(.arc):has(#stage .dz) .dz{max-width:1060px;width:100%}}@media(min-width:1000px){.dz{max-width:920px;width:100%}.dz-type,.dz-hand{font-size:17px}.dz-vx p{font-size:15.5px}.dz-sig{font-size:15px}.dz-dial{max-width:330px}.dz-st{font-size:15px}.dz dl{font-size:16px}}
@media (prefers-reduced-motion:reduce){.dz-cover,.dz-p,.dz-hand u{transition:none!important}.dz-redact{transform:scaleX(1)!important;animation:none!important}}
body.perf .dz-cover,body.perf .dz-p{transition:none!important}`;document.head.appendChild(s);
/* re-render current person once loaded so the folder appears without waiting for a tap */
setTimeout(()=>{try{const c=G('cur');if(c!=null&&single())window.show(c,false)}catch(e){}},50);
})();


;(()=>{const on=()=>!window.ARC&&innerWidth>=1000&&document.querySelector('#stage .dz'),B=()=>document.getElementById('belt'),T=()=>document.getElementById('track');
let off=0,mom=0;
const H=()=>{const t=T(),b=B();if(!t||b.classList.contains('static'))return 0;return t.scrollHeight/2};
const apply=(o,ms)=>{const t=T();if(!t)return;const h=H();if(h){o=((o%h)+h)%h-h}else{const b=B();o=Math.min(0,Math.max(b.clientHeight-t.scrollHeight,o))}off=o;t.style.transition=ms?`transform ${ms}ms cubic-bezier(.2,.8,.2,1)`:'none';t.style.setProperty('--vy',o+'px')};
const ctr=()=>{const t=T(),b=B();if(!t)return;if(!on()){t.style.removeProperty('--vy');return}const s=t.querySelector('.thumb.sel');if(!s)return;let o=b.clientHeight/2-(s.offsetTop+s.offsetHeight/2);const h=H();
 if(h){const c=[o,o-h,o+h].map(x=>x);o=c.reduce((a,x)=>Math.abs(x-off)<Math.abs(a-off)?x:a);if(o>0)o-=h;if(o<-h){t.style.transition='none';t.style.setProperty('--vy',(off+h)+'px');off+=h}}
 bump();requestAnimationFrame(()=>apply(o,380))};
const o0=window.show;if(typeof o0==='function')window.show=function(){const r=o0.apply(this,arguments);if(window.ARC)return r;try{let m=0;document.querySelectorAll('body *').forEach(e=>{if(e.closest('#stage,#belt'))return;const c=getComputedStyle(e);if((c.position==='fixed'||c.position==='sticky')&&c.display!=='none'&&c.visibility!=='hidden'){const q=e.getBoundingClientRect();if(q.top<=2&&q.width>innerWidth*.5&&q.height<300)m=Math.max(m,q.bottom)}});document.documentElement.style.setProperty('--hd',Math.round(m+10)+'px');if(on()){const b=B(),y=b.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(b).top)||180);if(Math.abs(scrollY-y)>4)scrollTo({top:y,behavior:'smooth'})}}catch(e){}requestAnimationFrame(ctr);return r};
document.addEventListener('wheel',e=>{const b=B();if(!b||!on()||!b.contains(e.target))return;e.preventDefault();e.stopImmediatePropagation();mom=0;apply(off-(e.deltaY||e.deltaX),90)},{capture:true,passive:false});
let d=null;document.addEventListener('pointerdown',e=>{const b=B();if(!b||!on()||!b.contains(e.target))return;mom=0;d={y:e.clientY,o:off,m:0,ly:e.clientY,lt:performance.now(),v:0,t:e.target.closest('.thumb')};e.stopImmediatePropagation()},true);
document.addEventListener('pointermove',e=>{if(!d)return;const dy=e.clientY-d.y;if(Math.abs(dy)>5)d.m=1;const n=performance.now();d.v=(e.clientY-d.ly)/Math.max(1,n-d.lt)*16;d.ly=e.clientY;d.lt=n;apply(d.o+dy,0);e.stopImmediatePropagation()},true);
document.addEventListener('pointerup',e=>{if(!d)return;const m=d.m,tt=d.t;mom=d.v;d=null;e.stopImmediatePropagation();if(!m&&tt){try{(0,eval)('show')(+tt.dataset.i)}catch(x){}return}if(m){const k=ev=>{ev.stopImmediatePropagation();ev.preventDefault()};addEventListener('click',k,{capture:true,once:true});setTimeout(()=>removeEventListener('click',k,true),60);const go=()=>{if(Math.abs(mom)<.4)return;apply(off+mom,0);mom*=.94;requestAnimationFrame(go)};requestAnimationFrame(go)}},true);
let hov=0,pz=0;const bump=()=>{pz=performance.now()+2500};document.addEventListener('pointerover',e=>{const b=B();hov=!!(b&&b.contains(e.target))},true);document.addEventListener('wheel',e=>{const b=B();if(b&&b.contains(e.target))bump()},true);document.addEventListener('pointerdown',bump,true);
let idle=0;addEventListener('hubon',()=>{if(idle){idle=0;requestAnimationFrame(auto)}});const auto=()=>{if(document.body.classList.contains('hub-off')){/* nobody looks: hub_life.js */idle=1;return}try{if(!document.body.classList.contains('ingame')&&on()&&!hov&&!d&&Math.abs(mom)<.4&&performance.now()>pz&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&!document.hidden)apply(off-((v=>v==null?.45:+v)(localStorage.getItem('g49wheel'))),0)}catch(e){}requestAnimationFrame(auto)};requestAnimationFrame(auto);
addEventListener('resize',ctr);
const psyStyle=document.createElement('style');psyStyle.textContent="\n.dz-psy-file{position:relative;margin:10px 0;padding:13px 12px 12px;background:#e9e2d1;color:#292821;border:1px solid #756d5c;box-shadow:inset 0 0 0 4px #00000008;font-family:\"Sarabun\",sans-serif}\n.dz-psy-file:before{content:\"\";position:absolute;inset:6px;border:1px solid #766e5e33;pointer-events:none}\n.dz-psy-filehead{display:flex;justify-content:space-between;gap:8px;align-items:flex-start;border-bottom:2px solid #34332d;padding:0 3px 9px;margin-bottom:13px}\n.dz-psy-filehead small,.dz-psy-filehead b{display:block}.dz-psy-filehead small{font:9px \"Special Elite\",monospace;letter-spacing:.08em;opacity:.65}.dz-psy-filehead b{font-size:18px}.dz-psy-filehead>span{font:10px \"Special Elite\",monospace;border:1px solid #777;padding:4px}\n.dz-psy-stamp{position:absolute;right:14px;top:54px;border:2px solid #9b211c;color:#9b211c;padding:3px 7px;transform:rotate(7deg);font:10px \"Special Elite\",monospace;opacity:.72}\n.dz-psy-observation{margin:13px 0;padding:10px 11px;border-left:4px solid #52634b;background:#52634b12}\n.dz-psy-observation small,.dz-psy-slip small,.dz-psy-transcript small,.dz-psy-timeline>small{display:block;font:9px \"Special Elite\",monospace;letter-spacing:.06em;opacity:.65;margin-bottom:5px}\n.dz-psy-observation>b,.dz-psy-slip>b{display:block;font-size:16px}\n.dz-psy-observation p,.dz-psy-slip p,.dz-psy-transcript p{font-size:13px;line-height:1.65;margin:6px 0}\n.dz-psy-observation em,.dz-psy-slip em{display:block;font-size:11px;line-height:1.5;color:#6a4938;font-style:normal;border-top:1px dashed #0003;padding-top:6px}\n.dz-psy-columns{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:9px 0}\n.dz-psy-slip{min-width:0;padding:9px;border:1px solid #7775;background:#fff9e9;box-shadow:1px 2px 3px #0001}\n.dz-psy-slip.note{background:#f4e6d9;transform:rotate(1deg)}.dz-psy-slip.note>b{font:italic 14px \"Mali\",\"Sarabun\",cursive;color:#704b39}\n.dz-psy-transcript{margin:12px 0;padding:10px;border:1px dashed #5e594e;background:repeating-linear-gradient(0deg,#f3ecdc 0 24px,#6e685c18 24px 25px)}\n.dz-psy-transcript p{margin:4px 0}.dz-psy-question{font-weight:700;font-size:15px!important}\n.dz-psy-timeline{margin:12px 0;padding:8px 4px;border-top:1px solid #777;border-bottom:1px solid #777}.dz-psy-timeline>div{display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:10px}\n.dz-psy-timeline i{width:8px;height:8px;border-radius:50%;background:#8b3328;box-shadow:0 0 0 3px #8b332822}\n.dz-psy-warning{margin-top:12px;padding:8px;border:1px solid #8b3328;color:#762b23;font-size:11px;line-height:1.6}\n.dz-psy-file.anomaly{background:#ded8cc;border:2px dashed #302d2a}.dz-psy-file.tally{background:repeating-linear-gradient(0deg,#e9e1d0 0 22px,#75664c18 22px 23px)}.dz-psy-file.archive{background:#e8e4d9;border:3px double #494b45}\n.dz-psy-red{font:700 12px \"Special Elite\",monospace;color:#9b211c;border-bottom:2px solid #9b211c;padding-bottom:6px}\n.dz-psy-count{font:18px \"Special Elite\",monospace;letter-spacing:.12em;text-align:center;padding:14px 2px;color:#725d3b}\n.dz-psy-marginalia{font:italic 12px \"Mali\",\"Sarabun\",cursive;text-align:right;color:#8b3328;margin:8px 0}\n.dz-psy-photo-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px;padding:10px 0;font:11px \"Special Elite\",monospace}.dz-psy-photo-grid b{color:#8b3328}\n@media(max-width:420px){.dz-psy-columns{grid-template-columns:1fr}.dz-psy-stamp{top:65px;right:10px;font-size:8px}}\n";document.head.appendChild(psyStyle);
const st=document.createElement('style');st.textContent='@media(min-width:1000px){#app:not(.arc):has(#stage .dz) #track .thumb{transition:transform .3s,opacity .3s;opacity:.55;transform:scale(.88)}#app:not(.arc):has(#stage .dz) #track .thumb.sel{opacity:1;transform:scale(1.1)}#app:not(.arc):has(#stage .dz)>#belt{cursor:grab}}';document.head.appendChild(st)})();
