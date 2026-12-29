"""Pictures of the people of an arena for whoever works on them: figure_view.py OUT.png "who,pose,degrees[,level];..." columns [json options] [root of another copy of the repository]
   who: 0-3 (modern outfits), us uk su de jp, nexus nexus1 nexus2 · pose: stand tpose raised ahead bent aim crouch run run2 back slide prone sit dead twist · degrees: 0 front, 90 his right side, 180 back"""
import sys,os,json,base64,subprocess,tempfile,threading,http.server,functools
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__));A=sys.argv[1:]+['']*5;ROOT=os.path.abspath(A[4] or os.path.join(HERE,'..','..'));NM=os.environ.get('NM','/tmp/esb')
def build(root):
    t=tempfile.mkdtemp();s=open(os.path.join(HERE,'figure_view.js')).read().replace("'../src/","'"+root+"/arsenal/src/");open(t+'/f.js','w').write(s)
    subprocess.run([NM+'/node_modules/.bin/esbuild',t+'/f.js','--bundle','--format=iife','--outfile='+t+'/o.js','--log-level=error'],check=True,env={**os.environ,'NODE_PATH':NM+'/node_modules'})
    open(t+'/i.html','w').write('<body style="margin:0"><script>window.PCM={}</script><script src="d.js"></script><script src="o.js"></script>');open(t+'/d.js','w').write(open(root+'/opx_data.js').read());return t
def view(root=ROOT):
    t=build(root);h=functools.partial(http.server.SimpleHTTPRequestHandler,directory=t);h.func.log_message=lambda *a:None;s=http.server.ThreadingHTTPServer(('127.0.0.1',0),h);threading.Thread(target=s.serve_forever,daemon=True).start()
    p=sync_playwright().start();b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page();g.set_default_timeout(180000);er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]));g.goto('http://127.0.0.1:%d/i.html'%s.server_port);g.wait_for_function('window.FV')
    return g,er,lambda:(b.close(),p.stop())
if __name__=='__main__':
    g,er,end=view();L=[[q if i<2 else float(q) if i==2 else int(q) for i,q in enumerate(x.split(','))] for x in A[1].split(';')]
    d=g.evaluate("([l,n,o])=>FV.sheet(l,n,o)",[L,int(A[2] or 4),json.loads(A[3] or '{}')]);open(A[0],'wb').write(base64.b64decode(d.split(',')[1]));print(len(L),er);end()
