"""Clicks every button of the main menu and of each hub it opens, in a fresh page each time, and records the screen it really lands on. Usage: menu_trace.py out.json [http://localhost:8798]"""
import json,sys
from playwright.sync_api import sync_playwright
SIG="""()=>{const v=e=>e&&!e.hidden&&e.getClientRects().length>0,o=[];const t=(q)=>{const e=[...document.querySelectorAll(q)].find(v);return e?e.textContent.trim().replace(/\\s+/g,' ').slice(0,40):''};
 if(!/index\\.html/.test(location.pathname))return 'page:'+location.pathname.split('/').slice(-2).join('/');
 for(const [q,n,h] of [['#kd','overlay:kardia',''],['.nh-sheet:not([hidden])','sheet:he.exe',''],['#mdr','overlay:study',''],['#pf','overlay:profile',''],['#v27qb','overlay:quests',''],['#v27adv','overlay:advent',''],['#g49set','overlay:settings',''],['#g49bp','overlay:season','.bp-tabs .on'],['#pcmArs','overlay:arsenal3d',''],['#oph','overlay:operations','#oph h1'],['#bxR','overlay:breach',''],['#smRoot','overlay:smash',''],['#tbRoot','overlay:tactical','']])if(v(document.querySelector(q)))return n+(h?' > '+t(h):'');
 if(document.body.classList.contains('tcg-open'))return 'overlay:cards';
 if(window.PCM&&PCM.hq&&PCM.hq.state().visible)return 'hq:'+PCM.hq.state().view+(PCM.hq.state().view==='play'?' > '+((document.querySelector('.pc.on')||{dataset:{}}).dataset.e||''):'');
 const a=document.getElementById('arena');if(a&&!a.hidden){if(NH.curHub())return 'hub:'+NH.curHub();return 'arena: '+(t('#arRound')+' | '+(t('#arBody h2')||t('#arBody .ar-h')||t('#arBody b')||t('#arBody'))).slice(0,80)}
 if([...document.querySelectorAll('canvas,iframe')].some(e=>v(e)&&e.getBoundingClientRect().width>300))return 'fullscreen:'+[...document.body.children].filter(e=>v(e)&&getComputedStyle(e).position==='fixed').map(e=>e.id||e.className).slice(-2).join(',');
 return 'character page'}"""
def main(out,W=390,H=844,url='http://localhost:8797/index.html?v=tr'):
    R=[]
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        ctx=lambda:b.new_context(viewport={'width':W,'height':H},has_touch=True,is_mobile=True)
        def page():
            pg=ctx().new_page();pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:140]));pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9');localStorage.setItem('modeSeen','{}')");pg.goto(url);pg.wait_for_selector('#pcmHQ.ui',timeout=40000);pg.wait_for_timeout(300);return pg
        LIST="q=>[...document.querySelectorAll(q)].filter(e=>e.getClientRects().length).map((e,i)=>({i,id:e.dataset.k||e.dataset.a||e.dataset.x||e.dataset.go||e.dataset.i||e.id,n:((e.querySelector('b')||e).textContent||'').trim().replace(/\\s+/g,' ').slice(0,40)}))"
        def click(pg,q,i): pg.evaluate("([q,i])=>{const e=[...document.querySelectorAll(q)].filter(e=>e.getClientRects().length)[i];e.click()}",[q,i])
        def run(where,path,q):
            pg=page()
            for a in path: click(pg,*a);pg.wait_for_timeout(1300)
            items=pg.evaluate(LIST,q);pg.context.close()
            for it in items:
                pg=page()
                for a in path: click(pg,*a);pg.wait_for_timeout(1300)
                a0=pg.evaluate(SIG);click(pg,q,it['i']);pg.wait_for_timeout(2200)
                try: s=pg.evaluate(SIG)
                except Exception: pg.wait_for_timeout(1500);s=pg.evaluate(SIG)
                r=dict(where=where,id=it['id'],name=it['n'],dest=s,stuck=s==a0,err=pg.er[:1]);R.append(r);print(where,'|',it['id'],'|',it['n'],'→',s,r['err'] or '',flush=True);pg.context.close()
            return items
        nav=run('menu',[],'.hq-n');s2=run('menu row 2',[],'.hq-sec2 button')
        pa=run('PLAY',[('.hq-n',0)],'.pc .a');T='#arBody .nh-t[data-k],#arBody .nh-recap,#arBody [data-go],#arBody .bhub [data-k]'
        seen=set()
        for src,L,q,pre in (('menu',nav,'.hq-n',[]),('menu row 2',s2,'.hq-sec2 button',[]),('PLAY',pa,'.pc .a',[('.hq-n',0)])):
            for it in L:
                d=next(r['dest'] for r in R if r['where']==src and r['id']==it['id'] and r['name']==it['n'])
                if d.startswith('hub:') and d not in seen:
                    seen.add(d);sub=run(d,pre+[(q,it['i'])],T)
                    for x in sub:
                        e=next(r['dest'] for r in R if r['where']==d and r['id']==x['id'] and r['name']==x['n'])
                        if e.startswith('hub:') and e not in seen: seen.add(e);run(e,pre+[(q,it['i']),(T,x['i'])],T)
        b.close()
    json.dump(R,open(out,'w'),ensure_ascii=False,indent=1);return R
if __name__=='__main__': main(*sys.argv[1:2],**({'url':sys.argv[2]+'/index.html?v=tr'} if len(sys.argv)>2 else {}))
