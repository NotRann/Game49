"""Friends, presence, messages and party between real test accounts, each in a browser of its own, through a server that decides with the real rules file. Nothing is put into a list by the test itself.
Start first, in online/dev: npm run auth · npm run db.   social_test.py [http://localhost:8797]"""
import sys,json,os,time,urllib.request
from playwright.sync_api import sync_playwright
U=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797';HERE=os.path.dirname(os.path.abspath(__file__));SDK=os.path.join(HERE,'../../online/dev/node_modules/firebase/');AU='http://127.0.0.1:9099';DB='http://127.0.0.1:9000';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else str(x)[:900],flush=True)
def http(m,u,b=None):
    with urllib.request.urlopen(urllib.request.Request(u,method=m,data=None if b is None else json.dumps(b).encode(),headers={'content-type':'application/json','Authorization':'Bearer owner'})) as f:return json.loads(f.read() or 'null')
soc=lambda p='':(lambda v:[v:=(v or {}).get(k) for k in p.split('/') if k] and v or v)(http('GET',DB+'/__dump')['data']['pcm'].get('social',{}))
put=lambda p,v:http('POST',DB+'/__set',{'path':'pcm/social/'+p,'value':v})
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);http('POST',DB+'/__reset');http('DELETE',AU+'/emulator/v1/projects/demo-pcm/accounts')
    def dev(w=1280,h=800,ls=None,**k):
        c=b.new_context(viewport={'width':w,'height':h},**k);c.route('https://www.gstatic.com/firebasejs/**',lambda r:r.fulfill(path=SDK+r.request.url.split('/')[-1],content_type='text/javascript',headers={'access-control-allow-origin':'*'}))
        c.add_init_script("if(!localStorage.getItem('_seeded')){localStorage.setItem('_seeded','1');"+''.join(f"localStorage.setItem({json.dumps(a)},{json.dumps(v)});" for a,v in {'patchSeen':'9','pcmHqSeen':'2026-12-23','pcmOnEnv':json.dumps({'auth':AU,'db':DB}),**(ls or {})}.items())+"}");return c
    def page(c,path='/index.html'):
        pg=c.new_page();pg.set_default_timeout(30000);pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:300]));pg.goto(U+path);pg.wait_for_function("()=>window.PCM_ONLINE&&window.PCM_SOCIAL");return pg
    def player(hd,name,**k):
        pg=page(dev(**k));pg.wait_for_function("()=>PCM_ONLINE.state().st==='guest'&&document.querySelector('#pcmHQ.ui')");pg.evaluate("([h,n])=>PCM_ONLINE.register({email:h+'@x.test',handle:h,name:n,pw:'password9',keep:true})",[hd,name]);on(pg);return pg
    def on(pg):pg.wait_for_function("()=>PCM_SOCIAL.state().on&&PCM_SOCIAL.state().line")
    S="PCM_SOCIAL.state()";call=lambda pg,js:pg.evaluate("async()=>{try{const r=await ("+js+");return r===undefined?true:r}catch(e){return 'ERR '+(e.k||e)}}")
    def till(pg,js,ms=9000):
        try:pg.wait_for_function("()=>{const s=PCM_SOCIAL.state();return "+js+"}",timeout=ms);return True
        except Exception:return False
    A=player('anna49','Anna');B=player('ben49','Ben');C=player('cara49','Cara');ia,ib,ic=[x.evaluate(S+'.me') for x in(A,B,C)];pages=(A,B,C)
    ck('three accounts, no friends, no messages, nobody invented',all(x.evaluate(f"(s=>s.friends.length+s.in.length+s.out.length+s.recent.length+s.notes.length+s.invites.length+s.unread)({S})")==0 for x in pages) and len({ia,ib,ic})==3)
    # ---- finding and asking
    ck('1 they find each other: user name, with @ and capitals, player id; not found; not a name',[call(A,"PCM_SOCIAL.find('%s')"%q) for q in('ben49','@Ben49',ib,'nobody9','a b')]==[ib,ib,ib,None,'ERR handle'])
    A.click('#hqSoc');A.click('[data-t=search]');A.fill('#pcmSoc [name=q]','ben49');A.keyboard.press('Enter');A.wait_for_selector('#pcmSoc [data-a=ask]');A.click('#pcmSoc [data-a=ask]');got=till(B,'s.in.length===1');nt=B.inner_text('#pcmSoN') if B.query_selector('#pcmSoN') else '';B.wait_for_timeout(400);nt=B.inner_text('#pcmSoN')
    ck('2 a request, by the buttons; the other sees it at once, with the name',got and 'Anna' in nt and till(B,"s.in[0].name==='Anna'&&s.unread===1") and '1' in B.inner_text('#hqSoc em'),nt)
    ck('3 asking twice, asking oneself, asking somebody deleted',[call(A,"PCM_SOCIAL.ask('%s')"%q) for q in(ib,ia,'p'+'z'*20)]==['ERR pending','ERR self','ERR cant'])
    B.click('#pcmSoN [data-a=accept]');ck('accepted from the notice: friends on both sides, the first one is told',till(A,"s.friends.length===1&&s.friends[0].name==='Ben'&&s.out.length===0&&s.notes.some(n=>n.k==='acc')") and till(B,"s.friends.length===1&&s.in.length===0"))
    call(C,f"PCM_SOCIAL.ask('{ia}')");till(A,'s.in.length===1');call(A,f"PCM_SOCIAL.decline('{ic}')");ck('declined; asked again and taken back',till(C,'s.out.length===0') and call(C,f"PCM_SOCIAL.ask('{ia}')")==True and till(C,'s.out.length===1') and call(C,f"PCM_SOCIAL.cancel('{ia}')")==True and till(A,'s.in.length===0'))
    call(C,f"PCM_SOCIAL.ask('{ia}')");till(A,'s.in.length===1');call(A,f"PCM_SOCIAL.ask('{ic}')");ck('two who ask each other are friends',till(A,'s.friends.length===2') and till(C,'s.friends.length===1'))
    # ---- presence
    ck('6 online: seen by the friend, not by a stranger',till(A,f"s.friends.find(p=>p.pid==='{ib}').st==='on'") and B.evaluate(f"PCM_SOCIAL.who('{ic}').st")=='off' and B.evaluate("([t,p,D])=>fetch(D+'/pcm/social/presence/'+p+'.json?auth='+t).then(r=>r.status)",[B.evaluate('PCM_ONLINE.token()'),ic,DB])==401)
    B.evaluate("PCM.launcher.launch?0:0;document.querySelector('.hq-n[data-k=operators]').click()");B.evaluate("window.PCM_PAGE='fps'");ck('in the game, and where',till(A,f"(p=>p.st==='game'&&p.in==='fps')(s.friends.find(p=>p.pid==='{ib}'))"));B.evaluate("delete window.PCM_PAGE;PCM_SOCIAL.busy(true)");x=till(A,f"s.friends.find(p=>p.pid==='{ib}').st==='busy'");B.evaluate("PCM_SOCIAL.busy(false)");ck('busy, and back',x and till(A,f"s.friends.find(p=>p.pid==='{ib}').st==='on'"))
    call(B,"PCM_SOCIAL.pref('pres','none')");x=till(A,f"s.friends.find(p=>p.pid==='{ib}').st==='off'");ck('hidden from everybody: nothing is even written',x and not (soc('presence') or {}).get(ib));call(B,"PCM_SOCIAL.pref('pres','friends')")
    till(B,"s.prefs.pres==='friends'");B2=page(B.context);on(B2);B2.wait_for_timeout(1500);two=len((soc('presence') or {}).get(ib,{}));A.reload();on(A);x=till(A,f"s.friends.find(p=>p.pid==='{ib}').st==='on'");B2.close();A.wait_for_timeout(900);ck('two pages of one player; one is closed: still online',two==2 and x and till(A,f"s.friends.find(p=>p.pid==='{ib}').st==='on'"),two)
    st=B.context.storage_state(indexed_db=True);B.close();ck('7 the browser is closed: offline, by the server',till(A,f"s.friends.find(p=>p.pid==='{ib}').st==='off'") and not (soc('presence') or {}).get(ib))
    B=page(dev(storage_state=st));on(B);ck('12 back: friends are there, online again',till(B,"s.friends.length===1") and till(A,f"s.friends.find(p=>p.pid==='{ib}').st==='on'"))
    # ---- party
    call(A,'PCM_SOCIAL.make()');ck('8 a party: one member, the leader, room for four',till(A,"s.party&&s.party.n===1&&s.party.mine&&s.party.cap===4&&s.party.members[0].lead"));ck('a second one: no',call(A,'PCM_SOCIAL.make()')=='ERR inparty')
    ck('a stranger cannot be invited',call(B,f"PCM_SOCIAL.invite('{ic}')")=='ERR cantInvite');call(B,'PCM_SOCIAL.leave()');B.wait_for_timeout(3000)
    call(A,f"PCM_SOCIAL.invite('{ib}')");till(B,'s.invites.length===1');B.wait_for_selector('#pcmSoN [data-a=join]');ck('9 invited; the party is not joined before he says so',B.evaluate(S+'.party') is None);B.click('#pcmSoN [data-a=join]');ck('joined, seen by both, the invitation is used up',till(A,'s.party.n===2') and till(B,"s.party&&s.party.n===2&&!s.party.mine&&s.invites.length===0"))
    call(B,f"PCM_SOCIAL.ask('{ic}')");till(C,'s.in.length===1');call(C,f"PCM_SOCIAL.accept('{ib}')");till(B,'s.friends.length===2');ck('a member invites too',call(B,f"PCM_SOCIAL.invite('{ic}')")==True and till(C,'s.invites.length===1'));pid=A.evaluate(S+'.party.id');ck('declined invitation',call(C,f"PCM_SOCIAL.declineInv('{pid}')")==True and till(C,'s.invites.length===0'));put(f'invites/{ic}',None)
    call(A,f"PCM_SOCIAL.invite('{ic}')");till(C,'s.invites.length===1');call(C,f"PCM_SOCIAL.join('{pid}')");ck('three in the party',all(till(x,'s.party&&s.party.n===3') for x in(A,B,C)))
    call(B,'PCM_SOCIAL.ready(true)');x=till(A,f"s.party.members.find(m=>m.pid==='{ib}').ready");call(A,"PCM_SOCIAL.setMode('brawl')");ck('ready is seen; another mode asks again',x and till(B,"s.party.mode==='brawl'&&!s.party.members.some(m=>m.ready)"))
    ck('11 what only the leader may do, asked by a member: here and straight at the server',call(B,"PCM_SOCIAL.setCap(8)")=='ERR notLeader' and call(B,f"PCM_SOCIAL.kick('{ic}')")=='ERR notLeader' and B.evaluate("async([t,y,c,D])=>{const w=(p,v)=>fetch(D+'/pcm/social/parties/'+y+'/'+p+'.json?auth='+t,{method:'PUT',body:JSON.stringify(v)}).then(r=>r.status);return[await w('leader',c),await w('cap',8),await w('members/'+c,null),await w('mode','fps')]}",[B.evaluate('PCM_ONLINE.token()'),pid,ib,DB])==[401]*4)
    call(A,f"PCM_SOCIAL.giveLead('{ib}')");ck('10 the lead is handed over; he is told',till(B,"s.party.mine&&s.notes.some(n=>n.k==='lead')") and till(A,"!s.party.mine"));call(B,f"PCM_SOCIAL.kick('{ic}')");ck('put out: told, free again',till(C,"!s.party&&s.notes.some(n=>n.k==='kick')") and till(A,'s.party.n===2') and call(C,'PCM_SOCIAL.make()')==True);call(C,'PCM_SOCIAL.leave()');ck('the last one out closes the party',till(C,'!s.party') and len(soc('parties'))==1,soc('parties'))
    # ---- the leader's line breaks
    st=B.context.storage_state(indexed_db=True);B.close();x=till(A,f"s.party.members.find(m=>m.pid==='{ib}').gone");lead0=A.evaluate(S+'.party.leader');put(f'parties/{pid}/members/{ib}/off',int(time.time()*1000)-61500);ck('the leader is gone: shown at once, the lead passes after a minute',x and lead0==ib and till(A,'s.party.mine',15000))
    B=page(dev(storage_state=st));on(B);ck('12 he comes back into the same party, as a member',till(B,f"s.party&&s.party.id==='{pid}'&&!s.party.mine") and till(A,f"!s.party.members.find(m=>m.pid==='{ib}').gone"))
    http('POST',DB+'/__cut',{});B.wait_for_timeout(400);ck('all lines break and come back: same friends, same party, online',till(B,"s.line&&s.friends.length===2&&s.party&&s.party.n===2",20000) and till(A,f"s.line&&s.friends.find(p=>p.pid==='{ib}').st==='on'&&!s.party.members.some(m=>m.gone)",20000))
    # ---- other pages of the game, and the older modes
    B.goto(U+'/dungeon.html');B.wait_for_function("()=>window.PCM_SOCIAL&&PCM_SOCIAL.state().line");ck('14 into a page of its own: still signed in, still in the party, "in the game"',till(B,"s.party&&s.party.n===2") and till(A,f"(p=>p.st==='game'&&p.in==='more')(s.friends.find(p=>p.pid==='{ib}'))"));B.goto(U+'/index.html');on(B);till(B,'s.party')
    # ---- met, block, report, settings
    ck('9b people met are those one was in a party with',till(A,"s.recent.length===2") and set(A.evaluate(S+'.recent.map(p=>p.pid)'))=={ib,ic});call(A,'PCM_SOCIAL.leave()');till(B,'s.party.mine')
    ck('4 friend removed: on both sides',call(A,f"PCM_SOCIAL.unfriend('{ic}')")==True and till(A,'s.friends.length===1') and till(C,f"!s.friends.some(p=>p.pid==='{ia}')"))
    call(A,f"PCM_SOCIAL.block('{ib}')");x=till(B,f"!s.friends.some(p=>p.pid==='{ia}')");ck('5 blocked: no request, no invitation, no presence, and he is not told why',x and call(B,f"PCM_SOCIAL.ask('{ia}')")=='ERR cant' and call(B,f"PCM_SOCIAL.invite('{ia}')")=='ERR cantInvite' and B.evaluate(f"PCM_SOCIAL.who('{ia}').st")=='off' and not A.evaluate(S+'.in.length'));ck('and unblocked',call(A,f"PCM_SOCIAL.unblock('{ib}')")==True and till(A,'s.blocks.length===0') and call(B,f"PCM_SOCIAL.ask('{ia}')")==True)
    call(C,"PCM_SOCIAL.pref('req','none')");ck('"nobody may ask me"',till(C,"s.prefs.req==='none'") and call(A,f"PCM_SOCIAL.ask('{ic}')")=='ERR cant');ck('a report is written down on the server, once a day for one player; it can be read by none of them',call(A,f"PCM_SOCIAL.report('{ic}','name','test')")==True and call(A,f"PCM_SOCIAL.report('{ic}','name','again')")=='ERR reported' and soc('reports')[ic][ia]['cat']=='name')
    k=A.evaluate(S+'.notes.length');A.reload();on(A);ck('13 messages are still there after a reload',k>0 and till(A,f's.notes.length==={k}'));A.evaluate("PCM_SOCIAL.open('inbox')");ck('and are read when they have been looked at',till(A,"s.notes.every(n=>n.at<=(s.prefs.seen||0))"))
    ck('15 the account and the save are as they were',A.evaluate("PCM_ONLINE.state().st")=='authed' and A.evaluate("PCM_ONLINE.state().sync.st") in('done','wait','busy'),A.evaluate('PCM_ONLINE.state()'))
    er=call(B,"PCM_ONLINE.erase('password9')");B.wait_for_timeout(500);d=json.dumps(http('GET',DB+'/__dump')['data']['pcm']);s=json.loads(d)['social'];ck('an account is deleted: gone from every list, the others go on',not any(ib in (s.get(k) or {}) for k in('friends','requests','sent','prefs','notes','memberOf','limits','presence')) and not any(ib in v for v in(s.get('friends') or {}).values()) and till(C,f"!s.friends.some(p=>p.pid==='{ib}')"),[er,[k for k in s if ib in json.dumps(s[k])]])
    ck('no page errors',not any(x.er for x in(A,B,C)),[x.er[:2] for x in(A,B,C)]);[x.context.close() for x in(A,B,C)]
    # ---- sizes and English, with a full panel
    M=player('max49','Max');im=M.evaluate(S+'.me')
    for i,(w,h,nm) in enumerate(((1280,800,'desktop'),(844,390,'phone on its side'),(390,844,'phone'))):
        t=min(w,h)<600;X=player('size%d'%w,'Size',w=w,h=h,ls={'pcmLang':'en'},**({'has_touch':True,'is_mobile':True} if t else {}));ix=X.evaluate(S+'.me');call(M,f"PCM_SOCIAL.ask('{ix}')");till(X,'s.in.length===1');o=[]
        def look(q):
            X.wait_for_timeout(450);r=X.evaluate("()=>{const a=document.getElementById('pcmSoc'),V=e=>e.getClientRects().length,R=e=>e.getBoundingClientRect(),th=[],w=document.createTreeWalker(a,4);let t;while(t=w.nextNode())if(/[\\u0e00-\\u0e7f]/.test(t.textContent)&&V(t.parentElement))th.push(t.textContent.trim());const x=a.querySelector('.so-x');return[document.documentElement.scrollWidth>innerWidth+1||x.scrollWidth>x.clientWidth+1,[...a.querySelectorAll('button,select,input:not([type=checkbox])')].filter(e=>V(e)&&(R(e).height<43||R(e).width<38)).map(e=>e.className+e.textContent.slice(0,12)),th]}")
            if r[0] or r[1] or r[2]:o.append([q,r])
        X.evaluate("PCM_SOCIAL.open('inbox')");look('inbox');call(X,f"PCM_SOCIAL.accept('{im}')");till(X,'s.friends.length===1')
        for q in('friends','party','recent','search','prefs'):X.click(f'#pcmSoc [data-t={q}]');look(q)
        X.click('#pcmSoc [data-t=friends]');X.click('#pcmSoc [data-m]');look('tools');X.click('#pcmSoc [data-a=report]');look('report');X.click('#pcmSoc [data-t=party]');X.click('#pcmSoc [data-a=make]');till(X,'s.party');look('in a party');X.screenshot(path=f'/tmp/so{i}.png');ck(f'{nm} {w}x{h}: fits, can be pressed, English complete',not o and not X.er,[o,X.er[:2]]);X.context.close()
    b.close()
print(n,'checks',bad,'failed');sys.exit(bad>0)
