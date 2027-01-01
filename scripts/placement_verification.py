"""Fail-closed placement evidence policy. This validates records, not image content.

A reviewed placement is bound to model/source/artifact bytes, measured controls,
held-out validation points and a second reviewer's attestation. Open reports win.
Photo diagnostics remain separate and cannot grant placement verification.
"""
from __future__ import annotations
import datetime
import hashlib
import itertools
import json
import math
import re
import struct
from pathlib import Path

FRAME = 'map-metres-east-south'
MAX_TOLERANCE_M = 2.0
# Dave's measured approval (2026-11-01, docs/PLACEMENT_VERIFICATION.md).
MEASURED_RMS_M = 0.3
MIN_STATION_SPACING_M = 1.0
# Held-out points and camera checks are reported, not fitted, but ones this far out contradict the claim.
MAX_HELD_OUT_RMS_M = 0.6
MAX_CAMERA_CHECK_M = 1.5
MIN_HELD_OUT_PX = 5
MIN_HELD_OUT_M = 0.5
# Fields the measured approval covers. Heights, widths, openings and everything else need their own evidence.
OUTLINE_FIELDS = frozenset({'ring', 'points'})
# Fields that change how a feature looks, not where it stands. PHOTO_LOOP_PRD step 4: these are
# proved by a second agent's side-by-side judgement instead of a placement measurement.
LOOKS_FIELDS = frozenset({'planting', 'species', 'material', 'colour', 'color', 'flowerColour'})
# An owner-approved estimate must point at the owner's decision on this repository's GitHub.
OWNER = 'David (project owner)'
OWNER_DECISION = re.compile(r'https://github\.com/daveyboyc/villacana-venture/(?:issues|pull)/\d+#issuecomment-\d+')
# Each owner decision and the exact changes it covers, kept apart from the data that claims it. A record in
# placement_reviews.json counts only when it matches its entry here; adding an entry is a policy change to review.
OWNER_ESTIMATES = {
    # The former overlay was excluded from the graph. Pin its actual file
    # bytes on the base side and the promoted feature digest on the PR side.
    'walkable-boundary-791': {'source': 'https://github.com/daveyboyc/villacana-venture/pull/791#issuecomment-8200810005', 'changes': {
        'walkable_boundary.json:walkable-boundary':
            ('f867d160198ab0da65d5adefc8db62d18f1fddae36d0a04a4f089cae00ffba2b',
             '06c9fbf1728d151d8cf71188a2f3c5bd7fd77e782b84fed7dbce872071010fb9'),
    }},
    # First registration of a new feature, allowed by David for this tunnel only (#837, 31 December 2026).
    # 'new' means main has no such feature. No other entry may use it.
    'elena-25-mouth-837': {'source': 'https://github.com/daveyboyc/villacana-venture/pull/837#issuecomment-8253607524', 'changes': {
        'elena_25.json:elena-25-mouth':
            ('new', '77763a2285124fd98967985c10cf1c765249ef5030dca57c009b26953ac38242'),
    }},
    'alberto-22-40-passage': {'source': 'https://github.com/daveyboyc/villacana-venture/pull/837#issuecomment-8253607524', 'changes': {
        'alberto_passage.json:calle-alberto-22-40-porch':
            ('d151bb8918d9e385ff0ece7308641373808af74faa0c52e86c474a3c7f209ed3',
             '0899ff0d2c099ea2f95f2ae48be7ae7edd1cb202983408ddf518279e01ffcb4e'),
        'alberto_passage.json:calle-alberto-22-40-route':
            ('2ce9edf53df5f57d56dd7464320e26281b5eee55c0675ab0ba32f5e8eb84bbc7',
             '60902454081d5e2eeade306b983dce6871055b76d02aaacc3dee23d97dbda30b'),
    }},
    'south-gate-617': {'source': 'https://github.com/daveyboyc/villacana-venture/pull/742#issuecomment-8194740704', 'changes': {
        'entrance_planters.json:silvia-pool-entry-hedge-kerb':
            ('bb4a8ddad4b85adc5e2cf213cd9c21b65f7a9e93912483b927c59273846e14fa',
             '143af4ef7b9bbcdc28f3c86ded06689f4599cbae6506c6776f05eac98cb83f45'),
        'middle_pool_lane_frontages.json:silvia-outdoor-apron':
            ('7ef29e3bd72a0d2b2722e3fbd5dd7b4ec9a90ca2c6cdfb77fd3ebb3badb2362b',
             '5de3c973595e26e4b61a46c0c564e36e0115fbca5a1374da29f52359fdc904f9'),
        'middle_pool_lane_frontages.json:south-lane-four-column-paving':
            ('8e121a828ec1b29712b506c18a6edcfffd0ea119b8437b445eaca52e4fd50aff',
             '9f90fc33ceef293d7117b2e90dd146a85da1a4effb7960883471c0fbbe53eb60'),
        'middle_pool_lane_frontages.json:south-lane-left-border':
            ('e910eecc9af2a34e2ac68c9c8d9bb47f2d33ca70b50022e057c87ecef3fbb782',
             'ebe8d4d219ed0930e70d3f13eb41a752db8c539219b94cb81fb80308f92f281e'),
        'middle_pool_lane_frontages.json:south-lane-right-far-bed':
            ('e26f54da253d09d043a39ac5806b8de5147849a4d70e13165728c217dc7020bc',
             '11f3f8c832a1a15128117b45c978e31b81385bf832350e09e08a75b907b145d7'),
        'middle_pool_lane_frontages.json:south-lane-right-far-grille':
            ('87099f91567fae8909d8f770266474dde32348c9cc91c90ef38518ae5d476546',
             '86c9d75cb81bb0340c0b71a92b93e1e8d9143376cbedaa2ca44c8a5bab8075ee'),
        'middle_pool_lane_frontages.json:south-lane-right-near-bed':
            ('7754e228e87ca385d2b9c47ea698fc9a7e047e2a9d3eb08e5463e56d3c646882',
             '5f144c13f1fafd30eeabc5b392c31ac38c129f9024c79b2caa15193372d8ad27'),
        'middle_pool_lane_frontages.json:south-lane-right-near-grille':
            ('22c9dd3b9266386c3ef88ad5c58d81d20ae6df6c9ae45aebd5f477544e795903',
             '9a01d17a29d26e35ee76233e2796a0e8cd7699d5e3bba6c1594ea7938bdc9a78'),
        'middle_pool_south_gate.json:middle-pool-south-east-hedge':
            ('1e5d81fba0283952cfeb3489ce4fe023d789fdb37a0b9d1d7f3b7916106fa74b',
             'c686ee4a050adff5d251671b02c43c76f03615de775ba8e912ab0db87b4deb64'),
        'middle_pool_south_gate.json:middle-pool-south-forecourt':
            ('8a255f552015d7618370c8ebcaf97669e9820110846de0bc851507afcec179ac',
             '6d2350f5de783ad3b2f416a84104d3efe921f8a80a3b6020031e80efaa555a57'),
        'middle_pool_south_gate.json:middle-pool-south-gate':
            ('f5d2d894b1869671a6addb99cffd0aeaed140eb6567f0e4ea01d55bece3e7959',
             'f4673f1f8213440c87772f7e4f4dc93a547da0692a25539b90172692337c6f4e'),
    }},
}
# Frozen historical completions retain their reviews without receiving placement approval.
EXISTING_COMPLETIONS = frozenset('''elena-garden-door elena-east-patios cervantes-east-south-patios
cervantes-north-patios cervantes-east-hedge middle-pool-south-gate middle-pool-sw-steps
middle-pool-north-entrance middle-pool-raised-patios eva-walled-lawn elena-gated-entry
picasso-service-road barraka-boardwalk shoreline-check north-pool-garden-walls
paseo-details paseo-house-clearance paseo-retaining-wall paseo-retrace-line
cervantes-door-steps cervantes-steps-treads door-sills elena-east-patios junction-lawns
raised-terraces seaward-lanes-paving south-pool-seaward-level north-pool-west-frontage
north-pool-alignment-audit unified-reference-map'''.split())
# photo-camera.ts handles camera poses and reads the existing scene for QA and exports.
# Play controls, transient practice targets and screenshot overlays do not
# build resort features. Keep slice.ts and all resort renderers fingerprinted.
# Roam reads existing rings for camera clearance and changes the sky, lighting
# and audio. The ring factories, geometry, terrain, scene and base lights remain
# fingerprinted. No placement data belongs in these presentation modules.
# The finish-* modules (the Afterlight look, docs/FINISHES.md) change only how materials
# compile and what light falls on them. Dave agreed to list them on 2026-12-24.
UI_MODULES = {'afterlight.ts', 'roam-navigation.ts', 'roam-locator.ts', 'roam-camera.ts', 'roam-sound.ts', 'roam-atmosphere.ts',
              'notes-tool.ts', 'play-notes.ts', 'play-notes-store.ts', 'play-notes-canvas.ts',
              'notes-export.ts', 'notes-export-page.ts',
              'finish-afterlight.ts', 'finish-ao.ts', 'finish-bloom.ts', 'finish-composite.ts',
              'finish-exposure.ts', 'finish-fullscreen.ts', 'finish-leaves.ts', 'finish-materials.ts', 'finish-reflect.ts', 'finish-sky.ts',
              'finish-switch.ts', 'finish-water.ts',
              'app.ts', 'photo-library.ts', 'references.ts', 'asset.ts', 'photo-camera.ts', 'scorecard.ts', 'confidence.ts'}
