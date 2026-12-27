#!/usr/bin/env python3
"""Draws the site's Warli art: `npm run art` writes the SVG files in public/art/warli/.

White rice-paste line and dot on a red-earth wall (EDITORIAL_GUIDE "Visual direction", 2026-12-27). Everything is
drawn from fixed seeds, so the files are the same on every run. Scenes with people are drawn twice with different
poses ("-a" and "-b"); the page shows the two turn by turn, which is the stop-motion.
"""
import math, os, random
from math import sin, cos, pi, radians as rad

OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'public', 'art', 'warli')
NIGHT, GERU, GERU_D, CREAM, TURM, INK = '#23120C', '#8A3A22', '#6E2C19', '#F6EEDD', '#EFC062', '#2B1710'
rnd = random.Random(11)
R = rnd.uniform
f = lambda v: ('%.1f' % v).rstrip('0').rstrip('.')


def circ(cx, cy, r):
    return 'M%s,%s a%s,%s 0 1 0 %s,0 a%s,%s 0 1 0 %s,0 ' % (f(cx - r), f(cy), f(r), f(r), f(2 * r), f(r), f(r), f(-2 * r))


def line(*pts):
    return 'M' + ' L'.join('%s,%s' % (f(x), f(y)) for x, y in pts) + ' '


def tri(a, b, c):
    return 'M%s,%s L%s,%s L%s,%s Z ' % (f(a[0]), f(a[1]), f(b[0]), f(b[1]), f(c[0]), f(c[1]))


def fig(x, y, s=1.0, rot=0.0, aL=(70, 80), aR=(70, 80), lL=(6, 4), lR=(6, 4), bun=0):
    """A Warli person: two triangles tip to tip, a round head, line limbs. (x, y) is the feet."""
    c, sn = cos(rot), sin(rot)
    Pt = lambda dx, dy: (x + s * (dx * c + dy * sn), y + s * (dx * sn - dy * c))
    hip, waist, sh, head = 14, 23, 34, 40
    fl = tri(Pt(-6, sh), Pt(6, sh), Pt(0, waist)) + tri(Pt(-5, hip), Pt(5, hip), Pt(0, waist)) + circ(*Pt(0, head), 3.7 * s)
    if bun:
        fl += circ(*Pt(bun * 4.6, head + 1.6), 1.9 * s)
    st = line(Pt(0, sh), Pt(0, head - 3.4))
    hands = []
    for sg, (a, b) in ((-1, aL), (1, aR)):
        a, b = rad(a), rad(b)
        S = (sg * 6, sh)
        E = (S[0] + 9 * sg * sin(a), S[1] - 9 * cos(a))
        H = (E[0] + 9 * sg * sin(b), E[1] - 9 * cos(b))
        st += line(Pt(*S), Pt(*E), Pt(*H))
        hands.append(Pt(*H))
    for sg, (a, b) in ((-1, lL), (1, lR)):
        a, b = rad(a), rad(b)
        S = (sg * 3.2, hip)
        K = (S[0] + 7 * sg * sin(a), S[1] - 7 * cos(a))
        F = (K[0] + 7.5 * sg * sin(b), K[1] - 7.5 * cos(b))
        st += line(Pt(*S), Pt(*K), Pt(*F), Pt(F[0] + sg * 2.2, F[1]))
    return fl, st, hands[0], hands[1]


def seat(x, y, s=1.0, face=1, point=False):
    fl = tri((x - 9 * s, y), (x + 9 * s, y), (x, y - 8 * s)) + tri((x - 6 * s, y - 20 * s), (x + 6 * s, y - 20 * s), (x, y - 8 * s)) + circ(x, y - 26 * s, 3.7 * s)
    st = line((x, y - 20 * s), (x, y - 23 * s))
    st += line((x - face * 6 * s, y - 20 * s), (x - face * 9 * s, y - 11 * s), (x - face * 6 * s, y - 4 * s))
    if point:
        st += line((x + face * 6 * s, y - 20 * s), (x + face * 12 * s, y - 27 * s), (x + face * 17 * s, y - 37 * s))
    else:
        st += line((x + face * 6 * s, y - 20 * s), (x + face * 10 * s, y - 12 * s), (x + face * 7 * s, y - 4 * s))
    return fl, st


def grp(fl, st, sw=2, cls='', extra=''):
    return '<g %s%s><path d="%s" fill="%s"/><path d="%s" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round"/></g>' % (
        ('class="%s" ' % cls) if cls else '', extra, fl.strip(), CREAM, st.strip(), CREAM, sw)


