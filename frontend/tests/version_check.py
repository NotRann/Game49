"""Files that browsers keep by their number (?v=N, sw.js): whichever changed since the published version must have a new number, or returning visitors go on with the old one (v4.00.1). version_check.py [git ref, default origin/main]"""
import subprocess,sys,re,os
R=sys.argv[1] if len(sys.argv)>1 else 'origin/main';g=lambda *a:subprocess.run(['git',*a],capture_output=True,text=True).stdout
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'));bad=0;n=0
SRC=['index.html','js/gunsmith.js','arsenal/arsenal.js','frontend/pcm_hq.js','frontend/pcm_launcher.js'];num=lambda t,b:set(re.findall(r'(?<![\w.])'+re.escape(b)+r'\?v=([\w.]+)',t))
now='\n'.join(open(f).read() for f in SRC);was='\n'.join(g('show',R+':'+f) for f in SRC)
for f in g('diff','--name-only',R).split():
    if not re.search(r'\.(js|css|json)$',f) or re.search(r'/src/|/tests/|/tools/|q6-src',f): continue
    a,b=num(was,os.path.basename(f)),num(now,os.path.basename(f))
    if not a: continue
    n+=1
    if a==b: bad+=1;print('FAIL',f,'changed, still ?v='+','.join(b))
# the bundle has no number of its own: it is asked for with the number of the file that loads it
if 'arsenal/viewer.min.js' in g('diff','--name-only',R).split():
    for f in ('arsenal.js','proving.js','arena.js'):
        n+=1
        if num(was,f)==num(now,f): bad+=1;print('FAIL viewer.min.js changed, but',f,'still has ?v='+','.join(num(now,f)))
print(n,'checks',bad,'failed');sys.exit(1 if bad else 0)
