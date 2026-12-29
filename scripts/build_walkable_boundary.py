#!/usr/bin/env python3
"""Digitise David's two marked-up maps into data/walkable_boundary.json (issue #783).

Each screenshot is a perspective view of nearly flat ground, so one 3x3 homography,
fitted to ground-level control points, takes its pixels to map metres. Where a pen
stroke plainly follows something already mapped (kerb, fence, paseo, shoreline) the
outline uses the mapped line and records how far the pen was from it. Elsewhere it
uses the pen itself.

  python3 scripts/build_walkable_boundary.py            write the data file
  python3 scripts/build_walkable_boundary.py --overlay  also draw the review pictures

Needs numpy. --overlay also needs Pillow. The committed JSON is what the site and the
checks read, so neither is needed to build the site.
"""
import argparse
import json
import math
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
REVIEW = ROOT / "docs/reviews/walkable-boundary"
OUT = ROOT / "data/walkable_boundary.json"
GROUND = json.loads((ROOT / "public/map/ground.json").read_text())
SKELETON = json.loads((ROOT / "public/map/skeleton.json").read_text())
AERIAL_PX = 1792  # public/map/ground.jpg is square
SCALE = (GROUND["maxX"] - GROUND["minX"]) / AERIAL_PX


def aerial(px, py):
    return [round(GROUND["minX"] + px * SCALE, 2), round(GROUND["minZ"] + py * SCALE, 2)]


# name, screenshot pixel, map metres, where the metres come from
POOLS = {p["id"]: p["centre"] for p in SKELETON["pools"]}
A = "aerial public/map/ground.jpg"
CONTROLS = {
    "markup-1": [
        ["North Pool centre", [370, 1095], POOLS["north"], "registry"],
        ["Middle Pool centre", [559, 1322], POOLS["middle"], "registry"],
        ["South Pool centre", [720, 1654], POOLS["south"], "registry"],
        ["Main Pool centre", [1002, 1324], POOLS["main"], "registry"],
        ["Toddler pool centre", [1038, 1301], POOLS["toddler"], "registry"],
        ["Paseo west end, inland corner", [630, 1804], aerial(922, 1365), A],
        ["Dalí turning area, south-west corner", [580, 1822], aerial(870, 1388), A],
        ["Lower Guillermo gate", [1040, 1462], aerial(1335, 965), A],
        ["Picasso beach lane meets paseo", [1210, 1347], aerial(1507, 812), A],
        ["Loira to Dalí bend", [162, 1020], aerial(415, 408), A],
        ["Picasso roundabout", [847, 1065], aerial(1148, 458), A],
        ["Villa pool west of Dalí", [212, 1355], aerial(492, 838), A],
        ["Second villa pool", [16, 1216], aerial(275, 665), A],
        ["Tennis court, north-west corner", [597, 697], [-121, -112], "OpenStreetMap way 47117799"],
        ["Tennis court, north-east corner", [722, 652], [-89, -130], "OpenStreetMap way 47117799"],
        ["Gregorio kerb corner", [630, 793], aerial(922, 81), A],
        ["Lone dune tree", [153, 1697], aerial(459, 1247), A],
        ["Dune scrub mound", [275, 2112], aerial(590, 1690), A],
        ["Round dune bush", [306, 1919], aerial(612, 1487), A],
        ["Twin dune bushes", [187, 1891], aerial(497, 1462), A],
    ],
    "markup-2": [
        ["Picasso beach lane meets paseo, hedge corner", [117, 1854], aerial(1517, 815), A],
        ["Hotel yard, seaward corner", [72, 1811], aerial(1506, 800), A],
        ["Hotel lawn, fence corner", [387, 1600], aerial(1637, 679), A],
        ["Hotel boat-yard building, apron", [583, 1390], aerial(1727, 573), A],
        ["Bungalow 1, south-east corner", [325, 1293], aerial(1608, 513), A],
        ["Bungalow 3, south-west corner", [160, 1002], aerial(1520, 340), A],
        ["Bungalow 3, south-east corner", [291, 935], aerial(1578, 284), A],
        ["Bungalow 4, south-west corner", [350, 915], aerial(1612, 282), A],
        ["Bungalow 4, south-east corner", [413, 914], aerial(1646, 281), A],
        ["Net frame on the hotel lawn", [169, 1120], aerial(1533, 411), A],
        ["Bungalow 2, south-west corner", [629, 1142], aerial(1762, 423), A],
        ["Boardwalk bend", [1050, 1065], [134.29, -4.84], "OpenStreetMap way 1156611374"],
        ["Bridge, west end", [1137, 897], [150, -34], "OpenStreetMap way 1136517332"],
    ],
}
IMAGES = {"markup-1": "markup-1.jpg", "markup-2": "markup-2-paseo-east.jpg"}

