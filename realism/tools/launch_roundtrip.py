# real launcher path: Quick Match UI -> picker -> loadout -> rlmLaunch -> match -> forced end -> reward -> exit, both runtimes
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    for rt in ('','phaser'):
        pg=b.new_context(viewport={'width':1280,'height':720}).new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:150]))
        pg.add_init_script(f"localStorage.setItem('pcmHqSeen','2026-12-22');localStorage.setItem('patchSeen','3.1');localStorage.setItem('rlmRuntime','{rt}');window.__m=[];addEventListener('message',e=>{{if(e.data&&e.data.rlm)__m.push(e.data)}})")
        pg.goto('http://localhost:8797/index.html?v=lp');pg.wait_for_selector('#pcmHQ.ui',timeout=20000);pg.wait_for_timeout(500)
        pg.evaluate("PCM.launcher.launch('realism','qm');0");pg.wait_for_selector('#oph .o-maps');xp0=pg.evaluate("OPS.state().xp")
        for v in ('m:tdm','n:2','mp:metro','vr:metro:flood','go'): pg.evaluate(f"document.querySelector('#oph [data-v=\"{v}\"]').click();0");pg.wait_for_timeout(250)
        pg.wait_for_timeout(500);pg.evaluate("document.querySelector('#arena [data-v=rnd]').click();0");pg.wait_for_timeout(1200)
        if rt=='' : pg.screenshot(path='/tmp/lp1.png')
        for i in range(6):
            if pg.query_selector('#rlm-fr'): break
            t=pg.evaluate("(()=>{const b=[...document.querySelectorAll('#arena button')].filter(b=>b.offsetParent&&!b.disabled).find(b=>/^go|start|next/.test(b.dataset.v||'')||/ลงสนาม|เริ่ม|พร้อม|ต่อไป|ถัดไป/.test(b.textContent));if(b){b.click();return b.textContent.trim().slice(0,30)}return 'none'})()");print('  step',t);pg.wait_for_timeout(700)
        fr=pg.wait_for_selector('#rlm-fr',timeout=5000).content_frame();fr.wait_for_function("window.__rlm&&(window.RLM_SIM&&RLM_SIM.ui?RLM_SIM.ui.UI.screen==='perks'&&!!window.__rlmMenu:document.getElementById('sPk')&&document.getElementById('sPk').classList.contains('on'))",timeout=20000);fr.evaluate("(window.RLM_SIM&&RLM_SIM.ui?RLM_SIM.ui.deploy():document.getElementById('bGo').click())");pg.wait_for_timeout(2500)
        G="(window.RLM_SIM?RLM_SIM.G:__rlm.G())";print('RT',rt or 'legacy',fr.url.split('/')[-1],fr.evaluate(f"[__rlm.ENV.E.map,__rlm.ENV.E.v,{G}.t.toFixed(1),{G}.mode,{G}.acts.length,!!window.__rlmPhaser]"))
        pg.screenshot(path=f'/tmp/lp_{rt or "legacy"}.png')
        fr.evaluate(f"(()=>{{const G={G};G.p.k=5;G.A=G.lim-1;__rlm.kill(G.acts.find(a=>a.team===1&&!a.dead),G.p,'head')}})()");pg.wait_for_timeout(2500);print('  end',pg.evaluate("__m.map(x=>x.rlm)"),pg.evaluate("(__m.find(x=>x.rlm=='end')||{}).res"),'xp',xp0,'->',pg.evaluate("OPS.state().xp"))
        fr.evaluate("(window.RLM_SIM&&RLM_SIM.ui?RLM_SIM.ui.quit():document.getElementById('eEx').click())");pg.wait_for_timeout(1200);print('  exit frame gone',pg.evaluate("!document.getElementById('rlm-fr')"),'errs',er)
