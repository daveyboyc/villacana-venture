#!/usr/bin/env python3
"""Cooperative queue for Villacana pilot agents. Run from the repository root."""
import argparse
import json
from pathlib import Path
import re
import secrets
import subprocess
import sys
import time

REPO = "daveyboyc/villacana-venture"
BASE = "pilot/afterlight-villacana"
LEDGER = "pilot/coordination"
PREFIX = "refs/heads/"
# Ordered within each GitHub priority. Each name is an exclusive edit scope.
SCOPE = {
    382: "baseline", 383: "W1 miguel", 384: "W2 miguel pool-gate",
    407: "dali-survey", 399: "paving", 400: "walls",
    423: "MP1 middle-pool pool-gate W2", 424: "MP2 middle-pool pool-gate S1",
    401: "plants",
    405: "surfaces", 411: "test-runner", 385: "D2 W1 W2 dali-survey",
    386: "E1 alberto", 387: "S1 pool-gate", 388: "P2 promenade",
    406: "assembly shadows sound", 408: "W2 pool-gate", 409: "W1 W2 plants",
    402: "joinery", 403: "surfaces paving", 404: "pools",
    434: "D2P",  # Isolated car park details. Reserve D2 separately before integration.
    410: "mobile", 389: "D2 promenade", 390: "E2 pool-gate",
    391: "S1 S2 D2", 392: "J2 S2 E2", 393: "B3 promenade",
    394: "L3 pools", 395: "M3 pools", 396: "X3 E1 E2 promenade",
    397: "N4 alberto", 398: "inventory",
}
CHECKS = {"preview.yml", "model-loop.yml", "evidence.yml"}


def require(ok, message):
    if not ok:
        raise RuntimeError(message)


def run(*args, data=None):
    return subprocess.run(args, input=data, text=True, stdout=subprocess.PIPE,
                          check=True).stdout.strip()


def git(*args, **kwargs):
    return run("git", *args, **kwargs)


def api(path, **fields):
    args = ["gh", "api", "repos/" + REPO + "/" + path]
    if fields:
        args += ["-X", "PUT", "--input", "-"]
    return json.loads(run(*args, data=json.dumps(fields) if fields else None))


def topic(n):
    return "pilot/issue-" + str(n)


def refs():
    return {ref[len(PREFIX):]: sha for sha, ref in
            (line.split() for line in git("ls-remote", "--heads", "origin",
                                          "refs/heads/pilot/*").splitlines())}


def fetch(branch):
    git("fetch", "-q", "--no-tags", "origin", PREFIX + branch)
    return git("rev-parse", "FETCH_HEAD")


def snapshot():
    remote = refs()
    old = fetch(LEDGER) if LEDGER in remote else None
    state = json.loads(git("show", "-s", "--format=%B", old)) if old else {
        "version": 1, "claims": {}, "queue": []}
    require(state["version"] == 1, "Unknown queue format")
    manual = [k for k, v in state["claims"].items() if "manual" in v]
    if manual:
        rows = issues()
        for key in manual:
            if rows.get(int(key), {}).get("state") == "closed":
                del state["claims"][key]
    return remote, old, state


def initialize(entries):
    remote, old, state = snapshot()
    if old:
        print("Queue already initialized")
        return
    rows = issues() if entries else {}
    for entry in entries:
        key, _, branch = entry.partition("=")
        require(key.isdecimal() and int(key) in SCOPE and str(int(key)) == key
                and int(key) in rows and branch in remote, "Expected tracked N=pilot/branch")
        if rows[int(key)]["state"] == "open":
            state["claims"][key] = dict(manual=branch, resources=SCOPE[int(key)].split())
    require(publish(None, state), "Concurrent initialization, inspect status")


def publish(old, state, extra=()):
    # Every competing writer creates a distinct sibling. A normal fast-forward
    # push can accept only one. Atomic mode also rejects its entire branch batch.
    state["nonce"] = secrets.token_hex(12)
    tree = git("mktree", data="")
    sha = git("commit-tree", tree, *(["-p", old] if old else []),
              data=json.dumps(state, sort_keys=True))
    try:
        git("push", "--atomic", "origin", sha + ":" + PREFIX + LEDGER, *extra)
    except subprocess.CalledProcessError:
        current = refs().get(LEDGER)
        if current == sha:
            return True
        if current == old:
            raise
        return False
    return True


def issues():
    rows = api("issues/381/sub_issues?per_page=100")
    require(len(rows) < 100, "Paginate tracker before claiming")
    return {row["number"]: row for row in rows}


