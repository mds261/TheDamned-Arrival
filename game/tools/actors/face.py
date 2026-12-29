"""python face.py <makehuman data dir> <makehuman system assets dir> <game assets dir>
Paints one 2048 sheet per hunter: the head on the left half (from the CC0 photo skins, with brows, stubble,
grime and scars laid in), hair and lashes on the right. The second sheet holds height, roughness and hair coverage."""
import sys, os, base64, json, glob
import numpy as np, cv2
data, assets, out = sys.argv[1:4]
rs = np.random.RandomState(7)
U0, U1, V0, V1 = 0.6, 1.0, 0.0, 0.8  # must match FACE in kit.mjs
W, H = 1024, 2048

T, F = [], []
for l in open(os.path.join(data, '3dobjs/base.obj'), encoding='utf8', errors='ignore'):
    if l.startswith('vt '): T.append([float(x) for x in l.split()[1:3]])
    elif l.startswith('f '): F.append([[int(y or 0) - 1 for y in x.split('/')[:2]] for x in l.split()[1:]])
T = np.array(T); vuv = {}
for f in F:
    for v, t in f: vuv.setdefault(v, T[t])
px = lambda uv: np.array([(uv[0] - U0) / (U1 - U0) * W, (1 - (uv[1] - V0) / (V1 - V0)) * H])

def clo(name):
    d = os.path.join(assets, name); o = glob.glob(d + '/*.obj')[0]; m = glob.glob(d + '/*.mhclo')[0]
    vt, fs = [], []
    for l in open(o):
        if l.startswith('vt '): vt.append([float(x) for x in l.split()[1:3]])
        elif l.startswith('f '): fs.append([[int(y or 0) - 1 for y in x.split('/')[:2]] for x in l.split()[1:]])
    b, on = [], False
    for l in open(m, encoding='utf8'):
        p = l.split()
        if p and p[0] == 'verts': on = True; continue
        if on and p and p[0].isdigit(): b.append([float(x) for x in p] if len(p) > 3 else [int(p[0])] * 3 + [1, 0, 0, 0, 0, 0])
        elif on and p: on = False
    return np.array(vt), fs, b

def noise(w, h, s, seed=0):
    r = np.random.RandomState(seed); a = r.rand(max(2, int(h / s)) + 2, max(2, int(w / s)) + 2).astype(np.float32)
    return cv2.resize(a, (w, h), interpolation=cv2.INTER_CUBIC)

def brows(im, name, tint, k):
    vt, fs, b = clo('eyebrows/' + name); tx = cv2.imread(glob.glob(os.path.join(assets, 'eyebrows', name, '*.png'))[0], -1).astype(np.float32) / 255
    uv = np.array([px(sum(w * vuv[int(v)] for v, w in zip(q[:3], q[3:6]))) for q in b]); h, w = tx.shape[:2]
    for f in fs:
        for t in ([f[0], f[1], f[2]], [f[0], f[2], f[3]]) if len(f) > 3 else [f]:
            d = np.float32([uv[v] for v, _ in t]); s = np.float32([[vt[c][0] * w, (1 - vt[c][1]) * h] for _, c in t])
            if np.ptp(d, 0).max() > 120: continue
            M = cv2.getAffineTransform(s, d); x0, y0 = np.floor(d.min(0)).astype(int); x1, y1 = np.ceil(d.max(0)).astype(int) + 1; M[:, 2] -= [x0, y0]
            q = cv2.warpAffine(tx, M, (int(x1 - x0), int(y1 - y0)), flags=cv2.INTER_AREA); m = np.zeros(q.shape[:2], np.uint8); cv2.fillConvexPoly(m, np.round((d - [x0, y0]) * 16).astype(np.int32), 255, shift=4)
            a = (q[..., 3] * k * (m > 0)).clip(0, 1)[..., None]; r = im[y0:y1, x0:x1]; r[:] = np.where(m[..., None] > 0, r * (1 - a) + np.array(tint)[::-1] * a, r)

eyeL, eyeR = px((0.8393, 0.5164)), px((0.8393, 0.4499)); mid = (eyeL + eyeR) / 2; D = eyeR[1] - eyeL[1]
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); fx = (xx - mid[0]) / D; fy = (yy - mid[1]) / D  # fx runs down the face, fy across it, in eye distances
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))

