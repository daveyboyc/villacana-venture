#!/usr/bin/env python3
"""Does the model fit together? Fails on any structural fault that is new or worse than the baseline.

  python3 scripts/geometry_check.py                      scan the Layout scene, run the source checks, compare
  python3 scripts/geometry_check.py --area elena         list one area's faults, worst first
  python3 scripts/geometry_check.py --update             after a fix: lower the baseline (never raises it)
  python3 scripts/geometry_check.py --only scene|source  half of it
  python3 scripts/geometry_check.py --base origin/main   also refuse a baseline looser than that revision's

See docs/GEOMETRY_CHECK.md. It says nothing about matching the photos: that is placement verification.
"""
import argparse, json, math, subprocess, sys
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASELINE = ROOT / 'data/geometry_baseline.json'
# How much a known fault may wobble before it counts as worse, in its own unit.
SLACK = {'surface-clash': 0.5, 'wall-floating': 0.5, 'wall-missing': 0.5, 'wall-on-path': 0.5, 'wall-in-house': 0.5, 'wall-gap': 0.02, 'path-step': 0}
UNITS = {'surface-clash': 'm2', 'wall-gap': 'm gap', 'path-step': 'steps'}  # the rest are metres of wall
FLOAT_M, STEP_M, JOIN_M = 0.05, 0.22, 0.5
NOT_SOURCE = {'check_placement_changes.py'}  # needs a base revision; the Evidence graph workflow runs it


def dist_seg(p, a, b):
    dx, dz = b[0] - a[0], b[1] - a[1]
    t = max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / ((dx * dx + dz * dz) or 1)))
    return math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dz)


def dist_line(p, line):
    return min(dist_seg(p, a, b) for a, b in zip(line, line[1:]))


def inside(p, ring):
    hit = False
    for (ax, az), (bx, bz) in zip(ring, ring[1:] + ring[:1]):
        if (az > p[1]) != (bz > p[1]) and p[0] < (bx - ax) * (p[1] - az) / (bz - az) + ax:
            hit = not hit
    return hit


def in_opening(p, wall):
    return any(math.dist(p, o['at']) <= o['width'] / 2 + 0.15 for o in wall.get('openings', []) if 'at' in o and 'width' in o) \
        or any(inside(p, o['ring']) for o in wall.get('routeOpenings', []) if 'ring' in o)


def wall_faults(walls, routes, houses, steps):
    """(kind, subject, at, amount) for each recorded wall. `steps` maps a wall id to its measured steps."""
    out = []
    for w in walls:
        half = w['thicknessM'] / 2
        for s in steps.get(w['id'], []):
            p, n = s['at'], s['length']
            if in_opening(p, w):
                continue
            if s['foot'] is None or s['top'] - s['foot'] < 0.4 * w['heightM']:
                out.append(('wall-missing', w['id'], p, n))
            elif any(g is not None and s['foot'] - g > FLOAT_M for g in s['ground']):
                out.append(('wall-floating', w['id'], p, n))
            for r in routes:
                if dist_line(p, r['axis']) < r['nominalClearanceM'] / 2 - 0.05 + half:
                    out.append(('wall-on-path', f"{w['id']} on {r['id']}", p, n))
            for h in houses:
                if inside(p, h['ring']) and dist_line(p, h['ring'] + h['ring'][:1]) > half + 0.1:
                    out.append(('wall-in-house', f"{w['id']} in {h['id']}", p, n))
        if w.get('closed') or w['heightM'] < 0.5:  # a kerb or bed edge may end in the open
            continue
        # An end that stops just short of a neighbour is a gap; one that stops well away is a free end.
        for name, end in (('start', w['points'][0]), ('end', w['points'][-1])):
            gaps = [dist_line(end, o['points']) - o['thicknessM'] / 2 - half for o in walls if o is not w]
            gaps += [0 if inside(end, h['ring']) else dist_line(end, h['ring'] + h['ring'][:1]) - half for h in houses]
            gap = min(gaps, default=math.inf)
            if 0.05 < gap < JOIN_M and not in_opening(end, w):
                out.append(('wall-gap', f"{w['id']} {name}", end, gap))
    return out