# The pen, in full-size screenshot pixels.
PEN = {
    "north road": ["markup-1", [[138, 1010], [168, 1003], [270, 940], [380, 895], [485, 848], [560, 805], [625, 768]]],
    "entrance box": ["markup-1", [[485, 848], [450, 790], [420, 745], [400, 712], [470, 675], [540, 635], [565, 625],
                                   [580, 650], [600, 710], [615, 765], [622, 815]]],
    "road past Gregorio": ["markup-1", [[655, 787], [710, 787], [735, 780], [770, 745], [775, 715], [768, 640]]],
    "top tick": ["markup-1", [[746, 643], [768, 650], [800, 648], [829, 640]]],
    "eastern barrier": ["markup-1", [[861, 575], [865, 625], [867, 650], [867, 690], [852, 725], [844, 770], [843, 850],
                                      [845, 915], [858, 950], [880, 1000], [905, 1060], [935, 1097], [965, 1115],
                                      [1000, 1145], [1015, 1170], [1045, 1182]]],
    "behind the red roof": ["markup-1", [[1073, 1088], [1130, 1110], [1165, 1145], [1200, 1180], [1258, 1230]]],
    "west road": ["markup-1", [[138, 1010], [170, 1060], [200, 1130], [235, 1190], [270, 1265], [300, 1320], [322, 1360]]],
    "dune top": ["markup-1", [[323, 1456], [285, 1463], [215, 1464], [172, 1475], [145, 1500], [125, 1540], [95, 1590],
                               [75, 1625], [60, 1660], [55, 1710], [55, 1950]]],
    "dune line": ["markup-1", [[85, 1783], [100, 1880], [120, 1970], [150, 2080], [175, 2165], [200, 2235]]],
    "dune short stroke": ["markup-1", [[83, 1885], [130, 1930], [180, 1960], [260, 2000], [353, 2015]]],
    # Not pen: the landward edge of the dark wet sand, read off the second screenshot.
    "waterline east": ["markup-2", [[1260, 1914], [1157, 2000], [1021, 2107], [900, 2193], [729, 2293], [650, 2357], [557, 2450]]],
    "hotel yard corner": ["markup-2", [[42, 1795], [75, 1822], [100, 1843], [130, 1867]]],
    "paseo fence": ["markup-2", [[130, 1867], [200, 1795], [290, 1700], [370, 1655], [450, 1600], [520, 1550],
                                  [600, 1480], [700, 1390], [800, 1298], [900, 1230], [960, 1190], [1010, 1130],
                                  [1060, 1090], [1095, 1040], [1125, 985], [1125, 935]]],
}


