#!/usr/bin/env python3
"""Picasso car park outline east edge follows the long wall; the service road stays outside.

  python3 scripts/check_picasso_car_park_ring.py

The original finding picasso-car-park-ring-over-road had mainParkingRing running over
Calle Pintor Picasso and the hotel garden. The east edge now sits on the long wall's
inner face (data/picasso_car_park.json). This check keeps that relationship: the ring,
the mapped skeleton and the drawn wall stay together, bay stripes stay inside the
outline, and the road centreline remains outside the car park.
"""
import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
load = lambda p: json.loads((ROOT / p).read_text())

layout = load('data/street_layout.json')
park = load('data/picasso_car_park.json')
skeleton = load('public/map/skeleton.json')
ring = layout['mainParkingRing']
wall = park['wall']['points']
thickness = park['wall']['thickness']
picasso = next(s for s in layout['streets'] if s['id'] == 'picasso')

assert len(ring) >= 4, 'mainParkingRing is too short'
assert wall == [[-91.4, -67.8], [-35.7, 23.9]], 'long wall aerial line moved; remeasure the ring against it'
assert 0.2 <= thickness <= 0.3, 'unexpected long-wall thickness'


def dist_point_to_seg(p, a, b):
    dx, dz = b[0] - a[0], b[1] - a[1]
    n = dx * dx + dz * dz
    t = 0 if not n else max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / n))
    return math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dz))


def signed_offset(p, a, b):
    """Positive is left of a->b. For the wall that is the car-park (west) side."""
    dx, dz = b[0] - a[0], b[1] - a[1]
    length = math.hypot(dx, dz) or 1
    return (p[0] - a[0]) * (-dz / length) + (p[1] - a[1]) * (dx / length)


def along(a, b, step=0.5):
    length = math.dist(a, b)
    n = max(1, math.ceil(length / step))
    for i in range(n + 1):
        t = i / n
        yield (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)


def point_in_ring(x, z, poly):
    hit = False
    for a, b in zip(poly, poly[1:] + poly[:1]):
        if (a[1] > z) != (b[1] > z) and x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1] + 1e-12) + a[0]:
            hit = not hit
    return hit


# East edge is the long side from the north-east corner to the wall's south end.
east = [ring[1], ring[2]]
inner = thickness / 2
offsets = []
for p in along(*east, 0.5):
    off = signed_offset(p, wall[0], wall[1])
    dist = dist_point_to_seg(p, wall[0], wall[1])
    offsets.append(off)
    assert 0.05 <= off <= 0.35, f'east edge at {p} is {off:.3f} m from the wall centre; expected the inner face (~{inner:.3f} m)'
    assert dist <= 0.35, f'east edge at {p} is {dist:.3f} m from the wall line'
    road = min(dist_point_to_seg(p, a, b) for a, b in zip(picasso['points'], picasso['points'][1:]))
    # Road half-width is 3 m; keep the asphalt outside the car-park outline.
    assert road >= picasso['width'] / 2 - 0.05, f'east edge at {p} is only {road:.2f} m from the Picasso centreline'

assert max(offsets) - min(offsets) < 0.05, 'east edge is not parallel to the long wall'

# South-east corner stays at the wall end, not out on the road or hotel garden.
assert math.dist(ring[2], wall[1]) <= 0.3, 'south-east corner left the wall end'

# Mapped car-park ring must match the street layout the 3D fill uses.
mapped = next(a['ring'] for a in skeleton['areas'] if a.get('kind') == 'car_park' and a.get('name') == 'Picasso car park')
assert mapped == ring, 'skeleton Picasso car park ring drifted from street_layout.json mainParkingRing'
assert skeleton['boundaryReference']['mainParking']['ring'] == ring, 'mainParking fill ring drifted from street_layout.json'

# Bay stripes (5 m from each row towards the nose) stay inside the outline and west of the wall.
noses = {'east': (1, 0), 'west': (-1, 0), 'north': (0, -1), 'south': (0, 1)}
for i, row in enumerate(skeleton['parkingRows']):
    a, b = row['points']
    length = math.hypot(b[0] - a[0], b[1] - a[1])
    if length < 1e-6:
        continue
    ux, uz = (b[0] - a[0]) / length, (b[1] - a[1]) / length
    hx, hz = noses[row['nose']]
    nx, nz = uz, -ux
    if nx * hx + nz * hz < 0:
        nx, nz = -nx, -nz
    at = 0.0
    while at <= length + 0.01:
        end = (a[0] + ux * at + nx * 5, a[1] + uz * at + nz * 5)
        assert point_in_ring(end[0], end[1], ring), f'parking row {i} stripe end {end} spills outside mainParkingRing'
        assert signed_offset(end, wall[0], wall[1]) >= inner - 0.05, f'parking row {i} stripe end {end} crosses the long wall'
        at += 2.5

print(
    f'Picasso car park east edge: {len(offsets)} stations on the wall inner face '
    f'(offset {min(offsets):.3f}..{max(offsets):.3f} m), road outside, bay stripes inside PASS'
)
