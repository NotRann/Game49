from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page();pg.set_default_timeout(900000)
    pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9')");pg.goto('http://localhost:8798/index.html?v=jd');pg.wait_for_selector('#pcmHQ.ui',timeout=60000);pg.evaluate("document.querySelector('.hq-n[data-k=arsenal]').click()");pg.wait_for_function("window.PCM.arsenal&&PCM.arsenal._state().gl&&PCM.arsenal._state().gl.tris>400",timeout=90000);pg.click('.fp-go');pg.wait_for_timeout(900)
    R=pg.evaluate("""()=>{const F=PCM.arsenal._fp(),o={};for(const w of OPX_DATA.WP){if(w[2]==='me')continue;const id=w[2]+'|'+w[0];F.set(0,GSM.fire(id,{}));F.show(0);const k=F.jam.kinds();if(Object.keys(k).length)o[id]=Object.entries(k).map(([a,b])=>a+'='+b).join(' ')+' '+(+F.jam.odds(0).toFixed(2))}return o}""");b.close()
G={}
for k,v in R.items():G.setdefault(v,[]).append(k)
body=',\n'.join(json.dumps(v)+':'+json.dumps('/'.join(k),ensure_ascii=False) for v,k in sorted(G.items(),key=lambda x:-len(x[1])))
open('jam_data.js','w').write('''/* jam_data.js — which faults every gun can have in REALISM, their share and the gun's own factor. Written by arsenal/tools/jam_data.py from arsenal/src/jam.js, do not edit the table by hand.
   stove case caught · feed round jammed · dud dead round · seat magazine not home · batt bolt not closed · belt belt crooked · lift shell on the lifter · trig launcher trigger
   The match option is off unless the player turns it on: nothing changes in an ordinary match. */
(function(){const T={
'''+body+'''};
const K={},P=s=>{const q=s.split(' '),f=+q.pop(),o={};for(const x of q){const[a,b]=x.split('=');o[a]=+b}return{o,f}};for(const v in T){const p=P(v);for(const id of T[v].split('/'))K[id]=p}
const RATE=[0,1/900,1/160],NAME={stove:'ปลอกคาช่องคัด',feed:'กระสุนขัดลำ',dud:'กระสุนด้าน',seat:'แม็กเข้าไม่สุด',batt:'ลูกเลื่อนปิดไม่สนิท',belt:'สายกระสุนขัด',lift:'ลูกค้างบนแผ่นป้อน',trig:'ชุดลั่นไกไม่ทำงาน'},TIME={stove:1.1,feed:2.4,dud:1.1,seat:1.6,batt:.8,belt:2.9,lift:1.2,trig:1};
window.JAM={NAME,TIME,RATE,of:k=>K[k]||null,before:k=>k==='dud'||k==='trig',lost:k=>k==='dud'||k==='feed'?1:0,
 /* once per shot. n = shots since the last fault, sus = sustained fire */
 roll(key,level,sus,n,left,rnd){const r=RATE[level]||0,g=K[key];if(!r||!g||n<30)return'';rnd=rnd||Math.random;const h=Math.max(0,sus||0)/14;if(rnd()>=Math.min(.05,r*g.f*(1+Math.min(2.2,h*h))))return'';let t=0,x;for(const k in g.o)t+=g.o[k];x=rnd()*t;for(const k in g.o)if((x-=g.o[k])<0)return this.before(k)||left>0?k:'';return''}}})();
/* one rule book for both match engines. H: gun(a), rlMul(a), level(), snd(name,vol,a), say(text). A fault sits on the gun (g.jam); putting it right takes the reload button and time (a.jc), and is given up when the gun is changed */
window.JAM.engine=H=>{const J=window.JAM,put=(a,g,k)=>{g.jam=k;g.jn=0;a.bq=0;a.jc=0;a.cd=Math.max(a.cd||0,.2);H.snd('click',.9,a);if(a.isP)H.say('ปืนขัดข้อง: '+J.NAME[k]+(k==='dud'&&rev(g)?' · เหนี่ยวไกอีกครั้ง':' · กดบรรจุเพื่อแก้'))},rev=g=>g.s.keep&&g.s.c==='hg';
 const E={/* true = this pull of the trigger does nothing */
  stop(a){const g=H.gun(a);if(!g||g.melee)return false;if(g.jam){if(g.jam==='dud'&&rev(g)){g.jam='';g.mag=Math.max(0,g.mag-1);if(g.mag>0)return false}else{a.bq=0;if(!(a.jc>0)){a.cd=.3;H.snd('click',.7,a)}return true}}
   const l=H.level();if(!l||g.mag<=0)return false;g.jn=(g.jn==null?99:g.jn)+1;const k=J.roll(g.s.k,l,a.sus,g.jn,g.mag-1,H.rnd);if(!k)return false;if(J.before(k)){put(a,g,k);return true}g.jq=k;return false},
  shot(a){const g=H.gun(a);if(g&&g.jq){const k=g.jq;g.jq='';put(a,g,k)}},
  start(a){const g=H.gun(a);if(!g||!g.jam)return false;if(a.jc>0||a.sw>0||a.use||a.dead)return true;if(g.jam==='dud'&&rev(g))return true;a.jc=J.TIME[g.jam]*H.rlMul(a);a.jg=g;H.snd('rlout',.7,a);return true},
  tick(a,dt){const g=H.gun(a);if(!g||g.melee||!g.jam){a.jc=0;return}if(a.jc>0&&a.jg!==g)a.jc=0;if(a.sw>0||a.use||a.dead){a.jc=0;return}if(a.jc>0){a.jc-=dt;if(a.jc<=0){a.jc=0;g.mag=Math.max(0,g.mag-J.lost(g.jam));g.jam='';a.jb=0;H.snd('bolt',.85,a);if(a.isP)H.say('แก้แล้ว ยิงต่อได้')}}else if(!a.isP){a.jb=(a.jb||.5)-dt;if(a.jb<=0){a.jb=0;if(g.jam==='dud'&&rev(g)){g.jam='';g.mag=Math.max(0,g.mag-1)}else E.start(a)}}}};return E};
''')
print(len(R),len(G))
