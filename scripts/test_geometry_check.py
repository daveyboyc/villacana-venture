#!/usr/bin/env python3
"""The geometry check finds planted faults and passes sound geometry. No browser needed."""
import copy, unittest
import geometry_check as g

WALL = {'id': 'w', 'points': [[0, 0], [4, 0]], 'thicknessM': 0.2, 'heightM': 2.0, 'openings': [], 'routeOpenings': []}
HOUSE = {'id': 'h', 'ring': [[4, -3], [8, -3], [8, 3], [4, 3]]}


def steps(foot=-0.1, top=2.0, ground=(0, 0)):
    return {'w': [{'at': [x / 4, 0], 'length': 0.25, 'foot': foot, 'top': top, 'ground': list(ground)} for x in range(17)]}


def kinds(walls=(WALL,), routes=(), houses=(HOUSE,), measured=None):
    return {f[0] for f in g.wall_faults(list(walls), list(routes), list(houses), measured or steps())}


def base(**scene):
    return {'scene': {k: {'amount': v, 'at': [0, 0]} for k, v in scene.items()}, 'source': {}, 'accepted': []}


class Walls(unittest.TestCase):
    def test_sound_wall_passes(self):
        self.assertEqual(kinds(), set())

    def test_floating_on_the_low_side(self):
        self.assertEqual(kinds(measured=steps(foot=0.1, ground=(0.1, -0.3))), {'wall-floating'})

    def test_recorded_wall_not_built(self):
        self.assertEqual(kinds(measured={'w': [{'at': [1, 0], 'length': 0.25, 'foot': None, 'top': None, 'ground': [None, None]}]}), {'wall-missing'})

    def test_opening_is_not_a_missing_wall(self):
        gate = {**WALL, 'openings': [{'at': [1, 0], 'width': 1}]}
        self.assertEqual(kinds([gate], measured={'w': [{'at': [1, 0], 'length': 0.25, 'foot': None, 'top': None, 'ground': [None, None]}]}), set())

    def test_wall_across_a_path(self):
        self.assertEqual(kinds(routes=[{'id': 'r', 'axis': [[2, -5], [2, 5]], 'nominalClearanceM': 1.2}]), {'wall-on-path'})

    def test_wall_inside_a_house(self):
        self.assertEqual(kinds(houses=[{'id': 'h', 'ring': [[2, -3], [8, -3], [8, 3], [2, 3]]}]), {'wall-in-house'})

    def test_end_just_short_of_a_house(self):
        self.assertEqual(kinds(houses=[{'id': 'h', 'ring': [[4.4, -3], [8, -3], [8, 3], [4.4, 3]]}]), {'wall-gap'})
        self.assertEqual(kinds(houses=[{'id': 'h', 'ring': [[6, -3], [8, -3], [8, 3], [6, 3]]}]), set())


class Paths(unittest.TestCase):
    def count(self, heights):
        return len(g.path_faults([{'id': 'r', 'steps': [[i, 0, y] for i, y in enumerate(heights)]}]))

    def test_steps(self):
        self.assertEqual(self.count([0, 0, 0, .5, .5, .5]), 1)
        self.assertEqual(self.count([0, 0, 0, .3, 0, .3, 0, 0, 0]), 0)
        self.assertEqual(self.count([0, .15, .3, .45, .6]), 0)
        self.assertEqual(self.count([0, 0, -.4, 0, 0]), 0)
        self.assertEqual(self.count([0, 0, None, 5, 5]), 0)


class Ratchet(unittest.TestCase):
    key = 'surface-clash | elena | a  x  b'

    def found(self, v):
        return base(**{self.key: v})['scene']

    def test_new_worse_same_and_better(self):
        self.assertEqual(len(g.compare(self.found(3), base())[0]), 1)
        self.assertEqual(len(g.compare(self.found(4), base(**{self.key: 3}))[0]), 1)
        self.assertEqual(g.compare(self.found(3.2), base(**{self.key: 3})), ([], []))
        self.assertEqual(g.compare({}, base(**{self.key: 3})), ([], [self.key]))

    def test_accepting_needs_a_second_reviewer(self):
        b = base()
        b['accepted'] = [{'key': self.key, 'reason': 'inlaid line', 'author': 'A', 'reviewer': 'A'}]
        self.assertRaises(ValueError, g.compare, self.found(3), b)
        b['accepted'][0]['reviewer'] = 'B'
        self.assertEqual(g.compare(self.found(3), b)[0], [])

    def test_baseline_cannot_be_loosened(self):
        before = base(**{self.key: 3})
        self.assertEqual(g.looser(copy.deepcopy(before), before), [])
        self.assertTrue(g.looser(base(**{self.key: 9}), before))
        self.assertEqual(g.looser(base(**{'surface-clash | elena | renamed  x  b': 3}), before), [])
        self.assertTrue(g.looser(base(**{'surface-clash | dali | a  x  b': 3}), before))
        allowed = copy.deepcopy(before); allowed['source'] = {'check_x.py': 'boom'}
        self.assertTrue(g.looser(allowed, before))


if __name__ == '__main__':
    unittest.main()
