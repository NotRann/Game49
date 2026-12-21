"""Q6 pixel-art generator. Original art drawn in code (PIL) -> PNG tilesets + atlases. 16px tile grid, 24px characters.
Run: python3 tools/gen_art.py   (writes public/art/*.png + *.json)"""
import json, random, os
from PIL import Image, ImageDraw
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'art')
os.makedirs(OUT, exist_ok=True)
H = lambda s: tuple(int(s[i:i+2], 16) for i in (1, 3, 5)) + (255,)
NAVY, CHAR, PURP, MAG, CYAN, TEAL, AMB, RED, WHT = map(H, ['#0a1020', '#14161d', '#4b3a6e', '#ff2e9a', '#37e6ff', '#1aa6a0', '#ffb43a', '#b3282d', '#f2fbff'])
def sh(c, k):  # shade colour (k<1 darker, >1 lighter)
    return tuple(max(0, min(255, int(v * k))) for v in c[:3]) + (255,)
def mix(a, b, t): return tuple(int(a[i] * (1 - t) + b[i] * t) for i in range(3)) + (255,)
def noise(img, rng, amt=10, dens=.25):
    px = img.load()
    for y in range(img.height):
        for x in range(img.width):
            if rng.random() < dens:
                r, g, b, a = px[x, y]
                if a: d = rng.randint(-amt, amt); px[x, y] = (max(0, min(255, r + d)), max(0, min(255, g + d)), max(0, min(255, b + d)), a)
def tile(fn, seed=1):
    im = Image.new('RGBA', (16, 16), (0, 0, 0, 255)); d = ImageDraw.Draw(im); fn(d, im, random.Random(seed)); return im
def R(d, x0, y0, x1, y1, c): d.rectangle([min(x0, x1), min(y0, y1), max(x0, x1), max(y0, y1)], fill=c)

# ---------- tiles ----------
def wood(base):
    def f(d, im, r):
        R(d, 0, 0, 15, 15, base)
        for y in (0, 5, 10): R(d, 0, y, 15, y, sh(base, .72))
        for y, xs in ((0, 4), (5, 11), (10, 7)): R(d, xs, y + 1, xs, y + 4, sh(base, .8))
        noise(im, r, 8)
    return f
def checker(a, b):
    def f(d, im, r):
        for y in range(2):
            for x in range(2): R(d, x * 8, y * 8, x * 8 + 7, y * 8 + 7, a if (x + y) % 2 == 0 else b)
        R(d, 0, 0, 15, 0, sh(a, .8)); R(d, 0, 0, 0, 15, sh(a, .8)); noise(im, r, 6)
    return f
def flat(base, pat=None, n=7):
    def f(d, im, r):
        R(d, 0, 0, 15, 15, base)
        if pat: pat(d, im, r)
        noise(im, r, n, .3)
    return f
def wall_top(base):
    def f(d, im, r):
        R(d, 0, 0, 15, 15, base); R(d, 0, 0, 15, 1, sh(base, 1.25)); R(d, 0, 14, 15, 15, sh(base, .7)); noise(im, r, 5)
    return f
