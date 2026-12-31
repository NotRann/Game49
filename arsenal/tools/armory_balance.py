"""Which parts are better than another one in every number, and which build is best at too much at once. Reads the numbers of the real page (PCM ARMORY, rows of calc()). Changes nothing. armory_balance.py [http://localhost:8797]"""
import sys,os,json
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));F0=R+'/frontend/tests/gunsmith_ui_test.py';__file__=F0;s=open(F0).read()
if len(sys.argv)<2:sys.argv.append('http://localhost:8797')
exec(s[:s.index("    if 'pre' in PART:")]+'''
    pg=go(1440,810);lo(pg);pg.evaluate("LC('[data-lx=gs]');0")
    r=pg.evaluate("""()=>{const c=LO9()._gc,L=LO9()._ar.LB,D={},G={},E=[];const B=(R,k)=>R[k]&&typeof R[k][2]==='number'&&R[k][4]?R[k][2]*(R[k][4]>0?1:-1):null;let n=0,sm=0;
    const ids=Object.values(c.pool().reduce((o,id)=>{const k=c.kind(id);(o[k]=o[k]||[]).push(id);return o},{})).flatMap(a=>[a[0],a[a.length>>1],a[a.length-1]]).filter((x,i,a)=>a.indexOf(x)===i);
    for(const id of ids)for(const s of c.allS(id)){if(['xam','xret'].includes(s)||c.P9().isMark&&c.P9().isMark(s))continue;const o=c.optsOf(id,s).map(i=>[i,L.rows(id,{[s]:i}),c.pLv(s,i)]),z=L.rows(id,{});for(const[i,Q,li]of o){n++;const K=Object.keys(Q);const up=K.filter(k=>B(Q,k)!=null&&B(z,k)!=null&&B(Q,k)-B(z,k)>1e-6),dn=K.filter(k=>B(Q,k)!=null&&B(z,k)!=null&&B(z,k)-B(Q,k)>1e-6);if(up.length&&!dn.length){const t=s+' '+c.pName(s,i);(G[t]=G[t]||[new Set(),0,li])[0].add(up.join('+'));G[t][1]++}
    for(const[j,P,lj]of o){if(i===j)continue;let a=0,b=0;for(const k of K){const p=B(Q,k),q=B(P,k);if(p==null||q==null)continue;if(p-q>1e-6)a++;else if(q-p>1e-6)b++}if(a>=2&&!b){const t=s+': '+c.pName(s,i)+' > '+c.pName(s,j);(D[t]=D[t]||[0,li,lj])[0]++}}}}
    return {ids,n,free:Object.entries(G).map(([k,v])=>[k,[...v[0]].slice(0,3),v[1],v[2]]).sort((a,b)=>b[2]-a[2]),dom:Object.entries(D).map(([k,v])=>[k,...v]).sort((a,b)=>b[1]-a[1])}}""")
    print(len(r['ids']),'weapons',r['n'],'part and weapon pairs');print('no cost in any number shown:',len(r['free']));[print('  ',*x) for x in r['free'][:60]];same=[x for x in r['dom'] if x[2]<=x[3]];print('better than another part in every number:',len(r['dom']),'of these not unlocked later than it:',len(same));[print('  ',*x) for x in same[:80]];b.close()
''')
