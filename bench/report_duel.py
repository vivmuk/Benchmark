#!/usr/bin/env python3
"""Build a visual HTML report from the DeepSeek head-to-head (duel.py output)."""
from __future__ import annotations

import html
import json
from pathlib import Path

from common import RAW, load

OUT = RAW / "duel"
REPORT = Path(__file__).resolve().parent.parent / "site" / "duel.html"
NEW = "deepseek-v4-1-flash-1214"
OLD = "deepseek-v4-1-flash-1017"
LABEL = {NEW: "DeepSeek V4.1 Flash 1214 (new)", OLD: "DeepSeek V4.1 Flash 1017 (previous)"}
SHORT = {NEW: "1214 · new", OLD: "1017 · previous"}
ACCENT = {"new": "#D9542B", "old": "#1D68F5"}


def esc(s):
    return html.escape(str(s))


def bar(value, maxv, colour, height=34):
    w = 0 if not maxv else max(0, min(1, value / maxv)) * 100
    return (f'<svg class="bar" viewBox="0 0 100 {height}" preserveAspectRatio="none" role="img">'
            f'<rect x="0" y="{height*0.25}" width="100" height="{height*0.5}" fill="#EEF2F7"/>'
            f'<rect x="0" y="{height*0.25}" width="{w:.1f}" height="{height*0.5}" fill="{colour}"/></svg>')


def pct(a, b):
    return 0 if not b else round(100 * a / b)


def main():
    s = load(OUT / "summary.json", {}) or {}
    rows = {}
    for key, v in s.items():
        rows[key] = v
    get = lambda m, t: rows.get(f"{m}|{t}", {})

    models = [NEW, OLD]
    exam = {m: get(m, "exam") for m in models}
    code = {m: get(m, "code") for m in models}
    build = {m: get(m, "build") for m in models}

    # verdicts
    def winner(vals, higher=True):
        a, b = vals[NEW], vals[OLD]
        if a == b:
            return "tie"
        return "new" if (a > b) == higher else "old"

    v_exam = winner({m: exam[m].get("correct", 0) for m in models})
    v_phys = winner({m: exam[m].get("by_subject", {}).get("physics", 0) for m in models})
    v_math = winner({m: exam[m].get("by_subject", {}).get("maths", 0) for m in models})
    v_code = winner({m: code[m].get("passed", 0) for m in models})
    v_comp = winner({m: build[m].get("components", 0) for m in models})
    build_note = ""
    if any((build[m].get("finish") == "length") for m in models):
        build_note = " · output cap reached, page may be partial"

    def tok(m, t):
        return get(m, t).get("tokens") or 0

    def usd(m, t):
        return get(m, t).get("cost_usd") or 0

    total_tok = {m: sum(tok(m, t) for t in ("exam", "code", "build")) for m in models}
    total_usd = {m: sum(usd(m, t) for t in ("exam", "code", "build")) for m in models}

    def chip(v, label, colour):
        return f'<span class="chip" style="--c:{colour}">{esc(label)} {v}</span>'

    def badge(which, text):
        colour = ACCENT[which]
        return f'<span class="win" style="background:{colour}">{esc(text)}</span>'

    # exam grid
    grid_rows = []
    for qid, subject, text, answer, _ in __import__("duel").EXAM:
        cells = []
        for m in models:
            item = (exam[m].get("per_item") or {}).get(qid, {})
            ok = item.get("ok")
            cells.append('<td class="%s">%s</td>' % ("ok" if ok else "no", esc(item.get("got", "—"))))
        grid_rows.append(f'<tr><td class="qid">{esc(qid)}</td><td class="subj">{esc(subject)}</td>'
                         f'<td class="qtxt">{esc(text)}</td><td class="key">{esc(answer)}</td>{"".join(cells)}</tr>')

    # code cases
    code_rows = []
    for i, case in enumerate(code[NEW].get("cases", [])):
        name = case.get("name", "")
        cells = []
        for m in models:
            c = (code[m].get("cases") or [{}] * 99)[i] if i < len(code[m].get("cases", [])) else {}
            cells.append('<td class="%s">%s</td>' % ("ok" if c.get("ok") else "no", "pass" if c.get("ok") else "fail"))
        code_rows.append(f'<tr><td>{esc(name)}</td>{"".join(cells)}</tr>')

    html_doc = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>DeepSeek 1214 vs 1017 — three benchmarks</title>