def homography(controls):
    """Least-squares fit on normalised points (direct linear transform)."""
    p = np.array([c[1] for c in controls], float)
    w = np.array([c[2] for c in controls], float)

    def norm(v):
        m, s = v.mean(0), math.sqrt(2) / np.linalg.norm(v - v.mean(0), axis=1).mean()
        return np.array([[s, 0, -s * m[0]], [0, s, -s * m[1]], [0, 0, 1]])

    tp, tw = norm(p), norm(w)
    a = []
    for (x, y), (u, v) in zip(p * tp[0, 0] + tp[:2, 2], w * tw[0, 0] + tw[:2, 2]):
        a += [[x, y, 1, 0, 0, 0, -u * x, -u * y, -u], [0, 0, 0, x, y, 1, -v * x, -v * y, -v]]
    h = np.linalg.svd(np.array(a))[2][-1].reshape(3, 3)
    h = np.linalg.inv(tw) @ h @ tp
    return h / h[2, 2]


def project(h, pts):
    q = np.c_[np.array(pts, float), np.ones(len(pts))] @ h.T
    return q[:, :2] / q[:, 2:]


def offset(line, d):
    """Parallel line, d metres to the left of travel (map x east, z south)."""
    out = []
    for i, p in enumerate(line):
        a, b = line[max(0, i - 1)], line[min(len(line) - 1, i + 1)]
        t = np.array(b, float) - a
        t /= np.linalg.norm(t)
        out.append([p[0] + t[1] * d, p[1] - t[0] * d])
    return out


def away(p, line):
    best = 1e9
    for a, b in zip(line, line[1:]):
        a, b = np.array(a, float), np.array(b, float)
        l2 = ((b - a) ** 2).sum()
        t = 0 if l2 == 0 else min(1, max(0, ((p - a) @ (b - a)) / l2))
        best = min(best, float(np.linalg.norm(p - a - t * (b - a))))
    return best


def cut(line, p, q):
    """The part of a line between its closest points to p and q."""
    def at(r):
        best = (1e9, 0, None)
        for i, (a, b) in enumerate(zip(line, line[1:])):
            a, b = np.array(a, float), np.array(b, float)
            t = min(1, max(0, ((np.array(r) - a) @ (b - a)) / (((b - a) ** 2).sum() or 1)))
            f = a + t * (b - a)
            best = min(best, (float(np.linalg.norm(f - r)), i + t, f.tolist()), key=lambda v: v[0])
        return best[1:]
    (i, a), (j, b) = at(p), at(q)
    if i > j:
        return cut(line, q, p)[::-1]
    return [a, *[line[k] for k in range(math.floor(i) + 1, math.ceil(j))], b]


