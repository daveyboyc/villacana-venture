#!/usr/bin/env python3
"""Ground surfaces: overlaps, tunnel patio floors, white patio walls.

Synthetic fixtures only, plus the resort allowlist. Nothing here approves a placement.
"""
import json
import unittest
from pathlib import Path

import ground_surfaces as g

ROOT = Path(__file__).resolve().parents[1]


def square(x0, z0, x1, z1):
    return [(x0, z0), (x1, z0), (x1, z1), (x0, z1)]


def surface(sid, material, ring, extra=0.0, absolute=None):
    item = g.make_surface(sid, material, [ring], 'whole-resort', extra=extra, absolute=absolute)
    if item is None:
        raise AssertionError(sid)
    return item


class Overlaps(unittest.TestCase):
    def test_overlapping_squares_at_the_same_height_conflict(self):
        a = surface('a', 'lawn', square(0, 0, 2, 2))
        b = surface('b', 'terracotta', square(1, 0, 3, 2))
        hit = g.measure_pair(a, b, None)
        self.assertIsNotNone(hit)
        self.assertEqual(hit['kind'], 'overlap')
        self.assertGreater(hit['areaM2'], g.AREA_M2)

    def test_same_material_stack_is_a_duplicate(self):
        a = surface('a', 'asphalt', square(0, 0, 2, 2), extra=0.27)
        b = surface('b', 'asphalt', square(1, 0.2, 1.8, 1.8), extra=0.27)
        hit = g.measure_pair(a, b, None)
        self.assertEqual(hit['kind'], 'duplicate')

    def test_a_shared_edge_is_not_an_overlap(self):
        a = surface('a', 'lawn', square(0, 0, 2, 2))
        b = surface('b', 'terracotta', square(2, 0, 4, 2))
        self.assertIsNone(g.measure_pair(a, b, None))

    def test_four_centimetres_of_height_is_a_step(self):
        a = surface('a', 'lawn', square(0, 0, 2, 2), extra=0)
        b = surface('b', 'terracotta', square(0.2, 0.2, 1.8, 1.8), extra=0.04)
        self.assertIsNone(g.measure_pair(a, b, None))

    def test_exactly_three_centimetres_is_not_z_fighting(self):
        a = surface('a', 'lawn', square(0, 0, 2, 2), extra=0)
        b = surface('b', 'pool-deck', square(0.2, 0.2, 1.8, 1.8), extra=g.VERT_M)
        self.assertIsNone(g.measure_pair(a, b, None))

    def test_a_three_centimetre_step_survives_float_error(self):
        a = surface('a', 'asphalt', square(0, 0, 2, 2), extra=0.27)
        b = surface('b', 'concrete', square(0.2, 0.2, 1.8, 1.8), extra=0.30)
        self.assertFalse(g.in_fighting_band(0.30 - 0.27))
        self.assertIsNone(g.measure_pair(a, b, None))

    def test_a_clipped_midpoint_does_not_drop_the_whole_segment(self):
        def mask(x, _z):
            return not (4 < x < 6)
        length = g.polyline_length([(0, 0), (10, 0)], mask)
        self.assertAlmostEqual(length, 8, delta=0.5)
        self.assertEqual(g.polyline_length([(0, 0), (10, 0)], lambda _x, _z: False), 0)

    def test_a_masked_out_edge_is_not_penetration(self):
        a = surface('a', 'lawn', square(0, 0, 2, 2))
        b = surface('b', 'pebble', square(1.9, 0.5, 3, 1.5))
        a.mask = lambda _x, _z: False
        self.assertIsNone(g.measure_pair(a, b, None))

    def test_terrace_face_height_is_above_the_floor(self):
        self.assertAlmostEqual(g.height_above_floor(0.8, 0.45, 0.035), 0.385)
        self.assertLess(g.height_above_floor(0.8, 0.45, 0.035), g.MIN_WALL_M)

    def test_a_returned_conflict_reopens_its_record(self):
        import tempfile
        row = {
            'id': 'ground-overlap-x', 'kind': 'overlap', 'detail': 'the stack is back',
            'at': (1.0, 2.0), 'features': ['a', 'b'], 'materials': ['lawn', 'pebble'],
            'area': 'whole-resort', 'areaM2': 1.0, 'penetrationM': 0.1,
            'verticalGapM': 0.01, 'gapM': 0.0,
        }
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            data = root / 'data'
            data.mkdir()
            (data / 'discrepancies.json').write_text(json.dumps({
                'discrepancies': [{
                    'id': 'ground-overlap-x', 'status': 'closed', 'kind': 'appearance',
                    'area': 'picasso', 'description': 'old',
                    'sources': ['map:ground', 'IMG_2190.jpg'], 'features': ['some-feature'],
                    'requests': ['need-a-photo'],
                    'review': {'decision': 'accepted', 'notes': 'it was gone'},
                }],
            }, indent=2) + '\n')
            reopened = g.reopen_returned([row], root)
            self.assertEqual(reopened, ['ground-overlap-x'])
            saved = json.loads((data / 'discrepancies.json').read_text())['discrepancies']
            self.assertEqual(len(saved), 1)
            item = saved[0]
            self.assertEqual(item['status'], 'open')
            self.assertTrue(item['returned'])
            self.assertEqual(item['reviewHistory'][0]['notes'], 'it was gone')
            self.assertNotIn('review', item)
            self.assertEqual(item['features'], ['some-feature'])
            self.assertEqual(item['sources'], ['map:ground', 'IMG_2190.jpg'])
            self.assertEqual(item['requests'], ['need-a-photo'])
            self.assertEqual(item['area'], 'picasso')
            self.assertEqual(item['kind'], 'appearance')
            fresh, grown = g.compare([row], {'conflicts': [row]}, g.retired_ids(root))
            self.assertEqual([hit['id'] for hit in fresh], ['ground-overlap-x'])
            self.assertEqual(grown, [])
            # The allowance does not return if the returned marker is dropped.
            # The accepted review in reviewHistory still retires the id.
            item.pop('returned')
            (data / 'discrepancies.json').write_text(json.dumps({'discrepancies': [item]}, indent=2) + '\n')
            fresh, grown = g.compare([row], {'conflicts': [row]}, g.retired_ids(root))
            self.assertEqual([hit['id'] for hit in fresh], ['ground-overlap-x'])
            self.assertEqual(grown, [])

    def test_a_closed_conflict_that_comes_back_is_new(self):
        row = {'id': 'ground-overlap-x', 'areaM2': 1, 'penetrationM': 0.1, 'gapM': 0}
        fresh, grown = g.compare([row], {'conflicts': [row]}, retired={'ground-overlap-x'})
        self.assertEqual([item['id'] for item in fresh], ['ground-overlap-x'])
        self.assertEqual(grown, [])

    def test_a_thin_strip_deeper_than_five_centimetres_conflicts(self):
        a = surface('a', 'lawn', square(0, 0, 2, 2))
        b = surface('b', 'pebble', square(1.94, 0.5, 2.6, 1.5))
        hit = g.measure_pair(a, b, None)
        self.assertIsNotNone(hit)
        self.assertGreater(hit['penetrationM'], g.PEN_M)

    def test_centred_road_ribbons_stack(self):
        line = [(0, 0), (10, 0)]
        margin = g.make_surface('road:t:margin', 'road-margin', [g.ribbon(line, 1.6)], 'whole-resort', extra=0.25,
                                 ribbon=('road:t', 1.6, 10, (5, 0)))
        paved = g.make_surface('road:t:surface', 'asphalt', [g.ribbon(line, 1.2)], 'whole-resort', extra=0.273,
                                ribbon=('road:t', 1.2, 10, (5, 0)))
        hit = g.measure_pair(margin, paved, None)
        self.assertIsNotNone(hit)
        self.assertGreater(hit['areaM2'], 10)
        self.assertAlmostEqual(hit['verticalGapM'], 0.023, places=3)


