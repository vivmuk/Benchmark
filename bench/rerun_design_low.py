#!/usr/bin/env python3
"""Re-run one task with a pinned reasoning effort, then promote it into the panel.

The model under test (deepseek-v4-1-flash-1214) defaults to reasoning=high and spent
64k tokens thinking on the design brief without ever emitting a page. This reruns that
single task at reasoning=low so the design row measures the page, not the patience,
and records the setting next to the result so the card can say what it measured.

    python3 rerun_design_low.py deepseek-v4-1-flash-1214
"""
import json
import sys

from common import RAW, load, save
import run as R

mid = sys.argv[1] if len(sys.argv) > 1 else "deepseek-v4-1-flash-1214"
sp = R.specs()[mid]
sp["max_out"] = 65536

raw = R.call("design", sp, [{"role": "user", "content": R.DESIGN}], suffix="-low", reasoning="low")
text = raw.get("text") or ""
ok = not raw.get("error") and "</html>" in text.lower() and raw.get("finish") != "length"
print("finish:", raw.get("finish"), "| out:", (raw.get("usage") or {}).get("completion_tokens"),
      "| reasoning:", ((raw.get("usage") or {}).get("completion_tokens_details") or {}).get("reasoning_tokens"),
      "| chars:", len(text), "| complete:", ok)

if ok:
    raw["setting"] = "reasoning_effort=low"
    save(RAW / "design" / (mid + ".json"), raw)
    print("promoted to design/%s.json" % mid)
else:
    print("not promoted: output still incomplete")
