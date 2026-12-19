#!/usr/bin/env python3
"""Force a fresh run of the exam and build tasks, bypassing the response cache."""
from __future__ import annotations

import json
import sys

import duel
from common import RAW, cost, load, save, stream
import run as R


def fresh(model: str, task: str) -> dict:
    sp = R.specs()[model]
    sp["max_out"] = 65536 if task == "build" else 32768
    prompt = {"exam": duel.EXAM_PROMPT, "build": duel.design3.PROMPTS["dashboard"]}[task]
    r = stream(model, [{"role": "user", "content": prompt}], max_tokens=sp["max_out"], reasoning="low")
    text = r.get("text") or ""
    u = r.get("usage") or {}
    row = {"model": model, "task": task, "finish": r.get("finish"), "seconds": round(r.get("t_total") or 0, 1),
           "tokens": u.get("completion_tokens"), "reasoning_tokens": (u.get("completion_tokens_details") or {}).get("reasoning_tokens"),
           "cost_usd": round(cost(u, sp) or 0, 4), "chars": len(text)}
    if task == "exam":
        row.update(duel.grade_exam(text))
    else:
        a = duel.design3.analyse(text)
        row.update({"components": a["component_count"], "interactive": a["interactive_elements"],
                    "light": a["light_background"], "bytes": a["bytes"]})
    path = RAW / "duel" / task / (model + "-v2.json")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps({"text": text, "usage": u, "finish": r.get("finish"), "t_total": r.get("t_total")}, indent=1))
    return row


def main():
    s = load(RAW / "duel" / "summary.json", {}) or {}
    for m in (duel.NEW, duel.OLD):
        for t in ("exam", "build"):
            row = fresh(m, t)
            s["%s|%s" % (m, t)] = row
            extra = (" exam %s/%s (phys %s, math %s)" % (row["correct"], row["total"], row["by_subject"]["physics"], row["by_subject"]["maths"])) if t == "exam" else (" components %s" % row.get("components"))
            print(m, t, row["tokens"], "tok", "$%.4f" % row["cost_usd"], row["seconds"], "s | finish", row["finish"], extra, flush=True)
    save(RAW / "duel" / "summary.json", s)
    print("DONE")


if __name__ == "__main__":
    main()
