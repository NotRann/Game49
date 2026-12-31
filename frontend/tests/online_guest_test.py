"""Matches against real people without an account, and the room code on the PRIVATE MATCH screen. Two guests and one player with an account, each in a browser of his own. Start first: see online_match_test.py"""
from match_lib import *
import re
OUT=sys.argv[1] if len(sys.argv)>1 else ''
def visitor(b,**k):
    x=page(dev(b,**k));x.wait_for_function("()=>PCM_ONLINE.state().st==='guest'&&document.querySelector('#pcmHQ.ui')");arena(x);return x
def private(x):
    x.evaluate("document.querySelector('.qz-rail [data-tb9=ho]').click()");x.wait_for_timeout(300);x.click('.qz-pv [data-tb9=op]');x.wait_for_selector('[data-on=fmake]')
with sync_playwright() as p:
    b=launch(p);fresh();A=visitor(b,w=844,h=390);B=visitor(launch(p));private(A);t=A.inner_text('.qz-ls')
    ck('PRIVATE MATCH has a room by code, and matches with bots as before','เล่นกับเพื่อนด้วยโค้ด' in t and 'START MATCH' in t,t);OUT and A.screenshot(path=OUT+'/pvt.png')
    A.click('[data-on=fmake]');ck('one press: a room with a code stands, without an account',till(A,"NT.state.room&&NT.state.room.code.length===5",15000),A.evaluate('NT.state'));code=A.evaluate('NT.state.room.code');A.wait_for_timeout(400);OUT and A.screenshot(path=OUT+'/room.png')
    private(B);B.fill('[data-oncode]','ZZZZZ');B.click('[data-on=fjoin]');ck('a wrong code from there: said',till(B,"/ไม่พบห้องนี้/.test(document.querySelector('.on-w').textContent)",15000));OUT and B.screenshot(path=OUT+'/wrong.png')
    private(B);B.fill('[data-oncode]',code.lower());B.click('[data-on=fjoin]');ck('the right one: both are in the room',till(A,"NT.state.room&&NT.state.room.L.length===2",15000),B.evaluate('NT.state'))
    N=[q['name'] for q in A.evaluate('NT.state.room.L')];ck('they are called Anon and a number, each another',len(set(N))==2 and all(re.fullmatch(r'Anon\d{5}',n) for n in N),N);ck('nothing about a party for them',not A.query_selector('[data-on=bring]'))
    A.select_option('[data-onsel=map]','yard');till(A,"NT.state.room.set.map==='yard'");A.click('[data-on=start]');ck('the match starts for both',inmatch(A) and inmatch(B),[A.evaluate('NT.state'),A.er,B.er]);ck('each sees the other by that name',A.evaluate("GA().M.P.filter(p=>p.i&&!p.off9).map(p=>p.name)")==[N[1]],N)
    B.reload();B.wait_for_function("()=>window.PCM_ONLINE&&PCM_ONLINE.state().st==='guest'");arena(B);online(B);ck('page loaded anew: he is the same guest and may go back to his seat',till(B,"!!document.querySelector('[data-on=back]')",9000),B.evaluate('NT.state'));B.click('[data-on=back]');ck('  and is in it again, with the same name',inmatch(B) and one()['P'][1]['name']==N[1] if (one:=lambda:srv()[0]) else 0)
    for x in(A,B):x.evaluate("()=>{if(afST().view==='play')AF9._pause()}");x.wait_for_timeout(300);x.evaluate("document.querySelector('.af-m [data-a=menu]').click()");x.wait_for_timeout(500)
    till(B,"NT.state.st==='idle'",9000);B.evaluate("PCM_ONLINE.register({email:'eve@x.test',handle:'eve49',name:'Eve',pw:'password9',keep:true})");on(B);online(B);till(B,"PCM_ONLINE.state().st==='authed'");private(B);B.click('[data-on=fmake]');ck('with an account made meanwhile: his own name',till(B,"NT.state.room&&NT.state.room.L[0].name==='Eve'",15000),B.evaluate('NT.state'));code=B.evaluate('NT.state.room.code')
    c=page(dev(launch(p)));c.wait_for_function("()=>PCM_ONLINE.state().st==='guest'");r=lambda pw:c.evaluate("async pw=>{try{await PCM_ONLINE.register({email:'eve@x.test',handle:'other9',name:'Other',pw,keep:true});return PCM_ONLINE.name()}catch(e){return 'ERR '+(e.k||e)}}",pw);ck('registered twice: a wrong password is told that the address is taken, the right one comes into the same player',r('notmine99')=='ERR taken' and r('password9')=='Eve');c.context.close()
    till(A,"NT.state.st==='idle'",9000);A.fill('[data-oncode]',code);A.click('[data-on=join]');ck('a guest and a player with an account in one room',till(B,"NT.state.room.L.length===2",8000));ck('no page errors',not A.er and not B.er,[A.er,B.er])
done()
