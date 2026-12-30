"""Reproduce the #755 triage of the archived CSV. No scene or placement verdicts."""
import csv
import hashlib
import json
import math
import re
import sys
from collections import Counter
from pathlib import Path

coverage = Path("src/pilot/coverage")
houses = {}
for file, pr in (("northCourt", "790"), ("houseBlocks", "792/797"), ("northLanes", "796")):
    for part in set(re.findall(r'"(\d+UF1366[NS]_part\d+)"', (coverage / (file + ".ts")).read_text())):
        assert part not in houses, part
        houses[part] = pr


# Reconstruct post centres at the 2.5 m spacing in src/boundaries.ts.
fence = next(b for b in json.loads(Path("data/dali_cervantes.json").read_text())["barriers"]
             if b["id"] == "dali-west-fence")
posts = []
for (x, z), (u, v) in zip(fence["points"], fence["points"][1:]):
    length = math.hypot(u - x, v - z)
    for step in range(int(length / 2.5) + 1):
        t = 2.5 * step / length
        posts.append((x + t * (u - x), z + t * (v - z)))


def anchor(producer, species, x, z):
    source = json.dumps([producer, species, [x, z]], separators=(",", ":"))
    return "anchor:" + hashlib.sha256(source.encode()).hexdigest()[:24]


# Two exact matches in picassoTrees.ts. Other garden centres are insufficient.
garden = {
    anchor("addBackdropTrees", "tree", -70.8, -67.9),
    anchor("addBackdropTrees", "umbrella_pine", -63.8, -65.9),
}


def owner(row):
    key, producer, area = row["candidate"], row["producer"], row["area"]
    if key.startswith("base:building:"):
        part = key.split(":")[2].split("/")[0]
        if part == "6465301UF1366N_part4" and producer == "addBuildings":
            return "X3 hotel"
        return houses.get(part, "check porch")
    if producer == "area/boundary-reference/structure":
        centre = float(row["east"]), float(row["south"])
        assert min(math.dist(centre, post) for post in posts) < 0.01, key
        return "799 fence"
    if producer == "area/dali-frontages/detail" and "dali-frontages-details/dali-" in row["scene"]:
        return "799 plants"
    if area == "dali" and producer in ("addBackdropTrees", "area/dali-street/structure"):
        return "799 screen"
    if producer == "area/juan-gris-west-patios/detail":
        return "789"
    if area == "north-lanes":
        return "796 planting" if row["scene"].startswith("plant:") or key.startswith("anchor:") else "check Lisa"
    if area in ("barraka-beach", "paseo", "seaward-lanes"):
        return "798"
    if area in ("main-pool", "middle-pool", "north-pool", "eva"):
        return "hold palm" if key == "anchor:706d477adcb289b2801ef105" else "800"
    if key in ("base:objects.json:o5", "base:objects.json:o6", "base:objects.json:o29"):
        return "poolPlan rings"
    if key == "base:objects.json:main-pool-12":
        return "806 mainDeck"
    if key == "anchor:bc223527383a5c5e5f7f6992":
        return "806 disputed rail"
    if key in garden:
        return "795 garden"
    if area == "picasso":
        return "795 compare" if producer in ("addBackdropTrees", "planting", "area/picasso-car-park-details/detail") else "795 signs and patios"
    if producer == "addBackdropTrees":
        return "defer backdrop"
    return "check " + producer


with open("docs/coverage/geometry/gaps.csv", newline="") as source:
    rows = list(csv.DictReader(source))
assert len(rows) == len({r["candidate"] for r in rows}) == 1144
priority = [r for r in rows if r["priority"] == "1"]
assert len(priority) == 9 and all(owner(r) == "799 fence" for r in priority)
assert garden <= {r["candidate"] for r in rows}
for label, count in sorted(Counter(map(owner, rows)).items()):
    print(count, label)
    if label in sys.argv[1:]:
        for r in rows:
            if owner(r) == label:
                print("   ", r["candidate"], r["east"], r["south"], r["scene"])
