"""A mouse that reports 1,000 to 8,000 times a second: every report counts, the view is turned once per picture, a shot uses the newest aim, nothing else on the page hears the reports."""
import sys,os,json
SRC=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'arena_loadout_test.py')).read()
from playwright.sync_api import sync_playwright
exec(SRC[SRC.index('U=('):SRC.index('with sync_playwright')])
b=None;s0=SRC.index('    def go(w,h');s1=SRC.index("    pg=go(1440,810);start(pg)");exec('\n'.join(l[4:] for l in SRC[s0:s1].split('\n')))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=go(1000,640);start(pg)
    r=pg.evaluate("""()=>{const S=()=>PCM.arenafps._state(),A=S().G.A,me=A.me,o={};let L=S().G.R.domElement;Object.defineProperty(document,'pointerLockElement',{configurable:true,get:()=>L});document.dispatchEvent(new Event('pointerlockchange'));me.prot=1e9;A.M.think=()=>{};
      let page=0;document.addEventListener('pointermove',()=>page++,true);addEventListener('mousemove',()=>page++);
      const ev=(t,x)=>document.body.dispatchEvent(new MouseEvent(t,{movementX:x,movementY:0,bubbles:true,cancelable:true}));
      let looks=0,sum=0;const lk=A.look;A.look=function(...a){looks++;sum+=a[0];return lk.apply(this,a)};S().mouse.flush();me.yaw=0;looks=0;
      looks=0;sum=0;
      const t0=performance.now();for(let f=0;f<60;f++){for(let i=0;i<134;i++){ev('pointermove',0);ev('mousemove',1)}S().mouse.flush()}o.ms=(performance.now()-t0)/60;o.looks=looks;o.many=sum;o.page=page;o.stat=S().mouse.stat();
      me.yaw=0;looks=0;ev('mousemove',50);o.held=me.yaw;const c=S().G.R.domElement;c.dispatchEvent(new MouseEvent('mousedown',{button:0,bubbles:true,cancelable:true}));o.shot=me.yaw;document.dispatchEvent(new MouseEvent('mouseup',{button:0,bubbles:true}));
      A.look=lk;L=null;document.dispatchEvent(new Event('pointerlockchange'));ev('pointermove',0);o.free=page;return o}""")
    ck('8,000 reports in a second turn the view by every one of them',r['many']==134*60,r)
    ck('the view is worked out once per picture, not once per report',r['looks']==60 and r['stat']['most']==134,r['looks'])
    ck('134 reports cost less than two milliseconds of a picture',r['ms']<2,r['ms'])
    ck('a shot between two pictures already has the newest aim',r['held']==0 and r['shot']!=0,(r['held'],r['shot']))
    ck('menus behind the match do not hear them; when the mouse is free again they do',r['page']==0 and r['free']==1,(r['page'],r['free']))
    ck('no errors',not pg.er,pg.er)
print(f'{n} checks {bad} failed');sys.exit(bad>0 if isinstance(bad,int) else 1)