def path_faults(routes):
    """Level changes along each path. A line that grazes a kerb or planter reads up and down along it, so heights are
    smoothed by a median of five samples (1.25 m) first; a real step stays."""
    out = []
    for r in routes:
        run = []
        for x, z, y in r['steps'] + [[0, 0, None]]:
            if y is not None:
                run.append((x, z, y))
                continue
            level = []
            for i in range(len(run)):
                w = min(2, i, len(run) - 1 - i)
                level.append(sorted(v[2] for v in run[i - w:i + w + 1])[w])
            out += [('path-step', r['id'], list(run[i][:2]), 1) for i in range(1, len(run)) if abs(level[i] - level[i - 1]) > STEP_M]
            run = []
    return out


def collect(faults, area_of):
    """Sum faults by kind, area and subject."""
    out = {}
    for kind, subject, at, amount in faults:
        f = out.setdefault(f'{kind} | {area_of(*at) or "none"} | {subject}', {'amount': 0, 'at': [round(v, 1) for v in at]})
        f['amount'] += amount
    return {k: {**f, 'amount': round(f['amount'], 2)} for k, f in sorted(out.items())}


def slack(key):
    return SLACK[key.split(' | ')[0]]


def accepted_keys(baseline):
    for a in baseline.get('accepted', []):
        if not all(str(a.get(k, '')).strip() for k in ('key', 'reason', 'author', 'reviewer')) or a['author'] == a['reviewer']:
            raise ValueError(f"accepted entry needs key, reason, author and a different reviewer: {a.get('key')}")
    return {a['key'] for a in baseline.get('accepted', [])}


def compare(found, baseline):
    """Problems (new or worse) and improvements (gone or smaller) against the baseline's scene findings."""
    known, ok = baseline['scene'], accepted_keys(baseline)
    worse = [(k, f, known.get(k)) for k, f in found.items() if k not in ok and f['amount'] > (known[k]['amount'] if k in known else 0) + slack(k)]
    better = [k for k, f in known.items() if found.get(k, {'amount': 0})['amount'] < f['amount'] - slack(k) or k not in found]
    return worse, better


def looser(baseline, before):
    """Where this baseline allows more than an earlier one: totals by kind and area, so renaming a mesh is free."""
    ok, out = accepted_keys(baseline), []
    def totals(b):
        t = defaultdict(float)
        for k, f in b['scene'].items():
            if k not in ok:
                t[' | '.join(k.split(' | ')[:2])] += f['amount']
        return t
    was = totals(before)
    out += [f'{k}: {was[k]:.2f} -> {v:.2f}' for k, v in totals(baseline).items() if v > was[k] + slack(k)]
    out += [f'source check allowed to fail: {k}' for k, v in baseline['source'].items() if before['source'].get(k) != v]
    return out


def run_scan():
    sys.path.insert(0, str(ROOT / 'scripts'))
    from area_map import classifier
    skeleton = json.loads((ROOT / 'public/map/skeleton.json').read_text())
    walls = [w for w in json.loads((ROOT / 'public/patio-walls.json').read_text())['records'] if w.get('heightM')]
    routes = [r for r in json.loads((ROOT / 'public/path-network.json').read_text())['records'] if r['kind'] == 'path-route']
    houses = [b for b in skeleton['buildings'] if b['floors'] > 0 and not b.get('passage')]
    pts = [p for b in skeleton['buildings'] for p in b['ring']] + [p for r in routes for p in r['axis']]
    xs, zs = [p[0] for p in pts], [p[1] for p in pts]
    ask = {'bounds': [min(xs) - 10, max(xs) + 10, min(zs) - 10, max(zs) + 10],
           'walls': [{'id': w['id'], 'points': w['points'], 'thickness': w['thicknessM']} for w in walls],
           'routes': [{'id': r['id'], 'axis': r['axis']} for r in routes]}
    done = subprocess.run(['node', 'scripts/geometry_scan.cjs'], cwd=ROOT, input=json.dumps(ask), capture_output=True, text=True)
    if done.returncode:
        sys.exit(f'The scene scan failed, so nothing was checked:\n{done.stderr[-3000:]}')
    scan = json.loads(done.stdout)
    if scan['stats']['meshes'] < 1000 or not any(s['foot'] is not None for w in scan['walls'] for s in w['steps']):
        sys.exit(f"The scan saw too little of the model to judge it: {scan['stats']}")
    # A partial scene (one pool's) draws no ground under the other lanes and would make every wall there float.
    on_route = [s for r in scan['routes'] for s in r['steps']]
    bare = sum(s[2] is None for s in on_route) / len(on_route)
    if bare > 0.02:
        sys.exit(f'{bare:.0%} of the path centrelines have no ground under them: the scene is not the whole resort, so it was not judged.')
    faults = [('surface-clash', s['pair'], s['at'], s['m2']) for s in scan['surfaces']]
    faults += wall_faults(walls, routes, houses, {w['id']: w['steps'] for w in scan['walls']}) + path_faults(scan['routes'])
    return collect(faults, classifier(skeleton))


