# Blender ile dürbünlü tabanca: pahlı kutular, oyulmuş sürgü, döndürülerek yapılmış dürbün gövdesi.
# Eksenler oyundaki gibi: -Z namlu yönü, +Y yukarı.
import bpy, bmesh, math, json, base64, struct
from mathutils import Vector, Matrix

bpy.ops.wm.read_factory_settings(use_empty=True)


def new_since(bm, before):
    return [v for v in bm.verts if v not in before]


def box(bm, x0, x1, y0, y1, z0, z1, bev=0, seg=2, M=None):
    before = set(bm.verts)
    r = bmesh.ops.create_cube(bm, size=1.0)
    for v in r['verts']:
        v.co = Vector(((x0 + x1) / 2 + v.co.x * (x1 - x0), (y0 + y1) / 2 + v.co.y * (y1 - y0), (z0 + z1) / 2 + v.co.z * (z1 - z0)))
    if bev:
        es = list(set(e for v in r['verts'] for e in v.link_edges))
        bmesh.ops.bevel(bm, geom=es, offset=bev, segments=seg, affect='EDGES', profile=.5)
    if M:
        bmesh.ops.transform(bm, matrix=M, verts=new_since(bm, before))


def cyl(bm, c, axis, r, d, n=18, r2=None, bev=0):
    before = set(bm.verts)
    bmesh.ops.create_cone(bm, cap_ends=True, segments=n, radius1=r, radius2=r if r2 is None else r2, depth=d)
    nv = new_since(bm, before)
    if bev:
        es = list(set(e for v in nv for e in v.link_edges if abs(e.verts[0].co.z - e.verts[1].co.z) < 1e-7))
        bmesh.ops.bevel(bm, geom=es, offset=bev, segments=2, affect='EDGES', profile=.5)
        nv = new_since(bm, before)
    R = {'z': Matrix.Identity(4), 'y': Matrix.Rotation(-math.pi / 2, 4, 'X'), 'x': Matrix.Rotation(math.pi / 2, 4, 'Y')}[axis]
    bmesh.ops.transform(bm, matrix=Matrix.Translation(Vector(c)) @ R, verts=nv)


def lathe(bm, prof, cy, n=24, cap=True):
    rings = []
    for z, r in prof:
        rings.append([bm.verts.new((math.cos(i * 2 * math.pi / n) * r, cy + math.sin(i * 2 * math.pi / n) * r, z)) for i in range(n)])
    for a, b in zip(rings, rings[1:]):
        for i in range(n):
            bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    if cap:
        bm.faces.new(rings[0])
        bm.faces.new(list(reversed(rings[-1])))


def extrude_profile(bm, pts, hx, bev=0, seg=2):
    # pts: (z, y) çokgeni; x boyunca ±hx kalınlık
    before = set(bm.verts)
    a = [bm.verts.new((-hx, y, z)) for z, y in pts]
    b = [bm.verts.new((hx, y, z)) for z, y in pts]
    n = len(pts)
    bm.faces.new(a)
    bm.faces.new(list(reversed(b)))
    for i in range(n):
        bm.faces.new((a[(i + 1) % n], a[i], b[i], b[(i + 1) % n]))
    nv = new_since(bm, before)
    bmesh.ops.recalc_face_normals(bm, faces=list(set(f for v in nv for f in v.link_faces)))
    if bev:
        es = list(set(e for v in nv for e in v.link_edges))
        bmesh.ops.bevel(bm, geom=es, offset=bev, segments=seg, affect='EDGES', profile=.5)


def sweep(bm, path, hx, ht, r):
    # path: (z, y) noktaları; pahlı dikdörtgen kesit
    before = set(bm.verts)
    P = [Vector((0, y, z)) for z, y in path]
    rings = []
    for i, p in enumerate(P):
        t = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized()
        nrm = Vector((0, -t.z, t.y))
        ring = []
        for sx, st, kx, kt in ((1, 1, 0, 1), (1, 1, 1, 0), (1, -1, 1, 0), (1, -1, 0, 1), (-1, -1, 0, 1), (-1, -1, 1, 0), (-1, 1, 1, 0), (-1, 1, 0, 1)):
            x = sx * (hx - (r if kx == 0 else 0))
            tt = st * (ht - (r if kt == 0 else 0))
            ring.append(bm.verts.new(p + Vector((x, 0, 0)) + nrm * tt))
        rings.append(ring)
    for a, b in zip(rings, rings[1:]):
        for i in range(8):
            bm.faces.new((a[i], a[(i + 1) % 8], b[(i + 1) % 8], b[i]))
    bm.faces.new(rings[0])
    bm.faces.new(list(reversed(rings[-1])))
    nv = new_since(bm, before)
    bmesh.ops.recalc_face_normals(bm, faces=list(set(f for v in nv for f in v.link_faces)))


