"""Offline tests for the independent batch observer."""
from datetime import datetime, timedelta, timezone
import json
import os
import unittest
from unittest.mock import patch

import batch_signal as batch
from test_auto_merge import BASE, HEAD, candidate

NOW = datetime(2026, 12, 30, 16, tzinfo=timezone.utc)
TRACKER = {"number": 818, "user": {"login": "daveyboyc"}, "body": "BATCH batch/eva expected=2",
           "created_at": NOW.isoformat()}
MEMBER = candidate() | {"labels": [{"name": "batch/eva"}], "merged": False, "updated_at": NOW.isoformat()}
HISTORY = [(1, (NOW - timedelta(minutes=15)).isoformat(), "PASS", HEAD)]


class Batches(unittest.TestCase):
    def test_declaration(self):
        self.assertEqual(batch.trackers([TRACKER]), {"batch/eva": (TRACKER, 2)})
        self.assertFalse(batch.trackers([TRACKER | {"user": {"login": "other"}}]))
        with self.assertRaises(ValueError):
            batch.trackers([TRACKER, TRACKER])
        for text in ("BATCH batch/eva expected=0", "batch/eva 2", "BATCH batch/eva&x expected=1"):
            with self.assertRaises(ValueError):
                batch.trackers([TRACKER | {"body": text}])

    def test_count_and_priority(self):
        def reason(states, merging=True, idle=0):
            return batch.reason_for(states, 2, merging, NOW - timedelta(hours=idle), NOW)

        self.assertIsNone(reason(["merged"]))
        self.assertIsNone(reason(["merged", "passed"]))
        self.assertIsNone(reason(["merged", "waiting"], False))
        self.assertEqual(reason(["merged", "passed"], False), "done")
        self.assertEqual(reason(["merged", "closed"], idle=10), "done")
        self.assertEqual(reason(["stuck"], idle=10), "stuck")
        self.assertEqual(reason(["merged", "closed", "closed"]), "stuck")
        self.assertIsNone(reason([], idle=7))
        self.assertEqual(reason([], idle=8), "idle")
        self.assertEqual(reason(["failed"], idle=9), "idle")

    def test_stacked_conflict_and_repair(self):
        pr = MEMBER | {"body": "Stacked on #821, merge #821 first"}
        with patch.object(batch, "history_for", return_value=HISTORY), patch.object(batch, "repo") as read:
            conflict = pr | {"mergeable": False, "mergeable_state": "dirty"}
            self.assertEqual(batch.progress(conflict, NOW)[0], "stuck")
            parent = {"merged": True, "state": "closed", "base": {"ref": "main"}, "merge_commit_sha": BASE}
            read.side_effect = [parent, {"merge_base_commit": {"sha": "old"}},
                                parent, {"merge_base_commit": {"sha": BASE}}]
            self.assertEqual(batch.progress(pr, NOW)[0], "refresh")
            repaired = pr | {"head": {"sha": "new"}}
            self.assertEqual(batch.progress(repaired, NOW)[0], "open")

    def test_switch_and_missing_secrets(self):
        with patch.dict(os.environ, {}, clear=True), patch.object(batch, "collect") as read, \
                patch.object(batch, "repo") as write:
            batch.main()
            read.assert_not_called()
            os.environ["WEBHOOK_URL"] = "https://example.invalid/"
            batch.signal({"batch": "batch/eva"}, set())
            write.assert_not_called()

    def test_single_status_table(self):
        sessions = "Sessions: https://chatgpt.com/c/abc https://claude.ai/code/session_123"
        rows = [(MEMBER | {"body": sessions}, "open", "Review")]
        with patch.object(batch, "collect", return_value=[]) as read, patch.object(batch, "repo") as write:
            batch.update_table(TRACKER, "batch/eva", 2, rows)
            body = write.call_args.kwargs["data"]["body"]
            self.assertIn("[Builder](https://chatgpt.com/c/abc)", body)
            self.assertIn("[Reviewer](https://claude.ai/code/session_123)", body)
            read.return_value = [{"id": 3, "body": body, "user": {"login": "github-actions[bot]"}}]
            batch.update_table(TRACKER, "batch/eva", 2, rows)
            self.assertEqual(write.call_count, 1)
            batch.update_table(TRACKER, "batch/eva", 2, [])
            self.assertEqual(write.call_args.kwargs["method"], "PATCH")

    def test_independent_sweep_and_durable_claim(self):
        self.enterContext(patch.object(batch, "propose", return_value=[{"issue": 637}]))
        labels = []
        members = [{"number": n, "pull_request": {}} for n in [8, 7]]
        def read(path):
            if path == "labels":
                return labels
            if path.startswith("issues?state=open"):
                return [TRACKER]
            self.assertEqual(path, "issues?state=all&labels=batch%2Feva")
            return members

        def request(path, **kwargs):
            if path == "labels":
                labels.append(kwargs["data"])
                return
            if path == "pulls/7":
                return MEMBER
            self.assertEqual(path, "pulls/8")
            return MEMBER | {"number": 8, "merged": True, "state": "closed",
                             "body": batch.SITE + "pr-8/afterlight?cam=E2A"}

        env = {"BATCH_SIGNAL_ENABLED": "true", "WEBHOOK_URL": "https://example.invalid/notify",
               "WEBHOOK_SECRET": "example"}
        with patch.dict(os.environ, env, clear=True), patch.object(batch, "collect", side_effect=read), \
                patch.object(batch, "repo", side_effect=request), patch.object(batch, "update_table"), \
                patch.object(batch, "history_for", return_value=[(1, "2020-01-01T00:00:00Z", "PASS", HEAD)]), \
                patch("http.client.HTTPSConnection") as connect:
            conn = connect.return_value
            conn.getresponse.return_value.status = 204
            batch.main()
            batch.main()
            conn.request.assert_called_once()
            method, path, data, headers = conn.request.call_args.args
            self.assertEqual((method, path, headers["Authorization"]), ("POST", "/notify", "Bearer example"))
            summary = json.loads(data)
            self.assertEqual((summary["batch"], summary["reason"]), ("batch/eva", "done"))
            self.assertEqual([p["number"] for p in summary["prs"]], [7, 8])
            self.assertEqual(summary["prs"][1]["view"], batch.SITE + "afterlight?cam=E2A")
            self.assertEqual(summary["next_batch"], [{"issue": 637}])
            self.assertEqual(len(labels), 1)

    def test_withdrawal_during_proposal_never_claims(self):
        env = {"WEBHOOK_URL": "https://example.invalid", "WEBHOOK_SECRET": "example"}
        payload = {"batch": "batch/test", "reason": "done", "prs": [{"number": 7, "state": "passed"}]}
        members = [{"number": 7, "pull_request": {}}]
        with patch.dict(os.environ, env), patch.object(batch, "propose", return_value=[]), \
                patch.object(batch, "collect", return_value=members), patch.object(batch, "history_for", return_value=[]), \
                patch.object(batch, "repo", return_value=MEMBER) as request:
            batch.signal(payload, set())
            request.assert_called_once_with("pulls/7")

    def test_ambiguous_delivery_does_not_repeat(self):
        labels = set()
        env = {"WEBHOOK_URL": "https://example.invalid", "WEBHOOK_SECRET": "example"}
        payload = {"batch": "batch/test", "reason": "idle", "prs": []}
        with patch.dict(os.environ, env), patch.object(batch, "repo") as claim, \
                patch("http.client.HTTPSConnection") as connect:
            conn = connect.return_value
            conn.getresponse.side_effect = TimeoutError()
            with self.assertRaises(RuntimeError):
                batch.signal(payload, labels)
            batch.signal(payload, labels)
            claim.side_effect = RuntimeError("duplicate label")
            with self.assertRaises(RuntimeError):
                batch.signal(payload, set())
            conn.request.assert_called_once()


if __name__ == "__main__":
    unittest.main()
