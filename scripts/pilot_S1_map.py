"""Plot the provisional Silvia lane and disputed lateral transform."""
import json
from pathlib import Path

import matplotlib.pyplot as plt
from PIL import Image


def read(path):
    return json.loads(Path(path).read_text())


gate = read('data/middle_pool_south_gate.json')
dx, dz = gate['forward']
x, z = gate['center']


def at(a, c):
    return x + a*dx - c*dz, z + a*dz + c*dx


fig, ax = plt.subplots(figsize=(7, 9))
g = read('public/map/ground.json')
ax.imshow(Image.open('public/map/ground.jpg'), extent=[g['minX'], g['maxX'], g['maxZ'], g['minZ']])
for b in read('public/map/skeleton.json')['buildings']:
    ax.fill(*zip(*b['ring']), fc='none', ec='white', lw=.85)
for street in read('data/street_layout.json')['streets']:
    if street['id'] in ['patricia', 'silvia-north', 'silvia-south']:
        ax.plot(*zip(*street['points']), '--', color='gold')
lane = read('data/middle_pool_lane_frontages.json')['paving']['sections']
for rows, color, name in [(lane,'#53ffff','MP2'), ([lane[-1],[26,-.45,1.5],[29.7,-.45,1.5]],'#88ff67','S1 estimate')]:
    ring = [at(a,l) for a,l,r in rows] + [at(a,r) for a,l,r in reversed(rows)]
    ax.fill(*zip(*ring),fc=color,alpha=.65,label=name)
t = read('data/silvia_map.json')
p,q = t['entry']
u,v = t['forward']
ax.arrow(p,q,7.2*u,7.2*v,width=.2,color='salmon',length_includes_head=True)
for a,c,s in [(0,0,'Gate'),(16.2,0,'MP2 end'),(29.7,0,'S1 end'),(30.37,5,'S2'),(14.6,9,'Disputed west axis')]:
    ax.text(*at(a,c),s,color='white',backgroundcolor='#163047',fontsize=9)
ax.set(xlim=(-136,-104),ylim=(137,99),xlabel='East (m)   ·   Esri World Imagery z19   ·   Registry in white',ylabel='South (m)',title='Silvia north   /   Mapped street axes in yellow')
ax.legend(loc='upper right')
fig.savefig('docs/reviews/pilot/S1/plan.png',bbox_inches='tight',dpi=130)
