"""The kerb and plumbago once built east of Elena duplicate the bed west of the mouth: retired, and nothing draws them."""
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
w,=json.loads((ROOT/'data/cervantes_east_hedge.json').read_text())['walls']
beds={b['id'] for v in json.loads((ROOT/'data/cervantes_lane_edges.json').read_text()).values() if isinstance(v,list) for b in v if isinstance(b,dict) and 'id' in b}
assert w['retired']['by']==['cervantes_lane_edges.json:cervantes-elena-corner-bed'] and 'cervantes-elena-corner-bed' in beds, 'the bed it duplicates must stand'
assert w['retired'].get('review',{}).get('decision')=='approved', 'retirement needs its independent review'
users={p.name for p in (ROOT/'src').rglob('*.ts') if 'cervantes_east_hedge.json' in p.read_text()}
assert users=={'cervantes-walls.ts'}, f'only the filtered wall list may read the retired record: {users}'
assert '.retired' in (ROOT/'src/cervantes-walls.ts').read_text()
print('Cervantes east hedge: retired duplicate, not drawn or solid PASS')
