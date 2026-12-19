#!/usr/bin/env python3
"""Two extra one-shot dashboard builds per model for the Helium vs DeepSeek 1214 study.

The component checklist counts distinct patterns in one generated page, and a model's page differs
from run to run; three samples per model give a median and a range instead of a single draw.
"""
from concurrent.futures import ThreadPoolExecutor

from common import RAW, save
import design3
import run as R

OUT = RAW / "duel_helium"
MODELS = ["gemini-helium", "deepseek-v4-1-flash-1214"]


def one(model, i):
    sp = R.specs()[model]
    sp["max_out"] = 65536
    raw = R.call("duel_helium/build", sp, [{"role": "user", "content": design3.PROMPTS["dashboard"]}],
                 suffix="-rep%d" % i, reasoning="low")
    a = design3.analyse(raw.get("text") or "")
    row = {"model": model, "sample": i, "finish": raw.get("finish"),
           "tokens": (raw.get("usage") or {}).get("completion_tokens"),
           "seconds": round(raw.get("t_total") or 0, 1),
           "cost_usd": round(raw.get("cost") or 0, 4),
           "components": a["component_count"], "interactive": a["interactive_elements"],
           "light": a["light_background"], "bytes": a["bytes"]}
    print(row, flush=True)
    return row


def main():
    jobs = [(m, i) for m in MODELS for i in (2, 3)]
    with ThreadPoolExecutor(4) as ex:
        rows = list(ex.map(lambda j: one(*j), jobs))
    save(OUT / "build_repeats.json", rows)


if __name__ == "__main__":
    main()
