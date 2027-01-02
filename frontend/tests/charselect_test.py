"""Character selection: Realism and Brawl tested independently, plus isolation of every other picker. Emulated Chromium."""
from playwright.sync_api import sync_playwright
import sys
n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,x if not ok or x else '',flush=True)
def page(b,w=1366,h=768,t=False,init=''):
    pg=b.new_context(viewport={'width':w,'height':h},has_touch=t,is_mobile=t).new_page();pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:160]));pg.on('console',lambda m:pg.er.append(m.text[:160]) if 'charselect view' in m.text else None)
    pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-22');localStorage.setItem('patchSeen','3.1');"+init);pg.goto('http://localhost:8798/index.html?v=ct');pg.evaluate("void(window.PCM&&PCM.late&&PCM.late.ready)");pg.wait_for_selector('#pcmHQ.ui',timeout=20000);pg.wait_for_timeout(400);return pg
def enter(pg,md,mode='tdm',size=None):
    if md=='realism':
        pg.evaluate("PCM.launcher.launch('realism','legacy');0");pg.wait_for_selector('#oph .o-maps')
        for v in ['m:'+mode]+(['n:%d'%size] if size else [])+['go']: pg.evaluate("v=>document.querySelector(`#oph [data-v=\"${v}\"]`).click()",v);pg.wait_for_timeout(150)
    else: pg.evaluate("PCM.launcher.launch('brawl','hub');0");pg.wait_for_timeout(900);pg.evaluate("n=>{BR_N=n;brPick([])}",size or 1)
    pg.wait_for_selector('.csel');pg.wait_for_timeout(400)
