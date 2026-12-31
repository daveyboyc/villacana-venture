"""Run from the repo root. Check the existing ring and shared renderer contract."""
from pathlib import Path
import json
import math
import subprocess

root = Path("src/pilot")
source = root / "render/materials/surfaces.ts"
before = subprocess.check_output(
    ["git", "show", "3ae7d8bae271561438f7f4f308e4ca91650edddc:" + str(source)], text=True
)
after = source.read_text()
guard = "    } else if (middle && plan.g > .5) {\n      ${deckFinish}\n"
hook = 'import { deckFinish } from "../../areas/MP1/deckFinish";\n'
assert after.count(guard) == after.count(hook) == 1
assert after.replace(guard, "").replace(hook, "") == before
assert after.index("if (!middle && plan.g > .5)") < after.index(guard) < after.index("} else if (kind > 4.5)")

# Check each normal reaches the water without crossing another joint, leaving
# the deck, or dropping out of the five candidates used in the shader.
rings = (root / "scene/poolRings.ts").read_text()
def ring(name):
    data = rings.split("const " + name + ": P2[] = ")[1].split(";")[0]
    return [complex(*xy) for xy in json.loads(data.replace(",\n]", "]"))]

def cross(a, b):
    return (a.conjugate() * b).imag

def hits(p, n, poly):
    for a, b in zip(poly, poly[1:] + poly[:1]):
        det = cross(n, b - a)
        if abs(det) < 1e-10:
            continue
        d = cross(a - p, b - a) / det
        along = cross(a - p, n) / det
        if 0 <= along < 1 and d > .0001:
            yield d

water, deck = ring("middleWater"), ring("middleDeck")
centre = complex(-128.57, 91.95)
cuts = deck[::8]
assert len(cuts) == 30 and len(deck) == 240
lines = []
worst = 0
for i, p in enumerate(cuts):
    tangent = cuts[(i + 1) % len(cuts)] - cuts[i - 1]
    n = 1j * tangent / abs(tangent)
    d = min(hits(p, n, water))
    assert d < min(hits(p, n, deck))
    for a, b in lines:
        assert not any(t < d for t in hits(p, n, [a, b]))
    lines.append((p, p + n * d))
    for step in range(101):
        q = p + n * d * step / 100 - centre
        angle = math.atan2(q.real, -q.imag) * 30 / math.tau
        worst = max(worst, abs(math.remainder(angle - i, 30)))
assert worst < 2.5
print(len(lines), "cuts reach water. Worst angular offset in stations", round(worst, 3))
