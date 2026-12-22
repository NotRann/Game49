"""Geometry / navigation / hidden-entrance validation of every Realism map x variant x layout seed, on the real engine code.
usage: map_check.py [legacy|phaser] [seeds] [map]"""
from playwright.sync_api import sync_playwright
import sys,json
RT=sys.argv[1] if len(sys.argv)>1 else 'legacy';SEEDS=int(sys.argv[2]) if len(sys.argv)>2 else 3;ONLY=sys.argv[3] if len(sys.argv)>3 else ''
URL={'legacy':'realism.html','phaser':'realism/play.html'}[RT]
JS=r"""async([map,nv,seed])=>{const r=__rlm,W=2000,H=1240,NC=40,NX=50,NY=31,out={bad:[]};window.__sdr=0;
 const cfg=Object.assign(r.demoCfg(2),{seed,mode:'dom',map,nv});r.start(cfg);(window.RLM_SIM&&RLM_SIM.ui?RLM_SIM.ui.deploy():document.getElementById('bGo').click());
 const G=r.G(),E=r.ENV.E;out.v=E.v;if(E.v!==nv)out.bad.push('variant '+E.v);
 const sp=r.SP(),mid=q=>r.freeSpot(q[0]+q[2]/2,q[1]+q[3]/2),A=mid(sp[0]),Bp=mid(sp[1]);
 const cell=p=>Math.floor(p[1]/NC)*NX+Math.floor(p[0]/NC);
 const reach=(f,p)=>{const ci=Math.floor(p[0]/NC),cj=Math.floor(p[1]/NC);if(f[cj*NX+ci]>=0)return f[cj*NX+ci];let b=-1;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const v=f[(cj+j)*NX+ci+i];if(v>=0&&r.ray(p[0],p[1],(ci+i)*NC+20,(cj+j)*NC+20,false)&&(b<0||v<b))b=v}return b};
 const inRoom=(x,y)=>E.hid.some(h=>h.room&&x>h.room[0]&&x<h.room[0]+h.room[2]&&y>h.room[1]&&y<h.room[1]+h.room[3]);
 let f=r.navField(A[0],A[1]);const N=r.NAVG();out.cross=reach(f,Bp);if(out.cross<0)out.bad.push('spawns not connected');
 r.PTS().forEach((p,i)=>{const d=reach(f,p);if(d<0)out.bad.push('pt'+i+' unreachable');if(inRoom(p[0],p[1]))out.bad.push('pt in secret')});
 r.SITES().forEach((p,i)=>{if(reach(f,p)<0)out.bad.push('site'+i+' unreachable');if(inRoom(p[0],p[1]))out.bad.push('site in secret')});
 let free=0,un=[];for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const k=j*NX+i,x=i*NC+20,y=j*NC+20;if(N[k]||x<40||y<40||x>W-40||y>H-40||inRoom(x,y))continue;free++;if(f[k]<0)un.push([x,y])}
 out.free=free;out.un=un.length;if(un.length>free*.02)out.bad.push('unreachable cells '+un.length+' '+JSON.stringify(un.slice(0,8)));
 for(const a of G.acts){if(r.coverAt(a.x,a.y,9))out.bad.push('actor in wall');if(inRoom(a.x,a.y))out.bad.push('actor in secret')}
 // sightlines: sample both spawns against each other and the objectives
 const smp=q=>{const L=[];for(let i=0;i<4;i++)for(let j=0;j<6;j++){const x=q[0]+q[2]*(i+.5)/4,y=q[1]+q[3]*(j+.5)/6;if(!r.coverAt(x,y,12))L.push([x,y])}return L},S0=smp(sp[0]),S1=smp(sp[1]);
 let ss=0,n=0;for(const a of S0)for(const b of S1){n++;if(r.ray(a[0],a[1],b[0],b[1],false))ss++}out.spawnLOS=+(ss/n).toFixed(3);
 let so=0,m=0;for(const q of [S0,S1])for(const a of q)for(const p of r.PTS()){if(Math.hypot(a[0]-p[0],a[1]-p[1])>1000)continue;m++;if(r.ray(a[0],a[1],p[0],p[1],false))so++}out.objLOS=m?+(so/m).toFixed(3):0;
 // engagement distance: mean free sight length from reachable cells (map character metric)
 let sum=0,c=0,long=0;for(let j=1;j<NY-1;j+=2)for(let i=1;i<NX-1;i+=2){const k=j*NX+i;if(f[k]<0)continue;for(let q=0;q<8;q++){const X0=i*NC+20,Y0=j*NC+20,cc=Math.cos(q*Math.PI/4),ss2=Math.sin(q*Math.PI/4),mx=Math.min(1200,Math.abs(cc)<.01?9e9:(cc>0?W-X0:X0)/Math.abs(cc),Math.abs(ss2)<.01?9e9:(ss2>0?H-Y0:Y0)/Math.abs(ss2)),d=r.castRay(X0,Y0,q*Math.PI/4,mx,true);sum+=d;c++;if(d>500)long++}}out.sight=Math.round(sum/c);out.long=+(long/c).toFixed(2);
 out.cover=r.cover().length;out.night=!!G.night;out.fire=G.fire.length;out.smoke=G.smoke.length;out.lights=G.night?G.night.L.length:0;
 // hidden entrances: sealed -> inside unreachable; damage through dmgCover -> collision gone, route joins navigation, both sides linked
 out.hid=[];for(const h of E.hid){const side=(e)=>{const c=e.c,L=c.w>=c.h,m=[c.x+c.w/2,c.y+c.h/2];return L?[[m[0],m[1]-34],[m[0],m[1]+34]]:[[m[0]-34,m[1]],[m[0]+34,m[1]]]};
  const ends=h.room?h.ents.map(e=>side(e).find(p=>!inRoom(p[0],p[1]))):side(h.ents[0]);const o={id:h.id,type:h.type};
  for(const p of ends)if(r.coverAt(p[0],p[1],11))out.bad.push(h.id+' panel approach blocked '+p.map(Math.round));
  f=r.navField(ends[0][0],ends[0][1]);o.before=reach(f,ends[1]);
  if(h.room){const cx=h.room[0]+h.room[2]/2,cy=h.room[1]+h.room[3]/2,fs=r.navField(A[0],A[1]);if(fs[Math.floor(cy/NC)*NX+Math.floor(cx/NC)]>=0)out.bad.push(h.id+' interior reachable while sealed')}
  const bl=h.ents.every(e=>r.coverAt(e.c.x+e.c.w/2,e.c.y+e.c.h/2,0)===e.c);if(!bl)out.bad.push(h.id+' panel not solid');
  if(r.ray(ends[0][0],ends[0][1],ends[1][0],ends[1][1],false)&&!h.room)out.bad.push(h.id+' sight before opening');
  for(const e of h.ents){r.dmgCover(e.c,e.c.mhp*.5,G.p);if(!r.cover().includes(e.c))out.bad.push(h.id+' broke early');r.dmgCover(e.c,e.c.mhp*.6,G.p);if(r.cover().includes(e.c)||r.coverAt(e.c.x+e.c.w/2,e.c.y+e.c.h/2,0)===e.c)out.bad.push(h.id+' still solid')}
  if(!h.open||h.ents.some(e=>e.state!=='open'))out.bad.push(h.id+' state');
  f=r.navField(ends[0][0],ends[0][1]);o.after=reach(f,ends[1]);if(o.after<0)out.bad.push(h.id+' no route after opening');if(o.before>=0&&o.after>=o.before)out.bad.push(h.id+' opening is no shortcut '+o.before+'->'+o.after);
  // a body of radius 10 walks straight through every opening
  for(const e of h.ents){const [p,q]=side(e);for(let t=0;t<=1;t+=.05)if(r.coverAt(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,10)){out.bad.push(h.id+' opening too tight');break}}
  const near=sp.some(q=>ends.some(p=>p[0]>q[0]-150&&p[0]<q[0]+q[2]+150&&p[1]>q[1]-60&&p[1]<q[1]+q[3]+60));o.nearSpawn=near;if(near)out.bad.push(h.id+' opens into a spawn');out.hid.push(o)}
 return out}"""
