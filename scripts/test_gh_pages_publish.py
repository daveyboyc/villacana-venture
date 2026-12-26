#!/usr/bin/env python3
"""Overlapping gh-pages publishes must all land. Runs the real scripts against a throwaway local repository."""
import os
import shutil
import json
import subprocess
import tempfile
import threading
import unittest
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

from gh_pages_wait import must_wait

SCRIPTS = Path(__file__).resolve().parent
# Pushed by "someone else" between this run's checkout and its first push, as when a merge
# deploys the site while the PR's preview is being removed.
RIVAL = """#!/usr/bin/env bash
if [[ ! -e "{flag}" ]]; then
  touch "{flag}"
  git clone -q --branch gh-pages "{remote}" "{rival}"
  cd "{rival}" && {change}
  git add -A && git -c user.name=r -c user.email=r@example.com commit -qm rival && git push -q origin HEAD:gh-pages
fi
"""


class Publish(unittest.TestCase):
    def setUp(self):
        self.dir = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, self.dir)
        self.remote = self.dir / "server/owner/site.git"
        self.git("init", "-q", "--bare", "-b", "gh-pages", str(self.remote))
        self.env = {k: v for k, v in os.environ.items() if not k.startswith(("GITHUB_", "GIT_"))}
        self.env |= {"GITHUB_SERVER_URL": f"file://{self.dir}/server", "GITHUB_REPOSITORY": "owner/site", "GITHUB_SHA": "abcdef1234"}
        self.run_script("deploy_gh_pages.sh", build="old")
        self.run_script("deploy_gh_pages.sh", "pr-1", build="one")

    def git(self, *args):
        return subprocess.run(["git", *args], check=True, capture_output=True, text=True).stdout

    def start(self, script, *args, build="", env=None):
        """Starts a script from its own copy of the app with its own build, as each CI run has."""
        app = Path(tempfile.mkdtemp(dir=self.dir))
        shutil.copytree(SCRIPTS, app / "scripts", ignore=lambda _, names: [n for n in names if "gh_pages" not in n])
        (app / "dist").mkdir()
        (app / "dist/index.html").write_text(build)
        (app / f"dist/{build}.js").write_text(build)
        return subprocess.Popen(["bash", str(app / "scripts" / script), *args], env=self.env | (env or {}),
                                stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)

    def run_script(self, *args, **kw):
        p = self.start(*args, **kw)
        out = p.communicate(timeout=60)[0]
        self.assertEqual(p.returncode, 0, out)
        return out

    def rival(self, change):
        """An environment whose git lets a rival push in just before this run's first push."""
        hooks = self.dir / "hooks"
        hooks.mkdir()
        hook = hooks / "pre-push"
        hook.write_text(RIVAL.format(flag=self.dir / "done", remote=self.remote, rival=self.dir / "rival", change=change))
        hook.chmod(0o755)
        return {"GIT_CONFIG_COUNT": "1", "GIT_CONFIG_KEY_0": "core.hooksPath", "GIT_CONFIG_VALUE_0": str(hooks)}

    def site(self):
        names = self.git("-C", str(self.remote), "ls-tree", "-r", "--name-only", "gh-pages").split()
        return {n: self.git("-C", str(self.remote), "show", f"gh-pages:{n}") for n in names if not n.endswith(".nojekyll")}

    def test_deploy_beaten_by_a_preview_removal(self):
        out = self.run_script("deploy_gh_pages.sh", build="new", env=self.rival("rm -rf pr-1"))
        self.assertIn("trying again", out)
        self.assertEqual(self.site(), {"index.html": "new", "new.js": "new"})

    def test_removal_beaten_by_a_deploy(self):
        out = self.run_script("remove_gh_pages_preview.sh", "pr-1", env=self.rival("echo -n new > index.html"))
        self.assertIn("trying again", out)
        self.assertEqual(self.site(), {"index.html": "new", "old.js": "old"})

    def test_many_at_once(self):
        runs = [self.start("deploy_gh_pages.sh", build="new"), self.start("remove_gh_pages_preview.sh", "pr-1")]
        runs += [self.start("deploy_gh_pages.sh", f"pr-{n}", build=f"b{n}") for n in (2, 3)]
        for p in runs:
            out = p.communicate(timeout=60)[0]
            self.assertEqual(p.returncode, 0, out)
        want = {"index.html": "new", "new.js": "new"}
        for n in (2, 3):
            want |= {f"pr-{n}/index.html": f"b{n}", f"pr-{n}/b{n}.js": f"b{n}"}
        self.assertEqual(self.site(), want)

    def test_gives_up_when_the_push_can_never_work(self):
        hook = self.remote / "hooks/pre-receive"
        hook.parent.mkdir(exist_ok=True)
        hook.write_text("#!/bin/sh\nexit 1\n")
        hook.chmod(0o755)
        p = self.start("deploy_gh_pages.sh", build="new", env={"GH_PAGES_ATTEMPTS": "2"})
        self.assertIn("after 2 attempts", p.communicate(timeout=60)[0])
        self.assertNotEqual(p.returncode, 0)

    def github(self, answers):
        """A stand-in for GitHub: each look at the publishes gets the next answer; the last one repeats."""
        looks = []

        class Handler(BaseHTTPRequestHandler):
            def do_GET(self):
                if "/commits/" in self.path:
                    body = {"sha": "live", "commit": {"message": "Deploy production (1)"}}
                else:
                    status, conclusion = answers[min(len(looks), len(answers) - 1)]
                    looks.append(status)
                    body = {"workflow_runs": [{"head_sha": "live", "head_commit": {"message": "Deploy production (1)"}, "status": status,
                                               "conclusion": conclusion, "path": "dynamic/pages/pages-build-deployment"}]}
                self.send_response(200)
                self.end_headers()
                self.wfile.write(json.dumps(body).encode())

            def log_message(self, *_):
                pass

        server = HTTPServer(("127.0.0.1", 0), Handler)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        self.addCleanup(server.server_close)
        self.addCleanup(server.shutdown)
        return looks, {"GITHUB_API_URL": f"http://127.0.0.1:{server.server_port}", "GH_PAGES_POLL": "0.1", "no_proxy": "127.0.0.1"}

    def wait(self, env):
        env = self.env | {"GITHUB_TOKEN": "x"} | env
        return subprocess.run(["python3", str(SCRIPTS / "gh_pages_wait.py"), "gh-pages"], env=env, capture_output=True, text=True, timeout=30)

    def test_waits_for_the_live_site_then_goes(self):
        looks, env = self.github([("queued", None), ("in_progress", None), ("completed", "success")])
        out = self.wait(env)
        self.assertEqual((out.returncode, len(looks)), (0, 3), out)
        self.assertIn("Waiting for the live site", out.stdout)

    def test_stops_waiting_at_the_limit(self):
        _, env = self.github([("in_progress", None)])
        out = self.wait(env | {"GH_PAGES_WAIT": "0.3"})
        self.assertEqual(out.returncode, 0, out)
        self.assertIn("not waiting any longer", out.stdout)

    def test_goes_when_github_cannot_be_asked(self):
        out = self.wait({"GITHUB_API_URL": "http://127.0.0.1:9", "GH_PAGES_POLL": "0.1", "no_proxy": "127.0.0.1"})
        self.assertEqual(out.returncode, 0, out)
        self.assertIn("Could not check", out.stdout)


