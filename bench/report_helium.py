#!/usr/bin/env python3
"""Build the standalone HTML report for the Gemini Helium vs DeepSeek 1214 study (study_helium.py output)."""
from __future__ import annotations

import base64
import datetime
import html
import json
import subprocess
from pathlib import Path

from common import RAW, ROOT, SITE, extract_html, load

STUDY = RAW / "duel_helium"
REPORT = SITE / "study-helium-vs-deepseek-1214.html"
NEW = "gemini-helium"                # Gemini Helium (Google)
OLD = "deepseek-v4-1-flash-1214"     # newest DeepSeek on the board
MODELS = [NEW, OLD]
LABEL = {NEW: "Gemini Helium", OLD: "DeepSeek V4.1 Flash 1214"}
SHORT = {NEW: "Helium", OLD: "DeepSeek 1214"}
ACCENT = {NEW: "#D9542B", OLD: "#1D68F5"}


def esc(s):
    return html.escape(str(s))


def bar(value, maxv, colour, height=34):
    w = 0 if not maxv else max(0, min(1, value / maxv)) * 100
    return (f'<svg class="bar" viewBox="0 0 100 {height}" preserveAspectRatio="none" role="img">'
            f'<rect x="0" y="{height*0.25}" width="100" height="{height*0.5}" fill="#EEF2F7"/>'
            f'<rect x="0" y="{height*0.25}" width="{w:.1f}" height="{height*0.5}" fill="{colour}"/></svg>')


def load_js(path):
    t = Path(path).read_text()
    i, j = t.index("{"), t.rindex("}")
    return json.loads(t[i:j + 1])


def badge(winner):
    if winner == "tie":
        return ""
    return f'<span class="win" style="background:{ACCENT[winner]}">{esc(SHORT[winner].upper())}</span>'


def winner(a, b, higher=True):
    if a == b:
        return "tie"
    return NEW if (a > b) == higher else OLD


def img_data_uri(path, width=900, quality=78):
    from PIL import Image
    from io import BytesIO
    im = Image.open(path).convert("RGB")
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)))
    buf = BytesIO()
    im.save(buf, "JPEG", quality=quality, optimize=True)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()


def render_build_pages():
    """Render both dashboard answers to PNG once, with the same Chrome helper the board uses."""
    import judge as J
    outdir = STUDY / "shots"
    outdir.mkdir(parents=True, exist_ok=True)
    pages = {}
    for i, mid in enumerate(MODELS):
        raw = load(STUDY / "build" / (mid + "-low.json"), {}) or {}
        html_text = extract_html(raw.get("text") or "")
        page = SITE / "out" / "study" / (mid + ".html")
        page.parent.mkdir(parents=True, exist_ok=True)
        page.write_text(html_text)
        png = outdir / (mid + ".png")
        if not png.exists() and html_text.strip():
            subprocess.run(["node", str(ROOT / "bench" / "shot.mjs"), str(J.CHROME), str(9501 + i),
                            "full", str(page), str(outdir / mid)], capture_output=True, timeout=150)
        pages[mid] = png if png.exists() else None
    return pages


