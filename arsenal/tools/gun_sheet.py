"""Whole weapons from the side, many on one sheet. gun_sheet.py OUT.jpg "id;id;…" [columns] [same scale: 1]. Needs the repo on localhost:8798 and esbuild + three in $NM (/tmp/esb)."""
import sys,os,base64,io,subprocess
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
H=os.path.dirname(os.path.abspath(__file__));NM=os.environ.get('NM','/tmp/esb');subprocess.run([NM+'/node_modules/.bin/esbuild',H+'/gun_side.js','--bundle','--format=iife','--outfile=/tmp/gun_side.min.js','--log-level=error'],check=True,env={**os.environ,'NODE_PATH':NM+'/node_modules'})
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:200]))
    pg.route('**/zz.html',lambda r:r.fulfill(body='<!doctype html><meta charset=utf-8><body></body>',content_type='text/html'));pg.goto('http://localhost:8798/zz.html')
    for f in ('opx_data','ammo_data','fiction_data','legacy_data','arsenal_100','arsenal_merge'): pg.add_script_tag(url='/'+f+'.js')
    pg.evaluate("()=>{OPX_DATA.eraNow=()=>'%s'}"%os.environ.get('ERA',''));pg.add_script_tag(path='/tmp/gun_side.min.js');ids=[k for k in sys.argv[2].split(';') if pg.evaluate('k=>k in window.CATK',k) or print('not in the catalogue',k)];N=int(sys.argv[3]) if len(sys.argv)>3 else 3
    w,h=1560//N,int(1560//N*.36);O=Image.new('RGB',(N*(w+4),(len(ids)+N-1)//N*(h+15)),'white');d=ImageDraw.Draw(O)
    for i,k in enumerate(ids):
        x,y=i%N*(w+4),i//N*(h+15)
        try:O.paste(Image.open(io.BytesIO(base64.b64decode(pg.evaluate('([k,w,h])=>side(k,{},{hi:1},w,h,0)',[k,w*2,h*2]).split(',')[1]))).resize((w,h)),(x,y+13))
        except Exception as e:print('FAIL',k,str(e)[:200])
        d.text((x+2,y+1),k.encode('latin1','replace').decode('latin1'),fill='black')
    O.save(sys.argv[1],quality=90);b.close()
