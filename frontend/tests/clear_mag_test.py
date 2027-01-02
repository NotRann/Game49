"""See-through magazines: the rounds behind the wall are the rounds in the magazine, in the gun, in the hand, on the floor."""
import sys,json
from playwright.sync_api import sync_playwright
n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,str(x)[:1200],flush=True)
LIB="""window.MT={F:null,ob:(id)=>AMMO.row(id).chamber===0,sum(){const s=this.F.state();return s.ammo+s.mags.reduce((a,m)=>a+m[1],0)},ids(){const s=this.F.state();return s.mags.map(m=>m[0]).concat(s.noMag?[]:[s.magId])},st(k){for(let i=0;i<k;i++)this.F.step(1/60)},
 put(id,am,att){const F=this.F=PCM.arsenal._fp();const d=GSM.fire(id,{});if(att)d.att={...d.att,...att};F.set(0,d);F.show(0);F.reset();F.pose('hip');if(am!=null)F.setAmmo(am);this.st(20);return F.state()},
 run(full,fast){const F=this.F,r={lo:1e9,hi:-1e9,pouch:0,dup:0,k:0};F.reload(full,fast);const first=F.state().st;while(F.state().st==='reload'&&r.k++<1100){F.step(1/60);const t=this.sum(),i=this.ids();r.lo=Math.min(r.lo,t);r.hi=Math.max(r.hi,t);if(F.state().pouch)r.pouch++;if(new Set(i).size!==i.length)r.dup++}r.first=first;const s=F.state();r.ammo=s.ammo;r.mags=s.mags.map(m=>m[1]).sort((a,b)=>b-a);r.no=s.noMag;return r}}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True);pg=c.new_page();E=[];pg.on('pageerror',lambda e:E.append(str(e)[:200]))
    pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9');localStorage.setItem('pcmGsJam',localStorage.getItem('pcmGsJam')||'off')");pg.goto('http://localhost:8798/index.html?v=cm');pg.wait_for_selector('#pcmHQ.ui',timeout=30000);pg.evaluate('async()=>{if(window.PCM&&PCM.late)await PCM.late.ready}');pg.wait_for_timeout(600);pg.evaluate("document.querySelector('.hq-n[data-k=arsenal]').click();0");pg.wait_for_function("window.PCM&&PCM.arsenal&&PCM.arsenal._state().gl&&PCM.arsenal._state().gl.tris>400",timeout=60000);pg.click('[data-k=fp]');pg.wait_for_function("PCM.arsenal._fp()",timeout=30000);pg.wait_for_timeout(500)
    pg.evaluate(LIB);pg.evaluate("PCM.arsenal._fp().tech('pouch')")
    # the belts of the Akimbo run up out of a closed box: sixteen shells hang free, the rest is out of sight
    CL=json.loads(pg.evaluate("""async()=>{const m=await import('/arsenal/viewer.min.js?v='+(window.CMV||'x'));return JSON.stringify({c:m.CLEAR_MAGS.filter(x=>x!=='sg|Akita Akimbo'),p:m.CLEAR_PISTOLS})}"""));ids=pg.evaluate("OPX_DATA.WP.filter(w=>w[2]!=='me').map(w=>w[2]+'|'+w[0])")
    CL={k:[x for x in v if x in ids] for k,v in CL.items()}
    on=[]
    for i in range(0,len(ids),20): on+=pg.evaluate("(ids)=>ids.filter(id=>{MT.put(id);const s=MT.F.state().seen;return s&&s.clr})",ids[i:i+20])
    ck(f'{len(on)} of {len(ids)} guns have a see-through magazine from the factory, all others stay closed',sorted(x for x in on if x!='sg|Akita Akimbo')==sorted(x for x in CL['c'] if x in ids),[sorted(set(on)^set(CL['c']))])
    R=pg.evaluate("""([c,p])=>{const o=[],bad=[];const one=(id,att)=>{if(att){const F=MT.F=PCM.arsenal._fp();F.set(0,GSM.fire(id,att));F.show(0);F.reset();F.pose("hip");MT.st(8)}else MT.put(id);const s=MT.F.state(),q=MT.F.state().seen.clr;if(!q)return 0;const cap=AMMO.cap(id,att||{});if(q[2]!==cap)bad.push([id,att,'cap',q[2],cap]);for(const n of [s.mag+(MT.ob(id)?0:1),s.mag,s.mag>>1,4,2,1,0]){MT.F.setAmmo(n);MT.st(4);const t=MT.F.state(),w=t.ammo-(MT.ob(id)||n<=0?0:1);if(t.seen.clr[0]!==w)bad.push([id,att,n,t.seen.clr[0],w])}return 1};
      for(const id of c){one(id);let k=0;for(let i=0;i<13;i++)if(!GSM.why(id,'mag',i)&&one(id,{mag:i}))k++;o.push([id,k])}for(const id of p){let k=0;for(const i of [0,1,2,3])if(!GSM.why(id,'pmag',i)&&one(id,{pmag:i}))k++;o.push([id,k])}return{o,bad}}""",[[x for x in CL['c'] if x in ids],[x for x in CL['p'] if x in ids]])
    ck('full, half, four, two, one, none: the picture equals the count on every gun with every magazine that fits',not R['bad'],R['bad'][:8]);json.dump(R['o'],open('/tmp/clear_rows.json','w'))
    ck('longer pistol magazines are see-through on every Glock they fit',all(k>0 for i,k in R['o'] if i in CL['p']),[r for r in R['o'] if r[0] in CL['p']])
    J=pg.evaluate("""([c])=>{const bad=[];let runs=0,drops=0,fr=0;for(const id of c)for(const [n,full,fast] of [[0,0,0],[9,0,0],[9,0,1]]){MT.put(id,n);const F=MT.F;F.magMode('auto');F.tech('pouch');const a=F.state();F.reload(full,fast);let k=0;const inM=(s)=>{const w=F._w(1);return s.ammo-(MT.ob(id)||s.ammo<=0||w.open||w.cased===false?0:1)},was=inM(a);let last=null;runs++;
        while(F.state().st==='reload'&&k++<1100){F.step(1/60);const s=F.state(),q=s.seen.clr;fr++;if(!s.noMag&&!F._w(1).nm&&q[0]!==Math.max(0,inM(s))&&!(q[0]===Math.max(0,was)))bad.push([id,n,k,'in',q,s.ammo]);if(q[1]!=null){drops++;if(q[1]!==Math.max(0,was))bad.push([id,n,k,'fallen',q,was])}last=q}MT.st(30);const e=F.state();if(e.seen.clr[0]!==inM(e))bad.push([id,n,'end',e.seen.clr,e.ammo]);}return{bad,runs,drops,fr}}""",[CL['c']])
    ck(f"{J['runs']} reloads, {J['fr']} frames: seated, taken out and fallen magazines ({J['drops']} frames on the floor) keep their own number",not J['bad'] and J['drops']>0,J['bad'][:8])
    U=pg.evaluate("""()=>{const o=[];for(const id of ['ar|HK G36','smg|CZ EVO 3 (MWIII)','ar|AK-12K']){if(GSM.why(id,'mag',4))continue;MT.put(id,9,{mag:4});const F=MT.F;MT.st(5);const a=F.state().seen.clr[0];F.reload(0,0);let k=0;while(F.state().st==='reload'&&k++<900)F.step(1/60);MT.st(20);const s=F.state();o.push([id,a,s.seen.clr[0],s.ammo-1])}return o}""")
    ck('two taped together: the turned-over one shows its own rounds',U and all(x[1]==8 and x[2]==x[3] for x in U),U)
    K=pg.evaluate("""()=>{MT.put('ar|HK G36');const g=[];MT.F._w(1).P.magazine.traverse(e=>{if(e.userData.part==='round'&&e.parent.userData.clr)g.push([e.name,!!e.isInstancedMesh])});const F=MT.F,w=F._w(1);let n=0;w.P.magazine.traverse(e=>{if(e.isInstancedMesh&&e.name==='s'){const v=e.instanceMatrix;const v0=v.version;for(let i=0;i<60;i++)F.step(1/60);n=v.version-v0}});return[g,n]}""")
    ck('four objects for all rounds, and nothing is written while the count stands still',len(K[0])==4 and K[1]==0,K)
    ck('no page errors',not E,E[:3]);b.close()
print(n,'checks',bad,'failed');sys.exit(bad>0)
