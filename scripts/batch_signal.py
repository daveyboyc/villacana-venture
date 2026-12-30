"""Independent scheduled batch observer. Only the batch job has webhook secrets."""
from datetime import datetime, timedelta, timezone
import http.client
import json
import os
import re
from urllib.parse import quote, urlsplit

from next_batch import propose
from auto_merge import (ESCALATED, OWNER, REPO, collect, dependencies, history_for,
                        passed, repo, stuck, timestamp)

DECLARATION = re.compile(r"BATCH (batch/[a-z0-9][a-z0-9-]{0,31}) expected=([1-9][0-9]{0,2})")
IDLE = timedelta(hours=8)
SITE = "https://daveyboyc.github.io/villacana-venture/"
SESSION = re.compile(r"^Sessions: (https://(?:chatgpt\.com|claude\.ai|chat\.openai\.com)/[\w./-]+) "
                     r"(https://(?:chatgpt\.com|claude\.ai|chat\.openai\.com)/[\w./-]+)$", re.M)


def trackers(issues):
    found = {}
    for issue in issues:
        if "pull_request" in issue or issue["user"]["login"] != OWNER:
            continue
        body = (issue["body"] or "").strip()
        declarations = [line for line in body.splitlines() if line.startswith("BATCH ")]
        match = DECLARATION.fullmatch(declarations[0]) if len(declarations) == 1 else None
        if not match or match[1] in found:
            raise ValueError(f"Invalid or duplicate batch declaration on #{issue['number']}")
        found[match[1]] = (issue, int(match[2]))
    return found


def view(pr):
    # Only copy a camera URL on this project's site, never a session or arbitrary PR link.
    number = pr["number"]
    camera = re.search(re.escape(SITE) + rf"(?:pr-{number}/)?((?:afterlight|base)\?[^\s)<>]+)", pr["body"] or "")
    if pr["merged"]:
        return SITE + (camera[1] if camera else "afterlight")
    if pr["state"] == "closed":
        return f"https://github.com/{REPO}/pull/{number}"
    return f"{SITE}pr-{number}/" + (camera[1] if camera else "afterlight")


def progress(pr, now):
    if pr["merged"]:
        return "merged", "Check live delivery"
    if pr["state"] == "closed":
        return "closed", "No merge"
    history = history_for(pr["number"])
    labels = {label["name"].lower() for label in pr["labels"]}
    problem = stuck(pr, history)
    if problem or ESCALATED in labels:
        return "stuck", problem or "Resolve escalation"
    if "hold" in labels:
        return "held", "Resolve hold"
    parents = dependencies(pr)
    if parents is None:
        return "stuck", "Correct stack declaration"
    waiting = False
    for parent in sorted(parents):
        other = repo(f"pulls/{parent}")
        if other["state"] == "closed" and (not other["merged"] or other["base"]["ref"] != "main"):
            return "stuck", f"Resolve closed parent #{parent}"
        waiting |= not other["merged"]
        if other["merged"]:
            base, head = other["merge_commit_sha"], pr["head"]["sha"]
            if repo(f"compare/{base}...{head}?per_page=1")["merge_base_commit"]["sha"] != base:
                return "refresh", f"Integrate #{parent} from main and renew review"
    if passed(history, pr["head"]["sha"], now):
        if pr["mergeable"] is not True:
            return "open", "Wait for GitHub"
        if os.getenv("AUTOMERGE_ENABLED") == "true" and not waiting:
            base, head = pr["base"]["sha"], pr["head"]["sha"]
            if repo(f"compare/{base}...{head}?per_page=1")["merge_base_commit"]["sha"] != base:
                return "refresh", "Merge main, retest and renew review"
        return "passed", "Integrate parents first" if waiting else "Await integration"
    if history and history[-1][3] == pr["head"]["sha"]:
        if history[-1][2] == "FAIL":
            return "failed", "Builder to repair"
        if history[-1][2] == "PASS":
            return "waiting", "Wait 15 minutes from PASS"
    return "open", "Check READY and verify current head"


def reason_for(states, expected, merging, last_activity, now):
    if "stuck" in states or len(states) > expected:
        return "stuck"
    terminal = {"merged", "closed"}
    if not merging:
        terminal.add("passed")
    if len(states) == expected and set(states) <= terminal:
        return "done"
    if now - last_activity >= IDLE:
        return "idle"
    return None