tot=bad=0;rows=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_context(viewport={'width':1000,'height':620}).new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    pg.goto('http://localhost:8797/'+URL+'?n=2');pg.wait_for_function('window.__rlm&&window.__rlm.ENV');pg.wait_for_timeout(900)
    L=pg.evaluate("RLM_MAPLIST.map(k=>[k,Object.keys(__rlm.ENV.ex(k).vars)])")
    for k,vs in L:
        if ONLY and k!=ONLY: continue
        for v in vs:
            res=[pg.evaluate(JS,[k,v,s]) for s in range(1,SEEDS+1)];tot+=len(res);B=[(i+1,x) for i,r in enumerate(res) for x in r['bad']];bad+=sum(1 for r in res if r['bad']);r=res[0];rows.append((k,v,r))
            print(f"{k:12} {v:10} cover {r['cover']:3} sight {r['sight']:3} long {r['long']:.2f} spawnLOS {r['spawnLOS']} objLOS {r['objLOS']} unreach {r['un']} night {int(r['night'])} L{r['lights']} F{r['fire']} S{r['smoke']} hid {[(h['id'],h['before'],h['after']) for h in r['hid']]}"+('' if not B else '  BAD '+str(B[:5])))
    print('page errors',errs[:3]);b.close()
print('MAPCHECK',RT,tot,'layouts',bad,'with problems','PASS' if not bad and not errs else 'FAIL')
