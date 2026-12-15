"""Render public/media/brochure.pdf into flipbook pages (public/media/brochure/NNN.webp).
Double-width spreads are split into left/right pages. Needs Poppler (pdftoppm) and Pillow.
Run: python scripts/brochure_pages.py   then set the page count in MEDIA.brochurePages (lib/data.ts)."""
import glob, os, subprocess, tempfile
from PIL import Image

root = os.path.join(os.path.dirname(__file__), '..', 'public', 'media')
out = os.path.join(root, 'brochure')
os.makedirs(out, exist_ok=True)
for f in glob.glob(os.path.join(out, '*.webp')):
    os.remove(f)
with tempfile.TemporaryDirectory() as tmp:
    subprocess.run(['pdftoppm', '-r', '80', '-png', os.path.join(root, 'brochure.pdf'), os.path.join(tmp, 'p')], check=True)
    n = 0
    for f in sorted(glob.glob(os.path.join(tmp, 'p-*.png'))):
        im = Image.open(f).convert('RGB')
        w, h = im.size
        for part in ([im] if w < h * 1.5 else [im.crop((0, 0, w // 2, h)), im.crop((w // 2, 0, w, h))]):
            n += 1
            part.save(os.path.join(out, f'{n:03d}.webp'), quality=78, method=5)
print(f'{n} pages written to {out}')
