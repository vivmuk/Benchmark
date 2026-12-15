"""Render and score one design task only, after a targeted re-run."""
import sys
import judge as J
from common import SITE, load

mid = sys.argv[1]
sp = load(J.RAW / "specs.json")[mid]
J.render(sp)
d = J.SHOTS / ("design-%s.png" % mid)
if not d.exists():
    raise SystemExit("no screenshot produced")
img = J.jpeg(d, J.RAW / "judge_in" / (d.stem + ".jpg"), 4000)
J.judge("design", mid, [img])
print("DESIGN JUDGED", mid)