# ---------- the dance spiral (stands where the galaxy stood) ----------
def spiral(frame):
    fl = st = ''
    th, prev, i = 0.0, None, 0
    while th < 16.3:
        r = 62 + 16.6 * th
        x, y = 380 + r * cos(th), 380 + r * sin(th)
        odd = (i + frame) % 2
        a, b, c, d = fig(x, y, 0.8, th + pi / 2,
                         aL=(58, 66) if odd else (48, 58), aR=(48, 58) if odd else (58, 66),
                         lL=(30, -14) if odd else (5, 4), lR=(5, 4) if odd else (30, -14), bun=(1 if i % 3 == 0 else 0))
        fl += a; st += b
        if prev:
            st += line(prev, c)
        prev = d
        th += 30.5 / r
        i += 1
    return grp(fl, st, 1.7)


def centre():
    d = circ(380, 380, 9)
    for n, r, rr in ((12, 21, 1.8), (20, 33, 1.5), (28, 45, 1.2)):
        for k in range(n):
            a = 2 * pi * k / n + r
            d += circ(380 + r * cos(a), 380 + r * sin(a), rr)
    return '<path d="%s" fill="%s"/>' % (d.strip(), CREAM)


# ---------- huts, flames, small trees ----------
def hut(x, y, w=46, h=28):
    st = line((x - w / 2, y), (x - w / 2, y - h), (x + w / 2, y - h), (x + w / 2, y))
    st += line((x - w / 2 - 7, y - h), (x, y - h - 26), (x + w / 2 + 7, y - h), (x - w / 2 - 7, y - h))
    for k in range(1, 6):
        t = k / 6
        st += line((x - (w / 2 + 7) * (1 - t), y - h - 26 * t), (x + (w / 2 + 7) * (1 - t), y - h - 26 * t))
    st += line((x - 5, y), (x - 5, y - 15), (x + 5, y - 15), (x + 5, y))
    for k in range(1, 4):
        st += line((x - w / 2 + 3, y - h + k * 7), (x - 9, y - h + k * 7)) + line((x + 9, y - h + k * 7), (x + w / 2 - 3, y - h + k * 7))
    return st


def flames(x, y, frame, n=5, hgt=44):
    st = ''
    r2 = random.Random(int(x) * 7 + frame)
    for k in range(n):
        fx = x + (k - (n - 1) / 2) * 9
        pts, yy = [], y
        hh = hgt * (0.55 + 0.45 * r2.random()) * (1 if k not in (0, n - 1) else 0.6)
        m = 6
        for j in range(m + 1):
            pts.append((fx + (4 if (j + k + frame) % 2 else -4) * (1 - j / m), yy - hh * j / m))
        st += line(*pts)
    return st


def tree_small(x, y, hgt, seed, spread=1.0):
    r2 = random.Random(seed)
    st = line((x - 3, y), (x - 1.5, y - hgt * 0.45)) + line((x + 3, y), (x + 1.5, y - hgt * 0.45))
    lf = ''

    def br(bx, by, ang, ln, depth):
        nonlocal st, lf
        n = max(2, int(ln / 9))
        pts = [(bx, by)]
        for k in range(n):
            ang += r2.uniform(-.14, .14)
            bx += 9 * cos(ang); by += 9 * sin(ang)
            pts.append((bx, by))
            for sg in (-1, 1):
                lf += line((bx, by), (bx + 6.5 * cos(ang + sg * .9), by + 6.5 * sin(ang + sg * .9)))
        st += line(*pts)
        if depth < 2:
            for sg in (-1, 1):
                br(bx, by, ang + sg * r2.uniform(.35, .7) * spread, ln * .62, depth + 1)

    for a in (-1.05, -.35, 0, .35, 1.05):
        br(x, y - hgt * 0.42, -pi / 2 + a * spread, hgt * 0.34, 0)
    return st, lf


def strokes(d, sw=2, op=1, cls=''):
    return '<path %sd="%s" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round"%s/>' % (
        ('class="%s" ' % cls) if cls else '', d.strip(), CREAM, sw, '' if op == 1 else ' opacity="%s"' % op)


