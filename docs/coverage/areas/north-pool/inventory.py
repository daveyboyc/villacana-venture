"""Run from repository root. Pass an output directory for a comparison run."""
import hashlib
import json
import re
import sys
from pathlib import Path
from PIL import Image

out = Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)
brief = Path('refs/areas/north-pool.md').read_text().split('## Reviewed references')[1]
sources = []
lines = ['# North pool source inventory', '',
         'Full files decoded from [the reference pack](../../../../refs/areas/north-pool.md). Camera suggestions remain provisional. The hash identifies the exact source image and does not establish placement.', '',
         '| Original | Pixels | Reference status | SHA-256 |', '|---|---|---|---|']
for i, section in enumerate(brief.split('## Suggested by camera position')):
    for row in section.splitlines():
        match = re.match(r'^\| (?:\[.+?\]\(../../(public/[^)]+)\)|`(reference/[^`]+)`)', row)
        if not match:
            continue
        photo = Path(match[1] or match[2])
        with Image.open(photo) as image:
            image.load()
            dims = f'{image.width} × {image.height}'
        status = 'Suggested' if i else 'Reviewed in pack'
        digest = hashlib.sha256(photo.read_bytes()).hexdigest()
        lines.append(f'| [{photo.name}](../../../../{photo}) | {dims} | {status} | `{digest}` |')
        sources.append(photo)
(out/'photos.md').write_text('\n'.join(lines)+'\n')
print(len(sources), 'photos')

# Authored subparts remain inspectable even if the shared D inputs are stale.
def load(stem):
    return json.loads(Path('data', stem+'.json').read_text())

fronts = load('north_pool_frontages')
objects = [o for o in load('objects') if -195 < o.get('x',0) < -154 and 8 < o.get('z',0) < 31]
terraces = [t for t in load('raised_terraces')['terraces'] if t.get('area')=='north-pool']
features = {
    'north_pool_frontages': fronts,
    'ground_plan_north_pool': load('ground_plan_north_pool'),
    'north_west_canopies': load('north_west_canopies'),
    'raised_terraces': terraces,
    'elena_north': load('elena_north')['gateway'],
    'objects': objects,
}
confidence = load('confidence')
def relevant(s):
    return any(key in s for key in ('north-pool', 'north_pool', 'north_west_canopies', 'elena-north-gateway')) or s in {'objects.json:'+o['id'] for o in objects}
overrides = {k:v for k,v in confidence['features'].items() if relevant(k)}
gaps = [g for g in confidence['gaps'] if relevant(str(g))]
pump = next(o for o in objects if o['id']=='o4')
shower = next(s for s in fronts['showers'] if s['id']=='np-shower-east')
from math import dist
offset = dist(shower['at'], [pump['x'], pump['z']])
# Pump core in src/pilot/scene/pool.ts, local z spans -0.45 to 0.402.
from math import radians, sin, cos
a = radians(pump['turn'])
dx, dz = shower['at'][0]-pump['x'], shower['at'][1]-pump['z']
x, z = dx*cos(a)-dz*sin(a), dx*sin(a)+dz*cos(a)
check = dict(centreDistance=offset, localX=x, localZ=z, centreInsideCore=abs(x)<.55 and -.45<z<.402)
report_path = Path('layout-checks.local/coverage/north-pool.json')
report = json.loads(report_path.read_text()) if report_path.exists() else None
result = dict(sources=features, confidenceOverrides=overrides, openEvidence=gaps, eastShower=check, combinedReport=report)
(out/'inventory.json').write_text(json.dumps(result, ensure_ascii=False, separators=(',',':'))+'\n')
print('pump',check,'D valid',report and report['valid'])
