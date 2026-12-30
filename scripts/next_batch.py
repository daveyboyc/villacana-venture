"""Read-only proposal from #819, Elena order, photo tags and live GitHub claims."""
import json
from pathlib import Path
import re
import subprocess

from auto_merge import REPO, collect

ROOT = Path(__file__).resolve().parents[1]
AREA = {
    "elena": "Calle Elena and the tunnel", "middle-pool": "Middle pool", "south-pool": "South pool",
    "north-pool": "North pool", "eva": "Calle Eva", "cervantes": "Cervantes, away from the junction",
    "dali": "Calle Pintor Dalí", "seaward-lanes": "Jorge, Teodoro, Patricia, Silvia, Guillermo",
    "paseo": "Paseo", "barraka-beach": "Barraka and the beach", "main-pool": "Main pool",
    "north-lanes": "Loira, Bolivia, Alberto, Isabel", "picasso": "Picasso and the car park",
}
BLOCKED = {"blocked", "hold", "paused", "parked", "in-progress", "in progress", "under review",
           "needs-photos", "needs-evidence", "needs-villacana", "done", "completed", "wip"}
SOURCE = re.compile(r"(?:data|src|scripts)/[\w./-]+\.(?:ts|json|js|mjs|py|glb|jpg|png)\b")


def catalog():
    standard = (ROOT / "docs/ELENA_STANDARD.md").read_text()
    order = {name: int(rank) for rank, name in re.findall(r"^\| (\d+) \| ([^|]+) \|", standard, re.M)}
    ranking = (ROOT / "docs/reviews/gaps-755/README.md").read_text().split("## Next-section candidates")[1]
    briefs = {r["issue"]: r for r in json.loads((ROOT / "docs/coverage/whole-resort/repairs.json").read_text())}
    tags = json.loads((ROOT / "data/reference_tags.json").read_text())
    tracked = set(subprocess.check_output(
        ["git", "ls-tree", "-r", "--name-only", "HEAD", "--", "public/photos-ref"], cwd=ROOT, text=True
    ).splitlines())
    entries = {}
    for line in ranking.splitlines():
        if not re.match(r"^\| \d+ \| #", line):
            continue
        tier, ticket, state, title, photos, extra = (s.strip() for s in line.strip("|").split("|"))
        number = int(ticket[1:])
        if number not in briefs:
            entries[number] = {"eligible": False, "rank": (int(tier),), "files": []}
            continue
        brief = briefs[number]
        area = brief["area"]
        files = sorted(set(SOURCE.findall(brief["brief"] + " " + extra)))
        evidence = [f"IMG_{n}.jpg" for n in photos.split() if n.isdigit()]
        backed = bool(evidence) and all(
            f"public/photos-ref/{name}" in tracked and tags.get(name, {}).get("viewpoint") == "ground"
            and area in tags[name]["shows"] for name in evidence)
        view = re.search(r"https://daveyboyc.github.io/villacana-venture/afterlight\?[^)\s]+", brief["brief"])
        entries[number] = {
            "issue": number, "area": area, "title": title, "files": files, "photos": evidence,
            "view": view[0] if view else None,
            "eligible": state == "open" and backed and bool(files and view),
            "rank": (int(tier), order[AREA[area]], brief["rank"], number),
        }
    return entries


def labels(issue):
    return {item["name"].lower() for item in issue["labels"]}


def choose(entries, issues, claimed, reserved, limit=5):
    """Explicit requests first. Never guess that an unscoped new asset is disjoint."""
    available = {i["number"]: i for i in issues if "pull_request" not in i and i["state"] == "open"
                 and i["number"] not in claimed and not i["assignees"] and not labels(i) & BLOCKED}
    priority = sorted(n for n, issue in available.items() if "priority" in labels(issue))
    normal = sorted((n for n in available.keys() & entries.keys() if entries[n]["eligible"]),
                    key=lambda n: entries[n]["rank"])
    selected, busy, areas = [], set(reserved), set()
    for number in priority + [n for n in normal if n not in priority]:
        issue = available[number]
        item = entries.get(number)
        if item and not item["eligible"]:
            continue
        if not item:
            # A one-off request need not be an existing scenery gap.
            item = {"issue": number, "title": issue["title"], "area": None,
                    "files": [], "photos": [], "view": None}
        if item["area"] in areas or busy.intersection(item["files"]):
            continue
        if not item["files"] and selected:
            break
        proposal = {key: item[key] for key in ("issue", "title", "area", "files", "photos", "view")}
        proposal.update(priority=number in priority, url=f"https://github.com/{REPO}/issues/{number}")
        if number in priority:
            proposal["title"] = issue["title"]
        selected.append(proposal)
        busy.update(item["files"])
        areas.add(item["area"])
        if len(selected) == limit or not item["files"]:
            break
    return selected


def propose():
    entries = catalog()
    issues = collect("issues?state=open")
    claimed, reserved = set(), set()
    for pr in collect("pulls?state=all"):
        if pr["state"] != "open" and not pr["merged_at"]:
            continue
        # Include historical title links and the explicit protocol for new work.
        refs = re.findall(r"#(\d+)\b", pr["title"])
        refs += re.findall(r"^(?:Section:|Refs|Closes|Fixes)\s+#(\d+)\b", pr["body"] or "", re.I | re.M)
        claimed.update(map(int, refs))
        if pr["state"] == "open":
            for file in collect(f"pulls/{pr['number']}/files"):
                reserved.add(file["filename"])
                if "previous_filename" in file:
                    reserved.add(file["previous_filename"])
            for ref in map(int, refs):
                if ref in entries:
                    reserved.update(entries[ref]["files"])
    return choose(entries, issues, claimed, reserved)
