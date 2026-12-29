"""The source that builds the 3D scene, for the check_*.py scripts to look for wiring in.

It is split over src/slice.ts, src/base-walk.ts and src/slice-*.ts, with each traced area listed once in AREA_MODULES
(src/slice-areas.ts). Spacing is ignored, so a check does not depend on formatting or on which file it is in.
"""
import re
from pathlib import Path

_SRC = Path(__file__).resolve().parents[1] / 'src'
_flat = lambda text: re.sub(r'\s+', '', text)
_SCENE = _flat('\n'.join(p.read_text() for p in [_SRC / 'slice.ts', _SRC / 'base-walk.ts', *sorted(_SRC.glob('slice-*.ts'))]))
_MAIN = _flat((_SRC / 'slice.ts').read_text())
_WALK = _flat((_SRC / 'base-walk.ts').read_text())
assert 'from"./base-walk"' in _MAIN and 'baseWalk({' in _MAIN, 'the scene must use the shared Base walk'
for _use in ('registeredAreaSolidRings(', 'registeredGroundOffset('):
    assert _use in _WALK, f'the shared Base walk does not use {_use}'
for _use in ('suppressAreaSkeleton(', 'addRegisteredAreas(',
             'isExcludedFromGeneratedProps', 'isExcludedFromGeneratedWalls', 'isExcludedFromGeneratedGates'):
    assert _MAIN.count(_use) or _use.startswith('isExcluded') and _SCENE.count(_use) > 1, f'the scene does not use {_use}'


def scene_has(*needles):
    """True when the scene source contains every one of these pieces of code."""
    return all(_flat(n) in _SCENE for n in needles)


def scene_excludes(test):
    """True when an area keeps generated props, garden walls and gates out with this test."""
    return scene_has(*(f'excludesGenerated{kind}: {test}' for kind in ('Props', 'Walls', 'Gates')))
