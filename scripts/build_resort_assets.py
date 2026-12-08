#!/usr/bin/env python3
"""Build photo-matched reusable 3D resort assets as deterministic glTF 2.0 (.glb) files.

  python3 scripts/build_resort_assets.py

Writes (all metres, y up, standing on y=0, deterministic seeded output):
- public/models/plants/bougainvillea.glb         Climbing bougainvillea shrub (IMG_2462, IMG_2196, IMG_2205)
- public/models/plants/bougainvillea-arch.glb    Cascading arch bougainvillea garland (IMG_2640, IMG_2196)
- public/models/props/parasol.glb                Ribbed market pool/patio parasol (IMG_2205, IMG_2206, IMG_2608)
- public/models/props/parasol-thatch.glb         Beach thatched palm parasol (IMG_2225, IMG_2617, IMG_2606)
- public/models/props/parasol-furled.glb         Wrapped folded patio parasol (IMG_2205, IMG_2207, IMG_2608)
- public/models/props/sun-lounger.glb            White resin contoured sling lounger (IMG_2614, IMG_2617, IMG_2205)
- public/models/props/sun-lounger-timber.glb     Dark timber beach lounger with sand cushion (IMG_2225)
- public/models/props/terracotta-pot.glb         Classic rolled-rim pot, saucer & schefflera (IMG_2507, IMG_2667)
- public/models/props/terracotta-pot-banded.glb  Relief-banded planter & strelitzia (IMG_2614, IMG_2608)
- public/models/props/terracotta-pot-empty.glb   Classic rolled-rim terracotta pot & saucer
- public/models/props/paseo-solar-lamp.glb       Paseo white mast & solar LED luminaire (IMG_2480, IMG_2604)
- public/models/props/dali-cctv-lamp.glb         Dali dark-green twin-CCTV lamp pole (IMG_2554)
- public/models/cars/compact-hatchback.glb       Sculpted European compact hatchback, +x nose (IMG_2524, IMG_2554)
- public/models/cars/sedan.glb                   Sculpted European saloon/sedan, +x nose (IMG_2525, IMG_2526)
- public/models/cars/compact-suv.glb             Sculpted compact SUV with roof rails, +x nose (IMG_2526, IMG_2554)

No external dependencies beyond Python 3 stdlib. Re-running produces byte-identical .glb files.
"""
import json
import math
import random
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

# Colours sampled from the Villacana reference photos (sRGB hex, roughness, metallic, double_sided).
MATERIALS = {
    # Bougainvillea (IMG_2462, IMG_2640, IMG_2196)
    'boug-bark':       ('#584739', 0.92, 0.00, False),
    'boug-leaf-dark':  ('#365529', 0.72, 0.00, True),
    'boug-leaf-mid':   ('#557337', 0.68, 0.00, True),
    'boug-leaf-light': ('#6e8344', 0.65, 0.00, True),
    'boug-bract-deep': ('#9d1f59', 0.62, 0.00, True),
    'boug-bract-mid':  ('#bd467e', 0.58, 0.00, True),
    'boug-bract-sun':  ('#d56499', 0.55, 0.00, True),

    # Parasols (IMG_2205, IMG_2206, IMG_2608, IMG_2225, IMG_2617)
    'stone-base':      ('#dcd7cc', 0.86, 0.02, False),
    'parasol-pole':    ('#d6d4ce', 0.42, 0.55, False),
    'parasol-rib':     ('#8e6e4e', 0.72, 0.10, False),
    'canopy':          ('#efe6d2', 0.86, 0.00, True),
    'canopy-trim':     ('#d9ceb6', 0.88, 0.00, True),
    'thatch-pole':     ('#745038', 0.88, 0.00, False),
    'thatch-straw':    ('#807365', 0.96, 0.00, True),
    'thatch-shadow':   ('#584e43', 0.96, 0.00, True),
    'wrap-tie':        ('#c7bdab', 0.82, 0.00, False),

    # Sun loungers (IMG_2614, IMG_2617, IMG_2205, IMG_2225)
    'lounger-frame':   ('#e8e6e1', 0.42, 0.08, False),
    'sling':           ('#2d5694', 0.80, 0.02, True),
    'timber-frame':    ('#543420', 0.82, 0.00, False),
    'cushion':         ('#dec7a4', 0.86, 0.00, False),

    # Terracotta pots & schefflera/strelitzia (IMG_2507, IMG_2667, IMG_2614, IMG_2608)
    'terracotta':      ('#a65c3e', 0.85, 0.00, False),
    'terracotta-rim':  ('#b76c4d', 0.82, 0.00, False),
    'terracotta-dark': ('#86452d', 0.88, 0.00, False),
    'potting-soil':    ('#362a21', 0.96, 0.00, False),
    'pot-stem':        ('#5d4c3b', 0.88, 0.00, False),
    'schefflera-dark': ('#28421f', 0.52, 0.00, True),
    'schefflera-mid':  ('#3a5b2c', 0.48, 0.00, True),
    'schefflera-sun':  ('#52783b', 0.45, 0.00, True),
    'strelitzia-leaf': ('#52713d', 0.58, 0.00, True),
    'strelitzia-sun':  ('#6d8b4e', 0.55, 0.00, True),

    # Paseo solar lamp & Dali CCTV pole (IMG_2480, IMG_2604, IMG_2554)
    'lamp-white':      ('#f3f1eb', 0.42, 0.25, False),
    'lamp-alloy':      ('#c6cacd', 0.36, 0.72, False),
    'solar-panel':     ('#202b3a', 0.24, 0.35, False),
    'solar-grid':      ('#798ca3', 0.35, 0.65, False),
    'led-diffuser':    ('#f7eed3', 0.28, 0.00, False),
    'bolt-steel':      ('#94999d', 0.35, 0.80, False),
    'cctv-green':      ('#283c32', 0.62, 0.28, False),
    'cctv-hood':       ('#ecebe6', 0.44, 0.10, False),
    'cctv-lens':       ('#14171a', 0.16, 0.45, False),

    # Parked cars (IMG_2524, IMG_2525, IMG_2526, IMG_2554)
    'car-paint':       ('#6e7276', 0.34, 0.32, False),
    'car-glass':       ('#1a232d', 0.12, 0.42, False),
    'car-trim':        ('#222528', 0.74, 0.08, False),
    'car-well':        ('#131416', 0.92, 0.02, False),
    'car-tyre':        ('#1a1c1e', 0.86, 0.03, False),
    'car-alloy':       ('#c4c9ce', 0.26, 0.78, False),
    'car-headlight':   ('#f4eedb', 0.18, 0.18, False),
    'car-taillight':   ('#b92626', 0.24, 0.12, False),
    'car-plate':       ('#eff1f3', 0.55, 0.05, False),
    'car-plate-eu':    ('#1e4d9b', 0.55, 0.05, False),
    'car-rail':        ('#6a6f75', 0.36, 0.60, False),

    # Batch 2 — Dalí & resort-wide facade portals, garden doors, rejas, drains, hatches, Strelitzia nicolai
    'plaster-white':   ('#f7f4ec', 0.90, 0.00, False),
    'plaster-shade':   ('#ebe5d8', 0.92, 0.00, False),
    'arch-vault':      ('#282522', 0.96, 0.00, False),
    'roof-tile':       ('#a75a3e', 0.84, 0.00, False),
    'roof-tile-alt':   ('#944c33', 0.86, 0.00, False),
    'wood-dark':       ('#563724', 0.84, 0.00, False),
    'wood-mid':        ('#6b462e', 0.82, 0.00, False),
    'wood-groove':     ('#3b2417', 0.90, 0.00, False),
    'iron-black':      ('#202326', 0.48, 0.68, False),
    'lantern-glass':   ('#f3e7c4', 0.25, 0.05, False),
    'window-glass':    ('#1e2a34', 0.16, 0.35, False),
    'drain-steel':     ('#394042', 0.62, 0.55, False),
    'drain-trough':    ('#1b1e1f', 0.94, 0.05, False),
    'drain-red':       ('#9c4334', 0.76, 0.18, False),
    'hatch-green':     ('#2d4438', 0.58, 0.36, False),
    'hatch-frame':     ('#49504d', 0.66, 0.42, False),
    'strel-stem':      ('#5c6642', 0.82, 0.00, False),
    'strel-leaf-dark': ('#3a5b32', 0.56, 0.00, True),
    'strel-leaf-mid':  ('#4f7340', 0.52, 0.00, True),
    'strel-leaf-sun':  ('#6b8c4e', 0.48, 0.00, True),
    'strel-bract':     ('#3a2c44', 0.55, 0.00, True),
    'strel-petal':     ('#f4f2ec', 0.52, 0.00, True),
}


def srgb_to_linear(hex_colour):
    def ch(v):
        return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    return [ch(int(hex_colour[i:i + 2], 16) / 255.0) for i in (1, 3, 5)] + [1.0]


def vsub(a, b):
    return (a[0] - b[0], a[1] - b[1], a[2] - b[2])


def vadd(a, b, k=1.0):
    return (a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k)


def vcross(a, b):
    return (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])


def vunit(a):
    n = math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) or 1.0
    return (a[0] / n, a[1] / n, a[2] / n)


