"""Pistols that fire on their own at the rate of the real thing, bursts, the Makarov with its conversion, hits to eliminate, and the button to start again, in the running game with a simulated clock. arena_pistol_test.py [http://localhost:8797]"""
import sys,os,json
from playwright.sync_api import sync_playwright
U=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797')+'/index.html';n=bad=0
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'arena_fps_test.py')).read().split('\n')
exec([l for l in src if l.startswith('INIT=')][0]);exec([l for l in src if l.startswith('STEP=')][0])
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else str(x)[:900],flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def go(opt):
        c=b.new_context(viewport={'width':1000,'height':600},service_workers='block');pg=c.new_page();pg.er=[];pg.c9=c;pg.on('pageerror',lambda e:pg.er.append(str(e)[:300]));pg.set_default_timeout(60000);pg.add_init_script(INIT+";localStorage.setItem('pcmGsJam','off');if(!localStorage.pcmArena)localStorage.setItem('pcmArena',"+json.dumps(json.dumps({'opt':{'mode':'tdm','map':'yard','p':'ar|Colt M4A1','me':'me|Combat Knife',**opt}}))+")");pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached');pg.evaluate(STEP);pg.evaluate("window.DEV={on:true,flags:{rlAll:true}};document.querySelector('.af-go').click();afHalt();0");pg.evaluate("afRun(20)")
        pg.evaluate("()=>{window.A9=()=>afST().G.A;window.S9=n=>{for(let i=0;i<n;i++)A9().step(1/240)};const M=A9().M;M.cd=0;M.think=()=>{};M.P.forEach((p,i)=>{if(i)Object.assign(p,{x:0,y:60+i*3,z:0,prot:1e9})});A9().me.prot=1e9;S9(200);A9().swap(1);S9(400)}");return pg
    # held for a second: how many rounds leave, and how they come
    SH="""()=>{const A=A9(),n0=A.bag().n,T=[];let l=n0;A.trigger(true);for(let i=0;i<120;i++){A.step(1/240);const k=A.bag().n;if(k<l){T.push(i/240);l=k}}A.trigger(false);S9(60);const s=A.range.state(),G=A.M.arcFor(A.me,A.me.gun);return {g:A.me.gun,T,st:s.mode||'',cap:A.bag().cap,hits:G.steps.map(q=>[q[0]>1e8?999:q[0],Math.ceil(150/q[1])])}}"""
    R={}
    for k,opt in(('skor',{'s':'hg|Škorpion vz. 61'}),('g18',{'s':'hg|Glock 18'}),('93r',{'s':'hg|Beretta 93R (BOCW)'}),('velox',{'s':'hg|Velox 5.7'}),('sang',{'s':'hg|Sang 9mm'}),('mak',{'s':'hg|Makarov PM (MW19)'}),('sear',{'s':'hg|Makarov PM (MW19)','sc':'m:{"xam":"sear"}'}),('g17',{'s':'hg|Glock 17'})):
        pg=go(opt);R[k]=pg.evaluate(SH);R[k]['er']=pg.er
        if k!='g17':pg.c9.close()
    rpm=lambda q:60*(len(q['T'])-1)/(q['T'][-1]-q['T'][0]) if len(q['T'])>1 else 0
    ck('held down: Škorpion vz. 61 about 850 a minute, Glock 18 about 1,150',abs(rpm(R['skor'])-850)<60 and abs(rpm(R['g18'])-1150)<90,(rpm(R['skor']),rpm(R['g18'])))
    ck('Beretta 93R and Velox: three for one pull, no more',len(R['93r']['T'])==3 and len(R['velox']['T'])==3 and rpm(R['93r'])>950,(R['93r'],R['velox']))
    ck('Sang and the plain Makarov: one for one pull',len(R['sang']['T'])==1 and len(R['mak']['T'])==1,(R['sang']['T'],R['mak']['T']))
    ck('the Makarov with its conversion fires on its own, about 750 a minute, four hits then five',650<rpm(R['sear'])<900 and [h for _,h in R['sear']['hits']][:2]==[4,5],(rpm(R['sear']),R['sear']))
    ck('hits: one at a time three, then four; on their own four or five',[h for _,h in R['g17']['hits']][:2]==[3,4] and [h for _,h in R['sang']['hits']][:2]==[3,4] and R['skor']['hits'][0][1]==4 and R['g18']['hits'][0][1]==5,{k:v['hits'] for k,v in R.items()})
    r=pg.evaluate("""()=>{const A=A9(),me=A.me,o={},P=()=>{document.body.dispatchEvent(new KeyboardEvent('keydown',{code:'Escape',key:'Escape',bubbles:true}));if(afST().view!=='pause')AF._pause()};window.AF=PCM.arenafps;AF._pause();const q=()=>document.querySelector('.af-m [data-a=rsp]');o.btn=!!q();const d0=me.d,B0=A.M.B;q().click();o.d=me.d-d0;o.B=A.M.B-B0;o.dead=me.dead>0;o.view=afST().view;for(let i=0;i<900&&me.dead>0;i++)A.step(1/60);o.back=me.dead<=0&&me.hp>0;for(let i=0;i<400;i++)A.step(1/60);me.prot=0;const e=A.M.P.find(p=>p.team===1);A.M.hurt(me,e,20,'ar|AK-47',0,[0,1,0]);const k0=e.k;o.ok=A.M.anew(me);o.k=e.k-k0;return o}""")
    ck('the menu has a button to start again: a death, no point for anybody; hit a moment ago: the other one gets it',r['btn'] and r['d']==1 and r['B']==0 and r['dead'] and r['view']=='play' and r['back'] and r['ok'] and r['k']==1,r);ck('no errors',not any(q['er'] for q in R.values()),R);b.close()
print(f'{n} checks {bad} failed');sys.exit(bad>0)
