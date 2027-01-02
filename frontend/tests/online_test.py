"""Online foundation: accounts, records, saves on two devices, bad connections. Everything runs on this computer: the Auth emulator of Firebase and online/dev/db_server.mjs, which decides with the real rules file.
No real account, project or key is touched. Start first, in online/dev after npm install: npm run auth · npm run db.   online_test.py [http://localhost:8797]"""
import sys,json,os,time,urllib.request
from playwright.sync_api import sync_playwright
U=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797';HERE=os.path.dirname(os.path.abspath(__file__));SDK=os.path.join(HERE,'../../online/dev/node_modules/firebase/');AU='http://127.0.0.1:9099';DB='http://127.0.0.1:9000';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else str(x)[:900],flush=True)
def http(m,u,b=None):
    r=urllib.request.Request(u,method=m,data=None if b is None else json.dumps(b).encode(),headers={'content-type':'application/json','Authorization':'Bearer owner'})
    with urllib.request.urlopen(r) as f:return json.loads(f.read() or 'null')
dump=lambda:http('GET',DB+'/__dump')['data']['pcm']
F='ภารุจ ตั้งเทียนทอง'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def device(ls=None,w=1280,h=800,env=True,path='/index.html',wait="guest",**k):
        c=b.new_context(viewport={'width':w,'height':h},**k);c.route('https://www.gstatic.com/firebasejs/**',lambda r:r.fulfill(path=SDK+r.request.url.split('/')[-1],content_type='text/javascript',headers={'access-control-allow-origin':'*'}))
        L={'patchSeen':'9','pcmHqSeen':'2026-12-23',**({'pcmOnEnv':json.dumps({'auth':AU,'db':DB})} if env else {}),**(ls or {})}
        c.add_init_script("window.PCM_NETREST=1;if(!localStorage.getItem('_seeded')){localStorage.setItem('_seeded','1');"+''.join(f"localStorage.setItem({json.dumps(a)},{json.dumps(v)});" for a,v in L.items())+"}")
        pg=c.new_page();pg.set_default_timeout(45000);pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:300]));pg.goto(U+path);ready(pg,wait);return pg
    def ready(pg,st):
        pg.wait_for_function("()=>document.querySelector('#pcmHQ.ui')&&window.PCM_ONLINE")
        if st:pg.wait_for_function(f"()=>PCM_ONLINE.state().st==='{st}'")
    S="PCM_ONLINE.state()"
    call=lambda pg,js:pg.evaluate("async()=>{try{const r=await ("+js+");return r===undefined?true:r}catch(e){return 'ERR '+(e.k||e)}}")
    def panel(pg,v,f,wait=None):
        if not pg.query_selector('#pcmAcc'):pg.evaluate("PCM_ONLINE.open()");pg.wait_for_selector('#pcmAcc .oa-b')
        if v:pg.wait_for_selector(f'#pcmAcc [data-v={v}]');pg.click(f'#pcmAcc [data-v={v}]')
        for k,x in f.items():pg.fill(f'#pcmAcc [name={k}]',x)
        pg.click('#pcmAcc .oa-go');pg.wait_for_function("()=>!document.querySelector('.oa-go:disabled')||document.querySelector('.oa-k')")
    http('POST',DB+'/__reset');http('DELETE',AU+'/emulator/v1/projects/demo-pcm/accounts')
    # ---- the switch, and a player who never registers
    http('POST',DB+'/__set',{'path':'pcm/meta/open','value':None});pg=device(wait='closed');ck('service not switched on: no button, no row in the settings, the game is there',pg.evaluate("document.querySelector('#hqAcc').hidden") and not pg.evaluate("G49S.open('acct'),!!document.querySelector('[data-act=online]')") and pg.evaluate("document.querySelectorAll('.hq-n').length")==5 and not pg.er,pg.er);pg.context.close()
    http('POST',DB+'/__set',{'path':'pcm/meta/open','value':True});http('DELETE',AU+'/emulator/v1/projects/demo-pcm/accounts')
    SAVE={'brWins':json.dumps({F:7}),'kd1':'{"ch":3}','pcmArena':json.dumps({'v':1,'n':5,'w':2,'opt':{'sens':1.7,'q':'low','p':'ar|M4A1'}}),'towerBest':'12','a49vol':'0.2','g49me':json.dumps({'name':'Somebody Real'}),'zzNew':'kept'}
    A=device(SAVE);snap="()=>Object.fromEntries(Object.keys(localStorage).filter(k=>!/^(pcmOn|firebase|_)/.test(k)).map(k=>[k,localStorage[k]]))"
    r=A.evaluate("[!document.querySelector('#hqAcc').hidden,JSON.parse(localStorage.brWins)['"+F+"'],localStorage.pcmOnLink||'']");ck('8 a guest: button there, save as it was, nothing sent',r==[True,7,''] and 'savemeta' not in dump(),r)
    A.evaluate('G49NET_READY.then(()=>1)');guest=http('POST',AU+'/identitytoolkit.googleapis.com/v1/projects/demo-pcm/accounts:query',{}).get('userInfo',[]);ck('one guest login for the whole page, not two',len(guest)==1,guest)
    # ---- registration
    A.click('#hqAcc');A.wait_for_selector('#pcmAcc form');ck('6 wrong password or unknown address: one and the same answer',call(A,"PCM_ONLINE.login({email:'no@x.test',pw:'password9',keep:true})")=='ERR wrong' and A.evaluate(S+'.st')=='guest')
    ck('short password, bad name, bad user name, reserved user name: refused before anything is created',[call(A,"PCM_ONLINE.register({email:'q@x.test',handle:'%s',name:'%s',pw:'%s'})"%x) for x in(('qq1','Q Q','short'),('qq1','<b>','password9'),('q!','QQ','password9'),('admin','QQ','password9'))]==['ERR weak','ERR name','ERR handle','ERR handleTaken'] and len(http('POST',AU+'/identitytoolkit.googleapis.com/v1/projects/demo-pcm/accounts:query',{})['userInfo'])==1)
    before=A.evaluate(snap);panel(A,'register',{'handle':'rann49','name':'แรนน์','email':'rann@x.test','pw':'password9'});A.wait_for_function("()=>PCM_ONLINE.state().sync.st==='done'");s=A.evaluate(S);d=dump();pid=s['me']['pid']
    ck('1 a new account: player id, user name, name, date, status',s['st']=='authed' and s['me']['handle']=='rann49' and s['me']['name']=='แรนน์' and d['players'][pid]['status']=='active' and d['names']['rann49']==pid and abs(d['players'][pid]['created']/1000-time.time())<90,s)
    users=http('POST',AU+'/identitytoolkit.googleapis.com/v1/projects/demo-pcm/accounts:query',{})['userInfo'];ck('the guest became the account, with the same login id',len(users)==1 and users[0]['localId']==guest[0]['localId'] and users[0].get('email')=='rann@x.test',users)
    after=A.evaluate(snap);ck('9, 10 not one key of the save was lost or changed',all(after.get(k)==v for k,v in before.items() if k not in('g49_shared','netNick','pcmDzLog')),[k for k,v in before.items() if after.get(k)!=v])
    J=lambda x:json.loads(d['savedata'][pid][x]);ck('the save is on the server, by shelf',json.loads(J('brawl')['brWins'])[F]==7 and J('story')['kd1']=='{"ch":3}' and J('more')['towerBest']=='12' and J('shared')['zzNew']=='kept' and json.loads(J('fps')['pcmArena'])['n']==5,list(d['savedata'][pid]))
    al=json.dumps(d,ensure_ascii=False);ck('what belongs to the device or names a person stays: sound, controls, the picked class name, e-mail, password',all(x not in al for x in('a49vol','g49me','Somebody','"sens','rann@x','password9')) and 'M4A1' in al)
    ck('no password and no token in localStorage',not A.evaluate("Object.values(localStorage).some(v=>v.includes('password9')||/eyJ[\\w-]{20,}\\./.test(v))"))
    A.keyboard.press('Escape');ck('the window closes; the button says online',not A.query_selector('#pcmAcc') and 'ออนไลน์' in A.inner_text('#hqAcc'))
    A.reload();ready(A,'authed');ck('4 still signed in after a reload',A.evaluate(S+'.me.pid')==pid and not A.er,A.er)
    ck('5b the token for our own servers names him and lives an hour',(lambda t:t['email']=='rann@x.test' and 3000<t['exp']-time.time()<3700)(A.evaluate("PCM_ONLINE.token().then(t=>JSON.parse(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))))")))
    # ---- names
    B=device();ck('7 a user name that is taken, in capitals too',[call(B,"PCM_ONLINE.free('%s')"%h) for h in('rann49','RANN49','other1')]==[False,False,True] and call(B,"PCM_ONLINE.register({email:'b@x.test',handle:'Rann49',name:'BB',pw:'password9'})")=='ERR handleTaken')
    ck('7b an e-mail that has an account',call(B,"PCM_ONLINE.register({email:'rann@x.test',handle:'bbb1',name:'BB',pw:'notmine99'})")=='ERR taken' and B.evaluate(S+'.st')=='guest')
    http('POST',DB+'/__set',{'path':f'pcm/public/{pid}/changed','value':1});ck('another display name: same id, same user name, same save',call(A,"PCM_ONLINE.rename('Zulu')")==True and A.evaluate(S+'.me')['pid']==pid and dump()['public'][pid]['name']=='Zulu' and dump()['savemeta'][pid]['brawl']['rev']>=1)
    ck('again at once: asked to wait',call(A,"PCM_ONLINE.rename('Yankee')")=='ERR soon')
    # ---- unauthorised access, straight at the server with a real login of somebody else
    call(B,"PCM_ONLINE.register({email:'b@x.test',handle:'bbb1',name:'Bravo',pw:'password9',keep:true})");B.wait_for_function("()=>PCM_ONLINE.state().st==='authed'");tk=B.evaluate("PCM_ONLINE.token()")
    r=B.evaluate("""async([t,p,D])=>{const g=x=>fetch(D+'/pcm/'+x+'.json?auth='+t).then(r=>r.status),w=(x,v)=>fetch(D+'/pcm/'+x+'.json?auth='+t,{method:'PUT',body:JSON.stringify(v)}).then(r=>r.status);return[await g('players/'+p),await g('savedata/'+p),await g('savemeta/'+p),await g('backups/'+p),await g('players'),await g('names'),await g('public/'+p),await w('savedata/'+p+'/brawl','{}'),await w('public/'+p+'/name','Hacked'),await w('players/'+p+'/status','admin'),await w('names/rann49','x'),await(fetch(D+'/pcm/public/'+p+'.json').then(r=>r.status))]}""",[tk,pid,DB]);ck('12 another player reads and writes nothing of his but the public card',r==[401]*6+[200]+[401]*5,r);B.context.close()
    # ---- a second device
    C=device({'brWins':json.dumps({F:2}),'pcmArena':json.dumps({'v':1,'n':0,'opt':{'sens':.4,'q':'high'}})})
    panel(C,None,{'email':'rann@x.test','pw':'password9'});C.wait_for_selector('#pcmAcc .oa-w,#pcmAcc .oa-k');s=C.evaluate(S);ask={a['d'] for a in s['sync']['ask'] or []}
    ck('2 signed in on another device; its own save differs: asked, nothing overwritten on either side',s['st']=='authed' and 'brawl' in ask and json.loads(C.evaluate('localStorage.brWins'))[F]==2 and json.loads(json.loads(dump()['savedata'][pid]['brawl'])['brWins'])[F]==7,s)
    C.click('#pcmAcc [data-v=pick]') if C.query_selector('#pcmAcc [data-v=pick]') else None;C.wait_for_selector('.oa-k');ck('both saves are described, none is chosen beforehand',C.evaluate("document.querySelectorAll('.oa-k input:checked').length")==0 and '7' in C.inner_text('.oa-k:has([name=d_brawl])') and C.evaluate("document.querySelector('#pcmAcc .oa-go').disabled"))
    C.click('[data-all=online]');C.click('#pcmAcc .oa-go');C.wait_for_event('load');ready(C,'authed');C.wait_for_function("()=>PCM_ONLINE.state().sync.st==='done'");o=json.loads(C.evaluate('localStorage.pcmArena'))
    ck('the online save is here; his controls and graphics on this device stay',json.loads(C.evaluate('localStorage.brWins'))[F]==7 and C.evaluate('localStorage.towerBest')=='12' and o['n']==5 and o['opt']['sens']==.4 and o['opt']['q']=='high' and o['opt']['p']=='ar|M4A1',o)
    k=C.evaluate("PCM_ONLINE.snaps()");ck('and the save from before is kept on the device',len(k)==1,k)
    # both play; the slower one is not allowed to win silently
    http('POST',DB+'/__set',{'path':f'pcm/savemeta/{pid}/brawl/at','value':1});C.evaluate("localStorage.setItem('brWins',JSON.stringify({'"+F+"':9}))");call(C,'PCM_ONLINE.sync()');d=dump();ck('played on: goes up by itself, the save before it is kept on the server',json.loads(json.loads(d['savedata'][pid]['brawl'])['brWins'])[F]==9 and pid in d.get('backups',{}) and json.loads(json.loads(d['backups'][pid]['brawl']['data'])['brWins'])[F]==7,list(d.get('backups',{})))
    A.evaluate("localStorage.setItem('brWins',JSON.stringify({'"+F+"':8}))");call(A,'PCM_ONLINE.sync()');s=A.evaluate(S+'.sync');ck('the first device played too: a question, not a loss',[a['d'] for a in s['ask'] or []]==['brawl'] and s['ask'][0]['why']=='both' and s['ask'][0]['there']['sum']['w']==9 and s['ask'][0]['here']['sum']['w']==8,s)
    http('POST',DB+'/__set',{'path':f'pcm/savemeta/{pid}/brawl/at','value':1});call(A,"PCM_ONLINE.choose({brawl:'here'})");A.wait_for_timeout(500);d=dump();ck('his answer "this device": it goes up, the other one becomes the copy',json.loads(json.loads(d['savedata'][pid]['brawl'])['brWins'])[F]==8 and json.loads(json.loads(d['backups'][pid]['brawl']['data'])['brWins'])[F]==9 and A.evaluate(S+'.sync.ask') is None)
    C.evaluate("PCM_ONLINE.snaps().then(s=>PCM_ONLINE.restore(s[0].id))");C.wait_for_event('load');ready(C,'authed');ck('back to the copy on the device',json.loads(C.evaluate('localStorage.brWins'))[F]==2);C.wait_for_timeout(2500);C.context.close()
    A.wait_for_timeout(11000);call(A,'PCM_ONLINE.sync()');q=[x['d'] for x in A.evaluate(S+'.sync.ask') or []];ck('an old copy put back on one device is new play for the other: asked again, not taken over','fps' in q or 'more' in q,q);call(A,'PCM_ONLINE.choose(%s)'%json.dumps({k:'here' for k in q}));A.wait_for_function("()=>!PCM_ONLINE.state().sync.ask")
    # ---- connection
    http('POST',DB+'/__down',{'on':True});call(A,'PCM_ONLINE.sync()');a=A.evaluate(S+'.st');A.evaluate("localStorage.setItem('brWins',JSON.stringify({'"+F+"':10}))");A.keyboard.press('Escape');A.click('.hq-n[data-k=play]');A.wait_for_timeout(600);pl=A.evaluate("!!document.querySelector('.hq-play.on')")
    ck('13 the service goes away: said so, the menu and the save work on',a=='interrupted' and pl and A.evaluate(S+'.me.name')=='Zulu',[a,pl])
    http('POST',DB+'/__down',{'on':False});http('POST',DB+'/__set',{'path':f'pcm/savemeta/{pid}/brawl/at','value':1});A.wait_for_function("()=>PCM_ONLINE.state().st==='authed'&&PCM_ONLINE.state().sync.st==='done'");ck('14 back again by itself; what was played meanwhile is sent',json.loads(json.loads(dump()['savedata'][pid]['brawl'])['brWins'])[F]==10)
    A.wait_for_timeout(6500);A.context.set_offline(True);A.wait_for_function("()=>PCM_ONLINE.state().st==='offline'");A.evaluate("PCM_ONLINE.open()");A.wait_for_selector('#pcmAcc .oa-id');t=A.inner_text('#pcmAcc');ck('no network at all: his card stays, with an explanation','Zulu' in t and 'เล่นต่อได้ตามปกติ' in t,t);A.context.set_offline(False);A.wait_for_function("()=>PCM_ONLINE.state().st==='authed'")
    # ---- the end of a session
    uid=guest[0]['localId'];http('POST',AU+'/identitytoolkit.googleapis.com/v1/projects/demo-pcm/accounts:update',{'localId':uid,'disableUser':True});A.reload();ready(A,'expired');w=A.evaluate("JSON.parse(localStorage.brWins)['"+F+"']");ck('5 the login is no longer good: said so, play goes on with the save here',w==10 and 'เข้าสู่ระบบอีกครั้ง' in A.inner_text('#hqAcc'),w)
    ck('a closed account cannot sign in',call(A,"PCM_ONLINE.login({email:'rann@x.test',pw:'password9'})")=='ERR disabled');http('POST',AU+'/identitytoolkit.googleapis.com/v1/projects/demo-pcm/accounts:update',{'localId':uid,'disableUser':False})
    call(A,"PCM_ONLINE.reset('rann@x.test')");call(A,"PCM_ONLINE.reset('nobody@x.test')");q=http('GET',AU+'/emulator/v1/projects/demo-pcm/oobCodes')['oobCodes'];ck('password recovery and address check: the letters are written, unknown addresses are not betrayed',{x['email'] for x in q if x['requestType']=='PASSWORD_RESET'}=={'rann@x.test'} and any(x['requestType']=='VERIFY_EMAIL' for x in q),q)
    A.evaluate("PCM_ONLINE.login({email:'rann@x.test',pw:'password9',keep:true})");A.wait_for_function("()=>PCM_ONLINE.state().st==='authed'");A.wait_for_event('load');ready(A,'authed')
    A.evaluate("PCM_ONLINE.open()");A.wait_for_selector('#pcmAcc [data-a=logout]');A.click('#pcmAcc [data-a=logout]');A.wait_for_event('load');ready(A,'guest');ck('3 signed out: a guest again, the save still here',A.evaluate("[localStorage.pcmOnLink||'',JSON.parse(localStorage.brWins)['"+F+"']]")==['',10])
    # somebody else signs in on the same device
    A.evaluate("PCM_ONLINE.login({email:'b@x.test',pw:'password9',keep:true})");A.wait_for_function("()=>PCM_ONLINE.state().sync.ask");s=A.evaluate(S);ck("another player on this device: the first one's progress is not taken into his account",s['me']['handle']=='bbb1' and all(x['why']=='owner' for x in s['sync']['ask']) and '10' not in dump()['savedata'].get(s['me']['pid'],{}).get('brawl','{}'),s['sync']);
    # delete
    A.evaluate("PCM_ONLINE.logout()");A.wait_for_event('load');ready(A,'guest');A.evaluate("PCM_ONLINE.login({email:'rann@x.test',pw:'password9',keep:true})");A.wait_for_event('load');ready(A,'authed')
    ck('deleting needs the password',call(A,"PCM_ONLINE.erase('wrongpass1')")=='ERR wrong');call(A,"PCM_ONLINE.erase('password9')");d=json.dumps(dump());ck('deleted: nothing of him is left on the server, his save on the device is',pid not in d and 'rann49' not in d and not any(u.get('email')=='rann@x.test' for u in http('POST',AU+'/identitytoolkit.googleapis.com/v1/projects/demo-pcm/accounts:query',{})['userInfo']) and A.evaluate("JSON.parse(localStorage.brWins)['"+F+"']")==10)
    ck('no page errors in all of this',not A.er,A.er[:3]);A.context.close()
    # ---- sizes and English
    for w,h,nm in((1280,800,'desktop'),(844,390,'phone on its side'),(390,844,'phone')):
        t=min(w,h)<600;pg=device({'pcmLang':'en'},w,h,**({'has_touch':True,'is_mobile':True} if t else {}));o=[];pg.evaluate("PCM_ONLINE.open()");pg.wait_for_selector('#pcmAcc form')
        def look(q):
            pg.wait_for_timeout(500);x=pg.evaluate("()=>{const a=document.getElementById('pcmAcc'),V=e=>e.getClientRects().length,R=e=>e.getBoundingClientRect(),th=[];const w=document.createTreeWalker(a,4);let t;while(t=w.nextNode())if(/[\\u0e00-\\u0e7f]/.test(t.textContent)&&t.parentElement.getClientRects().length)th.push(t.textContent.trim());return[document.documentElement.scrollWidth>innerWidth+1||a.firstChild.scrollWidth>a.firstChild.clientWidth+1,[...a.querySelectorAll('button')].filter(e=>V(e)&&(R(e).height<43||R(e).width<30)).map(e=>e.textContent),th,[...a.querySelectorAll('input:not([type=checkbox]):not([type=radio])')].some(i=>parseFloat(getComputedStyle(i).fontSize)<16)]}")
            if x[0] or x[1] or x[2] or x[3]:o.append([q,x])
        look('login');pg.click('[data-v=register]');look('register');pg.click('[data-v=login]');pg.click('[data-v=forgot]');look('forgot');em='s%d@x.test'%w
        call(pg,"PCM_ONLINE.register({email:'%s',handle:'size%d',name:'Size',pw:'password9'})"%(em,w));pg.wait_for_function("()=>PCM_ONLINE.state().sync.st==='done'");look('me')
        for v in('name','pass','copies','del'):pg.click(f'#pcmAcc [data-v={v}]');look(v);pg.click('#pcmAcc .oa-r [data-v=""]')
        ck(f'{nm} {w}x{h}: fits, can be pressed, English complete',not o and not pg.er,[o,pg.er[:2]]);pg.context.close()
    # ---- nothing local is asked on localhost, and the older pages still talk
    pg=device(env=False,wait='closed');ck('15 on localhost without the stand-ins the real service is left alone',pg.evaluate("document.querySelector('#hqAcc').hidden"));pg.context.close()
    b.close()
print(n,'checks',bad,'failed');sys.exit(bad>0)
