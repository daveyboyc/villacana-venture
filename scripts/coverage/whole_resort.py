"""Reproduce #762's whole-resort triage from the frozen gap list. Writes nothing."""
import csv
import hashlib
import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
GARDEN = "Picasso / hotel back garden"


def backdrop_id(row):
    # Same source key as base-inventory.cjs. CSV east/south are canopy centres.
    kind, x, z, *_ = row
    at = [int(v) if v == int(v) else v for v in (x, z)]
    key = json.dumps(["addBackdropTrees", kind, at], separators=(",", ":"))
    return "anchor:" + hashlib.sha256(key.encode()).hexdigest()[:24]


def group(row, roots):
    producer = row["producer"]
    x, z = float(row["east"]), float(row["south"])
    if producer == "addBackdropTrees":
        _, x, z, *_ = roots[row["candidate"]]
        if x < -80:
            if z < -46:
                return "North lanes / Loira hinterland"
            if z < 50:
                return "North Pool west perimeter" if x >= -240 else "Outer west grove beyond North Pool"
            return "Dalí west edge and hinterland" if z < 160 else "Coastal hinterland"
        if z < -86 or x < -33:
            return "Bolivia entrance / north court" if x < 36 else "Beyond north court"
        # Ground extents from X3/plan.ts and coverage/houseBlocks.ts.
        if x < 36:
            return GARDEN
        if 36 <= x < 72 and -46 <= z < -10:
            return "East row"
        if 36 <= x < 92 and -10 <= z < 50:
            return "Southeast row"
        return "Beyond east row"
    if producer in {"addBuildings", "addPorches", "addFacadeKit", "addShutters"}:
        if x < -33:
            return "Western porches / Juan Gris and interior lanes"
        if z < -86:
            return "North court hosts on main"
        return "East / southeast and hotel hosts on main"
    if producer == "planting":
        if x > -33:
            # #795 inherited the five cover anchors at the western edge.
            return "Picasso cover on main" if x < -30 else GARDEN
        if -110 < x < -40 and z < 42:
            return "Picasso west / Cervantes"
    if any(word in producer for word in ("gregorio", "lisa-shop", "loira", "picasso-entrance")):
        return "North lanes / entrance"
    if "picasso-" in producer or "cervantes" in producer:
        return "Picasso west / Cervantes"
    if producer in {"area/boundary-reference/structure", "area/dali-frontages/detail"}:
        return "Dalí / western boundary" if z > 50 else "North Pool west perimeter"
    if producer in {"addGardenWalls", "addGardenGates", "addPoolAccess", "addProps", "planting",
                    "addGroundPlan", "addMainPoolLawn", "addRoofFins", "area/raised-terraces/structure",
                    "area/middle-pool-south-gate/structure", "area/north-pool-frontages/detail",
                    "area/jorge-lane/structure"}:
        return "Pools / Eva / Jorge approaches"
    raise ValueError(row)


def main():
    trees = json.loads((ROOT / "data/backdrop.json").read_text())["trees"]
    roots = {backdrop_id(t): t for t in trees}
    with (ROOT / "docs/coverage/geometry/gaps.csv").open() as f:
        rows = [r for r in csv.DictReader(f) if r["area"] == "whole-resort"]
    assert len({r["candidate"] for r in rows}) == len(rows) == 862
    counts = Counter(group(r, roots) for r in rows)
    for place, n in counts.most_common():
        print(f"{n:3}  {place}")
    for r in rows:
        if group(r, roots) == GARDEN:
            print(r["candidate"], r["producer"], roots.get(r["candidate"], (r["east"], r["south"])))


if __name__ == "__main__":
    main()
