import base64
import json
import unittest
from unittest.mock import patch
from photo_note_intake import PATH, issues, load_note, pending, run


def note(n):
    return f"2026-12-28T12-00-00Z_north-pool_{n:04d}"


def issue(n, state="open", user="github-actions[bot]"):
    return {"number": n, "user": {"login": user}, "state": state,
            "body": f"<!-- photo-note:{note(n)} -->"}


def tree(*numbers):
    return {"tree": [
        {"path": PATH + note(n) + "/" + file, "type": "blob", "sha": str(n)}
        for n in numbers for file in ["clean.png", "annotated.png", "note.json"]
    ]}


class Intake(unittest.TestCase):
    def test_reconciliation(self):
        status = f"""## Earlier
| 3 | `{note(3)}` | Not in Notes |
## Notes
| 1 | `{note(0)}` | Old note |
| 2 | [{note(4)}](https://example.com) | Linked |
| 3 | `{note(7)}` | Missing folder |
| 4 | `{note(7)}` | Duplicate |
## Other
| 5 | `{note(8)}` | Not in Notes |
"""
        inbox = tree(*range(7), 8)
        inbox["tree"] = [f for f in inbox["tree"]
                         if f["path"] not in {PATH + note(5) + "/clean.png", PATH + note(6) + "/note.json"}]
        inbox["tree"].append({"path": PATH + "../malformed/note.json", "type": "blob"})
        existing = [issue(1), issue(2, "closed"), issue(3, user="other"), issue(9), issue(9)]
        reports = []
        tasks = list(pending(inbox, status, existing, lambda _: {}, reports.append))
        self.assertEqual(len(tasks), 2)
        for n, task in zip([3, 8], tasks):
            self.assertIn(note(n), task["title"])
            self.assertIn("/tree/play-notes/" + PATH + note(n), task["body"])
        for message in ["Missing STATUS row · " + note(2), "Missing upload folder · " + note(7),
                        "Duplicate STATUS rows", "Duplicate bot issues", "missing note.json",
                        "missing clean.png", "Ledger only, no bot marker · " + note(4)]:
            self.assertIn(message, "\n".join(reports))
        # Closed markers persist. Repeating intake after filing must be a no-op.
        self.assertFalse(list(pending(inbox, status, existing + [issue(3), issue(8)],
                                      lambda _: self.fail("Read a known note"), reports.append)))
        with self.assertRaises(ValueError):
            list(pending({"truncated": True}, "", []))

    def test_payload_and_legacy(self):
        meta = {
            "target": {"meshName": "MP1-patio-lawns", "featureId": "middle-pool-north-lawn",
                       "ownerArea": "middle-pool", "ownerFile": "src/pilot/areas/MP1/patios.ts",
                       "partId": "lawn:piece", "instanceId": 0, "point": [-137, 0, 87]},
            "categories": ["Wrong level/height", "Missing object", "`\n@someone #1"],
            "capture": {"width": 753, "height": 1295, "orientation": "portrait",
                        "timeOfDay": "midday", "quality": "performance"},
            "camera": {"eyeHeightM": 1.62, "fov": 78, "focalLengthMm": 21.6},
            "comment": "Untrusted <!-- photo-note:other -->",
        }
        legacy = {"camera": {"fov": 62}, "viewport": {"width": 420, "height": 372},
                  "raycast": {"hits": [{"meshName": "old-mesh"}]}}
        new, old = list(pending(tree(1, 2), "", [], lambda f: meta if f["sha"] == "1" else legacy, lambda _: None))
        for value in ["middle-pool-north-lawn", "MP1-patio-lawns", "middle-pool", "patios.ts",
                      "lawn:piece", "Instance · `0`", "Wrong level/height", "Missing object", "753 × 1295",
                      "portrait", "1.62", "78", "21.6", "midday", "performance"]:
            self.assertIn(value, new["body"])
        self.assertNotIn("@someone", new["body"])
        self.assertNotIn("Untrusted", new["body"])
        self.assertEqual(new["body"].count("<!-- photo-note:"), 1)
        self.assertIn("old-mesh", old["body"])
        self.assertNotIn("420", old["body"])
        self.assertIn("62", old["body"])

    @patch("photo_note_intake.api")
    def test_immutable_json_and_bad_upload(self, api):
        api.side_effect = [{"content": base64.b64encode(b"bad").decode()},
                           {"content": base64.b64encode(json.dumps({"id": note(2)}).encode()).decode()}]
        reports = []
        result = list(pending(tree(1, 2), "", [], load_note, reports.append))
        self.assertEqual(len(result), 1)
        self.assertIn(note(2), result[0]["title"])
        self.assertIn("Invalid or mismatched", "\n".join(reports))
        api.assert_called_with("git/blobs/2")

    @patch("photo_note_intake.api")
    def test_refuse_local_filing_before_api_access(self, api):
        for env in ({}, {"GITHUB_ACTIONS": "false"}):
            with patch.dict("os.environ", env, clear=True):
                with self.assertRaisesRegex(SystemExit, "--file requires GitHub Actions"):
                    run(False)
        api.assert_not_called()

    @patch("photo_note_intake.api")
    @patch.dict("os.environ", {"GITHUB_ACTIONS": "true"})
    def test_dry_run_then_file_then_repeat(self, api):
        inbox = tree(123)
        raw = {"content": base64.b64encode(b'{"version":1}').decode()}
        api.side_effect = [inbox, [], raw, inbox, [], raw, {"html_url": "test/123"},
                           inbox, [issue(123, "closed")]]
        with patch("builtins.print"):
            run(True)
            self.assertFalse(any(call.kwargs for call in api.call_args_list))
            run(False)
            run(False)
        posts = [call for call in api.call_args_list if call.kwargs]
        self.assertEqual(len(posts), 1)
        self.assertEqual(posts[0].args, ("issues",))
        self.assertIn(f"<!-- photo-note:{note(123)} -->", posts[0].kwargs["body"])

    @patch("photo_note_intake.api")
    def test_all_pages(self, api):
        api.side_effect = [[issue(1)] * 100, [issue(2, "closed")]]
        self.assertEqual(list(issues())[-1], issue(2, "closed"))
        self.assertIn("page=2", api.call_args.args[0])


if __name__ == "__main__":
    unittest.main()