WORKFLOW_DATA = {'areas.json', 'build_queue.json', 'photo_checks.json', 'photo_positions.json',
                 'photo_annotations.json', 'reference_tags.json', 'placement_reviews.json', 'photo_poses.json',
                 'confidence.json', 'acceptance_standard.json', 'discrepancies.json', 'evidence_requests.json',
                 'geometry_baseline.json',
                 # Requests, coverage grades and surveys: shown or checked, never drawn.
                 'photo_requests.json', 'photo_coverage.json', 'levels_survey.json', 'path_network.json'}


def digest(value):
    return hashlib.sha256(json.dumps(value, sort_keys=True, separators=(',', ':'), ensure_ascii=False).encode()).hexdigest()


def file_hash(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def safe_file(root, path):
    if not isinstance(path, str) or not path or Path(path).is_absolute():
        raise ValueError('file paths must be relative to the public repository')
    target = (root / path).resolve()
    if not target.is_relative_to(root.resolve()) or not target.is_file():
        raise ValueError(f'file unavailable or outside public repository: {path}')
    return target


def photo_summary(required, checks):
    """An incomplete or non-comparable source set cannot be promoted by one match."""
    relevant = [c for c in checks if c.get('photo') in required]
    results = {c.get('result') for c in relevant}
    if 'differs' in results:
        return 'differs'
    if not relevant:
        return 'unchecked'
    if set(required) - {c.get('photo') for c in relevant}:
        return 'incomplete'
    if 'not-comparable' in results:
        return 'not-comparable'
    return 'matches' if results == {'matches'} else 'incomplete'


def geometry_data(value):
    """Descriptive/citation edits do not move geometry; keep all other model inputs."""
    descriptive={'about','basis','name','trust','evidence','note','notes','source','sources'}
    if isinstance(value,dict):return {k:geometry_data(v) for k,v in value.items() if k not in descriptive}
    if isinstance(value,list):return [geometry_data(v) for v in value]
    return value


def short(value):
    return digest(value)[:16]


def split_records(value, ids):
    """Take the feature records out of a data file.

    Returns {id: record}, {id: count}, everything they share, and the order of ids in each list
    (renderers read some lists by position, so a reorder can move things).
    """
    records, counts, order = {}, {}, {}
    def note(id, record):
        counts[id] = counts.get(id, 0) + 1
        records[id] = record
    def inside(item, owner):
        # A record nested in another feature's record moves with it, so it carries the whole outer record.
        if isinstance(item, dict):
            if item.get('id') in ids and item is not owner:
                note(item['id'], owner)
            for v in item.values(): inside(v, owner)
        elif isinstance(item, list):
            for v in item: inside(v, owner)
    def strip(item, path=''):
        if isinstance(item, dict):
            if isinstance(item.get('id'), str) and item['id'] in ids:
                note(item['id'], item)
                order.setdefault(path, []).append(item['id'])
                inside(item, item)
                return None
            return {k: strip(v, f'{path}/{k}') for k, v in item.items()}
        if isinstance(item, list):
            return [v for v in (strip(v, path) for v in item) if v is not None]
        return item
    shared = strip(value)
    return records, counts, shared, order


def record_digests(record):
    """Per-field digests. Only a plain word can be a look: a `planting` object also holds heights and positions."""
    return {('~' if k in LOOKS_FIELDS and isinstance(v, str) else '')+k: short(v) for k, v in geometry_data(record).items()}


def mentioned(value, ids):
    if isinstance(value, dict): return set().union(*(mentioned(v, ids) for v in value.values()))
    if isinstance(value, list): return set().union(*(mentioned(v, ids) for v in value))
    return {value} if isinstance(value, str) and value in ids else set()


def feature_states(root, models, data_files):
    """What each feature itself is made of, so a neighbour's edit does not count as moving it.

    `record` digests its own fields. `basis` digests what positions it from outside those fields:
    the file's shared values and any same-file features it names. A feature whose record cannot be
    identified exactly once falls back to the whole file.
    """
    by_file, states, corners = {}, {}, {}
    for model in models:
        name, _, key = model['id'].partition(':')
        if name in data_files: by_file.setdefault(name, set()).add(key)
    split = {}
    for name, ids in by_file.items():
        records, counts, shared, _ = split_records(json.loads(data_files[name].read_text()), ids)
        lost = {k: records[k] for k in records if counts[k] != 1}
        split[name] = (records, counts, short([geometry_data(shared), geometry_data(lost)]), ids)
    for model in models:
        name, _, key = model['id'].partition(':')
        outline = {k: v for k, v in geometry_data(model).items() if k not in LOOKS_FIELDS}
        drawn = {k: v for k, v in outline.items() if k not in OUTLINE_FIELDS}
        corners[model['id']] = {k: v for k, v in outline.items() if k in OUTLINE_FIELDS}
        if name not in data_files:
            record, basis = {k: short(v) for k, v in {**outline, 'name': model.get('name')}.items()}, ''  # slice.ts finds a road by name
        else:
            records, counts, shared, ids = split[name]
            if counts.get(key) != 1:
                record, basis = {'*': short(geometry_data(json.loads(data_files[name].read_text())))}, short(outline)
            else:
                linked, queue = set(), [key]
                while queue:
                    for other in mentioned(records[queue.pop()], ids) - linked - {key}:
                        linked.add(other); queue.append(other)
                record = record_digests(records[key])
                basis = short([shared, drawn, {k: geometry_data(records[k]) for k in sorted(linked)}])
        states[model['id']] = {'record': record, 'basis': basis, 'featureDigest': digest([record, basis, corners[model['id']]])}
        if name in data_files and counts.get(key) == 1: states[model['id']]['recordDigest'] = retirement_snapshot(records[key])
    single = {f'{name}:{key}': records[key] for name, (records, counts, _, _) in split.items() for key in records if counts[key] == 1}
    standing = {m['id'] for m in models} - {id for id, record in single.items() if 'retired' in record}
    for id in states:
        if 'retired' in single.get(id, {}):
            states[id]['retirement'] = retirement_errors(root, id, single[id], standing) or 'reviewed'
            states[id]['unreviewedDigest'] = unreviewed_digest(states[id]['basis'], single[id], corners[id])
    return states


def unreviewed_digest(basis, record, corners):
    """The retired feature's digest as it was before anyone reviewed it, so recording the review is not a new change."""
    retired = record['retired']
    bare = {**record, 'retired': {k: v for k, v in retired.items() if k != 'review'} if isinstance(retired, dict) else retired}
    return digest([record_digests(bare), basis, corners])


def retirement_snapshot(record):
    """What the reviewer agreed to retire: the record exactly as it stood, citations included."""
    return digest({k: v for k, v in record.items() if k != 'retired'})


def retirement_errors(root, id, record, standing):
    """Why a `retired` record does not count as an independently reviewed retirement; empty when it does."""
    retired, errors = record['retired'], []
    if not isinstance(retired, dict) or not isinstance(retired.get('review'), dict): return ['needs a review by a second agent']
    review = retired['review']
    text = lambda value: value.strip().casefold() if isinstance(value, str) else ''
    if not text(retired.get('why')) or not real_date(retired.get('date')): errors.append('needs a reason and a date')
    by = retired.get('by')
    if not isinstance(by, list) or not by or any(not isinstance(b, str) or b not in standing for b in by): errors.append('must name features, not retired themselves, that show what the photos really show')
    if not text(retired.get('author')) or not text(review.get('reviewer')) or text(retired.get('author')) == text(review.get('reviewer')): errors.append('needs a reviewer different from its author')
    if review.get('decision') != 'approved' or not real_date(review.get('date')): errors.append('needs a dated approval')
    inspected = review.get('sourcesInspected')
    if not record.get('evidence'): errors.append('needs the feature to cite photos: with none, nothing shows it is not there')
    elif not isinstance(inspected, list) or any(p not in inspected for p in record['evidence']): errors.append('the reviewer must inspect every photo the feature cites')
    if review.get('snapshot') != retirement_snapshot(record): errors.append('the feature changed after its retirement was reviewed')
    try:
        found = review.get('findings')
        if file_hash(safe_file(root, found['path'])) != found['sha256']: errors.append('the review findings changed')
    except (ValueError, OSError, TypeError, KeyError): errors.append('needs a findings file with its sha256')
    return errors


def model_files(root):
    """Per-file digests of the model inputs, so an edit no feature accounts for is still caught."""
    paths = [p for p in (root/'data').glob('*.json') if p.name not in WORKFLOW_DATA] + list((root/'public/map').glob('*.json'))
    return {**{p.relative_to(root).as_posix(): short(geometry_data(json.loads(p.read_text()))) for p in sorted(paths)},
            'public/map/skeleton.json': registry_remainder(root), **correction_entries(root)}


def registry_remainder(root):
    """The skeleton without the outlines its listed features carry, so an approved house cannot excuse the rest."""
    skeleton = json.loads((root/'public/map/skeleton.json').read_text())
    strip = lambda items, fields: [{a: b for a, b in item.items() if a not in fields} for item in items]
    for key in ('buildings', 'pools'):
        if key in skeleton: skeleton[key] = strip(skeleton[key], {'ring'})
    # Street features read boundaryReference.roads. The copy in `streets` is excused only while it agrees with its road.
    line = {'points', 'width'}
    roads = {road['id']: road for road in skeleton.get('boundaryReference', {}).get('roads', [])}
    if roads:
        skeleton['boundaryReference'] = {**skeleton['boundaryReference'], 'roads': strip(roads.values(), line)}
        skeleton['streets'] = [strip([s], line)[0] if s['id'] in roads and all(s.get(k) == roads[s['id']].get(k) for k in line) else s
                               for s in skeleton.get('streets', [])]
    return short(geometry_data(skeleton))


# Files that hold the measured corrections build_skeleton.py applies to registry outlines, and what they correct.
CORRECTIONS = {'pool_ring_corrections.json': 'pool', 'registry_corrections.json': 'building'}


def correction_entries(root):
    """Digest each correction by the feature it belongs to, `file#feature id`, and the rest of the file on its own."""
    out = {}
    for name, kind in CORRECTIONS.items():
        if not (root/'data'/name).is_file(): continue
        entries, rest = {}, {}
        for key, value in json.loads((root/'data'/name).read_text()).items():
            if isinstance(value, list) and all(isinstance(v, dict) and 'id' in v for v in value):
                rest[key] = []
                for item in value: entries.setdefault(item['id'], []).append([key, item])
            else: rest[key] = value
        out['data/'+name] = short(geometry_data(rest))
        out.update({f'data/{name}#{kind}:{id}': short(geometry_data(value)) for id, value in sorted(entries.items())})
    return out


def model_order(root, models):
    """{file: {list path: [feature ids in order]}}"""
    ids = {}
    for model in models:
        name, _, key = model['id'].partition(':')
        if name.endswith('.json') and name not in WORKFLOW_DATA and (root/'data'/name).is_file(): ids.setdefault(name, set()).add(key)
    return {name: split_records(json.loads((root/'data'/name).read_text()), keys)[3] for name, keys in sorted(ids.items())}


def model_inventory(root, models):
    """Per-feature input digests plus a conservative shared renderer context digest."""
    renderers = {p.relative_to(root).as_posix(): file_hash(p) for p in sorted((root/'src').rglob('*.ts')) if p.name not in UI_MODULES}
    data_files = {p.name: p for p in (root/'data').glob('*.json') if p.name not in WORKFLOW_DATA}
    context = digest({'renderers': renderers, 'data':{name:digest(geometry_data(json.loads(path.read_text()))) for name,path in sorted(data_files.items())},
                      'frame': json.loads((root/'public/map/skeleton.json').read_text())['origin'], 'groundFrame': file_hash(root/'public/map/ground.json')})
    modules = {}
    for name in data_files:
        direct = [path for path in renderers if re.search(r'[\'\"][^\'\"]*/'+re.escape(name)+r'[\'\"]', (root/path).read_text())]
        modules[name] = direct
    inventory, own = {}, feature_states(root, models, data_files)
    for model in models:
        name = model['id'].split(':')[0]
        inputs = {}
        if name in data_files:
            inputs['data/'+name] = digest(geometry_data(json.loads(data_files[name].read_text())))
            for path in modules[name]:
                inputs[path] = renderers[path]
        else:
            # Registry geometry and built-in features are represented in the semantic model.
            roles = {'building':('slice.ts', 'slice-buildings.ts'), 'pool':('water.ts',), 'street':('boundaries.ts',)}.get(model.get('kind'), ())
            for role in roles:
                if 'src/'+role in renderers:
                    inputs['src/'+role] = renderers['src/'+role]
        inventory[model['id']] = {'modelDigest': digest({'model': geometry_data(model), 'inputs': inputs}),
                                  'contextDigest': context, 'inputs': inputs, **own[model['id']], 'geometry': {k:model[k] for k in ('ring','points') if k in model}}
    return inventory


def source_snapshot(root, required, catalog):
    result = {}
    for id in sorted(required):
        if id == 'map:ground':
            result[id] = {'bounds': file_hash(root/'public/map/ground.json'), 'pixels': file_hash(root/'public/map/ground.jpg')}
            continue
        entry = catalog.get(id)
        if entry is None:
            raise ValueError(f'unknown source {id}')
        result[id] = {'metadata': digest(entry)}
        if id.startswith('ref:'):
            revision = entry.get('sourceRevision')
            if not isinstance(revision, str) or not re.fullmatch('[0-9a-f]{40}', revision):
                raise ValueError(f'{id}: private source needs an immutable sourceRevision in reference_tags.json')
            result[id]['revision'] = revision
        else:
            result[id]['pixels'] = file_hash(safe_file(root, entry['path']))
    return result


def packet_digest(review):
    return digest({k: v for k, v in review.items() if k != 'reviewer'})


def finite(value):
    return isinstance(value, (float, int)) and not isinstance(value, bool) and math.isfinite(value)


def point(value):
    return isinstance(value, list) and len(value) == 2 and all(finite(v) for v in value)


def jpeg_size(path):
    data=path.read_bytes();i=2
    while i+4<len(data):
        if data[i]!=255:
            i+=1;continue
        marker=data[i+1];i+=2
        if marker in (0xd8,0xd9):continue
        size=struct.unpack('>H',data[i:i+2])[0]
        if marker in (0xc0,0xc1,0xc2):
            height,width=struct.unpack('>HH',data[i+3:i+7]);return width,height
        if size<2:break
        i+=size
    raise ValueError('source image dimensions unavailable')


def rotation(yaw, pitch, roll):
    """photo_pose.py's world-from-camera rotation without numpy, which the evidence check does not install."""
    a, b, c = math.radians(-yaw), math.radians(pitch), math.radians(roll)
    ry = [[math.cos(a), 0, math.sin(a)], [0, 1, 0], [-math.sin(a), 0, math.cos(a)]]
    rx = [[1, 0, 0], [0, math.cos(b), -math.sin(b)], [0, math.sin(b), math.cos(b)]]
    rz = [[math.cos(c), -math.sin(c), 0], [math.sin(c), math.cos(c), 0], [0, 0, 1]]
    times = lambda m, n: [[sum(m[i][k]*n[k][j] for k in range(3)) for j in range(3)] for i in range(3)]
    return times(times(ry, rx), rz)


def cast_pixel(pose, size, pixel, plane_y):
    """Map point where a solved camera's ray through `pixel` meets the level plane y = plane_y."""
    r = rotation(pose['yaw'], pose['pitch'], pose['roll'])
    c = [(pixel[0]-size[0]/2)/pose['f'], -(pixel[1]-size[1]/2)/pose['f'], -1.0]
    d = [sum(r[i][k]*c[k] for k in range(3)) for i in range(3)]
    t = (plane_y-pose['y'])/d[1] if abs(d[1]) > 1e-9 else -1
    if t <= 0:
        raise ValueError('pixel ray does not meet the stated plane in front of the camera')
    return [pose['x']+d[0]*t, pose['z']+d[2]*t]


def corners(state):
    geometry = state.get('geometry', {})
    return [*(geometry.get('ring') or []), *(geometry.get('points') or [])]


def camera_snapshot(root, ids):
    path = root/'data/photo_poses.json'
    photos = json.loads(path.read_text())['photos'] if path.is_file() else {}
    # Bytes and camera solutions only: a new note or another feature citing the photo changes no measurement.
    return {id: digest([photos.get(id, {}).get('image'), photos.get(id, {}).get('solved')]) for id in sorted(ids)}


def measured_sources(root, ids, catalog):
    return {id: {k: v for k, v in s.items() if k != 'metadata'} for id, s in source_snapshot(root, ids, catalog).items()}


def real_date(value):
    try: return isinstance(value, str) and datetime.date.fromisoformat(value).isoformat() == value and value <= (datetime.date.today()+datetime.timedelta(days=1)).isoformat()
    except ValueError: return False


def measured_review_errors(review, feature, inventory, catalog, tasks, root, all_models):
    """Dave's measured approval: solved cameras (or one and the aerial), 0.3 m rms, a second agent.

    Residuals are recomputed from the claimed pixels; the record's own totals must agree with them.
    """
    errors = []
    def require(condition, message):
        if not condition: errors.append(message)
        return bool(condition)
    def artifact(item, description):
        try: require(file_hash(safe_file(root, (item or {}).get('path'))) == item.get('sha256'), description+' bytes changed')
        except (ValueError, OSError, AttributeError) as e: errors.append(f'{description}: {e}')
    require(review.get('task') in tasks, 'unknown review task')
    require(review.get('frame') == FRAME, 'common metre frame required')
    require(bool(review.get('author')) and bool(review.get('limitations')), 'author and measurement limitations required')
    require(real_date(review.get('checked')), 'review date required')
    require(review.get('toleranceM') == MEASURED_RMS_M, f'measured approval tolerance is {MEASURED_RMS_M} m')
    for name in ('supersedes', 'resolves'):
        items = review.get(name, [])
        require(isinstance(items, list) and all(isinstance(i, str) and i for i in items) and len(items) == len(set(items)), name+' must be a list of unique record IDs')
    points = review.get('points')
    if not require(isinstance(points, list) and points and all(isinstance(p, dict) and isinstance(p.get('source'), str) for p in points), 'points must be a list of measurements with sources'):
        return errors, None
    used = {p['source'] for p in points}
    listed = review.get('sources')
    if not require(isinstance(listed, list) and all(isinstance(s, str) for s in listed) and used <= set(listed) <= set(catalog) | {'map:ground'}, 'sources must list every identified source the review relied on or inspected'):
        return errors, None
    required = set(listed)
    names = [p.get('id') for p in points]
    require(len(set(map(str, names))) == len(names), 'every point needs its own id')
    cameras = used-{'map:ground'}
    try:
        require(review.get('snapshot') == {'feature': inventory['featureDigest'], 'sources': measured_sources(root, required, catalog), 'cameras': camera_snapshot(root, cameras)},
                'stale feature, source or camera snapshot')
    except (ValueError, OSError) as e: errors.append(str(e))
    for name, description in (('overlay', 'labelled map overlay'), ('comparison', 'source/render comparison'), ('render', 'current model render')):
        artifact(review.get(name), description)
    shas = [(review.get(n) or {}).get('sha256') for n in ('overlay', 'comparison', 'render')]+[((review.get('reviewer') or {}).get('evidence') or {}).get('sha256')]
    require(len(set(shas)) == len(shas), 'overlay, comparison, render and review record must be four different files')
    poses = json.loads((root/'data/photo_poses.json').read_text())['photos'] if cameras else {}
    solved = {}
    for id in sorted(cameras):
        solution = poses.get(id, {}).get('solved') or {}
        if require(solution.get('pose') and finite(solution.get('rmsCheckM')) and 0 <= solution['rmsCheckM'] <= MAX_CAMERA_CHECK_M, f'{id}: needs a solved camera with a held-out check within {MAX_CAMERA_CHECK_M} m'):
            solved[id] = solution['pose']
    bounds = json.loads((root/'public/map/ground.json').read_text())
    width, height = jpeg_size(root/'public/map/ground.jpg')
    residuals, seen, sightings, taken, misses = {'changed': [], 'held-out': []}, set(), {}, [], {}
    for p in points:
        source, pixel, model, use = p.get('source'), p.get('sourcePixel'), p.get('modelPoint'), p.get('use')
        label = f'point {p.get("id")}'
        if not require(p.get('id') and p.get('identification') and use in residuals and point(pixel) and point(model), label+': needs id, identification, use, sourcePixel and modelPoint'): continue
        if source in cameras and source not in solved: continue
        key = (source, *pixel)
        if not require(key not in seen, label+': pixel already used; held-out points must be independent'): continue
        seen.add(key)
        size = (width, height) if source == 'map:ground' else poses[source]['image']
        if not require(all(0 <= v < limit for v, limit in zip(pixel, size)), label+': pixel outside the image'): continue
        if source == 'map:ground':
            found = [bounds['minX']+pixel[0]*(bounds['maxX']-bounds['minX'])/width, bounds['minZ']+pixel[1]*(bounds['maxZ']-bounds['minZ'])/height]
        else:
            if not require(finite(p.get('planeY')) and p.get('planeBasis'), label+': a camera measurement needs its known plane height and basis'): continue
            try: found = cast_pixel(solved[source], size, pixel, p['planeY'])
            except ValueError as e: errors.append(f'{label}: {e}'); continue
        target = p.get('modelFeature', review['feature'])
        if use == 'changed' and not require(target == review['feature'], label+': changed points must lie on the reviewed feature'): continue
        # A point along an edge could slide to hide a miss, so every point is a corner or end.
        if not require(any(math.dist(model, v) < .002 for v in corners(all_models.get(target, {}))), label+': modelPoint is not a corner or end of its feature'): continue
        residuals[use].append(math.dist(found, model))
        taken.append((use, source, pixel, model))
        if use == 'changed':
            sightings.setdefault(tuple(model), []).append((source, p.get('planeY')))
            misses.setdefault(tuple(model), []).append(math.dist(found, model))
    for corner, seen_by in sorted(sightings.items()):
        # The same corner, on the same plane, from two places: neither the plane nor the depth is free to fit.
        stations = [solved[s] for s, _ in seen_by if s in solved]
        apart = any(math.dist([a['x'], a['z']], [b['x'], b['z']]) >= MIN_STATION_SPACING_M for a, b in itertools.combinations(stations, 2))
        require(apart or stations and any(s == 'map:ground' for s, _ in seen_by), f'changed corner {list(corner)} needs two solved cameras at least 1 m apart, or one solved camera plus the aerial')
        planes = [y for s, y in seen_by if s in solved]
        require(max(planes, default=0)-min(planes, default=0) < .01, f'changed corner {list(corner)} is measured on different planes')
        # Judged corner by corner, so good corners cannot average away a bad one.
        miss = math.sqrt(sum(v*v for v in misses[corner])/len(misses[corner]))
        require(miss <= MEASURED_RMS_M, f'changed corner {list(corner)} misses by {miss:.2f} m rms, over {MEASURED_RMS_M} m')
    # Two different corners may be closer than that: a narrow bed is about one aerial pixel wide.
    require(all(s != t or math.dist(p, q) >= MIN_HELD_OUT_PX or u == w == 'changed' and m != n
                for (u, s, p, m), (w, t, q, n) in itertools.combinations(taken, 2)),
            'points must be independent: held-out pixels, and repeat pixels of one corner, must be at least 5 px apart in a source')
    require(all(u == 'changed' or math.dist(m, n) >= MIN_HELD_OUT_M for u, _, _, m in taken for w, _, _, n in taken if w == 'changed'), 'held-out points must be independent: at least 0.5 m from every changed corner')
    require(len(residuals['held-out']) >= 2, 'at least two held-out points required')
    stated, rms = review.get('residuals') or {}, None
    for use, prefix in (('changed', ''), ('held-out', 'heldOut')):
        values = residuals[use]
        if not values: continue
        now = {'rmsM': math.sqrt(sum(v*v for v in values)/len(values)), 'worstM': max(values)}
        for key, value in now.items():
            name = prefix+key[0].upper()+key[1:] if prefix else key
            require(finite(stated.get(name)) and abs(stated[name]-value) <= .005, f'stated {name} does not match the recomputed {value:.3f} m')
        if use == 'changed': rms = now['rmsM']
        else: require(now['rmsM'] <= MAX_HELD_OUT_RMS_M, f'held-out points miss by {now["rmsM"]:.2f} m rms, which contradicts the measurement')
    require(rms is not None and rms <= MEASURED_RMS_M, f'changed points exceed {MEASURED_RMS_M} m rms')
    reviewer = review.get('reviewer') if isinstance(review.get('reviewer'), dict) else {}
    name = lambda v: str(v or '').strip().casefold()
    require(name(reviewer.get('id')) and name(reviewer.get('id')) != name(review.get('author')), 'reviewer must be different from author')
    require(reviewer.get('kind') in ('agent', 'human') and reviewer.get('decision') == 'approved', 'independent approval required')
    require(real_date(reviewer.get('reviewedAt')) and reviewer['reviewedAt'] >= str(review.get('checked', '')), 'independent review date must be on or after the measurement date')
    require(reviewer.get('packetDigest') == packet_digest(review), 'reviewer must approve these exact packet bytes')
    require(set(reviewer.get('sourcesInspected', [])) == required, 'reviewer must attest inspecting every required source')
    artifact(reviewer.get('evidence'), 'independent review record')
    return errors, rms


def validate_review(review, feature, inventory, catalog, tasks, root, all_models):
    if review.get('method') == 'measured':
        return measured_review_errors(review, feature, inventory, catalog, tasks, root, all_models)
    if review.get('method') == 'height':
        from placement_heights import height_review_errors
        return height_review_errors(review, feature, inventory, catalog, tasks, root, all_models)
    errors = []
    def require(condition, message):
        if not condition:
            errors.append(message)
    def artifact(item, description):
        if not isinstance(item, dict):
            errors.append(description+' requires path and sha256')
            return
        try:
            require(file_hash(safe_file(root, item.get('path'))) == item.get('sha256'), description+' bytes changed')
        except (ValueError, OSError) as e:
            errors.append(description+': '+str(e))
    require(review.get('task') in tasks, 'unknown review task')
    require(bool(review.get('author')), 'author identity required')
    require(isinstance(review.get('checked'),str) and bool(re.fullmatch(r'\d{4}-\d{2}-\d{2}',review['checked'])), 'review date required')
    require(bool(review.get('limitations')), 'source/measurement limitations required')
    for name in ('supersedes','resolves'):
        items=review.get(name,[])
        require(isinstance(items,list) and all(isinstance(id,str) and id for id in items) and len(items)==len(set(items)), name+' must be a list of unique record IDs')
    require(review.get('frame') == FRAME, 'common metre frame required')
    tolerance = review.get('toleranceM')
    valid_tolerance = finite(tolerance) and 0 < tolerance <= MAX_TOLERANCE_M
    require(valid_tolerance, f'toleranceM must be >0 and <={MAX_TOLERANCE_M}')
    required = set(feature['photos']) | {'map:ground'}
    try:
        current = {'model': inventory['modelDigest'], 'context': inventory['contextDigest'],
                   'sources': source_snapshot(root, required, catalog)}
        require(review.get('snapshot') == current, 'stale model, renderer or source snapshot')
    except (ValueError, OSError) as e:
        errors.append(str(e))
    artifact(review.get('overlay'), 'labelled map overlay')
    artifact(review.get('comparison'), 'source/render comparison')
    artifact(review.get('render'), 'current model render')
    try:
        render=safe_file(root,review.get('render',{}).get('path'));header=render.read_bytes()[:24]
        if header.startswith(b'\x89PNG\r\n\x1a\n') and len(header)>=24:width,height=struct.unpack('>II',header[16:24])
        elif header.startswith(b'\xff\xd8'):width,height=jpeg_size(render)
        else:raise ValueError('current render must be a PNG/JPEG image, not a textual software result')
        require(width>=320 and height>=200,'current render must be at least 320×200 pixels')
    except (ValueError,OSError,TypeError,struct.error) as error:errors.append(str(error))
    assessments = review.get('sourceAssessments', [])
    require(isinstance(assessments, list), 'sourceAssessments must be a list')
    if not isinstance(assessments, list):
        assessments = []
    require(len(assessments) == len({a.get('source') for a in assessments if isinstance(a, dict)}), 'duplicate source assessments')
    require({a.get('source') for a in assessments if isinstance(a, dict)} == required, 'assess every cited source and map:ground')
    registration = review.get('registration', {})
    if not isinstance(registration, dict):
        registration = {}
        errors.append('registration object required')
    require(any(a.get('source')==registration.get('source') and a.get('result')=='supports' for a in assessments if isinstance(a,dict)), 'registered map source must support the placement measurement')
    for assessment in assessments:
        if not isinstance(assessment, dict):
            errors.append('invalid source assessment')
            continue
        require(assessment.get('result') in ('supports', 'limited', 'unusable'), 'assessment result must be supports, limited or unusable')
        require(bool(assessment.get('canEstablish')) and bool(assessment.get('cannotEstablish')), 'each source needs capabilities and limits')
        if assessment.get('source') != 'map:ground':
            camera = assessment.get('cameraStatus')
            require(camera in ('calibrated', 'estimated', 'unavailable', 'not-applicable'), 'camera status required')
            require(assessment.get('comparison') in ('consistent', 'differs', 'not-comparable'), 'explicit photographic comparison result required')
            require(assessment.get('comparison') != 'differs', 'photographic disagreement cannot approve placement')
            if camera == 'calibrated':
                artifact(assessment.get('calibration'), 'camera calibration')
    require(registration.get('method') in ('georeferenced', 'rigid', 'similarity'), 'no local warping; use georeferenced, rigid or similarity registration')
    transform=registration.get('transform',[])
    dimensions=None
    valid_transform=isinstance(transform,list) and len(transform)==6 and all(finite(v) for v in transform)
    require(valid_transform, 'registration needs one global six-value transform [a,b,c,d,tx,tz]')
    if valid_transform:
        a,b,c,d,tx,tz=transform
        if registration.get('method')=='georeferenced':
            bounds=json.loads((root/'public/map/ground.json').read_text())
            try:
                width,height=jpeg_size(root/'public/map/ground.jpg')
                dimensions=(width,height)
                expected=[(bounds['maxX']-bounds['minX'])/width,0,0,(bounds['maxZ']-bounds['minZ'])/height,bounds['minX'],bounds['minZ']]
                require(registration.get('source')=='map:ground' and all(abs(x-y)<1e-8 for x,y in zip(transform,expected)), 'georeferencing must use actual aerial pixel dimensions and ground.json bounds')
            except (ValueError,OSError) as error:errors.append(str(error))
        else:
            require(abs(a*b+c*d)<1e-6 and abs(a*a+c*c-b*b-d*d)<1e-6 and a*d-b*c>0, 'registration transform must be rigid/similarity, never local warp, shear or reflection')
            if registration.get('method')=='rigid':require(abs(a*a+c*c-1)<1e-6,'rigid transform cannot change scale')
            source=catalog.get(registration.get('source'),{})
            require(registration.get('source') in required and source.get('viewpoint') in ('aerial','map'), 'rigid/similarity registration needs an identified map/aerial source, not a ground camera')
    controls, validation = registration.get('controls', []), registration.get('validation', [])
    if not isinstance(controls, list) or not isinstance(validation, list):
        controls, validation = [], []
    require(len(controls) >= 3 and len(validation) >= 2, 'need at least 3 registration controls and 2 held-out validation landmarks')
    landmarks = controls + validation
    ids = [a.get('id') for a in landmarks if isinstance(a, dict)]
    require(len(ids) == len(landmarks) and all(ids) and len(ids) == len(set(ids)), 'controls and validation must have distinct identifiable landmark IDs')
    physical=[tuple(a['mapPoint']) for a in landmarks if isinstance(a,dict) and point(a.get('mapPoint'))]
    require(len(physical)==len(set(physical)), 'held-out validation cannot reuse a control vertex under a different label')
    pixels=[tuple(a['sourcePixel']) for a in landmarks if isinstance(a,dict) and point(a.get('sourcePixel'))]
    require(len(pixels)==len(set(pixels)), 'held-out validation cannot reuse a source pixel')
    require(len({a.get('modelFeature') for a in landmarks if isinstance(a,dict)})>=2, 'landmarks must span at least two identified model features')
    measured_errors = []
    for a in landmarks:
        if not isinstance(a, dict):
            errors.append('invalid landmark')
            continue
        good = point(a.get('sourcePoint')) and point(a.get('mapPoint')) and finite(a.get('uncertaintyM')) and a['uncertaintyM'] >= 0
        require(good and a.get('source') in required and bool(a.get('identification')), 'landmark needs source, identified feature, measured points and uncertainty')
        if good:
            raw=a.get('sourcePixel')
            require(point(raw) and a.get('source')==registration.get('source'), 'landmark needs raw source pixel coordinates from the registered source')
            if point(raw) and dimensions:
                require(all(0<=v<limit for v,limit in zip(raw,dimensions)), 'landmark pixel outside inspected aerial bounds')
            if point(raw) and valid_transform:
                aa,bb,cc,dd,tx,tz=transform
                require(math.dist([aa*raw[0]+bb*raw[1]+tx,cc*raw[0]+dd*raw[1]+tz],a['sourcePoint'])<1e-6,'landmark sourcePoint does not follow the single registered transform')
            geometry=all_models.get(a.get('modelFeature'),{}).get('geometry',{})
            vertices=geometry.get('ring') or geometry.get('points') or []
            require(any(math.dist(a['mapPoint'],p)<1e-6 for p in vertices),'landmark mapPoint must be an actual vertex of its identified modelFeature')
            error = math.dist(a['sourcePoint'], a['mapPoint']) + a['uncertaintyM']
            measured_errors.append(error)
            require(not valid_tolerance or error <= tolerance, f'landmark {a.get("id")} exceeds placement tolerance including uncertainty')
    positions = [a['mapPoint'] for a in controls if isinstance(a, dict) and point(a.get('mapPoint'))]
    spread = max((abs((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))/2 for a,b,c in itertools.combinations(positions,3)), default=0)
    require(spread >= 1, 'registration controls must be distributed and non-collinear (triangle area >=1 m²)')
    measurements = review.get('measurements', [])
    require(isinstance(measurements,list) and bool(measurements), 'feature placement measurements required')
    if not isinstance(measurements,list):measurements=[]
    points=corners(inventory)
    covered=set()
    for measurement in measurements:
        if not isinstance(measurement,dict):
            errors.append('invalid feature measurement');continue
        good = point(measurement.get('sourcePoint')) and point(measurement.get('modelPoint')) and finite(measurement.get('uncertaintyM')) and measurement['uncertaintyM'] >= 0
        require(good and bool(measurement.get('featurePoint')) and bool(measurement.get('basis')), 'feature placement needs independently measured source/model points, point identity, basis and uncertainty')
        if good:
            raw=measurement.get('sourcePixel')
            require(point(raw) and measurement.get('source')==registration.get('source'), 'feature measurement needs pixels in the registered source')
            if point(raw) and dimensions:
                require(all(0<=v<limit for v,limit in zip(raw,dimensions)), 'feature pixel outside inspected aerial bounds')
            if point(raw) and valid_transform:
                aa,bb,cc,dd,tx,tz=transform
                require(math.dist([aa*raw[0]+bb*raw[1]+tx,cc*raw[0]+dd*raw[1]+tz],measurement['sourcePoint'])<1e-6,'feature sourcePoint must follow the single registered transform')
            matches=[i for i,p in enumerate(points) if math.dist(measurement['modelPoint'],p)<1e-6]
            require(bool(matches), 'measurement model point must be an actual feature vertex/point')
            covered.update(matches)
            if valid_tolerance:
                require(math.dist(measurement['sourcePoint'], measurement['modelPoint']) + measurement['uncertaintyM'] <= tolerance, 'feature position exceeds declared tolerance')
    require(bool(points) and len(covered)==len(points), 'measure every represented outline vertex/point; one centre cannot approve orientation or extents')
    reviewer = review.get('reviewer', {})
    if not isinstance(reviewer, dict):
        reviewer = {}
    require(bool(reviewer.get('id')) and reviewer.get('id','').strip().casefold() != str(review.get('author','')).strip().casefold(), 'reviewer must be different from author')
    require(reviewer.get('decision') == 'approved', 'independent approval required')
    require(isinstance(reviewer.get('reviewedAt'),str) and bool(re.fullmatch(r'\d{4}-\d{2}-\d{2}',reviewer['reviewedAt'])) and reviewer['reviewedAt']>=str(review.get('checked','')), 'independent review date must be on or after the measurement date')
    require(reviewer.get('packetDigest') == packet_digest(review), 'reviewer must approve these exact packet bytes')
    require(set(reviewer.get('sourcesInspected', [])) == required, 'reviewer must attest inspecting every required source')
    artifact(reviewer.get('evidence'), 'independent review record')
    return errors, max(measured_errors, default=None)


def photo_report_id(check):
    return 'photo-discrepancy:'+digest({k:check.get(k) for k in ('task','feature','photo')})[:16]


def first_registration(record_id, feature):
    """Only the Elena 25 tunnel may be registered by the owner without an earlier digest."""
    return record_id == 'elena-25-mouth-837' and feature == 'elena_25.json:elena-25-mouth'


def owner_estimate_errors(record, known, requests):
    """Why a record is not an owner-approved estimate. It accepts named changes only and never verifies a placement."""
    errors, text = [], lambda value: isinstance(value, str) and bool(value.strip())
    decision = record.get('decision')
    if not isinstance(decision, dict) or decision.get('by') != OWNER or not real_date(decision.get('date')) or not text(decision.get('statement')) \
       or not isinstance(decision.get('source'), str) or not OWNER_DECISION.fullmatch(decision['source']):
        errors.append(f'must cite a dated decision by {OWNER}, its words and the GitHub comment that records it')
    if any(not text(record.get(k)) for k in ('author', 'basis', 'limitations')): errors.append('needs an author, the basis of the estimate and its limitations')
    if record.get('status') != 'awaiting-field-correction': errors.append('must be marked awaiting-field-correction')
    if record.get('correctionRequest') not in requests: errors.append('must name the photo request that would correct it')
    changes = record.get('features')
    if not isinstance(changes, dict) or not changes: return errors + ['must list each feature it covers']
    for id, change in changes.items():
        if id not in known: errors.append(f'unknown feature {id}')
        if not isinstance(change, dict) or any(not isinstance(change.get(k), str) or not (re.fullmatch(r'[0-9a-f]{64}', change[k]) or k == 'was' and change[k] == 'new' and first_registration(record.get('id'), id)) for k in ('was', 'now')) or change['was'] == change['now']:
            errors.append(f'{id} needs the different digests of the feature before and after the approved change')
    if errors: return errors
    trusted = OWNER_ESTIMATES.get(record['id'])
    if trusted is None or decision['source'] != trusted['source']: errors.append('cites a decision that is not registered for it in OWNER_ESTIMATES')
    elif {id: (c['was'], c['now']) for id, c in changes.items()} != trusted['changes']: errors.append('must list exactly the changes registered for its decision in OWNER_ESTIMATES')
    return errors


def owner_estimates(root, spec, inventory, problems):
    """Valid owner-approved estimates by feature, while the feature still stands exactly as approved."""
    records, current, seen = spec.get('ownerEstimates', []), {}, set()
    path = root/'data/photo_requests.json'
    requests = {r['id'] for r in json.loads(path.read_text())['requests']} if path.is_file() else set()
    if not isinstance(records, list): problems.append('ownerEstimates must be a list'); return current
    for record in records:
        id = record.get('id') if isinstance(record, dict) else None
        if not isinstance(id, str) or not id or id in seen: problems.append('owner estimates need unique non-empty IDs'); continue
        seen.add(id)
        errors = owner_estimate_errors(record, inventory, requests)
        problems.extend(f'owner estimate {id}: {e}' for e in errors)
        if errors: continue
        for feature, change in record['features'].items():
            if change['now'] in (inventory[feature].get('featureDigest'), inventory[feature].get('unreviewedDigest')):
                current[feature] = {'id': id, 'was': change['was'], 'now': change['now'], 'status': record['status'],
                                    'decision': record['decision']['source'], 'correctionRequest': record['correctionRequest']}
    return current


# David Crawford, 30 December 2026. The standing decision allows an
# independently checked approximation. It never verifies a placement.
PHOTO_ESTIMATE_DECISION = 'https://github.com/daveyboyc/villacana-venture/pull/805#issuecomment-8213330420'


def photo_estimate_errors(record, sources, requests):
    """Check the authored packet and optional independent attestation, including historical packets."""
    errors = []
    def text(value):
        return isinstance(value, str) and bool(value.strip())
    def sha(value):
        return isinstance(value, str) and bool(re.fullmatch('[0-9a-f]{64}', value))

    if record.get('decision') != PHOTO_ESTIMATE_DECISION or record.get('scope') != 'afterlight-detail':
        errors.append('needs the standing Afterlight detail decision')
    if record.get('status') != 'awaiting-field-correction' or not text(record.get('correctionRequest')) or record['correctionRequest'] not in requests:
        errors.append('needs awaiting-field-correction and a known photo request')
    if any(not text(record.get(k)) for k in ('builderSession', 'basis', 'comparison', 'limitations')):
        errors.append('needs builder session, basis, photo comparison and limitations')
    if (record.get('was') != 'new' and not sha(record.get('was'))) or not sha(record.get('now')) or \
            record.get('was') == record.get('now') or not sha(record.get('modelDigest')):
        errors.append('needs distinct base and current fingerprints and the model digest')
    photos = record.get('sources')
    if not isinstance(photos, dict) or not photos:
        return errors + ['needs photo sources']
    for photo, snapshot in photos.items():
        if sources.get(photo, {}).get('kind') not in ('phone-photo', 'own-photo', 'web-photo'):
            errors.append(f'{photo} is not a catalogued photograph')
        if not isinstance(snapshot, dict) or not (sha(snapshot.get('pixels')) or
                isinstance(snapshot.get('revision'), str) and re.fullmatch('[0-9a-f]{40}', snapshot['revision'])):
            errors.append(f'{photo} needs a photo fingerprint')
    if 'reviewer' not in record:
        return errors  # Pending packets are allowed in drafts, never at the change gate.
    reviewer = record['reviewer']
    if not isinstance(reviewer, dict):
        return errors + ['malformed reviewer']
    session = reviewer.get('session')
    if not text(session) or session.strip().casefold() == str(record.get('builderSession')).strip().casefold() or \
            reviewer.get('independent') is not True or reviewer.get('decision') != 'accept-estimate':
        errors.append('needs acceptance by a separate independent reviewer session')
    if not real_date(reviewer.get('checked')) or reviewer['checked'] < '2026-12-30':
        errors.append('invalid photo review date')
    checks = reviewer.get('checks')
    if not isinstance(checks, dict) or checks.keys() != photos.keys() or not all(map(text, checks.values())):
        errors.append('reviewer must record an observation for each source photo')
    if reviewer.get('packetDigest') != packet_digest(record):
        errors.append('stale photo review, recheck the exact packet')
    return errors


def photo_estimates(root, spec, features, sources, inventory, problems):
    """Return current detail estimates only. Prior records survive later corrections."""
    records = spec.get('photoEstimates', [])
    if not isinstance(records, list):
        problems.append('photoEstimates must be a list')
        return {}
    if not records:
        return {}
    def data(name, key, default):
        path = root / 'data' / (name + '.json')
        return json.loads(path.read_text()).get(key, default) if path.is_file() else default
    requests = {r['id']: r for r in data('photo_requests', 'requests', [])}
    confidence = data('confidence', 'features', {})
    findings = data('discrepancies', 'discrepancies', [])
    current, seen = {}, set()
    for record in records:
        key = record.get('id') if isinstance(record, dict) else None
        if not isinstance(key, str) or not key.strip() or key in seen:
            problems.append('photo estimates need unique non-empty IDs')
            continue
        seen.add(key)
        feature = record.get('feature')
        if not isinstance(feature, str) or feature not in features:
            problems.append(f'photo estimate {key}: unknown feature')
            continue
        errors = photo_estimate_errors(record, sources, requests)
        if errors:
            problems.extend(f'photo estimate {key}: {e}' for e in errors)
            continue
        state = inventory[feature]
        if record['now'] != state['featureDigest'] or record['modelDigest'] != state['modelDigest']:
            continue
        # Only area data actually consumed by Afterlight. Registry footprints,
        # route boundaries, shared infrastructure and retirements are outside scope.
        filename = feature.partition(':')[0]
        if ('data/' + filename not in state['inputs'] or filename in CORRECTIONS or
                filename == 'walkable_boundary.json' or
                not any(p.startswith('src/pilot/areas/') for p in state['inputs']) or 'retirement' in state):
            problems.append(f'photo estimate {key}: not an Afterlight area detail')
            continue
        photos = record['sources']
        if set(photos) != set(features[feature]['photos']):
            continue
        try:
            if photos != measured_sources(root, photos, sources):
                continue
        except (OSError, ValueError, KeyError) as error:
            problems.append(f'photo estimate {key}: {error}')
            continue
        open_ids = sorted(d['id'] for d in findings if d.get('status') == 'open' and feature in d.get('features', []))
        if (record.get('openFindings', []) != open_ids or requests[record['correctionRequest']].get('status') != 'open'
                or confidence.get(feature, {}).get('level') != 'estimated'):
            continue
        if feature in current:
            problems.append(f'photo estimate {key}: duplicate current packet for {feature}')
            continue
        current[feature] = {k: record[k] for k in ('id', 'was', 'now', 'status', 'decision', 'correctionRequest')}
        current[feature].update(reviewed='reviewer' in record, openFindings=open_ids)
    return current


def evaluate(root, features, catalog, tasks, checks, inventory, problems):
    path = root/'data/placement_reviews.json'
    spec = json.loads(path.read_text()) if path.is_file() else {'reviews': [], 'reports': []}
    feature_by = {f['id']:f for f in features}; task_by = {t['id']:t for t in tasks}; sources = {e['id']:e for e in catalog}
    if not isinstance(spec,dict):
        problems.append('placement specification must be an object');spec={}
    reviews, reports = spec.get('reviews', []), spec.get('reports', [])
    for name,items in [('reviews',reviews),('reports',reports)]:
        if not isinstance(items,list) or any(not isinstance(item,dict) for item in items):
            problems.append(f'placement {name} must be a list of objects')
    reviews=[r for r in reviews if isinstance(r,dict)] if isinstance(reviews,list) else []
    reports=[r for r in reports if isinstance(r,dict)] if isinstance(reports,list) else []
    for c in checks:
        if c.get('result') == 'differs':
            id = photo_report_id(c)
            stored=next((r for r in reports if r.get('id')==id),None)
            if stored and (stored.get('feature')!=c['feature'] or c['photo'] not in stored.get('sources',[])):
                problems.append(f'placement report {id}: cannot change the feature/source of its original differing photo check')
            if stored is None:
                reports.append({'id':id, 'feature':c['feature'], 'status':'open', 'followUp':c.get('followUp'),
                                'sources':[c['photo']], 'notes':c.get('notes'), 'reportedBy':c.get('by'), 'origin':'photo-check'})
    valid, review_errors, ids = {}, {}, set()
    for r in reviews:
        if not isinstance(r,dict):problems.append('placement review must be an object');continue
        id, feature = r.get('id'), r.get('feature')
        if not isinstance(id,str) or not id or id in ids:
            problems.append('placement reviews need unique non-empty IDs');continue
        ids.add(id)
        if not isinstance(feature,str) or feature not in feature_by:
            problems.append(f'placement review {id}: unknown feature {feature}');continue
        try:errors, max_error = validate_review(r,feature_by[feature],inventory[feature],sources,task_by,root,inventory)
        except (TypeError,KeyError,ValueError,AttributeError,ArithmeticError,OSError) as error:errors,max_error=['malformed placement packet: '+str(error)],None
        review_errors[id] = errors
        if not errors:
            valid[id] = {**r, 'maxRegistrationErrorM':max_error}
    superseded=set()
    review_by={r.get('id'):r for r in reviews}
    def reaches(start,target,seen=None):
        seen=set() if seen is None else seen
        if start==target:return True
        if start in seen:return False
        seen.add(start)
        return any(reaches(old,target,seen) for old in review_by.get(start,{}).get('supersedes',[]))
    for id,review in list(valid.items()):
        for old in review.get('supersedes',[]):
            previous=review_by.get(old,{})
            if previous.get('feature')!=review['feature'] or (previous.get('method')=='height')!=(review.get('method')=='height') or str(previous.get('checked',''))>str(review.get('checked','')) or reaches(old,id):
                review_errors[id].append(f'invalid supersession {old}')
                valid.pop(id,None)
            else:superseded.add(old)
    for id,errors in review_errors.items():
        if id not in superseded:problems.extend(f'placement review {id}: {error}' for error in errors)
    for id in superseded:valid.pop(id,None)
    report_ids, opened = set(), {}
    for report in reports:
        id, feature = report.get('id'), report.get('feature')
        if not isinstance(id,str) or not id or id in report_ids:
            problems.append('placement reports need unique non-empty IDs');continue
        report_ids.add(id)
        if feature not in feature_by:
            problems.append(f'placement report {id}: unknown feature {feature}')
        if report.get('evidence'):
            try:safe_file(root,report['evidence'])
            except (ValueError,OSError) as error:problems.append(f'placement report {id}: {error}')
        if not report.get('notes') or not report.get('reportedBy'):
            problems.append(f'placement report {id}: reporter and concrete discrepancy notes required')
        if not report.get('sources') or not set(report['sources']) <= set(sources)|{'map:ground'}:
            problems.append(f'placement report {id}: identified sources required')
        follow = task_by.get(report.get('followUp'))
        resolution = valid.get(report.get('resolutionReview'))
        if resolution and resolution.get('method') == 'measured':
            measured = {tuple(p['modelPoint']) for p in resolution['points'] if p.get('use') == 'changed'}
            if not set(report.get('sources', [])) <= set(resolution['sources']) or not {tuple(p) for p in corners(inventory[resolution['feature']])} <= measured:
                problems.append(f'placement report {id}: a measured review resolves it only by measuring every corner and inspecting the report\'s own sources')
                resolution = None
        resolved = report.get('status') == 'resolved' and resolution and resolution['feature'] == feature and id in resolution.get('resolves', [])
        if report.get('status') not in ('open','resolved'):
            problems.append(f'placement report {id}: status must be open or resolved')
        if report.get('status') == 'resolved' and not resolved:
            problems.append(f'placement report {id}: resolution needs a current approved review for the same feature explicitly resolving this report')
        if not resolved:
            opened.setdefault(feature,[]).append(id)
            if follow is None or follow.get('status') == 'done':
                problems.append(f'placement report {id}: unresolved discrepancy needs an open follow-up task')
    states, estimates = {}, owner_estimates(root, spec, inventory, problems)
    photos = photo_estimates(root, spec, feature_by, sources, inventory, problems)
    for feature in features:
        id = feature['id']; candidates = [r for r in valid.values() if r['feature']==id and r.get('method')!='height']
        # A height approval says nothing about where the feature stands, so it never makes a placement verified.
        heights = [r for r in valid.values() if r['feature']==id and r.get('method')=='height']
        bad = [e for r in reviews if r.get('feature')==id for e in review_errors.get(r.get('id'),[]) if r.get('id') not in superseded]
        blockers = [f'open discrepancy {r}' for r in opened.get(id, [])]
        if blockers:
            status = 'disputed'
        elif any('stale' in e or 'bytes changed' in e for e in bad):
            status = 'stale';blockers = bad
        elif bad:
            status = 'incomplete';blockers = bad
        elif candidates:
            status = 'verified'
        else:
            status = 'unreviewed';blockers = ['No measured placement packet and independent approval recorded; earlier manual reviews may exist.']
        states[id] = {'status':status, 'scope':'placement only', 'blockers':blockers,
                      'reviewIds':[r['id'] for r in candidates], 'reportIds':opened.get(id,[]),
                      'modelDigest':inventory[id]['modelDigest'], 'contextDigest':inventory[id]['contextDigest']}
        if id in photos and status == 'unreviewed':
            states[id]['photoEstimate'] = photos[id]  # retain the placement status and blockers
        if id in estimates: states[id]['ownerEstimate'] = estimates[id]  # the status above stays as it is
        if heights:
            states[id]['heights']={name:{'was':None if v['was'] is None else short(v['was']),'now':short(v['now']),'review':r['id'],'uninspected':sorted(set(feature['photos'])-set(r['sources']))}
                                  for r in heights for name,v in r['fields'].items()}
        if candidates:
            if all(r.get('method')=='measured' for r in candidates):
                states[id]['method']='measured'
                states[id]['uninspected']=sorted(set(feature['photos'])-{s for r in candidates for s in r['sources']})
                states[id]['unmeasuredCorners']=len({tuple(p) for p in corners(inventory[id])}-{tuple(p['modelPoint']) for r in candidates for p in r['points'] if p.get('use')=='changed'})
                states[id]['measuredPoints']=[p['modelPoint'] for r in candidates for p in r['points'] if p.get('use')=='changed']
            states[id]['maxRegistrationErrorM']=max(r['maxRegistrationErrorM'] for r in candidates)
            states[id]['toleranceM'] = min(r['toleranceM'] for r in candidates)
    for task in tasks:
        declared = task.get('features', [])
        if not isinstance(declared,list) or any(id not in feature_by for id in declared):
            problems.append(f'task {task["id"]}: features must name known model feature IDs');declared=[]
        tooling = task.get('kind') in ('tooling','audit')
        task['placement'] = {'status': 'not-applicable' if tooling else 'verified' if declared and all(states[id]['status']=='verified' for id in declared) else 'not-verified', 'features':declared}
        if task.get('status')=='done' and not tooling and task['id'] not in EXISTING_COMPLETIONS:
            if not declared or task['placement']['status']!='verified':
                problems.append(f'task {task["id"]}: done geometry task requires declared features with fresh verified placement evidence')
    return states, reviews, reports