def build():
    fits, hs = {}, {}
    for key, controls in CONTROLS.items():
        hs[key] = h = homography(controls)
        res = project(h, [c[1] for c in controls]) - [c[2] for c in controls]
        held = []
        for i, c in enumerate(controls):
            other = homography(controls[:i] + controls[i + 1:])
            held.append(float(np.linalg.norm(project(other, [c[1]])[0] - c[2])))
        fits[key] = {
            "image": "docs/reviews/walkable-boundary/" + IMAGES[key],
            "pixelsToMetres": [[float(f"{v:.8g}") for v in row] for row in h],
            "rmsMetres": round(float(np.sqrt((res ** 2).sum(1).mean())), 2),
            "heldOutRmsMetres": round(float(np.sqrt(np.mean(np.square(held)))), 2),
            "heldOutWorstMetres": round(max(held), 2),
            "controls": [{"name": c[0], "pixel": c[1], "at": [round(v, 2) for v in c[2]], "source": c[3],
                          "residual": round(float(np.linalg.norm(r)), 2), "heldOut": round(e, 2)}
                         for c, r, e in zip(controls, res, held)],
        }
    pen = {name: project(hs[image], pts).tolist() for name, (image, pts) in PEN.items()}

    street = {s["id"]: s["points"] for s in SKELETON["streets"]}
    fence = SKELETON["boundaryReference"]["barriers"][0]["points"]
    coast = SKELETON["seafront"]["coast"]
    paseo = SKELETON["seafront"]["paseo"]["points"]
    corner = fence[0]
    kerb = offset(street["loira"], 3.5)[1:-1]
    gregorio = aerial(922, 81)
    # The far kerb of the hotel road, 4 m from its mapped centre, then the yard wall down to the paseo.
    # The pen wanders over this road, and visitors can already walk it, so it has to stay inside.
    yard = [aerial(1407, 682), aerial(1506, 800)]
    barrier = pen["eastern barrier"]
    leaves = barrier[9]
    kerb_east = cut(offset(street["picasso"], 4), leaves, [0.5, 60.6])
    inland = offset(paseo, 1.75)
    bridge = [150.39, -34.25]
    fence_line = cut(inland, [31.3, 95.2], bridge)
    # Base's shoreline steps inland by up to 25 m between x = 98 and 129, where its aerial trace joins
    # older OpenStreetMap points. David's second screenshot shows straight beach there. His
    # picture also has the sea 10 to 20 m further in than Base's aerial, so ease from one to the other.
    seen = pen.pop("waterline east")
    joined = [p for p in coast if p[0] <= 28]
    t = (np.array(seen[0]) - seen[2]) / np.linalg.norm(np.array(seen[0]) - seen[2])
    # Carry the seen waterline on until it is square to the bridge end.
    reach = (np.array(bridge) - seen[0]) @ t
    shore = [*joined, *seen[4::-1], (np.array(seen[0]) + t * reach).tolist()]
    dune = pen["dune line"]
    top = pen["dune top"]
    # Follow the pink boardwalk between the two pen lines that cross it.
    dune_down = [top[-1], *dune[2:]]
    sea = cut(shore, shore[-1], dune[-1])
    turn = next(i for i, p in enumerate(sea) if p[0] <= 28)  # where the seen waterline gives way to Base's
    west_join = cut(fence, top[0], corner)

    parts = [
        ("north-road", "Calle Loira, north kerb", "north", [corner, *kerb, gregorio], "follows", ["north road"], 3,
         "sure", "Mapped Loira centre line plus half its 6 m width and a verge. The pen runs 5 to 10 m north of the kerb for much of the way, so the outline follows the road."),
        ("gregorio-road", "Road past Gregorio and the tennis court", "north",
         [gregorio, *pen["road past Gregorio"]], "pen", ["road past Gregorio"], 5, "confirm",
         "The pen leaves the main road here and climbs the road east of the tennis court. It is drawn on the road, not at a kerb."),
        ("north-east-link", "Across the trees to the eastern line", "north",
         [pen["road past Gregorio"][-1], pen["top tick"][-1], pen["eastern barrier"][2]], "pen", ["top tick"], 6, "confirm",
         "A short tick crosses the road and stops about 10 m before the eastern line. The gap is closed straight."),
        ("eastern-barrier", "Natural barrier east of the car park", "east", [*barrier[2:9], kerb_east[0]], "pen",
         ["eastern barrier"], 5, "sure",
         "David's curve through the trees. It crosses the tall block on screen, where the block hides the ground behind it, so the ground position there is less certain. The pen starts about 30 m further north, above the tick, and that part is left off."),
        ("hotel-road", "Hotel road, east side to the paseo", "east", [*kerb_east, *yard],
         "follows", ["hotel yard corner"], 4, "confirm",
         "David's pen joins this road beside the red-roofed building and stops at its corner, so nothing is drawn from there to the hotel yard. The outline keeps the whole road, which visitors can already walk."),
        ("paseo-fence", "Fence between the paseo and the hotel grounds", "east", [yard[-1], *fence_line], "follows",
         ["paseo fence"], 3, "sure",
         "Landward edge of the mapped paseo and boardwalk. The pen wavers across the paving, but David said the line is the fence."),
        ("bridge-to-sea", "Bridge to the water", "east", [fence_line[-1], sea[0]], "inferred", [], 10, "confirm",
         "Not drawn. A straight close from the west end of the bridge, square to the shore."),
        ("sea-east", "Water's edge, east", "south", sea[:turn + 1], "follows", [], 22, "confirm",
         "The wet-sand edge in David's second screenshot. The aerial shows up to 22 m more dry beach here, so treat the limit as wherever the water is."),
        ("sea-west", "Water's edge, west", "south", sea[turn:], "follows", [], 12, "sure",
         "Base's traced shoreline. Treat the limit as wherever the water is."),
        ("dune-line", "Line through the dunes", "west", [sea[-1], *dune_down[::-1]], "pen", ["dune line"], 5, "confirm",
         "Several strokes spread over about 10 m. North of the boardwalk the outer stroke is used, south of it the bundle to the sea."),
        ("dune-top", "Tree line above the dunes", "west", [*top[::-1], west_join[0]], "pen", ["dune top"], 5, "confirm",
         "The pen turns east at the tree line and stops short of Calle Pintor Dalí. The gap is closed to the road fence."),
        ("west-road", "Calle Pintor Dalí, west fence", "west", west_join, "follows", ["west road"], 3, "sure",
         "Mapped fence on the far side of the road. The pen runs down the same road."),
    ]
    outline, segments = [], []
    for sid, name, side, pts, method, strokes, err, status, note in parts:
        pts = [[round(float(v), 2) for v in p] for p in pts]
        gaps = [away(np.array(p), pts) for s in strokes for p in densify(pen[s])] if method != "pen" else []
        start = len(outline)
        outline += pts if not outline else pts[1:]
        segments.append({"id": sid, "name": name, "side": side, "from": max(0, start - 1), "to": len(outline) - 1,
                         "method": method, "strokes": strokes, "errorMetres": err, "status": status, "note": note,
                         **({"penOffsetMetres": {"median": round(float(np.median(gaps)), 1),
                                                 "worst": round(max(gaps), 1)}} if gaps else {})})
    if math.dist(outline[0], outline[-1]) > 0.02:
        raise SystemExit("Outline does not close")
    outline.pop()
    segments[-1]["to"] = 0
    return {
        "id": "walkable-boundary", "version": 1, "issue": 783, "author": "David", "drawn": "2026-12-29",
        "about": "Where David wants a visitor to be able to walk. Inside is walkable and the line is the barrier. "
                 "It is intent, not proof that a gate or lane is open, and nothing in the walk reads it yet.",
        "datum": "Afterlight and Base map metres, x east and z south",
        "method": "One ground-plane homography per screenshot. Mapped features replace the pen where it follows them.",
        "ring": outline, "segments": segments,
        "questions": [
            {"id": "entrance-box", "at": centre(pen["entrance box"]),
             "ring": [[round(v, 2) for v in p] for p in pen["entrance box"]],
             "status": "outside until confirmed",
             "text": "Should visitors be able to walk in the small box north-west of the tennis court? Base has "
                     "Gregorio Restaurante, its driveway and forecourt, Calle de la Luz and part of the camper park track there, "
                     "but does not mark any of it as a way into the resort. Afterlight has none of it, so it is left outside."},
            {"id": "gregorio-junction", "at": centre(pen["road past Gregorio"]), "status": "inside until confirmed",
             "text": "Is the road beside the tennis court walkable up to your short tick, or does the limit stay on the main road?"},
            {"id": "red-roof", "at": centre(pen["behind the red roof"]),
             "line": [[round(v, 2) for v in p] for p in pen["behind the red roof"]], "status": "outside until confirmed",
             "text": "A second stroke runs behind the red-roofed building. Is that building outside, with the hotel road as the limit?"},
            {"id": "dune-line", "at": [round(v, 2) for v in dune[2]], "status": "outer line used above the boardwalk",
             "text": "Which of the dune strokes is the limit above the boardwalk, the outer one or the bundle about 10 m east?"},
            {"id": "bridge-end", "at": bridge, "status": "bridge outside until confirmed",
             "text": "Does the walk stop at the near end of the bridge, and is a straight line from there to the water right?"},
        ],
        "pen": {k: [[round(v, 2) for v in p] for p in pts] for k, pts in pen.items()},
        "fits": fits,
    }