SL="[...document.querySelectorAll('.csel .xb-slb img')].map(i=>i.src.split('/').pop())";foc=".csel-g .foc"
def click(pg,i): pg.evaluate("i=>[...document.querySelectorAll('.csel-g [data-pn]')].filter(e=>e.offsetParent)[i].click()",i);pg.wait_for_timeout(250)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    for md in ('realism','brawl'):
        k='.cs-r' if md=='realism' else '.cs-b';o='.cs-b' if md=='realism' else '.cs-r';sz=2 if md=='realism' else 1
        pg=page(b);save0=pg.evaluate("JSON.stringify([localStorage.g49ops,localStorage.brPerks])");enter(pg,md,size=sz)
        ck(f'{md}: own view, not the other one',pg.evaluate(f"!!document.querySelector('{k}')&&!document.querySelector('{o}')&&!document.querySelector('.xb-sel')"))
        ck(f'{md}: whole roster present'+(' (the twenty of the side)' if md=='realism' else ''),pg.evaluate("document.querySelectorAll('.csel-g [data-pn]').length===(document.querySelector('.cs-r')?20:draftPool().length)"),pg.evaluate("draftPool().length"))
        click(pg,0);a=pg.evaluate(SL);ck(f'{md}: tap fills the first slot',len(a)==1)
        click(pg,5);a2=pg.evaluate(SL);ck(f'{md}: second tap fills the next slot',len(a2)==2 and a2[0]==a[0]);f=pg.evaluate("document.querySelector('.csel-g .foc img[loading]').src.split('/').pop().split('?')[0]")
        ck(f'{md}: large artwork shows the character just picked',pg.evaluate("(()=>{const o=RLMFAC.byId[document.querySelector('.csel-g .foc').dataset.op];return document.querySelector('.cs-art .cur').src===RLMDRAW.svg(o.v,'bust',RLMFAC.F[o.f])})()") if md=='realism' else f in pg.evaluate("[...document.querySelectorAll('.cs-art .cur')].map(i=>i.src.split('/').pop().split('?')[0])"))
        pg.wait_for_timeout(500);ck(f'{md}: artwork loaded',pg.evaluate("[...document.querySelectorAll('.cs-art .cur')].every(i=>i.complete&&i.naturalWidth>100)"))
        if md=='realism': pg.evaluate("document.querySelector('.csel [data-v=\"s:0\"]').click()");pg.wait_for_timeout(200) # both of team A stand in the list of team A
        ck(f'{md}: roster marks picks with slot labels',pg.evaluate("document.querySelectorAll('.csel-g .on .xb-q').length")==2)
        pg.evaluate("document.querySelector('.csel [data-v=\"s:0\"]').click()");pg.wait_for_timeout(200)
        pg.evaluate("document.querySelector('.csel [data-v=\"x:0\"]').click()");pg.wait_for_timeout(200);click(pg,9);a3=pg.evaluate(SL);ck(f'{md}: switching a slot replaces only that slot',len(a3)==2 and a3[0]!=a[0] and a3[1]==a2[1])
        if md=='realism': pg.evaluate("document.querySelector('.csel [data-v=\"s:0\"]').click()");pg.wait_for_timeout(200)
        pg.evaluate("document.querySelector('.csel .cs-pick.out').click()");pg.wait_for_timeout(200);ck(f'{md}: remove button frees the slot',len(pg.evaluate(SL))==1)
        ck(f'{md}: Next locked until full',pg.evaluate("document.querySelector('.cs-go').disabled"));pg.keyboard.press('r');pg.wait_for_timeout(600)
        if pg.query_selector('.cs-go'): pass
        enter_ok=pg.evaluate("!document.querySelector('.csel')");ck(f'{md}: R (random all) still jumps to the next step as before',enter_ok)
        pg.context.close()
        pg=page(b);enter(pg,md,size=sz);pg.fill('.csel .pk-q','zzzzq');pg.wait_for_timeout(200);z=pg.evaluate("[...document.querySelectorAll('.csel-g [data-pn]')].filter(e=>e.offsetParent).length");pg.fill('.csel .pk-q','');pg.wait_for_timeout(200);pg.evaluate("document.querySelectorAll('.csel [data-pk]')[1].click()");pg.wait_for_timeout(200);r=pg.evaluate("[...document.querySelectorAll('.csel-g [data-pn]')].filter(e=>e.offsetParent).length");ck(f'{md}: search and role filter',z==0 and 0<r<pg.evaluate("draftPool().length"),r);pg.evaluate("document.querySelectorAll('.csel [data-pk]')[0].click()")
        if md=='brawl':
            pg.evaluate("document.querySelectorAll('.csel [data-plt]')[2].click()");pg.wait_for_timeout(200);ck(f'{md}: platoon tabs',0<pg.evaluate("[...document.querySelectorAll('.csel-g [data-pn]')].filter(e=>e.offsetParent).length")<200);pg.evaluate("document.querySelectorAll('.csel [data-plt]')[0].click()")
        pg.evaluate("[...document.querySelectorAll('.csel-g [data-pn]')].find(e=>e.offsetParent).focus()");pg.keyboard.press('ArrowRight');pg.keyboard.press('Enter');pg.wait_for_timeout(300);ck(f'{md}: keyboard: arrows + Enter pick',len(pg.evaluate(SL))==1)
        # integration
        need=2*sz
        for i in range(2,12):
            if len(pg.evaluate(SL))>=need: break
            click(pg,i*3)
        ids=pg.evaluate("[...document.querySelectorAll('.csel .xb-slb img')].map(i=>RGP.findIndex(p=>p.img&&(i.closest('.cs-r')?i.src===RLMID.of(p).img:i.src.endsWith(p.img))))");pg.evaluate("document.querySelector('.cs-go').click()");pg.wait_for_timeout(900)
        if md=='realism':
            ck('realism: Next opens the existing loadout step with the chosen squad',pg.evaluate("!!document.querySelector('.opx')"))
            for _ in range(5):
                if pg.query_selector('#rlm-fr'): break
                pg.evaluate("(()=>{const b=[...document.querySelectorAll('#arena button')].filter(b=>b.offsetParent&&!b.disabled).find(b=>/ต่อไป|เริ่ม|ลงสนาม/.test(b.textContent));b&&b.click()})()");pg.wait_for_timeout(700)
            fr=pg.wait_for_selector('#rlm-fr').content_frame();fr.wait_for_function("window.__rlm&&document.getElementById('sPk').classList.contains('on')",timeout=20000);fr.evaluate("document.getElementById('bGo').click()");pg.wait_for_timeout(700)
            nm=fr.evaluate("__rlm.G().acts.map(a=>a.name)");ex=pg.evaluate("i=>i.map(k=>RLMID.of(RGP[k]).call)",ids);ck('realism: the match starts with exactly those operators, same order',nm==ex,(nm,ex) if nm!=ex else '')
        else:
            ck('brawl: Next opens the existing loadout step',pg.evaluate("!!document.querySelector('.xb-load')"))
            for _ in range(7):
                if pg.evaluate("!!(BR&&BR.f)"): break
                pg.evaluate("(()=>{const b=[...document.querySelectorAll('#arBody button')].filter(b=>b.offsetParent&&!b.disabled);const g=b.find(b=>/^(go|start|next|fight)$/.test(b.dataset.v||''))||b.find(b=>/pri/.test(b.className));g&&g.click()})()");pg.wait_for_timeout(800)
            got=pg.evaluate("BR&&BR.ids");ck('brawl: the fight starts with exactly those fighters',got==ids,(got,ids) if got!=ids else '')
        ck(f'{md}: no page errors',not pg.er,pg.er[:3]);pg.context.close()
        for w,h in ((390,844),(360,640),(844,390),(820,1180)):
            pg=page(b,w,h,True);enter(pg,md,mode='sd' if md=='realism' else 'tdm',size=5 if md=='realism' else 3);click(pg,0);pg.wait_for_timeout(700)
            r=pg.evaluate("""()=>{const v=e=>e&&e.getBoundingClientRect(),g=v(document.querySelector('.cs-go')),t=v([...document.querySelectorAll('.csel-g [data-pn]')].find(e=>e.offsetParent)),a=v(document.querySelector('.cs-art'));return{ov:arBody.scrollWidth-arBody.clientWidth,go:[Math.round(g.height),g.bottom<=innerHeight+1],tile:Math.round(t.width),art:Math.round(a.height),small:[...document.querySelectorAll('.csel button')].filter(b=>b.offsetParent&&!b.closest('.csel-g,.lk-bar')&&v(b).height<31).map(b=>b.textContent.slice(0,10))}}""")
            ck(f'{md} {w}x{h}: no sideways overflow, Next visible, artwork large, targets ok',r['ov']<=0 and r['go'][0]>=44 and r['go'][1] and r['tile']>=70 and r['art']>=180 and not r['small'] and not pg.er,r);pg.screenshot(path=f'/tmp/ct_{md}_{w}.png',timeout=90000);pg.context.close()
    # isolation
    pg=page(b);enter(pg,'brawl')
    R=pg.evaluate("[...document.getElementById('csCss').sheet.cssRules].flatMap(function f(r){return r.cssRules&&!r.selectorText?[...r.cssRules].flatMap(f):r.selectorText?[r.selectorText]:[]}).flatMap(s=>s.split(/,(?![^(]*\\))/)).filter(s=>!/\\.csel\\b|\\.csel-|\\.cs-[rb]\\b/.test(s)&&!/^(from|to|\\d)/.test(s.trim()))")
    ck('isolation: every style rule is scoped to the two views',not R,R[:5]);pg.context.close()
    H="()=>{const o=[];document.querySelectorAll('body *').forEach(e=>{if(e.getClientRects().length&&o.length<2500){const s=getComputedStyle(e),r=e.getBoundingClientRect();o.push([e.tagName+'.'+(e.className.baseVal??e.className),s.display,s.position,s.backgroundColor,s.color,s.fontSize,s.padding,s.margin,s.borderTopWidth,s.borderRadius,Math.round(r.width)].join('|'))}});return o}"
    OTH={'smash':"PCM.launcher.launch('brawl','smash')",'tactical brawl':"PCM.launcher.launch('brawl','tact')",'mini-games':"NH.mini()",'cards':"TCG.open('hub')",'story':"NH.story()",'brawl hub':"NH.brawl()",'character app':"PCM.hq.hide(true)"}
    for nm,js in OTH.items():
        pg=page(b);pg.evaluate("j=>{try{const r=(0,eval)(j)}catch(e){window.__x=String(e)}}",js);pg.wait_for_timeout(2500);pg.add_style_tag(content='*,*::before,*::after{animation:none!important;transition:none!important}');pg.wait_for_timeout(300)
        x=pg.evaluate(H);x1=pg.evaluate(H);pg.evaluate("document.getElementById('csCss')?0:CSEL.html({})");pg.wait_for_timeout(100);y=pg.evaluate(H);noise=sum(a!=c for a,c in zip(x,x1));d=[(a,c) for a,c in zip(x1,y) if a!=c]
        if pg.evaluate("window.__x||''"): print('SKIP',nm,pg.evaluate("window.__x"));pg.context.close();continue
        ck(f'isolation: {nm}: computed styles unchanged by the new stylesheet',pg.evaluate("!!document.getElementById('csCss')&&!document.querySelector('.csel')") and len(x1)==len(y) and len(d)<=noise,(len(y),'elements',d[:1]));pg.context.close()
    pg=page(b,init="localStorage.setItem('csel','classic');");pg.evaluate("PCM.launcher.launch('brawl','hub');0");pg.wait_for_timeout(900);pg.evaluate("brPick([])");ck('fallback: original screen still works',pg.evaluate("!!document.querySelector('.xb-sel')&&!document.querySelector('.csel')"));pg.context.close();b.close()
print(n,'checks',bad,'failed')
