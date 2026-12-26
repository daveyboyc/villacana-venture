#!/usr/bin/env python3
"""Wait until the newest live-site update has been published, before pushing anything else to gh-pages.

GitHub Pages publishes the whole gh-pages branch, which takes about five minutes, and every push cancels the
publish in progress. With several pull requests busy, previews kept the live site out of date for up to an hour.
So a push waits while the last "Deploy production" commit is still on its way out. Previews may cancel each other.

Never blocks for good: it gives up waiting after GH_PAGES_WAIT seconds (default 900), when that publish
has failed, or when GitHub cannot be asked. Outside GitHub Actions it does nothing.
"""
import json
import os
import sys
import time
import urllib.request

PRODUCTION = "Deploy production"


def must_wait(runs, tip):
    """runs: Pages publishes, newest first, each with sha, message, status, conclusion. tip: newest gh-pages commit."""
    newest = next((i for i, r in enumerate(runs) if r["message"].startswith(PRODUCTION)), None)
    unregistered = all(r["sha"] != tip["sha"] for r in runs)  # just pushed: its publish has not been listed yet
    if unregistered and tip["message"].startswith(PRODUCTION):
        return True
    if newest is None:
        return False
    since = runs[: newest + 1]  # every publish that contains the newest live-site update
    if any(r["conclusion"] == "success" for r in since):
        return False
    return unregistered or any(r["status"] != "completed" for r in since)


def ask(path):
    url = f"{os.environ['GITHUB_API_URL']}/repos/{os.environ['GITHUB_REPOSITORY']}/{path}"
    request = urllib.request.Request(url, headers={
        "Authorization": f"Bearer {os.environ['GITHUB_TOKEN']}", "Accept": "application/vnd.github+json"})
    with urllib.request.urlopen(request, timeout=30) as reply:
        return json.load(reply)


def look(branch):
    commit = ask(f"commits/{branch}")
    listed = ask(f"actions/runs?branch={branch}&event=dynamic&per_page=100")["workflow_runs"]
    runs = [{"sha": r["head_sha"], "message": (r.get("head_commit") or {}).get("message") or "",
             "status": r["status"], "conclusion": r["conclusion"]}
            for r in listed if r["path"].startswith("dynamic/pages/")]
    return runs, {"sha": commit["sha"], "message": commit["commit"]["message"]}


def main(branch):
    if not all(os.environ.get(k) for k in ("GITHUB_API_URL", "GITHUB_REPOSITORY", "GITHUB_TOKEN")):
        return
    limit = float(os.environ.get("GH_PAGES_WAIT", 900))
    pause = float(os.environ.get("GH_PAGES_POLL", 15))
    start, errors, said = time.monotonic(), 0, False
    while True:
        try:
            if not must_wait(*look(branch)):
                return
            errors = 0
        except Exception as e:  # noqa: BLE001 - a publish must not fail because this check could not run
            errors += 1
            print(f"Could not check the live site's publish: {e}", flush=True)
            if errors >= 3:
                return
        if time.monotonic() - start >= limit:
            print("The live site is still publishing; not waiting any longer.", flush=True)
            return
        if not said:
            print("Waiting for the live site to finish publishing.", flush=True)
            said = True
        time.sleep(pause)


if __name__ == "__main__":
    main(sys.argv[1])
