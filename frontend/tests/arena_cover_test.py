"""Opening the Gunsmith and the range from ARENA FPS: a plate covers what lies underneath until the new page stands. arena_cover_test.py [http://localhost:8798]"""
import os
s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"arena_streaks_test.py")).read()
body=r'''    for w,h,t in ((1280,720,False),(390,844,True)):
        pg=go(w,h,t,{'map':'yard','mode':'tdm'});0
        for a,sel in (('gs','#pcmArs'),('pg','#pcmPG')):
            pg.evaluate("a=>{const b=document.querySelector('.af-nav [data-tb9='+(a==='gs'?'lo':'ar')+']');b&&b.click();document.querySelector('.af-m [data-a='+a+']').click();window.TP=document.elementFromPoint(innerWidth/2,60).className}",a)
            top=pg.evaluate("TP");pg.wait_for_selector(sel,timeout=60000);pg.wait_for_function("!document.querySelector('.pcm-cover')",timeout=20000);ck(f'{w} {a}: covered while loading, gone after',top=='pcm-cover' and pg.evaluate("!document.querySelector('.pcm-cover')"),top)
            pg.evaluate("s=>{const r=document.querySelector(s);(r.querySelector('.gs-top .ars-bk')||r.querySelector('[data-pq=x],.pg-x,.bk')||{click(){}}).click()}",sel);pg.wait_for_timeout(700);print(pg.evaluate("[!!document.querySelector('#pcmArs'),!!document.querySelector('#pcmPG'),getComputedStyle(document.querySelector('#pcmAF')).visibility]"))
        pg.c9.close()
    b.close()
print(f"{n} checks {bad} failed");sys.exit(bad>0)
'''
exec(s[s.index("import sys"):s.index("    pg=go(1280,720,False")].replace("__file__","__file__")+body)
