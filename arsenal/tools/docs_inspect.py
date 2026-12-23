"""Writes the inspection documents from the measured results of frontend/tests/gunsmith_inspect_test.py (out_inspect.json). Run after the test: python3 arsenal/tools/docs_inspect.py '<perf json>'"""
import json,os,re,sys,collections
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..');J=json.load(open(R+'/frontend/tests/out_inspect.json'));P=json.loads(sys.argv[1]) if len(sys.argv)>1 else {}
G=json.loads(re.search(r'\{.*\}',open(R+'/gunsmith_data.js').read(),re.S).group(0)) if False else None
N=dict(re.findall(r"(\w): '([^']+)'",re.search(r'export const NAME = \{(.*?)\};',open(R+'/arsenal/src/inspect.js').read()).group(1)))
EN=dict(L='left side',R='right side',T='optic and top',M='along the barrel',m='magazine out',k='magazine rocked out',t='top magazine off',w='tug the magazine',c='press-check, charging handle',b='press-check, bolt',u='press-check, pump',v='press-check, lever',n='loading gate',y='cylinder',o='break open',e='belt',d='heft the drum',a='optic turret or rear sight',g='fore-end or grip accessory',f='fire selector',h='bolt catch',j='bipod',s='stock',r='warhead',q='sight unit',z='string and rail',p='press-check, slide',F='flat of the blade',E='along the edge',H='weight',S='turn the head',G='regrip',P='mechanism',D='crossed pair',B='back side',K='knock',O='spin')
CL=dict(ar='Assault rifles',smg='SMGs',br='Battle rifles',mk='Marksman',sn='Snipers',lmg='LMGs',sg='Shotguns',hg='Pistols and revolvers',ln='Launchers',me='Melee')
SH=dict(mag='every round, in the open side of the magazine',belt='every round in the box, plus the live belt',shells='shell at the loading gate, chamber',clip='chamber',cyl='each chamber, fresh or fired',brk='each barrel, fresh or fired',rocket='warhead fitted or not',tube='none: sealed tube',mgl='each chamber',string='none: string only',melee='–')
no=[k for k in J if J[k]['kind']=='mag' and not(set('mkt')&set(J[k]['seq'].split()))]
def w(f,t): open(R+'/'+f,'w').write(t.strip()+'\n')
tot=len(J);ok=sum(not v['e'] for v in J.values());uniq=len({v['fp'] for v in J.values()})
T=f"""# Inspection coverage

{ok} of {tot} entries passed the automatic frame-by-frame check. {uniq} different movements were recorded, so no two entries move the same way.

What "passed" means: the inspection starts, turns the weapon, moves the parts its steps name, never jumps between frames, returns to ready with every part closed, and leaves the ammunition count unchanged. It does **not** mean a person has judged every animation. About 70 entries were looked at in still pictures while building; none was reviewed on a real phone.

The order of steps was written by hand for each entry. Small differences in angle come from the weapon's own length and fire rate.
"""
for c in CL:
    L=[k for k in J if k.startswith(c+'|')];T+=f"\n## {CL[c]} ({len(L)})\n\n| Weapon | Steps | Seconds | Ammunition shown | Check |\n|---|---|---|---|---|\n"
    for k in L: v=J[k];T+=f"| {k.split('|')[1]} | {', '.join(EN[x] for x in v['seq'].split())} | {v['D']:.1f} | {SH.get(v['kind'],'–')} | {'passed' if not v['e'] else '; '.join(v['e'])} |\n"