def densify(line, step=2.0):
    out = []
    for a, b in zip(line, line[1:]):
        n = max(1, round(math.dist(a, b) / step))
        out += [np.array(a) + (np.array(b) - a) * i / n for i in range(n)]
    return out + [np.array(line[-1])]


def centre(pts):
    return [round(float(v), 2) for v in np.mean(pts, axis=0)]


COLOURS = {"sure": (0, 214, 180), "confirm": (255, 150, 0)}


def overlay(data):
    from PIL import Image, ImageDraw
    ring = data["ring"]

    def paths():
        for s in data["segments"]:
            pts = ring[s["from"]:] + ring[:1] if s["to"] == 0 else ring[s["from"]:s["to"] + 1]
            yield densify(pts, 1.0), COLOURS[s["status"]]

    for key, name in [("markup-1", "overlay-markup-1.jpg"), ("markup-2", "overlay-markup-2.jpg")]:
        im = Image.open(REVIEW / IMAGES[key]).convert("RGB")
        d = ImageDraw.Draw(im)
        h = np.array(data["fits"][key]["pixelsToMetres"])
        back = np.linalg.inv(h)
        for pts, colour in paths():
            q = np.c_[np.array(pts), np.ones(len(pts))] @ back.T
            # Points behind the camera project to nonsense, so keep one side of the horizon.
            sign = np.sign((np.array([im.width / 2, im.height / 2, 1]) @ h.T)[2])
            ok = q[:, 2] * sign > 0
            uv = q[:, :2] / q[:, 2:]
            for i in range(len(uv) - 1):
                if ok[i] and ok[i + 1]:
                    d.line([*uv[i], *uv[i + 1]], fill=colour, width=7)
        for c in data["fits"][key]["controls"]:
            x, y = c["pixel"]
            d.ellipse([x - 7, y - 7, x + 7, y + 7], outline=(255, 0, 200), width=3)
        im.save(REVIEW / name, quality=86)

    s, x0, z0, w, hgt = 3, -345, -145, 565, 490
    im = Image.new("RGB", (w * s, hgt * s), (226, 232, 226))
    g = Image.open(ROOT / "public/map/ground.jpg").convert("RGB")
    g = g.resize((round(AERIAL_PX * SCALE * s),) * 2, Image.LANCZOS)
    im.paste(g, (round((GROUND["minX"] - x0) * s), round((GROUND["minZ"] - z0) * s)))
    d = ImageDraw.Draw(im)

    def at(p):
        return ((p[0] - x0) * s, (p[1] - z0) * s)

    for pts in data["pen"].values():
        d.line([at(p) for p in pts], fill=(0, 0, 0), width=3)
    for pts, colour in paths():
        d.line([at(p) for p in pts], fill=colour, width=5)
    for f in data["fits"].values():
        for c in f["controls"]:
            x, y = at(c["at"])
            d.ellipse([x - 4, y - 4, x + 4, y + 4], outline=(255, 0, 200), width=2)
    im.save(REVIEW / "overlay-aerial.jpg", quality=86)


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--overlay", action="store_true")
    args = ap.parse_args()
    data = build()
    text = json.dumps(data, ensure_ascii=False, indent=1)
    # Keep coordinate pairs on one line so diffs stay readable.
    import re
    text = re.sub(r"\[\s+(-?[\d.e-]+),\s+(-?[\d.e-]+)\s+\]", r"[\1, \2]", text)
    OUT.write_text(text + "\n")
    for k, f in data["fits"].items():
        print(k, "rms", f["rmsMetres"], "held out", f["heldOutRmsMetres"], "worst", f["heldOutWorstMetres"])
    for s in data["segments"]:
        print(s["id"], s["from"], s["to"], s["method"], s["status"], s.get("penOffsetMetres", ""))
    if args.overlay:
        overlay(data)
