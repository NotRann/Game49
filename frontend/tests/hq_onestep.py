"""Back goes up exactly ONE level, and anything opened from the main hub goes back to the main hub in one press. On-screen button and browser/phone back. Emulated Chromium."""
import sys
from playwright.sync_api import sync_playwright
n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,x,flush=True)
WH="()=>{if(PCM.hq.state().visible)return 'HQ';if(document.querySelector('#oph'))return 'oph:'+(document.querySelector('#oph h1')||{}).textContent;for(const q of ['#pcmArs','#g49set','#g49bp','#smRoot','#tbRoot','#bxR','#cm','.hx canvas'])if(document.querySelector(q))return q;if(document.body.classList.contains('tcg-open'))return 'tcg';for(const q of ['#mdr','#pf','#v27qb','#v27adv'])if((e=>e&&e.getClientRects().length)(document.querySelector(q)))return q;const a=document.getElementById('arena');if(a.hidden)return 'CHARACTER';if(document.querySelector('.nh-sheet:not([hidden])'))return 'sheet';if(NH.curHub())return 'hub:'+NH.curHub();return document.querySelector('.csel')?'select':'screen'}"
UI="()=>{for(const q of ['.nh-sheet:not([hidden]) .nh-shx','.v27m header [data-x]','#pfX','#mdX','#pcmArs .ars-bk','#g49set .gs-bk','#g49bp .bp-bk','.tcg .tg-x','#tcg .tg-x','#smRoot .sm-hd [data-act=back]','#smRoot .sm-hd .sm-x','#tbRoot .bk','#bxR .bk','#cmX','.hx-q','#oph .o-bk','.csel .xb-bk','#arX']){const e=[...document.querySelectorAll(q)].find(e=>e.getClientRects().length);if(e){e.click();return q}}}"
def cl(q): return "()=>{const e=[...document.querySelectorAll(%r)].find(e=>e.getClientRects().length);if(!e)return 0;e.click();return 1}"%q
OPEN={'realism qm':"PCM.launcher.launch('realism','legacy')",'realism cp':"PCM.launcher.launch('realism','cp')",'realism loadout':"PCM.launcher.launch('realism','arsenal')",'realism breach':"PCM.launcher.launch('realism','breach')",'brawl':"PCM.launcher.launch('brawl','hub')",'smash':"PCM.launcher.launch('brawl','smash')",'tactical':"PCM.launcher.launch('brawl','tact')",'story':"PCM.launcher.launch('campaign','story')"}
OPEN.update({k:"document.querySelector('[data-x=%s]').click()"%k for k in('cards','mine','notes')});OPEN.update({k:"PCM.launcher.launch('more','%s')"%k for k in('modes','mini')});OPEN.update({k.lower():"[...document.querySelectorAll('.hq-n')].find(e=>e.textContent.includes('%s')).click()"%k for k in('ARSENAL','PROGRESSION','SETTINGS')})
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    def page():
        pg=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True).new_page();pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:120]))
        pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-22');localStorage.setItem('patchSeen','3.1.2')");pg.goto((sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797')+'/index.html?v=os');pg.wait_for_selector('#pcmHQ.ui',timeout=25000);pg.wait_for_timeout(400);return pg
    for mode in('button','phone back'):
        bk=(lambda pg:pg.evaluate(UI)) if mode=='button' else (lambda pg:pg.evaluate("history.back();0"))
        pg=page()
        for k,js in OPEN.items():                       # one session, one after another: state from the previous screen must not leak
            pg.evaluate("()=>{%s;}"%js);pg.wait_for_timeout(1500);a=pg.evaluate(WH);bk(pg);pg.wait_for_timeout(1300);z=pg.evaluate(WH);ck(f'{mode}: {k} -> main hub in one press',a!='HQ' and z=='HQ',f'{a} > {z}')
            if z!='HQ': pg.context.close();pg=page()
        ck(f'{mode}: no page errors',not pg.er,pg.er[:2]);pg.context.close()
        # nested: (open, steps in, expected screens on the way back)
        for nm,op,ins,want in (('brawl > skirmish','brawl',['#arBody [data-k=skirm]'],['hub:brawl','HQ']),('story > Q1 > back to the story page','story',['.sarch [data-f=q]','.sx-d .sx-go'],['hub:story','HQ']),('story > he.exe sheet','story',['.sarch [data-f=hexe]','.sx-d .sx-go'],['hub:story','HQ']),('mine > quests','mine',['.nh-t[data-k=quest]'],['hub:battle','HQ']),('mine > profile','mine',['.nh-t[data-k=prof]'],['hub:battle','HQ']),('mine > study','mine',['.nh-t[data-k=med]'],['hub:battle','HQ']),('mine > achievements','mine',['.nh-t[data-k=ach]'],['hub:battle','HQ']),('mini > a game','mini',['.gx-o[data-k=fb]'],['hub:','HQ']),
              ('modes > commander','modes',['.gx-o[data-k=cmd]'],['hub:','HQ']),('all modes > tower','modes',['.gx-o[data-k=tower]'],['hub:','HQ']),('realism > operator select','realism qm',['#oph [data-v=go]'],['oph:','HQ'])):
            pg=page();pg.evaluate("()=>{%s;}"%OPEN[op]);pg.wait_for_timeout(1500);tr=[pg.evaluate(WH)];okc=1
            for q in ins: okc&=pg.evaluate(cl(q));pg.wait_for_timeout(1200);tr.append(pg.evaluate(WH))
            ok=bool(okc) and tr[-1]!=tr[0]
            for w in want: bk(pg);pg.wait_for_timeout(2800 if 'he.exe' in nm else 1300);z=pg.evaluate(WH);tr.append(z);ok=ok and z.startswith(w)
            ck(f'{mode}: {nm}',ok and not pg.er,' > '.join(tr)+str(pg.er[:1] or ''));pg.context.close()
    b.close()
print(n,'checks',bad,'failed')