def ground(x0, x1, y, seed=1):
    r2 = random.Random(seed)
    pts = [(x, y + r2.uniform(-1.6, 1.6)) for x in range(x0, x1 + 1, 40)]
    d = line(*pts)
    dots = ''
    for x in range(x0 + 10, x1, 26):
        dots += circ(x + r2.uniform(-5, 5), y + 9 + r2.uniform(-2, 2), 1.3)
    return strokes(d, 2) + '<path d="%s" fill="%s" opacity=".8"/>' % (dots.strip(), CREAM)


# ---------- frieze 1: war ----------
def war(frame):
    fl = st = ''
    G = 196
    # attackers come from the left with spears and bows
    xs = [70, 118, 166, 214, 262, 310, 358, 406]
    for i, x in enumerate(xs):
        odd = (i + frame) % 2
        if i % 3 == 2:   # archer
            a, b, hl, hr = fig(x, G, 1.15, 0.05, aL=(40, 20), aR=(92, 92), lL=(22, -8) if odd else (4, 4), lR=(4, 4) if odd else (22, -8))
            hx, hy = hr
            b += 'M%s,%s Q%s,%s %s,%s ' % (f(hx), f(hy - 17), f(hx + 14), f(hy), f(hx), f(hy + 17)) + line((hx, hy - 17), (hx, hy + 17))
            b += line((hx - 14, hy), (hx + 20, hy)) + line((hx + 15, hy - 3.5), (hx + 20, hy), (hx + 15, hy + 3.5))
        else:            # spear
            a, b, hl, hr = fig(x, G, 1.15, 0.08, aL=(30, 15), aR=(120, 160) if odd else (110, 150), lL=(24, -8) if odd else (4, 4), lR=(4, 4) if odd else (24, -8))
            hx, hy = hr
            b += line((hx - 16, hy + 20), (hx + 26, hy - 30))
            a += tri((hx + 26, hy - 30), (hx + 18, hy - 27), (hx + 23, hy - 21))
        fl += a; st += b
    # arrows in the air
    for (ax, ay) in ((480, 96), (530, 118), (505, 70 + frame * 4)):
        st += line((ax - 16, ay + 3), (ax + 16, ay - 3)) + line((ax + 11, ay - 6), (ax + 16, ay - 3), (ax + 12, ay + 1))
    # the fallen
    for x, r in ((560, pi / 2), (650, -pi / 2), (900, pi / 2)):
        a, b, _, _ = fig(x, G - 6, 1.1, r, aL=(120, 150), aR=(40, 20), lL=(10, 10), lR=(20, -10))
        fl += a; st += b
    # the city: huts, burning
    for x in (700, 790, 980, 1075):
        st += hut(x, G, 50 if x != 790 else 60, 30)
    fla = flames(700, G - 58, frame) + flames(790, G - 60, frame + 1, 6, 56) + flames(1075, G - 58, frame + 2) + flames(980, G - 58, frame + 3, 4, 34)
    # people running, arms up
    for i, x in enumerate((850, 1010, 1130)):
        odd = (i + frame) % 2
        a, b, _, _ = fig(x, G, 1.1, 0.12, aL=(150, 170), aR=(150, 175) if odd else (140, 160), lL=(34, -12) if odd else (-8, 20), lR=(-8, 20) if odd else (34, -12), bun=1 if i != 1 else 0)
        fl += a; st += b
    return grp(fl, st, 2.1) + strokes(fla, 2, .95)


