"""Capture the North Pool review set, or check a completed packet without rendering."""
import argparse
import hashlib
import json
import math
import os
from pathlib import Path
import shutil
import socket
import subprocess
import time
import urllib.request

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
BASE = json.loads((ROOT / 'scripts/north_baseline.json').read_text())
VIEWS = 'stair NP6 H10 hedge patioLeaves yucca NP5 NP7 H8 H17 deckLow ladderEast H6pilot'.split()
DIRECT = 'southFront eastFront southAngle eastAngle'.split()
TIMED = [f'eastTreads{i}' for i in range(4)]
SMOKE = ['stair', 'H10floor']
PHOTOS = dict.fromkeys(VIEWS + DIRECT + TIMED, 2205)
PHOTOS.update(stair=3170, NP6=3170, H10=3165, hedge=3170, patioLeaves=3167,
              yucca=3169, NP5=3167, NP7=3169, H8=2204, H17=2204, H6pilot=2974,
              H6=2974, H10floor=2974, H8root=2206)


def views(profile, smoke):
    if smoke:
        return SMOKE
    # Match the approved traversal. Changing the order affects streamed
    # geometry, shadow updates and the resulting JPEGs even at fixed poses.
    if profile == 'phone':
        return ('stair H10floor H8 H10 hedge patioLeaves yucca NP6 NP5 NP7 '
                'H17 deckLow ladderEast H6pilot H6 H8root').split() + TIMED
    return VIEWS + ['H6'] + (DIRECT if profile == 'bal' else []) + TIMED


def profiles(smoke):
    return ['phone'] if smoke else ['phone', 'perf', 'bal']


def git(*args):
    return subprocess.check_output(['git', *args], cwd=ROOT, text=True).strip()


def clean_head():
    if git('status', '--porcelain'):
        raise ValueError('Capture a clean commit. Use an output directory outside the checkout.')
    return git('rev-parse', 'HEAD')


def capture(out, smoke):
    if out.resolve().is_relative_to(ROOT):
        raise ValueError('Keep review output outside the checkout')
    head = clean_head()
    out.mkdir(parents=True)
    with socket.socket() as port_probe:
        port_probe.bind(('127.0.0.1', 0))
        port = port_probe.getsockname()[1]
    base = f'http://127.0.0.1:{port}'
    server = subprocess.Popen(['node_modules/.bin/vite', '--host', '127.0.0.1',
                               '--port', str(port), '--strictPort'], cwd=ROOT)
    try:
        for _ in range(100):
            if server.poll() is not None:
                raise ValueError('Vite failed to start')
            try:
                with urllib.request.urlopen(base + '/afterlight', timeout=2):
                    break
            except OSError:
                time.sleep(.2)
        else:
            raise ValueError('Vite did not become ready')
        for profile in profiles(smoke):
            stills = [v for v in views(profile, smoke) if v not in TIMED]
            env = dict(os.environ, PILOT_BASE=base, NORTH_REVIEW='1', PATIO='1', FOLIAGE_STATS='1',
                       PHONE=str(int(profile == 'phone')), NORTH_SWEEP='0',
                       QUALITY='balanced' if profile == 'bal' else 'performance',
                       WATER_SWEEP=str(int(not smoke)), VIEWS=','.join(stills),
                       TIMES='midday' if smoke else 'midday,golden')
            env.setdefault('PILOT_READY_TIMEOUT_MS', '900000')
            subprocess.run(['node', 'scripts/pilot_H1.cjs', out / profile],
                           env=env, cwd=ROOT, check=True)
    finally:
        server.terminate()
        server.wait(timeout=15)
    if clean_head() != head:
        raise ValueError('HEAD changed during capture')
    return head