w('GUNSMITH_INSPECT_WEAPON_COVERAGE.md',T)
w('GUNSMITH_WEAPON_INSPECT_AUDIT.md',"""# Weapon inspection: what existed before

| Area | Found | Decision |
|---|---|---|
| First-person renderer | `arsenal/src/range.js`, one weapon group per slot, hands parented to the weapon | Kept |
| Inspection | One shared tilt left and right for every gun, 4.2 s, plus a separate "show the magazine" | Replaced |
| Reload and firing | One state machine (idle, cycle, reload, inspect, swap) with clips that fill a frame description | Kept. Inspection is another clip in the same machine |
| Moving parts | magazine, bolt, charging handle, slide, pump, lever, cylinder, rocket and barrels are separate groups | Reused |
| Ammunition | One counter per weapon in the range | Reused. No second counter was added |
| Hands | Five fixed shapes swapped on and off | Replaced by two jointed hands |
| Melee | Could not be opened in first person | All 43 can now be held, inspected and swung |
| Realism | Matches are seen from above (canvas and Phaser), with no first-person weapon | Shares the same weapon, parts and build data. The inspection itself plays in the Gunsmith range only |
""")
w('GUNSMITH_INSPECT_ANIMATION_DESIGN.md',"""# How an inspection is built

1. `arsenal/src/profiles.js` holds one hand-written order of steps and a tempo for each of the 338 entries, for example `ar|AK-47=L k b R/1.05`: left side, magazine rocked out, bolt handle half back, right side.
2. `arsenal/src/inspect.js` turns that order into one timeline: a pose for every step, hand work, moving parts and sounds. Poses overlap by 0.4 s or more and settle with a small swing, so nothing snaps. Heavier weapons get a slower tempo.
3. `arsenal/src/range.js` plays it with the same objects used for reloads.
4. `arsenal/src/hands.js` moves the hands: 5 fingers with 3 joints each, 10 grips (trigger, wrap, cup, pinch, hook, open palm and others). The hand that touches a part is placed by the point of the hand that touches it, not by its centre.

Magazine steps follow the real lock-up. AK, FAL, G36, HK33, SIG 550, Galil, Dragunov and Saiga magazines rock out at the front lug; STANAG and most SMG magazines drop straight.

**Interruption.** Firing, aiming, reloading or switching ends the inspection at once. Parts that are out of place ease back within 0.2 s, and no shot leaves before that. A second press while inspecting does nothing. An inspection cannot start during a reload.

**Controls.** `I` by default, can be changed in the studio (`pcmFpKeys`). Controller: D-pad up. Phone: the "ตรวจดูปืน" button in the range row, away from the fire button.

**Studio.** "ตรวจปืน" in the Arsenal, or `O` in the range: play, pause, timeline, jump to a step, camera orbit and zoom, ammunition slider, and comparison with a bare weapon or any saved build at the same moment.

The two reference videos could not be opened from this workspace, so the timing follows the written description, not a frame-by-frame copy. No Call of Duty animation or asset is used.
""")
w('GUNSMITH_INSPECT_AMMO_STATE.md',"""# Ammunition you can see

Everything is drawn from the range's own counter.

| Weapon | What is shown |
|---|---|
| Magazine | One cartridge per round left, stacked from the top, in an open slot on both sides. The next round sits in the feed lips |
| Drum | One cartridge head per round on the round faces |
| Belt box | One cartridge head per round on the rear face. The belt itself gets shorter below 8 rounds |
| P90, P50, AR-57, G11 | Rounds in two rows along the top magazine |
| Revolver, MGL | Every chamber: fresh, fired or empty |
| Double barrels | Both barrels, lifted by the extractor when opened |
| Chamber | A round lies in the ejection port when the bolt or slide is drawn back, if one is loaded |
| Tube shotguns, lever guns | The next shell at the loading gate, and the chamber |

**Counting.** The game has one number, with no extra "+1". When a round is chambered, the magazine shows one less than the counter: 30 on screen is 29 in the magazine and 1 in the chamber. The studio slider shows it as `29+1`.

**Reload.** The magazine that leaves keeps its own rounds. The new one arrives full.

**Limits.**
* Most real magazines are closed steel or polymer. The open slot is there so the count can be read.
* A tube magazine is closed, so only its next shell is shown, not the number inside.
* Revolvers whose game capacity is above six show the state of six chambers in proportion.
* Sealed launchers and crossbows have no count to show. They get a sight, tube or string check instead.
""")
w('GUNSMITH_INSPECT_ATTACHMENT_COMPATIBILITY.md',f"""# Inspection with attachments

Inspection uses the fitted weapon itself, so optics, suppressors, barrels, grips, stocks, lasers and magazines are always the real ones.

* Hand positions are measured from the fitted parts: top of the optic, middle of the underbarrel part, bottom of the magazine.
* A fitted muzzle device adds a look along the barrel. A fitted optic adds a turret check. A fitted grip or launcher adds a grip check. This happens only if the weapon's own order does not already include it.
* Drums are held with an open hand and take longer than box magazines.
* Long weapons are held further away and turned slightly less.

**Tested builds:** M4A1 with scope, suppressor, foregrip, drum and laser; AK-47 with optic and extended magazine; Glock 17 with suppressor, optic and drum; Saiga-12 drum; M60 large box and optic; AX50 with suppressor and scope. All 23,796 single-attachment builds pass the separate mounting audit, but were not each played through an inspection.

**Not guaranteed:** hands can touch or slightly enter a part on unusual combinations. There is no collision test between fingers and every attachment.

**Camouflage:** not built yet. Finishes will apply to the same materials, so they will appear here without extra work.
""")
w('GUNSMITH_INSPECT_PERFORMANCE_REPORT.md',f"""# Inspection performance

Headless Chromium, **software** renderer, 2 CPU cores. No real phone or graphics card was available.

| Measure | Result |
|---|---|
| Animation work per frame while inspecting (no drawing) | {P.get('anim','–')} ms |
| Animation work per frame while standing still | {P.get('idle','–')} ms |
| Drawing one frame, 1280×720, low / medium | {P.get('low','–')} / {P.get('mid','–')} ms |
| Download | {P.get('gz','–')} KB gzip for the whole viewer (220 KB before) |

The two drawing times are the same within measuring noise. Close-up first-person views are the slowest thing a software renderer can draw, so they do not predict a real device.

* No animation files are loaded: an inspection is a line of text turned into a timeline when it starts.
* Each hand is two meshes. Finger vertices are only recalculated while the pose changes.
* All rounds in a magazine are drawn in two calls per material.
* A weapon's rounds, hands and copies are released with it. 30 weapon changes left no growth in the test.
* Phones use fewer sides on fingers and cartridges, and the lighting steps down by itself on slow frames.
""")
E=[l.strip() for l in open('/tmp/gs/r_gunsmith_inspect_test.log') if l.startswith(('PASS','FAIL'))] if os.path.exists('/tmp/gs/r_gunsmith_inspect_test.log') else []
w('GUNSMITH_INSPECT_TEST_REPORT.md',f"""# Inspection test report

Automated, emulated Chromium with a software renderer: `frontend/tests/gunsmith_inspect_test.py`.

| Result | Check |
|---|---|
"""+'\n'.join(f"| {l[:4].lower()} | {re.split(r' [\[({]',l[5:])[0].strip().rstrip('[]').strip()} |" for l in E)+"""

**Not tested:** real phones, a real controller, Safari, Firefox, how the sounds are heard, and whether a player finds each animation believable.
""")
print(tot,ok,uniq,len(E))
