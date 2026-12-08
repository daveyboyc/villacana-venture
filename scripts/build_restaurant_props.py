#!/usr/bin/env python3
"""Shared restaurant props as glTF 2.0 binary files.

Procedural stand-ins for the anchor contract. They are not fitted into the scene.
Venue bars, the piano and the pendants are not built here. Metres, y up, origin on the floor.
Rebuild with this script; do not edit the .glb files. No photograph is used as a texture.
"""
import json
import struct
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import build_north_pool_kit as kit  # noqa: E402

kit.MATERIALS.update({
    "timber": ("#8a6244", 0.72, 0.02),
    "timber_dark": ("#4a3428", 0.66, 0.04),
    "metal": ("#9aa3a8", 0.32, 0.62),
    "seat": ("#3e3a36", 0.82, 0.0),
    "terracotta": ("#b07858", 0.88, 0.0),
    "plaster": ("#e4dfd6", 0.92, 0.0),
    "ceiling_dark": ("#2c2926", 0.9, 0.0),
    "ceiling_cream": ("#f3efe4", 0.9, 0.0),
    "frame": ("#f4f1ea", 0.7, 0.02),
    "planter": ("#d9d4cc", 0.84, 0.0),
    "soil": ("#5c4636", 0.95, 0.0),
})

OUT = ROOT / "public" / "models" / "restaurant"


def box(asset, material, centre, size):
    asset.part(material).add_box(centre, size)


def bounds_of(asset):
    xs, ys, zs = [], [], []
    for part in asset.parts.values():
        for x, y, z in part.positions:
            xs.append(x)
            ys.append(y)
            zs.append(z)
    return {
        "x": round(max(xs) - min(xs), 4),
        "y": round(max(ys) - min(ys), 4),
        "z": round(max(zs) - min(zs), 4),
        "minY": round(min(ys), 4),
    }


def dining_table():
    asset = kit.AssetBuilder("dining-table")
    box(asset, "timber", (0, 0.73, 0), (0.8, 0.04, 0.8))
    for x in (-0.32, 0.32):
        for z in (-0.32, 0.32):
            box(asset, "timber_dark", (x, 0.345, z), (0.06, 0.69, 0.06))
    return asset


def dining_chair():
    asset = kit.AssetBuilder("dining-chair")
    box(asset, "timber", (0, 0.45, 0.02), (0.42, 0.04, 0.42))
    box(asset, "timber", (0, 0.74, -0.18), (0.42, 0.5, 0.04))
    for x in (-0.16, 0.16):
        for z in (-0.14, 0.16):
            box(asset, "timber_dark", (x, 0.22, z), (0.04, 0.44, 0.04))
    return asset


def bar_stool():
    asset = kit.AssetBuilder("bar-stool")
    box(asset, "seat", (0, 0.725, 0), (0.4, 0.05, 0.4))
    box(asset, "metal", (0, 0.35, 0), (0.06, 0.7, 0.06))
    box(asset, "metal", (0, 0.18, 0), (0.32, 0.02, 0.32))
    return asset


def rail_segment():
    asset = kit.AssetBuilder("rail-segment")
    box(asset, "metal", (-0.48, 0.525, 0), (0.04, 1.05, 0.04))
    box(asset, "metal", (0.48, 0.525, 0), (0.04, 1.05, 0.04))
    box(asset, "metal", (0, 1.03, 0), (1.0, 0.04, 0.04))
    box(asset, "metal", (0, 0.55, 0), (0.92, 0.03, 0.02))
    return asset


def window_bay():
    asset = kit.AssetBuilder("window-bay")
    box(asset, "frame", (0, 1.1, 0), (1.2, 0.08, 0.08))
    box(asset, "frame", (0, 2.16, 0), (1.2, 0.08, 0.08))
    box(asset, "frame", (-0.56, 1.1, 0), (0.08, 2.2, 0.08))
    box(asset, "frame", (0.56, 1.1, 0), (0.08, 2.2, 0.08))
    box(asset, "frame", (0, 1.1, 0), (0.06, 2.04, 0.05))
    return asset


def door_bay():
    asset = kit.AssetBuilder("door-bay")
    box(asset, "frame", (0, 2.16, 0), (1.4, 0.08, 0.08))
    box(asset, "frame", (-0.66, 1.1, 0), (0.08, 2.2, 0.08))
    box(asset, "frame", (0.66, 1.1, 0), (0.08, 2.2, 0.08))
    return asset


def planter():
    asset = kit.AssetBuilder("planter")
    box(asset, "planter", (0, 0.2, 0), (0.8, 0.4, 0.4))
    box(asset, "planter", (0, 0.42, 0), (0.86, 0.06, 0.46))
    box(asset, "soil", (0, 0.38, 0), (0.66, 0.04, 0.28))
    return asset