def check(out, smoke):
    rows = []
    for profile in profiles(smoke):
        directory = out / profile
        data = json.loads((directory / 'frames.json').read_text())
        size = (390, 844) if profile == 'phone' else (1024, 458)
        if data['viewport'] != dict(zip(('width', 'height'), size)):
            raise ValueError(f'{profile}: wrong viewport')
        sweeps = {}
        order = [(v, t) for t in (['midday'] if smoke else ['midday', 'golden'])
                 for v in views(profile, smoke)]
        expected = set(order)
        for index, frame in enumerate(data['frames']):
            v, light = frame['id'], frame['time']
            if (v, light) not in expected:
                raise ValueError(f'{profile}: duplicate or unexpected {v} {light}')
            if (v, light) != order[index]:
                raise ValueError(f'{profile}: capture order changed at {v} {light}')
            expected.remove((v, light))
            key = f'{v}-{light}'
            label = f'{profile}/{key}'
            pose = [*frame['xyz'], frame['yaw'], frame['pitch'], frame['fov']]
            if len(pose) != 6 or not all(math.isclose(a, b, abs_tol=1e-5)
                                         for a, b in zip(pose, BASE['poses'][v])):
                raise ValueError(f'{label}: camera moved')
            if frame['quality'] != ('balanced' if profile == 'bal' else 'performance'):
                raise ValueError(f'{label}: wrong preset')
            if v in TIMED and (frame['seconds'] != 5 + TIMED.index(v)/2 or frame['wind'] != 1):
                raise ValueError(f'{label}: wrong timing or wind')
            image = directory / (key + '.jpg')
            with Image.open(image) as jpg:
                if jpg.format != 'JPEG' or jpg.size != size:
                    raise ValueError(f'{label}: invalid image')
                jpg.load()
                if all(lo == hi for lo, hi in jpg.convert('RGB').getextrema()):
                    raise ValueError(f'{label}: blank image')
            calls, triangles = (frame['totals'][k] for k in ('calls', 'triangles'))
            if any(type(n) is not int or n <= 0 for n in (calls, triangles)):
                raise ValueError(f'{label}: invalid render counts')
            old_calls, old_triangles, sha = BASE['profiles'][profile][key]
            digest = hashlib.sha256(image.read_bytes()).hexdigest()
            if v in TIMED:
                sweeps.setdefault(light, set()).add(digest)
            rows.append((label, v, digest != sha, calls-old_calls, triangles-old_triangles))
        if expected:
            raise ValueError(f'{profile}: missing {sorted(expected)}')
        if any(len(hashes) == 1 for hashes in sweeps.values()):
            raise ValueError(f'{profile}: four identical timed frames')
    return rows


def receipt(out, head, smoke):
    # Detect accidental changes to a completed packet. This is not a signature.
    digest = hashlib.sha256()
    for path in sorted(out.rglob('*')):
        if path == out / 'run.json' or path.is_dir():
            continue
        digest.update(path.relative_to(out).as_posix().encode() + b'\0')
        digest.update(hashlib.sha256(path.read_bytes()).digest())
    return dict(head=head, smoke=smoke, sha256=digest.hexdigest())


def recheck(out, smoke):
    run = json.loads((out / 'run.json').read_text())
    if run != receipt(out, clean_head(), smoke):
        raise ValueError('Wrong revision, capture mode or modified evidence')
    return check(out, smoke)


def report(out, smoke, rows, head):
    title = 'SMOKE ONLY' if smoke else 'Full set'
    summary = (f'{title} · {len(rows)} captures · {sum(r[2] for r in rows)} changed JPEGs '
               f'vs {BASE["commit"][:8]} · independent review required')
    html = ['<!doctype html><meta charset="utf-8"><title>North Pool review</title>',
            '<style>body{font:16px system-ui;margin:3%}img{width:48%;max-height:72vh;object-fit:contain}</style>',
            f'<h1>North Pool · {head}</h1><p>{summary}</p>',
            '<p>Reference photo on the left, candidate on the right. Counts are changes from baseline.</p>']
    for i, metric in [(3, 'calls'), (4, 'triangles')]:
        worst = max(rows, key=lambda row: row[i])
        if worst[i] > 0:
            html.append(f'<p>Largest increase in {metric} · {worst[0]} (+{worst[i]:,})</p>')
    photos = out / 'photos'
    photos.mkdir(exist_ok=True)
    for label, v, changed, calls, triangles in sorted(rows, key=lambda r: not r[2]):
        photo = f'IMG_{PHOTOS[v]}.jpg'
        shutil.copyfile(ROOT / 'public/photos-ref' / photo, photos / photo)
        status = 'changed' if changed else 'identical'
        html.append(f'<h2>{label} · {status}</h2><p>{photo} · calls {calls:+} · triangles {triangles:+,}</p>')
        for path in [f'photos/{photo}', f'{label}.jpg']:
            html.append(f'<a href="{path}"><img loading="lazy" alt="{path}" src="{path}"></a>')
    (out / 'index.html').write_text('\n'.join(html), encoding='utf-8')
    print(summary, out / 'index.html')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('directory', type=Path)
    parser.add_argument('--smoke', action='store_true', help='Two midday phone views only')
    parser.add_argument('--check', action='store_true', help='Recheck this revision without capture')
    args = parser.parse_args()
    output = args.directory.resolve()
    try:
        if args.check:
            rows = recheck(output, args.smoke)
            print(f'{len(rows)} captures verified · independent review required')
        else:
            head = capture(output, args.smoke)
            rows = check(output, args.smoke)
            report(output, args.smoke, rows, head)
            record = receipt(output, head, args.smoke)
            (output / 'run.json').write_text(json.dumps(record) + '\n')
    except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError) as exc:
        parser.exit(1, f'North Pool review incomplete: {exc}\n')
