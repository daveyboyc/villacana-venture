#!/usr/bin/env python3
"""Audit candidate missing walls across Villacana.

Scans every mapped Calle and courtyard for:
  1. Untraced zero-storey registry enclosures (excluding edges flush with solid
     houses or already covered by explicit wall/kerb traces).
  2. Open lane setbacks (stretches where a solid house sits 1.5–12 m back from
     a mapped street edge with no traced wall, lawn, planter, patio, or
     enclosure between them).
  3. Recorded wall/patio/enclosure gaps from data/confidence.json.

Cross-references each candidate against solved cameras (data/photo_poses.json),
photo coverage (data/photo_coverage.json), pinned reference photos
(public/reference-index.json), and open photo requests (data/photo_requests.json),
then outputs a prioritized checklist grouped by area.

Read-only audit tool: does not modify any geometry, map, or confidence files.
"""

from __future__ import annotations

import argparse
import json
import math
import statistics
from collections import defaultdict
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]

# Source prefixes in public/confidence.json that represent explicitly authored
# frontages, walls, lawns, planters, hedges, patios, fences, or terraces.
# Generic ground-plan surfaces, street paving, shorelines, and backdrops are
# intentionally excluded so they do not mask missing walls.
FRONTAGE_SOURCE_PREFIXES = {
    'barraka_facade.json',
    'barraka_frontage.json',
    'cervantes_east_hedge.json',
    'cervantes_east_south_patios.json',
    'cervantes_garden_door.json',
    'cervantes_lane_edges.json',
    'cervantes_north_patios.json',
    'cervantes_patio_walls.json',
    'coastal_gate.json',
    'dali_cervantes_threshold.json',
    'dali_coastal_patios.json',
    'elena_east_patios.json',
    'elena_gated_entry.json',
    'elena_north.json',
    'elena_south_beds.json',
    'elena_walkway.json',
    'entrance_planters.json',
    'eva_lane.json',
    'eva_walled_lawn.json',
    'eva_west_frontages.json',
    'frontage_divisions.json',
    'jorge_lane.json',
    'juan_gris_pergolas.json',
    'juan_gris_west_patios.json',
    'junction_lawns.json',
    'lane_walls.json',
    'loira_boundary.json',
    'main_pool_lawn.json',
    'middle_pool_lane_frontages.json',
    'middle_pool_north.json',
    'middle_pool_south_gate.json',
    'middle_pool_sw_gateway.json',
    'north_pool_frontages.json',
    'paseo_wall.json',
    'picasso_formal_garden.json',
    'picasso_front_patios.json',
    'picasso_lawn_wall.json',
    'picasso_service_frontage.json',
    'picasso_west_lawn.json',
    'plain_fronts.json',
    'raised_terraces.json',
    'seafront_fence.json',
}

FRONTAGE_KEYWORDS = (
    'wall', 'patio', 'planter', 'lawn', 'hedge', 'gate', 'fence',
    'terrace', 'frontage', 'kerb', 'curb', 'partition', 'enclosure',
)

GAP_KEYWORDS = (
    'wall', 'patio', 'partition', 'enclosure', 'frontage', 'fence', 'gate', 'hedge',
)

READINESS_ORDER = {
    'ready_to_measure': 0,
    'ready_for_estimate': 1,
    'needs_photos': 2,
}

READINESS_LABELS = {
    'ready_to_measure': 'Ready to trace/measure (solved camera)',
    'ready_for_estimate': 'Ready for aerial + photo estimate',
    'needs_photos': 'Needs ground photos / aerial-only',
}


def load_json(root: Path, rel_path: str) -> Any:
    return json.loads((root / rel_path).read_text())


# ---------------------------------------------------------------------------
# 2D geometry helpers in map coordinates ([x, z], +x east, +z south)
# ---------------------------------------------------------------------------

def dist2d(a: list[float] | tuple[float, float], b: list[float] | tuple[float, float]) -> float:
    return math.hypot(a[0] - b[0], a[1] - b[1])


def point_to_segment_dist(
    p: tuple[float, float], a: tuple[float, float], b: tuple[float, float]
) -> float:
    dx = b[0] - a[0]
    dz = b[1] - a[1]
    l2 = dx * dx + dz * dz
    if l2 <= 1e-12:
        return math.hypot(p[0] - a[0], p[1] - a[1])
    t = max(0.0, min(1.0, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / l2))
    proj_x = a[0] + t * dx
    proj_z = a[1] + t * dz
    return math.hypot(p[0] - proj_x, p[1] - proj_z)


def point_in_ring(p: tuple[float, float], ring: list[list[float]]) -> bool:
    """Ray-casting point-in-polygon test for a 2D ring."""
    if len(ring) < 3:
        return False
    x, z = p
    inside = False
    n = len(ring)
    j = n - 1
    for i in range(n):
        xi, zi = ring[i][0], ring[i][1]
        xj, zj = ring[j][0], ring[j][1]
        if ((zi > z) != (zj > z)) and (x < (xj - xi) * (z - zi) / ((zj - zi) or 1e-12) + xi):
            inside = not inside
        j = i
    return inside


def ring_edges(ring: list[list[float]]) -> list[tuple[tuple[float, float], tuple[float, float]]]:
    edges = []
    n = len(ring)
    for i in range(n):
        a = (float(ring[i][0]), float(ring[i][1]))
        b = (float(ring[(i + 1) % n][0]), float(ring[(i + 1) % n][1]))
        if math.hypot(b[0] - a[0], b[1] - a[1]) > 1e-4:
            edges.append((a, b))
    return edges


