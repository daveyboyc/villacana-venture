#!/usr/bin/env python3
"""What falls inside David's walkable boundary, and what is blocked there today (issue #783).

  python3 scripts/check_walkable_boundary.py          check the outline, tests and committed report (CI)
  python3 scripts/check_walkable_boundary.py --write  regenerate the report after a change

Reads the outline (data/walkable_boundary.json), the mapped routes and the measured walk probe
(scripts/probe_walkable_boundary.cjs). It changes no walking or collision. The probe is a dated
measurement: run it again after changing where Afterlight can be walked.
"""
import json
import math
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REVIEW = ROOT / "docs/reviews/walkable-boundary"
OUT = REVIEW / "report.json"
PAGE = REVIEW / "REPORT.md"


def read(path):
    return json.loads((ROOT / path).read_text())


def inside(p, ring):
    odd = False
    for (ax, az), (bx, bz) in zip(ring, ring[-1:] + ring[:-1]):
        if (az > p[1]) != (bz > p[1]) and p[0] < (bx - ax) * (p[1] - az) / (bz - az) + ax:
            odd = not odd
    return odd


def crosses(a, b, c, d):
    def side(p, q, r):
        return (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])
    return side(a, b, c) * side(a, b, d) < 0 and side(c, d, a) * side(c, d, b) < 0


def area(ring):
    return abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(ring, ring[1:] + ring[:1]))) / 2


def samples(line, step=0.5):
    for a, b in zip(line, line[1:]):
        n = max(1, math.ceil(math.dist(a, b) / step))
        for i in range(n):
            yield [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]
    yield line[-1]


class Walk:
    """The probe's grid: "m" joined to the normal entry, "i" walkable but cut off, "." blocked."""

    def __init__(self, probe):
        self.p = probe
        self.rows = ["".join(c * int(n or 1) for n, c in re.findall(r"(\d*)([.mi])", r)) for r in probe["rows"]]

    def open_area(self, ring):
        """Square metres joined to the entry, inside and outside the ring. Row by row, from the edge crossings."""
        p, cell = self.p, self.p["step"] ** 2
        within = total = 0
        for j, row in enumerate(self.rows):
            if "m" not in row:
                continue
            z = p["z0"] + (j + 0.5) * p["step"]
            cuts = sorted((bx - ax) * (z - az) / (bz - az) + ax for (ax, az), (bx, bz) in zip(ring, ring[-1:] + ring[:-1])
                          if (az > z) != (bz > z))
            total += row.count("m")
            for a, b in zip(cuts[::2], cuts[1::2]):
                i, k = (max(0, math.ceil((v - p["x0"]) / p["step"] - 0.5)) for v in (a, b))
                within += row.count("m", i, k)
        return within * cell, (total - within) * cell

    def near(self, at, reach):
        p, k = self.p, math.ceil(reach / self.p["step"])
        i = math.floor((at[0] - p["x0"]) / p["step"])
        j = math.floor((at[1] - p["z0"]) / p["step"])
        found = "."
        for dj in range(-k, k + 1):
            for di in range(-k, k + 1):
                if math.hypot(di, dj) * p["step"] > reach or not (0 <= j + dj < p["nz"] and 0 <= i + di < p["nx"]):
                    continue
                c = self.rows[j + dj][i + di]
                if c == "m":
                    return "m"
                if c == "i":
                    found = "i"
        return found