class MeshPart:
    def __init__(self):
        self.positions = []
        self.normals = []
        self.indices = []

    def add_tri(self, p0, p1, p2, n=None):
        if n is None:
            n = vunit(vcross(vsub(p1, p0), vsub(p2, p0)))
        base = len(self.positions)
        for p in (p0, p1, p2):
            self.positions.append(p)
            self.normals.append(n)
        self.indices.extend((base, base + 1, base + 2))

    def add_quad(self, p0, p1, p2, p3, n=None):
        if n is None:
            n = vunit(vcross(vsub(p1, p0), vsub(p2, p0)))
        base = len(self.positions)
        for p in (p0, p1, p2, p3):
            self.positions.append(p)
            self.normals.append(n)
        self.indices.extend((base, base + 1, base + 2, base, base + 2, base + 3))

    def add_polygon_fan(self, pts, n=None):
        """Convex polygon around centroid, flat-shaded."""
        if len(pts) < 3:
            return
        if n is None:
            n = vunit(vcross(vsub(pts[1], pts[0]), vsub(pts[2], pts[0])))
        cx = sum(p[0] for p in pts) / len(pts)
        cy = sum(p[1] for p in pts) / len(pts)
        cz = sum(p[2] for p in pts) / len(pts)
        base = len(self.positions)
        self.positions.append((cx, cy, cz))
        self.normals.append(n)
        for p in pts:
            self.positions.append(p)
            self.normals.append(n)
        m = len(pts)
        for i in range(m):
            self.indices.extend((base, base + 1 + i, base + 1 + (i + 1) % m))

    def add_box(self, centre, size, rot_x=0.0, rot_y=0.0, rot_z=0.0):
        cx, cy, cz = centre
        hx, hy, hz = size[0] / 2.0, size[1] / 2.0, size[2] / 2.0
        cxr, sxr = math.cos(rot_x), math.sin(rot_x)
        cyr, syr = math.cos(rot_y), math.sin(rot_y)
        czr, szr = math.cos(rot_z), math.sin(rot_z)

        def rot(x, y, z):
            # Rx -> Ry -> Rz
            y1, z1 = y * cxr - z * sxr, y * sxr + z * cxr
            x2, z2 = x * cyr + z1 * syr, -x * syr + z1 * cyr
            x3, y3 = x2 * czr - y1 * szr, x2 * szr + y1 * czr
            return (x3, y3, z2)

        def xf(x, y, z):
            rx, ry, rz = rot(x, y, z)
            return (cx + rx, cy + ry, cz + rz)

        faces = [
            ((+hx, -hy, +hz), (+hx, -hy, -hz), (+hx, +hy, -hz), (+hx, +hy, +hz), (1, 0, 0)),
            ((-hx, -hy, -hz), (-hx, -hy, +hz), (-hx, +hy, +hz), (-hx, +hy, -hz), (-1, 0, 0)),
            ((-hx, +hy, +hz), (+hx, +hy, +hz), (+hx, +hy, -hz), (-hx, +hy, -hz), (0, 1, 0)),
            ((-hx, -hy, -hz), (+hx, -hy, -hz), (+hx, -hy, +hz), (-hx, -hy, +hz), (0, -1, 0)),
            ((-hx, -hy, +hz), (+hx, -hy, +hz), (+hx, +hy, +hz), (-hx, +hy, +hz), (0, 0, 1)),
            ((+hx, -hy, -hz), (-hx, -hy, -hz), (-hx, +hy, -hz), (+hx, +hy, -hz), (0, 0, -1)),
        ]
        for a, b, c, d, n in faces:
            self.add_quad(xf(*a), xf(*b), xf(*c), xf(*d), rot(*n))

    def add_tube(self, path, radii, sides=12, caps=True):
        if isinstance(radii, (int, float)):
            radii = [float(radii)] * len(path)
        rings = []
        tangents = []
        for i, p in enumerate(path):
            ahead = vunit(vsub(path[min(i + 1, len(path) - 1)], path[max(i - 1, 0)]))
            tangents.append(ahead)
            ref = (0.0, 0.0, 1.0) if abs(ahead[2]) < 0.9 else (1.0, 0.0, 0.0)
            side = vunit(vcross(ahead, ref))
            other = vcross(ahead, side)
            r = radii[i]
            ring = []
            for j in range(sides):
                ang = 2.0 * math.pi * j / sides
                d = vadd(vadd((0.0, 0.0, 0.0), side, math.cos(ang)), other, math.sin(ang))
                ring.append((vadd(p, d, r), d))
            rings.append(ring)

        for i in range(len(rings) - 1):
            base = len(self.positions)
            for j in range(sides):
                p0, n0 = rings[i][j]
                p1, n1 = rings[i + 1][j]
                self.positions.append(p0)
                self.normals.append(n0)
                self.positions.append(p1)
                self.normals.append(n1)
            for j in range(sides):
                jn = (j + 1) % sides
                a0, a1 = base + 2 * j, base + 2 * j + 1
                b0, b1 = base + 2 * jn, base + 2 * jn + 1
                self.indices.extend((a0, b0, b1, a0, b1, a1))

        if caps and len(rings) >= 2:
            n0 = (-tangents[0][0], -tangents[0][1], -tangents[0][2])
            c_idx = len(self.positions)
            self.positions.append(path[0])
            self.normals.append(n0)
            for j in range(sides):
                self.positions.append(rings[0][j][0])
                self.normals.append(n0)
            for j in range(sides):
                jn = (j + 1) % sides
                self.indices.extend((c_idx, c_idx + 1 + jn, c_idx + 1 + j))
            n1 = tangents[-1]
            c_idx = len(self.positions)
            self.positions.append(path[-1])
            self.normals.append(n1)
            for j in range(sides):
                self.positions.append(rings[-1][j][0])
                self.normals.append(n1)
            for j in range(sides):
                jn = (j + 1) % sides
                self.indices.extend((c_idx, c_idx + 1 + j, c_idx + 1 + jn))

    def add_lathe(self, profile, sides=20, centre=(0.0, 0.0, 0.0), axis='y'):
        """Revolve a list of (radius, y_or_axial) points around `axis` ('y' or 'z')."""
        cx, cy, cz = centre
        rings = []
        n_prof = len(profile)
        for i, (r, h) in enumerate(profile):
            r_prev, h_prev = profile[max(0, i - 1)]
            r_next, h_next = profile[min(n_prof - 1, i + 1)]
            dr, dh = r_next - r_prev, h_next - h_prev
            # Outward radial/axial normal
            nl = math.hypot(dh, dr) or 1.0
            nr, nh = dh / nl, -dr / nl
            ring = []
            for j in range(sides):
                a = 2.0 * math.pi * j / sides
                ca, sa = math.cos(a), math.sin(a)
                if axis == 'y':
                    p = (cx + r * ca, cy + h, cz + r * sa)
                    n = vunit((nr * ca, nh, nr * sa))
                else:
                    p = (cx + r * ca, cy + r * sa, cz + h)
                    n = vunit((nr * ca, nr * sa, nh))
                ring.append((p, n))
            rings.append(ring)

        for i in range(n_prof - 1):
            # If both radii are 0, skip degenerate ring
            if profile[i][0] == 0 and profile[i + 1][0] == 0:
                continue
            base = len(self.positions)
            for j in range(sides):
                p0, n0 = rings[i][j]
                p1, n1 = rings[i + 1][j]
                self.positions.append(p0)
                self.normals.append(n0)
                self.positions.append(p1)
                self.normals.append(n1)
            for j in range(sides):
                jn = (j + 1) % sides
                a0, a1 = base + 2 * j, base + 2 * j + 1
                b0, b1 = base + 2 * jn, base + 2 * jn + 1
                if axis == 'y':
                    self.indices.extend((a0, a1, b1, a0, b1, b0))
                else:
                    self.indices.extend((a0, b0, b1, a0, b1, a1))

    def add_ovate_leaf(self, base, direction, normal_hint, length, width, droop=0.18, fold=0.18):
        """A diamond/ovate leaf or petal card with slight V-fold and droop."""
        d = vunit(direction)
        s = vunit(vcross(d, normal_hint))
        n = vunit(vcross(s, d))
        mid = vadd(vadd(base, d, length * 0.45), (0.0, -1.0, 0.0), droop * length * 0.25)
        tip = vadd(vadd(base, d, length), (0.0, -1.0, 0.0), droop * length)
        left = vadd(vadd(mid, s, width * 0.5), n, fold * width)
        right = vadd(vadd(mid, s, -width * 0.5), n, fold * width)
        self.add_quad(base, left, tip, right, n)

    def add_blade(self, base, direction, side, length, width, droop=0.25, fold=0.22, segments=6):
        """Arching folded blade along `direction` (strelitzia/palm leaflet style)."""
        d, s = vunit(direction), vunit(side)
        n = vunit(vcross(d, s))
        rows = []
        for i in range(segments + 1):
            t = i / segments
            c = vadd(vadd(base, d, length * t), (0.0, -1.0, 0.0), droop * length * t * t)
            w = width * min(1.0, 3.0 * (math.sin(math.pi * t) ** 0.7)) * (1.0 - 0.3 * t)
            lift = fold * w
            rows.append((
                vadd(vadd(c, s, w), n, lift),
                c,
                vadd(vadd(c, s, -w), n, lift),
            ))
        for i in range(segments):
            for a, c in ((0, 1), (1, 2)):
                self.add_quad(rows[i][a], rows[i][c], rows[i + 1][c], rows[i + 1][a])

    def add_loft_sections(self, sections, closed=True, flat_ends=False):
        """Loft a list of closed 2D/3D point rings (each ring has identical length)."""
        n_sec = len(sections)
        n_pts = len(sections[0])
        for i in range(n_sec - 1):
            r0, r1 = sections[i], sections[i + 1]
            for j in range(n_pts):
                jn = (j + 1) % n_pts if closed else j + 1
                if jn >= n_pts:
                    continue
                self.add_quad(r0[j], r1[j], r1[jn], r0[jn])
        if flat_ends and closed:
            self.add_polygon_fan(list(reversed(sections[0])))
            self.add_polygon_fan(sections[-1])


