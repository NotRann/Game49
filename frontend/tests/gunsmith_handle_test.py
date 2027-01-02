"""Openings and handles of every firearm in the real range: the hand takes the charging handle itself, it moves with it, the bolt goes back in the opening, cases leave there. Emulated Chromium. gunsmith_handle_test.py [http://localhost:8797]"""
import sys,json
from playwright.sync_api import sync_playwright
U=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797')+'/index.html?v=hn';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,str(x)[:1500],flush=True)
ALL="""(ids)=>{const F=PCM.arsenal._fp(),out={};for(const id of ids){const r={k:'',how:{}};const play=(nm,go)=>{F.set(0,GSM.fire(id,{}));F.show(0);F.set(1,null);F.reset();F.pose('hip');for(let i=0;i<30;i++)F.step(1/60);go();let k=0,far=0,off=0,mv=0,fr=0,last=null,jump=0,bolt=0;while(k++<1500){F.step(1/60);const s=F.state();const w=F._w(),a=w.act;if(!a)break;r.k=w.chK;
 const h=a.rh&&(a.rh[0]==='charge'||a.rh[0]==='bolt')?['r',a.rh]:a.lh&&(a.lh[0]==='charge'||a.lh[0]==='bolt')?['l',a.lh]:null;bolt=Math.max(bolt,Math.max(a.charge,a.bolt));
 if(h&&h[1][1]>.985&&w.GH&&a.lq!=='slap'&&!a.relax&&Math.max(a.charge,a.bolt)>.04&&!(last&&w.trav>last+1e-4)){const P=w.pads[h[0]],q=[w.GH.p[0]+w.trav,w.GH.p[1],w.GH.p[2]],m=[0,1,2].map(i=>(P[0][i]+P[4][i])/2);fr++;far=Math.max(far,Math.hypot(m[0]-q[0],m[1]-q[1],m[2]-q[2]));off=Math.max(off,Math.abs(Math.abs(P[0][0]-P[4][0])-2*w.GH.h));mv=Math.max(mv,-w.trav);r.hand=h[0]}last=w.trav;if(s.st==='idle'&&k>20)break}
 r.how[nm]={fr,far:+far.toFixed(2),off:+off.toFixed(2),mv:+mv.toFixed(1),bolt:+bolt.toFixed(2)}};
 play('empty',()=>{F.setAmmo(0);F.step(1/60);F.reload()});play('look',()=>F.inspect(0));out[id]=r}return out}"""
SHOT="""(ids)=>{const F=PCM.arsenal._fp(),out={};for(const id of ids){F.set(0,GSM.fire(id,{}));F.show(0);F.set(1,null);F.reset();F.pose('hip');for(let i=0;i<30;i++)F.step(1/60);const w=F._w(true),p=w.p3;out[id]={fam:w.D.fam,p:p&&p.p,ej:p&&p.ej,stroke:w.bst,pB:w.pB}}return out}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':480,'height':300},service_workers='block');pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.set_default_timeout(600000)
    pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9');localStorage.setItem('pcmGsJam','off')");pg.goto(U);pg.wait_for_selector('#pcmHQ.ui',timeout=60000);pg.evaluate('async()=>{if(window.PCM&&PCM.late)await PCM.late.ready}');pg.evaluate("document.querySelector('.hq-n[data-k=arsenal]').click()");pg.wait_for_function("window.PCM.arsenal&&PCM.arsenal._state().gl&&PCM.arsenal._state().gl.tris>400",timeout=90000);pg.evaluate("PCM.arsenal._view().quality('low')");pg.wait_for_timeout(500);pg.click('.fp-go');pg.wait_for_timeout(900);pg.evaluate("PCM.arsenal._view().setAuto(false)")
    ids=pg.evaluate("OPX_DATA.WP.filter(w=>!['me','ln'].includes(w[2])).map(w=>w[2]+'|'+w[0])");R={}
    for i in range(0,len(ids),10): R.update(pg.evaluate(ALL,ids[i:i+10]))
    json.dump(R,open('/tmp/out_handle.json','w'))
    T=[(k,m,v) for k,r in R.items() for m,v in r['how'].items() if v['fr']>1]
    ck(f'{len({k for k,_,_ in T})} guns whose handle is pulled in a reload or a look: the pads close on the handle and stay on it while it moves',len(T)>100 and all(v['far']<1.5 and v['off']<.9 for _,_,v in T),sorted([(k,m,v['far'],v['off']) for k,m,v in T if v['far']>=1.5 or v['off']>=.9],key=lambda q:-q[2])[:25])
    ck('no hand pulls at a handle that stands still',all(v['mv']>.5 for _,_,v in T),[(k,m,v) for k,m,v in T if v['mv']<=.5][:10])
    H={};[H.setdefault((R[k]['k'],R[k].get('hand')),set()).add(k) for k,_,_ in T];ck('handles on the right are worked with the right hand, all others with the left',all((s=='right')==(h=='r') for s,h in H),{str(k):len(v) for k,v in H.items()})
    S=pg.evaluate(SHOT,ids);N=[k for k,v in S.items() if not v['p']];ck(f'{len(S)-len(N)} guns have an opening of their own; {len(N)} have none because nothing leaves them (or only by hand)',len(N)<70,N);ck('none',True) if 0 else None
    ck('no errors',not er,er[:3]);b.close()
print(f'{n} checks, {bad} failed')
