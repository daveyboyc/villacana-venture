#!/usr/bin/env python3
"""Shared restaurant props match the anchor-contract sockets they claim.

The committed glTF files are checked first. A rebuild goes to a temp directory
and is compared with those files, so a stale commit cannot be overwritten into a pass.
"""
import json
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from build_restaurant_props import build, glb_bounds  # noqa: E402

contract = json.loads((ROOT / "data" / "restaurant_anchor_contract.json").read_text())
manifest = json.loads((ROOT / "data" / "restaurant_asset_manifest.json").read_text())
errors = []

def check(ok, message):
    if not ok:
        errors.append(message)

check(manifest["contractVersion"] == contract["version"], "manifest contract version")
check(manifest["version"] == "0.1.0", "manifest version")
ids = [a["id"] for a in manifest["assets"]]
check(len(ids) == len(set(ids)), "prop ids unique")
by_kind = {}
for anchor in contract["anchors"]:
    by_kind.setdefault(anchor["kind"], []).append(anchor)

for asset in manifest["assets"]:
    path = ROOT / asset["file"]
    check(path.is_file(), asset["id"] + " file")
    if not path.is_file():
        continue
    mins, maxs = glb_bounds(path)
    size = [maxs[i] - mins[i] for i in range(3)]
    claimed = [asset["size"]["x"], asset["size"]["y"], asset["size"]["z"]]
    for got, want, axis in zip(size, claimed, "xyz"):
        check(abs(got - want) < 0.02, f"{asset['id']} {axis} {got:.3f} vs manifest {want:.3f}")
    check(abs(mins[1]) < 0.01, asset["id"] + " does not sit on y=0")
    for kind in asset["fitsAnchorKinds"]:
        anchors = by_kind.get(kind, [])
        check(anchors, f"{asset['id']} names unknown anchor kind {kind}")
        for anchor in anchors:
            socket = anchor["size"]
            # A swatch is a material sample, not a piece of furniture that must fit the socket box.
            if asset["kind"] == "material":
                continue
            if kind == "entrance":
                check(abs(size[0] - socket["x"]) < 0.05 and abs(size[1] - socket["y"]) < 0.05, f"{asset['id']} vs {anchor['id']}")
                continue
            for axis, key in enumerate("xyz"):
                check(size[axis] <= socket[key] + 0.02, f"{asset['id']} {key} exceeds {anchor['id']}")

with tempfile.TemporaryDirectory(prefix=".restaurant-prop-check-", dir=ROOT) as tmp:
    tmp_path = Path(tmp)
    build(tmp_path, tmp_path / "manifest.json")
    fresh = json.loads((tmp_path / "manifest.json").read_text())
    check(fresh == manifest, "committed manifest differs from a fresh build")
    for asset in manifest["assets"]:
        committed = (ROOT / asset["file"]).read_bytes()
        rebuilt = (tmp_path / Path(asset["file"]).name).read_bytes()
        check(committed == rebuilt, f"{asset['id']} glb differs from a fresh build")

if errors:
    print("\n".join(errors))
    sys.exit(1)
print(f"restaurant assets ok — {len(ids)} props against contract {contract['version']}")