# Places David's marks take in, and the ticket that already owns the way there (None: no ticket yet).
PLACES = [
    ("north-road", "Calle Loira, middle", [-171, -36], 656),
    ("north-west-corner", "Loira and Dalí bend", [-231, -8], 656),
    ("gregorio-junction", "Road beside the tennis court", [-72, -110], None),
    ("dali-north", "Calle Pintor Dalí between Loira and Cervantes", [-205, 60], 679),
    ("dali-middle", "Calle Pintor Dalí at Patricia", [-155, 161], 676),
    ("dali-beach-end", "Dalí turning area at the beach", [-124, 224], 678),
    ("dunes", "Dunes, middle", [-200, 230], None),
    ("dune-boardwalk", "Boardwalk and track through the dunes", [-180, 259], None),
    ("dune-line", "Dune line at the water", [-203, 330], None),
    ("beach-west", "Beach below the Dalí turning area", [-110, 275], None),
    ("beach-middle", "Beach below the South Pool", [-50, 225], None),
    ("beach-barraka", "Beach beside Barraka", [60, 125], None),
    ("beach-east", "Beach below the hotel grounds", [120, 60], None),
    ("paseo-east", "Paseo along the hotel fence", [65, 64.5], None),
    ("bridge-end", "Near end of the bridge", [148, -32], None),
    ("hotel-road", "Hotel road beside the red-roofed building", [-20, 38], None),
    ("main-car-park", "Main car park", [-65, -20], None),
    ("main-pool", "Main Pool terrace", [-34, 92], None),
    ("main-pool-lawn", "Main Pool lawn", [4, 112], None),
]
# Gates that hold a visitor. Each side is a point a metre or two from the leaf.
GATES = [
    ("dali-coastal-gate", "Dalí coastal pedestrian gate", [-122.2, 232], [-125.6, 233.7], 678),
    ("guillermo-beach-gate", "Lower Guillermo gate to the paseo", [-6.6, 131.9], [-3.4, 134.6], 645),
]
TICKETS = {"loira": 656, "bolivia": 655, "alberto": 652, "isabel": 653, "patricia": 677, "silvia-north": 644,
           "silvia-south": 644, "guillermo": 645, "eva-west-footpath": 676, "dali": "679, #676, #678",  # three stretches
            "dali-shared-footpath": 680,
           "picasso-beach-lane": 641, "paseo-east": None, "paseo-west": None}


def report(boundary, probe, network, observed):
    ring, walk = boundary["ring"], Walk(probe)
    where = lambda pts: (lambda n: "inside" if n == len(pts) else "outside" if n == 0 else "crosses")(sum(inside(p, ring) for p in pts))
    routes = []
    for r in network["records"]:
        if r["kind"] != "path-route":
            continue
        name = r["id"].split(":", 1)[1]
        pts = list(samples(r["axis"]))
        within = [p for p in pts if inside(p, ring)]
        # The mapped centre line may run just beside the paving, so allow a metre and a half.
        state = [walk.near(p, 1.5) for p in within]
        gaps, run = [], []
        for p, s in [*zip(within, state), (None, "m")]:
            if s != "m":
                run.append(p)
            elif run:
                length = sum(math.dist(a, b) for a, b in zip(run, run[1:]))
                if length >= 2:
                    gaps.append({"from": [round(v, 1) for v in run[0]], "to": [round(v, 1) for v in run[-1]], "metres": round(length, 1)})
                run = []
        routes.append({"id": r["id"], "name": r.get("name") or name, "where": where(pts), "insideShare": round(len(within) / len(pts), 2),
                       "openShare": round(state.count("m") / len(state), 2) if state else None, "gaps": gaps,
                       **({"ticket": TICKETS[name]} if gaps and TICKETS.get(name) else {})})
    joins, gates = [], []
    for e in observed["edges"]:
        if e["kind"] == "join":
            joins.append({"id": e["id"], "where": where(e["points"]), "open": all(walk.near(p, 0.6) == "m" for p in e["points"])})
        elif e["kind"] == "threshold":
            gates.append({"id": e["id"], "name": "Middle Pool private doorway", "where": where(e["points"]), "access": e["access"],
                          "state": "private, stays closed"})
    words = {"m": "reached", "i": "cut off", ".": "not walkable"}
    for gid, name, a, b, ticket in GATES:
        sides = [words[walk.near(p, 1.2)] for p in (a, b)]
        gates.append({"id": gid, "name": name, "where": where([a, b]), "state": "closed", "sides": sides, "ticket": ticket})
    for d in observed["destinations"]:
        if d["kind"] == "garden-gate":
            p = d["bounds"][:2]
            gates.append({"id": d["id"], "name": "Garden gate pin", "where": where([p]), "state": words[walk.near(p, 1.5)] + " (pin only)"})
    destinations = []
    for d in observed["destinations"]:
        if d["kind"] == "garden-gate" or d["id"] in ("walk:seafront:beach", "walk:seafront:paseo", "walk:parking:Dalí car park"):
            continue  # Listed as gates, or as the finer places below.
        x0, z0, x1, z1 = d["bounds"]
        mid = [(x0 + x1) / 2, (z0 + z1) / 2]
        destinations.append({"id": d["id"], "at": [round(v, 1) for v in mid], "where": where([mid]),
                             "state": words[walk.near(mid, max(2, max(x1 - x0, z1 - z0) / 2 + 2))]})
    for pid, name, at, ticket in PLACES:
        s = words[walk.near(at, 2)]
        destinations.append({"id": "place:" + pid, "name": name, "at": at, "where": where([at]), "state": s,
                             **({"ticket": ticket} if ticket and s != "reached" else {})})
    open_in, open_out = walk.open_area(ring)
    islands = [{k: p[k] for k in ("builds", "area", "at", "bounds")} for p in probe["pieces"] if inside(p["at"], ring)]
    return {"issue": 783, "boundaryVersion": boundary["version"], "probedAt": probe["measuredAt"], "boundaryArea": round(area(ring)),
            "openArea": round(open_in), "openOutside": round(open_out),
            "routes": routes, "joins": joins, "gates": gates, "destinations": destinations, "islands": islands}


