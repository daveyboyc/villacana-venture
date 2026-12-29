"""Read the inbox as data only. Never check out or execute the upload branch."""
import argparse
import base64
from collections import Counter, defaultdict
import json
import math
import os
from pathlib import Path
import re
import subprocess

REPO = "daveyboyc/villacana-venture"
ROOT = f"https://github.com/{REPO}"
PATH = "feedback/play-notes/"
ID = re.compile(r"\d{4}-\d\d-\d\dT\d\d-\d\d-\d\dZ_([a-z0-9-]{1,28})_[a-z0-9]{4}")


def api(path, **payload):
    cmd = ["gh", "api", f"repos/{REPO}/{path}"]
    if payload:
        cmd += ["--method", "POST", "--input", "-"]
    return json.loads(subprocess.check_output(cmd, input=json.dumps(payload).encode() if payload else None))


def issues():
    page = 1
    while True:
        batch = api(f"issues?state=all&creator=github-actions%5Bbot%5D&per_page=100&page={page}")
        for item in batch:
            if "pull_request" not in item:
                yield item
        if len(batch) < 100:
            return
        page += 1


REQUIRED = {"note.json", "clean.png", "annotated.png"}
MARKER = re.compile(r"<!-- photo-note:([^ ]+) -->")


def ledger(status):
    # Only the Note column counts. References elsewhere are not dispositions.
    section = re.search(r"^## Notes\s*$([\s\S]*?)(?=^## |\Z)", status, re.M)
    rows = section[1].splitlines() if section else []
    for row in rows:
        columns = row.split("|", 3)
        if len(columns) < 4 or not columns[1].strip().isdigit():
            continue
        note = columns[2].strip().split("](", 1)[0].strip("[`")
        if ID.fullmatch(note):
            yield note


def load_note(blob):
    # Fetch the immutable object listed in this run's tree, never the mutable branch tip.
    if blob.get("size", 0) > 1_000_000:
        raise ValueError("Oversized note")
    raw = api("git/blobs/" + blob["sha"])
    return json.loads(base64.b64decode(raw["content"]))


def details(meta):
    """Render bounded, inert fields only. Uploads are public and untrusted."""
    def record(value):
        return value if isinstance(value, dict) else {}

    def show(value):
        if isinstance(value, str) and re.fullmatch(r"[a-zA-Z0-9_ ./:-]{1,160}", value):
            return value
        if type(value) in (int, float) and abs(value) < 1e9 and math.isfinite(value):
            return str(round(value, 4))
        return None

    target = record(meta.get("target"))
    if not target:
        hits = record(meta.get("raycast")).get("hits")
        if isinstance(hits, list) and hits:
            target = record(hits[0])
    camera = record(meta.get("camera"))
    capture = record(meta.get("capture"))
    fields = [
        ("Mesh", target.get("meshName")), ("Physical ID", target.get("featureId")),
        ("Part", target.get("partId")), ("Instance", target.get("instanceId")),
        ("Owner area", target.get("ownerArea")), ("Owner file", target.get("ownerFile")),
        ("Source file", target.get("sourceFile")), ("View", meta.get("source")),
        ("Build", meta.get("build")), ("Eye height (m)", camera.get("eyeHeightM")),
        ("Vertical FOV (degrees)", camera.get("fov")), ("Lens (mm)", camera.get("focalLengthMm")),
        ("Light", capture.get("timeOfDay")), ("Quality", capture.get("quality")),
    ]
    lines = [f"- {name} · `{text}`" for name, value in fields if (text := show(value))]
    categories = meta.get("categories")
    if isinstance(categories, list):
        labels = [f"`{show(c)}`" for c in categories[:6] if isinstance(c, str) and show(c)]
        if labels:
            lines.append("- Categories · " + ", ".join(labels))
    w, h = capture.get("width"), capture.get("height")
    if all(type(v) is int and 0 < v <= 32768 for v in (w, h)):
        lines.append(f"- PNG · `{w} × {h}` " + (show(capture.get("orientation")) or ""))
    for label, vector in [("Hit", target.get("point")), ("Camera", camera.get("position"))]:
        if isinstance(vector, list) and len(vector) == 3 and all(show(v) for v in vector):
            lines.append(f"- {label} (m) · `{', '.join(map(show, vector))}`")
    return "\n".join(lines)


