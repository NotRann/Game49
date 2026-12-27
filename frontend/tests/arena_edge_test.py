"""Leaving the fighting ground in ARENA FPS, in the page: warning in three steps, the way back, death with its reason, deep water, rooms below ground, names of places, the overlay for builders. Emulated Chromium. The rules themselves: arsenal/tools/arena_edge_check.mjs, arena_routes.mjs. arena_edge_test.py [http://localhost:8798] [folder for pictures]"""
import os,sys
D=sys.argv[2] if len(sys.argv)>2 else '';F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'arena_streaks_test.py');src=open(F).read();sys.argv=[F]+sys.argv[1:2];n=bad=0
def ck(name,ok,info=''):
    global n,bad
    n+=1;bad+=not ok;print(('PASS ' if ok else 'FAIL ')+name,str(info)[:700],flush=True)
body='''
    J="""()=>{window.AF=PCM.arenafps;window.P9=(n=4)=>{for(let i=0;i<n;i++)AF._paint(.02)};window.EG=()=>{const e=document.querySelector('.eg-b'),r=e.getBoundingClientRect();return{t:e.innerText.replace(/\\\\s+/g,' ').trim(),c:e.className,b:[r.left,r.top,r.right,r.bottom]}};window.PUT=(x,z,y,yaw=0)=>{const me=A9().me;Object.assign(me,{x,z,y,vx:0,vy:0,vz:0,on:true,yaw,pitch:0,prot:1e9});A9().look(0,0,0)}}"""
    def shot(pg,k):
        if D: pg.evaluate("()=>{A9().draw();P9()}");pg.screenshot(path=os.path.join(D,k+'.png'))
    for t,w,h in ((False,1280,720),(True,844,390)):
        k='phone' if t else 'pc';pg=go(w,h,t,{'map':'temple','mode':'tdm'});start(pg);pg.evaluate(J);r=pg.evaluate("""()=>{CALM();const A=A9(),M=A.M,o={};M.think=()=>{};P9();o.in=EG();PUT(-44,0,0,-1.57);const a=[];for(let s=0;s<5;s++){S9(s?60:6);P9();a.push([+A.me.oob.toFixed(2),EG()])}o.a=a;return o}""")
        ck(k+': inside nothing is shown; outside five, four, three, two, one, louder in three steps',r['in']['c']=='eg-b' and [q[1]['t'][-1] for q in r['a']]==['5','4','3','2','1'] and [q[1]['c'][-2:] for q in r['a']]==['e1','e1','e2','e2','e3'] and 'RETURN TO COMBAT AREA' in r['a'][0][1]['t'],r)
        q=r['a'][4][1]['b'];ck(k+': the warning fits and leaves the middle of the screen free',q[0]>=0 and q[2]<=w and q[3]<h*.46 and (q[2]-q[0])<w*.7,q);shot(pg,k+'_edge')
        r=pg.evaluate("""()=>{const A=A9(),M=A.M,me=A.me,o={k:M.P.map(p=>p.k).join(),d:me.d,s:[M.A,M.B].join()};S9(66);P9();o.dead=me.dead>0;o.d2=me.d;o.k2=M.P.map(p=>p.k).join();o.s2=[M.A,M.B].join();o.feed=document.querySelector('.fb-kf')?document.querySelector('.fb-kf').innerText:document.querySelector('.af-hud').innerText;o.eg=EG().c;o.txt=document.querySelector('#pcmAF').innerText.includes('ออกนอกพื้นที่รบ');return o}""")
        ck(k+': then dead, counted once, nobody gets a kill or a point, the reason is on the screen, the warning is gone',r['dead'] and r['d2']==r['d']+1 and r['k']==r['k2'] and r['s']==r['s2'] and r['txt'] and r['eg']=='eg-b',r)
        r=pg.evaluate("""()=>{const A=A9(),M=A.M,me=A.me,o={};S9(60*4);P9();o.up=me.dead<=0;PUT(-44,0,0);S9(100);P9();o.w=EG().c;PUT(-20,14,0);me.oob=me.oob;S9(2);P9();o.b=EG().c;S9(300);o.ok=me.dead<=0&&me.hp>0;return o}""");ck(k+': he comes back; somebody who returns in time is left alone',r['up'] and 'on' in r['w'] and r['b']=='eg-b' and r['ok'],r);ck(k+': no page errors',not pg.er,pg.er[:3]);pg.c9.close()
        pg=go(w,h,t,{'map':'kilnside','mode':'tdm'});start(pg);pg.evaluate(J);r=pg.evaluate("""()=>{CALM();const A=A9(),M=A.M,me=A.me,o={};M.think=()=>{};PUT(0,-34,.5);S9(40);P9();o.w=EG();S9(100);P9();o.dead=me.dead>0;o.why=me.why;S9(240);PUT(0,6,-3.6);S9(60);P9(20);o.und=[me.y,me.oob||0,EG().c,document.querySelector('.nv-p').textContent];PUT(0,1,3.3);S9(20);P9(20);o.up=document.querySelector('.nv-p').textContent;const m=document.querySelector('.af-map').getBoundingClientRect(),p=document.querySelector('.nv-p').getBoundingClientRect();o.fit=p.left>=m.left-2&&p.right<=m.right+2&&p.bottom<=m.bottom+2;return o}""")
        ck(k+': deep water says so and kills sooner',r['w']['t'].startswith('น้ำลึก') and r['dead'] and r['why']=='water',r);ck(k+': below the ground is inside; the place has its name on the minimap',abs(r['und'][0]+3.6)<.05 and r['und'][1]==0 and r['und'][2]=='eg-b' and r['und'][3]=='อุโมงค์ควัน' and r['up']=='ห้องใต้หลังคา' and r['fit'],r);shot(pg,k+'_below');ck(k+': no page errors below',not pg.er,pg.er[:3]);pg.c9.close()
    pg=go(1280,720,False,{'map':'grandcurve','mode':'tdm'});pg.evaluate("()=>{if(window.DEV)DEV.on=false}");start(pg);pg.evaluate(J);r=pg.evaluate("""()=>{CALM();const N=AF._nav(),o={};S9(5);N.show(true);P9(6);o.b=[...document.querySelectorAll('.nv-l button')].map(b=>b.dataset.nl);N.show(false);return o}""");ck('the overlay for builders is not there in a normal match',r['b']==['obj','team','way','base'],r);pg.c9.close()
    pg=go(1280,720,False,{'map':'grandcurve','mode':'tdm'});pg.evaluate("()=>{window.DEV=window.DEV||{};DEV.on=true}");start(pg);pg.evaluate(J);r=pg.evaluate("""()=>{CALM();const N=AF._nav(),o={};S9(5);N.show(true);P9(6);o.b=[...document.querySelectorAll('.nv-l button')].map(b=>b.dataset.nl);const b=document.querySelector('[data-nl=net]');if(b)b.click();P9(6);return o}""");ck('with the developer console on it draws the net, the joints and the narrow places',r['b'][-1]=='net',r);shot(pg,'dev');ck('no page errors with it',not pg.er,pg.er[:3]);pg.c9.close()
    b.close()

'''
body=body[:body.rindex("'''")] if body.rstrip().endswith("'''") else body
i=src.index('import sys');j=src.index("    pg=go(1280,720,False");exec(src[i:j]+body)
print(n,'checks',bad,'failed');sys.exit(bad>0)
