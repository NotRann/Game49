"""Writes the magazine technique documents from frontend/tests/magazine_test.py (/tmp/duo_rows.json). Run from the repository root."""
import json
D=json.load(open('/tmp/duo_rows.json'));W=lambda f,t:open(f'GUNSMITH_{f}.md','w').write(t.strip()+'\n')
M=[d for d in D if d['fit']['mar']];L=[d for d in D if d['fit']['ell']];N={'auto':'automatic','tac':'standard','pouch':'pouch','mar':'married','ell':'L'}
wr=max(d.get('wr',0) for d in D);mx=max(d.get('max',0) for d in D);bad=[d['id'] for d in D if d['e']]
NOT='''## Not checked

- No real phone, Safari, Firefox or real graphics card. Pictures come from a software renderer in Chromium.
- No comparison with filmed reloads. The moves follow the description in the request and general knowledge of these techniques.
- Nobody has listened to the sounds against the motion.'''
W('MARRIED_RELOAD',f'''# Married magazine reload

Code: `arsenal/src/duo.js`, kind `mar`. Firing range only.

1. The support hand takes the fresh magazine from the pouch.
2. It lays it flat against the left side of the magazine in the weapon, a little lower. The fingers close around both.
3. The release is pressed. Both come out as one block: straight down, or rocked about the front lug on Kalashnikov-type weapons.
4. The block moves sideways until the fresh one stands under the well, then goes in along the weapon's own path.
5. The hand slides down the seated magazine with the old one, closes on it alone and puts it into the pouch.

On pistols the old magazine first drops 7 cm out of the grip into the waiting hand, because only its base can be reached before that.

Available on {len(M)} weapons: single or double stack box magazines up to 3.6 cm wide, 9 cm deep and 26 cm long.

{NOT}''')
W('L_SWAP_RELOAD',f'''# L-swap reload

Code: `arsenal/src/duo.js`, kind `ell`. Firing range only.

1. The support hand takes the fresh magazine from the pouch.
2. It holds it across the bottom of the magazine in the weapon, bullets forward. The two form an L with the hand at the corner.
3. The release is pressed and the L comes out.
4. The hand turns a quarter turn. The old magazine now lies flat, the fresh one stands upright. During the turn the open side of the L faces the player.
5. The fresh one goes in along the weapon's own path; the old one is drawn away below it and put into the pouch.

Difference from the married method: other grip, other contact (base to side instead of side to side), a rotation of 90 degrees instead of a sideways move, other clearance path.

Available on {len(L)} weapons. Not offered where the lying magazine has no room: bullpups, strongly curved, longer than 22 cm or deeper than 8 cm.

{NOT}''')
W('MAGAZINE_RETENTION_INVENTORY','''# Magazine inventory

Code: `arsenal/src/mags.js`. The rules of Realism and Brawl are not changed.

- Every magazine has an id and its own number of rounds. The number is written when it leaves the weapon and read when it goes back in.
- The chambered round stays in the weapon. A reload with rounds left ends at capacity + 1. Belt weapons fire from an open bolt and get no extra round.
- Spares: 4 for long guns, 3 for pistols, 2 for drums and belt boxes. The fullest one is taken first. If nothing fuller is left there is no reload.
- An old magazine is in the inventory from the moment it leaves the well, the fresh one until it is latched. A reload broken off anywhere loses nothing; the next one starts with the fresh magazine.
- Automatic keeps magazines with rounds in them and drops empty ones. "All" keeps every one, "drop" none.
- Rounds are lost only by dropping a magazine. New magazines come only from the refill button, a reset, or when every spare is empty; the range then says so.''')
W('MAGAZINE_TECHNIQUE_COVERAGE',f'''# Technique coverage

{len(D)} weapons have a detachable magazine or belt box. Married: {len(M)}. L: {len(L)}. A technique that does not fit falls back to the pouch, and the range says so.

Reasons for "no": *shape* = drum, belt box, helix, top or side magazine, taped double magazine. *size* = too long, wide, deep or curved for one hand. *bullpup* = no room for a lying magazine next to the shoulder.

| Weapon | Married | L | Automatic picks | Reason |
|---|---|---|---|---|
'''+'\n'.join(f"| {d['id'].split('|')[1]} ({d['id'].split('|')[0]}) | {'yes' if d['fit']['mar'] else 'no'} | {'yes' if d['fit']['ell'] else 'no'} | {N.get(d['use']['auto'],d['use']['auto'])} | {'' if d['fit']['mar'] and d['fit']['ell'] else d['fit']['why']} |" for d in D))
W('MAGAZINE_RELOAD_VISUAL_QA',f'''# Visual check of the magazine techniques

## Measured in every frame

Each technique on every weapon that has it, with 2 rounds, half and one round short of full ({3*(len(M)+len(L))} reloads):

| Check | Result |
|---|---|
| Weapons with a finding | {len(bad)} {', '.join(bad[:10])} |
| Rounds in weapon + pouch constant, no id twice | {'yes' if not bad else 'see above'} |
| Both magazines present while joined | {'yes' if not bad else 'see above'} |
| Largest step of a magazine between two frames at 60 per second | {mx:.1f} cm (limit 9) |
| Largest wrist angle | {wr} degrees (limit 75) |

Also: both techniques broken off at seven moments on four weapons with a weapon switch, magazine A with 13 rounds coming back as the same magazine with 13, aiming restored after the reload.

## Looked at as picture series

M4A1 and MP5A3 (L), AK-47, FAMAS F1, OTs-9 and SCAR-H (married), Glock 17 and Uzi (both), SCAR-L (L).

- Corrected after looking: the L was hidden behind the hand; the pouch hand came from above; pistols were wrongly treated as bullpups.
- Still visible: on pistols with the L method the lying magazine passes very close to the wrist. The index finger stays straight while the hand is at the pouch.

The other weapons were measured but not looked at one by one.

{NOT}''')
print(len(D),len(M),len(L),bad[:5])
