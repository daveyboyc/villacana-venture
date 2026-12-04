#!/usr/bin/env python3
"""Build north-pool 3D assets as valid glTF 2.0 binary (.glb) files without external dependencies.

  python3 scripts/build_north_pool_kit.py

Writes:
- public/models/pool/shower-post.glb      stainless swan-neck pool shower (IMG_2204, IMG_2205)
- public/models/pool/pump-box.glb         white plant box with front-only louvres (IMG_2204, IMG_2205)
- public/models/pool/roof-water-tanks.glb twin white rooftop water tanks (IMG_2204, IMG_2206)
- public/models/trees/gnarled-pollard.glb bare gnarled pollarded trunk (IMG_2204, IMG_2205)

Conventions match public/models/README.md: metres, standing on y=0 at the origin, y up, +z forward.
Every build is deterministic so a rebuild produces byte-identical files.
"""
import json
import math
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

MATERIALS = {
    'steel':    ('#e6eaec', 0.28, 0.88),
    'chrome':   ('#d8dde0', 0.20, 0.92),
    'nozzle':   ('#3a3d40', 0.65, 0.20),
    'white':    ('#f5f3ec', 0.58, 0.02),
    'lid':      ('#faf8f2', 0.48, 0.04),
    'plinth':   ('#9c988f', 0.85, 0.00),
    'vent_bg':  ('#4e5256', 0.85, 0.05),
    'louvre':   ('#eeece4', 0.55, 0.02),
    'tank':     ('#f2f1eb', 0.42, 0.05),
    'cap':      ('#45494d', 0.60, 0.10),
    'bark':     ('#54463a', 0.92, 0.00),
    'cut_wood': ('#8a755f', 0.88, 0.00),
    'sprout':   ('#5c7344', 0.82, 0.00),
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

    def add_quad(self, p0, p1, p2, p3, n=None):
        if n is None:
            n = vunit(vcross(vsub(p1, p0), vsub(p2, p0)))
        base = len(self.positions)
        for p in (p0, p1, p2, p3):
            self.positions.append(p)
            self.normals.append(n)
        self.indices.extend((base, base + 1, base + 2, base, base + 2, base + 3))

    def add_box(self, centre, size, rot_x=0.0):
        cx, cy, cz = centre
        hx, hy, hz = size[0] / 2.0, size[1] / 2.0, size[2] / 2.0
        ca, sa = math.cos(rot_x), math.sin(rot_x)

        def xf(x, y, z):
            ry = y * ca - z * sa
            rz = y * sa + z * ca
            return (cx + x, cy + ry, cz + rz)

        def xn(nx, ny, nz):
            return (nx, ny * ca - nz * sa, ny * sa + nz * ca)

        faces = [
            ((+hx, -hy, +hz), (+hx, -hy, -hz), (+hx, +hy, -hz), (+hx, +hy, +hz), (1, 0, 0)),
            ((-hx, -hy, -hz), (-hx, -hy, +hz), (-hx, +hy, +hz), (-hx, +hy, -hz), (-1, 0, 0)),
            ((-hx, +hy, +hz), (+hx, +hy, +hz), (+hx, +hy, -hz), (-hx, +hy, -hz), (0, 1, 0)),
            ((-hx, -hy, -hz), (+hx, -hy, -hz), (+hx, -hy, +hz), (-hx, -hy, +hz), (0, -1, 0)),
            ((-hx, -hy, +hz), (+hx, -hy, +hz), (+hx, +hy, +hz), (-hx, +hy, +hz), (0, 0, 1)),
            ((+hx, -hy, -hz), (-hx, -hy, -hz), (-hx, +hy, -hz), (+hx, +hy, -hz), (0, 0, -1)),
        ]
        for a, b, c, d, n in faces:
            self.add_quad(xf(*a), xf(*b), xf(*c), xf(*d), xn(*n))

    def add_tube(self, path, radii, sides=12, caps=True):
        """Swept tube along 3D points `path` with per-point radius (or scalar)."""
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
            # Start cap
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
            # End cap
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

    def add_sphere(self, centre, rx, ry, rz, segs=10, rings=7):
        cx, cy, cz = centre
        base = len(self.positions)
        for i in range(rings + 1):
            phi = math.pi * i / rings
            sp, cp = math.sin(phi), math.cos(phi)
            for j in range(segs + 1):
                th = 2.0 * math.pi * j / segs
                nx, ny, nz = sp * math.cos(th), cp, sp * math.sin(th)
                self.positions.append((cx + rx * nx, cy + ry * ny, cz + rz * nz))
                self.normals.append(vunit((nx / rx, ny / ry, nz / rz)))
        stride = segs + 1
        for i in range(rings):
            for j in range(segs):
                a = base + i * stride + j
                b = a + stride
                self.indices.extend((a, b, a + 1, a + 1, b, b + 1))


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
            hex_c, rough, metal = MATERIALS[mat_name]
            mat_idx = len(materials)
            materials.append({
                'name': mat_name,
                'pbrMetallicRoughness': {
                    'baseColorFactor': srgb_to_linear(hex_c),
                    'roughnessFactor': rough,
                    'metallicFactor': metal,
                },
            })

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
            'asset': {'version': '2.0', 'generator': 'villacana build_north_pool_kit.py'},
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


def build_shower_post():
    """Brushed stainless swan-neck pool shower post (IMG_2204, IMG_2205)."""
    a = AssetBuilder('shower-post')
    steel = a.part('steel')
    chrome = a.part('chrome')
    nozzle = a.part('nozzle')

    # Base escutcheon plate
    steel.add_tube([(0, 0.0, 0), (0, 0.018, 0)], [0.085, 0.075], sides=16)
    # Main vertical riser + curved swan-neck arch facing +z
    neck = [(0.0, 0.015, 0.0), (0.0, 1.05, 0.0), (0.0, 2.02, 0.0)]
    for i in range(1, 13):
        ang = math.pi * i / 12.0  # 0 to pi
        r = 0.19
        y = 2.02 + r * math.sin(ang)
        z = r * (1.0 - math.cos(ang))
        neck.append((0.0, y, z))
    neck.append((0.0, 1.97, 0.38))
    steel.add_tube(neck, 0.024, sides=12)

    # Showerhead rose & dark nozzle face
    chrome.add_tube([(0.0, 1.98, 0.38), (0.0, 1.94, 0.39), (0.0, 1.90, 0.40)], [0.026, 0.048, 0.058], sides=14)
    nozzle.add_tube([(0.0, 1.905, 0.40), (0.0, 1.895, 0.402)], [0.052, 0.052], sides=14)

    # Waist-height push-button valve collar & button
    chrome.add_tube([(0.0, 1.04, 0.0), (0.0, 1.12, 0.0)], [0.032, 0.032], sides=12)
    chrome.add_tube([(0.0, 1.08, 0.02), (0.0, 1.08, 0.085)], [0.016, 0.022], sides=10)

    # Low foot-wash spout
    chrome.add_tube([(0.0, 0.36, 0.02), (0.0, 0.36, 0.11), (0.0, 0.31, 0.13)], [0.012, 0.012, 0.010], sides=8)

    a.export_glb(ROOT / 'public/models/pool/shower-post.glb')


def build_pump_box():
    """White pool pump enclosure with front-only louvres and overhanging lid (IMG_2204, IMG_2205)."""
    a = AssetBuilder('pump-box')
    white = a.part('white')
    lid = a.part('lid')
    plinth = a.part('plinth')
    vent_bg = a.part('vent_bg')
    louvre = a.part('louvre')
    chrome = a.part('chrome')

    w, h, d = 1.20, 0.60, 0.88
    # Subtle recessed base plinth
    plinth.add_box((0.0, 0.02, 0.0), (w - 0.04, 0.04, d - 0.04))
    # Main body (plain white on back, left, right)
    white.add_box((0.0, 0.04 + (h - 0.09) / 2.0, -0.02), (w, h - 0.09, d - 0.04))
    # Front frame border around the louvre recess (+z face)
    frame_z = d / 2.0 - 0.015
    white.add_box((-w / 2.0 + 0.045, 0.30, frame_z), (0.09, 0.51, 0.03))
    white.add_box((+w / 2.0 - 0.045, 0.30, frame_z), (0.09, 0.51, 0.03))
    white.add_box((0.0, 0.535, frame_z), (w, 0.05, 0.03))
    white.add_box((0.0, 0.065, frame_z), (w, 0.05, 0.03))
    # Dark recessed backing inside the front louvre panel
    vent_bg.add_box((0.0, 0.30, d / 2.0 - 0.035), (w - 0.18, 0.42, 0.02))
    # Nine angled horizontal louvre slats on the front (+z) face only
    for i in range(9):
        y = 0.115 + i * 0.046
        louvre.add_box((0.0, y, d / 2.0 - 0.012), (w - 0.19, 0.014, 0.042), rot_x=0.42)
    # Overhanging flat lid with bevelled top lip
    lid.add_box((0.0, h - 0.025, 0.0), (w + 0.06, 0.05, d + 0.06))
    lid.add_box((0.0, h + 0.008, 0.0), (w + 0.02, 0.016, d + 0.02))
    # Small chrome latch handle on front-right
    chrome.add_box((w / 2.0 - 0.14, h - 0.055, d / 2.0 + 0.006), (0.08, 0.016, 0.018))

    a.export_glb(ROOT / 'public/models/pool/pump-box.glb')


def build_roof_water_tanks():
    """Twin white cylindrical rooftop water tanks on a low base (IMG_2204, IMG_2206)."""
    a = AssetBuilder('roof-water-tanks')
    plinth = a.part('plinth')
    tank = a.part('tank')
    cap = a.part('cap')
    steel = a.part('steel')

    plinth.add_box((0.0, 0.07, 0.0), (1.98, 0.14, 0.96))
    for sx in (-0.48, 0.48):
        # Vertical cylindrical body with slight domed crown
        tank.add_tube([
            (sx, 0.14, 0.0),
            (sx, 0.16, 0.0),
            (sx, 1.12, 0.0),
            (sx, 1.19, 0.0),
            (sx, 1.24, 0.0),
        ], [0.41, 0.43, 0.43, 0.36, 0.18], sides=18)
        # Reinforcing ribs
        for ry in (0.45, 0.85):
            tank.add_tube([(sx, ry - 0.018, 0.0), (sx, ry + 0.018, 0.0)], [0.442, 0.442], sides=18)
        # Top inspection hatch cap
        cap.add_tube([(sx, 1.23, 0.0), (sx, 1.29, 0.0)], [0.16, 0.15], sides=12)
    # Connecting pipe manifold between tanks
    steel.add_tube([(-0.48, 0.30, 0.43), (-0.48, 0.30, 0.50), (0.48, 0.30, 0.50), (0.48, 0.30, 0.43)], 0.022, sides=8)

    a.export_glb(ROOT / 'public/models/pool/roof-water-tanks.glb')


def build_gnarled_pollard():
    """Freshly pollarded gnarled forked olive/mulberry trunk (IMG_2204, IMG_2205)."""
    a = AssetBuilder('gnarled-pollard')
    bark = a.part('bark')
    cut = a.part('cut_wood')
    sprout = a.part('sprout')

    # Main trunk rising from flared base with natural lean and twist
    trunk = [
        (0.00, 0.00, 0.00),
        (0.03, 0.35, 0.02),
        (0.06, 0.80, 0.04),
        (0.04, 1.25, 0.02),
        (0.02, 1.65, 0.00),
    ]
    bark.add_tube(trunk, [0.24, 0.18, 0.16, 0.15, 0.17], sides=10)

    # Left main pollarded fork (angling west-upward as in IMG_2204/2205)
    left_limb = [
        (0.02, 1.55, 0.00),
        (-0.16, 1.95, 0.04),
        (-0.36, 2.40, 0.08),
        (-0.54, 2.85, 0.10),
        (-0.62, 3.05, 0.11),
    ]
    bark.add_tube(left_limb, [0.14, 0.125, 0.11, 0.12, 0.135], sides=9)

    # Secondary stub off left limb
    left_stub = [
        (-0.30, 2.25, 0.06),
        (-0.48, 2.48, -0.10),
        (-0.62, 2.68, -0.18),
    ]
    bark.add_tube(left_stub, [0.085, 0.075, 0.09], sides=8)

    # Right main pollarded fork (taller, slightly curved east-upward as in IMG_2204/2205)
    right_limb = [
        (0.02, 1.55, 0.00),
        (0.18, 2.00, -0.02),
        (0.32, 2.50, -0.05),
        (0.45, 2.98, -0.04),
        (0.54, 3.28, -0.02),
    ]
    bark.add_tube(right_limb, [0.145, 0.13, 0.115, 0.125, 0.14], sides=9)

    # Secondary stub off right limb
    right_stub = [
        (0.28, 2.38, -0.04),
        (0.18, 2.75, 0.14),
        (0.14, 3.02, 0.22),
    ]
    bark.add_tube(right_stub, [0.09, 0.08, 0.095], sides=8)

    # Swollen pollard knuckles & pale cut ends
    knuckles = [
        (-0.62, 3.08, 0.11, 0.14),
        (-0.63, 2.70, -0.19, 0.10),
        (0.55, 3.31, -0.02, 0.145),
        (0.14, 3.05, 0.23, 0.105),
    ]
    for kx, ky, kz, kr in knuckles:
        bark.add_sphere((kx, ky - 0.02, kz), kr * 1.05, kr * 0.85, kr * 1.05, segs=9, rings=6)
        cut.add_tube([(kx, ky + kr * 0.45, kz), (kx, ky + kr * 0.65, kz)], [kr * 0.72, kr * 0.68], sides=8)

    # Small sparse olive-green sprout tufts around the upper knuckles (keeps bare gnarled silhouette)
    tufts = [
        (-0.70, 3.16, 0.16, 0.16, 0.12, 0.14),
        (-0.56, 3.18, 0.04, 0.13, 0.10, 0.12),
        (0.62, 3.38, 0.04, 0.15, 0.12, 0.14),
        (0.46, 3.36, -0.08, 0.13, 0.10, 0.12),
        (0.16, 3.12, 0.28, 0.12, 0.10, 0.12),
    ]
    for tx, ty, tz, rx, ry, rz in tufts:
        sprout.add_sphere((tx, ty, tz), rx, ry, rz, segs=7, rings=5)

    a.export_glb(ROOT / 'public/models/trees/gnarled-pollard.glb')


def main():
    build_shower_post()
    build_pump_box()
    build_roof_water_tanks()
    build_gnarled_pollard()


if __name__ == '__main__':
    main()