class MustWait(unittest.TestCase):
    """Runs are newest first: L is a live-site update, p a preview."""

    def check(self, want, *runs, tip=None):
        runs = [{"sha": str(i), "message": "Deploy production (a)" if k == "L" else "Deploy pr-1 (a)",
                 "status": "in_progress" if end is None else "completed", "conclusion": end} for i, (k, end) in enumerate(runs)]
        self.assertEqual(must_wait(runs, tip or runs[0]), want)

    def test_live_site_publishing(self):
        self.check(True, ("L", None), ("p", "cancelled"))

    def test_live_site_published(self):
        self.check(False, ("L", "success"))
        self.check(False, ("p", None), ("L", "success"))  # previews may cancel each other

    def test_a_later_publish_carries_the_update(self):
        self.check(True, ("p", None), ("L", "cancelled"))
        self.check(False, ("p", "success"), ("L", "cancelled"))

    def test_older_success_does_not_count(self):
        self.check(True, ("L", None), ("L", "success"))

    def test_failed_publish_does_not_block(self):
        self.check(False, ("L", "failure"))

    def test_push_not_listed_yet(self):
        live, preview = {"sha": "x", "message": "Deploy production (b)"}, {"sha": "x", "message": "Deploy pr-2 (b)"}
        self.check(True, ("p", "success"), ("L", "success"), tip=live)
        self.check(True, ("L", "cancelled"), tip=preview)
        self.check(False, ("L", "success"), tip=preview)

    def test_no_live_site_update_listed(self):
        self.check(False, ("p", None))


if __name__ == "__main__":
    unittest.main()
