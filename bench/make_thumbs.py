#!/usr/bin/env python3
"""Make card-size thumbnails for the board.

The design screenshots are full pages (1280 x up to 6000 px, 250-640 KB each); a card shows
a 16:9 cover, so the old `object-fit: cover` centre-cropped them to a random mid-page slice.
These thumbs take the TOP 16:9 (nav + hero) and shrink it: ~4x smaller and representative.

    python3 make_thumbs.py          # (re)build every thumb

- img/design/thumb/<id>.jpg   760 x 428, top 16:9 of the full-page screenshot
- img/recon/thumb/<id>.jpg    640 x 357
- img/source-thumb.jpg        640 x 357 (the original, for the recreate cards)
- img/alpaca/<id>.jpg         overwritten in place at 720 x 405 (was 960 x 540)

Originals in img/design/ and img/recon/ are left untouched — the vision judge reads them and
the full-page screenshot stays the artifact of record.
"""
from pathlib import Path

from PIL import Image

SITE = Path(__file__).resolve().parent.parent / "site"
W, H = 760, 428


def save(im, out, quality=78):
    out.parent.mkdir(parents=True, exist_ok=True)
    im.save(out, quality=quality, optimize=True, progressive=True)


def design():
    src_dir = SITE / "img" / "design"
    out_dir = src_dir / "thumb"
    n = 0
    for p in sorted(src_dir.glob("*.jpg")):
        im = Image.open(p).convert("RGB")
        w, h = im.size
        if w != 1280:
            im = im.resize((1280, round(h * 1280 / w)))
        top = im.crop((0, 0, 1280, int(1280 * 9 / 16)))
        save(top.resize((W, H)), out_dir / p.name)
        n += 1
    print("design thumbs:", n)


def recon():
    src_dir = SITE / "img" / "recon"
    out_dir = src_dir / "thumb"
    n = 0
    for p in sorted(src_dir.glob("*.jpg")):
        save(Image.open(p).convert("RGB").resize((640, 357)), out_dir / p.name)
        n += 1
    save(Image.open(SITE / "img" / "source.jpg").convert("RGB").resize((640, 357)), SITE / "img" / "source-thumb.jpg")
    print("recon thumbs:", n)


def alpaca():
    n = 0
    for p in sorted((SITE / "img" / "alpaca").glob("*.jpg")):
        im = Image.open(p).convert("RGB")
        if im.size == (720, 405):
            continue  # already shrunk; do not re-encode a lossy file a second time
        save(im.resize((720, 405)), p, quality=80)
        n += 1
    print("alpaca posters:", n)


if __name__ == "__main__":
    design()
    recon()
    alpaca()
