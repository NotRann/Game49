"""The whole arsenal, looked at: which entries share a model, a name or an identity, what is missing, where a name leads nowhere. Writes ARSENAL_AUDIT.md and ARSENAL_INVENTORY.md.
arsenal_audit.py [--doc]   needs the repo on localhost:8797, esbuild + three in $NM (/tmp/esb)"""
import sys,os,json,base64,re,collections,subprocess
import numpy as np
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));R=os.path.abspath(H+'/../..');NM=os.environ.get('NM','/tmp/esb');subprocess.run([NM+'/node_modules/.bin/esbuild',H+'/arsenal_audit_page.js','--bundle','--format=iife','--outfile=/tmp/arsenal_audit.js','--log-level=error'],check=True,env={**os.environ,'NODE_PATH':NM+'/node_modules'})
def dump(files):
    with sync_playwright() as p:
        b=p.chromium.launch();g=b.new_page();g.route(lambda u:'localhost' not in u,lambda r:r.abort());g.goto('http://localhost:8797/lab/index.html')
        for f in files:g.add_script_tag(url='/'+f+'.js')
        g.add_script_tag(path='/tmp/arsenal_audit.js');D=g.evaluate("()=>{const D=OPX_DATA;return {WP:D.WP,FI:D.FI,WW:D.WW,WWO:D.WWO,CV:D.CV||{},GONE:D.GONE||{},WREN:D.WREN,GAME:D.GAME,nm:D.nmOf?D.WP.map(w=>D.nmOf(w[2]+'|'+w[0])):[],idn:D.WP.map(w=>AUDIT_ID(w)),ammo:D.WP.map(w=>{const r=AMMO.row(w[2]+'|'+w[0]);return r?r.feed+' '+r.cap:''})}}")
        ids=[w[2]+'|'+w[0] for w in D['WP']];G=[]
        for i in range(0,len(ids),12):G+=g.evaluate("L=>AUDIT(L)",ids[i:i+12])
        b.close();D['G']=G;D['ids']=ids;return D
A=dump(['opx_data','ammo_data','fiction_data','legacy_data']);B=dump(['opx_data','ammo_data','fiction_data','legacy_data','arsenal_100','arsenal_merge'])
era=lambda D,i:'WWII' if i in D['WW'] else ('NEXUS' if D['FI'][i].get('era')=='nexus' else 'PCM design') if i in D['FI'] else 'WWII + Modern' if i in D['WWO'] else 'Modern'
CN=dict(ar='Assault rifle',br='Battle rifle',smg='Submachine gun',lmg='Machine gun',mk='Marksman rifle',sn='Sniper rifle',sg='Shotgun',hg='Pistol, revolver',ln='Launcher',me='Close combat')
def same(D):
    o=collections.defaultdict(list)
    for x in D['G']:
        if not x.get('err'):o[x['h'],x['tri']].append(x['id'])
    return [v for v in o.values() if len(v)>1]
