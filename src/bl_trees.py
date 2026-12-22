# Blender ile ağaç üretimi: dallar eğri (curve) olarak büyütülür, boruya çevrilir, yaprak kartlarının yerleri çıkarılır.
import bpy, bmesh, math, random, json, base64, struct
from mathutils import Vector

UP = Vector((0, 1, 0))


def perp(v, rng):
    a = v.orthogonal().normalized()
    b = v.cross(a).normalized()
    t = rng.uniform(0, 2 * math.pi)
    return a * math.cos(t) + b * math.sin(t)


def rot_off(d, ang, az):
    a = d.orthogonal().normalized()
    b = d.cross(a).normalized()
    side = a * math.cos(az) + b * math.sin(az)
    return (d * math.cos(ang) + side * math.sin(ang)).normalized()


class Tree:
    def __init__(s, seed):
        s.rng = random.Random(seed)
        s.br = []      # (seviye, [(nokta, yarıçap)])
        s.cards = []   # (merkez, u ekseni, v ekseni, tür)

    def at(s, pts, t):
        f = t * (len(pts) - 1)
        i = min(int(f), len(pts) - 2)
        k = f - i
        return pts[i][0].lerp(pts[i + 1][0], k), pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k, (pts[i + 1][0] - pts[i][0]).normalized()

    def limb(s, p0, d, L, r0, r1, n, wander, up, lvl):
        rng = s.rng
        pts = [(p0.copy(), r0)]
        p = p0.copy()
        d = d.normalized()
        for i in range(1, n + 1):
            d = (d + perp(d, rng) * wander * rng.uniform(.2, 1) + UP * up).normalized()
            p = p + d * (L / n)
            pts.append((p.copy(), r0 + (r1 - r0) * (i / n)))
        s.br.append((lvl, pts))
        return pts


def oak(seed, H=3.1, R=.23, kids=(4, 3, 3), lens=(2.7, 1.8, 1.05), spread=(.75, .85, .9), leaves=True, wander=(.1, .22, .3, .4), lean=.05):
    T = Tree(seed)
    rng = T.rng
    d0 = Vector((rng.uniform(-lean, lean), 1, rng.uniform(-lean, lean)))
    tr = T.limb(Vector((0, -.35, 0)), d0, H + .35, R * 1.45, R * .62, 7, wander[0], .02, 0)
    # gövde tabanı genişlesin
    tr[1] = (tr[1][0], R * 1.12)
    tr[2] = (tr[2][0], R * .95)
    for i in range(5):  # kökler
        a = i * 1.2566 + rng.uniform(-.3, .3)
        T.limb(Vector((math.cos(a) * R * .5, .32, math.sin(a) * R * .5)), Vector((math.cos(a), -.42, math.sin(a))), rng.uniform(.7, 1.05), R * .5, R * .1, 3, .12, -.08, 1)
    az0 = rng.uniform(0, 6.28)

    def grow(pts, lvl):
        k = kids[lvl]
        for j in range(k):
            lo = (.62, .4, .3)[lvl]
            t = 1.0 if (j == 0 and lvl > 0) else rng.uniform(lo, .97)
            if lvl == 0:
                t = rng.uniform(.72, 1.0) if j else 1.0
            p, r, d = T.at(pts, t)
            ang = rng.uniform(.45, 1.0) * spread[lvl] * (0.55 if (j == 0) else 1)
            nd = rot_off(d, ang, az0 + j * 2.4 + lvl * 1.3 + rng.uniform(-.5, .5))
            L = lens[lvl] * rng.uniform(.78, 1.18)
            rr = r * (.74, .6, .55)[lvl] * rng.uniform(.85, 1.05)
            seg = (5, 3, 2)[lvl]
            np = T.limb(p, nd, L, rr, rr * (.5, .4, .25)[lvl], seg, wander[lvl + 1], (.07, .05, .02)[lvl], lvl + 1)
            if lvl + 1 < len(kids):
                grow(np, lvl + 1)
            elif leaves:
                for t2 in (.25, .5, .78, 1.0):
                    q, _, dd = T.at(np, t2)
                    c = q + Vector((rng.uniform(-.3, .3), rng.uniform(-.15, .3), rng.uniform(-.3, .3)))
                    sz = rng.uniform(.62, .95)
                    n = Vector((rng.uniform(-1, 1), rng.uniform(-.4, 1), rng.uniform(-1, 1))).normalized()
                    u = n.orthogonal().normalized()
                    v = n.cross(u).normalized()
                    ro = rng.uniform(0, 6.28)
                    u2 = u * math.cos(ro) + v * math.sin(ro)
                    v2 = n.cross(u2).normalized()
                    T.cards.append((c, u2 * sz, v2 * sz, 0))
            if leaves and lvl == 1:
                # dalların iç kısmını dolduran birkaç büyük küme
                q, _, dd = T.at(np, .6)
                for _ in range(2):
                    n = Vector((rng.uniform(-1, 1), rng.uniform(.1, 1), rng.uniform(-1, 1))).normalized()
                    u = n.orthogonal().normalized()
                    v = n.cross(u).normalized()
                    sz = rng.uniform(.9, 1.25)
                    T.cards.append((q + Vector((rng.uniform(-.5, .5), rng.uniform(0, .5), rng.uniform(-.5, .5))), u * sz, v * sz, 0))
    grow(tr, 0)
    return T


