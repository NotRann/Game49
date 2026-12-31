"""Bolt parts by the way a gun works, measured in the hands, and the glassless sight. Emulated Chromium. arena_bolts_test.py [http://localhost:8798] [-p DIR]"""
import sys,os,re
F0=os.path.join(os.path.dirname(os.path.abspath(__file__)),'arena_parts_test.py');PIC=sys.argv[sys.argv.index('-p')+1] if '-p' in sys.argv else ''
s=open(F0).read();__file__=F0;i=s.index("    r=pg.evaluate(");exec(s[:i]+'''
    LIST="""()=>[...document.querySelectorAll('.af-lo .gwi[data-lps=xbolt]')].map(b=>b.dataset.lp).filter(Boolean)"""
    o={}
    for k,g in (('p','ar|Colt M4A1'),('p','sn|AI AWM'),('p','sg|Remington 870'),('p','sn|Barrett M82A1'),('p','mk|SKS')):
        try: pg.evaluate("([k,g])=>{FIT(k,g,[],0);const b=LQ('.gwn [data-lt=xbolt]');if(b)b.click()}",[k,g]);o[g]=pg.evaluate(LIST)
        except Exception as x: o[g]=str(x)[:120]
    ck('each gun is offered only the bolts of its own way of working',o['ar|Colt M4A1'] and set(o['ar|Colt M4A1'])=={'light','heavy','coat','bal','lock'} and set(o['sn|AI AWM'])=={'bshort','bheavy','bpol'} and set(o['sg|Remington 870'])=={'pshort','pheavy','ppol'},o)
    RATE="""([id,att,n])=>{FIT('p',id,att,1);const A=A9(),L=[];S9(60);A.ads(true);S9(60);let k=0,t=0,was=A.bag().n;const sh=A.M.shot;A.M.shot=function(a,...z){if(a.me)L.push(A.M.t);return sh.call(this,a,...z)};while(L.length<n&&t++<1200){A.trigger(true);S9(1);if(/^s[ng]/.test(id)){A.trigger(false);S9(1)}}A.trigger(false);A.M.shot=sh;A.ads(false);S9(90);const iv=(L[L.length-1]-L[0])/(L.length-1);return {iv:+iv.toFixed(3),id:A.me.gun,att:A.config(0).att,n:L.length}}"""
    R={}
    for g,ps,n in (('sn|AI AWM',[None,'bshort','bheavy','bpol'],4),('sg|Remington 870',[None,'pshort','pheavy'],4),('ar|Colt M4A1',[None,'light','lock'],16)):
        for q in ps: R[(g,q)]=pg.evaluate(RATE,[g,[['xbolt',q]] if q else [],n])
    v=lambda g,q:R[(g,q)]['iv'];a='sn|AI AWM';b9='sg|Remington 870';c='ar|Colt M4A1'
    ck('in the hands: a short bolt fires sooner again, a heavy one later, by about what is written; the same for the pump and for a carrier that works by itself',1.08<v(a,None)/v(a,'bshort')<1.18 and .87<v(a,None)/v(a,'bheavy')<.96 and 1.02<v(a,None)/v(a,'bpol')<1.1 and 1.06<v(b9,None)/v(b9,'pshort')<1.18 and v(b9,'pheavy')>v(b9,None) and v(c,'light')<v(c,None)<v(c,'lock'),{str(k):x['iv'] for k,x in R.items()})
    r=pg.evaluate("""()=>{FIT('p','sn|AI AWM',[],0);LC('.gwn [data-lt=xbolt]'.replace('.gwn ','.gwn '));const b=document.querySelector('.af-lo .gwi[data-lp=bshort]');const t=b.innerText;b.click();const n=document.querySelector('.gs-st [data-r=rpm]');return {t,rpm:n&&n.innerText}}""");ck('the change of the rate of fire is written on the part and in the numbers',('+' in (r['rpm'] or '')) and 'อัตรายิง' in r['t'],r)
    r=pg.evaluate("""()=>{const o={},P=A9().M?null:null,X=window.OPX_DATA;return [X.eraPart('mk|Lee-Enfield No.4','xbolt','bshort'),X.eraPart('mk|Lee-Enfield No.4','xbolt','bpol')]}""");ck('weapons of the war years: only the polished one',r==[False,True],r)
    # ---- the sight without glass
    r=pg.evaluate("""()=>{FIT('p','ar|Colt M4A1',[['xopt','gls0']],1);const A=A9();S9(60);const a=A.range.state().ads;A.ads(true);let t=0;while(A.range.aim()<.98&&t<120){S9(1);t++}const p=A.range.probe();A.draw();return {a,t,p,att:A.config(0).att}}""")
    if PIC: pg.evaluate("()=>{A9().draw()}");pg.wait_for_timeout(80);pg.screenshot(path=PIC+'/gls0.png')
    r2=pg.evaluate("""()=>{A9().ads(false);S9(40);const o={};for(const id of ['t2','exps','gls0']){FIT('p','ar|Colt M4A1',[['xopt',id]],1);const A=A9();S9(30);A.ads(true);S9(60);o[id]=A.range.probe().block;A.ads(false);S9(30)}return o}""")
    ck('the glassless sight: line of sight in the middle of the picture, nothing before it',r['att'].get('xopt')=='gls0' and abs(r['p']['rear'][0])<.02 and abs(r['p']['rear'][1])<.03 and not r['p']['block'],(r,r2))
    if PIC:
        pg.evaluate("()=>{OPEN();LC('[data-lx=gs]')}") if 0 else None
    ck('no errors',not pg.er,pg.er[:4]);pg.c9.close()
    b.close();print(n,'checks',bad,'failed')
''')
