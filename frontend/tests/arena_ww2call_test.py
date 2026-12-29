"""How help is called for on maps of 1939 to 1945: a paper map and a field telephone, aircraft of the time, names of the time; maps of today keep theirs. Emulated Chromium. arena_ww2call_test.py [http://localhost:8798]"""
import sys,os
from playwright.sync_api import sync_playwright
SRC=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'arena_train_test.py')).read()
exec(SRC[SRC.index('import sys'):SRC.index("    OPEN=")]+'''
    ST="""(map)=>{let z=9;Math.random=()=>(z=z*16807%2147483647)/2147483647;const o=PCM.arenafps._state().opt;o.map=map;o.mode='tdm';o.bots=5;o.q='low';o.g={};o.intro=0;PCM.arenafps._start();afHalt();const M=A9().M;M.cd=0;M.think=()=>{};A9().me.prot=1e9;for(let i=0;i<150;i++)A9().step(1/60)}"""
    CALL="""(k)=>{const A=A9(),M=A.M,me=A.me,S=(n)=>{for(let i=0;i<n;i++)A.step(1/60)};M.skClear&&M.skClear();M.strikes.length=0;me.dead=0;me.hp=150;S(80);me.sk.x=[k];const w=A.streak(3);S(45);const kind=A.range.dev.kind,q0=A.op||null;let ph=q0&&q0.ph,nm=q0&&q0.name;if(ph==='aim'){for(let i=0;i<60&&!A.mark.ok;i++){A.op.cur[0]*=.9;A.op.cur[1]*=.9;S(1)}A.press(true);S(2);A.press(false)}let used=0;for(let i=0;i<150&&!used;i++){S(1);used=!me.sk.x.includes(k)}S(70);const out={w,kind,ph,nm,used:!!used,ents:M.ents.map(e=>e.k),st:M.strikes.map(e=>e.k),busy:A.range.busy()};S(300);return out}"""
    pg=go(960,540,False);pg.evaluate(ST,'bocage');K=pg.evaluate("PCM.arenafps._eng9().ERA.WW.sk");R={k:pg.evaluate(CALL,k) for k in K if k not in('ammo','cover')};print(R)
    ck('what needs a place is chosen on the paper map',all(R[k]['kind']=='wmap' and R[k]['ph']=='aim' for k in('mortar','scat','airstrike','gunr','carpet','care','airdrop')),R)
    ck('what needs none is asked for on the telephone',R['uav']['kind']=='phone',R['uav'])
    ck('every one really comes, and the hands go back to the gun',all(v['used'] and v['w']=='' and not v['busy'] for v in R.values()),R)
    r=pg.evaluate("""()=>{const E=PCM.arenafps._eng9(),S=E.ARENA_STREAKS,W=E.ERA.skSet(S,'ww2');return {n:E.ERA.WW.sk.map(k=>[S[k].n,W[k].n,W[k].k===S[k].k&&W[k].s===S[k].s&&W[k].T===S[k].T]),same:E.ERA.skSet(S,'')===S}}""")
    ck('names of the time, the same rules and the same price',all(a!=b and c for a,b,c in r['n']) and r['same'],r)
    r=pg.evaluate("""()=>{const A=A9(),M=A.M,me=A.me,g=A.range.scene();const cnt=()=>{const o=[];g.traverse(e=>{if(e.isMesh&&e.visible)o.push(e.geometry.uuid)});return o.length};me.sk.x=['carpet'];const w=M.skUse(me,3,[me.x+18,me.y,me.z],0);const n=M.strikes.length;let P=0;g.traverse(()=>0);A.step(1/60);A.draw();let top=g;while(top.parent)top=top.parent;top.traverse(e=>{if(e.type==='Group'&&Math.abs(e.position.y-30)<.01&&e.children.length>=3)P++});return [w,n,P]}""");ck('an aircraft flies the strike',r[0]=='' and r[1]==1 and r[2]==1,r)
    ck('no errors',not pg.er,pg.er[:4]);pg.c9.close()
    pg=go(960,540,False);pg.evaluate(ST,'yard');R={k:pg.evaluate(CALL,k) for k in('mortar','uav')};ck('a map of today keeps tablet and radio',R['mortar']['kind']=='tablet' and R['uav']['kind']=='radio' and all(v['used'] for v in R.values()),R);ck('today: no errors',not pg.er,pg.er[:4]);pg.c9.close()
    b.close()
print(f'{n} checks {bad} failed');sys.exit(1 if bad else 0)
''')
