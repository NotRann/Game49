"""Writes the audio documents from what was measured: /tmp/audio_rows.json (audio_audit.mjs), /tmp/audio_blind.json, /tmp/audio_events.json (frontend/tests/gunsmith_audio_test.py)."""
import json,collections
R=json.load(open('/tmp/audio_rows.json'));B1,B5=json.load(open('/tmp/audio_blind.json'));V=json.load(open('/tmp/audio_events.json'));G=[r for r in R if 'gap' in r];C=collections.Counter
import re
W=lambda n,t:open(n,'w').write(re.sub(r'\b(ar|br|smg|lmg|mk|sn|sg|hg|ln|me)\|(?=\S)',r'\1 · ',t.strip())+'\n')
nm=lambda L:[e if isinstance(e,str) else e[0] for e in L or []]
seq=lambda L:' → '.join(k for k in nm(L) if k not in('touch','grip','cloth','sling','rattle','drumroll','gear','slip','wood','casing','draw','floor')) or '–'
AC={'gas':'gas','blowback':'blowback','delayed':'delayed blowback','slide':'slide','belt':'belt','bolt':'manual bolt','pump':'pump','lever':'lever','revolver':'revolver','break':'break-open','launcher':'launcher','string':'string','melee':'melee'}
med=lambda L:sorted(L)[len(L)//2]
NOTE="Not checked: nobody has listened to these sounds in a room, on headphones or on a real phone. The checks prove shape, timing, coverage and state. Whether a gun sounds *good* needs ears."
W('GUNSMITH_COMPLETE_AUDIO_AUDIT.md',f"""# Complete audio audit

Source of truth: `OPX_DATA.WP` ({len(R)} weapons), read at run time. No copied list.

## Before
- One generator of about 15 clicks and one gunshot recipe with three pitch settings by class. Every rifle fired the same sound. A suppressor used one fixed sound. A bolt release, a cover and a cylinder shared the same click.
- No room, no distance, no hands, no gear, no steps.

## Now
- {len(G)} weapons with their own gunshot, {sum(r['cls']=='ln' for r in R)} launchers, {sum(r['cal']=='bolt' for r in R)} crossbow (string), {sum(r['cls']=='me' for r in R)} melee weapons.
- 68 kinds of mechanical, magazine, hand and gear sound, each drawn for the weapon in hand (receiver material, size, magazine material and length).
- Everything is synthesised by code in `arsenal/src/audio/`. No recordings, no downloads, nothing taken from another game.

| Cartridge | Weapons |
|---|---|
"""+'\n'.join(f'| {k} | {n} |' for k,n in C(r['cal'] for r in R if r['cal']).most_common())+f"""

## Missing or limited
- Range only: Realism and Brawl keep their own sound systems, unchanged.
- The range has no sliding, crouching, prone or jumping, so there are no sounds for them.
- Cartridges of fictional weapons are those of their closest real relative; that is a design choice.
- {NOTE}""")
W('GUNSMITH_WEAPON_AUDIO_MANIFEST.md',"""# Weapon audio manifest

`Closest` = the weapon whose gunshot measures nearest, `gap` = how far away it is (dB, rms over 20 bands and 5 time windows). `Self` = the same weapon against itself, 3 shots each.

| Weapon | Appears as | Cartridge | Action | Build | Barrel cm | Closest | Gap | Self |
|---|---|---|---|---|---|---|---|---|
"""+'\n'.join(f"| {r['id']} | {r['real']} | {r['cal'] or '–'} | {AC.get(r['act'],r['act'])} | {r['build']} | {r['L'] if r['cal'] else '–'} | {r.get('near','–')} | {r.get('gap','–')} | {r.get('self','–')} |" for r in R))
W('GUNSMITH_WEAPON_AUDIO_COVERAGE.md',"""# Weapon audio coverage

Counted from the sounds really played in the browser for each weapon. ✓ played · – not applicable.

| Weapon | Fire | Empty trigger | Reload | Empty reload | Inspection sounds | Broken-off reload silent |
|---|---|---|---|---|---|---|
"""+'\n'.join(f"| {k} | {'✓' if v['fire'] else '✗'} | {'✓' if 'dry' in v.get('dry',[]) else '–'} | {'✓' if v.get('tac') else '–'} | {'✓' if v.get('emp') else '–'} | {len(set(nm(v['look'])))} | {'✓' if v.get('cut') else '–'} |" for k,v in V.items()))
W('GUNSMITH_RELOAD_AUDIO_MATRIX.md',"""# Reload audio matrix

The order in which each weapon's mechanism was heard. Hand, cloth, sling and loose-round sounds are left out here.

| Weapon | Rounds left | Empty |
|---|---|---|
"""+'\n'.join(f"| {k} | {seq(v.get('tac'))} | {seq(v.get('emp'))} |" for k,v in V.items() if v['kind']!='melee')+"""

Rules that are tested for every weapon: one removal and one seating per reload; the seating sound falls on the frame in which the magazine is home; a reload with a round chambered works no bolt; an empty reload chambers once, after seating; HK slap only on MP5, HK33, HK91, CETME and Lachmann patterns; belt guns play latch, cover, box, belt, tray, cover in order.
Married: magazines touch (`clack`), old out, change over, `well`, `seat`, old one stowed. L-swap: the same with the turn between. Pouch: `stow`. Fast: the old magazine lands on the floor (`floor`).""")
W('GUNSMITH_INSPECTION_AUDIO.md',"""# Inspection audio

Inspections speak through the step that is on screen: selector, turret, charging handle, bolt, cylinder, cover. Hands, cloth and loose rounds follow the motion of the frame. Leaving an inspection fades what is still sounding within 40 ms.

| Weapon | Heard, in order |
|---|---|
"""+'\n'.join(f"| {k} | {', '.join(dict.fromkeys(nm(v['look'])))} |" for k,v in V.items()))
W('GUNSMITH_SUPPRESSOR_AUDIO.md',f"""# Suppressor audio

A suppressed shot is drawn separately; it is not the open shot turned down. The blast wave is longer and lower, the bullet crack stays when the bullet is faster than sound, gas hisses at a pitch set by the can, the can rings, and the action is louder in the mix. The first shot after six quiet seconds has the extra pop of air burning in a cold can.

| Suppressor | Volume | Hiss Hz | Ring Hz | Gas flow |
|---|---|---|---|---|
| Monolithic | 1.50 | 2050 | 520 | .45 |
| Tactical | 1.00 | 2700 | 760 | .70 |
| Quartermaster | 1.25 | 2350 | 610 | .95 |
| Shadowstrike | .85 | 3300 | 940 | .55 |
| Agency | 1.15 | 3000 | 690 | .30 |
| Pistol cans and built-in cans | from the part or the model | | | |

Measured on {len(G)} weapons: quieter by {min(r['supDb'] for r in G)}–{max(r['supDb'] for r in G)} dB; change of tone with loudness taken out {min(r['supShape'] for r in G)} dB or more; Monolithic against Tactical {min(r['can'] for r in G)}–{max(r['can'] for r in G)} dB. On some weapons two cans are therefore close to each other.""")
W('GUNSMITH_GEAR_AND_MAGAZINE_AUDIO.md',"""# Gear and magazine audio

Nothing here is on a timer. Each frame `createFoley` looks at what the picture shows:

| Seen | Heard |
|---|---|
| A glove arrives on something (reach 93 %) | touch, or draw at the pouch |
| A hand goes back to its place | grip |
| The magazine changes speed or turns fast while it is out of the gun | rattle; drum: drumroll; belt box: belt |
| How full the magazine is | half full rattles most, full and empty least |
| The whole weapon swings | sling or cloth, more for heavy weapons |
| Aiming, changing posture | grip, cloth, sling |
| Walking, sprinting | steps on the real bob of the view; gear and sling between them |

Each has a minimum gap, so none repeats like a machine. A weapon at rest is silent (tested for all).
The player wears gloves, sleeves and magazine pouches. There is no holster or helmet, so there is no sound for them.""")
W('GUNSMITH_AUDIO_STATE_SYNCHRONIZATION.md',f"""# State and timing

- The reload clips fire short words (`out`, `in`, `back`, `fwd`) from the same event list that moves ammunition. `part()` in `engine.js` turns the word into the real part of the weapon in hand.
- One event, one sound. No second timer exists, so sound cannot drift from the picture; slow motion delays both.
- Weapon switch, firing out of an inspection, or a broken-off reload: the clip is dropped with its remaining events, and what sounds is faded in 40 ms (`hush`).
- Tested: {sum(1 for v in V.values() if v.get('cut') and v['cut'][0]=='reload')} weapons, reload broken off by a switch at 30 %: nothing of the reload is heard afterwards.""")
W('GUNSMITH_AUDIO_ENGINE_ARCHITECTURE.md',"""# Audio engine

| File | Work |
|---|---|
| `arsenal/src/audio/profiles.js` | cartridge, barrel, action, build, magazine and suppressor of every weapon as numbers |
| `arsenal/src/audio/synth.js` | draws gunshots, 68 kinds of part sound and five places into buffers; plain arithmetic, also runs in Node |
| `arsenal/src/audio/engine.js` | Web Audio graph, caching, voices, mapping of events to parts, foley |
| `arsenal/sound_ui.js` | sound studio |
| `arsenal/tools/audio_audit.mjs`, `audio_docs.py` | measurements, these documents |

Graph: voice → distance filter → pan → bus (gunfire, mechanism, magazine, gear, movement) → master → limiter. Gunfire and mechanism also feed the room.
A gunshot = blast wave + bullet crack above the speed of sound + burning gas + gas port report + ring of bore and receiver + push. Six variants per weapon; level, pitch and texture change from shot to shot, and a part of the texture stays with the weapon.
Settings are kept in `pcmGsAudio`. The game's own mute and effects volume still rule over everything.""")
W('GUNSMITH_ENVIRONMENTAL_AUDIO.md',"""# Places

| Place | Reverberation s | First echo ms |
|---|---|---|
| Indoor range (default, the place you see) | .85 | 11 |
| Small room | .32 | 5 |
| Large hall | 2.1 | 21 |
| Between buildings | 1.25 | 45 |
| Open field | 1.7, faint | 310 |

The room is added while playing; the weapon's buffer stays dry. Distance lowers level, darkens the sound, delays it by the speed of sound and raises the share of echo; past 60 m an own distant version is used. A wall in between takes off the highs. Suppressed fire fades with distance faster.
In the range the player's own weapon is always at 0 m. Distance, side and wall are set in the sound studio, because nobody else shoots in the range.""")
sz=[len(set(nm(v['look']))) for v in V.values()]
W('GUNSMITH_AUDIO_PERFORMANCE_REPORT.md',"""# Audio performance

Measured in this development container (2 shared cores, no real device):

- One gunshot: about 10–17 ms to draw, once. One part sound: about 3 ms. Shots are drawn ahead in slices with 12 ms pauses when a weapon is picked up; part sounds on first use.
- At most 26 voices, at most 7 gunshots at once. The player's own shot always wins; cloth and steps give way first.
- Up to 8 weapons stay in memory; the test stays under 14 MB.
- No download: 0 bytes of audio files.

Not measured: frame time and battery on a real phone.""")
W('GUNSMITH_AUDIO_QA_REPORT.md',f"""# Audio QA

| Check | Result |
|---|---|
| Weapons in the registry / answered | {len(R)} / {len(V)} |
| Firearms without cartridge | {sum(1 for r in R if r['cls']!='me' and not r['cal'])} |
| Broken or silent buffers | {sum(1 for r in G if r['bad'])} |
| Blind test, one new shot picked out of {len(G)} weapons | {B1['pct']} % of {B1['all']} |
| Blind test, five shots | {B5['pct']} % of {B5['all']} |
| Gap to the closest other weapon | smallest {min(r['gap'] for r in G)} dB, median {med([r['gap'] for r in G])} dB |
| The same weapon against itself | median {med([r['self'] for r in G])} dB |

The blind test is a program comparing spectra. It says the sounds are different, not that a person would name the gun.
Closest pairs: {'; '.join(f"{r['id']} and {r['near']} ({r['gap']} dB)" for r in sorted(G,key=lambda r:r['gap'])[:8:2])}.

`frontend/tests/gunsmith_audio_test.py`: timing, order, mechanism, ammunition, interruption, idle silence, voices, studio on desktop, phone and landscape sizes (emulated).

{NOTE}""")
