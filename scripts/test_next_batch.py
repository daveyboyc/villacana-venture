"""Offline ranking, priority and ownership checks using the real catalog."""
import unittest
from unittest.mock import patch

import next_batch as picker


def issue(n, *labels):
    return {"number": n, "title": f"Job {n}", "labels": [{"name": label} for label in labels],
            "state": "open", "assignees": []}


class Picker(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.entries = picker.catalog()

    def pick(self, issues, claimed=(), reserved=()):
        return [p["issue"] for p in picker.choose(self.entries, issues, claimed, reserved)]

    def test_outward_stable_and_disjoint(self):
        issues = [issue(n) for n in self.entries]
        expected = self.pick(issues)
        self.assertEqual(len(expected), 5)
        self.assertEqual(expected[0], 637)
        self.assertEqual(self.pick(reversed(issues)), expected)
        self.assertFalse(set(expected) & {672, 625, 626, 667, 619, 618})
        files, areas = set(), set()
        for n in expected:
            item = self.entries[n]
            self.assertTrue(item["photos"] and item["view"])
            self.assertFalse(files.intersection(item["files"]))
            self.assertNotIn(item["area"], areas)
            areas.add(item["area"])
            files.update(item["files"])

    def test_live_exclusions(self):
        issues = [issue(637) | {"state": "closed"}, issue(673, "paused"), issue(685, "in-progress"),
                  issue(649, "needs-photos"), issue(658) | {"assignees": ["owner"]}, issue(657), issue(633)]
        self.assertEqual(self.pick(issues, claimed={657}, reserved={"data/paseo_wall.json"}), [])

    def test_priority_then_resume(self):
        self.assertEqual(self.pick([issue(637), issue(633, "priority")]), [633, 637])
        asset = issue(999, "priority")
        self.assertEqual(self.pick([issue(637), asset]), [999])
        self.assertEqual(self.pick([issue(637), asset], claimed={999}), [637])
        self.assertEqual(self.pick([issue(637), issue(999, "priority", "hold")]), [637])

    def test_pr_claims_and_renames(self):
        issues = [issue(637), issue(673), issue(657), issue(633)]
        pulls = [{"number": 1, "title": "Old (#637)", "body": "", "state": "closed", "merged_at": "today"},
                 {"number": 2, "title": "New", "body": "Section: #673", "state": "open"}]
        files = [{"filename": "x", "previous_filename": "src/pilot/areas/E1/paving.ts"}]
        with patch.object(picker, "collect", side_effect=[issues, pulls, files]):
            self.assertEqual([p["issue"] for p in picker.propose()], [633])

    def test_no_photos_no_proposal(self):
        with patch.object(picker.subprocess, "check_output", return_value=""):
            self.assertEqual(picker.choose(picker.catalog(), [issue(637)], set(), set()), [])


if __name__ == "__main__":
    unittest.main()
