#!/usr/bin/env python3
"""Measure the drawn heights a height approval rests on, before and after a change, beside the laser survey.

  python3 scripts/height_evidence.py write SPOTS.json OUT.json --base origin/main
  python3 scripts/height_evidence.py check OUT.json        the reviewer: measure it all again and compare

SPOTS.json is a list of {"id", "at": [x, z], "surface": "part of the mesh name"}; a spot for a camera height also has
"foot": {"at": [x, z], "surface": "..."}, a visible point beside it at ground level. Name the surface: the topmost thing at a
spot may be a tree. The files compared are the base commit and the working tree, so commit before a check.
Survey heights need `python3 scripts/lidar_check.py fetch` and its packages; without the tiles they are left out.
See "Height approval" in docs/PLACEMENT_VERIFICATION.md.
"""
import argparse
import json
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SAME_M = 0.005


def git(*args):
    return subprocess.run(['git', *args], cwd=ROOT, check=True, capture_output=True, text=True).stdout.strip()


def drawn(checkout, spots):
    run = subprocess.run(['node', str(ROOT/'scripts/height_samples.cjs'), str(checkout)], input=json.dumps(spots), capture_output=True, text=True)
    if run.returncode: raise SystemExit(run.stderr[-2000:])
    return json.loads(run.stdout)


def surveyed(spots):
    """Raw survey heights (2020-21 ground model), and the tiles' hashes. Its zero is not the model's."""
    import lidar_check
    from placement_verification import file_hash
    tiles = [lidar_check.CACHE/f'mdt2021_{t}.tif' for t in lidar_check.TILES]
    if not all(t.is_file() for t in tiles): return {}, {}
    survey = lidar_check.Survey('mdt2021', lidar_check.to_utm())
    values = {s['id']: float(survey.at(*s['at'])) for s in spots}
    return {k: round(v, 3) for k, v in values.items() if v == v}, {t.name: file_hash(t) for t in tiles}


def measure(spots, base):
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
    def heights(id): return {'before': before[id]['y'], 'now': now[id]['y'], 'mesh': now[id]['mesh'], 'meshBefore': before[id]['mesh']}
    samples = []
    for s in spots:
        for id in (s['id'], s['id']+'/foot') if 'foot' in s else (s['id'],):
            if now[id]['y'] is None: print(f'{id}: no such surface there now; the scene has {now[id]["others"]}', file=sys.stderr)
        samples.append({**s, **heights(s['id']), **({'survey': survey[s['id']]} if s['id'] in survey else {}),
                        **({'foot': {**s['foot'], **heights(s['id']+'/foot')}} if 'foot' in s else {})})
    return {'base': base, 'head': git('rev-parse', 'HEAD'), 'edited': bool(git('status', '--porcelain', '--untracked-files=no', '--', 'src', 'data', 'public')), 'surveyTiles': tiles, 'samples': samples}


def differences(stored, fresh):
    found = []
    def compare(id, a, b):
        for key in ('before', 'now', 'survey', 'mesh', 'meshBefore'):
            x, y = a.get(key), b.get(key)
            same = abs(x-y) <= SAME_M if isinstance(x, (int, float)) and isinstance(y, (int, float)) else x == y
            if not same: found.append(f'{id} {key}: recorded {x}, measured {y}')
    for a, b in zip(stored['samples'], fresh['samples']):
        compare(a['id'], a, b)
        if 'foot' in a: compare(a['id']+' foot', a['foot'], b['foot'])
    if stored['surveyTiles'] != fresh['surveyTiles']: found.append('the survey tiles are different or missing here')
    return found


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest='command', required=True)
    write = sub.add_parser('write'); write.add_argument('spots', type=Path); write.add_argument('out', type=Path); write.add_argument('--base', default='origin/main')
    check = sub.add_parser('check'); check.add_argument('evidence', type=Path)
    args = parser.parse_args()
    if args.command == 'write':
        # Where the change left the base branch, so later merges to main do not alter "before".
        result = measure(json.loads(args.spots.read_text()), git('merge-base', args.base, 'HEAD'))
        args.out.write_text(json.dumps(result, indent=1, ensure_ascii=False)+'\n')
        for s in result['samples']: print(s['id'], s['before'], '->', s['now'], 'survey', s.get('survey'), s['mesh'])
        return
    stored = json.loads(args.evidence.read_text())
    keep = lambda s: {k: s[k] for k in ('id', 'at', 'surface')}
    spots = [{**keep(s), **({'foot': {k: s['foot'][k] for k in ('at', 'surface')}} if 'foot' in s else {})} for s in stored['samples']]
    found = differences(stored, measure(spots, stored['base']))
    print('\n'.join(found) or f'{len(spots)} spots measured again: all agree')
    if found: raise SystemExit(1)


if __name__ == '__main__': main()
