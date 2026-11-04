"""Get a photo ready for the site: turn it upright, crop it, shrink it and strip everything hidden in it.

Phone photos carry the GPS spot they were taken at (often home), the phone model and the time. This tool rebuilds
the picture from its pixels only, so none of that reaches the site, then checks the saved file has no metadata left.

  python3 tools/photos.py portrait ~/Downloads/me.jpg            # the Home page photo (4:5)
  python3 tools/photos.py job-1 ~/Downloads/driveway.jpg --aspect 4:3
  python3 tools/photos.py event-yale ~/Downloads/yale.HEIC --aspect 3:2 --focus 0.5,0.3

Saves docs/portfolio/assets/img/me/<name>.webp. --focus is where the crop centers (0-1 across, 0-1 down).
HEIC files need `pip install pillow-heif`, or export them as JPEG first.
"""
from __future__ import annotations

import argparse
import pathlib
import sys

from PIL import Image, ImageOps

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "docs" / "portfolio" / "assets" / "img" / "me"
LONG_SIDE = 1600


def ratio(text: str) -> float:
    w, h = (float(x) for x in text.split(":"))
    return w / h


def crop_to(img: Image.Image, aspect: float, fx: float, fy: float) -> Image.Image:
    w, h = img.size
    if w / h > aspect:  # too wide: trim the sides
        cw, ch = round(h * aspect), h
    else:  # too tall: trim top and bottom
        cw, ch = w, round(w / aspect)
    left = min(max(round(fx * w - cw / 2), 0), w - cw)
    top = min(max(round(fy * h - ch / 2), 0), h - ch)
    return img.crop((left, top, left + cw, top + ch))


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("name", help="file name on the site, without .webp (portrait, job-1, event-yale ...)")
    ap.add_argument("src", type=pathlib.Path)
    ap.add_argument("--aspect", default="4:5", help="width:height, default 4:5")
    ap.add_argument("--focus", default="0.5,0.4", help="crop center as x,y from 0 to 1, default 0.5,0.4")
    a = ap.parse_args()

    if a.src.suffix.lower() in {".heic", ".heif"}:
        try:
            from pillow_heif import register_heif_opener
        except ImportError:
            print("HEIC needs `pip install pillow-heif`, or export the photo as JPEG first.", file=sys.stderr)
            return 1
        register_heif_opener()

    fx, fy = (float(v) for v in a.focus.split(","))
    with Image.open(a.src.expanduser()) as raw:
        img = ImageOps.exif_transpose(raw).convert("RGB")  # upright, then drop alpha/palette quirks
    img = crop_to(img, ratio(a.aspect), fx, fy)
    img.thumbnail((LONG_SIDE, LONG_SIDE), Image.LANCZOS)
    clean = Image.new("RGB", img.size)  # a fresh image: pixels only, no EXIF, GPS, XMP or ICC carried over
    clean.paste(img)

    OUT.mkdir(parents=True, exist_ok=True)
    dest = OUT / f"{a.name}.webp"
    clean.save(dest, "WEBP", quality=82, method=6)

    with Image.open(dest) as check:
        left = {k for k in ("exif", "xmp", "icc_profile") if check.info.get(k)}
        if left or check.getexif():
            dest.unlink()
            print(f"Refused: {dest.name} still had {sorted(left) or 'EXIF'} in it, so it wasn't saved.", file=sys.stderr)
            return 1
        print(f"{dest.relative_to(ROOT)}  {check.width}x{check.height}  {dest.stat().st_size // 1024} KB, no metadata")
    return 0


if __name__ == "__main__":
    sys.exit(main())
