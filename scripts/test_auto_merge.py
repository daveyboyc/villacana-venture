"""Offline policy and API-order tests for auto_merge.py."""
from datetime import datetime, timedelta, timezone
import os
import unittest
from unittest.mock import patch

import auto_merge as gate

HEAD = "a" * 40
BASE = "b" * 40
PASS = f"## Independent verification\nPASS {HEAD}"
FAIL = f"## Independent verification\nFAIL {HEAD}"


def comment(i, body, user=gate.OWNER):
    return {"id": i, "updated_at": "2026-01-01T00:00:00Z", "user": {"login": user}, "body": body}


def candidate():
    return {
        "user": {"login": gate.OWNER}, "number": 7, "node_id": "PR_7", "title": "Feature", "body": "",
        "state": "open", "draft": False, "mergeable": True, "mergeable_state": "clean",
        "labels": [{"name": "automerge"}], "changed_files": 1,
        "head": {"repo": {"full_name": gate.REPO}, "sha": HEAD},
        "base": {"ref": "main", "sha": BASE},
    }


class Policy(unittest.TestCase):
    def test_latest_heading_wins(self):
        good = comment(10, PASS)
        self.assertTrue(gate.passed(gate.verdicts([comment(11, "notes"), good, comment(1, FAIL)]), HEAD))
        for body in (FAIL, PASS[:-1], PASS + "0", PASS + "\nWithdrawn", PASS.replace(HEAD, BASE),
                     PASS.replace("PASS", "NOT PASS"), "## Independent verification — withdrawn", PASS + "\n" + FAIL):
            with self.subTest(body=body):
                self.assertFalse(gate.passed(gate.verdicts([good, comment(11, body)]), HEAD))
        self.assertFalse(gate.passed(gate.verdicts([good, comment(11, PASS, "other")]), HEAD))
        self.assertFalse(gate.passed(gate.verdicts([comment(1, "quoted\n" + PASS)]), HEAD))
        self.assertFalse(gate.passed([], HEAD))

    def test_holds_and_identity(self):
        for label in ("Hold", "needs-villacana"):
            pr = candidate()
            pr["labels"].append({"name": label})
            self.assertFalse(gate.opted_in(pr))
        for change in ({"labels": []}, {"state": "closed"}, {"base": {"ref": "test"}},
                       {"head": {"repo": None}}, {"head": {"repo": {"full_name": "fork/repo"}}}):
            self.assertFalse(gate.opted_in(candidate() | change))

    def test_protected(self):
        for path in (".github/workflows/evidence.yml", "AGENTS.md", "sub/AGENTS.md",
                     "docs/WORKFLOW.md", "docs/AUTO_MERGE.md", "scripts/auto_merge.py",
                     "scripts/check_placement_changes.py", "scripts/placement_verification.py",
                     "scripts/faults/run.mjs", "scripts/faults/exceptions.json", "scripts/geometry_check.py"):
            self.assertTrue(gate.protected(path), path)

    def test_escalation(self):
        fails = [comment(i, FAIL) for i in range(3)]
        self.assertIsNone(gate.stuck(candidate(), gate.verdicts(fails[:2])))
        self.assertTrue(gate.stuck(candidate(), gate.verdicts(fails)))
        self.assertIsNone(gate.stuck(candidate(), gate.verdicts(fails + [comment(4, PASS)])))
        self.assertIsNone(gate.stuck(candidate(), gate.verdicts(fails[:2] + [comment(3, FAIL, "other")])))
        self.assertIsNone(gate.stuck(candidate() | {"mergeable": None}, []))
        self.assertTrue(gate.stuck(candidate() | {"mergeable": False, "mergeable_state": "dirty"}, []))
        self.assertTrue(gate.stuck(candidate() | {"labels": [{"name": "decision-needed"}]}, []))

    def test_real_reviewer_lines(self):
        # Verbatim decision lines and GitHub comment IDs from #819–825.
        cases = [
            (819, 8223677447, "**PASS** · #819 at head `230b35c2086609b232340415a76428c102c92f5a`"),
            (820, 8224495999, "**PASS** · #820 at head `665260053349a344599408e157e54ce49735390f`"),
            (821, 8224525659, "**FAIL** · #821 at head `a9d33dd69f4dd565bc53c42ca624c23c15b2deec`"),
            (821, 8225460098, "**PASS** · #821 at final head `5e778e65da89ebebb2fa58ff2a0ba40ef74831a5`"),
            (823, 8224698532, "**PASS** · #823 at head `fdb9c8b6ce205db9c231ee22a85dc48c807e792d`"),
            (824, 8224934104, "**PASS** · #824 at head `e0b7e5521ed06609ec21a7b82c7179ea76a09859`"),
            (825, 8226449448, "**PASS** · #825 at final head `54d11965234b5f6e37b3b9a2e48e753c2df07d10`"),
        ]
        for number, cid, line in cases:
            with self.subTest(pr=number, comment=cid):
                body = "## Independent verification\n\n" + line + "\n\n## What I checked\n\nEvidence."
                history = gate.verdicts([comment(cid, body)], number)
                self.assertEqual(history[0][2:], (line[2:6], line[-41:-1]))
                self.assertFalse(gate.passed(gate.verdicts([comment(cid, body)], 822), line[-41:-1]))
                for tail in ("\nWithdrawn", "\nFAIL", "\n" + HEAD):
                    self.assertFalse(gate.passed(gate.verdicts([comment(cid, body + tail)], number), line[-41:-1]))

    def test_wait_from_last_edit(self):
        edited = comment(1, PASS) | {"updated_at": "2026-12-30T14:00:00Z"}
        now = datetime(2026, 12, 30, 14, 15, tzinfo=timezone.utc)
        self.assertFalse(gate.passed(gate.verdicts([edited]), HEAD, now - timedelta(seconds=1)))
        self.assertTrue(gate.passed(gate.verdicts([edited]), HEAD, now))

    def test_both_dispatches_attempted_after_first_error(self):
        with patch.object(gate, "repo", side_effect=[RuntimeError(), None]) as post:
            with self.assertRaisesRegex(RuntimeError, "pages.yml"):
                gate.publish()
            self.assertEqual(post.call_count, 2)

    def test_pagination(self):
        with patch.object(gate, "repo", side_effect=[[comment(i, PASS) for i in range(100)], [comment(100, FAIL)]]):
            self.assertFalse(gate.passed(gate.history_for(7), HEAD))
        with patch.object(gate, "repo", return_value={"total_count": 2, "check_runs": [{}]}):
            with self.assertRaises(RuntimeError):
                gate.collect("checks", "check_runs")


