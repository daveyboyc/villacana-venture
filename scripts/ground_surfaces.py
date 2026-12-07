#!/usr/bin/env python3
"""Ground-surface conflicts: stacked materials, patio floors, patio walls.

One patch of ground has one surface. Two footprints conflict when they overlap
by more than 0.05 m², or one edge sits more than 5 cm inside the other, and
their vertical gap is under 3 cm (the z-fighting band). A gap of exactly 3 cm
is a step, not a fight: pool decks sit at 0.03 m and planted beds at 0.03 m.

Patios use the tunnel floor (src/silvia-paving.ts silviaPavingMaterial, the
offset-square-and-insert layout in data/silvia_tunnel.json). A different floor
is allowed only with floorException: {material, evidence: [catalogue photo
ids], note}. Every patio is closed by white walls, or by a standing house,
except a declared opening. A white wall at least 0.5 m high counts (Picasso's
photographed front walls are 0.58 m). A kerb, a verge or a planter lip does
not. Where a photo does not give the height, new walls are inferred at 1.5 m
(the ground-plan wall default). A ground-plan "patio" that is a path, planter,
bed or island is not a patio unless its id or name is one.

The resort-wide ground sheet, water, kerbs, hedges, fences and drains are not
patches. Texture-painted lawn and pool-deck still count: a mesh in the
z-fighting band on top of them is a stacked surface. Lifts are metres above
siteY. Absolute floors (raised terraces, Picasso patios, the south forecourt)
are world Y. siteY here is the bilinear survey grid only; ramps, the seafront
fade and the lowered main-pool lawn are not applied, which can hide a conflict
on an absolute floor inside the lowered lawn and does not invent one.

Road margin and road surface share a centreline, so that pair is measured
along the centreline. Everything else is a fixed 0.25 m grid, counting only
points more than 2 cm inside both footprints. Run `python3
scripts/test_ground_surfaces.py`. Never add a row to
data/ground_surface_baseline.json to get a pull request through.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import math
import re
import sys
from dataclasses import dataclass, field
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASELINE = ROOT / 'data' / 'ground_surface_baseline.json'

# Conflict when the overlap is deeper than this AND the vertical gap is under VERT_M.
AREA_M2 = 0.05
PEN_M = 0.05
VERT_M = 0.03
# Existing baseline rows may grow by less than this without failing. A new id fails at AREA_M2.
AREA_GROWTH_M2 = 0.1
PEN_GROWTH_M = 0.02
GAP_GROWTH_M = 0.5
CELL_M = 0.25
INSET_M = 0.02
MIN_WALL_M = 0.5
DEFAULT_WALL_M = 1.5
COVER_M = 0.55
OPENING_PAD_M = 0.2
GAP_RUN_M = 0.5
SAMPLE_M = 0.25

def is_patio_feature(feature_id, name=''):
    """A patio is named as one. A path, planter, bed or island tagged kind patio is not."""
    ident = feature_id.lower().rsplit(':', 1)[-1]
    if 'patio' in ident:
        return True
    label = (name or '').lower()
    if 'patio' not in label:
        return False
    if any(word in label for word in ('beside', 'planter', 'path', ' bed', 'kerb', 'island')):
        return False
    return True


TUNNEL_MATERIALS = frozenset({
    'offset-square-and-insert', 'tunnel', 'silvia-paving', 'silvia-tunnel',
})
PATIO_FILES = (
    'picasso_front_patios.json',
    'juan_gris_west_patios.json',
    'eva_west_frontages.json',
    'dali_coastal_patios.json',
)
# Drawn by these modules. Omitted on purpose, with the reason:
# src/silvia-tunnel.ts and src/silvia-ramp-passage.ts — photo-relative frames, not world-placed.
# src/elena-walkway.ts — passage-local floor, not a patio.
# src/frontages.ts kind "patio" — the renderer skips it ("already modeled").
# Kerbs, hedges, fences, drains and the resort-wide ground sheet.
WALL_FILES = (
    'lane_walls.json', 'cervantes_patio_walls.json', 'cervantes_north_patios.json',
    'cervantes_east_south_patios.json', 'elena_east_patios.json', 'elena_north.json',
)


def load(path):
    return json.loads(Path(path).read_text())


def hypot(dx, dz):
    return math.hypot(dx, dz)


def in_ring(x, z, ring):
    n = len(ring)
    if n < 3:
        return False
    inside = False
    j = n - 1
    for i in range(n):
        xi, zi = ring[i]
        xj, zj = ring[j]
        if (zi > z) != (zj > z):
            denom = zj - zi
            if denom != 0 and x < (xj - xi) * (z - zi) / denom + xi:
                inside = not inside
        j = i
    return inside


def dist_seg(px, pz, ax, az, bx, bz):
    dx, dz = bx - ax, bz - az
    l2 = dx * dx + dz * dz
    if l2 == 0:
        return hypot(px - ax, pz - az)
    t = max(0.0, min(1.0, ((px - ax) * dx + (pz - az) * dz) / l2))
    return hypot(px - (ax + t * dx), pz - (az + t * dz))


def ring_dist(x, z, ring):
    best = 1e9
    for i in range(len(ring)):
        ax, az = ring[i]
        bx, bz = ring[(i + 1) % len(ring)]
        d = dist_seg(x, z, ax, az, bx, bz)
        if d < best:
            best = d
    return best


def edge(points, sign, width):
    n = len(points)
    out = []
    half = width / 2
    for i, (x, z) in enumerate(points):
        a = points[max(0, i - 1)]
        b = points[min(n - 1, i + 1)]
        length = hypot(b[0] - a[0], b[1] - a[1]) or 1
        out.append((x + sign * (b[1] - a[1]) / length * half, z - sign * (b[0] - a[0]) / length * half))
    return out


def ribbon(points, width):
    if len(points) < 2 or width <= 0:
        return []
    return edge(points, 1, width) + edge(points, -1, width)[::-1]


def polyline_length(points, mask=None, step=0.5):
    """Length of the centreline that the clip still draws.

    A segment is not dropped because its midpoint is clipped. Only the samples
    that fail the mask are left out, and the length is zero when the whole
    centreline is masked.
    """
    total = 0.0
    for a, b in zip(points, points[1:]):
        length = hypot(b[0] - a[0], b[1] - a[1])
        if length <= 0:
            continue
        if mask is None:
            total += length
            continue
        pieces = max(1, int(math.ceil(length / step)))
        kept = 0
        for k in range(pieces):
            t = (k + 0.5) / pieces
            if mask(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t):
                kept += 1
        total += length * kept / pieces
    return total


def clip_before_z(points, max_z):
    out = []
    for i, p in enumerate(points):
        if p[1] <= max_z:
            out.append(p)
            continue
        if i > 0 and points[i - 1][1] < max_z:
            a = points[i - 1]
            t = (max_z - a[1]) / (p[1] - a[1])
            out.append([a[0] + (p[0] - a[0]) * t, max_z])
        break
    return out


def is_white(colour):
    """Plaster counts as white. Unspecified plaster is white. Sandstone does not."""
    if not colour:
        return True
    h = str(colour).lstrip('#')
    if len(h) == 3:
        h = ''.join(c * 2 for c in h)
    if len(h) != 6 or any(c not in '0123456789abcdefABCDEF' for c in h):
        return True
    r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
    return min(r, g, b) >= 220 and max(r, g, b) - min(r, g, b) <= 40


def stable_id(kind, features):
    raw = kind + '\n' + '\n'.join(sorted(features))
    return 'ground-' + kind + '-' + hashlib.sha1(raw.encode()).hexdigest()[:10]


def bbox_of(polys):
    xs, zs = [], []
    for outer, _holes in polys:
        for x, z in outer:
            xs.append(x)
            zs.append(z)
    if not xs:
        return (0, 0, 0, 0)
    return (min(xs), min(zs), max(xs), max(zs))


def boxes_overlap(a, b, pad=0.0):
    return a[0] <= b[2] + pad and a[2] >= b[0] - pad and a[1] <= b[3] + pad and a[3] >= b[1] - pad


@dataclass
class Surface:
    id: str
    material: str
    polys: list
    area: str
    extra: object = 0.0
    absolute: float | None = None
    mask: object = None
    ribbon: tuple | None = None
    bbox: tuple = field(init=False)

    def __post_init__(self):
        self.bbox = bbox_of(self.polys)

    def contains(self, x, z):
        if self.mask is not None and not self.mask(x, z):
            return False
        for outer, holes in self.polys:
            if in_ring(x, z, outer) and not any(in_ring(x, z, h) for h in holes):
                return True
        return False

    def boundary_dist(self, x, z):
        best = None
        for outer, holes in self.polys:
            if not in_ring(x, z, outer) or any(in_ring(x, z, h) for h in holes):
                continue
            d = ring_dist(x, z, outer)
            for h in holes:
                d = min(d, ring_dist(x, z, h))
            best = d if best is None else min(best, d)
        return best


@dataclass
class Patio:
    id: str
    ring: list
    materials: list
    area: str
    exception: object = None
    openings: list = field(default_factory=list)


@dataclass
class WallSeg:
    id: str
    a: tuple
    b: tuple
    height: float
    white: bool


def in_fighting_band(gap):
    """Under 3 cm. A float that lands on 3 cm (0.30 - 0.27) is a step, not a fight."""
    return gap < VERT_M - 1e-6


def height_above_floor(face_height, rise, coping=0.0):
    """How far a terrace face stands above the patio floor, coping included.

    face.height and rise are both measured from the ground at the terrace base.
    The floor sits at the rise, so a face of 0.8 m beside a 0.45 m floor is
    0.35 m above the patio, not a 0.8 m enclosure.
    """
    return max(0.0, float(face_height) - float(rise)) + float(coping or 0)


def constant_gap(a, b):
    if a.absolute is not None and b.absolute is not None:
        return abs(a.absolute - b.absolute)
    if a.absolute is None and b.absolute is None and not callable(a.extra) and not callable(b.extra):
        return abs(float(a.extra) - float(b.extra))
    return None


def world_y(surface, x, z, terrain):
    if surface.absolute is not None:
        return surface.absolute
    extra = surface.extra(x, z) if callable(surface.extra) else float(surface.extra)
    return terrain.y(x, z) + extra


def gap_at(a, b, x, z, terrain):
    return abs(world_y(a, x, z, terrain) - world_y(b, x, z, terrain))


def edge_samples(ring, step):
    out = []
    n = len(ring)
    for i in range(n):
        ax, az = ring[i]
        bx, bz = ring[(i + 1) % n]
        length = hypot(bx - ax, bz - az)
        pieces = max(1, int(math.ceil(length / step)))
        for k in range(pieces):
            t = k / pieces
            out.append((ax + (bx - ax) * t, az + (bz - az) * t))
    return out


def perimeter_samples(ring, step=SAMPLE_M):
    """(x, z, length owned by this sample) around a closed ring, including the closing edge."""
    if len(ring) < 3:
        return []
    pts = list(ring) + [ring[0]]
    samples = []
    for a, b in zip(pts, pts[1:]):
        length = hypot(b[0] - a[0], b[1] - a[1])
        if length < 1e-8:
            continue
        pieces = max(1, int(math.ceil(length / step)))
        for k in range(pieces):
            t = k / pieces
            samples.append((a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, length / pieces))
    return samples


def run_point(samples, i0, i1):
    """A sample on the run from i0 to i1, wrapping around the ring."""
    idxs = []
    i = i0
    while True:
        idxs.append(i)
        if i == i1:
            break
        i = (i + 1) % len(samples)
    mid = samples[idxs[len(idxs) // 2]]
    return (mid[0], mid[1])


def longest_run(samples, open_flags):
    """Length of the longest uncovered stretch, and a point on that stretch."""
    n = len(samples)
    if n == 0 or not any(open_flags):
        return 0.0, None
    lengths = [s[2] for s in samples]
    if all(open_flags):
        mid = samples[n // 2]
        return sum(lengths), (mid[0], mid[1])
    start = next(i for i, flag in enumerate(open_flags) if not flag)
    best = run = 0.0
    best_at = None
    run_start = None
    for k in range(n):
        i = (start + k) % n
        if open_flags[i]:
            if run == 0.0:
                run_start = i
            run += lengths[i]
            if run > best:
                best = run
                best_at = run_point(samples, run_start, i)
        else:
            run = 0.0
    return best, best_at


def measure_pair(a, b, terrain):
    """Return a conflict dict, or None. Same-id parts are one surface and are not paired."""
    cg = constant_gap(a, b)
    if cg is not None and not in_fighting_band(cg):
        return None
    if not boxes_overlap(a.bbox, b.bbox):
        return None
    area = 0.0
    pen = 0.0
    at = None
    if a.ribbon and b.ribbon and a.ribbon[0] == b.ribbon[0]:
        length = min(a.ribbon[2], b.ribbon[2])
        # A centreline the clip removed entirely is not a drawn mesh.
        if length < 0.5:
            return None
        width = min(a.ribbon[1], b.ribbon[1])
        area = length * width
        pen = abs(a.ribbon[1] - b.ribbon[1]) / 2
        at = a.ribbon[3]
        if area <= AREA_M2 and pen <= PEN_M:
            return None
    else:
        x0 = max(a.bbox[0], b.bbox[0])
        z0 = max(a.bbox[1], b.bbox[1])
        x1 = min(a.bbox[2], b.bbox[2])
        z1 = min(a.bbox[3], b.bbox[3])
        if x1 - x0 < 1e-6 or z1 - z0 < 1e-6:
            return None
        sx = sz = 0.0
        count = 0
        x = math.floor(x0 / CELL_M) * CELL_M + CELL_M / 2
        while x < x1:
            z = math.floor(z0 / CELL_M) * CELL_M + CELL_M / 2
            while z < z1:
                if a.contains(x, z) and b.contains(x, z):
                    da = a.boundary_dist(x, z)
                    db = b.boundary_dist(x, z)
                    near = cg is None and in_fighting_band(gap_at(a, b, x, z, terrain))
                    if da is not None and db is not None and da > INSET_M and db > INSET_M and (cg is not None or near):
                        count += 1
                        sx += x
                        sz += z
                z += CELL_M
            x += CELL_M
        area = count * CELL_M * CELL_M
        if count:
            at = (sx / count, sz / count)
        for src, dst in ((a, b), (b, a)):
            for outer, _holes in src.polys:
                for x, z in edge_samples(outer, 0.3):
                    if src.mask is not None and not src.mask(x, z):
                        continue
                    if not dst.contains(x, z):
                        continue
                    if cg is None and not in_fighting_band(gap_at(a, b, x, z, terrain)):
                        continue
                    d = dst.boundary_dist(x, z)
                    if d is not None and d > pen:
                        pen = d
                        if at is None:
                            at = (x, z)
        if area <= AREA_M2 and pen <= PEN_M:
            return None
    kind = 'duplicate' if a.material == b.material else 'overlap'
    features = [a.id, b.id]
    gap = cg if cg is not None else 0.0
    if cg is None and at is not None:
        gap = gap_at(a, b, at[0], at[1], terrain)
    return conflict(kind, features, [a.material, b.material], at or (0, 0), a.area,
                    area_m2=area, penetration_m=pen, vertical_gap_m=gap,
                    detail=f'{a.material} overlaps {b.material}')


def conflict(kind, features, materials, at, area, area_m2=0.0, penetration_m=0.0,
             vertical_gap_m=0.0, gap_m=0.0, detail=''):
    return {
        'id': stable_id(kind, features),
        'kind': kind,
        'features': list(features),
        'materials': list(materials),
        'at': [round(at[0], 2), round(at[1], 2)],
        'areaM2': round(area_m2, 3),
        'penetrationM': round(penetration_m, 3),
        'verticalGapM': round(vertical_gap_m, 3),
        'gapM': round(gap_m, 2),
        'area': area,
        'detail': detail,
    }


def find_overlap_conflicts(surfaces, terrain):
    cell = 8.0
    buckets = {}
    for i, surface in enumerate(surfaces):
        if not surface.polys:
            continue
        x0, z0, x1, z1 = surface.bbox
        for ix in range(int(math.floor(x0 / cell)), int(math.floor(x1 / cell)) + 1):
            for iz in range(int(math.floor(z0 / cell)), int(math.floor(z1 / cell)) + 1):
                buckets.setdefault((ix, iz), []).append(i)
    pairs = set()
    for ids in buckets.values():
        ids = sorted(set(ids))
        for i in range(len(ids)):
            for j in range(i + 1, len(ids)):
                pairs.add((ids[i], ids[j]))
    found = []
    for i, j in sorted(pairs):
        hit = measure_pair(surfaces[i], surfaces[j], terrain)
        if hit:
            found.append(hit)
    return found


def photo_set(root=ROOT):
    folder = root / 'public' / 'photos-ref'
    return {p.name for p in folder.glob('*.jpg')}


def valid_exception(item, photos):
    if not isinstance(item, dict):
        return False
    evidence = item.get('evidence')
    note = item.get('note')
    material = item.get('material')
    if not isinstance(material, str) or not material:
        return False
    if not isinstance(note, str) or not note.strip():
        return False
    if not isinstance(evidence, list) or not evidence:
        return False
    return all(isinstance(photo, str) and photo in photos for photo in evidence)


def exceptions_of(patio):
    raw = patio.exception
    if raw is None:
        return []
    if isinstance(raw, list):
        return raw
    return [raw]


def patio_material_conflicts(patios, photos):
    found = []
    for patio in patios:
        bad = [m for m in patio.materials if m not in TUNNEL_MATERIALS]
        if not bad:
            continue
        covered = set()
        for item in exceptions_of(patio):
            if valid_exception(item, photos):
                covered.add(item['material'])
        missing = [m for m in bad if m not in covered]
        if not missing:
            continue
        ring = patio.ring
        at = (sum(p[0] for p in ring) / len(ring), sum(p[1] for p in ring) / len(ring)) if ring else (0, 0)
        found.append(conflict(
            'patio-material', [patio.id], missing, at, patio.area,
            detail='patio floor is not the tunnel paving (src/silvia-paving.ts) and has no photo-backed floorException',
        ))
    return found


def wall_index(walls, cell=2.0):
    buckets = {}
    for wall in walls:
        xs = (wall.a[0], wall.b[0])
        zs = (wall.a[1], wall.b[1])
        for ix in range(int(math.floor(min(xs) / cell)) - 1, int(math.floor(max(xs) / cell)) + 2):
            for iz in range(int(math.floor(min(zs) / cell)) - 1, int(math.floor(max(zs) / cell)) + 2):
                buckets.setdefault((ix, iz), []).append(wall)
    return buckets


def walls_near(index, x, z, cell=2.0):
    return index.get((int(math.floor(x / cell)), int(math.floor(z / cell))), ())


def opening_covers(patio, x, z):
    for ox, oz, width in patio.openings:
        if hypot(x - ox, z - oz) <= width / 2 + OPENING_PAD_M:
            return True
    return False


def building_covers(buildings, x, z):
    for building in buildings:
        if not boxes_overlap(building['bbox'], (x, z, x, z), COVER_M):
            continue
        if ring_dist(x, z, building['ring']) <= COVER_M:
            return True
    return False


def patio_enclosure_conflicts(patios, walls, buildings):
    index = wall_index(walls)
    found = []
    for patio in patios:
        if len(patio.ring) < 3:
            continue
        samples = perimeter_samples(patio.ring)
        open_flags = []
        coloured = []
        seen_colour = set()
        for x, z, _length in samples:
            if opening_covers(patio, x, z) or building_covers(buildings, x, z):
                open_flags.append(False)
                continue
            covered = False
            for wall in walls_near(index, x, z):
                if wall.height < MIN_WALL_M:
                    continue
                if dist_seg(x, z, wall.a[0], wall.a[1], wall.b[0], wall.b[1]) > COVER_M:
                    continue
                covered = True
                if not wall.white and wall.id not in seen_colour:
                    seen_colour.add(wall.id)
                    coloured.append(wall)
            open_flags.append(not covered)
        gap, gap_at_point = longest_run(samples, open_flags)
        centre = (sum(p[0] for p in patio.ring) / len(patio.ring), sum(p[1] for p in patio.ring) / len(patio.ring))
        if gap > GAP_RUN_M:
            found.append(conflict(
                'patio-enclosure', [patio.id], [], gap_at_point or centre, patio.area, gap_m=gap,
                detail=f'longest unwalled run {gap:.2f} m (white wall ≥ {MIN_WALL_M:.1f} m above the floor, or a standing house, or a declared opening)',
            ))
        for wall in coloured:
            wall_at = ((wall.a[0] + wall.b[0]) / 2, (wall.a[1] + wall.b[1]) / 2)
            found.append(conflict(
                'patio-wall-colour', [patio.id, wall.id], [], wall_at, patio.area,
                detail=f'{wall.id} is along the patio and is not white',
            ))
    return found


def find_conflicts(surfaces, patios, walls, buildings, terrain, photos):
    found = []
    found.extend(find_overlap_conflicts(surfaces, terrain))
    found.extend(patio_material_conflicts(patios, photos))
    found.extend(patio_enclosure_conflicts(patios, walls, buildings))
    found.sort(key=lambda c: (-c['areaM2'], -c['penetrationM'], -c['gapM'], c['id']))
    return found


def accepted_before(item):
    """An accepted review, including one already moved into reviewHistory."""
    reviews = list(item.get('reviewHistory') or [])
    if item.get('review'):
        reviews.append(item['review'])
    return any(isinstance(review, dict) and review.get('decision') == 'accepted' for review in reviews)


def retired_ids(root=ROOT):
    """Ids that must not be grandfathered by the baseline.

    A fixed or closed conflict is retired. So is one that was accepted and
    then came back: reopening sets returned, and the accepted review kept in
    reviewHistory retires it even if that marker is removed.
    """
    path = root / 'data' / 'discrepancies.json'
    if not path.exists():
        return set()
    return {item['id'] for item in load(path).get('discrepancies', [])
            if str(item.get('id', '')).startswith('ground-')
            and (item.get('status') in ('fixed', 'closed') or item.get('returned') is True or accepted_before(item))}


def compare(found, baseline, retired=()):
    """New ids fail. Growth fails. A baseline id the model no longer reports is a fix, and passes.

    retired ids have been closed or fixed, or were reopened after that. They no
    longer grandfather a conflict: if the same id is still reported, it is new again.
    """
    retired = set(retired)
    previous = {row['id']: row for row in baseline.get('conflicts', [])}
    current = {row['id']: row for row in found}
    fresh = [current[i] for i in sorted(current) if i not in previous or i in retired]
    grown = []
    for i, row in current.items():
        old = previous.get(i)
        if old is None or i in retired:
            continue
        if (row['areaM2'] > old.get('areaM2', 0) + AREA_GROWTH_M2
                or row['penetrationM'] > old.get('penetrationM', 0) + PEN_GROWTH_M
                or row['gapM'] > old.get('gapM', 0) + GAP_GROWTH_M):
            grown.append(row)
    return fresh, grown


class Terrain:
    """Bilinear survey height in metres. Not the full siteY (no ramps, fade or lowered lawn)."""

    def __init__(self, spec):
        self.x0 = spec['x0']
        self.z0 = spec['z0']
        self.step = spec['step']
        self.nx = spec['nx']
        self.nz = spec['nz']
        self.cm = spec['cm']

    def y(self, x, z):
        u = min(max((x - self.x0) / self.step, 0), self.nx - 1.001)
        v = min(max((z - self.z0) / self.step, 0), self.nz - 1.001)
        i, j = int(u), int(v)
        fu, fv = u - i, v - j

        def at(a, b):
            return self.cm[b][a] / 100

        aa, bb, cc, dd = at(i, j), at(i + 1, j), at(i, j + 1), at(i + 1, j + 1)
        if fu >= fv:
            return aa + fu * (bb - aa) + fv * (dd - bb)
        return aa + fv * (cc - aa) + fu * (dd - cc)


def ground_plan_finishes(root=ROOT):
    text = (root / 'src' / 'ground-plan.ts').read_text()
    finishes = {m.group(1): float(m.group(2))
                for m in re.finditer(r'"([a-z0-9-]+)": \{ colour: "#[0-9A-Fa-f]+", lift: ([0-9.]+)', text)}
    wall = re.search(r'"wall": \{ height: ([0-9.]+), width: ([0-9.]+), colour: "(#[0-9A-Fa-f]+)"', text)
    if not finishes or not wall:
        raise RuntimeError('could not read FINISHES / EDGES from src/ground-plan.ts')
    return finishes, float(wall.group(1)), wall.group(3)


def street_areas(root=ROOT):
    out = {}
    for area in load(root / 'data' / 'areas.json')['areas']:
        for street in area.get('match', {}).get('streets', []):
            out[street] = area['id']
    return out


def known_areas(root=ROOT):
    return {a['id'] for a in load(root / 'data' / 'areas.json')['areas']}


class Axis:
    def __init__(self, points):
        self.points = [tuple(p) for p in points]
        self.at0 = [0.0]
        for i in range(1, len(self.points)):
            a, b = self.points[i - 1], self.points[i]
            self.at0.append(self.at0[-1] + hypot(b[0] - a[0], b[1] - a[1]))

    @property
    def length(self):
        return self.at0[-1]

    def _right(self, i):
        a, b = self.points[i], self.points[i + 1]
        length = hypot(b[0] - a[0], b[1] - a[1]) or 1
        return (-(b[1] - a[1]) / length, (b[0] - a[0]) / length)

    def at(self, s, c):
        n = len(self.points)
        i = 0
        while i < n - 2 and s > self.at0[i + 1]:
            i += 1
        a, b = self.points[i], self.points[i + 1]
        seg = self.at0[i + 1] - self.at0[i]
        t = (s - self.at0[i]) / seg if seg else 0
        rx, rz = self._right(i)
        return (a[0] + (b[0] - a[0]) * t + rx * c, a[1] + (b[1] - a[1]) * t + rz * c)

    def rect(self, s0, s1, c0, c1):
        stations = [s0] + [v for v in self.at0 if s0 + 1e-6 < v < s1 - 1e-6] + [s1]
        return [self.at(s, c0) for s in stations] + [self.at(s, c1) for s in reversed(stations)]


def project_band(points, x, z):
    best = None
    acc = 0.0
    for i in range(len(points) - 1):
        ax, az = points[i]
        bx, bz = points[i + 1]
        dx, dz = bx - ax, bz - az
        length = hypot(dx, dz) or 1
        t = max(0.0, min(1.0, ((x - ax) * dx + (z - az) * dz) / (length * length)))
        qx, qz = ax + dx * t, az + dz * t
        d = hypot(x - qx, z - qz)
        c = ((z - az) * dx - (x - ax) * dz) / length
        s = acc + t * length
        if best is None or d < best[0]:
            best = (d, s, c, acc + length)
        acc += length
    return best


def in_axis_band(points, x, z, c0, c1):
    hit = project_band(points, x, z)
    if hit is None:
        return False
    _d, s, c, _end = hit
    length = 0.0
    for a, b in zip(points, points[1:]):
        length += hypot(b[0] - a[0], b[1] - a[1])
    if s < -0.05 or s > length + 0.05:
        return False
    return c0 - 0.02 <= c <= c1 + 0.02 and abs(_d - abs(c)) < 0.2


def make_surface(sid, material, rings, area, extra=0.0, absolute=None, mask=None, ribbon=None, holes=None):
    polys = []
    hole_rings = holes or []
    for ring in rings:
        if len(ring) >= 3:
            polys.append(([(p[0], p[1]) for p in ring], hole_rings if len(rings) == 1 else []))
    if len(rings) != 1 and hole_rings:
        polys = [([(p[0], p[1]) for p in ring], []) for ring in rings if len(ring) >= 3]
    if not polys:
        return None
    return Surface(sid, material, polys, area, extra=extra, absolute=absolute, mask=mask, ribbon=ribbon)


def centroid(ring):
    return (sum(p[0] for p in ring) / len(ring), sum(p[1] for p in ring) / len(ring))


def poly_add(surfaces, sid, material, ring, area, extra=0.0, absolute=None, holes=None):
    surface = make_surface(sid, material, [ring], area, extra=extra, absolute=absolute, holes=holes)
    if surface:
        surfaces.append(surface)


def collect_resort(root=ROOT):
    finishes, wall_h, wall_colour = ground_plan_finishes(root)
    areas = street_areas(root)
    known = known_areas(root)
    skeleton = load(root / 'public' / 'map' / 'skeleton.json')
    terrain = Terrain(load(root / 'data' / 'terrain.json'))
    pools = {p['id']: p for p in skeleton['pools']}
    surfaces, patios, walls = [], [], []

    def area_of(name, fallback='whole-resort'):
        return name if name in known else fallback

    # Ground plans. Paths are authored centreline ribbons (display smoothing is not re-applied).
    outlines = {}
    plans = []
    for path in sorted((root / 'data').glob('ground_plan_*.json')):
        plan = load(path)
        plans.append((path.name, plan))
        for surface in plan.get('surfaces', []):
            if surface.get('outline'):
                outlines[surface['id']] = surface['outline']

    def cut_ring(ref):
        if ref.startswith('surface:'):
            return outlines.get(ref[8:])
        kind, _, pid = ref.partition(':')
        pool = pools.get(pid)
        if not pool:
            return None
        if kind == 'deck':
            return pool.get('deck')
        if kind == 'pool':
            return pool.get('ring')
        return None

    for filename, plan in plans:
        area = area_of(plan.get('area', 'whole-resort'))
        for surface in plan.get('surfaces', []):
            sid = f'{filename}:{surface["id"]}'
            finish = surface.get('finish', 'concrete')
            lift = finishes.get(finish, 0.05) + float(surface.get('raise') or 0)
            holes = []
            for ref in surface.get('cut') or []:
                ring = cut_ring(ref)
                if ring and len(ring) >= 3:
                    holes.append([(p[0], p[1]) for p in ring])
            if surface.get('kind') == 'path':
                width = float(surface.get('width') or 1)
                rings = []
                for line in surface.get('lines') or []:
                    if len(line) >= 2:
                        rings.append(ribbon(line, width))
                item = make_surface(sid, finish, rings, area, extra=lift)
            else:
                outline = surface.get('outline') or []
                item = make_surface(sid, finish, [outline], area, extra=lift, holes=holes)
            if item:
                surfaces.append(item)
            if (surface.get('kind') == 'patio' and surface.get('outline')
                    and is_patio_feature(surface['id'], surface.get('name', ''))):
                patios.append(Patio(
                    sid, [(p[0], p[1]) for p in surface['outline']], [finish], area,
                    exception=surface.get('floorException') or surface.get('floorExceptions'),
                    openings=openings_on_outline(surface),
                ))
            for edge_spec in surface.get('edges') or []:
                if edge_spec.get('kind') not in ('wall', 'planter-wall'):
                    continue
                height = float(edge_spec.get('height') or (wall_h if edge_spec.get('kind') == 'wall' else 0.45))
                colour = edge_spec.get('colour') or (wall_colour if edge_spec.get('kind') == 'wall' else '#fbf8f0')
                for run in edge_runs(surface, edge_spec):
                    for a, b in zip(run, run[1:]):
                        walls.append(WallSeg(sid + ':' + edge_spec.get('kind', 'wall'), a, b, height, is_white(colour)))

    # Roads. Flat roads are clipped where a later module replaces the ribbon.
    clips = load_clips(root)
    roads = skeleton['boundaryReference']['roads']
    for road in roads:
        pts = [tuple(p) for p in road['points']]
        if road['id'] == 'eva' and len(pts) > 2:
            pts = pts[1:]
        if road['id'] == 'dali':
            pts = [tuple(p) for p in clip_before_z(pts, 216.5)]
        if len(pts) < 2:
            continue
        area = areas.get(road['id'], 'whole-resort')
        extra_w = 0.12 if road.get('surface') == 'terracotta' else 0.35
        heights = road.get('heights')
        mask = None if heights else (lambda x, z, _clips=clips: not _clips(x, z))
        if heights and min(heights) == max(heights):
            base = float(heights[0])
            margin_lift, surface_lift = base - 0.015, base
        elif heights:
            margin_lift = road_extra(road, pts, -0.015)
            surface_lift = road_extra(road, pts, 0.0)
        else:
            margin_lift, surface_lift = 0.25, (0.273 if road.get('surface') == 'asphalt' else 0.27)
        margin_w = road['width'] + extra_w
        surface_mat = 'asphalt' if road.get('surface') == 'asphalt' else 'terracotta-road'
        length = polyline_length(pts, mask)
        mid = pts[len(pts) // 2]
        margin_ring = ribbon(pts, margin_w)
        surface_ring = ribbon(pts, road['width'])
        margin = make_surface(
            f'road:{road["id"]}:margin', 'road-margin', [margin_ring], area, extra=margin_lift, mask=mask,
            ribbon=(f'road:{road["id"]}', margin_w, length, mid))
        paved = make_surface(
            f'road:{road["id"]}:surface', surface_mat, [surface_ring], area, extra=surface_lift, mask=mask,
            ribbon=(f'road:{road["id"]}', road['width'], length, mid))
        if margin:
            surfaces.append(margin)
        if paved:
            surfaces.append(paved)

    parking = skeleton['boundaryReference'].get('parking') or {}
    if isinstance(parking, dict):
        for i, ring in enumerate(parking.get('bayRings') or []):
            poly_add(surfaces, f'parking:bay:{i}', 'asphalt', ring, areas.get('dali', 'dali'), extra=0.275)
    main_park = skeleton['boundaryReference'].get('mainParking')
    if isinstance(main_park, dict) and main_park.get('ring'):
        poly_add(surfaces, 'parking:main', 'parking-paving', main_park['ring'], 'whole-resort', extra=0.26)

    for pool in skeleton['pools']:
        deck = pool.get('deck')
        if not deck or len(deck) < 3:
            continue
        hole = [(p[0], p[1]) for p in pool['ring']] if pool.get('ring') else []
        poly_add(surfaces, f'pool-deck:{pool["id"]}', 'pool-deck', deck,
                 area_of(f'{pool["id"]}-pool'), extra=0.03, holes=[hole] if hole else None)

    buildings = []
    for building in skeleton.get('buildings', []):
        if not building.get('floors') or building.get('notStanding'):
            continue
        ring = [(p[0], p[1]) for p in building.get('ring') or []]
        if len(ring) < 3:
            continue
        buildings.append({'id': building['id'], 'ring': ring, 'bbox': bbox_of([(ring, [])])})

    add_module_surfaces(root, surfaces, patios, walls, terrain, area_of)
    return surfaces, patios, walls, buildings, terrain


def road_extra(road, points, lift):
    heights = road['heights']

    def extra(x, z, _points=points, _heights=heights, _lift=lift):
        best = None
        for i in range(len(_points) - 1):
            ax, az = _points[i]
            bx, bz = _points[i + 1]
            dx, dz = bx - ax, bz - az
            l2 = dx * dx + dz * dz or 1
            t = max(0.0, min(1.0, ((x - ax) * dx + (z - az) * dz) / l2))
            d = hypot(x - (ax + dx * t), z - (az + dz * t))
            h = _heights[i] * (1 - t) + _heights[min(i + 1, len(_heights) - 1)] * t
            if best is None or d < best[0]:
                best = (d, h)
        return (best[1] if best else 0.27) + _lift

    return extra


def openings_on_outline(surface):
    outline = [(p[0], p[1]) for p in surface.get('outline') or []]
    found = []
    if len(outline) < 2:
        return found
    n = len(outline)
    for edge_spec in surface.get('edges') or []:
        start = edge_spec.get('from', 0)
        end = edge_spec.get('to', n)
        pts = []
        for k in range(start, (end + n if end < start else end) + 1):
            pts.append(outline[k % n])
        for opening in edge_spec.get('openings') or []:
            point = point_along(pts, float(opening.get('at') or 0))
            if point:
                found.append((point[0], point[1], float(opening.get('width') or 0.9)))
    return found


def point_along(pts, dist):
    if len(pts) < 2:
        return None
    left = dist
    for a, b in zip(pts, pts[1:]):
        length = hypot(b[0] - a[0], b[1] - a[1])
        if left <= length:
            t = left / length if length else 0
            return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)
        left -= length
    return pts[-1]


def edge_runs(surface, edge_spec):
    if surface.get('kind') == 'path':
        width = float(surface.get('width') or 1)
        off = width / 2 + float(edge_spec.get('width') or 0.22) / 2
        runs = []
        for line in surface.get('lines') or []:
            if len(line) < 2:
                continue
            trimmed = trim_line(line, edge_spec.get('span'))
            if len(trimmed) < 2:
                continue
            if edge_spec.get('side') != 'right':
                runs.append(edge(trimmed, 1, off * 2))
            if edge_spec.get('side') in ('right', 'both'):
                runs.append(edge(trimmed, -1, off * 2))
        return runs
    outline = [(p[0], p[1]) for p in surface.get('outline') or []]
    n = len(outline)
    if n < 2:
        return []
    start = edge_spec.get('from', 0)
    end = edge_spec.get('to', n)
    pts = [outline[k % n] for k in range(start, (end + n if end < start else end) + 1)]
    return [pts] if len(pts) >= 2 else []


def trim_line(points, span):
    if not span:
        return [tuple(p) for p in points]
    s0, s1 = span
    out = []
    acc = 0.0
    for a, b in zip(points, points[1:]):
        a, b = tuple(a), tuple(b)
        length = hypot(b[0] - a[0], b[1] - a[1]) or 1e-9
        seg0, seg1 = acc, acc + length
        lo, hi = max(seg0, s0), min(seg1, s1)
        if hi > lo:
            t0 = (lo - seg0) / length
            t1 = (hi - seg0) / length
            p0 = (a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0)
            p1 = (a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1)
            if not out or out[-1] != p0:
                out.append(p0)
            out.append(p1)
        acc += length
    return out


def load_clips(root):
    eva = load(root / 'data' / 'eva_lane.json')
    bands = []
    for run in eva['runs']:
        c0, c1 = run['clip']
        bands.append((run['axis'], min(c0, c1), max(c0, c1)))
    gate = load(root / 'data' / 'middle_pool_south_gate.json')
    lane = load(root / 'data' / 'middle_pool_lane_frontages.json')
    sections = lane['paving']['sections']
    along = gate['forecourt']['along']
    across = gate['forecourt']['across']

    def local(x, z):
        dx, dz = x - gate['center'][0], z - gate['center'][1]
        f = gate['forward']
        return dx * f[0] + dz * f[1], -dx * f[1] + dz * f[0]

    def clipped(x, z):
        for axis, c0, c1 in bands:
            if in_axis_band(axis, x, z, c0, c1):
                return True
        a, c = local(x, z)
        if along[0] <= a <= along[1] and across[0] <= c <= across[1]:
            return True
        if sections[0][0] <= a <= sections[-1][0]:
            for i in range(1, len(sections)):
                a0, left0, right0 = sections[i - 1]
                a1, left1, right1 = sections[i]
                if a1 == a0:
                    continue
                if a <= a1 or i == len(sections) - 1:
                    t = 0 if a1 == a0 else max(0.0, min(1.0, (a - a0) / (a1 - a0)))
                    left = left0 + (left1 - left0) * t
                    right = right0 + (right1 - right0) * t
                    if left <= c <= right:
                        return True
                    break
        return False

    return clipped


def add_module_surfaces(root, surfaces, patios, walls, terrain, area_of):
    # Eva lane: tiles, margins, beds, lawns and spurs. Kerbs and drains are fittings.
    eva = load(root / 'data' / 'eva_lane.json')
    levels = eva['levels']
    run_lift = {'eva-lane-west': 0.26}
    for run in eva['runs']:
        axis = Axis(run['axis'])
        lift = run_lift.get(run['id'], 0)
        area = 'eva'
        h, m = eva['bandHalf'], eva['margin']
        poly_add(surfaces, run['id'] + '-paving', 'terracotta-road', axis.rect(0, axis.length, -h, h), area, extra=levels['paving'] + lift)
        for side, c0, c1 in (('l', -h - m, -h), ('r', h, h + m)):
            poly_add(surfaces, f'{run["id"]}-margin-{side}', 'exposed-aggregate', axis.rect(0, axis.length, c0, c1), area, extra=levels['margin'] + lift)
        for bed in run.get('beds', []):
            poly_add(surfaces, bed['id'], 'soil', axis.rect(bed['s'][0], bed['s'][1], bed['c'][0], bed['c'][1]), area, extra=levels['soil'] + lift)
        for lawn in run.get('lawns', []):
            poly_add(surfaces, lawn['id'], 'lawn', axis.rect(lawn['s'][0], lawn['s'][1], lawn['c'][0], lawn['c'][1]), area, extra=levels['lawn'] + lift)
        for spur in run.get('spurs', []):
            poly_add(surfaces, spur['id'], 'terracotta-road', axis.rect(spur['s'][0], spur['s'][1], spur['c'][0], spur['c'][1]), area, extra=levels['paving'] + lift + 0.002)

    # Juan Gris west patios. tile "tunnel" is silviaPavingMaterial; "octagonal" is not.
    gris = load(root / 'data' / 'juan_gris_west_patios.json')
    for patio in gris.get('patios', []):
        material = 'tunnel' if patio.get('tile') == 'tunnel' else patio.get('tile', 'octagonal')
        poly_add(surfaces, patio['id'], material, patio['ring'], 'north-lanes', extra=0.048)
        patios.append(Patio(patio['id'], [(p[0], p[1]) for p in patio['ring']], [material], 'north-lanes',
                            exception=patio.get('floorException') or patio.get('floorExceptions')))

    # Dalí coastal patios and gardens. Lifts match src/dali-coastal-patios.ts.
    dali = load(root / 'data' / 'dali_coastal_patios.json')
    for garden in dali.get('gardens', []):
        lift = 0.035 if garden['id'] == 'dali-south-seaward-lawn' else 0.295
        material = 'lawn' if garden.get('surface') == 'lawn' else 'soil'
        poly_add(surfaces, garden['id'], material, garden['ring'], 'dali', extra=lift)
    for patio in dali.get('patios', []):
        lift = 0.1 if patio.get('side') == 'south' else 0.31
        material = patio.get('surface') or 'terracotta'
        poly_add(surfaces, patio['id'], material, patio['ring'], 'dali', extra=lift)
        patios.append(Patio(patio['id'], [(p[0], p[1]) for p in patio['ring']], [material], 'dali',
                            exception=patio.get('floorException') or patio.get('floorExceptions')))
    add_json_walls(dali.get('walls', []), walls, 'dali')

    # Picasso front patios. Floors are absolute: siteY(anchor) + 0.25, then a few centimetres.
    picasso = load(root / 'data' / 'picasso_front_patios.json')
    add_picasso(picasso, surfaces, patios, walls, terrain)

    # Eva west SE patios and their white walls.
    add_eva_west(root, surfaces, patios, walls)

    # Elena north visible patio and the garden-door path.
    elena = load(root / 'data' / 'elena_north.json')
    floor = elena.get('frontPatioFloor')
    if floor and floor.get('ring'):
        poly_add(surfaces, floor['id'], 'elena-lane-tiles', floor['ring'], 'elena', extra=0.035)
        patios.append(Patio(floor['id'], [(p[0], p[1]) for p in floor['ring']], ['elena-lane-tiles'], 'elena',
                            exception=floor.get('floorException') or floor.get('floorExceptions')))
    path = elena.get('gardenPath')
    if path and path.get('ring'):
        poly_add(surfaces, path['id'], 'elena-lane-tiles', path['ring'], 'elena', extra=0.025)
    for bed in elena.get('beds', []):
        if bed.get('ring'):
            poly_add(surfaces, bed['id'], 'soil', bed['ring'], 'elena', extra=float(bed.get('kerb') or 0.25) - 0.04)

    add_terraces(root, surfaces, patios, walls, terrain, area_of)

    # Beach verge, drawn frontage regions (not the skipped kind "patio"), lane paving, south forecourt.
    verge = load(root / 'data' / 'beach_verge.json')
    if verge.get('grass', {}).get('ring'):
        poly_add(surfaces, verge['grass']['id'], 'dry-grass', verge['grass']['ring'], 'barraka-beach', extra=0.05)
    front = load(root / 'data' / 'frontage_divisions.json')
    for region in front.get('regions', []):
        if region.get('kind') == 'patio' or not region.get('ring'):
            continue
        material = {'lawn': 'lawn', 'planting': 'planting', 'entrance': 'entrance-paving'}.get(region.get('kind'), region.get('kind') or 'frontage')
        if region.get('id') == 'cervantes-lawn-door-path':
            material = 'elena-lane-tiles'
        poly_add(surfaces, region['id'], material, region['ring'], 'cervantes' if 'cervantes' in region['id'] or 'elena' in region['id'] else 'whole-resort',
                 extra=float(region.get('lift') or 0.025))
    for border in front.get('borders', []):
        pts = border.get('points') or []
        height = float(border.get('height') or 0)
        for a, b in zip(pts, pts[1:]):
            walls.append(WallSeg(border.get('id', 'frontage-border'), tuple(a), tuple(b), height, is_white('#fffdf3')))

    gate = load(root / 'data' / 'middle_pool_south_gate.json')
    lane = load(root / 'data' / 'middle_pool_lane_frontages.json')
    add_lane_and_forecourt(gate, lane, surfaces)

    add_corner_footpath(root, surfaces)

    for filename in WALL_FILES:
        data = load(root / 'data' / filename)
        add_json_walls(data.get('walls', []), walls, filename)
        if filename == 'elena_north.json':
            continue
        # A file-level door on a single wall is an opening, already a wall segment.


def add_json_walls(rows, walls, source):
    for wall in rows:
        if wall.get('retired') or not wall.get('points') or len(wall['points']) < 2:
            continue
        height = float(wall.get('height') or DEFAULT_WALL_M)
        white = is_white(wall.get('colour') or wall.get('color'))
        if wall.get('finish') in ('sandstone', 'brick', 'timber'):
            white = False
        pts = [tuple(p) for p in wall['points']]
        for a, b in zip(pts, pts[1:]):
            walls.append(WallSeg(wall.get('id', source), a, b, height, white))


def add_picasso(data, surfaces, patios, walls, terrain):
    ox, oz = data['frame']['origin']
    tx, tz = data['frame']['toward']
    frame = hypot(tx - ox, tz - oz) or 1
    ux, uz = (tx - ox) / frame, (tz - oz) / frame
    ex, ez = uz, -ux

    def at(s, o):
        return (ox + ux * s + ex * o, oz + uz * s + ez * o)

    wall_h = float(data['wall']['height'])
    verge_h = float(data['wall']['vergeHeight'])
    thickness = float(data['wall']['thickness'])
    for patio in data.get('patios', []):
        kind = patio.get('kind') or ''
        anchor = at((patio['s0'] + patio['s1']) / 2, -0.9)
        base_y = terrain.y(*anchor) + 0.25
        ring = patio.get('ring') or []
        if len(ring) >= 3:
            poly_add(surfaces, patio['id'] + '-lawn', 'turf', ring, 'picasso', absolute=base_y)
        materials = ['turf']
        if kind == 'patio-garden' and patio.get('apronDepth'):
            apron = [at(patio['s0'] + 0.12, patio['oBack']), at(patio['s1'] - 0.12, patio['oBack']),
                     at(patio['s1'] - 0.12, patio['oBack'] + patio['apronDepth']), at(patio['s0'] + 0.12, patio['oBack'] + patio['apronDepth'])]
            poly_add(surfaces, patio['id'] + '-apron', 'terracotta', apron, 'picasso', absolute=base_y + 0.014)
            materials.append('terracotta')
            if patio.get('gate'):
                gs0, gs1 = patio['gate']
                o_front = patio['oBack'] + patio['apronDepth']
                walk = [at(gs0 - 0.06, o_front - 0.05), at(gs1 + 0.06, o_front - 0.05),
                        at(gs1 + 0.06, patio['oFront'] + 0.06), at(gs0 - 0.06, patio['oFront'] + 0.06)]
                poly_add(surfaces, patio['id'] + '-walk', 'terracotta', walk, 'picasso', absolute=base_y + 0.016)
                if patio['oFront'] - o_front > 1.3:
                    mid = (gs0 + gs1) / 2
                    strip = [at(mid - 0.16, o_front + 0.25), at(mid + 0.16, o_front + 0.25),
                             at(mid + 0.16, patio['oFront'] - 0.12), at(mid - 0.16, patio['oFront'] - 0.12)]
                    poly_add(surfaces, patio['id'] + '-walk-strip', 'turf', strip, 'picasso', absolute=base_y + 0.02)
                peb = [at(gs0 - 0.08, patio['oFront'] - 0.04), at(gs1 + 0.08, patio['oFront'] - 0.04),
                       at(gs1 + 0.08, patio['oFront'] + 0.06), at(gs0 - 0.08, patio['oFront'] + 0.06)]
                poly_add(surfaces, patio['id'] + '-threshold', 'pebble', peb, 'picasso', absolute=base_y + 0.018)
                materials.append('pebble')
        elif kind == 'front-border' and patio.get('gate'):
            gs0, gs1 = patio['gate']
            walk = [at(gs0, patio['oBack']), at(gs1, patio['oBack']), at(gs1, patio['oFront'] + 0.06), at(gs0, patio['oFront'] + 0.06)]
            poly_add(surfaces, patio['id'] + '-walk', 'terracotta', walk, 'picasso', absolute=base_y + 0.016)
            materials.append('terracotta')
        is_patio = kind in ('patio', 'patio-garden', 'front-border') or ('patio' in kind and kind != 'verge')
        if is_patio and len(ring) >= 3:
            openings = []
            if patio.get('gate'):
                gs0, gs1 = patio['gate']
                openings.append((*at((gs0 + gs1) / 2, patio['oFront']), abs(gs1 - gs0)))
            patios.append(Patio(patio['id'], [(p[0], p[1]) for p in ring], materials, 'picasso',
                                exception=patio.get('floorException') or patio.get('floorExceptions'),
                                openings=openings))
        height = verge_h if kind == 'verge' else wall_h
        o_wall = patio['oFront'] - thickness / 2
        spans = [(patio['s0'], patio['s1'])]
        if patio.get('gate'):
            spans = subtract_span(spans, patio['gate'][0], patio['gate'][1])
        for a_s, b_s in spans:
            walls.append(WallSeg(patio['id'] + '-wall', at(a_s, o_wall), at(b_s, o_wall), height, True))
        if patio.get('northWall'):
            walls.append(WallSeg(patio['id'] + '-north', at(patio['s0'], patio['oFront']), at(patio['s0'], patio['oBack']), height, True))
        if patio.get('southWall'):
            walls.append(WallSeg(patio['id'] + '-south', at(patio['s1'], patio['oFront']), at(patio['s1'], patio['oBack']), height, True))


def subtract_span(spans, cut0, cut1):
    out = []
    for a, b in spans:
        if cut1 <= a or cut0 >= b:
            out.append((a, b))
        else:
            if cut0 - a > 0.18:
                out.append((a, cut0))
            if b - cut1 > 0.18:
                out.append((cut1, b))
    return out


def add_eva_west(root, surfaces, patios, walls):
    data = load(root / 'data' / 'eva_west_frontages.json')
    eva = load(root / 'data' / 'eva_lane.json')
    run = next(r for r in eva['runs'] if r['id'] == 'eva-lane-west')
    axis = Axis(run['axis'])
    lift = float(data['datumOffset'])
    for patio in data.get('patios', []):
        ring = axis.rect(patio['s'][0], patio['s'][1], patio['c'][0], patio['c'][1])
        poly_add(surfaces, patio['id'], 'terracotta-paving', ring, 'eva', extra=lift)
        patios.append(Patio(patio['id'], ring, ['terracotta-paving'], 'eva',
                            exception=patio.get('floorException') or patio.get('floorExceptions')))
    for wall in data.get('walls', []):
        a = axis.at(wall['from'][0], wall['from'][1])
        b = axis.at(wall['to'][0], wall['to'][1])
        height = float(wall.get('height') or DEFAULT_WALL_M)
        door = wall.get('door')
        if not door:
            walls.append(WallSeg(wall['id'], a, b, height, True))
            continue
        dx, dz = b[0] - a[0], b[1] - a[1]
        length = hypot(dx, dz) or 1
        ux, uz = dx / length, dz / length
        d0 = max(0.0, door['at'] - door['width'] / 2)
        d1 = min(length, door['at'] + door['width'] / 2)
        p0 = (a[0] + ux * d0, a[1] + uz * d0)
        p1 = (a[0] + ux * d1, a[1] + uz * d1)
        mid = (a[0] + ux * door['at'], a[1] + uz * door['at'])
        walls.append(WallSeg(wall['id'], a, p0, height, True))
        walls.append(WallSeg(wall['id'], p1, b, height, True))
        for patio in patios:
            if patio.area == 'eva':
                patio.openings.append((mid[0], mid[1], float(door['width'])))


def add_terraces(root, surfaces, patios, walls, terrain, area_of):
    path = root / 'data' / 'raised_terraces.json'
    if not path.exists():
        return
    raw = load(path)
    rows = raw if isinstance(raw, list) else raw.get('terraces') or raw.get('items') or []
    # The file is a list under a wrapper. Accept either.
    if isinstance(raw, dict) and not rows:
        rows = [v for v in raw.values() if isinstance(v, dict) and v.get('outline')]
    for terrace in rows:
        if not isinstance(terrace, dict) or not terrace.get('outline'):
            continue
        base = terrace.get('base') or terrace['outline'][0]
        y = terrain.y(base[0], base[1]) + float(terrace.get('rise') or 0) + 0.06
        material = terrace.get('floor') or 'terrace'
        area = area_of(terrace.get('area') or 'whole-resort')
        poly_add(surfaces, terrace['id'] + '-floor', material, terrace['outline'], area, absolute=y)
        if not is_patio_feature(terrace['id'], terrace.get('name', '')):
            continue
        face = terrace.get('face') or {}
        rise = float(terrace.get('rise') or 0)
        coping = (face.get('coping') or {}).get('height') or 0
        height = height_above_floor(face.get('height') or rise, rise, coping)
        white = face.get('finish') != 'sandstone'
        ring = [(p[0], p[1]) for p in terrace['outline']]
        edges = terrace.get('edges') or []
        openings = []
        for opening in terrace.get('openings') or []:
            index = opening.get('edge')
            if index is None or index >= len(ring):
                continue
            a, b = ring[index], ring[(index + 1) % len(ring)]
            length = hypot(b[0] - a[0], b[1] - a[1]) or 1
            dist = float(opening.get('at') or 0)
            t = max(0.0, min(1.0, dist / length))
            openings.append((a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, float(opening.get('width') or 0.9)))
        for i, (a, b) in enumerate(zip(ring, ring[1:] + ring[:1])):
            kind = edges[i].get('kind') if i < len(edges) else 'face'
            if kind != 'face':
                continue
            walls.append(WallSeg(terrace['id'] + '-face', a, b, height, white and is_white('#fbf8f0')))
        patios.append(Patio(terrace['id'], ring, [material], area,
                            exception=terrace.get('floorException') or terrace.get('floorExceptions'),
                            openings=openings))


def add_lane_and_forecourt(gate, lane, surfaces):
    sections = lane['paving']['sections']
    left, right = [], []
    for a, l, r in sections:
        left.append(lane_at(gate, a, l))
        right.append(lane_at(gate, a, r))
    ring = left + right[::-1]
    poly_add(surfaces, lane['paving']['id'], 'plain-four-column-exterior', ring, 'middle-pool', extra=0.086)
    fore = gate['forecourt']
    a0, a1 = fore['along']
    c0, c1 = fore['across']
    rect = [lane_at(gate, a0, c0), lane_at(gate, a1, c0), lane_at(gate, a1, c1), lane_at(gate, a0, c1)]
    # Group at y=0.06 plus a slab whose top is 0.02 above the group origin.
    poly_add(surfaces, fore['id'], 'crazy-paving', rect, 'middle-pool', absolute=0.08)


def lane_at(gate, along, across):
    f = gate['forward']
    c = gate['center']
    return (c[0] + f[0] * along - f[1] * across, c[1] + f[1] * along + f[0] * across)


def add_corner_footpath(root, surfaces):
    data = load(root / 'data' / 'eva_west_frontages.json')['cornerFootpath']
    centre = data['arc']['centre']
    radius = data['arc']['radius']
    start = data['arc']['startPoint']
    end = data['arc']['endPoint']
    a0 = math.atan2(start[1] - centre[1], start[0] - centre[0])
    a1 = math.atan2(end[1] - centre[1], end[0] - centre[0])
    da = a1 - a0
    if da > math.pi:
        da -= 2 * math.pi
    if da < -math.pi:
        da += 2 * math.pi
    arc_len = radius * abs(da)
    straight = hypot(data['straightEnd'][0] - end[0], data['straightEnd'][1] - end[1])
    total = arc_len + straight or 1
    stations = []
    for i in range(25):
        f = i / 24
        ang = a0 + da * f
        ox, oz = math.cos(ang), math.sin(ang)
        stations.append((centre[0] + radius * ox, centre[1] + radius * oz, -ox, -oz, arc_len * f / total))
    for i in range(1, 13):
        f = i / 12
        t = (arc_len + straight * f) / total
        stations.append((
            end[0] + (data['straightEnd'][0] - end[0]) * f,
            end[1] + (data['straightEnd'][1] - end[1]) * f,
            data['toward'][0], data['toward'][1], t,
        ))
    hw = data['halfWidth']
    margin = data['marginWidth']

    def elev(t):
        return data['startOffset'] + (data['endOffset'] - data['startOffset']) * t

    def band(inner, outer):
        left = [(s[0] + s[2] * inner, s[1] + s[3] * inner) for s in stations]
        right = [(s[0] + s[2] * outer, s[1] + s[3] * outer) for s in stations]
        return left + right[::-1]

    # Height follows the centreline fraction. Sampled pairs use the nearest station.
    extras = [elev(s[4]) for s in stations]

    def extra_at(offset):
        def extra(x, z, _offset=offset):
            best_i, best_d = 0, 1e9
            for i, s in enumerate(stations):
                d = hypot(x - s[0], z - s[1])
                if d < best_d:
                    best_i, best_d = i, d
            return extras[best_i] + _offset
        return extra

    poly_add(surfaces, data['id'] + '-paving', 'terracotta-paving', band(-hw + margin, hw - margin), 'eva', extra=extra_at(0))
    poly_add(surfaces, data['id'] + '-margin-west', 'exposed-aggregate', band(-hw, -hw + margin), 'eva', extra=extra_at(-0.005))
    poly_add(surfaces, data['id'] + '-margin-east', 'exposed-aggregate', band(hw - margin, hw), 'eva', extra=extra_at(-0.005))


def severities(rows):
    return sorted(rows, key=lambda c: (-c['areaM2'], -c['penetrationM'], -c['gapM'], c['id']))


def baseline_document(rows):
    return {
        'about': 'Allowlist of ground-surface conflicts already in the model. '
                 'The check fails on a new id or on growth. A row that the model no longer reports passes. '
                 'Do not add a row to get a pull request through; fix the conflict or record a real photo exception. '
                 'Thresholds live in scripts/ground_surfaces.py and are repeated here so a quiet edit is visible.',
        'tolerances': {
            'minAreaM2': AREA_M2,
            'minPenetrationM': PEN_M,
            'verticalGapM': VERT_M,
            'areaGrowthM2': AREA_GROWTH_M2,
            'penetrationGrowthM': PEN_GROWTH_M,
            'gapGrowthM': GAP_GROWTH_M,
            'minWallHeightM': MIN_WALL_M,
            'defaultWallHeightM': DEFAULT_WALL_M,
            'coverM': COVER_M,
            'gapRunM': GAP_RUN_M,
        },
        'tunnelFloor': {
            'module': 'src/silvia-paving.ts',
            'function': 'silviaPavingMaterial',
            'spec': 'data/silvia_tunnel.json#paving',
            'layout': 'offset-square-and-insert',
        },
        'conflicts': severities(rows),
    }


def write_baseline(rows, path=BASELINE):
    path.write_text(json.dumps(baseline_document(rows), indent=2, ensure_ascii=False) + '\n')


def position_of(row):
    at = [round(row['at'][0], 2), round(row['at'][1], 2)]
    if row['kind'] == 'patio-material':
        basis = 'patio centre, the mean of the outline, not a photo survey'
        limits = 'Not the location of one material patch, and not a surveyed subject position.'
    elif row['kind'] == 'patio-enclosure':
        basis = 'a point on the longest unwalled run, not a photo survey'
        limits = 'A perimeter sample on that run, every 0.25 m. Not a surveyed subject position.'
    elif row['kind'] == 'patio-wall-colour':
        basis = 'the midpoint of the non-white wall, not a photo survey'
        limits = 'The wall segment itself. Not a surveyed subject position.'
    else:
        basis = 'model footprint, not a photo survey'
        limits = 'About the 0.25 m sample grid, or a point on the road centreline. Not a surveyed subject position.'
    return {'at': at, 'uncertaintyM': 0.25, 'basis': basis, 'limits': limits}


def discrepancy_for(row):
    kind = 'completeness' if row['kind'] in ('patio-enclosure', 'patio-wall-colour') else 'appearance'
    bits = [row['detail'], f'at ({row["at"][0]:.1f}, {row["at"][1]:.1f})']
    if row['features']:
        bits.append('features ' + ', '.join(row['features']))
    if row['materials']:
        bits.append('materials ' + ', '.join(row['materials']))
    if row['areaM2']:
        bits.append(f'overlap {row["areaM2"]} m²')
    if row['penetrationM']:
        bits.append(f'penetration {row["penetrationM"]} m')
    if row['kind'] in ('overlap', 'duplicate'):
        bits.append(f'vertical gap {row["verticalGapM"]} m')
    if row['gapM']:
        bits.append(f'open run {row["gapM"]} m')
    return {
        'id': row['id'],
        'area': row['area'] if row['area'] else 'whole-resort',
        'kind': kind,
        'description': '. '.join(bits) + '.',
        'sources': ['map:ground'],
        # features stays empty. model_loop prefixes every entry with model:, and
        # these ids (road:picasso:margin, a ground-plan file key) are not model
        # nodes. An open completeness item would also mark those features disputed.
        # groundFeatures keeps the pair for the loop without a dangling edge.
        'features': [],
        'groundFeatures': row['features'],
        'at': [round(row['at'][0], 2), round(row['at'][1], 2)],
        'position': position_of(row),
        'task': 'ground-surface-conflicts',
        'status': 'open',
        'requests': [],
        'measure': {
            'areaM2': row['areaM2'],
            'penetrationM': row['penetrationM'],
            'verticalGapM': row['verticalGapM'],
            'gapM': row['gapM'],
        },
    }


def queue_task(photos):
    return {
        'id': 'ground-surface-conflicts',
        'area': 'whole-resort',
        'priority': 2,
        'kind': 'structure',
        'title': 'One ground surface per patch, tunnel patio floors, and white patio walls',
        'photos': photos,
        'standing': True,
        'build': 'Fix the single worst open discrepancy whose id starts with ground-. '
                 'Rank a fresh `python3 scripts/ground_surfaces.py --json` by overlap area, then penetration, then open run. '
                 'data/discrepancies.json only says which ids are still open; do not rank the stored measure if a fresh run disagrees. '
                 'One conflict per pull request. Give each patch one surface and meet the neighbour on a clean edge, kerb or step. '
                 'Switch a patio floor to the tunnel paving (silviaPavingMaterial in src/silvia-paving.ts) unless a floorException '
                 'with catalogue photo evidence and a note is recorded on that patio. Close an open patio side with a white wall: '
                 'the photographed height where it is measured, otherwise an inferred 1.5 m wall marked inferred. '
                 'Leave a gap only where a photo shows an opening or a gate. '
                 'A white wall already at least 0.5 m high counts; do not raise a photographed low wall to 1.5 m.',
        'avoid': 'Do not add conflicts to data/ground_surface_baseline.json to pass the check. '
                 'Do not edit data/terrain.json by hand. Do not build or tune Walk. '
                 'Do not delete a discrepancy; close it only with the loop review packet after the check no longer reports that id.',
        'accept': [
            'python3 scripts/test_ground_surfaces.py',
            'The fixed conflict id is absent from a fresh run, and no new conflict id appears',
            'Inspect, Layout, with Show details: the patch has one surface or the patio is walled',
        ],
        'features': [],
        'dependsOn': ['ground-plan-framework'],
        'status': 'open',
        'notes': 'Standing task. Each pull request fixes one open ground-* discrepancy and leaves this task open until a fresh run reports none. '
                 'The photos on this task show the tunnel floor. Check the conflict you pick from that area\'s own cameras.',
    }


def insert_json_items(path, key_hint, items):
    """Append objects to the last array of a JSON file without reformatting what is already there."""
    if not items:
        return
    text = path.read_text()
    suffix = '\n  ]\n}\n'
    if not text.endswith(suffix):
        suffix = '\n  ]\n}'
        if not text.endswith(suffix):
            raise RuntimeError(f'{path} does not end with a JSON array')
        text += '\n'
        suffix = '\n  ]\n}\n'
    block = ',\n'.join(indent_json(item) for item in items)
    path.write_text(text[:text.rfind(suffix)] + ',\n' + block + suffix)


def indent_json(item):
    raw = json.dumps(item, indent=2, ensure_ascii=False)
    return '\n'.join(('    ' + line) if line else line for line in raw.splitlines())


def reopen_returned(rows, root=ROOT):
    """A closed or fixed conflict that the fresh run reports again goes back to open.

    One record per id. The previous review moves into reviewHistory. Sources,
    model features, area, kind and evidence requests stay, because the placement
    gate rejects a discrepancy that drops them. returned stays set so the
    baseline no longer excuses the conflict.
    """
    path = root / 'data' / 'discrepancies.json'
    if not path.exists():
        return []
    data = load(path)
    fresh = {row['id']: discrepancy_for(row) for row in rows}
    reopened = []
    for item in data.get('discrepancies', []):
        if item.get('status') not in ('fixed', 'closed'):
            continue
        nxt = fresh.get(item.get('id'))
        if nxt is None:
            continue
        history = list(item.get('reviewHistory') or [])
        if item.get('review'):
            history.append(item.pop('review'))
        if history:
            item['reviewHistory'] = history
        sources = list(item.get('sources') or [])
        for source in nxt['sources']:
            if source not in sources:
                sources.append(source)
        item['sources'] = sources
        item['status'] = 'open'
        item['returned'] = True
        item['description'] = nxt['description']
        item['at'] = nxt['at']
        item['position'] = nxt['position']
        item['measure'] = nxt['measure']
        item['groundFeatures'] = nxt['groundFeatures']
        reopened.append(item['id'])
    if reopened:
        path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + '\n')
    return reopened


def sync_queue(rows, root=ROOT):
    photos = []
    for name in ('IMG_2206.jpg', 'IMG_2204.jpg', 'IMG_2190.jpg'):
        if (root / 'public' / 'photos-ref' / name).is_file():
            photos.append(name)
    if len(photos) < 1:
        raise RuntimeError('ground-surface task needs a catalogue photo')
    disc_path = root / 'data' / 'discrepancies.json'
    queue_path = root / 'data' / 'build_queue.json'
    reopened = reopen_returned(rows, root)
    if reopened:
        print('reopened ' + ', '.join(reopened))
    existing = {item['id'] for item in load(disc_path)['discrepancies']}
    fresh = [discrepancy_for(row) for row in severities(rows) if row['id'] not in existing]
    for item in fresh:
        if item['area'] not in known_areas(root):
            item['area'] = 'whole-resort'
    insert_json_items(disc_path, 'discrepancies', fresh)
    tasks = load(queue_path)['tasks']
    if not any(t['id'] == 'ground-surface-conflicts' for t in tasks):
        insert_json_items(queue_path, 'tasks', [queue_task(photos)])
    return len(fresh)


def summarise(rows):
    kinds = {}
    for row in rows:
        kinds[row['kind']] = kinds.get(row['kind'], 0) + 1
    lines = [f'{len(rows)} ground-surface conflicts ' + ', '.join(f'{k} {v}' for k, v in sorted(kinds.items()))]
    for row in severities(rows)[:8]:
        lines.append(
            f"  {row['id']} {row['kind']} {row['area']} at {row['at']} "
            f"area {row['areaM2']} m² pen {row['penetrationM']} m vertical {row['verticalGapM']} m open {row['gapM']} m "
            f"{row['features']} {row['materials']}"
        )
    return '\n'.join(lines)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='fail if a conflict is new or has grown')
    parser.add_argument('--write-baseline', action='store_true', help='rewrite the allowlist; do not use this to pass a pull request')
    parser.add_argument('--sync-queue', action='store_true', help='add missing conflicts to the loop queue')
    parser.add_argument('--json', action='store_true')
    args = parser.parse_args(argv)
    surfaces, patios, walls, buildings, terrain = collect_resort()
    rows = find_conflicts(surfaces, patios, walls, buildings, terrain, photo_set())
    if args.write_baseline:
        write_baseline(rows)
    if args.sync_queue:
        added = sync_queue(rows)
        print(f'queued {added} new discrepancies')
    if args.json:
        print(json.dumps(rows, indent=2))
    else:
        print(summarise(rows))
        print(f'{len(surfaces)} surfaces, {len(patios)} patios, {len(walls)} wall segments, {len(buildings)} standing buildings')
    if args.check:
        if not BASELINE.exists():
            print('missing data/ground_surface_baseline.json', file=sys.stderr)
            return 1
        fresh, grown = compare(rows, load(BASELINE), retired_ids())
        for row in fresh:
            print(f'new {row["id"]} {row["detail"]}', file=sys.stderr)
        for row in grown:
            print(f'grew {row["id"]}', file=sys.stderr)
        return 1 if fresh or grown else 0
    return 0


if __name__ == '__main__':
    sys.exit(main())
