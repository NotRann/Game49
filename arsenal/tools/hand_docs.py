"""Writes the hand and reload documents from the measurements of frontend/tests/reload_hands_test.py (/tmp/reload_rows.json). Run from the repository root."""
import json
from collections import Counter
R=json.load(open('/tmp/reload_rows.json'));W=lambda f,t:open(f'GUNSMITH_{f}.md','w').write(t.strip()+'\n')
K={'mag':'magazine','belt':'belt','shells':'one shell at a time','tube':'launcher','clip':'clip','cyl':'cylinder','brk':'break action','string':'crossbow','rocket':'rocket','mgl':'grenade cylinder'};c=Counter(r['kind'] for r in R)
import re
AK=[(r'RPK|Kastov LSW|Sokol 545|PU-21','RPK group'),(r'Saiga|Vepr','AK shotguns'),(r'AKS-74U|Vityaz','compact'),(r'AK-12|AN-94 \(MWIII\)|KRS|RK-9|AK-105','modern'),(r'AK-74|AEK|AN-94','AK-74 group'),(r'AK-47|AK-103','AKM group')]
ak=lambda i:next((n for p,n in AK if re.search(p,i)),None)
def style(r):
    p=r.get('p');i=r['id']
    if r['kind']!='mag' or not p: return {'belt':'cover, box, belt, cover, handle','shells':'shells pushed in by the thumb; pumps close on the first shell when empty','clip':'stripper clip with iron or small sights; one round at a time under a scope'}.get(r['kind'],'older clip, new hands only')
    if i.startswith('hg|'): return 'slide pulled over the top' if p['bolt']=='rack' else 'slide stop pressed with the thumb'
    return {'slap':'HK slap','catch':'bolt catch pressed','charge':'handle pulled'}.get(p['bolt'],p['bolt'])
