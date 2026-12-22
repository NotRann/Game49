from playwright.sync_api import sync_playwright
B='http://localhost:8797/index.html?v=r'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_context(viewport={'width':1366,'height':768}).new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    st=lambda:pg.evaluate("[location.search,PCM.hq.state().view,PCM.hq.state().sel]")
    pg.goto(B+'&hq=campaign');pg.wait_for_selector('#pcmHQ.ui');pg.wait_for_timeout(1200);print('deep campaign',st(),pg.evaluate("document.querySelector('.pc.on')?.dataset.e"))
    pg.goto(B+'&hq=challenges');pg.wait_for_selector('#pcmHQ.ui');pg.wait_for_timeout(1200);print('deep challenges',st(),'overlay open:',pg.evaluate("(()=>{const e=document.querySelector('#g49bp');return !!e&&getComputedStyle(e).display!=='none'&&e.offsetHeight>0})()"))
    pg.keyboard.press('ArrowDown');print('down',st())
    pg.keyboard.press('ArrowUp');pg.keyboard.press('ArrowUp');pg.keyboard.press('ArrowUp');pg.keyboard.press('ArrowUp');pg.keyboard.press('ArrowUp');pg.keyboard.press('ArrowUp');print('to play',st())
    pg.click('.hq-n[data-i="0"]');pg.wait_for_selector('.hq-play.on');print('open play',st())
    pg.go_back();pg.wait_for_timeout(500);print('back',st(),'play closed:',pg.evaluate("!document.querySelector('.hq-play.on')"))
    pg.click('.hq-n[data-i="0"]');pg.wait_for_selector('.hq-play.on');pg.click('#hpBack');print('ui back',st())
    pg.evaluate("history.pushState({},'','?v=r&hq=nonsense');dispatchEvent(new PopStateEvent('popstate'));0");pg.wait_for_timeout(300);print('bad route',st())
    print('errors',errs)