def run_source():
    """The per-feature check scripts. Returns the failing ones with their FAIL lines and the last line each printed."""
    def one(path):
        done = subprocess.run([sys.executable, str(path)], cwd=ROOT, capture_output=True, text=True)
        lines = [l for l in (done.stdout + done.stderr).splitlines() if l.strip()]
        said = [l.strip() for l in lines if l.startswith('FAIL')] + [l.strip() for l in lines[-1:]]
        return path.name, None if done.returncode == 0 else (' / '.join(dict.fromkeys(said)) or f'exit {done.returncode}')
    scripts = [p for p in sorted((ROOT / 'scripts').glob('check_*.py')) if p.name not in NOT_SOURCE]
    with ThreadPoolExecutor(4) as pool:
        return len(scripts), {n: m for n, m in pool.map(one, scripts) if m is not None}


def show(key, f):
    kind, area, subject = key.split(' | ')
    return f"  {f['amount']:8.2f} {UNITS.get(kind, 'm wall'):6} {kind:14} {area:14} {subject}  at {f['at'][0]},{f['at'][1]}"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--area'); ap.add_argument('--base'); ap.add_argument('--update', action='store_true')
    ap.add_argument('--only', choices=['scene', 'source'])
    a = ap.parse_args()
    baseline = json.loads(BASELINE.read_text())
    failed = False
    if a.base:
        old = subprocess.run(['git', 'show', f'{a.base}:data/geometry_baseline.json'], cwd=ROOT, capture_output=True, text=True)
        if subprocess.run(['git', 'rev-parse', '--verify', '-q', a.base + '^{commit}'], cwd=ROOT, capture_output=True).returncode:
            sys.exit(f'Unknown base revision {a.base}')
        if old.returncode == 0:
            for line in looser(baseline, json.loads(old.stdout)):
                failed = True; print(f'LOOSER BASELINE  {line}')
    if a.only != 'source':
        found = run_scan()
        if a.area:
            mine = {k: f for k, f in found.items() if k.split(' | ')[1] == a.area}
            print(f'{len(mine)} structural faults in {a.area}')
            for k, f in sorted(mine.items(), key=lambda i: (i[0].split(' | ')[0], -i[1]['amount'])):
                print(show(k, f))
        worse, better = compare(found, baseline)
        for k, f, was in worse:
            failed = True; print(('WORSE (was %.2f)' % was['amount'] if was else 'NEW') + show(k, f))
        if a.update:
            baseline['scene'] = {k: ({**found[k], 'amount': min(found[k]['amount'], f['amount'])}) for k, f in baseline['scene'].items() if k in found}
        elif better:
            print(f'{len(better)} known faults are fixed or smaller. Run --update and commit data/geometry_baseline.json to keep it that way.')
        print(f"Scene: {len(found)} faults, {len(baseline['scene'])} in the baseline, {len(worse)} new or worse")
    if a.only != 'scene':
        count, bad = run_source()
        new = {n: m for n, m in bad.items() if baseline['source'].get(n) != m}
        for n, m in new.items():
            failed = True; print(f'SOURCE CHECK FAILS  scripts/{n}: {m}')
        fixed = [n for n in baseline['source'] if n not in bad]
        if a.update:
            baseline['source'] = {n: m for n, m in baseline['source'].items() if n in bad}
        elif fixed:
            print('Now passing, run --update: ' + ', '.join(fixed))
        print(f'Source checks: {count - len(bad)} of {count} pass, {len(bad) - len(new)} known failures')
    if a.update:
        BASELINE.write_text(json.dumps(baseline, indent=1, ensure_ascii=False) + '\n')
    print('FAIL' if failed else 'PASS')
    sys.exit(failed)


if __name__ == '__main__':
    main()