def choose(rows, remote, claims, extra=()):
    excluded = {x for claim in claims.values() for x in claim["resources"]}
    for priority in ("P1", "P2", "P3"):
        for n, names in SCOPE.items():
            row = rows.get(n)
            if not row or row["state"] != "open" or row["assignees"]:
                continue
            labels = {label["name"] for label in row["labels"]}
            if priority not in labels or labels & {"blocked", "in-progress", "on hold"}:
                continue
            if row["issue_dependencies_summary"]["blocked_by"] != 0:
                continue
            if str(n) in claims or topic(n) in remote:
                continue
            resources = set(names.split()) | set(extra)
            if not resources & excluded:
                yield n, sorted(resources)


def preflight(directory, branch):
    path = Path(directory).resolve()
    require(path.parent.is_dir() and not path.exists(), "Choose a new path under an existing directory")
    require(not git("branch", "--list", branch), "Local branch already exists. Inspect it first")


def claim(directory, extra=()):
    for _ in range(12):
        remote, old, state = snapshot()
        require(old, "Coordinator must initialize the queue first")
        base = fetch(BASE)
        require(git("rev-parse", "HEAD") == base, "Start from the latest pilot HEAD")
        require(not git("status", "--porcelain"), "Start from a clean checkout")
        selection = next(choose(issues(), remote, state["claims"], extra), None)
        require(selection, "No eligible issue available")
        n, names = selection
        branch = topic(n)
        preflight(directory, branch)
        token = secrets.token_hex(12)
        marker = git("commit-tree", base + "^{tree}", "-p", base,
                     data=f"Reserve pilot issue #{n} ({token})")
        state["claims"][str(n)] = dict(marker=marker, base=base, resources=names)
        if not publish(old, state, [marker + ":" + PREFIX + branch]):
            continue
        print(f"Reserved #{n} on {branch} at {marker}. Resources: {names}", flush=True)
        git("worktree", "add", "-b", branch, directory, marker)
        print("Worktree:", Path(directory).resolve())
        return
    raise RuntimeError("Busy queue. Retry from the current pilot.")


def own(remote, state, cleanup=False):
    branch = git("branch", "--show-current")
    key = branch.removeprefix("pilot/issue-")
    require(key in state["claims"] and branch == topic(key), "No claim for this worktree")
    marker = state["claims"][key]["marker"]
    git("merge-base", "--is-ancestor", marker, "HEAD")
    if not cleanup:
        require(remote.get(branch) == git("rev-parse", "HEAD"), "Push your latest issue HEAD first")
        require(not git("status", "--porcelain"), "Uncommitted changes")
    return key


def update(action, extra):
    for _ in range(12):
        remote, old, state = snapshot()
        key = own(remote, state, action in ("leave", "finish"))
        queue = state["queue"]
        if action == "reserve":
            require(extra, "Specify --resource NAME")
            others = {r for k, c in state["claims"].items() if k != key for r in c["resources"]}
            require(not others.intersection(extra), "Resource busy. Do not edit it")
            claim = state["claims"][key]
            claim["resources"] = sorted(set(claim["resources"]).union(extra))
        elif action == "enter":
            if key in queue:
                return
            queue.append(key)
        else:
            if key in queue:
                queue.remove(key)
            if action == "finish":
                require(api("issues/" + key)["state"] == "closed", "Verify deployment and close issue first")
                target = fetch(BASE)
                git("merge-base", "--is-ancestor", "HEAD", target)
                if topic(key) in remote:
                    git("merge-base", "--is-ancestor", fetch(topic(key)), target)
                del state["claims"][key]
        if publish(old, state):
            return
    raise RuntimeError("Retry ledger update")


def check_pr(pr, key, base, head):
    require(pr["base"]["repo"]["full_name"] == REPO and pr["base"]["ref"] == BASE
            and pr["base"]["sha"] == base and pr["head"]["sha"] == head
            and pr["head"]["repo"]["full_name"] == REPO and pr["head"]["ref"] == topic(key)
            and pr["state"] == "open" and not pr["draft"] and pr["mergeable"] is True,
            "PR is stale, draft, wrong target or not mergeable")


def check_ci(runs, head, required=CHECKS):
    for workflow in required:
        matches = [r for r in runs if r["path"] == ".github/workflows/" + workflow
                   and r["head_sha"] == head and r["event"] == "pull_request"]
        require(matches and max(matches, key=lambda r: r["id"])["conclusion"] == "success",
                "Missing or unsuccessful CI: " + workflow)