class PatioRules(unittest.TestCase):
    def setUp(self):
        self.ring = square(0, 0, 4, 4)
        self.photos = {'IMG_2190.jpg'}

    def patio(self, material='terracotta', exception=None, openings=None):
        return g.Patio('p', self.ring, [material], 'whole-resort', exception=exception, openings=openings or [])

    def test_a_patio_off_the_tunnel_floor_is_flagged(self):
        hits = g.patio_material_conflicts([self.patio()], self.photos)
        self.assertEqual(len(hits), 1)
        self.assertEqual(hits[0]['kind'], 'patio-material')

    def test_the_tunnel_floor_passes(self):
        self.assertEqual(g.patio_material_conflicts([self.patio('tunnel')], self.photos), [])
        self.assertEqual(g.patio_material_conflicts([self.patio('offset-square-and-insert')], self.photos), [])

    def test_a_photo_backed_exception_passes(self):
        exception = {'material': 'terracotta', 'evidence': ['IMG_2190.jpg'], 'note': 'IMG_2190 shows terracotta squares'}
        self.assertEqual(g.patio_material_conflicts([self.patio(exception=exception)], self.photos), [])

    def test_an_exception_without_a_real_photo_or_a_note_fails(self):
        bare = {'material': 'terracotta', 'evidence': ['IMG_2190.jpg'], 'note': '  '}
        missing = {'material': 'terracotta', 'evidence': ['IMG_0000.jpg'], 'note': 'not in the catalogue'}
        self.assertEqual(len(g.patio_material_conflicts([self.patio(exception=bare)], self.photos)), 1)
        self.assertEqual(len(g.patio_material_conflicts([self.patio(exception=missing)], self.photos)), 1)

    def walls(self, height=1.5, white=True, sides=(0, 1, 2, 3)):
        corners = self.ring
        out = []
        for i in sides:
            a, b = corners[i], corners[(i + 1) % 4]
            out.append(g.WallSeg('w' + str(i), a, b, height, white))
        return out

    def test_a_fully_white_walled_patio_passes(self):
        hits = g.patio_enclosure_conflicts([self.patio()], self.walls(), [])
        self.assertEqual(hits, [])

    def test_an_open_side_is_flagged(self):
        hits = g.patio_enclosure_conflicts([self.patio()], self.walls(sides=(0, 1, 2)), [])
        gap = next(h for h in hits if h['kind'] == 'patio-enclosure')
        # The open side is x=0. The point is on that run, not the patio centre at x=2.
        self.assertLess(gap['at'][0], 0.5)

    def test_a_short_wall_does_not_enclose(self):
        hits = g.patio_enclosure_conflicts([self.patio()], self.walls(height=0.45), [])
        self.assertTrue(any(h['kind'] == 'patio-enclosure' for h in hits))

    def test_a_photographed_low_white_wall_encloses(self):
        hits = g.patio_enclosure_conflicts([self.patio()], self.walls(height=0.58), [])
        self.assertEqual(hits, [])

    def test_a_planter_or_a_bed_beside_a_patio_is_not_a_patio(self):
        self.assertTrue(g.is_patio_feature('north-pool-west-gated-patio', 'walled patio'))
        self.assertTrue(g.is_patio_feature('middle-pool-north-terrace', 'bounded north raised patio'))
        self.assertFalse(g.is_patio_feature('picasso-entry-planter', 'Narrow planter west of the entry lane'))
        self.assertFalse(g.is_patio_feature('picasso-west-brick-path', 'Terracotta path'))
        self.assertFalse(g.is_patio_feature('middle-pool-oleander-bed', 'shallow oleander bed beside patio'))

    def test_a_tall_wall_that_is_not_white_is_flagged(self):
        hits = g.patio_enclosure_conflicts([self.patio()], self.walls(white=False), [])
        self.assertTrue(any(h['kind'] == 'patio-wall-colour' for h in hits))
        self.assertFalse(any(h['kind'] == 'patio-enclosure' for h in hits))

    def test_each_non_white_wall_is_flagged(self):
        walls = self.walls()
        walls[0] = g.WallSeg('sand', walls[0].a, walls[0].b, 1.5, False)
        walls[2] = g.WallSeg('brick', walls[2].a, walls[2].b, 1.5, False)
        hits = [h for h in g.patio_enclosure_conflicts([self.patio()], walls, []) if h['kind'] == 'patio-wall-colour']
        self.assertEqual(sorted(h['features'][1] for h in hits), ['brick', 'sand'])

    def test_a_declared_opening_is_not_a_missing_wall(self):
        # The south side is open, and an opening centred on it is as wide as that side.
        patio = self.patio(openings=[(2, 0, 4)])
        hits = g.patio_enclosure_conflicts([patio], self.walls(sides=(1, 2, 3)), [])
        self.assertFalse(any(h['kind'] == 'patio-enclosure' for h in hits))

    def test_a_standing_house_closes_its_side(self):
        house = {'id': 'h', 'ring': square(0, 3.7, 4, 6), 'bbox': (0, 3.7, 4, 6)}
        hits = g.patio_enclosure_conflicts([self.patio()], self.walls(sides=(0, 1, 3)), [house])
        self.assertFalse(any(h['kind'] == 'patio-enclosure' for h in hits))