def pine(seed, H=10.5, R=.2):
    T = Tree(seed)
    rng = T.rng
    tr = T.limb(Vector((0, -.35, 0)), Vector((rng.uniform(-.03, .03), 1, rng.uniform(-.03, .03))), H + .35, R * 1.3, .025, 10, .035, .03, 0)
    tr[1] = (tr[1][0], R * 1.05)
    for i in range(4):
        a = i * 1.57 + rng.uniform(-.3, .3)
        T.limb(Vector((math.cos(a) * R * .5, .3, math.sin(a) * R * .5)), Vector((math.cos(a), -.45, math.sin(a))), rng.uniform(.55, .85), R * .45, R * .1, 3, .1, -.08, 1)
    y = 2.3
    az = rng.uniform(0, 6.28)
    while y < H - .5:
        t = (y + .35) / (H + .35)
        p, r, d = T.at(tr, t)
        f = (y - 2.3) / (H - 2.8)
        L = (2.75 * (1 - f) + .45 * f) * rng.uniform(.85, 1.1) * (0.75 if y < 3 else 1)
        n = 5 if f < .5 else 4
        for j in range(n):
            a = az + j * 6.283 / n + rng.uniform(-.25, .25)
            droop = -.3 + .45 * f + rng.uniform(-.08, .08)
            nd = Vector((math.cos(a), droop, math.sin(a))).normalized()
            np = T.limb(p, nd, L, max(.014, r * .32), .008, 2, .05, -.06 + .05 * f, 2)
            e0, e1 = np[0][0], np[-1][0]
            ax = (e1 - e0)
            side = ax.cross(UP).normalized()
            w = max(.32, L * .36)
            mid = e0.lerp(e1, .56)
            T.cards.append((mid + Vector((0, .02, 0)), ax * .56, side * w, 1))
            T.cards.append((mid - Vector((0, w * .42, 0)), ax * .5, Vector((0, w * .5, 0)) + ax.normalized() * .0, 2))
        az += 6.283 / n / 2 + .4
        y += .62 - .22 * f
    top = tr[-1][0]
    for a in (0, 1.57):
        T.cards.append((top + Vector((0, -.25, 0)), Vector((math.cos(a), 0, math.sin(a))) * .34, Vector((0, .62, 0)), 3))
    return T


