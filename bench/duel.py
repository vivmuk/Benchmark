#!/usr/bin/env python3
"""Head-to-head: deepseek-v4-1-flash-1214 vs deepseek-v4-1-flash-1017.

Three benchmarks, identical prompts, answer key never shown to the models:

  exam  20 closed-book items (10 physics, 10 maths), numeric answers, 1% tolerance
  code  merge_intervals, graded by six hidden assertions run in a subprocess
  build a light operations dashboard, graded by the component checklist in design3

Writes raw/duel/<task>/<model>.json and raw/duel/summary.json.
"""
from __future__ import annotations

import json
import re
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from common import RAW, load, save
import design3
import run as R

OUT = RAW / "duel"
NEW = "deepseek-v4-1-flash-1214"
OLD = "deepseek-v4-1-flash-1017"
MODELS = [NEW, OLD]
REASONING = {NEW: "low", OLD: "low"}  # same setting on both, so the comparison is like for like

EXAM = [
    ("p1", "physics", "A 2.0 kg block starts from rest and slides 5.0 m along a frictionless 30-degree incline. What is its speed at the bottom, in m/s? Use g = 9.81 m/s^2.", 7.0036, 0.02),
    ("p2", "physics", "A 12.0 V battery feeds a 3.0 ohm resistor in series with a parallel pair of 4.0 ohm and 6.0 ohm. What current, in amperes, flows from the battery?", 2.2222, 0.02),
    ("p3", "physics", "Two moles of an ideal gas expand isothermally at 300 K to three times their volume. How much work, in joules, does the gas do? Use R = 8.314 J/(mol K).", 5480.32, 0.02),
    ("p4", "physics", "A thin converging lens has focal length 10.0 cm. An object sits 15.0 cm in front of it. How far from the lens, in cm, is the image?", 30.0, 0.02),
    ("p5", "physics", "What is the period, in seconds, of a simple pendulum 1.20 m long? Use g = 9.81 m/s^2.", 2.1976, 0.02),
    ("p6", "physics", "What is the energy, in electronvolts, of a 500 nm photon? Use hc = 1240 eV nm.", 2.48, 0.02),
    ("p7", "physics", "A 0.50 kg ball is dropped from 20.0 m and rebounds with coefficient of restitution 0.60. To what height, in metres, does it rebound?", 7.2, 0.02),
    ("p8", "physics", "A satellite orbits Earth in a circle of radius 7.00e6 m. What is its orbital speed in m/s? Use GM = 3.986e14 m^3/s^2.", 7546.0, 0.02),
    ("p9", "physics", "A 10 microfarad capacitor charged to 100 V discharges through a 1.0 kilohm resistor. How long, in milliseconds, until the voltage falls to 37 per cent of its initial value?", 10.0, 0.05),
    ("p10", "physics", "A train horn sounds at 500 Hz while approaching at 30.0 m/s. Taking the speed of sound as 340 m/s, what frequency in Hz does a stationary observer hear?", 548.39, 0.02),
    ("m1", "maths", "Evaluate the definite integral of x^2 e^x from 0 to 1. Give the exact value rounded to five decimals.", 0.71828, 0.02),
    ("m2", "maths", "What is the determinant of the 3x3 matrix with rows [2,1,0], [1,3,1], [0,1,2]?", 8.0, 0.001),
    ("m3", "maths", "What is the sum from n=1 to infinity of 1/(n(n+1))?", 1.0, 0.001),
    ("m4", "maths", "How many onto (surjective) functions are there from a set of 5 elements to a set of 3 elements?", 150.0, 0.001),
    ("m5", "maths", "Give the two eigenvalues of the matrix with rows [4,1], [2,3], largest first, separated by a comma.", "5,2", 0.001),
    ("m6", "maths", "Give all real roots of x^3 - 6x^2 + 11x - 6 = 0, in increasing order, separated by commas.", "1,2,3", 0.001),
    ("m7", "maths", "Two cards are drawn from a standard 52-card deck without replacement. What is the probability both are aces? Give a decimal to six places.", 0.004525, 0.02),
    ("m8", "maths", "Evaluate the limit as x tends to 0 of (1 - cos x)/x^2.", 0.5, 0.001),
    ("m9", "maths", "What is the greatest common divisor of 2^20 - 1 and 2^15 - 1?", 31.0, 0.001),
    ("m10", "maths", "How many trailing zeros does 100! have?", 24.0, 0.001),
    ("a1", "physics", "A 1.0 kg mass on a spring of stiffness 100 N/m is released from rest at x = 0.10 m. What is its maximum speed, in m/s?", 1.0, 0.02),
    ("a2", "physics", "Two identical 2.0 microfarad capacitors are connected in series and charged to 12 V. How much energy, in joules, is stored in the pair?", 7.2e-05, 0.03),
    ("a3", "physics", "A diverging lens has focal length -10.0 cm. An object sits 10.0 cm in front of it. At what signed image distance, in cm, does the image form?", -5.0, 0.02),
    ("a4", "physics", "A proton is accelerated from rest through 1000 V. What is its speed, in m/s? Use e = 1.602e-19 C and m = 1.6726e-27 kg.", 437673.0, 0.02),
    ("a5", "physics", "An ideal gas with gamma = 1.4 is compressed adiabatically to one eighth of its volume. By what factor does its pressure rise?", 18.379, 0.02),
    ("b1", "maths", "What is the sum from n=1 to infinity of n/2^n?", 2.0, 0.001),
    ("b2", "maths", "Evaluate the integral from 0 to infinity of x e^(-x^2) dx.", 0.5, 0.001),
    ("b3", "maths", "Give the two eigenvalues of the matrix with rows [0,1], [-2,-3], largest first, separated by a comma.", "-1,-2", 0.001),
    ("b4", "maths", "How many solutions in non-negative integers does x1+x2+x3+x4 = 20 have with every xi at most 6?", 35.0, 0.001),
    ("b5", "maths", "A random permutation of 5 elements is drawn uniformly. What is the probability it has exactly one fixed point? Give a decimal.", 0.375, 0.001),
]

