"""Exercise real fast-forward and atomic pushes to disposable local repositories."""
from concurrent.futures import ThreadPoolExecutor
import os
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

import pilot_queue as q


def issue(blocked=0):
    return dict(state="open", assignees=[], labels=[{"name": "P1"}],
                issue_dependencies_summary={"blocked_by": blocked})


class QueueTest(unittest.TestCase):
    def setUp(self):
        temp = TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.addCleanup(os.chdir, os.getcwd())
        os.chdir(temp.name)
        q.git("init", "-q", "--bare", "remote")
        q.git("init", "-q", "-b", q.BASE, "source")
        os.chdir("source")
        q.git("config", "user.name", "Local test")
        q.git("config", "user.email", "test@example.invalid")
        q.git("commit", "-qm", "base", "--allow-empty")
        q.git("remote", "add", "origin", str(Path("../remote").resolve()))
        q.git("push", "-q", "origin", q.BASE)
        self.base = q.git("rev-parse", "HEAD")
        if self._testMethodName not in ("test_atomic", "test_manual"):
            q.initialize([])

    def test_manual(self):
        with self.assertRaisesRegex(RuntimeError, "initialize"):
            q.claim("../new")
        q.git("push", "-q", "origin", "HEAD:refs/heads/pilot/manual")
        rows = {n: issue() for n in (382, 383, 384, 399)}
        with patch.object(q, "issues", return_value=rows):
            q.initialize(["382=pilot/manual", "383=pilot/manual"])
            q.initialize([])
            q.claim("../new")
            self.assertEqual(set(q.snapshot()[2]["claims"]), {"382", "383", "399"})
            rows[383]["state"] = "closed"
            q.claim("../next")
            self.assertEqual(set(q.snapshot()[2]["claims"]), {"382", "384", "399"})

    def test_atomic(self):
        # Two writers read exactly the same initial state. Both request
        # different issue branches but the same resource.
        def attempt(n):
            key = str(n)
            state = dict(version=1, claims={key: {"resources": ["miguel"]}}, queue=[])
            return q.publish(None, state, [self.base + ":" + q.PREFIX + q.topic(n)])
        with ThreadPoolExecutor(2) as pool:
            results = list(pool.map(attempt, [383, 384]))
        self.assertEqual(sum(results), 1)
        refs, old, state = q.snapshot()
        winner = next(iter(state["claims"]))
        self.assertEqual(set(refs), {q.BASE, q.LEDGER, q.topic(winner)})
        rows = {383: issue(), 384: issue(), 385: issue(1), 399: issue()}
        self.assertEqual(list(q.choose(rows, refs, state["claims"])), [(399, ["paving"])])
        self.assertTrue(q.publish(old, state))
        self.assertFalse(q.publish(old, state))

    def test_claim(self):
        with patch.object(q, "issues", return_value={383: issue(), 384: issue(), 399: issue()}):
            q.claim("../first")
            q.claim("../second")
        self.assertEqual(set(q.snapshot()[2]["claims"]), {"383", "399"})
        os.chdir("../first")
        q.update("enter", [])
        with self.assertRaises(RuntimeError):
            q.update("reserve", ["paving"])
        os.chdir("../second")
        q.update("enter", [])
        self.assertEqual(q.snapshot()[2]["queue"], ["383", "399"])
        os.chdir("../first")
        q.update("leave", [])
        self.assertEqual(q.snapshot()[2]["queue"], ["399"])
        with patch.object(q, "api", return_value={"state": "closed"}):
            with self.assertRaises(q.subprocess.CalledProcessError):
                q.update("finish", [])
            q.git("push", "origin", "HEAD:" + q.PREFIX + q.BASE)
            q.git("push", "origin", "--delete", q.topic(383))
            q.update("finish", [])
        self.assertEqual(set(q.snapshot()[2]["claims"]), {"399"})

    def test_queued_merge(self):
        with patch.object(q, "issues", return_value={383: issue()}):
            q.claim("../work")
        os.chdir("../work")
        head = q.git("rev-parse", "HEAD")
        tree = q.git("rev-parse", "HEAD^{tree}")
        base = dict(repo={"full_name": q.REPO}, ref=q.BASE, sha=self.base)
        pr = dict(state="open", draft=False, mergeable=True, base=base,
                  head=dict(base, ref=q.topic(383), sha=head))
        review = Path("../review")
        review.write_text("HOLD")
        with self.assertRaisesRegex(RuntimeError, "reviewer C"):
            q.land(42, self.base, head, 2, review)
        review.write_text(f"SAFE FOR PILOT 42 {self.base} {head} {tree}")
        runs = [dict(path=".github/workflows/" + name, head_sha=head, id=1,
                     event="pull_request", conclusion="success") for name in q.CHECKS]
        merged = []

        def host(path, **fields):
            if path.startswith("actions/"):
                return {"workflow_runs": runs}
            if path == "pulls/42":
                return pr
            self.assertEqual(path, "pulls/42/merge")
            self.assertEqual(fields["sha"], head)
            self.assertEqual(q.snapshot()[2]["queue"], ["383"])
            q.git("push", "origin", "HEAD:" + q.PREFIX + q.BASE)
            merged.append(head)
            return dict(merged=True, sha=head)

        with patch.object(q, "api", side_effect=host), patch.object(q, "issues", return_value={383: issue()}):
            with patch.object(q, "check_pr", side_effect=[None, RuntimeError("stale")]):
                with self.assertRaisesRegex(RuntimeError, "stale"):
                    q.land(42, self.base, head, 2, review)
            self.assertEqual(merged, [])
            self.assertEqual(q.snapshot()[2]["queue"], [])
            q.land(42, self.base, head, 2, review)
        self.assertEqual(merged, [head])
        self.assertEqual(q.snapshot()[2]["queue"], [])

    def test_blocked_or_stale(self):
        with patch.object(q, "issues", return_value={383: issue(1)}):
            with self.assertRaises(RuntimeError):
                q.eligible("383")
        with patch.object(q, "git", return_value="docs/reviews/pilot/B0/overview.md"):
            self.assertEqual(q.check_files("base", "head", []), {"preview.yml", "evidence.yml"})
        q.git("branch", q.topic(383))
        with patch.object(q, "issues", return_value={383: issue()}):
            with self.assertRaisesRegex(RuntimeError, "Local branch"):
                q.claim("../first")
        self.assertEqual(set(q.refs()), {q.BASE, q.LEDGER})

    def test_middle_pool(self):
        rows = {n: issue() for n in (423, 424, 387, 408, 401)}
        def eligible(resources=()):
            claims = {"other": {"resources": resources}}
            return [n for n, _ in q.choose(rows, {}, claims)]
        self.assertEqual(eligible(), [423, 424, 401, 387, 408])
        self.assertEqual(eligible(["W2"]), [424, 401, 387])
        self.assertEqual(eligible(["S1"]), [423, 401, 408])
        for n in (423, 424):
            self.assertEqual(eligible(q.SCOPE[n].split()), [401])

    def test_dali_parking_details(self):
        rows = {n: issue() for n in (385, 389, 434)}
        rows[434]["labels"] = [{"name": "P2"}]
        road = {"385": {"resources": q.SCOPE[385].split()}}
        # The detail inventory can start alongside the road, but cannot take its files.
        self.assertEqual(list(q.choose(rows, {}, road)), [(434, ["D2P"])])
        self.assertEqual(list(q.choose(rows, {}, road, ["D2"])), [])
        details = {"434": {"resources": ["D2P"]}}
        self.assertEqual([n for n, _ in q.choose(rows, {}, details)], [385, 389])
        self.assertEqual(list(q.choose(rows, {}, {**road, **details})), [])

    def test_scope(self):
        for path in ["src/app.ts", "index.html", "src/pilot/scene/world.ts", "src/pilot/areas/W2/index.ts",
                     "public/pilot/areas/W2/tiles.png", "scripts/pilot_elena.cjs"]:
            with patch.object(q, "git", return_value=path), self.assertRaises(RuntimeError):
                q.check_files("base", "head", ["W1"])
        with patch.object(q, "git", return_value="src/pilot/scene/world.ts"):
            q.check_files("base", "head", ["src/pilot/scene/world.ts"])

    def test_gates(self):
        runs = [dict(path=".github/workflows/" + name, head_sha="candidate", id=1,
                     event="pull_request", conclusion="success") for name in q.CHECKS]
        q.check_ci(runs, "candidate")
        for bad in [runs[:-1], runs + [dict(runs[0], id=2, conclusion="failure")]]:
            with self.assertRaises(RuntimeError):
                q.check_ci(bad, "candidate")
        base = dict(repo={"full_name": q.REPO}, ref=q.BASE, sha=self.base)
        pr = dict(state="open", draft=False, mergeable=True, base=base,
                  head=dict(base, ref=q.topic(383), sha="candidate"))
        q.check_pr(pr, "383", self.base, "candidate")
        for bad in [dict(pr, base=dict(base, ref="main")), dict(pr, draft=True),
                    dict(pr, base=dict(base, sha="moved"))]:
            with self.assertRaises(RuntimeError):
                q.check_pr(bad, "383", self.base, "candidate")


if __name__ == "__main__":
    unittest.main()
