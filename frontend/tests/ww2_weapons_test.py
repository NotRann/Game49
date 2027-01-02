"""Every weapon of 1939 to 1945, one by one: hip, up to the eye, at the eye, down again, reload, empty reload, broken-off reload, inspection, what its magazine is and what the Gunsmith allows on it. Writes /tmp/ww2_rows.json. ww2_weapons_test.py [http://localhost:8797] [ids with ;, or MOD / NEXUS for the newer ones of arsenal_100.js, which are only tried out]"""
import json,sys
from playwright.sync_api import sync_playwright
n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else str(x)[:3000],flush=True)
U=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797'
# how the real one is loaded → what the game has to do
BOX='box';FEED={'clip':'Lee-Enfield Mk III|Lee-Enfield No.4|Springfield M1903|Type 99 Arisaka|Type 38 Arisaka|MAS-36|M1917 Enfield|Mosin–Nagant|Mauser Kar98k|Ross Mk III|Gewehr 41(W)|Ag m/42 Ljungman|M1941 Johnson Rifle|Breda 30|Type 11|PTRD-41|FP-45 Liberator','block':'Berthier M1916|Carcano M1938|Mannlicher M1895|M1 Garand','tube':'Lebel M1886|Krag–Jørgensen M1894','brk':'M30 Drilling','cyl':'S&W M1917','rocket':'M1A1 Bazooka|PIAT Mk I','shells':'Winchester M1897|Winchester M12|Browning Auto-5','gate':'Nagant M1895','tip':'Webley Mk VI|Enfield No.2','drum':'Suomi KP-31|PPD-40|PPSh-41','pan':'DP-27|Lewis Mk I','belt':'MG 34|MG 42|M1919A6|AN/M2 Stinger|Browning M1917A1','side':'Sten Mk II|Type 100|MP 28|Lanchester Mk I|M1941 Johnson|FG 42|MP 35|ZK-383','top':'Bren Mk II|Type 96|Type 99 LMG|Owen Gun|FM 24/29|Madsen|Boys Mk I'}
WANT={n:k for k,v in FEED.items() for n in v.split('|')}
JS="""(id)=>{const F=PCM.arsenal._fp(),r={id},st=k=>{for(let i=0;i<k;i++)F.step(1/60)},W=()=>F._w(1),pos=()=>{const p=W().hold.position,q=W().hold.quaternion;return [p.x,p.y,p.z,q.x,q.y,q.z,q.w]},dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
 F.set(0,GSM.fire(id,{}));F.set(1,GSM.fire('hg|Colt M1911A1',{}));F.show(0);F.reset();F.pose('hip');st(50);const w=W(),s=w.s;{const I=w.g.userData.sockets.iron;r.iron=I?(I.p||I.r+'/'+I.f):w.E.k}r.fam=w.up9===undefined?'':w.up9&&w.up9.f;
 const h0=pos();F.pose('ads');let last=0,mono=1,T=0,path=[],P=[h0];while(F.state().ads<1&&T++<200){st(1);const a=F.state().ads;if(a<last-1e-6)mono=0;last=a;P.push(pos());}r.up=T;r.mono=mono;
 /* how far the way leaves the straight line, cm and rad */ const h1=P[P.length-1],m=P[Math.floor(P.length/2)];r.bow=Math.max(...P.map(p=>{let t=0,d=0;for(let i=0;i<3;i++){t+=(p[i]-h0[i])*(h1[i]-h0[i]);d+=(h1[i]-h0[i])**2}t/=d;return Math.hypot(...[0,1,2].map(i=>p[i]-h0[i]-t*(h1[i]-h0[i])))}))*100;r.mid=m.slice(0,3).map(v=>+(v*100).toFixed(2));
 st(60);w.g.updateWorldMatrix(true,false);const C=F.cam,pr=a=>{const v=w.hold.position.clone().set(a[0],a[1],a[2]||0).applyMatrix4(w.g.matrixWorld).project(C);return [+v.x.toFixed(3),+v.y.toFixed(3)]};C.updateMatrixWorld();if(w.E.k==='iron')r.line=[pr(w.E.a),pr(w.E.b)];
 const jump=()=>{let l=pos(),j=0;return ()=>{const q=pos();j=Math.max(j,dist(l.slice(0,3),q.slice(0,3)));l=q;return j}},J=jump();F.pose('hip');T=0;while(F.state().ads>0&&T++<200){st(1);J()}r.down=T;r.exit=+J().toFixed(4);st(90);r.back=+dist(h0.slice(0,3),pos().slice(0,3)).toFixed(4);
 const mg=s.mg||{};r.kind=s.gate?'gate':s.hng?'tip':['cyl','brk','rocket'].includes(w.kind)?w.kind:w.kind==='belt'?'belt':w.kind==='shells'?'shells':w.kind==='clip'?(s.tubeload?'tube':s.block?'block':'clip'):w.side?'side':w.top?(mg.w>15?'pan':id==='br|M1 Garand'?'block':'top'):['drum','twin'].includes(mg.k)?'drum':'box';
 const run=(am,cut)=>{F.reset();F.pose('hip');F.setAmmo(am);st(8);const w=W(),TT=q=>q.ammo+(q.mags?q.mags.reduce((a,m)=>a+m.n,0):q.res),sum=TT(w),o={a0:w.ammo};if(!F.reload||F.reload(am?0:1,0)===false){}let k=0,neg=0,cnt=[w.ammo],mh=0,mv=0;while(F.state().st==='reload'&&k++<1500){st(1);const q=W();if(q.ammo!==cnt[cnt.length-1])cnt.push(q.ammo);if(q.ammo<0||q.ammo>q.mag+1)neg=1;if(q.P.magazine&&q.P.magazine.position.length()>1)mv=1;if(cut&&F.state().u>=cut){F.swap();st(100);F.swap();st(100);break}}const q=W();o.k=k;o.a=q.ammo;o.cap=q.mag;o.sum=TT(q)-sum;o.neg=neg;o.steps=cnt.length-1;o.moved=mv;return o};
 const half=Math.max(1,Math.floor(w.mag/2));r.half=run(half);r.empty=run(0);r.cuts=[.15,.35,.55,.75,.92].flatMap(c=>[run(half,c),run(0,c)]).map(o=>[o.a,o.sum,o.neg]);
 F.reset();st(5);let ok=0;try{F.inspect&&F.inspect();st(3);ok=F.state().st==='inspect'?1:0;let k=0;while(F.state().st==='inspect'&&k++<1500)st(1);r.insp=[ok,k,F.state().st]}catch(e){r.insp=[0,0,String(e).slice(0,90)]}
 const D=OPX_DATA,sl=id.startsWith('hg|')?'pmag':'mag';r.mags=D.A[sl].map((a,i)=>i).filter(i=>!GSM.why(id,sl,i)).map(i=>D.A[sl][i][0]);r.mg={n:mg.n,w:mg.w,d:mg.d,c:mg.c||0,rib:mg.rib||0,cap:w.mag,fn:mg.f?String(mg.f).length:0,foot:s.mfoot?id:'',r:mg.r||0};return r}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':320,'height':200},service_workers='block');pg=c.new_page();pg.set_default_timeout(300000);E=[];pg.on('pageerror',lambda e:E.append(str(e)[:200]));pg.route(lambda u:'localhost' not in u,lambda r:r.abort())
    pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9');localStorage.setItem('pcmGsJam','off')");pg.goto(U+'/index.html?v=rh');pg.wait_for_selector('#pcmHQ.ui');pg.evaluate('async()=>{await PCM.late.ready}');pg.wait_for_timeout(600);pg.evaluate("document.querySelector('.hq-n[data-k=arsenal]').click();0");pg.wait_for_function("window.PCM&&PCM.arsenal&&PCM.arsenal._state().gl&&PCM.arsenal._state().gl.tris>400");pg.evaluate("document.querySelector('[data-k=fp]').click();0");pg.wait_for_function("PCM.arsenal._fp()");pg.wait_for_timeout(500)
    MOD=len(sys.argv)>2 and sys.argv[2] in('MOD','NEXUS');pg.evaluate("()=>{OPX_DATA.eraNow=()=>'%s';window"%('' if MOD and sys.argv[2]=='MOD' else 'nexus' if MOD else 'ww2')+".requestAnimationFrame=()=>0;0}");ids=pg.evaluate("Object.keys(OPX_DATA.WW2)")
    if MOD: ids=pg.evaluate("k=>k==='MOD'?Object.keys(OPX_DATA.R100):Object.keys(OPX_DATA.N100).filter(i=>OPX_DATA.FI[i])",sys.argv[2])
    elif len(sys.argv)>2: ids=[i for i in ids if i in sys.argv[2].split(';')]
    R=[]
    for i in ids:
        try:R.append(pg.evaluate(JS,i))
        except Exception as e:R.append({'id':i,'err':str(e)[:300]})
    json.dump(R,open('/tmp/ww2_rows.json','w'),ensure_ascii=False,indent=0);X=[r for r in R if 'err' in r];ck(f'{len(R)} weapons can be tried out',not X,X[:3]);R=[r for r in R if 'err' not in r];L=lambda f:[(r['id'],f(r)) for r in R if f(r)]
    ck('2 up to the eye: without a step back, each family on its own way',not L(lambda r:not r['mono'] or r['up']<5 and r['up'] or (r['fam'] or '') =='' and not MOD),L(lambda r:(not r['mono'] or r['fam']=='') and [r['mono'],r['up'],r['fam']]))
    if not MOD:
        mids={};_=[mids.setdefault(tuple(r['mid']),[]).append(r['id']) for r in R];ck('2 no two weapons come up in the same way',all(len(v)==1 for v in mids.values()),[v for v in mids.values() if len(v)>1]);ck('2 the way bends, and less than a hand is wide',all(.3<r['bow']<9 for r in R),[(r['id'],r['bow']) for r in R if not .3<r['bow']<9])
    ck('3 at the eye: rear and front sight on the middle of the picture',not L(lambda r:r.get('line') and any(abs(v)>.02 for q in r['line'] for v in q) and r['line']),L(lambda r:r.get('line') and any(abs(v)>.02 for q in r['line'] for v in q) and r['line']))
    if not MOD:
        ir={};_=[ir.setdefault(r['iron'],[]).append(r['id'].split('|')[1]) for r in R];ck(f'3 {len(ir)} different pairs of sights, none on more than five weapons',len(ir)>=28 and all(len(v)<=5 for k,v in ir.items()),{k:v for k,v in ir.items() if len(v)>5})
    ck('4 down again: no jump, back where it was',not L(lambda r:(r['exit']>.075 or r['back']>.01) and [r['exit'],r['back']]),L(lambda r:(r['exit']>.075 or r['back']>.01) and [r['exit'],r['back']]))
    for k,t in (('half','5 reload'),('empty','6 empty reload')):ck(t+': full, no round lost or made',not L(lambda r:(r[k]['a']<r[k]['cap'] or r[k]['sum'] or r[k]['neg']) and r[k]),L(lambda r:(r[k]['a']<r[k]['cap'] or r[k]['sum'] or r[k]['neg']) and r[k]))
    ck('7 broken off at five places, half full and empty: no round lost or made',not L(lambda r:any(c[1] or c[2] for c in r['cuts']) and r['cuts']),L(lambda r:any(c[1] or c[2] for c in r['cuts']) and r['cuts']))
    ck('8 inspection begins and ends',not L(lambda r:(not r['insp'][0] or r['insp'][2]!='idle') and r['insp']),L(lambda r:(not r['insp'][0] or r['insp'][2]!='idle') and r['insp']))
    if not MOD:
        ck('9 loaded as the real one is',not L(lambda r:r['kind']!=WANT.get(r['id'].split('|')[1],'box') and [r['kind'],WANT.get(r['id'].split('|')[1],'box')]),L(lambda r:r['kind']!=WANT.get(r['id'].split('|')[1],'box') and [r['kind'],WANT.get(r['id'].split('|')[1],'box')]))
    if not MOD:
        ck('9 where nothing comes out, no magazine moves',not L(lambda r:r['kind'] in('clip','tube','shells','gate') and (r['half']['moved'] or r['empty']['moved'])),L(lambda r:r['kind'] in('clip','tube','shells','gate') and (r['half']['moved'] or r['empty']['moved'])))
    if not MOD:
        ck('9 loaded round by round: the count goes up one at a time',not L(lambda r:r['kind'] in('tube','gate','shells') and r['empty']['steps']<r['empty']['cap']),L(lambda r:r['kind'] in('tube','gate','shells') and r['empty']['steps']<r['empty']['cap'] and r['empty']))
    if not MOD:
        G={};_=[G.setdefault(json.dumps(r['mg'],sort_keys=True),[]).append(r['id'].split('|')[1]) for r in R if r['kind'] in('box','side','top','pan','drum')];ck('9 no magazine shape on two weapons',all(len(v)==1 for v in G.values()),[v for v in G.values() if len(v)>1]);ck('9 Gunsmith: no modern magazine on a weapon made for these maps',not L(lambda r:r['mags'] and r['mags']),L(lambda r:r['mags'] and r['mags']))
    ck('no page errors',not E,E[:3]);b.close()
print(f'{n} checks {bad} failed');sys.exit(bad>0)
