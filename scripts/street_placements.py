"""Validate the scope of a single inferred Afterlight street. No placement approval."""
import json
import math
from pathlib import Path

SCENES = {'eva': 'E2', 'teodoro': 'E2', 'jorge': 'J2', 'guillermo': 'J2',
          'cervantes': 'E1', 'dali': 'D2', 'patricia': 'W2', 'silvia': 'MP2'}
LAYOUTS = {'cottage', 'terrace', 'gallery'}
PIECES = {'bench', 'planter', 'wall', 'hedge', 'shrub', 'vine', 'gate', 'arch',
          'lamp', 'window', 'door', 'balcony'}


def validate_street(root, street, plan):
    def require(ok, reason):
        if not ok:
            raise ValueError(f'{street}: {reason}')

    def read(name):
        return json.loads((root / name).read_text())

    require(street in SCENES and plan['street'] == street and plan['scene'] == SCENES[street],
            'wrong street, file or scene')
    require(set(plan) == {'street', 'scene', 'confidence', 'basis', 'fronts', 'pieces'}
            and plan['confidence'] == 'inferred' and isinstance(plan['basis'], str) and plan['basis'].strip(),
            'only inferred kit groups with an explicit basis are eligible')
    require(isinstance(plan['fronts'], list) and isinstance(plan['pieces'], list)
            and (plan['fronts'] or plan['pieces']), 'empty or invalid group')
    buildings = {b['id']: b for b in read('public/map/skeleton.json')['buildings']}
    taken = {(r['building'], i) for name in ('eva_east_fronts', 'eva_bench_fronts')
             for r in read(f'data/{name}.json')['rows'] for i in r['edges']}
    taken.update((r['building'], r['edge']) for name in ('south_pool_fronts', 'facade_kit')
                 for r in read(f'data/{name}.json')['walls'])
    taken.add(('6364501UF1366S_part5', 19))
    for other in (root/'data/streets').glob('*.json'):
        if other.stem != street and read(other)['scene'] == plan['scene']:
            taken.update((r['building'], r['edge']) for r in read(other)['fronts'])
    for row in plan['fronts']:
        key = row['building'], row['edge']
        require(plan['scene'] in ('E2', 'J2') and key not in taken, f'protected or repeated edge {key}')
        taken.add(key)
        b = buildings[key[0]]
        ring, i = b['ring'], key[1]
        require(not b.get('passage') and type(i) is int and 0 <= i < len(ring)
                and set(row) <= {'building', 'edge', 'bays', 'mirror', 'upperOnly'}
                and isinstance(row.get('upperOnly', False), bool)
                and isinstance(row.get('mirror', False), bool), f'invalid front {key}')
        bays = row['bays']
        require(isinstance(bays, list) and bays and set(bays) <= LAYOUTS
                and not (row.get('upperOnly') and 'cottage' in bays)
                and b['floors'] >= (1 if set(bays) == {'cottage'} else 2)
                and math.dist(ring[i], ring[(i+1) % len(ring)]) >= 2.2*len(bays),
                f'invalid layout or insufficient width/storeys {key}')
    for p in plan['pieces']:
        require(p['kind'] in PIECES and set(p) <= {'kind','x','z','width','height','yaw','lift'},
                'unknown fitting or field')
        require({'x','z'} <= set(p) and all(type(v) in (float,int) and math.isfinite(v)
                for k,v in p.items() if k != 'kind'), 'finite scene coordinates required')
        require(0.3 <= p.get('width',1) <= 20 and 0.15 <= p.get('height',1) <= 6
                and (p['kind'] != 'arch' or p.get('width',1) >= 1.5), 'invalid dimensions')


def street_errors(root, changed):
    paths = [Path(p) for p in changed if p.startswith('data/streets/') and p.endswith('.json')]
    if not paths:
        return []
    if len(paths) != 1:
        return ['Use one inferred street group per PR']
    path = paths[0]
    if path.parent != Path('data/streets') or not (root/path).is_file():
        return [f'{path}: cannot remove a street or nest placements']
    try:
        validate_street(root, path.stem, json.loads((root/path).read_text()))
    except (KeyError, TypeError, ValueError, IndexError) as error:
        return [f'{path}: invalid street kit group: {error}']
    print(f'NOTE: {path} INFERRED, unverified. One independent whole-street PASS on this exact PR head required before merge.')
    return []