def head(srcs, brow, tint, k, stubble, sc, grey=0, gain=1.0, dirt=0.35, scars=()):
    im = sum(cv2.imread(glob.glob(os.path.join(assets, 'skins', s, '*.png'))[0]).astype(np.float32) / 255 * w for s, w in srcs); h0, w0 = im.shape[:2]
    im[int(h0 * .74):int(h0 * .9), int(w0 * .97):] = im[int(h0 * .73), int(w0 * .96)]
    im = im[int(h0 * (1 - V1)):int(h0 * (1 - V0)), int(w0 * U0):int(w0 * U1)]; im = cv2.resize(im, (W, H), interpolation=cv2.INTER_CUBIC)
    im = (im * gain).clip(0, 1); lum = im.mean(2)
    # the photo's own fine relief, plus pores it was too soft to hold
    rel = np.clip((lum - cv2.GaussianBlur(lum, (0, 0), 7)) * 2.6, -.25, .25); por = cv2.GaussianBlur(rs.rand(H, W).astype(np.float32), (0, 0), 1.15); por = (por - por.mean()) / por.std()
    cheek = np.exp(-((np.abs(fy) - .62) ** 2 / .09 + (fx - .55) ** 2 / .22)); nose = np.exp(-(fy ** 2 / .03 + (fx - .45) ** 2 / .12))
    im *= (1 + .012 * por * (.6 + cheek))[..., None]; n = noise(W, H, 150, 3) - .5; im *= (1 + .16 * n)[..., None]
    im[..., 2] *= 1 - .035 * cheek + .02 * nose; im[..., 1] *= 1 + .006 * cheek
    g_ = im.mean(2, keepdims=True); im = (g_ + (im - g_) * .93) * np.array([.78, .87, .98])
    # tired eyes
    for s in (-1, 1): e = np.exp(-((fy - .5 * s) ** 2 / .07 + (fx - .13) ** 2 / .03)); im *= (1 - e[..., None] * np.array([.12, .2, .16]))
    brows(im, brow, tint, k); hh = .5 + rel + .05 * por; rough = .5 + .05 * por - .1 * nose
    if stubble:
        face = sm(.6, 1.12, fx + .3 * np.abs(fy)) * (1 - sm(1.7, 2.5, fx)) * (1 - sm(1.05, 1.75, np.abs(fy))) * (.72 + .5 * noise(W, H, 60, 9)); lip = np.exp(-(fy ** 2 / .09 + (fx - 1.13) ** 2 / .011)); face *= 1 - np.clip(lip * 1.6, 0, 1)
        dots = np.zeros((H, W), np.float32); m = 120000; X = rs.uniform(0, W, m); Y = rs.uniform(0, H, m); keep = face[Y.astype(int), X.astype(int)] > rs.rand(m) * .9
        for x, y in zip(X[keep], Y[keep]): cv2.line(dots, (int(x * 8), int(y * 8)), (int((x + rs.uniform(1, 3.6)) * 8), int((y + rs.uniform(-1.2, 1.2)) * 8)), 1, 1, cv2.LINE_AA, 3)
        dots *= .55 + .45 * noise(W, H, 5, 8); a = (dots * .5 * stubble + cv2.GaussianBlur(face, (0, 0), 14) * .2 * stubble)[..., None].clip(0, 1); c = np.array(sc)[::-1] * (1 + grey * (noise(W, H, 3, 5)[..., None])); im = im * (1 - a) + c * a; hh += dots * .1; rough += face * .1
    for (a, b, w) in scars:  # points in face space (across, down)
        p = [mid + D * np.array([a[1], a[0]]), mid + D * np.array([b[1], b[0]])]; m = np.zeros((H, W), np.float32); mm = (p[0] + p[1]) / 2 + [7, 5]; pts = np.array([p[0], mm, p[1]]); cv2.polylines(m, [np.round(pts * 8).astype(np.int32)], False, 1, w, cv2.LINE_AA, 3)
        core = cv2.GaussianBlur(m, (0, 0), 1.6); wide = cv2.GaussianBlur(m, (0, 0), 6); im = im * (1 - wide[..., None] * .5 * np.array([.5, .55, .1])); im = im * (1 - core[..., None] * .55) + np.array([.62, .6, .76]) * core[..., None] * .55 * gain; hh += core * .16 - wide * .22; rough -= core * .12
    g = cv2.GaussianBlur(sm(.42, .95, noise(W, H, 190, 11) * .55 + noise(W, H, 60, 12) * .3 + noise(W, H, 9, 13) * .15), (0, 0), 5) * dirt * (1 - .7 * np.exp(-((np.abs(fy) - .5) ** 2 / .05 + fx ** 2 / .03))); im = im * (1 - g[..., None]) + np.array([.07, .09, .11]) * g[..., None]; rough += g * .25
    return im.clip(0, 1), hh.clip(0, 1), rough.clip(.2, .95)

