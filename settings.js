/* settings.js — ⚙️ SETTINGS · COD-style settings screen (categories · ◀ value ▶ rows · detail panel)
   Works with audio.js (Spotify-style player), index.html options (O / applyOpts) and the modern menus. */
(function(){'use strict';
const G=n=>{try{return(0,eval)(n)}catch(e){}};
const L=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let S={};try{S=JSON.parse(L('g49set')||'{}')}catch(e){}
const sv=(k,v)=>{S[k]=v;L('g49set',JSON.stringify(S));apply()};
const ACC={amber:'#f2a93b',red:'#ef4444',olive:'#a3c34a',blue:'#38bdf8',purple:'#a78bfa',white:'#e8ecef'};
const FONTS={kanit:'"Kanit"',chakra:'"Chakra Petch"',mali:'"Mali"',itim:'"Itim"'};
function apply(){const h=document.documentElement,c=h.classList;
 h.style.setProperty('--g49a',ACC[S.acc]||ACC.amber);
 h.style.setProperty('--g49img',((S.img==null?100:S.img)/100).toFixed(2));
 ['g-black','g-grain','g-foil-off','g-foil-soft','g-bold','g-lefty','g-noswipe','g-nopeek','g-no50','g-nobeta','g-font'].forEach(x=>c.remove(x));
 if(S.bg==='black')c.add('g-black');if(S.bg==='grain')c.add('g-grain');
 if(S.foil==='off')c.add('g-foil-off');if(S.foil==='soft')c.add('g-foil-soft');
 if(S.bold)c.add('g-bold');if(S.lefty)c.add('g-lefty');if(S.noswipe)c.add('g-noswipe');if(S.nopeek)c.add('g-nopeek');
 if(S.no50)c.add('g-no50');if(S.nobeta)c.add('g-nobeta');
 if(S.font&&S.font!=='kanit'){c.add('g-font');h.style.setProperty('--g49f',FONTS[S.font])}}
apply();

/* ---------- helpers for existing systems ---------- */
const O=()=>G('O')||{};
const setO=(k,v)=>{const o=G('O');if(!o)return;o[k]=v;try{G('applyOpts')()}catch(e){try{localStorage.setItem('opts',JSON.stringify(o))}catch(_){}}};
const A=()=>window.A49;
const AREA=[['menu','เมนูหลัก','MAIN MENU'],['battle','แบทเทิล','BATTLE'],['story','เนื้อเรื่อง','STORY'],['arcade','อาร์เคด','ARCADE'],['xmas','Season 0 · การ์ด','SEASON 0']];
const areaOpts=c=>{const a=A();const P=a?(a.pools()[c]||[]):[];return [['off','ปิด'],['shuf','สุ่ม'],...P.map(k=>[k,'♫ '+a.name(k)])]};
const areaGet=c=>{const a=A();if(!a)return 'shuf';const s=a.st;return s.off.includes(c)?'off':(s.lock[c]||'shuf')};
const areaSet=(c,v)=>{const a=A();if(!a)return;const s=a.st,off=s.off.filter(x=>x!==c),lk=s.lock;if(v==='off')off.push(c);if(v==='off'||v==='shuf')delete lk[c];else lk[c]=v;a.set('off',off);a.set('lock',lk)};

/* ---------- settings list ---------- */
const T=(o)=>Object.assign({type:'tog'},o),SEL=o=>Object.assign({type:'sel'},o),SLD=o=>Object.assign({type:'sld',min:0,max:100,step:5},o);
const CATS=[
 {k:'audio',en:'AUDIO',th:'เสียง',rows:[
  {type:'now'},
  {sub:'VOLUME'},
  SLD({en:'MUSIC VOLUME',th:'ระดับเสียงเพลง',d:'ความดังของเพลงทุกหน้า: เมนู แบทเทิล เนื้อเรื่อง',def:32,get:()=>Math.round((A()?A().st.mv:.32)*100),set:v=>A()&&A().set('mv',v/100)}),
  SLD({en:'EFFECTS VOLUME',th:'ระดับเสียงปุ่ม & เอฟเฟกต์',d:'เสียงกดปุ่ม เปิดซอง ปลดล็อก',def:55,get:()=>Math.round((A()?A().st.sv:.55)*100),set:v=>A()&&A().set('sv',v/100)}),
  T({en:'MUSIC',th:'เปิดเพลง',d:'ปิดเพื่อหยุดเพลงทั้งหมด (ปุ่มเล่นในเครื่องเล่นก็ใช้ได้)',def:true,get:()=>!(A()&&A().st.muted),set:v=>A()&&A().set('muted',!v)}),
  T({en:'MUSIC IN REALISM MATCHES',th:'เพลงระหว่างแมตช์ REALISM LEGACY',d:'ปิดไว้ก่อน เพลงกลับมาเมื่อออกจากแมตช์ ส่วน ARENA FPS ปรับในเสียงในสนาม',def:false,get:()=>localStorage.getItem('a49rm')==='1',set:v=>localStorage.setItem('a49rm',v?'1':'0')}),
  T({en:'BUTTON SOUNDS',th:'เสียงปุ่ม',d:'เสียงตอนแตะปุ่ม ย้อนกลับ และของที่ล็อกอยู่',def:true,get:()=>!!(A()&&A().st.sfx),set:v=>A()&&A().set('sfx',v)}),
  T({en:'PLAY IN BACKGROUND',th:'เล่นต่อเมื่อสลับแอป',d:'ปิด = หยุดเพลงเมื่อออกไปแอปอื่น แล้วเล่นต่อเมื่อกลับมา',def:false,get:()=>!!(A()&&A().st.bg),set:v=>A()&&A().set('bg',v)}),
  {sub:'PLAYLISTS'},
  ...AREA.map(([c,th,en])=>SEL({en,th:'เพลง · '+th,d:'สุ่มจากทุกเพลงในหมวดนี้ ล็อกให้เล่นเพลงเดียว หรือปิดเพลงเฉพาะหมวดนี้',def:'shuf',opts:()=>areaOpts(c),get:()=>areaGet(c),set:v=>areaSet(c,v)}))]},
 {k:'theme',en:'THEME',th:'ธีม',rows:[
  SEL({en:'ACCENT COLOR',th:'สีหลัก',d:'สีไฮไลต์ของเมนู ปุ่ม เครื่องเล่นเพลง และหน้าตั้งค่า',def:'amber',opts:[['amber','อำพัน'],['red','แดง'],['olive','เขียวขี้ม้า'],['blue','ฟ้า'],['purple','ม่วง'],['white','ขาว']],get:()=>S.acc||'amber',set:v=>sv('acc',v),sw:1}),
  SEL({en:'MENU BACKGROUND',th:'พื้นหลังเมนู',d:'ดำสนิทช่วยประหยัดแบตบนจอ OLED',def:'dark',opts:[['dark','มืด'],['grain','มืด + เกรนฟิล์ม'],['black','ดำสนิท']],get:()=>S.bg||'dark',set:v=>sv('bg',v)}),
  SLD({en:'MENU IMAGE BRIGHTNESS',th:'ความสว่างรูปเมนู',d:'ปรับความสว่างรูปบนการ์ดเมนูหลักและเมนูแบทเทิล',def:100,min:40,max:130,get:()=>S.img==null?100:S.img,set:v=>sv('img',v)}),
  SEL({en:'CARD FOIL',th:'ประกายการ์ดฟอยล์',d:'ประกายรุ้งบนการ์ดฟอยล์ในแฟ้มตัวละคร',def:'full',opts:[['full','เต็ม'],['soft','อ่อน'],['off','ปิด']],get:()=>S.foil||'full',set:v=>sv('foil',v)})]},
 {k:'gfx',en:'GRAPHICS',th:'ภาพ',rows:[
  T({en:'PERFORMANCE MODE',th:'โหมดลื่น',d:'ปิดแอนิเมชันและเอฟเฟกต์หนักๆ เหมาะกับมือถือรุ่นเก่า',def:false,get:()=>L('perf')==='1',set:v=>{L('perf',v?'1':'0');document.body.classList.toggle('perf',v)}}),
  T({en:'ANIMATIONS',th:'แอนิเมชัน',d:'แอนิเมชันของหน้าตัวละครและการ์ด',def:true,get:()=>O().anim!==false,set:v=>setO('anim',v)}),
  T({en:'HQ MENU',th:'เมนูหลักแบบใหม่ (HQ)',d:'ปิดเพื่อกลับไปหน้าแรกแบบเดิม · มีผลเมื่อเปิดเกมใหม่',def:true,re:1,get:()=>L('pcmHome')!=='classic',set:v=>L('pcmHome',v?'':'classic')}),
  T({en:'REALISM PHASER (BETA)',th:'Realism เอนจิน Phaser (ทดลอง)',d:'เอนจินใหม่ทั้งหมด: ภาพ HUD ควบคุม และเสียง · รอทดสอบบนมือถือจริง · ปิด = ใช้ของเดิมที่เสถียร · มีผลตอนเริ่มแมตช์ใหม่',def:false,get:()=>window.rlmPhaser?rlmPhaser():L('rlmRuntime')==='phaser',set:v=>L('rlmRuntime',v?'phaser':'legacy')}),
  SEL({en:'INTRO',th:'อินโทรตอนเปิดเกม',d:'อัตโนมัติ = เต็มครั้งแรก แล้วแบบสั้น · แตะที่ใดก็ได้เพื่อข้าม',def:'auto',opts:[['auto','อัตโนมัติ'],['always','ทุกครั้ง'],['daily','วันละครั้ง'],['skip','ข้าม']],get:()=>L('g49intro')||'auto',set:v=>L('g49intro',v)}),
  T({en:'SNOW',th:'หิมะ (Season 0)',d:'หิมะตกบนแบนเนอร์ฤดูกาล · มีผลเมื่อเปิดใหม่',def:true,re:1,get:()=>L('g49snow')!=='off',set:v=>L('g49snow',v?'on':'off')}),
  SEL({en:'PHOTO WHEEL',th:'ความเร็ววงล้อรูป',d:'แถบรูปตัวละครที่หมุนเองในหน้าตัวละคร (มือถือและ PC)',def:'normal',opts:[['off','หยุด'],['slow','ช้า'],['normal','ปกติ'],['fast','เร็ว']],get:()=>O().speed||'normal',set:v=>{setO('speed',v);L('g49wheel',{off:0,slow:.22,normal:.45,fast:.9}[v])}})]},
 {k:'ui',en:'INTERFACE',th:'หน้าจอ',rows:[
  SEL({en:'LANGUAGE',th:'ภาษา / Language',d:'เมนูและโหมดหลักเป็นภาษาอังกฤษแล้ว เนื้อเรื่องและแฟ้มบางส่วนยังเป็นภาษาไทย เปลี่ยนแล้วหน้าจะโหลดใหม่',def:'th',opts:[['th','ไทย'],['en','English']],get:()=>window.PCM_LANG?PCM_LANG.get():'th',set:v=>{if(window.PCM_LANG&&v!==PCM_LANG.get())setTimeout(()=>PCM_LANG.set(v),150)}}),
  ...(window.PCM_LANG&&PCM_LANG.get()==='en'&&PCM_LANG.canAuto()?[T({en:'AUTO-TRANSLATE THE REST',th:'แปลส่วนที่เหลืออัตโนมัติ',d:'ให้เบราว์เซอร์แปลข้อความที่ยังไม่มีคนแปล มีเส้นประใต้ข้อความ อาจแปลผิด',def:false,get:()=>PCM_LANG.auto(),set:v=>PCM_LANG.setAuto(v)})]:[]),
  SEL({en:'FONT',th:'ฟอนต์',d:'ฟอนต์ภาษาไทยทั่วทั้งเกม',def:'kanit',opts:[['kanit','ปกติ'],['chakra','ทหาร'],['mali','กลม'],['itim','ลายมือ']],get:()=>S.font||'kanit',set:v=>{sv('font',v);setO('font',v)},fp:1}),
  SEL({en:'TEXT SIZE',th:'ขนาดตัวอักษร (หน้าตัวละคร)',d:'ขนาดตัวอักษรของหน้าตัวละครและแฟ้ม',def:'m',opts:[['s','เล็ก'],['m','กลาง'],['l','ใหญ่']],get:()=>O().size||'m',set:v=>setO('size',v)}),
  T({en:'BOLD TEXT',th:'ตัวหนา',d:'ทำให้ตัวหนังสือหนาขึ้น อ่านง่ายบนจอเล็ก',def:false,get:()=>!!S.bold,set:v=>sv('bold',v)}),
  T({en:'LEFT-HAND MODE',th:'โหมดมือซ้าย',d:'ย้ายเครื่องเล่นเพลงและปุ่มลอยไปฝั่งขวา',def:false,get:()=>!!S.lefty,set:v=>sv('lefty',v)})]},
 {k:'folder',en:'FOLDER',th:'แฟ้มตัวละคร',rows:[
  T({en:'SHOW GRADE',th:'แสดงเกรด (A–E)',d:'เกรดบนการ์ดและแฟ้มตัวละคร',def:true,get:()=>O().showGrade!==false,set:v=>setO('showGrade',v)}),
  T({en:'SHOW OVERALL',th:'แสดงคะแนนรวม',d:'คะแนนรวมบนการ์ดตัวละคร',def:true,get:()=>O().showOverall!==false,set:v=>setO('showOverall',v)}),
  {sub:'GROUPS'},
  T({en:'PCM48',th:'แสดงรุ่น 48',d:'แท็บรุ่น 48 ในหน้าตัวละคร · มีผลเมื่อเปิดใหม่',def:false,re:1,get:()=>L('pcm48')==='1',set:v=>L('pcm48',v?'1':'0')}),
  T({en:'PCM49 BETA',th:'แสดง BETA รุ่น 49',d:'แท็บ 🧪 BETA ในรุ่น 49',def:true,get:()=>!S.nobeta,set:v=>sv('nobeta',!v)}),
  T({en:'PCM50',th:'แสดงรุ่น 50',d:'แท็บรุ่น 50 (ชาย / หญิง)',def:true,get:()=>!S.no50,set:v=>sv('no50',!v)})]},
 {k:'battle',en:'BATTLE',th:'แบทเทิล',rows:[
  SEL({en:'DEFAULT SPEED',th:'ความเร็วเริ่มต้น',d:'ความเร็วของแบทเทิลตอนเริ่มแมตช์ (เปลี่ยนระหว่างเล่นได้ด้วยปุ่ม ⏩)',def:'1',opts:[['1','×1'],['2','×2'],['3','×3'],['4','×4']],get:()=>String(L('brSpd')||1),set:v=>{L('brSpd',v);try{(0,eval)('BR_SPEED='+(+v))}catch(e){}}}),
  T({en:'PERKS',th:'เพิร์ก',d:'เพิร์ก 3 ชั้นใน Brawl ปกติ (ทำงานที่ T+0 · 0:15 · 0:30)',def:true,get:()=>L('brPerkOn')!=='0',set:v=>L('brPerkOn',v?'1':'0')}),
  T({en:'LONG BRAWL',th:'แมตช์ยาว (HP ×1.6)',d:'ทุกคนมี HP มากขึ้น แมตช์ราว 40–50 วินาที',def:true,get:()=>L('brLong')!=='0',set:v=>L('brLong',v?'1':'0')}),
  T({en:'FAIR MAPS',th:'สุ่มเฉพาะแผนที่ยุติธรรม',d:'ตอนเลือก 🎲 สุ่มแผนที่ จะไม่สุ่มแผนที่ที่มีอันตรายรุนแรง',def:true,get:()=>L('brFair')!=='0',set:v=>L('brFair',v?'1':'0')}),
  T({en:'COMMAND MODE',th:'ผู้บังคับการทีม A',d:'สั่งการทีม A เอง: คำสั่ง · กดอัลติเอง · กดสตรีคเอง · ซ่อนคูลดาวน์ศัตรู',def:true,get:()=>L('brCmd')!=='0',set:v=>L('brCmd',v?'1':'0')}),
  T({en:'SCORESTREAKS',th:'สตรีค',d:'แต้มจากดาเมจและเป้าหมาย แลกเป็น UAV ปืนครก ฯลฯ · เปิดแล้วไม่มีกล่องบัฟ',def:true,get:()=>L('brStk')!=='0',set:v=>L('brStk',v?'1':'0')}),
  T({en:'VS INTRO',th:'ฉากเปิด VS',d:'ฉากประกาศคู่ต่อสู้ก่อนเริ่มแมตช์ (แตะเพื่อข้าม)',def:true,get:()=>L('g49vsOff')!=='1',set:v=>L('g49vsOff',v?'0':'1')}),
  T({en:'PAUSE ON SUPPORT',th:'หยุดเกมตอนซัพพอร์ตออก',d:'หยุดเวลาสั้นๆ ตอนตัวซัพพอร์ตเข้ามาช่วย',def:true,get:()=>O().supFrz!==false,set:v=>setO('supFrz',v)})]},
 {k:'ctl',en:'CONTROLS',th:'การควบคุม',rows:[
  T({en:'HAPTICS',th:'สั่นเมื่อแตะ',d:'สั่นเบาๆ ตอนแตะปุ่ม · Android เท่านั้น (iPhone ไม่รองรับ)',def:false,get:()=>L('g49hap')==='1',set:v=>{L('g49hap',v?'1':'0');if(v&&navigator.vibrate)navigator.vibrate(15)}}),
  T({en:'SWIPE TO CHANGE',th:'ปัดเพื่อเปลี่ยนตัวละคร',d:'ปัดซ้าย/ขวาในแฟ้มเพื่อเปลี่ยนคนหรือเปลี่ยนหน้า',def:true,get:()=>!S.noswipe,set:v=>sv('noswipe',!v)}),
  T({en:'HOLD TO PEEK',th:'กดค้างเพื่อดูค่าพลัง',d:'กดค้างที่รูปในหน้าเลือกทีมเพื่อดูค่าพลังโดยไม่เลือก',def:true,get:()=>!S.nopeek,set:v=>sv('nopeek',!v)})]},
 {k:'acct',en:'ACCOUNT',th:'ผู้เล่น & ข้อมูล',rows:[
  {type:'txt',en:'NICKNAME',th:'ชื่อในเกม',d:'ชื่อที่เพื่อนเห็นในโหมดออนไลน์ (สูงสุด 16 ตัว)',get:()=>L('netNick')||'',set:v=>L('netNick',v.slice(0,16))},
  {sub:'SAVE DATA'},
  {type:'act',en:'EXPORT SAVE',th:'สำรองเซฟ',d:'คัดลอกรหัสเซฟ หรือดาวน์โหลดเป็นไฟล์ แล้วนำไปใส่ในเครื่องใหม่',act:'exp'},
  {type:'act',en:'IMPORT SAVE',th:'นำเข้าเซฟ',d:'วางรหัสเซฟหรือเลือกไฟล์ เซฟในเครื่องนี้จะถูกแทนที่',act:'imp'},
  {type:'act',en:'RESET ALL DATA',th:'ลบเซฟทั้งหมด',d:'ลบความคืบหน้าทุกโหมด การ์ด และการตั้งค่า กู้คืนไม่ได้',act:'rst',danger:1}]},
 {k:'about',en:'ABOUT',th:'เกี่ยวกับ',rows:[
  {type:'info',en:'VERSION',th:'เวอร์ชัน',d:'เวอร์ชันล่าสุดของเกม',val:()=>G('PATCH_V')||'—'},
  {type:'act',en:'PATCH NOTES',th:'บันทึกอัปเดต',d:'ดูว่าแต่ละเวอร์ชันเพิ่มอะไรบ้าง',act:'pn'},
  {type:'act',en:'INSTALL AS APP',th:'ติดตั้งเป็นแอป',d:'iPhone: Safari → แชร์ → เพิ่มไปยังหน้าจอโฮม · Android: Chrome → ⋮ → ติดตั้งแอป · PC: ไอคอนติดตั้งในแถบที่อยู่',act:'inst'},
  {type:'info',en:'CREDITS',th:'เครดิต',d:'PCM GAME · ทำโดยรุ่น 49 เพื่อรุ่น 48 · 49 · 50',val:()=>'PCM49'}]}];

/* ---------- UI ---------- */
let el=null,cat=0,sel=1,isPC=()=>innerWidth>=900;
const rowsOf=()=>CATS[cat].rows;
const optList=r=>typeof r.opts==='function'?r.opts():r.opts;
const valLabel=r=>{if(r.type==='tog')return r.get()?'เปิด':'ปิด';if(r.type==='sel'){const v=r.get(),o=optList(r).find(x=>String(x[0])===String(v));return o?o[1]:v}if(r.type==='sld')return r.get();if(r.type==='info')return r.val();return ''};
const defLabel=r=>{if(r.def==null)return '';if(r.type==='tog')return r.def?'เปิด':'ปิด';if(r.type==='sel'){const o=optList(r).find(x=>String(x[0])===String(r.def));return o?o[1]:r.def}return r.def};
function rowHTML(r,i){
 if(r.sub)return `<div class="gs-sub">${r.sub}</div>`;
 if(r.type==='now'){const a=A(),s=a?a.st:{};return `<button class="gs-now" data-i="${i}" data-act="player"><i class="gs-art"></i><span><b>${esc(a&&s.cur?a.name(s.cur):'ยังไม่ได้เล่นเพลง')}</b><small>${s.muted?'หยุดอยู่':'กำลังเล่น'} · ${esc({menu:'เมนูหลัก',battle:'แบทเทิล',story:'เนื้อเรื่อง',arcade:'อาร์เคด',xmas:'Season 0'}[s.ctx]||'')}</small></span><em>เปิดเครื่องเล่น ›</em></button>`}
 const on=i===sel?' on':'';
 const lab=`<span class="gs-l"><b>${esc(r.th)}</b><small>${r.en}</small></span>`;
 if(r.type==='tog'||r.type==='sel'){const v=valLabel(r),sw=r.sw?`<i class="gs-sw" style="background:${ACC[r.get()]}"></i>`:'',fp=r.fp?` style="font-family:${FONTS[r.get()]}"`:'';
  return `<div class="gs-r${on}" data-i="${i}" role="group" aria-label="${esc(r.th)}">${lab}<span class="gs-v"><button class="gs-ar" data-d="-1" aria-label="ก่อนหน้า">◀</button><button class="gs-val" data-d="1"${fp}>${sw}${esc(v)}</button><button class="gs-ar" data-d="1" aria-label="ถัดไป">▶</button></span></div>`}
 if(r.type==='sld'){const v=r.get(),p=(v-r.min)/(r.max-r.min)*100;
  return `<div class="gs-r gs-sld${on}" data-i="${i}">${lab}<span class="gs-v"><button class="gs-ar" data-d="-1" aria-label="ลด">◀</button><span class="gs-bar"><input type="range" min="${r.min}" max="${r.max}" step="${r.step}" value="${v}" style="--p:${p}%" aria-label="${esc(r.th)}"><em>${v}</em></span><button class="gs-ar" data-d="1" aria-label="เพิ่ม">▶</button></span></div>`}
 if(r.type==='txt')return `<div class="gs-r${on}" data-i="${i}">${lab}<span class="gs-v"><input class="gs-in" type="text" maxlength="16" value="${esc(r.get())}" placeholder="ตั้งชื่อ" aria-label="${esc(r.th)}"></span></div>`;
 if(r.type==='act')return `<button class="gs-r gs-act${on}${r.danger?' dng':''}" data-i="${i}" data-act="${r.act}">${lab}<span class="gs-v gs-go">›</span></button>`;
 if(r.type==='info')return `<div class="gs-r${on}" data-i="${i}">${lab}<span class="gs-v gs-info">${esc(r.val())}</span></div>`;
 return ''}
function detail(){const r=rowsOf()[sel];if(!r||r.sub||r.type==='now')return `<h3>${CATS[cat].en}</h3><p>${esc(CATS[cat].th)}</p>`;
 const d=defLabel(r);let pv='';
 if(r.sw)pv=`<div class="gs-pv" style="background:${ACC[r.get()]}"></div>`;
 else if(r.fp)pv=`<div class="gs-pv gs-pvt" style="font-family:${FONTS[r.get()]}">กขค PCM 49</div>`;
 else if(r.type==='sld')pv=`<div class="gs-pv gs-pvt">${r.get()}</div>`;
 return `<h3>${r.en}</h3>${pv}<p>${esc(r.d||'')}</p>${d!==''?`<p class="gs-df">ค่าเริ่มต้น: ${esc(d)}</p>`:''}${r.re?'<p class="gs-df">มีผลเมื่อเปิดเกมใหม่</p>':''}`}
function draw(){if(!el)return;const R=rowsOf();
 el.querySelector('.gs-cats').innerHTML=CATS.map((c,i)=>`<button class="gs-c${i===cat?' on':''}" data-c="${i}" role="tab" aria-selected="${i===cat}">${c.en}<small>${esc(c.th)}</small></button>`).join('');
 el.querySelector('.gs-crumb').textContent=CATS[cat].en+' › '+CATS[cat].th;
 el.querySelector('.gs-rows').innerHTML=R.map(rowHTML).join('')+`<button class="gs-rs" data-act="reset">รีเซ็ตหมวดนี้เป็นค่าเริ่มต้น</button>`;
 drawDetail();const oc=el.querySelector('.gs-c.on');if(oc&&!isPC())oc.scrollIntoView({inline:'center',block:'nearest'})}
function drawDetail(){if(!el)return;el.querySelector('.gs-det').innerHTML=detail();
 if(!isPC()){el.querySelectorAll('.gs-tip').forEach(x=>x.remove());const r=rowsOf()[sel],row=el.querySelector(`.gs-r[data-i="${sel}"]`);if(r&&r.d&&row)row.insertAdjacentHTML('afterend',`<p class="gs-tip">ⓘ ${esc(r.d)}${r.re?' · มีผลเมื่อเปิดใหม่':''}</p>`)}}
let tk=0;const tick=()=>{if(!el)return;const t=el.querySelector('.gs-ok');t.classList.add('on');clearTimeout(tk);tk=setTimeout(()=>t.classList.remove('on'),900)};
function step(i,d){const r=rowsOf()[i];if(!r)return;
 if(r.type==='tog')r.set(!r.get());
 else if(r.type==='sel'){const o=optList(r),k=o.findIndex(x=>String(x[0])===String(r.get()));r.set(o[(k+d+o.length)%o.length][0])}
 else if(r.type==='sld')r.set(Math.max(r.min,Math.min(r.max,r.get()+d*r.step)));
 else return;tick();const y=el.querySelector('.gs-rows').scrollTop;draw();el.querySelector('.gs-rows').scrollTop=y}
function pick(i){if(i===sel)return;sel=i;el.querySelectorAll('.gs-r').forEach(x=>x.classList.toggle('on',+x.dataset.i===i));drawDetail()}
const firstSel=()=>{const R=rowsOf();let i=R.findIndex(r=>!r.sub&&r.type!=='now');return i<0?0:i};

function act(a){
 if(a==='close'){close();return}
 if(a==='player'){close();setTimeout(()=>A()&&A().open(),60);return}
 if(a==='reset'){rowsOf().forEach(r=>{if(r.def!==undefined&&r.set)r.set(r.def)});tick();draw();return}
 if(a==='online'){close();PCM_ONLINE.open();return}
 if(a==='pn'){close();try{G('openArena')();G('patchNotes')()}catch(e){}return}
 if(a==='inst'){modal('ติดตั้งเป็นแอป','<p><b>iPhone</b> · เปิดใน Safari → แชร์ → เพิ่มไปยังหน้าจอโฮม</p><p><b>Android</b> · Chrome → ⋮ → ติดตั้งแอป</p><p><b>PC</b> · Chrome / Edge → ไอคอนติดตั้งท้ายแถบที่อยู่</p>');return}
 if(a==='exp'){const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage.getItem(k)}
  const code='PCM1:'+btoa(unescape(encodeURIComponent(JSON.stringify(o))));
  modal('สำรองเซฟ',`<p>คัดลอกรหัสนี้เก็บไว้ หรือดาวน์โหลดเป็นไฟล์ (${Math.round(code.length/1024)} KB)</p><textarea readonly class="gs-ta">${esc(code)}</textarea><div class="gs-mb"><button data-m="copy">คัดลอก</button><button data-m="dl">ดาวน์โหลดไฟล์</button></div>`,m=>{
   m.querySelector('[data-m=copy]').onclick=e=>{navigator.clipboard.writeText(code).then(()=>e.target.textContent='คัดลอกแล้ว ✓').catch(()=>{const t=m.querySelector('textarea');t.select();document.execCommand('copy');e.target.textContent='คัดลอกแล้ว ✓'})};
   m.querySelector('[data-m=dl]').onclick=()=>{const u=URL.createObjectURL(new Blob([code],{type:'text/plain'})),x=document.createElement('a');x.href=u;x.download='pcm-game-save-'+new Date().toISOString().slice(0,10)+'.txt';document.body.appendChild(x);x.click();x.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)}});return}
 if(a==='imp'){modal('นำเข้าเซฟ','<p>วางรหัสเซฟ หรือเลือกไฟล์ที่ดาวน์โหลดไว้ · เซฟในเครื่องนี้จะถูกแทนที่</p><textarea class="gs-ta" placeholder="PCM1:…"></textarea><div class="gs-mb"><label class="gs-file">เลือกไฟล์<input type="file" accept=".txt,text/plain" hidden></label><button data-m="go" class="dng">นำเข้า</button></div><p class="gs-err"></p>',m=>{
   const ta=m.querySelector('textarea'),er=m.querySelector('.gs-err');
   m.querySelector('input[type=file]').onchange=e=>{const f=e.target.files[0];if(f)f.text().then(t=>ta.value=t.trim())};
   m.querySelector('[data-m=go]').onclick=()=>{try{const c=ta.value.trim();if(!c.startsWith('PCM1:'))throw 0;const o=JSON.parse(decodeURIComponent(escape(atob(c.slice(5)))));if(!o||typeof o!=='object')throw 0;
    if(!confirm('แทนที่เซฟในเครื่องนี้ด้วยเซฟที่นำเข้า?'))return;localStorage.clear();Object.keys(o).forEach(k=>localStorage.setItem(k,o[k]));location.reload()}catch(e){er.textContent='รหัสไม่ถูกต้อง ตรวจว่าคัดลอกมาครบตั้งแต่ PCM1:'}}});return}
 if(a==='rst'){modal('ลบเซฟทั้งหมด','<p>ความคืบหน้าทุกโหมด การ์ด และการตั้งค่าจะหายถาวร แนะนำให้สำรองเซฟก่อน</p><p>พิมพ์ <b>RESET</b> เพื่อยืนยัน</p><input class="gs-in" type="text" aria-label="พิมพ์ RESET"><div class="gs-mb"><button data-m="go" class="dng">ลบทั้งหมด</button></div>',m=>{
   m.querySelector('[data-m=go]').onclick=()=>{if(m.querySelector('input').value.trim().toUpperCase()!=='RESET')return;localStorage.clear();location.reload()}});return}}