def to_mesh(T):
    groups = {}
    for lvl, pts in T.br:
        groups.setdefault(lvl, []).append(pts)
    P, N, I = [], [], []
    for lvl, polys in groups.items():
        cu = bpy.data.curves.new('c%d' % lvl, 'CURVE')
        cu.dimensions = '3D'
        cu.bevel_depth = 1.0
        cu.bevel_resolution = (2, 1, 0, 0)[min(lvl, 3)]
        cu.use_fill_caps = lvl > 0
        cu.resolution_u = 1
        for pts in polys:
            sp = cu.splines.new('POLY')
            sp.points.add(len(pts) - 1)
            for i, (p, r) in enumerate(pts):
                sp.points[i].co = (p.x, p.y, p.z, 1)
                sp.points[i].radius = r
        ob = bpy.data.objects.new('o%d' % lvl, cu)
        bpy.context.scene.collection.objects.link(ob)
        dg = bpy.context.evaluated_depsgraph_get()
        me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
        bm = bmesh.new()
        bm.from_mesh(me)
        bmesh.ops.triangulate(bm, faces=bm.faces)
        bm.normal_update()
        base = len(P)
        for v in bm.verts:
            P.append(v.co.copy())
            N.append(v.normal.copy())
        for f in bm.faces:
            I.extend([base + v.index for v in f.verts])
        bm.free()
        bpy.data.objects.remove(ob)
    # doku koordinatı: en yakın dal parçasına göre silindirik, aynalı
    segs = []
    for lvl, pts in T.br:
        s = 0
        for i in range(len(pts) - 1):
            a, b = pts[i][0], pts[i + 1][0]
            segs.append((a, b, s, max(pts[i][1], pts[i + 1][1])))
            s += (b - a).length
    UV = []
    for p in P:
        best = None
        bd = 1e9
        for a, b, s, r in segs:
            ab = b - a
            t = max(0, min(1, (p - a).dot(ab) / ab.length_squared))
            q = a + ab * t
            d = (p - q).length - r
            if d < bd:
                bd = d
                best = (a, ab, t, s, q)
        a, ab, t, s, q = best
        ax = ab.normalized()
        ref = Vector((1, 0, 0)) if abs(ax.x) < .85 else Vector((0, 0, 1))
        e1 = (ref - ax * ref.dot(ax)).normalized()
        e2 = ax.cross(e1)
        o = p - q
        ang = math.atan2(o.dot(e2), o.dot(e1))
        UV.append((abs(ang) / math.pi, (s + t * ab.length) / 1.6))
    return P, N, UV, I


def pack(T):
    P, N, UV, I = to_mesh(T)
    m = max(max(abs(c) for c in p) for p in P) + 1e-6
    sc = m / 32767
    b64 = lambda fmt, vals: base64.b64encode(struct.pack('<%d%s' % (len(vals), fmt), *vals)).decode()
    pos = [int(round(c / sc)) for p in P for c in p]
    nor = [max(-127, min(127, int(round(c * 127)))) for n in N for c in n]
    uv = [max(-32767, min(32767, int(round(c * 1024)))) for u in UV for c in u]
    cm = max([max(abs(c) for c in (cd[0] + cd[1] + cd[2])) for cd in T.cards] + [1]) + 1.5
    cs = cm / 32767
    cards = []
    for c, u, v, k in T.cards:
        cards += [int(round(x / cs)) for x in c] + [int(round(x / cs)) for x in u] + [int(round(x / cs)) for x in v] + [k]
    ys = [c[0].y for c in T.cards]
    cc = [0, (sum(ys) / len(ys)) if ys else 0, 0]
    print('TREE verts', len(P), 'tris', len(I) // 3, 'cards', len(T.cards))
    assert len(P) < 65536
    return {'s': sc, 'p': b64('h', pos), 'n': b64('b', nor), 'u': b64('h', uv), 'i': b64('H', I), 'cs': cs, 'c': b64('h', cards), 'cc': [round(x, 2) for x in cc]}


bpy.ops.wm.read_factory_settings(use_empty=True)
out = {
    'oakA': pack(oak(11)),
    'oakB': pack(oak(29, H=3.9, R=.2, kids=(3, 3, 3), lens=(2.4, 1.6, 1.0), spread=(.6, .8, .9), lean=.09)),
    'pine': pack(pine(5)),
    'dead': pack(oak(47, H=2.7, R=.19, kids=(3, 3, 2), lens=(2.3, 1.5, .8), spread=(.8, 1.0, 1.1), leaves=False, wander=(.14, .32, .42, .5), lean=.14)),
}
s = json.dumps(out, separators=(',', ':'))
open('trees.json', 'w').write(s)
print('TREES_OK', len(s))