# ---------- frieze 2: sages under the night sky ----------
def sages(frame):
    fl = st = ''
    G = 232
    for i, (x, fc, pt) in enumerate(((430, 1, False), (492, 1, True), (708, -1, False), (770, -1, True), (832, -1, False))):
        a, b = seat(x, G, 1.3, fc, pt)
        fl += a; st += b
    fire = line((572, G), (628, G)) + line((578, G - 4), (622, G - 12)) + line((578, G - 12), (622, G - 4)) + flames(600, G - 12, frame, 4, 34)
    ts, tl = tree_small(250, G, 190, 5)
    ts2, tl2 = tree_small(985, G, 150, 9)
    # crescent moon and a few large stars: the question hangs above them
    moon = 'M640,50 a30,30 0 1 0 22,52 a24,24 0 1 1 -22,-52 Z'
    stars = ''
    r2 = random.Random(3)
    for k in range(46):
        x, y = r2.uniform(120, 1100), r2.uniform(6, 150)
        if abs(x - 640) < 60 and y < 120:
            continue
        if k % 6 == 0:
            q = 5 if (k // 6 + frame) % 2 else 3.4
            stars += line((x - q, y), (x + q, y)) + line((x, y - q), (x, y + q))
        else:
            stars += circ(x, y, r2.uniform(1, 2.2))
    return (grp(fl, st, 2.2) + strokes(fire, 2) + strokes(ts + ts2, 2.2) + strokes(tl + tl2, 1.4, .9)
            + '<path d="%s" fill="%s"/>' % (moon, CREAM)
            + '<path d="%s" fill="%s" stroke="%s" stroke-width="1.5" stroke-linecap="round"/>' % (stars.strip(), CREAM, CREAM)
            + ground(120, 1100, G + 2, 4))


# ---------- band: hills and the sun, night wall turning to red earth ----------
def hills():
    out = ''
    r2 = random.Random(21)
    x = -60
    back = []
    while x < 1500:
        w, h = r2.uniform(170, 260), r2.uniform(110, 190)
        back.append((x, w, h)); x += w * r2.uniform(.55, .8)
    for (x, w, h) in back:
        base = 380
        ap = (x + w / 2, base - h)
        d = ''
        for k in range(1, 12):
            t = k / 12
            d += line((x + w / 2 * t, base - h * t), (x + w - w / 2 * t, base - h * t)) if k % 2 == 0 else ''
            d += line((ap[0], ap[1]), (x + w * t, base))
        out += '<path d="M%s,%s L%s,%s L%s,%s Z" fill="%s" stroke="%s" stroke-width="2.2" stroke-linejoin="round"/>' % (f(x), base, f(ap[0]), f(ap[1]), f(x + w), base, GERU, CREAM)
        out += strokes(d, 1.1, .75)
    return out


def sun():
    d = ''
    for k in range(24):
        a = 2 * pi * k / 24
        r0, r1 = 66, (96 if k % 2 == 0 else 84)
        d += line((720 + r0 * cos(a), 200 + r0 * sin(a)), (720 + r1 * cos(a), 200 + r1 * sin(a)))
    dots = ''
    for k in range(18):
        a = 2 * pi * k / 18
        dots += circ(720 + 40 * cos(a), 200 + 40 * sin(a), 2.2)
    return ('<circle cx="720" cy="200" r="56" fill="%s"/>' % CREAM + strokes(d, 2.6)
            + '<path d="%s" fill="%s"/><circle cx="720" cy="200" r="24" fill="none" stroke="%s" stroke-width="2.5"/>' % (dots.strip(), GERU, GERU))


# ---------- the sun and its five rays ----------
ROOT_X = [120, 360, 600, 840, 1080]   # where the five rays land; lib/cover.ts places the names by these
GY = 600


# ---------- the village at the foot of the page ----------
def village(frame):
    fl = st = lf = ''
    G = 168
    for x in (90, 180, 610, 700, 1210, 1310):
        st += hut(x, G, 52, 30)
    for i, (x, h) in enumerate(((320, 120), (480, 100), (860, 130), (1040, 105), (1400, 115))):
        a, b = tree_small(x, G, h, 30 + i, 1.0)
        st += a; lf += b
    for i, x in enumerate((250, 395, 545, 770, 930, 1120)):
        odd = (i + frame) % 2
        a, b, hl, hr = fig(x, G, 1.05, 0.05, aL=(20, 10), aR=(150, 190) if i % 2 == 0 else (60, 40),
                           lL=(22, -8) if odd else (4, 4), lR=(4, 4) if odd else (22, -8), bun=1 if i % 2 == 0 else 0)
        if i % 2 == 0:   # a pot on the head
            hx, hy = x + 3, G - 1.05 * 44 - 1
            a += circ(hx, hy - 6, 6.5)
            b += line((hx - 5, hy - 13), (hx + 5, hy - 13))
        fl += a; st += b
    return grp(fl, st, 2) + strokes(lf, 1.3, .9) + ground(-20, 1460, G + 2, 8)


SUNC = (600, -84)


def sunrays():
    cx, cy = SUNC
    disc = '<circle cx="%d" cy="%d" r="62" fill="%s"/>' % (cx, cy, CREAM)
    tr = ''
    for k in range(28):
        a = 2 * pi * k / 28
        b0, b1 = a - .075, a + .075
        tr += tri((cx + 68 * cos(b0), cy + 68 * sin(b0)), (cx + 68 * cos(b1), cy + 68 * sin(b1)), (cx + 86 * cos(a), cy + 86 * sin(a)))
    dots = ''.join(circ(cx + 50 * cos(2 * pi * k / 22), cy + 50 * sin(2 * pi * k / 22), 2.4) for k in range(22))
    dots += circ(cx, cy, 9) + ''.join(circ(cx + 22 * cos(2 * pi * k / 10), cy + 22 * sin(2 * pi * k / 10), 2) for k in range(10))
    inner = '<path d="%s" fill="%s"/><circle cx="%d" cy="%d" r="36" fill="none" stroke="%s" stroke-width="2.4"/>' % (dots.strip(), GERU, cx, cy, GERU)
    short = ''
    for k in range(17):
        a = pi + pi * k / 16
        short += line((cx + 96 * cos(a), cy + 96 * sin(a)), (cx + (132 if k % 2 == 0 else 116) * cos(a), cy + (132 if k % 2 == 0 else 116) * sin(a)))
    rays = []
    for x in ROOT_X:
        tx, ty = x, GY - 92
        dx, dy = tx - cx, ty - cy
        L = math.hypot(dx, dy); ux, uy = dx / L, dy / L; nx, ny = -uy, ux
        n = int((L - 100) / 15)
        e1, e2, zz = [], [], []
        for k in range(n + 1):
            t = 100 + (L - 100) * k / n
            w = 3 + 9 * k / n
            wob = 1.2 * sin(k * 1.7 + x)
            px, py = cx + ux * t, cy + uy * t
            e1.append((px + nx * (w + wob), py + ny * (w + wob))); e2.append((px - nx * (w - wob), py - ny * (w - wob)))
            zz.append(e1[-1] if k % 2 else e2[-1])
        rays.append((line(*e1) + line(*e2) + line(*zz)).strip())
    # a small shrine where each ray lands: a lamp niche under a roof, with a flag
    sh = ''
    for x in ROOT_X:
        g = GY
        sh += line((x - 20, g), (x - 20, g - 34), (x + 20, g - 34), (x + 20, g)) + line((x - 27, g - 34), (x, g - 62), (x + 27, g - 34), (x - 27, g - 34))
        for k in range(1, 4):
            t = k / 4
            sh += line((x - 27 * (1 - t), g - 34 - 28 * t), (x + 27 * (1 - t), g - 34 - 28 * t))
        sh += line((x, g - 62), (x, g - 86)) + line((x, g - 86), (x + 13, g - 81), (x, g - 76))
        sh += 'M%s,%s Q%s,%s %s,%s ' % (x - 9, g, x - 9, g - 24, x, g - 26) + 'M%s,%s Q%s,%s %s,%s ' % (x + 9, g, x + 9, g - 24, x, g - 26)
        sh += line((x - 5, g - 6), (x + 5, g - 6))
    return dict(disc=disc, tr=tr, inner=inner, short=short, roots=rays, shrines=sh)


def lamps(frame):
    d = ''
    for i, x in enumerate(ROOT_X):
        q = (i + frame) % 2
        d += 'M%s,%s Q%s,%s %s,%s Q%s,%s %s,%s Z ' % (x, GY - 7, x - 4 - q, GY - 12, x + (1 if q else -1), GY - 19 - 2 * q, x + 4 + q, GY - 12, x, GY - 7)
    return d


def worship(frame):
    fl = st = ''
    i = 0
    for x in ROOT_X:
        for sg in (-1, 1):
            for j, off in enumerate((44, 76)):
                odd = (i + frame) % 2
                up = (150, 172) if odd else (128, 150)
                dn = (40, 20)
                a, b, _, _ = fig(x + sg * off, GY - 2, 0.95, -sg * 0.1, aL=up if sg > 0 else (up if j == 0 else dn), aR=up if sg < 0 else (up if j == 0 else dn),
                                 lL=(5, 4), lR=(5, 4), bun=sg if j else 0)
                fl += a; st += b; i += 1
    return grp(fl, st, 1.9) + '<path d="%s" fill="%s"/>' % (lamps(frame).strip(), TURM)





# ---------- motifs: abstract signs, 120 x 120, line and dot only ----------
def motif(d):
    st = fl = ''
    if d == 'shiva':      # crescent, three strokes of ash, the river falling
        fl += 'M52,14 a26,26 0 1 0 30,40 a21,21 0 1 1 -30,-40 Z '
        for y in (74, 84, 94):
            st += line(*[(22 + k * 7, y + (1.6 if k % 2 else -1.6)) for k in range(8)])
        st += line(*[(96 + (5 if k % 2 else -5), 20 + k * 8) for k in range(12)])
        fl += circ(47, 84, 3.4)
    elif d == 'vishnu':   # the wheel over the waves of the ocean
        st += circ(60, 46, 27) + circ(60, 46, 7)
        for k in range(8):
            a = 2 * pi * k / 8
            st += line((60 + 7 * cos(a), 46 + 7 * sin(a)), (60 + 27 * cos(a), 46 + 27 * sin(a)))
        for k in range(16):
            a = 2 * pi * k / 16
            fl += tri((60 + 30 * cos(a - .1), 46 + 30 * sin(a - .1)), (60 + 30 * cos(a + .1), 46 + 30 * sin(a + .1)), (60 + 38 * cos(a), 46 + 38 * sin(a)))
        for y, o in ((96, 0), (108, 9)):
            st += 'M%s,%s ' % (6 + o, y) + ''.join('q9,-10 18,0 ' for _ in range(6))
    elif d == 'devi':     # the bindu inside the downward triangle
        st += line((22, 26), (98, 26), (60, 96), (22, 26)) + line((36, 35), (84, 35), (60, 79), (36, 35))
        fl += circ(60, 50, 5.5)
        for k in range(18):
            a = 2 * pi * k / 18
            fl += circ(60 + 52 * cos(a), 56 + 52 * sin(a), 1.7)
    elif d == 'ganesha':  # the full pot set down before anything begins
        st += 'M40,62 Q24,84 40,104 L80,104 Q96,84 80,62 Z ' + line((44, 62), (44, 52), (76, 52), (76, 62)) + line((36, 82), (84, 82))
        st += line(*[(38 + k * 5.5, 90 + (3 if k % 2 else -3)) for k in range(9)])
        for a in (-1.0, -.5, 0, .5, 1.0):
            st += 'M60,52 Q%s,%s %s,%s ' % (f(60 + 26 * sin(a) + 6), f(36), f(60 + 44 * sin(a)), f(52 - 38 * cos(a)))
        fl += circ(60, 40, 9)
    elif d == 'hanuman':  # the leap for the sun: a hill, a flag, the sun
        st += line((10, 104), (52, 44), (94, 104), (10, 104))
        for k in range(1, 5):
            st += line((52, 44), (10 + 84 * k / 5, 104))
        st += line((52, 44), (52, 16)) + line((52, 16), (70, 22), (52, 29))
        fl += circ(94, 28, 11)
        for k in range(10):
            a = 2 * pi * k / 10
            st += line((94 + 15 * cos(a), 28 + 15 * sin(a)), (94 + 21 * cos(a), 28 + 21 * sin(a)))
    elif d == 'krishna':  # the flute, and a peacock feather standing over it
        st += line((14, 96), (104, 80)) + line((16, 105), (106, 89)) + line((14, 96), (16, 105)) + line((104, 80), (106, 89))
        for k in range(5):
            fl += circ(40 + k * 12.5, 96.4 - k * 2.2, 2.1)
        st += 'M56,84 Q50,60 62,40 '                      # the quill
        ex, ey = 66, 28                                     # the eye of the feather
        st += 'M%s,%s C%s,%s %s,%s %s,%s C%s,%s %s,%s %s,%s Z ' % (62, 44, 44, 30, 54, 6, 70, 6, 86, 8, 86, 34, 62, 44)
        st += circ(ex, ey - 3, 8.5)
        fl += circ(ex, ey - 3, 4)
        for k in range(13):                                 # barbs fanning round the eye
            a = pi * (0.93 + 1.32 * k / 12)
            st += line((ex + 21 * cos(a), ey - 4 + 23 * sin(a)), (ex + 30 * cos(a), ey - 4 + 33 * sin(a)))
        for k in range(4):                                  # and down the quill
            t = k / 4
            x, y = 56 - 5 * sin(pi * t) + 6 * t * t, 82 - 40 * t
            st += line((x, y), (x - 9, y - 7)) + line((x, y), (x + 9, y - 6))
    else:                 # nature: a tree on the earth under the sun
        a, b = tree_small(52, 100, 86, 77, 1.0)
        st += a + b + line((6, 101), (114, 101))
        fl += circ(98, 22, 8) + ''.join(circ(14 + k * 12, 110, 1.4) for k in range(9))
    return '<path d="%s" fill="%s"/><path d="%s" fill="none" stroke="%s" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' % (fl.strip(), CREAM, st.strip(), CREAM)


def chauk_frame():
    """The sacred square: two borders with a zigzag running between them, a dot at every corner."""
    st = line((4, 4), (196, 4), (196, 246), (4, 246), (4, 4)) + line((20, 20), (180, 20), (180, 230), (20, 230), (20, 20))
    st += line(*[(8 + k * 11.5, 8 if k % 2 else 16) for k in range(17)]) + line(*[(8 + k * 11.5, 242 if k % 2 else 234) for k in range(17)])
    st += line(*[(8 if k % 2 else 16, 20 + k * 11.05) for k in range(20)]) + line(*[(192 if k % 2 else 184, 20 + k * 11.05) for k in range(20)])
    return st


def ring(r, n, frame, s=0.8):
    fl = st = ''
    first = prev = None
    for i in range(n):
        th = 2 * pi * i / n
        odd = (i + frame) % 2
        a, b, hl, hr = fig(380 + r * cos(th), 380 + r * sin(th), s, th + pi / 2,
                           aL=(58, 66) if odd else (48, 58), aR=(48, 58) if odd else (58, 66),
                           lL=(30, -14) if odd else (5, 4), lR=(5, 4) if odd else (30, -14), bun=1 if i % 2 else 0)
        fl += a; st += b
        if prev:
            st += line(prev, hl)
        else:
            first = hl
        prev = hr
    st += line(prev, first)
    return grp(fl, st, 1.8)


# ---------- write the files ----------
FILT = '<defs><filter id="r" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter></defs>'


def write(name, viewbox, body, rough=True):
    w, h = viewbox.split()[2:]
    inner = '<g filter="url(#r)">%s</g>' % body if rough else body
    with open(os.path.join(OUT, name + '.svg'), 'w') as fh:
        fh.write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="%s" width="%s" height="%s">%s%s</svg>\n' % (viewbox, w, h, FILT if rough else '', inner))


def main():
    os.makedirs(OUT, exist_ok=True)
    B = sunrays()
    for k, fr in enumerate('ab'):
        write('spiral-' + fr, '0 0 760 760', spiral(k))
        write('war-' + fr, '0 0 1200 220', war(k))
        write('sages-' + fr, '0 0 1200 250', sages(k))
        write('worship-' + fr, '0 -240 1200 860', worship(k))
        write('village-' + fr, '0 0 1440 190', village(k))
        write('ring-out-' + fr, '-30 -30 820 820', ring(300, 62, k))
        write('ring-in-' + fr, '-30 -30 820 820', ring(175, 30, 1 - k, .95))
    write('point', '-30 -30 820 820', centre(), rough=False)
    write('hills', '0 0 1440 380', hills())
    write('sun', '610 90 220 220', sun())
    write('rays', '0 -240 1200 860', B['disc'] + '<path d="%s" fill="%s"/>' % (B['tr'].strip(), CREAM) + B['inner'] + strokes(B['short'], 2.4)
          + ''.join(strokes(r, 1.8) for r in B['roots']) + strokes(B['shrines'], 2.1) + ground(20, 1180, GY + 1, 2))
    write('chauk', '0 0 200 250', strokes(chauk_frame(), 1.8))
    for d in ('shiva', 'vishnu', 'devi', 'ganesha', 'hanuman', 'krishna', 'nature'):
        write('motif-' + d, '0 0 120 120', motif(d))
    # tiles that repeat: the border band and the dots of the night wall (no roughening, so the seams meet)
    z = [(x, 4 if (x // 14) % 2 else 22) for x in range(0, 57, 14)]
    dots = ''.join(circ(x, 15 if (x // 14) % 2 else 11, 1.5) for x in range(0, 56, 14))
    write('band', '0 0 56 26', strokes(line((0, 1.5), (56, 1.5)) + line((0, 24.5), (56, 24.5)) + line(*z), 1.6, .9) + '<path d="%s" fill="%s" opacity=".9"/>' % (dots.strip(), CREAM), rough=False)
    r2 = random.Random(5)
    write('dots', '0 0 420 420', '<path d="%s" fill="%s"/>' % (''.join(circ(r2.uniform(6, 414), r2.uniform(6, 414), r2.uniform(.7, 2.1)) for _ in range(26)).strip(), CREAM), rough=False)


if __name__ == '__main__':
    main()
