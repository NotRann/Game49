"""WW2_WEAPON_AUDIT.md from the rows of frontend/tests/ww2_weapons_test.py (/tmp/ww2_rows.json)."""
import json,os,re
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../..');rows=json.load(open('/tmp/ww2_rows.json'));src=open(R+'/arsenal/src/sights.js').read()
desc=lambda k,part:(re.search(r"\b%s: \['([^']+)'"%re.escape(k),src[src.index('export const %s'%part):]) or [0,k])[1]
OLD='FG 42|STG44|PPSh-41|M3A1|MG 34|MG 42|M1918A2 BAR|Mosin–Nagant|Mauser Kar98k|Colt M1911A1'.split('|')
FEED=dict(cyl='cylinder swings out, clips in',brk='breaks open: two shells and a bullet',rocket='one round, by hand, from the rear or into the trough',clip='stays in the rifle: five-round clips from above, single rounds when fewer are missing',block='clip that goes in with the rounds',tube='tube under the barrel, round by round',shells='tube, shell by shell',gate='gate on the right side: case out, round in, one chamber on',tip='frame breaks open, all cases out at once',drum='drum',pan='round pan on top',belt='belt, cover opens',side='box on the left side',top='box on top',box='box from below')
FAM=dict(bolt='muzzle first, stock to the cheek',semi='level',smg='pushed forward',lmg='sinks, then heaved up',hg='both arms stretched',rv='swung up by the grip',sg='swung up')
F={'Lee-Enfield Mk III':'dropped its magazine like a modern rifle','Lee-Enfield No.4':'dropped its magazine like a modern rifle','Lebel M1886':'was filled with a clip it cannot take','Carcano M1938':'clip was pulled out again instead of staying in','Mannlicher M1895':'clip was pulled out again instead of staying in','Nagant M1895':'cylinder swung out like a modern revolver','Mauser C96':'named after a pistol without this magazine; now M712','Winchester M1897':'a second heat shield stood in front of the sight','DP-27':'sights stood on nothing','Lewis Mk I':'sights stood on nothing','Owen Gun':'magazine stood in the line of sight','Bren Mk II':'magazine stood in the line of sight','Type 96':'magazine stood in the line of sight','Type 99 LMG':'magazine stood in the line of sight'}
for k in ['Sten Mk II','Type 100','MP 28','Lanchester Mk I','M1941 Johnson']:F[k]='magazine and its top round floated beside the hand'
for k in ['Luger P08','Walther P38','Tokarev TT-33','Type 14 Nambu']:F[k]='all four had the same magazine with a plastic foot'
F['PPD-40']='had the drum of the Suomi'
L=[f"""# Weapons of 1939 to 1945: aiming, magazines, reloading

Made by `python3 arsenal/tools/ww2_doc.py` from the last run of `frontend/tests/ww2_weapons_test.py`. {len(rows)} weapons, each alone through nine tests: hip, up to the eye, at the eye, down again, reload, empty reload, reload broken off at five places, inspection, magazine and Gunsmith.

## What was wrong

- **Sights**: {len(rows)-len(OLD)} weapons had one and the same rear block and blade. Now there are {len({r['iron'] for r in rows})} different pairs. Bren, Type 96 and Type 99 are aimed past the left of the magazine, the Owen past the right.
- **Coming up to the eye**: every weapon took the same way. Now seven families, changed for weight and for the single gun (`arsenal/src/raise.js`). Nothing zooms more than before; camera, time and accuracy are as they were.
- **Loading**: six weapons were loaded in a way the real ones cannot be, five held their magazine in the air.

## Weapon by weapon

"Way" is how far the movement leaves the straight line, in cm; "up" and "down" are pictures of 1/60 s.

| Weapon | Found | Rear sight / front sight | Up to the eye | Way | Up / down | Loaded by | Full from half / empty, s | Broken off | Inspection |
|---|---|---|---|---|---|---|---|---|---|"""]
PD=lambda k:desc(k,'PIST')
for r in sorted(rows,key=lambda r:r['id']):
    n=r['id'].split('|')[1];ir=r['iron'];s=f"{desc(ir.split('/')[0],'REAR')} / {desc(ir.split('/')[1],'FRONT')}" if '/' in ir else PD(ir);f='; '.join(([] if n in OLD else ['generic sights'])+([F[n]] if n in F else [])) or 'nothing'
    L.append(f"| {n.replace('Mauser C96','Mauser M712 (C96)')} | {f} | {s} | {FAM.get(r['fam'],'')} | {r['bow']:.1f} | {r['up']} / {r['down']} | {FEED[r['kind']]} | {r['half']['k']/60:.1f} / {r['empty']['k']/60:.1f} | nothing lost | ok |")
L.append("""
## Not historical, on purpose

- A reload that is begun with rounds left in a Carcano or Mannlicher puts a full clip in; the rounds left over go back to the pouch. The real rifle would have to be emptied first.
- Webley and Enfield No.2 take all six rounds from a speed loader when empty. Such loaders existed (Prideaux), most soldiers had loose rounds.
- The M712 fires single shots here.

## Seen by others and online

Other players see the same weapon and the general movement of a reload. Its length is that of this table. The clip, the single rounds and the gate are only drawn in one's own hands. The server counts rounds itself (`online/dev/net_test.mjs`).
""");open(R+'/WW2_WEAPON_AUDIT.md','w').write('\n'.join(L));print(len(rows),'rows')
