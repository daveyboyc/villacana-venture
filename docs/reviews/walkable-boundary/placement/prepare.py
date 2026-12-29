"""Reconstruct the #791 author evidence without changing any placement state.

Run from the repo root after inspecting the full-size pixels and rendering
coverage.png and west-road.png. Never regenerate over reviewed evidence. Write to stdout.
"""
import json
import math
import sys
from statistics import median

from PIL import Image
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "scripts"))
import build_walkable_boundary as trace
from build_references import build, model_features
from placement_verification import file_hash, model_inventory, packet_digest, source_snapshot, validate_review

HERE = Path(__file__).resolve().parent
FEATURE = "walkable_boundary.json:walkable-boundary"
TASK = "afterlight-walkable-boundary"


def artifact(path):
    return {"path": str(path.relative_to(ROOT)), "sha256": file_hash(path)}


# Water-edge extrema read on the native Esri aerial, without a local shift.
# Use the registry vertex at the corresponding extremum, not a best-fit vertex.
def register():
    g = trace.GROUND
    sx = (g["maxX"] - g["minX"]) / trace.AERIAL_PX
    sz = (g["maxZ"] - g["minZ"]) / trace.AERIAL_PX

    def project(u, v):
        return [sx*u + g["minX"], sz*v + g["minZ"]]

    def point(pool, edge, u, v):
        ring = next(p["ring"] for p in trace.SKELETON["pools"] if p["id"] == pool)
        extremum = min if edge in ("west", "north") else max
        xy = extremum(ring, key=lambda p: p[int(edge in ("north", "south"))])
        return dict(id=f"{pool}-{edge}", source="map:ground", modelFeature=f"pool:{pool}",
                    identification=f"{pool} pool, {edge} extremity of water against coping",
                    sourcePixel=[u, v], sourcePoint=project(u, v), mapPoint=xy, uncertaintyM=0.73)

    registration = dict(method="georeferenced", source="map:ground",
                        transform=[sx, 0, 0, sz, g["minX"], g["minZ"]],
                        controls=[point("north", "west", 620, 507),
                                  point("middle", "south", 849, 813),
                                  point("south", "north", 997, 1174)],
                        validation=[point("toddler", "south", 1340, 769),
                                    point("south", "west", 988, 1205)])
    return project, registration


# Original tracing inputs, not independent witness points. Preserve the full
# section uncertainty even where the model was snapped to the map.
pixels = {3: [922, 81], 23: [1407, 682], 24: [1506, 800]}
shore = json.loads((ROOT / "data/shoreline_trace.json").read_text())["pixelPoints"]

# Re-read the shore at the six original image columns. Identify the first
# sustained dark strip from the sand side, independently of the saved row.
def wet_edge(x, row):
    def dark(y):
        return median(image.getpixel((x+i, y+j)) for i in range(-2, 3) for j in range(-2, 3)) < 120

    with Image.open(ROOT / "public/map/ground.jpg") as frame:
        image = frame.convert("L")
        return [x, next(y for y in range(row-40, row+40) if all(dark(y+k) for k in range(3)))]


pixels.update((i, wet_edge(x, y)) for i, (x, y) in enumerate(shore[:6][::-1], 38))


def evidence():
    data = json.loads(trace.OUT.read_text())
    rebuilt = trace.build()
    assert rebuilt["ring"] == data["ring"] and rebuilt["segments"] == data["segments"]
    assert rebuilt["fits"] == data["fits"]
    _, catalog, problems = build(ROOT / "reference")
    assert not problems, problems
    features = {f["id"]: f for f in model_features(catalog)}
    models = model_inventory(ROOT, [f["model"] for f in features.values()])
    state = models[FEATURE]
    assert state["geometry"]["ring"] == data["ring"]
    sources = {s["id"]: s for s in catalog}
    project, registration = register()
    measurements = []
    for i, (x, z) in enumerate(data["ring"]):
        segment = next(s for s in data["segments"] if s["from"] <= i < (s["to"] or len(data["ring"])))
        raw = pixels.get(i)
        visible = trace.GROUND["minX"] <= x <= trace.GROUND["maxX"] and trace.GROUND["minZ"] <= z <= trace.GROUND["maxZ"]
        basis = ("Dark wet-sand band, diagnostic transect" if 38 <= i <= 43 else
                 "Original aerial trace only" if raw else
                 "No independent aerial identification" if visible else "Outside aerial extent")
        measurements.append(dict(featurePoint=f"ring[{i}] {segment['id']}", modelPoint=[x, z],
                                 source="map:ground", sourcePixel=raw, sourcePoint=project(*raw) if raw else None,
                                 uncertaintyM=segment["errorMetres"], basis=f"{basis}. {segment['method']} section."))
    packet = dict(id="boundary-791-20261229", feature=FEATURE, task=TASK, author="Codex b405818f",
                  checked="2026-12-29", frame="map-metres-east-south", toleranceM=2,
                  limitations="Unapproved. The outline reproduces the owner trace. Section uncertainty exceeds 2 m. Nulls are missing observations.",
                  snapshot=dict(model=state["modelDigest"], context=state["contextDigest"],
                                sources=source_snapshot(ROOT, {"map:ground"}, sources)),
                  overlay=artifact(trace.REVIEW / "overlay-aerial.jpg"),
                  comparison=artifact(HERE / "comparison.md"), render=artifact(HERE / "west-road.png"),
                  mapRender=artifact(HERE / "coverage.png"),
                  traceInputs=[artifact(p) for p in [trace.OUT, ROOT / "scripts/build_walkable_boundary.py",
                               *[trace.REVIEW / f for f in trace.IMAGES.values()],
                               *[trace.REVIEW / f"overlay-markup-{i}.jpg" for i in (1, 2)]]],
                  sourceAssessments=[dict(source="map:ground", result="limited",
                       canEstablish="Pool landmarks, visible roads and the wet sand band within the Esri frame.",
                       cannotEstablish="David's virtual line at physical accuracy, hidden kerbs, off-image bridge, sea or northern closure.")],
                  registration=registration, measurements=measurements, resolves=[], supersedes=[], reviewer={})
    tasks = json.loads((ROOT / "data/build_queue.json").read_text())["tasks"]
    errors, worst = validate_review(packet, features[FEATURE], state, sources, {t["id"] for t in tasks}, ROOT, models)
    print("Author digest", packet_digest(packet), file=sys.stderr)
    for kind in ("controls", "validation"):
        rows = registration[kind]
        residuals = [math.dist(r["sourcePoint"], r["mapPoint"]) for r in rows]
        print(kind, residuals, "RMS", math.sqrt(sum(x*x for x in residuals)/len(rows)), file=sys.stderr)
    print("Worst including uncertainty", worst, file=sys.stderr)
    for message in sorted(set(errors)):
        print(errors.count(message), message, file=sys.stderr)
    return packet


if __name__ == "__main__":
    print(json.dumps(evidence(), ensure_ascii=False, indent=2))
