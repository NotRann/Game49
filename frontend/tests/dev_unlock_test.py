"""Dev console, Realism "unlock all": every gate of OPERATION opens while it is on, closes again afterwards, and the save is not written. python3 dev_unlock_test.py [url]"""
import sys
from playwright.sync_api import sync_playwright
B=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8798')+'/index.html?v=du';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,x,flush=True)
Q="""()=>{const R=OPS._gs.roster(),lv=OPS.wlv(R[0][0].name),A=OPX_DATA.A,low=[];for(const s in A)A[s].forEach(a=>{if(a[4]>lv)low.push(a[0])});const C=GSM.camoList.l,g=['ar|AK-47','smg|HK MP5A3','sn|Barrett M82'].filter(i=>OPX_DATA.WP.some(w=>w[2]+'|'+w[0]===i));
return {guns:OPX_DATA.WP.filter(w=>w[9]>lv).length,parts:low.length,camos:g.reduce((t,i)=>t+C.filter(c=>!GSM.camoOk(i,c.id)).length,0),nc:C.length,streaks:BRM.STREAKS.filter((_,j)=>!BRM.stkOK(j)).length}}"""
ROS="""async()=>{NH.brawl();window.OPHUB('qm');await new Promise(r=>setTimeout(r,500));document.querySelector('#oph [data-v=go]').click();await new Promise(r=>setTimeout(r,900));const F=[...document.querySelectorAll('[data-v^="f:"]')].map(b=>b.dataset.v).slice(0,4),keys=new Set(F.map(v=>RLMID.key(RGP[+v.slice(2)]))),seen=new Set();for(const v of F){const b=document.querySelector(`[data-v="${v}"]`);if(!b)continue;b.click();await new Promise(r=>setTimeout(r,450));document.querySelectorAll('[data-v^="vf:"]').forEach(x=>seen.add(+x.dataset.v.slice(3)))}const side=SECRET.filter(p=>RLMID.fits(p,0)&&keys.has(RLMID.key(p))).map(p=>p.i);return {op:!!window.__OPM,men:F.length,kits:seen.size,secret:side.filter(i=>seen.has(i)).length,of:side.length}}"""
MIS="""async()=>{window.OPHUB('cp');await new Promise(r=>setTimeout(r,400));return document.querySelectorAll('.o-mis.lk').length}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);res={}
    for on in (False,True):
        c=b.new_context(viewport={'width':1200,'height':800});er=[]
        def page():
            pg=c.new_page();pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.goto(B);pg.evaluate("void(window.PCM&&PCM.late&&PCM.late.ready)");pg.wait_for_function("!!(window.GSM&&window.OPS&&window.BRM&&window.OPHUB)",timeout=60000);pg.wait_for_timeout(1200);pg.evaluate("()=>{const h=document.getElementById('pcmHQ');if(h)h.style.display='none'}");return pg
        c.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-27');localStorage.setItem('patchSeen','99');localStorage.setItem('dev','1');localStorage.setItem('devFlags',JSON.stringify({rlAll:%s}))"%('true' if on else 'false'))
        pg=page();s0=pg.evaluate("[localStorage.g49ops,localStorage.op49]");r=pg.evaluate(Q);pg.close();pg=page();r['mis']=pg.evaluate(MIS);pg.close();pg=page()
        try: r['ros']=pg.evaluate(ROS)
        except Exception as e: r['ros']={'err':str(e)[:200]}
        pg.screenshot(path='/tmp/du%d.png'%on);r['same']=pg.evaluate("[localStorage.g49ops,localStorage.op49]")==s0;r['er']=er;res[on]=r;c.close()
    c=b.new_context(viewport={'width':1200,'height':800});c.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-27');localStorage.setItem('patchSeen','99')");er=[];pg=c.new_page();pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.goto(B);pg.evaluate("void(window.PCM&&PCM.late&&PCM.late.ready)");pg.wait_for_function("!!(window.GSM&&window.OPS&&window.BRM&&window.OPHUB)",timeout=60000)
    r=pg.evaluate('''()=>{const R=OPS._gs.roster(),A=OPX_DATA.A,S=OPS.state(),x=R[0][0],y=R[1][0],lvs=Object.values(A).flat().map(a=>a[4]),i=A.muz.findIndex(a=>a[4]===30),n=()=>Object.values(A).flat().filter(a=>a[4]<=OPS.plv()).length,o={max:Math.max(...lvs),n:lvs.length,i,a:OPS.plv(),na:n()};
      const g=OPX_DATA.WP.filter(w=>w[9]<=1&&!GSM.why(w[2]+'|'+w[0],'muz',i)).map(w=>w[2]+'|'+w[0]),two=[];const y9=R.find(([p])=>p!==x&&g.some(id=>GSM.place(p,id)==='p'))[0],ids=g.filter(id=>GSM.place(y9,id)==='p').slice(0,4);const put=()=>ids.map(id=>{y9&&GSM.swap(y9,id,'p');return GSM.set(y9,id,'muz',i)||''});o.before=put();S.wxp[x.name]=60*29*29;o.b=OPS.plv();o.nb=n();o.other=OPS.wlv(y9.name);o.after=put();o.guns=ids;return o}''')
    ck('without the switch: level 30 is the highest anything asks for',r['max']==30,r);ck('one fighter at level 30: every attachment is open, for another fighter at level 1 too, on each of his guns',r['a']==1 and r['b']==30 and r['nb']==r['n'] and r['na']<r['n'] and r['other']==1 and len(r['guns'])>1 and all('30' in q for q in r['before']) and not any('30' in q for q in r['after']),r);ck('no errors there',not er,er);c.close()
    a,z=res[False],res[True];ck('switched off: locks as before',a['guns']>0 and a['parts']>0 and a['camos']>0 and a['mis']>0,a)
    ck('on: every gun and every attachment, none asks for more than 30',z['guns']==0 and z['parts']==0,z);ck('on: every finish',z['camos']==0);ck('on: secret streak, every mission',z['streaks']==0 and z['mis']==0)
    ck('on: the hidden field kits of a faction can be chosen in OPERATION',z['ros'].get('op') and z['ros'].get('secret')==z['ros'].get('of') and z['ros'].get('of',0)>0 and a['ros'].get('secret')==0,[a['ros'],z['ros']]);ck('the save is not written',z['same']);ck('no errors',not z['er'] and not a['er'],[a['er'],z['er']]);b.close()
print(f'{n} checks {bad} failed')