class Sweep(unittest.TestCase):
    def setUp(self):
        self.pr = candidate()
        self.current = self.pr
        self.files = [{"filename": "src/feature.ts"}]
        self.runs, self.checks, self.statuses = [], [], []
        for i, (workflow, name) in enumerate(sorted(gate.required_jobs(["src/feature.ts"]))):
            success = {"status": "completed", "conclusion": "success", "head_sha": HEAD}
            link = {"number": 7, "base": {"sha": BASE}, "head": {"sha": HEAD}}
            self.runs.append(success | {"path": ".github/workflows/" + workflow, "event": "pull_request",
                                        "pull_requests": [link], "check_suite_id": i})
            self.checks.append(success | {"name": name, "app": {"slug": "github-actions"}, "check_suite": {"id": i}})
        self.comments = [comment(1, PASS)]
        self.latest = self.comments
        self.calls = []
        self.writes = []
        self.merge_base = BASE
        self.merged = True
        self.enterContext(patch.object(gate, "api", side_effect=self.request))
        self.enterContext(patch.dict(os.environ, {"GITHUB_SHA": BASE, "AUTOMERGE_ENABLED": "true"}))

    def request(self, path, **kwargs):
        name = path.removeprefix(f"/repos/{gate.REPO}/").split("?")[0]
        self.calls.append(name)
        if "method" in kwargs:
            self.writes.append((name, kwargs["data"]))
            return {"merged": True}
        if name == "pulls/7":
            return self.pr if self.calls.count(name) == 1 else self.current
        if name == "issues/7/comments":
            return self.comments if self.calls.count(name) == 1 else self.latest
        return {
            f"compare/{BASE}...{HEAD}": {"merge_base_commit": {"sha": self.merge_base}},
            "git/ref/heads/main": {"object": {"sha": BASE}},
            "pulls": [self.pr, candidate() | {"number": 8}],
            "pulls/5": {"base": {"ref": "main"}, "merged": self.merged},
            "pulls/7/files": self.files,
            "actions/runs": {"workflow_runs": self.runs, "total_count": len(self.runs)},
            f"commits/{HEAD}/check-runs": {"check_runs": self.checks, "total_count": len(self.checks)},
            f"commits/{HEAD}/status": {"statuses": self.statuses, "total_count": len(self.statuses)},
        }[name]

    def test_pinned_squash_last_read_and_one_merge_per_run(self):
        preview = next(c for c in self.checks if c["name"] == "deploy-preview")
        self.checks.append(preview | {"name": "remove-preview", "conclusion": "skipped"})
        gate.main()
        self.assertEqual(self.calls[-4:], ["issues/7/comments", "pulls/7/merge",
                                           "actions/workflows/pages.yml/dispatches",
                                           "actions/workflows/shared-indexes.yml/dispatches"])
        (path, data), pages, indexes = self.writes
        self.assertEqual(pages[1], {"ref": "main"})
        self.assertEqual(indexes[1], {"ref": "main"})
        self.assertEqual((path, data["sha"], data["merge_method"]), ("pulls/7/merge", HEAD, "squash"))

    def test_off(self):
        os.environ["AUTOMERGE_ENABLED"] = "false"
        gate.main()
        self.assertNotIn("pulls", self.calls)

    def test_stale_workflow_revision_and_disabled_switch(self):
        os.environ["GITHUB_SHA"] = "c" * 40
        self.assertFalse(gate.consider(7))
        os.environ["GITHUB_SHA"] = BASE
        os.environ["AUTOMERGE_ENABLED"] = "false"
        self.assertFalse(gate.consider(7))
        self.assertFalse(self.writes)

    def test_draft_only_marks_ready(self):
        self.pr.update(draft=True, mergeable_state="draft")
        self.assertFalse(gate.consider(7))
        [(path, data)] = self.writes
        self.assertEqual(path, "/graphql")
        self.assertIn("markPullRequestReadyForReview", data["query"])

    def test_withdrawal(self):
        self.latest = self.comments + [comment(2, FAIL)]
        self.assertFalse(gate.consider(7))
        self.assertEqual(self.calls[-1], "issues/7/comments")
        self.assertFalse(self.writes)

    def test_last_minute_changes(self):
        for change in ({"labels": []}, {"mergeable": None}, {"mergeable_state": "blocked"},
                       {"body": "Stacked on #5, merge #5 first"}, {"head": self.pr["head"] | {"sha": BASE}}):
            self.calls.clear()
            self.current = self.pr | change
            self.assertFalse(gate.consider(7))
        self.assertFalse(self.writes)

    def test_stacks(self):
        self.pr["body"] = "Stacked on #5, merge #4 first"
        self.assertFalse(gate.consider(7))
        self.pr["body"] = "Stacked on #5, merge #5 first"
        self.merged = False
        self.assertFalse(gate.consider(7))
        self.merged = True
        self.assertTrue(gate.consider(7))

    def test_old_base_and_squash_parent(self):
        self.pr["body"] = "Stacked on #5, merge #5 first"
        self.merge_base = "c" * 40
        self.assertFalse(gate.consider(7))
        self.merge_base = BASE
        self.runs[0]["pull_requests"][0]["base"]["sha"] = "d" * 40
        self.assertFalse(gate.consider(7))
        self.assertFalse(self.writes)

    def test_files(self):
        self.files[0]["previous_filename"] = "scripts/faults/run.mjs"
        self.assertFalse(gate.consider(7))
        self.files.clear()
        self.assertFalse(gate.consider(7))
        self.assertFalse(self.writes)

    def test_incomplete_or_unsuccessful_checks(self):
        def green():
            return gate.green(self.pr, ["src/feature.ts"], self.runs, self.checks, self.statuses)

        for change in ({"status": "in_progress"}, {"conclusion": "skipped"}, {"head_sha": BASE},
                       {"conclusion": "neutral"}, {"conclusion": "failure"}, {"conclusion": "cancelled"}):
            self.checks.append(self.checks[0] | change)
            self.assertFalse(green())
            self.checks.pop()
        self.statuses.append({"state": "pending"})
        self.assertFalse(green())
        self.statuses.clear()
        self.assertFalse(gate.green(self.pr, ["data/south_pool.json"], self.runs, self.checks, []))
        self.runs[0]["status"] = "queued"
        self.assertFalse(green())
        self.runs[0]["status"] = "completed"
        placement = next(c for c in self.checks if c["name"] == "placement-evidence")
        placement["app"] = {"slug": "unrelated"}
        self.assertFalse(green())
        self.checks.remove(placement)
        self.assertFalse(green())
        self.assertFalse(gate.consider(7))
        self.assertFalse(self.writes)

    def test_stuck_only_once(self):
        self.comments = [comment(i, FAIL) for i in range(3)]
        self.assertFalse(gate.consider(7))
        self.pr["labels"].append({"name": "needs-villacana"})
        self.assertFalse(gate.consider(7))
        self.assertEqual(self.writes, [("issues/7/labels", {"labels": ["needs-villacana"]})])


if __name__ == "__main__":
    unittest.main()
