"""Weapons from the side, before and after the magazines were fitted to their cartridges. gun_side.py OUT.jpg "id;id;…" or ALL. Needs the repo served on localhost:8798 and esbuild + three in $NM (/tmp/esb)."""
import sys,os,base64,io,subprocess
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
H=os.path.dirname(os.path.abspath(__file__));NM=os.environ.get('NM','/tmp/esb');subprocess.run([NM+'/node_modules/.bin/esbuild',H+'/gun_side.js','--bundle','--format=iife','--outfile=/tmp/gun_side.min.js','--log-level=error'],check=True,env={**os.environ,'NODE_PATH':NM+'/node_modules'})
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:200]))
    pg.route('**/zz.html',lambda r:r.fulfill(body='<!doctype html><meta charset=utf-8><body></body>',content_type='text/html'));pg.goto('http://localhost:8798/zz.html')
    for f in ('opx_data','ammo_data','fiction_data','legacy_data','arsenal_100','arsenal_merge'): pg.add_script_tag(url='/'+f+'.js')
    pg.add_script_tag(path='/tmp/gun_side.min.js');F=pg.evaluate('window.fits()');ids=list(F) if sys.argv[2]=='ALL' else [k for k in sys.argv[2].split(';') if pg.evaluate('k=>k in window.CATK',k)];near=float(sys.argv[3]) if len(sys.argv)>3 else 16
    print(len(F),'changed');w,h=300,190;N=3;O=Image.new('RGB',(N*(2*w+8),(len(ids)+N-1)//N*(h+16)),'white');d=ImageDraw.Draw(O)
    for i,k in enumerate(ids):
        x,y=i%N*(2*w+8),i//N*(h+16);print(k,F.get(k));d.text((x+2,y+2),k+' '+str(F.get(k)),fill='black')
        for j,o in enumerate(({'oldMag':1},{'hi':int(os.environ.get('HI','1'))})): O.paste(Image.open(io.BytesIO(base64.b64decode(pg.evaluate('([k,o,w,h,n])=>side(k,{},o,w,h,n)',[k,o,w,h,near]).split(',')[1]))),(x+j*w,y+14))
    O.save(sys.argv[1],quality=88);b.close()
