#!/usr/bin/env python3
"""Re-capture the design screenshot for pages whose sections were hidden by scroll-reveal animations.

shot.mjs now forces instant scrolling, so pages that set `scroll-behavior: smooth` and hide sections
behind an IntersectionObserver reveal get their lower sections rendered before the full-page capture.
Re-renders the page, replaces site/img/design/<id>.jpg and re-runs the two design judges.
"""
from concurrent.futures import ThreadPoolExecutor

from common import RAW, SITE, load
import judge as J

FIX = [
    "amazon-ergo-1-0",
    "claude-haiku-5-5",
    "deepseek-v4-1-flash-1017",
    "deepseek-v4-1-flash-1017-uncensored",
    "e2ee-deepseek-v4-1-flash-1017-abliterated",
    "hy4",
    "inkling-2-mini",
    "minimax-m3-1-flash",
    "muse-wonder",
    "qwen3-6-27b",
    "minimax-m4",
    "glm-5-3-flash-uncensored",
]


def one(mid):
    sp = load(RAW / "specs.json")[mid]
    png = J.SHOTS / ("design-%s.png" % mid)
    jpg = SITE / "img/design" / (mid + ".jpg")
    jf = RAW / "judge" / ("design-%s.json" % mid)
    for f in (png, jpg, jf):
        if f.exists():
            f.unlink()
    J.render(sp)
    if not png.exists():
        return mid, "no png"
    J.judge("design", mid, [J.jpeg(png, RAW / "judge_in" / ("design-%s.jpg" % mid), 4000)])
    return mid, "ok"


if __name__ == "__main__":
    with ThreadPoolExecutor(3) as ex:
        for r in ex.map(one, FIX):
            print(r, flush=True)
    print("RERENDER DONE")