def swatch(name, material, size):
    asset = kit.AssetBuilder(name)
    sx, sy, sz = size
    box(asset, material, (0, sy / 2, 0), size)
    return asset


ASSETS = [
    ("dining-table", dining_table, "table", ["table"], "Socket size of the table anchors. A plain timber table, not a measured piece."),
    ("dining-chair", dining_chair, "chair", [], "Companion to the table. No contract anchor fixes this size."),
    ("bar-stool", bar_stool, "stool", ["stool"], "Matches the stool socket: 0.40 m wide, seat top at 0.75 m."),
    ("rail-segment", rail_segment, "rail", [], "One metre of terrace rail, 1.05 m high. The greybox rails are generated runs, not this mesh."),
    ("window-bay", window_bay, "window-bay", [], "Reusable frame. Bay rhythm is not taken from the concept board."),
    ("door-bay", door_bay, "door-bay", ["entrance"], "Outer size matches the 1.40 × 2.20 m entrance socket. Depth is the frame, not the wall."),
    ("planter", planter, "planter", [], "Shared planter. Not placed on the terrace in this round."),
    ("terracotta-tile", lambda: swatch("terracotta-tile", "terracotta", (1, 0.02, 1)), "material", [], "Procedural tile swatch for the contract material terracotta_tile. Not a photograph of either floor."),
    ("wall-plaster", lambda: swatch("wall-plaster", "plaster", (1, 1, 0.05)), "material", [], "Shared plaster swatch for the contract material wall_plaster."),
    ("ceiling-dark", lambda: swatch("ceiling-dark", "ceiling_dark", (1, 0.02, 1)), "material", [], "Swatch for ceiling_dark. 90 Miles direction, placeholder."),
    ("ceiling-cream", lambda: swatch("ceiling-cream", "ceiling_cream", (1, 0.02, 1)), "material", [], "Swatch for ceiling_cream. Enrique direction, placeholder."),
]


def manifest_entry(name, asset, kind, kinds, note):
    size = bounds_of(asset)
    return {
        "id": name,
        "file": f"public/models/restaurant/{name}.glb",
        "kind": kind,
        "fitsAnchorKinds": kinds,
        "size": {"x": size["x"], "y": size["y"], "z": size["z"]},
        "floorContact": size["minY"] == 0,
        "confidence": "placeholder",
        "notes": note,
    }


def build(out_dir=None, manifest_path=None):
    out = Path(out_dir) if out_dir else OUT
    out.mkdir(parents=True, exist_ok=True)
    entries = []
    for name, factory, kind, kinds, note in ASSETS:
        asset = factory()
        asset.export_glb(out / f"{name}.glb")
        entries.append(manifest_entry(name, asset, kind, kinds, note))
    document = {
        "version": "0.1.0",
        "contract": "data/restaurant_anchor_contract.json",
        "contractVersion": json.loads((ROOT / "data" / "restaurant_anchor_contract.json").read_text())["version"],
        "units": "metres",
        "axis": "+z forward, y up, origin on the floor. Project yaw 0 looks north; these meshes face local +z.",
        "note": "Shared props and material swatches for review. They are not added to the resort scene. Venue-specific bars, the piano and the pendants wait for layout approval. No concept-board or website image is baked in.",
        "assets": entries,
    }
    path = Path(manifest_path) if manifest_path else ROOT / "data" / "restaurant_asset_manifest.json"
    path.write_text(json.dumps(document, indent=2) + "\n")
    print(f"wrote {len(entries)} restaurant props")
    return document


def glb_bounds(path: Path):
    data = path.read_bytes()
    if data[:4] != b"glTF":
        raise SystemExit(f"{path} is not a glb")
    version = struct.unpack_from("<I", data, 4)[0]
    if version != 2:
        raise SystemExit(f"{path} is glTF {version}")
    chunk_len, chunk_type = struct.unpack_from("<II", data, 12)
    if chunk_type != 0x4E4F534A:
        raise SystemExit(f"{path} first chunk is not JSON")
    document = json.loads(data[20:20 + chunk_len])
    mins = [1e9, 1e9, 1e9]
    maxs = [-1e9, -1e9, -1e9]
    found = False
    for accessor in document.get("accessors", []):
        if accessor.get("type") != "VEC3" or "min" not in accessor:
            continue
        found = True
        for i in range(3):
            mins[i] = min(mins[i], accessor["min"][i])
            maxs[i] = max(maxs[i], accessor["max"][i])
    if not found:
        raise SystemExit(f"{path} has no positions")
    return mins, maxs


if __name__ == "__main__":
    build()
