"""Every place an actor or the player can start in the built Q6 must be free floor, and the player must be able to walk away from it.
usage: python3 q6-src/tools/spawn_check.py   (repo served on http://localhost:8797)"""
from playwright.sync_api import sync_playwright
import glob,os
CH=[os.path.basename(f) for f in sorted(glob.glob(os.path.join(os.path.dirname(__file__),'../../q6/assets/m0*.js')))];bad=n=0
JS="""async([key,data])=>{const sm=Q6.game.scene;for(const s of sm.getScenes(true))sm.stop(s.scene.key);sm.start(key,data);await new Promise(r=>setTimeout(r,450));const s=sm.getScene(key),w=s.world,P=s.player,o=[];
 const chk=(n,a)=>{if(w.blocked(a.x,a.y,5))o.push(n+' inside a solid tile at '+(a.x/16).toFixed(1)+','+(a.y/16).toFixed(1))};chk('player',P);s.enemies.forEach((e,i)=>chk('enemy '+(e.def?.id||i),e));
 const seen=new Set(),q=[[Math.floor(P.x/16),Math.floor(P.y/16)]];while(q.length){const [x,y]=q.pop(),k=x+','+y;if(seen.has(k))continue;const d=w.doors.get(y*w.w+x);if(!d&&w.isSolidTile(x,y))continue;seen.add(k);q.push([x+1,y],[x-1,y],[x,y+1],[x,y-1])}
 if(seen.size<8)o.push('player can reach only '+seen.size+' tiles');return[o,seen.size]}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':1100,'height':620});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:160]))
    pg.goto('http://localhost:8797/q6/');pg.wait_for_function("window.Q6&&Q6.game.scene.isActive('Missions')",timeout=60000);jobs=[]
    def run(name,arg,js=JS):
        global bad,n
        r=pg.evaluate(js,arg);n+=1;bad+=bool(r[0]);print('PASS' if not r[0] else 'FAIL',name,r[1],'tiles',*r[0],flush=True)
    R="{t0:Date.now(),t:0,kills:0,kos:0,alerts:0,found:[],picked:[],weapons:['none'],wpn:'none',ammo:0,hp:100,key:true,tape:%s,cp:'%s',unlocked:[],deaths:0}"
    for nm,st,rn in (('m01 apt1','apt1',None),('m01 office','office',None),('m01 office retry from room 204','office',R%('true','escape')),('m01 apt2 (return home)','apt2',None)):
        run(nm,['M01',{'stage':st,**({'run':pg.evaluate('()=>('+rn+')')} if rn else {})}])
    for f in CH:
        js=JS.replace("async([key,data])=>{","async([f,stage,at])=>{const mod=(await import('./assets/'+f)).default,key='Level',data={mod,stage,at};",1)
        for st in pg.evaluate("async f=>Object.keys((await import('./assets/'+f)).default.stages)",f):
            for at in ([None,'X'] if (f[:3],st)==('m02','building') else [None]): run(f[:3]+' '+st+(' at '+at if at else ''),[f,st,at],js)
    print(n,'starts',bad,'bad, page errors',er);b.close()