def update_table(issue, batch, expected, rows):
    marker = f"<!-- villacana-status {batch} -->"
    lines = [marker, f"### {batch} · {len(rows)}/{expected} PRs", "",
             "| PR | State | Head | Updated UTC | Builder / reviewer | Next |",
             "|---|---|---|---|---|---|"]
    for pr, state, action in rows:
        sessions = SESSION.search((pr["body"] or "").replace("\r", ""))
        links = f"[Builder]({sessions[1]}) / [Reviewer]({sessions[2]})" if sessions else "Add Sessions line"
        lines.append(f"| #{pr['number']} | {state} | {pr['head']['sha'][:10]} | "
                     f"{pr['updated_at']} | {links} | {action} |")
    body = "\n".join(lines)
    path = f"issues/{issue['number']}/comments"
    for comment in collect(path):
        if comment["user"]["login"] == "github-actions[bot]" and comment["body"].startswith(marker):
            if comment["body"] != body:
                repo(f"issues/comments/{comment['id']}", method="PATCH", data={"body": body})
            return
    repo(path, method="POST", data={"body": body})


def signal(payload, labels):
    url, secret = os.getenv("WEBHOOK_URL"), os.getenv("WEBHOOK_SECRET")
    claim = "batch-signal/" + payload["batch"].split("/")[1]
    if not url or not secret or claim in labels:
        return
    target = urlsplit(url)
    if target.scheme != "https" or not target.hostname or target.username or target.fragment:
        raise ValueError("Expected an HTTPS webhook")
    payload["next_batch"] = propose() if payload["reason"] == "done" else []
    # Proposal lookup can take several seconds. Recheck PASS and membership
    # before consuming the batch's one notification.
    if payload["reason"] == "done":
        members = collect(f"issues?state=all&labels={quote(payload['batch'], safe='')}")
        if {i["number"] for i in members if "pull_request" in i} != {p["number"] for p in payload["prs"]}:
            return
        for item in payload["prs"]:
            current = repo(f"pulls/{item['number']}")
            if progress(current, datetime.now(timezone.utc))[0] != item["state"]:
                return
    # Repository label names are unique. Claim before I/O, including across
    # reruns or a lost HTTP response. A failed create must never send.
    repo("labels", method="POST", data={"name": claim, "color": "566573",
                                        "description": f"Webhook claimed: {payload['reason']}"})
    labels.add(claim)
    try:
        conn = http.client.HTTPSConnection(target.hostname, target.port, timeout=15)
        try:
            path = (target.path or "/") + ("?" + target.query if target.query else "")
            conn.request("POST", path, json.dumps(payload),
                         {"Authorization": f"Bearer {secret}", "Content-Type": "application/json",
                          "Idempotency-Key": f"{REPO}/{payload['batch']}"})
            if 200 <= conn.getresponse().status < 300:
                return
        finally:
            conn.close()
    except (OSError, ValueError, http.client.HTTPException):
        pass  # Never print a secret-bearing connection error or follow a redirect.
    raise RuntimeError(f"Check receiver before manual recovery of {claim}")


def observe(batch, issue, expected, labels, now):
    members = collect(f"issues?state=all&labels={quote(batch, safe='')}")
    numbers = sorted({item["number"] for item in members if "pull_request" in item})
    rows = []
    last_activity = timestamp(issue["created_at"])
    for number in numbers:
        pr = repo(f"pulls/{number}")
        if batch not in {label["name"] for label in pr["labels"]}:
            return  # Membership changed during pagination. Retry next sweep.
        rows.append((pr, *progress(pr, now)))
        last_activity = max(last_activity, timestamp(pr["updated_at"]))
    update_table(issue, batch, expected, rows)
    reason = reason_for([state for _, state, _ in rows], expected, os.getenv("AUTOMERGE_ENABLED") == "true",
                        last_activity, now)
    if reason:
        prs = [{"number": pr["number"], "title": pr["title"], "state": state, "view": view(pr)}
               for pr, state, _ in rows]
        signal({"batch": batch, "reason": reason, "expected": expected, "prs": prs}, labels)


def main():
    if os.getenv("BATCH_SIGNAL_ENABLED") != "true":
        return
    batches = trackers(collect("issues?state=open&labels=batch-tracker"))
    labels = {label["name"] for label in collect("labels")}
    now = datetime.now(timezone.utc)
    for batch, (issue, expected) in batches.items():
        observe(batch, issue, expected, labels, now)


if __name__ == "__main__":
    main()
