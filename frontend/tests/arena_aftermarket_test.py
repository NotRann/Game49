"""AFTERMARKET PARTS on the page: the kit screen of both Gunsmiths, looking at a kit before fitting it, what comes off, saving, camouflage over a kit, and every kit fired in a running match. Emulated Chromium, stepped clock. arena_aftermarket_test.py [http://localhost:8797] [picture folder]"""
import sys,os,json,base64
from playwright.sync_api import sync_playwright
U=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797')+'/index.html';OUT=sys.argv[2] if len(sys.argv)>2 else '';n=bad=0
D=os.path.dirname(os.path.abspath(__file__));src=open(os.path.join(D,'arena_fps_test.py')).read().split('\n');exec([l for l in src if l.startswith('INIT=')][0]);exec([l for l in src if l.startswith('STEP=')][0])
l2=open(os.path.join(D,'arena_loadout_test.py')).read();H=l2[l2.index('H="""')+5:];H=H[:H.index('"""')]
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,str(x)[:900],flush=True)
ST="PCM.arsenal._state()";V="PCM.arsenal._view()"
def pic(pg,name):
    if OUT: os.makedirs(OUT,exist_ok=True);pg.screenshot(path=f'{OUT}/{name}.jpg',type='jpeg',quality=82)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def page(w,h,t=False):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=t,is_mobile=t,service_workers='block');pg=c.new_page();pg.set_default_timeout(60000);pg.er=[];pg.on('pageerror',lambda e:'textContent' in str(e) or pg.er.append(str(e)[:300]));pg.on('console',lambda m:'arena' in m.text and m.type in('warning','error') and pg.er.append(m.text[:300]));pg.add_init_script(INIT);pg.goto(U,wait_until='domcontentloaded');pg.wait_for_selector('#pcmHQ.ui',timeout=60000);pg.wait_for_timeout(500);return pg
    # ---------- the workshop
    for w,h,t in (() if 'match' in sys.argv else ((1440,810,False),(844,390,True))):
        pg=page(w,h,t);tag='phone: ' if t else ''
        pg.evaluate("""()=>{const R=OPS._gs.roster(),[P,FI]=R.find(([p])=>GSM.place(p,'ar|Colt M4A1'));OPS.state().wxp[P.name]=1e6;OPS._gs.save();const h=document.getElementById('pcmHQ');if(h)h.style.visibility='hidden';return GSM.open('ar|Colt M4A1',FI,()=>{})}""")
        pg.wait_for_function("()=>PCM.arsenal&&PCM.arsenal._state().mode==='gs'&&PCM.arsenal._state().gl&&PCM.arsenal._state().gl.weapon==='ar|Colt M4A1'&&document.querySelector('.am-e')",timeout=60000)
        q=pg.inner_text('.am-e');ck(tag+'the Gunsmith has its own place for kits, above the other parts','ชุดแปลง' in q and 'แบบ' in q,q)
        pg.evaluate("GSM.set&&0;document.querySelector('.am-e').click()");pg.wait_for_selector('.am-k');k=pg.evaluate("[...document.querySelectorAll('.am-h')].map(e=>e.dataset.kid)");ck(tag+'an M4 is offered the kits made for it and no others',set(['pdw','quiet','dmr','belt','breach','monster','cyclone','over'])==set(k),k)
        def click(s): pg.evaluate("s=>{const e=document.querySelector(s);if(!e)throw new Error('no '+s);e.click()}",s)
        parts0=pg.evaluate(V+".parts()");click('.am-h[data-kid=monster]');pg.wait_for_timeout(100);mo=pg.evaluate(V+".morphing");pg.wait_for_function("()=>!"+V+".morphing",timeout=20000);r=pg.evaluate("()=>({all:"+ST+".gs.all,txt:document.querySelector('.am-k.on').innerText,sig:"+V+".stats().tris})")
        ck(tag+'looking at a kit takes the gun apart and puts the other together, and fits nothing yet',mo and 'xam' not in r['all'] and all(s in r['txt'] for s in ('Heavy Monster','Naga','ติดตั้ง')),[mo,r['txt'][:120]]);pic(pg,'kit_look'+('_m' if t else ''))
        s1=r['sig'];pg.wait_for_timeout(500);c=pg.evaluate("()=>{const c=document.querySelector('.ox-pic'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;const s=new Set();for(let i=0;i<d.length;i+=404)s.add((d[i]>>4)*256+(d[i+1]>>4)*16+(d[i+2]>>4));return s.size}");ck(tag+'the picture through its sight is drawn',c>12,c)
        click('[data-afk=old]');pg.wait_for_function("()=>!"+V+".morphing",timeout=20000);s0=pg.evaluate(V+".stats().tris");click('[data-afk=new]');pg.wait_for_function("()=>!"+V+".morphing",timeout=20000);s2=pg.evaluate(V+".stats().tris");ck(tag+'the original and the converted gun side by side, one press each way',s0!=s1 and s2==s1,[s0,s1,s2])
        if not t:
            sel=pg.evaluate("[...document.querySelectorAll('.gs-r')].filter(e=>e.querySelector('em').className).length");ck('the numbers beside it are those of the kit that is looked at',sel>6,sel)
        # fitted over parts it replaces
        pg.evaluate("()=>{const g=(s,i)=>{document.querySelector(`.gs-slots [data-s=${s}]`).click();document.querySelector(`.gs-parts [data-p=\"${i}\"]`).click()};g('muz',0);g('opt',0)}");pg.wait_for_timeout(200)
        click('.gs-slots [data-s=xam]');pg.wait_for_timeout(100);click('.am-h[data-kid=monster]');pg.wait_for_timeout(50);tx=pg.inner_text('.am-k.on');click('[data-afk=put]');pg.wait_for_function("()=>!"+V+".morphing",timeout=20000);a=pg.evaluate(ST+".gs.all");ck(tag+'fitting it says and does what comes off; the sight stays','จะถอดออกด้วย' in tx and a.get('xam')=='monster' and 'muz' not in a and a.get('opt')==0,a)
        y=pg.evaluate("()=>{document.querySelector('.gs-slots [data-s=muz]').click();const e=document.querySelector('.gs-parts [data-p=\"0\"]');return e?e.getAttribute('aria-disabled')+' '+document.querySelector('.gs-parts').innerText:document.querySelector('.gs-parts').innerText}");ck(tag+'the slot it replaced is closed and says why','ไม่มีที่ให้ใส่' in y,y[:160])
        if not t:
            v=pg.evaluate("()=>{const i=document.querySelector('[data-g=nm]');i.value='kit one';document.querySelector('[data-g=save]').click();const b=GSM.builds.list('ar|Colt M4A1')[0];return [b.name,b.x]}");ck('a saved build keeps the kit',v==['kit one',{'xam':'monster'}],v)
            click('.gs-slots [data-s=xam]');click('[data-afk=off]');pg.wait_for_function("()=>!"+V+".morphing",timeout=20000);a1=pg.evaluate(ST+".gs.all");pg.evaluate("document.querySelector('.gs-b [data-g=use]').click()");pg.wait_for_timeout(200);a2=pg.evaluate(ST+".gs.all");ck('taken off, and back again with the saved build','xam' not in a1 and a2.get('xam')=='monster',[a1,a2])
            q=pg.evaluate("()=>{const a=document.querySelector('.gs-parts [data-g=all]');a&&a.click();document.querySelector('[data-goal]').click();return "+ST+".gs.all}");ck('a build put together by goal keeps the kit and adds nothing it has no place for',q.get('xam')=='monster' and not set(q)&{'muz','bar','mag','stk','xhg','ub'},q)
            pic(pg,'kit_on')
        ck(tag+'no errors in the workshop',not pg.er,pg.er[:3]);pg.context.close()
    # ---------- camouflage and finish on the model
    pg=page(900,420);r=pg.evaluate("""async()=>{const E=await import(new URL('arsenal/viewer.min.js'+[...document.scripts].map(s=>'').join(''),document.baseURI).href);document.body.innerHTML='<div id=h style="position:fixed;inset:0"></div>';const v=E.createViewer(document.getElementById('h'),{calm:true,touch:false}),o={};
      const mats=()=>{const s={};v.each?v.each(m=>{s[m.name]=1}):0;return s};await v.load('ar|Colt M4A1',{xam:'over'});o.p=v.parts();return o}""");ck('the model carries lit pieces as parts of their own','glow' in r['p'],r['p']);pg.context.close()
    # ---------- in a match
    KITS=[['pdw','ar|Colt M4A1'],['quiet','ar|AK-103'],['dmr','ar|HK HK416'],['belt','ar|M16A3'],['breach','ar|Colt Model 723'],['monster','ar|Colt M4A1'],['kodiak','ar|AK-47'],['cyclone','ar|HK HK416'],['cyclone','lmg|PKM'],['over','ar|Colt M4A1'],['twin','smg|HK UMP45'],['split','br|FN SCAR-H'],['rico','smg|HK MP7 (MW19)'],['rico','sg|Mossberg 500'],['hyper','ar|FAMAS F1'],['echo','sn|AI AWM'],['slug','sg|Remington 870'],['assault','lmg|PKM'],['scout','sn|AI AWM'],['carb','hg|Glock 17'],['rico','hg|Glock 17']]
    for w,h,t in ((1280,720,False),(844,390,True)):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=t,is_mobile=t,service_workers='block');pg=c.new_page();pg.er=[];pg.set_default_timeout(90000);pg.on('pageerror',lambda e:'textContent' in str(e) or pg.er.append(str(e)[:300]));pg.on('console',lambda m:'arena' in m.text and m.type in('warning','error') and pg.er.append(m.text[:300]))
        pg.add_init_script(INIT+";localStorage.setItem('pcmGsJam','off');if(!localStorage.pcmArena)localStorage.setItem('pcmArena',"+json.dumps(json.dumps({'opt':{'mode':'tdm','map':'site','p':'ar|Colt M4A1','s':'hg|Glock 17','me':'me|Combat Knife'}}))+")");pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go');pg.evaluate(STEP);pg.evaluate(H);pg.evaluate('PCM.arenafps._menu&&PCM.arenafps._menu()')
        pg.evaluate("document.querySelector('.af-m [data-a=go]').click();afHalt();0");pg.evaluate("afRun(20)");pg.evaluate("CALM();afRun(60)");tag='phone: ' if t else ''
        pg.evaluate("""()=>{window.WEAR=(k,id)=>{const sl=id.startsWith('hg|')?'s':'p';if(LQ('')&&document.querySelector('.af-lo').classList.contains('on'))KEY('Escape',1);const at=document.querySelector('.af-lo');A9();if(!at.classList.contains('on')){if(!OPEN())0}
          if(!at.classList.contains('on'))A9G().kit&&0;while(!LQ(`[data-ls=${sl}]`))LC('[data-lx=back]');const has=LQ(`[data-ls=${sl}]`).innerText.includes(id.split('|')[1]);if(!has||!LQ(`[data-ls=${sl}].on`))LC(`[data-ls=${sl}]`);if(!has){if(LQ('[data-lx=pick]'))LC('[data-lx=pick]');const all=LQ('[data-lc=""]');if(all)all.click();[...document.querySelectorAll('.af-lo [data-lg]')].find(b=>b.dataset.lg===id).click();LC('[data-lx=take]')}if(!document.querySelector('.af-lo[data-v=gs]'))LC('[data-lx=gs]');LC('[data-lb=bare]');LC('.am-e');LC(`.am-h[data-kid=${k}]`);const o={txt:LQ('.am-k.on').innerText};LC('[data-afk=put]');o.on=!!LQ('.am-k.fit');while(!LQ('[data-lx=apply]').disabled&&at.classList.contains('on')){LC('[data-lx=apply]');break}LIFE();if(sl==='s'&&A9().me.gun!==id){A9().swap&&A9().swap();afRun(90)}o.gun=A9().me.gun;return o};
          window.QUIET=()=>{const M=A9().M;M.P.forEach(p=>{p.streak=0;p.skn=0});if(M.skClear)M.skClear();M.strikes=[]};window.A9G=()=>afST().G;window.LANE=(d)=>{const A=A9(),M=A.M,me=A.me;for(let r=0;r<40;r++){const a=r*.157,e=[me.x,me.y+1.5,me.z];let ok=1;for(const s of [-.5,0,.5]){const p=[me.x+Math.cos(a)*d-Math.sin(a)*s,me.y+1.1,me.z+Math.sin(a)*d+Math.cos(a)*s];if(!M.vis(e,p))ok=0}if(ok)return a}return null}}""")
        res={}
        for k,g in (KITS if not t else KITS[5:7]+KITS[-2:-1]):
            try: r=pg.evaluate("""([k,g])=>{const o=WEAR(k,g),A=A9(),M=A.M,me=A.me;QUIET();o.n0=A.bag().n;o.cap=A.bag().cap;o.ev={};const say=M.say;M.say=function(q,x){o.ev[q]=(o.ev[q]||0)+1;if(q==='dmg'&&x.a===0)(o.d=o.d||[]).push([+(M.t).toFixed(2),x.d]);return say.apply(this,arguments)};
              const T=M.P.find(p=>p.team&&p.i),st=M.w.m.spawns.flat();M.P.forEach(p=>{if(p.i&&p!==T){p.dead=1e6;p.hp=0}});let a=0,d=k==='split'?24:7,best=0;for(const q of st){const y=M.w.ground(q[0],q[1],9,.2);for(let r=0;r<6.28;r+=.15){const h=M.w.ray([q[0],y+1.2,q[1]],[Math.cos(r),0,Math.sin(r)],60),l=h?h[0]:60;if(l>best){best=l;a=r;me.x=q[0];me.y=y;me.z=q[1]}}}if(best<d+1)d=Math.max(5,best-2);o.dist=d;const pin=()=>{Object.assign(T,{x:me.x+Math.cos(a)*d,z:me.z+Math.sin(a)*d,y:me.y,vx:0,vy:0,vz:0,hp:150,dead:0,prot:0,armor:0});T.hp=1e5;me.yaw=a;me.pitch=-Math.atan2(.5,d);me.vx=me.vz=0;A.look(0,0)};
              A.ads&&A.ads(true);for(let i=0;i<50;i++){pin();A.step(1/60)}const n1=A.bag().n,t0=M.t,s0=(M.stat(me,me.gun)||{}).n;A.trigger(true);o.spin=[];o.heat=0;o.chg=0;for(let i=0;i<(k==='over'?170:150);i++){pin();A.step(1/60);if(i%30===0&&A.range.spun)o.spin.push(+A.range.spun().toFixed(2));const f=A.fic;if(f){o.heat=Math.max(o.heat,f.heat);o.chg=Math.max(o.chg,f.chg)}if((k==='dmr'&&i%20===10)||(k==='over'&&i%30===29)){A.trigger(false);A.step(1/60);A.trigger(true)}}A.trigger(false);for(let i=0;i<40;i++){pin();A.step(1/60)}o.used=n1-A.bag().n;o.n1=n1;o.shots=M.stat(me,me.gun).n-s0;M.say=say;o.st=A.range.state().mode;A.ads&&A.ads(false);return o}""",[k,g]);res[k+' '+g]=r
            except Exception as e: res[k+' '+g]={'err':str(e)[:300]}
            if not t: pg.evaluate("()=>{A9().draw()}");pic(pg,'fp_'+k+'_'+g.split('|')[0])
        print(json.dumps({k:{q:v for q,v in r.items() if q!='txt'} for k,r in res.items()})[:9000]) if OUT else 0
        ck(tag+'every kit goes on in the loadout of a running match and is in the hands in the next life',all('err' not in r and r.get('on') and r['gun']==k.split(' ',1)[1] for k,r in res.items()),{k:r.get('err') or r.get('gun') for k,r in res.items() if 'err' in r or not r.get('on') or r['gun']!=k.split(' ',1)[1]})
        ck(tag+'every one fires and hits',all(r.get('shots',0)>0 and r.get('d') for r in res.values()),{k:[r.get('shots'),len(r.get('d') or []),r.get('no')] for k,r in res.items() if not(r.get('shots',0)>0 and r.get('d'))})
        if not t:
            G=lambda k:next(r for q,r in res.items() if q.startswith(k+' '))
            ck('CYCLONE: the barrels run up, and the rate with them',G('cyclone')['spin'][-1]>.95 and G('cyclone')['spin'][0]<.1<G('cyclone')['spin'][1]<1,G('cyclone')['spin'])
            ck('OVERCHARGE: charges before every shot, then overheats',G('over')['chg']>.5 and G('over')['heat']>.8 and 3<=G('over')['shots']<=5,[G('over')['chg'],G('over')['heat'],G('over')['shots']])
            r=G('twin');ck('TWINSTRIKE: two rounds and two hits a shot',r['used']==2*r['shots'] and len(r['d'])>=1.6*r['shots'],[r['used'],r['shots'],len(r['d'])])
            r=G('hyper');T=[q[0] for q in r['d']];ck('HYPERBURST: six at once for one pull',r['shots']==6 and r['used']==6 and T[-1]-T[0]<.3,[r['shots'],T])
            r=G('split');ck('SPLITTER: divides on the way',r['ev'].get('split',0)>0 and r['dist']==24 and max([q[0] for q in r['d']].count(z[0]) for z in r['d'])>=2,[r['ev'].get('split'),r['shots'],r['d'][:6]])
            r=G('echo');T=[q[0] for q in r['d']];ck('ECHO CHAMBER: a second hit a third of a second later, weaker',len(T)>=2 and .28<T[1]-T[0]<.42 and r['d'][1][1]<r['d'][0][1],r['d'][:4])
            r=G('breach');ck('BREACHMAKER: small shot from a rifle, one pull one shot',r['shots']==1 and len(r['d'])>=4,[r['shots'],len(r['d'])])
            r=G('dmr');ck('LONGSIGHT: only single shots',r['st']=='semi' and r['shots']>=3,[r['st'],r['shots']])
            q=pg.evaluate("""()=>{const o=WEAR('rico','smg|HK MP7 (MW19)'),A=A9(),M=A.M;let k=0;const say=M.say;M.say=function(q){if(q==='rico')k++;return say.apply(this,arguments)};M.P.forEach((p,i)=>{if(i){p.dead=1e6;p.hp=0}});A.me.pitch=-.5;A.look(0,0);A.trigger(true);for(let i=0;i<40;i++)A.step(1/60);A.trigger(false);M.say=say;return k}""");ck('PINBALL: bullets come off the ground and the walls',q>2,q)
            # other people's guns are not changed
            q=pg.evaluate("()=>{const M=A9().M;return [M.arcOf('smg|HK MP7 (MW19)').steps[0][1],M.arcMe['smg|HK MP7 (MW19)'].steps[0][1],M.arcFor(M.P[1],'smg|HK MP7 (MW19)').steps[0][1]]}");ck('the same gun in the hands of somebody else is the factory one',q[0]==q[2] and q[1]!=q[0],q)
            q=pg.evaluate("""()=>{const A=A9();WEAR('monster','ar|Colt M4A1');A.trigger(true);for(let i=0;i<40;i++)A.step(1/60);A.trigger(false);for(let i=0;i<20;i++)A.step(1/60);const a=A.bag().n;A.reload();for(let i=0;i<400;i++)A.step(1/60);return [a,A.bag().n,A.bag().cap]}""");ck('it is reloaded with the magazine of the kit',q[0]<q[1]>=q[2]>0 and q[2]<20,q)
        ck(tag+'no errors in the match',not pg.er,pg.er[:3]);c.close()
    b.close()
print(f'{n} checks {bad} failed');sys.exit(1 if bad else 0)
