"""The whole site measured: a first visit on a slow phone line, what runs while a page rests, moving between the places, memory after many visits. Emulated Chromium with a software renderer: for comparing two versions, not what a real phone shows.
site_perf.py <http://localhost:8796> <out.json> [load] [idle] [nav] [match]"""
import sys,os,json,time
from playwright.sync_api import sync_playwright
U=sys.argv[1]+'/index.html';OUT=sys.argv[2];PART=sys.argv[3:] or ['load','idle','nav','match'];H=os.path.dirname(os.path.abspath(__file__));PR=open(H+'/probe.js').read();O={}
SRC=open(H+'/../../frontend/tests/arena_fps_test.py').read().split('\n');ns={};exec([l for l in SRC if l.startswith('INIT=')][0],ns);INIT=ns['INIT']
def met(cd):return {x['name']:x['value'] for x in cd.send('Performance.getMetrics')['metrics']}
def say(k,v):O[k]=v;print(k,json.dumps(v,ensure_ascii=False),flush=True);json.dump(O,open(OUT,'w'),ensure_ascii=False,indent=1)
PLACES=[('arenafps','play'),('q6','campaign')]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def page(w=844,h=390,t=True,slow=False,init=True):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=t,is_mobile=t,service_workers='block',device_scale_factor=2 if t else 1);pg=c.new_page();pg.c9=c;pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:200]));pg.set_default_timeout(120000);pg.add_init_script(PR+(";"+INIT if init else ''));cd=c.new_cdp_session(pg);cd.send('Performance.enable');cd.send('Network.enable')
        pg.route(lambda u:'localhost' not in u,lambda r:r.abort())
        pg.rq=[];N={};cd.on('Network.responseReceived',lambda e:N.__setitem__(e['requestId'],e['response']['url']));cd.on('Network.loadingFinished',lambda e:pg.rq.append((N.get(e['requestId'],''),e['encodedDataLength'])))
        if slow:cd.send('Network.emulateNetworkConditions',{'offline':False,'latency':80,'downloadThroughput':9e6/8,'uploadThroughput':3e6/8});cd.send('Emulation.setCPUThrottlingRate',{'rate':4})
        return pg,cd
    def heap(cd):
        for _ in range(3):cd.send('HeapProfiler.collectGarbage')
        m=met(cd);return {'heapMB':round(m['JSHeapUsedSize']/1048576,1),'nodes':int(m['Nodes']),'listeners':int(m['JSEventListeners'])}
    def rest(pg,cd,ms=4000):
        a=pg.evaluate("()=>[__S.raf,__S.tick,__S.ls]");m=met(cd);pg.wait_for_timeout(ms);n=met(cd);z=pg.evaluate("()=>[__S.raf,__S.tick,__S.ls,__S.ivs.size,document.getAnimations().filter(a=>a.playState==='running').length]");k=1000/ms;return {'raf/s':round((z[0]-a[0])*k,1),'timers/s':round((z[1]-a[1])*k,1),'saves/s':round((z[2]-a[2])*k,2),'intervals':z[3],'cssAnims':z[4],'script ms/s':round((n['ScriptDuration']-m['ScriptDuration'])*1000*k,1),'style+layout ms/s':round((n['LayoutDuration']+n['RecalcStyleDuration']-m['LayoutDuration']-m['RecalcStyleDuration'])*1000*k,1),'task ms/s':round((n['TaskDuration']-m['TaskDuration'])*1000*k,1)}
    if 'load' in PART:
        for k in range(3):
            pg,cd=page(slow=True);t=time.time();pg.goto(U,wait_until='commit');pg.wait_for_selector('#pcmHQ.ui',state='attached');hub=time.time()-t;pg.wait_for_load_state('load');ld=time.time()-t;pg.wait_for_timeout(5000)
            r=pg.evaluate("()=>({fcp:Math.round((performance.getEntriesByName('first-contentful-paint')[0]||{}).startTime||0),lcp:Math.round(__S.lcp),le:__S.le,cls:+__S.cls.toFixed(3),long:__S.LT.length,tbt:__S.LT.reduce((a,x)=>a+Math.max(0,x[1]-50),0),longest:Math.max(0,...__S.LT.map(x=>x[1]))})");m=met(cd);g={}
            for u,n in pg.rq:
                e=u.split('?')[0].split('.')[-1][:5];g[e]=[g.get(e,[0,0])[0]+1,g.get(e,[0,0])[1]+n]
            r.update({'hub s':round(hub,2),'load s':round(ld,2),'requests':len(pg.rq),'KB':round(sum(n for _,n in pg.rq)/1024),'kinds':{a:[c[0],round(c[1]/1024)] for a,c in g.items()},'script s':round(m['ScriptDuration'],2),'layout s':round(m['LayoutDuration']+m['RecalcStyleDuration'],2),'err':pg.er[:3]});say('first visit %d'%(k+1),r);
            if k==2:say('first visit memory',heap(cd))
            pg.c9.close()
    if 'idle' in PART or 'nav' in PART:
        HUB="()=>!!document.querySelector('#pcmHQ.ui')"
        def back(pg):
            for _ in range(14):
                if pg.evaluate("()=>!!document.querySelector('#pcmHQ.ui')&&!document.querySelector('.hq-play.on')&&PCM.launcher.state==='idle'&&!(PCM.career&&PCM.career.isOpen&&PCM.career.isOpen())"):return True
                pg.evaluate("history.back()");pg.wait_for_timeout(900)
            try:pg.evaluate("PCM.launcher.returnToHQ()");pg.wait_for_timeout(700)
            except Exception:pass
            return pg.evaluate(HUB)
        GO={'play':"document.querySelector('.hq-n[data-i=\"0\"]').click()",'dossier':"document.querySelector('.hq-n[data-i=\"1\"]').click()",'arsenal':"document.querySelector('.hq-n[data-i=\"2\"]').click()",'pass':"document.querySelector('.hq-n[data-i=\"3\"]').click()",'settings':"document.querySelector('.hq-n[data-i=\"4\"]').click()"}
        WATCH="(f)=>new Promise(k=>{__S.LT.length=0;const t=performance.now();try{(0,eval)(f)}catch(e){k({X:String(e)});return}const js=performance.now()-t;requestAnimationFrame(()=>requestAnimationFrame(()=>{const fr=performance.now()-t;setTimeout(()=>k({js:Math.round(js),frame:Math.round(fr),longest:Math.max(0,...__S.LT.map(q=>q[1])),blocked:__S.LT.reduce((a,x)=>a+Math.max(0,x[1]-50),0),nodes:document.querySelectorAll('*').length}),2600)}))})"
        def again(pg):
            pg.wait_for_timeout(800);pg.goto('about:blank');pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');pg.wait_for_timeout(2800);pg.evaluate("()=>{for(let i=0;i<40;i++)history.pushState(history.state,'');0}")
        for w,h,t,nm in ((844,390,True,'phone'),(1440,810,False,'pc')):
            pg,cd=page(w,h,t);pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');pg.wait_for_timeout(4000);say(nm+' hub at rest',rest(pg,cd))
            EN=pg.evaluate("()=>PCM.engines.list().map(e=>[e.id,e.actions.map(a=>a.id)])");say('engines',EN);G=dict(GO)
            for e,A in EN:
                for a in A[:3]:
                    if e!='campaign' or a!='play':G[e+'/'+a]="PCM.launcher.launch('%s','%s')"%(e,a)
            PAD="()=>{for(let i=0;i<40;i++)history.pushState(history.state,'');0}";pg.evaluate(PAD)
            for k,q in G.items():
                try:
                    if len(pg.evaluate('()=>document.body.className+"x"'))<1:pass
                    u0=pg.url.split('?')[0];n0=len(pg.rq);x=pg.evaluate(WATCH,q);x['KB']=round(sum(n for _,n in pg.rq[n0:])/1024)
                    if pg.url.split('?')[0]!=u0:x['left']=pg.url;say(nm+' '+k,x);again(pg);continue
                    x['rest']=rest(pg,cd,2500);x['home']=back(pg);x['err']=pg.er[:2];pg.er.clear();say(nm+' '+k,x);pg.wait_for_timeout(700)
                    if not x['home']:again(pg)
                except Exception as e:
                    say(nm+' '+k,{'X':str(e)[:160]});again(pg)
            if 'nav' in PART:
                ok=[k for k in G if not O.get(nm+' '+k,{}).get('left') and O.get(nm+' '+k,{}).get('home')];again(pg);say(nm+' memory 0',heap(cd))
                for n in range(1,5):
                    for k in ok:
                        try:pg.evaluate(G[k]);pg.wait_for_timeout(700);back(pg)
                        except Exception as e:print('nav',k,str(e)[:90])
                    pg.wait_for_timeout(1500);say(nm+' memory after %d rounds of %d places'%(n,len(ok)),{**heap(cd),**rest(pg,cd,2000)})
            pg.c9.close()
    if 'match' in PART:
        H1="()=>{window.A9=()=>afST().G.A;0}"
        for w,h,t,nm in ((844,390,True,'phone'),):
            for mp in ('yard','rail9'):
                pg,cd=page(w,h,t);pg.add_init_script("if(!localStorage.pcmArena)localStorage.setItem('pcmArena',JSON.stringify({opt:{mode:'tdm',map:'%s',loQ:0,intro:0,lamb:0}}))"%mp);pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');n0=len(pg.rq);t0=time.time();pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached');menu=time.time()-t0;pg.evaluate([l for l in SRC if l.startswith('STEP=')] and ns.get('STEP') or (exec([l for l in SRC if l.startswith('STEP=')][0],ns) or ns['STEP']));pg.evaluate(H1);t1=time.time();pg.evaluate("document.querySelector('.af-go').click();0");pg.wait_for_function("()=>{try{return A9().M&&A9().me}catch(e){return 0}}");st=time.time()-t1;pg.wait_for_timeout(6000)
                r=pg.evaluate("""()=>{const A=A9(),M=A.M;A.me.prot=1e9;const t=[];for(let i=0;i<1200;i++){const a=performance.now();A.step(1/60);t.push(performance.now()-a)}t.sort((a,b)=>a-b);return {avg:+(t.reduce((a,b)=>a+b,0)/t.length).toFixed(3),p50:+t[600].toFixed(3),p95:+t[1140].toFixed(3),p99:+t[1188].toFixed(3),max:+t[1199].toFixed(1)}}""");say(nm+' match '+mp,{'menu s':round(menu,2),'start s':round(st,2),'KB':round(sum(n for _,n in pg.rq[n0:])/1024),'rules ms per step':r,**heap(cd),'rest':rest(pg,cd,4000),'err':pg.er[:3]});pg.c9.close()
    b.close()
