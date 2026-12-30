"""Offline policy and API-order tests for auto_merge.py."""
import os
import unittest
from unittest.mock import patch

import auto_merge as gate

HEAD = "a" * 40
BASE = "b" * 40
PASS = f"## Independent verification\nPASS {HEAD}"
FAIL = f"## Independent verification\nFAIL {HEAD}"


def comment(i, body, user=gate.OWNER):
    return {"id": i, "updated_at": str(i), "user": {"login": user}, "body": body}


def candidate():
    return {
        "number": 7, "node_id": "PR_7", "title": "Feature", "body": "",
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

    def test_webhook_optional(self):
        with patch.dict(os.environ, {}, clear=True), patch("http.client.HTTPSConnection") as connect:
            gate.notify(7, HEAD, "conflict")
            os.environ["WEBHOOK_URL"] = "https://example.invalid/alerts"
            gate.notify(7, HEAD, "conflict")
            connect.assert_not_called()
            os.environ["WEBHOOK_AUTH"] = "Bearer example"
            connect.return_value.getresponse.return_value.status = 204
            gate.notify(7, HEAD, "conflict")
            method, path, body, headers = connect.return_value.request.call_args.args
            self.assertEqual((method, path, headers["Authorization"]), ("POST", "/alerts", "Bearer example"))
            self.assertNotIn("Bearer", body)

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
            self.runs.append(success | {"path": ".github/workflows/" + workflow, "event": "pull_request",
                                        "pull_requests": [{"number": 7}], "check_suite_id": i})
            self.checks.append(success | {"name": name, "app": {"slug": "github-actions"}, "check_suite": {"id": i}})
        self.comments = [comment(1, PASS)]
        self.latest = self.comments
        self.calls = []
        self.writes = []
        self.switch = "true"
        self.merged = True
        self.enterContext(patch.object(gate, "api", side_effect=self.request))
        self.enterContext(patch.dict(os.environ, {"GITHUB_SHA": BASE, "MERGE_TOKEN": "test",
                                                  "WEBHOOK_URL": "", "WEBHOOK_AUTH": ""}))

    def request(self, path, **kwargs):
        name = path.removeprefix(f"/repos/{gate.REPO}/").split("?")[0]
        self.calls.append(name)
        if "method" in kwargs:
            self.assertTrue(kwargs["privileged"])
            self.writes.append((name, kwargs["data"]))
            return {"merged": True}
        if name == "pulls/7":
            return self.pr if self.calls.count(name) == 1 else self.current
        if name == "issues/7/comments":
            return self.comments if self.calls.count(name) == 1 else self.latest
        return {
            "actions/variables/AUTOMERGE_ENABLED": {"value": self.switch},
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
        self.assertEqual(self.calls[-2:], ["issues/7/comments", "pulls/7/merge"])
        [(path, data)] = self.writes
        self.assertEqual((path, data["sha"], data["merge_method"]), ("pulls/7/merge", HEAD, "squash"))

    def test_off(self):
        self.switch = "false"
        gate.main()
        self.assertNotIn("pulls", self.calls)

    def test_stale_workflow_revision_and_disabled_switch(self):
        os.environ["GITHUB_SHA"] = "c" * 40
        self.assertFalse(gate.consider(7))
        os.environ["GITHUB_SHA"] = BASE
        self.switch = "false"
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