function modal(t,h,fn){const m=document.createElement('div');m.className='gs-mo';m.innerHTML=`<div class="gs-mi" role="dialog" aria-label="${esc(t)}"><div class="gs-mh"><b>${esc(t)}</b><button aria-label="ปิด" data-m="x">✕</button></div>${h}</div>`;el.appendChild(m);
 m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-m=x]'))m.remove()});fn&&fn(m);const f=m.querySelector('textarea,input');f&&f.focus()}

/* the online account: a row of its own while the service is switched on (online/account.js), asked each time the settings are opened */
const ONL={type:'act',en:'ONLINE ACCOUNT',th:'บัญชีผู้เล่น',d:'เข้าสู่ระบบ สำรองเซฟออนไลน์ และเล่นต่อจากอีกเครื่อง',act:'online'};
function online(){const R=CATS.find(x=>x.k==='acct').rows,i=R.indexOf(ONL);let on=false;try{const s=PCM_ONLINE.state().st;on=s!=='closed'&&s!=='loading'}catch(e){}if(on&&i<0)R.unshift(ONL);else if(!on&&i>=0)R.splice(i,1)}
function open(c){if(el){close()}online();
 el=document.createElement('div');el.id='g49set';el.setAttribute('role','dialog');el.setAttribute('aria-label','ตั้งค่า');
 el.innerHTML=`<div class="gs-hd"><button class="gs-bk" data-act="close">‹ BACK</button><b>SETTINGS</b><span class="gs-ver">PCM GAME · ${esc(G('PATCH_V')||'')}</span><i class="gs-ok">✓ บันทึกแล้ว</i></div>
 <nav class="gs-cats" role="tablist"></nav><main class="gs-mid"><div class="gs-crumb"></div><div class="gs-rows"></div></main><aside class="gs-det"></aside>
 <div class="gs-ft"><span><kbd>Esc</kbd> กลับ</span><span><kbd>↑↓</kbd> เลือก</span><span><kbd>←→</kbd> เปลี่ยนค่า</span><span><kbd>R</kbd> รีเซ็ตหมวดนี้</span></div>`;
 document.body.appendChild(el);document.documentElement.classList.add('gs-lock');
 cat=Math.max(0,CATS.findIndex(x=>x.k===c));sel=firstSel();draw();
 el.addEventListener('click',e=>{const t=e.target;
  const cb=t.closest('.gs-c');if(cb){cat=+cb.dataset.c;sel=firstSel();draw();el.querySelector('.gs-rows').scrollTop=0;return}
  const ab=t.closest('[data-act]');if(ab){act(ab.dataset.act);return}
  const row=t.closest('.gs-r');if(!row)return;const i=+row.dataset.i;pick(i);
  const b=t.closest('[data-d]');if(b)step(i,+b.dataset.d)});
 el.addEventListener('input',e=>{const t=e.target,row=t.closest('.gs-r');if(!row)return;const r=rowsOf()[+row.dataset.i];
  if(t.type==='range'){r.set(+t.value);t.style.setProperty('--p',(t.value-r.min)/(r.max-r.min)*100+'%');t.nextElementSibling.textContent=t.value;tick();drawDetail()}
  else if(t.classList.contains('gs-in')&&r.type==='txt'){r.set(t.value);tick()}});
 document.addEventListener('keydown',onKey,true);el.tabIndex=-1;el.focus()}
