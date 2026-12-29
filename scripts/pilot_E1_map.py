"""Run from repository root. Map comparison in unrotated model metres."""
from pathlib import Path
import json
from PIL import Image, ImageDraw
root = Path("public/map")
geo = json.loads((root/"ground.json").read_text())
im = Image.open(root/"ground.jpg")
sx = im.width/(geo["maxX"]-geo["minX"])
sz = im.height/(geo["maxZ"]-geo["minZ"])
im = im.transform((1120,810),Image.Transform.AFFINE,
    (sx/20,0,(-141-geo["minX"])*sx,0,sz/20,(13-geo["minZ"])*sz),Image.Resampling.BICUBIC)
d = ImageDraw.Draw(im)
def trace(r, color, width=2):
    d.line([((x+141)*20,(z-13)*20) for x,z in r],fill=color,width=width)
def point(s,c=0):
    return (-194.62+.859*s+.512*c,82.22-.512*s+.859*c)
skeleton=json.loads((root/"skeleton.json").read_text())
for b in skeleton["buildings"]:
    trace(b["ring"],"white",1)
for street in skeleton["streets"]:
    if street["id"] in ("cervantes","alberto"):
        trace(street["points"],"#ff5062",3)
for c in [-.95,.95]:
    trace([point(71.7,c),point(123,c)],"#00ffef",3)
for a,b,c,e in [(91.2,93.6,-.8,-.02),(118.45,119.4,-1.8,-.95),(119.42,120.18,-1.79,-.95),(93.6,96.6,-2,.95),(96.9,109.8,-4.65,-4.43)]:
    trace([point(i,j) for i,j in [(a,c),(a,e),(b,e),(b,c),(a,c)]],"#ffc448",2)
for s in [71.7,80,91.2,93.6,96.6,110,119,123]:
    x,z=point(s,1.5)
    d.text(((x+141)*20,(z-13)*20),str(s),fill="white",stroke_width=2,stroke_fill="black")
d.rectangle((0,760,1120,810), fill="#152331")
d.text((15,769),"E1   |   Cyan proposed paving    Red skeleton    White registry and stations (m)    Amber steps, seat, crossing and wall",fill="white")
d.text((15,788),"Esri World Imagery (ground.json)   |   North up   |   Concept overlay only. Trees obscure the steps.",fill="white")
im.save("docs/reviews/pilot/E1/plan.jpg",quality=92)
