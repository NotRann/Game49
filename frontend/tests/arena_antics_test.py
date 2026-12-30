"""Joke reloads, slipping magazines, reactions, idle gestures and kill lines, in a running match (v2.1). Emulated Chromium. arena_antics_test.py [http://localhost:8797]"""
import sys,os,json
F9=os.path.join(os.path.dirname(os.path.abspath(__file__)),'arena_train_test.py');src=open(F9).read()
src=src[src.index('import sys'):src.index("    OPEN=")]
body='''
    P0="""([g,m,b])=>{window.ANTICS=1;window.GFX9=1;const o=PCM.arenafps._state().opt;o.map='yard';o.mode='tdm';o.bots=b;o.q='low';o.intro=0;o.huM=m;if(/^(hg|ln)/.test(g))o.s=g;else o.p=g;PCM.arenafps._start();afHalt();const M=A9().M;M.cd=0;M.think0=M.think;M.think=()=>{};A9().me.prot=1e9;Object.assign(A9().me,{x:0,z:14,yaw:.3,pitch:0});for(let i=0;i<50;i++)A9().step(1/60);window.R9=A9().range;window.CD9=A9().conduct;
      window.LOADG=(id)=>{const A=A9();A.load?A.load(id):0};
      /* one reload, watched: when rounds come in, when it is over, whether it fires before */
      window.ONE=(k,am,kind,brk)=>{window.LL=[];window.LR=[];R9.reset();for(let i=0;i<12;i++)A9().step(1/120);const mg=R9.state().mag;R9.setAmmo(am==='e'?0:Math.max(1,Math.floor(mg/3)));for(let i=0;i<12;i++)A9().step(1/120);const a0=R9.state().ammo,r0=R9.state().res;R9.antics({pose(){},joke:(w,L)=>{window.LL=L.slice();return kind==='joke'&&L.includes(k)?k:''},real:(w,L)=>{window.LR=L.slice();return kind==='real'&&L.includes(k)?k:''},slip:()=>kind==='slip'?{k,X:.42}:''});R9.reload(0,0);let t=0,inn=null,early=0,mx=0,fx=0;const q=R9.antic();for(let i=0;i<2600&&R9.state().st==='reload';i++){if(brk&&t>brk)break;A9().step(1/120);t+=1/120;const s=R9.state();if(inn==null&&s.ammo>a0)inn=+t.toFixed(3);mx=Math.max(mx,s.ammo);fx=Math.max(fx,R9.antic().fx)}const s=R9.state();const o={k:q.k,kind:q.kind,inn,end:+t.toFixed(3),ammo:s.ammo,res:s.res,a0,r0,mx,fx,st:s.st,mag:s.mag};R9.antics(null);return o}}"""
    JK=['keep','swap','magic','juggle','repair','spin','air','pocket','wrong','slap','post','look','force','flip','show','where','poof','shells']
    RL=['check','hard','again','iraqi','well','low','tuck','tug','box','lid','palm','saddle','rest']
    def play(g,m=1,b=1):
        pg=go(640,360,False);pg.evaluate(P0,[g,m,b])
        if g[:2] in('hg','ln'): pg.evaluate("()=>{R9.show(1);for(let i=0;i<120;i++)A9().step(1/60)}")
        return pg
    tot={};rtot={};irq=[];wrg=[];rw=[];none={}
    GUNS=GUNLIST
    for g in GUNS:
        pg=play(g);fit=None
        for am in ('h','e'):
            z0=pg.evaluate("a=>ONE('',a,'')",am);has=pg.evaluate("window.LL");hr=pg.evaluate("window.LR")
            for k in has:
                q=pg.evaluate("([k,a])=>ONE(k,a,'joke')",[k,am]);tot[k]=tot.get(k,0)+1
                if q['k']!=k or abs((q['inn'] or 0)-(z0['inn'] or 0))>.02 or abs(q['end']-z0['end'])>.02 or q['ammo']!=z0['ammo'] or q['res']!=z0['res'] or q['st']!='idle': wrg.append([g,am,k,z0,q])
            if not has: none[g+' '+am]=1
            for k in hr:
                q=pg.evaluate("([k,a])=>ONE(k,a,'real')",[k,am]);rtot[k]=rtot.get(k,0)+1
                if k=='iraqi' and g not in irq: irq.append(g)
                if q['k']!=k or q['kind']!='real' or abs((q['inn'] or 0)-(z0['inn'] or 0))>.02 or abs(q['end']-z0['end'])>.02 or q['ammo']!=z0['ammo'] or q['res']!=z0['res'] or q['st']!='idle': rw.append([g,am,k,z0,q])
            print('   ',g,am,'%.2f s'%z0['end'],len(has),'jokes',len(hr),'variants',flush=True)
        if pg.er: wrg.append([g,pg.er[:2]])
        pg.close()
    ck('every joke that fits, %d guns, half full and empty: rounds in, end of the reload and ammunition to the hundredth as without it (%d reloads)'%(len(GUNS),sum(tot.values())),not wrg,wrg[:4]);print('    without any:',list(none))
    ck('each of the %d kinds was played'%len(JK),all(tot.get(k) for k in JK),tot)
    ck('every realistic variant that fits: the same to the hundredth (%d reloads)'%sum(rtot.values()),not rw,rw[:4]);ck('each of the %d variants was played'%len(RL),all(rtot.get(k) for k in RL),rtot)
    ck('magazine against magazine only on guns with a lever in front of the trigger guard',set(irq)>={'ar|AK-47'} and not set(irq)&{'ar|Colt M4A1','sn|Barrett M82','smg|FN P90 (MW19)','hg|Glock 17','mk|KAC SR-25 (BO6)','ar|Steyr AUG A3'},irq)
    pg=play('ar|Colt M4A1')
    r=pg.evaluate("""()=>{const o=[],R=(k,j,s)=>{R9.reset();for(let i=0;i<12;i++)A9().step(1/120);const nm=R9.tryAntic(j,k,s);let t=0,inn=0;const a=R9.state().ammo;while(R9.state().st==='reload'&&t<9){A9().step(1/120);t+=1/120;if(!inn&&R9.state().ammo>a)inn=+t.toFixed(3)}return [nm,+t.toFixed(3),inn,R9.state().ammo,R9.antic().fx]};R9.antics(CD9);const z=R('check','real');for(const s of ['clean','past','hard','two','slow'])o.push([s,...R('force','joke',s)]);return {z,o}}""")
    ck('the called magazine, all five endings: same time, same rounds, gun back in place',all(x[1] and abs(x[2]-r['z'][1])<.02 and abs(x[3]-r['z'][2])<.02 and x[4]==r['z'][3] and x[5]==0 for x in r['o']),r)
    r=pg.evaluate("""()=>{const o=[];const go=(an,am)=>{R9.reset();for(let i=0;i<12;i++)A9().step(1/120);R9.setAmmo(am);for(let i=0;i<12;i++)A9().step(1/120);R9.antics(an);R9.reload(0,0);let m=0,t=0;while(R9.state().st==='reload'&&t<9){A9().step(1/120);t+=1/120;m=Math.max(m,R9.state().parts.magd)}return +m.toFixed(1)};for(const am of [0,5,20,29])o.push([am,go(null,am),go({pose(){},joke:()=>'',real:()=>'',slip:()=>''},am)]);R9.antics(CD9);return o}""")
    ck('nothing drawn: the plain change is exactly the plain change, the magazine leaves the gun',all(x[1]>4 and abs(x[1]-x[2])<1 for x in r),r)
    r=pg.evaluate("""()=>{const s=PCM.arenafps._state().opt,o={},L=['keep','swap','magic','juggle'],w={id:'ar|Colt M4A1'};CD9.force(null);s.huM=1;s.huJ=1;const p=()=>{let n=0;const S={};for(let i=0;i<20000;i++){const k=CD9.joke(w,L);if(k){n++;S[k]=1}}return [n/20000,Object.keys(S)]};o.f=[0,1,2].map(f=>{s.huF=f;return p()[0]});s.huF=0;s.huX=['keep','swap','magic'];o.x=p()[1];s.huX=L.slice();o.all=p()[0];s.huX=[];const R=['check','hard','low','well','again'];const v=()=>{let n=0,rep=0,l='';for(let i=0;i<8000;i++){const k=CD9.real(w,R);if(k){n++;if(k===l)rep++}l=k}return [n/8000,rep]};s.huV=1;o.v=[0,1,2].map(a=>{s.huA=a;return v()});s.huV=0;o.off=v();s.huV=1;s.huA=2;return o}""")
    ck('settings of the draw: jokes in 10, 20, 35 of a hundred; single ones can be taken out, all of them too; variety low, normal, high or none, nothing twice running',all(abs(a-c)<.015 for a,c in zip(r['f'],[.1,.2,.35])) and r['x']==['juggle'] and r['all']==0 and all(abs(a[0]-c)<.025 and a[1]==0 for a,c in zip(r['v'],[.3,.55,.8])) and r['off']==[0,0],r);pg.close()
    pg=play('ar|Colt M4A1')
    r=pg.evaluate("""()=>{const o=[];const n=ONE('','h','');for(const k of ['out','pass','miss','grab','gone']){const q=ONE(k,'h','slip');o.push([k,q.k,+(q.end-n.end).toFixed(2),+(q.inn-n.inn).toFixed(2),q.ammo===n.ammo&&q.res===n.res,q.st])}return o}""")
    ck('five ways to lose a magazine: each 0.42 s longer, the rounds as much later, ammunition the same',all(x[0]==x[1] and .39<=x[2]<=.45 and .39<=x[3]<=.45 and x[4] and x[5]=='idle' for x in r),r)
    r=pg.evaluate("""()=>{const o=[];/* no way round the delay: pressing the trigger, asking again, changing guns */
      const n=ONE('','h','');for(const how of ['fire','again','swap']){R9.reset();R9.setAmmo(8);for(let i=0;i<10;i++)A9().step(1/120);R9.antics({pose(){},joke:()=>'',slip:()=>({k:'pass',X:.42})});R9.reload(0,0);let t=0,first=null,done=0;for(let i=0;i<900;i++){A9().step(1/120);t+=1/120;if(how==='fire'){R9.trigger(i%2===0)}if(how==='again'&&i%25===0&&i>70)R9.reload(0,0);if(how==='swap'&&i===150){R9.show(1)}if(how==='swap'&&i===230){R9.show(0)}const s=R9.state();if(first==null&&s.ammo>8)first=+t.toFixed(2);if(!done&&s.st!=='reload'){done=+t.toFixed(2);if(how!=='swap')break}}R9.trigger(false);const s=R9.state();o.push([how,first,done,s.ammo,R9.antic().props,R9.antic().fx,n.inn])}R9.antics(null);return o}""")
    ck('trigger or a second press do not shorten it; changing guns breaks it off, nothing gained and nothing left behind',r[0][1]>=r[0][6]+.39 and r[1][1]>=r[1][6]+.39 and r[2][3]<=8 and r[2][5]==0,r)
    r=pg.evaluate("""()=>{const A=A9(),o={};R9.reset();R9.setAmmo(8);R9.antics(CD9);CD9.force({slip:'gone'});for(let i=0;i<10;i++)A.step(1/60);R9.reload(0,0);let mx=0;for(let i=0;i<100;i++){A.step(1/60);mx=Math.max(mx,R9.antic().props)}o.fell=mx;o.n=CD9.log.slip;for(let i=0;i<200;i++)A.step(1/60);o.left=R9.antic().props;/* he dies in the middle */R9.reset();R9.setAmmo(8);R9.reload(0,0);for(let i=0;i<75;i++)A.step(1/60);o.mid=R9.antic();A.me.prot=0;A.me.hp=1;A.M.hurt(A.me,A.M.P[1],500,'ar|Colt M4A1');o.dead=A.me.dead>0;CD9.force(null);for(let i=0;i<500&&A.me.dead>0;i++)A.step(1/60);for(let i=0;i<120;i++)A.step(1/60);o.back=A.me.dead<=0;o.st=R9.state().st;o.fx=R9.antic().fx;o.props=R9.antic().props;o.am=R9.state().ammo===R9.state().mag||R9.state().ammo>=R9.state().mag;return o}""")
    ck('the magazine falls and is gone afterwards; death in the middle, then a new life: nothing is left, the gun is full',r['fell']>=1 and r['n']>=1 and r['left']==0 and r['dead'] and r['back'] and r['st']=='idle' and r['fx']==0 and r['props']==0 and r['am'],r)
    # chance, by the real dice of the match
    r=pg.evaluate("""()=>{const o={};const L=['keep','swap','magic','juggle'];CD9.force(null);const run=(mode,joke)=>{const s=PCM.arenafps._state().opt;s.huM=mode;s.huJ=joke;let n=0,rep=0,last='';for(let i=0;i<20000;i++){const k=CD9.joke({},L);if(k){n++;if(k===last)rep++;last=k}}return [n/20000,rep]};o.sub=run(1,1);o.chaos=run(2,1);o.off=run(0,1);o.no=run(1,0);const s=PCM.arenafps._state().opt;s.huM=1;s.huJ=1;const me=A9().me;const slips=(set)=>{let n=0,two=0,w=0;for(let i=0;i<20000;i++){Object.assign(me,set);const q=CD9.slip();if(q){n++;if(w)two++;w=1}else w=0}return [n/20000,two]};s.huP=1;me.hp=100;o.calm=slips({hp:100,prs:0});o.hot=slips({hp:30,prs:.5});o.very=slips({hp:30,prs:.9});s.huB=0;o.bf=slips({hp:30,prs:.9});s.huB=1;me.prs=0;me.hp=100;return o}""")
    ck('one reload in ten in both modes, never the same twice, none when off or switched off',.09<r['sub'][0]<.11 and .09<r['chaos'][0]<.11 and r['sub'][1]==0 and r['off'][0]==0 and r['no'][0]==0,r)
    ck('slips: never in quiet, up to 3 % in a fight, up to 5 % in a bad one, never two running, none when switched off',r['calm'][0]==0 and .015<r['hot'][0]<.034 and r['hot'][0]<r['very'][0]<.052 and r['very'][1]==0 and r['bf'][0]==0,r)
    # reactions
    r=pg.evaluate("""()=>{const A=A9(),M=A.M,me=A.me,o={};R9.reset();R9.antics(CD9);for(let i=0;i<30;i++)A.step(1/60);const H=()=>R9.where();const h0=H();M.say('near',{i:0,a:1,p:[me.x,me.y+1.5,me.z],d:.4,from:[0,1,0]});let d=0;for(let i=0;i<30;i++){A.step(1/60);o.near=o.near||CD9.now().hit;const h=H();d=Math.max(d,Math.hypot(h[0]-h0[0],h[1]-h0[1]))}o.dn=+d.toFixed(4);o.far=0;for(let i=0;i<40;i++)A.step(1/60);M.say('near',{i:0,a:1,p:[me.x,me.y+1.5,me.z],d:1.6,from:[0,1,0]});for(let i=0;i<5;i++){A.step(1/60);if(CD9.now().hit)o.far=1}
      const yp=[me.yaw,me.pitch];M.say('boom',{p:[me.x+3,me.y,me.z],r:5});let b=0;for(let i=0;i<50;i++){A.step(1/60);o.boom=o.boom||CD9.now().hit;const h=H();b=Math.max(b,Math.hypot(h[0]-h0[0],h[1]-h0[1]))}o.db=+b.toFixed(3);o.aim=me.yaw===yp[0]&&me.pitch===yp[1];
      /* sights up: nothing moves the picture */A.ads(true);for(let i=0;i<60;i++)A.step(1/60);const a0=H();M.say('near',{i:0,a:1,p:[me.x,me.y+1.5,me.z],d:.2,from:[0,1,0]});let q=0;for(let i=0;i<20;i++){A.step(1/60);const h=H();q=Math.max(q,Math.hypot(h[0]-a0[0],h[1]-a0[1]))}o.ads=+q.toFixed(4);A.ads(false);for(let i=0;i<40;i++)A.step(1/60);
      /* the trigger is answered at once in the middle of a reaction */M.say('boom',{p:[me.x+2,me.y,me.z],r:5});for(let i=0;i<4;i++)A.step(1/60);const s0=R9.state().shots;A.trigger(true);let f=0;for(let i=0;i<12&&R9.state().shots===s0;i++){A.step(1/60);f++}A.trigger(false);o.fire=f;return o}""")
    ck('near miss and blast move the gun, a bullet far off does not; the aim is not touched, with sights up nothing moves, the trigger answers at once',r['near']=='near' and r['dn']>.004 and not r['far'] and r['boom']=='blast' and r['db']>.03 and r['aim'] and r['ads']<.004 and r['fire']<=2,r)
    r=pg.evaluate("""()=>{const A=A9(),me=A.me,o={seen:{}};R9.reset();Object.assign(me,{x:0,z:14,vx:0,vz:0,hp:100,prs:0});for(let i=0;i<60*240;i++){A.step(1/60);const k=CD9.now().idle;if(k)o.seen[k]=(o.seen[k]||0)+1}o.n=CD9.log.idle;CD9.idle('dance');for(let i=0;i<20;i++)A.step(1/60);o.on=CD9.now().idle;A.inp.mz=1;let f=0;for(let i=0;i<30&&CD9.now().idle;i++){A.step(1/60);f++}A.inp.mz=0;o.stop=f;for(let i=0;i<60;i++)A.step(1/60);CD9.idle('watch');for(let i=0;i<20;i++)A.step(1/60);const s0=R9.state().shots;A.trigger(true);let g=0;for(let i=0;i<12&&R9.state().shots===s0;i++){A.step(1/60);g++}A.trigger(false);o.fire=g;o.st=R9.state().st;return o}""")
    ck('four minutes of doing nothing: gestures now and then, several kinds; a step or the trigger ends them at once',10<=r['n']<=26 and len(r['seen'])>=4 and r['on']=='dance' and r['stop']<=2 and r['fire']<=2,r)
    ck('no page errors',not pg.er,pg.er[:3]);pg.close()
    # bots: nine for ninety seconds, chaos and hard pressed
    pg=play('ar|Colt M4A1',2,9)
    r=pg.evaluate("""()=>{const A=A9(),M=A.M,o={antic:{},slip:0,X:[]};M.think=M.think0;A.me.prot=1e9;const say=M.say.bind(M);M.say=(k,x)=>{if(k==='antic'&&x.i){o.antic[x.kind+':'+x.q]=(o.antic[x.kind+':'+x.q]||0)+1;if(x.kind==='slip')o.X.push(x.X)}return say(k,x)};for(let i=0;i<60*90;i++){for(const b of M.P)if(b.i&&i%90===0)b.prs=.9;A.step(1/60)}o.k=M.A+M.B;o.props=CD9.now().props;CD9.force({joke:'spin'});return o}""")
    ck('computer players: jokes and slips happen to them too, once for everybody, slips 0.3 to 0.5 s; the match goes on',sum(r['antic'].values())>=1 and all(.3<=x<=.5 for x in r['X']) and r['k']>5 and not pg.er,[r,pg.er[:2]]);pg.close()
    # settings: shown, kept after a restart
    pg=go(1280,720,False);pg.evaluate("()=>{const d=document.createElement('div');d.id='zz';PCM.arenafps._start&&0}")
    pg.evaluate("()=>{const e=[...document.querySelectorAll('.af-nav [data-tb9]')].find(x=>/set|op/.test(x.dataset.tb9));e&&e.click()}");nq=pg.evaluate("document.querySelectorAll('.ant-d9 [data-op]').length")
    r=pg.evaluate("()=>{const q=document.querySelector('.ant-d9 [data-op=huM]'),c=document.querySelector('.ant-d9 [data-op=huB]');const v0=q.value,c0=c.checked;q.value='2';q.dispatchEvent(new Event('input',{bubbles:true}));c.checked=false;c.dispatchEvent(new Event('input',{bubbles:true}));const o=JSON.parse(localStorage.pcmArena).opt;return [v0,c0,o.huM,o.huB]}")
    ck('settings: nine, subtle and slips on at first, what is chosen is kept',nq==9 and r==['1',True,2,0],[nq,r]);b.close()
print(n,'checks',bad,'failed');sys.exit(1 if bad else 0)
'''
G=['ar|Colt M4A1','ar|AK-47','ar|Steyr AUG A3','ar|FN FAL','smg|HK MP5A3','smg|FN P90 (MW19)','lmg|FN Minimi / M249','lmg|RPK','sn|Barrett M82','mk|KAC SR-25 (BO6)','sg|Remington 870','sg|Saiga-12','hg|Glock 17','hg|Python (MW19)','ln|RPG-7']
exec(src+body.replace('GUNLIST',json.dumps(G)))
