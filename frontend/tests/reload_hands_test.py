"""Hands and reloads of every gun, measured frame by frame in the real range code: wrist, contact with the magazine, jumps, ammunition, broken-off reloads, gloves."""
import json,sys
from playwright.sync_api import sync_playwright
n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,str(x)[:900],flush=True)
JS="""(ids)=>{const F=PCM.arsenal._fp(),out=[];for(const id of ids){const r={id,e:[]};out.push(r);try{F.set(0,GSM.fire(id,{}));F.show(0);
 for(const full of [0,1]){F.reset();F.pose('hip');F.setAmmo(full?0:Math.max(1,Math.floor(F.state().mag/2)));for(let i=0;i<26;i++)F.step(1/60);const res=F.state().res,am=F.state().ammo;F.reload(full);if(F.state().st!=='reload'){if(!full&&F.state().ammo>=F.state().mag)continue;r.e.push('no start');continue}
  let lp=null,lm=null,ls=null,w=0,jh=0,jm=0,jg=0,far=0,off=0,k=0;while(F.state().st==='reload'&&k++<900){F.step(1/60);const s=F.state(),q=F._w();w=Math.max(w,q.bend[0],q.bend[1]);
   if(lp){jh=Math.max(jh,Math.hypot(q.l[0]-lp[0],q.l[1]-lp[1],q.l[2]-lp[2]))}lp=q.l;const h=q.hold;if(ls)jg=Math.max(jg,Math.hypot(h[0]-ls[0],h[1]-ls[1],h[2]-ls[2]));ls=h;
   if(q.grip!=null){far=Math.max(far,q.grip);k}}
  r[full?'E':'T']={wrist:Math.round(w*57.3),hand:+jh.toFixed(1),gun:+jg.toFixed(3),off:+far.toFixed(1),f:k};const s=F.state();if(s.ammo!==s.mag)r.e.push('ammo '+s.ammo+'/'+s.mag);if(w*57.3>78)r.e.push('wrist '+Math.round(w*57.3));if(jg>.05)r.e.push('gun jump '+jg.toFixed(3));if(jh>17)r.e.push('hand jump '+jh.toFixed(1));if(far>1.6)r.e.push('hand off magazine '+far.toFixed(1));if(k>=900)r.e.push('never ends')}
 r.kind=F.state().kind;r.p=F._w().prof}catch(e){r.e.push(String(e).slice(0,160))}}return out}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':640,'height':400});pg=c.new_page();E=[];pg.on('pageerror',lambda e:E.append(str(e)[:200]))
    pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9')");pg.goto('http://localhost:8797/index.html?v=rh');pg.wait_for_selector('#pcmHQ.ui',timeout=30000);pg.wait_for_timeout(600);pg.evaluate("document.querySelectorAll('.hq-n')[3].click();0");pg.wait_for_function("window.PCM&&PCM.arsenal&&PCM.arsenal._state().gl&&PCM.arsenal._state().gl.tris>400",timeout=60000);pg.click('[data-k=fp]');pg.wait_for_function("PCM.arsenal._fp()",timeout=30000);pg.wait_for_timeout(500)
    ids=pg.evaluate("OPX_DATA.WP.filter(w=>w[2]!=='me').map(w=>w[2]+'|'+w[0])");R=[]
    for i in range(0,len(ids),12): R+=pg.evaluate(JS,ids[i:i+12])
    json.dump(R,open('/tmp/reload_rows.json','w'))
    B=[r for r in R if r['e']];ck(f'{len(R)} guns, both reloads: wrist, contact, jumps, ammunition',not B,[(r['id'],r['e']) for r in B][:40])
    # a reload that is broken off
    r=pg.evaluate("""()=>{const F=PCM.arsenal._fp(),o={},st=(n)=>{for(let i=0;i<n;i++)F.step(1/60)};for(const id of ['ar|AK-47','ar|Colt M4A1','hg|Glock 17','smg|AKS-74U']){F.set(0,GSM.fire(id,{}));F.set(1,GSM.fire('hg|Glock 17',{}));F.show(0);F.reset();F.setAmmo(0);st(10);F.reload(1);while(F.state().u<.4)st(1);F.swap();st(90);F.swap();st(90);const a=F.state().ammo;F.show(0);F.reset();F.setAmmo(0);F.reload(1);while(F.state().ammo===0)st(1);F.swap();st(90);F.swap();st(90);const b0=F.state().ammo;F.trigger(true);st(2);const mid=F.state();F.trigger(false);st(120);const c=F.state();F.trigger(true);st(3);F.trigger(false);st(5);o[id]=[a,b0,mid.st,mid.shots,c.st,c.ammo,F.state().shots]}return o}""");ck('swapped away before the magazine: still empty; swapped away before the bolt: the trigger first finishes the bolt, then fires',all(v[0]==0 and v[1]==v[5] and v[2]=='reload' and v[3]==0 and v[4]=='idle' and v[6]>=1 for v in r.values()),r)
    r=pg.evaluate("""()=>{const F=PCM.arsenal._fp(),b=document.querySelector('[data-f=hand]'),o=[];for(let i=0;i<6;i++){b.click();F.step(1/60);o.push(b.textContent+localStorage.pcmGsHand)}return o}""");ck('six hand looks, saved',len(set(r))==6,r);ck('no page errors',not E,E[:3]);b.close()
print(n,'checks',bad,'failed');sys.exit(bad>0)