def polyline_edges(points: list[list[float]]) -> list[tuple[tuple[float, float], tuple[float, float]]]:
    edges = []
    for i in range(len(points) - 1):
        a = (float(points[i][0]), float(points[i][1]))
        b = (float(points[i + 1][0]), float(points[i + 1][1]))
        if math.hypot(b[0] - a[0], b[1] - a[1]) > 1e-4:
            edges.append((a, b))
    return edges


def ring_bbox(ring: list[list[float]]) -> tuple[float, float, float, float]:
    xs = [p[0] for p in ring]
    zs = [p[1] for p in ring]
    return min(xs), min(zs), max(xs), max(zs)


def point_to_ring_dist(p: tuple[float, float], ring: list[list[float]]) -> float:
    if point_in_ring(p, ring):
        return 0.0
    best = float('inf')
    for a, b in ring_edges(ring):
        d = point_to_segment_dist(p, a, b)
        if d < best:
            best = d
    return best


def ray_segment_intersection(
    origin: tuple[float, float],
    direction: tuple[float, float],
    a: tuple[float, float],
    b: tuple[float, float],
) -> float | None:
    """Return ray parameter t >= 0 where origin + t*direction hits segment [a, b]."""
    rx, rz = direction
    sx, sz = b[0] - a[0], b[1] - a[1]
    denom = rx * sz - rz * sx
    if abs(denom) <= 1e-12:
        return None
    qpx, qpz = a[0] - origin[0], a[1] - origin[1]
    t = (qpx * sz - qpz * sx) / denom
    u = (qpx * rz - qpz * rx) / denom
    if t >= 0.0 and 0.0 <= u <= 1.0:
        return t
    return None


def segments_intersect(
    a1: tuple[float, float],
    a2: tuple[float, float],
    b1: tuple[float, float],
    b2: tuple[float, float],
) -> bool:
    def orient(p: tuple[float, float], q: tuple[float, float], r: tuple[float, float]) -> float:
        return (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])

    o1 = orient(a1, a2, b1)
    o2 = orient(a1, a2, b2)
    o3 = orient(b1, b2, a1)
    o4 = orient(b1, b2, a2)
    if (o1 > 0) != (o2 > 0) and (o3 > 0) != (o4 > 0):
        return True
    return False


def segment_to_segment_dist(
    a1: tuple[float, float],
    a2: tuple[float, float],
    b1: tuple[float, float],
    b2: tuple[float, float],
) -> float:
    if segments_intersect(a1, a2, b1, b2):
        return 0.0
    return min(
        point_to_segment_dist(a1, b1, b2),
        point_to_segment_dist(a2, b1, b2),
        point_to_segment_dist(b1, a1, a2),
        point_to_segment_dist(b2, a1, a2),
    )


def polygon_centroid(ring: list[list[float]]) -> tuple[float, float]:
    if not ring:
        return (0.0, 0.0)
    # Remove duplicate closing point if present.
    pts = ring[:-1] if len(ring) > 1 and ring[0] == ring[-1] else ring
    if not pts:
        pts = ring
    return (
        sum(p[0] for p in pts) / len(pts),
        sum(p[1] for p in pts) / len(pts),
    )