def wall_face(base, stripe=None, brick=False):
    def f(d, im, r):
        R(d, 0, 0, 15, 15, base)
        if brick:
            for y in range(0, 16, 4):
                R(d, 0, y + 3, 15, y + 3, sh(base, .62))
                off = 0 if (y // 4) % 2 == 0 else 4
                for x in range(off, 16, 8): R(d, x, y, x, y + 2, sh(base, .68))
        elif stripe:
            for x in range(1, 16, 4): R(d, x, 0, x, 11, stripe)
        R(d, 0, 12, 15, 12, sh(base, 1.3)); R(d, 0, 13, 15, 15, sh(base, .55)); noise(im, r, 6)
    return f
def window_face(base, glow):
    def f(d, im, r):
        wall_face(base, brick=True)(d, im, r)
        R(d, 3, 2, 12, 9, sh(glow, .55)); R(d, 4, 3, 11, 8, glow); R(d, 7, 3, 8, 8, sh(glow, .6)); R(d, 4, 5, 11, 5, sh(glow, .7))
        R(d, 2, 10, 13, 10, sh(base, 1.4))
    return f
def door_face(base, c):
    def f(d, im, r):
        wall_face(base, brick=True)(d, im, r); R(d, 3, 1, 12, 13, sh(c, .5)); R(d, 4, 2, 11, 13, c); R(d, 10, 8, 10, 9, AMB)
    return f

def mk_tileset(name, items):
    cols = 8; rows = (len(items) + cols - 1) // cols
    im = Image.new('RGBA', (cols * 16, rows * 16), (0, 0, 0, 0)); idx = {}
    for i, (k, fn) in enumerate(items):
        t = fn if isinstance(fn, Image.Image) else tile(fn, i + 3)
        im.paste(t, ((i % cols) * 16, (i // cols) * 16)); idx[k] = i
    im.save(f'{OUT}/{name}.png'); json.dump({'cols': cols, 'rows': rows, 'idx': idx}, open(f'{OUT}/{name}.json', 'w'))

wp_apt = H('#2c2a3d'); wood_a = H('#4a3329'); wood_b = H('#3f2b25')
mk_tileset('tiles_apt', [
    ('floor', wood(wood_a)), ('floor2', wood(wood_b)), ('rug', flat(PURP, lambda d, im, r: (R(d, 0, 0, 15, 0, sh(PURP, 1.3)), R(d, 3, 3, 12, 12, sh(PURP, .8))))),
    ('tile', checker(H('#5b6770'), H('#46515a'))), ('wall_top', wall_top(H('#0f1220'))),
    ('wall_face', wall_face(wp_apt, stripe=sh(wp_apt, 1.25))), ('window', window_face(wp_apt, CYAN)), ('black', flat(H('#05060a')))])
bk = H('#4a2a38'); bk2 = H('#2e3140')
mk_tileset('tiles_street', [
    ('asphalt', flat(H('#1b1e27'), None, 8)), ('line', flat(H('#1b1e27'), lambda d, im, r: R(d, 0, 7, 15, 8, AMB))), ('sidewalk', checker(H('#4a4f5c'), H('#40454f'))),
    ('curb', flat(H('#6b7080'), lambda d, im, r: (R(d, 0, 0, 15, 4, H('#8c92a3')), R(d, 0, 5, 15, 15, H('#1b1e27'))))),
    ('brick_top', wall_top(H('#12131a'))), ('brick_face', wall_face(bk, brick=True)), ('win_cyan', window_face(bk, CYAN)), ('win_amber', window_face(bk, AMB)),
    ('shop_door', door_face(bk, TEAL)), ('manhole', flat(H('#1b1e27'), lambda d, im, r: (d.ellipse([3, 3, 12, 12], fill=H('#2b2e3a'), outline=H('#3a3e4d')), R(d, 5, 7, 10, 7, H('#12131a'))))),
    ('puddle', flat(H('#1b1e27'), lambda d, im, r: (d.ellipse([2, 4, 13, 12], fill=H('#27406a')), R(d, 5, 6, 8, 6, CYAN)))),
    ('cross', flat(H('#1b1e27'), lambda d, im, r: [R(d, x, 0, x + 2, 15, H('#aab0be')) for x in (1, 6, 11)])), ('steel_top', wall_top(H('#1a1d24'))),
    ('steel_face', wall_face(H('#3c4352'), stripe=H('#2b303c'))), ('wet_walk', checker(H('#3d4a66'), H('#36425c'))), ('black', flat(H('#05060a')))])
cp = H('#1f2740')
mk_tileset('tiles_office', [
    ('carpet', flat(cp, lambda d, im, r: [R(d, x, y, x, y, sh(cp, 1.3)) for x in range(1, 16, 4) for y in range(1, 16, 4)])), ('carpet2', flat(H('#2a2038'), lambda d, im, r: R(d, 0, 0, 15, 0, sh(PURP, .9)))),
    ('hall', checker(H('#5a6a6c'), H('#4c5b5e'))), ('hall2', checker(H('#4c5b5e'), H('#42504f'))), ('marble', checker(H('#8a8a96'), H('#7a7a88'))),
    ('concrete', flat(H('#3a3d45'), None, 9)), ('raised', flat(H('#2c3340'), lambda d, im, r: (R(d, 0, 0, 15, 0, H('#1c212b')), R(d, 0, 0, 0, 15, H('#1c212b'))))),
    ('stair', flat(H('#505563'), lambda d, im, r: [R(d, 0, y, 15, y, H('#2a2e3a')) for y in (3, 7, 11, 15)])), ('hazard', flat(H('#2a2a2e'), lambda d, im, r: [d.polygon([(x, 15), (x + 4, 15), (x + 12, 0), (x + 8, 0)], fill=AMB) for x in (-6, 2, 10)])),
    ('wall_top', wall_top(H('#0e1018'))), ('wall_face', wall_face(H('#3f4a58'), stripe=H('#364150'))), ('wall_dark', wall_face(H('#2a2f3a'), stripe=H('#222732'))),
    ('wood', wood(H('#4f3a34'))), ('black', flat(H('#05060a')))])
mk_tileset('tiles_club', [
    ('floor', checker(H('#1c1430'), H('#241a3c'))), ('dance', checker(H('#3a1a4a'), H('#1a2a4a'))), ('dance2', checker(H('#1a2a4a'), H('#4a1a3c'))), ('stage', wood(H('#5a2f44'))),
    ('bar', flat(H('#4a2a20'), lambda d, im, r: R(d, 0, 0, 15, 2, H('#8a5a40')))), ('back', flat(H('#2a2d36'), None, 8)), ('wall_top', wall_top(H('#0c0a16'))),
    ('wall_face', wall_face(H('#2a1a40'), stripe=H('#40206a'))), ('wall_dark', wall_face(H('#222530'), stripe=H('#1a1d26'))), ('concrete', flat(H('#33363f'), None, 9)), ('black', flat(H('#05060a')))])

# ---------- atlas packer ----------
def pack(name, sprites, W=256):
    x = y = rowh = 0; frames = {}
    for k, im in sprites:
        w, h = im.size
        if x + w > W: x = 0; y += rowh + 1; rowh = 0
        frames[k] = (x, y, w, h); x += w + 1; rowh = max(rowh, h)
    sheet = Image.new('RGBA', (W, y + rowh + 1), (0, 0, 0, 0))
    for k, im in sprites: sheet.paste(im, frames[k][:2])
    sheet.save(f'{OUT}/{name}.png')
    json.dump({'frames': {k: {'frame': {'x': v[0], 'y': v[1], 'w': v[2], 'h': v[3]}, 'rotated': False, 'trimmed': False, 'spriteSourceSize': {'x': 0, 'y': 0, 'w': v[2], 'h': v[3]}, 'sourceSize': {'w': v[2], 'h': v[3]}} for k, v in frames.items()}, 'meta': {'image': name + '.png', 'size': {'w': sheet.width, 'h': sheet.height}, 'scale': '1'}}, open(f'{OUT}/{name}.json', 'w'))

# ---------- characters (24x24, facing east, top-down) ----------
LOOK = {  # jacket, trim, hair, skin
    'player': (H('#2a3a52'), TEAL, H('#15121a'), H('#c9a283')), 'guard': (H('#26304a'), H('#8a93a8'), H('#1b1b22'), H('#c4a085')),
    'custodian': (H('#5c5a3a'), H('#9a9468'), H('#3a2f28'), H('#b88f72')), 'supervisor': (H('#e4e6ee'), RED, H('#2a2024'), H('#c9a283')),
    'radio': (H('#3a2a52'), MAG, H('#22181e'), H('#c4a085')), 'recovery': (H('#1a1c24'), AMB, H('#101014'), H('#b88f72')),
    'inspector': (H('#6a6e78'), AMB, H('#3a2a22'), H('#c9a283')), 'operator': (H('#24344f'), CYAN, H('#4a2a22'), H('#c4a085')),
    'civ': (H('#7a3a5a'), H('#c78fb0'), H('#2a1a22'), H('#c9a283')), 'civ2': (H('#2f6a6a'), H('#8fd0c8'), H('#e0c070'), H('#c4a085'))}
def char(kind, weapon, pose):
    jk, tr, hr, sk = LOOK[kind]; im = Image.new('RGBA', (24, 24), (0, 0, 0, 0)); d = ImageDraw.Draw(im); o = (8, 8, 12, 255)
    sw = {'idle': 0, 'w1': 2, 'w2': -2, 'atk': 0, 'fire': 0}[pose]
    # feet
    R(d, 7 + sw // 2, 4, 11 + sw // 2, 6, o); R(d, 8 + sw // 2, 5, 10 + sw // 2, 5, H('#2a2a30'))
    R(d, 7 - sw // 2, 17, 11 - sw // 2, 19, o); R(d, 8 - sw // 2, 18, 10 - sw // 2, 18, H('#2a2a30'))
    # torso
    d.ellipse([6, 5, 17, 18], fill=o); d.ellipse([7, 6, 16, 17], fill=jk); R(d, 11, 7, 11, 16, tr)
    # arms (toward east)
    ax = 19 if pose in ('atk',) else 17
    for ay in (6, 17):
        R(d, 14, ay - 1, ax, ay, jk); R(d, ax, ay - 1, ax + 1, ay, sk)
    if weapon == 'pipe':
        R(d, 17, 9, 24 if pose == 'atk' else 22, 10, H('#9aa0aa')); R(d, 17, 9, 17, 10, H('#5a606a'))
    elif weapon == 'pistol':
        R(d, 18, 11, 22, 12, H('#15151a')); R(d, 18, 12, 19, 13, H('#15151a'))
        if pose == 'fire': R(d, 23, 10, 23, 13, H('#ffe08a')); R(d, 22, 11, 22, 12, WHT)
    elif weapon == 'bat':
        R(d, 17, 9, 24, 10, H('#7a4a2a'))
    # head
    d.ellipse([10, 8, 17, 15], fill=o); d.ellipse([11, 9, 16, 14], fill=sk); d.pieslice([10, 8, 17, 15], 90, 270, fill=hr)
    if kind in ('guard', 'recovery'): R(d, 14, 9, 17, 14, tr if kind == 'recovery' else H('#1a2238')); R(d, 16, 10, 17, 13, H('#0a0e18'))
    if kind == 'player': R(d, 10, 14, 13, 15, TEAL)
    if kind == 'custodian': R(d, 12, 8, 16, 9, H('#3a3820'))
    if kind == 'operator' or kind == 'radio': R(d, 10, 7, 14, 7, H('#e8e8f0')); R(d, 15, 12, 17, 12, H('#e8e8f0'))
    return im
def dead(kind):
    jk, tr, hr, sk = LOOK[kind]; im = Image.new('RGBA', (24, 24), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.ellipse([5, 8, 22, 18], fill=sh(RED, .55)); d.ellipse([7, 9, 18, 17], fill=(8, 8, 12, 255)); d.ellipse([8, 10, 17, 16], fill=jk)
    d.ellipse([16, 10, 21, 16], fill=sk); d.pieslice([16, 10, 21, 16], 90, 270, fill=hr); R(d, 3, 9, 6, 10, (8, 8, 12, 255)); R(d, 4, 16, 8, 17, (8, 8, 12, 255)); return im
sprites = []
for k in LOOK:
    for wpn in ('none', 'pipe', 'pistol'):
        for pose in ('idle', 'w1', 'w2', 'atk', 'fire'):
            if pose == 'fire' and wpn != 'pistol': continue
            if pose == 'atk' and wpn == 'pistol': continue
            sprites.append((f'{k}_{wpn}_{pose}', char(k, wpn, pose)))
    sprites.append((f'{k}_dead', dead(k)))
pack('chars', sprites, 320)

# ---------- props ----------
def P(w, h): im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); return im, ImageDraw.Draw(im)
OL = (8, 8, 12, 255)
def box(d, x0, y0, x1, y1, f, hi=1.25, lo=.7):
    R(d, x0, y0, x1, y1, OL); R(d, x0 + 1, y0 + 1, x1 - 1, y1 - 1, f); R(d, x0 + 1, y0 + 1, x1 - 1, y0 + 1, sh(f, hi)); R(d, x0 + 1, y1 - 1, x1 - 1, y1 - 1, sh(f, lo))
props = []
def add(k, w, h, fn): im, d = P(w, h); fn(d, im); props.append((k, im))
add('desk', 32, 16, lambda d, im: (box(d, 0, 0, 31, 15, H('#5a4030')), R(d, 3, 3, 12, 8, H('#d8d4c0')), R(d, 5, 5, 10, 5, H('#8a8a96')), R(d, 20, 4, 27, 11, H('#2a2f3a')), R(d, 21, 5, 26, 10, sh(CYAN, .5))))
add('desk_lamp', 32, 16, lambda d, im: (box(d, 0, 0, 31, 15, H('#4a3a34')), R(d, 24, 3, 28, 7, AMB), R(d, 4, 4, 14, 10, H('#cfcbb6'))))
add('cabinet', 16, 16, lambda d, im: (box(d, 0, 0, 15, 15, H('#6a7482')), R(d, 2, 3, 13, 3, H('#3a4250')), R(d, 2, 8, 13, 8, H('#3a4250')), R(d, 6, 5, 9, 5, H('#d0d4dc')), R(d, 6, 11, 9, 11, H('#d0d4dc'))))
add('cabinet2', 32, 16, lambda d, im: (box(d, 0, 0, 31, 15, H('#5a6472')), [R(d, x, 2, x, 13, H('#2e3440')) for x in (8, 16, 24)], [R(d, x - 5, 7, x - 3, 8, H('#d0d4dc')) for x in (8, 16, 24, 31)]))
add('rack', 16, 32, lambda d, im: (box(d, 0, 0, 15, 31, H('#20242e')), [R(d, 3, y, 12, y + 2, H('#0e1218')) or R(d, 4 + (y % 3), y + 1, 4 + (y % 3), y + 1, [CYAN, MAG, AMB][y % 3]) for y in range(3, 30, 4)]))
def tv(d, im, f=0):
    box(d, 0, 1, 15, 15, H('#3a3630')); R(d, 2, 3, 13, 11, OL); c = [sh(CYAN, .5), H('#c0c8d8'), OL][f]
    R(d, 3, 4, 12, 10, c)
    if f == 0:
        for y in range(4, 11, 2): R(d, 3, y, 12, y, sh(CYAN, .35))
    if f == 1:
        r = random.Random(5)
        for _ in range(26): R(d, r.randint(3, 12), r.randint(4, 10), r.randint(3, 12), r.randint(4, 10), r.choice([WHT, H('#5a5e6a'), H('#1a1c24')]))
    R(d, 11, 13, 12, 13, RED)
add('tv_on', 16, 16, lambda d, im: tv(d, im, 0)); add('tv_static', 16, 16, lambda d, im: tv(d, im, 1)); add('tv_off', 16, 16, lambda d, im: tv(d, im, 2))
add('phone', 10, 8, lambda d, im: (box(d, 0, 0, 9, 7, H('#a82a30')), R(d, 2, 2, 7, 5, H('#3a1216')), R(d, 3, 3, 6, 4, H('#d8d8e0')), R(d, 0, 3, 1, 4, OL)))
add('phone_ring', 10, 8, lambda d, im: (box(d, 0, 0, 9, 7, H('#c83a40')), R(d, 2, 2, 7, 5, H('#3a1216')), R(d, 3, 3, 6, 4, AMB), R(d, 0, 3, 1, 4, OL)))
add('player_deck', 12, 8, lambda d, im: (box(d, 0, 0, 11, 7, H('#3a3f4a')), d.ellipse([1, 1, 4, 4], fill=OL), d.ellipse([7, 1, 10, 4], fill=OL), R(d, 2, 2, 2, 2, WHT), R(d, 8, 2, 8, 2, WHT), R(d, 2, 5, 9, 5, RED)))
add('cassette', 10, 7, lambda d, im: (box(d, 0, 0, 9, 6, H('#e8e6e0')), R(d, 1, 1, 8, 2, RED), d.ellipse([1, 3, 3, 5], fill=OL), d.ellipse([6, 3, 8, 5], fill=OL)))
add('cassette_glow', 14, 11, lambda d, im: (d.ellipse([0, 0, 13, 10], fill=(255, 180, 58, 70)), d.ellipse([2, 1, 11, 9], fill=(255, 180, 58, 80))))
add('bed', 32, 24, lambda d, im: (box(d, 0, 0, 31, 23, H('#3a3250')), R(d, 2, 2, 9, 21, H('#d8d4e0')), R(d, 10, 2, 29, 21, H('#5a4a7a')), R(d, 10, 2, 29, 4, H('#7a6aa0')), R(d, 3, 4, 8, 8, H('#f0eef6'))))
add('couch', 32, 16, lambda d, im: (box(d, 0, 0, 31, 15, H('#5a2a44')), R(d, 2, 2, 29, 5, H('#7a3a5a')), R(d, 2, 7, 14, 13, H('#6a3250')), R(d, 16, 7, 29, 13, H('#6a3250'))))
add('table', 16, 16, lambda d, im: (box(d, 1, 1, 14, 14, H('#6a4a38')), R(d, 5, 5, 10, 10, H('#c8c4b0'))))
add('fridge', 16, 16, lambda d, im: (box(d, 0, 0, 15, 15, H('#aab4c0')), R(d, 2, 7, 13, 7, H('#6a7482')), R(d, 12, 3, 12, 5, H('#3a4250'))))
add('plant', 12, 12, lambda d, im: (d.ellipse([0, 0, 11, 11], fill=OL), d.ellipse([1, 1, 10, 10], fill=H('#1f6a40')), d.ellipse([3, 3, 8, 8], fill=H('#2f8a58')), R(d, 5, 5, 6, 6, H('#5a3a28'))))
add('chair', 10, 10, lambda d, im: (box(d, 0, 0, 9, 9, H('#4a3a50')), R(d, 1, 1, 8, 2, H('#6a5a70'))))
add('crate', 16, 16, lambda d, im: (box(d, 0, 0, 15, 15, H('#7a5a3a')), R(d, 0, 7, 15, 8, OL), R(d, 7, 0, 8, 15, OL)))
add('shelf', 32, 10, lambda d, im: (box(d, 0, 0, 31, 9, H('#4a3a30')), [R(d, x, 2, x + 2, 7, c) for x, c in zip(range(2, 28, 4), [RED, TEAL, AMB, PURP, MAG, CYAN, WHT])]))
add('counter', 32, 16, lambda d, im: (box(d, 0, 0, 31, 15, H('#6a6a76')), R(d, 3, 3, 28, 4, H('#9a9aa8')), R(d, 6, 8, 12, 12, H('#2a2f3a')), R(d, 7, 9, 11, 11, sh(CYAN, .6))))
add('bench', 32, 10, lambda d, im: box(d, 0, 0, 31, 9, H('#5a4a40')))
add('cooler', 10, 10, lambda d, im: (box(d, 0, 0, 9, 9, H('#d0d8e0')), d.ellipse([2, 1, 7, 6], fill=sh(CYAN, .8))))
add('monitors', 24, 10, lambda d, im: (box(d, 0, 0, 23, 9, H('#222630')), [R(d, x, 2, x + 4, 7, sh(CYAN, .55)) for x in (2, 9, 16)], [R(d, x + 1, 3, x + 3, 4, WHT) for x in (2, 9, 16)]))
add('dumpster', 32, 16, lambda d, im: (box(d, 0, 0, 31, 15, H('#2a5a48')), R(d, 2, 2, 29, 4, H('#3a7a60')), R(d, 0, 8, 31, 8, OL)))
add('trash', 10, 10, lambda d, im: (d.ellipse([0, 0, 9, 9], fill=OL), d.ellipse([1, 1, 8, 8], fill=H('#5a606a')), d.ellipse([3, 3, 6, 6], fill=H('#2a2e38'))))
def car(c):
    def f(d, im):
        box(d, 0, 0, 47, 23, c); R(d, 12, 3, 33, 20, sh(c, .8)); R(d, 14, 5, 31, 18, H('#1a2238')); R(d, 15, 6, 22, 17, sh(CYAN, .35)); R(d, 44, 3, 46, 7, AMB); R(d, 44, 16, 46, 20, AMB); R(d, 1, 3, 2, 7, RED); R(d, 1, 16, 2, 20, RED)
    return f
add('car_a', 48, 24, car(H('#7a2a44'))); add('car_b', 48, 24, car(H('#2a4a6a')))
add('lamp', 8, 8, lambda d, im: (d.ellipse([0, 0, 7, 7], fill=OL), d.ellipse([2, 2, 5, 5], fill=AMB)))
add('glow', 64, 64, lambda d, im: [d.ellipse([32 - r, 32 - r, 32 + r, 32 + r], fill=(255, 255, 255, int(5 + (1 - r / 32) * 14))) for r in range(32, 2, -2)])
add('glow_hard', 64, 64, lambda d, im: [d.ellipse([32 - r, 32 - r, 32 + r, 32 + r], fill=(255, 255, 255, int(8 + (1 - r / 32) * 24))) for r in range(32, 2, -1)])
add('vending', 16, 16, lambda d, im: (box(d, 0, 0, 15, 15, H('#8a2a4a')), R(d, 2, 2, 13, 8, sh(CYAN, .5)), R(d, 2, 10, 13, 12, OL)))
add('stairs', 32, 16, lambda d, im: (box(d, 0, 0, 31, 15, H('#4a4f5c')), [R(d, x, 1, x, 14, H('#1e222c')) for x in range(4, 31, 4)], [R(d, 24, 7, 29, 8, AMB)]))
add('fire_escape', 16, 32, lambda d, im: (box(d, 0, 0, 15, 31, H('#3a4250')), [R(d, 1, y, 14, y, OL) for y in range(3, 30, 3)]))
add('keypad', 6, 8, lambda d, im: (box(d, 0, 0, 5, 7, H('#2a2f3a')), R(d, 1, 1, 4, 2, sh(CYAN, .6)), R(d, 1, 4, 4, 6, H('#6a7080'))))
add('newspaper', 10, 8, lambda d, im: (box(d, 0, 0, 9, 7, H('#d8d4c0')), [R(d, 1, y, 8, y, H('#6a6a70')) for y in (3, 5)], R(d, 1, 1, 5, 1, OL)))
add('photo', 8, 8, lambda d, im: (box(d, 0, 0, 7, 7, H('#e8e4d8')), R(d, 1, 1, 6, 5, H('#5a6a7a')), R(d, 3, 2, 4, 4, H('#c9a283'))))
add('note', 8, 8, lambda d, im: (box(d, 0, 0, 7, 7, H('#f0e890')), [R(d, 1, y, 6, y, H('#6a6430')) for y in (2, 4)]))
add('keycard', 8, 6, lambda d, im: (box(d, 0, 0, 7, 5, H('#2a7a8a')), R(d, 1, 1, 6, 1, WHT)))
add('key', 8, 5, lambda d, im: (R(d, 0, 1, 3, 3, AMB), R(d, 3, 2, 7, 2, AMB), R(d, 6, 3, 7, 4, AMB)))
add('pistol', 10, 6, lambda d, im: (R(d, 0, 1, 8, 3, OL), R(d, 1, 2, 7, 2, H('#6a707c')), R(d, 1, 4, 3, 5, OL)))
add('pipe', 12, 4, lambda d, im: (R(d, 0, 0, 11, 3, OL), R(d, 1, 1, 10, 2, H('#9aa0aa'))))
add('ammo', 8, 8, lambda d, im: (box(d, 0, 0, 7, 7, H('#7a6a2a')), R(d, 2, 2, 5, 5, AMB)))
add('medkit', 8, 8, lambda d, im: (box(d, 0, 0, 7, 7, WHT), R(d, 3, 1, 4, 6, RED), R(d, 1, 3, 6, 4, RED)))
add('bullet', 4, 2, lambda d, im: (R(d, 0, 0, 3, 1, AMB), R(d, 3, 0, 3, 1, WHT)))
add('flash', 10, 10, lambda d, im: (d.ellipse([0, 0, 9, 9], fill=(255, 224, 138, 200)), d.ellipse([3, 3, 6, 6], fill=WHT)))
add('blood', 10, 8, lambda d, im: (d.ellipse([0, 1, 9, 6], fill=sh(RED, .6)), d.ellipse([3, 2, 7, 5], fill=sh(RED, .45))))
add('px', 2, 2, lambda d, im: R(d, 0, 0, 1, 1, WHT))
def door(vert, openn, lock):
    def f(d, im):
        if not openn:
            if vert: box(d, 5, 0, 10, 15, H('#6a4a38')); R(d, 8, 7, 9, 8, AMB)
            else: box(d, 0, 5, 15, 10, H('#6a4a38')); R(d, 7, 8, 8, 9, AMB)
            if lock: R(d, 6 if vert else 1, 1 if vert else 6, 7 if vert else 2, 2 if vert else 7, RED)
        else:
            if vert: R(d, 5, 0, 10, 1, OL); R(d, 6, 1, 9, 1, H('#6a4a38')); R(d, 5, 14, 10, 15, OL)
            else: R(d, 0, 5, 1, 10, OL); R(d, 1, 6, 1, 9, H('#6a4a38')); R(d, 14, 5, 15, 10, OL)
    return f
for v in (0, 1):
    for o in (0, 1):
        add(f"door_{'v' if v else 'h'}{'_open' if o else ''}", 16, 16, door(v, o, False))
add('door_h_lock', 16, 16, door(0, 0, True)); add('door_v_lock', 16, 16, door(1, 0, True))
add('neon_sign', 24, 8, lambda d, im: (R(d, 0, 0, 23, 7, OL), R(d, 1, 1, 22, 6, sh(MAG, .45)), [R(d, x, 2, x + 2, 5, MAG) for x in (3, 8, 13, 18)]))
add('poster', 8, 10, lambda d, im: (box(d, 0, 0, 7, 9, H('#7a2a5a')), R(d, 2, 2, 5, 3, CYAN), R(d, 2, 5, 5, 7, AMB)))
pack('props', props, 320)
print('art ok', len(sprites), len(props))
