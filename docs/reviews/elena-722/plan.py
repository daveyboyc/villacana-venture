"""Run from repo root with numpy and matplotlib. Optionally pass the j5q0 note.json."""
import json
import sys
from pathlib import Path

import matplotlib.pyplot as plt
import numpy as np

data = json.loads(Path("public/map/skeleton.json").read_text())
block = next(b for b in data["buildings"] if b["id"] == "6265601UF1366N_part1")
ring = np.array(block["ring"])
hole = np.array(block["holes"][0])
street = np.array(next(s for s in data["streets"] if s["id"] == "elena-south")["points"])
# play-notes@2a6394db, feedback/play-notes/2026-12-28T23-07-00Z_elena-south_j5q0/note.json
camera = np.array([-145.31293331810824, 72.64733339107218])
hit = np.array([-143.743, 71.25])
if len(sys.argv) > 1:
    note = json.loads(Path(sys.argv[1]).read_text())
    assert note["id"] == "2026-12-28T23-07-00Z_elena-south_j5q0"
    camera = np.array(note["camera"]["position"])[[0, 2]]
    hit = np.array(note["raycast"]["hits"][0]["point"])[[0, 2]]

front, back = ring[[-3, 0]], hole[[21, 22]]
a, b = front.mean(axis=0), back.mean(axis=0)
along = (front[0] - front[1]) / np.linalg.norm(front[0] - front[1])
normal = np.array([along[1], -along[0]])
inset, offset = (hit - a) @ normal, (hit - a) @ along
depth, drift = (b - a) @ normal, (b - a) @ along

ink, muted, teal, rust = "#172f41", "#485e69", "#006e68", "#b13b15"
fig = plt.figure(figsize=(13, 7.6), facecolor="white")
ax = fig.add_axes([0.06, 0.13, 0.575, 0.72], facecolor="#f9f8f3")
ax.set(xlim=(-150, -130), ylim=(78, 62), aspect="equal")
ax.tick_params(colors=muted, length=0, pad=6, labelsize=10)
ax.set_xticks(range(-150, -129, 4))
ax.set_yticks(range(62, 79, 4))
for spine in ax.spines.values():
    spine.set_color("#c0cbcc")
ax.fill(*ring.T, color="#e0e6eb", ec=ink, lw=1.6)
ax.fill(*hole.T, color="#d6ece0", ec=ink, lw=1.6)
ax.plot(*street.T, color="#bd8052", lw=2.4)
ax.text(-148.95, 68, "Elena south axis", rotation=-58, ha="center", color="#8b542b", fontsize=10)
ax.text(-140.6, 64.5, "Two-storey block", ha="center", color=muted, fontsize=11)
ax.plot(*front.T, color=teal, ls=":", lw=2.5)
ax.plot(*back.T, color=teal, lw=3.5)
ax.plot(*np.array([a, b]).T, color=teal, ls=(0, (3, 3)), lw=1.7)
ax.plot(*np.array([camera, hit]).T, color=rust, lw=2)
for pt, label, pos, color in [(a, "A", (-146.9, 70.9), teal), (b, "B", (-135.8, 65.0), teal),
                              (camera, "C", (-147, 73.6), rust), (hit, "H", (-141.7, 72.7), rust)]:
    ax.plot(*pt, "o", ms=8, color=color, mec="white", zorder=4)
    ax.annotate(label, pt, pos, color="white", weight="bold", ha="center", va="center",
                arrowprops=dict(arrowstyle="-", color=color, lw=1.2, shrinkB=4),
                bbox=dict(boxstyle="circle,pad=0.32", fc=color, ec="white"), fontsize=11)
ax.annotate("N", (-131.2, 63), (-131.2, 64.6), ha="center", color=ink, weight="bold",
            arrowprops=dict(arrowstyle="-|>", color=ink, lw=1.5))
ax.plot([-149, -147], [77, 77], "|-", color=ink, lw=2, ms=10)
ax.text(-148, 76.55, "2 m", color=ink, ha="center", fontsize=10)
ax.set_xlabel("East X (m)", color=muted)
ax.set_ylabel("South Z (m)", color=muted)
fig.text(.064, .934, "Calle Elena 25", color=ink, weight="bold", fontsize=22)
fig.text(.064, .886, "Saved view j5q0   /   Registry block " + block["id"], color=muted, fontsize=13)
def xy(point):
    return f"({point[0]:.3f}, {point[1]:.3f})"

for y, color, title, body in [
    (.80, rust, "Saved view  ·  #722",
     f"C    Camera   {xy(camera)}\nH    Stucco   {xy(hit)}\n\nThe ray hits {inset:.2f} m behind the\ndotted line and {offset:.2f} m southeast\nof its midpoint along the frontage."),
    (.49, teal, "Registry midpoints",
     f"A    Street recess   {xy(a)}\nB    Courtyard edge   {xy(b)}\n\nFrom A, B lies {depth:.2f} m inward and\n{drift:.2f} m along the frontage."),
    (.215, ink, "Provisional alignment",
     "The dashed line compares map anchors.\nThe arch width, far exit and right of\naccess remain unverified.")]:
    fig.text(.655, y, title, weight="bold", color=color, fontsize=14)
    fig.text(.655, y-.035, body, va="top", fontsize=11.5, linespacing=1.4, color=ink)
fig.savefig(Path(__file__).with_suffix(".png"), dpi=140)
