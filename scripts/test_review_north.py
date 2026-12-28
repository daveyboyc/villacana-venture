"""Fast checks for the review workflow, with no Vite server or browser."""
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from PIL import Image

import review_north as review


class ReviewTest(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.out = Path(folder.name)
        self.phone = self.out / 'phone'
        self.phone.mkdir()
        self.frames = []
        for name in review.SMOKE:
            x, y, z, yaw, pitch, fov = review.BASE['poses'][name]
            self.frames.append(dict(id=name, time='midday', quality='performance',
                                    xyz=[x, y, z], yaw=yaw, pitch=pitch, fov=fov,
                                    totals=dict(calls=100, triangles=50_000)))
            photo = Image.new('RGB', (390, 844))
            photo.paste('green', (20, 30, 250, 350))
            photo.save(self.phone / (name + '-midday.jpg'))

    def check(self):
        manifest = dict(viewport=dict(width=390, height=844), frames=self.frames)
        (self.phone / 'frames.json').write_text(json.dumps(manifest))
        return review.check(self.out, True)

    def test_matrix(self):
        self.assertEqual(len(review.VIEWS) * 6 + 4, 82)
        for profile in review.profiles(False):
            keys = [f'{v}-{t}' for v in review.views(profile, False) for t in ('midday', 'golden')]
            reference = list(review.BASE['profiles'][profile])
            self.assertCountEqual(keys, reference)
            self.assertEqual([v + '-midday' for v in review.views(profile, False)],
                             [k for k in reference if k.endswith('-midday')])
        self.assertEqual(sum(len(x) for x in review.BASE['profiles'].values()), 120)

    def test_smoke_never_counts_as_full(self):
        self.assertEqual(len(self.check()), 2)
        with self.assertRaisesRegex(ValueError, 'missing'):
            review.check(self.out, False)

    def test_changed_traversal(self):
        self.frames.reverse()
        with self.assertRaisesRegex(ValueError, 'order'):
            self.check()

    def test_repeated_view(self):
        self.frames.append(self.frames[0])
        with self.assertRaisesRegex(ValueError, 'duplicate'):
            self.check()

    def test_wrong_pose_or_preset(self):
        for field in ['pitch', 'quality']:
            with self.subTest(field=field), patch.dict(self.frames[0], {field: 0}):
                with self.assertRaises(ValueError):
                    self.check()

    def test_missing_or_broken_jpeg(self):
        path = self.phone / 'stair-midday.jpg'
        path.unlink()
        with self.assertRaises(FileNotFoundError):
            self.check()
        path.write_bytes(b'not a JPEG')
        with self.assertRaises(OSError):
            self.check()

    @patch.object(review, 'clean_head', return_value='approved')
    def test_stale_or_modified_packet(self, head):
        self.check()
        run = review.receipt(self.out, 'approved', True)
        (self.out / 'run.json').write_text(json.dumps(run))
        self.assertEqual(len(review.recheck(self.out, True)), 2)
        head.return_value = 'different'
        with self.assertRaisesRegex(ValueError, 'revision'):
            review.recheck(self.out, True)
        head.return_value = 'approved'
        (self.phone / 'frames.json').write_text('{}')
        with self.assertRaisesRegex(ValueError, 'modified'):
            review.recheck(self.out, True)

    def test_reject_checkout_before_launch(self):
        with self.assertRaisesRegex(ValueError, 'outside'):
            review.capture(review.ROOT, True)


if __name__ == '__main__':
    unittest.main()
