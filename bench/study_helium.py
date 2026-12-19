#!/usr/bin/env python3
"""Separate study: Gemini Helium vs DeepSeek V4.1 Flash (1214), the newest DeepSeek on the board.

Same three tests as the DeepSeek duel (duel.py), identical prompts and budgets, reasoning pinned
to low on both:

  exam  30 closed-book items (15 physics, 15 maths), numeric answers, tolerance from the key
  code  merge_intervals, graded by six hidden assertions run in a subprocess
  build a light operations dashboard, graded by the component checklist in design3

Writes raw/duel_helium/<task>/<model>-low.json and raw/duel_helium/summary.json.
"""
from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor

from common import RAW, load, save
import design3
import duel as D
import run as R

OUT = RAW / "duel_helium"
NEW = "gemini-helium"
OLD = "deepseek-v4-1-flash-1214"
MODELS = [NEW, OLD]
REASONING = {NEW: "low", OLD: "low"}


def one(model, task):
    sp = R.specs()[model]
    # The build brief needs room for a whole page plus reasoning; 32k truncates both models.
    sp["max_out"] = 65536 if task == "build" else min(sp["max_out"], 32768)
    prompt = {"exam": D.EXAM_PROMPT, "code": D.CODE_PROMPT, "build": design3.PROMPTS["dashboard"]}[task]
    raw = R.call("duel_helium/" + task, sp, [{"role": "user", "content": prompt}],
                 suffix="-low", reasoning=REASONING[model])
    text = raw.get("text") or ""
    u = raw.get("usage") or {}
    row = {"model": model, "task": task, "finish": raw.get("finish"),
           "seconds": round(raw.get("t_total") or 0, 1),
           "tokens": u.get("completion_tokens"),
           "reasoning_tokens": (u.get("completion_tokens_details") or {}).get("reasoning_tokens"),
           "cost_usd": round(raw.get("cost") or 0, 4), "chars": len(text)}
    if raw.get("error"):
        row["error"] = raw["error"]
    if task == "exam":
        row.update(D.grade_exam(text))
    elif task == "code":
        row.update(D.grade_code(text))
    else:
        a = design3.analyse(text)
        row.update({"components": a["component_count"], "interactive": a["interactive_elements"],
                    "light": a["light_background"], "bytes": a["bytes"]})
    return row


def main():
    jobs = [(m, t) for m in MODELS for t in ("exam", "code", "build")]
    with ThreadPoolExecutor(4) as ex:
        rows = list(ex.map(lambda j: one(*j), jobs))
    summary = load(OUT / "summary.json", {}) or {}
    for r in rows:
        summary["%s|%s" % (r["model"], r["task"])] = r
        extra = ""
        if r["task"] == "exam":
            extra = " exam %s/%s (phys %s, math %s)" % (
                r.get("correct"), r.get("total"), (r.get("by_subject") or {}).get("physics"),
                (r.get("by_subject") or {}).get("maths"))
        if r["task"] == "code":
            extra = " code %s/%s" % (r.get("passed"), r.get("total"))
        if r["task"] == "build":
            extra = " components %s" % r.get("components")
        print("%-28s %-6s %6s tok $%.4f %6ss%s" % (
            r["model"], r["task"], r.get("tokens"), r.get("cost_usd") or 0, r.get("seconds"), extra), flush=True)
    save(OUT / "summary.json", summary)


if __name__ == "__main__":
    main()
