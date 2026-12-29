#!/usr/bin/env python3
"""Measure the drawn heights a height approval rests on, before and after a change, beside the laser survey.

  python3 scripts/height_evidence.py write FEATURE_ID SPOTS.json OUT.json --base origin/main
  python3 scripts/height_evidence.py check OUT.json        the reviewer: measure it all again and compare

SPOTS.json is a list of {"id", "at": [x, z], "surface": "part of the mesh name"}; a spot for a camera height also has
"foot": {"at": [x, z], "surface": "..."}, a visible point beside it at ground level. Name the surface: the topmost thing at a
spot may be a tree. It compares where the branch left the base with the working tree; commit the change first. `check` measures
from where the branch leaves the base now, so a merge that altered the old heights shows up.
Survey heights need `python3 scripts/lidar_check.py fetch` and its packages; without the tiles they are left out.
See "Height approval" in docs/PLACEMENT_VERIFICATION.md.
"""
import argparse
import json
import signal
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SAME_M = 0.005
RUNNING = []


def git(*args):
    return subprocess.run(['git', *args], cwd=ROOT, check=True, capture_output=True, text=True).stdout.strip()


def drawn(checkout, spots):
    run = subprocess.Popen(['node', str(ROOT/'scripts/height_samples.cjs'), str(checkout)], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    RUNNING.append(run)
    out, err = run.communicate(json.dumps(spots))
    if run.returncode: raise SystemExit(err[-2000:] or 'measuring stopped')
    return json.loads(out)


def stop(*_):
    for run in RUNNING: run.terminate()
    raise SystemExit('stopped')


def heights_of(feature, read):
    """The feature's own numeric heights in its data file."""
    from placement_heights import HEIGHT_FIELDS
    name, _, id = feature.partition(':')
    def find(value):
        if isinstance(value, dict) and value.get('id') == id: return value
        for item in value.values() if isinstance(value, dict) else value if isinstance(value, list) else ():
            if (hit := find(item)) is not None: return hit
    record = find(json.loads(read('data/'+name)))
    if record is None: raise SystemExit(f'{feature} has no record of its own')
    return {k: v for k, v in record.items() if k in HEIGHT_FIELDS and isinstance(v, (int, float)) and not isinstance(v, bool)}


def surveyed(spots):
    """Raw survey heights (2020-21 ground model), and the tiles' hashes. Its zero is not the model's."""
    import lidar_check
    from placement_verification import file_hash
    tiles = [lidar_check.CACHE/f'mdt2021_{t}.tif' for t in lidar_check.TILES]
    if not all(t.is_file() for t in tiles): return {}, {}
    survey = lidar_check.Survey('mdt2021', lidar_check.to_utm())
    values = {s['id']: float(survey.at(*s['at'])) for s in spots}
    return {k: round(v, 3) for k, v in values.items() if v == v}, {t.name: file_hash(t) for t in tiles}


def measure(feature, spots, base):
    if len({s['id'] for s in spots}) != len(spots): raise SystemExit('every spot needs its own id')
    flat = [{k: s[k] for k in ('id', 'at', 'surface')} for s in spots]+[{'id': s['id']+'/foot', **s['foot']} for s in spots if 'foot' in s]
    if not all(s['surface'] for s in flat): raise SystemExit('every spot names the surface it measures')
    with tempfile.TemporaryDirectory() as temp:
        old = Path(temp)/'base'
        git('worktree', 'add', '--detach', str(old), base)
        try:
            (old/'node_modules').symlink_to((ROOT/'node_modules').resolve())
            with ThreadPoolExecutor(2) as pool: before, now = pool.map(lambda root: drawn(root, flat), (old, ROOT))
        finally: git('worktree', 'remove', '--force', str(old))
    survey, tiles = surveyed(spots)
    def heights(id): return {'before': before[id]['y'], 'now': now[id]['y'], 'mesh': now[id]['mesh'], 'meshBefore': before[id]['mesh'], 'above': now[id]['above']}
    samples = []
    for s in spots:
        for id in (s['id'], s['id']+'/foot') if 'foot' in s else (s['id'],):
            if now[id]['y'] is None: print(f'{id}: no such surface there now; the scene has {now[id]["others"]}', file=sys.stderr)
        samples.append({**s, **heights(s['id']), **({'survey': survey[s['id']]} if s['id'] in survey else {}),
                        **({'foot': {**s['foot'], **heights(s['id']+'/foot')}} if 'foot' in s else {})})
    was, value = heights_of(feature, lambda path: git('show', f'{base}:{path}')), heights_of(feature, lambda path: (ROOT/path).read_text())
    return {'feature': feature, 'fields': {k: {'before': was.get(k), 'now': value.get(k)} for k in sorted(was | value)}, 'base': base, 'head': git('rev-parse', 'HEAD'), 'edited': bool(git('status', '--porcelain', '--untracked-files=no', '--', 'src', 'data', 'public')), 'surveyTiles': tiles, 'samples': samples}


def differences(stored, fresh):
    found = []
    def compare(id, a, b):
        for key in ('before', 'now', 'survey', 'mesh', 'meshBefore'):
            x, y = a.get(key), b.get(key)
            same = abs(x-y) <= SAME_M if isinstance(x, (int, float)) and isinstance(y, (int, float)) else x == y
            if not same: found.append(f'{id} {key}: recorded {x}, measured {y}')
        x, y = ({mesh: gaps for mesh, *gaps in part.get('above') or ()} for part in (a, b))
        if x.keys() != y.keys() or any(abs(p-q) > SAME_M for k in x for p, q in zip(x[k], y[k], strict=True)): found.append(f'{id} above: recorded {x}, measured {y}')
    for a, b in zip(stored['samples'], fresh['samples']):
        compare(a['id'], a, b)
        if 'foot' in a: compare(a['id']+' foot', a['foot'], b['foot'])
    if stored['fields'] != fresh['fields']: found.append(f'heights in the data: recorded {stored["fields"]}, now {fresh["fields"]}')
    if stored['edited'] or fresh['edited']: found.append('uncommitted changes in src, data or public')
    if stored['surveyTiles'] != fresh['surveyTiles']: found.append('the survey tiles are different or missing here')
    return found


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest='command', required=True)
    write = sub.add_parser('write'); write.add_argument('feature'); write.add_argument('spots', type=Path); write.add_argument('out', type=Path)
    check = sub.add_parser('check'); check.add_argument('evidence', type=Path)
    for command in (write, check): command.add_argument('--base', default='origin/main')
    args = parser.parse_args()
    signal.signal(signal.SIGTERM, stop)
    base = git('merge-base', args.base, 'HEAD')
    if args.command == 'write':
        result = measure(args.feature, json.loads(args.spots.read_text()), base)
        args.out.write_text(json.dumps(result, indent=1, ensure_ascii=False)+'\n')
        for s in result['samples']:
            print(s['id'], s['before'], '->', s['now'], 'survey', s.get('survey'), s['mesh'])
            if 'foot' in s: print(f'  {s["id"]}/foot: {s["foot"]["before"]} -> {s["foot"]["now"]} {s["foot"]["mesh"]}')
            for part, at in ((s['id'], s), (s['id']+'/foot', s.get('foot') or {})):
                for mesh, low, high in at.get('above') or (): print(f'  {part}: {mesh} is drawn {low} to {high} m above it')
        return
    stored = json.loads(args.evidence.read_text())
    keep = lambda s: {k: s[k] for k in ('id', 'at', 'surface')}
    spots = [{**keep(s), **({'foot': {k: s['foot'][k] for k in ('at', 'surface')}} if 'foot' in s else {})} for s in stored['samples']]
    found = differences(stored, measure(stored['feature'], spots, base))
    print('\n'.join(found) or f'{len(spots)} spots measured again: all agree')
    if found: raise SystemExit(1)


if __name__ == '__main__': main()