class Resort(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.surfaces, cls.patios, cls.walls, cls.buildings, cls.terrain = g.collect_resort(ROOT)
        cls.found = g.find_conflicts(cls.surfaces, cls.patios, cls.walls, cls.buildings, cls.terrain, g.photo_set(ROOT))
        cls.baseline = json.loads((ROOT / 'data' / 'ground_surface_baseline.json').read_text())

    def test_tunnel_floor_is_the_silvia_paving(self):
        paving = json.loads((ROOT / 'data' / 'silvia_tunnel.json').read_text())['paving']
        self.assertEqual(paving['layout'], 'offset-square-and-insert')
        self.assertEqual(self.baseline['tunnelFloor']['layout'], paving['layout'])
        text = (ROOT / 'src' / 'silvia-paving.ts').read_text()
        self.assertIn('silviaPavingMaterial', text)
        finishes, wall_h, colour = g.ground_plan_finishes(ROOT)
        self.assertEqual(wall_h, g.DEFAULT_WALL_M)
        self.assertGreaterEqual(finishes['asphalt'], 0.27)
        self.assertIn('export const DECK_TOP = 0.03', (ROOT / 'src' / 'pool-deck.ts').read_text())
        self.assertIn('const SLAB_LIFT = 0.048', (ROOT / 'src' / 'juan-gris-west-patios.ts').read_text())
        self.assertTrue(g.is_white(colour))
        self.assertFalse(g.is_white('#d7b98d'))

    def test_every_ground_plan_surface_is_collected(self):
        ids = {s.id for s in self.surfaces}
        for path in (ROOT / 'data').glob('ground_plan_*.json'):
            plan = json.loads(path.read_text())
            for surface in plan['surfaces']:
                self.assertIn(f'{path.name}:{surface["id"]}', ids)

    def test_every_patio_array_is_a_patio(self):
        found = []
        for path in (ROOT / 'data').glob('*.json'):
            text = path.read_text(errors='ignore')
            if '"patios"' not in text:
                continue
            data = json.loads(text)
            if isinstance(data, dict) and isinstance(data.get('patios'), list):
                found.append(path.name)
        self.assertEqual(sorted(found), sorted(g.PATIO_FILES))
        ids = {p.id for p in self.patios}
        for name in g.PATIO_FILES:
            data = json.loads((ROOT / 'data' / name).read_text())
            for patio in data['patios']:
                if name == 'picasso_front_patios.json' and patio.get('kind') == 'verge':
                    continue
                self.assertIn(patio['id'], ids)
        self.assertIn('elena-north-visible-patio-floor', ids)

    def test_baseline_matches_the_model_and_the_thresholds(self):
        fresh, grown = g.compare(self.found, self.baseline, g.retired_ids(ROOT))
        self.assertEqual([row['id'] for row in fresh], [], msg=g.summarise(fresh))
        self.assertEqual([row['id'] for row in grown], [], msg=g.summarise(grown))
        tol = self.baseline['tolerances']
        self.assertEqual(tol['minAreaM2'], g.AREA_M2)
        self.assertEqual(tol['minPenetrationM'], g.PEN_M)
        self.assertEqual(tol['verticalGapM'], g.VERT_M)
        self.assertEqual(tol['minWallHeightM'], g.MIN_WALL_M)
        self.assertEqual(tol['defaultWallHeightM'], g.DEFAULT_WALL_M)
        ids = [row['id'] for row in self.baseline['conflicts']]
        self.assertEqual(len(ids), len(set(ids)))

    def test_baseline_conflicts_are_in_the_loop_queue(self):
        discs = json.loads((ROOT / 'data' / 'discrepancies.json').read_text())['discrepancies']
        known = {item['id'] for item in discs}
        missing = [row['id'] for row in self.baseline['conflicts'] if row['id'] not in known]
        self.assertEqual(missing, [])
        tasks = json.loads((ROOT / 'data' / 'build_queue.json').read_text())['tasks']
        self.assertTrue(any(t['id'] == 'ground-surface-conflicts' and t['status'] == 'open' for t in tasks))
        areas = g.known_areas(ROOT)
        for item in discs:
            if item['id'].startswith('ground-'):
                self.assertIn(item['area'], areas)
                self.assertEqual(item['task'], 'ground-surface-conflicts')
                self.assertIn(item['kind'], ('appearance', 'completeness'))
                self.assertIn('map:ground', item['sources'])


if __name__ == '__main__':
    unittest.main()
