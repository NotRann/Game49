"""The training facility with the page's own picture loop: every way in draws a picture and no frame fails. arena_train_draw_test.py [http://localhost:8797]"""
import sys,io;s=open(__file__.replace('arena_train_draw_test','arena_load_test')).read();exec(s[:s.index("OVER=")])
from PIL import Image,ImageStat
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for w,h,o in ((960,540,{}),(844,390,dict(has_touch=True,is_mobile=True))):
        for k in ('course','free','jump','wall','boost','aim','fly'):
            pg=go(b,w,h,**o);pg.evaluate("afST().opt.q='low'")
            if k=='fly': pg.evaluate("document.querySelector('[data-tr=fly]').click()")
            else: pg.evaluate("document.querySelector('[data-tr=page]').click()");pg.wait_for_timeout(500);pg.evaluate("k=>document.querySelector('.af-m [data-tr=\"'+k+'\"]').click()",k)
            pg.wait_for_function("afST().G&&afST().G.A.M.t>1.5");pg.wait_for_timeout(1200);im=Image.open(io.BytesIO(pg.locator('.af-gl canvas').screenshot())).convert('L');m=ImageStat.Stat(im)
            ck(f'{w} {k}: a picture, not black, no failing frame',m.mean[0]>25 and m.stddev[0]>8 and not pg.er,(m.mean,m.stddev,len(pg.er),pg.er[:1]));pg.context.close()
print(n,'checks',bad,'failed');sys.exit(bad>0)