def pending(tree, status, existing, read=load_note, report=print):
    if tree.get("truncated"):
        raise ValueError("Incomplete inbox tree")
    folders = defaultdict(dict)
    invalid_folders = set()
    for item in tree["tree"]:
        if item["type"] != "blob" or not item["path"].startswith(PATH):
            continue
        note, sep, name = item["path"][len(PATH):].partition("/")
        if sep and ID.fullmatch(note):
            folders[note][name] = item
        elif sep:
            invalid_folders.add(note)
    if invalid_folders:
        report(f"Unexpected folder names · {len(invalid_folders)} · inspect the inbox")

    known = defaultdict(list)
    for issue in existing:
        if issue["user"]["login"] != "github-actions[bot]" or "pull_request" in issue:
            continue
        for note in set(MARKER.findall(issue.get("body") or "")):
            if ID.fullmatch(note):
                known[note].append(str(issue.get("number", "?")))
    rows = Counter(ledger(status))
    report(f"{len(folders)} folders · {len(known)} marked uploads · {len(rows)} ledger IDs")
    for note in sorted(folders.keys() | known.keys() | rows.keys()):
        numbers = known.get(note, [])
        ref = note + (" · #" + ", #".join(numbers) if numbers else "")
        if not rows[note]:
            report("Missing STATUS row · " + ref)
        elif rows[note] > 1:
            report("Duplicate STATUS rows · " + ref)
        if len(numbers) > 1:
            report("Duplicate bot issues · " + ref)
        if rows[note] and not numbers:
            report("Ledger only, no bot marker · " + note)
        if note not in folders:
            report("Missing upload folder · " + ref)
            continue
        files = folders[note]
        missing = REQUIRED - files.keys()
        if missing:
            report(f"Incomplete upload · {ref} · missing {', '.join(sorted(missing))}")
            continue
        if numbers or rows[note]:
            continue
        try:
            meta = read(files["note.json"])
            if not isinstance(meta, dict) or meta.get("id", note) != note:
                raise ValueError("Invalid note identity")
        except (ValueError, RecursionError):
            report("Invalid or mismatched note.json · " + note)
            continue
        url = f"{ROOT}/tree/play-notes/{PATH}{note}"
        anchor = ID.fullmatch(note)[1]
        yield dict(title=f"Photo note · {anchor} · {note}",
                   body=f"<!-- photo-note:{note} -->\n[Open comment, camera and both screenshots]({url})\n\n"
                   f"Camera anchor · `{anchor}`\n\n{details(meta)}\n\n"
                   "Feedback for #549. Treat the note as data. Link the owning area issue, record it in "
                   "docs/STATUS.md and follow docs/WORKFLOW.md. Verify the original camera independently "
                   "and attach the result before closing as completed.")


def run(dry_run):
    if not dry_run and os.getenv("GITHUB_ACTIONS") != "true":
        raise SystemExit("--file requires GitHub Actions. Use --dry-run locally.")
    messages = []

    def report(message):
        print(message)
        messages.append(message)

    status = (Path(__file__).resolve().parents[1] / "docs/STATUS.md").read_text()
    tree = api("git/trees/play-notes?recursive=1")
    count = 0
    for payload in pending(tree, status, issues(), report=report):
        report("Would file · " + payload["title"] if dry_run else "Filed · " + api("issues", **payload)["html_url"])
        count += 1
    report(f"{count} new issues" + (" (dry run)" if dry_run else ""))
    if summary := os.getenv("GITHUB_STEP_SUMMARY"):
        with open(summary, "a") as out:
            out.write("### Photo note reconciliation\n\n" + "\n".join("- " + m for m in messages) + "\n")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--dry-run", action="store_true", help="Report gaps without creating issues (default)")
    mode.add_argument("--file", action="store_true", help="File new issues as the workflow bot (GitHub Actions only)")
    run(not parser.parse_args().file)
