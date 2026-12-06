#!/usr/bin/env python3
"""Schema check for the restaurant anchor contract. Geometry is checked by scripts/test_restaurant_interiors.cjs."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
contract = json.loads((ROOT / "data/restaurant_anchor_contract.json").read_text())
errors = []

def check(ok, message):
    if not ok:
        errors.append(message)

check(contract.get("version") == "0.1.0", "contract version")
check(contract.get("units") == "metres", "units")
check(contract.get("status") == "layout-review", "status stays at the layout review gate")
check(contract["hosts"]["mass"] == "6364501UF1366S_part5", "host is the existing shell")
check(contract["hosts"]["terrace"] == "6364501UF1366S_part4", "terrace is the existing roof")
ids = [a["id"] for a in contract["anchors"]]
check(len(ids) == len(set(ids)), "anchor ids are unique")
for venue in contract["venues"]:
    check(venue["confidence"] == "inferred", f"{venue['id']} confidence")
    check("confirmed" not in json.dumps(venue), f"{venue['id']} must not say confirmed")
for anchor in contract["anchors"]:
    check(anchor["confidence"] in ("inferred", "placeholder"), anchor["id"])
    check(all(anchor["size"][k] > 0 for k in ("x", "y", "z")), anchor["id"] + " size")
needed = ["90miles.bar", "90miles.stage", "90miles.piano", "90miles.balcony", "enriques.bar", "enriques.dining", "enriques.terrace"]
needed += [f"90miles.table.{i}" for i in range(1, 6)]
needed += [f"enriques.table.{i}" for i in range(1, 5)]
needed += [f"enriques.stool.{i}" for i in range(1, 9)]
needed += [f"enriques.pendant.{i}" for i in range(1, 5)]
for item in needed:
    check(item in ids, "missing " + item)
check("concept-board map inset was not used" in " ".join(contract["notes"]), "map inset note")
if errors:
    print("\n".join(errors))
    sys.exit(1)
print(f"restaurant contract ok — {len(ids)} anchors, hosts {contract['hosts']['mass']}")