def sheet(name, face, hair, col, lash='eyelashes02'):
    C = np.zeros((2048, 2048, 3), np.float32); R = np.zeros((2048, 2048, 3), np.float32); im, hh, ro = face; C[:, :1024] = im; R[:, :1024] = np.stack([np.ones_like(hh), ro, hh], 2)
    for (f, x, y, w, h, c) in ((('hair/' + hair), 1024, 0, 1024, 1024, col), (('eyelashes/' + lash), 1024, 1024, 512, 512, None)):
        t = cv2.imread([q for q in glob.glob(os.path.join(assets, f, '*.png')) if 'normal' not in q][0], -1).astype(np.float32) / 255; t = cv2.resize(t, (w, h), interpolation=cv2.INTER_AREA); a = t[..., 3]; rgb = t[..., :3]; l = rgb.mean(2)
        if c is None: rgb = np.full_like(rgb, .03)
        else:
            s = l[a > .5]; l = np.clip((l - np.percentile(s, 3)) / (np.percentile(s, 97) - np.percentile(s, 3)), 0, 1); rgb = np.array(c)[::-1] * (.3 + 1.1 * l[..., None])
        # color bleeds under the cut-out edge so no pale fringe shows
        k = (a > .5).astype(np.float32); b = cv2.GaussianBlur(rgb * k[..., None], (0, 0), 6) / (cv2.GaussianBlur(k, (0, 0), 6)[..., None] + 1e-3); rgb = np.where(k[..., None] > 0, rgb, b)
        C[y:y + h, x:x + w] = rgb; R[y:y + h, x:x + w] = np.stack([a, np.full_like(l, .5), l], 2)
    kb = 0
    for s, i, q in (('_c', C, 84), ('_h', cv2.resize(R, (1024, 1024), interpolation=cv2.INTER_AREA), 84)):
        j = cv2.imencode('.jpg', (i.clip(0, 1) * 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, q])[1]; kb += len(j) // 1024; n = 'tex_' + name + s
        open(os.path.join(out, n + '.js'), 'w', newline='\n').write('ACTOR(%s,null,"%s")\n' % (json.dumps(n), base64.b64encode(j.tobytes()).decode()))
    print(name, kb, 'KB'); return C

s1 = sheet('hero', head([('young_caucasian_male2', .45), ('middleage_caucasian_male', .55)], 'eyebrow009', (.07, .05, .04), .95, .85, (.1, .075, .06), gain=.86, scars=[((-.72, -.42), (-.44, .5), 3), ((.36, .95), (.5, 1.3), 2)]), 'short02', (.085, .06, .045))
s2 = sheet('mara', head([('young_african_female', .68), ('young_caucasian_female2', .32)], 'eyebrow002', (.045, .03, .025), .95, 0, None, gain=.98, scars=[((.62, .3), (.86, .62), 2)]), 'braid01', (.065, .038, .028))
s3 = sheet('cole', head([('old_caucasian_male', .6), ('middleage_caucasian_male', .4)], 'eyebrow012', (.2, .16, .13), .95, 1, (.24, .2, .17), grey=1, gain=.84, dirt=.45, scars=[((-.9, .35), (-.55, .75), 3)]), 'short01', (.2, .17, .15))
if len(sys.argv) > 4: cv2.imwrite(sys.argv[4], np.hstack([cv2.resize(cv2.rotate(s[300:1500, :1024], cv2.ROTATE_90_CLOCKWISE), (700, 600)) for s in (s1, s2, s3)]) * 255)
