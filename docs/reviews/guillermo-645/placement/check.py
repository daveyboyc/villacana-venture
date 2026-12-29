"""Screen #645 against the existing model. Run from the project root with Pillow."""
import json
import math
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


def read(name):
    return json.loads(Path(name + ".json").read_text())


def length(line):
    return sum(map(math.dist, line, line[1:]))


def add(pt, v, d):
    return tuple(i + j * d for i, j in zip(pt, v))


def direction(a, b):
    return tuple((y - x) / math.dist(a, b) for x, y in zip(a, b))


def world(pt):
    # poolLevelPoint in src/pool-levels.ts
    a = math.radians(26)
    c, s = math.cos(a), math.sin(a)
    x, z = pt
    return (c * x + s * z, -s * x + c * z)


def point(pt):
    return " ".join(f"{v:.3f}" for v in pt)


if len(sys.argv) != 2:
    raise SystemExit("Specify an output directory")
output = Path(sys.argv[1])
output.mkdir(exist_ok=True, parents=True)
roads = {r["id"]: r for r in read("data/street_layout")["streets"]}
jorge = roads["jorge"]["points"]
junction, bend, foot = roads["guillermo"]["points"][1:]
lane = read("data/jorge_lane")
pave, wall = lane["guillermoPaving"], lane["guillermoPlanter"]
along = direction(*jorge)
across = (-along[1], along[0])


def at(s, d):
    return add(add(jorge[0], along, s), across, d)


def local(pt, v):
    return sum((x - y) * t for x, y, t in zip(pt, jorge[0], v))


# J2 walkable in src/pilot/areas/J2/index.ts, south of Jorge.
limit = -pave["from"] - 0.25
t = (limit - local(junction, across)) / (local(bend, across) - local(junction, across))
assert 0 < t < 1
stop = add(junction, direction(junction, bend), math.dist(junction, bend) * t)
assert abs(local(stop, along) - pave["along"]) < pave["half"] - 0.31
print("Mapped Jorge waypoint in J2 frame", point([local(junction, v) for v in (along, across)]))
print("Waypoint to J2 limit", point(stop), f"{math.dist(junction, stop):.3f} m")
print("Mapped remainder to bend / foot", point([math.dist(stop, bend), length([stop, bend, foot])]))
print("J2 axis limit", point(at(pave["along"], limit)))
print("J2 paving width / map width", point([2 * pave["half"], roads["guillermo"]["width"]]))
print("J2 seaward end of the planter centreline", point(at(wall["along"], -pave["from"])))

areas = {s["id"]: s for s in read("data/ground_plan_main_pool")["surfaces"]}
inside = areas["lawn-inner-path"]["lines"][0]
assert foot == inside[0]
fence = read("data/seafront_fence")
boundary = list(map(world, fence["wall"]["points"] + fence["rampWall"]["points"]))
gate = world(fence["gate"]["at"])
print("Inner path unsmoothed length", f"{length(inside):.3f} m")
print("Gate centre", point(gate), "directly from foot", f"{math.dist(gate, foot):.3f} m")
poses = read("data/photo_poses")["photos"]
for n in [2488, 2599, 2600, 2601, 2822, 2823, 2602, 2766, 2485, 2775]:
    k = f"IMG_{n}.jpg"
    print(k, len(poses[k]["points"]) if k in poses else "absent")

# North up. Use the full image bounds with no local registration adjustment.
a = read("public/map/ground")
im = Image.open("public/map/ground.jpg")
x0, z0 = -28, 118
scale = 32
size = (32 * scale, 25 * scale)
dx, dz = (a["maxX"] - a["minX"]) / im.width, (a["maxZ"] - a["minZ"]) / im.height
print("Raw image spacing", point([dx, dz]), "m/pixel")
bounds = ((x0 - a["minX"]) / dx, (z0 - a["minZ"]) / dz,
          (x0 + 32 - a["minX"]) / dx, (z0 + 25 - a["minZ"]) / dz)
crop = im.transform(size, Image.Transform.EXTENT, bounds, Image.Resampling.BILINEAR)
crop.save(output / "aerial.jpg", quality=94)
draw = ImageDraw.Draw(crop)
font = ImageFont.truetype("DejaVuSans-Bold.ttf", 19)


def xy(p):
    return (round(scale * (p[0] - x0)), round(scale * (p[1] - z0)))


def line(points, colour, width=5):
    path = list(map(xy, points))
    draw.line(path, "#102133", width=width + 4, joint="curve")
    draw.line(path, colour, width=width, joint="curve")


def label(pt, text, offset):
    x, y = xy(pt)
    draw.ellipse((x - 6, y - 6, x + 6, y + 6), fill="white", outline="#102133", width=2)
    draw.text((x + offset[0], y + offset[1]), text, fill="white", font=font,
              stroke_width=3, stroke_fill="#102133")


line([at(pave["along"], -6), at(pave["along"], -pave["from"])], "#6ce3ff")
line([at(wall["along"], -wall["from"]), at(wall["along"], -pave["from"])], "#82ff9b")
line([junction, stop], "#fff394")
line([stop, bend, foot], "#ffa942")
line(inside, "#f2b1ff")
line(boundary, "#ff6546", 8)
label(at(pave["along"], -6), "J2D", (-62, -19))
label(at(wall["along"], -2), "J2 planter", (12, -16))
label(junction, "Jorge", (-83, -11))
label(stop, "J2 limit", (-101, -13))
label(bend, "Bend", (-76, -8))
label(foot, "Foot", (-60, 5))
label(inside[1], "Inner path", (-115, -55))
label(gate, "Closed gate", (9, -28))
label(boundary[3], "Boundary", (22, 36))
line([(-27, 141), (-22, 141)], "white", 5)
draw.text(xy((-27, 141.25)), "5 m", font=font, fill="white", stroke_fill="black", stroke_width=2)
crop.save(output / "screen.png")