class AssetBuilder:
    def __init__(self, name):
        self.name = name
        self.parts = {}

    def part(self, mat_name):
        return self.parts.setdefault(mat_name, MeshPart())

    def export_glb(self, out_path: Path):
        bin_data = bytearray()
        buffer_views = []
        accessors = []
        materials = []
        meshes = []
        nodes = []

        def align4():
            while len(bin_data) % 4:
                bin_data.append(0)

        def add_view(raw: bytes, target: int):
            align4()
            offset = len(bin_data)
            bin_data.extend(raw)
            idx = len(buffer_views)
            buffer_views.append({'buffer': 0, 'byteOffset': offset, 'byteLength': len(raw), 'target': target})
            return idx

        for mat_name, part in self.parts.items():
            if not part.indices:
                continue
            hex_c, rough, metal, dbl = MATERIALS[mat_name]
            mat_idx = len(materials)
            mat_def = {
                'name': mat_name,
                'pbrMetallicRoughness': {
                    'baseColorFactor': srgb_to_linear(hex_c),
                    'roughnessFactor': rough,
                    'metallicFactor': metal,
                },
            }
            if dbl:
                mat_def['doubleSided'] = True
            materials.append(mat_def)

            pos_bytes = bytearray()
            min_p = [1e9, 1e9, 1e9]
            max_p = [-1e9, -1e9, -1e9]
            for x, y, z in part.positions:
                pos_bytes.extend(struct.pack('<3f', x, y, z))
                if x < min_p[0]: min_p[0] = x
                if y < min_p[1]: min_p[1] = y
                if z < min_p[2]: min_p[2] = z
                if x > max_p[0]: max_p[0] = x
                if y > max_p[1]: max_p[1] = y
                if z > max_p[2]: max_p[2] = z
            pos_bv = add_view(bytes(pos_bytes), 34962)
            pos_acc = len(accessors)
            accessors.append({
                'bufferView': pos_bv,
                'componentType': 5126,
                'count': len(part.positions),
                'type': 'VEC3',
                'min': min_p,
                'max': max_p,
            })

            norm_bytes = bytearray()
            for x, y, z in part.normals:
                norm_bytes.extend(struct.pack('<3f', x, y, z))
            norm_bv = add_view(bytes(norm_bytes), 34962)
            norm_acc = len(accessors)
            accessors.append({
                'bufferView': norm_bv,
                'componentType': 5126,
                'count': len(part.normals),
                'type': 'VEC3',
            })

            use_u32 = len(part.positions) > 65535
            idx_fmt = '<I' if use_u32 else '<H'
            idx_bytes = bytearray()
            for idx in part.indices:
                idx_bytes.extend(struct.pack(idx_fmt, idx))
            idx_bv = add_view(bytes(idx_bytes), 34963)
            idx_acc = len(accessors)
            accessors.append({
                'bufferView': idx_bv,
                'componentType': 5125 if use_u32 else 5123,
                'count': len(part.indices),
                'type': 'SCALAR',
            })

            mesh_idx = len(meshes)
            meshes.append({
                'name': f'{self.name}-{mat_name}',
                'primitives': [{
                    'attributes': {'POSITION': pos_acc, 'NORMAL': norm_acc},
                    'indices': idx_acc,
                    'material': mat_idx,
                }],
            })
            nodes.append({'name': f'{self.name}-{mat_name}', 'mesh': mesh_idx})

        align4()
        gltf = {
            'asset': {'version': '2.0', 'generator': 'villacana build_resort_assets.py'},
            'scene': 0,
            'scenes': [{'nodes': list(range(len(nodes)))}],
            'nodes': nodes,
            'meshes': meshes,
            'materials': materials,
            'accessors': accessors,
            'bufferViews': buffer_views,
            'buffers': [{'byteLength': len(bin_data)}],
        }
        json_bytes = json.dumps(gltf, separators=(',', ':')).encode('utf-8')
        while len(json_bytes) % 4:
            json_bytes += b' '

        total_len = 12 + 8 + len(json_bytes) + 8 + len(bin_data)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        with out_path.open('wb') as f:
            f.write(struct.pack('<3I', 0x46546C67, 2, total_len))
            f.write(struct.pack('<2I', len(json_bytes), 0x4E4F534A))
            f.write(json_bytes)
            f.write(struct.pack('<2I', len(bin_data), 0x004E4942))
            f.write(bin_data)
        tris = sum(len(p.indices) // 3 for p in self.parts.values())
        print(f"{out_path.relative_to(ROOT)}  {total_len / 1024:.1f} kB  {tris} tris")


# ==============================================================================
# 1. Bougainvillea (IMG_2462, IMG_2640, IMG_2196, IMG_2205)
# ==============================================================================

def _add_bougainvillea_spray(a: AssetBuilder, rng: random.Random, origin, dir_vec, spread=0.55, leaf_n=10, bract_n=16):
    d = vunit(dir_vec)
    side = vunit(vcross(d, (0.0, 1.0, 0.0) if abs(d[1]) < 0.9 else (1.0, 0.0, 0.0)))
    up = vcross(side, d)
    for _ in range(leaf_n):
        p = vadd(vadd(vadd(origin, d, rng.uniform(0.0, spread * 0.85)),
                      side, rng.uniform(-spread * 0.45, spread * 0.45)),
                 up, rng.uniform(-spread * 0.35, spread * 0.35))
        ld = vunit((
            d[0] + rng.uniform(-0.7, 0.7),
            d[1] + rng.uniform(-0.5, 0.5),
            d[2] + rng.uniform(-0.7, 0.7),
        ))
        mat = rng.choice(('boug-leaf-dark', 'boug-leaf-mid', 'boug-leaf-mid', 'boug-leaf-light'))
        a.part(mat).add_ovate_leaf(p, ld, (0.0, 1.0, 0.0), rng.uniform(0.11, 0.16), rng.uniform(0.075, 0.11), droop=0.14, fold=0.12)
    for _ in range(bract_n):
        p = vadd(vadd(vadd(origin, d, rng.uniform(0.08, spread)),
                      side, rng.uniform(-spread * 0.5, spread * 0.5)),
                 up, rng.uniform(-spread * 0.32, spread * 0.45))
        # Three papery bracts splayed around a tiny rosette
        base_ang = rng.uniform(0, 2 * math.pi)
        mat = rng.choice(('boug-bract-deep', 'boug-bract-mid', 'boug-bract-mid', 'boug-bract-sun'))
        for k in range(3):
            ang = base_ang + k * 2.094 + rng.uniform(-0.25, 0.25)
            bd = vunit((math.cos(ang) * 0.85, rng.uniform(-0.35, 0.55), math.sin(ang) * 0.85))
            a.part(mat).add_ovate_leaf(p, bd, (0.0, 1.0, 0.0), rng.uniform(0.075, 0.115), rng.uniform(0.06, 0.095), droop=0.06, fold=0.18)


def build_bougainvillea():
    """Climbing bougainvillea shrub sized to SPRITE_SIZE (2.6m x 2.6m) for wall & patio corners (IMG_2462, IMG_2196)."""
    rng = random.Random(2462)
    a = AssetBuilder('bougainvillea')
    bark = a.part('boug-bark')

    trunks = [
        [(0.0, 0.0, 0.0), (-0.08, 0.55, 0.05), (-0.18, 1.20, 0.08), (-0.42, 1.85, 0.12), (-0.75, 2.22, 0.15)],
        [(0.04, 0.0, -0.02), (0.14, 0.65, 0.06), (0.34, 1.35, 0.10), (0.68, 1.92, 0.14), (0.98, 2.15, 0.10)],
        [(-0.02, 0.45, 0.04), (0.05, 1.15, 0.16), (0.10, 1.88, 0.24), (-0.08, 2.42, 0.20)],
    ]
    for path in trunks:
        radii = [0.058 * (1.0 - 0.65 * (i / (len(path) - 1))) for i in range(len(path))]
        bark.add_tube(path, radii, sides=7)
        for i in range(1, len(path)):
            p = path[i]
            d = vunit(vsub(path[i], path[i - 1]))
            _add_bougainvillea_spray(a, rng, p, d, spread=0.58, leaf_n=12, bract_n=20)
            # Cascading side twig
            twig_end = vadd(p, (rng.uniform(-0.45, 0.45), rng.uniform(-0.25, 0.22), rng.uniform(0.10, 0.35)), 1.0)
            bark.add_tube([p, twig_end], [0.02, 0.009], sides=5)
            _add_bougainvillea_spray(a, rng, twig_end, vsub(twig_end, p), spread=0.50, leaf_n=10, bract_n=18)

    # Extra lush crown sprays along the top & front cascade
    for _ in range(8):
        p = (rng.uniform(-0.95, 0.95), rng.uniform(1.15, 2.35), rng.uniform(-0.22, 0.36))
        d = (rng.uniform(-0.4, 0.4), rng.uniform(-0.35, 0.4), rng.uniform(0.2, 0.8))
        _add_bougainvillea_spray(a, rng, p, d, spread=0.48, leaf_n=9, bract_n=16)

    a.export_glb(ROOT / 'public/models/plants/bougainvillea.glb')


def build_bougainvillea_arch():
    """Wide arching bougainvillea garland sweeping over a courtyard archway (IMG_2640, IMG_2196)."""
    rng = random.Random(2640)
    a = AssetBuilder('bougainvillea-arch')
    bark = a.part('boug-bark')

    main = [
        (-1.15, 0.0, 0.0),
        (-1.10, 0.55, 0.04),
        (-0.95, 1.15, 0.08),
        (-0.55, 1.52, 0.12),
        (0.05, 1.62, 0.10),
        (0.68, 1.55, 0.08),
        (1.22, 1.38, 0.06),
    ]
    bark.add_tube(main, [0.062, 0.052, 0.044, 0.036, 0.028, 0.020, 0.014], sides=7)
    sub = [(-0.95, 1.15, 0.08), (-0.70, 1.68, 0.02), (-0.18, 1.85, 0.08), (0.45, 1.78, 0.06)]
    bark.add_tube(sub, [0.032, 0.026, 0.020, 0.012], sides=6)

    for pt in main[2:] + sub[1:]:
        _add_bougainvillea_spray(a, rng, pt, (rng.uniform(-0.3, 0.5), rng.uniform(-0.2, 0.3), 0.35), spread=0.52, leaf_n=12, bract_n=22)

    a.export_glb(ROOT / 'public/models/plants/bougainvillea-arch.glb')


# ==============================================================================
# 2. Parasols (IMG_2205, IMG_2206, IMG_2608, IMG_2225, IMG_2617)
# ==============================================================================

def build_parasol():
    """Ribbed octagonal market parasol with weighted stone base, pole, struts and finial."""
    a = AssetBuilder('parasol')
    base = a.part('stone-base')
    pole = a.part('parasol-pole')
    rib = a.part('parasol-rib')
    canopy = a.part('canopy')
    trim = a.part('canopy-trim')

    # Weighted stone slab base with bevelled collar
    base.add_box((0.0, 0.035, 0.0), (0.50, 0.07, 0.50))
    base.add_box((0.0, 0.075, 0.0), (0.42, 0.015, 0.42))
    pole.add_tube([(0.0, 0.07, 0.0), (0.0, 0.22, 0.0)], [0.044, 0.034], sides=12)
    pole.add_tube([(0.0, 0.22, 0.0), (0.0, 2.52, 0.0)], [0.024, 0.022], sides=12)
    # Runner hub
    pole.add_tube([(0.0, 1.94, 0.0), (0.0, 2.02, 0.0)], [0.042, 0.042], sides=12)

    # 8-rib canopy (radius 1.48 m, eaves at y=2.12 m, peak at y=2.52 m)
    n_ribs = 8
    r_outer = 1.48
    y_eave = 2.12
    y_peak = 2.52
    y_vent = 2.46
    r_vent = 0.24

    for k in range(n_ribs):
        a0 = 2.0 * math.pi * k / n_ribs
        a1 = 2.0 * math.pi * (k + 1) / n_ribs
        amid = (a0 + a1) / 2.0
        p_eave0 = (math.cos(a0) * r_outer, y_eave, math.sin(a0) * r_outer)
        p_eave1 = (math.cos(a1) * r_outer, y_eave, math.sin(a1) * r_outer)
        p_mid0 = (math.cos(a0) * (r_outer * 0.55), (y_eave + y_peak) * 0.52, math.sin(a0) * (r_outer * 0.55))
        p_mid1 = (math.cos(a1) * (r_outer * 0.55), (y_eave + y_peak) * 0.52, math.sin(a1) * (r_outer * 0.55))
        p_top0 = (math.cos(a0) * 0.03, y_peak, math.sin(a0) * 0.03)
        p_top1 = (math.cos(a1) * 0.03, y_peak, math.sin(a1) * 0.03)

        # Two-segment curved gore for taut fabric drape
        canopy.add_quad(p_top0, p_top1, p_mid1, p_mid0)
        canopy.add_quad(p_mid0, p_mid1, p_eave1, p_eave0)

        # Short valance skirt along edge
        v0 = (p_eave0[0], y_eave - 0.11, p_eave0[2])
        v1 = (p_eave1[0], y_eave - 0.11, p_eave1[2])
        trim.add_quad(p_eave0, p_eave1, v1, v0)

        # Underside support strut & main rib
        rib.add_tube([(0.0, 1.98, 0.0), (p_mid0[0], p_mid0[1] - 0.015, p_mid0[2])], 0.011, sides=6)
        rib.add_tube([(0.0, y_peak - 0.02, 0.0), (p_eave0[0], p_eave0[1] - 0.012, p_eave0[2])], 0.010, sides=6)

        # Top wind-vent cap
        vc0 = (math.cos(a0) * r_vent, y_vent, math.sin(a0) * r_vent)
        vc1 = (math.cos(a1) * r_vent, y_vent, math.sin(a1) * r_vent)
        vp0 = (math.cos(a0) * 0.025, y_peak + 0.055, math.sin(a0) * 0.025)
        vp1 = (math.cos(a1) * 0.025, y_peak + 0.055, math.sin(a1) * 0.025)
        trim.add_quad(vp0, vp1, vc1, vc0)

    # Turned wooden/metal finial
    rib.add_lathe([(0.035, 2.57), (0.042, 2.59), (0.025, 2.63), (0.032, 2.66), (0.008, 2.69), (0.0, 2.70)], sides=10)

    a.export_glb(ROOT / 'public/models/props/parasol.glb')


def build_parasol_thatch():
    """Beach thatched palm parasol with timber pole, layered grass skirt & topknot (IMG_2225, IMG_2617)."""
    rng = random.Random(2225)
    a = AssetBuilder('parasol-thatch')
    pole = a.part('thatch-pole')
    straw = a.part('thatch-straw')
    shadow = a.part('thatch-shadow')

    pole.add_tube([(0.0, 0.0, 0.0), (0.0, 2.38, 0.0)], [0.052, 0.044], sides=10)

    # Layered concentric thatch tiers + underside dark shadow cone
    shadow.add_lathe([(1.42, 1.92), (0.95, 2.18), (0.35, 2.44), (0.04, 2.56)], sides=18)
    tiers = [(1.52, 1.90, 2.22), (1.18, 2.12, 2.40), (0.72, 2.32, 2.54)]
    for idx, (r_out, y_lo, y_hi) in enumerate(tiers):
        n = 28 - idx * 6
        mat = straw if idx != 1 else shadow
        for k in range(n):
            ang0 = 2.0 * math.pi * k / n
            ang1 = 2.0 * math.pi * (k + 0.92) / n
            r0 = r_out * rng.uniform(0.95, 1.05)
            r1 = r_out * rng.uniform(0.95, 1.05)
            y0 = y_lo + rng.uniform(-0.04, 0.04)
            y1 = y_lo + rng.uniform(-0.04, 0.04)
            p_top = (math.cos((ang0 + ang1) / 2) * (r_out * 0.14), y_hi, math.sin((ang0 + ang1) / 2) * (r_out * 0.14))
            mat.add_tri(p_top, (math.cos(ang1) * r1, y1, math.sin(ang1) * r1), (math.cos(ang0) * r0, y0, math.sin(ang0) * r0))

    # Characteristic upright thatch topknot bundle (IMG_2225)
    straw.add_tube([(0.0, 2.50, 0.0), (0.02, 2.66, 0.01), (0.06, 2.84, 0.02)], [0.12, 0.075, 0.038], sides=9)

    a.export_glb(ROOT / 'public/models/props/parasol-thatch.glb')


def build_parasol_furled():
    """Wrapped folded patio parasol on square stone base (IMG_2205, IMG_2207, IMG_2608)."""
    a = AssetBuilder('parasol-furled')
    base = a.part('stone-base')
    pole = a.part('parasol-pole')
    canopy = a.part('canopy')
    tie = a.part('wrap-tie')

    base.add_box((0.0, 0.065, 0.0), (0.50, 0.13, 0.50))
    pole.add_tube([(0.0, 0.13, 0.0), (0.0, 0.34, 0.0)], [0.036, 0.026], sides=12)
    canopy.add_lathe([
        (0.0, 0.32), (0.14, 0.36), (0.155, 0.90), (0.135, 1.45),
        (0.115, 2.02), (0.095, 2.22), (0.04, 2.30), (0.0, 2.32),
    ], sides=14)
    for ty in (0.72, 1.55):
        r = 0.158 if ty < 1.0 else 0.132
        tie.add_tube([(0.0, ty, 0.0), (0.0, ty + 0.03, 0.0)], [r, r], sides=14)

    a.export_glb(ROOT / 'public/models/props/parasol-furled.glb')


# ==============================================================================
# 3. Sun Loungers (IMG_2614, IMG_2617, IMG_2205, IMG_2225)
# ==============================================================================

def build_sun_lounger():
    """White resin contoured sling lounger (standing y=0, -z head, +z foot; IMG_2614, IMG_2617)."""
    a = AssetBuilder('sun-lounger')
    frame = a.part('lounger-frame')
    sling = a.part('sling')

    # Side frame sled rails & arched legs
    for sx in (-0.33, 0.33):
        rail = [
            (sx, 0.0, 0.80),
            (sx, 0.29, 0.82),
            (sx, 0.32, 0.45),
            (sx, 0.31, -0.15),
            (sx, 0.31, -0.32),
            (sx, 0.0, -0.45),
        ]
        frame.add_tube(rail, 0.026, sides=8)
        # Reclined backrest side rails
        back_rail = [(sx, 0.32, -0.26), (sx, 0.56, -0.58), (sx, 0.82, -0.90)]
        frame.add_tube(back_rail, 0.022, sides=8)
        # Contoured armrest from seat rail up to backrest
        arm = [(sx, 0.32, 0.08), (sx, 0.49, 0.02), (sx, 0.51, -0.34), (sx, 0.49, -0.46)]
        frame.add_tube(arm, 0.020, sides=8)

    # Crossbars
    for z_pos, y_pos in ((0.81, 0.30), (-0.28, 0.31)):
        frame.add_tube([(-0.33, y_pos, z_pos), (0.33, y_pos, z_pos)], 0.020, sides=8)
    frame.add_tube([(-0.33, 0.82, -0.90), (0.33, 0.82, -0.90)], 0.020, sides=8)

    # Woven fabric sling bed + reclined backrest
    bed_pts = [
        ((-0.30, 0.315, 0.81), (0.30, 0.315, 0.81)),
        ((-0.30, 0.335, 0.45), (0.30, 0.335, 0.45)),
        ((-0.30, 0.320, -0.25), (0.30, 0.320, -0.25)),
        ((-0.30, 0.565, -0.57), (0.30, 0.565, -0.57)),
        ((-0.30, 0.815, -0.89), (0.30, 0.815, -0.89)),
    ]
    for i in range(len(bed_pts) - 1):
        l0, r0 = bed_pts[i]
        l1, r1 = bed_pts[i + 1]
        sling.add_quad(l0, r0, r1, l1)
        # Cushion thickness underside
        l0b = (l0[0], l0[1] - 0.025, l0[2])
        r0b = (r0[0], r0[1] - 0.025, r0[2])
        l1b = (l1[0], l1[1] - 0.025, l1[2])
        r1b = (r1[0], r1[1] - 0.025, r1[2])
        sling.add_quad(l0b, l1b, r1b, r0b)

    a.export_glb(ROOT / 'public/models/props/sun-lounger.glb')


def build_sun_lounger_timber():
    """Dark timber beach sunbed with two-piece cream/sand cushion (IMG_2225)."""
    a = AssetBuilder('sun-lounger-timber')
    wood = a.part('timber-frame')
    pad = a.part('cushion')

    # Side frame apron & stout tapered legs
    wood.add_box((0.0, 0.25, 0.0), (0.76, 0.12, 1.96))
    for sx in (-0.33, 0.33):
        for sz in (-0.82, 0.82):
            wood.add_box((sx, 0.11, sz), (0.09, 0.22, 0.11))
    # Main mattress & slightly elevated hinged head pad
    pad.add_box((0.0, 0.36, 0.28), (0.72, 0.11, 1.32))
    pad.add_box((0.0, 0.43, -0.66), (0.72, 0.11, 0.58), rot_x=-0.24)

    a.export_glb(ROOT / 'public/models/props/sun-lounger-timber.glb')


# ==============================================================================
# 4. Terracotta Pots & Planters (IMG_2507, IMG_2667, IMG_2614, IMG_2608)
# ==============================================================================

def _add_terracotta_vessel(a: AssetBuilder, banded=False):
    pot = a.part('terracotta')
    rim = a.part('terracotta-rim')
    dark = a.part('terracotta-dark')
    soil = a.part('potting-soil')

    s = 1.15 if banded else 1.0
    # Saucer
    dark.add_lathe([
        (0.0, 0.0), (0.21 * s, 0.0), (0.25 * s, 0.055), (0.235 * s, 0.058), (0.195 * s, 0.015), (0.0, 0.015),
    ], sides=18)
    # Pot body
    pot.add_lathe([
        (0.18 * s, 0.015), (0.21 * s, 0.14 * s), (0.255 * s, 0.30 * s), (0.285 * s, 0.42 * s), (0.275 * s, 0.45 * s),
    ], sides=20)
    # Rolled rim & collar
    rim.add_lathe([
        (0.275 * s, 0.44 * s), (0.315 * s, 0.455 * s), (0.322 * s, 0.485 * s),
        (0.310 * s, 0.515 * s), (0.270 * s, 0.515 * s), (0.255 * s, 0.45 * s),
    ], sides=20)
    if banded:
        # Raised decorative belly moulding & medallions seated flush on the band (IMG_2614)
        rim.add_lathe([
            (0.258 * s, 0.29 * s), (0.275 * s, 0.30 * s), (0.275 * s, 0.34 * s), (0.264 * s, 0.35 * s),
        ], sides=20)
        for k in range(8):
            ang = 2.0 * math.pi * k / 8
            pot.add_box((math.cos(ang) * 0.268 * s, 0.32 * s, math.sin(ang) * 0.268 * s), (0.025, 0.035, 0.05), rot_y=-ang)

    soil.add_lathe([(0.262 * s, 0.440 * s), (0.262 * s, 0.458 * s), (0.0, 0.466 * s)], sides=16)
    return 0.458 * s


def build_terracotta_pot():
    """Classic terracotta pot with saucer and lush Schefflera palmate canopy (IMG_2507, IMG_2667)."""
    rng = random.Random(2507)
    a = AssetBuilder('terracotta-pot')
    soil_y = _add_terracotta_vessel(a, banded=False)
    stem = a.part('pot-stem')

    for i in range(9):
        ang = 2.0 * math.pi * i / 9 + rng.uniform(-0.22, 0.22)
        reach = rng.uniform(0.14, 0.34)
        top_y = soil_y + (rng.uniform(0.24, 0.44) if i % 2 else rng.uniform(0.38, 0.62))
        top = (math.cos(ang) * reach, top_y, math.sin(ang) * reach)
        stem.add_tube([(math.cos(ang) * 0.04, soil_y, math.sin(ang) * 0.04), top], [0.017, 0.010], sides=6)

        # Two tiers of palmate 7-leaflet umbrellas for dense Schefflera fullness (IMG_2507)
        for k in range(4):
            cluster = vadd(top, (rng.uniform(-0.14, 0.14), rng.uniform(-0.14, 0.12), rng.uniform(-0.14, 0.14)), 1.0)
            for j in range(7):
                la = 2.0 * math.pi * j / 7 + rng.uniform(-0.15, 0.15)
                ld = vunit((math.cos(la) * 0.9, rng.uniform(-0.30, 0.35), math.sin(la) * 0.9))
                mat = rng.choice(('schefflera-dark', 'schefflera-mid', 'schefflera-sun'))
                a.part(mat).add_ovate_leaf(cluster, ld, (0.0, 1.0, 0.0), rng.uniform(0.14, 0.20), rng.uniform(0.06, 0.085), droop=0.20, fold=0.14)

    a.export_glb(ROOT / 'public/models/props/terracotta-pot.glb')


def build_terracotta_pot_banded():
    """Large relief-banded terracotta planter with Strelitzia fan (IMG_2614, IMG_2608)."""
    rng = random.Random(2614)
    a = AssetBuilder('terracotta-pot-banded')
    soil_y = _add_terracotta_vessel(a, banded=True)
    stem = a.part('pot-stem')

    for i in range(9):
        ang = rng.uniform(0, 2 * math.pi)
        lean = rng.uniform(0.18, 0.58)
        stalk = rng.uniform(0.35, 0.62)
        p0 = (math.cos(ang) * 0.05, soil_y, math.sin(ang) * 0.05)
        p1 = (math.cos(ang) * math.sin(lean) * stalk, soil_y + math.cos(lean) * stalk, math.sin(ang) * math.sin(lean) * stalk)
        stem.add_tube([p0, p1], [0.016, 0.011], sides=5)
        d = vunit((math.cos(ang) * math.sin(lean + 0.18), math.cos(lean + 0.18), math.sin(ang) * math.sin(lean + 0.18)))
        side = (-math.sin(ang), 0.0, math.cos(ang))
        mat = 'strelitzia-sun' if i % 2 else 'strelitzia-leaf'
        a.part(mat).add_blade(p1, d, side, rng.uniform(0.45, 0.68), rng.uniform(0.11, 0.15), droop=0.22, fold=0.20, segments=5)

    a.export_glb(ROOT / 'public/models/props/terracotta-pot-banded.glb')


def build_terracotta_pot_empty():
    a = AssetBuilder('terracotta-pot-empty')
    _add_terracotta_vessel(a, banded=False)
    a.export_glb(ROOT / 'public/models/props/terracotta-pot-empty.glb')


# ==============================================================================
# 5. Street & Paseo Lamps (IMG_2480, IMG_2604, IMG_2554)
# ==============================================================================

def build_paseo_solar_lamp():
    """Paseo tapered white pole & cantilevered solar LED head (4.0m nominal height; IMG_2480, IMG_2604)."""
    a = AssetBuilder('paseo-solar-lamp')
    white = a.part('lamp-white')
    alloy = a.part('lamp-alloy')
    panel = a.part('solar-panel')
    grid = a.part('solar-grid')
    led = a.part('led-diffuser')
    bolt = a.part('bolt-steel')

    # Square bolted base plate + 4 corner bolts + 4 triangular gusset ribs
    white.add_box((0.0, 0.012, 0.0), (0.26, 0.024, 0.26))
    for sx in (-0.095, 0.095):
        for sz in (-0.095, 0.095):
            bolt.add_tube([(sx, 0.024, sz), (sx, 0.044, sz)], 0.012, sides=6)
    for k in range(4):
        ang = k * math.pi / 2.0
        white.add_box((math.cos(ang) * 0.075, 0.06, math.sin(ang) * 0.075), (0.06, 0.075, 0.014), rot_y=-ang)

    # Tapered mast rising to y = 3.94 m
    white.add_tube([(0.0, 0.024, 0.0), (0.0, 2.0, 0.0), (0.0, 3.94, 0.0)], [0.062, 0.052, 0.042], sides=14)
    # Mounting spigot collar
    alloy.add_tube([(0.0, 3.92, 0.0), (0.0, 4.00, 0.0)], [0.048, 0.048], sides=14)

    # Cantilevered slimline wedge head (+z seaward reach)
    white.add_box((0.0, 4.01, 0.22), (0.31, 0.048, 0.72), rot_x=-0.03)
    alloy.add_box((0.0, 3.99, 0.16), (0.28, 0.022, 0.64), rot_x=-0.03)
    # Top photovoltaic panel + cell grid lines
    panel.add_box((0.0, 4.036, 0.23), (0.27, 0.008, 0.64), rot_x=-0.03)
    for gz in (-0.02, 0.14, 0.30, 0.46):
        grid.add_box((0.0, 4.041, gz), (0.26, 0.004, 0.006), rot_x=-0.03)
    # Warm LED diffuser window underneath
    led.add_box((0.0, 3.975, 0.29), (0.21, 0.014, 0.40), rot_x=-0.03)

    a.export_glb(ROOT / 'public/models/props/paseo-solar-lamp.glb')


def build_dali_cctv_lamp():
    """Dali car park bottle-green twin-CCTV pole (3.8m; IMG_2554)."""
    a = AssetBuilder('dali-cctv-lamp')
    pole = a.part('cctv-green')
    hood = a.part('cctv-hood')
    lens = a.part('cctv-lens')
    bolt = a.part('bolt-steel')

    pole.add_box((0.0, 0.015, 0.0), (0.28, 0.03, 0.28))
    for sx in (-0.10, 0.10):
        for sz in (-0.10, 0.10):
            bolt.add_tube([(sx, 0.03, sz), (sx, 0.052, sz)], 0.012, sides=6)
    pole.add_tube([(0.0, 0.03, 0.0), (0.0, 0.42, 0.0), (0.0, 3.76, 0.0)], [0.058, 0.052, 0.038], sides=12)
    pole.add_lathe([(0.0, 3.76), (0.048, 3.78), (0.055, 3.82), (0.03, 3.86), (0.0, 3.88)], sides=12)

    for ang, tilt in ((0.35, 0.24), (-2.55, 0.24)):
        dx, dz = math.sin(ang), math.cos(ang)
        p0 = (0.0, 3.60, 0.0)
        p1 = (dx * 0.14, 3.60, dz * 0.14)
        hood.add_tube([p0, p1], 0.022, sides=8)
        p2 = (dx * 0.30, 3.55, dz * 0.30)
        hood.add_tube([p1, p2], [0.050, 0.055], sides=10)
        p3 = (dx * 0.33, 3.54, dz * 0.33)
        lens.add_tube([p2, p3], 0.038, sides=10)

    a.export_glb(ROOT / 'public/models/props/dali-cctv-lamp.glb')


# ==============================================================================
# 6. Sculpted Parked Cars (+x forward, y=0 ground; IMG_2524, IMG_2525, IMG_2526, IMG_2554)
# ==============================================================================

def _build_car(name: str, length: float, width: float, height: float,
               wheel_r: float, wheel_w: float, front_ax: float, rear_ax: float,
               bonnet_x: float, roof_f: float, roof_r: float, tail_glass_x: float,
               clearance: float, belt_y: float, nose_y: float, rear_y: float,
               roof_rails: bool = False):
    a = AssetBuilder(name)
    paint = a.part('car-paint')
    glass = a.part('car-glass')
    trim = a.part('car-trim')
    well = a.part('car-well')
    tyre = a.part('car-tyre')
    alloy = a.part('car-alloy')
    headlight = a.part('car-headlight')
    taillight = a.part('car-taillight')
    plate = a.part('car-plate')
    plate_eu = a.part('car-plate-eu')
    rail = a.part('car-rail')

    hl = length / 2.0
    hw = width / 2.0
    bw = hw * 0.96   # lower body half-width
    rw = hw * 0.77   # roof half-width (tumblehome!)

    # 1. Sculpted lower hull lofted along X with rounded beltline & rocker tuck (CCW seen from +x so faces point outward)
    def lower_ring(x, y_lo, y_hi, w_bot, w_mid, w_top):
        ym = y_lo + (y_hi - y_lo) * 0.45
        return [
            (x, y_lo, +w_bot),
            (x, ym, +w_mid),
            (x, y_hi, +w_top),
            (x, y_hi, -w_top),
            (x, ym, -w_mid),
            (x, y_lo, -w_bot),
        ]

    lower_secs = [
        lower_ring(-hl + 0.02, clearance + 0.14, rear_y - 0.10, bw * 0.80, bw * 0.88, bw * 0.82),
        lower_ring(-hl + 0.14, clearance + 0.02, rear_y, bw * 0.92, bw * 1.00, bw * 0.93),
        lower_ring(rear_ax, clearance, belt_y, bw * 0.94, bw * 1.02, bw * 0.95),
        lower_ring(0.0, clearance, belt_y, bw * 0.93, bw * 1.00, bw * 0.94),
        lower_ring(bonnet_x, clearance, belt_y, bw * 0.94, bw * 1.01, bw * 0.94),
        lower_ring(front_ax, clearance, nose_y + 0.08, bw * 0.93, bw * 1.00, bw * 0.92),
        lower_ring(hl - 0.16, clearance + 0.04, nose_y, bw * 0.88, bw * 0.96, bw * 0.87),
        lower_ring(hl - 0.01, clearance + 0.16, nose_y - 0.14, bw * 0.72, bw * 0.80, bw * 0.74),
    ]
    paint.add_loft_sections(lower_secs, closed=True, flat_ends=True)

    # 2. Cabin / greenhouse (tapered inward toward roof; CCW seen from +x so roof & pillars face outward)
    ring_tail = [(tail_glass_x, belt_y - 0.01, +bw * 0.92), (roof_r, height - 0.01, +rw),
                 (roof_r, height - 0.01, -rw), (tail_glass_x, belt_y - 0.01, -bw * 0.92)]
    ring_mid_r = [(roof_r, belt_y - 0.01, +bw * 0.94), (roof_r, height, +rw),
                  (roof_r, height, -rw), (roof_r, belt_y - 0.01, -bw * 0.94)]
    ring_mid_f = [(roof_f, belt_y - 0.01, +bw * 0.94), (roof_f, height, +rw),
                  (roof_f, height, -rw), (roof_f, belt_y - 0.01, -bw * 0.94)]
    ring_nose = [(bonnet_x, belt_y - 0.01, +bw * 0.92), (roof_f, height - 0.01, +rw),
                 (roof_f, height - 0.01, -rw), (bonnet_x, belt_y - 0.01, -bw * 0.92)]
    paint.add_loft_sections([ring_tail, ring_mid_r, ring_mid_f, ring_nose], closed=True, flat_ends=True)

    # 3. Recessed tinted glass: windscreen, rear window, side windows (offset slightly out from cabin planes)
    def lerp(a0, a1, t):
        return a0 + (a1 - a0) * t

    gy0, gy1 = belt_y + 0.04, height - 0.055
    fx0 = lerp(bonnet_x, roof_f, (gy0 - belt_y) / (height - belt_y)) + 0.008
    fx1 = lerp(bonnet_x, roof_f, (gy1 - belt_y) / (height - belt_y)) + 0.008
    rx0 = lerp(tail_glass_x, roof_r, (gy0 - belt_y) / (height - belt_y)) - 0.008
    rx1 = lerp(tail_glass_x, roof_r, (gy1 - belt_y) / (height - belt_y)) - 0.008
    zw0 = lerp(bw * 0.92, rw, (gy0 - belt_y) / (height - belt_y)) + 0.012
    zw1 = lerp(bw * 0.92, rw, (gy1 - belt_y) / (height - belt_y)) + 0.012

    # Windscreen (+x)
    glass.add_quad((fx0, gy0, +zw0 * 0.88), (fx0, gy0, -zw0 * 0.88), (fx1, gy1, -zw1 * 0.88), (fx1, gy1, +zw1 * 0.88))
    # Rear window (-x)
    glass.add_quad((rx0, gy0, -zw0 * 0.85), (rx0, gy0, +zw0 * 0.85), (rx1, gy1, +zw1 * 0.85), (rx1, gy1, -zw1 * 0.85))
    # Left & Right side glass windows (2 panes separated by B-pillar)
    b_pil = lerp(roof_r, roof_f, 0.52)
    for sgn in (-1.0, 1.0):
        # Front side window
        p0 = (b_pil + 0.04, gy0, sgn * zw0)
        p1 = (fx0 - 0.09, gy0, sgn * zw0)
        p2 = (fx1 - 0.07, gy1, sgn * zw1)
        p3 = (b_pil + 0.04, gy1, sgn * zw1)
        glass.add_quad(p0, p1, p2, p3) if sgn > 0 else glass.add_quad(p1, p0, p3, p2)
        # Rear side window
        q0 = (rx0 + 0.11, gy0, sgn * zw0)
        q1 = (b_pil - 0.04, gy0, sgn * zw0)
        q2 = (b_pil - 0.04, gy1, sgn * zw1)
        q3 = (rx1 + 0.09, gy1, sgn * zw1)
        glass.add_quad(q0, q1, q2, q3) if sgn > 0 else glass.add_quad(q1, q0, q3, q2)

    # 4. Wing mirrors (paint housing + dark trim stalk)
    mx = bonnet_x - 0.12
    my = belt_y + 0.07
    for sgn in (-1.0, 1.0):
        trim.add_box((mx, my - 0.015, sgn * (bw * 0.94 + 0.02)), (0.04, 0.03, 0.07))
        paint.add_box((mx, my + 0.01, sgn * (bw * 0.94 + 0.08)), (0.10, 0.08, 0.13))

    # 5. Bumpers, lower grille, wheel-arch wells & flared lips
    bumper_y = clearance + 0.09
    trim.add_box((hl - 0.02, bumper_y, 0.0), (0.10, 0.15, width * 0.90))
    trim.add_box((-hl + 0.02, bumper_y + 0.01, 0.0), (0.10, 0.16, width * 0.92))
    # Front grille
    grille_y = clearance + (nose_y - clearance) * 0.56
    trim.add_box((hl - 0.01, grille_y, 0.0), (0.04, 0.13, width * 0.44))
    rail.add_box((hl - 0.004, grille_y + 0.03, 0.0), (0.02, 0.022, width * 0.42))

    # Headlights & wrap-around taillights
    lz = bw * 0.64
    for sgn in (-1.0, 1.0):
        headlight.add_box((hl - 0.05, nose_y - 0.08, sgn * lz), (0.11, 0.085, 0.28), rot_y=-sgn * 0.22)
        taillight.add_box((-hl + 0.05, rear_y - 0.08, sgn * lz), (0.10, 0.095, 0.30), rot_y=sgn * 0.18)

    # Spanish number plates (front & rear)
    for px, sgn in ((hl + 0.006, 1), (-hl - 0.006, -1)):
        py = bumper_y + 0.04
        plate.add_box((px, py, 0.0), (0.012, 0.11, 0.50))
        plate_eu.add_box((px + sgn * 0.002, py, -0.225 * sgn), (0.012, 0.11, 0.05))

    # 6. Recessed wheel arches & 4 chamfered wheels with 5-spoke alloys
    wz_outer = hw - wheel_w * 0.45
    for ax in (front_ax, rear_ax):
        for sgn in (-1.0, 1.0):
            # Dark wheel well recessed behind wheel
            well.add_tube(
                [(ax, wheel_r + 0.02, sgn * (hw - wheel_w - 0.06)), (ax, wheel_r + 0.02, sgn * (hw - wheel_w * 0.40))],
                wheel_r + 0.04,
                sides=16,
            )
            # Wheel arch brow flare
            for k in range(8):
                a0 = math.pi * k / 8.0
                a1 = math.pi * (k + 1) / 8.0
                r_in, r_out = wheel_r + 0.04, wheel_r + 0.085
                p0 = (ax + math.cos(a0) * r_in, wheel_r + math.sin(a0) * r_in, sgn * bw * 1.00)
                p1 = (ax + math.cos(a1) * r_in, wheel_r + math.sin(a1) * r_in, sgn * bw * 1.00)
                p2 = (ax + math.cos(a1) * r_out, wheel_r + math.sin(a1) * r_out, sgn * bw * 0.97)
                p3 = (ax + math.cos(a0) * r_out, wheel_r + math.sin(a0) * r_out, sgn * bw * 0.97)
                trim.add_quad(p1, p0, p3, p2) if sgn > 0 else trim.add_quad(p0, p1, p2, p3)

            # Chamfered tyre profile
            zc = sgn * wz_outer
            hw_t = wheel_w * 0.5
            r_rim = wheel_r * 0.62
            tyre.add_lathe([
                (r_rim, -hw_t * 0.85), (wheel_r * 0.92, -hw_t), (wheel_r, -hw_t * 0.78),
                (wheel_r, +hw_t * 0.78), (wheel_r * 0.92, +hw_t), (r_rim, +hw_t * 0.85),
            ], sides=18, centre=(ax, wheel_r, zc), axis='z')
            # Dark brake drum backing + bright outer alloy rim ring, hub & 5 spokes
            well.add_tube([(ax, wheel_r, zc - sgn * hw_t * 0.45), (ax, wheel_r, zc + sgn * hw_t * 0.55)], r_rim * 0.94, sides=14)
            alloy.add_tube([(ax, wheel_r, zc + sgn * hw_t * 0.56), (ax, wheel_r, zc + sgn * hw_t * 0.88)], [r_rim, r_rim * 0.95], sides=16)
            alloy.add_box((ax, wheel_r, zc + sgn * hw_t * 0.93), (0.085, 0.085, 0.025))
            for k in range(5):
                sa = 2.0 * math.pi * k / 5.0
                sx = ax + math.cos(sa) * r_rim * 0.48
                sy = wheel_r + math.sin(sa) * r_rim * 0.48
                alloy.add_box((sx, sy, zc + sgn * hw_t * 0.92), (r_rim * 0.82, 0.036, 0.024), rot_z=sa)

    if roof_rails:
        rail_len = roof_f - roof_r - 0.18
        rail_mx = (roof_f + roof_r) / 2.0
        for sgn in (-1.0, 1.0):
            rz = rw * 0.82 * sgn
            rail.add_box((rail_mx, height + 0.042, rz), (rail_len, 0.028, 0.032))
            for fx in (rail_mx - rail_len * 0.42, rail_mx + rail_len * 0.42):
                rail.add_box((fx, height + 0.018, rz), (0.06, 0.035, 0.032))

    a.export_glb(ROOT / f'public/models/cars/{name}.glb')


def build_cars():
    _build_car(
        'compact-hatchback', length=4.05, width=1.74, height=1.46,
        wheel_r=0.31, wheel_w=0.20, front_ax=1.24, rear_ax=-1.24,
        bonnet_x=0.88, roof_f=0.34, roof_r=-1.32, tail_glass_x=-1.84,
        clearance=0.17, belt_y=0.86, nose_y=0.72, rear_y=0.84, roof_rails=False,
    )
    _build_car(
        'sedan', length=4.45, width=1.78, height=1.44,
        wheel_r=0.32, wheel_w=0.20, front_ax=1.36, rear_ax=-1.34,
        bonnet_x=0.92, roof_f=0.34, roof_r=-0.96, tail_glass_x=-1.52,
        clearance=0.17, belt_y=0.85, nose_y=0.71, rear_y=0.81, roof_rails=False,
    )
    _build_car(
        'compact-suv', length=4.55, width=1.84, height=1.68,
        wheel_r=0.36, wheel_w=0.22, front_ax=1.38, rear_ax=-1.36,
        bonnet_x=0.98, roof_f=0.44, roof_r=-1.56, tail_glass_x=-2.04,
        clearance=0.23, belt_y=1.00, nose_y=0.86, rear_y=0.98, roof_rails=True,
    )


# ---------------------------------------------------------------------------
# 7. Moulded Andalusian passage archway portal (IMG_2477, IMG_2478, IMG_2291, IMG_2556)
# ---------------------------------------------------------------------------
def build_passage_archway():
    """Width 3.20 m, depth 0.65 m, height 5.40 m, standing on y=0, +z outward onto street."""
    a = AssetBuilder('passage-archway')
    white = a.part('plaster-white')
    shade = a.part('plaster-shade')
    vault = a.part('arch-vault')
    tile = a.part('roof-tile')
    tile_alt = a.part('roof-tile-alt')
    wood = a.part('wood-dark')
    iron = a.part('iron-black')
    glass = a.part('lantern-glass')
    wglass = a.part('window-glass')

    W = 3.20
    arch_r = 0.92
    spring_y = 1.88
    arch_top = spring_y + arch_r  # 2.80 m
    wall_d = 0.44
    z_front = 0.22

    # Twin stepped plinths & flanking pilasters
    for sgn in (-1.0, 1.0):
        px = sgn * (arch_r + 0.34)
        white.add_box((px, 0.22, z_front - 0.14), (0.72, 0.44, wall_d + 0.08))
        white.add_box((px, 1.48, z_front - 0.18), (0.64, 2.52, wall_d))
        # Pilaster outer trim & impost capital
        white.add_box((sgn * (arch_r + 0.08), spring_y * 0.5, z_front + 0.06), (0.18, spring_y, 0.12))
        white.add_box((sgn * (arch_r + 0.12), spring_y + 0.04, z_front + 0.08), (0.28, 0.11, 0.18))

    # Spandrel wall above arch + recessed dark archway opening backing
    white.add_box((0.0, arch_top + 0.18, z_front - 0.18), (W, 0.36, wall_d))
    vault.add_box((0.0, spring_y * 0.5, z_front - 0.36), (arch_r * 2.02, spring_y, 0.08))
    # Semicircular dark arch back-fill & moulded white voussoir arch ring
    n_arc = 18
    for i in range(n_arc):
        a0 = math.pi * i / n_arc
        a1 = math.pi * (i + 1) / n_arc
        ca0, sa0 = math.cos(a0), math.sin(a0)
        ca1, sa1 = math.cos(a1), math.sin(a1)
        # Vault dark inner soffit & back closure
        z_back = z_front - 0.36
        z_in = z_front - 0.02
        p0 = (arch_r * ca0, spring_y + arch_r * sa0, z_back)
        p1 = (arch_r * ca1, spring_y + arch_r * sa1, z_back)
        p2 = (arch_r * ca1, spring_y + arch_r * sa1, z_in)
        p3 = (arch_r * ca0, spring_y + arch_r * sa0, z_in)
        vault.add_quad(p0, p3, p2, p1)
        vault.add_tri((0.0, spring_y, z_back + 0.02), p0, p1)
        # Projecting white moulded arch ring (front + outer rim)
        r_out = arch_r + 0.18
        z_ring = z_front + 0.09
        q0 = (arch_r * ca0, spring_y + arch_r * sa0, z_ring)
        q1 = (arch_r * ca1, spring_y + arch_r * sa1, z_ring)
        q2 = (r_out * ca1, spring_y + r_out * sa1, z_ring)
        q3 = (r_out * ca0, spring_y + r_out * sa0, z_ring)
        white.add_quad(q0, q1, q2, q3)
        q2b = (r_out * ca1, spring_y + r_out * sa1, z_front - 0.02)
        q3b = (r_out * ca0, spring_y + r_out * sa0, z_front - 0.02)
        white.add_quad(q3, q2, q2b, q3b)
        # Spandrel triangular fill from arch ring up to cornice y = 3.04
        x0, x1 = r_out * ca0, r_out * ca1
        y0, y1 = spring_y + r_out * sa0, spring_y + r_out * sa1
        white.add_quad((x0, y0, z_front + 0.01), (x1, y1, z_front + 0.01), (x1, 3.04, z_front + 0.01), (x0, 3.04, z_front + 0.01))

    # Moulded horizontal cornice band at first-floor balcony datum
    white.add_box((0.0, 3.08, z_front + 0.08), (W + 0.18, 0.16, 0.56))
    shade.add_box((0.0, 3.00, z_front + 0.06), (W + 0.10, 0.06, 0.50))

    # Twin pyramidal white corner finials flanking the upper loggia (IMG_2477, IMG_2291)
    for sgn in (-1.0, 1.0):
        fx = sgn * (W * 0.5 - 0.14)
        fz = z_front + 0.14
        white.add_box((fx, 3.24, fz), (0.28, 0.18, 0.28))
        # Pyramid cap
        apex = (fx, 3.58, fz)
        h = 0.12
        by = 3.33
        c0, c1, c2, c3 = (fx - h, by, fz + h), (fx + h, by, fz + h), (fx + h, by, fz - h), (fx - h, by, fz - h)
        for u, v in ((c0, c1), (c1, c2), (c2, c3), (c3, c0)):
            white.add_tri(u, v, apex)

    # Upper recessed balcony loggia with white balustrade, centre divider wall & twin dark-wood doors
    white.add_box((0.0, 3.60, z_front + 0.12), (W - 0.24, 0.88, 0.16))  # solid white balcony parapet
    white.add_box((0.0, 4.06, z_front + 0.12), (W - 0.18, 0.07, 0.22))  # parapet coping
    for sgn in (-1.0, 0.0, 1.0):
        white.add_box((sgn * (W * 0.5 - 0.14), 4.18, z_front - 0.14), (0.24, 2.04, 0.52))
    shade.add_box((0.0, 4.18, z_front - 0.36), (W - 0.32, 2.00, 0.08))
    for sgn in (-1.0, 1.0):
        dx = sgn * 0.72
        wood.add_box((dx, 4.10, z_front - 0.30), (0.94, 1.82, 0.08))
        wglass.add_box((dx, 4.28, z_front - 0.26), (0.72, 1.02, 0.03))
        iron.add_box((dx, 4.02, z_front - 0.24), (0.76, 0.03, 0.02))
        iron.add_box((dx, 4.52, z_front - 0.24), (0.76, 0.03, 0.02))

    # Sloped terracotta barrel-tile eaves (y = 5.08..5.42)
    white.add_box((0.0, 5.14, z_front - 0.12), (W + 0.14, 0.18, 0.58))
    n_tiles = 16
    for i in range(n_tiles):
        tx = -W * 0.5 + (i + 0.5) * (W / n_tiles)
        tp = tile if i % 2 == 0 else tile_alt
        tp.add_tube(
            [(tx, 5.40, z_front - 0.36), (tx, 5.14, z_front + 0.34)],
            0.075,
            sides=8,
            caps=True,
        )

    # Twin matte-black coach wall lanterns mounted on the pilasters (IMG_2477, IMG_2291)
    for sgn in (-1.0, 1.0):
        lx = sgn * (arch_r + 0.26)
        ly = 2.24
        lz = z_front + 0.16
        iron.add_box((lx, ly, z_front + 0.03), (0.10, 0.22, 0.04))
        iron.add_box((lx, ly + 0.04, z_front + 0.10), (0.04, 0.04, 0.16))
        glass.add_box((lx, ly - 0.08, lz), (0.13, 0.20, 0.13))
        iron.add_box((lx, ly + 0.04, lz), (0.20, 0.05, 0.20))
        iron.add_box((lx, ly + 0.10, lz), (0.11, 0.07, 0.11))
        iron.add_box((lx, ly - 0.20, lz), (0.12, 0.04, 0.12))

    a.export_glb(ROOT / 'public/models/facade/passage-archway.glb')


# ---------------------------------------------------------------------------
# 8. Curved-pediment wooden garden wall door & half-height shutter (IMG_2700, 2701, 2293)
# ---------------------------------------------------------------------------
def build_garden_wall_door():
    """Width 1.26 m, depth 0.34 m, height 2.34 m, standing on y=0, +z outward."""
    a = AssetBuilder('garden-wall-door')
    white = a.part('plaster-white')
    wood = a.part('wood-dark')
    wood_m = a.part('wood-mid')
    groove = a.part('wood-groove')
    iron = a.part('iron-black')

    door_w, door_h = 0.96, 1.98
    pil_w, wall_d = 0.15, 0.26

    # Flanking white pilasters
    for sgn in (-1.0, 1.0):
        white.add_box((sgn * (door_w * 0.5 + pil_w * 0.5), 1.04, 0.0), (pil_w, 2.08, wall_d + 0.06))
        white.add_box((sgn * (door_w * 0.5 + pil_w * 0.5), 2.08, 0.0), (pil_w + 0.04, 0.06, wall_d + 0.10))

    # Curved white plaster coping pediment arching over the doorway
    half = door_w * 0.5 + pil_w + 0.04
    n_seg = 12
    for i in range(n_seg):
        u0 = -1.0 + 2.0 * i / n_seg
        u1 = -1.0 + 2.0 * (i + 1) / n_seg
        x0, x1 = half * u0, half * u1
        y0 = 2.04 + 0.24 * (1.0 - u0 * u0)
        y1 = 2.04 + 0.24 * (1.0 - u1 * u1)
        ym = 0.5 * (y0 + y1)
        seg_l = math.hypot(x1 - x0, y1 - y0) + 0.02
        ang = math.atan2(y1 - y0, x1 - x0)
        white.add_box((0.5 * (x0 + x1), ym, 0.0), (seg_l, 0.11, wall_d + 0.08), rot_z=ang)
        # Fill white spandrel down to lintel top (y = 1.98)
        fill_h = max(0.02, ym - 1.98)
        white.add_box((0.5 * (x0 + x1), 1.98 + fill_h * 0.5, 0.0), (abs(x1 - x0) + 0.01, fill_h, wall_d))

    # Recessed vertical-plank timber leaf + grooves + cross rails + iron latch & strap hinges
    wood.add_box((0.0, door_h * 0.5, 0.0), (door_w, door_h, 0.06))
    n_planks = 8
    pw = door_w / n_planks
    for i in range(n_planks):
        px = -door_w * 0.5 + (i + 0.5) * pw
        part = wood_m if i % 2 == 0 else wood
        part.add_box((px, door_h * 0.5, 0.032), (pw - 0.012, door_h - 0.04, 0.012))
        part.add_box((px, door_h * 0.5, -0.032), (pw - 0.012, door_h - 0.04, 0.012))
        if i > 0:
            gx = -door_w * 0.5 + i * pw
            groove.add_box((gx, door_h * 0.5, 0.034), (0.010, door_h - 0.04, 0.010))
    for ry in (0.18, 0.98, door_h - 0.18):
        wood.add_box((0.0, ry, 0.044), (door_w - 0.06, 0.08, 0.022))
        wood.add_box((0.0, ry, -0.044), (door_w - 0.06, 0.08, 0.022))
    # Iron latch plate, pull handle & two strap hinges
    iron.add_box((door_w * 0.5 - 0.11, 0.98, 0.056), (0.055, 0.22, 0.018))
    iron.add_box((door_w * 0.5 - 0.11, 0.98, 0.095), (0.022, 0.14, 0.06))
    for hy in (0.34, door_h - 0.34):
        iron.add_box((-door_w * 0.5 + 0.16, hy, 0.056), (0.30, 0.045, 0.014))

    a.export_glb(ROOT / 'public/models/facade/garden-wall-door.glb')


def build_garden_wall_shutter():
    """Half-height shuttered wall niche (IMG_2701, IMG_2293): width 1.04 m, depth 0.30 m, height 1.18 m."""
    a = AssetBuilder('garden-wall-shutter')
    white = a.part('plaster-white')
    wood = a.part('wood-dark')
    wood_m = a.part('wood-mid')
    iron = a.part('iron-black')

    w, h = 0.80, 0.92
    d = 0.26
    for sgn in (-1.0, 1.0):
        white.add_box((sgn * (w * 0.5 + 0.06), h * 0.5, 0.0), (0.12, h + 0.06, d + 0.04))
    white.add_box((0.0, 0.04, 0.02), (w + 0.26, 0.08, d + 0.06))
    # Gentle arched header
    for i in range(8):
        u0 = -1.0 + 2.0 * i / 8
        u1 = -1.0 + 2.0 * (i + 1) / 8
        x0, x1 = (w * 0.5 + 0.12) * u0, (w * 0.5 + 0.12) * u1
        y0, y1 = h + 0.06 + 0.14 * (1.0 - u0 * u0), h + 0.06 + 0.14 * (1.0 - u1 * u1)
        white.add_box((0.5 * (x0 + x1), 0.5 * (y0 + y1), 0.0), (math.hypot(x1 - x0, y1 - y0) + 0.02, 0.09, d + 0.06), rot_z=math.atan2(y1 - y0, x1 - x0))
    # Twin louvred wooden shutter leaves
    for sgn in (-1.0, 1.0):
        lx = sgn * (w * 0.25)
        wood.add_box((lx, 0.08 + h * 0.46, 0.02), (w * 0.47, h - 0.06, 0.05))
        for k in range(8):
            ly = 0.16 + k * 0.095
            wood_m.add_box((lx, ly, 0.052), (w * 0.36, 0.045, 0.024), rot_x=0.35)
    iron.add_box((0.0, 0.52, 0.065), (0.06, 0.10, 0.025))
    a.export_glb(ROOT / 'public/models/facade/garden-wall-shutter.glb')


# ---------------------------------------------------------------------------
# 9. Protruding black wrought-iron window reja (IMG_2477, 2291, 2292, 2558, 2696)
# ---------------------------------------------------------------------------
def build_window_reja():
    """Width 1.32 m, depth 0.32 m, height 1.48 m, origin bottom-centre on wall face, +z outward."""
    a = AssetBuilder('window-reja')
    white = a.part('plaster-white')
    tile = a.part('roof-tile')
    wood = a.part('wood-dark')
    wglass = a.part('window-glass')
    iron = a.part('iron-black')

    w, h = 1.08, 1.22
    # Projecting terracotta sill + white moulded brackets
    tile.add_box((0.0, 0.05, 0.14), (w + 0.24, 0.07, 0.28))
    for sgn in (-1.0, 1.0):
        white.add_box((sgn * (w * 0.46), -0.02, 0.11), (0.12, 0.10, 0.20))
    # Moulded white surround & cornice hood
    for sgn in (-1.0, 1.0):
        white.add_box((sgn * (w * 0.5 + 0.05), 0.08 + h * 0.5, 0.03), (0.10, h, 0.06))
    white.add_box((0.0, 0.08 + h + 0.06, 0.08), (w + 0.24, 0.10, 0.18))
    # Recessed dark glass & twin wooden shutters
    wglass.add_box((0.0, 0.08 + h * 0.5, 0.015), (w - 0.04, h - 0.04, 0.03))
    for sgn in (-1.0, 1.0):
        wood.add_box((sgn * (w * 0.26), 0.08 + h * 0.5, 0.045), (w * 0.45, h - 0.06, 0.03))
    wood.add_box((0.0, 0.08 + h * 0.5, 0.052), (0.04, h - 0.06, 0.04))

    # Protruding black wrought-iron reja grille cage
    gz = 0.24
    # Top & bottom horizontal rails + return arms into the wall
    for ry in (0.14, 0.14 + h - 0.10):
        iron.add_box((0.0, ry, gz), (w + 0.08, 0.026, 0.026))
        for sgn in (-1.0, 1.0):
            iron.add_box((sgn * (w * 0.5 + 0.03), ry, gz * 0.5), (0.024, 0.024, gz))
    # 7 vertical iron bars with gentle belly curve & decorative central scroll rings
    n_bars = 7
    for i in range(n_bars):
        bx = -w * 0.48 + (w * 0.96) * i / (n_bars - 1)
        iron.add_tube([(bx, 0.11, gz), (bx, 0.14 + h - 0.06, gz)], 0.011, sides=8)
    # 2 side vertical bars
    for sgn in (-1.0, 1.0):
        iron.add_tube([(sgn * (w * 0.5 + 0.03), 0.14, gz * 0.52), (sgn * (w * 0.5 + 0.03), 0.14 + h - 0.10, gz * 0.52)], 0.010, sides=8)
    # Central decorative wrought-iron scroll rings between bars (Andalusian detail)
    ring_y = 0.08 + h * 0.5
    for rx in (-0.34, 0.0, 0.34):
        pts = [(rx + 0.095 * math.cos(2 * math.pi * k / 12), ring_y + 0.095 * math.sin(2 * math.pi * k / 12), gz) for k in range(13)]
        iron.add_tube(pts, 0.009, sides=6, caps=False)
    for ry in (0.28, 0.08 + h - 0.22):
        iron.add_box((0.0, ry, gz), (w + 0.06, 0.018, 0.018))

    a.export_glb(ROOT / 'public/models/facade/window-reja.glb')


# ---------------------------------------------------------------------------
# 10. Recessed linear slot drains (steel & terracotta-red; IMG_2478, 2471, 2552, 2701)
# ---------------------------------------------------------------------------
def _build_slot_drain(name, frame_mat):
    a = AssetBuilder(name)
    frame = a.part(frame_mat)
    trough = a.part('drain-trough')
    W, D, H = 1.80, 0.22, 0.035
    # Outer bevelled frame rails
    frame.add_box((0.0, H * 0.5, +D * 0.5 - 0.018), (W, H, 0.036))
    frame.add_box((0.0, H * 0.5, -D * 0.5 + 0.018), (W, H, 0.036))
    frame.add_box((-W * 0.5 + 0.018, H * 0.5, 0.0), (0.036, H, D))
    frame.add_box((+W * 0.5 - 0.018, H * 0.5, 0.0), (0.036, H, D))
    # Shadowed trench floor
    trough.add_box((0.0, 0.008, 0.0), (W - 0.06, 0.016, D - 0.06))
    # 20 slotted transverse grating bars
    n_bars = 20
    for i in range(n_bars):
        bx = -W * 0.5 + 0.08 + (W - 0.16) * i / (n_bars - 1)
        frame.add_box((bx, H - 0.008, 0.0), (0.026, 0.016, D - 0.04))
    a.export_glb(ROOT / f'public/models/props/{name}.glb')


def build_slot_drains():
    _build_slot_drain('slot-drain', 'drain-steel')
    _build_slot_drain('slot-drain-red', 'drain-red')


# ---------------------------------------------------------------------------
# 11. Diamond-plate utility inspection hatches (single & twin; IMG_2472, 3089, 2552, 2701)
# ---------------------------------------------------------------------------
def _build_utility_hatch(name, twin=False):
    a = AssetBuilder(name)
    lid = a.part('hatch-green')
    frame = a.part('hatch-frame')
    iron = a.part('iron-black')
    W = 1.24 if twin else 0.66
    D = 0.62 if twin else 0.56
    H = 0.042
    # Heavy outer steel curb frame
    frame.add_box((0.0, H * 0.45, +D * 0.5 - 0.022), (W, H * 0.9, 0.044))
    frame.add_box((0.0, H * 0.45, -D * 0.5 + 0.022), (W, H * 0.9, 0.044))
    frame.add_box((-W * 0.5 + 0.022, H * 0.45, 0.0), (0.044, H * 0.9, D))
    frame.add_box((+W * 0.5 - 0.022, H * 0.45, 0.0), (0.044, H * 0.9, D))
    if twin:
        frame.add_box((0.0, H * 0.45, 0.0), (0.036, H * 0.9, D - 0.04))

    panels = [(-W * 0.25, W * 0.46), (+W * 0.25, W * 0.46)] if twin else [(0.0, W - 0.09)]
    for cx, pw in panels:
        pd = D - 0.09
        lid.add_box((cx, H * 0.55, 0.0), (pw, H * 0.65, pd))
        # Raised diamond-plate tread lozenges
        nx, nz = 5, 4
        for ix in range(nx):
            for iz in range(nz):
                tx = cx - pw * 0.38 + (pw * 0.76) * ix / (nx - 1)
                tz = -pd * 0.36 + (pd * 0.72) * iz / (nz - 1)
                rot = 0.785 if (ix + iz) % 2 == 0 else -0.785
                lid.add_box((tx, H * 0.92, tz), (0.048, 0.008, 0.016), rot_y=rot)
        # Twin barrel hinges along -z edge + recessed lift key slot near +z edge
        for hx in (cx - pw * 0.30, cx + pw * 0.30):
            iron.add_tube([(hx - 0.035, H * 0.92, -pd * 0.5), (hx + 0.035, H * 0.92, -pd * 0.5)], 0.014, sides=8)
        iron.add_box((cx, H * 0.92, pd * 0.34), (0.08, 0.010, 0.035))

    a.export_glb(ROOT / f'public/models/props/{name}.glb')


def build_utility_hatches():
    _build_utility_hatch('utility-hatch', twin=False)
    _build_utility_hatch('utility-hatch-twin', twin=True)


# ---------------------------------------------------------------------------
# 12. Giant white bird-of-paradise (Strelitzia nicolai; IMG_3082, 2473, 2525, 2551, 2555)
# ---------------------------------------------------------------------------
def build_strelitzia_giant():
    """Sculptural multi-trunk banana-fan Strelitzia nicolai clump (~2.6 m x 2.4 m x 3.4 m)."""
    a = AssetBuilder('strelitzia-giant')
    stem = a.part('strel-stem')
    leaf_d = a.part('strel-leaf-dark')
    leaf_m = a.part('strel-leaf-mid')
    leaf_s = a.part('strel-leaf-sun')
    bract = a.part('strel-bract')
    petal = a.part('strel-petal')
    rng = random.Random(2555)

    # 4 clumping woody-green trunks fanning in distinct 2D planes (signature Strelitzia nicolai habit)
    trunks = [
        (0.0, 0.0, 0.25, 1.65, 0.095),
        (0.32, 0.18, 1.45, 1.35, 0.082),
        (-0.28, 0.22, 2.55, 1.25, 0.080),
        (0.06, -0.30, 0.90, 1.05, 0.072),
    ]
    for idx, (ox, oz, plane_ang, h_stem, r_base) in enumerate(trunks):
        px, pz = math.cos(plane_ang), math.sin(plane_ang)
        nx, nz = -pz, px
        # Gently curving ringed trunk
        lean = 0.22 if idx > 0 else 0.08
        path = []
        radii = []
        for k in range(6):
            t = k / 5.0
            path.append((ox + px * lean * t * t, h_stem * t, oz + pz * lean * t * t))
            radii.append(r_base * (1.0 - 0.35 * t))
        stem.add_tube(path, radii, sides=10)
        crown = path[-1]

        # Characteristic flat 2D fan of 8 large paddle leaves per stem (4 each side of the plane)
        for side in (-1.0, 1.0):
            for tier in range(4):
                elev = 0.28 + tier * 0.28 + rng.uniform(-0.04, 0.04)
                yaw_jit = rng.uniform(-0.14, 0.14)
                dir_x = side * (px * math.cos(yaw_jit) - pz * math.sin(yaw_jit))
                dir_z = side * (px * math.sin(yaw_jit) + pz * math.cos(yaw_jit))
                stalk_len = 0.55 + tier * 0.16
                stalk_dir = vunit((dir_x * math.cos(elev), math.sin(elev), dir_z * math.cos(elev)))
                leaf_base = vadd(crown, (0.0, -0.22 + tier * 0.08, 0.0))
                stalk_tip = vadd(leaf_base, stalk_dir, stalk_len)
                stem.add_tube([leaf_base, stalk_tip], [0.026, 0.014], sides=6)

                # Broad paddle blade with slight characteristic droop & colour variation
                blade_part = [leaf_d, leaf_m, leaf_s][(idx + tier) % 3]
                blade_dir = vunit((stalk_dir[0], max(0.06, stalk_dir[1] - 0.12), stalk_dir[2]))
                side_vec = vunit((nx + rng.uniform(-0.15, 0.15), 0.18, nz + rng.uniform(-0.15, 0.15)))
                blade_len = 0.95 + (3 - tier) * 0.10 + rng.uniform(-0.08, 0.08)
                blade_w = 0.24 + rng.uniform(-0.03, 0.04)
                blade_part.add_blade(stalk_tip, blade_dir, side_vec, blade_len, blade_w, droop=0.34, fold=0.16, segments=7)

        # Dark purple-slate & white crane-bill flower bract on the two tallest stems
        if idx < 2:
            fb = vadd(crown, (px * 0.12, 0.10, pz * 0.12))
            fd = vunit((px * 0.92, 0.35, pz * 0.92))
            ft = vadd(fb, fd, 0.34)
            bract.add_tube([fb, ft], [0.045, 0.012], sides=7)
            petal.add_blade(vadd(fb, fd, 0.12), vunit((px * 0.3, 0.92, pz * 0.3)), (nx, 0.0, nz), 0.22, 0.055, droop=0.12, fold=0.18, segments=4)

    a.export_glb(ROOT / 'public/models/plants/strelitzia-giant.glb')


def main():
    build_bougainvillea()
    build_bougainvillea_arch()
    build_parasol()
    build_parasol_thatch()
    build_parasol_furled()
    build_sun_lounger()
    build_sun_lounger_timber()
    build_terracotta_pot()
    build_terracotta_pot_banded()
    build_terracotta_pot_empty()
    build_paseo_solar_lamp()
    build_dali_cctv_lamp()
    build_cars()
    build_passage_archway()
    build_garden_wall_door()
    build_garden_wall_shutter()
    build_window_reja()
    build_slot_drains()
    build_utility_hatches()
    build_strelitzia_giant()


if __name__ == '__main__':
    main()