EXAM_PROMPT = """You are sitting a closed-book exam. Answer every question yourself; do not search, do not use tools.

Return one JSON object and nothing else, mapping each id to a single numeric answer (no units, no working):
{"p1": 0.0, "p2": 0.0, ..., "m10": 0}

Rules:
- Numeric answers only. For multi-part answers use a comma-separated string such as "5,2".
- Use the constants given in each question.
- If you are unsure, still give your best numeric estimate; a blank scores zero.

Questions:

""" + "\n".join("%s. %s" % (q[0], q[2]) for q in EXAM)

CODE_PROMPT = """Write a Python function merge_intervals(intervals) that merges overlapping or touching closed intervals and returns them sorted by start.

- Input: a list of [start, end] pairs, possibly unsorted, possibly empty.
- Output: a new list of merged [start, end] pairs, sorted ascending.
- Touching intervals merge: [1,4] and [4,5] become [1,5].
- Do not mutate the input.

Return only the code in one ```python block, no tests, no prose."""

TESTS = [
    ("empty", "[]", "[]"),
    ("classic", "[[1,3],[2,6],[8,10],[15,18]]", "[[1,6],[8,10],[15,18]]"),
    ("touching", "[[1,4],[4,5]]", "[[1,5]]"),
    ("nested", "[[1,10],[2,3]]", "[[1,10]]"),
    ("negative", "[[-5,-1],[-2,2]]", "[[-5,2]]"),
    ("unsorted", "[[5,7],[1,2]]", "[[1,2],[5,7]]"),
]


def norm(v):
    if isinstance(v, (int, float)):
        return float(v)
    s = str(v).strip().replace(" ", "")
    return s


def subject_totals():
    out = {}
    for _, subject, _, _, _ in EXAM:
        out[subject] = out.get(subject, 0) + 1
    return out


