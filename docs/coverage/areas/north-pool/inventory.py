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