def main():
    s = load(STUDY / "summary.json", {}) or {}
    get = lambda m, t: s.get(f"{m}|{t}", {})
    exam = {m: get(m, "exam") for m in MODELS}
    code = {m: get(m, "code") for m in MODELS}
    build = {m: get(m, "build") for m in MODELS}

    def median(xs):
        xs = sorted(x for x in xs if isinstance(x, (int, float)))
        if not xs:
            return None
        n = len(xs)
        return xs[n // 2] if n % 2 else (xs[n // 2 - 1] + xs[n // 2]) / 2

    repeats = load(STUDY / "build_repeats.json", []) or []
    samples = {m: ([build[m]] + [r for r in repeats if r.get("model") == m]) for m in MODELS}
    comp_med = {m: median([x.get("components") for x in samples[m]]) for m in MODELS}
    inter_med = {m: median([x.get("interactive") for x in samples[m]]) for m in MODELS}
    tok_med = {m: median([x.get("tokens") for x in samples[m]]) for m in MODELS}
    sec_med = {m: median([x.get("seconds") for x in samples[m]]) for m in MODELS}
    usd_med = {m: median([x.get("cost_usd") for x in samples[m]]) for m in MODELS}
    comp_rng = {m: (min(x.get("components") for x in samples[m]), max(x.get("components") for x in samples[m])) for m in MODELS}

    def range_winner(xs, ys, higher=True):
        if not xs or not ys:
            return "tie"
        ma, mb = median(xs), median(ys)
        if ma == mb or not (max(xs) < min(ys) or max(ys) < min(xs)):
            return "tie"
        return NEW if (ma > mb) == higher else OLD

    v_exam = winner(exam[NEW].get("correct", 0), exam[OLD].get("correct", 0))
    v_phys = winner((exam[NEW].get("by_subject") or {}).get("physics", 0), (exam[OLD].get("by_subject") or {}).get("physics", 0))
    v_math = winner((exam[NEW].get("by_subject") or {}).get("maths", 0), (exam[OLD].get("by_subject") or {}).get("maths", 0))
    v_code = winner(code[NEW].get("passed", 0), code[OLD].get("passed", 0))
    v_comp = range_winner([x.get("components") for x in samples[NEW]], [x.get("components") for x in samples[OLD]])
    v_tok = winner(tok_med[NEW] or 0, tok_med[OLD] or 0, higher=False)

    def tok(m, t):
        return get(m, t).get("tokens") or 0

    def usd(m, t):
        return get(m, t).get("cost_usd") or 0

    total_tok = {m: sum(tok(m, t) for t in ("exam", "code", "build")) for m in MODELS}
    total_usd = {m: sum(usd(m, t) for t in ("exam", "code", "build")) for m in MODELS}
    total_sec = {m: sum(get(m, t).get("seconds") or 0 for t in ("exam", "code", "build")) for m in MODELS}

    # exam grid
    try:
        import duel as D
        EXAM = D.EXAM
    except Exception:
        EXAM = []
    grid_rows = []
    for qid, subject, text, answer, _ in EXAM:
        cells = []
        for m in MODELS:
            item = (exam[m].get("per_item") or {}).get(qid, {})
            ok = item.get("ok")
            cells.append('<td class="%s">%s</td>' % ("ok" if ok else "no", esc(item.get("got", "—"))))
        grid_rows.append(f'<tr><td class="qid">{esc(qid)}</td><td class="subj">{esc(subject)}</td>'
                         f'<td class="qtxt">{esc(text)}</td><td class="key">{esc(answer)}</td>{"".join(cells)}</tr>')

    # code cases
    names = [c.get("name", "") for c in code[OLD].get("cases", []) or code[NEW].get("cases", [])]
    code_rows = []
    for i, name in enumerate(names):
        cells = []
        for m in MODELS:
            cs = code[m].get("cases") or []
            c = cs[i] if i < len(cs) else {}
            cells.append('<td class="%s">%s</td>' % ("ok" if c.get("ok") else "no", "pass" if c.get("ok") else "fail"))
        code_rows.append(f'<tr><td>{esc(name)}</td>{"".join(cells)}</tr>')

    # build cards and screenshots
    pages = render_build_pages()
    shots_html = ""
    if pages.get(NEW) and pages.get(OLD):
        shots_html = (
            '<div class="two" style="margin-top:14px">'
            f'<figure class="shot"><img alt="Gemini Helium dashboard" src="{img_data_uri(pages[NEW])}">'
            f'<figcaption><span class="sw" style="background:{ACCENT[NEW]}"></span> Gemini Helium</figcaption></figure>'
            f'<figure class="shot"><img alt="DeepSeek 1214 dashboard" src="{img_data_uri(pages[OLD])}">'
            f'<figcaption><span class="sw" style="background:{ACCENT[OLD]}"></span> DeepSeek 1214</figcaption></figure>'
            '</div>'
        )

    # board comparison
    board_html = ""
    try:
        B = load_js(SITE / "data.js")
        bm = {m["id"]: m for m in B["models"]}
        if NEW in bm and OLD in bm:
            a, b = bm[NEW], bm[OLD]

            def cell(val, fmt="{}"):
                if val is None:
                    return "—"
                return fmt.format(val)

            rows = [
                ("Alpaca walking — match-up score /100", a["alpaca"].get("score"), b["alpaca"].get("score"), "{:.1f}"),
                ("Front-end design — judge score /100", a["design"].get("score"), b["design"].get("score"), "{:.1f}"),
                ("Image recreation — judge score /100", a["recreate"].get("score"), b["recreate"].get("score"), "{:.1f}"),
                ("Tokens per second — median of 3 runs", (a.get("speed") or {}).get("tps"), (b.get("speed") or {}).get("tps"), "{:.1f}"),
                ("Time to first word — median of 3 runs", (a.get("speed") or {}).get("ttft"), (b.get("speed") or {}).get("ttft"), "{:.2f}s"),
                ("Value index — 0–100 (token thrift × price)", (a.get("value") or {}).get("index"), (b.get("value") or {}).get("index"), "{:.1f}"),
                ("Value — correct answers /12", (a.get("value") or {}).get("correct"), (b.get("value") or {}).get("correct"), "{}"),
                ("Price — $ per 1M tokens (in / out)", f'{a.get("price_in")} / {a.get("price_out")}', f'{b.get("price_in")} / {b.get("price_out")}', "{}"),
            ]
            trs = "".join(
                f'<tr><td>{esc(name)}</td><td class="num">{esc(cell(x, fmt) if isinstance(x, str) and fmt == "{}" else cell(x, fmt))}</td>'
                f'<td class="num">{esc(cell(y, fmt) if isinstance(y, str) and fmt == "{}" else cell(y, fmt))}</td></tr>'
                for name, x, y, fmt in rows)
            va, vb = (a.get("value") or {}), (b.get("value") or {})
            board_html = (
                '<h2>Also on the BenchmarkViv board</h2>'
                '<p class="lede">Both models ran the live board tests on the same site; this is how they sit there today.</p>'
                f'<table><thead><tr><th>Board test</th><th>{esc(LABEL[NEW])}</th><th>{esc(LABEL[OLD])}</th></tr></thead><tbody>{trs}</tbody></table>'
                f'<p class="lede">The value index folds price and token thrift together: both answered all 12 questions, but Gemini Helium spent {va.get("out_tokens", 0):,} output tokens and ${va.get("cost", 0):.4f} on the set, against {vb.get("out_tokens", 0):,} tokens and ${vb.get("cost", 0):.4f} for DeepSeek 1214 — which is also far cheaper per token.</p>'
            )
    except Exception as e:
        board_html = f'<p class="note">Board comparison unavailable: {esc(e)}</p>'

    css = """
:root{--ink:#0B1220;--muted:#44506B;--line:#E2E8F0;--surface:#F7F9FC;--accent:#D9542B;--blue:#1D68F5}
*{box-sizing:border-box}
body{margin:0;background:#fff;color:var(--ink);font:15px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
.wrap{max-width:980px;margin:0 auto;padding:36px 22px 60px}
h1{font-size:34px;line-height:1.12;letter-spacing:-.03em;margin:6px 0 10px}
h2{font-size:20px;margin:38px 0 6px;letter-spacing:-.01em}
p{margin:6px 0}
.eyebrow{font:700 11px ui-monospace,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.lede{color:var(--muted);max-width:70ch}
.legend{display:flex;align-items:center;gap:6px;margin:18px 0 0;font-size:13px;color:var(--muted)}
.sw{display:inline-block;width:10px;height:10px;border-radius:2px}
.vs{font-size:14px;font-weight:400;color:#8C98AB;margin:0 2px}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:22px 0 4px}
.card{border:1px solid var(--line);border-radius:10px;padding:16px}
.card .k{font:700 10.5px ui-monospace,Menlo,monospace;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.card .v{font-size:26px;font-weight:700;letter-spacing:-.02em;margin-top:6px}
.card .s{color:var(--muted);font-size:13px;margin-top:4px}
.win{display:inline-block;color:#fff;border-radius:4px;padding:2px 7px;font:700 10.5px ui-monospace,Menlo,monospace;letter-spacing:.06em;margin-left:8px;vertical-align:3px}
table{width:100%;border-collapse:collapse;margin:14px 0;font-size:14px}
th,td{text-align:left;padding:9px 10px;border-bottom:1px solid var(--line);vertical-align:top}
th{font:600 11px ui-monospace,Menlo,monospace;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);background:var(--surface)}
td.ok{color:#0F8A5F;font-weight:600} td.no{color:#B3372F;font-weight:600}
.metric{display:grid;grid-template-columns:150px 1fr 90px;gap:12px;align-items:center;margin:8px 0}
.metric .lab{color:var(--muted);font-size:13px}
.metric .num{font:600 14px ui-monospace,Menlo,monospace;text-align:right}
svg.bar{width:100%;height:18px;display:block}
.qid{font:600 12px ui-monospace,Menlo,monospace;color:var(--muted)}
.subj{font-size:12px;color:var(--muted)} .qtxt{font-size:13px} .key{font:12px ui-monospace,Menlo,monospace;color:var(--muted)}
.two{display:grid;grid-template-columns:1fr 1fr;gap:26px}
.note{border-left:3px solid var(--line);padding-left:12px;color:var(--muted);font-size:13px;margin-top:18px}
.chip{display:inline-block;border:1px solid var(--line);border-radius:999px;padding:3px 9px;font:12px ui-monospace,Menlo,monospace;margin:2px 6px 2px 0}
.foot{margin-top:40px;border-top:1px solid var(--line);padding-top:14px;color:var(--muted);font-size:12px}
figure.shot{margin:0}
figure.shot img{width:100%;border:1px solid var(--line);border-radius:8px;display:block}
figure.shot figcaption{font-size:13px;color:var(--muted);margin-top:6px;display:flex;align-items:center;gap:6px}
@media(max-width:720px){.cards{grid-template-columns:1fr}.two{grid-template-columns:1fr}}
"""

    build_rows_html = "".join(
        f'<tr><td>#{i+1}</td><td>{x.get("components")} components · {x.get("interactive")} interactive · {x.get("tokens"):,} tok · {x.get("seconds"):.0f}s</td>'
        f'<td>{y.get("components")} components · {y.get("interactive")} interactive · {y.get("tokens"):,} tok · {y.get("seconds"):.0f}s</td></tr>'
        for i, (x, y) in enumerate(zip(samples[NEW], samples[OLD])))

    body = f"""
<div class="wrap">
<div class="eyebrow">BenchmarkViv · separate study</div>
<h1>Gemini Helium vs DeepSeek V4.1 Flash 1214 on the same three tests</h1>
<p class="lede">Gemini Helium (Google, released 18 December 2026) against DeepSeek V4.1 Flash 1214, the newest DeepSeek on the BenchmarkViv board. Identical prompts and output budgets, reasoning pinned to <code>low</code> on both. The exam answer key was never shown to either model; the code task was graded by six hidden assertions; the build task was scored by a fixed component checklist.</p>

<p class="legend"><span class="sw" style="background:{ACCENT[NEW]}"></span><strong>Gemini Helium</strong> &nbsp;&nbsp;<span class="sw" style="background:{ACCENT[OLD]}"></span><strong>DeepSeek 1214</strong></p>
<div class="cards">
  <div class="card"><div class="k">Closed-book exam</div><div class="v"><span style="color:{ACCENT[NEW]}">{exam[NEW].get('correct',0)}</span> <span class="vs">vs</span> <span style="color:{ACCENT[OLD]}">{exam[OLD].get('correct',0)}</span><span style="font-size:14px;color:#44506B"> /{exam[NEW].get('total',30)}</span>{badge(v_exam)}</div><div class="s">physics {(exam[NEW].get('by_subject') or {}).get('physics',0)}–{(exam[OLD].get('by_subject') or {}).get('physics',0)} · maths {(exam[NEW].get('by_subject') or {}).get('maths',0)}–{(exam[OLD].get('by_subject') or {}).get('maths',0)}</div></div>
  <div class="card"><div class="k">Code task (6 hidden tests)</div><div class="v"><span style="color:{ACCENT[NEW]}">{code[NEW].get('passed',0)}</span> <span class="vs">vs</span> <span style="color:{ACCENT[OLD]}">{code[OLD].get('passed',0)}</span><span style="font-size:14px;color:#44506B"> /6</span>{badge(v_code)}</div><div class="s">merge_intervals, sorted, touching merges</div></div>
  <div class="card"><div class="k">Build (component checklist)</div><div class="v"><span style="color:{ACCENT[NEW]}">{comp_med[NEW]:.0f}</span> <span class="vs">vs</span> <span style="color:{ACCENT[OLD]}">{comp_med[OLD]:.0f}</span>{badge(v_comp)}</div><div class="s">components, median of 3 one-shot builds</div></div>
</div>

<h2>Exam: both aced the 30 items</h2>
<p class="lede">Fifteen physics and fifteen maths, numeric answers only, tolerance from the key. Helium scored {(exam[NEW].get('by_subject') or {}).get('physics',0)}/{exam[NEW].get('subjects_total',{}).get('physics','—')} in physics and {(exam[NEW].get('by_subject') or {}).get('maths',0)}/{exam[NEW].get('subjects_total',{}).get('maths','—')} in maths; DeepSeek 1214 scored {(exam[OLD].get('by_subject') or {}).get('physics',0)}/{exam[OLD].get('subjects_total',{}).get('physics','—')} and {(exam[OLD].get('by_subject') or {}).get('maths',0)}/{exam[OLD].get('subjects_total',{}).get('maths','—')}. With no wrong answers to point at, the difference is how much thinking it took: {exam[NEW].get('reasoning_tokens',0):,} reasoning tokens for Helium vs {exam[OLD].get('reasoning_tokens',0):,} for DeepSeek 1214.</p>
<div class="two">
  <div>
    <h3 style="font-size:13px;color:#44506B;margin:10px 0 4px">Physics /{exam[NEW].get('subjects_total',{}).get('physics',15)}</h3>
    <div class="metric"><span class="lab">Gemini Helium</span>{bar((exam[NEW].get('by_subject') or {}).get('physics',0),(exam[NEW].get('subjects_total') or {}).get('physics',15),ACCENT[NEW])}<span class="num">{(exam[NEW].get('by_subject') or {}).get('physics',0)}</span></div>
    <div class="metric"><span class="lab">DeepSeek 1214</span>{bar((exam[OLD].get('by_subject') or {}).get('physics',0),(exam[OLD].get('subjects_total') or {}).get('physics',15),ACCENT[OLD])}<span class="num">{(exam[OLD].get('by_subject') or {}).get('physics',0)}</span></div>
  </div>
  <div>
    <h3 style="font-size:13px;color:#44506B;margin:10px 0 4px">Maths /{exam[NEW].get('subjects_total',{}).get('maths',15)}</h3>
    <div class="metric"><span class="lab">Gemini Helium</span>{bar((exam[NEW].get('by_subject') or {}).get('maths',0),(exam[NEW].get('subjects_total') or {}).get('maths',15),ACCENT[NEW])}<span class="num">{(exam[NEW].get('by_subject') or {}).get('maths',0)}</span></div>
    <div class="metric"><span class="lab">DeepSeek 1214</span>{bar((exam[OLD].get('by_subject') or {}).get('maths',0),(exam[OLD].get('subjects_total') or {}).get('maths',15),ACCENT[OLD])}<span class="num">{(exam[OLD].get('by_subject') or {}).get('maths',0)}</span></div>
  </div>
</div>

<table><thead><tr><th>#</th><th>Subject</th><th>Question</th><th>Key</th><th>Gemini Helium</th><th>DeepSeek 1214</th></tr></thead><tbody>
{''.join(grid_rows)}
</tbody></table>

<h2>Code: the same six assertions</h2>
<p class="lede">Both were asked for one function, no tests, no prose. Each answer ran against empty input, the classic case, touching intervals, a nested interval, negatives, and unsorted input. Helium {code[NEW].get('passed',0)}/6, DeepSeek 1214 {code[OLD].get('passed',0)}/6 — the grader runs the code, so this is execution, not style.</p>
<table><thead><tr><th>Case</th><th>Gemini Helium</th><th>DeepSeek 1214</th></tr></thead><tbody>{''.join(code_rows)}</tbody></table>

<h2>Build: the same dashboard, built three times each</h2>
<div class="metric"><span class="lab">components · Helium</span>{bar(comp_med[NEW],30,ACCENT[NEW])}<span class="num">{comp_med[NEW]:.0f}</span></div>
<div class="metric"><span class="lab">components · DeepSeek</span>{bar(comp_med[OLD],30,ACCENT[OLD])}<span class="num">{comp_med[OLD]:.0f}</span></div>
<div class="metric"><span class="lab">interactive · Helium</span>{bar(inter_med[NEW],60,ACCENT[NEW])}<span class="num">{inter_med[NEW]:.0f}</span></div>
<div class="metric"><span class="lab">interactive · DeepSeek</span>{bar(inter_med[OLD],60,ACCENT[OLD])}<span class="num">{inter_med[OLD]:.0f}</span></div>
<p class="lede">Counted against a 43-pattern checklist (nav, table, dialog, toast, tooltip, pagination, skeleton, command palette…), so this measures range of patterns, not taste. A page differs from run to run, so each model built the dashboard three times: Helium found {comp_rng[NEW][0]:.0f}–{comp_rng[NEW][1]:.0f} patterns (median {comp_med[NEW]:.0f}), DeepSeek 1214 {comp_rng[OLD][0]:.0f}–{comp_rng[OLD][1]:.0f} (median {comp_med[OLD]:.0f}) — the same typical breadth. What separated them was the cost of getting there: a median build took {tok_med[NEW]:,.0f} output tokens in {sec_med[NEW]:.0f} s for Helium, {tok_med[OLD]:,.0f} tokens in {sec_med[OLD]:.0f} s for DeepSeek 1214.</p>
<table><thead><tr><th>Build sample</th><th>Gemini Helium</th><th>DeepSeek 1214</th></tr></thead><tbody>
{build_rows_html}
</tbody></table>
{shots_html}

<h2>Tokens, time and money, same prompts</h2>
<table><thead><tr><th>Task</th><th>Helium tokens</th><th>DeepSeek tokens</th><th>Helium cost</th><th>DeepSeek cost</th><th>Helium time</th><th>DeepSeek time</th></tr></thead><tbody>
{''.join(f'<tr><td>{esc(t)}</td><td class="num">{tok(NEW,t):,}</td><td class="num">{tok(OLD,t):,}</td><td class="num">${usd(NEW,t):.4f}</td><td class="num">${usd(OLD,t):.4f}</td><td class="num">{get(NEW,t).get("seconds",0)}s</td><td class="num">{get(OLD,t).get("seconds",0)}s</td></tr>' for t in ("exam","code","build"))}
<tr><td><strong>Total</strong></td><td class="num"><strong>{total_tok[NEW]:,}</strong></td><td class="num"><strong>{total_tok[OLD]:,}</strong></td><td class="num"><strong>${total_usd[NEW]:.4f}</strong></td><td class="num"><strong>${total_usd[OLD]:.4f}</strong></td><td class="num"><strong>{total_sec[NEW]:.0f}s</strong></td><td class="num"><strong>{total_sec[OLD]:.0f}s</strong></td></tr>
</tbody></table>

{board_html}

<div class="note">
<strong>Method.</strong> One attempt per exam and code cell per model; the build task was run three times per model (median reported) because the checklist count differs from run to run. Temperature untouched, <code>reasoning_effort=low</code> on both so the comparison is like for like (Gemini Helium's default is medium, DeepSeek 1214's default is high). The exam answers were parsed from JSON and compared numerically with a tolerance; the key never appears in the prompt. Code was executed in a subprocess against six assertions, so a plausible-looking answer that fails an edge case scores zero on that case. The build task was scored by counting distinct component patterns in the returned HTML and checking the page is light. Costs come from the live Venice price for each model, input plus output tokens, reasoning included.
</div>
<div class="note">
<strong>What this cannot tell you.</strong> Both models hit the ceiling on the exam and the code task — 30/30 and 6/6 — so those two tests only show that both can do this level. The build checklist count is noisy: the three builds overlap (Helium {comp_rng[NEW][0]:.0f}–{comp_rng[NEW][1]:.0f}, DeepSeek {comp_rng[OLD][0]:.0f}–{comp_rng[OLD][1]:.0f}), so treat the two dashboards as comparable in breadth. The clear differences in this study are efficiency: output tokens, wall clock and cost per build. The component checklist rewards breadth, not craft, which is why the two rendered dashboards are shown.
</div>

<div class="foot">BenchmarkViv · separate study · generated {datetime.date.today().isoformat()} · models scored on the Venice API · prompts and answer key in <code>bench/duel.py</code>, this runner in <code>bench/study_helium.py</code></div>
</div>
"""

    html_doc = ('<!doctype html>\n<html lang="en"><head><meta charset="utf-8">'
                '<meta name="viewport" content="width=device-width,initial-scale=1">'
                '<title>Gemini Helium vs DeepSeek V4.1 Flash 1214 — BenchmarkViv study</title>'
                f'<style>{css}</style></head><body>{body}</body></html>')
    REPORT.write_text(html_doc, encoding="utf-8")
    print("wrote", REPORT, len(html_doc), "bytes")


if __name__ == "__main__":
    main()