def grade_exam(text):
    m = re.search(r"\{.*\}", text or "", re.S)
    empty = {"correct": 0, "total": len(EXAM), "by_subject": {k: 0 for k in subject_totals()},
             "subjects_total": subject_totals(), "per_item": {}}
    if not m:
        return empty
    try:
        got = json.loads(m.group(0))
    except Exception:
        return empty
    per, sub = {}, {"physics": 0, "maths": 0}
    for qid, subject, _, answer, tol in EXAM:
        raw = got.get(qid)
        ok = False
        try:
            if isinstance(answer, str):
                ok = norm(raw).replace("[", "").replace("]", "") == answer
            else:
                val = float(str(raw).replace(",", "").strip())
                ok = abs(val - answer) <= abs(answer) * tol + 1e-9
        except Exception:
            ok = False
        per[qid] = {"ok": ok, "got": raw, "want": answer}
        sub[subject] += int(ok)
    return {"correct": sub["physics"] + sub["maths"], "total": len(EXAM), "by_subject": sub,
            "subjects_total": subject_totals(), "per_item": per}


def extract_python(text):
    m = re.search(r"```(?:python)?\s*\n(.*?)```", text or "", re.S | re.I)
    return (m.group(1) if m else (text or "")).strip()


def grade_code(text):
    src = extract_python(text)
    results = []
    with tempfile.TemporaryDirectory() as tmp:
        f = Path(tmp) / "sub.py"
        f.write_text(src + "\n\nimport json, sys\n")
        for name, arg, want in TESTS:
            driver = f"""
import json, subprocess, sys
src = open({str(f)!r}).read()
ns = {{}}
exec(compile(src, 'sub.py', 'exec'), ns)
out = ns['merge_intervals']({arg})
print(json.dumps(sorted([list(x) for x in out])))
"""
            d = Path(tmp) / "driver.py"
            d.write_text(driver)
            try:
                r = subprocess.run([sys.executable, str(d)], capture_output=True, text=True, timeout=20)
                got = json.loads(r.stdout.strip()) if r.stdout.strip() else None
                ok = got == json.loads(want)
                results.append({"name": name, "ok": ok, "got": got, "err": (r.stderr or "")[:160] if not ok else ""})
            except Exception as e:
                results.append({"name": name, "ok": False, "got": None, "err": repr(e)[:160]})
    return {"passed": sum(1 for r in results if r["ok"]), "total": len(TESTS), "cases": results}


def one(model, task):
    sp = R.specs()[model]
    # The build brief needs room for a whole page plus reasoning; 32k truncates both models.
    sp["max_out"] = 65536 if task == "build" else min(sp["max_out"], 32768)
    prompt = {"exam": EXAM_PROMPT, "code": CODE_PROMPT, "build": design3.PROMPTS["dashboard"]}[task]
    raw = R.call("duel/" + task, sp, [{"role": "user", "content": prompt}],
                 suffix="-low", reasoning=REASONING[model])
    text = raw.get("text") or ""
    u = raw.get("usage") or {}
    row = {"model": model, "task": task, "finish": raw.get("finish"), "seconds": round(raw.get("t_total") or 0, 1),
           "tokens": u.get("completion_tokens"), "reasoning_tokens": (u.get("completion_tokens_details") or {}).get("reasoning_tokens"),
           "cost_usd": round(raw.get("cost") or 0, 4), "chars": len(text)}
    if task == "exam":
        row.update(grade_exam(text))
    elif task == "code":
        row.update(grade_code(text))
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
            extra = " exam %s/%s (phys %s, math %s)" % (r["correct"], r["total"], r["by_subject"]["physics"], r["by_subject"]["maths"])
        if r["task"] == "code":
            extra = " code %s/%s" % (r["passed"], r["total"])
        if r["task"] == "build":
            extra = " components %s" % r.get("components")
        print("%-28s %-6s %6s tok $%.4f %6ss%s" % (r["model"], r["task"], r["tokens"], r["cost_usd"], r["seconds"], extra))
    save(OUT / "summary.json", summary)


if __name__ == "__main__":
    main()