function onKey(e){if(!el)return;if(e.key==='Escape'){e.stopPropagation();e.preventDefault();const m=el.querySelector('.gs-mo');m?m.remove():close();return}if(e.target.matches&&e.target.matches('input[type=text],textarea'))return;const R=rowsOf();
  if(e.key==='Escape'){e.stopPropagation();const m=el.querySelector('.gs-mo');m?m.remove():close();return}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();let i=sel,d=e.key==='ArrowDown'?1:-1;do{i+=d}while(R[i]&&(R[i].sub||R[i].type==='now'));if(R[i]){pick(i);const x=el.querySelector(`.gs-r[data-i="${i}"]`);x&&x.scrollIntoView({block:'nearest'})}}
  else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(sel,e.key==='ArrowRight'?1:-1)}
  else if(e.key==='Enter'){const r=R[sel];if(r&&r.act)act(r.act);else step(sel,1)}
  else if(e.key==='r'||e.key==='R')act('reset');
  else if(e.key==='Tab'&&e.shiftKey===false&&e.target.closest('.gs-cats')){}
  else if(e.key==='PageDown'||e.key===']'){cat=(cat+1)%CATS.length;sel=firstSel();draw()}else if(e.key==='PageUp'||e.key==='['){cat=(cat-1+CATS.length)%CATS.length;sel=firstSel();draw()}}