def smooth_path(pts, it=2):
    for _ in range(it):
        q = [pts[0]]
        for a, b in zip(pts, pts[1:]):
            q.append((a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25))
            q.append((a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75))
        q.append(pts[-1])
        pts = q
    return pts


def to_obj(bm, name):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    return ob


def cut(ob, cutter):
    m = ob.modifiers.new('b', 'BOOLEAN')
    m.operation = 'DIFFERENCE'
    m.object = cutter
    try:
        m.solver = 'EXACT'
    except Exception:
        pass
    cutter.hide_render = True


def export(ob, thr=38):
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    bmesh.ops.triangulate(bm, faces=bm.faces)
    bm.normal_update()
    ct = math.cos(math.radians(thr))
    P, N, I, idx = [], [], [], {}
    for f in bm.faces:
        if f.calc_area() < 1e-12:
            continue
        for v in f.verts:
            n = Vector()
            for g in v.link_faces:
                if g.normal.dot(f.normal) > ct:
                    n += g.normal * g.calc_area()
            n = n.normalized() if n.length > 0 else f.normal
            key = (v.index, round(n.x * 40), round(n.y * 40), round(n.z * 40))
            if key not in idx:
                idx[key] = len(P)
                P.append(v.co.copy())
                N.append(n)
            I.append(idx[key])
    bm.free()
    return P, N, I


SC = 1e-5


