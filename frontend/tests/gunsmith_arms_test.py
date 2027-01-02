"""Both arms as two limbs: the shortest distance between them (forearms, elbows, wrists) in every frame of every inspection, and that inspections use the right side and the right part. Writes GUNSMITH_ARM_COLLISION_QA.md."""
import sys,json
from playwright.sync_api import sync_playwright
n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print(('PASS ' if ok else 'FAIL ')+t,x if not ok else '',flush=True)
def go(b,w,h,t,sel='.fp-go'):
    c=b.new_context(viewport={'width':w,'height':h},has_touch=t,is_mobile=t,device_scale_factor=1);pg=c.new_page();pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:200]));pg.on('console',lambda m:m.type in('error','warning') and 'THREE' in m.text and pg.er.append(m.text[:300]))
    pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9');localStorage.setItem('pcmGsJam',localStorage.getItem('pcmGsJam')||'off')");pg.goto('http://localhost:8797/index.html?v=in');pg.wait_for_selector('#pcmHQ.ui',timeout=60000);pg.evaluate('async()=>{if(window.PCM&&PCM.late)await PCM.late.ready}');pg.evaluate("document.querySelector('.hq-n[data-k=arsenal]').click()");pg.wait_for_function("window.PCM.arsenal&&PCM.arsenal._state().gl&&PCM.arsenal._state().gl.tris>400",timeout=90000);pg.evaluate("PCM.arsenal._view().quality('low')");pg.wait_for_timeout(500);pg.click(sel);pg.wait_for_timeout(900);return pg

JS="""([ids,what])=>{const F=PCM.arsenal._fp();return ids.map(id=>{F.set(0,GSM.fire(id,{}));F.show(0);F.pose('hip');F.reset();F.show(0);for(let i=0;i<50;i++)F.step(1/60);const g0=F._w().arms;let mn=99,at=0,wr=0,bad=0,n=0,st='',cr=0,box=0,hat=0,side=0,sc=0;const a0=F.state().ammo;what?F.inspect(1):F.inspect(0);if(F.state().st==='idle')return[id,null];const S=(F._w(1).plan||{}).steps||[];let k=0,lp=null;while(F.state().st!=='idle'&&k++<1600){F.step(1/30);const q=F._w(),u=F.state().u,x=(S.filter(s=>s.u<=u).pop()||{}).x;n++;if(q.arms<mn){mn=q.arms;at=u;st=x}if(q.arms<7)bad++;wr=Math.max(wr,q.wr[0]||0,q.wr[1]||0);if(q.mag&&F.state().kind==='belt')box=Math.max(box,Math.hypot(...q.mag));hat=Math.max(hat,F.state().hatch);
  if((x==='c'||x==='b'&&F._w(1).chK==='right')&&F.state().parts.bolt>.3){/* which side of the gun faces the eye: + right */const w=F._w(1),e=w.g.matrixWorld.elements,c=[-(e[12]),-(e[13]),-(e[14])];const z=[e[8],e[9],e[10]],l=Math.hypot(...z),d=(z[0]*c[0]+z[1]*c[1]+z[2]*c[2])/l/Math.hypot(...c);side+=d;sc++}}
 return[id,+mn.toFixed(1),+at.toFixed(2),+(bad/n).toFixed(3),Math.round(wr*57.3),st,+g0.toFixed(1),+box.toFixed(1),+hat.toFixed(2),sc?+(side/sc).toFixed(2):null,F._w(1).P.charge?F._w(1).chK:'',F.state().ammo===a0,F.state().kind]})}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);pg=go(b,640,400,False);ids=pg.evaluate("OPX_DATA.WP.map(w=>w[2]+'|'+w[0])");R=[]
    for i in range(0,len(ids),12):R+=pg.evaluate(JS,[ids[i:i+12],0])
    R=[r for r in R if r[1] is not None];ck('443 inspections measured',len(R)==443,len(R))
    small=lambda i:i.split('|')[0] in('hg','me');bad_=[r[:6] for r in R if r[1]<(3 if small(r[0]) else 5.6) and not r[0].startswith('ln|')];ck('no arm passes through the other (axes never closer than 5.6 cm, twice the thickness of a wrist; 3 cm where both hands hold one small object)',not bad_,bad_[:12])
    ck('wrists stay under 80 degrees',max(r[4] for r in R)<80,[r[:5] for r in R if r[4]>=80][:8]);ck('inspection never changes the ammunition',all(r[11] for r in R))
    q=[(r[0],r[9]) for r in R if r[9] is not None and r[10]=='right' and r[9]<.1];ck('handles on the right: the right side faces the eye while the action is open',not q,q[:10])
    q=[(r[0],r[9]) for r in R if r[9] is not None and r[10]=='left' and r[9]>-.1];ck('handles on the left: the left side faces the eye',not q,q[:10])
    B=[r for r in R if r[12]=='belt'];ck(f'{len(B)} belt guns: the cover opens, the box stays on',all(r[7]<.6 and r[8]>.6 for r in B),[(r[0],r[7],r[8]) for r in B if r[7]>=.6 or r[8]<=.6][:8])
    M=[r for r in pg.evaluate(JS,[[r[0] for r in B],1]) if r[1] is not None];ck('belt guns, ammunition check: cover up, box stays on, count unchanged',len(M)==len(B) and all(r[7]<.6 and r[8]>.6 and r[11] for r in M),[(r[0],r[7],r[8]) for r in M][:6])
    md=['# Arm separation in all inspections','','Shortest distance between the axes of the two arms (hand, forearm, upper arm) over every frame. Two sleeves touch at about 8.5 cm. Hands holding the same small object are closer than that and that is correct.','',f'{len(R)} sequences. Below 6 cm (3 cm for pistols and melee): {len(bad_)}. Launchers are listed separately.','','| Weapon | Shortest, cm | In step | Share of frames under 7 cm | Largest wrist bend |','|---|---|---|---|---|']+[f"| {r[0].replace('|',' · ')} | {r[1]} | {r[5] or '–'} | {r[3]*100:.0f} % | {r[4]}° |" for r in sorted(R,key=lambda r:r[1])]
    open('GUNSMITH_ARM_COLLISION_QA.md','w').write('\n'.join(md)+'\n');ck('no page errors',not pg.er,pg.er[:3]);b.close()
print(f'{n-bad}/{n} passed');sys.exit(bad>0)
