"""DOSSIER: the archive. Every person, paper and picture is still reachable under the condition it always had; what is sealed stays sealed, in lists, in the search and in the page itself; back goes up one page; new knowledge is logged once, with its day.
Emulated Chromium. dossier_test.py [http://localhost:8797]"""
import sys,json
from playwright.sync_api import sync_playwright
U=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else str(x)[:900],flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def go(w=1280,h=800,ls=None,enter=True,**k):
        c=b.new_context(viewport={'width':w,'height':h},**k);pg=c.new_page();pg.set_default_timeout(90000);pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:300]))
        pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9');"+''.join(f"if(localStorage.getItem({json.dumps(a)})==null)localStorage.setItem({json.dumps(a)},{json.dumps(v)});" for a,v in (ls or {}).items()))
        pg.goto(U+'/index.html');pg.wait_for_selector('#pcmHQ.ui');pg.wait_for_function("()=>window.G49_BETA&&G49_BETA().length>50")
        if enter: pg.evaluate("document.querySelector('.hq-n[data-k=operators]').click()");pg.wait_for_timeout(900)
        return pg
    st="ARC.state()"
    # ---- a new player
    pg=go();ev=pg.evaluate
    ck('the main menu leads to the archive; its first page, no folder made yet',ev("ARC.state().s")=='home' and ev("!document.querySelector('#stage .dz')&&document.querySelectorAll('.h-dr').length")==6)
    T="(()=>{const o={};for(const b of document.querySelectorAll('.tabs button[data-c]'))if(!b.hidden)o[b.dataset.c]=ALLP().filter(p=>inCat(p,b.dataset.c)).map(p=>p.name);return o})()"
    r=ev("()=>{const o="+T+",bad=[];for(const c in o){const A=ARCD.all().R.filter(r=>r.cat===c).map(r=>r.name);if(A.join()!==o[c].join())bad.push(c)}return[bad,Object.values(o).flat().length,ARCD.all().R.length]}")
    ck('everybody of the older page has a file, in the same category and order',not r[0] and r[1]==r[2]==201,r)
    # every folder: the papers listed are the papers made, with the same locks
    r=ev("""async()=>{const out=[],F=ARCD.all().R.map(r=>r.name);let papers=0,seal=0;for(const nm of F){ARC.go('file',{n:nm,k:'id'});const el=document.querySelector('#stage .dz'),r=ARCD.rec(nm);if(!el||!el.classList.contains('af9')){out.push([nm,'no folder']);continue}
      const B=[...el.querySelectorAll('.dz-tabs button')],made=B.map(b=>b.dataset.k).sort().join(),D=ARCD.docs(r).map(d=>d.k).sort().join();if(made!==D)out.push([nm,made,D]);if(/case|net|psy|tray/.test(made)||el.querySelector('.dz2-tray,.dz2-obs,.dz2-links,.dz2-board'))out.push([nm,'a paper that was taken out']);
      papers+=B.length;const bars=[...el.querySelectorAll('.dz2-bar.need')],l=ARCD.lines(r);seal+=bars.length;if(bars.length!==l.all-l.open)out.push([nm,'sealed lines',bars.length,l]);
      if(r.beta){if(made!=='id,kit'&&made!=='forms,id,kit')out.push([nm,'BETA',made]);if(el.querySelector('.dz-dial svg,.dz-dialS svg,.dzx-ev,.dz-grade,.dz-memo'))out.push([nm,'BETA shows figures'])}else{const H=el.outerHTML,T=DZ.paras(r.p).join(' ');if(bars.some(b=>b.textContent||Object.values(b.dataset).some(v=>/[\\u0e00-\\u0e7f]/.test(v))))out.push([nm,'text under a seal'])}if(!el.querySelector('.af-ph img').getAttribute('src').includes(r.img.split('?')[0]))out.push([nm,'picture']);
      }
      return[out.slice(0,6),papers,seal,F.length]}""")
    ck(f'all {r[3]} folders open: {r[1]} papers as listed, {r[2]} sealed lines, none with its text in the page; no case, associates or observer paper; BETA without figures; every photograph there',not r[0] and r[2]>100,r)
    ev("history.go(-(ARC.state().depth));0");pg.wait_for_timeout(900)
    # nobody who was not found: not in the index, not in the search, not in a list
    H="(()=>{const L=new Set(ALLP().map(p=>p.name));return RGP.filter(p=>!L.has(p.name)).map(p=>p.name)})()"
    r=ev("()=>{const H="+H+";const J=JSON.stringify([ARCD.all().R.map(r=>[r.name,r.forms.map(f=>f.name)]),ARCD.pairs().map(o=>[o.a.name,o.b.name]),ARCD.photos().map(x=>x.t)]);return[H.length,H.filter(n=>J.includes(JSON.stringify(n))),H.filter(n=>{const s=ARCD.search(n);return s&&(s.ppl.some(r=>r.name===n))})]}")
    ck(f'{r[0]} people and variants not found yet appear nowhere, in no list and no search',r[0]>30 and not r[1] and not r[2],r)
    r=ev("()=>{ARC.go('find',{q:'#59'});const a=document.querySelector('.a-body').innerText;ARC.go('find',{q:'ชีวประวัติ ยังไม่ครบ'});const b=[...document.querySelectorAll('.a-doc')];return[a,b.length,b.filter(x=>x.classList.contains('pt')).length,b.filter(x=>x.innerText.length>190).length]}")
    ck('search: a hidden person is not hinted at; papers that are not complete show how far they are, no text',('ไม่พบ' in r[0]) and r[1]>0 and r[2]>0 and r[3]==0,r)
    r=ev("()=>{const q=x=>{const s=ARCD.search(x);return[s.ppl.length,s.pr.length,s.un.length,s.dc.length]};return{name:q('ศิวัจน์'),call:q('switchboard'),no:q('049-729'),unit:q('alpha'),doc:q('049-729/EVAL'),kind:q('switchboard biography'),pair:q('SYN-004'),none:q('zzzz')}}")
    ck('search finds by name, callsign, number, unit, paper, kind with name, pair',r['name'][0]>=1 and r['call'][0]==1 and r['no'][0]==1 and r['unit'][2]==1 and r['doc'][3]==1 and r['kind'][3]==1 and r['pair'][1]==1 and r['none']==[0,0,0,0],r)
    r=ev("()=>{const o=ARCD.units().map(u=>{ARC.go('unitf',{w:u.w});const e=document.querySelector('#dza .u-b');return [u.w,!!e&&e.querySelectorAll('.u-p p').length,e?e.querySelector('.u-s>b').textContent.length:0,e?[...e.querySelectorAll('.u-s li em')].reduce((a,x)=>a+ +x.textContent,0):0,u.L.length]});const s=ARCD.search('ซุ่มดัก').un.map(u=>u.w);ARC.go('home');return [o,s]}")
    ck('every unit has a background and a specialty, and its roles add up to its people; a unit is found by its specialty',len(r[0])>=12 and all(x[1]>=1 and x[2]>3 and (x[4]==1 or x[3]==x[4]) for x in r[0]) and r[1]==['Bravo'],r)
    # pairs
    r=ev("()=>{const P=ARCD.pairs(),has=(k,a,b)=>P.some(o=>o.k===k&&(o.a.name===a&&o.b.name===b||o.a.name===b&&o.b.name===a));const miss=[];for(const[k,m]of[['SYN',V27.SYN],['RIV',V27.RIV]])for(const[a,b]of Object.entries(m))if(ARCD.rec(a)&&ARCD.rec(b)&&!has(k,a,b))miss.push([k,a,b]);BR_TEAM.forEach(t=>t.mem.length===2&&ARCD.rec(t.mem[0])&&ARCD.rec(t.mem[1])&&!has('SYN',...t.mem)&&miss.push(t.n));BR_RIV.forEach(q=>ARCD.rec(q[0])&&ARCD.rec(q[1])&&!has('RIV',q[0],q[1])&&miss.push(q.slice(0,2)));return[miss.slice(0,5),P.length,P.filter(o=>o.beta).length]}")
    ck(f'SYN-RIV: {r[1]} pairs, all of the registers, {r[2]} of them BETA',not r[0] and r[1]>150,r)
    r=ev("()=>{const o=ARCD.pairs().find(o=>o.beta),q=ARCD.pairs().find(o=>!o.beta&&o.reg);ARC.go('pairf',{id:o.id});const a=[!!document.querySelector('.p-c'),document.querySelectorAll('.p-2 .s').length];ARC.go('pairf',{id:q.id});return[a,!!document.querySelector('.p-c'),document.querySelectorAll('.p-d .a-doc').length]}")
    ck('a BETA pair shows no figures; another pair shows both, their difference and their papers',r==[[False,2],True,4],r)
    ck('no page errors',not pg.er,pg.er[:3])
    # ---- moving about
    ev("ARC.home();0");pg.wait_for_timeout(900);pg.click('.h-dr[data-go=per]');pg.wait_for_timeout(300);pg.click('.a-c[data-s=gen][data-v="49"]');pg.wait_for_timeout(200);pg.click('.a-c[data-v="จ"]');pg.wait_for_timeout(300);ev("scrollTo(0,620)");pg.wait_for_timeout(200);nm=ev("document.querySelectorAll('.a-f')[16].dataset.p");ev("document.querySelectorAll('.a-f')[16].click()");pg.wait_for_timeout(900)
    a=ev(st);pg.click('.dz-tabs button[data-k=field]');pg.wait_for_timeout(400);k=ev(st)
    ck('drawer, category, folder, divider',a['s']=='file' and a['n']==nm and k['k']=='field' and ev("document.querySelector('.dz-p[data-on]').dataset.kind")=='field',[a,k])
    ev("document.querySelector('.af-ln [data-pr]').click()");pg.wait_for_timeout(400);s1=ev(st);ev("document.querySelector('.p-2 .s:last-child .a-go').click()");pg.wait_for_timeout(700);s2=ev(st)
    ev("document.querySelector('.af-ln [data-un]').click()");pg.wait_for_timeout(300);s3=ev(st)
    back=[]
    for i in range(5): pg.go_back();pg.wait_for_timeout(600);back.append(ev("ARC.state().s+'|'+(ARC.state().k||'')+'|'+Math.round(scrollY/100)+'|'+(ARC.state().n||'')"))
    ck('folder, pair, the other one, his unit; back takes the same way, to the same paper and the same place in the list',s1['s']=='pairf' and s2['s']=='file' and s3['s']=='unitf' and back[0].startswith('file|') and back[1].startswith('pairf') and back[2].startswith('file|field') and back[2].endswith(nm) and back[3].startswith('per||6') and back[4].startswith('home'),[s1,s2,s3,back])
    ck('and one more back is the main menu',(pg.go_back(),pg.wait_for_timeout(1200),ev("!!document.getElementById('pcmHQ')"))[2])
    ev("document.querySelector('.hq-n[data-k=operators]').click()");pg.wait_for_timeout(900);ck('opened again from the menu: the first page',ev("ARC.state().s")=='home')
    # keys, neighbours, pin, hide, compare, older views
    ev("ARC.go('file',{n:PEOPLE.filter(p=>p.cat==='ง')[2].name,k:'eval'})");pg.wait_for_timeout(700);d0=ev(st);pg.keyboard.press('ArrowRight');pg.wait_for_timeout(700);d1=ev(st)
    ck('arrow key: the next folder, at the same paper, without a further step',d1['n']!=d0['n'] and d1['k']=='eval' and d1['depth']==d0['depth'],[d0,d1])
    ev("document.querySelector('.dz-acts [data-a=fav]').click()");pg.wait_for_timeout(600);f=ev("[O.favs.length,ARC.state().k,document.querySelector('.dz-acts [data-a=fav]').textContent]")
    ev("document.querySelector('.dz-acts [data-a=cmp]').click()");pg.wait_for_timeout(400);c=ev("!document.getElementById('cmp').hidden");ev("document.getElementById('cmpClose').click()")
    ev("document.querySelector('.dz-acts [data-a=hide]').click()");pg.wait_for_timeout(700);h=ev("[O.hidden.length,ARC.state().s]");ev("ARC.go('per')");pg.wait_for_timeout(300);h2=ev("!!document.querySelector('[data-a=unhide]')");ev("document.querySelector('[data-a=unhide]').click()");pg.wait_for_timeout(300)
    ck('pin, compare, hide and show again still work',f[0]==1 and f[1]=='eval' and '★' in f[2] and c and h==[1,'file'] and h2 and ev("O.hidden.length")==0,[f,c,h,h2])
    r=[]
    for v in ('grid','list'):
        ev(f"document.querySelector('[data-s=view][data-v={v}]').click()");pg.wait_for_timeout(500);r.append(ev("document.querySelectorAll('#multi [data-i]').length"));ev("document.querySelector('#multi [data-i]').click()");pg.wait_for_timeout(700);r.append(ev("ARC.state().s+!!document.querySelector('#stage .dz')"));pg.go_back();pg.wait_for_timeout(600)
    ck('the older card view and score table are still there and open a folder',r[0]>10 and r[2]>10 and r[1]==r[3]=='filetrue',r);ev("document.querySelector('[data-s=view][data-v=single]').click()")
    ev("setCat('จ')");pg.wait_for_timeout(400);a=ev(st);ev("ARC.go('unit')");ev("setCat('ง')");pg.wait_for_timeout(400);a2=ev(st);ev("ARC.go('home');show(view[3].i)");pg.wait_for_timeout(600);a3=ev(st)
    ck('older doors: setCat() opens the drawer, show() the folder',a['s']==a2['s']=='per' and a['cat']=='จ' and a2['cat']=='ง' and a3['s']=='file',[a,a2,a3])
    pg.fill('.a-q input','ภารุจ') if ev("getComputedStyle(document.querySelector('.a-q')).display")!='none' else None;pg.wait_for_timeout(300);ck('typing searches at once',ev("ARC.state().s")=='find' and ev("document.querySelectorAll('.a-row').length")>=1,ev(st))
    ev("ARC.go('evi')");pg.wait_for_timeout(200);ev("document.querySelector('[data-ph]').click()");pg.wait_for_timeout(300);a=ev("document.querySelector('.e-lb b').textContent");pg.keyboard.press('ArrowRight');pg.wait_for_timeout(200);a2=ev("document.querySelector('.e-lb b').textContent");pg.go_back();pg.wait_for_timeout(500);ck('a photograph under the lamp; back closes it and stays',a!=a2 and ev("!document.querySelector('.e-lb')") and ev("ARC.state().s")=='evi',[a,a2,ev(st)])
    ck('no page errors on the way',not pg.er,pg.er[:3]);pg.close()
    # ---- saves from before, and what is new after that
    N='ศิวัจน์ วัฒนะศรีพงษ์';pg=go(ls={'dz2_paid':json.dumps({'intel|'+N+'|case':1,'bio|'+N+'|2':1}),'dz2_seals':json.dumps([N]),'brWins':json.dumps({N:3}),'kd1':'{"ch":2}'});ev=pg.evaluate;pg.wait_for_function("()=>ARCD.log()")
    r=ev("n=>{const r=ARCD.rec(n),l=ARCD.lines(r);return[l.open,l.all,l.left,ARCD.fresh().length,ARCD.log().base,localStorage.getItem('dz2_seals'),Object.keys(JSON.parse(localStorage.getItem('dz2_paid'))).length>=2,ARCD.events().map(e=>e.k+e.pages.length)]}",N)
    ck('a save from before is read as it is; what was known gets no date and is not called new',r[0]==1 and r[2]==1 and r[3]==0 and r[4]>=3 and json.loads(r[5])==[N] and r[6] and r[7]==['kd2'],r)
    r=ev("n=>{localStorage.setItem('brWins',JSON.stringify({[n]:6}));localStorage.setItem('kd1','{\"ch\":4}');ARCD.reset();ARCD.sync();const f=ARCD.fresh();ARCD.sync();return[f.map(e=>e.t),ARCD.fresh().length,f.every(e=>Math.abs(Date.now()-e.at)<9e4)]}",N)
    ck('two more lines and two more chapters: logged once, with the time, once only',sum('บรรทัด' in t for t in r[0])==2 and sum('บทที่' in t for t in r[0])==2 and r[1]==len(r[0]) and r[2],r)
    ev("ARC.home();ARC.draw()");pg.wait_for_timeout(300);a=ev("document.querySelector('.h-3 section').innerText");ev("n=>ARC.go('file',{n,k:'bio'})",N);pg.wait_for_timeout(700);b2=ev("[ARCD.fresh().filter(e=>e.r&&e.k==='bio').length,document.querySelectorAll('.dz-p[data-on] .dz2-rev').length]")
    ev("ARC.go('evt')");pg.wait_for_timeout(200);t1=ev("document.querySelector('.t-l').innerText");ev("document.querySelector('.t-e').click()");pg.wait_for_timeout(300);p0=ev(st);ev("document.querySelectorAll('.v-f .ix button')[3].click()");pg.wait_for_timeout(200);p1=ev("[ARC.state().pg,document.querySelector('.v-f h2').textContent,document.querySelectorAll('.v-f .ix button').length,ARCD.fresh().filter(e=>e.ev).length]");ev("document.querySelector('.v-f .ph').click()");pg.wait_for_timeout(200);im=ev("!!document.querySelector('.e-lb figure.w')");pg.keyboard.press('Escape');pg.go_back();pg.wait_for_timeout(600);s9=ev("ARC.state().s")
    ck('new things on the first page; read, they are no longer new',ev("n=>ARCD.rec(n).call",N) in a and b2==[0,3],[a,b2])
    ck('an event has pages, a picture and only the chapters that were played; its time is that of the story',p0['s']=='evtf' and p1[0]==3 and 'บทที่ 4' in p1[1] and p1[2]==4 and p1[3]==1 and im and s9=='evt' and 'คืนหลังวันเลือกตั้ง' in t1 and '256' not in t1,[p0,p1,im,s9,t1])
    ev("ARC.go('evt',{v:'me'})");pg.wait_for_timeout(200);a=ev("[document.querySelectorAll('.t-l time').length,document.querySelectorAll('.t-l .a-row').length,document.querySelector('.a-nt').innerText]");ck('the other sheet has the real days, and says how much was known before',a[0]==1 and a[1]==len(r[0]) and 'ไม่มีวันที่' in a[2],a)
    ck('a story that was not begun is nowhere',not ev("JSON.stringify([ARCD.events(),ARCD.scenes().map(x=>x.t),(ARCD.search('ด้ายสุดท้าย')||{}).ev])").count('ด้ายสุดท้าย'))
    # a picture under the lamp
    ev("n=>ARC.go('file',{n,k:'id'})",N);pg.wait_for_timeout(700);pg.click('.af-ph .dz-ph');pg.wait_for_timeout(700);b1=pg.locator('.e-lb .vw').bounding_box();x,y=b1['x']+b1['width']/2,b1['y']+b1['height']/2;z=lambda:ev("document.querySelector('.e-lb output').textContent")
    pg.mouse.dblclick(x,y);z1=z();pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move(x+50,y,steps=3);pg.mouse.up();tr=ev("document.querySelector('.e-lb img').style.transform");pg.keyboard.press('-');z2=z();pg.mouse.move(x,y);pg.mouse.wheel(0,-300);z3=z();pg.keyboard.press('Escape')
    ck('the photograph can be enlarged, moved, made smaller',z1=='250%' and 'translate(50px' in tr and z2=='167%' and z3=='200%' and not ev("!!document.querySelector('.e-lb')"),[z1,tr,z2,z3])
    # sheets of the biography; sound
    ev("ARC.turn('bio')");pg.wait_for_timeout(400);r=ev("()=>{const B=[...document.querySelectorAll('.af-pg button')],v=()=>['.dz2-memo','.dz-memo','.dz-vx'].map(s=>{const e=document.querySelector('.dz-p[data-on]>'+s);return !!(e&&e.getClientRects().length)});const a=v();B[1].click();return[B.length,a,v()]}");ck('the biography has sheets, one at a time',r[0]>=2 and r[1]==[True,False,False] and r[2]==[False,True,False],r)
    r=ev("()=>{const o=[A49.ok,DZ.snd('page')];localStorage.setItem('pcmDzSnd','0');o.push(DZ.snd('page'));localStorage.removeItem('pcmDzSnd');A49.set('sfx',false);o.push(DZ.snd('page'));A49.set('sfx',true);A49.set('sv',0);o.push(DZ.snd('page'));A49.set('sv',.5);return o}");ck('paper sounds: with the button sounds, silent when those, the volume or their own switch are off',r==[True,True,False,False,False],r)
    ck('no page errors with an old save',not pg.er,pg.er[:3]);pg.close()
    # ---- sizes, English, still
    for w,h,nm in ((1440,900,'desktop'),(1024,768,'tablet'),(844,390,'phone on its side'),(390,844,'phone')):
        t=min(w,h)<600;pg=go(w,h,ls={'kd1':'{"ch":4}','brWins':json.dumps({N:4})},**({'has_touch':True,'is_mobile':True} if t else {}));ev=pg.evaluate;o=[]
        ev("ARC.go('file',{n:PEOPLE[1].name,k:'eval'});0");pg.wait_for_timeout(700);ev('scrollTo(0,900)');pg.wait_for_timeout(300);k=ev("[document.querySelector('.a-bar'),document.querySelector('.dz-tabs')].map(e=>Math.round(e.getBoundingClientRect().top))");0 if k[0]==0 and 0<k[1]<150 else o.append(['the bar and the dividers stay in sight',k])
        for q in ("ARC.home()","ARC.go('per')","ARC.go('pair')","ARC.go('pairf',{id:ARCD.pairs()[1].id})","ARC.go('unit')","ARC.go('unitf',{w:'Alpha'})","ARC.go('evt')","ARC.go('evt',{v:'me'})","ARC.go('evtf',{k:'kd'})","ARC.go('doc')","ARC.go('doc',{k:'bio'})","ARC.go('evi')","ARC.go('find',{q:'alpha'})","ARC.go('file',{n:PEOPLE[1].name,k:'id'})","ARC.turn('bio')","ARC.turn('eval')","ARC.turn('kit')","ARC.turn('field')","ARC.go('file',{n:G49_BETA()[4].name,k:'id'})"):
            ev(q+';0');pg.wait_for_timeout(450);x=ev("()=>{const V=e=>e.getClientRects().length,R=e=>e.getBoundingClientRect(),W=document.documentElement.clientWidth;const A=[...document.querySelectorAll('#dza *,#stage .dz.af9 *')].filter(V);const wide=document.documentElement.scrollWidth>W+1,small=[...document.querySelectorAll('#dza button,#dza select,#dza input,.af-l button,.dz.af9 .dz-tabs button,.af-ft button')].filter(e=>V(e)&&(R(e).height<35.5||R(e).width<30)).map(e=>e.className+e.textContent.slice(0,14)),tiny=A.filter(e=>[...e.childNodes].some(c=>c.nodeType===3&&c.textContent.trim())&&parseFloat(getComputedStyle(e).fontSize)<10.5&&!e.closest('svg,.dz-cover,.dz-acts,.dzx-reg,.dz-patch,.dzx-idc,.dzx-tags,.dz-grade,.dz-key')).map(e=>e.className+':'+e.textContent.slice(0,16));return[wide,small.slice(0,3),tiny.slice(0,3)]}")
            if x[0] or x[1] or x[2]: o.append([q[4:26],x])
        ck(f'{nm} {w}x{h}: nothing wider than the screen, everything can be pressed and read',not o and not pg.er,[o[:5],pg.er[:2]]);pg.close()
    pg=go(ls={'pcmLang':'en','kd1':'{"ch":4}','g49_lt':'{"reunion":12,"act":2,"diary":3}','brWins':json.dumps({N:4})});ev=pg.evaluate;left=set()
    for q in ("ARC.home()","ARC.go('per')","ARC.go('pair')","ARC.go('pair',{g:'β'})","ARC.go('pairf',{id:ARCD.pairs()[1].id})","ARC.go('unit')","ARC.go('unitf',{w:'Alpha'})","ARC.go('evt')","ARC.go('evt',{v:'me'})","ARC.go('evtf',{k:'kd'})","ARC.go('doc')","ARC.go('doc',{k:'bio'})","ARC.go('evi')","ARC.go('evi',{t:'sc'})","ARC.go('find',{q:'zzz'})","ARC.go('find',{q:'alpha biography'})"):
        ev(q+';0');pg.wait_for_timeout(700)
        for t in ev("()=>{const N=new Set(ARCD.all().R.map(r=>r.real)),w=document.createTreeWalker(document.getElementById('dza'),4),o=[];let x;while(x=w.nextNode()){const t=x.textContent.trim();if(/[\\u0e00-\\u0e7f]/.test(t)&&x.parentElement.getClientRects().length&&![...N].some(n=>t.includes(n)))o.push(t)}return o}"): left.add(t)
    keep={t for t in left if t in set(ev("BR_TEAM.map(t=>t.ic+' '+t.n).concat(BR_TEAM.map(t=>t.d),BR_RIV.flatMap(r=>[r[2],r[3]].map(x=>x&&x.n||x)))")) or t in set(ev("ARCD.events().flatMap(e=>e.pages.flatMap(p=>[p.t,p.x]).concat(e.t,e.now)).concat(ARCD.all().R.flatMap(r=>r.forms.map(f=>f.name)))"))};left-=keep
    ck('English: no Thai left on the pages of the archive, names apart',ev("PCM_LANG.get()")=='en' and not left,[ev("PCM_LANG.get()"),sorted(left)[:20]]);pg.close()
    pg=go(ls={'dz2_all':'true'});ev=pg.evaluate;ev("ARC.go('file',{n:PEOPLE[2].name,k:'bio'})");pg.wait_for_timeout(700);r=ev("[document.querySelectorAll('.dz2-bar.need').length,ARCD.count().full,ARCD.count().open===ARCD.count().all,ARCD.fresh().length]");ck('with the code every line opens; that is not logged as something found',r==[0,True,True,0] and not pg.er,[r,pg.er[:2]])
    b.close()
print(n,'checks',bad,'failed');sys.exit(bad>0)
