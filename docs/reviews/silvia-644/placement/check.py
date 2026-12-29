"""Reproduce the Silvia screening from the repository root, writing to a scratch directory."""

import json, sys, math
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

from shapely.geometry import Point, Polygon, LineString


def load(f):
    return json.loads(Path(f + ".json").read_text())


if len(sys.argv) != 2:
    raise SystemExit("Supply a scratch output directory")
root = Path(sys.argv[1])
root.mkdir(parents=True, exist_ok=True)
st = {r["id"]: np.array(r["points"]) for r in load("data/street_layout")["streets"]}
n, s, p, j = [st[k] for k in ["silvia-north", "silvia-south", "patricia", "jorge"]]
gate = load("data/middle_pool_south_gate")


def frame(o, d):
    d = np.array(d) / np.linalg.norm(d)
    return lambda x: (x - o) @ np.array([d, [-d[1], d[0]]]).T


mp = frame(gate["center"], gate["forward"])
jo = frame(j[0], j[1] - j[0])
pa = frame(p[0], p[1] - p[0])
print(
    "offset",
    np.linalg.norm(n[1] - s[0]),
    "along/across Patricia",
    pa([n[1], s[0]]),
    "MP2",
    mp(n[1]),
    "J2",
    jo(s[1]),
)
print("at 4.75", jo(s[1] + (s[0] - s[1]) * 4.75 / np.linalg.norm(s[1] - s[0])))
a = load("public/map/ground")
im = Image.open("public/map/ground.jpg")


def pix(x, z):
    return (
        (x - a["minX"]) / (a["maxX"] - a["minX"]) * im.width,
        (z - a["minZ"]) / (a["maxZ"] - a["minZ"]) * im.height,
    )


box = tuple(round(i) for i in (*pix(-132, 99), *pix(-82, 175)))
out = im.crop(box)
out = out.resize((out.width * 4, out.height * 4))
out.save(root / "bare.jpg", quality=98)
draw = ImageDraw.Draw(out)


def xy(pt):
    return tuple((np.array(pix(*pt)) - box[:2]) * 4)


blds = []
for b in load("public/map/skeleton")["buildings"]:
    pg = Polygon(b["ring"]).buffer(0)
    if b["floors"] > 0:
        blds.append(pg)
        draw.line(list(map(xy, b["ring"] + [b["ring"][0]])), fill="yellow")
        for name, path in zip(["north", "link", "south"], [n, [n[1], s[0]], s]):
            l = LineString(path)
            gap = l.distance(pg)
            if gap < 0.61:
                print(name, b["id"], gap, l.intersection(pg))
for path in [p, j, n, s, [n[1], s[0]]]:
    draw.line(list(map(xy, path)), fill="cyan", width=2)
for label, pt in zip("NSJ?", [n[1], s[0], s[1], s[0] + (s[1] - s[0]) * 0.5]):
    x, y = xy(pt)
    draw.ellipse([x - 4, y - 4, x + 4, y + 4], fill="red")
    draw.text((x + 6, y), label, fill="white", stroke_width=2, stroke_fill="black")
    print(
        label,
        "solved poses with horizontal FOV + clear sightline ignoring plants walls",
    )
    for k, r in load("data/photo_poses")["photos"].items():
        if not r.get("solved"):
            continue
        q = r["solved"]["pose"]
        u = np.array([q["x"], q["z"]])
        dx, dz = pt - u
        if abs(
            (math.degrees(math.atan2(dx, -dz)) - q["yaw"] + 180) % 360 - 180
        ) > math.degrees(math.atan(r["image"][0] / (2 * q["f"]))):
            continue
        ray = LineString([u, pt])
        if not any(ray.crosses(g) for g in blds):
            print(k, round(ray.length, 1), r["solved"]["rmsCheckM"])
draw.text(
    (10, 10),
    "Esri World Imagery z19 | registry floors > 0 yellow | street axes cyan",
    fill="white",
    stroke_width=2,
    stroke_fill="black",
)
out.save(root / "map.png")
for r in load("public/reference-index")["references"]:
    c = r.get("camera") or {}
    if (
        c.get("x") is not None
        and c.get("z") is not None
        and LineString([n[1], *s]).distance(Point(c["x"], c["z"])) < 6
    ):
        print(r["id"], c["x"], c["z"], c["heading"], c["accuracy"], r["label"][:58])
for k in ["IMG_2572.jpg", "IMG_2651.jpg", "IMG_2654.jpg"]:
    c = next(
        r["camera"]
        for r in load("public/reference-index")["references"]
        if r["id"] == k
    )
    print(k, frame(s[0], s[1] - s[0])([c["x"], c["z"]]), c["accuracy"])

# L3 HINTERLAND boundary at the reviewed revision.
h = Polygon(
    [
        [-132, 128],
        [-84, 128],
        [-84, 148],
        [-70, 148],
        [-70, 166],
        [-84, 166],
        [-84, 181],
        [-104, 181],
        [-104, 201],
        [-132, 201],
    ]
)
print(
    "L3 length",
    LineString(s).length,
    "clipped centre",
    LineString(s).intersection(h).length,
    "contains complete 1.2m lane",
    h.contains(LineString(s).buffer(0.6)),
)
