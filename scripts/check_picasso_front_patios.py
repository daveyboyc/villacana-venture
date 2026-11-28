#!/usr/bin/env python3
"""Consistency checks for Calle de Picasso's marked-out front patios
(data/picasso_front_patios.json, src/picasso-front-patios.ts).

Run:
  python3 scripts/check_picasso_front_patios.py
"""
import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def load(rel: str):
    return json.loads((ROOT / rel).read_text())


def main() -> None:
    data = load("data/picasso_front_patios.json")
    patios = data["patios"]
    assert len(patios) == 15, f"expected 15 patios, got {len(patios)}"

    ox, oz = data["frame"]["origin"]
    tx, tz = data["frame"]["toward"]
    length = math.hypot(tx - ox, tz - oz)
    ux, uz = (tx - ox) / length, (tz - oz) / length
    nx, nz = uz, -ux  # +o east toward car park

    ids = set()
    conf = load("data/confidence.json")["features"]

    for p in patios:
        pid = p["id"]
        assert pid not in ids, f"duplicate patio id {pid}"
        ids.add(pid)
        assert p["s1"] > p["s0"] + 1.0, f"{pid}: invalid span"
        assert p["oFront"] <= -1.0, f"{pid}: front edge {p['oFront']} too close to path (-0.9)"
        assert p["oBack"] < p["oFront"] - 0.5, f"{pid}: invalid depth"
        if "gate" in p:
            gs0, gs1 = p["gate"]
            assert p["s0"] <= gs0 < gs1 <= p["s1"], f"{pid}: gate outside patio span"
            assert gs1 - gs0 >= 0.9, f"{pid}: gate narrower than 0.9 m"
        for x, z in p["ring"]:
            o = (x - ox) * nx + (z - oz) * nz
            assert o <= -0.95, f"{pid}: vertex offset {o:.2f} encroaches on Calle de Picasso"
        fid = f"picasso_front_patios.json:{pid}"
        assert conf.get(fid, {}).get("level") == "inferred", f"{fid} must be marked inferred in data/confidence.json"

    # Non-overlapping along path s
    ordered = sorted(patios, key=lambda p: p["s0"])
    for a, b in zip(ordered, ordered[1:]):
        assert a["s1"] <= b["s0"] + 1e-6, f"patios overlap along s: {a['id']} ({a['s1']}) > {b['id']} ({b['s0']})"

    # Wired into 3D scene, 2D map and feature inventory
    slice_ts = (ROOT / "src/slice.ts").read_text()
    assert "addPicassoFrontPatios(scene)" in slice_ts, "slice.ts: layout patios not added"
    assert "addPicassoFrontPatioDetails(into)" in slice_ts, "slice.ts: detail patios not queued"
    assert "picassoFrontPatioRings()" in slice_ts, "slice.ts: patio wall rings not added to collision"
    assert "inPicassoFrontPatios" in slice_ts, "slice.ts: generated filler not suppressed"

    bp_ts = (ROOT / "src/blueprint.ts").read_text()
    assert "picassoFrontPatiosPlan()" in bp_ts, "blueprint.ts: patios not drawn on 2D map"
    assert "inPicassoFrontPatios" in bp_ts, "blueprint.ts: generated filler not suppressed on map"

    assign_py = (ROOT / "scripts/assign_photo_map.py").read_text()
    assert "picasso_front_patios.json" in assign_py, "assign_photo_map.py: patios not registered"

    print(f"OK: {len(patios)} Calle de Picasso front patios checked (clear of path, non-overlapping, wired & inferred)")


if __name__ == "__main__":
    main()
