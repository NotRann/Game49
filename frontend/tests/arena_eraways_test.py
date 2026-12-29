"""Each era brings its squads in its own way (src/arena/insert_era.js): WWII by transport aircraft, landing craft or lorry, NEXUS by VTOL, dropship or from high altitude. The same film, the same places at the end as arena_insert_test.py asks for. arena_eraways_test.py [url]"""
import sys,os
F1=os.path.join(os.path.dirname(os.path.abspath(__file__)),'arena_insert_test.py');s1=open(F1).read();W9=s1[s1.index('W9="""')+6:s1.index('"""',s1.index('W9="""')+9)]
F0=os.path.join(os.path.dirname(os.path.abspath(__file__)),'arena_streaks_test.py')
s=open(F0).read();exec(s[s.index('import sys'):s.index("    pg=go(1280,720,False")]+'''
    ERA={'ww2':{'para','boat','truck'},'nexus':{'rope','land','para'}};MAPS={'bocage':'ww2','foundry':'ww2','halt40':'ww2','coral':'ww2','frostroad':'ww2','laststreet':'ww2','buried':'ww2','blacksite':'nexus','skyhook':'nexus','tidecore':'nexus','linezero':'nexus','swarmworks':'nexus','atoll':'nexus','terrace61':'nexus','yard':''}
    R=[];P={};K={};er=[]
    for k,e in MAPS.items():
        pg=go(640,360,False,{'map':k,'intro':0,'bots':9,'q':'low'});pg.evaluate("document.querySelector('.af-m [data-a=go]').click();afHalt();0")
        P[k]=pg.evaluate("()=>{const A=afST().G.A,p=A.plan({});return p?p.ways:[]}");K[k]=pg.evaluate("(w)=>w.map(k=>{const A=afST().G.A,p=A.plan({force:{way:k}});if(!p)return [k,''];const D=A.insert(p,{}),u=D.veh&&D.veh.userData;const r=[k,u?(u.kind||(u.door?'dakota':u.wing?'halo':u.ramp&&u.down?'lcvp':u.k)):'foot'];D.free();return r})",P[k])
        if e:
            for w in P[k]: R.append(pg.evaluate(W9,[w]))
        er+=[(k,x) for x in pg.er[:2]];pg.c9.close()
    B=lambda f:[(r['map'],r['way'],{q:r.get(q) for q in ('T','off','cam','jump','low','hit','clip','near','far','eye','bad','sees')}) for r in R if not r.get('no') and ('T' not in r or f(r))]
    print(P,K)
    ck('on the maps of an era only its own ways, wherever one of them has room',not [k for k,e in MAPS.items() if e and set(P[k])&ERA[e] and set(P[k])-ERA[e]],P)
    ck('every map of 1939 to 1945 under the open sky has two of them at least',all(len(P[k])>=2 for k,e in MAPS.items() if e=='ww2'),{k:P[k] for k,e in MAPS.items() if e=='ww2'})
    ck('all three of each era are in use',all(ERA[e]<=set(w for k,q in MAPS.items() if q==e for w in P[k]) for e in ERA),P)
    ck('each with the machine of its time',all((v,m) in {'ww2':{('para','dakota'),('boat','lcvp'),('truck','truck')},'nexus':{('rope','vtol'),('land','drop'),('para','halo')}}[e] for k,e in MAPS.items() if e for v,m in K[k] if v in ERA[e]),K)
    ck('today nothing has changed: machines of today',all(m in('heli','truck','apc','tank','plane','boat','foot') for v,m in K['yard']),K['yard'])
    ck('everybody ends where the match has put him, free, a metre or more from the next, together',not B(lambda r:r['off']>.05 or r['near']<1 or r['far']>9.5 or not r['free']),B(lambda r:r['off']>.05 or r['near']<1 or r['far']>9.5 or not r['free']))
    ck('a sequence takes 11 to 26 seconds and begins with the waiting squad',not B(lambda r:not(11<=r['T']+2.2<=26) or r['parts'][0][0]!='stage'),B(lambda r:not(11<=r['T']+2.2<=26) or r['parts'][0][0]!='stage'))
    ck('no camera stands in a wall or leaps inside a shot',not B(lambda r:r['cam']>.02 or r['jump']>0),B(lambda r:r['cam']>.02 or r['jump']>0))
    ck('nobody walks in the ground or sits in another, transports drive through nothing',not B(lambda r:r['low']>.02 or r['clip']>3 or r['hit']>.02),B(lambda r:r['low']>.02 or r['clip']>3 or r['hit']>.02))
    ck('then into the eyes of the player, looking where he looks',not B(lambda r:r['eye']['end']>.05 or r['eye']['dir']<.97),B(lambda r:r['eye']['end']>.05 or r['eye']['dir']<.97))
    ck('nothing goes wrong on the way, the transport leaves',not B(lambda r:r['bad'] or not r['gone']),B(lambda r:r['bad'] or not r['gone']));ck('no errors',not er,er[:4]);b.close()
print(f"{n} checks {bad} failed");sys.exit(bad>0)
''')