def page(r):
    def ticket(x):
        return f"#{x['ticket']}" if x.get("ticket") else "none yet"
    pct = lambda v: "-" if v is None else f"{round(v * 100)}%"
    out = ["# What the walkable boundary includes, and what is blocked", "",
           "Generated by `python3 scripts/check_walkable_boundary.py --write`. Do not edit by hand.", "",
           f"The outline covers about {r['boundaryArea']:,} m² including buildings. A visitor can reach about {r['openArea']:,} m² of it today, "
           f"measured at `{r['probedAt'][:8]}`. About {r['openOutside']:,} m² of walkable ground lies just outside the line.", "",
           "A listed gap means Afterlight has no walkable ground there. It does not prove the real path is public.", "",
           "## Places David included", "", "| Place | Boundary | Today | Ticket |", "|---|---|---|---|"]
    for d in r["destinations"]:
        if "name" in d:
            out.append(f"| {d['name']} | {d['where']} | {d['state']} | {'' if d['state'] == 'reached' else ticket(d)} |")
    out += ["", "## Mapped routes", "", "| Route | Boundary | Open inside it | Longest gaps, metres | Ticket |", "|---|---|---|---|---|"]
    for x in sorted(r["routes"], key=lambda x: (x["openShare"] is None, x["openShare"] or 0)):
        gaps = ", ".join(f"{g['metres']} from ({g['from'][0]}, {g['from'][1]}) to ({g['to'][0]}, {g['to'][1]})"
                         for g in sorted(x["gaps"], key=lambda g: -g["metres"])[:3])
        out.append(f"| `{x['id']}` | {x['where']} | {pct(x['openShare'])} | {gaps or 'none'} | {ticket(x) if gaps else ''} |")
    out += ["", "## Joins between the four builds", "", "| Join | Boundary | Open |", "|---|---|---|"]
    out += [f"| `{j['id']}` | {j['where']} | {'yes' if j['open'] else 'no'} |" for j in r["joins"]]
    out += ["", "## Gates", "", "| Gate | Boundary | State |", "|---|---|---|"]
    for g in r["gates"]:
        sides = f", {g['sides'][0]} on the resort side and {g['sides'][1]} on the beach side" if "sides" in g else ""
        out.append(f"| {g['name']} `{g['id']}` | {g['where']} | {g['state']}{sides} |")
    out += ["", "## Other destinations", "", "| Destination | Boundary | Today |", "|---|---|---|"]
    out += [f"| `{d['id']}` | {d['where']} | {d['state']} |" for d in r["destinations"] if "name" not in d]
    out += ["", "## Walkable ground that is cut off", "", "| Around | Area, m² | Build |", "|---|---|---|"]
    out += [f"| ({i['at'][0]}, {i['at'][1]}) | {i['area']} | {', '.join(i['builds'])} |" for i in r["islands"]]
    return "\n".join(out) + "\n"


