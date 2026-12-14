"""Run from repository root. Map comparison in unrotated model metres."""
from pathlib import Path
import json
from PIL import Image, ImageDraw
root = Path("public/map")
geo = json.loads((root/"ground.json").read_text())
im = Image.open(root/"ground.jpg")
sx = im.width/(geo["maxX"]-geo["minX"])
sz = im.height/(geo["maxZ"]-geo["minZ"])
im = im.transform((1120,740),Image.Transform.AFFINE,
    (sx/22,0,(-179-geo["minX"])*sx,0,sz/22,(94-geo["minZ"])*sz),Image.Resampling.BICUBIC)
d = ImageDraw.Draw(im)
def trace(r, color, width=2):
    d.line([((x+179)*22,(z-94)*22) for x,z in r],fill=color,width=width)
def point(s,c=0):
    return (-167.692+.855633667*s+.517581905*c,120.859-.517581905*s+.855633667*c)
skeleton=json.loads((root/"skeleton.json").read_text())
for b in skeleton["buildings"]:
    trace(b["ring"],"white",1)
for street in skeleton["streets"]:
    if 'Eva' in str(street):
        trace(street['points'],"#ff5062",3)
for c in [-1,1]:
    trace([point(0,c),point(29.5,c),point(34.562,c-.88552)],"#00ffef",3)
for wall in json.load(open("data/eva_west_frontages.json"))["walls"]:
    trace([point(*wall["from"]),point(*wall["to"])],"#ffc448",4)
for s in [0,5,10,15,20,25,30,34.562]:
    trace([point(s,-1),point(s,1)],"white")
    x,z=point(s,1.4)
    d.text(((x+179)*22,(z-94)*22),str(s),fill="white",stroke_width=2,stroke_fill="black")
d.rectangle((0,690,1120,740), fill="#152331")
d.text((15,699),"W2   |   Cyan: proposed lane edges    Red: mapped Eva    White: registry and stations (m)    Amber: reference walls",fill="white")
d.text((15,718),"Esri World Imagery (ground.json)   |   North up   |   Concept overlay only. Canopies obscure the pinch.",fill="white")
im.save("docs/reviews/pilot/W2/plan.jpg",quality=92)
