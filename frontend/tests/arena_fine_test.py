"""Sniper rifles and rifles worked by hand: aim assist on touch also when it is off, and wider hits, for the player only (src/arena/bolt.js, FINE). Emulated Chromium. arena_fine_test.py [http://localhost:8797]"""
import sys,os
F0=os.path.join(os.path.dirname(os.path.abspath(__file__)),'arena_streaks_test.py')
s=open(F0).read();exec(s[s.index('import sys'):s.index("    pg=go(1280,720,False")]+'''
    T="""()=>{const M=A9().M,me=A9().me,b=M.P.find(p=>p.team!==me.team);M.w.sees=()=>true;M.w.ray=()=>null;window.SET=(g,d,off)=>{GET(g);afRun(90);A9().ads(true);afRun(80);Object.assign(me,{x:0,y:0,z:0,yaw:0,pitch:Math.atan2(1.15-1.62,d),hp:150,dead:0,vx:0,vz:0});Object.assign(b,{x:d,y:0,z:off,hp:1e6,dead:0,prot:0,cr:0,vx:0,vz:0})};window.PULL=(g,d,amt,own)=>{SET(g,d,d*.03);let s=1;for(let i=0;i<40;i++)s=A9().help(1/60,amt,true,own);return [me.yaw,s]};
      /* furthest line beside the middle that still hits, for body and head */ window.WIDE=(g,who)=>{SET(g,20,0);const a=who?b:me,t=who?me:b,W=(y)=>{let w=0;for(let o=0;o<.8;o+=.005){const D=[(t.x-a.x),0,(t.z-a.z)],l=Math.hypot(...D),u=D.map(v=>v/l),n=[-u[2],0,u[0]];t.hp=1e6;t.prot=0;t.dead=0;const r=M.shot(a,[a.x+n[0]*o,y,a.z+n[2]*o],[u],g,false);if(r[0]&&r[0].who===t.i)w=o}return +w.toFixed(3)};return [W(1),W(1.64)]};0}"""
    for zg,mp in ((0,'yard'),(1,'laststation')):
        pg=go(844,390,True,{'map':mp,'intro':0,'bots':3,'q':'low'});pg.evaluate("document.querySelector('.af-m [data-a=go]').click();afHalt();0");pg.evaluate("afRun(20);A9().M.cd=0;A9().M.think=()=>{};afRun(20);LK()");pg.evaluate(T)
        if not zg:
            r={k:pg.evaluate("a=>PULL(...a)",a) for k,a in {'awm off':['sn|AI AWM',30,0,1],'kar off':['mk|Mauser Kar98k',30,0,1],'m4 off':['ar|Colt M4A1',30,0,1],'svd off':['mk|Dragunov',30,0,1],'awm on':['sn|AI AWM',30,1,1],'m4 on':['ar|Colt M4A1',30,1,1],'awm 70 m':['sn|AI AWM',70,1,1],'m4 70 m':['ar|Colt M4A1',70,1,1],'awm keys':['sn|AI AWM',30,0,0]}.items()}
            ck('with aim assist off: sniper and bolt rifles are still helped, others are not',r['awm off'][0]>.001 and r['kar off'][0]>.001 and r['awm off'][1]<.8 and r['m4 off']==[0,1] and r['svd off']==[0,1],r);ck('switched on: more than a rifle gets, and further away; keyboard and mouse get none',r['awm on'][1]<r['m4 on'][1]-.1 and r['awm 70 m'][0]>.001 and r['m4 70 m'][0]<.3*r['awm 70 m'][0] and r['awm keys'][0]==0,r)
        w={k:pg.evaluate("a=>WIDE(...a)",a) for k,a in {'awm':['sn|AI AWM',0],'kar':['mk|Mauser Kar98k',0],'m4':['ar|Colt M4A1',0],'bot awm':['sn|AI AWM',1],'bot m4':['ar|Colt M4A1',1]}.items()}
        if zg: ck('without gravity: wider as well',w['awm'][0]>w['m4'][0]+.06 and w['kar'][0]>w['m4'][0]+.06,w)
        else: ck('hits: body 10 cm and head 6 cm wider on each side, only for the player',all(abs(w[k][0]-w['m4'][0]-.1)<.012 and abs(w[k][1]-w['m4'][1]-.06)<.012 for k in ('awm','kar')) and w['bot awm']==w['bot m4'],w)
        ck(mp+' no errors',not pg.er,pg.er[:3]);pg.c9.close()
    b.close();print(n,'checks',bad,'failed');sys.exit(1 if bad else 0)
''')
