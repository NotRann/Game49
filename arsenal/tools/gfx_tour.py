"""The twelve scenes of arena_gfxlab.js at chosen presets, side by side in one picture. Emulated browser without a graphics card: it shows what is drawn, not how fast.
python3 arsenal/tools/gfx_tour.py out.jpg [url] [presets, comma] [scenes, comma]"""
import sys,io,base64
from PIL import Image,ImageDraw
from playwright.sync_api import sync_playwright
out=sys.argv[1];U=(sys.argv[2] if len(sys.argv)>2 else 'http://localhost:8798');PQ=(sys.argv[3] if len(sys.argv)>3 else 'low,high,extreme').split(',');ONLY=sys.argv[4].split(',') if len(sys.argv)>4 else None
import os
__file__=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../frontend/tests/arena_train_test.py'));src=open(__file__).read();sys.argv=['x',U]
exec(src[src.index('import sys'):src.index("    OPEN=")]+'''
    W,HH=640,360;rows=[];pg=go(W,HH,False);SC=pg.evaluate("async()=>(await import('./arsenal/arena_gfxlab.js?v='+(PCM.arenafps._v||''))).SCENES")
    for i,s in enumerate(SC):
        if ONLY and s['k'] not in ONLY: continue
        row=[]
        for j,q in enumerate(PQ):
            if j==0: pg.evaluate("([i,q])=>{const o=PCM.arenafps._state().opt;o.q=q;o.g={};PCM.arenafps._gl.open(i);afHalt();document.querySelector('.af-hud').style.display='none'}",[i,q])
            else: pg.evaluate("q=>afST().G.quality(q,{})",q)
            d=pg.evaluate("""()=>{const A=A9(),l=A.light();if(l)l.now();const st=A.M.step;A.M.step=()=>{};for(let i=0;i<9;i++){A.step(1/60);A.draw()}A.M.step=st;return shotc()}""");row.append(Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB').resize((W,HH)))
        rows.append((s['k'],row));print(s['k'],pg.er,flush=True)
    O=Image.new('RGB',(W*len(PQ),(HH+22)*len(rows)),(16,18,20));D=ImageDraw.Draw(O)
    for y,(k,row) in enumerate(rows):
        for x,im in enumerate(row): O.paste(im,(x*W,y*(HH+22)+22));D.text((x*W+8,y*(HH+22)+5),k+'  ·  '+PQ[x],fill=(230,230,225))
    O.save(out,quality=86);b.close()
''')
