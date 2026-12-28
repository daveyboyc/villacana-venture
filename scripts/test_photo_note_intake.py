import unittest
from photo_note_intake import PATH, pending


class Intake(unittest.TestCase):
    def test_reconciliation(self):
        def note(n):
            return f"2026-12-28T12-00-00Z_north-pool_{n:04d}"
        tree = {"tree": [
            {"path": PATH + name + "/" + file, "type": "blob"}
            for name in [note(n) for n in range(6)] + ["../malformed"]
            for file in ["clean.png", "annotated.png", "note.json"]
            if name != note(5) or file != "clean.png"
        ]}
        def issue(n, state, user="github-actions[bot]"):
            return {"user": {"login": user}, "state": state,
                    "body": f"<!-- photo-note:{note(n)} -->"}
        existing = [issue(1, "open"), issue(2, "closed"), issue(3, "open", "other")]
        tasks = list(pending(tree, f"`{note(0)}`", existing))
        self.assertEqual(len(tasks), 2)
        for n, task in zip([3, 4], tasks):
            self.assertIn(note(n), task["title"])
            self.assertIn("/tree/play-notes/" + PATH + note(n), task["body"])
        with self.assertRaises(ValueError):
            list(pending({"truncated": True}, "", []))


if __name__ == "__main__":
    unittest.main()