n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else str(x)[:900])
ck('every entry has a model',not [x for x in B['G'] if x.get('err')],[x for x in B['G'] if x.get('err')]);ck('no id twice',len(set(B['ids']))==len(B['ids']));ck('no two entries with the same model',not same(B),same(B));ck('no entry is called like another of its class',len({(i.split('|')[0],m) for i,m in zip(B['ids'],B['nm'])})==len(B['ids']),[k for k,v in collections.Counter((i.split('|')[0],m) for i,m in zip(B['ids'],B['nm'])).items() if v>1])
ck('every old name leads to an entry',all(v in B['ids'] for v in B['WREN'].values()),[v for v in B['WREN'].values() if v not in B['ids']]);ck('every entry has magazine and feed',all(a for i,a in zip(B['ids'],B['ammo']) if i[:2]!='me'),[i for i,a in zip(B['ids'],B['ammo']) if not a and i[:2]!='me'])
G=B['G'];M=np.array([np.unpackbits(np.frombuffer(base64.b64decode(x['m']),np.uint8)) for x in G]).astype(np.int32);I=M@M.T;a=M.sum(1);J=I/(a[:,None]+a[None]-I);S=np.array([x['size'] for x in G]);near=[(J[i,j],B['ids'][i],B['ids'][j]) for i in range(len(G)) for j in range(i+1,len(G)) if J[i,j]>.93 and abs(S[i]-S[j]).max()/S[i].max()<.05 and B['ids'][i][:2]!='me'];near.sort(reverse=True)
print(len(near),'pairs alike from the side:',[(round(float(k),3),x,y) for k,x,y in near])
if '--doc' in sys.argv:
    e=lambda s:str(s if s is not None else '').replace('|','\\|');ra={w[2]+'|'+w[0]:w for w in A['WP']};ga={x['id']:x for x in A['G']};ia=dict(zip(A['ids'],A['idn']));L=[]
    L.append(f"""# Arsenal audit

Made by `python3 arsenal/tools/arsenal_audit.py --doc`. Every entry was built as a 3D model and compared with every other: exact geometry, side view, name, identity, numbers. The full list is in [ARSENAL_INVENTORY.md](ARSENAL_INVENTORY.md).

| | |
|---|---|
| Entries before | {len(A['WP'])} |
| Genuine duplicates | {len(B['GONE'])} |
| Entries now | {len(B['WP'])} |
| Entries with the same id | {len(A['ids'])-len(set(A['ids']))} |
| Entries without a model, magazine or feed | {len([x for x in B['G'] if x.get('err')])} |

## Why there were duplicates

The first list was put together from eight games. A firearm that appeared in three of them stood here three times: one model, one mechanism, other numbers. {len(B['GONE'])} entries were like that. In `catalog.js` they were already marked as the same real firearm.

## Merged

Same model and same real firearm in every row. Numbers: damage, rounds a minute, magazine, reach, reload of the catalogue.

| Entry that went | Class | Old source | Numbers | Stays as | Numbers |
|---|---|---|---|---|---|""")
    num=lambda i:' / '.join(str(v) for v in ra[i][4:9])
    for o,k in B['GONE'].items():L.append(f"| `{e(o)}` | {CN[o.split('|')[0]]} | {e(A['GAME'].get(ra[o][1],ra[o][1]))} | {num(o)} | `{e(k)}` | {num(k)} |")
    L.append("""
Four of these were one firearm in two classes (SCAR-H, M14, AKS-74U) or listed again as a sniper rifle (SVD). The class that fits the real use stays.

## What happens to a player's save

`arsenal_merge.js` moves it when the page loads: what is equipped, parts, finishes, classes, favourites. Kills, matches and wins of merged entries add up. Of two sets of parts the one of the weapon that stays is kept, and the other becomes a named build. The lowest unlock level of the group counts, so nobody loses a weapon. The save as it was stays once under `a49gunsBefore`. Old ids are understood by the match server too. Test: `node arsenal/tools/arsenal_merge_check.mjs`.

REALISM does not load that file. Its list is as it was, and everything that stays here exists there.

## Looked alike, but kept

| Pair | Alike from the side | Why both stay |
|---|---|---|""")
    WHY={('hg|Glock 17','hg|Glock 18'):'the 18 has a selector on the slide and fires automatically'}
    for k,x,y in near:L.append(f"| `{e(x)}` · `{e(y)}` | {k*100:.1f} % | {WHY.get((x,y)) or WHY.get((y,x)) or 'two different real firearms of one family or layout, each with a model of its own'} |")
    L.append("""| `mk\\|Remington 700` · `sn\\|Remington 700` | – | short and long form, different barrel and role |
| `smg\\|Steyr AUG A3` · `ar\\|Steyr AUG A3` | – | the first is the 9 mm AUG Para; it was listed with the wrong cartridge |
| `smg\\|IWI Uzi Pro` · `hg\\|IWI Uzi Pro` | – | with and without stock, as sold |
| `sg\\|Akita` · `sg\\|Akita Akimbo` | – | one and a pair: two barrels fire, reloading is another movement |

## Corrected on the way

| Entry | Was | Is |
|---|---|---|
| `mk\\|Dragunov` | third SVD, listed as bolt action | SVDS: short barrel, folding stock, self-loading |
| `smg\\|Steyr AUG A3` | 5.56x45 | 9x19, shown as AUG Para |
| `sg\\|Mossberg 590M`, `sg\\|DP-12` | semi-automatic | pump action |
| `sg\\|Saiga-12`, `sg\\|Vepr-12` | pump action | semi-automatic |
| `hg\\|Mauser C96` | C96 of 1896 with a magazine it never had | M712 of 1932, which has one |

Names of the other games in brackets are no longer shown where only one entry is left. The ids are unchanged.
""");open(R+'/ARSENAL_AUDIT.md','w').write('\n'.join(L))
    T=["# Arsenal inventory\n\nMade by `python3 arsenal/tools/arsenal_audit.py --doc`. Numbers: damage, rounds a minute, magazine, reach, reload of the catalogue. Model: own = drawn for this weapon, insp = fictional name drawn after a real design, orig = own design.\n"]
    for c in CN:
        q=[k for k,i in enumerate(B['ids']) if i.split('|')[0]==c];T.append(f"\n## {CN[c]} ({len(q)})\n\n| Shown as | Id | Era | Numbers | Feed | Model | Triangles | Identity |\n|---|---|---|---|---|---|---|---|")
        for k in q:
            w,x,d=B['WP'][k],B['G'][k],B['idn'][k];T.append(f"| {e(B['nm'][k])} | `{e(B['ids'][k])}` | {era(B,B['ids'][k])} | {' / '.join(str(v) for v in w[4:9])} | {e(B['ammo'][k])} | {x.get('st')}{' : '+e(x['real']) if x.get('real') else ''} | {x.get('tri')} | {e(d['maker']+', '+d['country']+', '+d['cal']) if d else e((B['WW'].get(B['ids'][k]) or {}).get('cal',''))} |")
    open(R+'/ARSENAL_INVENTORY.md','w').write('\n'.join(T)+'\n')
print(f'{n} checks {bad} failed');sys.exit(bad>0)