def problems(b):
    ring, found = b["ring"], []
    n = len(ring)
    edges = [(ring[i], ring[(i + 1) % n]) for i in range(n)]
    for i in range(n):
        if math.dist(*edges[i]) < 0.01:
            found.append(f"repeated point {i}")
        for j in range(i + 2, n):
            if (j + 1) % n != i and crosses(*edges[i], *edges[j]):
                found.append(f"the outline crosses itself at edges {i} and {j}")
    at = 0
    for s in b["segments"]:
        if s["from"] != at:
            found.append(f"segment {s['id']} starts at {s['from']}, expected {at}")
        at = s["to"]
        if s["status"] not in ("sure", "confirm") or not s["errorMetres"] > 0:
            found.append(f"segment {s['id']} has no status or error")
    if at != 0:
        found.append("segments do not go all the way round")
    for key, f in b["fits"].items():
        if len(f["controls"]) < 8 or f["heldOutRmsMetres"] > 3:
            found.append(f"{key}: weak fit, held-out rms {f['heldOutRmsMetres']} m")
    return found


def selftest(b):
    square = [[0, 0], [10, 0], [10, 10], [0, 10]]
    assert inside([5, 5], square) and not inside([15, 5], square) and area(square) == 100
    assert crosses([0, 0], [2, 2], [0, 2], [2, 0]) and not crosses([0, 0], [1, 0], [0, 1], [1, 1])
    bow = {**b, "ring": [[0, 0], [10, 10], [10, 0], [0, 10]], "segments": [], "fits": {}}
    assert any("crosses itself" in p for p in problems(bow)), "a bow tie must fail"
    grid = Walk({"x0": 0, "z0": 0, "nx": 6, "nz": 1, "step": 1, "rows": ["2m3.i"]})
    assert [grid.near([x + 0.5, 0.5], 0.4) for x in range(6)] == list("mm...i")
    assert Walk({"x0": 0, "z0": 0, "nx": 6, "nz": 1, "step": 1, "rows": ["6m"]}).open_area([[1, -1], [4, -1], [4, 2], [1, 2]]) == (3, 3)
    # What David said in words, whatever the pen measures.
    ring = b["ring"]
    for name, at, want in [("Calle Elena", [-155, 39], True), ("Middle Pool", [-128.6, 92], True), ("Barraka", [30, 111], True),
                           ("paseo by the hotel fence", [66, 63.6], True), ("beach", [-20, 230], True),
                           ("Calle Loira", [-180, -32], True), ("bridge end", [147, -31], True), ("eastern beach", [100, 100], True), ("dunes", [-200, 230], True),
                           ("hotel bungalow", [55, 20], False), ("Gregorio Restaurante", [-140, -93], False), ("tennis court", [-105, -121], False), ("sea", [0, 300], False),
                           ("villa west of Dalí", [-214, 103], False), ("tall block", [-35, -55], False)]:
        assert inside(at, ring) is want, f"{name} should be {'inside' if want else 'outside'}"


def main():
    boundary = read("data/walkable_boundary.json")
    selftest(boundary)
    bad = problems(boundary)
    r = report(boundary, read("docs/reviews/walkable-boundary/walk-probe.json"), read("public/path-network.json"),
               read("docs/coverage/walk/report.json"))
    text, md = json.dumps(r, ensure_ascii=False, indent=1) + "\n", page(r)
    if "--write" in sys.argv:
        OUT.write_text(text)
        PAGE.write_text(md)
    elif not OUT.exists() or OUT.read_text() != text or PAGE.read_text() != md:
        bad.append("the report is out of date: run python3 scripts/check_walkable_boundary.py --write")
    for p in bad:
        print("FAIL", p)
    if not bad:
        print(f"Walkable boundary ok: {len(boundary['ring'])} points, {r['openArea']} of {r['boundaryArea']} m² open, "
              f"{sum(bool(x['gaps']) for x in r['routes'])} routes with gaps")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
