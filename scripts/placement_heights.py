"""Height approval (Dave, 2026-12-25): one numeric height field of one feature, measured and reviewed by a second agent.

The evidence file (scripts/height_evidence.py) holds the drawn heights read from the built scene, before and after the
change, and the laser survey at the same spots. Everything else is recomputed here from it and from the claimed pixels.
See "Height approval" in docs/PLACEMENT_VERIFICATION.md.
"""
import itertools
import json
import math
from placement_verification import (FRAME, MAX_CAMERA_CHECK_M, MIN_HELD_OUT_PX, MIN_STATION_SPACING_M, camera_snapshot, file_hash,
                                    finite, measured_sources, packet_digest, point, real_date, rotation, safe_file, short)

# Heights of a level surface, which the 1 m bare-earth survey can show.
SURFACE_FIELDS = frozenset({'lift', 'ground'})
# Heights of thin or upright things. The survey does not see them, so only cameras can show these.
UPRIGHT_FIELDS = frozenset({'raise', 'raiseStart', 'height', 'rise'})
HEIGHT_FIELDS = SURFACE_FIELDS | UPRIGHT_FIELDS
SURVEY = 'survey:lidar'
HEIGHT_RMS_M = 0.15
HEIGHT_WORST_M = 0.25
HELD_OUT_RMS_M = 0.25
MIN_IMPROVEMENT_M = 0.05  # the new height must fit better than the old one by this much, or the evidence cannot tell them apart
MAX_PLAN_MISS_M = 0.3
MAX_OFF_FEATURE_M = 1.0
MIN_SPOT_SPACING_M = 0.5
MIN_UPRIGHT_M = 0.1  # a camera height shorter than this says nothing about the camera
STEP_SLACK_M = 0.03
MAX_REFERENCE_M = 10.0  # the survey's zero is taken from what the feature stands beside, not from across the resort
# Something drawn this far above a surface hides it from a visitor, as paving hides the ground sheet 0.3 m below. Closer is a
# finish on the surface itself; farther up is a canopy, an awning or a roof, which the reviewer judges.
COVER_M = (0.03, 0.6)
# height_samples.cjs gives this name to the site's base ground. It is drawn about 0.3 m below the paving even where it lies open,
# so a survey zero or a camera foot taken from it is wrong by that much.
BASE_GROUND = 'ground sheet'
LAPSED = 'stale feature, source or camera snapshot'


def height_on_ray(pose, size, pixel, at):
    """Height at which a solved camera's ray through `pixel` passes plan point `at`, and how far to the side it passes."""
    r = rotation(pose['yaw'], pose['pitch'], pose['roll'])
    c = [(pixel[0]-size[0]/2)/pose['f'], -(pixel[1]-size[1]/2)/pose['f'], -1.0]
    d = [sum(r[i][k]*c[k] for k in range(3)) for i in range(3)]
    level, wx, wz = d[0]**2+d[2]**2, at[0]-pose['x'], at[1]-pose['z']
    t = (wx*d[0]+wz*d[2])/level if level > 1e-9 else -1
    if t <= 0: raise ValueError('pixel ray does not pass the stated spot in front of the camera')
    return pose['y']+d[1]*t, math.hypot(wx-d[0]*t, wz-d[2]*t)


def off_feature(at, state):
    """Distance from a spot to a feature's outline; zero inside its ring."""
    shape, best = state.get('geometry', {}), math.inf
    for kind in ('ring', 'points'):
        line = shape.get(kind) or []
        if not line: continue
        pairs = list(zip(line, line[1:]))+([(line[-1], line[0])] if kind == 'ring' or len(line) == 1 else [])
        for a, b in pairs:
            dx, dz = b[0]-a[0], b[1]-a[1]; n = dx*dx+dz*dz
            t = max(0, min(1, ((at[0]-a[0])*dx+(at[1]-a[1])*dz)/n)) if n else 0
            best = min(best, math.hypot(at[0]-a[0]-t*dx, at[1]-a[1]-t*dz))
        if kind == 'ring' and sum((a[1] > at[1]) != (b[1] > at[1]) and at[0] < (b[0]-a[0])*(at[1]-a[1])/(b[1]-a[1])+a[0] for a, b in pairs) % 2: return 0.0
    return best


