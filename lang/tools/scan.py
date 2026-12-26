"""lists Thai phrases of source files that the dictionary does not know. scan.py out.json file…"""
import sys,re,json
from playwright.sync_api import sync_playwright
import os;R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')+'/';out=sys.argv[1];files=sys.argv[2:];TH=re.compile('[ก-๙]');L={}
def lits(s):
    i=0;n=len(s);res=[]
    def tpl(i):
        buf='';
        while i<n:
            c=s[i]
            if c=='\\': buf+=s[i:i+2] if s[i+1]!='n' else '\n';i+=2;continue
            if c=='`': return buf,i+1
            if c=='$' and s[i+1:i+2]=='{':
                d=1;j=i+2
                while j<n and d:
                    if s[j]=='`': b,j=tpl(j+1);res.append(b);continue
                    if s[j] in '\'"':
                        q=s[j];k=j+1
                        while k<n and s[k]!=q and s[k]!='\n': k+=2 if s[k]=='\\' else 1
                        res.append(s[j+1:k]);j=k+1;continue
                    d+=s[j]=='{';d-=s[j]=='}';j+=1
                buf+='\x01';i=j;continue
            buf+=c;i+=1
        return buf,i
    while i<n:
        c=s[i]
        if c=='/' and s[i:i+2]=='/*': i=s.find('*/',i)+2 or n;continue
        if c=='`': b,i=tpl(i+1);res.append(b);continue
        if c in '\'"':
            k=i+1
            while k<n and s[k]!=c and s[k]!='\n': k+=2 if s[k]=='\\' else 1
            res.append(s[i+1:k].replace('\\n','\n'));i=k+1;continue
        i+=1
    return res
for f in files:
    s=open(R+f).read()
    if f.endswith('.html'): s=re.sub(r'<script[^>]*>|</script>','`',s)
    for t in lits(s):
        if not TH.search(t): continue
        t=re.sub(r'\\(.)',r'\1',t);at=re.findall(r'(?:title|aria-label|placeholder|alt)="([^"]*)"',t)
        for q in re.split(r'<[^>]*>|\n|^[^<]*">',t)+at:
            q=re.sub(r'<.*$','',q)
            for r in re.split(r'\x01+',q) if q.count('\x01')>1 else [q.replace('\x01','#')]:
                r=re.sub(r'\d[\d,.]*','#',re.sub(r'\s+',' ',r)).strip(' ·:—-|#▶›‹✓✕"+()[]%×')
                if TH.search(r) and len(r)<400: L.setdefault(r,f)
K=list(L)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_context(service_workers='block').new_page();pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-25');localStorage.setItem('patchSeen','9');localStorage.setItem('pcmLang','en')");pg.goto('http://localhost:8798/index.html');pg.wait_for_function("window.PCM_LANG&&PCM_LANG.size()>100");names=set(pg.evaluate("Object.keys((0,eval)('BR_K'))"))
    T=pg.evaluate("L=>L.map(x=>PCM_LANG.t(x))",K);b.close()
U=[k for k,t in zip(K,T) if TH.search(t) and k not in names];parts=[w for n in names for w in n.split()]
U=[u for u in U if not (u in parts)]
json.dump(U,open(out,'w'),ensure_ascii=False,indent=0);print(len(K),'phrases',len(U),'unknown',sum(map(len,U)),'letters')