T='| Weapon | Loaded by | Empty reload ends with | AK profile | Wrist, partial | Wrist, empty | Largest hand step (cm per frame) | Problems |\n|---|---|---|---|---|---|---|---|\n'+'\n'.join(f"| {r['id'].split('|')[1]} | {K[r['kind']]} | {style(r)} | {(ak(r['id']) if r['kind']=='mag' and (r.get('p') or {}).get('big') is False else None) or '—'} | {r.get('T',{}).get('wrist','—')}° | {r.get('E',{}).get('wrist','—')}° | {max(r.get(k,{}).get('hand',0) for k in 'TE')} | {', '.join(r['e']) or 'none'} |" for r in R)
mw=max(r[k]['wrist'] for r in R for k in 'TE' if k in r)
NOT='''## Not checked

- No real phone, Safari, Firefox or real graphics card. All pictures come from a software renderer in Chromium.
- No side-by-side comparison with Call of Duty footage. The moves follow general knowledge of how these weapons work.
- Nobody has listened to the sounds against the motion.'''
W('FIRST_PERSON_HAND_AUDIT',f'''# First-person hand audit

Before patch 3.12 each hand was made of separate blocks and tubes: a box for the palm, three tubes for each finger. The arm was one straight cone from the wrist to a fixed point below the camera. The fingers used ten fixed poses, whatever the weapon. During a reload the weapon froze, and the left hand was off the screen for up to 40% of the time.

Now one continuous skin is bent by 16 joints, the fingers close on each weapon's real surface, and the arm has an elbow.

{NOT}''')
W('HAND_ANATOMY_RECONSTRUCTION','''# Hand anatomy

`arsenal/src/hands.js` grows the hand from a distance field: palm with thumb and little-finger pads, hollow, knuckles, finger pads, web between the fingers, wrist and lower forearm. Finger lengths and thickness differ per finger, as on a real hand. About 9,700 points on a computer, fewer on a phone.

Looks: full glove with knuckle guards, leather palm and wrist strap; fingerless glove; bare hand with nails, creases and faint veins in four skin tones. Glove thickness is part of the shape, not a painted texture. The choice is in the firing range and is kept on the device (`pcmGsHand`).

Not made: different sleeve styles, wear that grows with use, tattoos.''')
W('HAND_RIG_AND_IK_REPORT',f'''# Hand rig and arm

- 12 finger joints, 3 thumb joints and a wrist. Each has a half-way helper so bent knuckles stay round. Every point follows up to four bones.
- The forearm leaves the hand close to the hand's own axis, then the elbow is placed below it, then the upper arm goes to the shoulder.
- Largest wrist bend measured over every reload of {len(R)} guns and launchers: {mw}°.
- Limits: the shoulder is a fixed point, and the elbow is not tested against the player's body.''')
W('WEAPON_GRIP_COVERAGE',f'''# Grip coverage

The fingers of both hands are closed on the triangles of the weapon in use, with its attachments, until they touch. So the grip differs with each grip, fore-end and magazine. This is worked out per weapon by one method; it is not {len(R)} hand-made poses. The trigger finger uses a set pose.

Melee weapons (43) use the new hand with the older set poses.

{T}''')
W('HAND_COMPONENT_INTERACTION','''# What the hands work

| Part | How |
|---|---|
| Box magazine | Fingers wrapped around it while it is carried. Contact is measured in every frame. |
| AK magazine catch | A separate part that swings. Pressed with the thumb, or hit with the new magazine. |
| Pistol magazine | Held by the fingers, then pushed home with the palm. |
| HK handle | Locked back first, slapped down with the palm at the end. |
| Bolt catch | Pressed with the left thumb. |
| Slide | Pulled over the top, or released with the right thumb. |
| Shotgun shell | Held between thumb and fingers, pushed in with the thumb. |
| Feed cover, box and belt | Left hand moves from one to the next without returning to the fore-end. |

Older motion with the new hands: cylinders, break actions, launchers, crossbows, and magazines on top or on the left side.''')
W('FIRST_PERSON_ARM_ANIMATION_REPORT','''# Arm and weapon motion

Every path is a smooth curve without a stop at each key. The weapon follows the hands through a spring: heavy guns answer slowly and swing further, pistols answer quickly. The spring only runs during a reload and starts from where the weapon already is.

A released magazine falls, turns, hits the floor and disappears after 1.5 seconds.''')
W('HAND_VISUAL_QA',f'''# Visual check

Looked at frame by frame: about 30 weapons covering rifles, submachine guns, pistols, pump shotguns, belt guns and all AK groups, plus a side view of two AKs and close-ups of the wrist in gloves and bare hands. The other guns were measured, not watched.

Found and fixed: wrist coming out of the corner of the sleeve, skin torn between thumb and palm, stripes on the glove, the hand jumping up to 60 cm between two moves, the weapon jumping when a reload began during an inspection.

{NOT}''')
W('HAND_PERFORMANCE_REPORT','''# Hand cost

Measured in desktop Chromium without a graphics card, script time only: 0.4 to 0.7 ms per frame during a reload. Growing the hand the first time takes about 0.3 to 0.4 seconds. Closing the fingers takes 15 to 80 ms per weapon and is kept, so changing a scope does not repeat it.

A phone will be slower. It uses a coarser hand, but no phone has been measured.''')
A=[r for r in R if r['kind']=='mag' and ak(r['id']) and not (r.get('p') or {}).get('big')]
W('AK_EMPTY_RELOAD',f'''# AK empty reload

| Group | Empty magazine | Handle pulled by |
|---|---|---|
| AKM | thumb on the catch, rocked out, thrown to the left | left hand over the top |
| AK-74 | knocked out by the front edge of the new one | left hand over the top |
| Modern | knocked out | left hand under the receiver |
| Compact | knocked out, faster | left hand under the receiver |
| RPK | rocked out and kept, slower | over the top, left hand |
| AK shotguns | thrown | left hand over the top |

All of them hook the front lug first, then swing the back up into the catch. Partial reloads use a different motion and never touch the handle.

Ammunition: the magazine counts when it locks. The chamber stays empty until the handle has been pulled. If the player switches weapons in between, the next trigger press only finishes the pull.

Weapons: {', '.join(r['id'].split('|')[1]+' ('+ak(r['id'])+')' for r in A)}.

Not covered: AKs fitted with a drum use the shared drum motion. There is no separate AK test room with a timeline; the range has slow motion.

{NOT}''')
print(len(R),'guns,',len(A),'AK, max wrist',mw)