def check_files(base, head, resources):
    paths = git("diff", "--name-only", "--no-renames", base, head).splitlines()
    for path in filter(None, paths):
        require(path in ("vite.config.ts", "docs/PILOT.md", "pilot.html") or
                path.startswith(("src/pilot/", "public/pilot/", "scripts/pilot_", "docs/reviews/pilot/")),
                "Outside pilot scope: " + path)
        if path.startswith(("src/pilot/areas/", "public/pilot/areas/")):
            needed = path.split("/")[3]
        elif path.startswith(("src/pilot/", "public/pilot/", "scripts/pilot_")) or path in (
                "pilot.html", "vite.config.ts", "docs/PILOT.md", "docs/reviews/pilot/RESORT_PRD.md",
                "docs/reviews/pilot/area-queue.csv"):
            needed = path
        else:
            continue
        require(needed in resources, "Reserve before editing: " + needed)

    # model-loop.yml runs only for source or script changes in the pilot allowlist.
    if not any(p.startswith(("src/", "scripts/")) for p in paths):
        return CHECKS - {"model-loop.yml"}
    return CHECKS


def eligible(key):
    issue = issues().get(int(key))
    require(issue and issue["state"] == "open" and issue["issue_dependencies_summary"]["blocked_by"] == 0
            and not {"blocked", "on hold"}.intersection(x["name"] for x in issue["labels"]),
            "Issue closed, removed from tracker or blocked")


def land(pr_number, base, head, timeout, review):
    # Caller supplies exact hashes from independent reviewer C. No approval
    # is inferred from the existence of a PR or from a passing build.
    path = "pulls/" + str(pr_number)
    remote, _, state = snapshot()
    key = own(remote, state)
    require(base == remote[BASE] and head == git("rev-parse", "HEAD"), "Refresh review")
    fetch(BASE)
    git("merge-base", "--is-ancestor", base, head)
    tree = git("rev-parse", head + "^{tree}")
    expected = f"SAFE FOR PILOT {pr_number} {base} {head} {tree}"
    require(review and Path(review).read_text().split("\n")[0] == expected,
            "Fresh reviewer C decision required: " + expected)
    eligible(key)
    required = check_files(base, head, state["claims"][key]["resources"])
    check_pr(api(path), key, base, head)
    check_ci(api("actions/runs?event=pull_request&head_sha=" + head +
                 "&per_page=100")["workflow_runs"], head, required)
    update("enter", [])
    try:
        deadline = time.monotonic() + timeout
        while True:
            remote, _, state = snapshot()
            require(own(remote, state) == key and key in state["queue"], "Lost queue entry")
            require(remote[BASE] == base, "Pilot advanced. Refresh branch, CI and review")
            if state["queue"][0] == key:
                break
            require(time.monotonic() < deadline, "Queue timeout")
            time.sleep(5)
        check_ci(api("actions/runs?event=pull_request&head_sha=" + head +
                     "&per_page=100")["workflow_runs"], head, required)
        eligible(key)
        check_pr(api(path), key, base, head)
        result = api(path + "/merge", sha=head, merge_method="merge")
        require(result["merged"], "Merge declined")
        print("Merged", result["sha"], flush=True)
        require(git("rev-parse", fetch(BASE) + "^{tree}") == git("rev-parse", head + "^{tree}"),
                "Unexpected merged tree. Inspect before closing")
    finally:
        update("leave", [])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["init", "status", "claim", "reserve", "land", "leave", "finish"])
    parser.add_argument("--manual", action="append", default=[])
    parser.add_argument("--path")
    parser.add_argument("--resource", action="append", default=[])
    parser.add_argument("--pr", type=int)
    parser.add_argument("--reviewed-base")
    parser.add_argument("--reviewed-head")
    parser.add_argument("--review", help="Path to independent reviewer C report outside the worktree")
    parser.add_argument("--timeout", type=int, default=600)
    args = parser.parse_args()
    require(not git("rev-parse", "--show-prefix"), "Run from the checkout root")
    for flags in ([], ["--push"]):
        url = git("remote", "get-url", *flags, "--all", "origin")
        require(url.removesuffix(".git") in ["https://github.com/" + REPO, "git@github.com:" + REPO],
                "Use the Villacana origin for both fetch and push")
    if args.action == "init":
        initialize(args.manual)
    elif args.action == "status":
        remote, old, state = snapshot()
        require(old, "Queue has not been initialized")
        print(json.dumps(state, indent=2))
        print("Eligible in priority order")
        for n, resources in choose(issues(), remote, state["claims"]):
            print(n, *resources)
    elif args.action == "claim":
        require(args.path, "Supply --path for a new isolated worktree")
        claim(args.path, args.resource)
    elif args.action == "land":
        require(args.pr and all(re.fullmatch("[0-9a-f]{40}", s or "") for s in
                                (args.reviewed_base, args.reviewed_head)), "Supply PR and both reviewed SHAs")
        land(args.pr, args.reviewed_base, args.reviewed_head, args.timeout, args.review)
    else:
        update(args.action, args.resource)


if __name__ == "__main__":
    try:
        main()
    except (RuntimeError, subprocess.CalledProcessError) as error:
        sys.exit(str(error))
