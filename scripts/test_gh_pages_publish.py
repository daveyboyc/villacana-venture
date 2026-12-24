#!/usr/bin/env python3
"""Overlapping gh-pages publishes must all land. Runs the real scripts against a throwaway local repository."""
import os
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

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


if __name__ == "__main__":
    unittest.main()
