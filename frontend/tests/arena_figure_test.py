"""The people of an arena: one skin from collar to boots, nothing tears in any pose, both hands on the weapon, no more triangles than allowed. Needs esbuild and three in $NM (as arsenal/tools/build.sh). arena_figure_test.py"""
import sys,os
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','arsenal','tools'))
from figure_view import view
n=bad=0
def ck(t,ok,x=''):
    global n,bad
    n+=1;bad+=not ok;print(('ok   ' if ok else 'FAIL ')+t+('' if ok else '  '+str(x)[:400]),flush=True)
g,er,end=view();C=lambda *a:g.evaluate("a=>FV.check(...a)",list(a))
# v4.51: triangles of the heaviest outfit at each distance, all surfaces
OLD={0:6900,1:19300,2:47500}
for w in ['0','1','2','3','us','uk','su','de','jp','nexus','nexus1','nexus2']:
    R=[C(w,'stand',l) for l in (0,1,2)]
    ck(w+': cloth is one closed skin over trunk, both arms and both legs',all(r['joints']==10 and r['open']==0 and r['size'][1]>1.35 and r['nan']==0 and r['sum']<1e-4 for r in R),R)
    ck(w+': not heavier than before by more than a tenth',all(r['tris']<OLD[l]*1.1 for l,r in enumerate(R)),[r['tris'] for r in R])
for w in ['0','de','nexus']:
    S=C(w,'stand',2)['stretch']
    for p in ['raised','tpose','ahead','bent','aim','crouch','run','run2','slide','prone','sit','twist']:
        r=C(w,p,2);ck(f'{w} {p}: no tear',r['nan']==0 and r['stretch']<.09,(S,r['stretch']))
    for p in ['aim','crouch','run','slide','prone']:
        r=C(w,p,1);ck(f'{w} {p}: both hands on the weapon',r['r']<.03 and r['l']<.06,(r['r'],r['l']))
ck('no page errors',not er,er);end();print(n,'checks',bad,'failed');sys.exit(bad>0)