def pack(ob):
    P, N, I = export(ob)
    b64 = lambda fmt, vals: base64.b64encode(struct.pack('<%d%s' % (len(vals), fmt), *vals)).decode()
    assert len(P) < 65536
    print('PART', ob.name, 'verts', len(P), 'tris', len(I) // 3)
    return {'p': b64('h', [int(round(c / SC)) for p in P for c in p]), 'n': b64('b', [max(-127, min(127, int(round(c * 127)))) for n in N for c in n]), 'i': b64('H', I)}


# ---- sürgü
bm = bmesh.new()
box(bm, -.0135, .0135, 0, .0245, -.153, .0335, bev=.0024, seg=2)
sl = to_obj(bm, 'slide')
bm = bmesh.new()
for sx in (-1, 1):
    for i in range(7):
        z = .003 + i * .0041
        box(bm, sx * .0122, sx * .02, .0035, .0205, z, z + .0017, M=Matrix.Translation((0, 0, 0)) @ Matrix.Rotation(-.18, 4, 'X'))
    for i in range(4):
        z = -.138 + i * .0041
        box(bm, sx * .0124, sx * .02, .0035, .0205, z, z + .0017)
box(bm, .002, .02, .0125, .03, -.072, -.04)   # kovan atma boşluğu
cut(sl, to_obj(bm, 'cutS'))
bm = bmesh.new()
box(bm, -.0017, .0017, .0238, .0292, -.1485, -.141, bev=.0005, seg=1)
for sx in (-1, 1):
    box(bm, sx * .0026, sx * .0088, .0238, .0302, .0215, .031, bev=.0006, seg=1)
box(bm, -.0088, .0088, .0238, .0262, .0215, .031)
box(bm, .0035, .0125, .0128, .0165, -.07, -.042)   # boşluktan görünen namlu bloğu
sl2 = to_obj(bm, 'slide2')

# ---- polimer gövde
bm = bmesh.new()
box(bm, -.0128, .0128, -.0165, .0006, -.126, .034, bev=.002, seg=2)
for i in range(4):
    z = -.121 + i * .0082
    box(bm, -.0128, .0128, -.0195, -.016, z, z + .0052, bev=.0006, seg=1)
grip = [(-.0145, -.014), (-.0118, -.034), (-.0082, -.046), (-.0072, -.058), (-.0034, -.07), (-.0012, -.082), (.0032, -.094), (.0078, -.1045),
        (.0455, -.0945), (.0425, -.08), (.0372, -.056), (.0322, -.032), (.0302, -.017), (.0365, -.0105), (.0418, -.006), (.0405, -.0005), (.034, .0006), (-.0145, .0006)]
extrude_profile(bm, grip, .0124, bev=.0034, seg=3)
extrude_profile(bm, [(.0058, -.1055), (.0478, -.0942), (.0492, -.0995), (.0072, -.1108)], .0134, bev=.0012, seg=1)
guard = smooth_path([(-.083, -.0165), (-.0815, -.04), (-.07, -.0495), (-.034, -.0495), (-.016, -.044), (-.0105, -.03)], 2)
sweep(bm, guard, .0058, .0024, .0011)
fr = to_obj(bm, 'frame')

# ---- çelik parçalar: namlu, tetik, mandallar, dürbün ve köprüsü
bm = bmesh.new()
cyl(bm, (0, .014, -.1545), 'z', .0074, .008, n=18, bev=.0008)
sweep(bm, smooth_path([(-.047, -.0165), (-.0455, -.027), (-.041, -.036), (-.0375, -.0415)], 2), .0028, .0022, .0009)
box(bm, -.0148, -.0126, -.0062, -.0022, -.022, .006, bev=.0006, seg=1)
box(bm, -.0146, -.0126, -.012, -.008, -.07, -.058, bev=.0006, seg=1)
cyl(bm, (-.0135, -.0305, -.0065), 'x', .0036, .0035, n=12)
CY = .0565
lathe(bm, [(-.137, .0152), (-.137, .0168), (-.106, .0168), (-.103, .0158), (-.09, .0127), (-.012, .0127), (-.004, .0146), (.0, .0158), (.03, .0158), (.033, .0166), (.036, .0166), (.036, .0146)], CY, n=28, cap=False)
for z in (-.079, -.023):
    lathe(bm, [(z - .0048, .0127), (z - .0048, .0152), (z + .0048, .0152), (z + .0048, .0127)], CY, n=28, cap=False)
    box(bm, -.0042, .0042, CY + .0146, CY + .0192, z - .0048, z + .0048, bev=.0007, seg=1)
    box(bm, -.0052, .0052, .0335, CY - .0118, z - .0048, z + .0048, bev=.0007, seg=1)
    cyl(bm, (.0, CY + .0172, z), 'x', .0016, .0098, n=8)
box(bm, -.0082, .0082, CY - .0082, CY + .0082, -.0585, -.0415, bev=.0016, seg=2)
cyl(bm, (0, CY + .0152, -.05), 'y', .0078, .0125, n=20, bev=.0009)
cyl(bm, (.0152, CY, -.05), 'x', .0078, .0125, n=20, bev=.0009)
cyl(bm, (0, CY + .0222, -.05), 'y', .0062, .0018, n=20)
box(bm, -.0168, .0108, .0278, .0342, -.092, -.01, bev=.001, seg=1)
box(bm, -.0178, -.0146, -.0148, .0342, -.092, -.01, bev=.001, seg=1)
for z in (-.078, -.024):
    cyl(bm, (-.0182, -.0085, z), 'x', .0026, .0016, n=10)
st = to_obj(bm, 'steel')

bm = bmesh.new()
cyl(bm, (0, .014, -.1588), 'z', .0047, .0006, n=14)
cyl(bm, (0, .0048, -.1533), 'z', .0028, .0006, n=10)
lathe(bm, [(-.136, .0152), (-.1335, .0146)], CY, n=28, cap=False)
ho = to_obj(bm, 'hole')

bm = bmesh.new()
cyl(bm, (0, CY, -.1338), 'z', .0148, .0004, n=28)
cyl(bm, (0, CY, .0352), 'z', .0146, .0004, n=28)
le = to_obj(bm, 'lens')

out = {'sc': SC, 'slide': pack(sl), 'slide2': pack(sl2), 'frame': pack(fr), 'steel': pack(st), 'hole': pack(ho), 'lens': pack(le)}
s = json.dumps(out, separators=(',', ':'))
open('gun.json', 'w').write(s)
print('GUN_OK', len(s))
