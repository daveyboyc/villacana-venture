#!/usr/bin/env python3
"""Unit and smoke tests for scripts/audit_wall_candidates.py."""

import json
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))

import audit_wall_candidates as audit  # noqa: E402


def write_json(path: Path, data: object) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, indent=2))


class AuditWallCandidatesTests(unittest.TestCase):
    def test_geometry_helpers(self) -> None:
        self.assertAlmostEqual(
            audit.point_to_segment_dist((5.0, 3.0), (0.0, 0.0), (10.0, 0.0)), 3.0
        )
        t = audit.ray_segment_intersection((0.0, 0.0), (0.0, 1.0), (-2.0, 5.0), (2.0, 5.0))
        self.assertIsNotNone(t)
        self.assertAlmostEqual(t, 5.0)
        self.assertEqual(audit.compass_label(1.0, 0.0), 'E')
        self.assertEqual(audit.compass_label(0.0, 1.0), 'S')
        self.assertEqual(audit.compass_label(0.0, -1.0), 'N')
        self.assertEqual(audit.compass_label(-1.0, 0.0), 'W')

    def test_synthetic_enclosure_and_setback_filtering(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            tmp = Path(td)
            # Street runs east along z=0 from x=0 to x=30, width 2 m (edges at z=-1, z=+1)
            # Solid house A (flush on south side z=1.5..6, x=0..10): setback 0.5 m -> NOT flagged
            # Solid house B (set back on south side z=6..12, x=12..28): setback 5.0 m -> flagged for x=12..20,
            #   while x=20..28 is covered by a traced wall at z=2.0 -> NOT flagged.
            # Zero-storey enclosure E on north side (x=0..8, z=-8..-2), flush with solid house C (x=0..8, z=-14..-8)
            #   and with an explicit traced wall along its south edge (z=-2, x=0..8).
            #   Free edges should be only west (6 m) and east (6 m) = 12 m.
            write_json(tmp / 'public/map/skeleton.json', {
                'buildings': [
                    {'id': 'house-flush', 'floors': 2, 'ring': [[0, 1.5], [10, 1.5], [10, 6], [0, 6]]},
                    {'id': 'house-setback', 'floors': 2, 'ring': [[12, 6], [28, 6], [28, 12], [12, 12]]},
                    {'id': 'house-north', 'floors': 2, 'ring': [[0, -14], [8, -14], [8, -8], [0, -8]]},
                    {'id': 'encl-north', 'floors': 0, 'ring': [[0, -8], [8, -8], [8, -2], [0, -2]]},
                ],
                'streets': [
                    {'id': 'test-lane', 'name': 'Calle Test', 'width': 2.0, 'points': [[0, 0], [30, 0]]},
                ],
            })
            write_json(tmp / 'public/patio-walls.json', {
                'records': [
                    {'id': 'lane_walls.json:north-front', 'name': 'North front wall', 'kind': 'wall', 'points': [[0, -2], [8, -2]]},
                    {'id': 'lane_walls.json:south-east', 'name': 'South east wall', 'kind': 'wall', 'points': [[20, 2], [28, 2]]},
                ],
            })
            write_json(tmp / 'public/confidence.json', {
                'features': [
                    {'id': 'building:encl-north', 'name': 'encl-north', 'kind': 'building', 'level': 'registry', 'areas': ['test-area'], 'ring': [[0, -8], [8, -8], [8, -2], [0, -2]]},
                    {'id': 'street:test-lane', 'name': 'Calle Test', 'kind': 'street', 'level': 'estimated', 'areas': [], 'points': [[0, 0], [30, 0]]},
                ],
                'gaps': [
                    {'id': 'gap:test-wall', 'name': 'Missing garden wall', 'at': [15, 3], 'why': 'Shadow hides wall', 'photos': []},
                    {'id': 'gap:accepted-wall', 'name': 'Accepted wall gap', 'at': [15, 3], 'why': 'Leave alone', 'decision': 'accepted', 'photos': []},
                ],
            })
            write_json(tmp / 'data/photo_coverage.json', {
                'areas': {'test-area': {'grades': {}, 'belowFixed': 1}},
                'features': [
                    {'id': 'building:encl-north', 'grade': 'located', 'areas': ['test-area'], 'solvedCameras': ['CAM1.jpg'], 'pinCameraCount': 1, 'requests': []},
                ],
            })
            write_json(tmp / 'data/photo_poses.json', {
                'photos': {
                    'CAM1.jpg': {'solved': {'pose': {'x': 4.0, 'y': 3.0, 'z': 0.0}}},
                },
            })
            write_json(tmp / 'data/photo_requests.json', {'requests': []})
            write_json(tmp / 'data/areas.json', {
                'areas': [{'id': 'test-area', 'name': 'Test Area', 'match': {'streets': ['test-lane']}}],
            })
            write_json(tmp / 'public/reference-index.json', {'references': []})

            report = audit.run_audit(tmp, solved_radius_m=10.0, pin_radius_m=10.0)
            self.assertEqual(report['totals']['enclosures'], 1)
            encl = report['areas'][0]['enclosures'][0]
            self.assertEqual(encl['freeEdges'], 2)
            self.assertAlmostEqual(encl['untracedFreeM'], 12.0, places=1)
            self.assertAlmostEqual(encl['buildingFaceM'], 8.0, places=1)
            self.assertAlmostEqual(encl['tracedM'], 8.0, places=1)
            self.assertEqual(encl['readiness'], 'ready_to_measure')

            # Only the uncovered half of house-setback (x=12..20) should be flagged
            self.assertEqual(report['totals']['setbackRuns'], 1)
            sb = report['areas'][0]['setbacks'][0]
            self.assertEqual(sb['side'], 'S')
            self.assertGreaterEqual(sb['stationStartM'], 11.0)
            self.assertLessEqual(sb['stationEndM'], 21.0)
            self.assertAlmostEqual(sb['medianDepthM'], 5.0, places=1)
            # Accepted gap should be excluded; open wall gap should remain
            self.assertEqual(report['totals']['gaps'], 1)
            self.assertEqual(report['areas'][0]['gaps'][0]['id'], 'gap:test-wall')

    def test_live_resort_audit_and_formatters(self) -> None:
        report = audit.run_audit(ROOT)
        self.assertGreater(report['totals']['enclosures'], 0)
        self.assertGreater(report['totals']['setbackRuns'], 0)
        self.assertGreater(report['totals']['gaps'], 0)
        md = audit.format_markdown(report)
        self.assertIn('# Candidate Wall Audit', md)
        txt = audit.format_text(report, area_filter='elena')
        self.assertIn('Calle Elena (elena)', txt)


if __name__ == '__main__':
    unittest.main()