def compass_label(nx: float, nz: float) -> str:
    """Convert outward normal (+x east, +z south) to an 8-point compass label."""
    # angle 0 = east (+x), 90 = south (+z), -90 = north (-z)
    angle = math.degrees(math.atan2(nz, nx)) % 360.0
    dirs = ['E', 'SE', 'S', 'SW', 'W', 'NW', 'N', 'NE']
    idx = int((angle + 22.5) // 45.0) % 8
    return dirs[idx]


def sample_polyline(
    points: list[list[float]], step_m: float = 2.0
) -> list[dict[str, Any]]:
    """Sample stations along a polyline at regular intervals with unit tangent."""
    samples: list[dict[str, Any]] = []
    if len(points) < 2:
        return samples
    cum = 0.0
    next_s = 0.5 * step_m
    for i in range(len(points) - 1):
        ax, az = float(points[i][0]), float(points[i][1])
        bx, bz = float(points[i + 1][0]), float(points[i + 1][1])
        seg_len = math.hypot(bx - ax, bz - az)
        if seg_len <= 1e-4:
            continue
        tx, tz = (bx - ax) / seg_len, (bz - az) / seg_len
        seg_end = cum + seg_len
        while next_s <= seg_end:
            frac = (next_s - cum) / seg_len
            samples.append({
                's': round(next_s, 2),
                'pt': (ax + frac * (bx - ax), az + frac * (bz - az)),
                'tangent': (tx, tz),
            })
            next_s += step_m
        cum = seg_end
    return samples


# ---------------------------------------------------------------------------
# Feature indexing & spatial matching
# ---------------------------------------------------------------------------

class IndexedShape:
    __slots__ = ('id', 'name', 'kind', 'edges', 'ring', 'bbox')

    def __init__(
        self,
        fid: str,
        name: str,
        kind: str,
        edges: list[tuple[tuple[float, float], tuple[float, float]]],
        ring: list[list[float]] | None = None,
    ) -> None:
        self.id = fid
        self.name = name
        self.kind = kind
        self.edges = edges
        self.ring = ring
        xs = [p[0] for e in edges for p in e]
        zs = [p[1] for e in edges for p in e]
        self.bbox = (min(xs), min(zs), max(xs), max(zs)) if xs else (0.0, 0.0, 0.0, 0.0)

    def near_bbox(self, x0: float, z0: float, x1: float, z1: float, pad: float) -> bool:
        bx0, bz0, bx1, bz1 = self.bbox
        return not (bx1 + pad < x0 or bx0 - pad > x1 or bz1 + pad < z0 or bz0 - pad > z1)

    def dist_to_point(self, p: tuple[float, float]) -> float:
        if self.ring and point_in_ring(p, self.ring):
            return 0.0
        best = float('inf')
        for a, b in self.edges:
            d = point_to_segment_dist(p, a, b)
            if d < best:
                best = d
        return best

    def hits_segment(
        self, a: tuple[float, float], b: tuple[float, float], tol: float
    ) -> bool:
        x0, x1 = min(a[0], b[0]), max(a[0], b[0])
        z0, z1 = min(a[1], b[1]), max(a[1], b[1])
        if not self.near_bbox(x0, z0, x1, z1, tol):
            return False
        if self.ring and (point_in_ring(a, self.ring) or point_in_ring(b, self.ring)):
            return True
        for e0, e1 in self.edges:
            if segment_to_segment_dist(a, b, e0, e1) <= tol:
                return True
        return False


def is_frontage_feature(feat: dict[str, Any]) -> bool:
    if feat.get('kind') != 'reference feature':
        return False
    fid = feat.get('id', '')
    prefix = fid.split(':')[0] if ':' in fid else ''
    if prefix in FRONTAGE_SOURCE_PREFIXES:
        return True
    if prefix.startswith('ground_plan_') or prefix in {
        'backdrop.json', 'beach_verge.json', 'seaward_paving.json',
        'shoreline_trace.json', 'dali_street.json', 'elena_lane_paving.json',
        'picasso_service_road.json', 'picasso_beach_lane.json', 'pool_decks.json',
    }:
        return False
    text = f"{fid} {feat.get('name', '')}".lower()
    return any(k in text for k in FRONTAGE_KEYWORDS)


def classify_readiness(
    grade: str | None,
    solved_cameras: list[str],
    pin_count: int,
) -> str:
    if grade in {'measured', 'fixed', 'located'} or len(solved_cameras) > 0:
        return 'ready_to_measure'
    if grade == 'seen' or pin_count > 0:
        return 'ready_for_estimate'
    return 'needs_photos'


# ---------------------------------------------------------------------------
# Core audit logic
# ---------------------------------------------------------------------------

def run_audit(
    root: Path = ROOT,
    *,
    step_m: float = 2.0,
    min_setback_m: float = 1.5,
    max_setback_m: float = 12.0,
    min_run_m: float = 3.0,
    solved_radius_m: float = 35.0,
    pin_radius_m: float = 25.0,
    request_radius_m: float = 25.0,
    include_covered: bool = False,
) -> dict[str, Any]:
    skeleton = load_json(root, 'public/map/skeleton.json')
    patio_walls = load_json(root, 'public/patio-walls.json')
    confidence = load_json(root, 'public/confidence.json')
    photo_coverage = load_json(root, 'data/photo_coverage.json')
    photo_poses = load_json(root, 'data/photo_poses.json')
    photo_requests = load_json(root, 'data/photo_requests.json')
    areas_data = load_json(root, 'data/areas.json')
    ref_index = load_json(root, 'public/reference-index.json')

    area_names = {a['id']: a['name'] for a in areas_data['areas']}
    area_order = {a['id']: i for i, a in enumerate(areas_data['areas'])}
    street_to_areas: dict[str, list[str]] = defaultdict(list)
    for a in areas_data['areas']:
        match = a.get('match')
        if isinstance(match, dict):
            for sid in match.get('streets', []):
                street_to_areas[sid].append(a['id'])

    conf_by_id = {f['id']: f for f in confidence['features']}
    cov_by_id = {f['id']: f for f in photo_coverage['features']}

    # Solved camera positions: list of (photo_id, (x, z))
    solved_cams: list[tuple[str, tuple[float, float]]] = []
    for pid, entry in photo_poses.get('photos', {}).items():
        solved = entry.get('solved')
        if solved and solved.get('pose'):
            pose = solved['pose']
            solved_cams.append((pid, (float(pose['x']), float(pose['z']))))

    # Pinned reference photos: list of (photo_id, (x, z))
    pinned_photos: list[tuple[str, tuple[float, float]]] = []
    for ref in ref_index.get('references', []):
        cam = ref.get('camera')
        if cam and cam.get('x') is not None and cam.get('z') is not None:
            pinned_photos.append((ref['id'], (float(cam['x']), float(cam['z']))))

    # Open photo requests
    open_requests: list[dict[str, Any]] = [
        r for r in photo_requests.get('requests', [])
        if r.get('status') != 'answered' and r.get('at')
    ]

    def nearby_solved(pt: tuple[float, float]) -> list[str]:
        hits = [
            (dist2d(pt, pos), pid)
            for pid, pos in solved_cams
            if dist2d(pt, pos) <= solved_radius_m
        ]
        hits.sort()
        return [pid for _, pid in hits]

    def nearby_pinned(pt: tuple[float, float]) -> list[str]:
        hits = [
            (dist2d(pt, pos), pid)
            for pid, pos in pinned_photos
            if dist2d(pt, pos) <= pin_radius_m
        ]
        hits.sort()
        return [pid for _, pid in hits]

    def nearby_requests(pt: tuple[float, float]) -> list[str]:
        hits = [
            (dist2d(pt, r['at']), r['id'])
            for r in open_requests
            if dist2d(pt, r['at']) <= request_radius_m
        ]
        hits.sort()
        return [rid for _, rid in hits]

    # Index buildings
    solid_buildings: list[IndexedShape] = []
    zero_enclosures: list[dict[str, Any]] = []
    enclosure_shapes: list[IndexedShape] = []

    for b in skeleton.get('buildings', []):
        if b.get('notStanding'):
            continue
        ring = b.get('ring') or []
        edges = ring_edges(ring)
        if not edges:
            continue
        shape = IndexedShape('building:' + b['id'], b['id'], 'building', edges, ring)
        if b.get('floors', 0) > 0:
            solid_buildings.append(shape)
        else:
            zero_enclosures.append(b)
            enclosure_shapes.append(shape)

    # Index explicit traced walls & kerbs (for checking zero-storey edges)
    explicit_wall_shapes: list[IndexedShape] = []
    for rec in patio_walls.get('records', []):
        if rec.get('kind') in {'wall', 'kerb'} and len(rec.get('points', [])) >= 2:
            edges = polyline_edges(rec['points'])
            if edges:
                explicit_wall_shapes.append(
                    IndexedShape(rec['id'], rec['name'], rec['kind'], edges)
                )

    # Index all frontage features (for checking open lane setbacks)
    frontage_shapes: list[IndexedShape] = list(explicit_wall_shapes)
    seen_frontage_ids = {s.id for s in frontage_shapes}
    for feat in confidence.get('features', []):
        if feat['id'] in seen_frontage_ids or not is_frontage_feature(feat):
            continue
        if feat.get('ring'):
            edges = ring_edges(feat['ring'])
            if edges:
                frontage_shapes.append(
                    IndexedShape(feat['id'], feat['name'], 'frontage', edges, feat['ring'])
                )
                seen_frontage_ids.add(feat['id'])
        elif feat.get('points') and len(feat['points']) >= 2:
            edges = polyline_edges(feat['points'])
            if edges:
                frontage_shapes.append(
                    IndexedShape(feat['id'], feat['name'], 'frontage', edges)
                )
                seen_frontage_ids.add(feat['id'])

    # Index street shapes (to detect cross-streets at T-junctions)
    street_shapes: dict[str, IndexedShape] = {}
    for st in skeleton.get('streets', []):
        edges = polyline_edges(st.get('points', []))
        if edges:
            street_shapes[st['id']] = IndexedShape('street:' + st['id'], st['name'], 'street', edges)

    # Helper to assign fallback area by nearest street/pool/building feature with areas
    located_area_refs: list[tuple[tuple[float, float], list[str]]] = []
    for feat in confidence.get('features', []):
        areas = [a for a in feat.get('areas', []) if a != 'whole-resort']
        if not areas:
            continue
        pts = feat.get('ring') or feat.get('points')
        if pts:
            located_area_refs.append((polygon_centroid(pts), areas))

    def infer_areas(pt: tuple[float, float], explicit: list[str] | None = None) -> list[str]:
        cleaned = [a for a in (explicit or []) if a != 'whole-resort']
        if cleaned:
            return cleaned
        best_d = float('inf')
        best_areas = ['whole-resort']
        for ref_pt, areas in located_area_refs:
            d = dist2d(pt, ref_pt)
            if d < best_d:
                best_d = d
                best_areas = areas
        return best_areas

    # -----------------------------------------------------------------------
    # 1. Untraced zero-storey registry enclosures
    # -----------------------------------------------------------------------
    enclosure_candidates: list[dict[str, Any]] = []
    for b in zero_enclosures:
        fid = 'building:' + b['id']
        ring = b['ring']
        edges = ring_edges(ring)
        centroid = polygon_centroid(ring)

        total_len = 0.0
        building_face_len = 0.0
        traced_len = 0.0
        free_len = 0.0
        free_edges = 0

        for a, bpt in edges:
            elen = dist2d(a, bpt)
            total_len += elen
            samples = [
                (a[0] + t * (bpt[0] - a[0]), a[1] + t * (bpt[1] - a[1]))
                for t in (0.25, 0.5, 0.75)
            ]
            # Check flush with a solid building
            ex0, ex1 = min(a[0], bpt[0]), max(a[0], bpt[0])
            ez0, ez1 = min(a[1], bpt[1]), max(a[1], bpt[1])
            flush_hits = 0
            for sp in samples:
                if any(
                    sb.near_bbox(ex0, ez0, ex1, ez1, 0.9) and sb.dist_to_point(sp) <= 0.8
                    for sb in solid_buildings
                ):
                    flush_hits += 1
            if flush_hits >= 2:
                building_face_len += elen
                continue

            # Check already covered by explicit traced wall/kerb
            traced_hits = 0
            for sp in samples:
                if any(
                    ws.near_bbox(ex0, ez0, ex1, ez1, 1.6) and ws.dist_to_point(sp) <= 1.5
                    for ws in explicit_wall_shapes
                ):
                    traced_hits += 1
            if traced_hits >= 2:
                traced_len += elen
                continue

            free_len += elen
            free_edges += 1

        if free_len < 1.0 and not include_covered:
            continue

        cov = cov_by_id.get(fid, {})
        conf = conf_by_id.get(fid, {})
        areas = infer_areas(centroid, cov.get('areas') or conf.get('areas'))
        solved_list = sorted(set(cov.get('solvedCameras', []) + nearby_solved(centroid)))
        pin_list = nearby_pinned(centroid)
        pin_count = max(cov.get('pinCameraCount', 0), len(pin_list))
        req_list = sorted(set(cov.get('requests', []) + nearby_requests(centroid)))
        grade = cov.get('grade', 'unseen')
        readiness = classify_readiness(grade, solved_list, pin_count)

        enclosure_candidates.append({
            'type': 'enclosure',
            'id': fid,
            'name': f"Zero-storey enclosure {b['id']}",
            'areas': areas,
            'at': [round(centroid[0], 1), round(centroid[1], 1)],
            'totalPerimeterM': round(total_len, 1),
            'buildingFaceM': round(building_face_len, 1),
            'tracedM': round(traced_len, 1),
            'untracedFreeM': round(free_len, 1),
            'freeEdges': free_edges,
            'coverageGrade': grade,
            'solvedCameras': solved_list,
            'pinCameraCount': pin_count,
            'nearbyRequests': req_list,
            'readiness': readiness,
            'mapUrl': f"/?view=map&walls=1&wall={fid}",
            'inspectUrl': f"/?view=overview&wallGuides=1&wall={fid}",
        })

    # -----------------------------------------------------------------------
    # 2. Open lane setbacks (house fronts set back from street edge)
    # -----------------------------------------------------------------------
    setback_candidates: list[dict[str, Any]] = []
    for st in skeleton.get('streets', []):
        st_id = st['id']
        st_name = st['name']
        width = float(st.get('width', 1.2))
        half_w = 0.5 * width
        stations = sample_polyline(st.get('points', []), step_m=step_m)
        if not stations:
            continue
        st_conf = conf_by_id.get('street:' + st_id, {})
        st_cov = cov_by_id.get('street:' + st_id, {})

        for side_sign in (-1.0, 1.0):
            # Per-station classification on this side of the street
            open_stations: list[dict[str, Any]] = []
            for stn in stations:
                tx, tz = stn['tangent']
                # Left/right perpendicular unit normal
                nx, nz = -tz * side_sign, tx * side_sign
                px, pz = stn['pt']
                edge_pt = (px + half_w * nx, pz + half_w * nz)

                # Cast ray outward up to max_setback_m against solid buildings
                d_house = float('inf')
                hit_building: str | None = None
                ray_end = (edge_pt[0] + max_setback_m * nx, edge_pt[1] + max_setback_m * nz)
                rx0, rx1 = min(edge_pt[0], ray_end[0]), max(edge_pt[0], ray_end[0])
                rz0, rz1 = min(edge_pt[1], ray_end[1]), max(edge_pt[1], ray_end[1])

                for sb in solid_buildings:
                    if not sb.near_bbox(rx0, rz0, rx1, rz1, 0.2):
                        continue
                    if sb.ring and point_in_ring(edge_pt, sb.ring):
                        d_house = 0.0
                        hit_building = sb.name
                        break
                    for e0, e1 in sb.edges:
                        t = ray_segment_intersection(edge_pt, (nx, nz), e0, e1)
                        if t is not None and t < d_house:
                            d_house = t
                            hit_building = sb.name

                if not (min_setback_m <= d_house <= max_setback_m):
                    continue

                # Check if the strip between path edge and house front is already covered
                probe_start = (edge_pt[0] + 0.2 * nx, edge_pt[1] + 0.2 * nz)
                probe_end = (
                    edge_pt[0] + max(0.3, d_house - 0.3) * nx,
                    edge_pt[1] + max(0.3, d_house - 0.3) * nz,
                )

                # Skip if ray crosses another mapped street (T-junction / intersection)
                hits_cross_street = any(
                    other_id != st_id and other_shape.hits_segment(probe_start, probe_end, 1.0)
                    for other_id, other_shape in street_shapes.items()
                )
                if hits_cross_street:
                    continue

                # Skip if already represented by a zero-storey enclosure (counted in section 1)
                hits_enclosure = any(
                    es.hits_segment(probe_start, probe_end, 0.6)
                    for es in enclosure_shapes
                )
                if hits_enclosure:
                    continue

                # Skip if already covered by a traced wall/planter/lawn/patio/frontage
                hits_frontage = any(
                    fs.hits_segment(probe_start, probe_end, 0.9)
                    for fs in frontage_shapes
                )
                if hits_frontage and not include_covered:
                    continue

                open_stations.append({
                    's': stn['s'],
                    'edge_pt': edge_pt,
                    'normal': (nx, nz),
                    'depth': d_house,
                    'building': hit_building,
                    'covered': hits_frontage,
                })

            # Group consecutive open stations into contiguous runs
            runs: list[list[dict[str, Any]]] = []
            for os_item in open_stations:
                if (
                    runs
                    and os_item['s'] - runs[-1][-1]['s'] <= step_m * 1.6
                    and os_item['covered'] == runs[-1][-1]['covered']
                ):
                    runs[-1].append(os_item)
                else:
                    runs.append([os_item])

            for run in runs:
                s0 = max(0.0, run[0]['s'] - 0.5 * step_m)
                s1 = run[-1]['s'] + 0.5 * step_m
                run_len = s1 - s0
                if run_len < min_run_m:
                    continue

                mid = run[len(run) // 2]['edge_pt']
                avg_nx = sum(r['normal'][0] for r in run) / len(run)
                avg_nz = sum(r['normal'][1] for r in run) / len(run)
                side_dir = compass_label(avg_nx, avg_nz)
                depths = [r['depth'] for r in run]
                buildings = sorted({r['building'] for r in run if r['building']})

                areas = infer_areas(mid, street_to_areas.get(st_id) or st_conf.get('areas'))
                solved_list = nearby_solved(mid)
                pin_list = nearby_pinned(mid)
                req_list = nearby_requests(mid)
                st_grade = st_cov.get('grade')
                # Classify readiness from local cameras/pins only (not whole-street grade)
                readiness = classify_readiness(
                    'located' if solved_list else ('seen' if pin_list else 'unseen'),
                    solved_list,
                    len(pin_list),
                )

                run_id = f"setback:{st_id}:{side_dir.lower()}:{int(round(s0))}-{int(round(s1))}"
                setback_candidates.append({
                    'type': 'setback',
                    'id': run_id,
                    'streetId': st_id,
                    'streetName': st_name,
                    'side': side_dir,
                    'stationStartM': round(s0, 1),
                    'stationEndM': round(s1, 1),
                    'lengthM': round(run_len, 1),
                    'minDepthM': round(min(depths), 1),
                    'medianDepthM': round(statistics.median(depths), 1),
                    'maxDepthM': round(max(depths), 1),
                    'at': [round(mid[0], 1), round(mid[1], 1)],
                    'buildings': buildings,
                    'areas': areas,
                    'covered': run[0]['covered'],
                    'streetCoverageGrade': st_grade or 'unseen',
                    'solvedCameras': solved_list,
                    'pinCameraCount': len(pin_list),
                    'samplePinnedPhotos': pin_list[:4],
                    'nearbyRequests': req_list,
                    'readiness': readiness,
                })

    # -----------------------------------------------------------------------
    # 3. Recorded wall/patio/enclosure gaps from confidence.json
    # -----------------------------------------------------------------------
    gap_candidates: list[dict[str, Any]] = []
    seen_gap_ids: set[str] = set()
    for gap in confidence.get('gaps', []):
        if gap.get('decision') == 'accepted':
            continue
        text = f"{gap.get('id', '')} {gap.get('name', '')} {gap.get('why', '')}".lower()
        if not any(k in text for k in GAP_KEYWORDS):
            continue
        gid = gap['id']
        if gid in seen_gap_ids:
            continue
        seen_gap_ids.add(gid)
        at = gap.get('at')
        pt = (float(at[0]), float(at[1])) if at and len(at) >= 2 else (0.0, 0.0)
        areas = infer_areas(pt) if at else ['whole-resort']
        solved_list = nearby_solved(pt) if at else []
        pin_list = nearby_pinned(pt) if at else []
        req_list = nearby_requests(pt) if at else []
        photos = gap.get('photos', [])
        readiness = classify_readiness(
            'located' if solved_list else ('seen' if (photos or pin_list) else 'unseen'),
            solved_list,
            max(len(photos), len(pin_list)),
        )
        gap_candidates.append({
            'type': 'gap',
            'id': gid,
            'name': gap.get('name', gid),
            'why': gap.get('why', ''),
            'at': [round(pt[0], 1), round(pt[1], 1)] if at else None,
            'areas': areas,
            'photos': photos,
            'solvedCameras': solved_list,
            'pinCameraCount': len(pin_list),
            'nearbyRequests': req_list,
            'readiness': readiness,
        })

    # -----------------------------------------------------------------------
    # Group by primary area & compute priority scores
    # -----------------------------------------------------------------------
    by_area: dict[str, dict[str, Any]] = {}

    def ensure_area(aid: str) -> dict[str, Any]:
        if aid not in by_area:
            acov = photo_coverage.get('areas', {}).get(aid, {})
            by_area[aid] = {
                'areaId': aid,
                'areaName': area_names.get(aid, aid),
                'areaCoverage': {
                    'grades': acov.get('grades', {}),
                    'belowFixed': acov.get('belowFixed', 0),
                },
                'enclosures': [],
                'setbacks': [],
                'gaps': [],
            }
        return by_area[aid]

    for item in enclosure_candidates:
        ensure_area(item['areas'][0])['enclosures'].append(item)
    for item in setback_candidates:
        ensure_area(item['areas'][0])['setbacks'].append(item)
    for item in gap_candidates:
        ensure_area(item['areas'][0])['gaps'].append(item)

    area_summaries: list[dict[str, Any]] = []
    for aid, bucket in by_area.items():
        bucket['enclosures'].sort(
            key=lambda x: (READINESS_ORDER[x['readiness']], -x['untracedFreeM'], x['id'])
        )
        bucket['setbacks'].sort(
            key=lambda x: (READINESS_ORDER[x['readiness']], -x['lengthM'], x['id'])
        )
        bucket['gaps'].sort(
            key=lambda x: (READINESS_ORDER[x['readiness']], x['id'])
        )

        all_items = bucket['enclosures'] + bucket['setbacks'] + bucket['gaps']
        counts_by_readiness = {
            k: sum(1 for x in all_items if x['readiness'] == k)
            for k in READINESS_ORDER
        }
        untraced_enclosure_m = round(sum(x['untracedFreeM'] for x in bucket['enclosures']), 1)
        open_setback_m = round(sum(x['lengthM'] for x in bucket['setbacks'] if not x['covered']), 1)

        # Priority: areas with ready-to-measure items first, then total untraced metres
        priority_score = (
            counts_by_readiness['ready_to_measure'] * 100.0
            + counts_by_readiness['ready_for_estimate'] * 20.0
            + untraced_enclosure_m * 1.5
            + open_setback_m
            + len(bucket['gaps']) * 15.0
        )

        bucket['totals'] = {
            'enclosures': len(bucket['enclosures']),
            'untracedEnclosureM': untraced_enclosure_m,
            'setbackRuns': len(bucket['setbacks']),
            'openSetbackM': open_setback_m,
            'gaps': len(bucket['gaps']),
            'byReadiness': counts_by_readiness,
        }
        bucket['priorityScore'] = round(priority_score, 1)
        area_summaries.append(bucket)

    area_summaries.sort(key=lambda a: (-a['priorityScore'], area_order.get(a['areaId'], 99)))

    totals = {
        'enclosures': len(enclosure_candidates),
        'untracedEnclosureM': round(sum(x['untracedFreeM'] for x in enclosure_candidates), 1),
        'setbackRuns': len(setback_candidates),
        'openSetbackM': round(sum(x['lengthM'] for x in setback_candidates if not x['covered']), 1),
        'gaps': len(gap_candidates),
        'byReadiness': {
            k: sum(
                1 for x in (enclosure_candidates + setback_candidates + gap_candidates)
                if x['readiness'] == k
            )
            for k in READINESS_ORDER
        },
    }

    return {
        'version': 1,
        'parameters': {
            'stepM': step_m,
            'minSetbackM': min_setback_m,
            'maxSetbackM': max_setback_m,
            'minRunM': min_run_m,
            'solvedRadiusM': solved_radius_m,
            'pinRadiusM': pin_radius_m,
            'requestRadiusM': request_radius_m,
        },
        'totals': totals,
        'areas': area_summaries,
    }


# ---------------------------------------------------------------------------
# Formatting (CLI text & Markdown)
# ---------------------------------------------------------------------------

def format_markdown(report: dict[str, Any], area_filter: str | None = None) -> str:
    areas = report['areas']
    if area_filter:
        areas = [a for a in areas if a['areaId'] == area_filter]
    totals = report['totals']

    lines = [
        '# Candidate Wall Audit',
        '',
        'Prioritized checklist of untraced zero-storey registry enclosures, open lane setbacks '
        '(solid house 1.5–12 m back from a mapped street edge with no traced wall/lawn/planter), '
        'and recorded wall/patio gaps, cross-referenced against solved cameras and photo coverage.',
        '',
        '## Resort Summary',
        '',
        f"- **Untraced zero-storey enclosures:** {totals['enclosures']} ({totals['untracedEnclosureM']} m of free edges)",
        f"- **Open lane setback runs:** {totals['setbackRuns']} ({totals['openSetbackM']} m total)",
        f"- **Recorded wall/patio gaps:** {totals['gaps']}",
        f"- **Readiness:** "
        f"{totals['byReadiness']['ready_to_measure']} ready to trace/measure, "
        f"{totals['byReadiness']['ready_for_estimate']} ready for aerial + photo estimate, "
        f"{totals['byReadiness']['needs_photos']} need ground photos",
        '',
        '| Priority | Area | Enclosures (free m) | Setback runs (m) | Gaps | Ready (measure / est / photos) |',
        '| ---: | --- | ---: | ---: | ---: | --- |',
    ]
    for rank, area in enumerate(areas, 1):
        t = area['totals']
        r = t['byReadiness']
        lines.append(
            f"| {rank} | **{area['areaName']}** (`{area['areaId']}`) "
            f"| {t['enclosures']} ({t['untracedEnclosureM']} m) "
            f"| {t['setbackRuns']} ({t['openSetbackM']} m) "
            f"| {t['gaps']} "
            f"| {r['ready_to_measure']} / {r['ready_for_estimate']} / {r['needs_photos']} |"
        )

    for area in areas:
        t = area['totals']
        lines += [
            '',
            f"## {area['areaName']} (`{area['areaId']}`)",
            '',
        ]
        if area['enclosures']:
            lines.append('### Untraced zero-storey enclosures')
            for e in area['enclosures']:
                cams = f"solved: {', '.join(e['solvedCameras'][:3])}" if e['solvedCameras'] else f"pins: {e['pinCameraCount']}"
                reqs = f" | reqs: {', '.join(e['nearbyRequests'][:3])}" if e['nearbyRequests'] else ''
                lines.append(
                    f"- [ ] **{e['id']}** — {e['untracedFreeM']} m free ({e['freeEdges']} edges; "
                    f"{e['tracedM']} m traced, {e['buildingFaceM']} m house-flush) "
                    f"| `{e['coverageGrade']}` ({cams}){reqs} | `{e['readiness']}`"
                )
            lines.append('')

        if area['setbacks']:
            lines.append('### Open lane setbacks (house set back from path)')
            for s in area['setbacks']:
                cams = f"solved: {', '.join(s['solvedCameras'][:3])}" if s['solvedCameras'] else f"pins: {s['pinCameraCount']}"
                reqs = f" | reqs: {', '.join(s['nearbyRequests'][:3])}" if s['nearbyRequests'] else ''
                lines.append(
                    f"- [ ] **{s['streetName']} ({s['side']} side, {s['stationStartM']}–{s['stationEndM']} m)** "
                    f"— {s['lengthM']} m run, house {s['minDepthM']}–{s['maxDepthM']} m back (median {s['medianDepthM']} m) "
                    f"at `{s['at']}` | {cams}{reqs} | `{s['readiness']}`"
                )
            lines.append('')

        if area['gaps']:
            lines.append('### Recorded wall/patio gaps')
            for g in area['gaps']:
                reqs = f" | reqs: {', '.join(g['nearbyRequests'][:3])}" if g['nearbyRequests'] else ''
                lines.append(
                    f"- [ ] **{g['id']}** ({g['name']}) — {g['why']}{reqs} | `{g['readiness']}`"
                )
            lines.append('')

    return '\n'.join(lines).rstrip() + '\n'


def format_text(report: dict[str, Any], area_filter: str | None = None, limit: int = 8) -> str:
    areas = report['areas']
    if area_filter:
        areas = [a for a in areas if a['areaId'] == area_filter]
    totals = report['totals']

    lines = [
        '=== Villacana Candidate Wall Audit ===',
        f"Untraced zero-storey enclosures : {totals['enclosures']} ({totals['untracedEnclosureM']} m free edges)",
        f"Open lane setback runs          : {totals['setbackRuns']} ({totals['openSetbackM']} m total)",
        f"Recorded wall/patio gaps        : {totals['gaps']}",
        f"Readiness                       : "
        f"{totals['byReadiness']['ready_to_measure']} measure | "
        f"{totals['byReadiness']['ready_for_estimate']} estimate | "
        f"{totals['byReadiness']['needs_photos']} needs photos",
        '',
        'Priority by area:',
    ]
    for rank, area in enumerate(areas, 1):
        t = area['totals']
        r = t['byReadiness']
        lines.append(
            f"  {rank:2d}. {area['areaId']:15s}  "
            f"encl={t['enclosures']:2d} ({t['untracedEnclosureM']:5.1f}m)  "
            f"setback={t['setbackRuns']:2d} ({t['openSetbackM']:5.1f}m)  "
            f"gaps={t['gaps']:2d}  "
            f"[measure:{r['ready_to_measure']} est:{r['ready_for_estimate']} photos:{r['needs_photos']}]"
        )

    for area in areas:
        lines.append('')
        lines.append(f"--- {area['areaName']} ({area['areaId']}) ---")
        if area['enclosures']:
            lines.append('  Untraced zero-storey enclosures:')
            for e in area['enclosures'][:limit]:
                cams = f"solved={len(e['solvedCameras'])}" if e['solvedCameras'] else f"pins={e['pinCameraCount']}"
                reqs = f" reqs={','.join(e['nearbyRequests'][:2])}" if e['nearbyRequests'] else ''
                lines.append(
                    f"    [{e['readiness']:18s}] {e['id']}  free={e['untracedFreeM']:4.1f}m "
                    f"({e['freeEdges']} edges)  grade={e['coverageGrade']} ({cams}){reqs}"
                )
            if len(area['enclosures']) > limit:
                lines.append(f"    ... +{len(area['enclosures']) - limit} more")
        if area['setbacks']:
            lines.append('  Open lane setbacks:')
            for s in area['setbacks'][:limit]:
                cams = f"solved={len(s['solvedCameras'])}" if s['solvedCameras'] else f"pins={s['pinCameraCount']}"
                reqs = f" reqs={','.join(s['nearbyRequests'][:2])}" if s['nearbyRequests'] else ''
                lines.append(
                    f"    [{s['readiness']:18s}] {s['streetName']} {s['side']:2s} "
                    f"{s['stationStartM']:5.1f}-{s['stationEndM']:5.1f}m ({s['lengthM']:4.1f}m)  "
                    f"house {s['minDepthM']:.1f}-{s['maxDepthM']:.1f}m back  ({cams}){reqs}"
                )
            if len(area['setbacks']) > limit:
                lines.append(f"    ... +{len(area['setbacks']) - limit} more")
        if area['gaps']:
            lines.append('  Recorded wall/patio gaps:')
            for g in area['gaps'][:limit]:
                lines.append(f"    [{g['readiness']:18s}] {g['id']} — {g['name']}")
            if len(area['gaps']) > limit:
                lines.append(f"    ... +{len(area['gaps']) - limit} more")

    return '\n'.join(lines) + '\n'


def main() -> None:
    parser = argparse.ArgumentParser(description='Audit candidate missing walls across Villacana.')
    parser.add_argument('--area', help='Filter output to a single canonical area id (e.g. elena, jorge, cervantes).')
    parser.add_argument('--json', nargs='?', const='-', metavar='PATH',
                        help='Output JSON (to stdout if no path given, or write to PATH).')
    parser.add_argument('--md', nargs='?', const='-', metavar='PATH',
                        help='Output Markdown checklist (to stdout if no path given, or write to PATH).')
    parser.add_argument('--min-setback', type=float, default=1.5, help='Minimum house setback depth in metres (default: 1.5).')
    parser.add_argument('--max-setback', type=float, default=12.0, help='Maximum house setback depth in metres (default: 12.0).')
    parser.add_argument('--min-run', type=float, default=3.0, help='Minimum contiguous setback run length in metres (default: 3.0).')
    parser.add_argument('--include-covered', action='store_true', help='Include already-covered enclosures and setbacks.')
    parser.add_argument('--limit', type=int, default=8, help='Max items per category per area in text output (default: 8).')
    args = parser.parse_args()

    report = run_audit(
        ROOT,
        min_setback_m=args.min_setback,
        max_setback_m=args.max_setback,
        min_run_m=args.min_run,
        include_covered=args.include_covered,
    )

    if args.json is not None:
        out_data = report
        if args.area:
            out_data = dict(report, areas=[a for a in report['areas'] if a['areaId'] == args.area])
        text = json.dumps(out_data, ensure_ascii=False, indent=2) + '\n'
        if args.json == '-':
            print(text, end='')
        else:
            Path(args.json).write_text(text)
        return

    if args.md is not None:
        text = format_markdown(report, area_filter=args.area)
        if args.md == '-':
            print(text, end='')
        else:
            Path(args.md).write_text(text)
        return

    print(format_text(report, area_filter=args.area, limit=args.limit), end='')


if __name__ == '__main__':
    main()