def described(part):
    """Whether the evidence names the surface measured at a spot and lists what is drawn above it, as the tool writes them."""
    return isinstance(part.get('mesh'), str) and isinstance(part.get('above'), list) and all(isinstance(a, list) and len(a) == 3 and isinstance(a[0], str) and finite(a[1]) and finite(a[2]) for a in part['above'])


def cover(part):
    """What the evidence shows drawn over a spot closely enough to hide it, or None."""
    return next((mesh for mesh, low, high in part['above'] if low < COVER_M[1] and high > COVER_M[0]), None)


def shared_spots(first, second, root):
    """Changed spots of one approval that lie on those of another approval for a different height of the same feature."""
    def spots(review):
        drawn = {s['id']: s.get('at') for s in json.loads(safe_file(root, review['evidence']['path']).read_text())['samples']}
        return [(p['field'], drawn[p.get('sample', p['id'])]) for p in review['points'] if p.get('use') == 'changed']
    return [b for f, a in spots(first) for g, b in spots(second) if f != g and math.dist(a, b) < MIN_SPOT_SPACING_M]


def rms(values):
    return math.sqrt(sum(v*v for v in values)/len(values))


def height_review_errors(review, feature, inventory, catalog, tasks, root, all_models):
    errors = []
    def require(condition, message):
        if not condition: errors.append(message)
        return bool(condition)
    def artifact(item, description):
        try: return require(file_hash(safe_file(root, (item or {}).get('path'))) == item.get('sha256'), description+' bytes changed')
        except (ValueError, OSError, AttributeError) as e: errors.append(f'{description}: {e}')
    require(review.get('task') in tasks, 'unknown review task')
    require(review.get('frame') == FRAME, 'common metre frame required')
    require(bool(review.get('author')) and bool(review.get('limitations')), 'author and measurement limitations required')
    require(real_date(review.get('checked')), 'review date required')
    require(review.get('toleranceM') == HEIGHT_RMS_M, f'height approval tolerance is {HEIGHT_RMS_M} m')
    require(not review.get('resolves'), 'a height approval cannot resolve a placement report')
    superseded = review.get('supersedes', [])
    require(isinstance(superseded, list) and all(isinstance(i, str) and i for i in superseded), 'supersedes must be a list of record IDs')

    fields = review.get('fields')
    if not require(isinstance(fields, dict) and fields and all(isinstance(v, dict) for v in fields.values()), 'fields must name each height approved, with was and now'): return errors, None
    for name, value in fields.items():
        require(name in HEIGHT_FIELDS, f'{name}: not a height field this approval can cover')
        now, was = value.get('now'), value.get('was')
        ok = require(finite(now) and 'was' in value and (was is None or finite(was)) and was != now, f'{name}: needs the old and new height as numbers (was null for a new field)')
        if was is None: require(finite(value.get('default')) and value.get('defaultBasis') and value['default'] != now, f'{name}: a new field needs default, the height the model drew without it, and defaultBasis, the code that sets it')
        if ok: require(inventory.get('record', {}).get(name) == short(now), f'{name}: {now} is not the height the feature has')

    points, listed = review.get('points'), review.get('sources')
    if not require(isinstance(points, list) and points and all(isinstance(p, dict) and isinstance(p.get('source'), str) for p in points), 'points must be a list of measurements with sources'): return errors, None
    cameras = {p['source'] for p in points}-{SURVEY}
    if not require(isinstance(listed, list) and all(isinstance(s, str) for s in listed) and cameras <= set(listed), 'sources must list every identified photo the review relied on or inspected'): return errors, None
    if not set(listed) <= set(catalog): return errors+[LAPSED], None
    try:
        require(review.get('snapshot') == {'feature': inventory['featureDigest'], 'sources': measured_sources(root, set(listed), catalog), 'cameras': camera_snapshot(root, cameras)}, LAPSED)
    except (ValueError, OSError): errors.append(LAPSED)  # a photo or camera it relied on is gone
    files = ('evidence', 'comparison', 'render')
    for name, description in zip(files, ('height evidence', 'source/render comparison', 'current model render')): artifact(review.get(name), description)
    reviewer = review.get('reviewer') if isinstance(review.get('reviewer'), dict) else {}
    shas = [(review.get(n) or {}).get('sha256') for n in files]+[(reviewer.get('evidence') or {}).get('sha256')]
    require(len(set(shas)) == len(shas), 'evidence, comparison, render and review record must be four different files')
    try:
        proof = json.loads(safe_file(root, review['evidence']['path']).read_text())
        drawn = {s['id']: s for s in proof['samples']}
        # The scene measured must be the one holding these values, not an earlier draft of the change.
        require(proof['feature'] == review['feature'], 'the height evidence is for another feature')
        for name, value in fields.items(): require(proof['fields'].get(name) == {'before': value.get('was'), 'now': value.get('now')}, f'{name}: the height evidence was measured with other values; write it again')
        require(proof['edited'] is False and all(isinstance(proof[k], str) and len(proof[k]) == 40 for k in ('base', 'head')), 'height evidence must be written from a committed change')
    except (ValueError, OSError, KeyError, TypeError): return errors+['height evidence is not a file written by scripts/height_evidence.py'], None

    poses = json.loads((root/'data/photo_poses.json').read_text())['photos'] if cameras else {}
    solved = {}
    for id in sorted(cameras):
        solution = poses.get(id, {}).get('solved') or {}
        if require(solution.get('pose') and finite(solution.get('rmsCheckM')) and 0 <= solution['rmsCheckM'] <= MAX_CAMERA_CHECK_M, f'{id}: needs a solved camera with a held-out check within {MAX_CAMERA_CHECK_M} m'): solved[id] = solution['pose']

    names = [str(p.get('id')) for p in points]
    require(len(set(names)) == len(names), 'every point needs its own id')
    # Each entry: use, field, source, spot, measured minus drawn now, and before. For the survey these still carry its datum.
    found, pixels, field_of = [], [], {}
    for p in points:
        label, use, source = f'point {p.get("id")}', p.get('use'), p['source']
        if not require(p.get('id') and p.get('identification') and use in ('changed', 'held-out', 'reference'), label+': needs id, identification and use'): continue
        sample = drawn.get(p.get('sample', p['id'])) or {}
        at = sample.get('at')
        if not require(point(at) and finite(sample.get('now')) and finite(sample.get('before')), label+': the evidence has no drawn height before and after for it'): continue
        target = review['feature'] if use == 'changed' else p.get('modelFeature')
        if not require(target in all_models, label+': unknown modelFeature'): continue
        require(off_feature(at, all_models[target]) <= MAX_OFF_FEATURE_M, f'{label}: is not on {target}')
        if not require(described(sample), label+': the evidence does not say what is drawn above it; write it again'): continue
        require(sample['mesh'] != BASE_GROUND, label+': the ground sheet is drawn lower than the paving; measure a paved or named surface')
        require(cover(sample) is None, f'{label}: {cover(sample)} covers it; measure the surface a visitor sees')
        require(sample.get('mesh') == sample.get('meshBefore'), f'{label}: before and now were measured on different objects')
        if use == 'changed' and not require(p.get('field') in fields, label+': changed points name the field they measure'): continue
        if use == 'changed':
            # Another edit must not be passed off as this field's effect, nor one measurement serve two fields.
            require(field_of.setdefault(tuple(at), p['field']) == p['field'], f'{label}: another field already uses this spot')
            step, field = sample['now']-sample['before'], fields[p['field']]
            old = field.get('default') if field.get('was') is None else field['was']
            if finite(old) and finite(field.get('now')):
                asked = field['now']-old
                require(step*asked > 0 and abs(step-asked) <= STEP_SLACK_M, f'{label}: moved {step:+.2f} m, which a change of {asked:+.2f} m in {p["field"]} does not explain')
        if use != 'changed': require(target != review['feature'] and abs(sample['now']-sample['before']) < .01, label+': reference and held-out points must lie on another feature that did not move')
        if source == SURVEY:
            require(use != 'changed' or p['field'] in SURFACE_FIELDS, f'{label}: the survey cannot show {p.get("field")}, only level surfaces')
            if not require(finite(sample.get('survey')), label+': the evidence has no survey height for it'): continue
            now, before = sample['survey']-sample['now'], sample['survey']-sample['before']
        else:
            if source not in solved: continue
            if not require(use != 'reference', label+': only the survey needs reference points'): continue
            foot, size = sample.get('foot') or {}, poses[source]['image']
            if not require(point(foot.get('at')) and finite(foot.get('now')) and finite(foot.get('before')) and math.dist(foot['at'], at) <= MAX_OFF_FEATURE_M, label+': a camera height needs a foot beside it in the evidence'): continue
            if not require(described(foot) and foot['mesh'] == foot.get('meshBefore'), label+': the foot must stand on one surface, with what is drawn above it recorded'): continue
            require(foot['mesh'] != BASE_GROUND, label+': its foot is on the ground sheet, drawn lower than the paving; use a paved or named surface')
            # Under the object itself only hidden ground is drawn, lower than the paving that stops at its face.
            require(all(part[0] != sample['mesh'] for part in foot['above']), label+': the foot must stand beside the object, not under it')
            require(cover(foot) is None, f'{label}: {cover(foot)} covers its foot; use a foot a visitor sees')
            require(abs(foot['now']-foot['before']) < .01, label+': the foot moved, so it cannot carry the measurement')
            require(sample['now']-foot['now'] >= MIN_UPRIGHT_M, f'{label}: a camera height must stand at least {MIN_UPRIGHT_M} m above its foot')
            pair = [p.get('topPixel'), p.get('footPixel')]
            if not require(all(point(q) and all(0 <= v < limit for v, limit in zip(q, size)) for q in pair), label+': needs topPixel and footPixel inside the image'): continue
            require(math.dist(*pair) >= MIN_HELD_OUT_PX, label+': top and foot pixels must be at least 5 px apart')
            try: (top, a), (base, b) = height_on_ray(solved[source], size, pair[0], at), height_on_ray(solved[source], size, pair[1], foot['at'])
            except ValueError as e: errors.append(f'{label}: {e}'); continue
            require(max(a, b) <= MAX_PLAN_MISS_M, f'{label}: a pixel passes {max(a, b):.2f} m to the side of the spot it claims')
            require(all(s != source or math.dist(q, pair[0]) >= MIN_HELD_OUT_PX for s, q in pixels), label+': top pixels in one photo must be at least 5 px apart')
            pixels.append((source, pair[0]))
            # Height above a visible foot, so an error in the camera's own height cancels.
            now, before = top-base-(sample['now']-foot['now']), top-base-(sample['before']-foot['before'])
        found.append((use, p.get('field'), source, tuple(at), now, before))

    if any(f[2] == SURVEY for f in found):
        # The survey has its own zero. Unmoved surfaces fix it; the reviewed feature never does.
        fixed = [f for f in found if f[0] == 'reference']
        spots = {f[3] for f in fixed}
        if not require(len(spots) >= 3 and max((math.dist(a, b) for a, b in itertools.combinations(spots, 2)), default=0) >= 2, 'the survey needs at least three reference spots on unmoved surfaces, spread over 2 m or more'): return errors, None
        zero = sorted(f[4] for f in fixed)[len(fixed)//2]
        require(rms([f[4]-zero for f in fixed]) <= HEIGHT_RMS_M, 'the reference spots disagree about the survey\'s zero')
        found = [(*f[:4], f[4]-zero, f[5]-zero) if f[2] == SURVEY else f for f in found]
    # Repeats would weight the median and the averages, so each spot counts once per source.
    for a, b in itertools.combinations(found, 2):
        require(a[3] == b[3] and a[2] != b[2] and a[0] == b[0] or math.dist(a[3], b[3]) >= MIN_SPOT_SPACING_M, f'spots {list(a[3])} and {list(b[3])} are repeats or under {MIN_SPOT_SPACING_M} m apart')
    for use, spot in {(f[0], f[3]) for f in found if f[0] != 'changed'}:
        require(any(math.dist(spot, f[3]) <= MAX_REFERENCE_M for f in found if f[0] == 'changed'), f'{use} spot {list(spot)} is over {MAX_REFERENCE_M:.0f} m from the change')
    held, changed, worst = [f for f in found if f[0] == 'held-out'], [f for f in found if f[0] == 'changed'], None
    require(len({f[3] for f in held}) >= 2, 'at least two held-out spots required')
    for source in sorted({f[2] for f in changed}): require(any(h[2] == source for h in held), f'{source}: every source behind the change needs a held-out spot of its own')
    for kind in sorted({f[2] == SURVEY for f in changed}):
        here = [f[4] for f in held if (f[2] == SURVEY) == kind]
        require(here, 'held-out spots must be measured the same way as the changed ones')
        if here: require(rms(here) <= HELD_OUT_RMS_M, f'held-out spots miss by {rms(here):.2f} m rms, which contradicts the measurement')
    for name in fields:
        mine = [f for f in changed if f[1] == name]
        surveyed, seen = [f for f in mine if f[2] == SURVEY], [f for f in mine if f[2] != SURVEY]
        if not require(mine, f'{name}: has no measurement'): continue
        if surveyed: require(len({f[3] for f in surveyed}) >= 3 and all(math.dist(a[3], b[3]) >= 1 for a, b in itertools.combinations(surveyed, 2)), f'{name}: the survey needs at least three changed spots, each 1 m apart')
        for spot in {f[3] for f in seen}:
            stations = [solved[f[2]] for f in seen if f[3] == spot]
            require(any(math.dist([a['x'], a['z']], [b['x'], b['z']]) >= MIN_STATION_SPACING_M for a, b in itertools.combinations(stations, 2)), f'{name}: spot {list(spot)} needs two solved cameras at least 1 m apart')
            require(rms([f[4] for f in seen if f[3] == spot]) <= HEIGHT_RMS_M, f'{name}: spot {list(spot)} misses by {rms([f[4] for f in seen if f[3] == spot]):.2f} m rms')
        now, before = rms([f[4] for f in mine]), rms([f[5] for f in mine])
        require(now <= HEIGHT_RMS_M and max(abs(f[4]) for f in mine) <= HEIGHT_WORST_M, f'{name}: misses by {now:.2f} m rms, over {HEIGHT_RMS_M} m, or {HEIGHT_WORST_M} m at one spot')
        require(before-now >= MIN_IMPROVEMENT_M, f'{name}: the evidence does not favour the new height over the old one ({before:.2f} m before, {now:.2f} m now)')
        stated = (review.get('residuals') or {}).get(name) or {}
        require(all(finite(stated.get(k)) and abs(stated[k]-v) <= .005 for k, v in (('nowRmsM', now), ('beforeRmsM', before))), f'{name}: stated residuals do not match the recomputed {now:.3f} m now and {before:.3f} m before')
        worst = max(worst or 0, now)

    same = lambda v: str(v or '').strip().casefold()
    require(same(reviewer.get('id')) and same(reviewer.get('id')) != same(review.get('author')), 'reviewer must be different from author')
    require(reviewer.get('kind') in ('agent', 'human') and reviewer.get('decision') == 'approved', 'independent approval required')
    require(real_date(reviewer.get('reviewedAt')) and reviewer['reviewedAt'] >= str(review.get('checked', '')), 'independent review date must be on or after the measurement date')
    require(reviewer.get('packetDigest') == packet_digest(review), 'reviewer must approve these exact packet bytes')
    require(set(reviewer.get('sourcesInspected', [])) == set(listed), 'reviewer must attest inspecting every listed source')
    artifact(reviewer.get('evidence'), 'independent review record')
    return errors, worst