function close(){if(!el)return;document.removeEventListener('keydown',onKey,true);el.remove();el=null;document.documentElement.classList.remove('gs-lock')}
window.G49S={open,close};

/* ---------- entry points: ⚙️ on main menu, old ⚙️ ตัวเลือก, ☰ sheet ---------- */
function hook(){
 const g=document.getElementById('gear');if(g&&!g._gs){g._gs=1;g.onclick=e=>{e.preventDefault();e.stopPropagation();open()};g.textContent='⚙️ ตั้งค่า';g.dataset.lb='⚙️ ตั้งค่า';g.setAttribute('aria-label','ตั้งค่า')}
 const top=document.querySelector('#g49home .hm-top');if(top&&!top.querySelector('.hm-set')){const b=document.createElement('button');b.className='hm-set';b.type='button';b.setAttribute('aria-label','ตั้งค่า');b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 13.5a7.5 7.5 0 0 0 0-3l2-1.6-2-3.4-2.4 1a7.6 7.6 0 0 0-2.6-1.5L14 2.5h-4l-.4 2.5A7.6 7.6 0 0 0 7 6.5l-2.4-1-2 3.4 2 1.6a7.5 7.5 0 0 0 0 3l-2 1.6 2 3.4 2.4-1a7.6 7.6 0 0 0 2.6 1.5l.4 2.5h4l.4-2.5a7.6 7.6 0 0 0 2.6-1.5l2.4 1 2-3.4z"/></svg>';b.onclick=e=>{e.stopPropagation();open()};top.appendChild(b)}}
new MutationObserver(()=>hook()).observe(document.documentElement,{childList:true,subtree:true});hook();

/* ---------- styles ---------- */
const st=document.createElement('style');st.textContent=`
html{--g49a:#f2a93b}
html.g-black #g49home,html.g-black .nh,html.g-black #arena{background:#000!important}
html.g-grain #g49home::after,html.g-grain .nh::after{content:"";position:fixed;inset:0;pointer-events:none;opacity:.08;z-index:1;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
#g49home .hm-img,.nh .nh-img{filter:brightness(var(--g49img,1))}
html.g-foil-off .fo-holo,html.g-foil-off .fo-glare{display:none!important}
html.g-foil-soft .fo-holo{opacity:.12!important}html.g-foil-soft .fo-glare{opacity:.4}
html.g-bold body :where(p,span,small,li,dd,dt,label,div){font-weight:600}
html.g-font body,html.g-font button,html.g-font input,html.g-font select,html.g-font textarea{font-family:var(--g49f),"Kanit",system-ui,sans-serif}
html.g-lefty #dvFab{left:auto!important;right:0!important;border-radius:12px 0 0 12px!important}
html.g-no50 #genRow [data-g="50"],html.g-nobeta .tabs [data-c="β"]{display:none!important}
.hm-top{gap:8px}.hm-top .hm-st{margin-left:auto}
.hm-set{width:38px;height:38px;flex:none;display:grid;place-items:center;border-radius:10px;border:1px solid #ffffff2e;background:#ffffff0f;color:#e8ecef;cursor:pointer;padding:0}
.hm-set:hover{color:var(--g49a);border-color:var(--g49a)}.hm-set:focus-visible{outline:2px solid var(--g49a);outline-offset:2px}
html.gs-lock,html.gs-lock body{overflow:hidden}
#g49set{position:fixed;inset:0;z-index:2147483100;display:grid;grid-template-columns:240px minmax(0,1fr) 320px;grid-template-rows:auto 1fr auto;grid-template-areas:"hd hd hd" "cats mid det" "ft ft ft";
 background:linear-gradient(90deg,#07090cf7 0 240px,#0b0e12f0 240px),#0b0e12;color:#e8ecef;font:15px/1.4 "Kanit",system-ui,sans-serif;outline:none}
#g49set button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
#g49set .gs-hd{grid-area:hd;display:flex;align-items:center;gap:18px;padding:calc(14px + env(safe-area-inset-top)) 28px 14px;border-bottom:1px solid #ffffff14}
#g49set .gs-hd>b{font:700 28px/1 "Oswald",sans-serif;letter-spacing:.08em}
#g49set .gs-bk{background:none;border:1px solid #ffffff33;border-radius:4px;padding:7px 12px;font:600 13px "Oswald",sans-serif;letter-spacing:.1em}
#g49set .gs-bk:hover{border-color:var(--g49a);color:var(--g49a)}
#g49set .gs-ver{margin-left:auto;font:500 12px "Oswald",sans-serif;letter-spacing:.14em;color:#8a95a1}
#g49set .gs-ok{position:absolute;right:28px;top:calc(56px + env(safe-area-inset-top));font-style:normal;font-size:12px;color:var(--g49a);opacity:0;transition:opacity .2s}#g49set .gs-ok.on{opacity:1}
#g49set .gs-cats{grid-area:cats;display:flex;flex-direction:column;padding:18px 0;overflow-y:auto}
#g49set .gs-c{position:relative;text-align:left;background:none;border:0;padding:12px 26px;font:600 17px/1.1 "Oswald",sans-serif;letter-spacing:.1em;color:#8a95a1}
#g49set .gs-c small{display:block;font:400 12px "Kanit",sans-serif;letter-spacing:0;margin-top:3px;opacity:.75}
#g49set .gs-c:hover{color:#e8ecef;background:#ffffff08}
#g49set .gs-c.on{color:#fff;background:linear-gradient(90deg,color-mix(in srgb,var(--g49a) 22%,transparent),transparent)}
#g49set .gs-c.on::before{content:"";position:absolute;left:0;top:8px;bottom:8px;width:4px;background:var(--g49a)}
#g49set .gs-mid{grid-area:mid;max-width:none;width:auto;margin:0;box-sizing:border-box;display:flex;flex-direction:column;min-height:0;padding:18px 28px 0}
#g49set .gs-crumb{font:500 12px "Oswald",sans-serif;letter-spacing:.18em;color:#8a95a1;margin-bottom:10px}
#g49set .gs-rows{flex:1;overflow-y:auto;padding-bottom:24px;scrollbar-width:thin}
#g49set .gs-sub{font:600 11px "Oswald",sans-serif;letter-spacing:.22em;color:#6b7682;padding:18px 0 6px;border-bottom:1px solid #ffffff12;margin-bottom:4px}
#g49set .gs-r{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:54px;padding:6px 12px;border:0;border-left:3px solid transparent;background:none;text-align:left;box-sizing:border-box}
#g49set .gs-r:hover{background:#ffffff08}
#g49set .gs-r.on{background:linear-gradient(90deg,color-mix(in srgb,var(--g49a) 16%,transparent),#ffffff05);border-left-color:var(--g49a)}
#g49set .gs-l{min-width:0}#g49set .gs-l b{display:block;font-weight:500;font-size:15px}
#g49set .gs-l small{display:block;font:500 10.5px "Oswald",sans-serif;letter-spacing:.16em;color:#7d8894;margin-top:2px}
#g49set .gs-v{display:flex;align-items:center;gap:2px;flex:none}
#g49set .gs-ar{width:34px;height:40px;border:0;background:none;color:#8a95a1;font-size:12px;border-radius:4px}
#g49set .gs-ar:hover,#g49set .gs-r.on .gs-ar{color:var(--g49a)}
#g49set .gs-val{min-width:150px;max-width:210px;height:40px;border:0;background:#ffffff0a;border-radius:3px;padding:0 10px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#g49set .gs-sw{width:14px;height:14px;border-radius:3px;flex:none}
#g49set .gs-bar{display:flex;align-items:center;gap:10px;min-width:180px}
#g49set .gs-bar em{font-style:normal;font-weight:600;width:30px;text-align:right;font-variant-numeric:tabular-nums}
#g49set input[type=range]{-webkit-appearance:none;appearance:none;flex:1;height:34px;background:transparent;margin:0;cursor:pointer}
#g49set input[type=range]::-webkit-slider-runnable-track{height:8px;background:repeating-linear-gradient(90deg,transparent 0 calc(10% - 2px),#0b0e12 calc(10% - 2px) 10%),linear-gradient(90deg,var(--g49a) var(--p),#3a434d var(--p))}
#g49set input[type=range]::-moz-range-track{height:8px;background:#3a434d}#g49set input[type=range]::-moz-range-progress{height:8px;background:var(--g49a)}
#g49set input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:6px;height:20px;background:#fff;margin-top:-6px;border:0}
#g49set input[type=range]::-moz-range-thumb{width:6px;height:20px;background:#fff;border:0;border-radius:0}
#g49set .gs-in{height:40px;width:210px;border:1px solid #ffffff26;background:#ffffff0a;color:#fff;border-radius:3px;padding:0 10px;font:inherit}
#g49set .gs-in:focus{outline:none;border-color:var(--g49a)}
#g49set .gs-go{color:#8a95a1;font-size:22px;padding-right:8px}#g49set .gs-info{color:#c3ccd5;font-weight:600;padding-right:10px}
#g49set .gs-act.dng .gs-l b{color:#f87171}
#g49set .gs-now{display:flex;align-items:center;gap:14px;width:100%;margin:2px 0 6px;padding:12px;border:0;border-radius:12px;background:linear-gradient(135deg,#ff6bf026,#7b5cff26),#16191e;text-align:left}
#g49set .gs-now .gs-art{width:54px;height:54px;border-radius:10px;flex:none;background:linear-gradient(135deg,#ff6bf0,#7b5cff)}
#g49set .gs-now span{flex:1;min-width:0}#g49set .gs-now b{display:block;font-size:16px}#g49set .gs-now small{color:#a6aeb7;font-size:12.5px}
#g49set .gs-now em{font-style:normal;font-size:12.5px;color:var(--g49a);white-space:nowrap}
#g49set .gs-rs{margin:22px 0 0;background:none;border:1px solid #ffffff26;border-radius:4px;padding:10px 14px;font-size:13px;color:#a6aeb7}
#g49set .gs-rs:hover{border-color:var(--g49a);color:var(--g49a)}
#g49set .gs-det{grid-area:det;padding:26px 28px;border-left:1px solid #ffffff12;background:#ffffff05;overflow-y:auto}
#g49set .gs-det h3{margin:0 0 14px;font:700 20px/1.1 "Oswald",sans-serif;letter-spacing:.08em;color:var(--g49a)}
#g49set .gs-det p{margin:0 0 10px;color:#c3ccd5;font-size:14px;line-height:1.6}
#g49set .gs-det .gs-df{color:#7d8894;font-size:12.5px}
#g49set .gs-pv{height:120px;border-radius:4px;margin:0 0 16px;border:1px solid #ffffff1a}
#g49set .gs-pvt{display:grid;place-items:center;font-size:34px;font-weight:600;background:#ffffff08}
#g49set .gs-ft{grid-area:ft;display:flex;gap:26px;padding:12px 28px calc(12px + env(safe-area-inset-bottom));border-top:1px solid #ffffff14;font-size:12.5px;color:#8a95a1}
#g49set kbd{font:600 11px "Oswald",sans-serif;border:1px solid #ffffff40;border-radius:3px;padding:1px 6px;margin-right:6px;color:#e8ecef}
#g49set .gs-tip{margin:0 0 6px 15px;padding:6px 10px;font-size:12.5px;line-height:1.5;color:#a6aeb7;border-left:1px solid #ffffff1a}
#g49set :focus-visible{outline:2px solid var(--g49a);outline-offset:-2px}
#g49set .gs-mo{position:absolute;inset:0;background:#000b;display:grid;place-items:center;padding:16px;z-index:2}
#g49set .gs-mi{width:min(520px,100%);background:#12161b;border:1px solid #ffffff1f;border-radius:6px;padding:18px}
#g49set .gs-mh{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}#g49set .gs-mh b{font:700 18px "Oswald","Kanit",sans-serif;letter-spacing:.06em}
#g49set .gs-mh button{background:none;border:0;width:36px;height:36px}
#g49set .gs-mi p{color:#c3ccd5;font-size:14px;line-height:1.6;margin:0 0 10px}
#g49set .gs-ta{width:100%;height:120px;box-sizing:border-box;background:#0b0e12;color:#c3ccd5;border:1px solid #ffffff26;border-radius:4px;padding:8px;font:12px/1.4 ui-monospace,monospace;resize:vertical}
#g49set .gs-mi .gs-in{width:100%;box-sizing:border-box;margin-bottom:10px}
#g49set .gs-mb{display:flex;gap:10px;margin-top:10px;flex-wrap:wrap}
#g49set .gs-mb button,#g49set .gs-file{flex:1;min-height:42px;border:1px solid #ffffff33;background:#ffffff0d;border-radius:4px;font-weight:600;display:grid;place-items:center;cursor:pointer}
#g49set .gs-mb .dng{border-color:#f8717199;color:#fca5a5}#g49set .gs-err{color:#fca5a5!important;min-height:1em}
@media (max-width:899px){
 #g49set{grid-template-columns:1fr;grid-template-rows:auto auto 1fr;grid-template-areas:"hd" "cats" "mid";background:#0b0e12}
 #g49set .gs-hd{padding:calc(10px + env(safe-area-inset-top)) 14px 10px;gap:12px}#g49set .gs-hd>b{font-size:22px}#g49set .gs-ver{display:none}
 #g49set .gs-ok{right:14px;top:calc(18px + env(safe-area-inset-top))}
 #g49set .gs-cats{flex-direction:row;padding:0 6px;overflow-x:auto;scrollbar-width:none;border-bottom:1px solid #ffffff14}#g49set .gs-cats::-webkit-scrollbar{display:none}
 #g49set .gs-c{flex:none;padding:12px 14px 10px;font-size:15px;white-space:nowrap}#g49set .gs-c small{display:none}
 #g49set .gs-c.on{background:none}#g49set .gs-c.on::before{left:10px;right:10px;top:auto;bottom:0;width:auto;height:3px}
 #g49set .gs-mid{padding:10px 10px 0}#g49set .gs-crumb{display:none}
 #g49set .gs-rows{padding-bottom:calc(28px + env(safe-area-inset-bottom))}
 #g49set .gs-r{flex-wrap:wrap;padding:8px 8px;min-height:56px}
 #g49set .gs-val{min-width:96px;max-width:150px}#g49set .gs-bar{min-width:0;width:150px}
 #g49set .gs-in{width:150px}
 #g49set .gs-sld .gs-v{width:100%}#g49set .gs-sld .gs-bar{flex:1;width:auto}
 #g49set .gs-det,#g49set .gs-ft{display:none}
 #g49set .gs-rs{width:100%}}
@media (max-width:420px){#g49set .gs-r{gap:6px}#g49set .gs-l b{font-size:14px}#g49set .gs-val{min-width:84px;max-width:128px}#g49set .gs-bar{width:128px}#g49set .gs-ar{width:30px}}
`;document.head.appendChild(st);
})();