<style>
:root{{--ink:#0B1220;--muted:#44506B;--line:#E2E8F0;--surface:#F7F9FC;--accent:#D9542B;--blue:#1D68F5}}
*{{box-sizing:border-box}}
body{{margin:0;background:#fff;color:var(--ink);font:15px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}}
.wrap{{max-width:980px;margin:0 auto;padding:36px 22px 60px}}
h1{{font-size:34px;line-height:1.12;letter-spacing:-.03em;margin:6px 0 10px}}
h2{{font-size:20px;margin:38px 0 6px;letter-spacing:-.01em}}
p{{margin:6px 0}}
.eyebrow{{font:700 11px ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}}
.lede{{color:var(--muted);max-width:70ch}}
.legend{{display:flex;align-items:center;gap:6px;margin:18px 0 0;font-size:13px;color:var(--muted)}}
.sw{{display:inline-block;width:10px;height:10px;border-radius:2px}}
.vs{{font-size:14px;font-weight:400;color:#8C98AB;margin:0 2px}}
.cards{{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:22px 0 4px}}
.card{{border:1px solid var(--line);border-radius:10px;padding:16px}}
.card .k{{font:700 10.5px ui-monospace,Menlo,monospace;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}}
.card .v{{font-size:26px;font-weight:700;letter-spacing:-.02em;margin-top:6px}}
.card .s{{color:var(--muted);font-size:13px;margin-top:4px}}
.win{{display:inline-block;color:#fff;border-radius:4px;padding:2px 7px;font:700 10.5px ui-monospace,Menlo,monospace;letter-spacing:.06em;margin-left:8px;vertical-align:3px}}
table{{width:100%;border-collapse:collapse;margin:14px 0;font-size:14px}}
th,td{{text-align:left;padding:9px 10px;border-bottom:1px solid var(--line);vertical-align:top}}
th{{font:600 11px ui-monospace,Menlo,monospace;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);background:var(--surface)}}
td.ok{{color:#0F8A5F;font-weight:600}} td.no{{color:#B3372F;font-weight:600}}
.metric{{display:grid;grid-template-columns:150px 1fr 90px;gap:12px;align-items:center;margin:8px 0}}
.metric .lab{{color:var(--muted);font-size:13px}}
.metric .num{{font:600 14px ui-monospace,Menlo,monospace;text-align:right}}
svg.bar{{width:100%;height:18px;display:block}}
.qid{{font:600 12px ui-monospace,Menlo,monospace;color:var(--muted)}}
.subj{{font-size:12px;color:var(--muted)}} .qtxt{{font-size:13px}} .key{{font:12px ui-monospace,Menlo,monospace;color:var(--muted)}}
.two{{display:grid;grid-template-columns:1fr 1fr;gap:26px}}
.note{{border-left:3px solid var(--line);padding-left:12px;color:var(--muted);font-size:13px;margin-top:18px}}
.chip{{display:inline-block;border:1px solid var(--line);border-radius:999px;padding:3px 9px;font:12px ui-monospace,Menlo,monospace;margin:2px 6px 2px 0}}
.foot{{margin-top:40px;border-top:1px solid var(--line);padding-top:14px;color:var(--muted);font-size:12px}}
@media(max-width:720px){{.cards{{grid-template-columns:1fr}}.two{{grid-template-columns:1fr}}}}
</style></head><body><div class="wrap">
<div class="eyebrow">BenchmarkViv · head-to-head</div>
<h1>DeepSeek V4.1 Flash, one revision apart, on the same three tests</h1>
<p class="lede">Identical prompts, identical output budgets, reasoning pinned to <code>low</code> on both. The exam answer key was never shown to either model; the code task was graded by six hidden assertions; the build task was graded by a fixed component checklist.</p>

<p class="legend"><span class="sw" style="background:{ACCENT['new']}"></span><strong>1214</strong> · new &nbsp;&nbsp;<span class="sw" style="background:{ACCENT['old']}"></span><strong>1017</strong> · previous</p>
<div class="cards">
  <div class="card"><div class="k">Closed-book exam</div><div class="v"><span style="color:{ACCENT['new']}">{exam[NEW].get('correct',0)}</span> <span class="vs">vs</span> <span style="color:{ACCENT['old']}">{exam[OLD].get('correct',0)}</span><span style="font-size:14px;color:#44506B"> /{exam[NEW].get('total',30)}</span>{badge(v_exam,'new' if v_exam=='new' else 'previous') if v_exam!='tie' else ''}</div><div class="s">physics {exam[NEW].get('by_subject',{}).get('physics',0)}–{exam[OLD].get('by_subject',{}).get('physics',0)} · maths {exam[NEW].get('by_subject',{}).get('maths',0)}–{exam[OLD].get('by_subject',{}).get('maths',0)}</div></div>
  <div class="card"><div class="k">Code task (6 hidden tests)</div><div class="v"><span style="color:{ACCENT['new']}">{code[NEW].get('passed',0)}</span> <span class="vs">vs</span> <span style="color:{ACCENT['old']}">{code[OLD].get('passed',0)}</span><span style="font-size:14px;color:#44506B"> /6</span>{badge(v_code,'new' if v_code=='new' else 'previous') if v_code!='tie' else ''}</div><div class="s">merge_intervals, sorted, touching merges</div></div>
  <div class="card"><div class="k">Build (component checklist)</div><div class="v"><span style="color:{ACCENT['new']}">{build[NEW].get('components',0)}</span> <span class="vs">vs</span> <span style="color:{ACCENT['old']}">{build[OLD].get('components',0)}</span>{badge(v_comp,'new' if v_comp=='new' else 'previous') if v_comp!='tie' else ''}</div><div class="s">light ops dashboard, one shot{build_note}</div></div>
</div>

<h2>Exam: where each revision actually loses marks</h2>
<p class="lede">Ten physics, ten maths, numeric answers only, 1–5% tolerance. Physics first: the new model {('wins' if v_phys=='new' else 'loses' if v_phys=='old' else 'ties')} {exam[NEW].get('by_subject',{}).get('physics',0)}–{exam[OLD].get('by_subject',{}).get('physics',0)}; maths {exam[NEW].get('by_subject',{}).get('maths',0)}–{exam[OLD].get('by_subject',{}).get('maths',0)}.</p>
<div class="two">
  <div>
    <h3 style="font-size:13px;color:#44506B;margin:10px 0 4px">Physics /{exam[NEW].get('subjects_total',{}).get('physics',15)}</h3>
    <div class="metric"><span class="lab">1214 · new</span>{bar(exam[NEW].get('by_subject',{}).get('physics',0),exam[NEW].get('subjects_total',{}).get('physics',15),ACCENT['new'])}<span class="num">{exam[NEW].get('by_subject',{}).get('physics',0)}</span></div>
    <div class="metric"><span class="lab">1017 · previous</span>{bar(exam[OLD].get('by_subject',{}).get('physics',0),exam[OLD].get('subjects_total',{}).get('physics',15),ACCENT['old'])}<span class="num">{exam[OLD].get('by_subject',{}).get('physics',0)}</span></div>
  </div>
  <div>
    <h3 style="font-size:13px;color:#44506B;margin:10px 0 4px">Maths /{exam[NEW].get('subjects_total',{}).get('maths',15)}</h3>
    <div class="metric"><span class="lab">1214 · new</span>{bar(exam[NEW].get('by_subject',{}).get('maths',0),exam[NEW].get('subjects_total',{}).get('maths',15),ACCENT['new'])}<span class="num">{exam[NEW].get('by_subject',{}).get('maths',0)}</span></div>
    <div class="metric"><span class="lab">1017 · previous</span>{bar(exam[OLD].get('by_subject',{}).get('maths',0),exam[OLD].get('subjects_total',{}).get('maths',15),ACCENT['old'])}<span class="num">{exam[OLD].get('by_subject',{}).get('maths',0)}</span></div>
  </div>
</div>

<table><thead><tr><th>#</th><th>Subject</th><th>Question</th><th>Key</th><th>1214</th><th>1017</th></tr></thead><tbody>
{''.join(grid_rows)}
</tbody></table>

<h2>Code: the same six assertions</h2>
<p class="lede">Both were asked for one function, no tests, no prose. Each answer ran against empty input, the classic case, touching intervals, a nested interval, negatives, and unsorted input.</p>
<table><thead><tr><th>Case</th><th>1214 · new</th><th>1017 · previous</th></tr></thead><tbody>{''.join(code_rows)}</tbody></table>

<h2>Build: how much interface each one produced</h2>
<div class="metric"><span class="lab">components · new</span>{bar(build[NEW].get('components',0),30,ACCENT['new'])}<span class="num">{build[NEW].get('components',0)}</span></div>
<div class="metric"><span class="lab">components · previous</span>{bar(build[OLD].get('components',0),30,ACCENT['old'])}<span class="num">{build[OLD].get('components',0)}</span></div>
<div class="metric"><span class="lab">interactive · new</span>{bar(build[NEW].get('interactive',0),60,ACCENT['new'])}<span class="num">{build[NEW].get('interactive',0)}</span></div>
<div class="metric"><span class="lab">interactive · previous</span>{bar(build[OLD].get('interactive',0),60,ACCENT['old'])}<span class="num">{build[OLD].get('interactive',0)}</span></div>
<p class="lede">Counted against a 43-pattern checklist (nav, table, dialog, toast, tooltip, pagination, skeleton, command palette…), so this measures range of patterns, not taste.</p>

<h2>Tokens and money, same prompts</h2>
<table><thead><tr><th>Task</th><th>1214 tokens</th><th>1017 tokens</th><th>1214 cost</th><th>1017 cost</th><th>1214 time</th><th>1017 time</th></tr></thead><tbody>
{''.join(f'<tr><td>{esc(t)}</td><td class="num">{tok(NEW,t):,}</td><td class="num">{tok(OLD,t):,}</td><td class="num">${usd(NEW,t):.4f}</td><td class="num">${usd(OLD,t):.4f}</td><td class="num">{get(NEW,t).get("seconds",0)}s</td><td class="num">{get(OLD,t).get("seconds",0)}s</td></tr>' for t in ("exam","code","build"))}
<tr><td><strong>Total</strong></td><td class="num"><strong>{total_tok[NEW]:,}</strong></td><td class="num"><strong>{total_tok[OLD]:,}</strong></td><td class="num"><strong>${total_usd[NEW]:.4f}</strong></td><td class="num"><strong>${total_usd[OLD]:.4f}</strong></td><td></td><td></td></tr>
</tbody></table>

<div class="note">
<strong>Method.</strong> One attempt per task per model, temperature untouched, <code>reasoning_effort=low</code> on both so the comparison is like for like. Exam answers were parsed from JSON and compared numerically with a tolerance; the key never appears in the prompt. Code was executed in a subprocess against six assertions, so a plausible-looking answer that fails an edge case scores zero on that case. The build task was scored by counting distinct component patterns in the returned HTML and checking the page is light. Costs come from the live Venice price for each model, input plus output tokens, reasoning included.
</div>
<div class="note">
<strong>What this cannot tell you.</strong> Twenty exam items is a small sample — one item is five points, so a two-item gap is inside noise. The component checklist rewards breadth, not craft: a page can tick twenty boxes and still look bad. And the code task has one function with six cases, which measures edge-case care rather than engineering.
</div>

<div class="foot">BenchmarkViv · generated {__import__('datetime').date.today().isoformat()} · models scored on the Venice API · prompts and answer key in <code>bench/duel.py</code></div>
</div></body></html>"""

    REPORT.write_text(html_doc, encoding="utf-8")
    print("wrote", REPORT)


if __name__ == "__main__":
    main()
